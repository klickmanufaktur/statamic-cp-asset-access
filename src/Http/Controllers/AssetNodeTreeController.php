<?php

namespace StatamicCpAssetAccess\Http\Controllers;

use Illuminate\Http\JsonResponse;
use StatamicCpAssetAccess\Fieldtypes\AssetNodeAccess;

class AssetNodeTreeController
{
    public function __invoke(AssetNodeAccess $fieldtype): JsonResponse
    {
        return response()->json($fieldtype->preload());
    }
}
