<?php

namespace StatamicCpAssetAccess\Actions;

use Statamic\Actions\MoveAssetFolder as StatamicMoveAssetFolder;
use Statamic\Facades\User;
use StatamicCpAssetAccess\Actions\Concerns\RestrictsMoveFolderOptions;
use StatamicCpAssetAccess\Services\AssetNodeAccess;

use function Statamic\trans as __;

class MoveAssetFolder extends StatamicMoveAssetFolder
{
    use RestrictsMoveFolderOptions;

    public function __construct(private AssetNodeAccess $assetAccess)
    {
        parent::__construct();
    }

    protected function fieldItems(): array
    {
        $user = User::current();
        $containerHandle = (string) ($this->context['container'] ?? '');

        if (! $containerHandle || ! $this->assetAccess->isRestricted($user)) {
            return parent::fieldItems();
        }

        return [
            'folder' => [
                'display' => __('Folder'),
                'type' => 'select',
                'options' => $this->restrictedFolderOptions($user, $containerHandle),
                'validate' => 'required',
            ],
        ];
    }
}
