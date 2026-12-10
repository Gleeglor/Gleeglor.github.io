var H_=Object.defineProperty;var G_=(n,e,t)=>e in n?H_(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var q=(n,e,t)=>G_(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const su="172",V_=0,lf=1,W_=2,Em=1,$_=2,bi=3,sr=0,En=1,Un=2,er=0,Cs=1,df=2,uf=3,ff=4,X_=5,Ar=100,Y_=101,q_=102,K_=103,Z_=104,j_=200,Q_=201,J_=202,eg=203,$l=204,Xl=205,tg=206,ng=207,ig=208,rg=209,sg=210,ag=211,og=212,cg=213,lg=214,Yl=0,ql=1,Kl=2,Os=3,Zl=4,jl=5,Ql=6,Jl=7,au=0,dg=1,ug=2,tr=0,fg=1,hg=2,mg=3,pg=4,_g=5,gg=6,xg=7,Mm=300,Bs=301,zs=302,ed=303,td=304,yc=306,nd=1e3,Ir=1001,id=1002,_n=1003,vg=1004,ao=1005,si=1006,Wc=1007,Pr=1008,Li=1009,Sm=1010,wm=1011,za=1012,ou=1013,Br=1014,ai=1015,Ka=1016,cu=1017,lu=1018,Hs=1020,Tm=35902,Am=1021,Cm=1022,Kn=1023,Rm=1024,Im=1025,Rs=1026,Gs=1027,du=1028,uu=1029,Pm=1030,fu=1031,hu=1033,Xo=33776,Yo=33777,qo=33778,Ko=33779,rd=35840,sd=35841,ad=35842,od=35843,cd=36196,ld=37492,dd=37496,ud=37808,fd=37809,hd=37810,md=37811,pd=37812,_d=37813,gd=37814,xd=37815,vd=37816,yd=37817,bd=37818,Ed=37819,Md=37820,Sd=37821,Zo=36492,wd=36494,Td=36495,Dm=36283,Ad=36284,Cd=36285,Rd=36286,yg=3200,bg=3201,Lm=0,Eg=1,Ki="",fn="srgb",Vs="srgb-linear",ic="linear",mt="srgb",Zr=7680,hf=519,Mg=512,Sg=513,wg=514,km=515,Tg=516,Ag=517,Cg=518,Rg=519,mf=35044,pf="300 es",Ai=2e3,rc=2001;class $r{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jo=Math.PI/180,Id=180/Math.PI;function Za(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Jt[n&255]+Jt[n>>8&255]+Jt[n>>16&255]+Jt[n>>24&255]+"-"+Jt[e&255]+Jt[e>>8&255]+"-"+Jt[e>>16&15|64]+Jt[e>>24&255]+"-"+Jt[t&63|128]+Jt[t>>8&255]+"-"+Jt[t>>16&255]+Jt[t>>24&255]+Jt[i&255]+Jt[i>>8&255]+Jt[i>>16&255]+Jt[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function Ig(n,e){return(n%e+e)%e}function $c(n,e,t){return(1-t)*n+t*e}function sa(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function vn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Xe{constructor(e=0,t=0){Xe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class He{constructor(e,t,i,r,s,a,o,c,u){He.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,u)}set(e,t,i,r,s,a,o,c,u){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=c,d[6]=i,d[7]=a,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],u=i[1],d=i[4],l=i[7],f=i[2],m=i[5],_=i[8],g=r[0],p=r[3],h=r[6],x=r[1],v=r[4],y=r[7],T=r[2],w=r[5],A=r[8];return s[0]=a*g+o*x+c*T,s[3]=a*p+o*v+c*w,s[6]=a*h+o*y+c*A,s[1]=u*g+d*x+l*T,s[4]=u*p+d*v+l*w,s[7]=u*h+d*y+l*A,s[2]=f*g+m*x+_*T,s[5]=f*p+m*v+_*w,s[8]=f*h+m*y+_*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],u=e[7],d=e[8];return t*a*d-t*o*u-i*s*d+i*o*c+r*s*u-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],u=e[7],d=e[8],l=d*a-o*u,f=o*c-d*s,m=u*s-a*c,_=t*l+i*f+r*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return e[0]=l*g,e[1]=(r*u-d*i)*g,e[2]=(o*i-r*a)*g,e[3]=f*g,e[4]=(d*t-r*c)*g,e[5]=(r*s-o*t)*g,e[6]=m*g,e[7]=(i*c-u*t)*g,e[8]=(a*t-i*s)*g,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),u=Math.sin(s);return this.set(i*c,i*u,-i*(c*a+u*o)+a+e,-r*u,r*c,-r*(-u*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Xc.makeScale(e,t)),this}rotate(e){return this.premultiply(Xc.makeRotation(-e)),this}translate(e,t){return this.premultiply(Xc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Xc=new He;function Nm(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function sc(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Pg(){const n=sc("canvas");return n.style.display="block",n}const _f={};function ps(n){n in _f||(_f[n]=!0,console.warn(n))}function Dg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Lg(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function kg(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const gf=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),xf=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ng(){const n={enabled:!0,workingColorSpace:Vs,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===mt&&(r.r=Ii(r.r),r.g=Ii(r.g),r.b=Ii(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===mt&&(r.r=Is(r.r),r.g=Is(r.g),r.b=Is(r.b))),r},fromWorkingColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},toWorkingColorSpace:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ki?ic:this.spaces[r].transfer},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Vs]:{primaries:e,whitePoint:i,transfer:ic,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:e,whitePoint:i,transfer:mt,toXYZ:gf,fromXYZ:xf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),n}const st=Ng();function Ii(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Is(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let jr;class Ug{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{jr===void 0&&(jr=sc("canvas")),jr.width=e.width,jr.height=e.height;const i=jr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=jr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=sc("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ii(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ii(t[i]/255)*255):t[i]=Ii(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Fg=0;class Um{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Fg++}),this.uuid=Za(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Yc(r[a].image)):s.push(Yc(r[a]))}else s=Yc(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Yc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ug.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Og=0;class cn extends $r{constructor(e=cn.DEFAULT_IMAGE,t=cn.DEFAULT_MAPPING,i=Ir,r=Ir,s=si,a=Pr,o=Kn,c=Li,u=cn.DEFAULT_ANISOTROPY,d=Ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Og++}),this.uuid=Za(),this.name="",this.source=new Um(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Mm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case nd:e.x=e.x-Math.floor(e.x);break;case Ir:e.x=e.x<0?0:1;break;case id:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case nd:e.y=e.y-Math.floor(e.y);break;case Ir:e.y=e.y<0?0:1;break;case id:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Mm;cn.DEFAULT_ANISOTROPY=1;class kt{constructor(e=0,t=0,i=0,r=1){kt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,u=c[0],d=c[4],l=c[8],f=c[1],m=c[5],_=c[9],g=c[2],p=c[6],h=c[10];if(Math.abs(d-f)<.01&&Math.abs(l-g)<.01&&Math.abs(_-p)<.01){if(Math.abs(d+f)<.1&&Math.abs(l+g)<.1&&Math.abs(_+p)<.1&&Math.abs(u+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const v=(u+1)/2,y=(m+1)/2,T=(h+1)/2,w=(d+f)/4,A=(l+g)/4,R=(_+p)/4;return v>y&&v>T?v<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(v),r=w/i,s=A/i):y>T?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=R/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=A/s,r=R/s),this.set(i,r,s,t),this}let x=Math.sqrt((p-_)*(p-_)+(l-g)*(l-g)+(f-d)*(f-d));return Math.abs(x)<.001&&(x=1),this.x=(p-_)/x,this.y=(l-g)/x,this.z=(f-d)/x,this.w=Math.acos((u+m+h-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bg extends $r{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new kt(0,0,e,t),this.scissorTest=!1,this.viewport=new kt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new cn(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Um(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zr extends Bg{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Fm extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class zg extends cn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=_n,this.minFilter=_n,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class hn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],u=i[r+1],d=i[r+2],l=i[r+3];const f=s[a+0],m=s[a+1],_=s[a+2],g=s[a+3];if(o===0){e[t+0]=c,e[t+1]=u,e[t+2]=d,e[t+3]=l;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=_,e[t+3]=g;return}if(l!==g||c!==f||u!==m||d!==_){let p=1-o;const h=c*f+u*m+d*_+l*g,x=h>=0?1:-1,v=1-h*h;if(v>Number.EPSILON){const T=Math.sqrt(v),w=Math.atan2(T,h*x);p=Math.sin(p*w)/T,o=Math.sin(o*w)/T}const y=o*x;if(c=c*p+f*y,u=u*p+m*y,d=d*p+_*y,l=l*p+g*y,p===1-o){const T=1/Math.sqrt(c*c+u*u+d*d+l*l);c*=T,u*=T,d*=T,l*=T}}e[t]=c,e[t+1]=u,e[t+2]=d,e[t+3]=l}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],u=i[r+2],d=i[r+3],l=s[a],f=s[a+1],m=s[a+2],_=s[a+3];return e[t]=o*_+d*l+c*m-u*f,e[t+1]=c*_+d*f+u*l-o*m,e[t+2]=u*_+d*m+o*f-c*l,e[t+3]=d*_-o*l-c*f-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,u=o(i/2),d=o(r/2),l=o(s/2),f=c(i/2),m=c(r/2),_=c(s/2);switch(a){case"XYZ":this._x=f*d*l+u*m*_,this._y=u*m*l-f*d*_,this._z=u*d*_+f*m*l,this._w=u*d*l-f*m*_;break;case"YXZ":this._x=f*d*l+u*m*_,this._y=u*m*l-f*d*_,this._z=u*d*_-f*m*l,this._w=u*d*l+f*m*_;break;case"ZXY":this._x=f*d*l-u*m*_,this._y=u*m*l+f*d*_,this._z=u*d*_+f*m*l,this._w=u*d*l-f*m*_;break;case"ZYX":this._x=f*d*l-u*m*_,this._y=u*m*l+f*d*_,this._z=u*d*_-f*m*l,this._w=u*d*l+f*m*_;break;case"YZX":this._x=f*d*l+u*m*_,this._y=u*m*l+f*d*_,this._z=u*d*_-f*m*l,this._w=u*d*l-f*m*_;break;case"XZY":this._x=f*d*l-u*m*_,this._y=u*m*l-f*d*_,this._z=u*d*_+f*m*l,this._w=u*d*l+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],u=t[2],d=t[6],l=t[10],f=i+o+l;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-c)*m,this._y=(s-u)*m,this._z=(a-r)*m}else if(i>o&&i>l){const m=2*Math.sqrt(1+i-o-l);this._w=(d-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+u)/m}else if(o>l){const m=2*Math.sqrt(1+o-i-l);this._w=(s-u)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+d)/m}else{const m=2*Math.sqrt(1+l-i-o);this._w=(a-r)/m,this._x=(s+u)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,u=t._z,d=t._w;return this._x=i*d+a*o+r*u-s*c,this._y=r*d+a*c+s*o-i*u,this._z=s*d+a*u+i*c-r*o,this._w=a*d-i*o-r*c-s*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const u=Math.sqrt(c),d=Math.atan2(u,o),l=Math.sin((1-t)*d)/u,f=Math.sin(t*d)/u;return this._w=a*l+this._w*f,this._x=i*l+this._x*f,this._y=r*l+this._y*f,this._z=s*l+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(vf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(vf.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,u=2*(a*r-o*i),d=2*(o*t-s*r),l=2*(s*i-a*t);return this.x=t+c*u+a*l-o*d,this.y=i+c*d+o*u-s*l,this.z=r+c*l+s*d-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qc.copy(this).projectOnVector(e),this.sub(qc)}reflect(e){return this.sub(qc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qc=new P,vf=new hn;class Bi{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Vn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Vn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Vn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Vn):Vn.fromBufferAttribute(s,a),Vn.applyMatrix4(e.matrixWorld),this.expandByPoint(Vn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),oo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(e.matrixWorld),this.union(oo)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Vn),Vn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(aa),co.subVectors(this.max,aa),Qr.subVectors(e.a,aa),Jr.subVectors(e.b,aa),es.subVectors(e.c,aa),zi.subVectors(Jr,Qr),Hi.subVectors(es,Jr),mr.subVectors(Qr,es);let t=[0,-zi.z,zi.y,0,-Hi.z,Hi.y,0,-mr.z,mr.y,zi.z,0,-zi.x,Hi.z,0,-Hi.x,mr.z,0,-mr.x,-zi.y,zi.x,0,-Hi.y,Hi.x,0,-mr.y,mr.x,0];return!Kc(t,Qr,Jr,es,co)||(t=[1,0,0,0,1,0,0,0,1],!Kc(t,Qr,Jr,es,co))?!1:(lo.crossVectors(zi,Hi),t=[lo.x,lo.y,lo.z],Kc(t,Qr,Jr,es,co))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Vn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Vn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const pi=[new P,new P,new P,new P,new P,new P,new P,new P],Vn=new P,oo=new Bi,Qr=new P,Jr=new P,es=new P,zi=new P,Hi=new P,mr=new P,aa=new P,co=new P,lo=new P,pr=new P;function Kc(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){pr.fromArray(n,s);const o=r.x*Math.abs(pr.x)+r.y*Math.abs(pr.y)+r.z*Math.abs(pr.z),c=e.dot(pr),u=t.dot(pr),d=i.dot(pr);if(Math.max(-Math.max(c,u,d),Math.min(c,u,d))>o)return!1}return!0}const Hg=new Bi,oa=new P,Zc=new P;class Qs{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Hg.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);const t=oa.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(oa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Zc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(Zc)),this.expandByPoint(oa.copy(e.center).sub(Zc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const _i=new P,jc=new P,uo=new P,Gi=new P,Qc=new P,fo=new P,Jc=new P;class mu{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=_i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_i.copy(this.origin).addScaledVector(this.direction,t),_i.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){jc.copy(e).add(t).multiplyScalar(.5),uo.copy(t).sub(e).normalize(),Gi.copy(this.origin).sub(jc);const s=e.distanceTo(t)*.5,a=-this.direction.dot(uo),o=Gi.dot(this.direction),c=-Gi.dot(uo),u=Gi.lengthSq(),d=Math.abs(1-a*a);let l,f,m,_;if(d>0)if(l=a*c-o,f=a*o-c,_=s*d,l>=0)if(f>=-_)if(f<=_){const g=1/d;l*=g,f*=g,m=l*(l+a*f+2*o)+f*(a*l+f+2*c)+u}else f=s,l=Math.max(0,-(a*f+o)),m=-l*l+f*(f+2*c)+u;else f=-s,l=Math.max(0,-(a*f+o)),m=-l*l+f*(f+2*c)+u;else f<=-_?(l=Math.max(0,-(-a*s+o)),f=l>0?-s:Math.min(Math.max(-s,-c),s),m=-l*l+f*(f+2*c)+u):f<=_?(l=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+u):(l=Math.max(0,-(a*s+o)),f=l>0?s:Math.min(Math.max(-s,-c),s),m=-l*l+f*(f+2*c)+u);else f=a>0?-s:s,l=Math.max(0,-(a*f+o)),m=-l*l+f*(f+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,l),r&&r.copy(jc).addScaledVector(uo,f),m}intersectSphere(e,t){_i.subVectors(e.center,this.origin);const i=_i.dot(this.direction),r=_i.dot(_i)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const u=1/this.direction.x,d=1/this.direction.y,l=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),d>=0?(s=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),l>=0?(o=(e.min.z-f.z)*l,c=(e.max.z-f.z)*l):(o=(e.max.z-f.z)*l,c=(e.min.z-f.z)*l),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,_i)!==null}intersectTriangle(e,t,i,r,s){Qc.subVectors(t,e),fo.subVectors(i,e),Jc.crossVectors(Qc,fo);let a=this.direction.dot(Jc),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Gi.subVectors(this.origin,e);const c=o*this.direction.dot(fo.crossVectors(Gi,fo));if(c<0)return null;const u=o*this.direction.dot(Qc.cross(Gi));if(u<0||c+u>a)return null;const d=-o*Gi.dot(Jc);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ot{constructor(e,t,i,r,s,a,o,c,u,d,l,f,m,_,g,p){ot.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,u,d,l,f,m,_,g,p)}set(e,t,i,r,s,a,o,c,u,d,l,f,m,_,g,p){const h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=a,h[9]=o,h[13]=c,h[2]=u,h[6]=d,h[10]=l,h[14]=f,h[3]=m,h[7]=_,h[11]=g,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/ts.setFromMatrixColumn(e,0).length(),s=1/ts.setFromMatrixColumn(e,1).length(),a=1/ts.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),u=Math.sin(r),d=Math.cos(s),l=Math.sin(s);if(e.order==="XYZ"){const f=a*d,m=a*l,_=o*d,g=o*l;t[0]=c*d,t[4]=-c*l,t[8]=u,t[1]=m+_*u,t[5]=f-g*u,t[9]=-o*c,t[2]=g-f*u,t[6]=_+m*u,t[10]=a*c}else if(e.order==="YXZ"){const f=c*d,m=c*l,_=u*d,g=u*l;t[0]=f+g*o,t[4]=_*o-m,t[8]=a*u,t[1]=a*l,t[5]=a*d,t[9]=-o,t[2]=m*o-_,t[6]=g+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*d,m=c*l,_=u*d,g=u*l;t[0]=f-g*o,t[4]=-a*l,t[8]=_+m*o,t[1]=m+_*o,t[5]=a*d,t[9]=g-f*o,t[2]=-a*u,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*d,m=a*l,_=o*d,g=o*l;t[0]=c*d,t[4]=_*u-m,t[8]=f*u+g,t[1]=c*l,t[5]=g*u+f,t[9]=m*u-_,t[2]=-u,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,m=a*u,_=o*c,g=o*u;t[0]=c*d,t[4]=g-f*l,t[8]=_*l+m,t[1]=l,t[5]=a*d,t[9]=-o*d,t[2]=-u*d,t[6]=m*l+_,t[10]=f-g*l}else if(e.order==="XZY"){const f=a*c,m=a*u,_=o*c,g=o*u;t[0]=c*d,t[4]=-l,t[8]=u*d,t[1]=f*l+g,t[5]=a*d,t[9]=m*l-_,t[2]=_*l-m,t[6]=o*d,t[10]=g*l+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gg,e,Vg)}lookAt(e,t,i){const r=this.elements;return wn.subVectors(e,t),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Vi.crossVectors(i,wn),Vi.lengthSq()===0&&(Math.abs(i.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Vi.crossVectors(i,wn)),Vi.normalize(),ho.crossVectors(wn,Vi),r[0]=Vi.x,r[4]=ho.x,r[8]=wn.x,r[1]=Vi.y,r[5]=ho.y,r[9]=wn.y,r[2]=Vi.z,r[6]=ho.z,r[10]=wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],u=i[12],d=i[1],l=i[5],f=i[9],m=i[13],_=i[2],g=i[6],p=i[10],h=i[14],x=i[3],v=i[7],y=i[11],T=i[15],w=r[0],A=r[4],R=r[8],b=r[12],E=r[1],I=r[5],F=r[9],O=r[13],B=r[2],X=r[6],G=r[10],K=r[14],z=r[3],j=r[7],oe=r[11],le=r[15];return s[0]=a*w+o*E+c*B+u*z,s[4]=a*A+o*I+c*X+u*j,s[8]=a*R+o*F+c*G+u*oe,s[12]=a*b+o*O+c*K+u*le,s[1]=d*w+l*E+f*B+m*z,s[5]=d*A+l*I+f*X+m*j,s[9]=d*R+l*F+f*G+m*oe,s[13]=d*b+l*O+f*K+m*le,s[2]=_*w+g*E+p*B+h*z,s[6]=_*A+g*I+p*X+h*j,s[10]=_*R+g*F+p*G+h*oe,s[14]=_*b+g*O+p*K+h*le,s[3]=x*w+v*E+y*B+T*z,s[7]=x*A+v*I+y*X+T*j,s[11]=x*R+v*F+y*G+T*oe,s[15]=x*b+v*O+y*K+T*le,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],u=e[13],d=e[2],l=e[6],f=e[10],m=e[14],_=e[3],g=e[7],p=e[11],h=e[15];return _*(+s*c*l-r*u*l-s*o*f+i*u*f+r*o*m-i*c*m)+g*(+t*c*m-t*u*f+s*a*f-r*a*m+r*u*d-s*c*d)+p*(+t*u*l-t*o*m-s*a*l+i*a*m+s*o*d-i*u*d)+h*(-r*o*d-t*c*l+t*o*f+r*a*l-i*a*f+i*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],u=e[7],d=e[8],l=e[9],f=e[10],m=e[11],_=e[12],g=e[13],p=e[14],h=e[15],x=l*p*u-g*f*u+g*c*m-o*p*m-l*c*h+o*f*h,v=_*f*u-d*p*u-_*c*m+a*p*m+d*c*h-a*f*h,y=d*g*u-_*l*u+_*o*m-a*g*m-d*o*h+a*l*h,T=_*l*c-d*g*c-_*o*f+a*g*f+d*o*p-a*l*p,w=t*x+i*v+r*y+s*T;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=x*A,e[1]=(g*f*s-l*p*s-g*r*m+i*p*m+l*r*h-i*f*h)*A,e[2]=(o*p*s-g*c*s+g*r*u-i*p*u-o*r*h+i*c*h)*A,e[3]=(l*c*s-o*f*s-l*r*u+i*f*u+o*r*m-i*c*m)*A,e[4]=v*A,e[5]=(d*p*s-_*f*s+_*r*m-t*p*m-d*r*h+t*f*h)*A,e[6]=(_*c*s-a*p*s-_*r*u+t*p*u+a*r*h-t*c*h)*A,e[7]=(a*f*s-d*c*s+d*r*u-t*f*u-a*r*m+t*c*m)*A,e[8]=y*A,e[9]=(_*l*s-d*g*s-_*i*m+t*g*m+d*i*h-t*l*h)*A,e[10]=(a*g*s-_*o*s+_*i*u-t*g*u-a*i*h+t*o*h)*A,e[11]=(d*o*s-a*l*s-d*i*u+t*l*u+a*i*m-t*o*m)*A,e[12]=T*A,e[13]=(d*g*r-_*l*r+_*i*f-t*g*f-d*i*p+t*l*p)*A,e[14]=(_*o*r-a*g*r-_*i*c+t*g*c+a*i*p-t*o*p)*A,e[15]=(a*l*r-d*o*r+d*i*c-t*l*c-a*i*f+t*o*f)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,u=s*a,d=s*o;return this.set(u*a+i,u*o-r*c,u*c+r*o,0,u*o+r*c,d*o+i,d*c-r*a,0,u*c-r*o,d*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,u=s+s,d=a+a,l=o+o,f=s*u,m=s*d,_=s*l,g=a*d,p=a*l,h=o*l,x=c*u,v=c*d,y=c*l,T=i.x,w=i.y,A=i.z;return r[0]=(1-(g+h))*T,r[1]=(m+y)*T,r[2]=(_-v)*T,r[3]=0,r[4]=(m-y)*w,r[5]=(1-(f+h))*w,r[6]=(p+x)*w,r[7]=0,r[8]=(_+v)*A,r[9]=(p-x)*A,r[10]=(1-(f+g))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=ts.set(r[0],r[1],r[2]).length();const a=ts.set(r[4],r[5],r[6]).length(),o=ts.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Wn.copy(this);const u=1/s,d=1/a,l=1/o;return Wn.elements[0]*=u,Wn.elements[1]*=u,Wn.elements[2]*=u,Wn.elements[4]*=d,Wn.elements[5]*=d,Wn.elements[6]*=d,Wn.elements[8]*=l,Wn.elements[9]*=l,Wn.elements[10]*=l,t.setFromRotationMatrix(Wn),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Ai){const c=this.elements,u=2*s/(t-e),d=2*s/(i-r),l=(t+e)/(t-e),f=(i+r)/(i-r);let m,_;if(o===Ai)m=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===rc)m=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Ai){const c=this.elements,u=1/(t-e),d=1/(i-r),l=1/(a-s),f=(t+e)*u,m=(i+r)*d;let _,g;if(o===Ai)_=(a+s)*l,g=-2*l;else if(o===rc)_=s*l,g=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=g,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const ts=new P,Wn=new ot,Gg=new P(0,0,0),Vg=new P(1,1,1),Vi=new P,ho=new P,wn=new P,yf=new ot,bf=new hn;class Pn{constructor(e=0,t=0,i=0,r=Pn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],u=r[5],d=r[9],l=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-l,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-l,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-l,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return yf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(yf,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bf.setFromEuler(this),this.setFromQuaternion(bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Pn.DEFAULT_ORDER="XYZ";class pu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Wg=0;const Ef=new P,ns=new hn,gi=new ot,mo=new P,ca=new P,$g=new P,Xg=new hn,Mf=new P(1,0,0),Sf=new P(0,1,0),wf=new P(0,0,1),Tf={type:"added"},Yg={type:"removed"},is={type:"childadded",child:null},el={type:"childremoved",child:null};class Bt extends $r{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wg++}),this.uuid=Za(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Bt.DEFAULT_UP.clone();const e=new P,t=new Pn,i=new hn,r=new P(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ot},normalMatrix:{value:new He}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Bt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new pu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.multiply(ns),this}rotateOnWorldAxis(e,t){return ns.setFromAxisAngle(e,t),this.quaternion.premultiply(ns),this}rotateX(e){return this.rotateOnAxis(Mf,e)}rotateY(e){return this.rotateOnAxis(Sf,e)}rotateZ(e){return this.rotateOnAxis(wf,e)}translateOnAxis(e,t){return Ef.copy(e).applyQuaternion(this.quaternion),this.position.add(Ef.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Mf,e)}translateY(e){return this.translateOnAxis(Sf,e)}translateZ(e){return this.translateOnAxis(wf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?mo.copy(e):mo.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),ca.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gi.lookAt(ca,mo,this.up):gi.lookAt(mo,ca,this.up),this.quaternion.setFromRotationMatrix(gi),r&&(gi.extractRotation(r.matrixWorld),ns.setFromRotationMatrix(gi),this.quaternion.premultiply(ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tf),is.child=e,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yg),el.child=e,this.dispatchEvent(el),el.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gi.multiply(e.parent.matrixWorld)),e.applyMatrix4(gi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tf),is.child=e,this.dispatchEvent(is),is.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,e,$g),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ca,Xg,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let u=0,d=c.length;u<d;u++){const l=c[u];s(e.shapes,l)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),u=a(e.textures),d=a(e.images),l=a(e.shapes),f=a(e.skeletons),m=a(e.animations),_=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),d.length>0&&(i.images=d),l.length>0&&(i.shapes=l),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=r,i;function a(o){const c=[];for(const u in o){const d=o[u];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Bt.DEFAULT_UP=new P(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $n=new P,xi=new P,tl=new P,vi=new P,rs=new P,ss=new P,Af=new P,nl=new P,il=new P,rl=new P,sl=new kt,al=new kt,ol=new kt;class Fn{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),$n.subVectors(e,t),r.cross($n);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){$n.subVectors(r,t),xi.subVectors(i,t),tl.subVectors(e,t);const a=$n.dot($n),o=$n.dot(xi),c=$n.dot(tl),u=xi.dot(xi),d=xi.dot(tl),l=a*u-o*o;if(l===0)return s.set(0,0,0),null;const f=1/l,m=(u*c-o*d)*f,_=(a*d-o*c)*f;return s.set(1-m-_,_,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,vi)===null?!1:vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,vi.x),c.addScaledVector(a,vi.y),c.addScaledVector(o,vi.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return sl.setScalar(0),al.setScalar(0),ol.setScalar(0),sl.fromBufferAttribute(e,t),al.fromBufferAttribute(e,i),ol.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sl,s.x),a.addScaledVector(al,s.y),a.addScaledVector(ol,s.z),a}static isFrontFacing(e,t,i,r){return $n.subVectors(i,t),xi.subVectors(e,t),$n.cross(xi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $n.subVectors(this.c,this.b),xi.subVectors(this.a,this.b),$n.cross(xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Fn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Fn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Fn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Fn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Fn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;rs.subVectors(r,i),ss.subVectors(s,i),nl.subVectors(e,i);const c=rs.dot(nl),u=ss.dot(nl);if(c<=0&&u<=0)return t.copy(i);il.subVectors(e,r);const d=rs.dot(il),l=ss.dot(il);if(d>=0&&l<=d)return t.copy(r);const f=c*l-d*u;if(f<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(i).addScaledVector(rs,a);rl.subVectors(e,s);const m=rs.dot(rl),_=ss.dot(rl);if(_>=0&&m<=_)return t.copy(s);const g=m*u-c*_;if(g<=0&&u>=0&&_<=0)return o=u/(u-_),t.copy(i).addScaledVector(ss,o);const p=d*_-m*l;if(p<=0&&l-d>=0&&m-_>=0)return Af.subVectors(s,r),o=(l-d)/(l-d+(m-_)),t.copy(r).addScaledVector(Af,o);const h=1/(p+g+f);return a=g*h,o=f*h,t.copy(i).addScaledVector(rs,a).addScaledVector(ss,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Om={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wi={h:0,s:0,l:0},po={h:0,s:0,l:0};function cl(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Ye{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,st.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=st.workingColorSpace){return this.r=e,this.g=t,this.b=i,st.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=st.workingColorSpace){if(e=Ig(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=cl(a,s,e+1/3),this.g=cl(a,s,e),this.b=cl(a,s,e-1/3)}return st.toWorkingColorSpace(this,r),this}setStyle(e,t=fn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){const i=Om[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ii(e.r),this.g=Ii(e.g),this.b=Ii(e.b),this}copyLinearToSRGB(e){return this.r=Is(e.r),this.g=Is(e.g),this.b=Is(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return st.fromWorkingColorSpace(en.copy(this),e),Math.round(je(en.r*255,0,255))*65536+Math.round(je(en.g*255,0,255))*256+Math.round(je(en.b*255,0,255))}getHexString(e=fn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.fromWorkingColorSpace(en.copy(this),t);const i=en.r,r=en.g,s=en.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,u;const d=(o+a)/2;if(o===a)c=0,u=0;else{const l=a-o;switch(u=d<=.5?l/(a+o):l/(2-a-o),a){case i:c=(r-s)/l+(r<s?6:0);break;case r:c=(s-i)/l+2;break;case s:c=(i-r)/l+4;break}c/=6}return e.h=c,e.s=u,e.l=d,e}getRGB(e,t=st.workingColorSpace){return st.fromWorkingColorSpace(en.copy(this),t),e.r=en.r,e.g=en.g,e.b=en.b,e}getStyle(e=fn){st.fromWorkingColorSpace(en.copy(this),e);const t=en.r,i=en.g,r=en.b;return e!==fn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Wi),this.setHSL(Wi.h+e,Wi.s+t,Wi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Wi),e.getHSL(po);const i=$c(Wi.h,po.h,t),r=$c(Wi.s,po.s,t),s=$c(Wi.l,po.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const en=new Ye;Ye.NAMES=Om;let qg=0;class Js extends $r{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qg++}),this.uuid=Za(),this.name="",this.type="Material",this.blending=Cs,this.side=sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=Xl,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Cs&&(i.blending=this.blending),this.side!==sr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==$l&&(i.blendSrc=this.blendSrc),this.blendDst!==Xl&&(i.blendDst=this.blendDst),this.blendEquation!==Ar&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class yt extends Js{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Ht=new P,_o=new Xe;class On{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=mf,this.updateRanges=[],this.gpuType=ai,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=sa(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=vn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sa(t,this.array)),t}setX(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sa(t,this.array)),t}setY(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sa(t,this.array)),t}setZ(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sa(t,this.array)),t}setW(e,t){return this.normalized&&(t=vn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array),r=vn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=vn(t,this.array),i=vn(i,this.array),r=vn(r,this.array),s=vn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mf&&(e.usage=this.usage),e}}class Bm extends On{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class zm extends On{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ut extends On{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Kg=0;const kn=new ot,ll=new Bt,as=new P,Tn=new Bi,la=new Bi,Yt=new P;class Wt extends $r{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Za(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nm(e)?zm:Bm)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new He().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return kn.makeRotationFromQuaternion(e),this.applyMatrix4(kn),this}rotateX(e){return kn.makeRotationX(e),this.applyMatrix4(kn),this}rotateY(e){return kn.makeRotationY(e),this.applyMatrix4(kn),this}rotateZ(e){return kn.makeRotationZ(e),this.applyMatrix4(kn),this}translate(e,t,i){return kn.makeTranslation(e,t,i),this.applyMatrix4(kn),this}scale(e,t,i){return kn.makeScale(e,t,i),this.applyMatrix4(kn),this}lookAt(e){return ll.lookAt(e),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(as).negate(),this.translate(as.x,as.y,as.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ut(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Tn.setFromBufferAttribute(s),this.morphTargetsRelative?(Yt.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint(Yt),Yt.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint(Yt)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];la.setFromBufferAttribute(o),this.morphTargetsRelative?(Yt.addVectors(Tn.min,la.min),Tn.expandByPoint(Yt),Yt.addVectors(Tn.max,la.max),Tn.expandByPoint(Yt)):(Tn.expandByPoint(la.min),Tn.expandByPoint(la.max))}Tn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Yt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Yt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let u=0,d=o.count;u<d;u++)Yt.fromBufferAttribute(o,u),c&&(as.fromBufferAttribute(e,u),Yt.add(as)),r=Math.max(r,i.distanceToSquared(Yt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new On(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let R=0;R<i.count;R++)o[R]=new P,c[R]=new P;const u=new P,d=new P,l=new P,f=new Xe,m=new Xe,_=new Xe,g=new P,p=new P;function h(R,b,E){u.fromBufferAttribute(i,R),d.fromBufferAttribute(i,b),l.fromBufferAttribute(i,E),f.fromBufferAttribute(s,R),m.fromBufferAttribute(s,b),_.fromBufferAttribute(s,E),d.sub(u),l.sub(u),m.sub(f),_.sub(f);const I=1/(m.x*_.y-_.x*m.y);isFinite(I)&&(g.copy(d).multiplyScalar(_.y).addScaledVector(l,-m.y).multiplyScalar(I),p.copy(l).multiplyScalar(m.x).addScaledVector(d,-_.x).multiplyScalar(I),o[R].add(g),o[b].add(g),o[E].add(g),c[R].add(p),c[b].add(p),c[E].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:e.count}]);for(let R=0,b=x.length;R<b;++R){const E=x[R],I=E.start,F=E.count;for(let O=I,B=I+F;O<B;O+=3)h(e.getX(O+0),e.getX(O+1),e.getX(O+2))}const v=new P,y=new P,T=new P,w=new P;function A(R){T.fromBufferAttribute(r,R),w.copy(T);const b=o[R];v.copy(b),v.sub(T.multiplyScalar(T.dot(b))).normalize(),y.crossVectors(w,b);const I=y.dot(c[R])<0?-1:1;a.setXYZW(R,v.x,v.y,v.z,I)}for(let R=0,b=x.length;R<b;++R){const E=x[R],I=E.start,F=E.count;for(let O=I,B=I+F;O<B;O+=3)A(e.getX(O+0)),A(e.getX(O+1)),A(e.getX(O+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new On(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new P,s=new P,a=new P,o=new P,c=new P,u=new P,d=new P,l=new P;if(e)for(let f=0,m=e.count;f<m;f+=3){const _=e.getX(f+0),g=e.getX(f+1),p=e.getX(f+2);r.fromBufferAttribute(t,_),s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,p),d.subVectors(a,s),l.subVectors(r,s),d.cross(l),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),u.fromBufferAttribute(i,p),o.add(d),c.add(d),u.add(d),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,s),l.subVectors(r,s),d.cross(l),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Yt.fromBufferAttribute(e,t),Yt.normalize(),e.setXYZ(t,Yt.x,Yt.y,Yt.z)}toNonIndexed(){function e(o,c){const u=o.array,d=o.itemSize,l=o.normalized,f=new u.constructor(c.length*d);let m=0,_=0;for(let g=0,p=c.length;g<p;g++){o.isInterleavedBufferAttribute?m=c[g]*o.data.stride+o.offset:m=c[g]*d;for(let h=0;h<d;h++)f[_++]=u[m++]}return new On(f,d,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wt,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],u=e(c,i);t.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const c=[],u=s[o];for(let d=0,l=u.length;d<l;d++){const f=u[d],m=e(f,i);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],d=[];for(let l=0,f=u.length;l<f;l++){const m=u[l];d.push(m.toJSON(e.data))}d.length>0&&(r[c]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const u in r){const d=r[u];this.setAttribute(u,d.clone(t))}const s=e.morphAttributes;for(const u in s){const d=[],l=s[u];for(let f=0,m=l.length;f<m;f++)d.push(l[f].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,d=a.length;u<d;u++){const l=a[u];this.addGroup(l.start,l.count,l.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cf=new ot,_r=new mu,go=new Qs,Rf=new P,xo=new P,vo=new P,yo=new P,dl=new P,bo=new P,If=new P,Eo=new P;class ne extends Bt{constructor(e=new Wt,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){bo.set(0,0,0);for(let c=0,u=s.length;c<u;c++){const d=o[c],l=s[c];d!==0&&(dl.fromBufferAttribute(l,e),a?bo.addScaledVector(dl,d):bo.addScaledVector(dl.sub(t),d))}t.add(bo)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(s),_r.copy(e.ray).recast(e.near),!(go.containsPoint(_r.origin)===!1&&(_r.intersectSphere(go,Rf)===null||_r.origin.distanceToSquared(Rf)>(e.far-e.near)**2))&&(Cf.copy(s).invert(),_r.copy(e.ray).applyMatrix4(Cf),!(i.boundingBox!==null&&_r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,_r)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,l=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){const p=f[_],h=a[p.materialIndex],x=Math.max(p.start,m.start),v=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let y=x,T=v;y<T;y+=3){const w=o.getX(y),A=o.getX(y+1),R=o.getX(y+2);r=Mo(this,h,e,i,u,d,l,w,A,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(o.count,m.start+m.count);for(let p=_,h=g;p<h;p+=3){const x=o.getX(p),v=o.getX(p+1),y=o.getX(p+2);r=Mo(this,a,e,i,u,d,l,x,v,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,g=f.length;_<g;_++){const p=f[_],h=a[p.materialIndex],x=Math.max(p.start,m.start),v=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let y=x,T=v;y<T;y+=3){const w=y,A=y+1,R=y+2;r=Mo(this,h,e,i,u,d,l,w,A,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{const _=Math.max(0,m.start),g=Math.min(c.count,m.start+m.count);for(let p=_,h=g;p<h;p+=3){const x=p,v=p+1,y=p+2;r=Mo(this,a,e,i,u,d,l,x,v,y),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}}function Zg(n,e,t,i,r,s,a,o){let c;if(e.side===En?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===sr,o),c===null)return null;Eo.copy(o),Eo.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(Eo);return u<t.near||u>t.far?null:{distance:u,point:Eo.clone(),object:n}}function Mo(n,e,t,i,r,s,a,o,c,u){n.getVertexPosition(o,xo),n.getVertexPosition(c,vo),n.getVertexPosition(u,yo);const d=Zg(n,e,t,i,xo,vo,yo,If);if(d){const l=new P;Fn.getBarycoord(If,xo,vo,yo,l),r&&(d.uv=Fn.getInterpolatedAttribute(r,o,c,u,l,new Xe)),s&&(d.uv1=Fn.getInterpolatedAttribute(s,o,c,u,l,new Xe)),a&&(d.normal=Fn.getInterpolatedAttribute(a,o,c,u,l,new P),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:c,c:u,normal:new P,materialIndex:0};Fn.getNormal(xo,vo,yo,f.normal),d.face=f,d.barycoord=l}return d}class Je extends Wt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],u=[],d=[],l=[];let f=0,m=0;_("z","y","x",-1,-1,i,t,e,a,s,0),_("z","y","x",1,-1,i,t,-e,a,s,1),_("x","z","y",1,1,e,i,t,r,a,2),_("x","z","y",1,-1,e,i,-t,r,a,3),_("x","y","z",1,-1,e,t,i,r,s,4),_("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ut(u,3)),this.setAttribute("normal",new ut(d,3)),this.setAttribute("uv",new ut(l,2));function _(g,p,h,x,v,y,T,w,A,R,b){const E=y/A,I=T/R,F=y/2,O=T/2,B=w/2,X=A+1,G=R+1;let K=0,z=0;const j=new P;for(let oe=0;oe<G;oe++){const le=oe*I-O;for(let Me=0;Me<X;Me++){const ke=Me*E-F;j[g]=ke*x,j[p]=le*v,j[h]=B,u.push(j.x,j.y,j.z),j[g]=0,j[p]=0,j[h]=w>0?1:-1,d.push(j.x,j.y,j.z),l.push(Me/A),l.push(1-oe/R),K+=1}}for(let oe=0;oe<R;oe++)for(let le=0;le<A;le++){const Me=f+le+X*oe,ke=f+le+X*(oe+1),$=f+(le+1)+X*(oe+1),ee=f+(le+1)+X*oe;c.push(Me,ke,ee),c.push(ke,$,ee),z+=6}o.addGroup(m,z,b),m+=z,f+=K}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Je(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ws(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function un(n){const e={};for(let t=0;t<n.length;t++){const i=Ws(n[t]);for(const r in i)e[r]=i[r]}return e}function jg(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hm(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}const Qg={clone:Ws,merge:un};var Jg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ar extends Js{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jg,this.fragmentShader=e0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ws(e.uniforms),this.uniformsGroups=jg(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Gm extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=Ai}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const $i=new P,Pf=new Xe,Df=new Xe;class Nn extends Gm{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Id*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Id*2*Math.atan(Math.tan(jo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Pf,Df),t.subVectors(Df,Pf)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(jo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/u,r*=a.width/c,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const os=-90,cs=1;class t0 extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Nn(os,cs,e,t);r.layers=this.layers,this.add(r);const s=new Nn(os,cs,e,t);s.layers=this.layers,this.add(s);const a=new Nn(os,cs,e,t);a.layers=this.layers,this.add(a);const o=new Nn(os,cs,e,t);o.layers=this.layers,this.add(o);const c=new Nn(os,cs,e,t);c.layers=this.layers,this.add(c);const u=new Nn(os,cs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const u of t)this.remove(u);if(e===Ai)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===rc)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,u,d]=this.children,l=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),_=e.xr.enabled;e.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,u),i.texture.generateMipmaps=g,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(l,f,m),e.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class Vm extends cn{constructor(e,t,i,r,s,a,o,c,u,d){e=e!==void 0?e:[],t=t!==void 0?t:Bs,super(e,t,i,r,s,a,o,c,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class n0 extends zr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Vm(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:si}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Je(5,5,5),s=new ar({name:"CubemapFromEquirect",uniforms:Ws(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:En,blending:er});s.uniforms.tEquirect.value=t;const a=new ne(r,s),o=t.minFilter;return t.minFilter===Pr&&(t.minFilter=si),new t0(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class ja{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new Ye(e),this.near=t,this.far=i}clone(){return new ja(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class i0 extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Pn,this.environmentIntensity=1,this.environmentRotation=new Pn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class r0 extends cn{constructor(e=null,t=1,i=1,r,s,a,o,c,u=_n,d=_n,l,f){super(null,a,o,c,u,d,r,s,l,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Lf extends On{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const ls=new ot,kf=new ot,So=[],Nf=new Bi,s0=new ot,da=new ne,ua=new Qs;class a0 extends ne{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Lf(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,s0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ls),Nf.copy(e.boundingBox).applyMatrix4(ls),this.boundingBox.union(Nf)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qs),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,ls),ua.copy(e.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(i),e.ray.intersectsSphere(ua)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,ls),kf.multiplyMatrices(i,ls),da.matrixWorld=kf,da.raycast(e,So);for(let a=0,o=So.length;a<o;a++){const c=So[a];c.instanceId=s,c.object=this,t.push(c)}So.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Lf(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new r0(new Float32Array(r*this.count),r,this.count,du,ai));const s=this.morphTexture.source.data.data;let a=0;for(let u=0;u<i.length;u++)a+=i[u];const o=this.geometry.morphTargetsRelative?1:1-a,c=r*e;s[c]=o,s.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}const ul=new P,o0=new P,c0=new He;class Ei{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ul.subVectors(i,t).cross(o0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ul),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||c0.getNormalMatrix(e),r=this.coplanarPoint(ul).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const gr=new Qs,wo=new P;class _u{constructor(e=new Ei,t=new Ei,i=new Ei,r=new Ei,s=new Ei,a=new Ei){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ai){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],u=r[4],d=r[5],l=r[6],f=r[7],m=r[8],_=r[9],g=r[10],p=r[11],h=r[12],x=r[13],v=r[14],y=r[15];if(i[0].setComponents(c-s,f-u,p-m,y-h).normalize(),i[1].setComponents(c+s,f+u,p+m,y+h).normalize(),i[2].setComponents(c+a,f+d,p+_,y+x).normalize(),i[3].setComponents(c-a,f-d,p-_,y-x).normalize(),i[4].setComponents(c-o,f-l,p-g,y-v).normalize(),t===Ai)i[5].setComponents(c+o,f+l,p+g,y+v).normalize();else if(t===rc)i[5].setComponents(o,l,g,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gr)}intersectsSprite(e){return gr.center.set(0,0,0),gr.radius=.7071067811865476,gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(gr)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(wo.x=r.normal.x>0?e.max.x:e.min.x,wo.y=r.normal.y>0?e.max.y:e.min.y,wo.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(wo)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class ki extends Js{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ac=new P,oc=new P,Uf=new ot,fa=new mu,To=new Qs,fl=new P,Ff=new P;class ti extends Bt{constructor(e=new Wt,t=new ki){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ac.fromBufferAttribute(t,r-1),oc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ac.distanceTo(oc);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),To.copy(i.boundingSphere),To.applyMatrix4(r),To.radius+=s,e.ray.intersectsSphere(To)===!1)return;Uf.copy(r).invert(),fa.copy(e.ray).applyMatrix4(Uf);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,u=this.isLineSegments?2:1,d=i.index,f=i.attributes.position;if(d!==null){const m=Math.max(0,a.start),_=Math.min(d.count,a.start+a.count);for(let g=m,p=_-1;g<p;g+=u){const h=d.getX(g),x=d.getX(g+1),v=Ao(this,e,fa,c,h,x);v&&t.push(v)}if(this.isLineLoop){const g=d.getX(_-1),p=d.getX(m),h=Ao(this,e,fa,c,g,p);h&&t.push(h)}}else{const m=Math.max(0,a.start),_=Math.min(f.count,a.start+a.count);for(let g=m,p=_-1;g<p;g+=u){const h=Ao(this,e,fa,c,g,g+1);h&&t.push(h)}if(this.isLineLoop){const g=Ao(this,e,fa,c,_-1,m);g&&t.push(g)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ao(n,e,t,i,r,s){const a=n.geometry.attributes.position;if(ac.fromBufferAttribute(a,r),oc.fromBufferAttribute(a,s),t.distanceSqToSegment(ac,oc,fl,Ff)>i)return;fl.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(fl);if(!(c<e.near||c>e.far))return{distance:c,point:Ff.clone().applyMatrix4(n.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:n}}const Of=new P,Bf=new P;class bc extends ti{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Of.fromBufferAttribute(t,r),Bf.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Of.distanceTo(Bf);e.setAttribute("lineDistance",new ut(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ut extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}}class l0 extends cn{constructor(e,t,i,r,s,a,o,c,u){super(e,t,i,r,s,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Wm extends cn{constructor(e,t,i,r,s,a,o,c,u,d=Rs){if(d!==Rs&&d!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Rs&&(i=Br),i===void 0&&d===Gs&&(i=Hs),super(null,r,s,a,o,c,d,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:_n,this.minFilter=c!==void 0?c:_n,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class Ot extends Wt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const u=this;r=Math.floor(r),s=Math.floor(s);const d=[],l=[],f=[],m=[];let _=0;const g=[],p=i/2;let h=0;x(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(d),this.setAttribute("position",new ut(l,3)),this.setAttribute("normal",new ut(f,3)),this.setAttribute("uv",new ut(m,2));function x(){const y=new P,T=new P;let w=0;const A=(t-e)/i;for(let R=0;R<=s;R++){const b=[],E=R/s,I=E*(t-e)+e;for(let F=0;F<=r;F++){const O=F/r,B=O*c+o,X=Math.sin(B),G=Math.cos(B);T.x=I*X,T.y=-E*i+p,T.z=I*G,l.push(T.x,T.y,T.z),y.set(X,A,G).normalize(),f.push(y.x,y.y,y.z),m.push(O,1-E),b.push(_++)}g.push(b)}for(let R=0;R<r;R++)for(let b=0;b<s;b++){const E=g[b][R],I=g[b+1][R],F=g[b+1][R+1],O=g[b][R+1];(e>0||b!==0)&&(d.push(E,I,O),w+=3),(t>0||b!==s-1)&&(d.push(I,F,O),w+=3)}u.addGroup(h,w,0),h+=w}function v(y){const T=_,w=new Xe,A=new P;let R=0;const b=y===!0?e:t,E=y===!0?1:-1;for(let F=1;F<=r;F++)l.push(0,p*E,0),f.push(0,E,0),m.push(.5,.5),_++;const I=_;for(let F=0;F<=r;F++){const B=F/r*c+o,X=Math.cos(B),G=Math.sin(B);A.x=b*G,A.y=p*E,A.z=b*X,l.push(A.x,A.y,A.z),f.push(0,E,0),w.x=X*.5+.5,w.y=G*.5*E+.5,m.push(w.x,w.y),_++}for(let F=0;F<r;F++){const O=T+F,B=I+F;y===!0?d.push(B,B+1,O):d.push(B+1,B,O),R+=3}u.addGroup(h,R,y===!0?1:2),h+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ec extends Ot{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Ec(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gu extends Wt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),u(i),d(),this.setAttribute("position",new ut(s,3)),this.setAttribute("normal",new ut(s.slice(),3)),this.setAttribute("uv",new ut(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(x){const v=new P,y=new P,T=new P;for(let w=0;w<t.length;w+=3)m(t[w+0],v),m(t[w+1],y),m(t[w+2],T),c(v,y,T,x)}function c(x,v,y,T){const w=T+1,A=[];for(let R=0;R<=w;R++){A[R]=[];const b=x.clone().lerp(y,R/w),E=v.clone().lerp(y,R/w),I=w-R;for(let F=0;F<=I;F++)F===0&&R===w?A[R][F]=b:A[R][F]=b.clone().lerp(E,F/I)}for(let R=0;R<w;R++)for(let b=0;b<2*(w-R)-1;b++){const E=Math.floor(b/2);b%2===0?(f(A[R][E+1]),f(A[R+1][E]),f(A[R][E])):(f(A[R][E+1]),f(A[R+1][E+1]),f(A[R+1][E]))}}function u(x){const v=new P;for(let y=0;y<s.length;y+=3)v.x=s[y+0],v.y=s[y+1],v.z=s[y+2],v.normalize().multiplyScalar(x),s[y+0]=v.x,s[y+1]=v.y,s[y+2]=v.z}function d(){const x=new P;for(let v=0;v<s.length;v+=3){x.x=s[v+0],x.y=s[v+1],x.z=s[v+2];const y=p(x)/2/Math.PI+.5,T=h(x)/Math.PI+.5;a.push(y,1-T)}_(),l()}function l(){for(let x=0;x<a.length;x+=6){const v=a[x+0],y=a[x+2],T=a[x+4],w=Math.max(v,y,T),A=Math.min(v,y,T);w>.9&&A<.1&&(v<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),T<.2&&(a[x+4]+=1))}}function f(x){s.push(x.x,x.y,x.z)}function m(x,v){const y=x*3;v.x=e[y+0],v.y=e[y+1],v.z=e[y+2]}function _(){const x=new P,v=new P,y=new P,T=new P,w=new Xe,A=new Xe,R=new Xe;for(let b=0,E=0;b<s.length;b+=9,E+=6){x.set(s[b+0],s[b+1],s[b+2]),v.set(s[b+3],s[b+4],s[b+5]),y.set(s[b+6],s[b+7],s[b+8]),w.set(a[E+0],a[E+1]),A.set(a[E+2],a[E+3]),R.set(a[E+4],a[E+5]),T.copy(x).add(v).add(y).divideScalar(3);const I=p(T);g(w,E+0,x,I),g(A,E+2,v,I),g(R,E+4,y,I)}}function g(x,v,y,T){T<0&&x.x===1&&(a[v]=x.x-1),y.x===0&&y.z===0&&(a[v]=T/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function h(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gu(e.vertices,e.indices,e.radius,e.details)}}const Co=new P,Ro=new P,hl=new P,Io=new Fn;class $m extends Wt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const r=Math.pow(10,4),s=Math.cos(jo*t),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,u=[0,0,0],d=["a","b","c"],l=new Array(3),f={},m=[];for(let _=0;_<c;_+=3){a?(u[0]=a.getX(_),u[1]=a.getX(_+1),u[2]=a.getX(_+2)):(u[0]=_,u[1]=_+1,u[2]=_+2);const{a:g,b:p,c:h}=Io;if(g.fromBufferAttribute(o,u[0]),p.fromBufferAttribute(o,u[1]),h.fromBufferAttribute(o,u[2]),Io.getNormal(hl),l[0]=`${Math.round(g.x*r)},${Math.round(g.y*r)},${Math.round(g.z*r)}`,l[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,l[2]=`${Math.round(h.x*r)},${Math.round(h.y*r)},${Math.round(h.z*r)}`,!(l[0]===l[1]||l[1]===l[2]||l[2]===l[0]))for(let x=0;x<3;x++){const v=(x+1)%3,y=l[x],T=l[v],w=Io[d[x]],A=Io[d[v]],R=`${y}_${T}`,b=`${T}_${y}`;b in f&&f[b]?(hl.dot(f[b].normal)<=s&&(m.push(w.x,w.y,w.z),m.push(A.x,A.y,A.z)),f[b]=null):R in f||(f[R]={index0:u[x],index1:u[v],normal:hl.clone()})}}for(const _ in f)if(f[_]){const{index0:g,index1:p}=f[_];Co.fromBufferAttribute(o,g),Ro.fromBufferAttribute(o,p),m.push(Co.x,Co.y,Co.z),m.push(Ro.x,Ro.y,Ro.z)}this.setAttribute("position",new ut(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Es extends gu{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Es(e.radius,e.detail)}}class Qa extends Wt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),u=o+1,d=c+1,l=e/o,f=t/c,m=[],_=[],g=[],p=[];for(let h=0;h<d;h++){const x=h*f-a;for(let v=0;v<u;v++){const y=v*l-s;_.push(y,-x,0),g.push(0,0,1),p.push(v/o),p.push(1-h/c)}}for(let h=0;h<c;h++)for(let x=0;x<o;x++){const v=x+u*h,y=x+u*(h+1),T=x+1+u*(h+1),w=x+1+u*h;m.push(v,y,w),m.push(y,T,w)}this.setIndex(m),this.setAttribute("position",new ut(_,3)),this.setAttribute("normal",new ut(g,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qa(e.width,e.height,e.widthSegments,e.heightSegments)}}class xu extends Wt{constructor(e=.5,t=1,i=32,r=1,s=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:i,phiSegments:r,thetaStart:s,thetaLength:a},i=Math.max(3,i),r=Math.max(1,r);const o=[],c=[],u=[],d=[];let l=e;const f=(t-e)/r,m=new P,_=new Xe;for(let g=0;g<=r;g++){for(let p=0;p<=i;p++){const h=s+p/i*a;m.x=l*Math.cos(h),m.y=l*Math.sin(h),c.push(m.x,m.y,m.z),u.push(0,0,1),_.x=(m.x/t+1)/2,_.y=(m.y/t+1)/2,d.push(_.x,_.y)}l+=f}for(let g=0;g<r;g++){const p=g*(i+1);for(let h=0;h<i;h++){const x=h+p,v=x,y=x+i+1,T=x+i+2,w=x+1;o.push(v,y,w),o.push(y,T,w)}}this.setIndex(o),this.setAttribute("position",new ut(c,3)),this.setAttribute("normal",new ut(u,3)),this.setAttribute("uv",new ut(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class vu extends Wt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let u=0;const d=[],l=new P,f=new P,m=[],_=[],g=[],p=[];for(let h=0;h<=i;h++){const x=[],v=h/i;let y=0;h===0&&a===0?y=.5/t:h===i&&c===Math.PI&&(y=-.5/t);for(let T=0;T<=t;T++){const w=T/t;l.x=-e*Math.cos(r+w*s)*Math.sin(a+v*o),l.y=e*Math.cos(a+v*o),l.z=e*Math.sin(r+w*s)*Math.sin(a+v*o),_.push(l.x,l.y,l.z),f.copy(l).normalize(),g.push(f.x,f.y,f.z),p.push(w+y,1-v),x.push(u++)}d.push(x)}for(let h=0;h<i;h++)for(let x=0;x<t;x++){const v=d[h][x+1],y=d[h][x],T=d[h+1][x],w=d[h+1][x+1];(h!==0||a>0)&&m.push(v,y,w),(h!==i-1||c<Math.PI)&&m.push(y,T,w)}this.setIndex(m),this.setAttribute("position",new ut(_,3)),this.setAttribute("normal",new ut(g,3)),this.setAttribute("uv",new ut(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Cr extends Wt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],c=[],u=[],d=new P,l=new P,f=new P;for(let m=0;m<=i;m++)for(let _=0;_<=r;_++){const g=_/r*s,p=m/i*Math.PI*2;l.x=(e+t*Math.cos(p))*Math.cos(g),l.y=(e+t*Math.cos(p))*Math.sin(g),l.z=t*Math.sin(p),o.push(l.x,l.y,l.z),d.x=e*Math.cos(g),d.y=e*Math.sin(g),f.subVectors(l,d).normalize(),c.push(f.x,f.y,f.z),u.push(_/r),u.push(m/i)}for(let m=1;m<=i;m++)for(let _=1;_<=r;_++){const g=(r+1)*m+_-1,p=(r+1)*(m-1)+_-1,h=(r+1)*(m-1)+_,x=(r+1)*m+_;a.push(g,p,x),a.push(p,h,x)}this.setIndex(a),this.setAttribute("position",new ut(o,3)),this.setAttribute("normal",new ut(c,3)),this.setAttribute("uv",new ut(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class Pd extends Js{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lm,this.normalScale=new Xe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Pn,this.combine=au,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class d0 extends Js{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class u0 extends Js{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Xm extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ye(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class f0 extends Xm{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ye(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ml=new ot,zf=new P,Hf=new P;class h0{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xe(512,512),this.map=null,this.mapPass=null,this.matrix=new ot,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new _u,this._frameExtents=new Xe(1,1),this._viewportCount=1,this._viewports=[new kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;zf.setFromMatrixPosition(e.matrixWorld),t.position.copy(zf),Hf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Hf),t.updateMatrixWorld(),ml.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ml),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ml)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ym extends Gm{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class m0 extends h0{constructor(){super(new Ym(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class p0 extends Xm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new m0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class _0 extends Nn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class g0{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Gf(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Gf();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Gf(){return performance.now()}const Vf=new ot;class yu{constructor(e,t,i=0,r=1/0){this.ray=new mu(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new pu,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Vf.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Vf),this}intersectObject(e,t=!0,i=[]){return Dd(e,this,i,t),i.sort(Wf),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Dd(e[r],this,i,t);return i.sort(Wf),i}}function Wf(n,e){return n.distance-e.distance}function Dd(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)Dd(s[a],e,t,!0)}}class x0 extends bc{constructor(e=10,t=10,i=4473924,r=8947848){i=new Ye(i),r=new Ye(r);const s=t/2,a=e/t,o=e/2,c=[],u=[];for(let f=0,m=0,_=-o;f<=t;f++,_+=a){c.push(-o,0,_,o,0,_),c.push(_,0,-o,_,0,o);const g=f===s?i:r;g.toArray(u,m),m+=3,g.toArray(u,m),m+=3,g.toArray(u,m),m+=3,g.toArray(u,m),m+=3}const d=new Wt;d.setAttribute("position",new ut(c,3)),d.setAttribute("color",new ut(u,3));const l=new ki({vertexColors:!0,toneMapped:!1});super(d,l),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class qm extends bc{constructor(e,t=16776960){const i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new Wt;s.setIndex(new On(i,1)),s.setAttribute("position",new ut(r,3)),super(s,new ki({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){const t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}}class v0 extends $r{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}function $f(n,e,t,i){const r=y0(i);switch(t){case Am:return n*e;case Rm:return n*e;case Im:return n*e*2;case du:return n*e/r.components*r.byteLength;case uu:return n*e/r.components*r.byteLength;case Pm:return n*e*2/r.components*r.byteLength;case fu:return n*e*2/r.components*r.byteLength;case Cm:return n*e*3/r.components*r.byteLength;case Kn:return n*e*4/r.components*r.byteLength;case hu:return n*e*4/r.components*r.byteLength;case Xo:case Yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case qo:case Ko:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case sd:case od:return Math.max(n,16)*Math.max(e,8)/4;case rd:case ad:return Math.max(n,8)*Math.max(e,8)/2;case cd:case ld:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dd:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ud:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fd:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case hd:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case md:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case pd:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case _d:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case gd:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case xd:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case vd:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case yd:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bd:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ed:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Md:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Sd:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Zo:case wd:case Td:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Dm:case Ad:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Cd:case Rd:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y0(n){switch(n){case Li:case Sm:return{byteLength:1,components:1};case za:case wm:case Ka:return{byteLength:2,components:1};case cu:case lu:return{byteLength:2,components:4};case Br:case ou:case ai:return{byteLength:4,components:1};case Tm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:su}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=su);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Km(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function b0(n){const e=new WeakMap;function t(o,c){const u=o.array,d=o.usage,l=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,d),o.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:l}}function i(o,c,u){const d=c.array,l=c.updateRanges;if(n.bindBuffer(u,o),l.length===0)n.bufferSubData(u,0,d);else{l.sort((m,_)=>m.start-_.start);let f=0;for(let m=1;m<l.length;m++){const _=l[f],g=l[m];g.start<=_.start+_.count+1?_.count=Math.max(_.count,g.start+g.count-_.start):(++f,l[f]=g)}l.length=f+1;for(let m=0,_=l.length;m<_;m++){const g=l[m];n.bufferSubData(u,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,c),u.version=o.version}}return{get:r,remove:s,update:a}}var E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,M0=`#ifdef USE_ALPHAHASH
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
#endif`,S0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,w0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,T0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C0=`#ifdef USE_AOMAP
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
#endif`,R0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,I0=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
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
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,P0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,D0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N0=`#ifdef USE_IRIDESCENCE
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
#endif`,U0=`#ifdef USE_BUMPMAP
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
#endif`,F0=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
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
	#endif
#endif`,O0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,z0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,G0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,V0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,W0=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,$0=`#define PI 3.141592653589793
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
} // validated`,X0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Y0=`vec3 transformedNormal = objectNormal;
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
#endif`,q0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,K0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Z0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,j0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Q0="gl_FragColor = linearToOutputTexel( gl_FragColor );",J0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ex=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,tx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,nx=`#ifdef USE_ENVMAP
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
#endif`,ix=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rx=`#ifdef USE_ENVMAP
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
#endif`,sx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ax=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ox=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lx=`#ifdef USE_GRADIENTMAP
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
}`,dx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ux=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hx=`uniform bool receiveShadow;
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
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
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
#endif`,mx=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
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
#endif`,px=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vx=`PhysicalMaterial material;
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
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
#endif`,yx=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
}`,bx=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Ex=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sx=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wx=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tx=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ax=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Cx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ix=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Px=`#if defined( USE_POINTS_UV )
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
#endif`,Dx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ux=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fx=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ox=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wx=`#ifdef USE_NORMALMAP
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
#endif`,$x=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,qx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Kx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zx=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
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
}`,jx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ev=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
			float shadowIntensity;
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
			float shadowIntensity;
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
			float shadowIntensity;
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return mix( 1.0, shadow, shadowIntensity );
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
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
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,rv=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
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
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,sv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,av=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ov=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cv=`#ifdef USE_SKINNING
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
#endif`,lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dv=`#ifdef USE_SKINNING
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
#endif`,uv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mv=`#ifndef saturate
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
vec3 CineonToneMapping( vec3 color ) {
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
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,pv=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,_v=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const bv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ev=`uniform sampler2D t2D;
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Sv=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Cv=`#if DEPTH_PACKING == 3200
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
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
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Rv=`#define DISTANCE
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
	#include <morphinstance_vertex>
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
}`,Iv=`#define DISTANCE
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
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Dv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lv=`uniform float scale;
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
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,kv=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nv=`#include <common>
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
	#include <morphinstance_vertex>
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
}`,Uv=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Fv=`#define LAMBERT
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
	#include <morphinstance_vertex>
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
}`,Ov=`#define LAMBERT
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Bv=`#define MATCAP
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
	#include <morphinstance_vertex>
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
}`,zv=`#define MATCAP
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Hv=`#define NORMAL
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
	#include <morphinstance_vertex>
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
}`,Gv=`#define NORMAL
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
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Vv=`#define PHONG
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
	#include <morphinstance_vertex>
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
}`,Wv=`#define PHONG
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,$v=`#define STANDARD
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
	#include <morphinstance_vertex>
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
}`,Xv=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Yv=`#define TOON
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
	#include <morphinstance_vertex>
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
}`,qv=`#define TOON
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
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
}`,Kv=`uniform float size;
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
	#include <morphinstance_vertex>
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
}`,Zv=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,jv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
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
}`,Qv=`uniform vec3 color;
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
}`,Jv=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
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
}`,ey=`uniform vec3 diffuse;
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
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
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
}`,We={alphahash_fragment:E0,alphahash_pars_fragment:M0,alphamap_fragment:S0,alphamap_pars_fragment:w0,alphatest_fragment:T0,alphatest_pars_fragment:A0,aomap_fragment:C0,aomap_pars_fragment:R0,batching_pars_vertex:I0,batching_vertex:P0,begin_vertex:D0,beginnormal_vertex:L0,bsdfs:k0,iridescence_fragment:N0,bumpmap_pars_fragment:U0,clipping_planes_fragment:F0,clipping_planes_pars_fragment:O0,clipping_planes_pars_vertex:B0,clipping_planes_vertex:z0,color_fragment:H0,color_pars_fragment:G0,color_pars_vertex:V0,color_vertex:W0,common:$0,cube_uv_reflection_fragment:X0,defaultnormal_vertex:Y0,displacementmap_pars_vertex:q0,displacementmap_vertex:K0,emissivemap_fragment:Z0,emissivemap_pars_fragment:j0,colorspace_fragment:Q0,colorspace_pars_fragment:J0,envmap_fragment:ex,envmap_common_pars_fragment:tx,envmap_pars_fragment:nx,envmap_pars_vertex:ix,envmap_physical_pars_fragment:mx,envmap_vertex:rx,fog_vertex:sx,fog_pars_vertex:ax,fog_fragment:ox,fog_pars_fragment:cx,gradientmap_pars_fragment:lx,lightmap_pars_fragment:dx,lights_lambert_fragment:ux,lights_lambert_pars_fragment:fx,lights_pars_begin:hx,lights_toon_fragment:px,lights_toon_pars_fragment:_x,lights_phong_fragment:gx,lights_phong_pars_fragment:xx,lights_physical_fragment:vx,lights_physical_pars_fragment:yx,lights_fragment_begin:bx,lights_fragment_maps:Ex,lights_fragment_end:Mx,logdepthbuf_fragment:Sx,logdepthbuf_pars_fragment:wx,logdepthbuf_pars_vertex:Tx,logdepthbuf_vertex:Ax,map_fragment:Cx,map_pars_fragment:Rx,map_particle_fragment:Ix,map_particle_pars_fragment:Px,metalnessmap_fragment:Dx,metalnessmap_pars_fragment:Lx,morphinstance_vertex:kx,morphcolor_vertex:Nx,morphnormal_vertex:Ux,morphtarget_pars_vertex:Fx,morphtarget_vertex:Ox,normal_fragment_begin:Bx,normal_fragment_maps:zx,normal_pars_fragment:Hx,normal_pars_vertex:Gx,normal_vertex:Vx,normalmap_pars_fragment:Wx,clearcoat_normal_fragment_begin:$x,clearcoat_normal_fragment_maps:Xx,clearcoat_pars_fragment:Yx,iridescence_pars_fragment:qx,opaque_fragment:Kx,packing:Zx,premultiplied_alpha_fragment:jx,project_vertex:Qx,dithering_fragment:Jx,dithering_pars_fragment:ev,roughnessmap_fragment:tv,roughnessmap_pars_fragment:nv,shadowmap_pars_fragment:iv,shadowmap_pars_vertex:rv,shadowmap_vertex:sv,shadowmask_pars_fragment:av,skinbase_vertex:ov,skinning_pars_vertex:cv,skinning_vertex:lv,skinnormal_vertex:dv,specularmap_fragment:uv,specularmap_pars_fragment:fv,tonemapping_fragment:hv,tonemapping_pars_fragment:mv,transmission_fragment:pv,transmission_pars_fragment:_v,uv_pars_fragment:gv,uv_pars_vertex:xv,uv_vertex:vv,worldpos_vertex:yv,background_vert:bv,background_frag:Ev,backgroundCube_vert:Mv,backgroundCube_frag:Sv,cube_vert:wv,cube_frag:Tv,depth_vert:Av,depth_frag:Cv,distanceRGBA_vert:Rv,distanceRGBA_frag:Iv,equirect_vert:Pv,equirect_frag:Dv,linedashed_vert:Lv,linedashed_frag:kv,meshbasic_vert:Nv,meshbasic_frag:Uv,meshlambert_vert:Fv,meshlambert_frag:Ov,meshmatcap_vert:Bv,meshmatcap_frag:zv,meshnormal_vert:Hv,meshnormal_frag:Gv,meshphong_vert:Vv,meshphong_frag:Wv,meshphysical_vert:$v,meshphysical_frag:Xv,meshtoon_vert:Yv,meshtoon_frag:qv,points_vert:Kv,points_frag:Zv,shadow_vert:jv,shadow_frag:Qv,sprite_vert:Jv,sprite_frag:ey},ce={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},ii={basic:{uniforms:un([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:un([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ye(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:un([ce.common,ce.specularmap,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,ce.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:un([ce.common,ce.envmap,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.roughnessmap,ce.metalnessmap,ce.fog,ce.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:un([ce.common,ce.aomap,ce.lightmap,ce.emissivemap,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.gradientmap,ce.fog,ce.lights,{emissive:{value:new Ye(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:un([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,ce.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:un([ce.points,ce.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:un([ce.common,ce.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:un([ce.common,ce.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:un([ce.common,ce.bumpmap,ce.normalmap,ce.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:un([ce.sprite,ce.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:un([ce.common,ce.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:un([ce.lights,ce.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};ii.physical={uniforms:un([ii.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Po={r:0,b:0,g:0},xr=new Pn,ty=new ot;function ny(n,e,t,i,r,s,a){const o=new Ye(0);let c=s===!0?0:1,u,d,l=null,f=0,m=null;function _(v){let y=v.isScene===!0?v.background:null;return y&&y.isTexture&&(y=(v.backgroundBlurriness>0?t:e).get(y)),y}function g(v){let y=!1;const T=_(v);T===null?h(o,c):T&&T.isColor&&(h(T,1),y=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(v,y){const T=_(y);T&&(T.isCubeTexture||T.mapping===yc)?(d===void 0&&(d=new ne(new Je(1,1,1),new ar({name:"BackgroundCubeMaterial",uniforms:Ws(ii.backgroundCube.uniforms),vertexShader:ii.backgroundCube.vertexShader,fragmentShader:ii.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),xr.copy(y.backgroundRotation),xr.x*=-1,xr.y*=-1,xr.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(xr.y*=-1,xr.z*=-1),d.material.uniforms.envMap.value=T,d.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(ty.makeRotationFromEuler(xr)),d.material.toneMapped=st.getTransfer(T.colorSpace)!==mt,(l!==T||f!==T.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,l=T,f=T.version,m=n.toneMapping),d.layers.enableAll(),v.unshift(d,d.geometry,d.material,0,0,null)):T&&T.isTexture&&(u===void 0&&(u=new ne(new Qa(2,2),new ar({name:"BackgroundMaterial",uniforms:Ws(ii.background.uniforms),vertexShader:ii.background.vertexShader,fragmentShader:ii.background.fragmentShader,side:sr,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=T,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.toneMapped=st.getTransfer(T.colorSpace)!==mt,T.matrixAutoUpdate===!0&&T.updateMatrix(),u.material.uniforms.uvTransform.value.copy(T.matrix),(l!==T||f!==T.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,l=T,f=T.version,m=n.toneMapping),u.layers.enableAll(),v.unshift(u,u.geometry,u.material,0,0,null))}function h(v,y){v.getRGB(Po,Hm(n)),i.buffers.color.setClear(Po.r,Po.g,Po.b,y,a)}function x(){d!==void 0&&(d.geometry.dispose(),d.material.dispose()),u!==void 0&&(u.geometry.dispose(),u.material.dispose())}return{getClearColor:function(){return o},setClearColor:function(v,y=1){o.set(v),c=y,h(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,h(o,c)},render:g,addToRenderList:p,dispose:x}}function iy(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(E,I,F,O,B){let X=!1;const G=l(O,F,I);s!==G&&(s=G,u(s.object)),X=m(E,O,F,B),X&&_(E,O,F,B),B!==null&&e.update(B,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(E,I,F,O),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return n.createVertexArray()}function u(E){return n.bindVertexArray(E)}function d(E){return n.deleteVertexArray(E)}function l(E,I,F){const O=F.wireframe===!0;let B=i[E.id];B===void 0&&(B={},i[E.id]=B);let X=B[I.id];X===void 0&&(X={},B[I.id]=X);let G=X[O];return G===void 0&&(G=f(c()),X[O]=G),G}function f(E){const I=[],F=[],O=[];for(let B=0;B<t;B++)I[B]=0,F[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:F,attributeDivisors:O,object:E,attributes:{},index:null}}function m(E,I,F,O){const B=s.attributes,X=I.attributes;let G=0;const K=F.getAttributes();for(const z in K)if(K[z].location>=0){const oe=B[z];let le=X[z];if(le===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(le=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(le=E.instanceColor)),oe===void 0||oe.attribute!==le||le&&oe.data!==le.data)return!0;G++}return s.attributesNum!==G||s.index!==O}function _(E,I,F,O){const B={},X=I.attributes;let G=0;const K=F.getAttributes();for(const z in K)if(K[z].location>=0){let oe=X[z];oe===void 0&&(z==="instanceMatrix"&&E.instanceMatrix&&(oe=E.instanceMatrix),z==="instanceColor"&&E.instanceColor&&(oe=E.instanceColor));const le={};le.attribute=oe,oe&&oe.data&&(le.data=oe.data),B[z]=le,G++}s.attributes=B,s.attributesNum=G,s.index=O}function g(){const E=s.newAttributes;for(let I=0,F=E.length;I<F;I++)E[I]=0}function p(E){h(E,0)}function h(E,I){const F=s.newAttributes,O=s.enabledAttributes,B=s.attributeDivisors;F[E]=1,O[E]===0&&(n.enableVertexAttribArray(E),O[E]=1),B[E]!==I&&(n.vertexAttribDivisor(E,I),B[E]=I)}function x(){const E=s.newAttributes,I=s.enabledAttributes;for(let F=0,O=I.length;F<O;F++)I[F]!==E[F]&&(n.disableVertexAttribArray(F),I[F]=0)}function v(E,I,F,O,B,X,G){G===!0?n.vertexAttribIPointer(E,I,F,B,X):n.vertexAttribPointer(E,I,F,O,B,X)}function y(E,I,F,O){g();const B=O.attributes,X=F.getAttributes(),G=I.defaultAttributeValues;for(const K in X){const z=X[K];if(z.location>=0){let j=B[K];if(j===void 0&&(K==="instanceMatrix"&&E.instanceMatrix&&(j=E.instanceMatrix),K==="instanceColor"&&E.instanceColor&&(j=E.instanceColor)),j!==void 0){const oe=j.normalized,le=j.itemSize,Me=e.get(j);if(Me===void 0)continue;const ke=Me.buffer,$=Me.type,ee=Me.bytesPerElement,de=$===n.INT||$===n.UNSIGNED_INT||j.gpuType===ou;if(j.isInterleavedBufferAttribute){const se=j.data,be=se.stride,Ae=j.offset;if(se.isInstancedInterleavedBuffer){for(let Ne=0;Ne<z.locationSize;Ne++)h(z.location+Ne,se.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let Ne=0;Ne<z.locationSize;Ne++)p(z.location+Ne);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let Ne=0;Ne<z.locationSize;Ne++)v(z.location+Ne,le/z.locationSize,$,oe,be*ee,(Ae+le/z.locationSize*Ne)*ee,de)}else{if(j.isInstancedBufferAttribute){for(let se=0;se<z.locationSize;se++)h(z.location+se,j.meshPerAttribute);E.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let se=0;se<z.locationSize;se++)p(z.location+se);n.bindBuffer(n.ARRAY_BUFFER,ke);for(let se=0;se<z.locationSize;se++)v(z.location+se,le/z.locationSize,$,oe,le*ee,le/z.locationSize*se*ee,de)}}else if(G!==void 0){const oe=G[K];if(oe!==void 0)switch(oe.length){case 2:n.vertexAttrib2fv(z.location,oe);break;case 3:n.vertexAttrib3fv(z.location,oe);break;case 4:n.vertexAttrib4fv(z.location,oe);break;default:n.vertexAttrib1fv(z.location,oe)}}}}x()}function T(){R();for(const E in i){const I=i[E];for(const F in I){const O=I[F];for(const B in O)d(O[B].object),delete O[B];delete I[F]}delete i[E]}}function w(E){if(i[E.id]===void 0)return;const I=i[E.id];for(const F in I){const O=I[F];for(const B in O)d(O[B].object),delete O[B];delete I[F]}delete i[E.id]}function A(E){for(const I in i){const F=i[I];if(F[E.id]===void 0)continue;const O=F[E.id];for(const B in O)d(O[B].object),delete O[B];delete F[E.id]}}function R(){b(),a=!0,s!==r&&(s=r,u(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:T,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:g,enableAttribute:p,disableUnusedAttributes:x}}function ry(n,e,t){let i;function r(u){i=u}function s(u,d){n.drawArrays(i,u,d),t.update(d,i,1)}function a(u,d,l){l!==0&&(n.drawArraysInstanced(i,u,d,l),t.update(d,i,l))}function o(u,d,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,d,0,l);let m=0;for(let _=0;_<l;_++)m+=d[_];t.update(m,i,1)}function c(u,d,l,f){if(l===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<u.length;_++)a(u[_],d[_],f[_]);else{m.multiDrawArraysInstancedWEBGL(i,u,0,d,0,f,0,l);let _=0;for(let g=0;g<l;g++)_+=d[g]*f[g];t.update(_,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function sy(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==Kn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const R=A===Ka&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Li&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ai&&!R)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const d=c(u);d!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const l=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),v=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=_>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:l,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:_,maxTextureSize:g,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:x,maxVaryings:v,maxFragmentUniforms:y,vertexTextures:T,maxSamples:w}}function ay(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Ei,o=new He,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,f){const m=l.length!==0||f||i!==0||r;return r=f,i=l.length,m},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(l,f){t=d(l,f,0)},this.setState=function(l,f,m){const _=l.clippingPlanes,g=l.clipIntersection,p=l.clipShadows,h=n.get(l);if(!r||_===null||_.length===0||s&&!p)s?d(null):u();else{const x=s?0:i,v=x*4;let y=h.clippingState||null;c.value=y,y=d(_,f,v,m);for(let T=0;T!==v;++T)y[T]=t[T];h.clippingState=y,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(l,f,m,_){const g=l!==null?l.length:0;let p=null;if(g!==0){if(p=c.value,_!==!0||p===null){const h=m+g*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(p===null||p.length<h)&&(p=new Float32Array(h));for(let v=0,y=m;v!==g;++v,y+=4)a.copy(l[v]).applyMatrix4(x,o),a.normal.toArray(p,y),p[y+3]=a.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=g,e.numIntersection=0,p}}function oy(n){let e=new WeakMap;function t(a,o){return o===ed?a.mapping=Bs:o===td&&(a.mapping=zs),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===ed||o===td)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const u=new n0(c.height);return u.fromEquirectangularTexture(n,a),e.set(a,u),a.addEventListener("dispose",r),t(u.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Ms=4,Xf=[.125,.215,.35,.446,.526,.582],Rr=20,pl=new Ym,Yf=new Ye;let _l=null,gl=0,xl=0,vl=!1;const Er=(1+Math.sqrt(5))/2,ds=1/Er,qf=[new P(-Er,ds,0),new P(Er,ds,0),new P(-ds,0,Er),new P(ds,0,Er),new P(0,Er,-ds),new P(0,Er,ds),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class Kf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){_l=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_l,gl,xl),this._renderer.xr.enabled=vl,e.scissorTest=!1,Do(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Bs||e.mapping===zs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_l=this._renderer.getRenderTarget(),gl=this._renderer.getActiveCubeFace(),xl=this._renderer.getActiveMipmapLevel(),vl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:Ka,format:Kn,colorSpace:Vs,depthBuffer:!1},r=Zf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zf(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=cy(s)),this._blurMaterial=ly(s,e,t)}return r}_compileMaterial(e){const t=new ne(this._lodPlanes[0],e);this._renderer.compile(t,pl)}_sceneToCubeUV(e,t,i,r){const o=new Nn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,l=d.autoClear,f=d.toneMapping;d.getClearColor(Yf),d.toneMapping=tr,d.autoClear=!1;const m=new yt({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),_=new ne(new Je,m);let g=!1;const p=e.background;p?p.isColor&&(m.color.copy(p),e.background=null,g=!0):(m.color.copy(Yf),g=!0);for(let h=0;h<6;h++){const x=h%3;x===0?(o.up.set(0,c[h],0),o.lookAt(u[h],0,0)):x===1?(o.up.set(0,0,c[h]),o.lookAt(0,u[h],0)):(o.up.set(0,c[h],0),o.lookAt(0,0,u[h]));const v=this._cubeSize;Do(r,x*v,h>2?v:0,v,v),d.setRenderTarget(r),g&&d.render(_,o),d.render(e,o)}_.geometry.dispose(),_.material.dispose(),d.toneMapping=f,d.autoClear=l,e.background=p}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Bs||e.mapping===zs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jf());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new ne(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Do(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,pl)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=qf[(r-s-1)%qf.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,l=new ne(this._lodPlanes[r],u),f=u.uniforms,m=this._sizeLods[i]-1,_=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*Rr-1),g=s/_,p=isFinite(s)?1+Math.floor(d*g):Rr;p>Rr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Rr}`);const h=[];let x=0;for(let A=0;A<Rr;++A){const R=A/g,b=Math.exp(-R*R/2);h.push(b),A===0?x+=b:A<p&&(x+=2*b)}for(let A=0;A<h.length;A++)h[A]=h[A]/x;f.envMap.value=e.texture,f.samples.value=p,f.weights.value=h,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:v}=this;f.dTheta.value=_,f.mipInt.value=v-i;const y=this._sizeLods[r],T=3*y*(r>v-Ms?r-v+Ms:0),w=4*(this._cubeSize-y);Do(t,T,w,3*y,2*y),c.setRenderTarget(t),c.render(l,pl)}}function cy(n){const e=[],t=[],i=[];let r=n;const s=n-Ms+1+Xf.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Ms?c=Xf[a-n+Ms-1]:a===0&&(c=0),i.push(c);const u=1/(o-2),d=-u,l=1+u,f=[d,d,l,d,l,l,d,d,l,l,d,l],m=6,_=6,g=3,p=2,h=1,x=new Float32Array(g*_*m),v=new Float32Array(p*_*m),y=new Float32Array(h*_*m);for(let w=0;w<m;w++){const A=w%3*2/3-1,R=w>2?0:-1,b=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];x.set(b,g*_*w),v.set(f,p*_*w);const E=[w,w,w,w,w,w];y.set(E,h*_*w)}const T=new Wt;T.setAttribute("position",new On(x,g)),T.setAttribute("uv",new On(v,p)),T.setAttribute("faceIndex",new On(y,h)),e.push(T),r>Ms&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Zf(n,e,t){const i=new zr(n,e,t);return i.texture.mapping=yc,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Do(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ly(n,e,t){const i=new Float32Array(Rr),r=new P(0,1,0);return new ar({name:"SphericalGaussianBlur",defines:{n:Rr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:bu(),fragmentShader:`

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
		`,blending:er,depthTest:!1,depthWrite:!1})}function jf(){return new ar({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bu(),fragmentShader:`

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
		`,blending:er,depthTest:!1,depthWrite:!1})}function Qf(){return new ar({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bu(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:er,depthTest:!1,depthWrite:!1})}function bu(){return`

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
	`}function dy(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,u=c===ed||c===td,d=c===Bs||c===zs;if(u||d){let l=e.get(o);const f=l!==void 0?l.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Kf(n)),l=u?t.fromEquirectangular(o,l):t.fromCubemap(o,l),l.texture.pmremVersion=o.pmremVersion,e.set(o,l),l.texture;if(l!==void 0)return l.texture;{const m=o.image;return u&&m&&m.height>0||d&&m&&r(m)?(t===null&&(t=new Kf(n)),l=u?t.fromEquirectangular(o):t.fromCubemap(o),l.texture.pmremVersion=o.pmremVersion,e.set(o,l),o.addEventListener("dispose",s),l.texture):null}}}return o}function r(o){let c=0;const u=6;for(let d=0;d<u;d++)o[d]!==void 0&&c++;return c===u}function s(o){const c=o.target;c.removeEventListener("dispose",s);const u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function uy(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&ps("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function fy(n,e,t,i){const r={},s=new WeakMap;function a(l){const f=l.target;f.index!==null&&e.remove(f.index);for(const _ in f.attributes)e.remove(f.attributes[_]);f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(l,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function c(l){const f=l.attributes;for(const m in f)e.update(f[m],n.ARRAY_BUFFER)}function u(l){const f=[],m=l.index,_=l.attributes.position;let g=0;if(m!==null){const x=m.array;g=m.version;for(let v=0,y=x.length;v<y;v+=3){const T=x[v+0],w=x[v+1],A=x[v+2];f.push(T,w,w,A,A,T)}}else if(_!==void 0){const x=_.array;g=_.version;for(let v=0,y=x.length/3-1;v<y;v+=3){const T=v+0,w=v+1,A=v+2;f.push(T,w,w,A,A,T)}}else return;const p=new(Nm(f)?zm:Bm)(f,1);p.version=g;const h=s.get(l);h&&e.remove(h),s.set(l,p)}function d(l){const f=s.get(l);if(f){const m=l.index;m!==null&&f.version<m.version&&u(l)}else u(l);return s.get(l)}return{get:o,update:c,getWireframeAttribute:d}}function hy(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,m){n.drawElements(i,m,s,f*a),t.update(m,i,1)}function u(f,m,_){_!==0&&(n.drawElementsInstanced(i,m,s,f*a,_),t.update(m,i,_))}function d(f,m,_){if(_===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,_);let p=0;for(let h=0;h<_;h++)p+=m[h];t.update(p,i,1)}function l(f,m,_,g){if(_===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<f.length;h++)u(f[h]/a,m[h],g[h]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,g,0,_);let h=0;for(let x=0;x<_;x++)h+=m[x]*g[x];t.update(h,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=l}function my(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function py(n,e,t){const i=new WeakMap,r=new kt;function s(a,o,c){const u=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,l=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==l){let b=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],h=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let y=o.attributes.position.count*v,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const w=new Float32Array(y*T*4*l),A=new Fm(w,y,T,l);A.type=ai,A.needsUpdate=!0;const R=v*4;for(let E=0;E<l;E++){const I=p[E],F=h[E],O=x[E],B=y*T*4*E;for(let X=0;X<I.count;X++){const G=X*R;m===!0&&(r.fromBufferAttribute(I,X),w[B+G+0]=r.x,w[B+G+1]=r.y,w[B+G+2]=r.z,w[B+G+3]=0),_===!0&&(r.fromBufferAttribute(F,X),w[B+G+4]=r.x,w[B+G+5]=r.y,w[B+G+6]=r.z,w[B+G+7]=0),g===!0&&(r.fromBufferAttribute(O,X),w[B+G+8]=r.x,w[B+G+9]=r.y,w[B+G+10]=r.z,w[B+G+11]=O.itemSize===4?r.w:1)}}f={count:l,texture:A,size:new Xe(y,T)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let g=0;g<u.length;g++)m+=u[g];const _=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",u)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function _y(n,e,t,i){let r=new WeakMap;function s(c){const u=i.render.frame,d=c.geometry,l=e.get(c,d);if(r.get(l)!==u&&(e.update(l),r.set(l,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return l}function a(){r=new WeakMap}function o(c){const u=c.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:a}}const Zm=new cn,Jf=new Wm(1,1),jm=new Fm,Qm=new zg,Jm=new Vm,eh=[],th=[],nh=new Float32Array(16),ih=new Float32Array(9),rh=new Float32Array(4);function ea(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=eh[r];if(s===void 0&&(s=new Float32Array(r),eh[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function $t(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Xt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Mc(n,e){let t=th[e];t===void 0&&(t=new Int32Array(e),th[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function gy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2fv(this.addr,e),Xt(t,e)}}function vy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;n.uniform3fv(this.addr,e),Xt(t,e)}}function yy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4fv(this.addr,e),Xt(t,e)}}function by(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Xt(t,e)}else{if($t(t,i))return;rh.set(i),n.uniformMatrix2fv(this.addr,!1,rh),Xt(t,i)}}function Ey(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Xt(t,e)}else{if($t(t,i))return;ih.set(i),n.uniformMatrix3fv(this.addr,!1,ih),Xt(t,i)}}function My(n,e){const t=this.cache,i=e.elements;if(i===void 0){if($t(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Xt(t,e)}else{if($t(t,i))return;nh.set(i),n.uniformMatrix4fv(this.addr,!1,nh),Xt(t,i)}}function Sy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function wy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2iv(this.addr,e),Xt(t,e)}}function Ty(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3iv(this.addr,e),Xt(t,e)}}function Ay(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4iv(this.addr,e),Xt(t,e)}}function Cy(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ry(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;n.uniform2uiv(this.addr,e),Xt(t,e)}}function Iy(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;n.uniform3uiv(this.addr,e),Xt(t,e)}}function Py(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;n.uniform4uiv(this.addr,e),Xt(t,e)}}function Dy(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Jf.compareFunction=km,s=Jf):s=Zm,t.setTexture2D(e||s,r)}function Ly(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Qm,r)}function ky(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Jm,r)}function Ny(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||jm,r)}function Uy(n){switch(n){case 5126:return gy;case 35664:return xy;case 35665:return vy;case 35666:return yy;case 35674:return by;case 35675:return Ey;case 35676:return My;case 5124:case 35670:return Sy;case 35667:case 35671:return wy;case 35668:case 35672:return Ty;case 35669:case 35673:return Ay;case 5125:return Cy;case 36294:return Ry;case 36295:return Iy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Dy;case 35679:case 36299:case 36307:return Ly;case 35680:case 36300:case 36308:case 36293:return ky;case 36289:case 36303:case 36311:case 36292:return Ny}}function Fy(n,e){n.uniform1fv(this.addr,e)}function Oy(n,e){const t=ea(e,this.size,2);n.uniform2fv(this.addr,t)}function By(n,e){const t=ea(e,this.size,3);n.uniform3fv(this.addr,t)}function zy(n,e){const t=ea(e,this.size,4);n.uniform4fv(this.addr,t)}function Hy(n,e){const t=ea(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Gy(n,e){const t=ea(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Vy(n,e){const t=ea(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Wy(n,e){n.uniform1iv(this.addr,e)}function $y(n,e){n.uniform2iv(this.addr,e)}function Xy(n,e){n.uniform3iv(this.addr,e)}function Yy(n,e){n.uniform4iv(this.addr,e)}function qy(n,e){n.uniform1uiv(this.addr,e)}function Ky(n,e){n.uniform2uiv(this.addr,e)}function Zy(n,e){n.uniform3uiv(this.addr,e)}function jy(n,e){n.uniform4uiv(this.addr,e)}function Qy(n,e,t){const i=this.cache,r=e.length,s=Mc(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Zm,s[a])}function Jy(n,e,t){const i=this.cache,r=e.length,s=Mc(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Qm,s[a])}function eb(n,e,t){const i=this.cache,r=e.length,s=Mc(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Jm,s[a])}function tb(n,e,t){const i=this.cache,r=e.length,s=Mc(t,r);$t(i,s)||(n.uniform1iv(this.addr,s),Xt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||jm,s[a])}function nb(n){switch(n){case 5126:return Fy;case 35664:return Oy;case 35665:return By;case 35666:return zy;case 35674:return Hy;case 35675:return Gy;case 35676:return Vy;case 5124:case 35670:return Wy;case 35667:case 35671:return $y;case 35668:case 35672:return Xy;case 35669:case 35673:return Yy;case 5125:return qy;case 36294:return Ky;case 36295:return Zy;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return Qy;case 35679:case 36299:case 36307:return Jy;case 35680:case 36300:case 36308:case 36293:return eb;case 36289:case 36303:case 36311:case 36292:return tb}}class ib{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Uy(t.type)}}class rb{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=nb(t.type)}}class sb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const yl=/(\w+)(\])?(\[|\.)?/g;function sh(n,e){n.seq.push(e),n.map[e.id]=e}function ab(n,e,t){const i=n.name,r=i.length;for(yl.lastIndex=0;;){const s=yl.exec(i),a=yl.lastIndex;let o=s[1];const c=s[2]==="]",u=s[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===r){sh(t,u===void 0?new ib(o,n,e):new rb(o,n,e));break}else{let l=t.map[o];l===void 0&&(l=new sb(o),sh(t,l)),t=l}}}class Qo{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);ab(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function ah(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const ob=37297;let cb=0;function lb(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const oh=new He;function db(n){st._getMatrix(oh,st.workingColorSpace,n);const e=`mat3( ${oh.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(n)){case ic:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function ch(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+lb(n.getShaderSource(e),a)}else return r}function ub(n,e){const t=db(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fb(n,e){let t;switch(e){case fg:t="Linear";break;case hg:t="Reinhard";break;case mg:t="Cineon";break;case pg:t="ACESFilmic";break;case gg:t="AgX";break;case xg:t="Neutral";break;case _g:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Lo=new P;function hb(){st.getLuminanceCoefficients(Lo);const n=Lo.x.toFixed(4),e=Lo.y.toFixed(4),t=Lo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ma).join(`
`)}function pb(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _b(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ma(n){return n!==""}function lh(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function dh(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const gb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ld(n){return n.replace(gb,vb)}const xb=new Map;function vb(n,e){let t=We[e];if(t===void 0){const i=xb.get(e);if(i!==void 0)t=We[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ld(t)}const yb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uh(n){return n.replace(yb,bb)}function bb(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fh(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Eb(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Em?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===$_?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bi&&(e="SHADOWMAP_TYPE_VSM"),e}function Mb(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bs:case zs:e="ENVMAP_TYPE_CUBE";break;case yc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Sb(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case zs:e="ENVMAP_MODE_REFRACTION";break}return e}function wb(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case au:e="ENVMAP_BLENDING_MULTIPLY";break;case dg:e="ENVMAP_BLENDING_MIX";break;case ug:e="ENVMAP_BLENDING_ADD";break}return e}function Tb(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function Ab(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Eb(t),u=Mb(t),d=Sb(t),l=wb(t),f=Tb(t),m=mb(t),_=pb(s),g=r.createProgram();let p,h,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ma).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_].filter(Ma).join(`
`),h.length>0&&(h+=`
`)):(p=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ma).join(`
`),h=[fh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,_,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+l:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==tr?"#define TONE_MAPPING":"",t.toneMapping!==tr?We.tonemapping_pars_fragment:"",t.toneMapping!==tr?fb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,ub("linearToOutputTexel",t.outputColorSpace),hb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ma).join(`
`)),a=Ld(a),a=lh(a,t),a=dh(a,t),o=Ld(o),o=lh(o,t),o=dh(o,t),a=uh(a),o=uh(o),t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===pf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);const v=x+p+a,y=x+h+o,T=ah(r,r.VERTEX_SHADER,v),w=ah(r,r.FRAGMENT_SHADER,y);r.attachShader(g,T),r.attachShader(g,w),t.index0AttributeName!==void 0?r.bindAttribLocation(g,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function A(I){if(n.debug.checkShaderErrors){const F=r.getProgramInfoLog(g).trim(),O=r.getShaderInfoLog(T).trim(),B=r.getShaderInfoLog(w).trim();let X=!0,G=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,g,T,w);else{const K=ch(r,T,"vertex"),z=ch(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+F+`
`+K+`
`+z)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||B==="")&&(G=!1);G&&(I.diagnostics={runnable:X,programLog:F,vertexShader:{log:O,prefix:p},fragmentShader:{log:B,prefix:h}})}r.deleteShader(T),r.deleteShader(w),R=new Qo(r,g),b=_b(r,g)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(g,ob)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=cb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=T,this.fragmentShader=w,this}let Cb=0;class Rb{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Ib(e),t.set(e,i)),i}}class Ib{constructor(e){this.id=Cb++,this.code=e,this.usedTimes=0}}function Pb(n,e,t,i,r,s,a){const o=new pu,c=new Rb,u=new Set,d=[],l=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return u.add(b),b===0?"uv":`uv${b}`}function p(b,E,I,F,O){const B=F.fog,X=O.geometry,G=b.isMeshStandardMaterial?F.environment:null,K=(b.isMeshStandardMaterial?t:e).get(b.envMap||G),z=K&&K.mapping===yc?K.image.height:null,j=_[b.type];b.precision!==null&&(m=r.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const oe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,le=oe!==void 0?oe.length:0;let Me=0;X.morphAttributes.position!==void 0&&(Me=1),X.morphAttributes.normal!==void 0&&(Me=2),X.morphAttributes.color!==void 0&&(Me=3);let ke,$,ee,de;if(j){const ft=ii[j];ke=ft.vertexShader,$=ft.fragmentShader}else ke=b.vertexShader,$=b.fragmentShader,c.update(b),ee=c.getVertexShaderID(b),de=c.getFragmentShaderID(b);const se=n.getRenderTarget(),be=n.state.buffers.depth.getReversed(),Ae=O.isInstancedMesh===!0,Ne=O.isBatchedMesh===!0,it=!!b.map,Be=!!b.matcap,at=!!K,D=!!b.aoMap,ln=!!b.lightMap,qe=!!b.bumpMap,Ke=!!b.normalMap,Se=!!b.displacementMap,bt=!!b.emissiveMap,we=!!b.metalnessMap,C=!!b.roughnessMap,M=b.anisotropy>0,H=b.clearcoat>0,Q=b.dispersion>0,te=b.iridescence>0,Z=b.sheen>0,Ee=b.transmission>0,he=M&&!!b.anisotropyMap,ge=H&&!!b.clearcoatMap,tt=H&&!!b.clearcoatNormalMap,re=H&&!!b.clearcoatRoughnessMap,xe=te&&!!b.iridescenceMap,Le=te&&!!b.iridescenceThicknessMap,Ue=Z&&!!b.sheenColorMap,ve=Z&&!!b.sheenRoughnessMap,Qe=!!b.specularMap,Ve=!!b.specularColorMap,gt=!!b.specularIntensityMap,L=Ee&&!!b.transmissionMap,ue=Ee&&!!b.thicknessMap,Y=!!b.gradientMap,J=!!b.alphaMap,pe=b.alphaTest>0,me=!!b.alphaHash,ze=!!b.extensions;let Rt=tr;b.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(Rt=n.toneMapping);const Qt={shaderID:j,shaderType:b.type,shaderName:b.name,vertexShader:ke,fragmentShader:$,defines:b.defines,customVertexShaderID:ee,customFragmentShaderID:de,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:Ne,batchingColor:Ne&&O._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&O.instanceColor!==null,instancingMorph:Ae&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?n.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:Vs,alphaToCoverage:!!b.alphaToCoverage,map:it,matcap:Be,envMap:at,envMapMode:at&&K.mapping,envMapCubeUVHeight:z,aoMap:D,lightMap:ln,bumpMap:qe,normalMap:Ke,displacementMap:f&&Se,emissiveMap:bt,normalMapObjectSpace:Ke&&b.normalMapType===Eg,normalMapTangentSpace:Ke&&b.normalMapType===Lm,metalnessMap:we,roughnessMap:C,anisotropy:M,anisotropyMap:he,clearcoat:H,clearcoatMap:ge,clearcoatNormalMap:tt,clearcoatRoughnessMap:re,dispersion:Q,iridescence:te,iridescenceMap:xe,iridescenceThicknessMap:Le,sheen:Z,sheenColorMap:Ue,sheenRoughnessMap:ve,specularMap:Qe,specularColorMap:Ve,specularIntensityMap:gt,transmission:Ee,transmissionMap:L,thicknessMap:ue,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Cs&&b.alphaToCoverage===!1,alphaMap:J,alphaTest:pe,alphaHash:me,combine:b.combine,mapUv:it&&g(b.map.channel),aoMapUv:D&&g(b.aoMap.channel),lightMapUv:ln&&g(b.lightMap.channel),bumpMapUv:qe&&g(b.bumpMap.channel),normalMapUv:Ke&&g(b.normalMap.channel),displacementMapUv:Se&&g(b.displacementMap.channel),emissiveMapUv:bt&&g(b.emissiveMap.channel),metalnessMapUv:we&&g(b.metalnessMap.channel),roughnessMapUv:C&&g(b.roughnessMap.channel),anisotropyMapUv:he&&g(b.anisotropyMap.channel),clearcoatMapUv:ge&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:tt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:xe&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:Le&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:ve&&g(b.sheenRoughnessMap.channel),specularMapUv:Qe&&g(b.specularMap.channel),specularColorMapUv:Ve&&g(b.specularColorMap.channel),specularIntensityMapUv:gt&&g(b.specularIntensityMap.channel),transmissionMapUv:L&&g(b.transmissionMap.channel),thicknessMapUv:ue&&g(b.thicknessMap.channel),alphaMapUv:J&&g(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Ke||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!X.attributes.uv&&(it||J),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:be,skinning:O.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:Me,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Rt,decodeVideoTexture:it&&b.map.isVideoTexture===!0&&st.getTransfer(b.map.colorSpace)===mt,decodeVideoTextureEmissive:bt&&b.emissiveMap.isVideoTexture===!0&&st.getTransfer(b.emissiveMap.colorSpace)===mt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Un,flipSided:b.side===En,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ze&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&b.extensions.multiDraw===!0||Ne)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Qt.vertexUv1s=u.has(1),Qt.vertexUv2s=u.has(2),Qt.vertexUv3s=u.has(3),u.clear(),Qt}function h(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const I in b.defines)E.push(I),E.push(b.defines[I]);return b.isRawShaderMaterial===!1&&(x(E,b),v(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function x(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function v(b,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const E=_[b.type];let I;if(E){const F=ii[E];I=Qg.clone(F.uniforms)}else I=b.uniforms;return I}function T(b,E){let I;for(let F=0,O=d.length;F<O;F++){const B=d[F];if(B.cacheKey===E){I=B,++I.usedTimes;break}}return I===void 0&&(I=new Ab(n,E,b,s),d.push(I)),I}function w(b){if(--b.usedTimes===0){const E=d.indexOf(b);d[E]=d[d.length-1],d.pop(),b.destroy()}}function A(b){c.remove(b)}function R(){c.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:d,dispose:R}}function Db(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Lb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function hh(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function mh(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(l,f,m,_,g,p){let h=n[e];return h===void 0?(h={id:l.id,object:l,geometry:f,material:m,groupOrder:_,renderOrder:l.renderOrder,z:g,group:p},n[e]=h):(h.id=l.id,h.object=l,h.geometry=f,h.material=m,h.groupOrder=_,h.renderOrder=l.renderOrder,h.z=g,h.group=p),e++,h}function o(l,f,m,_,g,p){const h=a(l,f,m,_,g,p);m.transmission>0?i.push(h):m.transparent===!0?r.push(h):t.push(h)}function c(l,f,m,_,g,p){const h=a(l,f,m,_,g,p);m.transmission>0?i.unshift(h):m.transparent===!0?r.unshift(h):t.unshift(h)}function u(l,f){t.length>1&&t.sort(l||Lb),i.length>1&&i.sort(f||hh),r.length>1&&r.sort(f||hh)}function d(){for(let l=e,f=n.length;l<f;l++){const m=n[l];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:d,sort:u}}function kb(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new mh,n.set(i,[a])):r>=s.length?(a=new mh,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Nb(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Ye};break;case"SpotLight":t={position:new P,direction:new P,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function Ub(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Fb=0;function Ob(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Bb(n){const e=new Nb,t=Ub(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new P);const r=new P,s=new ot,a=new ot;function o(u){let d=0,l=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,_=0,g=0,p=0,h=0,x=0,v=0,y=0,T=0,w=0,A=0;u.sort(Ob);for(let b=0,E=u.length;b<E;b++){const I=u[b],F=I.color,O=I.intensity,B=I.distance,X=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=F.r*O,l+=F.g*O,f+=F.b*O;else if(I.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(I.sh.coefficients[G],O);A++}else if(I.isDirectionalLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const K=I.shadow,z=t.get(I);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,i.directionalShadow[m]=z,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=I.shadow.matrix,x++}i.directional[m]=G,m++}else if(I.isSpotLight){const G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(F).multiplyScalar(O),G.distance=B,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,i.spot[g]=G;const K=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,K.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[g]=K.matrix,I.castShadow){const z=t.get(I);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,i.spotShadow[g]=z,i.spotShadowMap[g]=X,y++}g++}else if(I.isRectAreaLight){const G=e.get(I);G.color.copy(F).multiplyScalar(O),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),i.rectArea[p]=G,p++}else if(I.isPointLight){const G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){const K=I.shadow,z=t.get(I);z.shadowIntensity=K.intensity,z.shadowBias=K.bias,z.shadowNormalBias=K.normalBias,z.shadowRadius=K.radius,z.shadowMapSize=K.mapSize,z.shadowCameraNear=K.camera.near,z.shadowCameraFar=K.camera.far,i.pointShadow[_]=z,i.pointShadowMap[_]=X,i.pointShadowMatrix[_]=I.shadow.matrix,v++}i.point[_]=G,_++}else if(I.isHemisphereLight){const G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(O),G.groundColor.copy(I.groundColor).multiplyScalar(O),i.hemi[h]=G,h++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ce.LTC_FLOAT_1,i.rectAreaLTC2=ce.LTC_FLOAT_2):(i.rectAreaLTC1=ce.LTC_HALF_1,i.rectAreaLTC2=ce.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=l,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==m||R.pointLength!==_||R.spotLength!==g||R.rectAreaLength!==p||R.hemiLength!==h||R.numDirectionalShadows!==x||R.numPointShadows!==v||R.numSpotShadows!==y||R.numSpotMaps!==T||R.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=g,i.rectArea.length=p,i.point.length=_,i.hemi.length=h,i.directionalShadow.length=x,i.directionalShadowMap.length=x,i.pointShadow.length=v,i.pointShadowMap.length=v,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=x,i.pointShadowMatrix.length=v,i.spotLightMatrix.length=y+T-w,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,R.directionalLength=m,R.pointLength=_,R.spotLength=g,R.rectAreaLength=p,R.hemiLength=h,R.numDirectionalShadows=x,R.numPointShadows=v,R.numSpotShadows=y,R.numSpotMaps=T,R.numLightProbes=A,i.version=Fb++)}function c(u,d){let l=0,f=0,m=0,_=0,g=0;const p=d.matrixWorldInverse;for(let h=0,x=u.length;h<x;h++){const v=u[h];if(v.isDirectionalLight){const y=i.directional[l];y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),l++}else if(v.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(v.matrixWorld),r.setFromMatrixPosition(v.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(p),m++}else if(v.isRectAreaLight){const y=i.rectArea[_];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),a.identity(),s.copy(v.matrixWorld),s.premultiply(p),a.extractRotation(s),y.halfWidth.set(v.width*.5,0,0),y.halfHeight.set(0,v.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(v.matrixWorld),y.position.applyMatrix4(p),f++}else if(v.isHemisphereLight){const y=i.hemi[g];y.direction.setFromMatrixPosition(v.matrixWorld),y.direction.transformDirection(p),g++}}}return{setup:o,setupView:c,state:i}}function ph(n){const e=new Bb(n),t=[],i=[];function r(d){u.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function zb(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new ph(n),e.set(r,[o])):s>=a.length?(o=new ph(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gb=`uniform sampler2D shadow_pass;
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
}`;function Vb(n,e,t){let i=new _u;const r=new Xe,s=new Xe,a=new kt,o=new d0({depthPacking:bg}),c=new u0,u={},d=t.maxTextureSize,l={[sr]:En,[En]:sr,[Un]:Un},f=new ar({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xe},radius:{value:4}},vertexShader:Hb,fragmentShader:Gb}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const _=new Wt;_.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new ne(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Em;let h=this.type;this.render=function(w,A,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;const b=n.getRenderTarget(),E=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),F=n.state;F.setBlending(er),F.buffers.color.setClear(1,1,1,1),F.buffers.depth.setTest(!0),F.setScissorTest(!1);const O=h!==bi&&this.type===bi,B=h===bi&&this.type!==bi;for(let X=0,G=w.length;X<G;X++){const K=w[X],z=K.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);const j=z.getFrameExtents();if(r.multiply(j),s.copy(z.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/j.x),r.x=s.x*j.x,z.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/j.y),r.y=s.y*j.y,z.mapSize.y=s.y)),z.map===null||O===!0||B===!0){const le=this.type!==bi?{minFilter:_n,magFilter:_n}:{};z.map!==null&&z.map.dispose(),z.map=new zr(r.x,r.y,le),z.map.texture.name=K.name+".shadowMap",z.camera.updateProjectionMatrix()}n.setRenderTarget(z.map),n.clear();const oe=z.getViewportCount();for(let le=0;le<oe;le++){const Me=z.getViewport(le);a.set(s.x*Me.x,s.y*Me.y,s.x*Me.z,s.y*Me.w),F.viewport(a),z.updateMatrices(K,le),i=z.getFrustum(),y(A,R,z.camera,K,this.type)}z.isPointLightShadow!==!0&&this.type===bi&&x(z,R),z.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(b,E,I)};function x(w,A){const R=e.update(g);f.defines.VSM_SAMPLES!==w.blurSamples&&(f.defines.VSM_SAMPLES=w.blurSamples,m.defines.VSM_SAMPLES=w.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new zr(r.x,r.y)),f.uniforms.shadow_pass.value=w.map.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,R,f,g,null),m.uniforms.shadow_pass.value=w.mapPass.texture,m.uniforms.resolution.value=w.mapSize,m.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,R,m,g,null)}function v(w,A,R,b){let E=null;const I=R.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)E=I;else if(E=R.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const F=E.uuid,O=A.uuid;let B=u[F];B===void 0&&(B={},u[F]=B);let X=B[O];X===void 0&&(X=E.clone(),B[O]=X,A.addEventListener("dispose",T)),E=X}if(E.visible=A.visible,E.wireframe=A.wireframe,b===bi?E.side=A.shadowSide!==null?A.shadowSide:A.side:E.side=A.shadowSide!==null?A.shadowSide:l[A.side],E.alphaMap=A.alphaMap,E.alphaTest=A.alphaTest,E.map=A.map,E.clipShadows=A.clipShadows,E.clippingPlanes=A.clippingPlanes,E.clipIntersection=A.clipIntersection,E.displacementMap=A.displacementMap,E.displacementScale=A.displacementScale,E.displacementBias=A.displacementBias,E.wireframeLinewidth=A.wireframeLinewidth,E.linewidth=A.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const F=n.properties.get(E);F.light=R}return E}function y(w,A,R,b,E){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&E===bi)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,w.matrixWorld);const O=e.update(w),B=w.material;if(Array.isArray(B)){const X=O.groups;for(let G=0,K=X.length;G<K;G++){const z=X[G],j=B[z.materialIndex];if(j&&j.visible){const oe=v(w,j,b,E);w.onBeforeShadow(n,w,A,R,O,oe,z),n.renderBufferDirect(R,null,O,oe,w,z),w.onAfterShadow(n,w,A,R,O,oe,z)}}}else if(B.visible){const X=v(w,B,b,E);w.onBeforeShadow(n,w,A,R,O,X,null),n.renderBufferDirect(R,null,O,X,w,null),w.onAfterShadow(n,w,A,R,O,X,null)}}const F=w.children;for(let O=0,B=F.length;O<B;O++)y(F[O],A,R,b,E)}function T(w){w.target.removeEventListener("dispose",T);for(const R in u){const b=u[R],E=w.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}const Wb={[Yl]:ql,[Kl]:Ql,[Zl]:Jl,[Os]:jl,[ql]:Yl,[Ql]:Kl,[Jl]:Zl,[jl]:Os};function $b(n,e){function t(){let L=!1;const ue=new kt;let Y=null;const J=new kt(0,0,0,0);return{setMask:function(pe){Y!==pe&&!L&&(n.colorMask(pe,pe,pe,pe),Y=pe)},setLocked:function(pe){L=pe},setClear:function(pe,me,ze,Rt,Qt){Qt===!0&&(pe*=Rt,me*=Rt,ze*=Rt),ue.set(pe,me,ze,Rt),J.equals(ue)===!1&&(n.clearColor(pe,me,ze,Rt),J.copy(ue))},reset:function(){L=!1,Y=null,J.set(-1,0,0,0)}}}function i(){let L=!1,ue=!1,Y=null,J=null,pe=null;return{setReversed:function(me){if(ue!==me){const ze=e.get("EXT_clip_control");ue?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT);const Rt=pe;pe=null,this.setClear(Rt)}ue=me},getReversed:function(){return ue},setTest:function(me){me?se(n.DEPTH_TEST):be(n.DEPTH_TEST)},setMask:function(me){Y!==me&&!L&&(n.depthMask(me),Y=me)},setFunc:function(me){if(ue&&(me=Wb[me]),J!==me){switch(me){case Yl:n.depthFunc(n.NEVER);break;case ql:n.depthFunc(n.ALWAYS);break;case Kl:n.depthFunc(n.LESS);break;case Os:n.depthFunc(n.LEQUAL);break;case Zl:n.depthFunc(n.EQUAL);break;case jl:n.depthFunc(n.GEQUAL);break;case Ql:n.depthFunc(n.GREATER);break;case Jl:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=me}},setLocked:function(me){L=me},setClear:function(me){pe!==me&&(ue&&(me=1-me),n.clearDepth(me),pe=me)},reset:function(){L=!1,Y=null,J=null,pe=null,ue=!1}}}function r(){let L=!1,ue=null,Y=null,J=null,pe=null,me=null,ze=null,Rt=null,Qt=null;return{setTest:function(ft){L||(ft?se(n.STENCIL_TEST):be(n.STENCIL_TEST))},setMask:function(ft){ue!==ft&&!L&&(n.stencilMask(ft),ue=ft)},setFunc:function(ft,Hn,mi){(Y!==ft||J!==Hn||pe!==mi)&&(n.stencilFunc(ft,Hn,mi),Y=ft,J=Hn,pe=mi)},setOp:function(ft,Hn,mi){(me!==ft||ze!==Hn||Rt!==mi)&&(n.stencilOp(ft,Hn,mi),me=ft,ze=Hn,Rt=mi)},setLocked:function(ft){L=ft},setClear:function(ft){Qt!==ft&&(n.clearStencil(ft),Qt=ft)},reset:function(){L=!1,ue=null,Y=null,J=null,pe=null,me=null,ze=null,Rt=null,Qt=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,u=new WeakMap;let d={},l={},f=new WeakMap,m=[],_=null,g=!1,p=null,h=null,x=null,v=null,y=null,T=null,w=null,A=new Ye(0,0,0),R=0,b=!1,E=null,I=null,F=null,O=null,B=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const z=n.getParameter(n.VERSION);z.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(z)[1]),G=K>=1):z.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),G=K>=2);let j=null,oe={};const le=n.getParameter(n.SCISSOR_BOX),Me=n.getParameter(n.VIEWPORT),ke=new kt().fromArray(le),$=new kt().fromArray(Me);function ee(L,ue,Y,J){const pe=new Uint8Array(4),me=n.createTexture();n.bindTexture(L,me),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ze=0;ze<Y;ze++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(ue,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,pe):n.texImage2D(ue+ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pe);return me}const de={};de[n.TEXTURE_2D]=ee(n.TEXTURE_2D,n.TEXTURE_2D,1),de[n.TEXTURE_CUBE_MAP]=ee(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[n.TEXTURE_2D_ARRAY]=ee(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),de[n.TEXTURE_3D]=ee(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),se(n.DEPTH_TEST),a.setFunc(Os),qe(!1),Ke(lf),se(n.CULL_FACE),D(er);function se(L){d[L]!==!0&&(n.enable(L),d[L]=!0)}function be(L){d[L]!==!1&&(n.disable(L),d[L]=!1)}function Ae(L,ue){return l[L]!==ue?(n.bindFramebuffer(L,ue),l[L]=ue,L===n.DRAW_FRAMEBUFFER&&(l[n.FRAMEBUFFER]=ue),L===n.FRAMEBUFFER&&(l[n.DRAW_FRAMEBUFFER]=ue),!0):!1}function Ne(L,ue){let Y=m,J=!1;if(L){Y=f.get(ue),Y===void 0&&(Y=[],f.set(ue,Y));const pe=L.textures;if(Y.length!==pe.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let me=0,ze=pe.length;me<ze;me++)Y[me]=n.COLOR_ATTACHMENT0+me;Y.length=pe.length,J=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,J=!0);J&&n.drawBuffers(Y)}function it(L){return _!==L?(n.useProgram(L),_=L,!0):!1}const Be={[Ar]:n.FUNC_ADD,[Y_]:n.FUNC_SUBTRACT,[q_]:n.FUNC_REVERSE_SUBTRACT};Be[K_]=n.MIN,Be[Z_]=n.MAX;const at={[j_]:n.ZERO,[Q_]:n.ONE,[J_]:n.SRC_COLOR,[$l]:n.SRC_ALPHA,[sg]:n.SRC_ALPHA_SATURATE,[ig]:n.DST_COLOR,[tg]:n.DST_ALPHA,[eg]:n.ONE_MINUS_SRC_COLOR,[Xl]:n.ONE_MINUS_SRC_ALPHA,[rg]:n.ONE_MINUS_DST_COLOR,[ng]:n.ONE_MINUS_DST_ALPHA,[ag]:n.CONSTANT_COLOR,[og]:n.ONE_MINUS_CONSTANT_COLOR,[cg]:n.CONSTANT_ALPHA,[lg]:n.ONE_MINUS_CONSTANT_ALPHA};function D(L,ue,Y,J,pe,me,ze,Rt,Qt,ft){if(L===er){g===!0&&(be(n.BLEND),g=!1);return}if(g===!1&&(se(n.BLEND),g=!0),L!==X_){if(L!==p||ft!==b){if((h!==Ar||y!==Ar)&&(n.blendEquation(n.FUNC_ADD),h=Ar,y=Ar),ft)switch(L){case Cs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case df:n.blendFunc(n.ONE,n.ONE);break;case uf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ff:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Cs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case df:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case uf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ff:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}x=null,v=null,T=null,w=null,A.set(0,0,0),R=0,p=L,b=ft}return}pe=pe||ue,me=me||Y,ze=ze||J,(ue!==h||pe!==y)&&(n.blendEquationSeparate(Be[ue],Be[pe]),h=ue,y=pe),(Y!==x||J!==v||me!==T||ze!==w)&&(n.blendFuncSeparate(at[Y],at[J],at[me],at[ze]),x=Y,v=J,T=me,w=ze),(Rt.equals(A)===!1||Qt!==R)&&(n.blendColor(Rt.r,Rt.g,Rt.b,Qt),A.copy(Rt),R=Qt),p=L,b=!1}function ln(L,ue){L.side===Un?be(n.CULL_FACE):se(n.CULL_FACE);let Y=L.side===En;ue&&(Y=!Y),qe(Y),L.blending===Cs&&L.transparent===!1?D(er):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);const J=L.stencilWrite;o.setTest(J),J&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),bt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?se(n.SAMPLE_ALPHA_TO_COVERAGE):be(n.SAMPLE_ALPHA_TO_COVERAGE)}function qe(L){E!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),E=L)}function Ke(L){L!==V_?(se(n.CULL_FACE),L!==I&&(L===lf?n.cullFace(n.BACK):L===W_?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):be(n.CULL_FACE),I=L}function Se(L){L!==F&&(G&&n.lineWidth(L),F=L)}function bt(L,ue,Y){L?(se(n.POLYGON_OFFSET_FILL),(O!==ue||B!==Y)&&(n.polygonOffset(ue,Y),O=ue,B=Y)):be(n.POLYGON_OFFSET_FILL)}function we(L){L?se(n.SCISSOR_TEST):be(n.SCISSOR_TEST)}function C(L){L===void 0&&(L=n.TEXTURE0+X-1),j!==L&&(n.activeTexture(L),j=L)}function M(L,ue,Y){Y===void 0&&(j===null?Y=n.TEXTURE0+X-1:Y=j);let J=oe[Y];J===void 0&&(J={type:void 0,texture:void 0},oe[Y]=J),(J.type!==L||J.texture!==ue)&&(j!==Y&&(n.activeTexture(Y),j=Y),n.bindTexture(L,ue||de[L]),J.type=L,J.texture=ue)}function H(){const L=oe[j];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function te(){try{n.compressedTexImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{n.texSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function he(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ge(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function tt(){try{n.texStorage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xe(){try{n.texImage2D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Le(){try{n.texImage3D.apply(n,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ue(L){ke.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),ke.copy(L))}function ve(L){$.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),$.copy(L))}function Qe(L,ue){let Y=u.get(ue);Y===void 0&&(Y=new WeakMap,u.set(ue,Y));let J=Y.get(L);J===void 0&&(J=n.getUniformBlockIndex(ue,L.name),Y.set(L,J))}function Ve(L,ue){const J=u.get(ue).get(L);c.get(ue)!==J&&(n.uniformBlockBinding(ue,J,L.__bindingPointIndex),c.set(ue,J))}function gt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},j=null,oe={},l={},f=new WeakMap,m=[],_=null,g=!1,p=null,h=null,x=null,v=null,y=null,T=null,w=null,A=new Ye(0,0,0),R=0,b=!1,E=null,I=null,F=null,O=null,B=null,ke.set(0,0,n.canvas.width,n.canvas.height),$.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:se,disable:be,bindFramebuffer:Ae,drawBuffers:Ne,useProgram:it,setBlending:D,setMaterial:ln,setFlipSided:qe,setCullFace:Ke,setLineWidth:Se,setPolygonOffset:bt,setScissorTest:we,activeTexture:C,bindTexture:M,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:te,texImage2D:xe,texImage3D:Le,updateUBOMapping:Qe,uniformBlockBinding:Ve,texStorage2D:tt,texStorage3D:re,texSubImage2D:Z,texSubImage3D:Ee,compressedTexSubImage2D:he,compressedTexSubImage3D:ge,scissor:Ue,viewport:ve,reset:gt}}function Xb(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Xe,d=new WeakMap;let l;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(C,M){return m?new OffscreenCanvas(C,M):sc("canvas")}function g(C,M,H){let Q=1;const te=we(C);if((te.width>H||te.height>H)&&(Q=H/Math.max(te.width,te.height)),Q<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const Z=Math.floor(Q*te.width),Ee=Math.floor(Q*te.height);l===void 0&&(l=_(Z,Ee));const he=M?_(Z,Ee):l;return he.width=Z,he.height=Ee,he.getContext("2d").drawImage(C,0,0,Z,Ee),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+Z+"x"+Ee+")."),he}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),C;return C}function p(C){return C.generateMipmaps}function h(C){n.generateMipmap(C)}function x(C){return C.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?n.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function v(C,M,H,Q,te=!1){if(C!==null){if(n[C]!==void 0)return n[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let Z=M;if(M===n.RED&&(H===n.FLOAT&&(Z=n.R32F),H===n.HALF_FLOAT&&(Z=n.R16F),H===n.UNSIGNED_BYTE&&(Z=n.R8)),M===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.R8UI),H===n.UNSIGNED_SHORT&&(Z=n.R16UI),H===n.UNSIGNED_INT&&(Z=n.R32UI),H===n.BYTE&&(Z=n.R8I),H===n.SHORT&&(Z=n.R16I),H===n.INT&&(Z=n.R32I)),M===n.RG&&(H===n.FLOAT&&(Z=n.RG32F),H===n.HALF_FLOAT&&(Z=n.RG16F),H===n.UNSIGNED_BYTE&&(Z=n.RG8)),M===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RG8UI),H===n.UNSIGNED_SHORT&&(Z=n.RG16UI),H===n.UNSIGNED_INT&&(Z=n.RG32UI),H===n.BYTE&&(Z=n.RG8I),H===n.SHORT&&(Z=n.RG16I),H===n.INT&&(Z=n.RG32I)),M===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),H===n.UNSIGNED_INT&&(Z=n.RGB32UI),H===n.BYTE&&(Z=n.RGB8I),H===n.SHORT&&(Z=n.RGB16I),H===n.INT&&(Z=n.RGB32I)),M===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),H===n.UNSIGNED_INT&&(Z=n.RGBA32UI),H===n.BYTE&&(Z=n.RGBA8I),H===n.SHORT&&(Z=n.RGBA16I),H===n.INT&&(Z=n.RGBA32I)),M===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),M===n.RGBA){const Ee=te?ic:st.getTransfer(Q);H===n.FLOAT&&(Z=n.RGBA32F),H===n.HALF_FLOAT&&(Z=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Z=Ee===mt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(C,M){let H;return C?M===null||M===Br||M===Hs?H=n.DEPTH24_STENCIL8:M===ai?H=n.DEPTH32F_STENCIL8:M===za&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Br||M===Hs?H=n.DEPTH_COMPONENT24:M===ai?H=n.DEPTH_COMPONENT32F:M===za&&(H=n.DEPTH_COMPONENT16),H}function T(C,M){return p(C)===!0||C.isFramebufferTexture&&C.minFilter!==_n&&C.minFilter!==si?Math.log2(Math.max(M.width,M.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?M.mipmaps.length:1}function w(C){const M=C.target;M.removeEventListener("dispose",w),R(M),M.isVideoTexture&&d.delete(M)}function A(C){const M=C.target;M.removeEventListener("dispose",A),E(M)}function R(C){const M=i.get(C);if(M.__webglInit===void 0)return;const H=C.source,Q=f.get(H);if(Q){const te=Q[M.__cacheKey];te.usedTimes--,te.usedTimes===0&&b(C),Object.keys(Q).length===0&&f.delete(H)}i.remove(C)}function b(C){const M=i.get(C);n.deleteTexture(M.__webglTexture);const H=C.source,Q=f.get(H);delete Q[M.__cacheKey],a.memory.textures--}function E(C){const M=i.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),i.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(M.__webglFramebuffer[Q]))for(let te=0;te<M.__webglFramebuffer[Q].length;te++)n.deleteFramebuffer(M.__webglFramebuffer[Q][te]);else n.deleteFramebuffer(M.__webglFramebuffer[Q]);M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer[Q])}else{if(Array.isArray(M.__webglFramebuffer))for(let Q=0;Q<M.__webglFramebuffer.length;Q++)n.deleteFramebuffer(M.__webglFramebuffer[Q]);else n.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&n.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&n.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Q=0;Q<M.__webglColorRenderbuffer.length;Q++)M.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(M.__webglColorRenderbuffer[Q]);M.__webglDepthRenderbuffer&&n.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const H=C.textures;for(let Q=0,te=H.length;Q<te;Q++){const Z=i.get(H[Q]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(H[Q])}i.remove(C)}let I=0;function F(){I=0}function O(){const C=I;return C>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+r.maxTextures),I+=1,C}function B(C){const M=[];return M.push(C.wrapS),M.push(C.wrapT),M.push(C.wrapR||0),M.push(C.magFilter),M.push(C.minFilter),M.push(C.anisotropy),M.push(C.internalFormat),M.push(C.format),M.push(C.type),M.push(C.generateMipmaps),M.push(C.premultiplyAlpha),M.push(C.flipY),M.push(C.unpackAlignment),M.push(C.colorSpace),M.join()}function X(C,M){const H=i.get(C);if(C.isVideoTexture&&Se(C),C.isRenderTargetTexture===!1&&C.version>0&&H.__version!==C.version){const Q=C.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,C,M);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+M)}function G(C,M){const H=i.get(C);if(C.version>0&&H.__version!==C.version){$(H,C,M);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+M)}function K(C,M){const H=i.get(C);if(C.version>0&&H.__version!==C.version){$(H,C,M);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+M)}function z(C,M){const H=i.get(C);if(C.version>0&&H.__version!==C.version){ee(H,C,M);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+M)}const j={[nd]:n.REPEAT,[Ir]:n.CLAMP_TO_EDGE,[id]:n.MIRRORED_REPEAT},oe={[_n]:n.NEAREST,[vg]:n.NEAREST_MIPMAP_NEAREST,[ao]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[Wc]:n.LINEAR_MIPMAP_NEAREST,[Pr]:n.LINEAR_MIPMAP_LINEAR},le={[Mg]:n.NEVER,[Rg]:n.ALWAYS,[Sg]:n.LESS,[km]:n.LEQUAL,[wg]:n.EQUAL,[Cg]:n.GEQUAL,[Tg]:n.GREATER,[Ag]:n.NOTEQUAL};function Me(C,M){if(M.type===ai&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===si||M.magFilter===Wc||M.magFilter===ao||M.magFilter===Pr||M.minFilter===si||M.minFilter===Wc||M.minFilter===ao||M.minFilter===Pr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(C,n.TEXTURE_WRAP_S,j[M.wrapS]),n.texParameteri(C,n.TEXTURE_WRAP_T,j[M.wrapT]),(C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY)&&n.texParameteri(C,n.TEXTURE_WRAP_R,j[M.wrapR]),n.texParameteri(C,n.TEXTURE_MAG_FILTER,oe[M.magFilter]),n.texParameteri(C,n.TEXTURE_MIN_FILTER,oe[M.minFilter]),M.compareFunction&&(n.texParameteri(C,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(C,n.TEXTURE_COMPARE_FUNC,le[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===_n||M.minFilter!==ao&&M.minFilter!==Pr||M.type===ai&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(C,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,r.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function ke(C,M){let H=!1;C.__webglInit===void 0&&(C.__webglInit=!0,M.addEventListener("dispose",w));const Q=M.source;let te=f.get(Q);te===void 0&&(te={},f.set(Q,te));const Z=B(M);if(Z!==C.__cacheKey){te[Z]===void 0&&(te[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),te[Z].usedTimes++;const Ee=te[C.__cacheKey];Ee!==void 0&&(te[C.__cacheKey].usedTimes--,Ee.usedTimes===0&&b(M)),C.__cacheKey=Z,C.__webglTexture=te[Z].texture}return H}function $(C,M,H){let Q=n.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Q=n.TEXTURE_3D);const te=ke(C,M),Z=M.source;t.bindTexture(Q,C.__webglTexture,n.TEXTURE0+H);const Ee=i.get(Z);if(Z.version!==Ee.__version||te===!0){t.activeTexture(n.TEXTURE0+H);const he=st.getPrimaries(st.workingColorSpace),ge=M.colorSpace===Ki?null:st.getPrimaries(M.colorSpace),tt=M.colorSpace===Ki||he===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,tt);let re=g(M.image,!1,r.maxTextureSize);re=bt(M,re);const xe=s.convert(M.format,M.colorSpace),Le=s.convert(M.type);let Ue=v(M.internalFormat,xe,Le,M.colorSpace,M.isVideoTexture);Me(Q,M);let ve;const Qe=M.mipmaps,Ve=M.isVideoTexture!==!0,gt=Ee.__version===void 0||te===!0,L=Z.dataReady,ue=T(M,re);if(M.isDepthTexture)Ue=y(M.format===Gs,M.type),gt&&(Ve?t.texStorage2D(n.TEXTURE_2D,1,Ue,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Ue,re.width,re.height,0,xe,Le,null));else if(M.isDataTexture)if(Qe.length>0){Ve&&gt&&t.texStorage2D(n.TEXTURE_2D,ue,Ue,Qe[0].width,Qe[0].height);for(let Y=0,J=Qe.length;Y<J;Y++)ve=Qe[Y],Ve?L&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ve.width,ve.height,xe,Le,ve.data):t.texImage2D(n.TEXTURE_2D,Y,Ue,ve.width,ve.height,0,xe,Le,ve.data);M.generateMipmaps=!1}else Ve?(gt&&t.texStorage2D(n.TEXTURE_2D,ue,Ue,re.width,re.height),L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,xe,Le,re.data)):t.texImage2D(n.TEXTURE_2D,0,Ue,re.width,re.height,0,xe,Le,re.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Ve&&gt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Ue,Qe[0].width,Qe[0].height,re.depth);for(let Y=0,J=Qe.length;Y<J;Y++)if(ve=Qe[Y],M.format!==Kn)if(xe!==null)if(Ve){if(L)if(M.layerUpdates.size>0){const pe=$f(ve.width,ve.height,M.format,M.type);for(const me of M.layerUpdates){const ze=ve.data.subarray(me*pe/ve.data.BYTES_PER_ELEMENT,(me+1)*pe/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,me,ve.width,ve.height,1,xe,ze)}M.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ve.width,ve.height,re.depth,xe,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Ue,ve.width,ve.height,re.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ve?L&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,ve.width,ve.height,re.depth,xe,Le,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,Ue,ve.width,ve.height,re.depth,0,xe,Le,ve.data)}else{Ve&&gt&&t.texStorage2D(n.TEXTURE_2D,ue,Ue,Qe[0].width,Qe[0].height);for(let Y=0,J=Qe.length;Y<J;Y++)ve=Qe[Y],M.format!==Kn?xe!==null?Ve?L&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,ve.width,ve.height,xe,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,Ue,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ve?L&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,ve.width,ve.height,xe,Le,ve.data):t.texImage2D(n.TEXTURE_2D,Y,Ue,ve.width,ve.height,0,xe,Le,ve.data)}else if(M.isDataArrayTexture)if(Ve){if(gt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ue,Ue,re.width,re.height,re.depth),L)if(M.layerUpdates.size>0){const Y=$f(re.width,re.height,M.format,M.type);for(const J of M.layerUpdates){const pe=re.data.subarray(J*Y/re.data.BYTES_PER_ELEMENT,(J+1)*Y/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,re.width,re.height,1,xe,Le,pe)}M.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,xe,Le,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ue,re.width,re.height,re.depth,0,xe,Le,re.data);else if(M.isData3DTexture)Ve?(gt&&t.texStorage3D(n.TEXTURE_3D,ue,Ue,re.width,re.height,re.depth),L&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,xe,Le,re.data)):t.texImage3D(n.TEXTURE_3D,0,Ue,re.width,re.height,re.depth,0,xe,Le,re.data);else if(M.isFramebufferTexture){if(gt)if(Ve)t.texStorage2D(n.TEXTURE_2D,ue,Ue,re.width,re.height);else{let Y=re.width,J=re.height;for(let pe=0;pe<ue;pe++)t.texImage2D(n.TEXTURE_2D,pe,Ue,Y,J,0,xe,Le,null),Y>>=1,J>>=1}}else if(Qe.length>0){if(Ve&&gt){const Y=we(Qe[0]);t.texStorage2D(n.TEXTURE_2D,ue,Ue,Y.width,Y.height)}for(let Y=0,J=Qe.length;Y<J;Y++)ve=Qe[Y],Ve?L&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,xe,Le,ve):t.texImage2D(n.TEXTURE_2D,Y,Ue,xe,Le,ve);M.generateMipmaps=!1}else if(Ve){if(gt){const Y=we(re);t.texStorage2D(n.TEXTURE_2D,ue,Ue,Y.width,Y.height)}L&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,xe,Le,re)}else t.texImage2D(n.TEXTURE_2D,0,Ue,xe,Le,re);p(M)&&h(Q),Ee.__version=Z.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function ee(C,M,H){if(M.image.length!==6)return;const Q=ke(C,M),te=M.source;t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+H);const Z=i.get(te);if(te.version!==Z.__version||Q===!0){t.activeTexture(n.TEXTURE0+H);const Ee=st.getPrimaries(st.workingColorSpace),he=M.colorSpace===Ki?null:st.getPrimaries(M.colorSpace),ge=M.colorSpace===Ki||Ee===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,M.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,M.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ge);const tt=M.isCompressedTexture||M.image[0].isCompressedTexture,re=M.image[0]&&M.image[0].isDataTexture,xe=[];for(let J=0;J<6;J++)!tt&&!re?xe[J]=g(M.image[J],!0,r.maxCubemapSize):xe[J]=re?M.image[J].image:M.image[J],xe[J]=bt(M,xe[J]);const Le=xe[0],Ue=s.convert(M.format,M.colorSpace),ve=s.convert(M.type),Qe=v(M.internalFormat,Ue,ve,M.colorSpace),Ve=M.isVideoTexture!==!0,gt=Z.__version===void 0||Q===!0,L=te.dataReady;let ue=T(M,Le);Me(n.TEXTURE_CUBE_MAP,M);let Y;if(tt){Ve&&gt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,Qe,Le.width,Le.height);for(let J=0;J<6;J++){Y=xe[J].mipmaps;for(let pe=0;pe<Y.length;pe++){const me=Y[pe];M.format!==Kn?Ue!==null?Ve?L&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,me.width,me.height,Ue,me.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,Qe,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ve?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,0,0,me.width,me.height,Ue,ve,me.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe,Qe,me.width,me.height,0,Ue,ve,me.data)}}}else{if(Y=M.mipmaps,Ve&&gt){Y.length>0&&ue++;const J=we(xe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ue,Qe,J.width,J.height)}for(let J=0;J<6;J++)if(re){Ve?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,xe[J].width,xe[J].height,Ue,ve,xe[J].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Qe,xe[J].width,xe[J].height,0,Ue,ve,xe[J].data);for(let pe=0;pe<Y.length;pe++){const ze=Y[pe].image[J].image;Ve?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,ze.width,ze.height,Ue,ve,ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,Qe,ze.width,ze.height,0,Ue,ve,ze.data)}}else{Ve?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ue,ve,xe[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Qe,Ue,ve,xe[J]);for(let pe=0;pe<Y.length;pe++){const me=Y[pe];Ve?L&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,0,0,Ue,ve,me.image[J]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pe+1,Qe,Ue,ve,me.image[J])}}}p(M)&&h(n.TEXTURE_CUBE_MAP),Z.__version=te.version,M.onUpdate&&M.onUpdate(M)}C.__version=M.version}function de(C,M,H,Q,te,Z){const Ee=s.convert(H.format,H.colorSpace),he=s.convert(H.type),ge=v(H.internalFormat,Ee,he,H.colorSpace),tt=i.get(M),re=i.get(H);if(re.__renderTarget=M,!tt.__hasExternalTextures){const xe=Math.max(1,M.width>>Z),Le=Math.max(1,M.height>>Z);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,Z,ge,xe,Le,M.depth,0,Ee,he,null):t.texImage2D(te,Z,ge,xe,Le,0,Ee,he,null)}t.bindFramebuffer(n.FRAMEBUFFER,C),Ke(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,te,re.__webglTexture,0,qe(M)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,te,re.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function se(C,M,H){if(n.bindRenderbuffer(n.RENDERBUFFER,C),M.depthBuffer){const Q=M.depthTexture,te=Q&&Q.isDepthTexture?Q.type:null,Z=y(M.stencilBuffer,te),Ee=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=qe(M);Ke(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,he,Z,M.width,M.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,he,Z,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,Z,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ee,n.RENDERBUFFER,C)}else{const Q=M.textures;for(let te=0;te<Q.length;te++){const Z=Q[te],Ee=s.convert(Z.format,Z.colorSpace),he=s.convert(Z.type),ge=v(Z.internalFormat,Ee,he,Z.colorSpace),tt=qe(M);H&&Ke(M)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,ge,M.width,M.height):Ke(M)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,ge,M.width,M.height):n.renderbufferStorage(n.RENDERBUFFER,ge,M.width,M.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function be(C,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,C),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(M.depthTexture);Q.__renderTarget=M,(!Q.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);const te=Q.__webglTexture,Z=qe(M);if(M.depthTexture.format===Rs)Ke(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(M.depthTexture.format===Gs)Ke(M)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ae(C){const M=i.get(C),H=C.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==C.depthTexture){const Q=C.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Q){const te=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Q.removeEventListener("dispose",te)};Q.addEventListener("dispose",te),M.__depthDisposeCallback=te}M.__boundDepthTexture=Q}if(C.depthTexture&&!M.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");be(M.__webglFramebuffer,C)}else if(H){M.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer[Q]),M.__webglDepthbuffer[Q]===void 0)M.__webglDepthbuffer[Q]=n.createRenderbuffer(),se(M.__webglDepthbuffer[Q],C,!1);else{const te=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=n.createRenderbuffer(),se(M.__webglDepthbuffer,C,!1);else{const Q=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=M.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ne(C,M,H){const Q=i.get(C);M!==void 0&&de(Q.__webglFramebuffer,C,C.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ae(C)}function it(C){const M=C.texture,H=i.get(C),Q=i.get(M);C.addEventListener("dispose",A);const te=C.textures,Z=C.isWebGLCubeRenderTarget===!0,Ee=te.length>1;if(Ee||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=M.version,a.memory.textures++),Z){H.__webglFramebuffer=[];for(let he=0;he<6;he++)if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer[he]=[];for(let ge=0;ge<M.mipmaps.length;ge++)H.__webglFramebuffer[he][ge]=n.createFramebuffer()}else H.__webglFramebuffer[he]=n.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){H.__webglFramebuffer=[];for(let he=0;he<M.mipmaps.length;he++)H.__webglFramebuffer[he]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ee)for(let he=0,ge=te.length;he<ge;he++){const tt=i.get(te[he]);tt.__webglTexture===void 0&&(tt.__webglTexture=n.createTexture(),a.memory.textures++)}if(C.samples>0&&Ke(C)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let he=0;he<te.length;he++){const ge=te[he];H.__webglColorRenderbuffer[he]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[he]);const tt=s.convert(ge.format,ge.colorSpace),re=s.convert(ge.type),xe=v(ge.internalFormat,tt,re,ge.colorSpace,C.isXRRenderTarget===!0),Le=qe(C);n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,xe,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+he,n.RENDERBUFFER,H.__webglColorRenderbuffer[he])}n.bindRenderbuffer(n.RENDERBUFFER,null),C.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),se(H.__webglDepthRenderbuffer,C,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Me(n.TEXTURE_CUBE_MAP,M);for(let he=0;he<6;he++)if(M.mipmaps&&M.mipmaps.length>0)for(let ge=0;ge<M.mipmaps.length;ge++)de(H.__webglFramebuffer[he][ge],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,ge);else de(H.__webglFramebuffer[he],C,M,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+he,0);p(M)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ee){for(let he=0,ge=te.length;he<ge;he++){const tt=te[he],re=i.get(tt);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),Me(n.TEXTURE_2D,tt),de(H.__webglFramebuffer,C,tt,n.COLOR_ATTACHMENT0+he,n.TEXTURE_2D,0),p(tt)&&h(n.TEXTURE_2D)}t.unbindTexture()}else{let he=n.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(he=C.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,Q.__webglTexture),Me(he,M),M.mipmaps&&M.mipmaps.length>0)for(let ge=0;ge<M.mipmaps.length;ge++)de(H.__webglFramebuffer[ge],C,M,n.COLOR_ATTACHMENT0,he,ge);else de(H.__webglFramebuffer,C,M,n.COLOR_ATTACHMENT0,he,0);p(M)&&h(he),t.unbindTexture()}C.depthBuffer&&Ae(C)}function Be(C){const M=C.textures;for(let H=0,Q=M.length;H<Q;H++){const te=M[H];if(p(te)){const Z=x(C),Ee=i.get(te).__webglTexture;t.bindTexture(Z,Ee),h(Z),t.unbindTexture()}}}const at=[],D=[];function ln(C){if(C.samples>0){if(Ke(C)===!1){const M=C.textures,H=C.width,Q=C.height;let te=n.COLOR_BUFFER_BIT;const Z=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ee=i.get(C),he=M.length>1;if(he)for(let ge=0;ge<M.length;ge++)t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglFramebuffer);for(let ge=0;ge<M.length;ge++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),he){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[ge]);const tt=i.get(M[ge]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,tt,0)}n.blitFramebuffer(0,0,H,Q,0,0,H,Q,te,n.NEAREST),c===!0&&(at.length=0,D.length=0,at.push(n.COLOR_ATTACHMENT0+ge),C.depthBuffer&&C.resolveDepthBuffer===!1&&(at.push(Z),D.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),he)for(let ge=0;ge<M.length;ge++){t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.RENDERBUFFER,Ee.__webglColorRenderbuffer[ge]);const tt=i.get(M[ge]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ee.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ge,n.TEXTURE_2D,tt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ee.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const M=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[M])}}}function qe(C){return Math.min(r.maxSamples,C.samples)}function Ke(C){const M=i.get(C);return C.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Se(C){const M=a.render.frame;d.get(C)!==M&&(d.set(C,M),C.update())}function bt(C,M){const H=C.colorSpace,Q=C.format,te=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||H!==Vs&&H!==Ki&&(st.getTransfer(H)===mt?(Q!==Kn||te!==Li)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),M}function we(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(u.width=C.naturalWidth||C.width,u.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(u.width=C.displayWidth,u.height=C.displayHeight):(u.width=C.width,u.height=C.height),u}this.allocateTextureUnit=O,this.resetTextureUnits=F,this.setTexture2D=X,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=z,this.rebindTextures=Ne,this.setupRenderTarget=it,this.updateRenderTargetMipmap=Be,this.updateMultisampleRenderTarget=ln,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=de,this.useMultisampledRTT=Ke}function Yb(n,e){function t(i,r=Ki){let s;const a=st.getTransfer(r);if(i===Li)return n.UNSIGNED_BYTE;if(i===cu)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lu)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Tm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Sm)return n.BYTE;if(i===wm)return n.SHORT;if(i===za)return n.UNSIGNED_SHORT;if(i===ou)return n.INT;if(i===Br)return n.UNSIGNED_INT;if(i===ai)return n.FLOAT;if(i===Ka)return n.HALF_FLOAT;if(i===Am)return n.ALPHA;if(i===Cm)return n.RGB;if(i===Kn)return n.RGBA;if(i===Rm)return n.LUMINANCE;if(i===Im)return n.LUMINANCE_ALPHA;if(i===Rs)return n.DEPTH_COMPONENT;if(i===Gs)return n.DEPTH_STENCIL;if(i===du)return n.RED;if(i===uu)return n.RED_INTEGER;if(i===Pm)return n.RG;if(i===fu)return n.RG_INTEGER;if(i===hu)return n.RGBA_INTEGER;if(i===Xo||i===Yo||i===qo||i===Ko)if(a===mt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Xo)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Yo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===qo)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ko)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Xo)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Yo)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===qo)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ko)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rd||i===sd||i===ad||i===od)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===rd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===sd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ad)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===od)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cd||i===ld||i===dd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===cd||i===ld)return a===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===dd)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ud||i===fd||i===hd||i===md||i===pd||i===_d||i===gd||i===xd||i===vd||i===yd||i===bd||i===Ed||i===Md||i===Sd)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ud)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===fd)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===hd)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===md)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===pd)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===_d)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===gd)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===xd)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===vd)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===yd)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bd)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ed)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Md)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Sd)return a===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zo||i===wd||i===Td)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Zo)return a===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===wd)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Td)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Dm||i===Ad||i===Cd||i===Rd)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Zo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ad)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Cd)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Rd)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Hs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const qb={type:"move"};class bl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const g of e.hand.values()){const p=t.getJointPose(g,i),h=this._getHandJoint(u,g);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}const d=u.joints["index-finger-tip"],l=u.joints["thumb-tip"],f=d.position.distanceTo(l.position),m=.02,_=.005;u.inputState.pinching&&f>m+_?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=m-_&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qb)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Ut;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Kb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class jb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new cn,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ar({vertexShader:Kb,fragmentShader:Zb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ne(new Qa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qb extends $r{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,u=null,d=null,l=null,f=null,m=null,_=null;const g=new jb,p=t.getContextAttributes();let h=null,x=null;const v=[],y=[],T=new Xe;let w=null;const A=new Nn;A.viewport=new kt;const R=new Nn;R.viewport=new kt;const b=[A,R],E=new _0;let I=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let ee=v[$];return ee===void 0&&(ee=new bl,v[$]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function($){let ee=v[$];return ee===void 0&&(ee=new bl,v[$]=ee),ee.getGripSpace()},this.getHand=function($){let ee=v[$];return ee===void 0&&(ee=new bl,v[$]=ee),ee.getHandSpace()};function O($){const ee=y.indexOf($.inputSource);if(ee===-1)return;const de=v[ee];de!==void 0&&(de.update($.inputSource,$.frame,u||a),de.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){r.removeEventListener("select",O),r.removeEventListener("selectstart",O),r.removeEventListener("selectend",O),r.removeEventListener("squeeze",O),r.removeEventListener("squeezestart",O),r.removeEventListener("squeezeend",O),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",X);for(let $=0;$<v.length;$++){const ee=y[$];ee!==null&&(y[$]=null,v[$].disconnect(ee))}I=null,F=null,g.reset(),e.setRenderTarget(h),m=null,f=null,l=null,r=null,x=null,ke.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){s=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function($){u=$},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return l},this.getFrame=function(){return _},this.getSession=function(){return r},this.setSession=async function($){if(r=$,r!==null){if(h=e.getRenderTarget(),r.addEventListener("select",O),r.addEventListener("selectstart",O),r.addEventListener("selectend",O),r.addEventListener("squeeze",O),r.addEventListener("squeezestart",O),r.addEventListener("squeezeend",O),r.addEventListener("end",B),r.addEventListener("inputsourceschange",X),p.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(T),r.enabledFeatures!==void 0&&r.enabledFeatures.includes("layers")){let de=null,se=null,be=null;p.depth&&(be=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=p.stencil?Gs:Rs,se=p.stencil?Hs:Br);const Ae={colorFormat:t.RGBA8,depthFormat:be,scaleFactor:s};l=new XRWebGLBinding(r,t),f=l.createProjectionLayer(Ae),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new zr(f.textureWidth,f.textureHeight,{format:Kn,type:Li,depthTexture:new Wm(f.textureWidth,f.textureHeight,se,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}else{const de={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,de),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new zr(m.framebufferWidth,m.framebufferHeight,{format:Kn,type:Li,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}x.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(o),ke.setContext(r),ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function X($){for(let ee=0;ee<$.removed.length;ee++){const de=$.removed[ee],se=y.indexOf(de);se>=0&&(y[se]=null,v[se].disconnect(de))}for(let ee=0;ee<$.added.length;ee++){const de=$.added[ee];let se=y.indexOf(de);if(se===-1){for(let Ae=0;Ae<v.length;Ae++)if(Ae>=y.length){y.push(de),se=Ae;break}else if(y[Ae]===null){y[Ae]=de,se=Ae;break}if(se===-1)break}const be=v[se];be&&be.connect(de)}}const G=new P,K=new P;function z($,ee,de){G.setFromMatrixPosition(ee.matrixWorld),K.setFromMatrixPosition(de.matrixWorld);const se=G.distanceTo(K),be=ee.projectionMatrix.elements,Ae=de.projectionMatrix.elements,Ne=be[14]/(be[10]-1),it=be[14]/(be[10]+1),Be=(be[9]+1)/be[5],at=(be[9]-1)/be[5],D=(be[8]-1)/be[0],ln=(Ae[8]+1)/Ae[0],qe=Ne*D,Ke=Ne*ln,Se=se/(-D+ln),bt=Se*-D;if(ee.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(bt),$.translateZ(Se),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),be[10]===-1)$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse);else{const we=Ne+Se,C=it+Se,M=qe-bt,H=Ke+(se-bt),Q=Be*it/C*we,te=at*it/C*we;$.projectionMatrix.makePerspective(M,H,Q,te,we,C),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function j($,ee){ee===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(ee.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(r===null)return;let ee=$.near,de=$.far;g.texture!==null&&(g.depthNear>0&&(ee=g.depthNear),g.depthFar>0&&(de=g.depthFar)),E.near=R.near=A.near=ee,E.far=R.far=A.far=de,(I!==E.near||F!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),I=E.near,F=E.far),A.layers.mask=$.layers.mask|2,R.layers.mask=$.layers.mask|4,E.layers.mask=A.layers.mask|R.layers.mask;const se=$.parent,be=E.cameras;j(E,se);for(let Ae=0;Ae<be.length;Ae++)j(be[Ae],se);be.length===2?z(E,A,R):E.projectionMatrix.copy(A.projectionMatrix),oe($,E,se)};function oe($,ee,de){de===null?$.matrix.copy(ee.matrixWorld):($.matrix.copy(de.matrixWorld),$.matrix.invert(),$.matrix.multiply(ee.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(ee.projectionMatrix),$.projectionMatrixInverse.copy(ee.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Id*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function($){c=$,f!==null&&(f.fixedFoveation=$),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(E)};let le=null;function Me($,ee){if(d=ee.getViewerPose(u||a),_=ee,d!==null){const de=d.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let se=!1;de.length!==E.cameras.length&&(E.cameras.length=0,se=!0);for(let Ae=0;Ae<de.length;Ae++){const Ne=de[Ae];let it=null;if(m!==null)it=m.getViewport(Ne);else{const at=l.getViewSubImage(f,Ne);it=at.viewport,Ae===0&&(e.setRenderTargetTextures(x,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),e.setRenderTarget(x))}let Be=b[Ae];Be===void 0&&(Be=new Nn,Be.layers.enable(Ae),Be.viewport=new kt,b[Ae]=Be),Be.matrix.fromArray(Ne.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ne.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(it.x,it.y,it.width,it.height),Ae===0&&(E.matrix.copy(Be.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),se===!0&&E.cameras.push(Be)}const be=r.enabledFeatures;if(be&&be.includes("depth-sensing")){const Ae=l.getDepthInformation(de[0]);Ae&&Ae.isValid&&Ae.texture&&g.init(e,Ae,r.renderState)}}for(let de=0;de<v.length;de++){const se=y[de],be=v[de];se!==null&&be!==void 0&&be.update(se,ee,u||a)}le&&le($,ee),ee.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ee}),_=null}const ke=new Km;ke.setAnimationLoop(Me),this.setAnimationLoop=function($){le=$},this.dispose=function(){}}}const vr=new Pn,Jb=new ot;function eE(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,Hm(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,x,v,y){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),l(p,h)):h.isMeshPhongMaterial?(s(p,h),d(p,h)):h.isMeshStandardMaterial?(s(p,h),f(p,h),h.isMeshPhysicalMaterial&&m(p,h,y)):h.isMeshMatcapMaterial?(s(p,h),_(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),g(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(a(p,h),h.isLineDashedMaterial&&o(p,h)):h.isPointsMaterial?c(p,h,x,v):h.isSpriteMaterial?u(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===En&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===En&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);const x=e.get(h),v=x.envMap,y=x.envMapRotation;v&&(p.envMap.value=v,vr.copy(y),vr.x*=-1,vr.y*=-1,vr.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vr.y*=-1,vr.z*=-1),p.envMapRotation.value.setFromMatrix4(Jb.makeRotationFromEuler(vr)),p.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function a(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function o(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function c(p,h,x,v){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*x,p.scale.value=v*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function d(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function l(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function f(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,x){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===En&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,h){h.matcap&&(p.matcap.value=h.matcap)}function g(p,h){const x=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function tE(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,v){const y=v.program;i.uniformBlockBinding(x,y)}function u(x,v){let y=r[x.id];y===void 0&&(_(x),y=d(x),r[x.id]=y,x.addEventListener("dispose",p));const T=v.program;i.updateUBOMapping(x,T);const w=e.render.frame;s[x.id]!==w&&(f(x),s[x.id]=w)}function d(x){const v=l();x.__bindingPointIndex=v;const y=n.createBuffer(),T=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,T,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,v,y),y}function l(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){const v=r[x.id],y=x.uniforms,T=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,v);for(let w=0,A=y.length;w<A;w++){const R=Array.isArray(y[w])?y[w]:[y[w]];for(let b=0,E=R.length;b<E;b++){const I=R[b];if(m(I,w,b,T)===!0){const F=I.__offset,O=Array.isArray(I.value)?I.value:[I.value];let B=0;for(let X=0;X<O.length;X++){const G=O[X],K=g(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,F+B,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,B),B+=K.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,F,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(x,v,y,T){const w=x.value,A=v+"_"+y;if(T[A]===void 0)return typeof w=="number"||typeof w=="boolean"?T[A]=w:T[A]=w.clone(),!0;{const R=T[A];if(typeof w=="number"||typeof w=="boolean"){if(R!==w)return T[A]=w,!0}else if(R.equals(w)===!1)return R.copy(w),!0}return!1}function _(x){const v=x.uniforms;let y=0;const T=16;for(let A=0,R=v.length;A<R;A++){const b=Array.isArray(v[A])?v[A]:[v[A]];for(let E=0,I=b.length;E<I;E++){const F=b[E],O=Array.isArray(F.value)?F.value:[F.value];for(let B=0,X=O.length;B<X;B++){const G=O[B],K=g(G),z=y%T,j=z%K.boundary,oe=z+j;y+=j,oe!==0&&T-oe<K.storage&&(y+=T-oe),F.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=y,y+=K.storage}}}const w=y%T;return w>0&&(y+=T-w),x.__size=y,x.__cache={},this}function g(x){const v={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(v.boundary=4,v.storage=4):x.isVector2?(v.boundary=8,v.storage=8):x.isVector3||x.isColor?(v.boundary=16,v.storage=12):x.isVector4?(v.boundary=16,v.storage=16):x.isMatrix3?(v.boundary=48,v.storage=48):x.isMatrix4?(v.boundary=64,v.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),v}function p(x){const v=x.target;v.removeEventListener("dispose",p);const y=a.indexOf(v.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[v.id]),delete r[v.id],delete s[v.id]}function h(){for(const x in r)n.deleteBuffer(r[x]);a=[],r={},s={}}return{bind:c,update:u,dispose:h}}class nE{constructor(e={}){const{canvas:t=Pg(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const _=new Uint32Array(4),g=new Int32Array(4);let p=null,h=null;const x=[],v=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=fn,this.toneMapping=tr,this.toneMappingExposure=1;const y=this;let T=!1,w=0,A=0,R=null,b=-1,E=null;const I=new kt,F=new kt;let O=null;const B=new Ye(0);let X=0,G=t.width,K=t.height,z=1,j=null,oe=null;const le=new kt(0,0,G,K),Me=new kt(0,0,G,K);let ke=!1;const $=new _u;let ee=!1,de=!1;this.transmissionResolutionScale=1;const se=new ot,be=new ot,Ae=new P,Ne=new kt,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Be=!1;function at(){return R===null?z:1}let D=i;function ln(S,k){return t.getContext(S,k)}try{const S={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${su}`),t.addEventListener("webglcontextlost",J,!1),t.addEventListener("webglcontextrestored",pe,!1),t.addEventListener("webglcontextcreationerror",me,!1),D===null){const k="webgl2";if(D=ln(k,S),D===null)throw ln(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let qe,Ke,Se,bt,we,C,M,H,Q,te,Z,Ee,he,ge,tt,re,xe,Le,Ue,ve,Qe,Ve,gt,L;function ue(){qe=new uy(D),qe.init(),Ve=new Yb(D,qe),Ke=new sy(D,qe,e,Ve),Se=new $b(D,qe),Ke.reverseDepthBuffer&&f&&Se.buffers.depth.setReversed(!0),bt=new my(D),we=new Db,C=new Xb(D,qe,Se,we,Ke,Ve,bt),M=new oy(y),H=new dy(y),Q=new b0(D),gt=new iy(D,Q),te=new fy(D,Q,bt,gt),Z=new _y(D,te,Q,bt),Ue=new py(D,Ke,C),re=new ay(we),Ee=new Pb(y,M,H,qe,Ke,gt,re),he=new eE(y,we),ge=new kb,tt=new zb(qe),Le=new ny(y,M,H,Se,Z,m,c),xe=new Vb(y,Z,Ke),L=new tE(D,bt,Ke,Se),ve=new ry(D,qe,bt),Qe=new hy(D,qe,bt),bt.programs=Ee.programs,y.capabilities=Ke,y.extensions=qe,y.properties=we,y.renderLists=ge,y.shadowMap=xe,y.state=Se,y.info=bt}ue();const Y=new Qb(y,D);this.xr=Y,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const S=qe.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){const S=qe.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(S){S!==void 0&&(z=S,this.setSize(G,K,!1))},this.getSize=function(S){return S.set(G,K)},this.setSize=function(S,k,V=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,K=k,t.width=Math.floor(S*z),t.height=Math.floor(k*z),V===!0&&(t.style.width=S+"px",t.style.height=k+"px"),this.setViewport(0,0,S,k)},this.getDrawingBufferSize=function(S){return S.set(G*z,K*z).floor()},this.setDrawingBufferSize=function(S,k,V){G=S,K=k,z=V,t.width=Math.floor(S*V),t.height=Math.floor(k*V),this.setViewport(0,0,S,k)},this.getCurrentViewport=function(S){return S.copy(I)},this.getViewport=function(S){return S.copy(le)},this.setViewport=function(S,k,V,W){S.isVector4?le.set(S.x,S.y,S.z,S.w):le.set(S,k,V,W),Se.viewport(I.copy(le).multiplyScalar(z).round())},this.getScissor=function(S){return S.copy(Me)},this.setScissor=function(S,k,V,W){S.isVector4?Me.set(S.x,S.y,S.z,S.w):Me.set(S,k,V,W),Se.scissor(F.copy(Me).multiplyScalar(z).round())},this.getScissorTest=function(){return ke},this.setScissorTest=function(S){Se.setScissorTest(ke=S)},this.setOpaqueSort=function(S){j=S},this.setTransparentSort=function(S){oe=S},this.getClearColor=function(S){return S.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor.apply(Le,arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha.apply(Le,arguments)},this.clear=function(S=!0,k=!0,V=!0){let W=0;if(S){let N=!1;if(R!==null){const ie=R.texture.format;N=ie===hu||ie===fu||ie===uu}if(N){const ie=R.texture.type,fe=ie===Li||ie===Br||ie===za||ie===Hs||ie===cu||ie===lu,_e=Le.getClearColor(),ye=Le.getClearAlpha(),Fe=_e.r,Oe=_e.g,Ce=_e.b;fe?(_[0]=Fe,_[1]=Oe,_[2]=Ce,_[3]=ye,D.clearBufferuiv(D.COLOR,0,_)):(g[0]=Fe,g[1]=Oe,g[2]=Ce,g[3]=ye,D.clearBufferiv(D.COLOR,0,g))}else W|=D.COLOR_BUFFER_BIT}k&&(W|=D.DEPTH_BUFFER_BIT),V&&(W|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",J,!1),t.removeEventListener("webglcontextrestored",pe,!1),t.removeEventListener("webglcontextcreationerror",me,!1),Le.dispose(),ge.dispose(),tt.dispose(),we.dispose(),M.dispose(),H.dispose(),Z.dispose(),gt.dispose(),L.dispose(),Ee.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",tf),Y.removeEventListener("sessionend",nf),fr.stop()};function J(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function pe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const S=bt.autoReset,k=xe.enabled,V=xe.autoUpdate,W=xe.needsUpdate,N=xe.type;ue(),bt.autoReset=S,xe.enabled=k,xe.autoUpdate=V,xe.needsUpdate=W,xe.type=N}function me(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function ze(S){const k=S.target;k.removeEventListener("dispose",ze),Rt(k)}function Rt(S){Qt(S),we.remove(S)}function Qt(S){const k=we.get(S).programs;k!==void 0&&(k.forEach(function(V){Ee.releaseProgram(V)}),S.isShaderMaterial&&Ee.releaseShaderCache(S))}this.renderBufferDirect=function(S,k,V,W,N,ie){k===null&&(k=it);const fe=N.isMesh&&N.matrixWorld.determinant()<0,_e=N_(S,k,V,W,N);Se.setMaterial(W,fe);let ye=V.index,Fe=1;if(W.wireframe===!0){if(ye=te.getWireframeAttribute(V),ye===void 0)return;Fe=2}const Oe=V.drawRange,Ce=V.attributes.position;let nt=Oe.start*Fe,lt=(Oe.start+Oe.count)*Fe;ie!==null&&(nt=Math.max(nt,ie.start*Fe),lt=Math.min(lt,(ie.start+ie.count)*Fe)),ye!==null?(nt=Math.max(nt,0),lt=Math.min(lt,ye.count)):Ce!=null&&(nt=Math.max(nt,0),lt=Math.min(lt,Ce.count));const zt=lt-nt;if(zt<0||zt===1/0)return;gt.setup(N,W,_e,V,ye);let It,rt=ve;if(ye!==null&&(It=Q.get(ye),rt=Qe,rt.setIndex(It)),N.isMesh)W.wireframe===!0?(Se.setLineWidth(W.wireframeLinewidth*at()),rt.setMode(D.LINES)):rt.setMode(D.TRIANGLES);else if(N.isLine){let Ie=W.linewidth;Ie===void 0&&(Ie=1),Se.setLineWidth(Ie*at()),N.isLineSegments?rt.setMode(D.LINES):N.isLineLoop?rt.setMode(D.LINE_LOOP):rt.setMode(D.LINE_STRIP)}else N.isPoints?rt.setMode(D.POINTS):N.isSprite&&rt.setMode(D.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)rt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(qe.get("WEBGL_multi_draw"))rt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{const Ie=N._multiDrawStarts,Kt=N._multiDrawCounts,dt=N._multiDrawCount,Gn=ye?Q.get(ye).bytesPerElement:1,Kr=we.get(W).currentProgram.getUniforms();for(let Sn=0;Sn<dt;Sn++)Kr.setValue(D,"_gl_DrawID",Sn),rt.render(Ie[Sn]/Gn,Kt[Sn])}else if(N.isInstancedMesh)rt.renderInstances(nt,zt,N.count);else if(V.isInstancedBufferGeometry){const Ie=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Kt=Math.min(V.instanceCount,Ie);rt.renderInstances(nt,zt,Kt)}else rt.render(nt,zt)};function ft(S,k,V){S.transparent===!0&&S.side===Un&&S.forceSinglePass===!1?(S.side=En,S.needsUpdate=!0,so(S,k,V),S.side=sr,S.needsUpdate=!0,so(S,k,V),S.side=Un):so(S,k,V)}this.compile=function(S,k,V=null){V===null&&(V=S),h=tt.get(V),h.init(k),v.push(h),V.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),S!==V&&S.traverseVisible(function(N){N.isLight&&N.layers.test(k.layers)&&(h.pushLight(N),N.castShadow&&h.pushShadow(N))}),h.setupLights();const W=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;const ie=N.material;if(ie)if(Array.isArray(ie))for(let fe=0;fe<ie.length;fe++){const _e=ie[fe];ft(_e,V,N),W.add(_e)}else ft(ie,V,N),W.add(ie)}),v.pop(),h=null,W},this.compileAsync=function(S,k,V=null){const W=this.compile(S,k,V);return new Promise(N=>{function ie(){if(W.forEach(function(fe){we.get(fe).currentProgram.isReady()&&W.delete(fe)}),W.size===0){N(S);return}setTimeout(ie,10)}qe.get("KHR_parallel_shader_compile")!==null?ie():setTimeout(ie,10)})};let Hn=null;function mi(S){Hn&&Hn(S)}function tf(){fr.stop()}function nf(){fr.start()}const fr=new Km;fr.setAnimationLoop(mi),typeof self<"u"&&fr.setContext(self),this.setAnimationLoop=function(S){Hn=S,Y.setAnimationLoop(S),S===null?fr.stop():fr.start()},Y.addEventListener("sessionstart",tf),Y.addEventListener("sessionend",nf),this.render=function(S,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(k),k=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(y,S,k,R),h=tt.get(S,v.length),h.init(k),v.push(h),be.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),$.setFromProjectionMatrix(be),de=this.localClippingEnabled,ee=re.init(this.clippingPlanes,de),p=ge.get(S,x.length),p.init(),x.push(p),Y.enabled===!0&&Y.isPresenting===!0){const ie=y.xr.getDepthSensingMesh();ie!==null&&Gc(ie,k,-1/0,y.sortObjects)}Gc(S,k,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(j,oe),Be=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Be&&Le.addToRenderList(p,S),this.info.render.frame++,ee===!0&&re.beginShadows();const V=h.state.shadowsArray;xe.render(V,S,k),ee===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const W=p.opaque,N=p.transmissive;if(h.setupLights(),k.isArrayCamera){const ie=k.cameras;if(N.length>0)for(let fe=0,_e=ie.length;fe<_e;fe++){const ye=ie[fe];sf(W,N,S,ye)}Be&&Le.render(S);for(let fe=0,_e=ie.length;fe<_e;fe++){const ye=ie[fe];rf(p,S,ye,ye.viewport)}}else N.length>0&&sf(W,N,S,k),Be&&Le.render(S),rf(p,S,k);R!==null&&A===0&&(C.updateMultisampleRenderTarget(R),C.updateRenderTargetMipmap(R)),S.isScene===!0&&S.onAfterRender(y,S,k),gt.resetDefaultState(),b=-1,E=null,v.pop(),v.length>0?(h=v[v.length-1],ee===!0&&re.setGlobalState(y.clippingPlanes,h.state.camera)):h=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Gc(S,k,V,W){if(S.visible===!1)return;if(S.layers.test(k.layers)){if(S.isGroup)V=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(k);else if(S.isLight)h.pushLight(S),S.castShadow&&h.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||$.intersectsSprite(S)){W&&Ne.setFromMatrixPosition(S.matrixWorld).applyMatrix4(be);const fe=Z.update(S),_e=S.material;_e.visible&&p.push(S,fe,_e,V,Ne.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||$.intersectsObject(S))){const fe=Z.update(S),_e=S.material;if(W&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ne.copy(S.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Ne.copy(fe.boundingSphere.center)),Ne.applyMatrix4(S.matrixWorld).applyMatrix4(be)),Array.isArray(_e)){const ye=fe.groups;for(let Fe=0,Oe=ye.length;Fe<Oe;Fe++){const Ce=ye[Fe],nt=_e[Ce.materialIndex];nt&&nt.visible&&p.push(S,fe,nt,V,Ne.z,Ce)}}else _e.visible&&p.push(S,fe,_e,V,Ne.z,null)}}const ie=S.children;for(let fe=0,_e=ie.length;fe<_e;fe++)Gc(ie[fe],k,V,W)}function rf(S,k,V,W){const N=S.opaque,ie=S.transmissive,fe=S.transparent;h.setupLightsView(V),ee===!0&&re.setGlobalState(y.clippingPlanes,V),W&&Se.viewport(I.copy(W)),N.length>0&&ro(N,k,V),ie.length>0&&ro(ie,k,V),fe.length>0&&ro(fe,k,V),Se.buffers.depth.setTest(!0),Se.buffers.depth.setMask(!0),Se.buffers.color.setMask(!0),Se.setPolygonOffset(!1)}function sf(S,k,V,W){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[W.id]===void 0&&(h.state.transmissionRenderTarget[W.id]=new zr(1,1,{generateMipmaps:!0,type:qe.has("EXT_color_buffer_half_float")||qe.has("EXT_color_buffer_float")?Ka:Li,minFilter:Pr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:st.workingColorSpace}));const ie=h.state.transmissionRenderTarget[W.id],fe=W.viewport||I;ie.setSize(fe.z*y.transmissionResolutionScale,fe.w*y.transmissionResolutionScale);const _e=y.getRenderTarget();y.setRenderTarget(ie),y.getClearColor(B),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Be&&Le.render(V);const ye=y.toneMapping;y.toneMapping=tr;const Fe=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),h.setupLightsView(W),ee===!0&&re.setGlobalState(y.clippingPlanes,W),ro(S,V,W),C.updateMultisampleRenderTarget(ie),C.updateRenderTargetMipmap(ie),qe.has("WEBGL_multisampled_render_to_texture")===!1){let Oe=!1;for(let Ce=0,nt=k.length;Ce<nt;Ce++){const lt=k[Ce],zt=lt.object,It=lt.geometry,rt=lt.material,Ie=lt.group;if(rt.side===Un&&zt.layers.test(W.layers)){const Kt=rt.side;rt.side=En,rt.needsUpdate=!0,af(zt,V,W,It,rt,Ie),rt.side=Kt,rt.needsUpdate=!0,Oe=!0}}Oe===!0&&(C.updateMultisampleRenderTarget(ie),C.updateRenderTargetMipmap(ie))}y.setRenderTarget(_e),y.setClearColor(B,X),Fe!==void 0&&(W.viewport=Fe),y.toneMapping=ye}function ro(S,k,V){const W=k.isScene===!0?k.overrideMaterial:null;for(let N=0,ie=S.length;N<ie;N++){const fe=S[N],_e=fe.object,ye=fe.geometry,Fe=W===null?fe.material:W,Oe=fe.group;_e.layers.test(V.layers)&&af(_e,k,V,ye,Fe,Oe)}}function af(S,k,V,W,N,ie){S.onBeforeRender(y,k,V,W,N,ie),S.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(y,k,V,W,S,ie),N.transparent===!0&&N.side===Un&&N.forceSinglePass===!1?(N.side=En,N.needsUpdate=!0,y.renderBufferDirect(V,k,W,N,S,ie),N.side=sr,N.needsUpdate=!0,y.renderBufferDirect(V,k,W,N,S,ie),N.side=Un):y.renderBufferDirect(V,k,W,N,S,ie),S.onAfterRender(y,k,V,W,N,ie)}function so(S,k,V){k.isScene!==!0&&(k=it);const W=we.get(S),N=h.state.lights,ie=h.state.shadowsArray,fe=N.state.version,_e=Ee.getParameters(S,N.state,ie,k,V),ye=Ee.getProgramCacheKey(_e);let Fe=W.programs;W.environment=S.isMeshStandardMaterial?k.environment:null,W.fog=k.fog,W.envMap=(S.isMeshStandardMaterial?H:M).get(S.envMap||W.environment),W.envMapRotation=W.environment!==null&&S.envMap===null?k.environmentRotation:S.envMapRotation,Fe===void 0&&(S.addEventListener("dispose",ze),Fe=new Map,W.programs=Fe);let Oe=Fe.get(ye);if(Oe!==void 0){if(W.currentProgram===Oe&&W.lightsStateVersion===fe)return cf(S,_e),Oe}else _e.uniforms=Ee.getUniforms(S),S.onBeforeCompile(_e,y),Oe=Ee.acquireProgram(_e,ye),Fe.set(ye,Oe),W.uniforms=_e.uniforms;const Ce=W.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ce.clippingPlanes=re.uniform),cf(S,_e),W.needsLights=F_(S),W.lightsStateVersion=fe,W.needsLights&&(Ce.ambientLightColor.value=N.state.ambient,Ce.lightProbe.value=N.state.probe,Ce.directionalLights.value=N.state.directional,Ce.directionalLightShadows.value=N.state.directionalShadow,Ce.spotLights.value=N.state.spot,Ce.spotLightShadows.value=N.state.spotShadow,Ce.rectAreaLights.value=N.state.rectArea,Ce.ltc_1.value=N.state.rectAreaLTC1,Ce.ltc_2.value=N.state.rectAreaLTC2,Ce.pointLights.value=N.state.point,Ce.pointLightShadows.value=N.state.pointShadow,Ce.hemisphereLights.value=N.state.hemi,Ce.directionalShadowMap.value=N.state.directionalShadowMap,Ce.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ce.spotShadowMap.value=N.state.spotShadowMap,Ce.spotLightMatrix.value=N.state.spotLightMatrix,Ce.spotLightMap.value=N.state.spotLightMap,Ce.pointShadowMap.value=N.state.pointShadowMap,Ce.pointShadowMatrix.value=N.state.pointShadowMatrix),W.currentProgram=Oe,W.uniformsList=null,Oe}function of(S){if(S.uniformsList===null){const k=S.currentProgram.getUniforms();S.uniformsList=Qo.seqWithValue(k.seq,S.uniforms)}return S.uniformsList}function cf(S,k){const V=we.get(S);V.outputColorSpace=k.outputColorSpace,V.batching=k.batching,V.batchingColor=k.batchingColor,V.instancing=k.instancing,V.instancingColor=k.instancingColor,V.instancingMorph=k.instancingMorph,V.skinning=k.skinning,V.morphTargets=k.morphTargets,V.morphNormals=k.morphNormals,V.morphColors=k.morphColors,V.morphTargetsCount=k.morphTargetsCount,V.numClippingPlanes=k.numClippingPlanes,V.numIntersection=k.numClipIntersection,V.vertexAlphas=k.vertexAlphas,V.vertexTangents=k.vertexTangents,V.toneMapping=k.toneMapping}function N_(S,k,V,W,N){k.isScene!==!0&&(k=it),C.resetTextureUnits();const ie=k.fog,fe=W.isMeshStandardMaterial?k.environment:null,_e=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Vs,ye=(W.isMeshStandardMaterial?H:M).get(W.envMap||fe),Fe=W.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Oe=!!V.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ce=!!V.morphAttributes.position,nt=!!V.morphAttributes.normal,lt=!!V.morphAttributes.color;let zt=tr;W.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(zt=y.toneMapping);const It=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,rt=It!==void 0?It.length:0,Ie=we.get(W),Kt=h.state.lights;if(ee===!0&&(de===!0||S!==E)){const dn=S===E&&W.id===b;re.setState(W,S,dn)}let dt=!1;W.version===Ie.__version?(Ie.needsLights&&Ie.lightsStateVersion!==Kt.state.version||Ie.outputColorSpace!==_e||N.isBatchedMesh&&Ie.batching===!1||!N.isBatchedMesh&&Ie.batching===!0||N.isBatchedMesh&&Ie.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ie.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ie.instancing===!1||!N.isInstancedMesh&&Ie.instancing===!0||N.isSkinnedMesh&&Ie.skinning===!1||!N.isSkinnedMesh&&Ie.skinning===!0||N.isInstancedMesh&&Ie.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ie.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ie.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ie.instancingMorph===!1&&N.morphTexture!==null||Ie.envMap!==ye||W.fog===!0&&Ie.fog!==ie||Ie.numClippingPlanes!==void 0&&(Ie.numClippingPlanes!==re.numPlanes||Ie.numIntersection!==re.numIntersection)||Ie.vertexAlphas!==Fe||Ie.vertexTangents!==Oe||Ie.morphTargets!==Ce||Ie.morphNormals!==nt||Ie.morphColors!==lt||Ie.toneMapping!==zt||Ie.morphTargetsCount!==rt)&&(dt=!0):(dt=!0,Ie.__version=W.version);let Gn=Ie.currentProgram;dt===!0&&(Gn=so(W,k,N));let Kr=!1,Sn=!1,ra=!1;const St=Gn.getUniforms(),Dn=Ie.uniforms;if(Se.useProgram(Gn.program)&&(Kr=!0,Sn=!0,ra=!0),W.id!==b&&(b=W.id,Sn=!0),Kr||E!==S){Se.buffers.depth.getReversed()?(se.copy(S.projectionMatrix),Lg(se),kg(se),St.setValue(D,"projectionMatrix",se)):St.setValue(D,"projectionMatrix",S.projectionMatrix),St.setValue(D,"viewMatrix",S.matrixWorldInverse);const xn=St.map.cameraPosition;xn!==void 0&&xn.setValue(D,Ae.setFromMatrixPosition(S.matrixWorld)),Ke.logarithmicDepthBuffer&&St.setValue(D,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&St.setValue(D,"isOrthographic",S.isOrthographicCamera===!0),E!==S&&(E=S,Sn=!0,ra=!0)}if(N.isSkinnedMesh){St.setOptional(D,N,"bindMatrix"),St.setOptional(D,N,"bindMatrixInverse");const dn=N.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),St.setValue(D,"boneTexture",dn.boneTexture,C))}N.isBatchedMesh&&(St.setOptional(D,N,"batchingTexture"),St.setValue(D,"batchingTexture",N._matricesTexture,C),St.setOptional(D,N,"batchingIdTexture"),St.setValue(D,"batchingIdTexture",N._indirectTexture,C),St.setOptional(D,N,"batchingColorTexture"),N._colorsTexture!==null&&St.setValue(D,"batchingColorTexture",N._colorsTexture,C));const Ln=V.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&Ue.update(N,V,Gn),(Sn||Ie.receiveShadow!==N.receiveShadow)&&(Ie.receiveShadow=N.receiveShadow,St.setValue(D,"receiveShadow",N.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(Dn.envMap.value=ye,Dn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&k.environment!==null&&(Dn.envMapIntensity.value=k.environmentIntensity),Sn&&(St.setValue(D,"toneMappingExposure",y.toneMappingExposure),Ie.needsLights&&U_(Dn,ra),ie&&W.fog===!0&&he.refreshFogUniforms(Dn,ie),he.refreshMaterialUniforms(Dn,W,z,K,h.state.transmissionRenderTarget[S.id]),Qo.upload(D,of(Ie),Dn,C)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(Qo.upload(D,of(Ie),Dn,C),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&St.setValue(D,"center",N.center),St.setValue(D,"modelViewMatrix",N.modelViewMatrix),St.setValue(D,"normalMatrix",N.normalMatrix),St.setValue(D,"modelMatrix",N.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){const dn=W.uniformsGroups;for(let xn=0,Vc=dn.length;xn<Vc;xn++){const hr=dn[xn];L.update(hr,Gn),L.bind(hr,Gn)}}return Gn}function U_(S,k){S.ambientLightColor.needsUpdate=k,S.lightProbe.needsUpdate=k,S.directionalLights.needsUpdate=k,S.directionalLightShadows.needsUpdate=k,S.pointLights.needsUpdate=k,S.pointLightShadows.needsUpdate=k,S.spotLights.needsUpdate=k,S.spotLightShadows.needsUpdate=k,S.rectAreaLights.needsUpdate=k,S.hemisphereLights.needsUpdate=k}function F_(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(S,k,V){we.get(S.texture).__webglTexture=k,we.get(S.depthTexture).__webglTexture=V;const W=we.get(S);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=V===void 0,W.__autoAllocateDepthBuffer||qe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,k){const V=we.get(S);V.__webglFramebuffer=k,V.__useDefaultFramebuffer=k===void 0};const O_=D.createFramebuffer();this.setRenderTarget=function(S,k=0,V=0){R=S,w=k,A=V;let W=!0,N=null,ie=!1,fe=!1;if(S){const ye=we.get(S);if(ye.__useDefaultFramebuffer!==void 0)Se.bindFramebuffer(D.FRAMEBUFFER,null),W=!1;else if(ye.__webglFramebuffer===void 0)C.setupRenderTarget(S);else if(ye.__hasExternalTextures)C.rebindTextures(S,we.get(S.texture).__webglTexture,we.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){const Ce=S.depthTexture;if(ye.__boundDepthTexture!==Ce){if(Ce!==null&&we.has(Ce)&&(S.width!==Ce.image.width||S.height!==Ce.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(S)}}const Fe=S.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(fe=!0);const Oe=we.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Oe[k])?N=Oe[k][V]:N=Oe[k],ie=!0):S.samples>0&&C.useMultisampledRTT(S)===!1?N=we.get(S).__webglMultisampledFramebuffer:Array.isArray(Oe)?N=Oe[V]:N=Oe,I.copy(S.viewport),F.copy(S.scissor),O=S.scissorTest}else I.copy(le).multiplyScalar(z).floor(),F.copy(Me).multiplyScalar(z).floor(),O=ke;if(V!==0&&(N=O_),Se.bindFramebuffer(D.FRAMEBUFFER,N)&&W&&Se.drawBuffers(S,N),Se.viewport(I),Se.scissor(F),Se.setScissorTest(O),ie){const ye=we.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+k,ye.__webglTexture,V)}else if(fe){const ye=we.get(S.texture),Fe=k;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,ye.__webglTexture,V,Fe)}else if(S!==null&&V!==0){const ye=we.get(S.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ye.__webglTexture,V)}b=-1},this.readRenderTargetPixels=function(S,k,V,W,N,ie,fe){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(_e=_e[fe]),_e){Se.bindFramebuffer(D.FRAMEBUFFER,_e);try{const ye=S.texture,Fe=ye.format,Oe=ye.type;if(!Ke.textureFormatReadable(Fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ke.textureTypeReadable(Oe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=S.width-W&&V>=0&&V<=S.height-N&&D.readPixels(k,V,W,N,Ve.convert(Fe),Ve.convert(Oe),ie)}finally{const ye=R!==null?we.get(R).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,ye)}}},this.readRenderTargetPixelsAsync=async function(S,k,V,W,N,ie,fe){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=we.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&fe!==void 0&&(_e=_e[fe]),_e){const ye=S.texture,Fe=ye.format,Oe=ye.type;if(!Ke.textureFormatReadable(Fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ke.textureTypeReadable(Oe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(k>=0&&k<=S.width-W&&V>=0&&V<=S.height-N){Se.bindFramebuffer(D.FRAMEBUFFER,_e);const Ce=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Ce),D.bufferData(D.PIXEL_PACK_BUFFER,ie.byteLength,D.STREAM_READ),D.readPixels(k,V,W,N,Ve.convert(Fe),Ve.convert(Oe),0);const nt=R!==null?we.get(R).__webglFramebuffer:null;Se.bindFramebuffer(D.FRAMEBUFFER,nt);const lt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await Dg(D,lt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Ce),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ie),D.deleteBuffer(Ce),D.deleteSync(lt),ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,k=null,V=0){S.isTexture!==!0&&(ps("WebGLRenderer: copyFramebufferToTexture function signature has changed."),k=arguments[0]||null,S=arguments[1]);const W=Math.pow(2,-V),N=Math.floor(S.image.width*W),ie=Math.floor(S.image.height*W),fe=k!==null?k.x:0,_e=k!==null?k.y:0;C.setTexture2D(S,0),D.copyTexSubImage2D(D.TEXTURE_2D,V,0,0,fe,_e,N,ie),Se.unbindTexture()};const B_=D.createFramebuffer(),z_=D.createFramebuffer();this.copyTextureToTexture=function(S,k,V=null,W=null,N=0,ie=null){S.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,S=arguments[1],k=arguments[2],ie=arguments[3]||0,V=null),ie===null&&(N!==0?(ps("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ie=N,N=0):ie=0);let fe,_e,ye,Fe,Oe,Ce,nt,lt,zt;const It=S.isCompressedTexture?S.mipmaps[ie]:S.image;if(V!==null)fe=V.max.x-V.min.x,_e=V.max.y-V.min.y,ye=V.isBox3?V.max.z-V.min.z:1,Fe=V.min.x,Oe=V.min.y,Ce=V.isBox3?V.min.z:0;else{const Ln=Math.pow(2,-N);fe=Math.floor(It.width*Ln),_e=Math.floor(It.height*Ln),S.isDataArrayTexture?ye=It.depth:S.isData3DTexture?ye=Math.floor(It.depth*Ln):ye=1,Fe=0,Oe=0,Ce=0}W!==null?(nt=W.x,lt=W.y,zt=W.z):(nt=0,lt=0,zt=0);const rt=Ve.convert(k.format),Ie=Ve.convert(k.type);let Kt;k.isData3DTexture?(C.setTexture3D(k,0),Kt=D.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(C.setTexture2DArray(k,0),Kt=D.TEXTURE_2D_ARRAY):(C.setTexture2D(k,0),Kt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,k.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,k.unpackAlignment);const dt=D.getParameter(D.UNPACK_ROW_LENGTH),Gn=D.getParameter(D.UNPACK_IMAGE_HEIGHT),Kr=D.getParameter(D.UNPACK_SKIP_PIXELS),Sn=D.getParameter(D.UNPACK_SKIP_ROWS),ra=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,It.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,It.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Fe),D.pixelStorei(D.UNPACK_SKIP_ROWS,Oe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ce);const St=S.isDataArrayTexture||S.isData3DTexture,Dn=k.isDataArrayTexture||k.isData3DTexture;if(S.isDepthTexture){const Ln=we.get(S),dn=we.get(k),xn=we.get(Ln.__renderTarget),Vc=we.get(dn.__renderTarget);Se.bindFramebuffer(D.READ_FRAMEBUFFER,xn.__webglFramebuffer),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,Vc.__webglFramebuffer);for(let hr=0;hr<ye;hr++)St&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(S).__webglTexture,N,Ce+hr),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,we.get(k).__webglTexture,ie,zt+hr)),D.blitFramebuffer(Fe,Oe,fe,_e,nt,lt,fe,_e,D.DEPTH_BUFFER_BIT,D.NEAREST);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||we.has(S)){const Ln=we.get(S),dn=we.get(k);Se.bindFramebuffer(D.READ_FRAMEBUFFER,B_),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,z_);for(let xn=0;xn<ye;xn++)St?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ln.__webglTexture,N,Ce+xn):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ln.__webglTexture,N),Dn?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,dn.__webglTexture,ie,zt+xn):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,dn.__webglTexture,ie),N!==0?D.blitFramebuffer(Fe,Oe,fe,_e,nt,lt,fe,_e,D.COLOR_BUFFER_BIT,D.NEAREST):Dn?D.copyTexSubImage3D(Kt,ie,nt,lt,zt+xn,Fe,Oe,fe,_e):D.copyTexSubImage2D(Kt,ie,nt,lt,Fe,Oe,fe,_e);Se.bindFramebuffer(D.READ_FRAMEBUFFER,null),Se.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Dn?S.isDataTexture||S.isData3DTexture?D.texSubImage3D(Kt,ie,nt,lt,zt,fe,_e,ye,rt,Ie,It.data):k.isCompressedArrayTexture?D.compressedTexSubImage3D(Kt,ie,nt,lt,zt,fe,_e,ye,rt,It.data):D.texSubImage3D(Kt,ie,nt,lt,zt,fe,_e,ye,rt,Ie,It):S.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ie,nt,lt,fe,_e,rt,Ie,It.data):S.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ie,nt,lt,It.width,It.height,rt,It.data):D.texSubImage2D(D.TEXTURE_2D,ie,nt,lt,fe,_e,rt,Ie,It);D.pixelStorei(D.UNPACK_ROW_LENGTH,dt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Gn),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Kr),D.pixelStorei(D.UNPACK_SKIP_ROWS,Sn),D.pixelStorei(D.UNPACK_SKIP_IMAGES,ra),ie===0&&k.generateMipmaps&&D.generateMipmap(Kt),Se.unbindTexture()},this.copyTextureToTexture3D=function(S,k,V=null,W=null,N=0){return S.isTexture!==!0&&(ps("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,W=arguments[1]||null,S=arguments[2],k=arguments[3],N=arguments[4]||0),ps('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,k,V,W,N)},this.initRenderTarget=function(S){we.get(S).__webglFramebuffer===void 0&&C.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?C.setTextureCube(S,0):S.isData3DTexture?C.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?C.setTexture2DArray(S,0):C.setTexture2D(S,0),Se.unbindTexture()},this.resetState=function(){w=0,A=0,R=null,Se.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}}const yr=new yu,tn=new P,Xi=new P,wt=new hn,_h={X:new P(1,0,0),Y:new P(0,1,0),Z:new P(0,0,1)},El={type:"change"},gh={type:"mouseDown",mode:null},xh={type:"mouseUp",mode:null},vh={type:"objectChange"};class iE extends v0{constructor(e,t=null){super(void 0,t);const i=new lE(this);this._root=i;const r=new dE;this._gizmo=r,i.add(r);const s=new uE;this._plane=s,i.add(s);const a=this;function o(v,y){let T=y;Object.defineProperty(a,v,{get:function(){return T!==void 0?T:y},set:function(w){T!==w&&(T=w,s[v]=w,r[v]=w,a.dispatchEvent({type:v+"-changed",value:w}),a.dispatchEvent(El))}}),a[v]=y,s[v]=y,r[v]=y}o("camera",e),o("object",void 0),o("enabled",!0),o("axis",null),o("mode","translate"),o("translationSnap",null),o("rotationSnap",null),o("scaleSnap",null),o("space","world"),o("size",1),o("dragging",!1),o("showX",!0),o("showY",!0),o("showZ",!0),o("minX",-1/0),o("maxX",1/0),o("minY",-1/0),o("maxY",1/0),o("minZ",-1/0),o("maxZ",1/0);const c=new P,u=new P,d=new hn,l=new hn,f=new P,m=new hn,_=new P,g=new P,p=new P,h=0,x=new P;o("worldPosition",c),o("worldPositionStart",u),o("worldQuaternion",d),o("worldQuaternionStart",l),o("cameraPosition",f),o("cameraQuaternion",m),o("pointStart",_),o("pointEnd",g),o("rotationAxis",p),o("rotationAngle",h),o("eye",x),this._offset=new P,this._startNorm=new P,this._endNorm=new P,this._cameraScale=new P,this._parentPosition=new P,this._parentQuaternion=new hn,this._parentQuaternionInv=new hn,this._parentScale=new P,this._worldScaleStart=new P,this._worldQuaternionInv=new hn,this._worldScale=new P,this._positionStart=new P,this._quaternionStart=new hn,this._scaleStart=new P,this._getPointer=rE.bind(this),this._onPointerDown=aE.bind(this),this._onPointerHover=sE.bind(this),this._onPointerMove=oE.bind(this),this._onPointerUp=cE.bind(this),t!==null&&this.connect()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointermove",this._onPointerHover),this.domElement.addEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerHover),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.style.touchAction="auto"}getHelper(){return this._root}pointerHover(e){if(this.object===void 0||this.dragging===!0)return;e!==null&&yr.setFromCamera(e,this.camera);const t=Ml(this._gizmo.picker[this.mode],yr);t?this.axis=t.object.name:this.axis=null}pointerDown(e){if(!(this.object===void 0||this.dragging===!0||e!=null&&e.button!==0)&&this.axis!==null){e!==null&&yr.setFromCamera(e,this.camera);const t=Ml(this._plane,yr,!0);t&&(this.object.updateMatrixWorld(),this.object.parent.updateMatrixWorld(),this._positionStart.copy(this.object.position),this._quaternionStart.copy(this.object.quaternion),this._scaleStart.copy(this.object.scale),this.object.matrixWorld.decompose(this.worldPositionStart,this.worldQuaternionStart,this._worldScaleStart),this.pointStart.copy(t.point).sub(this.worldPositionStart)),this.dragging=!0,gh.mode=this.mode,this.dispatchEvent(gh)}}pointerMove(e){const t=this.axis,i=this.mode,r=this.object;let s=this.space;if(i==="scale"?s="local":(t==="E"||t==="XYZE"||t==="XYZ")&&(s="world"),r===void 0||t===null||this.dragging===!1||e!==null&&e.button!==-1)return;e!==null&&yr.setFromCamera(e,this.camera);const a=Ml(this._plane,yr,!0);if(a){if(this.pointEnd.copy(a.point).sub(this.worldPositionStart),i==="translate")this._offset.copy(this.pointEnd).sub(this.pointStart),s==="local"&&t!=="XYZ"&&this._offset.applyQuaternion(this._worldQuaternionInv),t.indexOf("X")===-1&&(this._offset.x=0),t.indexOf("Y")===-1&&(this._offset.y=0),t.indexOf("Z")===-1&&(this._offset.z=0),s==="local"&&t!=="XYZ"?this._offset.applyQuaternion(this._quaternionStart).divide(this._parentScale):this._offset.applyQuaternion(this._parentQuaternionInv).divide(this._parentScale),r.position.copy(this._offset).add(this._positionStart),this.translationSnap&&(s==="local"&&(r.position.applyQuaternion(wt.copy(this._quaternionStart).invert()),t.search("X")!==-1&&(r.position.x=Math.round(r.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(r.position.y=Math.round(r.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(r.position.z=Math.round(r.position.z/this.translationSnap)*this.translationSnap),r.position.applyQuaternion(this._quaternionStart)),s==="world"&&(r.parent&&r.position.add(tn.setFromMatrixPosition(r.parent.matrixWorld)),t.search("X")!==-1&&(r.position.x=Math.round(r.position.x/this.translationSnap)*this.translationSnap),t.search("Y")!==-1&&(r.position.y=Math.round(r.position.y/this.translationSnap)*this.translationSnap),t.search("Z")!==-1&&(r.position.z=Math.round(r.position.z/this.translationSnap)*this.translationSnap),r.parent&&r.position.sub(tn.setFromMatrixPosition(r.parent.matrixWorld)))),r.position.x=Math.max(this.minX,Math.min(this.maxX,r.position.x)),r.position.y=Math.max(this.minY,Math.min(this.maxY,r.position.y)),r.position.z=Math.max(this.minZ,Math.min(this.maxZ,r.position.z));else if(i==="scale"){if(t.search("XYZ")!==-1){let o=this.pointEnd.length()/this.pointStart.length();this.pointEnd.dot(this.pointStart)<0&&(o*=-1),Xi.set(o,o,o)}else tn.copy(this.pointStart),Xi.copy(this.pointEnd),tn.applyQuaternion(this._worldQuaternionInv),Xi.applyQuaternion(this._worldQuaternionInv),Xi.divide(tn),t.search("X")===-1&&(Xi.x=1),t.search("Y")===-1&&(Xi.y=1),t.search("Z")===-1&&(Xi.z=1);r.scale.copy(this._scaleStart).multiply(Xi),this.scaleSnap&&(t.search("X")!==-1&&(r.scale.x=Math.round(r.scale.x/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Y")!==-1&&(r.scale.y=Math.round(r.scale.y/this.scaleSnap)*this.scaleSnap||this.scaleSnap),t.search("Z")!==-1&&(r.scale.z=Math.round(r.scale.z/this.scaleSnap)*this.scaleSnap||this.scaleSnap))}else if(i==="rotate"){this._offset.copy(this.pointEnd).sub(this.pointStart);const o=20/this.worldPosition.distanceTo(tn.setFromMatrixPosition(this.camera.matrixWorld));let c=!1;t==="XYZE"?(this.rotationAxis.copy(this._offset).cross(this.eye).normalize(),this.rotationAngle=this._offset.dot(tn.copy(this.rotationAxis).cross(this.eye))*o):(t==="X"||t==="Y"||t==="Z")&&(this.rotationAxis.copy(_h[t]),tn.copy(_h[t]),s==="local"&&tn.applyQuaternion(this.worldQuaternion),tn.cross(this.eye),tn.length()===0?c=!0:this.rotationAngle=this._offset.dot(tn.normalize())*o),(t==="E"||c)&&(this.rotationAxis.copy(this.eye),this.rotationAngle=this.pointEnd.angleTo(this.pointStart),this._startNorm.copy(this.pointStart).normalize(),this._endNorm.copy(this.pointEnd).normalize(),this.rotationAngle*=this._endNorm.cross(this._startNorm).dot(this.eye)<0?1:-1),this.rotationSnap&&(this.rotationAngle=Math.round(this.rotationAngle/this.rotationSnap)*this.rotationSnap),s==="local"&&t!=="E"&&t!=="XYZE"?(r.quaternion.copy(this._quaternionStart),r.quaternion.multiply(wt.setFromAxisAngle(this.rotationAxis,this.rotationAngle)).normalize()):(this.rotationAxis.applyQuaternion(this._parentQuaternionInv),r.quaternion.copy(wt.setFromAxisAngle(this.rotationAxis,this.rotationAngle)),r.quaternion.multiply(this._quaternionStart).normalize())}this.dispatchEvent(El),this.dispatchEvent(vh)}}pointerUp(e){e!==null&&e.button!==0||(this.dragging&&this.axis!==null&&(xh.mode=this.mode,this.dispatchEvent(xh)),this.dragging=!1,this.axis=null)}dispose(){this.disconnect(),this._root.dispose()}attach(e){return this.object=e,this._root.visible=!0,this}detach(){return this.object=void 0,this.axis=null,this._root.visible=!1,this}reset(){this.enabled&&this.dragging&&(this.object.position.copy(this._positionStart),this.object.quaternion.copy(this._quaternionStart),this.object.scale.copy(this._scaleStart),this.dispatchEvent(El),this.dispatchEvent(vh),this.pointStart.copy(this.pointEnd))}getRaycaster(){return yr}getMode(){return this.mode}setMode(e){this.mode=e}setTranslationSnap(e){this.translationSnap=e}setRotationSnap(e){this.rotationSnap=e}setScaleSnap(e){this.scaleSnap=e}setSize(e){this.size=e}setSpace(e){this.space=e}}function rE(n){if(this.domElement.ownerDocument.pointerLockElement)return{x:0,y:0,button:n.button};{const e=this.domElement.getBoundingClientRect();return{x:(n.clientX-e.left)/e.width*2-1,y:-(n.clientY-e.top)/e.height*2+1,button:n.button}}}function sE(n){if(this.enabled)switch(n.pointerType){case"mouse":case"pen":this.pointerHover(this._getPointer(n));break}}function aE(n){this.enabled&&(document.pointerLockElement||this.domElement.setPointerCapture(n.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.pointerHover(this._getPointer(n)),this.pointerDown(this._getPointer(n)))}function oE(n){this.enabled&&this.pointerMove(this._getPointer(n))}function cE(n){this.enabled&&(this.domElement.releasePointerCapture(n.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.pointerUp(this._getPointer(n)))}function Ml(n,e,t){const i=e.intersectObject(n,!0);for(let r=0;r<i.length;r++)if(i[r].object.visible||t)return i[r];return!1}const ko=new Pn,pt=new P(0,1,0),yh=new P(0,0,0),bh=new ot,No=new hn,Jo=new hn,Jn=new P,Eh=new ot,Sa=new P(1,0,0),Mr=new P(0,1,0),wa=new P(0,0,1),Uo=new P,ha=new P,ma=new P;class lE extends Bt{constructor(e){super(),this.isTransformControlsRoot=!0,this.controls=e,this.visible=!1}updateMatrixWorld(e){const t=this.controls;t.object!==void 0&&(t.object.updateMatrixWorld(),t.object.parent===null?console.error("TransformControls: The attached 3D object must be a part of the scene graph."):t.object.parent.matrixWorld.decompose(t._parentPosition,t._parentQuaternion,t._parentScale),t.object.matrixWorld.decompose(t.worldPosition,t.worldQuaternion,t._worldScale),t._parentQuaternionInv.copy(t._parentQuaternion).invert(),t._worldQuaternionInv.copy(t.worldQuaternion).invert()),t.camera.updateMatrixWorld(),t.camera.matrixWorld.decompose(t.cameraPosition,t.cameraQuaternion,t._cameraScale),t.camera.isOrthographicCamera?t.camera.getWorldDirection(t.eye).negate():t.eye.copy(t.cameraPosition).sub(t.worldPosition).normalize(),super.updateMatrixWorld(e)}dispose(){this.traverse(function(e){e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()})}}class dE extends Bt{constructor(){super(),this.isTransformControlsGizmo=!0,this.type="TransformControlsGizmo";const e=new yt({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),t=new ki({depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1,transparent:!0}),i=e.clone();i.opacity=.15;const r=t.clone();r.opacity=.5;const s=e.clone();s.color.setHex(16711680);const a=e.clone();a.color.setHex(65280);const o=e.clone();o.color.setHex(255);const c=e.clone();c.color.setHex(16711680),c.opacity=.5;const u=e.clone();u.color.setHex(65280),u.opacity=.5;const d=e.clone();d.color.setHex(255),d.opacity=.5;const l=e.clone();l.opacity=.25;const f=e.clone();f.color.setHex(16776960),f.opacity=.25,e.clone().color.setHex(16776960);const _=e.clone();_.color.setHex(7895160);const g=new Ot(0,.04,.1,12);g.translate(0,.05,0);const p=new Je(.08,.08,.08);p.translate(0,.04,0);const h=new Wt;h.setAttribute("position",new ut([0,0,0,1,0,0],3));const x=new Ot(.0075,.0075,.5,3);x.translate(0,.25,0);function v(X,G){const K=new Cr(X,.0075,3,64,G*Math.PI*2);return K.rotateY(Math.PI/2),K.rotateX(Math.PI/2),K}function y(){const X=new Wt;return X.setAttribute("position",new ut([0,0,0,1,1,1],3)),X}const T={X:[[new ne(g,s),[.5,0,0],[0,0,-Math.PI/2]],[new ne(g,s),[-.5,0,0],[0,0,Math.PI/2]],[new ne(x,s),[0,0,0],[0,0,-Math.PI/2]]],Y:[[new ne(g,a),[0,.5,0]],[new ne(g,a),[0,-.5,0],[Math.PI,0,0]],[new ne(x,a)]],Z:[[new ne(g,o),[0,0,.5],[Math.PI/2,0,0]],[new ne(g,o),[0,0,-.5],[-Math.PI/2,0,0]],[new ne(x,o),null,[Math.PI/2,0,0]]],XYZ:[[new ne(new Es(.1,0),l.clone()),[0,0,0]]],XY:[[new ne(new Je(.15,.15,.01),d.clone()),[.15,.15,0]]],YZ:[[new ne(new Je(.15,.15,.01),c.clone()),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ne(new Je(.15,.15,.01),u.clone()),[.15,0,.15],[-Math.PI/2,0,0]]]},w={X:[[new ne(new Ot(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new ne(new Ot(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new ne(new Ot(.2,0,.6,4),i),[0,.3,0]],[new ne(new Ot(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new ne(new Ot(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new ne(new Ot(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XYZ:[[new ne(new Es(.2,0),i)]],XY:[[new ne(new Je(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new ne(new Je(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ne(new Je(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]]},A={START:[[new ne(new Es(.01,2),r),null,null,null,"helper"]],END:[[new ne(new Es(.01,2),r),null,null,null,"helper"]],DELTA:[[new ti(y(),r),null,null,null,"helper"]],X:[[new ti(h,r.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new ti(h,r.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new ti(h,r.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]},R={XYZE:[[new ne(v(.5,1),_),null,[0,Math.PI/2,0]]],X:[[new ne(v(.5,.5),s)]],Y:[[new ne(v(.5,.5),a),null,[0,0,-Math.PI/2]]],Z:[[new ne(v(.5,.5),o),null,[0,Math.PI/2,0]]],E:[[new ne(v(.75,1),f),null,[0,Math.PI/2,0]]]},b={AXIS:[[new ti(h,r.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]]},E={XYZE:[[new ne(new vu(.25,10,8),i)]],X:[[new ne(new Cr(.5,.1,4,24),i),[0,0,0],[0,-Math.PI/2,-Math.PI/2]]],Y:[[new ne(new Cr(.5,.1,4,24),i),[0,0,0],[Math.PI/2,0,0]]],Z:[[new ne(new Cr(.5,.1,4,24),i),[0,0,0],[0,0,-Math.PI/2]]],E:[[new ne(new Cr(.75,.1,2,24),i)]]},I={X:[[new ne(p,s),[.5,0,0],[0,0,-Math.PI/2]],[new ne(x,s),[0,0,0],[0,0,-Math.PI/2]],[new ne(p,s),[-.5,0,0],[0,0,Math.PI/2]]],Y:[[new ne(p,a),[0,.5,0]],[new ne(x,a)],[new ne(p,a),[0,-.5,0],[0,0,Math.PI]]],Z:[[new ne(p,o),[0,0,.5],[Math.PI/2,0,0]],[new ne(x,o),[0,0,0],[Math.PI/2,0,0]],[new ne(p,o),[0,0,-.5],[-Math.PI/2,0,0]]],XY:[[new ne(new Je(.15,.15,.01),d),[.15,.15,0]]],YZ:[[new ne(new Je(.15,.15,.01),c),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ne(new Je(.15,.15,.01),u),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new ne(new Je(.1,.1,.1),l.clone())]]},F={X:[[new ne(new Ot(.2,0,.6,4),i),[.3,0,0],[0,0,-Math.PI/2]],[new ne(new Ot(.2,0,.6,4),i),[-.3,0,0],[0,0,Math.PI/2]]],Y:[[new ne(new Ot(.2,0,.6,4),i),[0,.3,0]],[new ne(new Ot(.2,0,.6,4),i),[0,-.3,0],[0,0,Math.PI]]],Z:[[new ne(new Ot(.2,0,.6,4),i),[0,0,.3],[Math.PI/2,0,0]],[new ne(new Ot(.2,0,.6,4),i),[0,0,-.3],[-Math.PI/2,0,0]]],XY:[[new ne(new Je(.2,.2,.01),i),[.15,.15,0]]],YZ:[[new ne(new Je(.2,.2,.01),i),[0,.15,.15],[0,Math.PI/2,0]]],XZ:[[new ne(new Je(.2,.2,.01),i),[.15,0,.15],[-Math.PI/2,0,0]]],XYZ:[[new ne(new Je(.2,.2,.2),i),[0,0,0]]]},O={X:[[new ti(h,r.clone()),[-1e3,0,0],null,[1e6,1,1],"helper"]],Y:[[new ti(h,r.clone()),[0,-1e3,0],[0,0,Math.PI/2],[1e6,1,1],"helper"]],Z:[[new ti(h,r.clone()),[0,0,-1e3],[0,-Math.PI/2,0],[1e6,1,1],"helper"]]};function B(X){const G=new Bt;for(const K in X)for(let z=X[K].length;z--;){const j=X[K][z][0].clone(),oe=X[K][z][1],le=X[K][z][2],Me=X[K][z][3],ke=X[K][z][4];j.name=K,j.tag=ke,oe&&j.position.set(oe[0],oe[1],oe[2]),le&&j.rotation.set(le[0],le[1],le[2]),Me&&j.scale.set(Me[0],Me[1],Me[2]),j.updateMatrix();const $=j.geometry.clone();$.applyMatrix4(j.matrix),j.geometry=$,j.renderOrder=1/0,j.position.set(0,0,0),j.rotation.set(0,0,0),j.scale.set(1,1,1),G.add(j)}return G}this.gizmo={},this.picker={},this.helper={},this.add(this.gizmo.translate=B(T)),this.add(this.gizmo.rotate=B(R)),this.add(this.gizmo.scale=B(I)),this.add(this.picker.translate=B(w)),this.add(this.picker.rotate=B(E)),this.add(this.picker.scale=B(F)),this.add(this.helper.translate=B(A)),this.add(this.helper.rotate=B(b)),this.add(this.helper.scale=B(O)),this.picker.translate.visible=!1,this.picker.rotate.visible=!1,this.picker.scale.visible=!1}updateMatrixWorld(e){const i=(this.mode==="scale"?"local":this.space)==="local"?this.worldQuaternion:Jo;this.gizmo.translate.visible=this.mode==="translate",this.gizmo.rotate.visible=this.mode==="rotate",this.gizmo.scale.visible=this.mode==="scale",this.helper.translate.visible=this.mode==="translate",this.helper.rotate.visible=this.mode==="rotate",this.helper.scale.visible=this.mode==="scale";let r=[];r=r.concat(this.picker[this.mode].children),r=r.concat(this.gizmo[this.mode].children),r=r.concat(this.helper[this.mode].children);for(let s=0;s<r.length;s++){const a=r[s];a.visible=!0,a.rotation.set(0,0,0),a.position.copy(this.worldPosition);let o;if(this.camera.isOrthographicCamera?o=(this.camera.top-this.camera.bottom)/this.camera.zoom:o=this.worldPosition.distanceTo(this.cameraPosition)*Math.min(1.9*Math.tan(Math.PI*this.camera.fov/360)/this.camera.zoom,7),a.scale.set(1,1,1).multiplyScalar(o*this.size/4),a.tag==="helper"){a.visible=!1,a.name==="AXIS"?(a.visible=!!this.axis,this.axis==="X"&&(wt.setFromEuler(ko.set(0,0,0)),a.quaternion.copy(i).multiply(wt),Math.abs(pt.copy(Sa).applyQuaternion(i).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="Y"&&(wt.setFromEuler(ko.set(0,0,Math.PI/2)),a.quaternion.copy(i).multiply(wt),Math.abs(pt.copy(Mr).applyQuaternion(i).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="Z"&&(wt.setFromEuler(ko.set(0,Math.PI/2,0)),a.quaternion.copy(i).multiply(wt),Math.abs(pt.copy(wa).applyQuaternion(i).dot(this.eye))>.9&&(a.visible=!1)),this.axis==="XYZE"&&(wt.setFromEuler(ko.set(0,Math.PI/2,0)),pt.copy(this.rotationAxis),a.quaternion.setFromRotationMatrix(bh.lookAt(yh,pt,Mr)),a.quaternion.multiply(wt),a.visible=this.dragging),this.axis==="E"&&(a.visible=!1)):a.name==="START"?(a.position.copy(this.worldPositionStart),a.visible=this.dragging):a.name==="END"?(a.position.copy(this.worldPosition),a.visible=this.dragging):a.name==="DELTA"?(a.position.copy(this.worldPositionStart),a.quaternion.copy(this.worldQuaternionStart),tn.set(1e-10,1e-10,1e-10).add(this.worldPositionStart).sub(this.worldPosition).multiplyScalar(-1),tn.applyQuaternion(this.worldQuaternionStart.clone().invert()),a.scale.copy(tn),a.visible=this.dragging):(a.quaternion.copy(i),this.dragging?a.position.copy(this.worldPositionStart):a.position.copy(this.worldPosition),this.axis&&(a.visible=this.axis.search(a.name)!==-1));continue}a.quaternion.copy(i),this.mode==="translate"||this.mode==="scale"?(a.name==="X"&&Math.abs(pt.copy(Sa).applyQuaternion(i).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="Y"&&Math.abs(pt.copy(Mr).applyQuaternion(i).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="Z"&&Math.abs(pt.copy(wa).applyQuaternion(i).dot(this.eye))>.99&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="XY"&&Math.abs(pt.copy(wa).applyQuaternion(i).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="YZ"&&Math.abs(pt.copy(Sa).applyQuaternion(i).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1),a.name==="XZ"&&Math.abs(pt.copy(Mr).applyQuaternion(i).dot(this.eye))<.2&&(a.scale.set(1e-10,1e-10,1e-10),a.visible=!1)):this.mode==="rotate"&&(No.copy(i),pt.copy(this.eye).applyQuaternion(wt.copy(i).invert()),a.name.search("E")!==-1&&a.quaternion.setFromRotationMatrix(bh.lookAt(this.eye,yh,Mr)),a.name==="X"&&(wt.setFromAxisAngle(Sa,Math.atan2(-pt.y,pt.z)),wt.multiplyQuaternions(No,wt),a.quaternion.copy(wt)),a.name==="Y"&&(wt.setFromAxisAngle(Mr,Math.atan2(pt.x,pt.z)),wt.multiplyQuaternions(No,wt),a.quaternion.copy(wt)),a.name==="Z"&&(wt.setFromAxisAngle(wa,Math.atan2(pt.y,pt.x)),wt.multiplyQuaternions(No,wt),a.quaternion.copy(wt))),a.visible=a.visible&&(a.name.indexOf("X")===-1||this.showX),a.visible=a.visible&&(a.name.indexOf("Y")===-1||this.showY),a.visible=a.visible&&(a.name.indexOf("Z")===-1||this.showZ),a.visible=a.visible&&(a.name.indexOf("E")===-1||this.showX&&this.showY&&this.showZ),a.material._color=a.material._color||a.material.color.clone(),a.material._opacity=a.material._opacity||a.material.opacity,a.material.color.copy(a.material._color),a.material.opacity=a.material._opacity,this.enabled&&this.axis&&(a.name===this.axis||this.axis.split("").some(function(c){return a.name===c}))&&(a.material.color.setHex(16776960),a.material.opacity=1)}super.updateMatrixWorld(e)}}class uE extends ne{constructor(){super(new Qa(1e5,1e5,2,2),new yt({visible:!1,wireframe:!0,side:Un,transparent:!0,opacity:.1,toneMapped:!1})),this.isTransformControlsPlane=!0,this.type="TransformControlsPlane"}updateMatrixWorld(e){let t=this.space;switch(this.position.copy(this.worldPosition),this.mode==="scale"&&(t="local"),Uo.copy(Sa).applyQuaternion(t==="local"?this.worldQuaternion:Jo),ha.copy(Mr).applyQuaternion(t==="local"?this.worldQuaternion:Jo),ma.copy(wa).applyQuaternion(t==="local"?this.worldQuaternion:Jo),pt.copy(ha),this.mode){case"translate":case"scale":switch(this.axis){case"X":pt.copy(this.eye).cross(Uo),Jn.copy(Uo).cross(pt);break;case"Y":pt.copy(this.eye).cross(ha),Jn.copy(ha).cross(pt);break;case"Z":pt.copy(this.eye).cross(ma),Jn.copy(ma).cross(pt);break;case"XY":Jn.copy(ma);break;case"YZ":Jn.copy(Uo);break;case"XZ":pt.copy(ma),Jn.copy(ha);break;case"XYZ":case"E":Jn.set(0,0,0);break}break;case"rotate":default:Jn.set(0,0,0)}Jn.length()===0?this.quaternion.copy(this.cameraQuaternion):(Eh.lookAt(tn.set(0,0,0),Jn,pt),this.quaternion.setFromRotationMatrix(Eh)),super.updateMatrixWorld(e)}}class fE{constructor(e){q(this,"yaw",{value:0});q(this,"pitch",{value:.35});q(this,"speed",12);q(this,"enabled",!0);q(this,"rmbLook",!0);q(this,"keysActive",!0);q(this,"keys",new Set);q(this,"looking",!1);this.dom=e,window.addEventListener("keydown",t=>{if(!this.keysActive||cc(t.target)){this.keys.clear();return}this.keys.add(t.code),["Space","KeyW","KeyA","KeyS","KeyD","ShiftLeft","ShiftRight","KeyC"].includes(t.code)&&t.preventDefault()},!0),window.addEventListener("keyup",t=>{if(cc(t.target)){this.keys.clear();return}this.keys.delete(t.code)},!0),window.addEventListener("blur",()=>this.keys.clear()),e.addEventListener("contextmenu",t=>{t.preventDefault(),t.stopPropagation()},!0),e.addEventListener("mousedown",t=>{var i;t.button===2&&t.preventDefault(),t.button===1&&(this.looking=!0),t.button===2&&this.rmbLook&&(this.looking=!0),(i=e.focus)==null||i.call(e)}),window.addEventListener("mouseup",t=>{(t.button===1||t.button===2)&&(this.looking=!1)}),window.addEventListener("mousemove",t=>{this.looking&&(this.yaw.value-=t.movementX*.0025,this.pitch.value-=t.movementY*.0025,this.pitch.value=Math.max(-1.55,Math.min(1.55,this.pitch.value)))}),e.addEventListener("wheel",t=>{t.preventDefault(),this.speed=Math.max(2,Math.min(80,this.speed+(t.deltaY>0?-2:2)))},{passive:!1}),e.hasAttribute("tabindex")||e.setAttribute("tabindex","0")}apply(e,t){if(!this.enabled)return 0;const i=new Pn(this.pitch.value,this.yaw.value,0,"YXZ");e.quaternion.setFromEuler(i);const r=new P(0,0,-1).applyQuaternion(e.quaternion),s=new P(1,0,0).applyQuaternion(e.quaternion);r.y=0,s.y=0,r.lengthSq()>1e-6&&r.normalize(),s.lengthSq()>1e-6&&s.normalize();const a=this.keys.has("ControlLeft")||this.keys.has("ControlRight")?3:1,o=this.speed*a*t;this.keys.has("KeyW")&&e.position.addScaledVector(r,o),this.keys.has("KeyS")&&e.position.addScaledVector(r,-o),this.keys.has("KeyA")&&e.position.addScaledVector(s,-o),this.keys.has("KeyD")&&e.position.addScaledVector(s,o);let c=0;return this.keys.has("Space")&&(c+=o),(this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("KeyC"))&&(c-=o),e.position.y+=c,c}holdingVertical(){return this.keys.has("Space")||this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("KeyC")}lookAtFlat(e){this.yaw.value=-e*Math.PI/180}}function cc(n){if(!(n instanceof HTMLElement))return!1;const e=n.tagName;return e==="INPUT"||e==="TEXTAREA"||e==="SELECT"||n.isContentEditable}var sn=Uint8Array,Cn=Uint16Array,Eu=Int32Array,Sc=new sn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),wc=new sn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),kd=new sn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ep=function(n,e){for(var t=new Cn(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new Eu(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},tp=ep(Sc,2),np=tp.b,Nd=tp.r;np[28]=258,Nd[258]=28;var ip=ep(wc,0),hE=ip.b,Mh=ip.r,Ud=new Cn(32768);for(var Mt=0;Mt<32768;++Mt){var Yi=(Mt&43690)>>1|(Mt&21845)<<1;Yi=(Yi&52428)>>2|(Yi&13107)<<2,Yi=(Yi&61680)>>4|(Yi&3855)<<4,Ud[Mt]=((Yi&65280)>>8|(Yi&255)<<8)>>1}var li=function(n,e,t){for(var i=n.length,r=0,s=new Cn(e);r<i;++r)n[r]&&++s[n[r]-1];var a=new Cn(e);for(r=1;r<e;++r)a[r]=a[r-1]+s[r-1]<<1;var o;if(t){o=new Cn(1<<e);var c=15-e;for(r=0;r<i;++r)if(n[r])for(var u=r<<4|n[r],d=e-n[r],l=a[n[r]-1]++<<d,f=l|(1<<d)-1;l<=f;++l)o[Ud[l]>>c]=u}else for(o=new Cn(i),r=0;r<i;++r)n[r]&&(o[r]=Ud[a[n[r]-1]++]>>15-n[r]);return o},or=new sn(288);for(var Mt=0;Mt<144;++Mt)or[Mt]=8;for(var Mt=144;Mt<256;++Mt)or[Mt]=9;for(var Mt=256;Mt<280;++Mt)or[Mt]=7;for(var Mt=280;Mt<288;++Mt)or[Mt]=8;var Ha=new sn(32);for(var Mt=0;Mt<32;++Mt)Ha[Mt]=5;var mE=li(or,9,0),pE=li(or,9,1),_E=li(Ha,5,0),gE=li(Ha,5,1),Sl=function(n){for(var e=n[0],t=1;t<n.length;++t)n[t]>e&&(e=n[t]);return e},Xn=function(n,e,t){var i=e/8|0;return(n[i]|n[i+1]<<8)>>(e&7)&t},wl=function(n,e){var t=e/8|0;return(n[t]|n[t+1]<<8|n[t+2]<<16)>>(e&7)},Mu=function(n){return(n+7)/8|0},rp=function(n,e,t){return(t==null||t>n.length)&&(t=n.length),new sn(n.subarray(e,t))},xE=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Yn=function(n,e,t){var i=new Error(e||xE[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Yn),!t)throw i;return i},vE=function(n,e,t,i){var r=n.length,s=0;if(!r||e.f&&!e.l)return t||new sn(0);var a=!t,o=a||e.i!=2,c=e.i;a&&(t=new sn(r*3));var u=function(it){var Be=t.length;if(it>Be){var at=new sn(Math.max(Be*2,it));at.set(t),t=at}},d=e.f||0,l=e.p||0,f=e.b||0,m=e.l,_=e.d,g=e.m,p=e.n,h=r*8;do{if(!m){d=Xn(n,l,1);var x=Xn(n,l+1,3);if(l+=3,x)if(x==1)m=pE,_=gE,g=9,p=5;else if(x==2){var w=Xn(n,l,31)+257,A=Xn(n,l+10,15)+4,R=w+Xn(n,l+5,31)+1;l+=14;for(var b=new sn(R),E=new sn(19),I=0;I<A;++I)E[kd[I]]=Xn(n,l+I*3,7);l+=A*3;for(var F=Sl(E),O=(1<<F)-1,B=li(E,F,1),I=0;I<R;){var X=B[Xn(n,l,O)];l+=X&15;var v=X>>4;if(v<16)b[I++]=v;else{var G=0,K=0;for(v==16?(K=3+Xn(n,l,3),l+=2,G=b[I-1]):v==17?(K=3+Xn(n,l,7),l+=3):v==18&&(K=11+Xn(n,l,127),l+=7);K--;)b[I++]=G}}var z=b.subarray(0,w),j=b.subarray(w);g=Sl(z),p=Sl(j),m=li(z,g,1),_=li(j,p,1)}else Yn(1);else{var v=Mu(l)+4,y=n[v-4]|n[v-3]<<8,T=v+y;if(T>r){c&&Yn(0);break}o&&u(f+y),t.set(n.subarray(v,T),f),e.b=f+=y,e.p=l=T*8,e.f=d;continue}if(l>h){c&&Yn(0);break}}o&&u(f+131072);for(var oe=(1<<g)-1,le=(1<<p)-1,Me=l;;Me=l){var G=m[wl(n,l)&oe],ke=G>>4;if(l+=G&15,l>h){c&&Yn(0);break}if(G||Yn(2),ke<256)t[f++]=ke;else if(ke==256){Me=l,m=null;break}else{var $=ke-254;if(ke>264){var I=ke-257,ee=Sc[I];$=Xn(n,l,(1<<ee)-1)+np[I],l+=ee}var de=_[wl(n,l)&le],se=de>>4;de||Yn(3),l+=de&15;var j=hE[se];if(se>3){var ee=wc[se];j+=wl(n,l)&(1<<ee)-1,l+=ee}if(l>h){c&&Yn(0);break}o&&u(f+131072);var be=f+$;if(f<j){var Ae=s-j,Ne=Math.min(j,be);for(Ae+f<0&&Yn(3);f<Ne;++f)t[f]=i[Ae+f]}for(;f<be;++f)t[f]=t[f-j]}}e.l=m,e.p=Me,e.b=f,e.f=d,m&&(d=1,e.m=g,e.d=_,e.n=p)}while(!d);return f!=t.length&&a?rp(t,0,f):t.subarray(0,f)},yi=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},pa=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Tl=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var r=t.length,s=t.slice();if(!r)return{t:ap,l:0};if(r==1){var a=new sn(t[0].s+1);return a[t[0].s]=1,{t:a,l:1}}t.sort(function(T,w){return T.f-w.f}),t.push({s:-1,f:25001});var o=t[0],c=t[1],u=0,d=1,l=2;for(t[0]={s:-1,f:o.f+c.f,l:o,r:c};d!=r-1;)o=t[t[u].f<t[l].f?u++:l++],c=t[u!=d&&t[u].f<t[l].f?u++:l++],t[d++]={s:-1,f:o.f+c.f,l:o,r:c};for(var f=s[0].s,i=1;i<r;++i)s[i].s>f&&(f=s[i].s);var m=new Cn(f+1),_=Fd(t[d-1],m,0);if(_>e){var i=0,g=0,p=_-e,h=1<<p;for(s.sort(function(w,A){return m[A.s]-m[w.s]||w.f-A.f});i<r;++i){var x=s[i].s;if(m[x]>e)g+=h-(1<<_-m[x]),m[x]=e;else break}for(g>>=p;g>0;){var v=s[i].s;m[v]<e?g-=1<<e-m[v]++-1:++i}for(;i>=0&&g;--i){var y=s[i].s;m[y]==e&&(--m[y],++g)}_=e}return{t:new sn(m),l:_}},Fd=function(n,e,t){return n.s==-1?Math.max(Fd(n.l,e,t+1),Fd(n.r,e,t+1)):e[n.s]=t},Sh=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new Cn(++e),i=0,r=n[0],s=1,a=function(c){t[i++]=c},o=1;o<=e;++o)if(n[o]==r&&o!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)a(32754);s>2&&(a(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(a(r),--s;s>6;s-=6)a(8304);s>2&&(a(s-3<<5|8208),s=0)}for(;s--;)a(r);s=1,r=n[o]}return{c:t.subarray(0,i),n:e}},_a=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},sp=function(n,e,t){var i=t.length,r=Mu(e+2);n[r]=i&255,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=t[s];return(r+4+i)*8},wh=function(n,e,t,i,r,s,a,o,c,u,d){yi(e,d++,t),++r[256];for(var l=Tl(r,15),f=l.t,m=l.l,_=Tl(s,15),g=_.t,p=_.l,h=Sh(f),x=h.c,v=h.n,y=Sh(g),T=y.c,w=y.n,A=new Cn(19),R=0;R<x.length;++R)++A[x[R]&31];for(var R=0;R<T.length;++R)++A[T[R]&31];for(var b=Tl(A,7),E=b.t,I=b.l,F=19;F>4&&!E[kd[F-1]];--F);var O=u+5<<3,B=_a(r,or)+_a(s,Ha)+a,X=_a(r,f)+_a(s,g)+a+14+3*F+_a(A,E)+2*A[16]+3*A[17]+7*A[18];if(c>=0&&O<=B&&O<=X)return sp(e,d,n.subarray(c,c+u));var G,K,z,j;if(yi(e,d,1+(X<B)),d+=2,X<B){G=li(f,m,0),K=f,z=li(g,p,0),j=g;var oe=li(E,I,0);yi(e,d,v-257),yi(e,d+5,w-1),yi(e,d+10,F-4),d+=14;for(var R=0;R<F;++R)yi(e,d+3*R,E[kd[R]]);d+=3*F;for(var le=[x,T],Me=0;Me<2;++Me)for(var ke=le[Me],R=0;R<ke.length;++R){var $=ke[R]&31;yi(e,d,oe[$]),d+=E[$],$>15&&(yi(e,d,ke[R]>>5&127),d+=ke[R]>>12)}}else G=mE,K=or,z=_E,j=Ha;for(var R=0;R<o;++R){var ee=i[R];if(ee>255){var $=ee>>18&31;pa(e,d,G[$+257]),d+=K[$+257],$>7&&(yi(e,d,ee>>23&31),d+=Sc[$]);var de=ee&31;pa(e,d,z[de]),d+=j[de],de>3&&(pa(e,d,ee>>5&8191),d+=wc[de])}else pa(e,d,G[ee]),d+=K[ee]}return pa(e,d,G[256]),d+K[256]},yE=new Eu([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),ap=new sn(0),bE=function(n,e,t,i,r,s){var a=s.z||n.length,o=new sn(i+a+5*(1+Math.ceil(a/7e3))+r),c=o.subarray(i,o.length-r),u=s.l,d=(s.r||0)&7;if(e){d&&(c[0]=s.r>>3);for(var l=yE[e-1],f=l>>13,m=l&8191,_=(1<<t)-1,g=s.p||new Cn(32768),p=s.h||new Cn(_+1),h=Math.ceil(t/3),x=2*h,v=function(D){return(n[D]^n[D+1]<<h^n[D+2]<<x)&_},y=new Eu(25e3),T=new Cn(288),w=new Cn(32),A=0,R=0,b=s.i||0,E=0,I=s.w||0,F=0;b+2<a;++b){var O=v(b),B=b&32767,X=p[O];if(g[B]=X,p[O]=B,I<=b){var G=a-b;if((A>7e3||E>24576)&&(G>423||!u)){d=wh(n,c,0,y,T,w,R,E,F,b-F,d),E=A=R=0,F=b;for(var K=0;K<286;++K)T[K]=0;for(var K=0;K<30;++K)w[K]=0}var z=2,j=0,oe=m,le=B-X&32767;if(G>2&&O==v(b-le))for(var Me=Math.min(f,G)-1,ke=Math.min(32767,b),$=Math.min(258,G);le<=ke&&--oe&&B!=X;){if(n[b+z]==n[b+z-le]){for(var ee=0;ee<$&&n[b+ee]==n[b+ee-le];++ee);if(ee>z){if(z=ee,j=le,ee>Me)break;for(var de=Math.min(le,ee-2),se=0,K=0;K<de;++K){var be=b-le+K&32767,Ae=g[be],Ne=be-Ae&32767;Ne>se&&(se=Ne,X=be)}}}B=X,X=g[B],le+=B-X&32767}if(j){y[E++]=268435456|Nd[z]<<18|Mh[j];var it=Nd[z]&31,Be=Mh[j]&31;R+=Sc[it]+wc[Be],++T[257+it],++w[Be],I=b+z,++A}else y[E++]=n[b],++T[n[b]]}}for(b=Math.max(b,I);b<a;++b)y[E++]=n[b],++T[n[b]];d=wh(n,c,u,y,T,w,R,E,F,b-F,d),u||(s.r=d&7|c[d/8|0]<<3,d-=7,s.h=p,s.p=g,s.i=b,s.w=I)}else{for(var b=s.w||0;b<a+u;b+=65535){var at=b+65535;at>=a&&(c[d/8|0]=u,at=a),d=sp(c,d+1,n.subarray(b,at))}s.i=a}return rp(o,0,i+Mu(d)+r)},op=function(){var n=1,e=0;return{p:function(t){for(var i=n,r=e,s=t.length|0,a=0;a!=s;){for(var o=Math.min(a+2655,s);a<o;++a)r+=i+=t[a];i=(i&65535)+15*(i>>16),r=(r&65535)+15*(r>>16)}n=i,e=r},d:function(){return n%=65521,e%=65521,(n&255)<<24|(n&65280)<<8|(e&255)<<8|e>>8}}},EE=function(n,e,t,i,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),a=new sn(s.length+n.length);a.set(s),a.set(n,s.length),n=a,r.w=s.length}return bE(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,r)},cp=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8},ME=function(n,e){var t=e.level,i=t==0?0:t<6?1:t==9?3:2;if(n[0]=120,n[1]=i<<6|(e.dictionary&&32),n[1]|=31-(n[0]<<8|n[1])%31,e.dictionary){var r=op();r.p(e.dictionary),cp(n,2,r.d())}},SE=function(n,e){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&Yn(6,"invalid zlib data"),(n[1]>>5&1)==1&&Yn(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};function MT(n,e){e||(e={});var t=op();t.p(n);var i=EE(n,e,e.dictionary?6:2,4);return ME(i,e),cp(i,i.length-4,t.d()),i}function wE(n,e){return vE(n.subarray(SE(n),-4),{i:2},e,e)}var TE=typeof TextDecoder<"u"&&new TextDecoder,AE=0;try{TE.decode(ap,{stream:!0}),AE=1}catch{}const Et=16,lp=Et*Et*Et*2,Ni=0,Zi=1,$s=2,ui=3,Ja=4,bn=0,Xs=1,ta=2,cr=3,Tc=4,Su=5,wu=6,CE=7,RE=8,eo=9,Ac=10,Cc=11,Rc=12,dp=13,Tu=14,IE=15,PE=16,DE=17,LE=18,kE=19,NE=20,UE=21,FE=22,OE=23,BE=24,zE=25,HE=26,GE=27,VE=28,WE=29,$E=30,XE=31,YE=32,qE=33,KE=34,ZE=35,jE=36,QE=37,JE=38,eM=39,tM=40,nM=41,Au=42,iM=43,rM=44,sM=45,up=46;function aM(n,e=0){return(e&15)<<4|n&15}function oM(n){return{state:n&15,color:n>>4&15}}function xt(n){return Math.floor(n/Et)}function us(n){return(n%Et+Et)%Et}function cM(n){const e=atob(n),t=new Uint8Array(e.length);for(let r=0;r<e.length;r++)t[r]=e.charCodeAt(r);const i=wE(t);if(i.length!==lp)throw new Error(`Bad chunk size ${i.length}`);return i}function Cu(n,e,t,i){const r=(e+i*Et+t*Et*Et)*2,{state:s,color:a}=oM(n[r]),o=n[r+1];return{state:s,color:a,kind:o&127,userDefined:(o&128)!==0}}function lM(n,e,t,i,r,s,a,o=0){const c=(e+i*Et+t*Et*Et)*2;n[c]=aM(r,o),n[c+1]=s&127|(a?128:0)}function dM(){return new Uint8Array(lp)}function ga(n,e,t){return`${n},${e},${t}`}function Od(n,e){const t=document.createElement("canvas");t.width=16,t.height=16;const i=t.getContext("2d");i.fillStyle=n,i.fillRect(0,0,16,16),i.fillStyle=e;for(let s=0;s<24;s++)i.fillRect(s*7%16,s*11%16,1,1);i.strokeStyle="rgba(0,0,0,0.35)",i.strokeRect(.5,.5,15,15);const r=new l0(t);return r.magFilter=_n,r.minFilter=_n,r.colorSpace=fn,r}function Th(n,e){const t=parseInt(n.slice(1),16),i=Math.round((t>>16&255)*e),r=Math.round((t>>8&255)*e),s=Math.round((t&255)*e);return`#${(i<<16|r<<8|s).toString(16).padStart(6,"0")}`}const Bd=["#ffffff","#e74c3c","#e67e22","#f1c40f","#2ecc71","#1abc9c","#3498db","#9b59b6","#e91e63","#795548","#607d8b","#ff5722","#00bcd4","#8bc34a","#ffeb3b","#9e9e9e"],zd={[Xs]:["#5a5a66","#3a3a44"],[ta]:["#c88228","#8a5010"],[cr]:["#aa6e32","#6e4018"],[Tc]:["#787882","#505058"],[Su]:["#966028","#603818"],[wu]:["#8c5028","#503018"],[CE]:["#966432","#5a3c1e"],[RE]:["#2864c8","#184890"],[eo]:["#8a8a92","#5a5a62"],[Rc]:["#8a9aaa","#5a6a7a"],[dp]:["#c05050","#802828"],[Tu]:["#7a8a9a","#4a5a6a"],[Ac]:["#b432b4","#701870"],[Cc]:["#2f6bff","#1a3d99"],[IE]:["#6a6a72","#3a3a42"],[PE]:["#c04050","#802028"],[DE]:["#403060","#201840"],[LE]:["#5a4a3a","#3a2a1a"],[kE]:["#7a7a82","#4a4a52"],[NE]:["#6a7078","#3a4048"],[UE]:["#8a6040","#5a3020"],[FE]:["#5a7050","#3a4830"],[OE]:["#8a7a50","#5a4a30"],[BE]:["#706080","#403050"],[zE]:["#505058","#303038"],[HE]:["#605040","#403020"],[GE]:["#a05020","#603010"],[VE]:["#8a6a40","#5a4020"],[WE]:["#5a7030","#3a4818"],[$E]:["#4a4a52","#2a2a32"],[XE]:["#60d0e0","#308090"],[YE]:["#6a4030","#3a2018"],[qE]:["#8a5030","#5a2818"],[KE]:["#707078","#404048"],[ZE]:["#808088","#505058"],[jE]:["#204040","#102828"],[QE]:["#705090","#403060"],[JE]:["#5a5a62","#3a3a42"],[eM]:["#6a6a72","#4a4a52"],[tM]:["#6a6a72","#4a4a52"],[nM]:["#8c5028","#503018"],[Au]:["#7ec8f0","#4aa0d0"],[sM]:["#888890","#585860"],[up]:["#8c6030","#503818"],[iM]:["#c0a030","#806018"],[rM]:["#d0a040","#907020"],0:["#6e6e7a","#484852"]};function fs(n,e,t=!1,i=1){let[r,s]=zd[n]??zd[0];return t&&(r=Th(r,.7),s=Th(s,.7)),new Pd({map:Od(r,s),transparent:i<1,opacity:i,depthWrite:i>=1})}class uM{constructor(){q(this,"byKind",new Map);q(this,"byKindProbable",new Map);q(this,"byKindWeak",new Map);q(this,"tinted",new Map);q(this,"passable");q(this,"airConfirmed");q(this,"showAir",!1);q(this,"defaultSolid");q(this,"defaultProbable");q(this,"defaultWeak");this.passable=new Pd({map:Od("#28643c","#184828"),transparent:!0,opacity:.25,depthWrite:!1}),this.airConfirmed=new Pd({map:Od("#7fd4ff","#4aa8e0"),transparent:!0,opacity:.18,depthWrite:!1}),this.airConfirmed.userData.isAir=!0,this.defaultSolid=fs(0),this.defaultProbable=fs(0,void 0,!0),this.defaultWeak=fs(0,void 0,!0,.55);for(const e of Object.keys(zd).map(Number)){if(e===0)continue;const t=e===Au?.35:1;this.byKind.set(e,fs(e,void 0,!1,t)),this.byKindProbable.set(e,fs(e,void 0,!0,t<1?t:1)),this.byKindWeak.set(e,fs(e,void 0,!0,t<1?Math.min(t,.55):.55))}}materialFor(e,t,i=0,r=!1){if(e===Ni&&t===0)return null;if(e===Zi&&t===0)return r&&this.showAir?this.airConfirmed:null;const s=e===Ja,a=e===$s;let o=null;if(t!==0&&(s&&this.byKindWeak.has(t)?o=this.byKindWeak.get(t):a&&this.byKindProbable.has(t)?o=this.byKindProbable.get(t):this.byKind.has(t)&&(o=this.byKind.get(t))),!o){if(e===Zi)return this.passable;s?o=this.defaultWeak:o=a?this.defaultProbable:this.defaultSolid}if(i>0&&i<Bd.length){const c=`${e}:${t}:${i}`;let u=this.tinted.get(c);return u||(u=o.clone(),u.color=new Ye(Bd[i]),this.tinted.set(c,u)),u}return o}}function fM(n){return n===wu||n===Au?Zi:ui}const fp=[{id:3,label:"Barrel",itemId:"barrel"},{id:5,label:"Crafting table",itemId:"crafting_table"},{id:15,label:"Anvil",itemId:"anvil"},{id:16,label:"Bed",itemId:"red_bed"},{id:17,label:"Enchanting table",itemId:"enchanting_table"},{id:18,label:"Smithing table",itemId:"smithing_table"},{id:19,label:"Grindstone",itemId:"grindstone"},{id:20,label:"Stonecutter",itemId:"stonecutter"},{id:21,label:"Loom",itemId:"loom"},{id:22,label:"Cartography table",itemId:"cartography_table"},{id:23,label:"Fletching table",itemId:"fletching_table"},{id:24,label:"Brewing stand",itemId:"brewing_stand"},{id:25,label:"Blast furnace",itemId:"blast_furnace"},{id:26,label:"Smoker",itemId:"smoker"},{id:27,label:"Campfire",itemId:"campfire"},{id:28,label:"Lectern",itemId:"lectern"},{id:29,label:"Composter",itemId:"composter"},{id:30,label:"Cauldron",itemId:"cauldron"},{id:31,label:"Beacon",itemId:"beacon"},{id:32,label:"Jukebox",itemId:"jukebox"},{id:33,label:"Note block",itemId:"note_block"},{id:34,label:"Lever",itemId:"lever"},{id:35,label:"Button",itemId:"stone_button"},{id:36,label:"Ender chest",itemId:"ender_chest"},{id:37,label:"Shulker box",itemId:"shulker_box"},{id:38,label:"Hopper",itemId:"hopper"},{id:39,label:"Dispenser",itemId:"dispenser"},{id:40,label:"Dropper",itemId:"dropper"},{id:6,label:"Door",itemId:"oak_door"},{id:41,label:"Trapdoor",itemId:"oak_trapdoor"},{id:42,label:"Fence gate",itemId:"oak_fence_gate"},{id:43,label:"Bell",itemId:"bell"},{id:44,label:"Chest (marker)",itemId:"chest"},{id:45,label:"Wall",itemId:"cobblestone"},{id:46,label:"Fence",itemId:"oak_fence"}];function hM(n){const e=document.createElement("img");return e.src=`https://minecraft.wiki/images/Invicon_${n.split("_").map(t=>t.charAt(0).toUpperCase()+t.slice(1)).join("_")}.png`,e.alt=n,e.width=20,e.height=20,e.onerror=()=>{e.style.display="none"},e}class mM{constructor(){q(this,"chunks",new Map);q(this,"known",new Map);q(this,"version",0)}remember(e,t,i){this.known.set(ga(e,t,i),{cx:e,cy:t,cz:i})}putFull(e,t,i,r,s){const a=cM(s);if(r===0&&Ch(a))return;const o=ga(e,t,i);this.remember(e,t,i),this.chunks.set(o,{cx:e,cy:t,cz:i,version:r,raw:a,dirtyMesh:!0}),this.version++}pruneEmpty(){for(const[e,t]of[...this.chunks.entries()])t.version===0&&Ch(t.raw)&&(this.chunks.delete(e),this.known.delete(e),this.version++)}dropOutside(e,t,i,r=[]){const s=Math.max(0,i),a=[{cx:e,cz:t},...r];let o=!1;for(const[c,u]of[...this.chunks.entries()])a.some(l=>Math.max(Math.abs(u.cx-l.cx),Math.abs(u.cz-l.cz))<=s)||(this.chunks.delete(c),o=!0);o&&this.version++}knownInXZ(e,t,i){const r=Math.max(0,i),s=[];for(const a of this.known.values())Math.max(Math.abs(a.cx-e),Math.abs(a.cz-t))<=r&&s.push(a);return s}ensure(e,t,i){const r=ga(e,t,i);let s=this.chunks.get(r);return s||(s={cx:e,cy:t,cz:i,version:0,raw:dM(),dirtyMesh:!0},this.chunks.set(r,s)),this.remember(e,t,i),s}get(e,t,i){const r=this.chunks.get(ga(xt(e),xt(t),xt(i)));return r?Cu(r.raw,us(e),us(t),us(i)):{state:Ni,kind:bn,userDefined:!1,color:0}}set(e,t,i,r,s,a,o=0){const c=xt(e),u=xt(t),d=xt(i),l=this.ensure(c,u,d);lM(l.raw,us(e),us(t),us(i),r,s,a,o),l.dirtyMesh=!0,l.version++,this.version++}applyDelta(e){const t=ga(xt(e.x),xt(e.y),xt(e.z));this.chunks.has(t)&&this.set(e.x,e.y,e.z,e.state,e.kind,e.userDefined,e.color??0)}paintPositions(e,t,i,r=!1,s=0){const a=[],o=[],c=new Set,u=new Map,d=(l,f,m)=>{const _=`${l},${f},${m}`;if(c.has(_))return;c.add(_);const g=this.get(l,f,m);a.push({x:l,y:f,z:m,state:g.state,kind:g.kind,userDefined:g.userDefined,color:g.color})};for(const l of e){d(l.x,l.y,l.z),this.set(l.x,l.y,l.z,t,i,!0,s),o.push({x:l.x,y:l.y,z:l.z,state:t,kind:i,userDefined:!0,color:s});const f=`${l.x},${l.z}`,m=u.get(f);(m===void 0||l.y>m)&&u.set(f,l.y)}if(r&&u.size>0)for(const[l,f]of u){const[m,_]=l.split(","),g=Number(m),p=Number(_);for(let h=f+1;h<=f+2;h++){const x=this.get(g,h,p);Ah(x)&&(d(g,h,p),this.set(g,h,p,Zi,bn,!0,0),o.push({x:g,y:h,z:p,state:Zi,kind:bn,userDefined:!0,color:0}))}}return{before:a,after:o}}paintBodyAir(e){const t=[],i=[],r=new Set,s=(a,o,c)=>{const u=`${a},${o},${c}`;if(r.has(u))return;r.add(u);const d=this.get(a,o,c);t.push({x:a,y:o,z:c,state:d.state,kind:d.kind,userDefined:d.userDefined,color:d.color})};for(const a of e){const o=this.get(a.x,a.y,a.z);if(pM(o))for(let c=a.y+1;c<=a.y+2;c++){const u=this.get(a.x,c,a.z);Ah(u)&&(s(a.x,c,a.z),this.set(a.x,c,a.z,Zi,bn,!0,0),i.push({x:a.x,y:c,z:a.z,state:Zi,kind:bn,userDefined:!0,color:0}))}}return{before:t,after:i}}markClean(e){const t=this.chunks.get(e);t&&(t.dirtyMesh=!1)}}function Ah(n){return!(n.kind!==bn||n.state===ui||n.state===$s||n.state===Ja)}function pM(n){return n.kind===eo?!0:n.state===ui||n.state===$s||n.state===Ja}function Ch(n){for(let e=0;e<n.length;e++)if(n[e]!==0)return!1;return!0}class _M{constructor(e){q(this,"group",new Ut);q(this,"meshes",new Map);q(this,"box",new Je(1,1,1));q(this,"atlas");q(this,"skipUnitCells",new Set);q(this,"lastSyncMs",0);q(this,"lastVisible",0);q(this,"lastDirty",0);this.atlas=e}setSkippedCells(e){this.skipUnitCells=new Set(e)}get root(){return this.group}sync(e,t,i,r,s=!1,a){const o=new Set;let c=0,u=0;const d=performance.now();for(const[l,f]of e.chunks){if(a){const m=Math.abs(f.cx-a.centerCx),_=Math.abs(f.cz-a.centerCz);if(Math.max(m,_)>a.chunkRadius){const g=this.meshes.get(l);g&&(this.group.remove(g),Al(g),this.meshes.delete(l));continue}}o.add(l),c++,!(!s&&!f.dirtyMesh&&this.meshes.has(l))&&(u++,this.rebuild(l,f,t,i,r),e.markClean(l))}for(const l of[...this.meshes.keys()])if(!o.has(l)){const f=this.meshes.get(l);this.group.remove(f),Al(f),this.meshes.delete(l)}this.lastSyncMs=performance.now()-d,this.lastVisible=c,this.lastDirty=u}invalidateAll(e){for(const t of e.chunks.values())t.dirtyMesh=!0}rebuild(e,t,i,r,s){const a=this.meshes.get(e);a&&(this.group.remove(a),Al(a));const o=new Map,c=t.cx*Et,u=t.cy*Et,d=t.cz*Et,l=new ot,f=new ot,m=this.skipUnitCells,_=(p,h)=>{let x=o.get(p);x||(x=[],o.set(p,x)),x.push(h.clone())};for(let p=0;p<Et;p++){const h=u+p;if(!(i&&(h<r||h>s)))for(let x=0;x<Et;x++)for(let v=0;v<Et;v++){const y=Cu(t.raw,x,p,v);if(y.kind===Cc)continue;const T=c+x,w=d+v;if(m.has(`${T},${h},${w}`))continue;const A=this.atlas.materialFor(y.state,y.kind,y.color,y.userDefined);A&&(y.kind===Rc?(l.makeTranslation(T+.5,h+.25,w+.5),f.makeScale(1,.5,1),l.multiply(f),_(A,l)):y.kind===dp?(l.makeTranslation(T+.5,h+1/32,w+.5),f.makeScale(1,1/16,1),l.multiply(f),_(A,l)):y.kind===Tu?(l.makeTranslation(T+.5,h+.25,w+.5),f.makeScale(1,.5,1),l.multiply(f),_(A,l),l.makeTranslation(T+.5,h+.75,w+.25),f.makeScale(1,.5,.5),l.multiply(f),_(A,l)):y.kind===up?(l.makeTranslation(T+.5,h+.5,w+.5),f.makeScale(.25,1,.25),l.multiply(f),_(A,l)):(l.makeTranslation(T+.5,h+.5,w+.5),_(A,l)))}}const g=new Ut;g.name=e;for(const[p,h]of o){if(h.length===0)continue;const x=new a0(this.box,p,h.length);x.castShadow=!1,x.receiveShadow=!0,p.userData.isAir&&(x.userData.isAir=!0,x.raycast=()=>{},x.renderOrder=-1);for(let v=0;v<h.length;v++)x.setMatrixAt(v,h[v]);x.instanceMatrix.needsUpdate=!0,g.add(x)}this.group.add(g),this.meshes.set(e,g)}}function Al(n){n.traverse(e=>{var i,r;const t=e;t.isMesh&&((r=(i=t.geometry)==null?void 0:i.dispose)==null||r.call(i))})}function Hr(n,e,t,i,r){const s=`${t},${i},${r}`;e.has(s)||(e.add(s),n.push({x:t,y:i,z:r}))}function Rh(n,e){const t=[],i=new Set,r=Math.min(n.x,e.x),s=Math.max(n.x,e.x),a=Math.min(n.y,e.y),o=Math.max(n.y,e.y),c=Math.min(n.z,e.z),u=Math.max(n.z,e.z);for(let d=r;d<=s;d++)for(let l=a;l<=o;l++)for(let f=c;f<=u;f++)Hr(t,i,d,l,f);return t}function gM(n,e,t=1){const i=[],r=new Set,s=Math.min(n.x,e.x),a=Math.max(n.x,e.x),o=Math.min(n.z,e.z),c=Math.max(n.z,e.z),u=n.y,d=Math.max(1,t);for(let l=s;l<=a;l++)for(let f=o;f<=c;f++)for(let m=0;m<d;m++)Hr(i,r,l,u-m,f);return i}function xM(n,e,t=3,i=1){const r=[],s=new Set,a=Math.abs(e.x-n.x),o=Math.abs(e.z-n.z),c=n.y===e.y?n.y:Math.min(n.y,e.y),u=n.y===e.y?n.y+Math.max(1,t)-1:Math.max(n.y,e.y),d=Math.max(1,i),l=hp(n.x,n.z,e.x,e.z),f=o>=a?1:0,m=a>o?1:0;for(const _ of l)for(let g=0;g<d;g++){const p=_.x+f*g,h=_.z+m*g;for(let x=c;x<=u;x++)Hr(r,s,p,x,h)}return r}function vM(n,e,t=3){const i=[],r=new Set,s=Math.min(n.x,e.x),a=Math.max(n.x,e.x),o=Math.min(n.z,e.z),c=Math.max(n.z,e.z),u=n.y,d=n.y+Math.max(1,t)-1,l=(s+a)/2,f=(o+c)/2,m=Math.max(.5,(a-s)/2+.5),_=Math.max(.5,(c-o)/2+.5);for(let g=s;g<=a;g++)for(let p=o;p<=c;p++){const h=(g+.5-l)/m,x=(p+.5-f)/_;if(!(h*h+x*x>1.05))for(let v=u;v<=d;v++)Hr(i,r,g,v,p)}if(i.length===0)for(let g=u;g<=d;g++)Hr(i,r,n.x,g,n.z);return i}function yM(n,e){const t=[],i=new Set;for(const r of SM(n.x,n.y,n.z,e.x,e.y,e.z))Hr(t,i,r.x,r.y,r.z);return t}function bM(n,e){const t=[],i=new Set,r=hp(n.x,n.z,e.x,e.z);for(let s=0;s<r.length;s++){const a=r[s];Hr(t,i,a.x,n.y+s,a.z)}return t}function EM(n){return n==="floor"||n==="cylinder"||n==="slab_stairs"}function Hd(n,e,t,i={}){const r=i.height??3,s=i.thickness??1;switch(n){case"floor":return gM(e,t,s);case"slab_stairs":return bM(e,t);case"wall":return xM(e,t,r,s);case"cylinder":return vM(e,t,r);case"line":case"erase":return n==="erase"?Rh(e,t):yM(e,t);case"cube":default:return Rh(e,t)}}function MM(n){if(n.length===0)return null;let e=n[0].x,t=n[0].y,i=n[0].z,r=e,s=t,a=i;for(const o of n)e=Math.min(e,o.x),t=Math.min(t,o.y),i=Math.min(i,o.z),r=Math.max(r,o.x),s=Math.max(s,o.y),a=Math.max(a,o.z);return{minX:e,minY:t,minZ:i,maxX:r,maxY:s,maxZ:a}}function hp(n,e,t,i){const r=[];let s=n,a=e;const o=Math.abs(t-n),c=Math.abs(i-e),u=n<t?1:-1,d=e<i?1:-1;let l=o-c;for(;r.push({x:s,z:a}),!(s===t&&a===i);){const f=2*l;f>-c&&(l-=c,s+=u),f<o&&(l+=o,a+=d)}return r}function SM(n,e,t,i,r,s){const a=[];let o=n,c=e,u=t;const d=Math.abs(i-n),l=Math.abs(r-e),f=Math.abs(s-t),m=n<i?1:-1,_=e<r?1:-1,g=t<s?1:-1,p=Math.max(d,l,f);let h=p/2,x=p/2,v=p/2;for(let y=0;y<=p;y++)a.push({x:o,y:c,z:u}),h-=d,h<0&&(h+=p,o+=m),x-=l,x<0&&(x+=p,c+=_),v-=f,v<0&&(v+=p,u+=g);return a}const wM=80;function TM(n){switch(n.kind){case"cells":return n.before.length===0&&n.after.length===0;case"area":return n.before==null&&n.after==null;case"designation":return n.positions.length===0;case"container":return n.before.length===0&&n.after.length===0}}class AM{constructor(){q(this,"stack",[]);q(this,"index",-1)}push(e){TM(e)||(this.stack.length=this.index+1,this.stack.push(e),this.stack.length>wM?this.stack.shift():this.index++,this.index=this.stack.length-1)}canUndo(){return this.index>=0}canRedo(){return this.index+1<this.stack.length}undo(){if(!this.canUndo())return null;const e=this.stack[this.index];return this.index--,e}redo(){return this.canRedo()?(this.index++,this.stack[this.index]):null}}const CM="modulepreload",RM=function(n,e){return new URL(n,e).href},Ih={},IM=function(e,t,i){let r=Promise.resolve();if(t&&t.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=(o==null?void 0:o.nonce)||(o==null?void 0:o.getAttribute("nonce"));r=Promise.allSettled(t.map(u=>{if(u=RM(u,i),u in Ih)return;Ih[u]=!0;const d=u.endsWith(".css"),l=d?'[rel="stylesheet"]':"";if(!!i)for(let _=a.length-1;_>=0;_--){const g=a[_];if(g.href===u&&(!d||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${l}`))return;const m=document.createElement("link");if(m.rel=d?"stylesheet":CM,d||(m.as="script"),m.crossOrigin="",m.href=u,c&&m.setAttribute("nonce",c),document.head.appendChild(m),d)return new Promise((_,g)=>{m.addEventListener("load",_),m.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})},PM=new Set(["bot.cmd","item.fetch","item.deposit"]),Ph=500;class DM{constructor(e,t){q(this,"ws",null);q(this,"clientId",crypto.randomUUID());q(this,"worldId");q(this,"subscribed",new Set);q(this,"handlers");q(this,"reconnectTimer",null);q(this,"outboundQueue",[]);q(this,"ready",!1);q(this,"msgCount",0);this.worldId=e,this.handlers=t}connect(){if(this.ready=!1,this.reconnectTimer&&(clearTimeout(this.reconnectTimer),this.reconnectTimer=null),this.ws){try{this.ws.onclose=null,this.ws.close()}catch{}this.ws=null}{this.handlers.onStatus("starting demo session"),IM(()=>import("./index-D0ECusHU.js"),[],import.meta.url).then(e=>this.attach(e.openDemoSocket()));return}}attach(e){this.ws=e,e.onopen=()=>{e.send(JSON.stringify({type:"hello",clientId:this.clientId,world:this.worldId,version:1,clientKind:"browser"})),this.handlers.onStatus("connected")},e.onclose=()=>{this.handlers.onStatus("disconnected — retrying…"),this.ws=null,this.ready=!1,this.reconnectTimer=setTimeout(()=>this.connect(),1500)},e.onerror=()=>this.handlers.onStatus("ws error"),e.onmessage=t=>{try{const i=JSON.parse(String(t.data));this.handle(i)}catch{}}}handle(e){var t,i,r,s,a,o,c,u,d,l,f,m,_,g,p,h,x,v,y,T,w,A,R,b,E,I,F,O,B,X,G,K,z,j,oe,le,Me,ke,$,ee,de,se,be,Ae,Ne,it,Be,at,D,ln,qe,Ke;switch(e.type){case"hello.ack":this.handlers.onStatus("ready"),this.subscribed.clear(),this.ready=!0,this.flushQueue(),(i=(t=this.handlers).onReady)==null||i.call(t);break;case"chunk.full":this.handlers.onChunkFull(e);break;case"cells.changed":this.handlers.onCellsChanged(e.cells??[]);break;case"pose.update":(s=(r=this.handlers).onPose)==null||s.call(r,e);break;case"path.update":(o=(a=this.handlers).onPath)==null||o.call(a,e.path??[]);break;case"map.sync.done":this.handlers.onStatus(`map loaded (${e.count??0} sections)`),(u=(c=this.handlers).onMapSyncDone)==null||u.call(c,Number(e.count??0));break;case"area.list.result":case"area.changed":(l=(d=this.handlers).onAreas)==null||l.call(d,e.areas??[]);break;case"containers.list.result":(m=(f=this.handlers).onContainers)==null||m.call(f,e.containers??[],e.byItem??{});break;case"container.changed":break;case"network.totals":(g=(_=this.handlers).onNetworkTotals)==null||g.call(_,e.byItem??{});break;case"mode.update":(h=(p=this.handlers).onModeUpdate)==null||h.call(p,e);break;case"structure.removed":(v=(x=this.handlers).onStructureRemoved)==null||v.call(x,e);break;case"structure.defined":(T=(y=this.handlers).onStructureDefined)==null||T.call(y,e);break;case"structures.list.result":(A=(w=this.handlers).onStructuresList)==null||A.call(w,e.structures??[]);break;case"game.status":(b=(R=this.handlers).onGameStatus)==null||b.call(R,{connected:!!e.connected,lastPoseAt:e.lastPoseAt??null});break;case"scan.progress":(I=(E=this.handlers).onScanProgress)==null||I.call(E,e);break;case"scan.done":(O=(F=this.handlers).onScanDone)==null||O.call(F,e);break;case"chat.message":(X=(B=this.handlers).onChatMessage)==null||X.call(B,{text:String(e.text??"")});break;case"hud.status":e.text&&this.handlers.onStatus(String(e.text));break;case"inventory.snapshot":(K=(G=this.handlers).onInventory)==null||K.call(G,{slots:Array.isArray(e.slots)?e.slots:[],armor:Array.isArray(e.armor)?e.armor:[],offhand:e.offhand??null,cursor:e.cursor??null,at:e.at});break;case"item.fetch.result":(j=(z=this.handlers).onFetchResult)==null||j.call(z,{requestId:e.requestId??null,ok:!!e.ok,moved:Number(e.moved??0),itemId:String(e.itemId??""),error:e.error??null});break;case"task.queue":(le=(oe=this.handlers).onTaskQueue)==null||le.call(oe,Array.isArray(e.tasks)?e.tasks:[]);break;case"task.log":(ke=(Me=this.handlers).onTaskLog)==null||ke.call(Me,{text:String(e.text??""),at:e.at});break;case"storage.notice":(ee=($=this.handlers).onStorageNotice)==null||ee.call($,{text:String(e.text??""),category:e.category!=null?String(e.category):void 0,severity:e.severity!=null?String(e.severity):"warn",at:e.at});break;case"config":(se=(de=this.handlers).onConfig)==null||se.call(de,{autoRegisterStorage:typeof e.autoRegisterStorage=="boolean"?e.autoRegisterStorage:void 0});break;case"area.upsert.result":(Ae=(be=this.handlers).onSavedAck)==null||Ae.call(be,"Area saved");break;case"container.update.result":(it=(Ne=this.handlers).onSavedAck)==null||it.call(Ne,"Saved");break;case"task.interrupted":(at=(Be=this.handlers).onTaskInterrupted)==null||at.call(Be,e);break;case"designation.changed":case"designation.set":(ln=(D=this.handlers).onDesignation)==null||ln.call(D,{...e,type:e.kind??e.designationType});break;case"designation.list":for(const Se of e.designations??[])(Ke=(qe=this.handlers).onDesignation)==null||Ke.call(qe,Se);break;case"error":this.handlers.onStatus(`error: ${e.message}`);break}this.msgCount++}flushQueue(){for(;this.ws&&this.ws.readyState===WebSocket.OPEN&&this.outboundQueue.length>0;)this.ws.send(this.outboundQueue.shift())}send(e){const t=JSON.stringify(e);if(this.ready&&this.ws&&this.ws.readyState===WebSocket.OPEN){this.ws.send(t);return}const i=e==null?void 0:e.type;if(typeof i=="string"&&PM.has(i)){const r=i==="bot.cmd"?`bot.cmd ${String(e.cmd??"")}`:i;this.handlers.onStatus(`offline — ${r.trim()} not sent`);return}this.outboundQueue.length<Ph?this.outboundQueue.push(t):this.handlers.onStatus(`offline — send queue full (${Ph}), dropped ${String(i)}`)}setCells(e,t=!1){e.length!==0&&this.send(t?{type:"cells.set",cells:e,force:!0}:{type:"cells.set",cells:e})}subscribeAround(e,t,i,r=4,s=1,a=[],o=[]){const c=new Set,u=[],d=(_,g,p)=>{const h=`${_},${g},${p}`;c.has(h)||(c.add(h),this.subscribed.has(h)||u.push({cx:_,cy:g,cz:p}))},l=Math.max(0,s),f=Math.max(0,r),m=(_,g,p)=>{const h=xt(_),x=xt(g),v=xt(p);for(let y=-f;y<=f;y++)for(let T=-l;T<=l;T++)for(let w=-f;w<=f;w++)d(h+y,x+T,v+w)};m(e,t,i);for(const _ of o)m(_.x,_.y,_.z);for(const _ of a)d(_.cx,_.cy,_.cz);for(const _ of[...this.subscribed])c.has(_)||this.subscribed.delete(_);for(const _ of c)this.subscribed.add(_);u.length&&this.send({type:"subscribe",chunks:u})}resubscribe(){this.subscribed.clear()}syncMap(){this.send({type:"map.sync"})}listAreas(){this.send({type:"area.list"})}upsertArea(e){this.send({type:"area.upsert",...e})}deleteArea(e){this.send({type:"area.delete",id:e})}listContainers(){this.send({type:"containers.list"})}chatCommand(e){this.send({type:"chat.command",command:e})}modePoint(e,t,i,r={}){this.send({type:"mode.point",x:e,y:t,z:i,...r})}scanArea(e){this.send({type:"scan.area",cells:e})}scanCancel(){this.send({type:"scan.cancel"})}walkTo(e,t,i){this.send({type:"bot.cmd",cmd:"walk.to",x:e,y:t,z:i})}botCmd(e,t={}){this.send({type:"bot.cmd",cmd:e,...t})}fetchItem(e,t,i,r,s){const a=crypto.randomUUID();return this.send({type:"item.fetch",requestId:a,itemId:e,stackKey:e,count:t,targetSlot:i,mode:r,areaId:s??null}),a}depositItem(e,t,i){const r=crypto.randomUUID();return this.send({type:"item.deposit",requestId:r,itemId:e,count:t,sourceSlot:i}),r}}function Ic(n,e,t,i){for(const r of n.boxes??[])if(e>=r.minX&&e<=r.maxX&&t>=r.minY&&t<=r.maxY&&i>=r.minZ&&i<=r.maxZ)return!0;return!1}function Dh(n,e,t,i){const r=n.get(e,t-1,i);if(r.state!==ui&&r.state!==$s&&r.state!==Ja)return!1;const s=n.get(e,t,i),a=n.get(e,t+1,i),o=c=>c===ui||c===$s;return!o(s.state)&&!o(a.state)}function Lh(n,e,t,i){return Math.hypot(n.x+.5-e,n.z+.5-i)+Math.abs(n.y-t)*.5}function LM(n,e,t){const r=(n.entrances??[]).filter(u=>Dh(e,u.x,u.y,u.z));if(r.length>0){const u=t!=null?t.x:(n.minX+n.maxX)/2+.5,d=t!=null?t.y:(n.minY+n.maxY)/2,l=t!=null?t.z:(n.minZ+n.maxZ)/2+.5;let f=r[0],m=Lh(f,u,d,l);for(let _=1;_<r.length;_++){const g=r[_],p=Lh(g,u,d,l);p<m&&(m=p,f=g)}return{x:f.x,y:f.y,z:f.z}}const s=Math.floor((n.minX+n.maxX)/2),a=Math.floor((n.minZ+n.maxZ)/2),o=Math.floor((n.minY+n.maxY)/2);let c=null;for(let u=n.minY;u<=n.maxY;u++)for(let d=n.minX;d<=n.maxX;d++)for(let l=n.minZ;l<=n.maxZ;l++){if(!Ic(n,d,u,l)||!Dh(e,d,u,l))continue;const f=Math.abs(u-o)+Math.abs(d-s)+Math.abs(l-a);(!c||f<c.d)&&(c={x:d,y:u,z:l,d:f})}return c?{x:c.x,y:c.y,z:c.z}:null}class kM{constructor(){q(this,"group",new Ut);q(this,"boxes",new Map);q(this,"selectedId",null);q(this,"areas",[]);q(this,"entranceGroup",new Ut);q(this,"showOutlines",!0);this.group.add(this.entranceGroup)}setShowOutlines(e){this.showOutlines=e,this.applyOutlineVisibility()}setAreas(e){this.areas=e,this.rebuild()}getAreas(){return this.areas}setSelected(e){this.selectedId=e,this.rebuild()}findAt(e,t,i){for(const r of this.areas)if(Ic(r,e,t,i))return r;return null}walkTarget(e,t,i){return LM(e,t,i)}rebuild(){for(;this.group.children.length;){const e=this.group.children[0];this.group.remove(e),UM(e)}this.boxes.clear(),this.entranceGroup=new Ut,this.group.add(this.entranceGroup);for(const e of this.areas){const t=e.id===this.selectedId,i=t?16763972:4500223,r=[];for(const s of e.boxes??[]){const a=new Je(s.maxX-s.minX+1,s.maxY-s.minY+1,s.maxZ-s.minZ+1),o=new $m(a),c=new ki({color:i,transparent:!0,opacity:t?.95:.45}),u=new bc(o,c),d=(s.minX+s.maxX+1)/2,l=(s.minY+s.maxY+1)/2,f=(s.minZ+s.maxZ+1)/2;u.position.set(d,l,f),this.group.add(u),r.push(u);const m=new yt({transparent:!0,opacity:0,depthWrite:!1}),_=new ne(a.clone(),m);_.position.set(d,l,f),_.userData.areaId=e.id,this.group.add(_),a.dispose()}if(this.boxes.set(e.id,r),t)for(const s of e.entrances??[]){const a=NM();a.position.set(s.x+.5,s.y+.15,s.z+.5),this.entranceGroup.add(a)}}this.applyOutlineVisibility()}applyOutlineVisibility(){this.entranceGroup.visible=this.showOutlines;for(const e of this.group.children)e!==this.entranceGroup&&(e.userData.areaId||(e.visible=this.showOutlines))}}function NM(){const n=new Ut,e=new ne(new Ot(.06,.06,1.4,8),new yt({color:5635976}));e.position.y=.7;const t=new ne(new Ec(.28,.45,4),new yt({color:16772693}));return t.position.y=1.45,t.rotation.y=Math.PI/4,n.add(e,t),n}function UM(n){n.traverse(e=>{var i,r,s;const t=e;if(t.geometry&&((r=(i=t.geometry).dispose)==null||r.call(i)),t.material){const a=t.material;Array.isArray(a)?a.forEach(o=>{var c;return(c=o.dispose)==null?void 0:c.call(o)}):(s=a.dispose)==null||s.call(a)}})}function Ru(n){const e=new Map;for(const t of n){const i=t.parentId??null;e.has(i)||e.set(i,[]),e.get(i).push(t)}return e}function FM(n,e){const t=Ru(n),i=new Set,r=s=>{for(const a of t.get(s)??[])i.add(a.id),r(a.id)};return r(e),i}function mp(n,e){const t=new Map(n.map(a=>[a.id,a])),i=[],r=new Set;let s=t.get(e);for(;s!=null&&s.parentId&&!r.has(s.parentId);)r.add(s.parentId),i.push(s.parentId),s=t.get(s.parentId);return i}function kh(n){const e=n.boxes??[];return e.length>0?pp(e):{minX:n.minX,minY:n.minY,minZ:n.minZ,maxX:n.maxX,maxY:n.maxY,maxZ:n.maxZ}}function pp(n){let e=1/0,t=1/0,i=1/0,r=-1/0,s=-1/0,a=-1/0;for(const o of n)e=Math.min(e,o.minX),t=Math.min(t,o.minY),i=Math.min(i,o.minZ),r=Math.max(r,o.maxX),s=Math.max(s,o.maxY),a=Math.max(a,o.maxZ);return{minX:e,minY:t,minZ:i,maxX:r,maxY:s,maxZ:a}}function OM(n,e,t,i,r){const s=document.createElement("div");s.className="area-tree";const a=Ru(n),o=(c,u,d)=>{for(const l of a.get(c)??[]){const f=a.get(l.id)??[],m=document.createElement("div");m.className="area-node";const _=document.createElement("div");_.className="area-row-wrap"+(l.id===e?" selected":""),_.style.paddingLeft=`${4+u*12}px`;const g=document.createElement("button");g.type="button",g.className="area-toggle"+(f.length===0?" leaf":"");const p=i.has(l.id);g.textContent=f.length===0?"•":p?"▼":"▶",g.title=p?"Collapse subareas":"Expand subareas",g.onclick=y=>{y.stopPropagation(),f.length&&r(l.id)};const h=document.createElement("button");h.type="button",h.className="area-row";const x=(l.entrances??[]).length,v=[l.label];if(l.groupName&&v.push(l.groupName),x&&v.push(`${x} door${x>1?"s":""}`),h.append(v.join(" · ")),f.length&&!p){const y=document.createElement("span");y.className="area-child-count",y.textContent=` · ${f.length}`,h.appendChild(y)}if(h.onclick=()=>t(l.id),_.append(g,h),m.appendChild(_),f.length&&p){const y=document.createElement("div");y.className="area-children",o(l.id,u+1,y),m.appendChild(y)}d.appendChild(m)}};return o(null,0,s),s}const BM="https://cdn.jsdelivr.net/gh/PrismarineJS/minecraft-assets@master/data/1.21.4",Nh="https://minecraft.wiki/images",zM="https://api.minecraftitems.xyz/api/item",HM="civrts-item-icons-v1",GM={enchanted_book:"Enchanted_Book",filled_map:"Map",map:"Empty_Map",writable_book:"Book_and_Quill",written_book:"Written_Book",experience_bottle:"Bottle_o'_Enchanting",fire_charge:"Fire_Charge",fireball:"Fire_Charge",wheat:"Wheat",wheat_seeds:"Wheat_Seeds",melon_slice:"Melon_Slice",beef:"Raw_Beef",porkchop:"Raw_Porkchop",chicken:"Raw_Chicken",mutton:"Raw_Mutton",rabbit:"Raw_Rabbit",cod:"Raw_Cod",salmon:"Raw_Salmon",potato:"Potato",carrot:"Carrot",totem_of_undying:"Totem_of_Undying",turtle_scute:"Scute",music_disc_11:"Music_Disc_11",music_disc_13:"Music_Disc_13",music_disc_blocks:"Music_Disc_blocks",music_disc_cat:"Music_Disc_cat",music_disc_chirp:"Music_Disc_chirp",music_disc_far:"Music_Disc_far",music_disc_mall:"Music_Disc_mall",music_disc_mellohi:"Music_Disc_mellohi",music_disc_stal:"Music_Disc_stal",music_disc_strad:"Music_Disc_strad",music_disc_ward:"Music_Disc_ward",music_disc_wait:"Music_Disc_wait",music_disc_otherside:"Music_Disc_otherside",music_disc_pigstep:"Music_Disc_Pigstep",music_disc_5:"Music_Disc_5",music_disc_relic:"Music_Disc_Relic",music_disc_creator:"Music_Disc_Creator",music_disc_creator_music_box:"Music_Disc_Creator_Music_Box",music_disc_precipice:"Music_Disc_Precipice"},Pa=new Set,lc=new Map,Cl=new Map,_p=new Set;let Rl=null;function VM(){return Rl||(Rl=typeof caches<"u"?caches.open(HM).catch(()=>null):Promise.resolve(null)),Rl}function Mi(n){const e=n.indexOf(":");return e>=0?n.slice(e+1):n}function An(n){return Mi(n).split("_").map(e=>e&&e[0].toUpperCase()+e.slice(1)).join(" ")}function WM(n){return n.split("_").map(e=>e&&e[0].toUpperCase()+e.slice(1)).join("_")}function $M(n){const e=Mi(n);if((n.includes(":")?n.slice(0,n.indexOf(":")):"minecraft")!=="minecraft")return[];const i=[],r=new Set,s=GM[e];s&&r.add(s),r.add(WM(e));for(const a of r){const o=a.replace(/ /g,"_").replace(/'/g,"%27");i.push(`${Nh}/Invicon_${o}.png`),i.push(`${Nh}/Invicon_${o}.gif`)}return i.push(`${zM}/${encodeURIComponent(e)}/size=2`),i.push(`${BM}/items/${e}.png`),[...new Set(i)]}function XM(n){let e=2166136261;for(let t=0;t<n.length;t++)e^=n.charCodeAt(t),e=Math.imul(e,16777619);return(e>>>0)%360}function YM(n){const e=Mi(n).split("_").filter(Boolean);return e.length===0?"?":e.length===1?e[0].slice(0,3).toUpperCase():e.slice(0,3).map(t=>t[0]).join("").toUpperCase()}function Il(n){const e=document.createElement("div");e.className="me-swatch";const t=XM(n);return e.style.background=`linear-gradient(135deg, hsl(${t} 45% 38%), hsl(${(t+30)%360} 50% 24%))`,e.textContent=YM(n),e.title=n,e}async function qM(n,e){try{if(e){const i=await e.match(n);if(i&&i.ok)return i.blob()}const t=await fetch(n,{mode:"cors",credentials:"omit"});if(!t.ok)return null;if(e)try{await e.put(n,t.clone())}catch{}return t.blob()}catch{return null}}function KM(n){return!n.type||n.type.startsWith("image/")||n.type==="application/octet-stream"}function gp(n){const e=lc.get(n);if(e)return Promise.resolve(e);if(Pa.has(n))return Promise.resolve(null);const t=Cl.get(n);if(t)return t;const i=(async()=>{const r=$M(n);if(r.length===0)return Pa.add(n),null;const s=await VM();for(const a of r){const o=await qM(a,s);if(!o||o.size<32||!KM(o))continue;const c=URL.createObjectURL(o);return await new Promise(u=>{const d=new Image;d.onload=()=>{d.naturalHeight>d.naturalWidth*1.5&&_p.add(n),u()},d.onerror=()=>u(),d.src=c}),lc.set(n,c),c}return Pa.add(n),null})().finally(()=>{Cl.delete(n)});return Cl.set(n,i),i}function ZM(n){for(const e of n)!e||lc.has(e)||Pa.has(e)||gp(e)}function qi(n){const e=document.createElement("div");e.className="me-icon",e.dataset.itemId=n;const t=r=>{const s=document.createElement("img");s.alt="",s.draggable=!1,s.decoding="async",s.src=r,_p.has(n)&&s.classList.add("strip"),e.replaceChildren(s)},i=lc.get(n);return i?(t(i),e):Pa.has(n)?(e.appendChild(Il(n)),e):(e.appendChild(Il(n)),gp(n).then(r=>{if(!r){e.replaceChildren(Il(n));return}e.dataset.itemId===n&&t(r)}),e)}function Lr(n){return n<1e3?String(n):n<1e4?`${(n/1e3).toFixed(1).replace(/\.0$/,"")}k`:n<1e6?`${Math.round(n/1e3)}k`:n<1e7?`${(n/1e6).toFixed(1).replace(/\.0$/,"")}M`:`${Math.round(n/1e6)}M`}const jM={ores:["minecraft:ancient_debris","minecraft:coal_ore","minecraft:copper_ore","minecraft:deepslate_coal_ore","minecraft:deepslate_copper_ore","minecraft:deepslate_diamond_ore","minecraft:deepslate_emerald_ore","minecraft:deepslate_gold_ore","minecraft:deepslate_iron_ore","minecraft:deepslate_lapis_ore","minecraft:deepslate_redstone_ore","minecraft:diamond_ore","minecraft:emerald_ore","minecraft:gold_ore","minecraft:iron_ore","minecraft:lapis_ore","minecraft:nether_gold_ore","minecraft:nether_quartz_ore","minecraft:raw_copper","minecraft:raw_copper_block","minecraft:raw_gold","minecraft:raw_gold_block","minecraft:raw_iron","minecraft:raw_iron_block","minecraft:redstone_ore"],refined:["minecraft:amethyst_block","minecraft:amethyst_shard","minecraft:chain","minecraft:charcoal","minecraft:coal","minecraft:coal_block","minecraft:copper_block","minecraft:copper_ingot","minecraft:diamond","minecraft:diamond_block","minecraft:echo_shard","minecraft:emerald","minecraft:emerald_block","minecraft:exposed_copper","minecraft:gold_block","minecraft:gold_ingot","minecraft:gold_nugget","minecraft:heart_of_the_sea","minecraft:heavy_core","minecraft:iron_bars","minecraft:iron_block","minecraft:iron_ingot","minecraft:iron_nugget","minecraft:lapis_block","minecraft:lapis_lazuli","minecraft:nautilus_shell","minecraft:netherite_block","minecraft:netherite_ingot","minecraft:netherite_scrap","minecraft:oxidized_copper","minecraft:prismarine_crystals","minecraft:prismarine_shard","minecraft:quartz","minecraft:quartz_block","minecraft:redstone_block","minecraft:resin_brick","minecraft:resin_clump","minecraft:waxed_copper_block","minecraft:waxed_exposed_copper","minecraft:waxed_oxidized_copper","minecraft:waxed_weathered_copper","minecraft:weathered_copper"],stone:["minecraft:andesite","minecraft:andesite_slab","minecraft:andesite_stairs","minecraft:andesite_wall","minecraft:basalt","minecraft:bedrock","minecraft:blackstone","minecraft:blackstone_slab","minecraft:blackstone_stairs","minecraft:blackstone_wall","minecraft:calcite","minecraft:chiseled_deepslate","minecraft:chiseled_polished_blackstone","minecraft:chiseled_red_sandstone","minecraft:chiseled_sandstone","minecraft:chiseled_tuff","minecraft:chiseled_tuff_bricks","minecraft:cobbled_deepslate","minecraft:cobbled_deepslate_slab","minecraft:cobbled_deepslate_stairs","minecraft:cobbled_deepslate_wall","minecraft:cobblestone","minecraft:cobblestone_slab","minecraft:cobblestone_stairs","minecraft:cobblestone_wall","minecraft:cracked_deepslate_bricks","minecraft:cracked_deepslate_tiles","minecraft:cracked_polished_blackstone_bricks","minecraft:crying_obsidian","minecraft:cut_red_sandstone","minecraft:cut_red_sandstone_slab","minecraft:cut_sandstone","minecraft:cut_sandstone_slab","minecraft:dark_prismarine","minecraft:dark_prismarine_slab","minecraft:dark_prismarine_stairs","minecraft:deepslate","minecraft:deepslate_brick_slab","minecraft:deepslate_brick_stairs","minecraft:deepslate_brick_wall","minecraft:deepslate_bricks","minecraft:deepslate_tile_slab","minecraft:deepslate_tile_stairs","minecraft:deepslate_tile_wall","minecraft:deepslate_tiles","minecraft:diorite","minecraft:diorite_slab","minecraft:diorite_stairs","minecraft:diorite_wall","minecraft:end_stone","minecraft:end_stone_brick_slab","minecraft:end_stone_brick_stairs","minecraft:end_stone_brick_wall","minecraft:end_stone_bricks","minecraft:gilded_blackstone","minecraft:granite","minecraft:granite_slab","minecraft:granite_stairs","minecraft:granite_wall","minecraft:infested_cobblestone","minecraft:infested_deepslate","minecraft:infested_mossy_stone_bricks","minecraft:magma_block","minecraft:mossy_cobblestone","minecraft:mossy_cobblestone_slab","minecraft:mossy_cobblestone_stairs","minecraft:mossy_cobblestone_wall","minecraft:mossy_stone_brick_slab","minecraft:mossy_stone_brick_stairs","minecraft:mossy_stone_brick_wall","minecraft:mossy_stone_bricks","minecraft:nether_brick","minecraft:nether_brick_slab","minecraft:nether_brick_stairs","minecraft:nether_brick_wall","minecraft:nether_bricks","minecraft:netherrack","minecraft:obsidian","minecraft:pointed_dripstone","minecraft:polished_andesite","minecraft:polished_andesite_slab","minecraft:polished_andesite_stairs","minecraft:polished_basalt","minecraft:polished_blackstone","minecraft:polished_blackstone_brick_slab","minecraft:polished_blackstone_brick_stairs","minecraft:polished_blackstone_brick_wall","minecraft:polished_blackstone_bricks","minecraft:polished_blackstone_slab","minecraft:polished_blackstone_stairs","minecraft:polished_blackstone_wall","minecraft:polished_deepslate","minecraft:polished_deepslate_slab","minecraft:polished_deepslate_stairs","minecraft:polished_deepslate_wall","minecraft:polished_diorite","minecraft:polished_diorite_slab","minecraft:polished_diorite_stairs","minecraft:polished_granite","minecraft:polished_granite_slab","minecraft:polished_granite_stairs","minecraft:polished_tuff","minecraft:polished_tuff_slab","minecraft:polished_tuff_stairs","minecraft:polished_tuff_wall","minecraft:prismarine","minecraft:prismarine_brick_slab","minecraft:prismarine_brick_stairs","minecraft:prismarine_bricks","minecraft:prismarine_slab","minecraft:prismarine_stairs","minecraft:prismarine_wall","minecraft:purpur_block","minecraft:purpur_pillar","minecraft:purpur_slab","minecraft:purpur_stairs","minecraft:red_nether_brick_slab","minecraft:red_nether_brick_stairs","minecraft:red_nether_brick_wall","minecraft:red_nether_bricks","minecraft:red_sandstone","minecraft:red_sandstone_slab","minecraft:red_sandstone_stairs","minecraft:red_sandstone_wall","minecraft:reinforced_deepslate","minecraft:sandstone","minecraft:sandstone_slab","minecraft:sandstone_stairs","minecraft:sandstone_wall","minecraft:smooth_basalt","minecraft:smooth_red_sandstone","minecraft:smooth_red_sandstone_slab","minecraft:smooth_red_sandstone_stairs","minecraft:smooth_sandstone","minecraft:smooth_sandstone_slab","minecraft:smooth_sandstone_stairs","minecraft:stone","minecraft:stone_brick_slab","minecraft:stone_brick_stairs","minecraft:stone_brick_wall","minecraft:stone_bricks","minecraft:tuff","minecraft:tuff_brick_slab","minecraft:tuff_brick_stairs","minecraft:tuff_brick_wall","minecraft:tuff_bricks","minecraft:tuff_slab","minecraft:tuff_stairs","minecraft:tuff_wall"],wood:["minecraft:acacia_door","minecraft:acacia_fence","minecraft:acacia_fence_gate","minecraft:acacia_log","minecraft:acacia_planks","minecraft:acacia_slab","minecraft:acacia_stairs","minecraft:acacia_trapdoor","minecraft:acacia_wood","minecraft:bamboo","minecraft:bamboo_block","minecraft:bamboo_door","minecraft:bamboo_fence","minecraft:bamboo_fence_gate","minecraft:bamboo_mosaic_slab","minecraft:bamboo_mosaic_stairs","minecraft:bamboo_planks","minecraft:bamboo_slab","minecraft:bamboo_stairs","minecraft:bamboo_trapdoor","minecraft:birch_door","minecraft:birch_fence","minecraft:birch_fence_gate","minecraft:birch_log","minecraft:birch_planks","minecraft:birch_slab","minecraft:birch_stairs","minecraft:birch_trapdoor","minecraft:birch_wood","minecraft:cherry_door","minecraft:cherry_fence","minecraft:cherry_fence_gate","minecraft:cherry_log","minecraft:cherry_planks","minecraft:cherry_slab","minecraft:cherry_stairs","minecraft:cherry_trapdoor","minecraft:cherry_wood","minecraft:crimson_door","minecraft:crimson_fence","minecraft:crimson_fence_gate","minecraft:crimson_hyphae","minecraft:crimson_planks","minecraft:crimson_slab","minecraft:crimson_stairs","minecraft:crimson_stem","minecraft:crimson_trapdoor","minecraft:dark_oak_door","minecraft:dark_oak_fence","minecraft:dark_oak_fence_gate","minecraft:dark_oak_log","minecraft:dark_oak_planks","minecraft:dark_oak_slab","minecraft:dark_oak_stairs","minecraft:dark_oak_trapdoor","minecraft:dark_oak_wood","minecraft:jungle_door","minecraft:jungle_fence","minecraft:jungle_fence_gate","minecraft:jungle_log","minecraft:jungle_planks","minecraft:jungle_slab","minecraft:jungle_stairs","minecraft:jungle_trapdoor","minecraft:jungle_wood","minecraft:mangrove_door","minecraft:mangrove_fence","minecraft:mangrove_fence_gate","minecraft:mangrove_log","minecraft:mangrove_planks","minecraft:mangrove_slab","minecraft:mangrove_stairs","minecraft:mangrove_trapdoor","minecraft:mangrove_wood","minecraft:mushroom_stem","minecraft:nether_brick_fence","minecraft:oak_door","minecraft:oak_fence","minecraft:oak_fence_gate","minecraft:oak_log","minecraft:oak_planks","minecraft:oak_slab","minecraft:oak_stairs","minecraft:oak_trapdoor","minecraft:oak_wood","minecraft:pale_oak_door","minecraft:pale_oak_fence","minecraft:pale_oak_fence_gate","minecraft:pale_oak_log","minecraft:pale_oak_planks","minecraft:pale_oak_slab","minecraft:pale_oak_stairs","minecraft:pale_oak_trapdoor","minecraft:pale_oak_wood","minecraft:petrified_oak_slab","minecraft:spruce_door","minecraft:spruce_fence","minecraft:spruce_fence_gate","minecraft:spruce_log","minecraft:spruce_planks","minecraft:spruce_slab","minecraft:spruce_stairs","minecraft:spruce_trapdoor","minecraft:spruce_wood","minecraft:stripped_acacia_log","minecraft:stripped_acacia_wood","minecraft:stripped_bamboo_block","minecraft:stripped_birch_log","minecraft:stripped_birch_wood","minecraft:stripped_cherry_log","minecraft:stripped_cherry_wood","minecraft:stripped_crimson_hyphae","minecraft:stripped_crimson_stem","minecraft:stripped_dark_oak_log","minecraft:stripped_dark_oak_wood","minecraft:stripped_jungle_log","minecraft:stripped_jungle_wood","minecraft:stripped_mangrove_log","minecraft:stripped_mangrove_wood","minecraft:stripped_oak_log","minecraft:stripped_oak_wood","minecraft:stripped_pale_oak_log","minecraft:stripped_pale_oak_wood","minecraft:stripped_spruce_log","minecraft:stripped_spruce_wood","minecraft:stripped_warped_hyphae","minecraft:stripped_warped_stem","minecraft:warped_door","minecraft:warped_fence","minecraft:warped_fence_gate","minecraft:warped_hyphae","minecraft:warped_planks","minecraft:warped_slab","minecraft:warped_stairs","minecraft:warped_stem","minecraft:warped_trapdoor"],tools:["minecraft:black_bundle","minecraft:blue_bundle","minecraft:brown_bundle","minecraft:brush","minecraft:bundle","minecraft:carrot_on_a_stick","minecraft:clock","minecraft:compass","minecraft:cyan_bundle","minecraft:diamond_axe","minecraft:diamond_hoe","minecraft:diamond_pickaxe","minecraft:diamond_shovel","minecraft:fishing_rod","minecraft:flint_and_steel","minecraft:goat_horn","minecraft:golden_axe","minecraft:golden_hoe","minecraft:golden_pickaxe","minecraft:golden_shovel","minecraft:gray_bundle","minecraft:green_bundle","minecraft:iron_axe","minecraft:iron_hoe","minecraft:iron_pickaxe","minecraft:iron_shovel","minecraft:lead","minecraft:light_blue_bundle","minecraft:light_gray_bundle","minecraft:lime_bundle","minecraft:magenta_bundle","minecraft:name_tag","minecraft:netherite_axe","minecraft:netherite_hoe","minecraft:netherite_pickaxe","minecraft:netherite_shovel","minecraft:ominous_trial_key","minecraft:orange_bundle","minecraft:pink_bundle","minecraft:purple_bundle","minecraft:recovery_compass","minecraft:red_bundle","minecraft:saddle","minecraft:shears","minecraft:spyglass","minecraft:stone_axe","minecraft:stone_hoe","minecraft:stone_pickaxe","minecraft:stone_shovel","minecraft:trial_key","minecraft:warped_fungus_on_a_stick","minecraft:white_bundle","minecraft:wooden_axe","minecraft:wooden_hoe","minecraft:wooden_pickaxe","minecraft:wooden_shovel","minecraft:yellow_bundle"],weapons:["minecraft:arrow","minecraft:bow","minecraft:crossbow","minecraft:diamond_sword","minecraft:fire_charge","minecraft:firework_rocket","minecraft:golden_sword","minecraft:iron_sword","minecraft:mace","minecraft:netherite_sword","minecraft:shield","minecraft:spectral_arrow","minecraft:stone_sword","minecraft:tipped_arrow","minecraft:trident","minecraft:wind_charge","minecraft:wooden_sword"],armor:["minecraft:armadillo_scute","minecraft:chainmail_boots","minecraft:chainmail_chestplate","minecraft:chainmail_helmet","minecraft:chainmail_leggings","minecraft:diamond_boots","minecraft:diamond_chestplate","minecraft:diamond_helmet","minecraft:diamond_horse_armor","minecraft:diamond_leggings","minecraft:elytra","minecraft:golden_boots","minecraft:golden_chestplate","minecraft:golden_helmet","minecraft:golden_horse_armor","minecraft:golden_leggings","minecraft:iron_boots","minecraft:iron_chestplate","minecraft:iron_helmet","minecraft:iron_horse_armor","minecraft:iron_leggings","minecraft:leather_boots","minecraft:leather_chestplate","minecraft:leather_helmet","minecraft:leather_horse_armor","minecraft:leather_leggings","minecraft:netherite_boots","minecraft:netherite_chestplate","minecraft:netherite_helmet","minecraft:netherite_leggings","minecraft:turtle_helmet","minecraft:wolf_armor"],food:["minecraft:apple","minecraft:baked_potato","minecraft:beef","minecraft:beetroot","minecraft:beetroot_soup","minecraft:bread","minecraft:carrot","minecraft:chicken","minecraft:chorus_fruit","minecraft:cod","minecraft:cooked_beef","minecraft:cooked_chicken","minecraft:cooked_cod","minecraft:cooked_mutton","minecraft:cooked_porkchop","minecraft:cooked_rabbit","minecraft:cooked_salmon","minecraft:cookie","minecraft:dried_kelp","minecraft:enchanted_golden_apple","minecraft:glistering_melon_slice","minecraft:glow_berries","minecraft:golden_apple","minecraft:golden_carrot","minecraft:honey_bottle","minecraft:melon_slice","minecraft:mushroom_stew","minecraft:mutton","minecraft:poisonous_potato","minecraft:porkchop","minecraft:potato","minecraft:pufferfish","minecraft:pumpkin_pie","minecraft:rabbit","minecraft:rabbit_stew","minecraft:rotten_flesh","minecraft:salmon","minecraft:spider_eye","minecraft:suspicious_stew","minecraft:sweet_berries","minecraft:tropical_fish"],farming:["minecraft:acacia_sapling","minecraft:azalea","minecraft:beetroot_seeds","minecraft:big_dripleaf","minecraft:birch_sapling","minecraft:bone_meal","minecraft:brown_mushroom","minecraft:cactus","minecraft:cherry_sapling","minecraft:cocoa_beans","minecraft:composter","minecraft:crimson_fungus","minecraft:crimson_roots","minecraft:dark_oak_sapling","minecraft:dead_bush","minecraft:dried_kelp_block","minecraft:egg","minecraft:fern","minecraft:flower_pot","minecraft:frogspawn","minecraft:glow_lichen","minecraft:hanging_roots","minecraft:hay_block","minecraft:jungle_sapling","minecraft:kelp","minecraft:large_fern","minecraft:lily_pad","minecraft:mangrove_roots","minecraft:melon","minecraft:melon_seeds","minecraft:moss_block","minecraft:moss_carpet","minecraft:muddy_mangrove_roots","minecraft:nether_sprouts","minecraft:nether_wart","minecraft:oak_sapling","minecraft:pale_moss_block","minecraft:pale_moss_carpet","minecraft:pale_oak_sapling","minecraft:pitcher_pod","minecraft:pumpkin","minecraft:pumpkin_seeds","minecraft:red_mushroom","minecraft:sea_pickle","minecraft:seagrass","minecraft:short_grass","minecraft:small_dripleaf","minecraft:sniffer_egg","minecraft:spruce_sapling","minecraft:sugar_cane","minecraft:tall_grass","minecraft:torchflower","minecraft:torchflower_seeds","minecraft:turtle_egg","minecraft:vine","minecraft:warped_fungus","minecraft:warped_roots","minecraft:wheat","minecraft:wheat_seeds"],mob_drops:["minecraft:allay_spawn_egg","minecraft:armadillo_spawn_egg","minecraft:axolotl_spawn_egg","minecraft:bat_spawn_egg","minecraft:bee_spawn_egg","minecraft:blaze_rod","minecraft:blaze_spawn_egg","minecraft:bogged_spawn_egg","minecraft:bone","minecraft:bone_block","minecraft:breeze_rod","minecraft:breeze_spawn_egg","minecraft:camel_spawn_egg","minecraft:cat_spawn_egg","minecraft:cave_spider_spawn_egg","minecraft:chicken_spawn_egg","minecraft:cod_bucket","minecraft:cod_spawn_egg","minecraft:cow_spawn_egg","minecraft:creaking_heart","minecraft:creaking_spawn_egg","minecraft:creeper_head","minecraft:creeper_spawn_egg","minecraft:dolphin_spawn_egg","minecraft:donkey_spawn_egg","minecraft:dragon_breath","minecraft:dragon_egg","minecraft:dragon_head","minecraft:drowned_spawn_egg","minecraft:elder_guardian_spawn_egg","minecraft:ender_dragon_spawn_egg","minecraft:ender_eye","minecraft:ender_pearl","minecraft:enderman_spawn_egg","minecraft:endermite_spawn_egg","minecraft:evoker_spawn_egg","minecraft:feather","minecraft:fermented_spider_eye","minecraft:fox_spawn_egg","minecraft:frog_spawn_egg","minecraft:ghast_spawn_egg","minecraft:ghast_tear","minecraft:glow_ink_sac","minecraft:glow_squid_spawn_egg","minecraft:goat_spawn_egg","minecraft:guardian_spawn_egg","minecraft:gunpowder","minecraft:hoglin_spawn_egg","minecraft:honeycomb","minecraft:honeycomb_block","minecraft:horse_spawn_egg","minecraft:husk_spawn_egg","minecraft:ink_sac","minecraft:iron_golem_spawn_egg","minecraft:leather","minecraft:llama_spawn_egg","minecraft:magma_cream","minecraft:magma_cube_spawn_egg","minecraft:mooshroom_spawn_egg","minecraft:mule_spawn_egg","minecraft:nether_star","minecraft:ocelot_spawn_egg","minecraft:ominous_bottle","minecraft:panda_spawn_egg","minecraft:parrot_spawn_egg","minecraft:phantom_membrane","minecraft:phantom_spawn_egg","minecraft:pig_spawn_egg","minecraft:piglin_brute_spawn_egg","minecraft:piglin_head","minecraft:piglin_spawn_egg","minecraft:pillager_spawn_egg","minecraft:player_head","minecraft:polar_bear_spawn_egg","minecraft:pufferfish_bucket","minecraft:pufferfish_spawn_egg","minecraft:rabbit_foot","minecraft:rabbit_hide","minecraft:rabbit_spawn_egg","minecraft:ravager_spawn_egg","minecraft:resin_block","minecraft:salmon_bucket","minecraft:salmon_spawn_egg","minecraft:sheep_spawn_egg","minecraft:shulker_shell","minecraft:shulker_spawn_egg","minecraft:silverfish_spawn_egg","minecraft:skeleton_horse_spawn_egg","minecraft:skeleton_skull","minecraft:skeleton_spawn_egg","minecraft:slime_ball","minecraft:slime_spawn_egg","minecraft:sniffer_spawn_egg","minecraft:snow_golem_spawn_egg","minecraft:spider_spawn_egg","minecraft:squid_spawn_egg","minecraft:stray_spawn_egg","minecraft:strider_spawn_egg","minecraft:string","minecraft:tadpole_bucket","minecraft:tadpole_spawn_egg","minecraft:totem_of_undying","minecraft:trader_llama_spawn_egg","minecraft:tropical_fish_bucket","minecraft:tropical_fish_spawn_egg","minecraft:turtle_spawn_egg","minecraft:vex_spawn_egg","minecraft:villager_spawn_egg","minecraft:vindicator_spawn_egg","minecraft:wandering_trader_spawn_egg","minecraft:warden_spawn_egg","minecraft:witch_spawn_egg","minecraft:wither_skeleton_skull","minecraft:wither_skeleton_spawn_egg","minecraft:wither_spawn_egg","minecraft:wolf_spawn_egg","minecraft:zoglin_spawn_egg","minecraft:zombie_head","minecraft:zombie_horse_spawn_egg","minecraft:zombie_spawn_egg","minecraft:zombie_villager_spawn_egg","minecraft:zombified_piglin_spawn_egg"],intermediates:["minecraft:acacia_boat","minecraft:acacia_chest_boat","minecraft:birch_boat","minecraft:birch_chest_boat","minecraft:black_dye","minecraft:blaze_powder","minecraft:blue_dye","minecraft:bowl","minecraft:brown_dye","minecraft:bucket","minecraft:cherry_boat","minecraft:cherry_chest_boat","minecraft:cyan_dye","minecraft:dark_oak_boat","minecraft:dark_oak_chest_boat","minecraft:experience_bottle","minecraft:filled_map","minecraft:firework_star","minecraft:flint","minecraft:glass_bottle","minecraft:gray_dye","minecraft:green_dye","minecraft:jungle_boat","minecraft:jungle_chest_boat","minecraft:lava_bucket","minecraft:light_blue_dye","minecraft:light_gray_dye","minecraft:lime_dye","minecraft:magenta_dye","minecraft:mangrove_boat","minecraft:mangrove_chest_boat","minecraft:map","minecraft:milk_bucket","minecraft:oak_boat","minecraft:oak_chest_boat","minecraft:orange_dye","minecraft:pale_oak_boat","minecraft:pale_oak_chest_boat","minecraft:paper","minecraft:pink_dye","minecraft:powder_snow_bucket","minecraft:purple_dye","minecraft:red_dye","minecraft:spruce_boat","minecraft:spruce_chest_boat","minecraft:stick","minecraft:sugar","minecraft:water_bucket","minecraft:white_dye","minecraft:yellow_dye"],potions:["minecraft:lingering_potion","minecraft:potion","minecraft:splash_potion"],enchantment_books:["minecraft:enchanted_book"],written_books:["minecraft:book","minecraft:knowledge_book","minecraft:writable_book","minecraft:written_book"],decoration:["minecraft:acacia_hanging_sign","minecraft:acacia_leaves","minecraft:acacia_sign","minecraft:angler_pottery_sherd","minecraft:archer_pottery_sherd","minecraft:armor_stand","minecraft:arms_up_pottery_sherd","minecraft:azalea_leaves","minecraft:bamboo_hanging_sign","minecraft:bamboo_sign","minecraft:beacon","minecraft:bell","minecraft:birch_hanging_sign","minecraft:birch_leaves","minecraft:birch_sign","minecraft:black_banner","minecraft:black_bed","minecraft:black_candle","minecraft:black_carpet","minecraft:black_concrete","minecraft:black_concrete_powder","minecraft:black_glazed_terracotta","minecraft:black_stained_glass","minecraft:black_stained_glass_pane","minecraft:black_terracotta","minecraft:black_wool","minecraft:blade_pottery_sherd","minecraft:blue_banner","minecraft:blue_bed","minecraft:blue_candle","minecraft:blue_carpet","minecraft:blue_concrete","minecraft:blue_concrete_powder","minecraft:blue_glazed_terracotta","minecraft:blue_stained_glass","minecraft:blue_stained_glass_pane","minecraft:blue_terracotta","minecraft:blue_wool","minecraft:bolt_armor_trim_smithing_template","minecraft:bordure_indented_banner_pattern","minecraft:brewer_pottery_sherd","minecraft:brown_banner","minecraft:brown_bed","minecraft:brown_candle","minecraft:brown_carpet","minecraft:brown_concrete","minecraft:brown_concrete_powder","minecraft:brown_glazed_terracotta","minecraft:brown_stained_glass","minecraft:brown_stained_glass_pane","minecraft:brown_terracotta","minecraft:brown_wool","minecraft:burn_pottery_sherd","minecraft:candle","minecraft:cherry_hanging_sign","minecraft:cherry_leaves","minecraft:cherry_sign","minecraft:chorus_flower","minecraft:coast_armor_trim_smithing_template","minecraft:conduit","minecraft:creeper_banner_pattern","minecraft:crimson_hanging_sign","minecraft:crimson_sign","minecraft:cyan_banner","minecraft:cyan_bed","minecraft:cyan_candle","minecraft:cyan_carpet","minecraft:cyan_concrete","minecraft:cyan_concrete_powder","minecraft:cyan_glazed_terracotta","minecraft:cyan_stained_glass","minecraft:cyan_stained_glass_pane","minecraft:cyan_terracotta","minecraft:cyan_wool","minecraft:danger_pottery_sherd","minecraft:dark_oak_hanging_sign","minecraft:dark_oak_leaves","minecraft:dark_oak_sign","minecraft:decorated_pot","minecraft:dune_armor_trim_smithing_template","minecraft:end_rod","minecraft:explorer_pottery_sherd","minecraft:eye_armor_trim_smithing_template","minecraft:field_masoned_banner_pattern","minecraft:flow_armor_trim_smithing_template","minecraft:flow_banner_pattern","minecraft:flow_pottery_sherd","minecraft:flower_banner_pattern","minecraft:flowering_azalea","minecraft:flowering_azalea_leaves","minecraft:friend_pottery_sherd","minecraft:globe_banner_pattern","minecraft:glow_item_frame","minecraft:glowstone","minecraft:gray_banner","minecraft:gray_bed","minecraft:gray_candle","minecraft:gray_carpet","minecraft:gray_concrete","minecraft:gray_concrete_powder","minecraft:gray_glazed_terracotta","minecraft:gray_stained_glass","minecraft:gray_stained_glass_pane","minecraft:gray_terracotta","minecraft:gray_wool","minecraft:green_banner","minecraft:green_bed","minecraft:green_candle","minecraft:green_carpet","minecraft:green_concrete","minecraft:green_concrete_powder","minecraft:green_glazed_terracotta","minecraft:green_stained_glass","minecraft:green_stained_glass_pane","minecraft:green_terracotta","minecraft:green_wool","minecraft:guster_banner_pattern","minecraft:guster_pottery_sherd","minecraft:heart_pottery_sherd","minecraft:heartbreak_pottery_sherd","minecraft:host_armor_trim_smithing_template","minecraft:howl_pottery_sherd","minecraft:item_frame","minecraft:jukebox","minecraft:jungle_hanging_sign","minecraft:jungle_leaves","minecraft:jungle_sign","minecraft:lantern","minecraft:light_blue_banner","minecraft:light_blue_bed","minecraft:light_blue_candle","minecraft:light_blue_carpet","minecraft:light_blue_concrete","minecraft:light_blue_concrete_powder","minecraft:light_blue_glazed_terracotta","minecraft:light_blue_stained_glass","minecraft:light_blue_stained_glass_pane","minecraft:light_blue_terracotta","minecraft:light_blue_wool","minecraft:light_gray_banner","minecraft:light_gray_bed","minecraft:light_gray_candle","minecraft:light_gray_carpet","minecraft:light_gray_concrete","minecraft:light_gray_concrete_powder","minecraft:light_gray_glazed_terracotta","minecraft:light_gray_stained_glass","minecraft:light_gray_stained_glass_pane","minecraft:light_gray_terracotta","minecraft:light_gray_wool","minecraft:lilac","minecraft:lime_banner","minecraft:lime_bed","minecraft:lime_candle","minecraft:lime_carpet","minecraft:lime_concrete","minecraft:lime_concrete_powder","minecraft:lime_glazed_terracotta","minecraft:lime_stained_glass","minecraft:lime_stained_glass_pane","minecraft:lime_terracotta","minecraft:lime_wool","minecraft:loom","minecraft:magenta_banner","minecraft:magenta_bed","minecraft:magenta_candle","minecraft:magenta_carpet","minecraft:magenta_concrete","minecraft:magenta_concrete_powder","minecraft:magenta_glazed_terracotta","minecraft:magenta_stained_glass","minecraft:magenta_stained_glass_pane","minecraft:magenta_terracotta","minecraft:magenta_wool","minecraft:mangrove_hanging_sign","minecraft:mangrove_leaves","minecraft:mangrove_propagule","minecraft:mangrove_sign","minecraft:miner_pottery_sherd","minecraft:mojang_banner_pattern","minecraft:mourner_pottery_sherd","minecraft:music_disc_11","minecraft:music_disc_13","minecraft:music_disc_5","minecraft:music_disc_blocks","minecraft:music_disc_cat","minecraft:music_disc_chirp","minecraft:music_disc_creator","minecraft:music_disc_creator_music_box","minecraft:music_disc_far","minecraft:music_disc_mall","minecraft:music_disc_mellohi","minecraft:music_disc_otherside","minecraft:music_disc_pigstep","minecraft:music_disc_precipice","minecraft:music_disc_relic","minecraft:music_disc_stal","minecraft:music_disc_strad","minecraft:music_disc_wait","minecraft:music_disc_ward","minecraft:netherite_upgrade_smithing_template","minecraft:oak_hanging_sign","minecraft:oak_leaves","minecraft:oak_sign","minecraft:ochre_froglight","minecraft:orange_banner","minecraft:orange_bed","minecraft:orange_candle","minecraft:orange_carpet","minecraft:orange_concrete","minecraft:orange_concrete_powder","minecraft:orange_glazed_terracotta","minecraft:orange_stained_glass","minecraft:orange_stained_glass_pane","minecraft:orange_terracotta","minecraft:orange_wool","minecraft:painting","minecraft:pale_oak_hanging_sign","minecraft:pale_oak_leaves","minecraft:pale_oak_sign","minecraft:pearlescent_froglight","minecraft:peony","minecraft:piglin_banner_pattern","minecraft:pink_banner","minecraft:pink_bed","minecraft:pink_candle","minecraft:pink_carpet","minecraft:pink_concrete","minecraft:pink_concrete_powder","minecraft:pink_glazed_terracotta","minecraft:pink_petals","minecraft:pink_stained_glass","minecraft:pink_stained_glass_pane","minecraft:pink_terracotta","minecraft:pink_wool","minecraft:pitcher_plant","minecraft:plenty_pottery_sherd","minecraft:prize_pottery_sherd","minecraft:purple_banner","minecraft:purple_bed","minecraft:purple_candle","minecraft:purple_carpet","minecraft:purple_concrete","minecraft:purple_concrete_powder","minecraft:purple_glazed_terracotta","minecraft:purple_stained_glass","minecraft:purple_stained_glass_pane","minecraft:purple_terracotta","minecraft:purple_wool","minecraft:raiser_armor_trim_smithing_template","minecraft:red_banner","minecraft:red_bed","minecraft:red_candle","minecraft:red_carpet","minecraft:red_concrete","minecraft:red_concrete_powder","minecraft:red_glazed_terracotta","minecraft:red_stained_glass","minecraft:red_stained_glass_pane","minecraft:red_terracotta","minecraft:red_wool","minecraft:rib_armor_trim_smithing_template","minecraft:rose_bush","minecraft:scrape_pottery_sherd","minecraft:sea_lantern","minecraft:sentry_armor_trim_smithing_template","minecraft:shaper_armor_trim_smithing_template","minecraft:sheaf_pottery_sherd","minecraft:shelter_pottery_sherd","minecraft:shroomlight","minecraft:silence_armor_trim_smithing_template","minecraft:skull_banner_pattern","minecraft:skull_pottery_sherd","minecraft:snort_pottery_sherd","minecraft:snout_armor_trim_smithing_template","minecraft:soul_lantern","minecraft:soul_torch","minecraft:spire_armor_trim_smithing_template","minecraft:spore_blossom","minecraft:spruce_hanging_sign","minecraft:spruce_leaves","minecraft:spruce_sign","minecraft:sunflower","minecraft:tide_armor_trim_smithing_template","minecraft:torch","minecraft:verdant_froglight","minecraft:vex_armor_trim_smithing_template","minecraft:ward_armor_trim_smithing_template","minecraft:warped_hanging_sign","minecraft:warped_sign","minecraft:wayfinder_armor_trim_smithing_template","minecraft:white_banner","minecraft:white_bed","minecraft:white_candle","minecraft:white_carpet","minecraft:white_concrete","minecraft:white_concrete_powder","minecraft:white_glazed_terracotta","minecraft:white_stained_glass","minecraft:white_stained_glass_pane","minecraft:white_terracotta","minecraft:white_wool","minecraft:wild_armor_trim_smithing_template","minecraft:yellow_banner","minecraft:yellow_bed","minecraft:yellow_candle","minecraft:yellow_carpet","minecraft:yellow_concrete","minecraft:yellow_concrete_powder","minecraft:yellow_glazed_terracotta","minecraft:yellow_stained_glass","minecraft:yellow_stained_glass_pane","minecraft:yellow_terracotta","minecraft:yellow_wool"],redstone:["minecraft:acacia_button","minecraft:acacia_pressure_plate","minecraft:activator_rail","minecraft:bamboo_button","minecraft:bamboo_pressure_plate","minecraft:barrier","minecraft:birch_button","minecraft:birch_pressure_plate","minecraft:calibrated_sculk_sensor","minecraft:chain_command_block","minecraft:cherry_button","minecraft:cherry_pressure_plate","minecraft:chest_minecart","minecraft:command_block","minecraft:command_block_minecart","minecraft:comparator","minecraft:copper_bulb","minecraft:crafter","minecraft:crimson_button","minecraft:crimson_pressure_plate","minecraft:dark_oak_button","minecraft:dark_oak_pressure_plate","minecraft:daylight_detector","minecraft:debug_stick","minecraft:detector_rail","minecraft:dispenser","minecraft:dropper","minecraft:furnace_minecart","minecraft:heavy_weighted_pressure_plate","minecraft:honey_block","minecraft:hopper","minecraft:hopper_minecart","minecraft:jigsaw","minecraft:jungle_button","minecraft:jungle_pressure_plate","minecraft:lectern","minecraft:lever","minecraft:light","minecraft:light_weighted_pressure_plate","minecraft:lightning_rod","minecraft:mangrove_button","minecraft:mangrove_pressure_plate","minecraft:minecart","minecraft:note_block","minecraft:oak_button","minecraft:oak_pressure_plate","minecraft:observer","minecraft:pale_oak_button","minecraft:pale_oak_pressure_plate","minecraft:piston","minecraft:polished_blackstone_button","minecraft:polished_blackstone_pressure_plate","minecraft:powered_rail","minecraft:rail","minecraft:redstone","minecraft:redstone_lamp","minecraft:redstone_torch","minecraft:repeater","minecraft:repeating_command_block","minecraft:sculk_sensor","minecraft:sculk_shrieker","minecraft:slime_block","minecraft:spruce_button","minecraft:spruce_pressure_plate","minecraft:sticky_piston","minecraft:stone_button","minecraft:stone_pressure_plate","minecraft:structure_block","minecraft:structure_void","minecraft:target","minecraft:tnt","minecraft:tnt_minecart","minecraft:trapped_chest","minecraft:tripwire_hook","minecraft:warped_button","minecraft:warped_pressure_plate"],building:["minecraft:anvil","minecraft:barrel","minecraft:black_shulker_box","minecraft:blast_furnace","minecraft:blue_ice","minecraft:blue_shulker_box","minecraft:bookshelf","minecraft:brewing_stand","minecraft:brick","minecraft:brick_slab","minecraft:brick_stairs","minecraft:brick_wall","minecraft:bricks","minecraft:brown_shulker_box","minecraft:cartography_table","minecraft:cauldron","minecraft:chest","minecraft:chipped_anvil","minecraft:chiseled_bookshelf","minecraft:chiseled_copper","minecraft:chiseled_nether_bricks","minecraft:chiseled_resin_bricks","minecraft:chiseled_stone_bricks","minecraft:clay","minecraft:clay_ball","minecraft:coarse_dirt","minecraft:cracked_nether_bricks","minecraft:cracked_stone_bricks","minecraft:crafting_table","minecraft:cut_copper","minecraft:cut_copper_slab","minecraft:cut_copper_stairs","minecraft:cyan_shulker_box","minecraft:damaged_anvil","minecraft:dirt","minecraft:enchanting_table","minecraft:ender_chest","minecraft:exposed_chiseled_copper","minecraft:exposed_copper_bulb","minecraft:exposed_copper_door","minecraft:exposed_copper_grate","minecraft:exposed_copper_trapdoor","minecraft:exposed_cut_copper","minecraft:exposed_cut_copper_slab","minecraft:exposed_cut_copper_stairs","minecraft:fletching_table","minecraft:furnace","minecraft:glass","minecraft:glass_pane","minecraft:gravel","minecraft:gray_shulker_box","minecraft:green_shulker_box","minecraft:grindstone","minecraft:ice","minecraft:infested_chiseled_stone_bricks","minecraft:infested_cracked_stone_bricks","minecraft:infested_stone_bricks","minecraft:iron_door","minecraft:iron_trapdoor","minecraft:ladder","minecraft:light_blue_shulker_box","minecraft:light_gray_shulker_box","minecraft:lime_shulker_box","minecraft:lodestone","minecraft:magenta_shulker_box","minecraft:mud_brick_slab","minecraft:mud_brick_stairs","minecraft:mud_brick_wall","minecraft:mud_bricks","minecraft:orange_shulker_box","minecraft:oxidized_chiseled_copper","minecraft:oxidized_copper_bulb","minecraft:oxidized_copper_door","minecraft:oxidized_copper_grate","minecraft:oxidized_copper_trapdoor","minecraft:oxidized_cut_copper","minecraft:oxidized_cut_copper_slab","minecraft:oxidized_cut_copper_stairs","minecraft:packed_ice","minecraft:pink_shulker_box","minecraft:purple_shulker_box","minecraft:quartz_bricks","minecraft:quartz_slab","minecraft:quartz_stairs","minecraft:red_sand","minecraft:red_shulker_box","minecraft:resin_brick_slab","minecraft:resin_brick_stairs","minecraft:resin_brick_wall","minecraft:resin_bricks","minecraft:respawn_anchor","minecraft:rooted_dirt","minecraft:sand","minecraft:scaffolding","minecraft:shulker_box","minecraft:smithing_table","minecraft:smoker","minecraft:smooth_quartz_slab","minecraft:smooth_quartz_stairs","minecraft:smooth_stone_slab","minecraft:snow","minecraft:snow_block","minecraft:snowball","minecraft:spawner","minecraft:sponge","minecraft:stone_slab","minecraft:stone_stairs","minecraft:stonecutter","minecraft:tinted_glass","minecraft:trial_spawner","minecraft:vault","minecraft:waxed_chiseled_copper","minecraft:waxed_copper_bulb","minecraft:waxed_copper_door","minecraft:waxed_copper_grate","minecraft:waxed_copper_trapdoor","minecraft:waxed_cut_copper","minecraft:waxed_cut_copper_slab","minecraft:waxed_cut_copper_stairs","minecraft:waxed_exposed_chiseled_copper","minecraft:waxed_exposed_copper_bulb","minecraft:waxed_exposed_copper_door","minecraft:waxed_exposed_copper_grate","minecraft:waxed_exposed_copper_trapdoor","minecraft:waxed_exposed_cut_copper","minecraft:waxed_exposed_cut_copper_slab","minecraft:waxed_exposed_cut_copper_stairs","minecraft:waxed_oxidized_chiseled_copper","minecraft:waxed_oxidized_copper_bulb","minecraft:waxed_oxidized_copper_door","minecraft:waxed_oxidized_copper_grate","minecraft:waxed_oxidized_copper_trapdoor","minecraft:waxed_oxidized_cut_copper","minecraft:waxed_oxidized_cut_copper_slab","minecraft:waxed_oxidized_cut_copper_stairs","minecraft:waxed_weathered_chiseled_copper","minecraft:waxed_weathered_copper_bulb","minecraft:waxed_weathered_copper_door","minecraft:waxed_weathered_copper_grate","minecraft:waxed_weathered_copper_trapdoor","minecraft:waxed_weathered_cut_copper","minecraft:waxed_weathered_cut_copper_slab","minecraft:waxed_weathered_cut_copper_stairs","minecraft:weathered_chiseled_copper","minecraft:weathered_copper_bulb","minecraft:weathered_copper_door","minecraft:weathered_copper_grate","minecraft:weathered_copper_trapdoor","minecraft:weathered_cut_copper","minecraft:weathered_cut_copper_slab","minecraft:weathered_cut_copper_stairs","minecraft:wet_sponge","minecraft:white_shulker_box","minecraft:yellow_shulker_box"],misc:["minecraft:allium","minecraft:amethyst_cluster","minecraft:axolotl_bucket","minecraft:azure_bluet","minecraft:bamboo_chest_raft","minecraft:bamboo_mosaic","minecraft:bamboo_raft","minecraft:bee_nest","minecraft:beehive","minecraft:blue_orchid","minecraft:brain_coral","minecraft:brain_coral_block","minecraft:brain_coral_fan","minecraft:brown_mushroom_block","minecraft:bubble_coral","minecraft:bubble_coral_block","minecraft:bubble_coral_fan","minecraft:budding_amethyst","minecraft:cake","minecraft:campfire","minecraft:carved_pumpkin","minecraft:chiseled_quartz_block","minecraft:chorus_plant","minecraft:closed_eyeblossom","minecraft:cobweb","minecraft:copper_door","minecraft:copper_grate","minecraft:copper_trapdoor","minecraft:cornflower","minecraft:crimson_nylium","minecraft:dandelion","minecraft:dead_brain_coral","minecraft:dead_brain_coral_block","minecraft:dead_brain_coral_fan","minecraft:dead_bubble_coral","minecraft:dead_bubble_coral_block","minecraft:dead_bubble_coral_fan","minecraft:dead_fire_coral","minecraft:dead_fire_coral_block","minecraft:dead_fire_coral_fan","minecraft:dead_horn_coral","minecraft:dead_horn_coral_block","minecraft:dead_horn_coral_fan","minecraft:dead_tube_coral","minecraft:dead_tube_coral_block","minecraft:dead_tube_coral_fan","minecraft:dirt_path","minecraft:disc_fragment_5","minecraft:dripstone_block","minecraft:end_crystal","minecraft:end_portal_frame","minecraft:farmland","minecraft:fire_coral","minecraft:fire_coral_block","minecraft:fire_coral_fan","minecraft:glowstone_dust","minecraft:grass_block","minecraft:horn_coral","minecraft:horn_coral_block","minecraft:horn_coral_fan","minecraft:infested_stone","minecraft:jack_o_lantern","minecraft:large_amethyst_bud","minecraft:lily_of_the_valley","minecraft:medium_amethyst_bud","minecraft:mud","minecraft:mycelium","minecraft:nether_wart_block","minecraft:open_eyeblossom","minecraft:orange_tulip","minecraft:oxeye_daisy","minecraft:packed_mud","minecraft:pale_hanging_moss","minecraft:pink_tulip","minecraft:podzol","minecraft:popped_chorus_fruit","minecraft:poppy","minecraft:quartz_pillar","minecraft:red_mushroom_block","minecraft:red_tulip","minecraft:sculk","minecraft:sculk_catalyst","minecraft:sculk_vein","minecraft:small_amethyst_bud","minecraft:smooth_quartz","minecraft:smooth_stone","minecraft:soul_campfire","minecraft:soul_sand","minecraft:soul_soil","minecraft:suspicious_gravel","minecraft:suspicious_sand","minecraft:terracotta","minecraft:tube_coral","minecraft:tube_coral_block","minecraft:tube_coral_fan","minecraft:turtle_scute","minecraft:twisting_vines","minecraft:warped_nylium","minecraft:warped_wart_block","minecraft:weeping_vines","minecraft:white_tulip","minecraft:wither_rose"]},Gd=["dump","free","ores","refined","stone","wood","tools","weapons","armor","food","farming","mob_drops","intermediates","potions","enchantment_books","written_books","decoration","redstone","building","misc"],QM={dump:"minecraft:chest",free:"minecraft:barrel",ores:"minecraft:iron_ore",refined:"minecraft:iron_ingot",stone:"minecraft:cobblestone",wood:"minecraft:oak_log",tools:"minecraft:iron_pickaxe",weapons:"minecraft:iron_sword",armor:"minecraft:iron_chestplate",food:"minecraft:bread",farming:"minecraft:wheat",mob_drops:"minecraft:rotten_flesh",intermediates:"minecraft:flint",potions:"minecraft:potion",enchantment_books:"minecraft:enchanted_book",written_books:"minecraft:written_book",decoration:"minecraft:painting",redstone:"minecraft:redstone",building:"minecraft:bricks",misc:"minecraft:paper",unassigned:"minecraft:chest"},JM={dump:"Dump",free:"Free",ores:"Ores",refined:"Refined",stone:"Stone",wood:"Wood",tools:"Tools",weapons:"Weapons",armor:"Armor",food:"Food",farming:"Farming",mob_drops:"Mob drops",intermediates:"Intermediates",potions:"Potions",enchantment_books:"Enchantment books",written_books:"Written books",decoration:"Decoration",redstone:"Redstone",building:"Building blocks",misc:"Miscellaneous",unassigned:"Unassigned"};function Vd(n){return JM[n]??n.replace(/_/g," ")}const Pl=["building","stone","wood","ores","refined","tools","weapons","armor","food","farming","mob_drops","intermediates","potions","enchantment_books","written_books","decoration","redstone","misc"];function Uh(n){return QM[n]??"minecraft:paper"}const eS=jM,Wd=new Map;for(const[n,e]of Object.entries(eS))for(const t of e)Wd.has(t)||Wd.set(t,n);function tS(n){const e=n.includes(":")?n.slice(n.indexOf(":")+1):n;return e==="enchanted_book"?"enchantment_books":e==="written_book"||e==="writable_book"?"written_books":e==="potion"||e==="splash_potion"||e==="lingering_potion"||e.endsWith("_potion")?"potions":e.endsWith("_banner")||e.endsWith("_bed")||e.endsWith("_carpet")||e.endsWith("_candle")||e.endsWith("_sign")||e.endsWith("_hanging_sign")||e.endsWith("_tulip")||e==="painting"||e==="item_frame"||e==="glow_item_frame"||e==="flower_pot"||e==="armor_stand"?"decoration":null}function Fh(n){const e=n.includes("#")?n.slice(0,n.indexOf("#")):n;return Wd.get(e)??tS(e)??"misc"}function nS(n){return n.stackKey||n.itemId}function _s(n){const e=n.indexOf("#");return e>=0?n.slice(0,e):n}function xp(n){return n.compacted||n.stackKind||n.enchanted||n.maxDamage!=null&&n.maxDamage>0?nS(n):_s(n.itemId)}function iS(n,e){let t=`${n.length}|`;for(const r of n){t+=`${r.id}@${r.x},${r.y},${r.z}:${r.category}:${r.items.length}:`;for(const s of r.items)t+=`${xp(s)}=${s.count};`;t+="|"}const i=Object.keys(e).sort();for(const r of i)t+=`${r}=${e[r]};`;return t}const Oh="civrts.me.sort",Bh="civrts.me.search",zh="civrts.me.chipMode",$d="civrts.me.enabledCats",vp="civrts.me.catOrder",Xd="civrts.me.notices",yp=50;function rS(){try{const n=localStorage.getItem(Xd);if(!n)return[];const e=JSON.parse(n);return Array.isArray(e)?e.filter(t=>t&&typeof t.text=="string").map(t=>({text:String(t.text),category:t.category!=null?String(t.category):void 0,severity:t.severity!=null?String(t.severity):"warn",at:Number(t.at)||Date.now()})).slice(-yp):[]}catch{return[]}}function sS(){try{const n=localStorage.getItem($d);if(!n)return null;const e=JSON.parse(n);if(Array.isArray(e))return new Set(e.map(String))}catch{}return null}function aS(){try{const n=localStorage.getItem(vp);if(!n)return[...Pl];const e=JSON.parse(n);if(Array.isArray(e)&&e.length){const t=new Set,i=[];for(const r of e){const s=String(r);t.has(s)||(t.add(s),i.push(s))}for(const r of Pl)t.has(r)||i.push(r);return i}}catch{}return[...Pl]}const Hh={common:"#ffffff",uncommon:"#ffff55",rare:"#55ffff",epic:"#ff55ff"};class oS{constructor(e,t){q(this,"containers",[]);q(this,"byItem",{});q(this,"entries",new Map);q(this,"inventory",{slots:new Array(36).fill(null),cursor:null});q(this,"search",localStorage.getItem(Bh)??"");q(this,"sort",localStorage.getItem(Oh)||"count");q(this,"chipMode",localStorage.getItem(zh)||"items");q(this,"enabledCats",sS());q(this,"catOrder",aS());q(this,"cursor",null);q(this,"pendingFetch",null);q(this,"dragItem",null);q(this,"dragDeposit",null);q(this,"dragGhost",null);q(this,"shiftDepositPaint",null);q(this,"areaFilter",null);q(this,"areaFilterLabel",null);q(this,"chestFilterId",null);q(this,"chestFilterLabel",null);q(this,"root");q(this,"actions");q(this,"built",!1);q(this,"searchEl");q(this,"sortEl");q(this,"chipModeEl");q(this,"catTogglesEl");q(this,"scopeEl");q(this,"scrollEl");q(this,"footerEl");q(this,"sectionsEl");q(this,"gridEl");q(this,"summaryEl");q(this,"dragCat",null);q(this,"catPointerDrag",null);q(this,"cursorEl");q(this,"invWrapEl");q(this,"equipRowEl");q(this,"armorEl");q(this,"offhandEl");q(this,"invGridEl");q(this,"hotbarEl");q(this,"containersEl");q(this,"containersBodyEl");q(this,"toastEl");q(this,"tipEl");q(this,"toastTimer",null);q(this,"autoRegisterEl");q(this,"noticesEl");q(this,"noticesBodyEl");q(this,"notices",rS());q(this,"autoRegisterStorage",!0);q(this,"dataRaf",null);q(this,"pendingData",null);q(this,"cellPool",new Map);q(this,"sectionPool",new Map);q(this,"lastDataSig","");this.root=e,this.actions=t,this.build()}setData(e,t){this.pendingData={containers:e,byItem:t},this.dataRaf==null&&(this.dataRaf=requestAnimationFrame(()=>{this.dataRaf=null;const i=this.pendingData;this.pendingData=null,i&&this.applyData(i.containers,i.byItem)}))}applyData(e,t){const i=iS(e,t);i!==this.lastDataSig&&(this.lastDataSig=i,this.containers=e,this.byItem=t,this.rebuildEntries(),ZM([...this.entries.values()].map(r=>r.itemId)),this.renderCatToggles(),this.renderScope(),this.renderGrid(),this.renderContainers())}setAreaFilter(e,t=null){this.areaFilter=e,this.areaFilterLabel=t,this.rebuildEntries(),this.renderCatToggles(),this.renderScope(),this.renderGrid(),this.renderContainers()}setChestFilter(e,t=null){this.chestFilterId=e,this.chestFilterLabel=t,this.rebuildEntries(),this.renderCatToggles(),this.renderScope(),this.renderGrid(),this.renderContainers()}filteredContainers(){if(this.chestFilterId)return this.containers.filter(t=>t.id===this.chestFilterId);const e=this.containers.filter(t=>!t.ignoreItems);return this.areaFilter?e.filter(this.areaFilter):e}setInventory(e){this.inventory={slots:e.slots.length>=36?e.slots:[...e.slots,...new Array(36-e.slots.length).fill(null)],armor:Array.isArray(e.armor)?e.armor:[],offhand:e.offhand??null,cursor:e.cursor,at:e.at},this.renderInventory()}onFetchResult(e){const t=An(e.itemId);e.ok?this.toast(`${t} ×${e.moved} fetched`,"ok"):this.toast(`${t}: ${e.error??"failed"}${e.moved?` (moved ${e.moved})`:""}`,"err"),this.pendingFetch=null,this.renderInventory()}setAutoRegisterStorage(e){this.autoRegisterStorage=e,this.autoRegisterEl&&(this.autoRegisterEl.checked=e)}pushNotice(e){const t=e.text.trim();if(t){for(this.notices.push({text:t,category:e.category,severity:e.severity??"warn",at:e.at??Date.now()});this.notices.length>yp;)this.notices.shift();localStorage.setItem(Xd,JSON.stringify(this.notices)),this.noticesEl.open=!0,this.renderNotices()}}renderNotices(){if(!this.noticesBodyEl)return;const e=document.createDocumentFragment();if(this.notices.length===0){const t=document.createElement("div");t.className="me-notices-empty muted",t.textContent="No storage notices",e.appendChild(t)}else for(const t of this.notices.slice().reverse()){const i=document.createElement("div");i.className="me-notices-line",t.severity==="warn"&&i.classList.add("warn");const r=new Date(t.at),s=`${String(r.getHours()).padStart(2,"0")}:${String(r.getMinutes()).padStart(2,"0")}`;i.textContent=`${s} ${t.text}`,e.appendChild(i)}this.noticesBodyEl.replaceChildren(e)}setSearch(e){this.search=e,this.searchEl.value!==e&&(this.searchEl.value=e),localStorage.setItem(Bh,e),this.renderGrid()}rebuildEntries(){const e=Date.now(),t=new Map,i=new Map,r=new Map,s=new Map,a=new Map,o=new Map,c=new Map,u=this.filteredContainers();for(const d of u){const l=new Map,f=d.category||"misc";for(const m of d.items){const _=xp(m);l.set(_,(l.get(_)??0)+m.count),c.set(_,_s(m.itemId)),s.has(_)||s.set(_,Fh(_s(m.itemId))),a.has(_)||a.set(_,new Set),a.get(_).add(f),!o.has(_)&&(m.displayName||m.rarity||m.maxDamage||m.enchanted||m.compacted||m.stackKind||m.enchantments&&m.enchantments.length||m.levelsToRepair)?o.set(_,{displayName:m.displayName,rarity:m.rarity,damage:m.damage,maxDamage:m.maxDamage,enchanted:m.enchanted,hasCustomName:m.hasCustomName,compacted:m.compacted,stackKind:m.stackKind,stackKey:_,fingerprint:m.fingerprint,enchantments:m.enchantments,repairCost:m.repairCost,levelsToRepair:m.levelsToRepair,emeraldsToRepair:m.emeraldsToRepair}):o.has(_)&&m.compacted&&!o.get(_).compacted&&(o.get(_).compacted=!0,m.stackKind&&(o.get(_).stackKind=m.stackKind))}for(const[m,_]of l)r.set(m,(r.get(m)??0)+_),i.has(m)||i.set(m,[]),i.get(m).push({label:d.label||`${d.kind} @ ${d.x},${d.y},${d.z}`,count:_,chestCategory:f})}if(!this.areaFilter&&!this.chestFilterId)for(const[d,l]of Object.entries(this.byItem))l<=0||r.has(d)||(r.set(d,l),c.set(d,_s(d)));for(const[d,l]of r){if(l<=0)continue;const f=this.entries.get(d),m=!f||f.count!==l,_=c.get(d)??_s(d);t.set(d,{stackKey:d,itemId:_,count:l,category:s.get(d)??Fh(_),chestCategories:[...a.get(d)??[]],where:(i.get(d)??[]).sort((g,p)=>p.count-g.count),updatedAt:m?e:f.updatedAt,meta:o.get(d)??(f==null?void 0:f.meta)??{stackKey:d}})}this.entries=t}visibleEntries(){const e=this.search.trim().toLowerCase();let t=[...this.entries.values()];switch(e&&(t=t.filter(i=>{const r=Mi(i.itemId).toLowerCase(),s=(i.meta.displayName||An(i.itemId)).toLowerCase();return r.includes(e)||s.includes(e)||i.category.toLowerCase().includes(e)||e.startsWith("@")&&i.where.some(a=>a.label.toLowerCase().includes(e.slice(1)))})),t=t.filter(i=>this.chipMode==="chests"?i.chestCategories.some(r=>this.isCatEnabled(r)):this.isCatEnabled(i.category)),this.sort){case"name":t.sort((i,r)=>Mi(i.itemId).localeCompare(Mi(r.itemId)));break;case"recent":t.sort((i,r)=>r.updatedAt-i.updatedAt||r.count-i.count);break;case"durability":t.sort((i,r)=>{const s=i.meta.maxDamage?(i.meta.maxDamage-(i.meta.damage??0))/i.meta.maxDamage:-1;return(r.meta.maxDamage?(r.meta.maxDamage-(r.meta.damage??0))/r.meta.maxDamage:-1)-s||r.count-i.count});break;default:t.sort((i,r)=>r.count-i.count||Mi(i.itemId).localeCompare(Mi(r.itemId)))}return t}isCatEnabled(e){return this.enabledCats?this.enabledCats.has(e):!0}persistEnabledCats(){if(!this.enabledCats){localStorage.removeItem($d);return}localStorage.setItem($d,JSON.stringify([...this.enabledCats]))}build(){if(this.built)return;this.built=!0,this.root.innerHTML="",this.root.classList.add("me-terminal");const e=document.createElement("div");e.className="me-bar";const t=document.createElement("div");t.className="me-title",t.textContent="Storage Interface",this.searchEl=document.createElement("input"),this.searchEl.type="search",this.searchEl.placeholder="Search… (@chest filters by container)",this.searchEl.value=this.search,this.searchEl.oninput=()=>this.setSearch(this.searchEl.value),this.searchEl.onkeydown=p=>{p.key==="Escape"&&(this.cursor?this.clearCursor():this.setSearch("")),p.stopPropagation()},this.sortEl=document.createElement("select");for(const[p,h]of[["count","Sort: amount"],["name","Sort: name A–Z"],["durability","Sort: durability"],["recent","Sort: recently updated"]]){const x=document.createElement("option");x.value=p,x.textContent=h,this.sortEl.appendChild(x)}this.sortEl.value=this.sort,this.sortEl.onchange=()=>{this.sort=this.sortEl.value,localStorage.setItem(Oh,this.sort),this.renderGrid()},this.chipModeEl=document.createElement("select");for(const[p,h]of[["items","Group: item categories"],["chests","Group: chest categories"]]){const x=document.createElement("option");x.value=p,x.textContent=h,this.chipModeEl.appendChild(x)}this.chipModeEl.value=this.chipMode,this.chipModeEl.onchange=()=>{this.chipMode=this.chipModeEl.value,localStorage.setItem(zh,this.chipMode),this.enabledCats=null,this.persistEnabledCats(),this.rebuildEntries(),this.renderCatToggles(),this.renderGrid()},this.summaryEl=document.createElement("div"),this.summaryEl.className="me-summary muted";const i=document.createElement("label");i.className="me-auto-register",i.title="When on, placing a chest/barrel while holding one auto-adds it to the network",this.autoRegisterEl=document.createElement("input"),this.autoRegisterEl.type="checkbox",this.autoRegisterEl.checked=this.autoRegisterStorage,this.autoRegisterEl.onchange=()=>{var p,h;this.autoRegisterStorage=this.autoRegisterEl.checked,(h=(p=this.actions).onAutoRegisterChange)==null||h.call(p,this.autoRegisterStorage)},i.append(this.autoRegisterEl,document.createTextNode(" Auto-register place"));const r=document.createElement("button");r.type="button",r.textContent="Update stock",r.title="Bot walks to every chest and barrel, opens it once, and refreshes what this interface shows",r.onclick=()=>{var p,h;return(h=(p=this.actions).onUpdateStock)==null?void 0:h.call(p)},e.append(t,this.searchEl,this.sortEl,this.chipModeEl,r,i,this.summaryEl),this.root.appendChild(e),this.noticesEl=document.createElement("details"),this.noticesEl.className="me-notices",this.noticesEl.open=this.notices.length>0;const s=document.createElement("summary");s.textContent="Notices",this.noticesBodyEl=document.createElement("div"),this.noticesBodyEl.className="me-notices-body";const a=document.createElement("button");a.type="button",a.className="me-notices-clear",a.textContent="Clear",a.onclick=()=>{this.notices=[],localStorage.removeItem(Xd),this.renderNotices()},this.noticesEl.append(s,a,this.noticesBodyEl),this.root.appendChild(this.noticesEl),this.renderNotices(),this.scopeEl=document.createElement("div"),this.scopeEl.className="me-scope",this.scopeEl.hidden=!0,this.root.appendChild(this.scopeEl),this.catTogglesEl=document.createElement("div"),this.catTogglesEl.className="me-cat-toggles",this.root.appendChild(this.catTogglesEl),this.cursorEl=document.createElement("div"),this.cursorEl.className="me-cursor",this.root.appendChild(this.cursorEl),this.scrollEl=document.createElement("div"),this.scrollEl.className="me-scroll",this.root.appendChild(this.scrollEl),this.sectionsEl=document.createElement("div"),this.sectionsEl.className="me-sections",this.scrollEl.appendChild(this.sectionsEl),this.gridEl=document.createElement("div"),this.gridEl.className="me-grid",this.gridEl.hidden=!0,this.sectionsEl.addEventListener("click",p=>this.onGridClick(p)),this.sectionsEl.addEventListener("contextmenu",p=>{p.preventDefault(),this.onGridClick(p,!0)}),this.sectionsEl.addEventListener("mouseover",p=>this.onTipOver(p,"me")),this.sectionsEl.addEventListener("mouseout",p=>this.onTipOut(p)),this.sectionsEl.addEventListener("dragstart",p=>this.onDragStart(p)),this.sectionsEl.addEventListener("dragend",()=>{this.dragItem=null,this.clearDragGhost(),this.hideTip(),this.renderInventory()}),this.sectionsEl.addEventListener("dragover",p=>{this.dragDeposit&&p.preventDefault()}),this.sectionsEl.addEventListener("drop",p=>{if(p.preventDefault(),!this.dragDeposit)return;const{itemId:h,count:x,slot:v}=this.dragDeposit;this.dragDeposit=null,this.clearDragGhost(),this.actions.onDeposit(h,x,v),this.toast(`Depositing ${An(h)} ×${x}…`,"info")}),this.containersEl=document.createElement("details"),this.containersEl.className="me-containers";const o=document.createElement("summary");o.textContent="Containers",this.containersBodyEl=document.createElement("div"),this.containersEl.append(o,this.containersBodyEl),this.scrollEl.appendChild(this.containersEl),this.footerEl=document.createElement("div"),this.footerEl.className="me-footer",this.root.appendChild(this.footerEl);const c=document.createElement("div");c.className="me-section-title",c.textContent="Player inventory",this.footerEl.appendChild(c),this.invWrapEl=document.createElement("div"),this.invWrapEl.className="me-inv-wrap",this.equipRowEl=document.createElement("div"),this.equipRowEl.className="me-equip-row",this.armorEl=document.createElement("div"),this.armorEl.className="me-inv me-armor",this.armorEl.title="Armor (display only — not storage)",this.offhandEl=document.createElement("div"),this.offhandEl.className="me-inv me-offhand",this.offhandEl.title="Off hand (display only — not storage)",this.equipRowEl.append(this.armorEl,this.offhandEl),this.invGridEl=document.createElement("div"),this.invGridEl.className="me-inv",this.hotbarEl=document.createElement("div"),this.hotbarEl.className="me-inv me-hotbar";const u=p=>{const h=p.target.closest("[data-slot]");h&&(p.shiftKey||this.onInventorySlotClick(Number(h.dataset.slot)))},d=p=>{if(p.button!==0||!p.shiftKey||this.cursor)return;const h=p.target.closest("[data-slot]");if(!h)return;const x=Number(h.dataset.slot);if(!(Number.isNaN(x)||!this.inventory.slots[x])){p.preventDefault(),p.stopPropagation(),this.shiftDepositPaint=new Set,this.depositFromInventorySlot(x);try{p.currentTarget.setPointerCapture(p.pointerId)}catch{}}},l=p=>{if(!this.shiftDepositPaint||!(p.buttons&1))return;if(!p.shiftKey){this.shiftDepositPaint=null;return}const h=document.elementFromPoint(p.clientX,p.clientY),x=h==null?void 0:h.closest("[data-slot]");if(!x||!this.invGridEl.contains(x)&&!this.hotbarEl.contains(x))return;const v=Number(x.dataset.slot);Number.isNaN(v)||this.depositFromInventorySlot(v)},f=()=>{this.shiftDepositPaint=null},m=p=>{p.preventDefault();const h=p.target.closest("[data-slot]");!h||!this.dragItem||(this.startFetch(this.dragItem.itemId,this.dragItem.count,Number(h.dataset.slot),"click"),this.dragItem=null,this.clearDragGhost())},_=p=>{if(p.shiftKey){p.preventDefault();return}const h=p.target.closest("[data-slot]");if(!h||!p.dataTransfer)return;const x=Number(h.dataset.slot),v=this.inventory.slots[x];if(!v){p.preventDefault();return}this.dragDeposit={itemId:v.stackKey||v.itemId,count:v.count,slot:x},p.dataTransfer.setData("text/plain",v.itemId),p.dataTransfer.effectAllowed="copy",this.setDragGhost(v.itemId,v.count,p)},g=()=>{this.dragDeposit=null,this.clearDragGhost()};for(const p of[this.invGridEl,this.hotbarEl])p.addEventListener("click",u),p.addEventListener("pointerdown",d),p.addEventListener("pointermove",l),p.addEventListener("pointerup",f),p.addEventListener("pointercancel",f),p.addEventListener("lostpointercapture",f),p.addEventListener("dragover",h=>{(this.dragItem||this.cursor)&&h.preventDefault()}),p.addEventListener("drop",m),p.addEventListener("dragstart",_),p.addEventListener("dragend",g),p.addEventListener("mouseover",h=>this.onTipOver(h,"inv")),p.addEventListener("mouseout",h=>this.onTipOut(h));this.invWrapEl.append(this.equipRowEl,this.invGridEl,this.hotbarEl),this.footerEl.appendChild(this.invWrapEl),this.toastEl=document.createElement("div"),this.toastEl.className="me-toast",this.toastEl.hidden=!0,this.root.appendChild(this.toastEl),this.tipEl=document.createElement("div"),this.tipEl.className="me-tip",this.tipEl.hidden=!0,document.body.appendChild(this.tipEl),document.addEventListener("keydown",p=>{p.key==="Escape"&&this.cursor&&!this.root.hidden&&this.clearCursor()}),document.addEventListener("mousemove",p=>{this.tipEl.hidden||this.placeTip(p.clientX,p.clientY)}),this.renderCursor(),this.renderInventory()}renderScope(){if(this.chestFilterId){this.scopeEl.hidden=!1,this.scopeEl.innerHTML="";const e=document.createElement("span");e.textContent=`Chest: ${this.chestFilterLabel||this.chestFilterId.slice(0,8)}`;const t=document.createElement("button");t.type="button",t.textContent="Show all",t.onclick=()=>{var i,r;this.setChestFilter(null),(r=(i=this.actions).onClearChestFilter)==null||r.call(i)},this.scopeEl.append(e,t);return}if(this.areaFilterLabel){this.scopeEl.hidden=!1,this.scopeEl.innerHTML="";const e=document.createElement("span");e.textContent=`Area: ${this.areaFilterLabel}`,this.scopeEl.append(e);return}this.scopeEl.hidden=!0,this.scopeEl.innerHTML=""}presentCategories(){const e=new Set;for(const i of this.entries.values())if(this.chipMode==="chests")for(const r of i.chestCategories)e.add(r);else e.add(i.category);const t=this.catOrder.filter(i=>e.has(i));for(const i of[...e].sort())t.includes(i)||t.push(i);return t}persistCatOrder(){localStorage.setItem(vp,JSON.stringify(this.catOrder))}moveCategory(e,t){if(e===t)return;const i=this.presentCategories(),r=i.indexOf(e),s=i.indexOf(t);if(r<0||s<0)return;i.splice(r,1);const a=i.indexOf(t);i.splice(a<0?i.length:a,0,e),this.catOrder=i,this.persistCatOrder()}bindCategoryReorder(e,t,i,r=e){e.title=e.title||"Drag to reorder",e.addEventListener("pointerdown",a=>{a.button!==0||a.target.closest("input, .me-cell, button")||(this.catPointerDrag={cat:t,startX:a.clientX,startY:a.clientY,el:e,moved:!1},e.setPointerCapture(a.pointerId))}),e.addEventListener("pointermove",a=>{const o=this.catPointerDrag;if(!o||o.cat!==t||o.el!==e)return;const c=a.clientX-o.startX,u=a.clientY-o.startY;if(!o.moved&&c*c+u*u<25)return;o.moved=!0,this.dragCat=o.cat,r.classList.add("dragging"),this.clearCatDragOver();const d=document.elementFromPoint(a.clientX,a.clientY),l=d==null?void 0:d.closest(i);l!=null&&l.dataset.cat&&l.dataset.cat!==o.cat&&l.classList.add("drag-over")});const s=a=>{const o=this.catPointerDrag;if(!o||o.cat!==t||o.el!==e)return;try{e.releasePointerCapture(a.pointerId)}catch{}const c=document.elementFromPoint(a.clientX,a.clientY),u=c==null?void 0:c.closest(i),d=u==null?void 0:u.dataset.cat;r.classList.remove("dragging"),this.clearCatDragOver(),this.catPointerDrag=null,this.dragCat=null,o.moved&&d&&d!==o.cat&&(this.moveCategory(o.cat,d),this.renderCatToggles(),this.renderGrid())};e.addEventListener("pointerup",s),e.addEventListener("pointercancel",s)}clearCatDragOver(){this.catTogglesEl.querySelectorAll(".drag-over").forEach(e=>e.classList.remove("drag-over")),this.sectionsEl.querySelectorAll(".drag-over").forEach(e=>e.classList.remove("drag-over"))}renderCatToggles(){const e=this.presentCategories();if(this.catTogglesEl.innerHTML="",e.length===0){this.catTogglesEl.hidden=!0;return}this.catTogglesEl.hidden=!1;for(const s of e){const a=document.createElement("div");a.className="me-cat-toggle",a.dataset.cat=s,this.bindCategoryReorder(a,s,".me-cat-toggle, .me-section");const o=document.createElement("input");o.type="checkbox",o.checked=this.isCatEnabled(s),o.addEventListener("pointerdown",d=>d.stopPropagation()),o.onchange=()=>{this.enabledCats||(this.enabledCats=new Set(e)),o.checked?this.enabledCats.add(s):this.enabledCats.delete(s),e.every(d=>this.enabledCats.has(d))&&(this.enabledCats=null),this.persistEnabledCats(),this.renderCatToggles(),this.renderGrid()};const c=qi(Uh(s));c.classList.add("me-chip-icon");const u=document.createElement("span");u.textContent=Vd(s),a.append(o,c,u),this.catTogglesEl.appendChild(a)}const t=document.createElement("div");t.className="me-cat-actions";const i=document.createElement("button");i.type="button",i.textContent="All",i.onclick=()=>{this.enabledCats=null,this.persistEnabledCats(),this.renderCatToggles(),this.renderGrid()};const r=document.createElement("button");r.type="button",r.textContent="None",r.onclick=()=>{this.enabledCats=new Set,this.persistEnabledCats(),this.renderCatToggles(),this.renderGrid()},t.append(i,r),this.catTogglesEl.appendChild(t)}renderGrid(){var l;const e=this.visibleEntries(),t=this.entries.size;let i=0;for(const f of this.entries.values())i+=f.count;const r=this.chestFilterLabel?` · chest: ${this.chestFilterLabel}`:this.areaFilterLabel?` · area: ${this.areaFilterLabel}`:" · global",s=this.filteredContainers().length;this.summaryEl.textContent=`${e.length}/${t} types · ${Lr(i)} items · ${s} chests${r}`;const a=new Map;for(const f of e)if(this.chipMode==="chests")for(const m of f.chestCategories)this.isCatEnabled(m)&&(a.has(m)||a.set(m,[]),a.get(m).push(f));else{const m=f.category;a.has(m)||a.set(m,[]),a.get(m).push(f)}const o=this.presentCategories().filter(f=>a.has(f)&&this.isCatEnabled(f)),c=new Set,u=new Set;if(o.length===0){this.sectionsEl.replaceChildren(),this.cellPool.clear(),this.sectionPool.clear();const f=document.createElement("div");f.className="me-empty muted",f.textContent=t===0?"Network empty — open chests in-game to index them":"No items match the filter",this.sectionsEl.appendChild(f);return}const d=document.createDocumentFragment();for(const f of o){u.add(f);let m=this.sectionPool.get(f);if(!m){m=document.createElement("section"),m.className="me-section",m.dataset.cat=f;const v=document.createElement("div");v.className="me-section-head";const y=qi(Uh(f));y.classList.add("me-section-icon");const T=document.createElement("span");T.textContent=Vd(f),v.append(y,T);const w=document.createElement("div");w.className="me-grid",m.append(v,w),this.sectionPool.set(f,m),this.bindCategoryReorder(v,f,".me-section, .me-cat-toggle",m)}const _=m.querySelector(".me-grid"),g=a.get(f),p=new Set,h=g.filter(v=>p.has(v.stackKey)?!1:(p.add(v.stackKey),!0)),x=document.createDocumentFragment();for(const v of h){const y=`${f}\0${v.stackKey}`;c.add(y);let T=this.cellPool.get(y);if(!T){T=document.createElement("div"),T.className="me-cell",T.dataset.item=v.stackKey,T.draggable=!0,T.appendChild(qi(v.itemId));const R=document.createElement("div");R.className="me-count",T.appendChild(R),this.cellPool.set(y,T)}const w=T.querySelector(".me-count");w.textContent=Lr(v.count);let A=T.querySelector(".me-durability");if(v.meta.maxDamage&&v.meta.maxDamage>0){A||(A=document.createElement("div"),A.className="me-durability",T.appendChild(A));const b=Math.max(0,v.meta.maxDamage-(v.meta.damage??0))/v.meta.maxDamage;A.style.width=`${Math.max(2,b*100)}%`,A.style.background=b>.5?"#55ff55":b>.2?"#ffff55":"#ff5555"}else A&&A.remove();T.classList.toggle("selected",((l=this.cursor)==null?void 0:l.itemId)===v.stackKey),T.classList.toggle("enchanted",!!v.meta.enchanted),T.classList.toggle("compacted",!!v.meta.compacted),x.appendChild(T)}_.replaceChildren(x),d.appendChild(m)}for(const[f,m]of this.cellPool)c.has(f)||(m.remove(),this.cellPool.delete(f));for(const[f,m]of this.sectionPool)u.has(f)||(m.remove(),this.sectionPool.delete(f));this.sectionsEl.replaceChildren(d)}renderCursor(){if(!this.cursor){this.cursorEl.innerHTML="",this.cursorEl.classList.remove("active"),this.cursorEl.hidden=!this.pendingFetch,this.pendingFetch&&(this.cursorEl.textContent=`Fetching ${An(this.pendingFetch.itemId)} ×${this.pendingFetch.count}…`);return}this.cursorEl.hidden=!1,this.cursorEl.classList.add("active"),this.cursorEl.innerHTML="";const e=this.entries.get(this.cursor.itemId),t=(e==null?void 0:e.itemId)??_s(this.cursor.itemId),i=qi(t);i.classList.add("small");const r=document.createElement("span"),s=(e==null?void 0:e.meta.displayName)||An(t);r.textContent=`${s} × `;const a=document.createElement("input");a.type="number",a.min="1",a.max=String(Math.max(1,(e==null?void 0:e.count)??64)),a.value=String(this.cursor.count),a.className="me-amount",a.oninput=()=>{const u=Math.max(1,Math.min(Number(a.max),Number(a.value)||1));this.cursor&&(this.cursor.count=u)},a.onkeydown=u=>{u.stopPropagation(),u.key==="Enter"&&this.fetchToFirstFree(),u.key==="Escape"&&this.clearCursor()};const o=document.createElement("span");o.className="muted",o.textContent=" → click / drop on a slot · Enter = first free · Esc = cancel";const c=document.createElement("button");c.type="button",c.textContent="✕",c.onclick=()=>this.clearCursor(),this.cursorEl.append(i,r,a,o,c),a.focus(),a.select()}renderInventory(){const e=(s,a,o)=>{var c;if(s.className="me-slot",o.slot!=null&&(s.dataset.slot=String(o.slot)),a){s.appendChild(qi(a.itemId));const u=document.createElement("div");if(u.className="me-count",u.textContent=a.count>1?Lr(a.count):"",s.appendChild(u),a.maxDamage&&a.maxDamage>0){const d=document.createElement("div");d.className="me-durability";const f=Math.max(0,a.maxDamage-(a.damage??0))/a.maxDamage;d.style.width=`${Math.max(2,f*100)}%`,d.style.background=f>.5?"#55ff55":f>.2?"#ffff55":"#ff5555",s.appendChild(d)}a.enchanted&&s.classList.add("enchanted"),(a.compacted||a.hasCustomName)&&s.classList.add("compacted"),o.interactive?(this.cursor&&a.itemId!==this.cursor.itemId&&s.classList.add("blocked"),s.draggable=!0):s.classList.add("equip-only")}else s.classList.add("empty");o.interactive&&(this.cursor||this.dragItem)&&s.classList.add("droppable"),o.interactive&&o.slot!=null&&((c=this.pendingFetch)==null?void 0:c.slot)===o.slot&&s.classList.add("pending")},t=(s,a)=>{s.innerHTML="";for(const o of a){const c=document.createElement("div");e(c,this.inventory.slots[o]??null,{interactive:!0,slot:o}),s.appendChild(c)}};this.armorEl.innerHTML="";const i=this.inventory.armor??[];for(let s=0;s<4;s++){const a=document.createElement("div");e(a,i[s]??null,{interactive:!1}),this.armorEl.appendChild(a)}this.offhandEl.innerHTML="";const r=document.createElement("div");if(e(r,this.inventory.offhand??null,{interactive:!1}),this.offhandEl.appendChild(r),t(this.invGridEl,Array.from({length:27},(s,a)=>9+a)),t(this.hotbarEl,Array.from({length:9},(s,a)=>a)),this.inventory.cursor){const s=document.createElement("div");s.className="me-held muted",s.textContent=`in-game cursor: ${this.inventory.cursor.displayName||An(this.inventory.cursor.itemId)} ×${this.inventory.cursor.count}`,this.hotbarEl.appendChild(s)}}renderContainers(){const e=this.containersBodyEl;e.innerHTML="";const t=new Map;for(const r of this.filteredContainers()){const s=r.category||"misc";t.has(s)||t.set(s,[]),t.get(s).push(r)}for(const[r,s]of[...t.entries()].sort((a,o)=>a[0].localeCompare(o[0]))){const a=document.createElement("h3");a.textContent=r,e.appendChild(a);for(const o of s){const c=document.createElement("div");c.className="me-row";const u=document.createElement("div");u.className="me-row-title",u.textContent=`${o.label||o.kind} @ ${o.x},${o.y},${o.z}`;const d=document.createElement("div");d.className="me-row-items muted",d.textContent=o.items.length===0?"empty":o.items.slice(0,8).map(p=>`${Mi(p.itemId)}×${p.count}`).join(", ")+(o.items.length>8?"…":"");const l=document.createElement("div");l.className="me-row-btns";const f=document.createElement("button");f.type="button",f.textContent="Locate",f.onclick=()=>this.actions.onLocate(o);const m=document.createElement("button");m.type="button",m.textContent="Go & open",m.onclick=()=>this.actions.onGoOpen(o);const _=document.createElement("button");_.type="button",_.textContent="Reset",_.title="Clear indexed items (fixes duplicate/stale compacted data). Re-open chest to re-index.",_.onclick=()=>{var p,h;confirm(`Reset indexed items for ${o.label||o.kind} @ ${o.x},${o.y},${o.z}?`)&&((h=(p=this.actions).onResetChest)==null||h.call(p,o))};const g=document.createElement("button");g.type="button",g.textContent="Remove",g.title="Delete from storage network so the bot stops using it",g.onclick=()=>{var p,h;confirm(`Remove ${o.label||o.kind} @ ${o.x},${o.y},${o.z} from the storage network?
Bot will stop targeting it.`)&&((h=(p=this.actions).onDeleteChest)==null||h.call(p,o))},l.append(f,m,_,g),c.append(u,d,l),e.appendChild(c)}}const i=this.containersEl.querySelector("summary");i&&(i.textContent=`Containers (${this.containers.length})`)}onTipOver(e,t){const i=e.target.closest(".me-cell, .me-slot");if(!(!i||!this.sectionsEl.contains(i)&&!this.invWrapEl.contains(i)&&!this.gridEl.contains(i)))if(t==="me"){const r=i.dataset.item;if(!r)return;const s=this.entries.get(r);if(!s)return;this.showTip(this.meTipHtml(s),e.clientX,e.clientY)}else{const r=Number(i.dataset.slot),s=this.inventory.slots[r];if(!s){this.showTip(`<div class="me-tip-name">Empty slot ${r}</div>`,e.clientX,e.clientY);return}this.showTip(this.invTipHtml(s),e.clientX,e.clientY)}}onTipOut(e){const t=e.relatedTarget,i=e.target.closest(".me-cell, .me-slot");i&&t&&i.contains(t)||this.hideTip()}meTipHtml(e){const t=e.meta.displayName||An(e.itemId),i=Hh[e.meta.rarity||"common"]||"#fff",r=e.meta.hasCustomName||e.meta.compacted?"font-style:italic;":"",s=e.meta.enchanted?" text-shadow:0 0 4px #a5f;":"";let a=`<div class="me-tip-name" style="color:${i};${r}${s}">${br(t)}</div>`;if(a+=`<div class="me-tip-id">${br(e.itemId)}</div>`,e.meta.compacted||e.meta.stackKind){const o=e.meta.stackKind||"Compacted Stack";a+=`<div class="me-tip-line me-tip-ench">${br(o)}</div>`}else e.meta.hasCustomName&&(a+='<div class="me-tip-line muted">Custom name</div>');if(a+=`<div class="me-tip-line">count: ${e.count.toLocaleString()}</div>`,a+=`<div class="me-tip-line">locations: ${e.where.length}</div>`,a+=this.metaExtraHtml(e.meta),e.where.length){a+='<div class="me-tip-sep"></div>';for(const o of e.where.slice(0,8))a+=`<div class="me-tip-line muted">${br(o.label)}: ${o.count}</div>`;e.where.length>8&&(a+=`<div class="me-tip-line muted">…+${e.where.length-8} more</div>`)}return a}invTipHtml(e){const t=e.displayName||An(e.itemId),i=Hh[e.rarity||"common"]||"#fff",r=e.hasCustomName?"font-style:italic;":"",s=e.enchanted?" text-shadow:0 0 4px #a5f;":"";let a=`<div class="me-tip-name" style="color:${i};${r}${s}">${br(t)}</div>`;return a+=`<div class="me-tip-id">${br(e.itemId)}</div>`,e.count>1&&(a+=`<div class="me-tip-line">×${e.count}</div>`),a+=this.metaExtraHtml(e),a+='<div class="me-tip-line muted">Shift-click / shift-drag to deposit · Drag onto grid to deposit</div>',a}metaExtraHtml(e){let t="";if(e.maxDamage&&e.maxDamage>0){const r=Math.max(0,e.maxDamage-(e.damage??0));t+=`<div class="me-tip-line">Durability: ${r} / ${e.maxDamage}</div>`}const i=e.enchantments??[];if(i.length)for(const r of i)t+=`<div class="me-tip-line me-tip-ench">${br(r)}</div>`;else e.enchanted&&(t+='<div class="me-tip-line me-tip-ench">Enchanted</div>');if(e.levelsToRepair&&e.levelsToRepair>0){const r=e.emeraldsToRepair??0;t+=`<div class="me-tip-line">${e.levelsToRepair} level${e.levelsToRepair===1?"":"s"} to repair (${r.toLocaleString()} emerald${r===1?"":"s"})</div>`}return t}showTip(e,t,i){this.tipEl.innerHTML=e,this.tipEl.hidden=!1,this.placeTip(t,i)}placeTip(e,t){const r=this.tipEl.offsetWidth||180,s=this.tipEl.offsetHeight||60;let a=e+12,o=t+12;a+r>window.innerWidth-4&&(a=e-r-12),o+s>window.innerHeight-4&&(o=t-s-12),this.tipEl.style.left=`${Math.max(4,a)}px`,this.tipEl.style.top=`${Math.max(4,o)}px`}hideTip(){this.tipEl.hidden=!0}onDragStart(e){const t=e.target.closest(".me-cell");if(!t||!t.dataset.item||!e.dataTransfer)return;const i=this.entries.get(t.dataset.item);if(!i)return;const r=Math.min(64,i.count);this.dragItem={itemId:i.stackKey,count:r},e.dataTransfer.setData("text/plain",i.stackKey),e.dataTransfer.effectAllowed="copy",this.setDragGhost(i.itemId,r,e),this.renderInventory()}setDragGhost(e,t,i){this.clearDragGhost();const r=document.createElement("div");r.className="me-drag-ghost",r.appendChild(qi(e));const s=document.createElement("div");s.className="me-count",s.textContent=`×${t}`,r.appendChild(s),document.body.appendChild(r),this.dragGhost=r,i.dataTransfer&&i.dataTransfer.setDragImage(r,24,24)}clearDragGhost(){this.dragGhost&&(this.dragGhost.remove(),this.dragGhost=null)}onGridClick(e,t=!1){var o;const i=e.target.closest(".me-cell");if(!i||!i.dataset.item)return;const r=i.dataset.item,s=this.entries.get(r);if(!s)return;const a=Math.min(64,s.count);if(e.shiftKey){this.startFetch(s.stackKey,a,null,"shift");return}if(((o=this.cursor)==null?void 0:o.itemId)===s.stackKey){this.clearCursor();return}this.cursor={itemId:s.stackKey,count:t?Math.max(1,Math.ceil(a/2)):a},this.renderCursor(),this.renderGrid(),this.renderInventory()}depositFromInventorySlot(e){var r,s;if((r=this.shiftDepositPaint)!=null&&r.has(e))return;const t=this.inventory.slots[e];if(!t)return;(s=this.shiftDepositPaint)==null||s.add(e);const i=t.stackKey||t.itemId;this.actions.onDeposit(i,t.count,e),this.toast(`Depositing ${An(t.itemId)} ×${t.count}…`,"info")}onInventorySlotClick(e){if(!this.cursor)return;const t=this.inventory.slots[e]??null;if(t&&t.itemId!==this.cursor.itemId&&t.stackKey!==this.cursor.itemId){this.toast("Slot holds a different item","err");return}this.startFetch(this.cursor.itemId,this.cursor.count,e,"click")}fetchToFirstFree(){this.cursor&&this.startFetch(this.cursor.itemId,this.cursor.count,null,"shift")}startFetch(e,t,i,r){this.pendingFetch={itemId:e,count:t,slot:i},this.cursor=null,this.actions.onFetch(e,t,i,r),this.toast(`Fetching ${An(e)} ×${t}${i!==null?` → slot ${i}`:""}`,"info"),this.renderCursor(),this.renderGrid(),this.renderInventory()}clearCursor(){this.cursor=null,this.renderCursor(),this.renderGrid(),this.renderInventory()}toast(e,t){this.toastEl.textContent=e,this.toastEl.className=`me-toast ${t}`,this.toastEl.hidden=!1,this.toastTimer&&clearTimeout(this.toastTimer),this.toastTimer=setTimeout(()=>{this.toastEl.hidden=!0},t==="err"?6e3:3500)}}function br(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function Iu(n){const e=n.split("#")[0].trim().toLowerCase();return e.includes(":")?e:`minecraft:${e}`}function cS(n){return n.stackKind&&n.stackKind.trim().toLowerCase()==="crate"?"crate":n.compacted?"compacted":"plain"}function bp(n){const e=new Map;for(const t of n){if(!t||t.count<=0||t.enchanted||t.hasCustomName)continue;const i=Iu(t.itemId);let r=e.get(i);r||e.set(i,r={plain:0,compacted:0,crate:0}),r[cS(t)]+=t.count}return e}function Ep(n,e){return e.pricePerItem-n.pricePerItem||e.time-n.time||n.itemsPerTrade-e.itemsPerTrade}function Fo(n,e){const t=e.filter(a=>a.stock>0).sort(Ep),i=[];let r=n,s=0;for(const a of t){if(r<=0)break;const o=Math.min(a.stock,Math.floor(r/a.itemsPerTrade));if(o<=0)continue;const c=o*a.itemsPerTrade;i.push({offer:a,trades:o,items:c,paid:o*a.paidPerTrade}),r-=c,s+=o*a.paidPerTrade}return{stops:i,sold:n-r,paid:s}}function Gh(n,e){const t=n.filter(r=>r.stock>0).sort(Ep),i=new Array(e+1);for(let r=0;r<=e;r++){let s=r,a=0;for(const o of t){if(s<o.itemsPerTrade)continue;const c=Math.min(o.stock,Math.floor(s/o.itemsPerTrade));s-=c*o.itemsPerTrade,a+=c*o.paidPerTrade}i[r]=a}return i}function Dl(n){return n.reduce((e,t)=>t.stock>0?Math.max(e,t.pricePerItem):e,0)}function lS(n,e,t,i={}){const r=i.now??Date.now(),s=i.crateCost!=null,a=i.crateCost??0,o=new Map;for(const u of e){if(u.currency!==t||i.maxAgeMs!==void 0&&r-u.time>i.maxAgeMs)continue;const d=Iu(u.itemId);if(!n.has(d))continue;let l=o.get(d);l||o.set(d,l={plain:[],compacted:[],crate:[]}),l[u.variant??"plain"].push(u)}const c=[];for(const[u,d]of o){const l=n.get(u),f=Math.floor(l.plain/64),m=d.compacted.length>0&&f>0,_=d.plain.length>0&&l.compacted>0,g=l.plain+(_?l.compacted*64:0),p=l.compacted+(m?f:0),h=Gh(d.plain,g),x=Gh(d.compacted,p),v=Fo(l.crate,d.crate).paid,y=h[l.plain]+x[l.compacted]+v;let T=y,w={kind:"none"};if(m)for(let I=1;I<=f;I++){const F=h[l.plain-64*I]+x[l.compacted+I]+v-I*a;F>T+1e-9&&(T=F,w={kind:"compact",stacks:I,crateCost:I*a,crateCostKnown:s})}if(_)for(let I=1;I<=l.compacted;I++){const F=h[l.plain+64*I]+x[l.compacted-I]+v;F>T+1e-9&&(T=F,w={kind:"decompact",stacks:I})}const A=l.plain-(w.kind==="compact"?64*w.stacks:0)+(w.kind==="decompact"?64*w.stacks:0),R=l.compacted+(w.kind==="compact"?w.stacks:0)-(w.kind==="decompact"?w.stacks:0),b=[Fo(A,d.plain),Fo(R,d.compacted),Fo(l.crate,d.crate)],E=[...d.plain,...d.compacted,...d.crate];c.push({itemId:u,have:l,bestPrice:{plain:Dl(d.plain),compacted:Dl(d.compacted),crate:Dl(d.crate)},asIs:y,revenue:T,conversion:w,sold:{plain:b[0].sold,compacted:b[1].sold,crate:b[2].sold},stops:b.flatMap(I=>I.stops),emptyShops:E.filter(I=>I.stock<=0).length})}return c.sort((u,d)=>d.revenue-u.revenue||d.asIs-u.asIs)}function Ci(n){if(n<=0)return"—";if(n>=1)return Number.isInteger(n)?String(n):n.toFixed(2);const e=1/n;return Number.isInteger(Math.round(e*100)/100)?`1 per ${Math.round(e)}`:`1 per ${e.toFixed(1)}`}function Si(n){return Number.isInteger(n)?String(n):n.toFixed(n<10?2:1)}function Pc(n){const e=n/36e5;return e<1?`${Math.max(1,Math.round(n/6e4))}m`:e<48?`${Math.round(e)}h`:`${Math.round(e/24)}d`}const Mp=.03;function dS(n,e=Mp){return n.err>e+1e-9}function Vh(n){if(!n.length)return null;const e=n.map(r=>r.pricePerItem).sort((r,s)=>r-s),t=e.length>>1,i=e.length%2?e[t]:(e[t-1]+e[t])/2;return{n:e.length,inStock:n.filter(r=>r.stock>0).length,median:i,mean:e.reduce((r,s)=>r+s,0)/e.length,min:e[0],max:e[e.length-1]}}function uS(n,e,t,i,r={}){const s=r.now??Date.now(),a=l=>l.currency===i&&(r.maxAgeMs===void 0||s-l.time<=r.maxAgeMs)&&(!r.inStockOnly||l.stock>0),o=new Map,c=(l,f)=>{const m=`${l}|${f}`;let _=o.get(m);return _||o.set(m,_={itemId:l,variant:f,have:0,sell:null,buy:null,sellOffers:[],buyOffers:[]}),_};for(const[l,f]of bp(n))for(const m of["plain","compacted","crate"])f[m]>0&&(c(l,m).have=f[m]);const u=(l,f)=>{if(!a(l))return;const m=Iu(l.itemId),_=l.variant??"plain";!r.allMarket&&!o.has(`${m}|${_}`)||c(m,_)[f].push(l)};for(const l of t)u(l,"sellOffers");for(const l of e)u(l,"buyOffers");for(const l of o.values())l.sell=Vh(l.sellOffers),l.buy=Vh(l.buyOffers);const d=l=>{var f,m;return(((f=l.sell)==null?void 0:f.n)??0)+(((m=l.buy)==null?void 0:m.n)??0)};return[...o.values()].sort((l,f)=>+(d(f)>0)-+(d(l)>0)||d(f)-d(l)||f.have-l.have)}function Wh(n,e,t,i){if(!n)return null;const r=n[e],s=t/100,a=i==="sell"?r*(1-s):r*(1+s);return a>0?a:null}function fS(n,e=64,t=Mp){if(!(n>0))return null;let i=null,r=1/0;for(let s=1;s<=e;s++){const a=s/n;for(const o of[Math.floor(a),Math.ceil(a)]){const c=Math.min(e,Math.max(1,o)),u=s/c,d=Math.abs(u-n)/n;if(d<=t+1e-9)return{items:c,paid:s,price:u,err:d};d<r-1e-9&&(i={items:c,paid:s,price:u,err:d},r=d)}}return i}const hS=["+x","-x","+y","-y","+z","-z"];class mS{constructor(){q(this,"group",new Ut);q(this,"handles",new Map);q(this,"selection",null);q(this,"dragging",null);q(this,"dragPlane",new Ei);q(this,"dragStartHit",new P);q(this,"dragStartSel",null);q(this,"raycaster",new yu);q(this,"pointer",new Xe);q(this,"enabled",!1);q(this,"onChange",null);q(this,"onDragState",null);const e=new Je(.35,.35,.35);for(const t of hS){const i=new yt({color:pS(t),depthTest:!1,transparent:!0,opacity:.9}),r=new ne(e,i);r.userData.face=t,r.renderOrder=10,r.visible=!1,this.handles.set(t,r),this.group.add(r)}}setCallbacks(e,t){this.onChange=e,this.onDragState=t}setSelection(e){this.selection=e,this.layout()}setEnabled(e){this.enabled=e,e||(this.dragging=null),this.layout()}layout(){if(!this.selection||!this.enabled){for(const s of this.handles.values())s.visible=!1;return}const e=this.selection,t=(e.minX+e.maxX+1)/2,i=(e.minY+e.maxY+1)/2,r=(e.minZ+e.maxZ+1)/2;hs(this.handles.get("+x"),e.maxX+1,i,r),hs(this.handles.get("-x"),e.minX,i,r),hs(this.handles.get("+y"),t,e.maxY+1,r),hs(this.handles.get("-y"),t,e.minY,r),hs(this.handles.get("+z"),t,i,e.maxZ+1),hs(this.handles.get("-z"),t,i,e.minZ);for(const s of this.handles.values())s.visible=!0}onPointerDown(e,t,i,r){var d;if(!this.enabled||!this.selection)return!1;this.setPointer(e,t,r),this.raycaster.setFromCamera(this.pointer,i);const s=[...this.handles.values()].filter(l=>l.visible),a=this.raycaster.intersectObjects(s,!1);if(a.length===0)return!1;const o=a[0].object.userData.face;this.dragging=o,this.dragStartSel={...this.selection};const c=a[0].object.position.clone(),u=new P;return i.getWorldDirection(u),u.negate(),this.dragPlane.setFromNormalAndCoplanarPoint(u,c),this.raycaster.ray.intersectPlane(this.dragPlane,this.dragStartHit),(d=this.onDragState)==null||d.call(this,!0),!0}onPointerMove(e,t,i,r){var u;if(!this.dragging||!this.dragStartSel)return!1;this.setPointer(e,t,r),this.raycaster.setFromCamera(this.pointer,i);const s=new P;if(!this.raycaster.ray.intersectPlane(this.dragPlane,s))return!0;const a=s.clone().sub(this.dragStartHit),o={...this.dragStartSel},c=this.dragging;return c==="+x"&&(o.maxX=Math.max(o.minX,Math.round(this.dragStartSel.maxX+a.x))),c==="-x"&&(o.minX=Math.min(o.maxX,Math.round(this.dragStartSel.minX+a.x))),c==="+y"&&(o.maxY=Math.max(o.minY,Math.round(this.dragStartSel.maxY+a.y))),c==="-y"&&(o.minY=Math.min(o.maxY,Math.round(this.dragStartSel.minY+a.y))),c==="+z"&&(o.maxZ=Math.max(o.minZ,Math.round(this.dragStartSel.maxZ+a.z))),c==="-z"&&(o.minZ=Math.min(o.maxZ,Math.round(this.dragStartSel.minZ+a.z))),this.selection=o,this.layout(),(u=this.onChange)==null||u.call(this,o),!0}onPointerUp(){var e;return this.dragging?(this.dragging=null,this.dragStartSel=null,(e=this.onDragState)==null||e.call(this,!1),!0):!1}get isDragging(){return this.dragging!==null}setPointer(e,t,i){const r=i.getBoundingClientRect();this.pointer.x=(e-r.left)/r.width*2-1,this.pointer.y=-((t-r.top)/r.height)*2+1}}function hs(n,e,t,i){n.position.set(e,t,i)}function pS(n){return n.endsWith("x")?16733525:n.endsWith("y")?5635925:5605631}const $h=3107839,Xh=8038655;class _S{constructor(){q(this,"root",new Ut);q(this,"lineMat",new ki({color:$h,transparent:!0,opacity:.95,depthWrite:!1}));q(this,"lineMatSelected",new ki({color:Xh,transparent:!0,opacity:1,depthWrite:!1,linewidth:2}));q(this,"padMat",new yt({color:$h,transparent:!0,opacity:.9,depthWrite:!1}));q(this,"padMatSelected",new yt({color:Xh,transparent:!0,opacity:1,depthWrite:!1}));q(this,"padGeo",new Ot(.35,.35,.06,12));q(this,"signature","");q(this,"selected",null)}setSelected(e){const t=this.selected==null&&e==null||this.selected!=null&&e!=null&&this.selected.x===e.x&&this.selected.z===e.z;this.selected=e?{...e}:null,t||(this.signature="")}getSelected(){return this.selected?{...this.selected}:null}pick(e){var i;const t=e.intersectObjects(this.root.children,!1);for(const r of t){const s=(i=r.object.userData)==null?void 0:i.elevatorColumn;if(s)return{x:s.x,z:s.z}}return null}sync(e,t,i,r,s){const a=new Map;for(const l of e.chunks.values()){if(s){const g=Math.abs(l.cx-s.centerCx),p=Math.abs(l.cz-s.centerCz);if(Math.max(g,p)>s.chunkRadius)continue}const f=l.cx*Et,m=l.cy*Et,_=l.cz*Et;for(let g=0;g<Et;g++){const p=m+g;for(let h=0;h<Et;h++)for(let x=0;x<Et;x++){const v=Cu(l.raw,h,g,x);if(v.kind!==Cc)continue;const y=f+h,T=_+x,w=`${y},${T}`;let A=a.get(w);A||(A={x:y,z:T,ys:[],floors:[]},a.set(w,A)),A.ys.push(p),v.state===ui&&A.floors.push(p)}}}const o=[];for(const l of a.values()){l.ys.sort((_,g)=>_-g),l.floors.sort((_,g)=>_-g);const f=l.ys[0],m=l.ys[l.ys.length-1];o.push(`${l.x},${l.z}:${f}-${m}:${l.floors.join(".")}`)}o.sort();const c=s?`${s.centerCx},${s.centerCz},${s.chunkRadius}`:"all",u=this.selected?`${this.selected.x},${this.selected.z}`:"-",d=`${t?1:0}:${i}:${r}:${c}|${u}|${o.join(";")}`;if(d!==this.signature){this.signature=d,this.clearMeshes();for(const l of a.values()){const f=l.ys[0],m=l.ys[l.ys.length-1];if(m-f<1||t&&(m<i||f>r))continue;const _=this.selected!=null&&this.selected.x===l.x&&this.selected.z===l.z,g=_?this.lineMatSelected:this.lineMat,p=_?this.padMatSelected:this.padMat,h={elevatorColumn:{x:l.x,z:l.z}},x=f+.5,v=m+.5,y=new Wt().setFromPoints([new P(l.x+.5,x,l.z+.5),new P(l.x+.5,v,l.z+.5)]),T=new ti(y,g);T.userData=h;const w=new ne(new Ot(.2,.2,Math.max(.5,v-x),8),new yt({visible:!1}));w.position.set(l.x+.5,(x+v)/2,l.z+.5),w.userData=h,this.root.add(T),this.root.add(w);const A=l.floors.length>0?l.floors:[f,m];for(const R of A){if(t&&(R<i-1||R>r+1))continue;const b=new ne(this.padGeo,p);b.position.set(l.x+.5,R+1.02,l.z+.5),b.userData=h,this.root.add(b)}}}}clearMeshes(){for(;this.root.children.length;){const t=this.root.children.pop();t.geometry&&t.geometry!==this.padGeo&&t.geometry.dispose()}}}function Pu(n){const e=/^pending-(-?\d+)-(-?\d+)-(-?\d+)$/.exec(n);return e?{x:Number(e[1]),y:Number(e[2]),z:Number(e[3])}:null}function gS(n,e){const t=n.stackKey||n.itemId;return t===e||n.itemId===e||t.startsWith(e+"#")}function xS(n,e,t){let i=t;for(const r of n){if(i<=0)break;for(const s of[...r.items]){if(i<=0)break;if(!gS(s,e))continue;const a=Math.min(s.count,i);s.count-=a,i-=a,s.count<=0&&(r.items=r.items.filter(o=>o!==s))}}return i}const Yh=5;function vS(n){return n.maxY-n.minY+1<=Yh?{box:{...n},trimmed:!1}:{box:{...n,maxY:n.minY+Yh-1},trimmed:!0}}function yS(n){const e=n.maxY>n.minY;return{box:{...n,maxY:n.minY},trimmed:e}}function Sp(n){const e=n.maxX-n.minX+1,t=n.maxZ-n.minZ+1,i=n.maxY-n.minY+1;return{width:e,length:t,height:i,cells:e*t*i}}function Du(n){const e=Sp(n);return`${e.width}×${e.length}×${e.height}`}function Lu(n,e){return{minX:Math.min(n.x,e.x),maxX:Math.max(n.x,e.x),minY:Math.min(n.y,e.y),maxY:Math.max(n.y,e.y),minZ:Math.min(n.z,e.z),maxZ:Math.max(n.z,e.z)}}function Dc(n){const e=new Set,t=[];for(const i of n)for(let r=i.minX;r<=i.maxX;r++)for(let s=i.minY;s<=i.maxY;s++)for(let a=i.minZ;a<=i.maxZ;a++){const o=`${r},${s},${a}`;e.has(o)||(e.add(o),t.push({x:r,y:s,z:a}))}return t}function wp(n){if(n.length===0)return null;let e=1/0,t=1/0,i=1/0,r=-1/0,s=-1/0,a=-1/0;for(const o of n)o.minX<e&&(e=o.minX),o.minY<t&&(t=o.minY),o.minZ<i&&(i=o.minZ),o.maxX>r&&(r=o.maxX),o.maxY>s&&(s=o.maxY),o.maxZ>a&&(a=o.maxZ);return{minX:e,minY:t,minZ:i,maxX:r,maxY:s,maxZ:a}}function bS(n,e,t,i,r,s){const a=[];for(let o=r;o<=s;o++)n(e,o,t).kind===i&&a.push({x:e,y:o,z:t});return a}function Tp(n){return n.state===Ni&&n.kind===bn}function ES(n){return n.state===Zi&&n.kind===bn}function MS(n){return n.filter(e=>!Tp(e))}function SS(n,e){return n.filter(t=>Tp(t)?!1:ES(t)?e:!0)}function Lc(n,e){const t=(e%4+4)%4;return t===0?n.map(i=>({...i})):n.map(i=>{let{dx:r,dy:s,dz:a}=i;for(let o=0;o<t;o++){const c=a,u=-r;r=c,a=u}return{...i,dx:r,dy:s,dz:a}})}function Ap(n){if(n.length===0)return null;let e=1/0,t=1/0,i=1/0,r=-1/0,s=-1/0,a=-1/0;for(const o of n)o.dx<e&&(e=o.dx),o.dy<t&&(t=o.dy),o.dz<i&&(i=o.dz),o.dx>r&&(r=o.dx),o.dy>s&&(s=o.dy),o.dz>a&&(a=o.dz);return{minX:e,minY:t,minZ:i,maxX:r,maxY:s,maxZ:a}}const Cp="civrts.blueprints.v1",Rp=1;function wS(n){if(!n||typeof n!="object")return!1;const e=n;return typeof e.dx=="number"&&typeof e.dy=="number"&&typeof e.dz=="number"&&typeof e.state=="number"&&typeof e.kind=="number"&&typeof e.userDefined=="boolean"&&typeof e.color=="number"}function Yd(n){if(!n||typeof n!="object")return null;const e=n;return typeof e.id!="string"||typeof e.name!="string"||typeof e.createdAt!="number"||!Array.isArray(e.cells)||!e.cells.every(wS)?null:{id:e.id,name:e.name,createdAt:e.createdAt,cells:e.cells.map(t=>({...t}))}}function to(n=localStorage){const e=n.getItem(Cp);if(!e)return[];try{const t=JSON.parse(e);return Array.isArray(t)?t.map(Yd).filter(i=>i!=null):[]}catch{return[]}}function Ip(n,e=localStorage){e.setItem(Cp,JSON.stringify(n))}function Pp(n,e,t=localStorage,i,r){const s={id:i??crypto.randomUUID(),name:n.trim()||"Blueprint",createdAt:r??Date.now(),cells:e.map(o=>({...o}))},a=to(t);return a.unshift(s),Ip(a,t),s}function TS(n,e=localStorage){const t=to(e),i=t.filter(r=>r.id!==n);return i.length===t.length?!1:(Ip(i,e),!0)}function qh(n,e=localStorage){return to(e).find(t=>t.id===n)??null}function AS(n){return{version:Rp,blueprint:{...n,cells:n.cells.map(e=>({...e}))}}}function CS(n){if(!n||typeof n!="object")return null;const e=n;return e.version===Rp&&e.blueprint?Yd(e.blueprint):Yd(n)}function RS(n,e=localStorage,t){const i=CS(n);return!i||i.cells.length===0?null:Pp(i.name,i.cells,e,t,i.createdAt)}const fi=document.getElementById("c"),xa=document.getElementById("actionLogBody"),Dp=document.getElementById("hud"),na=document.getElementById("viewMode"),IS=document.getElementById("sliceControls"),Ys=document.getElementById("sliceH"),PS=document.getElementById("tool"),lr=document.getElementById("mode"),DS=document.getElementById("drawTools"),LS=document.getElementById("drawOpts"),kS=document.getElementById("selectOpts"),qd=document.getElementById("hotbarSlot"),Ga=document.getElementById("selInfo"),ri=document.getElementById("ctxMenu"),NS=document.getElementById("ctxTitle"),Lp=document.getElementById("toolH"),kp=document.getElementById("toolT"),kr=document.getElementById("chunkR"),dc=document.getElementById("chunkRVal"),Oo=document.getElementById("modeBadge"),Ll=document.getElementById("gameChip"),Kd=document.getElementById("bridgeChip"),ms=document.getElementById("scanChip"),Ps=document.getElementById("areasPanel"),Kh=document.getElementById("areaTree"),Gr=document.getElementById("areaEditor"),Va=document.getElementById("chestPanel"),US=document.getElementById("chestPanelTitle"),oi=document.getElementById("chestCategory"),Da=document.getElementById("chestLabel"),La=document.getElementById("chestGroup"),Zh=document.getElementById("chestGroupList"),Ds=document.getElementById("chestRules"),Ls=document.getElementById("chestPriority"),ku=document.getElementById("chestIgnore"),Nu=document.getElementById("chestNoSort");let qs={ignoreItems:!1,noSort:!1};ku.addEventListener("change",()=>qs.ignoreItems=!0);Nu.addEventListener("change",()=>qs.noSort=!0);let uc=!1,fc=!1;Ds.addEventListener("input",()=>uc=!0);Ls.addEventListener("input",()=>fc=!0);Ds.addEventListener("keydown",n=>n.stopPropagation());const Ss=document.getElementById("chestSelectGroup"),jh=document.getElementById("chestPos"),Qh=document.getElementById("chestMeta"),Ta=document.getElementById("mePanel"),FS=document.getElementById("taskQueue"),Jh=document.getElementById("taskQueueList"),kl=document.getElementById("taskLogList"),Bo=[],OS=80,ka=document.getElementById("cmdBar"),hc=document.getElementById("cmdInput"),BS=document.getElementById("worldToolbar"),zS=document.getElementById("worldControls"),HS=document.getElementById("worldHint"),GS=document.getElementById("ctxWalkArea"),Np=document.getElementById("ctiToggle"),VS=document.getElementById("scanArea"),WS=document.getElementById("ctxScanArea"),$S=document.getElementById("ctxMineArea"),XS=document.getElementById("ctxBuildFloor"),YS=document.getElementById("areaOpts"),qS=document.getElementById("craftPanel"),KS=document.getElementById("tradexPanel"),ZS=document.getElementById("shopPanel"),Up=document.getElementById("profilerPanel"),jS=document.getElementById("profilerBody"),Nl=document.getElementById("savedToast"),Fp=document.getElementById("resumePopup"),QS=document.getElementById("resumeTimer"),em=document.getElementById("dwarfMode"),JS=document.getElementById("dwarfModeWrap"),Uu=document.getElementById("runDesignations"),tm=document.getElementById("colorSwatches"),nm=document.getElementById("specialKinds"),im=document.getElementById("ctxSpecialSub"),De=new mM,kc=new uM,At=new _M(kc),Ui=new _S,hi=new AM,et=new kM;let Re=null,Vr=!1;const gs=new Set;let Qn=null,Zn=null,Ge=new Set,Dt=null,Wa=!1,$a=!1,mc=!1,Fu=!1,Ou=!1,Bn="world",an={},Pe=[],Zd=null,Sr=[],Dr=null,Op=0,Bp=!1,rm=!1,ec=!1,jd=0,Na=new Ut;const zp="civrts-view-v1";let tc=!1;function ew(){try{const n=new nE({canvas:fi,antialias:!0});try{sessionStorage.removeItem("civrts-webgl-reload")}catch{}return n}catch(n){console.error("WebGL unavailable — 3D view disabled",n);const e=document.createElement("div");e.textContent="WebGL unavailable — 3D map disabled. Enable hardware acceleration in your browser (check chrome://gpu or about:support) and reload.",e.style.cssText="position:fixed;left:50%;top:8px;transform:translateX(-50%);max-width:520px;padding:8px 32px 8px 12px;background:#3a1420;color:#ffd6dc;border:1px solid #a03048;border-radius:6px;font:13px sans-serif;z-index:9999;";const t=document.createElement("button");return t.type="button",t.textContent="✕",t.style.cssText="position:absolute;right:6px;top:6px;background:none;border:0;color:inherit;cursor:pointer;font:13px sans-serif;",t.onclick=()=>e.remove(),e.appendChild(t),document.body.appendChild(e),tw(),{setPixelRatio(){},setSize(){},render(){},outputColorSpace:fn,info:{render:{calls:0,triangles:0}}}}}function tw(){const n="civrts-webgl-reload";try{if(sessionStorage.getItem(n))return}catch{return}let e=0;const t=setInterval(()=>{var s;const i=document.createElement("canvas"),r=i.getContext("webgl2")??i.getContext("webgl");if(r){clearInterval(t),(s=r.getExtension("WEBGL_lose_context"))==null||s.loseContext();try{sessionStorage.setItem(n,"1")}catch{}location.reload()}else++e>=30&&clearInterval(t)},2e3)}const Ks=ew();Ks.setPixelRatio(Math.min(devicePixelRatio,2));Ks.setSize(window.innerWidth,window.innerHeight);Ks.outputColorSpace=fn;const ct=new i0;ct.background=new Ye(725024);const Te=new Nn(70,window.innerWidth/window.innerHeight,.1,800);Te.position.set(.5,72,.5);ct.add(new f0(11651071,3359778,1.25));const Hp=new p0(16777215,.95);Hp.position.set(40,80,20);ct.add(Hp);ct.add(At.root);ct.add(Ui.root);ct.add(et.group);let wi=Gp(5);ct.add(wi);const ht=new ne(new Je(1,1,1),new yt({visible:!1}));ht.visible=!1;ct.add(ht);const _t=new iE(Te,fi);_t.setSize(.85);_t.setMode("translate");_t.addEventListener("dragging-changed",n=>{const e=!!n.value;Ft.enabled=!e,!e&&!(Mn&&Vt)&&Wu("gizmo")});_t.addEventListener("objectChange",()=>{if(Mn&&Vt&&vt){const f=Lc(vt,Di),m=Ap(f);if(!m)return;const _=m.maxX-m.minX+1,g=m.maxY-m.minY+1,p=m.maxZ-m.minZ+1;Vt={x:Math.round(ht.position.x-_/2)-m.minX,y:Math.round(ht.position.y-g/2)-m.minY,z:Math.round(ht.position.z-p/2)-m.minZ},Bc(Vt);return}if(!$e)return;const n=Math.max(.01,ht.scale.x),e=Math.max(.01,ht.scale.y),t=Math.max(.01,ht.scale.z),i=n/2,r=e/2,s=t/2,a=Math.round(ht.position.x-i),o=Math.round(ht.position.y-r),c=Math.round(ht.position.z-s),u=Math.round(ht.position.x+i)-1,d=Math.round(ht.position.y+r)-1,l=Math.round(ht.position.z+s)-1;$e={minX:Math.min(a,u),maxX:Math.max(a,u),minY:Math.min(o,d),maxY:Math.max(o,d),minZ:Math.min(c,l),maxZ:Math.max(c,l)},Ze.length<=1?Ze=[{...$e}]:Ze[Ze.length-1]={...$e},io(!1),qt.setSelection($e)});ct.add(_t.getHelper());const qt=new mS;ct.add(qt.group);qt.setCallbacks(n=>{$e=n,Ze.length<=1?Ze=[{...n}]:Ze[Ze.length-1]={...n},io(!1),$u()},n=>{Ft.enabled=!n,n||Wu("gizmo")});ct.add(Na);function Gp(n){const e=Math.max(16,(n*2+1)*16),t=Math.max(1,e/16),i=new x0(e,t,4874376,2371656);return i.position.y=.01,i}const di=new Ut;di.visible=!1;const Vp=new yt({color:4116479,transparent:!0,opacity:.55,depthWrite:!1}),Wp=new ne(new Ot(.15,.15,48,10),Vp);Wp.position.y=24;di.add(Wp);const Nc=new ne(new xu(.55,.95,32),new yt({color:16772693,side:Un,transparent:!0,opacity:.9,depthWrite:!1}));Nc.rotation.x=-Math.PI/2;Nc.position.y=.05;di.add(Nc);const $p=new ne(new Je(.6,1.8,.6),new yt({color:5951743}));$p.position.y=.9;di.add($p);const Bu=new ne(new Ec(.25,.7,8),new yt({color:16772693}));Bu.rotation.x=Math.PI/2;Bu.position.set(0,1.1,.7);di.add(Bu);ct.add(di);let xs=0;const Ft=new fE(fi);let rn=63,yn=3,Ct=Number(kr.value)||5,vs=0,Nr=!1,sm=0,am=performance.now(),om=0,ks=!1,Pt={x:0,y:0,z:0},ei=null;const Ri=new Map,Aa=new Ut;ct.add(Aa);let zu=!0;function pc(){zu=!0}const nw=new Je(1.02,1.02,1.02),cm={dig:new yt({color:16737860,transparent:!0,opacity:.35,depthWrite:!1,wireframe:!0}),floor:new yt({color:4500223,transparent:!0,opacity:.25,depthWrite:!1,wireframe:!1})},Ua=new ne(new Je(1.05,1.05,1.05),new yt({color:16772693,wireframe:!0}));Ua.visible=!1;ct.add(Ua);function iw(){for(zu=!1;Aa.children.length;)Aa.remove(Aa.children[0]);for(const n of Ri.values()){if(n.status==="done")continue;const e=new ne(nw,n.type==="floor"?cm.floor:cm.dig);e.position.set(n.x+.5,n.y+.5,n.z+.5),Aa.add(e)}}function rw(){Ua.visible=ks&&mn(),Ua.visible&&Ua.position.set(Pt.x+.5,Pt.y+.5,Pt.z+.5)}let lm=0,Ns=null,Nt={x:.5,y:64,z:.5,yaw:0},Zt={x:.5,y:64,z:.5,yaw:0},ws={x:.5,y:64,z:.5,yaw:0},Ts={x:.5,y:64,z:.5,yaw:0},Qd=0,Xp=50,zo=0,jt=!1,no=!1,Ur=8,Ul=0,ci=null;function sw(n,e,t){let i=e-n;for(;i>180;)i-=360;for(;i<-180;)i+=360;return n+i*t}function Fl(n,e,t){return n+(e-n)*t}function mn(){return na.value==="slice"}function nr(){return rn}function Zs(){return rn+yn-1}const aw=80;let dm="";function U(n){var a;const e=n.trim();if(!e||e===dm)return;dm=e;const t=new Date,i=t.toLocaleTimeString([],{hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"}),r=document.createElement("div");r.className="action-log-line";const s=document.createElement("time");for(s.dateTime=t.toISOString(),s.textContent=i,r.append(s,document.createTextNode(e)),xa.appendChild(r);xa.childElementCount>aw;)(a=xa.firstElementChild)==null||a.remove();xa.scrollTop=xa.scrollHeight}function ni(n,e=1){return n.toFixed(e)}function Hu(){const n=(Ct*2+1)*16;ct.remove(wi),wi.geometry.dispose();const e=wi.material;Array.isArray(e)?e.forEach(i=>i.dispose()):e.dispose(),wi=Gp(Ct),ct.add(wi);const t=Math.max(160,n*.85+48);ct.fog=new ja(725024,t*.5,t),Te.far=Math.max(500,t+120),Te.updateProjectionMatrix()}const Jd=new Bi,ir=new qm(Jd,16763955);ir.visible=!1;ct.add(ir);const eu=new Bi,_c=new qm(eu,6750105);_c.visible=!1;ct.add(_c);const Yp=new yt({color:4521864,transparent:!0,opacity:.22,depthWrite:!1,side:Un}),qp=new Je(1,1,1),Fa=new Ut;ct.add(Fa);const pn=new ne(qp,Yp);pn.visible=!1;ct.add(pn);const Ca=new Ut;ct.add(Ca);const ow=new yt({color:16763972,transparent:!0,opacity:.72,depthWrite:!1,depthTest:!0}),cw=new ki({color:16772744,transparent:!0,opacity:.95}),Kp=new Je(1.02,1.02,1.02),lw=new $m(Kp);let nn=null,Ti=[],nc=null,va=null;const Ra=new Ut;ct.add(Ra);const dw=new yt({color:4514047,transparent:!0,opacity:.55,depthWrite:!1}),uw=new Je(.35,.12,.35),wr=new Ut;ct.add(wr);const fw=new Je(16,16,16),Ol=[.35,.22,.12,.06,.03].map(n=>new yt({color:5929642,wireframe:!0,transparent:!0,opacity:n,depthWrite:!1}));let Fr="",tu=0,um="",Us=!0;function Zp(){if(!Us||mn()){wr.visible=!1,Fr="";return}const n=xt(Te.position.x),e=xt(Te.position.z),t=Math.max(1,Ct)+2,i=`${De.version}:${n},${e}:${t}:${Ct}`;if(i!==Fr){for(Fr=i,wr.visible=!0;wr.children.length;)wr.remove(wr.children[0]);for(const r of De.chunks.values()){const s=Math.max(Math.abs(r.cx-n),Math.abs(r.cz-e));if(s>t)continue;let a=!1;for(let d=0;d<r.raw.length;d+=2)if(r.raw[d]||r.raw[d+1]&127){a=!0;break}if(!a)continue;const o=Math.min(4,Math.max(0,s-Ct+1)),c=Ol[o]??Ol[Ol.length-1],u=new ne(fw,c);u.position.set(r.cx*16+8,r.cy*16+8,r.cz*16+8),wr.add(u)}}}function jp(n){for(;Ra.children.length;){const t=Ra.children.pop();Ra.remove(t)}const e=n.length>400?Math.ceil(n.length/400):1;for(let t=0;t<n.length;t+=e){const i=n[t],r=new ne(uw,dw);r.position.set(i.x+.5,i.y+.08,i.z+.5),Ra.add(r)}}let qn=!1,zn=null,In=null,Ze=[],$e=null,Pi=null,nu=1,ys=!1;const ji=new yu,Bl=new Xe,gc=new Ei(new P(0,1,0),0);let vt=null,Mn=!1,Di=0,Vt=null,js=null;const Oa=new Ut;ct.add(Oa);const hw=new yt({color:6737151,transparent:!0,opacity:.55,depthWrite:!1}),mw=new Je(.98,.98,.98);function pw(n=!1){if(!n&&tu<.25)return;tu=0;const e=Te.position,t=mn()?`slice Y ${nr()}..${Zs()}`:"full chunks 16³",i=jt?`player ${ni(Nt.x)} ${ni(Nt.y)} ${ni(Nt.z)} yaw ${ni(Nt.yaw,0)}°`:"player (join world with mod for pose)";let r=0,s=0,a=0;const o=xt(e.x),c=xt(e.z),u=Math.max(1,Ct)+2;for(const d of De.chunks.values()){if(Math.max(Math.abs(d.cx-o),Math.abs(d.cz-c))>u)continue;let l=0;for(let f=0;f<d.raw.length;f+=2)(d.raw[f]||d.raw[f+1]&127)&&(r++,l++),(d.raw[f+1]&127)===eo&&s++;l&&a++}um=`cam ${ni(e.x)} ${ni(e.y)} ${ni(e.z)} · ${t} · chunks r=${Ct} · ~${a} sect · ~${r} cells · ~${s} paths
${i}`,Dp.textContent=um}function Uc(){IS.style.display=mn()?"":"none"}const Lt=new oS(Ta,{onLocate:n=>{Rn("world"),Te.position.set(n.x+8,n.y+10,n.z+8),Ft.yaw.value=Math.atan2(-(n.x-Te.position.x),-(n.z-Te.position.z)),Ft.pitch.value=-.45,U(`locate ${n.label||n.kind} @ ${n.x},${n.y},${n.z}`)},onGoOpen:n=>{Rn("world"),ae.botCmd("open",{x:n.x,y:n.y,z:n.z,approach:n.approach??void 0}),U(`go & open ${n.label||n.kind}`)},onFetch:(n,e,t,i)=>{ae.fetchItem(n,e,t,i,Re),U(`fetch ${n} ×${e}${t!==null?` → slot ${t}`:""}${Re?" (area)":""}`)},onDeposit:(n,e,t)=>{ae.depositItem(n,e,t),U(`deposit ${n} ×${e}${t!==null?` from slot ${t}`:""}`)},onClearChestFilter:()=>{dr()},onResetChest:n=>{if(!n.id||n.id.startsWith("pending-")){U("chest not indexed yet");return}const e=[jn(n)];ae.send({type:"container.reset",id:n.id}),n.items=[],qa("reset",e,[jn(n)]),Lt.setData(Pe,an),gn(),Ge.has(n.id)&&Fi(),U(`reset ${n.label||n.kind} — re-open in-game to re-index`)},onDeleteChest:n=>{if(!n.id||n.id.startsWith("pending-")){U("chest not indexed yet");return}qa("delete",[jn(n)],[]),ae.send({type:"container.delete",id:n.id}),Pe=Pe.filter(e=>e.id!==n.id),Ge.has(n.id)&&(Ge.delete(n.id),Ge.size===0?dr():Fi()),Lt.setData(Pe,an),gn(),U(`removed ${n.label||n.kind} @ ${n.x},${n.y},${n.z} from network`)},onAutoRegisterChange:n=>{ae.send({type:"bot.cmd",cmd:"config.set",autoRegisterStorage:n}),U(n?"auto-register storage: on":"auto-register storage: off")},onUpdateStock:()=>{ae.send({type:"storage.update_stock"}),U("updating stock: opening every container")}});function _w(n){const e=n.trim();if(!e)return;for(Bo.push(e);Bo.length>OS;)Bo.shift();const t=document.createDocumentFragment();for(const i of Bo.slice(-40)){const r=document.createElement("div");r.className="tq-log-line",/FAIL|FAILED|abort|interrupted/i.test(i)?r.classList.add("fail"):/replan|stuck|WARN/i.test(i)&&r.classList.add("warn"),r.textContent=i,t.appendChild(r)}kl.replaceChildren(t),kl.scrollTop=kl.scrollHeight,U(e.length>90?e.slice(0,90)+"…":e)}function gw(n){if(!n.length){Jh.innerHTML='<div class="tq-empty muted">No queued actions</div>';return}const e=document.createDocumentFragment();for(const t of n){const i=document.createElement("div"),r=(t.status||"").toLowerCase();i.className="tq-item"+(r==="running"||r==="active"?" active":"")+(r==="failed"?" failed":"")+(r==="done"||r==="succeeded"?" done":"");const s=document.createElement("span");s.className="tq-kind"+(t.kind?` ${t.kind}`:""),s.textContent=t.kind||"task";const a=document.createElement("span");if(a.textContent=t.name||t.id,i.append(s,a),t.phase){const o=document.createElement("div");o.className="tq-phase "+t.phase.toLowerCase().replace(/\s+/g,""),o.textContent=t.phase,i.appendChild(o)}if(t.action||t.itemId||t.error){const o=document.createElement("div");o.className="tq-detail";const c=[];t.action&&c.push(t.action),t.itemId&&c.push(`${t.itemId}${t.count!=null?` ×${t.count}`:""}`),t.error&&c.push(t.error),o.textContent=c.join(" · "),i.appendChild(o)}e.appendChild(i)}Jh.replaceChildren(e)}const ae=new DM("civmc",{onStatus:U,onReady:()=>{ae.syncMap(),ae.listAreas(),ae.listContainers(),ae.send({type:"structures.list"}),Or()},onChunkFull:n=>{try{De.putFull(n.cx,n.cy,n.cz,n.version,n.data)}catch(e){console.error("chunk.full decode failed",n.cx,n.cy,n.cz,e),U(`chunk decode error ${n.cx},${n.cy},${n.cz}`)}},onCellsChanged:n=>{for(const e of n)De.applyDelta(e)},onPose:n=>{const e=!jt,t=performance.now();if(Nt={x:n.x,y:n.y,z:n.z,yaw:n.yaw??0},jt=!0,e){Zt={...Nt},ws={...Nt},Ts={...Nt},Qd=t,zo=t,tc=!0,xc(),Or();return}if(zo>0){const i=t-zo;Xp=Math.min(200,Math.max(40,i))}zo=t,ws={...Zt},Ts={...Nt},Qd=t},onPath:n=>{jp(n)},onMapSyncDone:n=>{De.pruneEmpty(),Fr="",jt?xc():tc||t_(),tc=!1,Or(),Go(),At.invalidateAll(De),U(`full map: ${n} sections · ${De.chunks.size} loaded`),window.setTimeout(()=>Ww(),500)},onAreas:n=>{et.setAreas(n),Wr(),gn()},onContainers:(n,e)=>{if(Pe=n,an=e,rr(),Bn==="me"&&Lt.setData(Pe,an),Jp(),Ge.size>0){const t=[...Ge].join("|");for(const i of[...Ge]){if(i.startsWith("pending-")){const r=Pu(i);if(!r){Ge.delete(i),Dt===i&&(Dt=null);continue}const s=Pe.find(a=>a.x===r.x&&a.y===r.y&&a.z===r.z);s&&(Ge.delete(i),Ge.add(s.id),Dt===i&&(Dt=s.id));continue}Pe.some(r=>r.id===i)||(Ge.delete(i),Dt===i&&(Dt=null))}Ge.size>0?((!Dt||!Ge.has(Dt))&&(Dt=[...Ge][0]),Fi([...Ge].join("|")===t)):dr()}},onNetworkTotals:n=>{an=n},onInventory:n=>{Zd=n,Lt.setInventory(n)},onFetchResult:n=>{Bn==="me"&&Lt.onFetchResult(n),n.ok&&n.moved>0&&n.itemId&&(xS(Pe,n.itemId,n.moved),Bn==="me"&&Lt.setData(Pe,an),rr()),U(n.ok?`fetched ${n.itemId} ×${n.moved}`:`fetch failed: ${n.error??"unknown"}`)},onTaskQueue:n=>gw(n),onTaskLog:n=>_w(n.text),onStorageNotice:n=>{Lt.pushNotice(n),U(n.text.length>90?n.text.slice(0,90)+"…":n.text)},onConfig:n=>{typeof n.autoRegisterStorage=="boolean"&&Lt.setAutoRegisterStorage(n.autoRegisterStorage)},onSavedAck:n=>o_(n),onTaskInterrupted:()=>Hw(),onDesignation:n=>{const e=`${n.x},${n.y},${n.z}`;n.clear||n.status==="cleared"?Ri.delete(e):Ri.set(e,{x:n.x,y:n.y,z:n.z,type:n.type??"dig",status:n.status??"pending"}),pc()},onModeUpdate:n=>{nn=n.mode?String(n.mode):null,Ti=n.pendingPoints??[],nc=n.wallHeight??null,typeof n.ctiOn=="boolean"&&(rm=n.ctiOn),typeof n.citadelCtiOn=="boolean"&&(ec=n.citadelCtiOn),Np.textContent=ec?"Citadel CTI: on":"Citadel CTI: off";const e=[];ec&&e.push("Citadel CTI"),rm&&e.push("RTScan"),n.mode&&e.push(String(n.mode).toUpperCase()),e.length?(Oo.hidden=!1,Oo.textContent=e.join(" · ")):(Oo.hidden=!0,Oo.textContent=""),n.status&&U(n.status),iu(n.previewCells??n.pendingPoints??[])},onStructureRemoved:n=>{Sr=Sr.filter(e=>e.id!==n.id),Go(),fm(n.cells??[],`Removed ${n.structureType} (${n.count} blocks)`)},onStructureDefined:n=>{const e=n.structure;e!=null&&e.id&&(Sr=Sr.filter(t=>t.id!==e.id),Sr.push({id:e.id,type:e.type,cells:e.cells??[],meta:e.meta??{}}),Go()),e!=null&&e.cells&&fm(e.cells,`Defined ${e.type} (${e.cells.length} blocks)`)},onStructuresList:n=>{Sr=(n??[]).map(e=>({id:e.id,type:e.type,cells:e.cells??[],meta:e.meta??{}})),Go()},onGameStatus:n=>{Bp=n.connected,Ll.textContent=n.connected?"game: connected":"game: disconnected (rejoin world)",Ll.classList.toggle("ok",n.connected),Ll.classList.toggle("bad",!n.connected)},onScanProgress:n=>{ms.hidden=!1,ms.textContent=`scan · ${n.phase??"…"}`,n.status&&U(n.status),bw(n)},onScanDone:n=>{ms.hidden=!1,ms.textContent=n.cancelled?"scan cancelled":`scan done · walked ${n.walked??0} · probes ${n.probes??0} · ■${n.solid??0} ○${n.air??0} ?${n.unreachable??0}`,U(ms.textContent),setTimeout(()=>{ms.hidden=!0,Qp()},4e3)},onChatMessage:()=>xw("chat")});ae.connect();function xw(n){jd=Date.now(),Kd.hidden=!1,Kd.textContent=`bridge: ${n}`}function Qp(){for(;Na.children.length;)Na.remove(Na.children[0])}const vw=new Je(1.04,1.04,1.04),yw=new yt({color:16755251,transparent:!0,opacity:.7,depthWrite:!1});function bw(n){if(Qp(),n.current){const e=new ne(vw,yw);e.position.set(n.current.x+.5,n.current.y+.5,n.current.z+.5),Na.add(e)}}function Rn(n){Bn=n;const e=n==="world";Ft.keysActive=e;const t=n==="me",i=n==="craft",r=n==="tradex",s=n==="shop";document.getElementById("tabWorld").classList.toggle("active",e),document.getElementById("tabMe").classList.toggle("active",t),document.getElementById("tabCraft").classList.toggle("active",i),document.getElementById("tabTradex").classList.toggle("active",r),document.getElementById("tabShop").classList.toggle("active",s),fi.style.display=e?"block":"none",Ta.hidden=!t,qS.hidden=!i,KS.hidden=!r,ZS.hidden=!s,FS.hidden=!t;const a=Ge.size>0&&[...Ge].every(d=>!d.startsWith("pending-"));e?Va.hidden=Ge.size===0:Va.hidden=!a,Ta.classList.toggle("with-left-dock",!e),BS.hidden=!e,zS.hidden=!e,HS.hidden=!e,Dp.hidden=!e;const o=document.querySelector("#ui .bar"),c=o?o.getBoundingClientRect().bottom+4:48;Ta.style.top=`${c}px`,Ta.style.bottom="0";const u=document.getElementById("leftDock");u&&(u.style.top=`${c}px`),t&&(ae.listContainers(),Lt.setData(Pe,an),Zd&&Lt.setInventory(Zd)),Gu()}document.getElementById("tabWorld").onclick=()=>Rn("world");document.getElementById("tabMe").onclick=()=>Rn("me");document.getElementById("tabCraft").onclick=()=>{Rn("craft"),requestAnimationFrame(()=>d_())};document.getElementById("tabTradex").onclick=()=>{Rn("tradex"),Yr()};document.getElementById("tabShop").onclick=()=>{Rn("shop"),qr()};function Gu(){try{sessionStorage.setItem(zp,JSON.stringify({cam:{x:Te.position.x,y:Te.position.y,z:Te.position.z,yaw:Ft.yaw.value,pitch:Ft.pitch.value},viewMode:na.value,sliceBase:rn,sliceHeight:yn,tab:Bn,chunkRadius:Ct}))}catch{}}function Ew(){try{const n=sessionStorage.getItem(zp);if(!n)return!1;const e=JSON.parse(n);return e.cam&&(Te.position.set(e.cam.x,e.cam.y,e.cam.z),Ft.yaw.value=e.cam.yaw??0,Ft.pitch.value=e.cam.pitch??.35,tc=!0),e.viewMode&&(na.value=e.viewMode),typeof e.sliceBase=="number"&&(rn=e.sliceBase),typeof e.sliceHeight=="number"&&(yn=e.sliceHeight,Ys.value=String(yn)),typeof e.chunkRadius=="number"&&(Ct=e.chunkRadius,kr.value=String(Ct),dc.textContent=String(Ct)),Uc(),e.tab==="me"&&Rn("me"),e.tab==="craft"&&(Rn("craft"),requestAnimationFrame(()=>d_())),e.tab==="tradex"&&(Rn("tradex"),requestAnimationFrame(()=>void Yr())),e.tab==="shop"&&(Rn("shop"),requestAnimationFrame(()=>void qr())),!!e.cam}catch{return!1}}function iu(n){for(;Ca.children.length;)Ca.remove(Ca.children[0]);const e=n.length>800?Math.ceil(n.length/800):1;for(let t=0;t<n.length;t+=e){const i=n[t],r=new Ut;r.position.set(i.x+.5,i.y+.5,i.z+.5),r.add(new ne(Kp,ow)),r.add(new bc(lw,cw)),Ca.add(r)}}function Mw(n,e){const t=[];if(nn==="floor"||nn==="flooring"){const x=Math.min(n.x,e.x),v=Math.max(n.x,e.x),y=Math.min(n.z,e.z),T=Math.max(n.z,e.z),w=n.y;for(let A=x;A<=v;A++)for(let R=y;R<=T;R++)t.push({x:A,y:w,z:R});return t}let i=n.x,r=n.z,s=e.x,a=e.z,o=Math.abs(s-i),c=Math.abs(a-r);const u=i<s?1:-1,d=r<a?1:-1;let l=o-c,f=i,m=r;const _=[];for(;_.push({x:f,z:m}),!(f===s&&m===a);){const x=2*l;x>-c&&(l-=c,f+=u),x<o&&(l+=o,m+=d)}const g=nc&&nc>0?nc:3,p=n.y,h=n.y+g-1;for(const x of _)for(let v=p;v<=h;v++)t.push({x:x.x,y:v,z:x.z});return t}const Sw=new Je(1.05,1.05,1.05),ww=new yt({color:16746564,transparent:!0,opacity:.55,depthWrite:!1});let Ho=null;function fm(n,e){Dr&&(ct.remove(Dr),Dr=null);const t=new Ut;for(const r of n.slice(0,400)){const s=new ne(Sw,ww);s.position.set(r.x+.5,r.y+.5,r.z+.5),t.add(s)}ct.add(t),Dr=t,Op=performance.now()+3e3,U(e);let i=document.getElementById("structFlash");i||(i=document.createElement("div"),i.id="structFlash",i.className="struct-flash",document.body.appendChild(i)),i.textContent=e,i.hidden=!1,Ho!==null&&window.clearTimeout(Ho),Ho=window.setTimeout(()=>{Ho=null,i.hidden=!0},3e3)}function Wr(){const n=et.getAreas();if(Re)for(const a of mp(n,Re))gs.add(a);Kh.innerHTML="";const e=OM(n,Re,a=>Vu(a,{toggle:!0}),gs,a=>{gs.has(a)?gs.delete(a):gs.add(a),Wr()});Kh.appendChild(e);const t=document.getElementById("areaParent"),i=t.value;t.innerHTML='<option value="">(none)</option>';const r=Re?FM(n,Re):new Set;Re&&r.add(Re);for(const a of n){if(r.has(a.id))continue;const o=document.createElement("option");o.value=a.id,o.textContent=a.label,t.appendChild(o)}t.value=i;const s=document.getElementById("areaTransferDest");if(s){const a=s.value;s.innerHTML='<option value="">(destination area)</option>';for(const o of n){if(o.id===Re)continue;const c=document.createElement("option");c.value=o.id,c.textContent=o.label,s.appendChild(c)}s.value=a}}function Vu(n,e){if(e!=null&&e.toggle&&n&&n===Re){Re=null,Vr=!1,Qn=null,Zn=null,et.setSelected(null),Gr.hidden=!0,Wr(),gn();return}if(Re=n,Vr=!1,et.setSelected(n),n){for(const i of mp(et.getAreas(),n))gs.add(i);const t=et.getAreas().find(i=>i.id===n);t&&Tw(t),kw(n)}else Qn=null,Zn=null,Gr.hidden=!0;Wr(),gn()}function Tw(n){var i;const e=((i=n.boxes)!=null&&i.length?n.boxes:[kh(n)]).map(r=>({...r}));Ya(e);const t=kh(n);Qn=n.id,Zn={...t},e.length===1&&Xa("translate")}function Aw(n,e){return n.minX===e.minX&&n.minY===e.minY&&n.minZ===e.minZ&&n.maxX===e.maxX&&n.maxY===e.maxY&&n.maxZ===e.maxZ}function Wu(n){if(!$e||!Re||Qn!==Re){n==="replace"&&U("select an area, then a box");return}const e=et.getAreas().find(p=>p.id===Re);if(!e)return;const t={...$e};if(n==="replace"){const p=on(e),h={...on(e),boxes:[{...t}],...t};ur(p,h),ae.upsertArea(h),Zn={...t},U(`updated volume of ${e.label}`);return}const i=Zn;if(!i||Aw(i,t))return;const r=t.maxX-t.minX-(i.maxX-i.minX),s=t.maxY-t.minY-(i.maxY-i.minY),a=t.maxZ-t.minZ-(i.maxZ-i.minZ),o=t.minX-i.minX,c=t.minY-i.minY,u=t.minZ-i.minZ,d=r===0&&s===0&&a===0,l=e.boxes??[];let f,m=e.entrances??[];d?(f=l.length>0?l.map(p=>({minX:p.minX+o,maxX:p.maxX+o,minY:p.minY+c,maxY:p.maxY+c,minZ:p.minZ+u,maxZ:p.maxZ+u})):[{...t}],m=m.map(p=>({x:p.x+o,y:p.y+c,z:p.z+u})),U(`moved ${e.label}`)):l.length>1?(f=[{...t}],U(`volume replaced for ${e.label}`)):(f=[{...t}],U(`resized ${e.label}`));const _=on(e),g={...on(e),boxes:f,entrances:m};ur(_,g),ae.upsertArea(g),Zn={...t}}function ya(n){if(n.length===0)return null;const e=n[0]??"";return n.every(t=>(t??"")===e)?e:null}function Cw(){const n=new Set;for(const e of Pe){const t=(e.groupName??"").trim();t&&n.add(t)}return[...n].sort((e,t)=>e.localeCompare(t))}function Jp(){const n=Cw();Zh.innerHTML="";for(const t of n){const i=document.createElement("option");i.value=t,Zh.appendChild(i)}const e=Ss.value;Ss.innerHTML='<option value="">(pick to select all in group)</option>';for(const t of n){const i=document.createElement("option");i.value=t;const r=Pe.filter(s=>(s.groupName??"")===t).length;i.textContent=`${t} (${r})`,Ss.appendChild(i)}n.includes(e)&&(Ss.value=e)}function Rw(){if(oi.options.length===Gd.length+1)return;oi.innerHTML="";const n=document.createElement("option");n.value="__keep__",n.textContent="(keep existing)",oi.appendChild(n);for(const e of Gd){const t=document.createElement("option");t.value=e,t.textContent=e==="dump"?"dump (unsorted intake)":Vd(e),oi.appendChild(t)}}function dr(){Ge.clear(),Dt=null,Va.hidden=!0,Wa=$a=mc=!1,Fu=Ou=!1,gn()}function e_(){const n=[];for(const e of Ge){if(e.startsWith("pending-")){const i=Pu(e);if(!i)continue;n.push({id:e,x:i.x,y:i.y,z:i.z,category:"free",label:"free",kind:"chest",pairId:null,groupName:null,items:[]});continue}const t=Pe.find(i=>i.id===e);t&&n.push(t)}return n}function zl(n,e="replace"){if(n.id.startsWith("pending-")||e==="replace")Ge=new Set([n.id]);else if(e==="toggle"){Ge.has(n.id)?Ge.delete(n.id):Ge.add(n.id);for(const t of[...Ge])t.startsWith("pending-")&&t!==n.id&&Ge.delete(t)}else{Ge.add(n.id);for(const t of[...Ge])t.startsWith("pending-")&&Ge.delete(t)}if(Ge.size===0){dr();return}Dt=Ge.has(n.id)?n.id:[...Ge][0],Fi()}function Fi(n=!1){rr();const e=e_();if(e.length===0){dr();return}Va.hidden=!1,n||(Wa=$a=mc=!1,uc=fc=!1,qs={ignoreItems:!1,noSort:!1});const t=(g,p)=>n&&(p||document.activeElement===g);Rw(),Jp();let i=1/0,r=1/0,s=1/0,a=-1/0,o=-1/0,c=-1/0;for(const g of e)i=Math.min(i,g.x),r=Math.min(r,g.y),s=Math.min(s,g.z),a=Math.max(a,g.x),o=Math.max(o,g.y),c=Math.max(c,g.z);n||Ya([{minX:i,maxX:a,minY:r,maxY:o,minZ:s,maxZ:c}]);const u=e.length>1;if(US.textContent=u?`${e.length} chests`:"Chest",u)jh.textContent=`${e.length} selected · (${i},${r},${s})→(${a},${o},${c})`;else{const g=e[0];jh.textContent=`${g.kind} @ ${g.x}, ${g.y}, ${g.z}`}const d=ya(e.map(g=>g.category));t(oi,mc)||(d!=null&&Gd.includes(d)?oi.value=d:d!=null?oi.value="misc":oi.value="__keep__");const l=ya(e.map(g=>g.label||""));t(Da,Wa)||(Fu=l==null,Da.value=l??"",Da.placeholder=l==null?"(mixed — type to set all)":"");const f=ya(e.map(g=>g.rules||""));t(Ds,uc)||(Ds.value=f??"",Ds.placeholder=f==null?"(mixed — type to set all)":"*_pickaxe efficiency>=3 unbreaking");const m=ya(e.map(g=>String(g.priority??0)));t(Ls,fc)||(Ls.value=m??"",Ls.placeholder=m==null?"(mixed)":"0");for(const[g,p]of[[ku,"ignoreItems"],[Nu,"noSort"]]){if(t(g,qs[p]))continue;const h=e.filter(x=>!!x[p]).length;g.checked=h===e.length,g.indeterminate=h>0&&h<e.length}const _=ya(e.map(g=>g.groupName||""));if(t(La,$a)||(Ou=_==null,La.value=_??"",La.placeholder=_==null?"(mixed — type to set all)":"e.g. north vault"),u){const g=new Map;for(const h of e)g.set(h.category,(g.get(h.category)??0)+1);const p=[...g.entries()].map(([h,x])=>`${h}×${x}`).join(", ");Qh.textContent=[`${e.length} chests selected`,`categories: ${p}`,"Save applies label/category/group to all selected.","Mixed fields: leave “(keep)” / blank to leave unchanged."].join(`
`)}else{const g=e[0],p=et.findAt(g.x,g.y,g.z);Qh.textContent=[`id: ${g.id.startsWith("pending-")?"(not indexed)":g.id.slice(0,8)+"…"}`,g.pairId?`pair: ${g.pairId.slice(0,8)}…`:"pair: (none)",g.groupName?`group: ${g.groupName}`:"group: (none)",p?`area: ${p.label}`:"area: (none)",`items: ${g.items.reduce((h,x)=>h+x.count,0)} across ${g.items.length} types`,g.approach?`approach: ${g.approach.x.toFixed(1)}, ${g.approach.y.toFixed(1)}, ${g.approach.z.toFixed(1)}`:"approach: (not recorded — open chest in-game)"].join(`
`)}gn()}function Iw(){if(Ze.length===0){U("select a box first (Select mode, LMB drag)");return}const n=Pe.filter(e=>Ze.some(t=>e.x>=t.minX&&e.x<=t.maxX&&e.y>=t.minY&&e.y<=t.maxY&&e.z>=t.minZ&&e.z<=t.maxZ));if(!n.length){U("no indexed chests in selection");return}Ge=new Set(n.map(e=>e.id)),Dt=n[0].id,Fi(),U(`selected ${n.length} chests in box`)}function Pw(n){const e=n.trim();if(!e)return;const t=Pe.filter(i=>(i.groupName??"")===e);if(!t.length){U(`no chests in group “${e}”`);return}Ge=new Set(t.map(i=>i.id)),Dt=t[0].id,Fi(),U(`selected ${t.length} chests in group “${e}”`)}function hm(n,e,t){const i=Pe.find(r=>r.x===n&&r.y===e&&r.z===t);if(i)return i;for(const r of Pe)if(r.y===e&&Math.abs(r.x-n)+Math.abs(r.z-t)===1&&r.pairId)return r;return null}function Dw(n,e,t,i){const r=De.get(n,e,t),s=r.kind===ta||r.kind===cr||r.kind===Tc||r.kind===Ac,a=i&&(i.shiftKey||i.ctrlKey||i.metaKey)?"toggle":"replace";if(!s){const c=hm(n,e,t);return c?(zl(c,a),!0):!1}const o=hm(n,e,t);return o?(zl(o,a),!0):(zl({id:`pending-${n}-${e}-${t}`},"replace"),U("chest not indexed yet — Save to index, or open in-game"),!0)}function gn(){if(rr(),Ge.size===1&&Dt&&!Dt.startsWith("pending-")){const n=Pe.find(t=>t.id===Dt),e=n?n.label||`${n.kind} @ ${n.x},${n.y},${n.z}`:Dt.slice(0,8);Lt.setChestFilter(Dt,e);return}Lt.setChestFilter(null),Lw()}function Lw(){if(!Re){Lt.setAreaFilter(null,null);return}const n=et.getAreas().find(e=>e.id===Re);if(!n){Lt.setAreaFilter(null,null);return}Lt.setAreaFilter(e=>Ic(n,e.x,e.y,e.z),n.label)}function Go(){var e,t,i;const n=[];for(const r of Sr){if(r.type!=="doublechest"||(((e=r.cells)==null?void 0:e.length)??0)<2)continue;const s=((t=r.meta)==null?void 0:t.master)??((i=r.meta)==null?void 0:i.left)??r.cells[0],a=r.cells.find(c=>!(c.x===s.x&&c.y===s.y&&c.z===s.z));if(!a)continue;De.get(a.x,a.y,a.z).kind===ta&&n.push({x:a.x,y:a.y,z:a.z,state:Ni,kind:bn,userDefined:!0})}if(At.setSkippedCells([]),n.length){for(const r of n)De.applyDelta(r);ae.setCells(n),At.invalidateAll(De)}}function kw(n){const e=et.getAreas().find(r=>r.id===n);if(!e){Gr.hidden=!0;return}Gr.hidden=!1,document.getElementById("areaLabel").value=e.label,document.getElementById("areaKind").value=e.kind,document.getElementById("areaGroup").value=e.groupName??"",document.getElementById("areaParent").value=e.parentId??"",document.getElementById("areaInfo").value=e.info??"",document.getElementById("areaRules").value=(e.rules??[]).join(`
`);const t=document.getElementById("areaSubareas");if(t){const r=Ru(et.getAreas()).get(e.id)??[];if(t.className=r.length?"area-sub-list":"muted",t.replaceChildren(),r.length===0)t.textContent="No subareas";else for(const s of r){const a=document.createElement("button");a.type="button",a.className="area-sub-row",a.textContent=s.kind?`${s.label} · ${s.kind}`:s.label,a.onclick=()=>Vu(s.id),t.appendChild(a)}}const i=document.getElementById("areaEntrances");if(i){const r=e.entrances??[];i.textContent=r.length===0?"No entrances — click “Add entrance” then a block on the canvas":r.map((s,a)=>`${a+1}. ${s.x}, ${s.y}, ${s.z}`).join(" · ")}}function $u(){if(!$e||Ze.length!==1){_t.detach(),_t.enabled=!1,ht.visible=!1,qt.setEnabled(!1),qt.setSelection(null);return}const n=$e.maxX-$e.minX+1,e=$e.maxY-$e.minY+1,t=$e.maxZ-$e.minZ+1;ht.position.set($e.minX+n/2,$e.minY+e/2,$e.minZ+t/2),ht.scale.set(n,e,t),ht.visible=!0,_t.enabled&&_t.mode==="translate"&&(_t.object||_t.attach(ht)),qt.setSelection($e)}function Xa(n){if(Mn){U("finish or cancel paste before moving the selection");return}if(Ze.length>1){U("gizmo needs exactly one selection box — Clear extras or select one");return}if(!$e){U("select a box first");return}$u(),n==="translate"?(qt.setEnabled(!1),_t.setMode("translate"),_t.enabled=!0,_t.attach(ht),U("gizmo: move (G)")):(_t.detach(),_t.enabled=!1,qt.setEnabled(!0),qt.setSelection($e),U("gizmo: scale faces (S) — drag a coloured handle"))}function Nw(){let n=1/0,e=1/0,t=1/0,i=-1/0,r=-1/0,s=-1/0,a=!1;for(const o of De.chunks.values())for(let c=0;c<16;c++)for(let u=0;u<16;u++)for(let d=0;d<16;d++){const l=(d+u*16+c*256)*2,f=o.raw[l],m=o.raw[l+1]&127;if(!f&&!m)continue;const _=o.cx*16+d,g=o.cy*16+c,p=o.cz*16+u;a=!0,_<n&&(n=_),g<e&&(e=g),p<t&&(t=p),_>i&&(i=_),g>r&&(r=g),p>s&&(s=p)}return a?{minX:n,minY:e,minZ:t,maxX:i,maxY:r,maxZ:s}:null}function t_(){const n=Nw();if(!n){U("map empty — walk / paint to create cells");return}na.value="full",Uc();const e=(n.minX+n.maxX)/2+.5,t=(n.minY+n.maxY)/2+.5,i=(n.minZ+n.maxZ)/2+.5,r=Math.max(n.maxX-n.minX,n.maxZ-n.minZ,16),s=Math.max(n.maxY-n.minY,8),a=Math.max(32,r*.55);Te.position.set(e+a*.65,t+Math.min(80,s*2+24),i+a*.65),Ft.yaw.value=Math.atan2(-(e-Te.position.x),-(i-Te.position.z)),Ft.pitch.value=-.55;const o=Math.max(500,r*2.5+200);ct.fog=new ja(725024,o*.4,o),Te.far=o+400,Te.updateProjectionMatrix(),At.invalidateAll(De),U(`fit map (${n.minX},${n.minY},${n.minZ})→(${n.maxX},${n.maxY},${n.maxZ}) · ${De.chunks.size} sections`)}function Or(){const n=mn()?1:2,e=Math.max(1,Ct),t=Te.position.x,i=Te.position.y,r=Te.position.z,s=xt(t),a=xt(r),o=De.knownInXZ(s,a,e),c=[],u=[];jt&&(c.push({x:Nt.x,y:Nt.y,z:Nt.z}),u.push({cx:xt(Nt.x),cz:xt(Nt.z)}),o.push(...De.knownInXZ(u[0].cx,u[0].cz,e))),ae.subscribeAround(t,i,r,e,n,o,c),jt&&De.dropOutside(s,a,e,u)}function xc(){if(!jt){U(Bp?"no player pose yet — walk a bit in-game":"no player pose — game disconnected; rejoin the Minecraft world");return}const n=Zt;Ur=8,Ft.yaw.value=0,Ft.pitch.value=-.35,Xu(n),rn=Math.floor(n.y)-1,Ys.value=String(yn),xs=1.5,di.visible=!0,At.invalidateAll(De),Gu(),U(`player @ ${ni(Nt.x)} ${ni(Nt.y)} ${ni(Nt.z)} · slice Y=${nr()}..${Zs()}`)}function Xu(n){Ur=Math.max(3,Math.min(48,Ur));const e=new Pn(Ft.pitch.value,Ft.yaw.value,0,"YXZ");Te.quaternion.setFromEuler(e);const t=new P(0,0,-1).applyQuaternion(Te.quaternion),i=new P(n.x,n.y+1,n.z);Te.position.copy(i).addScaledVector(t,-Ur),n_(n)}function n_(n){const e=Te.position.distanceTo(new P(n.x,n.y,n.z)),t=Math.max(800,e+120,Ur*24);if(Te.far<t){Te.far=t;const i=Te.far;ct.fog=new ja(725024,i*.45,i),Te.updateProjectionMatrix()}}function i_(n){no=n;const e=document.getElementById("followPlayer");e.textContent=n?"Follow: on":"Follow: off",e.classList.toggle("active",n),n&&jt&&(Xu(Zt),U("following player — MMB orbit · wheel distance · Follow off to free-fly"))}document.getElementById("recenter").onclick=()=>xc();document.getElementById("followPlayer").onclick=()=>i_(!no);document.getElementById("fitMap").onclick=()=>{i_(!1),t_()};fi.addEventListener("wheel",n=>{no&&(n.preventDefault(),n.stopImmediatePropagation(),Ur=Math.max(3,Math.min(48,Ur+(n.deltaY>0?1.5:-1.5))))},{passive:!1,capture:!0});document.getElementById("reloadMap").onclick=()=>{ae.resubscribe(),ae.syncMap(),U("reloading full map…")};document.getElementById("sliceUp").onclick=()=>{rn++,At.invalidateAll(De),U(`slice Y=${nr()}..${Zs()}`)};document.getElementById("sliceDown").onclick=()=>{rn--,At.invalidateAll(De),U(`slice Y=${nr()}..${Zs()}`)};Ys.onchange=()=>{yn=Math.max(1,Math.min(32,Number(Ys.value)||3)),At.invalidateAll(De)};na.onchange=()=>{Uc(),At.invalidateAll(De),ae.resubscribe(),Or()};const As=document.getElementById("showAir");As.checked=localStorage.getItem("civrts.showAir")==="1";kc.showAir=As.checked;As.onchange=()=>{kc.showAir=As.checked,localStorage.setItem("civrts.showAir",As.checked?"1":"0"),At.invalidateAll(De),p_(),U(As.checked?"showing 100% air (CTI / walked)":"air hidden")};const ru=document.getElementById("showChunkOutlines");Us=localStorage.getItem("civrts.showChunkOutlines")!=="0";ru.checked=Us;ru.onchange=()=>{Us=ru.checked,localStorage.setItem("civrts.showChunkOutlines",Us?"1":"0"),Fr="",Zp(),U(Us?"chunk outlines on":"chunk outlines off")};const Ia=document.getElementById("showAreaOutlines"),r_=localStorage.getItem("civrts.showAreaOutlines")!=="0";Ia.checked=r_;et.setShowOutlines(r_);Ia.onchange=()=>{localStorage.setItem("civrts.showAreaOutlines",Ia.checked?"1":"0"),et.setShowOutlines(Ia.checked),U(Ia.checked?"area outlines on":"area outlines off")};dc.onclick=()=>{const n=prompt("Chunk radius (min 1, no max)",String(Ct));if(n==null)return;const e=Math.max(1,Math.floor(Number(n)||1));Ct=e,kr.max=String(Math.max(64,e)),kr.value=String(Math.min(e,Number(kr.max))),dc.textContent=String(Ct),Hu(),Fr="",ae.resubscribe(),Or(),U(`chunk radius ${Ct}`)};kr.oninput=()=>{Ct=Math.max(1,Number(kr.value)||5),dc.textContent=String(Ct),Hu(),Fr="",ae.resubscribe(),Or(),U(`chunk radius ${Ct} · grid ${(Ct*2+1)*16} blocks`)};Uc();Hu();function s_(n,e){var t;return((t=Qi(n,e))==null?void 0:t.point)??null}function a_(n,e){const t=fi.getBoundingClientRect();Bl.x=(n-t.left)/t.width*2-1,Bl.y=-((e-t.top)/t.height)*2+1,ji.setFromCamera(Bl,Te)}function Yu(n,e,t){a_(n,e),gc.constant=-t;const i=new P;return ji.ray.intersectPlane(gc,i)?i:null}function Qi(n,e){a_(n,e);const t=ji.intersectObjects(At.root.children,!0);if(t.length>0&&t[0]){const s=t[0],a=s.point.clone();let o=1;if(s.face){const c=s.face.normal.clone();s.object instanceof ne&&c.transformDirection(s.object.matrixWorld),o=Fw(c),a.addScaledVector(c,-.01)}return nu=o,{point:a,face:o,fromMesh:!0}}const i=mn()?nr()+.5:Math.floor(Te.position.y-1)+.5;gc.constant=-i;const r=new P;return ji.ray.intersectPlane(gc,r)?(nu=1,{point:r,face:1,fromMesh:!1}):null}function Uw(n,e){return ci!=null?Yu(n,e,ci):s_(n,e)}function Fw(n){const e=Math.abs(n.x),t=Math.abs(n.y),i=Math.abs(n.z);return t>=e&&t>=i?n.y>=0?1:0:e>=i?n.x>=0?5:4:n.z>=0?3:2}function Gt(n){return{x:Math.floor(n.x),y:Math.floor(n.y),z:Math.floor(n.z)}}function o_(n){Nl.textContent=n||"Saved",Nl.hidden=!1,window.setTimeout(()=>{Nl.hidden=!0},1500)}function Ow(){const n=document.getElementById("blockPropsDd");n&&(n.open=!0)}function Bw(n){vs=n&15;const e=zc();if(e.length===0){U(`paint color ${vs} (select cells to apply)`);return}const t=[],i=[];for(const r of e){const s=De.get(r.x,r.y,r.z);i.push({...r,state:s.state,kind:s.kind,userDefined:s.userDefined,color:s.color});const a=s.state===Ni?ui:s.state,o=s.kind===bn?Xs:s.kind;De.set(r.x,r.y,r.z,a,o,!0,vs),t.push({...r,state:a,kind:o,userDefined:!0,color:vs})}hi.push({kind:"cells",before:i,after:t}),ia(t),U(`color ${vs} · ${t.length} cells`)}function vc(n){const e=zc(),t=e.length?e:Ji?[{x:Ji.x,y:Ji.y,z:Ji.z}]:[];if(!t.length){U("select cells or right-click a block first");return}Ju(t,fM(n),n,!1,`special ${u_[n]??n}`),(n===ta||n===cr)&&ae.send({type:"container.ensure",positions:t.map(i=>({x:i.x,y:i.y,z:i.z,kind:n===cr?"barrel":"chest"}))}),Oi()}function c_(n){const e=et.getAreas().find(s=>s.id===n);if(!e){U("no area selected");return}const t=(e.minX+e.maxX)/2+.5,i=(e.minY+e.maxY)/2+8,r=(e.minZ+e.maxZ)/2+.5;no=!1,document.getElementById("followPlayer").classList.remove("active"),document.getElementById("followPlayer").textContent="Follow: off",Te.position.set(t,i,r+12),Ft.yaw.value=0,Ft.pitch.value=-.5,U(`go to area ${e.label}`)}function zw(){if(!Va.hidden){document.getElementById("chestSave").click();return}if(!Gr.hidden&&Re){document.getElementById("areaSave").click();return}U("nothing to save")}function Hw(){Fp.hidden=!1,lm=performance.now()+1e4,Ns!=null&&window.clearInterval(Ns);const n=()=>{const e=Math.max(0,Math.ceil((lm-performance.now())/1e3));QS.textContent=`${e}s`,e<=0&&(qu(),ae.send({type:"bot.cmd",cmd:"resume.discard"}))};n(),Ns=window.setInterval(n,250)}function qu(){Fp.hidden=!0,Ns!=null&&(window.clearInterval(Ns),Ns=null)}let bs=0,Hl=null,Gw=0;function Vw(n){var t;const e=[];if(n.shape)for(let i=0;i<3;i++)for(let r=0;r<3;r++)e.push(((t=n.shape[i])==null?void 0:t[r])??null);else{for(const i of n.ingredients)e.push(i);for(;e.length<9;)e.push(null)}return e}function l_(){return Hl||(Hl=new Worker("./craft-worker.js")),Hl}function Ww(){try{l_().postMessage({preload:!0})}catch{}}function $w(n){const e=document.createElement("div");return e.className="me-swatch",e.style.width="28px",e.style.height="28px",e.style.fontSize="10px",e.style.display="flex",e.style.alignItems="center",e.style.justifyContent="center",e.textContent=n.replace(/^minecraft:/,"").split("_").filter(Boolean).slice(0,2).map(t=>t[0].toUpperCase()).join(""),e.title=n,e}function Xw(n){const e=document.createElement("div");e.className="craft-row";const t=$w(n.result),i=document.createElement("div");i.textContent=n.result.replace(/_/g," ");const r=document.createElement("div");r.className="muted",r.textContent=`×${n.maxCraftable}`;const s=document.createElement("button");s.type="button",s.textContent="Craft",s.onclick=()=>{const o=Math.max(1,Math.min(n.maxCraftable,Number(prompt("Craft how many?","1"))||1)),c=Math.ceil(o/Math.max(1,n.countPerCraft));ae.send({type:"bot.cmd",cmd:"craft.plan",steps:n.steps.map(u=>({recipe:{result:u.recipe.result,resultCount:u.recipe.count,pattern:Vw(u.recipe)},times:u.times*c})),tableRequired:n.tableRequired}),U(`craft ${n.result} ×${o}`)};const a=document.createElement("div");return a.className="craft-steps",a.hidden=!0,a.textContent=n.steps.map(o=>`${o.times}× ${o.recipe.result}`).join(" → "),i.style.cursor="pointer",i.onclick=()=>{a.hidden=!a.hidden},e.append(t,i,r,s,a),e}function Yw(n,e,t,i){n.innerHTML="";const r=document.createElement("div");r.className="muted",r.style.marginBottom="8px",r.textContent=`${e.length} craftable from stock · ${t}ms · direct crafts only`,n.appendChild(r);let s=0;const a=12,o=()=>{if(i!==bs)return;const c=document.createDocumentFragment(),u=Math.min(s+a,e.length);for(;s<u;s++)c.appendChild(Xw(e[s]));n.appendChild(c),s<e.length&&requestAnimationFrame(o)};requestAnimationFrame(o)}function Gl(n,e){const t=document.createElement("div");t.className="muted",t.textContent=e,n.replaceChildren(t)}function d_(){const n=document.getElementById("craftList"),e=++bs,t=++Gw;n.innerHTML='<div class="muted">Scanning stock in background…</div>',requestAnimationFrame(()=>{requestAnimationFrame(()=>{if(e!==bs)return;const i=new Map;let r=0;for(const d of Object.keys(an??{})){if(++r>4e3)break;const l=Number(an[d])||0;if(l<=0)continue;const f=d.replace(/^minecraft:/,"").split("#")[0];f&&i.set(f,(i.get(f)??0)+l)}const s=[...i.entries()].sort((d,l)=>l[1]-d[1]).slice(0,80);if(s.length===0){n.innerHTML='<div class="muted">No items in network stock yet — open Storage or index chests first.</div>';return}let a;try{a=l_()}catch(d){Gl(n,`Crafting worker unavailable: ${d}`);return}const o=window.setTimeout(()=>{a.removeEventListener("message",c),a.removeEventListener("error",u),e===bs&&(n.innerHTML='<div class="muted">Crafting timed out — try again (direct recipes only, no multi-step).</div>')},1e4),c=d=>{const l=d.data;if(l.preloaded||l.reqId!=null&&l.reqId!==t||e!==bs)return;if(window.clearTimeout(o),a.removeEventListener("message",c),a.removeEventListener("error",u),!l.ok){Gl(n,`Crafting planner unavailable: ${l.error}`);return}const f=l.plans??[];if(!f.length){n.innerHTML='<div class="muted">No direct crafts from current stock.</div>';return}Yw(n,f,l.ms??0,e)},u=d=>{e===bs&&(window.clearTimeout(o),a.removeEventListener("message",c),a.removeEventListener("error",u),console.error("craft worker",d),Gl(n,`Crafting worker failed: ${d.message||"unknown"}`))};a.addEventListener("message",c),a.addEventListener("error",u),a.postMessage({haveEntries:s,maxResults:48,reqId:t})})})}function qw(){tm.innerHTML="",Bd.forEach((n,e)=>{const t=document.createElement("button");t.type="button",t.title=e===0?"none":`color ${e}`,t.style.background=n,t.onclick=()=>Bw(e),tm.appendChild(t)}),nm.innerHTML="",im.innerHTML="";for(const n of fp){const e=document.createElement("button");e.type="button",e.textContent=n.label,e.onclick=()=>vc(n.id),nm.appendChild(e);const t=document.createElement("button");t.type="button",t.append(hM(n.itemId),document.createTextNode(n.label)),t.onclick=()=>vc(n.id),im.appendChild(t)}}function Tt(){return lr.value==="select"}function Ku(){return lr.value==="area"}function Xr(){const n=Tt(),e=Ku(),t=lr.value==="draw";DS.hidden=!t,LS.hidden=!t,kS.hidden=!n,YS.hidden=!e,Ft.rmbLook=!n&&!e,Oi(),ir.visible=!1,io(),JS.hidden=!mn(),Uu.hidden=!mn()||!ks}let Ji=null;function Oi(){ri.hidden=!0,Ji=null}function mm(n,e,t){Ji=t;const i=["DOWN","UP","NORTH","SOUTH","WEST","EAST"],r=t.face??1,s=et.findAt(t.x,t.y,t.z),a=u_[De.get(t.x,t.y,t.z).kind]??"";NS.textContent=`${t.x} ${t.y} ${t.z} · ${i[r]??r}${a?` · ${a}`:""}${s?` · ${s.label}`:""}`,GS.hidden=!s,WS.hidden=!$e,$S.hidden=!$e,XS.hidden=!$e,Qw(t),ri.hidden=!1;const o=8,c=ri.offsetWidth||168,u=ri.offsetHeight||280;let d=n,l=e;d+c>window.innerWidth-o&&(d=window.innerWidth-c-o),l+u>window.innerHeight-o&&(l=window.innerHeight-u-o),ri.style.left=`${Math.max(o,d)}px`,ri.style.top=`${Math.max(o,l)}px`}const u_={1:"block",2:"chest",3:"barrel",4:"furnace",5:"crafting table",6:"door",7:"ladder",8:"water",9:"road",10:"machine",11:"elevator",12:"slab",13:"carpet",14:"stairs",...Object.fromEntries(fp.map(n=>[n.id,n.label.toLowerCase()]))},Kw=new Set([ta,cr,Su,Tc,Ac,wu]),Zw=new Set([ta,cr,Tc,Ac]);function f_(n){return n.state===ui||n.state===$s||n.state===Ja||n.kind===eo||n.kind===Xs||n.kind===Rc||n.kind===Tu}function jw(n){const e=De.get(n.x,n.y,n.z),t=f_(e),i=Kw.has(e.kind),r=n.face!==void 0;return{walk:!0,walkArea:!0,scanArea:!!$e,mineArea:!!$e,buildFloor:!!$e,mine:t&&!Zw.has(e.kind),place:r&&t,use:i,look:!0}}function Qw(n){const e=jw(n);ri.querySelectorAll("button[data-task]").forEach(t=>{const i=t.dataset.task,r=i in e?e[i]:!0;t.disabled=!r,t.classList.toggle("ctx-disabled",!r),r?t.title="":t.title=i==="use"?"Only chests, barrels, crafting tables, furnaces, machines and doors can be used":i==="mine"?"Only solid, non-storage blocks can be mined":i==="place"?"Needs a solid block face to place against":""})}function Jw(n,e){const t=De.get(e.x,e.y,e.z),i=f_(t),r=e.face??nu;switch(n){case"walk":{const s=i?e.y+1:e.y;ae.walkTo(e.x,s,e.z),U(`walk to ${e.x} ${s} ${e.z}`);break}case"walkArea":{const s=et.findAt(e.x,e.y,e.z);if(!s)break;const a=et.walkTarget(s,De,jt?Nt:null);a?(ae.walkTo(a.x,a.y,a.z),U(`walk to area ${s.label} @ ${a.x} ${a.y} ${a.z}`)):U(`no known stand in area ${s.label}`);break}case"scanArea":b_();break;case"mineArea":{if(!$e){U("select an area to mine");break}const s=vS($e);s.trimmed&&(Ya([s.box]),U("height capped at 5 (top trimmed)"));const a=s.box;ae.botCmd("mine.area",{minX:a.minX,minY:a.minY,minZ:a.minZ,maxX:a.maxX,maxY:a.maxY,maxZ:a.maxZ}),s.trimmed||U(`mine area (${a.minX},${a.minY},${a.minZ})→(${a.maxX},${a.maxY},${a.maxZ})`);break}case"buildFloor":{if(!$e){U("select an area to build floor");break}const s=yS($e);s.trimmed&&U("build floor uses bottom layer only (height 1)");const a=s.box;ae.botCmd("build.floor",{minX:a.minX,minY:a.minY,minZ:a.minZ,maxX:a.maxX,maxY:a.maxY,maxZ:a.maxZ}),s.trimmed||U(`build floor y=${a.minY} (${a.minX},${a.minZ})→(${a.maxX},${a.maxZ})`);break}case"break":case"mine":ae.botCmd("break",{x:e.x,y:e.y,z:e.z,face:r,ticks:100}),U(`mine ${e.x} ${e.y} ${e.z} face=${r} (stand in reach)`);break;case"place":{const s=Number(qd.value);ae.botCmd("hotbar",{slot:s}),ae.botCmd("place",{x:e.x,y:e.y,z:e.z,face:r,ticks:1}),U(`place against ${e.x} ${e.y} ${e.z} face=${r}`);break}case"use":ae.botCmd("open",{x:e.x,y:e.y,z:e.z}),U(`use ${e.x} ${e.y} ${e.z}`);break;case"look":ae.botCmd("look.at",{x:e.x,y:e.y,z:e.z}),U(`look at ${e.x} ${e.y} ${e.z}`);break;case"jump":ae.botCmd("jump"),U("jump");break;case"sprintjump":ae.botCmd("sprintjump",{ticks:16}),U("sprint jump");break;case"sprint":ae.botCmd("sprint",{jump:!1,ticks:20}),U("sprint");break;case"sneak":ys=!ys,ae.botCmd("sneak",{on:ys,ticks:8}),U(ys?"sneak on":"sneak off");break;case"unsneak":ys=!1,ae.botCmd("unsneak"),U("stand");break}}function h_(){for(;Fa.children.length;)Fa.remove(Fa.children[0])}function eT(n){h_();for(const e of n){const t=e.maxX-e.minX+1,i=e.maxY-e.minY+1,r=e.maxZ-e.minZ+1,s=new ne(qp,Yp);s.position.set(e.minX+t/2,e.minY+i/2,e.minZ+r/2),s.scale.set(t,i,r),Fa.add(s)}}function Ya(n,e=!0){Ze=n.map(t=>({...t})),$e=Ze.length?{...Ze[Ze.length-1]}:null,io(e)}function io(n=!0){if(Ze.length===0){Ga.textContent="no selection",_c.visible=!1,pn.visible=!1,h_(),_t.detach(),ht.visible=!1,qt.setSelection(null);return}const e=$e??Ze[Ze.length-1],t=Sp(e),i=Du(e),r=Dc(Ze).length,s=Ze.length>1?` · ${Ze.length} boxes · ${r} cells`:` · ${t.cells} cells`;Ga.textContent=`${i}${s} · (${e.minX},${e.minY},${e.minZ})→(${e.maxX},${e.maxY},${e.maxZ})`,eu.min.set(e.minX,e.minY,e.minZ),eu.max.set(e.maxX+1,e.maxY+1,e.maxZ+1),_c.visible=!0,pn.visible=!1,eT(Ze),n&&$u()}function Zu(){Ze=[],$e=null,Pi=null,Qn=null,Zn=null,_t.detach(),qt.setEnabled(!1),qt.setSelection(null),ht.visible=!1,Ui.setSelected(null),io()}function on(n){return{...n,boxes:(n.boxes??[]).map(e=>({...e})),entrances:(n.entrances??[]).map(e=>({...e})),rules:[...n.rules??[]]}}function jn(n){return{...n,approach:n.approach?{...n.approach}:n.approach,items:n.items.map(e=>({...e}))}}function Fc(){const n=document.getElementById("pasteOpts");n&&(n.hidden=!Mn);const e=document.getElementById("pastePlace");e&&(e.disabled=!Mn||!Vt||!(vt!=null&&vt.length))}function ju(n=!0){if(!(vt!=null&&vt.length)){U("clipboard empty — Ctrl+C a selection first");return}Mn=!0,n&&(Di=0),Vt=null,js=null,Oc(),_t.detach(),qt.setEnabled(!1),ht.visible=!1,Fc(),U("paste · click to anchor · move gizmo · Place · R rotate · Esc cancel")}function m_(n="paste cancelled"){Mn=!1,Vt=null,js=null,Oc(),_t.detach(),ht.visible=!1,Fc(),U(n)}function p_(){if(!Mn||!vt)return;const n=Vt??js;n&&Bc(n)}function __(){if(!Vt||!vt)return;const n=Lc(vt,Di),e=Ap(n);if(!e)return;const t=e.maxX-e.minX+1,i=e.maxY-e.minY+1,r=e.maxZ-e.minZ+1;ht.position.set(Vt.x+e.minX+t/2,Vt.y+e.minY+i/2,Vt.z+e.minZ+r/2),ht.scale.set(t,i,r),ht.visible=!0,qt.setEnabled(!1),_t.setMode("translate"),_t.enabled=!0,_t.attach(ht),Fc()}function tT(n){Vt={...n},Bc(Vt),__(),U("paste anchored · move gizmo · Place to commit · Esc cancel")}function nT(){if(Ze.length===0){U("nothing to copy");return}const n=wp(Ze);if(!n){U("nothing to copy");return}const e=[];for(const t of Dc(Ze)){const i=De.get(t.x,t.y,t.z);e.push({dx:t.x-n.minX,dy:t.y-n.minY,dz:t.z-n.minZ,state:i.state,kind:i.kind,userDefined:i.userDefined,color:i.color??0})}vt=e,Di=0,U(`copied ${e.length} cells · Ctrl+V to paste`)}function Oc(){for(;Oa.children.length;){const n=Oa.children[0];Oa.remove(n)}}function Bc(n){if(Oc(),!vt||!Mn)return;const e=SS(Lc(vt,Di),kc.showAir);for(const t of e){const i=new ne(mw,hw);i.position.set(n.x+t.dx+.5,n.y+t.dy+.5,n.z+t.dz+.5),Oa.add(i)}}function iT(n){if(!vt)return;const e=MS(Lc(vt,Di)),t=[],i=[];for(const r of e){const s=n.x+r.dx,a=n.y+r.dy,o=n.z+r.dz,c=De.get(s,a,o);t.push({x:s,y:a,z:o,state:c.state,kind:c.kind,userDefined:c.userDefined,color:c.color??0}),De.set(s,a,o,r.state,r.kind,!0,r.color??0),i.push({x:s,y:a,z:o,state:r.state,kind:r.kind,userDefined:!0,color:r.color??0})}if(i.length===0){U("nothing to paste");return}hi.push({kind:"cells",before:t,after:i}),ia(i),Vt=null,js=null,Oc(),_t.detach(),ht.visible=!1,Fc(),U(`pasted ${i.length} cells · click to place again · Esc cancel · Ctrl+Z undo`)}function rT(){if(!Mn||!vt){U("not in paste mode");return}if(!Vt){U("click to anchor the paste first");return}iT(Vt)}function Qu(){return PS.value}function sT(){return!zn||!In?[]:Tt()?Hd("cube",Gt(zn),Gt(In)):Hd(Qu(),Gt(zn),Gt(In),{height:Math.max(1,Number(Lp.value)||3),thickness:Math.max(1,Number(kp.value)||1)})}function g_(){const n=sT(),e=MM(n);if(!e){ir.visible=!1,qn&&Tt()&&(pn.visible=!1);return}if(Jd.min.set(e.minX,e.minY,e.minZ),Jd.max.set(e.maxX+1,e.maxY+1,e.maxZ+1),ir.visible=!0,ir.material=new ki({color:Tt()?6750105:16763955}),qn&&Tt()){const t=e.maxX-e.minX+1,i=e.maxY-e.minY+1,r=e.maxZ-e.minZ+1;pn.position.set(e.minX+t/2,e.minY+i/2,e.minZ+r/2),pn.scale.set(t,i,r),pn.visible=!0;const s={minX:e.minX,minY:e.minY,minZ:e.minZ,maxX:e.maxX,maxY:e.maxY,maxZ:e.maxZ};Ga.textContent=`${Du(s)} · ${t*i*r} cells (drag) · (${e.minX},${e.minY},${e.minZ})→(${e.maxX},${e.maxY},${e.maxZ})`}}function ia(n,e=!1){for(let i=0;i<n.length;i+=500)ae.setCells(n.slice(i,i+500),e)}function aT(n){for(const e of n)De.set(e.x,e.y,e.z,e.state,e.kind,e.userDefined,e.color??0)}function Ju(n,e,t,i,r,s=vs){const{before:a,after:o}=De.paintPositions(n,e,t,i,s);if(o.length===0){U("nothing changed");return}hi.push({kind:"cells",before:a,after:o}),ia(o),U(`${r} · ${o.length} cells · Ctrl+Z undo`)}function oT(n,e){const t=`${e.x},${e.y},${e.z}`;if(!n){Ri.delete(t),ae.send({type:"designation.set",x:e.x,y:e.y,z:e.z,clear:!0});return}Ri.set(t,{...n}),ae.send({type:"designation.set",x:n.x,y:n.y,z:n.z,designationType:n.type,status:n.status})}function cT(n,e){if(n){ae.upsertArea(on(n));return}const t=e;t&&(ae.deleteArea(t),Re===t&&(Re=null,Qn=null,Zn=null,et.setSelected(null),Gr.hidden=!0,Wr()))}function pm(n,e){if(n==="delete"){for(const i of e)ae.send({type:"container.delete",id:i.id});const t=new Set(e.map(i=>i.id));Pe=Pe.filter(i=>!t.has(i.id)),Lt.setData(Pe,an),gn();return}if(n==="reset"){for(const t of e){ae.send({type:"container.reset",id:t.id});const i=Pe.find(r=>r.id===t.id);i&&(i.items=[])}Lt.setData(Pe,an),gn();return}for(const t of e){ae.send({type:"container.update",ids:[t.id],category:t.category,label:t.label,groupName:t.groupName??null,rules:t.rules??"",priority:t.priority??0,ignoreItems:!!t.ignoreItems,noSort:!!t.noSort});const i=Pe.find(r=>r.id===t.id);i&&(i.category=t.category,i.label=t.label,i.groupName=t.groupName??null,i.rules=t.rules??"",i.priority=t.priority??0,i.ignoreItems=!!t.ignoreItems,i.noSort=!!t.noSort)}Fi(),Lt.setData(Pe,an),gn()}function x_(n,e){switch(n.kind){case"cells":{const t=e==="undo"?n.before:n.after;aT(t),ia(t,!0),U(`${e} · ${t.length} cells`);return}case"area":{const t=e==="undo"?n.before:n.after,i=e==="undo"?n.after:n.before;cT(t,(i==null?void 0:i.id)??(t==null?void 0:t.id)??null),U(`${e} · area`);return}case"designation":{const t=e==="undo"?n.before:n.after;for(let i=0;i<n.positions.length;i++)oT(t[i]??null,n.positions[i]);pc(),U(`${e} · ${n.positions.length} designations`);return}case"container":{if(e==="undo"){if(n.action==="delete"){for(const t of n.before)Pe.some(i=>i.id===t.id)||Pe.push(jn(t));Lt.setData(Pe,an),gn(),U("undo · container delete (local only — re-open in-game to re-index)");return}if(n.action==="reset"){for(const t of n.before){const i=Pe.find(r=>r.id===t.id);i&&(i.items=t.items.map(r=>({...r})))}Lt.setData(Pe,an),gn(),U("undo · container reset (local items restored — server stays clear until re-index)");return}pm("update",n.before),U("undo · container update");return}pm(n.action,n.after.length?n.after:n.before),U(`redo · container ${n.action}`)}}}function lT(){const n=hi.undo();if(!n){U("nothing to undo");return}x_(n,"undo")}function dT(){const n=hi.redo();if(!n){U("nothing to redo");return}x_(n,"redo")}function ur(n,e){const t={kind:"area",before:n?on(n):null,after:e?on(e):null};hi.push(t)}function _m(n,e,t){const i={kind:"designation",positions:n,before:e,after:t};hi.push(i)}function qa(n,e,t){const i={kind:"container",action:n,before:e.map(jn),after:t.map(jn)};hi.push(i)}function uT(){if(!zn||!In)return;const n=Qu(),e=Hd(n,Gt(zn),Gt(In),{height:Math.max(1,Number(Lp.value)||3),thickness:Math.max(1,Number(kp.value)||1)});if(e.length===0){U("empty shape");return}if(e.length>2e4){U(`too large (${e.length} blocks) — shrink drag`);return}let t=ui,i=Xs,r=!1;n==="erase"?(t=Ni,i=bn):(n==="floor"||n==="slab_stairs")&&(i=Rc,r=!0),Ju(e,t,i,r,`drew ${n}`)}function fT(n){Ui.setSelected(n),U(`elevator column @ ${n.x},${n.z} · Delete to remove`)}function ef(){Ui.setSelected(null)}function v_(){const n=Ui.getSelected();if(!n){U("select an elevator line first");return}let e=1/0,t=-1/0;for(const a of De.chunks.values()){const o=a.cx*16,c=a.cz*16;if(n.x<o||n.x>=o+16||n.z<c||n.z>=c+16)continue;const u=a.cy*16;e=Math.min(e,u),t=Math.max(t,u+15)}if(!Number.isFinite(e)){U("no elevator cells loaded in that column");return}const i=bS((a,o,c)=>De.get(a,o,c),n.x,n.z,Cc,e,t);if(i.length===0){U("no elevator cells in that column");return}const r=[],s=[];for(const a of i){const o=De.get(a.x,a.y,a.z);r.push({x:a.x,y:a.y,z:a.z,state:o.state,kind:o.kind,userDefined:o.userDefined,color:o.color??0}),De.set(a.x,a.y,a.z,Ni,bn,!0,0),s.push({x:a.x,y:a.y,z:a.z,state:Ni,kind:bn,userDefined:!0,color:0})}hi.push({kind:"cells",before:r,after:s}),ia(s),ef(),U(`removed elevator · ${s.length} cells · Ctrl+Z undo`)}function y_(n,e){e&&Ze.length?Ya([...Ze,n]):Ya([n]),U(`selected ${Ga.textContent}`),Qn=null,Pi=null}function hT(n){if(!zn||!In)return;const e=Gt(zn),t=Gt(In);y_(Lu(e,t),n)}function zc(){return Dc(Ze)}function Fs(n){const e=zc();if(e.length===0){U("select a box first (Select mode, LMB drag)");return}if(e.length>2e4){U(`selection too large (${e.length})`);return}let t=ui,i=Xs,r=!1;n==="erase"?(t=Ni,i=bn):n==="walkable"?(i=eo,r=!0):i=Xs,Ju(e,t,i,r,`set ${n}`)}function mT(){const n=zc();if(n.length===0){U("select a box first (Select mode, LMB drag)");return}if(n.length>2e4){U(`selection too large (${n.length})`);return}const{before:e,after:t}=De.paintBodyAir(n);if(t.length===0){U("no clearable air above walkable floors");return}hi.push({kind:"cells",before:e,after:t}),ia(t),U(`body air · ${t.length} cells · Ctrl+Z undo`)}lr.onchange=()=>Xr();document.getElementById("propWalkable").onclick=()=>Fs("walkable");document.getElementById("propBodyAir").onclick=()=>mT();document.getElementById("propImpassable").onclick=()=>Fs("impassable");document.getElementById("propErase").onclick=()=>Fs("erase");document.getElementById("propBarrel").onclick=()=>vc(cr);document.getElementById("propCrafting").onclick=()=>vc(Su);document.getElementById("clearSel").onclick=()=>{Zu(),U("selection cleared")};document.getElementById("removeElevator").onclick=()=>v_();document.getElementById("gizmoMove").onclick=()=>Xa("translate");document.getElementById("gizmoScale").onclick=()=>Xa("scale");document.getElementById("pastePlace").onclick=()=>rT();document.getElementById("pasteCancel").onclick=()=>m_("paste cancelled");function Hc(){const n=document.getElementById("blueprintList");if(!n)return;const e=to();if(n.replaceChildren(),e.length===0){n.className="blueprint-list muted",n.textContent="No blueprints";return}n.className="blueprint-list";for(const t of e){const i=document.createElement("div");i.className="blueprint-row";const r=document.createElement("span");r.textContent=`${t.name} (${t.cells.length})`,r.title=new Date(t.createdAt).toLocaleString();const s=document.createElement("button");s.type="button",s.textContent="Load",s.onclick=()=>{const c=qh(t.id);if(!(c!=null&&c.cells.length)){U("blueprint missing");return}vt=c.cells.map(u=>({...u})),lr.value="select",Xr(),ju(!0),U(`loaded blueprint “${c.name}” · ${c.cells.length} cells`)};const a=document.createElement("button");a.type="button",a.textContent="Download",a.onclick=()=>{const c=qh(t.id);if(!c)return;const u=new Blob([JSON.stringify(AS(c),null,2)],{type:"application/json"}),d=URL.createObjectURL(u),l=document.createElement("a");l.href=d,l.download=`${c.name.replace(/[^\w.-]+/g,"_")||"blueprint"}.json`,l.click(),URL.revokeObjectURL(d),U(`downloaded blueprint “${c.name}”`)};const o=document.createElement("button");o.type="button",o.textContent="Delete",o.className="danger",o.onclick=()=>{confirm(`Delete blueprint “${t.name}”?`)&&(TS(t.id),Hc(),U(`deleted blueprint “${t.name}”`))},i.append(r,s,a,o),n.appendChild(i)}}document.getElementById("blueprintSave").onclick=()=>{if(!(vt!=null&&vt.length)){U("clipboard empty — Ctrl+C a selection first");return}const n=prompt("Blueprint name",`Blueprint ${to().length+1}`);if(n==null)return;const e=Pp(n,vt);Hc(),U(`saved blueprint “${e.name}” · ${e.cells.length} cells`)};document.getElementById("blueprintImport").onclick=()=>{document.getElementById("blueprintFile").click()};document.getElementById("blueprintFile").addEventListener("change",async n=>{var i;const e=n.target,t=(i=e.files)==null?void 0:i[0];if(e.value="",!!t)try{const r=await t.text(),s=JSON.parse(r),a=RS(s);if(!a){U("invalid blueprint file");return}Hc(),vt=a.cells.map(o=>({...o})),lr.value="select",Xr(),ju(!0),U(`imported blueprint “${a.name}” · ${a.cells.length} cells`)}catch{U("failed to read blueprint file")}});Hc();Np.onclick=()=>{U(ec?"Citadel CTI is on — type /cti in Minecraft to turn it off (CivRTS does not intercept /cti)":"Type /cti in Minecraft to enable Citadel information mode. For CivRTS left-click map confirm use /rtscan")};function b_(){if(Ze.length===0){U("select a box first (Select mode, LMB drag)");return}const n=Dc(Ze);if(n.length>4e4){U(`selection too large (${n.length} cells) — shrink it below 40k`);return}n.length>8e3&&!confirm(`Scan ${n.length} cells? That may take a while.`)||(ae.scanArea(n),U(`scan area starting · ${n.length} cells (walk all air → then CTI)`))}VS.onclick=()=>b_();document.getElementById("createArea").onclick=()=>{if(Ze.length===0){U("select a box first");return}const n=crypto.randomUUID(),e=Ze.map(r=>({...r})),t=wp(e),i={id:n,label:`Area ${et.getAreas().length+1}`,kind:"district",boxes:e,...t,rules:[],info:"",entrances:[]};ur(null,i),ae.upsertArea(i),Re=n,Ps.hidden=!1,Qn=n,Zn={...t},U("area created from selection")};document.getElementById("addToArea").onclick=()=>{if(Ze.length===0||!Re){U("select an area in the Areas panel, then a box");return}const n=et.getAreas().find(r=>r.id===Re);if(!n)return;const e=[...n.boxes??[],...Ze.map(r=>({...r}))],t=on(n),i={...on(n),boxes:e};ur(t,i),ae.upsertArea(i),Qn=n.id,Zn=pp(e),U(`added box to ${n.label}`)};document.getElementById("updateAreaVolume").onclick=()=>{if(!$e||!Re){U("select an area in the Areas panel, then a box");return}Qn=Re,Wu("replace")};document.getElementById("toggleAreas").onclick=()=>{Ps.hidden=!Ps.hidden,Ps.hidden||(ae.listAreas(),Wr())};document.getElementById("areasClose").onclick=()=>{Ps.hidden=!0};document.getElementById("chestClose").onclick=()=>{dr()};document.getElementById("chestOpenMe").onclick=()=>{if(!Dt||Dt.startsWith("pending-")||Ge.size!==1){U(Ge.size>1?"select a single chest to view in Storage":"open the chest in-game first so it gets an id");return}gn(),Rn("me")};document.getElementById("chestReset").onclick=()=>{const n=[...Ge].filter(r=>!r.startsWith("pending-"));if(n.length===0){U("open the chest in-game first so it gets an id");return}const e=n.length===1?(()=>{const r=Pe.find(s=>s.id===n[0]);return r?`${r.label||r.kind} @ ${r.x},${r.y},${r.z}`:n[0].slice(0,8)})():`${n.length} chests`;if(!confirm(`Reset indexed items for ${e}?
Clears stale/duplicate stacks. Re-open chests in-game to re-index.`))return;const t=n.map(r=>Pe.find(s=>s.id===r)).filter(r=>!!r).map(jn);for(const r of n){ae.send({type:"container.reset",id:r});const s=Pe.find(a=>a.id===r);s&&(s.items=[])}const i=n.map(r=>Pe.find(s=>s.id===r)).filter(r=>!!r).map(jn);qa("reset",t,i),Fi(),Lt.setData(Pe,an),gn(),U(`reset ${e} — re-open in-game to re-index`)};document.getElementById("chestDelete").onclick=()=>{const n=[...Ge].filter(i=>!i.startsWith("pending-"));if(n.length===0){U("open the chest in-game first so it gets an id");return}const e=n.length===1?(()=>{const i=Pe.find(r=>r.id===n[0]);return i?`${i.label||i.kind} @ ${i.x},${i.y},${i.z}`:n[0].slice(0,8)})():`${n.length} chests`;if(!confirm(`Remove ${e} from the storage network?
Deletes the DB entry so the bot stops using it. Does not break the block in Minecraft.`))return;const t=n.map(i=>Pe.find(r=>r.id===i)).filter(i=>!!i).map(jn);for(const i of n)ae.send({type:"container.delete",id:i});qa("delete",t,[]),Pe=Pe.filter(i=>!n.includes(i.id)),dr(),Lt.setData(Pe,an),gn(),U(`removed ${e} from storage network`)};document.getElementById("chestSave").onclick=()=>{var l,f;const n=[...Ge].filter(m=>m.startsWith("pending-")),e=[...Ge].filter(m=>!m.startsWith("pending-")),t=oi.value,i=Da.value.trim(),r=La.value.trim();if(e.length===0&&n.length>0){const m=[];for(const p of n){const h=Pu(p);if(!h)continue;const x=De.get(h.x,h.y,h.z);m.push({x:h.x,y:h.y,z:h.z,kind:x.kind===cr?"barrel":"chest"})}if(m.length===0){U("open the chest in-game first so it gets an id");return}const _=t==="__keep__"?"free":t||"free",g=i||_;ae.send({type:"container.ensure",positions:m,category:_,label:g,groupName:r||null}),U(`indexed ${m.length} chest(s) as ${_}`);return}if(e.length===0){U("open the chest in-game first so it gets an id");return}const s=e.length>1,a={type:"container.update",ids:e};if(s)t!=="__keep__"&&(a.category=t||"free");else{const m=((l=Pe.find(_=>_.id===e[0]))==null?void 0:l.category)||"free";a.category=t==="__keep__"?m:t||"free"}if(!s||Wa||!Fu){const m=a.category??(((f=Pe.find(_=>_.id===e[0]))==null?void 0:f.category)||"free");a.label=i||m}if((!s||$a||!Ou)&&(a.groupName=r||null),(!s||uc)&&(a.rules=Ds.value.replace(/\r/g,"").trim()),(!s||fc)&&Ls.value.trim()!==""){const m=Number(Ls.value);Number.isFinite(m)&&(a.priority=Math.trunc(m))}(!s||qs.ignoreItems)&&(a.ignoreItems=ku.checked),(!s||qs.noSort)&&(a.noSort=Nu.checked);const o=["groupName","rules","priority","ignoreItems","noSort"].some(m=>Object.prototype.hasOwnProperty.call(a,m));if(a.category==null&&a.label==null&&!o){U("nothing to change — pick a category or edit label/group");return}const c=e.map(m=>Pe.find(_=>_.id===m)).filter(m=>!!m).map(jn);ae.send(a);for(const m of e){const _=Pe.find(g=>g.id===m);_&&(a.category!=null&&(_.category=String(a.category)),a.label!=null&&(_.label=String(a.label)),typeof a.rules=="string"&&(_.rules=a.rules),typeof a.priority=="number"&&(_.priority=a.priority),typeof a.ignoreItems=="boolean"&&(_.ignoreItems=a.ignoreItems),typeof a.noSort=="boolean"&&(_.noSort=a.noSort),Object.prototype.hasOwnProperty.call(a,"groupName")&&(_.groupName=a.groupName||null))}const u=e.map(m=>Pe.find(_=>_.id===m)).filter(m=>!!m).map(jn);qa("update",c,u),Fi();const d=[a.category!=null?`cat ${a.category}`:null,a.label!=null?"label":null,Object.prototype.hasOwnProperty.call(a,"groupName")?a.groupName?`group ${a.groupName}`:"ungrouped":null].filter(Boolean);U(`${e.length} chest${e.length>1?"s":""} → ${d.join(" · ")}`)};document.getElementById("chestGoOpen").onclick=()=>{const n=Pe.find(e=>e.id===Dt);n&&ae.botCmd("open",{x:n.x,y:n.y,z:n.z,approach:n.approach??void 0})};document.getElementById("chestLocate").onclick=()=>{const n=Pe.find(e=>e.id===Dt);n&&(Rn("world"),Te.position.set(n.x+8,n.y+10,n.z+8),Ft.yaw.value=Math.atan2(-(n.x-Te.position.x),-(n.z-Te.position.z)),Ft.pitch.value=-.45)};Da.addEventListener("input",()=>{Wa=!0});La.addEventListener("input",()=>{$a=!0});oi.addEventListener("change",()=>{mc=!0});Ss.addEventListener("change",()=>{const n=Ss.value;n&&Pw(n)});document.getElementById("selectChestsInSel").onclick=()=>Iw();document.getElementById("areaSave").onclick=()=>{if(!Re)return;const n=et.getAreas().find(r=>r.id===Re);if(!n)return;const e=document.getElementById("areaRules").value.split(`
`).map(r=>r.trim()).filter(Boolean),t=on(n),i={...on(n),label:document.getElementById("areaLabel").value||n.label,kind:document.getElementById("areaKind").value||n.kind,groupName:document.getElementById("areaGroup").value||null,parentId:document.getElementById("areaParent").value||null,info:document.getElementById("areaInfo").value,rules:e,entrances:n.entrances??[]};ur(t,i),ae.upsertArea(i),U("area saved"),o_("Area saved")};document.getElementById("areaAddEntrance").onclick=()=>{if(!Re){U("select an area first");return}Vr=!0,U("click a block to place an entrance (Esc cancels)")};document.getElementById("areaClearEntrances").onclick=()=>{if(!Re)return;const n=et.getAreas().find(i=>i.id===Re);if(!n)return;const e=on(n),t={...on(n),entrances:[]};ur(e,t),ae.upsertArea(t),U("entrances cleared")};document.getElementById("areaMoveAll").onclick=()=>{if(!Re){U("select a source area");return}const n=document.getElementById("areaTransferDest").value;if(!n){U("pick a destination area");return}const e=et.getAreas().find(i=>i.id===Re),t=et.getAreas().find(i=>i.id===n);!e||!t||(ae.send({type:"area.transfer",sourceAreaId:e.id,destAreaId:t.id,mode:"all"}),U(`moving all items: ${e.label} → ${t.label}`))};document.getElementById("areaCleanDumps").onclick=()=>{if(!Re){U("select an area first");return}const n=et.getAreas().find(e=>e.id===Re);n&&(ae.send({type:"area.clean_dumps",areaId:n.id}),U(`cleaning & sorting storage in ${n.label}`))};document.getElementById("areaUpdateStock").onclick=()=>{if(!Re){U("select an area first");return}const n=et.getAreas().find(e=>e.id===Re);n&&(ae.send({type:"storage.update_stock",areaId:n.id}),U(`updating stock in ${n.label}`))};document.getElementById("areaWalk").onclick=()=>{if(!Re)return;const n=et.getAreas().find(t=>t.id===Re);if(!n)return;const e=et.walkTarget(n,De,jt?Nt:null);e?(ae.walkTo(e.x,e.y,e.z),U(`walk to area ${n.label} @ ${e.x} ${e.y} ${e.z}`)):U(`no known stand in area ${n.label}`)};document.getElementById("areaDelete").onclick=()=>{if(!Re)return;const n=et.getAreas().find(e=>e.id===Re);n&&ur(on(n),null),ae.deleteArea(Re),Re=null,Qn=null,Zn=null,et.setSelected(null),Gr.hidden=!0,Wr(),U("area deleted")};document.getElementById("cmdStop").onclick=()=>{ae.botCmd("stop"),ae.scanCancel(),ys=!1,jp([]),Oi(),U("stop")};document.getElementById("cmdAiOn").onclick=()=>{ae.botCmd("ai.on"),U("AI on")};document.getElementById("cmdAiOff").onclick=()=>{ae.botCmd("ai.off"),U("AI off")};document.getElementById("cmdClose").onclick=()=>{ae.botCmd("close"),U("close GUI")};qd.onchange=()=>{const n=Number(qd.value);ae.botCmd("hotbar",{slot:n}),U(`hotbar ${n+1}`)};ri.addEventListener("click",n=>{const e=n.target.closest("button[data-task]");if((e==null?void 0:e.dataset.task)==="blockProps"){n.stopPropagation(),Oi(),Ow();return}if(!e||!Ji||e.disabled)return;const t=e.dataset.task,i={...Ji};Oi(),Jw(t,i)});Xr();function E_(n,e){if(!Tt())return!1;const t=Qi(n,e);if(!t)return $e?(mm(n,e,{x:$e.minX,y:$e.minY,z:$e.minZ}),!0):(Oi(),!1);const i=Gt(t.point);return mm(n,e,{...i,face:t.face}),!0}fi.addEventListener("contextmenu",n=>{n.preventDefault(),n.stopPropagation(),Tt()&&E_(n.clientX,n.clientY)},!0);hc.addEventListener("keydown",n=>{if(n.code==="Enter"){n.preventDefault();const e=hc.value.trim().replace(/^\//,"");e&&(ae.chatCommand(e),U(`/${e}`)),ka.hidden=!0}else n.code==="Escape"&&(ka.hidden=!0)});fi.addEventListener("mousedown",n=>{if(n.button===0){if(Vr&&Re){const i=Qi(n.clientX,n.clientY);if(!i)return;const r=Gt(i.point),s=et.getAreas().find(a=>a.id===Re);if(s){const a=on(s),o=[...s.entrances??[],{x:r.x,y:r.y,z:r.z}],c={...on(s),entrances:o};ur(a,c),ae.upsertArea(c),U(`entrance added at ${r.x},${r.y},${r.z}`)}Vr=!1;return}if(qt.onPointerDown(n.clientX,n.clientY,Te,fi)){n.preventDefault();return}if(_t.dragging||_t.axis)return;if(Oi(),Mn&&vt&&Tt()){const i=Qi(n.clientX,n.clientY);if(!i)return;tT(Gt(i.point));return}if(nn&&nn!=="awaitingOpen"&&["wall","floor","flooring","doublechest","singlechest"].includes(nn)){const i=Qi(n.clientX,n.clientY);if(!i)return;let r=Gt(i.point);if((nn==="floor"||nn==="flooring"||nn==="wall")&&Ti.length===1){const s=Yu(n.clientX,n.clientY,Ti[0].y+.5);s&&(r=Gt(s)),r.y=Ti[0].y}ae.modePoint(r.x,r.y,r.z,{face:i.face,yaw:Nt.yaw,pitch:0}),U(`${nn}: point (${r.x},${r.y},${r.z})`);return}if(Ku()){const i=new Xe(n.clientX/window.innerWidth*2-1,-(n.clientY/window.innerHeight)*2+1);ji.setFromCamera(i,Te);const s=ji.intersectObjects(et.group.children,!0).find(a=>{var o;return(o=a.object.userData)==null?void 0:o.areaId});s&&(Ps.hidden=!1,Vu(String(s.object.userData.areaId)),U(`area ${Re}`));return}if(Tt()){const i=new Xe(n.clientX/window.innerWidth*2-1,-(n.clientY/window.innerHeight)*2+1);ji.setFromCamera(i,Te);const r=Ui.pick(ji);if(r){fT(r),n.preventDefault();return}}const e=Qi(n.clientX,n.clientY);if(!e)return;if(Tt()&&e.fromMesh){const i=Gt(e.point);if(Dw(i.x,i.y,i.z,n)){n.preventDefault();return}}if(Tt()&&n.shiftKey&&e.fromMesh){const i=Gt(e.point);if(!Pi)Pi={...i},pn.visible=!0,pn.position.set(i.x+.5,i.y+.5,i.z+.5),pn.scale.set(1,1,1),U(`range corner A (${i.x},${i.y},${i.z}) · Shift+click B`);else{const r=Lu(Pi,i);y_(r,n.ctrlKey||n.metaKey)}n.preventDefault();return}if(Tt()&&!e.fromMesh){n.ctrlKey||n.metaKey||(Zu(),dr(),ef(),U("selection cleared"));return}const t=e.point;qn=!0,zn=t.clone(),In=t.clone(),!Tt()&&EM(Qu())?(ci=Math.floor(t.y)+.5,zn.y=ci,In.y=ci):ci=null,g_();return}n.button===2&&(n.preventDefault(),n.stopPropagation(),Tt()&&E_(n.clientX,n.clientY))});document.addEventListener("mousedown",n=>{ri.hidden||ri.contains(n.target)||n.button!==2&&Oi()});window.addEventListener("mousemove",n=>{if(qt.onPointerMove(n.clientX,n.clientY,Te,fi))return;if(Mn&&vt&&!qn&&!Vt){const t=Qi(n.clientX,n.clientY);t&&(js=Gt(t.point),Bc(js))}if(!qn&&(nn==="wall"||nn==="floor"||nn==="flooring")&&Ti.length===1){const t=Ti[0],i=Yu(n.clientX,n.clientY,t.y+.5);if(i){const r=Gt(i);r.y=t.y,(!va||va.x!==r.x||va.y!==r.y||va.z!==r.z)&&(va=r,iu(Mw(t,r)))}}else if(!qn&&(nn==="doublechest"||nn==="singlechest")&&Ti.length>=1){const t=[...Ti],i=s_(n.clientX,n.clientY);if(i&&nn==="doublechest"&&Ti.length===1){const r=Gt(i);t.some(s=>s.x===r.x&&s.y===r.y&&s.z===r.z)||t.push(r)}iu(t)}if(Tt()&&Pi&&!qn){const t=Qi(n.clientX,n.clientY);if(t){const i=Gt(t.point),r=Lu(Pi,i),s=r.maxX-r.minX+1,a=r.maxY-r.minY+1,o=r.maxZ-r.minZ+1;pn.position.set(r.minX+s/2,r.minY+a/2,r.minZ+o/2),pn.scale.set(s,a,o),pn.visible=!0,Ga.textContent=`${Du(r)} · ${s*a*o} cells (range) · (${r.minX},${r.minY},${r.minZ})→(${r.maxX},${r.maxY},${r.maxZ})`}}if(!qn||!zn)return;const e=Uw(n.clientX,n.clientY);e&&(In=e.clone(),ci!=null&&(In.y=ci),g_())});window.addEventListener("mouseup",n=>{qt.onPointerUp()||n.button!==0||!qn||(qn=!1,Tt()?hT(n.ctrlKey||n.metaKey):Ku()||uT(),zn=In=null,ci=null,ir.visible=!1)});window.addEventListener("keydown",n=>{if(ka.hidden===!1&&n.code==="Escape"){ka.hidden=!0,n.preventDefault();return}if(!cc(n.target)&&n.key==="/"&&!n.ctrlKey&&!n.metaKey&&!n.altKey){n.preventDefault(),ka.hidden=!1,hc.value="",hc.focus();return}if(!cc(n.target)){if((n.ctrlKey||n.metaKey)&&n.code==="KeyS"){n.preventDefault(),zw();return}if(n.code==="KeyP"&&!n.ctrlKey&&!n.metaKey&&!n.altKey){n.preventDefault(),Nr=!Nr,Up.hidden=!Nr;return}if(Bn==="world"){if((n.code==="Delete"||n.code==="Backspace")&&Tt()){if(n.preventDefault(),Ui.getSelected()){v_();return}Fs("erase");return}if(ks&&mn()&&!n.ctrlKey&&!n.metaKey){if(n.code==="ArrowLeft"&&(Pt.x-=1,n.preventDefault()),n.code==="ArrowRight"&&(Pt.x+=1,n.preventDefault()),n.code==="ArrowUp"&&(Pt.z-=1,n.preventDefault()),n.code==="ArrowDown"&&(Pt.z+=1,n.preventDefault()),(n.key==="<"||n.code==="Comma"&&n.shiftKey)&&(rn-=1,Pt.y=rn,At.invalidateAll(De),n.preventDefault()),(n.key===">"||n.code==="Period"&&n.shiftKey)&&(rn+=1,Pt.y=rn,At.invalidateAll(De),n.preventDefault()),n.code==="KeyD"&&(ei={type:"dig",x0:Pt.x,z0:Pt.z},n.preventDefault()),n.code==="KeyF"&&(ei={type:"floor",x0:Pt.x,z0:Pt.z},n.preventDefault()),n.code==="KeyX"){const e={x:Pt.x,y:Pt.y,z:Pt.z},t=`${e.x},${e.y},${e.z}`,i=Ri.get(t)??null;i&&_m([e],[{...i}],[null]),Ri.delete(t),ae.send({type:"designation.set",x:e.x,y:e.y,z:e.z,clear:!0}),pc(),n.preventDefault()}if(n.code==="Enter"&&ei){const e=Math.min(ei.x0,Pt.x),t=Math.max(ei.x0,Pt.x),i=Math.min(ei.z0,Pt.z),r=Math.max(ei.z0,Pt.z),s=[],a=[],o=[];for(let c=e;c<=t;c++)for(let u=i;u<=r;u++){const d={x:c,y:Pt.y,z:u},l=`${d.x},${d.y},${d.z}`,f=Ri.get(l)??null,m={x:d.x,y:d.y,z:d.z,type:ei.type,status:"pending"};s.push(d),a.push(f?{...f}:null),o.push(m),Ri.set(l,m),ae.send({type:"designation.set",x:d.x,y:d.y,z:d.z,designationType:ei.type,status:"pending"})}_m(s,a,o),pc(),ei=null,n.preventDefault()}}if((n.ctrlKey||n.metaKey)&&n.code==="KeyZ"&&!n.shiftKey){n.preventDefault(),lT();return}if((n.ctrlKey||n.metaKey)&&(n.code==="KeyY"||n.code==="KeyZ"&&n.shiftKey)){n.preventDefault(),dT();return}if((n.ctrlKey||n.metaKey)&&n.code==="KeyC"&&Tt()){n.preventDefault(),nT();return}if((n.ctrlKey||n.metaKey)&&n.code==="KeyV"&&Tt()){n.preventDefault(),ju(!0);return}if(n.code==="KeyR"&&Mn&&vt&&!n.altKey&&!n.ctrlKey&&!n.metaKey){n.preventDefault(),Di=(Di+1)%4,p_(),Vt&&__(),U(`paste · rotated ${Di*90}° · Place to commit · Esc cancel`);return}if(n.code==="KeyG"&&Tt()){Xa("translate");return}if(n.code==="KeyS"&&Tt()&&!n.ctrlKey&&!n.metaKey){Xa("scale");return}if(n.code==="Escape"){if(Oi(),qn=!1,zn=In=null,ci=null,ir.visible=!1,Vr){Vr=!1,U("entrance placement cancelled");return}if(Mn){m_("paste cancelled");return}if(Pi){Pi=null,pn.visible=!1,U("range corner cancelled");return}if(Ui.getSelected()){ef(),U("elevator selection cleared");return}_t.detach(),qt.setEnabled(!1),Tt()&&Zu()}n.code==="KeyQ"&&(lr.value=lr.value==="select"?"draw":"select",Xr()),n.code==="Digit1"&&Tt()&&Fs("walkable"),n.code==="Digit2"&&Tt()&&Fs("impassable"),(n.code==="Equal"||n.code==="NumpadAdd")&&(yn=Math.min(32,yn+1),Ys.value=String(yn),At.invalidateAll(De)),(n.code==="Minus"||n.code==="NumpadSubtract")&&(yn=Math.max(1,yn-1),Ys.value=String(yn),At.invalidateAll(De)),n.code==="PageUp"&&(rn+=yn,At.invalidateAll(De)),n.code==="PageDown"&&(rn-=yn,At.invalidateAll(De)),n.code==="KeyR"&&n.altKey&&xc()}}});window.addEventListener("resize",()=>{Te.aspect=window.innerWidth/window.innerHeight,Te.updateProjectionMatrix(),Ks.setSize(window.innerWidth,window.innerHeight)});qw();document.getElementById("areaGo").onclick=()=>{Re&&c_(Re)};document.getElementById("areaGoPanel").onclick=()=>{Re&&c_(Re)};document.getElementById("areaSaveToolbar").onclick=()=>{document.getElementById("areaSave").click()};document.getElementById("toggleProfiler").onclick=()=>{Nr=!Nr,Up.hidden=!Nr};document.getElementById("resumeContinue").onclick=()=>{qu(),ae.send({type:"bot.cmd",cmd:"resume"})};document.getElementById("resumeDiscard").onclick=()=>{qu(),ae.send({type:"bot.cmd",cmd:"resume.discard"})};em.onchange=()=>{ks=em.checked,Uu.hidden=!ks||!mn(),ks&&(Pt={x:Math.floor(jt?Zt.x:Te.position.x),y:rn,z:Math.floor(jt?Zt.z:Te.position.z)}),Xr()};Uu.onclick=()=>{ae.send({type:"bot.cmd",cmd:"designations.work"}),U("running designations")};na.addEventListener("change",()=>Xr());const pT=new g0;let Vl=0,gm="";function _T(n){if(xs>0&&(xs=Math.max(0,xs-n)),di.visible=jt,!jt)return;const e=Math.min(1,Math.max(0,(performance.now()-Qd)/Xp));Zt.x=Fl(ws.x,Ts.x,e),Zt.y=Fl(ws.y,Ts.y,e),Zt.z=Fl(ws.z,Ts.z,e),Zt.yaw=sw(ws.yaw,Ts.yaw,e),di.position.set(Zt.x,Zt.y,Zt.z),di.rotation.y=-Zt.yaw*Math.PI/180,n_(Zt);const t=1+Math.sin(performance.now()*.008)*.08+xs*.5;Nc.scale.setScalar(t),Vp.opacity=.35+xs*.4+Math.sin(performance.now()*.01)*.1}function M_(){try{const n=Math.min(.05,pT.getDelta());if(Bn==="world"){if(_T(n),Ft.enabled)if(no&&jt){if(Xu(Zt),mn()){const c=Math.floor(Zt.y)-1;c!==rn&&(rn=c,At.invalidateAll(De))}}else Ft.apply(Te,n);wi.position.x=Math.floor(Te.position.x/16)*16,wi.position.z=Math.floor(Te.position.z/16)*16,wi.position.y=mn()?nr()+.02:Math.floor(Te.position.y-2)+.02,tu+=n,Ul+=n,Ul>1&&(Ul=0,Gu()),pw(),jd&&Date.now()-jd>8e3&&(Kd.hidden=!0);const e=xt(Te.position.x),t=xt(Te.position.z),i=jt?xt(Nt.x):e,r=jt?xt(Nt.z):t,s=`${e},${t}:${i},${r}:${Ct}:${mn()?1:2}`;Vl+=n,(s!==gm||Vl>1)&&(gm=s,Vl=0,Or()),Dr&&performance.now()>Op&&(ct.remove(Dr),Dr=null);const a=xt(Te.position.x),o=xt(Te.position.z);if(At.sync(De,mn(),nr(),Zs(),!1,{centerCx:a,centerCz:o,chunkRadius:Ct}),zu&&iw(),rw(),Nr){const c=Ks.info,u=performance.now();u-am>=1e3&&(om=ae.msgCount-sm,sm=ae.msgCount,am=u),jS.textContent=[`FPS ~${(1/Math.max(.001,n)).toFixed(0)}`,`frame ${(n*1e3).toFixed(1)} ms`,`mesher.sync ${At.lastSyncMs.toFixed(1)} ms`,`dirty ${At.lastDirty} · visible ${At.lastVisible}`,`draw ${c.render.calls} · tris ${c.render.triangles}`,`WS msgs/s ${om}`].join(`
`)}Ui.sync(De,mn(),nr(),Zs(),{centerCx:a,centerCz:o,chunkRadius:Ct+2}),Zp(),Ks.render(ct,Te)}}catch(n){console.error("mind-map frame",n)}requestAnimationFrame(M_)}Ew();requestAnimationFrame(M_);const xm=document.getElementById("tradexList"),ba=document.getElementById("tradexStatus"),gT=document.getElementById("tradexScope"),S_=document.getElementById("tradexCurrency"),w_=document.getElementById("tradexMaxAge");let Ba=null,Vo=null;const Wo=new Set;async function T_(n=!1){return Ba&&!n?Ba:(Vo||(Vo=fetch("/api/tradex/offers").then(e=>{if(!e.ok)throw new Error(`HTTP ${e.status} ${e.statusText}`.trim());return e.json()}).catch(e=>({ok:!1,source:"",newest:null,offers:[],error:String(e)})).then(e=>(Ba=e.ok?e:null,Vo=null,e))),Vo)}function A_(){const n=e_().filter(i=>!i.id.startsWith("pending-"));if(n.length===1){const i=n[0];return{label:i.label||`${i.kind} @ ${i.x} ${i.y} ${i.z}`,containers:n}}if(n.length>1)return{label:`${n.length} selected chests`,containers:n};const e=Pe.filter(i=>!i.ignoreItems),t=Re?et.getAreas().find(i=>i.id===Re):null;if(t){const i=e.filter(r=>Ic(t,r.x,r.y,r.z));return{label:`area “${t.label}” (${i.length} chests)`,containers:i}}return{label:`all storage (${e.length} chests) — select a chest or area to narrow`,containers:e}}function rr(){Bn!=="tradex"&&Bn!=="shop"||rr.queued||(rr.queued=!0,requestAnimationFrame(()=>{rr.queued=!1,Bn==="shop"?qr():Yr()}))}rr.queued=!1;async function Yr(n=!1){var _;Pe.length===0&&ae.listContainers();const e=A_();gT.textContent=e.label,(!Ba||n)&&(ba.textContent="Loading TradeX data…");const t=await T_(n);if(Bn!=="tradex")return;const i=S_.value,r=i==="diamond"?"diamonds":"emeralds";if(!t.ok){ba.className="tradex-status warn",ba.textContent=`TradeX data unavailable: ${t.error??"unknown error"} (${t.source})`,xm.replaceChildren();return}const s=Date.now(),a=t.newest?s-t.newest:1/0,o=a>3*864e5,c=bp(e.containers.flatMap(g=>g.items)),u=Number(w_.value),d=((_=t.crateCost)==null?void 0:_[i])??null,l=lS(c,t.offers,i,{now:s,crateCost:d,...u?{maxAgeMs:u*864e5}:{}}),f=l.reduce((g,p)=>g+p.revenue,0),m=l.reduce((g,p)=>g+(p.revenue-p.asIs),0);ba.className=o?"tradex-status warn":"tradex-status muted",ba.textContent=`${l.length} of ${c.size} item types have ${r} buyers · best plan ≈${Si(f)} ${r}`+(m>.005?` (+${Si(m)} from compacting/decompacting)`:"")+` · crate ${d!=null?Ci(d)+" "+r:"price unknown (counted as free)"} · data ${t.newest?Pc(a)+" old":"empty"}`+(o?" — stale: run `npm run tradex:watch` in merchant-planner":""),xm.replaceChildren(...l.map(g=>vT(g,r,s)))}const xT={plain:"",compacted:"Compacted Item",crate:"Crate"};function Tr(n,e=""){const t=document.createElement("span");return t.className="mc-lore",t.textContent=e+xT[n],t}function vT(n,e,t){const i=document.createElement("div");i.className="craft-row tradex-row"+(n.revenue>0?"":" none");const r=document.createElement("div");r.className="tradex-name",r.append(An(n.itemId)),n.have.compacted&&!n.have.plain&&!n.have.crate&&r.append(Tr("compacted")),n.have.crate&&!n.have.plain&&!n.have.compacted&&r.append(Tr("crate"));const s=document.createElement("div");s.className="num muted tradex-have";const a=[];n.have.plain&&a.push(`${Lr(n.have.plain)}`),n.have.compacted&&a.push(Tr("compacted",`${Lr(n.have.compacted)} × `)),n.have.crate&&a.push(Tr("crate",`${Lr(n.have.crate)} × `)),s.append("have ",...a.flatMap((u,d)=>d?[" + ",u]:[u]));const o=document.createElement("div");o.className="num tradex-price";for(const u of["plain","compacted","crate"]){if(!n.bestPrice[u])continue;const d=document.createElement("div");d.append(`${Ci(n.bestPrice[u])}`),u!=="plain"&&d.append(" ",Tr(u,"per ")),o.append(d)}o.childElementCount||(o.textContent="no stock"),o.title=`best ${e} per unit at an in-stock shop`;const c=document.createElement("div");if(c.className="num revenue",c.textContent=n.revenue>0?`${Si(n.revenue)} ${e}`:"—",c.title=`as-is ${Si(n.asIs)} ${e}`+(n.emptyShops?` · ${n.emptyShops} more shop(s) out of ${e}`:""),i.append(qi(n.itemId),r,s,o,c),n.conversion.kind!=="none"){const u=document.createElement("div");u.className="tradex-hint";const d=Si(n.revenue-n.asIs);u.textContent=n.conversion.kind==="compact"?`Compact ${n.conversion.stacks} stack(s) first: +${d} ${e} (uses ${n.conversion.stacks} crate(s)`+(n.conversion.crateCostKnown?`, ≈${Si(n.conversion.crateCost)} ${e} already deducted)`:", crate price unknown)"):`Decompact ${n.conversion.stacks} stack(s) first: +${d} ${e}`,i.append(u)}if(Wo.has(n.itemId)&&n.stops.length){const u=document.createElement("div");u.className="craft-steps";for(const d of n.stops){const l=document.createElement("div");l.append(`${d.offer.x} ${d.offer.y} ${d.offer.z} · ${d.offer.itemsPerTrade} `),d.offer.variant!=="plain"&&l.append(Tr(d.offer.variant)," "),l.append(`→ ${Si(d.offer.paidPerTrade)} ${e} ×${d.trades} = ${Si(d.paid)} (seen ${Pc(t-d.offer.time)} ago)`),u.append(l)}i.append(u)}return i.onclick=()=>{Wo.has(n.itemId)?Wo.delete(n.itemId):Wo.add(n.itemId),Yr()},i}S_.onchange=()=>void Yr();w_.onchange=()=>void Yr();document.getElementById("tradexReload").onclick=()=>void Yr(!0);const vm=document.getElementById("shopList"),Ea=document.getElementById("shopStatus"),yT=document.getElementById("shopScope"),C_=document.getElementById("shopCurrency"),R_=document.getElementById("shopBasis"),I_=document.getElementById("shopUndercut"),P_=document.getElementById("shopMaxAge"),D_=document.getElementById("shopInStock"),L_=document.getElementById("shopAll"),k_=document.getElementById("shopSearch"),$o=new Set,Wl=300;async function qr(n=!1){Pe.length===0&&ae.listContainers();const e=L_.checked,t=A_();yT.textContent=e?"all market items (held counts from "+t.label+")":t.label,(!Ba||n)&&(Ea.textContent="Loading TradeX data…");const i=await T_(n);if(Bn!=="shop")return;const r=C_.value,s=r==="diamond"?"diamonds":"emeralds";if(!i.ok){Ea.className="tradex-status warn",Ea.textContent=`TradeX data unavailable: ${i.error??"unknown error"} (${i.source})`,vm.replaceChildren();return}const a=Date.now(),o=i.newest?a-i.newest:1/0,c=o>3*864e5,u=Number(P_.value);let d=uS(t.containers.flatMap(p=>p.items),i.offers,i.sellOffers??[],r,{now:a,inStockOnly:D_.checked,allMarket:e,...u?{maxAgeMs:u*864e5}:{}});const l=k_.value.trim().toLowerCase();l&&(d=d.filter(p=>p.itemId.includes(l.replace(/\s+/g,"_"))||An(p.itemId).toLowerCase().includes(l)));const f=d.filter(p=>p.sell||p.buy).length,m=R_.value,_=Number(I_.value)||0;Ea.className=c||!i.sellOffers?"tradex-status warn":"tradex-status muted",Ea.textContent=`${f} of ${d.length} item types have ${s} prices · our price = market ${m==="median"?"median":"average"}`+(_?` ${_>0?"undercut":"raised"} ${Math.abs(_)}%`:"")+` · data ${i.newest?Pc(o)+" old":"empty"}`+(i.sellOffers?"":" — server has no sell offers yet: restart the CivRTS server")+(c?" — stale: run `npm run tradex:watch` in merchant-planner":"")+(d.length>Wl?` · showing first ${Wl}, filter to narrow`:"");const g=document.createElement("div");g.className="shop-cols",g.append(document.createElement("i"),document.createElement("i"),...["have","shops sell at","shops buy at","set our shop"].map(p=>{const h=document.createElement("span");return h.textContent=p,h})),vm.replaceChildren(g,...d.slice(0,Wl).map(p=>bT(p,s,m,_,a)))}function ym(n,e){const t=document.createElement("div");if(t.className="num",!n)return t.textContent="—",t.classList.add("muted"),t;const i=document.createElement("div");i.textContent=`${Ci(n.median)} med`;const r=document.createElement("div");return r.className="muted",r.textContent=`${Ci(n.mean)} avg · ${n.n} shop${n.n===1?"":"s"}`,t.append(i,r),t.title=`${e} per unit · range ${Ci(n.min)} – ${Ci(n.max)} · ${n.inStock} of ${n.n} in stock`,t}function bm(n,e,t,i){const r=n!=null?fS(n):null;if(!r)return null;const s=i==="plain"?"":i==="compacted"?" compacted":" crate",a=`${r.items}${s}`,o=`${r.paid} ${r.paid===1?t.replace(/s$/,""):t}`,c=e==="sell"?`Sell ${a} for ${o}`:`Buy ${a} for ${o}`;return dS(r)?`≈ ${c} (outside 1-stack range, ${Math.round(r.err*100)}% off)`:c}function bT(n,e,t,i,r){const s=`${n.itemId}|${n.variant}`,a=document.createElement("div");a.className="craft-row shop-row"+(n.sell||n.buy?"":" none");const o=document.createElement("div");o.className="tradex-name",o.append(An(n.itemId)),n.variant!=="plain"&&o.append(Tr(n.variant));const c=document.createElement("div");c.className="num muted",c.textContent=n.have?Lr(n.have):"—";const u=document.createElement("div");u.className="num shop-set";const d=Wh(n.sell,t,i,"sell"),l=Wh(n.buy,t,i,"buy"),f=[bm(d,"sell",e,n.variant),bm(l,"buy",e,n.variant)];for(const m of f){if(!m)continue;const _=document.createElement("div");_.textContent=m,u.append(_)}if(u.childElementCount||(u.textContent="no market data"),u.title=(d!=null?`ask ≈${Ci(d)} ${e}/unit`:"")+(d!=null&&l!=null?" · ":"")+(l!=null?`pay ≈${Ci(l)} ${e}/unit`:"")+(d!=null&&l!=null&&l>d?" · buyers pay more than sellers ask: buy from shops, sell to shops":""),a.append(qi(n.itemId),o,c,ym(n.sell,e),ym(n.buy,e),u),$o.has(s)&&(n.sellOffers.length||n.buyOffers.length)){const m=document.createElement("div");m.className="craft-steps";const _=(g,p,h)=>{for(const x of[...p].sort((v,y)=>v.pricePerItem-y.pricePerItem)){const v=document.createElement("div");v.textContent=`${g} ${x.x} ${x.y} ${x.z} · ${h} ${x.itemsPerTrade} for ${Si(x.paidPerTrade)} ${e} (${Ci(x.pricePerItem)} each, ${x.stock} trade${x.stock===1?"":"s"} left, seen ${Pc(r-x.time)} ago)`,m.append(v)}};_("sells",n.sellOffers,"gives"),_("buys",n.buyOffers,"takes"),a.append(m)}return a.onclick=()=>{$o.has(s)?$o.delete(s):$o.add(s),qr()},a}for(const n of[C_,R_,P_,D_,L_])n.onchange=()=>void qr();for(const n of[I_,k_])n.oninput=()=>void qr(),n.addEventListener("keydown",e=>e.stopPropagation());document.getElementById("shopReload").onclick=()=>void qr(!0);export{lp as C,Cc as K,ui as S,Xs as a,Ni as b,xt as c,Zi as d,ta as e,cr as f,Su as g,Tc as h,Fh as i,us as l,Cu as r,lM as w,MT as z};
