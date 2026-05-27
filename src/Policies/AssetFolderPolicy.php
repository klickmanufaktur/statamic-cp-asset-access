<?php

namespace StatamicCpAssetAccess\Policies;

use Statamic\Facades\User;
use Statamic\Policies\AssetFolderPolicy as StatamicAssetFolderPolicy;
use StatamicCpAssetAccess\Services\AssetNodeAccess;

class AssetFolderPolicy extends StatamicAssetFolderPolicy
{
    public function __construct(private AssetNodeAccess $assetAccess) {}

    public function move($user, $assetFolder): bool
    {
        $user = User::fromUser($user);

        if (! $this->assetAccess->isRestricted($user)) {
            return parent::move($user, $assetFolder);
        }

        return $user->hasPermission("edit {$assetFolder->container()->handle()} folders")
            && $user->hasPermission("move {$assetFolder->container()->handle()} assets")
            && $this->assetAccess->canManageFolder($user, $assetFolder);
    }

    public function rename($user, $assetFolder): bool
    {
        $user = User::fromUser($user);

        if (! $this->assetAccess->isRestricted($user)) {
            return parent::rename($user, $assetFolder);
        }

        return $user->hasPermission("edit {$assetFolder->container()->handle()} folders")
            && $user->hasPermission("rename {$assetFolder->container()->handle()} assets")
            && $this->assetAccess->canManageFolder($user, $assetFolder);
    }

    public function delete($user, $assetFolder): bool
    {
        $user = User::fromUser($user);

        if (! $this->assetAccess->isRestricted($user)) {
            return parent::delete($user, $assetFolder);
        }

        return $user->hasPermission("edit {$assetFolder->container()->handle()} folders")
            && $user->hasPermission("delete {$assetFolder->container()->handle()} assets")
            && $this->assetAccess->canManageFolder($user, $assetFolder);
    }
}
