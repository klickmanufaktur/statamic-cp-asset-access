<?php

namespace StatamicCpAssetAccess;

use Illuminate\Routing\Router;
use Illuminate\Support\Facades\Event;
use Illuminate\Support\Facades\Gate;
use Statamic\Assets\Asset;
use Statamic\Assets\AssetFolder;
use Statamic\Contracts\Assets\Asset as AssetContract;
use Statamic\Contracts\Assets\AssetFolder as AssetFolderContract;
use Statamic\Events\AssetDeleted;
use Statamic\Events\AssetFolderDeleted;
use Statamic\Events\AssetFolderSaved;
use Statamic\Events\AssetSaved;
use Statamic\Events\UserBlueprintFound;
use Statamic\Events\UserSaving;
use Statamic\Facades\Pattern;
use Statamic\Facades\User;
use Statamic\Hooks\CP\AssetsIndexQuery;
use Statamic\Providers\AddonServiceProvider;
use StatamicCpAssetAccess\Actions\DuplicateAsset;
use StatamicCpAssetAccess\Actions\MoveAsset;
use StatamicCpAssetAccess\Actions\MoveAssetFolder;
use StatamicCpAssetAccess\Http\Middleware\RestrictCpAssetAccess;
use StatamicCpAssetAccess\Policies\AssetFolderPolicy;
use StatamicCpAssetAccess\Policies\AssetPolicy;
use StatamicCpAssetAccess\Services\AssetNodeAccess;
use StatamicCpAssetAccess\Support\AssetBrowserTreeCache;

class ServiceProvider extends AddonServiceProvider
{
    protected $routes = [
        'cp' => __DIR__.'/../routes/cp.php',
    ];

    protected $vite = [
        'input' => [
            'resources/js/cp.js',
        ],
        'publicDirectory' => 'resources/dist',
        'buildDirectory' => 'cp',
    ];

    public function bootAddon(): void
    {
        $this->configureAssetBrowserTreeCache();
        $this->configureAccessFieldManagement();

        $this->app->booted(function (): void {
            app(Router::class)->pushMiddlewareToGroup('statamic.cp', RestrictCpAssetAccess::class);

            Gate::policy(AssetContract::class, AssetPolicy::class);
            Gate::policy(AssetFolderContract::class, AssetFolderPolicy::class);
            Gate::policy(Asset::class, AssetPolicy::class);
            Gate::policy(AssetFolder::class, AssetFolderPolicy::class);

            app('statamic.actions')->put('duplicate_asset', DuplicateAsset::class);
            app('statamic.actions')->put('move_asset', MoveAsset::class);
            app('statamic.actions')->put('move_asset_folder', MoveAssetFolder::class);

            AssetsIndexQuery::hook('query', function ($payload, $next) {
                $assetAccess = app(AssetNodeAccess::class);
                $user = User::current();

                if (! $assetAccess->isRestricted($user)) {
                    return $next($payload);
                }

                if (request()->boolean('assetPicker') || request()->boolean('asset_picker')) {
                    return $next($payload);
                }

                $roots = $assetAccess->allowedRootsForContainer($user, $payload->container->handle());

                if ($roots === []) {
                    $payload->query->where('path', '__statamic_cp_asset_access_no_assets__');

                    return $next($payload);
                }

                if (collect($roots)->contains(fn (array $root): bool => $root['path'] === '')) {
                    return $next($payload);
                }

                $payload->query->where(function ($query) use ($roots): void {
                    foreach ($roots as $index => $root) {
                        $query->{$index === 0 ? 'where' : 'orWhere'}('folder', $root['path']);
                        $query->orWhere('folder', 'like', Pattern::sqlLikeQuote($root['path']).'/%');
                    }
                });

                return $next($payload);
            });
        });
    }

    private function configureAssetBrowserTreeCache(): void
    {
        Event::listen([
            AssetSaved::class,
            AssetDeleted::class,
            AssetFolderSaved::class,
            AssetFolderDeleted::class,
        ], fn (mixed $event): int|bool => AssetBrowserTreeCache::bump());
    }

    private function configureAccessFieldManagement(): void
    {
        Event::listen(UserBlueprintFound::class, function (UserBlueprintFound $event): void {
            if (User::current()?->isSuper()) {
                return;
            }

            $event->blueprint->removeField(app(AssetNodeAccess::class)->field());
        });

        Event::listen(UserSaving::class, function (): void {
            if (User::current()?->isSuper()) {
                return;
            }

            if (request()->exists(app(AssetNodeAccess::class)->field())) {
                abort(403);
            }
        });
    }
}
