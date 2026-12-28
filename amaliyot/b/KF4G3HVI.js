import{a as fe,b as vn,c as Z,d as B}from"./QB5LUNXU.js";var ze=fe(g=>{"use strict";B();var Ft=Symbol.for("react.transitional.element"),mn=Symbol.for("react.portal"),gn=Symbol.for("react.fragment"),xn=Symbol.for("react.strict_mode"),bn=Symbol.for("react.profiler"),wn=Symbol.for("react.consumer"),kn=Symbol.for("react.context"),_n=Symbol.for("react.forward_ref"),zn=Symbol.for("react.suspense"),En=Symbol.for("react.memo"),ve=Symbol.for("react.lazy"),An=Symbol.for("react.activity"),qn=Symbol.for("react.view_transition"),he=Symbol.iterator;function Tn(t){return t===null||typeof t!="object"?null:(t=he&&t[he]||t["@@iterator"],typeof t=="function"?t:null)}var me={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ge=Object.assign,xe={};function ut(t,e,n){this.props=t,this.context=e,this.refs=xe,this.updater=n||me}ut.prototype.isReactComponent={};ut.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ut.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function be(){}be.prototype=ut.prototype;function Vt(t,e,n){this.props=t,this.context=e,this.refs=xe,this.updater=n||me}var Yt=Vt.prototype=new be;Yt.constructor=Vt;ge(Yt,ut.prototype);Yt.isPureReactComponent=!0;var de=Array.isArray;function Nt(){}var L={H:null,A:null,T:null,S:null},we=Object.prototype.hasOwnProperty;function Gt(t,e,n){var r=n.ref;return{$$typeof:Ft,type:t,key:e,ref:r!==void 0?r:null,props:n}}function On(t,e){return Gt(t.type,e,t.props)}function Zt(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ft}function In(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var pe=/\/+/g;function Dt(t,e){return typeof t=="object"&&t!==null&&t.key!=null?In(""+t.key):e.toString(36)}function jn(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(Nt,Nt):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function lt(t,e,n,r,i){var o=typeof t;(o==="undefined"||o==="boolean")&&(t=null);var s=!1;if(t===null)s=!0;else switch(o){case"bigint":case"string":case"number":s=!0;break;case"object":switch(t.$$typeof){case Ft:case mn:s=!0;break;case ve:return s=t._init,lt(s(t._payload),e,n,r,i)}}if(s)return i=i(t),s=r===""?"."+Dt(t,0):r,de(i)?(n="",s!=null&&(n=s.replace(pe,"$&/")+"/"),lt(i,e,n,"",function(h){return h})):i!=null&&(Zt(i)&&(i=On(i,n+(i.key==null||t&&t.key===i.key?"":(""+i.key).replace(pe,"$&/")+"/")+s)),e.push(i)),1;s=0;var a=r===""?".":r+":";if(de(t))for(var l=0;l<t.length;l++)r=t[l],o=a+Dt(r,l),s+=lt(r,e,n,o,i);else if(l=Tn(t),typeof l=="function")for(t=l.call(t),l=0;!(r=t.next()).done;)r=r.value,o=a+Dt(r,l++),s+=lt(r,e,n,o,i);else if(o==="object"){if(typeof t.then=="function")return lt(jn(t),e,n,r,i);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return s}function Et(t,e,n){if(t==null)return t;var r=[],i=0;return lt(t,r,"","",function(o){return e.call(n,o,i++)}),r}function Un(t){if(t._status===-1){var e=t._result,n=e();n.then(function(r){(t._status===0||t._status===-1)&&(t._status=1,t._result=r,n.status===void 0&&(n.status="fulfilled",n.value=r))},function(r){(t._status===0||t._status===-1)&&(t._status=2,t._result=r,n.status===void 0&&(n.status="rejected",n.reason=r))}),t._status===-1&&(t._status=0,t._result=n)}if(t._status===1)return t._result.default;throw t._result}var ye=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function ke(t){var e=L.T,n={};n.types=e!==null?e.types:null,L.T=n;try{var r=t(),i=L.S;i!==null&&i(n,r),typeof r=="object"&&r!==null&&typeof r.then=="function"&&r.then(Nt,ye)}catch(o){ye(o)}finally{e!==null&&n.types!==null&&(e.types=n.types),L.T=e}}function _e(t){var e=L.T;if(e!==null){var n=e.types;n===null?e.types=[t]:n.indexOf(t)===-1&&n.push(t)}else ke(_e.bind(null,t))}var Hn={map:Et,forEach:function(t,e,n){Et(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Et(t,function(){e++}),e},toArray:function(t){return Et(t,function(e){return e})||[]},only:function(t){if(!Zt(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};g.Activity=An;g.Children=Hn;g.Component=ut;g.Fragment=gn;g.Profiler=bn;g.PureComponent=Vt;g.StrictMode=xn;g.Suspense=zn;g.ViewTransition=qn;g.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=L;g.__COMPILER_RUNTIME={__proto__:null,c:function(t){return L.H.useMemoCache(t)}};g.addTransitionType=_e;g.cache=function(t){return function(){return t.apply(null,arguments)}};g.cacheSignal=function(){return null};g.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var r=ge({},t.props),i=t.key;if(e!=null)for(o in e.key!==void 0&&(i=""+e.key),e)!we.call(e,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&e.ref===void 0||(r[o]=e[o]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var s=Array(o),a=0;a<o;a++)s[a]=arguments[a+2];r.children=s}return Gt(t.type,i,r)};g.createContext=function(t){return t={$$typeof:kn,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:wn,_context:t},t};g.createElement=function(t,e,n){var r,i={},o=null;if(e!=null)for(r in e.key!==void 0&&(o=""+e.key),e)we.call(e,r)&&r!=="key"&&r!=="__self"&&r!=="__source"&&(i[r]=e[r]);var s=arguments.length-2;if(s===1)i.children=n;else if(1<s){for(var a=Array(s),l=0;l<s;l++)a[l]=arguments[l+2];i.children=a}if(t&&t.defaultProps)for(r in s=t.defaultProps,s)i[r]===void 0&&(i[r]=s[r]);return Gt(t,o,i)};g.createRef=function(){return{current:null}};g.forwardRef=function(t){return{$$typeof:_n,render:t}};g.isValidElement=Zt;g.lazy=function(t){return{$$typeof:ve,_payload:{_status:-1,_result:t},_init:Un}};g.memo=function(t,e){return{$$typeof:En,type:t,compare:e===void 0?null:e}};g.startTransition=ke;g.unstable_useCacheRefresh=function(){return L.H.useCacheRefresh()};g.use=function(t){return L.H.use(t)};g.useActionState=function(t,e,n){return L.H.useActionState(t,e,n)};g.useCallback=function(t,e){return L.H.useCallback(t,e)};g.useContext=function(t){return L.H.useContext(t)};g.useDebugValue=function(){};g.useDeferredValue=function(t,e){return L.H.useDeferredValue(t,e)};g.useEffect=function(t,e){return L.H.useEffect(t,e)};g.useEffectEvent=function(t){return L.H.useEffectEvent(t)};g.useId=function(){return L.H.useId()};g.useImperativeHandle=function(t,e,n){return L.H.useImperativeHandle(t,e,n)};g.useInsertionEffect=function(t,e){return L.H.useInsertionEffect(t,e)};g.useLayoutEffect=function(t,e){return L.H.useLayoutEffect(t,e)};g.useMemo=function(t,e){return L.H.useMemo(t,e)};g.useOptimistic=function(t,e){return L.H.useOptimistic(t,e)};g.useReducer=function(t,e,n){return L.H.useReducer(t,e,n)};g.useRef=function(t){return L.H.useRef(t)};g.useState=function(t){return L.H.useState(t)};g.useSyncExternalStore=function(t,e,n){return L.H.useSyncExternalStore(t,e,n)};g.useTransition=function(){return L.H.useTransition()};g.version="19.3.1"});var Ae=fe((wr,Ee)=>{"use strict";B();Ee.exports=ze()});B();B();var pn=vn(Ae());B();B();B();var Ln=t=>t/2**32|0,Mn=t=>t>>>0;function qe(t,e,n,r){let i=Ln(n),o=Mn(n);t.setUint32(e,r?o:i,r),t.setUint32(e+4,r?i:o,r)}B();function Te(t){return t instanceof Uint8Array||ArrayBuffer.isView(t)&&t.constructor.name==="Uint8Array"&&"BYTES_PER_ELEMENT"in t&&t.BYTES_PER_ELEMENT===1}var ct=t=>t?`"${t}" `:"",Kt=(t,e)=>Object.prototype.hasOwnProperty.call(t,e);function G(t,e=""){if(typeof t!="number")throw new TypeError(ct(e)+"expected number, got "+typeof t);if(!Number.isSafeInteger(t)||t<0)throw new RangeError(ct(e)+"expected integer >= 0, got "+t);return t}function ft(t,e="outputLen"){if(G(t,e),t>=2**29)throw new RangeError(ct(e)+"expected fewer than 2^29 bytes");return t}function Ie(t,e=""){if(typeof t!="boolean")throw new TypeError(ct(e)+"expected boolean, got type="+typeof t);return t}function nt(t,e,n=""){if(Te(t)&&(e===void 0||t.length===e))return t;e!==void 0&&G(e,"length");let r=Te(t),i=e!==void 0?` of length ${e}`:"",o=r?`length=${t.length}`:`type=${typeof t}`,s=ct(n)+"expected Uint8Array"+i+", got "+o;throw r?new RangeError(s):new TypeError(s)}function je(t){return Uint8Array.from(nt(t))}function Ue(t){if(typeof t!="function"||typeof t.create!="function")throw new TypeError("expected hash wrapped by utils.createHasher");if(Object.prototype.hasOwnProperty.call(t,"tupleMode")&&t.tupleMode)throw new TypeError("expected a byte-stream hash");if(G(t.outputLen),G(t.blockLen),t.outputLen<1||t.blockLen<1)throw new Error("hash blockLen / outputLen must be >= 1")}var Sn=(t,e)=>{if(t===null||typeof t!="object"||Array.isArray(t)||Object.prototype.toString.call(t)!=="[object Object]")throw new TypeError(ct(e==="object"?"":e)+"expected object, got type="+typeof t)},Oe=(t,e)=>{if(Sn(t,e),ArrayBuffer.isView(t))throw new TypeError(`"${e}" expected object, got ArrayBuffer view`);if(Kt(t,"__proto__"))throw new TypeError(`"${e}.__proto__" is not allowed`)};function at(t,e=!0){if(e!==!0&&e!==!1)throw new TypeError('"checkFinished" expected boolean, got type='+typeof e);if(t.destroyed)throw new Error("hash was destroyed");if(e&&t.finished)throw new Error("digest() was already called")}function At(t,e){nt(t,void 0,"output");let n=e.outputLen;if(!(t.length>=n))throw new RangeError('"output" expected length >= '+n)}function He(t){return new Int32Array(t.buffer,t.byteOffset,Math.floor(t.byteLength/4))}function K(...t){for(let e=0;e<t.length;e++)t[e].fill(0)}function pt(t){return new DataView(t.buffer,t.byteOffset,t.byteLength)}var Cn=new Uint8Array(new Uint32Array([287454020]).buffer)[0]===68;function Rn(t){return t<<24&4278190080|t<<8&16711680|t>>>8&65280|t>>>24&255}function Bn(t){for(let e=0;e<t.length;e++)t[e]=Rn(t[e]);return t}var Le=Cn?t=>t:Bn;function $n(t){let e=globalThis;if(typeof e.scheduler?.yield=="function"){let n=e.scheduler.yield();return t&&n.catch(t),n}return new Promise(n=>e.setTimeout(n,0))}async function Xt(t,e,n,r){if(G(t,"iters"),G(e,"tick"),typeof n!="function")throw new TypeError("callback must be a function");let i=Date.now();for(let o=0;o<t;o++){n(o);let s=Date.now()-i;s>=0&&s<e||(await $n(r),i=Date.now())}}function Pn(t){if(typeof t!="string")throw new TypeError("string expected");let e=new TextEncoder().encode(t);try{return new Uint8Array(e)}finally{K(e)}}function qt(t,e=""){return typeof t=="string"?Pn(t):nt(t,void 0,e)}function Me(t,e,n="opts",r=[]){Oe(t,"defaults"),e!==void 0&&Oe(e,n);let i=Object.assign(Object.create(null),t,e);if(e===void 0)return i;let o=Object.getPrototypeOf(e);if((o===Object.prototype||o===null)&&Object.getOwnPropertyNames(e).length===Object.keys(e).length)return i;for(let s of r.concat(Object.keys(t)))if(Kt(e,s))Object.prototype.propertyIsEnumerable.call(e,s)||(i[s]=e[s]);else if(s in e){for(let a=o;a!==null;a=Object.getPrototypeOf(a))if(Kt(a,s)){if(a===Object.prototype)break;throw new TypeError(`"${s}" option must be an own property`)}}return i}function Se(t,e){try{return ft(t.outputLen),t.update(e).digest()}catch(n){throw t.destroy(),n}}function Ce(t){let e;try{return e=new Uint8Array(ft(t.outputLen)),t.digestInto(e),e}catch(n){throw e&&K(e),t.destroy(),n}}function Re(t,e,n,r=!1){let i=Uint8Array.prototype,o=Object.getPrototypeOf,s=ArrayBuffer.isView,a=Object.prototype.hasOwnProperty,l=Object.getOwnPropertyDescriptor(o(i),Symbol.toStringTag).get;return Object.freeze(Object.assign((u,f)=>r&&f!==void 0||!s(u)||o(u)!==i||l.call(u)!=="Uint8Array"||a.call(u,"length")||a.call(u,"buffer")||a.call(u,"byteOffset")||a.call(u,"byteLength")||u.length>e?t(u,f):n(u,u.length),t))}function Dn(t,e,n){let r=e(void 0);return t.outputLen=r.outputLen,t.blockLen=r.blockLen,t.canXOF=r.canXOF,t.create=i=>e(i),n&&Object.assign(t,n),Object.freeze(t)}function Tt(t,e){return Dn((r,i)=>{let o=t(i);try{return o.update(r).digest()}catch(s){throw o.destroy(),s}},t,e)}var Be=t=>({oid:Uint8Array.from([6,9,96,134,72,1,101,3,4,2,t])});var Ot=class{blockLen;outputLen;canXOF=!1;padOffset;isLE;buffer;view;finished=!1;length=0;pos=0;destroyed=!1;constructor(e,n,r,i){G(e,"blockLen"),G(n,"outputLen"),G(r,"padOffset"),Ie(i,"isLE"),this.blockLen=e,this.outputLen=n,this.padOffset=r,this.isLE=i,this.buffer=new Uint8Array(e),this.view=pt(this.buffer)}update(e){at(this),nt(e);let{view:n,buffer:r,blockLen:i}=this,o=e.length,s=!1;for(let a=0;a<o;){let l=Math.min(i-this.pos,o-a);if(l===i){if(o-a<2*i&&e.byteLength-a>=i){r.set(o===i?e:e.subarray(a,a+i)),this.process(n,0),r.fill(0),a+=i,s=!0;continue}let h=pt(e);for(;i<=o-a;a+=i)this.process(h,a);s=!0;continue}r.set(a===0&&l===o?e:e.subarray(a,a+l),this.pos),this.pos+=l,a+=l,this.pos===i&&(this.process(n,0),this.pos=0,s=!0)}return this.length+=e.length,s&&this.roundClean(),this}digestInto(e){at(this),At(e,this),this.finished=!0;let{buffer:n,view:r,blockLen:i,isLE:o}=this,{pos:s}=this;n[s++]=128,n.fill(0,s),this.padOffset>i-s&&(this.process(r,0),n.fill(0)),qe(r,i-8,this.length*8,o),this.process(r,0),this.roundClean();let a=this.outputLen,l=a/4,h=this.get();if(a%4||l>h.length)throw new Error("invalid outputLen");for(let u=0,f=0;u<l;u++,f+=4){let d=h[u];o?(e[f]=d,e[f+1]=d>>>8,e[f+2]=d>>>16,e[f+3]=d>>>24):(e[f]=d>>>24,e[f+1]=d>>>16,e[f+2]=d>>>8,e[f+3]=d)}}digest(){let{buffer:e,outputLen:n}=this;this.digestInto(e);let r=e.slice(0,n);return this.destroy(),r}_cloneIntoMeta(e){let{buffer:n,length:r,finished:i,destroyed:o,pos:s}=this;return e.destroyed=o,e.finished=i,e.length=r,e.pos=s,s&&e.buffer.set(n),e}clone(){return this._cloneInto()}};function Qt(t,e,n){let r=0;for(let i=2,o=0;o<t.length;i++){let s=2;for(;i%s;)s++;if(s===i){let a=e(i)%1*4294967296|0;t[o++]=a,r=(r<<5)-r+a|0}}if(r!==n)throw new Error("invalid SHA2 constants");return t}var Jt=Qt(new Uint32Array(8),Math.sqrt,-1516613119);var $e=Qt(new Int32Array(64),Math.cbrt,-366505483),It=new Int32Array(new ArrayBuffer(64)),Wt=!1;function Nn(t,e,n){t[e]=n>>>24,t[e+1]=n>>>16,t[e+2]=n>>>8,t[e+3]=n}var Fn=new Int32Array(8);function Pe(t,e){let n=t[0],r=t[1],i=t[2],o=t[3],s=t[4],a=t[5],l=t[6],h=t[7],u=0,f=0;for(let d=0;d<64;d+=2){let p=d&15,x=e[p];if(d>=16){let m=e[p+1&15],_=e[p+14&15];x=(x+((m>>>7|m<<25)^(m>>>18|m<<14)^m>>>3)|0)+(e[p+9&15]+((_>>>17|_<<15)^(_>>>19|_<<13)^_>>>10)|0)|0,e[p]=x}u=((h+$e[d]|0)+x|0)+(l^s&(a^l))|0,u=u+((s>>>6|s<<26)^(s>>>11|s<<21)^(s>>>25|s<<7))|0,f=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&r^i&(n^r))|0,h=l,l=a,a=s,s=o+u|0,o=i,i=r,r=n,n=u+f|0;let w=d+1&15,b=e[w];if(d>=16){let m=e[w+1&15],_=e[w+14&15];b=(b+((m>>>7|m<<25)^(m>>>18|m<<14)^m>>>3)|0)+(e[w+9&15]+((_>>>17|_<<15)^(_>>>19|_<<13)^_>>>10)|0)|0,e[w]=b}u=((h+$e[d+1]|0)+b|0)+(l^s&(a^l))|0,u=u+((s>>>6|s<<26)^(s>>>11|s<<21)^(s>>>25|s<<7))|0,f=((n>>>2|n<<30)^(n>>>13|n<<19)^(n>>>22|n<<10))+(n&r^i&(n^r))|0,h=l,l=a,a=s,s=o+u|0,o=i,i=r,r=n,n=u+f|0}t[0]=n+t[0]|0,t[1]=r+t[1]|0,t[2]=i+t[2]|0,t[3]=o+t[3]|0,t[4]=s+t[4]|0,t[5]=a+t[5]|0,t[6]=l+t[6]|0,t[7]=h+t[7]|0}function Vn(t,e,n,r,i,o){o.set(n);for(let a=0;;a+=64){let l=Math.min(64,Math.max(0,e-a)),h=0;for(;h+4<=l;h+=4){let p=a+h;i[h>>>2]=t[p]<<24|t[p+1]<<16|t[p+2]<<8|t[p+3]}for(let p=h>>>2;p<16;p++)i[p]=0;let u=0,f=24;for(;h<l;h++,f-=8)u|=t[a+h]<<f;e>=a&&l<64&&(i[h>>>2]=u|128<<f);let d=e-a<56;if(d&&(i[15]=e*8),Pe(o,i),d)break}let s=new Uint8Array(r);for(let a=0;a<r;a+=4)Nn(s,a,o[a>>>2]);return s}function Yn(t,e,n,r){let i=!Wt,o=i?It:new Int32Array(16),s=i?Fn:new Int32Array(8);i&&(Wt=!0);try{return Vn(t,e,n,r,o,s)}finally{for(let a=0;a<16;a++)o[a]=0;for(let a=0;a<8;a++)s[a]=0;i&&(Wt=!1)}}function Gn(t,e){let n=t.outputLen;return Re(t,119,(r,i)=>Yn(r,i,e,n))}var te=class extends Ot{S;constructor(e,n){super(64,e,8,!1);let r=new Int32Array(8);r.set(n),this.S=r}get(){return this.S}_cloneInto(e){return(e||=new this.constructor).S.set(this.S),this._cloneIntoMeta(e)}process(e,n){for(let r=0;r<16;r++,n+=4)It[r]=e.getInt32(n,!1);Pe(this.S,It)}roundClean(){for(let e=0;e<16;e++)It[e]=0}destroy(){this.destroyed=!0,this.buffer.fill(0);for(let e=0;e<8;e++)this.S[e]=0}},yt=class extends te{constructor(){super(32,Jt)}};var De=Gn(Tt(()=>new yt,Be(1)),Jt);B();B();var jt=class{oHash;iHash;blockLen;outputLen;canXOF=!1;finished=!1;destroyed=!1;constructor(e,n){if(Ue(e),nt(n,void 0,"key"),this.iHash=e.create(),typeof this.iHash.update!="function")throw new Error("expected Hash instance");this.blockLen=this.iHash.blockLen,this.outputLen=this.iHash.outputLen;let r=this.blockLen,i=new Uint8Array(r),o,s;try{if(n.length>r){let a=e.create();try{o=new Uint8Array(ft(a.outputLen)),a.update(n).digestInto(o)}finally{a.destroy()}}i.set(o??n);for(let a=0;a<i.length;a++)i[a]^=54;this.iHash.update(i),this.oHash=s=e.create();for(let a=0;a<i.length;a++)i[a]^=106;s.update(i)}catch(a){throw this.iHash.destroy(),s?.destroy(),a}finally{K(i),o&&K(o)}}update(e){return at(this),this.iHash.update(e),this}digestInto(e){at(this),At(e,this),this.finished=!0;let n=e.subarray(0,this.outputLen);this.iHash.digestInto(n),this.oHash.update(n),this.oHash.digestInto(n),this.destroy()}digest(){return at(this),Ce(this)}_cloneInto(e){let n=e;e||=Object.create(Object.getPrototypeOf(this),{});let{oHash:r,iHash:i,finished:o,destroyed:s,blockLen:a,outputLen:l,canXOF:h}=this;return e=e,e.finished=o,e.destroyed=s,e.blockLen=a,e.outputLen=l,e.canXOF=h,e.oHash=r._cloneInto(n?.oHash),e.iHash=i._cloneInto(n?.iHash),e}clone(){return this._cloneInto()}destroy(){this.destroyed=!0,this.oHash.destroy(),this.iHash.destroy()}},Ne=(()=>{let t=((e,n,r)=>Se(new jt(e,n),r));return t.create=(e,n)=>new jt(e,n),t})();var Fe=Le,Zn=Tt(()=>new yt);function Ve(t,e,n,r){let i=qt(t,"password");try{let o=qt(e,"salt");try{let s=r??new Uint8Array(n),{iHash:a,oHash:l,outputLen:h}=Ne.create(Zn,i),u=new Uint8Array(h),f=new Uint8Array(4),d=pt(f),p=a._cloneInto().update(o),x=l._cloneInto();a._cloneInto,l._cloneInto;for(let w=1,b=0;b<n;w++,b+=h){let m=s.subarray(b,b+h);d.setInt32(0,w,!1),p._cloneInto(x).update(f).digestInto(u),l._cloneInto(x).update(u).digestInto(u),m.set(u.subarray(0,m.length))}return a.destroy(),l.destroy(),p.destroy(),x.destroy(),K(u),s}finally{typeof e=="string"&&K(o)}}finally{typeof t=="string"&&K(i)}}var Kn=1073743872;function ee(t,e,n,r,i){let o=r,s=r+16*i,a=e+(2*i-1)*16,l=t[a],h=t[a+1],u=t[a+2],f=t[a+3],d=t[a+4],p=t[a+5],x=t[a+6],w=t[a+7],b=t[a+8],m=t[a+9],_=t[a+10],A=t[a+11],E=t[a+12],O=t[a+13],z=t[a+14],q=t[a+15];for(let v=0;v<2*i;v++){l^=t[e],h^=t[e+1],u^=t[e+2],f^=t[e+3],d^=t[e+4],p^=t[e+5],x^=t[e+6],w^=t[e+7],b^=t[e+8],m^=t[e+9],_^=t[e+10],A^=t[e+11],E^=t[e+12],O^=t[e+13],z^=t[e+14],q^=t[e+15],e+=16;let M=l,y=h,T=u,H=f,S=d,j=p,$=x,C=w,U=b,P=m,R=_,Q=A,F=E,Y=O,D=z,N=q;for(let J=0;J<4;J++){{let c=M+F|0;S^=c<<7|c>>>25}{let c=S+M|0;U^=c<<9|c>>>23}{let c=U+S|0;F^=c<<13|c>>>19}{let c=F+U|0;M^=c<<18|c>>>14}{let c=j+y|0;P^=c<<7|c>>>25}{let c=P+j|0;Y^=c<<9|c>>>23}{let c=Y+P|0;y^=c<<13|c>>>19}{let c=y+Y|0;j^=c<<18|c>>>14}{let c=R+$|0;D^=c<<7|c>>>25}{let c=D+R|0;T^=c<<9|c>>>23}{let c=T+D|0;$^=c<<13|c>>>19}{let c=$+T|0;R^=c<<18|c>>>14}{let c=N+Q|0;H^=c<<7|c>>>25}{let c=H+N|0;C^=c<<9|c>>>23}{let c=C+H|0;Q^=c<<13|c>>>19}{let c=Q+C|0;N^=c<<18|c>>>14}{let c=M+H|0;y^=c<<7|c>>>25}{let c=y+M|0;T^=c<<9|c>>>23}{let c=T+y|0;H^=c<<13|c>>>19}{let c=H+T|0;M^=c<<18|c>>>14}{let c=j+S|0;$^=c<<7|c>>>25}{let c=$+j|0;C^=c<<9|c>>>23}{let c=C+$|0;S^=c<<13|c>>>19}{let c=S+C|0;j^=c<<18|c>>>14}{let c=R+P|0;Q^=c<<7|c>>>25}{let c=Q+R|0;U^=c<<9|c>>>23}{let c=U+Q|0;P^=c<<13|c>>>19}{let c=P+U|0;R^=c<<18|c>>>14}{let c=N+D|0;F^=c<<7|c>>>25}{let c=F+N|0;Y^=c<<9|c>>>23}{let c=Y+F|0;D^=c<<13|c>>>19}{let c=D+Y|0;N^=c<<18|c>>>14}}let k=v&1?s:o;l=l+M|0,n[k]=l,h=h+y|0,n[k+1]=h,u=u+T|0,n[k+2]=u,f=f+H|0,n[k+3]=f,d=d+S|0,n[k+4]=d,p=p+j|0,n[k+5]=p,x=x+$|0,n[k+6]=x,w=w+C|0,n[k+7]=w,b=b+U|0,n[k+8]=b,m=m+P|0,n[k+9]=m,_=_+R|0,n[k+10]=_,A=A+Q|0,n[k+11]=A,E=E+F|0,n[k+12]=E,O=O+Y|0,n[k+13]=O,z=z+D|0,n[k+14]=z,q=q+N|0,n[k+15]=q,v&1?s+=16:o+=16}}function Xn(t,e,n){let r=Me({dkLen:32,asyncTick:10,maxmem:Kn},n,"opts",["N","r","p","onProgress"]),{N:i,r:o,p:s,dkLen:a,asyncTick:l,maxmem:h,onProgress:u}=r;if(G(i,"N"),G(o,"r"),G(s,"p"),G(a,"dkLen"),G(l,"asyncTick"),G(h,"maxmem"),u!==void 0&&typeof u!="function")throw new TypeError('"onProgress" must be a function');if(o<1)throw new Error('"r" expected integer >= 1');let f=128*o,d=f/4,p=Math.pow(2,32);if(i<=1||(i&i-1)!==0||i>p)throw new Error('"N" expected a power of 2, and 2^1 <= N <= 2^32');if(s<1||s>(p-1)*32/f)throw new Error('"p" expected integer 1..((2^32 - 1) * 32) / (128 * r)');if(a<1||a>(p-1)*32)throw new RangeError('"dkLen" expected integer 1..(2^32 - 1) * 32');ft(a,"dkLen");let x=f*(i+s+1);if(x>h)throw new RangeError('"maxmem" limit was hit: memUsed(128*r*(N+p+1))='+x+", maxmem="+h);if(a>h)throw new RangeError('"maxmem" limit was hit: dkLen='+a+", maxmem="+h);let w=qt(t,"password");typeof e!="string"&&nt(e,void 0,"salt");let b=typeof t=="string"?w:je(w),m,_,A;try{let z=new Uint8Array(f*s);m=z,Ve(b,e,z.length,z),_=new Int32Array(d*i),A=new Int32Array(d)}catch(z){throw K(b),m&&K(m),z}let E=He(m),O;if(u){let z=2*i*s,q=Math.max(Math.floor(z/1e4),1),v=0;O=()=>{if(v++,u&&(!(v%q)||v===z))try{u(v/z)}catch(M){throw K(m,_,A,b),M}}}return{N:i,r:o,p:s,dkLen:a,blockSize32:d,V:_,B32:E,B:m,tmp:A,pwd:b,blockMixCb:O,asyncTick:l}}function Qn(t,e,n,r,i){try{return Ve(t,n,e)}finally{K(n,r,i,t)}}async function Ye(t,e,n){let{N:r,r:i,p:o,dkLen:s,blockSize32:a,V:l,B32:h,B:u,tmp:f,pwd:d,blockMixCb:p,asyncTick:x}=Xn(t,e,n),w=()=>K(u,l,f,d);Fe(h);let b=r-1;for(let m=0;m<o;m++){let _=a*m;for(let v=0;v<a;v++)l[v]=h[_+v];let A=0;await Xt(r-1,x,()=>{ee(l,A,l,A+=a,i),p&&p()},w),ee(l,(r-1)*a,h,_,i),p&&p();let E=h,O=_,z=f,q=0;await Xt(r,x,()=>{let M=((E[O+a-16]&b)>>>0)*a;for(let H=0;H<a;H+=8){let S=O+H,j=M+H;E[S]^=l[j],E[S+1]^=l[j+1],E[S+2]^=l[j+2],E[S+3]^=l[j+3],E[S+4]^=l[j+4],E[S+5]^=l[j+5],E[S+6]^=l[j+6],E[S+7]^=l[j+7]}ee(E,O,z,q,i);let y=E;E=z,z=y;let T=O;O=q,q=T,p&&p()},w)}return Fe(h),Qn(d,s,u,l,f)}B();var Ge={},Jn=(function(t,e,n,r){var i=new Worker(Ge[e]||(Ge[e]=URL.createObjectURL(new Blob([t+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return i.onmessage=function(o){var s=o.data,a=s.$e$;if(a){var l=new Error(a[0]);l.code=a[1],l.stack=a[2],r(l,null)}else r(null,s)},i.postMessage(n),i}),V=Uint8Array,X=Uint16Array,Ct=Int32Array,xt=new V([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),bt=new V([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Mt=new V([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Je=function(t,e){for(var n=new X(31),r=0;r<31;++r)n[r]=e+=1<<t[r-1];for(var i=new Ct(n[30]),r=1;r<30;++r)for(var o=n[r];o<n[r+1];++o)i[o]=o-n[r]<<5|r;return{b:n,r:i}},We=Je(xt,2),oe=We.b,re=We.r;oe[28]=258,re[258]=28;var tn=Je(bt,0),en=tn.b,Ze=tn.r,St=new X(32768);for(I=0;I<32768;++I)rt=(I&43690)>>1|(I&21845)<<1,rt=(rt&52428)>>2|(rt&13107)<<2,rt=(rt&61680)>>4|(rt&3855)<<4,St[I]=((rt&65280)>>8|(rt&255)<<8)>>1;var rt,I,et=(function(t,e,n){for(var r=t.length,i=0,o=new X(e);i<r;++i)t[i]&&++o[t[i]-1];var s=new X(e);for(i=1;i<e;++i)s[i]=s[i-1]+o[i-1]<<1;var a;if(n){a=new X(1<<e);var l=15-e;for(i=0;i<r;++i)if(t[i])for(var h=i<<4|t[i],u=e-t[i],f=s[t[i]-1]++<<u,d=f|(1<<u)-1;f<=d;++f)a[St[f]>>l]=h}else for(a=new X(r),i=0;i<r;++i)t[i]&&(a[i]=St[s[t[i]-1]++]>>15-t[i]);return a}),ot=new V(288);for(I=0;I<144;++I)ot[I]=8;var I;for(I=144;I<256;++I)ot[I]=9;var I;for(I=256;I<280;++I)ot[I]=7;var I;for(I=280;I<288;++I)ot[I]=8;var I,gt=new V(32);for(I=0;I<32;++I)gt[I]=5;var I,Wn=et(ot,9,0),nn=et(ot,9,1),tr=et(gt,5,0),rn=et(gt,5,1),Ht=function(t){for(var e=t[0],n=1;n<t.length;++n)t[n]>e&&(e=t[n]);return e},tt=function(t,e,n){var r=e/8|0;return(t[r]|t[r+1]<<8)>>(e&7)&n},Lt=function(t,e){var n=e/8|0;return(t[n]|t[n+1]<<8|t[n+2]<<16)>>(e&7)},Rt=function(t){return(t+7)/8|0},ae=function(t,e,n){return(e==null||e<0)&&(e=0),(n==null||n>t.length)&&(n=t.length),new V(t.subarray(e,n))};var on=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],W=function(t,e,n){var r=new Error(e||on[t]);if(r.code=t,Error.captureStackTrace&&Error.captureStackTrace(r,W),!n)throw r;return r},se=function(t,e,n,r){var i=t.length,o=r?r.length:0,s=i*8,a=!n,l=e.i,h=a||l!=2,u=e.f||0,f=e.p||0,d=e.b||0,p=e.l,x=e.d,w=e.m,b=e.n;if(!i||u&&!p)return a?new V(0):n.subarray(0,e.b||0);a&&(n=new V(i*3));var m=function(ht){var dt=n.length;if(ht>dt){var zt=new V(Math.max(dt*2,ht));zt.set(n),n=zt}};do{if(!p){u=tt(t,f,1);var _=tt(t,f+1,3);if(f+=3,_)if(_==1)p=nn,x=rn,w=9,b=5;else if(_==2){var z=tt(t,f,31)+257,q=tt(t,f+10,15)+4,v=z+tt(t,f+5,31)+1;f+=14;for(var M=new V(v),y=new V(19),T=0;T<q;++T)y[Mt[T]]=tt(t,f+T*3,7);f+=q*3;for(var H=Ht(y),S=(1<<H)-1,j=et(y,H,1),T=0;T<v;){var $=j[tt(t,f,S)];f+=$&15;var A=$>>4;if(A<16)M[T++]=A;else{var C=0,U=0;for(A==16?(U=3+tt(t,f,3),f+=2,C=M[T-1]):A==17?(U=3+tt(t,f,7),f+=3):A==18&&(U=11+tt(t,f,127),f+=7);U--;)M[T++]=C}}var P=M.subarray(0,z),R=M.subarray(z);w=Ht(P),b=Ht(R),p=et(P,w,1),x=et(R,b,1)}else W(1);else{var A=Rt(f)+4,E=t[A-4]|t[A-3]<<8,O=A+E;if(O>i){l&&W(0);break}h&&m(d+E),n.set(t.subarray(A,Math.min(O,A+n.length-d)),d),e.b=d+=E,e.p=f=O*8,e.f=u;continue}if(f>s){l&&W(0);break}}h&&m(d+131072);for(var Q=(1<<w)-1,F=(1<<b)-1,Y=f;;Y=f){var C=p[Lt(t,f)&Q],D=C>>4;if(f+=C&15,f>s){l&&W(0);break}if(C||W(2),D<256)n[d++]=D;else if(D==256){Y=f,p=null;break}else{var N=D-254;if(D>264){var T=D-257,k=xt[T];N=tt(t,f,(1<<k)-1)+oe[T],f+=k}var J=x[Lt(t,f)&F],c=J>>4;J||W(3),f+=J&15;var R=en[c];if(c>3){var k=bt[c];R+=Lt(t,f)&(1<<k)-1,f+=k}if(f>s){l&&W(0);break}h&&m(d+131072);var st=d+N;if(d<R){var kt=o-R,_t=Math.min(R,st);for(kt+d<0&&W(3);d<_t;++d)n[d]=r[kt+d]}for(;d<st;++d)n[d]=n[d-R]}}e.l=p,e.p=Y,e.b=d,e.f=u,p&&(u=1,e.m=w,e.d=x,e.n=b)}while(!u&&(h||d<n.length));return d!=n.length&&a?ae(n,0,d):n.subarray(0,d)},it=function(t,e,n){n<<=e&7;var r=e/8|0;t[r]|=n,t[r+1]|=n>>8},vt=function(t,e,n){n<<=e&7;var r=e/8|0;t[r]|=n,t[r+1]|=n>>8,t[r+2]|=n>>16},ne=function(t,e){for(var n=[],r=0;r<t.length;++r)t[r]&&n.push({s:r,f:t[r]});var i=n.length,o=n.slice();if(i<=1){var s=i&&n[0].s,a=new V(s+1);return a[s]=1,{t:a,l:1}}n.sort(function(z,q){return z.f-q.f}),n.push({s:-1,f:25001});var l=n[0],h=n[1],u=0,f=1,d=2;for(n[0]={s:-1,f:l.f+h.f,l,r:h};f!=i-1;)l=n[n[u].f<n[d].f?u++:d++],h=n[u!=f&&n[u].f<n[d].f?u++:d++],n[f++]={s:-1,f:l.f+h.f,l,r:h};for(var p=o[0].s,r=1;r<i;++r)o[r].s>p&&(p=o[r].s);var x=new X(p+1),w=ie(n[f-1],x,0);if(w>e){var r=0,b=0,m=w-e,_=1<<m;for(o.sort(function(q,v){return x[v.s]-x[q.s]||q.f-v.f});r<i;++r){var A=o[r].s;if(x[A]>e)b+=_-(1<<w-x[A]),x[A]=e;else break}for(b>>=m;b>0;){var E=o[r].s;x[E]<e?b-=1<<e-x[E]++-1:++r}for(;r>=0&&b;--r){var O=o[r].s;x[O]==e&&(--x[O],++b)}w=e}return{t:new V(x),l:w}},ie=function(t,e,n){return t.s==-1?Math.max(ie(t.l,e,n+1),ie(t.r,e,n+1)):e[t.s]=n},Ke=function(t){for(var e=t.length;e&&!t[--e];);for(var n=new X(++e),r=0,i=t[0],o=1,s=function(l){n[r++]=l},a=1;a<=e;++a)if(t[a]==i&&a!=e)++o;else{if(!i&&o>2){for(;o>138;o-=138)s(32754);o>2&&(s(o>10?o-11<<5|28690:o-3<<5|12305),o=0)}else if(o>3){for(s(i),--o;o>6;o-=6)s(8304);o>2&&(s(o-3<<5|8208),o=0)}for(;o--;)s(i);o=1,i=t[a]}return{c:n.subarray(0,r),n:e}},mt=function(t,e){for(var n=0,r=0;r<e.length;++r)n+=t[r]*e[r];return n},an=function(t,e,n){var r=n.length,i=Rt(e+2);t[i]=r,t[i+1]=r>>8,t[i+2]=t[i]^255,t[i+3]=t[i+1]^255;for(var o=0;o<r;++o)t[i+o+4]=n[o];return(i+4+r)*8},Xe=function(t,e,n,r,i,o,s,a,l,h,u){it(e,u++,n),++i[256];for(var f=ne(i,15),d=f.t,p=f.l,x=ne(o,15),w=x.t,b=x.l,m=Ke(d),_=m.c,A=m.n,E=Ke(w),O=E.c,z=E.n,q=new X(19),v=0;v<_.length;++v)++q[_[v]&31];for(var v=0;v<O.length;++v)++q[O[v]&31];for(var M=ne(q,7),y=M.t,T=M.l,H=19;H>4&&!y[Mt[H-1]];--H);var S=h+5<<3,j=mt(i,ot)+mt(o,gt)+s,$=mt(i,d)+mt(o,w)+s+14+3*H+mt(q,y)+2*q[16]+3*q[17]+7*q[18];if(l>=0&&S<=j&&S<=$)return an(e,u,t.subarray(l,l+h));var C,U,P,R;if(it(e,u,1+($<j)),u+=2,$<j){C=et(d,p,0),U=d,P=et(w,b,0),R=w;var Q=et(y,T,0);it(e,u,A-257),it(e,u+5,z-1),it(e,u+10,H-4),u+=14;for(var v=0;v<H;++v)it(e,u+3*v,y[Mt[v]]);u+=3*H;for(var F=[_,O],Y=0;Y<2;++Y)for(var D=F[Y],v=0;v<D.length;++v){var N=D[v]&31;it(e,u,Q[N]),u+=y[N],N>15&&(it(e,u,D[v]>>5&127),u+=D[v]>>12)}}else C=Wn,U=ot,P=tr,R=gt;for(var v=0;v<a;++v){var k=r[v];if(k>255){var N=k>>18&31;vt(e,u,C[N+257]),u+=U[N+257],N>7&&(it(e,u,k>>23&31),u+=xt[N]);var J=k&31;vt(e,u,P[J]),u+=R[J],J>3&&(vt(e,u,k>>5&8191),u+=bt[J])}else vt(e,u,C[k]),u+=U[k]}return vt(e,u,C[256]),u+U[256]},er=new Ct([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),nr=new V(0),rr=function(t,e,n,r,i,o){var s=o.z==null?t.length:o.z,a=new V(r+s+5*(1+Math.ceil(s/7e3))+i),l=a.subarray(r,a.length-i),h=o.l,u=(o.r||0)&7,f=o.w||0;if(e){u&&(l[0]=o.r>>3);for(var d=er[e-1],p=d>>13,x=d&8191,w=(1<<n)-1,b=o.p||new X(32768),m=o.h||new X(w+1),_=Math.ceil(n/3),A=2*_,E=function(Pt){return(t[Pt]^t[Pt+1]<<_^t[Pt+2]<<A)&w},O=new Ct(25e3),z=new X(288),q=new X(32),v=0,M=0,y=o.i||0,T=0,H=f;y+2<s;++y){var S=E(y),j=y&32767,$=m[S];if(b[j]=$,m[S]=j,f<=y){var C=s-y;if((v>7e3||T>24576)&&(C>423||!h)){u=Xe(t,l,0,O,z,q,M,T,H,y-H,u),T=v=M=0,H=y;for(var U=0;U<286;++U)z[U]=0;for(var U=0;U<30;++U)q[U]=0}var P=2,R=0,Q=x,F=j-$&32767;if(C>2&&S==E(y-F))for(var Y=Math.min(p,C)-1,D=Math.min(32767,y),N=Math.min(258,C);F<=D&&--Q&&j!=$;){if(t[y+P]==t[y+P-F]){for(var k=0;k<N&&t[y+k]==t[y+k-F];++k);if(k>P){if(P=k,R=F,k>Y)break;for(var J=Math.min(F,k-2),c=0,U=0;U<J;++U){var st=y-F+U&32767,kt=b[st],_t=st-kt&32767;_t>c&&(c=_t,$=st)}}}j=$,$=b[j],F+=j-$&32767}if(R){O[T++]=268435456|re[P]<<18|Ze[R];var ht=re[P]&31,dt=Ze[R]&31;M+=xt[ht]+bt[dt],++z[257+ht],++q[dt],f=y+P,++v}else O[T++]=t[y],++z[t[y]]}}for(y=Math.max(y,f);y<s;++y)O[T++]=t[y],++z[t[y]];u=Xe(t,l,h,O,z,q,M,T,H,y-H,u),h||(o.r=u&7|l[u/8|0]<<3,u-=7,o.h=m,o.p=b,o.i=y)}else{for(var zt=Math.max(s,f+h),y=f;y<zt;y+=65535){var $t=y+65535;$t>=s&&(l[u/8|0]=h,$t=s),u=an(l,u+1,t.subarray(y,$t))}o.i=s}return ae(a,0,r+Rt(u)+i)};var sn=function(){var t=1,e=0;return{p:function(n){for(var r=t,i=e,o=n.length|0,s=0;s!=o;){for(var a=Math.min(s+2655,o);s<a;++s)i+=r+=n[s];r=(r&65535)+15*(r>>16),i=(i&65535)+15*(i>>16)}t=r,e=i},d:function(){return t%=65521,e%=65521,(t&255)<<24|(t&65280)<<8|(e&255)<<8|e>>8}}},ln=function(t,e,n,r,i){if(!i&&(i={l:1},e.dictionary)){var o=e.dictionary.subarray(-32768),s=new V(o.length+t.length);s.set(o),s.set(t,o.length),t=s,i.w=o.length}return rr(t,e.level==null?6:e.level,e.mem==null?i.l?Math.ceil(Math.max(8,Math.min(13,Math.log(t.length)))*1.5):20:12+e.mem,n,r,i)},ir=function(t,e){var n={};for(var r in t)n[r]=t[r];for(var r in e)n[r]=e[r];return n},or=function(t,e,n){for(var r=t(),i=t.toString(),o=i.slice(i.indexOf("[")+1,i.lastIndexOf("]")).replace(/\s+/g,"").split(","),s=0;s<r.length;++s){var a=r[s],l=o[s];if(typeof a=="function"){e+=";"+l+"=";var h=a.toString();if(a.prototype)if(h.indexOf("[native code]")!=-1){var u=h.indexOf(" ",8)+1;e+=h.slice(u,h.indexOf("(",u))}else{e+=h;for(var f in a.prototype)e+=";"+l+".prototype."+f+"="+a.prototype[f].toString()}else e+=h}else n[l]=a}return e},Ut=[],ar=function(t,e,n,r,i){if(!Ut[r]){for(var o="",s={},a=0;a<t.length;++a)o=or(t[a],o,s);Ut[r]={c:o,e:s}}var l=ir({},Ut[r].e);return Jn(Ut[r].c+";$x$="+n.toString()+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];"+e+"}",r,l,i)},sr=function(){return[V,X,Ct,xt,bt,Mt,oe,en,nn,rn,St,on,et,Ht,tt,Lt,Rt,ae,W,se,fr,un,cn]};var lr=function(){return[hn]},un=function(t){return postMessage(t,[t.buffer])},cn=function(t){return t&&{out:t.size&&new V(t.size),dictionary:t.dictionary}},ur=function(t,e,n,r,i,o){var s=ar(n,"onmessage=$x$",r,i,function(a,l){s.terminate(),o(a,l)});return s.postMessage([t,e],e.consume?[t.buffer]:[]),function(){s.terminate()}};var fn=function(t,e,n){for(;n;++e)t[e]=n,n>>>=8};var cr=function(t,e){var n=e.level,r=n==0?0:n<6?1:n==9?3:2;if(t[0]=120,t[1]=r<<6|(e.dictionary&&32),t[1]|=31-(t[0]<<8|t[1])%31,e.dictionary){var i=sn();i.p(e.dictionary),fn(t,2,i.d())}},hn=function(t,e){return((t[0]&15)!=8||t[0]>>4>7||(t[0]<<8|t[1])%31)&&W(6,"invalid zlib data"),(t[1]>>5&1)==+!e&&W(6,"invalid zlib data: "+(t[1]&32?"need":"unexpected")+" dictionary"),(t[1]>>3&4)+2};function dn(t,e){return ln(t,e||{},0,0)}function fr(t,e){return se(t,{i:2},e&&e.out,e&&e.dictionary)}function Yr(t,e){e||(e={});var n=sn();n.p(t);var r=ln(t,e,e.dictionary?6:2,4);return cr(r,e),fn(r,r.length-4,n.d()),r}function Gr(t,e,n){return n||(n=e,e={}),typeof n!="function"&&W(7),ur(t,e,[sr,lr,function(){return[Qe]}],function(r){return un(Qe(r.data[0],cn(r.data[1])))},5,n)}function Qe(t,e){return se(t.subarray(hn(t,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}var hr=typeof TextDecoder<"u"&&new TextDecoder,dr=0;try{hr.decode(nr,{stream:!0}),dr=1}catch{}B();var le={"001.sql":`-- OTM tuzilmasi. hemis_id: keyin HEMIS bilan ulash uchun, hozircha bo'sh.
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
`,"012.sql":`-- Umumiy (ikki tomonlama, o'quv yili uchun) shartnoma va unga har amaliyot uchun talabalar ro'yxati bilan ilova. Imzo, QR va himoya oddiy shartnomaniki bilan bitta.
alter table shartnoma alter column biriktiruv_id drop not null;
alter table shartnoma drop constraint shartnoma_tur_check;
alter table shartnoma add constraint shartnoma_tur_check check (tur in ('amaliyot', 'dual', 'umumiy', 'ilova'));
alter table shartnoma add column tashkilot_id uuid references tashkilot on delete restrict;
alter table shartnoma add column kafedra_id uuid references kafedra on delete restrict;
alter table shartnoma add column otm_id uuid references otm on delete restrict;
alter table shartnoma add column rahbar_id uuid references foydalanuvchi on delete restrict;
-- O'quv yilining boshlanish yili: 2026/2027 → 2026.
alter table shartnoma add column yil int;
alter table shartnoma add column ota_id uuid references shartnoma on delete restrict;
alter table shartnoma add column davr_id uuid references davr on delete restrict;
alter table shartnoma add constraint shartnoma_tuzilishi check (case
  when tur in ('amaliyot', 'dual') then biriktiruv_id is not null and tashkilot_id is null and ota_id is null
  else biriktiruv_id is null and tashkilot_id is not null and kafedra_id is not null and otm_id is not null and rahbar_id is not null and yil is not null and (tur = 'ilova') = (ota_id is not null) and (tur = 'ilova') = (davr_id is not null) end);
create unique index on shartnoma (tashkilot_id, otm_id, yil) where tur = 'umumiy' and bekor_vaqti is null;
create index on shartnoma (ota_id);
create table ilova_talaba (
  shartnoma_id uuid not null references shartnoma on delete restrict,
  biriktiruv_id uuid not null references biriktiruv on delete restrict,
  primary key (shartnoma_id, biriktiruv_id)
);
create index on ilova_talaba (biriktiruv_id);
create or replace function shartnoma_himoya() returns trigger language plpgsql as $$
begin
  if tg_op = 'UPDATE' and tg_table_name = 'shartnoma' then
    if old.bekor_vaqti is null and to_jsonb(new) - 'bekor_vaqti' - 'bekor_sababi' = to_jsonb(old) - 'bekor_vaqti' - 'bekor_sababi' then return new; end if;
  end if;
  raise exception 'Shartnoma o''zgarmaydi' using errcode = 'AM002';
end $$;
create trigger ilova_talaba_himoya before update or delete on ilova_talaba for each row execute function shartnoma_himoya();
`};var wt={ol:t=>{try{return localStorage.getItem("sinov."+t)}catch{return wt.vaqtincha[t]??null}},qoy:(t,e)=>{wt.vaqtincha[t]=e;try{e===null?localStorage.removeItem("sinov."+t):localStorage.setItem("sinov."+t,e)}catch{}},vaqtincha:{}},yn={yol:"/"},pr=t=>t.startsWith("?")?"#"+yn.yol+t:t.startsWith("/")?"#"+t:t,yr=({href:t,prefetch:e,replace:n,scroll:r,...i})=>(0,pn.createElement)("a",{...i,href:pr(String(t))}),ue=class extends Error{constructor(e){super("yonaltir "+e),this.yol=e}},ce=class extends Error{},ni=t=>{throw new ue(t)},ri=()=>{throw new ce("topilmadi")},ii=()=>vr,vr={refresh(){}},oi=()=>yn.yol,mr={kerak:!1},ai=()=>{mr.kerak=!0},si=async()=>({get:t=>{let e=wt.ol("cookie."+t);return e?{name:t,value:e}:void 0},set:(t,e)=>wt.qoy("cookie."+t,e),delete:t=>wt.qoy("cookie."+t,null)}),li=async()=>new Headers({host:location.host}),ui=()=>({className:"shrift-matn"}),ci=()=>({variable:"shrift-sarlavha"}),fi=()=>({className:"shrift-hujjat",variable:"",style:{fontFamily:"Tinos"}}),hi=t=>Z.Buffer.from(crypto.getRandomValues(new Uint8Array(t))),di=()=>crypto.randomUUID();function pi(t,e){e===void 0&&([t,e]=[0,t]);let n=e-t,r=Math.floor(2**32/n)*n,i;do i=crypto.getRandomValues(new Uint32Array(1))[0];while(i>=r);return t+i%n}function yi(t){if(t!=="sha256")throw Error(t);let e=De.create(),n={update:r=>(e.update(typeof r=="string"?new TextEncoder().encode(r):r),n),digest:r=>{let i=Z.Buffer.from(e.digest());return r?i.toString(r):i}};return n}var vi=(t,e,n,{N:r,r:i,p:o,maxmem:s},a)=>Ye(new TextEncoder().encode(t),new Uint8Array(e),{N:r,r:i,p:o,maxmem:s,dkLen:n}).then(l=>a(null,Z.Buffer.from(l)),a),mi=(t,e)=>{let n=t.length^e.length;for(let r=0;r<t.length;r++)n|=t[r]^e[r];return n===0},gi=t=>Z.Buffer.from(dn(new Uint8Array(t))),gr=Array.from({length:256},(t,e)=>{for(let n=0;n<8;n++)e=e&1?3988292384^e>>>1:e>>>1;return e>>>0}),xi=t=>{let e=-1;for(let n of t)e=gr[(e^n)&255]^e>>>8;return~e>>>0},wi=(...t)=>t.filter(Boolean).join("/").replace(/\/+/g,"/"),ki=()=>{},_i=()=>Object.keys(le),zi=t=>le[t.split("/").pop()],Bt=t=>e=>new Promise((n,r)=>{let i=indexedDB.open("amaliyot-sinov-fayllar",1);i.onupgradeneeded=()=>i.result.createObjectStore("f"),i.onerror=()=>r(i.error),i.onsuccess=()=>{let o=i.result.transaction("f",t),s=e(o.objectStore("f"));o.oncomplete=()=>{i.result.close(),n(s.result)},o.onerror=()=>{i.result.close(),r(o.error)}}}),Ei=async()=>{},Ai=(t,e)=>Bt("readwrite")(n=>n.put(new Uint8Array(e),t)),qi=t=>Bt("readwrite")(e=>e.delete(t)),Ti=async t=>{let e=await Bt("readonly")(n=>n.get(t));if(!e)throw Error("fayl yo‘q");return e},Oi=()=>Bt("readwrite")(t=>t.clear()),Ii=yr,ji=t=>t.replace(/\/[^/]*$/,"")||"/";export{Ae as a,dn as b,fr as c,Yr as d,Gr as e,Qe as f,wt as g,yn as h,pr as i,ue as j,ce as k,ni as l,ri as m,ii as n,oi as o,mr as p,ai as q,si as r,li as s,ui as t,ci as u,fi as v,hi as w,di as x,pi as y,yi as z,vi as A,mi as B,gi as C,xi as D,wi as E,ki as F,_i as G,zi as H,Ei as I,Ai as J,qi as K,Ti as L,Oi as M,Ii as N,ji as O};
