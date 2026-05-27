<?php

use Illuminate\Support\Facades\Route;
use StatamicCpAssetAccess\Http\Controllers\AssetBrowserTreeController;
use StatamicCpAssetAccess\Http\Controllers\AssetNodeTreeController;

Route::name('statamic-cp-asset-access.')->group(function (): void {
    Route::get('api/asset-node-tree', AssetNodeTreeController::class)
        ->name('asset-node-tree');

    Route::get('api/asset-browser-tree/{asset_container}/{path?}', AssetBrowserTreeController::class)
        ->where('path', '.*')
        ->name('asset-browser-tree');
});
