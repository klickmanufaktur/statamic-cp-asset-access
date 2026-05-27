import './cp.css';
import AssetNodeAccess from './components/AssetNodeAccess.vue';
import { installAssetBrowserTreeMode } from './asset-browser/installAssetBrowserTreeMode';

Statamic.booting(() => {
    Statamic.$components.register('asset_node_access-fieldtype', AssetNodeAccess);
    installAssetBrowserTreeMode();
});
