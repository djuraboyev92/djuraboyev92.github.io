import{a as ce,b as vn,c as Z,d as B}from"./QB5LUNXU.js";var ze=ce(g=>{"use strict";B();var Ft=Symbol.for("react.transitional.element"),mn=Symbol.for("react.portal"),gn=Symbol.for("react.fragment"),xn=Symbol.for("react.strict_mode"),wn=Symbol.for("react.profiler"),bn=Symbol.for("react.consumer"),kn=Symbol.for("react.context"),_n=Symbol.for("react.forward_ref"),zn=Symbol.for("react.suspense"),En=Symbol.for("react.memo"),ve=Symbol.for("react.lazy"),An=Symbol.for("react.activity"),qn=Symbol.for("react.view_transition"),he=Symbol.iterator;function Tn(t){return t===null||typeof t!="object"?null:(t=he&&t[he]||t["@@iterator"],typeof t=="function"?t:null)}var me={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ge=Object.assign,xe={};function ut(t,e,n){this.props=t,this.context=e,this.refs=xe,this.updater=n||me}ut.prototype.isReactComponent={};ut.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ut.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function we(){}we.prototype=ut.prototype;function Vt(t,e,n){this.props=t,this.context=e,this.refs=xe,this.updater=n||me}var Yt=Vt.prototype=new we;Yt.constructor=Vt;ge(Yt,ut.prototype);Yt.isPureReactComponent=!0;var de=Array.isArray;function Nt(){}var L={H:null,A:null,T:null,S:null},be=Object.prototype.hasOwnProperty;function Gt(t,e,n){var r=n.ref;return{$$typeof:Ft,type:t,key:e,ref:r!==void 0?r:null,props:n}}function On(t,e){return Gt(t.type,e,t.props)}function Zt(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ft}function In(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var pe=/\/+/g;function Dt(t,e){return typeof t=="object"&&t!==null&&t.key!=null?In(""+t.key):e.toString(36)}function jn(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Nt,Nt):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function lt(t,e,n,r,o){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var s=!1;if(t===null)s=!0;else switch(i){case"bigint":case"string":case"number":s=!0;break;case"object":switch(t.$$typeof){case Ft:case mn:s=!0;break;case ve:return s=t._init,lt(s(t._payload),e,n,r,o)}}if(s)return o=o(t),s=r===""?"."+Dt(t,0):r,de(o)?(n="",s!=null&&(n=s.replace(pe,"$&/")+"/"),lt(o,e,n,"",function(h){return h})):o!=null&&(Zt(o)&&(o=On(o,n+(o.key==null||t&&t.key===o.key?"":(""+o.key).replace(pe,"$&/")+"/")+s)),e.push(o)),1;s=0;var a=r===""?".":r+":";if(de(t))for(var l=0;l<t.length;l++)r=t[l],i=a+Dt(r,l),s+=lt(r,e,n,i,o);else if(l=Tn(t),typeof l=="function")for(t=l.call(t),l=0;!(r=t.next()).done;)r=r.value,i=a+Dt(r,l++),s+=lt(r,e,n,i,o);else if(i==="object"){if(typeof t.then=="function")return lt(jn(t),e,n,r,o);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return s}function Et(t,e,n){if(t==null)return t;var r=[],o=0;return lt(t,r,"","",function(i){return e.call(n,i,o++)}),r}function Un(t){if(t._status===-1){var e=t._result,n=e();n.then(function(r){(t._status===0||t._status===-1)&&(t._status=1,t._result=r,n.status===void 0&&(n.status="fulfilled",n.value=r))},function(r){(t._status===0||t._status===-1)&&(t._status=2,t._result=r,n.status===void 0&&(n.status="rejected",n.reason=r))}),t._status===-1&&(t._status=0,t._result=n)}if(t._status===1)return t._result.default;throw t._result}var ye=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function ke(t){var e=L.T,n={};n.types=e!==null?e.types:null,L.T=n;try{var r=t(),o=L.S;o!==null&&o(n,r),typeof r=="object"&&r!==null&&typeof r.then=="function"&&r.then(Nt,ye)}catch(i){ye(i)}finally{e!==null&&n.types!==null&&(e.types=n.types),L.T=e}}function _e(t){var e=L.T;if(e!==null){var n=e.types;n===null?e.types=[t]:n.indexOf(t)===-1&&n.push(t)}else ke(_e.bind(null,t))}var Hn={map:Et,forEach:function(t,e,n){Et(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Et(t,function(){e++}),e},toArray:function(t){return Et(t,function(e){return e})||[]},only:function(t){if(!Zt(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};g.Activity=An;g.Children=Hn;g.Component=ut;g.Fragment=gn;g.Profiler=wn;g.PureComponent=Vt;g.StrictMode=xn;g.Suspense=zn;g.ViewTransition=qn;g.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=L;g.__COMPILER_RUNTIME={__proto__:null,c:function(t){return L.H.useMemoCache(t)}};g.addTransitionType=_e;g.cache=function(t){return function(){return t.apply(null,arguments)}};g.cacheSignal=function(){return null};g.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var r=ge({},t.props),o=t.key;if(e!=null)for(i in e.key!==void 0&&(o=""+e.key),e)!be.call(e,i)||i==="key"||i==="__self"||i==="__source"||i==="ref"&&e.ref===void 0||(r[i]=e[i]);var i=arguments.length-2;if(i===1)r.children=n;else if(1<i){for(var s=Array(i),a=0;a<i;a++)s[a]=arguments[a+2];r.children=s}return Gt(t.type,o,r)};g.createContext=function(t){return t={$$typeof:kn,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:bn,_context:t},t};g.createElement=function(t,e,n){var r,o={},i=null;if(e!=null)for(r in e.key!==void 0&&(i=""+e.key),e)be.call(e,r)&&r!=="key"&&r!=="__self"&&r!=="__source"&&(o[r]=e[r]);var s=arguments.length-2;if(s===1)o.children=n;else if(1<s){for(var a=Array(s),l=0;l<s;l++)a[l]=arguments[l+2];o.children=a}if(t&&t.defaultProps)for(r in s=t.defaultProps,s)o[r]===void 0&&(o[r]=s[r]);return Gt(t,i,o)};g.createRef=function(){return{current:null}};g.forwardRef=function(t){return{$$typeof:_n,render:t}};g.isValidElement=Zt;g.lazy=function(t){return{$$typeof:ve,_payload:{_status:-1,_result:t},_init:Un}};g.memo=function(t,e){return{$$typeof:En,type:t,compare:e===void 0?null:e}};g.startTransition=ke;g.unstable_useCacheRefresh=function(){return L.H.useCacheRefresh()};g.use=function(t){return L.H.use(t)};g.useActionState=function(t,e,n){return L.H.useActionState(t,e,n)};g.useCallback=function(t,e){return L.H.useCallback(t,e)};g.useContext=function(t){return L.H.useContext(t)};g.useDebugValue=function(){};g.useDeferredValue=function(t,e){return L.H.useDeferredValue(t,e)};g.useEffect=function(t,e){return L.H.useEffect(t,e)};g.useEffectEvent=function(t){return L.H.useEffectEvent(t)};g.useId=function(){return L.H.useId()};g.useImperativeHandle=function(t,e,n){return L.H.useImperativeHandle(t,e,n)};g.useInsertionEffect=function(t,e){return L.H.useInsertionEffect(t,e)};g.useLayoutEffect=function(t,e){return L.H.useLayoutEffect(t,e)};g.useMemo=function(t,e){return L.H.useMemo(t,e)};g.useOptimistic=function(t,e){return L.H.useOptimistic(t,e)};g.useReducer=function(t,e,n){return L.H.useReducer(t,e,n)};g.useRef=function(t){return L.H.useRef(t)};g.useState=function(t){return L.H.useState(t)};g.useSyncExternalStore=function(t,e,n){return L.H.useSyncExternalStore(t,e,n)};g.useTransition=function(){return L.H.useTransition()};g.version="19.3.1"});var Ae=ce((wr,Ee)=>{"use strict";B();Ee.exports=ze()});B();B();var pn=vn(Ae());B();B();B();var Ln=t=>t/2**32|0,Mn=t=>t>>>0;function qe(t,e,n,r){let o=Ln(n),i=Mn(n);t.setUint32(e,r?i:o,r),t.setUint32(e+4,r?o:i,r)}B();function Te(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var ft=t=>t?`"${t}" `:"",Kt=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function G(t,e=""){if(typeof t!="number")throw new TypeError(ft(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(ft(e)+"expected integer >= 0, got "+t);return t}function ct(t,e="outputLen"){if(G(t,e),t>=2**29)throw new RangeError(ft(e)+"expected fewer than 2^29 bytes");return t}function Ie(t,e=""){if(typeof t!="boolean")throw new TypeError(ft(e)+"expected boolean, got type="+typeof t);return t}function nt(t,e,n=""){if(Te(t)&&(e===void 0||t.length===e))return t;e!==void 0&&G(e,"length");let r=Te(t),o=e!==void 0?` of length ${e}`:"",i=r?`length=${t.length}`:`type=${typeof t}`,s=ft(n)+"expected Uint8Array"+o+", got "+i;throw r?new RangeError(s):new TypeError(s)}function je(t){return Uint8Array.from(nt(t))}function Ue(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(G(t.outputLen),G(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}var Sn=(t,e)=>{if(t===null||typeof t!="object"||Array.isArray(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(ft(e==="object"?"":e)+"expected object, got type="+typeof t)},Oe=(t,e)=>{if(Sn(t,e),ArrayBuffer.isView(t))throw new TypeError(`"${e}" expected object, got ArrayBuffer view`);if(Kt(t,"__proto__"))throw new TypeError(`"${e}.__proto__" is not allowed`)};function at(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function At(t,e){nt(t,void 0,"output");let n=e.outputLen;if(!(t.length>=n))throw new RangeError('"output" expected length >= '+n)}function He(t){return new Int32Array(t.buffer,t.byteOffset,Math.floor(t.byteLength/4))}function K(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function pt(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}var Cn=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Rn(t){return t<<24&4278190080|t<<8&16711680|t>>>8&65280|t>>>24&255}function Bn(t){for(let e=0;e<t.length;e++)t[e]=Rn(t[e]);return t}var Le=Cn?t=>t:Bn;function $n(t){let e=globalThis;if(typeof e.scheduler?.yield=="function"){let n=e.scheduler.yield();return t&&n.catch(t),n}return new Promise(n=>e.setTimeout(n,0))}async function Xt(t,e,n,r){if(G(t,"iters"),G(e,"tick"),typeof n!="function")throw new TypeError("callback must be a function");let o=Date.now();for(let i=0;i<t;i++){n(i);let s=Date.now()-o;s>=0&&s<e||(await $n(r),o=Date.now())}}function Pn(t){if(typeof t!="string")throw new TypeError("string expected");let e=new TextEncoder().encode(t);try{return new Uint8Array(e)}finally{K(e)}}function qt(t,e=""){return typeof t=="string"?Pn(t):nt(t,void 0,e)}function Me(t,e,n="opts",r=[]){Oe(t,"defaults"),e!==void 0&&Oe(e,n);let o=Object.assign(Object.create(null),t,e);if(e===void 0)return o;let i=Object.getPrototypeOf(e);if((i===Object.prototype||i===null)&&Object.getOwnPropertyNames(e).length===Object.keys(e).length)return o;for(let s of r.concat(Object.keys(t)))if(Kt(e,s))Object.prototype.propertyIsEnumerable.call(e,s)||(o[s]=e[s]);else if(s in e){for(let a=i;a!==null;a=Object.getPrototypeOf(a))if(Kt(a,s)){if(a===Object.prototype)break;throw new TypeError(`"${s}" option must be an own property`)}}return o}function Se(t,e){try{return ct(t.outputLen),t.update(e).digest()}catch(n){throw t.destroy(),n}}function Ce(t){let e;try{return e=new Uint8Array(ct(t.outputLen)),t.digestInto(e),e}catch(n){throw e&&K(e),t.destroy(),n}}function Re(t,e,n,r=!1){let o=Uint8Array.prototype,i=Object.getPrototypeOf,s=ArrayBuffer.isView,a=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(i(o),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,c)=>r&&c!==void 0||!s(u)||i(u)!==o||l.call(u)!=="Uint8Array"||a.call(u,"length")||a.call(u,"buffer")||a.call(u,"byteOffset")||a.call(u,"byteLength")||u.length>e?t(u,c):n(u,u.length),t))}function Dn(t,e,n){let r=e(void 0);return t.outputLen=r.outputLen,t.blockLen=r.blockLen,t.canXOF=r.canXOF,t.create=o=>e(o),n&&Object.assign(t,n),Object.freeze(t)}function Tt(t,e){return Dn((r,o)=>{let i=t(o);try{return i.update(r).digest()}catch(s){throw i.destroy(),s}},t,e)}var Be=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var Ot=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,n,r,o){G(e,"blockLen"),G(n,"outputLen"),G(r,"padOffset"),Ie(o,"isLE"),this.blockLen=e,this.outputLen=n,this.padOffset=r,this.isLE=o,this.buffer=new Uint8Array(e),this.view=pt(this.buffer)}update(e){at(this),nt(e);let{view:n,buffer:r,blockLen:o}=this,i=e.length,s=!1;for(let a=0;a<i;){let l=Math.min(o-this.pos,i-a);if(l===o){if(i-a<2*o&&e.byteLength-a>=o){r.set(i===o?e:e.subarray(a,a+o)),this.process(n,0),r.fill(0),a+=o,s=!0;continue}let h=pt(e);for(;o<=i-a;a+=o)this.process(h,a);s=!0;continue}r.set(a===0&&l===i?e:e.subarray(a,a+l),this.pos),this.pos+=l,a+=l,this.pos===o&&(this.process(n,0),this.pos=0,s=!0)}return this.length+=e.length,s&&this.roundClean(),this}digestInto(e){at(this),At(e,this),this.finished=!0;let{buffer:n,view:r,blockLen:o,isLE:i}=this,{pos:s}=this;n[s++]=128,n.fill(0,s),this.padOffset>o-s&&(this.process(r,0),n.fill(0)),qe(r,o-8,this.length*8,i),this.process(r,0),this.roundClean();let a=this.outputLen,l=a/4,h=this.get();if(a%4||l>h.length)throw new Error("invalid outputLen");for(let u=0,c=0;u<l;u++,c+=4){let d=h[u];i?(e[c]=d,e[c+1]=d>>>8,e[c+2]=d>>>16,e[c+3]=d>>>24):(e[c]=d>>>24,e[c+1]=d>>>16,e[c+2]=d>>>8,e[c+3]=d)}}digest(){let{buffer:e,outputLen:n}=this;this.digestInto(e);let r=e.slice(0,n);return this.destroy(),r}_cloneIntoMeta(e){let{buffer:n,length:r,finished:o,destroyed:i,pos:s}=this;return e.destroyed=i,e.finished=o,e.length=r,e.pos=s,s&&e.buffer.set(n),e}clone(){return this._cloneInto()}};function Qt(t,e,n){let r=0;for(let o=2,i=0;i<t.length;o++){let s=2;for(;o%s;)s++;if(s===o){let a=e(o)%1*4294967296|0;t[i++]=a,r=(r<<5)-r+a|0}}if(r!==n)throw new Error("invalid SHA2 constants");return t}var Jt=Qt(new Uint32Array(8),Math.sqrt,-1516613119);var $e=Qt(new Int32Array(64),Math.cbrt,-366505483),It=new Int32Array(new ArrayBuffer(64)),Wt=!1;function Nn(t,e,n){t[e]=n>>>24,t[e+1]=n>>>16,t[e+2]=n>>>8,t[e+3]=n}var Fn=new Int32Array(8);function Pe(t,e){let n=t[0],r=t[1],o=t[2],i=t[3],s=t[4],a=t[5],l=t[6],h=t[7],u=0,c=0;for(let d=0;d<64;d+=2){let p=d&15,x=e[p];if(d>=16){let m=e[p+1&15],_=e[p+14&15];x=(x+((m>>>7|m<<25)^(m>>>18|m<<14)^m>>>3)|0)+(e[p+9&15]+((_>>>17|_<<15)^(_>>>19|_<<13)^_>>>10)|0)|0,e[p]=x}u=((h+$e[d]|0)+x|0)+(l^s&(a^l))|0,u=u+((s>>>6|s<<26)^(s>>>11|s<<21)^(s>>>25|s<<7))|0,c=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&r^o&(n^r))|0,h=l,l=a,a=s,s=i+u|0,i=o,o=r,r=n,n=u+c|0;let b=d+1&15,w=e[b];if(d>=16){let m=e[b+1&15],_=e[b+14&15];w=(w+((m>>>7|m<<25)^(m>>>18|m<<14)^m>>>3)|0)+(e[b+9&15]+((_>>>17|_<<15)^(_>>>19|_<<13)^_>>>10)|0)|0,e[b]=w}u=((h+$e[d+1]|0)+w|0)+(l^s&(a^l))|0,u=u+((s>>>6|s<<26)^(s>>>11|s<<21)^(s>>>25|s<<7))|0,c=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&r^o&(n^r))|0,h=l,l=a,a=s,s=i+u|0,i=o,o=r,r=n,n=u+c|0}t[0]=n+t[0]|0,t[1]=r+t[1]|0,t[2]=o+t[2]|0,t[3]=i+t[3]|0,t[4]=s+t[4]|0,t[5]=a+t[5]|0,t[6]=l+t[6]|0,t[7]=h+t[7]|0}function Vn(t,e,n,r,o,i){i.set(n);for(let a=0;;a+=64){let l=Math.min(64,Math.max(0,e-a)),h=0;for(;h+4<=l;h+=4){let p=a+h;o[h>>>2]=t[p]<<24|t[p+1]<<16|t[p+2]<<8|t[p+3]}for(let p=h>>>2;p<16;p++)o[p]=0;let u=0,c=24;for(;h<l;h++,c-=8)u|=t[a+h]<<c;e>=a&&l<64&&(o[h>>>2]=u|128<<c);let d=e-a<56;if(d&&(o[15]=e*8),Pe(i,o),d)break}let s=new Uint8Array(r);for(let a=0;a<r;a+=4)Nn(s,a,i[a>>>2]);return s}function Yn(t,e,n,r){let o=!Wt,i=o?It:new Int32Array(16),s=o?Fn:new Int32Array(8);o&&(Wt=!0);try{return Vn(t,e,n,r,i,s)}finally{for(let a=0;a<16;a++)i[a]=0;for(let a=0;a<8;a++)s[a]=0;o&&(Wt=!1)}}function Gn(t,e){let n=t.outputLen;return Re(t,119,(r,o)=>Yn(r,o,e,n))}var te=class extends Ot{S;constructor(e,n){super(64,e,8,!1);let r=new Int32Array(8);r.set(n),this.S=r}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,n){for(let r=0;r<16;r++,n+=4)It[r]=e.getInt32(n,!1);Pe(this.S,It)}roundClean(){for(let e=0;e<16;e++)It[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<8;e++)this.S[e]=0}},yt=class extends te{constructor(){super(32,Jt)}};var De=Gn(Tt(()=>new yt,Be(1)),Jt);B();B();var jt=class{oHash;iHash;blockLen;outputLen;canXOF=!1;finished=!1;destroyed=!1;constructor(e,n){if(Ue(e),nt(n,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let r=this.blockLen,o=new Uint8Array(r),i,s;try{if(n.length>r){let a=e.create();try{i=new Uint8Array(ct(a.outputLen)),a.update(n).digestInto(i)}finally{a.destroy()}}o.set(i??n);for(let a=0;a<o.length;a++)o[a]^=54;this.iHash.update(o),this.oHash=s=e.create();for(let a=0;a<o.length;a++)o[a]^=106;s.update(o)}catch(a){throw this.iHash.destroy(),s?.destroy(),a}finally{K(o),i&&K(i)}}update(e){return at(this),this.iHash.update(e),this}digestInto(e){at(this),At(e,this),this.finished=!0;let n=e.subarray(0,this.outputLen);this.iHash.digestInto(n),this.oHash.update(n),this.oHash.digestInto(n),this.destroy()}digest(){return at(this),Ce(this)}_cloneInto(e){let n=e;e||=Object.create(Object.getPrototypeOf(this),{});let{oHash:r,iHash:o,finished:i,destroyed:s,blockLen:a,outputLen:l,canXOF:h}=this;return e=e,e.finished=i,e.destroyed=s,e.blockLen=a,e.outputLen=l,e.canXOF=h,e.oHash=r._cloneInto(n?.oHash),e.iHash=o._cloneInto(n?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Ne=(()=>{let t=((e,n,r)=>Se(new jt(e,n),r));return t.create=(e,n)=>new jt(e,n),t})();var Fe=Le,Zn=Tt(()=>new yt);function Ve(t,e,n,r){let o=qt(t,"password");try{let i=qt(e,"salt");try{let s=r??new Uint8Array(n),{iHash:a,oHash:l,outputLen:h}=Ne.create(Zn,o),u=new Uint8Array(h),c=new Uint8Array(4),d=pt(c),p=a._cloneInto().update(i),x=l._cloneInto();a._cloneInto,l._cloneInto;for(let b=1,w=0;w<n;b++,w+=h){let m=s.subarray(w,w+h);d.setInt32(0,b,!1),p._cloneInto(x).update(c).digestInto(u),l._cloneInto(x).update(u).digestInto(u),m.set(u.subarray(0,m.length))}return a.destroy(),l.destroy(),p.destroy(),x.destroy(),K(u),s}finally{typeof e=="string"&&K(i)}}finally{typeof t=="string"&&K(o)}}var Kn=1073743872;function ee(t,e,n,r,o){let i=r,s=r+16*o,a=e+(2*o-1)*16,l=t[a],h=t[a+1],u=t[a+2],c=t[a+3],d=t[a+4],p=t[a+5],x=t[a+6],b=t[a+7],w=t[a+8],m=t[a+9],_=t[a+10],A=t[a+11],E=t[a+12],O=t[a+13],z=t[a+14],q=t[a+15];for(let v=0;v<2*o;v++){l^=t[e],h^=t[e+1],u^=t[e+2],c^=t[e+3],d^=t[e+4],p^=t[e+5],x^=t[e+6],b^=t[e+7],w^=t[e+8],m^=t[e+9],_^=t[e+10],A^=t[e+11],E^=t[e+12],O^=t[e+13],z^=t[e+14],q^=t[e+15],e+=16;let M=l,y=h,T=u,H=c,S=d,j=p,$=x,C=b,U=w,P=m,R=_,Q=A,F=E,Y=O,D=z,N=q;for(let J=0;J<4;J++){{let f=M+F|0;S^=f<<7|f>>>25}{let f=S+M|0;U^=f<<9|f>>>23}{let f=U+S|0;F^=f<<13|f>>>19}{let f=F+U|0;M^=f<<18|f>>>14}{let f=j+y|0;P^=f<<7|f>>>25}{let f=P+j|0;Y^=f<<9|f>>>23}{let f=Y+P|0;y^=f<<13|f>>>19}{let f=y+Y|0;j^=f<<18|f>>>14}{let f=R+$|0;D^=f<<7|f>>>25}{let f=D+R|0;T^=f<<9|f>>>23}{let f=T+D|0;$^=f<<13|f>>>19}{let f=$+T|0;R^=f<<18|f>>>14}{let f=N+Q|0;H^=f<<7|f>>>25}{let f=H+N|0;C^=f<<9|f>>>23}{let f=C+H|0;Q^=f<<13|f>>>19}{let f=Q+C|0;N^=f<<18|f>>>14}{let f=M+H|0;y^=f<<7|f>>>25}{let f=y+M|0;T^=f<<9|f>>>23}{let f=T+y|0;H^=f<<13|f>>>19}{let f=H+T|0;M^=f<<18|f>>>14}{let f=j+S|0;$^=f<<7|f>>>25}{let f=$+j|0;C^=f<<9|f>>>23}{let f=C+$|0;S^=f<<13|f>>>19}{let f=S+C|0;j^=f<<18|f>>>14}{let f=R+P|0;Q^=f<<7|f>>>25}{let f=Q+R|0;U^=f<<9|f>>>23}{let f=U+Q|0;P^=f<<13|f>>>19}{let f=P+U|0;R^=f<<18|f>>>14}{let f=N+D|0;F^=f<<7|f>>>25}{let f=F+N|0;Y^=f<<9|f>>>23}{let f=Y+F|0;D^=f<<13|f>>>19}{let f=D+Y|0;N^=f<<18|f>>>14}}let k=v&1?s:i;l=l+M|0,n[k]=l,h=h+y|0,n[k+1]=h,u=u+T|0,n[k+2]=u,c=c+H|0,n[k+3]=c,d=d+S|0,n[k+4]=d,p=p+j|0,n[k+5]=p,x=x+$|0,n[k+6]=x,b=b+C|0,n[k+7]=b,w=w+U|0,n[k+8]=w,m=m+P|0,n[k+9]=m,_=_+R|0,n[k+10]=_,A=A+Q|0,n[k+11]=A,E=E+F|0,n[k+12]=E,O=O+Y|0,n[k+13]=O,z=z+D|0,n[k+14]=z,q=q+N|0,n[k+15]=q,v&1?s+=16:i+=16}}function Xn(t,e,n){let r=Me({dkLen:32,asyncTick:10,maxmem:Kn},n,"opts",["N","r","p","onProgress"]),{N:o,r:i,p:s,dkLen:a,asyncTick:l,maxmem:h,onProgress:u}=r;if(G(o,"N"),G(i,"r"),G(s,"p"),G(a,"dkLen"),G(l,"asyncTick"),G(h,"maxmem"),u!==void 0&&typeof u!="function")throw new TypeError('"onProgress" must be a function');if(i<1)throw new Error('"r" expected integer >= 1');let c=128*i,d=c/4,p=Math.pow(2,32);if(o<=1||(o&o-1)!==0||o>p)throw new Error('"N" expected a power of 2, and 2^1 <= N <= 2^32');if(s<1||s>(p-1)*32/c)throw new Error('"p" expected integer 1..((2^32 - 1) * 32) / (128 * r)');if(a<1||a>(p-1)*32)throw new RangeError('"dkLen" expected integer 1..(2^32 - 1) * 32');ct(a,"dkLen");let x=c*(o+s+1);if(x>h)throw new RangeError('"maxmem" limit was hit: memUsed(128*r*(N+p+1))='+x+", maxmem="+h);if(a>h)throw new RangeError('"maxmem" limit was hit: dkLen='+a+", maxmem="+h);let b=qt(t,"password");typeof e!="string"&&nt(e,void 0,"salt");let w=typeof t=="string"?b:je(b),m,_,A;try{let z=new Uint8Array(c*s);m=z,Ve(w,e,z.length,z),_=new Int32Array(d*o),A=new Int32Array(d)}catch(z){throw K(w),m&&K(m),z}let E=He(m),O;if(u){let z=2*o*s,q=Math.max(Math.floor(z/1e4),1),v=0;O=()=>{if(v++,u&&(!(v%q)||v===z))try{u(v/z)}catch(M){throw K(m,_,A,w),M}}}return{N:o,r:i,p:s,dkLen:a,blockSize32:d,V:_,B32:E,B:m,tmp:A,pwd:w,blockMixCb:O,asyncTick:l}}function Qn(t,e,n,r,o){try{return Ve(t,n,e)}finally{K(n,r,o,t)}}async function Ye(t,e,n){let{N:r,r:o,p:i,dkLen:s,blockSize32:a,V:l,B32:h,B:u,tmp:c,pwd:d,blockMixCb:p,asyncTick:x}=Xn(t,e,n),b=()=>K(u,l,c,d);Fe(h);let w=r-1;for(let m=0;m<i;m++){let _=a*m;for(let v=0;v<a;v++)l[v]=h[_+v];let A=0;await Xt(r-1,x,()=>{ee(l,A,l,A+=a,o),p&&p()},b),ee(l,(r-1)*a,h,_,o),p&&p();let E=h,O=_,z=c,q=0;await Xt(r,x,()=>{let M=((E[O+a-16]&w)>>>0)*a;for(let H=0;H<a;H+=8){let S=O+H,j=M+H;E[S]^=l[j],E[S+1]^=l[j+1],E[S+2]^=l[j+2],E[S+3]^=l[j+3],E[S+4]^=l[j+4],E[S+5]^=l[j+5],E[S+6]^=l[j+6],E[S+7]^=l[j+7]}ee(E,O,z,q,o);let y=E;E=z,z=y;let T=O;O=q,q=T,p&&p()},b)}return Fe(h),Qn(d,s,u,l,c)}B();var Ge={},Jn=(function(t,e,n,r){var o=new Worker(Ge[e]||(Ge[e]=URL.createObjectURL(new Blob([t+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return o.onmessage=function(i){var s=i.data,a=s.$e$;if(a){var l=new Error(a[0]);l.code=a[1],l.stack=a[2],r(l,null)}else r(null,s)},o.postMessage(n),o}),V=Uint8Array,X=Uint16Array,Ct=Int32Array,xt=new V([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),wt=new V([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Mt=new V([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Je=function(t,e){for(var n=new X(31),r=0;r<31;++r)n[r]=e+=1<<t[r-1];for(var o=new Ct(n[30]),r=1;r<30;++r)for(var i=n[r];i<n[r+1];++i)o[i]=i-n[r]<<5|r;return{b:n,r:o}},We=Je(xt,2),ie=We.b,re=We.r;ie[28]=258,re[258]=28;var tn=Je(wt,0),en=tn.b,Ze=tn.r,St=new X(32768);for(I=0;I<32768;++I)rt=(I&43690)>>1|(I&21845)<<1,rt=(rt&52428)>>2|(rt&13107)<<2,rt=(rt&61680)>>4|(rt&3855)<<4,St[I]=((rt&65280)>>8|(rt&255)<<8)>>1;var rt,I,et=(function(t,e,n){for(var r=t.length,o=0,i=new X(e);o<r;++o)t[o]&&++i[t[o]-1];var s=new X(e);for(o=1;o<e;++o)s[o]=s[o-1]+i[o-1]<<1;var a;if(n){a=new X(1<<e);var l=15-e;for(o=0;o<r;++o)if(t[o])for(var h=o<<4|t[o],u=e-t[o],c=s[t[o]-1]++<<u,d=c|(1<<u)-1;c<=d;++c)a[St[c]>>l]=h}else for(a=new X(r),o=0;o<r;++o)t[o]&&(a[o]=St[s[t[o]-1]++]>>15-t[o]);return a}),it=new V(288);for(I=0;I<144;++I)it[I]=8;var I;for(I=144;I<256;++I)it[I]=9;var I;for(I=256;I<280;++I)it[I]=7;var I;for(I=280;I<288;++I)it[I]=8;var I,gt=new V(32);for(I=0;I<32;++I)gt[I]=5;var I,Wn=et(it,9,0),nn=et(it,9,1),tr=et(gt,5,0),rn=et(gt,5,1),Ht=function(t){for(var e=t[0],n=1;n<t.length;++n)t[n]>e&&(e=t[n]);return e},tt=function(t,e,n){var r=e/8|0;return(t[r]|t[r+1]<<8)>>(e&7)&n},Lt=function(t,e){var n=e/8|0;return(t[n]|t[n+1]<<8|t[n+2]<<16)>>(e&7)},Rt=function(t){return(t+7)/8|0},ae=function(t,e,n){return(e==null||e<0)&&(e=0),(n==null||n>t.length)&&(n=t.length),new V(t.subarray(e,n))};var on=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],W=function(t,e,n){var r=new Error(e||on[t]);if(r.code=t,Error.captureStackTrace&&Error.captureStackTrace(r,W),!n)throw r;return r},se=function(t,e,n,r){var o=t.length,i=r?r.length:0,s=o*8,a=!n,l=e.i,h=a||l!=2,u=e.f||0,c=e.p||0,d=e.b||0,p=e.l,x=e.d,b=e.m,w=e.n;if(!o||u&&!p)return a?new V(0):n.subarray(0,e.b||0);a&&(n=new V(o*3));var m=function(ht){var dt=n.length;if(ht>dt){var zt=new V(Math.max(dt*2,ht));zt.set(n),n=zt}};do{if(!p){u=tt(t,c,1);var _=tt(t,c+1,3);if(c+=3,_)if(_==1)p=nn,x=rn,b=9,w=5;else if(_==2){var z=tt(t,c,31)+257,q=tt(t,c+10,15)+4,v=z+tt(t,c+5,31)+1;c+=14;for(var M=new V(v),y=new V(19),T=0;T<q;++T)y[Mt[T]]=tt(t,c+T*3,7);c+=q*3;for(var H=Ht(y),S=(1<<H)-1,j=et(y,H,1),T=0;T<v;){var $=j[tt(t,c,S)];c+=$&15;var A=$>>4;if(A<16)M[T++]=A;else{var C=0,U=0;for(A==16?(U=3+tt(t,c,3),c+=2,C=M[T-1]):A==17?(U=3+tt(t,c,7),c+=3):A==18&&(U=11+tt(t,c,127),c+=7);U--;)M[T++]=C}}var P=M.subarray(0,z),R=M.subarray(z);b=Ht(P),w=Ht(R),p=et(P,b,1),x=et(R,w,1)}else W(1);else{var A=Rt(c)+4,E=t[A-4]|t[A-3]<<8,O=A+E;if(O>o){l&&W(0);break}h&&m(d+E),n.set(t.subarray(A,Math.min(O,A+n.length-d)),d),e.b=d+=E,e.p=c=O*8,e.f=u;continue}if(c>s){l&&W(0);break}}h&&m(d+131072);for(var Q=(1<<b)-1,F=(1<<w)-1,Y=c;;Y=c){var C=p[Lt(t,c)&Q],D=C>>4;if(c+=C&15,c>s){l&&W(0);break}if(C||W(2),D<256)n[d++]=D;else if(D==256){Y=c,p=null;break}else{var N=D-254;if(D>264){var T=D-257,k=xt[T];N=tt(t,c,(1<<k)-1)+ie[T],c+=k}var J=x[Lt(t,c)&F],f=J>>4;J||W(3),c+=J&15;var R=en[f];if(f>3){var k=wt[f];R+=Lt(t,c)&(1<<k)-1,c+=k}if(c>s){l&&W(0);break}h&&m(d+131072);var st=d+N;if(d<R){var kt=i-R,_t=Math.min(R,st);for(kt+d<0&&W(3);d<_t;++d)n[d]=r[kt+d]}for(;d<st;++d)n[d]=n[d-R]}}e.l=p,e.p=Y,e.b=d,e.f=u,p&&(u=1,e.m=b,e.d=x,e.n=w)}while(!u&&(h||d<n.length));return d!=n.length&&a?ae(n,0,d):n.subarray(0,d)},ot=function(t,e,n){n<<=e&7;var r=e/8|0;t[r]|=n,t[r+1]|=n>>8},vt=function(t,e,n){n<<=e&7;var r=e/8|0;t[r]|=n,t[r+1]|=n>>8,t[r+2]|=n>>16},ne=function(t,e){for(var n=[],r=0;r<t.length;++r)t[r]&&n.push({s:r,f:t[r]});var o=n.length,i=n.slice();if(o<=1){var s=o&&n[0].s,a=new V(s+1);return a[s]=1,{t:a,l:1}}n.sort(function(z,q){return z.f-q.f}),n.push({s:-1,f:25001});var l=n[0],h=n[1],u=0,c=1,d=2;for(n[0]={s:-1,f:l.f+h.f,l,r:h};c!=o-1;)l=n[n[u].f<n[d].f?u++:d++],h=n[u!=c&&n[u].f<n[d].f?u++:d++],n[c++]={s:-1,f:l.f+h.f,l,r:h};for(var p=i[0].s,r=1;r<o;++r)i[r].s>p&&(p=i[r].s);var x=new X(p+1),b=oe(n[c-1],x,0);if(b>e){var r=0,w=0,m=b-e,_=1<<m;for(i.sort(function(q,v){return x[v.s]-x[q.s]||q.f-v.f});r<o;++r){var A=i[r].s;if(x[A]>e)w+=_-(1<<b-x[A]),x[A]=e;else break}for(w>>=m;w>0;){var E=i[r].s;x[E]<e?w-=1<<e-x[E]++-1:++r}for(;r>=0&&w;--r){var O=i[r].s;x[O]==e&&(--x[O],++w)}b=e}return{t:new V(x),l:b}},oe=function(t,e,n){return t.s==-1?Math.max(oe(t.l,e,n+1),oe(t.r,e,n+1)):e[t.s]=n},Ke=function(t){for(var e=t.length;e&&!t[--e];);for(var n=new X(++e),r=0,o=t[0],i=1,s=function(l){n[r++]=l},a=1;a<=e;++a)if(t[a]==o&&a!=e)++i;else{if(!o&&i>2){for(;i>138;i-=138)s(32754);i>2&&(s(i>10?i-11<<5|28690:i-3<<5|12305),i=0)}else if(i>3){for(s(o),--i;i>6;i-=6)s(8304);i>2&&(s(i-3<<5|8208),i=0)}for(;i--;)s(o);i=1,o=t[a]}return{c:n.subarray(0,r),n:e}},mt=function(t,e){for(var n=0,r=0;r<e.length;++r)n+=t[r]*e[r];return n},an=function(t,e,n){var r=n.length,o=Rt(e+2);t[o]=r,t[o+1]=r>>8,t[o+2]=t[o]^255,t[o+3]=t[o+1]^255;for(var i=0;i<r;++i)t[o+i+4]=n[i];return(o+4+r)*8},Xe=function(t,e,n,r,o,i,s,a,l,h,u){ot(e,u++,n),++o[256];for(var c=ne(o,15),d=c.t,p=c.l,x=ne(i,15),b=x.t,w=x.l,m=Ke(d),_=m.c,A=m.n,E=Ke(b),O=E.c,z=E.n,q=new X(19),v=0;v<_.length;++v)++q[_[v]&31];for(var v=0;v<O.length;++v)++q[O[v]&31];for(var M=ne(q,7),y=M.t,T=M.l,H=19;H>4&&!y[Mt[H-1]];--H);var S=h+5<<3,j=mt(o,it)+mt(i,gt)+s,$=mt(o,d)+mt(i,b)+s+14+3*H+mt(q,y)+2*q[16]+3*q[17]+7*q[18];if(l>=0&&S<=j&&S<=$)return an(e,u,t.subarray(l,l+h));var C,U,P,R;if(ot(e,u,1+($<j)),u+=2,$<j){C=et(d,p,0),U=d,P=et(b,w,0),R=b;var Q=et(y,T,0);ot(e,u,A-257),ot(e,u+5,z-1),ot(e,u+10,H-4),u+=14;for(var v=0;v<H;++v)ot(e,u+3*v,y[Mt[v]]);u+=3*H;for(var F=[_,O],Y=0;Y<2;++Y)for(var D=F[Y],v=0;v<D.length;++v){var N=D[v]&31;ot(e,u,Q[N]),u+=y[N],N>15&&(ot(e,u,D[v]>>5&127),u+=D[v]>>12)}}else C=Wn,U=it,P=tr,R=gt;for(var v=0;v<a;++v){var k=r[v];if(k>255){var N=k>>18&31;vt(e,u,C[N+257]),u+=U[N+257],N>7&&(ot(e,u,k>>23&31),u+=xt[N]);var J=k&31;vt(e,u,P[J]),u+=R[J],J>3&&(vt(e,u,k>>5&8191),u+=wt[J])}else vt(e,u,C[k]),u+=U[k]}return vt(e,u,C[256]),u+U[256]},er=new Ct([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),nr=new V(0),rr=function(t,e,n,r,o,i){var s=i.z==null?t.length:i.z,a=new V(r+s+5*(1+Math.ceil(s/7e3))+o),l=a.subarray(r,a.length-o),h=i.l,u=(i.r||0)&7,c=i.w||0;if(e){u&&(l[0]=i.r>>3);for(var d=er[e-1],p=d>>13,x=d&8191,b=(1<<n)-1,w=i.p||new X(32768),m=i.h||new X(b+1),_=Math.ceil(n/3),A=2*_,E=function(Pt){return(t[Pt]^t[Pt+1]<<_^t[Pt+2]<<A)&b},O=new Ct(25e3),z=new X(288),q=new X(32),v=0,M=0,y=i.i||0,T=0,H=c;y+2<s;++y){var S=E(y),j=y&32767,$=m[S];if(w[j]=$,m[S]=j,c<=y){var C=s-y;if((v>7e3||T>24576)&&(C>423||!h)){u=Xe(t,l,0,O,z,q,M,T,H,y-H,u),T=v=M=0,H=y;for(var U=0;U<286;++U)z[U]=0;for(var U=0;U<30;++U)q[U]=0}var P=2,R=0,Q=x,F=j-$&32767;if(C>2&&S==E(y-F))for(var Y=Math.min(p,C)-1,D=Math.min(32767,y),N=Math.min(258,C);F<=D&&--Q&&j!=$;){if(t[y+P]==t[y+P-F]){for(var k=0;k<N&&t[y+k]==t[y+k-F];++k);if(k>P){if(P=k,R=F,k>Y)break;for(var J=Math.min(F,k-2),f=0,U=0;U<J;++U){var st=y-F+U&32767,kt=w[st],_t=st-kt&32767;_t>f&&(f=_t,$=st)}}}j=$,$=w[j],F+=j-$&32767}if(R){O[T++]=268435456|re[P]<<18|Ze[R];var ht=re[P]&31,dt=Ze[R]&31;M+=xt[ht]+wt[dt],++z[257+ht],++q[dt],c=y+P,++v}else O[T++]=t[y],++z[t[y]]}}for(y=Math.max(y,c);y<s;++y)O[T++]=t[y],++z[t[y]];u=Xe(t,l,h,O,z,q,M,T,H,y-H,u),h||(i.r=u&7|l[u/8|0]<<3,u-=7,i.h=m,i.p=w,i.i=y)}else{for(var zt=Math.max(s,c+h),y=c;y<zt;y+=65535){var $t=y+65535;$t>=s&&(l[u/8|0]=h,$t=s),u=an(l,u+1,t.subarray(y,$t))}i.i=s}return ae(a,0,r+Rt(u)+o)};var sn=function(){var t=1,e=0;return{p:function(n){for(var r=t,o=e,i=n.length|0,s=0;s!=i;){for(var a=Math.min(s+2655,i);s<a;++s)o+=r+=n[s];r=(r&65535)+15*(r>>16),o=(o&65535)+15*(o>>16)}t=r,e=o},d:function(){return t%=65521,e%=65521,(t&255)<<24|(t&65280)<<8|(e&255)<<8|e>>8}}},ln=function(t,e,n,r,o){if(!o&&(o={l:1},e.dictionary)){var i=e.dictionary.subarray(-32768),s=new V(i.length+t.length);s.set(i),s.set(t,i.length),t=s,o.w=i.length}return rr(t,e.level==null?6:e.level,e.mem==null?o.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+e.mem,n,r,o)},or=function(t,e){var n={};for(var r in t)n[r]=t[r];for(var r in e)n[r]=e[r];return n},ir=function(t,e,n){for(var r=t(),o=t.toString(),i=o.slice(o.indexOf("[")+1,o.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<r.length;++s){var a=r[s],l=i[s];if(typeof a=="function"){e+=";"+l+"=";var h=a.toString();if(a.prototype)if(h.indexOf("[native code]")!=-1){var u=h.indexOf(" ",8)+1;e+=h.slice(u,h.indexOf("(",u))}else{e+=h;for(var c in a.prototype)e+=";"+l+".prototype."+c+"="+a.prototype[c].toString()}else e+=h}else n[l]=a}return e},Ut=[],ar=function(t,e,n,r,o){if(!Ut[r]){for(var i="",s={},a=0;a<t.length;++a)i=ir(t[a],i,s);Ut[r]={c:i,e:s}}var l=or({},Ut[r].e);return Jn(Ut[r].c+";$x$="+n.toString()+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];"+e+"}",r,l,o)},sr=function(){return[V,X,Ct,xt,wt,Mt,ie,en,nn,rn,St,on,et,Ht,tt,Lt,Rt,ae,W,se,cr,un,fn]};var lr=function(){return[hn]},un=function(t){return postMessage(t,[t.buffer])},fn=function(t){return t&&{out:t.size&&new V(t.size),dictionary:t.dictionary}},ur=function(t,e,n,r,o,i){var s=ar(n,"onmessage=$x$",r,o,function(a,l){s.terminate(),i(a,l)});return s.postMessage([t,e],e.consume?[t.buffer]:[]),function(){s.terminate()}};var cn=function(t,e,n){for(;n;++e)t[e]=n,n>>>=8};var fr=function(t,e){var n=e.level,r=n==0?0:n<6?1:n==9?3:2;if(t[0]=120,t[1]=r<<6|(e.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,e.dictionary){var o=sn();o.p(e.dictionary),cn(t,2,o.d())}},hn=function(t,e){return((t[0]&15)!=8||t[0]>>4>7||(t[0]<<8|t[1])%31)&&W(6,"invalid zlib data"),(t[1]>>5&1)==+!e&&W(6,"invalid zlib data: "+(t[1]&32?"need":"unexpected")+" dictionary"),(t[1]>>3&4)+2};function dn(t,e){return ln(t,e||{},0,0)}function cr(t,e){return se(t,{i:2},e&&e.out,e&&e.dictionary)}function Vr(t,e){e||(e={});var n=sn();n.p(t);var r=ln(t,e,e.dictionary?6:2,4);return fr(r,e),cn(r,r.length-4,n.d()),r}function Yr(t,e,n){return n||(n=e,e={}),typeof n!="function"&&W(7),ur(t,e,[sr,lr,function(){return[Qe]}],function(r){return un(Qe(r.data[0],fn(r.data[1])))},5,n)}function Qe(t,e){return se(t.subarray(hn(t,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var hr=typeof TextDecoder<"u"&&new TextDecoder,dr=0;try{hr.decode(nr,{stream:!0}),dr=1}catch{}B();var le={"001.sql":`-- OTM tuzilmasi. hemis_id: keyin HEMIS bilan ulash uchun, hozircha bo'sh.
create table otm (
  id uuid primary key default gen_random_uuid(),
  nomi text not null unique,
  hemis_id text unique
);
create table fakultet (
  id uuid primary key default gen_random_uuid(),
  otm_id uuid not null references otm on delete restrict,
  nomi text not null,
  hemis_id text,
  unique (otm_id, nomi)
);
create table kafedra (
  id uuid primary key default gen_random_uuid(),
  fakultet_id uuid not null references fakultet on delete restrict,
  nomi text not null,
  hemis_id text,
  unique (fakultet_id, nomi)
);
create table guruh (
  id uuid primary key default gen_random_uuid(),
  kafedra_id uuid not null references kafedra on delete restrict,
  nomi text not null,
  hemis_id text,
  unique (kafedra_id, nomi)
);
create table tashkilot (
  id uuid primary key default gen_random_uuid(),
  nomi text not null unique,
  kenglik numeric(9,6),
  uzunlik numeric(9,6),
  radius_m int not null default 200 check (radius_m > 0),
  qabul_soni int not null default 0 check (qabul_soni >= 0)
);

create table foydalanuvchi (
  id uuid primary key default gen_random_uuid(),
  fio text not null,
  login text not null unique check (login = lower(login)),
  parol_xesh text not null,
  parol_almashsin boolean not null default true,
  faol boolean not null default true,
  guruh_id uuid references guruh on delete restrict,
  hemis_id text unique,
  yaratilgan timestamptz not null default now()
);
create index on foydalanuvchi (guruh_id);

create table rol_biriktiruv (
  id uuid primary key default gen_random_uuid(),
  foydalanuvchi_id uuid not null references foydalanuvchi on delete cascade,
  rol text not null check (rol in ('talaba','tashkilot_rahbari','otm_rahbari','kafedra','nazoratchi','admin')),
  doira_turi text not null check (doira_turi in ('ozi','tashkilot','kafedra','fakultet','otm','tizim')),
  doira_id uuid,
  check ((doira_turi in ('ozi','tizim')) = (doira_id is null)),
  unique nulls not distinct (foydalanuvchi_id, rol, doira_turi, doira_id)
);

create table sessiya (
  token_xesh text primary key,
  foydalanuvchi_id uuid not null references foydalanuvchi on delete cascade,
  tugaydi timestamptz not null
);
create index on sessiya (foydalanuvchi_id);

create table kirish_urinish (
  login text not null,
  vaqt timestamptz not null default now()
);
create index on kirish_urinish (login, vaqt);

create table sozlama (
  kalit text primary key,
  qiymat jsonb not null
);

create table jurnal (
  id bigint generated always as identity primary key,
  vaqt timestamptz not null default now(),
  kim_id uuid references foydalanuvchi on delete set null,
  amal text not null,
  tafsilot text not null default ''
);
`,"002.sql":`create table davr (
  id uuid primary key default gen_random_uuid(),
  kafedra_id uuid not null references kafedra on delete restrict,
  nomi text not null,
  boshlanish date not null,
  tugash date not null,
  -- 1 = dushanba ... 6 = shanba
  kunlar int[] not null check (cardinality(kunlar) > 0),
  check (tugash >= boshlanish),
  unique (kafedra_id, nomi)
);

create table biriktiruv (
  id uuid primary key default gen_random_uuid(),
  talaba_id uuid not null references foydalanuvchi on delete restrict,
  davr_id uuid not null references davr on delete restrict,
  tashkilot_id uuid not null references tashkilot on delete restrict,
  tashkilot_rahbari_id uuid references foydalanuvchi on delete restrict,
  otm_rahbari_id uuid references foydalanuvchi on delete restrict,
  holat text not null default 'yuborildi' check (holat in ('yuborildi','tasdiqlandi','rad_etildi')),
  izoh text not null default '',
  yuborilgan timestamptz not null,
  qaror_vaqti timestamptz,
  check (holat <> 'tasdiqlandi' or (tashkilot_rahbari_id is not null and otm_rahbari_id is not null and qaror_vaqti is not null))
);
-- Bitta davrda bitta amaldagi ariza.
create unique index biriktiruv_bitta on biriktiruv (talaba_id, davr_id) where holat <> 'rad_etildi';
create index on biriktiruv (tashkilot_rahbari_id);
create index on biriktiruv (otm_rahbari_id);
create index on biriktiruv (tashkilot_id);

create table davomat (
  id uuid primary key default gen_random_uuid(),
  biriktiruv_id uuid not null references biriktiruv on delete restrict,
  sana date not null,
  keldi timestamptz not null,
  ketdi timestamptz,
  -- Koordinata saqlanmaydi, faqat tashkilotgacha masofa. Bo'sh: lokatsiya olinmagan.
  keldi_masofa int,
  ketdi_masofa int,
  keldi_hududda boolean not null,
  ketdi_hududda boolean,
  holat text not null default 'kutilmoqda' check (holat in ('kutilmoqda','tasdiqlandi','rad_etildi')),
  izoh text not null default '',
  tasdiqlagan_id uuid references foydalanuvchi on delete restrict,
  tasdiq_vaqti timestamptz,
  unique (biriktiruv_id, sana)
);

create table kunlik_ish (
  id uuid primary key default gen_random_uuid(),
  biriktiruv_id uuid not null references biriktiruv on delete restrict,
  sana date not null,
  mavzu text not null,
  tur text not null check (tur in ('dars_kuzatish','dars_otish','tarbiyaviy','metodik','boshqa')),
  mazmun text not null,
  holat text not null default 'qoralama' check (holat in ('qoralama','tashkilotda','otmda','qaytarildi','tasdiqlandi')),
  -- Muddat ish yaratilganda yoziladi: sozlama keyin o'zgarsa, eski ishlar kechikib qolmaydi.
  muddat date not null,
  birinchi_yuborilgan timestamptz,
  navbat_vaqti timestamptz
);
create index on kunlik_ish (biriktiruv_id, sana);

create table fayl (
  id uuid primary key,
  ish_id uuid not null references kunlik_ish on delete cascade,
  nomi text not null,
  tur text not null,
  hajm int not null
);
create index on fayl (ish_id);

create table tasdiq (
  id bigint generated always as identity primary key,
  ish_id uuid not null references kunlik_ish on delete restrict,
  rahbar_id uuid not null references foydalanuvchi on delete restrict,
  bosqich int not null check (bosqich in (1, 2)),
  qaror text not null check (qaror in ('tasdiqlandi','qaytarildi')),
  izoh text not null default '',
  vaqt timestamptz not null
);
create index on tasdiq (ish_id);
`,"003.sql":`-- Shakl savollari kodda (src/lib/shakllar.ts), javoblar shu yerda. versiya: savollar o'zgarsa, eski javob eski ma'nosini saqlaydi.
create table baholash (
  id uuid primary key default gen_random_uuid(),
  biriktiruv_id uuid not null references biriktiruv on delete restrict,
  baholovchi_id uuid not null references foydalanuvchi on delete restrict,
  shakl text not null check (shakl in ('mezon','dars_tahlili','tashrif','oz_tahlil')),
  versiya int not null,
  sana date not null,
  mavzu text not null default '',
  javob jsonb not null,
  -- Umumiy foiz. Mezon shaklida uch mezon alohida.
  foiz numeric(5,2),
  kognitiv numeric(5,2),
  kreativ numeric(5,2),
  effektiv numeric(5,2),
  xulosa text not null default '',
  vaqt timestamptz not null,
  check (shakl <> 'mezon' or (kognitiv is not null and kreativ is not null and effektiv is not null))
);
create index on baholash (biriktiruv_id, shakl, vaqt);
`,"004.sql":`create table yakun (
  biriktiruv_id uuid primary key references biriktiruv on delete restrict,
  yakunlagan_id uuid not null references foydalanuvchi on delete restrict,
  vaqt timestamptz not null,
  -- Qotirilgan indeks: ball, foizlar, ulushlar va daraja chegaralari bilan.
  natija jsonb not null
);
alter table guruh add column tadqiqot text check (tadqiqot in ('tajriba', 'nazorat'));
alter table foydalanuvchi add column tadqiqot_rozilik timestamptz;

-- Yakunlangan amaliyotning yozuvlari qaysi yo'l bilan bo'lsa ham o'zgarmaydi.
create function yakun_himoya() returns trigger language plpgsql as $$
declare b uuid;
begin
  if tg_op = 'DELETE' then b := old.biriktiruv_id; else b := new.biriktiruv_id; end if;
  perform 1 from biriktiruv where id = b for share;
  if exists (select 1 from yakun where biriktiruv_id = b) then
    raise exception 'Amaliyot yakunlangan' using errcode = 'AM001';
  end if;
  if tg_op = 'DELETE' then return old; end if;
  return new;
end $$;
create trigger yakun_himoya before insert or update or delete on davomat for each row execute function yakun_himoya();
create trigger yakun_himoya before insert or update or delete on kunlik_ish for each row execute function yakun_himoya();
create trigger yakun_himoya before insert or update or delete on baholash for each row execute function yakun_himoya();
`,"005.sql":`-- Bayram va qo'shimcha dam olish kunlari: hamma kafedra uchun bitta ro'yxat.
create table bayram (
  sana date primary key,
  nomi text not null
);
`,"006.sql":`-- Shaxsiy xabarlar: kimga, nima bo'ldi, qaysi sahifada ko'riladi.
create table xabar (
  id uuid primary key default gen_random_uuid(),
  kimga uuid not null references foydalanuvchi on delete cascade,
  tur text not null check (tur in ('ha', 'yoq', 'yangi')),
  matn text not null,
  izoh text not null default '',
  yol text not null check (yol like '/%'),
  vaqt timestamptz not null default now(),
  oqilgan boolean not null default false
);
create index on xabar (kimga, vaqt desc);
create index on xabar (kimga) where not oqilgan;
`,"007.sql":`-- Elektron shartnoma: matn yaratilganda qotadi, tomonlar platformada imzolaydi, QR kod bilan tekshiriladi.
alter table rol_biriktiruv drop constraint rol_biriktiruv_rol_check;
alter table rol_biriktiruv add constraint rol_biriktiruv_rol_check check (rol in ('talaba','tashkilot_rahbari','otm_rahbari','kafedra','nazoratchi','universitet','admin'));

create sequence shartnoma_raqami;
create table shartnoma (
  id uuid primary key default gen_random_uuid(),
  biriktiruv_id uuid not null references biriktiruv on delete restrict,
  raqam text not null unique,
  -- QR koddagi manzil. Taxmin qilib bo'lmaydi (128 bit).
  kod text not null unique,
  -- To'liq matn (JSON). xesh = sha256(matn).
  matn text not null,
  xesh text not null,
  tuzilgan timestamptz not null,
  bekor_vaqti timestamptz,
  bekor_sababi text not null default '',
  check (bekor_vaqti is null or length(bekor_sababi) > 2)
);
create unique index on shartnoma (biriktiruv_id) where bekor_vaqti is null;
create table shartnoma_imzo (
  shartnoma_id uuid not null references shartnoma on delete restrict,
  tomon text not null check (tomon in ('talaba','tashkilot','kafedra','universitet')),
  kim_id uuid not null references foydalanuvchi on delete restrict,
  fio text not null,
  xesh text not null,
  vaqt timestamptz not null,
  primary key (shartnoma_id, tomon),
  unique (shartnoma_id, kim_id)
);

-- Imzolangan hujjat qaysi yo'l bilan bo'lsa ham o'zgarmaydi: faqat bir marta bekor qilinadi.
create function shartnoma_himoya() returns trigger language plpgsql as $$
begin
  if tg_op = 'UPDATE' and tg_table_name = 'shartnoma' then
    if old.bekor_vaqti is null and (new.id, new.biriktiruv_id, new.raqam, new.kod, new.matn, new.xesh, new.tuzilgan) = (old.id, old.biriktiruv_id, old.raqam, old.kod, old.matn, old.xesh, old.tuzilgan) then return new; end if;
  end if;
  raise exception 'Shartnoma o''zgarmaydi' using errcode = 'AM002';
end $$;
create trigger shartnoma_himoya before update or delete on shartnoma for each row execute function shartnoma_himoya();
create trigger shartnoma_imzo_himoya before update or delete on shartnoma_imzo for each row execute function shartnoma_himoya();
`,"008.sql":`-- Hujjat yonidagi 4 xonali kod: QR yoki noyob raqamdan keyin so'raladi. Imzolangan hujjatda u ham o'zgarmaydi.
alter table shartnoma add column pin text not null default lpad(floor(random() * 10000)::int::text, 4, '0') check (pin ~ '^\\d{4}$');
alter table shartnoma alter column pin drop default;
create or replace function shartnoma_himoya() returns trigger language plpgsql as $$
begin
  if tg_op = 'UPDATE' and tg_table_name = 'shartnoma' then
    if old.bekor_vaqti is null and (new.id, new.biriktiruv_id, new.raqam, new.kod, new.pin, new.matn, new.xesh, new.tuzilgan) = (old.id, old.biriktiruv_id, old.raqam, old.kod, old.pin, old.matn, old.xesh, old.tuzilgan) then return new; end if;
  end if;
  raise exception 'Shartnoma o''zgarmaydi' using errcode = 'AM002';
end $$;
`,"009.sql":`-- Dual ta'lim asosidagi amaliyot (PF-209, 6-band): davrning turi, uning shartnomasi uch tomonlama.
alter table davr add column tur text not null default 'amaliyot' check (tur in ('amaliyot', 'dual'));
alter table shartnoma add column tur text not null default 'amaliyot' check (tur in ('amaliyot', 'dual'));
create or replace function shartnoma_himoya() returns trigger language plpgsql as $$
begin
  if tg_op = 'UPDATE' and tg_table_name = 'shartnoma' then
    if old.bekor_vaqti is null and (new.id, new.biriktiruv_id, new.raqam, new.kod, new.pin, new.tur, new.matn, new.xesh, new.tuzilgan) = (old.id, old.biriktiruv_id, old.raqam, old.kod, old.pin, old.tur, old.matn, old.xesh, old.tuzilgan) then return new; end if;
  end if;
  raise exception 'Shartnoma o''zgarmaydi' using errcode = 'AM002';
end $$;
`,"010.sql":`-- Davomat endi alohida tasdiqlanmaydi: shu kungi ishni ikkala rahbar tasdiqlasa, kun o'zi hisobga qo'shiladi.
alter table davomat drop column ketdi, drop column ketdi_masofa, drop column ketdi_hududda;
-- Kelgan vaqti bo'sh: talaba o'sha kuni lokatsiya bermagan, ishni keyin yozgan.
alter table davomat alter column keldi drop not null;
-- Lokatsiya mos kelmaganda tashkilot rahbarining javobi: talaba shu kuni amaliyotda bo'lganmi. Bo'sh: so'ralmagan.
alter table davomat add column guvoh boolean;

-- Talaba portfoliosining o'zi yozadigan qismi. Qolgani amaliyot yozuvlaridan yig'iladi.
create table portfolio (
  talaba_id uuid primary key references foydalanuvchi on delete restrict,
  haqida text not null default '',
  -- Talaba rozi bo'lsa, tashkilot rahbarlari uni «Nomzodlar»da ko'radi.
  ish_izlaydi boolean not null default false,
  yangilangan timestamptz not null
);

-- Bo'sh ish o'rinlari. Tashkilot rahbari e'lon qiladi, talaba portfoliosi bilan javob beradi.
create table orin (
  id uuid primary key default gen_random_uuid(),
  tashkilot_id uuid not null references tashkilot on delete restrict,
  joylagan_id uuid not null references foydalanuvchi on delete restrict,
  nomi text not null,
  tavsif text not null,
  muddat date not null,
  yopilgan boolean not null default false,
  yaratilgan timestamptz not null
);
create index on orin (tashkilot_id);
create table orin_javob (
  id uuid primary key default gen_random_uuid(),
  orin_id uuid not null references orin on delete restrict,
  talaba_id uuid not null references foydalanuvchi on delete restrict,
  xat text not null default '',
  holat text not null default 'yuborildi' check (holat in ('yuborildi', 'taklif', 'rad')),
  izoh text not null default '',
  vaqt timestamptz not null,
  unique (orin_id, talaba_id)
);
create index on orin_javob (talaba_id);
`,"011.sql":`-- Kafedra o'zi qo'shadigan kurslar. Tekshirilgan xalqaro saytlar ro'yxati kodda: src/lib/kurslar.ts
create table kurs (
  id uuid primary key default gen_random_uuid(),
  kafedra_id uuid not null references kafedra on delete restrict,
  qoshgan_id uuid not null references foydalanuvchi on delete restrict,
  nomi text not null,
  yol text not null,
  soha text not null,
  izoh text not null default '',
  yaratilgan timestamptz not null
);
create index on kurs (kafedra_id);

-- Talaba olgan sertifikat. Faqat rahbar tekshirib tasdiqlagani portfolio va CV'ga tushadi. Fayl nomi: shu qatorning id'si.
create table sertifikat (
  id uuid primary key,
  talaba_id uuid not null references foydalanuvchi on delete restrict,
  nomi text not null,
  manba text not null,
  soha text not null,
  berilgan date not null,
  havola text not null default '',
  fayl_nomi text,
  fayl_tur text,
  holat text not null default 'yuborildi' check (holat in ('yuborildi', 'tasdiqlandi', 'rad')),
  izoh text not null default '',
  tekshirgan_id uuid references foydalanuvchi on delete restrict,
  yuborilgan timestamptz not null,
  tekshirilgan timestamptz,
  check (havola <> '' or fayl_nomi is not null)
);
create index on sertifikat (talaba_id);
create unique index on sertifikat (talaba_id, havola) where havola <> '' and holat <> 'rad';

-- Ish beruvchi xulosasi: amaliyot tugagach tashkilot rahbari «shu talabani ishga olarmidingiz» savoliga javob beradi.
create table xulosa (
  biriktiruv_id uuid primary key references biriktiruv on delete restrict,
  kim_id uuid not null references foydalanuvchi on delete restrict,
  qaror text not null check (qaror in ('ha', 'keyin', 'yoq')),
  matn text not null,
  vaqt timestamptz not null
);
`};var bt={ol:t=>{try{return localStorage.getItem("sinov."+t)}catch{return bt.vaqtincha[t]??null}},qoy:(t,e)=>{bt.vaqtincha[t]=e;try{e===null?localStorage.removeItem("sinov."+t):localStorage.setItem("sinov."+t,e)}catch{}},vaqtincha:{}},yn={yol:"/"},pr=t=>t.startsWith("?")?"#"+yn.yol+t:t.startsWith("/")?"#"+t:t,yr=({href:t,prefetch:e,replace:n,scroll:r,...o})=>(0,pn.createElement)("a",{...o,href:pr(String(t))}),ue=class extends Error{constructor(e){super("yonaltir "+e),this.yol=e}},fe=class extends Error{},eo=t=>{throw new ue(t)},no=()=>{throw new fe("topilmadi")},ro=()=>yn.yol,vr={kerak:!1},oo=()=>{vr.kerak=!0},io=async()=>({get:t=>{let e=bt.ol("cookie."+t);return e?{name:t,value:e}:void 0},set:(t,e)=>bt.qoy("cookie."+t,e),delete:t=>bt.qoy("cookie."+t,null)}),ao=async()=>new Headers({host:location.host}),so=()=>({className:"shrift-matn"}),lo=()=>({variable:"shrift-sarlavha"}),uo=()=>({className:"shrift-hujjat",variable:"",style:{fontFamily:"Tinos"}}),fo=t=>Z.Buffer.from(crypto.getRandomValues(new Uint8Array(t))),co=()=>crypto.randomUUID();function ho(t,e){e===void 0&&([t,e]=[0,t]);let n=e-t,r=Math.floor(2**32/n)*n,o;do o=crypto.getRandomValues(new Uint32Array(1))[0];while(o>=r);return t+o%n}function po(t){if(t!=="sha256")throw Error(t);let e=De.create(),n={update:r=>(e.update(typeof r=="string"?new TextEncoder().encode(r):r),n),digest:r=>{let o=Z.Buffer.from(e.digest());return r?o.toString(r):o}};return n}var yo=(t,e,n,{N:r,r:o,p:i,maxmem:s},a)=>Ye(new TextEncoder().encode(t),new Uint8Array(e),{N:r,r:o,p:i,maxmem:s,dkLen:n}).then(l=>a(null,Z.Buffer.from(l)),a),vo=(t,e)=>{let n=t.length^e.length;for(let r=0;r<t.length;r++)n|=t[r]^e[r];return n===0},mo=t=>Z.Buffer.from(dn(new Uint8Array(t))),mr=Array.from({length:256},(t,e)=>{for(let n=0;n<8;n++)e=e&1?3988292384^e>>>1:e>>>1;return e>>>0}),go=t=>{let e=-1;for(let n of t)e=mr[(e^n)&255]^e>>>8;return~e>>>0},wo=(...t)=>t.filter(Boolean).join("/").replace(/\/+/g,"/"),bo=()=>{},ko=()=>Object.keys(le),_o=t=>le[t.split("/").pop()],Bt=t=>e=>new Promise((n,r)=>{let o=indexedDB.open("amaliyot-sinov-fayllar",1);o.onupgradeneeded=()=>o.result.createObjectStore("f"),o.onerror=()=>r(o.error),o.onsuccess=()=>{let i=o.result.transaction("f",t),s=e(i.objectStore("f"));i.oncomplete=()=>{o.result.close(),n(s.result)},i.onerror=()=>{o.result.close(),r(i.error)}}}),zo=async()=>{},Eo=(t,e)=>Bt("readwrite")(n=>n.put(new Uint8Array(e),t)),Ao=t=>Bt("readwrite")(e=>e.delete(t)),qo=async t=>{let e=await Bt("readonly")(n=>n.get(t));if(!e)throw Error("fayl yo‘q");return e},To=()=>Bt("readwrite")(t=>t.clear()),Oo=yr,Io=t=>t.replace(/\/[^/]*$/,"")||"/";export{Ae as a,dn as b,cr as c,Vr as d,Yr as e,Qe as f,bt as g,yn as h,pr as i,ue as j,fe as k,eo as l,no as m,ro as n,vr as o,oo as p,io as q,ao as r,so as s,lo as t,uo as u,fo as v,co as w,ho as x,po as y,yo as z,vo as A,mo as B,go as C,wo as D,bo as E,ko as F,_o as G,zo as H,Eo as I,Ao as J,qo as K,To as L,Oo as M,Io as N};
