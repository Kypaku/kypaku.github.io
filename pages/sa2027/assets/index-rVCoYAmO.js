(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();function e(e){let t=Object.create(null);for(let n of e.split(`,`))t[n]=1;return e=>e in t}var D={},de=[],hn=()=>{},i=()=>!1,a=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&(e.charCodeAt(2)>122||e.charCodeAt(2)<97),o=e=>e.startsWith(`onUpdate:`),s=Object.assign,c=(e,t)=>{let n=e.indexOf(t);n>-1&&e.splice(n,1)},l=Object.prototype.hasOwnProperty,u=(e,t)=>l.call(e,t),d=Array.isArray,f=e=>x(e)===`[object Map]`,p=e=>x(e)===`[object Set]`,m=e=>x(e)===`[object Date]`,h=e=>typeof e==`function`,g=e=>typeof e==`string`,_=e=>typeof e==`symbol`,v=e=>typeof e==`object`&&!!e,y=e=>(v(e)||h(e))&&h(e.then)&&h(e.catch),b=Object.prototype.toString,x=e=>b.call(e),S=e=>x(e).slice(8,-1),C=e=>x(e)===`[object Object]`,w=e=>g(e)&&e!==`NaN`&&e[0]!==`-`&&``+parseInt(e,10)===e,T=e(`,key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted`),E=1e4,t=e=>{let t=Object.create(null),n=0;return(r=>{let i=t[r];return i===void 0?(++n>E&&(t=Object.create(null),n=1),t[r]=e(r)):i})},O=/-\w/g,k=t(e=>e.replace(O,e=>e.slice(1).toUpperCase())),A=/\B([A-Z])/g,j=t(e=>e.replace(A,`-$1`).toLowerCase()),M=t(e=>e.charAt(0).toUpperCase()+e.slice(1)),N=t(e=>e?`on${M(e)}`:``),P=(e,t)=>!Object.is(e,t),ee=(e,...t)=>{for(let n=0;n<e.length;n++)e[n](...t)},te=(e,t,n,r=!1)=>{Object.defineProperty(e,t,{configurable:!0,enumerable:!1,writable:r,value:n})},ne=e=>{let t=parseFloat(e);return isNaN(t)?e:t},re,ie=()=>re||=typeof globalThis<`u`?globalThis:typeof self<`u`?self:typeof window<`u`?window:typeof global<`u`?global:{};function ae(e){if(d(e)){let t={};for(let n=0;n<e.length;n++){let r=e[n],i=g(r)?le(r):ae(r);if(i)for(let e in i)t[e]=i[e]}return t}if(g(e)||v(e))return e}var oe=/;(?![^(]*\))/g,se=/:([^]+)/,ce=/"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;function le(e){let t={};return e.replace(ce,e=>e.startsWith(`/*`)?``:e).split(oe).forEach(e=>{if(e){let n=e.split(se);n.length>1&&(t[n[0].trim()]=n[1].trim())}}),t}function ue(e){let t=``;if(g(e))t=e;else if(d(e))for(let n=0;n<e.length;n++){let r=ue(e[n]);r&&(t+=r+` `)}else if(v(e))for(let n in e)e[n]&&(t+=n+` `);return t.trim()}var n=`itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`,F=e(n);n+``;function fe(e){return!!e||e===``}function I(e,t,n){if(e.length!==t.length)return!1;let r=!0;for(let i=0;r&&i<e.length;i++)r=me(e[i],t[i],n);return r}function pe(e,t,n){let r=f(e),i=f(t);if(r||i||(r=p(e),i=p(t),r||i))return r&&i?function(e,t,n){if(e.size!==t.size)return!1;let r=Array.from(t),i=new Uint8Array(r.length);for(let t of e){let e=-1;for(let a=0;a<r.length;a++)if(!i[a]&&me(t,r[a],n)){e=a;break}if(e<0)return!1;i[e]=1}return!0}(e,t,n):!1;if(Object.keys(e).length!==Object.keys(t).length)return!1;for(let r in e){let i=u(e,r),a=u(t,r);if(i&&!a||!i&&a||!me(e[r],t[r],n))return!1}return z(e)===z(t)}function L(e,t,n,r){n||=[new Map,new Map];let[i,a]=n;if(i.has(e)||a.has(t))return i.get(e)===t&&a.get(t)===e;i.set(e,t),a.set(t,e);let o=r(e,t,n);return i.delete(e),a.delete(t),o}function me(e,t,n){if(e===t)return!0;let r=m(e),i=m(t);return r||i?r&&i?e.getTime()===t.getTime():!1:(r=_(e),i=_(t),r||i?e===t:(r=d(e),i=d(t),r||i?r&&i?L(e,t,n,I):!1:(r=v(e),i=v(t),r||i?!r||!i?!1:L(e,t,n,pe):String(e)===String(t))))}function R(e,t){return e.findIndex(e=>me(e,t))}function z(e){return Object.getPrototypeOf(e)===null&&e[Symbol.toPrimitive]==null&&typeof e.toString!=`function`&&typeof e.valueOf!=`function`?x(e):String(e)}var he=e=>!!(e&&e.__v_isRef===!0),B=e=>g(e)?e:e==null?``:d(e)||v(e)&&(e.toString===b||!h(e.toString))?he(e)?B(e.value):JSON.stringify(e,ge,2):String(e),ge=(e,t)=>he(t)?ge(e,t.value):f(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[t,n],r)=>(e[_e(t,r)+` =>`]=n,e),{})}:p(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>_e(e))}:_(t)?_e(t):v(t)&&!d(t)&&!C(t)?String(t):t,_e=(e,t=``)=>_(e)?`Symbol(${e.description??t})`:e,ve,ye=class{constructor(e=!1){this.detached=e,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!e&&ve&&(ve.active?(this.parent=ve,this.index=(ve.scopes||(ve.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].pause()}for(e=0,t=this.effects.length;e<t;e++)this.effects[e].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let e,t;if(this.scopes){let n=this.scopes.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}let n=this.effects.slice();for(e=0,t=n.length;e<t;e++)n[e].resume()}}run(e){if(this._active){let t=ve;try{return ve=this,e()}finally{ve=t}}}on(){++this._on===1&&(this.prevScope=ve,ve=this)}off(){if(this._on>0&&--this._on===0){if(ve===this)ve=this.prevScope;else{let e=ve;for(;e;){if(e.prevScope===this){e.prevScope=this.prevScope;break}e=e.prevScope}}this.prevScope=void 0}}stop(e){if(this._active){this._active=!1;let t,n;for(t=0,n=this.effects.length;t<n;t++)this.effects[t].stop();for(this.effects.length=0,t=0,n=this.cleanups.length;t<n;t++)this.cleanups[t]();if(this.cleanups.length=0,this.scopes){let e=this.scopes.slice();for(t=0,n=e.length;t<n;t++)e[t].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!e){let e=this.parent.scopes.pop();e&&e!==this&&(this.parent.scopes[this.index]=e,e.index=this.index)}this.parent=void 0}}};function be(){return ve}function xe(e,t=!1){ve&&(ve.active?ve.cleanups.push(e):e())}var Se,Ce=new WeakSet,we=class{constructor(e){this.fn=e,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,ve&&(ve.active?ve.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,Ce.has(this)&&(Ce.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||tt(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,mt(this),it(this);let e=Se,t=ut;Se=this,ut=!0;try{return this.fn()}finally{at(this),Se=e,ut=t,this.flags&=-3}}stop(){if(this.flags&1){for(let e=this.deps;e;e=e.nextDep)ct(e);this.deps=this.depsTail=void 0,mt(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?Ce.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){ot(this)&&this.run()}get dirty(){return ot(this)}},Te=0,Ee,et;function tt(e,t=!1){e.flags|=8,t?(e.next=et,et=e):(e.next=Ee,Ee=e)}function nt(){Te++}function rt(){if(--Te>0)return;if(et){let e=et;for(et=void 0;e;){let t=e.next;e.next=void 0,e.flags&=-9,e=t}}let e;for(;Ee;){let t=Ee;for(Ee=void 0;t;){let n=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(t){e||=t}t=n}}if(e)throw e}function it(e){for(let t=e.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function at(e){let t,n=e.depsTail,r=n;for(;r;){let e=r.prevDep;r.version===-1?(r===n&&(n=e),ct(r),lt(r)):t=r,r.dep.activeLink=r.prevActiveLink,r.prevActiveLink=void 0,r=e}e.deps=t,e.depsTail=n}function ot(e){for(let t=e.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(st(t.dep.computed)||t.dep.version!==t.version))return!0;return!!e._dirty}function st(e){if(e.flags&4&&!(e.flags&16)||(e.flags&=-17,e.globalVersion===ht)||(e.globalVersion=ht,!e.isSSR&&e.flags&128&&(!e.deps&&!e._dirty||!ot(e))))return;e.flags|=2;let t=e.dep,n=Se,r=ut;Se=e,ut=!0;try{it(e);let n=e.fn(e._value);(t.version===0||P(n,e._value))&&(e.flags|=128,e._value=n,t.version++)}catch(e){throw t.version++,e}finally{Se=n,ut=r,at(e),e.flags&=-3}}function ct(e,t=!1){let{dep:n,prevSub:r,nextSub:i}=e;if(r&&(r.nextSub=i,e.prevSub=void 0),i&&(i.prevSub=r,e.nextSub=void 0),n.subs===e&&(n.subs=r,!r&&n.computed)){n.computed.flags&=-5;for(let e=n.computed.deps;e;e=e.nextDep)ct(e,!0)}!t&&!--n.sc&&n.map&&n.map.delete(n.key)}function lt(e){let{prevDep:t,nextDep:n}=e;t&&(t.nextDep=n,e.prevDep=void 0),n&&(n.prevDep=t,e.nextDep=void 0)}var ut=!0,dt=[];function ft(){dt.push(ut),ut=!1}function pt(){let e=dt.pop();ut=e===void 0||e}function mt(e){let{cleanup:t}=e;if(e.cleanup=void 0,t){let e=Se;Se=void 0;try{t()}finally{Se=e}}}var ht=0,gt=class{constructor(e,t){this.sub=e,this.dep=t,this.version=t.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}},_t=class{constructor(e){this.computed=e,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(e){if(!Se||!ut||Se===this.computed)return;let t=this.activeLink;if(t===void 0||t.sub!==Se)t=this.activeLink=new gt(Se,this),Se.deps?(t.prevDep=Se.depsTail,Se.depsTail.nextDep=t,Se.depsTail=t):Se.deps=Se.depsTail=t,vt(t);else if(t.version===-1&&(t.version=this.version,t.nextDep)){let e=t.nextDep;e.prevDep=t.prevDep,t.prevDep&&(t.prevDep.nextDep=e),t.prevDep=Se.depsTail,t.nextDep=void 0,Se.depsTail.nextDep=t,Se.depsTail=t,Se.deps===t&&(Se.deps=e)}return t}trigger(e){this.version++,ht++,this.notify(e)}notify(e){nt();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{rt()}}};function vt(e){if(e.dep.sc++,e.sub.flags&4){let t=e.dep.computed;if(t&&!e.dep.subs){t.flags|=20;for(let e=t.deps;e;e=e.nextDep)vt(e)}let n=e.dep.subs;n!==e&&(e.prevSub=n,n&&(n.nextSub=e)),e.dep.subs=e}}var yt=new WeakMap,bt=Symbol(``),xt=Symbol(``),St=Symbol(``);function Ct(e,t,n){if(ut&&Se){let t=yt.get(e);t||yt.set(e,t=new Map);let r=t.get(n);r||(t.set(n,r=new _t),r.map=t,r.key=n),r.track()}}function wt(e,t,n,r,i,a){let o=yt.get(e);if(!o){ht++;return}let s=e=>{e&&e.trigger()};if(nt(),t===`clear`)o.forEach(s);else{let i=d(e),a=i&&w(n);if(i&&n===`length`){let e=Number(r);o.forEach((t,n)=>{(n===`length`||n===St||!_(n)&&n>=e)&&s(t)})}else switch((n!==void 0||o.has(void 0))&&s(o.get(n)),a&&s(o.get(St)),t){case`add`:i?a&&s(o.get(`length`)):(s(o.get(bt)),f(e)&&s(o.get(xt)));break;case`delete`:i||(s(o.get(bt)),f(e)&&s(o.get(xt)));break;case`set`:f(e)&&s(o.get(bt))}}rt()}function Tt(e){let t=dr(e);return t===e||(Ct(t,`iterate`,St),lr(e))?t:cr(e)?sr(e)?t.map(e=>pr(fr(e))):t.map(pr):t.map(fr)}function Et(e){return Ct(e=dr(e),`iterate`,St),e}var en=e=>pr(fr(e));function tn(e){return cr(e)?sr(e)?en:pr:fr}var nn={__proto__:null,[Symbol.iterator](){return rn(this,Symbol.iterator,tn(this))},concat(...e){return Tt(this).concat(...e.map(e=>d(e)?Tt(e):e))},entries(){let e=tn(this);return rn(this,`entries`,t=>(t[1]=e(t[1]),t))},every(e,t){return sn(this,`every`,e,t,void 0,arguments)},filter(e,t){return sn(this,`filter`,e,t,e=>e.map(tn(this)),arguments)},find(e,t){return sn(this,`find`,e,t,e=>tn(this)(e),arguments)},findIndex(e,t){return sn(this,`findIndex`,e,t,void 0,arguments)},findLast(e,t){return sn(this,`findLast`,e,t,e=>tn(this)(e),arguments)},findLastIndex(e,t){return sn(this,`findLastIndex`,e,t,void 0,arguments)},forEach(e,t){return sn(this,`forEach`,e,t,void 0,arguments)},includes(...e){return ln(this,`includes`,e)},indexOf(...e){return ln(this,`indexOf`,e)},join(e){return Tt(this).join(e)},lastIndexOf(...e){return ln(this,`lastIndexOf`,e)},map(e,t){return sn(this,`map`,e,t,void 0,arguments)},pop(){return un(this,`pop`)},push(...e){return un(this,`push`,e)},reduce(e,...t){return cn(this,`reduce`,e,t)},reduceRight(e,...t){return cn(this,`reduceRight`,e,t)},shift(){return un(this,`shift`)},some(e,t){return sn(this,`some`,e,t,void 0,arguments)},splice(...e){return un(this,`splice`,e)},toReversed(){return Tt(this).toReversed()},toSorted(e){return Tt(this).toSorted(e)},toSpliced(...e){return Tt(this).toSpliced(...e)},unshift(...e){return un(this,`unshift`,e)},values(){return rn(this,`values`,tn(this))}};function rn(e,t,n){let r=Et(e),i=r[t],a=i.call(r);if(r!==e&&!lr(e)){if(a[Symbol.toStringTag]===`Array Iterator`){let e=Object.create(Object.getPrototypeOf(a));return e.next=()=>an(a.next(),n),i!==on[t]&&Object.defineProperties(e,{return:{get(){let e=a.return;return typeof e==`function`?e.bind(a):e}},throw:{get(){let e=a.throw;return typeof e==`function`?e.bind(a):e}}}),e}a._next=a.next,a.next=()=>an(a._next(),n)}return a}function an(e,t){return e.done||(e.value=t(e.value)),e}var on=Array.prototype;function sn(e,t,n,r,i,a){let o=Et(e),s=o!==e&&!lr(e),c=o[t];if(c!==on[t]){let t=c.apply(e,a);return s?fr(t):t}let l=n;if(o!==e){if(s){let t=tn(e);l=function(r,i){return n.call(this,t(r),i,e)}}else n.length>2&&(l=function(t,r){return n.call(this,t,r,e)})}let u=c.call(o,l,r);return s&&i?i(u):u}function cn(e,t,n,r){let i=Et(e),a=i!==e&&!lr(e),o=n,s=!1;if(i!==e){if(a){let t=tn(e);s=r.length===0,o=function(r,i,a){return s&&(s=!1,r=t(r)),n.call(this,r,t(i),a,e)}}else n.length>3&&(o=function(t,r,i){return n.call(this,t,r,i,e)})}let c=i[t](o,...r);return s?tn(e)(c):c}function ln(e,t,n){let r=dr(e);Ct(r,`iterate`,St);let i=r[t](...n);return(i===-1||i===!1)&&ur(n[0])?(n[0]=dr(n[0]),r[t](...n)):i}function un(e,t,n=[]){ft(),nt();let r=dr(e)[t].apply(e,n);return rt(),pt(),r}var dn=e(`__proto__,__v_isRef,__isVue`),fn=new Set(Object.getOwnPropertyNames(Symbol).filter(e=>e!==`arguments`&&e!==`caller`).map(e=>Symbol[e]).filter(_));function pn(e){_(e)||(e=String(e));let t=dr(this);return Ct(t,`has`,e),t.hasOwnProperty(e)}var mn=class{constructor(e=!1,t=!1){this._isReadonly=e,this._isShallow=t}get(e,t,n){if(t===`__v_skip`)return e.__v_skip;let r=this._isReadonly,i=this._isShallow;if(t===`__v_isReactive`)return!r;if(t===`__v_isReadonly`)return r;if(t===`__v_isShallow`)return i;if(t===`__v_raw`)return n===(r?i?rr:nr:i?tr:er).get(e)||Object.getPrototypeOf(e)===Object.getPrototypeOf(n)?e:void 0;let a=d(e);if(!r){let e;if(a&&(e=nn[t]))return e;if(t===`hasOwnProperty`)return pn}let o=Reflect.get(e,t,mr(e)?e:n);if((_(t)?fn.has(t):dn(t))||(r||Ct(e,`get`,t),i))return o;if(mr(o)){let e=a&&w(t)?o:o.value;return r&&v(e)?ar(e):e}return v(o)?r?ar(o):ir(o):o}},r=class extends mn{constructor(e=!1){super(!1,e)}set(e,t,n,r){let i=e[t],a=d(e)&&w(t);if(!this._isShallow){let e=cr(i);if(!lr(n)&&!cr(n)&&(i=dr(i),n=dr(n)),!a&&mr(i)&&!mr(n))return e||(i.value=n),!0}let o=a?Number(t)<e.length:u(e,t),s=Reflect.set(e,t,n,mr(e)?e:r);return e===dr(r)&&s&&(o?P(n,i)&&wt(e,`set`,t,n,i):wt(e,`add`,t,n)),s}deleteProperty(e,t){let n=u(e,t),r=e[t],i=Reflect.deleteProperty(e,t);return i&&n&&wt(e,`delete`,t,void 0,r),i}has(e,t){let n=Reflect.has(e,t);return _(t)&&fn.has(t)||Ct(e,`has`,t),n}ownKeys(e){return Ct(e,`iterate`,d(e)?`length`:bt),Reflect.ownKeys(e)}},gn=class extends mn{constructor(e=!1){super(!0,e)}set(e,t){return!0}deleteProperty(e,t){return!0}},_n=new r,vn=new gn,yn=new r(!0),bn=e=>e,xn=e=>Reflect.getPrototypeOf(e);function Sn(e){return function(...t){return e===`delete`?!1:e===`clear`?void 0:this}}function Cn(e,t){let n=function(e,t){let n={get(n){let r=this.__v_raw,i=dr(r),a=dr(n);e||(P(n,a)&&Ct(i,`get`,n),Ct(i,`get`,a));let{has:o}=xn(i),s=t?bn:e?pr:fr;if(o.call(i,n))return s(r.get(n));if(o.call(i,a))return s(r.get(a));r!==i&&r.get(n)},get size(){let t=this.__v_raw;return!e&&Ct(dr(t),`iterate`,bt),t.size},has(t){let n=this.__v_raw,r=dr(n),i=dr(t);return e||(P(t,i)&&Ct(r,`has`,t),Ct(r,`has`,i)),t===i?n.has(t):n.has(t)||n.has(i)},forEach(n,r){let i=this,a=i.__v_raw,o=dr(a),s=t?bn:e?pr:fr;return!e&&Ct(o,`iterate`,bt),a.forEach((e,t)=>n.call(r,s(e),s(t),i))}};return s(n,e?{add:Sn(`add`),set:Sn(`set`),delete:Sn(`delete`),clear:Sn(`clear`)}:{add(e){let n=dr(this),r=xn(n),i=dr(e),a=!t&&!lr(e)&&!cr(e)?i:e;return r.has.call(n,a)||P(e,a)&&r.has.call(n,e)||P(i,a)&&r.has.call(n,i)||(n.add(a),wt(n,`add`,a,a)),this},set(e,n){t||lr(n)||cr(n)||(n=dr(n));let r=dr(this),{has:i,get:a}=xn(r),o=i.call(r,e);o||=(e=dr(e),i.call(r,e));let s=a.call(r,e);return r.set(e,n),o?P(n,s)&&wt(r,`set`,e,n,s):wt(r,`add`,e,n),this},delete(e){let t=dr(this),{has:n,get:r}=xn(t),i=n.call(t,e);i||=(e=dr(e),n.call(t,e));let a=r?r.call(t,e):void 0,o=t.delete(e);return i&&wt(t,`delete`,e,void 0,a),o},clear(){let e=dr(this),t=e.size!==0,n=e.clear();return t&&wt(e,`clear`,void 0,void 0,void 0),n}}),[`keys`,`values`,`entries`,Symbol.iterator].forEach(r=>{n[r]=function(e,t,n){return function(...r){let i=this.__v_raw,a=dr(i),o=f(a),c=e===`entries`||e===Symbol.iterator&&o,l=e===`keys`&&o,u=i[e](...r),d=n?bn:t?pr:fr;return!t&&Ct(a,`iterate`,l?xt:bt),s(Object.create(u),{next(){let{value:e,done:t}=u.next();return t?{value:e,done:t}:{value:c?[d(e[0]),d(e[1])]:d(e),done:t}}})}}(r,e,t)}),n}(e,t);return(r,i,a)=>i===`__v_isReactive`?!e:i===`__v_isReadonly`?e:i===`__v_isShallow`?t:i===`__v_raw`?r:Reflect.get(u(n,i)&&i in r?n:r,i,a)}var wn={get:Cn(!1,!1)},Tn={get:Cn(!1,!0)},En={get:Cn(!0,!1)},er=new WeakMap,tr=new WeakMap,nr=new WeakMap,rr=new WeakMap;function ir(e){return cr(e)?e:or(e,!1,_n,wn,er)}function ar(e){return or(e,!0,vn,En,nr)}function or(e,t,n,r,i){if(!v(e)||e.__v_raw&&!(t&&e.__v_isReactive)||e.__v_skip||!Object.isExtensible(e))return e;let a=i.get(e);if(a)return a;let o=function(e){switch(e){case`Object`:case`Array`:return 1;case`Map`:case`Set`:case`WeakMap`:case`WeakSet`:return 2;default:return 0}}(S(e));if(o===0)return e;let s=new Proxy(e,o===2?r:n);return i.set(e,s),s}function sr(e){return cr(e)?sr(e.__v_raw):!!(e&&e.__v_isReactive)}function cr(e){return!!(e&&e.__v_isReadonly)}function lr(e){return!!(e&&e.__v_isShallow)}function ur(e){return e?!!e.__v_raw:!1}function dr(e){let t=e&&e.__v_raw;return t?dr(t):e}var fr=e=>v(e)?ir(e):e,pr=e=>v(e)?ar(e):e;function mr(e){return e?e.__v_isRef===!0:!1}function V(e){return mr(e)?e:new hr(e,!1)}var hr=class{constructor(e,t){this.dep=new _t,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=t?e:dr(e),this._value=t?e:fr(e),this.__v_isShallow=t}get value(){return this.dep.track(),this._value}set value(e){let t=this._rawValue,n=this.__v_isShallow||lr(e)||cr(e);e=n?e:dr(e),P(e,t)&&(this._rawValue=e,this._value=n?e:fr(e),this.dep.trigger())}};function H(e){return mr(e)?e.value:e}var gr={get:(e,t,n)=>t===`__v_raw`?e:H(Reflect.get(e,t,n)),set:(e,t,n,r)=>{let i=e[t];return mr(i)&&!mr(n)?(i.value=n,!0):Reflect.set(e,t,n,r)}};function _r(e){return sr(e)?e:new Proxy(e,gr)}var vr=class{constructor(e,t,n){this.fn=e,this.setter=t,this._value=void 0,this.dep=new _t(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=ht-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!t,this.isSSR=n}notify(){if(this.flags|=16,!(this.flags&8)&&Se!==this)return tt(this,!0),!0}get value(){let e=this.dep.track();return st(this),e&&(e.version=this.dep.version),this._value}set value(e){this.setter&&this.setter(e)}};function yr(e,t,n=!1){let r,i;return h(e)?r=e:(r=e.get,i=e.set),new vr(r,i,n)}var br={},xr=new WeakMap,Sr=void 0;function Cr(e,t=!1,n=Sr){if(n){let t=xr.get(n);t||xr.set(n,t=[]),t.push(e)}}function wr(e,t,n=D){let{immediate:r,deep:i,once:a,scheduler:o,augmentJob:s,call:l,onStop:u}=n,f=e=>i?e:lr(e)||i===!1||i===0?Tr(e,1):Tr(e),p,m,g,_,v=!1,y=!1;if(mr(e)?(m=()=>e.value,v=lr(e)):sr(e)?(m=()=>f(e),v=!0):d(e)?(y=!0,v=e.some(e=>sr(e)||lr(e)),m=()=>e.map(e=>{if(mr(e))return e.value;if(sr(e))return f(e);if(h(e))return l?l(e,2):e()})):m=h(e)?t?l?()=>l(e,2):e:()=>{if(g){ft();try{g()}finally{pt()}}let t=Sr;Sr=p;try{return l?l(e,3,[_]):e(_)}finally{Sr=t}}:hn,t&&i){let e=m,t=i===!0?1/0:i;m=()=>Tr(e(),y?t+1:t)}let b=be(),x=()=>{p.stop(),b&&b.active&&c(b.effects,p)},S=!1;if(a&&t){let e=t;t=(...t)=>{S=!0;try{return e(...t)}finally{x()}}}let C=y?Array(e.length).fill(br):br,w=e=>{if(!S&&p.flags&1&&(p.dirty||e)){if(t){let n=p.run();if(e||i||v||(y?n.some((e,t)=>P(e,C[t])):P(n,C))){let e=Sr;ft();try{g&&g(),Sr=p;let e=[n,C===br?void 0:y&&C[0]===br?[]:C,_];C=n,l?l(t,3,e):t(...e)}finally{Sr=e,pt()}}}else p.run()}};return s&&s(w),p=new we(m),p.scheduler=o?()=>o(w,!1):w,_=e=>Cr(e,!1,p),g=p.onStop=()=>{let e=xr.get(p);if(e){if(l)l(e,4);else for(let t of e)t();xr.delete(p)}},u&&(p.onStop=()=>{g(),u()}),t?r?w(!0):C=p.run():o?o(w.bind(null,!0),!0):p.run(),x.pause=p.pause.bind(p),x.resume=p.resume.bind(p),x.stop=x,x}function Tr(e,t=1/0,n){if(t<=0||!v(e)||e.__v_skip||((n||=new Map).get(e)||0)>=t)return e;if(n.set(e,t),t--,mr(e))Tr(e.value,t,n);else if(d(e)){if(sr(e)&&!cr(e)&&!lr(e)){let r=dr(e);Ct(r,`iterate`,St);for(let e=0;e<r.length;e++){let i=r[e];Tr(mr(i)?i:fr(i),t,n)}}else for(let r=0;r<e.length;r++)Tr(e[r],t,n)}else if(p(e)||f(e))e.forEach(e=>{Tr(e,t,n)});else if(C(e)){for(let r in e)Tr(e[r],t,n);let r=dr(e);for(let i of Object.getOwnPropertySymbols(r))Object.prototype.propertyIsEnumerable.call(r,i)&&Tr(e[i],t,n)}return e}function Er(e,t,n,r){try{return r?e(...r):e()}catch(e){ti(e,t,n)}}function ei(e,t,n,r){if(h(e)){let i=Er(e,t,n,r);return i&&y(i)&&i.catch(e=>{ti(e,t,n,void 0,!0)}),i}if(d(e)){let i=[];for(let a=0;a<e.length;a++)i.push(ei(e[a],t,n,r));return i}}function ti(e,t,n,r=!0,i=!1){let a=t?t.vnode:null,{errorHandler:o,throwUnhandledErrorInProduction:s}=t&&t.appContext.config||D;if(t){let r=t.parent,a=t.proxy,s=`https://vuejs.org/error-reference/#runtime-${n}`;for(;r;){let t=r.ec;if(t&&!r.isUnmounted&&(!i||r.scope.active)){for(let n=0;n<t.length;n++)if(t[n](e,a,s)===!1)return}r=r.parent}if(o){ft(),Er(o,null,10,[e,a,s]),pt();return}}ni(e,n,a,r,s)}function ni(e,t,n,r=!0,i=!1){if(i)throw e;console.error(e)}var ri=[],ii=-1,ai=[],oi=null,si=0,ci=Promise.resolve(),li=null;function ui(e){let t=li||ci;return e?t.then(this?e.bind(this):e):t}function di(e){if(!(e.flags&1)){let t=gi(e),n=ri[ri.length-1];!n||!(e.flags&2)&&t>=gi(n)?ri.push(e):ri.splice(function(e){let t=ii+1,n=ri.length;for(;t<n;){let r=t+n>>>1,i=ri[r],a=gi(i);a<e||a===e&&i.flags&2?t=r+1:n=r}return t}(t),0,e),e.flags|=1,fi()}}function fi(){li||=ci.then(_i)}function pi(e,t,n,r=ii+1){for(;r<ri.length;r++){let n=ri[r];if(n&&n.flags&2){if(e&&n.id!==e.uid||t!==void 0&&!(n.id>=t))continue;ri.splice(r,1),r=e?r-1:ii,n.flags&4&&(n.flags&=-2),n(),n.flags&4||(n.flags&=-2)}}}function mi(e,t,n=0){if(ai.length){let e=ai,r=0;if(t){e=[];for(let i=0;i<ai.length;i++){let a=ai[i];(a.i===void 0?t.has(a):!a.i||a.i.uid<n)?ai[r++]=a:e.push(a)}}let i=[...new Set(e)].sort((e,t)=>gi(e)-gi(t));if(ai.length=r,oi){for(let e=0;e<i.length;e++)oi.push(i[e]);return}for(oi=i,si=0;si<oi.length;si++){let e=oi[si];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}oi=null,si=0}}var hi=!1,gi=e=>e.id==null?e.flags&2?-1:1/0:e.id;function _i(e){try{for(ii=0;ii<ri.length;ii++){let e=ri[ii];e&&!(e.flags&8)&&(e.flags&4&&(e.flags&=-2),Er(e,e.i,e.i?15:14),e.flags&4||(e.flags&=-2))}}finally{for(;ii<ri.length;ii++){let e=ri[ii];e&&(e.flags&=-2)}ii=-1,ri.length=0,mi(e),li=null,(ri.length||ai.length)&&_i(e)}}var vi=null,yi=null;function bi(e){let t=vi;return vi=e,yi=e&&e.type.__scopeId||null,t}function xi(e,t=vi,n){if(!t||e._n)return e;let r=(...n)=>{r._d&&Sc(-1);let i=bi(t),a=vc.length,o;try{o=e(...n)}finally{for(let e=vc.length;e>a;e--)bc();bi(i),r._d&&Sc(1)}return o};return r._n=!0,r._c=!0,r._d=!0,r}function Si(e,t){if(vi===null)return e;let n=wl(vi),r=e.dirs||=[];for(let e=0;e<t.length;e++){let i=t[e],a=i[0],o=i[1],s=i[2],c=i[3]===void 0?D:i[3];a&&(h(a)&&(a={mounted:a,updated:a}),a.deep&&Tr(o),r.push({dir:a,instance:n,value:o,oldValue:void 0,arg:s,modifiers:c}))}return e}function Ci(e,t,n,r){let i=e;if(r===`beforeMount`)e._mount=e;else if(r===`beforeUpdate`){let n=t&&t._mount;n&&(n._latest=e,e._mount=n)}else if(r===`mounted`){let t=e._latest;e._mount=e._latest=void 0,t&&(i=t,t._mount=void 0)}let a=i.dirs,o=t&&t.dirs;for(let c=0;c<a.length;c++){let l=a[c];o?l.oldValue=o[c].value:r===`mounted`&&l.oldValue!==void 0&&(l=s({},l,{oldValue:void 0}));let u=l.dir[r];u&&(ft(),ei(u,n,8,[e.el,l,i,t]),pt())}}function wi(e,t,n=!1){let r=fl();if(r||rs){let i=rs?rs._context.provides:r?r.parent==null||r.ce?r.vnode.appContext&&r.vnode.appContext.provides:r.parent.provides:void 0;if(i&&e in i)return i[e];if(arguments.length>1)return n&&h(t)?t.call(r&&r.proxy):t}}var Ti=Symbol.for(`v-scx`),Ei=()=>wi(Ti);function ea(e,t,n){return ta(e,t,n)}function ta(e,t,n=D){let{immediate:r,deep:i,flush:a,once:o}=n,c=s({},n),l=t&&r||!t&&a!==`post`,u;if(vl){if(a===`sync`){let e=Ei();u=e.__watcherHandles||=[]}else if(!l){let e=()=>{};return e.stop=hn,e.resume=hn,e.pause=hn,e}}let d=dl,f;if(d&&be()!==d.scope){if(d.scope.active){let e=d.scope.run(()=>new ye);e.run(()=>xe(()=>Promise.resolve().then(()=>{d=null,f&&(f.i=null)}))),c.onStop=()=>e.stop()}else d=null}c.call=(e,t,n)=>ei(e,d,t,n);let p=!1;a===`post`?c.scheduler=e=>{e.i=d,oc(e,d&&d.suspense)}:a!==`sync`&&(p=!0,c.scheduler=(e,t)=>{t?e():di(e)}),c.augmentJob=e=>{f=e,t&&(e.flags|=4),p&&(e.flags|=2,d&&(e.id=d.uid,e.i=d))};let m=wr(e,t,c);return vl&&(u?u.push(m):l&&m()),m}function na(e,t,n){let r=this.proxy,i=g(e)?e.includes(`.`)?ra(r,e):()=>r[e]:e.bind(r,r),a;h(t)?a=t:(a=t.handler,n=t);let o=hl(this),s=ta(i,a.bind(r),n);return o(),s}function ra(e,t){let n=t.split(`.`);return()=>{let t=e;for(let e=0;e<n.length&&t;e++)t=t[n[e]];return t}}var ia=Symbol(`_vte`),aa=e=>e.__isTeleport,oa=Symbol(`_leaveCb`);function sa(e){if(!_a(e))return aa(e.type)&&e.children?function(e){let t=e[0];if(e.length>1){for(let n of e)if(n.type!==gc){t=n;break}}return t}(e.children):e;if(e.component)return e.component.subTree;let{shapeFlag:t,children:n}=e;if(n){if(t&16)return n[0];if(t&32&&h(n.default))return n.default()}}function ca(e,t){if(e.shapeFlag&6&&e.component){e.transition=t;let n=e.component.subTree;ca(aa(n.type)&&sa(n)||n,t)}else if(e.shapeFlag&128){let n=e.suspense;if(n){let e=n.isHydrating?n.pendingBranch:n.activeBranch;e&&ca(e,t.clone(e))}else e.ssContent.transition=t.clone(e.ssContent),e.ssFallback.transition=t.clone(e.ssFallback)}else if(e.transition=t,e.type===U&&d(e.children)){let n=us(e.children,!1);n&&ca(n,t)}}function la(e){if(e.component)return la(e.component.subTree);if(e.type===U){let t=d(e.children)&&us(e.children,!1);return t?la(t):void 0}if(e.type!==gc)return e}function ua(e,t){return h(e)?s({name:e.name},t,{setup:e}):e}function da(e){e.ids=[e.ids[0]+e.ids[2]+++`-`,0,0]}function fa(e,t){let n;return!!((n=Object.getOwnPropertyDescriptor(e,t))&&!n.configurable)}var pa=new WeakMap;function ma(e,t,n,r,a=!1){if(d(e)){e.forEach((e,i)=>ma(e,t&&(d(t)?t[i]:t),n,r,a));return}if(ga(r)&&!a){r.shapeFlag&512&&r.type.__asyncResolved&&r.component.subTree.component&&ma(e,t,n,r.component.subTree);return}let o=r.shapeFlag&4?wl(r.component):r.el,s=a?null:o,{i:l,r:f}=e,p=t&&t.r,m=l.refs===D?l.refs={}:l.refs,_=l.setupState,v=dr(_),y=_===D?i:e=>!fa(m,e)&&u(v,e),b=(e,t)=>!(t&&fa(m,t));if(p!=null&&p!==f&&(ha(t),g(p)?(m[p]=null,y(p)&&(_[p]=null)):mr(p)&&(b(p,t.k)&&(p.value=null),t.k&&(m[t.k]=null))),h(f))Er(f,l,12,[s,m]);else{let t=g(f),r=mr(f);if(t||r){let i=()=>{if(e.f){let n=t?y(f)?_[f]:m[f]:b(f)||!e.k?f.value:m[e.k];if(a)d(n)&&c(n,o);else if(d(n))n.includes(o)||n.push(o);else if(t)m[f]=[o],y(f)&&(_[f]=m[f]);else{let t=[o];b(f,e.k)&&(f.value=t),e.k&&(m[e.k]=t)}}else t?(m[f]=s,y(f)&&(_[f]=s)):r&&(b(f,e.k)&&(f.value=s),e.k&&(m[e.k]=s))};if(s){let t=()=>{i(),pa.delete(e)};t.id=-1,pa.set(e,t),oc(t,n)}else ha(e),i()}}}function ha(e){let t=pa.get(e);t&&(t.flags|=8,pa.delete(e))}ie().requestIdleCallback,ie().cancelIdleCallback;var ga=e=>!!e.type.__asyncLoader,_a=e=>e.type.__isKeepAlive;function va(e,t){ba(e,`a`,t)}function ya(e,t){ba(e,`da`,t)}function ba(e,t,n=dl){let r=e.__wdc||=()=>{let t=n;for(;t;){if(t.isDeactivated)return;t=t.parent}return e()};if(Sa(t,r,n),n){let e=n.parent;for(;e&&e.parent;)_a(e.parent.vnode)&&xa(r,t,n,e),e=e.parent}}function xa(e,t,n,r){let i=Sa(t,e,r,!0),a=Sa(`um`,()=>c(r[t],i),n);a.flags=16}function Sa(e,t,n=dl,r=!1){if(n){let i=n[e]||(n[e]=[]),a=t.__weh||=(...r)=>{ft();let i=hl(n),a=ei(t,n,e,r);return i(),pt(),a};return r?i.unshift(a):i.push(a),a}}var Ca=e=>(t,n=dl)=>{vl&&e!==`sp`||Sa(e,(...e)=>t(...e),n)},wa=Ca(`bm`),Ta=Ca(`m`),Ea=Ca(`bu`),eo=Ca(`u`),to=Ca(`bum`),no=Ca(`um`),ro=Ca(`sp`),io=Ca(`rtg`),ao=Ca(`rtc`);function oo(e,t=dl){Sa(`ec`,e,t)}var so=Symbol.for(`v-ndc`);function co(e,t,n,r){let i,a=n&&n[r],o=d(e);if(o||g(e)){let n=o&&sr(e),r=!1,s=!1;n&&(r=!lr(e),s=cr(e),e=Et(e)),i=Array(e.length);for(let n=0,o=e.length;n<o;n++)i[n]=t(r?s?pr(fr(e[n])):fr(e[n]):e[n],n,void 0,a&&a[n])}else if(typeof e==`number`){if(!Number.isInteger(e)||e<0)i=[];else{i=Array(e);for(let n=0;n<e;n++)i[n]=t(n+1,n,void 0,a&&a[n])}}else if(v(e)){if(e[Symbol.iterator])i=Array.from(e,(e,n)=>t(e,n,void 0,a&&a[n]));else{let n=Object.keys(e);i=Array(n.length);for(let r=0,o=n.length;r<o;r++){let o=n[r];i[r]=t(e[o],o,r,a&&a[r])}}}else i=[];return n&&(n[r]=i),i}var lo=e=>e?_l(e)?wl(e):lo(e.parent):null,uo=s(Object.create(null),{$:e=>e,$el:e=>e.vnode.el,$data:e=>e.data,$props:e=>e.props,$attrs:e=>e.attrs,$slots:e=>e.slots,$refs:e=>e.refs,$parent:e=>lo(e.parent),$root:e=>lo(e.root),$host:e=>e.ce,$emit:e=>e.emit,$options:e=>bo(e),$forceUpdate:e=>e.f||=()=>{di(e.update)},$nextTick:e=>e.n||=ui.bind(e.proxy),$watch:e=>na.bind(e)}),fo=(e,t)=>e!==D&&!e.__isScriptSetup&&u(e,t),po={get({_:e},t){if(t===`__v_skip`)return!0;let{ctx:n,setupState:r,data:i,props:a,accessCache:o,type:s,appContext:c}=e;if(t[0]!==`$`){let e=o[t];if(e!==void 0)switch(e){case 1:return r[t];case 2:return i[t];case 4:return n[t];case 3:return a[t]}else if(fo(r,t))return o[t]=1,r[t];else if(i!==D&&u(i,t))return o[t]=2,i[t];else if(u(a,t))return o[t]=3,a[t];else if(n!==D&&u(n,t))return o[t]=4,n[t];else ho&&(o[t]=0)}let l=uo[t],d,f;if(l)return t===`$attrs`&&Ct(e.attrs,`get`,``),l(e);if((d=s.__cssModules)&&(d=d[t]))return d;if(n!==D&&u(n,t))return o[t]=4,n[t];if(f=c.config.globalProperties,u(f,t))return f[t]},set({_:e},t,n){let{data:r,setupState:i,ctx:a}=e;return fo(i,t)?(i[t]=n,!0):r!==D&&u(r,t)?(r[t]=n,!0):u(e.props,t)||t[0]===`$`&&t.slice(1)in e?!1:(a[t]=n,!0)},has({_:{data:e,setupState:t,accessCache:n,ctx:r,appContext:i,props:a,type:o}},s){let c;return!!(n[s]||e!==D&&s[0]!==`$`&&u(e,s)||fo(t,s)||u(a,s)||u(r,s)||u(uo,s)||u(i.config.globalProperties,s)||(c=o.__cssModules)&&c[s])},defineProperty(e,t,n){return n.get==null?u(n,`value`)&&this.set(e,t,n.value,null):e._.accessCache[t]=0,Reflect.defineProperty(e,t,n)}};function mo(e){return d(e)?e.reduce((e,t)=>(e[t]=null,e),{}):e}var ho=!0;function go(e){let t=bo(e),n=e.proxy,r=e.ctx;ho=!1,t.beforeCreate&&vo(t.beforeCreate,e,`bc`);let{data:i,computed:a,methods:o,watch:s,provide:c,inject:l,created:u,beforeMount:f,mounted:p,beforeUpdate:m,updated:g,activated:_,deactivated:y,beforeDestroy:b,beforeUnmount:x,destroyed:S,unmounted:C,render:w,renderTracked:T,renderTriggered:E,errorCaptured:D,serverPrefetch:O,expose:k,inheritAttrs:A,components:j,directives:M,filters:N}=t;if(l&&_o(l,r,null),o)for(let e in o){let t=o[e];h(t)&&(r[e]=t.bind(n))}if(i){let t=i.call(n,n);v(t)&&(e.data=ir(t))}if(ho=!0,a)for(let e in a){let t=a[e],i=Tl({get:h(t)?t.bind(n,n):h(t.get)?t.get.bind(n,n):hn,set:!h(t)&&h(t.set)?t.set.bind(n):hn});Object.defineProperty(r,e,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e})}if(s)for(let e in s)yo(s[e],r,n,e);if(c){let e=h(c)?c.call(n):c;Reflect.ownKeys(e).forEach(t=>{{let n=e[t];if(dl){let e=dl.provides,r=dl.parent&&dl.parent.provides;r===e&&(e=dl.provides=Object.create(r)),e[t]=n}}})}function P(e,t){d(t)?t.forEach(t=>e(t.bind(n))):t&&e(t.bind(n))}if(u&&vo(u,e,`c`),P(wa,f),P(Ta,p),P(Ea,m),P(eo,g),P(va,_),P(ya,y),P(oo,D),P(ao,T),P(io,E),P(to,x),P(no,C),P(ro,O),d(k)){if(k.length){let t=e.exposed||={};k.forEach(e=>{Object.defineProperty(t,e,{get:()=>n[e],set:t=>n[e]=t,enumerable:!0})})}else e.exposed||={}}w&&e.render===hn&&(e.render=w),A!=null&&(e.inheritAttrs=A),j&&(e.components=j),M&&(e.directives=M),O&&da(e)}function _o(e,t,n=hn){d(e)&&(e=wo(e));for(let n in e){let r=e[n],i;i=v(r)?`default`in r?wi(r.from||n,r.default,!0):wi(r.from||n):wi(r),mr(i)?Object.defineProperty(t,n,{enumerable:!0,configurable:!0,get:()=>i.value,set:e=>i.value=e}):t[n]=i}}function vo(e,t,n){ei(d(e)?e.map(e=>e.bind(t.proxy)):e.bind(t.proxy),t,n)}function yo(e,t,n,r){let i=r.includes(`.`)?ra(n,r):()=>n[r];if(g(e)){let n=t[e];h(n)&&ea(i,n)}else if(h(e))ea(i,e.bind(n));else if(v(e)){if(d(e))e.forEach(e=>yo(e,t,n,r));else{let r=h(e.handler)?e.handler.bind(n):t[e.handler];h(r)&&ea(i,r,e)}}}function bo(e){let t=e.type,{mixins:n,extends:r}=t,{mixins:i,optionsCache:a,config:{optionMergeStrategies:o}}=e.appContext,s=a.get(t),c;return s?c=s:!i.length&&!n&&!r?c=t:(c={},i.length&&i.forEach(e=>xo(c,e,o,!0)),xo(c,t,o)),v(t)&&a.set(t,c),c}function xo(e,t,n,r=!1){let{mixins:i,extends:a}=t;a&&xo(e,a,n,!0),i&&i.forEach(t=>xo(e,t,n,!0));for(let i in t)if(!(r&&i===`expose`)){let r=So[i]||n&&n[i];e[i]=r?r(e[i],t[i]):t[i]}return e}var So={data:Co,props:es,emits:es,methods:Eo,computed:Eo,beforeCreate:To,created:To,beforeMount:To,mounted:To,beforeUpdate:To,updated:To,beforeDestroy:To,beforeUnmount:To,destroyed:To,unmounted:To,activated:To,deactivated:To,errorCaptured:To,serverPrefetch:To,components:Eo,directives:Eo,watch:function(e,t){if(!e)return t;if(!t)return e;let n=s(Object.create(null),e);for(let r in t)n[r]=To(e[r],t[r]);return n},provide:Co,inject:function(e,t){return Eo(wo(e),wo(t))}};function Co(e,t){return t?e?function(){return s(h(e)?e.call(this,this):e,h(t)?t.call(this,this):t)}:t:e}function wo(e){if(d(e)){let t={};for(let n=0;n<e.length;n++)t[e[n]]=e[n];return t}return e}function To(e,t){return e?[...new Set([].concat(e,t))]:t}function Eo(e,t){return e?s(Object.create(null),e,t):t}function es(e,t){return e?d(e)&&d(t)?[...new Set([...e,...t])]:s(Object.create(null),mo(e),mo(t??{})):t}function ts(){return{app:null,config:{isNativeTag:i,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}var ns=0,rs=null,is=(e,t)=>t===`modelValue`||t===`model-value`?e.modelModifiers:e[`${t}Modifiers`]||e[`${k(t)}Modifiers`]||e[`${j(t)}Modifiers`];function as(e,t,...n){if(e.isUnmounted)return;let r=e.vnode.props||D,i=n,a=t.startsWith(`update:`),o=a&&is(r,t.slice(7));o&&(o.trim&&(i=n.map(e=>g(e)?e.trim():e)),o.number&&(i=i.map(ne)));let s,c=r[s=N(t)]||r[s=N(k(t))];!c&&a&&(c=r[s=N(j(t))]),c&&ei(c,e,6,i);let l=r[s+`Once`];if(l){if(!e.emitted)e.emitted={};else if(e.emitted[s])return;e.emitted[s]=!0,ei(l,e,6,i)}}var os=new WeakMap;function ss(e,t,n=!1){let r=n?os:t.emitsCache,i=r.get(e);if(i!==void 0)return i;let a=e.emits,o={},c=!1;if(!h(e)){let r=e=>{let n=ss(e,t,!0);n&&(c=!0,s(o,n))};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}return!a&&!c?(v(e)&&r.set(e,null),null):(d(a)?a.forEach(e=>o[e]=null):s(o,a),v(e)&&r.set(e,o),o)}function cs(e,t){return!e||!a(t)?!1:(t=t.slice(2),t=t===`Once`?t:t.replace(/Once$/,``),u(e,t[0].toLowerCase()+t.slice(1))||u(e,j(t))||u(e,t))}function ls(e){let{type:t,vnode:n,proxy:r,withProxy:i,propsOptions:[a],slots:s,attrs:c,emit:l,render:u,renderCache:d,props:f,data:p,setupState:m,ctx:h,inheritAttrs:g}=e,_=bi(e),v,y;try{if(n.shapeFlag&4){let e=i||r;v=il(u.call(e,e,d,f,m,p,h)),y=c}else{let e=t;v=il(e.length>1?e(f,{attrs:c,slots:s,emit:l}):e(f,null)),y=t.props?c:ds(c)}}catch(t){vc.length=0,ti(t,e,1),v=q(gc)}let b=v;if(y&&g!==!1){let e=Object.keys(y),{shapeFlag:t}=b;e.length&&t&7&&(a&&e.some(o)&&(y=fs(y,a)),b=nl(b,y,!1,!0))}return n.dirs&&(b=nl(b,null,!1,!0),b.dirs=b.dirs?b.dirs.concat(n.dirs):n.dirs),n.transition&&ca(aa(b.type)&&sa(b)||b,n.transition),v=b,bi(_),v}function us(e,t=!0){let n;for(let t=0;t<e.length;t++){let r=e[t];if(Tc(r)){if(r.type!==gc||r.children===`v-if`){if(n)return;n=r}}else return}return n}var ds=e=>{let t;for(let n in e)(n===`class`||n===`style`||a(n))&&((t||={})[n]=e[n]);return t},fs=(e,t)=>{let n={};for(let r in e)o(r)&&r.slice(9)in t||(n[r]=e[r]);return n};function ps(e,t,n){let r=Object.keys(t);if(r.length!==Object.keys(e).length)return!0;for(let i=0;i<r.length;i++){let a=r[i];if(!u(e,a)||ms(t,e,a)&&!cs(n,a))return!0}return!1}function ms(e,t,n){let r=e[n],i=t[n];return n===`style`&&v(r)&&v(i)?!me(r,i):r!==i}function hs({vnode:e,parent:t,suspense:n},r){for(;t;){let n=t.subTree;if(n.suspense&&n.suspense.activeBranch===e&&(n.suspense.vnode.el=n.el=r,e=n),n===e)(e=t.vnode).el=r,t=t.parent;else break}n&&n.activeBranch===e&&(n.vnode.el=r)}var gs={},_s=()=>Object.create(gs),vs=e=>Object.getPrototypeOf(e)===gs;function ys(e,t,n,r=!1){let i={},a=_s();e.propsDefaults=Object.create(null),bs(e,t,i,a);for(let t in e.propsOptions[0])t in i||(i[t]=void 0);e.props=n?r?i:function(e){return or(e,!1,yn,Tn,tr)}(i):e.type.props?i:a,e.attrs=a}function bs(e,t,n,r){let[i,a]=e.propsOptions,o=!1,s;if(t)for(let c in t){if(T(c))continue;let l=t[c],d;i&&u(i,d=k(c))?!a||!a.includes(d)?n[d]=l:(s||={})[d]=l:cs(e.emitsOptions,c)||c in r&&l===r[c]||(r[c]=l,o=!0)}if(a){let t=dr(n),r=s||D;for(let o=0;o<a.length;o++){let s=a[o];n[s]=xs(i,t,s,r[s],e,!u(r,s))}}return o}function xs(e,t,n,r,i,a){let o=e[n];if(o!=null){let e=u(o,`default`);if(e&&r===void 0){let e=o.default;if(o.type!==Function&&!o.skipFactory&&h(e)){let{propsDefaults:a}=i;if(n in a)r=a[n];else{let o=hl(i);r=a[n]=e.call(null,t),o()}}else r=e;i.ce&&i.ce._setProp(n,r)}o[0]&&(a&&!e?r=!1:o[1]&&(r===``||r===j(n))&&(r=!0))}return r}var Ss=new WeakMap;function Cs(e,t,n=!1){let r=n?Ss:t.propsCache,i=r.get(e);if(i)return i;let a=e.props,o={},c=[],l=!1;if(!h(e)){let r=e=>{l=!0;let[n,r]=Cs(e,t,!0);s(o,n),r&&c.push(...r)};!n&&t.mixins.length&&t.mixins.forEach(r),e.extends&&r(e.extends),e.mixins&&e.mixins.forEach(r)}if(!a&&!l)return v(e)&&r.set(e,de),de;if(d(a))for(let e=0;e<a.length;e++){let t=k(a[e]);ws(t)&&(o[t]=D)}else if(a)for(let e in a){let t=k(e);if(ws(t)){let n=a[e],r=o[t]=d(n)||h(n)?{type:n}:s({},n),i=r.type,l=!1,f=!0;if(d(i))for(let e=0;e<i.length;++e){let t=i[e],n=h(t)&&t.name;if(n===`Boolean`){l=!0;break}n===`String`&&(f=!1)}else l=h(i)&&i.name===`Boolean`;r[0]=l,r[1]=f,(l||u(r,`default`))&&c.push(t)}}let f=[o,c];return v(e)&&r.set(e,f),f}function ws(e){return e[0]!==`$`&&!T(e)}var Ts=e=>e===`_`||e===`_ctx`||e===`$stable`,Es=e=>d(e)?e.map(il):[il(e)],ec=(e,t,n)=>{if(t._n)return t;let r=xi((...e)=>Es(t(...e)),n);return r._c=!1,r},tc=(e,t,n)=>{let r=e._ctx;for(let n in e){if(Ts(n))continue;let i=e[n];if(h(i))t[n]=ec(n,i,r);else if(i!=null){let e=Es(i);t[n]=()=>e}}},nc=(e,t)=>{let n=Es(t);e.slots.default=()=>n},rc=(e,t,n)=>{for(let r in t)(n||!Ts(r))&&(e[r]=t[r])},ic=(e,t,n)=>{let r=e.slots=_s();if(e.vnode.shapeFlag&32){let e=t._;e?(rc(r,t,n),n&&te(r,`_`,e,!0)):tc(t,r)}else t&&nc(e,t)},ac=(e,t,n)=>{let{vnode:r,slots:i}=e,a=!0,o=D;if(r.shapeFlag&32){let e=t._;e?n&&e===1?a=!1:rc(i,t,n):(a=!t.$stable,tc(t,i)),o=t}else t&&(nc(e,t),o={default:1});if(a)for(let e in i)!Ts(e)&&o[e]==null&&delete i[e]},oc=function(e,t){t&&t.pendingBranch?d(e)?t.effects.push(...e):t.effects.push(e):function(e){if(!d(e))oi&&e.id===-1?oi.splice(si+1,0,e):e.flags&1||(ai.push(e),e.flags|=1);else for(let t=0;t<e.length;t++)ai.push(e[t]);fi()}(e)};function sc({type:e,props:t},n){return n===`svg`&&e===`foreignObject`||n===`mathml`&&e===`annotation-xml`&&t&&t.encoding&&t.encoding.includes(`html`)?void 0:n}function cc({effect:e,job:t},n){n?(e.flags|=32,t.flags|=4):(e.flags&=-33,t.flags&=-5)}function lc(e,t,n=!1){let r=e.children,i=t.children;if(d(r)&&d(i))for(let e=0;e<r.length;e++){let t=r[e],a=i[e];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=i[e]=al(i[e]),a.el=t.el),!n&&a.patchFlag!==-2&&lc(t,a)),a.type===hc&&(a.patchFlag===-1&&(a=i[e]=al(a)),a.el=t.el),a.type===_c&&(a=i[e]=al(a),a.el=t.el,a.anchor=t.anchor),a.type===gc&&!a.el&&(a.el=t.el)}}function uc(e){let t=e.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:uc(t)}function dc(e){if(e)for(let t=0;t<e.length;t++)e[t].flags|=8}function fc(e){if(e.placeholder)return e.placeholder;let t=e.component;if(t)return fc(t.subTree);let n=e.suspense;return n&&n.activeBranch?fc(n.activeBranch):null}var pc=e=>e.__isSuspense,mc=Symbol(`_deferredEnter`),U=Symbol.for(`v-fgt`),hc=Symbol.for(`v-txt`),gc=Symbol.for(`v-cmt`),_c=Symbol.for(`v-stc`),vc=[],yc=null;function W(e=!1){vc.push(yc=e?null:[])}function bc(){vc.pop(),yc=vc[vc.length-1]||null}var xc=1;function Sc(e,t=!1){xc+=e,e<0&&yc&&t&&(yc.hasOnce=!0)}function Cc(e){return e.dynamicChildren=xc>0?yc||de:null,bc(),xc>0&&yc&&yc.push(e),e}function G(e,t,n,r,i,a){return Cc(K(e,t,n,r,i,a,!0))}function wc(e,t,n,r,i){return Cc(q(e,t,n,r,i,!0))}function Tc(e){return e?e.__v_isVNode===!0:!1}function Ec(e,t){return e.type===t.type&&e.key===t.key}var el=({key:e})=>e??null,tl=({ref:e,ref_key:t,ref_for:n})=>(typeof e==`number`&&(e=``+e),e==null?null:g(e)||mr(e)||h(e)?{i:vi,r:e,k:t,f:!!n}:e);function K(e,t=null,n=null,r=0,i=null,a=e===U?0:1,o=!1,s=!1){let c={__v_isVNode:!0,__v_skip:!0,type:e,props:t,key:t&&el(t),ref:t&&tl(t),scopeId:yi,slotScopeIds:null,children:n,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:a,patchFlag:r,dynamicProps:i,dynamicChildren:null,appContext:null,ctx:vi};return s?(ol(c,n),a&128&&e.normalize(c)):n&&(c.shapeFlag|=g(n)?8:16),xc>0&&!o&&yc&&(c.patchFlag>0||a&6)&&c.patchFlag!==32&&yc.push(c),c}var q=function(e,t=null,n=null,r=0,i=null,a=!1){var o;if(e&&e!==so||(e=gc),Tc(e)){let r=nl(e,t,!0);if(n&&ol(r,n),xc>0&&!a&&yc){let t=r.shapeFlag&6?yc.indexOf(e):-1;t>-1?yc[t]=r:yc.push(r)}return r.patchFlag=-2,r}if(o=e,h(o)&&`__vccOpts`in o&&(e=e.__vccOpts),t){t=function(e){return e?ur(e)?s({},e):vs(e)?s({},e[Sl]||e):e:null}(t);let{class:e,style:n}=t;e&&!g(e)&&(t.class=ue(e)),v(n)&&(ur(n)&&!d(n)&&(n=s({},n)),t.style=ae(n))}let c=g(e)?1:pc(e)?128:aa(e)?64:v(e)?4:h(e)?2:0;return K(e,t,n,r,i,c,a,!0)};function nl(e,t,n=!1,r=!1){let{props:i,ref:a,patchFlag:o,children:s,transition:c}=e,l=t?sl(i||{},t):i,u={__v_isVNode:!0,__v_skip:!0,type:e.type,props:l,key:l&&el(l),ref:t&&t.ref?n&&a?d(a)?a.concat(tl(t)):[a,tl(t)]:tl(t):a,scopeId:e.scopeId,slotScopeIds:e.slotScopeIds,children:s,target:e.target,targetStart:e.targetStart,targetAnchor:e.targetAnchor,staticCount:e.staticCount,shapeFlag:e.shapeFlag,patchFlag:t&&e.type!==U?o===-1?16:o|16:o,dynamicProps:e.dynamicProps,dynamicChildren:e.dynamicChildren,appContext:e.appContext,dirs:e.dirs,transition:c,component:e.component,suspense:e.suspense,ssContent:e.ssContent&&nl(e.ssContent),ssFallback:e.ssFallback&&nl(e.ssFallback),placeholder:e.placeholder,el:e.el,anchor:e.anchor,ctx:e.ctx,ce:e.ce,cacheIndex:e.cacheIndex};return c&&r&&ca(u,c.clone(u)),u}function rl(e=` `,t=0){return q(hc,null,e,t)}function J(e=``,t=!1){return t?(W(),wc(gc,null,e)):q(gc,null,e)}function il(e){return e==null||typeof e==`boolean`?q(gc):d(e)?q(U,null,e.slice()):Tc(e)?al(e):q(hc,null,String(e))}function al(e){return e.el===null&&e.patchFlag!==-1||e.memo?e:nl(e)}function ol(e,t){let n=0,{shapeFlag:r}=e;if(t==null)t=null;else if(d(t))n=16;else if(typeof t==`object`){if(r&65){let n=t.default;n&&(n._c&&(n._d=!1),ol(e,n()),n._c&&(n._d=!0));return}{n=32;let r=t._;!r&&!vs(t)?t._ctx=vi:r===3&&vi&&(vi.slots._===1?t._=1:(t._=2,e.patchFlag|=1024))}}else if(h(t)){if(r&65){ol(e,{default:t});return}t={default:t,_ctx:vi},n=32}else t=String(t),r&64?(n=16,t=[rl(t)]):n=8;e.children=t,e.shapeFlag|=n}function sl(...e){let t={};for(let n=0;n<e.length;n++){let r=e[n];for(let e in r)if(e===`class`)t.class!==r.class&&(t.class=ue([t.class,r.class]));else if(e===`style`)t.style=ae([t.style,r.style]);else if(a(e)){let n=t[e],i=r[e];i&&n!==i&&!(d(n)&&n.includes(i))?t[e]=n?[].concat(n,i):i:i==null&&n==null&&!o(e)&&(t[e]=i)}else e!==``&&(t[e]=r[e])}return t}function cl(e,t,n,r=null){ei(e,t,7,[n,r])}var ll=ts(),ul=0,dl=null,fl=()=>dl||vi,pl,ml;{let e=ie(),t=(t,n)=>{let r;return(r=e[t])||(r=e[t]=[]),r.push(n),e=>{r.length>1?r.forEach(t=>t(e)):r[0](e)}};pl=t(`__VUE_INSTANCE_SETTERS__`,e=>dl=e),ml=t(`__VUE_SSR_SETTERS__`,e=>vl=e)}var hl=e=>{let t=dl;return pl(e),e.scope.on(),()=>{e.scope.off(),pl(t)}},gl=()=>{dl&&dl.scope.off(),pl(null)};function _l(e){return e.vnode.shapeFlag&4}var vl=!1;function yl(e,t=!1,n=!1){t&&ml(t);let{props:r,children:i}=e.vnode,a=_l(e);ys(e,r,a,t),ic(e,i,n||t);let o=a?function(e,t){let n=e.type;e.accessCache=Object.create(null),e.proxy=new Proxy(e.ctx,po);let{setup:r}=n;if(r){ft();let n=e.setupContext=r.length>1?function(e){return{attrs:new Proxy(e.attrs,Cl),slots:e.slots,emit:e.emit,expose:t=>{e.exposed=t||{}}}}(e):null,i=hl(e),a=Er(r,e,0,[e.props,n]),o=y(a);if(pt(),i(),(o||e.sp)&&!ga(e)&&da(e),o){if(a.then(gl,gl),t)return a.then(n=>{ml(!0);try{bl(e,n,t)}finally{ml(!1)}}).catch(t=>{ti(t,e,0,void 0,!0),e.ssrRender=(e,t)=>t(`<!---->`)});e.asyncDep=a}else bl(e,a,t)}else xl(e,t)}(e,t):void 0;return t&&ml(!1),o}function bl(e,t,n){h(t)?e.type.__ssrInlineRender?e.ssrRender=t:e.render=t:v(t)&&(e.setupState=_r(t)),xl(e,n)}function xl(e,t,n){let r=e.type;e.render||=r.render||hn;{let t=hl(e);ft();try{go(e)}finally{pt(),t()}}}var Sl=Symbol(),Cl={get(e,t){return Ct(e,`get`,``),t===Sl?e:e[t]}};function wl(e){var t;return e.exposed?e.exposeProxy||=new Proxy(_r((t=e.exposed,!u(t,`__v_skip`)&&Object.isExtensible(t)&&te(t,`__v_skip`,!0),t)),{get(t,n){if(n in t)return t[n];if(n in uo)return uo[n](e)},has(e,t){return t in e||t in uo}}):e.proxy}var Tl=(e,t)=>yr(e,t,vl),El=`3.5.48`,eu=void 0,tu=typeof window<`u`&&window.trustedTypes;if(tu)try{eu=tu.createPolicy(`vue`,{createHTML:e=>e})}catch{}var nu=eu?e=>eu.createHTML(e):e=>e,ru=`http://www.w3.org/2000/svg`,iu=`http://www.w3.org/1998/Math/MathML`,au=typeof document<`u`?document:null,ou=au&&au.createElement(`template`),su={insert:(e,t,n)=>{t.insertBefore(e,n||null)},remove:e=>{let t=e.parentNode;t&&t.removeChild(e)},createElement:(e,t,n,r)=>{let i=t===`svg`?au.createElementNS(ru,e):t===`mathml`?au.createElementNS(iu,e):n?au.createElement(e,{is:n}):au.createElement(e);return e===`select`&&r&&r.multiple!=null&&i.setAttribute(`multiple`,r.multiple),i},createText:e=>au.createTextNode(e),createComment:e=>au.createComment(e),setText:(e,t)=>{e.nodeValue=t},setElementText:(e,t)=>{e.textContent=t},parentNode:e=>e.parentNode,nextSibling:e=>e.nextSibling,querySelector:e=>au.querySelector(e),setScopeId(e,t){e.setAttribute(t,``)},insertStaticContent(e,t,n,r,i,a){let o=n?n.previousSibling:t.lastChild;if(i&&(i===a||i.nextSibling))for(;t.insertBefore(i.cloneNode(!0),n),i!==a&&(i=i.nextSibling););else{ou.innerHTML=nu(r===`svg`?`<svg>${e}</svg>`:r===`mathml`?`<math>${e}</math>`:e);let i=ou.content;if(r===`svg`||r===`mathml`){let e=i.firstChild;for(;e.firstChild;)i.appendChild(e.firstChild);i.removeChild(e)}t.insertBefore(i,n)}return[o?o.nextSibling:t.firstChild,n?n.previousSibling:t.lastChild]}},cu=Symbol(`_vtc`),lu=Symbol(`_vod`),uu=Symbol(`_vsh`),du={name:`show`,beforeMount(e,{value:t},n){e[lu]=mu(e,n);let{transition:r}=n;r&&t?r.beforeEnter(e):fu(e,t)},mounted(e,{value:t},{transition:n}){n&&t&&n.enter(e)},updated(e,{value:t,oldValue:n},{transition:r}){!t!=!n&&(r?t?(r.beforeEnter(e),fu(e,!0),r.enter(e)):r.leave(e,()=>{fu(e,!1)}):fu(e,t))},beforeUnmount(e,{value:t}){fu(e,t)}};function fu(e,t){e.style.display=t?e[lu]:`none`,e[uu]=!t}var pu;function mu(e,{props:t}){let n=e.style.display,r=t&&t.style;return n===`none`&&r&&(_u(pu||=document.createElement(`div`),null,r),n=pu.style.display,pu.style.cssText=``),n===`none`?``:n}var hu=Symbol(``),gu=/(?:^|;)\s*display\s*:/;function _u(e,t,n){let r=e.style,i=g(n),a=!1;if(n&&!i){if(t){if(g(t))for(let e of t.split(`;`)){let t=e.slice(0,e.indexOf(`:`)).trim();n[t]??yu(r,t,``)}else for(let e in t)n[e]??yu(r,e,``)}for(let i in n){i===`display`&&(a=!0);let o=n[i];o==null?yu(r,i,``):Su(e,i,!g(t)&&t?t[i]:void 0,o)||yu(r,i,o)}}else if(i){if(t!==n){let e=r[hu];e&&(n+=`;`+e),r.cssText=n,a=gu.test(n)}}else t&&e.removeAttribute(`style`);lu in e&&(i&&t===n||(e[lu]=a?r.display:``),e[uu]&&(r.display=`none`))}var vu=/\s*!important$/;function yu(e,t,n){if(d(n))n.forEach(n=>yu(e,t,n));else if(n??=``,t.startsWith(`--`))vu.test(n)?e.setProperty(t,n.replace(vu,``),`important`):e.setProperty(t,n);else{let r=function(e,t){let n=xu[t];if(n)return n;let r=k(t);if(r!==`filter`&&r in e)return xu[t]=r;r=M(r);for(let n=0;n<bu.length;n++){let i=bu[n]+r;if(i in e)return xu[t]=i}return t}(e,t);vu.test(n)?e.setProperty(j(r),n.replace(vu,``),`important`):e[r]=n}}var bu=[`Webkit`,`Moz`,`ms`],xu={};function Su(e,t,n,r){return e.tagName===`TEXTAREA`&&(t===`width`||t===`height`)&&g(r)&&n===r}var Cu=`http://www.w3.org/1999/xlink`;function wu(e,t,n,r,i,a=F(t)){r&&t.startsWith(`xlink:`)?n==null?e.removeAttributeNS(Cu,t.slice(6,t.length)):e.setAttributeNS(Cu,t,n):n==null||a&&!fe(n)?e.removeAttribute(t):e.setAttribute(t,a?``:_(n)?String(n):n)}function Tu(e,t,n,r,i){if(t===`innerHTML`||t===`textContent`){n!=null&&(e[t]=t===`innerHTML`?nu(n):n);return}let a=e.tagName;if(t===`value`&&a!==`PROGRESS`&&!a.includes(`-`)){let r=a===`OPTION`?e.getAttribute(`value`)||``:e.value,i=n==null?e.type===`checkbox`?`on`:``:String(n);r===i&&`_value`in e||(e.value=i),n??e.removeAttribute(t),e._value=n;return}let o=!1;if(n===``||n==null){let r=typeof e[t];r===`boolean`?n=fe(n):n==null&&r===`string`?(n=``,o=!0):r===`number`&&(n=0,o=!0)}try{e[t]=n}catch{}o&&e.removeAttribute(i||t)}function Eu(e,t,n,r){e.addEventListener(t,n,r)}var ed=Symbol(`_vei`);function td(e,t,n,r,i=null){let a=e[ed]||(e[ed]={}),o=a[t];if(r&&o)o.value=r;else{let[n,s]=function(e){let t,n;for(;(n=e.match(nd))&&!rd.test(e);)t||={},e=e.slice(0,e.length-n[1].length),t[n[1].toLowerCase()]=!0;return[e[2]===`:`?e.slice(3):j(e.slice(2)),t]}(t);r?Eu(e,n,a[t]=function(e,t){let n=e=>{if(!e._vts)e._vts=Date.now();else if(e._vts<=n.attached)return;let r=n.value;if(d(r)){let n=e.stopImmediatePropagation;e.stopImmediatePropagation=()=>{n.call(e),e._stopped=!0};let i=r.slice(),a=[e];for(let n=0;n<i.length&&!e._stopped;n++){let e=i[n];e&&ei(e,t,5,a)}}else ei(r,t,5,[e])};return n.value=e,n.attached=od(),n}(r,i),s):o&&(function(e,t,n,r){e.removeEventListener(t,n,r)}(e,n,o,s),a[t]=void 0)}}var nd=/(Once|Passive|Capture)$/,rd=/^on:?(?:Once|Passive|Capture)$/,id=0,ad=Promise.resolve(),od=()=>id||=(ad.then(()=>id=0),Date.now()),sd=e=>e.charCodeAt(0)===111&&e.charCodeAt(1)===110&&e.charCodeAt(2)>96&&e.charCodeAt(2)<123,cd=(e,t,n,r,i,s)=>{let c=i===`svg`;t===`class`?function(e,t,n){let r=e[cu];r&&(t=(t?[t,...r]:[...r]).join(` `)),t==null?e.removeAttribute(`class`):n?e.setAttribute(`class`,t):e.className=t}(e,r,c):t===`style`?_u(e,n,r):a(t)?o(t)||td(e,t,n,r,s):(t[0]===`.`?(t=t.slice(1),1):t[0]===`^`?(t=t.slice(1),0):function(e,t,n,r){if(r)return!!(t===`innerHTML`||t===`textContent`||t in e&&sd(t)&&h(n));if(t===`spellcheck`||t===`draggable`||t===`translate`||t===`autocorrect`||t===`sandbox`&&e.tagName===`IFRAME`||t===`form`||t===`list`&&e.tagName===`INPUT`||t===`type`&&e.tagName===`TEXTAREA`)return!1;if(t===`width`||t===`height`){let t=e.tagName;if(t===`IMG`||t===`VIDEO`||t===`CANVAS`||t===`SOURCE`)return!1}return sd(t)&&g(n)?!1:t in e}(e,t,r,c))?(Tu(e,t,r),e.tagName.includes(`-`)||t!==`value`&&t!==`checked`&&t!==`selected`||wu(e,t,r,c,s,t!==`value`)):e._isVueCE&&(function(e,t){let n=e._def.props;if(!n)return!1;let r=k(t);return Array.isArray(n)?n.some(e=>k(e)===r):Object.keys(n).some(e=>k(e)===r)}(e,t)||e._def.__asyncLoader&&(/[A-Z]/.test(t)||!g(r)))?Tu(e,k(t),r,s,t):(t===`true-value`?e._trueValue=r:t===`false-value`&&(e._falseValue=r),wu(e,t,r,c))},ld=e=>{let t=e.props[`onUpdate:modelValue`]||!1;return d(t)?e=>ee(t,e):t};function ud(e){e.target.composing=!0}function dd(e){let t=e.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event(`input`)))}var fd=Symbol(`_assign`),pd=Symbol(`_initialValue`);function md(e,t,n){return t&&(e=e.trim()),n&&(e=ne(e)),e}var hd={created(e,{modifiers:{lazy:t,trim:n,number:r}},i){e.parentNode&&(e.type===`text`?e[pd]=e.defaultValue.replace(/[\r\n]/g,``):e.type===`textarea`&&(e[pd]=e.defaultValue.replace(/\r\n?/g,`
`))),e[fd]=ld(i);let a=r||i.props&&i.props.type===`number`;Eu(e,t?`change`:`input`,t=>{t.target.composing||e[fd](md(e.value,n,a))}),(n||a)&&Eu(e,`change`,()=>{e.value=md(e.value,n,a)}),t||(Eu(e,`compositionstart`,ud),Eu(e,`compositionend`,dd),Eu(e,`change`,dd))},mounted(e,{value:t,modifiers:{trim:n,number:r}}){let i=t??``,a=e[pd];delete e[pd],a!==void 0&&(e.type===`text`||e.type===`textarea`)&&e.value!==a?e[fd](md(e.value,n,r)):e.value=i},beforeUpdate(e,{value:t,oldValue:n,modifiers:{lazy:r,trim:i,number:a}},o){if(e[fd]=ld(o),e.composing)return;let s=(a||e.type===`number`)&&!/^0\d/.test(e.value)?ne(e.value):e.value,c=t??``;if(s===c)return;let l=e.getRootNode();(l instanceof Document||l instanceof ShadowRoot)&&l.activeElement===e&&e.type!==`range`&&(r&&t===n||i&&e.value.trim()===c)||(e.value=c)}},gd={deep:!0,created(e,t,n){e[fd]=ld(n),Eu(e,`change`,()=>{let t=e._modelValue,n=bd(e),r=e.checked,i=e[fd];if(d(t)){let e=R(t,n),a=e!==-1;if(r&&!a)i(t.concat(n));else if(!r&&a){let n=[...t];n.splice(e,1),i(n)}}else if(p(t)){let e=new Set(t);r?e.add(n):e.delete(n),i(e)}else i(xd(e,r))})},mounted:_d,beforeUpdate(e,t,n){e[fd]=ld(n),_d(e,t,n)}};function _d(e,{value:t,oldValue:n},r){e._modelValue=t;let i;if(d(t))i=R(t,r.props.value)>-1;else if(p(t))i=t.has(r.props.value);else{if(t===n)return;i=me(t,xd(e,!0))}e.checked!==i&&(e.checked=i)}var vd={deep:!0,created(e,{value:t,modifiers:{number:n}},r){e._modelValue=t,Eu(e,`change`,()=>{let t=Array.prototype.filter.call(e.options,e=>e.selected).map(e=>n?ne(bd(e)):bd(e)),r=e.multiple,i=r?p(e._modelValue)?new Set(t):t:t[0],a=e._pendingValue=[r,r?d(i)?t.slice():t:i];try{e[fd](i)}finally{ui(()=>{e._pendingValue===a&&(e._pendingValue=void 0)})}}),e[fd]=ld(r)},mounted(e,{value:t,modifiers:{number:n}}){yd(e,t,n)},beforeUpdate(e,{value:t},n){e._modelValue=t,e[fd]=ld(n)},updated(e,{value:t,modifiers:{number:n}}){let r=e._pendingValue;e._pendingValue=void 0,r&&r[0]===e.multiple&&function(e,t,n){if(!n||d(e))return me(e,t);if(p(e)){if(e.size!==t.length)return!1;for(let n of t)if(!e.has(n))return!1;return!0}return!1}(t,r[1],r[0])||yd(e,t,n)}};function yd(e,t,n=!1){let r=e.multiple,i=d(t);if(!r||i||p(t)){for(let a=0,o=e.options.length;a<o;a++){let o=e.options[a],s=bd(o);if(r){if(i){let e=typeof s;o.selected=e===`string`||e===`number`?t.some(e=>String(e)===String(s)):R(t,s)>-1}else o.selected=t.has(s)||n&&typeof s==`string`&&t.has(ne(s))}else if(me(bd(o),t)){e.selectedIndex!==a&&(e.selectedIndex=a);return}}!r&&e.selectedIndex!==-1&&(e.selectedIndex=-1)}}function bd(e){return`_value`in e?e._value:e.value}function xd(e,t){let n=t?`_trueValue`:`_falseValue`;return n in e?e[n]:t}var Sd=s({patchProp:cd},su),Cd,wd=((...e)=>{let t=(Cd||=function(e){return function(e,t){let n=ie();n.__VUE__=!0;let{insert:r,remove:i,patchProp:a,createElement:o,createText:c,createComment:l,setText:d,setElementText:f,parentNode:p,nextSibling:m,setScopeId:g=hn,insertStaticContent:_}=e,y=(e,t,n,r=null,i=null,a=null,o=void 0,s=null,c=!!t.dynamicChildren)=>{if(e===t)return;e&&!Ec(e,t)&&(r=z(e),I(e,i,a,!0),e=null),t.patchFlag===-2&&(c=!1,t.dynamicChildren=null),t.dynamicChildren&&e&&e.dynamicChildren&&e.dynamicChildren.hasOnce&&(t.dynamicChildren===de&&(t.dynamicChildren=[]),t.dynamicChildren.hasOnce=!0);let{type:l,ref:u,shapeFlag:d}=t;switch(l){case hc:b(e,t,n,r);break;case gc:x(e,t,n,r);break;case _c:e??S(t,n,r,o);break;case U:ne(e,t,n,r,i,a,o,s,c);break;default:d&1?E(e,t,n,r,i,a,o,s,c):d&6?re(e,t,n,r,i,a,o,s,c):(d&64||d&128)&&l.process(e,t,n,r,i,a,o,s,c,B)}u!=null&&i?ma(u,e&&e.ref,a,t||e,!t):u==null&&e&&e.ref!=null&&ma(e.ref,null,a,e,!0)},b=(e,t,n,i)=>{if(e==null)r(t.el=c(t.children),n,i);else{let n=t.el=e.el;t.children!==e.children&&d(n,t.children)}},x=(e,t,n,i)=>{e==null?r(t.el=l(t.children||``),n,i):t.el=e.el},S=(e,t,n,r)=>{[e.el,e.anchor]=_(e.children,t,n,r,e.el,e.anchor)},C=({el:e,anchor:t},n,i)=>{let a;for(;e&&e!==t;)a=m(e),r(e,n,i),e=a;r(t,n,i)},w=({el:e,anchor:t})=>{let n;for(;e&&e!==t;)n=m(e),i(e),e=n;i(t)},E=(e,t,n,r,i,a,o,s,c)=>{if(t.type===`svg`?o=`svg`:t.type===`math`&&(o=`mathml`),e==null)O(t,n,r,i,a,o,s,c);else{let n=e.el&&e.el._isVueCE?e.el:null;try{n&&n._beginPatch(),N(e,t,i,a,o,s,c)}finally{n&&n._endPatch()}}},O=(e,t,n,i,s,c,l,u)=>{let d,p,{props:m,shapeFlag:h,transition:g,dirs:_}=e;if(d=e.el=o(e.type,c,m&&m.is,m),h&8?f(d,e.children):h&16&&M(e.children,d,null,i,s,sc(e,c),l,u),_&&Ci(e,null,i,`created`),A(d,e,e.scopeId,l,i),m){for(let e in m)e!==`value`&&!T(e)&&a(d,e,null,m[e],c,i);`value`in m&&a(d,`value`,null,m.value,c),(p=m.onVnodeBeforeMount)&&cl(p,i,e)}_&&Ci(e,null,i,`beforeMount`);let v=function(e,t){return(!e||e&&!e.pendingBranch)&&t&&!t.persisted}(s,g);v?g.beforeEnter(d):g&&!g.persisted&&(d[mc]=!0),r(d,t,n),((p=m&&m.onVnodeMounted)||v||_)&&oc(()=>{p&&cl(p,i,e),v&&g.enter(d),_&&Ci(e,null,i,`mounted`)},s)},A=(e,t,n,r,i)=>{if(n&&g(e,n),r)for(let t=0;t<r.length;t++)g(e,r[t]);if(i){let n=i.subTree;if(t===n||pc(n.type)&&(n.ssContent===t||n.ssFallback===t)){let t=i.vnode;A(e,t,t.scopeId,t.slotScopeIds,i.parent)}}},M=(e,t,n,r,i,a,o,s,c=0)=>{for(let l=c;l<e.length;l++){let c=e[l]=s?al(e[l]):il(e[l]);y(null,c,t,n,r,i,a,o,s)}},N=(e,t,n,r,i,o,s)=>{let c=t.el=e.el,{patchFlag:l,dynamicChildren:u,dirs:d}=t;l|=e.patchFlag&16;let p=e.props||D,m=t.props||D,h;if(n&&cc(n,!1),(h=m.onVnodeBeforeUpdate)&&cl(h,n,t,e),d&&Ci(t,e,n,`beforeUpdate`),n&&cc(n,!0),u&&(!e.dynamicChildren||e.dynamicChildren.length!==u.length)&&(l=0,s=!1,u=null),(p.innerHTML&&m.innerHTML==null||p.textContent&&m.textContent==null)&&f(c,``),u?P(e.dynamicChildren,u,c,n,r,sc(t,i),o):s||le(e,t,c,null,n,r,sc(t,i),o,!1),l>0){if(l&16)te(c,p,m,n,i);else if(l&2&&p.class!==m.class&&a(c,`class`,null,m.class,i),l&4&&a(c,`style`,p.style,m.style,i),l&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let r=e[t],o=p[r],s=m[r];(s!==o||r===`value`)&&a(c,r,o,s,i,n)}}l&1&&e.children!==t.children&&f(c,t.children)}else!s&&u==null&&te(c,p,m,n,i);((h=m.onVnodeUpdated)||d)&&oc(()=>{h&&cl(h,n,t,e),d&&Ci(t,e,n,`updated`)},r)},P=(e,t,n,r,i,a,o)=>{for(let s=0;s<t.length;s++){let c=e[s],l=t[s],u=c.el||fc(c),d=u&&(c.type===U||!Ec(c,l)||c.shapeFlag&198)?p(u):n;y(c,l,d,null,r,i,a,o,!0)}},te=(e,t,n,r,i)=>{if(t!==n){if(t!==D)for(let o in t)!T(o)&&!(o in n)&&a(e,o,t[o],null,i,r);for(let o in n){if(T(o))continue;let s=n[o],c=t[o];s!==c&&o!==`value`&&a(e,o,c,s,i,r)}`value`in n&&a(e,`value`,t.value,n.value,i)}},ne=(e,t,n,i,a,o,s,l,u)=>{let d=t.el=e?e.el:c(``),f=t.anchor=e?e.anchor:c(``),{patchFlag:p,dynamicChildren:m,slotScopeIds:h}=t;h&&(l=l?l.concat(h):h),e==null?(r(d,n,i),r(f,n,i),M(t.children||[],n,f,a,o,s,l,u)):p>0&&p&64&&m&&e.dynamicChildren&&e.dynamicChildren.length===m.length?(P(e.dynamicChildren,m,n,a,o,s,l),(t.key!=null||a&&t===a.subTree)&&lc(e,t,!0)):le(e,t,n,f,a,o,s,l,u)},re=(e,t,n,r,i,a,o,s,c)=>{t.slotScopeIds=s,e==null?t.shapeFlag&512?i.ctx.activate(t,n,r,o,c):ae(t,n,r,i,a,o,c):oe(e,t,c)},ae=(e,t,n,r,i,a,o)=>{let s=e.component=function(e,t,n){let r=e.type,i=(t?t.appContext:e.appContext)||ll,a={uid:ul++,vnode:e,type:r,parent:t,appContext:i,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new ye(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(i.provides),ids:t?t.ids:[``,0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:Cs(r,i),emitsOptions:ss(r,i),emit:null,emitted:null,propsDefaults:D,inheritAttrs:r.inheritAttrs,ctx:D,data:D,props:D,attrs:D,slots:D,refs:D,setupState:D,setupContext:null,suspense:n,suspenseId:n?n.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return a.ctx={_:a},a.root=t?t.root:a,a.emit=as.bind(null,a),e.ce&&e.ce(a),a}(e,r,i);if(_a(e)&&(s.ctx.renderer=B),yl(s,!1,o),s.asyncDep){if(i&&i.registerDep(s,se,o,a),!e.el){let r=s.subTree=q(gc);x(null,r,t,n),e.placeholder=r.el}}else se(s,e,t,n,i,a,o)},oe=(e,t,n)=>{let r=t.component=e.component;if(function(e,t,n){let{props:r,children:i,component:a}=e,{props:o,children:s,patchFlag:c}=t,l=a.emitsOptions;if(t.dirs||t.transition)return!0;if(n&&c>=0){if(c&1024)return!0;if(c&16)return r?ps(r,o,l):!!o;if(c&8){let e=t.dynamicProps;for(let t=0;t<e.length;t++){let n=e[t];if(ms(o,r,n)&&!cs(l,n))return!0}}}else return(i||s)&&(!s||!s.$stable)?!0:r===o?!1:r?!o||ps(r,o,l):!!o;return!1}(e,t,n)){if(r.asyncDep&&!r.asyncResolved){t.el=e.el,t.placeholder=e.placeholder,ce(r,t,n);return}r.next=t,r.update()}else t.el=e.el,t.placeholder=e.placeholder,r.vnode=t},se=(e,t,n,r,i,a,o)=>{let s=()=>{if(e.isMounted){let{next:t,bu:n,u:r,parent:s,vnode:c}=e;{let n=uc(e);if(n){t&&(t.el=c.el,ce(e,t,o)),n.asyncDep.then(()=>{let t=()=>{e.job.flags&8||(i&&i.pendingBranch?oc(t,i):l())};t.flags=48,oc(t,i)});return}}let u=t,d;cc(e,!1),t?(t.el=c.el,ce(e,t,o)):t=c,n&&ee(n),(d=t.props&&t.props.onVnodeBeforeUpdate)&&cl(d,s,t,c),cc(e,!0);let f=ls(e),m=e.subTree;e.subTree=f,y(m,f,p(m.el||fc(m)),z(m),e,i,a),t.el=f.el,u===null&&hs(e,f.el),r&&oc(r,i),(d=t.props&&t.props.onVnodeUpdated)&&oc(()=>cl(d,s,t,c),i)}else{let o,{el:s,props:c}=t,{bm:l,m:u,parent:d,root:f,type:p}=e,m=ga(t);if(cc(e,!1),l&&ee(l),!m&&(o=c&&c.onVnodeBeforeMount)&&cl(o,d,t),cc(e,!0),s&&_e){let t=()=>{e.subTree=ls(e),_e(s,e.subTree,e,i,null)};m&&p.__asyncHydrate?p.__asyncHydrate(s,e,t):t()}else{f.ce&&f.ce._hasShadowRoot()&&f.ce._injectChildStyle(p,e.parent?e.parent.type:void 0);let o=e.subTree=ls(e);y(null,o,n,r,e,i,a),t.el=o.el}if(u&&oc(u,i),!m&&(o=c&&c.onVnodeMounted)){let e=t;oc(()=>cl(o,d,e),i)}(t.shapeFlag&256||d&&ga(d.vnode)&&d.vnode.shapeFlag&256)&&e.a&&oc(e.a,i),e.isMounted=!0,t=n=r=null}};e.scope.on();let c=e.effect=new we(s);e.scope.off();let l=e.update=c.run.bind(c),u=e.job=c.runIfDirty.bind(c);u.i=e,u.id=e.uid,c.scheduler=()=>di(u),cc(e,!0),l()},ce=(e,t,n)=>{t.component=e;let r=e.vnode.props;e.vnode=t,e.next=null,function(e,t,n,r){let{props:i,attrs:a,vnode:{patchFlag:o}}=e,s=dr(i),[c]=e.propsOptions,l=!1;if((r||o>0)&&!(o&16)){if(o&8){let n=e.vnode.dynamicProps;for(let r=0;r<n.length;r++){let o=n[r];if(cs(e.emitsOptions,o))continue;let d=t[o];if(c){if(u(a,o))d!==a[o]&&(a[o]=d,l=!0);else{let t=k(o);i[t]=xs(c,s,t,d,e,!1)}}else d!==a[o]&&(a[o]=d,l=!0)}}}else{bs(e,t,i,a)&&(l=!0);let r;for(let a in s)t&&(u(t,a)||(r=j(a))!==a&&u(t,r))||(c?n&&(n[a]!==void 0||n[r]!==void 0)&&(i[a]=xs(c,s,a,void 0,e,!0)):delete i[a]);if(a!==s)for(let e in a)t&&u(t,e)||(delete a[e],l=!0)}l&&wt(e.attrs,`set`,``)}(e,t.props,r,n),ac(e,t.children,n),ft(),pi(e),pt()},le=(e,t,n,r,i,a,o,s,c=!1)=>{let l=e&&e.children,u=e?e.shapeFlag:0,d=t.children,{patchFlag:p,shapeFlag:m}=t;if(p>0){if(p&128){F(l,d,n,r,i,a,o,s,c);return}if(p&256){ue(l,d,n,r,i,a,o,s,c);return}}m&8?(u&16&&R(l,i,a),d!==l&&f(n,d)):u&16?m&16?F(l,d,n,r,i,a,o,s,c):R(l,i,a,!0):(u&8&&f(n,``),m&16&&M(d,n,r,i,a,o,s,c))},ue=(e,t,n,r,i,a,o,s,c)=>{e||=de,t||=de;let l=e.length,u=t.length,d=Math.min(l,u),f=0;for(;f<d;f++){let r=t[f]=c?al(t[f]):il(t[f]);y(e[f],r,n,null,i,a,o,s,c)}l>u?R(e,i,a,!0,!1,d):M(t,n,r,i,a,o,s,c,d)},F=(e,t,n,r,i,a,o,s,c)=>{let l=0,u=t.length,d=e.length-1,f=u-1;for(;l<=d&&l<=f;){let r=e[l],u=t[l]=c?al(t[l]):il(t[l]);if(Ec(r,u))y(r,u,n,null,i,a,o,s,c);else break;l++}for(;l<=d&&l<=f;){let r=e[d],l=t[f]=c?al(t[f]):il(t[f]);if(Ec(r,l))y(r,l,n,null,i,a,o,s,c);else break;d--,f--}if(l>d){if(l<=f){let e=f+1,d=e<u?t[e].el:r;for(;l<=f;)y(null,t[l]=c?al(t[l]):il(t[l]),n,d,i,a,o,s,c),l++}}else if(l>f)for(;l<=d;)I(e[l],i,a,!0),l++;else{let p=l,m=l,h=new Map;for(l=m;l<=f;l++){let e=t[l]=c?al(t[l]):il(t[l]);e.key!=null&&h.set(e.key,l)}let g,_=0,v=f-m+1,b=!1,x=0,S=Array(v);for(l=0;l<v;l++)S[l]=0;for(l=p;l<=d;l++){let r=e[l],u;if(_>=v)I(r,i,a,!0);else{if(r.key!=null)u=h.get(r.key);else for(g=m;g<=f;g++)if(S[g-m]===0&&Ec(r,t[g])){u=g;break}u===void 0?I(r,i,a,!0):(S[u-m]=l+1,u>=x?x=u:b=!0,y(r,t[u],n,null,i,a,o,s,c),_++)}}let C=b?function(e){let t=e.slice(),n=[0],r,i,a,o,s,c=e.length;for(r=0;r<c;r++){let c=e[r];if(c!==0){if(i=n[n.length-1],e[i]<c){t[r]=i,n.push(r);continue}for(a=0,o=n.length-1;a<o;)s=a+o>>1,e[n[s]]<c?a=s+1:o=s;c<e[n[a]]&&(a>0&&(t[r]=n[a-1]),n[a]=r)}}for(a=n.length,o=n[a-1];a-->0;)n[a]=o,o=t[o];return n}(S):de;for(g=C.length-1,l=v-1;l>=0;l--){let e=m+l,d=t[e],f=t[e+1],p=e+1<u?f.el||fc(f):r;S[l]===0?y(null,d,n,p,i,a,o,s,c):b&&(g<0||l!==C[g]?fe(d,n,p,2):g--)}}},fe=(e,t,n,a,o=null)=>{let{el:s,type:c,transition:l,children:u,shapeFlag:d}=e;if(d&6)fe(e.component.subTree,t,n,a);else if(d&128)e.suspense.move(t,n,a);else if(d&64)c.move(e,t,n,B);else if(c===U){r(s,t,n);for(let e=0;e<u.length;e++)fe(u[e],t,n,a);r(e.anchor,t,n)}else if(c===_c)C(e,t,n);else if(a!==2&&d&1&&l){if(a===0)l.persisted&&!s[oa]?r(s,t,n):(l.beforeEnter(s),r(s,t,n),oc(()=>l.enter(s),o));else{let{leave:a,delayLeave:o,afterLeave:c}=l,u=()=>{e.ctx.isUnmounted?i(s):r(s,t,n)},d=()=>{let e=s._isLeaving||!!s[oa];s._isLeaving&&s[oa](!0),l.persisted&&!e?u():a(s,()=>{u(),c&&c()})};o?o(s,u,d):d()}}else r(s,t,n)},I=(e,t,n,r=!1,i=!1)=>{let{type:a,props:o,ref:s,children:c,dynamicChildren:l,shapeFlag:u,patchFlag:d,dirs:f,cacheIndex:p,memo:m}=e;if((d===-2||l&&l.hasOnce)&&(i=!1),s!=null&&(ft(),ma(s,null,n,e,!0),pt()),p==null||e.ctx&&e.ctx!==t||(t.renderCache[p]=void 0),u&256&&t.ctx.deactivate(e))return;let h=u&1&&f,g=!ga(e),_;if(g&&(_=o&&o.onVnodeBeforeUnmount)&&cl(_,t,e),u&6)me(e.component,n,r);else{if(u&128){e.suspense.unmount(n,r);return}h&&Ci(e,null,t,`beforeUnmount`),u&64?e.type.remove(e,t,n,B,r):l&&!l.hasOnce&&(a!==U||d>0&&d&64)?R(l,t,n,!1,!0):(a===U&&d&384||!i&&u&16)&&R(c,t,n),r&&pe(e)}let v=m!=null&&p==null;(g&&(_=o&&o.onVnodeUnmounted)||h||v)&&oc(()=>{_&&cl(_,t,e),h&&Ci(e,null,t,`unmounted`),v&&(e.el=null)},n)},pe=e=>{let{type:t,el:n,anchor:r,transition:a}=e,o=t===U;if(o&&!a){L(n,r);return}if(t===_c){w(e),a&&!a.persisted&&a.afterLeave&&a.afterLeave();return}let s=o?la(e):e,c=()=>{o?p(n)&&L(n,r):i(n),a&&!a.persisted&&a.afterLeave&&a.afterLeave()};if(s&&s.shapeFlag&1&&a&&!a.persisted){let{leave:e,delayLeave:t}=a,n=s.el,r=()=>e(n,c);t?t(n,c,r):r()}else c()},L=(e,t)=>{let n;for(;e!==t;)n=m(e),i(e),e=n;i(t)},me=(e,t,n)=>{let{bum:r,scope:i,job:a,subTree:o,um:s,m:c,a:l}=e;dc(c),dc(l),r&&ee(r),i.stop(),a?(a.flags|=8,I(o,e,t,n)):o&&(o.transition=e.vnode.transition,I(o,e,t,n)),s&&oc(s,t);let u=()=>{e.isUnmounted=!0};u.flags=16,oc(u,t)},R=(e,t,n,r=!1,i=!1,a=0)=>{for(let o=a;o<e.length;o++)I(e[o],t,n,r,i)},z=e=>{if(e.shapeFlag&6)return z(e.component.subTree);if(e.shapeFlag&128)return e.suspense.next();let t=m(e.anchor||e.el),n=t&&t[ia];return n?m(n):t},he=(e,t,n)=>{(function(e,t){if(hi){e();return}let n=t===void 0?void 0:new Set(ai);e(),hi=!0;try{pi(void 0,t),mi(void 0,n,t)}finally{hi=!1}})(()=>{e==null?t._vnode&&I(t._vnode,null,null,!0):y(t._vnode||null,e,t,null,null,null,n),t._vnode=e},e&&t._vnode?void 0:e&&e.component?e.component.uid:ul)},B={p:y,um:I,m:fe,r:pe,mt:ae,mc:M,pc:le,pbc:P,n:z,o:e},ge,_e;return{render:he,hydrate:ge,createApp:function(e,t){return function(t,n=null){h(t)||(t=s({},t)),n!=null&&!v(n)&&(n=null);let r=ts(),i=new WeakSet,a=[],o=!1,c=r.app={_uid:ns++,_component:t,_props:n,_container:null,_context:r,_instance:null,version:El,get config(){return r.config},set config(e){},use(e,...t){return i.has(e)||(e&&h(e.install)?(i.add(e),e.install(c,...t)):h(e)&&(i.add(e),e(c,...t))),c},mixin(e){return r.mixins.includes(e)||r.mixins.push(e),c},component(e,t){return t?(r.components[e]=t,c):r.components[e]},directive(e,t){return t?(r.directives[e]=t,c):r.directives[e]},mount(i,a,s){if(!o){let a=c._ceVNode||q(t,n);return a.appContext=r,s===!0?s=`svg`:s===!1&&(s=void 0),e(a,i,s),o=!0,c._container=i,i.__vue_app__=c,wl(a.component)}},onUnmount(e){a.push(e)},unmount(){o&&(ei(a,c._instance,16),e(null,c._container),delete c._container.__vue_app__)},provide(e,t){return r.provides[e]=t,c},runWithContext(e){let t=rs;rs=c;try{return e()}finally{rs=t}}};return c}}(he,ge)}}(e)}(Sd)).createApp(...e),{mount:n}=t;return t.mount=e=>{let r=g(e)?document.querySelector(e):e;if(!r)return;let i=t._component;h(i)||i.render||i.template||(i.template=r.innerHTML),r.nodeType===1&&(r.textContent=``);let a=n(r,!1,function(e){if(e instanceof SVGElement)return`svg`;if(typeof MathMLElement==`function`&&e instanceof MathMLElement)return`mathml`}(r));return r instanceof Element&&(r.removeAttribute(`v-cloak`),r.setAttribute(`data-v-app`,``)),a},t}),Td=[`x`,`y`,`z`,`w`,`v`,`u`],Ed={2:`²`,3:`³`},ef=[.1,0,0];function tf(e){return Td[e]??`x${function(e){return String(e).split(``).map(e=>`₀₁₂₃₄₅₆₇₈₉`[Number(e)]).join(``)}(e+1)}`}function nf(e){return Td[e]?`d${Td[e]}`:`dx${e+1}`}function rf(e){let t=[...e].sort((e,t)=>e-t),n=new Map;for(let e of t)n.set(e,(n.get(e)??0)+1);let r=t.length===0?`1`:[...n].map(([e,t])=>`${tf(e)}${Ed[t]??``}`).join(``);return{key:function(e){if(e.length===0)return`one`;if(e.every(e=>e<3)){let t=[0,0,0];for(let n of e)t[n]++;let n=``;for(let e=0;e<t.length;e++)t[e]>0&&(n+=[`x`,`y`,`z`][e],t[e]>1&&(n+=t[e]));return n}return e.map(e=>Td[e]??`x${e+1}`).join(`*`)}(t),label:r,degree:t.length,factors:t}}function af(e,t){return`${nf(e)}_${t}`}function of(e){if(e===`one`)return[];let t=/^([xyz])([23])?([xyz])?([23])?([xyz])?$/.exec(e);if(t){let e=[];for(let n=1;n<t.length;n+=2){let r=t[n];if(!r)continue;let i=r===`x`?0:r===`y`?1:2,a=Number(t[n+1]??1);for(let t=0;t<a;t++)e.push(i)}if(e.length<=3)return e}let n=e.split(`*`),r=[];for(let e of n){let t=Td.indexOf(e);if(t>=0){r.push(t);continue}let n=/^x(\d+)$/.exec(e);if(!n)return null;r.push(Number(n[1])-1)}return r.length<=3?r:null}function sf(e,t){let n=e.indexOf(`_`);if(n<0)return!1;let r=pf(e.slice(0,n)),i=of(e.slice(n+1));return r>=0&&r<t&&i!==null&&i.every(e=>e>=0&&e<t)}function cf(e,t){let n=`${nf(t)}_`,r=[];for(let[t,i]of Object.entries(e)){if(!t.startsWith(n)||!i)continue;let e=of(t.slice(n.length));e&&r.push(rf(e))}return r}function lf(e={},t=3){let n={__dimensions:t};for(let[t,r]of Object.entries(e))r!==void 0&&r!==0&&(n[t]=r);return n}var uf=lf({dx_x:-10,dx_y:10,dy_x:28,dy_y:-1,dy_xz:-1,dz_xy:1,dz_z:-8/3});function df(e){return Number.isInteger(e.__dimensions)?Math.max(2,e.__dimensions):3}var ff=new WeakMap;function pf(e){let t=Td.indexOf(e.slice(1));if(e.startsWith(`d`)&&t>=0)return t;let n=/^dx(\d+)$/.exec(e);return n?Number(n[1])-1:-1}var mf=(e,t,n)=>{let r=function(e){let t=ff.get(e);if(t)return t;let n=Array.from({length:df(e)},()=>[]);for(let[t,r]of Object.entries(e)){if(t===`__dimensions`||!r)continue;let e=t.indexOf(`_`);if(e<0)continue;let i=pf(t.slice(0,e)),a=of(t.slice(e+1));i>=0&&i<n.length&&a?.every(e=>e<n.length)&&n[i].push({coefficient:r,factors:a})}return ff.set(e,n),n}(t);for(let t=0;t<r.length;t++){let i=0;for(let n of r[t]){let t=n.coefficient;for(let r of n.factors)t*=e[r];i+=t}n[t]=i}};function hf(e){let t=Math.abs(e);if(t>=1e21||t>0&&t<1e-4)return String(Number(e.toExponential(2)));let n=t>=100?e.toFixed(0):t>=10?e.toFixed(1):t>=1?e.toFixed(2):t>=.01?e.toFixed(3):e.toFixed(4);return String(Number(n))}function gf(e,t){let n=``;for(let r of cf(e,t)){let i=e[af(t,r.key)];if(!i)continue;let a=Math.abs(i),o=r.label===`1`?hf(a):a===1?r.label:`${hf(a)}${r.label}`;n?n+=i<0?` − ${o}`:` + ${o}`:n=i<0?`−${o}`:o}return n||`0`}var _f=[`lorenz`,`rossler`,`aizawa`,`thomas`,`halvorsen`,`custom`];function vf(e){return{...e,parameters:Object.fromEntries(e.spec.map(e=>[e.key,e.defaultValue]))}}var yf={lorenz:vf({name:`Lorenz`,description:`A Rayleigh convection model (1963): a two-winged “butterfly.”`,equation:`ẋ = σ(y − x)<br>ẏ = x(ρ − z) − y<br>ż = xy − βz`,spec:[{key:`sigma`,label:`σ`,min:0,max:30,step:.1,defaultValue:10},{key:`rho`,label:`ρ`,min:0,max:60,step:.5,defaultValue:28},{key:`beta`,label:`β (8/3)`,min:0,max:8,step:.001,defaultValue:8/3}],derivative(e,t,n){let[r,i,a]=e;n[0]=t.sigma*(i-r),n[1]=r*(t.rho-a)-i,n[2]=r*i-t.beta*a},dimensions:3,start:[.1,0,0]}),rossler:vf({name:`Rössler`,description:`A ribbon winding into a spiral, with just one nonlinear term.`,equation:`ẋ = −y − z<br>ẏ = x + ay<br>ż = b + z(x − c)`,spec:[{key:`a`,label:`a`,min:0,max:.6,step:.005,defaultValue:.2},{key:`b`,label:`b`,min:0,max:.6,step:.005,defaultValue:.2},{key:`c`,label:`c`,min:0,max:20,step:.1,defaultValue:5.7}],derivative(e,t,n){let[r,i,a]=e;n[0]=-i-a,n[1]=r+t.a*i,n[2]=t.b+a*(r-t.c)},dimensions:3,start:[1,1,1]}),aizawa:vf({name:`Aizawa`,description:`A torus-like attractor pierced by the z-axis.`,equation:`ẋ = (z − b)x − dy<br>ẏ = dx + (z − b)y<br>ż = c + az − z³/3 − (x² + y²)(1 + ez) + fzx³`,spec:[{key:`a`,label:`a`,min:0,max:2,step:.01,defaultValue:.95},{key:`b`,label:`b`,min:0,max:2,step:.01,defaultValue:.7},{key:`c`,label:`c`,min:0,max:2,step:.01,defaultValue:.6},{key:`d`,label:`d`,min:0,max:6,step:.05,defaultValue:3.5},{key:`e`,label:`e`,min:0,max:1,step:.01,defaultValue:.25},{key:`f`,label:`f`,min:0,max:1,step:.01,defaultValue:.1}],derivative(e,t,n){let[r,i,a]=e;n[0]=(a-t.b)*r-t.d*i,n[1]=t.d*r+(a-t.b)*i,n[2]=t.c+t.a*a-a*a*a/3-(r*r+i*i)*(1+t.e*a)+t.f*a*r*r*r},dimensions:3,start:[.1,0,0]}),thomas:vf({name:`Thomas`,description:`Cyclically symmetric; a slow drift through a lattice of sine waves.`,equation:`ẋ = sin(y) − bx<br>ẏ = sin(z) − by<br>ż = sin(x) − bz`,spec:[{key:`b`,label:`b`,min:.02,max:.35,step:.001,defaultValue:.208186}],derivative(e,t,n){let[r,i,a]=e;n[0]=Math.sin(i)-t.b*r,n[1]=Math.sin(a)-t.b*i,n[2]=Math.sin(r)-t.b*a},dimensions:3,start:[1.1,1.1,-.01]}),halvorsen:vf({name:`Halvorsen`,description:`Cyclically symmetric, with three curved “wings.”`,equation:`ẋ = −ax − 4y − 4z − y²<br>ẏ = −ay − 4z − 4x − z²<br>ż = −az − 4x − 4y − x²`,spec:[{key:`a`,label:`a`,min:.1,max:3,step:.01,defaultValue:1.4}],derivative(e,t,n){let[r,i,a]=e;n[0]=-t.a*r-4*i-4*a-i*i,n[1]=-t.a*i-4*a-4*r-a*a,n[2]=-t.a*a-4*r-4*i-r*r},dimensions:3,start:[-1,0,0]}),custom:{name:`Custom equation`,description:`A general polynomial system of degree three.`,equation:``,spec:[],derivative:mf,dimensions:3,start:[.1,0,0],parameters:{...uf}}},bf={"Strange Attractors":`Странные аттракторы`,"Strange Attractors – 3D Chaos Simulator in the Browser":`Странные аттракторы – 3D-симулятор хаоса в браузере`,"Interactive visualization · fourth-order Runge–Kutta method":`интерактивная визуализация · метод Рунге–Кутты 4-го порядка`,System:`Система`,View:`Вид`,"3D":`3D`,"2D: projections":`2D: проекции`,"1D: over time":`1D: от времени`,Projections:`Проекции`,"Coordinate projections":`Координатные проекции`,Graphs:`Графики`,Axes:`Оси`,Horizontal:`Горизонталь`,Vertical:`Вертикаль`,Depth:`Глубина`,"Add pair":`Добавить пару`,"Horizontal axis":`Горизонтальная ось`,"Vertical axis":`Вертикальная ось`,"Time graphs":`Графики от времени`,"x(t)":`x(t)`,"y(t)":`y(t)`,"z(t)":`z(t)`,t:`t`,Parameters:`Параметры`,Simulation:`Симуляция`,Palette:`Палитра`,Rainbow:`Радуга`,Fire:`Огонь`,Ocean:`Океан`,Forest:`Лес`,Neon:`Неон`,"Single colour":`Один цвет`,"Built-in palettes":`Встроенные палитры`,"My palettes":`Мои палитры`,"Edit palette":`Редактор палитры`,"Palette editor":`Редактор палитры`,"Close palette editor":`Закрыть редактор палитры`,"My palette":`Моя палитра`,"(copy)":`(копия)`,Name:`Название`,Colours:`Цвета`,"Choose colour":`Выбрать цвет`,"Hex colour":`Код цвета`,"Move colour up":`Переместить цвет вверх`,"Move colour down":`Переместить цвет вниз`,"Remove colour":`Удалить цвет`,"Add colour":`Добавить цвет`,"Random colours":`Случайные цвета`,"How colours are given to particles":`Как цвета назначаются частицам`,"In turn":`По очереди`,Gradient:`Градиент`,"Particle preview":`Предпросмотр частиц`,"Enter a palette name.":`Введите название палитры.`,"Delete this palette permanently?":`Удалить эту палитру навсегда?`,"Keep palette":`Оставить палитру`,Delete:`Удалить`,Cancel:`Отмена`,Save:`Сохранить`,"Particle colour preview":`Предпросмотр цветов частиц`,Trajectories:`Траектории`,Lines:`Линии`,Points:`Точки`,"Integration step dt":`Шаг интегрирования dt`,Speed:`Скорость`,Maximum:`Максимум`,"steps/s":`шагов/с`,Particles:`Частицы`,"Tail length (points)":`Длина хвоста (точек)`,"Auto-rotate":`Автоповорот`,"Coordinate grid":`Координатная сетка`,Start:`Старт`,Pause:`Пауза`,Resume:`Продолжить`,Reset:`Сброс`,Settings:`Настройки`,"Close settings":`Закрыть настройки`,Language:`Язык`,"Auto (browser language)":`Авто (язык браузера)`,Autostart:`Автостарт`,"Starts the simulation automatically the next time the page opens.":`Запускает симуляцию автоматически при следующем открытии страницы.`,"Save to file":`Сохранить в файл`,"Load from file":`Загрузить из файла`,"Restore defaults":`Восстановить значения`,"Copy link":`Скопировать ссылку`,"Link copied.":`Ссылка скопирована.`,"Link to copy":`Ссылка для копирования`,"The link version is not supported.":`Версия ссылки не поддерживается.`,"The link could not be loaded.":`Не удалось загрузить ссылку.`,"The parameter file is invalid and was not loaded.":`Файл параметров недействителен и не был загружен.`,"Frame rate limit (FPS)":`Ограничение частоты кадров (FPS)`,"The browser cannot draw more frames than the display shows.":`Браузер не может рисовать больше кадров, чем показывает дисплей.`,"LMB — rotate · scroll — zoom · RMB — pan · “Reset” fits the attractor in view":`ЛКМ — вращение · колесо — масштаб · ПКМ — панорама · «Сброс» вписывает аттрактор в кадр`,Lorenz:`Лоренц`,"A Rayleigh convection model (1963): a two-winged “butterfly.”":`Модель конвекции Рэлея (1963): «бабочка» с двумя крыльями.`,Rössler:`Рёсслер`,"A ribbon winding into a spiral, with just one nonlinear term.":`Лента, наворачиваемая на спираль; один нелинейный член.`,Aizawa:`Айзава`,"A torus-like attractor pierced by the z-axis.":`Торообразный аттрактор, «пронзаемый» осью z.`,Thomas:`Томас`,"Cyclically symmetric; a slow drift through a lattice of sine waves.":`Циклически симметричный; медленное блуждание в решётке синусов.`,Halvorsen:`Халворсен`,"Cyclically symmetric, with three curved “wings.”":`Циклически симметричный; три изогнутых «крыла».`,"Custom equation":`Своё уравнение`,"A general polynomial system of degree three.":`Общая полиномиальная система третьей степени.`,"Edit equation…":`Изменить уравнение…`,"Edit equation":`Изменить уравнение`,"Close equation editor":`Закрыть редактор уравнения`,"Fill from":`Заполнить из`,"Choose a system":`Выберите систему`,Clear:`Очистить`,Degree:`Степень`,Constant:`Константа`,term:`член`,"Add term":`Добавить член`,"Close term list":`Закрыть список членов`,"coefficient of":`коэффициент при`,"Make coefficient positive":`Сделать коэффициент положительным`,"Make coefficient negative":`Сделать коэффициент отрицательным`,"Remove term":`Удалить член`,"Start point":`Начальная точка`,Dimensions:`Размерность`,"Dimension count":`Число измерений`,"Other…":`Другая…`,"Large systems may be slow. Continue at your own risk.":`Большие системы могут работать медленно. Продолжайте на свой риск.`,"The browser could not allocate this many dimensions.":`Браузер не смог выделить память для такого числа измерений.`,"Van der Pol (2D)":`Ван дер Поль (2D)`,"Hyperchaotic Rössler (4D)":`Гиперхаотический Рёсслер (4D)`,"Choose up to three factors":`Выберите до трёх множителей`,"Choose a factor":`Выберите множитель`,Factor:`Множитель`,"Remove factor":`Удалить множитель`,Add:`Добавить`,Apply:`Применить`,"The trajectory runs away; showing its safe starting point.":`Траектория уходит в бесконечность; показана безопасная начальная точка.`,"The trajectory stays at one point.":`Траектория остаётся в одной точке.`,Render:`Рендер`,"Close render":`Закрыть рендер`,"Rendering is available in 3D view only.":`Рендер доступен только в трёхмерном виде.`,Size:`Размер`,"Window size":`Размер окна`,"Full HD 1920×1080":`Full HD 1920×1080`,"4K 3840×2160":`4K 3840×2160`,"Square 4096×4096":`Квадрат 4096×4096`,Custom:`Произвольный`,Width:`Ширина`,Height:`Высота`,"Points per particle":`Точек на частицу`,"Show particle heads":`Показывать головки частиц`,Brightness:`Яркость`,"Start render":`Начать рендер`,"Save PNG":`Сохранить PNG`,"The simulation is not ready yet.":`Симуляция ещё не готова.`,"The graphics card cannot create this image. Largest possible side:":`Видеокарта не может создать такое изображение. Наибольшая возможная сторона:`,"This graphics card does not support floating-point render targets.":`Видеокарта не поддерживает цели рендера с плавающей точкой.`,"The picture could not be rendered. Please reduce its size or particle count.":`Не удалось создать изображение. Уменьшите размер или число частиц.`,Animation:`Анимация`,"Close animation":`Закрыть анимацию`,"Video is available in 3D view only.":`Видео доступно только в трёхмерном виде.`,Content:`Содержание`,"Moving particles":`Движение частиц`,"Whole attractor":`Весь аттрактор`,"Duration in seconds":`Длительность в секундах`,"Frames per second":`Кадров в секунду`,"Square 1080×1080":`Квадрат 1080×1080`,"Vertical 1080×1920":`Вертикаль 1080×1920`,"Video size actually used:":`Фактический размер видео:`,"Camera turns":`Обороты камеры`,"Speed of motion":`Скорость движения`,Preview:`Предпросмотр`,"Create video":`Создать видео`,"Save video":`Сохранить видео`,"Time left:":`Осталось:`,"This browser does not support WebCodecs video encoding.":`Этот браузер не поддерживает кодирование видео через WebCodecs.`,"This browser cannot encode a video of this size.":`Этот браузер не может закодировать видео такого размера.`,"The graphics card cannot create this video. Largest possible side:":`Видеокарта не может создать это видео. Наибольшая возможная сторона:`,"The video could not be created. Try a smaller size or fewer points.":`Не удалось создать видео. Уменьшите размер или число точек.`,"Parameter changes":`Изменение параметров`,"Add parameter":`Добавить параметр`,Parameter:`Параметр`,"Choose a parameter":`Выберите параметр`,"Other coefficient…":`Другой коэффициент…`,Equation:`Уравнение`,"Remove parameter":`Удалить параметр`,From:`От`,To:`До`,Course:`Ход изменения`,"One way":`В одну сторону`,"There and back":`Туда и обратно`,"Smooth acceleration and braking":`Плавное ускорение и торможение`,"Preview moment":`Момент предпросмотра`,Remove:`Удалить`,"The attractor stays invalid near":`Аттрактор остаётся недействительным около`};function xf(){return function(e){for(let t of e){let e=t.toLowerCase().split(`-`)[0];if(e===`en`||e===`ru`)return e}return`en`}(typeof navigator>`u`?[]:navigator.languages)}var Sf=V(xf()),Cf=V(`auto`),wf=Tl(()=>Cf.value===`auto`?Sf.value:Cf.value);function Tf(e){Cf.value=e,e===`auto`&&(Sf.value=xf())}typeof window<`u`&&window.addEventListener(`languagechange`,()=>{Cf.value===`auto`&&(Sf.value=xf())});function Y(e){return wf.value===`ru`?bf[e]??e:e}var Ef=[`rainbow`,`fire`,`ocean`,`forest`,`neon`,`single`],ep=`rainbow`,tp=`#ff668c`,np={rainbow:{name:`Rainbow`,preview:[`#ff4f77`,`#dfff4f`,`#4fffaa`,`#4f9fff`,`#df4fff`]},fire:{name:`Fire`,preview:[`#8f1d2c`,`#ef3b26`,`#ff6b19`,`#ffb21a`,`#ffe75b`]},ocean:{name:`Ocean`,preview:[`#287dff`,`#1eabff`,`#18d6e8`,`#26f0cb`,`#60ffe0`]},forest:{name:`Forest`,preview:[`#35a853`,`#58d45b`,`#8de33d`,`#b9ef4f`,`#e1f26a`]},neon:{name:`Neon`,preview:[`#ff3fa4`,`#a855ff`,`#24e7ff`,`#8dff35`]},single:{name:`Single colour`,preview:[tp]}},rp=.6180339887,ip=[[.59,.94,.5],[.54,.86,.68],[.66,.88,.56],[.49,.84,.58],[.57,.92,.76],[.46,.86,.48],[.63,.9,.62],[.51,.92,.38]],ap=[[.46,.82,.28],[.34,.72,.56],[.21,.88,.57],[.17,.9,.84],[.41,.7,.42],[.26,.8,.65],[.16,.86,.72],[.32,.72,.44]];function op(e){let t=e*rp;return t-Math.floor(t)}function sp(e,t,n){if(t===0)return{r:n,g:n,b:n};let r=n<.5?n*(1+t):n+t-n*t,i=2*n-r,a=t=>{let n=e+t;return n<0&&(n+=1),n>1&&--n,n<1/6?i+(r-i)*6*n:n<.5?r:n<2/3?i+(r-i)*(2/3-n)*6:i};return{r:a(1/3),g:a(0),b:a(-1/3)}}function cp(e){return{r:Number.parseInt(e.slice(1,3),16)/255,g:Number.parseInt(e.slice(3,5),16)/255,b:Number.parseInt(e.slice(5,7),16)/255}}function lp(e){let t=e=>Math.round(Math.min(1,Math.max(0,e))*255).toString(16).padStart(2,`0`);return`#${t(e.r)}${t(e.g)}${t(e.b)}`}function up(e){let t=e.trim().match(/^#?([0-9a-f]{3}|[0-9a-f]{6})$/i);return t?`#${(t[1].length===3?[...t[1]].map(e=>e.repeat(2)).join(``):t[1]).toLowerCase()}`:null}function dp(e){return e<=.04045?e/12.92:((e+.055)/1.055)**2.4}function fp(e){let t=dp(e.r),n=dp(e.g),r=dp(e.b),i=Math.cbrt(.4122214708*t+.5363325363*n+.0514459929*r),a=Math.cbrt(.2119034982*t+.6806995451*n+.1073969566*r),o=Math.cbrt(.0883024619*t+.2817188376*n+.6299787005*r);return[.2104542553*i+.793617785*a-.0040720468*o,1.9779984951*i-2.428592205*a+.4505937099*o,.0259040371*i+.7827717662*a-.808675766*o]}function pp(e,t){let n=fp(cp(e)),r=fp(cp(t));return Math.hypot(n[0]-r[0],n[1]-r[1],n[2]-r[2])}function mp(e,t,n,r,i){if(e.startsWith(`custom:`))return i?function(e,t,n){let r=Math.max(0,t);if(e.mode===`cycle`||e.colors.length===1)return cp(e.colors[r%e.colors.length]);let i=(n<=1?0:Math.min(1,r/(n-1)))*(e.colors.length-1),a=Math.min(e.colors.length-2,Math.floor(i)),o=i-a,s=fp(cp(e.colors[a])),c=fp(cp(e.colors[a+1]));return function(e){let t=e[0]+.3963377774*e[1]+.2158037573*e[2],n=e[0]-.1055613458*e[1]-.0638541728*e[2],r=e[0]-.0894841775*e[1]-1.291485548*e[2],i=t**3,a=n**3,o=r**3,s=e=>Math.min(1,Math.max(0,e<=.0031308?e*12.92:1.055*e**(1/2.4)-.055));return{r:s(4.0767416621*i-3.3077115913*a+.2309699292*o),g:s(-1.2684380046*i+2.6097574011*a-.3413193965*o),b:s(-.0041960863*i-.7034186147*a+1.707614701*o)}}([s[0]+(c[0]-s[0])*o,s[1]+(c[1]-s[1])*o,s[2]+(c[2]-s[2])*o])}(i,t,n):cp(tp);let a=op(t);switch(e){case`rainbow`:return sp(a,.85,.62);case`fire`:return sp(a*.15,.92,.46+t%2*.12);case`ocean`:{let[e,n,r]=ip[t%ip.length];return sp(e,n,r)}case`forest`:{let[e,n,r]=ap[t%ap.length];return sp(e,n,r)}case`neon`:{let e=[.92,.76,.52,.24];return sp(e[t%e.length]+op(Math.floor(t/e.length))*.035,1,.58+t%2*.08)}case`single`:return cp(r)}return cp(tp)}function hp(e){return`custom:${e}`}var gp=`strange-attractors:custom-palettes`;function _p(e){if(typeof e!=`object`||!e||Array.isArray(e)||typeof e.id!=`string`||e.id.length===0||e.id.includes(`:`)||typeof e.name!=`string`||e.name.trim().length===0||e.mode!==`cycle`&&e.mode!==`gradient`||!Array.isArray(e.colors)||e.colors.length===0)return null;let t=[];for(let n of e.colors){let e=typeof n==`string`?up(n):null;if(!e)return null;t.push(e)}return{id:e.id,name:e.name.trim(),mode:e.mode,colors:t}}function vp(e){if(!Array.isArray(e))return[];let t=[],n=new Set;for(let r of e){let e=_p(r);e&&!n.has(e.id)&&(n.add(e.id),t.push(e))}return t}function yp(e){try{window.localStorage.setItem(gp,JSON.stringify(e))}catch{}}function bp(){return`${Date.now().toString(36)}-${Math.random().toString(36).slice(2,9)}`}function xp(e,t){if(!t.startsWith(`custom:`))return;let n=t.slice(7);return e.find(e=>e.id===n)}function Sp(e,t,n){let r=e.trim(),i=new Set([...t.filter(e=>e.id!==n).map(e=>e.name.toLocaleLowerCase()),...Ef.flatMap(e=>[np[e].name.toLocaleLowerCase(),Y(np[e].name).toLocaleLowerCase()])]);if(!i.has(r.toLocaleLowerCase()))return r;let a=2;for(;i.has(`${r} ${a}`.toLocaleLowerCase());)a++;return`${r} ${a}`}function Cp(e,t){return e.name===t.name&&e.mode===t.mode&&e.colors.length===t.colors.length&&e.colors.every((e,n)=>e===t.colors[n])}function wp(e,t){let n=e.find(e=>Cp(e,t));if(n)return{palettes:[...e],selection:hp(n.id)};let r=e.some(e=>e.id===t.id),i={...t,id:r?bp():t.id,name:Sp(t.name,e)};return{palettes:[...e,i],selection:hp(i.id)}}function Tp(e,t,n){let r=n<.5?n*(1+t):n+t-n*t,i=2*n-r,a=t=>{let n=e+t;return n<0&&(n+=1),n>1&&--n,n<1/6?i+(r-i)*6*n:n<.5?r:n<2/3?i+(r-i)*(2/3-n)*6:i};return`#${[a(1/3),a(0),a(-1/3)].map(e=>Math.round(e*255).toString(16).padStart(2,`0`)).join(``)}`}var Ep=`strange-attractors`,em=.005,tm=1500,nm=`lines`,rm=[0,1,2],im=[[0,1],[0,2],[1,2]],am=[0,1,2];function om(e){return typeof e==`number`&&Number.isFinite(e)}function sm(e){return om(e)&&e>0}function cm(e){return om(e)&&e>0}function lm(e){return om(e)&&Number.isInteger(e)&&e>=1}function um(e){return om(e)&&Number.isInteger(e)&&e>=2}function dm(e){return e===`lines`||e===`points`}function fm(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}function pm(e){return om(e)&&Number.isInteger(e)&&e>=2}function mm(e,t){return Array.isArray(e)&&e.length===2&&Number.isInteger(e[0])&&Number.isInteger(e[1])&&e[0]>=0&&e[1]>=0&&e[0]<t&&e[1]<t&&e[0]!==e[1]?[e[0],e[1]]:null}function hm(){return{attractor:`lorenz`,attractorParameters:Object.fromEntries(_f.map(e=>[e,{...yf[e].parameters}])),dt:em,speed:1,maximumSpeed:!1,particleCount:8,tail:tm,autoRotate:!1,coordinateGrid:!1,palette:ep,singleColor:tp,trajectory:nm,view:`3d`,graphs:[...rm],projections:im.map(e=>[...e]),customStart:[...ef],customDimensions:3,renderAxes:[...am]}}function gm(e){var t,n,r,i,a;let o=hm(),s=fm(e)?e:{},c=fm(s.attractorParameters)?s.attractorParameters:{},l=fm(c.custom)?c.custom:{},u=pm(s.customDimensions)?s.customDimensions:pm(l.__dimensions)?l.__dimensions:df(o.attractorParameters.custom),d=Object.fromEntries(_f.map(e=>[e,function(e,t,n){let r=yf[t].parameters,i=fm(e),a=i?e:{};if(t!==`custom`){let e={};for(let n of yf[t].spec){let t=a[n.key];e[n.key]=om(t)?t:r[n.key]}return e}let o={__dimensions:n};for(let[e,t]of Object.entries(a))e!==`__dimensions`&&om(t)&&sf(e,n)&&(o[e]=t);return i?o:{...r}}(c[e],e,u)]));return{attractor:typeof(t=s.attractor)==`string`&&_f.includes(t)?s.attractor:o.attractor,attractorParameters:d,dt:sm(s.dt)?s.dt:o.dt,speed:cm(s.speed)?s.speed:o.speed,maximumSpeed:typeof s.maximumSpeed==`boolean`?s.maximumSpeed:o.maximumSpeed,particleCount:lm(s.particleCount)?s.particleCount:o.particleCount,tail:um(s.tail)?s.tail:o.tail,autoRotate:typeof s.autoRotate==`boolean`?s.autoRotate:o.autoRotate,palette:(n=s.palette,typeof(r=n)==`string`&&Ef.includes(r)||typeof n==`string`&&/^custom:[^:]+$/.test(n)?s.palette:o.palette),coordinateGrid:typeof s.coordinateGrid==`boolean`?s.coordinateGrid:o.coordinateGrid,singleColor:typeof(i=s.singleColor)==`string`&&/^#[0-9a-f]{6}$/.test(i)?s.singleColor:o.singleColor,trajectory:dm(s.trajectory)?s.trajectory:dm(s.trajectoryMode)?s.trajectoryMode:o.trajectory,view:(a=s.view)===`3d`||a===`2d`||a===`1d`?s.view:o.view,graphs:function(e,t){let n;return(n=Array.isArray(e)?e.filter(e=>Number.isInteger(e)&&e>=0&&e<t):fm(e)?[`x`,`y`,`z`].flatMap((n,r)=>e[n]===!0&&r<t?[r]:[]):rm.filter(e=>e<t)).length>0?[...new Set(n)]:[0]}(s.graphs,u),projections:function(e,t){let n=[];if(Array.isArray(e))for(let r of e){let e=mm(r,t);e&&!n.some(t=>t[0]===e[0]&&t[1]===e[1])&&n.push(e)}else if(fm(e)){let r={xy:[0,1],xz:[0,2],yz:[1,2]};n=Object.keys(r).filter(t=>e[t]===!0).map(e=>r[e]).filter(e=>e[0]<t&&e[1]<t)}return n.length>0?n:t<3?[[0,1]]:im.map(e=>[...e])}(s.projections,u),customPalette:_p(s.customPalette)??void 0,customStart:function(e,t){let n=ef;return Array.from({length:t},(t,r)=>Array.isArray(e)&&om(e[r])?e[r]:n[r]??0)}(s.customStart,u),customDimensions:u,renderAxes:function(e,t){return Array.isArray(e)?am.map((n,r)=>Number.isInteger(e[r])&&e[r]>=0&&e[r]<t?e[r]:r):[...am]}(s.renderAxes,u)}}function _m(e){return JSON.stringify(e)}function vm(e){return function(e){try{return gm(JSON.parse(e))}catch{return hm()}}(e)}function ym(e){try{let t=JSON.parse(e);return!fm(t)||t.format!==`strange-attractors`||t.version!==1||!fm(t.parameters)?null:gm(t.parameters)}catch{return null}}var bm={class:`display-options`},xm={class:`chk`},Sm=[`checked`,`disabled`],Cm={class:`chk`},wm=[`checked`,`disabled`],Tm=ua({__name:`DisplayOptions`,props:{autoRotate:{type:Boolean},coordinateGrid:{type:Boolean},disabled:{type:Boolean}},emits:[`update:autoRotate`,`update:coordinateGrid`],setup(e,{emit:t}){let n=t;return(t,r)=>(W(),G(`div`,bm,[K(`label`,xm,[K(`input`,{id:`autorot`,type:`checkbox`,checked:e.autoRotate,disabled:e.disabled,onChange:r[0]||=e=>n(`update:autoRotate`,e.target.checked)},null,40,Sm),rl(` `+B(H(Y)(`Auto-rotate`)),1)]),K(`label`,Cm,[K(`input`,{id:`coordinate-grid`,type:`checkbox`,checked:e.coordinateGrid,disabled:e.disabled,onChange:r[1]||=e=>n(`update:coordinateGrid`,e.target.checked)},null,40,wm),rl(` `+B(H(Y)(`Coordinate grid`)),1)])]))}}),Em=class extends Error{constructor(){super(`Анимация отменена`)}};function eh(e){if(e)throw new Em}async function th(){await new Promise(e=>window.setTimeout(e,0))}var nh=`modulepreload`,rh={},ih={},ah=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},oh=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=function(e,t){return new URL(e,t).href}(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=i.pathname.endsWith(`.css`);return ah(rh,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?ih[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:nh,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete ih[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(ih[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},sh=[{codec:`vp9`,fullCodecString:`vp09.00.41.08`,extension:`webm`},{codec:`avc`,fullCodecString:`avc1.640034`,extension:`mp4`},{codec:`av1`,fullCodecString:`av01.0.08M.08`,extension:`webm`}],ch=class e{extension;fps;cancelled;output=null;target=null;source=null;constructor(e,t,n){this.extension=e,this.fps=t,this.cancelled=n}static async create(t){if(typeof VideoEncoder>`u`||typeof VideoEncoder.isConfigSupported!=`function`)throw Error(`WEBCODECS_UNSUPPORTED`);let n=Math.round(t.width*t.height*t.fps*.22),r=await lh(t,n);if(!r)throw Error(`ENCODER_UNSUPPORTED`);let i=await uh(t,r,n),a=new e(r.extension,t.fps,t.cancelled);return a.output=i.output,a.target=i.target,a.source=i.source,a}async addFrame(e){if(eh(this.cancelled()),!this.source)throw Error(`ENCODER_CLOSED`);await this.source.add(e/this.fps,1/this.fps,{keyFrame:e===0})}async finish(){eh(this.cancelled());let e=this.output,t=this.target;if(!e||!t)throw Error(`ENCODER_CLOSED`);this.source?.close(),await e.finalize();let n=t.buffer;if(!n)throw Error(`VIDEO_EMPTY`);return this.output=null,this.target=null,this.source=null,new Blob([n],{type:this.extension===`mp4`?`video/mp4`:`video/webm`})}async cancel(){let e=this.output;if(!e)return;let t=this.source;this.output=null,this.source=null,this.target=null,t?.close(),await e.cancel()}};async function lh(e,t){for(let n of sh){eh(e.cancelled());try{if((await VideoEncoder.isConfigSupported({codec:n.fullCodecString,width:e.width,height:e.height,framerate:e.fps,bitrate:t,bitrateMode:`variable`,hardwareAcceleration:`no-preference`,latencyMode:`quality`})).supported)return n}catch{}}return null}async function uh(e,t,n){let{Output:r,Mp4OutputFormat:i,WebMOutputFormat:a,BufferTarget:o,CanvasSource:s,Quality:c}=await oh(async()=>{let{Output:e,Mp4OutputFormat:t,WebMOutputFormat:n,BufferTarget:r,CanvasSource:i,Quality:a}=await import(`./src-heDHIk72.js`);return{Output:e,Mp4OutputFormat:t,WebMOutputFormat:n,BufferTarget:r,CanvasSource:i,Quality:a}},[],import.meta.url),l=new o,u=new r({format:t.extension===`mp4`?new i:new a,target:l}),d=new s(e.canvas,{codec:t.codec,fullCodecString:t.fullCodecString,quality:new c({bitrate:n,bitrateMode:`variable`}),keyFrameInterval:1,latencyMode:`quality`});return u.addVideoTrack(d),await u.start(),{output:u,target:l,source:d}}var dh=480,fh=300;function ph(e){let t=e instanceof Error?e.message:``;return t===`WEBCODECS_UNSUPPORTED`?Y(`This browser does not support WebCodecs video encoding.`):t===`ENCODER_UNSUPPORTED`?Y(`This browser cannot encode a video of this size.`):t.startsWith(`MAXIMUM_SIDE:`)?`${Y(`The graphics card cannot create this video. Largest possible side:`)} ${t.slice(13)} px`:Y(`The video could not be created. Try a smaller size or fewer points.`)}function mh(e){let t=Math.min(1,dh/e[0],fh/e[1]);return[Math.max(2,Math.round(e[0]*t/2)*2),Math.max(2,Math.round(e[1]*t/2)*2)]}async function hh(e,t,n){let r=t+(e+1)*1e3/n;for(;performance.now()<r;)await new Promise(e=>window.requestAnimationFrame(()=>e()))}var gh=e=>Number.isFinite(e)&&Number.isInteger(e)&&e>=1,_h=e=>Number.isFinite(e)&&e>0,vh=e=>Number.isFinite(e);function yh(){return Object.fromEntries(_f.map(e=>[e,{changes:[],course:`round-trip`,smooth:!0}]))}function bh(e,t,n){if(t.changes.length===0)return e;let r=function(e,t){let n=Math.min(1,Math.max(0,e)),r=t.course===`round-trip`?1-Math.abs(2*n-1):n;return t.smooth?r*r*(3-2*r):r}(n,t),i={...e};for(let e of t.changes){let t=e.from+(e.to-e.from)*r;i[e.key]=Number.isFinite(t)?t:e.from}return i}function xh(e,t){return t<=1?1:Math.min(1,Math.max(0,e/(t-1)))}function Sh(e,t){let n=e.indexOf(`_`),r=n>=0?`${function(e){let t=/^dx(\d+)$/u.exec(e);return t?nf(Number(t[1])-1):e}(e.slice(0,n))}: ${e.slice(n+1)}`:e,i=Math.max(1,Math.abs(t)*2);return{key:e,label:r,min:-i,max:i,step:.01,defaultValue:t,custom:!0}}function Ch(e,t){return e===`custom`?/^d(?:[xyzwvu]|x\d+)_\S+$/u.test(t):yf[e].spec.some(e=>e.key===t)}function wh(e){return typeof e==`number`&&Number.isFinite(e)}function Th(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}var Eh={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},eg={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},tg=1e3,ng=1001,rg=1002,ig=1003,ag=1004,og=1005,sg=1006,cg=1007,lg=1008,ug=1009,dg=1014,fg=1015,pg=1016,mg=1020,hg=1023,gg=1026,_g=1027,vg=2300,yg=2301,bg=2302,xg=2400,Sg=2401,Cg=2402,wg=3e3,Tg=3001,Eg=3200,e_=3201,t_=`srgb`,n_=`srgb-linear`,r_=`display-p3`,i_=`display-p3-linear`,a_=`linear`,o_=`srgb`,s_=`rec709`,c_=7680,l_=35044,u_=35048,d_=1035,f_=2e3,p_=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},m_=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),h_=1234567,g_=Math.PI/180,__=180/Math.PI;function v_(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(m_[e&255]+m_[e>>8&255]+m_[e>>16&255]+m_[e>>24&255]+`-`+m_[t&255]+m_[t>>8&255]+`-`+m_[t>>16&15|64]+m_[t>>24&255]+`-`+m_[n&63|128]+m_[n>>8&255]+`-`+m_[n>>16&255]+m_[n>>24&255]+m_[r&255]+m_[r>>8&255]+m_[r>>16&255]+m_[r>>24&255]).toLowerCase()}function y_(e,t,n){return Math.max(t,Math.min(n,e))}function b_(e,t){return(e%t+t)%t}function x_(e,t,n){return(1-n)*e+n*t}function S_(e){return!(e&e-1)&&e!==0}function C_(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function w_(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function T_(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var E_={DEG2RAD:g_,RAD2DEG:__,generateUUID:v_,clamp:y_,euclideanModulo:b_,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:x_,damp:function(e,t,n,r){return x_(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(b_(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(h_=e);let t=h_+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*g_},radToDeg:function(e){return e*__},isPowerOfTwo:S_,ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:C_,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:console.warn(`THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:T_,denormalize:w_},X=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(y_(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},e1=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(t1.makeScale(e,t)),this}rotate(e){return this.premultiply(t1.makeRotation(-e)),this}translate(e,t){return this.premultiply(t1.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},t1=new e1;function n1(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function r1(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var i1={};function a1(e){e in i1||(i1[e]=!0,console.warn(e))}var o1=new e1().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),s1=new e1().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),c1={[n_]:{transfer:a_,primaries:s_,toReference:e=>e,fromReference:e=>e},[t_]:{transfer:o_,primaries:s_,toReference:e=>e.convertSRGBToLinear(),fromReference:e=>e.convertLinearToSRGB()},[i_]:{transfer:a_,primaries:`p3`,toReference:e=>e.applyMatrix3(s1),fromReference:e=>e.applyMatrix3(o1)},[r_]:{transfer:o_,primaries:`p3`,toReference:e=>e.convertSRGBToLinear().applyMatrix3(s1),fromReference:e=>e.applyMatrix3(o1).convertLinearToSRGB()}},l1=new Set([n_,i_]),u1={enabled:!0,_workingColorSpace:n_,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(e){if(!l1.has(e))throw Error(`Unsupported working color space, "${e}".`);this._workingColorSpace=e},convert:function(e,t,n){if(this.enabled===!1||t===n||!t||!n)return e;let r=c1[t].toReference;return(0,c1[n].fromReference)(r(e))},fromWorkingColorSpace:function(e,t){return this.convert(e,this._workingColorSpace,t)},toWorkingColorSpace:function(e,t){return this.convert(e,t,this._workingColorSpace)},getPrimaries:function(e){return c1[e].primaries},getTransfer:function(e){return e===``?a_:c1[e].transfer}};function d1(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function f1(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var p1,m1=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{p1===void 0&&(p1=r1(`canvas`)),p1.width=e.width,p1.height=e.height;let n=p1.getContext(`2d`);e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=p1}return t.width>2048||t.height>2048?(console.warn(`THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons`,e),t.toDataURL(`image/jpeg`,.6)):t.toDataURL(`image/png`)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=r1(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=d1(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(d1(t[e]/255)*255):t[e]=d1(t[e]);return{data:t,width:e.width,height:e.height}}return console.warn(`THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},h1=0,g1=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=v_(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_1(r[t].image)):e.push(_1(r[t]))}else e=_1(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _1(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?m1.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn(`THREE.Texture: Unable to serialize Texture.`),{})}var v1=0,y1=class e extends p_{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ng,i=ng,a=sg,o=lg,s=hg,c=ug,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=v_(),this.name=``,this.source=new g1(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new X(0,0),this.repeat=new X(1,1),this.center=new X(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new e1,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u==`string`?this.colorSpace=u:(a1(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=u===3001?t_:``),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case tg:e.x-=Math.floor(e.x);break;case ng:e.x=e.x<0?0:1;break;case rg:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case tg:e.y-=Math.floor(e.y);break;case ng:e.y=e.y<0?0:1;break;case rg:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return a1(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace===`srgb`?Tg:wg}set encoding(e){a1(`THREE.Texture: Property .encoding has been replaced by .colorSpace.`),this.colorSpace=e===3001?t_:``}};y1.DEFAULT_IMAGE=null,y1.DEFAULT_MAPPING=300,y1.DEFAULT_ANISOTROPY=1;var b1=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},x1=class extends p_{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new b1(0,0,e,t),this.scissorTest=!1,this.viewport=new b1(0,0,e,t);let r={width:e,height:t,depth:1};n.encoding!==void 0&&(a1(`THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace.`),n.colorSpace=n.encoding===3001?t_:``),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sg,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new y1(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new g1(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},S1=class extends x1{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},C1=class extends y1{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ig,this.minFilter=ig,this.wrapR=ng,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},w1=class extends y1{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ig,this.minFilter=ig,this.wrapR=ng,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},T1=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o===0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o===1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=1-o,t=s*d+c*f+l*p+u*m,n=t>=0?1:-1,r=1-t*t;if(r>2**-52){let i=Math.sqrt(r),a=Math.atan2(i,t*n);e=Math.sin(e*a)/i,o=Math.sin(o*a)/i}let i=o*n;if(s=s*e+d*i,c=c*e+f*i,l=l*e+p*i,u=u*e+m*i,e===1-o){let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:console.warn(`THREE.Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<2**-52?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(y_(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,i=this._z,a=this._w,o=a*e._w+n*e._x+r*e._y+i*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=r,this._z=i,this;let s=1-o*o;if(s<=2**-52){let e=1-t;return this._w=e*a+t*this._w,this._x=e*n+t*this._x,this._y=e*r+t*this._y,this._z=e*i+t*this._z,this.normalize(),this}let c=Math.sqrt(s),l=Math.atan2(c,o),u=Math.sin((1-t)*l)/c,d=Math.sin(t*l)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=r*u+this._y*d,this._z=i*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),r=2*Math.PI*Math.random(),i=2*Math.PI*Math.random();return this.set(t*Math.cos(r),n*Math.sin(i),n*Math.cos(i),t*Math.sin(r))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Z=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(e0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(e0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return E1.copy(this).projectOnVector(e),this.sub(E1)}reflect(e){return this.sub(E1.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(y_(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},E1=new Z,e0=new T1,t0=class{constructor(e=new Z(1/0,1/0,1/0),t=new Z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(r0.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(r0.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=r0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,r0):r0.fromBufferAttribute(r,t),r0.applyMatrix4(e.matrixWorld),this.expandByPoint(r0);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),i0.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),i0.copy(e.boundingBox)),i0.applyMatrix4(e.matrixWorld),this.union(i0)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,r0),r0.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(d0),f0.subVectors(this.max,d0),a0.subVectors(e.a,d0),o0.subVectors(e.b,d0),s0.subVectors(e.c,d0),c0.subVectors(o0,a0),l0.subVectors(s0,o0),u0.subVectors(a0,s0);let t=[0,-c0.z,c0.y,0,-l0.z,l0.y,0,-u0.z,u0.y,c0.z,0,-c0.x,l0.z,0,-l0.x,u0.z,0,-u0.x,-c0.y,c0.x,0,-l0.y,l0.x,0,-u0.y,u0.x,0];return!h0(t,a0,o0,s0,f0)||(t=[1,0,0,0,1,0,0,0,1],!h0(t,a0,o0,s0,f0))?!1:(p0.crossVectors(c0,l0),t=[p0.x,p0.y,p0.z],h0(t,a0,o0,s0,f0))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,r0).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(r0).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(n0[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),n0[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),n0[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),n0[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),n0[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),n0[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),n0[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),n0[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(n0)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},n0=[new Z,new Z,new Z,new Z,new Z,new Z,new Z,new Z],r0=new Z,i0=new t0,a0=new Z,o0=new Z,s0=new Z,c0=new Z,l0=new Z,u0=new Z,d0=new Z,f0=new Z,p0=new Z,m0=new Z;function h0(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){m0.fromArray(e,a);let o=i.x*Math.abs(m0.x)+i.y*Math.abs(m0.y)+i.z*Math.abs(m0.z),s=t.dot(m0),c=n.dot(m0),l=r.dot(m0);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var g0=new t0,_0=new Z,v0=new Z,y0=class{constructor(e=new Z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?g0.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_0.subVectors(e,this.center);let t=_0.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_0,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(v0.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_0.copy(e.center).add(v0)),this.expandByPoint(_0.copy(e.center).sub(v0)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},b0=new Z,x0=new Z,S0=new Z,C0=new Z,w0=new Z,T0=new Z,E0=new Z,ev=class{constructor(e=new Z,t=new Z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,b0)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=b0.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(b0.copy(this.origin).addScaledVector(this.direction,t),b0.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){x0.copy(e).add(t).multiplyScalar(.5),S0.copy(t).sub(e).normalize(),C0.copy(this.origin).sub(x0);let i=e.distanceTo(t)*.5,a=-this.direction.dot(S0),o=C0.dot(this.direction),s=-C0.dot(S0),c=C0.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(x0).addScaledVector(S0,d),f}intersectSphere(e,t){b0.subVectors(e.center,this.origin);let n=b0.dot(this.direction),r=b0.dot(b0)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,b0)!==null}intersectTriangle(e,t,n,r,i){w0.subVectors(t,e),T0.subVectors(n,e),E0.crossVectors(w0,T0);let a=this.direction.dot(E0),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;C0.subVectors(this.origin,e);let s=o*this.direction.dot(T0.crossVectors(C0,T0));if(s<0)return null;let c=o*this.direction.dot(w0.cross(C0));if(c<0||s+c>a)return null;let l=-o*C0.dot(E0);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tv=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/nv.setFromMatrixColumn(e,0).length(),i=1/nv.setFromMatrixColumn(e,1).length(),a=1/nv.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(iv,e,av)}lookAt(e,t,n){let r=this.elements;return cv.subVectors(e,t),cv.lengthSq()===0&&(cv.z=1),cv.normalize(),ov.crossVectors(n,cv),ov.lengthSq()===0&&(Math.abs(n.z)===1?cv.x+=1e-4:cv.z+=1e-4,cv.normalize(),ov.crossVectors(n,cv)),ov.normalize(),sv.crossVectors(cv,ov),r[0]=ov.x,r[4]=sv.x,r[8]=cv.x,r[1]=ov.y,r[5]=sv.y,r[9]=cv.y,r[2]=ov.z,r[6]=sv.z,r[10]=cv.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],ee=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*ee,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*ee,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*ee,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*ee,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=nv.set(r[0],r[1],r[2]).length(),a=nv.set(r[4],r[5],r[6]).length(),o=nv.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],rv.copy(this);let s=1/i,c=1/a,l=1/o;return rv.elements[0]*=s,rv.elements[1]*=s,rv.elements[2]*=s,rv.elements[4]*=c,rv.elements[5]*=c,rv.elements[6]*=c,rv.elements[8]*=l,rv.elements[9]*=l,rv.elements[10]*=l,t.setFromRotationMatrix(rv),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=f_){let s=this.elements,c=2*i/(t-e),l=2*i/(n-r),u=(t+e)/(t-e),d=(n+r)/(n-r),f,p;if(o===2e3)f=-(a+i)/(a-i),p=-2*a*i/(a-i);else if(o===2001)f=-a/(a-i),p=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return s[0]=c,s[4]=0,s[8]=u,s[12]=0,s[1]=0,s[5]=l,s[9]=d,s[13]=0,s[2]=0,s[6]=0,s[10]=f,s[14]=p,s[3]=0,s[7]=0,s[11]=-1,s[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=f_){let s=this.elements,c=1/(t-e),l=1/(n-r),u=1/(a-i),d=(t+e)*c,f=(n+r)*l,p,m;if(o===2e3)p=(a+i)*u,m=-2*u;else if(o===2001)p=i*u,m=-1*u;else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return s[0]=2*c,s[4]=0,s[8]=0,s[12]=-d,s[1]=0,s[5]=2*l,s[9]=0,s[13]=-f,s[2]=0,s[6]=0,s[10]=m,s[14]=-p,s[3]=0,s[7]=0,s[11]=0,s[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},nv=new Z,rv=new tv,iv=new Z(0,0,0),av=new Z(1,1,1),ov=new Z,sv=new Z,cv=new Z,lv=new tv,uv=new T1,dv=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(y_(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-y_(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(y_(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-y_(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(y_(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-y_(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:console.warn(`THREE.Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return lv.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lv,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return uv.setFromEuler(this),this.setFromQuaternion(uv,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};dv.DEFAULT_ORDER=`XYZ`;var fv=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},pv=0,mv=new Z,hv=new T1,gv=new tv,_v=new Z,vv=new Z,yv=new Z,bv=new T1,xv=new Z(1,0,0),Sv=new Z(0,1,0),Cv=new Z(0,0,1),wv={type:`added`},Tv={type:`removed`},Ev=class e extends p_{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pv++}),this.uuid=v_(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new Z,n=new dv,r=new T1,i=new Z(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tv},normalMatrix:{value:new e1}}),this.matrix=new tv,this.matrixWorld=new tv,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return hv.setFromAxisAngle(e,t),this.quaternion.multiply(hv),this}rotateOnWorldAxis(e,t){return hv.setFromAxisAngle(e,t),this.quaternion.premultiply(hv),this}rotateX(e){return this.rotateOnAxis(xv,e)}rotateY(e){return this.rotateOnAxis(Sv,e)}rotateZ(e){return this.rotateOnAxis(Cv,e)}translateOnAxis(e,t){return mv.copy(e).applyQuaternion(this.quaternion),this.position.add(mv.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xv,e)}translateY(e){return this.translateOnAxis(Sv,e)}translateZ(e){return this.translateOnAxis(Cv,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gv.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_v.copy(e):_v.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),vv.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gv.lookAt(vv,_v,this.up):gv.lookAt(_v,vv,this.up),this.quaternion.setFromRotationMatrix(gv),r&&(gv.extractRotation(r.matrixWorld),hv.setFromRotationMatrix(gv),this.quaternion.premultiply(hv.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?console.error(`THREE.Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(wv)):console.error(`THREE.Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Tv)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gv.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gv.multiply(e.parent.matrixWorld)),e.applyMatrix4(gv),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vv,e,yv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vv,bv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++){let n=e[t];n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(e=>({boxInitialized:e.boxInitialized,boxMin:e.box.min.toArray(),boxMax:e.box.max.toArray(),sphereInitialized:e.sphereInitialized,sphereRadius:e.sphere.radius,sphereCenter:e.sphere.center.toArray()})),r.maxGeometryCount=this._maxGeometryCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Ev.DEFAULT_UP=new Z(0,1,0),Ev.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ev.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ey=new Z,ty=new Z,ny=new Z,ry=new Z,iy=new Z,ay=new Z,oy=new Z,sy=new Z,cy=new Z,ly=new Z,uy=!1,dy=class e{constructor(e=new Z,t=new Z,n=new Z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ey.subVectors(e,t),r.cross(ey);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ey.subVectors(r,t),ty.subVectors(n,t),ny.subVectors(e,t);let a=ey.dot(ey),o=ey.dot(ty),s=ey.dot(ny),c=ty.dot(ty),l=ty.dot(ny),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ry)!==null&&ry.x>=0&&ry.y>=0&&ry.x+ry.y<=1}static getUV(e,t,n,r,i,a,o,s){return uy===!1&&(console.warn(`THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().`),uy=!0),this.getInterpolation(e,t,n,r,i,a,o,s)}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ry)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ry.x),s.addScaledVector(a,ry.y),s.addScaledVector(o,ry.z),s)}static isFrontFacing(e,t,n,r){return ey.subVectors(n,t),ty.subVectors(e,t),ey.cross(ty).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ey.subVectors(this.c,this.b),ty.subVectors(this.a,this.b),ey.cross(ty).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getUV(t,n,r,i,a){return uy===!1&&(console.warn(`THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation().`),uy=!0),e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;iy.subVectors(r,n),ay.subVectors(i,n),sy.subVectors(e,n);let s=iy.dot(sy),c=ay.dot(sy);if(s<=0&&c<=0)return t.copy(n);cy.subVectors(e,r);let l=iy.dot(cy),u=ay.dot(cy);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(iy,a);ly.subVectors(e,i);let f=iy.dot(ly),p=ay.dot(ly);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ay,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return oy.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(oy,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(iy,a).addScaledVector(ay,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},fy={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},py={h:0,s:0,l:0},my={h:0,s:0,l:0};function hy(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var gy=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=t_){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,u1.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=u1.workingColorSpace){return this.r=e,this.g=t,this.b=n,u1.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=u1.workingColorSpace){if(e=b_(e,1),t=y_(t,0,1),n=y_(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=hy(i,r,e+1/3),this.g=hy(i,r,e),this.b=hy(i,r,e-1/3)}return u1.toWorkingColorSpace(this,r),this}setStyle(e,t=t_){function n(t){t!==void 0&&parseFloat(t)<1&&console.warn(`THREE.Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:console.warn(`THREE.Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);console.warn(`THREE.Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=t_){let n=fy[e.toLowerCase()];return n===void 0?console.warn(`THREE.Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=d1(e.r),this.g=d1(e.g),this.b=d1(e.b),this}copyLinearToSRGB(e){return this.r=f1(e.r),this.g=f1(e.g),this.b=f1(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=t_){return u1.fromWorkingColorSpace(_y.copy(this),e),Math.round(y_(_y.r*255,0,255))*65536+Math.round(y_(_y.g*255,0,255))*256+Math.round(y_(_y.b*255,0,255))}getHexString(e=t_){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=u1.workingColorSpace){u1.fromWorkingColorSpace(_y.copy(this),t);let n=_y.r,r=_y.g,i=_y.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=u1.workingColorSpace){return u1.fromWorkingColorSpace(_y.copy(this),t),e.r=_y.r,e.g=_y.g,e.b=_y.b,e}getStyle(e=t_){u1.fromWorkingColorSpace(_y.copy(this),e);let t=_y.r,n=_y.g,r=_y.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(py),this.setHSL(py.h+e,py.s+t,py.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(py),e.getHSL(my);let n=x_(py.h,my.h,t),r=x_(py.s,my.s,t),i=x_(py.l,my.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_y=new gy;gy.NAMES=fy;var vy=0,yy=class extends p_{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=v_(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new gy(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=c_,this.stencilZFail=c_,this.stencilZPass=c_,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},by=class extends yy{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new gy(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},xy=new Z,Sy=new X,Cy=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=l_,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=fg,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn(`THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead.`),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sy.fromBufferAttribute(this,t),Sy.applyMatrix3(e),this.setXY(t,Sy.x,Sy.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)xy.fromBufferAttribute(this,t),xy.applyMatrix3(e),this.setXYZ(t,xy.x,xy.y,xy.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)xy.fromBufferAttribute(this,t),xy.applyMatrix4(e),this.setXYZ(t,xy.x,xy.y,xy.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xy.fromBufferAttribute(this,t),xy.applyNormalMatrix(e),this.setXYZ(t,xy.x,xy.y,xy.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xy.fromBufferAttribute(this,t),xy.transformDirection(e),this.setXYZ(t,xy.x,xy.y,xy.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=w_(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=T_(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=w_(t,this.array)),t}setX(e,t){return this.normalized&&(t=T_(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=w_(t,this.array)),t}setY(e,t){return this.normalized&&(t=T_(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=w_(t,this.array)),t}setZ(e,t){return this.normalized&&(t=T_(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=w_(t,this.array)),t}setW(e,t){return this.normalized&&(t=T_(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=T_(t,this.array),n=T_(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=T_(t,this.array),n=T_(n,this.array),r=T_(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=T_(t,this.array),n=T_(n,this.array),r=T_(r,this.array),i=T_(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},wy=class extends Cy{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Ty=class extends Cy{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Ey=class extends Cy{constructor(e,t,n){super(new Float32Array(e),t,n)}},e2=0,t2=new tv,n2=new Ev,r2=new Z,i2=new t0,a2=new t0,o2=new Z,s2=class e extends p_{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e2++}),this.uuid=v_(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(n1(e)?Ty:wy)(e,1):e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new e1().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return t2.makeRotationFromQuaternion(e),this.applyMatrix4(t2),this}rotateX(e){return t2.makeRotationX(e),this.applyMatrix4(t2),this}rotateY(e){return t2.makeRotationY(e),this.applyMatrix4(t2),this}rotateZ(e){return t2.makeRotationZ(e),this.applyMatrix4(t2),this}translate(e,t,n){return t2.makeTranslation(e,t,n),this.applyMatrix4(t2),this}scale(e,t,n){return t2.makeScale(e,t,n),this.applyMatrix4(t2),this}lookAt(e){return n2.lookAt(e),n2.updateMatrix(),this.applyMatrix4(n2.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(r2).negate(),this.translate(r2.x,r2.y,r2.z),this}setFromPoints(e){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute(`position`,new Ey(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new t0);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingBox.set(new Z(-1/0,-1/0,-1/0),new Z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];i2.setFromBufferAttribute(n),this.morphTargetsRelative?(o2.addVectors(this.boundingBox.min,i2.min),this.boundingBox.expandByPoint(o2),o2.addVectors(this.boundingBox.max,i2.max),this.boundingBox.expandByPoint(o2)):(this.boundingBox.expandByPoint(i2.min),this.boundingBox.expandByPoint(i2.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error(`THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new y0);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)console.error(`THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".`,this),this.boundingSphere.set(new Z,1/0);else if(e){let n=this.boundingSphere.center;if(i2.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];a2.setFromBufferAttribute(n),this.morphTargetsRelative?(o2.addVectors(i2.min,a2.min),i2.expandByPoint(o2),o2.addVectors(i2.max,a2.max),i2.expandByPoint(o2)):(i2.expandByPoint(a2.min),i2.expandByPoint(a2.max))}i2.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)o2.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(o2));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)o2.fromBufferAttribute(a,t),o&&(r2.fromBufferAttribute(e,t),o2.add(r2)),r=Math.max(r,n.distanceToSquared(o2))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error(`THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=e.array,r=t.position.array,i=t.normal.array,a=t.uv.array,o=r.length/3;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new Cy(new Float32Array(4*o),4));let s=this.getAttribute(`tangent`).array,c=[],l=[];for(let e=0;e<o;e++)c[e]=new Z,l[e]=new Z;let u=new Z,d=new Z,f=new Z,p=new X,m=new X,h=new X,g=new Z,_=new Z;function v(e,t,n){u.fromArray(r,e*3),d.fromArray(r,t*3),f.fromArray(r,n*3),p.fromArray(a,e*2),m.fromArray(a,t*2),h.fromArray(a,n*2),d.sub(u),f.sub(u),m.sub(p),h.sub(p);let i=1/(m.x*h.y-h.x*m.y);isFinite(i)&&(g.copy(d).multiplyScalar(h.y).addScaledVector(f,-m.y).multiplyScalar(i),_.copy(f).multiplyScalar(m.x).addScaledVector(d,-h.x).multiplyScalar(i),c[e].add(g),c[t].add(g),c[n].add(g),l[e].add(_),l[t].add(_),l[n].add(_))}let y=this.groups;y.length===0&&(y=[{start:0,count:n.length}]);for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)v(n[e+0],n[e+1],n[e+2])}let b=new Z,x=new Z,S=new Z,C=new Z;function w(e){S.fromArray(i,e*3),C.copy(S);let t=c[e];b.copy(t),b.sub(S.multiplyScalar(S.dot(t))).normalize(),x.crossVectors(C,t);let n=x.dot(l[e])<0?-1:1;s[e*4]=b.x,s[e*4+1]=b.y,s[e*4+2]=b.z,s[e*4+3]=n}for(let e=0,t=y.length;e<t;++e){let t=y[e],r=t.start,i=t.count;for(let e=r,t=r+i;e<t;e+=3)w(n[e+0]),w(n[e+1]),w(n[e+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new Cy(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new Z,i=new Z,a=new Z,o=new Z,s=new Z,c=new Z,l=new Z,u=new Z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)o2.fromBufferAttribute(e,t),o2.normalize(),e.setXYZ(t,o2.x,o2.y,o2.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Cy(a,r,i)}if(this.index===null)return console.warn(`THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.6,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},c2=new tv,l2=new ev,u2=new y0,d2=new Z,f2=new Z,p2=new Z,m2=new Z,h2=new Z,g2=new Z,_2=new X,v2=new X,y2=new X,b2=new Z,x2=new Z,S2=new Z,C2=new Z,w2=new Z,T2=class extends Ev{constructor(e=new s2,t=new by){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){g2.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(h2.fromBufferAttribute(s,e),a?g2.addScaledVector(h2,r):g2.addScaledVector(h2.sub(t),r))}t.add(g2)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),u2.copy(n.boundingSphere),u2.applyMatrix4(i),l2.copy(e.ray).recast(e.near),u2.containsPoint(l2.origin)===!1&&(l2.intersectSphere(u2,d2)===null||l2.origin.distanceToSquared(d2)>(e.far-e.near)**2)||(c2.copy(i).invert(),l2.copy(e.ray).applyMatrix4(c2),(n.boundingBox===null||l2.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,l2)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=E2(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=E2(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=E2(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=E2(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function E2(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,f2),e.getVertexPosition(c,p2),e.getVertexPosition(l,m2);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;w2.copy(s),w2.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(w2);return c<n.near||c>n.far?null:{distance:c,point:w2.clone(),object:e}}(e,t,n,r,f2,p2,m2,C2);if(u){i&&(_2.fromBufferAttribute(i,s),v2.fromBufferAttribute(i,c),y2.fromBufferAttribute(i,l),u.uv=dy.getInterpolation(C2,f2,p2,m2,_2,v2,y2,new X)),a&&(_2.fromBufferAttribute(a,s),v2.fromBufferAttribute(a,c),y2.fromBufferAttribute(a,l),u.uv1=dy.getInterpolation(C2,f2,p2,m2,_2,v2,y2,new X),u.uv2=u.uv1),o&&(b2.fromBufferAttribute(o,s),x2.fromBufferAttribute(o,c),S2.fromBufferAttribute(o,l),u.normal=dy.getInterpolation(C2,f2,p2,m2,b2,x2,S2,new Z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let e={a:s,b:c,c:l,normal:new Z,materialIndex:0};dy.getNormal(f2,p2,m2,e.normal),u.face=e}return u}var e4=class e extends s2{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Ey(c,3)),this.setAttribute(`normal`,new Ey(l,3)),this.setAttribute(`uv`,new Ey(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new Z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function t4(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function n4(e){let t={};for(let n=0;n<e.length;n++){let r=t4(e[n]);for(let e in r)t[e]=r[e]}return t}function r4(e){return e.getRenderTarget()===null?e.outputColorSpace:u1.workingColorSpace}var i4={clone:t4,merge:n4},a4=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,o4=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,s4=class extends yy{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a4,this.fragmentShader=o4,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=t4(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},c4=class extends Ev{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new tv,this.projectionMatrix=new tv,this.projectionMatrixInverse=new tv,this.coordinateSystem=f_}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},l4=class extends c4{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=__*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(g_*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return __*2*Math.atan(Math.tan(g_*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(g_*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},u4=-90,d4=1,f4=class extends Ev{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new l4(u4,d4,e,t);r.layers=this.layers,this.add(r);let i=new l4(u4,d4,e,t);i.layers=this.layers,this.add(i);let a=new l4(u4,d4,e,t);a.layers=this.layers,this.add(a);let o=new l4(u4,d4,e,t);o.layers=this.layers,this.add(o);let s=new l4(u4,d4,e,t);s.layers=this.layers,this.add(s);let c=new l4(u4,d4,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},p4=class extends y1{constructor(e,t,n,r,i,a,o,s,c,l){e=e===void 0?[]:e,t=t===void 0?301:t,super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},m4=class extends S1{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];t.encoding!==void 0&&(a1(`THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace.`),t.colorSpace=t.encoding===3001?t_:``),this.texture=new p4(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0&&t.generateMipmaps,this.texture.minFilter=t.minFilter===void 0?sg:t.minFilter}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new e4(5,5,5),i=new s4({name:`CubemapFromEquirect`,uniforms:t4(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new T2(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=sg),new f4(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,r){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},h4=new Z,g4=new Z,_4=new e1,v4=class{constructor(e=new Z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=h4.subVectors(n,t).cross(g4.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(h4),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||_4.getNormalMatrix(e),r=this.coplanarPoint(h4).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},y4=new y0,b4=new Z,x4=class{constructor(e=new v4,t=new v4,n=new v4,r=new v4,i=new v4,a=new v4){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=f_){let n=this.planes,r=e.elements,i=r[0],a=r[1],o=r[2],s=r[3],c=r[4],l=r[5],u=r[6],d=r[7],f=r[8],p=r[9],m=r[10],h=r[11],g=r[12],_=r[13],v=r[14],y=r[15];if(n[0].setComponents(s-i,d-c,h-f,y-g).normalize(),n[1].setComponents(s+i,d+c,h+f,y+g).normalize(),n[2].setComponents(s+a,d+l,h+p,y+_).normalize(),n[3].setComponents(s-a,d-l,h-p,y-_).normalize(),n[4].setComponents(s-o,d-u,h-m,y-v).normalize(),t===2e3)n[5].setComponents(s+o,d+u,h+m,y+v).normalize();else if(t===2001)n[5].setComponents(o,u,m,v).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),y4.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),y4.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(y4)}intersectsSprite(e){return y4.center.set(0,0,0),y4.radius=.7071067811865476,y4.applyMatrix4(e.matrixWorld),this.intersectsSphere(y4)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(b4.x=r.normal.x>0?e.max.x:e.min.x,b4.y=r.normal.y>0?e.max.y:e.min.y,b4.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(b4)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function S4(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function C4(e,t){let n=t.isWebGL2,r=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),r.get(e)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=r.get(t);n&&(e.deleteBuffer(n.buffer),r.delete(t))},update:function(t,i){if(t.isGLBufferAttribute){let e=r.get(t);(!e||e.version<t.version)&&r.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version});return}t.isInterleavedBufferAttribute&&(t=t.data);let a=r.get(t);if(a===void 0)r.set(t,function(t,r){let i=t.array,a=t.usage,o=i.byteLength,s=e.createBuffer(),c;if(e.bindBuffer(r,s),e.bufferData(r,i,a),t.onUploadCallback(),i instanceof Float32Array)c=e.FLOAT;else if(i instanceof Uint16Array){if(t.isFloat16BufferAttribute){if(n)c=e.HALF_FLOAT;else throw Error(`THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.`)}else c=e.UNSIGNED_SHORT}else if(i instanceof Int16Array)c=e.SHORT;else if(i instanceof Uint32Array)c=e.UNSIGNED_INT;else if(i instanceof Int32Array)c=e.INT;else if(i instanceof Int8Array)c=e.BYTE;else if(i instanceof Uint8Array)c=e.UNSIGNED_BYTE;else if(i instanceof Uint8ClampedArray)c=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+i);return{buffer:s,type:c,bytesPerElement:i.BYTES_PER_ELEMENT,version:t.version,size:o}}(t,i));else if(a.version<t.version){if(a.size!==t.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r._updateRange,s=r.updateRanges;if(e.bindBuffer(i,t),o.count===-1&&s.length===0&&e.bufferSubData(i,0,a),s.length!==0){for(let t=0,r=s.length;t<r;t++){let r=s[t];n?e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a,r.start,r.count):e.bufferSubData(i,r.start*a.BYTES_PER_ELEMENT,a.subarray(r.start,r.start+r.count))}r.clearUpdateRanges()}o.count!==-1&&(n?e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a,o.offset,o.count):e.bufferSubData(i,o.offset*a.BYTES_PER_ELEMENT,a.subarray(o.offset,o.offset+o.count)),o.count=-1),r.onUploadCallback()})(a.buffer,t,i),a.version=t.version}}}}var w4=class e extends s2{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Ey(p,3)),this.setAttribute(`normal`,new Ey(m,3)),this.setAttribute(`uv`,new Ey(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_fragment:`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,distanceRGBA_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distanceRGBA_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},$={common:{diffuse:{value:new gy(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new e1},alphaMap:{value:null},alphaMapTransform:{value:new e1},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new e1}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new e1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new e1}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new e1},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new e1},normalScale:{value:new X(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new e1},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new e1}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new e1}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new e1}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new gy(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new gy(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new e1},alphaTest:{value:0},uvTransform:{value:new e1}},sprite:{diffuse:{value:new gy(0xffffff)},opacity:{value:1},center:{value:new X(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new e1},alphaMap:{value:null},alphaMapTransform:{value:new e1},alphaTest:{value:0}}},T4={basic:{uniforms:n4([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:n4([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new gy(0)}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:n4([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new gy(0)},specular:{value:new gy(1118481)},shininess:{value:30}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:n4([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new gy(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:n4([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new gy(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:n4([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:n4([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:n4([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:n4([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:n4([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:n4([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new e1},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distanceRGBA:{uniforms:n4([$.common,$.displacementmap,{referencePosition:{value:new Z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distanceRGBA_vert,fragmentShader:Q.distanceRGBA_frag},shadow:{uniforms:n4([$.lights,$.fog,{color:{value:new gy(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};T4.physical={uniforms:n4([T4.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new e1},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new e1},clearcoatNormalScale:{value:new X(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new e1},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new e1},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new e1},sheen:{value:0},sheenColor:{value:new gy(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new e1},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new e1},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new e1},transmissionSamplerSize:{value:new X},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new e1},attenuationDistance:{value:0},attenuationColor:{value:new gy(0)},specularColor:{value:new gy(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new e1},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new e1},anisotropyVector:{value:new X},anisotropyMap:{value:null},anisotropyMapTransform:{value:new e1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var E4={r:0,b:0,g:0};function e3(e,t,n,r,i,a,o){let s=new gy(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(t,n){t.getRGB(E4,r4(e)),r.buffers.color.setClear(E4.r,E4.g,E4.b,n,o)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,m(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,m(s,c)},render:function(a,h){let g=!1,_=h.isScene===!0?h.background:null;_&&_.isTexture&&(_=(h.backgroundBlurriness>0?n:t).get(_)),_===null?m(s,c):_&&_.isColor&&(m(_,1),g=!0);let v=e.xr.getEnvironmentBlendMode();v===`additive`?r.buffers.color.setClear(0,0,0,1,o):v===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||g)&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),_&&(_.isCubeTexture||_.mapping===306)?(u===void 0&&(u=new T2(new e4(1,1,1),new s4({name:`BackgroundCubeMaterial`,uniforms:t4(T4.backgroundCube.uniforms),vertexShader:T4.backgroundCube.vertexShader,fragmentShader:T4.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=h.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,u.material.toneMapped=u1.getTransfer(_.colorSpace)!==o_,(d!==_||f!==_.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),u.layers.enableAll(),a.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new T2(new w4(2,2),new s4({name:`BackgroundMaterial`,uniforms:t4(T4.background.uniforms),vertexShader:T4.background.vertexShader,fragmentShader:T4.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=h.backgroundIntensity,l.material.toneMapped=u1.getTransfer(_.colorSpace)!==o_,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||f!==_.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=_,f=_.version,p=e.toneMapping),l.layers.enableAll(),a.unshift(l,l.geometry,l.material,0,0,null))}}}function t3(e,t,n,r){let i=e.getParameter(e.MAX_VERTEX_ATTRIBS),a=r.isWebGL2?null:t.get(`OES_vertex_array_object`),o=r.isWebGL2||a!==null,s={},c=p(null),l=c,u=!1;function d(t){return r.isWebGL2?e.bindVertexArray(t):a.bindVertexArrayOES(t)}function f(t){return r.isWebGL2?e.deleteVertexArray(t):a.deleteVertexArrayOES(t)}function p(e){let t=[],n=[],r=[];for(let e=0;e<i;e++)t[e]=0,n[e]=0,r[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:n,attributeDivisors:r,object:e,attributes:{},index:null}}function m(){let e=l.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function h(e){g(e,0)}function g(n,i){let a=l.newAttributes,o=l.enabledAttributes,s=l.attributeDivisors;a[n]=1,o[n]===0&&(e.enableVertexAttribArray(n),o[n]=1),s[n]!==i&&((r.isWebGL2?e:t.get(`ANGLE_instanced_arrays`))[r.isWebGL2?`vertexAttribDivisor`:`vertexAttribDivisorANGLE`](n,i),s[n]=i)}function _(){let t=l.newAttributes,n=l.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function v(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function y(){b(),u=!0,l!==c&&(l=c,d(l.object))}function b(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:function(i,c,f,y,b){let x=!1;if(o){let t=function(t,n,i){let o=i.wireframe===!0,c=s[t.id];c===void 0&&(c={},s[t.id]=c);let l=c[n.id];l===void 0&&(l={},c[n.id]=l);let u=l[o];return u===void 0&&(u=p(r.isWebGL2?e.createVertexArray():a.createVertexArrayOES()),l[o]=u),u}(y,f,c);l!==t&&(l=t,d(l.object)),(x=function(e,t,n,r){let i=l.attributes,a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=i[t],r=a[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;o++}return l.attributesNum!==o||l.index!==r}(i,y,f,b))&&function(e,t,n,r){let i={},a=t.attributes,o=0,s=n.getAttributes();for(let t in s)if(s[t].location>=0){let n=a[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,o++}l.attributes=i,l.attributesNum=o,l.index=r}(i,y,f,b)}else{let e=c.wireframe===!0;(l.geometry!==y.id||l.program!==f.id||l.wireframe!==e)&&(l.geometry=y.id,l.program=f.id,l.wireframe=e,x=!0)}b!==null&&n.update(b,e.ELEMENT_ARRAY_BUFFER),(x||u)&&(u=!1,function(i,a,o,s){if(r.isWebGL2===!1&&(i.isInstancedMesh||s.isInstancedBufferGeometry)&&t.get(`ANGLE_instanced_arrays`)===null)return;m();let c=s.attributes,l=o.getAttributes(),u=a.defaultAttributeValues;for(let t in l){let a=l[t];if(a.location>=0){let o=c[t];if(o===void 0&&(t===`instanceMatrix`&&i.instanceMatrix&&(o=i.instanceMatrix),t===`instanceColor`&&i.instanceColor&&(o=i.instanceColor)),o!==void 0){let t=o.normalized,c=o.itemSize,l=n.get(o);if(l===void 0)continue;let u=l.buffer,d=l.type,f=l.bytesPerElement,p=r.isWebGL2===!0&&(d===e.INT||d===e.UNSIGNED_INT||o.gpuType===1013);if(o.isInterleavedBufferAttribute){let n=o.data,r=n.stride,l=o.offset;if(n.isInstancedInterleavedBuffer){for(let e=0;e<a.locationSize;e++)g(a.location+e,n.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=n.meshPerAttribute*n.count)}else for(let e=0;e<a.locationSize;e++)h(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)v(a.location+e,c/a.locationSize,d,t,r*f,(l+c/a.locationSize*e)*f,p)}else{if(o.isInstancedBufferAttribute){for(let e=0;e<a.locationSize;e++)g(a.location+e,o.meshPerAttribute);i.isInstancedMesh!==!0&&s._maxInstanceCount===void 0&&(s._maxInstanceCount=o.meshPerAttribute*o.count)}else for(let e=0;e<a.locationSize;e++)h(a.location+e);e.bindBuffer(e.ARRAY_BUFFER,u);for(let e=0;e<a.locationSize;e++)v(a.location+e,c/a.locationSize,d,t,c*f,c/a.locationSize*e*f,p)}}else if(u!==void 0){let n=u[t];if(n!==void 0)switch(n.length){case 2:e.vertexAttrib2fv(a.location,n);break;case 3:e.vertexAttrib3fv(a.location,n);break;case 4:e.vertexAttrib4fv(a.location,n);break;default:e.vertexAttrib1fv(a.location,n)}}}}_()}(i,c,f,y),b!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,n.get(b).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in s){let t=s[e];for(let e in t){let n=t[e];for(let e in n)f(n[e].object),delete n[e];delete t[e]}delete s[e]}},releaseStatesOfGeometry:function(e){if(s[e.id]===void 0)return;let t=s[e.id];for(let e in t){let n=t[e];for(let e in n)f(n[e].object),delete n[e];delete t[e]}delete s[e.id]},releaseStatesOfProgram:function(e){for(let t in s){let n=s[t];if(n[e.id]===void 0)continue;let r=n[e.id];for(let e in r)f(r[e].object),delete r[e];delete n[e.id]}},initAttributes:m,enableAttribute:h,disableUnusedAttributes:_}}function n3(e,t,n,r){let i=r.isWebGL2,a;this.setMode=function(e){a=e},this.render=function(t,r){e.drawArrays(a,t,r),n.update(r,a,1)},this.renderInstances=function(r,o,s){if(s===0)return;let c,l;if(i)c=e,l=`drawArraysInstanced`;else if(c=t.get(`ANGLE_instanced_arrays`),l=`drawArraysInstancedANGLE`,c===null){console.error(`THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}c[l](a,r,o,s),n.update(o,a,s)},this.renderMultiDraw=function(e,r,i){if(i===0)return;let o=t.get(`WEBGL_multi_draw`);if(o===null)for(let t=0;t<i;t++)this.render(e[t],r[t]);else{o.multiDrawArraysWEBGL(a,e,0,r,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}}function r3(e,t,n){let r;function i(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let a=typeof WebGL2RenderingContext<`u`&&e.constructor.name===`WebGL2RenderingContext`,o=n.precision===void 0?`highp`:n.precision,s=i(o);s!==o&&(console.warn(`THREE.WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=a||t.has(`WEBGL_draw_buffers`),l=n.logarithmicDepthBuffer===!0,u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,y=a||t.has(`OES_texture_float`),b=v&&y,x=a?e.getParameter(e.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:function(){if(r!==void 0)return r;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);r=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r},getMaxPrecision:i,precision:o,logarithmicDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,vertexTextures:v,floatFragmentTextures:y,floatVertexTextures:b,maxSamples:x}}function i3(e){let t=this,n=null,r=0,i=!1,a=!1,o=new v4,s=new e1,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function a3(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping;if(a===303||a===304){if(t.has(i))return n(t.get(i).texture,i.mapping);{let a=i.image;if(a&&a.height>0){let o=new m4(a.height/2);return o.fromEquirectangularTexture(e,i),t.set(i,o),i.addEventListener(`dispose`,r),n(o.texture,i.mapping)}return null}}}return i},dispose:function(){t=new WeakMap}}}var o3=class extends c4{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},s3=4,c3=[.125,.215,.35,.446,.526,.582],l3=20,u3=new o3,d3=new gy,f3=null,p3=0,m3=0,h3=(1+Math.sqrt(5))/2,g3=1/h3,_3=[new Z(1,1,1),new Z(-1,1,1),new Z(1,1,-1),new Z(-1,1,-1),new Z(0,h3,g3),new Z(0,h3,-g3),new Z(g3,0,h3),new Z(-g3,0,h3),new Z(h3,g3,0),new Z(-h3,g3,0)],v3=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){f3=this._renderer.getRenderTarget(),p3=this._renderer.getActiveCubeFace(),m3=this._renderer.getActiveMipmapLevel(),this._setSize(256);let i=this._allocateTargets();return i.depthBuffer=!0,this._sceneToCubeUV(e,n,r,i),t>0&&this._blur(i,0,0,t),this._applyPMREM(i),this._cleanup(i),i}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=S3(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=x3(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(f3,p3,m3),e.scissorTest=!1,b3(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),f3=this._renderer.getRenderTarget(),p3=this._renderer.getActiveCubeFace(),m3=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:sg,minFilter:sg,generateMipmaps:!1,type:pg,format:hg,colorSpace:n_,depthBuffer:!1},r=y3(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=y3(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=function(e){let t=[],n=[],r=[],i=e,a=e-s3+1+c3.length;for(let o=0;o<a;o++){let a=2**i;n.push(a);let s=1/a;o>e-s3?s=c3[o-e+s3-1]:o===0&&(s=0),r.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new s2;h.setAttribute(`position`,new Cy(f,3)),h.setAttribute(`uv`,new Cy(p,2)),h.setAttribute(`faceIndex`,new Cy(m,1)),t.push(h),i>s3&&i--}return{lodPlanes:t,sizeLods:n,sigmas:r}}(r)),this._blurMaterial=function(e,t,n){let r=new Float32Array(l3),i=new Z(0,1,0);return new s4({name:`SphericalGaussianBlur`,defines:{n:l3,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:C3(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new T2(this._lodPlanes[0],e);this._renderer.compile(t,u3)}_sceneToCubeUV(e,t,n,r){let i=new l4(90,1,t,n),a=[1,-1,1,1,1,1],o=[1,1,1,-1,-1,-1],s=this._renderer,c=s.autoClear,l=s.toneMapping;s.getClearColor(d3),s.toneMapping=0,s.autoClear=!1;let u=new by({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1}),d=new T2(new e4,u),f=!1,p=e.background;p?p.isColor&&(u.color.copy(p),e.background=null,f=!0):(u.color.copy(d3),f=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(i.up.set(0,a[t],0),i.lookAt(o[t],0,0)):n===1?(i.up.set(0,0,a[t]),i.lookAt(0,o[t],0)):(i.up.set(0,a[t],0),i.lookAt(0,0,o[t]));let c=this._cubeSize;b3(r,n*c,t>2?c:0,c,c),s.setRenderTarget(r),f&&s.render(d,i),s.render(e,i)}d.geometry.dispose(),d.material.dispose(),s.toneMapping=l,s.autoClear=c,e.background=p}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=S3()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=x3());let i=r?this._cubemapMaterial:this._equirectMaterial,a=new T2(this._lodPlanes[0],i),o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;b3(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,u3)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let t=1;t<this._lodPlanes.length;t++){let n=Math.sqrt(this._sigmas[t]*this._sigmas[t]-this._sigmas[t-1]*this._sigmas[t-1]),r=_3[(t-1)%_3.length];this._blur(e,t-1,t,n,r)}t.autoClear=n}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&console.error(`blur direction must be either latitudinal or longitudinal!`);let l=new T2(this._lodPlanes[r],c),u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):l3;m>l3&&console.warn(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${l3}`);let h=[],g=0;for(let e=0;e<l3;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];b3(t,3*v*(r>_-s3?r-_+s3:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,u3)}};function y3(e,t,n){let r=new S1(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function b3(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function x3(){return new s4({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:C3(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function S3(){return new s4({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:C3(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function C3(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function w3(e){let t=new WeakMap,n=null;function r(e){let n=e.target;n.removeEventListener(`dispose`,r);let i=t.get(n);i!==void 0&&(t.delete(n),i.dispose())}return{get:function(i){if(i&&i.isTexture){let a=i.mapping,o=a===303||a===304,s=a===301||a===302;if(o||s){if(i.isRenderTargetTexture&&i.needsPMREMUpdate===!0){i.needsPMREMUpdate=!1;let r=t.get(i);return n===null&&(n=new v3(e)),r=o?n.fromEquirectangular(i,r):n.fromCubemap(i,r),t.set(i,r),r.texture}if(t.has(i))return t.get(i).texture;{let a=i.image;if(o&&a&&a.height>0||s&&a&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(a)){n===null&&(n=new v3(e));let a=o?n.fromEquirectangular(i):n.fromCubemap(i);return t.set(i,a),i.addEventListener(`dispose`,r),a.texture}return null}}}return i},dispose:function(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function T3(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r;switch(n){case`WEBGL_depth_texture`:r=e.getExtension(`WEBGL_depth_texture`)||e.getExtension(`MOZ_WEBGL_depth_texture`)||e.getExtension(`WEBKIT_WEBGL_depth_texture`);break;case`EXT_texture_filter_anisotropic`:r=e.getExtension(`EXT_texture_filter_anisotropic`)||e.getExtension(`MOZ_EXT_texture_filter_anisotropic`)||e.getExtension(`WEBKIT_EXT_texture_filter_anisotropic`);break;case`WEBGL_compressed_texture_s3tc`:r=e.getExtension(`WEBGL_compressed_texture_s3tc`)||e.getExtension(`MOZ_WEBGL_compressed_texture_s3tc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_s3tc`);break;case`WEBGL_compressed_texture_pvrtc`:r=e.getExtension(`WEBGL_compressed_texture_pvrtc`)||e.getExtension(`WEBKIT_WEBGL_compressed_texture_pvrtc`);break;default:r=e.getExtension(n)}return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(e){e.isWebGL2?(n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`)):(n(`WEBGL_depth_texture`),n(`OES_texture_float`),n(`OES_texture_half_float`),n(`OES_texture_half_float_linear`),n(`OES_standard_derivatives`),n(`OES_element_index_uint`),n(`OES_vertex_array_object`),n(`ANGLE_instanced_arrays`)),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`)},get:function(e){let t=n(e);return t===null&&console.warn(`THREE.WebGLRenderer: `+e+` extension not supported.`),t}}}function E3(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);for(let e in s.morphAttributes){let n=s.morphAttributes[e];for(let e=0,r=n.length;e<r;e++)t.remove(n[e])}s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(n1(n)?Ty:wy)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER);let i=n.morphAttributes;for(let n in i){let r=i[n];for(let n=0,i=r.length;n<i;n++)t.update(r[n],e.ARRAY_BUFFER)}},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function e6(e,t,n,r){let i=r.isWebGL2,a,o,s;this.setMode=function(e){a=e},this.setIndex=function(e){o=e.type,s=e.bytesPerElement},this.render=function(t,r){e.drawElements(a,r,o,t*s),n.update(r,a,1)},this.renderInstances=function(r,c,l){if(l===0)return;let u,d;if(i)u=e,d=`drawElementsInstanced`;else if(u=t.get(`ANGLE_instanced_arrays`),d=`drawElementsInstancedANGLE`,u===null){console.error(`THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.`);return}u[d](a,c,o,r*s,l),n.update(c,a,l)},this.renderMultiDraw=function(e,r,i){if(i===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<i;t++)this.render(e[t]/s,r[t]);else{c.multiDrawElementsWEBGL(a,r,0,o,e,0,i);let t=0;for(let e=0;e<i;e++)t+=r[e];n.update(t,a,1)}}}function t6(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:console.error(`THREE.WebGLInfo: Unknown draw mode:`,r)}}}}function n6(e,t){return e[0]-t[0]}function r6(e,t){return Math.abs(t[1])-Math.abs(e[1])}function i6(e,t,n){let r={},i=new Float32Array(8),a=new WeakMap,o=new b1,s=[];for(let e=0;e<8;e++)s[e]=[e,0];return{update:function(c,l,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let r=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,i=r===void 0?0:r.length,s=a.get(l);if(s===void 0||s.count!==i){s!==void 0&&s.texture.dispose();let e=l.morphAttributes.position!==void 0,n=l.morphAttributes.normal!==void 0,r=l.morphAttributes.color!==void 0,c=l.morphAttributes.position||[],u=l.morphAttributes.normal||[],d=l.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),r===!0&&(f=3);let p=l.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*i),g=new C1(h,p,m,i);g.type=fg,g.needsUpdate=!0;let _=f*4;for(let t=0;t<i;t++){let i=c[t],a=u[t],s=d[t],l=p*m*4*t;for(let t=0;t<i.count;t++){let c=t*_;e===!0&&(o.fromBufferAttribute(i,t),h[l+c+0]=o.x,h[l+c+1]=o.y,h[l+c+2]=o.z,h[l+c+3]=0),n===!0&&(o.fromBufferAttribute(a,t),h[l+c+4]=o.x,h[l+c+5]=o.y,h[l+c+6]=o.z,h[l+c+7]=0),r===!0&&(o.fromBufferAttribute(s,t),h[l+c+8]=o.x,h[l+c+9]=o.y,h[l+c+10]=o.z,h[l+c+11]=s.itemSize===4?o.w:1)}}function v(){g.dispose(),a.delete(l),l.removeEventListener(`dispose`,v)}s={count:i,texture:g,size:new X(p,m)},a.set(l,s),l.addEventListener(`dispose`,v)}let c=0;for(let e=0;e<d.length;e++)c+=d[e];let f=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,f),u.getUniforms().setValue(e,`morphTargetInfluences`,d),u.getUniforms().setValue(e,`morphTargetsTexture`,s.texture,n),u.getUniforms().setValue(e,`morphTargetsTextureSize`,s.size)}else{let t=d===void 0?0:d.length,n=r[l.id];if(n===void 0||n.length!==t){n=[];for(let e=0;e<t;e++)n[e]=[e,0];r[l.id]=n}for(let e=0;e<t;e++){let t=n[e];t[0]=e,t[1]=d[e]}n.sort(r6);for(let e=0;e<8;e++)e<t&&n[e][1]?(s[e][0]=n[e][0],s[e][1]=n[e][1]):(s[e][0]=2**53-1,s[e][1]=0);s.sort(n6);let a=l.morphAttributes.position,o=l.morphAttributes.normal,c=0;for(let e=0;e<8;e++){let t=s[e],n=t[0],r=t[1];n!==2**53-1&&r?(a&&l.getAttribute(`morphTarget`+e)!==a[n]&&l.setAttribute(`morphTarget`+e,a[n]),o&&l.getAttribute(`morphNormal`+e)!==o[n]&&l.setAttribute(`morphNormal`+e,o[n]),i[e]=r,c+=r):(a&&l.hasAttribute(`morphTarget`+e)===!0&&l.deleteAttribute(`morphTarget`+e),o&&l.hasAttribute(`morphNormal`+e)===!0&&l.deleteAttribute(`morphNormal`+e),i[e]=0)}let f=l.morphTargetsRelative?1:1-c;u.getUniforms().setValue(e,`morphTargetBaseInfluence`,f),u.getUniforms().setValue(e,`morphTargetInfluences`,i)}}}}function a6(e,t,n,r){let i=new WeakMap;function a(e){let t=e.target;t.removeEventListener(`dispose`,a),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(o){let s=r.render.frame,c=o.geometry,l=t.get(o,c);if(i.get(l)!==s&&(t.update(l),i.set(l,s)),o.isInstancedMesh&&(o.hasEventListener(`dispose`,a)===!1&&o.addEventListener(`dispose`,a),i.get(o)!==s&&(n.update(o.instanceMatrix,e.ARRAY_BUFFER),o.instanceColor!==null&&n.update(o.instanceColor,e.ARRAY_BUFFER),i.set(o,s))),o.isSkinnedMesh){let e=o.skeleton;i.get(e)!==s&&(e.update(),i.set(e,s))}return l},dispose:function(){i=new WeakMap}}}var o6=class extends y1{constructor(e,t,n,r,i,a,o,s,c,l){if((l=l===void 0?gg:l)!==1026&&l!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);n===void 0&&l===1026&&(n=dg),n===void 0&&l===1027&&(n=mg),super(null,r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o===void 0?ig:o,this.minFilter=s===void 0?ig:s,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},s6=new y1,c6=new o6(1,1);c6.compareFunction=515;var l6=new C1,u6=new w1,d6=new p4,f6=[],p6=[],m6=new Float32Array(16),h6=new Float32Array(9),g6=new Float32Array(4);function _6(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=f6[i];if(a===void 0&&(a=new Float32Array(i),f6[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function v6(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function y6(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function b6(e,t){let n=p6[t];n===void 0&&(n=new Int32Array(t),p6[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function x6(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function S6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v6(n,t))return;e.uniform2fv(this.addr,t),y6(n,t)}}function C6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(v6(n,t))return;e.uniform3fv(this.addr,t),y6(n,t)}}function w6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v6(n,t))return;e.uniform4fv(this.addr,t),y6(n,t)}}function T6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v6(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),y6(n,t)}else{if(v6(n,r))return;g6.set(r),e.uniformMatrix2fv(this.addr,!1,g6),y6(n,r)}}function E6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v6(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),y6(n,t)}else{if(v6(n,r))return;h6.set(r),e.uniformMatrix3fv(this.addr,!1,h6),y6(n,r)}}function eb(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(v6(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),y6(n,t)}else{if(v6(n,r))return;m6.set(r),e.uniformMatrix4fv(this.addr,!1,m6),y6(n,r)}}function tb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function nb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v6(n,t))return;e.uniform2iv(this.addr,t),y6(n,t)}}function rb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(v6(n,t))return;e.uniform3iv(this.addr,t),y6(n,t)}}function ib(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v6(n,t))return;e.uniform4iv(this.addr,t),y6(n,t)}}function ab(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ob(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(v6(n,t))return;e.uniform2uiv(this.addr,t),y6(n,t)}}function sb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(v6(n,t))return;e.uniform3uiv(this.addr,t),y6(n,t)}}function cb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(v6(n,t))return;e.uniform4uiv(this.addr,t),y6(n,t)}}function lb(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a=this.type===e.SAMPLER_2D_SHADOW?c6:s6;n.setTexture2D(t||a,i)}function ub(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||u6,i)}function db(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||d6,i)}function fb(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||l6,i)}function pb(e,t){e.uniform1fv(this.addr,t)}function mb(e,t){let n=_6(t,this.size,2);e.uniform2fv(this.addr,n)}function hb(e,t){let n=_6(t,this.size,3);e.uniform3fv(this.addr,n)}function gb(e,t){let n=_6(t,this.size,4);e.uniform4fv(this.addr,n)}function _b(e,t){let n=_6(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function vb(e,t){let n=_6(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function yb(e,t){let n=_6(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function bb(e,t){e.uniform1iv(this.addr,t)}function xb(e,t){e.uniform2iv(this.addr,t)}function Sb(e,t){e.uniform3iv(this.addr,t)}function Cb(e,t){e.uniform4iv(this.addr,t)}function wb(e,t){e.uniform1uiv(this.addr,t)}function Tb(e,t){e.uniform2uiv(this.addr,t)}function Eb(e,t){e.uniform3uiv(this.addr,t)}function e8(e,t){e.uniform4uiv(this.addr,t)}function t8(e,t,n){let r=this.cache,i=t.length,a=b6(n,i);v6(r,a)||(e.uniform1iv(this.addr,a),y6(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||s6,a[e])}function n8(e,t,n){let r=this.cache,i=t.length,a=b6(n,i);v6(r,a)||(e.uniform1iv(this.addr,a),y6(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||u6,a[e])}function r8(e,t,n){let r=this.cache,i=t.length,a=b6(n,i);v6(r,a)||(e.uniform1iv(this.addr,a),y6(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||d6,a[e])}function i8(e,t,n){let r=this.cache,i=t.length,a=b6(n,i);v6(r,a)||(e.uniform1iv(this.addr,a),y6(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||l6,a[e])}var a8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return x6;case 35664:return S6;case 35665:return C6;case 35666:return w6;case 35674:return T6;case 35675:return E6;case 35676:return eb;case 5124:case 35670:return tb;case 35667:case 35671:return nb;case 35668:case 35672:return rb;case 35669:case 35673:return ib;case 5125:return ab;case 36294:return ob;case 36295:return sb;case 36296:return cb;case 35678:case 36198:case 36298:case 36306:case 35682:return lb;case 35679:case 36299:case 36307:return ub;case 35680:case 36300:case 36308:case 36293:return db;case 36289:case 36303:case 36311:case 36292:return fb}}(t.type)}},o8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return pb;case 35664:return mb;case 35665:return hb;case 35666:return gb;case 35674:return _b;case 35675:return vb;case 35676:return yb;case 5124:case 35670:return bb;case 35667:case 35671:return xb;case 35668:case 35672:return Sb;case 35669:case 35673:return Cb;case 5125:return wb;case 36294:return Tb;case 36295:return Eb;case 36296:return e8;case 35678:case 36198:case 36298:case 36306:case 35682:return t8;case 35679:case 36299:case 36307:return n8;case 35680:case 36300:case 36308:case 36293:return r8;case 36289:case 36303:case 36311:case 36292:return i8}}(t.type)}},s8=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},c8=/(\w+)(\])?(\[|\.)?/g;function l8(e,t){e.seq.push(t),e.map[t.id]=t}function u8(e,t,n){let r=e.name,i=r.length;for(c8.lastIndex=0;;){let a=c8.exec(r),o=c8.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){l8(n,l===void 0?new a8(s,e,t):new o8(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new s8(s),l8(n,e)),n=e}}}var d8=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);u8(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function f8(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var p8=37297,m8=0;function h8(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=e.getShaderInfoLog(t).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}function g8(e){return e!==``}function _8(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function v8(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y8=/^[ \t]*#include +<([\w\d./]+)>/gm;function b8(e){return e.replace(y8,S8)}var x8=new Map([[`encodings_fragment`,`colorspace_fragment`],[`encodings_pars_fragment`,`colorspace_pars_fragment`],[`output_fragment`,`opaque_fragment`]]);function S8(e,t){let n=Q[t];if(n===void 0){let e=x8.get(t);if(e!==void 0)n=Q[e],console.warn(`THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return b8(n)}var C8=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function w8(e){return e.replace(C8,T8)}function T8(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function E8(e){let t=`precision `+e.precision+` float;
precision `+e.precision+` int;`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}function ex(e,t,n,r){var i;let a=e.getContext(),o=n.defines,s=n.vertexShader,c=n.fragmentShader,l=(i=`SHADOWMAP_TYPE_BASIC`,n.shadowMapType===1?i=`SHADOWMAP_TYPE_PCF`:n.shadowMapType===2?i=`SHADOWMAP_TYPE_PCF_SOFT`:n.shadowMapType===3&&(i=`SHADOWMAP_TYPE_VSM`),i),u=function(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}(n),d=function(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}(n),f=function(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}(n),p=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),m=n.isWebGL2?``:[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.shaderID===`physical`?`#extension GL_OES_standard_derivatives : enable`:``,(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?`#extension GL_EXT_frag_depth : enable`:``,n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?`#extension GL_EXT_draw_buffers : require`:``,(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?`#extension GL_EXT_shader_texture_lod : enable`:``].filter(g8).join(`
`),h=function(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``].filter(g8).join(`
`)}(n),g=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(o),_=a.createProgram(),v,y,b=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((v=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g].filter(g8).join(`
`)).length>0&&(v+=`
`),(y=[m,`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g].filter(g8).join(`
`)).length>0&&(y+=`
`)):(v=[E8(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+d:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors&&n.isWebGL2?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE`:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0&&n.isWebGL2?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )`,`	attribute vec3 morphTarget0;`,`	attribute vec3 morphTarget1;`,`	attribute vec3 morphTarget2;`,`	attribute vec3 morphTarget3;`,`	#ifdef USE_MORPHNORMALS`,`		attribute vec3 morphNormal0;`,`		attribute vec3 morphNormal1;`,`		attribute vec3 morphNormal2;`,`		attribute vec3 morphNormal3;`,`	#else`,`		attribute vec3 morphTarget4;`,`		attribute vec3 morphTarget5;`,`		attribute vec3 morphTarget6;`,`		attribute vec3 morphTarget7;`,`	#endif`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(g8).join(`
`),y=[m,E8(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,g,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMap?`#define `+f:``,p?`#define CUBEUV_TEXEL_WIDTH `+p.texelWidth:``,p?`#define CUBEUV_TEXEL_HEIGHT `+p.texelHeight:``,p?`#define CUBEUV_MAX_MIP `+p.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+l:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.useLegacyLights?`#define LEGACY_LIGHTS`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.logarithmicDepthBuffer?`#define USE_LOGDEPTHBUF`:``,n.logarithmicDepthBuffer&&n.rendererExtensionFragDepth?`#define USE_LOGDEPTHBUF_EXT`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`OptimizedCineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 5:n=`Custom`;break;default:console.warn(`THREE.WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,function(e,t){let n=function(e){let t=u1.getPrimaries(u1.workingColorSpace),n=u1.getPrimaries(e),r;switch(t===n?r=``:t===`p3`&&n===`rec709`?r=`LinearDisplayP3ToLinearSRGB`:t===`rec709`&&n===`p3`&&(r=`LinearSRGBToLinearDisplayP3`),e){case n_:case i_:return[r,`LinearTransferOETF`];case t_:case r_:return[r,`sRGBTransferOETF`];default:return console.warn(`THREE.WebGLProgram: Unsupported color space:`,e),[r,`LinearTransferOETF`]}}(t);return`vec4 ${e}( vec4 value ) { return ${n[0]}( ${n[1]}( value ) ); }`}(`linearToOutputTexel`,n.outputColorSpace),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(g8).join(`
`)),s=b8(s),s=_8(s,n),s=v8(s,n),c=b8(c),c=_8(c,n),c=v8(c,n),s=w8(s),c=w8(c),n.isWebGL2&&n.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,v=[h,`precision mediump sampler2DArray;`,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+v,y=[`precision mediump sampler2DArray;`,`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+y);let x=b+v+s,S=b+y+c,C=f8(a,a.VERTEX_SHADER,x),w=f8(a,a.FRAGMENT_SHADER,S);a.attachShader(_,C),a.attachShader(_,w),n.index0AttributeName===void 0?n.morphTargets===!0&&a.bindAttribLocation(_,0,`position`):a.bindAttribLocation(_,0,n.index0AttributeName),a.linkProgram(_);function T(t){if(e.debug.checkShaderErrors){let n=a.getProgramInfoLog(_).trim(),r=a.getShaderInfoLog(C).trim(),i=a.getShaderInfoLog(w).trim(),o=!0,s=!0;if(a.getProgramParameter(_,a.LINK_STATUS)===!1){if(o=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(a,_,C,w);else{let e=h8(a,C,`vertex`),t=h8(a,w,`fragment`);console.error(`THREE.WebGLProgram: Shader Error `+a.getError()+` - VALIDATE_STATUS `+a.getProgramParameter(_,a.VALIDATE_STATUS)+`

Program Info Log: `+n+`
`+e+`
`+t)}}else n===``?(r===``||i===``)&&(s=!1):console.warn(`THREE.WebGLProgram: Program Info Log:`,n);s&&(t.diagnostics={runnable:o,programLog:n,vertexShader:{log:r,prefix:v},fragmentShader:{log:i,prefix:y}})}a.deleteShader(C),a.deleteShader(w),E=new d8(a,_),D=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(a,_)}let E;this.getUniforms=function(){return E===void 0&&T(this),E};let D;this.getAttributes=function(){return D===void 0&&T(this),D};let O=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=a.getProgramParameter(_,p8)),O},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(_),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=m8++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=C,this.fragmentShader=w,this}var tx=0,nx=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rx(e),t.set(e,n)),n}},rx=class{constructor(e){this.id=tx++,this.code=e,this.usedTimes=0}};function ix(e,t,n,r,i,a,o){let s=new fv,c=new nx,l=[],u=i.isWebGL2,d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return e===0?`uv`:`uv${e}`}return{getParameters:function(a,s,l,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision))!==a.precision&&console.warn(`THREE.WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`);let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3),C){let e=T4[C];D=e.vertexShader,O=e.fragmentShader}else D=a.vertexShader,O=a.fragmentShader,c.update(a),k=c.getVertexShaderID(a),A=c.getFragmentShaderID(a);let j=e.getRenderTarget(),M=_.isInstancedMesh===!0,N=_.isBatchedMesh===!0,P=!!a.map,ee=!!a.matcap,te=!!x,ne=!!a.aoMap,re=!!a.lightMap,ie=!!a.bumpMap,ae=!!a.normalMap,oe=!!a.displacementMap,se=!!a.emissiveMap,ce=!!a.metalnessMap,le=!!a.roughnessMap,ue=a.anisotropy>0,de=a.clearcoat>0,F=a.iridescence>0,fe=a.sheen>0,I=a.transmission>0,pe=ue&&!!a.anisotropyMap,L=de&&!!a.clearcoatMap,me=de&&!!a.clearcoatNormalMap,R=de&&!!a.clearcoatRoughnessMap,z=F&&!!a.iridescenceMap,he=F&&!!a.iridescenceThicknessMap,B=fe&&!!a.sheenColorMap,ge=fe&&!!a.sheenRoughnessMap,_e=!!a.specularMap,ve=!!a.specularColorMap,ye=!!a.specularIntensityMap,be=I&&!!a.transmissionMap,xe=I&&!!a.thicknessMap,Se=!!a.gradientMap,Ce=!!a.alphaMap,we=a.alphaTest>0,Te=!!a.alphaHash,Ee=!!a.extensions,et=!!y.attributes.uv1,tt=!!y.attributes.uv2,nt=!!y.attributes.uv3,rt=0;return a.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(rt=e.toneMapping),{isWebGL2:u,shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:N,instancing:M,instancingColor:M&&_.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:n_,map:P,matcap:ee,envMap:te,envMapMode:te&&x.mapping,envMapCubeUVHeight:S,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:ae,displacementMap:f&&oe,emissiveMap:se,normalMapObjectSpace:ae&&a.normalMapType===1,normalMapTangentSpace:ae&&a.normalMapType===0,metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:pe,clearcoat:de,clearcoatMap:L,clearcoatNormalMap:me,clearcoatRoughnessMap:R,iridescence:F,iridescenceMap:z,iridescenceThicknessMap:he,sheen:fe,sheenColorMap:B,sheenRoughnessMap:ge,specularMap:_e,specularColorMap:ve,specularIntensityMap:ye,transmission:I,transmissionMap:be,thicknessMap:xe,gradientMap:Se,opaque:a.transparent===!1&&a.blending===1,alphaMap:Ce,alphaTest:we,alphaHash:Te,combine:a.combine,mapUv:P&&h(a.map.channel),aoMapUv:ne&&h(a.aoMap.channel),lightMapUv:re&&h(a.lightMap.channel),bumpMapUv:ie&&h(a.bumpMap.channel),normalMapUv:ae&&h(a.normalMap.channel),displacementMapUv:oe&&h(a.displacementMap.channel),emissiveMapUv:se&&h(a.emissiveMap.channel),metalnessMapUv:ce&&h(a.metalnessMap.channel),roughnessMapUv:le&&h(a.roughnessMap.channel),anisotropyMapUv:pe&&h(a.anisotropyMap.channel),clearcoatMapUv:L&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:me&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:R&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:z&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:he&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:B&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:ge&&h(a.sheenRoughnessMap.channel),specularMapUv:_e&&h(a.specularMap.channel),specularColorMapUv:ve&&h(a.specularColorMap.channel),specularIntensityMapUv:ye&&h(a.specularIntensityMap.channel),transmissionMapUv:be&&h(a.transmissionMap.channel),thicknessMapUv:xe&&h(a.thicknessMap.channel),alphaMapUv:Ce&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ae||ue),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,vertexUv1s:et,vertexUv2s:tt,vertexUv3s:nt,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(P||Ce),fog:!!v,useFog:a.fog===!0,fogExp2:v&&v.isFogExp2,flatShading:a.flatShading===!0,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:rt,useLegacyLights:e._useLegacyLights,decodeVideoTexture:P&&a.map.isVideoTexture===!0&&u1.getTransfer(a.map.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionDerivatives:Ee&&a.extensions.derivatives===!0,extensionFragDepth:Ee&&a.extensions.fragDepth===!0,extensionDrawBuffers:Ee&&a.extensions.drawBuffers===!0,extensionShaderTextureLOD:Ee&&a.extensions.shaderTextureLOD===!0,extensionClipCullDistance:Ee&&a.extensions.clipCullDistance&&r.has(`WEBGL_clip_cull_distance`),rendererExtensionFragDepth:u||r.has(`EXT_frag_depth`),rendererExtensionDrawBuffers:u||r.has(`WEBGL_draw_buffers`),rendererExtensionShaderTextureLod:u||r.has(`EXT_shader_texture_lod`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()}},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),s.disableAll(),t.isWebGL2&&s.enable(0),t.supportsVertexTextures&&s.enable(1),t.instancing&&s.enable(2),t.instancingColor&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),n.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.skinning&&s.enable(4),t.morphTargets&&s.enable(5),t.morphNormals&&s.enable(6),t.morphColors&&s.enable(7),t.premultipliedAlpha&&s.enable(8),t.shadowMapEnabled&&s.enable(9),t.useLegacyLights&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),n.push(s.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=m[e.type],n;if(t){let e=T4[t];n=i4.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new ex(e,n,t,a),l.push(r)),r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),e.destroy()}},releaseShaderCache:function(e){c.remove(e)},programs:l,dispose:function(){c.dispose()}}}function ax(){let e=new WeakMap;return{get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ox(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sx(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cx(){let e=[],t=0,n=[],r=[],i=[];function a(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.push(u):o.transparent===!0?i.push(u):n.push(u)},unshift:function(e,t,o,s,c,l){let u=a(e,t,o,s,c,l);o.transmission>0?r.unshift(u):o.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ox),r.length>1&&r.sort(t||sx),i.length>1&&i.sort(t||sx)}}}function lx(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new cx,e.set(t,[i])):n>=r.length?(i=new cx,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ux(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new Z,color:new gy};break;case`SpotLight`:n={position:new Z,direction:new Z,color:new gy,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new Z,color:new gy,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new Z,skyColor:new gy,groundColor:new gy};break;case`RectAreaLight`:n={color:new gy,position:new Z,halfWidth:new Z,halfHeight:new Z}}return e[t.id]=n,n}}}var dx=0;function fx(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function px(e,t){let n=new ux,r=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X};break;case`PointLight`:n={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new X,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)i.probe.push(new Z);let a=new Z,o=new tv,s=new tv;return{setup:function(a,o){let s=0,c=0,l=0;for(let e=0;e<9;e++)i.probe[e].set(0,0,0);let u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;a.sort(fx);let x=o===!0?Math.PI:1;for(let e=0,t=a.length;e<t;e++){let t=a[e],o=t.color,S=t.intensity,C=t.distance,w=t.shadow&&t.shadow.map?t.shadow.map.texture:null;if(t.isAmbientLight)s+=o.r*S*x,c+=o.g*S*x,l+=o.b*S*x;else if(t.isLightProbe){for(let e=0;e<9;e++)i.probe[e].addScaledVector(t.sh.coefficients[e],S);b++}else if(t.isDirectionalLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,i.directionalShadow[u]=n,i.directionalShadowMap[u]=w,i.directionalShadowMatrix[u]=t.shadow.matrix,h++}i.directional[u]=e,u++}else if(t.isSpotLight){let e=n.get(t);e.position.setFromMatrixPosition(t.matrixWorld),e.color.copy(o).multiplyScalar(S*x),e.distance=C,e.coneCos=Math.cos(t.angle),e.penumbraCos=Math.cos(t.angle*(1-t.penumbra)),e.decay=t.decay,i.spot[f]=e;let a=t.shadow;if(t.map&&(i.spotLightMap[v]=t.map,v++,a.updateMatrices(t),t.castShadow&&y++),i.spotLightMatrix[f]=a.matrix,t.castShadow){let e=r.get(t);e.shadowBias=a.bias,e.shadowNormalBias=a.normalBias,e.shadowRadius=a.radius,e.shadowMapSize=a.mapSize,i.spotShadow[f]=e,i.spotShadowMap[f]=w,_++}f++}else if(t.isRectAreaLight){let e=n.get(t);e.color.copy(o).multiplyScalar(S),e.halfWidth.set(t.width*.5,0,0),e.halfHeight.set(0,t.height*.5,0),i.rectArea[p]=e,p++}else if(t.isPointLight){let e=n.get(t);if(e.color.copy(t.color).multiplyScalar(t.intensity*x),e.distance=t.distance,e.decay=t.decay,t.castShadow){let e=t.shadow,n=r.get(t);n.shadowBias=e.bias,n.shadowNormalBias=e.normalBias,n.shadowRadius=e.radius,n.shadowMapSize=e.mapSize,n.shadowCameraNear=e.camera.near,n.shadowCameraFar=e.camera.far,i.pointShadow[d]=n,i.pointShadowMap[d]=w,i.pointShadowMatrix[d]=t.shadow.matrix,g++}i.point[d]=e,d++}else if(t.isHemisphereLight){let e=n.get(t);e.skyColor.copy(t.color).multiplyScalar(S*x),e.groundColor.copy(t.groundColor).multiplyScalar(S*x),i.hemi[m]=e,m++}}p>0&&(t.isWebGL2?e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=$.LTC_FLOAT_1,i.rectAreaLTC2=$.LTC_FLOAT_2):(i.rectAreaLTC1=$.LTC_HALF_1,i.rectAreaLTC2=$.LTC_HALF_2):e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=$.LTC_FLOAT_1,i.rectAreaLTC2=$.LTC_FLOAT_2):e.has(`OES_texture_half_float_linear`)===!0?(i.rectAreaLTC1=$.LTC_HALF_1,i.rectAreaLTC2=$.LTC_HALF_2):console.error(`THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.`)),i.ambient[0]=s,i.ambient[1]=c,i.ambient[2]=l;let S=i.hash;(S.directionalLength!==u||S.pointLength!==d||S.spotLength!==f||S.rectAreaLength!==p||S.hemiLength!==m||S.numDirectionalShadows!==h||S.numPointShadows!==g||S.numSpotShadows!==_||S.numSpotMaps!==v||S.numLightProbes!==b)&&(i.directional.length=u,i.spot.length=f,i.rectArea.length=p,i.point.length=d,i.hemi.length=m,i.directionalShadow.length=h,i.directionalShadowMap.length=h,i.pointShadow.length=g,i.pointShadowMap.length=g,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=h,i.pointShadowMatrix.length=g,i.spotLightMatrix.length=_+v-y,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=y,i.numLightProbes=b,S.directionalLength=u,S.pointLength=d,S.spotLength=f,S.rectAreaLength=p,S.hemiLength=m,S.numDirectionalShadows=h,S.numPointShadows=g,S.numSpotShadows=_,S.numSpotMaps=v,S.numLightProbes=b,i.version=dx++)},setupView:function(e,t){let n=0,r=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=i.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=i.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),a.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=i.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s.identity(),o.copy(f.matrixWorld),o.premultiply(d),s.extractRotation(o),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),l++}else if(f.isPointLight){let e=i.point[r];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),r++}else if(f.isHemisphereLight){let e=i.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}},state:i}}function mx(e,t){let n=new px(e,t),r=[],i=[];return{init:function(){r.length=0,i.length=0},state:{lightsArray:r,shadowsArray:i,lights:n},setupLights:function(e){n.setup(r,e)},setupLightsView:function(e){n.setupView(r,e)},pushLight:function(e){r.push(e)},pushShadow:function(e){i.push(e)}}}function hx(e,t){let n=new WeakMap;return{get:function(r,i=0){let a=n.get(r),o;return a===void 0?(o=new mx(e,t),n.set(r,[o])):i>=a.length?(o=new mx(e,t),a.push(o)):o=a[i],o},dispose:function(){n=new WeakMap}}}var gx=class extends yy{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Eg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},_x=class extends yy{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function bx(e,t,n){let r=new x4,i=new X,a=new X,o=new b1,s=new gx({depthPacking:e_}),c=new _x,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new s4({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new X},radius:{value:4}},vertexShader:vx,fragmentShader:yx}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new s2;m.setAttribute(`position`,new Cy(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new T2(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==3&&this.type===3,m=_===3&&this.type!==3;for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){console.warn(`THREE.WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();if(i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y)),d.map===null||p===!0||m===!0){let e=this.type===3?{}:{minFilter:ig,magFilter:ig};d.map!==null&&d.map.dispose(),d.map=new S1(i.x,i.y,e),d.map.texture.name=l.name+`.shadowMap`,d.camera.updateProjectionMatrix()}e.setRenderTarget(d.map),e.clear();let g=d.getViewportCount();for(let e=0;e<g;e++){let t=d.getViewport(e);o.set(a.x*t.x,a.y*t.y,a.x*t.z,a.y*t.w),f.viewport(o),d.updateMatrices(l,e),r=d.getFrustum(),b(n,s,d.camera,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new S1(i.x,i.y)),f.uniforms.shadow_pass.value=n.map.texture,f.uniforms.resolution.value=n.mapSize,f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=y(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)b(c[e],i,a,o,s)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function xx(e,t,n){let r=n.isWebGL2,i=new function(){let t=!1,n=new b1,r=null,i=new b1(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},a=new function(){let t=!1,n=null,r=null,i=null;return{setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(r){n!==r&&!t&&(e.depthMask(r),n=r)},setFunc:function(t){if(r!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}r=t}},setLocked:function(e){t=e},setClear:function(t){i!==t&&(e.clearDepth(t),i=t)},reset:function(){t=!1,n=null,r=null,i=null}}},o=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},s=new WeakMap,c=new WeakMap,l={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new gy(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,A=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),j=!1,M=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),j=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(N)[1]),j=M>=1);let P=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new b1().fromArray(te),ie=new b1().fromArray(ne);function ae(t,n,i,a){let o=new Uint8Array(4),s=e.createTexture();e.bindTexture(t,s),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let s=0;s<i;s++)r&&(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)?e.texImage3D(n,0,e.RGBA,1,1,a,0,e.RGBA,e.UNSIGNED_BYTE,o):e.texImage2D(n+s,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,o);return s}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),r&&(oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1)),i.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(e.DEPTH_TEST),a.setFunc(3),F(!1),fe(1),se(e.CULL_FACE),de(0);function se(t){l[t]!==!0&&(e.enable(t),l[t]=!0)}function ce(t){l[t]!==!1&&(e.disable(t),l[t]=!1)}let le={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};if(r)le[103]=e.MIN,le[104]=e.MAX;else{let e=t.get(`EXT_blend_minmax`);e!==null&&(le[103]=e.MIN_EXT,le[104]=e.MAX_EXT)}let ue={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)m===!0&&(ce(e.BLEND),m=!1);else if(m===!1&&(se(e.BLEND),m=!0),t!==5){if(t!==h||u!==w){if((g!==100||y!==100)&&(e.blendEquation(e.FUNC_ADD),g=100,y=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.ZERO,e.SRC_COLOR,e.ZERO,e.SRC_ALPHA);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.SRC_ALPHA,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFunc(e.ZERO,e.SRC_COLOR);break;default:console.error(`THREE.WebGLState: Invalid blending: `,t)}_=null,v=null,b=null,x=null,S.set(0,0,0),C=0,h=t,w=u}}else a||=n,o||=r,s||=i,(n!==g||a!==y)&&(e.blendEquationSeparate(le[n],le[a]),g=n,y=a),(r!==_||i!==v||o!==b||s!==x)&&(e.blendFuncSeparate(ue[r],ue[i],ue[o],ue[s]),_=r,v=i,b=o,x=s),(c.equals(S)===!1||l!==C)&&(e.blendColor(c.r,c.g,c.b,l),S.copy(c),C=l),h=t,w=!1}function F(t){T!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),T=t)}function fe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==E&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),E=t}function I(t,n,r){t?(se(e.POLYGON_OFFSET_FILL),(O!==n||k!==r)&&(e.polygonOffset(n,r),O=n,k=r)):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:i,depth:a,stencil:o},enable:se,disable:ce,bindFramebuffer:function(t,n){return u[t]!==n&&(e.bindFramebuffer(t,n),u[t]=n,r&&(t===e.DRAW_FRAMEBUFFER&&(u[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(u[e.DRAW_FRAMEBUFFER]=n)),!0)},drawBuffers:function(r,i){let a=f,o=!1;if(r){if((a=d.get(i))===void 0&&(a=[],d.set(i,a)),r.isWebGLMultipleRenderTargets){let t=r.texture;if(a.length!==t.length||a[0]!==e.COLOR_ATTACHMENT0){for(let n=0,r=t.length;n<r;n++)a[n]=e.COLOR_ATTACHMENT0+n;a.length=t.length,o=!0}}else a[0]!==e.COLOR_ATTACHMENT0&&(a[0]=e.COLOR_ATTACHMENT0,o=!0)}else a[0]!==e.BACK&&(a[0]=e.BACK,o=!0);o&&(n.isWebGL2?e.drawBuffers(a):t.get(`WEBGL_draw_buffers`).drawBuffersWEBGL(a))},useProgram:function(t){return p!==t&&(e.useProgram(t),p=t,!0)},setBlending:de,setMaterial:function(t,n){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let r=t.side===1;n&&(r=!r),F(r),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),a.setFunc(t.depthFunc),a.setTest(t.depthTest),a.setMask(t.depthWrite),i.setMask(t.colorWrite);let s=t.stencilWrite;o.setTest(s),s&&(o.setMask(t.stencilWriteMask),o.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),o.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),I(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:F,setCullFace:fe,setLineWidth:function(t){t!==D&&(j&&e.lineWidth(t),D=t)},setPolygonOffset:I,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+A-1),P!==t&&(e.activeTexture(t),P=t)},bindTexture:function(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+A-1:P);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},updateUBOMapping:function(t,n){let r=c.get(n);r===void 0&&(r=new WeakMap,c.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=c.get(n).get(t);s.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),s.set(n,r))},texStorage2D:function(){try{e.texStorage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D.apply(e,arguments)}catch(e){console.error(`THREE.WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),r===!0&&(e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null)),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),l={},P=null,ee={},u={},d=new WeakMap,f=[],p=null,m=!1,h=null,g=null,_=null,v=null,y=null,b=null,x=null,S=new gy(0,0,0),C=0,w=!1,T=null,E=null,D=null,O=null,k=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),i.reset(),a.reset(),o.reset()}}}function Sx(e,t,n,r,i,a,o){let s=i.isWebGL2,c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,d,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function m(e,t){return p?new OffscreenCanvas(e,t):r1(`canvas`)}function h(e,t,n,r){let i=1;if((e.width>r||e.height>r)&&(i=r/Math.max(e.width,e.height)),i<1||t===!0){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let r=t?C_:Math.floor,a=r(i*e.width),o=r(i*e.height);d===void 0&&(d=m(a,o));let s=n?m(a,o):d;return s.width=a,s.height=o,s.getContext(`2d`).drawImage(e,0,0,a,o),console.warn(`THREE.WebGLRenderer: Texture has been resized from (`+e.width+`x`+e.height+`) to (`+a+`x`+o+`).`),s}return`data`in e&&console.warn(`THREE.WebGLRenderer: Image in DataTexture is too big (`+e.width+`x`+e.height+`).`),e}return e}function g(e){return S_(e.width)&&S_(e.height)}function _(e,t){return e.generateMipmaps&&t&&e.minFilter!==1003&&e.minFilter!==1006}function v(t){e.generateMipmap(t)}function y(n,r,i,a,o=!1){if(s===!1)return r;if(n!==null){if(e[n]!==void 0)return e[n];console.warn(`THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c=r;if(r===e.RED&&(i===e.FLOAT&&(c=e.R32F),i===e.HALF_FLOAT&&(c=e.R16F),i===e.UNSIGNED_BYTE&&(c=e.R8)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(c=e.R8UI),i===e.UNSIGNED_SHORT&&(c=e.R16UI),i===e.UNSIGNED_INT&&(c=e.R32UI),i===e.BYTE&&(c=e.R8I),i===e.SHORT&&(c=e.R16I),i===e.INT&&(c=e.R32I)),r===e.RG&&(i===e.FLOAT&&(c=e.RG32F),i===e.HALF_FLOAT&&(c=e.RG16F),i===e.UNSIGNED_BYTE&&(c=e.RG8)),r===e.RGBA){let t=o?a_:u1.getTransfer(a);i===e.FLOAT&&(c=e.RGBA32F),i===e.HALF_FLOAT&&(c=e.RGBA16F),i===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),c}function b(e,t,n){return _(e,n)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function x(t){return t===1003||t===1004||t===1005?e.NEAREST:e.LINEAR}function S(e){let t=e.target;t.removeEventListener(`dispose`,S),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=f.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&w(e),Object.keys(i).length===0&&f.delete(n)}r.remove(e)}(t),t.isVideoTexture&&u.delete(t)}function C(t){let n=t.target;n.removeEventListener(`dispose`,C),function(t){let n=t.texture,i=r.get(t),a=r.get(n);if(a.__webglTexture!==void 0&&(e.deleteTexture(a.__webglTexture),o.memory.textures--),t.depthTexture&&t.depthTexture.dispose(),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(i.__webglFramebuffer[t]))for(let n=0;n<i.__webglFramebuffer[t].length;n++)e.deleteFramebuffer(i.__webglFramebuffer[t][n]);else e.deleteFramebuffer(i.__webglFramebuffer[t]);i.__webglDepthbuffer&&e.deleteRenderbuffer(i.__webglDepthbuffer[t])}else{if(Array.isArray(i.__webglFramebuffer))for(let t=0;t<i.__webglFramebuffer.length;t++)e.deleteFramebuffer(i.__webglFramebuffer[t]);else e.deleteFramebuffer(i.__webglFramebuffer);if(i.__webglDepthbuffer&&e.deleteRenderbuffer(i.__webglDepthbuffer),i.__webglMultisampledFramebuffer&&e.deleteFramebuffer(i.__webglMultisampledFramebuffer),i.__webglColorRenderbuffer)for(let t=0;t<i.__webglColorRenderbuffer.length;t++)i.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(i.__webglColorRenderbuffer[t]);i.__webglDepthRenderbuffer&&e.deleteRenderbuffer(i.__webglDepthRenderbuffer)}if(t.isWebGLMultipleRenderTargets)for(let t=0,i=n.length;t<i;t++){let i=r.get(n[t]);i.__webglTexture&&(e.deleteTexture(i.__webglTexture),o.memory.textures--),r.remove(n[t])}r.remove(n),r.remove(t)}(n)}function w(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=f.get(i);delete a[n.__cacheKey],o.memory.textures--}let T=0;function E(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)console.warn(`THREE.WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)console.warn(`THREE.WebGLRenderer: Texture marked for update but image is incomplete`);else{M(a,t,i);return}}n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let D={[tg]:e.REPEAT,[ng]:e.CLAMP_TO_EDGE,[rg]:e.MIRRORED_REPEAT},O={[ig]:e.NEAREST,[ag]:e.NEAREST_MIPMAP_NEAREST,[og]:e.NEAREST_MIPMAP_LINEAR,[sg]:e.LINEAR,[cg]:e.LINEAR_MIPMAP_NEAREST,[lg]:e.LINEAR_MIPMAP_LINEAR},k={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function A(n,a,o){if(o?(e.texParameteri(n,e.TEXTURE_WRAP_S,D[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,D[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,D[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,O[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,O[a.minFilter])):(e.texParameteri(n,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(n,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,e.CLAMP_TO_EDGE),(a.wrapS!==1001||a.wrapT!==1001)&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping.`),e.texParameteri(n,e.TEXTURE_MAG_FILTER,x(a.magFilter)),e.texParameteri(n,e.TEXTURE_MIN_FILTER,x(a.minFilter)),a.minFilter!==1003&&a.minFilter!==1006&&console.warn(`THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.`)),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,k[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){let o=t.get(`EXT_texture_filter_anisotropic`);if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1||s===!1&&a.type===1016&&t.has(`OES_texture_half_float_linear`)===!1)return;(a.anisotropy>1||r.get(a).__currentAnisotropy)&&(e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy)}}function j(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,S));let i=n.source,a=f.get(i);a===void 0&&(a={},f.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&w(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function M(t,o,c){let l=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(l=e.TEXTURE_3D);let u=j(t,o),d=o.source;n.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let f=r.get(d);if(d.version!==f.__version||u===!0){n.activeTexture(e.TEXTURE0+c);let t=u1.getPrimaries(u1.workingColorSpace),r=o.colorSpace===``?null:u1.getPrimaries(o.colorSpace),p=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,p);let m=function(e){return s?!1:e.wrapS!==1001||e.wrapT!==1001||e.minFilter!==1003&&e.minFilter!==1006}(o)&&g(o.image)===!1,x=h(o.image,m,!1,i.maxTextureSize);x=re(o,x);let S=g(x)||s,C=a.convert(o.format,o.colorSpace),w=a.convert(o.type),T=y(o.internalFormat,C,w,o.colorSpace,o.isVideoTexture);A(l,o,S);let E,D=o.mipmaps,O=s&&o.isVideoTexture!==!0&&T!==36196,k=f.__version===void 0||u===!0,j=b(o,x,S);if(o.isDepthTexture)T=e.DEPTH_COMPONENT,s?T=o.type===1015?e.DEPTH_COMPONENT32F:o.type===1014?e.DEPTH_COMPONENT24:o.type===1020?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT16:o.type===1015&&console.error(`WebGLRenderer: Floating point depth texture requires WebGL2.`),o.format===1026&&T===e.DEPTH_COMPONENT&&o.type!==1012&&o.type!==1014&&(console.warn(`THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture.`),o.type=dg,w=a.convert(o.type)),o.format===1027&&T===e.DEPTH_COMPONENT&&(T=e.DEPTH_STENCIL,o.type!==1020&&(console.warn(`THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture.`),o.type=mg,w=a.convert(o.type))),k&&(O?n.texStorage2D(e.TEXTURE_2D,1,T,x.width,x.height):n.texImage2D(e.TEXTURE_2D,0,T,x.width,x.height,0,C,w,null));else if(o.isDataTexture){if(D.length>0&&S){O&&k&&n.texStorage2D(e.TEXTURE_2D,j,T,D[0].width,D[0].height);for(let t=0,r=D.length;t<r;t++)E=D[t],O?n.texSubImage2D(e.TEXTURE_2D,t,0,0,E.width,E.height,C,w,E.data):n.texImage2D(e.TEXTURE_2D,t,T,E.width,E.height,0,C,w,E.data);o.generateMipmaps=!1}else O?(k&&n.texStorage2D(e.TEXTURE_2D,j,T,x.width,x.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,x.width,x.height,C,w,x.data)):n.texImage2D(e.TEXTURE_2D,0,T,x.width,x.height,0,C,w,x.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){O&&k&&n.texStorage3D(e.TEXTURE_2D_ARRAY,j,T,D[0].width,D[0].height,x.depth);for(let t=0,r=D.length;t<r;t++)E=D[t],o.format===1023?O?n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,E.width,E.height,x.depth,C,w,E.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,T,E.width,E.height,x.depth,0,C,w,E.data):C===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):O?n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,E.width,E.height,x.depth,C,E.data,0,0):n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,T,E.width,E.height,x.depth,0,E.data,0,0)}else{O&&k&&n.texStorage2D(e.TEXTURE_2D,j,T,D[0].width,D[0].height);for(let t=0,r=D.length;t<r;t++)E=D[t],o.format===1023?O?n.texSubImage2D(e.TEXTURE_2D,t,0,0,E.width,E.height,C,w,E.data):n.texImage2D(e.TEXTURE_2D,t,T,E.width,E.height,0,C,w,E.data):C===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):O?n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,E.width,E.height,C,E.data):n.compressedTexImage2D(e.TEXTURE_2D,t,T,E.width,E.height,0,E.data)}}else if(o.isDataArrayTexture)O?(k&&n.texStorage3D(e.TEXTURE_2D_ARRAY,j,T,x.width,x.height,x.depth),n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,x.width,x.height,x.depth,C,w,x.data)):n.texImage3D(e.TEXTURE_2D_ARRAY,0,T,x.width,x.height,x.depth,0,C,w,x.data);else if(o.isData3DTexture)O?(k&&n.texStorage3D(e.TEXTURE_3D,j,T,x.width,x.height,x.depth),n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,x.width,x.height,x.depth,C,w,x.data)):n.texImage3D(e.TEXTURE_3D,0,T,x.width,x.height,x.depth,0,C,w,x.data);else if(o.isFramebufferTexture){if(k){if(O)n.texStorage2D(e.TEXTURE_2D,j,T,x.width,x.height);else{let t=x.width,r=x.height;for(let i=0;i<j;i++)n.texImage2D(e.TEXTURE_2D,i,T,t,r,0,C,w,null),t>>=1,r>>=1}}}else if(D.length>0&&S){O&&k&&n.texStorage2D(e.TEXTURE_2D,j,T,D[0].width,D[0].height);for(let t=0,r=D.length;t<r;t++)E=D[t],O?n.texSubImage2D(e.TEXTURE_2D,t,0,0,C,w,E):n.texImage2D(e.TEXTURE_2D,t,T,C,w,E);o.generateMipmaps=!1}else O?(k&&n.texStorage2D(e.TEXTURE_2D,j,T,x.width,x.height),n.texSubImage2D(e.TEXTURE_2D,0,0,0,C,w,x)):n.texImage2D(e.TEXTURE_2D,0,T,C,w,x);_(o,S)&&v(l),f.__version=d.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function N(t,i,o,s,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=y(o.internalFormat,d,f,o.colorSpace);if(!r.get(i).__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ne(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,r.get(o).__webglTexture,0,te(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,r.get(o).__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function P(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer&&!n.stencilBuffer){let i=s===!0?e.DEPTH_COMPONENT24:e.DEPTH_COMPONENT16;if(r||ne(n)){let t=n.depthTexture;t&&t.isDepthTexture&&(t.type===1015?i=e.DEPTH_COMPONENT32F:t.type===1014&&(i=e.DEPTH_COMPONENT24));let r=te(n);ne(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,r,i,n.width,n.height):e.renderbufferStorageMultisample(e.RENDERBUFFER,r,i,n.width,n.height)}else e.renderbufferStorage(e.RENDERBUFFER,i,n.width,n.height);e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.RENDERBUFFER,t)}else if(n.depthBuffer&&n.stencilBuffer){let i=te(n);r&&ne(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,i,e.DEPTH24_STENCIL8,n.width,n.height):ne(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,i,e.DEPTH24_STENCIL8,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,e.DEPTH_STENCIL,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.RENDERBUFFER,t)}else{let t=n.isWebGLMultipleRenderTargets===!0?n.texture:[n.texture];for(let i=0;i<t.length;i++){let o=t[i],s=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=y(o.internalFormat,s,l,o.colorSpace),d=te(n);r&&ne(n)===!1?e.renderbufferStorageMultisample(e.RENDERBUFFER,d,u,n.width,n.height):ne(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,d,u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ee(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)throw Error(`target.depthTexture not supported in Cube render targets`);{let a=i.__webglFramebuffer;if(t&&t.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(n.bindFramebuffer(e.FRAMEBUFFER,a),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);r.get(t.depthTexture).__webglTexture&&t.depthTexture.image.width===t.width&&t.depthTexture.image.height===t.height||(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),E(t.depthTexture,0);let o=r.get(t.depthTexture).__webglTexture,s=te(t);if(t.depthTexture.format===1026)ne(t)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,o,0);else if(t.depthTexture.format===1027)ne(t)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_STENCIL_ATTACHMENT,e.TEXTURE_2D,o,0);else throw Error(`Unknown depthTexture format`)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]=e.createRenderbuffer(),P(i.__webglDepthbuffer[r],t,!1)}else n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer=e.createRenderbuffer(),P(i.__webglDepthbuffer,t,!1);n.bindFramebuffer(e.FRAMEBUFFER,null)}function te(e){return Math.min(i.maxSamples,e.samples)}function ne(e){let n=r.get(e);return s&&e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function re(e,n){let r=e.colorSpace,i=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||e.format===1035||r!==`srgb-linear`&&r!==``&&(u1.getTransfer(r)===`srgb`?s===!1?t.has(`EXT_sRGB`)===!0&&i===1023?(e.format=d_,e.minFilter=sg,e.generateMipmaps=!1):n=m1.sRGBToLinear(n):(i!==1023||a!==1009)&&console.warn(`THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):console.error(`THREE.WebGLTextures: Unsupported texture color space:`,r)),n}this.allocateTextureUnit=function(){let e=T;return e>=i.maxTextures&&console.warn(`THREE.WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+i.maxTextures),T+=1,e},this.resetTextureUnits=function(){T=0},this.setTexture2D=E,this.setTexture2DArray=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?M(a,t,i):n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i)},this.setTexture3D=function(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?M(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let c=r.get(t);t.version>0&&c.__version!==t.version?function(t,o,c){if(o.image.length!==6)return;let l=j(t,o),u=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=r.get(u);if(u.version!==d.__version||l===!0){n.activeTexture(e.TEXTURE0+c);let t=u1.getPrimaries(u1.workingColorSpace),r=o.colorSpace===``?null:u1.getPrimaries(o.colorSpace),f=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),e.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=o.isCompressedTexture||o.image[0].isCompressedTexture,m=o.image[0]&&o.image[0].isDataTexture,x=[];for(let e=0;e<6;e++)!p&&!m?x[e]=h(o.image[e],!1,!0,i.maxCubemapSize):x[e]=m?o.image[e].image:o.image[e],x[e]=re(o,x[e]);let S=x[0],C=g(S)||s,w=a.convert(o.format,o.colorSpace),T=a.convert(o.type),E=y(o.internalFormat,w,T,o.colorSpace),D=s&&o.isVideoTexture!==!0,O=d.__version===void 0||l===!0,k=b(o,S,C),j;if(A(e.TEXTURE_CUBE_MAP,o,C),p){D&&O&&n.texStorage2D(e.TEXTURE_CUBE_MAP,k,E,S.width,S.height);for(let t=0;t<6;t++){j=x[t].mipmaps;for(let r=0;r<j.length;r++){let i=j[r];o.format===1023?D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,w,T,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,E,i.width,i.height,0,w,T,i.data):w===null?console.warn(`THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):D?n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,w,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,E,i.width,i.height,0,i.data)}}}else{j=o.mipmaps,D&&O&&(j.length>0&&k++,n.texStorage2D(e.TEXTURE_CUBE_MAP,k,E,x[0].width,x[0].height));for(let t=0;t<6;t++)if(m){D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,x[t].width,x[t].height,w,T,x[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,E,x[t].width,x[t].height,0,w,T,x[t].data);for(let r=0;r<j.length;r++){let i=j[r].image[t].image;D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,w,T,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,E,i.width,i.height,0,w,T,i.data)}}else{D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,w,T,x[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,E,w,T,x[t]);for(let r=0;r<j.length;r++){let i=j[r];D?n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,w,T,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,E,w,T,i.image[t])}}}_(o,C)&&v(e.TEXTURE_CUBE_MAP),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(c,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&N(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ee(t)},this.setupRenderTarget=function(t){let c=t.texture,l=r.get(t),u=r.get(c);t.addEventListener(`dispose`,C),t.isWebGLMultipleRenderTargets!==!0&&(u.__webglTexture===void 0&&(u.__webglTexture=e.createTexture()),u.__version=c.version,o.memory.textures++);let d=t.isWebGLCubeRenderTarget===!0,f=t.isWebGLMultipleRenderTargets===!0,p=g(t)||s;if(d){l.__webglFramebuffer=[];for(let t=0;t<6;t++)if(s&&c.mipmaps&&c.mipmaps.length>0){l.__webglFramebuffer[t]=[];for(let n=0;n<c.mipmaps.length;n++)l.__webglFramebuffer[t][n]=e.createFramebuffer()}else l.__webglFramebuffer[t]=e.createFramebuffer()}else{if(s&&c.mipmaps&&c.mipmaps.length>0){l.__webglFramebuffer=[];for(let t=0;t<c.mipmaps.length;t++)l.__webglFramebuffer[t]=e.createFramebuffer()}else l.__webglFramebuffer=e.createFramebuffer();if(f){if(i.drawBuffers){let n=t.texture;for(let t=0,i=n.length;t<i;t++){let i=r.get(n[t]);i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture(),o.memory.textures++)}}else console.warn(`THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.`)}if(s&&t.samples>0&&ne(t)===!1){let r=f?c:[c];l.__webglMultisampledFramebuffer=e.createFramebuffer(),l.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer);for(let n=0;n<r.length;n++){let i=r[n];l.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let o=a.convert(i.format,i.colorSpace),s=a.convert(i.type),c=y(i.internalFormat,o,s,i.colorSpace,t.isXRRenderTarget===!0),u=te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,l.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(l.__webglDepthRenderbuffer=e.createRenderbuffer(),P(l.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(d){n.bindTexture(e.TEXTURE_CUBE_MAP,u.__webglTexture),A(e.TEXTURE_CUBE_MAP,c,p);for(let n=0;n<6;n++)if(s&&c.mipmaps&&c.mipmaps.length>0)for(let r=0;r<c.mipmaps.length;r++)N(l.__webglFramebuffer[n][r],t,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else N(l.__webglFramebuffer[n],t,c,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);_(c,p)&&v(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(f){let i=t.texture;for(let a=0,o=i.length;a<o;a++){let o=i[a],s=r.get(o);n.bindTexture(e.TEXTURE_2D,s.__webglTexture),A(e.TEXTURE_2D,o,p),N(l.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+a,e.TEXTURE_2D,0),_(o,p)&&v(e.TEXTURE_2D)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s?r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY:console.error(`THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.`)),n.bindTexture(r,u.__webglTexture),A(r,c,p),s&&c.mipmaps&&c.mipmaps.length>0)for(let n=0;n<c.mipmaps.length;n++)N(l.__webglFramebuffer[n],t,c,e.COLOR_ATTACHMENT0,r,n);else N(l.__webglFramebuffer,t,c,e.COLOR_ATTACHMENT0,r,0);_(c,p)&&v(r),n.unbindTexture()}t.depthBuffer&&ee(t)},this.updateRenderTargetMipmap=function(t){let i=g(t)||s,a=t.isWebGLMultipleRenderTargets===!0?t.texture:[t.texture];for(let o=0,s=a.length;o<s;o++){let s=a[o];if(_(s,i)){let i=t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:e.TEXTURE_2D,a=r.get(s).__webglTexture;n.bindTexture(i,a),v(i),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(s&&t.samples>0&&ne(t)===!1){let i=t.isWebGLMultipleRenderTargets?t.texture:[t.texture],a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=[],u=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,d=r.get(t),f=t.isWebGLMultipleRenderTargets===!0;if(f)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,d.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,d.__webglMultisampledFramebuffer),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,d.__webglFramebuffer);for(let n=0;n<i.length;n++){c.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&c.push(u);let p=d.__ignoreDepthValues!==void 0&&d.__ignoreDepthValues;if(p===!1&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),f&&e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,d.__webglColorRenderbuffer[n]),p===!0&&(e.invalidateFramebuffer(e.READ_FRAMEBUFFER,[u]),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[u])),f){let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l&&e.invalidateFramebuffer(e.READ_FRAMEBUFFER,c)}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),f)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,d.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,d.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,d.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,d.__webglMultisampledFramebuffer)}},this.setupDepthRenderbuffer=ee,this.setupFrameBufferTexture=N,this.useMultisampledRTT=ne}function Cx(e,t,n){let r=n.isWebGL2;return{convert:function(n,i=``){let a,o=u1.getTransfer(i);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return r?e.HALF_FLOAT:(a=t.get(`OES_texture_half_float`))===null?null:a.HALF_FLOAT_OES;if(n===1021)return e.ALPHA;if(n===1023)return e.RGBA;if(n===1024)return e.LUMINANCE;if(n===1025)return e.LUMINANCE_ALPHA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1035)return(a=t.get(`EXT_sRGB`))===null?null:a.SRGB_ALPHA_EXT;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(o===`srgb`){if((a=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((a=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((a=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196)return(a=t.get(`WEBGL_compressed_texture_etc1`))===null?null:a.COMPRESSED_RGB_ETC1_WEBGL;if(n===37492||n===37496){if((a=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((a=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((a=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((a=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36492)return a.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?r?e.UNSIGNED_INT_24_8:(a=t.get(`WEBGL_depth_texture`))===null?null:a.UNSIGNED_INT_24_8_WEBGL:e[n]===void 0?null:e[n]}}}var wx=class extends l4{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Tx=class extends Ev{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Ex={type:`move`},e5=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tx,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tx,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tx,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Z),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1);o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ex)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tx;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},t5=class extends p_{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=t.getContextAttributes(),h=null,g=null,_=[],v=[],y=new X,b=null,x=new l4;x.layers.enable(1),x.viewport=new b1;let S=new l4;S.layers.enable(2),S.viewport=new b1;let C=[x,S],w=new wx;w.layers.enable(1),w.layers.enable(2);let T=null,E=null;function D(e){let t=v.indexOf(e.inputSource);if(t===-1)return;let n=_[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function O(){r.removeEventListener(`select`,D),r.removeEventListener(`selectstart`,D),r.removeEventListener(`selectend`,D),r.removeEventListener(`squeeze`,D),r.removeEventListener(`squeezestart`,D),r.removeEventListener(`squeezeend`,D),r.removeEventListener(`end`,O),r.removeEventListener(`inputsourceschange`,k);for(let e=0;e<_.length;e++){let t=v[e];t!==null&&(v[e]=null,_[e].disconnect(t))}T=null,E=null,e.setRenderTarget(h),f=null,d=null,u=null,r=null,g=null,P.stop(),n.isPresenting=!1,e.setPixelRatio(b),e.setSize(y.width,y.height,!1),n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=_[e];return t===void 0&&(t=new e5,_[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=_[e];return t===void 0&&(t=new e5,_[e]=t),t.getGripSpace()},this.getHand=function(e){let t=_[e];return t===void 0&&(t=new e5,_[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&console.warn(`THREE.WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(h=e.getRenderTarget(),r.addEventListener(`select`,D),r.addEventListener(`selectstart`,D),r.addEventListener(`selectend`,D),r.addEventListener(`squeeze`,D),r.addEventListener(`squeezestart`,D),r.addEventListener(`squeezeend`,D),r.addEventListener(`end`,O),r.addEventListener(`inputsourceschange`,k),m.xrCompatible!==!0&&await t.makeXRCompatible(),b=e.getPixelRatio(),e.getSize(y),r.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let n={antialias:r.renderState.layers!==void 0||m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),g=new S1(f.framebufferWidth,f.framebufferHeight,{format:hg,type:ug,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let n=null,a=null,o=null;m.depth&&(o=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=m.stencil?_g:gg,a=m.stencil?mg:dg);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=new XRWebGLBinding(r,t),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new S1(d.textureWidth,d.textureHeight,{format:hg,type:ug,depthTexture:new o6(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0});let c=e.properties.get(g);c.__ignoreDepthValues=d.ignoreDepthValues}g.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),P.setContext(r),P.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode};function k(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=v.indexOf(n);r>=0&&(v[r]=null,_[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=v.indexOf(n);if(r===-1){for(let e=0;e<_.length;e++)if(e>=v.length){v.push(n),r=e;break}else if(v[e]===null){v[e]=n,r=e;break}if(r===-1)break}let i=_[r];i&&i.connect(n)}}let A=new Z,j=new Z;function M(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;w.near=S.near=x.near=e.near,w.far=S.far=x.far=e.far,(T!==w.near||E!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),T=w.near,E=w.far);let t=e.parent,n=w.cameras;M(w,t);for(let e=0;e<n.length;e++)M(n[e],t);n.length===2?function(e,t,n){A.setFromMatrixPosition(t.matrixWorld),j.setFromMatrixPosition(n.matrixWorld);let r=A.distanceTo(j),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert();let g=o+m,_=s+m,v=f-h,y=p+(r-h),b=c*s/_*g,x=l*s/_*g;e.projectionMatrix.makePerspective(v,y,b,x,g,_),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}(w,x,S):w.projectionMatrix.copy(x.projectionMatrix),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=__*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,w,t)},this.getCamera=function(){return w},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)};let N=null,P=new S4;P.setAnimationLoop(function(t,r){if(l=r.getViewerPose(c||a),p=r,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(g,f.framebuffer),e.setRenderTarget(g));let n=!1;t.length!==w.cameras.length&&(w.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(f!==null)a=f.getViewport(i);else{let t=u.getViewSubImage(d,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(g,t.colorTexture,d.ignoreDepthValues?void 0:t.depthStencilTexture),e.setRenderTarget(g))}let o=C[r];o===void 0&&(o=new l4,o.layers.enable(r),o.viewport=new b1,C[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(w.matrix.copy(o.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),n===!0&&w.cameras.push(o)}}for(let e=0;e<_.length;e++){let t=v[e],n=_[e];t!==null&&n!==void 0&&n.update(t,r,c||a)}N&&N(t,r),r.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:r}),p=null}),this.setAnimationLoop=function(e){N=e},this.dispose=function(){}}};function n5(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(r,i){r.opacity.value=i.opacity,i.color&&r.diffuse.value.copy(i.color),i.emissive&&r.emissive.value.copy(i.emissive).multiplyScalar(i.emissiveIntensity),i.map&&(r.map.value=i.map,n(i.map,r.mapTransform)),i.alphaMap&&(r.alphaMap.value=i.alphaMap,n(i.alphaMap,r.alphaMapTransform)),i.bumpMap&&(r.bumpMap.value=i.bumpMap,n(i.bumpMap,r.bumpMapTransform),r.bumpScale.value=i.bumpScale,i.side===1&&(r.bumpScale.value*=-1)),i.normalMap&&(r.normalMap.value=i.normalMap,n(i.normalMap,r.normalMapTransform),r.normalScale.value.copy(i.normalScale),i.side===1&&r.normalScale.value.negate()),i.displacementMap&&(r.displacementMap.value=i.displacementMap,n(i.displacementMap,r.displacementMapTransform),r.displacementScale.value=i.displacementScale,r.displacementBias.value=i.displacementBias),i.emissiveMap&&(r.emissiveMap.value=i.emissiveMap,n(i.emissiveMap,r.emissiveMapTransform)),i.specularMap&&(r.specularMap.value=i.specularMap,n(i.specularMap,r.specularMapTransform)),i.alphaTest>0&&(r.alphaTest.value=i.alphaTest);let a=t.get(i).envMap;if(a&&(r.envMap.value=a,r.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,r.reflectivity.value=i.reflectivity,r.ior.value=i.ior,r.refractionRatio.value=i.refractionRatio),i.lightMap){r.lightMap.value=i.lightMap;let t=e._useLegacyLights===!0?Math.PI:1;r.lightMapIntensity.value=i.lightMapIntensity*t,n(i.lightMap,r.lightMapTransform)}i.aoMap&&(r.aoMap.value=i.aoMap,r.aoMapIntensity.value=i.aoMapIntensity,n(i.aoMap,r.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,r4(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isMeshBasicMaterial||i.isMeshLambertMaterial?r(e,i):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i)):i.isMeshStandardMaterial?(r(e,i),function(e,r){e.metalness.value=r.metalness,r.metalnessMap&&(e.metalnessMap.value=r.metalnessMap,n(r.metalnessMap,e.metalnessMapTransform)),e.roughness.value=r.roughness,r.roughnessMap&&(e.roughnessMap.value=r.roughnessMap,n(r.roughnessMap,e.roughnessMapTransform)),t.get(r).envMap&&(e.envMapIntensity.value=r.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function r5(e,t,n,r){let i={},a={},o=[],s=n.isWebGL2?e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function l(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?console.warn(`THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.`):console.warn(`THREE.WebGLRenderer: Unsupported uniform value type.`,e),t}function u(t){let n=t.target;n.removeEventListener(`dispose`,u);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,d){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=l(i[e]),a=n%16;a!==0&&16-a<r.boundary&&(n+=16-a),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return console.error(`THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,u));let p=d.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(c(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=l(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var i5=class{constructor(e={}){let{canvas:t=function(){let e=r1(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1}=e;this.isWebGLRenderer=!0;let d;d=n===null?a:n.getContextAttributes().alpha;let f=new Uint32Array(4),p=new Int32Array(4),m=null,h=null,g=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=t_,this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;let v=this,y=!1,b=0,x=0,S=null,C=-1,w=null,T=new b1,E=new b1,D=null,O=new gy(0),k=0,A=t.width,j=t.height,M=1,N=null,P=null,ee=new b1(0,0,A,j),te=new b1(0,0,A,j),ne=!1,re=new x4,ie=!1,ae=!1,oe=null,se=new tv,ce=new X,le=new Z,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function de(){return S===null?M:1}let F=n;function fe(e,n){for(let r=0;r<e.length;r++){let i=e[r],a=t.getContext(i,n);if(a!==null)return a}return null}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r160`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,ct,!1),t.addEventListener(`webglcontextcreationerror`,lt,!1),F===null){let t=[`webgl2`,`webgl`,`experimental-webgl`];if(v.isWebGL1Renderer===!0&&t.shift(),(F=fe(t,e))===null)throw fe(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}typeof WebGLRenderingContext<`u`&&F instanceof WebGLRenderingContext&&console.warn(`THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163.`),F.getShaderPrecisionFormat===void 0&&(F.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(e){throw console.error(`THREE.WebGLRenderer: `+e.message),e}let I,pe,L,me,R,z,he,B,ge,_e,ve,ye,be,xe,Se,Ce,we,Te,Ee,et,tt,nt,rt,it;function at(){I=new T3(F),pe=new r3(F,I,e),I.init(pe),nt=new Cx(F,I,pe),L=new xx(F,I,pe),me=new t6(F),R=new ax,z=new Sx(F,I,L,R,pe,nt,me),he=new a3(v),B=new w3(v),ge=new C4(F,pe),rt=new t3(F,I,ge,pe),_e=new E3(F,ge,me,rt),ve=new a6(F,_e,ge,me),Ee=new i6(F,pe,z),Ce=new i3(R),ye=new ix(v,he,B,I,pe,rt,Ce),be=new n5(v,R),xe=new lx,Se=new hx(I,pe),Te=new e3(v,he,B,L,ve,d,s),we=new bx(v,ve,pe),it=new r5(F,me,pe,L),et=new n3(F,I,me,pe),tt=new e6(F,I,me,pe),me.programs=ye.programs,v.capabilities=pe,v.extensions=I,v.properties=R,v.renderLists=xe,v.shadowMap=we,v.state=L,v.info=me}at();let ot=new t5(v,F);function st(e){e.preventDefault(),console.log(`THREE.WebGLRenderer: Context Lost.`),y=!0}function ct(){console.log(`THREE.WebGLRenderer: Context Restored.`),y=!1;let e=me.autoReset,t=we.enabled,n=we.autoUpdate,r=we.needsUpdate,i=we.type;at(),me.autoReset=e,we.enabled=t,we.autoUpdate=n,we.needsUpdate=r,we.type=i}function lt(e){console.error(`THREE.WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ut(e){let t=e.target;t.removeEventListener(`dispose`,ut),function(e){(function(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){ye.releaseProgram(e)}),e.isShaderMaterial&&ye.releaseShaderCache(e))})(e),R.remove(e)}(t)}function dt(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,bt(e,t,n),e.side=0,e.needsUpdate=!0,bt(e,t,n),e.side=2):bt(e,t,n)}this.xr=ot,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=I.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=I.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return M},this.setPixelRatio=function(e){e!==void 0&&(M=e,this.setSize(A,j,!1))},this.getSize=function(e){return e.set(A,j)},this.setSize=function(e,n,r=!0){ot.isPresenting?console.warn(`THREE.WebGLRenderer: Can't change size while VR device is presenting.`):(A=e,j=n,t.width=Math.floor(e*M),t.height=Math.floor(n*M),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(A*M,j*M).floor()},this.setDrawingBufferSize=function(e,n,r){A=e,j=n,M=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(T)},this.getViewport=function(e){return e.copy(ee)},this.setViewport=function(e,t,n,r){e.isVector4?ee.set(e.x,e.y,e.z,e.w):ee.set(e,t,n,r),L.viewport(T.copy(ee).multiplyScalar(M).floor())},this.getScissor=function(e){return e.copy(te)},this.setScissor=function(e,t,n,r){e.isVector4?te.set(e.x,e.y,e.z,e.w):te.set(e,t,n,r),L.scissor(E.copy(te).multiplyScalar(M).floor())},this.getScissorTest=function(){return ne},this.setScissorTest=function(e){L.setScissorTest(ne=e)},this.setOpaqueSort=function(e){N=e},this.setTransparentSort=function(e){P=e},this.getClearColor=function(e){return e.copy(Te.getClearColor())},this.setClearColor=function(){Te.setClearColor.apply(Te,arguments)},this.getClearAlpha=function(){return Te.getClearAlpha()},this.setClearAlpha=function(){Te.setClearAlpha.apply(Te,arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(S!==null){let t=S.texture.format;e=t===1033||t===1031||t===1029}if(e){let e=S.texture.type,t=e===1009||e===1014||e===1012||e===1020||e===1017||e===1018,n=Te.getClearColor(),r=Te.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(f[0]=i,f[1]=a,f[2]=o,f[3]=r,F.clearBufferuiv(F.COLOR,0,f)):(p[0]=i,p[1]=a,p[2]=o,p[3]=r,F.clearBufferiv(F.COLOR,0,p))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,ct,!1),t.removeEventListener(`webglcontextcreationerror`,lt,!1),xe.dispose(),Se.dispose(),R.dispose(),he.dispose(),B.dispose(),ve.dispose(),rt.dispose(),it.dispose(),ye.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,pt),ot.removeEventListener(`sessionend`,mt),oe&&=(oe.dispose(),null),ht.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ue);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ue),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:n_,c=(r.isMeshStandardMaterial?B:he).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(m=v.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,y=R.get(r),b=h.state.lights;if(ie===!0&&(ae===!0||e!==w)){let t=e===w&&r.id===C;Ce.setState(r,e,t)}let x=!1;r.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version?x=!0:y.outputColorSpace===s?i.isBatchedMesh&&y.batching===!1||!i.isBatchedMesh&&y.batching===!0||i.isInstancedMesh&&y.instancing===!1||!i.isInstancedMesh&&y.instancing===!0||i.isSkinnedMesh&&y.skinning===!1||!i.isSkinnedMesh&&y.skinning===!0||i.isInstancedMesh&&y.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&y.instancingColor===!1&&i.instanceColor!==null?x=!0:y.envMap===c?r.fog===!0&&y.fog!==a||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==Ce.numPlanes||y.numIntersection!==Ce.numIntersection)?x=!0:y.vertexAlphas===l&&y.vertexTangents===u&&y.morphTargets===d&&y.morphNormals===f&&y.morphColors===p&&y.toneMapping===m?pe.isWebGL2===!0&&y.morphTargetsCount!==_&&(x=!0):x=!0:x=!0:x=!0:(x=!0,y.__version=r.version);let T=y.currentProgram;x===!0&&(T=bt(r,t,i));let E=!1,D=!1,O=!1,k=T.getUniforms(),A=y.uniforms;if(L.useProgram(T.program)&&(O=D=E=!0),r.id!==C&&(C=r.id,D=!0),E||w!==e){k.setValue(F,`projectionMatrix`,e.projectionMatrix),k.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(F,le.setFromMatrixPosition(e.matrixWorld)),pe.logarithmicDepthBuffer&&k.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),w!==e&&(w=e,O=D=!0)}if(i.isSkinnedMesh){k.setOptional(F,i,`bindMatrix`),k.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(pe.floatVertexTextures?(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(F,`boneTexture`,e.boneTexture,z)):console.warn(`THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required.`))}i.isBatchedMesh&&(k.setOptional(F,i,`batchingTexture`),k.setValue(F,`batchingTexture`,i._matricesTexture,z));let N=n.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0&&pe.isWebGL2===!0)&&Ee.update(i,n,T),(D||y.receiveShadow!==i.receiveShadow)&&(y.receiveShadow=i.receiveShadow,k.setValue(F,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(A.envMap.value=c,A.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),D&&(k.setValue(F,`toneMappingExposure`,v.toneMappingExposure),y.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,O),a&&r.fog===!0&&be.refreshFogUniforms(A,a),be.refreshMaterialUniforms(A,r,M,j,oe),d8.upload(F,xt(y),A,z)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(d8.upload(F,xt(y),A,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(F,`center`,i.center),k.setValue(F,`modelViewMatrix`,i.modelViewMatrix),k.setValue(F,`normalMatrix`,i.normalMatrix),k.setValue(F,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++)if(pe.isWebGL2){let n=e[t];it.update(n,T),it.bind(n,T)}else console.warn(`THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.`)}return T}(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_e.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rt.setup(i,r,s,n,c);let g,_=et;if(c!==null&&(g=ge.get(c),(_=tt).setIndex(g)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*de()),_.setMode(F.LINES)):_.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*de()),i.isLineSegments?_.setMode(F.LINES):i.isLineLoop?_.setMode(F.LINE_LOOP):_.setMode(F.LINE_STRIP)}else i.isPoints?_.setMode(F.POINTS):i.isSprite&&_.setMode(F.TRIANGLES);if(i.isBatchedMesh)_.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else if(i.isInstancedMesh)_.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);_.renderInstances(f,m,t)}else _.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),h=Se.get(n),h.init(),_.push(h),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(h.pushLight(e),e.castShadow&&h.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(h.pushLight(e),e.castShadow&&h.pushShadow(e))}),h.setupLights(v._useLegacyLights);let r=new Set;return e.traverse(function(e){let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];dt(a,n,e),r.add(a)}else dt(t,n,e),r.add(t)}}),_.pop(),h=null,r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){R.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}I.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ft=null;function pt(){ht.stop()}function mt(){ht.start()}let ht=new S4;function gt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)h.pushLight(e),e.castShadow&&h.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||re.intersectsSprite(e)){r&&le.setFromMatrixPosition(e.matrixWorld).applyMatrix4(se);let t=ve.update(e),i=e.material;i.visible&&m.push(e,t,i,n,le.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||re.intersectsObject(e))){let t=ve.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),le.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),le.copy(e.boundingSphere.center)),le.applyMatrix4(e.matrixWorld).applyMatrix4(se)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&m.push(e,t,s,n,le.z,o)}}else i.visible&&m.push(e,t,i,n,le.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gt(i[e],t,n,r)}function _t(e,t,n,r){let i=e.opaque,a=e.transmissive,o=e.transparent;h.setupLightsView(n),ie===!0&&Ce.setGlobalState(v.clippingPlanes,n),a.length>0&&function(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;let i=pe.isWebGL2;oe===null&&(oe=new S1(1,1,{generateMipmaps:!0,type:I.has(`EXT_color_buffer_half_float`)?pg:ug,minFilter:lg,samples:i?4:0})),v.getDrawingBufferSize(ce),i?oe.setSize(ce.x,ce.y):oe.setSize(C_(ce.x),C_(ce.y));let a=v.getRenderTarget();v.setRenderTarget(oe),v.getClearColor(O),(k=v.getClearAlpha())<1&&v.setClearColor(0xffffff,.5),v.clear();let o=v.toneMapping;v.toneMapping=0,vt(e,n,r),z.updateMultisampleRenderTarget(oe),z.updateRenderTargetMipmap(oe);let s=!1;for(let e=0,i=t.length;e<i;e++){let i=t[e],a=i.object,o=i.geometry,c=i.material,l=i.group;if(c.side===2&&a.layers.test(r.layers)){let e=c.side;c.side=1,c.needsUpdate=!0,yt(a,n,r,o,c,l),c.side=e,c.needsUpdate=!0,s=!0}}s===!0&&(z.updateMultisampleRenderTarget(oe),z.updateRenderTargetMipmap(oe)),v.setRenderTarget(a),v.setClearColor(O,k),v.toneMapping=o}(i,a,t,n),r&&L.viewport(T.copy(r)),i.length>0&&vt(i,t,n),a.length>0&&vt(a,t,n),o.length>0&&vt(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function vt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],o=a.object,s=a.geometry,c=r===null?a.material:r,l=a.group;o.layers.test(n.layers)&&yt(o,t,n,s,c,l)}}function yt(e,t,n,r,i,a){e.onBeforeRender(v,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(v,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,v.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,v.renderBufferDirect(n,t,r,i,e,a),i.side=2):v.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(v,t,n,r,i,a)}function bt(e,t,n){t.isScene!==!0&&(t=ue);let r=R.get(e),i=h.state.lights,a=h.state.shadowsArray,o=i.state.version,s=ye.getParameters(e,i.state,a,t,n),c=ye.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?B:he).get(e.envMap||r.environment),l===void 0&&(e.addEventListener(`dispose`,ut),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return St(e,s),u}else s.uniforms=ye.getUniforms(e),e.onBuild(n,s,v),e.onBeforeCompile(s,v),u=ye.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Ce.uniform),St(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function xt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=d8.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function St(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}ht.setAnimationLoop(function(e){ft&&ft(e)}),typeof self<`u`&&ht.setContext(self),this.setAnimationLoop=function(e){ft=e,ot.setAnimationLoop(e),e===null?ht.stop():ht.start()},ot.addEventListener(`sessionstart`,pt),ot.addEventListener(`sessionend`,mt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){console.error(`THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(y===!0)return;e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(v,e,t,S),h=Se.get(e,_.length),h.init(),_.push(h),se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),re.setFromProjectionMatrix(se),ae=this.localClippingEnabled,ie=Ce.init(this.clippingPlanes,ae),m=xe.get(e,g.length),m.init(),g.push(m),gt(e,t,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(N,P),this.info.render.frame++,ie===!0&&Ce.beginShadows();let n=h.state.shadowsArray;if(we.render(n,e,t),ie===!0&&Ce.endShadows(),this.info.autoReset===!0&&this.info.reset(),Te.render(m,e),h.setupLights(v._useLegacyLights),t.isArrayCamera){let n=t.cameras;for(let t=0,r=n.length;t<r;t++){let r=n[t];_t(m,e,r,r.viewport)}}else _t(m,e,t);S!==null&&(z.updateMultisampleRenderTarget(S),z.updateRenderTargetMipmap(S)),e.isScene===!0&&e.onAfterRender(v,e,t),rt.resetDefaultState(),C=-1,w=null,_.pop(),h=_.length>0?_[_.length-1]:null,g.pop(),m=g.length>0?g[g.length-1]:null},this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return x},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(e,t,n){R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=n;let r=R.get(e);r.__hasExternalTextures=!0,r.__hasExternalTextures&&(r.__autoAllocateDepthBuffer=n===void 0,r.__autoAllocateDepthBuffer||I.has(`WEBGL_multisampled_render_to_texture`)===!0&&(console.warn(`THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided`),r.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){S=e,b=t,x=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=R.get(e);s.__useDefaultFramebuffer===void 0?s.__webglFramebuffer===void 0?z.setupRenderTarget(e):s.__hasExternalTextures&&z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture):(L.bindFramebuffer(F.FRAMEBUFFER,null),r=!1);let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=pe.isWebGL2&&e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,T.copy(e.viewport),E.copy(e.scissor),D=e.scissorTest}else T.copy(ee).multiplyScalar(M).floor(),E.copy(te).multiplyScalar(M).floor(),D=ne;if(L.bindFramebuffer(F.FRAMEBUFFER,i)&&pe.drawBuffers&&r&&L.drawBuffers(e,i),L.viewport(T),L.scissor(E),L.setScissorTest(D),a){let r=R.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=R.get(e.texture),i=t||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,n||0,i)}C=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o){if(!(e&&e.isWebGLRenderTarget)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let s=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(s=s[o]),s){L.bindFramebuffer(F.FRAMEBUFFER,s);try{let o=e.texture,s=o.format,c=o.type;if(s!==1023&&nt.convert(s)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}let l=c===1016&&(I.has(`EXT_color_buffer_half_float`)||pe.isWebGL2&&I.has(`EXT_color_buffer_float`));if(c!==1009&&nt.convert(c)!==F.getParameter(F.IMPLEMENTATION_COLOR_READ_TYPE)&&!(c===1015&&(pe.isWebGL2||I.has(`OES_texture_float`)||I.has(`WEBGL_color_buffer_float`)))&&!l){console.error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,nt.convert(s),nt.convert(c),a)}finally{let e=S===null?null:R.get(S).__webglFramebuffer;L.bindFramebuffer(F.FRAMEBUFFER,e)}}},this.copyFramebufferToTexture=function(e,t,n=0){let r=2**-n,i=Math.floor(t.image.width*r),a=Math.floor(t.image.height*r);z.setTexture2D(t,0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,e.x,e.y,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n,r=0){let i=t.image.width,a=t.image.height,o=nt.convert(n.format),s=nt.convert(n.type);z.setTexture2D(n,0),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,n.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,n.unpackAlignment),t.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,r,e.x,e.y,i,a,o,s,t.image.data):t.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,r,e.x,e.y,t.mipmaps[0].width,t.mipmaps[0].height,o,t.mipmaps[0].data):F.texSubImage2D(F.TEXTURE_2D,r,e.x,e.y,o,s,t.image),r===0&&n.generateMipmaps&&F.generateMipmap(F.TEXTURE_2D),L.unbindTexture()},this.copyTextureToTexture3D=function(e,t,n,r,i=0){if(v.isWebGL1Renderer){console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.`);return}let a=e.max.x-e.min.x+1,o=e.max.y-e.min.y+1,s=e.max.z-e.min.z+1,c=nt.convert(r.format),l=nt.convert(r.type),u;if(r.isData3DTexture)z.setTexture3D(r,0),u=F.TEXTURE_3D;else if(r.isDataArrayTexture||r.isCompressedArrayTexture)z.setTexture2DArray(r,0),u=F.TEXTURE_2D_ARRAY;else{console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.`);return}F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,r.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,r.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,r.unpackAlignment);let d=F.getParameter(F.UNPACK_ROW_LENGTH),f=F.getParameter(F.UNPACK_IMAGE_HEIGHT),p=F.getParameter(F.UNPACK_SKIP_PIXELS),m=F.getParameter(F.UNPACK_SKIP_ROWS),h=F.getParameter(F.UNPACK_SKIP_IMAGES),g=n.isCompressedTexture?n.mipmaps[i]:n.image;F.pixelStorei(F.UNPACK_ROW_LENGTH,g.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,g.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,e.min.x),F.pixelStorei(F.UNPACK_SKIP_ROWS,e.min.y),F.pixelStorei(F.UNPACK_SKIP_IMAGES,e.min.z),n.isDataTexture||n.isData3DTexture?F.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g.data):n.isCompressedArrayTexture?(console.warn(`THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture.`),F.compressedTexSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,g.data)):F.texSubImage3D(u,i,t.x,t.y,t.z,a,o,s,c,l,g),F.pixelStorei(F.UNPACK_ROW_LENGTH,d),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,f),F.pixelStorei(F.UNPACK_SKIP_PIXELS,p),F.pixelStorei(F.UNPACK_SKIP_ROWS,m),F.pixelStorei(F.UNPACK_SKIP_IMAGES,h),i===0&&r.generateMipmaps&&F.generateMipmap(u),L.unbindTexture()},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){b=0,x=0,S=null,L.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return f_}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===`display-p3`?`display-p3`:`srgb`,t.unpackColorSpace=u1.workingColorSpace===`display-p3-linear`?`display-p3`:`srgb`}get outputEncoding(){return console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace===`srgb`?Tg:wg}set outputEncoding(e){console.warn(`THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead.`),this.outputColorSpace=e===3001?t_:n_}get useLegacyLights(){return console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights}set useLegacyLights(e){console.warn(`THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733.`),this._useLegacyLights=e}},a5=class extends i5{};a5.prototype.isWebGL1Renderer=!0;var o5=class extends Ev{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},s5=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=l_,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=v_()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn(`THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead.`),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=v_()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=v_()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},c5=new Z,l5=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)c5.fromBufferAttribute(this,t),c5.applyMatrix4(e),this.setXYZ(t,c5.x,c5.y,c5.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)c5.fromBufferAttribute(this,t),c5.applyNormalMatrix(e),this.setXYZ(t,c5.x,c5.y,c5.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)c5.fromBufferAttribute(this,t),c5.transformDirection(e),this.setXYZ(t,c5.x,c5.y,c5.z);return this}setX(e,t){return this.normalized&&(t=T_(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=T_(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=T_(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=T_(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=w_(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=w_(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=w_(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=w_(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=T_(t,this.array),n=T_(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=T_(t,this.array),n=T_(n,this.array),r=T_(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=T_(t,this.array),n=T_(n,this.array),r=T_(r,this.array),i=T_(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){console.log(`THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Cy(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log(`THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},u5=class extends yy{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new gy(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},d5,f5=new Z,p5=new Z,m5=new Z,h5=new X,g5=new X,_5=new tv,v5=new Z,y5=new Z,b5=new Z,x5=new X,S5=new X,C5=new X,w5=class extends Ev{constructor(e=new u5){if(super(),this.isSprite=!0,this.type=`Sprite`,d5===void 0){d5=new s2;let e=new s5(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);d5.setIndex([0,1,2,0,2,3]),d5.setAttribute(`position`,new l5(e,3,0,!1)),d5.setAttribute(`uv`,new l5(e,2,3,!1))}this.geometry=d5,this.material=e,this.center=new X(.5,.5)}raycast(e,t){e.camera===null&&console.error(`THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),p5.setFromMatrixScale(this.matrixWorld),_5.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),m5.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&p5.multiplyScalar(-m5.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;T5(v5.set(-.5,-.5,0),m5,a,p5,r,i),T5(y5.set(.5,-.5,0),m5,a,p5,r,i),T5(b5.set(.5,.5,0),m5,a,p5,r,i),x5.set(0,0),S5.set(1,0),C5.set(1,1);let o=e.ray.intersectTriangle(v5,y5,b5,!1,f5);if(o===null&&(T5(y5.set(-.5,.5,0),m5,a,p5,r,i),S5.set(0,1),(o=e.ray.intersectTriangle(v5,b5,y5,!1,f5))===null))return;let s=e.ray.origin.distanceTo(f5);s<e.near||s>e.far||t.push({distance:s,point:f5.clone(),uv:dy.getInterpolation(f5,v5,y5,b5,x5,S5,C5,new X),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function T5(e,t,n,r,i,a){h5.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?g5.copy(h5):(g5.x=a*h5.x-i*h5.y,g5.y=i*h5.x+a*h5.y),e.copy(t),e.x+=g5.x,e.y+=g5.y,e.applyMatrix4(_5)}var E5=class extends yy{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new gy(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},e7=new Z,t7=new Z,n7=new tv,r7=new ev,i7=new y0,a7=class extends Ev{constructor(e=new s2,t=new E5){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)e7.fromBufferAttribute(t,e-1),t7.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=e7.distanceTo(t7);e.setAttribute(`lineDistance`,new Ey(n,1))}else console.warn(`THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),i7.copy(n.boundingSphere),i7.applyMatrix4(r),i7.radius+=i,e.ray.intersectsSphere(i7)===!1)return;n7.copy(r).invert(),r7.copy(e.ray).applyMatrix4(n7);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=new Z,l=new Z,u=new Z,d=new Z,f=this.isLineSegments?2:1,p=n.index,m=n.attributes.position;if(p!==null){let n=Math.max(0,a.start),r=Math.min(p.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=f){let n=p.getX(i),r=p.getX(i+1);if(c.fromBufferAttribute(m,n),l.fromBufferAttribute(m,r),r7.distanceSqToSegment(c,l,d,u)>s)continue;d.applyMatrix4(this.matrixWorld);let a=e.ray.origin.distanceTo(d);a<e.near||a>e.far||t.push({distance:a,point:u.clone().applyMatrix4(this.matrixWorld),index:i,face:null,faceIndex:null,object:this})}}else{let n=Math.max(0,a.start),r=Math.min(m.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=f){if(c.fromBufferAttribute(m,i),l.fromBufferAttribute(m,i+1),r7.distanceSqToSegment(c,l,d,u)>s)continue;d.applyMatrix4(this.matrixWorld);let n=e.ray.origin.distanceTo(d);n<e.near||n>e.far||t.push({distance:n,point:u.clone().applyMatrix4(this.matrixWorld),index:i,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}},o7=new Z,s7=new Z,c7=class extends a7{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)o7.fromBufferAttribute(t,e),s7.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+o7.distanceTo(s7);e.setAttribute(`lineDistance`,new Ey(n,1))}else console.warn(`THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},l7=class extends yy{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new gy(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},u7=new tv,d7=new ev,f7=new y0,p7=new Z,m7=class extends Ev{constructor(e=new s2,t=new l7){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),f7.copy(n.boundingSphere),f7.applyMatrix4(r),f7.radius+=i,e.ray.intersectsSphere(f7)===!1)return;u7.copy(r).invert(),d7.copy(e.ray).applyMatrix4(u7);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);p7.fromBufferAttribute(l,n),h7(p7,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)p7.fromBufferAttribute(l,a),h7(p7,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function h7(e,t,n,r,i,a,o){let s=d7.distanceSqToPoint(e);if(s<n){let n=new Z;d7.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,object:o})}}var g7=class extends y1{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},_7=class extends s2{constructor(e=null){if(super(),this.type=`WireframeGeometry`,this.parameters={geometry:e},e!==null){let t=[],n=new Set,r=new Z,i=new Z;if(e.index!==null){let a=e.attributes.position,o=e.index,s=e.groups;s.length===0&&(s=[{start:0,count:o.count,materialIndex:0}]);for(let e=0,c=s.length;e<c;++e){let c=s[e],l=c.start,u=c.count;for(let e=l,s=l+u;e<s;e+=3)for(let s=0;s<3;s++){let c=o.getX(e+s),l=o.getX(e+(s+1)%3);r.fromBufferAttribute(a,c),i.fromBufferAttribute(a,l),v7(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}}else{let a=e.attributes.position;for(let e=0,o=a.count/3;e<o;e++)for(let o=0;o<3;o++){let s=3*e+o,c=3*e+(o+1)%3;r.fromBufferAttribute(a,s),i.fromBufferAttribute(a,c),v7(r,i,n)===!0&&(t.push(r.x,r.y,r.z),t.push(i.x,i.y,i.z))}}this.setAttribute(`position`,new Ey(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function v7(e,t,n){let r=`${e.x},${e.y},${e.z}-${t.x},${t.y},${t.z}`,i=`${t.x},${t.y},${t.z}-${e.x},${e.y},${e.z}`;return n.has(r)===!0||n.has(i)===!0?!1:(n.add(r),n.add(i),!0)}function y7(e,t,n){return!e||!n&&e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var b7=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},x7=class extends b7{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xg,endingEnd:xg}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Sg:i=e,o=2*t-n;break;case Cg:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Sg:a=e,s=2*n-t;break;case Cg:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},S7=class extends b7{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},C7=class extends b7{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},w7=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=y7(t,this.TimeBufferType),this.values=y7(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:y7(e.times,Array),values:y7(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new C7(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new S7(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new x7(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case vg:t=this.InterpolantFactoryMethodDiscrete;break;case yg:t=this.InterpolantFactoryMethodLinear;break;case bg:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return console.warn(`THREE.KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return vg;case this.InterpolantFactoryMethodLinear:return yg;case this.InterpolantFactoryMethodSmooth:return bg}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error(`THREE.KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(console.error(`THREE.KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){console.error(`THREE.KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){console.error(`THREE.KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){console.error(`THREE.KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===bg,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};w7.prototype.TimeBufferType=Float32Array,w7.prototype.ValueBufferType=Float32Array,w7.prototype.DefaultInterpolation=yg;var T7=class extends w7{};T7.prototype.ValueTypeName=`bool`,T7.prototype.ValueBufferType=Array,T7.prototype.DefaultInterpolation=vg,T7.prototype.InterpolantFactoryMethodLinear=void 0,T7.prototype.InterpolantFactoryMethodSmooth=void 0;var E7=class extends w7{};E7.prototype.ValueTypeName=`color`;var e9=class extends w7{};e9.prototype.ValueTypeName=`number`;var t9=class extends b7{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)T1.slerpFlat(i,0,a,c-o,a,c,s);return i}},n9=class extends w7{InterpolantFactoryMethodLinear(e){return new t9(this.times,this.values,this.getValueSize(),e)}};n9.prototype.ValueTypeName=`quaternion`,n9.prototype.DefaultInterpolation=yg,n9.prototype.InterpolantFactoryMethodSmooth=void 0;var r9=class extends w7{};r9.prototype.ValueTypeName=`string`,r9.prototype.ValueBufferType=Array,r9.prototype.DefaultInterpolation=vg,r9.prototype.InterpolantFactoryMethodLinear=void 0,r9.prototype.InterpolantFactoryMethodSmooth=void 0;var i9=class extends w7{};i9.prototype.ValueTypeName=`vector`;var a9=class extends s2{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},o9=RegExp(`[\\[\\]\\.:\\/]`,`g`),s9=`[^\\[\\]\\.:\\/]`,c9=`((?:WC+[\\/:])*)`.replace(`WC`,s9),l9=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,s9),u9=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,s9),d9=RegExp(`^`+c9+`([^\\[\\]:\\/]+)?`+l9+u9+`$`),f9=[`material`,`materials`,`bones`,`map`],p9=class{constructor(e,t,n){let r=n||m9.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},m9=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(o9,``)}static parseTrackName(e){let t=d9.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);f9.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn(`THREE.PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){console.error(`THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){console.error(`THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){console.error(`THREE.PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){console.error(`THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){console.error(`THREE.PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){console.error(`THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;console.error(`THREE.PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.needsUpdate===void 0?t.matrixWorldNeedsUpdate!==void 0&&(s=this.Versioning.MatrixWorldNeedsUpdate):s=this.Versioning.NeedsUpdate;let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){console.error(`THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};m9.Composite=p9,m9.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},m9.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},m9.prototype.GetterByBindingType=[m9.prototype._getValue_direct,m9.prototype._getValue_array,m9.prototype._getValue_arrayElement,m9.prototype._getValue_toArray],m9.prototype.SetterByBindingTypeAndVersioning=[[m9.prototype._setValue_direct,m9.prototype._setValue_direct_setNeedsUpdate,m9.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[m9.prototype._setValue_array,m9.prototype._setValue_array_setNeedsUpdate,m9.prototype._setValue_array_setMatrixWorldNeedsUpdate],[m9.prototype._setValue_arrayElement,m9.prototype._setValue_arrayElement_setNeedsUpdate,m9.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[m9.prototype._setValue_fromArray,m9.prototype._setValue_fromArray_setNeedsUpdate,m9.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h9=class extends s5{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}},g9=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(y_(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},_9=new Z,v9=new Z,y9=class{constructor(e=new Z,t=new Z){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){_9.subVectors(e,this.start),v9.subVectors(this.end,this.start);let n=v9.dot(v9),r=v9.dot(_9)/n;return t&&(r=y_(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`160`}})),typeof window<`u`&&(window.__THREE__?console.warn(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`160`);var b9=`
attribute vec3 particleColor;
uniform float pointSize;
varying vec3 vColor;
void main() {
    vColor = particleColor;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = pointSize;
}`,x9=`
varying vec3 vColor;
uniform float pointWeight;
void main() {
    float distanceFromCenter = length(gl_PointCoord - vec2(0.5));
    float alpha = 1.0 - smoothstep(0.32, 0.5, distanceFromCenter);
    if (alpha <= 0.0) discard;
    gl_FragColor = vec4(vColor * pointWeight * alpha, pointWeight);
}`,S9=`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
}`,C9=`
uniform sampler2D densityTexture;
varying vec2 vUv;
void main() {
    vec3 color = texture2D(densityTexture, vUv).rgb;
    float luminance = dot(color, vec3(0.2126, 0.7152, 0.0722));
    gl_FragColor = vec4(luminance, luminance, luminance, 1.0);
}`,w9=`
varying vec2 vUv;
void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
}`,T9=`
uniform sampler2D densityTexture;
uniform float reference;
uniform float brightness;
uniform vec3 background;
uniform float directOutput;
varying vec2 vUv;
void main() {
    vec3 accumulated = texture2D(densityTexture, vUv).rgb;
    if (directOutput > 0.5) {
        vec3 direct = min(accumulated * max(brightness, 0.0), vec3(1.0));
        gl_FragColor = vec4(background + direct, 1.0);
        #include <colorspace_fragment>
        return;
    }
    float luminance = max(dot(accumulated, vec3(0.2126, 0.7152, 0.0722)), 0.0000001);
    float amount = max(0.0, brightness) * luminance / max(reference * 0.85, 0.0000001);
    float mapped = pow(1.0 - exp(-amount * 1.15), 0.72);
    vec3 saturated = accumulated * (mapped / luminance);
    float minimum = min(min(accumulated.r, accumulated.g), accumulated.b);
    vec3 chroma = accumulated - vec3(minimum);
    float chromaPeak = max(max(chroma.r, chroma.g), chroma.b);
    vec3 pureHue = chromaPeak > 0.0000001
        ? chroma / chromaPeak
        : accumulated / max(luminance, 0.0000001);
    vec3 colourful = mix(saturated, pureHue * mapped, 0.82);
    vec3 exposed = colourful * pow(max(brightness, 0.01), 0.35);
    float ceiling = min(0.88, 0.82 + 0.06 * log2(max(brightness, 1.0)));
    vec3 limited = exposed * min(1.0, ceiling / max(max(exposed.r, exposed.g), exposed.b));
    gl_FragColor = vec4(background + limited, 1.0);
    #include <colorspace_fragment>
}`,E9=.95;function eS(e,t,n,r,i=E9){let a=e.position.clone().sub(t).normalize(),o=Math.tan(E_.degToRad(e.fov/2)),s=new Z(0,1,0),c=new Z(0,1,0).cross(a).normalize(),l=new Z().crossVectors(a,c),u=new Map;for(let t of r){let r=t*Math.PI*2,d=a.clone().applyAxisAngle(s,r),f=c.clone().applyAxisAngle(s,r),p=l.clone().applyAxisAngle(s,r),m=[d.clone().addScaledVector(f,1/(o*e.aspect*i)),d.clone().addScaledVector(f,-1/(o*e.aspect*i)),d.clone().addScaledVector(p,1/(o*i)),d.clone().addScaledVector(p,-1/(o*i))],h=m.map(()=>-1/0),g=m.map(()=>[]);tS(n,new Float64Array,(e,t,n)=>{let r=[e,t,n];m.forEach((i,a)=>{let o=e*i.x+t*i.y+n*i.z;o>h[a]&&(h[a]=o,g[a]=r)})});for(let e of g)u.set(e.join(`,`),e)}let d=function(e){let t=[],n;return tS(e,new Float64Array,(e,r,i)=>{let a=[e,r,i];if(!n){n=a;for(let e=0;e<3;e++)t.push({value:a[e],point:a},{value:-a[e],point:a})}a.forEach((e,n)=>{e>t[n*2].value&&(t[n*2]={value:e,point:a}),-e>t[n*2+1].value&&(t[n*2+1]={value:-e,point:a})})}),t.map(e=>e.point)}(n);for(let e of d)u.set(e.join(`,`),e);let f=Array.from(u.values()).flat();return{points:new Float32Array(f),colors:new Float32Array(f.length),length:f.length/3}}function tS(e,t,n){for(let t of e)for(let e=0;e<t.length;e++){let r=e*3;n(t.points[r],t.points[r+1],t.points[r+2])}for(let e=0;e<t.length;e+=3)n(t[e],t[e+1],t[e+2])}function nS(e,t,n,r){e.position.copy(t).addScaledVector(n,r),e.near=Math.max(r*.001,.01),e.far=Math.max(r*20,100),e.lookAt(t),e.updateProjectionMatrix(),e.updateMatrixWorld()}$.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new X(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}},T4.line={uniforms:i4.merge([$.common,$.fog,$.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 tmpFwd = normalize( mix( start.xyz, end.xyz, 0.5 ) );
				vec3 worldUp = normalize( cross( worldDir, tmpFwd ) );
				vec3 worldFwd = cross( worldDir, worldUp );
				worldPos = position.y < 0.5 ? start: end;

				// height offset
				float hw = linewidth * 0.5;
				worldPos.xyz += position.x < 0.0 ? hw * worldUp : - hw * worldUp;

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// cap extension
					worldPos.xyz += position.y < 0.5 ? - hw * worldDir : hw * worldDir;

					// add width to the box
					worldPos.xyz += worldFwd * hw;

					// endcaps
					if ( position.y > 1.0 || position.y < 0.0 ) {

						worldPos.xyz -= worldFwd * 2.0 * hw;

					}

				#endif

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var rS=class extends s4{constructor(e){super({type:`LineMaterial`,uniforms:i4.clone(T4.line.uniforms),vertexShader:T4.line.vertexShader,fragmentShader:T4.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,this.setValues(e)}get color(){return this.uniforms.diffuse.value}set color(e){this.uniforms.diffuse.value=e}get worldUnits(){return`WORLD_UNITS`in this.defines}set worldUnits(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}get linewidth(){return this.uniforms.linewidth.value}set linewidth(e){this.uniforms.linewidth&&(this.uniforms.linewidth.value=e)}get dashed(){return`USE_DASH`in this.defines}set dashed(e){e===!0!==this.dashed&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}get dashScale(){return this.uniforms.dashScale.value}set dashScale(e){this.uniforms.dashScale.value=e}get dashSize(){return this.uniforms.dashSize.value}set dashSize(e){this.uniforms.dashSize.value=e}get dashOffset(){return this.uniforms.dashOffset.value}set dashOffset(e){this.uniforms.dashOffset.value=e}get gapSize(){return this.uniforms.gapSize.value}set gapSize(e){this.uniforms.gapSize.value=e}get opacity(){return this.uniforms.opacity.value}set opacity(e){this.uniforms&&(this.uniforms.opacity.value=e)}get resolution(){return this.uniforms.resolution.value}set resolution(e){this.uniforms.resolution.value.copy(e)}get alphaToCoverage(){return`USE_ALPHA_TO_COVERAGE`in this.defines}set alphaToCoverage(e){this.defines&&(e===!0!==this.alphaToCoverage&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1))}},iS=new t0,aS=new Z,oS=class extends a9{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new Ey([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new Ey([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new h9(t,6,1);return this.setAttribute(`instanceStart`,new l5(n,3,0)),this.setAttribute(`instanceEnd`,new l5(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new h9(t,6,1);return this.setAttribute(`instanceColorStart`,new l5(n,3,0)),this.setAttribute(`instanceColorEnd`,new l5(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new _7(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new t0);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),iS.setFromBufferAttribute(t),this.boundingBox.union(iS))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new y0),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)aS.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(aS)),aS.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(aS));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},sS=new Z,cS=new Z,lS=new b1,uS=new b1,dS=new b1,fS=new Z,pS=new tv,mS=new y9,hS=new Z,gS=new t0,_S=new y0,vS=new b1,yS,bS;function xS(e,t,n){return vS.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),vS.multiplyScalar(1/vS.w),vS.x=bS/n.width,vS.y=bS/n.height,vS.applyMatrix4(e.projectionMatrixInverse),vS.multiplyScalar(1/vS.w),Math.abs(Math.max(vS.x,vS.y))}var SS=class extends T2{constructor(e=new oS,t=new rS({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)sS.fromBufferAttribute(t,e),cS.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+sS.distanceTo(cS);let i=new h9(r,2,1);return e.setAttribute(`instanceDistanceStart`,new l5(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new l5(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;yS=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material,c,l;bS=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),_S.copy(o.boundingSphere).applyMatrix4(a),c=n?bS*.5:xS(r,Math.max(r.near,_S.distanceToPoint(yS.origin)),s.resolution),_S.radius+=c,yS.intersectsSphere(_S)!==!1&&(o.boundingBox===null&&o.computeBoundingBox(),gS.copy(o.boundingBox).applyMatrix4(a),l=n?bS*.5:xS(r,Math.max(r.near,gS.distanceToPoint(yS.origin)),s.resolution),gS.expandByScalar(l),yS.intersectsBox(gS)!==!1&&(n?function(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){mS.start.fromBufferAttribute(i,r),mS.end.fromBufferAttribute(a,r),mS.applyMatrix4(n);let o=new Z,s=new Z;yS.distanceSqToSegment(mS.start,mS.end,s,o),s.distanceTo(o)<bS*.5&&t.push({point:s,pointOnLine:o,distance:yS.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,uv1:null})}}(this,t):function(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,l=Math.min(o.instanceCount,s.count),u=-t.near;yS.at(1,dS),dS.w=1,dS.applyMatrix4(t.matrixWorldInverse),dS.applyMatrix4(r),dS.multiplyScalar(1/dS.w),dS.x*=i.x/2,dS.y*=i.y/2,dS.z=0,fS.copy(dS),pS.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=l;t<o;t++){if(lS.fromBufferAttribute(s,t),uS.fromBufferAttribute(c,t),lS.w=1,uS.w=1,lS.applyMatrix4(pS),uS.applyMatrix4(pS),lS.z>u&&uS.z>u)continue;if(lS.z>u){let e=lS.z-uS.z,t=(lS.z-u)/e;lS.lerp(uS,t)}else if(uS.z>u){let e=uS.z-lS.z,t=(uS.z-u)/e;uS.lerp(lS,t)}lS.applyMatrix4(r),uS.applyMatrix4(r),lS.multiplyScalar(1/lS.w),uS.multiplyScalar(1/uS.w),lS.x*=i.x/2,lS.y*=i.y/2,uS.x*=i.x/2,uS.y*=i.y/2,mS.start.copy(lS),mS.start.z=0,mS.end.copy(uS),mS.end.z=0;let o=mS.closestPointToPointParameter(fS,!0);mS.at(o,hS);let l=E_.lerp(lS.z,uS.z,o),d=l>=-1&&l<=1,f=fS.distanceTo(hS)<bS*.5;if(d&&f){mS.start.fromBufferAttribute(s,t),mS.end.fromBufferAttribute(c,t),mS.start.applyMatrix4(a),mS.end.applyMatrix4(a);let r=new Z,i=new Z;yS.distanceSqToSegment(mS.start,mS.end,i,r),n.push({point:i,pointOnLine:r,distance:yS.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,uv1:null})}}}(this,r,t)))}},CS=[0,0,0],wS=[0,0,0],TS=[0,0,0],ES=[0,0,0],eC=[0,0,0];function tC(e,t,n,r){let i=e.length;if(function(e){for(let t=CS.length;t<e;t++)CS.push(0),wS.push(0),TS.push(0),ES.push(0),eC.push(0)}(i),i===3){{t(e,n,CS),eC[0]=e[0]+.5*r*CS[0],eC[1]=e[1]+.5*r*CS[1],eC[2]=e[2]+.5*r*CS[2],t(eC,n,wS),eC[0]=e[0]+.5*r*wS[0],eC[1]=e[1]+.5*r*wS[1],eC[2]=e[2]+.5*r*wS[2],t(eC,n,TS),eC[0]=e[0]+r*TS[0],eC[1]=e[1]+r*TS[1],eC[2]=e[2]+r*TS[2],t(eC,n,ES);let i=r/6;e[0]+=i*(CS[0]+2*wS[0]+2*TS[0]+ES[0]),e[1]+=i*(CS[1]+2*wS[1]+2*TS[1]+ES[1]),e[2]+=i*(CS[2]+2*wS[2]+2*TS[2]+ES[2])}return}t(e,n,CS);for(let t=0;t<i;t++)eC[t]=e[t]+.5*r*CS[t];t(eC,n,wS);for(let t=0;t<i;t++)eC[t]=e[t]+.5*r*wS[t];t(eC,n,TS);for(let t=0;t<i;t++)eC[t]=e[t]+r*TS[t];t(eC,n,ES);let a=r/6;for(let t=0;t<i;t++)e[t]+=a*(CS[t]+2*wS[t]+2*TS[t]+ES[t])}function nC(e){if(e.length===3)return Number.isFinite(e[0])&&Number.isFinite(e[1])&&Number.isFinite(e[2]);for(let t=0;t<e.length;t++)if(!Number.isFinite(e[t]))return!1;return!0}function rC(e,t){if(e.length===3)return Math.abs(e[0]-t[0])<=34028234e31&&Math.abs(e[1]-t[1])<=34028234e31&&Math.abs(e[2]-t[2])<=34028234e31;for(let n=0;n<e.length;n++)if(Math.abs(e[n]-t[n])>34028234e31)return!1;return!0}function iC(e,t){if(e.length===3)e[0]=t[0]??0,e[1]=t[1]??0,e[2]=t[2]??0;else for(let n=0;n<e.length;n++)e[n]=t[n]??0}var aC=[`x`,`y`,`z`,`w`,`v`,`u`],oC=`₀₁₂₃₄₅₆₇₈₉`,sC=new Map;function cC(e){return[e[0],e[1],e[2]]}function lC(e){if(e<aC.length)return aC[e];let t=sC.get(e);if(t)return t;let n=`x${String(e+1).split(``).map(e=>oC[Number(e)]).join(``)}`;return sC.set(e,n),n}function uC(e){return[lC(e[0]),lC(e[1]),lC(e[2])]}function dC(e,t){return t<e.length?e[t]:0}function fC(e,t,n,r,i){for(let a=0;a<3;a++)r[i+a]=dC(e,t[a])-(n?dC(n,t[a]):0)}function pC(e,t,n,r){for(let i=0;i<r;i++){let r=i===0?.8:i===1?1:i===2?.6:.5+i%3*.1;e[i]=(t[i]??0)+r*n*.004}}function mC(e,t,n,r,i){for(let a=0;a<t.count;a++){let o=a*n;e.expand(t.graphPosition.subarray(o,o+n),r,i)}e.expand(t.state,r,i)}var hC=2e3,gC=4096;function _C(e,t){return Array.from({length:t},(t,n)=>{if(e.starts[n])return Array.from({length:e.dimensions},(t,r)=>e.starts[n][r]??0);let r=e.starts[0];return Array.from({length:e.dimensions},(e,t)=>(r[t]??0)+(t===0?.8:t===1?1:t===2?.6:.5+t%3*.1)*n*.004)})}var vC=class{particleCount;pointCount;derivative;states;starts;buffer=new Float32Array(gC*3);colors=new Float32Array(gC*3);particle=0;step=0;attempts=0;completed=0;total;invalidSteps=0;integratedSteps=0;heads;constructor(e,t,n,r){this.particleCount=t,this.pointCount=n,this.derivative=r,this.starts=_C(e,t),this.states=this.starts.map(e=>[...e]),this.heads=new Float32Array(t*3),this.total=t*n}next(e,t){if(this.particle>=this.particleCount)return null;let n=performance.now(),r=this.particle,i=0,a=this.completed;for(;this.particle===r&&i<4096&&performance.now()-n<18;){let n=this.states[this.particle];if(tC(n,this.derivative,e.parameters,e.dt),this.attempts++,this.integratedSteps++,nC(n)&&rC(n,e.origin)||(this.invalidSteps++,iC(n,this.starts[this.particle]),this.step=hC),this.step>=2e3){let r=i*3,o=this.particle*3,[s,c,l]=t(this.particle);fC(n,e.axes,e.origin,this.buffer,r),this.colors[r]=s,this.colors[r+1]=c,this.colors[r+2]=l,this.heads[o]=this.buffer[r],this.heads[o+1]=this.buffer[r+1],this.heads[o+2]=this.buffer[r+2],i++,a++}this.step++,this.attempts>=2e3+this.pointCount&&(this.particle++,this.step=0,this.attempts=0)}return this.completed=a,{points:this.buffer,colors:this.colors,length:i,completed:this.completed}}get progress(){return Math.min(1,this.completed/Math.max(1,this.total))}get done(){return this.particle>=this.particleCount}},yC=gC-1,bC=class{object;geometry=new oS;positions=new Float32Array(yC*6);colors=new Float32Array(yC*6);positionBuffer;colorBuffer;material;constructor(e,t,n=!1){this.geometry.setPositions(this.positions),this.geometry.setColors(this.colors),this.positionBuffer=this.geometry.getAttribute(`instanceStart`).data,this.colorBuffer=this.geometry.getAttribute(`instanceColorStart`).data,this.material=new rS({color:0xffffff,linewidth:2.25*t/1080,vertexColors:!0,opacity:n?.95:.04,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendEquation:100}),this.material.resolution.set(e,t),this.material.fragmentShader=this.material.fragmentShader.replace(`float alpha = opacity;`,`float alpha = opacity;
float capWeight = abs(vUv.y) > 1.0 ? 0.5 : 1.0;`).replace(`gl_FragColor = vec4( diffuseColor.rgb, alpha );`,`gl_FragColor = vec4(diffuseColor.rgb * capWeight, alpha * capWeight);`).replace(`#include <colorspace_fragment>`,``).replace(`#include <tonemapping_fragment>`,``),this.object=new SS(this.geometry,this.material),this.object.frustumCulled=!1}update(e,t,n){let r=Math.max(0,n-1);for(let n=0;n<r;n++){let r=n*3,i=n*6;this.positions.set(e.subarray(r,r+3),i),this.positions.set(e.subarray(r+3,r+6),i+3),this.colors.set(t.subarray(r,r+3),i),this.colors.set(t.subarray(r+3,r+6),i+3)}this.geometry.instanceCount=r,this.positionBuffer.needsUpdate=!0,this.colorBuffer.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}},xC=new gy(329482),SC=class{source;width;height;settings;renderer;scene=new o5;camera;accumulation;pointGeometry=new s2;pointMaterial;points;wideLines;outputMaterial;outputScene;outputCamera;initialPosition=new Z;initialTarget=new Z;reference=.01;disposed=!1;constructor(e,t,n,r){this.source=e,this.width=t,this.height=n,this.settings=r;let i=document.createElement(`canvas`);this.renderer=new i5({canvas:i,alpha:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:`high-performance`});let a=this.renderer.getContext(),o=a.getParameter(a.MAX_VIEWPORT_DIMS),s=Math.min(this.renderer.capabilities.maxTextureSize,a.getParameter(a.MAX_RENDERBUFFER_SIZE),o[0],o[1]);if(t>s||n>s)throw this.renderer.dispose(),Error(`MAXIMUM_SIDE:${s}`);this.renderer.setPixelRatio(1),this.renderer.setSize(t,n,!1),this.renderer.autoClear=!1,this.renderer.outputColorSpace=t_,this.renderer.setClearColor(0,0);let c=function(e,t,n,r){let i=e.camera,a=new l4(i.fov,t/n,i.near,i.far);a.up.fromArray(i.up),a.position.fromArray(i.position);let o=t/n,s=e.windowWidth/e.windowHeight;if(o<s&&!r&&!i.adjusted){let e=new Z().fromArray(i.target);a.position.sub(e).multiplyScalar(s/o).add(e)}let c=new Z().fromArray(i.target);if(r&&!i.adjusted&&i.fittedRadius>0){c=new Z().fromArray(i.fittedCenter);let e=a.position.clone().sub(new Z().fromArray(i.target)).normalize();{let t=c,n=i.fittedRadius,r=Math.tan(E_.degToRad(a.fov/2)),o=Math.min(r,r*a.aspect),s=Math.atan(o*.97),l=n/Math.sin(s);a.position.copy(t).addScaledVector(e,l),a.near=Math.max(l-n,.01)*.05,a.far=(l+n)*10,a.lookAt(t),a.updateProjectionMatrix(),a.updateMatrixWorld()}}return a.lookAt(c),a.updateProjectionMatrix(),{camera:a,target:c}}(e,t,n,!!r.fitForTurns);this.camera=c.camera,this.initialTarget.copy(c.target),this.accumulation=this.createAccumulationTarget(),this.pointMaterial=this.createPointMaterial(),this.points=new m7(this.pointGeometry,this.pointMaterial),this.points.frustumCulled=!1,this.points.visible=r.trajectory===`points`,this.scene.add(this.points),this.wideLines=new bC(t,n,!!r.directOutput),this.wideLines.object.visible=r.trajectory===`lines`,this.scene.add(this.wideLines.object),this.initialPosition.copy(this.camera.position)}get canvas(){return this.renderer.domElement}fitCameraToChunks(e){if(!this.settings.fitForTurns)return;let t=function(e,t,n,r){if(n.adjusted||r.length===0&&n.fittedPoints.length===0)return null;let i=new Z(1/0,1/0,1/0),a=new Z(-1/0,-1/0,-1/0);tS(r,n.fittedPoints,(e,t,n)=>{i.x=Math.min(i.x,e),i.y=Math.min(i.y,t),i.z=Math.min(i.z,n),a.x=Math.max(a.x,e),a.y=Math.max(a.y,t),a.z=Math.max(a.z,n)});let o=i.clone().add(a).multiplyScalar(.5);return function(e,t,n,r,i){let a=Math.tan(E_.degToRad(e.fov/2)),o=new Z(0,1,0),s=new Z(0,1,0).cross(n).normalize(),c=new Z().crossVectors(n,s),l=0;for(let u=0;u<48;u++){let d=u/48*Math.PI*2,f=n.clone().applyAxisAngle(o,d),p=s.clone().applyAxisAngle(o,d),m=c.clone().applyAxisAngle(o,d);tS(r,i,(n,r,i)=>{let o=new Z(n,r,i).sub(t),s=o.dot(f);l=Math.max(l,s+Math.abs(o.dot(p))/(a*e.aspect*.97),s+Math.abs(o.dot(m))/(a*.97))})}nS(e,t,n,l)}(e,o,e.position.clone().sub(t).normalize(),r,n.fittedPoints),o}(this.camera,this.initialTarget,this.source.camera,e);t&&(this.initialPosition.copy(this.camera.position),this.initialTarget.copy(t))}fitCameraForStill(e){(function(e,t,n,r){if(n.adjusted||!r.some(e=>e.length>0))return!1;let i=e.position.clone().sub(t).normalize(),a=e.position.distanceTo(t),o=Math.tan(E_.degToRad(e.fov/2)),s=new Z(0,1,0).cross(i).normalize(),c=new Z().crossVectors(i,s),l=a,u=0;return tS(r,new Float64Array,(n,r,d)=>{let f=new Z(n,r,d).sub(t),p=f.dot(i),m=a-p;u=Math.max(u,m<=0?1/0:Math.abs(f.dot(s))/(m*o*e.aspect),m<=0?1/0:Math.abs(f.dot(c))/(m*o)),l=Math.max(l,p+Math.abs(f.dot(s))/(o*e.aspect*.97),p+Math.abs(f.dot(c))/(o*.97))}),u<=1?!1:(nS(e,t,i,l),!0)})(this.camera,this.initialTarget,this.source.camera,e)&&this.initialPosition.copy(this.camera.position)}fitCameraToTemporalSamples(e){if(!this.settings.fitForTurns)return;let t=function(e,t,n,r){if(n.adjusted||!r.some(e=>e.chunks.some(e=>e.length>0)))return null;let i=new Z(1/0,1/0,1/0),a=new Z(-1/0,-1/0,-1/0);for(let e of r)tS(e.chunks,new Float64Array,(e,t,n)=>{i.x=Math.min(i.x,e),i.y=Math.min(i.y,t),i.z=Math.min(i.z,n),a.x=Math.max(a.x,e),a.y=Math.max(a.y,t),a.z=Math.max(a.z,n)});let o=i.clone().add(a).multiplyScalar(.5),s=e.position.clone().sub(t).normalize(),c=Math.tan(E_.degToRad(e.fov/2)),l=new Z(0,1,0),u=new Z(0,1,0).cross(s).normalize(),d=new Z().crossVectors(s,u),f=0;for(let t of r)for(let n of t.turns){let r=n*Math.PI*2,i=s.clone().applyAxisAngle(l,r),a=u.clone().applyAxisAngle(l,r),p=d.clone().applyAxisAngle(l,r);tS(t.chunks,new Float64Array,(t,n,r)=>{let s=new Z(t,n,r).sub(o),l=s.dot(i);f=Math.max(f,l+Math.abs(s.dot(a))/(c*e.aspect*E9),l+Math.abs(s.dot(p))/(c*E9))})}return nS(e,o,s,f),o}(this.camera,this.initialTarget,this.source.camera,e);t&&(this.initialPosition.copy(this.camera.position),this.initialTarget.copy(t))}sampleCameraFitChunks(e,t,n){return eS(this.camera,this.initialTarget,e,t,n)}beginFrame(){this.renderer.setRenderTarget(this.accumulation),this.renderer.clear()}draw(e){e.length!==0&&(this.updateGeometry(e.points,e.colors,e.length),this.settings.trajectory===`lines`&&this.wideLines.update(e.points,e.colors,e.length),this.renderer.render(this.scene,this.camera))}drawHeads(e){this.wideLines.object.visible=!1,this.points.visible=!0;let t=new Float32Array(e.length);for(let e=0;e<this.settings.particles;e++)t.set(this.particleRgb(e),e*3);this.pointMaterial.uniforms.pointSize.value=Math.max(3,6*this.height/720),this.pointMaterial.uniforms.pointWeight.value=this.settings.directOutput?.95:1.2,this.updateGeometry(e,t,this.settings.particles),this.renderer.render(this.scene,this.camera),this.restoreTrajectoryAppearance()}async endFrame(e){return this.settings.directOutput?this.reference=1:e===void 0?await this.measureDensity():this.reference=e,this.drawOutput(),this.reference}setCameraTurns(e){let t=this.initialTarget,n=this.initialPosition.clone().sub(t);n.applyAxisAngle(new Z(0,1,0),e*Math.PI*2),this.camera.position.copy(t).add(n),this.camera.lookAt(t),this.camera.updateMatrixWorld()}setBrightness(e){this.outputMaterial&&!this.disposed&&(this.outputMaterial.uniforms.brightness.value=e,this.drawOutput())}toBlob(){return this.drawOutput(),new Promise((e,t)=>{this.renderer.domElement.toBlob(n=>{n?e(n):t(Error(`PNG_ENCODE_FAILED`))},`image/png`)})}dispose(){this.disposed||(this.disposed=!0,this.accumulation.dispose(),this.pointGeometry.dispose(),this.pointMaterial.dispose(),this.wideLines.dispose(),this.outputMaterial?.dispose(),this.outputScene?.children.forEach(e=>{e instanceof T2&&e.geometry.dispose()}),this.renderer.dispose(),this.renderer.forceContextLoss(),this.renderer.domElement.remove())}particleRgb(e){let t=mp(this.source.palette,e,this.settings.particles,this.source.singleColor,this.source.customPalette),n=new gy().setRGB(t.r,t.g,t.b,t_);return[n.r,n.g,n.b]}createAccumulationTarget(){let e=this.renderer.getContext();if(e.getExtension(`EXT_color_buffer_float`)===null&&e.getExtension(`EXT_color_buffer_half_float`)===null)throw this.renderer.dispose(),Error(`FLOAT_TARGETS_UNSUPPORTED`);let t=e.getExtension(`EXT_color_buffer_float`)?fg:pg,n=new S1(this.width,this.height,{type:t,minFilter:sg,magFilter:sg,depthBuffer:!1,stencilBuffer:!1});n.texture.colorSpace=``;let r=this.sampleCounts(),i=!1;for(let t of r){if(n.samples=t,this.renderer.setRenderTarget(n),this.renderer.clear(),i=e.checkFramebufferStatus(e.FRAMEBUFFER)===e.FRAMEBUFFER_COMPLETE,this.renderer.setRenderTarget(null),i)break;n.dispose()}if(!i){let e=this.probeLargestSide(t);throw this.renderer.dispose(),Error(`MAXIMUM_SIDE:${e}`)}return n}probeLargestSide(e){let t=0,n=Math.max(this.width,this.height);for(let r=0;r<8;r++){let r=Math.max(1,Math.floor((t+n)/2)),i=r/Math.max(this.width,this.height),a=new S1(Math.max(1,Math.floor(this.width*i)),Math.max(1,Math.floor(this.height*i)),{type:e,depthBuffer:!1,stencilBuffer:!1});this.renderer.setRenderTarget(a);let o=this.renderer.getContext().checkFramebufferStatus(this.renderer.getContext().FRAMEBUFFER)===this.renderer.getContext().FRAMEBUFFER_COMPLETE;this.renderer.setRenderTarget(null),a.dispose(),o?t=r:n=r}return t}createPointMaterial(){let e=this.height/720*(this.settings.trajectory===`lines`?1:2);return new s4({uniforms:{pointSize:{value:Math.max(1.5,e)},pointWeight:{value:this.settings.directOutput?.95:.075}},vertexShader:b9,fragmentShader:x9,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:201,blendDst:201,blendEquation:100})}updateGeometry(e,t,n){let r=this.pointGeometry.getAttribute(`position`),i=this.pointGeometry.getAttribute(`particleColor`);!r||r.array!==e?this.pointGeometry.setAttribute(`position`,new Cy(e,3).setUsage(u_)):r.needsUpdate=!0,!i||i.array!==t?this.pointGeometry.setAttribute(`particleColor`,new Cy(t,3).setUsage(u_)):i.needsUpdate=!0,this.pointGeometry.setDrawRange(0,n)}async measureDensity(){let e=Math.max(1,Math.round(192*this.height/this.width)),t=new S1(192,e,{type:fg,depthBuffer:!1,stencilBuffer:!1}),n=new s4({uniforms:{densityTexture:{value:this.accumulation.texture}},vertexShader:S9,fragmentShader:C9,depthTest:!1,depthWrite:!1}),r=new o5,i=new w4(2,2);r.add(new T2(i,n));let a=new o3(-1,1,1,-1,0,1);this.renderer.setRenderTarget(t),this.renderer.clear(),this.renderer.render(r,a);let o=new Float32Array(192*e*4);this.renderer.readRenderTargetPixels(t,0,0,192,e,o);let s=Array.from({length:192*e},(e,t)=>o[t*4]).filter(e=>e>1e-7).sort((e,t)=>e-t);this.reference=s.length>0?s[Math.floor(s.length*.97)]:.01,t.dispose(),n.dispose(),i.dispose(),await new Promise(e=>window.setTimeout(e,0))}drawOutput(){this.outputMaterial||(this.outputMaterial=new s4({uniforms:{densityTexture:{value:this.accumulation.texture},reference:{value:this.reference},brightness:{value:this.settings.brightness},background:{value:xC},directOutput:{value:+!!this.settings.directOutput}},vertexShader:w9,fragmentShader:T9,depthTest:!1,depthWrite:!1}),this.outputScene=new o5,this.outputScene.add(new T2(new w4(2,2),this.outputMaterial)),this.outputCamera=new o3(-1,1,1,-1,0,1)),this.outputMaterial.uniforms.reference.value=this.reference,this.renderer.setRenderTarget(null),this.renderer.clear(),this.renderer.render(this.outputScene,this.outputCamera)}restoreTrajectoryAppearance(){this.pointMaterial.uniforms.pointSize.value=Math.max(1.5,this.height/720*(this.settings.trajectory===`lines`?1:2)),this.pointMaterial.uniforms.pointWeight.value=this.settings.directOutput?.95:.075,this.points.visible=this.settings.trajectory===`points`,this.wideLines.object.visible=this.settings.trajectory===`lines`}sampleCounts(){if(this.settings.trajectory!==`lines`)return[0];let e=Math.min(2,this.renderer.capabilities.maxSamples),t=[];for(let n=e;n>0;n=Math.floor(n/2))t.push(n);return[...new Set([...t,0])]}},CC=20,wC=class{settings;cancelled;particles;step=0;invalidSteps=0;integratedSteps=0;constructor(e,t,n){this.settings=t,this.cancelled=n,this.particles=_C(e,t.particles).map((n,r)=>{let i=new Float32Array(t.tail*3),a=e.movingParticles[r],o=a?a.state:n,s=a?Math.min(t.tail,a.points.length/3):0;if(a&&s>0){let e=a.points.length-s*3;i.set(a.points.subarray(e),0)}return{state:[...o],start:n,positions:i,ordered:new Float32Array(t.tail*3),colors:new Float32Array(t.tail*3),cursor:s%t.tail,count:s}})}async prepare(e,t){for(let e of this.particles){let n=t(this.particles.indexOf(e));for(let t=0;t<this.settings.tail;t++){let r=(t/Math.max(1,this.settings.tail-1))**1.7;e.colors.set([n[0]*r,n[1]*r,n[2]*r],t*3)}}let n=this.particles.filter(e=>e.count===0);n.length>0&&await this.advanceSteps(e,this.settings.tail,n,()=>e.parameters)}async advanceTo(e,t,n){this.invalidSteps=0,this.integratedSteps=0;let r=Math.max(0,t-this.step);await this.advanceSteps(e,r,this.particles,n),this.step=t}get invalid(){return this.integratedSteps>0&&this.invalidSteps/this.integratedSteps>.8}chunks(){return this.particles.map(e=>{let t=e.count;for(let n=0;n<t;n++){let r=(e.cursor-t+n+this.settings.tail)%this.settings.tail;e.ordered.set(e.positions.subarray(r*3,r*3+3),n*3)}return{points:e.ordered,colors:e.colors,length:t}})}heads(){let e=new Float32Array(this.particles.length*3);return this.particles.forEach((t,n)=>{let r=(t.cursor-1+this.settings.tail)%this.settings.tail;e.set(t.positions.subarray(r*3,r*3+3),n*3)}),e}async advanceSteps(e,t,n,r){let i=yf[e.attractor],a=performance.now();for(let o of n)for(let n=0;n<t;n++)eh(this.cancelled()),tC(o.state,i.derivative,r(this.step+n),e.dt),this.integratedSteps++,nC(o.state)&&rC(o.state,e.origin)||(this.invalidSteps++,iC(o.state,o.start),o.count=0),fC(o.state,e.axes,e.origin,o.positions,o.cursor*3),o.cursor=(o.cursor+1)%this.settings.tail,o.count=Math.min(this.settings.tail,o.count+1),performance.now()-a>=CC&&(await th(),a=performance.now())}};async function TC(e,t,n,r,i,a=n.pointsPerParticle,o){let s={...e,parameters:t},c=new vC(s,n.particles,a,yf[e.attractor].derivative),l=[];for(;!c.done;){eh(i());let e=c.next(s,r);e&&e.length>0&&l.push({points:e.points.slice(0,e.length*3),colors:e.colors.slice(0,e.length*3),length:e.length}),o?.(c.progress*100),await th()}return{chunks:l,invalidRatio:c.invalidSteps/Math.max(1,c.integratedSteps),pointSpan:function(e){let t=[1/0,1/0,1/0],n=[-1/0,-1/0,-1/0];for(let r of e)for(let e=0;e<r.length;e++){let i=e*3;for(let e=0;e<3;e++)t[e]=Math.min(t[e],r.points[i+e]),n[e]=Math.max(n[e],r.points[i+e])}return n.reduce((e,n,r)=>e+Math.max(0,n-t[r]),0)}(l)}}var EC=.25,ew=5e-4,tw=.6,nw=.5,rw=class{speed;maximumSpeed;onFps;onStepsPerSecond;previousFrameTime=-1;frameAccumulator=0;simulationElapsed=0;controlElapsed=0;stepAccumulator=0;fpsAccumulator=0;fpsCount=0;frameInterval;renderElapsed=0;renderWallElapsed=0;maximumThroughput=1e3;maximumSteps=0;maximumElapsed=0;hasRendered=!1;constructor(e,t,n,r,i){this.speed=t,this.maximumSpeed=n,this.onFps=r,this.onStepsPerSecond=i,this.frameInterval=1/e}beginFrame(e,t,n){let r=this.previousFrameTime<0?0:Math.max(0,(e-this.previousFrameTime)/1e3);this.previousFrameTime=e;let i=Math.min(r,EC);return this.frameAccumulator+=r,this.controlElapsed+=i,this.fpsAccumulator+=r,t||(this.simulationElapsed+=i),!this.hasRendered||n||this.frameAccumulator+ew>=this.frameInterval?(n||!this.hasRendered?(this.renderElapsed=Math.min(r,EC),this.renderWallElapsed=r,this.frameAccumulator=0):this.frameAccumulator>=this.frameInterval?(this.renderElapsed=Math.min(this.frameAccumulator,EC),this.renderWallElapsed=this.frameAccumulator,this.frameAccumulator%=this.frameInterval):(this.renderElapsed=Math.min(r,EC),this.renderWallElapsed=r,this.frameAccumulator=0),this.fpsCount++,this.fpsAccumulator>=.5&&(this.onFps(`${Math.round(this.fpsCount/this.fpsAccumulator)} FPS`),this.fpsAccumulator=0,this.fpsCount=0),!0):!1}consumeControlElapsed(){let e=this.controlElapsed;return this.controlElapsed=0,e}consumeSteps(){if(this.maximumSpeed)return this.simulationElapsed=0,this.stepAccumulator=0,Math.max(1,Math.round(this.maximumThroughput*this.renderElapsed*tw));this.stepAccumulator+=this.simulationElapsed*180*this.speed,this.simulationElapsed=0;let e=Math.floor(this.stepAccumulator);return this.stepAccumulator-=e,e}finishSteps(e,t){if(!this.maximumSpeed||e===0||t<=0)return;let n=e*1e3/t;this.maximumThroughput=Math.max(1,this.maximumThroughput*.35+n*.65),this.maximumSteps+=e,this.maximumElapsed+=this.renderWallElapsed,this.maximumElapsed>=nw&&(this.onStepsPerSecond(Math.round(this.maximumSteps/this.maximumElapsed)),this.maximumSteps=0,this.maximumElapsed=0)}markRendered(){this.hasRendered=!0}reset(){this.simulationElapsed=0,this.stepAccumulator=0,this.frameAccumulator=0,this.controlElapsed=0,this.previousFrameTime=-1}resetSimulationElapsed(){this.simulationElapsed=0,this.stepAccumulator=0}resetControlElapsed(){this.controlElapsed=0,this.previousFrameTime=-1}setFrameRateLimit(e){this.frameInterval=1/e}setSpeed(e){this.speed=e}setMaximumSpeed(e){this.maximumSpeed!==e&&(this.resetSimulationElapsed(),this.resetMaximumMeasurement(),e&&this.onStepsPerSecond(0)),this.maximumSpeed=e}setPaused(){this.resetSimulationElapsed(),this.resetMaximumMeasurement(),this.maximumSpeed&&this.onStepsPerSecond(0)}resetMaximumMeasurement(){this.maximumSteps=0,this.maximumElapsed=0}};function iw(e,t){return Math.max(1,Math.round(e*t))}function aw(e,t){return Math.floor(e*180*t+1e-9)}function ow(e,t){return t.turns*Math.min(1,e/t.duration)}var sw=18,cw=49,lw=5,uw=class{source;settings;drawing;wholeChunks=[];moving;reference=.01;prepared=!1;cancelled=!1;invalidMoment=null;constructor(e,t,n,r){this.source=e,this.settings=r,this.drawing=new SC(e,t,n,{...r,directOutput:r.content===`particles`,fitForTurns:!0}),r.content===`particles`&&(this.moving=new wC(e,r,()=>this.cancelled))}get canvas(){return this.drawing.canvas}async prepare(e){if(!this.parameterAnimation().changes.length)await this.prepareUnchanged(e);else{if(this.settings.content===`particles`){let t={...this.source,parameters:this.parametersAt(0)};await this.moving.prepare(t,e=>this.drawing.particleRgb(e)),await this.prepareFit(e)}else await this.prepareChangingWhole(e);eh(this.cancelled),await this.renderFrame(0,void 0),this.prepared=!0}}async renderFrame(e,t){eh(this.cancelled);let n=function(e,t){return e/t}(e,this.settings.fps);this.drawing.setCameraTurns(ow(n,this.settings)),this.moving&&(await this.moving.advanceTo(this.source,aw(n,this.settings.speed),e=>{let t=aw(this.settings.duration,this.settings.speed);return this.parametersAt(xh(e,t))}),this.moving.invalid&&this.invalidMoment===null&&(this.invalidMoment=n)),this.drawing.beginFrame();let r=this.moving?this.moving.chunks():this.wholeChunks;if(!this.moving&&this.parameterAnimation().changes.length>0){let t=await TC(this.source,this.parametersAt(this.frameProgress(e)),this.settings,e=>this.drawing.particleRgb(e),()=>this.cancelled);r=t.chunks,(t.invalidRatio>.8||t.pointSpan<1e-6)&&this.invalidMoment===null&&(this.invalidMoment=n)}let i=performance.now();for(let e of r)for(let t of dw(e,this.settings.trajectory===`lines`?gC:1/0))eh(this.cancelled),this.drawing.draw(t),performance.now()-i>=sw&&(await th(),i=performance.now());this.moving&&this.drawing.drawHeads(this.moving.heads()),this.reference=await this.drawing.endFrame(this.prepared||e>0||this.parameterAnimation().changes.length>0?this.reference:void 0),t?.(e)}takeInvalidMoment(){return this.invalidMoment}cancel(){this.cancelled=!0}dispose(){this.cancel(),this.drawing.dispose(),this.wholeChunks.length=0}async prepareWhole(e){let t=new vC(this.source,this.settings.particles,this.settings.pointsPerParticle,yf[this.source.attractor].derivative),n=-1;for(;!t.done;){eh(this.cancelled);let r=t.next(this.source,e=>this.drawing.particleRgb(e));r&&r.length>0&&this.wholeChunks.push({points:r.points.slice(0,r.length*3),colors:r.colors.slice(0,r.length*3),length:r.length});let i=Math.round(t.progress*100);i!==n&&(e?.(i),n=i),await th()}}async prepareUnchanged(e){this.settings.content===`particles`?(await this.moving.prepare(this.source,e=>this.drawing.particleRgb(e)),e?.(100)):await this.prepareWhole(e),eh(this.cancelled),this.drawing.fitCameraToChunks(this.moving?this.moving.chunks():this.wholeChunks),await this.renderFrame(0,void 0),this.prepared=!0}async prepareFit(e){let t=[],n=this.moving?new wC(this.source,this.settings,()=>this.cancelled):void 0;if(n){let e={...this.source,parameters:this.parametersAt(0)};await n.prepare(e,e=>this.drawing.particleRgb(e))}for(let r=0;r<cw;r++){let i=r/48,a=Math.max(0,(r-1)/48),o=Math.min(1,(r+1)/48),s;n?(await n.advanceTo(this.source,aw(i*this.settings.duration,this.settings.speed),e=>this.parametersAt(xh(e,aw(this.settings.duration,this.settings.speed)))),s=n.chunks(),s.push({points:n.heads(),colors:new Float32Array(n.heads().length),length:this.settings.particles})):s=(await TC(this.source,this.parametersAt(i),this.settings,e=>this.drawing.particleRgb(e),()=>this.cancelled)).chunks;let c=[a,i,o].map(e=>ow(e*this.settings.duration,this.settings));t.push({chunks:[this.drawing.sampleCameraFitChunks(s,c)],turns:c}),e?.(Math.round((r+1)/cw*60))}this.drawing.fitCameraToTemporalSamples(t),this.moving&&e?.(100)}async prepareChangingWhole(e){await this.prepareFit(e);let t=[];this.drawing.setCameraTurns(0);for(let n=0;n<lw;n++){let r=await TC(this.source,this.parametersAt(n/4),this.settings,e=>this.drawing.particleRgb(e),()=>this.cancelled);await this.drawChunks(r.chunks),t.push(await this.drawing.endFrame()),e?.(60+Math.round((n+1)/lw*40))}this.reference=Math.max(...t,.01)}async drawChunks(e){this.drawing.beginFrame();for(let t of e)eh(this.cancelled),this.drawing.draw(t),await th()}parameterAnimation(){return this.settings.parameterAnimations[this.source.attractor]}parametersAt(e){return bh(this.source.parameters,this.parameterAnimation(),e)}frameProgress(e){return xh(e,iw(this.settings.duration,this.settings.fps))}};function dw(e,t){if(e.length<=t)return[e];let n=[];for(let r=0;r<e.length;r+=t){let i=Math.min(t,e.length-r);n.push({points:e.points.subarray(r*3,(r+i)*3),colors:e.colors.subarray(r*3,(r+i)*3),length:i})}return n}function fw(e){return e instanceof Em}function pw(e){return iw(e.duration,e.fps)}var mw=`strange-attractors:animation`,hw=[`particles`,`attractor`],gw=[`1080p`,`4k`,`square`,`vertical`,`custom`];function _w(e){return typeof e==`number`&&Number.isFinite(e)}function vw(e){return _w(e)&&Number.isInteger(e)&&e>=1}function yw(e){return _w(e)&&e>0}function bw(e){return{content:`particles`,duration:10,fps:30,sizePreset:`1080p`,width:1920,height:1080,turns:1,speed:e.maximumSpeed?1:e.speed,particles:e.particles,tail:e.tail,pointsPerParticle:2e4,trajectory:e.trajectory,brightness:1,parameterAnimations:yh()}}function xw(e,t){let n=bw(t);return typeof e!=`object`||!e||Array.isArray(e)?n:{content:hw.includes(e.content)?e.content:n.content,duration:vw(e.duration)?e.duration:n.duration,fps:e.fps===60?60:30,sizePreset:gw.includes(e.sizePreset)?e.sizePreset:n.sizePreset,width:vw(e.width)?e.width:n.width,height:vw(e.height)?e.height:n.height,turns:_w(e.turns)?e.turns:n.turns,speed:yw(e.speed)?e.speed:n.speed,particles:vw(e.particles)?e.particles:n.particles,tail:vw(e.tail)?e.tail:n.tail,pointsPerParticle:vw(e.pointsPerParticle)?e.pointsPerParticle:n.pointsPerParticle,trajectory:dm(e.trajectory)?e.trajectory:n.trajectory,brightness:yw(e.brightness)?e.brightness:n.brightness,parameterAnimations:function(e){let t=yh();if(!Th(e))return t;for(let n of _f){let r=e[n];if(!Th(r))continue;let i=new Set,a=[];if(Array.isArray(r.changes))for(let e of r.changes)Th(e)&&typeof e.key==`string`&&e.key.length>0&&!i.has(e.key)&&wh(e.from)&&wh(e.to)&&Ch(n,e.key)&&(i.add(e.key),a.push({key:e.key,from:e.from,to:e.to}));t[n]={changes:a,course:r.course===`one-way`?`one-way`:`round-trip`,smooth:typeof r.smooth!=`boolean`||r.smooth}}return t}(e.parameterAnimations)}}function Sw(e){let t=e.width,n=e.height;switch(e.sizePreset){case`1080p`:t=1920,n=1080;break;case`4k`:t=3840,n=2160;break;case`square`:n=t=1080;break;case`vertical`:t=1080,n=1920}return[Cw(t),Cw(n)]}function Cw(e){return Math.max(2,Math.round(e/2)*2)}function ww(e,t){let n=V(null),r=V(null),i=V(null),a=V(null),o=V(null),s=ir(function(e){try{let t=localStorage.getItem(mw);return xw(t===null?null:JSON.parse(t),e)}catch{return bw(e)}}({particles:e.particleCount,tail:e.tail,trajectory:e.trajectory,speed:e.speed,maximumSpeed:e.maximumSpeed})),c=function(){try{let e=localStorage.getItem(mw);if(e===null)return!1;let t=JSON.parse(e);return typeof t==`object`&&!!t&&!Array.isArray(t)}catch{return!1}}(),l=V(`idle`),u=Tl(()=>[`preparing`,`previewing`,`encoding`,`cancelling`].includes(l.value)),d=V(0),f=V(0),p=Tl(()=>pw(s)),m=V(``),h=V(``),g=V(null),_=V(``),v=V(`lorenz`),y=V({}),b=V(0),x=V(null),S=V(!1),C=null,w=null,T=0,E=!1,D=null,O=-1;ea(s,()=>{(function(e){try{localStorage.setItem(mw,JSON.stringify(e))}catch{}})({...s}),l.value===`done`&&ne(),ae()},{deep:!0});let k=Tl(()=>Sw(s)),A=Tl(()=>`${k.value[0]}×${k.value[1]}`),j=Tl(()=>function(e){let t=[`B`,`KB`,`MB`,`GB`],n=e,r=0;for(;n>=1024&&r<t.length-1;)n/=1024,r++;return`${n.toFixed(r===0?0:1)} ${t[r]}`}(g.value?.blob.size??0)),M=Tl(()=>s.parameterAnimations[v.value]),N=Tl(()=>function(e,t){return e===`custom`?Object.entries(t).filter(([e])=>e!==`__dimensions`).sort((e,t)=>Number(t[1]!==0)-Number(e[1]!==0)||e[0].localeCompare(t[0])).map(([e,t])=>Sh(e,t)):yf[e].spec.map(e=>({...e,custom:!1}))}(v.value,y.value));function P(){te(),r.value?.close()}async function ee(n){ae(),ne();let r=e.getSource();if(!r){h.value=Y(`The simulation is not ready yet.`),l.value=`error`;return}let[i,c]=n===`previewing`?mh(Sw(s)):Sw(s),u=++T;S.value=!1,l.value=n,t(!0);let f=performance.now();try{C=new uw(r,i,c,{...s}),a.value?.replaceChildren(C.canvas),n===`encoding`&&(w=await ch.create({canvas:C.canvas,width:i,height:c,fps:s.fps,cancelled:()=>S.value})),l.value=`preparing`,await C.prepare(e=>{d.value=e}),l.value=n;for(let e=0;e<pw(s)&&!S.value;e++)await C.renderFrame(e),x.value=C.takeInvalidMoment(),n===`encoding`&&await w.addFrame(e),n===`previewing`&&await hh(e,f,s.fps),se(e+1,f),e%2==0&&await th();if(S.value){l.value=`idle`;return}if(n===`encoding`){let e=await w.finish(),t=w.extension;g.value={blob:e,extension:t,fileName:`${r.attractor}-${i}x${c}-${s.duration}s.${t}`},_.value=URL.createObjectURL(e),l.value=`done`,d.value=100,await ui(),await o.value?.play()}else l.value=`idle`}catch(e){fw(e)||S.value?l.value=`cancelling`:(h.value=ph(e),l.value=`error`)}finally{u===T&&(await w?.cancel(),w=null,C?.dispose(),C=null,t(!1),l.value===`cancelling`&&(l.value=`idle`))}}function te(){[`preparing`,`previewing`,`encoding`].includes(l.value)&&(S.value=!0,l.value=`cancelling`,C?.cancel(),D?.cancel(),w?.cancel(),m.value=``,t(!1))}function ne(){o.value?.pause(),_.value&&URL.revokeObjectURL(_.value),_.value=``,g.value=null,a.value?.replaceChildren(),l.value=`idle`,d.value=0,f.value=0,m.value=``,h.value=``,x.value=null}function re(){let t=e.getSource();if(!t)return;v.value=t.attractor,y.value={...t.parameters};let n=M.value.changes.filter(e=>function(e,t,n){if(e!==`custom`)return yf[e].spec.some(e=>e.key===n);let r=Number(t.__dimensions??3),i=/^(d(?:[xyzwvu]|x\d+))_(.+)$/u.exec(n);if(!i)return!1;let a=function(e){let t=[`x`,`y`,`z`,`w`,`v`,`u`].indexOf(e.slice(1));if(t>=0)return t;let n=/^dx(\d+)$/u.exec(e);return n?Number(n[1])-1:-1}(i[1]),o=function(e){if(e===`one`)return[];let t=e.includes(`*`)?e.split(`*`):/^(?:[wvu]|x(?:[4-9]|\d{2,}))$/u.test(e)?[e]:e.match(/x[23]?|y[23]?|z[23]?/gu),n=e.includes(`*`)?t?.join(`*`):t?.join(``);if(!t||n!==e)return null;let r=[];for(let e of t){let t=e[0],n=[`x`,`y`,`z`,`w`,`v`,`u`].indexOf(t),i=/^x(\d+)$/u.exec(e),a=i?Number(i[1])-1:n;if(a<0)return null;let o=i?1:Number(e.slice(1)||1);for(let e=0;e<o;e++)r.push(a)}return r.length<=3?r:null}(i[2]);return a>=0&&a<r&&o!==null&&o.every(e=>e>=0&&e<r)}(t.attractor,t.parameters,e.key));n.length!==M.value.changes.length&&(M.value.changes=n),b.value=0}function ie(e){Number.isFinite(e)&&(b.value=Math.round(Math.min(pw(s)-1,Math.max(0,e))))}function ae(){D?.dispose(),D=null,O=-1}function oe(e){let t=r.value;if(!t)return!1;let n=t.getBoundingClientRect();return e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom}function se(e,t){f.value=e,d.value=Math.round(e/pw(s)*100);let n=(performance.now()-t)/Math.max(1,e);m.value=`${Math.max(0,Math.ceil(n*(pw(s)-e)/1e3))}`}return{button:n,dialog:r,contentSelect:i,previewHost:a,video:o,settings:s,status:l,busy:u,progress:d,frame:f,totalFrames:p,estimated:m,error:h,result:g,videoUrl:_,usedSize:A,fileSize:j,openDialog:async function(){c||=(s.speed=e.maximumSpeed?1:e.speed,s.particles=e.particleCount,s.tail=e.tail,s.trajectory=e.trajectory,!0),re(),ne(),r.value?.showModal(),await ui(),i.value?.focus()},closeDialog:P,onClose:function(){T++,te(),C?.dispose(),C=null,ae(),t(!1),ne(),n.value?.focus()},onPointerDown:function(e){E=oe(e)},onClick:function(e){E&&oe(e)&&P(),E=!1},createPreview:async function(){u.value||await ee(`previewing`)},createVideo:async function(){u.value||await ee(`encoding`)},cancel:te,saveVideo:function(){let e=g.value;if(!e||!_.value)return;let t=document.createElement(`a`);t.href=_.value,t.download=e.fileName,t.click()},updateDimension:function(e,t){let n=e.target,r=Number(n.value);gh(r)?s[t]=r:n.value=String(s[t])},positiveInteger:gh,positiveNumber:_h,finiteNumber:vh,parameterAttractor:v,parameterValues:y,parameterAnimation:M,parameterSpecs:N,previewValues:Tl(()=>bh(y.value,M.value,xh(b.value,pw(s)))),previewFrame:b,invalidMoment:x,addParameter:function(e){if(M.value.changes.some(t=>t.key===e))return;let t=y.value[e]??0,n=N.value.find(t=>t.key===e),r=n?function(e,t){if(e.key===`rho`)return t<44?60:24;if(e.key===`b`&&e.label===`b`)return t>=.15&&t<.3?.16:t+.05;if(e.custom)return t===0?.1:t*1.25;let n=e.max-e.min,r=Math.abs(t-e.max)>=Math.abs(t-e.min)?1:-1;return Math.min(e.max,Math.max(e.min,t+r*n*.2))}(n,t):t===0?.1:t*1.25;M.value.changes.push({key:e,from:t,to:r})},removeParameter:function(e){M.value.changes.splice(e,1)},setParameterValue:function(e,t,n){let r=M.value.changes[e];r&&Number.isFinite(n)&&(r[t]=n)},setParameterCourse:function(e){M.value.course=e},setParameterSmooth:function(e){M.value.smooth=e},setPreviewFrame:ie,seekPreview:async function(n){if(u.value)return;let r=e.getSource();if(r){re(),ie(n),ne(),function(e){D&&s.content===`particles`&&e<O&&ae()}(b.value),l.value=`previewing`,t(!0);try{D||(D=new uw(r,...mh(Sw(s)),{...s}),a.value?.replaceChildren(D.canvas),await D.prepare(e=>{d.value=e})),a.value?.replaceChildren(D.canvas),await D.renderFrame(b.value),O=b.value,x.value=D.takeInvalidMoment(),l.value=`idle`}catch(e){fw(e)?l.value=`idle`:(h.value=ph(e),l.value=`error`),ae()}finally{t(!1)}}}}}function Tw(e){let t=Math.floor(e/60),n=Math.floor(e%60);return`${t}:${String(n).padStart(2,`0`)}`}function Ew(e){let t=e.trim().replace(`,`,`.`);if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i.test(t))return null;let n=Number(t);return Number.isFinite(n)?n:null}var eT={class:`slider-control`},tT={class:`lv`},nT=[`for`],rT=[`id`,`aria-label`,`aria-valuenow`,`disabled`,`value`],iT=[`id`,`aria-label`,`min`,`max`,`step`,`value`,`disabled`],aT=ua({__name:`RangeSlider`,props:{id:{},label:{},modelValue:{},min:{},max:{},step:{},defaultValue:{},integer:{type:Boolean},logarithmic:{type:Boolean},disabled:{type:Boolean},isValid:{type:Function}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=e,r=t,i=V(!1),a=V(``),o=V(null),s=Tl(()=>i.value?a.value:function(){if(n.integer)return String(n.modelValue);if(n.modelValue===n.defaultValue)return l(n.modelValue);let e=l(n.modelValue);return Number(e)===n.modelValue?e:String(n.modelValue)}()),c=Tl(()=>n.logarithmic?Math.log10(Math.min(n.max,Math.max(n.min,n.modelValue))):n.modelValue);function l(e){let t=Math.abs(e);return t>=100?e.toFixed(0):t>=10?e.toFixed(1):t>=1?e.toFixed(2):t>=.01?e.toFixed(3):e.toFixed(4)}function u(){let e=Ew(a.value);return e!==null&&n.isValid(e)?e:null}function d(){a.value=String(n.modelValue)}async function f(){i.value=!0,a.value=String(n.modelValue),await ui(),o.value?.select()}async function p(){let e=u();e===null||e===n.modelValue?d():(r(`update:modelValue`,e),await ui(),n.modelValue===e?a.value=String(e):d())}async function m(){await p(),i.value=!1,d()}function h(e,t){e.preventDefault();let r=u()??n.modelValue,i=Number((r+t*n.step).toPrecision(15));a.value=String(i)}function g(e){e.key===`Enter`?(e.preventDefault(),p()):e.key===`Escape`?(d(),o.value?.blur()):e.key===`ArrowUp`?h(e,1):e.key===`ArrowDown`&&h(e,-1)}function _(e){let t=Number(e.target.value),i=n.logarithmic?Number((10**t).toPrecision(4)):t;r(`update:modelValue`,i)}return ea(()=>n.modelValue,()=>{i.value||d()}),(t,n)=>(W(),G(`div`,eT,[K(`div`,tT,[K(`label`,{for:e.id},B(e.label),9,nT),K(`input`,{id:`${e.id}-value`,ref_key:`field`,ref:o,class:`control-value`,type:`text`,inputmode:`decimal`,role:`spinbutton`,"aria-label":e.label,"aria-valuenow":e.modelValue,disabled:e.disabled,value:s.value,onFocus:f,onInput:n[0]||=e=>a.value=e.target.value,onKeydown:g,onBlur:m},null,40,rT)]),K(`input`,{id:e.id,type:`range`,"aria-label":e.label,min:e.logarithmic?Math.log10(e.min):e.min,max:e.logarithmic?Math.log10(e.max):e.max,step:e.logarithmic?.001:e.step,value:c.value,disabled:e.disabled,onInput:_},null,40,iT)]))}}),oT={class:`trajectory-control`},sT=[`name`,`checked`],cT=[`name`,`checked`],lT=ua({__name:`TrajectoryMode`,props:{modelValue:{},name:{}},emits:[`update:modelValue`],setup(e,{emit:t}){let n=t;function r(e){return e.target.value}return(t,i)=>(W(),G(`fieldset`,oT,[K(`legend`,null,B(H(Y)(`Trajectories`)),1),K(`label`,null,[K(`input`,{type:`radio`,name:e.name,value:`lines`,checked:e.modelValue===`lines`,onChange:i[0]||=e=>n(`update:modelValue`,r(e))},null,40,sT),K(`span`,null,B(H(Y)(`Lines`)),1)]),K(`label`,null,[K(`input`,{type:`radio`,name:e.name,value:`points`,checked:e.modelValue===`points`,onChange:i[1]||=e=>n(`update:modelValue`,r(e))},null,40,cT),K(`span`,null,B(H(Y)(`Points`)),1)])]))}}),uT={class:`parameter-animation`},dT={class:`parameter-animation__heading`},fT=[`disabled`],pT={key:0,class:`parameter-animation__picker`},mT={for:`animation-parameter-choice`},hT={value:``},gT=[`value`],_T={key:0,value:`__custom__`},vT={key:0,class:`coefficient-picker`},yT=[`value`],bT={value:0},xT=[`value`],ST=[`onUpdate:modelValue`],CT=[`value`],wT=[`disabled`],TT={class:`parameter-animation__line-title`},ET=[`disabled`,`aria-label`,`onClick`],eE={class:`parameter-animation__values`},tE={class:`render-field`,for:`animation-parameter-course`},nE=[`value`,`disabled`],rE={value:`one-way`},iE={value:`round-trip`},aE={class:`parameter-animation__check`},oE=[`checked`,`disabled`],sE={class:`parameter-animation__preview`},cE={class:`parameter-animation__preview-label`},lE={for:`animation-preview-moment`},uE={for:`animation-preview-moment`},dE=[`value`,`max`,`disabled`],fE=ua({__name:`ParameterAnimationControls`,props:{animation:{},specs:{},parameters:{},custom:{type:Boolean},disabled:{type:Boolean},previewFrame:{},totalFrames:{},previewValues:{}},emits:[`add`,`remove`,`from`,`to`,`course`,`smooth`,`preview`,`seek`],setup(e,{emit:t}){let n=e,r=t,i=V(!1),a=V(``),o=V(0),s=V(1),c=V([0,0,0]),l=Tl(()=>n.specs.filter(e=>!n.animation.changes.some(t=>t.key===e.key))),u=Tl(()=>df(n.parameters)),d=Tl(()=>c.value.slice(0,s.value));function f(){let e=l.value.find(e=>e.key===a.value);!e&&a.value===`__custom__`&&n.custom&&(e=function(e,t,n){let r=af(e,rf(t).key);return Sh(r,n[r]??0)}(o.value,d.value,n.parameters)),e&&!n.animation.changes.some(t=>t.key===e.key)&&(r(`add`,e.key),a.value=``,i.value=!1)}function p(e){return n.specs.find(t=>t.key===e)??{key:e,label:e,min:-1,max:1,step:.01,defaultValue:n.parameters[e]??0,custom:!0}}function m(e){r(`course`,e.target.value)}function h(e){let t=Number(e.target.value);r(`seek`,t)}function g(e){r(`preview`,Number(e.target.value))}let _=e=>Number.isFinite(e);return(t,n)=>(W(),G(`section`,uT,[K(`div`,dT,[K(`h3`,null,B(H(Y)(`Parameter changes`)),1),K(`button`,{type:`button`,disabled:e.disabled,onClick:n[0]||=e=>i.value=!i.value},B(H(Y)(`Add parameter`)),9,fT)]),i.value?(W(),G(`div`,pT,[K(`label`,mT,B(H(Y)(`Parameter`)),1),Si(K(`select`,{id:`animation-parameter-choice`,"onUpdate:modelValue":n[1]||=e=>a.value=e},[K(`option`,hT,B(H(Y)(`Choose a parameter`)),1),(W(!0),G(U,null,co(l.value,e=>(W(),G(`option`,{key:e.key,value:e.key},B(e.label),9,gT))),128)),e.custom?(W(),G(`option`,_T,B(H(Y)(`Other coefficient…`)),1)):J(``,!0)],512),[[vd,a.value]]),a.value===`__custom__`?(W(),G(`div`,vT,[K(`label`,null,[K(`span`,null,B(H(Y)(`Equation`)),1),Si(K(`select`,{"onUpdate:modelValue":n[2]||=e=>o.value=e},[(W(!0),G(U,null,co(u.value,e=>(W(),G(`option`,{key:e,value:e-1},` d`+B(H(tf)(e-1)),9,yT))),128))],512),[[vd,o.value,void 0,{number:!0}]])]),K(`label`,null,[K(`span`,null,B(H(Y)(`Degree`)),1),Si(K(`select`,{"onUpdate:modelValue":n[3]||=e=>s.value=e},[K(`option`,bT,B(H(Y)(`Constant`)),1),(W(),G(U,null,co(3,e=>K(`option`,{key:e,value:e},B(e),9,xT)),64))],512),[[vd,s.value,void 0,{number:!0}]])]),(W(!0),G(U,null,co(s.value,e=>(W(),G(`label`,{key:e},[K(`span`,null,B(H(Y)(`Factor`))+` `+B(e),1),Si(K(`select`,{"onUpdate:modelValue":t=>c.value[e-1]=t},[(W(!0),G(U,null,co(u.value,e=>(W(),G(`option`,{key:e,value:e-1},B(H(tf)(e-1)),9,CT))),128))],8,ST),[[vd,c.value[e-1],void 0,{number:!0}]])]))),128))])):J(``,!0),K(`button`,{type:`button`,disabled:!a.value,onClick:f},B(H(Y)(`Add`)),9,wT)])):J(``,!0),(W(!0),G(U,null,co(e.animation.changes,(t,n)=>{var i;return W(),G(`div`,{key:t.key,class:`parameter-animation__line`},[K(`div`,TT,[K(`strong`,null,B(p(t.key).label),1),K(`span`,null,B((i=e.previewValues[t.key]??t.from,Number.isFinite(i)?String(Number(i.toPrecision(5))):`—`)),1),K(`button`,{type:`button`,disabled:e.disabled,"aria-label":H(Y)(`Remove parameter`),onClick:e=>r(`remove`,n)},B(H(Y)(`Remove`)),9,ET)]),K(`div`,eE,[q(aT,{id:`animation-parameter-${n}-from`,label:H(Y)(`From`),"model-value":t.from,min:p(t.key).min,max:p(t.key).max,step:p(t.key).step,"default-value":e.parameters[t.key]??t.from,"is-valid":_,disabled:e.disabled,"onUpdate:modelValue":e=>r(`from`,n,e)},null,8,[`id`,`label`,`model-value`,`min`,`max`,`step`,`default-value`,`disabled`,`onUpdate:modelValue`]),q(aT,{id:`animation-parameter-${n}-to`,label:H(Y)(`To`),"model-value":t.to,min:p(t.key).min,max:p(t.key).max,step:p(t.key).step,"default-value":p(t.key).defaultValue,"is-valid":_,disabled:e.disabled,"onUpdate:modelValue":e=>r(`to`,n,e)},null,8,[`id`,`label`,`model-value`,`min`,`max`,`step`,`default-value`,`disabled`,`onUpdate:modelValue`])])])}),128)),K(`label`,tE,[K(`span`,null,B(H(Y)(`Course`)),1),K(`select`,{id:`animation-parameter-course`,value:e.animation.course,disabled:e.disabled,onChange:m},[K(`option`,rE,B(H(Y)(`One way`)),1),K(`option`,iE,B(H(Y)(`There and back`)),1)],40,nE)]),K(`label`,aE,[K(`input`,{type:`checkbox`,checked:e.animation.smooth,disabled:e.disabled,onChange:n[4]||=e=>r(`smooth`,e.target.checked)},null,40,oE),K(`span`,null,B(H(Y)(`Smooth acceleration and braking`)),1)]),K(`div`,sE,[K(`div`,cE,[K(`label`,lE,B(H(Y)(`Preview moment`)),1),K(`output`,uE,B(e.previewFrame+1)+` / `+B(e.totalFrames),1)]),K(`input`,{class:`parameter-animation__moment-range`,type:`range`,id:`animation-preview-moment`,value:e.previewFrame,min:`0`,max:Math.max(0,e.totalFrames-1),disabled:e.disabled,onInput:g,onChange:h},null,40,dE)])]))}}),pE=[`disabled`,`title`],mE={class:`settings-dialog__header`},hE={id:`animation-title`},gE=[`aria-label`],_E={class:`render-dialog__body animation-dialog__body`},vE={class:`animation-dialog__settings`},yE=[`disabled`],bE={class:`render-field`,for:`animation-content`},xE={value:`particles`},SE={value:`attractor`},CE={class:`render-field`,for:`animation-fps`},wE={class:`render-field`,for:`animation-size`},TE={value:`1080p`},EE={value:`4k`},eD={value:`square`},tD={value:`vertical`},nD={value:`custom`},rD={key:0,class:`render-dimensions`},iD=[`value`],aD=[`value`],oD={class:`animation-used-size`},sD={key:0,class:`render-progress`,"aria-live":`polite`},cD={class:`render-progress__label`},lD=[`value`],uD={key:1,class:`animation-result`},dD=[`src`],fD={key:2,class:`render-error`,role:`alert`},pD={key:3,class:`render-error`,role:`status`},mD={class:`render-actions`},hD=[`disabled`],gD=[`disabled`],_D=ua({__name:`AnimationDialog`,props:{particleCount:{},tail:{},trajectory:{},speed:{},maximumSpeed:{type:Boolean},view:{},getSource:{type:Function}},emits:[`suspend`],setup(e,{emit:t}){let n=t,{button:r,dialog:i,contentSelect:a,previewHost:o,video:s,settings:c,status:l,busy:u,progress:d,frame:f,totalFrames:p,estimated:m,error:h,result:g,videoUrl:_,usedSize:v,fileSize:y,openDialog:b,closeDialog:x,onClose:S,onPointerDown:C,onClick:w,createPreview:T,createVideo:E,cancel:D,saveVideo:O,updateDimension:k,positiveInteger:A,positiveNumber:j,finiteNumber:M,parameterAttractor:N,parameterValues:P,parameterAnimation:ee,parameterSpecs:te,previewValues:ne,previewFrame:re,invalidMoment:ie,addParameter:ae,removeParameter:oe,setParameterValue:se,setParameterCourse:ce,setParameterSmooth:le,setPreviewFrame:ue,seekPreview:de}=ww(e,e=>n(`suspend`,e)),F=function(e){let t=V(null);return ea(e,async e=>{e&&(await ui(),t.value?.scrollIntoView({block:`nearest`}))}),t}(g);return(t,n)=>(W(),G(U,null,[K(`button`,{ref_key:`button`,ref:r,class:`render-button`,type:`button`,"aria-haspopup":`dialog`,disabled:e.view!==`3d`,title:e.view===`3d`?void 0:H(Y)(`Video is available in 3D view only.`),onClick:n[0]||=(...e)=>H(b)&&H(b)(...e)},B(H(Y)(`Animation`)),9,pE),K(`dialog`,{ref_key:`dialog`,ref:i,class:`settings-dialog render-dialog animation-dialog`,"aria-labelledby":`animation-title`,onPointerdown:n[21]||=(...e)=>H(C)&&H(C)(...e),onClick:n[22]||=(...e)=>H(w)&&H(w)(...e),onClose:n[23]||=(...e)=>H(S)&&H(S)(...e)},[K(`div`,mE,[K(`h2`,hE,B(H(Y)(`Animation`)),1),K(`button`,{class:`settings-dialog__close`,type:`button`,"aria-label":H(Y)(`Close animation`),onClick:n[1]||=(...e)=>H(x)&&H(x)(...e)},` × `,8,gE)]),K(`div`,_E,[K(`div`,vE,[K(`fieldset`,{class:`render-settings`,disabled:H(u)},[K(`label`,bE,[K(`span`,null,B(H(Y)(`Content`)),1),Si(K(`select`,{id:`animation-content`,ref_key:`contentSelect`,ref:a,"onUpdate:modelValue":n[2]||=e=>H(c).content=e},[K(`option`,xE,B(H(Y)(`Moving particles`)),1),K(`option`,SE,B(H(Y)(`Whole attractor`)),1)],512),[[vd,H(c).content]])]),q(aT,{id:`animation-duration`,label:H(Y)(`Duration in seconds`),"model-value":H(c).duration,min:1,max:120,step:1,"default-value":10,integer:``,"is-valid":H(A),"onUpdate:modelValue":n[3]||=e=>H(c).duration=e},null,8,[`label`,`model-value`,`is-valid`]),K(`label`,CE,[K(`span`,null,B(H(Y)(`Frames per second`)),1),Si(K(`select`,{id:`animation-fps`,"onUpdate:modelValue":n[4]||=e=>H(c).fps=e},[...n[24]||=[K(`option`,{value:30},`30`,-1),K(`option`,{value:60},`60`,-1)]],512),[[vd,H(c).fps,void 0,{number:!0}]])]),K(`label`,wE,[K(`span`,null,B(H(Y)(`Size`)),1),Si(K(`select`,{id:`animation-size`,"onUpdate:modelValue":n[5]||=e=>H(c).sizePreset=e},[K(`option`,TE,B(H(Y)(`Full HD 1920×1080`)),1),K(`option`,EE,B(H(Y)(`4K 3840×2160`)),1),K(`option`,eD,B(H(Y)(`Square 1080×1080`)),1),K(`option`,tD,B(H(Y)(`Vertical 1080×1920`)),1),K(`option`,nD,B(H(Y)(`Custom`)),1)],512),[[vd,H(c).sizePreset]])]),H(c).sizePreset===`custom`?(W(),G(`div`,rD,[K(`label`,null,[K(`span`,null,B(H(Y)(`Width`)),1),K(`input`,{type:`number`,min:`1`,value:H(c).width,onChange:n[6]||=e=>H(k)(e,`width`)},null,40,iD)]),K(`label`,null,[K(`span`,null,B(H(Y)(`Height`)),1),K(`input`,{type:`number`,min:`1`,value:H(c).height,onChange:n[7]||=e=>H(k)(e,`height`)},null,40,aD)])])):J(``,!0),K(`p`,oD,B(H(Y)(`Video size actually used:`))+` `+B(H(v)),1),q(aT,{id:`animation-turns`,label:H(Y)(`Camera turns`),"model-value":H(c).turns,min:-5,max:5,step:.25,"default-value":1,"is-valid":H(M),"onUpdate:modelValue":n[8]||=e=>H(c).turns=e},null,8,[`label`,`model-value`,`is-valid`]),H(c).content===`particles`?(W(),wc(aT,{key:1,id:`animation-speed`,label:H(Y)(`Speed of motion`),"model-value":H(c).speed,min:.1,max:100,step:.1,"default-value":e.speed,logarithmic:``,"is-valid":H(j),"onUpdate:modelValue":n[9]||=e=>H(c).speed=e},null,8,[`label`,`model-value`,`default-value`,`is-valid`])):J(``,!0),q(lT,{name:`animation-trajectory`,"model-value":H(c).trajectory,"onUpdate:modelValue":n[10]||=e=>H(c).trajectory=e},null,8,[`model-value`]),q(aT,{id:`animation-particles`,label:H(Y)(`Particles`),"model-value":H(c).particles,min:1,max:50,step:1,"default-value":e.particleCount,integer:``,"is-valid":H(A),"onUpdate:modelValue":n[11]||=e=>H(c).particles=e},null,8,[`label`,`model-value`,`default-value`,`is-valid`]),H(c).content===`particles`?(W(),wc(aT,{key:2,id:`animation-tail`,label:H(Y)(`Tail length (points)`),"model-value":H(c).tail,min:100,max:3e4,step:50,"default-value":e.tail,integer:``,"is-valid":H(A),"onUpdate:modelValue":n[12]||=e=>H(c).tail=e},null,8,[`label`,`model-value`,`default-value`,`is-valid`])):(W(),wc(aT,{key:3,id:`animation-points`,label:H(Y)(`Points per particle`),"model-value":H(c).pointsPerParticle,min:1e4,max:1e6,step:1e4,"default-value":2e4,integer:``,"is-valid":H(A),"onUpdate:modelValue":n[13]||=e=>H(c).pointsPerParticle=e},null,8,[`label`,`model-value`,`is-valid`])),q(fE,{animation:H(ee),specs:H(te),parameters:H(P),custom:H(N)===`custom`,disabled:H(u),"preview-frame":H(re),"total-frames":H(p),"preview-values":H(ne),onAdd:H(ae),onRemove:H(oe),onFrom:n[14]||=(e,t)=>H(se)(e,`from`,t),onTo:n[15]||=(e,t)=>H(se)(e,`to`,t),onCourse:H(ce),onSmooth:H(le),onPreview:H(ue),onSeek:H(de)},null,8,[`animation`,`specs`,`parameters`,`custom`,`disabled`,`preview-frame`,`total-frames`,`preview-values`,`onAdd`,`onRemove`,`onCourse`,`onSmooth`,`onPreview`,`onSeek`])],8,yE),q(aT,{id:`animation-brightness`,label:H(Y)(`Brightness`),"model-value":H(c).brightness,min:.1,max:3,step:.05,"default-value":1,"is-valid":H(j),"onUpdate:modelValue":n[16]||=e=>H(c).brightness=e},null,8,[`label`,`model-value`,`is-valid`])]),K(`div`,{ref_key:`outputColumn`,ref:F,class:`animation-dialog__output`},[H(u)&&H(l)!==`cancelling`?(W(),G(`div`,sD,[K(`div`,cD,[K(`span`,null,[rl(B(H(d))+`% · `+B(H(f))+`/`+B(H(p))+` `,1),H(m)?(W(),G(U,{key:0},[rl(` · `+B(H(Y)(`Time left:`))+` `+B(H(m))+` s `,1)],64)):J(``,!0)]),K(`button`,{type:`button`,onClick:n[17]||=(...e)=>H(D)&&H(D)(...e)},B(H(Y)(`Cancel`)),1)]),K(`progress`,{value:H(d),max:`100`},B(H(d))+`%`,9,lD)])):J(``,!0),Si(K(`div`,{ref_key:`previewHost`,ref:o,class:`render-preview`},null,512),[[du,!H(g)]]),H(g)?(W(),G(`div`,uD,[K(`video`,{ref_key:`video`,ref:s,src:H(_),controls:``,playsinline:``},null,8,dD),K(`p`,null,B(H(y)),1)])):J(``,!0),H(h)?(W(),G(`p`,fD,B(H(h)),1)):J(``,!0),H(ie)===null?J(``,!0):(W(),G(`p`,pD,B(H(Y)(`The attractor stays invalid near`))+` `+B(H(Tw)(H(ie)))+`. `,1)),K(`div`,mD,[K(`button`,{type:`button`,disabled:H(u),onClick:n[18]||=(...e)=>H(T)&&H(T)(...e)},B(H(Y)(`Preview`)),9,hD),K(`button`,{type:`button`,disabled:H(u),onClick:n[19]||=(...e)=>H(E)&&H(E)(...e)},B(H(Y)(`Create video`)),9,gD),H(g)?(W(),G(`button`,{key:0,type:`button`,onClick:n[20]||=(...e)=>H(O)&&H(O)(...e)},B(H(Y)(`Save video`)),1)):J(``,!0)])],512)])],544)],64))}}),vD=`strange-attractors:still-render`,yD=[`window`,`1080p`,`4k`,`square`,`custom`];function bD(e,t){return{sizePreset:`4k`,width:3840,height:2160,particles:e,pointsPerParticle:2e5,trajectory:t,heads:!1,brightness:1}}function xD(e){return typeof e==`number`&&Number.isFinite(e)&&Number.isInteger(e)&&e>=1}function SD(e,t,n){var r;let i=bD(t,n);return typeof e!=`object`||!e||Array.isArray(e)?i:{sizePreset:yD.includes(e.sizePreset)?e.sizePreset:i.sizePreset,width:xD(e.width)?e.width:i.width,height:xD(e.height)?e.height:i.height,particles:xD(e.particles)?e.particles:t,pointsPerParticle:xD(e.pointsPerParticle)?e.pointsPerParticle:i.pointsPerParticle,trajectory:dm(e.trajectory)?e.trajectory:n,heads:typeof e.heads==`boolean`?e.heads:i.heads,brightness:typeof(r=e.brightness)==`number`&&Number.isFinite(r)&&r>0?e.brightness:i.brightness}}var CD=class extends Error{constructor(){super(`Рендер отменён`)}},wD=0,TD=class{source;settings;drawing;started=performance.now();cancelled=!1;disposed=!1;constructor(e,t,n,r){this.source=e,this.settings=r,this.drawing=new SC(e,t,n,r)}get canvas(){return this.drawing.canvas}cancel(){this.cancelled=!0}async render(e){let t=yf[this.source.attractor],n=new vC(this.source,this.settings.particles,this.settings.pointsPerParticle,t.derivative),r=Array.from({length:this.settings.particles},(e,t)=>this.colorValue(t)),i=e=>r[e],a=this.source.camera.adjusted?0:45;for(await this.fitCamera(i,e),this.drawing.beginFrame();!n.done;){this.throwIfCancelled();let t=n.next(this.source,i);t===null||t.length===0||(this.drawing.draw(t),e({percent:a+n.progress*(95-a),elapsedMs:performance.now()-this.started})),await this.yieldFrame()}this.settings.heads&&this.drawing.drawHeads(n.heads),this.throwIfCancelled(),await this.drawing.endFrame(),e({percent:100,elapsedMs:performance.now()-this.started})}setBrightness(e){this.drawing.setBrightness(e)}toBlob(){return this.drawing.toBlob()}dispose(){this.disposed||(this.disposed=!0,this.drawing.dispose())}colorValue(e){let t=this.drawing.particleRgb(e),n=Array.from(t);return[n[0],n[1],n[2]]}async yieldFrame(){await new Promise(e=>window.setTimeout(e,wD))}async fitCamera(e,t){if(this.source.camera.adjusted)return;let n=yf[this.source.attractor],r=new vC(this.source,this.settings.particles,this.settings.pointsPerParticle,n.derivative),i=[];for(;!r.done;){this.throwIfCancelled();let n=r.next(this.source,e);n&&n.length>0&&(i=[this.drawing.sampleCameraFitChunks([...i,{points:n.points.slice(0,n.length*3),colors:n.colors.slice(0,n.length*3),length:n.length}],[0],.97)]),t({percent:r.progress*45,elapsedMs:performance.now()-this.started}),await this.yieldFrame()}this.throwIfCancelled(),this.settings.heads&&i.push({points:r.heads,colors:new Float32Array(r.heads.length),length:this.settings.particles}),this.drawing.fitCameraForStill(i)}throwIfCancelled(){if(this.cancelled||this.disposed)throw new CD}},ED=[`disabled`,`title`],eO={class:`settings-dialog__header`},tO={id:`render-title`},nO=[`aria-label`],rO={class:`render-dialog__body`},iO=[`disabled`],aO={class:`render-field`,for:`render-size`},oO=[`disabled`],sO={value:`window`},cO={value:`1080p`},lO={value:`4k`},uO={value:`square`},dO={value:`custom`},fO={key:0,class:`render-dimensions`},pO=[`value`,`disabled`],mO=[`value`,`disabled`],hO={class:`chk render-heads`},gO=[`disabled`],_O={key:0,class:`render-progress`,"aria-live":`polite`},vO={class:`render-progress__label`},yO=[`value`],bO={key:1,class:`render-error`,role:`alert`},xO={class:`render-actions`},SO=[`disabled`],CO=ua({__name:`RenderDialog`,props:{particleCount:{},trajectory:{},view:{},getSource:{type:Function}},emits:[`suspend`],setup(e,{emit:t}){let n=t,{button:r,dialog:i,sizeSelect:a,preview:o,settings:s,status:c,progress:l,elapsed:u,error:d,positiveInteger:f,positiveNumber:p,openDialog:m,closeDialog:h,onPointerDown:g,onClick:_,onClose:v,startRender:y,cancelRender:b,savePng:x,updateDimension:S,updateBrightness:C}=function(e,t){let n=V(null),r=V(null),i=V(null),a=V(null),o=ir(function(e,t){try{let n=localStorage.getItem(vD);return SD(n===null?null:JSON.parse(n),e,t)}catch{return bD(e,t)}}(e.particleCount,e.trajectory)),s=V(`idle`),c=V(0),l=V(``),u=V(``),d=V(``),f=null,p=!1;ea(o,()=>{{let e={...o};try{localStorage.setItem(vD,JSON.stringify(e))}catch{}}},{deep:!0});function m(){r.value?.close()}function h(e){let t=r.value;if(!t)return!1;let n=t.getBoundingClientRect();return e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom}function g(e){c.value=Math.round(e.percent),l.value=`${(e.elapsedMs/1e3).toFixed(1)} s`}function _(){s.value===`running`&&(f?.cancel(),c.value=0)}function v(){f?.dispose(),f=null,a.value?.replaceChildren(),s.value=`idle`,c.value=0,l.value=``,u.value=``,d.value=``}function y(e){let t=e instanceof Error?e.message:``;if(t.startsWith(`MAXIMUM_SIDE:`)){let e=t.slice(13);return`${Y(`The graphics card cannot create this image. Largest possible side:`)} ${e} px`}return Y(t===`FLOAT_TARGETS_UNSUPPORTED`?`This graphics card does not support floating-point render targets.`:`The picture could not be rendered. Please reduce its size or particle count.`)}return{button:n,dialog:r,sizeSelect:i,preview:a,settings:o,status:s,progress:c,elapsed:l,error:u,positiveInteger:e=>Number.isFinite(e)&&Number.isInteger(e)&&e>=1,positiveNumber:e=>Number.isFinite(e)&&e>0,openDialog:async function(){v(),r.value?.showModal(),await ui(),i.value?.focus()},closeDialog:m,onPointerDown:function(e){p=h(e)},onClick:function(e){p&&h(e)&&m(),p=!1},onClose:function(){_(),v(),n.value?.focus()},startRender:async function(){if(s.value===`running`)return;v();let n=e.getSource();if(!n){u.value=Y(`The simulation is not ready yet.`),s.value=`error`;return}let[r,i]=function(e,t,n){switch(e.sizePreset){case`window`:return[Math.max(1,t),Math.max(1,n)];case`1080p`:return[1920,1080];case`4k`:return[3840,2160];case`square`:return[4096,4096];case`custom`:return[e.width,e.height]}}(o,n.windowWidth,n.windowHeight);s.value=`running`,t(!0);try{f=new TD(n,r,i,{...o}),await ui(),a.value?.replaceChildren(f.canvas),await f.render(g),d.value=`${n.attractor}-${r}x${i}.png`,s.value=`done`}catch(e){f?.dispose(),f=null,e instanceof CD?s.value=`idle`:(u.value=y(e),s.value=`error`)}finally{t(!1)}},cancelRender:_,savePng:async function(){if(!f)return;let e=await f.toBlob(),t=URL.createObjectURL(e),n=document.createElement(`a`);n.href=t,n.download=d.value,n.click(),URL.revokeObjectURL(t)},updateDimension:function(e,t){let n=e.target,r=Number(n.value);!Number.isInteger(r)||r<1?n.value=String(o[t]):o[t]=r},updateBrightness:function(e){o.brightness=e,f?.setBrightness(e)}}}(e,e=>n(`suspend`,e));return(t,n)=>(W(),G(U,null,[K(`button`,{ref_key:`button`,ref:r,class:`render-button`,type:`button`,"aria-haspopup":`dialog`,disabled:e.view!==`3d`,title:e.view===`3d`?void 0:H(Y)(`Rendering is available in 3D view only.`),onClick:n[0]||=(...e)=>H(m)&&H(m)(...e)},B(H(Y)(`Render`)),9,ED),K(`dialog`,{ref_key:`dialog`,ref:i,class:`settings-dialog render-dialog`,"aria-labelledby":`render-title`,onPointerdown:n[12]||=(...e)=>H(g)&&H(g)(...e),onClick:n[13]||=(...e)=>H(_)&&H(_)(...e),onClose:n[14]||=(...e)=>H(v)&&H(v)(...e)},[K(`div`,eO,[K(`h2`,tO,B(H(Y)(`Render`)),1),K(`button`,{class:`settings-dialog__close`,type:`button`,"aria-label":H(Y)(`Close render`),onClick:n[1]||=(...e)=>H(h)&&H(h)(...e)},` × `,8,nO)]),K(`div`,rO,[K(`fieldset`,{class:`render-settings`,disabled:H(c)===`running`},[K(`label`,aO,[K(`span`,null,B(H(Y)(`Size`)),1),Si(K(`select`,{id:`render-size`,ref_key:`sizeSelect`,ref:a,"onUpdate:modelValue":n[2]||=e=>H(s).sizePreset=e,disabled:H(c)===`running`},[K(`option`,sO,B(H(Y)(`Window size`)),1),K(`option`,cO,B(H(Y)(`Full HD 1920×1080`)),1),K(`option`,lO,B(H(Y)(`4K 3840×2160`)),1),K(`option`,uO,B(H(Y)(`Square 4096×4096`)),1),K(`option`,dO,B(H(Y)(`Custom`)),1)],8,oO),[[vd,H(s).sizePreset]])]),H(s).sizePreset===`custom`?(W(),G(`div`,fO,[K(`label`,null,[K(`span`,null,B(H(Y)(`Width`)),1),K(`input`,{id:`render-width`,type:`number`,min:`1`,value:H(s).width,disabled:H(c)===`running`,onChange:n[3]||=e=>H(S)(e,`width`)},null,40,pO)]),K(`label`,null,[K(`span`,null,B(H(Y)(`Height`)),1),K(`input`,{id:`render-height`,type:`number`,min:`1`,value:H(s).height,disabled:H(c)===`running`,onChange:n[4]||=e=>H(S)(e,`height`)},null,40,mO)])])):J(``,!0),q(aT,{id:`render-particles`,label:H(Y)(`Particles`),"model-value":H(s).particles,min:1,max:50,step:1,"default-value":e.particleCount,integer:``,"is-valid":H(f),"onUpdate:modelValue":n[5]||=e=>H(s).particles=e},null,8,[`label`,`model-value`,`default-value`,`is-valid`]),q(aT,{id:`render-points`,label:H(Y)(`Points per particle`),"model-value":H(s).pointsPerParticle,min:1e4,max:1e6,step:1e4,"default-value":2e5,integer:``,"is-valid":H(f),"onUpdate:modelValue":n[6]||=e=>H(s).pointsPerParticle=e},null,8,[`label`,`model-value`,`is-valid`]),q(lT,{name:`render-trajectory`,"model-value":H(s).trajectory,"onUpdate:modelValue":n[7]||=e=>H(s).trajectory=e},null,8,[`model-value`]),K(`label`,hO,[Si(K(`input`,{"onUpdate:modelValue":n[8]||=e=>H(s).heads=e,type:`checkbox`,disabled:H(c)===`running`},null,8,gO),[[gd,H(s).heads]]),rl(` `+B(H(Y)(`Show particle heads`)),1)])],8,iO),q(aT,{id:`render-brightness`,label:H(Y)(`Brightness`),"model-value":H(s).brightness,min:.1,max:3,step:.05,"default-value":1,"is-valid":H(p),"onUpdate:modelValue":H(C)},null,8,[`label`,`model-value`,`is-valid`,`onUpdate:modelValue`]),H(c)===`running`?(W(),G(`div`,_O,[K(`div`,vO,[K(`span`,null,B(H(l))+`% · `+B(H(u)),1),K(`button`,{type:`button`,onClick:n[9]||=(...e)=>H(b)&&H(b)(...e)},B(H(Y)(`Cancel`)),1)]),K(`progress`,{value:H(l),max:`100`},B(H(l))+`%`,9,yO)])):J(``,!0),Si(K(`div`,{ref_key:`preview`,ref:o,class:`render-preview`},null,512),[[du,H(c)===`done`]]),H(d)?(W(),G(`p`,bO,B(H(d)),1)):J(``,!0),K(`div`,xO,[K(`button`,{type:`button`,disabled:H(c)===`running`,onClick:n[10]||=(...e)=>H(y)&&H(y)(...e)},B(H(Y)(`Start render`)),9,SO),H(c)===`done`?(W(),G(`button`,{key:0,type:`button`,onClick:n[11]||=(...e)=>H(x)&&H(x)(...e)},B(H(Y)(`Save PNG`)),1)):J(``,!0)])])],544)],64))}}),wO=`strange-attractors.json`;function TO(e){let t=new Blob([function(e){return JSON.stringify({format:Ep,version:1,parameters:e},null,2)}(e)],{type:`application/json`}),n=URL.createObjectURL(t),r=document.createElement(`a`);r.href=n,r.download=wO,r.click(),URL.revokeObjectURL(n)}async function EO(e){try{return ym(await e.text())}catch{return null}}var ek={key:0,class:`settings-parameters__copy-message`,role:`status`,"aria-live":`polite`},tk=[`aria-label`,`value`],nk=ua({__name:`LinkCopyControl`,props:{getLink:{type:Function}},setup(e){let t=e,n=V(``),r=V(``),i=V(null);async function a(){let e=t.getLink();n.value=``,r.value=``;try{if(!navigator.clipboard)throw Error(`Clipboard unavailable`);await navigator.clipboard.writeText(e),n.value=Y(`Link copied.`)}catch{r.value=e,await ui(),i.value?.focus(),i.value?.select()}}return(e,t)=>(W(),G(U,null,[K(`button`,{type:`button`,onClick:a},B(H(Y)(`Copy link`)),1),n.value?(W(),G(`p`,ek,B(n.value),1)):J(``,!0),r.value?(W(),G(`input`,{key:1,ref_key:`input`,ref:i,class:`settings-parameters__link`,type:`text`,readonly:``,"aria-label":H(Y)(`Link to copy`),value:r.value},null,8,tk)):J(``,!0)],64))}}),rk={class:`settings-dialog__header`},ik={id:`settings-title`},ak=[`aria-label`],ok={class:`settings-language`},sk={for:`language`},ck=[`value`],lk={value:`auto`},uk={class:`settings-frame-rate`},dk={class:`settings-option__hint`},fk={class:`settings-option`},pk={class:`settings-option__control`},mk=[`checked`],hk={class:`settings-option__hint`},gk={class:`settings-parameters`,"aria-labelledby":`parameters-title`},_k={id:`parameters-title`},vk={class:`settings-parameters__actions`},yk={key:0,class:`settings-parameters__message`,role:`alert`,"aria-live":`assertive`},bk=ua({__name:`SettingsDialog`,props:{autostart:{type:Boolean},language:{},frameRateLimit:{},getLink:{type:Function}},emits:[`update:autostart`,`update:language`,`saveParameters`,`loadParameters`,`restoreParameters`,`update:frameRateLimit`],setup(e,{emit:t}){let n=t,r=V(null),i=V(null),a=V(null),o=V(null),s=V(!1),c=!1;function l(e){let t=i.value;if(!t)return!1;let n=t.getBoundingClientRect();return e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom}async function u(){s.value=!1,i.value?.showModal(),await ui(),a.value?.focus()}function d(){i.value?.close()}function f(){r.value?.focus()}function p(e){c=l(e)}function m(e){c&&l(e)&&d(),c=!1}function h(e){n(`update:autostart`,e.target.checked)}function g(e){n(`update:language`,e.target.value)}function _(){s.value=!1,n(`saveParameters`)}function v(){o.value?.click()}async function y(e){let t=e.target,r=t.files?.[0];if(t.value=``,!r)return;let i=await EO(r);i?(s.value=!1,n(`loadParameters`,i,e=>{s.value=!e})):s.value=!0}function b(){s.value=!1,n(`restoreParameters`)}let x=e=>Number.isInteger(e)&&e>=1;return(t,c)=>(W(),G(U,null,[K(`button`,{ref_key:`settingsButton`,ref:r,class:`settings-button`,type:`button`,"aria-haspopup":`dialog`,onClick:u},B(H(Y)(`Settings`)),513),K(`dialog`,{ref_key:`dialog`,ref:i,class:`settings-dialog`,"aria-labelledby":`settings-title`,onPointerdown:p,onClick:m,onClose:f},[K(`div`,rk,[K(`h2`,ik,B(H(Y)(`Settings`)),1),K(`button`,{class:`settings-dialog__close`,type:`button`,"aria-label":H(Y)(`Close settings`),onClick:d},` × `,8,ak)]),K(`div`,ok,[K(`label`,sk,B(H(Y)(`Language`)),1),K(`select`,{id:`language`,value:e.language,onChange:g},[K(`option`,lk,B(H(Y)(`Auto (browser language)`)),1),c[1]||=K(`option`,{value:`en`},`English`,-1),c[2]||=K(`option`,{value:`ru`},`Русский`,-1)],40,ck)]),K(`div`,uk,[q(aT,{id:`frame-rate-limit`,label:H(Y)(`Frame rate limit (FPS)`),"model-value":e.frameRateLimit,min:10,max:240,step:1,"default-value":60,integer:``,"is-valid":x,"onUpdate:modelValue":c[0]||=e=>n(`update:frameRateLimit`,e)},null,8,[`label`,`model-value`]),K(`span`,dk,B(H(Y)(`The browser cannot draw more frames than the display shows.`)),1)]),K(`label`,fk,[K(`span`,pk,[K(`input`,{ref_key:`autostartInput`,ref:a,type:`checkbox`,checked:e.autostart,onChange:h},null,40,mk),K(`span`,null,B(H(Y)(`Autostart`)),1)]),K(`span`,hk,B(H(Y)(`Starts the simulation automatically the next time the page opens.`)),1)]),K(`section`,gk,[K(`h3`,_k,B(H(Y)(`Parameters`)),1),K(`div`,vk,[K(`button`,{type:`button`,onClick:_},B(H(Y)(`Save to file`)),1),K(`button`,{type:`button`,onClick:v},B(H(Y)(`Load from file`)),1),K(`button`,{type:`button`,onClick:b},B(H(Y)(`Restore defaults`)),1),q(nk,{"get-link":e.getLink},null,8,[`get-link`])]),K(`input`,{ref_key:`fileInput`,ref:o,class:`settings-parameters__file`,type:`file`,accept:`.json,application/json`,onChange:y},null,544),s.value?(W(),G(`p`,yk,B(H(Y)(`The parameter file is invalid and was not loaded.`)),1)):J(``,!0)])],544)],64))}}),xk={class:`viewer-dialog-actions`},Sk=ua({__name:`ViewerDialogs`,props:{autostart:{type:Boolean},language:{},frameRateLimit:{},particleCount:{},tail:{},speed:{},maximumSpeed:{type:Boolean},trajectory:{},view:{},getRenderSource:{type:Function},getLink:{type:Function}},emits:[`update:autostart`,`update:language`,`saveParameters`,`loadParameters`,`restoreParameters`,`update:frameRateLimit`,`suspendRender`],setup(e,{emit:t}){let n=t;return(t,r)=>(W(),G(U,null,[q(bk,{autostart:e.autostart,language:e.language,"frame-rate-limit":e.frameRateLimit,"get-link":e.getLink,"onUpdate:autostart":r[0]||=e=>n(`update:autostart`,e),"onUpdate:language":r[1]||=e=>n(`update:language`,e),onSaveParameters:r[2]||=e=>n(`saveParameters`),onLoadParameters:r[3]||=(e,t)=>n(`loadParameters`,e,t),onRestoreParameters:r[4]||=e=>n(`restoreParameters`),"onUpdate:frameRateLimit":r[5]||=e=>n(`update:frameRateLimit`,e)},null,8,[`autostart`,`language`,`frame-rate-limit`,`get-link`]),K(`div`,xk,[q(CO,{"particle-count":e.particleCount,trajectory:e.trajectory,view:e.view,"get-source":e.getRenderSource,onSuspend:r[6]||=e=>n(`suspendRender`,e)},null,8,[`particle-count`,`trajectory`,`view`,`get-source`]),q(_D,{"particle-count":e.particleCount,tail:e.tail,trajectory:e.trajectory,speed:e.speed,"maximum-speed":e.maximumSpeed,view:e.view,"get-source":e.getRenderSource,onSuspend:r[7]||=e=>n(`suspendRender`,e)},null,8,[`particle-count`,`tail`,`trajectory`,`speed`,`maximum-speed`,`view`,`get-source`])])],64))}}),Ck={class:`palette-color-control`},wk=[`value`,`aria-label`],Tk=[`value`,`aria-label`],Ek={class:`palette-color-control__actions`},eA=[`disabled`,`aria-label`],tA=[`disabled`,`aria-label`],nA=[`disabled`,`aria-label`],rA=ua({__name:`ColorField`,props:{color:{},index:{},first:{type:Boolean},last:{type:Boolean},removable:{type:Boolean}},emits:[`change`,`move`,`remove`],setup(e,{emit:t}){let n=e,r=t;function i(e){let t=e.target,i=up(t.value);i?(t.value=i,r(`change`,i)):t.value=n.color}function a(e){r(`change`,e.target.value)}return(t,n)=>(W(),G(`div`,Ck,[K(`input`,{class:`palette-color-control__picker`,type:`color`,value:e.color,"aria-label":H(Y)(`Choose colour`),onInput:a},null,40,wk),K(`input`,{class:`palette-color-control__hex`,type:`text`,value:e.color,"aria-label":H(Y)(`Hex colour`),spellcheck:`false`,onChange:i},null,40,Tk),K(`div`,Ek,[K(`button`,{type:`button`,disabled:e.first,"aria-label":H(Y)(`Move colour up`),onClick:n[0]||=e=>r(`move`,-1)},` ↑ `,8,eA),K(`button`,{type:`button`,disabled:e.last,"aria-label":H(Y)(`Move colour down`),onClick:n[1]||=e=>r(`move`,1)},` ↓ `,8,tA),K(`button`,{type:`button`,disabled:!e.removable,"aria-label":H(Y)(`Remove colour`),onClick:n[2]||=e=>r(`remove`)},` × `,8,nA)])]))}}),iA={class:`palette-editor-dialog__header`},aA={id:`palette-editor-title`},oA=[`aria-label`],sA={class:`palette-editor-dialog__body`},cA={class:`palette-editor-name`,for:`palette-name`},lA=[`aria-invalid`],uA={key:0,class:`palette-editor-error`,role:`alert`},dA={class:`palette-editor-section-title`},fA={class:`palette-editor-colors`},pA={class:`palette-editor-colour-actions`},mA={class:`palette-editor-mode`},hA=[`checked`],gA=[`checked`],_A={class:`palette-editor-section-title`},vA=[`aria-label`],yA={key:1,class:`palette-editor-delete`},bA={class:`palette-editor-dialog__footer`},xA=ua({__name:`PaletteEditor`,props:{selection:{},palettes:{},particleCount:{},singleColor:{}},emits:[`preview`,`cancel`,`save`,`delete`],setup(e,{emit:t}){let n=t,r=V(null),i=V(null),a=V(null),o=V(!1),{draft:s,editedId:c,nameError:l,previewColors:u,initialize:d,changeMode:f,changeColor:p,moveColor:m,removeColor:h,addColor:g,randomize:_,savedPalette:v}=function(e,t){let n=V({id:``,name:``,mode:`cycle`,colors:[`#ffffff`]}),r=V(),i=V(!1);function a(){t({...n.value,colors:[...n.value.colors]})}return{draft:n,editedId:r,nameError:i,previewColors:Tl(()=>Array.from({length:e.particleCount},(t,r)=>lp(mp(hp(n.value.id),r,e.particleCount,e.singleColor,n.value)))),initialize:function(){let t=xp(e.palettes,e.selection);r.value=t?.id,n.value={id:t?.id??bp(),name:t?t.name:`${e.selection.startsWith(`custom:`)?Y(`My palette`):Y(np[e.selection].name)} ${Y(`(copy)`)}`,mode:t?.mode??`cycle`,colors:t?[...t.colors]:e.selection===`single`?[e.singleColor]:e.selection.startsWith(`custom:`)?[]:Array.from({length:e.particleCount},(t,n)=>lp(mp(e.selection,n,e.particleCount,e.singleColor)))},i.value=!1,a()},changeMode:function(e){n.value.mode=e,a()},changeColor:function(e,t){n.value.colors[e]=t,a()},moveColor:function(e,t){let r=e+t;r<0||r>=n.value.colors.length||([n.value.colors[e],n.value.colors[r]]=[n.value.colors[r],n.value.colors[e]],a())},removeColor:function(e){n.value.colors.length!==1&&(n.value.colors.splice(e,1),a())},addColor:function(){n.value.colors.push(function(e){let t=e.map(e=>up(e)).filter(e=>e!==null),n=e=>{let t=new Set;for(let n=0;n<36;n++)for(let r of e)for(let e of[.46,.56,.66])t.add(Tp(n/36,r,e));return t},r=e=>{let n=`#ffffff`,r=-1;for(let i of e){let e=1/0;for(let n of t)e=Math.min(e,pp(i,n));e>r&&(n=i,r=e)}return[n,r]},i=r(n([.85,1]));return i[1]>=.12?i[0]:r(n([0,.55,.85,1]))[0]}(n.value.colors)),a()},randomize:function(){n.value.colors=function(e){let t=Math.random();return Array.from({length:e},(n,r)=>Tp((t+r/e+Math.random()*.08)%1,.72+Math.random()*.2,.58+Math.random()*.1))}(n.value.colors.length),a()},savedPalette:function(){let t=n.value.name.trim();return t?{...n.value,name:Sp(t,e.palettes,r.value),colors:[...n.value.colors]}:(i.value=!0,null)}}}(e,e=>n(`preview`,e)),y=!1,b=!1;function x(e){let t=i.value;if(!t)return!1;let n=t.getBoundingClientRect();return e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom}async function S(){d(),o.value=!1,y=!1,i.value?.showModal(),await ui(),a.value?.focus(),a.value?.select()}function C(){i.value?.close()}function w(){r.value?.focus(),y||n(`cancel`)}function T(e){b=x(e)}function E(e){b&&x(e)&&C(),b=!1}function D(){let e=v();e?(y=!0,n(`save`,e),C()):a.value?.focus()}function O(){c.value&&(y=!0,n(`delete`,c.value),C())}return(e,t)=>(W(),G(U,null,[K(`button`,{ref_key:`editButton`,ref:r,class:`palette-editor-button`,type:`button`,"aria-haspopup":`dialog`,onClick:S},B(H(Y)(`Edit palette`)),513),K(`dialog`,{ref_key:`dialog`,ref:i,class:`palette-editor-dialog`,"aria-labelledby":`palette-editor-title`,onPointerdown:T,onClick:E,onClose:w},[K(`div`,iA,[K(`h2`,aA,B(H(Y)(`Palette editor`)),1),K(`button`,{class:`settings-dialog__close`,type:`button`,"aria-label":H(Y)(`Close palette editor`),onClick:C},` × `,8,oA)]),K(`div`,sA,[K(`label`,cA,[K(`span`,null,B(H(Y)(`Name`)),1),Si(K(`input`,{id:`palette-name`,ref_key:`nameInput`,ref:a,"onUpdate:modelValue":t[0]||=e=>H(s).name=e,type:`text`,"aria-invalid":H(l),onInput:t[1]||=e=>l.value=!1},null,40,lA),[[hd,H(s).name]])]),H(l)?(W(),G(`p`,uA,B(H(Y)(`Enter a palette name.`)),1)):J(``,!0),K(`div`,dA,B(H(Y)(`Colours`)),1),K(`div`,fA,[(W(!0),G(U,null,co(H(s).colors,(e,t)=>(W(),wc(rA,{key:`${t}-${e}`,color:e,index:t,first:t===0,last:t===H(s).colors.length-1,removable:H(s).colors.length>1,onChange:e=>H(p)(t,e),onMove:e=>H(m)(t,e),onRemove:e=>H(h)(t)},null,8,[`color`,`index`,`first`,`last`,`removable`,`onChange`,`onMove`,`onRemove`]))),128))]),K(`div`,pA,[K(`button`,{type:`button`,onClick:t[2]||=(...e)=>H(g)&&H(g)(...e)},B(H(Y)(`Add colour`)),1),K(`button`,{type:`button`,onClick:t[3]||=(...e)=>H(_)&&H(_)(...e)},B(H(Y)(`Random colours`)),1)]),K(`fieldset`,mA,[K(`legend`,null,B(H(Y)(`How colours are given to particles`)),1),K(`label`,null,[K(`input`,{type:`radio`,value:`cycle`,checked:H(s).mode===`cycle`,onChange:t[4]||=e=>H(f)(`cycle`)},null,40,hA),rl(` `+B(H(Y)(`In turn`)),1)]),K(`label`,null,[K(`input`,{type:`radio`,value:`gradient`,checked:H(s).mode===`gradient`,onChange:t[5]||=e=>H(f)(`gradient`)},null,40,gA),rl(` `+B(H(Y)(`Gradient`)),1)])]),K(`div`,_A,B(H(Y)(`Particle preview`)),1),K(`div`,{class:`palette-editor-preview`,role:`img`,"aria-label":H(Y)(`Particle colour preview`)},[(W(!0),G(U,null,co(H(u),(e,t)=>(W(),G(`span`,{key:t,style:ae({backgroundColor:e})},null,4))),128))],8,vA),H(c)?(W(),G(`div`,yA,[o.value?(W(),G(U,{key:0},[K(`p`,null,B(H(Y)(`Delete this palette permanently?`)),1),K(`div`,null,[K(`button`,{type:`button`,onClick:t[6]||=e=>o.value=!1},B(H(Y)(`Keep palette`)),1),K(`button`,{class:`danger`,type:`button`,onClick:O},B(H(Y)(`Delete`)),1)])],64)):(W(),G(`button`,{key:1,class:`danger-link`,type:`button`,onClick:t[7]||=e=>o.value=!0},B(H(Y)(`Delete`)),1))])):J(``,!0)]),K(`div`,bA,[K(`button`,{type:`button`,onClick:C},B(H(Y)(`Cancel`)),1),K(`button`,{type:`button`,onClick:D},B(H(Y)(`Save`)),1)])],544)],64))}}),SA={class:`palette-label`,for:`palette`},CA={class:`palette-select-row`},wA=[`value`],TA=[`label`],EA=[`value`],ej=[`label`],tj=[`value`],nj=[`aria-label`],rj={key:0,class:`single-color-control`},ij={for:`single-color`},aj=[`value`],oj=ua({__name:`SelectionPicker`,props:{palette:{},customPalettes:{},particleCount:{},singleColor:{}},emits:[`update:palette`,`update:singleColor`,`preview`,`restore`,`save`,`delete`],setup(e,{emit:t}){let n=e,r=t,i=Tl(()=>{let e=Math.min(n.particleCount,64);return Array.from({length:e},(t,r)=>{let i=e===n.particleCount?r:Math.floor(r*n.particleCount/e);return lp(mp(n.palette,i,n.particleCount,n.singleColor,xp(n.customPalettes,n.palette)))})});return(t,n)=>(W(),G(U,null,[K(`label`,SA,B(H(Y)(`Palette`)),1),K(`div`,CA,[K(`select`,{id:`palette`,value:e.palette,onChange:n[0]||=e=>r(`update:palette`,e.target.value)},[K(`optgroup`,{label:H(Y)(`Built-in palettes`)},[(W(!0),G(U,null,co(H(Ef),e=>(W(),G(`option`,{key:e,value:e},B(H(Y)(H(np)[e].name)),9,EA))),128))],8,TA),e.customPalettes.length?(W(),G(`optgroup`,{key:0,label:H(Y)(`My palettes`)},[(W(!0),G(U,null,co(e.customPalettes,e=>(W(),G(`option`,{key:e.id,value:`custom:${e.id}`},B(e.name),9,tj))),128))],8,ej)):J(``,!0)],40,wA),q(xA,{selection:e.palette,palettes:e.customPalettes,"particle-count":e.particleCount,"single-color":e.singleColor,onPreview:n[1]||=e=>r(`preview`,e),onCancel:n[2]||=e=>r(`restore`),onSave:n[3]||=e=>r(`save`,e),onDelete:n[4]||=e=>r(`delete`,e)},null,8,[`selection`,`palettes`,`particle-count`,`single-color`])]),K(`div`,{class:`palette-preview`,role:`img`,"aria-label":H(Y)(`Particle colour preview`)},[(W(!0),G(U,null,co(i.value,(e,t)=>(W(),G(`span`,{key:t,style:ae({backgroundColor:e})},null,4))),128))],8,nj),e.palette===`single`?(W(),G(`div`,rj,[K(`label`,ij,B(H(Y)(`Single colour`)),1),K(`input`,{id:`single-color`,type:`color`,value:e.singleColor,onInput:n[5]||=e=>r(`update:singleColor`,e.target.value)},null,40,aj)])):J(``,!0)],64))}}),sj={class:`view-control`},cj=[`checked`],lj=[`checked`],uj=[`checked`],dj={key:0,class:`graph-control axes-control`},fj=[`id`,`value`,`onChange`],pj=[`value`],mj={key:1,class:`graph-control projection-control`},hj=[`id`,`disabled`,`onChange`],gj={key:0,class:`projection-add`},_j=[`aria-label`],vj=[`value`],yj=[`aria-label`],bj=[`value`],xj={key:2,class:`graph-control`},Sj=[`id`,`checked`,`disabled`,`onChange`],Cj=ua({__name:`ViewPicker`,props:{view:{},dimensions:{},axes:{},graphs:{},projections:{}},emits:[`update:view`,`update:axes`,`update:graphs`,`update:projections`],setup(e,{emit:t}){let n=e,r=t,i=V(0),a=V(1),o=Tl(()=>Array.from({length:n.dimensions},(e,t)=>t));function s(e){r(`update:view`,e.target.value)}function c(){let e=[i.value,a.value];e[0]!==e[1]&&(n.projections.some(t=>t[0]===e[0]&&t[1]===e[1])||r(`update:projections`,[...n.projections,e]))}return(t,l)=>(W(),G(U,null,[K(`fieldset`,sj,[K(`legend`,null,B(H(Y)(`View`)),1),K(`label`,null,[K(`input`,{id:`view-3d`,type:`radio`,name:`view`,value:`3d`,checked:e.view===`3d`,onChange:s},null,40,cj),rl(` `+B(H(Y)(`3D`)),1)]),K(`label`,null,[K(`input`,{id:`view-2d`,type:`radio`,name:`view`,value:`2d`,checked:e.view===`2d`,onChange:s},null,40,lj),rl(` `+B(H(Y)(`2D: projections`)),1)]),K(`label`,null,[K(`input`,{id:`view-1d`,type:`radio`,name:`view`,value:`1d`,checked:e.view===`1d`,onChange:s},null,40,uj),rl(` `+B(H(Y)(`1D: over time`)),1)])]),e.view===`3d`&&e.dimensions>3?(W(),G(`fieldset`,dj,[K(`legend`,null,B(H(Y)(`Axes`)),1),(W(),G(U,null,co([0,1,2],t=>K(`label`,{key:t},[K(`span`,null,B(H(Y)(t===0?`Horizontal`:t===1?`Vertical`:`Depth`)),1),K(`select`,{id:`axis-${t}`,value:e.axes[t],onChange:e=>function(e,t){let i=[...n.axes];i[e]=Number(t.target.value),r(`update:axes`,i)}(t,e)},[(W(!0),G(U,null,co(o.value,e=>(W(),G(`option`,{key:e,value:e},B(H(tf)(e)),9,pj))),128))],40,fj)])),64))])):J(``,!0),e.view===`2d`?(W(),G(`fieldset`,mj,[K(`legend`,null,B(H(Y)(`Projections`)),1),(W(!0),G(U,null,co(e.projections,(t,i)=>(W(),G(`div`,{key:t.join(`-`),class:`projection-choice`},[K(`label`,null,[K(`input`,{id:`projection-${t.join(``)}`,type:`checkbox`,checked:``,disabled:e.projections.length===1,onChange:e=>function(e){n.projections.length<=1||r(`update:projections`,n.projections.filter((t,n)=>n!==e))}(i)},null,40,hj),rl(` `+B(`${tf(t[0])}${tf(t[1])}`),1)])]))),128)),e.dimensions>3?(W(),G(`div`,gj,[Si(K(`select`,{"onUpdate:modelValue":l[0]||=e=>i.value=e,"aria-label":H(Y)(`Horizontal axis`)},[(W(!0),G(U,null,co(o.value,e=>(W(),G(`option`,{key:e,value:e},B(H(tf)(e)),9,vj))),128))],8,_j),[[vd,i.value,void 0,{number:!0}]]),Si(K(`select`,{"onUpdate:modelValue":l[1]||=e=>a.value=e,"aria-label":H(Y)(`Vertical axis`)},[(W(!0),G(U,null,co(o.value,e=>(W(),G(`option`,{key:e,value:e},B(H(tf)(e)),9,bj))),128))],8,yj),[[vd,a.value,void 0,{number:!0}]]),K(`button`,{type:`button`,onClick:c},B(H(Y)(`Add pair`)),1)])):J(``,!0)])):J(``,!0),e.view===`1d`?(W(),G(`fieldset`,xj,[K(`legend`,null,B(H(Y)(`Graphs`)),1),(W(!0),G(U,null,co(o.value,t=>(W(),G(`label`,{key:t},[K(`input`,{id:`graph-${H(tf)(t)}`,type:`checkbox`,checked:e.graphs.includes(t),disabled:e.graphs.length===1&&e.graphs.includes(t),onChange:e=>function(e,t){let i=t.target.checked?[...n.graphs,e]:n.graphs.filter(t=>t!==e);i.length>0&&r(`update:graphs`,i)}(t,e)},null,40,Sj),rl(` `+B(H(Y)(`${H(tf)(t)}(t)`)),1)]))),128))])):J(``,!0)],64))}}),wj={class:`sec`},Tj=[`value`],Ej=[`value`],eM=ua({__name:`ViewerSelectionControls`,props:{attractor:{},dimensions:{},view:{},axes:{},graphs:{},projections:{}},emits:[`attractor`,`view`,`axes`,`graphs`,`projections`],setup(e,{emit:t}){let n=t;return(t,r)=>(W(),G(U,null,[K(`div`,wj,B(H(Y)(`System`)),1),K(`select`,{id:`attractor`,value:e.attractor,onChange:r[0]||=e=>n(`attractor`,e.target.value)},[(W(!0),G(U,null,co(H(_f),e=>(W(),G(`option`,{key:e,value:e},B(H(Y)(H(yf)[e].name)),9,Ej))),128))],40,Tj),q(Cj,{view:e.view,dimensions:e.dimensions,axes:e.axes,graphs:e.graphs,projections:e.projections,"onUpdate:view":r[1]||=e=>n(`view`,e),"onUpdate:axes":r[2]||=e=>n(`axes`,e),"onUpdate:graphs":r[3]||=e=>n(`graphs`,e),"onUpdate:projections":r[4]||=e=>n(`projections`,e)},null,8,[`view`,`dimensions`,`axes`,`graphs`,`projections`])],64))}}),tM={class:`equation-number-shell`},nM={class:`equation-number-measure`,"aria-hidden":`true`},rM=[`value`,`aria-label`,`aria-invalid`],iM=ua({__name:`InlineNumberField`,props:{value:{},label:{},invalid:{type:Boolean}},emits:[`input`,`focus`,`blur`],setup(e,{emit:t}){let n=t;function r(e){n(`input`,e.target.value)}async function i(e){let t=e.target;n(`focus`),await ui(),t.select()}return(t,a)=>(W(),G(`span`,tM,[K(`span`,nM,B(e.value||` `),1),K(`input`,{class:ue([`equation-number`,{invalid:e.invalid}]),type:`text`,inputmode:`decimal`,value:e.value,"aria-label":e.label,"aria-invalid":e.invalid||void 0,onInput:r,onFocus:i,onBlur:a[0]||=e=>n(`blur`)},null,42,rM)]))}}),aM=[`data-term-id`],oM=[`aria-label`],sM={class:`equation-term__variable`},cM=[`aria-label`],lM=ua({__name:`TermField`,props:{termId:{},label:{},equationLabel:{},value:{},negative:{type:Boolean},first:{type:Boolean},invalid:{type:Boolean}},emits:[`input`,`focus`,`blur`,`toggleSign`,`remove`],setup(e,{emit:t}){let n=t;return(t,r)=>(W(),G(`span`,{class:`equation-term`,"data-term-id":e.termId},[K(`button`,{class:ue([`equation-term__sign`,{"equation-term__sign--first":e.first&&!e.negative}]),type:`button`,"aria-label":H(Y)(e.negative?`Make coefficient positive`:`Make coefficient negative`),onClick:r[0]||=e=>n(`toggleSign`)},B(e.negative?`−`:e.first?``:`+`),11,oM),q(iM,{value:e.value,label:`${e.equationLabel}, ${H(Y)(`coefficient of`)} ${e.label}`,invalid:e.invalid,onInput:r[1]||=e=>n(`input`,e),onFocus:r[2]||=e=>n(`focus`),onBlur:r[3]||=e=>n(`blur`)},null,8,[`value`,`label`,`invalid`]),e.label===`1`?J(``,!0):(W(),G(U,{key:0},[r[5]||=K(`span`,{"aria-hidden":`true`,class:`equation-term__dot`},`·`,-1),K(`span`,sM,B(e.label),1)],64)),K(`button`,{class:`equation-term__remove`,type:`button`,"aria-label":`${H(Y)(`Remove term`)} ${e.label}`,onClick:r[4]||=e=>n(`remove`)},`×`,8,cM)],8,aM))}}),uM=[`aria-label`],dM={class:`settings-dialog__header`},fM=[`aria-label`],pM={class:`equation-term-picker__content`},mM={class:`equation-term-picker__hint`},hM={class:`equation-term-picker__factors`},gM=[`aria-label`,`onClick`],_M=[`aria-label`],vM={value:``},yM=[`value`],bM={class:`equation-term-picker__preview`},xM=ua({__name:`TermPicker`,props:{equationLabel:{},dimensions:{}},emits:[`add`],setup(e,{emit:t}){let n=e,r=t,i=V(null),a=V(null),o=V([]),s=Tl(()=>rf(o.value)),c=Tl(()=>Array.from({length:n.dimensions},(e,t)=>t)),l=!1;function u(e){let t=a.value?.getBoundingClientRect();return!!(t&&(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom))}async function d(){o.value=[],a.value?.showModal(),await ui(),a.value?.querySelector(`select`)?.focus()}function f(){a.value?.close()}function p(e){let t=e.target.value;t!==``&&o.value.length<3&&o.value.push(Number(t)),e.target.value=``}function m(){r(`add`,s.value),f()}function h(e){l&&u(e)&&f(),l=!1}return(t,n)=>(W(),G(U,null,[K(`button`,{ref_key:`trigger`,ref:i,class:`equation-add-term`,type:`button`,"aria-haspopup":`dialog`,onClick:d},`+ `+B(H(Y)(`term`)),513),K(`dialog`,{ref_key:`dialog`,ref:a,class:`settings-dialog equation-term-picker`,"aria-label":`${H(Y)(`Add term`)}: ${e.equationLabel}`,onPointerdown:n[0]||=e=>mr(l)?l.value=u(e):l=u(e),onClick:h,onClose:n[1]||=e=>i.value?.focus()},[K(`div`,dM,[K(`h2`,null,B(H(Y)(`Add term`)),1),K(`button`,{class:`settings-dialog__close`,type:`button`,"aria-label":H(Y)(`Close term list`),onClick:f},`×`,8,fM)]),K(`div`,pM,[K(`p`,mM,B(H(Y)(`Choose up to three factors`)),1),K(`div`,hM,[(W(!0),G(U,null,co(o.value,(e,t)=>(W(),G(`button`,{key:`${e}-${t}`,type:`button`,"aria-label":`${H(Y)(`Remove factor`)} ${H(tf)(e)}`,onClick:e=>o.value.splice(t,1)},B(H(tf)(e))+` ×`,9,gM))),128)),o.value.length<3?(W(),G(`select`,{key:0,"aria-label":H(Y)(`Choose a factor`),onChange:p},[K(`option`,vM,B(H(Y)(`Factor`)),1),(W(!0),G(U,null,co(c.value,e=>(W(),G(`option`,{key:e,value:e},B(H(tf)(e)),9,yM))),128))],40,_M)):J(``,!0)]),K(`output`,bM,B(s.value.label),1),K(`button`,{type:`button`,class:`primary`,onClick:m},B(H(Y)(`Add`))+` `+B(s.value.label),1)])],40,uM)],64))}}),SM={class:`equation-line`},CM={class:`equation-line__left`},wM={key:0,class:`equation-zero`},TM=ua({__name:`EquationRow`,props:{axis:{},dimensions:{},terms:{}},emits:[`input`,`focus`,`blur`,`toggleSign`,`remove`,`add`],setup(e,{emit:t}){let n=e,r=t,i=V(null),a=Tl(()=>`d${tf(n.axis)}/dt`);async function o(e){r(`add`,n.axis,e),await ui(),i.value?.querySelector(`[data-term-id="${CSS.escape(e.key)}"] input`)?.focus()}return(t,n)=>(W(),G(`div`,SM,[K(`span`,CM,B(a.value)+` =`,1),K(`div`,{ref_key:`expression`,ref:i,class:`equation-expression`},[e.terms.length===0?(W(),G(`span`,wM,`0`)):J(``,!0),(W(!0),G(U,null,co(e.terms,(t,n)=>{var i;return W(),wc(lM,{key:t.term.key,"term-id":t.term.key,label:t.term.label,"equation-label":a.value,value:t.value,negative:t.negative,first:n===0,invalid:(i=t.value).trim().length>0&&Ew(i)===null,onInput:n=>r(`input`,e.axis,t.term.key,n),onFocus:n=>r(`focus`,e.axis,t.term.key),onBlur:n=>r(`blur`,e.axis,t.term.key),onToggleSign:n=>r(`toggleSign`,e.axis,t.term.key),onRemove:n=>r(`remove`,e.axis,t.term)},null,8,[`term-id`,`label`,`equation-label`,`value`,`negative`,`first`,`invalid`,`onInput`,`onFocus`,`onBlur`,`onToggleSign`,`onRemove`])}),128)),q(xM,{"equation-label":a.value,dimensions:e.dimensions,onAdd:o},null,8,[`equation-label`,`dimensions`])],512)]))}}),EM={class:`equation-dimensions`},eN={for:`equation-dimensions`},tN=[`value`],nN=[`value`],rN={value:`other`},iN={key:1,class:`equation-warning`,role:`status`},aN={key:2,class:`equation-error`,role:`alert`},oN=ua({__name:`DimensionSelector`,props:{dimensions:{},custom:{type:Boolean},error:{}},emits:[`choose`,`resize`],setup(e,{emit:t}){let n=t;return(t,r)=>(W(),G(`div`,EM,[K(`label`,eN,B(H(Y)(`Dimensions`)),1),K(`select`,{id:`equation-dimensions`,value:e.custom?`other`:String(e.dimensions),onChange:r[0]||=e=>n(`choose`,e)},[(W(),G(U,null,co([2,3,4,5,6],e=>K(`option`,{key:e,value:e},B(e)+`D `,9,nN)),64)),K(`option`,rN,B(H(Y)(`Other…`)),1)],40,tN),e.custom?(W(),wc(aT,{key:0,id:`equation-dimension-count`,label:H(Y)(`Dimension count`),"model-value":e.dimensions,min:2,max:Math.max(7,e.dimensions),step:1,"default-value":3,integer:``,"is-valid":e=>Number.isInteger(e)&&e>=2,"onUpdate:modelValue":r[1]||=e=>n(`resize`,e)},null,8,[`label`,`model-value`,`max`,`is-valid`])):J(``,!0),e.dimensions>6?(W(),G(`p`,iN,B(H(Y)(`Large systems may be slow. Continue at your own risk.`)),1)):J(``,!0),e.error?(W(),G(`p`,aN,B(e.error),1)):J(``,!0)]))}}),sN={class:`settings-dialog__header`},cN={id:`equation-title`},lN=[`aria-label`],uN={class:`equation-tools`},dN={for:`equation-fill`},fN={value:``},pN={value:`lorenz`},mN={value:`rossler`},hN={value:`halvorsen`},gN={value:`van-der-pol`},_N={value:`hyperchaotic-rossler`},vN={class:`equation-editor`},yN={class:`equation-start`},bN={class:`equation-actions`},xN=ua({__name:`EditorDialog`,props:{parameters:{},start:{},sourceParameters:{}},emits:[`apply`],setup(e,{emit:t}){let n=e,r=t,i=V(null),a=V(null),o=function(e){let t=V(df(e)),n=V([]);function r(e){t.value=df(e),n.value=Array.from({length:Math.max(t.value,n.value.length)},(t,n)=>cf(e,n).map(t=>{let r=e[af(n,t.key)]??0;return{term:t,value:hf(Math.abs(r)),negative:r<0,exact:r,dirty:!1}}))}return r(e),{dimensions:t,rows:n,set:r,resize:function(e){try{for(;n.value.length<e;)n.value.push([]);return t.value=e,!0}catch{return!1}},add:function(e,t){n.value[e].some(e=>e.term.key===t.key)||n.value[e].push({term:t,value:`1`,negative:!1,exact:1,dirty:!0})},remove:function(e,t){n.value[e]=n.value[e].filter(e=>e.term.key!==t.key)},input:function(e,t,r){let i=n.value[e].find(e=>e.term.key===t);if(!i)return;let a=r.trimStart();a.startsWith(`-`)||a.startsWith(`+`)?(i.negative=a.startsWith(`-`),i.value=a.slice(1)):i.value=r,i.dirty=!0},toggleSign:function(e,t){let r=n.value[e].find(e=>e.term.key===t);r&&(r.negative=!r.negative)},focus:function(e,t){let r=n.value[e].find(e=>e.term.key===t);r&&!r.dirty&&(r.value=String(Math.abs(r.exact)))},blur:function(e,t){let r=n.value[e].find(e=>e.term.key===t);r&&!r.dirty&&(r.value=hf(Math.abs(r.exact)))},clear:function(){for(let e=0;e<t.value;e++)n.value[e]=[]},present:function(e){return n.value[e].filter(e=>e.term.factors.every(e=>e<t.value))},hasTerm:function(e,t){return n.value[e].some(e=>e.term.key===t.key)},resolve:function(e){let r={__dimensions:t.value};for(let i=0;i<t.value;i++)for(let a of n.value[i]){if(a.term.factors.some(e=>e>=t.value))continue;let n=a.dirty?e(a.value):Math.abs(a.exact);if(n===null)return null;n&&(r[af(i,a.term.key)]=a.negative?-n:n)}return r},termFromFactors:rf}}(n.parameters),s=o.dimensions,c=V([]),l=V(!1),u=V(``),d=Tl(()=>Array.from({length:s.value},(e,t)=>t)),f=!1;function p(e){return String(e)}function m(){o.set(n.parameters),c.value=n.start.map(p),l.value=s.value>6,u.value=``}m();async function h(){m(),a.value?.showModal(),await ui(),a.value?.querySelector(`input, select`)?.focus()}function g(){a.value?.close()}function _(e){let t=a.value;if(!t)return!1;let n=t.getBoundingClientRect();return e.clientX<n.left||e.clientX>n.right||e.clientY<n.top||e.clientY>n.bottom}function v(e){return e.trim()?Ew(e):0}function y(e){f=_(e)}function b(e){f&&_(e)&&g(),f=!1}function x(e){if(!Number.isInteger(e)||e<2)return;let t=s.value;try{for(;c.value.length<e;)c.value.push(`0`);if(!o.resize(e))throw Error(`dimensions`);u.value=``}catch{c.value.length=Math.min(c.value.length,t),o.resize(t),u.value=Y(`The browser could not allocate this many dimensions.`)}}function S(e){let t=e.target.value;l.value=t===`other`,t!==`other`&&x(Number(t))}function C(){let e=o.resolve(v),t=c.value.slice(0,s.value).map(v);e&&!t.some(e=>e===null)&&(r(`apply`,e,t),g())}function w(e){var t,r,i;let a=e.target,s=n.sourceParameters,d=null,f=[];a.value===`lorenz`?(d=(t=s.lorenz,lf({dx_x:-t.sigma,dx_y:t.sigma,dy_x:t.rho,dy_y:-1,dy_xz:-1,dz_xy:1,dz_z:-t.beta},3)),f=yf.lorenz.start):a.value===`rossler`?(d=(r=s.rossler,lf({dx_y:-1,dx_z:-1,dy_x:1,dy_y:r.a,dz_one:r.b,dz_z:-r.c,dz_xz:1},3)),f=yf.rossler.start):a.value===`halvorsen`?(d=(i=s.halvorsen,lf({dx_x:-i.a,dx_y:-4,dx_z:-4,dx_y2:-1,dy_x:-4,dy_y:-i.a,dy_z:-4,dy_z2:-1,dz_x:-4,dz_y:-4,dz_z:-i.a,dz_x2:-1},3)),f=yf.halvorsen.start):a.value===`van-der-pol`?(d=lf({dx_y:1,dy_x:-1,dy_y:1.5,dy_x2y:-1.5},2),f=[.1,0]):a.value===`hyperchaotic-rossler`&&(d=lf({dx_y:-1,dx_z:-1,dy_x:1,dy_y:.25,dy_w:1,dz_one:3,dz_xz:1,dw_z:-.5,dw_w:.05},4),f=[-10,-6,0,10]),d&&(o.set(d),c.value=f.map(p),l.value=df(d)>6,u.value=``,a.value=``)}return(e,t)=>(W(),G(U,null,[K(`button`,{ref_key:`trigger`,ref:i,class:`equation-edit`,type:`button`,"aria-haspopup":`dialog`,onClick:h},B(H(Y)(`Edit equation…`)),513),K(`dialog`,{ref_key:`dialog`,ref:a,class:`settings-dialog equation-dialog`,"aria-labelledby":`equation-title`,onPointerdown:y,onClick:b,onClose:t[1]||=e=>i.value?.focus()},[K(`div`,sN,[K(`h2`,cN,B(H(Y)(`Edit equation`)),1),K(`button`,{class:`settings-dialog__close`,type:`button`,"aria-label":H(Y)(`Close equation editor`),onClick:g},`×`,8,lN)]),q(oN,{dimensions:H(s),custom:l.value,error:u.value,onChoose:S,onResize:x},null,8,[`dimensions`,`custom`,`error`]),K(`div`,uN,[K(`label`,dN,B(H(Y)(`Fill from`)),1),K(`select`,{id:`equation-fill`,onChange:w},[K(`option`,fN,B(H(Y)(`Choose a system`)),1),K(`option`,pN,B(H(Y)(`Lorenz`)),1),K(`option`,mN,B(H(Y)(`Rössler`)),1),K(`option`,hN,B(H(Y)(`Halvorsen`)),1),K(`option`,gN,B(H(Y)(`Van der Pol (2D)`)),1),K(`option`,_N,B(H(Y)(`Hyperchaotic Rössler (4D)`)),1)],32),K(`button`,{type:`button`,onClick:t[0]||=(...e)=>H(o).clear&&H(o).clear(...e)},B(H(Y)(`Clear`)),1)]),K(`div`,vN,[(W(!0),G(U,null,co(d.value,e=>(W(),wc(TM,{key:e,axis:e,dimensions:H(s),terms:H(o).present(e),onInput:H(o).input,onFocus:H(o).focus,onBlur:H(o).blur,onToggleSign:H(o).toggleSign,onRemove:H(o).remove,onAdd:H(o).add},null,8,[`axis`,`dimensions`,`terms`,`onInput`,`onFocus`,`onBlur`,`onToggleSign`,`onRemove`,`onAdd`]))),128))]),K(`div`,yN,[K(`span`,null,B(H(Y)(`Start point`)),1),(W(!0),G(U,null,co(d.value,e=>(W(),G(`label`,{key:e},[K(`span`,null,B(H(tf)(e))+`₀ =`,1),q(iM,{value:c.value[e],label:`${H(tf)(e)}₀`,invalid:function(e){return v(e)===null}(c.value[e]),onInput:t=>c.value[e]=t},null,8,[`value`,`label`,`invalid`,`onInput`])]))),128))]),K(`div`,bN,[K(`button`,{type:`button`,onClick:g},B(H(Y)(`Cancel`)),1),K(`button`,{type:`button`,class:`primary`,onClick:C},B(H(Y)(`Apply`)),1)])],544)],64))}}),SN={class:`sec`},CN={id:`params`},wN=ua({__name:`ModelParameterControls`,props:{custom:{type:Boolean},definition:{},parameters:{},customStart:{},allParameters:{}},emits:[`customEquation`,`parameter`],setup(e,{emit:t}){let n=t;return(t,r)=>(W(),G(U,null,[K(`div`,SN,B(H(Y)(`Parameters`)),1),K(`div`,CN,[e.custom?(W(),wc(xN,{key:0,parameters:e.parameters,start:e.customStart,"source-parameters":e.allParameters,onApply:r[0]||=(e,t)=>n(`customEquation`,e,t)},null,8,[`parameters`,`start`,`source-parameters`])):J(``,!0),(W(!0),G(U,null,co(e.definition.spec,t=>(W(),wc(aT,{id:`parameter-${t.key}`,key:t.key,label:t.label,"model-value":e.parameters[t.key],min:t.min,max:t.max,step:t.step,"default-value":t.defaultValue,"is-valid":H(om),"onUpdate:modelValue":e=>n(`parameter`,t.key,e)},null,8,[`id`,`label`,`model-value`,`min`,`max`,`step`,`default-value`,`is-valid`,`onUpdate:modelValue`]))),128))])],64))}}),TN={id:`eq`},EN={class:`nm`},eP={class:`equation-formulas`},tP={key:0,class:`equation-diagnostic`,role:`status`},nP={class:`ds`},rP=ua({__name:`FormulaDisplay`,props:{parameters:{},diagnostic:{},dimensions:{}},setup(e){return(t,n)=>(W(),G(`div`,TN,[K(`span`,EN,B(H(Y)(`Custom equation`)),1),K(`span`,eP,[(W(!0),G(U,null,co(e.dimensions,t=>(W(),G(`span`,{key:t},` d`+B(H(tf)(t-1))+`/dt = `+B(H(gf)(e.parameters,t-1)),1))),128))]),e.diagnostic?(W(),G(`p`,tP,B(H(Y)(e.diagnostic===`runaway`?`The trajectory runs away; showing its safe starting point.`:`The trajectory stays at one point.`)),1)):J(``,!0),K(`span`,nP,B(H(Y)(`A general polynomial system of degree three.`)),1)]))}}),iP={key:1,id:`eq`},aP={class:`nm`},oP=[`innerHTML`],sP={class:`ds`},cP=ua({__name:`SummaryDisplay`,props:{custom:{type:Boolean},definition:{},parameters:{},diagnostic:{},dimensions:{}},setup(e){return(t,n)=>e.custom?(W(),wc(rP,{key:0,parameters:e.parameters,diagnostic:e.diagnostic,dimensions:e.dimensions},null,8,[`parameters`,`diagnostic`,`dimensions`])):(W(),G(`div`,iP,[K(`span`,aP,B(H(Y)(e.definition.name)),1),K(`span`,{innerHTML:e.definition.equation},null,8,oP),K(`span`,sP,B(H(Y)(e.definition.description)),1)]))}});function lP(e,t){let n=Math.max(e,2**-52)/t,r=10**Math.floor(Math.log10(n)),i=n/r;return(i<=1?1:i<=2?2:i<=5?5:10)*r}function uP(e,t){let n=Math.abs(e)<t*1e-6?0:e,r=Math.abs(n);if(r>=1e5&&r<1e9)return dP(n,6);if(r!==0&&r<.001||r>=1e9){let e=Math.min(15,Math.max(1,Math.ceil(Math.log10(r/Math.abs(t))))),[i,a]=n.toExponential(e).split(`e`);return`${Number(i)}e${a}`}let i=Math.max(0,Math.min(6,-Math.floor(Math.log10(t))));return n.toFixed(i)}function dP(e,t=0){return new Intl.NumberFormat(wf.value===`ru`?`ru-RU`:`en-US`,{useGrouping:!0,maximumFractionDigits:t}).format(e)}var fP={class:`speed-control`},pP={class:`speed-maximum`},mP={id:`speed-rate`,class:`speed-rate`},hP={for:`maximum-speed`},gP=[`checked`],_P=ua({__name:`SpeedControl`,props:{speed:{},maximum:{type:Boolean},stepsPerSecond:{}},emits:[`update:speed`,`update:maximum`],setup(e,{emit:t}){let n=e,r=t,i=Tl(()=>n.maximum?n.stepsPerSecond:Math.round(n.speed*180));return(t,n)=>(W(),G(`div`,fP,[q(aT,{id:`speed`,label:H(Y)(`Speed`),"model-value":e.speed,min:.1,max:100,step:.1,"default-value":H(1),logarithmic:``,disabled:e.maximum,"is-valid":H(cm),"onUpdate:modelValue":n[0]||=e=>r(`update:speed`,e)},null,8,[`label`,`model-value`,`default-value`,`disabled`,`is-valid`]),K(`div`,pP,[K(`span`,mP,B(H(dP)(i.value))+` `+B(H(Y)(`steps/s`)),1),K(`label`,hP,[rl(B(H(Y)(`Maximum`))+` `,1),K(`input`,{id:`maximum-speed`,type:`checkbox`,checked:e.maximum,onChange:n[1]||=e=>r(`update:maximum`,e.target.checked)},null,40,gP)])])]))}}),vP={id:`panel`},yP={class:`sub`},bP={class:`sec`},xP={class:`btns`},SP=ua({__name:`ControlPanel`,props:{attractor:{},parameters:{},dt:{},speed:{},maximumSpeed:{type:Boolean},stepsPerSecond:{},particleCount:{},tail:{},autoRotate:{type:Boolean},coordinateGrid:{type:Boolean},palette:{},customPalettes:{},singleColor:{},trajectory:{},view:{},graphs:{},projections:{},paused:{type:Boolean},hasStarted:{type:Boolean},autostart:{type:Boolean},language:{},frameRateLimit:{},customStart:{},allParameters:{},customDimensions:{},renderAxes:{},diagnostic:{},getRenderSource:{type:Function},getLink:{type:Function}},emits:`update:attractor.update:parameter.update:dt.update:speed.update:maximumSpeed.update:particleCount.update:tail.update:autoRotate.update:palette.previewPalette.restorePalette.saveCustomPalette.deleteCustomPalette.update:coordinateGrid.update:singleColor.update:trajectory.update:view.update:axes.update:graphs.update:projections.saveParameters.loadParameters.restoreParameters.update:autostart.update:language.update:frameRateLimit.togglePause.reset.update:customEquation.suspendRender`.split(`.`),setup(e,{emit:t}){let n=e,r=t,i=Tl(()=>yf[n.attractor]),a=Tl(()=>n.attractor===`custom`?n.customDimensions:3);return(t,o)=>(W(),G(`div`,vP,[K(`h1`,null,B(H(Y)(`Strange Attractors`)),1),K(`div`,yP,B(H(Y)(`Interactive visualization · fourth-order Runge–Kutta method`)),1),q(eM,{attractor:e.attractor,view:e.view,dimensions:a.value,axes:e.renderAxes,graphs:e.graphs,projections:e.projections,onAttractor:o[0]||=e=>r(`update:attractor`,e),onView:o[1]||=e=>r(`update:view`,e),onAxes:o[2]||=e=>r(`update:axes`,e),onGraphs:o[3]||=e=>r(`update:graphs`,e),onProjections:o[4]||=e=>r(`update:projections`,e)},null,8,[`attractor`,`view`,`dimensions`,`axes`,`graphs`,`projections`]),q(wN,{custom:e.attractor===`custom`,definition:i.value,parameters:e.parameters,"custom-start":e.customStart,"all-parameters":e.allParameters,onCustomEquation:o[5]||=(e,t)=>r(`update:customEquation`,e,t),onParameter:o[6]||=(e,t)=>r(`update:parameter`,e,t)},null,8,[`custom`,`definition`,`parameters`,`custom-start`,`all-parameters`]),K(`div`,bP,B(H(Y)(`Simulation`)),1),q(oj,{palette:e.palette,"custom-palettes":e.customPalettes,"particle-count":e.particleCount,"single-color":e.singleColor,"onUpdate:palette":o[7]||=e=>r(`update:palette`,e),"onUpdate:singleColor":o[8]||=e=>r(`update:singleColor`,e),onPreview:o[9]||=e=>r(`previewPalette`,e),onRestore:o[10]||=e=>r(`restorePalette`),onSave:o[11]||=e=>r(`saveCustomPalette`,e),onDelete:o[12]||=e=>r(`deleteCustomPalette`,e)},null,8,[`palette`,`custom-palettes`,`particle-count`,`single-color`]),q(lT,{name:`panel-trajectory`,"model-value":e.trajectory,"onUpdate:modelValue":o[13]||=e=>r(`update:trajectory`,e)},null,8,[`model-value`]),q(aT,{id:`dt`,label:H(Y)(`Integration step dt`),"model-value":e.dt,min:.001,max:.02,step:5e-4,"default-value":H(em),"is-valid":H(sm),"onUpdate:modelValue":o[14]||=e=>r(`update:dt`,e)},null,8,[`label`,`model-value`,`default-value`,`is-valid`]),q(_P,{speed:e.speed,maximum:e.maximumSpeed,"steps-per-second":e.stepsPerSecond,"onUpdate:speed":o[15]||=e=>r(`update:speed`,e),"onUpdate:maximum":o[16]||=e=>r(`update:maximumSpeed`,e)},null,8,[`speed`,`maximum`,`steps-per-second`]),q(aT,{id:`n`,label:H(Y)(`Particles`),"model-value":e.particleCount,min:1,max:Math.max(20,e.particleCount),step:1,"default-value":H(8),integer:``,"is-valid":H(lm),"onUpdate:modelValue":o[17]||=e=>r(`update:particleCount`,e)},null,8,[`label`,`model-value`,`max`,`default-value`,`is-valid`]),q(aT,{id:`tail`,label:H(Y)(`Tail length (points)`),"model-value":e.tail,min:100,max:Math.max(3e4,e.tail),step:50,"default-value":H(tm),integer:``,"is-valid":H(um),"onUpdate:modelValue":o[18]||=e=>r(`update:tail`,e)},null,8,[`label`,`model-value`,`max`,`default-value`,`is-valid`]),q(Tm,{"auto-rotate":e.autoRotate,"coordinate-grid":e.coordinateGrid,disabled:e.view!==`3d`,"onUpdate:autoRotate":o[19]||=e=>r(`update:autoRotate`,e),"onUpdate:coordinateGrid":o[20]||=e=>r(`update:coordinateGrid`,e)},null,8,[`auto-rotate`,`coordinate-grid`,`disabled`]),K(`div`,xP,[K(`button`,{id:`pause`,onClick:o[21]||=e=>r(`togglePause`)},B(H(Y)(e.hasStarted?e.paused?`Resume`:`Pause`:`Start`)),1),K(`button`,{id:`reset`,onClick:o[22]||=e=>r(`reset`)},B(H(Y)(`Reset`)),1)]),q(Sk,sl(n,{"onUpdate:autostart":o[23]||=e=>r(`update:autostart`,e),"onUpdate:language":o[24]||=e=>r(`update:language`,e),onSaveParameters:o[25]||=e=>r(`saveParameters`),onLoadParameters:o[26]||=(e,t)=>r(`loadParameters`,e,t),onRestoreParameters:o[27]||=e=>r(`restoreParameters`),"onUpdate:frameRateLimit":o[28]||=e=>r(`update:frameRateLimit`,e),onSuspendRender:o[29]||=e=>r(`suspendRender`,e)}),null,16),q(cP,{custom:e.attractor===`custom`,definition:i.value,parameters:e.parameters,dimensions:a.value,diagnostic:e.diagnostic},null,8,[`custom`,`definition`,`parameters`,`dimensions`,`diagnostic`])]))}}),CP={key:0,id:`hint`},wP={id:`fps`},TP={key:1,class:`link-notice`,role:`status`},EP=ua({__name:`ViewerOverlay`,props:{view:{},fps:{},linkNotice:{}},setup(e){return(t,n)=>(W(),G(U,null,[e.view===`3d`?(W(),G(`div`,CP,B(H(Y)(`LMB — rotate · scroll — zoom · RMB — pan · “Reset” fits the attractor in view`)),1)):J(``,!0),K(`div`,wP,B(e.fps),1),e.linkNotice?(W(),G(`p`,TP,B(H(Y)(e.linkNotice)),1)):J(``,!0)],64))}}),eF=`strange-attractors:settings`,tF={autostart:!0,language:`auto`,frameRateLimit:60};function nF(e,t){let n=e.find(e=>Cp(e,t));if(n)return{selection:hp(n.id)};let r=new Set(e.map(e=>e.id)),i=t.id,a=1;for(;r.has(i);)i=`${t.id}-link-${a}`,a++;let o={...t,id:i,colors:[...t.colors]};return{selection:hp(i),palette:o}}function rF(e,t,n,r,i=!0){let a=function(){try{let e=window.localStorage.getItem(gp);return e?vp(JSON.parse(e)):[]}catch{return[]}}(),o=t&&!i?nF(a,t):null,s=t&&i?wp(a,t):null,c=V(o?.palette),l=V(s?.palettes??a);s&&yp(s.palettes);let u=s&&e===hp(t?.id??``)?s.selection:o?.selection??e,d=Tl(()=>c.value&&!xp(l.value,hp(c.value.id))?[...l.value,c.value]:l.value),f=V(xp(d.value,u)||!u.startsWith(`custom:`)?u:ep);function p(){return xp(d.value,f.value)}function m(){n(f.value,p())}function h(){let e=c.value;e&&(xp(l.value,hp(e.id))||(l.value=[...l.value,{...e,colors:[...e.colors]}]),c.value=void 0,yp(l.value))}function g(e){h(),f.value=e,m(),r()}return{customPalettes:d,palette:f,currentPalette:p,updatePalette:g,preview:function(e){n(hp(e.id),e)},restore:m,save:function(e){let t=l.value.findIndex(t=>t.id===e.id),n=[...l.value];t===-1?n.push(e):n[t]=e,l.value=n,c.value?.id===e.id&&(c.value=void 0),yp(n),g(hp(e.id))},remove:function(e){l.value=l.value.filter(t=>t.id!==e),c.value?.id===e&&(c.value=void 0),yp(l.value),f.value===hp(e)&&g(ep)},resolveImport:function(e,t,n=!1){if(t){if(n){let e=nF(l.value,t);return{palettes:[...l.value],selection:e.selection,transient:e.palette}}let r=wp(l.value,t);return{palettes:r.palettes,selection:e===hp(t.id)?r.selection:e}}return{palettes:[...l.value],selection:e.startsWith(`custom:`)&&!xp(l.value,e)?ep:e}},commitImport:function(e,t=!0){l.value=e.palettes,c.value=e.transient,t&&yp(e.palettes),f.value=e.selection},materializeTransient:h}}function iF(e,t,n){return r=>{t(r)!==!1&&(e.value=r,n())}}var aF=6;function oF(e,t,n=0){let r=.5*(e+t),i=Math.max(0,t-e),a=Math.max(1,Math.abs(r)*1e-5,Math.abs(n)*1e-5),o=Math.max(i,a),s=function(e){let t=Math.max(e/aF,1e-6),n=10**Math.floor(Math.log10(t)),r=t/n;return(r<1.5?1:r<3.5?2:r<7.5?5:10)*n}(o),c=Math.floor((r+n-.5*o)/s)*s-n,l=Math.ceil((r+n+.5*o)/s)*s-n;l<=c&&(l=c+s);let u=Math.max(1,Math.round((l-c)/s)),d=Array.from({length:u+1},(e,t)=>c+t*s);return{min:c,max:l,step:s,ticks:d}}function sF(e,t){let n=Math.abs(e);if(n!==0&&n>=1e5||t<1e-4){let r=Math.min(15,Math.max(1,Math.ceil(Math.log10(n/Math.abs(t))))),[i,a]=e.toExponential(r).split(`e`);return`${Number(i)}e${a}`.replace(`+`,``)}let r=Math.min(6,Math.max(0,-Math.floor(Math.log10(t)))),i=Number(e.toFixed(r));return Object.is(i,-0)?`0`:i.toFixed(r)}var cF=24,lF=30,uF=`#8493a9`,dF=[[0,0],[0,30],[0,-30],[-36,0],[36,0],[0,60],[0,-60],[-72,30],[72,30],[-72,-30],[72,-30],[0,90],[0,-90]];function fF(e,t,n=!0){let r=document.createElement(`canvas`),i=r.getContext(`2d`);if(!i)throw Error(`Не удалось создать подпись координатной сетки`);i.font=`600 ${t}px "Segoe UI", sans-serif`;let a=Math.ceil(t*.3);r.width=Math.ceil(i.measureText(e).width+a*2),r.height=Math.ceil(t+a*2),i.font=`600 ${t}px "Segoe UI", sans-serif`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillStyle=`rgba(5, 7, 10, 0.72)`,i.fillRect(0,0,r.width,r.height),i.fillStyle=uF,i.strokeStyle=`#101722`,i.lineWidth=Math.max(2,t*.08),i.strokeText(e,r.width/2,r.height/2),i.fillText(e,r.width/2,r.height/2);let o=new g7(r);o.minFilter=sg,o.colorSpace=t_;let s=new w5(new u5({map:o,transparent:!0,depthTest:n,depthWrite:!1,toneMapped:!1}));return s.renderOrder=2,{sprite:s,aspect:r.width/r.height}}function pF(e,t,n){let r=[];for(let i of e.ticks)n===`xy`?r.push(i,t.min,0,i,t.max,0):n===`xz`?r.push(i,0,t.min,i,0,t.max):r.push(0,i,t.min,0,i,t.max);for(let i of t.ticks)n===`xy`?r.push(e.min,i,0,e.max,i,0):n===`xz`?r.push(e.min,0,i,e.max,0,i):r.push(0,e.min,i,0,e.max,i);let i=new s2;return i.setAttribute(`position`,new Ey(r,3)),i}var mF=class{group=new Tx;lineMaterial=new E5({color:6320263,transparent:!0,opacity:.32,depthWrite:!1});fitBounds=new t0;bounds=new t0;walls=null;labels=[];placementOrder=[];labelRight=new Z;labelUp=new Z;x=oF(0,1);y=oF(0,1);z=oF(0,1);visible=!1;origin=[0,0,0];axisNames=[`x`,`y`,`z`];constructor(){this.group.name=`coordinate-grid`,this.group.visible=!1}get expandedBounds(){return this.fitBounds}setVisible(e){this.visible=e,this.group.visible=e}setOrigin(e){this.origin=[...e]}setAxisNames(e){this.axisNames=[e[0],e[1],e[2]];let t=this.axisNames[0]===`x`&&this.axisNames[1]===`y`&&this.axisNames[2]===`z`;this.lineMaterial.opacity=t?.32:.55}update(e){if(!e.isEmpty()){this.clear(),this.x=oF(e.min.x,e.max.x,this.origin[0]),this.y=oF(e.min.y,e.max.y,this.origin[1]),this.z=oF(e.min.z,e.max.z,this.origin[2]),this.bounds.min.set(this.x.min,this.y.min,this.z.min),this.bounds.max.set(this.x.max,this.y.max,this.z.max),this.fitBounds.copy(this.bounds).expandByScalar(Math.max(this.x.max-this.x.min,this.y.max-this.y.min,this.z.max-this.z.min)*.075),this.walls={xy:this.createWall(pF(this.x,this.y,`xy`)),xz:this.createWall(pF(this.x,this.z,`xz`)),yz:this.createWall(pF(this.y,this.z,`yz`))},this.addTickLabels(),this.addAxisLabels(),this.placementOrder.length=0;for(let e=0;e<this.labels.length;e++)this.labels[e].value===null&&this.placementOrder.push(e);for(let e=0;e<this.labels.length;e++)this.labels[e].value!==null&&this.placementOrder.push(e);this.group.visible=this.visible}}updateOrientation(e,t,n){if(!this.walls||!this.visible)return;let r=.5*(this.x.min+this.x.max),i=e.position.x>=r?this.x.min:this.x.max,a=.5*(this.y.min+this.y.max),o=.5*(this.z.min+this.z.max),s=e.position.y>=a?this.y.min:this.y.max,c=e.position.z>=o?this.z.min:this.z.max,l=i===this.x.min?this.x.min+(this.x.max-this.x.min)*.07:this.x.max-(this.x.max-this.x.min)*.07,u=s===this.y.min?this.y.min+(this.y.max-this.y.min)*.07:this.y.max-(this.y.max-this.y.min)*.07,d=c===this.z.min?this.z.min+(this.z.max-this.z.min)*.07:this.z.max-(this.z.max-this.z.min)*.07;this.walls.xy.position.z=c,this.walls.xz.position.y=s,this.walls.yz.position.x=i;for(let t of this.labels){let{sprite:r,axis:a,value:o}=t;a===`x`?r.position.set(o??this.x.max+(this.x.max-this.x.min)*.09,u,c):a===`y`?r.position.set(i,o??this.y.max+(this.y.max-this.y.min)*.09,d):r.position.set(l,s,o??this.z.max+(this.z.max-this.z.min)*.09);let f=r.position.x-e.position.x,p=r.position.y-e.position.y,m=r.position.z-e.position.z,h=2*Math.max(.001,Math.sqrt(f*f+p*p+m*m))*Math.tan(E_.degToRad(e.fov/2)),g=o===null?lF:cF,_=g*h/Math.max(n,1);r.scale.set(_*t.aspect,_,1),t.basePosition.copy(r.position),t.screenWidth=g*t.aspect,t.screenHeight=g,t.placed=!1,r.visible=!0}let f=e.matrixWorld.elements;this.labelRight.set(f[0],f[1],f[2]),this.labelUp.set(f[4],f[5],f[6]);for(let r=0;r<this.placementOrder.length;r++)this.placeLabel(this.labels[this.placementOrder[r]],e,t,n,r)}placeLabel(e,t,n,r,i){e.projected.copy(e.basePosition).project(t);let a=(e.projected.x*.5+.5)*n,o=(-e.projected.y*.5+.5)*r,s=.5*e.screenWidth,c=.5*e.screenHeight,l=Math.min(n-3-s,Math.max(3+s,a))-a,u=Math.min(r-3-c,Math.max(3+c,o))-o,d=e.sprite.scale.y/e.screenHeight;for(let a=0;a<dF.length;a++){let o=l+dF[a][0],f=u+dF[a][1];if(e.sprite.position.copy(e.basePosition).addScaledVector(this.labelRight,o*d).addScaledVector(this.labelUp,-f*d),e.projected.copy(e.sprite.position).project(t),e.screenX=(e.projected.x*.5+.5)*n,e.screenY=(-e.projected.y*.5+.5)*r,!(e.screenX<s+3||e.screenX>n-s-3||e.screenY<c+3||e.screenY>r-c-3||this.overlapsPlacedLabel(e,i))){e.placed=!0;return}}e.sprite.visible=!1}overlapsPlacedLabel(e,t){for(let n=0;n<t;n++){let t=this.labels[this.placementOrder[n]];if(!t.placed)continue;let r=Math.abs(e.screenX-t.screenX)<(e.screenWidth+t.screenWidth)*.5+3,i=Math.abs(e.screenY-t.screenY)<(e.screenHeight+t.screenHeight)*.5+3;if(r&&i)return!0}return!1}dispose(){this.clear(),this.group.removeFromParent(),this.lineMaterial.dispose()}createWall(e){let t=new c7(e,this.lineMaterial);return t.frustumCulled=!1,t.renderOrder=-1,this.group.add(t),t}addTickLabels(){for(let e of this.x.ticks.slice(1,-1))this.addLabel(sF(e+this.origin[0],this.x.step),`x`,e);for(let e of this.y.ticks.slice(1,-1))this.addLabel(sF(e+this.origin[1],this.y.step),`y`,e);for(let e of this.z.ticks.slice(1,-1))this.addLabel(sF(e+this.origin[2],this.z.step),`z`,e)}addAxisLabels(){this.addLabel(this.axisNames[0],`x`,null),this.addLabel(this.axisNames[1],`y`,null),this.addLabel(this.axisNames[2],`z`,null)}addLabel(e,t,n){let r=fF(e,n===null?32:22);this.group.add(r.sprite),this.labels.push({sprite:r.sprite,aspect:r.aspect,axis:t,value:n,basePosition:new Z,projected:new Z,screenX:0,screenY:0,screenWidth:0,screenHeight:0,placed:!1})}clear(){this.walls&&=(this.walls.xy.geometry.dispose(),this.walls.xz.geometry.dispose(),this.walls.yz.geometry.dispose(),null);for(let e of this.labels){let t=e.sprite.material;t.map?.dispose(),t.dispose(),e.sprite.removeFromParent()}this.labels.length=0,this.group.children.length>0&&this.group.clear()}},hF={type:`change`},gF={type:`start`},_F={type:`end`},vF=new ev,yF=new v4,bF=Math.cos(70*E_.DEG2RAD),xF=class extends p_{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction=`none`,this.enabled=!0,this.target=new Z,this.cursor=new Z,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:Eh.ROTATE,MIDDLE:Eh.DOLLY,RIGHT:Eh.PAN},this.touches={ONE:eg.ROTATE,TWO:eg.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(e){e.addEventListener(`keydown`,z),this._domElementKeyEvents=e},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener(`keydown`,z),this._domElementKeyEvents=null},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(hF),n.update(),i=r.NONE},this.update=function(){let t=new Z,u=new T1().setFromUnitVectors(e.up,new Z(0,1,0)),d=u.clone().invert(),f=new Z,p=new T1,m=new Z,h=2*Math.PI;return function(g=null){let _=n.object.position;t.copy(_).sub(n.target),t.applyQuaternion(u),o.setFromVector3(t),n.autoRotate&&i===r.NONE&&T(g===null?2*Math.PI/60/60*n.autoRotateSpeed:2*Math.PI/60*n.autoRotateSpeed*g),n.enableDamping?(o.theta+=s.theta*n.dampingFactor,o.phi+=s.phi*n.dampingFactor):(o.theta+=s.theta,o.phi+=s.phi);let v=n.minAzimuthAngle,S=n.maxAzimuthAngle;isFinite(v)&&isFinite(S)&&(v<-Math.PI?v+=h:v>Math.PI&&(v-=h),S<-Math.PI?S+=h:S>Math.PI&&(S-=h),v<=S?o.theta=Math.max(v,Math.min(S,o.theta)):o.theta=o.theta>(v+S)/2?Math.max(v,o.theta):Math.min(S,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(l,n.dampingFactor):n.target.add(l),n.target.sub(n.cursor),n.target.clampLength(n.minTargetRadius,n.maxTargetRadius),n.target.add(n.cursor),n.zoomToCursor&&x||n.object.isOrthographicCamera?o.radius=N(o.radius):o.radius=N(o.radius*c),t.setFromSpherical(o),t.applyQuaternion(d),_.copy(n.target).add(t),n.object.lookAt(n.target),n.enableDamping===!0?(s.theta*=1-n.dampingFactor,s.phi*=1-n.dampingFactor,l.multiplyScalar(1-n.dampingFactor)):(s.set(0,0,0),l.set(0,0,0));let C=!1;if(n.zoomToCursor&&x){let r=null;if(n.object.isPerspectiveCamera){let e=t.length();r=N(e*c);let i=e-r;n.object.position.addScaledVector(y,i),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let e=new Z(b.x,b.y,0);e.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),C=!0;let i=new Z(b.x,b.y,0);i.unproject(n.object),n.object.position.sub(i).add(e),n.object.updateMatrixWorld(),r=t.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),n.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(r).add(n.object.position):(vF.origin.copy(n.object.position),vF.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(vF.direction))<bF?e.lookAt(n.target):(yF.setFromNormalAndCoplanarPoint(n.object.up,n.target),vF.intersectPlane(yF,n.target))))}else n.object.isOrthographicCamera&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/c)),n.object.updateProjectionMatrix(),C=!0);return c=1,x=!1,C||f.distanceToSquared(n.object.position)>a||8*(1-p.dot(n.object.quaternion))>a||m.distanceToSquared(n.target)>0?(n.dispatchEvent(hF),f.copy(n.object.position),p.copy(n.object.quaternion),m.copy(n.target),!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener(`contextmenu`,he),n.domElement.removeEventListener(`pointerdown`,pe),n.domElement.removeEventListener(`pointercancel`,me),n.domElement.removeEventListener(`wheel`,R),n.domElement.removeEventListener(`pointermove`,L),n.domElement.removeEventListener(`pointerup`,me),n._domElementKeyEvents!==null&&(n._domElementKeyEvents.removeEventListener(`keydown`,z),n._domElementKeyEvents=null)};let n=this,r={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},i=r.NONE,a=1e-6,o=new g9,s=new g9,c=1,l=new Z,u=new X,d=new X,f=new X,p=new X,m=new X,h=new X,g=new X,_=new X,v=new X,y=new Z,b=new X,x=!1,S=[],C={};function w(e){let t=Math.abs(e)/(100*(window.devicePixelRatio|0));return .95**(n.zoomSpeed*t)}function T(e){s.theta-=e}function E(e){s.phi-=e}let D=function(){let e=new Z;return function(t,n){e.setFromMatrixColumn(n,0),e.multiplyScalar(-t),l.add(e)}}(),O=function(){let e=new Z;return function(t,r){n.screenSpacePanning===!0?e.setFromMatrixColumn(r,1):(e.setFromMatrixColumn(r,0),e.crossVectors(n.object.up,e)),e.multiplyScalar(t),l.add(e)}}(),k=function(){let e=new Z;return function(t,r){let i=n.domElement;if(n.object.isPerspectiveCamera){let a=n.object.position;e.copy(a).sub(n.target);let o=e.length();o*=Math.tan(n.object.fov/2*Math.PI/180),D(2*t*o/i.clientHeight,n.object.matrix),O(2*r*o/i.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?(D(t*(n.object.right-n.object.left)/n.object.zoom/i.clientWidth,n.object.matrix),O(r*(n.object.top-n.object.bottom)/n.object.zoom/i.clientHeight,n.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),n.enablePan=!1)}}();function A(e){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),n.enableZoom=!1)}function j(e){n.object.isPerspectiveCamera||n.object.isOrthographicCamera?c*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),n.enableZoom=!1)}function M(e,t){if(!n.zoomToCursor)return;x=!0;let r=n.domElement.getBoundingClientRect(),i=e-r.left,a=t-r.top,o=r.width,s=r.height;b.x=i/o*2-1,b.y=-(a/s)*2+1,y.set(b.x,b.y,1).unproject(n.object).sub(n.object.position).normalize()}function N(e){return Math.max(n.minDistance,Math.min(n.maxDistance,e))}function P(e){u.set(e.clientX,e.clientY)}function ee(e){M(e.clientX,e.clientX),g.set(e.clientX,e.clientY)}function te(e){p.set(e.clientX,e.clientY)}function ne(e){d.set(e.clientX,e.clientY),f.subVectors(d,u).multiplyScalar(n.rotateSpeed);let t=n.domElement;T(2*Math.PI*f.x/t.clientHeight),E(2*Math.PI*f.y/t.clientHeight),u.copy(d),n.update()}function re(e){_.set(e.clientX,e.clientY),v.subVectors(_,g),v.y>0?A(w(v.y)):v.y<0&&j(w(v.y)),g.copy(_),n.update()}function ie(e){m.set(e.clientX,e.clientY),h.subVectors(m,p).multiplyScalar(n.panSpeed),k(h.x,h.y),p.copy(m),n.update()}function ae(e){if(S.length===1)u.set(e.pageX,e.pageY);else{let t=ge(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);u.set(n,r)}}function oe(e){if(S.length===1)p.set(e.pageX,e.pageY);else{let t=ge(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);p.set(n,r)}}function se(e){let t=ge(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);g.set(0,i)}function ce(e){n.enableZoom&&se(e),n.enablePan&&oe(e)}function le(e){n.enableZoom&&se(e),n.enableRotate&&ae(e)}function ue(e){if(S.length==1)d.set(e.pageX,e.pageY);else{let t=ge(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);d.set(n,r)}f.subVectors(d,u).multiplyScalar(n.rotateSpeed);let t=n.domElement;T(2*Math.PI*f.x/t.clientHeight),E(2*Math.PI*f.y/t.clientHeight),u.copy(d)}function de(e){if(S.length===1)m.set(e.pageX,e.pageY);else{let t=ge(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);m.set(n,r)}h.subVectors(m,p).multiplyScalar(n.panSpeed),k(h.x,h.y),p.copy(m)}function F(e){let t=ge(e),r=e.pageX-t.x,i=e.pageY-t.y,a=Math.sqrt(r*r+i*i);_.set(0,a),v.set(0,(_.y/g.y)**+n.zoomSpeed),A(v.y),g.copy(_),M((e.pageX+t.x)*.5,(e.pageY+t.y)*.5)}function fe(e){n.enableZoom&&F(e),n.enablePan&&de(e)}function I(e){n.enableZoom&&F(e),n.enableRotate&&ue(e)}function pe(e){n.enabled!==!1&&(S.length===0&&(n.domElement.setPointerCapture(e.pointerId),n.domElement.addEventListener(`pointermove`,L),n.domElement.addEventListener(`pointerup`,me)),function(e){S.push(e.pointerId)}(e),e.pointerType===`touch`?function(e){switch(B(e),S.length){case 1:switch(n.touches.ONE){case eg.ROTATE:if(n.enableRotate===!1)return;ae(e),i=r.TOUCH_ROTATE;break;case eg.PAN:if(n.enablePan===!1)return;oe(e),i=r.TOUCH_PAN;break;default:i=r.NONE}break;case 2:switch(n.touches.TWO){case eg.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;ce(e),i=r.TOUCH_DOLLY_PAN;break;case eg.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;le(e),i=r.TOUCH_DOLLY_ROTATE;break;default:i=r.NONE}break;default:i=r.NONE}i!==r.NONE&&n.dispatchEvent(gF)}(e):function(e){let t;switch(e.button){case 0:t=n.mouseButtons.LEFT;break;case 1:t=n.mouseButtons.MIDDLE;break;case 2:t=n.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Eh.DOLLY:if(n.enableZoom===!1)return;ee(e),i=r.DOLLY;break;case Eh.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(n.enablePan===!1)return;te(e),i=r.PAN}else{if(n.enableRotate===!1)return;P(e),i=r.ROTATE}break;case Eh.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(n.enableRotate===!1)return;P(e),i=r.ROTATE}else{if(n.enablePan===!1)return;te(e),i=r.PAN}break;default:i=r.NONE}i!==r.NONE&&n.dispatchEvent(gF)}(e))}function L(e){n.enabled!==!1&&(e.pointerType===`touch`?function(e){switch(B(e),i){case r.TOUCH_ROTATE:if(n.enableRotate===!1)return;ue(e),n.update();break;case r.TOUCH_PAN:if(n.enablePan===!1)return;de(e),n.update();break;case r.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;fe(e),n.update();break;case r.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;I(e),n.update();break;default:i=r.NONE}}(e):function(e){switch(i){case r.ROTATE:if(n.enableRotate===!1)return;ne(e);break;case r.DOLLY:if(n.enableZoom===!1)return;re(e);break;case r.PAN:if(n.enablePan===!1)return;ie(e)}}(e))}function me(e){(function(e){delete C[e.pointerId];for(let t=0;t<S.length;t++)if(S[t]==e.pointerId){S.splice(t,1);return}})(e),S.length===0&&(n.domElement.releasePointerCapture(e.pointerId),n.domElement.removeEventListener(`pointermove`,L),n.domElement.removeEventListener(`pointerup`,me)),n.dispatchEvent(_F),i=r.NONE}function R(e){n.enabled!==!1&&n.enableZoom!==!1&&i===r.NONE&&(e.preventDefault(),n.dispatchEvent(gF),function(e){M(e.clientX,e.clientY),e.deltaY<0?j(w(e.deltaY)):e.deltaY>0&&A(w(e.deltaY)),n.update()}(e),n.dispatchEvent(_F))}function z(e){n.enabled!==!1&&n.enablePan!==!1&&function(e){let t=!1;switch(e.code){case n.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?E(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(0,n.keyPanSpeed),t=!0;break;case n.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?E(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(0,-n.keyPanSpeed),t=!0;break;case n.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?T(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(n.keyPanSpeed,0),t=!0;break;case n.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?T(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):k(-n.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),n.update())}(e)}function he(e){n.enabled!==!1&&e.preventDefault()}function B(e){let t=C[e.pointerId];t===void 0&&(t=new X,C[e.pointerId]=t),t.set(e.pageX,e.pageY)}function ge(e){let t=e.pointerId===S[0]?S[1]:S[0];return C[t]}n.domElement.addEventListener(`contextmenu`,he),n.domElement.addEventListener(`pointerdown`,pe),n.domElement.addEventListener(`pointercancel`,me),n.domElement.addEventListener(`wheel`,R,{passive:!1}),this.update()}},SF=.02;function CF(e){return Math.min(8e3,Math.max(500,Math.round(30/e)))}function wF(e,t,n,r,i,a,o){let s=CF(r),c=Math.max(s,a),l=Array.from(e),u=Array.from(e),d=new Float64Array(c*3),f=new t0(new Z(1/0,1/0,1/0),new Z(-1/0,-1/0,-1/0)),p=s,m=f.clone(),h=s,g=0,_=0;for(;_<c;_++){tC(l,t.derivative,n,r),nC(l)&&rC(l,u)||iC(l,e);let a=_*3;if(fC(l,i,u,d,a),f.expandByPoint(new Z(d[a],d[a+1],d[a+2])),_+1===h){let e=f.min.distanceTo(f.max);if(_+1===s)g=e,m=f.clone();else{if((g<=2**-52?e>2**-52?1/0:0:(e-g)/g)<=SF)break;p=_+1,m=f.clone(),g=e}if(!o||h>=c)break;h=Math.min(c,h*2)}}return{bounds:m,points:d.slice(0,p*3)}}var TF=.08,EF=60,eI=2e5,tI=80,nI=class{camera=new l4(50,1,.1,5e3);controls;autoRotate=!1;controlsActive=!1;adjusted=!1;fittedCenter=new Z;fittedRadius=0;fittedPoints=new Float64Array;extendedFitTimer=0;get target(){return this.controls.target}get fitCenter(){return this.fittedCenter}get fitRadius(){return this.fittedRadius}get fitPoints(){return this.fittedPoints}get wasAdjusted(){return this.adjusted}constructor(e){this.controls=new xF(this.camera,e),this.controls.enableDamping=!0,this.controls.dampingFactor=TF,this.controls.autoRotateSpeed=1.5,this.controls.addEventListener(`start`,this.onControlsStart),this.controls.addEventListener(`end`,this.onControlsEnd),this.controls.autoRotate=!1}setAutoRotate(e){this.autoRotate=e}resize(e,t){this.camera.aspect=e/t,this.camera.updateProjectionMatrix()}measure(e,t,n,r,i){let a=Array.from(e),o=Array.from(e),s=new Float32Array(3),c=CF(r),l=new t0;l.min.set(1/0,1/0,1/0),l.max.set(-1/0,-1/0,-1/0);for(let u=0;u<c;u++)tC(a,t.derivative,n,r),nC(a)&&rC(a,o)||iC(a,e),fC(a,i,o,s,0),l.min.x=Math.min(l.min.x,s[0]),l.min.y=Math.min(l.min.y,s[1]),l.min.z=Math.min(l.min.z,s[2]),l.max.x=Math.max(l.max.x,s[0]),l.max.y=Math.max(l.max.y,s[1]),l.max.z=Math.max(l.max.z,s[2]);return l}fit(e,t,n,r,i,a){window.clearTimeout(this.extendedFitTimer),this.clearControlMomentum();let o=wF(e,t,n,r,i,CF(r),!1),s=this.applyFit(o.points,o.bounds,e.length,a);if(o.points.length/3<eI){let s=Array.from(e),c={...n},l=[...i],u=a?.clone();this.extendedFitTimer=window.setTimeout(()=>{if(this.adjusted)return;let e=wF(s,t,c,r,l,eI,!0);e.points.length>o.points.length&&this.applyFit(e.points,e.bounds,s.length,u)},tI)}return s}fitSettled(e,t,n,r,i,a){window.clearTimeout(this.extendedFitTimer);let o=this.measure(e,t,n,r,i),s=Array.from(e),c={...n},l=[...i],u=a?.clone();return this.extendedFitTimer=window.setTimeout(()=>{if(this.adjusted)return;let e=wF(s,t,c,r,l,eI,!0);this.applyFit(e.points,e.bounds,s.length,u)},tI),o}applyFit(e,t,n,r){this.clearControlMomentum();let i=new Float64Array((e.length/3+8)*3);i.set(e);let a=e.length/3,o=n===2?new Z(0,0,1):new Z(.6,.35,1).normalize(),s=new Z(0,1,0).cross(o).normalize(),c=new Z().crossVectors(o,s);if(r)for(let e=0;e<8;e++){let t=a*3;i[t]=e&1?r.max.x:r.min.x,i[t+1]=e&2?r.max.y:r.min.y,i[t+2]=e&4?r.max.z:r.min.z,a++}if(!r&&a>0){this.fittedPoints=e.slice(),this.fittedCenter.copy(t.getCenter(new Z)),this.fittedRadius=0;for(let e=0;e<a;e++){let t=e*3,n=i[t]-this.fittedCenter.x,r=i[t+1]-this.fittedCenter.y,a=i[t+2]-this.fittedCenter.z;this.fittedRadius=Math.max(this.fittedRadius,Math.hypot(n,r,a))}}let l=1/0,u=1/0,d=1/0,f=-1/0,p=-1/0,m=-1/0;for(let e=0;e<a;e++){let t=e*3,n=i[t],r=i[t+1],a=i[t+2],h=n*s.x+r*s.y+a*s.z,g=n*c.x+r*c.y+a*c.z,_=n*o.x+r*o.y+a*o.z;l=Math.min(l,h),u=Math.min(u,g),d=Math.min(d,_),f=Math.max(f,h),p=Math.max(p,g),m=Math.max(m,_),i[t]=h,i[t+1]=g,i[t+2]=_}let h=.5*(d+m),g=Math.tan(E_.degToRad(this.camera.fov/2)),_=Math.max(this.camera.aspect,2**-52),v=Math.max(f-l,p-u,m-d);if(a===0||!Number.isFinite(v)||v<=1e-6)return this.controls.target.set(0,0,0),this.camera.position.set(o.x,o.y,o.z),this.camera.near=.01,this.camera.far=100,this.camera.updateProjectionMatrix(),this.controls.update(),t;let y=e=>{let t=0,n=0,r=l,o=f;for(let n=0;n<24;n++){t=.5*(r+o);let n=1/0,s=-1/0;for(let r=0;r<a;r++){let a=r*3,o=e+h-i[a+2],c=(i[a]-t)/(o*g*_);n=Math.min(n,c),s=Math.max(s,c)}n+s>0?r=t:o=t}r=u,o=p;for(let t=0;t<24;t++){n=.5*(r+o);let t=1/0,s=-1/0;for(let r=0;r<a;r++){let a=r*3,o=e+h-i[a+2],c=(i[a+1]-n)/(o*g);t=Math.min(t,c),s=Math.max(s,c)}t+s>0?r=n:o=n}let s=1/0,c=1/0,d=-1/0,m=-1/0;for(let r=0;r<a;r++){let a=r*3,o=e+h-i[a+2],l=(i[a]-t)/(o*g*_),u=(i[a+1]-n)/(o*g);s=Math.min(s,l),c=Math.min(c,u),d=Math.max(d,l),m=Math.max(m,u)}return[Math.max(d-s,m-c),t,n]},b=m-d,x=m-h+Math.max(b,v,1)*1e-6,S=Math.max(x*2,1);for(;y(S)[0]>1.7;)S*=2;for(let e=0;e<36;e++){let e=.5*(x+S);y(e)[0]>1.7?x=e:S=e}let[,C,w]=y(S),T=S+h-m,E=S+h-d,D=new Z().copy(s).multiplyScalar(C).addScaledVector(c,w).addScaledVector(o,h);return this.controls.target.copy(D),this.camera.position.set(D.x+o.x*S,D.y+o.y*S,D.z+o.z*S),this.camera.near=Math.min(T*.5,Math.max(T*.01,2**-52)),this.camera.far=Math.max(E*100,1),this.camera.updateProjectionMatrix(),this.controls.update(),this.adjusted=!1,t}update(e){if(this.controls.dampingFactor=1-.92**(e*EF),this.autoRotate&&!this.controlsActive){let t=2*Math.PI/60*this.controls.autoRotateSpeed*e,n=Math.sin(-t),r=Math.cos(t),i=this.camera.position.x-this.controls.target.x,a=this.camera.position.z-this.controls.target.z;this.camera.position.x=this.controls.target.x+i*r+a*n,this.camera.position.z=this.controls.target.z-i*n+a*r}this.controls.update(e)}dispose(){window.clearTimeout(this.extendedFitTimer),this.controls.removeEventListener(`start`,this.onControlsStart),this.controls.removeEventListener(`end`,this.onControlsEnd),this.controls.dispose()}clearControlMomentum(){let e=this.controls.enableDamping,t=this.autoRotate;this.controls.enableDamping=!1,this.autoRotate=!1,this.controls.update(),this.controls.enableDamping=e,this.autoRotate=t}onControlsStart=()=>{this.controlsActive=!0,this.adjusted=!0};onControlsEnd=()=>{this.controlsActive=!1}},rI=class{host;renderer;camera;panel=document.getElementById(`panel`);resizeObserver;pending=!0;viewportLeft=-1;viewportWidth=-1;viewportHeight=-1;constructor(e,t,n){this.host=e,this.renderer=t,this.camera=n,this.resizeObserver=new ResizeObserver(this.requestResize),this.panel&&this.resizeObserver.observe(this.panel),window.addEventListener(`resize`,this.requestResize)}initialize(){this.renderer.domElement.style.position=`fixed`,this.renderer.domElement.style.top=`0`,this.host.appendChild(this.renderer.domElement),this.resize()}get resizePending(){return this.pending}get left(){return this.viewportLeft}get width(){return this.viewportWidth}get height(){return this.viewportHeight}resize(){let e=this.panel?.getBoundingClientRect().right??0,t=Math.max(1,window.innerWidth-e),n=Math.max(1,window.innerHeight);return e===this.viewportLeft&&t===this.viewportWidth&&n===this.viewportHeight?(this.pending=!1,!1):(this.viewportLeft=e,this.viewportWidth=t,this.viewportHeight=n,this.renderer.domElement.style.left=`${e}px`,this.renderer.setSize(t,n),document.documentElement.style.setProperty(`--panel-edge`,`${e}px`),this.camera.resize(t,n),this.pending=!1,!0)}dispose(){window.removeEventListener(`resize`,this.requestResize),this.resizeObserver.disconnect(),document.documentElement.style.removeProperty(`--panel-edge`)}requestResize=()=>{this.pending=!0}},iI=2.5;function aI(e,t,n){e.line.visible=n&&t===`lines`,e.points.visible=n&&t===`points`}var oI=class{box=new t0;reset(){this.box.makeEmpty()}expand(e,t,n){let r=dC(e,n[0])-dC(t,n[0]),i=dC(e,n[1])-dC(t,n[1]),a=dC(e,n[2])-dC(t,n[2]);this.box.min.x=Math.min(this.box.min.x,r),this.box.min.y=Math.min(this.box.min.y,i),this.box.min.z=Math.min(this.box.min.z,a),this.box.max.x=Math.max(this.box.max.x,r),this.box.max.y=Math.max(this.box.max.y,i),this.box.max.z=Math.max(this.box.max.z,a)}expandRange(e,t,n,r,i,a){this.box.min.x=Math.min(this.box.min.x,e),this.box.min.y=Math.min(this.box.min.y,t),this.box.min.z=Math.min(this.box.min.z,n),this.box.max.x=Math.max(this.box.max.x,r),this.box.max.y=Math.max(this.box.max.y,i),this.box.max.z=Math.max(this.box.max.z,a)}};function sI(e,t,n){let r=[],i=null;try{for(let n=0;n<e;n++)r.push(t(n));return i=n(r),{particles:r,head:i}}catch{for(let e of r)e.geometry.dispose();return i?.geometry.dispose(),null}}function cI(e,t){return t<e.length?e[t]:0}function lI(e,t){for(let n=0;n<e.length;n++)if(!Number.isFinite(e[n])||Math.abs(e[n]-(t[n]??0))>34028234e31)return!1;return!0}var uI=20,dI=4e3,fI=class{scene;lineMaterial;pointMaterial;particles=[];headPoints;headPosition;headPositionAttribute;headGeometry;headColor;headColorAttribute;particleCapacity;tailCapacity;count;tail;palette;singleColor;customPalette;trajectory;dimensions;axes;tailGradient;renderOrigin=[0,0,0];bounds=new oI;constructor(e,t,n,r,i){this.scene=e,this.lineMaterial=n,this.pointMaterial=r,this.count=i.count,this.tail=i.tail,this.palette=i.palette,this.singleColor=i.singleColor,this.customPalette=i.customPalette,this.trajectory=i.trajectory,this.dimensions=i.dimensions,this.axes=cC(i.axes),this.particleCapacity=Math.max(uI,this.count),this.tailCapacity=this.count<=uI?Math.max(dI,this.tail):this.tail,this.tailGradient=new Float32Array(this.tailCapacity),this.updateTailGradient();try{this.createInitialBuffers();let e=this.createHeadBuffers(this.particles);this.headPosition=e.position,this.headPositionAttribute=e.attribute,this.headGeometry=e.geometry,this.headColor=e.color,this.headColorAttribute=e.colorAttribute}catch{throw this.clearParticles(),Error(`Не удалось создать буферы частиц`)}this.headGeometry.setDrawRange(0,this.count),this.headPoints=new m7(this.headGeometry,t),this.headPoints.frustumCulled=!1,this.scene.add(this.headPoints)}setTrajectory(e){this.trajectory=e;for(let t=0;t<this.particles.length;t++)aI(this.particles[t],e,t<this.count)}setAxes(e){this.axes=cC(e),function(e,t,n,r,i,a,o){o.reset();for(let s=0;s<e.length;s++){let c=e[s];for(let e=0;e<c.count;e++){let t=e*n;fC(c.graphPosition.subarray(t,t+n),r,i,c.position,e*3)}c.positionAttribute.needsUpdate=!0,fC(c.state,r,i,a,s*3),s<t&&mC(o,c,n,i,r)}}(this.particles,this.count,this.dimensions,this.axes,this.renderOrigin,this.headPosition,this.bounds),this.headPositionAttribute.needsUpdate=!0}setPalette(e,t,n){this.palette=e,this.singleColor=t,this.customPalette=n,this.updateColors()}setParticleCount(e){let t=this.count;if(!this.growBuffers(e,this.tail))return!1;this.count=e;for(let t=0;t<this.particles.length;t++)aI(this.particles[t],this.trajectory,t<e);for(let n=t;n<e;n++){let e=this.particles[n];pC(e.start,this.particles[0].start,n,this.dimensions),this.seed(e),this.copyHeadState(n,e),this.bounds.expand(e.start,this.renderOrigin,this.axes)}return this.updateColors(),this.headPositionAttribute.needsUpdate=!0,this.headGeometry.setDrawRange(0,e),!0}setTail(e){if(!this.growBuffers(this.count,e))return!1;this.tail=e,this.updateTailGradient();for(let t=0;t<this.particles.length;t++){let n=this.particles[t];n.count>e&&(n.position.copyWithin(0,(n.count-e)*3,n.count*3),n.graphPosition.copyWithin(0,(n.count-e)*this.dimensions,n.count*this.dimensions),n.time.copyWithin(0,n.count-e,n.count),n.count=e,n.geometry.setDrawRange(0,e))}return this.updateColors(),!0}applyCapacity(e,t){let n=Math.max(uI,e),r=Math.max(1,t),i=sI(n,e=>this.createParticle(e,r),e=>this.createHeadBuffers(e));return i?(this.adoptBuffers(i.particles,i.head),this.particleCapacity=n,this.tailCapacity=r,!0):!1}setDimensions(e,t){if(e===this.dimensions)return this.axes=cC(t),!0;let n=this.dimensions;this.dimensions=e,this.axes=cC(t);let r=sI(this.particleCapacity,e=>this.createParticle(e,this.tailCapacity),e=>this.createHeadBuffers(e));return r?(this.adoptBuffers(r.particles,r.head),this.updateColors(),!0):(this.dimensions=n,!1)}configure(e){this.count=e.count,this.tail=e.tail,this.palette=e.palette,this.singleColor=e.singleColor,this.customPalette=e.customPalette,this.trajectory=e.trajectory,this.dimensions=e.dimensions,this.axes=cC(e.axes),this.updateTailGradient(),this.updateColors()}rebuild(e){this.bounds.reset();for(let t=0;t<this.particles.length;t++){let n=this.particles[t];pC(n.start,e,t,this.dimensions),this.seed(n),aI(n,this.trajectory,t<this.count),this.copyHeadState(t,n),t<this.count&&this.bounds.expand(n.start,this.renderOrigin,this.axes)}this.headPositionAttribute.needsUpdate=!0,this.headGeometry.setDrawRange(0,this.count)}setRenderOrigin(e){this.renderOrigin=Array.from(e)}advance(e,t,n,r,i){let a=function(e){let{particles:t,count:n,tail:r,dimensions:i,axes:a,origin:o,bounds:s,headPosition:c,steps:l,derivative:u,parameters:d,dt:f,startTime:p}=e,m=Math.min(l,r),h=l-m,g=a[0],_=a[1],v=a[2],y=cI(o,g),b=cI(o,_),x=cI(o,v),S=s.box.min.x,C=s.box.min.y,w=s.box.min.z,T=s.box.max.x,E=s.box.max.y,D=s.box.max.z,O=!1;for(let e=0;e<n;e++){let n=t[e],a=n.count,s=a+m-r;s>0&&(n.position.copyWithin(0,s*3,a*3),n.graphPosition.copyWithin(0,s*i,a*i),n.time.copyWithin(0,s,a),a-=s);for(let e=0;e<l;e++){if(tC(n.state,u,d,f),lI(n.state,o)||(O=!0,iC(n.state,n.start),a=0),e<h)continue;let t=a*3,r=cI(n.state,g)-y,s=cI(n.state,_)-b,c=cI(n.state,v)-x;n.position[t]=r,n.position[t+1]=s,n.position[t+2]=c;let l=a*i;if(i===3)n.graphPosition[l]=n.state[0],n.graphPosition[l+1]=n.state[1],n.graphPosition[l+2]=n.state[2];else for(let e=0;e<i;e++)n.graphPosition[l+e]=n.state[e];n.time[a]=p+(e+1)*f,S=Math.min(S,r),C=Math.min(C,s),w=Math.min(w,c),T=Math.max(T,r),E=Math.max(E,s),D=Math.max(D,c),a++}n.count=a,n.geometry.setDrawRange(0,a),n.positionAttribute.needsUpdate=!0;let k=e*3;c[k]=cI(n.state,g)-y,c[k+1]=cI(n.state,_)-b,c[k+2]=cI(n.state,v)-x}return s.expandRange(S,C,w,T,E,D),O}({particles:this.particles,count:this.count,tail:this.tail,dimensions:this.dimensions,axes:this.axes,origin:this.renderOrigin,bounds:this.bounds,headPosition:this.headPosition,steps:e,derivative:t,parameters:n,dt:r,startTime:i});return this.count>0&&(this.headPositionAttribute.needsUpdate=!0),a}dispose(){this.headPoints.removeFromParent(),this.clearParticles(),this.headGeometry.dispose()}getActiveCount(){return this.count}getTailCount(e){return this.particles[e].count}getPosition(e){return this.particles[e].graphPosition}getTime(e){return this.particles[e].time}getBounds(){return this.bounds.box}getDimensions(){return this.dimensions}getGraphColor(e){return this.particles[e].graphColor}getGraphRgb(e){return this.particles[e].graphRgb}getMovingParticles(){return this.particles.slice(0,this.count).map(e=>({state:[...e.state],points:e.position.slice(0,e.count*3)}))}seed(e){iC(e.state,e.start),e.count=0,e.geometry.setDrawRange(0,0)}copyHeadState(e,t){this.writeHeadState(e,t)}writeHeadState(e,t){fC(t.state,this.axes,this.renderOrigin,this.headPosition,e*3)}createParticle(e,t,n){return function(e){let t=new Float32Array(e.capacity*3),n=new Float64Array(e.capacity*e.dimensions),r=new Float32Array(e.capacity*3),i=new s2,a=new Float64Array(e.capacity),o=new Cy(t,3);o.setUsage(u_),i.setAttribute(`position`,o),i.setAttribute(`color`,new Cy(r,3)),i.setDrawRange(0,0);let s=function(e,t,n,r){let i=new a7(e,t),a=new m7(e,n);return i.frustumCulled=!1,a.frustumCulled=!1,aI({line:i,points:a},r,!0),{line:i,points:a}}(i,e.lineMaterial,e.pointMaterial,e.trajectory),c=mp(e.palette,e.index,e.count,e.singleColor,e.customPalette),l={geometry:i,position:t,graphPosition:n,time:a,positionAttribute:o,color:new gy().setRGB(c.r,c.g,c.b,t_),graphColor:``,graphRgb:new Uint8ClampedArray(3),...s,start:e.source?[...e.source.start]:Array(e.dimensions).fill(0),state:e.source?[...e.source.state]:Array(e.dimensions).fill(0),count:e.source?.count??0};return e.source&&(t.set(e.source.position.subarray(0,l.count*3)),n.set(e.source.graphPosition.subarray(0,l.count*e.dimensions)),a.set(e.source.time.subarray(0,l.count)),i.setDrawRange(0,l.count)),aI(l,e.trajectory,e.index<e.count),l}({capacity:t,dimensions:this.dimensions,index:e,count:this.count,palette:this.palette,singleColor:this.singleColor,customPalette:this.customPalette,trajectory:this.trajectory,lineMaterial:this.lineMaterial,pointMaterial:this.pointMaterial,source:n})}createHeadBuffers(e){return function(e,t,n){let r=new Float32Array(e.length*3),i=new Float32Array(e.length*3);for(let a=0;a<e.length;a++){let o=e[a];fC(o.state,t,n,r,a*3),i[a*3]=o.color.r,i[a*3+1]=o.color.g,i[a*3+2]=o.color.b}let a=new s2,o=new Cy(r,3);o.setUsage(u_),a.setAttribute(`position`,o);let s=new Cy(i,3);return a.setAttribute(`color`,s),{position:r,attribute:o,geometry:a,color:i,colorAttribute:s}}(e,this.axes,this.renderOrigin)}createInitialBuffers(){for(let e=0;e<this.particleCapacity;e++){let t=this.createParticle(e,this.tailCapacity);this.particles.push(t),this.scene.add(t.line),this.scene.add(t.points)}}clearParticles(){for(let e of this.particles)this.scene.remove(e.line),this.scene.remove(e.points),e.geometry.dispose();this.particles.length=0}growBuffers(e,t){let n=Math.max(this.particleCapacity,e),r=Math.max(this.tailCapacity,t);if(n===this.particleCapacity&&r===this.tailCapacity)return!0;let i=sI(n,e=>this.createParticle(e,r,this.particles[e]),e=>this.createHeadBuffers(e));return i?(this.adoptBuffers(i.particles,i.head),this.particleCapacity=n,this.tailCapacity=r,!0):!1}updateColors(){for(let e=0;e<this.particles.length;e++){let t=this.particles[e],n=t.color,r=mp(this.palette,e,this.count,this.singleColor,this.customPalette);n.setRGB(r.r,r.g,r.b,t_),t.graphColor=`rgb(${Math.round(r.r*255)} ${Math.round(r.g*255)} ${Math.round(r.b*255)})`,t.graphRgb[0]=Math.round(r.r*255),t.graphRgb[1]=Math.round(r.g*255),t.graphRgb[2]=Math.round(r.b*255);let i=t.geometry.getAttribute(`color`),a=i.array;for(let e=0;e<this.tail;e++){let t=this.tailGradient[e];a[e*3]=n.r*t,a[e*3+1]=n.g*t,a[e*3+2]=n.b*t}i.needsUpdate=!0,this.headColor[e*3]=n.r,this.headColor[e*3+1]=n.g,this.headColor[e*3+2]=n.b}this.headColorAttribute.needsUpdate=!0}updateTailGradient(){this.tailGradient.length<this.tailCapacity&&(this.tailGradient=new Float32Array(this.tailCapacity));let e=Math.max(1,this.tail-1);for(let t=0;t<this.tail;t++)this.tailGradient[t]=(t/e)**1.7}adoptBuffers(e,t){this.clearParticles();for(let t of e)this.particles.push(t),this.scene.add(t.line),this.scene.add(t.points);this.headGeometry.dispose(),this.headPosition=t.position,this.headPositionAttribute=t.attribute,this.headGeometry=t.geometry,this.headColor=t.color,this.headColorAttribute=t.colorAttribute,this.headPoints.geometry=t.geometry}};function pI(e){let{minimum:t,maximum:n,origin:r,step:i}=e;return[Math.ceil((t+r)/i)*i-r,Math.floor((n+r+i*.001)/i)*i-r]}function mI(e,t){e.save(),e.font=`${t.compact?10:12}px "Segoe UI", sans-serif`,e.lineWidth=1,e.fillStyle=`#aeb8c9`,e.textBaseline=`middle`,e.textAlign=`left`,e.fillText(t.verticalTitle,t.verticalTitleLeft??(t.compact?5:12),t.top-10),function(e,t,n){let{left:r,top:i,width:a,height:o}=n,[s,c]=pI(t);e.textBaseline=`middle`,e.textAlign=`right`;for(let l=s;l<=c+t.step*.001;l+=t.step){let s=i+o-(l-t.minimum)/(t.maximum-t.minimum)*o;e.strokeStyle=`#1c2431`,e.beginPath(),e.moveTo(r,s),e.lineTo(r+a,s),e.stroke(),e.fillStyle=`#7f899c`,e.fillText(uP(l+t.origin,t.step),r-(n.compact?4:8),s)}}(e,t.vertical,t),t.horizontal&&function(e,t,n){let{left:r,top:i,width:a,height:o,rightLabelClearance:s=0}=n,c=pI(t)[0],l=-1/0;e.textBaseline=`top`,e.textAlign=`center`;for(let n=c;n<=t.maximum+t.step*.001;n+=t.step){let c=r+(n-t.minimum)/(t.maximum-t.minimum)*a;if(e.strokeStyle=`#1c2431`,e.beginPath(),e.moveTo(c,i+o),e.lineTo(c,i),e.stroke(),c>r+a-s)continue;let u=uP(n+t.origin,t.step),d=e.measureText(u).width/2;c-d>l+7&&(e.fillStyle=`#7f899c`,e.fillText(u,c,i+o+5),l=c+d)}n.horizontalTitle&&(e.fillStyle=`#aeb8c9`,e.textAlign=`right`,e.fillText(n.horizontalTitle,Math.max(r,r+a-s),i+o+(n.compact?16:18)))}(e,t.horizontal,t),e.restore()}var hI=1,gI=68,_I=22,vI=36,yI=8,bI=64,xI=23,SI=31,CI=28;function wI(){return{minimum:-1,maximum:1,step:.5,initialized:!1}}var TI=class{host;particles;canvas=document.createElement(`canvas`);context;pointCanvas=document.createElement(`canvas`);pointContext;pointImage=null;graphs=[0,1,2];trajectory=`lines`;scales=[];active=!1;width=1;height=1;pixelRatio=1;constructor(e,t){this.host=e,this.particles=t,this.canvas.id=`time-graphs`,this.canvas.setAttribute(`aria-label`,Y(`Time graphs`)),this.canvas.style.position=`fixed`,this.canvas.style.top=`0`;let n=this.canvas.getContext(`2d`,{alpha:!1,desynchronized:!0});if(!n)throw Error(`Не удалось создать поверхность графиков`);this.context=n;let r=this.pointCanvas.getContext(`2d`);if(!r)throw Error(`Не удалось создать поверхность точек`);this.pointContext=r}setOptions(e,t){this.graphs=[...e],this.trajectory=t}setActive(e){this.active=e,e?this.canvas.isConnected||this.host.appendChild(this.canvas):this.canvas.remove()}reset(){this.scales=Array.from({length:this.particles.getDimensions()},wI)}resize(e,t,n){this.width=Math.max(hI,t),this.height=Math.max(hI,n),this.pixelRatio=Math.max(1,Math.min(window.devicePixelRatio,2)),this.canvas.style.left=`${e}px`,this.canvas.style.width=`${this.width}px`,this.canvas.style.height=`${this.height}px`,this.canvas.width=Math.round(this.width*this.pixelRatio),this.canvas.height=Math.round(this.height*this.pixelRatio),this.pointCanvas.width=this.canvas.width,this.pointCanvas.height=this.canvas.height,this.pointImage=new ImageData(this.canvas.width,this.canvas.height)}render(){if(!this.active)return;this.canvas.setAttribute(`aria-label`,Y(`Time graphs`));let e=this.context;e.setTransform(this.pixelRatio,0,0,this.pixelRatio,0,0),e.fillStyle=`#05070a`,e.fillRect(0,0,this.width,this.height);let t=0;this.ensureScales();for(let e of this.graphs)t++,this.updateScale(e);if(t===0)return;let n=Math.max(hI,(this.height-CI)/t);this.trajectory===`points`&&this.pointImage?.data.fill(0);let[r,i,a]=this.timeRange(),o=0;for(let e of this.graphs)this.drawGraph(e,o*n,n,o===t-1,r,i,a),o++;this.trajectory===`points`&&this.pointImage&&(this.pointContext.putImageData(this.pointImage,0,0),e.setTransform(1,0,0,1,0,0),e.drawImage(this.pointCanvas,0,0))}dispose(){this.canvas.remove()}get compact(){return this.width<240}get plotLeft(){return this.compact?vI:gI}get plotRight(){return this.compact?yI:_I}updateScale(e){let t=1/0,n=-1/0,r=this.particles.getDimensions();for(let i=0;i<this.particles.getActiveCount();i++){let a=this.particles.getPosition(i),o=this.particles.getTailCount(i);for(let i=0;i<o;i++){let o=a[i*r+e];o<t&&(t=o),o>n&&(n=o)}}if(t===1/0)return;let i=this.scales[e];if(i.initialized&&t>=i.minimum&&n<=i.maximum)return;let a=Math.max(1,(n-t)*.12,Math.max(Math.abs(t),Math.abs(n))*1e-6);t-=a,n+=a;let o=lP(Math.max(n-t,a*4),5);i.minimum=Math.min(i.initialized?i.minimum:1/0,Math.floor(t/o)*o),i.maximum=Math.max(i.initialized?i.maximum:-1/0,Math.ceil(n/o)*o),i.step=o,i.initialized=!0}timeRange(){let e=1/0,t=-1/0;for(let n=0;n<this.particles.getActiveCount();n++){let r=this.particles.getTime(n),i=this.particles.getTailCount(n);for(let n=0;n<i;n++)r[n]<e&&(e=r[n]),r[n]>t&&(t=r[n])}return e===1/0?[0,1,.2]:(t===e&&(t=e+1),[e,t,lP(t-e,6)])}drawGraph(e,t,n,r,i,a,o){let s=t+xI,c=r?SI:8,l=t+n-c,u=l-s,d=this.width-this.plotLeft-this.plotRight;d<=0||u<=0||(this.drawGrid(e,s,l,d,r,i,a,o),this.drawTrajectories(e,s,l,d,i,a))}drawGrid(e,t,n,r,i,a,o,s){let c=this.context,l=this.scales[e],u=lC(e),d=n-t;mI(c,{left:this.plotLeft,top:t,width:r,height:d,vertical:{minimum:l.minimum,maximum:l.maximum,step:l.step,origin:0,label:Y(`${u}(t)`)},horizontal:i?{minimum:a,maximum:o,step:s,origin:0,label:Y(`t`)}:void 0,compact:this.compact,verticalTitle:Y(`${u}(t)`),horizontalTitle:i?Y(`t`):void 0,rightLabelClearance:bI})}drawTrajectories(e,t,n,r,i,a){if(this.trajectory===`points`){this.drawPoints(e,t,n,r,i,a);return}let o=this.context,s=this.particles.getDimensions(),c=this.scales[e],l=n-t;for(let t=0;t<this.particles.getActiveCount();t++){let u=this.particles.getPosition(t),d=this.particles.getTime(t),f=this.particles.getTailCount(t);o.strokeStyle=this.particles.getGraphColor(t),o.fillStyle=o.strokeStyle,o.beginPath();for(let t=0;t<f;t++){let f=this.plotLeft+(d[t]-i)/(a-i)*r,p=n-(u[t*s+e]-c.minimum)/(c.maximum-c.minimum)*l;t===0?o.moveTo(f,p):o.lineTo(f,p)}f!==0&&(o.lineWidth=1,o.stroke())}}drawPoints(e,t,n,r,i,a){let o=this.pointImage;if(!o)return;let s=o.data,c=this.particles.getDimensions(),l=this.scales[e],u=n-t,d=this.pixelRatio,f=Math.max(1,Math.round(d)),p=Math.round(this.plotLeft*d),m=Math.round(t*d),h=Math.round(r*d),g=Math.round(u*d);for(let t=0;t<this.particles.getActiveCount();t++){let _=this.particles.getPosition(t),v=this.particles.getTime(t),y=this.particles.getTailCount(t),b=this.particles.getGraphRgb(t);for(let t=0;t<y;t++){let y=Math.round((this.plotLeft+(v[t]-i)/(a-i)*r)*d),x=Math.round((n-(_[t*c+e]-l.minimum)/(l.maximum-l.minimum)*u)*d);for(let e=Math.max(m,x);e<Math.min(m+g,x+f);e++){let t=(e*o.width+Math.max(p,y))*4,n=Math.min(p+h,y+f);for(let e=Math.max(p,y);e<n;e++)s[t]=b[0],s[t+1]=b[1],s[t+2]=b[2],s[t+3]=255,t+=4}}}}ensureScales(){let e=this.particles.getDimensions();for(;this.scales.length<e;)this.scales.push(wI());this.scales.length>e&&(this.scales.length=e)}};function EI(e,t,n,r,i){e.initialized?(e.horizontalDataMinimum=Math.min(e.horizontalDataMinimum,t),e.horizontalDataMaximum=Math.max(e.horizontalDataMaximum,n),e.verticalDataMinimum=Math.min(e.verticalDataMinimum,r),e.verticalDataMaximum=Math.max(e.verticalDataMaximum,i),(t<e.horizontalMinimum||n>e.horizontalMaximum||r<e.verticalMinimum||i>e.verticalMaximum)&&eL(e,e.horizontalDataMinimum,e.horizontalDataMaximum,e.verticalDataMinimum,e.verticalDataMaximum)):(e.horizontalDataMinimum=t,e.horizontalDataMaximum=n,e.verticalDataMinimum=r,e.verticalDataMaximum=i,eL(e,t,n,r,i))}function eL(e,t,n,r,i){let a=tL(t,n),o=tL(r,i);e.horizontalStep=lP(n-t+a*2,5),e.verticalStep=lP(i-r+o*2,5),e.horizontalMinimum=Math.floor((t-a)/e.horizontalStep)*e.horizontalStep,e.horizontalMaximum=Math.ceil((n+a)/e.horizontalStep)*e.horizontalStep,e.verticalMinimum=Math.floor((r-o)/e.verticalStep)*e.verticalStep,e.verticalMaximum=Math.ceil((i+o)/e.verticalStep)*e.verticalStep,e.initialized=!0}function tL(e,t){return Math.max(1e-6,(t-e)*.12,Math.max(Math.abs(e),Math.abs(t))*1e-6)}var nL=28,rL=8,iL=1,aL=class{host;renderer;scene;particles;canvas=document.createElement(`canvas`);context;entries=[];active=!1;width=1;height=1;pixelRatio=1;origin=[0,0,0];constructor(e,t,n,r){this.host=e,this.renderer=t,this.scene=n,this.particles=r,this.canvas.id=`projection-graphs`,this.canvas.setAttribute(`aria-label`,Y(`Coordinate projections`)),this.canvas.style.position=`fixed`,this.canvas.style.top=`0`,this.canvas.style.pointerEvents=`none`;let i=this.canvas.getContext(`2d`);if(!i)throw Error(`Не удалось создать поверхность 2D-проекций`);this.context=i}setOptions(e){this.entries=e.map(e=>({pair:[e[0],e[1]],scale:{horizontalDataMinimum:1/0,horizontalDataMaximum:-1/0,verticalDataMinimum:1/0,verticalDataMaximum:-1/0,horizontalMinimum:-1,horizontalMaximum:1,verticalMinimum:-1,verticalMaximum:1,horizontalStep:.5,verticalStep:.5,initialized:!1},view:this.createView(),camera:new o3(-1,1,1,-1,.01,1e4)})),this.rebuildLayout()}setActive(e){this.active=e,e?this.canvas.isConnected||this.host.appendChild(this.canvas):(this.canvas.remove(),this.renderer.setScissorTest(!1),this.renderer.setViewport(0,0,this.width,this.height))}reset(e,t){this.origin=[...e];for(let e of this.entries)e.scale.initialized=!1;t&&this.particles.getDimensions()===3&&this.updateScalesFromBounds(t)}resize(e,t,n){this.width=Math.max(iL,t),this.height=Math.max(iL,n),this.pixelRatio=Math.max(1,Math.min(window.devicePixelRatio,2)),this.canvas.style.left=`${e}px`,this.canvas.style.width=`${this.width}px`,this.canvas.style.height=`${this.height}px`,this.canvas.width=Math.round(this.width*this.pixelRatio),this.canvas.height=Math.round(this.height*this.pixelRatio),this.rebuildLayout()}render(e=this.particles.getBounds()){if(!this.active||this.entries.length===0)return;this.canvas.setAttribute(`aria-label`,Y(`Coordinate projections`));let t=this.context;t.setTransform(this.pixelRatio,0,0,this.pixelRatio,0,0),t.clearRect(0,0,this.width,this.height),this.renderer.setViewport(0,0,this.width,this.height),this.renderer.setScissor(0,0,this.width,this.height),this.renderer.setScissorTest(!0),this.renderer.clear(),this.particles.getDimensions()===3?this.renderThreeDimensional(e):this.renderHigherDimensional()}dispose(){this.canvas.remove()}createView(){return{tile:{left:0,top:0,width:1,height:1},plot:{left:0,top:0,width:1,height:1},left:-1,right:1,bottom:-1,top:1}}renderThreeDimensional(e){this.updateScalesFromBounds(e);let t=this.renderer.autoClear;this.renderer.autoClear=!1;for(let e of this.entries){let t=e.view;this.setupCamera(e),this.renderer.setViewport(t.plot.left,this.height-t.plot.top-t.plot.height,t.plot.width,t.plot.height),this.renderer.setScissor(t.plot.left,this.height-t.plot.top-t.plot.height,t.plot.width,t.plot.height),this.renderer.render(this.scene,e.camera),this.drawGrid(e)}this.renderer.autoClear=t}renderHigherDimensional(){for(let e of this.entries)this.updateScaleFromParticles(e),this.setupView(e),this.drawGrid(e),this.drawParticles(e)}rebuildLayout(){let e=this.entries.length;if(e===0)return;let t=Math.max(iL,this.height-nL),n=1,r=1,i=-1,a=e===3?2:Math.ceil(Math.sqrt(e));for(let o=1;o<=a;o++){let a=Math.ceil(e/o),s=(this.width-(a-1)*rL)/a,c=(t-(o-1)*rL)/o;if(s<=0||c<=0)continue;let l=s<240,u=Math.max(1,s-(l?44:72)),d=Math.max(1,c-(l?46:58)),f=Math.min(u,d)**2;f>i&&(i=f,n=o,r=a)}let o=(this.width-(r-1)*rL)/r,s=(t-(n-1)*rL)/n,c=0;for(let t=0;t<n&&c<e;t++){let n=Math.min(r,e-c),i=(this.width-n*o-(n-1)*rL)/2;for(let e=0;e<n;e++){let n=this.entries[c].view;n.tile.left=i+e*(o+rL),n.tile.top=t*(s+rL),n.tile.width=o,n.tile.height=s,this.updatePlot(n),c++}}}updatePlot(e){let t=e.tile.width<240,n=t?38:62,r=t?6:12,i=t?20:24,a=t?34:40;e.plot.left=e.tile.left+n,e.plot.top=e.tile.top+i,e.plot.width=Math.max(1,e.tile.width-n-r),e.plot.height=Math.max(1,e.tile.height-i-a)}updateScalesFromBounds(e){if(e.isEmpty())return;let t=[e.min.x,e.max.x,e.min.y,e.max.y,e.min.z,e.max.z];for(let e of this.entries){let n=e.pair,r=n[0]*2,i=n[1]*2;EI(e.scale,t[r],t[r+1],t[i],t[i+1])}}updateScaleFromParticles(e){{let t=e.scale,n=e.pair,r=this.particles,i=this.origin,a=1/0,o=-1/0,s=1/0,c=-1/0,l=r.getDimensions();for(let e=0;e<r.getActiveCount();e++){let t=r.getPosition(e),u=r.getTailCount(e);for(let e=0;e<u;e++){let r=e*l,u=t[r+n[0]]-(i[n[0]]??0),d=t[r+n[1]]-(i[n[1]]??0);u<a&&(a=u),u>o&&(o=u),d<s&&(s=d),d>c&&(c=d)}}Number.isFinite(a)&&EI(t,a,o,s,c)}}setupCamera(e){let{pair:t,scale:n,view:r,camera:i}=e;if(!n.initialized)return;let a=(n.horizontalMinimum+n.horizontalMaximum)/2,o=(n.verticalMinimum+n.verticalMaximum)/2;this.setupView(e),i.left=r.left-a,i.right=r.right-a,i.bottom=r.bottom-o,i.top=r.top-o,i.updateProjectionMatrix();let s=Math.max(r.right-r.left,r.top-r.bottom)*4+100,c=[0,0,0];c[t[0]]=a,c[t[1]]=o;let l=3-t[0]-t[1];i.up.set(0,0,0),i.up.setComponent(t[1],1),l===2?i.position.set(a,o,s):l===1?i.position.set(a,-s,o):i.position.set(s,a,o),i.lookAt(c[0],c[1],c[2]),i.near=.01,i.far=s*4,i.updateProjectionMatrix()}setupView(e){let{scale:t,view:n}=e;if(!t.initialized)return;let r=(t.horizontalMinimum+t.horizontalMaximum)/2,i=(t.verticalMinimum+t.verticalMaximum)/2,a=(t.horizontalMaximum-t.horizontalMinimum)/2,o=(t.verticalMaximum-t.verticalMinimum)/2,s=n.plot.width/n.plot.height,c=Math.max(o,a/s,1e-6),l=c*s;n.left=r-l,n.right=r+l,n.bottom=i-c,n.top=i+c}drawGrid(e){let{pair:t,scale:n,view:r}=e;if(!n.initialized)return;let i=lP(r.right-r.left,10),a=lP(r.top-r.bottom,10);mI(this.context,{left:r.plot.left,top:r.plot.top,width:r.plot.width,height:r.plot.height,horizontal:{minimum:r.left,maximum:r.right,step:i,origin:this.origin[t[0]]??0,label:lC(t[0])},vertical:{minimum:r.bottom,maximum:r.top,step:a,origin:this.origin[t[1]]??0,label:lC(t[1])},compact:r.tile.width<240,horizontalTitle:lC(t[0]),verticalTitle:lC(t[1]),verticalTitleLeft:r.tile.left+(r.tile.width<240?5:12)})}drawParticles(e){let{pair:t,view:n}=e,r=this.particles.getDimensions(),i=this.origin[t[0]]??0,a=this.origin[t[1]]??0,o=n.plot,s=this.context;s.save(),s.beginPath(),s.rect(o.left,o.top,o.width,o.height),s.clip(),s.globalCompositeOperation=`lighter`;for(let e=0;e<this.particles.getActiveCount();e++){let c=this.particles.getPosition(e),l=this.particles.getTailCount(e);s.strokeStyle=this.particles.getGraphColor(e),s.fillStyle=s.strokeStyle,s.lineWidth=1,s.beginPath();for(let e=0;e<l;e++){let l=e*r,u=o.left+(c[l+t[0]]-i-n.left)/(n.right-n.left)*o.width,d=o.top+o.height-(c[l+t[1]]-a-n.bottom)/(n.top-n.bottom)*o.height;e===0?s.moveTo(u,d):s.lineTo(u,d)}if(s.stroke(),l>0){let e=(l-1)*r,u=o.left+(c[e+t[0]]-i-n.left)/(n.right-n.left)*o.width,d=o.top+o.height-(c[e+t[1]]-a-n.bottom)/(n.top-n.bottom)*o.height;s.fillRect(u-3,d-3,6,6)}}s.restore()}},oL=class{host;renderer;scene=new o5;camera;lineMaterial;trajectoryPointMaterial;headMaterial;particles;layout;timing;graphs;projections;coordinateGrid;state;simulationTime=0;projectionOrigin=[0,0,0];projectionBounds=new t0;diagnosticCallback;frameId=0;disposed=!1;renderSuspended=!1;constructor(e,t){this.host=e,this.diagnosticCallback=t.onDiagnostic,this.state={key:t.attractor,dimensions:t.dimensions,axes:[t.axes[0],t.axes[1],t.axes[2]],parameters:{...t.parameters},dt:t.dt,speed:t.speed,maximumSpeed:t.maximumSpeed,count:t.count,tail:t.tail,paused:t.paused,coordinateGrid:t.coordinateGrid,palette:t.palette,singleColor:t.singleColor,customPalette:t.customPalette,trajectory:t.trajectory,view:t.view,graphs:[...t.graphs],projections:t.projections.map(e=>[e[0],e[1]]),customStart:[...t.customStart]},this.renderer=new i5({antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setClearColor(329482,1),this.camera=new nI(this.renderer.domElement),this.camera.setAutoRotate(t.autoRotate),this.coordinateGrid=new mF,this.coordinateGrid.setVisible(t.coordinateGrid),this.scene.add(this.coordinateGrid.group),this.lineMaterial=new E5({vertexColors:!0,transparent:!0,opacity:.95,blending:2,depthWrite:!1}),this.trajectoryPointMaterial=function(e){return new s4({uniforms:{pointSize:{value:iI*e}},vertexShader:`
            attribute vec3 color;
            varying vec3 vColor;
            uniform float pointSize;

            void main() {
                vColor = color;
                gl_Position = projectionMatrix
                    * modelViewMatrix
                    * vec4(position, 1.0);
                gl_PointSize = pointSize;
            }
        `,fragmentShader:`
            varying vec3 vColor;

            void main() {
                float radius = distance(gl_PointCoord, vec2(0.5));
                float alpha = 1.0 - smoothstep(0.35, 0.5, radius);
                if (alpha == 0.0) {
                    discard;
                }
                gl_FragColor = vec4(vColor, alpha * 0.95);
                #include <tonemapping_fragment>
                #include <colorspace_fragment>
            }
        `,transparent:!0,blending:2,depthWrite:!1})}(this.renderer.getPixelRatio()),this.headMaterial=new l7({vertexColors:!0,size:6,sizeAttenuation:!1,transparent:!0,blending:2,depthWrite:!1});try{this.particles=this.createParticleBuffers()}catch{this.state.count=8,this.state.tail=tm,this.particles=this.createParticleBuffers()}this.particles.setPalette(this.state.palette,this.state.singleColor,this.state.customPalette),this.layout=new rI(e,this.renderer,this.camera),this.layout.initialize(),this.graphs=new TI(e,this.particles),this.graphs.setOptions(this.state.graphs,this.state.trajectory),this.graphs.resize(this.layout.left,this.layout.width,this.layout.height),this.projections=new aL(e,this.renderer,this.scene,this.particles),this.projections.setOptions(this.state.projections),this.projections.resize(this.layout.left,this.layout.width,this.layout.height),this.setView(this.state.view),this.timing=new rw(t.frameRateLimit,t.speed,t.maximumSpeed,t.onFps,t.onStepsPerSecond),this.rebuild(!0),this.frameId=window.requestAnimationFrame(this.animate)}setAttractor(e,t){this.state.key=e,this.state.dimensions=e===`custom`?df(t):yf[e].dimensions,this.state.axes=this.state.axes.map((e,t)=>e<this.state.dimensions?e:t),this.state.parameters={...t},this.particles.setDimensions(this.state.dimensions,this.state.axes),this.rebuild(!0)}setCustomEquation(e,t,n=t.length){this.state.dimensions=n,this.state.parameters={...e},this.state.customStart=[...t],this.particles.setDimensions(n,this.state.axes),this.rebuild(!0)}setParameter(e,t){this.state.parameters[e]=t,this.rebuild(!this.camera.wasAdjusted&&`settled`)}setDt(e){this.state.dt=e}setSpeed(e){this.state.speed=e,this.timing.setSpeed(e)}setMaximumSpeed(e){this.state.maximumSpeed=e,this.timing.setMaximumSpeed(e)}setPalette(e,t,n){this.state.palette=e,this.state.singleColor=t,this.state.customPalette=n,this.particles.setPalette(e,t,n),this.graphs.render()}setTrajectory(e){this.state.trajectory=e,this.particles.setTrajectory(e),this.graphs.setOptions(this.state.graphs,e),this.graphs.render()}setView(e){this.state.view=e,this.timing?.resetControlElapsed(),function(e,t){let n=e===`1d`,r=e===`2d`;n?t.renderer.domElement.remove():t.renderer.domElement.isConnected||t.host.appendChild(t.renderer.domElement),t.graphs.setActive(n),t.graphs.render(),t.projections.setActive(r),t.coordinateGrid.setVisible(e===`3d`&&t.coordinateGridEnabled),r&&t.projections.render()}(e,{host:this.host,renderer:this.renderer,graphs:this.graphs,projections:this.projections,coordinateGrid:this.coordinateGrid,particles:this.particles,coordinateGridEnabled:this.state.coordinateGrid})}setGraphs(e){this.state.graphs=[...e],this.graphs.setOptions(this.state.graphs,this.state.trajectory),this.graphs.render()}setProjections(e){this.state.projections=e.map(e=>[e[0],e[1]]),this.projections.setOptions(this.state.projections),this.projections.reset(this.projectionOrigin,this.projectionBounds),this.projections.render()}setAxes(e){this.state.axes=[e[0],e[1],e[2]],this.particles.setAxes(this.state.axes),this.coordinateGrid.setAxisNames(uC(this.state.axes)),this.coordinateGrid.setOrigin([dC(this.projectionOrigin,this.state.axes[0]),dC(this.projectionOrigin,this.state.axes[1]),dC(this.projectionOrigin,this.state.axes[2])]);let t=yf[this.state.key],n=this.camera.fit(this.projectionOrigin,t,this.state.parameters,this.state.dt,this.state.axes,this.particles.getBounds());this.coordinateGrid.update(n),this.state.coordinateGrid&&this.camera.fit(this.projectionOrigin,t,this.state.parameters,this.state.dt,this.state.axes,this.coordinateGrid.expandedBounds),this.projectionBounds.copy(this.particles.getBounds()),this.projections.reset(this.projectionOrigin,this.projectionBounds),this.projections.render()}setParticleCount(e){return this.particles.setParticleCount(e)?(this.state.count=e,!0):!1}setTail(e){return this.particles.setTail(e)?(this.state.tail=e,!0):!1}setAutoRotate(e){this.camera.setAutoRotate(e)}setCoordinateGrid(e){this.state.coordinateGrid=e,this.coordinateGrid.setVisible(e&&this.state.view===`3d`)}applyParameters(e){return function(e,t,n){return!t.setDimensions(n.dimensions,n.axes)||!t.applyCapacity(n.count,n.tail)?!1:(e.key=n.attractor,e.dimensions=n.dimensions,e.axes=[n.axes[0],n.axes[1],n.axes[2]],e.parameters={...n.parameters},e.dt=n.dt,e.speed=n.speed,e.maximumSpeed=n.maximumSpeed,e.count=n.count,e.tail=n.tail,e.palette=n.palette,e.singleColor=n.singleColor,e.customPalette=n.customPalette,e.trajectory=n.trajectory,e.view=n.view,e.graphs=[...n.graphs],e.projections=n.projections.map(e=>[e[0],e[1]]),e.customStart=[...n.customStart],e.coordinateGrid=n.coordinateGrid,t.configure({count:n.count,tail:n.tail,palette:n.palette,singleColor:n.singleColor,customPalette:n.customPalette,trajectory:n.trajectory,dimensions:n.dimensions,axes:n.axes}),!0)}(this.state,this.particles,e)?(this.camera.setAutoRotate(e.autoRotate),this.timing.setSpeed(e.speed),this.timing.setMaximumSpeed(e.maximumSpeed),this.coordinateGrid.setVisible(e.coordinateGrid&&e.view===`3d`),this.timing.reset(),this.rebuild(!0),this.setGraphs(e.graphs),this.setProjections(e.projections),this.setView(e.view),!0):!1}getAppliedParticleCount(){return this.state.count}getAppliedTail(){return this.state.tail}setPaused(e){e!==this.state.paused&&this.timing.setPaused(),this.state.paused=e}setFrameRateLimit(e){this.timing.setFrameRateLimit(e)}setRenderSuspended(e){this.renderSuspended!==e&&(this.renderSuspended=e,this.timing.reset())}getStillRenderSource(){return function(e,t,n,r,i,a){let o=Array.from({length:e.count},(t,n)=>Array.from({length:e.dimensions},(e,t)=>(r[t]??0)+(t===0?.8:t===1?1:t===2?.6:.5+t%3*.1)*n*.004)),s=t.camera.position,c=t.camera.up,l=t.target;return{attractor:e.key,parameters:{...e.parameters},dt:e.dt,dimensions:e.dimensions,axes:[i[0],i[1],i[2]],origin:Array.from(r),starts:o,camera:{fov:t.camera.fov,near:t.camera.near,far:t.camera.far,position:[s.x,s.y,s.z],target:[l.x,l.y,l.z],up:[c.x,c.y,c.z],fittedCenter:[t.fitCenter.x,t.fitCenter.y,t.fitCenter.z],fittedRadius:t.fitRadius,fittedPoints:t.fitPoints,adjusted:t.wasAdjusted},palette:e.palette,singleColor:e.singleColor,customPalette:e.customPalette?{...e.customPalette,colors:[...e.customPalette.colors]}:void 0,windowWidth:n.width,windowHeight:n.height,movingParticles:a.getMovingParticles()}}(this.state,this.camera,this.layout,this.projectionOrigin,this.state.axes,this.particles)}reset(){this.rebuild(!0),this.state.paused=!1,this.timing.setPaused()}dispose(){this.disposed||(this.disposed=!0,window.cancelAnimationFrame(this.frameId),function(e){e.layout.dispose(),e.graphs.dispose(),e.projections.dispose(),e.camera.dispose(),e.coordinateGrid.dispose(),e.particles.dispose(),e.lineMaterial.dispose(),e.trajectoryPointMaterial.dispose(),e.headMaterial.dispose()}({layout:this.layout,graphs:this.graphs,projections:this.projections,camera:this.camera,coordinateGrid:this.coordinateGrid,particles:this.particles,lineMaterial:this.lineMaterial,trajectoryPointMaterial:this.trajectoryPointMaterial,headMaterial:this.headMaterial}),this.renderer.dispose(),this.renderer.domElement.remove())}createParticleBuffers(){return function(e,t,n,r,i){return new fI(e,t,n,r,{count:i.count,tail:i.tail,palette:i.palette,singleColor:i.singleColor,customPalette:i.customPalette,trajectory:i.trajectory,dimensions:i.dimensions,axes:i.axes})}(this.scene,this.headMaterial,this.lineMaterial,this.trajectoryPointMaterial,this.state)}rebuild(e){this.simulationTime=0,function(e){let{state:t}=e;e.graphs.reset();let n=yf[t.key],r=t.dt,i=t.key===`custom`?t.customStart:n.start,a=Array.from({length:t.dimensions},(e,t)=>i[t]??0),o=Math.min(12e3,Math.max(400,Math.round(40/r))),s=!1;for(let e=0;e<o;e++)tC(a,n.derivative,t.parameters,r),nC(a)&&rC(a,i)||(s=!0,iC(a,i));let c=Array(t.dimensions).fill(0);n.derivative(a,t.parameters,c);let l=0;for(let e=0;e<c.length;e++)l+=Math.abs(c[e]);let u=l<1e-10,d;if(e.onDiagnostic(t.key===`custom`?s?`runaway`:u?`stationary`:null:null),e.projectionOrigin.length=a.length,iC(e.projectionOrigin,a),e.coordinateGrid.setAxisNames(uC(t.axes)),e.coordinateGrid.setOrigin([dC(a,t.axes[0]),dC(a,t.axes[1]),dC(a,t.axes[2])]),e.particles.setRenderOrigin(a),e.fit){let i=e.fit===`settled`?e.camera.fitSettled.bind(e.camera):e.camera.fit.bind(e.camera);d=i(a,n,t.parameters,r,t.axes),e.coordinateGrid.update(d),t.coordinateGrid&&i(a,n,t.parameters,r,t.axes,e.coordinateGrid.expandedBounds)}else d=e.camera.measure(a,n,t.parameters,r,t.axes),e.coordinateGrid.update(d);e.particles.rebuild(a),e.projectionBounds.copy(d),e.projections.reset(e.projectionOrigin,e.projectionBounds)}({state:this.state,graphs:this.graphs,camera:this.camera,particles:this.particles,coordinateGrid:this.coordinateGrid,projections:this.projections,projectionOrigin:this.projectionOrigin,projectionBounds:this.projectionBounds,fit:e,onDiagnostic:this.onDiagnostic})}animate=e=>{if(this.disposed||(this.frameId=window.requestAnimationFrame(this.animate),this.renderSuspended))return;let t=this.layout.resizePending;if(t&&(this.layout.resize(),this.graphs.resize(this.layout.left,this.layout.width,this.layout.height),this.projections.resize(this.layout.left,this.layout.width,this.layout.height)),!this.timing.beginFrame(e,this.state.paused,t))return;if(!this.state.paused){let e=yf[this.state.key],t=this.timing.consumeSteps(),n=performance.now(),r=this.particles.advance(t,e.derivative,this.state.parameters,this.state.dt,this.simulationTime);this.timing.finishSteps(t,performance.now()-n),this.simulationTime+=t*this.state.dt,r&&this.state.key===`custom`&&this.onDiagnostic(`runaway`)}let n=this.timing.consumeControlElapsed();this.state.view===`1d`?this.graphs.render():this.state.view===`2d`?this.projections.render(this.particles.getBounds()):(this.camera.update(n),this.coordinateGrid.updateOrientation(this.camera.camera,this.renderer.domElement.clientWidth,this.renderer.domElement.clientHeight),this.renderer.render(this.scene,this.camera.camera)),this.timing.markRendered()};onDiagnostic=e=>{this.diagnosticCallback?.(e)}},sL=`strange-attractors:parameters`,cL=`1`;function lL(e){return Object.is(e,-0)?`-0`:String(e)}function uL(e,t){return Object.is(e,t)}function dL(e){return Array.from({length:e},(e,t)=>tf(t))}function fL(e,t){let n=dL(t);return e.map(e=>n[e]??``).join(``)}function pL(e,t){let n=dL(t).indexOf(e);return n>=0?n:null}function mL(e,t){if(e===null)return null;let n=dL(t),r=[];for(let t of e.split(`,`)){let e=null;for(let r=0;r<n.length&&!e;r++)for(let i=0;i<n.length;i++)if(r!==i&&`${n[r]}${n[i]}`===t){e=[r,i];break}if(!e)return null;r.push(e)}return r}function hL(e,t,n){if(e===null)return null;let r=e,i=dL(t);function a(e,t){if(t===0)return e===r.length?[]:null;for(let n=0;n<i.length;n++){if(!r.startsWith(i[n],e))continue;let o=a(e+i[n].length,t-1);if(o)return[n,...o]}return null}return a(0,n)}function gL(e,t,n,r){uL(n,r)||e.set(t,lL(n))}function _L(e,t,n,r,i){let a=n.map(i).join(`,`);a!==r.map(i).join(`,`)&&e.set(t,a)}function vL(e){let t=`${e.name}\0${e.mode}\0${e.colors.join(`,`)}`,n=0x811c9dc5;for(let e=0;e<t.length;e++)n^=t.charCodeAt(e),n=Math.imul(n,16777619);return`link-${(n>>>0).toString(36)}`}function yL(e,t){return t===`a`?`p_${e}_${t}`:t}function bL(e){let t=hm(),n=new URLSearchParams;n.set(`v`,cL),n.set(`a`,e.attractor),function(e,t){let n=t.attractor,r=t.attractorParameters[n];if(n!==`custom`){for(let t of yf[n].spec)gL(e,yL(n,t.key),r[t.key],t.defaultValue);return}let i=t.customDimensions;i!==3&&e.set(`dims`,lL(i)),_L(e,`start`,t.customStart,hm().customStart.slice(0,i).concat(Array.from({length:Math.max(0,i-3)},()=>0)),lL);let a=Object.entries(r).filter(([e,t])=>e!==`__dimensions`&&t!==0&&sf(e,i)).sort(([e],[t])=>e.localeCompare(t)),o=Object.entries(yf.custom.parameters).filter(([e])=>e!==`__dimensions`).sort(([e],[t])=>e.localeCompare(t));a.length===o.length&&a.every(([e,t],n)=>e===o[n][0]&&uL(t,o[n][1]))||e.set(`eq`,a.map(([e,t])=>`${e}:${lL(t)}`).join(`;`))}(n,e),gL(n,`dt`,e.dt,t.dt),gL(n,`particles`,e.particleCount,t.particleCount),gL(n,`tail`,e.tail,t.tail),e.autoRotate!==t.autoRotate&&n.set(`rotate`,e.autoRotate?`1`:`0`),e.coordinateGrid!==t.coordinateGrid&&n.set(`grid`,e.coordinateGrid?`1`:`0`),e.view!==t.view&&n.set(`view`,e.view),_L(n,`graphs`,e.graphs,t.graphs.filter(t=>t<e.customDimensions),e=>tf(e));let r=e.projections.map(e=>`${tf(e[0])}${tf(e[1])}`),i=t.projections.map(e=>`${tf(e[0])}${tf(e[1])}`);r.join(`,`)!==i.join(`,`)&&n.set(`planes`,r.join(`,`));let a=e.attractor===`custom`?e.customDimensions:3,o=fL(e.renderAxes,a);return o!==fL(t.renderAxes,a)&&n.set(`axes`,o),e.palette.startsWith(`custom:`)?e.customPalette?(n.set(`palette`,`custom`),n.set(`pname`,e.customPalette.name),n.set(`pmode`,e.customPalette.mode),n.set(`pcolors`,e.customPalette.colors.join(`,`))):n.set(`palette`,t.palette):e.palette!==t.palette&&n.set(`palette`,e.palette),e.palette===`single`&&e.singleColor!==`#ff668c`&&n.set(`color`,e.singleColor),e.trajectory!==t.trajectory&&n.set(`trajectory`,e.trajectory),gL(n,`speed`,e.speed,t.speed),n.toString()}function xL(e){if(e===null||e.trim()===``)return;let t=Number(e);return Number.isFinite(t)?t:void 0}function SL(e){if(e!==null){if(e===`1`)return!0;if(e===`0`)return!1}}function CL(e,t){if(e===null)return;let n=e.split(`,`);if(n.length>t)return;let r=n.map(xL);if(!r.some(e=>e===void 0))return r}function wL(e){let t=e.startsWith(`#`)?e.slice(1):e;if(!t)return{kind:`empty`};try{let e=new URLSearchParams(t),n=e.get(`v`);if(n!==cL)return{kind:`unsupported`,version:n??``};let r={},i=e.get(`a`),a=Object.hasOwn(yf,i??``)?i:`lorenz`;r.attractor=a;let o=xL(e.get(`dims`)),s=o!==void 0&&Number.isInteger(o)&&o>=2&&Number.isSafeInteger(o)?o:3;r.customDimensions=s;let c={};if(a!==`custom`)for(let t of yf[a].spec){let n=yL(a,t.key),r=xL(e.get(n));r!==void 0&&(c[t.key]=r)}else{Object.assign(c,yf.custom.parameters,{__dimensions:s});let t=e.get(`eq`);if(t!==null){for(let e of Object.keys(c))e!==`__dimensions`&&delete c[e];for(let e of t.split(`;`)){if(!e)continue;let t=e.indexOf(`:`),n=e.slice(0,t),r=t>=0?xL(e.slice(t+1)):void 0;r!==void 0&&sf(n,s)&&(c[n]=r)}}}r.attractorParameters={[a]:c},r.dt=xL(e.get(`dt`)),r.particleCount=xL(e.get(`particles`)),r.tail=xL(e.get(`tail`)),r.autoRotate=SL(e.get(`rotate`)),r.coordinateGrid=SL(e.get(`grid`)),r.view=e.get(`view`),r.speed=xL(e.get(`speed`)),r.trajectory=e.get(`trajectory`);let l=e.get(`graphs`)?.split(`,`);if(l){let e=l.map(e=>pL(e,s));l.length>0&&e.every(e=>e!==null)&&(r.graphs=e)}let u=mL(e.get(`planes`),s);u&&(r.projections=u);let d=hL(e.get(`axes`),s,3);d&&(r.renderAxes=d);let f=CL(e.get(`start`),s);f&&(r.customStart=f);let p=e.get(`palette`);if(p===`custom`){let t=_p({id:`link`,name:e.get(`pname`),mode:e.get(`pmode`),colors:e.get(`pcolors`)?.split(`,`)});t&&(t.id=vL(t),r.customPalette=t,r.palette=hp(t.id))}else p!==null&&(r.palette=p);let m=e.get(`color`);return m!==null&&(r.singleColor=m),{kind:`parameters`,parameters:gm(r)}}catch{return{kind:`invalid`}}}var TL=ua({__name:`App`,setup(e){let{settings:t,setAutostart:n,setLanguage:r,setFrameRateLimit:i}=function(){let e=ir(function(){try{let e=window.localStorage.getItem(eF);if(!e)return{...tF};let t=JSON.parse(e);if(typeof t!=`object`||!t)return{...tF};let{autostart:n,language:r,frameRateLimit:i}=t;return{autostart:typeof n==`boolean`?n:tF.autostart,language:r===`en`||r===`ru`||r===`auto`?r:tF.language,frameRateLimit:typeof i==`number`&&Number.isInteger(i)&&i>=1?i:tF.frameRateLimit}}catch{return{...tF}}}());Tf(e.language);function t(){try{window.localStorage.setItem(eF,JSON.stringify(e))}catch{}}return{settings:ar(e),setAutostart:function(n){e.autostart=n,t()},setLanguage:function(n){e.language=n,Tf(n),t()},setFrameRateLimit:function(n){e.frameRateLimit=n,t()}}}(),a=function(e,t){let n=wL(e);return n.kind===`parameters`?{parameters:n.parameters,fromAddress:!0,notice:``}:{parameters:t,fromAddress:!1,notice:n.kind===`unsupported`?`The link version is not supported.`:n.kind===`invalid`?`The link could not be loaded.`:``}}(window.location.hash,function(){try{let e=window.localStorage.getItem(sL);return e?vm(e):hm()}catch{return hm()}}()),o=a.parameters,s=V(null),{attractor:c,attractorParameters:l,dt:u,speed:d,maximumSpeed:f,particleCount:p,tail:m,autoRotate:h,coordinateGrid:g,singleColor:_,customStart:v,trajectory:y,view:b,graphs:x,projections:S,customDimensions:C,renderAxes:w}={attractor:V(o.attractor),attractorParameters:ir(o.attractorParameters),dt:V(o.dt),speed:V(o.speed),maximumSpeed:V(o.maximumSpeed),particleCount:V(o.particleCount),tail:V(o.tail),autoRotate:V(o.autoRotate),coordinateGrid:V(o.coordinateGrid),singleColor:V(o.singleColor),customStart:V([...o.customStart]),trajectory:V(o.trajectory),view:V(o.view),graphs:V([...o.graphs]),projections:V(o.projections.map(e=>[...e])),customDimensions:V(o.customDimensions),renderAxes:V([...o.renderAxes])},T=Tl(()=>l[c.value]),E=V(null),D=V(!t.autostart),O=V(t.autostart),k=V(``),A=null,j=V(0),{customPalettes:M,palette:N,currentPalette:P,updatePalette:ee,preview:te,restore:ne,save:re,remove:ie,resolveImport:ae,commitImport:oe,materializeTransient:se}=rF(o.palette,o.customPalette,(e,t)=>{A?.setPalette(e,_.value,t)},tt,!a.fromAddress),ce={attractor:c,parameters:V(l),attractorParameters:l,dt:u,speed:d,maximumSpeed:f,particleCount:p,tail:m,autoRotate:h,coordinateGrid:g,palette:N,singleColor:_,trajectory:y,view:b,graphs:x,projections:S,customStart:v,customDimensions:C,renderAxes:w},le=function(e){return(t,n,r=!0)=>{let i=e.resolveImport(t.palette,t.customPalette,!r),a=i.transient??xp(i.palettes,i.selection);if(e.simulation()&&!e.simulation()?.applyParameters({attractor:t.attractor,parameters:t.attractorParameters[t.attractor],dt:t.dt,speed:t.speed,maximumSpeed:t.maximumSpeed,count:t.particleCount,tail:t.tail,autoRotate:t.autoRotate,coordinateGrid:t.coordinateGrid,palette:i.selection,singleColor:t.singleColor,customPalette:a,trajectory:t.trajectory,view:t.view,graphs:[...t.graphs],projections:t.projections.map(e=>[...e]),customStart:[...t.customStart],dimensions:t.attractor===`custom`?t.customDimensions:3,axes:[...t.renderAxes]}))n?.(!1);else{e.refs.attractor.value=t.attractor;for(let n of Object.keys(t.attractorParameters))e.refs.parameters.value[n]={...t.attractorParameters[n]};e.refs.dt.value=t.dt,e.refs.speed.value=t.speed,e.refs.maximumSpeed.value=t.maximumSpeed,e.refs.particleCount.value=t.particleCount,e.refs.tail.value=t.tail,e.refs.autoRotate.value=t.autoRotate,e.refs.coordinateGrid.value=t.coordinateGrid,e.commitImport(i,r),e.refs.singleColor.value=t.singleColor,e.refs.trajectory.value=t.trajectory,e.refs.view.value=t.view,e.refs.graphs.value=[...t.graphs],e.refs.projections.value=t.projections.map(e=>[...e]),e.refs.customStart.value=[...t.customStart],e.refs.customDimensions.value=t.customDimensions,e.refs.renderAxes.value=[...t.renderAxes],r&&e.persist(),n?.(!0)}}}({refs:ce,simulation:()=>A,resolveImport:ae,commitImport:oe,persist:tt}),{snapshot:ue,updateAttractor:de,updateParameter:F,updateDt:fe,updateSpeed:I,updateMaximumSpeed:pe,updateParticleCount:L,updateTail:me,updateAutoRotate:R,updateTrajectory:z}=function(e){let{refs:t}=e;return{snapshot:function(){let n=Object.fromEntries(_f.map(e=>[e,{...t.attractorParameters[e]}]));return{attractor:t.attractor.value,attractorParameters:n,dt:t.dt.value,speed:t.speed.value,maximumSpeed:t.maximumSpeed.value,particleCount:t.particleCount.value,tail:t.tail.value,autoRotate:t.autoRotate.value,coordinateGrid:t.coordinateGrid.value,palette:t.palette.value,singleColor:t.singleColor.value,trajectory:t.trajectory.value,view:t.view.value,graphs:[...t.graphs.value],projections:t.projections.value.map(e=>[...e]),customPalette:e.currentPalette(),customStart:[...t.customStart.value],customDimensions:t.customDimensions.value,renderAxes:[...t.renderAxes.value]}},updateAttractor:function(n){t.attractor.value=n,n!==`custom`&&(t.projections.value=[[0,1],[0,2],[1,2]],t.graphs.value=[0,1,2],t.renderAxes.value=[0,1,2]),e.simulation()?.setAttractor(n,t.attractorParameters[n]),e.simulation()?.setProjections(t.projections.value),e.simulation()?.setGraphs(t.graphs.value),e.simulation()?.setAxes(t.renderAxes.value),e.persist()},updateParameter:function(n,r){t.attractorParameters[t.attractor.value][n]=r,e.simulation()?.setParameter(n,r),e.persist()},updateDt:iF(t.dt,t=>e.simulation()?.setDt(t),e.persist),updateSpeed:iF(t.speed,t=>e.simulation()?.setSpeed(t),e.persist),updateMaximumSpeed:iF(t.maximumSpeed,t=>e.simulation()?.setMaximumSpeed(t),e.persist),updateParticleCount:iF(t.particleCount,t=>e.simulation()?.setParticleCount(t),e.persist),updateTail:iF(t.tail,t=>e.simulation()?.setTail(t),e.persist),updateAutoRotate:iF(t.autoRotate,t=>e.simulation()?.setAutoRotate(t),e.persist),updateTrajectory:iF(t.trajectory,t=>e.simulation()?.setTrajectory(t),e.persist)}}({refs:ce,simulation:()=>A,currentPalette:P,persist:tt}),{updateCustomEquation:he,updateCoordinateGrid:B,updateSingleColor:ge,updateView:_e,updateGraphs:ve,updateProjections:ye,updateAxes:be,updateFrameRateLimit:xe,restoreParameters:Se,togglePause:Ce,reset:we}=function(e){return{updateCustomEquation:function(t,n){e.attractorParameters.custom={...t},e.customStart.value=[...n];let r=Math.max(2,t.__dimensions??3);e.customDimensions.value=r,e.graphs.value=e.graphs.value.filter(e=>e<r),r>=3&&e.graphs.value.length<3?e.graphs.value=[0,1,2]:e.graphs.value.length===0&&(e.graphs.value=[0]),e.projections.value=e.projections.value.filter(e=>e[0]<r&&e[1]<r),r>=3&&e.projections.value.length<3?e.projections.value=[[0,1],[0,2],[1,2]]:e.projections.value.length===0&&(e.projections.value=r===2?[[0,1]]:[[0,1],[0,2],[1,2]]),e.renderAxes.value=e.renderAxes.value.map((e,t)=>e<r?e:t),e.simulation()?.setCustomEquation(t,n,r),e.simulation()?.setGraphs(e.graphs.value),e.simulation()?.setProjections(e.projections.value),e.simulation()?.setAxes(e.renderAxes.value),e.persist()},updateCoordinateGrid:function(t){e.coordinateGrid.value=t,e.simulation()?.setCoordinateGrid(t),e.persist()},updateSingleColor:function(t){e.singleColor.value=t,e.simulation()?.setPalette(e.palette.value,t,e.currentPalette()),e.persist()},updateView:function(t){e.view.value=t,e.simulation()?.setView(t),e.persist()},updateGraphs:function(t){t.length!==0&&(e.graphs.value=[...t],e.simulation()?.setGraphs(e.graphs.value),e.persist())},updateProjections:function(t){t.length!==0&&(e.projections.value=t.map(e=>[...e]),e.simulation()?.setProjections(e.projections.value),e.persist())},updateAxes:function(t){e.renderAxes.value=[...t],e.simulation()?.setAxes(e.renderAxes.value),e.persist()},updateFrameRateLimit:function(t){e.setFrameRateLimit(t),e.simulation()?.setFrameRateLimit(t)},restoreParameters:function(){e.applyParameters(hm())},togglePause:function(){e.hasStarted.value=!0,e.paused.value=!e.paused.value,e.simulation()?.setPaused(e.paused.value)},reset:function(){e.simulation()?.reset(),e.hasStarted.value=!0,e.paused.value=!1}}}({attractorParameters:l,customStart:v,customDimensions:C,renderAxes:w,coordinateGrid:g,palette:N,singleColor:_,view:b,graphs:x,projections:S,paused:D,hasStarted:O,simulation:()=>A,currentPalette:P,persist:tt,applyParameters:le,setFrameRateLimit:i});(function(e,t,n,r){let i=null;Ta(()=>{if(!e.value)return;i=t(),n(i);let a=i.getAppliedParticleCount(),o=i.getAppliedTail();(a!==r.particleCount.value||o!==r.tail.value)&&(r.particleCount.value=a,r.tail.value=o,r.persistFallback!==!1&&r.persist())}),to(()=>i?.dispose())})(s,()=>function(e,t,n){let r=t.attractor===`custom`;return new oL(e,{attractor:t.attractor,parameters:t.attractorParameters[t.attractor],dt:t.dt,speed:t.speed,maximumSpeed:t.maximumSpeed,count:t.particleCount,tail:t.tail,paused:n.paused,autoRotate:n.autoRotate,coordinateGrid:t.coordinateGrid,palette:t.palette,singleColor:t.singleColor,customPalette:t.customPalette,trajectory:t.trajectory,view:t.view,graphs:[...t.graphs],projections:t.projections.map(e=>[...e]),frameRateLimit:n.frameRateLimit,customStart:[...t.customStart],dimensions:r?t.customDimensions:3,axes:[...t.renderAxes],onFps:n.onFps,onStepsPerSecond:n.onStepsPerSecond,onDiagnostic:n.onDiagnostic})}(s.value,ue(),{paused:D.value,autoRotate:h.value,frameRateLimit:t.frameRateLimit,onFps:e=>{k.value=e},onStepsPerSecond:e=>{j.value=e},onDiagnostic:e=>{E.value=e}}),e=>{A=e},{particleCount:p,tail:m,persist:tt,persistFallback:!a.fromAddress});let Te=()=>A?.getStillRenderSource()??null,{notice:Ee,getLink:et}=function(e,t,n){let r=V(n),i,a=0;function o(){i&&=(clearTimeout(i),void 0);let t=bL(e());return window.history.replaceState(window.history.state,``,`${window.location.pathname}${window.location.search}#${t}`),a=Date.now(),`${window.location.origin}${window.location.pathname}${window.location.search}#${bL(e())}`}function s(){let e=wL(window.location.hash);e.kind===`parameters`?t(e.parameters,e=>{r.value=e?``:`The link could not be loaded.`,e&&o()},!1):r.value=e.kind===`unsupported`?`The link version is not supported.`:e.kind===`invalid`?`The link could not be loaded.`:``}return ea(e,function(){let e=Date.now()-a;e>=250?o():i||=setTimeout(o,250-e)},{deep:!0}),Ta(()=>{window.addEventListener(`hashchange`,s),o()}),to(()=>{window.removeEventListener(`hashchange`,s),i&&clearTimeout(i)}),{notice:r,getLink:o}}(ue,le,a.notice);function tt(){se(),function(e){try{window.localStorage.setItem(sL,_m(e))}catch{}}(ue())}return(e,i)=>(W(),G(U,null,[K(`div`,{ref_key:`sceneHost`,ref:s,class:`scene-host`},null,512),q(SP,{attractor:H(c),parameters:T.value,dt:H(u),speed:H(d),"maximum-speed":H(f),"steps-per-second":j.value,"particle-count":H(p),tail:H(m),"auto-rotate":H(h),"coordinate-grid":H(g),palette:H(N),"custom-palettes":H(M),"single-color":H(_),trajectory:H(y),view:H(b),graphs:H(x),projections:H(S),paused:D.value,"has-started":O.value,autostart:H(t).autostart,"custom-start":H(v),"custom-dimensions":H(C),"render-axes":H(w),"all-parameters":H(l),diagnostic:E.value,language:H(t).language,"frame-rate-limit":H(t).frameRateLimit,"get-render-source":Te,"get-link":H(et),"onUpdate:attractor":H(de),"onUpdate:parameter":H(F),"onUpdate:dt":H(fe),"onUpdate:particleCount":H(L),"onUpdate:speed":H(I),"onUpdate:maximumSpeed":H(pe),"onUpdate:tail":H(me),"onUpdate:autoRotate":H(R),"onUpdate:coordinateGrid":H(B),"onUpdate:palette":H(ee),onPreviewPalette:H(te),onRestorePalette:H(ne),onSaveCustomPalette:H(re),onDeleteCustomPalette:H(ie),"onUpdate:singleColor":H(ge),"onUpdate:trajectory":H(z),"onUpdate:view":H(_e),"onUpdate:graphs":H(ve),"onUpdate:projections":H(ye),"onUpdate:axes":H(be),onSaveParameters:i[0]||=e=>H(TO)(H(ue)()),"onUpdate:customEquation":H(he),onLoadParameters:H(le),onRestoreParameters:H(Se),"onUpdate:autostart":H(n),"onUpdate:language":H(r),"onUpdate:frameRateLimit":H(xe),onTogglePause:H(Ce),onReset:H(we),onSuspendRender:i[1]||=e=>H(A)?.setRenderSuspended(e)},null,8,`attractor.parameters.dt.speed.maximum-speed.steps-per-second.particle-count.tail.auto-rotate.coordinate-grid.palette.custom-palettes.single-color.trajectory.view.graphs.projections.paused.has-started.autostart.custom-start.custom-dimensions.render-axes.all-parameters.diagnostic.language.frame-rate-limit.get-link.onUpdate:attractor.onUpdate:parameter.onUpdate:dt.onUpdate:particleCount.onUpdate:speed.onUpdate:maximumSpeed.onUpdate:tail.onUpdate:autoRotate.onUpdate:coordinateGrid.onUpdate:palette.onPreviewPalette.onRestorePalette.onSaveCustomPalette.onDeleteCustomPalette.onUpdate:singleColor.onUpdate:trajectory.onUpdate:view.onUpdate:graphs.onUpdate:projections.onUpdate:axes.onUpdate:customEquation.onLoadParameters.onRestoreParameters.onUpdate:autostart.onUpdate:language.onUpdate:frameRateLimit.onTogglePause.onReset`.split(`.`)),q(EP,{view:H(b),fps:k.value,"link-notice":H(Ee)},null,8,[`view`,`fps`,`link-notice`])],64))}});(function(e,t){return ta(e,null,t)})(()=>{document.documentElement.lang=wf.value,document.title=Y(`Strange Attractors – 3D Chaos Simulator in the Browser`)}),wd(TL).mount(`#app`);