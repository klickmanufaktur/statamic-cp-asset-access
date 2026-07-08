const xe=window.Vue,{BaseTransition:_t,BaseTransitionPropsValidators:Ft,Comment:yt,DeprecationTypes:bt,EffectScope:St,ErrorCodes:wt,ErrorTypeStrings:At,Fragment:R,KeepAlive:Ct,ReactiveEffect:xt,Static:kt,Suspense:Pt,Teleport:Tt,Text:It,TrackOpTypes:Dt,Transition:Ot,TransitionGroup:$t,TriggerOpTypes:Bt,VueElement:Mt,__esModule:Et,assertNumber:zt,callWithAsyncErrorHandling:Rt,callWithErrorHandling:Ut,camelize:Nt,capitalize:Lt,cloneVNode:Kt,compatUtils:Ht,compile:qt,computed:w,createApp:Wt,createBlock:k,createCommentVNode:W,createElementBlock:v,createElementVNode:_,createHydrationRenderer:jt,createPropsRestProxy:Vt,createRenderer:Gt,createSSRApp:Jt,createSlots:Qt,createStaticVNode:Xt,createTextVNode:te,createVNode:p,customRef:Yt,defineAsyncComponent:Zt,defineComponent:es,defineCustomElement:ts,defineEmits:ss,defineExpose:rs,defineModel:os,defineOptions:as,defineProps:is,defineSSRCustomElement:ns,defineSlots:ls,devtools:ds,effect:cs,effectScope:hs,getCurrentInstance:us,getCurrentScope:ps,getCurrentWatcher:ms,getTransitionRawChildren:fs,guardReactiveProps:gs,h:vs,handleError:_s,hasInjectionContext:Fs,hydrate:ys,hydrateOnIdle:bs,hydrateOnInteraction:Ss,hydrateOnMediaQuery:ws,hydrateOnVisible:As,initCustomFormatter:Cs,initDirectivesForSSR:xs,inject:ks,isMemoSame:Ps,isProxy:Ts,isReactive:Is,isReadonly:Ds,isRef:Os,isRuntimeOnly:$s,isShallow:Bs,isVNode:Ms,markRaw:Es,mergeDefaults:zs,mergeModels:Rs,mergeProps:Us,nextTick:Ns,nodeOps:Ls,normalizeClass:ke,normalizeProps:Ks,normalizeStyle:Hs,onActivated:qs,onBeforeMount:Ws,onBeforeUnmount:js,onBeforeUpdate:Vs,onDeactivated:Gs,onErrorCaptured:Js,onMounted:Qs,onRenderTracked:Xs,onRenderTriggered:Ys,onScopeDispose:Zs,onServerPrefetch:er,onUnmounted:tr,onUpdated:sr,onWatcherCleanup:rr,openBlock:h,patchProp:or,popScopeId:ar,provide:ir,proxyRefs:nr,pushScopeId:lr,queuePostFlushCb:dr,reactive:cr,readonly:hr,ref:E,registerRuntimeCompiler:ur,render:pr,renderList:U,renderSlot:mr,resolveComponent:S,resolveDirective:fr,resolveDynamicComponent:gr,resolveFilter:vr,resolveTransitionHooks:_r,setBlockTracking:Fr,setDevtoolsHook:yr,setTransitionHooks:br,shallowReactive:Sr,shallowReadonly:wr,shallowRef:Ar,ssrContextKey:Cr,ssrUtils:xr,stop:kr,toDisplayString:O,toHandlerKey:Pr,toHandlers:Tr,toRaw:Ir,toRef:Dr,toRefs:Or,toValue:$r,transformVNodeArgs:Br,triggerRef:Mr,unref:f,useAttrs:Er,useCssModule:zr,useCssVars:Rr,useHost:Ur,useId:Nr,useModel:Lr,useSSRContext:Kr,useShadowRoot:Hr,useSlots:qr,useTemplateRef:Wr,useTransitionState:jr,vModelCheckbox:Vr,vModelDynamic:Gr,vModelRadio:Jr,vModelSelect:Qr,vModelText:Xr,vShow:Yr,version:Zr,warn:eo,watch:Pe,watchEffect:to,watchPostEffect:so,watchSyncEffect:ro,withAsyncContext:oo,withCtx:y,withDefaults:ao,withDirectives:io,withKeys:no,withMemo:lo,withModifiers:z,withScopeId:co}=xe,{Fieldtype:H,IndexFieldtype:ho,FieldtypeMixin:uo,HasActionsMixin:po,HasInputOptionsMixin:mo,HasPreferencesMixin:fo,IndexFieldtypeMixin:go,InlineEditForm:vo,DateFormatter:_o,NumberFormatter:Fo,ItemActions:Te,RelatedItem:yo,RestoreRevision:bo,RevisionHistory:So,RevisionPreview:wo,SaveButtonOptions:Ao,SortableList:Co,requireElevatedSession:xo,requireElevatedSessionIf:ko,clone:Po,debounce:To,deepClone:Io,resetValuesFromResponse:Do}=__STATAMIC__.core,{Alert:Oo,AuthCard:$o,Avatar:Bo,Badge:Mo,Button:A,ButtonGroup:Ie,Calendar:Eo,Card:zo,CardList:Ro,CardListItem:Uo,CardPanel:No,CharacterCounter:Lo,Checkbox:se,CheckboxGroup:Ko,CodeEditor:Ho,Combobox:qo,CommandPaletteItem:Wo,ConfirmationModal:jo,Context:De,ContextFooter:Vo,ContextHeader:Go,ContextItem:re,ContextLabel:Jo,ContextMenu:oe,ContextSeparator:ae,CreateForm:Qo,DatePicker:Xo,DateRangePicker:Yo,Description:Zo,DocsCallout:ea,DragHandle:Oe,Dropdown:$e,DropdownItem:ie,DropdownLabel:ta,DropdownMenu:ne,DropdownSeparator:le,DropdownFooter:sa,DropdownHeader:ra,Editable:Be,ErrorMessage:oa,EmptyStateItem:aa,EmptyStateMenu:ia,Field:Me,Header:na,Heading:la,HoverCard:da,Icon:$,Input:de,InputGroup:ca,InputGroupAppend:ha,InputGroupPrepend:ua,Label:pa,Listing:ma,ListingCustomizeColumns:fa,ListingFilters:ga,ListingHeaderCell:va,ListingPagination:_a,ListingPresets:Fa,ListingPresetTrigger:ya,ListingRowActions:ba,ListingSearch:Sa,ListingTable:wa,ListingTableBody:Aa,ListingTableHead:Ca,ListingToggleAll:xa,LivePreview:ka,LivePreviewPopout:Pa,MiddleEllipsis:Ta,Modal:Ee,ModalClose:ze,ModalTitle:Ia,Pagination:Da,Panel:Re,PanelFooter:Oa,PanelHeader:$a,Popover:Ba,PublishComponents:Ma,PublishContainer:Ea,publishContextKey:za,injectPublishContext:Ra,PublishField:Ua,PublishFields:Na,PublishFieldsProvider:La,PublishForm:Ka,PublishLocalizations:Ha,PublishSections:qa,PublishTabs:Wa,Radio:ja,RadioGroup:Va,Select:Ga,Separator:Ja,Slider:Qa,Skeleton:Xa,SplitterGroup:Ya,SplitterPanel:Za,SplitterResizeHandle:ei,StatusIndicator:ti,Subheading:si,Switch:ri,TabContent:oi,Stack:Ue,StackClose:ai,StackHeader:ii,StackFooter:Ne,StackContent:Le,Table:ni,TableCell:li,TableColumn:di,TableColumns:ci,TableRow:hi,TableRows:ui,TabList:pi,TabProvider:mi,Tabs:fi,TabTrigger:gi,Text:vi,Textarea:_i,TimePicker:Fi,TimezoneHoverCard:yi,Timezones:bi,ToggleGroup:Si,ToggleItem:wi,Widget:Ai,registerIconSet:Ci,registerIconSetFromStrings:xi}=__STATAMIC__.ui,Ke={class:"asset-node-access-fieldtype__summary"},He={class:"asset-node-access-fieldtype__summary-header"},qe={class:"asset-node-access-fieldtype__summary-title"},We={class:"statamic-cp-tree asset-node-access-fieldtype asset-node-access-fieldtype__stack"},je={class:"asset-node-access-fieldtype__header asset-node-access-fieldtype__header--stack"},Ve={class:"asset-node-access-fieldtype__tools"},Ge={key:0,class:"statamic-cp-tree__state"},Je={key:1,class:"asset-node-access-fieldtype__scroll asset-node-access-fieldtype__scroll--stack"},Qe={class:"statamic-cp-tree__list asset-node-access-fieldtype__list asset-node-access-fieldtype__list--stack",role:"tree"},Xe={key:0,class:"asset-node-access-fieldtype__selected-list"},Ye={class:"asset-node-access-fieldtype__selected-main"},Ze={class:"asset-node-access-fieldtype__selected-title"},et={class:"asset-node-access-fieldtype__selected-path"},tt={key:1,class:"asset-node-access-fieldtype__empty"},ee="statamic.cp_asset_access.open_ids",st={__name:"AssetNodeAccess",props:H.props,emits:H.emits,setup(e,{expose:t,emit:s}){const o=s,r=e,{expose:i,isReadOnly:c,update:m}=H.use(o,r);t(i);const g=E(V(r.value)),b=E(Se(r.meta?.nodes||[])),I=E(""),D=E(!1),B=w(()=>G(I.value)),C=w(()=>B.value.length>0),P=w(()=>g.value.length),N=w(()=>X(M.value)),d=w(()=>C.value?String(N.value):null),T=w(()=>ye(r.meta?.nodes||[])),u=w(()=>g.value.map(a=>T.value.get(a)||be(a))),M=w(()=>{const a=r.meta?.nodes||[];return C.value?J(a):a}),ce=w(()=>{if(!C.value)return b.value;const a=[];return L(M.value,a),a});Pe(()=>r.value,a=>{g.value=V(a)});function he(a){if(c.value)return;const l=g.value.includes(a)?g.value.filter(n=>n!==a):[...g.value,a];g.value=l,m(l)}function j(a,l){if(c.value)return;const n=l?[...new Set([...g.value,a])]:g.value.filter(F=>F!==a);g.value=n,m(n)}function ue(a){b.value=b.value.includes(a)?b.value.filter(l=>l!==a):[...b.value,a],K()}function pe(){const a=[];L(r.meta?.nodes||[],a),b.value=a,K()}function me(){b.value=[],K()}function fe(){g.value=[],m([])}function ge(a){j(a,!1)}function ve(a){return a.title||a.path||a.container||a.id}function _e(a){return a.type==="container"?"assets":"folder"}function Fe(a){return a.path||a.container||a.id}function ye(a){const l=new Map,n=F=>(F||[]).forEach(x=>{l.set(x.id,x),n(x.children||[])});return n(a),l}function be(a){const[l,n]=String(a).split("::");return{id:a,title:n||l||a,container:l,path:n,type:n?"folder":"container"}}function V(a){return[...new Set((Array.isArray(a)?a:[]).map(l=>String(l).replace(/^asset-folder::/,"")).filter(l=>l.includes("::")))]}function G(a){return String(a||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim()}function J(a){return(a||[]).flatMap(l=>{const n=J(l.children||[]),F=Q(l);return!F&&!n.length?[]:[{...l,search_match:F,search_muted:!F,children:n}]})}function Q(a){return G([a.title,a.container,a.path].filter(Boolean).join(" ")).includes(B.value)}function X(a){return(a||[]).reduce((l,n)=>l+(Q(n)?1:0)+X(n.children||[]),0)}function L(a,l){(a||[]).forEach(n=>{n.children?.length&&(l.push(n.id),L(n.children,l))})}function Se(a){const l=Ae();return Array.isArray(l)?we(l,a):Y(a)}function Y(a,l=1){return(a||[]).flatMap(n=>!n.children?.length||l>1?[]:[n.id,...Y(n.children,l+1)])}function we(a,l){const n=new Set,F=x=>(x||[]).forEach(Z=>{n.add(Z.id),F(Z.children||[])});return F(l),a.filter(x=>n.has(x))}function Ae(){try{const a=window.localStorage.getItem(ee);return a===null?null:JSON.parse(a)}catch{return null}}function K(){try{window.localStorage.setItem(ee,JSON.stringify(b.value))}catch{}}const Ce={name:"AssetNode",components:{Checkbox:se,Icon:$},props:{node:{type:Object,required:!0},depth:{type:Number,required:!0},openIds:{type:Array,required:!0},selected:{type:Array,required:!0},readOnly:{type:Boolean,required:!0}},emits:["toggle-open","toggle-selection","set-selection"],computed:{hasChildren(){return Array.isArray(this.node.children)&&this.node.children.length>0},isOpen(){return this.openIds.includes(this.node.id)},isSelected(){return this.selected.includes(this.node.id)},checked:{get(){return this.isSelected},set(a){this.$emit("set-selection",this.node.id,a)}},nodeTitle(){return this.node.title||this.node.path||this.node.container},iconName(){return this.node.type==="container"?"assets":"folder"}},methods:{toggleOpen(){this.hasChildren&&this.$emit("toggle-open",this.node.id)},toggleSelection(){this.$emit("toggle-selection",this.node.id)},toggleSelectionFromRow(a){a.target.closest('[role="checkbox"], label')||this.toggleSelection()}},template:`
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
    `};return(a,l)=>(h(),k(f(Re),{class:"statamic-cp-tree asset-node-access-fieldtype","aria-label":"Datei-Zugriff"},{default:y(()=>[_("div",Ke,[_("div",He,[_("div",qe,O(P.value?`${P.value} Ordner`:"Alle Ordner"),1),p(f(Ue),{open:D.value,"onUpdate:open":l[2]||(l[2]=n=>D.value=n),title:"Ordner auswählen",icon:"assets",size:"half"},{trigger:y(()=>[p(f(A),{size:"sm",icon:"view-side-by-side",text:"Ordner auswählen"})]),default:y(()=>[p(f(Le),{inset:""},{default:y(()=>[_("div",We,[_("div",je,[p(f(de),{class:"asset-node-access-fieldtype__search",modelValue:I.value,"onUpdate:modelValue":l[0]||(l[0]=n=>I.value=n),"icon-prepend":"magnifying-glass",placeholder:"Ordner suchen",clearable:"",append:d.value},null,8,["modelValue","append"]),_("div",Ve,[p(f(A),{size:"sm",icon:"tree-collapse",text:"Alle schließen",onClick:me}),p(f(A),{size:"sm",icon:"tree-expand",text:"Alle öffnen",onClick:pe}),P.value?(h(),k(f(A),{key:0,size:"sm",variant:"ghost",text:"Auswahl leeren",disabled:f(c),onClick:fe},null,8,["disabled"])):W("",!0)])]),M.value.length?(h(),v("div",Je,[_("ul",Qe,[(h(!0),v(R,null,U(M.value,n=>(h(),k(Ce,{key:n.id,node:n,depth:1,"open-ids":ce.value,selected:g.value,"read-only":f(c),onToggleOpen:ue,onToggleSelection:he,onSetSelection:j},null,8,["node","open-ids","selected","read-only"]))),128))])])):(h(),v("div",Ge,O(C.value?"Keine Treffer.":"Keine Asset-Container gefunden."),1))])]),_:1}),p(f(Ne),null,{start:y(()=>[te(O(P.value)+" ausgewählt",1)]),end:y(()=>[p(f(A),{variant:"primary",text:"Fertig",onClick:l[1]||(l[1]=n=>D.value=!1)})]),_:1})]),_:1},8,["open"])]),u.value.length?(h(),v("div",Xe,[(h(!0),v(R,null,U(u.value,n=>(h(),v("div",{key:n.id,class:"asset-node-access-fieldtype__selected-item"},[p(f($),{name:_e(n),class:"asset-node-access-fieldtype__selected-icon","aria-hidden":"true"},null,8,["name"]),_("div",Ye,[_("div",Ze,O(ve(n)),1),_("div",et,O(Fe(n)),1)]),p(f(A),{size:"xs",variant:"ghost",icon:"x","icon-only":"","aria-label":"Auswahl entfernen",disabled:f(c),onClick:F=>ge(n.id)},null,8,["disabled","onClick"])]))),128))])):(h(),v("div",tt," Keine Einschränkung "))])]),_:1}))}},rt=(e,t)=>{const s=e.__vccOpts||e;for(const[o,r]of t)s[o]=r;return s},q="statamic.cp_asset_browser.tree.open_ids",ot={name:"AssetActionsMenu",components:{ContextItem:re,ContextMenu:oe,ContextSeparator:ae,DropdownItem:ie,DropdownMenu:ne,DropdownSeparator:le},props:{actions:{type:Array,default:()=>[]},editable:{type:Boolean,default:!1},dropdown:{type:Boolean,default:!1}},emits:["edit","run"],template:`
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
    `},at={name:"FolderActionsMenu",components:{ContextItem:re,ContextMenu:oe,ContextSeparator:ae,DropdownItem:ie,DropdownMenu:ne,DropdownSeparator:le},props:{actions:{type:Array,default:()=>[]},dropdown:{type:Boolean,default:!1},isFiltered:{type:Boolean,default:!1},canCreateFolder:{type:Boolean,default:!1},canUpload:{type:Boolean,default:!1}},emits:["create","filter","refresh","run","upload"],template:`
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
    `},it={name:"AssetTreeCreateFolderNode",components:{Editable:Be,Icon:$},props:{error:{type:Boolean,default:!1}},emits:["create","cancel","update-error"],data(){return{name:null}},watch:{name(){this.error&&this.$emit("update-error",null)}},mounted(){this.$nextTick(()=>this.$refs.input?.edit())},template:`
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
    `},nt={name:"AssetTreeNode",components:{AssetActionsMenu:ot,Checkbox:se,Context:De,DragHandle:Oe,Dropdown:$e,FolderActionsMenu:at,Icon:$,ItemActions:Te},props:{node:{type:Object,required:!0},depth:{type:Number,required:!0},isLast:{type:Boolean,default:!1},container:{type:Object,required:!0},actionUrl:{type:String,default:null},folderActionUrl:{type:String,default:null},selectedAssets:{type:Array,default:()=>[]},selectedFolders:{type:Array,default:()=>[]},maxFiles:{type:Number,default:void 0},openIds:{type:Array,required:!0},loadedFolders:{type:Object,required:!0},dragging:{type:Object,default:null},columns:{type:Array,default:()=>[]},visibleColumns:{type:Array,default:()=>[]},currentPath:{type:String,default:""},assetPicker:{type:Boolean,default:!1},canUpload:{type:Boolean,default:!1},dropTargetPath:{type:String,default:null},foldersWithCreatedChildren:{type:Array,default:()=>[]},index:{type:Number,default:null}},emits:["toggle","select-folder","filter-folder","refresh-folder","upload-folder","create-folder-in-folder","toggle-folder-selection","edit","toggle-asset","action-started","action-completed","drag-start","drag-over","drag-end","drop-on-folder","drop-clear"],data(){return{pendingActionHandle:null}},computed:{isFolder(){return this.node.type==="folder"},isAsset(){return this.node.type==="asset"},folderState(){return this.isFolder?this.loadedFolders[this.node.path]:null},childFolders(){return this.folderState?.folders||[]},childAssets(){return this.folderState?.assets||[]},hasChildren(){return this.isFolder&&(this.node.has_children||this.childFolders.length>0||this.childAssets.length>0||this.foldersWithCreatedChildren.includes(this.node.path))},canUploadToFolder(){return this.canUpload&&this.node.can_upload!==!1},isOpen(){return this.openIds.includes(this.node.id)},isLoading(){return!!this.folderState?.loading},isFiltered(){return this.isFolder&&this.normalizePath(this.currentPath)===this.normalizePath(this.node.path)},isSelected(){return this.isAsset&&this.selectedAssets.includes(this.node.id)},isFolderSelected(){return this.isFolder&&this.selectedFolders.includes(this.node.path)},isNodeSelected(){return this.isSelected||this.isFolderSelected},isDropTarget(){return this.isFolder&&this.dropTargetPath===this.node.path},canDrag(){return this.isFolder?this.node.actions?.some(e=>e.handle==="move_asset_folder"):this.node.actions?.some(e=>e.handle==="move_asset")},rowClasses(){return{"statamic-cp-tree__item--open":this.isOpen,"statamic-cp-tree__item--leaf":!this.hasChildren,"statamic-cp-tree__item--last":this.isLast,"statamic-cp-asset-browser-tree__item--asset":this.isAsset,"statamic-cp-asset-browser-tree__item--folder":this.isFolder,"statamic-cp-asset-browser-tree__item--selected":this.isNodeSelected,"statamic-cp-asset-browser-tree__item--dragging":this.isBeingDragged(),"statamic-cp-tree__item--drop-inside":this.isDropTarget}}},methods:{toggle(){this.isFolder&&this.$emit("toggle",this.node.path)},runAction(e){this.pendingActionHandle=e.handle,e.run()},itemActionCompleted(e,t){this.$emit("action-completed",{action:this.pendingActionHandle,data:t,parentPath:this.isFolder?this.parentFolder(this.node.path):this.assetFolder(this.node.id),path:this.isFolder?this.node.path:this.node.id,successful:e,type:this.node.type}),this.pendingActionHandle=null},filterFolder(){this.isFolder&&this.$emit("filter-folder",this.isFiltered?"":this.node.path)},edit(){this.isAsset&&this.$emit("edit",this.node.id)},assetClicked(e){if(this.assetPicker){e.preventDefault(),e.stopPropagation(),this.toggleAsset(e);return}if(this.isMultiSelectEvent(e)){e.preventDefault(),e.stopPropagation(),this.toggleAsset(e);return}this.edit()},folderClicked(e){if(this.isMultiSelectEvent(e)){e.preventDefault(),e.stopPropagation(),this.$emit("toggle-folder-selection",this.node.path);return}this.$emit("select-folder",this.node.path)},toggleAsset(e){this.isAsset&&this.$emit("toggle-asset",{id:this.node.id,asset:this.node,index:this.index,event:e})},isMultiSelectEvent(e){return!!(e?.ctrlKey||e?.metaKey)},isBeingDragged(){return this.dragging?.items?.length?this.dragging.items.some(e=>e.type===this.node.type&&(this.isAsset?e.id===this.node.id:e.path===this.node.path)):!1},dragStart(e){if(!this.canDrag){e.preventDefault();return}e.dataTransfer.effectAllowed="move",e.dataTransfer.setData("text/plain",this.node.id);const t=this.dragItems();e.dataTransfer.setData("application/json",JSON.stringify(t)),this.$emit("drag-start",{items:t,assetAction:this.node.actions?.find(s=>s.handle==="move_asset")||null,folderAction:this.node.actions?.find(s=>s.handle==="move_asset_folder")||null})},dragItems(){if(this.isAsset){const t=this.selectedAssets.includes(this.node.id)?this.selectedAssets:[this.node.id];return[...new Set(t)].map(s=>({type:"asset",id:s}))}const e=this.selectedFolders.includes(this.node.path)?this.selectedFolders:[this.node.path];return[...new Set(e)].map(t=>({type:"folder",id:`folder:${t}`,path:t}))},dragOver(e){this.canDropOnFolder()&&(e.dataTransfer.dropEffect="move",this.$emit("drag-over",this.node.path))},drop(e){this.canDropOnFolder()&&this.$emit("drop-on-folder",this.node)},canDropOnFolder(){return!this.isFolder||!this.dragging?.items?.length||this.node.can_manage===!1?!1:this.dragging.items.every(e=>e.type==="asset"?this.assetFolder(e.id)!==this.node.path:e.path!==this.node.path&&!this.pathIsWithin(this.node.path,e.path))},assetFolder(e){const s=String(e||"").split("::").slice(1).join("::").split("/");return s.pop(),this.normalizePath(s.join("/"))},pathIsWithin(e,t){const s=this.normalizePath(e),o=this.normalizePath(t);return o!==""&&s.startsWith(`${o}/`)},parentFolder(e){const t=this.normalizePath(e).split("/").filter(Boolean);return t.pop(),t.join("/")},normalizePath(e){return String(e||"").replace(/^\/+|\/+$/g,"")}},template:`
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
    `},lt={name:"TreeBulkActionsFloatingToolbar",components:{Button:A,ButtonGroup:Ie,Icon:$},props:{actions:{type:Array,default:()=>[]},visible:{type:Boolean,default:!1},selections:{type:Array,default:()=>[]},clearSelections:{type:Function,default:null}},data(){return{deselectShortcutKey:"Escape",deselectShortcutLabel:"Esc",deleteShortcutKey:"Delete",shortcutKeyClasses:"ms-1.5 inline-flex h-4 min-w-4 items-center justify-center rounded bg-gray-200/75 px-1 font-semibold uppercase text-[0.625rem] text-gray-600 dark:bg-gray-800 dark:text-gray-400"}},computed:{hasSelections(){return(this.selections?.length??0)>0},actionsWithShortcuts(){const e=new Set;return(this.actions||[]).map(t=>{if(this.isDeleteAction(t))return{...t,shortcutKey:null,shortcutLabel:null};const s=this.findShortcutKey(t,e);return s&&s.length===1&&e.add(s),{...t,shortcutKey:s,shortcutLabel:s}})}},mounted(){document.addEventListener("keydown",this.onKeydown,!0)},beforeUnmount(){document.removeEventListener("keydown",this.onKeydown,!0)},methods:{isDeleteAction(e){return e?.handle?.toLowerCase()==="delete"||e?.icon==="trash"},findShortcutKey(e,t){const s=(e.title||"").toLowerCase();for(const o of s)if(/[a-z]/.test(o)&&!t.has(o))return o;return null},hasOpenOverlay(){return!!document.querySelector('[data-ui-modal-content], [data-ui-dropdown-menu], .stack-content, [role="dialog"]')},isInsideFormControl(e){const t=e.target;return t?["INPUT","TEXTAREA","SELECT"].includes(t.tagName)||t.isContentEditable:!1},onKeydown(e){if(!this.visible||!this.hasSelections||this.hasOpenOverlay()||this.isInsideFormControl(e))return;if(e.key===this.deselectShortcutKey){this.clearSelections?.(),e.preventDefault(),e.stopPropagation();return}if(e.key===this.deleteShortcutKey||e.key==="Backspace"){const o=this.actionsWithShortcuts.find(this.isDeleteAction);o?.run&&(o.run(),e.preventDefault());return}if(e.metaKey||e.ctrlKey||e.altKey)return;const t=e.key?.length===1?e.key.toLowerCase():null;if(!t)return;const s=this.actionsWithShortcuts.find(o=>o.shortcutKey===t);s?.run&&(s.run(),e.preventDefault())}},template:`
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
    `},dt={name:"AssetTree",components:{AssetTreeCreateFolderNode:it,AssetTreeNode:nt,Button:A,Field:Me,Input:de,Modal:Ee,ModalClose:ze,TreeBulkActionsFloatingToolbar:lt},props:{assets:{type:Array,default:()=>[]},folders:{type:Array,default:()=>[]},container:{type:Object,required:!0},actionUrl:{type:String,default:null},actionContext:{type:Object,default:()=>({})},folderActionUrl:{type:String,default:null},selectedAssets:{type:Array,default:()=>[]},maxFiles:{type:Number,default:void 0},path:{type:String,default:"/"},folder:{type:Object,default:()=>({})},columns:{type:Array,default:()=>[]},visibleColumns:{type:Array,default:()=>[]},isSearching:{type:Boolean,default:!1},creatingFolder:{type:Boolean,default:!1},creatingFolderError:{type:Boolean,default:!1},canUpload:{type:Boolean,default:!1},restrictFolderNavigation:{type:Boolean,default:!1},assetPicker:{type:Boolean,default:!1},preloadedFolders:{type:Object,default:null}},emits:["action-completed","action-started","asset-data-selected","edit","edit-asset","select-folder","create-folder","create-folder-in-folder","upload-folder","cancel-creating-folder","prevent-dragging","refresh-listing","update:creatingFolderError","selections-updated"],data(){return{hydrating:!0,openIds:[],loadedFolders:{},dragging:null,dropTargetPath:null,createFolderModalOpen:!1,createFolderModalPath:"",createFolderModalError:null,createFolderName:"",createFolderSaving:!1,createdFoldersByParent:{},foldersWithCreatedChildren:[],selectedFolders:[],bulkSelections:[],bulkActionBusy:!1,pendingBulkActionHandle:null,pendingBulkActionSelections:[]}},computed:{rootFolderNodes(){return this.isSearching?[]:this.mergeCreatedFolders(this.normalizedPath,this.folders).map(e=>this.folderNode(e))},storageKey(){return`${q}.${this.container.id}`},normalizedPath(){return this.normalizePath(this.path)},isRootDropTarget(){return this.dropTargetPath===""},createFolderSubmitDisabled(){return this.createFolderSaving||this.createFolderName.trim()===""}},watch:{path(){this.hydrating=!0,this.loadedFolders={},this.dragging=null,this.dropTargetPath=null,this.selectedFolders=this.selectedFolders.filter(e=>this.pathIsWithin(e,this.path)||this.pathIsWithin(this.path,e)),this.openIds=this.requiredOpenIds(this.openIds),!this.shouldWaitForPreloadedFolders()&&this.$nextTick(()=>this.hydrateOpenFolders())},folders(){this.shouldWaitForPreloadedFolders()||this.$nextTick(()=>this.hydrateOpenFolders())},assets(){this.emitSelectedAssetDataFromState()},selectedAssets:{deep:!0,immediate:!0,handler(e){this.bulkSelections.splice(0,this.bulkSelections.length,...e||[]),this.openIds=this.requiredOpenIds(this.openIds),this.emitSelectedAssetDataFromState(),this.hydrating||this.$nextTick(()=>this.hydrateOpenFolders())}},preloadedFolders:{deep:!0,immediate:!0,handler(e){e!==null&&(this.applyPreloadedFolders(e),this.$nextTick(()=>this.hydrateOpenFolders()))}},openIds:{deep:!0,handler(){this.persistOpenIds()}},dragging(e){this.$emit("prevent-dragging",!!e)}},mounted(){const e=this.assetPicker?[]:this.restoreOpenIds();this.openIds=this.requiredOpenIds(e),!this.shouldWaitForPreloadedFolders()&&this.$nextTick(()=>this.hydrateOpenFolders())},methods:{folderNode(e){return{...e,id:`folder:${e.path}`,type:"folder"}},assetNode(e){return{...e,type:"asset"}},applyPreloadedFolders(e={}){const t=Object.entries(e||{}).reduce((o,[r,i])=>({...o,[this.normalizePath(r)]:{loading:!1,folders:(i.folders||[]).map(c=>this.folderNode(c)),assets:(i.assets||[]).map(c=>this.assetNode(c))}}),{});if(!Object.keys(t).length)return;const s={...this.loadedFolders};Object.entries(t).forEach(([o,r])=>{(!s[o]||s[o]?.loading||s[o]?.error)&&(s[o]=r)}),this.loadedFolders=s,this.emitSelectedAssetDataFromState()},shouldWaitForPreloadedFolders(){return this.assetPicker&&(this.selectedAssets?.length||0)>0&&this.preloadedFolders===null},mergeCreatedFolders(e,t=[]){const s=new Map;return[...t,...this.createdFoldersByParent[this.normalizePath(e)]||[]].forEach(o=>{s.set(o.path,o)}),[...s.values()].sort((o,r)=>String(o.title||o.basename||"").localeCompare(String(r.title||r.basename||"")))},isRootFolderLast(e){return e===this.rootFolderNodes.length-1&&!this.creatingFolder&&!this.assets.length},async toggleFolder(e){const t=`folder:${e}`;if(this.openIds.includes(t)){this.openIds=this.openIds.filter(s=>s!==t);return}this.openIds=[...this.openIds,t],(!this.loadedFolders[e]||this.loadedFolders[e]?.error)&&await this.loadFolder(e)},async loadFolder(e,t={}){if(this.loadedFolders[e]?.loading)return!1;this.loadedFolders={...this.loadedFolders,[e]:{loading:!0,folders:[],assets:[]}};try{const s=this.encodePath(e),o=cp_url(`api/asset-browser-tree/${this.container.id}/${s}`).replace(/\/$/,""),r=await this.$axios.get(o,{params:{assetPicker:this.assetPicker?1:void 0,refresh:t.force?1:void 0}}),c={loading:!1,folders:(r.data.meta.folder.folders||[]).map(m=>this.folderNode(m)),assets:(r.data.data||[]).map(m=>this.assetNode(m))};return this.loadedFolders={...this.loadedFolders,[e]:c},this.emitSelectedAssetDataFromState(),!0}catch(s){return t.silentForbidden&&s?.response?.status===403?(this.loadedFolders={...this.loadedFolders,[e]:{loading:!1,folders:[],assets:[],forbidden:!0}},!1):(console.error("Asset tree folder load failed",{path:e,status:s?.response?.status,url:s?.config?.url,data:s?.response?.data}),this.loadedFolders={...this.loadedFolders,[e]:{loading:!1,folders:[],assets:[],error:!0}},this.$toast.error(__("Something went wrong")),!1)}},async hydrateOpenFolders(){if(this.isSearching){this.hydrating=!1;return}try{this.applyPreloadedFolders(this.preloadedFolders);const e=this.openIds.filter(t=>t.startsWith("folder:")).map(t=>t.replace(/^folder:/,"")).filter(t=>this.isHydratableOpenPath(t)).sort((t,s)=>t.split("/").length-s.split("/").length);await Promise.all(e.filter(t=>!this.loadedFolders[t]||this.loadedFolders[t]?.error).map(t=>this.loadFolder(t,{silentForbidden:!this.assetPicker})))}finally{this.hydrating=!1}},requiredOpenIds(e=[]){return[...new Set([...e,...this.selectedAssetOpenIds()])]},selectedAssetOpenIds(){return this.selectedAssets.flatMap(e=>this.folderOpenIdsForPath(this.assetFolder(e))).filter(e=>e!=="folder:")},folderOpenIdsForPath(e){const t=this.normalizePath(e).split("/").filter(Boolean),s=[];for(let o=0;o<t.length;o++){const r=t.slice(0,o+1).join("/");r!==this.normalizedPath&&s.push(`folder:${r}`)}return s},isHydratableOpenPath(e){const t=this.normalizePath(e);return t===""?!1:this.normalizedPath===""?!0:t===this.normalizedPath||this.pathIsWithin(t,this.normalizedPath)},editAsset(e){this.$emit("edit",e)},openCreateFolderModal(e){this.createFolderModalPath=this.normalizePath(e),this.createFolderName="",this.createFolderModalError=null,this.createFolderModalOpen=!0},closeCreateFolderModal(){this.createFolderModalOpen=!1,this.createFolderModalPath="",this.createFolderName="",this.createFolderModalError=null,this.createFolderSaving=!1},submitCreateFolderModal(){if(this.createFolderSaving)return;const e=this.createFolderName.trim();if(e===""){this.createFolderModalError=__("This field is required.");return}this.createFolderSaving=!0,this.createFolderModalError=null;const t=this.createFolderModalPath;this.$axios.post(cp_url(`asset-containers/${this.container.id}/folders`),{path:t,directory:e}).then(async s=>{this.$toast.success(__("Folder created")),this.closeCreateFolderModal(),await this.revealCreatedFolder(t,s.data)}).catch(s=>{if(s.response&&s.response.status===422){const{message:o,errors:r}=s.response.data;this.createFolderModalError=r.directory?r.directory[0]:o}else this.createFolderModalError=__("Something went wrong")}).finally(()=>{this.createFolderSaving=!1})},async revealCreatedFolder(e,t){if(this.clearFolderCache(),this.rememberCreatedFolder(e,t),e!==""){const s=`folder:${e}`;this.openIds.includes(s)||(this.openIds=[...this.openIds,s]),this.foldersWithCreatedChildren.includes(e)||(this.foldersWithCreatedChildren=[...this.foldersWithCreatedChildren,e]),this.forgetLoadedFolder(e),await this.loadFolder(e),this.insertCreatedFolder(e,t)}this.normalizePath(e)===this.normalizedPath&&this.$emit("action-completed")},insertCreatedFolder(e,t){if(!t?.path)return;const s=this.loadedFolders[e]||{loading:!1,folders:[],assets:[]},o=this.findFolderNode(e),r={has_children:!1,can_create:o?.can_create??!0,can_manage:o?.can_manage??!0,can_upload:o?.can_upload??!0,...t},i=this.mergeCreatedFolders(e,[...s.folders||[],r]).map(c=>this.folderNode(c));this.loadedFolders={...this.loadedFolders,[e]:{...s,loading:!1,folders:i}}},rememberCreatedFolder(e,t){if(!t?.path)return;const s=this.normalizePath(e),o=this.findFolderNode(s),r={has_children:!1,can_create:o?.can_create??!0,can_manage:o?.can_manage??!0,can_upload:o?.can_upload??!0,...t};this.createdFoldersByParent={...this.createdFoldersByParent,[s]:this.mergeCreatedFolders(s,[...this.createdFoldersByParent[s]||[],r])}},findFolderNode(e){const t=this.normalizePath(e);if(t===this.normalizedPath)return this.folder;const s=o=>{for(const r of o||[]){if(this.normalizePath(r.path)===t)return r;const i=s(this.loadedFolders[r.path]?.folders);if(i)return i}return null};return s(this.rootFolderNodes)},toggleAssetSelection({id:e,asset:t,event:s}){let o=[...this.selectedAssets];const r=o.indexOf(e);this.maxFiles===1?o=[e]:r!==-1?o.splice(r,1):(!this.maxFiles||o.length<this.maxFiles)&&o.push(e),t&&this.$emit("asset-data-selected",t),this.$emit("selections-updated",o)},emitSelectedAssetDataFromState(){const e=new Set(this.selectedAssets||[]);e.size&&[...(this.assets||[]).map(t=>this.assetNode(t)),...Object.values(this.loadedFolders||{}).flatMap(t=>t.assets||[])].forEach(t=>{e.has(t.id)&&this.$emit("asset-data-selected",t)})},clearAssetSelections(){this.$emit("selections-updated",[])},trackBulkActions(e){return(e||[]).map(t=>({...t,run:()=>this.runBulkAction(t)}))},runBulkAction(e){this.pendingBulkActionHandle=e.handle,this.pendingBulkActionSelections=[...this.selectedAssets],e.run()},bulkActionStarted(){this.bulkActionBusy=!0},async bulkActionCompleted(e=null,t={}){if(this.bulkActionBusy=!1,!e){this.$toast.error(t.message||__("Action failed"));return}t.message!==!1&&this.$toast.success(t.message||__("Action completed"));const s=this.pendingBulkActionSelections.map(o=>this.assetFolder(o));this.actionOnlyDownloads(this.pendingBulkActionHandle)||await this.refreshFolderPaths([...new Set([...s,this.normalizedPath])]),this.pendingBulkActionHandle=null,this.pendingBulkActionSelections=[],this.clearAssetSelections()},toggleFolderSelection(e){if(this.selectedFolders.includes(e)){this.selectedFolders=this.selectedFolders.filter(t=>t!==e);return}this.selectedFolders=[...this.selectedFolders,e]},dragStart(e){this.dragging=e,this.dropTargetPath=null},dragOver(e){this.dropTargetPath=e},dragEnd(){this.dragging=null,this.dropTargetPath=null},clearDropTarget(){this.dropTargetPath=null},dragOverRoot(e){this.canDropOnRoot()&&(e.dataTransfer.dropEffect="move",this.dropTargetPath="")},dropOnRoot(){this.canDropOnRoot()&&this.dropOnFolder({path:"/"})},dropOnFolder(e){if(!this.dragging?.items?.length)return;const t=this.moveRefreshPaths(e),s=[this.moveAssetsRequest(e),this.moveFoldersRequest(e)].filter(Boolean);if(!s.length){this.dragEnd();return}Promise.all(s).then(()=>this.refreshFolderPaths(t)).catch(()=>this.$toast.error(__("Something went wrong"))).finally(()=>this.dragEnd())},moveRefreshPaths(e){const t=this.normalizedDropTargetPath(e),s=this.dragging.items.map(o=>o.type==="asset"?this.assetFolder(o.id):this.parentFolder(o.path));return[...new Set([...s,t])]},moveAssetsRequest(e){const t=this.dragging?.assetAction,s=this.normalizedDropTargetPath(e);if(!t||!this.actionUrl)return null;const o=this.dragging.items.filter(r=>r.type==="asset").map(r=>r.id).filter(r=>this.assetFolder(r)!==s);return o.length?this.$axios.post(this.actionUrl,{action:t.handle,context:t.context,selections:o,values:{folder:this.actionFolderPath(e)}}):null},moveFoldersRequest(e){const t=this.dragging?.folderAction,s=this.normalizedDropTargetPath(e);if(!t||!this.folderActionUrl)return null;const o=this.dragging.items.filter(r=>r.type==="folder").map(r=>r.path).filter(r=>this.parentFolder(r)!==s).filter(r=>r!==s&&!this.pathIsWithin(s,r));return o.length?this.$axios.post(this.folderActionUrl,{action:t.handle,context:t.context,selections:o,values:{folder:this.actionFolderPath(e)}}):null},canDropOnRoot(){return!this.dragging?.items?.length||this.folder?.can_manage===!1?!1:this.dragging.items.some(e=>e.type==="asset"?this.assetFolder(e.id)!=="":this.parentFolder(e.path)!=="")},assetFolder(e){const s=String(e||"").split("::").slice(1).join("::").split("/");return s.pop(),this.normalizePath(s.join("/"))},normalizedDropTargetPath(e){return this.normalizePath(e?.path)},actionFolderPath(e){return this.normalizedDropTargetPath(e)===""?"/":e.path},parentFolder(e){const t=this.normalizePath(e).split("/").filter(Boolean);return t.pop(),t.join("/")},pathIsWithin(e,t){const s=this.normalizePath(e),o=this.normalizePath(t);return o!==""&&s.startsWith(`${o}/`)},async refreshFolderPaths(e){for(const t of e)await this.refreshFolderPath(t)},async refreshFolderPath(e,t={}){const s=this.normalizePath(e),o=t.force??!1,r=t.open??!1,i=t.refreshListing??!0,c=t.notify??!1;if(this.clearFolderCache(),i&&s===this.normalizedPath&&this.$emit(o?"refresh-listing":"action-completed"),s===""){c&&this.$toast.success("Aktualisiert");return}if(r&&!this.openIds.includes(`folder:${s}`)&&(this.openIds=[...this.openIds,`folder:${s}`]),!o&&!this.openIds.includes(`folder:${s}`)&&!this.loadedFolders[s])return;this.forgetLoadedFolder(s);const m=await this.loadFolder(s,{force:o});c&&m&&this.$toast.success("Aktualisiert")},actionCompleted(e={}){if(e.successful!==!1&&(this.selectedFolders=[],!this.actionOnlyDownloads(e.action))){if(e.type==="folder"&&this.actionRemovesNode(e.action)){const t=this.normalizePath(e.path);this.removeRememberedFolder(e.path),this.openIds=this.openIds.filter(s=>{const o=s.replace(/^folder:/,"");return o!==t&&!o.startsWith(`${t}/`)})}this.refreshFolderPath(e.parentPath??this.normalizedPath)}},actionOnlyDownloads(e){return String(e||"").includes("download")},actionRemovesNode(e){return String(e||"").includes("delete")},restoreOpenIds(){try{const e=window.localStorage.getItem(this.storageKey);if(e!==null)return this.clearLegacyOpenIds(),JSON.parse(e);const t=this.legacyStorageKeys().flatMap(s=>JSON.parse(window.localStorage.getItem(s)||"[]"));return this.clearLegacyOpenIds(),[...new Set(t)]}catch{return[]}},persistOpenIds(){window.localStorage.setItem(this.storageKey,JSON.stringify(this.openIds)),this.clearLegacyOpenIds()},forgetLoadedFolder(e){const t={...this.loadedFolders};delete t[e],this.loadedFolders=t},removeRememberedFolder(e){const t=this.normalizePath(e),s=this.parentFolder(t);this.createdFoldersByParent[s]&&(this.createdFoldersByParent={...this.createdFoldersByParent,[s]:this.createdFoldersByParent[s].filter(o=>this.normalizePath(o.path)!==t)})},legacyStorageKeys(){return[`${q}.picker.${this.container.id}`,`${q}.browser.${this.container.id}`]},clearLegacyOpenIds(){this.legacyStorageKeys().forEach(e=>window.localStorage.removeItem(e))},encodePath(e){return String(e||"").split("/").filter(t=>t.length).map(t=>encodeURIComponent(t)).join("/")},normalizePath(e){return String(e||"").replace(/^\/+|\/+$/g,"")},clearFolderCache(){const e=[`${this.storageKey}.folder.`,`${this.storageKey}.browser.folder.`,`${this.storageKey}.picker.folder.`,...this.legacyStorageKeys().map(t=>`${t}.folder.`)];Object.keys(window.sessionStorage).filter(t=>e.some(s=>t.startsWith(s))).forEach(t=>window.sessionStorage.removeItem(t))}}},ct={class:"statamic-cp-tree statamic-cp-asset-browser-tree"},ht={key:0,class:"statamic-cp-tree__state"},ut={key:1,class:"statamic-cp-tree__state"},pt={class:"flex items-center justify-end gap-3 pt-3 pb-1"};function mt(e,t,s,o,r,i){const c=S("Icon"),m=S("AssetTreeNode"),g=S("AssetTreeCreateFolderNode"),b=S("TreeBulkActionsFloatingToolbar"),I=S("BulkActions"),D=S("Input"),B=S("Field"),C=S("Button"),P=S("ModalClose"),N=S("Modal");return h(),v("div",ct,[r.hydrating?(h(),v("div",ht,[p(c,{name:"loading",class:"statamic-cp-asset-browser-tree__loading-icon","aria-hidden":"true"}),t[18]||(t[18]=te(" Lädt... ",-1))])):s.isSearching&&!s.assets.length?(h(),v("div",ut,"Keine Treffer.")):(h(),v("ul",{key:2,class:ke(["statamic-cp-tree__list statamic-cp-asset-browser-tree__list",{"statamic-cp-asset-browser-tree__list--drop-root":i.isRootDropTarget}]),role:"tree",onDragover:t[11]||(t[11]=z((...d)=>i.dragOverRoot&&i.dragOverRoot(...d),["prevent"])),onDrop:t[12]||(t[12]=z((...d)=>i.dropOnRoot&&i.dropOnRoot(...d),["prevent"])),onDragleave:t[13]||(t[13]=z((...d)=>i.clearDropTarget&&i.clearDropTarget(...d),["self"]))},[(h(!0),v(R,null,U(i.rootFolderNodes,(d,T)=>(h(),k(m,{key:d.id,node:d,depth:1,"is-last":i.isRootFolderLast(T),container:s.container,"action-url":s.actionUrl,"folder-action-url":s.folderActionUrl,"selected-assets":s.selectedAssets,"selected-folders":r.selectedFolders,"max-files":s.maxFiles,"open-ids":r.openIds,"loaded-folders":r.loadedFolders,dragging:r.dragging,columns:s.columns,"visible-columns":s.visibleColumns,"current-path":i.normalizedPath,"asset-picker":s.assetPicker,"can-upload":s.canUpload,"drop-target-path":r.dropTargetPath,"folders-with-created-children":r.foldersWithCreatedChildren,onToggle:i.toggleFolder,onSelectFolder:t[0]||(t[0]=u=>e.$emit("select-folder",u)),onFilterFolder:t[1]||(t[1]=u=>e.$emit("select-folder",u)),onRefreshFolder:t[2]||(t[2]=u=>i.refreshFolderPath(u,{force:!0,open:!0,notify:!0})),onUploadFolder:t[3]||(t[3]=u=>e.$emit("upload-folder",u)),onCreateFolderInFolder:i.openCreateFolderModal,onToggleFolderSelection:i.toggleFolderSelection,onEdit:i.editAsset,onToggleAsset:i.toggleAssetSelection,onActionCompleted:i.actionCompleted,onDragStart:i.dragStart,onDragOver:i.dragOver,onDragEnd:i.dragEnd,onDropOnFolder:i.dropOnFolder,onDropClear:i.clearDropTarget},null,8,["node","is-last","container","action-url","folder-action-url","selected-assets","selected-folders","max-files","open-ids","loaded-folders","dragging","columns","visible-columns","current-path","asset-picker","can-upload","drop-target-path","folders-with-created-children","onToggle","onCreateFolderInFolder","onToggleFolderSelection","onEdit","onToggleAsset","onActionCompleted","onDragStart","onDragOver","onDragEnd","onDropOnFolder","onDropClear"]))),128)),s.creatingFolder?(h(),k(g,{key:0,error:s.creatingFolderError,onCreate:t[4]||(t[4]=d=>e.$emit("create-folder",d)),onCancel:t[5]||(t[5]=d=>e.$emit("cancel-creating-folder")),onUpdateError:t[6]||(t[6]=d=>e.$emit("update:creatingFolderError",d))},null,8,["error"])):W("",!0),(h(!0),v(R,null,U(s.assets,(d,T)=>(h(),k(m,{key:d.id,node:i.assetNode(d),depth:1,"is-last":T===s.assets.length-1,container:s.container,"action-url":s.actionUrl,"folder-action-url":s.folderActionUrl,"selected-assets":s.selectedAssets,"selected-folders":r.selectedFolders,"max-files":s.maxFiles,"open-ids":r.openIds,"loaded-folders":r.loadedFolders,dragging:r.dragging,columns:s.columns,"visible-columns":s.visibleColumns,"current-path":i.normalizedPath,"asset-picker":s.assetPicker,"can-upload":s.canUpload,"drop-target-path":r.dropTargetPath,"folders-with-created-children":r.foldersWithCreatedChildren,index:T,onToggle:i.toggleFolder,onSelectFolder:t[7]||(t[7]=u=>e.$emit("select-folder",u)),onFilterFolder:t[8]||(t[8]=u=>e.$emit("select-folder",u)),onRefreshFolder:t[9]||(t[9]=u=>i.refreshFolderPath(u,{force:!0,open:!0,notify:!0})),onUploadFolder:t[10]||(t[10]=u=>e.$emit("upload-folder",u)),onCreateFolderInFolder:i.openCreateFolderModal,onToggleFolderSelection:i.toggleFolderSelection,onEdit:i.editAsset,onToggleAsset:i.toggleAssetSelection,onActionCompleted:i.actionCompleted,onDragStart:i.dragStart,onDragOver:i.dragOver,onDragEnd:i.dragEnd,onDropOnFolder:i.dropOnFolder,onDropClear:i.clearDropTarget},null,8,["node","is-last","container","action-url","folder-action-url","selected-assets","selected-folders","max-files","open-ids","loaded-folders","dragging","columns","visible-columns","current-path","asset-picker","can-upload","drop-target-path","folders-with-created-children","index","onToggle","onCreateFolderInFolder","onToggleFolderSelection","onEdit","onToggleAsset","onActionCompleted","onDragStart","onDragOver","onDragEnd","onDropOnFolder","onDropClear"]))),128))],34)),s.actionUrl?(h(),k(I,{key:3,url:s.actionUrl,selections:r.bulkSelections,context:s.actionContext,onStarted:i.bulkActionStarted,onCompleted:i.bulkActionCompleted},{default:y(({actions:d})=>[p(b,{actions:i.trackBulkActions(d),visible:s.selectedAssets.length>0,selections:s.selectedAssets,"clear-selections":i.clearAssetSelections},null,8,["actions","visible","selections","clear-selections"])]),_:1},8,["url","selections","context","onStarted","onCompleted"])):W("",!0),p(N,{title:e.__("Create Folder"),open:r.createFolderModalOpen,"onUpdate:open":t[17]||(t[17]=d=>r.createFolderModalOpen=d),blur:""},{footer:y(()=>[_("div",pt,[p(P,null,{default:y(()=>[p(C,{variant:"ghost",text:e.__("Cancel"),disabled:r.createFolderSaving},null,8,["text","disabled"])]),_:1}),p(C,{variant:"primary",text:e.__("Create"),disabled:i.createFolderSubmitDisabled,onClick:i.submitCreateFolderModal},null,8,["text","disabled","onClick"])])]),default:y(()=>[_("form",{onSubmit:t[16]||(t[16]=z((...d)=>i.submitCreateFolderModal&&i.submitCreateFolderModal(...d),["prevent"]))},[p(B,{label:e.__("Folder name"),error:r.createFolderModalError},{default:y(()=>[p(D,{modelValue:r.createFolderName,"onUpdate:modelValue":[t[14]||(t[14]=d=>r.createFolderName=d),t[15]||(t[15]=d=>r.createFolderModalError=null)],focus:"",disabled:r.createFolderSaving},null,8,["modelValue","disabled"])]),_:1},8,["label","error"])],32)]),_:1},8,["title","open"])])}const ft=rt(dt,[["render",mt]]);function gt(){Statamic.configuring(()=>{const e=Statamic.$app.component("asset-browser");!e||e.__statamicCpAssetTreeMode||(Statamic.$app.component("asset-browser",{name:"AssetBrowserWithTreeMode",extends:e,components:{...e.components||{},AssetTree:ft},__statamicCpAssetTreeMode:!0,template:`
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
            `,computed:{requestUrl(){if(this.mode==="tree"){const t=this.isSearching&&!this.restrictFolderNavigation?"":this.path||"";return cp_url(`api/asset-browser-tree/${this.container.id}/${this.encodeTreePath(t)}`).replace(/\/$/,"")}return this.isSearching?cp_url(`assets/browse/search/${this.container.id}/${this.restrictFolderNavigation?this.path:""}`).replace(/\/$/,""):cp_url(`assets/browse/folders/${this.container.id}/${this.path||""}`).replace(/\/$/,"")},additionalParameters(){return this.mode==="tree"?{assetPicker:this.assetPicker?1:void 0,refresh:this.assetTreeRefreshKey?1:void 0,_:this.assetTreeRefreshKey||void 0,selectedAssets:this.assetPicker?this.selectedAssets:void 0,queryScopes:this.queryScopes,page:void 0,perPage:void 0}:{assetPicker:this.assetPicker?1:void 0,queryScopes:this.queryScopes}}},props:{assetPicker:{type:Boolean,default:!1}},data(){return{uploadTargetPath:null,cpTreeMeta:null,assetTreeRefreshKey:null}},methods:{encodeTreePath(t){return String(t||"").split("/").filter(s=>s.length).map(s=>encodeURIComponent(s)).join("/")},modeChanged(t){this.mode=t,this.$nextTick(()=>this.$refs.listing?.refresh())},listingRequestCompleted(t){this.cpTreeMeta=t?.response?.data?.meta||{},e.methods?.listingRequestCompleted&&e.methods.listingRequestCompleted.call(this,t)},normalizeTreePath(t){return String(t||"").replace(/^\/+|\/+$/g,"")},openFileBrowser(){this.uploadTargetPath=null,(this.uploader||this.$refs.internalUploader).browse()},uploadToFolder(t){this.uploadTargetPath=this.normalizeTreePath(t),this.$nextTick(()=>this.$refs.internalUploader?.browse())},refreshAssetTreeListing(){this.assetTreeRefreshKey=Date.now(),this.$nextTick(()=>this.$refs.listing?.refresh())},uploadCompleted(t,s=[]){const o=this.normalizeTreePath(this.uploadTargetPath??this.path),r=this.normalizeTreePath(this.path);this.autoselectUploads&&(this.sortColumn="last_modified",this.sortDirection="desc",this.maxFiles===1?this.selectedAssets.splice(0,this.selectedAssets.length,t.id):this.reachedSelectionLimit||this.selectedAssets.push(t.id),this.$emit("selections-updated",this.selectedAssets)),o===r&&this.loadAssets(),this.$refs.tree?.refreshFolderPath(o,{force:!0,open:!0,refreshListing:!1}),this.$toast.success(__(":file uploaded",{file:t.basename})),(!s.length||s.length<=1)&&(this.uploadTargetPath=null)}}}),vt())})}function vt(){const e=Statamic.$app.component("assets-fieldtype"),t=Statamic.$app.component("asset-browser"),s=e?.components?.Selector;if(!e||e.__statamicCpAssetTreeSelector||!s||!t)return;const o={name:"AssetSelectorWithTreeMode",extends:s,components:{...s.components||{},AssetBrowser:t},__statamicCpAssetTreeSelector:!0,template:`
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
        `,data(){return{...s.data?.call(this)||{},selectedAssetDataById:{}}},methods:{...s.methods||{},assetDataSelected(r){r?.id&&(this.selectedAssetDataById={...this.selectedAssetDataById,[r.id]:this.fieldtypeAssetData(r)})},toggleAssetSelection(r){this.assetDataSelected(r),s.methods?.toggleAssetSelection&&s.methods.toggleAssetSelection.call(this,r)},select(){const r=this.browserSelections.map(i=>this.selectedAssetDataById[i]).filter(Boolean);this.$emit("selected",r.length===this.browserSelections.length?{selections:this.browserSelections,assets:r}:this.browserSelections),this.close()},fieldtypeAssetData(r){const i=String(r.extension||"").toLowerCase(),c=i==="svg",m=r.isImage??["avif","gif","jpg","jpeg","png","svg","webp"].includes(i);return{id:r.id,basename:r.basename,reference:r.reference||r.id,extension:i,size:r.size||"",isImage:m,url:r.url,downloadUrl:r.downloadUrl||r.url,isSvg:c,isMedia:r.isMedia??m,isEditable:r.isEditable??r.editable??!1,isViewable:r.isViewable??!0,thumbnail:r.thumbnail||null,values:r.values||{alt:null},meta:r.meta||{},can_be_transparent:r.can_be_transparent??["avif","png","svg","webp"].includes(i)}}}};Statamic.$app.component("assets-fieldtype",{name:"AssetsFieldtypeWithTreeSelector",extends:e,components:{...e.components||{},Selector:o},__statamicCpAssetTreeSelector:!0,methods:{...e.methods||{},assetsSelected(r){if(r?.assets?.length&&r.assets.length===r.selections?.length){this.loading=!1,this.assets=r.assets,this.lockDynamicFolder();return}e.methods.assetsSelected.call(this,r)}}})}Statamic.booting(()=>{Statamic.$components.register("asset_node_access-fieldtype",st),gt()});
