<?php

namespace StatamicCpAssetAccess\Services;

use Illuminate\Support\Arr;
use Statamic\Contracts\Assets\Asset as AssetContract;
use Statamic\Contracts\Assets\AssetContainer as AssetContainerContract;
use Statamic\Contracts\Assets\AssetFolder as AssetFolderContract;
use Statamic\Contracts\Auth\User as UserContract;
use Statamic\Facades\AssetContainer;

class AssetNodeAccess
{
    public const PERMISSION = 'access {asset_node} asset node';

    public function field(): string
    {
        return (string) config('statamic-cp-asset-access.field', 'allowed_asset_nodes');
    }

    public function isRestricted(?UserContract $user): bool
    {
        return $user && ! $user->isSuper() && $this->allowedRoots($user) !== [];
    }

    public function canManageAsset(?UserContract $user, ?AssetContract $asset): bool
    {
        if (! $user || ! $asset || ! $this->isRestricted($user)) {
            return true;
        }

        return $this->canManagePath($user, $asset->container()->handle(), $asset->folder());
    }

    public function canManageAssetId(?UserContract $user, ?string $assetId): bool
    {
        if (! $user || ! $assetId || ! $this->isRestricted($user)) {
            return true;
        }

        [$container, $path] = $this->parseNodeId($assetId);

        if (! $container) {
            return true;
        }

        return $this->canManagePath($user, $container, dirname($path) === '.' ? '' : dirname($path));
    }

    public function canManageFolder(?UserContract $user, ?AssetFolderContract $folder): bool
    {
        if (! $user || ! $folder || ! $this->isRestricted($user)) {
            return true;
        }

        return $this->canManagePath($user, $folder->container()->handle(), $folder->path());
    }

    public function canManagePath(?UserContract $user, ?string $container, ?string $path): bool
    {
        if (! $user || ! $container || ! $this->isRestricted($user)) {
            return true;
        }

        $path = $this->normalizePath($path);

        foreach ($this->allowedRoots($user) as $root) {
            if ($root['container'] !== $container) {
                continue;
            }

            if ($this->pathIsWithinRoot($path, $root['path'])) {
                return true;
            }
        }

        return false;
    }

    public function canBrowsePath(?UserContract $user, ?string $container, ?string $path): bool
    {
        if (! $user || ! $container || ! $this->isRestricted($user)) {
            return true;
        }

        foreach ($this->allowedRootsForContainer($user, $container) as $root) {
            if ($this->pathIsVisibleInBrowser($this->normalizePath($path), $root['path'])) {
                return true;
            }
        }

        return false;
    }

    public function canBrowseContainer(?UserContract $user, ?string $container): bool
    {
        if (! $user || ! $container || ! $this->isRestricted($user)) {
            return true;
        }

        return $this->allowedRootsForContainer($user, $container) !== [];
    }

    /**
     * @return array{container: string, path: string}|null
     */
    public function firstAllowedRoot(UserContract $user): ?array
    {
        return $this->allowedRoots($user)[0] ?? null;
    }

    /**
     * @return list<array{container: string, path: string}>
     */
    public function allowedRootsForContainer(UserContract $user, string $container): array
    {
        return collect($this->allowedRoots($user))
            ->filter(fn (array $root): bool => $root['container'] === $container)
            ->values()
            ->all();
    }

    /**
     * @return list<array{container: string, path: string}>
     */
    public function allowedRoots(UserContract $user): array
    {
        return collect([
            ...Arr::wrap($user->get($this->field(), [])),
            ...$this->permissionRoots($user),
        ])
            ->map(fn (mixed $value): array => $this->parseNodeId((string) $value))
            ->filter(fn (array $root): bool => $root[0] !== '')
            ->map(fn (array $root): array => [
                'container' => $root[0],
                'path' => $this->normalizePath($root[1]),
            ])
            ->unique(fn (array $root): string => $root['container'].'::'.$root['path'])
            ->values()
            ->all();
    }

    public function permissionFor(string $nodeId): string
    {
        return str_replace('{asset_node}', $nodeId, self::PERMISSION);
    }

    public function isAccessPermission(string $permission): bool
    {
        return $this->permissionRoot($permission) !== null;
    }

    /**
     * @return list<string>
     */
    public function nodeIdsFromPermissions(iterable $permissions): array
    {
        return collect($permissions)
            ->map(fn (mixed $permission): ?string => $this->permissionRoot((string) $permission))
            ->filter()
            ->unique()
            ->values()
            ->all();
    }

    /**
     * @return list<array{value: string, label: string}>
     */
    public function permissionReplacements(): array
    {
        return AssetContainer::all()
            ->sortBy(fn (AssetContainerContract $container): string => $container->title())
            ->flatMap(fn (AssetContainerContract $container): array => [
                [
                    'value' => $container->handle().'::',
                    'label' => $container->title(),
                ],
                ...$this->folderPermissionReplacements($container),
            ])
            ->values()
            ->all();
    }

    /**
     * @return list<string>
     */
    private function permissionRoots(UserContract $user): array
    {
        return $this->nodeIdsFromPermissions($user->permissions());
    }

    private function permissionRoot(string $permission): ?string
    {
        $pattern = '/^'.str_replace('\\{asset_node\\}', '(.+)', preg_quote(self::PERMISSION, '/')).'$/';

        return preg_match($pattern, $permission, $matches) === 1 ? $matches[1] : null;
    }

    /**
     * @return list<array{value: string, label: string}>
     */
    private function folderPermissionReplacements(AssetContainerContract $container): array
    {
        return $container->folders()
            ->map(fn (string $path): string => trim($path, '/'))
            ->filter()
            ->sort()
            ->map(fn (string $path): array => [
                'value' => $container->handle().'::'.$path,
                'label' => $container->title().' / '.$path,
            ])
            ->values()
            ->all();
    }

    /**
     * @return array{0: string, 1: string}
     */
    private function parseNodeId(string $nodeId): array
    {
        $nodeId = str_replace('asset-folder::', '', $nodeId);

        if (! str_contains($nodeId, '::')) {
            return ['', ''];
        }

        [$container, $path] = explode('::', $nodeId, 2);

        return [$container, $path];
    }

    private function pathIsWithinRoot(string $path, string $root): bool
    {
        if ($root === '') {
            return true;
        }

        return $path === $root || str_starts_with($path, $root.'/');
    }

    private function pathIsVisibleInBrowser(string $path, string $root): bool
    {
        if ($root === '') {
            return true;
        }

        return $this->pathIsWithinRoot($path, $root)
            || $path === ''
            || str_starts_with($root, $path.'/');
    }

    private function normalizePath(?string $path): string
    {
        $path = trim((string) $path, '/');

        return $path === '.' ? '' : $path;
    }
}
