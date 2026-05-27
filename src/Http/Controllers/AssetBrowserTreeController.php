<?php

namespace StatamicCpAssetAccess\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Statamic\Assets\AssetFolder;
use Statamic\Contracts\Assets\Asset as AssetContract;
use Statamic\Contracts\Assets\AssetContainer as AssetContainerContract;
use Statamic\Contracts\Assets\AssetFolder as AssetFolderContract;
use Statamic\Facades\Action;
use Statamic\Facades\Pattern;
use Statamic\Facades\Scope;
use Statamic\Facades\User;
use Statamic\Hooks\CP\AssetsIndexQuery;
use Statamic\Http\Controllers\CP\CpController;
use Statamic\Query\OrderBy;
use Statamic\Query\Scopes\Filters\Concerns\QueriesFilters;
use Statamic\Support\Arr;
use StatamicCpAssetAccess\Services\AssetNodeAccess;

class AssetBrowserTreeController extends CpController
{
    use QueriesFilters;

    public function __construct(private AssetNodeAccess $assetAccess) {}

    public function __invoke(Request $request, AssetContainerContract $assetContainer, ?string $path = '/'): JsonResponse
    {
        $this->authorize('view', $assetContainer);

        $user = User::current();
        $container = $assetContainer->handle();
        $path = $this->normalizePath($path);
        $isAssetPickerRequest = $this->isAssetPickerRequest($request);

        abort_unless($isAssetPickerRequest || $this->assetAccess->canBrowsePath($user, $container, $path), 403);

        if ($request->filled('search') || $request->filled('filters')) {
            return $this->search($request, $assetContainer, $path);
        }

        $folder = $assetContainer->assetFolder($this->assetFolderPath($path));

        $folders = $folder->assetFolders()
            ->filter(fn (AssetFolder $folder): bool => $isAssetPickerRequest || $this->assetAccess->canBrowsePath($user, $container, $folder->path()));

        $sort = OrderBy::column($request->string('sort')->toString()) ?: $assetContainer->sortField();
        $order = $request->string('order')->toString() === 'desc' ? 'desc' : 'asc';
        $sortByMethod = $order === 'desc' ? 'sortByDesc' : 'sortBy';

        $folders = $folders->$sortByMethod(
            fn (AssetFolder $folder): mixed => in_array($sort, ['basename', 'title', 'lastModified', 'size', 'count', 'path'], true)
                ? $folder->$sort()
                : $folder->basename()
        )->values();

        $foldersWithChildFolders = $this->foldersWithChildFolders($assetContainer, $path, $isAssetPickerRequest);
        $foldersWithAssets = $this->foldersWithAssets($assetContainer, $path, $isAssetPickerRequest);

        $assets = collect();
        $totalAssets = 0;

        if ($isAssetPickerRequest || $this->assetAccess->canBrowsePath($user, $container, $path)) {
            $query = (new AssetsIndexQuery($folder->queryAssets(), $assetContainer))->query();
            $totalAssets = $query->count();
            $query->orderBy($sort, $order);

            $assets = $query->get();
        }

        return response()->json([
            'data' => $assets
                ->map(fn (AssetContract $asset): array => $this->assetData($asset))
                ->all(),
            'links' => $this->links($assetContainer),
            'meta' => [
                'activeFilterBadges' => [],
                'assets_total' => $totalAssets,
                'assets_shown' => $assets->count(),
                'assets_limited' => $totalAssets > $assets->count(),
                'columns' => [],
                'folder' => array_merge($this->folderData($folder, $foldersWithChildFolders, $foldersWithAssets), [
                    'folders' => $folders
                        ->map(fn (AssetFolder $folder): array => $this->folderData($folder, $foldersWithChildFolders, $foldersWithAssets))
                        ->all(),
                ]),
            ],
        ]);
    }

    private function search(Request $request, AssetContainerContract $assetContainer, string $path): JsonResponse
    {
        if ($request->filled('search') && $assetContainer->hasSearchIndex()) {
            $query = $assetContainer->searchIndex()->ensureExists()->search($request->string('search')->toString());
        } elseif ($request->filled('search')) {
            $query = $assetContainer->queryAssets()->where('path', 'like', '%'.$request->string('search')->toString().'%');
        } else {
            $query = $assetContainer->queryAssets();
        }

        if ($path !== '') {
            $query->where('folder', $path);
        }

        $query = (new AssetsIndexQuery($query, $assetContainer))->query();

        if ($sort = OrderBy::column($request->string('sort')->toString())) {
            $query->orderBy($sort, $request->string('order')->toString() === 'desc' ? 'desc' : 'asc');
        }

        $this->applyQueryScopes($query, $request->all());

        $activeFilterBadges = $this->queryFilters($query, $request->input('filters'), [
            'container' => $assetContainer->handle(),
            'folder' => $path,
        ]);

        $assets = $query->get();

        if ($request->filled('search') && $assetContainer->hasSearchIndex()) {
            $assets = $assets->map->getSearchable();
        }

        return response()->json([
            'data' => $assets
                ->filter(fn (AssetContract $asset): bool => $this->isAssetPickerRequest($request) || $this->assetAccess->canBrowsePath(User::current(), $assetContainer->handle(), $asset->folder()))
                ->map(fn (AssetContract $asset): array => $this->assetData($asset))
                ->values()
                ->all(),
            'links' => $this->links($assetContainer),
            'meta' => [
                'activeFilterBadges' => $activeFilterBadges,
                'columns' => [],
                'folder' => null,
            ],
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function folderData(AssetFolder $folder, array $foldersWithChildFolders = [], array $foldersWithAssets = []): array
    {
        $path = $folder->path();

        return [
            'path' => $path,
            'parent_path' => $folder->parent() ? (string) $folder->parent()->path() : null,
            'basename' => $folder->basename(),
            'title' => $folder->title(),
            'has_children' => isset($foldersWithChildFolders[$path]) || isset($foldersWithAssets[$path]),
            'can_manage' => $this->assetAccess->canManagePath(User::current(), $folder->container()->handle(), $path),
            'can_create' => User::current()->can('create', [AssetFolderContract::class, $folder->container()])
                && $this->assetAccess->canManagePath(User::current(), $folder->container()->handle(), $path),
            'can_upload' => User::current()->can('store', [AssetContract::class, $folder->container()])
                && $this->assetAccess->canManagePath(User::current(), $folder->container()->handle(), $path),
            'actions' => Action::for($folder, [
                'container' => $folder->container()->handle(),
                'folder' => $path,
            ]),
        ];
    }

    /**
     * @return array<string, true>
     */
    private function foldersWithChildFolders(AssetContainerContract $assetContainer, string $path, bool $isAssetPickerRequest): array
    {
        $user = User::current();
        $container = $assetContainer->handle();

        return $assetContainer->folders($this->assetFolderPath($path), true)
            ->map(fn (string $folderPath): string => $this->normalizePath($folderPath))
            ->filter(fn (string $folderPath): bool => $folderPath !== $path)
            ->filter(fn (string $folderPath): bool => $isAssetPickerRequest || $this->assetAccess->canBrowsePath($user, $container, $folderPath))
            ->map(fn (string $folderPath): string => $this->parentFolderPath($folderPath))
            ->unique()
            ->mapWithKeys(fn (string $folderPath): array => [$folderPath => true])
            ->all();
    }

    /**
     * @return array<string, true>
     */
    private function foldersWithAssets(AssetContainerContract $assetContainer, string $path, bool $isAssetPickerRequest): array
    {
        $user = User::current();
        $container = $assetContainer->handle();

        $query = (new AssetsIndexQuery($assetContainer->queryAssets(), $assetContainer))->query();

        if ($path !== '') {
            $query->where('path', 'like', Pattern::sqlLikeQuote($path).'/%');
        }

        return collect($query->pluck('folder'))
            ->map(fn (?string $folderPath): string => $this->normalizePath($folderPath))
            ->filter(fn (string $folderPath): bool => $path === '' || $folderPath === $path || str_starts_with($folderPath, $path.'/'))
            ->filter(fn (string $folderPath): bool => $isAssetPickerRequest || $this->assetAccess->canBrowsePath($user, $container, $folderPath))
            ->unique()
            ->mapWithKeys(fn (string $folderPath): array => [$folderPath => true])
            ->all();
    }

    private function parentFolderPath(string $path): string
    {
        $parent = dirname($path);

        return $parent === '.' ? '' : $parent;
    }

    /**
     * @return array<string, mixed>
     */
    private function assetData(AssetContract $asset): array
    {
        return [
            'id' => $asset->id(),
            'basename' => $asset->basename(),
            'path' => $asset->path(),
            'extension' => $asset->extension(),
            'url' => $asset->absoluteUrl(),
            'editable' => User::current()->can('edit', $asset),
            'actions' => Action::for($asset, [
                'container' => $asset->container()->handle(),
                'folder' => $asset->folder(),
            ]),
            'thumbnail' => $this->thumbnail($asset),
        ];
    }

    private function thumbnail(AssetContract $asset): ?string
    {
        if ($asset->isImage() || $asset->isSvg()) {
            return $asset->thumbnailUrl('small');
        }

        if ($asset->isVideo() && config('statamic.assets.video_thumbnails', true)) {
            return $asset->thumbnailUrl('small');
        }

        return null;
    }

    /**
     * @param  mixed  $query
     * @param  array<string, mixed>  $params
     */
    private function applyQueryScopes($query, array $params): void
    {
        collect(Arr::wrap($params['queryScopes'] ?? null))
            ->map(fn (string $handle): mixed => Scope::find($handle))
            ->filter()
            ->each(fn (mixed $scope): mixed => $scope->apply($query, $params));
    }

    /**
     * @return array<string, string>
     */
    private function links(AssetContainerContract $assetContainer): array
    {
        return [
            'asset_action' => cp_route('assets.actions.run'),
            'folder_action' => cp_route('assets.folders.actions.run', $assetContainer->handle()),
        ];
    }

    private function normalizePath(?string $path): string
    {
        $path = trim((string) $path, '/');

        return $path === '.' ? '' : $path;
    }

    private function isAssetPickerRequest(Request $request): bool
    {
        return $request->boolean('assetPicker') || $request->boolean('asset_picker');
    }

    private function assetFolderPath(string $path): string
    {
        return $path === '' ? '/' : $path;
    }
}
