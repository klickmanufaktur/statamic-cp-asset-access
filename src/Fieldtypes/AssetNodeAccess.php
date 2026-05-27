<?php

namespace StatamicCpAssetAccess\Fieldtypes;

use Statamic\Contracts\Assets\AssetContainer as AssetContainerContract;
use Statamic\Facades\AssetContainer;
use Statamic\Fields\Fieldtype;
use Statamic\Support\Arr;

class AssetNodeAccess extends Fieldtype
{
    protected static $handle = 'asset_node_access';

    protected $icon = 'assets';

    protected function configFieldItems(): array
    {
        return [];
    }

    public function preload(): array
    {
        return [
            'nodes' => $this->assetTree(),
        ];
    }

    public function preProcess($value): array
    {
        return $this->normalize($value);
    }

    public function process($value): array
    {
        return $this->normalize($value);
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function assetTree(): array
    {
        return AssetContainer::all()
            ->sortBy(fn (AssetContainerContract $container): string => $container->title())
            ->map(fn (AssetContainerContract $container): array => [
                'id' => $container->handle().'::',
                'title' => $container->title(),
                'container' => $container->handle(),
                'path' => '',
                'type' => 'container',
                'children' => $this->folderNodes($container),
            ])
            ->values()
            ->all();
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function folderNodes(AssetContainerContract $container): array
    {
        $tree = [];

        $container->folders()
            ->map(fn (string $path): string => trim($path, '/'))
            ->filter()
            ->sort()
            ->each(function (string $path) use (&$tree): void {
                $segments = explode('/', $path);
                $cursor = &$tree;
                $currentPath = '';

                foreach ($segments as $segment) {
                    $currentPath = trim($currentPath.'/'.$segment, '/');
                    $cursor[$segment] ??= [
                        'path' => $currentPath,
                        'children' => [],
                    ];

                    $cursor = &$cursor[$segment]['children'];
                }
            });

        return $this->normalizeFolderNodes($tree, $container->handle());
    }

    /**
     * @param  array<string, array{path: string, children: array<string, mixed>}>  $nodes
     * @return list<array<string, mixed>>
     */
    private function normalizeFolderNodes(array $nodes, string $container): array
    {
        return collect($nodes)
            ->sortKeys()
            ->map(fn (array $node, string $title): array => [
                'id' => $container.'::'.$node['path'],
                'title' => $title,
                'container' => $container,
                'path' => $node['path'],
                'type' => 'folder',
                'children' => $this->normalizeFolderNodes(Arr::get($node, 'children', []), $container),
            ])
            ->values()
            ->all();
    }

    /**
     * @return list<string>
     */
    private function normalize(mixed $value): array
    {
        return collect($value ?: [])
            ->map(fn (mixed $item): string => str_replace('asset-folder::', '', (string) $item))
            ->filter(fn (string $item): bool => str_contains($item, '::'))
            ->unique()
            ->values()
            ->all();
    }
}
