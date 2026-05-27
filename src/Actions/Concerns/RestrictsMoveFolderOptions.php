<?php

namespace StatamicCpAssetAccess\Actions\Concerns;

use Statamic\Contracts\Auth\User as UserContract;
use Statamic\Facades\AssetContainer;
use Statamic\Facades\Blink;

trait RestrictsMoveFolderOptions
{
    /**
     * @return array<string, string>
     */
    private function restrictedFolderOptions(UserContract $user, string $containerHandle): array
    {
        $blinkKey = "statamic-cp-asset-access-move-folders-{$user->id()}-{$containerHandle}";

        return Blink::once($blinkKey, function () use ($user, $containerHandle): array {
            $container = AssetContainer::find($containerHandle);

            if (! $container) {
                return [];
            }

            $options = [];

            foreach ($this->assetAccess->allowedRootsForContainer($user, $containerHandle) as $root) {
                if ($root['path'] === '') {
                    return $container
                        ->assetFolders()
                        ->mapWithKeys(fn ($folder): array => [$folder->path() => $folder->path()])
                        ->prepend('/', '/')
                        ->all();
                }

                $parent = str_contains($root['path'], '/') ? dirname($root['path']) : '/';

                if ($container->folders($parent, false)->contains($root['path'])) {
                    $options[$root['path']] = $root['path'];
                }

                foreach ($container->assetFolders($root['path'], true) as $folder) {
                    $options[$folder->path()] = $folder->path();
                }
            }

            return $options;
        });
    }
}
