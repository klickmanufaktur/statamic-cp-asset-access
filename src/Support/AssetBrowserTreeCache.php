<?php

namespace StatamicCpAssetAccess\Support;

use Illuminate\Support\Facades\Cache;

class AssetBrowserTreeCache
{
    private const VERSION_KEY = 'cp_asset_folder_tree_version';

    public static function version(): string
    {
        return (string) Cache::get(self::VERSION_KEY, '1');
    }

    public static function bump(): int|bool
    {
        if (! Cache::has(self::VERSION_KEY)) {
            Cache::forever(self::VERSION_KEY, 1);
        }

        return Cache::increment(self::VERSION_KEY);
    }
}
