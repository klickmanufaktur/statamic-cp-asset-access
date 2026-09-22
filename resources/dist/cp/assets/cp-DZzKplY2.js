var{BaseTransition:e,BaseTransitionPropsValidators:t,Comment:n,DeprecationTypes:r,EffectScope:i,ErrorCodes:a,ErrorTypeStrings:o,Fragment:s,KeepAlive:c,ReactiveEffect:l,Static:u,Suspense:d,Teleport:f,Text:p,TrackOpTypes:m,Transition:h,TransitionGroup:g,TriggerOpTypes:ee,VueElement:te,__esModule:_,assertNumber:v,callWithAsyncErrorHandling:ne,callWithErrorHandling:re,camelize:y,capitalize:ie,cloneVNode:ae,compatUtils:oe,compile:se,computed:b,createApp:ce,createBlock:x,createCommentVNode:S,createElementBlock:C,createElementVNode:w,createHydrationRenderer:le,createPropsRestProxy:ue,createRenderer:de,createSSRApp:fe,createSlots:pe,createStaticVNode:me,createTextVNode:T,createVNode:E,customRef:D,defineAsyncComponent:O,defineComponent:k,defineCustomElement:A,defineEmits:j,defineExpose:he,defineModel:M,defineOptions:ge,defineProps:_e,defineSSRCustomElement:N,defineSlots:ve,devtools:ye,effect:be,effectScope:xe,getCurrentInstance:Se,getCurrentScope:Ce,getCurrentWatcher:we,getTransitionRawChildren:Te,guardReactiveProps:Ee,h:De,handleError:Oe,hasInjectionContext:ke,hydrate:Ae,hydrateOnIdle:je,hydrateOnInteraction:Me,hydrateOnMediaQuery:Ne,hydrateOnVisible:Pe,initCustomFormatter:Fe,initDirectivesForSSR:Ie,inject:Le,isMemoSame:Re,isProxy:ze,isReactive:Be,isReadonly:Ve,isRef:He,isRuntimeOnly:Ue,isShallow:We,isVNode:Ge,markRaw:Ke,mergeDefaults:qe,mergeModels:Je,mergeProps:Ye,nextTick:Xe,nodeOps:Ze,normalizeClass:Qe,normalizeProps:$e,normalizeStyle:et,onActivated:tt,onBeforeMount:nt,onBeforeUnmount:rt,onBeforeUpdate:it,onDeactivated:at,onErrorCaptured:ot,onMounted:st,onRenderTracked:ct,onRenderTriggered:lt,onScopeDispose:ut,onServerPrefetch:dt,onUnmounted:ft,onUpdated:pt,onWatcherCleanup:mt,openBlock:P,patchProp:ht,popScopeId:gt,provide:_t,proxyRefs:vt,pushScopeId:yt,queuePostFlushCb:bt,reactive:xt,readonly:St,ref:F,registerRuntimeCompiler:Ct,render:wt,renderList:I,renderSlot:Tt,resolveComponent:L,resolveDirective:Et,resolveDynamicComponent:Dt,resolveFilter:Ot,resolveTransitionHooks:kt,setBlockTracking:At,setDevtoolsHook:jt,setTransitionHooks:Mt,shallowReactive:Nt,shallowReadonly:Pt,shallowRef:Ft,ssrContextKey:It,ssrUtils:Lt,stop:Rt,toDisplayString:R,toHandlerKey:zt,toHandlers:Bt,toRaw:Vt,toRef:Ht,toRefs:Ut,toValue:Wt,transformVNodeArgs:Gt,triggerRef:Kt,unref:z,useAttrs:qt,useCssModule:Jt,useCssVars:Yt,useHost:Xt,useId:Zt,useModel:Qt,useSSRContext:$t,useShadowRoot:en,useSlots:tn,useTemplateRef:nn,useTransitionState:rn,vModelCheckbox:an,vModelDynamic:on,vModelRadio:sn,vModelSelect:cn,vModelText:ln,vShow:un,version:dn,warn:fn,watch:pn,watchEffect:mn,watchPostEffect:hn,watchSyncEffect:gn,withAsyncContext:_n,withCtx:B,withDefaults:vn,withDirectives:yn,withKeys:bn,withMemo:xn,withModifiers:V,withScopeId:Sn}=window.Vue,{Fieldtype:H,IndexFieldtype:Cn,FieldtypeMixin:wn,HasActionsMixin:Tn,HasInputOptionsMixin:En,HasPreferencesMixin:Dn,IndexFieldtypeMixin:On,InlineEditForm:kn,DateFormatter:An,NumberFormatter:jn,ItemActions:Mn,RelatedItem:Nn,RestoreRevision:Pn,RevisionHistory:Fn,RevisionPreview:In,SaveButtonOptions:Ln,SortableList:Rn,requireElevatedSession:zn,requireElevatedSessionIf:Bn,clone:Vn,debounce:Hn,deepClone:Un,resetValuesFromResponse:Wn}=__STATAMIC__.core,{Alert:Gn,AuthCard:Kn,Avatar:qn,Badge:Jn,Button:U,ButtonGroup:Yn,Calendar:Xn,Card:Zn,CardList:Qn,CardListItem:$n,CardPanel:er,CharacterCounter:tr,Checkbox:W,CheckboxGroup:nr,CodeEditor:rr,Combobox:ir,CommandPaletteItem:ar,ConfirmationModal:or,ContentDirection:sr,useContentDirection:cr,useUiDirection:lr,Context:ur,ContextFooter:dr,ContextHeader:fr,ContextItem:G,ContextLabel:pr,ContextMenu:K,ContextSeparator:q,CreateForm:mr,DatePicker:hr,DateRangePicker:gr,Description:_r,DocsCallout:vr,DragHandle:yr,Dropdown:br,DropdownItem:J,DropdownLabel:xr,DropdownMenu:Y,DropdownSeparator:X,DropdownFooter:Sr,DropdownHeader:Cr,Editable:wr,ErrorMessage:Tr,EmptyStateItem:Er,EmptyStateMenu:Dr,Field:Or,Header:kr,Heading:Ar,HoverCard:jr,Icon:Z,Input:Q,InputGroup:Mr,InputGroupAppend:Nr,InputGroupPrepend:Pr,Label:Fr,Listing:Ir,ListingCustomizeColumns:Lr,ListingFilters:Rr,ListingHeaderCell:zr,ListingPagination:Br,ListingPresets:Vr,ListingPresetTrigger:Hr,ListingRowActions:Ur,ListingSearch:Wr,ListingTable:Gr,ListingTableBody:Kr,ListingTableHead:qr,ListingToggleAll:Jr,LivePreview:Yr,LivePreviewPopout:Xr,MiddleEllipsis:Zr,Modal:Qr,ModalClose:$r,ModalTitle:ei,Pagination:ti,Panel:ni,PanelFooter:ri,PanelHeader:ii,Popover:ai,PublishComponents:oi,PublishContainer:si,publishContextKey:ci,injectPublishContext:li,PublishField:ui,PublishFields:di,PublishFieldsProvider:fi,PublishForm:pi,PublishLocalizations:mi,PublishSections:hi,PublishTabs:gi,Radio:_i,RadioGroup:vi,Select:yi,Separator:bi,Slider:xi,Skeleton:Si,SplitterGroup:Ci,SplitterPanel:wi,SplitterResizeHandle:Ti,StatusIndicator:Ei,Subheading:Di,Switch:Oi,TabContent:ki,Stack:Ai,StackClose:ji,StackHeader:Mi,StackFooter:Ni,StackContent:Pi,Table:Fi,TableCell:Ii,TableColumn:Li,TableColumns:Ri,TableRow:zi,TableRows:Bi,TabList:Vi,TabProvider:Hi,Tabs:Ui,TabTrigger:Wi,Text:Gi,Textarea:Ki,TimePicker:qi,TimezoneHoverCard:Ji,Timezones:Yi,ToggleGroup:Xi,ToggleItem:Zi,Widget:Qi,registerIconSet:$i,registerIconSetFromStrings:ea}=__STATAMIC__.ui,ta={class:`asset-node-access-fieldtype__summary`},na={class:`asset-node-access-fieldtype__summary-header`},ra={class:`asset-node-access-fieldtype__summary-title`},ia={class:`statamic-cp-tree asset-node-access-fieldtype asset-node-access-fieldtype__stack`},aa={class:`asset-node-access-fieldtype__header asset-node-access-fieldtype__header--stack`},oa={class:`asset-node-access-fieldtype__tools`},sa={key:0,class:`statamic-cp-tree__state`},ca={key:1,class:`asset-node-access-fieldtype__scroll asset-node-access-fieldtype__scroll--stack`},la={class:`statamic-cp-tree__list asset-node-access-fieldtype__list asset-node-access-fieldtype__list--stack`,role:`tree`},ua={key:0,class:`asset-node-access-fieldtype__selected-list`},da={class:`asset-node-access-fieldtype__selected-main`},fa={class:`asset-node-access-fieldtype__selected-title`},pa={class:`asset-node-access-fieldtype__selected-path`},ma={key:1,class:`asset-node-access-fieldtype__empty`},ha=`statamic.cp_asset_access.open_ids`,ga={__name:`AssetNodeAccess`,props:H.props,emits:H.emits,setup(e,{expose:t,emit:n}){let r=n,i=e,{expose:a,isReadOnly:o,update:c}=H.use(r,i);t(a);let l=F(me(i.value)),u=F(he(i.meta?.nodes||[])),d=F(``),f=F(!1),p=b(()=>D(d.value)),m=b(()=>p.value.length>0),h=b(()=>l.value.length),g=b(()=>A(v.value)),ee=b(()=>m.value?String(g.value):null),te=b(()=>fe(i.meta?.nodes||[])),_=b(()=>l.value.map(e=>te.value.get(e)||pe(e))),v=b(()=>{let e=i.meta?.nodes||[];return m.value?O(e):e}),ne=b(()=>{if(!m.value)return u.value;let e=[];return j(v.value,e),e});pn(()=>i.value,e=>{l.value=me(e)});function re(e){if(o.value)return;let t=l.value.includes(e)?l.value.filter(t=>t!==e):[...l.value,e];l.value=t,c(t)}function y(e,t){if(o.value)return;let n=t?[...new Set([...l.value,e])]:l.value.filter(t=>t!==e);l.value=n,c(n)}function ie(e){u.value=u.value.includes(e)?u.value.filter(t=>t!==e):[...u.value,e],N()}function ae(){let e=[];j(i.meta?.nodes||[],e),u.value=e,N()}function oe(){u.value=[],N()}function se(){l.value=[],c([])}function ce(e){y(e,!1)}function le(e){return e.title||e.path||e.container||e.id}function ue(e){return e.type===`container`?`assets`:`folder`}function de(e){return e.path||e.container||e.id}function fe(e){let t=new Map,n=e=>(e||[]).forEach(e=>{t.set(e.id,e),n(e.children||[])});return n(e),t}function pe(e){let[t,n]=String(e).split(`::`);return{id:e,title:n||t||e,container:t,path:n,type:n?`folder`:`container`}}function me(e){return[...new Set((Array.isArray(e)?e:[]).map(e=>String(e).replace(/^asset-folder::/,``)).filter(e=>e.includes(`::`)))]}function D(e){return String(e||``).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().trim()}function O(e){return(e||[]).flatMap(e=>{let t=O(e.children||[]),n=k(e);return!n&&!t.length?[]:[{...e,search_match:n,search_muted:!n,children:t}]})}function k(e){return D([e.title,e.container,e.path].filter(Boolean).join(` `)).includes(p.value)}function A(e){return(e||[]).reduce((e,t)=>e+ +!!k(t)+A(t.children||[]),0)}function j(e,t){(e||[]).forEach(e=>{e.children?.length&&(t.push(e.id),j(e.children,t))})}function he(e){let t=_e();return Array.isArray(t)?ge(t,e):M(e)}function M(e,t=1){return(e||[]).flatMap(e=>!e.children?.length||t>1?[]:[e.id,...M(e.children,t+1)])}function ge(e,t){let n=new Set,r=e=>(e||[]).forEach(e=>{n.add(e.id),r(e.children||[])});return r(t),e.filter(e=>n.has(e))}function _e(){try{let e=window.localStorage.getItem(ha);return e===null?null:JSON.parse(e)}catch{return null}}function N(){try{window.localStorage.setItem(ha,JSON.stringify(u.value))}catch{}}let ve={name:`AssetNode`,components:{Checkbox:W,Icon:Z},props:{node:{type:Object,required:!0},depth:{type:Number,required:!0},openIds:{type:Array,required:!0},selected:{type:Array,required:!0},readOnly:{type:Boolean,required:!0}},emits:[`toggle-open`,`toggle-selection`,`set-selection`],computed:{hasChildren(){return Array.isArray(this.node.children)&&this.node.children.length>0},isOpen(){return this.openIds.includes(this.node.id)},isSelected(){return this.selected.includes(this.node.id)},checked:{get(){return this.isSelected},set(e){this.$emit(`set-selection`,this.node.id,e)}},nodeTitle(){return this.node.title||this.node.path||this.node.container},iconName(){return this.node.type===`container`?`assets`:`folder`}},methods:{toggleOpen(){this.hasChildren&&this.$emit(`toggle-open`,this.node.id)},toggleSelection(){this.$emit(`toggle-selection`,this.node.id)},toggleSelectionFromRow(e){e.target.closest(`[role="checkbox"], label`)||this.toggleSelection()}},template:`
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
    `};return(e,t)=>(P(),x(z(ni),{class:`statamic-cp-tree asset-node-access-fieldtype`,"aria-label":`Datei-Zugriff`},{default:B(()=>[w(`div`,ta,[w(`div`,na,[w(`div`,ra,R(h.value?`${h.value} Ordner`:`Alle Ordner`),1),E(z(Ai),{open:f.value,"onUpdate:open":t[2]||=e=>f.value=e,title:`Ordner auswählen`,icon:`assets`,size:`half`},{trigger:B(()=>[E(z(U),{size:`sm`,icon:`view-side-by-side`,text:`Ordner auswählen`})]),default:B(()=>[E(z(Pi),{inset:``},{default:B(()=>[w(`div`,ia,[w(`div`,aa,[E(z(Q),{class:`asset-node-access-fieldtype__search`,modelValue:d.value,"onUpdate:modelValue":t[0]||=e=>d.value=e,"icon-prepend":`magnifying-glass`,placeholder:`Ordner suchen`,clearable:``,append:ee.value},null,8,[`modelValue`,`append`]),w(`div`,oa,[E(z(U),{size:`sm`,icon:`tree-collapse`,text:`Alle schließen`,onClick:oe}),E(z(U),{size:`sm`,icon:`tree-expand`,text:`Alle öffnen`,onClick:ae}),h.value?(P(),x(z(U),{key:0,size:`sm`,variant:`ghost`,text:`Auswahl leeren`,disabled:z(o),onClick:se},null,8,[`disabled`])):S(``,!0)])]),v.value.length?(P(),C(`div`,ca,[w(`ul`,la,[(P(!0),C(s,null,I(v.value,e=>(P(),x(ve,{key:e.id,node:e,depth:1,"open-ids":ne.value,selected:l.value,"read-only":z(o),onToggleOpen:ie,onToggleSelection:re,onSetSelection:y},null,8,[`node`,`open-ids`,`selected`,`read-only`]))),128))])])):(P(),C(`div`,sa,R(m.value?`Keine Treffer.`:`Keine Asset-Container gefunden.`),1))])]),_:1}),E(z(Ni),null,{start:B(()=>[T(R(h.value)+` ausgewählt`,1)]),end:B(()=>[E(z(U),{variant:`primary`,text:`Fertig`,onClick:t[1]||=e=>f.value=!1})]),_:1})]),_:1},8,[`open`])]),_.value.length?(P(),C(`div`,ua,[(P(!0),C(s,null,I(_.value,e=>(P(),C(`div`,{key:e.id,class:`asset-node-access-fieldtype__selected-item`},[E(z(Z),{name:ue(e),class:`asset-node-access-fieldtype__selected-icon`,"aria-hidden":`true`},null,8,[`name`]),w(`div`,da,[w(`div`,fa,R(le(e)),1),w(`div`,pa,R(de(e)),1)]),E(z(U),{size:`xs`,variant:`ghost`,icon:`x`,"icon-only":``,"aria-label":`Auswahl entfernen`,disabled:z(o),onClick:t=>ce(e.id)},null,8,[`disabled`,`onClick`])]))),128))])):(P(),C(`div`,ma,` Keine Einschränkung `))])]),_:1}))}},_a=(e,t)=>{let n=e.__vccOpts||e;for(let[e,r]of t)n[e]=r;return n},$=`statamic.cp_asset_browser.tree.open_ids`,va={name:`AssetTree`,components:{AssetTreeCreateFolderNode:{name:`AssetTreeCreateFolderNode`,components:{Editable:wr,Icon:Z},props:{error:{type:Boolean,default:!1}},emits:[`create`,`cancel`,`update-error`],data(){return{name:null}},watch:{name(){this.error&&this.$emit(`update-error`,null)}},mounted(){this.$nextTick(()=>this.$refs.input?.edit())},template:`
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
    `},AssetTreeNode:{name:`AssetTreeNode`,components:{AssetActionsMenu:{name:`AssetActionsMenu`,components:{ContextItem:G,ContextMenu:K,ContextSeparator:q,DropdownItem:J,DropdownMenu:Y,DropdownSeparator:X},props:{actions:{type:Array,default:()=>[]},editable:{type:Boolean,default:!1},dropdown:{type:Boolean,default:!1}},emits:[`edit`,`run`],template:`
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
    `},Checkbox:W,Context:ur,DragHandle:yr,Dropdown:br,FolderActionsMenu:{name:`FolderActionsMenu`,components:{ContextItem:G,ContextMenu:K,ContextSeparator:q,DropdownItem:J,DropdownMenu:Y,DropdownSeparator:X},props:{actions:{type:Array,default:()=>[]},dropdown:{type:Boolean,default:!1},isFiltered:{type:Boolean,default:!1},canCreateFolder:{type:Boolean,default:!1},canUpload:{type:Boolean,default:!1}},emits:[`create`,`filter`,`refresh`,`run`,`upload`],template:`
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
    `},Icon:Z,ItemActions:Mn},props:{node:{type:Object,required:!0},depth:{type:Number,required:!0},isLast:{type:Boolean,default:!1},container:{type:Object,required:!0},actionUrl:{type:String,default:null},folderActionUrl:{type:String,default:null},selectedAssets:{type:Array,default:()=>[]},selectedFolders:{type:Array,default:()=>[]},maxFiles:{type:Number,default:void 0},openIds:{type:Array,required:!0},loadedFolders:{type:Object,required:!0},dragging:{type:Object,default:null},columns:{type:Array,default:()=>[]},visibleColumns:{type:Array,default:()=>[]},currentPath:{type:String,default:``},assetPicker:{type:Boolean,default:!1},canUpload:{type:Boolean,default:!1},dropTargetPath:{type:String,default:null},foldersWithCreatedChildren:{type:Array,default:()=>[]},index:{type:Number,default:null}},emits:[`toggle`,`select-folder`,`filter-folder`,`refresh-folder`,`upload-folder`,`create-folder-in-folder`,`toggle-folder-selection`,`edit`,`toggle-asset`,`action-started`,`action-completed`,`drag-start`,`drag-over`,`drag-end`,`drop-on-folder`,`drop-clear`],data(){return{pendingActionHandle:null}},computed:{isFolder(){return this.node.type===`folder`},isAsset(){return this.node.type===`asset`},folderState(){return this.isFolder?this.loadedFolders[this.node.path]:null},childFolders(){return this.folderState?.folders||[]},childAssets(){return this.folderState?.assets||[]},hasChildren(){return this.isFolder&&(this.node.has_children||this.childFolders.length>0||this.childAssets.length>0||this.foldersWithCreatedChildren.includes(this.node.path))},canUploadToFolder(){return this.canUpload&&this.node.can_upload!==!1},isOpen(){return this.openIds.includes(this.node.id)},isLoading(){return!!this.folderState?.loading},isFiltered(){return this.isFolder&&this.normalizePath(this.currentPath)===this.normalizePath(this.node.path)},isSelected(){return this.isAsset&&this.selectedAssets.includes(this.node.id)},isFolderSelected(){return this.isFolder&&this.selectedFolders.includes(this.node.path)},isNodeSelected(){return this.isSelected||this.isFolderSelected},isDropTarget(){return this.isFolder&&this.dropTargetPath===this.node.path},canDrag(){return this.isFolder?this.node.actions?.some(e=>e.handle===`move_asset_folder`):this.node.actions?.some(e=>e.handle===`move_asset`)},rowClasses(){return{"statamic-cp-tree__item--open":this.isOpen,"statamic-cp-tree__item--leaf":!this.hasChildren,"statamic-cp-tree__item--last":this.isLast,"statamic-cp-asset-browser-tree__item--asset":this.isAsset,"statamic-cp-asset-browser-tree__item--folder":this.isFolder,"statamic-cp-asset-browser-tree__item--selected":this.isNodeSelected,"statamic-cp-asset-browser-tree__item--dragging":this.isBeingDragged(),"statamic-cp-tree__item--drop-inside":this.isDropTarget}}},methods:{toggle(){this.isFolder&&this.$emit(`toggle`,this.node.path)},runAction(e){this.pendingActionHandle=e.handle,e.run()},itemActionCompleted(e,t){this.$emit(`action-completed`,{action:this.pendingActionHandle,data:t,parentPath:this.isFolder?this.parentFolder(this.node.path):this.assetFolder(this.node.id),path:this.isFolder?this.node.path:this.node.id,successful:e,type:this.node.type}),this.pendingActionHandle=null},filterFolder(){this.isFolder&&this.$emit(`filter-folder`,this.isFiltered?``:this.node.path)},edit(){this.isAsset&&this.$emit(`edit`,this.node.id)},assetClicked(e){if(this.assetPicker){e.preventDefault(),e.stopPropagation(),this.toggleAsset(e);return}if(this.isMultiSelectEvent(e)){e.preventDefault(),e.stopPropagation(),this.toggleAsset(e);return}this.edit()},folderClicked(e){if(this.isMultiSelectEvent(e)){e.preventDefault(),e.stopPropagation(),this.$emit(`toggle-folder-selection`,this.node.path);return}this.$emit(`select-folder`,this.node.path)},toggleAsset(e){this.isAsset&&this.$emit(`toggle-asset`,{id:this.node.id,asset:this.node,index:this.index,event:e})},isMultiSelectEvent(e){return!!(e?.ctrlKey||e?.metaKey)},isBeingDragged(){return this.dragging?.items?.length?this.dragging.items.some(e=>e.type===this.node.type&&(this.isAsset?e.id===this.node.id:e.path===this.node.path)):!1},dragStart(e){if(!this.canDrag){e.preventDefault();return}e.dataTransfer.effectAllowed=`move`,e.dataTransfer.setData(`text/plain`,this.node.id);let t=this.dragItems();e.dataTransfer.setData(`application/json`,JSON.stringify(t)),this.$emit(`drag-start`,{items:t,assetAction:this.node.actions?.find(e=>e.handle===`move_asset`)||null,folderAction:this.node.actions?.find(e=>e.handle===`move_asset_folder`)||null})},dragItems(){if(this.isAsset){let e=this.selectedAssets.includes(this.node.id)?this.selectedAssets:[this.node.id];return[...new Set(e)].map(e=>({type:`asset`,id:e}))}let e=this.selectedFolders.includes(this.node.path)?this.selectedFolders:[this.node.path];return[...new Set(e)].map(e=>({type:`folder`,id:`folder:${e}`,path:e}))},dragOver(e){this.canDropOnFolder()&&(e.dataTransfer.dropEffect=`move`,this.$emit(`drag-over`,this.node.path))},drop(e){this.canDropOnFolder()&&this.$emit(`drop-on-folder`,this.node)},canDropOnFolder(){return!this.isFolder||!this.dragging?.items?.length||this.node.can_manage===!1?!1:this.dragging.items.every(e=>e.type===`asset`?this.assetFolder(e.id)!==this.node.path:e.path!==this.node.path&&!this.pathIsWithin(this.node.path,e.path))},assetFolder(e){let t=String(e||``).split(`::`).slice(1).join(`::`).split(`/`);return t.pop(),this.normalizePath(t.join(`/`))},pathIsWithin(e,t){let n=this.normalizePath(e),r=this.normalizePath(t);return r!==``&&n.startsWith(`${r}/`)},parentFolder(e){let t=this.normalizePath(e).split(`/`).filter(Boolean);return t.pop(),t.join(`/`)},normalizePath(e){return String(e||``).replace(/^\/+|\/+$/g,``)}},template:`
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
    `},Button:U,Field:Or,Input:Q,Modal:Qr,ModalClose:$r,TreeBulkActionsFloatingToolbar:{name:`TreeBulkActionsFloatingToolbar`,components:{Button:U,ButtonGroup:Yn,Icon:Z},props:{actions:{type:Array,default:()=>[]},visible:{type:Boolean,default:!1},selections:{type:Array,default:()=>[]},clearSelections:{type:Function,default:null}},data(){return{deselectShortcutKey:`Escape`,deselectShortcutLabel:`Esc`,deleteShortcutKey:`Delete`,shortcutKeyClasses:`ms-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded bg-gray-200/75 px-1 font-semibold uppercase text-[0.625rem] text-gray-600 dark:bg-gray-800 dark:text-gray-400`}},computed:{hasSelections(){return(this.selections?.length??0)>0},actionsWithShortcuts(){let e=new Set;return(this.actions||[]).map(t=>{if(this.isDeleteAction(t))return{...t,shortcutKey:null,shortcutLabel:null};let n=this.findShortcutKey(t,e);return n&&n.length===1&&e.add(n),{...t,shortcutKey:n,shortcutLabel:n}})}},mounted(){document.addEventListener(`keydown`,this.onKeydown,!0)},beforeUnmount(){document.removeEventListener(`keydown`,this.onKeydown,!0)},methods:{isDeleteAction(e){return e?.handle?.toLowerCase()===`delete`||e?.icon===`trash`},findShortcutKey(e,t){let n=(e.title||``).toLowerCase();for(let e of n)if(/[a-z]/.test(e)&&!t.has(e))return e;return null},hasOpenOverlay(){return!!document.querySelector(`[data-ui-modal-content], [data-ui-dropdown-menu], .stack-content, [role="dialog"]`)},isInsideFormControl(e){let t=e.target;return t?[`INPUT`,`TEXTAREA`,`SELECT`].includes(t.tagName)||t.isContentEditable:!1},onKeydown(e){if(!this.visible||!this.hasSelections||this.hasOpenOverlay()||this.isInsideFormControl(e))return;if(e.key===this.deselectShortcutKey){this.clearSelections?.(),e.preventDefault(),e.stopPropagation();return}if(e.key===this.deleteShortcutKey||e.key===`Backspace`){let t=this.actionsWithShortcuts.find(this.isDeleteAction);t?.run&&(t.run(),e.preventDefault());return}if(e.metaKey||e.ctrlKey||e.altKey)return;let t=e.key?.length===1?e.key.toLowerCase():null;if(!t)return;let n=this.actionsWithShortcuts.find(e=>e.shortcutKey===t);n?.run&&(n.run(),e.preventDefault())}},template:`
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
    `}},props:{assets:{type:Array,default:()=>[]},folders:{type:Array,default:()=>[]},container:{type:Object,required:!0},actionUrl:{type:String,default:null},actionContext:{type:Object,default:()=>({})},folderActionUrl:{type:String,default:null},selectedAssets:{type:Array,default:()=>[]},maxFiles:{type:Number,default:void 0},path:{type:String,default:`/`},folder:{type:Object,default:()=>({})},columns:{type:Array,default:()=>[]},visibleColumns:{type:Array,default:()=>[]},isSearching:{type:Boolean,default:!1},creatingFolder:{type:Boolean,default:!1},creatingFolderError:{type:Boolean,default:!1},canUpload:{type:Boolean,default:!1},restrictFolderNavigation:{type:Boolean,default:!1},assetPicker:{type:Boolean,default:!1},preloadedFolders:{type:Object,default:null}},emits:[`action-completed`,`action-started`,`asset-data-selected`,`edit`,`edit-asset`,`select-folder`,`create-folder`,`create-folder-in-folder`,`upload-folder`,`cancel-creating-folder`,`prevent-dragging`,`refresh-listing`,`update:creatingFolderError`,`selections-updated`],data(){return{hydrating:!0,openIds:[],loadedFolders:{},dragging:null,dropTargetPath:null,createFolderModalOpen:!1,createFolderModalPath:``,createFolderModalError:null,createFolderName:``,createFolderSaving:!1,createdFoldersByParent:{},foldersWithCreatedChildren:[],selectedFolders:[],bulkSelections:[],bulkActionBusy:!1,pendingBulkActionHandle:null,pendingBulkActionSelections:[]}},computed:{rootFolderNodes(){return this.isSearching?[]:this.mergeCreatedFolders(this.normalizedPath,this.folders).map(e=>this.folderNode(e))},storageKey(){return`${$}.${this.container.id}`},normalizedPath(){return this.normalizePath(this.path)},isRootDropTarget(){return this.dropTargetPath===``},createFolderSubmitDisabled(){return this.createFolderSaving||this.createFolderName.trim()===``}},watch:{path(){this.hydrating=!0,this.loadedFolders={},this.dragging=null,this.dropTargetPath=null,this.selectedFolders=this.selectedFolders.filter(e=>this.pathIsWithin(e,this.path)||this.pathIsWithin(this.path,e)),this.openIds=this.requiredOpenIds(this.openIds),!this.shouldWaitForPreloadedFolders()&&this.$nextTick(()=>this.hydrateOpenFolders())},folders(){this.shouldWaitForPreloadedFolders()||this.$nextTick(()=>this.hydrateOpenFolders())},assets(){this.emitSelectedAssetDataFromState()},selectedAssets:{deep:!0,immediate:!0,handler(e){this.bulkSelections.splice(0,this.bulkSelections.length,...e||[]),this.openIds=this.requiredOpenIds(this.openIds),this.emitSelectedAssetDataFromState(),this.hydrating||this.$nextTick(()=>this.hydrateOpenFolders())}},preloadedFolders:{deep:!0,immediate:!0,handler(e){e!==null&&(this.applyPreloadedFolders(e),this.$nextTick(()=>this.hydrateOpenFolders()))}},openIds:{deep:!0,handler(){this.persistOpenIds()}},dragging(e){this.$emit(`prevent-dragging`,!!e)}},mounted(){let e=this.assetPicker?[]:this.restoreOpenIds();this.openIds=this.requiredOpenIds(e),!this.shouldWaitForPreloadedFolders()&&this.$nextTick(()=>this.hydrateOpenFolders())},methods:{folderNode(e){return{...e,id:`folder:${e.path}`,type:`folder`}},assetNode(e){return{...e,type:`asset`}},applyPreloadedFolders(e={}){let t=Object.entries(e||{}).reduce((e,[t,n])=>({...e,[this.normalizePath(t)]:{loading:!1,folders:(n.folders||[]).map(e=>this.folderNode(e)),assets:(n.assets||[]).map(e=>this.assetNode(e))}}),{});if(!Object.keys(t).length)return;let n={...this.loadedFolders};Object.entries(t).forEach(([e,t])=>{(!n[e]||n[e]?.loading||n[e]?.error)&&(n[e]=t)}),this.loadedFolders=n,this.emitSelectedAssetDataFromState()},shouldWaitForPreloadedFolders(){return this.assetPicker&&(this.selectedAssets?.length||0)>0&&this.preloadedFolders===null},mergeCreatedFolders(e,t=[]){let n=new Map;return[...t,...this.createdFoldersByParent[this.normalizePath(e)]||[]].forEach(e=>{n.set(e.path,e)}),[...n.values()].sort((e,t)=>String(e.title||e.basename||``).localeCompare(String(t.title||t.basename||``)))},isRootFolderLast(e){return e===this.rootFolderNodes.length-1&&!this.creatingFolder&&!this.assets.length},async toggleFolder(e){let t=`folder:${e}`;if(this.openIds.includes(t)){this.openIds=this.openIds.filter(e=>e!==t);return}this.openIds=[...this.openIds,t],(!this.loadedFolders[e]||this.loadedFolders[e]?.error)&&await this.loadFolder(e)},async loadFolder(e,t={}){if(this.loadedFolders[e]?.loading)return!1;this.loadedFolders={...this.loadedFolders,[e]:{loading:!0,folders:[],assets:[]}};try{let n=this.encodePath(e),r=cp_url(`api/asset-browser-tree/${this.container.id}/${n}`).replace(/\/$/,``),i=await this.$axios.get(r,{params:{assetPicker:this.assetPicker?1:void 0,refresh:t.force?1:void 0}}),a={loading:!1,folders:(i.data.meta.folder.folders||[]).map(e=>this.folderNode(e)),assets:(i.data.data||[]).map(e=>this.assetNode(e))};return this.loadedFolders={...this.loadedFolders,[e]:a},this.emitSelectedAssetDataFromState(),!0}catch(n){return t.silentForbidden&&n?.response?.status===403?(this.loadedFolders={...this.loadedFolders,[e]:{loading:!1,folders:[],assets:[],forbidden:!0}},!1):(console.error(`Asset tree folder load failed`,{path:e,status:n?.response?.status,url:n?.config?.url,data:n?.response?.data}),this.loadedFolders={...this.loadedFolders,[e]:{loading:!1,folders:[],assets:[],error:!0}},this.$toast.error(__(`Something went wrong`)),!1)}},async loadFoldersInBulk(e){this.loadedFolders={...this.loadedFolders,...Object.fromEntries(e.map(e=>[e,{loading:!0,folders:[],assets:[]}]))};try{let t=cp_url(`api/asset-browser-tree/${this.container.id}`).replace(/\/$/,``),n=(await this.$axios.get(t,{params:{openPaths:e,assetPicker:this.assetPicker?1:void 0}})).data?.folders;if(!n||!Object.keys(n).length)return this.vergesseFolder(e),!1;this.applyPreloadedFolders(n);let r=e.filter(e=>this.loadedFolders[e]?.loading);return r.length&&(this.vergesseFolder(r),await Promise.all(r.map(e=>this.loadFolder(e,{silentForbidden:!this.assetPicker})))),!0}catch{return this.vergesseFolder(e),!1}},vergesseFolder(e){let t={...this.loadedFolders};e.forEach(e=>{t[e]?.loading&&delete t[e]}),this.loadedFolders=t},async hydrateOpenFolders(){if(this.isSearching){this.hydrating=!1;return}try{this.applyPreloadedFolders(this.preloadedFolders);let e=this.openIds.filter(e=>e.startsWith(`folder:`)).map(e=>e.replace(/^folder:/,``)).filter(e=>this.isHydratableOpenPath(e)).sort((e,t)=>e.split(`/`).length-t.split(`/`).length).filter(e=>!this.loadedFolders[e]||this.loadedFolders[e]?.error);if(e.length>1&&await this.loadFoldersInBulk(e))return;await Promise.all(e.map(e=>this.loadFolder(e,{silentForbidden:!this.assetPicker})))}finally{this.hydrating=!1}},requiredOpenIds(e=[]){return[...new Set([...e,...this.selectedAssetOpenIds()])]},selectedAssetOpenIds(){return this.selectedAssets.flatMap(e=>this.folderOpenIdsForPath(this.assetFolder(e))).filter(e=>e!==`folder:`)},folderOpenIdsForPath(e){let t=this.normalizePath(e).split(`/`).filter(Boolean),n=[];for(let e=0;e<t.length;e++){let r=t.slice(0,e+1).join(`/`);r!==this.normalizedPath&&n.push(`folder:${r}`)}return n},isHydratableOpenPath(e){let t=this.normalizePath(e);return t===``?!1:this.normalizedPath===``||t===this.normalizedPath||this.pathIsWithin(t,this.normalizedPath)},editAsset(e){this.$emit(`edit`,e)},openCreateFolderModal(e){this.createFolderModalPath=this.normalizePath(e),this.createFolderName=``,this.createFolderModalError=null,this.createFolderModalOpen=!0},closeCreateFolderModal(){this.createFolderModalOpen=!1,this.createFolderModalPath=``,this.createFolderName=``,this.createFolderModalError=null,this.createFolderSaving=!1},submitCreateFolderModal(){if(this.createFolderSaving)return;let e=this.createFolderName.trim();if(e===``){this.createFolderModalError=__(`This field is required.`);return}this.createFolderSaving=!0,this.createFolderModalError=null;let t=this.createFolderModalPath;this.$axios.post(cp_url(`asset-containers/${this.container.id}/folders`),{path:t,directory:e}).then(async e=>{this.$toast.success(__(`Folder created`)),this.closeCreateFolderModal(),await this.revealCreatedFolder(t,e.data)}).catch(e=>{if(e.response&&e.response.status===422){let{message:t,errors:n}=e.response.data;this.createFolderModalError=n.directory?n.directory[0]:t}else this.createFolderModalError=__(`Something went wrong`)}).finally(()=>{this.createFolderSaving=!1})},async revealCreatedFolder(e,t){if(this.clearFolderCache(),this.rememberCreatedFolder(e,t),e!==``){let n=`folder:${e}`;this.openIds.includes(n)||(this.openIds=[...this.openIds,n]),this.foldersWithCreatedChildren.includes(e)||(this.foldersWithCreatedChildren=[...this.foldersWithCreatedChildren,e]),this.forgetLoadedFolder(e),await this.loadFolder(e),this.insertCreatedFolder(e,t)}this.normalizePath(e)===this.normalizedPath&&this.$emit(`action-completed`)},insertCreatedFolder(e,t){if(!t?.path)return;let n=this.loadedFolders[e]||{loading:!1,folders:[],assets:[]},r=this.findFolderNode(e),i={has_children:!1,can_create:r?.can_create??!0,can_manage:r?.can_manage??!0,can_upload:r?.can_upload??!0,...t},a=this.mergeCreatedFolders(e,[...n.folders||[],i]).map(e=>this.folderNode(e));this.loadedFolders={...this.loadedFolders,[e]:{...n,loading:!1,folders:a}}},rememberCreatedFolder(e,t){if(!t?.path)return;let n=this.normalizePath(e),r=this.findFolderNode(n),i={has_children:!1,can_create:r?.can_create??!0,can_manage:r?.can_manage??!0,can_upload:r?.can_upload??!0,...t};this.createdFoldersByParent={...this.createdFoldersByParent,[n]:this.mergeCreatedFolders(n,[...this.createdFoldersByParent[n]||[],i])}},findFolderNode(e){let t=this.normalizePath(e);if(t===this.normalizedPath)return this.folder;let n=e=>{for(let r of e||[]){if(this.normalizePath(r.path)===t)return r;let e=n(this.loadedFolders[r.path]?.folders);if(e)return e}return null};return n(this.rootFolderNodes)},toggleAssetSelection({id:e,asset:t,event:n}){let r=[...this.selectedAssets],i=r.indexOf(e);this.maxFiles===1?r=[e]:i===-1?(!this.maxFiles||r.length<this.maxFiles)&&r.push(e):r.splice(i,1),t&&this.$emit(`asset-data-selected`,t),this.$emit(`selections-updated`,r)},emitSelectedAssetDataFromState(){let e=new Set(this.selectedAssets||[]);e.size&&[...(this.assets||[]).map(e=>this.assetNode(e)),...Object.values(this.loadedFolders||{}).flatMap(e=>e.assets||[])].forEach(t=>{e.has(t.id)&&this.$emit(`asset-data-selected`,t)})},clearAssetSelections(){this.$emit(`selections-updated`,[])},trackBulkActions(e){return(e||[]).map(e=>({...e,run:()=>this.runBulkAction(e)}))},runBulkAction(e){this.pendingBulkActionHandle=e.handle,this.pendingBulkActionSelections=[...this.selectedAssets],e.run()},bulkActionStarted(){this.bulkActionBusy=!0},async bulkActionCompleted(e=null,t={}){if(this.bulkActionBusy=!1,!e){this.$toast.error(t.message||__(`Action failed`));return}t.message!==!1&&this.$toast.success(t.message||__(`Action completed`));let n=this.pendingBulkActionSelections.map(e=>this.assetFolder(e));this.actionOnlyDownloads(this.pendingBulkActionHandle)||await this.refreshFolderPaths([...new Set([...n,this.normalizedPath])]),this.pendingBulkActionHandle=null,this.pendingBulkActionSelections=[],this.clearAssetSelections()},toggleFolderSelection(e){if(this.selectedFolders.includes(e)){this.selectedFolders=this.selectedFolders.filter(t=>t!==e);return}this.selectedFolders=[...this.selectedFolders,e]},dragStart(e){this.dragging=e,this.dropTargetPath=null},dragOver(e){this.dropTargetPath=e},dragEnd(){this.dragging=null,this.dropTargetPath=null},clearDropTarget(){this.dropTargetPath=null},dragOverRoot(e){this.canDropOnRoot()&&(e.dataTransfer.dropEffect=`move`,this.dropTargetPath=``)},dropOnRoot(){this.canDropOnRoot()&&this.dropOnFolder({path:`/`})},dropOnFolder(e){if(!this.dragging?.items?.length)return;let t=this.moveRefreshPaths(e),n=[this.moveAssetsRequest(e),this.moveFoldersRequest(e)].filter(Boolean);if(!n.length){this.dragEnd();return}Promise.all(n).then(()=>this.refreshFolderPaths(t)).catch(()=>this.$toast.error(__(`Something went wrong`))).finally(()=>this.dragEnd())},moveRefreshPaths(e){let t=this.normalizedDropTargetPath(e),n=this.dragging.items.map(e=>e.type===`asset`?this.assetFolder(e.id):this.parentFolder(e.path));return[...new Set([...n,t])]},moveAssetsRequest(e){let t=this.dragging?.assetAction,n=this.normalizedDropTargetPath(e);if(!t||!this.actionUrl)return null;let r=this.dragging.items.filter(e=>e.type===`asset`).map(e=>e.id).filter(e=>this.assetFolder(e)!==n);return r.length?this.$axios.post(this.actionUrl,{action:t.handle,context:t.context,selections:r,values:{folder:this.actionFolderPath(e)}}):null},moveFoldersRequest(e){let t=this.dragging?.folderAction,n=this.normalizedDropTargetPath(e);if(!t||!this.folderActionUrl)return null;let r=this.dragging.items.filter(e=>e.type===`folder`).map(e=>e.path).filter(e=>this.parentFolder(e)!==n).filter(e=>e!==n&&!this.pathIsWithin(n,e));return r.length?this.$axios.post(this.folderActionUrl,{action:t.handle,context:t.context,selections:r,values:{folder:this.actionFolderPath(e)}}):null},canDropOnRoot(){return!this.dragging?.items?.length||this.folder?.can_manage===!1?!1:this.dragging.items.some(e=>e.type===`asset`?this.assetFolder(e.id)!==``:this.parentFolder(e.path)!==``)},assetFolder(e){let t=String(e||``).split(`::`).slice(1).join(`::`).split(`/`);return t.pop(),this.normalizePath(t.join(`/`))},normalizedDropTargetPath(e){return this.normalizePath(e?.path)},actionFolderPath(e){return this.normalizedDropTargetPath(e)===``?`/`:e.path},parentFolder(e){let t=this.normalizePath(e).split(`/`).filter(Boolean);return t.pop(),t.join(`/`)},pathIsWithin(e,t){let n=this.normalizePath(e),r=this.normalizePath(t);return r!==``&&n.startsWith(`${r}/`)},async refreshFolderPaths(e){for(let t of e)await this.refreshFolderPath(t)},async refreshFolderPath(e,t={}){let n=this.normalizePath(e),r=t.force??!1,i=t.open??!1,a=t.refreshListing??!0,o=t.notify??!1;if(this.clearFolderCache(),a&&n===this.normalizedPath&&this.$emit(r?`refresh-listing`:`action-completed`),n===``){o&&this.$toast.success(`Aktualisiert`);return}if(i&&!this.openIds.includes(`folder:${n}`)&&(this.openIds=[...this.openIds,`folder:${n}`]),!r&&!this.openIds.includes(`folder:${n}`)&&!this.loadedFolders[n])return;this.forgetLoadedFolder(n);let s=await this.loadFolder(n,{force:r});o&&s&&this.$toast.success(`Aktualisiert`)},actionCompleted(e={}){if(e.successful!==!1&&(this.selectedFolders=[],!this.actionOnlyDownloads(e.action))){if(e.type===`folder`&&this.actionRemovesNode(e.action)){let t=this.normalizePath(e.path);this.removeRememberedFolder(e.path),this.openIds=this.openIds.filter(e=>{let n=e.replace(/^folder:/,``);return n!==t&&!n.startsWith(`${t}/`)})}this.refreshFolderPath(e.parentPath??this.normalizedPath)}},actionOnlyDownloads(e){return String(e||``).includes(`download`)},actionRemovesNode(e){return String(e||``).includes(`delete`)},restoreOpenIds(){try{let e=window.localStorage.getItem(this.storageKey);if(e!==null)return this.clearLegacyOpenIds(),JSON.parse(e);let t=this.legacyStorageKeys().flatMap(e=>JSON.parse(window.localStorage.getItem(e)||`[]`));return this.clearLegacyOpenIds(),[...new Set(t)]}catch{return[]}},persistOpenIds(){window.localStorage.setItem(this.storageKey,JSON.stringify(this.openIds)),this.clearLegacyOpenIds()},forgetLoadedFolder(e){let t={...this.loadedFolders};delete t[e],this.loadedFolders=t},removeRememberedFolder(e){let t=this.normalizePath(e),n=this.parentFolder(t);this.createdFoldersByParent[n]&&(this.createdFoldersByParent={...this.createdFoldersByParent,[n]:this.createdFoldersByParent[n].filter(e=>this.normalizePath(e.path)!==t)})},legacyStorageKeys(){return[`${$}.picker.${this.container.id}`,`${$}.browser.${this.container.id}`]},clearLegacyOpenIds(){this.legacyStorageKeys().forEach(e=>window.localStorage.removeItem(e))},encodePath(e){return String(e||``).split(`/`).filter(e=>e.length).map(e=>encodeURIComponent(e)).join(`/`)},normalizePath(e){return String(e||``).replace(/^\/+|\/+$/g,``)},clearFolderCache(){let e=[`${this.storageKey}.folder.`,`${this.storageKey}.browser.folder.`,`${this.storageKey}.picker.folder.`,...this.legacyStorageKeys().map(e=>`${e}.folder.`)];Object.keys(window.sessionStorage).filter(t=>e.some(e=>t.startsWith(e))).forEach(e=>window.sessionStorage.removeItem(e))}}},ya={class:`statamic-cp-tree statamic-cp-asset-browser-tree`},ba={key:0,class:`statamic-cp-tree__state`},xa={key:1,class:`statamic-cp-tree__state`},Sa={class:`flex items-center justify-end gap-3 pt-3 pb-1`};function Ca(e,t,n,r,i,a){let o=L(`Icon`),c=L(`AssetTreeNode`),l=L(`AssetTreeCreateFolderNode`),u=L(`TreeBulkActionsFloatingToolbar`),d=L(`BulkActions`),f=L(`Input`),p=L(`Field`),m=L(`Button`),h=L(`ModalClose`),g=L(`Modal`);return P(),C(`div`,ya,[i.hydrating&&!a.rootFolderNodes.length?(P(),C(`div`,ba,[E(o,{name:`loading`,class:`statamic-cp-asset-browser-tree__loading-icon`,"aria-hidden":`true`}),t[18]||=T(` Lädt... `,-1)])):n.isSearching&&!n.assets.length?(P(),C(`div`,xa,`Keine Treffer.`)):(P(),C(`ul`,{key:2,class:Qe([`statamic-cp-tree__list statamic-cp-asset-browser-tree__list`,{"statamic-cp-asset-browser-tree__list--drop-root":a.isRootDropTarget}]),role:`tree`,onDragover:t[11]||=V((...e)=>a.dragOverRoot&&a.dragOverRoot(...e),[`prevent`]),onDrop:t[12]||=V((...e)=>a.dropOnRoot&&a.dropOnRoot(...e),[`prevent`]),onDragleave:t[13]||=V((...e)=>a.clearDropTarget&&a.clearDropTarget(...e),[`self`])},[(P(!0),C(s,null,I(a.rootFolderNodes,(r,o)=>(P(),x(c,{key:r.id,node:r,depth:1,"is-last":a.isRootFolderLast(o),container:n.container,"action-url":n.actionUrl,"folder-action-url":n.folderActionUrl,"selected-assets":n.selectedAssets,"selected-folders":i.selectedFolders,"max-files":n.maxFiles,"open-ids":i.openIds,"loaded-folders":i.loadedFolders,dragging:i.dragging,columns:n.columns,"visible-columns":n.visibleColumns,"current-path":a.normalizedPath,"asset-picker":n.assetPicker,"can-upload":n.canUpload,"drop-target-path":i.dropTargetPath,"folders-with-created-children":i.foldersWithCreatedChildren,onToggle:a.toggleFolder,onSelectFolder:t[0]||=t=>e.$emit(`select-folder`,t),onFilterFolder:t[1]||=t=>e.$emit(`select-folder`,t),onRefreshFolder:t[2]||=e=>a.refreshFolderPath(e,{force:!0,open:!0,notify:!0}),onUploadFolder:t[3]||=t=>e.$emit(`upload-folder`,t),onCreateFolderInFolder:a.openCreateFolderModal,onToggleFolderSelection:a.toggleFolderSelection,onEdit:a.editAsset,onToggleAsset:a.toggleAssetSelection,onActionCompleted:a.actionCompleted,onDragStart:a.dragStart,onDragOver:a.dragOver,onDragEnd:a.dragEnd,onDropOnFolder:a.dropOnFolder,onDropClear:a.clearDropTarget},null,8,`node.is-last.container.action-url.folder-action-url.selected-assets.selected-folders.max-files.open-ids.loaded-folders.dragging.columns.visible-columns.current-path.asset-picker.can-upload.drop-target-path.folders-with-created-children.onToggle.onCreateFolderInFolder.onToggleFolderSelection.onEdit.onToggleAsset.onActionCompleted.onDragStart.onDragOver.onDragEnd.onDropOnFolder.onDropClear`.split(`.`)))),128)),n.creatingFolder?(P(),x(l,{key:0,error:n.creatingFolderError,onCreate:t[4]||=t=>e.$emit(`create-folder`,t),onCancel:t[5]||=t=>e.$emit(`cancel-creating-folder`),onUpdateError:t[6]||=t=>e.$emit(`update:creatingFolderError`,t)},null,8,[`error`])):S(``,!0),(P(!0),C(s,null,I(n.assets,(r,o)=>(P(),x(c,{key:r.id,node:a.assetNode(r),depth:1,"is-last":o===n.assets.length-1,container:n.container,"action-url":n.actionUrl,"folder-action-url":n.folderActionUrl,"selected-assets":n.selectedAssets,"selected-folders":i.selectedFolders,"max-files":n.maxFiles,"open-ids":i.openIds,"loaded-folders":i.loadedFolders,dragging:i.dragging,columns:n.columns,"visible-columns":n.visibleColumns,"current-path":a.normalizedPath,"asset-picker":n.assetPicker,"can-upload":n.canUpload,"drop-target-path":i.dropTargetPath,"folders-with-created-children":i.foldersWithCreatedChildren,index:o,onToggle:a.toggleFolder,onSelectFolder:t[7]||=t=>e.$emit(`select-folder`,t),onFilterFolder:t[8]||=t=>e.$emit(`select-folder`,t),onRefreshFolder:t[9]||=e=>a.refreshFolderPath(e,{force:!0,open:!0,notify:!0}),onUploadFolder:t[10]||=t=>e.$emit(`upload-folder`,t),onCreateFolderInFolder:a.openCreateFolderModal,onToggleFolderSelection:a.toggleFolderSelection,onEdit:a.editAsset,onToggleAsset:a.toggleAssetSelection,onActionCompleted:a.actionCompleted,onDragStart:a.dragStart,onDragOver:a.dragOver,onDragEnd:a.dragEnd,onDropOnFolder:a.dropOnFolder,onDropClear:a.clearDropTarget},null,8,`node.is-last.container.action-url.folder-action-url.selected-assets.selected-folders.max-files.open-ids.loaded-folders.dragging.columns.visible-columns.current-path.asset-picker.can-upload.drop-target-path.folders-with-created-children.index.onToggle.onCreateFolderInFolder.onToggleFolderSelection.onEdit.onToggleAsset.onActionCompleted.onDragStart.onDragOver.onDragEnd.onDropOnFolder.onDropClear`.split(`.`)))),128))],34)),n.actionUrl?(P(),x(d,{key:3,url:n.actionUrl,selections:i.bulkSelections,context:n.actionContext,onStarted:a.bulkActionStarted,onCompleted:a.bulkActionCompleted},{default:B(({actions:e})=>[E(u,{actions:a.trackBulkActions(e),visible:n.selectedAssets.length>0,selections:n.selectedAssets,"clear-selections":a.clearAssetSelections},null,8,[`actions`,`visible`,`selections`,`clear-selections`])]),_:1},8,[`url`,`selections`,`context`,`onStarted`,`onCompleted`])):S(``,!0),E(g,{title:e.__(`Create Folder`),open:i.createFolderModalOpen,"onUpdate:open":t[17]||=e=>i.createFolderModalOpen=e,blur:``},{footer:B(()=>[w(`div`,Sa,[E(h,null,{default:B(()=>[E(m,{variant:`ghost`,text:e.__(`Cancel`),disabled:i.createFolderSaving},null,8,[`text`,`disabled`])]),_:1}),E(m,{variant:`primary`,text:e.__(`Create`),disabled:a.createFolderSubmitDisabled,onClick:a.submitCreateFolderModal},null,8,[`text`,`disabled`,`onClick`])])]),default:B(()=>[w(`form`,{onSubmit:t[16]||=V((...e)=>a.submitCreateFolderModal&&a.submitCreateFolderModal(...e),[`prevent`])},[E(p,{label:e.__(`Folder name`),error:i.createFolderModalError},{default:B(()=>[E(f,{modelValue:i.createFolderName,"onUpdate:modelValue":[t[14]||=e=>i.createFolderName=e,t[15]||=e=>i.createFolderModalError=null],focus:``,disabled:i.createFolderSaving},null,8,[`modelValue`,`disabled`])]),_:1},8,[`label`,`error`])],32)]),_:1},8,[`title`,`open`])])}var wa=_a(va,[[`render`,Ca]]);function Ta(){Statamic.configuring(()=>{let e=Statamic.$app.component(`asset-browser`);!e||e.__statamicCpAssetTreeMode||(Statamic.$app.component(`asset-browser`,{name:`AssetBrowserWithTreeMode`,extends:e,components:{...e.components||{},AssetTree:wa},__statamicCpAssetTreeMode:!0,template:`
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
            `,computed:{requestUrl(){if(this.mode===`tree`){let e=this.isSearching&&!this.restrictFolderNavigation?``:this.path||``;return cp_url(`api/asset-browser-tree/${this.container.id}/${this.encodeTreePath(e)}`).replace(/\/$/,``)}return this.isSearching?cp_url(`assets/browse/search/${this.container.id}/${this.restrictFolderNavigation?this.path:``}`).replace(/\/$/,``):cp_url(`assets/browse/folders/${this.container.id}/${this.path||``}`).replace(/\/$/,``)},additionalParameters(){return this.mode===`tree`?{assetPicker:this.assetPicker?1:void 0,refresh:this.assetTreeRefreshKey?1:void 0,_:this.assetTreeRefreshKey||void 0,selectedAssets:this.assetPicker?this.selectedAssets:void 0,queryScopes:this.queryScopes,page:void 0,perPage:void 0}:{assetPicker:this.assetPicker?1:void 0,queryScopes:this.queryScopes}}},props:{assetPicker:{type:Boolean,default:!1}},data(){return{uploadTargetPath:null,cpTreeMeta:null,assetTreeRefreshKey:null}},mounted(){this.getPreference(`mode`)||(this.mode=`tree`)},methods:{encodeTreePath(e){return String(e||``).split(`/`).filter(e=>e.length).map(e=>encodeURIComponent(e)).join(`/`)},modeChanged(e){this.mode=e,this.$nextTick(()=>this.$refs.listing?.refresh())},listingRequestCompleted(t){this.cpTreeMeta=t?.response?.data?.meta||{},e.methods?.listingRequestCompleted&&e.methods.listingRequestCompleted.call(this,t)},normalizeTreePath(e){return String(e||``).replace(/^\/+|\/+$/g,``)},openFileBrowser(){this.uploadTargetPath=null,(this.uploader||this.$refs.internalUploader).browse()},uploadToFolder(e){this.uploadTargetPath=this.normalizeTreePath(e),this.$nextTick(()=>this.$refs.internalUploader?.browse())},refreshAssetTreeListing(){this.assetTreeRefreshKey=Date.now(),this.$nextTick(()=>this.$refs.listing?.refresh())},uploadCompleted(e,t=[]){let n=this.normalizeTreePath(this.uploadTargetPath??this.path),r=this.normalizeTreePath(this.path);this.autoselectUploads&&(this.sortColumn=`last_modified`,this.sortDirection=`desc`,this.maxFiles===1?this.selectedAssets.splice(0,this.selectedAssets.length,e.id):this.reachedSelectionLimit||this.selectedAssets.push(e.id),this.$emit(`selections-updated`,this.selectedAssets)),n===r&&this.loadAssets(),this.$refs.tree?.refreshFolderPath(n,{force:!0,open:!0,refreshListing:!1}),this.$toast.success(__(`:file uploaded`,{file:e.basename})),(!t.length||t.length<=1)&&(this.uploadTargetPath=null)}}}),Ea())})}function Ea(){let e=Statamic.$app.component(`assets-fieldtype`),t=Statamic.$app.component(`asset-browser`),n=e?.components?.Selector;if(!e||e.__statamicCpAssetTreeSelector||!n||!t)return;let r={name:`AssetSelectorWithTreeMode`,extends:n,components:{...n.components||{},AssetBrowser:t},__statamicCpAssetTreeSelector:!0,template:`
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
        `,data(){return{...n.data?.call(this)||{},selectedAssetDataById:{}}},methods:{...n.methods||{},assetDataSelected(e){e?.id&&(this.selectedAssetDataById={...this.selectedAssetDataById,[e.id]:this.fieldtypeAssetData(e)})},toggleAssetSelection(e){this.assetDataSelected(e),n.methods?.toggleAssetSelection&&n.methods.toggleAssetSelection.call(this,e)},select(){let e=this.browserSelections.map(e=>this.selectedAssetDataById[e]).filter(Boolean);this.$emit(`selected`,e.length===this.browserSelections.length?{selections:this.browserSelections,assets:e}:this.browserSelections),this.close()},fieldtypeAssetData(e){let t=String(e.extension||``).toLowerCase(),n=t===`svg`,r=e.isImage??[`avif`,`gif`,`jpg`,`jpeg`,`png`,`svg`,`webp`].includes(t);return{id:e.id,basename:e.basename,reference:e.reference||e.id,extension:t,size:e.size||``,isImage:r,url:e.url,downloadUrl:e.downloadUrl||e.url,isSvg:n,isMedia:e.isMedia??r,isEditable:e.isEditable??e.editable??!1,isViewable:e.isViewable??!0,thumbnail:e.thumbnail||null,values:e.values||{alt:null},meta:e.meta||{},can_be_transparent:e.can_be_transparent??[`avif`,`png`,`svg`,`webp`].includes(t)}}}};Statamic.$app.component(`assets-fieldtype`,{name:`AssetsFieldtypeWithTreeSelector`,extends:e,components:{...e.components||{},Selector:r},__statamicCpAssetTreeSelector:!0,methods:{...e.methods||{},assetsSelected(t){if(t?.assets?.length&&t.assets.length===t.selections?.length){this.loading=!1,this.assets=t.assets,this.lockDynamicFolder();return}e.methods.assetsSelected.call(this,t)}}})}Statamic.booting(()=>{Statamic.$components.register(`asset_node_access-fieldtype`,ga),Ta()});