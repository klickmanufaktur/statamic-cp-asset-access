<template>
    <div class="statamic-cp-tree statamic-cp-asset-browser-tree">
        <!--
            Die Ladeanzeige erscheint nur, solange ueberhaupt keine Ordner
            vorliegen. Stehen die Wurzelknoten bereits fest, wird der Baum sofort
            gezeigt und das Nachladen der geoeffneten Unterordner laeuft im
            Hintergrund. Ohne das blendet hydrating den kompletten Baum aus,
            wodurch Ordner samt Symbolen und Auf-/Zuklapp-Schaltern erst
            verzoegert erscheinen.
        -->
        <div v-if="hydrating && !rootFolderNodes.length" class="statamic-cp-tree__state">
            <Icon name="loading" class="statamic-cp-asset-browser-tree__loading-icon" aria-hidden="true" />
            Lädt...
        </div>

        <div v-else-if="isSearching && !assets.length" class="statamic-cp-tree__state">Keine Treffer.</div>

        <ul
            v-else
            class="statamic-cp-tree__list statamic-cp-asset-browser-tree__list"
            :class="{ 'statamic-cp-asset-browser-tree__list--drop-root': isRootDropTarget }"
            role="tree"
            @dragover.prevent="dragOverRoot"
            @drop.prevent="dropOnRoot"
            @dragleave.self="clearDropTarget"
        >
            <AssetTreeNode
                v-for="(folderNode, index) in rootFolderNodes"
                :key="folderNode.id"
                :node="folderNode"
                :depth="1"
                :is-last="isRootFolderLast(index)"
                :container="container"
                :action-url="actionUrl"
                :folder-action-url="folderActionUrl"
                :selected-assets="selectedAssets"
                :selected-folders="selectedFolders"
                :max-files="maxFiles"
                :open-ids="openIds"
                :loaded-folders="loadedFolders"
                :dragging="dragging"
                :columns="columns"
                :visible-columns="visibleColumns"
                :current-path="normalizedPath"
                :asset-picker="assetPicker"
                :can-upload="canUpload"
                :drop-target-path="dropTargetPath"
                :folders-with-created-children="foldersWithCreatedChildren"
                @toggle="toggleFolder"
                @select-folder="$emit('select-folder', $event)"
                @filter-folder="$emit('select-folder', $event)"
                @refresh-folder="refreshFolderPath($event, { force: true, open: true, notify: true })"
                @upload-folder="$emit('upload-folder', $event)"
                @create-folder-in-folder="openCreateFolderModal"
                @toggle-folder-selection="toggleFolderSelection"
                @edit="editAsset"
                @toggle-asset="toggleAssetSelection"
                @action-completed="actionCompleted"
                @drag-start="dragStart"
                @drag-over="dragOver"
                @drag-end="dragEnd"
                @drop-on-folder="dropOnFolder"
                @drop-clear="clearDropTarget"
            />

            <AssetTreeCreateFolderNode
                v-if="creatingFolder"
                :error="creatingFolderError"
                @create="$emit('create-folder', $event)"
                @cancel="$emit('cancel-creating-folder')"
                @update-error="$emit('update:creatingFolderError', $event)"
            />

            <AssetTreeNode
                v-for="(asset, index) in assets"
                :key="asset.id"
                :node="assetNode(asset)"
                :depth="1"
                :is-last="index === assets.length - 1"
                :container="container"
                :action-url="actionUrl"
                :folder-action-url="folderActionUrl"
                :selected-assets="selectedAssets"
                :selected-folders="selectedFolders"
                :max-files="maxFiles"
                :open-ids="openIds"
                :loaded-folders="loadedFolders"
                :dragging="dragging"
                :columns="columns"
                :visible-columns="visibleColumns"
                :current-path="normalizedPath"
                :asset-picker="assetPicker"
                :can-upload="canUpload"
                :drop-target-path="dropTargetPath"
                :folders-with-created-children="foldersWithCreatedChildren"
                :index="index"
                @toggle="toggleFolder"
                @select-folder="$emit('select-folder', $event)"
                @filter-folder="$emit('select-folder', $event)"
                @refresh-folder="refreshFolderPath($event, { force: true, open: true, notify: true })"
                @upload-folder="$emit('upload-folder', $event)"
                @create-folder-in-folder="openCreateFolderModal"
                @toggle-folder-selection="toggleFolderSelection"
                @edit="editAsset"
                @toggle-asset="toggleAssetSelection"
                @action-completed="actionCompleted"
                @drag-start="dragStart"
                @drag-over="dragOver"
                @drag-end="dragEnd"
                @drop-on-folder="dropOnFolder"
                @drop-clear="clearDropTarget"
            />
        </ul>

        <BulkActions
            v-if="actionUrl"
            :url="actionUrl"
            :selections="bulkSelections"
            :context="actionContext"
            @started="bulkActionStarted"
            @completed="bulkActionCompleted"
            v-slot="{ actions }"
        >
            <TreeBulkActionsFloatingToolbar
                :actions="trackBulkActions(actions)"
                :visible="selectedAssets.length > 0"
                :selections="selectedAssets"
                :clear-selections="clearAssetSelections"
            />
        </BulkActions>

        <Modal
            :title="__('Create Folder')"
            v-model:open="createFolderModalOpen"
            blur
        >
            <form @submit.prevent="submitCreateFolderModal">
                <Field :label="__('Folder name')" :error="createFolderModalError">
                    <Input
                        v-model="createFolderName"
                        focus
                        :disabled="createFolderSaving"
                        @update:modelValue="createFolderModalError = null"
                    />
                </Field>
            </form>

            <template #footer>
                <div class="flex items-center justify-end gap-3 pt-3 pb-1">
                    <ModalClose>
                        <Button variant="ghost" :text="__('Cancel')" :disabled="createFolderSaving" />
                    </ModalClose>
                    <Button
                        variant="primary"
                        :text="__('Create')"
                        :disabled="createFolderSubmitDisabled"
                        @click="submitCreateFolderModal"
                    />
                </div>
            </template>
        </Modal>
    </div>
</template>

<script>
import { Button, ButtonGroup, Checkbox, Context, ContextItem, ContextMenu, ContextSeparator, DragHandle, Dropdown, DropdownItem, DropdownMenu, DropdownSeparator, Editable, Field, Icon, Input, Modal, ModalClose } from '@statamic/cms/ui';
import { ItemActions } from '@statamic/cms';

const STORAGE_KEY_PREFIX = 'statamic.cp_asset_browser.tree.open_ids';

const AssetActionsMenu = {
    name: 'AssetActionsMenu',

    components: {
        ContextItem,
        ContextMenu,
        ContextSeparator,
        DropdownItem,
        DropdownMenu,
        DropdownSeparator,
    },

    props: {
        actions: { type: Array, default: () => [] },
        editable: { type: Boolean, default: false },
        dropdown: { type: Boolean, default: false },
    },

    emits: ['edit', 'run'],

    template: `
        <DropdownMenu v-if="dropdown">
            <DropdownItem :text="__(editable ? 'Edit' : 'View')" icon="edit" @click="$emit('edit')" />
            <DropdownSeparator v-if="actions.length" />
            <DropdownItem
                v-for="action in actions"
                :key="action.handle"
                :text="__(action.title)"
                :icon="action.icon"
                :variant="action.dangerous ? 'destructive' : 'default'"
                @click="$emit('run', action)"
            />
        </DropdownMenu>
        <ContextMenu v-else>
            <ContextItem :text="__(editable ? 'Edit' : 'View')" icon="edit" @click="$emit('edit')" />
            <ContextSeparator v-if="actions.length" />
            <ContextItem
                v-for="action in actions"
                :key="action.handle"
                :text="__(action.title)"
                :icon="action.icon"
                :variant="action.dangerous ? 'destructive' : 'default'"
                @click="$emit('run', action)"
            />
        </ContextMenu>
    `,
};

const FolderActionsMenu = {
    name: 'FolderActionsMenu',

    components: {
        ContextItem,
        ContextMenu,
        ContextSeparator,
        DropdownItem,
        DropdownMenu,
        DropdownSeparator,
    },

    props: {
        actions: { type: Array, default: () => [] },
        dropdown: { type: Boolean, default: false },
        isFiltered: { type: Boolean, default: false },
        canCreateFolder: { type: Boolean, default: false },
        canUpload: { type: Boolean, default: false },
    },

    emits: ['create', 'filter', 'refresh', 'run', 'upload'],

    template: `
        <DropdownMenu v-if="dropdown">
            <DropdownItem
                :text="isFiltered ? 'Filteransicht aufheben' : 'Filteransicht'"
                icon="filter"
                @click="$emit('filter')"
            />
            <DropdownItem
                text="Aktualisieren"
                icon="sync"
                @click="$emit('refresh')"
            />
            <DropdownItem
                v-if="canCreateFolder"
                :text="__('Create Folder')"
                icon="folder-add"
                @click="$emit('create')"
            />
            <DropdownItem
                v-if="canUpload"
                :text="__('Upload')"
                icon="upload"
                @click="$emit('upload')"
            />
            <DropdownSeparator v-if="actions.length" />
            <DropdownItem
                v-for="action in actions"
                :key="action.handle"
                :text="__(action.title)"
                :icon="action.icon"
                :variant="action.dangerous ? 'destructive' : 'default'"
                @click="$emit('run', action)"
            />
        </DropdownMenu>
        <ContextMenu v-else>
            <ContextItem
                :text="isFiltered ? 'Filteransicht aufheben' : 'Filteransicht'"
                icon="filter"
                @click="$emit('filter')"
            />
            <ContextItem
                text="Aktualisieren"
                icon="sync"
                @click="$emit('refresh')"
            />
            <ContextItem
                v-if="canCreateFolder"
                :text="__('Create Folder')"
                icon="folder-add"
                @click="$emit('create')"
            />
            <ContextItem
                v-if="canUpload"
                :text="__('Upload')"
                icon="upload"
                @click="$emit('upload')"
            />
            <ContextSeparator v-if="actions.length" />
            <ContextItem
                v-for="action in actions"
                :key="action.handle"
                :text="__(action.title)"
                :icon="action.icon"
                :variant="action.dangerous ? 'destructive' : 'default'"
                @click="$emit('run', action)"
            />
        </ContextMenu>
    `,
};

const AssetTreeCreateFolderNode = {
    name: 'AssetTreeCreateFolderNode',

    components: {
        Editable,
        Icon,
    },

    props: {
        error: { type: Boolean, default: false },
    },

    emits: ['create', 'cancel', 'update-error'],

    data() {
        return {
            name: null,
        };
    },

    watch: {
        name() {
            if (this.error) {
                this.$emit('update-error', null);
            }
        },
    },

    mounted() {
        this.$nextTick(() => this.$refs.input?.edit());
    },

    template: `
        <li class="statamic-cp-tree__item statamic-cp-tree__item--leaf statamic-cp-asset-browser-tree__item">
            <span class="statamic-cp-tree__spacer" aria-hidden="true"></span>
            <div class="statamic-cp-tree__row statamic-cp-asset-browser-tree__row">
                <Icon name="folder-add" class="statamic-cp-asset-browser-tree__folder-icon" aria-hidden="true" />
                <Editable
                    ref="input"
                    v-model:modelValue="name"
                    :start-with-edit-mode="true"
                    submit-mode="enter"
                    :placeholder="__('Name')"
                    :class="['statamic-cp-asset-browser-tree__editable', { 'st-has-error': error }]"
                    @submit="$emit('create', name)"
                    @cancel="$emit('cancel')"
                />
            </div>
        </li>
    `,
};

const AssetTreeNode = {
    name: 'AssetTreeNode',

    components: {
        AssetActionsMenu,
        Checkbox,
        Context,
        DragHandle,
        Dropdown,
        FolderActionsMenu,
        Icon,
        ItemActions,
    },

    props: {
        node: { type: Object, required: true },
        depth: { type: Number, required: true },
        isLast: { type: Boolean, default: false },
        container: { type: Object, required: true },
        actionUrl: { type: String, default: null },
        folderActionUrl: { type: String, default: null },
        selectedAssets: { type: Array, default: () => [] },
        selectedFolders: { type: Array, default: () => [] },
        maxFiles: { type: Number, default: undefined },
        openIds: { type: Array, required: true },
        loadedFolders: { type: Object, required: true },
        dragging: { type: Object, default: null },
        columns: { type: Array, default: () => [] },
        visibleColumns: { type: Array, default: () => [] },
        currentPath: { type: String, default: '' },
        assetPicker: { type: Boolean, default: false },
        canUpload: { type: Boolean, default: false },
        dropTargetPath: { type: String, default: null },
        foldersWithCreatedChildren: { type: Array, default: () => [] },
        index: { type: Number, default: null },
    },

    emits: ['toggle', 'select-folder', 'filter-folder', 'refresh-folder', 'upload-folder', 'create-folder-in-folder', 'toggle-folder-selection', 'edit', 'toggle-asset', 'action-started', 'action-completed', 'drag-start', 'drag-over', 'drag-end', 'drop-on-folder', 'drop-clear'],

    data() {
        return {
            pendingActionHandle: null,
        };
    },

    computed: {
        isFolder() {
            return this.node.type === 'folder';
        },

        isAsset() {
            return this.node.type === 'asset';
        },

        folderState() {
            return this.isFolder ? this.loadedFolders[this.node.path] : null;
        },

        childFolders() {
            return this.folderState?.folders || [];
        },

        childAssets() {
            return this.folderState?.assets || [];
        },

        hasChildren() {
            return this.isFolder && (
                this.node.has_children
                || this.childFolders.length > 0
                || this.childAssets.length > 0
                || this.foldersWithCreatedChildren.includes(this.node.path)
            );
        },

        canUploadToFolder() {
            return this.canUpload && this.node.can_upload !== false;
        },

        isOpen() {
            return this.openIds.includes(this.node.id);
        },

        isLoading() {
            return Boolean(this.folderState?.loading);
        },

        isFiltered() {
            return this.isFolder && this.normalizePath(this.currentPath) === this.normalizePath(this.node.path);
        },

        isSelected() {
            return this.isAsset && this.selectedAssets.includes(this.node.id);
        },

        isFolderSelected() {
            return this.isFolder && this.selectedFolders.includes(this.node.path);
        },

        isNodeSelected() {
            return this.isSelected || this.isFolderSelected;
        },

        isDropTarget() {
            return this.isFolder && this.dropTargetPath === this.node.path;
        },

        canDrag() {
            if (this.isFolder) {
                return this.node.actions?.some((action) => action.handle === 'move_asset_folder');
            }

            return this.node.actions?.some((action) => action.handle === 'move_asset');
        },

        rowClasses() {
            return {
                'statamic-cp-tree__item--open': this.isOpen,
                'statamic-cp-tree__item--leaf': !this.hasChildren,
                'statamic-cp-tree__item--last': this.isLast,
                'statamic-cp-asset-browser-tree__item--asset': this.isAsset,
                'statamic-cp-asset-browser-tree__item--folder': this.isFolder,
                'statamic-cp-asset-browser-tree__item--selected': this.isNodeSelected,
                'statamic-cp-asset-browser-tree__item--dragging': this.isBeingDragged(),
                'statamic-cp-tree__item--drop-inside': this.isDropTarget,
            };
        },
    },

    methods: {
        toggle() {
            if (this.isFolder) {
                this.$emit('toggle', this.node.path);
            }
        },

        runAction(action) {
            this.pendingActionHandle = action.handle;
            action.run();
        },

        itemActionCompleted(successful, data) {
            this.$emit('action-completed', {
                action: this.pendingActionHandle,
                data,
                parentPath: this.isFolder ? this.parentFolder(this.node.path) : this.assetFolder(this.node.id),
                path: this.isFolder ? this.node.path : this.node.id,
                successful,
                type: this.node.type,
            });

            this.pendingActionHandle = null;
        },

        filterFolder() {
            if (this.isFolder) {
                this.$emit('filter-folder', this.isFiltered ? '' : this.node.path);
            }
        },

        edit() {
            if (this.isAsset) {
                this.$emit('edit', this.node.id);
            }
        },

        assetClicked(event) {
            if (this.assetPicker) {
                event.preventDefault();
                event.stopPropagation();
                this.toggleAsset(event);
                return;
            }

            if (this.isMultiSelectEvent(event)) {
                event.preventDefault();
                event.stopPropagation();
                this.toggleAsset(event);
                return;
            }

            this.edit();
        },

        folderClicked(event) {
            if (this.isMultiSelectEvent(event)) {
                event.preventDefault();
                event.stopPropagation();
                this.$emit('toggle-folder-selection', this.node.path);
                return;
            }

            this.$emit('select-folder', this.node.path);
        },

        toggleAsset(event) {
            if (this.isAsset) {
                this.$emit('toggle-asset', { id: this.node.id, asset: this.node, index: this.index, event });
            }
        },

        isMultiSelectEvent(event) {
            return Boolean(event?.ctrlKey || event?.metaKey);
        },

        isBeingDragged() {
            if (! this.dragging?.items?.length) {
                return false;
            }

            return this.dragging.items.some((item) => (
                item.type === this.node.type
                && (this.isAsset ? item.id === this.node.id : item.path === this.node.path)
            ));
        },

        dragStart(event) {
            if (! this.canDrag) {
                event.preventDefault();
                return;
            }

            event.dataTransfer.effectAllowed = 'move';
            event.dataTransfer.setData('text/plain', this.node.id);

            const items = this.dragItems();

            event.dataTransfer.setData('application/json', JSON.stringify(items));

            this.$emit('drag-start', {
                items,
                assetAction: this.node.actions?.find((action) => action.handle === 'move_asset') || null,
                folderAction: this.node.actions?.find((action) => action.handle === 'move_asset_folder') || null,
            });
        },

        dragItems() {
            if (this.isAsset) {
                const selectedIds = this.selectedAssets.includes(this.node.id)
                    ? this.selectedAssets
                    : [this.node.id];

                return [...new Set(selectedIds)].map((id) => ({
                    type: 'asset',
                    id,
                }));
            }

            const selectedPaths = this.selectedFolders.includes(this.node.path)
                ? this.selectedFolders
                : [this.node.path];

            return [...new Set(selectedPaths)].map((path) => ({
                type: 'folder',
                id: `folder:${path}`,
                path,
            }));
        },

        dragOver(event) {
            if (! this.canDropOnFolder()) {
                return;
            }

            event.dataTransfer.dropEffect = 'move';
            this.$emit('drag-over', this.node.path);
        },

        drop(event) {
            if (! this.canDropOnFolder()) {
                return;
            }

            this.$emit('drop-on-folder', this.node);
        },

        canDropOnFolder() {
            if (! this.isFolder || ! this.dragging?.items?.length || this.node.can_manage === false) {
                return false;
            }

            return this.dragging.items.every((item) => {
                if (item.type === 'asset') {
                    return this.assetFolder(item.id) !== this.node.path;
                }

                return item.path !== this.node.path && ! this.pathIsWithin(this.node.path, item.path);
            });
        },

        assetFolder(id) {
            const path = String(id || '').split('::').slice(1).join('::');
            const segments = path.split('/');

            segments.pop();

            return this.normalizePath(segments.join('/'));
        },

        pathIsWithin(path, root) {
            const normalizedPath = this.normalizePath(path);
            const normalizedRoot = this.normalizePath(root);

            return normalizedRoot !== '' && normalizedPath.startsWith(`${normalizedRoot}/`);
        },

        parentFolder(path) {
            const segments = this.normalizePath(path).split('/').filter(Boolean);

            segments.pop();

            return segments.join('/');
        },

        normalizePath(path) {
            return String(path || '').replace(/^\/+|\/+$/g, '');
        },
    },

    template: `
        <li
            class="statamic-cp-tree__item statamic-cp-asset-browser-tree__item"
            :class="rowClasses"
            role="treeitem"
            :aria-expanded="hasChildren ? String(isOpen) : undefined"
            :style="{ '--tree-depth': depth }"
        >
            <button
                v-if="hasChildren"
                class="statamic-cp-tree__toggle statamic-cp-asset-browser-tree__toggle"
                :class="{ 'is-open': isOpen }"
                type="button"
                :aria-label="isOpen ? 'Einklappen' : 'Ausklappen'"
                @click.stop="toggle"
            >
                <span class="statamic-cp-tree__toggle-label" aria-hidden="true"></span>
            </button>
            <span v-else class="statamic-cp-tree__spacer" aria-hidden="true"></span>

            <div
                class="statamic-cp-tree__row statamic-cp-asset-browser-tree__row"
                @dragover.prevent.stop="dragOver"
                @drop.prevent.stop="drop"
                @dragleave.stop="$emit('drop-clear')"
            >
                <ItemActions
                    v-if="isAsset"
                    :url="actionUrl"
                    :actions="node.actions"
                    :item="node.id"
                    @completed="itemActionCompleted"
                    v-slot="{ actions }"
                >
                    <Context side="bottom" align="start">
                        <template #trigger>
                            <div class="statamic-cp-asset-browser-tree__main">
                                <Checkbox
                                    class="statamic-cp-asset-browser-tree__checkbox"
                                    :model-value="isSelected"
                                    :label="node.basename"
                                    align="center"
                                    solo
                                    @update:modelValue="toggleAsset"
                                    @click.stop
                                />
                                <button class="statamic-cp-asset-browser-tree__asset-button" type="button" @click="assetClicked">
                                    <span class="statamic-cp-asset-browser-tree__preview" aria-hidden="true">
                                        <img
                                            v-if="node.thumbnail"
                                            :src="node.thumbnail"
                                            loading="lazy"
                                            class="statamic-cp-asset-browser-tree__thumb"
                                            :draggable="false"
                                        />
                                        <file-icon
                                            v-else
                                            :extension="node.extension"
                                            class="statamic-cp-asset-browser-tree__thumb statamic-cp-asset-browser-tree__thumb--icon"
                                        />
                                    </span>
                                    <span class="statamic-cp-asset-browser-tree__text">
                                        <span class="statamic-cp-tree__title statamic-cp-asset-browser-tree__title">{{ node.basename }}</span>
                                    </span>
                                </button>
                            </div>
                        </template>

                        <AssetActionsMenu
                            :actions="actions"
                            :editable="node.editable"
                            @edit="edit"
                            @run="runAction"
                        />
                    </Context>

                    <Dropdown class="statamic-cp-asset-browser-tree__item-menu" placement="left-start">
                        <AssetActionsMenu
                            dropdown
                            :actions="actions"
                            :editable="node.editable"
                            @edit="edit"
                            @run="runAction"
                        />
                    </Dropdown>
                </ItemActions>

                <ItemActions
                    v-else
                    :url="folderActionUrl"
                    :actions="node.actions"
                    :item="node.path"
                    @completed="itemActionCompleted"
                    v-slot="{ actions }"
                >
                    <Context side="bottom" align="start">
                        <template #trigger>
                            <div class="statamic-cp-asset-browser-tree__main">
                                <button class="statamic-cp-asset-browser-tree__folder-button" type="button" @click="folderClicked">
                                    <file-icon extension="folder" class="statamic-cp-asset-browser-tree__folder-icon" aria-hidden="true" />
                                    <span class="statamic-cp-asset-browser-tree__text">
                                        <span class="statamic-cp-tree__title statamic-cp-asset-browser-tree__title">{{ node.basename }}</span>
                                    </span>
                                </button>
                            </div>
                        </template>

                        <FolderActionsMenu
                            :actions="actions"
                            :is-filtered="isFiltered"
                            :can-create-folder="node.can_create"
                            :can-upload="canUploadToFolder"
                            @filter="filterFolder"
                            @refresh="$emit('refresh-folder', node.path)"
                            @create="$emit('create-folder-in-folder', node.path)"
                            @upload="$emit('upload-folder', node.path)"
                            @run="runAction"
                        />
                    </Context>

                    <Dropdown class="statamic-cp-asset-browser-tree__item-menu" placement="left-start">
                        <FolderActionsMenu
                            dropdown
                            :actions="actions"
                            :is-filtered="isFiltered"
                            :can-create-folder="node.can_create"
                            :can-upload="canUploadToFolder"
                            @filter="filterFolder"
                            @refresh="$emit('refresh-folder', node.path)"
                            @create="$emit('create-folder-in-folder', node.path)"
                            @upload="$emit('upload-folder', node.path)"
                            @run="runAction"
                        />
                    </Dropdown>
                </ItemActions>

                <DragHandle
                    v-if="canDrag"
                    class="statamic-cp-asset-browser-tree__drag"
                    draggable="true"
                    title="Verschieben"
                    @dragstart.stop="dragStart"
                    @dragend="$emit('drag-end')"
                />
            </div>

            <ul
                v-if="hasChildren && isOpen"
                class="statamic-cp-tree__children"
                role="group"
            >
                <li v-if="isLoading" class="statamic-cp-tree__item statamic-cp-tree__item--leaf statamic-cp-asset-browser-tree__item">
                    <span class="statamic-cp-tree__spacer" aria-hidden="true"></span>
                    <div class="statamic-cp-tree__row statamic-cp-asset-browser-tree__row">
                        <span class="statamic-cp-asset-browser-tree__loading">
                            <Icon name="loading" class="statamic-cp-asset-browser-tree__loading-icon" aria-hidden="true" />
                            Lädt...
                        </span>
                    </div>
                </li>

                <AssetTreeNode
                    v-for="(childFolder, childIndex) in childFolders"
                    :key="childFolder.id"
                    :node="childFolder"
                    :depth="depth + 1"
                    :is-last="childIndex === childFolders.length - 1 && !childAssets.length"
                    :container="container"
                    :action-url="actionUrl"
                    :folder-action-url="folderActionUrl"
                    :selected-assets="selectedAssets"
                    :selected-folders="selectedFolders"
                    :max-files="maxFiles"
                    :open-ids="openIds"
                    :loaded-folders="loadedFolders"
                    :dragging="dragging"
                    :columns="columns"
                    :visible-columns="visibleColumns"
                    :current-path="currentPath"
                    :asset-picker="assetPicker"
                    :can-upload="canUpload"
                    :drop-target-path="dropTargetPath"
                    :folders-with-created-children="foldersWithCreatedChildren"
                    @toggle="$emit('toggle', $event)"
                    @select-folder="$emit('select-folder', $event)"
                    @filter-folder="$emit('filter-folder', $event)"
                    @refresh-folder="$emit('refresh-folder', $event)"
                    @upload-folder="$emit('upload-folder', $event)"
                    @create-folder-in-folder="$emit('create-folder-in-folder', $event)"
                    @toggle-folder-selection="$emit('toggle-folder-selection', $event)"
                    @edit="$emit('edit', $event)"
                    @toggle-asset="$emit('toggle-asset', $event)"
                    @action-completed="$emit('action-completed', $event)"
                    @drag-start="$emit('drag-start', $event)"
                    @drag-over="$emit('drag-over', $event)"
                    @drag-end="$emit('drag-end')"
                    @drop-on-folder="$emit('drop-on-folder', $event)"
                    @drop-clear="$emit('drop-clear')"
                />

                <AssetTreeNode
                    v-for="(childAsset, childIndex) in childAssets"
                    :key="childAsset.id"
                    :node="childAsset"
                    :depth="depth + 1"
                    :is-last="childIndex === childAssets.length - 1"
                    :container="container"
                    :action-url="actionUrl"
                    :folder-action-url="folderActionUrl"
                    :selected-assets="selectedAssets"
                    :selected-folders="selectedFolders"
                    :max-files="maxFiles"
                    :open-ids="openIds"
                    :loaded-folders="loadedFolders"
                    :dragging="dragging"
                    :columns="columns"
                    :visible-columns="visibleColumns"
                    :current-path="currentPath"
                    :asset-picker="assetPicker"
                    :can-upload="canUpload"
                    :drop-target-path="dropTargetPath"
                    :folders-with-created-children="foldersWithCreatedChildren"
                    @toggle="$emit('toggle', $event)"
                    @select-folder="$emit('select-folder', $event)"
                    @filter-folder="$emit('filter-folder', $event)"
                    @refresh-folder="$emit('refresh-folder', $event)"
                    @upload-folder="$emit('upload-folder', $event)"
                    @create-folder-in-folder="$emit('create-folder-in-folder', $event)"
                    @toggle-folder-selection="$emit('toggle-folder-selection', $event)"
                    @edit="$emit('edit', $event)"
                    @toggle-asset="$emit('toggle-asset', $event)"
                    @action-completed="$emit('action-completed', $event)"
                    @drag-start="$emit('drag-start', $event)"
                    @drag-over="$emit('drag-over', $event)"
                    @drag-end="$emit('drag-end')"
                    @drop-on-folder="$emit('drop-on-folder', $event)"
                    @drop-clear="$emit('drop-clear')"
                />
            </ul>
        </li>
    `,
};

const TreeBulkActionsFloatingToolbar = {
    name: 'TreeBulkActionsFloatingToolbar',

    components: {
        Button,
        ButtonGroup,
        Icon,
    },

    props: {
        actions: { type: Array, default: () => [] },
        visible: { type: Boolean, default: false },
        selections: { type: Array, default: () => [] },
        clearSelections: { type: Function, default: null },
    },

    data() {
        return {
            deselectShortcutKey: 'Escape',
            deselectShortcutLabel: 'Esc',
            deleteShortcutKey: 'Delete',
            shortcutKeyClasses: 'ms-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded bg-gray-200/75 px-1 font-semibold uppercase text-[0.625rem] text-gray-600 dark:bg-gray-800 dark:text-gray-400',
        };
    },

    computed: {
        hasSelections() {
            return (this.selections?.length ?? 0) > 0;
        },

        actionsWithShortcuts() {
            const used = new Set();

            return (this.actions || []).map((action) => {
                if (this.isDeleteAction(action)) {
                    return { ...action, shortcutKey: null, shortcutLabel: null };
                }

                const key = this.findShortcutKey(action, used);

                if (key && key.length === 1) {
                    used.add(key);
                }

                return { ...action, shortcutKey: key, shortcutLabel: key };
            });
        },
    },

    mounted() {
        document.addEventListener('keydown', this.onKeydown, true);
    },

    beforeUnmount() {
        document.removeEventListener('keydown', this.onKeydown, true);
    },

    methods: {
        isDeleteAction(action) {
            return action?.handle?.toLowerCase() === 'delete' || action?.icon === 'trash';
        },

        findShortcutKey(action, used) {
            const title = (action.title || '').toLowerCase();

            for (const char of title) {
                if (/[a-z]/.test(char) && ! used.has(char)) {
                    return char;
                }
            }

            return null;
        },

        hasOpenOverlay() {
            return Boolean(document.querySelector(
                '[data-ui-modal-content], [data-ui-dropdown-menu], .stack-content, [role="dialog"]'
            ));
        },

        isInsideFormControl(event) {
            const element = event.target;

            if (! element) {
                return false;
            }

            return ['INPUT', 'TEXTAREA', 'SELECT'].includes(element.tagName) || element.isContentEditable;
        },

        onKeydown(event) {
            if (! this.visible || ! this.hasSelections) {
                return;
            }

            if (this.hasOpenOverlay() || this.isInsideFormControl(event)) {
                return;
            }

            if (event.key === this.deselectShortcutKey) {
                this.clearSelections?.();
                event.preventDefault();
                event.stopPropagation();
                return;
            }

            if (event.key === this.deleteShortcutKey || event.key === 'Backspace') {
                const deleteAction = this.actionsWithShortcuts.find(this.isDeleteAction);

                if (deleteAction?.run) {
                    deleteAction.run();
                    event.preventDefault();
                }

                return;
            }

            if (event.metaKey || event.ctrlKey || event.altKey) {
                return;
            }

            const key = event.key?.length === 1 ? event.key.toLowerCase() : null;

            if (! key) {
                return;
            }

            const action = this.actionsWithShortcuts.find((action) => action.shortcutKey === key);

            if (action?.run) {
                action.run();
                event.preventDefault();
            }
        },
    },

    template: `
        <div
            v-if="visible"
            data-floating-toolbar
            class="pointer-events-none sticky inset-x-0 bottom-1 sm:bottom-6 z-(--z-index-above) flex w-full max-w-[95vw] mx-auto justify-center"
        >
            <div class="pointer-events-auto space-y-3 rounded-xl border border-gray-300/60 dark:border-gray-700 p-1 bg-gray-200/55 shadow-[0_1px_16px_-2px_rgba(63,63,71,0.2)] dark:bg-gray-800 dark:shadow-[0_10px_15px_rgba(0,0,0,.5)] dark:inset-shadow-2xs dark:inset-shadow-white/10">
                <ButtonGroup overflow="gap" justify="center">
                    <Button
                        class="text-blue-500!"
                        @click="clearSelections?.()"
                    >
                        {{ __n('Deselect :count item|Deselect all :count items', selections.length) }}
                        <span :class="[shortcutKeyClasses, 'text-blue-600! bg-blue-100/80! dark:text-blue-400! dark:bg-blue-950!']">
                            {{ deselectShortcutLabel }}
                        </span>
                    </Button>
                    <Button
                        v-for="action in actionsWithShortcuts"
                        :key="action.handle"
                        :variant="action.dangerous ? 'danger' : 'default'"
                        @click="action.run"
                    >
                        {{ __(action.title) }}
                        <span
                            :class="[
                                shortcutKeyClasses,
                                'inline-flex items-center',
                                isDeleteAction(action) && 'ms-0.25!',
                                action.dangerous && '[&_svg]:text-red-600! dark:[&_svg]:text-red-500! [&_svg]:size-3.75! [&_svg]:opacity-70 dark:[&_svg]:opacity-80 bg-transparent dark:bg-transparent',
                            ]"
                        >
                            <Icon v-if="isDeleteAction(action)" name="backspace" class="size-3" />
                            <template v-else>{{ action.shortcutLabel }}</template>
                        </span>
                    </Button>
                </ButtonGroup>
            </div>
        </div>
    `,
};

export default {
    name: 'AssetTree',

    components: {
        AssetTreeCreateFolderNode,
        AssetTreeNode,
        Button,
        Field,
        Input,
        Modal,
        ModalClose,
        TreeBulkActionsFloatingToolbar,
    },

    props: {
        assets: { type: Array, default: () => [] },
        folders: { type: Array, default: () => [] },
        container: { type: Object, required: true },
        actionUrl: { type: String, default: null },
        actionContext: { type: Object, default: () => ({}) },
        folderActionUrl: { type: String, default: null },
        selectedAssets: { type: Array, default: () => [] },
        maxFiles: { type: Number, default: undefined },
        path: { type: String, default: '/' },
        folder: { type: Object, default: () => ({}) },
        columns: { type: Array, default: () => [] },
        visibleColumns: { type: Array, default: () => [] },
        isSearching: { type: Boolean, default: false },
        creatingFolder: { type: Boolean, default: false },
        creatingFolderError: { type: Boolean, default: false },
        canUpload: { type: Boolean, default: false },
        restrictFolderNavigation: { type: Boolean, default: false },
        assetPicker: { type: Boolean, default: false },
        preloadedFolders: { type: Object, default: null },
    },

    emits: ['action-completed', 'action-started', 'asset-data-selected', 'edit', 'edit-asset', 'select-folder', 'create-folder', 'create-folder-in-folder', 'upload-folder', 'cancel-creating-folder', 'prevent-dragging', 'refresh-listing', 'update:creatingFolderError', 'selections-updated'],

    data() {
        return {
            hydrating: true,
            openIds: [],
            loadedFolders: {},
            dragging: null,
            dropTargetPath: null,
            createFolderModalOpen: false,
            createFolderModalPath: '',
            createFolderModalError: null,
            createFolderName: '',
            createFolderSaving: false,
            createdFoldersByParent: {},
            foldersWithCreatedChildren: [],
            selectedFolders: [],
            bulkSelections: [],
            bulkActionBusy: false,
            pendingBulkActionHandle: null,
            pendingBulkActionSelections: [],
        };
    },

    computed: {
        rootFolderNodes() {
            if (this.isSearching) {
                return [];
            }

            return this.mergeCreatedFolders(this.normalizedPath, this.folders)
                .map((folder) => this.folderNode(folder));
        },

        storageKey() {
            return `${STORAGE_KEY_PREFIX}.${this.container.id}`;
        },

        normalizedPath() {
            return this.normalizePath(this.path);
        },

        isRootDropTarget() {
            return this.dropTargetPath === '';
        },

        createFolderSubmitDisabled() {
            return this.createFolderSaving || this.createFolderName.trim() === '';
        },
    },

    watch: {
        path() {
            this.hydrating = true;
            this.loadedFolders = {};
            this.dragging = null;
            this.dropTargetPath = null;
            this.selectedFolders = this.selectedFolders.filter((path) => this.pathIsWithin(path, this.path) || this.pathIsWithin(this.path, path));
            this.openIds = this.requiredOpenIds(this.openIds);
            if (this.shouldWaitForPreloadedFolders()) {
                return;
            }
            this.$nextTick(() => this.hydrateOpenFolders());
        },

        folders() {
            if (this.shouldWaitForPreloadedFolders()) {
                return;
            }
            this.$nextTick(() => this.hydrateOpenFolders());
        },

        assets() {
            this.emitSelectedAssetDataFromState();
        },

        selectedAssets: {
            deep: true,
            immediate: true,
            handler(selections) {
                this.bulkSelections.splice(0, this.bulkSelections.length, ...(selections || []));
                this.openIds = this.requiredOpenIds(this.openIds);
                this.emitSelectedAssetDataFromState();

                if (! this.hydrating) {
                    this.$nextTick(() => this.hydrateOpenFolders());
                }
            },
        },

        preloadedFolders: {
            deep: true,
            immediate: true,
            handler(folders) {
                if (folders === null) {
                    return;
                }

                this.applyPreloadedFolders(folders);
                this.$nextTick(() => this.hydrateOpenFolders());
            },
        },

        openIds: {
            deep: true,
            handler() {
                this.persistOpenIds();
            },
        },

        dragging(value) {
            this.$emit('prevent-dragging', Boolean(value));
        },
    },

    mounted() {
        const restoredOpenIds = this.assetPicker ? [] : this.restoreOpenIds();

        this.openIds = this.requiredOpenIds(restoredOpenIds);
        if (this.shouldWaitForPreloadedFolders()) {
            return;
        }
        this.$nextTick(() => this.hydrateOpenFolders());
    },

    methods: {
        folderNode(folder) {
            return {
                ...folder,
                id: `folder:${folder.path}`,
                type: 'folder',
            };
        },

        assetNode(asset) {
            return {
                ...asset,
                type: 'asset',
            };
        },

        applyPreloadedFolders(folders = {}) {
            const preloadedFolders = Object.entries(folders || {}).reduce((carry, [path, folder]) => ({
                ...carry,
                [this.normalizePath(path)]: {
                    loading: false,
                    folders: (folder.folders || []).map((childFolder) => this.folderNode(childFolder)),
                    assets: (folder.assets || []).map((asset) => this.assetNode(asset)),
                },
            }), {});

            if (! Object.keys(preloadedFolders).length) {
                return;
            }

            const loadedFolders = { ...this.loadedFolders };

            Object.entries(preloadedFolders).forEach(([path, folder]) => {
                if (! loadedFolders[path] || loadedFolders[path]?.loading || loadedFolders[path]?.error) {
                    loadedFolders[path] = folder;
                }
            });

            this.loadedFolders = loadedFolders;

            this.emitSelectedAssetDataFromState();
        },

        shouldWaitForPreloadedFolders() {
            return this.assetPicker
                && (this.selectedAssets?.length || 0) > 0
                && this.preloadedFolders === null;
        },

        mergeCreatedFolders(parentPath, folders = []) {
            const foldersByPath = new Map();

            [
                ...folders,
                ...(this.createdFoldersByParent[this.normalizePath(parentPath)] || []),
            ].forEach((folder) => {
                foldersByPath.set(folder.path, folder);
            });

            return [...foldersByPath.values()]
                .sort((a, b) => String(a.title || a.basename || '').localeCompare(String(b.title || b.basename || '')));
        },

        isRootFolderLast(index) {
            return index === this.rootFolderNodes.length - 1
                && ! this.creatingFolder
                && ! this.assets.length;
        },

        async toggleFolder(path) {
            const id = `folder:${path}`;

            if (this.openIds.includes(id)) {
                this.openIds = this.openIds.filter((openId) => openId !== id);
                return;
            }

            this.openIds = [...this.openIds, id];

            if (! this.loadedFolders[path] || this.loadedFolders[path]?.error) {
                await this.loadFolder(path);
            }
        },

        async loadFolder(path, options = {}) {
            if (this.loadedFolders[path]?.loading) {
                return false;
            }

            this.loadedFolders = {
                ...this.loadedFolders,
                [path]: { loading: true, folders: [], assets: [] },
            };

            try {
                const encodedPath = this.encodePath(path);
                const url = cp_url(`api/asset-browser-tree/${this.container.id}/${encodedPath}`).replace(/\/$/, '');
                const response = await this.$axios.get(url, {
                    params: {
                        assetPicker: this.assetPicker ? 1 : undefined,
                        refresh: options.force ? 1 : undefined,
                    },
                });

                const folder = response.data.meta.folder;
                const folderData = {
                    loading: false,
                    folders: (folder.folders || []).map((childFolder) => this.folderNode(childFolder)),
                    assets: (response.data.data || []).map((asset) => this.assetNode(asset)),
                };

                this.loadedFolders = {
                    ...this.loadedFolders,
                    [path]: folderData,
                };
                this.emitSelectedAssetDataFromState();

                return true;
            } catch (error) {
                if (options.silentForbidden && error?.response?.status === 403) {
                    this.loadedFolders = {
                        ...this.loadedFolders,
                        [path]: { loading: false, folders: [], assets: [], forbidden: true },
                    };

                    return false;
                }

                console.error('Asset tree folder load failed', {
                    path,
                    status: error?.response?.status,
                    url: error?.config?.url,
                    data: error?.response?.data,
                });

                this.loadedFolders = {
                    ...this.loadedFolders,
                    [path]: { loading: false, folders: [], assets: [], error: true },
                };
                this.$toast.error(__('Something went wrong'));

                return false;
            }
        },

        /**
         * Holt mehrere Ordner in einer Anfrage und uebernimmt sie in den
         * Zustand. Gibt false zurueck, wenn das nicht geklappt hat, dann
         * greift der bisherige Weg mit einzelnen Anfragen.
         *
         * @param {string[]} pfade
         * @returns {Promise<boolean>}
         */
        async loadFoldersInBulk(pfade) {
            // Wie loadFolder() die Pfade vorab als ladend markieren. Sonst
            // stossen die Watcher, die hydrateOpenFolders() mehrfach aufrufen,
            // jedes Mal einen weiteren Sammelrequest an.
            this.loadedFolders = {
                ...this.loadedFolders,
                ...Object.fromEntries(pfade.map((pfad) => [pfad, { loading: true, folders: [], assets: [] }])),
            };

            try {
                const url = cp_url(`api/asset-browser-tree/${this.container.id}`).replace(/\/$/, '');
                const response = await this.$axios.get(url, {
                    params: {
                        openPaths: pfade,
                        assetPicker: this.assetPicker ? 1 : undefined,
                    },
                });

                const folders = response.data?.folders;

                if (! folders || ! Object.keys(folders).length) {
                    this.vergesseFolder(pfade);

                    return false;
                }

                this.applyPreloadedFolders(folders);

                // Pfade, die der Server nicht geliefert hat (etwa wegen
                // fehlender Berechtigung), einzeln nachziehen.
                const fehlend = pfade.filter((pfad) => this.loadedFolders[pfad]?.loading);

                if (fehlend.length) {
                    this.vergesseFolder(fehlend);
                    await Promise.all(fehlend.map((pfad) => this.loadFolder(pfad, { silentForbidden: ! this.assetPicker })));
                }

                return true;
            } catch (error) {
                this.vergesseFolder(pfade);

                return false;
            }
        },

        /**
         * Entfernt die Lademarkierung wieder, damit die Pfade erneut geladen
         * werden koennen.
         *
         * @param {string[]} pfade
         */
        vergesseFolder(pfade) {
            const loadedFolders = { ...this.loadedFolders };

            pfade.forEach((pfad) => {
                if (loadedFolders[pfad]?.loading) {
                    delete loadedFolders[pfad];
                }
            });

            this.loadedFolders = loadedFolders;
        },

        async hydrateOpenFolders() {
            if (this.isSearching) {
                this.hydrating = false;
                return;
            }

            try {
                this.applyPreloadedFolders(this.preloadedFolders);

                const paths = this.openIds
                    .filter((id) => id.startsWith('folder:'))
                    .map((id) => id.replace(/^folder:/, ''))
                    .filter((path) => this.isHydratableOpenPath(path))
                    .sort((a, b) => a.split('/').length - b.split('/').length);

                const offen = paths.filter((path) => ! this.loadedFolders[path] || this.loadedFolders[path]?.error);

                // Mehrere Ordner in einer Anfrage holen. Einzeln waren das bei
                // sieben geoeffneten Ordnern sieben parallele Requests, die
                // sich gegenseitig ausgebremst haben.
                if (offen.length > 1 && await this.loadFoldersInBulk(offen)) {
                    return;
                }

                await Promise.all(offen.map((path) => this.loadFolder(path, { silentForbidden: ! this.assetPicker })));
            } finally {
                this.hydrating = false;
            }
        },

        requiredOpenIds(openIds = []) {
            return [...new Set([
                ...openIds,
                ...this.selectedAssetOpenIds(),
            ])];
        },

        selectedAssetOpenIds() {
            return this.selectedAssets
                .flatMap((id) => this.folderOpenIdsForPath(this.assetFolder(id)))
                .filter((id) => id !== 'folder:');
        },

        folderOpenIdsForPath(path) {
            const segments = this.normalizePath(path).split('/').filter(Boolean);
            const openIds = [];

            for (let index = 0; index < segments.length; index++) {
                const folderPath = segments.slice(0, index + 1).join('/');

                if (folderPath !== this.normalizedPath) {
                    openIds.push(`folder:${folderPath}`);
                }
            }

            return openIds;
        },

        isHydratableOpenPath(path) {
            const normalizedPath = this.normalizePath(path);

            if (normalizedPath === '') {
                return false;
            }

            if (this.normalizedPath === '') {
                return true;
            }

            return normalizedPath === this.normalizedPath || this.pathIsWithin(normalizedPath, this.normalizedPath);
        },

        editAsset(id) {
            this.$emit('edit', id);
        },

        openCreateFolderModal(path) {
            this.createFolderModalPath = this.normalizePath(path);
            this.createFolderName = '';
            this.createFolderModalError = null;
            this.createFolderModalOpen = true;
        },

        closeCreateFolderModal() {
            this.createFolderModalOpen = false;
            this.createFolderModalPath = '';
            this.createFolderName = '';
            this.createFolderModalError = null;
            this.createFolderSaving = false;
        },

        submitCreateFolderModal() {
            if (this.createFolderSaving) {
                return;
            }

            const name = this.createFolderName.trim();

            if (name === '') {
                this.createFolderModalError = __('This field is required.');
                return;
            }

            this.createFolderSaving = true;
            this.createFolderModalError = null;

            const parentPath = this.createFolderModalPath;

            this.$axios
                .post(cp_url(`asset-containers/${this.container.id}/folders`), {
                    path: parentPath,
                    directory: name,
                })
                .then(async (response) => {
                    this.$toast.success(__('Folder created'));
                    this.closeCreateFolderModal();
                    await this.revealCreatedFolder(parentPath, response.data);
                })
                .catch((error) => {
                    if (error.response && error.response.status === 422) {
                        const { message, errors } = error.response.data;

                        this.createFolderModalError = errors.directory
                            ? errors.directory[0]
                            : message;
                    } else {
                        this.createFolderModalError = __('Something went wrong');
                    }
                })
                .finally(() => {
                    this.createFolderSaving = false;
                });
        },

        async revealCreatedFolder(parentPath, createdFolder) {
            this.clearFolderCache();
            this.rememberCreatedFolder(parentPath, createdFolder);

            if (parentPath !== '') {
                const id = `folder:${parentPath}`;

                if (! this.openIds.includes(id)) {
                    this.openIds = [...this.openIds, id];
                }

                if (! this.foldersWithCreatedChildren.includes(parentPath)) {
                    this.foldersWithCreatedChildren = [...this.foldersWithCreatedChildren, parentPath];
                }

                this.forgetLoadedFolder(parentPath);

                await this.loadFolder(parentPath);
                this.insertCreatedFolder(parentPath, createdFolder);
            }

            if (this.normalizePath(parentPath) === this.normalizedPath) {
                this.$emit('action-completed');
            }
        },

        insertCreatedFolder(parentPath, createdFolder) {
            if (! createdFolder?.path) {
                return;
            }

            const folderState = this.loadedFolders[parentPath] || { loading: false, folders: [], assets: [] };
            const parentFolder = this.findFolderNode(parentPath);
            const folder = {
                has_children: false,
                can_create: parentFolder?.can_create ?? true,
                can_manage: parentFolder?.can_manage ?? true,
                can_upload: parentFolder?.can_upload ?? true,
                ...createdFolder,
            };
            const folders = this.mergeCreatedFolders(parentPath, [...(folderState.folders || []), folder])
                .map((item) => this.folderNode(item));

            this.loadedFolders = {
                ...this.loadedFolders,
                [parentPath]: {
                    ...folderState,
                    loading: false,
                    folders,
                },
            };

        },

        rememberCreatedFolder(parentPath, createdFolder) {
            if (! createdFolder?.path) {
                return;
            }

            const normalizedParentPath = this.normalizePath(parentPath);
            const parentFolder = this.findFolderNode(normalizedParentPath);
            const folder = {
                has_children: false,
                can_create: parentFolder?.can_create ?? true,
                can_manage: parentFolder?.can_manage ?? true,
                can_upload: parentFolder?.can_upload ?? true,
                ...createdFolder,
            };

            this.createdFoldersByParent = {
                ...this.createdFoldersByParent,
                [normalizedParentPath]: this.mergeCreatedFolders(normalizedParentPath, [
                    ...(this.createdFoldersByParent[normalizedParentPath] || []),
                    folder,
                ]),
            };
        },

        findFolderNode(path) {
            const normalizedPath = this.normalizePath(path);

            if (normalizedPath === this.normalizedPath) {
                return this.folder;
            }

            const visit = (folders) => {
                for (const folder of folders || []) {
                    if (this.normalizePath(folder.path) === normalizedPath) {
                        return folder;
                    }

                    const found = visit(this.loadedFolders[folder.path]?.folders);

                    if (found) {
                        return found;
                    }
                }

                return null;
            };

            return visit(this.rootFolderNodes);
        },

        toggleAssetSelection({ id, asset, event }) {
            let selections = [...this.selectedAssets];
            const index = selections.indexOf(id);

            if (this.maxFiles === 1) {
                selections = [id];
            } else if (index !== -1) {
                selections.splice(index, 1);
            } else if (! this.maxFiles || selections.length < this.maxFiles) {
                selections.push(id);
            }

            if (asset) {
                this.$emit('asset-data-selected', asset);
            }

            this.$emit('selections-updated', selections);
        },

        emitSelectedAssetDataFromState() {
            const selectedAssets = new Set(this.selectedAssets || []);

            if (! selectedAssets.size) {
                return;
            }

            [
                ...(this.assets || []).map((asset) => this.assetNode(asset)),
                ...Object.values(this.loadedFolders || {}).flatMap((folder) => folder.assets || []),
            ].forEach((asset) => {
                if (selectedAssets.has(asset.id)) {
                    this.$emit('asset-data-selected', asset);
                }
            });
        },

        clearAssetSelections() {
            this.$emit('selections-updated', []);
        },

        trackBulkActions(actions) {
            return (actions || []).map((action) => ({
                ...action,
                run: () => this.runBulkAction(action),
            }));
        },

        runBulkAction(action) {
            this.pendingBulkActionHandle = action.handle;
            this.pendingBulkActionSelections = [...this.selectedAssets];
            action.run();
        },

        bulkActionStarted() {
            this.bulkActionBusy = true;
        },

        async bulkActionCompleted(successful = null, response = {}) {
            this.bulkActionBusy = false;

            if (! successful) {
                this.$toast.error(response.message || __('Action failed'));
                return;
            }

            if (response.message !== false) {
                this.$toast.success(response.message || __('Action completed'));
            }

            const affectedPaths = this.pendingBulkActionSelections.map((id) => this.assetFolder(id));

            if (! this.actionOnlyDownloads(this.pendingBulkActionHandle)) {
                await this.refreshFolderPaths([...new Set([...affectedPaths, this.normalizedPath])]);
            }

            this.pendingBulkActionHandle = null;
            this.pendingBulkActionSelections = [];
            this.clearAssetSelections();
        },

        toggleFolderSelection(path) {
            if (this.selectedFolders.includes(path)) {
                this.selectedFolders = this.selectedFolders.filter((selectedPath) => selectedPath !== path);
                return;
            }

            this.selectedFolders = [...this.selectedFolders, path];
        },

        dragStart(payload) {
            this.dragging = payload;
            this.dropTargetPath = null;
        },

        dragOver(path) {
            this.dropTargetPath = path;
        },

        dragEnd() {
            this.dragging = null;
            this.dropTargetPath = null;
        },

        clearDropTarget() {
            this.dropTargetPath = null;
        },

        dragOverRoot(event) {
            if (! this.canDropOnRoot()) {
                return;
            }

            event.dataTransfer.dropEffect = 'move';
            this.dropTargetPath = '';
        },

        dropOnRoot() {
            if (! this.canDropOnRoot()) {
                return;
            }

            this.dropOnFolder({ path: '/' });
        },

        dropOnFolder(folder) {
            if (! this.dragging?.items?.length) {
                return;
            }

            const refreshPaths = this.moveRefreshPaths(folder);
            const requests = [
                this.moveAssetsRequest(folder),
                this.moveFoldersRequest(folder),
            ].filter(Boolean);

            if (! requests.length) {
                this.dragEnd();
                return;
            }

            Promise.all(requests)
                .then(() => this.refreshFolderPaths(refreshPaths))
                .catch(() => this.$toast.error(__('Something went wrong')))
                .finally(() => this.dragEnd());
        },

        moveRefreshPaths(folder) {
            const targetPath = this.normalizedDropTargetPath(folder);
            const paths = this.dragging.items.map((item) => (
                item.type === 'asset'
                    ? this.assetFolder(item.id)
                    : this.parentFolder(item.path)
            ));

            return [...new Set([...paths, targetPath])];
        },

        moveAssetsRequest(folder) {
            const action = this.dragging?.assetAction;
            const targetPath = this.normalizedDropTargetPath(folder);

            if (! action || ! this.actionUrl) {
                return null;
            }

            const selections = this.dragging.items
                .filter((item) => item.type === 'asset')
                .map((item) => item.id)
                .filter((id) => this.assetFolder(id) !== targetPath);

            if (! selections.length) {
                return null;
            }

            return this.$axios.post(this.actionUrl, {
                action: action.handle,
                context: action.context,
                selections,
                values: { folder: this.actionFolderPath(folder) },
            });
        },

        moveFoldersRequest(folder) {
            const action = this.dragging?.folderAction;
            const targetPath = this.normalizedDropTargetPath(folder);

            if (! action || ! this.folderActionUrl) {
                return null;
            }

            const selections = this.dragging.items
                .filter((item) => item.type === 'folder')
                .map((item) => item.path)
                .filter((path) => this.parentFolder(path) !== targetPath)
                .filter((path) => path !== targetPath && ! this.pathIsWithin(targetPath, path));

            if (! selections.length) {
                return null;
            }

            return this.$axios.post(this.folderActionUrl, {
                action: action.handle,
                context: action.context,
                selections,
                values: { folder: this.actionFolderPath(folder) },
            });
        },

        canDropOnRoot() {
            if (! this.dragging?.items?.length || this.folder?.can_manage === false) {
                return false;
            }

            return this.dragging.items.some((item) => {
                if (item.type === 'asset') {
                    return this.assetFolder(item.id) !== '';
                }

                return this.parentFolder(item.path) !== '';
            });
        },

        assetFolder(id) {
            const path = String(id || '').split('::').slice(1).join('::');
            const segments = path.split('/');

            segments.pop();

            return this.normalizePath(segments.join('/'));
        },

        normalizedDropTargetPath(folder) {
            return this.normalizePath(folder?.path);
        },

        actionFolderPath(folder) {
            return this.normalizedDropTargetPath(folder) === '' ? '/' : folder.path;
        },

        parentFolder(path) {
            const segments = this.normalizePath(path).split('/').filter(Boolean);

            segments.pop();

            return segments.join('/');
        },

        pathIsWithin(path, root) {
            const normalizedPath = this.normalizePath(path);
            const normalizedRoot = this.normalizePath(root);

            return normalizedRoot !== '' && normalizedPath.startsWith(`${normalizedRoot}/`);
        },

        async refreshFolderPaths(paths) {
            for (const path of paths) {
                await this.refreshFolderPath(path);
            }
        },

        async refreshFolderPath(path, options = {}) {
            const normalizedPath = this.normalizePath(path);
            const force = options.force ?? false;
            const open = options.open ?? false;
            const refreshListing = options.refreshListing ?? true;
            const notify = options.notify ?? false;

            this.clearFolderCache();

            if (refreshListing && normalizedPath === this.normalizedPath) {
                this.$emit(force ? 'refresh-listing' : 'action-completed');
            }

            if (normalizedPath === '') {
                if (notify) {
                    this.$toast.success('Aktualisiert');
                }

                return;
            }

            if (open && ! this.openIds.includes(`folder:${normalizedPath}`)) {
                this.openIds = [...this.openIds, `folder:${normalizedPath}`];
            }

            if (! force && ! this.openIds.includes(`folder:${normalizedPath}`) && ! this.loadedFolders[normalizedPath]) {
                return;
            }

            this.forgetLoadedFolder(normalizedPath);
            const refreshed = await this.loadFolder(normalizedPath, { force });

            if (notify && refreshed) {
                this.$toast.success('Aktualisiert');
            }
        },

        actionCompleted(payload = {}) {
            if (payload.successful === false) {
                return;
            }

            this.selectedFolders = [];

            if (this.actionOnlyDownloads(payload.action)) {
                return;
            }

            if (payload.type === 'folder' && this.actionRemovesNode(payload.action)) {
                const removedPath = this.normalizePath(payload.path);
                this.removeRememberedFolder(payload.path);
                this.openIds = this.openIds.filter((id) => {
                    const path = id.replace(/^folder:/, '');

                    return path !== removedPath && ! path.startsWith(`${removedPath}/`);
                });
            }

            this.refreshFolderPath(payload.parentPath ?? this.normalizedPath);
        },

        actionOnlyDownloads(action) {
            return String(action || '').includes('download');
        },

        actionRemovesNode(action) {
            return String(action || '').includes('delete');
        },

        restoreOpenIds() {
            try {
                const storedOpenIds = window.localStorage.getItem(this.storageKey);

                if (storedOpenIds !== null) {
                    this.clearLegacyOpenIds();

                    return JSON.parse(storedOpenIds);
                }

                const openIds = this.legacyStorageKeys()
                    .flatMap((key) => JSON.parse(window.localStorage.getItem(key) || '[]'));

                this.clearLegacyOpenIds();

                return [...new Set(openIds)];
            } catch (error) {
                return [];
            }
        },

        persistOpenIds() {
            window.localStorage.setItem(this.storageKey, JSON.stringify(this.openIds));
            this.clearLegacyOpenIds();
        },

        forgetLoadedFolder(path) {
            const loadedFolders = { ...this.loadedFolders };

            delete loadedFolders[path];
            this.loadedFolders = loadedFolders;
        },

        removeRememberedFolder(path) {
            const normalizedPath = this.normalizePath(path);
            const parentPath = this.parentFolder(normalizedPath);

            if (! this.createdFoldersByParent[parentPath]) {
                return;
            }

            this.createdFoldersByParent = {
                ...this.createdFoldersByParent,
                [parentPath]: this.createdFoldersByParent[parentPath]
                    .filter((folder) => this.normalizePath(folder.path) !== normalizedPath),
            };
        },

        legacyStorageKeys() {
            return [
                `${STORAGE_KEY_PREFIX}.picker.${this.container.id}`,
                `${STORAGE_KEY_PREFIX}.browser.${this.container.id}`,
            ];
        },

        clearLegacyOpenIds() {
            this.legacyStorageKeys().forEach((key) => window.localStorage.removeItem(key));
        },

        encodePath(path) {
            return String(path || '')
                .split('/')
                .filter((segment) => segment.length)
                .map((segment) => encodeURIComponent(segment))
                .join('/');
        },

        normalizePath(path) {
            return String(path || '').replace(/^\/+|\/+$/g, '');
        },

        clearFolderCache() {
            const prefixes = [
                `${this.storageKey}.folder.`,
                `${this.storageKey}.browser.folder.`,
                `${this.storageKey}.picker.folder.`,
                ...this.legacyStorageKeys().map((key) => `${key}.folder.`),
            ];

            Object.keys(window.sessionStorage)
                .filter((key) => prefixes.some((prefix) => key.startsWith(prefix)))
                .forEach((key) => window.sessionStorage.removeItem(key));
        },
    },
};
</script>
