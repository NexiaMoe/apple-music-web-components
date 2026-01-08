import React from 'react';
import { createComponent } from '@lit/react';

/******************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise, SuppressedError, Symbol, Iterator */


function __decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}

typeof SuppressedError === "function" ? SuppressedError : function (error, suppressed, message) {
    var e = new Error(message);
    return e.name = "SuppressedError", e.error = error, e.suppressed = suppressed, e;
};

/**
 * @license
 * Copyright 2019 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t$1=globalThis,e$4=t$1.ShadowRoot&&(void 0===t$1.ShadyCSS||t$1.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,s$2=Symbol(),o$4=new WeakMap;let n$3 = class n{constructor(t,e,o){if(this._$cssResult$=true,o!==s$2)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=t,this.t=e;}get styleSheet(){let t=this.o;const s=this.t;if(e$4&&void 0===t){const e=void 0!==s&&1===s.length;e&&(t=o$4.get(s)),void 0===t&&((this.o=t=new CSSStyleSheet).replaceSync(this.cssText),e&&o$4.set(s,t));}return t}toString(){return this.cssText}};const r$4=t=>new n$3("string"==typeof t?t:t+"",void 0,s$2),i$3=(t,...e)=>{const o=1===t.length?t[0]:e.reduce(((e,s,o)=>e+(t=>{if(true===t._$cssResult$)return t.cssText;if("number"==typeof t)return t;throw Error("Value passed to 'css' function must be a 'css' function result: "+t+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(s)+t[o+1]),t[0]);return new n$3(o,t,s$2)},S$1=(s,o)=>{if(e$4)s.adoptedStyleSheets=o.map((t=>t instanceof CSSStyleSheet?t:t.styleSheet));else for(const e of o){const o=document.createElement("style"),n=t$1.litNonce;void 0!==n&&o.setAttribute("nonce",n),o.textContent=e.cssText,s.appendChild(o);}},c$2=e$4?t=>t:t=>t instanceof CSSStyleSheet?(t=>{let e="";for(const s of t.cssRules)e+=s.cssText;return r$4(e)})(t):t;

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const{is:i$2,defineProperty:e$3,getOwnPropertyDescriptor:h$1,getOwnPropertyNames:r$3,getOwnPropertySymbols:o$3,getPrototypeOf:n$2}=Object,a$1=globalThis,c$1=a$1.trustedTypes,l$1=c$1?c$1.emptyScript:"",p$1=a$1.reactiveElementPolyfillSupport,d$1=(t,s)=>t,u$1={toAttribute(t,s){switch(s){case Boolean:t=t?l$1:null;break;case Object:case Array:t=null==t?t:JSON.stringify(t);}return t},fromAttribute(t,s){let i=t;switch(s){case Boolean:i=null!==t;break;case Number:i=null===t?null:Number(t);break;case Object:case Array:try{i=JSON.parse(t);}catch(t){i=null;}}return i}},f$1=(t,s)=>!i$2(t,s),b={attribute:true,type:String,converter:u$1,reflect:false,useDefault:false,hasChanged:f$1};Symbol.metadata??=Symbol("metadata"),a$1.litPropertyMetadata??=new WeakMap;let y$1 = class y extends HTMLElement{static addInitializer(t){this._$Ei(),(this.l??=[]).push(t);}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(t,s=b){if(s.state&&(s.attribute=false),this._$Ei(),this.prototype.hasOwnProperty(t)&&((s=Object.create(s)).wrapped=true),this.elementProperties.set(t,s),!s.noAccessor){const i=Symbol(),h=this.getPropertyDescriptor(t,i,s);void 0!==h&&e$3(this.prototype,t,h);}}static getPropertyDescriptor(t,s,i){const{get:e,set:r}=h$1(this.prototype,t)??{get(){return this[s]},set(t){this[s]=t;}};return {get:e,set(s){const h=e?.call(this);r?.call(this,s),this.requestUpdate(t,h,i);},configurable:true,enumerable:true}}static getPropertyOptions(t){return this.elementProperties.get(t)??b}static _$Ei(){if(this.hasOwnProperty(d$1("elementProperties")))return;const t=n$2(this);t.finalize(),void 0!==t.l&&(this.l=[...t.l]),this.elementProperties=new Map(t.elementProperties);}static finalize(){if(this.hasOwnProperty(d$1("finalized")))return;if(this.finalized=true,this._$Ei(),this.hasOwnProperty(d$1("properties"))){const t=this.properties,s=[...r$3(t),...o$3(t)];for(const i of s)this.createProperty(i,t[i]);}const t=this[Symbol.metadata];if(null!==t){const s=litPropertyMetadata.get(t);if(void 0!==s)for(const[t,i]of s)this.elementProperties.set(t,i);}this._$Eh=new Map;for(const[t,s]of this.elementProperties){const i=this._$Eu(t,s);void 0!==i&&this._$Eh.set(i,t);}this.elementStyles=this.finalizeStyles(this.styles);}static finalizeStyles(s){const i=[];if(Array.isArray(s)){const e=new Set(s.flat(1/0).reverse());for(const s of e)i.unshift(c$2(s));}else void 0!==s&&i.push(c$2(s));return i}static _$Eu(t,s){const i=s.attribute;return  false===i?void 0:"string"==typeof i?i:"string"==typeof t?t.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=false,this.hasUpdated=false,this._$Em=null,this._$Ev();}_$Ev(){this._$ES=new Promise((t=>this.enableUpdating=t)),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach((t=>t(this)));}addController(t){(this._$EO??=new Set).add(t),void 0!==this.renderRoot&&this.isConnected&&t.hostConnected?.();}removeController(t){this._$EO?.delete(t);}_$E_(){const t=new Map,s=this.constructor.elementProperties;for(const i of s.keys())this.hasOwnProperty(i)&&(t.set(i,this[i]),delete this[i]);t.size>0&&(this._$Ep=t);}createRenderRoot(){const t=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return S$1(t,this.constructor.elementStyles),t}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(true),this._$EO?.forEach((t=>t.hostConnected?.()));}enableUpdating(t){}disconnectedCallback(){this._$EO?.forEach((t=>t.hostDisconnected?.()));}attributeChangedCallback(t,s,i){this._$AK(t,i);}_$ET(t,s){const i=this.constructor.elementProperties.get(t),e=this.constructor._$Eu(t,i);if(void 0!==e&&true===i.reflect){const h=(void 0!==i.converter?.toAttribute?i.converter:u$1).toAttribute(s,i.type);this._$Em=t,null==h?this.removeAttribute(e):this.setAttribute(e,h),this._$Em=null;}}_$AK(t,s){const i=this.constructor,e=i._$Eh.get(t);if(void 0!==e&&this._$Em!==e){const t=i.getPropertyOptions(e),h="function"==typeof t.converter?{fromAttribute:t.converter}:void 0!==t.converter?.fromAttribute?t.converter:u$1;this._$Em=e,this[e]=h.fromAttribute(s,t.type)??this._$Ej?.get(e)??null,this._$Em=null;}}requestUpdate(t,s,i){if(void 0!==t){const e=this.constructor,h=this[t];if(i??=e.getPropertyOptions(t),!((i.hasChanged??f$1)(h,s)||i.useDefault&&i.reflect&&h===this._$Ej?.get(t)&&!this.hasAttribute(e._$Eu(t,i))))return;this.C(t,s,i);} false===this.isUpdatePending&&(this._$ES=this._$EP());}C(t,s,{useDefault:i,reflect:e,wrapped:h},r){i&&!(this._$Ej??=new Map).has(t)&&(this._$Ej.set(t,r??s??this[t]),true!==h||void 0!==r)||(this._$AL.has(t)||(this.hasUpdated||i||(s=void 0),this._$AL.set(t,s)),true===e&&this._$Em!==t&&(this._$Eq??=new Set).add(t));}async _$EP(){this.isUpdatePending=true;try{await this._$ES;}catch(t){Promise.reject(t);}const t=this.scheduleUpdate();return null!=t&&await t,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(const[t,s]of this._$Ep)this[t]=s;this._$Ep=void 0;}const t=this.constructor.elementProperties;if(t.size>0)for(const[s,i]of t){const{wrapped:t}=i,e=this[s];true!==t||this._$AL.has(s)||void 0===e||this.C(s,void 0,i,e);}}let t=false;const s=this._$AL;try{t=this.shouldUpdate(s),t?(this.willUpdate(s),this._$EO?.forEach((t=>t.hostUpdate?.())),this.update(s)):this._$EM();}catch(s){throw t=false,this._$EM(),s}t&&this._$AE(s);}willUpdate(t){}_$AE(t){this._$EO?.forEach((t=>t.hostUpdated?.())),this.hasUpdated||(this.hasUpdated=true,this.firstUpdated(t)),this.updated(t);}_$EM(){this._$AL=new Map,this.isUpdatePending=false;}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(t){return  true}update(t){this._$Eq&&=this._$Eq.forEach((t=>this._$ET(t,this[t]))),this._$EM();}updated(t){}firstUpdated(t){}};y$1.elementStyles=[],y$1.shadowRootOptions={mode:"open"},y$1[d$1("elementProperties")]=new Map,y$1[d$1("finalized")]=new Map,p$1?.({ReactiveElement:y$1}),(a$1.reactiveElementVersions??=[]).push("2.1.0");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const t=globalThis,i$1=t.trustedTypes,s$1=i$1?i$1.createPolicy("lit-html",{createHTML:t=>t}):void 0,e$2="$lit$",h=`lit$${Math.random().toFixed(9).slice(2)}$`,o$2="?"+h,n$1=`<${o$2}>`,r$2=document,l=()=>r$2.createComment(""),c=t=>null===t||"object"!=typeof t&&"function"!=typeof t,a=Array.isArray,u=t=>a(t)||"function"==typeof t?.[Symbol.iterator],d="[ \t\n\f\r]",f=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,v=/-->/g,_=/>/g,m=RegExp(`>|${d}(?:([^\\s"'>=/]+)(${d}*=${d}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`,"g"),p=/'/g,g=/"/g,$=/^(?:script|style|textarea|title)$/i,y=t=>(i,...s)=>({_$litType$:t,strings:i,values:s}),x=y(1),T=Symbol.for("lit-noChange"),E=Symbol.for("lit-nothing"),A=new WeakMap,C=r$2.createTreeWalker(r$2,129);function P(t,i){if(!a(t)||!t.hasOwnProperty("raw"))throw Error("invalid template strings array");return void 0!==s$1?s$1.createHTML(i):i}const V=(t,i)=>{const s=t.length-1,o=[];let r,l=2===i?"<svg>":3===i?"<math>":"",c=f;for(let i=0;i<s;i++){const s=t[i];let a,u,d=-1,y=0;for(;y<s.length&&(c.lastIndex=y,u=c.exec(s),null!==u);)y=c.lastIndex,c===f?"!--"===u[1]?c=v:void 0!==u[1]?c=_:void 0!==u[2]?($.test(u[2])&&(r=RegExp("</"+u[2],"g")),c=m):void 0!==u[3]&&(c=m):c===m?">"===u[0]?(c=r??f,d=-1):void 0===u[1]?d=-2:(d=c.lastIndex-u[2].length,a=u[1],c=void 0===u[3]?m:'"'===u[3]?g:p):c===g||c===p?c=m:c===v||c===_?c=f:(c=m,r=void 0);const x=c===m&&t[i+1].startsWith("/>")?" ":"";l+=c===f?s+n$1:d>=0?(o.push(a),s.slice(0,d)+e$2+s.slice(d)+h+x):s+h+(-2===d?i:x);}return [P(t,l+(t[s]||"<?>")+(2===i?"</svg>":3===i?"</math>":"")),o]};class N{constructor({strings:t,_$litType$:s},n){let r;this.parts=[];let c=0,a=0;const u=t.length-1,d=this.parts,[f,v]=V(t,s);if(this.el=N.createElement(f,n),C.currentNode=this.el.content,2===s||3===s){const t=this.el.content.firstChild;t.replaceWith(...t.childNodes);}for(;null!==(r=C.nextNode())&&d.length<u;){if(1===r.nodeType){if(r.hasAttributes())for(const t of r.getAttributeNames())if(t.endsWith(e$2)){const i=v[a++],s=r.getAttribute(t).split(h),e=/([.?@])?(.*)/.exec(i);d.push({type:1,index:c,name:e[2],strings:s,ctor:"."===e[1]?H:"?"===e[1]?I:"@"===e[1]?L:k}),r.removeAttribute(t);}else t.startsWith(h)&&(d.push({type:6,index:c}),r.removeAttribute(t));if($.test(r.tagName)){const t=r.textContent.split(h),s=t.length-1;if(s>0){r.textContent=i$1?i$1.emptyScript:"";for(let i=0;i<s;i++)r.append(t[i],l()),C.nextNode(),d.push({type:2,index:++c});r.append(t[s],l());}}}else if(8===r.nodeType)if(r.data===o$2)d.push({type:2,index:c});else {let t=-1;for(;-1!==(t=r.data.indexOf(h,t+1));)d.push({type:7,index:c}),t+=h.length-1;}c++;}}static createElement(t,i){const s=r$2.createElement("template");return s.innerHTML=t,s}}function S(t,i,s=t,e){if(i===T)return i;let h=void 0!==e?s._$Co?.[e]:s._$Cl;const o=c(i)?void 0:i._$litDirective$;return h?.constructor!==o&&(h?._$AO?.(false),void 0===o?h=void 0:(h=new o(t),h._$AT(t,s,e)),void 0!==e?(s._$Co??=[])[e]=h:s._$Cl=h),void 0!==h&&(i=S(t,h._$AS(t,i.values),h,e)),i}class M{constructor(t,i){this._$AV=[],this._$AN=void 0,this._$AD=t,this._$AM=i;}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(t){const{el:{content:i},parts:s}=this._$AD,e=(t?.creationScope??r$2).importNode(i,true);C.currentNode=e;let h=C.nextNode(),o=0,n=0,l=s[0];for(;void 0!==l;){if(o===l.index){let i;2===l.type?i=new R(h,h.nextSibling,this,t):1===l.type?i=new l.ctor(h,l.name,l.strings,this,t):6===l.type&&(i=new z(h,this,t)),this._$AV.push(i),l=s[++n];}o!==l?.index&&(h=C.nextNode(),o++);}return C.currentNode=r$2,e}p(t){let i=0;for(const s of this._$AV) void 0!==s&&(void 0!==s.strings?(s._$AI(t,s,i),i+=s.strings.length-2):s._$AI(t[i])),i++;}}class R{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(t,i,s,e){this.type=2,this._$AH=E,this._$AN=void 0,this._$AA=t,this._$AB=i,this._$AM=s,this.options=e,this._$Cv=e?.isConnected??true;}get parentNode(){let t=this._$AA.parentNode;const i=this._$AM;return void 0!==i&&11===t?.nodeType&&(t=i.parentNode),t}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(t,i=this){t=S(this,t,i),c(t)?t===E||null==t||""===t?(this._$AH!==E&&this._$AR(),this._$AH=E):t!==this._$AH&&t!==T&&this._(t):void 0!==t._$litType$?this.$(t):void 0!==t.nodeType?this.T(t):u(t)?this.k(t):this._(t);}O(t){return this._$AA.parentNode.insertBefore(t,this._$AB)}T(t){this._$AH!==t&&(this._$AR(),this._$AH=this.O(t));}_(t){this._$AH!==E&&c(this._$AH)?this._$AA.nextSibling.data=t:this.T(r$2.createTextNode(t)),this._$AH=t;}$(t){const{values:i,_$litType$:s}=t,e="number"==typeof s?this._$AC(t):(void 0===s.el&&(s.el=N.createElement(P(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===e)this._$AH.p(i);else {const t=new M(e,this),s=t.u(this.options);t.p(i),this.T(s),this._$AH=t;}}_$AC(t){let i=A.get(t.strings);return void 0===i&&A.set(t.strings,i=new N(t)),i}k(t){a(this._$AH)||(this._$AH=[],this._$AR());const i=this._$AH;let s,e=0;for(const h of t)e===i.length?i.push(s=new R(this.O(l()),this.O(l()),this,this.options)):s=i[e],s._$AI(h),e++;e<i.length&&(this._$AR(s&&s._$AB.nextSibling,e),i.length=e);}_$AR(t=this._$AA.nextSibling,i){for(this._$AP?.(false,true,i);t&&t!==this._$AB;){const i=t.nextSibling;t.remove(),t=i;}}setConnected(t){ void 0===this._$AM&&(this._$Cv=t,this._$AP?.(t));}}class k{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(t,i,s,e,h){this.type=1,this._$AH=E,this._$AN=void 0,this.element=t,this.name=i,this._$AM=e,this.options=h,s.length>2||""!==s[0]||""!==s[1]?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=E;}_$AI(t,i=this,s,e){const h=this.strings;let o=false;if(void 0===h)t=S(this,t,i,0),o=!c(t)||t!==this._$AH&&t!==T,o&&(this._$AH=t);else {const e=t;let n,r;for(t=h[0],n=0;n<h.length-1;n++)r=S(this,e[s+n],i,n),r===T&&(r=this._$AH[n]),o||=!c(r)||r!==this._$AH[n],r===E?t=E:t!==E&&(t+=(r??"")+h[n+1]),this._$AH[n]=r;}o&&!e&&this.j(t);}j(t){t===E?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,t??"");}}class H extends k{constructor(){super(...arguments),this.type=3;}j(t){this.element[this.name]=t===E?void 0:t;}}class I extends k{constructor(){super(...arguments),this.type=4;}j(t){this.element.toggleAttribute(this.name,!!t&&t!==E);}}class L extends k{constructor(t,i,s,e,h){super(t,i,s,e,h),this.type=5;}_$AI(t,i=this){if((t=S(this,t,i,0)??E)===T)return;const s=this._$AH,e=t===E&&s!==E||t.capture!==s.capture||t.once!==s.once||t.passive!==s.passive,h=t!==E&&(s===E||e);e&&this.element.removeEventListener(this.name,this,s),h&&this.element.addEventListener(this.name,this,t),this._$AH=t;}handleEvent(t){"function"==typeof this._$AH?this._$AH.call(this.options?.host??this.element,t):this._$AH.handleEvent(t);}}class z{constructor(t,i,s){this.element=t,this.type=6,this._$AN=void 0,this._$AM=i,this.options=s;}get _$AU(){return this._$AM._$AU}_$AI(t){S(this,t);}}const j=t.litHtmlPolyfillSupport;j?.(N,R),(t.litHtmlVersions??=[]).push("3.3.0");const B=(t,i,s)=>{const e=s?.renderBefore??i;let h=e._$litPart$;if(void 0===h){const t=s?.renderBefore??null;e._$litPart$=h=new R(i.insertBefore(l(),t),t,void 0,s??{});}return h._$AI(t),h};

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const s=globalThis;class i extends y$1{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0;}createRenderRoot(){const t=super.createRenderRoot();return this.renderOptions.renderBefore??=t.firstChild,t}update(t){const r=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(t),this._$Do=B(r,this.renderRoot,this.renderOptions);}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(true);}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(false);}render(){return T}}i._$litElement$=true,i["finalized"]=true,s.litElementHydrateSupport?.({LitElement:i});const o$1=s.litElementPolyfillSupport;o$1?.({LitElement:i});(s.litElementVersions??=[]).push("4.2.0");

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */const o={attribute:true,type:String,converter:u$1,reflect:false,hasChanged:f$1},r$1=(t=o,e,r)=>{const{kind:n,metadata:i}=r;let s=globalThis.litPropertyMetadata.get(i);if(void 0===s&&globalThis.litPropertyMetadata.set(i,s=new Map),"setter"===n&&((t=Object.create(t)).wrapped=true),s.set(r.name,t),"accessor"===n){const{name:o}=r;return {set(r){const n=e.get.call(this);e.set.call(this,r),this.requestUpdate(o,n,t);},init(e){return void 0!==e&&this.C(o,void 0,t,e),e}}}if("setter"===n){const{name:o}=r;return function(r){const n=this[o];e.call(this,r),this.requestUpdate(o,n,t);}}throw Error("Unsupported decorator location: "+n)};function n(t){return (e,o)=>"object"==typeof o?r$1(t,e,o):((t,e,o)=>{const r=e.hasOwnProperty(o);return e.constructor.createProperty(o,t),r?Object.getOwnPropertyDescriptor(e,o):void 0})(t,e,o)}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function r(r){return n({...r,state:true,attribute:false})}

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */
const e$1=(e,t,c)=>(c.configurable=true,c.enumerable=true,Reflect.decorate&&"object"!=typeof t&&Object.defineProperty(e,t,c),c);

/**
 * @license
 * Copyright 2017 Google LLC
 * SPDX-License-Identifier: BSD-3-Clause
 */function e(e,r){return (n,s,i)=>{const o=t=>t.renderRoot?.querySelector(e)??null;return e$1(n,s,{get(){return o(this)}})}}

const VERSION = '0.6.3-ani';
const INSTRUMENTAL_THRESHOLD_MS = 3000; // Show ellipsis for gaps >= 3s
const KPOE_SERVERS = [
    'https://lyricsplus.prjktla.workers.dev',
    'https://lyrics-plus-backend.vercel.app',
    'https://lyricsplus.onrender.com',
    'https://lyricsplus.prjktla.online',
];
const DEFAULT_KPOE_SOURCE_ORDER = 'apple,lyricsplus,musixmatch,spotify,musixmatch-word';
let AmLyrics$1 = class AmLyrics extends i {
    constructor() {
        super(...arguments);
        this.downloadFormat = 'auto';
        this.highlightColor = '#000';
        this.hoverBackgroundColor = '#f0f0f0';
        this.autoScroll = true;
        this.interpolate = true;
        this.romaji = false;
        // Kuroshiro instance for romaji conversion
        this.kuroshiro = null;
        this.kuroshiroLoading = false;
        this.kuroshiroLoaded = false;
        this.romajiCache = new Map();
        this.isRomajiConverting = false;
        this.currentTime = 0;
        this.isLoading = false;
        this.activeLineIndices = [];
        this.activeMainWordIndices = new Map();
        this.activeBackgroundWordIndices = new Map();
        this.mainWordProgress = new Map();
        this.backgroundWordProgress = new Map();
        this.lyricsSource = null;
        this.mainWordAnimations = new Map();
        this.backgroundWordAnimations = new Map();
        this.lastInstrumentalIndex = null;
        this.isUserScrolling = false;
        this.isProgrammaticScroll = false;
    }
    connectedCallback() {
        super.connectedCallback();
        this.fetchLyrics();
    }
    disconnectedCallback() {
        super.disconnectedCallback();
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
        }
        if (this.userScrollTimeoutId) {
            clearTimeout(this.userScrollTimeoutId);
        }
    }
    // Check if text contains Japanese characters
    static containsJapanese(text) {
        if (!text)
            return false;
        return /[\u3040-\u30FF\u31F0-\u9FFF]/.test(text);
    }
    // Load Kuroshiro from CDN
    async loadKuroshiro() {
        if (this.kuroshiroLoaded)
            return true;
        if (this.kuroshiroLoading) {
            // Wait for existing load to complete
            return new Promise(resolve => {
                const checkLoad = setInterval(() => {
                    if (!this.kuroshiroLoading) {
                        clearInterval(checkLoad);
                        resolve(this.kuroshiroLoaded);
                    }
                }, 100);
            });
        }
        this.kuroshiroLoading = true;
        try {
            // Monkey-patch XMLHttpRequest to redirect dictionary requests to CDN
            if (!window._originalXHROpen) {
                window._originalXHROpen = XMLHttpRequest.prototype.open;
                XMLHttpRequest.prototype.open = function (method, url, ...rest) {
                    const urlStr = url.toString();
                    if (urlStr.includes('/dict/') && urlStr.includes('.dat.gz')) {
                        const filename = urlStr.split('/').pop();
                        const cdnUrl = `https://cdn.jsdelivr.net/npm/kuromoji@0.1.2/dict/${filename}`;
                        return window._originalXHROpen.call(this, method, cdnUrl, ...rest);
                    }
                    return window._originalXHROpen.call(this, method, url, ...rest);
                };
            }
            // Load Kuroshiro from CDN
            if (!window.Kuroshiro) {
                await AmLyrics.loadScript('https://unpkg.com/kuroshiro@1.2.0/dist/kuroshiro.min.js');
            }
            // Load Kuromoji analyzer from CDN
            if (!window.KuromojiAnalyzer) {
                await AmLyrics.loadScript('https://unpkg.com/kuroshiro-analyzer-kuromoji@1.1.0/dist/kuroshiro-analyzer-kuromoji.min.js');
            }
            const Kuroshiro = window.Kuroshiro.default || window.Kuroshiro;
            const KuromojiAnalyzer = window.KuromojiAnalyzer.default || window.KuromojiAnalyzer;
            this.kuroshiro = new Kuroshiro();
            await this.kuroshiro.init(new KuromojiAnalyzer({ dictPath: '/dict/' }));
            this.kuroshiroLoaded = true;
            this.kuroshiroLoading = false;
            // eslint-disable-next-line no-console
            console.log('✓ Kuroshiro loaded for romaji conversion');
            return true;
        }
        catch (error) {
            // eslint-disable-next-line no-console
            console.error('✗ Failed to load Kuroshiro:', error);
            this.kuroshiroLoaded = false;
            this.kuroshiroLoading = false;
            return false;
        }
    }
    // Helper to load external scripts
    static loadScript(src) {
        return new Promise((resolve, reject) => {
            if (document.querySelector(`script[src="${src}"]`)) {
                resolve();
                return;
            }
            const script = document.createElement('script');
            script.src = src;
            script.onload = () => resolve();
            script.onerror = () => reject(new Error(`Failed to load script: ${src}`));
            document.head.appendChild(script);
        });
    }
    // Convert text to romaji with caching
    async convertToRomaji(text) {
        if (!text)
            return text;
        // Check cache first
        if (this.romajiCache.has(text)) {
            return this.romajiCache.get(text);
        }
        if (!this.kuroshiroLoaded) {
            const success = await this.loadKuroshiro();
            if (!success)
                return text;
        }
        try {
            const result = await this.kuroshiro.convert(text, {
                to: 'romaji',
                mode: 'spaced',
                romajiSystem: 'hepburn',
            });
            this.romajiCache.set(text, result);
            return result;
        }
        catch (error) {
            console.warn('Romaji conversion failed:', error);
            return text;
        }
    }
    // Convert syllables to romaji with proportional timing distribution
    async convertSyllablesToRomaji(syllables) {
        if (syllables.length === 0)
            return syllables;
        // Check if any syllable contains Japanese
        const hasJapanese = syllables.some(s => AmLyrics.containsJapanese(s.text));
        if (!hasJapanese)
            return syllables;
        // Extract full text and timing info
        const fullText = syllables.map(s => s.text).join('');
        const totalStart = syllables[0].timestamp;
        const totalEnd = syllables[syllables.length - 1].endtime;
        const totalDuration = totalEnd - totalStart;
        // Convert to romaji (with spaces between words)
        const romajiText = await this.convertToRomaji(fullText);
        if (romajiText === fullText)
            return syllables;
        // Split into characters, keeping track of word boundaries
        const romajiChars = romajiText.split('');
        if (romajiChars.length === 0)
            return syllables;
        // Count non-space characters for timing distribution
        const nonSpaceChars = romajiChars.filter(c => c !== ' ').length;
        if (nonSpaceChars === 0)
            return syllables;
        // Distribute timing proportionally across NON-SPACE characters only
        // Spaces get zero duration but are included for display
        const charDuration = totalDuration / nonSpaceChars;
        const newSyllables = [];
        let charIndex = 0;
        romajiChars.forEach((char) => {
            if (char === ' ') {
                // Space - add with same timestamp as previous char's endtime
                // (no duration, but displayed for word separation)
                const prevEnd = newSyllables.length > 0
                    ? newSyllables[newSyllables.length - 1].endtime
                    : totalStart;
                newSyllables.push({
                    text: ' ',
                    part: false,
                    timestamp: prevEnd,
                    endtime: prevEnd,
                });
            }
            else {
                // Regular character - gets proportional timing
                const timestamp = totalStart + charIndex * charDuration;
                const endtime = totalStart + (charIndex + 1) * charDuration;
                charIndex += 1;
                newSyllables.push({
                    text: char,
                    part: false,
                    timestamp,
                    endtime,
                });
            }
        });
        return newSyllables;
    }
    // Apply romaji conversion to all lyrics lines
    async applyRomajiConversion() {
        if (!this.lyrics)
            return;
        // eslint-disable-next-line no-console
        console.log('Applying romaji conversion to lyrics...');
        // Pre-load Kuroshiro before conversion
        const success = await this.loadKuroshiro();
        if (!success) {
            // eslint-disable-next-line no-console
            console.warn('Kuroshiro failed to load, skipping romaji conversion');
            return;
        }
        // Convert each line's syllables (process all lines in parallel)
        const conversionPromises = this.lyrics.map(async (line) => {
            // Convert main text syllables
            if (line.text && line.text.length > 0) {
                // eslint-disable-next-line no-param-reassign
                line.text = await this.convertSyllablesToRomaji(line.text);
            }
            // Convert background text syllables
            if (line.backgroundText && line.backgroundText.length > 0) {
                // eslint-disable-next-line no-param-reassign
                line.backgroundText = await this.convertSyllablesToRomaji(line.backgroundText);
            }
        });
        await Promise.all(conversionPromises);
        // eslint-disable-next-line no-console
        console.log('✓ Romaji conversion complete');
    }
    async fetchLyrics() {
        this.isLoading = true;
        this.lyrics = undefined;
        this.lyricsSource = null;
        try {
            const resolvedMetadata = await this.resolveSongMetadata();
            const isMusicIdOnlyRequest = Boolean(this.musicId) &&
                !this.songTitle &&
                !this.songArtist &&
                !this.query;
            if (resolvedMetadata?.metadata && !isMusicIdOnlyRequest) {
                const youLyResult = await AmLyrics.fetchLyricsFromYouLyPlus(resolvedMetadata.metadata);
                if (youLyResult && youLyResult.lines.length > 0) {
                    this.lyrics = youLyResult.lines;
                    this.lyricsSource = youLyResult.source ?? 'LyricsPlus (KPoe)';
                    // Store original lyrics for toggle support
                    this.originalLyrics = JSON.parse(JSON.stringify(youLyResult.lines));
                    // Apply romaji conversion if enabled
                    if (this.romaji) {
                        await this.applyRomajiConversion();
                    }
                    this.onLyricsLoaded();
                    return;
                }
            }
            this.lyrics = undefined;
            this.lyricsSource = null;
        }
        finally {
            this.isLoading = false;
        }
    }
    onLyricsLoaded() {
        this.activeLineIndices = [];
        this.activeMainWordIndices.clear();
        this.activeBackgroundWordIndices.clear();
        this.mainWordProgress.clear();
        this.backgroundWordProgress.clear();
        this.mainWordAnimations.clear();
        this.backgroundWordAnimations.clear();
        if (this.lyricsContainer) {
            this.isProgrammaticScroll = true;
            this.lyricsContainer.scrollTop = 0;
            window.setTimeout(() => {
                this.isProgrammaticScroll = false;
            }, 100);
        }
    }
    async resolveSongMetadata() {
        const metadata = {
            title: this.songTitle?.trim() ?? '',
            artist: this.songArtist?.trim() ?? '',
            album: this.songAlbum?.trim() || undefined,
            durationMs: undefined,
        };
        if (typeof this.songDurationMs === 'number' && this.songDurationMs > 0) {
            metadata.durationMs = this.songDurationMs;
        }
        else if (typeof this.duration === 'number' && this.duration > 0) {
            metadata.durationMs = this.duration;
        }
        const appleSong = null;
        let appleId = this.musicId;
        let catalogIsrc;
        if (this.query &&
            (!metadata.title || !metadata.artist || !metadata.album)) {
            const parsed = AmLyrics.parseQueryMetadata(this.query);
            if (parsed) {
                if (!metadata.title && parsed.title) {
                    metadata.title = parsed.title;
                }
                if (!metadata.artist && parsed.artist) {
                    metadata.artist = parsed.artist;
                }
                if (!metadata.album && parsed.album) {
                    metadata.album = parsed.album;
                }
            }
        }
        let catalogResult = null;
        if (this.query && (!metadata.title || !metadata.artist)) {
            catalogResult = await AmLyrics.searchLyricsPlusCatalog(this.query);
            if (catalogResult) {
                if (!metadata.title && catalogResult.title) {
                    metadata.title = catalogResult.title;
                }
                if (!metadata.artist && catalogResult.artist) {
                    metadata.artist = catalogResult.artist;
                }
                if (!metadata.album && catalogResult.album) {
                    metadata.album = catalogResult.album;
                }
                if (metadata.durationMs == null &&
                    typeof catalogResult.durationMs === 'number' &&
                    catalogResult.durationMs > 0) {
                    metadata.durationMs = catalogResult.durationMs;
                }
                if (!appleId && catalogResult.id?.appleMusic) {
                    appleId = catalogResult.id.appleMusic;
                }
                if (!catalogIsrc && catalogResult.isrc) {
                    catalogIsrc = catalogResult.isrc;
                }
            }
        }
        const trimmedTitle = metadata.title?.trim() ?? '';
        const trimmedArtist = metadata.artist?.trim() ?? '';
        const trimmedAlbum = metadata.album?.trim();
        const sanitizedDuration = typeof metadata.durationMs === 'number' &&
            Number.isFinite(metadata.durationMs) &&
            metadata.durationMs > 0
            ? Math.round(metadata.durationMs)
            : undefined;
        const finalMetadata = trimmedTitle && trimmedArtist
            ? {
                title: trimmedTitle,
                artist: trimmedArtist,
                album: trimmedAlbum || undefined,
                durationMs: sanitizedDuration,
            }
            : undefined;
        return {
            metadata: finalMetadata,
            appleId,
            appleSong,
            catalogIsrc,
        };
    }
    static parseQueryMetadata(rawQuery) {
        const trimmed = rawQuery?.trim();
        if (!trimmed)
            return null;
        const result = {};
        const hyphenSplit = trimmed.split(/\s[-–—]\s/);
        if (hyphenSplit.length >= 2) {
            const [rawTitle, ...rest] = hyphenSplit;
            const rawArtist = rest.join(' - ');
            const titleCandidate = rawTitle.trim();
            const artistCandidate = rawArtist.trim();
            if (titleCandidate && artistCandidate) {
                result.title = titleCandidate;
                result.artist = artistCandidate;
                return result;
            }
        }
        const bySplit = trimmed.split(/\s+[bB]y\s+/);
        if (bySplit.length === 2) {
            const [maybeTitle, maybeArtist] = bySplit.map(part => part.trim());
            if (maybeTitle && maybeArtist) {
                result.title = maybeTitle;
                result.artist = maybeArtist;
                return result;
            }
        }
        return null;
    }
    static async searchLyricsPlusCatalog(searchTerm) {
        const trimmedQuery = searchTerm?.trim();
        if (!trimmedQuery)
            return null;
        for (const base of KPOE_SERVERS) {
            const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
            const url = `${normalizedBase}/v1/songlist/search?q=${encodeURIComponent(trimmedQuery)}`;
            try {
                // eslint-disable-next-line no-await-in-loop
                const response = await fetch(url);
                if (response.ok) {
                    // eslint-disable-next-line no-await-in-loop
                    const payload = await response.json();
                    let results = [];
                    const typedPayload = payload;
                    if (Array.isArray(typedPayload?.results)) {
                        results = typedPayload.results;
                    }
                    else if (Array.isArray(payload)) {
                        results = payload;
                    }
                    if (results.length > 0) {
                        const primary = results.find((item) => item?.id && item.id.appleMusic);
                        return (primary ?? results[0]);
                    }
                }
            }
            catch (error) {
                // Ignore and try next server
            }
        }
        return null;
    }
    static async fetchLyricsFromYouLyPlus(metadata) {
        const title = metadata.title?.trim();
        const artist = metadata.artist?.trim();
        if (!title || !artist) {
            return null;
        }
        const params = new URLSearchParams({ title, artist });
        if (metadata.album) {
            params.append('album', metadata.album);
        }
        if (metadata.durationMs && metadata.durationMs > 0) {
            params.append('duration', Math.round(metadata.durationMs / 1000).toString());
        }
        params.append('source', DEFAULT_KPOE_SOURCE_ORDER);
        for (const base of KPOE_SERVERS) {
            const normalizedBase = base.endsWith('/') ? base.slice(0, -1) : base;
            const url = `${normalizedBase}/v2/lyrics/get?${params.toString()}`;
            let payload = null;
            try {
                // eslint-disable-next-line no-await-in-loop
                const response = await fetch(url);
                if (response.ok) {
                    // eslint-disable-next-line no-await-in-loop
                    payload = await response.json();
                }
            }
            catch (error) {
                payload = null;
            }
            if (payload) {
                const lines = AmLyrics.convertKPoeLyrics(payload);
                if (lines && lines.length > 0) {
                    const sourceLabel = payload?.metadata?.source ||
                        payload?.metadata?.provider ||
                        'LyricsPlus (KPoe)';
                    return { lines, source: sourceLabel };
                }
            }
        }
        return null;
    }
    static convertKPoeLyrics(payload) {
        if (!payload) {
            return null;
        }
        let rawLyrics = null;
        if (Array.isArray(payload?.lyrics)) {
            rawLyrics = payload.lyrics;
        }
        else if (Array.isArray(payload?.data?.lyrics)) {
            rawLyrics = payload.data.lyrics;
        }
        else if (Array.isArray(payload?.data)) {
            rawLyrics = payload.data;
        }
        if (!rawLyrics || rawLyrics.length === 0) {
            return null;
        }
        const sanitizedEntries = rawLyrics.filter((item) => Boolean(item));
        const lines = [];
        const isLineType = payload.type === 'Line';
        // Convert metadata.agents to alignment map
        const agents = payload.metadata?.agents ?? {};
        const agentEntries = Object.entries(agents);
        const singerAlignmentMap = {};
        if (agentEntries.length > 0) {
            agentEntries.sort((a, b) => a[0].localeCompare(b[0]));
            const personAgents = agentEntries.filter(([_, agentData]) => agentData.type === 'person');
            const personIndexMap = new Map();
            personAgents.forEach(([agentKey], personIndex) => {
                personIndexMap.set(agentKey, personIndex);
            });
            agentEntries.forEach(([agentKey, agentData]) => {
                if (agentData.type === 'group') {
                    singerAlignmentMap[agentKey] = 'start';
                }
                else if (agentData.type === 'other') {
                    singerAlignmentMap[agentKey] = 'end';
                }
                else if (agentData.type === 'person') {
                    const personIndex = personIndexMap.get(agentKey);
                    if (personIndex !== undefined) {
                        singerAlignmentMap[agentKey] =
                            personIndex % 2 === 0 ? 'start' : 'end';
                    }
                }
            });
        }
        for (const entry of sanitizedEntries) {
            const start = Number(entry.time);
            const duration = Number(entry.duration);
            // Determine alignment
            let alignment;
            const singerId = entry.element?.singer;
            if (singerId && singerAlignmentMap[singerId]) {
                alignment = singerAlignmentMap[singerId];
            }
            const lineText = typeof entry.text === 'string' ? entry.text : '';
            const lineStart = AmLyrics.toMilliseconds(entry.time);
            const lineDuration = AmLyrics.toMilliseconds(entry.duration);
            const explicitEnd = AmLyrics.toMilliseconds(entry.endTime);
            const lineEnd = explicitEnd || lineStart + (lineDuration || 0);
            const syllabus = Array.isArray(entry.syllabus)
                ? entry.syllabus.filter((s) => Boolean(s))
                : [];
            const mainSyllables = [];
            const backgroundSyllables = [];
            if (!isLineType && syllabus.length > 0) {
                for (const syl of syllabus) {
                    const sylStart = AmLyrics.toMilliseconds(syl.time, lineStart);
                    const sylDuration = AmLyrics.toMilliseconds(syl.duration);
                    const sylEnd = sylDuration > 0 ? sylStart + sylDuration : lineEnd;
                    const syllable = {
                        text: typeof syl.text === 'string' ? syl.text : '',
                        part: Boolean(syl.part),
                        timestamp: sylStart,
                        endtime: sylEnd,
                    };
                    if (syl.isBackground) {
                        backgroundSyllables.push(syllable);
                    }
                    else {
                        mainSyllables.push(syllable);
                    }
                }
            }
            if (mainSyllables.length === 0 && lineText) {
                mainSyllables.push({
                    text: lineText,
                    part: false,
                    timestamp: lineStart,
                    endtime: lineEnd || lineStart,
                });
            }
            const hasWordSync = mainSyllables.length > 0 || backgroundSyllables.length > 0;
            const lineResult = {
                text: mainSyllables,
                background: backgroundSyllables.length > 0,
                backgroundText: backgroundSyllables,
                oppositeTurn: Array.isArray(entry.element)
                    ? entry.element.includes('opposite') ||
                        entry.element.includes('right')
                    : false,
                timestamp: lineStart,
                endtime: start + duration,
                isWordSynced: hasWordSync,
                alignment,
                songPart: entry.element?.songPart,
            };
            lines.push(lineResult);
        }
        return lines;
    }
    static toMilliseconds(value, fallback = 0) {
        const num = Number(value);
        if (!Number.isFinite(num) || Number.isNaN(num)) {
            return fallback;
        }
        if (!Number.isInteger(num)) {
            return Math.round(num * 1000);
        }
        return Math.max(0, Math.round(num));
    }
    firstUpdated() {
        // Set up scroll event listener for user scroll detection
        if (this.lyricsContainer) {
            this.lyricsContainer.addEventListener('scroll', this.handleUserScroll.bind(this), { passive: true });
        }
    }
    updated(changedProperties) {
        // Handle duration reset (-1 stops playback and resets currentTime to 0)
        if (changedProperties.has('duration') && this.duration === -1) {
            this.currentTime = 0;
            this.activeLineIndices = [];
            this.activeMainWordIndices.clear();
            this.activeBackgroundWordIndices.clear();
            this.mainWordProgress.clear();
            this.backgroundWordProgress.clear();
            this.mainWordAnimations.clear();
            this.backgroundWordAnimations.clear();
            this.isUserScrolling = false;
            // Cancel any running animations
            if (this.animationFrameId) {
                cancelAnimationFrame(this.animationFrameId);
                this.animationFrameId = undefined;
            }
            // Clear user scroll timeout
            if (this.userScrollTimeoutId) {
                clearTimeout(this.userScrollTimeoutId);
                this.userScrollTimeoutId = undefined;
            }
            // Scroll to top
            if (this.lyricsContainer) {
                this.lyricsContainer.scrollTop = 0;
            }
            return; // Exit early, don't process other changes
        }
        // Handle romaji toggle
        if (changedProperties.has('romaji') && this.lyrics && !this.isRomajiConverting) {
            if (this.romaji) {
                // Turning ON: Store original and convert
                if (!this.originalLyrics || this.originalLyrics.length === 0) {
                    this.originalLyrics = JSON.parse(JSON.stringify(this.lyrics));
                }
                this.isRomajiConverting = true;
                this.applyRomajiConversion().then(() => {
                    this.isRomajiConverting = false;
                    this.requestUpdate();
                });
            }
            else if (this.originalLyrics && this.originalLyrics.length > 0) {
                // Turning OFF: Restore original Japanese
                this.lyrics = JSON.parse(JSON.stringify(this.originalLyrics));
                this.requestUpdate();
            }
        }
        if ((changedProperties.has('query') ||
            changedProperties.has('musicId') ||
            changedProperties.has('isrc') ||
            changedProperties.has('songTitle') ||
            changedProperties.has('songArtist') ||
            changedProperties.has('songAlbum') ||
            changedProperties.has('songDurationMs')) &&
            !changedProperties.has('currentTime')) {
            this.fetchLyrics();
        }
        if (changedProperties.has('currentTime') && this.lyrics) {
            const oldTime = changedProperties.get('currentTime') ?? 0;
            const timeDiff = Math.abs(this.currentTime - oldTime);
            const newActiveLines = this.findActiveLineIndices(this.currentTime);
            // Reset animation if active lines change or if we skip time.
            // A threshold of 0.5s (500ms) is used to detect a "skip".
            const linesChanged = !AmLyrics.arraysEqual(newActiveLines, this.activeLineIndices);
            if (linesChanged || timeDiff > 0.5) {
                this.startAnimationFromTime(this.currentTime);
            }
            // For small, continuous updates, we do nothing and let the animation loop handle it.
        }
        if (this.autoScroll &&
            !this.isUserScrolling &&
            changedProperties.has('activeLineIndices') &&
            this.activeLineIndices.length > 0) {
            this.scrollToActiveLine();
        }
        // Smoothly scroll to the indicator when entering a gap
        const instrumental = this.findInstrumentalGapAt(this.currentTime);
        const idx = instrumental ? instrumental.insertBeforeIndex : null;
        if (this.autoScroll && !this.isUserScrolling) {
            if (idx !== null && idx !== this.lastInstrumentalIndex) {
                this.scrollToInstrumental(idx);
                this.lastInstrumentalIndex = idx;
            }
            else if (idx === null && this.lastInstrumentalIndex !== null) {
                // Gap ended — gently scroll to the line that begins now
                this.scrollToInstrumental(this.lastInstrumentalIndex);
                this.lastInstrumentalIndex = null;
            }
        }
    }
    static arraysEqual(a, b) {
        return a.length === b.length && a.every((val, i) => val === b[i]);
    }
    handleUserScroll() {
        // Ignore programmatic scrolls
        if (this.isProgrammaticScroll) {
            return;
        }
        // Mark that user is currently scrolling
        this.isUserScrolling = true;
        // Clear any existing timeout
        if (this.userScrollTimeoutId) {
            clearTimeout(this.userScrollTimeoutId);
        }
        // Set timeout to re-enable auto-scroll after 2 seconds of no scrolling
        this.userScrollTimeoutId = window.setTimeout(() => {
            this.isUserScrolling = false;
            this.userScrollTimeoutId = undefined;
            // Optionally scroll back to current active line when re-enabling auto-scroll
            if (this.activeLineIndices.length > 0) {
                this.scrollToActiveLine();
            }
        }, 2000);
    }
    findActiveLineIndices(time) {
        if (!this.lyrics)
            return [];
        const activeLines = [];
        for (let i = 0; i < this.lyrics.length; i += 1) {
            if (time >= this.lyrics[i].timestamp && time <= this.lyrics[i].endtime) {
                activeLines.push(i);
            }
        }
        return activeLines;
    }
    findInstrumentalGapAt(time) {
        if (!this.lyrics || this.lyrics.length === 0)
            return null;
        // Start-of-song gap: from 0 to first line timestamp
        const first = this.lyrics[0];
        if (time >= 0 && time < first.timestamp) {
            const gapStart = 0;
            const gapEnd = first.timestamp;
            if (gapEnd - gapStart >= INSTRUMENTAL_THRESHOLD_MS) {
                return { insertBeforeIndex: 0, gapStart, gapEnd };
            }
            return null;
        }
        // Find consecutive pair (i, i+1) that bounds the current time
        for (let i = 0; i < this.lyrics.length - 1; i += 1) {
            const curr = this.lyrics[i];
            const next = this.lyrics[i + 1];
            const gapStart = curr.endtime;
            const gapEnd = next.timestamp;
            if (time > gapStart && time < gapEnd) {
                if (gapEnd - gapStart >= INSTRUMENTAL_THRESHOLD_MS) {
                    return { insertBeforeIndex: i + 1, gapStart, gapEnd };
                }
                return null;
            }
        }
        return null;
    }
    startAnimationFromTime(time) {
        if (this.animationFrameId) {
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = undefined;
        }
        if (!this.lyrics)
            return;
        const activeLineIndices = this.findActiveLineIndices(time);
        this.activeLineIndices = activeLineIndices;
        // Clear previous state
        this.activeMainWordIndices.clear();
        this.activeBackgroundWordIndices.clear();
        this.mainWordAnimations.clear();
        this.backgroundWordAnimations.clear();
        this.mainWordProgress.clear();
        this.backgroundWordProgress.clear();
        if (activeLineIndices.length === 0) {
            return;
        }
        // Set up animations for each active line
        for (const lineIndex of activeLineIndices) {
            const line = this.lyrics[lineIndex];
            // Find main word based on the reset time
            let mainWordIdx = -1;
            for (let i = 0; i < line.text.length; i += 1) {
                if (time >= line.text[i].timestamp && time <= line.text[i].endtime) {
                    mainWordIdx = i;
                    break;
                }
            }
            this.activeMainWordIndices.set(lineIndex, mainWordIdx);
            // Find background word based on the reset time
            let backWordIdx = -1;
            if (line.backgroundText) {
                for (let i = 0; i < line.backgroundText.length; i += 1) {
                    if (time >= line.backgroundText[i].timestamp &&
                        time <= line.backgroundText[i].endtime) {
                        backWordIdx = i;
                        break;
                    }
                }
            }
            this.activeBackgroundWordIndices.set(lineIndex, backWordIdx);
        }
        // With the state correctly set, configure the animation parameters
        this.setupAnimations();
        // Start the animation loop
        if (this.interpolate) {
            this.animateProgress();
        }
    }
    updateActiveLineAndWords() {
        if (!this.lyrics)
            return;
        const activeLineIndices = this.findActiveLineIndices(this.currentTime);
        this.activeLineIndices = activeLineIndices;
        // Clear previous state
        this.activeMainWordIndices.clear();
        this.activeBackgroundWordIndices.clear();
        for (const lineIdx of activeLineIndices) {
            const line = this.lyrics[lineIdx];
            let mainWordIdx = -1;
            for (let i = 0; i < line.text.length; i += 1) {
                if (this.currentTime >= line.text[i].timestamp &&
                    this.currentTime <= line.text[i].endtime) {
                    mainWordIdx = i;
                    break;
                }
            }
            this.activeMainWordIndices.set(lineIdx, mainWordIdx);
            let backWordIdx = -1;
            if (line.backgroundText) {
                for (let i = 0; i < line.backgroundText.length; i += 1) {
                    if (this.currentTime >= line.backgroundText[i].timestamp &&
                        this.currentTime <= line.backgroundText[i].endtime) {
                        backWordIdx = i;
                        break;
                    }
                }
            }
            this.activeBackgroundWordIndices.set(lineIdx, backWordIdx);
        }
    }
    setupAnimations() {
        if (this.activeLineIndices.length === 0 || !this.lyrics) {
            this.mainWordAnimations.clear();
            this.backgroundWordAnimations.clear();
            return;
        }
        for (const lineIndex of this.activeLineIndices) {
            const line = this.lyrics[lineIndex];
            const mainWordIndex = this.activeMainWordIndices.get(lineIndex) ?? -1;
            const backgroundWordIndex = this.activeBackgroundWordIndices.get(lineIndex) ?? -1;
            // Main word animation
            if (mainWordIndex !== -1) {
                const word = line.text[mainWordIndex];
                const wordDuration = word.endtime - word.timestamp;
                const elapsedInWord = this.currentTime - word.timestamp;
                this.mainWordAnimations.set(lineIndex, {
                    startTime: performance.now() - elapsedInWord,
                    duration: wordDuration,
                });
            }
            else {
                this.mainWordAnimations.set(lineIndex, { startTime: 0, duration: 0 });
            }
            // Background word animation
            if (backgroundWordIndex !== -1 && line.backgroundText) {
                const word = line.backgroundText[backgroundWordIndex];
                const wordDuration = word.endtime - word.timestamp;
                const elapsedInWord = this.currentTime - word.timestamp;
                this.backgroundWordAnimations.set(lineIndex, {
                    startTime: performance.now() - elapsedInWord,
                    duration: wordDuration,
                });
            }
            else {
                this.backgroundWordAnimations.set(lineIndex, {
                    startTime: 0,
                    duration: 0,
                });
            }
        }
    }
    handleLineClick(line) {
        const event = new CustomEvent('line-click', {
            detail: {
                timestamp: line.timestamp,
            },
            bubbles: true,
            composed: true,
        });
        this.dispatchEvent(event);
    }
    static getBackgroundTextPlacement(line) {
        if (!line.backgroundText ||
            line.backgroundText.length === 0 ||
            line.text.length === 0) {
            return 'after'; // Default to after if no comparison is possible
        }
        // Compare the start times of the first syllables
        const mainTextStartTime = line.text[0].timestamp;
        const backgroundTextStartTime = line.backgroundText[0].timestamp;
        return backgroundTextStartTime < mainTextStartTime ? 'before' : 'after';
    }
    scrollToActiveLine() {
        if (!this.lyricsContainer || this.activeLineIndices.length === 0) {
            return;
        }
        // Scroll to the first active line
        const firstActiveLineIndex = Math.min(...this.activeLineIndices);
        const activeLineElement = this.lyricsContainer.querySelector(`.lyrics-line:nth-child(${firstActiveLineIndex + 1})`);
        if (activeLineElement) {
            const containerHeight = this.lyricsContainer.clientHeight;
            const lineTop = activeLineElement.offsetTop;
            const lineHeight = activeLineElement.clientHeight;
            // Check if the line has background text placed before the main text
            const hasBackgroundBefore = activeLineElement.querySelector('.background-text.before');
            // Calculate the offset to center the main text content, accounting for background text placement
            let offsetAdjustment = 0;
            if (hasBackgroundBefore) {
                const backgroundElement = hasBackgroundBefore;
                offsetAdjustment = backgroundElement.clientHeight / 2; // Adjust to focus on main content
            }
            const top = lineTop - containerHeight / 2 + lineHeight / 2 - offsetAdjustment;
            // Use requestAnimationFrame for smoother iOS performance
            requestAnimationFrame(() => {
                this.isProgrammaticScroll = true;
                this.lyricsContainer?.scrollTo({ top, behavior: 'smooth' });
                // Reset the flag after a short delay to allow the scroll to complete
                setTimeout(() => {
                    this.isProgrammaticScroll = false;
                }, 100);
            });
        }
    }
    scrollToInstrumental(insertBeforeIndex) {
        if (!this.lyricsContainer)
            return;
        const target = this.lyricsContainer.querySelector(`.lyrics-line:nth-child(${insertBeforeIndex + 1})`);
        if (target) {
            const containerHeight = this.lyricsContainer.clientHeight;
            const lineTop = target.offsetTop;
            const lineHeight = target.clientHeight;
            // Check if the target line has background text placed before the main text
            const hasBackgroundBefore = target.querySelector('.background-text.before');
            // Calculate the offset to center the main text content, accounting for background text placement
            let offsetAdjustment = 0;
            if (hasBackgroundBefore) {
                const backgroundElement = hasBackgroundBefore;
                offsetAdjustment = backgroundElement.clientHeight / 2; // Adjust to focus on main content
            }
            const top = lineTop - containerHeight / 2 + lineHeight / 2 - offsetAdjustment;
            // Use requestAnimationFrame for smoother iOS performance
            requestAnimationFrame(() => {
                this.isProgrammaticScroll = true;
                this.lyricsContainer?.scrollTo({ top, behavior: 'smooth' });
                // Reset the flag after a short delay to allow the scroll to complete
                setTimeout(() => {
                    this.isProgrammaticScroll = false;
                }, 100);
            });
        }
    }
    animateProgress() {
        const now = performance.now();
        let running = false;
        if (!this.lyrics || this.activeLineIndices.length === 0) {
            if (this.animationFrameId) {
                cancelAnimationFrame(this.animationFrameId);
                this.animationFrameId = undefined;
            }
            return;
        }
        // Process each active line
        for (const lineIndex of this.activeLineIndices) {
            const line = this.lyrics[lineIndex];
            const mainWordAnimation = this.mainWordAnimations.get(lineIndex);
            // Main text animation
            if (mainWordAnimation && mainWordAnimation.duration > 0) {
                const elapsed = now - mainWordAnimation.startTime;
                if (elapsed >= 0) {
                    const progress = Math.min(1, elapsed / mainWordAnimation.duration);
                    this.mainWordProgress.set(lineIndex, progress);
                    if (progress < 1) {
                        running = true;
                    }
                    else {
                        // Word animation finished. Look for the next word in the same line.
                        const currentMainWordIndex = this.activeMainWordIndices.get(lineIndex) ?? -1;
                        const nextWordIndex = currentMainWordIndex + 1;
                        if (currentMainWordIndex !== -1 &&
                            nextWordIndex < line.text.length) {
                            const currentWord = line.text[currentMainWordIndex];
                            const nextWord = line.text[nextWordIndex];
                            this.activeMainWordIndices.set(lineIndex, nextWordIndex);
                            const gap = nextWord.timestamp - currentWord.endtime;
                            const nextWordDuration = nextWord.endtime - nextWord.timestamp;
                            this.mainWordAnimations.set(lineIndex, {
                                startTime: performance.now() + gap,
                                duration: nextWordDuration,
                            });
                            running = true;
                        }
                        else {
                            this.mainWordAnimations.set(lineIndex, {
                                startTime: 0,
                                duration: 0,
                            });
                        }
                    }
                }
                else {
                    // Waiting in a gap
                    this.mainWordProgress.set(lineIndex, 0);
                    running = true;
                }
            }
            // Background text animation
            const backgroundWordAnimation = this.backgroundWordAnimations.get(lineIndex);
            if (backgroundWordAnimation && backgroundWordAnimation.duration > 0) {
                const elapsed = now - backgroundWordAnimation.startTime;
                if (elapsed >= 0) {
                    const progress = Math.min(1, elapsed / backgroundWordAnimation.duration);
                    this.backgroundWordProgress.set(lineIndex, progress);
                    if (progress < 1) {
                        running = true;
                    }
                    else {
                        // Word animation finished. Look for the next word in the same line.
                        const currentBackgroundWordIndex = this.activeBackgroundWordIndices.get(lineIndex) ?? -1;
                        if (line.backgroundText &&
                            currentBackgroundWordIndex !== -1 &&
                            currentBackgroundWordIndex < line.backgroundText.length - 1) {
                            const nextWordIndex = currentBackgroundWordIndex + 1;
                            const currentWord = line.backgroundText[currentBackgroundWordIndex];
                            const nextWord = line.backgroundText[nextWordIndex];
                            this.activeBackgroundWordIndices.set(lineIndex, nextWordIndex);
                            const gap = nextWord.timestamp - currentWord.endtime;
                            const nextWordDuration = nextWord.endtime - nextWord.timestamp;
                            this.backgroundWordAnimations.set(lineIndex, {
                                startTime: performance.now() + gap,
                                duration: nextWordDuration,
                            });
                            running = true;
                        }
                        else {
                            this.backgroundWordAnimations.set(lineIndex, {
                                startTime: 0,
                                duration: 0,
                            });
                        }
                    }
                }
                else {
                    // Waiting in a gap
                    this.backgroundWordProgress.set(lineIndex, 0);
                    running = true;
                }
            }
        }
        if (running) {
            this.animationFrameId = requestAnimationFrame(this.animateProgress.bind(this));
        }
        else if (this.animationFrameId) {
            // Stop animation if no words are running
            cancelAnimationFrame(this.animationFrameId);
            this.animationFrameId = undefined;
        }
    }
    generateLRC() {
        if (!this.lyrics)
            return '';
        let lrc = '';
        // Add metadata if available
        if (this.songTitle)
            lrc += `[ti:${this.songTitle}]\n`;
        if (this.songArtist)
            lrc += `[ar:${this.songArtist}]\n`;
        if (this.songAlbum)
            lrc += `[al:${this.songAlbum}]\n`;
        if (this.lyricsSource)
            lrc += `[re:${this.lyricsSource}]\n`;
        for (const line of this.lyrics) {
            if (line.text && line.text.length > 0) {
                const timestamp = AmLyrics.formatTimestampLRC(line.timestamp);
                // Construct line text from syllables
                const lineText = line.text
                    .map(s => s.text)
                    .join('')
                    .trim();
                lrc += `[${timestamp}]${lineText}\n`;
            }
        }
        return lrc;
    }
    generateTTML() {
        if (!this.lyrics)
            return '';
        // Basic TTML structure
        let ttml = '<?xml version="1.0" encoding="UTF-8"?>\n';
        ttml +=
            '<tt xmlns="http://www.w3.org/ns/ttml" xmlns:itunes="http://music.apple.com/lyrics">\n';
        ttml += '  <body>\n';
        let currentPart;
        for (let i = 0; i < this.lyrics.length; i += 1) {
            const line = this.lyrics[i];
            const part = line.songPart;
            // If part changed (or first line), start new div
            if (part !== currentPart || i === 0) {
                if (i > 0) {
                    ttml += '    </div>\n';
                }
                currentPart = part;
                if (currentPart) {
                    ttml += `    <div itunes:song-part="${currentPart}">\n`;
                }
                else {
                    ttml += '    <div>\n';
                }
            }
            // For TTML, we can represent syllables as spans if word-synced
            const begin = AmLyrics.formatTimestampTTML(line.timestamp);
            const end = AmLyrics.formatTimestampTTML(line.endtime);
            ttml += `      <p begin="${begin}" end="${end}">\n`;
            for (const word of line.text) {
                const wBegin = AmLyrics.formatTimestampTTML(word.timestamp);
                const wEnd = AmLyrics.formatTimestampTTML(word.endtime);
                // Escape special characters in text
                const text = word.text
                    .replace(/&/g, '&amp;')
                    .replace(/</g, '&lt;')
                    .replace(/>/g, '&gt;');
                ttml += `        <span begin="${wBegin}" end="${wEnd}">${text}</span>\n`;
            }
            ttml += '      </p>\n';
        }
        if (this.lyrics.length > 0) {
            ttml += '    </div>\n';
        }
        ttml += '  </body>\n';
        ttml += '</tt>';
        return ttml;
    }
    static formatTimestampLRC(ms) {
        const totalSeconds = ms / 1000;
        const minutes = Math.floor(totalSeconds / 60);
        const seconds = Math.floor(totalSeconds % 60);
        const hundredths = Math.floor((ms % 1000) / 10);
        const pad = (n) => n.toString().padStart(2, '0');
        return `${pad(minutes)}:${pad(seconds)}.${pad(hundredths)}`;
    }
    static formatTimestampTTML(ms) {
        // TTML standard format: HH:MM:SS.mmm
        const totalSeconds = ms / 1000;
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = Math.floor(totalSeconds % 60);
        const milliseconds = Math.floor(ms % 1000);
        const pad = (n, width = 2) => n.toString().padStart(width, '0');
        return `${pad(hours)}:${pad(minutes)}:${pad(seconds)}.${pad(milliseconds, 3)}`;
    }
    downloadLyrics() {
        if (!this.lyrics || this.lyrics.length === 0)
            return;
        // Determine format: TTML if ANY line is word-synced, else LRC
        const isWordSynced = this.lyrics.some(l => l.isWordSynced !== false);
        let content = '';
        let extension = this.downloadFormat;
        if (extension === 'auto') {
            extension = isWordSynced ? 'ttml' : 'lrc';
        }
        let mimeType = '';
        if (extension === 'ttml') {
            content = this.generateTTML();
            mimeType = 'application/xml';
        }
        else {
            content = this.generateLRC();
            mimeType = 'text/plain';
        }
        if (!content)
            return;
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        const filename = this.songTitle
            ? `${this.songTitle}${this.songArtist ? ` - ${this.songArtist}` : ''}.${extension}`
            : `lyrics.${extension}`;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }
    render() {
        if (this.fontFamily) {
            this.style.fontFamily = this.fontFamily;
        }
        // Set both old internal CSS variables (for backward compatibility)
        // and new public CSS variables (which take precedence)
        this.style.setProperty('--hover-background-color', this.hoverBackgroundColor);
        this.style.setProperty('--highlight-color', this.highlightColor);
        const sourceLabel = this.lyricsSource ?? 'Unavailable';
        const renderContent = () => {
            if (this.isLoading) {
                // Render stylized skeleton lines
                return x `
          <div class="skeleton-line"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-line"></div>
          <div class="skeleton-line"></div>
        `;
            }
            if (!this.lyrics || this.lyrics.length === 0) {
                return x `<div class="no-lyrics">No lyrics found.</div>`;
            }
            const instrumental = this.findInstrumentalGapAt(this.currentTime);
            return this.lyrics.map((line, lineIndex) => {
                const isLineActive = this.activeLineIndices.includes(lineIndex);
                const bgIsPlayingNow = line.backgroundText && line.backgroundText.length > 0
                    ? line.backgroundText.some(syl => this.currentTime >= syl.timestamp &&
                        this.currentTime <= syl.endtime)
                    : false;
                const backgroundPlacement = AmLyrics.getBackgroundTextPlacement(line);
                const shouldShowBackground = line.backgroundText &&
                    line.backgroundText.length > 0 &&
                    (isLineActive || bgIsPlayingNow);
                // Create background text element
                const backgroundTextElement = shouldShowBackground
                    ? x `<span class="background-text ${backgroundPlacement}">
              ${line.backgroundText.map((syllable, wordIndex) => {
                        const activeBackgroundWordIndex = this.activeBackgroundWordIndices.get(lineIndex) ?? -1;
                        const isWordActive = isLineActive && wordIndex === activeBackgroundWordIndex;
                        const isWordPassed = isLineActive &&
                            (wordIndex < activeBackgroundWordIndex ||
                                (activeBackgroundWordIndex === -1 &&
                                    this.currentTime > syllable.endtime));
                        let progress = 0;
                        if (isWordActive) {
                            progress = this.interpolate
                                ? (this.backgroundWordProgress.get(lineIndex) ?? 0)
                                : 1;
                        }
                        else if (isWordPassed) {
                            progress = 1;
                        }
                        return x `<span
                  class="progress-text"
                  style="--line-progress: ${progress *
                            100}%; margin-right: 0; --transition-style: ${isLineActive
                            ? 'all'
                            : 'color'}"
                  >${syllable.text}</span
                >`;
                    })}
            </span>`
                    : '';
                // Create main text element
                const mainTextElement = x `<span>
          ${line.text.map((syllable, wordIndex) => {
                    const activeMainWordIndex = this.activeMainWordIndices.get(lineIndex) ?? -1;
                    const isWordActive = isLineActive && wordIndex === activeMainWordIndex;
                    const isWordPassed = isLineActive &&
                        (wordIndex < activeMainWordIndex ||
                            (activeMainWordIndex === -1 &&
                                this.currentTime > syllable.endtime));
                    let progress = 0;
                    if (isWordActive) {
                        if (line.isWordSynced === false) {
                            progress = 1;
                        }
                        else {
                            progress = this.interpolate
                                ? (this.mainWordProgress.get(lineIndex) ?? 0)
                                : 1;
                        }
                    }
                    else if (isWordPassed) {
                        progress = 1;
                    }
                    return x `<span
              class="progress-text"
              style="--line-progress: ${progress *
                        100}%; margin-right: 0; --transition-style: ${isLineActive
                        ? 'all'
                        : 'color'}"
              >${syllable.text}</span
            >`;
                })}
        </span>`;
                let maybeInstrumentalBlock = null;
                if (instrumental && instrumental.insertBeforeIndex === lineIndex) {
                    const remainingSeconds = Math.max(0, Math.ceil((instrumental.gapEnd - this.currentTime) / 1000));
                    if (remainingSeconds > 0) {
                        maybeInstrumentalBlock = x `<div
              class="instrumental-line"
              aria-label="Instrumental gap"
            >
              <span class="instrumental-duration">${remainingSeconds}s</span>
            </div>`;
                    }
                }
                return x `
          ${maybeInstrumentalBlock}
          <div
            class="lyrics-line ${line.oppositeTurn
                    ? 'opposite-turn'
                    : ''} ${isLineActive ? 'active-line' : ''} ${line.alignment ===
                    'end'
                    ? 'singer-right'
                    : 'singer-left'}"
            @click=${() => this.handleLineClick(line)}
            tabindex="0"
            @keydown=${(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        this.handleLineClick(line);
                    }
                }}
          >
            ${backgroundPlacement === 'before' ? backgroundTextElement : ''}
            ${mainTextElement}
            ${backgroundPlacement === 'after' ? backgroundTextElement : ''}
          </div>
        `;
            });
        };
        return x `
      <div class="lyrics-container">
        ${!this.isLoading && this.lyrics && this.lyrics.length > 0
            ? x `
              <div class="lyrics-header">
                <select
                  class="format-select"
                  @change=${(e) => {
                this.downloadFormat = e.target
                    .value;
            }}
                  .value=${this.downloadFormat}
                  @click=${(e) => e.stopPropagation()}
                >
                  <option value="auto">Auto</option>
                  <option value="lrc">LRC</option>
                  <option value="ttml">TTML</option>
                </select>
                <button
                  class="download-button"
                  @click=${this.downloadLyrics}
                  title="Download Lyrics"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    class="lucide lucide-download-icon lucide-download"
                  >
                    <path d="M12 15V3" />
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                    <path d="m7 10 5 5 5-5" />
                  </svg>
                </button>
              </div>
            `
            : ''}
        ${renderContent()}
        ${!this.isLoading
            ? x `
            <footer class="lyrics-footer">
              <div class="footer-content">
                <span class="source-info">Source: ${sourceLabel}</span>
                <span class="version-info">
                  v${VERSION} •
                  
                    <a href="https://github.com/uimaxbai/apple-music-web-components"
                    target="_blank"
                    rel="noopener noreferrer"
                    >Star me on GitHub</a
                  >
                </span>
              </div>
            </footer>
          `
            : ''}
      </div>
    `;
    }
};
AmLyrics$1.styles = i$3 `
    :host {
      display: block;
      font-family:
        -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu,
        Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
      background: transparent;
      height: 100%;
      overflow: hidden; /* Ensure the host doesn't show scrollbars */
    }

    .lyrics-container {
      padding: 20px;
      border-radius: 8px;
      background-color: transparent;
      width: 100%;
      height: 100%;
      max-height: 100vh; /* Ensure it doesn't exceed viewport height */
      overflow-y: auto;
      scroll-behavior: smooth;
      -webkit-overflow-scrolling: touch; /* iOS smooth scrolling */
      box-sizing: border-box; /* Include padding in height calculation */
    }

    .lyrics-line {
      margin: 10px 0;
      padding: 10px;
      border-radius: 5px;
      transition: all 0.3s ease-in-out;
      text-align: left; /* Default to left */
      cursor: pointer;
      position: relative;
      font-size: 2em; /* Increased font size */
      color: #888; /* Default text color to gray */
      word-wrap: break-word;
      overflow-wrap: break-word;
      display: flex;
      flex-direction: column; /* Allow reordering of main and background text */
      line-height: 1.2; /* Tighten line height to reduce gaps */
      gap: 2px; /* Small consistent gap between main and background text */
      /* Performance optimizations */
      contain: layout style paint;
      transform: translate3d(0, 0, 0);
    }

    .lyrics-line > span {
      flex-shrink: 0; /* Prevent the main text span from shrinking */
      margin: 0; /* Remove default margins */
    }

    .lyrics-line:hover {
      background-color: var(
        --am-lyrics-hover-background,
        var(--hover-background-color, #f0f0f0)
      );
    }

    .opposite-turn {
      text-align: right; /* Opposite is right */
    }

    .active-line {
      font-weight: bold;
      /* No background color needed, just boldness */
    }

    .progress-text {
      position: relative;
      display: inline-block;
      /* Use background gradient for highlighting instead of pseudo-element */
      background: linear-gradient(
        to right,
        var(--am-lyrics-highlight-color, var(--highlight-color, #000)) 0%,
        var(--am-lyrics-highlight-color, var(--highlight-color, #000))
          var(--line-progress, 0%),
        #888 var(--line-progress, 0%),
        #888 100%
      );
      -webkit-background-clip: text;
      background-clip: text;
      -webkit-text-fill-color: transparent;
      /* Fallback for browsers that don't support background-clip: text */
      color: #888;
      white-space: pre-wrap;
      /* Performance optimizations */
      transform: translate3d(0, 0, 0);
      will-change: background-size;
    }

    .progress-text::before {
      /* Remove the pseudo-element approach entirely */
      display: none;
    }

    .active-word {
      /* No longer needed for highlighting, but keeping for potential future use */
    }

    span {
      transition:
        color 0.2s ease-in-out,
        text-decoration 0.2s ease-in-out;
    }

    .background-text {
      display: block;
      color: rgba(136, 136, 136, 0.8);
      font-size: 0.8em; /* a bit smaller than main line */
      font-style: normal; /* no italics */
      margin: 0; /* Remove margins - use flexbox gap instead */
      flex-shrink: 0; /* Prevent shrinking */
      line-height: 1.1; /* Slightly tighter line height for background text */
    }

    .background-text.before {
      order: -1; /* Place before main text when background starts earlier */
    }

    .background-text.after {
      order: 1; /* Place after main text when background starts later */
    }
    .progress-text:last-child {
      margin-right: 0 !important; /* Remove margin for the last word */
    }

    .lyrics-footer {
      text-align: left;
      font-size: 0.8em;
      color: #888;
      padding: 10px 0;
      border-top: 1px solid #eee;
      margin-top: 10px;
    }

    .lyrics-footer p {
      margin: 5px 0;
    }

    .lyrics-footer a {
      color: #555;
      text-decoration: none;
    }

    .lyrics-footer a:hover {
      text-decoration: underline;
    }

    .lyrics-header .download-button {
      background: none;
      border: none;
      cursor: pointer;
      color: #888;
      padding: 0;
      margin-left: 10px;
      vertical-align: middle;
      display: inline-flex;
      align-items: center;
    }

    .lyrics-header .download-button:hover {
      color: #555;
    }

    .lyrics-footer {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
    }

    .footer-content {
      display: flex;
      align-items: flex-start;
      flex-direction: column;
      gap: 8px;
    }

    .footer-controls {
      display: flex;
      align-items: center;
    }

    /* Instrumental indicator */
    .instrumental-line {
      display: inline-flex;
      align-items: baseline;
      gap: 8px;
      color: #aaa;
      font-size: 0.9em;
      padding: 4px 10px;
      animation: instrumentalIn 220ms ease;
    }
    @keyframes instrumentalIn {
      from {
        opacity: 0;
        transform: translateY(-6px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
    .instrumental-duration {
      color: #aaa;
      font-size: 0.8em;
    }

    .singer-right {
      text-align: right;
      justify-content: flex-end;
    }

    .singer-left {
      text-align: left;
      justify-content: flex-start;
    }

    /* Skeleton Loading */
    @keyframes skeleton-loading {
      0% {
        background-color: hsl(200, 20%, 80%);
      }
      100% {
        background-color: hsl(200, 20%, 95%);
      }
    }

    .skeleton-line {
      height: 2.5em; /* Taller to match lyrics */
      margin: 20px 0; /* More spacing */
      border-radius: 8px;
      animation: skeleton-loading 1s linear infinite alternate;
      opacity: 0.7;
      width: 60%; /* Default width */
    }

    /* Varying widths for more natural look */
    .skeleton-line:nth-child(even) {
      width: 80%;
    }
    .skeleton-line:nth-child(3n) {
      width: 50%;
    }
    .skeleton-line:nth-child(5n) {
      width: 70%;
    }

    .format-select {
      background: transparent;
      border: 1px solid #ccc;
      border-radius: 4px;
      color: #888;
      font-size: 0.8em;
      margin-left: 10px;
      padding: 2px 5px;
      cursor: pointer;
    }

    .format-select:hover {
      color: #555;
      border-color: #aaa;
    }

    .lyrics-header {
      display: flex;
      padding: 10px 0;
      margin-bottom: 10px;
      gap: 4px;
    }
  `;
__decorate([
    n({ type: String })
], AmLyrics$1.prototype, "query", void 0);
__decorate([
    n({ type: String })
], AmLyrics$1.prototype, "musicId", void 0);
__decorate([
    n({ type: String })
], AmLyrics$1.prototype, "isrc", void 0);
__decorate([
    n({ type: String, attribute: 'song-title' })
], AmLyrics$1.prototype, "songTitle", void 0);
__decorate([
    r()
], AmLyrics$1.prototype, "downloadFormat", void 0);
__decorate([
    n({ type: String, attribute: 'song-artist' })
], AmLyrics$1.prototype, "songArtist", void 0);
__decorate([
    n({ type: String, attribute: 'song-album' })
], AmLyrics$1.prototype, "songAlbum", void 0);
__decorate([
    n({ type: Number, attribute: 'song-duration' })
], AmLyrics$1.prototype, "songDurationMs", void 0);
__decorate([
    n({ type: String, attribute: 'highlight-color' })
], AmLyrics$1.prototype, "highlightColor", void 0);
__decorate([
    n({ type: String, attribute: 'hover-background-color' })
], AmLyrics$1.prototype, "hoverBackgroundColor", void 0);
__decorate([
    n({ type: String, attribute: 'font-family' })
], AmLyrics$1.prototype, "fontFamily", void 0);
__decorate([
    n({ type: Boolean })
], AmLyrics$1.prototype, "autoScroll", void 0);
__decorate([
    n({ type: Boolean })
], AmLyrics$1.prototype, "interpolate", void 0);
__decorate([
    n({ type: Boolean })
], AmLyrics$1.prototype, "romaji", void 0);
__decorate([
    n({ type: Number })
], AmLyrics$1.prototype, "duration", void 0);
__decorate([
    n({ type: Number })
], AmLyrics$1.prototype, "currentTime", void 0);
__decorate([
    r()
], AmLyrics$1.prototype, "isLoading", void 0);
__decorate([
    r()
], AmLyrics$1.prototype, "lyrics", void 0);
__decorate([
    r()
], AmLyrics$1.prototype, "activeLineIndices", void 0);
__decorate([
    r()
], AmLyrics$1.prototype, "activeMainWordIndices", void 0);
__decorate([
    r()
], AmLyrics$1.prototype, "activeBackgroundWordIndices", void 0);
__decorate([
    r()
], AmLyrics$1.prototype, "mainWordProgress", void 0);
__decorate([
    r()
], AmLyrics$1.prototype, "backgroundWordProgress", void 0);
__decorate([
    r()
], AmLyrics$1.prototype, "lyricsSource", void 0);
__decorate([
    e('.lyrics-container')
], AmLyrics$1.prototype, "lyricsContainer", void 0);
__decorate([
    r()
], AmLyrics$1.prototype, "isUserScrolling", void 0);

// This creates the React-usable component
const AmLyrics = createComponent({
    tagName: 'am-lyrics',
    elementClass: AmLyrics$1,
    react: React,
    // Map custom events to React-style on<Event> props
    events: {
        onLineClick: 'line-click',
    },
});

export { AmLyrics };
//# sourceMappingURL=react.js.map
