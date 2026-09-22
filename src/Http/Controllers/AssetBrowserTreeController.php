<?php

namespace StatamicCpAssetAccess\Http\Controllers;

use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Statamic\Assets\AssetFolder;
use Statamic\Contracts\Assets\Asset as AssetContract;
use Statamic\Contracts\Assets\AssetContainer as AssetContainerContract;
use Statamic\Contracts\Assets\AssetFolder as AssetFolderContract;
use Statamic\Facades\Action;
use Statamic\Facades\Asset;
use Statamic\Facades\Pattern;
use Statamic\Facades\Scope;
use Statamic\Facades\User;
use Statamic\Hooks\CP\AssetsIndexQuery;
use Statamic\Http\Controllers\CP\CpController;
use Statamic\Query\OrderBy;
use Statamic\Query\Scopes\Filters\Concerns\QueriesFilters;
use Statamic\Support\Arr;
use StatamicCpAssetAccess\Services\AssetNodeAccess;
use StatamicCpAssetAccess\Support\AssetBrowserTreeCache;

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

        if ($request->filled('openPaths')) {
            return $this->bulkFolders($request, $assetContainer);
        }

        if ($isAssetPickerRequest && ! $request->filled('refresh')) {
            $cacheKey = implode(':', [
                'cp',
                'asset-browser-tree',
                AssetBrowserTreeCache::version(),
                $assetContainer->handle(),
                $path === '' ? '_' : md5($path),
                User::current()?->id(),
                md5(json_encode($this->selectedAssets($request))),
                $request->string('sort')->toString() ?: $assetContainer->sortField(),
                $request->string('order')->toString() === 'desc' ? 'desc' : 'asc',
            ]);

            return response()->json(Cache::remember(
                $cacheKey,
                now()->addMinutes(10),
                fn (): array => $this->treePayload($request, $assetContainer, $path, true),
            ));
        }

        return response()->json($this->treePayload($request, $assetContainer, $path, $isAssetPickerRequest));
    }

    /**
     * @return array<string, mixed>
     */
    private function treePayload(Request $request, AssetContainerContract $assetContainer, string $path, bool $isAssetPickerRequest): array
    {
        $user = User::current();
        $container = $assetContainer->handle();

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

        return [
            'data' => $assets
                ->map(fn (AssetContract $asset): array => $this->assetData($asset, $isAssetPickerRequest))
                ->all(),
            'links' => $this->links($assetContainer),
            'meta' => [
                'activeFilterBadges' => [],
                'assets_total' => $totalAssets,
                'assets_shown' => $assets->count(),
                'assets_limited' => $totalAssets > $assets->count(),
                'columns' => [],
                'folder' => array_merge($this->folderData($folder, $foldersWithChildFolders, $foldersWithAssets, $isAssetPickerRequest), [
                    'folders' => $folders
                        ->map(fn (AssetFolder $folder): array => $this->folderData($folder, $foldersWithChildFolders, $foldersWithAssets, $isAssetPickerRequest))
                        ->all(),
                ]),
                'preloaded_folders' => $isAssetPickerRequest
                    ? $this->preloadedFolders($request, $assetContainer, $path, $foldersWithChildFolders, $foldersWithAssets, $sort, $order)
                    : [],
            ],
        ];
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
                ->map(fn (AssetContract $asset): array => $this->assetData($asset, $this->isAssetPickerRequest($request)))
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
    private function folderData(AssetFolder $folder, array $foldersWithChildFolders = [], array $foldersWithAssets = [], bool $assetPicker = false): array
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
            'actions' => $assetPicker ? [] : Action::for($folder, [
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

    /**
     * @param  array<string, true>  $foldersWithChildFolders
     * @param  array<string, true>  $foldersWithAssets
     * @return array<string, array<string, mixed>>
     */
    private function preloadedFolders(Request $request, AssetContainerContract $assetContainer, string $currentPath, array $foldersWithChildFolders, array $foldersWithAssets, string $sort, string $order): array
    {
        return collect($this->selectedAssetFolders($request, $assetContainer))
            ->flatMap(fn (string $folderPath): array => $this->folderBranchPaths($folderPath, $currentPath))
            ->unique()
            ->mapWithKeys(fn (string $folderPath): array => [
                $folderPath => $this->folderContents($assetContainer, $folderPath, $foldersWithChildFolders, $foldersWithAssets, $sort, $order),
            ])
            ->all();
    }

    /**
     * @return array<int, string>
     */
    private function selectedAssets(Request $request): array
    {
        return collect(Arr::wrap($request->input('selectedAssets')))
            ->filter(fn (mixed $id): bool => is_string($id) && $id !== '')
            ->unique()
            ->sort()
            ->values()
            ->all();
    }

    /**
     * @return array<int, string>
     */
    private function selectedAssetFolders(Request $request, AssetContainerContract $assetContainer): array
    {
        $container = $assetContainer->handle();

        return collect($this->selectedAssets($request))
            ->map(function (string $id) use ($container): ?string {
                $asset = Asset::find($id);

                if ($asset && $asset->container()->handle() === $container) {
                    return $this->normalizePath($asset->folder());
                }

                if (! str_starts_with($id, $container.'::')) {
                    return null;
                }

                return $this->parentFolderPath($this->normalizePath(substr($id, strlen($container) + 2)));
            })
            ->filter()
            ->unique()
            ->values()
            ->all();
    }

    /**
     * @return array<int, string>
     */
    private function folderBranchPaths(string $folderPath, string $currentPath): array
    {
        $folderPath = $this->normalizePath($folderPath);
        $currentPath = $this->normalizePath($currentPath);

        if ($folderPath === '') {
            return [];
        }

        if ($currentPath !== '' && $folderPath !== $currentPath && ! str_starts_with($folderPath, $currentPath.'/')) {
            return [];
        }

        $segments = explode('/', $folderPath);
        $paths = [];

        for ($index = 0; $index < count($segments); $index++) {
            $path = implode('/', array_slice($segments, 0, $index + 1));

            if ($path !== $currentPath) {
                $paths[] = $path;
            }
        }

        return $paths;
    }

    /**
     * @param  array<string, true>  $foldersWithChildFolders
     * @param  array<string, true>  $foldersWithAssets
     * @return array<string, mixed>
     */
    /**
     * Die Ordner der angezeigten Ebene, aufbereitet fuer applyPreloadedFolders()
     * im Frontend.
     *
     * Wird beim Seitenaufbau ueber die Inertia-Props mitgegeben, damit der Baum
     * sofort steht. Ohne das erscheint zuerst nur sein leerer Rahmen und die
     * Ordner samt Symbolen und Auf-/Zuklapp-Schaltern kommen erst nach dem
     * Nachladen dazu.
     *
     * @return array<string, mixed>|null
     */
    public function initialFolders(AssetContainerContract $assetContainer, string $path = '/'): ?array
    {
        try {
            $user = User::current();
            $container = $assetContainer->handle();
            $path = $this->normalizePath($path);

            if (! $user || ! $this->assetAccess->canBrowsePath($user, $container, $path)) {
                return null;
            }

            $sort = $assetContainer->sortField();
            $order = $assetContainer->sortDirection() === 'desc' ? 'desc' : 'asc';

            return [
                $path => $this->folderContents(
                    $assetContainer,
                    $path,
                    $this->foldersWithChildFolders($assetContainer, $path, false),
                    $this->foldersWithAssets($assetContainer, $path, false),
                    $sort,
                    $order
                ),
            ];
        } catch (\Throwable $e) {
            report($e);

            return null;
        }
    }

    /**
     * Liefert mehrere Ordner in einer Antwort.
     *
     * Der Baum kennt beim Aufbau die zuletzt geoeffneten Ordner aus dem
     * localStorage und hat sie bisher einzeln nachgeladen. Bei sieben offenen
     * Ordnern waren das sieben parallele Requests, die sich gegenseitig
     * ausgebremst haben, waehrend der Baum solange hinter der Ladeanzeige lag.
     *
     * Das Format entspricht dem, was applyPreloadedFolders() im Frontend
     * erwartet, also je Pfad { loading, folders, assets }.
     */
    private function bulkFolders(Request $request, AssetContainerContract $assetContainer): JsonResponse
    {
        $user = User::current();
        $container = $assetContainer->handle();
        $sort = OrderBy::column($request->string('sort')->toString()) ?: $assetContainer->sortField();
        $order = $request->string('order')->toString() === 'desc' ? 'desc' : 'asc';

        $folders = collect(Arr::wrap($request->input('openPaths')))
            ->filter(fn (mixed $path): bool => is_string($path))
            ->map(fn (string $path): string => $this->normalizePath($path))
            ->unique()
            ->filter(fn (string $path): bool => $this->assetAccess->canBrowsePath($user, $container, $path))
            ->mapWithKeys(fn (string $path): array => [
                $path => $this->folderContents(
                    $assetContainer,
                    $path,
                    $this->foldersWithChildFolders($assetContainer, $path, false),
                    $this->foldersWithAssets($assetContainer, $path, false),
                    $sort,
                    $order
                ),
            ])
            ->all();

        return response()->json(['folders' => $folders]);
    }

    private function folderContents(AssetContainerContract $assetContainer, string $path, array $foldersWithChildFolders, array $foldersWithAssets, string $sort, string $order): array
    {
        $folder = $assetContainer->assetFolder($this->assetFolderPath($path));
        $sortByMethod = $order === 'desc' ? 'sortByDesc' : 'sortBy';

        $folders = $folder->assetFolders()
            ->$sortByMethod(
                fn (AssetFolder $folder): mixed => in_array($sort, ['basename', 'title', 'lastModified', 'size', 'count', 'path'], true)
                    ? $folder->$sort()
                    : $folder->basename()
            )
            ->values()
            ->map(fn (AssetFolder $folder): array => $this->treeFolderNode($folder, $foldersWithChildFolders, $foldersWithAssets))
            ->all();

        $query = (new AssetsIndexQuery($folder->queryAssets(), $assetContainer))->query();
        $query->orderBy($sort, $order);

        return [
            'loading' => false,
            'folders' => $folders,
            'assets' => $query->get()
                ->map(fn (AssetContract $asset): array => $this->treeAssetNode($asset))
                ->all(),
        ];
    }

    /**
     * @param  array<string, true>  $foldersWithChildFolders
     * @param  array<string, true>  $foldersWithAssets
     * @return array<string, mixed>
     */
    private function treeFolderNode(AssetFolder $folder, array $foldersWithChildFolders, array $foldersWithAssets): array
    {
        return array_merge($this->folderData($folder, $foldersWithChildFolders, $foldersWithAssets, true), [
            'id' => 'folder:'.$folder->path(),
            'type' => 'folder',
        ]);
    }

    /**
     * @return array<string, mixed>
     */
    private function treeAssetNode(AssetContract $asset): array
    {
        return array_merge($this->assetData($asset, true), [
            'type' => 'asset',
        ]);
    }

    private function parentFolderPath(string $path): string
    {
        $parent = dirname($path);

        return $parent === '.' ? '' : $parent;
    }

    /**
     * @return array<string, mixed>
     */
    private function assetData(AssetContract $asset, bool $assetPicker = false): array
    {
        return [
            'id' => $asset->id(),
            'basename' => $asset->basename(),
            'path' => $asset->path(),
            'extension' => $asset->extension(),
            'url' => $asset->absoluteUrl(),
            'editable' => User::current()->can('edit', $asset),
            'actions' => $assetPicker ? [] : Action::for($asset, [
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
