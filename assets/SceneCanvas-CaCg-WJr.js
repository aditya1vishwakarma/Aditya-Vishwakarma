import{r as P,S as J,T as ce,M as Gt,W as We,D as ee,P as xa,C as Ja,a as en,E as he,b as ae,L as Me,F as ve,j as Y,B as Ct,I as qe,c as jo}from"./index-C7XMLmot.js";import{V as y,S as Wo,Q as at,O as _t,a as N,P as Rt,M as Ye,T as Xe,R as tn,b as on,u as B,c as fe,d as E,B as gt,e as Qe,F as Se,I as xt,f as re,g as yt,D as ya,h as an,U as wa,N as jt,L as no,C as nn,i as go,j as Wt,k as ba,l as sn,m as pt,n as rn,o as xe,p as ln,q as Ve,r as xo,Z as yo,s as wo,t as bo,v as So,w as cn,x as un,y as hn,W as so,z as Sa,A as Mo,E as dn,G as fn,H as mn,J as pn,K as vn,X as Ho,Y as gn}from"./react-three-fiber.esm-D7hYP6Uo.js";function io(){return io=Object.assign?Object.assign.bind():function(t){for(var o=1;o<arguments.length;o++){var a=arguments[o];for(var e in a)({}).hasOwnProperty.call(a,e)&&(t[e]=a[e])}return t},io.apply(null,arguments)}var xn=Object.defineProperty,yn=(t,o,a)=>o in t?xn(t,o,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[o]=a,wn=(t,o,a)=>(yn(t,o+"",a),a);class bn{constructor(){wn(this,"_listeners")}addEventListener(o,a){this._listeners===void 0&&(this._listeners={});const e=this._listeners;e[o]===void 0&&(e[o]=[]),e[o].indexOf(a)===-1&&e[o].push(a)}hasEventListener(o,a){if(this._listeners===void 0)return!1;const e=this._listeners;return e[o]!==void 0&&e[o].indexOf(a)!==-1}removeEventListener(o,a){if(this._listeners===void 0)return;const n=this._listeners[o];if(n!==void 0){const s=n.indexOf(a);s!==-1&&n.splice(s,1)}}dispatchEvent(o){if(this._listeners===void 0)return;const e=this._listeners[o.type];if(e!==void 0){o.target=this;const n=e.slice(0);for(let s=0,r=n.length;s<r;s++)n[s].call(this,o);o.target=null}}}var Sn=Object.defineProperty,Mn=(t,o,a)=>o in t?Sn(t,o,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[o]=a,D=(t,o,a)=>(Mn(t,typeof o!="symbol"?o+"":o,a),a);const kt=new tn,$o=new on,kn=Math.cos(70*(Math.PI/180)),Uo=(t,o)=>(t%o+o)%o;let Tn=class extends bn{constructor(o,a){super(),D(this,"object"),D(this,"domElement"),D(this,"enabled",!0),D(this,"target",new y),D(this,"minDistance",0),D(this,"maxDistance",1/0),D(this,"minZoom",0),D(this,"maxZoom",1/0),D(this,"minPolarAngle",0),D(this,"maxPolarAngle",Math.PI),D(this,"minAzimuthAngle",-1/0),D(this,"maxAzimuthAngle",1/0),D(this,"enableDamping",!1),D(this,"dampingFactor",.05),D(this,"enableZoom",!0),D(this,"zoomSpeed",1),D(this,"enableRotate",!0),D(this,"rotateSpeed",1),D(this,"enablePan",!0),D(this,"panSpeed",1),D(this,"screenSpacePanning",!0),D(this,"keyPanSpeed",7),D(this,"zoomToCursor",!1),D(this,"autoRotate",!1),D(this,"autoRotateSpeed",2),D(this,"reverseOrbit",!1),D(this,"reverseHorizontalOrbit",!1),D(this,"reverseVerticalOrbit",!1),D(this,"keys",{LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"}),D(this,"mouseButtons",{LEFT:Ye.ROTATE,MIDDLE:Ye.DOLLY,RIGHT:Ye.PAN}),D(this,"touches",{ONE:Xe.ROTATE,TWO:Xe.DOLLY_PAN}),D(this,"target0"),D(this,"position0"),D(this,"zoom0"),D(this,"_domElementKeyEvents",null),D(this,"getPolarAngle"),D(this,"getAzimuthalAngle"),D(this,"setPolarAngle"),D(this,"setAzimuthalAngle"),D(this,"getDistance"),D(this,"getZoomScale"),D(this,"listenToKeyEvents"),D(this,"stopListenToKeyEvents"),D(this,"saveState"),D(this,"reset"),D(this,"update"),D(this,"connect"),D(this,"dispose"),D(this,"dollyIn"),D(this,"dollyOut"),D(this,"getScale"),D(this,"setScale"),this.object=o,this.domElement=a,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>f.phi,this.getAzimuthalAngle=()=>f.theta,this.setPolarAngle=c=>{let S=Uo(c,2*Math.PI),F=f.phi;F<0&&(F+=2*Math.PI),S<0&&(S+=2*Math.PI);let W=Math.abs(S-F);2*Math.PI-W<W&&(S<F?S+=2*Math.PI:F+=2*Math.PI),p.phi=S-F,e.update()},this.setAzimuthalAngle=c=>{let S=Uo(c,2*Math.PI),F=f.theta;F<0&&(F+=2*Math.PI),S<0&&(S+=2*Math.PI);let W=Math.abs(S-F);2*Math.PI-W<W&&(S<F?S+=2*Math.PI:F+=2*Math.PI),p.theta=S-F,e.update()},this.getDistance=()=>e.object.position.distanceTo(e.target),this.listenToKeyEvents=c=>{c.addEventListener("keydown",Ut),this._domElementKeyEvents=c},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener("keydown",Ut),this._domElementKeyEvents=null},this.saveState=()=>{e.target0.copy(e.target),e.position0.copy(e.object.position),e.zoom0=e.object.zoom},this.reset=()=>{e.target.copy(e.target0),e.object.position.copy(e.position0),e.object.zoom=e.zoom0,e.object.updateProjectionMatrix(),e.dispatchEvent(n),e.update(),l=i.NONE},this.update=(()=>{const c=new y,S=new y(0,1,0),F=new at().setFromUnitVectors(o.up,S),W=F.clone().invert(),ie=new y,Ee=new at,Ge=2*Math.PI;return function(){const No=e.object.position;F.setFromUnitVectors(o.up,S),W.copy(F).invert(),c.copy(No).sub(e.target),c.applyQuaternion(F),f.setFromVector3(c),e.autoRotate&&l===i.NONE&&Z(H()),e.enableDamping?(f.theta+=p.theta*e.dampingFactor,f.phi+=p.phi*e.dampingFactor):(f.theta+=p.theta,f.phi+=p.phi);let Pe=e.minAzimuthAngle,Fe=e.maxAzimuthAngle;isFinite(Pe)&&isFinite(Fe)&&(Pe<-Math.PI?Pe+=Ge:Pe>Math.PI&&(Pe-=Ge),Fe<-Math.PI?Fe+=Ge:Fe>Math.PI&&(Fe-=Ge),Pe<=Fe?f.theta=Math.max(Pe,Math.min(Fe,f.theta)):f.theta=f.theta>(Pe+Fe)/2?Math.max(Pe,f.theta):Math.min(Fe,f.theta)),f.phi=Math.max(e.minPolarAngle,Math.min(e.maxPolarAngle,f.phi)),f.makeSafe(),e.enableDamping===!0?e.target.addScaledVector(m,e.dampingFactor):e.target.add(m),e.zoomToCursor&&M||e.object.isOrthographicCamera?f.radius=ne(f.radius):f.radius=ne(f.radius*x),c.setFromSpherical(f),c.applyQuaternion(W),No.copy(e.target).add(c),e.object.matrixAutoUpdate||e.object.updateMatrix(),e.object.lookAt(e.target),e.enableDamping===!0?(p.theta*=1-e.dampingFactor,p.phi*=1-e.dampingFactor,m.multiplyScalar(1-e.dampingFactor)):(p.set(0,0,0),m.set(0,0,0));let it=!1;if(e.zoomToCursor&&M){let rt=null;if(e.object instanceof Rt&&e.object.isPerspectiveCamera){const lt=c.length();rt=ne(lt*x);const Mt=lt-rt;e.object.position.addScaledVector(G,Mt),e.object.updateMatrixWorld()}else if(e.object.isOrthographicCamera){const lt=new y(R.x,R.y,0);lt.unproject(e.object),e.object.zoom=Math.max(e.minZoom,Math.min(e.maxZoom,e.object.zoom/x)),e.object.updateProjectionMatrix(),it=!0;const Mt=new y(R.x,R.y,0);Mt.unproject(e.object),e.object.position.sub(Mt).add(lt),e.object.updateMatrixWorld(),rt=c.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),e.zoomToCursor=!1;rt!==null&&(e.screenSpacePanning?e.target.set(0,0,-1).transformDirection(e.object.matrix).multiplyScalar(rt).add(e.object.position):(kt.origin.copy(e.object.position),kt.direction.set(0,0,-1).transformDirection(e.object.matrix),Math.abs(e.object.up.dot(kt.direction))<kn?o.lookAt(e.target):($o.setFromNormalAndCoplanarPoint(e.object.up,e.target),kt.intersectPlane($o,e.target))))}else e.object instanceof _t&&e.object.isOrthographicCamera&&(it=x!==1,it&&(e.object.zoom=Math.max(e.minZoom,Math.min(e.maxZoom,e.object.zoom/x)),e.object.updateProjectionMatrix()));return x=1,M=!1,it||ie.distanceToSquared(e.object.position)>d||8*(1-Ee.dot(e.object.quaternion))>d?(e.dispatchEvent(n),ie.copy(e.object.position),Ee.copy(e.object.quaternion),it=!1,!0):!1}})(),this.connect=c=>{e.domElement=c,e.domElement.style.touchAction="none",e.domElement.addEventListener("contextmenu",Go),e.domElement.addEventListener("pointerdown",Ro),e.domElement.addEventListener("pointercancel",st),e.domElement.addEventListener("wheel",Oo)},this.dispose=()=>{var c,S,F,W,ie,Ee;e.domElement&&(e.domElement.style.touchAction="auto"),(c=e.domElement)==null||c.removeEventListener("contextmenu",Go),(S=e.domElement)==null||S.removeEventListener("pointerdown",Ro),(F=e.domElement)==null||F.removeEventListener("pointercancel",st),(W=e.domElement)==null||W.removeEventListener("wheel",Oo),(ie=e.domElement)==null||ie.ownerDocument.removeEventListener("pointermove",$t),(Ee=e.domElement)==null||Ee.ownerDocument.removeEventListener("pointerup",st),e._domElementKeyEvents!==null&&e._domElementKeyEvents.removeEventListener("keydown",Ut)};const e=this,n={type:"change"},s={type:"start"},r={type:"end"},i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let l=i.NONE;const d=1e-6,f=new Wo,p=new Wo;let x=1;const m=new y,h=new N,v=new N,g=new N,w=new N,u=new N,b=new N,A=new N,L=new N,k=new N,G=new y,R=new N;let M=!1;const z=[],O={};function H(){return 2*Math.PI/60/60*e.autoRotateSpeed}function U(){return Math.pow(.95,e.zoomSpeed)}function Z(c){e.reverseOrbit||e.reverseHorizontalOrbit?p.theta+=c:p.theta-=c}function I(c){e.reverseOrbit||e.reverseVerticalOrbit?p.phi+=c:p.phi-=c}const T=(()=>{const c=new y;return function(F,W){c.setFromMatrixColumn(W,0),c.multiplyScalar(-F),m.add(c)}})(),C=(()=>{const c=new y;return function(F,W){e.screenSpacePanning===!0?c.setFromMatrixColumn(W,1):(c.setFromMatrixColumn(W,0),c.crossVectors(e.object.up,c)),c.multiplyScalar(F),m.add(c)}})(),_=(()=>{const c=new y;return function(F,W){const ie=e.domElement;if(ie&&e.object instanceof Rt&&e.object.isPerspectiveCamera){const Ee=e.object.position;c.copy(Ee).sub(e.target);let Ge=c.length();Ge*=Math.tan(e.object.fov/2*Math.PI/180),T(2*F*Ge/ie.clientHeight,e.object.matrix),C(2*W*Ge/ie.clientHeight,e.object.matrix)}else ie&&e.object instanceof _t&&e.object.isOrthographicCamera?(T(F*(e.object.right-e.object.left)/e.object.zoom/ie.clientWidth,e.object.matrix),C(W*(e.object.top-e.object.bottom)/e.object.zoom/ie.clientHeight,e.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),e.enablePan=!1)}})();function j(c){e.object instanceof Rt&&e.object.isPerspectiveCamera||e.object instanceof _t&&e.object.isOrthographicCamera?x=c:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),e.enableZoom=!1)}function q(c){j(x/c)}function K(c){j(x*c)}function me(c){if(!e.zoomToCursor||!e.domElement)return;M=!0;const S=e.domElement.getBoundingClientRect(),F=c.clientX-S.left,W=c.clientY-S.top,ie=S.width,Ee=S.height;R.x=F/ie*2-1,R.y=-(W/Ee)*2+1,G.set(R.x,R.y,1).unproject(e.object).sub(e.object.position).normalize()}function ne(c){return Math.max(e.minDistance,Math.min(e.maxDistance,c))}function le(c){h.set(c.clientX,c.clientY)}function se(c){me(c),A.set(c.clientX,c.clientY)}function Q(c){w.set(c.clientX,c.clientY)}function ye(c){v.set(c.clientX,c.clientY),g.subVectors(v,h).multiplyScalar(e.rotateSpeed);const S=e.domElement;S&&(Z(2*Math.PI*g.x/S.clientHeight),I(2*Math.PI*g.y/S.clientHeight)),h.copy(v),e.update()}function Oe(c){L.set(c.clientX,c.clientY),k.subVectors(L,A),k.y>0?q(U()):k.y<0&&K(U()),A.copy(L),e.update()}function te(c){u.set(c.clientX,c.clientY),b.subVectors(u,w).multiplyScalar(e.panSpeed),_(b.x,b.y),w.copy(u),e.update()}function pe(c){me(c),c.deltaY<0?K(U()):c.deltaY>0&&q(U()),e.update()}function De(c){let S=!1;switch(c.code){case e.keys.UP:_(0,e.keyPanSpeed),S=!0;break;case e.keys.BOTTOM:_(0,-e.keyPanSpeed),S=!0;break;case e.keys.LEFT:_(e.keyPanSpeed,0),S=!0;break;case e.keys.RIGHT:_(-e.keyPanSpeed,0),S=!0;break}S&&(c.preventDefault(),e.update())}function bt(){if(z.length==1)h.set(z[0].pageX,z[0].pageY);else{const c=.5*(z[0].pageX+z[1].pageX),S=.5*(z[0].pageY+z[1].pageY);h.set(c,S)}}function we(){if(z.length==1)w.set(z[0].pageX,z[0].pageY);else{const c=.5*(z[0].pageX+z[1].pageX),S=.5*(z[0].pageY+z[1].pageY);w.set(c,S)}}function je(){const c=z[0].pageX-z[1].pageX,S=z[0].pageY-z[1].pageY,F=Math.sqrt(c*c+S*S);A.set(0,F)}function St(){e.enableZoom&&je(),e.enablePan&&we()}function Ua(){e.enableZoom&&je(),e.enableRotate&&bt()}function Fo(c){if(z.length==1)v.set(c.pageX,c.pageY);else{const F=Bt(c),W=.5*(c.pageX+F.x),ie=.5*(c.pageY+F.y);v.set(W,ie)}g.subVectors(v,h).multiplyScalar(e.rotateSpeed);const S=e.domElement;S&&(Z(2*Math.PI*g.x/S.clientHeight),I(2*Math.PI*g.y/S.clientHeight)),h.copy(v)}function Co(c){if(z.length==1)u.set(c.pageX,c.pageY);else{const S=Bt(c),F=.5*(c.pageX+S.x),W=.5*(c.pageY+S.y);u.set(F,W)}b.subVectors(u,w).multiplyScalar(e.panSpeed),_(b.x,b.y),w.copy(u)}function _o(c){const S=Bt(c),F=c.pageX-S.x,W=c.pageY-S.y,ie=Math.sqrt(F*F+W*W);L.set(0,ie),k.set(0,Math.pow(L.y/A.y,e.zoomSpeed)),q(k.y),A.copy(L)}function Ba(c){e.enableZoom&&_o(c),e.enablePan&&Co(c)}function Va(c){e.enableZoom&&_o(c),e.enableRotate&&Fo(c)}function Ro(c){var S,F;e.enabled!==!1&&(z.length===0&&((S=e.domElement)==null||S.ownerDocument.addEventListener("pointermove",$t),(F=e.domElement)==null||F.ownerDocument.addEventListener("pointerup",st)),Za(c),c.pointerType==="touch"?Xa(c):qa(c))}function $t(c){e.enabled!==!1&&(c.pointerType==="touch"?Ka(c):Ya(c))}function st(c){var S,F,W;Qa(c),z.length===0&&((S=e.domElement)==null||S.releasePointerCapture(c.pointerId),(F=e.domElement)==null||F.ownerDocument.removeEventListener("pointermove",$t),(W=e.domElement)==null||W.ownerDocument.removeEventListener("pointerup",st)),e.dispatchEvent(r),l=i.NONE}function qa(c){let S;switch(c.button){case 0:S=e.mouseButtons.LEFT;break;case 1:S=e.mouseButtons.MIDDLE;break;case 2:S=e.mouseButtons.RIGHT;break;default:S=-1}switch(S){case Ye.DOLLY:if(e.enableZoom===!1)return;se(c),l=i.DOLLY;break;case Ye.ROTATE:if(c.ctrlKey||c.metaKey||c.shiftKey){if(e.enablePan===!1)return;Q(c),l=i.PAN}else{if(e.enableRotate===!1)return;le(c),l=i.ROTATE}break;case Ye.PAN:if(c.ctrlKey||c.metaKey||c.shiftKey){if(e.enableRotate===!1)return;le(c),l=i.ROTATE}else{if(e.enablePan===!1)return;Q(c),l=i.PAN}break;default:l=i.NONE}l!==i.NONE&&e.dispatchEvent(s)}function Ya(c){if(e.enabled!==!1)switch(l){case i.ROTATE:if(e.enableRotate===!1)return;ye(c);break;case i.DOLLY:if(e.enableZoom===!1)return;Oe(c);break;case i.PAN:if(e.enablePan===!1)return;te(c);break}}function Oo(c){e.enabled===!1||e.enableZoom===!1||l!==i.NONE&&l!==i.ROTATE||(c.preventDefault(),e.dispatchEvent(s),pe(c),e.dispatchEvent(r))}function Ut(c){e.enabled===!1||e.enablePan===!1||De(c)}function Xa(c){switch(Io(c),z.length){case 1:switch(e.touches.ONE){case Xe.ROTATE:if(e.enableRotate===!1)return;bt(),l=i.TOUCH_ROTATE;break;case Xe.PAN:if(e.enablePan===!1)return;we(),l=i.TOUCH_PAN;break;default:l=i.NONE}break;case 2:switch(e.touches.TWO){case Xe.DOLLY_PAN:if(e.enableZoom===!1&&e.enablePan===!1)return;St(),l=i.TOUCH_DOLLY_PAN;break;case Xe.DOLLY_ROTATE:if(e.enableZoom===!1&&e.enableRotate===!1)return;Ua(),l=i.TOUCH_DOLLY_ROTATE;break;default:l=i.NONE}break;default:l=i.NONE}l!==i.NONE&&e.dispatchEvent(s)}function Ka(c){switch(Io(c),l){case i.TOUCH_ROTATE:if(e.enableRotate===!1)return;Fo(c),e.update();break;case i.TOUCH_PAN:if(e.enablePan===!1)return;Co(c),e.update();break;case i.TOUCH_DOLLY_PAN:if(e.enableZoom===!1&&e.enablePan===!1)return;Ba(c),e.update();break;case i.TOUCH_DOLLY_ROTATE:if(e.enableZoom===!1&&e.enableRotate===!1)return;Va(c),e.update();break;default:l=i.NONE}}function Go(c){e.enabled!==!1&&c.preventDefault()}function Za(c){z.push(c)}function Qa(c){delete O[c.pointerId];for(let S=0;S<z.length;S++)if(z[S].pointerId==c.pointerId){z.splice(S,1);return}}function Io(c){let S=O[c.pointerId];S===void 0&&(S=new N,O[c.pointerId]=S),S.set(c.pageX,c.pageY)}function Bt(c){const S=c.pointerId===z[0].pointerId?z[1]:z[0];return O[S.pointerId]}this.dollyIn=(c=U())=>{K(c),e.update()},this.dollyOut=(c=U())=>{q(c),e.update()},this.getScale=()=>x,this.setScale=c=>{j(c),e.update()},this.getZoomScale=()=>U(),a!==void 0&&this.connect(a),this.update()}};const Ln=P.forwardRef(({makeDefault:t,camera:o,regress:a,domElement:e,enableDamping:n=!0,keyEvents:s=!1,onChange:r,onStart:i,onEnd:l,...d},f)=>{const p=B(k=>k.invalidate),x=B(k=>k.camera),m=B(k=>k.gl),h=B(k=>k.events),v=B(k=>k.setEvents),g=B(k=>k.set),w=B(k=>k.get),u=B(k=>k.performance),b=o||x,A=e||h.connected||m.domElement,L=P.useMemo(()=>new Tn(b),[b]);return fe(()=>{L.enabled&&L.update()},-1),P.useEffect(()=>(s&&L.connect(s===!0?A:s),L.connect(A),()=>void L.dispose()),[s,A,a,L,p]),P.useEffect(()=>{const k=M=>{p(),a&&u.regress(),r&&r(M)},G=M=>{i&&i(M)},R=M=>{l&&l(M)};return L.addEventListener("change",k),L.addEventListener("start",G),L.addEventListener("end",R),()=>{L.removeEventListener("start",G),L.removeEventListener("end",R),L.removeEventListener("change",k)}},[r,i,l,L,p,v]),P.useEffect(()=>{if(t){const k=w().controls;return g({controls:L}),()=>g({controls:k})}},[t,L]),P.createElement("primitive",io({ref:f,object:L,enableDamping:n},d))}),An={uniforms:{resolution:{value:new N(1/1024,1/512)}},fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},X=new y(...J.position),ko=new y(...J.target),$=new y().subVectors(ko,X).setY(0).normalize(),Ht=E.radToDeg(Math.atan2($.x,-$.z)),Ce={apex:X.clone().addScaledVector($,-16),spread:72,reach:340},It=(t,o,a=0)=>{const e=t-Ce.apex.x,n=o-Ce.apex.z,s=e*$.x+n*$.z,r=Math.abs(e*$.z-n*$.x);return s>0&&Math.atan2(r,s)<E.degToRad(Ce.spread+a)},Vt=(t,o,a,e)=>{const n=(t/a)**2+(o/e)**2;return n>=1?0:(1-n)*(1-n)},Ma=(t,o)=>3.3*Vt(t-2.5,o+.5,17,13)+7.5*Vt(t-22,o+52,28,20)+13*Vt(t-72,o+62,42,32)+.25*Math.sin(t*.11+1.3)*Math.sin(o*.09+.4),zn=Ma(0,0),ue=(t,o)=>Ma(t,o)-zn,vt=(t,o,a=new y)=>{const n=ue(t+.05,o)-ue(t-.05,o),s=ue(t,o+.05)-ue(t,o-.05);return a.set(-n,2*.05,-s).normalize()};function Dn(){const e=Math.atan2($.x,$.z),n=E.degToRad(Ce.spread),s=new Float32Array(14647*3),r=new Float32Array(s.length),i=new y;let l=0;for(let x=0;x<=150;x++){const m=4*Math.pow(Ce.reach/4,x/150);for(let h=0;h<=96;h++){const v=e+(h/96*2-1)*n,g=Ce.apex.x+Math.sin(v)*m,w=Ce.apex.z+Math.cos(v)*m;s[l]=g,s[l+1]=ue(g,w),s[l+2]=w,vt(g,w,i),r[l]=i.x,r[l+1]=i.y,r[l+2]=i.z,l+=3}}const d=(()=>{const x=h=>new y(s[h*3],0,s[h*3+2]),m=x(0);return new y().crossVectors(x(97).sub(m),x(1).sub(m)).y>0})(),f=[];for(let x=0;x<150;x++)for(let m=0;m<96;m++){const h=x*97+m,v=h+96+1;d?f.push(h,v,h+1,h+1,v,v+1):f.push(h,h+1,v,h+1,v+1,v)}const p=new gt;return p.setAttribute("position",new Qe(s,3)),p.setAttribute("normal",new Qe(r,3)),p.setIndex(f),p.computeBoundingSphere(),p}const Je={x:8,z:0},To=240,ka=420;function Bo(t,o){const e=E.degToRad(Ht),n=E.degToRad(110),s=[];for(let l=0;l<=240;l++){const d=e+(l/240*2-1)*n,f=Je.x+t*Math.sin(d),p=Je.z-t*Math.cos(d);s.push(f,-40,p,f,o(d),p)}const r=[];for(let l=0;l<240;l++){const d=l*2;r.push(d,d+2,d+1,d+1,d+2,d+3)}const i=new gt;return i.setAttribute("position",new Se(s,3)),i.setIndex(r),i.computeBoundingSphere(),i}const Ta=t=>{const o=t*To,a=-.8+2.1*Math.sin(t*3+1.1)+1.3*Math.sin(t*8+2.3),e=Math.max(0,Math.sin(o*.9)*Math.sin(o*.37+1))*1.2+Math.abs(Math.sin(o*2.3))*.45;return a+e*(.5+.5*Math.sin(t*12))},La=t=>6.2+3.7*Math.sin(t*3+.4)+2.5*Math.sin(t*8+2),ke=t=>()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},En=126,ro=new y(0,1,0),dt=Math.PI*2,He=new y,Vo=(t,o,a)=>{const e=1-o;return a.set(0,0,0).addScaledVector(t.a,e*e).addScaledVector(t.c,2*e*o).addScaledVector(t.b,o*o)},qo=(t,o,a)=>a.subVectors(t.c,t.a).multiplyScalar(2*(1-o)).addScaledVector(He.subVectors(t.b,t.c),2*o).normalize(),ct=(t,o,a)=>t.clone().lerp(o,.5).addScaledVector(ro,t.distanceTo(o)*a),Pn=(t,o)=>{const a=1-E.smoothstep(o,-.3,.95),e=Math.pow(.5+.5*Math.cos(5*t+.7),3);return 1+a*a*(.35+.8*e)};class Fn{constructor(){this.positions=[],this.normals=[],this.bark=[],this.girth=[],this.index=[]}add(o){const a=this.positions.length/3,e=new y,n=new y,s=new y,r=new y,i=new y,l=new y;qo(o,0,s),r.set(0,1,0),Math.abs(s.y)>.9&&r.set(1,0,0),Vo(o,0,n);let d=0;for(let p=0;p<=o.rings;p++){const x=o.flare?Math.pow(p/o.rings,1.35):p/o.rings;Vo(o,x,e),qo(o,x,s),d+=e.distanceTo(n),n.copy(e),r.addScaledVector(s,-r.dot(s)).normalize(),i.crossVectors(s,r);const m=E.lerp(o.r0,o.r1,Math.pow(x,.85));for(let h=0;h<=o.sides;h++){const v=h/o.sides*dt;l.copy(r).multiplyScalar(Math.cos(v)).addScaledVector(i,Math.sin(v));const g=m*(o.flare?Pn(v,e.y):1);this.positions.push(e.x+l.x*g,e.y+l.y*g,e.z+l.z*g),this.normals.push(l.x,l.y,l.z),o.girth?this.girth.push(l.x*g,l.y*g,l.z*g):this.girth.push(0,0,0),this.bark.push(d,h/o.sides)}}const f=o.sides+1;for(let p=0;p<o.rings;p++)for(let x=0;x<o.sides;x++){const m=a+p*f+x,h=m+f;this.index.push(m,m+1,h,m+1,h+1,h)}}build(){const o=new gt;return o.setAttribute("position",new Se(this.positions,3)),o.setAttribute("normal",new Se(this.normals,3)),o.setAttribute("aBark",new Se(this.bark,2)),o.setAttribute("aGirth",new Se(this.girth,3)),o.setIndex(this.index),o.computeBoundingSphere(),o}}function Cn(t=ce.seed){const o=ke(t),a=(T,C)=>T+(C-T)*o(),e=new y(...ce.crownCentre),n=new y(...ce.crownRadii),s=[],r=(T,C,_,j)=>{const q=Math.sqrt(1-T*T),K=new y(Math.cos(C)*q*n.x,T*n.y,Math.sin(C)*q*n.z).multiplyScalar(_).add(e);K.x+=a(-.3,.3),K.y+=a(-.25,.25),K.z+=a(-.3,.3),s.push({centre:K,radius:a(...ce.lobeRadius)*j})};r(1,0,.66,.98);for(let T=0;T<5;T++)r(.55,T/5*dt+a(-.25,.25),.75,.97);for(let T=0;T<6;T++)r(-.02,(T+.5)/6*dt+a(-.2,.2),.88,1.04);for(let T=0;T<4;T++)r(-.58,(T+.25)/4*dt+a(-.25,.25),.74,.94);if(s.length>Gt)throw new Error(`maple: ${s.length} lobes, shaders hold ${Gt}`);const i=[];s.forEach((T,C)=>{const _=new y().subVectors(T.centre,e).normalize(),j=Math.max(3,Math.round(ce.clumpsPerLobe*(T.radius/1.9)**2));for(let q=0;q<j;q++){const K=1-2*(q+.5)/j,me=Math.sqrt(1-K*K),ne=q*2.39996+C*1.3+a(-.3,.3),le=new y(Math.cos(ne)*me,K,Math.sin(ne)*me);if(le.dot(_)<-.35)continue;const se=T.centre.clone().addScaledVector(le.multiply(He.set(1,.82,1)),T.radius*a(.55,.7));s.some((Q,ye)=>ye!==C&&se.distanceTo(Q.centre)<Q.radius*.7)||i.length<En&&i.push({centre:se,radius:T.radius*ce.clumpRadius*a(.85,1.15)})}});const l=new Fn,d=new y(-.1,ce.forkY,.05),f=ce.trunkRadius*.72;l.add({a:new y(0,-.6,0),c:new y(.14,1.2,-.04),b:d.clone().add(new y(-.03,.35,0)),r0:ce.trunkRadius,r1:f*.82,rings:24,sides:14,flare:!0,girth:!0});const p=d.clone().add(new y(0,-.3,0)),x=(T,C,_)=>{for(let j=0;j<_;j++){const q=new y(a(-1,1),a(-.4,1),a(-1,1)).normalize().add(He.subVectors(C.centre,d).setY(0).normalize().multiplyScalar(.6)).normalize(),K=C.centre.clone().addScaledVector(q,C.radius*a(.6,.85));l.add({a:T,c:ct(T,K,.08),b:K,r0:.028,r1:.009,rings:5,sides:5})}},m=(T,C,_)=>{const j=_.centre.clone().addScaledVector(He.subVectors(_.centre,T).normalize(),_.radius*.1);l.add({a:T,c:ct(T,j,.12),b:j,r0:C,r1:.03,rings:8,sides:7}),x(j,_,4)},h=s[0],v=s.slice(1).sort((T,C)=>Math.atan2(T.centre.z-d.z,T.centre.x-d.x)-Math.atan2(C.centre.z-d.z,C.centre.x-d.x)),g=[];let w=0;for(const T of[3,3,3,3,3])g.push(v.slice(w,w+T)),w+=T;const u=g.map(T=>T.reduce((C,_)=>C.add(_.centre),new y).divideScalar(T.length)),b=[[0,1],[2,3],[4]];b.forEach((T,C)=>{const _=C===b.length-1,j=T.reduce((se,Q)=>se+g[Q].length,0)+(_?1:0),q=T.reduce((se,Q)=>se.add(u[Q]),new y).divideScalar(T.length),K=d.clone().lerp(q,.22).addScaledVector(ro,.75+.25*C),me=f*Math.pow(j/(s.length-1),.4)*1.05,ne=me*.8;l.add({a:p,c:ct(p,K,.05),b:K,r0:me,r1:ne,rings:9,sides:11,girth:!0});const le=K.clone().addScaledVector(He.subVectors(K,p).normalize(),-.18);T.forEach(se=>{const Q=g[se],ye=d.clone().lerp(u[se],.6).addScaledVector(ro,.15),Oe=ne*Math.pow(Q.length/j,.4),te=Oe*.62;l.add({a:le,c:ct(le,ye,.06),b:ye,r0:Oe,r1:te,rings:10,sides:9});const pe=te*.85*Math.pow(1/Q.length,.3);Q.forEach(De=>m(ye,pe,De))}),_&&(l.add({a:le,c:ct(le,h.centre,.04),b:h.centre.clone(),r0:ne*.75,r1:.05,rings:12,sides:9}),x(h.centre,h,4))});const A=[],L=[],k=[],G=[],R=[],M=new y,z=new y,O=new y,H=new y,U=e.y-n.y,Z=e.y+n.y+.8;s.forEach((T,C)=>{const _=Math.round(ce.cardsPerLobe*(T.radius/1.65)**2);for(let j=0;j<_;j++){const q=new y(a(-1,1),a(-1,1),a(-1,1));if(q.lengthSq()>1||q.lengthSq()<1e-4){j--;continue}q.normalize();const K=T.radius*(.55+.49*Math.pow(o(),.25));M.copy(q).multiplyScalar(K).multiply(He.set(1,.82,1)).add(T.centre);let me=!1,ne=1/0;if(s.forEach((we,je)=>{const St=M.distanceTo(we.centre);je!==C&&St<we.radius*.62&&(me=!0),ne=Math.min(ne,St-we.radius)}),me)continue;let le=0,se=1/0;for(let we=0;we<i.length;we++){const je=M.distanceTo(i[we].centre)/i[we].radius;je<se&&(se=je,le=we)}z.subVectors(M,T.centre).normalize(),O.subVectors(M,e).divide(He.copy(n).multiply(n)).normalize(),H.subVectors(M,i[le].centre).normalize();const Q=H.multiplyScalar(.5).addScaledVector(z,.3).addScaledVector(O,.2).normalize(),ye=E.smoothstep(ne,-.9,.05),Oe=E.smoothstep(M.y,U,Z),te=ye*(.62+.38*Oe)*(.78+.22*E.smoothstep(se,.35,1));A.push(M.x,M.y,M.z),L.push(Q.x,Q.y,Q.z);const pe=o()<.45?o()<.5?0:3:o()<.5?1:2,[De,bt]=pe===0||pe===3?ce.cardSize.lone:ce.cardSize.spray;k.push(a(De,bt),o()*dt,o(),pe),G.push(te,C,le),z.x>.45&&M.z>-.3&&ye>.8&&M.y>3.4&&M.y<7.2&&R.push(M.clone())}}),R.sort((T,C)=>C.x-T.x),R.length=Math.max(1,Math.ceil(R.length*.3));const I=new xt;return I.setAttribute("position",new Se([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),I.setIndex([0,1,2,0,2,3]),I.setAttribute("aCenter",new re(new Float32Array(A),3)),I.setAttribute("aNormal",new re(new Float32Array(L),3)),I.setAttribute("aLeaf",new re(new Float32Array(k),4)),I.setAttribute("aShade",new re(new Float32Array(G),3)),I.instanceCount=A.length/3,I.boundingSphere=new yt(e.clone(),8),{wood:l.build(),leaves:I,lobes:s,loose:R}}const lo=(t,o)=>{const a=E.degToRad(t),e=new y(-$.z,0,$.x);return new N(X.x+($.x*Math.cos(a)+e.x*Math.sin(a))*o,X.z+($.z*Math.cos(a)+e.z*Math.sin(a))*o)},Aa=t=>{const o=new go(t);return o.colorSpace=jt,o.minFilter=Wt,o.anisotropy=4,o.needsUpdate=!0,o},ze={width:256,height:64,tiles:4},_n=40,Yo=140,Rn=240;function On(t,o,a,e,n,s){const r=11+Math.floor(s()*4),i=s()*Math.PI;for(let l=0;l<r;l++){const d=i+l/r*Math.PI*2,f=e*(.88+.24*s());t.save(),t.translate(o,a),t.scale(1,n),t.rotate(d);const p=t.createLinearGradient(0,0,f,0);p.addColorStop(0,`rgb(190, ${Yo}, 0)`),p.addColorStop(1,`rgb(255, ${Yo}, 0)`),t.fillStyle=p,t.beginPath(),t.ellipse(f*.55,0,f*.5,e*.17,0,0,Math.PI*2),t.fill(),t.restore()}t.fillStyle=`rgb(230, ${Rn}, 0)`,t.beginPath(),t.ellipse(o,a,e*.32,e*.32*n,0,0,Math.PI*2),t.fill()}function Gn(){const t=document.createElement("canvas");t.width=ze.width,t.height=ze.height;const o=t.getContext("2d"),a=ke(31),e=ze.width/ze.tiles,n=ze.height,s=(i,l,d)=>{o.strokeStyle=`rgb(150, ${_n}, 0)`,o.lineWidth=2.2,o.lineCap="round",o.beginPath(),o.moveTo(i,n),o.quadraticCurveTo(i+d*.4,(n+l)/2,i+d,l),o.stroke()},r=(i,l,d,f,p,x)=>{const m=i*e+l*e;s(m,d,x),On(o,m+x,d,f,p,a)};return r(0,.5,n*.36,e*.3,1,0),r(1,.5,n*.4,e*.28,.55,2),r(2,.32,n*.5,e*.2,.8,-3),r(2,.66,n*.32,e*.25,.9,2),r(3,.25,n*.56,e*.16,.85,-2),r(3,.52,n*.42,e*.18,.7,1),r(3,.78,n*.6,e*.15,.9,2),Aa(t)}const In=.1,Nn=[.4,.3,.3],jn=[0,.5,.5];function Wn(){const t=ke(37),o=ke(41),a=[],e=[],n=[],s=[],r=[],i=new y,l=new y,d=(p,x,m,h,v,g=!1)=>{const w=Math.max(1,Math.round(m*(g?In:1)));let u=0;for(let b=0;b<m;b++){const A=t()*Math.PI*2,L=h*Math.sqrt(t()),k=p+Math.cos(A)*L,G=x+Math.sin(A)*L;if(!It(k,G)||k*k+G*G<4)continue;vt(k,G,i),a.push(k,ue(k,G)-.02,G),e.push(i.x,i.y,i.z),n.push(v*(.8+.4*t()),Math.floor(t()*ze.tiles),t(),.8+.4*t()),s.push(u++<w?1:0);const R=g?Nn:jn,M=o();r.push(M<R[0]?0:M<R[0]+R[1]?1:2)}};for(let p=0,x=0;p<64&&x<4e3;x++){const m=t()*Math.PI*2,h=Math.sqrt(t())*.88,v=22+Math.cos(m)*h*28,g=-52+Math.sin(m)*h*20;vt(v,g,i),l.set(X.x-v,0,X.z-g).normalize(),!(!It(v,g)||h>.3&&i.dot(l)<.02)&&(d(v,g,10+Math.floor(t()*14),1.6+t()*2.4,.4,!0),p++)}for(let p=0;p<21;p++){const x=E.degToRad(-60+t()*120);d(Math.sin(x)*(7+t()*7)+3,Math.cos(x)*(6+t()*6),4+Math.floor(t()*8),.8+t(),.3)}const f=new xt;return f.setAttribute("position",new Se([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),f.setIndex([0,1,2,0,2,3]),f.setAttribute("aBase",new re(new Float32Array(a),3)),f.setAttribute("aNormal",new re(new Float32Array(e),3)),f.setAttribute("aFlower",new re(new Float32Array(n),4)),f.setAttribute("aSway",new re(new Float32Array(s),1)),f.setAttribute("aPetal",new re(new Float32Array(r),1)),f.instanceCount=a.length/3,f.boundingSphere=new yt(new y(16,0,-30),90),f}const Ae={width:256,height:128,tiles:4};function Hn(t,o,a,e,n,s,r){const i=Math.round(s*255),l=n===0?[[.5,.52,.44,.34]]:n===1?[[.5,.48,.38,.38]]:n===2?[[.5,.45,.3,.41]]:[[.34,.55,.3,.31],[.65,.48,.32,.35]];t.fillStyle=`rgb(80, ${i}, 0)`;for(const[m,h,,v]of l){const g=(h+v*.3)*e;t.fillRect(o+m*a-a*.05,g,a*.1,e-g)}const d=new Path2D;for(const[m,h,v,g]of l){const w=r()*6;for(let u=0;u<=72;u++){const b=u/72*Math.PI*2,A=1+.07*Math.sin(b*7+w)+.045*Math.sin(b*13+w*2)+.03*Math.sin(b*19+w*3),L=Math.sin(b)>0?.86:1,k=o+(m+Math.cos(b)*v*A)*a,G=(h+Math.sin(b)*g*A*L)*e;u===0?d.moveTo(k,G):d.lineTo(k,G)}d.closePath()}const f=Math.min(...l.map(([,m,,h])=>m-h))*e,p=Math.max(...l.map(([,m,,h])=>m+h))*e,x=t.createLinearGradient(o+a*.25,f,o+a*.75,p);x.addColorStop(0,`rgb(245, ${i}, 0)`),x.addColorStop(.55,`rgb(170, ${i}, 0)`),x.addColorStop(1,`rgb(95, ${i}, 0)`),t.fillStyle=x,t.fill(d),t.save(),t.clip(d);for(let m=0;m<20;m++){const[h,v,g,w]=l[m%l.length],u=r()<.55,b=o+(h+(r()-(u?.7:.35))*g*1.3)*a,A=(v+(r()-(u?.85:.15))*w*1.2)*e;t.fillStyle=u?`rgb(255, ${i}, 0)`:`rgb(80, ${i}, 0)`,t.globalAlpha=u?.5:.4,t.beginPath(),t.arc(b,A,(.05+.05*r())*a,0,Math.PI*2),t.fill()}t.restore()}function $n(){const t=document.createElement("canvas");t.width=Ae.width,t.height=Ae.height;const o=t.getContext("2d"),a=ke(41),e=Ae.width/Ae.tiles;for(let n=0;n<Ae.tiles;n++)Hn(o,n*e,e,Ae.height,n,a(),a);return Aa(t)}function Un(){const t=ke(43),o=[],a=[],e=(i,l,d=!1)=>{if(!It(i.x,i.y))return;const f=ue(i.x,i.y);if(!d&&f>-2.6)return;const p=[l,Math.floor(t()*Ae.tiles),t(),.85+.45*t()];Da(i.x,i.y,7)||(o.push(i.x,f-.1,i.y),a.push(...p))};for(let i=-42;i<40;i+=.45+t()*.55){if(i<-8&&t()<.4)continue;const l=186+9*Math.sin(i*.11+.6)+(t()-.5)*12;e(lo(i,l),(i>8?5.5:4.8)+t()*t()*5)}for(let i=0;i<4;i++)e(lo(-31+t()*7,170+t()*10),4.5+t()*2.5);const n=new N(22,-52),s=new N(n.x-X.x,n.y-X.z).normalize();for(let i=0;i<13;i++){const l=n.clone().addScaledVector(s,2+t()*9).add(new N(-s.y,s.x).multiplyScalar((t()-.5)*22));e(l,3.6+t()*1.6,!0)}const r=new xt;return r.setAttribute("position",new Se([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute("aBase",new re(new Float32Array(o),3)),r.setAttribute("aTree",new re(new Float32Array(a),4)),r.instanceCount=o.length/3,r.boundingSphere=new yt(new y(X.x+$.x*150,0,X.z+$.z*150),170),r}const Bn=t=>{const o=t.getAttribute("aBase"),a=t.getAttribute("aTree"),e=new Float32Array(o.count*3);for(let n=0;n<o.count;n++)e.set([o.getX(n),o.getY(n)+a.getX(n),o.getZ(n)],n*3);return e},Vn=[[-19.5,148],[-18.2,162],[-15.5,166],[-12.5,160],[-10.5,166],[-8,170],[-5.5,165],[-3,172],[0,176],[3,170],[6,176],[9.5,180],[13,174],[17,178],[21,175],[25,171],[29,166],[33,160],[36,150],[37,138],[35,128],[31,124],[26,121],[21,117],[17,110],[13.5,102],[11,96],[8.5,103],[6,104],[3.5,98],[1,99],[-1,88],[-3,79],[-5.5,76],[-8,77],[-10.5,82],[-12.5,90],[-15,99],[-17,112],[-18.8,128]].map(([t,o])=>lo(t,o)),za=(t,o,a)=>{let e=!1;for(let n=0,s=t.length-1;n<t.length;s=n++){const r=t[n],i=t[s];r.y>a!=i.y>a&&o<r.x+(a-r.y)*(i.x-r.x)/(i.y-r.y)&&(e=!e)}return e},qn=(t,o,a)=>{let e=1/0;for(let n=0;n<t.length-1;n++){const s=t[n],r=t[n+1].x-s.x,i=t[n+1].y-s.y,l=E.clamp(((o-s.x)*r+(a-s.y)*i)/(r*r+i*i),0,1);e=Math.min(e,Math.hypot(o-s.x-r*l,a-s.y-i*l))}return e},$e=(()=>{let o=new ba(Vn.map(s=>new y(s.x,0,s.y)),!0,"centripetal").getSpacedPoints(96).slice(0,-1).map(s=>new N(s.x,s.z));for(let s=0;s<4;s++)o=o.map((r,i)=>r.clone().multiplyScalar(.5).addScaledVector(o[(i+o.length-1)%o.length],.25).addScaledVector(o[(i+1)%o.length],.25));const a=[...o,o[0].clone()],e=new sn().setFromPoints(a).expandByScalar(12);let n=-1/0;for(let s=0;s<=40;s++)for(let r=0;r<=40;r++){const i=E.lerp(e.min.x,e.max.x,s/40),l=E.lerp(e.min.y,e.max.y,r/40);za(a,i,l)&&(n=Math.max(n,ue(i,l)))}return{points:a,box:new pt(e.min.x,e.min.y,e.max.x,e.max.y),level:n+.05}})(),Da=(t,o,a=1)=>za($e.points,t,o)||qn($e.points,t,o)<a,Ea={bins:512,span:64};function Yn(t){const{bins:o,span:a}=Ea,e=new Float32Array(o).fill(-8),n=new Float32Array(o).fill(300),s=new Float32Array(o),r=new N(-$.z,$.x),i=new N($.x,$.z),l=v=>(v+a)/(2*a)*o,d=t.getAttribute("aBase"),f=t.getAttribute("aTree");for(let v=0;v<d.count;v++){const g=new N(d.getX(v)-X.x,d.getZ(v)-X.z),w=g.length();if(w<150)continue;const u=f.getX(v),b=.4*u*f.getW(v),A=E.radToDeg(Math.atan2(g.dot(r),g.dot(i))),L=E.radToDeg(Math.atan(b/w));for(let k=Math.max(0,Math.floor(l(A-L)));k<=Math.min(o-1,Math.ceil(l(A+L)));k++){const G=(k+.5)/o*2*a-a,R=Math.tan(E.degToRad(G-A))*w/b;if(Math.abs(R)>=1)continue;const M=d.getY(v)+u*(.5+.38*Math.sqrt(1-R*R));M>e[k]&&(e[k]=M,n[k]=w,s[k]=f.getZ(v))}}const p=(v,g,w)=>{const u=g.x-Je.x,b=g.y-Je.z,A=u*w.x+b*w.y,L=-A+Math.sqrt(Math.max(0,A*A-(u*u+b*b-v*v))),k=g.x+w.x*L,G=g.y+w.y*L;return{a:Math.atan2(k-Je.x,-(G-Je.z)),t:L}},x=new Uint8Array(o*4),m=v=>Math.round(E.clamp(v,0,1)*255);for(let v=0;v<o;v++){const g=E.degToRad((v+.5)/o*2*a-a),w=i.clone().multiplyScalar(Math.cos(g)).addScaledVector(r,Math.sin(g)),u=new N(X.x,X.z),b=u.clone().addScaledVector(w,130),A=ue(b.x,b.y);let L=0;for(const[k,G]of[[To,Ta],[ka,La]]){const{a:R,t:M}=p(k,u,w);L=Math.max(L,E.radToDeg(Math.atan2(G(R)-A,M-130)))}x.set([m((e[v]+8)/24),m((n[v]-100)/400),m(L/8),m(s[v])],v*4)}const h=new ya(x,o,1,an,wa);return h.colorSpace=jt,h.minFilter=no,h.magFilter=no,h.wrapS=h.wrapT=nn,h.needsUpdate=!0,h}const ft={width:256,height:64,tufts:4},{width:Xo,height:Ie,tufts:co}=ft;function Xn(){const t=document.createElement("canvas");t.width=Xo,t.height=Ie;const o=t.getContext("2d"),a=ke(17),e=Xo/co,n=e/128;for(let r=0;r<co;r++){const i=5+Math.floor(a()*4),l=r*e+e/2;for(let d=0;d<i;d++){const f=i===1?0:d/(i-1)-.5,p=Math.round(a()*255),x=l+f*e*.34+(a()-.5)*8*n,m=Ie*(.55+.4*a())*(1-Math.abs(f)*.5),h=f*e*.55+(a()-.5)*16*n,v=x+h,g=Ie-m,w=(3.2+a()*2.2)*n,u=(a()-.5)*18*n+h*.25,b=new Path2D;b.moveTo(x-w,Ie),b.quadraticCurveTo(x-w*.6+u,Ie-m*.55,v,g),b.quadraticCurveTo(x+w*.6+u,Ie-m*.55,x+w,Ie),b.closePath();const A=o.createLinearGradient(0,Ie,0,g);A.addColorStop(0,`rgb(120, ${p}, 0)`),A.addColorStop(1,`rgb(250, ${p}, 0)`),o.fillStyle=A,o.fill(b),o.strokeStyle=`rgb(70, ${p}, 0)`,o.lineWidth=1.6*n,o.lineJoin="round",o.stroke(b)}}const s=new go(t);return s.colorSpace=jt,s.minFilter=Wt,s.anisotropy=4,s.needsUpdate=!0,s}function Kn(t=900){const o=ke(23),a=[],e=[],n=[],s=new y;let r=0;for(let l=0;r<t&&l<t*40;l++){const d=-34+o()*82,f=-26+o()*66,p=Math.exp(-(d*d+f*f)/72),x=E.smoothstep(f,-10,30);if(o()>.05+.6*p+.4*x)continue;r++;const m=1+Math.floor(o()*o()*7),h=.25+.6*o();for(let v=0;v<m;v++){const g=d+(o()-.5)*2*h,w=f+(o()-.5)*2*h;if(g*g+w*w<.55*.55||!It(g,w)||Da(g,w))continue;vt(g,w,s),a.push(g,ue(g,w)-.03,w),e.push(s.x,s.y,s.z);const u=(.3+.3*o()*o())*(v===0?1.1:.85);n.push(u,Math.floor(o()*co),o(),.85+.3*o())}}const i=new xt;return i.setAttribute("position",new Se([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("aBase",new re(new Float32Array(a),3)),i.setAttribute("aNormal",new re(new Float32Array(e),3)),i.setAttribute("aTuft",new re(new Float32Array(n),4)),i.instanceCount=a.length/3,i.boundingSphere=new yt(new y(7,0,7),60),i}const wt=256,be=wt/2,Zn=[[0,1],[5,.86],[11,.83],[13.5,.72],[21,.73],[23,.62],[32,.47,!0],[38,.58],[41,.7],[44,.67],[48,.84],[50.5,.81],[56,.97],[63,.83],[67,.8],[70,.69],[76,.66],[78.5,.56],[90,.4,!0],[99,.5],[104,.58],[107,.55],[118,.66],[127,.52],[131,.49],[136,.38],[160,.18,!0]],Qn=[[0,1],[56,.97],[-56,.97],[118,.66],[-118,.66]],Jn=t=>{const o=n=>Zn.map(([s,r,i])=>{const l=1+n*t*E.smoothstep(s,25,60),d=E.degToRad(s*n);return{x:Math.sin(d)*r*l,y:-Math.cos(d)*r*l,round:!!i}}),a=o(1),e=o(-1).slice(1).reverse();return[...a,{x:0,y:.07,round:!0},...e]},es=t=>{const o=new Path2D,a=(e,n)=>({x:(e.x+n.x)/2,y:(e.y+n.y)/2});o.moveTo(t[0].x,t[0].y);for(let e=1;e<t.length;e++){const n=t[e];if(!n.round){o.lineTo(n.x,n.y);continue}const s=a(t[e-1],n),r=a(n,t[(e+1)%t.length]);o.lineTo(s.x,s.y),o.quadraticCurveTo(n.x,n.y,r.x,r.y)}return o.closePath(),o};function uo(t,o,a,e,n,s,r=0){const i=Math.round(s*255);t.save(),t.translate(o,a),t.rotate(n),t.scale(e,e),t.lineCap="round",t.strokeStyle=`rgb(150, ${i}, 0)`,t.lineWidth=.05,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(.03,.3,-.03,.6),t.stroke();const l=t.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,`rgb(214, ${i}, 0)`),l.addColorStop(1,`rgb(250, ${i}, 0)`),t.fillStyle=l,t.fill(es(Jn(r))),t.strokeStyle=`rgb(178, ${i}, 0)`,t.lineWidth=.03,t.beginPath();for(const[d,f]of Qn){const p=E.degToRad(d);t.moveTo(0,0),t.lineTo(Math.sin(p)*f*.86,-Math.cos(p)*f*.86)}t.stroke(),t.restore()}const ho=t=>({x:t%2*be,y:wt-(Math.floor(t/2)+1)*be}),Ko=(t,o,a,e,n)=>{const s=ho(o),r=s.x+be*.5,i=s.y+be*.8;a.forEach(l=>{const d=e*.5;uo(t,r+Math.sin(l)*d,i-Math.cos(l)*d,e,l+(n()-.5)*.2,n(),(n()-.5)*.16)})};function ts(){const t=document.createElement("canvas");t.width=t.height=wt;const o=t.getContext("2d"),a=ke(5),e=ho(0);uo(o,e.x+be*.5,e.y+be*.62,be*.58,0,a()),Ko(o,1,[-.55,.5],be*.36,a),Ko(o,2,[-.8,.02,.78],be*.32,a);const n=ho(3);uo(o,n.x+be*.5,n.y+be*.6,be*.48,.18,a(),.08);const s=new go(t);return s.colorSpace=jt,s.minFilter=Wt,s.anisotropy=4,s.needsUpdate=!0,s}const Nt={size:512,tiles:4},de=Nt.size/2,Zo={from:[-33.8,-4],to:[25,36]},os=[[.02,1.2,12],[.3,-1.5,10],[.53,.8,13],[.79,-.8,9]],et=380,Pa=new y(-$.z,0,$.x),fo=(t,o,a=new y)=>{const e=E.degToRad;return a.copy(X).addScaledVector($,et).addScaledVector(Pa,Math.tan(e(t))*et).setY(X.y+Math.tan(e(o))*et)},ge=(()=>{const t=fo(...Zo.from),o=fo(...Zo.to);return{from:t,dir:o.clone().sub(t).normalize(),length:t.distanceTo(o),speed:.6}})(),Tt=(t,o)=>{let a=Math.imul(t,374761393)^Math.imul(o,668265263);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296},qt=(t,o)=>{const a=Math.floor(t),e=Math.floor(o),n=t-a,s=o-e,r=n*n*(3-2*n),i=s*s*(3-2*s),l=Tt(a,e),d=Tt(a+1,e),f=Tt(a,e+1),p=Tt(a+1,e+1);return l+(d-l)*r+(f-l)*i+(l-d-f+p)*r*i},as=(t,o)=>.5*qt(t/14,o/14)+.3*qt(t/6+7,o/6)+.2*qt(t/2.5,o/2.5+3);function ns(t,o,a,e,n){const s=a+de*.5,r=e+de*.54,i=de*(.25+.04*n()),l=de*(.22+.04*n()),d=[n()*6,n()*6],f=h=>1+.12*Math.sin(2*h+d[0])+.08*Math.sin(3*h+d[1]),p=o.createLinearGradient(a+de*.25,e+de*.25,a+de*.75,e+de*.8);p.addColorStop(0,"rgb(226, 226, 226)"),p.addColorStop(1,"rgb(178, 178, 178)"),o.fillStyle=p,o.fillRect(a,e,de,de);const x=(h,v,g,w,u)=>{const b=t.createRadialGradient(h,v,0,h,v,g);[1,.88,.56,.19,0].forEach((L,k)=>b.addColorStop(k/4,`rgba(255, 255, 255, ${w*L})`)),t.fillStyle=b,t.beginPath(),t.arc(h,v,g,0,Math.PI*2),t.fill();const A=o.createRadialGradient(h-g*.3,v-g*.35,0,h-g*.15,v-g*.2,g);[1,.65,.25,0].forEach((L,k)=>A.addColorStop(k/3,`rgba(255, 255, 255, ${u*L})`)),o.fillStyle=A,o.beginPath(),o.arc(h,v,g,0,Math.PI*2),o.fill()},m=(h,v,g,w)=>{let u=n()*Math.PI*2;Math.sin(u)>.2&&n()<.7&&(u=-u);const b=(h[0]+(h[1]-h[0])*n())*f(u);x(s+Math.cos(u)*i*b,r+Math.sin(u)*l*b,de*(v[0]+(v[1]-v[0])*n()),g,w)};for(let h=0;h<3;h++)x(s+(n()-.5)*i*1.2,r+l*(.4+.15*n()),de*(.15+.05*n()),.5,.15);for(let h=0,v=5+Math.floor(n()*3);h<v;h++){const g=n()*Math.PI*2,w=.45*Math.sqrt(n());x(s+Math.cos(g)*i*w,r+Math.sin(g)*l*w-l*.1,de*(.19+.06*n()),.85,.55)}for(let h=0,v=10+Math.floor(n()*5);h<v;h++)m([.55,.82],[.1,.15],.75,.8);for(let h=0,v=12+Math.floor(n()*7);h<v;h++)m([.82,1],[.04,.07],.6,.7);for(let h=0;h<30;h++)m([.9,1.15],[.025,.05],.22,.4)}function ss(){const t=Nt.size,o=p=>{const x=document.createElement("canvas");x.width=x.height=t;const m=x.getContext("2d",{willReadFrequently:!0});return m.fillStyle=p,m.fillRect(0,0,t,t),m},a=o("#000"),e=o("#000"),n=ke(53);for(let p=0;p<Nt.tiles;p++)ns(a,e,p%2*de,Math.floor(p/2)*de,n);const s=a.getImageData(0,0,t,t).data,r=e.getImageData(0,0,t,t).data,i=new Uint8Array(t*t*2),{smoothstep:l,lerp:d}=E;for(let p=0;p<t;p++)for(let x=0;x<t;x++){const m=(p*t+x)*4,h=((t-1-p)*t+x)*2;let v=l(s[m]/255,.04,.95),g=r[m]/255;if(v>0){const w=as(x,p);v*=d(.25+.75*w,1,l(v,.45,.95)),g+=(w-.5)*.05}i[h]=Math.round(E.clamp(g,0,1)*255),i[h+1]=Math.round(v*255)}const f=new ya(i,t,t,rn,wa);return f.minFilter=Wt,f.magFilter=no,f.generateMipmaps=!0,f.needsUpdate=!0,f}function is(){const t=ke(59),o=Pa,a=[];mo.length=0;for(const[l,d,f]of os){const p=E.degToRad,x=ge.from.clone().addScaledVector(ge.dir,l*ge.length).add(new y(0,Math.tan(p(d))*et,0)),m=Math.tan(p(f))*et,h=f>=11?3:2,v=[];for(let u=0;u<h;u++){const b=(u/(h-1)-.5)*m*(h===2?.3:.5)+(t()-.5)*m*.06,A=1-(b/(m*.5))**2,L=m*.5*(.45+.55*A);for(let k=0,G=6+Math.round(t()*4);k<G;k++){const R=.25+t(),M=L*(.22*R+.12*(t()-.3));v.push({centre:x,offset:new y().addScaledVector(o,b+(t()-.5)*L*.4).setY(M).addScaledVector($,(t()-.5)*L*.8),size:L*R,turn:t()*Math.PI*2,spin:(t()<.5?-1:1)*(.012+.03*t()),tile:Math.floor(t()*Nt.tiles),height:M})}}const g=Math.max(...v.map(u=>u.height));for(const u of v)u.height/=g;a.push(...v);const w=(u,b,A)=>(A==="side"?u.offset.dot(o):u.offset.y)+b*u.size*.5;mo.push({centre:x,left:Math.min(...v.map(u=>w(u,-1,"side"))),right:Math.max(...v.map(u=>w(u,1,"side"))),bottom:Math.min(...v.map(u=>w(u,-1,"up"))),top:Math.max(...v.map(u=>w(u,1,"up")))})}a.sort((l,d)=>d.centre.clone().add(d.offset).distanceTo(X)-l.centre.clone().add(l.offset).distanceTo(X));const e=[],n=[],s=[],r=[];for(const l of a)e.push(l.centre.x,l.centre.y,l.centre.z),n.push(l.offset.x,l.offset.y,l.offset.z),s.push(l.size,l.turn,l.spin,l.tile),r.push(l.height);const i=new xt;return i.setAttribute("position",new Se([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),i.setIndex([0,1,2,0,2,3]),i.setAttribute("aCloud",new re(new Float32Array(e),3)),i.setAttribute("aOffset",new re(new Float32Array(n),3)),i.setAttribute("aPuff",new re(new Float32Array(s),4)),i.setAttribute("aHeight",new re(new Float32Array(r),1)),i.instanceCount=a.length,i.boundingSphere=new yt(X.clone(),et*2),i}const mo=[],rs=(t,o,a=new y)=>{const e=a.copy(t).sub(ge.from).dot(ge.dir),n=((e+o*ge.speed)%ge.length+ge.length)%ge.length;return a.copy(t).addScaledVector(ge.dir,n-e)},Lo=`
  uniform float uTime;
  uniform float uGust;
  // A section's room: 0 as ever, 1 there, where the trunk stands sturdier (materials.ts) and nothing's carried on the
  // wind (MapleScene.tsx). The tree still sways in it.
  uniform float uCalm;

  vec3 sway(vec3 p) {
    float h = clamp(p.y / 10.0, 0.0, 1.2);
    // The whole tree leans downwind as a gust builds, and rocks gently about that lean.
    float rock = sin(uTime * 0.83) * 0.55 + sin(uTime * 1.37 + 1.9) * 0.3 + sin(uTime * 2.11 + 0.7) * 0.15;
    float lean = uGust * 0.22 + (0.07 + 0.09 * uGust) * rock;
    vec3 d = vec3(lean, 0.0, -0.18 * lean) * h * h;
    // Limbs and leaf masses: quicker, smaller, and out of step across the crown.
    float reach = clamp(length(p.xz) / 4.0, 0.0, 1.3);
    float phase = dot(p, vec3(0.73, 0.41, 0.57));
    float amp = (0.05 + 0.075 * uGust) * (0.35 + reach) * h;
    d.x += amp * sin(uTime * 2.4 + phase);
    d.y += amp * 0.55 * sin(uTime * 3.1 + phase * 1.31 + 0.8);
    d.z += amp * 0.6 * sin(uTime * 2.0 + phase * 0.77 + 2.1);
    return d;
  }
`,Qo=E.clamp,Ao=(t,o,a,e=new y)=>{const n=Qo(t.y/10,0,1.2),s=Math.sin(o*.83)*.55+Math.sin(o*1.37+1.9)*.3+Math.sin(o*2.11+.7)*.15,r=a*.22+(.07+.09*a)*s;e.set(r,0,-.18*r).multiplyScalar(n*n);const i=Qo(Math.hypot(t.x,t.z)/4,0,1.3),l=t.x*.73+t.y*.41+t.z*.57,d=(.05+.075*a)*(.35+i)*n;return e.x+=d*Math.sin(o*2.4+l),e.y+=d*.55*Math.sin(o*3.1+l*1.31+.8),e.z+=d*.6*Math.sin(o*2+l*.77+2.1),e},Jo=t=>t*t*(3-2*t),Yt=(t,[o,a])=>o+(a-o)*t();class ls{constructor(o){this.rand=o,this.time=0,this.level=0,this.nextAt=We.firstGust,this.onGust=null,this.carrying=!1,this.held=!1,this.start=-1,this.from=0,this.hold=2,this.peak=1}get blowing(){return this.start>=0}trigger(){this.begin()}update(o){if(this.time+=o,this.held&&this.start<0&&(this.nextAt=Math.max(this.nextAt,this.time+We.afterHold)),this.start<0&&this.time>=this.nextAt&&this.begin(),this.start<0){this.level=0;return}const a=this.time-this.start,{rise:e,fall:n}=We;let s;a<e?s=this.from+(1-this.from)*Jo(a/e):a<e+this.hold?s=1:a<e+this.hold+n?s=1-Jo((a-e-this.hold)/n):(s=0,this.start=-1,this.nextAt=this.time+Yt(this.rand,We.calm)),this.level=s*this.peak}begin(){var o;this.peak=Yt(this.rand,We.strength),this.from=Math.min(1,this.level/this.peak),this.hold=Yt(this.rand,We.hold),this.start=this.time,(o=this.onGust)==null||o.call(this,this.peak)}}const V=(t,o=new y)=>{const a=new cn;return a.setStyle(t,un),o.set(a.r,a.g,a.b)},Ue=t=>t.map(o=>V(o)),Fa=(t,o)=>{const a=t.uLandings.value,e=a.reduce((n,s,r)=>s.x<a[n].x?r:n,0);a[e].set(o,Math.random()*97,0,0)},cs=(t,o)=>{const a=E.degToRad(t+Ht),e=E.degToRad(o);return new y(Math.sin(a)*Math.cos(e),Math.sin(e),-Math.cos(a)*Math.cos(e))},us=(t,o)=>{const a=xa[t];return{uTime:{value:0},uGust:{value:0},uCalm:{value:0},uSun:{value:new y(...en).normalize()},uCastSun:{value:new y(...Ja).normalize()},uLobes:{value:Array.from({length:Gt},()=>new pt(0,-1e4,0,.001))},uLeaf:{value:Ue(a.leaf)},uLeafAlt:{value:Ue(a.leafAlt)},uGrass:{value:Ue(a.grass)},uGrassPatch:{value:V(a.grassPatch)},uGrove:{value:Ue(a.grove)},uDusk:{value:o?1:0},uMoonlight:{value:V(he.moonlight)},uMoonDir:{value:cs(he.moon.az,he.moon.el)},uSheen:{value:V(he.moon.sheen)},uHaze:{value:V(ae.haze)},uDuskHaze:{value:V(he.haze)},uLandings:{value:Array.from({length:ee.landings},()=>new pt(-1e4,0,0,0))},uGlitchOn:{value:1}}},_e=`
  float hash12(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), u.x),
               mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), u.x), u.y);
  }
  float fbm2(vec2 p) {
    float s = 0.0;
    float a = 0.5;
    for (int i = 0; i < 4; i++) {
      s += a * noise2(p);
      p = p * 2.03 + 17.1;
      a *= 0.5;
    }
    return s / 0.9375;
  }
  float hash13(vec3 p) {
    p = fract(p * 0.1031);
    p += dot(p, p.zyx + 31.32);
    return fract((p.x + p.y) * p.z);
  }
  float noise3(vec3 p) {
    vec3 i = floor(p);
    vec3 f = fract(p);
    vec3 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(mix(hash13(i), hash13(i + vec3(1, 0, 0)), u.x), mix(hash13(i + vec3(0, 1, 0)), hash13(i + vec3(1, 1, 0)), u.x), u.y),
      mix(mix(hash13(i + vec3(0, 0, 1)), hash13(i + vec3(1, 0, 1)), u.x), mix(hash13(i + vec3(0, 1, 1)), hash13(i + vec3(1, 1, 1)), u.x), u.y),
      u.z);
  }
`,zo=`
  float gustWave(vec2 p) {
    return smoothstep(0.55, 0.92, noise2(vec2((p.x - uTime * 3.4) * 0.16, p.y * 0.05 + 3.0))) * uGust;
  }
`,Ca=`
  #define LANDINGS ${ee.landings}
  uniform vec4 uLandings[LANDINGS];
  uniform float uGlitchOn;

  vec2 glitched(float id) {
    vec2 g = vec2(0.0);
    for (int i = 0; i < LANDINGS; i++) {
      vec2 at = uLandings[i].xy;
      float age = uTime - at.x;
      if (age < 0.0 || age > ${ee.glitch.length.toFixed(2)}) continue;
      if (hash12(vec2(id * 57.3, at.y)) > ${ee.glitch.share.toFixed(2)}) continue;
      float from = hash12(vec2(id * 13.1, at.y + 3.0)) * ${(ee.glitch.length-ee.glitch.each).toFixed(2)};
      if (age < from || age > from + ${ee.glitch.each.toFixed(2)}) continue;
      float beat = floor(age * ${ee.glitch.beats.toFixed(1)});
      if (hash12(vec2(id * 7.7 + beat, at.y)) < 0.25) continue;
      g = vec2(1.0, hash12(vec2(id * 91.1, beat + at.y)));
    }
    return vec2(g.x * uGlitchOn, g.y);
  }
`,_a=`
  float gh(float n) {
    return fract(sin(n * 12.9898 + vGlitch.y * 78.233) * 43758.5453);
  }

  // l is across the card (-0.5 to 0.5 holds the picture) and up it; blocks, how many across and up; slice, which
  // slice it fell in.
  vec2 tear(vec2 l, vec2 blocks, out float slice) {
    float rows = 3.0 + floor(gh(1.0) * 4.0);
    slice = floor(l.y * rows);
    if (gh(slice + 31.0) > 0.86) discard;
    vec2 q = l;
    if (gh(slice + 9.0) > 0.3) q.x += (gh(slice + 2.0) - 0.5) * 0.9;
    if (gh(slice + 17.0) > 0.75) q.x = (gh(slice + 23.0) - 0.5) * 0.5;
    return (floor(q * blocks) + 0.5) / blocks;
  }

  vec3 corrupt(vec3 col, float slice) {
    float k = gh(slice + 41.0);
    col = k < 0.2 ? col.brg : k < 0.36 ? col.gbr : k < 0.44 ? 1.0 - col : col;
    col = floor(col * 5.0 + 0.5) / 5.0;
    return col * (mod(floor(gl_FragCoord.y * 0.5), 2.0) < 1.0 ? 0.8 : 1.0);
  }
`,hs=`
  #define SHORE_POINTS ${$e.points.length}
  uniform vec2 uShore[SHORE_POINTS];
  uniform vec4 uShoreBox;
  uniform float uLakeLevel;

  float lakeAt(vec2 p, out vec2 n) {
    float best = 1e9;
    vec2 off = vec2(1.0, 0.0);
    bool inside = false;
    for (int i = 0; i < SHORE_POINTS - 1; i++) {
      vec2 a = uShore[i];
      vec2 b = uShore[i + 1];
      vec2 ab = b - a;
      float t = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0);
      vec2 o = p - a - ab * t;
      float d = dot(o, o);
      if (d < best) {
        best = d;
        off = o;
      }
      if ((a.y > p.y) != (b.y > p.y) && p.x < a.x + (p.y - a.y) * ab.x / ab.y) inside = !inside;
    }
    n = normalize(off + vec2(1e-6, 0.0)) * (inside ? 1.0 : -1.0);
    return (inside ? 1.0 : -1.0) * sqrt(best);
  }
`,Ra=`
  #define DUSK_STOPS ${he.sky.length}
  uniform vec3 uZenith;
  uniform vec3 uMid;
  uniform vec3 uHorizon;
  uniform vec3 uDuskSky[DUSK_STOPS];
  uniform float uDuskAt[DUSK_STOPS];

  vec3 skyAt(float el) {
    vec3 day = mix(uHorizon, uMid, smoothstep(0.0, 9.0, el));
    day = mix(day, uZenith, smoothstep(5.0, 38.0, el));
    vec3 night = uDuskSky[0];
    for (int i = 1; i < DUSK_STOPS; i++) night = mix(night, uDuskSky[i], smoothstep(uDuskAt[i - 1], uDuskAt[i], el));
    return mix(day, night, uDusk);
  }
`,Oa=()=>({uZenith:{value:V(ae.skyZenith)},uMid:{value:V(ae.skyMid)},uHorizon:{value:V(ae.skyHorizon)},uDuskSky:{value:he.sky.map(([,t])=>V(t))},uDuskAt:{value:he.sky.map(([t])=>t)}}),Ne=`
  vec3 ramp(float x, vec3 c0, vec3 c1, vec3 c2, vec3 c3) {
    vec3 c = mix(c0, c1, smoothstep(0.2, 0.3, x));
    c = mix(c, c2, smoothstep(0.46, 0.56, x));
    return mix(c, c3, smoothstep(0.78, 0.88, x));
  }
`,Re=`
  uniform float uDusk;
  uniform vec3 uMoonlight;
  uniform vec3 uSheen;
  uniform vec3 uHaze;
  uniform vec3 uDuskHaze;

  float duskLight(float L) {
    return L - 0.25 * uDusk * smoothstep(0.45, 1.0, L);
  }
  vec3 duskTone(vec3 col) {
    return col * mix(vec3(1.0), uMoonlight, uDusk);
  }
  vec3 haze() {
    return mix(uHaze, uDuskHaze, uDusk);
  }
`,nt=`
  #define MAX_LOBES ${Gt}
  uniform vec3 uSun;
  uniform vec3 uMoonDir;
  uniform vec4 uLobes[MAX_LOBES];

  // How far the masses stand between p and a light that way: 0 open to it, 1 behind one.
  float lobeCover(vec3 p, float self, vec3 dir) {
    float cover = 0.0;
    for (int i = 0; i < MAX_LOBES; i++) {
      if (abs(float(i) - self) < 0.5) continue;
      vec4 b = uLobes[i];
      vec3 oc = b.xyz - p;
      float t = dot(oc, dir);
      if (t <= 0.0) continue;
      float miss = length(oc - dir * t) / b.w;
      cover = max(cover, 1.0 - smoothstep(0.62, 0.96, miss));
    }
    return cover;
  }

  float lobeShadow(vec3 p, float self) {
    return 1.0 - 0.78 * lobeCover(p, self, uSun);
  }

  float moonLight(vec3 n, vec3 p, float self) {
    return smoothstep(0.0, 0.85, dot(n, uMoonDir)) * (1.0 - lobeCover(p, self, uMoonDir));
  }
`,Do=`
  uniform vec3 uCastSun;
  uniform vec3 uShadowCentre;
  uniform float uShadowReach;

  float crownShadow(vec2 xz) {
    vec2 rel = xz - uShadowCentre.xz;
    if (dot(rel, rel) > uShadowReach * uShadowReach) return 0.0;
    vec3 q = vec3(xz.x, 0.0, xz.y);
    float edge = (noise2(xz * 2.4) - 0.5) * 0.16 + (noise2(xz * 6.3 + 4.1) - 0.5) * 0.07;
    float cover = 0.0;
    for (int i = 0; i < MAX_LOBES; i++) {
      vec4 b = uLobes[i];
      vec3 oc = b.xyz - q;
      float t = dot(oc, uCastSun);
      if (t <= 0.0) continue;
      float miss = length(oc - uCastSun * t) / b.w + edge;
      cover = max(cover, 1.0 - smoothstep(0.84, 0.9, miss));
    }
    return cover;
  }

  float dapple(vec2 xz) {
    vec2 g = xz / 0.55;
    vec2 cell = floor(g);
    float h = hash12(cell);
    if (h > 0.42) return 0.0;
    vec2 at = 0.22 + 0.56 * vec2(hash12(cell + 7.1), hash12(cell + 3.7));
    float r = (0.08 + 0.1 * hash12(cell + 1.3)) * (0.9 + 0.1 * sin(uTime * 2.2 + h * 40.0));
    return 1.0 - smoothstep(r - 0.03, r, length(fract(g) - at));
  }

  float groundShade(vec2 xz) {
    float shade = crownShadow(xz);
    return shade * (1.0 - 0.85 * dapple(xz) * smoothstep(0.5, 1.0, shade));
  }

  // How much light the grass gets. The hills are gentle and the sun is high,
  // so every slope meets it at much the same angle: stretch what difference
  // there is, so a slope turned toward the sun reads lighter than one turned
  // away — but keep that within the light tones, so only a real shadow is
  // ever painted dark.
  float grassLight(vec3 normal, float shade) {
    float form = smoothstep(0.45, 1.0, dot(normalize(normal), uSun));
    return mix(mix(0.56, 0.9, form), 0.36, 0.8 * shade);
  }
`;function ds(t,o){return new xe({uniforms:{...t,uAtlas:{value:o}},side:Ve,vertexShader:`
      attribute vec3 aCenter;
      attribute vec3 aNormal;
      attribute vec4 aLeaf;  // size, roll, a random number, atlas tile
      attribute vec3 aShade; // ambient occlusion, which mass, which clump
      uniform float uDusk;
      ${Lo}
      ${nt}
      varying vec2 vUv;
      varying vec3 vLight;
      varying float vRand;
      varying float vClump;
      varying float vMoon;

      void main() {
        vec3 c = aCenter + sway(aCenter);
        // Each card flutters a little about its own centre, more as a gust blows,
        // in step with its neighbours.
        float wave = uTime * (3.2 + aLeaf.z * 0.6) + dot(aCenter, vec3(1.3, 0.9, 1.1)) + aLeaf.z * 1.5;
        float roll = aLeaf.y + sin(wave) * (0.05 + 0.2 * uGust);
        vec2 corner = position.xy;
        vec4 mv = modelViewMatrix * vec4(c, 1.0);
        mv.xy += mat2(cos(roll), sin(roll), -sin(roll), cos(roll)) * corner * aLeaf.x;
        gl_Position = projectionMatrix * mv;

        vUv = (vec2(mod(aLeaf.w, 2.0), floor(aLeaf.w / 2.0)) + corner + 0.5) * 0.5;
        vLight = vec3(dot(aNormal, uSun), lobeShadow(c, aShade.y), aShade.x);
        vRand = aLeaf.z;
        vClump = aShade.z;
        // In the evening, the moon's light on the near side of the crown; less deep among the leaves.
        vMoon = 0.0;
        if (uDusk > 0.0) vMoon = uDusk * aShade.x * moonLight(aNormal, c, aShade.y);
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;
      uniform vec3 uLeaf[4];
      uniform vec3 uLeafAlt[4];
      varying vec2 vUv;
      varying vec3 vLight;
      varying float vRand;
      varying float vClump;
      varying float vMoon;
      ${Ne}
      ${Re}

      void main() {
        vec4 tex = texture2D(uAtlas, vUv);
        vec2 texel = vUv * ${wt.toFixed(1)};
        float mip = max(0.0, 0.5 * log2(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel)))));
        if (tex.a * (1.0 + mip * 0.22) < 0.5) discard;

        float direct = clamp((vLight.x + 0.45) / 1.45, 0.0, 1.0) * mix(0.25, 1.0, vLight.y);
        float L = mix(0.2, 1.0, direct) * mix(0.3, 1.0, vLight.z);
        // No two leaves quite alike: a nudge per card, and per leaf within it.
        float id = tex.g;
        L += (id - 0.5) * 0.09 + (vRand - 0.5) * 0.06;
        L = duskLight(L * (0.55 + 0.47 * tex.r));
        float hue = smoothstep(0.5, 0.9, fract(id * 3.7 + vRand * 1.3));
        vec3 col = mix(ramp(L, uLeaf[0], uLeaf[1], uLeaf[2], uLeaf[3]),
                       ramp(L, uLeafAlt[0], uLeafAlt[1], uLeafAlt[2], uLeafAlt[3]), hue);
        // Where the moon catches them, the same colours in a little more light, touched with its pale cool.
        col = mix(duskTone(col) * (1.0 + 0.3 * vMoon), uSheen, 0.06 * vMoon);
        // Which clump this is, in alpha, for the ink pass: leaves are even numbers, anything else 255.
        gl_FragColor = vec4(col, (vClump + 1.0) * 2.0 / 255.0);
      }
    `})}function fs(t){return new xe({uniforms:{...t},vertexShader:`
      ${Lo}
      varying vec3 vWorld;
      varying vec3 vNormal;

      void main() {
        vec3 centre = (instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
        vWorld = (instanceMatrix * vec4(position, 1.0)).xyz + sway(centre);
        vNormal = normalize(mat3(instanceMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
      }
    `,fragmentShader:`
      uniform vec3 uLeaf[4];
      varying vec3 vWorld;
      varying vec3 vNormal;
      ${_e}
      ${nt}
      ${Ne}
      ${Re}

      void main() {
        float direct = clamp((dot(normalize(vNormal), uSun) + 0.45) / 1.45, 0.0, 1.0) * mix(0.25, 1.0, lobeShadow(vWorld, -1.0));
        // Deep in the crown it's all shade, broken up a little like leaves.
        float L = duskLight(mix(0.2, 1.0, direct) * 0.5 * (0.85 + 0.3 * noise3(vWorld * 2.5)));
        gl_FragColor = vec4(duskTone(ramp(L, uLeaf[0], uLeaf[1], uLeaf[2], uLeaf[3])), 1.0);
      }
    `})}function ms(t,o){return new xe({uniforms:{...t,uAtlas:{value:o},uTint:{value:0},uShadow:{value:1},uBend:{value:.35},uFlutter:{value:0},uSeed:{value:0},uHolo:{value:0},uHoloColour:{value:V(ee.hologram.colour)},uSplit:{value:ee.split.map(a=>V(a))}},side:Ve,transparent:!0,blending:So,blendSrc:bo,blendDst:wo,blendSrcAlpha:yo,blendDstAlpha:xo,vertexShader:`
      uniform float uTime;
      uniform float uBend;
      uniform float uFlutter;
      uniform float uSeed;
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorld;

      void main() {
        vec3 p = position;
        // Cupped along the midrib, and rippling as it's buffeted.
        float k = uBend;
        float ripple = sin(uTime * 9.0 + uSeed * 20.0 + p.y * 5.0) * 0.06 * uFlutter;
        p.z += k * p.x * p.x + ripple * (p.y + 0.5);
        vec3 n = normalize(vec3(-2.0 * k * p.x, -0.3 * ripple, 1.0));
        vNormalW = normalize(mat3(modelMatrix) * n);
        vUv = uv * 0.5;
        vec4 w = modelMatrix * vec4(p, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;
      uniform vec3 uSun;
      uniform vec3 uLeaf[4];
      uniform vec3 uLeafAlt[4];
      uniform float uTint;
      uniform float uShadow;
      uniform float uTime;
      uniform float uSeed;
      uniform float uHolo;
      uniform float uGlitchOn;
      uniform vec3 uHoloColour;
      uniform vec3 uSplit[2];
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vWorld;
      ${_e}
      ${Ne}
      ${Re}

      // How much of the leaf is at uv, and nothing off its own tile of the atlas.
      float cover(vec2 uv) {
        return texture2D(uAtlas, uv).a * step(0.0, min(uv.x, uv.y)) * step(max(uv.x, uv.y), 0.5);
      }

      void main() {
        vec2 texel = vUv * ${wt.toFixed(1)};
        float mip = max(0.0, 0.5 * log2(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel)))));
        float full = 1.0 + mip * 0.22;
        // A hologram's beats: on a few, slices of it slip sideways and its colours split.
        float beat = floor(uTime * ${ee.hologram.beats.toFixed(1)});
        float glitch = uHolo * uGlitchOn * step(1.0 - ${ee.hologram.glitch.toFixed(2)}, hash12(vec2(beat, uSeed * 97.0)));
        vec2 uv = vUv;
        float slice = floor(vUv.y * 14.0);
        uv.x += glitch * step(0.5, hash12(vec2(slice * 3.1, beat))) * (hash12(vec2(slice, beat + uSeed * 13.0)) - 0.5) * 0.12;
        vec4 tex = texture2D(uAtlas, uv) * step(0.0, min(uv.x, uv.y)) * step(max(uv.x, uv.y), 0.5);

        vec3 n = normalize(vNormalW) * (gl_FrontFacing ? 1.0 : -1.0);
        float ndl = dot(n, uSun);
        // A leaf is thin: sun on one face shows through the other. Out in the
        // open the whole bright sky lights it too, so it never goes dark.
        float direct = clamp(max(ndl, -ndl * 0.45), 0.0, 1.0) * mix(0.3, 1.0, uShadow);
        float L = duskLight(mix(0.46, 1.02, direct) * (0.55 + 0.47 * tex.r));
        vec3 leaf = mix(ramp(L, uLeaf[0], uLeaf[1], uLeaf[2], uLeaf[3]),
                        ramp(L, uLeafAlt[0], uLeafAlt[1], uLeafAlt[2], uLeafAlt[3]), uTint);
        // The underside is paler.
        if (!gl_FrontFacing) leaf = mix(leaf, uLeafAlt[3], 0.14);
        leaf = duskTone(leaf);
        if (uHolo <= 0.0) {
          if (tex.a * full < 0.5) discard;
          gl_FragColor = vec4(leaf, 1.0);
          return;
        }

        // The hologram: brightest where the leaf thins out to its edge; its colour round a rainbow as it turns to and
        // from the eye, along it, and in time; in scanlines crawling up it; flickering, and now and then all but gone.
        float e = 0.018;
        float edge = 1.0 - min(min(cover(uv + vec2(e, 0.0)), cover(uv - vec2(e, 0.0))), min(cover(uv + vec2(0.0, e)), cover(uv - vec2(0.0, e))));
        float facing = abs(dot(n, normalize(cameraPosition - vWorld)));
        float hue = uSeed + uTime * 0.25 + (1.0 - facing) * 1.3 + vUv.y * 1.4 + tex.r * 0.4;
        vec3 rainbow = 0.5 + 0.5 * cos(6.2832 * (hue + vec3(0.0, 0.33, 0.67)));
        vec3 holo = mix(uHoloColour, rainbow, 0.75) * (0.85 + 0.3 * tex.r);
        // Half its own colour still, the orange or the green of the leaf it was.
        holo = mix(holo, leaf * 1.15, 0.5);
        holo = mix(holo, vec3(0.92, 1.0, 1.0), 0.6 * edge);
        float crawl = uTime * 36.0 * uGlitchOn;
        float scan = 0.78 + 0.22 * step(0.5, fract((gl_FragCoord.y - crawl) / 3.0));
        float flick = hash12(vec2(beat * 1.7, uSeed));
        float flicker = mix(1.0, (flick < 0.05 ? 0.25 : 0.8 + 0.2 * flick), uGlitchOn);
        float alpha = (0.88 + 0.12 * edge) * scan * flicker;
        // Where it has slipped, a magenta copy one side of it and a cyan the other.
        vec3 col = holo;
        if (tex.a * full < 0.5) {
          float k = 0.03;
          if (glitch > 0.0 && cover(uv - vec2(k, 0.0)) * full >= 0.5) col = uSplit[0];
          else if (glitch > 0.0 && cover(uv + vec2(k, 0.0)) * full >= 0.5) col = uSplit[1];
          else discard;
          alpha = 0.75 * flicker;
        }
        gl_FragColor = vec4(mix(leaf, col, uHolo), mix(1.0, alpha, uHolo));
      }
    `})}function ps(t){return new xe({uniforms:{...t,uBark:{value:Ue(ae.bark)},uGirth:{value:ce.roomGirth}},vertexShader:`
      attribute vec2 aBark;
      // Out from the trunk's (or a stem's) own line to this point on its bark; nothing elsewhere on the tree.
      attribute vec3 aGirth;
      uniform float uGirth;
      ${Lo}
      varying vec3 vWorld;
      varying vec3 vNormal;
      varying vec2 vBark;

      void main() {
        // The air stilled, in a section's room, the trunk widens, so the tree reads as sturdy standing small.
        vec4 w = modelMatrix * vec4(position + aGirth * (uGirth * uCalm) + sway(position), 1.0);
        vWorld = w.xyz;
        vNormal = normalize(mat3(modelMatrix) * normal);
        vBark = aBark;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform vec3 uBark[4];
      varying vec3 vWorld;
      varying vec3 vNormal;
      varying vec2 vBark;
      ${_e}
      ${nt}
      ${Ne}
      ${Re}

      void main() {
        vec3 n = normalize(vNormal);
        float direct = clamp((dot(n, uSun) + 0.3) / 1.3, 0.0, 1.0);
        float sh = lobeShadow(vWorld, -1.0);
        // Flecks of sun that find their way down through the leaves.
        float fleck = smoothstep(0.72, 0.82, noise3(vWorld * 9.0 + vec3(uTime * 0.35, 0.0, uTime * 0.1)));
        sh = max(sh, fleck * 0.45);
        float L = mix(0.22, 1.0, direct * sh);
        // Bark runs in long ridges up the trunk and along every limb.
        L *= 0.86 + 0.26 * noise2(vec2(vBark.y * 24.0, vBark.x * 1.7));
        // Darker where the roots go into the grass.
        L *= mix(0.6, 1.0, smoothstep(-0.15, 0.7, vWorld.y));
        // In the evening, the moon's light on the near side of the trunk and the limbs.
        float moon = 0.0;
        if (uDusk > 0.0) moon = uDusk * moonLight(n, vWorld, -1.0);
        vec3 col = duskTone(ramp(duskLight(L), uBark[0], uBark[1], uBark[2], uBark[3])) * (1.0 + 0.25 * moon);
        gl_FragColor = vec4(mix(col, uSheen, 0.06 * moon), 1.0);
      }
    `})}function vs(t,o,a,e){const n=s=>[s.deep,s.body,s.shallow,s.foam,s.crest].map(r=>V(r));return new xe({uniforms:{...t,uShore:{value:$e.points},uShoreBox:{value:$e.box},uLakeLevel:{value:$e.level},uWater:{value:n(ae.water)},uDuskWater:{value:n(he.water)},uBank:{value:V(ae.bank)},uLake:{value:new N(Me.drift,X.y-$e.level)},uSparkles:{value:new pt(Me.sparkles.cell,Me.sparkles.chance,Me.sparkles.every,Me.sparkles.flash)},uSparkleSize:{value:Me.sparkles.size},tWoods:{value:e},uWoodsSpan:{value:Ea.span},uEye:{value:new N(X.x,X.z)},uEvergreen:{value:Ue(ae.evergreen)},uShadowCentre:{value:o},uShadowReach:{value:a},uLook:{value:new N($.x,$.z)}},vertexShader:`
      varying vec3 vWorld;
      varying vec3 vNormal;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        vNormal = normal;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uGust;
      uniform vec3 uGrass[4];
      uniform vec3 uGrassPatch;
      uniform vec3 uGrove[4];
      uniform vec3 uEvergreen[4];
      // The lake's colours by day and by night: deep, body, shallows, foam, crests.
      uniform vec3 uWater[5];
      uniform vec3 uDuskWater[5];
      // The earth of its bank.
      uniform vec3 uBank;
      // How fast its ripples drift, and how high the shot's eye stands over it.
      uniform vec2 uLake;
      // Its sparkles: cell, chance, every, flash (LAKE.sparkles); and how big, in pixels.
      uniform vec4 uSparkles;
      uniform float uSparkleSize;
      // The land behind the lake, bearing by bearing (WOODS_LINE), and the eye it's measured from.
      uniform sampler2D tWoods;
      uniform float uWoodsSpan;
      uniform vec2 uEye;
      // The shot's own line, level: the way the near blades run, and what the lake's ripples and sparkles are laid
      // out by.
      uniform vec2 uLook;
      varying vec3 vWorld;
      varying vec3 vNormal;
      ${_e}
      ${zo}
      ${nt}
      ${Do}
      ${hs}
      ${Ne}
      ${Re}

      // A sparkle of sun on the lake, if this patch has one now: a four-pointed star, its heart white, its long arms
      // running twice through the colours of a rainbow round its heart, and on out along each arm and as it turns. It
      // swells and turns as it flashes, and goes. g is where p falls on the sparkles' grid; gx and gy, how a
      // pixel's step moves it.
      vec3 sparkle(vec2 g, vec2 gx, vec2 gy) {
        vec2 cell = floor(g);
        float tt = uTime / uSparkles.z + hash12(cell + 0.37) * 7.0;
        float slot = floor(tt);
        float chance = uSparkles.y * (1.0 + 2.0 * uGust) * (1.0 - uDusk);
        if (hash12(cell + slot * 1.7 + 0.11) >= chance) return vec3(0.0);
        float at = 0.2 + 0.6 * hash12(cell + slot * 3.1 + 0.53);
        // Through the flash, -0.5 to 0.5.
        float k = (fract(tt) - at) * uSparkles.z / uSparkles.w;
        float flash = clamp(1.0 - abs(k) * 2.0, 0.0, 1.0);
        flash = flash * flash * (3.0 - 2.0 * flash);
        if (flash <= 0.0) return vec3(0.0);
        vec2 centre = cell + 0.3 + 0.4 * vec2(hash12(cell + slot * 5.3 + 0.29), hash12(cell + slot * 2.9 + 0.71));
        // How far from its heart, in pixels.
        vec2 d = g - centre;
        vec2 q = vec2(gy.y * d.x - gy.x * d.y, gx.x * d.y - gx.y * d.x) / (gx.x * gy.y - gy.x * gx.y);
        float spin = (hash12(cell + slot * 6.1) - 0.5) * 0.6 + k * 0.9;
        q = mat2(cos(spin), sin(spin), -sin(spin), cos(spin)) * q;
        q *= 9.0 / (uSparkleSize * mix(0.35, 1.0, flash) * mix(0.75, 1.2, hash12(cell + slot * 8.3)));
        float r = length(q);
        float arms = exp(-abs(q.y) * 1.6 - abs(q.x) * 0.28) + exp(-abs(q.x) * 1.6 - abs(q.y) * 0.28);
        vec2 x = vec2(q.x + q.y, q.x - q.y) * 0.7071;
        float glints = 0.45 * (exp(-abs(x.y) * 1.6 - abs(x.x) * 0.75) + exp(-abs(x.x) * 1.6 - abs(x.y) * 0.75));
        float core = exp(-r * r * 0.8);
        float halo = exp(-r * r * 0.15);
        float hue = hash12(cell + slot * 9.1) + atan(q.y, q.x) / 3.1416 + r * 0.11 + uTime * 0.9;
        vec3 rainbow = 0.5 + 0.5 * cos(6.2832 * (hue + vec3(0.0, 0.33, 0.67)));
        return flash * (vec3(1.0) * core + rainbow * (1.25 * arms + 0.75 * glints + 0.3 * halo));
      }

      // The wavelets at a point drift across and out_ along the shot's line, as a crest's light (x) and its trough's
      // shade (y): short strokes lying across the view, thinning to nothing at their ends, each rising, stretching out
      // and fading over a few seconds at its own moment as it drifts with the wind, a fainter trough just nearer than
      // its crest. In cells that narrow with distance as the lake does, the rows out toward the far shore set off from
      // one another so they never line up; and faded where a row's too fine to hold them. pv is how far a pixel's step
      // goes across the rows.
      vec2 wavelets(float drift, float out_, float pv) {
        float v = log(out_) * ${Me.wavelets.rows.toFixed(1)};
        float row = floor(v);
        float u = drift / ${Me.wavelets.across.toFixed(2)} + hash12(vec2(row, 4.1)) * 9.0;
        vec2 cell = vec2(floor(u), row);
        float tt = uTime / ${Me.wavelets.every.toFixed(2)} + hash12(cell + 0.73) * 5.0;
        float slot = floor(tt);
        float a = fract(tt);
        // Where the wind's ruffling the water: patches that drift through, and more everywhere in a gust.
        float ruffle = smoothstep(0.25, 0.7, noise2(vec2(drift * 0.035, out_ * 0.05) + uTime * vec2(0.0, 0.03) + 21.0));
        float chance = ${Me.wavelets.chance.toFixed(2)} * mix(0.35, 1.3, ruffle) * (1.0 + uGust);
        if (hash12(cell + slot * 3.7 + 0.19) >= chance) return vec2(0.0);
        // Its middle and how far it reaches, in the cell: it lengthens as it rises, and it bobs a little as it goes.
        float cx = 0.3 + 0.4 * hash12(cell + slot * 1.3 + 0.41);
        float reach = min(cx, 1.0 - cx) * mix(0.55, 1.0, hash12(cell + slot * 2.3 + 0.67)) * mix(0.45, 1.0, smoothstep(0.0, 0.45, a));
        float x = (fract(u) - cx) / reach;
        if (abs(x) >= 1.0) return vec2(0.0);
        float taper = sqrt(1.0 - x * x);
        float cy = 0.55 + 0.15 * hash12(cell + slot * 4.9 + 0.23) + 0.03 * x * x;
        // From it, in pixels, the far side positive.
        float d = (fract(v) - cy) / pv;
        float rowPx = 1.0 / pv;
        float life = sin(3.1416 * a);
        life *= life * smoothstep(2.0, 3.5, rowPx);
        float w = 0.35 + 0.45 * taper;
        float crest = (1.0 - smoothstep(w - 0.5, w + 0.5, abs(d))) * taper;
        float trough = (1.0 - smoothstep(0.1, 0.9, abs(d + 1.7))) * taper * smoothstep(4.0, 6.0, rowPx);
        return vec2(crest, trough) * life;
      }

      // The lake at p, as a game paints water. inward is how far in from the shore, in metres, and shore the same
      // in pixels; face, which way the shore faces: 1 along the far shore, -1 the near; dx and dy, how a pixel's step
      // moves p.
      vec3 lakeColour(vec2 p, float inward, float shore, float dist, float face, vec2 dx, vec2 dy) {
        vec3 deep = mix(uWater[0], uDuskWater[0], uDusk);
        vec3 body = mix(uWater[1], uDuskWater[1], uDusk);
        vec3 shallow = mix(uWater[2], uDuskWater[2], uDusk);
        vec3 foam = mix(uWater[3], uDuskWater[3], uDusk);
        vec3 crest = mix(uWater[4], uDuskWater[4], uDusk);
        // Where p lies from the shot's eye, across and out, the ripples drifting across with the wind.
        vec2 rel = p - uEye;
        float across = dot(rel, vec2(-uLook.y, uLook.x));
        float out_ = dot(rel, uLook);
        float drift = across - uTime * uLake.x;

        // Full to its banks: a narrow band of turquoise at the very edge, then blue, deepest out in the middle; and
        // farther off, where the eye looks across it, a little more of the sky's light.
        vec3 col = mix(shallow, body, smoothstep(0.0, 1.0, min(inward / 4.0, shore / 7.0)));
        col = mix(col, deep, smoothstep(8.0, 40.0, inward) * 0.7);
        col = mix(col, crest, smoothstep(100.0, 175.0, dist) * 0.22);
        // The ripples: soft lighter patches, and over them, the wind's small wavelets.
        float n = noise2(vec2(drift * 0.08, out_ * 0.07)) * 0.65 + noise2(vec2(drift * 0.19 + 7.0, out_ * 0.16 + 3.0) + uTime * 0.04) * 0.35;
        col = mix(col, crest, smoothstep(0.58, 0.64, n) * 0.18);
        float pv = ${Me.wavelets.rows.toFixed(1)} * length(vec2(dot(dx, uLook), dot(dy, uLook))) / out_;
        vec2 ripple = wavelets(drift, out_, pv);
        col *= 1.0 - 0.14 * ripple.y;
        col = mix(col, mix(crest, foam, 0.45), ripple.x * (0.75 + 0.2 * uGust));
        // The woods mirrored along the far shore: a band of deeper blue, its edge following their crowns and
        // wavering on the ripples.
        vec3 V = normalize(cameraPosition - vWorld);
        float el = degrees(asin(V.y)) + (n - 0.5) * 1.6;
        vec2 w = p - normalize(V.xz) * 50.0 - uEye;
        float bearing = degrees(atan(dot(w, vec2(-uLook.y, uLook.x)), dot(w, uLook)));
        vec4 line = texture2D(tWoods, vec2(bearing / (2.0 * uWoodsSpan) + 0.5, 0.5));
        float woods = degrees(atan(line.r * 24.0 - 8.0 - uLakeLevel, max(100.0 + line.g * 400.0 - length(rel), 4.0)));
        vec3 trees = mix(ramp(0.5, uEvergreen[0], uEvergreen[1], uEvergreen[2], uEvergreen[3]),
                         ramp(0.5, uGrove[0], uGrove[1], uGrove[2], uGrove[3]), smoothstep(0.3, 0.6, line.a));
        col = mix(col, mix(deep * 0.85, duskTone(trees), 0.3), smoothstep(2.5, 5.0, woods - el) * 0.75);
        // Under the near shore, the water lies in the shade of the bank it's sunk below.
        col *= 1.0 - 0.25 * smoothstep(0.15, 0.6, -face) * (1.0 - smoothstep(0.0, 3.0, shore));
        // A soft gleam where the water meets the bank, and fainter, a little way out, a ripple lapping in and out.
        float lap = 5.0 + 2.0 * sin(uTime * 1.2 + across * 0.12);
        float gleam = max(0.3 * (1.0 - smoothstep(0.0, 1.8, shore)), 0.2 * (1.0 - smoothstep(0.0, 1.2, abs(shore - lap))));
        return mix(col, foam, gleam);
      }

      void main() {
        vec2 p = vWorld.xz;
        // How a step of one pixel moves across the ground, for measuring the lake's shore in pixels. Measured here,
        // where every pixel takes the same path, so it holds right to the edge of the lake's box.
        vec2 dx = dFdx(p);
        vec2 dy = dFdy(p);
        // Where p falls on the lake's sparkles' grid: across and up the view from the shot's eye, in cells of about
        // the same size anywhere on the lake, drifting with its ripples; and how a pixel's step moves it.
        vec2 rel = p - uEye;
        float out_ = max(dot(rel, uLook), 1.0);
        vec2 g = vec2(dot(rel, vec2(-uLook.y, uLook.x)) - uTime * uLake.x, uLake.y) / (out_ * uSparkles.x);
        vec2 gx = dFdx(g);
        vec2 gy = dFdy(g);

        float shade = groundShade(p);
        float foot = smoothstep(0.4, 1.8, length(p));
        float wave = gustWave(p);

        float L = grassLight(vNormal, shade) * mix(0.72, 1.0, foot);
        vec3 toEye = cameraPosition - vWorld;
        float dist = length(toEye);
        float mottle = fbm2(p * 0.09);
        // How steeply the eye looks down into the grass: 1 near by, where it sees down between the blades, 0 far
        // off, where it sees only across their tops.
        float into = smoothstep(0.04, 0.3, dot(toEye / dist, normalize(vNormal)));
        L = duskLight(L + (mottle - 0.5) * 0.09 + wave * 0.12);

        vec3 col = ramp(L, uGrass[0], uGrass[1], uGrass[2], uGrass[3]);
        col = mix(col, uGrassPatch, smoothstep(0.55, 0.8, mottle) * 0.3 * (1.0 - shade));
        // Near by, the blades themselves: short upright dabs a shade lighter or darker, laid over the painted colour
        // rather than moving it along its ramp, and gone before they'd be too fine to draw.
        vec2 bp = vec2(dot(p, vec2(-uLook.y, uLook.x)) * 16.0, dot(p, uLook) * 2.5);
        float blades = noise2(bp) * 0.6 + noise2(bp * 2.3 + 5.3) * 0.4;
        float fine = 1.0 - smoothstep(0.12, 0.5, max(fwidth(bp.x), fwidth(bp.y)));
        col *= 1.0 + (blades - 0.5) * 0.11 * fine * into;
        // Seen across, a field shows the sheen along its blades: paler and a little less green the farther it runs,
        // where near by it's deep among them. Less of it under the moon.
        vec3 sheen = mix(col, vec3(dot(col, vec3(0.3, 0.55, 0.15))), 0.3) * 1.12;
        col = mix(col, sheen, (1.0 - into) * (1.0 - shade) * 0.42 * (1.0 - 0.5 * uDusk));
        col = duskTone(col);

        // The lake: water within its shore, on the level plain only, and the bank about it darker, wet.
        vec3 glow = vec3(0.0);
        float wet = 0.0;
        if (all(greaterThan(p, uShoreBox.xy)) && all(lessThan(p, uShoreBox.zw))) {
          // In from the shore, the shore swaying in long, soft curves, so it's never a straight line: the land easing
          // out into the water here and there, never the water out toward the woods; more of it, in metres, the
          // farther off, so the far shore sways about as much on the screen as the near. And the same in pixels, from
          // how far a pixel's step goes across it.
          vec2 n;
          float sway = mix(1.5, 10.0, smoothstep(70.0, 170.0, length(p - uEye)));
          float inward = lakeAt(p, n) - (noise2(p * 0.045) * 1.6 + noise2(p * 0.1 + 3.0) * 0.4) * sway;
          float fw = max(abs(dot(dx, n)) + abs(dot(dy, n)), 1e-3);
          float shore = inward / fw;
          // Which way the shore faces: 1 where the water lies below it on the screen, the far shore, seen across the
          // lake; -1 where it lies above, the near shore.
          float face = clamp(-dot(dy, n) / fw, -1.0, 1.0);
          float level = 1.0 - smoothstep(uLakeLevel, uLakeLevel + 0.3, vWorld.y);
          float land = (1.0 - step(0.0, shore)) * level;
          // The water sits an inch or two below the grass, full to its banks. The grass meets it in a fine line of
          // shade; and along the far shore the face of the bank shows above the water, a thin strip of earth.
          col *= 1.0 - 0.16 * land * (1.0 - smoothstep(0.0, 2.5, -shore));
          float bank = land * smoothstep(0.15, 0.6, face) * (1.0 - smoothstep(1.5, 3.5, -shore));
          col = mix(col, duskTone(uBank) * mix(0.78, 1.0, smoothstep(0.0, 3.0, -shore)), bank * 0.85);
          // Worked out all about the shore, in the water or not, so the ripples' fine lines are measured alike on
          // every pixel there.
          wet = smoothstep(-1.6, 1.6, shore) * level;
          col = mix(col, lakeColour(p, inward, shore, dist, face, dx, dy), wet);
          glow = sparkle(g, gx, gy) * wet * smoothstep(5.0, 9.0, shore);
        }
        // The air between, lighter over the water, so the lake keeps its blue; and the sparkles through it undimmed.
        col = mix(col, haze(), smoothstep(30.0, 220.0, dist) * 0.62 * (1.0 - 0.45 * wet));
        gl_FragColor = vec4(min(col + glow, vec3(1.0)), 1.0);
      }
    `})}function gs(t,o,a,e){return new xe({uniforms:{...t,uAtlas:{value:o},uShadowCentre:{value:a},uShadowReach:{value:e},uSplit:{value:ee.split.map(n=>V(n))}},side:Ve,vertexShader:`
      attribute vec3 aBase;
      attribute vec3 aNormal;
      attribute vec4 aTuft; // height, atlas cell, a random number, width
      uniform float uTime;
      uniform float uGust;
      ${_e}
      ${zo}
      ${nt}
      ${Do}
      ${Ca}
      varying vec2 vUv;
      varying vec2 vLocal;
      varying float vCell;
      varying vec2 vGlitch;
      varying float vLight;
      varying float vHaze;
      varying float vRand;

      void main() {
        vec3 toEye = cameraPosition - aBase;
        vec3 right = normalize(vec3(toEye.z, 0.0, -toEye.x));
        float h = aTuft.x;
        vec2 c = position.xy;
        float wave = gustWave(aBase.xz);
        float bend = 0.06 + 0.04 * sin(uTime * 1.9 + aBase.x * 0.35 + aBase.z * 0.2) + 0.1 * uGust + 0.45 * wave;
        // Glitched, it jumps aside, stretched or squashed, and its card widens to hold it torn and split apart.
        vec2 g = glitched(aTuft.z);
        float wide = 1.0 + 1.4 * g.x;
        float tall = 1.0 + (g.y - 0.5) * 0.5 * g.x;
        vec3 p = aBase + right * (c.x * wide + (g.y - 0.5) * 0.9 * g.x) * h * aTuft.w + vec3(0.0, c.y * h * tall, 0.0);
        p.x += bend * h * c.y * c.y;
        p.y -= 0.3 * bend * bend * h * c.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        vUv = vec2((aTuft.y + c.x * wide + 0.5) / ${ft.tufts.toFixed(1)}, c.y);
        vLocal = vec2(c.x * wide, c.y);
        vCell = aTuft.y;
        vGlitch = g;

        vLight = grassLight(aNormal, groundShade(aBase.xz)) + 0.12 * wave;
        vHaze = smoothstep(30.0, 220.0, distance(aBase, cameraPosition)) * 0.62;
        vRand = aTuft.z;
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;
      uniform vec3 uGrass[4];
      uniform vec3 uSplit[2];
      varying vec2 vUv;
      varying vec2 vLocal;
      varying float vCell;
      varying vec2 vGlitch;
      varying float vLight;
      varying float vHaze;
      varying float vRand;
      ${Ne}
      ${Re}
      ${_a}

      // The tuft's own picture at l, across its card (-0.5 to 0.5) and up it, and nothing off the card.
      vec4 tuftAt(vec2 l) {
        return texture2D(uAtlas, vec2((vCell + l.x + 0.5) / ${ft.tufts.toFixed(1)}, l.y)) * step(abs(l.x), 0.5);
      }

      void main() {
        vec2 texel = vUv * vec2(${ft.width.toFixed(1)}, ${ft.height.toFixed(1)});
        float mip = max(0.0, 0.5 * log2(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel)))));
        float full = 1.0 + mip * 0.3;
        bool glitched = vGlitch.x > 0.5;
        float slice = 0.0;
        vec2 l = glitched ? tear(vLocal, vec2(10.0, 7.0), slice) : vLocal;
        vec4 tex = tuftAt(l);
        float L = duskLight(vLight + (tex.r - 0.65) * 0.5 + (tex.g - 0.5) * 0.08 + (vRand - 0.5) * 0.06);
        vec3 col = mix(duskTone(ramp(L, uGrass[0], uGrass[1], uGrass[2], uGrass[3])), haze(), vHaze);
        if (!glitched) {
          if (tex.a * full < 0.5) discard;
          gl_FragColor = vec4(col, 1.0);
          return;
        }
        // A magenta copy of it one side, a cyan the other; and none of it inked (253 in alpha).
        float k = 0.12 + 0.12 * gh(5.0);
        if (tex.a * full < 0.5) {
          if (tuftAt(l - vec2(k, 0.0)).a * full >= 0.5) col = uSplit[0];
          else if (tuftAt(l + vec2(k, 0.0)).a * full >= 0.5) col = uSplit[1];
          else discard;
        } else {
          col = corrupt(col, slice);
        }
        gl_FragColor = vec4(col, 253.0 / 255.0);
      }
    `})}function xs(t,o,a,e){return new xe({uniforms:{...t,uAtlas:{value:o},uPetal:{value:ae.petal.flat().map(n=>V(n))},uEye:{value:ae.daisyEye.map(n=>V(n))},uShadowCentre:{value:a},uShadowReach:{value:e},uSwayShare:{value:1},uSplit:{value:ee.split.map(n=>V(n))}},side:Ve,vertexShader:`
      attribute vec3 aBase;
      attribute vec3 aNormal;
      attribute vec4 aFlower; // height, atlas tile, a random number, width
      attribute float aSway;  // 1 for a daisy that sways, 0 for one that stands still
      attribute float aPetal; // its petals: 0 white, 1 pink, 2 yellow
      uniform vec3 uPetal[${ae.petal.length*2}]; // each colour in shade, then in sun
      uniform float uTime;
      uniform float uGust;
      // Of the daisies that sway, the share still swaying: all at home, a few beside a pane. Each eases to a stand
      // as the share passes its random number, so the field calms a flower at a time rather than all at once.
      uniform float uSwayShare;
      ${_e}
      ${zo}
      ${nt}
      ${Do}
      ${Ca}
      varying vec2 vUv;
      varying vec2 vLocal;
      varying float vTile;
      varying vec2 vGlitch;
      varying float vLight;
      varying float vHaze;
      varying vec3 vPetalShade;
      varying vec3 vPetalSun;

      void main() {
        int k = int(aPetal + 0.5) * 2;
        vPetalShade = uPetal[k];
        vPetalSun = uPetal[k + 1];
        vec3 toEye = cameraPosition - aBase;
        vec3 right = normalize(vec3(toEye.z, 0.0, -toEye.x));
        float h = aFlower.x;
        vec2 c = position.xy;
        float wave = gustWave(aBase.xz);
        float sways = aSway * (1.0 - smoothstep(uSwayShare, uSwayShare + 0.03, aFlower.z));
        float bend = sways * (0.07 * sin(uTime * 2.3 + aFlower.z * 9.0 + aBase.x * 0.4) + 0.08 * uGust + 0.4 * wave);
        // Glitched, it jumps aside, stretched or squashed, and its card widens to hold it torn and split apart.
        vec2 g = glitched(aFlower.z);
        float wide = 1.0 + 1.4 * g.x;
        float tall = 1.0 + (g.y - 0.5) * 0.5 * g.x;
        vec3 p = aBase + right * (c.x * wide + (g.y - 0.5) * 0.9 * g.x) * h * aFlower.w + vec3(0.0, c.y * h * tall, 0.0);
        p.x += bend * h * c.y * c.y;
        p.y -= 0.3 * bend * bend * h * c.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        vUv = vec2((aFlower.y + c.x * wide + 0.5) / ${ze.tiles.toFixed(1)}, c.y);
        vLocal = vec2(c.x * wide, c.y);
        vTile = aFlower.y;
        vGlitch = g;
        vLight = grassLight(aNormal, groundShade(aBase.xz)) + 0.1 * wave;
        vHaze = smoothstep(30.0, 220.0, distance(aBase, cameraPosition)) * 0.62;
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;
      uniform vec3 uGrass[4];
      uniform vec3 uEye[2];
      uniform vec3 uSplit[2];
      varying vec2 vUv;
      varying vec2 vLocal;
      varying float vTile;
      varying vec2 vGlitch;
      varying float vLight;
      varying float vHaze;
      varying vec3 vPetalShade;
      varying vec3 vPetalSun;
      ${Ne}
      ${Re}
      ${_a}

      // The flower's own picture at l, across its card (-0.5 to 0.5) and up it, and nothing off the card.
      vec4 flowerAt(vec2 l) {
        return texture2D(uAtlas, vec2((vTile + l.x + 0.5) / ${ze.tiles.toFixed(1)}, l.y)) * step(abs(l.x), 0.5);
      }

      void main() {
        vec2 texel = vUv * vec2(${ze.width.toFixed(1)}, ${ze.height.toFixed(1)});
        float mip = max(0.0, 0.5 * log2(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel)))));
        float full = 1.0 + mip * 0.3;
        bool glitched = vGlitch.x > 0.5;
        float slice = 0.0;
        vec2 l = glitched ? tear(vLocal, vec2(7.0, 7.0), slice) : vLocal;
        vec4 tex = flowerAt(l);
        float L = duskLight(vLight * (0.6 + 0.45 * tex.r));
        float lit = smoothstep(0.35, 0.8, L);
        vec3 col = tex.g < 0.35 ? ramp(L, uGrass[0], uGrass[1], uGrass[2], uGrass[3])
                 : tex.g < 0.75 ? mix(vPetalShade, vPetalSun, lit)
                 : mix(uEye[0], uEye[1], lit);
        col = mix(duskTone(col), haze(), vHaze);
        if (tex.a * full < 0.5) {
          // Glitched, a magenta copy of it one side, a cyan the other.
          float k = 0.12 + 0.12 * gh(5.0);
          if (glitched && flowerAt(l - vec2(k, 0.0)).a * full >= 0.5) col = uSplit[0];
          else if (glitched && flowerAt(l + vec2(k, 0.0)).a * full >= 0.5) col = uSplit[1];
          else discard;
        } else if (glitched) {
          col = corrupt(col, slice);
        }
        // Flowers are too small to ink: 253 in alpha tells the ink pass to leave them be.
        gl_FragColor = vec4(col, 253.0 / 255.0);
      }
    `})}function ys(t,o){return new xe({uniforms:{...t,uAtlas:{value:o},uEvergreen:{value:Ue(ae.evergreen)}},side:Ve,vertexShader:`
      attribute vec3 aBase;
      attribute vec4 aTree; // height, atlas tile, how far it turns with the season, width
      varying vec2 vUv;
      varying float vTurn;
      varying float vHaze;

      void main() {
        vec3 toEye = cameraPosition - aBase;
        vec3 right = normalize(vec3(toEye.z, 0.0, -toEye.x));
        vec2 c = position.xy;
        vec3 p = aBase + right * c.x * aTree.x * aTree.w + vec3(0.0, c.y * aTree.x, 0.0);
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        vUv = vec2((aTree.y + c.x + 0.5) / ${Ae.tiles.toFixed(1)}, c.y);
        vTurn = aTree.z;
        vHaze = smoothstep(30.0, 220.0, distance(aBase, cameraPosition)) * 0.48;
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;
      uniform vec3 uEvergreen[4];
      uniform vec3 uGrove[4];
      varying vec2 vUv;
      varying float vTurn;
      varying float vHaze;
      ${Ne}
      ${Re}

      void main() {
        vec4 tex = texture2D(uAtlas, vUv);
        vec2 texel = vUv * vec2(${Ae.width.toFixed(1)}, ${Ae.height.toFixed(1)});
        float mip = max(0.0, 0.5 * log2(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel)))));
        if (tex.a * (1.0 + mip * 0.25) < 0.5) discard;
        float L = duskLight(0.16 + 0.8 * tex.r);
        vec3 col = mix(ramp(L, uEvergreen[0], uEvergreen[1], uEvergreen[2], uEvergreen[3]),
                       ramp(L, uGrove[0], uGrove[1], uGrove[2], uGrove[3]), smoothstep(0.3, 0.6, vTurn));
        gl_FragColor = vec4(mix(duskTone(col), haze(), vHaze), 1.0);
      }
    `})}function ea(t,o,a){return new xe({uniforms:{...t,uColour:{value:V(o)},uMist:{value:a}},side:Ve,vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 w = modelMatrix * vec4(position, 1.0);
        vWorld = w.xyz;
        gl_Position = projectionMatrix * viewMatrix * w;
      }
    `,fragmentShader:`
      uniform vec3 uColour;
      uniform float uMist;
      varying vec3 vWorld;
      ${Re}
      void main() {
        float m = (1.0 - smoothstep(-6.0, 16.0, vWorld.y)) * uMist;
        gl_FragColor = vec4(mix(duskTone(uColour), haze(), m), 1.0);
      }
    `})}function ws(t){return new xe({uniforms:{...Oa(),uBearing:{value:Ht},uDusk:t.uDusk,uStars:{value:new y(he.stars.patch,he.stars.share,he.stars.light)},uFrom:{value:new y},uAlong:{value:new y},uSide:{value:new y},uFall:{value:new pt}},side:ln,depthWrite:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position.z = gl_Position.w;
      }
    `,fragmentShader:`
      uniform float uBearing;
      uniform float uDusk;
      uniform vec3 uStars; // patch, share, light
      uniform vec3 uFrom;  // where a falling star's line starts, the way it runs, and square off it
      uniform vec3 uAlong;
      uniform vec3 uSide;
      uniform vec4 uFall;  // how far along its head is, in degrees; how long its tail; how bright the tail, and the head
      varying vec3 vDir;
      ${_e}
      ${Ra}

      // The star in this patch of sky, if it holds one: set anywhere in the
      // patch but near its edge, its size and brightness its own. In degrees,
      // aa being about a pixel's worth.
      float star(vec2 p, float aa) {
        vec2 cell = floor(p / uStars.x);
        if (hash12(cell) > uStars.y) return 0.0;
        vec2 at = (cell + 0.2 + 0.6 * vec2(hash12(cell + 17.3), hash12(cell + 41.9))) * uStars.x;
        float big = hash12(cell + 73.1);
        float r = mix(0.025, 0.07, big * big);
        return mix(0.35, 1.0, big) * (1.0 - smoothstep(r - aa, r + aa, distance(p, at)));
      }

      void main() {
        vec3 d = normalize(vDir);
        float el = degrees(asin(clamp(d.y, -1.0, 1.0)));
        // Azimuth measured from the shot's own line, so the wash keeps its place in the frame.
        float az = mod(degrees(atan(d.x, -d.z)) - uBearing + 540.0, 360.0) - 180.0;
        vec3 col = skyAt(el);
        // The stars come out once the night has come on: fainter toward the
        // hills, where there's more air to see them through.
        float aa = fwidth(el);
        float stars = star(vec2(az, el), aa) * uStars.z * smoothstep(0.6, 1.0, uDusk) * smoothstep(1.0, 10.0, el);
        col = mix(col, vec3(0.92, 0.94, 1.0), stars);
        // A painted wash is never perfectly even.
        col *= 1.0 + (fbm2(vec2(az, el) * 0.05) - 0.5) * 0.05;
        // A star falling: straight, its tail thinning and dimming away behind a
        // small bright head. In degrees, aa being about a pixel's worth.
        if (uFall.z > 0.0) {
          float s = degrees(atan(dot(d, uAlong), dot(d, uFrom)));
          float off = degrees(asin(clamp(dot(d, uSide), -1.0, 1.0)));
          float k = (uFall.x - s) / uFall.y;
          float taper = clamp(1.0 - k, 0.0, 1.0);
          float wide = aa * (0.35 + 0.75 * taper);
          float line = (1.0 - smoothstep(wide, wide + aa, abs(off))) * smoothstep(0.0, aa, s) * smoothstep(0.0, aa, uFall.x - s);
          float r = length(vec2(s - uFall.x, off)) / (aa * 2.0);
          float light = max(line * taper * taper * uFall.z, exp(-r * r) * uFall.w);
          col = mix(col, vec3(0.94, 0.97, 1.0), clamp(light, 0.0, 1.0) * smoothstep(0.6, 1.0, uDusk));
        }

        gl_FragColor = vec4(col, 1.0);
      }
    `})}function bs(t,o){return new xe({uniforms:{...Oa(),uTime:t.uTime,uDusk:t.uDusk,uGlitchOn:t.uGlitchOn,uBearing:{value:Ht},uAtlas:{value:o},uCloud:{value:V(ae.cloud)},uCloudShade:{value:V(ae.cloudShade)},uDuskCloud:{value:V(he.cloud)},uDuskCloudShade:{value:V(he.cloudShade)},uSplit:{value:ee.split.map(a=>V(a))},uEye:{value:X},uThin:{value:0},uDriftFrom:{value:ge.from},uDriftDir:{value:ge.dir},uDriftLength:{value:ge.length},uDriftSpeed:{value:ge.speed}},transparent:!0,depthWrite:!1,blending:So,blendSrc:bo,blendDst:wo,blendSrcAlpha:yo,blendDstAlpha:xo,vertexShader:`
      attribute vec3 aCloud;
      attribute vec3 aOffset;
      attribute vec4 aPuff;    // size, angle, how fast it turns, atlas tile
      attribute float aHeight; // 0 at the cloud's base, 1 at its top
      uniform float uTime;
      uniform vec3 uEye;
      uniform vec3 uDriftFrom;
      uniform vec3 uDriftDir;
      uniform float uDriftLength;
      uniform float uDriftSpeed;
      varying vec2 vLocal;
      varying vec2 vTile;
      varying float vHeight;
      varying float vUp;
      varying vec3 vDir;
      varying float vSeed;

      void main() {
        // The cloud drifts with the wind along its band, rising as it goes, and comes round again out of sight
        // (driftedCentre in clouds.ts does the same, to find it on the screen).
        float along = dot(aCloud - uDriftFrom, uDriftDir);
        float moved = mod(along + uTime * uDriftSpeed, uDriftLength);
        vec4 mv = modelViewMatrix * vec4(aCloud + uDriftDir * (moved - along) + aOffset, 1.0);
        float turn = aPuff.y + uTime * aPuff.z;
        vec2 off = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * position.xy;
        mv.xy += off * aPuff.x;
        gl_Position = projectionMatrix * mv;
        // At the very back, as the sky is: clouds are far beyond any hill, so every hill and tree stands in front of
        // them, the far ridge included, though their cards stand nearer than it. A cloud rises from behind the land.
        gl_Position.z = gl_Position.w;
        vLocal = position.xy + 0.5;
        vTile = vec2(mod(aPuff.w, 2.0), floor(aPuff.w / 2.0));
        vHeight = aHeight;
        vUp = off.y;
        // The way the eye looks, in the world, to find the sky behind; and a random number for the whole cloud.
        vDir = (vec4(mv.xyz, 0.0) * viewMatrix).xyz;
        vSeed = fract(sin(dot(aCloud, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;
      uniform float uTime;
      uniform float uDusk;
      uniform float uGlitchOn;
      uniform float uBearing;
      uniform float uThin;
      uniform vec3 uCloud;
      uniform vec3 uCloudShade;
      uniform vec3 uDuskCloud;
      uniform vec3 uDuskCloudShade;
      uniform vec3 uSplit[2];
      varying vec2 vLocal;
      varying vec2 vTile;
      varying float vHeight;
      varying float vUp;
      varying vec3 vDir;
      varying float vSeed;
      ${_e}
      ${Ra}

      // The cloud image at l, across the card and up it (0 to 1): r how light, g how much cloud; nothing off the card.
      vec4 puff(vec2 l) {
        return texture2D(uAtlas, (vTile + l) * 0.5) * step(0.0, min(l.x, l.y)) * step(max(l.x, l.y), 1.0);
      }

      void main() {
        // How a step of one pixel across the screen moves across the card, taken before anything branches.
        vec2 step1 = dFdx(vLocal);
        // The cloud's beats: on a few, bands of it slip sideways and its colours split. Bands and slips in pixels of
        // the screen, so every layer of it slips alike.
        float beat = floor(uTime * ${ee.hologram.beats.toFixed(1)});
        float glitch = uGlitchOn * step(1.0 - ${ee.cloud.glitch.toFixed(3)}, hash12(vec2(beat, vSeed * 97.0)));
        float band = floor(gl_FragCoord.y / 14.0);
        float slip = glitch * step(0.55, hash12(vec2(band * 3.1, beat + vSeed))) * (hash12(vec2(band, beat + vSeed * 13.0)) - 0.5) * 40.0;
        vec2 l = vLocal - step1 * slip;
        vec4 tex = puff(l);
        float light = smoothstep(0.0, 1.0, 0.14 + 0.55 * vHeight + 0.35 * vUp + (tex.r - 0.84) * 2.6);
        // By night the moon lights them as the sun does by day, only dimmer and bluer.
        vec3 col = mix(mix(uCloudShade, uDuskCloudShade, uDusk), mix(uCloud, uDuskCloud, uDusk), light);

        // The sky behind, as the sky paints it.
        vec3 d = normalize(vDir);
        float el = degrees(asin(clamp(d.y, -1.0, 1.0)));
        float az = mod(degrees(atan(d.x, -d.z)) - uBearing + 540.0, 360.0) - 180.0;
        vec3 sky = skyAt(el) * (1.0 + (fbm2(vec2(az, el) * 0.05) - 0.5) * 0.05);

        // The hologram, plain white: its own white and grey-blue, its light and shade kept, no colours through it;
        // in faint scanlines crawling up it; and now and then, for a beat, dimmed.
        vec3 holo = col;
        float crawl = uTime * 36.0 * uGlitchOn;
        holo *= 0.97 + 0.03 * step(0.5, fract((gl_FragCoord.y - crawl) / 3.0));
        float flick = hash12(vec2(beat * 1.7, vSeed));
        float flicker = mix(1.0, flick < ${ee.cloud.flicker.toFixed(3)} ? 0.75 : 1.0, uGlitchOn);
        float cover = tex.g;
        // Where it has slipped, a magenta copy one side of it and a cyan the other.
        if (glitch > 0.0) {
          float k = 6.0;
          float left = puff(l - step1 * k).g;
          float right = puff(l + step1 * k).g;
          holo = mix(holo, uSplit[0], clamp(left - tex.g, 0.0, 1.0));
          holo = mix(holo, uSplit[1], clamp(right - tex.g, 0.0, 1.0));
          cover = max(cover, max(left, right));
        }
        // As solid as a hologram can be, and the sky through the rest.
        vec3 drawn = mix(sky, holo, ${ee.cloud.solid.toFixed(2)} * flicker);
        // A clear sky by night: they're gone by the time the stars come out. And beside a pane, thinned away (uThin),
        // as the night thins them.
        gl_FragColor = vec4(drawn, cover * 0.8 * (1.0 - smoothstep(0.0, 0.6, uDusk)) * (1.0 - uThin));
      }
    `})}function Ss(){return new xe({uniforms:{uHead:{value:0},uTail:{value:0},uOpacity:{value:0},uWidth:{value:2.6},uRes:{value:new N(1,1)},uColour:{value:V(ae.streak)}},transparent:!0,depthWrite:!1,side:Ve,blending:So,blendSrc:bo,blendDst:wo,blendSrcAlpha:yo,blendDstAlpha:xo,vertexShader:`
      attribute vec3 aNext;
      attribute float aSide;
      attribute float aU;
      uniform float uHead;
      uniform float uTail;
      uniform float uWidth;
      uniform vec2 uRes;
      varying float vU;
      varying float vSide;

      void main() {
        vec4 c0 = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        vec4 c1 = projectionMatrix * modelViewMatrix * vec4(aNext, 1.0);
        vec2 s0 = c0.xy / c0.w * uRes;
        vec2 s1 = c1.xy / c1.w * uRes;
        vec2 t = normalize(s1 - s0 + vec2(1e-5, 0.0));
        float k = clamp((aU - uTail) / max(uHead - uTail, 1e-4), 0.0, 1.0);
        float w = uWidth * pow(sin(3.14159 * k), 0.6) * (0.55 + 0.45 * k);
        c0.xy += vec2(-t.y, t.x) * aSide * w / uRes * c0.w;
        gl_Position = c0;
        vU = aU;
        vSide = aSide;
      }
    `,fragmentShader:`
      uniform float uHead;
      uniform float uTail;
      uniform float uOpacity;
      uniform vec3 uColour;
      varying float vU;
      varying float vSide;

      void main() {
        if (vU > uHead || vU < uTail) discard;
        float edge = 1.0 - smoothstep(0.35, 1.0, abs(vSide));
        gl_FragColor = vec4(uColour, uOpacity * edge);
      }
    `})}const Ga=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function Ms(){return new xe({uniforms:{tColor:{value:null},tDepth:{value:null},uRes:{value:new N(1,1)},uDpr:{value:1},uNear:{value:.5},uFar:{value:1500},uWeight:{value:1},uThreshold:{value:new N(.01,.05)},uFade:{value:new N(70,260)},uInk:{value:V(ae.ink)},uClumpLine:{value:.24},uClumpShadow:{value:.09},uClumpReach:{value:3.5}},depthTest:!1,depthWrite:!1,vertexShader:Ga,fragmentShader:`
      #include <packing>
      uniform sampler2D tColor;
      uniform sampler2D tDepth;
      uniform vec2 uRes;
      uniform float uDpr;
      uniform float uNear;
      uniform float uFar;
      uniform float uWeight;
      uniform vec2 uThreshold;
      uniform vec2 uFade;
      uniform vec3 uInk;
      uniform float uClumpLine;
      uniform float uClumpShadow;
      uniform float uClumpReach;
      varying vec2 vUv;
      ${_e}

      float depthAt(vec2 uv) {
        return -perspectiveDepthToViewZ(texture2D(tDepth, uv).x, uNear, uFar);
      }

      // What a pixel shows, from its alpha: an even number for a clump of the
      // crown, 253 for flowers, which go uninked, and 255 for anything else.
      float clumpAt(vec2 uv) {
        return floor(texture2D(tColor, uv).a * 255.0 + 0.5);
      }
      bool isLeaf(float id) {
        return id < 252.5 && mod(id, 2.0) < 0.5;
      }

      // How far the centre stands proud of the pair either side of it.
      float proud(vec2 uv, vec2 o, float iz, float z) {
        return (iz - 0.5 * (1.0 / depthAt(uv + o) + 1.0 / depthAt(uv - o))) * z;
      }

      // Paper: a fine tooth, and long faint fibres.
      vec3 paper(vec3 col, vec2 css) {
        float tooth = hash12(floor(css));
        float fibre = noise2(css * vec2(0.012, 0.09));
        return col * (1.0 - 0.028 * (tooth - 0.5) - 0.02 * (fibre - 0.5));
      }

      void main() {
        vec3 col = texture2D(tColor, vUv).rgb;
        vec2 css = gl_FragCoord.xy / uDpr;
        vec2 wob = (vec2(noise2(css * 0.045), noise2(css * 0.045 + 19.7)) - 0.5) * 1.6 * uDpr / uRes;
        vec2 uv = vUv + wob;
        vec2 px = uWeight * uDpr / uRes;
        float z = depthAt(uv);
        // Open sky stands proud of nothing and holds no leaves: there's no ink
        // to find there, only paper — and it's nearly half the frame.
        if (z > 0.9 * uFar) {
          gl_FragColor = vec4(paper(col, css), 1.0);
          return;
        }
        float iz = 1.0 / z;
        float edge = max(
          max(proud(uv, vec2(px.x, 0.0), iz, z), proud(uv, vec2(0.0, px.y), iz, z)),
          max(proud(uv, px * 0.7071, iz, z), proud(uv, vec2(px.x, -px.y) * 0.7071, iz, z)));

        float fade = 1.0 - 0.9 * smoothstep(uFade.x, uFade.y, z);
        vec3 ink = mix(uInk, col * 0.4, 0.5);

        // Inside the crown: where a clump overlaps one behind it, a faint line
        // along its edge, and the slightest shadow it lays on that one — most
        // below it, as the light comes from above.
        float me = clumpAt(uv);
        if (isLeaf(me)) {
          vec2 reach = uClumpReach * uDpr / uRes;
          float overlap = 0.0;
          float shadow = 0.0;
          for (int i = 0; i < 8; i++) {
            float a = float(i) * 0.7853982;
            vec2 dir = vec2(cos(a), sin(a));
            vec2 near = uv + dir * px;
            float other = clumpAt(near);
            if (isLeaf(other) && abs(other - me) > 0.5 && depthAt(near) > z + 0.3) overlap = 1.0;
            vec2 far = uv + dir * reach;
            other = clumpAt(far);
            if (isLeaf(other) && abs(other - me) > 0.5 && depthAt(far) < z - 0.3) shadow += 0.08 + 0.3 * max(dir.y, 0.0);
          }
          col *= 1.0 - uClumpShadow * smoothstep(0.0, 0.6, shadow) * fade;
          col = mix(col, ink, uClumpLine * overlap * fade);
        }

        // Every form against what's behind it: the strong line.
        float line = smoothstep(uThreshold.x, uThreshold.y, edge);
        float weight = mix(0.55, 0.92, smoothstep(0.06, 0.3, edge)) * fade;
        if (abs(me - 253.0) < 0.5) weight = 0.0;
        col = mix(col, ink, line * weight);

        gl_FragColor = vec4(paper(col, css), 1.0);
      }
    `})}function ks(){return new xe({uniforms:{tDiffuse:{value:null},resolution:{value:new N(1,1)},uDpr:{value:1},uFringe:{value:ee.fringe}},depthTest:!1,depthWrite:!1,vertexShader:Ga,fragmentShader:An.fragmentShader.replace(/void main\(\)[\s\S]*$/,"")+`
      uniform float uDpr;
      // Colour fringe at the corners, in CSS px.
      uniform float uFringe;

      void main() {
        vec4 c = ApplyFXAA(tDiffuse, resolution.xy, vUv);
        // The fringe: red and blue drawn a little apart, out toward the frame's edges.
        vec2 fromMiddle = vUv - 0.5;
        float fringe = uFringe * 2.0 * dot(fromMiddle, fromMiddle);
        if (fringe > 0.2) {
          vec2 off = normalize(fromMiddle) * fringe * uDpr * resolution.xy;
          float k = smoothstep(0.2, 0.8, fringe);
          c.r = mix(c.r, texture2D(tDiffuse, vUv + off).r, k);
          c.b = mix(c.b, texture2D(tDiffuse, vUv - off).b, k);
        }
        gl_FragColor = vec4(c.rgb, 1.0);
      }
    `})}const{first:Ts,every:Ls,flight:As,linger:ta,length:zs,slant:Ds,tail:Es}=he.shootingStars,oa={land:.05,crown:.04},Xt=.92,Ps=32,ut=([t,o])=>t+Math.random()*(o-t),Te=new y,Kt=new y,aa=new y,ht=new y,Zt=new y,na=new y,Qt=new y,Fs=(t,o,a,e,n,s)=>{const r=n-a,i=s-e,l=E.clamp(((t-a)*r+(o-e)*i)/(r*r+i*i),0,1);return Math.hypot(t-a-r*l,o-e-i*l)};class Cs{constructor(o,a,e){this.sky=o,this.land=a,this.lobes=e,this.falling=!1,this.span=0,this.time=0,this.flies=0,this.next=0,this.waiting=!1}path(o){o.updateMatrixWorld();let a=-1;for(const r of this.land)for(let i=0;i<r.length;i+=3)Te.set(r[i],r[i+1],r[i+2]).project(o),Te.z<1&&Math.abs(Te.x)<1.05&&Te.y>a&&(a=Te.y);const e=o.aspect,n=a+2*oa.land;aa.setFromMatrixColumn(o.matrixWorld,0);const s=this.lobes.map(r=>(Te.copy(r.centre).project(o),Kt.copy(r.centre).addScaledVector(aa,r.radius).project(o),{x:Te.x*e,y:Te.y,r:Math.hypot((Kt.x-Te.x)*e,Kt.y-Te.y)+2*oa.crown}));for(let r=0;r<Ps;r++){const i=2*ut(zs)*Math.min(1,e),l=E.degToRad(ut(Ds)),d=Math.cos(l)*i*(Math.random()<.5?-1:1),f=Math.sin(l)*i*(Math.random()<.5?-1:1),p=Xt*e,x=-p+Math.random()*2*p,m=n+Math.random()*(Xt-n),h=x+d,v=m+f;if(!(Math.abs(h)>p||v>Xt||v<n)&&!s.some(g=>Fs(g.x,g.y,x,m,h,v)<g.r))return{from:[x/e,m],to:[h/e,v]}}return null}launch(o){const a=this.path(o);return a?(ht.set(a.from[0],a.from[1],.5).unproject(o).sub(o.position).normalize(),Zt.set(a.to[0],a.to[1],.5).unproject(o).sub(o.position).normalize(),Qt.crossVectors(ht,Zt).normalize(),na.crossVectors(Qt,ht).normalize(),this.sky.uFrom.value.copy(ht),this.sky.uAlong.value.copy(na),this.sky.uSide.value.copy(Qt),this.span=E.radToDeg(ht.angleTo(Zt)),this.flies=ut(As),this.time=0,this.falling=!0,a):null}update(o,a,e,n){e?this.waiting||(this.waiting=!0,this.next=ut(Ts)):this.waiting=!1,this.falling?this.fly(o):this.waiting&&n&&(this.next-=o)<=0&&(this.next=ut(Ls),this.launch(a),this.falling&&this.fly(0))}fly(o){this.time+=o;const a=this.sky.uFall.value,e=this.time/this.flies;if(this.time>=this.flies+ta){this.falling=!1,a.set(0,0,0,0);return}const n=E.smoothstep,s=this.span*Math.min(1,e),r=n(e,0,.12)*(1-n(this.time,this.flies,this.flies+ta)),i=n(e,0,.12)*(1-n(e,.7,1));a.set(s,this.span*Es,r,i)}}const sa=Math.PI*2,po=new y(0,0,1),ia=new y(0,1,0),Lt=t=>Math.min(1,Math.max(0,t)),Jt=t=>t*t*(3-2*t),Ia=-13,Na=[[.45,.3],[.6,.95],[.05,1.3],[-.45,.9],[-.15,.3],[.75,.02]],ra=[[[1.8,.15],[3.6,.05],[5.4,.25],[7,.2]],[[1.8,.25],[3.6,.7],[5.2,1.3],[6.6,1.8]],[[1.7,.15],[3.2,.5],[4.2,1.05],[4.7,1.6],[4.45,1.95],[4.05,1.8]],[[1.8,-.2],[3.6,-.55],[5.4,-.7],[7,-.6]]],ja=(t,o)=>{const a=(Math.random()-.5)*1.6;o(t,a-.3),o(t*.72,a*.7+.25),o(t*.45,a*.4-.1),o(t*.2,.08)},Wa=(t,o,a)=>{const e=ra[Math.floor(Math.random()*ra.length)],n=.85+.35*Math.random(),s=.75+.5*Math.random();for(const[r,i]of e)a(t+r*n,o+i*s)},Eo=(t,o)=>{const a=new ba(t,!1,"centripetal"),e=(t.length-1)*24;a.arcLengthDivisions=e;const n=a.getLengths(e);return{curve:a,at:o.map(s=>n[s*24])}},_s=(t,o)=>{const a=[],e=(Math.random()-.25)*.24,n=(x,m)=>a.push(new y(t.x+x,t.y+m,t.z+Math.max(0,x)*e));ja(Ia-t.x,n),n(-1.4,-.04);const s=a.length;n(0,0),n(1.3,.22);let r=2.4;const i=.4;if(o){const x=1.05+.4*Math.random();for(const[m,h]of Na)n(r+m*x,i+h*x);r+=1.2*x}n(r+1.4,i+(Math.random()-.5)*.4);const l=a.length-1;Wa(r+1.4,i,n);const{curve:d,at:[f,p]}=Eo(a,[s,l]);return{curve:d,start:f,release:p}},Rs=t=>{const o=new y(t.x-.8,t.y+1,t.z+.3),a=[],e=(n,s)=>a.push(new y(o.x+n,o.y+s,o.z));return ja(Ia-o.x,e),e(-1.2,-.1),e(0,0),e(1.8,.1),Wa(1.8,.1,e),Eo(a,[]).curve},Os=t=>{for(let o=0;o<6;o++){const a=Math.random(),e=a<.55,n=a>=.88,s=e?3+Math.random()*13:n?-6+Math.random()*12:-14-Math.random()*26,r=e?1.2+Math.random():n?11.5+Math.random()*2:1.5+Math.random()*3.5,i=v=>n?r:ue(v,s)+r,l=e?-26+Math.random()*10:-50+Math.random()*14,d=(e?30+Math.random()*12:40+Math.random()*15)/8,f=Math.random()*6,p=Math.random()<.3?3+Math.floor(Math.random()*3):-1,x=[];for(let v=0;v<=8;v++){const g=l+d*v,w=i(g)+Math.sin(v*.9+f)*.35;if(x.push(new y(g,w,s+Math.sin(g*.15+f)*.8)),v!==p)continue;const u=.9+.5*Math.random();for(const[b,A]of Na)x.push(new y(g+b*u,w+A*u,x[x.length-1].z))}const{curve:m}=Eo(x,[]);if(m.getSpacedPoints(48).every(v=>t.every(g=>v.distanceTo(g.centre)>g.radius+Ct.clearance)))return m}return null},At=180;class Gs{constructor(){this.material=Ss(),this.active=!1,this.geometry=new gt,this.t=0,this.length=1,this.opacity=.82;const o=At+1,a=new Float32Array(o*2),e=new Float32Array(o*2);for(let s=0;s<o;s++)a[s*2]=-1,a[s*2+1]=1,e[s*2]=e[s*2+1]=s/At;const n=[];for(let s=0;s<At;s++)n.push(s*2,s*2+1,s*2+2,s*2+1,s*2+3,s*2+2);this.geometry.setAttribute("position",new Qe(new Float32Array(o*6),3)),this.geometry.setAttribute("aNext",new Qe(new Float32Array(o*6),3)),this.geometry.setAttribute("aSide",new Qe(a,1)),this.geometry.setAttribute("aU",new Qe(e,1)),this.geometry.setIndex(n),this.mesh=new Mo(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=2}launch(o,a,e,n=.82){const s=o.getSpacedPoints(At),r=this.geometry.attributes.position.array,i=this.geometry.attributes.aNext.array;s.forEach((l,d)=>{const f=s[d+1]??l.clone().multiplyScalar(2).sub(s[d-1]);for(let p=0;p<2;p++){const x=(d*2+p)*3;r[x]=l.x,r[x+1]=l.y,r[x+2]=l.z,i[x]=f.x,i[x+1]=f.y,i[x+2]=f.z}}),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aNext.needsUpdate=!0,this.length=o.getLength(),this.opacity=n,this.t=-a,this.material.uniforms.uWidth.value=e,this.active=!0}update(o){if(!this.active)return;this.t+=o;const a=this.t*ve.streakSpeed,e=Math.min(this.length,Math.max(0,a)),n=Math.min(this.length,Math.max(0,a-ve.streakLength)),s=this.material.uniforms;s.uHead.value=e/this.length,s.uTail.value=n/this.length,s.uOpacity.value=this.opacity,this.mesh.visible=e-n>.01,n>=this.length&&(this.active=!1,this.mesh.visible=!1)}}const Is=.55,la=1.6,zt=new y,Ot=new at,Dt=new y,Ns=new at,js=(t,o,a)=>{let e=0;for(const n of o){const s=n.x-t.x,r=n.y-t.y,i=n.z-t.z,l=s*a.x+r*a.y+i*a.z;if(l<=0)continue;const d=Math.hypot(s-a.x*l,r-a.y*l,i-a.z*l)/n.w;e=Math.max(e,1-E.smoothstep(d,.62,.96))}return 1-.78*e},ca=(t,o,a)=>a.setFromUnitVectors(po,t).premultiply(Ot.setFromAxisAngle(t,o));class Ws{constructor(o,a,e){this.phase="idle",this.landedAt=0,this.clock=0,this.hang=new y,this.curve=null,this.length=1,this.release=1,this.s=0,this.speed=0,this.offset=new y,this.pos=new y,this.base=new y,this.vel=new y,this.quat=new at,this.hold=new at,this.spinAxis=new y(1,0,0),this.swing=0,this.swingAmp=0,this.swingDir=new y(1,0,0),this.yaw=0,this.size=1,this.material=ms(a,e),this.mesh=new Mo(o,this.material),this.mesh.visible=!1,this.mesh.frustumCulled=!1}launch(o,a,e,n,s){this.phase="waiting",this.clock=-s,this.hang.copy(o),this.curve=a,this.length=a.getLength(),this.release=n,this.s=e,this.speed=0,this.size=.88+.24*Math.random(),this.spinAxis.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),this.material.uniforms.uTint.value=Math.random(),this.material.uniforms.uSeed.value=Math.random(),this.material.uniforms.uHolo.value=0,this.material.depthWrite=!0}fadeOut(){this.phase==="rest"&&(this.phase="fade",this.clock=0)}update(o,a,e,n){if(this.phase==="idle")return;this.clock+=o;let s=1,r=0,i=1;switch(this.phase){case"waiting":if(this.clock<0)break;this.hold.copy(e.quaternion).multiply(Ot.setFromAxisAngle(po,(Math.random()-.5)*1.6)),this.phase="tug",this.clock=0;case"tug":{i=0,Ao(this.hang,a.time,a.level,this.pos).add(this.hang);const f=Math.sin(this.clock*26)*.32*Math.min(1,this.clock*4);this.quat.copy(this.hold).multiply(Ot.setFromAxisAngle(po,f)),r=.6,this.clock>=Is&&(this.phase="ride",this.clock=0,this.offset.copy(this.pos).sub(this.curve.getPointAt(Math.min(1,this.s/this.length),zt)));break}case"ride":{const f=ve.rideSpeed*(.35+.65*Lt(a.level/.6));this.speed+=(f-this.speed)*(1-Math.exp(-o*2.5)),this.s+=this.speed*o;const p=Math.min(1,this.s/this.length);this.curve.getPointAt(p,this.pos).addScaledVector(this.offset,1-Jt(Lt(this.clock/.6))),i=Jt(Lt(this.clock/1.4)),this.spinAxis.applyAxisAngle(ia,o*.7).normalize(),this.quat.multiply(Ot.setFromAxisAngle(this.spinAxis,o*(2.4+3*a.level))).normalize(),r=1,(this.s>=this.release||a.level<.18&&this.clock>2)&&(this.phase="fall",this.clock=0,this.curve.getTangentAt(p,this.vel).multiplyScalar(this.speed),this.base.copy(this.pos),this.swing=0,this.swingAmp=0,this.swingDir.set(1,0,(Math.random()-.5)*1.2).normalize(),this.yaw=Math.random()*sa);break}case"fall":{zt.set(ve.drift*(.5+a.level),-.85,0),this.vel.lerp(zt,1-Math.exp(-o*1.4)),this.base.addScaledVector(this.vel,o),this.swingAmp=Math.min(1,this.swingAmp+o/1.8),this.swing+=o*sa/ve.swingPeriod;const f=Math.sin(this.swing)*this.swingAmp;this.pos.copy(this.base).addScaledVector(this.swingDir,ve.swingWidth*f),this.pos.y+=ve.swingLift*f*f,this.yaw+=o*.45,Dt.subVectors(e.position,this.pos).normalize().multiplyScalar(.7).add(ia).addScaledVector(this.swingDir,-.85*f).normalize(),this.quat.slerp(ca(Dt,this.yaw,Ns),1-Math.exp(-o*(.8+3*this.swingAmp))),r=.35;const p=ue(this.pos.x,this.pos.z);this.pos.y<p+.12&&(this.pos.y=p+.12,vt(this.pos.x,this.pos.z,Dt).lerp(zt.subVectors(e.position,this.pos).normalize(),.45).normalize(),ca(Dt,this.yaw,this.hold),this.phase="rest",this.clock=0,this.landedAt=a.time,Fa(n,a.time));break}case"rest":this.quat.slerp(this.hold,1-Math.exp(-o*6)),this.clock>ve.restFor&&this.fadeOut();break;case"fade":if(s=1-Jt(Lt(this.clock/la)),this.pos.y-=o*.03,this.clock>=la){this.phase="idle",this.mesh.visible=!1;return}break}this.mesh.visible=this.phase!=="waiting",this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.quat),this.mesh.scale.setScalar(E.lerp(ve.size,ve.flyingSize,i)*this.size*s);const l=this.material.uniforms;l.uFlutter.value+=(r-l.uFlutter.value)*(1-Math.exp(-o*4));const d=this.phase==="waiting"||this.phase==="tug"?0:1;l.uHolo.value+=(d-l.uHolo.value)*(1-Math.exp(-o*5)),this.material.depthWrite=l.uHolo.value<.5,this.mesh.scale.multiplyScalar(1+.2*l.uHolo.value),l.uShadow.value=js(this.pos,n.uLobes.value,n.uSun.value)}}const Hs=({model:t,wind:o,uniforms:a,atlas:e})=>{const n=B(m=>m.gl),s=B(m=>m.scene),r=B(m=>m.camera),i=B(m=>m.size.width),l=B(m=>m.size.height),d=P.useMemo(()=>new hn(1,1,6,6),[]),f=P.useMemo(()=>Array.from({length:8},()=>new Gs),[]),p=P.useMemo(()=>({next:6+Math.random()*4}),[]),x=P.useMemo(()=>Array.from({length:10},()=>new Ws(d,a,e)),[d,a,e]);return P.useEffect(()=>()=>{d.dispose(),f.forEach(m=>{m.mesh.geometry.dispose(),m.material.dispose()}),x.forEach(m=>m.material.dispose())},[d,f,x]),P.useEffect(()=>{f.forEach(m=>m.material.uniforms.uRes.value.set(i/2,l/2))},[f,i,l]),P.useEffect(()=>{var g;const m=[f[0].mesh,x[0].mesh],h=new so(1,1,{depthTexture:new Sa(1,1)}),v=n.getRenderTarget();m.forEach(w=>w.visible=!0),n.setRenderTarget(h),n.render(s,r),n.setRenderTarget(v),m.forEach(w=>w.visible=!1),(g=h.depthTexture)==null||g.dispose(),h.dispose()},[n,s,r,f,x]),P.useEffect(()=>(o.onGust=()=>{var v,g;const m=Math.random()<ve.twoLeafChance?2:1;let h=null;for(let w=0;w<m;w++){const u=x.find(M=>M.phase==="idle");if(!u||t.loose.length===0)break;const b=t.loose[Math.floor(Math.random()*t.loose.length)],A=Ao(b,o.time,o.level).add(b),{curve:L,start:k,release:G}=_s(A,Math.random()<ve.loopChance),R=w*.9;(v=f.find(M=>!M.active))==null||v.launch(L,R,w?1.8:2.5),u.launch(b,L,k,G,R+k/ve.streakSpeed),h??(h=A)}h&&((g=f.find(w=>!w.active))==null||g.launch(Rs(h),.25,1.9))},()=>{o.onGust=null}),[o,t,x,f]),fe((m,h)=>{const v=Math.min(h,.05);if(o.held&&(p.next=Math.max(p.next,o.time+We.afterHold)),o.time>=p.next){const[b,A]=Ct.every;p.next=o.time+b+Math.random()*(A-b);const L=Math.random()<Ct.pairChance?2:1;for(let k=0;k<L;k++){const G=Os(t.lobes),R=f.find(z=>!z.active);if(!G||!R)break;const M=G.getPointAt(.6).distanceTo(X);R.launch(G,k*.7,2.4*E.clamp(34/M,.85,1.15),Ct.opacity)}}for(const b of f)b.update(v);let g=0,w=null,u=!1;for(const b of x)b.update(v,o,r,a),(b.phase==="tug"||b.phase==="ride")&&(u=!0),b.phase==="rest"&&(g++,(!w||b.landedAt<w.landedAt)&&(w=b));g>ve.maxResting&&(w==null||w.fadeOut()),o.carrying=u}),Y.jsxs(Y.Fragment,{children:[f.map((m,h)=>Y.jsx("primitive",{object:m.mesh},`streak${h}`)),x.map((m,h)=>Y.jsx("primitive",{object:m.mesh},`leaf${h}`))]})},$s=()=>{const t=B(i=>i.gl),o=B(i=>i.scene),a=B(i=>i.camera),e=B(i=>i.size.width),n=B(i=>i.size.height),s=B(i=>i.viewport.dpr),r=P.useMemo(()=>{const i=new so(1,1,{depthTexture:new Sa(1,1)}),l=new so(1,1,{depthBuffer:!1}),d=Ms();d.uniforms.tColor.value=i.texture,d.uniforms.tDepth.value=i.depthTexture,d.uniforms.uWeight.value=qe.weight,d.uniforms.uThreshold.value.set(...qe.threshold),d.uniforms.uFade.value.set(...qe.fade),d.uniforms.uClumpLine.value=qe.clumpLine,d.uniforms.uClumpShadow.value=qe.clumpShadow,d.uniforms.uClumpReach.value=qe.clumpShadowWidth;const f=ks();f.uniforms.tDiffuse.value=l.texture;const p=new gt;p.setAttribute("position",new Se([-1,-1,0,3,-1,0,-1,3,0],3)),p.setAttribute("uv",new Se([0,0,2,0,0,2],2));const x=new Mo(p,d);x.frustumCulled=!1;const m=new dn;return m.add(x),{painted:i,inked:l,ink:d,smooth:f,geometry:p,quad:x,post:m,camera:new _t(-1,1,1,-1,0,1)}},[]);return P.useEffect(()=>()=>{var i;(i=r.painted.depthTexture)==null||i.dispose(),r.painted.dispose(),r.inked.dispose(),r.ink.dispose(),r.smooth.dispose(),r.geometry.dispose()},[r]),P.useLayoutEffect(()=>{const i=Math.max(1,Math.round(e*s)),l=Math.max(1,Math.round(n*s));r.painted.setSize(i,l),r.inked.setSize(i,l),r.ink.uniforms.uRes.value.set(i,l),r.ink.uniforms.uDpr.value=s,r.smooth.uniforms.resolution.value.set(1/i,1/l),r.smooth.uniforms.uDpr.value=s},[r,e,n,s]),fe(()=>{r.ink.uniforms.uNear.value=a.near,r.ink.uniforms.uFar.value=a.far,t.setRenderTarget(r.painted),t.render(o,a),r.quad.material=r.ink,t.setRenderTarget(r.inked),t.render(r.post,r.camera),r.quad.material=r.smooth,t.setRenderTarget(null),t.render(r.post,r.camera)},1),null},Po=new y().subVectors(ko,X),Us=Po.length();Po.normalize();const Bs=t=>{const o=1-E.smoothstep(t,.6,1.6),a=ko.clone().lerp(new y(...J.narrowTarget),o),e=a.clone().addScaledVector(Po,-Us*(1+(J.drawBack-1)*o)),n=1-E.smoothstep(t,...J.phone.aspect),s=new y(...J.phone.target),r=new y(...J.phone.position).sub(s).multiplyScalar(Math.max(1,J.phone.framedFor/t)).add(s);return a.lerp(s,n),e.lerp(r,n),e.y=Math.max(e.y,ue(e.x,e.z)+J.minEyeHeight),{position:e,target:a,phone:n}},Be=new y(...ce.crownCentre),tt=ce.crownRadii[0]+ce.lobeRadius[1],eo={fill:.62,minBack:.12,maxFov:50},ua={stiffness:170,damping:28},ha=.001,ot=t=>Math.tan(E.degToRad(t)/2),da=t=>[t.position.x,t.position.y,t.position.z,t.fov*.2,t.shift*10,t.lift*10],fa=(t,o)=>{const a=da(t);return da(o).map((e,n)=>e-a[n])},Ha=(t,o)=>{const a=(t.x-Ce.apex.x)*$.x+(t.z-Ce.apex.z)*$.z,e=o.x*$.x+o.z*$.z;return e>.001?Math.max(0,(a-3)/e):0},oe=new Rt,vo=new y(0,ue(0,0),0),Vs=2.5,qs=1.1,Ys=18,Xs=(t,o,a)=>{if(a>=1)return t;const e=t.target.clone().sub(t.position).normalize(),n=t.position.clone(),s=eo.fill*a*o,r=n.distanceTo(Be),i=Math.min(Math.max(r*eo.minBack,tt/(s*ot(t.fov))-r),Ha(n,e));n.addScaledVector(e,-i),n.y=Math.max(n.y,ue(n.x,n.z)+J.minEyeHeight);const l=n.distanceTo(Be),d=tt/(l*ot(t.fov))>s?Math.min(eo.maxFov,E.radToDeg(2*Math.atan(tt/(l*s)))):t.fov;oe.fov=d,oe.aspect=o,oe.filmOffset=0,oe.position.copy(n),oe.lookAt(t.target),oe.updateMatrixWorld(),oe.updateProjectionMatrix();const f=Be.clone().project(oe).x,p=-(a-1-f)*ot(d)*o*oe.getFilmWidth();return{position:n,target:t.target.clone(),fov:d,shift:p,lift:0}},Ks=58,Zs=(t,o,a)=>{const e=t.target.clone().sub(t.position).normalize(),n=t.position.clone(),s=a.width*o,r=n.distanceTo(Be),i=Math.max(-.4*r,Math.min(tt/(s*ot(t.fov))-r,Ha(n,e)));n.addScaledVector(e,-i),n.y=Math.max(n.y,ue(n.x,n.z)+J.minEyeHeight);const l=n.distanceTo(Be),d=tt/(l*ot(t.fov))>s?Math.min(Ks,E.radToDeg(2*Math.atan(tt/(l*s)))):t.fov;oe.fov=d,oe.aspect=o,oe.filmOffset=0,oe.position.copy(n),oe.lookAt(t.target),oe.updateMatrixWorld(),oe.updateProjectionMatrix();const f=Be.clone().project(oe).x,p=vo.clone().project(oe).y,x=-(2*a.centre-1-f)*ot(d)*o*oe.getFilmWidth(),m=(1-2*a.foot-p)/2;return{position:n,target:t.target.clone(),fov:d,shift:x,lift:m}},to=t=>({position:t.position.clone(),target:t.target.clone(),fov:t.fov,shift:t.shift,lift:t.lift}),Qs=(t,o,a,e)=>{t.position.lerpVectors(o.position,a.position,e),t.target.lerpVectors(o.target,a.target,e),t.fov=E.lerp(o.fov,a.fov,e),t.shift=E.lerp(o.shift,a.shift,e),t.lift=E.lerp(o.lift,a.lift,e)},$a=(t,o)=>{if(Math.abs(o)<1e-6){t.view&&(t.view.enabled=!1);return}t.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:o,width:1,height:1}},ma=(t,o)=>{t.position.copy(o.position),t.lookAt(o.target),t.fov=o.fov,t.filmOffset=o.shift,$a(t,o.lift),t.updateProjectionMatrix()},mt=()=>{var t;return((t=window.matchMedia)==null?void 0:t.call(window,"(prefers-reduced-motion: reduce)").matches)??!1},Js=({free:t,fov:o,clear:a,place:e,motion:n})=>{const s=B(h=>h.camera),r=B(h=>h.size.width),i=B(h=>h.size.height),l=r/i,d=P.useMemo(()=>Bs(l),[l]),f=P.useMemo(()=>({position:d.position,target:d.target,fov:E.lerp(o,J.phone.fov,d.phone),shift:0,lift:0}),[d,o]),p=P.useMemo(()=>e?Zs(f,l,e):Xs(f,l,a),[f,l,a,e]),x=P.useRef({now:null,from:null,to:null,p:0,v:0,size:""});P.useLayoutEffect(()=>{const h=x.current,v=`${r}x${i}`;if(s.near=.5,s.far=1500,s.aspect=l,!h.now||v!==h.size||t||mt())h.now=to(p),h.from=null,h.v=0;else{let g=0;if(h.from&&h.to&&h.v){const w=fa(h.from,h.to),u=fa(h.now,p),b=u.reduce((A,L)=>A+L*L,0);b>1e-9&&(g=h.v*w.reduce((A,L,k)=>A+L*u[k],0)/b)}h.from=to(h.now),h.to=to(p),h.p=0,h.v=g}h.size=v,n.moving=!!h.from,t?(s.fov=f.fov,s.filmOffset=0,$a(s,0),s.updateProjectionMatrix()):ma(s,h.now)},[s,r,i,l,f,p,t,n]),fe((h,v)=>{if(t){const b=ue(s.position.x,s.position.z)+J.minEyeHeight;s.position.y<b&&(s.position.y=b);return}const g=x.current;if(!g.from||!g.now)return;const w=Math.min(v,1/20);for(let b=0;b<w;b+=1/120){const A=Math.min(.008333333333333333,w-b);g.v+=(ua.stiffness*(1-g.p)-ua.damping*g.v)*A,g.p+=g.v*A}const u=Math.abs(1-g.p)<ha&&Math.abs(g.v)<ha;Qs(g.now,g.from,p,u?1:g.p),u&&(g.from=null,g.to=null,g.v=0,n.moving=!1),ma(s,g.now)},-2);const m=P.useMemo(()=>{const h=d.position.clone().sub(d.target),v=Math.atan2(h.x,h.z),g=Math.acos(h.y/h.length()),w=E.degToRad;return{azimuth:[v-w(J.freeTurn),v+w(J.freeTurn)],polar:[g-w(J.freeTilt),Math.min(Math.PI/2+.02,g+w(J.freeTilt))],distance:[h.length()*J.freeReach[0],h.length()*J.freeReach[1]]}},[d]);return t?Y.jsx(Ln,{makeDefault:!0,target:d.target,enableDamping:!0,enablePan:!1,dampingFactor:.08,minAzimuthAngle:m.azimuth[0],maxAzimuthAngle:m.azimuth[1],minPolarAngle:m.polar[0],maxPolarAngle:m.polar[1],minDistance:m.distance[0],maxDistance:m.distance[1]}):null},ei=({wind:t,stars:o,motion:a,settling:e,drawn:n,paused:s,wake:r})=>{const i=B(d=>d.frameloop);P.useEffect(()=>{if(i!=="never")return;let d=0,f=-1/0;const p=()=>a.moving||e.season||e.dusk||e.calm||e.clouds,x=m=>{s&&n.frames>=2&&!p()||(d=requestAnimationFrame(x),!(m-f<1e3/(t.carrying||a.moving||o.falling?jo.full:jo.calm)-2)&&(f=m,Ho(m/1e3)))};return d=requestAnimationFrame(x),()=>cancelAnimationFrame(d)},[t,o,a,e,n,s,i,r]);const l=B(d=>d.size);return P.useEffect(()=>{if(!s||i!=="never"||n.frames<2)return;const d=requestAnimationFrame(f=>Ho(f/1e3));return()=>cancelAnimationFrame(d)},[l,s,i,n]),null},Et=new y,Le=new y,oo=new y,Pt=new y,pa=new y,ao=new N,Ke=new N,Ze=new N,Ft=new N,va=new N,ti=(t,o,a)=>{Ft.subVectors(a,o);const e=E.clamp(Ft.dot(va.subVectors(t,o))/Math.max(Ft.lengthSq(),1e-6),0,1);return va.copy(o).addScaledVector(Ft,e).distanceTo(t)},oi=.05,ai=1.2,ni=.4,si=.8,ii=(t,o,a)=>{fe((e,n)=>{t.update(Math.min(n,1/20)),a.uTime.value=t.time,a.uGust.value=t.level;for(let s=0;s<o.lobes.length;s++){const r=o.lobes[s];Ao(r.centre,t.time,t.level,Et).add(r.centre),a.uLobes.value[s].set(Et.x,Et.y,Et.z,r.radius)}},-1)},ri=(t,o,a)=>{const e=P.useMemo(()=>{const n=xa[o],s=[],r=(i,l)=>l.forEach((d,f)=>s.push([i[f],V(d)]));return r(t.uLeaf.value,n.leaf),r(t.uLeafAlt.value,n.leafAlt),r(t.uGrass.value,n.grass),r([t.uGrassPatch.value],[n.grassPatch]),r(t.uGrove.value,n.grove),{pairs:s,settled:!1}},[t,o]);P.useLayoutEffect(()=>{a.season=!0},[e,a]),fe((n,s)=>{if(e.settled)return void(a.season=!1);const r=1-Math.exp(-Math.min(s,1/20)*2.2);let i=0;for(const[l,d]of e.pairs)l.lerp(d,r),i=Math.max(i,l.distanceToSquared(d));if(i<1e-7){for(const[l,d]of e.pairs)l.copy(d);e.settled=!0,a.season=!1}})},li=(t,o,a)=>{const e=P.useRef(t.uDusk.value);P.useLayoutEffect(()=>{a.dusk=e.current!==(o?1:0)},[o,a]),fe((n,s)=>{const r=o?1:0;if(e.current===r)return void(a.dusk=!1);const i=Math.min(s,1/20)/he.turn;e.current=r>e.current?Math.min(r,e.current+i):Math.max(r,e.current-i),t.uDusk.value=E.smoothstep(e.current,0,1),a.dusk=e.current!==r})},ga={still:1.1,stir:1.4},ci=(t,o,a)=>{const e=P.useRef(t.uCalm.value);P.useLayoutEffect(()=>{a.calm=e.current!==(o?1:0)},[o,a]),fe((n,s)=>{const r=o?1:0;if(e.current===r)return void(a.calm=!1);const i=Math.min(s,1/20)/(o?ga.still:ga.stir);e.current=mt()?r:r>e.current?Math.min(r,e.current+i):Math.max(r,e.current-i),t.uCalm.value=E.smoothstep(e.current,0,1),a.calm=e.current!==r})},ui=({season:t,dusk:o=!1,freeCamera:a=!1,fov:e=J.fov,clear:n=1,place:s=null,still:r=!1,calm:i=!1,paused:l=!1,onReady:d,handle:f})=>{const p=B(M=>M.camera),x=B(M=>M.gl),m=B(M=>M.get),h=P.useRef(t).current,v=P.useRef(o).current,g=P.useRef(i).current,w=P.useRef(r).current,u=P.useMemo(()=>{const M=Cn(),z=ts(),O=Xn(),H=Gn(),U=$n(),Z=ss(),I=us(h,v);I.uCalm.value=g?1:0;const T=I.uCastSun.value,C=te=>te.clone().addScaledVector(T,-te.y/T.y),_=C(M.lobes.reduce((te,pe)=>te.add(pe.centre),new y).divideScalar(M.lobes.length)),j=Math.max(...M.lobes.map(te=>{const pe=C(te.centre);return Math.hypot(pe.x-_.x,pe.z-_.z)+te.radius/T.y})),q=new fn(new mn(1,1),fs(I),M.lobes.length),K=new pn;M.lobes.forEach((te,pe)=>{const De=te.radius*.66;q.setMatrixAt(pe,K.makeScale(De,De*.82,De).setPosition(te.centre))}),q.frustumCulled=!1;const me=Dn(),ne=Un(),le=Yn(ne),se=Bo(To,Ta),Q=Bo(ka,La),ye=ws(I),Oe=[me,se,Q].map(te=>te.getAttribute("position").array);return{model:M,atlas:z,tuftAtlas:O,daisyAtlas:H,groveAtlas:U,puffAtlas:Z,woodsLine:le,cores:q,uniforms:I,drawn:{frames:0},motion:{moving:!1},settling:{season:!1,dusk:!1,calm:!1,clouds:!1},wind:new ls(Math.random),stars:new Cs(ye.uniforms,[...Oe,Bn(ne)],M.lobes),geometry:{ground:me,tufts:Kn(),daisies:Wn(),grove:ne,clouds:is(),nearRidge:se,farRidge:Q,sky:new vn(600,48,24)},material:{leaves:ds(I,z),wood:ps(I),ground:vs(I,_,j+.5,le),tufts:gs(I,O,_,j+.5),daisies:xs(I,H,_,j+.5),grove:ys(I,U),clouds:bs(I,Z),nearRidge:ea(I,ae.ridgeNear,.42),farRidge:ea(I,ae.ridgeFar,.55),sky:ye}}},[h,v,g]);P.useLayoutEffect(()=>{w&&(u.material.clouds.uniforms.uThin.value=1)},[u,w]),P.useEffect(()=>()=>{u.model.wood.dispose(),u.model.leaves.dispose(),u.atlas.dispose(),u.tuftAtlas.dispose(),u.daisyAtlas.dispose(),u.groveAtlas.dispose(),u.puffAtlas.dispose(),u.woodsLine.dispose(),u.cores.geometry.dispose(),u.cores.dispose(),u.cores.material.dispose(),Object.values(u.geometry).forEach(M=>M.dispose()),Object.values(u.material).forEach(M=>M.dispose())},[u]),P.useEffect(()=>{x.setClearColor(ae.skyHorizon)},[x]),P.useEffect(()=>{if(!f)return;const{wind:M}=u;return f.current={gust:()=>M.trigger(),glitch:()=>Fa(u.uniforms,u.uniforms.uTime.value),shootingStar:()=>u.stars.launch(m().camera),nextGust:()=>M.blowing?0:Math.max(0,M.nextAt-M.time),view:()=>{const{camera:z,controls:O}=m(),H=(O==null?void 0:O.target)??null;return{position:z.position,target:H,fov:z.fov}},frames:()=>u.drawn.frames,sky:(z,O)=>{const{camera:H,gl:U}=m(),Z=U.domElement.getBoundingClientRect();return Le.copy(fo(z,O)).project(H),{x:Z.left+(Le.x+1)/2*Z.width,y:Z.top+(1-Le.y)/2*Z.height}},clouds:(z=M.time)=>{const{camera:O,gl:H}=m(),U=H.domElement.getBoundingClientRect(),Z=new y().setFromMatrixColumn(O.matrixWorld,0).setY(0).normalize(),I=T=>(Le.copy(T).project(O),{x:U.left+(Le.x+1)/2*U.width,y:U.top+(1-Le.y)/2*U.height});return mo.map(T=>{const C=rs(T.centre,z),_=I(C.clone().addScaledVector(Z,T.left).setY(C.y+T.top)),j=I(C.clone().addScaledVector(Z,T.right).setY(C.y+T.bottom));return{left:Math.min(_.x,j.x),top:Math.min(_.y,j.y),right:Math.max(_.x,j.x),bottom:Math.max(_.y,j.y)}})},treeAt:(z,O)=>{const{camera:H,gl:U}=m(),Z=U.domElement.getBoundingClientRect(),I=(C,_)=>(Le.copy(C).project(H),_.set(Z.left+(Le.x+1)/2*Z.width,Z.top+(1-Le.y)/2*Z.height),Le.z<1);ao.set(z,O),pa.setFromMatrixColumn(H.matrixWorld,0);for(let C=0;C<u.model.lobes.length;C++){const _=u.uniforms.uLobes.value[C];if(oo.set(_.x,_.y,_.z),!!I(oo,Ke)&&(Pt.copy(oo).addScaledVector(pa,_.w*qs),I(Pt,Ze),ao.distanceTo(Ke)<=Ke.distanceTo(Ze)))return!0}Pt.set(ce.trunkRadius*Vs,0,0).add(vo),I(vo,Ke),I(Pt,Ze);const T=Math.max(Ys,Ke.distanceTo(Ze));return I(Be,Ze),ti(ao,Ke,Ze)<=T}},()=>{f.current=null}},[f,u,m]),ii(u.wind,u.model,u.uniforms),ri(u.uniforms,t,u.settling),li(u.uniforms,o,u.settling),ci(u.uniforms,i,u.settling),P.useEffect(()=>{u.wind.held=r},[u,r]);const b=P.useRef(r);b.current=r,fe((M,z)=>{const O=u.material.daisies.uniforms.uSwayShare,H=b.current?oi:1;if(O.value===H)return;const U=Math.min(z,1/20)*(H<O.value?ni:si);O.value=H<O.value?Math.max(H,O.value-U):Math.min(H,O.value+U)});const A=P.useRef(d);A.current=d;const L=P.useRef(!1);fe(()=>{var M;L.current||u.drawn.frames<2||(L.current=!0,(M=A.current)==null||M.call(A))},2);const k=P.useRef(null);fe(()=>{var M;(M=k.current)==null||M.position.copy(p.position),u.drawn.frames++}),P.useLayoutEffect(()=>{u.settling.clouds=u.material.clouds.uniforms.uThin.value!==(r?1:0)},[u,r]),fe((M,z)=>{const O=u.material.clouds.uniforms.uThin,H=b.current?1:0;if(O.value===H)return void(u.settling.clouds=!1);if(mt())O.value=H;else{const U=Math.min(z,.05)/ai;O.value=H>O.value?Math.min(H,O.value+U):Math.max(H,O.value-U)}u.settling.clouds=O.value!==H});const G=P.useRef(null);fe((M,z)=>{const O=u.uniforms.uDusk.value;G.current&&(G.current.visible=O<1&&u.material.clouds.uniforms.uThin.value<1),u.stars.update(Math.min(z,1/10),p,O===1,!b.current&&!u.motion.moving&&!mt())}),fe(()=>{u.uniforms.uGlitchOn.value=!b.current&&!mt()?1:0});const R=P.useRef(null);return fe(()=>{R.current&&(R.current.visible=u.uniforms.uCalm.value<1)}),Y.jsxs(Y.Fragment,{children:[Y.jsx(ei,{wind:u.wind,stars:u.stars,motion:u.motion,settling:u.settling,drawn:u.drawn,paused:l,wake:`${t}:${o}:${i}:${r}`}),Y.jsx(Js,{free:a,fov:e,clear:n,place:s,motion:u.motion}),Y.jsx("mesh",{ref:k,geometry:u.geometry.sky,material:u.material.sky,renderOrder:1,frustumCulled:!1}),Y.jsx("mesh",{ref:G,geometry:u.geometry.clouds,material:u.material.clouds}),Y.jsx("mesh",{geometry:u.geometry.farRidge,material:u.material.farRidge}),Y.jsx("mesh",{geometry:u.geometry.nearRidge,material:u.material.nearRidge}),Y.jsx("mesh",{geometry:u.geometry.ground,material:u.material.ground}),Y.jsx("mesh",{geometry:u.geometry.grove,material:u.material.grove}),Y.jsx("mesh",{geometry:u.geometry.tufts,material:u.material.tufts}),Y.jsx("mesh",{geometry:u.geometry.daisies,material:u.material.daisies}),Y.jsx("mesh",{geometry:u.model.wood,material:u.material.wood}),Y.jsx("primitive",{object:u.cores}),Y.jsx("mesh",{geometry:u.model.leaves,material:u.material.leaves}),Y.jsx("group",{ref:R,children:Y.jsx(Hs,{model:u.model,wind:u.wind,uniforms:u.uniforms,atlas:u.atlas})}),Y.jsx($s,{})]})},pi=t=>Y.jsx(gn,{flat:!0,frameloop:"never",dpr:[1,1.5],gl:{antialias:!1,depth:!1,stencil:!1,powerPreference:"default"},style:{position:"absolute",inset:0},children:Y.jsx(ui,{...t})});export{pi as default};
