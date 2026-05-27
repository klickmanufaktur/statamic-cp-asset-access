<?php

namespace StatamicCpAssetAccess\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Pagination\Paginator;
use Statamic\Assets\AssetFolder;
use Statamic\Facades\Action;
use Statamic\Facades\User;
use Statamic\Http\Controllers\CP\Assets\BrowserController;
use Statamic\Http\Resources\CP\Assets\FolderAsset;
use Statamic\Query\OrderBy;
use Statamic\Statamic;
use StatamicCpAssetAccess\Services\AssetNodeAccess;

class FilteredBrowserController extends BrowserController
{
    public function __construct(private AssetNodeAccess $assetAccess) {}

    public function folder(Request $request, $container, $path = '/')
    {
        $this->authorize('view', $container);

        $user = User::current();
        $containerHandle = $container->handle();

        abort_unless($this->assetAccess->canBrowsePath($user, $containerHandle, $path), 403);

        $folder = $container->assetFolder($path);
        $perPage = Statamic::cpPerPage($request->perPage) ?? config('statamic.cp.pagination_size');
        $page = Paginator::resolveCurrentPage();

        $folders = $folder->assetFolders()
            ->filter(fn (AssetFolder $folder): bool => $this->assetAccess->canBrowsePath($user, $containerHandle, $folder->path()));

        $totalFolders = $folders->count();
        $lastFolderPage = (int) ceil($totalFolders / $perPage) ?: 1;

        $canManageCurrentFolder = $this->assetAccess->canManagePath($user, $containerHandle, $path);
        $query = $canManageCurrentFolder
            ? $folder->queryAssets()
            : null;
        $totalAssets = $query ? $query->count() : 0;
        $totalItems = $totalAssets + $totalFolders;

        if ($sort = OrderBy::column($request->sort)) {
            $order = $request->order ?? 'asc';
        } else {
            $sort = $container->sortField();
            $order = $container->sortDirection();
        }

        $sortByMethod = $order === 'desc' ? 'sortByDesc' : 'sortBy';

        $folders = $folders->$sortByMethod(
            fn (AssetFolder $folder) => in_array($sort, ['basename', 'title', 'lastModified', 'size', 'count', 'path']) ? $folder->$sort() : $folder->basename()
        );

        $folders = $folders->slice(($page - 1) * $perPage, $perPage);

        if ($query && $totalAssets > 0 && $page >= $lastFolderPage) {
            $query->orderBy($sort, $order);
            $this->applyQueryScopes($query, $request->all());

            $offset = $page === $lastFolderPage
                ? 0
                : $perPage * ($page - $lastFolderPage) - ($totalFolders % $perPage);

            $assets = $query
                ->offset($offset)
                ->limit($perPage - $folders->count())
                ->get();
        }

        $this->setColumns($container);
        $columns = $this->visibleColumns();

        return [
            'data' => collect($assets ?? [])
                ->map(fn ($asset) => (new FolderAsset($asset))
                    ->blueprint($container->blueprint())
                    ->columns($columns)
                    ->resolve()
                )
                ->all(),
            'links' => [
                'asset_action' => cp_route('assets.actions.run'),
                'folder_action' => cp_route('assets.folders.actions.run', $container->id()),
            ],
            'meta' => [
                'current_page' => $page,
                'from' => $totalItems > 0 ? ($page - 1) * $perPage + 1 : null,
                'last_page' => $totalItems > 0 ? max((int) ceil($totalItems / $perPage), 1) : null,
                'path' => Paginator::resolveCurrentPath(),
                'per_page' => $perPage,
                'to' => $totalItems > 0 ? min($page * $perPage, $totalItems) : null,
                'total' => $totalItems,
                'columns' => $columns,
                'folder' => $this->folderData($folder, false, $folders->values()),
            ],
        ];
    }

    private function folderData(AssetFolder $folder, bool $includeActions, mixed $children): array
    {
        return [
            ...$folder->toArray(),
            'actions' => $includeActions ? Action::for($folder, [
                'container' => $folder->container()->handle(),
                'folder' => $folder->path(),
            ]) : [],
            'folders' => $children->map(fn (AssetFolder $child): array => [
                ...$child->toArray(),
                'actions' => Action::for($child, [
                    'container' => $child->container()->handle(),
                    'folder' => $child->path(),
                ]),
            ])->all(),
        ];
    }
}
