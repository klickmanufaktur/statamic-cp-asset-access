<script setup>
import { Fieldtype } from '@statamic/cms';
import { Button, Checkbox, Icon, Input, Panel, Stack, StackContent, StackFooter } from '@statamic/cms/ui';
import { computed, ref, watch } from 'vue';

const STORAGE_KEY = 'statamic.cp_asset_access.open_ids';

const emit = defineEmits(Fieldtype.emits);
const props = defineProps(Fieldtype.props);
const { expose, isReadOnly, update } = Fieldtype.use(emit, props);
defineExpose(expose);

const selected = ref(normalizeValue(props.value));
const openIds = ref(initialOpenIds(props.meta?.nodes || []));
const searchQuery = ref('');
const stackOpen = ref(false);

const normalizedSearchQuery = computed(() => normalizeSearchText(searchQuery.value));
const isSearching = computed(() => normalizedSearchQuery.value.length > 0);
const selectedCount = computed(() => selected.value.length);
const searchResultCount = computed(() => countSearchMatches(displayNodes.value));
const searchAppendText = computed(() => (isSearching.value ? String(searchResultCount.value) : null));
const nodeLookup = computed(() => createNodeLookup(props.meta?.nodes || []));
const selectedNodes = computed(() => selected.value.map((id) => (
    nodeLookup.value.get(id) || fallbackNode(id)
)));

const displayNodes = computed(() => {
    const nodes = props.meta?.nodes || [];

    return isSearching.value ? filterNodesForSearch(nodes) : nodes;
});

const treeOpenIds = computed(() => {
    if (! isSearching.value) {
        return openIds.value;
    }

    const ids = [];
    collectOpenIds(displayNodes.value, ids);

    return ids;
});

watch(() => props.value, (value) => {
    selected.value = normalizeValue(value);
});

function toggleSelection(id) {
    if (isReadOnly.value) {
        return;
    }

    const next = selected.value.includes(id)
        ? selected.value.filter((selectedId) => selectedId !== id)
        : [...selected.value, id];

    selected.value = next;
    update(next);
}

function setSelection(id, isSelected) {
    if (isReadOnly.value) {
        return;
    }

    const next = isSelected
        ? [...new Set([...selected.value, id])]
        : selected.value.filter((selectedId) => selectedId !== id);

    selected.value = next;
    update(next);
}

function toggleOpen(id) {
    openIds.value = openIds.value.includes(id)
        ? openIds.value.filter((openId) => openId !== id)
        : [...openIds.value, id];

    persistOpenIds();
}

function expandAll() {
    const ids = [];
    collectOpenIds(props.meta?.nodes || [], ids);
    openIds.value = ids;
    persistOpenIds();
}

function collapseAll() {
    openIds.value = [];
    persistOpenIds();
}

function clearSelection() {
    selected.value = [];
    update([]);
}

function removeSelection(id) {
    setSelection(id, false);
}

function nodeTitle(node) {
    return node.title || node.path || node.container || node.id;
}

function nodeIcon(node) {
    return node.type === 'container' ? 'assets' : 'folder';
}

function nodePath(node) {
    return node.path || node.container || node.id;
}

function createNodeLookup(nodes) {
    const lookup = new Map();

    const collect = (items) => (items || []).forEach((node) => {
        lookup.set(node.id, node);
        collect(node.children || []);
    });

    collect(nodes);

    return lookup;
}

function fallbackNode(id) {
    const [container, path] = String(id).split('::');

    return {
        id,
        title: path || container || id,
        container,
        path,
        type: path ? 'folder' : 'container',
    };
}

function normalizeValue(value) {
    return [...new Set((Array.isArray(value) ? value : [])
        .map((item) => String(item).replace(/^asset-folder::/, ''))
        .filter((item) => item.includes('::')))];
}

function normalizeSearchText(value) {
    return String(value || '')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .trim();
}

function filterNodesForSearch(nodes) {
    return (nodes || []).flatMap((node) => {
        const children = filterNodesForSearch(node.children || []);
        const matches = nodeMatchesSearch(node);

        if (! matches && ! children.length) {
            return [];
        }

        return [{
            ...node,
            search_match: matches,
            search_muted: ! matches,
            children,
        }];
    });
}

function nodeMatchesSearch(node) {
    return normalizeSearchText([
        node.title,
        node.container,
        node.path,
    ].filter(Boolean).join(' ')).includes(normalizedSearchQuery.value);
}

function countSearchMatches(nodes) {
    return (nodes || []).reduce((count, node) => (
        count + (nodeMatchesSearch(node) ? 1 : 0) + countSearchMatches(node.children || [])
    ), 0);
}

function collectOpenIds(nodes, ids) {
    (nodes || []).forEach((node) => {
        if (node.children?.length) {
            ids.push(node.id);
            collectOpenIds(node.children, ids);
        }
    });
}

function initialOpenIds(nodes) {
    const storedOpenIds = restoreOpenIds();

    if (Array.isArray(storedOpenIds)) {
        return filterExistingIds(storedOpenIds, nodes);
    }

    return defaultOpenIds(nodes);
}

function defaultOpenIds(nodes, depth = 1) {
    return (nodes || []).flatMap((node) => {
        if (! node.children?.length || depth > 1) {
            return [];
        }

        return [node.id, ...defaultOpenIds(node.children, depth + 1)];
    });
}

function filterExistingIds(ids, nodes) {
    const existingIds = new Set();
    const collect = (items) => (items || []).forEach((item) => {
        existingIds.add(item.id);
        collect(item.children || []);
    });

    collect(nodes);

    return ids.filter((id) => existingIds.has(id));
}

function restoreOpenIds() {
    try {
        const value = window.localStorage.getItem(STORAGE_KEY);

        return value === null ? null : JSON.parse(value);
    } catch (error) {
        return null;
    }
}

function persistOpenIds() {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(openIds.value));
    } catch (error) {}
}

const AssetNode = {
    name: 'AssetNode',

    components: {
        Checkbox,
        Icon,
    },

    props: {
        node: { type: Object, required: true },
        depth: { type: Number, required: true },
        openIds: { type: Array, required: true },
        selected: { type: Array, required: true },
        readOnly: { type: Boolean, required: true },
    },

    emits: ['toggle-open', 'toggle-selection', 'set-selection'],

    computed: {
        hasChildren() {
            return Array.isArray(this.node.children) && this.node.children.length > 0;
        },

        isOpen() {
            return this.openIds.includes(this.node.id);
        },

        isSelected() {
            return this.selected.includes(this.node.id);
        },

        checked: {
            get() {
                return this.isSelected;
            },

            set(value) {
                this.$emit('set-selection', this.node.id, value);
            },
        },

        nodeTitle() {
            return this.node.title || this.node.path || this.node.container;
        },

        iconName() {
            return this.node.type === 'container' ? 'assets' : 'folder';
        },
    },

    methods: {
        toggleOpen() {
            if (this.hasChildren) {
                this.$emit('toggle-open', this.node.id);
            }
        },

        toggleSelection() {
            this.$emit('toggle-selection', this.node.id);
        },

        toggleSelectionFromRow(event) {
            if (event.target.closest('[role="checkbox"], label')) {
                return;
            }

            this.toggleSelection();
        },
    },

    template: `
        <li
            class="statamic-cp-tree__item"
            :class="{
                'statamic-cp-tree__item--open': isOpen,
                'statamic-cp-tree__item--leaf': !hasChildren,
                'statamic-cp-tree__item--search-match': node.search_match,
                'statamic-cp-tree__item--search-muted': node.search_muted,
            }"
            role="treeitem"
            :aria-expanded="hasChildren ? String(isOpen) : undefined"
        >
            <button
                v-if="hasChildren"
                class="statamic-cp-tree__toggle asset-node-access-fieldtype__toggle"
                :class="{ 'is-open': isOpen }"
                type="button"
                :aria-label="isOpen ? 'Einklappen' : 'Ausklappen'"
                @click.stop="toggleOpen"
            >
                <span class="statamic-cp-tree__toggle-label" aria-hidden="true"></span>
            </button>
            <span v-else class="statamic-cp-tree__spacer" aria-hidden="true"></span>

            <div
                class="statamic-cp-tree__row asset-node-access-fieldtype__row"
                role="button"
                tabindex="0"
                @click="toggleSelectionFromRow"
                @keydown.enter.prevent="toggleSelection"
                @keydown.space.prevent="toggleSelection"
            >
                <Checkbox
                    class="asset-node-access-fieldtype__checkbox"
                    align="center"
                    v-model="checked"
                    :label="nodeTitle"
                    :read-only="readOnly"
                >
                    <span class="statamic-cp-tree__title">
                        <Icon :name="iconName" class="asset-node-access-fieldtype__icon" aria-hidden="true" />
                        {{ nodeTitle }}
                    </span>
                </Checkbox>
            </div>

            <ul
                v-if="hasChildren && isOpen"
                class="statamic-cp-tree__children"
                role="group"
            >
                <AssetNode
                    v-for="child in node.children"
                    :key="child.id"
                    :node="child"
                    :depth="depth + 1"
                    :open-ids="openIds"
                    :selected="selected"
                    :read-only="readOnly"
                    @toggle-open="$emit('toggle-open', $event)"
                    @toggle-selection="$emit('toggle-selection', $event)"
                    @set-selection="(id, value) => $emit('set-selection', id, value)"
                />
            </ul>
        </li>
    `,
};
</script>

<template>
    <Panel class="statamic-cp-tree asset-node-access-fieldtype" aria-label="Datei-Zugriff">
        <div class="asset-node-access-fieldtype__summary">
            <div class="asset-node-access-fieldtype__summary-header">
                <div class="asset-node-access-fieldtype__summary-title">
                    {{ selectedCount ? `${selectedCount} Ordner` : 'Alle Ordner' }}
                </div>

                <Stack v-model:open="stackOpen" title="Ordner auswählen" icon="assets" size="half">
                    <template #trigger>
                        <Button size="sm" icon="view-side-by-side" text="Ordner auswählen" />
                    </template>

                    <StackContent inset>
                        <div class="statamic-cp-tree asset-node-access-fieldtype asset-node-access-fieldtype__stack">
                            <div class="asset-node-access-fieldtype__header asset-node-access-fieldtype__header--stack">
                                <Input
                                    class="asset-node-access-fieldtype__search"
                                    v-model="searchQuery"
                                    icon-prepend="magnifying-glass"
                                    placeholder="Ordner suchen"
                                    clearable
                                    :append="searchAppendText"
                                />
                                <div class="asset-node-access-fieldtype__tools">
                                    <Button size="sm" icon="tree-collapse" text="Alle schließen" @click="collapseAll" />
                                    <Button size="sm" icon="tree-expand" text="Alle öffnen" @click="expandAll" />
                                    <Button
                                        v-if="selectedCount"
                                        size="sm"
                                        variant="ghost"
                                        text="Auswahl leeren"
                                        :disabled="isReadOnly"
                                        @click="clearSelection"
                                    />
                                </div>
                            </div>

                            <div v-if="!displayNodes.length" class="statamic-cp-tree__state">
                                {{ isSearching ? 'Keine Treffer.' : 'Keine Asset-Container gefunden.' }}
                            </div>

                            <div v-else class="asset-node-access-fieldtype__scroll asset-node-access-fieldtype__scroll--stack">
                                <ul class="statamic-cp-tree__list asset-node-access-fieldtype__list asset-node-access-fieldtype__list--stack" role="tree">
                                    <AssetNode
                                        v-for="node in displayNodes"
                                        :key="node.id"
                                        :node="node"
                                        :depth="1"
                                        :open-ids="treeOpenIds"
                                        :selected="selected"
                                        :read-only="isReadOnly"
                                        @toggle-open="toggleOpen"
                                        @toggle-selection="toggleSelection"
                                        @set-selection="setSelection"
                                    />
                                </ul>
                            </div>
                        </div>
                    </StackContent>

                    <StackFooter>
                        <template #start>{{ selectedCount }} ausgewählt</template>
                        <template #end>
                            <Button variant="primary" text="Fertig" @click="stackOpen = false" />
                        </template>
                    </StackFooter>
                </Stack>
            </div>

            <div v-if="selectedNodes.length" class="asset-node-access-fieldtype__selected-list">
                <div
                    v-for="node in selectedNodes"
                    :key="node.id"
                    class="asset-node-access-fieldtype__selected-item"
                >
                    <Icon :name="nodeIcon(node)" class="asset-node-access-fieldtype__selected-icon" aria-hidden="true" />
                    <div class="asset-node-access-fieldtype__selected-main">
                        <div class="asset-node-access-fieldtype__selected-title">{{ nodeTitle(node) }}</div>
                        <div class="asset-node-access-fieldtype__selected-path">{{ nodePath(node) }}</div>
                    </div>
                    <Button
                        size="xs"
                        variant="ghost"
                        icon="x"
                        icon-only
                        aria-label="Auswahl entfernen"
                        :disabled="isReadOnly"
                        @click="removeSelection(node.id)"
                    />
                </div>
            </div>

            <div v-else class="asset-node-access-fieldtype__empty">
                Keine Einschränkung
            </div>
        </div>
    </Panel>
</template>
