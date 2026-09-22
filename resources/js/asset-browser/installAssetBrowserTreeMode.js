import AssetTree from './AssetTree.vue';

export function installAssetBrowserTreeMode() {
    Statamic.configuring(() => {
        const original = Statamic.$app.component('asset-browser');

        if (! original || original.__statamicCpAssetTreeMode) {
            return;
        }

        Statamic.$app.component('asset-browser', {
            name: 'AssetBrowserWithTreeMode',
            extends: original,
            components: {
                ...(original.components || {}),
                AssetTree,
            },
            __statamicCpAssetTreeMode: true,
            template: `
                <div ref="browser" class="h-full" @keydown.shift="shiftDown" @keyup="clearShift">
                    <Uploader
                        ref="internalUploader"
                        :container="container.id"
                        :path="uploadTargetPath ?? path"
                        :enabled="(!uploader || uploadTargetPath !== null) && !preventDragging && canUpload"
                        @updated="uploadsUpdated"
                        @upload-complete="uploadCompleted"
                        @error="uploadError"
                        v-slot="{ dragging }"
                    >
                        <div class="pb-1">
                            <div class="drag-notification" v-show="dragging">
                                <Icon name="upload-cloud-large" class="m-4 size-13" />
                                <span>{{ __('Drop File to Upload') }}</span>
                            </div>

                            <Listing
                                ref="listing"
                                :url="requestUrl"
                                :initial-response="initialResponse"
                                :columns="columns"
                                :sort-column="sortColumn"
                                :sort-direction="sortDirection"
                                :filters="filters"
                                :action-url="actionUrl"
                                :action-context="actionContext"
                                :allow-bulk-actions="mode !== 'tree' && allowBulkActions"
                                :selections="selectedAssets"
                                :max-selections="maxFiles"
                                :preferences-prefix="preferencesPrefix"
                                :additional-parameters="additionalParameters"
                                v-model:search-query="searchQuery"
                                @request-completed="listingRequestCompleted"
                                @update:selections="$emit('selections-updated', $event)"
                            >
                                <template #default="{ items }">
                                    <slot name="header" v-bind="{ canUpload, openFileBrowser, canCreateFolders, startCreatingFolder, mode, modeChanged }">
                                        <Header :title="__(container.title)" icon="assets">
                                            <Dropdown v-if="container.can_edit || container.can_delete || container.can_create">
                                                <DropdownMenu>
                                                    <DropdownItem
                                                        icon="container-add"
                                                        v-if="canCreateContainers"
                                                        :text="__('Create Container')"
                                                        :href="createContainerUrl"
                                                    />
                                                    <DropdownItem
                                                        icon="cog"
                                                        v-if="container.can_edit"
                                                        :text="__('Configure Container')"
                                                        :href="container.edit_url"
                                                    />
                                                    <DropdownItem
                                                        icon="blueprint-edit"
                                                        :text="__('Edit Blueprint')"
                                                        :href="container.blueprint_url"
                                                    />
                                                    <DropdownSeparator v-if="container.can_delete" />
                                                    <DropdownItem
                                                        icon="trash"
                                                        variant="destructive"
                                                        v-if="container.can_delete"
                                                        :text="__('Delete Container')"
                                                        @click="$event.preventDefault(); $refs.deleter.confirm()"
                                                    />
                                                </DropdownMenu>
                                            </Dropdown>

                                            <resource-deleter
                                                ref="deleter"
                                                :resource-title="__(container.title)"
                                                :route="container.delete_url"
                                            />

                                            <Button v-if="canUpload" :text="__('Upload')" icon="upload" @click="openFileBrowser" />
                                            <Button v-if="canCreateFolders" :text="__('Create Folder')" icon="folder-add" @click="startCreatingFolder" />

                                            <ToggleGroup :model-value="mode" @update:model-value="modeChanged">
                                                <ToggleItem icon="tree-expand" value="tree" aria-label="Tree" v-tooltip="'Tree'" />
                                                <ToggleItem icon="layout-grid" value="grid" :aria-label="__('Grid')" v-tooltip="__('Grid')" />
                                                <ToggleItem icon="layout-list" value="table" :aria-label="__('List')" v-tooltip="__('List')" />
                                            </ToggleGroup>
                                        </Header>

                                        <div class="flex items-center gap-2 sm:gap-3 py-3 relative overflow-clip st-overflow-clip-margin">
                                            <div class="flex flex-1 items-center gap-2 sm:gap-3">
                                                <ListingSearch />
                                                <ListingFilters @filters-updated="filtersUpdated" />
                                            </div>
                                            <ListingCustomizeColumns v-if="mode === 'table'" />
                                        </div>
                                    </slot>

                                    <div
                                        v-if="containerIsEmpty && !creatingFolder"
                                        class="rounded-lg border border-dashed border-gray-300 dark:border-gray-700 p-6 text-center text-gray-500"
                                        v-text="__('No results')"
                                    />

                                    <Panel v-else :class="{ 'relative overflow-x-auto overscroll-x-contain': mode === 'table' }">
                                        <PanelHeader class="flex items-center justify-between gap-2 px-1!">
                                            <Breadcrumbs
                                                v-if="!restrictFolderNavigation"
                                                :path="path"
                                                @navigated="selectFolder"
                                            />
                                            <div v-if="mode === 'grid'" class="flex items-center gap-2 mr-2">
                                                <ui-button
                                                    inset
                                                    size="sm"
                                                    variant="ghost"
                                                    icon-only
                                                    :icon="checkerboardIcon"
                                                    v-tooltip="__('Transparency')"
                                                    :aria-label="__('Transparency')"
                                                    @click="cycleCheckerboard"
                                                />
                                                <Slider
                                                    size="sm"
                                                    class="w-24!"
                                                    variant="subtle"
                                                    v-model="gridThumbnailSize"
                                                    :min="60"
                                                    :max="300"
                                                    :step="25"
                                                />
                                            </div>
                                        </PanelHeader>

                                        <Uploads
                                            v-if="uploads.length"
                                            :uploads="uploads"
                                            :allow-selecting-existing="allowSelectingExistingUpload"
                                            class="mb-3 rounded-lg"
                                            @existing-selected="existingUploadSelected"
                                        />

                                        <Table
                                            ref="table"
                                            v-if="mode === 'table'"
                                            :assets="items"
                                            :folders="folders"
                                            :columns="columns"
                                            :visible-columns="visibleColumns"
                                            :is-searching="isSearching"
                                            v-bind="sharedAssetProps"
                                            v-on="sharedAssetEvents"
                                        />

                                        <Grid
                                            ref="grid"
                                            v-if="mode === 'grid'"
                                            :assets="items"
                                            :action-url="actionUrl"
                                            :thumbnail-size="gridThumbnailSize"
                                            :selected-assets="selectedAssets"
                                            :show-checkerboard="showCheckerboard"
                                            :checkerboard-mode="checkerboardMode"
                                            v-bind="sharedAssetProps"
                                            v-on="sharedAssetEvents"
                                        />

                                        <AssetTree
                                            ref="tree"
                                            v-if="mode === 'tree'"
                                            :assets="items"
                                            :folders="folders"
                                            :container="container"
                                            :action-url="actionUrl"
                                            :action-context="actionContext"
                                            :folder-action-url="folderActionUrl"
                                            :selected-assets="selectedAssets"
                                            :max-files="maxFiles"
                                            :path="path"
                                            :folder="folder"
                                            :columns="columns"
                                            :visible-columns="visibleColumns"
                                            :is-searching="isSearching"
                                            :creating-folder="creatingFolder"
                                            :creating-folder-error="creatingFolderError"
                                            :can-upload="canUpload"
                                            :restrict-folder-navigation="restrictFolderNavigation"
                                            :asset-picker="assetPicker"
                                            :preloaded-folders="cpTreeMeta?.preloaded_folders ?? null"
                                            @action-completed="actionCompleted"
                                            @action-started="actionStarted"
                                            @edit="edit"
                                            @edit-asset="$emit('edit-asset', $event)"
                                            @select-folder="selectFolder"
                                            @create-folder="createFolder"
                                            @upload-folder="uploadToFolder"
                                            @cancel-creating-folder="creatingFolder = false; creatingFolderError = false"
                                            @prevent-dragging="preventDragging = $event"
                                            @refresh-listing="refreshAssetTreeListing"
                                            @update:creatingFolderError="creatingFolderError = $event"
                                            @asset-data-selected="$emit('asset-data-selected', $event)"
                                            @selections-updated="$emit('selections-updated', $event)"
                                        />

                                        <PanelFooter v-if="mode !== 'tree'">
                                            <ListingPagination />
                                        </PanelFooter>
                                    </Panel>

                                    <slot name="footer" />
                                </template>
                            </Listing>
                        </div>
                    </Uploader>

                    <AssetEditor
                        v-if="showAssetEditor"
                        :id="editedAssetId"
                        @previous="editPreviousAsset"
                        @next="editNextAsset"
                        @closed="closeAssetEditor"
                        @saved="assetSaved"
                        @action-started="actionStarted"
                        @action-completed="actionCompleted"
                    />
                </div>
            `,
            computed: {
                requestUrl() {
                    if (this.mode === 'tree') {
                        const path = this.isSearching && ! this.restrictFolderNavigation ? '' : (this.path || '');

                        return cp_url(`api/asset-browser-tree/${this.container.id}/${this.encodeTreePath(path)}`).replace(/\/$/, '');
                    }

                    return this.isSearching
                        ? cp_url(
                              `assets/browse/search/${this.container.id}/${this.restrictFolderNavigation ? this.path : ''}`,
                          ).replace(/\/$/, '')
                        : cp_url(`assets/browse/folders/${this.container.id}/${this.path || ''}`).replace(/\/$/, '');
                },

                additionalParameters() {
                    if (this.mode === 'tree') {
                        return {
                            assetPicker: this.assetPicker ? 1 : undefined,
                            refresh: this.assetTreeRefreshKey ? 1 : undefined,
                            _: this.assetTreeRefreshKey || undefined,
                            selectedAssets: this.assetPicker ? this.selectedAssets : undefined,
                            queryScopes: this.queryScopes,
                            page: undefined,
                            perPage: undefined,
                        };
                    }

                    return {
                        assetPicker: this.assetPicker ? 1 : undefined,
                        queryScopes: this.queryScopes,
                    };
                },
            },
            props: {
                assetPicker: { type: Boolean, default: false },
            },
            data() {
                return {
                    uploadTargetPath: null,
                    cpTreeMeta: null,
                    assetTreeRefreshKey: null,
                };
            },
            mounted() {
                if (! this.getPreference('mode')) {
                    this.mode = 'tree';
                }
            },
            methods: {
                encodeTreePath(path) {
                    return String(path || '')
                        .split('/')
                        .filter((segment) => segment.length)
                        .map((segment) => encodeURIComponent(segment))
                        .join('/');
                },

                modeChanged(mode) {
                    this.mode = mode;
                    this.$nextTick(() => this.$refs.listing?.refresh());
                },

                listingRequestCompleted(payload) {
                    this.cpTreeMeta = payload?.response?.data?.meta || {};

                    if (original.methods?.listingRequestCompleted) {
                        original.methods.listingRequestCompleted.call(this, payload);
                    }
                },

                normalizeTreePath(path) {
                    return String(path || '').replace(/^\/+|\/+$/g, '');
                },

                openFileBrowser() {
                    this.uploadTargetPath = null;
                    (this.uploader || this.$refs.internalUploader).browse();
                },

                uploadToFolder(path) {
                    this.uploadTargetPath = this.normalizeTreePath(path);
                    this.$nextTick(() => this.$refs.internalUploader?.browse());
                },

                refreshAssetTreeListing() {
                    this.assetTreeRefreshKey = Date.now();
                    this.$nextTick(() => this.$refs.listing?.refresh());
                },

                uploadCompleted(asset, uploads = []) {
                    const targetPath = this.normalizeTreePath(this.uploadTargetPath ?? this.path);
                    const currentPath = this.normalizeTreePath(this.path);

                    if (this.autoselectUploads) {
                        this.sortColumn = 'last_modified';
                        this.sortDirection = 'desc';

                        if (this.maxFiles === 1) {
                            this.selectedAssets.splice(0, this.selectedAssets.length, asset.id);
                        } else if (! this.reachedSelectionLimit) {
                            this.selectedAssets.push(asset.id);
                        }

                        this.$emit('selections-updated', this.selectedAssets);
                    }

                    if (targetPath === currentPath) {
                        this.loadAssets();
                    }

                    this.$refs.tree?.refreshFolderPath(targetPath, {
                        force: true,
                        open: true,
                        refreshListing: false,
                    });
                    this.$toast.success(__(':file uploaded', { file: asset.basename }));

                    if (! uploads.length || uploads.length <= 1) {
                        this.uploadTargetPath = null;
                    }
                },
            },
        });

        installAssetsFieldtypeTreeSelector();
    });
}

function installAssetsFieldtypeTreeSelector() {
    const originalFieldtype = Statamic.$app.component('assets-fieldtype');
    const treeBrowser = Statamic.$app.component('asset-browser');
    const originalSelector = originalFieldtype?.components?.Selector;

    if (! originalFieldtype || originalFieldtype.__statamicCpAssetTreeSelector || ! originalSelector || ! treeBrowser) {
        return;
    }

    const treeSelector = {
        name: 'AssetSelectorWithTreeMode',
        extends: originalSelector,
        components: {
            ...(originalSelector.components || {}),
            AssetBrowser: treeBrowser,
        },
        __statamicCpAssetTreeSelector: true,
        template: `
            <Uploader
                ref="uploader"
                :container="container.id"
                :path="currentPath"
                :enabled="container.can_upload"
                @updated="(uploads) => $refs.browser?.uploadsUpdated(uploads)"
                @upload-complete="(asset) => $refs.browser?.uploadCompleted(asset)"
                @error="(upload, uploads) => $refs.browser?.uploadError(upload, uploads)"
                v-slot="{ dragging }"
            >
                <div class="relative h-full">
                    <div class="drag-notification" v-show="dragging">
                        <Icon name="upload-cloud-large" class="m-4 size-13" />
                        <span>{{ __('Drop File to Upload') }}</span>
                    </div>

                    <div class="flex h-full min-h-0 flex-col">
                        <div class="flex flex-1 flex-col gap-4 overflow-auto p-4">
                            <AssetBrowser
                                ref="browser"
                                :container="container"
                                :initial-per-page="$config.get('paginationSize')"
                                :initial-columns="columns"
                                :selected-path="folder"
                                :selected-assets="browserSelections"
                                :restrict-folder-navigation="restrictFolderNavigation"
                                :max-files="maxFiles"
                                :query-scopes="queryScopes"
                                :autoselect-uploads="true"
                                :uploader="uploaderInstance"
                                :asset-picker="true"
                                allow-selecting-existing-upload
                                :allow-bulk-actions="false"
                                @asset-data-selected="assetDataSelected"
                                @selections-updated="selectionsUpdated"
                                @edit-asset="toggleAssetSelection"
                                @initialized="focusSearchInput"
                                @path-changed="currentPath = $event"
                            >
                                <template #initializing>
                                    <div class="flex flex-1">
                                        <div class="absolute inset-0 z-200 flex items-center justify-center text-center">
                                            <Icon name="loading" />
                                        </div>
                                    </div>
                                </template>

                                <template #header="{ canUpload, openFileBrowser, canCreateFolders, startCreatingFolder, mode, modeChanged }">
                                    <div class="flex items-center gap-2 sm:gap-3 mb-4">
                                        <div class="flex flex-1 items-center gap-2 sm:gap-3">
                                            <Search ref="search" />
                                        </div>

                                        <Button v-if="canUpload" :text="__('Upload')" icon="upload" @click="openFileBrowser" />
                                        <Button v-if="canCreateFolders" :text="__('Create Folder')" icon="folder-add" @click="startCreatingFolder" />

                                        <ToggleGroup :model-value="mode" @update:model-value="modeChanged">
                                            <ToggleItem icon="tree-expand" value="tree" aria-label="Tree" v-tooltip="'Tree'" />
                                            <ToggleItem icon="layout-grid" value="grid" :aria-label="__('Grid')" v-tooltip="__('Grid')" />
                                            <ToggleItem icon="layout-list" value="table" :aria-label="__('List')" v-tooltip="__('List')" />
                                        </ToggleGroup>
                                    </div>
                                </template>
                            </AssetBrowser>
                        </div>

                        <div class="flex items-center justify-between border-t bg-gray-100 dark:bg-gray-850 dark:border-gray-700 px-4 py-2 sm:p-4">
                            <div
                                class="dark:text-gray-200 text-sm text-gray-700"
                                v-text="
                                    hasMaxFiles
                                        ? __n(':count/:max selected', browserSelections, { max: maxFiles })
                                        : __n(':count asset selected|:count assets selected', browserSelections)
                                "
                            />

                            <div class="flex items-center space-x-3">
                                <Button variant="ghost" @click="close">
                                    {{ __('Cancel') }}
                                </Button>

                                <Button variant="primary" @click="select">
                                    {{ __('Select') }}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </Uploader>
        `,
        data() {
            return {
                ...(originalSelector.data?.call(this) || {}),
                selectedAssetDataById: {},
            };
        },
        methods: {
            ...(originalSelector.methods || {}),
            assetDataSelected(asset) {
                if (! asset?.id) {
                    return;
                }

                this.selectedAssetDataById = {
                    ...this.selectedAssetDataById,
                    [asset.id]: this.fieldtypeAssetData(asset),
                };
            },
            toggleAssetSelection(asset) {
                this.assetDataSelected(asset);

                if (originalSelector.methods?.toggleAssetSelection) {
                    originalSelector.methods.toggleAssetSelection.call(this, asset);
                }
            },
            select() {
                const selectedAssets = this.browserSelections
                    .map((id) => this.selectedAssetDataById[id])
                    .filter(Boolean);

                this.$emit('selected', selectedAssets.length === this.browserSelections.length
                    ? { selections: this.browserSelections, assets: selectedAssets }
                    : this.browserSelections);
                this.close();
            },
            fieldtypeAssetData(asset) {
                const extension = String(asset.extension || '').toLowerCase();
                const isSvg = extension === 'svg';
                const isImage = asset.isImage ?? ['avif', 'gif', 'jpg', 'jpeg', 'png', 'svg', 'webp'].includes(extension);

                return {
                    id: asset.id,
                    basename: asset.basename,
                    reference: asset.reference || asset.id,
                    extension,
                    size: asset.size || '',
                    isImage,
                    url: asset.url,
                    downloadUrl: asset.downloadUrl || asset.url,
                    isSvg,
                    isMedia: asset.isMedia ?? isImage,
                    isEditable: asset.isEditable ?? asset.editable ?? false,
                    isViewable: asset.isViewable ?? true,
                    thumbnail: asset.thumbnail || null,
                    values: asset.values || { alt: null },
                    meta: asset.meta || {},
                    can_be_transparent: asset.can_be_transparent ?? ['avif', 'png', 'svg', 'webp'].includes(extension),
                };
            },
        },
    };

    Statamic.$app.component('assets-fieldtype', {
        name: 'AssetsFieldtypeWithTreeSelector',
        extends: originalFieldtype,
        components: {
            ...(originalFieldtype.components || {}),
            Selector: treeSelector,
        },
        __statamicCpAssetTreeSelector: true,
        methods: {
            ...(originalFieldtype.methods || {}),
            assetsSelected(selection) {
                if (selection?.assets?.length && selection.assets.length === selection.selections?.length) {
                    this.loading = false;
                    this.assets = selection.assets;
                    this.lockDynamicFolder();

                    return;
                }

                originalFieldtype.methods.assetsSelected.call(this, selection);
            },
        },
    });
}
