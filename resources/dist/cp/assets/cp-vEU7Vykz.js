var{BaseTransition:e,BaseTransitionPropsValidators:t,Comment:n,DeprecationTypes:r,EffectScope:i,ErrorCodes:a,ErrorTypeStrings:o,Fragment:s,KeepAlive:c,ReactiveEffect:l,Static:u,Suspense:d,Teleport:f,Text:p,TrackOpTypes:m,Transition:h,TransitionGroup:ee,TriggerOpTypes:te,VueElement:ne,__esModule:g,assertNumber:_,callWithAsyncErrorHandling:re,callWithErrorHandling:ie,camelize:v,capitalize:ae,cloneVNode:oe,compatUtils:se,compile:ce,computed:y,createApp:le,createBlock:b,createCommentVNode:x,createElementBlock:S,createElementVNode:C,createHydrationRenderer:ue,createPropsRestProxy:de,createRenderer:fe,createSSRApp:pe,createSlots:me,createStaticVNode:w,createTextVNode:he,createVNode:T,customRef:E,defineAsyncComponent:D,defineComponent:O,defineCustomElement:k,defineEmits:A,defineExpose:ge,defineModel:j,defineOptions:_e,defineProps:ve,defineSSRCustomElement:M,defineSlots:ye,devtools:be,effect:xe,effectScope:Se,getCurrentInstance:Ce,getCurrentScope:we,getCurrentWatcher:Te,getTransitionRawChildren:Ee,guardReactiveProps:De,h:Oe,handleError:ke,hasInjectionContext:Ae,hydrate:je,hydrateOnIdle:Me,hydrateOnInteraction:Ne,hydrateOnMediaQuery:Pe,hydrateOnVisible:Fe,initCustomFormatter:Ie,initDirectivesForSSR:Le,inject:Re,isMemoSame:ze,isProxy:Be,isReactive:Ve,isReadonly:He,isRef:Ue,isRuntimeOnly:We,isShallow:Ge,isVNode:Ke,markRaw:qe,mergeDefaults:Je,mergeModels:Ye,mergeProps:Xe,nextTick:Ze,nodeOps:Qe,normalizeClass:$e,normalizeProps:et,normalizeStyle:tt,onActivated:nt,onBeforeMount:rt,onBeforeUnmount:it,onBeforeUpdate:at,onDeactivated:ot,onErrorCaptured:st,onMounted:ct,onRenderTracked:lt,onRenderTriggered:ut,onScopeDispose:dt,onServerPrefetch:ft,onUnmounted:pt,onUpdated:mt,onWatcherCleanup:ht,openBlock:N,patchProp:gt,popScopeId:_t,provide:vt,proxyRefs:yt,pushScopeId:bt,queuePostFlushCb:xt,reactive:St,readonly:Ct,ref:P,registerRuntimeCompiler:wt,render:Tt,renderList:F,renderSlot:Et,resolveComponent:I,resolveDirective:Dt,resolveDynamicComponent:Ot,resolveFilter:kt,resolveTransitionHooks:At,setBlockTracking:jt,setDevtoolsHook:Mt,setTransitionHooks:Nt,shallowReactive:Pt,shallowReadonly:Ft,shallowRef:It,ssrContextKey:Lt,ssrUtils:Rt,stop:zt,toDisplayString:L,toHandlerKey:Bt,toHandlers:Vt,toRaw:Ht,toRef:Ut,toRefs:Wt,toValue:Gt,transformVNodeArgs:Kt,triggerRef:qt,unref:R,useAttrs:Jt,useCssModule:Yt,useCssVars:Xt,useHost:Zt,useId:Qt,useModel:$t,useSSRContext:en,useShadowRoot:tn,useSlots:nn,useTemplateRef:rn,useTransitionState:an,vModelCheckbox:on,vModelDynamic:sn,vModelRadio:cn,vModelSelect:ln,vModelText:un,vShow:dn,version:fn,warn:pn,watch:mn,watchEffect:hn,watchPostEffect:gn,watchSyncEffect:_n,withAsyncContext:vn,withCtx:z,withDefaults:yn,withDirectives:bn,withKeys:xn,withMemo:Sn,withModifiers:B,withScopeId:Cn}=window.Vue,{Fieldtype:V,IndexFieldtype:wn,FieldtypeMixin:Tn,HasActionsMixin:En,HasInputOptionsMixin:Dn,HasPreferencesMixin:On,IndexFieldtypeMixin:kn,InlineEditForm:An,DateFormatter:jn,NumberFormatter:Mn,ItemActions:Nn,RelatedItem:Pn,RestoreRevision:Fn,RevisionHistory:In,RevisionPreview:Ln,SaveButtonOptions:Rn,SortableList:zn,requireElevatedSession:Bn,requireElevatedSessionIf:Vn,clone:Hn,debounce:Un,deepClone:Wn,resetValuesFromResponse:Gn}=__STATAMIC__.core,{Alert:Kn,AuthCard:qn,Avatar:Jn,Badge:Yn,Button:H,ButtonGroup:Xn,Calendar:Zn,Card:Qn,CardList:$n,CardListItem:er,CardPanel:tr,CharacterCounter:nr,Checkbox:U,CheckboxGroup:rr,CodeEditor:ir,Combobox:ar,CommandPaletteItem:or,ConfirmationModal:sr,Context:cr,ContextFooter:lr,ContextHeader:ur,ContextItem:W,ContextLabel:dr,ContextMenu:G,ContextSeparator:K,CreateForm:fr,DatePicker:pr,DateRangePicker:mr,Description:hr,DocsCallout:gr,DragHandle:_r,Dropdown:vr,DropdownItem:q,DropdownLabel:yr,DropdownMenu:J,DropdownSeparator:Y,DropdownFooter:br,DropdownHeader:xr,Editable:Sr,ErrorMessage:Cr,EmptyStateItem:wr,EmptyStateMenu:Tr,Field:Er,Header:Dr,Heading:Or,HoverCard:kr,Icon:X,Input:Z,InputGroup:Ar,InputGroupAppend:jr,InputGroupPrepend:Mr,Label:Nr,Listing:Pr,ListingCustomizeColumns:Fr,ListingFilters:Ir,ListingHeaderCell:Lr,ListingPagination:Rr,ListingPresets:zr,ListingPresetTrigger:Br,ListingRowActions:Vr,ListingSearch:Hr,ListingTable:Ur,ListingTableBody:Wr,ListingTableHead:Gr,ListingToggleAll:Kr,LivePreview:qr,LivePreviewPopout:Jr,MiddleEllipsis:Yr,Modal:Xr,ModalClose:Zr,ModalTitle:Qr,Pagination:$r,Panel:ei,PanelFooter:ti,PanelHeader:ni,Popover:ri,PublishComponents:ii,PublishContainer:ai,publishContextKey:oi,injectPublishContext:si,PublishField:ci,PublishFields:li,PublishFieldsProvider:ui,PublishForm:di,PublishLocalizations:fi,PublishSections:pi,PublishTabs:mi,Radio:hi,RadioGroup:gi,Select:_i,Separator:vi,Slider:yi,Skeleton:bi,SplitterGroup:xi,SplitterPanel:Si,SplitterResizeHandle:Ci,StatusIndicator:wi,Subheading:Ti,Switch:Ei,TabContent:Di,Stack:Oi,StackClose:ki,StackHeader:Ai,StackFooter:ji,StackContent:Mi,Table:Ni,TableCell:Pi,TableColumn:Fi,TableColumns:Ii,TableRow:Li,TableRows:Ri,TabList:zi,TabProvider:Bi,Tabs:Vi,TabTrigger:Hi,Text:Ui,Textarea:Wi,TimePicker:Gi,TimezoneHoverCard:Ki,Timezones:qi,ToggleGroup:Ji,ToggleItem:Yi,Widget:Xi,registerIconSet:Zi,registerIconSetFromStrings:Qi}=__STATAMIC__.ui,$i={class:`asset-node-access-fieldtype__summary`},ea={class:`asset-node-access-fieldtype__summary-header`},ta={class:`asset-node-access-fieldtype__summary-title`},na={class:`statamic-cp-tree asset-node-access-fieldtype asset-node-access-fieldtype__stack`},ra={class:`asset-node-access-fieldtype__header asset-node-access-fieldtype__header--stack`},ia={class:`asset-node-access-fieldtype__tools`},aa={key:0,class:`statamic-cp-tree__state`},oa={key:1,class:`asset-node-access-fieldtype__scroll asset-node-access-fieldtype__scroll--stack`},sa={class:`statamic-cp-tree__list asset-node-access-fieldtype__list asset-node-access-fieldtype__list--stack`,role:`tree`},ca={key:0,class:`asset-node-access-fieldtype__selected-list`},la={class:`asset-node-access-fieldtype__selected-main`},ua={class:`asset-node-access-fieldtype__selected-title`},da={class:`asset-node-access-fieldtype__selected-path`},fa={key:1,class:`asset-node-access-fieldtype__empty`},Q=`statamic.cp_asset_access.open_ids`,pa={__name:`AssetNodeAccess`,props:V.props,emits:V.emits,setup(e,{expose:t,emit:n}){let r=n,i=e,{expose:a,isReadOnly:o,update:c}=V.use(r,i);t(a);let l=P(w(i.value)),u=P(ge(i.meta?.nodes||[])),d=P(``),f=P(!1),p=y(()=>E(d.value)),m=y(()=>p.value.length>0),h=y(()=>l.value.length),ee=y(()=>k(_.value)),te=y(()=>m.value?String(ee.value):null),ne=y(()=>pe(i.meta?.nodes||[])),g=y(()=>l.value.map(e=>ne.value.get(e)||me(e))),_=y(()=>{let e=i.meta?.nodes||[];return m.value?D(e):e}),re=y(()=>{if(!m.value)return u.value;let e=[];return A(_.value,e),e});mn(()=>i.value,e=>{l.value=w(e)});function ie(e){if(o.value)return;let t=l.value.includes(e)?l.value.filter(t=>t!==e):[...l.value,e];l.value=t,c(t)}function v(e,t){if(o.value)return;let n=t?[...new Set([...l.value,e])]:l.value.filter(t=>t!==e);l.value=n,c(n)}function ae(e){u.value=u.value.includes(e)?u.value.filter(t=>t!==e):[...u.value,e],M()}function oe(){let e=[];A(i.meta?.nodes||[],e),u.value=e,M()}function se(){u.value=[],M()}function ce(){l.value=[],c([])}function le(e){v(e,!1)}function ue(e){return e.title||e.path||e.container||e.id}function de(e){return e.type===`container`?`assets`:`folder`}function fe(e){return e.path||e.container||e.id}function pe(e){let t=new Map,n=e=>(e||[]).forEach(e=>{t.set(e.id,e),n(e.children||[])});return n(e),t}function me(e){let[t,n]=String(e).split(`::`);return{id:e,title:n||t||e,container:t,path:n,type:n?`folder`:`container`}}function w(e){return[...new Set((Array.isArray(e)?e:[]).map(e=>String(e).replace(/^asset-folder::/,``)).filter(e=>e.includes(`::`)))]}function E(e){return String(e||``).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().trim()}function D(e){return(e||[]).flatMap(e=>{let t=D(e.children||[]),n=O(e);return!n&&!t.length?[]:[{...e,search_match:n,search_muted:!n,children:t}]})}function O(e){return E([e.title,e.container,e.path].filter(Boolean).join(` `)).includes(p.value)}function k(e){return(e||[]).reduce((e,t)=>e+ +!!O(t)+k(t.children||[]),0)}function A(e,t){(e||[]).forEach(e=>{e.children?.length&&(t.push(e.id),A(e.children,t))})}function ge(e){let t=ve();return Array.isArray(t)?_e(t,e):j(e)}function j(e,t=1){return(e||[]).flatMap(e=>!e.children?.length||t>1?[]:[e.id,...j(e.children,t+1)])}function _e(e,t){let n=new Set,r=e=>(e||[]).forEach(e=>{n.add(e.id),r(e.children||[])});return r(t),e.filter(e=>n.has(e))}function ve(){try{let e=window.localStorage.getItem(Q);return e===null?null:JSON.parse(e)}catch{return null}}function M(){try{window.localStorage.setItem(Q,JSON.stringify(u.value))}catch{}}let ye={name:`AssetNode`,components:{Checkbox:U,Icon:X},props:{node:{type:Object,required:!0},depth:{type:Number,required:!0},openIds:{type:Array,required:!0},selected:{type:Array,required:!0},readOnly:{type:Boolean,required:!0}},emits:[`toggle-open`,`toggle-selection`,`set-selection`],computed:{hasChildren(){return Array.isArray(this.node.children)&&this.node.children.length>0},isOpen(){return this.openIds.includes(this.node.id)},isSelected(){return this.selected.includes(this.node.id)},checked:{get(){return this.isSelected},set(e){this.$emit(`set-selection`,this.node.id,e)}},nodeTitle(){return this.node.title||this.node.path||this.node.container},iconName(){return this.node.type===`container`?`assets`:`folder`}},methods:{toggleOpen(){this.hasChildren&&this.$emit(`toggle-open`,this.node.id)},toggleSelection(){this.$emit(`toggle-selection`,this.node.id)},toggleSelectionFromRow(e){e.target.closest(`[role="checkbox"], label`)||this.toggleSelection()}},template:`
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
    `};return(e,t)=>(N(),b(R(ei),{class:`statamic-cp-tree asset-node-access-fieldtype`,"aria-label":`Datei-Zugriff`},{default:z(()=>[C(`div`,$i,[C(`div`,ea,[C(`div`,ta,L(h.value?`${h.value} Ordner`:`Alle Ordner`),1),T(R(Oi),{open:f.value,"onUpdate:open":t[2]||=e=>f.value=e,title:`Ordner auswählen`,icon:`assets`,size:`half`},{trigger:z(()=>[T(R(H),{size:`sm`,icon:`view-side-by-side`,text:`Ordner auswählen`})]),default:z(()=>[T(R(Mi),{inset:``},{default:z(()=>[C(`div`,na,[C(`div`,ra,[T(R(Z),{class:`asset-node-access-fieldtype__search`,modelValue:d.value,"onUpdate:modelValue":t[0]||=e=>d.value=e,"icon-prepend":`magnifying-glass`,placeholder:`Ordner suchen`,clearable:``,append:te.value},null,8,[`modelValue`,`append`]),C(`div`,ia,[T(R(H),{size:`sm`,icon:`tree-collapse`,text:`Alle schließen`,onClick:se}),T(R(H),{size:`sm`,icon:`tree-expand`,text:`Alle öffnen`,onClick:oe}),h.value?(N(),b(R(H),{key:0,size:`sm`,variant:`ghost`,text:`Auswahl leeren`,disabled:R(o),onClick:ce},null,8,[`disabled`])):x(``,!0)])]),_.value.length?(N(),S(`div`,oa,[C(`ul`,sa,[(N(!0),S(s,null,F(_.value,e=>(N(),b(ye,{key:e.id,node:e,depth:1,"open-ids":re.value,selected:l.value,"read-only":R(o),onToggleOpen:ae,onToggleSelection:ie,onSetSelection:v},null,8,[`node`,`open-ids`,`selected`,`read-only`]))),128))])])):(N(),S(`div`,aa,L(m.value?`Keine Treffer.`:`Keine Asset-Container gefunden.`),1))])]),_:1}),T(R(ji),null,{start:z(()=>[he(L(h.value)+` ausgewählt`,1)]),end:z(()=>[T(R(H),{variant:`primary`,text:`Fertig`,onClick:t[1]||=e=>f.value=!1})]),_:1})]),_:1},8,[`open`])]),g.value.length?(N(),S(`div`,ca,[(N(!0),S(s,null,F(g.value,e=>(N(),S(`div`,{key:e.id,class:`asset-node-access-fieldtype__selected-item`},[T(R(X),{name:de(e),class:`asset-node-access-fieldtype__selected-icon`,"aria-hidden":`true`},null,8,[`name`]),C(`div`,la,[C(`div`,ua,L(ue(e)),1),C(`div`,da,L(fe(e)),1)]),T(R(H),{size:`xs`,variant:`ghost`,icon:`x`,"icon-only":``,"aria-label":`Auswahl entfernen`,disabled:R(o),onClick:t=>le(e.id)},null,8,[`disabled`,`onClick`])]))),128))])):(N(),S(`div`,fa,` Keine Einschränkung `))])]),_:1}))}},ma=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n},$=`statamic.cp_asset_browser.tree.open_ids`,ha={name:`AssetTree`,components:{AssetTreeCreateFolderNode:{name:`AssetTreeCreateFolderNode`,components:{Editable:Sr,Icon:X},props:{error:{type:Boolean,default:!1}},emits:[`create`,`cancel`,`update-error`],data(){return{name:null}},watch:{name(){this.error&&this.$emit(`update-error`,null)}},mounted(){this.$nextTick(()=>this.$refs.input?.edit())},template:`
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
    `},AssetTreeNode:{name:`AssetTreeNode`,components:{AssetActionsMenu:{name:`AssetActionsMenu`,components:{ContextItem:W,ContextMenu:G,ContextSeparator:K,DropdownItem:q,DropdownMenu:J,DropdownSeparator:Y},props:{actions:{type:Array,default:()=>[]},editable:{type:Boolean,default:!1},dropdown:{type:Boolean,default:!1}},emits:[`edit`,`run`],template:`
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
    `},Checkbox:U,Context:cr,DragHandle:_r,Dropdown:vr,FolderActionsMenu:{name:`FolderActionsMenu`,components:{ContextItem:W,ContextMenu:G,ContextSeparator:K,DropdownItem:q,DropdownMenu:J,DropdownSeparator:Y},props:{actions:{type:Array,default:()=>[]},dropdown:{type:Boolean,default:!1},isFiltered:{type:Boolean,default:!1},canCreateFolder:{type:Boolean,default:!1},canUpload:{type:Boolean,default:!1}},emits:[`create`,`filter`,`run`,`upload`],template:`
        <DropdownMenu v-if="dropdown">
            <DropdownItem
                :text="isFiltered ? 'Filteransicht aufheben' : 'Filteransicht'"
                icon="filter"
                @click="$emit('filter')"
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
    `},Icon:X,ItemActions:Nn},props:{node:{type:Object,required:!0},depth:{type:Number,required:!0},isLast:{type:Boolean,default:!1},container:{type:Object,required:!0},actionUrl:{type:String,default:null},folderActionUrl:{type:String,default:null},selectedAssets:{type:Array,default:()=>[]},selectedFolders:{type:Array,default:()=>[]},maxFiles:{type:Number,default:void 0},openIds:{type:Array,required:!0},loadedFolders:{type:Object,required:!0},dragging:{type:Object,default:null},columns:{type:Array,default:()=>[]},visibleColumns:{type:Array,default:()=>[]},currentPath:{type:String,default:``},assetPicker:{type:Boolean,default:!1},canUpload:{type:Boolean,default:!1},dropTargetPath:{type:String,default:null},foldersWithCreatedChildren:{type:Array,default:()=>[]},index:{type:Number,default:null}},emits:[`toggle`,`select-folder`,`filter-folder`,`upload-folder`,`create-folder-in-folder`,`toggle-folder-selection`,`edit`,`toggle-asset`,`action-started`,`action-completed`,`drag-start`,`drag-over`,`drag-end`,`drop-on-folder`,`drop-clear`],data(){return{pendingActionHandle:null}},computed:{isFolder(){return this.node.type===`folder`},isAsset(){return this.node.type===`asset`},folderState(){return this.isFolder?this.loadedFolders[this.node.path]:null},childFolders(){return this.folderState?.folders||[]},childAssets(){return this.folderState?.assets||[]},hasChildren(){return this.isFolder&&(this.node.has_children||this.childFolders.length>0||this.childAssets.length>0||this.foldersWithCreatedChildren.includes(this.node.path))},canUploadToFolder(){return this.canUpload&&this.node.can_upload!==!1},isOpen(){return this.openIds.includes(this.node.id)},isLoading(){return!!this.folderState?.loading},isFiltered(){return this.isFolder&&this.normalizePath(this.currentPath)===this.normalizePath(this.node.path)},isSelected(){return this.isAsset&&this.selectedAssets.includes(this.node.id)},isFolderSelected(){return this.isFolder&&this.selectedFolders.includes(this.node.path)},isNodeSelected(){return this.isSelected||this.isFolderSelected},isDropTarget(){return this.isFolder&&this.dropTargetPath===this.node.path},canDrag(){return this.isFolder?this.node.actions?.some(e=>e.handle===`move_asset_folder`):this.node.actions?.some(e=>e.handle===`move_asset`)},rowClasses(){return{"statamic-cp-tree__item--open":this.isOpen,"statamic-cp-tree__item--leaf":!this.hasChildren,"statamic-cp-tree__item--last":this.isLast,"statamic-cp-asset-browser-tree__item--asset":this.isAsset,"statamic-cp-asset-browser-tree__item--folder":this.isFolder,"statamic-cp-asset-browser-tree__item--selected":this.isNodeSelected,"statamic-cp-asset-browser-tree__item--dragging":this.isBeingDragged(),"statamic-cp-tree__item--drop-inside":this.isDropTarget}}},methods:{toggle(){this.isFolder&&this.$emit(`toggle`,this.node.path)},runAction(e){this.pendingActionHandle=e.handle,e.run()},itemActionCompleted(e,t){this.$emit(`action-completed`,{action:this.pendingActionHandle,data:t,parentPath:this.isFolder?this.parentFolder(this.node.path):this.assetFolder(this.node.id),path:this.isFolder?this.node.path:this.node.id,successful:e,type:this.node.type}),this.pendingActionHandle=null},filterFolder(){this.isFolder&&this.$emit(`filter-folder`,this.isFiltered?``:this.node.path)},edit(){this.isAsset&&this.$emit(`edit`,this.node.id)},assetClicked(e){if(this.isMultiSelectEvent(e)){e.preventDefault(),e.stopPropagation(),this.toggleAsset(e);return}this.edit()},folderClicked(e){if(this.isMultiSelectEvent(e)){e.preventDefault(),e.stopPropagation(),this.$emit(`toggle-folder-selection`,this.node.path);return}this.$emit(`select-folder`,this.node.path)},toggleAsset(e){this.isAsset&&this.$emit(`toggle-asset`,{id:this.node.id,index:this.index,event:e})},isMultiSelectEvent(e){return!!(e?.ctrlKey||e?.metaKey)},isBeingDragged(){return this.dragging?.items?.length?this.dragging.items.some(e=>e.type===this.node.type&&(this.isAsset?e.id===this.node.id:e.path===this.node.path)):!1},dragStart(e){if(!this.canDrag){e.preventDefault();return}e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,this.node.id);let t=this.dragItems();e.dataTransfer.setData(`application/json`,JSON.stringify(t)),this.$emit(`drag-start`,{items:t,assetAction:this.node.actions?.find(e=>e.handle===`move_asset`)||null,folderAction:this.node.actions?.find(e=>e.handle===`move_asset_folder`)||null})},dragItems(){if(this.isAsset){let e=this.selectedAssets.includes(this.node.id)?this.selectedAssets:[this.node.id];return[...new Set(e)].map(e=>({type:`asset`,id:e}))}let e=this.selectedFolders.includes(this.node.path)?this.selectedFolders:[this.node.path];return[...new Set(e)].map(e=>({type:`folder`,id:`folder:${e}`,path:e}))},dragOver(e){this.canDropOnFolder()&&(e.dataTransfer.dropEffect=`move`,this.$emit(`drag-over`,this.node.path))},drop(e){this.canDropOnFolder()&&this.$emit(`drop-on-folder`,this.node)},canDropOnFolder(){return!this.isFolder||!this.dragging?.items?.length||this.node.can_manage===!1?!1:this.dragging.items.every(e=>e.type===`asset`?this.assetFolder(e.id)!==this.node.path:e.path!==this.node.path&&!this.pathIsWithin(this.node.path,e.path))},assetFolder(e){let t=String(e||``).split(`::`).slice(1).join(`::`).split(`/`);return t.pop(),this.normalizePath(t.join(`/`))},pathIsWithin(e,t){let n=this.normalizePath(e),r=this.normalizePath(t);return r!==``&&n.startsWith(`${r}/`)},parentFolder(e){let t=this.normalizePath(e).split(`/`).filter(Boolean);return t.pop(),t.join(`/`)},normalizePath(e){return String(e||``).replace(/^\/+|\/+$/g,``)}},template:`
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
    `},Button:H,Field:Er,Input:Z,Modal:Xr,ModalClose:Zr,TreeBulkActionsFloatingToolbar:{name:`TreeBulkActionsFloatingToolbar`,components:{Button:H,ButtonGroup:Xn,Icon:X},props:{actions:{type:Array,default:()=>[]},visible:{type:Boolean,default:!1},selections:{type:Array,default:()=>[]},clearSelections:{type:Function,default:null}},data(){return{deselectShortcutKey:`Escape`,deselectShortcutLabel:`Esc`,deleteShortcutKey:`Delete`,shortcutKeyClasses:`ms-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded bg-gray-200/75 px-1 font-semibold uppercase text-[0.625rem] text-gray-600 dark:bg-gray-800 dark:text-gray-400`}},computed:{hasSelections(){return(this.selections?.length??0)>0},actionsWithShortcuts(){let e=new Set;return(this.actions||[]).map(t=>{if(this.isDeleteAction(t))return{...t,shortcutKey:null,shortcutLabel:null};let n=this.findShortcutKey(t,e);return n&&n.length===1&&e.add(n),{...t,shortcutKey:n,shortcutLabel:n}})}},mounted(){document.addEventListener(`keydown`,this.onKeydown,!0)},beforeUnmount(){document.removeEventListener(`keydown`,this.onKeydown,!0)},methods:{isDeleteAction(e){return e?.handle?.toLowerCase()===`delete`||e?.icon===`trash`},findShortcutKey(e,t){let n=(e.title||``).toLowerCase();for(let e of n)if(/[a-z]/.test(e)&&!t.has(e))return e;return null},hasOpenOverlay(){return!!document.querySelector(`[data-ui-modal-content], [data-ui-dropdown-menu], .stack-content, [role="dialog"]`)},isInsideFormControl(e){let t=e.target;return t?[`INPUT`,`TEXTAREA`,`SELECT`].includes(t.tagName)||t.isContentEditable:!1},onKeydown(e){if(!this.visible||!this.hasSelections||this.hasOpenOverlay()||this.isInsideFormControl(e))return;if(e.key===this.deselectShortcutKey){this.clearSelections?.(),e.preventDefault(),e.stopPropagation();return}if(e.key===this.deleteShortcutKey||e.key===`Backspace`){let t=this.actionsWithShortcuts.find(this.isDeleteAction);t?.run&&(t.run(),e.preventDefault());return}if(e.metaKey||e.ctrlKey||e.altKey)return;let t=e.key?.length===1?e.key.toLowerCase():null;if(!t)return;let n=this.actionsWithShortcuts.find(e=>e.shortcutKey===t);n?.run&&(n.run(),e.preventDefault())}},template:`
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
    `}},props:{assets:{type:Array,default:()=>[]},folders:{type:Array,default:()=>[]},container:{type:Object,required:!0},actionUrl:{type:String,default:null},actionContext:{type:Object,default:()=>({})},folderActionUrl:{type:String,default:null},selectedAssets:{type:Array,default:()=>[]},maxFiles:{type:Number,default:void 0},path:{type:String,default:`/`},folder:{type:Object,default:()=>({})},columns:{type:Array,default:()=>[]},visibleColumns:{type:Array,default:()=>[]},isSearching:{type:Boolean,default:!1},creatingFolder:{type:Boolean,default:!1},creatingFolderError:{type:Boolean,default:!1},canUpload:{type:Boolean,default:!1},restrictFolderNavigation:{type:Boolean,default:!1},assetPicker:{type:Boolean,default:!1}},emits:[`action-completed`,`action-started`,`edit`,`edit-asset`,`select-folder`,`create-folder`,`create-folder-in-folder`,`upload-folder`,`cancel-creating-folder`,`prevent-dragging`,`update:creatingFolderError`,`selections-updated`],data(){return{openIds:[],loadedFolders:{},dragging:null,dropTargetPath:null,createFolderModalOpen:!1,createFolderModalPath:``,createFolderModalError:null,createFolderName:``,createFolderSaving:!1,createdFoldersByParent:{},foldersWithCreatedChildren:[],selectedFolders:[],bulkSelections:[],bulkActionBusy:!1,pendingBulkActionHandle:null,pendingBulkActionSelections:[]}},computed:{rootFolderNodes(){return this.isSearching?[]:this.mergeCreatedFolders(this.normalizedPath,this.folders).map(e=>this.folderNode(e))},storageKey(){return`${$}.${this.container.id}`},normalizedPath(){return this.normalizePath(this.path)},isRootDropTarget(){return this.dropTargetPath===``},createFolderSubmitDisabled(){return this.createFolderSaving||this.createFolderName.trim()===``}},watch:{path(){this.loadedFolders={},this.dragging=null,this.dropTargetPath=null,this.selectedFolders=this.selectedFolders.filter(e=>this.pathIsWithin(e,this.path)||this.pathIsWithin(this.path,e)),this.$nextTick(()=>this.hydrateOpenFolders())},folders(){this.$nextTick(()=>this.hydrateOpenFolders())},selectedAssets:{deep:!0,immediate:!0,handler(e){this.bulkSelections.splice(0,this.bulkSelections.length,...e||[])}},openIds:{deep:!0,handler(){this.persistOpenIds()}},dragging(e){this.$emit(`prevent-dragging`,!!e)}},mounted(){this.openIds=this.restoreOpenIds(),this.$nextTick(()=>this.hydrateOpenFolders())},methods:{folderNode(e){return{...e,id:`folder:${e.path}`,type:`folder`}},assetNode(e){return{...e,type:`asset`}},mergeCreatedFolders(e,t=[]){let n=new Map;return[...t,...this.createdFoldersByParent[this.normalizePath(e)]||[]].forEach(e=>{n.set(e.path,e)}),[...n.values()].sort((e,t)=>String(e.title||e.basename||``).localeCompare(String(t.title||t.basename||``)))},isRootFolderLast(e){return e===this.rootFolderNodes.length-1&&!this.creatingFolder&&!this.assets.length},async toggleFolder(e){let t=`folder:${e}`;if(this.openIds.includes(t)){this.openIds=this.openIds.filter(e=>e!==t);return}this.openIds=[...this.openIds,t],(!this.loadedFolders[e]||this.loadedFolders[e]?.error)&&await this.loadFolder(e)},async loadFolder(e,t={}){if(!this.loadedFolders[e]?.loading){this.loadedFolders={...this.loadedFolders,[e]:{loading:!0,folders:[],assets:[]}};try{let t=this.encodePath(e),n=cp_url(`api/asset-browser-tree/${this.container.id}/${t}`).replace(/\/$/,``),r=await this.$axios.get(n,{params:{assetPicker:this.assetPicker?1:void 0}}),i={loading:!1,folders:(r.data.meta.folder.folders||[]).map(e=>this.folderNode(e)),assets:(r.data.data||[]).map(e=>this.assetNode(e))};this.loadedFolders={...this.loadedFolders,[e]:i}}catch(n){if(t.silentForbidden&&n?.response?.status===403){this.loadedFolders={...this.loadedFolders,[e]:{loading:!1,folders:[],assets:[],forbidden:!0}};return}console.error(`Asset tree folder load failed`,{path:e,status:n?.response?.status,url:n?.config?.url,data:n?.response?.data}),this.loadedFolders={...this.loadedFolders,[e]:{loading:!1,folders:[],assets:[],error:!0}},this.$toast.error(__(`Something went wrong`))}}},async hydrateOpenFolders(){if(this.isSearching)return;let e=this.openIds.filter(e=>e.startsWith(`folder:`)).map(e=>e.replace(/^folder:/,``)).sort((e,t)=>e.split(`/`).length-t.split(`/`).length);for(let t of e)this.loadedFolders[t]&&!this.loadedFolders[t]?.error||await this.loadFolder(t,{silentForbidden:!this.assetPicker})},editAsset(e){this.$emit(`edit`,e)},openCreateFolderModal(e){this.createFolderModalPath=this.normalizePath(e),this.createFolderName=``,this.createFolderModalError=null,this.createFolderModalOpen=!0},closeCreateFolderModal(){this.createFolderModalOpen=!1,this.createFolderModalPath=``,this.createFolderName=``,this.createFolderModalError=null,this.createFolderSaving=!1},submitCreateFolderModal(){if(this.createFolderSaving)return;let e=this.createFolderName.trim();if(e===``){this.createFolderModalError=__(`This field is required.`);return}this.createFolderSaving=!0,this.createFolderModalError=null;let t=this.createFolderModalPath;this.$axios.post(cp_url(`asset-containers/${this.container.id}/folders`),{path:t,directory:e}).then(async e=>{this.$toast.success(__(`Folder created`)),this.closeCreateFolderModal(),await this.revealCreatedFolder(t,e.data)}).catch(e=>{if(e.response&&e.response.status===422){let{message:t,errors:n}=e.response.data;this.createFolderModalError=n.directory?n.directory[0]:t}else this.createFolderModalError=__(`Something went wrong`)}).finally(()=>{this.createFolderSaving=!1})},async revealCreatedFolder(e,t){if(this.clearFolderCache(),this.rememberCreatedFolder(e,t),e!==``){let n=`folder:${e}`;this.openIds.includes(n)||(this.openIds=[...this.openIds,n]),this.foldersWithCreatedChildren.includes(e)||(this.foldersWithCreatedChildren=[...this.foldersWithCreatedChildren,e]),this.forgetLoadedFolder(e),await this.loadFolder(e),this.insertCreatedFolder(e,t)}this.normalizePath(e)===this.normalizedPath&&this.$emit(`action-completed`)},insertCreatedFolder(e,t){if(!t?.path)return;let n=this.loadedFolders[e]||{loading:!1,folders:[],assets:[]},r=this.findFolderNode(e),i={has_children:!1,can_create:r?.can_create??!0,can_manage:r?.can_manage??!0,can_upload:r?.can_upload??!0,...t},a=this.mergeCreatedFolders(e,[...n.folders||[],i]).map(e=>this.folderNode(e));this.loadedFolders={...this.loadedFolders,[e]:{...n,loading:!1,folders:a}}},rememberCreatedFolder(e,t){if(!t?.path)return;let n=this.normalizePath(e),r=this.findFolderNode(n),i={has_children:!1,can_create:r?.can_create??!0,can_manage:r?.can_manage??!0,can_upload:r?.can_upload??!0,...t};this.createdFoldersByParent={...this.createdFoldersByParent,[n]:this.mergeCreatedFolders(n,[...this.createdFoldersByParent[n]||[],i])}},findFolderNode(e){let t=this.normalizePath(e);if(t===this.normalizedPath)return this.folder;let n=e=>{for(let r of e||[]){if(this.normalizePath(r.path)===t)return r;let e=n(this.loadedFolders[r.path]?.folders);if(e)return e}return null};return n(this.rootFolderNodes)},toggleAssetSelection({id:e,event:t}){let n=[...this.selectedAssets],r=n.indexOf(e);this.maxFiles===1?n=[e]:r===-1?(!this.maxFiles||n.length<this.maxFiles)&&n.push(e):n.splice(r,1),this.$emit(`selections-updated`,n)},clearAssetSelections(){this.$emit(`selections-updated`,[])},trackBulkActions(e){return(e||[]).map(e=>({...e,run:()=>this.runBulkAction(e)}))},runBulkAction(e){this.pendingBulkActionHandle=e.handle,this.pendingBulkActionSelections=[...this.selectedAssets],e.run()},bulkActionStarted(){this.bulkActionBusy=!0},async bulkActionCompleted(e=null,t={}){if(this.bulkActionBusy=!1,!e){this.$toast.error(t.message||__(`Action failed`));return}t.message!==!1&&this.$toast.success(t.message||__(`Action completed`));let n=this.pendingBulkActionSelections.map(e=>this.assetFolder(e));this.actionOnlyDownloads(this.pendingBulkActionHandle)||await this.refreshFolderPaths([...new Set([...n,this.normalizedPath])]),this.pendingBulkActionHandle=null,this.pendingBulkActionSelections=[],this.clearAssetSelections()},toggleFolderSelection(e){if(this.selectedFolders.includes(e)){this.selectedFolders=this.selectedFolders.filter(t=>t!==e);return}this.selectedFolders=[...this.selectedFolders,e]},dragStart(e){this.dragging=e,this.dropTargetPath=null},dragOver(e){this.dropTargetPath=e},dragEnd(){this.dragging=null,this.dropTargetPath=null},clearDropTarget(){this.dropTargetPath=null},dragOverRoot(e){this.canDropOnRoot()&&(e.dataTransfer.dropEffect=`move`,this.dropTargetPath=``)},dropOnRoot(){this.canDropOnRoot()&&this.dropOnFolder({path:`/`})},dropOnFolder(e){if(!this.dragging?.items?.length)return;let t=this.moveRefreshPaths(e),n=[this.moveAssetsRequest(e),this.moveFoldersRequest(e)].filter(Boolean);if(!n.length){this.dragEnd();return}Promise.all(n).then(()=>this.refreshFolderPaths(t)).catch(()=>this.$toast.error(__(`Something went wrong`))).finally(()=>this.dragEnd())},moveRefreshPaths(e){let t=this.normalizedDropTargetPath(e),n=this.dragging.items.map(e=>e.type===`asset`?this.assetFolder(e.id):this.parentFolder(e.path));return[...new Set([...n,t])]},moveAssetsRequest(e){let t=this.dragging?.assetAction,n=this.normalizedDropTargetPath(e);if(!t||!this.actionUrl)return null;let r=this.dragging.items.filter(e=>e.type===`asset`).map(e=>e.id).filter(e=>this.assetFolder(e)!==n);return r.length?this.$axios.post(this.actionUrl,{action:t.handle,context:t.context,selections:r,values:{folder:this.actionFolderPath(e)}}):null},moveFoldersRequest(e){let t=this.dragging?.folderAction,n=this.normalizedDropTargetPath(e);if(!t||!this.folderActionUrl)return null;let r=this.dragging.items.filter(e=>e.type===`folder`).map(e=>e.path).filter(e=>this.parentFolder(e)!==n).filter(e=>e!==n&&!this.pathIsWithin(n,e));return r.length?this.$axios.post(this.folderActionUrl,{action:t.handle,context:t.context,selections:r,values:{folder:this.actionFolderPath(e)}}):null},canDropOnRoot(){return!this.dragging?.items?.length||this.folder?.can_manage===!1?!1:this.dragging.items.some(e=>e.type===`asset`?this.assetFolder(e.id)!==``:this.parentFolder(e.path)!==``)},assetFolder(e){let t=String(e||``).split(`::`).slice(1).join(`::`).split(`/`);return t.pop(),this.normalizePath(t.join(`/`))},normalizedDropTargetPath(e){return this.normalizePath(e?.path)},actionFolderPath(e){return this.normalizedDropTargetPath(e)===``?`/`:e.path},parentFolder(e){let t=this.normalizePath(e).split(`/`).filter(Boolean);return t.pop(),t.join(`/`)},pathIsWithin(e,t){let n=this.normalizePath(e),r=this.normalizePath(t);return r!==``&&n.startsWith(`${r}/`)},async refreshFolderPaths(e){for(let t of e)await this.refreshFolderPath(t)},async refreshFolderPath(e,t={}){let n=this.normalizePath(e),r=t.force??!1,i=t.open??!1,a=t.refreshListing??!0;this.clearFolderCache(),a&&n===this.normalizedPath&&this.$emit(`action-completed`),n!==``&&(i&&!this.openIds.includes(`folder:${n}`)&&(this.openIds=[...this.openIds,`folder:${n}`]),!(!r&&!this.openIds.includes(`folder:${n}`)&&!this.loadedFolders[n])&&(this.forgetLoadedFolder(n),await this.loadFolder(n)))},actionCompleted(e={}){if(e.successful!==!1&&(this.selectedFolders=[],!this.actionOnlyDownloads(e.action))){if(e.type===`folder`&&this.actionRemovesNode(e.action)){let t=this.normalizePath(e.path);this.removeRememberedFolder(e.path),this.openIds=this.openIds.filter(e=>{let n=e.replace(/^folder:/,``);return n!==t&&!n.startsWith(`${t}/`)})}this.refreshFolderPath(e.parentPath??this.normalizedPath)}},actionOnlyDownloads(e){return String(e||``).includes(`download`)},actionRemovesNode(e){return String(e||``).includes(`delete`)},restoreOpenIds(){try{let e=window.localStorage.getItem(this.storageKey);if(e!==null)return this.clearLegacyOpenIds(),JSON.parse(e);let t=this.legacyStorageKeys().flatMap(e=>JSON.parse(window.localStorage.getItem(e)||`[]`));return this.clearLegacyOpenIds(),[...new Set(t)]}catch{return[]}},persistOpenIds(){window.localStorage.setItem(this.storageKey,JSON.stringify(this.openIds)),this.clearLegacyOpenIds()},forgetLoadedFolder(e){let t={...this.loadedFolders};delete t[e],this.loadedFolders=t},removeRememberedFolder(e){let t=this.normalizePath(e),n=this.parentFolder(t);this.createdFoldersByParent[n]&&(this.createdFoldersByParent={...this.createdFoldersByParent,[n]:this.createdFoldersByParent[n].filter(e=>this.normalizePath(e.path)!==t)})},legacyStorageKeys(){return[`${$}.picker.${this.container.id}`,`${$}.browser.${this.container.id}`]},clearLegacyOpenIds(){this.legacyStorageKeys().forEach(e=>window.localStorage.removeItem(e))},encodePath(e){return String(e||``).split(`/`).filter(e=>e.length).map(e=>encodeURIComponent(e)).join(`/`)},normalizePath(e){return String(e||``).replace(/^\/+|\/+$/g,``)},clearFolderCache(){let e=[`${this.storageKey}.folder.`,`${this.storageKey}.browser.folder.`,`${this.storageKey}.picker.folder.`,...this.legacyStorageKeys().map(e=>`${e}.folder.`)];Object.keys(window.sessionStorage).filter(t=>e.some(e=>t.startsWith(e))).forEach(e=>window.sessionStorage.removeItem(e))}}},ga={class:`statamic-cp-tree statamic-cp-asset-browser-tree`},_a={key:0,class:`statamic-cp-tree__state`},va={class:`flex items-center justify-end gap-3 pt-3 pb-1`};function ya(e,t,n,r,i,a){let o=I(`AssetTreeNode`),c=I(`AssetTreeCreateFolderNode`),l=I(`TreeBulkActionsFloatingToolbar`),u=I(`BulkActions`),d=I(`Input`),f=I(`Field`),p=I(`Button`),m=I(`ModalClose`),h=I(`Modal`);return N(),S(`div`,ga,[n.isSearching&&!n.assets.length?(N(),S(`div`,_a,`Keine Treffer.`)):(N(),S(`ul`,{key:1,class:$e([`statamic-cp-tree__list statamic-cp-asset-browser-tree__list`,{"statamic-cp-asset-browser-tree__list--drop-root":a.isRootDropTarget}]),role:`tree`,onDragover:t[9]||=B((...e)=>a.dragOverRoot&&a.dragOverRoot(...e),[`prevent`]),onDrop:t[10]||=B((...e)=>a.dropOnRoot&&a.dropOnRoot(...e),[`prevent`]),onDragleave:t[11]||=B((...e)=>a.clearDropTarget&&a.clearDropTarget(...e),[`self`])},[(N(!0),S(s,null,F(a.rootFolderNodes,(r,s)=>(N(),b(o,{key:r.id,node:r,depth:1,"is-last":a.isRootFolderLast(s),container:n.container,"action-url":n.actionUrl,"folder-action-url":n.folderActionUrl,"selected-assets":n.selectedAssets,"selected-folders":i.selectedFolders,"max-files":n.maxFiles,"open-ids":i.openIds,"loaded-folders":i.loadedFolders,dragging:i.dragging,columns:n.columns,"visible-columns":n.visibleColumns,"current-path":a.normalizedPath,"asset-picker":n.assetPicker,"can-upload":n.canUpload,"drop-target-path":i.dropTargetPath,"folders-with-created-children":i.foldersWithCreatedChildren,onToggle:a.toggleFolder,onSelectFolder:t[0]||=t=>e.$emit(`select-folder`,t),onFilterFolder:t[1]||=t=>e.$emit(`select-folder`,t),onUploadFolder:t[2]||=t=>e.$emit(`upload-folder`,t),onCreateFolderInFolder:a.openCreateFolderModal,onToggleFolderSelection:a.toggleFolderSelection,onEdit:a.editAsset,onToggleAsset:a.toggleAssetSelection,onActionCompleted:a.actionCompleted,onDragStart:a.dragStart,onDragOver:a.dragOver,onDragEnd:a.dragEnd,onDropOnFolder:a.dropOnFolder,onDropClear:a.clearDropTarget},null,8,`node.is-last.container.action-url.folder-action-url.selected-assets.selected-folders.max-files.open-ids.loaded-folders.dragging.columns.visible-columns.current-path.asset-picker.can-upload.drop-target-path.folders-with-created-children.onToggle.onCreateFolderInFolder.onToggleFolderSelection.onEdit.onToggleAsset.onActionCompleted.onDragStart.onDragOver.onDragEnd.onDropOnFolder.onDropClear`.split(`.`)))),128)),n.creatingFolder?(N(),b(c,{key:0,error:n.creatingFolderError,onCreate:t[3]||=t=>e.$emit(`create-folder`,t),onCancel:t[4]||=t=>e.$emit(`cancel-creating-folder`),onUpdateError:t[5]||=t=>e.$emit(`update:creatingFolderError`,t)},null,8,[`error`])):x(``,!0),(N(!0),S(s,null,F(n.assets,(r,s)=>(N(),b(o,{key:r.id,node:a.assetNode(r),depth:1,"is-last":s===n.assets.length-1,container:n.container,"action-url":n.actionUrl,"folder-action-url":n.folderActionUrl,"selected-assets":n.selectedAssets,"selected-folders":i.selectedFolders,"max-files":n.maxFiles,"open-ids":i.openIds,"loaded-folders":i.loadedFolders,dragging:i.dragging,columns:n.columns,"visible-columns":n.visibleColumns,"current-path":a.normalizedPath,"asset-picker":n.assetPicker,"can-upload":n.canUpload,"drop-target-path":i.dropTargetPath,"folders-with-created-children":i.foldersWithCreatedChildren,index:s,onToggle:a.toggleFolder,onSelectFolder:t[6]||=t=>e.$emit(`select-folder`,t),onFilterFolder:t[7]||=t=>e.$emit(`select-folder`,t),onUploadFolder:t[8]||=t=>e.$emit(`upload-folder`,t),onCreateFolderInFolder:a.openCreateFolderModal,onToggleFolderSelection:a.toggleFolderSelection,onEdit:a.editAsset,onToggleAsset:a.toggleAssetSelection,onActionCompleted:a.actionCompleted,onDragStart:a.dragStart,onDragOver:a.dragOver,onDragEnd:a.dragEnd,onDropOnFolder:a.dropOnFolder,onDropClear:a.clearDropTarget},null,8,`node.is-last.container.action-url.folder-action-url.selected-assets.selected-folders.max-files.open-ids.loaded-folders.dragging.columns.visible-columns.current-path.asset-picker.can-upload.drop-target-path.folders-with-created-children.index.onToggle.onCreateFolderInFolder.onToggleFolderSelection.onEdit.onToggleAsset.onActionCompleted.onDragStart.onDragOver.onDragEnd.onDropOnFolder.onDropClear`.split(`.`)))),128))],34)),n.actionUrl?(N(),b(u,{key:2,url:n.actionUrl,selections:i.bulkSelections,context:n.actionContext,onStarted:a.bulkActionStarted,onCompleted:a.bulkActionCompleted},{default:z(({actions:e})=>[T(l,{actions:a.trackBulkActions(e),visible:n.selectedAssets.length>0,selections:n.selectedAssets,"clear-selections":a.clearAssetSelections},null,8,[`actions`,`visible`,`selections`,`clear-selections`])]),_:1},8,[`url`,`selections`,`context`,`onStarted`,`onCompleted`])):x(``,!0),T(h,{title:e.__(`Create Folder`),open:i.createFolderModalOpen,"onUpdate:open":t[15]||=e=>i.createFolderModalOpen=e,blur:``},{footer:z(()=>[C(`div`,va,[T(m,null,{default:z(()=>[T(p,{variant:`ghost`,text:e.__(`Cancel`),disabled:i.createFolderSaving},null,8,[`text`,`disabled`])]),_:1}),T(p,{variant:`primary`,text:e.__(`Create`),disabled:a.createFolderSubmitDisabled,onClick:a.submitCreateFolderModal},null,8,[`text`,`disabled`,`onClick`])])]),default:z(()=>[C(`form`,{onSubmit:t[14]||=B((...e)=>a.submitCreateFolderModal&&a.submitCreateFolderModal(...e),[`prevent`])},[T(f,{label:e.__(`Folder name`),error:i.createFolderModalError},{default:z(()=>[T(d,{modelValue:i.createFolderName,"onUpdate:modelValue":[t[12]||=e=>i.createFolderName=e,t[13]||=e=>i.createFolderModalError=null],focus:``,disabled:i.createFolderSaving},null,8,[`modelValue`,`disabled`])]),_:1},8,[`label`,`error`])],32)]),_:1},8,[`title`,`open`])])}var ba=ma(ha,[[`render`,ya]]);function xa(){Statamic.configuring(()=>{let e=Statamic.$app.component(`asset-browser`);!e||e.__statamicCpAssetTreeMode||(Statamic.$app.component(`asset-browser`,{name:`AssetBrowserWithTreeMode`,extends:e,components:{...e.components||{},AssetTree:ba},__statamicCpAssetTreeMode:!0,template:`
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
                                                <ToggleItem icon="layout-grid" value="grid" :aria-label="__('Grid')" v-tooltip="__('Grid')" />
                                                <ToggleItem icon="layout-list" value="table" :aria-label="__('List')" v-tooltip="__('List')" />
                                                <ToggleItem icon="tree-expand" value="tree" aria-label="Tree" v-tooltip="'Tree'" />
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
                                            @action-completed="actionCompleted"
                                            @action-started="actionStarted"
                                            @edit="edit"
                                            @edit-asset="$emit('edit-asset', $event)"
                                            @select-folder="selectFolder"
                                            @create-folder="createFolder"
                                            @upload-folder="uploadToFolder"
                                            @cancel-creating-folder="creatingFolder = false; creatingFolderError = false"
                                            @prevent-dragging="preventDragging = $event"
                                            @update:creatingFolderError="creatingFolderError = $event"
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
            `,computed:{requestUrl(){if(this.mode===`tree`){let e=this.isSearching&&!this.restrictFolderNavigation?``:this.path||``;return cp_url(`api/asset-browser-tree/${this.container.id}/${this.encodeTreePath(e)}`).replace(/\/$/,``)}return this.isSearching?cp_url(`assets/browse/search/${this.container.id}/${this.restrictFolderNavigation?this.path:``}`).replace(/\/$/,``):cp_url(`assets/browse/folders/${this.container.id}/${this.path||``}`).replace(/\/$/,``)},additionalParameters(){return this.mode===`tree`?{assetPicker:this.assetPicker?1:void 0,queryScopes:this.queryScopes,page:void 0,perPage:void 0}:{assetPicker:this.assetPicker?1:void 0,queryScopes:this.queryScopes}}},props:{assetPicker:{type:Boolean,default:!1}},data(){return{uploadTargetPath:null}},methods:{encodeTreePath(e){return String(e||``).split(`/`).filter(e=>e.length).map(e=>encodeURIComponent(e)).join(`/`)},modeChanged(e){this.mode=e,this.$nextTick(()=>this.$refs.listing?.refresh())},normalizeTreePath(e){return String(e||``).replace(/^\/+|\/+$/g,``)},openFileBrowser(){this.uploadTargetPath=null,(this.uploader||this.$refs.internalUploader).browse()},uploadToFolder(e){this.uploadTargetPath=this.normalizeTreePath(e),this.$nextTick(()=>this.$refs.internalUploader?.browse())},uploadCompleted(e,t=[]){let n=this.normalizeTreePath(this.uploadTargetPath??this.path),r=this.normalizeTreePath(this.path);this.autoselectUploads&&(this.sortColumn=`last_modified`,this.sortDirection=`desc`,this.maxFiles===1?this.selectedAssets.splice(0,this.selectedAssets.length,e.id):this.reachedSelectionLimit||this.selectedAssets.push(e.id),this.$emit(`selections-updated`,this.selectedAssets)),n===r&&this.loadAssets(),this.$refs.tree?.refreshFolderPath(n,{force:!0,open:!0,refreshListing:!1}),this.$toast.success(__(`:file uploaded`,{file:e.basename})),(!t.length||t.length<=1)&&(this.uploadTargetPath=null)}}}),Sa())})}function Sa(){let e=Statamic.$app.component(`assets-fieldtype`),t=Statamic.$app.component(`asset-browser`),n=e?.components?.Selector;if(!e||e.__statamicCpAssetTreeSelector||!n||!t)return;let r={name:`AssetSelectorWithTreeMode`,extends:n,components:{...n.components||{},AssetBrowser:t},__statamicCpAssetTreeSelector:!0,template:`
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
                                            <ToggleItem icon="layout-grid" value="grid" :aria-label="__('Grid')" v-tooltip="__('Grid')" />
                                            <ToggleItem icon="layout-list" value="table" :aria-label="__('List')" v-tooltip="__('List')" />
                                            <ToggleItem icon="tree-expand" value="tree" aria-label="Tree" v-tooltip="'Tree'" />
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
        `};Statamic.$app.component(`assets-fieldtype`,{name:`AssetsFieldtypeWithTreeSelector`,extends:e,components:{...e.components||{},Selector:r},__statamicCpAssetTreeSelector:!0})}Statamic.booting(()=>{Statamic.$components.register(`asset_node_access-fieldtype`,pa),xa()});