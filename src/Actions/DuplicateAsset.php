<?php

namespace StatamicCpAssetAccess\Actions;

use Statamic\Actions\DuplicateAsset as StatamicDuplicateAsset;
use Statamic\Facades\User;
use StatamicCpAssetAccess\Services\AssetNodeAccess;

class DuplicateAsset extends StatamicDuplicateAsset
{
    public function __construct(private AssetNodeAccess $assetAccess)
    {
        parent::__construct();
    }

    public function authorize($user, $item): bool
    {
        return parent::authorize($user, $item)
            && $this->assetAccess->canManageAsset(User::fromUser($user), $item);
    }
}
