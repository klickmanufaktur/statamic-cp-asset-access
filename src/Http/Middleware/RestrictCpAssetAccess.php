<?php

namespace StatamicCpAssetAccess\Http\Middleware;

use Closure;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Statamic\Facades\Asset;
use Statamic\Facades\User;
use StatamicCpAssetAccess\Http\Controllers\FilteredBrowserController;
use StatamicCpAssetAccess\Services\AssetNodeAccess;
use Symfony\Component\HttpFoundation\Response;

class RestrictCpAssetAccess
{
    /**
     * @var list<string>
     */
    private array $assetWriteActions = [
        'delete',
        'duplicate_asset',
        'move_asset',
        'rename_asset',
        'replace_asset',
        'reupload_asset',
    ];

    /**
     * @var list<string>
     */
    private array $folderWriteActions = [
        'delete',
        'move_asset_folder',
        'rename_asset_folder',
    ];

    public function __construct(private AssetNodeAccess $assetAccess) {}

    public function handle(Request $request, Closure $next): Response
    {
        $user = User::current();
        $isAssetPickerRequest = $this->isAssetPickerRequest($request);

        if (! $this->assetAccess->isRestricted($user)) {
            return $next($request);
        }

        if (! $isAssetPickerRequest && $this->isAssetBrowserIndexRequest($request) && $root = $this->assetAccess->firstAllowedRoot($user)) {
            return redirect(cp_route('assets.browse.show', [
                'asset_container' => $root['container'],
                'path' => $root['path'] ?: null,
            ]));
        }

        if (! $isAssetPickerRequest && $this->isAssetBrowserShowRequest($request)) {
            abort_unless($this->assetAccess->canBrowsePath(
                $user,
                $this->containerHandle($request->route('asset_container')),
                (string) ($request->route('path') ?: '/')
            ), 403);
        }

        if ($this->isAssetBrowserEditRequest($request)) {
            abort_unless($this->assetAccess->canManageAssetId(
                $user,
                $this->containerHandle($request->route('asset_container')).'::'.(string) $request->route('path')
            ), 403);
        }

        if (! $isAssetPickerRequest && $this->isAssetBrowserSearchRequest($request)) {
            abort_unless($this->assetAccess->canBrowsePath(
                $user,
                $this->containerHandle($request->route('asset_container')),
                (string) ($request->route('path') ?: '/')
            ), 403);
        }

        if (! $isAssetPickerRequest && $this->isAssetBrowserFolderRequest($request)) {
            return response()->json(app(FilteredBrowserController::class)->folder(
                $request,
                $request->route('asset_container'),
                (string) ($request->route('path') ?: '/')
            ));
        }

        if ($this->isAssetShowRequest($request)) {
            $asset = Asset::find(base64_decode((string) $request->route('encoded_asset')));

            abort_unless($asset, 404);

            if ($request->routeIs('statamic.cp.assets.show')) {
                return $this->makeAssetPreviewReadOnly($next($request), $user, $asset);
            }
        }

        if ($this->isAssetUploadRequest($request)) {
            abort_unless($this->assetAccess->canManagePath(
                $user,
                (string) $request->input('container'),
                (string) $request->input('folder')
            ), 403);
        }

        if ($this->isFolderCreateRequest($request)) {
            $container = $request->route('asset_container');

            abort_unless($this->assetAccess->canManagePath(
                $user,
                $this->containerHandle($container),
                (string) $request->input('path')
            ), 403);
        }

        if ($request->routeIs('statamic.cp.assets.actions.run')) {
            $this->authorizeAssetAction($request);
        }

        if ($request->routeIs('statamic.cp.assets.folders.actions.run')) {
            $this->authorizeFolderAction($request);
        }

        return $next($request);
    }

    private function makeAssetPreviewReadOnly(Response $response, mixed $user, mixed $asset): Response
    {
        if (! $response instanceof JsonResponse || $this->assetAccess->canManageAsset($user, $asset)) {
            return $response;
        }

        $data = $response->getData(true);

        data_set($data, 'data.canCrop', false);
        data_set($data, 'data.canReuploadCrop', false);

        $response->setData($data);

        return $response;
    }

    private function authorizeAssetAction(Request $request): void
    {
        $action = (string) $request->input('action');

        if (! in_array($action, $this->assetWriteActions, true)) {
            return;
        }

        $user = User::current();

        foreach ($request->input('selections', []) as $assetId) {
            abort_unless($this->assetAccess->canManageAssetId($user, (string) $assetId), 403);
        }

        if ($action === 'move_asset') {
            abort_unless($this->assetAccess->canManagePath(
                $user,
                (string) $request->input('context.container'),
                (string) $request->input('values.folder')
            ), 403);
        }
    }

    private function authorizeFolderAction(Request $request): void
    {
        $action = (string) $request->input('action');

        if (! in_array($action, $this->folderWriteActions, true)) {
            return;
        }

        $user = User::current();
        $container = (string) $request->input('context.container');

        foreach ($request->input('selections', []) as $folderPath) {
            abort_unless($this->assetAccess->canManagePath($user, $container, (string) $folderPath), 403);
        }

        if ($action === 'move_asset_folder') {
            abort_unless($this->assetAccess->canManagePath(
                $user,
                $container,
                (string) $request->input('values.folder')
            ), 403);
        }
    }

    private function isAssetUploadRequest(Request $request): bool
    {
        return $request->routeIs('statamic.cp.assets.store');
    }

    private function isFolderCreateRequest(Request $request): bool
    {
        return $request->is('*/asset-containers/*/folders') && $request->isMethod('post');
    }

    private function isAssetBrowserIndexRequest(Request $request): bool
    {
        return $request->routeIs('statamic.cp.assets.browse.index');
    }

    private function isAssetBrowserShowRequest(Request $request): bool
    {
        return $request->routeIs('statamic.cp.assets.browse.show');
    }

    private function isAssetBrowserEditRequest(Request $request): bool
    {
        return $request->routeIs('statamic.cp.assets.browse.edit');
    }

    private function isAssetBrowserSearchRequest(Request $request): bool
    {
        return $request->is('*/assets/browse/search/*') && $request->isMethod('get');
    }

    private function isAssetBrowserFolderRequest(Request $request): bool
    {
        return $request->is('*/assets/browse/folders/*') && $request->isMethod('get');
    }

    private function isAssetPickerRequest(Request $request): bool
    {
        return $request->boolean('assetPicker') || $request->boolean('asset_picker');
    }

    private function isAssetShowRequest(Request $request): bool
    {
        return $request->routeIs('statamic.cp.assets.show', 'statamic.cp.assets.download');
    }

    private function containerHandle(mixed $container): string
    {
        return is_object($container) && method_exists($container, 'handle')
            ? $container->handle()
            : (string) $container;
    }
}
