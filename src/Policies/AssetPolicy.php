<?php

namespace StatamicCpAssetAccess\Policies;

use Statamic\Facades\User;
use Statamic\Policies\AssetPolicy as StatamicAssetPolicy;
use StatamicCpAssetAccess\Services\AssetNodeAccess;

class AssetPolicy extends StatamicAssetPolicy
{
    public function __construct(private AssetNodeAccess $assetAccess) {}

    public function edit($user, $asset): bool
    {
        return parent::edit($user, $asset)
            && $this->assetAccess->canManageAsset(User::fromUser($user), $asset);
    }

    public function move($user, $asset): bool
    {
        return parent::move($user, $asset)
            && $this->assetAccess->canManageAsset(User::fromUser($user), $asset);
    }

    public function rename($user, $asset): bool
    {
        return parent::rename($user, $asset)
            && $this->assetAccess->canManageAsset(User::fromUser($user), $asset);
    }

    public function delete($user, $asset): bool
    {
        return parent::delete($user, $asset)
            && $this->assetAccess->canManageAsset(User::fromUser($user), $asset);
    }

    public function replace($user, $asset): bool
    {
        return parent::replace($user, $asset)
            && $this->assetAccess->canManageAsset(User::fromUser($user), $asset);
    }

    public function reupload($user, $asset): bool
    {
        return parent::reupload($user, $asset)
            && $this->assetAccess->canManageAsset(User::fromUser($user), $asset);
    }
}
