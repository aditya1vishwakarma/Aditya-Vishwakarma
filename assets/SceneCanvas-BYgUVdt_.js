import{r as D,S as J,T as re,M as Rt,W as Ie,P as ua,C as Na,a as ja,E as ce,b as le,F as me,j as $,B as Lt,I as We,c as Po}from"./index-B171VAYG.js";import{V as y,S as Ro,Q as Je,O as Et,a as B,P as kt,M as Be,T as He,R as Ga,b as Ua,u as H,c as pe,d as R,B as ht,e as Ye,F as be,I as dt,f as ne,g as mt,C as uo,N as ho,L as It,h as Wa,i as Ba,j as Ct,D as Ha,k as Va,U as $a,l as Ya,m as ve,n as qa,o as Ge,p as ha,Z as da,q as ma,r as fa,s as pa,t as Xa,v as Za,w as Ka,W as Jt,x as va,y as mo,z as Qa,A as Ja,E as en,G as tn,H as on,J as an,K as Co,X as nn}from"./react-three-fiber.esm-D2zQea9W.js";function eo(){return eo=Object.assign?Object.assign.bind():function(t){for(var o=1;o<arguments.length;o++){var a=arguments[o];for(var e in a)({}).hasOwnProperty.call(a,e)&&(t[e]=a[e])}return t},eo.apply(null,arguments)}var sn=Object.defineProperty,rn=(t,o,a)=>o in t?sn(t,o,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[o]=a,ln=(t,o,a)=>(rn(t,o+"",a),a);class cn{constructor(){ln(this,"_listeners")}addEventListener(o,a){this._listeners===void 0&&(this._listeners={});const e=this._listeners;e[o]===void 0&&(e[o]=[]),e[o].indexOf(a)===-1&&e[o].push(a)}hasEventListener(o,a){if(this._listeners===void 0)return!1;const e=this._listeners;return e[o]!==void 0&&e[o].indexOf(a)!==-1}removeEventListener(o,a){if(this._listeners===void 0)return;const n=this._listeners[o];if(n!==void 0){const i=n.indexOf(a);i!==-1&&n.splice(i,1)}}dispatchEvent(o){if(this._listeners===void 0)return;const e=this._listeners[o.type];if(e!==void 0){o.target=this;const n=e.slice(0);for(let i=0,r=n.length;i<r;i++)n[i].call(this,o);o.target=null}}}var un=Object.defineProperty,hn=(t,o,a)=>o in t?un(t,o,{enumerable:!0,configurable:!0,writable:!0,value:a}):t[o]=a,k=(t,o,a)=>(hn(t,typeof o!="symbol"?o+"":o,a),a);const xt=new Ga,Fo=new Ua,dn=Math.cos(70*(Math.PI/180)),_o=(t,o)=>(t%o+o)%o;let mn=class extends cn{constructor(o,a){super(),k(this,"object"),k(this,"domElement"),k(this,"enabled",!0),k(this,"target",new y),k(this,"minDistance",0),k(this,"maxDistance",1/0),k(this,"minZoom",0),k(this,"maxZoom",1/0),k(this,"minPolarAngle",0),k(this,"maxPolarAngle",Math.PI),k(this,"minAzimuthAngle",-1/0),k(this,"maxAzimuthAngle",1/0),k(this,"enableDamping",!1),k(this,"dampingFactor",.05),k(this,"enableZoom",!0),k(this,"zoomSpeed",1),k(this,"enableRotate",!0),k(this,"rotateSpeed",1),k(this,"enablePan",!0),k(this,"panSpeed",1),k(this,"screenSpacePanning",!0),k(this,"keyPanSpeed",7),k(this,"zoomToCursor",!1),k(this,"autoRotate",!1),k(this,"autoRotateSpeed",2),k(this,"reverseOrbit",!1),k(this,"reverseHorizontalOrbit",!1),k(this,"reverseVerticalOrbit",!1),k(this,"keys",{LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"}),k(this,"mouseButtons",{LEFT:Be.ROTATE,MIDDLE:Be.DOLLY,RIGHT:Be.PAN}),k(this,"touches",{ONE:He.ROTATE,TWO:He.DOLLY_PAN}),k(this,"target0"),k(this,"position0"),k(this,"zoom0"),k(this,"_domElementKeyEvents",null),k(this,"getPolarAngle"),k(this,"getAzimuthalAngle"),k(this,"setPolarAngle"),k(this,"setAzimuthalAngle"),k(this,"getDistance"),k(this,"getZoomScale"),k(this,"listenToKeyEvents"),k(this,"stopListenToKeyEvents"),k(this,"saveState"),k(this,"reset"),k(this,"update"),k(this,"connect"),k(this,"dispose"),k(this,"dollyIn"),k(this,"dollyOut"),k(this,"getScale"),k(this,"setScale"),this.object=o,this.domElement=a,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>m.phi,this.getAzimuthalAngle=()=>m.theta,this.setPolarAngle=c=>{let b=_o(c,2*Math.PI),P=m.phi;P<0&&(P+=2*Math.PI),b<0&&(b+=2*Math.PI);let j=Math.abs(b-P);2*Math.PI-j<j&&(b<P?b+=2*Math.PI:P+=2*Math.PI),v.phi=b-P,e.update()},this.setAzimuthalAngle=c=>{let b=_o(c,2*Math.PI),P=m.theta;P<0&&(P+=2*Math.PI),b<0&&(b+=2*Math.PI);let j=Math.abs(b-P);2*Math.PI-j<j&&(b<P?b+=2*Math.PI:P+=2*Math.PI),v.theta=b-P,e.update()},this.getDistance=()=>e.object.position.distanceTo(e.target),this.listenToKeyEvents=c=>{c.addEventListener("keydown",jt),this._domElementKeyEvents=c},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener("keydown",jt),this._domElementKeyEvents=null},this.saveState=()=>{e.target0.copy(e.target),e.position0.copy(e.object.position),e.zoom0=e.object.zoom},this.reset=()=>{e.target.copy(e.target0),e.object.position.copy(e.position0),e.object.zoom=e.zoom0,e.object.updateProjectionMatrix(),e.dispatchEvent(n),e.update(),l=s.NONE},this.update=(()=>{const c=new y,b=new y(0,1,0),P=new Je().setFromUnitVectors(o.up,b),j=P.clone().invert(),ae=new y,Le=new Je,Ce=2*Math.PI;return function(){const Do=e.object.position;P.setFromUnitVectors(o.up,b),j.copy(P).invert(),c.copy(Do).sub(e.target),c.applyQuaternion(P),m.setFromVector3(c),e.autoRotate&&l===s.NONE&&K(U()),e.enableDamping?(m.theta+=v.theta*e.dampingFactor,m.phi+=v.phi*e.dampingFactor):(m.theta+=v.theta,m.phi+=v.phi);let Ee=e.minAzimuthAngle,ke=e.maxAzimuthAngle;isFinite(Ee)&&isFinite(ke)&&(Ee<-Math.PI?Ee+=Ce:Ee>Math.PI&&(Ee-=Ce),ke<-Math.PI?ke+=Ce:ke>Math.PI&&(ke-=Ce),Ee<=ke?m.theta=Math.max(Ee,Math.min(ke,m.theta)):m.theta=m.theta>(Ee+ke)/2?Math.max(Ee,m.theta):Math.min(ke,m.theta)),m.phi=Math.max(e.minPolarAngle,Math.min(e.maxPolarAngle,m.phi)),m.makeSafe(),e.enableDamping===!0?e.target.addScaledVector(f,e.dampingFactor):e.target.add(f),e.zoomToCursor&&M||e.object.isOrthographicCamera?m.radius=se(m.radius):m.radius=se(m.radius*p),c.setFromSpherical(m),c.applyQuaternion(j),Do.copy(e.target).add(c),e.object.matrixAutoUpdate||e.object.updateMatrix(),e.object.lookAt(e.target),e.enableDamping===!0?(v.theta*=1-e.dampingFactor,v.phi*=1-e.dampingFactor,f.multiplyScalar(1-e.dampingFactor)):(v.set(0,0,0),f.set(0,0,0));let at=!1;if(e.zoomToCursor&&M){let nt=null;if(e.object instanceof kt&&e.object.isPerspectiveCamera){const st=c.length();nt=se(st*p);const gt=st-nt;e.object.position.addScaledVector(G,gt),e.object.updateMatrixWorld()}else if(e.object.isOrthographicCamera){const st=new y(I.x,I.y,0);st.unproject(e.object),e.object.zoom=Math.max(e.minZoom,Math.min(e.maxZoom,e.object.zoom/p)),e.object.updateProjectionMatrix(),at=!0;const gt=new y(I.x,I.y,0);gt.unproject(e.object),e.object.position.sub(gt).add(st),e.object.updateMatrixWorld(),nt=c.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),e.zoomToCursor=!1;nt!==null&&(e.screenSpacePanning?e.target.set(0,0,-1).transformDirection(e.object.matrix).multiplyScalar(nt).add(e.object.position):(xt.origin.copy(e.object.position),xt.direction.set(0,0,-1).transformDirection(e.object.matrix),Math.abs(e.object.up.dot(xt.direction))<dn?o.lookAt(e.target):(Fo.setFromNormalAndCoplanarPoint(e.object.up,e.target),xt.intersectPlane(Fo,e.target))))}else e.object instanceof Et&&e.object.isOrthographicCamera&&(at=p!==1,at&&(e.object.zoom=Math.max(e.minZoom,Math.min(e.maxZoom,e.object.zoom/p)),e.object.updateProjectionMatrix()));return p=1,M=!1,at||ae.distanceToSquared(e.object.position)>u||8*(1-Le.dot(e.object.quaternion))>u?(e.dispatchEvent(n),ae.copy(e.object.position),Le.copy(e.object.quaternion),at=!1,!0):!1}})(),this.connect=c=>{e.domElement=c,e.domElement.style.touchAction="none",e.domElement.addEventListener("contextmenu",Eo),e.domElement.addEventListener("pointerdown",zo),e.domElement.addEventListener("pointercancel",ot),e.domElement.addEventListener("wheel",Lo)},this.dispose=()=>{var c,b,P,j,ae,Le;e.domElement&&(e.domElement.style.touchAction="auto"),(c=e.domElement)==null||c.removeEventListener("contextmenu",Eo),(b=e.domElement)==null||b.removeEventListener("pointerdown",zo),(P=e.domElement)==null||P.removeEventListener("pointercancel",ot),(j=e.domElement)==null||j.removeEventListener("wheel",Lo),(ae=e.domElement)==null||ae.ownerDocument.removeEventListener("pointermove",Nt),(Le=e.domElement)==null||Le.ownerDocument.removeEventListener("pointerup",ot),e._domElementKeyEvents!==null&&e._domElementKeyEvents.removeEventListener("keydown",jt)};const e=this,n={type:"change"},i={type:"start"},r={type:"end"},s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let l=s.NONE;const u=1e-6,m=new Ro,v=new Ro;let p=1;const f=new y,h=new B,x=new B,g=new B,w=new B,d=new B,S=new B,E=new B,L=new B,T=new B,G=new y,I=new B;let M=!1;const z=[],_={};function U(){return 2*Math.PI/60/60*e.autoRotateSpeed}function W(){return Math.pow(.95,e.zoomSpeed)}function K(c){e.reverseOrbit||e.reverseHorizontalOrbit?v.theta+=c:v.theta-=c}function O(c){e.reverseOrbit||e.reverseVerticalOrbit?v.phi+=c:v.phi-=c}const A=(()=>{const c=new y;return function(P,j){c.setFromMatrixColumn(j,0),c.multiplyScalar(-P),f.add(c)}})(),C=(()=>{const c=new y;return function(P,j){e.screenSpacePanning===!0?c.setFromMatrixColumn(j,1):(c.setFromMatrixColumn(j,0),c.crossVectors(e.object.up,c)),c.multiplyScalar(P),f.add(c)}})(),F=(()=>{const c=new y;return function(P,j){const ae=e.domElement;if(ae&&e.object instanceof kt&&e.object.isPerspectiveCamera){const Le=e.object.position;c.copy(Le).sub(e.target);let Ce=c.length();Ce*=Math.tan(e.object.fov/2*Math.PI/180),A(2*P*Ce/ae.clientHeight,e.object.matrix),C(2*j*Ce/ae.clientHeight,e.object.matrix)}else ae&&e.object instanceof Et&&e.object.isOrthographicCamera?(A(P*(e.object.right-e.object.left)/e.object.zoom/ae.clientWidth,e.object.matrix),C(j*(e.object.top-e.object.bottom)/e.object.zoom/ae.clientHeight,e.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),e.enablePan=!1)}})();function N(c){e.object instanceof kt&&e.object.isPerspectiveCamera||e.object instanceof Et&&e.object.isOrthographicCamera?p=c:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),e.enableZoom=!1)}function V(c){N(p/c)}function Y(c){N(p*c)}function de(c){if(!e.zoomToCursor||!e.domElement)return;M=!0;const b=e.domElement.getBoundingClientRect(),P=c.clientX-b.left,j=c.clientY-b.top,ae=b.width,Le=b.height;I.x=P/ae*2-1,I.y=-(j/Le)*2+1,G.set(I.x,I.y,1).unproject(e.object).sub(e.object.position).normalize()}function se(c){return Math.max(e.minDistance,Math.min(e.maxDistance,c))}function ie(c){h.set(c.clientX,c.clientY)}function oe(c){de(c),E.set(c.clientX,c.clientY)}function Q(c){w.set(c.clientX,c.clientY)}function xe(c){x.set(c.clientX,c.clientY),g.subVectors(x,h).multiplyScalar(e.rotateSpeed);const b=e.domElement;b&&(K(2*Math.PI*g.x/b.clientHeight),O(2*Math.PI*g.y/b.clientHeight)),h.copy(x),e.update()}function ee(c){L.set(c.clientX,c.clientY),T.subVectors(L,E),T.y>0?V(W()):T.y<0&&Y(W()),E.copy(L),e.update()}function ge(c){d.set(c.clientX,c.clientY),S.subVectors(d,w).multiplyScalar(e.panSpeed),F(S.x,S.y),w.copy(d),e.update()}function Se(c){de(c),c.deltaY<0?Y(W()):c.deltaY>0&&V(W()),e.update()}function tt(c){let b=!1;switch(c.code){case e.keys.UP:F(0,e.keyPanSpeed),b=!0;break;case e.keys.BOTTOM:F(0,-e.keyPanSpeed),b=!0;break;case e.keys.LEFT:F(e.keyPanSpeed,0),b=!0;break;case e.keys.RIGHT:F(-e.keyPanSpeed,0),b=!0;break}b&&(c.preventDefault(),e.update())}function pt(){if(z.length==1)h.set(z[0].pageX,z[0].pageY);else{const c=.5*(z[0].pageX+z[1].pageX),b=.5*(z[0].pageY+z[1].pageY);h.set(c,b)}}function ye(){if(z.length==1)w.set(z[0].pageX,z[0].pageY);else{const c=.5*(z[0].pageX+z[1].pageX),b=.5*(z[0].pageY+z[1].pageY);w.set(c,b)}}function Oe(){const c=z[0].pageX-z[1].pageX,b=z[0].pageY-z[1].pageY,P=Math.sqrt(c*c+b*b);E.set(0,P)}function vt(){e.enableZoom&&Oe(),e.enablePan&&ye()}function ka(){e.enableZoom&&Oe(),e.enableRotate&&pt()}function Mo(c){if(z.length==1)x.set(c.pageX,c.pageY);else{const P=Gt(c),j=.5*(c.pageX+P.x),ae=.5*(c.pageY+P.y);x.set(j,ae)}g.subVectors(x,h).multiplyScalar(e.rotateSpeed);const b=e.domElement;b&&(K(2*Math.PI*g.x/b.clientHeight),O(2*Math.PI*g.y/b.clientHeight)),h.copy(x)}function Ao(c){if(z.length==1)d.set(c.pageX,c.pageY);else{const b=Gt(c),P=.5*(c.pageX+b.x),j=.5*(c.pageY+b.y);d.set(P,j)}S.subVectors(d,w).multiplyScalar(e.panSpeed),F(S.x,S.y),w.copy(d)}function To(c){const b=Gt(c),P=c.pageX-b.x,j=c.pageY-b.y,ae=Math.sqrt(P*P+j*j);L.set(0,ae),T.set(0,Math.pow(L.y/E.y,e.zoomSpeed)),V(T.y),E.copy(L)}function Da(c){e.enableZoom&&To(c),e.enablePan&&Ao(c)}function Pa(c){e.enableZoom&&To(c),e.enableRotate&&Mo(c)}function zo(c){var b,P;e.enabled!==!1&&(z.length===0&&((b=e.domElement)==null||b.ownerDocument.addEventListener("pointermove",Nt),(P=e.domElement)==null||P.ownerDocument.addEventListener("pointerup",ot)),Oa(c),c.pointerType==="touch"?Fa(c):Ra(c))}function Nt(c){e.enabled!==!1&&(c.pointerType==="touch"?_a(c):Ca(c))}function ot(c){var b,P,j;Ia(c),z.length===0&&((b=e.domElement)==null||b.releasePointerCapture(c.pointerId),(P=e.domElement)==null||P.ownerDocument.removeEventListener("pointermove",Nt),(j=e.domElement)==null||j.ownerDocument.removeEventListener("pointerup",ot)),e.dispatchEvent(r),l=s.NONE}function Ra(c){let b;switch(c.button){case 0:b=e.mouseButtons.LEFT;break;case 1:b=e.mouseButtons.MIDDLE;break;case 2:b=e.mouseButtons.RIGHT;break;default:b=-1}switch(b){case Be.DOLLY:if(e.enableZoom===!1)return;oe(c),l=s.DOLLY;break;case Be.ROTATE:if(c.ctrlKey||c.metaKey||c.shiftKey){if(e.enablePan===!1)return;Q(c),l=s.PAN}else{if(e.enableRotate===!1)return;ie(c),l=s.ROTATE}break;case Be.PAN:if(c.ctrlKey||c.metaKey||c.shiftKey){if(e.enableRotate===!1)return;ie(c),l=s.ROTATE}else{if(e.enablePan===!1)return;Q(c),l=s.PAN}break;default:l=s.NONE}l!==s.NONE&&e.dispatchEvent(i)}function Ca(c){if(e.enabled!==!1)switch(l){case s.ROTATE:if(e.enableRotate===!1)return;xe(c);break;case s.DOLLY:if(e.enableZoom===!1)return;ee(c);break;case s.PAN:if(e.enablePan===!1)return;ge(c);break}}function Lo(c){e.enabled===!1||e.enableZoom===!1||l!==s.NONE&&l!==s.ROTATE||(c.preventDefault(),e.dispatchEvent(i),Se(c),e.dispatchEvent(r))}function jt(c){e.enabled===!1||e.enablePan===!1||tt(c)}function Fa(c){switch(ko(c),z.length){case 1:switch(e.touches.ONE){case He.ROTATE:if(e.enableRotate===!1)return;pt(),l=s.TOUCH_ROTATE;break;case He.PAN:if(e.enablePan===!1)return;ye(),l=s.TOUCH_PAN;break;default:l=s.NONE}break;case 2:switch(e.touches.TWO){case He.DOLLY_PAN:if(e.enableZoom===!1&&e.enablePan===!1)return;vt(),l=s.TOUCH_DOLLY_PAN;break;case He.DOLLY_ROTATE:if(e.enableZoom===!1&&e.enableRotate===!1)return;ka(),l=s.TOUCH_DOLLY_ROTATE;break;default:l=s.NONE}break;default:l=s.NONE}l!==s.NONE&&e.dispatchEvent(i)}function _a(c){switch(ko(c),l){case s.TOUCH_ROTATE:if(e.enableRotate===!1)return;Mo(c),e.update();break;case s.TOUCH_PAN:if(e.enablePan===!1)return;Ao(c),e.update();break;case s.TOUCH_DOLLY_PAN:if(e.enableZoom===!1&&e.enablePan===!1)return;Da(c),e.update();break;case s.TOUCH_DOLLY_ROTATE:if(e.enableZoom===!1&&e.enableRotate===!1)return;Pa(c),e.update();break;default:l=s.NONE}}function Eo(c){e.enabled!==!1&&c.preventDefault()}function Oa(c){z.push(c)}function Ia(c){delete _[c.pointerId];for(let b=0;b<z.length;b++)if(z[b].pointerId==c.pointerId){z.splice(b,1);return}}function ko(c){let b=_[c.pointerId];b===void 0&&(b=new B,_[c.pointerId]=b),b.set(c.pageX,c.pageY)}function Gt(c){const b=c.pointerId===z[0].pointerId?z[1]:z[0];return _[b.pointerId]}this.dollyIn=(c=W())=>{Y(c),e.update()},this.dollyOut=(c=W())=>{V(c),e.update()},this.getScale=()=>p,this.setScale=c=>{N(c),e.update()},this.getZoomScale=()=>W(),a!==void 0&&this.connect(a),this.update()}};const fn=D.forwardRef(({makeDefault:t,camera:o,regress:a,domElement:e,enableDamping:n=!0,keyEvents:i=!1,onChange:r,onStart:s,onEnd:l,...u},m)=>{const v=H(T=>T.invalidate),p=H(T=>T.camera),f=H(T=>T.gl),h=H(T=>T.events),x=H(T=>T.setEvents),g=H(T=>T.set),w=H(T=>T.get),d=H(T=>T.performance),S=o||p,E=e||h.connected||f.domElement,L=D.useMemo(()=>new mn(S),[S]);return pe(()=>{L.enabled&&L.update()},-1),D.useEffect(()=>(i&&L.connect(i===!0?E:i),L.connect(E),()=>void L.dispose()),[i,E,a,L,v]),D.useEffect(()=>{const T=M=>{v(),a&&d.regress(),r&&r(M)},G=M=>{s&&s(M)},I=M=>{l&&l(M)};return L.addEventListener("change",T),L.addEventListener("start",G),L.addEventListener("end",I),()=>{L.removeEventListener("start",G),L.removeEventListener("end",I),L.removeEventListener("change",T)}},[r,s,l,L,v,x]),D.useEffect(()=>{if(t){const T=w().controls;return g({controls:L}),()=>g({controls:T})}},[t,L]),D.createElement("primitive",eo({ref:m,object:L,enableDamping:n},u))}),pn={uniforms:{resolution:{value:new B(1/1024,1/512)}},fragmentShader:`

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

		}`},Z=new y(...J.position),fo=new y(...J.target),q=new y().subVectors(fo,Z).setY(0).normalize(),po=R.radToDeg(Math.atan2(q.x,-q.z)),Pe={apex:Z.clone().addScaledVector(q,-16),spread:72,reach:340},Ft=(t,o,a=0)=>{const e=t-Pe.apex.x,n=o-Pe.apex.z,i=e*q.x+n*q.z,r=Math.abs(e*q.z-n*q.x);return i>0&&Math.atan2(r,i)<R.degToRad(Pe.spread+a)},Ut=(t,o,a,e)=>{const n=(t/a)**2+(o/e)**2;return n>=1?0:(1-n)*(1-n)},ga=(t,o)=>3.3*Ut(t-2.5,o+.5,17,13)+7.5*Ut(t-22,o+52,28,20)+13*Ut(t-72,o+62,42,32)+.25*Math.sin(t*.11+1.3)*Math.sin(o*.09+.4),vn=ga(0,0),ue=(t,o)=>ga(t,o)-vn,ut=(t,o,a=new y)=>{const n=ue(t+.05,o)-ue(t-.05,o),i=ue(t,o+.05)-ue(t,o-.05);return a.set(-n,2*.05,-i).normalize()};function gn(){const e=Math.atan2(q.x,q.z),n=R.degToRad(Pe.spread),i=new Float32Array(14647*3),r=new Float32Array(i.length),s=new y;let l=0;for(let p=0;p<=150;p++){const f=4*Math.pow(Pe.reach/4,p/150);for(let h=0;h<=96;h++){const x=e+(h/96*2-1)*n,g=Pe.apex.x+Math.sin(x)*f,w=Pe.apex.z+Math.cos(x)*f;i[l]=g,i[l+1]=ue(g,w),i[l+2]=w,ut(g,w,s),r[l]=s.x,r[l+1]=s.y,r[l+2]=s.z,l+=3}}const u=(()=>{const p=h=>new y(i[h*3],0,i[h*3+2]),f=p(0);return new y().crossVectors(p(97).sub(f),p(1).sub(f)).y>0})(),m=[];for(let p=0;p<150;p++)for(let f=0;f<96;f++){const h=p*97+f,x=h+96+1;u?m.push(h,x,h+1,h+1,x,x+1):m.push(h,h+1,x,h+1,x+1,x)}const v=new ht;return v.setAttribute("position",new Ye(i,3)),v.setAttribute("normal",new Ye(r,3)),v.setIndex(m),v.computeBoundingSphere(),v}const Oo={x:8,z:0},xa=240,xn=420;function Io(t,o){const e=R.degToRad(po),n=R.degToRad(110),i=[];for(let l=0;l<=240;l++){const u=e+(l/240*2-1)*n,m=Oo.x+t*Math.sin(u),v=Oo.z-t*Math.cos(u);i.push(m,-40,v,m,o(u),v)}const r=[];for(let l=0;l<240;l++){const u=l*2;r.push(u,u+2,u+1,u+1,u+2,u+3)}const s=new ht;return s.setAttribute("position",new be(i,3)),s.setIndex(r),s.computeBoundingSphere(),s}const yn=t=>{const o=t*xa,a=-.8+2.1*Math.sin(t*3+1.1)+1.3*Math.sin(t*8+2.3),e=Math.max(0,Math.sin(o*.9)*Math.sin(o*.37+1))*1.2+Math.abs(Math.sin(o*2.3))*.45;return a+e*(.5+.5*Math.sin(t*12))},wn=t=>6.2+3.7*Math.sin(t*3+.4)+2.5*Math.sin(t*8+2),Me=t=>()=>{t=t+1831565813|0;let o=Math.imul(t^t>>>15,1|t);return o=o+Math.imul(o^o>>>7,61|o)^o,((o^o>>>14)>>>0)/4294967296},bn=126,to=new y(0,1,0),ct=Math.PI*2,Ne=new y,No=(t,o,a)=>{const e=1-o;return a.set(0,0,0).addScaledVector(t.a,e*e).addScaledVector(t.c,2*e*o).addScaledVector(t.b,o*o)},jo=(t,o,a)=>a.subVectors(t.c,t.a).multiplyScalar(2*(1-o)).addScaledVector(Ne.subVectors(t.b,t.c),2*o).normalize(),it=(t,o,a)=>t.clone().lerp(o,.5).addScaledVector(to,t.distanceTo(o)*a),Sn=(t,o)=>{const a=1-R.smoothstep(o,-.3,.95),e=Math.pow(.5+.5*Math.cos(5*t+.7),3);return 1+a*a*(.35+.8*e)};class Mn{constructor(){this.positions=[],this.normals=[],this.bark=[],this.girth=[],this.index=[]}add(o){const a=this.positions.length/3,e=new y,n=new y,i=new y,r=new y,s=new y,l=new y;jo(o,0,i),r.set(0,1,0),Math.abs(i.y)>.9&&r.set(1,0,0),No(o,0,n);let u=0;for(let v=0;v<=o.rings;v++){const p=o.flare?Math.pow(v/o.rings,1.35):v/o.rings;No(o,p,e),jo(o,p,i),u+=e.distanceTo(n),n.copy(e),r.addScaledVector(i,-r.dot(i)).normalize(),s.crossVectors(i,r);const f=R.lerp(o.r0,o.r1,Math.pow(p,.85));for(let h=0;h<=o.sides;h++){const x=h/o.sides*ct;l.copy(r).multiplyScalar(Math.cos(x)).addScaledVector(s,Math.sin(x));const g=f*(o.flare?Sn(x,e.y):1);this.positions.push(e.x+l.x*g,e.y+l.y*g,e.z+l.z*g),this.normals.push(l.x,l.y,l.z),o.girth?this.girth.push(l.x*g,l.y*g,l.z*g):this.girth.push(0,0,0),this.bark.push(u,h/o.sides)}}const m=o.sides+1;for(let v=0;v<o.rings;v++)for(let p=0;p<o.sides;p++){const f=a+v*m+p,h=f+m;this.index.push(f,f+1,h,f+1,h+1,h)}}build(){const o=new ht;return o.setAttribute("position",new be(this.positions,3)),o.setAttribute("normal",new be(this.normals,3)),o.setAttribute("aBark",new be(this.bark,2)),o.setAttribute("aGirth",new be(this.girth,3)),o.setIndex(this.index),o.computeBoundingSphere(),o}}function An(t=re.seed){const o=Me(t),a=(A,C)=>A+(C-A)*o(),e=new y(...re.crownCentre),n=new y(...re.crownRadii),i=[],r=(A,C,F,N)=>{const V=Math.sqrt(1-A*A),Y=new y(Math.cos(C)*V*n.x,A*n.y,Math.sin(C)*V*n.z).multiplyScalar(F).add(e);Y.x+=a(-.3,.3),Y.y+=a(-.25,.25),Y.z+=a(-.3,.3),i.push({centre:Y,radius:a(...re.lobeRadius)*N})};r(1,0,.66,.98);for(let A=0;A<5;A++)r(.55,A/5*ct+a(-.25,.25),.75,.97);for(let A=0;A<6;A++)r(-.02,(A+.5)/6*ct+a(-.2,.2),.88,1.04);for(let A=0;A<4;A++)r(-.58,(A+.25)/4*ct+a(-.25,.25),.74,.94);if(i.length>Rt)throw new Error(`maple: ${i.length} lobes, shaders hold ${Rt}`);const s=[];i.forEach((A,C)=>{const F=new y().subVectors(A.centre,e).normalize(),N=Math.max(3,Math.round(re.clumpsPerLobe*(A.radius/1.9)**2));for(let V=0;V<N;V++){const Y=1-2*(V+.5)/N,de=Math.sqrt(1-Y*Y),se=V*2.39996+C*1.3+a(-.3,.3),ie=new y(Math.cos(se)*de,Y,Math.sin(se)*de);if(ie.dot(F)<-.35)continue;const oe=A.centre.clone().addScaledVector(ie.multiply(Ne.set(1,.82,1)),A.radius*a(.55,.7));i.some((Q,xe)=>xe!==C&&oe.distanceTo(Q.centre)<Q.radius*.7)||s.length<bn&&s.push({centre:oe,radius:A.radius*re.clumpRadius*a(.85,1.15)})}});const l=new Mn,u=new y(-.1,re.forkY,.05),m=re.trunkRadius*.72;l.add({a:new y(0,-.6,0),c:new y(.14,1.2,-.04),b:u.clone().add(new y(-.03,.35,0)),r0:re.trunkRadius,r1:m*.82,rings:24,sides:14,flare:!0,girth:!0});const v=u.clone().add(new y(0,-.3,0)),p=(A,C,F)=>{for(let N=0;N<F;N++){const V=new y(a(-1,1),a(-.4,1),a(-1,1)).normalize().add(Ne.subVectors(C.centre,u).setY(0).normalize().multiplyScalar(.6)).normalize(),Y=C.centre.clone().addScaledVector(V,C.radius*a(.6,.85));l.add({a:A,c:it(A,Y,.08),b:Y,r0:.028,r1:.009,rings:5,sides:5})}},f=(A,C,F)=>{const N=F.centre.clone().addScaledVector(Ne.subVectors(F.centre,A).normalize(),F.radius*.1);l.add({a:A,c:it(A,N,.12),b:N,r0:C,r1:.03,rings:8,sides:7}),p(N,F,4)},h=i[0],x=i.slice(1).sort((A,C)=>Math.atan2(A.centre.z-u.z,A.centre.x-u.x)-Math.atan2(C.centre.z-u.z,C.centre.x-u.x)),g=[];let w=0;for(const A of[3,3,3,3,3])g.push(x.slice(w,w+A)),w+=A;const d=g.map(A=>A.reduce((C,F)=>C.add(F.centre),new y).divideScalar(A.length)),S=[[0,1],[2,3],[4]];S.forEach((A,C)=>{const F=C===S.length-1,N=A.reduce((oe,Q)=>oe+g[Q].length,0)+(F?1:0),V=A.reduce((oe,Q)=>oe.add(d[Q]),new y).divideScalar(A.length),Y=u.clone().lerp(V,.22).addScaledVector(to,.75+.25*C),de=m*Math.pow(N/(i.length-1),.4)*1.05,se=de*.8;l.add({a:v,c:it(v,Y,.05),b:Y,r0:de,r1:se,rings:9,sides:11,girth:!0});const ie=Y.clone().addScaledVector(Ne.subVectors(Y,v).normalize(),-.18);A.forEach(oe=>{const Q=g[oe],xe=u.clone().lerp(d[oe],.6).addScaledVector(to,.15),ee=se*Math.pow(Q.length/N,.4),ge=ee*.62;l.add({a:ie,c:it(ie,xe,.06),b:xe,r0:ee,r1:ge,rings:10,sides:9});const Se=ge*.85*Math.pow(1/Q.length,.3);Q.forEach(tt=>f(xe,Se,tt))}),F&&(l.add({a:ie,c:it(ie,h.centre,.04),b:h.centre.clone(),r0:se*.75,r1:.05,rings:12,sides:9}),p(h.centre,h,4))});const E=[],L=[],T=[],G=[],I=[],M=new y,z=new y,_=new y,U=new y,W=e.y-n.y,K=e.y+n.y+.8;i.forEach((A,C)=>{const F=Math.round(re.cardsPerLobe*(A.radius/1.65)**2);for(let N=0;N<F;N++){const V=new y(a(-1,1),a(-1,1),a(-1,1));if(V.lengthSq()>1||V.lengthSq()<1e-4){N--;continue}V.normalize();const Y=A.radius*(.55+.49*Math.pow(o(),.25));M.copy(V).multiplyScalar(Y).multiply(Ne.set(1,.82,1)).add(A.centre);let de=!1,se=1/0;if(i.forEach((ye,Oe)=>{const vt=M.distanceTo(ye.centre);Oe!==C&&vt<ye.radius*.62&&(de=!0),se=Math.min(se,vt-ye.radius)}),de)continue;let ie=0,oe=1/0;for(let ye=0;ye<s.length;ye++){const Oe=M.distanceTo(s[ye].centre)/s[ye].radius;Oe<oe&&(oe=Oe,ie=ye)}z.subVectors(M,A.centre).normalize(),_.subVectors(M,e).divide(Ne.copy(n).multiply(n)).normalize(),U.subVectors(M,s[ie].centre).normalize();const Q=U.multiplyScalar(.5).addScaledVector(z,.3).addScaledVector(_,.2).normalize(),xe=R.smoothstep(se,-.9,.05),ee=R.smoothstep(M.y,W,K),ge=xe*(.62+.38*ee)*(.78+.22*R.smoothstep(oe,.35,1));E.push(M.x,M.y,M.z),L.push(Q.x,Q.y,Q.z);const Se=o()<.45?o()<.5?0:3:o()<.5?1:2,[tt,pt]=Se===0||Se===3?re.cardSize.lone:re.cardSize.spray;T.push(a(tt,pt),o()*ct,o(),Se),G.push(ge,C,ie),z.x>.45&&M.z>-.3&&xe>.8&&M.y>3.4&&M.y<7.2&&I.push(M.clone())}}),I.sort((A,C)=>C.x-A.x),I.length=Math.max(1,Math.ceil(I.length*.3));const O=new dt;return O.setAttribute("position",new be([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),O.setIndex([0,1,2,0,2,3]),O.setAttribute("aCenter",new ne(new Float32Array(E),3)),O.setAttribute("aNormal",new ne(new Float32Array(L),3)),O.setAttribute("aLeaf",new ne(new Float32Array(T),4)),O.setAttribute("aShade",new ne(new Float32Array(G),3)),O.instanceCount=E.length/3,O.boundingSphere=new mt(e.clone(),8),{wood:l.build(),leaves:O,lobes:i,loose:I}}const oo=(t,o)=>{const a=R.degToRad(t),e=new y(-q.z,0,q.x);return new B(Z.x+(q.x*Math.cos(a)+e.x*Math.sin(a))*o,Z.z+(q.z*Math.cos(a)+e.z*Math.sin(a))*o)},ya=t=>{const o=new uo(t);return o.colorSpace=ho,o.minFilter=It,o.anisotropy=4,o.needsUpdate=!0,o},De={width:256,height:64,tiles:4},Tn=40,Go=140,zn=240;function Ln(t,o,a,e,n,i){const r=11+Math.floor(i()*4),s=i()*Math.PI;for(let l=0;l<r;l++){const u=s+l/r*Math.PI*2,m=e*(.88+.24*i());t.save(),t.translate(o,a),t.scale(1,n),t.rotate(u);const v=t.createLinearGradient(0,0,m,0);v.addColorStop(0,`rgb(190, ${Go}, 0)`),v.addColorStop(1,`rgb(255, ${Go}, 0)`),t.fillStyle=v,t.beginPath(),t.ellipse(m*.55,0,m*.5,e*.17,0,0,Math.PI*2),t.fill(),t.restore()}t.fillStyle=`rgb(230, ${zn}, 0)`,t.beginPath(),t.ellipse(o,a,e*.32,e*.32*n,0,0,Math.PI*2),t.fill()}function En(){const t=document.createElement("canvas");t.width=De.width,t.height=De.height;const o=t.getContext("2d"),a=Me(31),e=De.width/De.tiles,n=De.height,i=(s,l,u)=>{o.strokeStyle=`rgb(150, ${Tn}, 0)`,o.lineWidth=2.2,o.lineCap="round",o.beginPath(),o.moveTo(s,n),o.quadraticCurveTo(s+u*.4,(n+l)/2,s+u,l),o.stroke()},r=(s,l,u,m,v,p)=>{const f=s*e+l*e;i(f,u,p),Ln(o,f+p,u,m,v,a)};return r(0,.5,n*.36,e*.3,1,0),r(1,.5,n*.4,e*.28,.55,2),r(2,.32,n*.5,e*.2,.8,-3),r(2,.66,n*.32,e*.25,.9,2),r(3,.25,n*.56,e*.16,.85,-2),r(3,.52,n*.42,e*.18,.7,1),r(3,.78,n*.6,e*.15,.9,2),ya(t)}const kn=.1,Dn=[.4,.3,.3],Pn=[0,.5,.5];function Rn(){const t=Me(37),o=Me(41),a=[],e=[],n=[],i=[],r=[],s=new y,l=new y,u=(v,p,f,h,x,g=!1)=>{const w=Math.max(1,Math.round(f*(g?kn:1)));let d=0;for(let S=0;S<f;S++){const E=t()*Math.PI*2,L=h*Math.sqrt(t()),T=v+Math.cos(E)*L,G=p+Math.sin(E)*L;if(!Ft(T,G)||T*T+G*G<4)continue;ut(T,G,s),a.push(T,ue(T,G)-.02,G),e.push(s.x,s.y,s.z),n.push(x*(.8+.4*t()),Math.floor(t()*De.tiles),t(),.8+.4*t()),i.push(d++<w?1:0);const I=g?Dn:Pn,M=o();r.push(M<I[0]?0:M<I[0]+I[1]?1:2)}};for(let v=0,p=0;v<64&&p<4e3;p++){const f=t()*Math.PI*2,h=Math.sqrt(t())*.88,x=22+Math.cos(f)*h*28,g=-52+Math.sin(f)*h*20;ut(x,g,s),l.set(Z.x-x,0,Z.z-g).normalize(),!(!Ft(x,g)||h>.3&&s.dot(l)<.02)&&(u(x,g,10+Math.floor(t()*14),1.6+t()*2.4,.4,!0),v++)}for(let v=0;v<21;v++){const p=R.degToRad(-60+t()*120);u(Math.sin(p)*(7+t()*7)+3,Math.cos(p)*(6+t()*6),4+Math.floor(t()*8),.8+t(),.3)}const m=new dt;return m.setAttribute("position",new be([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),m.setIndex([0,1,2,0,2,3]),m.setAttribute("aBase",new ne(new Float32Array(a),3)),m.setAttribute("aNormal",new ne(new Float32Array(e),3)),m.setAttribute("aFlower",new ne(new Float32Array(n),4)),m.setAttribute("aSway",new ne(new Float32Array(i),1)),m.setAttribute("aPetal",new ne(new Float32Array(r),1)),m.instanceCount=a.length/3,m.boundingSphere=new mt(new y(16,0,-30),90),m}const ze={width:256,height:128,tiles:4};function Cn(t,o,a,e,n,i,r){const s=Math.round(i*255),l=n===0?[[.5,.52,.44,.34]]:n===1?[[.5,.48,.38,.38]]:n===2?[[.5,.45,.3,.41]]:[[.34,.55,.3,.31],[.65,.48,.32,.35]];t.fillStyle=`rgb(80, ${s}, 0)`;for(const[f,h,,x]of l){const g=(h+x*.3)*e;t.fillRect(o+f*a-a*.05,g,a*.1,e-g)}const u=new Path2D;for(const[f,h,x,g]of l){const w=r()*6;for(let d=0;d<=72;d++){const S=d/72*Math.PI*2,E=1+.07*Math.sin(S*7+w)+.045*Math.sin(S*13+w*2)+.03*Math.sin(S*19+w*3),L=Math.sin(S)>0?.86:1,T=o+(f+Math.cos(S)*x*E)*a,G=(h+Math.sin(S)*g*E*L)*e;d===0?u.moveTo(T,G):u.lineTo(T,G)}u.closePath()}const m=Math.min(...l.map(([,f,,h])=>f-h))*e,v=Math.max(...l.map(([,f,,h])=>f+h))*e,p=t.createLinearGradient(o+a*.25,m,o+a*.75,v);p.addColorStop(0,`rgb(245, ${s}, 0)`),p.addColorStop(.55,`rgb(170, ${s}, 0)`),p.addColorStop(1,`rgb(95, ${s}, 0)`),t.fillStyle=p,t.fill(u),t.save(),t.clip(u);for(let f=0;f<20;f++){const[h,x,g,w]=l[f%l.length],d=r()<.55,S=o+(h+(r()-(d?.7:.35))*g*1.3)*a,E=(x+(r()-(d?.85:.15))*w*1.2)*e;t.fillStyle=d?`rgb(255, ${s}, 0)`:`rgb(80, ${s}, 0)`,t.globalAlpha=d?.5:.4,t.beginPath(),t.arc(S,E,(.05+.05*r())*a,0,Math.PI*2),t.fill()}t.restore()}function Fn(){const t=document.createElement("canvas");t.width=ze.width,t.height=ze.height;const o=t.getContext("2d"),a=Me(41),e=ze.width/ze.tiles;for(let n=0;n<ze.tiles;n++)Cn(o,n*e,e,ze.height,n,a(),a);return ya(t)}function _n(){const t=Me(43),o=[],a=[],e=(s,l,u=!1)=>{if(!Ft(s.x,s.y))return;const m=ue(s.x,s.y);!u&&m>-2.6||wa(s.x,s.y,3)||(o.push(s.x,m-.1,s.y),a.push(l,Math.floor(t()*ze.tiles),t(),.85+.45*t()))};for(let s=-42;s<40;s+=.45+t()*.55){if(s<-8&&t()<.4)continue;const l=186+9*Math.sin(s*.11+.6)+(t()-.5)*12;e(oo(s,l),(s>8?5.5:4.8)+t()*t()*5)}for(let s=0;s<4;s++)e(oo(-31+t()*7,170+t()*10),4.5+t()*2.5);const n=new B(22,-52),i=new B(n.x-Z.x,n.y-Z.z).normalize();for(let s=0;s<13;s++){const l=n.clone().addScaledVector(i,2+t()*9).add(new B(-i.y,i.x).multiplyScalar((t()-.5)*22));e(l,3.6+t()*1.6,!0)}const r=new dt;return r.setAttribute("position",new be([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),r.setIndex([0,1,2,0,2,3]),r.setAttribute("aBase",new ne(new Float32Array(o),3)),r.setAttribute("aTree",new ne(new Float32Array(a),4)),r.instanceCount=o.length/3,r.boundingSphere=new mt(new y(Z.x+q.x*150,0,Z.z+q.z*150),170),r}const On=t=>{const o=t.getAttribute("aBase"),a=t.getAttribute("aTree"),e=new Float32Array(o.count*3);for(let n=0;n<o.count;n++)e.set([o.getX(n),o.getY(n)+a.getX(n),o.getZ(n)],n*3);return e},In=[[-52,158],[-40,150],[-28,134],[-15,96],[-3,108],[8,150],[20,140],[32,122],[44,128]].map(([t,o])=>oo(t,o)),vo=[8,8],qe=(()=>{const t=new Wa(In).getSpacedPoints(27),o=vo[0]+2,a=new Ba().setFromPoints(t).expandByScalar(o),e=t.map(r=>Math.hypot(r.x-Z.x,r.y-Z.z)),n=new Ct(Z.x,Z.z,Math.min(...e)-o,Math.max(...e)+o),i=Math.max(...t.map(r=>ue(r.x,r.y)));return{points:t,box:new Ct(a.min.x,a.min.y,a.max.x,a.max.y),ring:n,level:i}})(),wa=(t,o,a=1)=>{const{points:e}=qe;let n=1/0;for(let i=0;i<e.length-1;i++){const r=e[i],s=e[i+1].x-r.x,l=e[i+1].y-r.y,u=R.clamp(((t-r.x)*s+(o-r.y)*l)/(s*s+l*l),0,1);n=Math.min(n,Math.hypot(t-r.x-s*u,o-r.y-l*u))}return n<vo[0]+a},Dt={width:256,height:64,tufts:4},{width:Uo,height:Fe,tufts:ao}=Dt;function Nn(){const t=document.createElement("canvas");t.width=Uo,t.height=Fe;const o=t.getContext("2d"),a=Me(17),e=Uo/ao,n=e/128;for(let r=0;r<ao;r++){const s=5+Math.floor(a()*4),l=r*e+e/2;for(let u=0;u<s;u++){const m=s===1?0:u/(s-1)-.5,v=Math.round(a()*255),p=l+m*e*.34+(a()-.5)*8*n,f=Fe*(.55+.4*a())*(1-Math.abs(m)*.5),h=m*e*.55+(a()-.5)*16*n,x=p+h,g=Fe-f,w=(3.2+a()*2.2)*n,d=(a()-.5)*18*n+h*.25,S=new Path2D;S.moveTo(p-w,Fe),S.quadraticCurveTo(p-w*.6+d,Fe-f*.55,x,g),S.quadraticCurveTo(p+w*.6+d,Fe-f*.55,p+w,Fe),S.closePath();const E=o.createLinearGradient(0,Fe,0,g);E.addColorStop(0,`rgb(120, ${v}, 0)`),E.addColorStop(1,`rgb(250, ${v}, 0)`),o.fillStyle=E,o.fill(S),o.strokeStyle=`rgb(70, ${v}, 0)`,o.lineWidth=1.6*n,o.lineJoin="round",o.stroke(S)}}const i=new uo(t);return i.colorSpace=ho,i.minFilter=It,i.anisotropy=4,i.needsUpdate=!0,i}function jn(t=900){const o=Me(23),a=[],e=[],n=[],i=new y;let r=0;for(let l=0;r<t&&l<t*40;l++){const u=-34+o()*82,m=-26+o()*66,v=Math.exp(-(u*u+m*m)/72),p=R.smoothstep(m,-10,30);if(o()>.05+.6*v+.4*p)continue;r++;const f=1+Math.floor(o()*o()*7),h=.25+.6*o();for(let x=0;x<f;x++){const g=u+(o()-.5)*2*h,w=m+(o()-.5)*2*h;if(g*g+w*w<.55*.55||!Ft(g,w)||wa(g,w))continue;ut(g,w,i),a.push(g,ue(g,w)-.03,w),e.push(i.x,i.y,i.z);const d=(.3+.3*o()*o())*(x===0?1.1:.85);n.push(d,Math.floor(o()*ao),o(),.85+.3*o())}}const s=new dt;return s.setAttribute("position",new be([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("aBase",new ne(new Float32Array(a),3)),s.setAttribute("aNormal",new ne(new Float32Array(e),3)),s.setAttribute("aTuft",new ne(new Float32Array(n),4)),s.instanceCount=a.length/3,s.boundingSphere=new mt(new y(7,0,7),60),s}const ft=256,we=ft/2,Gn=[[0,1],[5,.86],[11,.83],[13.5,.72],[21,.73],[23,.62],[32,.47,!0],[38,.58],[41,.7],[44,.67],[48,.84],[50.5,.81],[56,.97],[63,.83],[67,.8],[70,.69],[76,.66],[78.5,.56],[90,.4,!0],[99,.5],[104,.58],[107,.55],[118,.66],[127,.52],[131,.49],[136,.38],[160,.18,!0]],Un=[[0,1],[56,.97],[-56,.97],[118,.66],[-118,.66]],Wn=t=>{const o=n=>Gn.map(([i,r,s])=>{const l=1+n*t*R.smoothstep(i,25,60),u=R.degToRad(i*n);return{x:Math.sin(u)*r*l,y:-Math.cos(u)*r*l,round:!!s}}),a=o(1),e=o(-1).slice(1).reverse();return[...a,{x:0,y:.07,round:!0},...e]},Bn=t=>{const o=new Path2D,a=(e,n)=>({x:(e.x+n.x)/2,y:(e.y+n.y)/2});o.moveTo(t[0].x,t[0].y);for(let e=1;e<t.length;e++){const n=t[e];if(!n.round){o.lineTo(n.x,n.y);continue}const i=a(t[e-1],n),r=a(n,t[(e+1)%t.length]);o.lineTo(i.x,i.y),o.quadraticCurveTo(n.x,n.y,r.x,r.y)}return o.closePath(),o};function no(t,o,a,e,n,i,r=0){const s=Math.round(i*255);t.save(),t.translate(o,a),t.rotate(n),t.scale(e,e),t.lineCap="round",t.strokeStyle=`rgb(150, ${s}, 0)`,t.lineWidth=.05,t.beginPath(),t.moveTo(0,0),t.quadraticCurveTo(.03,.3,-.03,.6),t.stroke();const l=t.createRadialGradient(0,0,0,0,0,1);l.addColorStop(0,`rgb(214, ${s}, 0)`),l.addColorStop(1,`rgb(250, ${s}, 0)`),t.fillStyle=l,t.fill(Bn(Wn(r))),t.strokeStyle=`rgb(178, ${s}, 0)`,t.lineWidth=.03,t.beginPath();for(const[u,m]of Un){const v=R.degToRad(u);t.moveTo(0,0),t.lineTo(Math.sin(v)*m*.86,-Math.cos(v)*m*.86)}t.stroke(),t.restore()}const so=t=>({x:t%2*we,y:ft-(Math.floor(t/2)+1)*we}),Wo=(t,o,a,e,n)=>{const i=so(o),r=i.x+we*.5,s=i.y+we*.8;a.forEach(l=>{const u=e*.5;no(t,r+Math.sin(l)*u,s-Math.cos(l)*u,e,l+(n()-.5)*.2,n(),(n()-.5)*.16)})};function Hn(){const t=document.createElement("canvas");t.width=t.height=ft;const o=t.getContext("2d"),a=Me(5),e=so(0);no(o,e.x+we*.5,e.y+we*.62,we*.58,0,a()),Wo(o,1,[-.55,.5],we*.36,a),Wo(o,2,[-.8,.02,.78],we*.32,a);const n=so(3);no(o,n.x+we*.5,n.y+we*.6,we*.48,.18,a(),.08);const i=new uo(t);return i.colorSpace=ho,i.minFilter=It,i.anisotropy=4,i.needsUpdate=!0,i}const _t={size:512,tiles:4},he=_t.size/2,Bo={from:[-33.8,-4],to:[25,36]},Vn=[[.02,1.2,12],[.3,-1.5,10],[.53,.8,13],[.79,-.8,9]],Ze=380,ba=new y(-q.z,0,q.x),io=(t,o,a=new y)=>{const e=R.degToRad;return a.copy(Z).addScaledVector(q,Ze).addScaledVector(ba,Math.tan(e(t))*Ze).setY(Z.y+Math.tan(e(o))*Ze)},fe=(()=>{const t=io(...Bo.from),o=io(...Bo.to);return{from:t,dir:o.clone().sub(t).normalize(),length:t.distanceTo(o),speed:.6}})(),yt=(t,o)=>{let a=Math.imul(t,374761393)^Math.imul(o,668265263);return a=Math.imul(a^a>>>13,1274126177),((a^a>>>16)>>>0)/4294967296},Wt=(t,o)=>{const a=Math.floor(t),e=Math.floor(o),n=t-a,i=o-e,r=n*n*(3-2*n),s=i*i*(3-2*i),l=yt(a,e),u=yt(a+1,e),m=yt(a,e+1),v=yt(a+1,e+1);return l+(u-l)*r+(m-l)*s+(l-u-m+v)*r*s},$n=(t,o)=>.5*Wt(t/14,o/14)+.3*Wt(t/6+7,o/6)+.2*Wt(t/2.5,o/2.5+3);function Yn(t,o,a,e,n){const i=a+he*.5,r=e+he*.54,s=he*(.25+.04*n()),l=he*(.22+.04*n()),u=[n()*6,n()*6],m=h=>1+.12*Math.sin(2*h+u[0])+.08*Math.sin(3*h+u[1]),v=o.createLinearGradient(a+he*.25,e+he*.25,a+he*.75,e+he*.8);v.addColorStop(0,"rgb(226, 226, 226)"),v.addColorStop(1,"rgb(178, 178, 178)"),o.fillStyle=v,o.fillRect(a,e,he,he);const p=(h,x,g,w,d)=>{const S=t.createRadialGradient(h,x,0,h,x,g);[1,.88,.56,.19,0].forEach((L,T)=>S.addColorStop(T/4,`rgba(255, 255, 255, ${w*L})`)),t.fillStyle=S,t.beginPath(),t.arc(h,x,g,0,Math.PI*2),t.fill();const E=o.createRadialGradient(h-g*.3,x-g*.35,0,h-g*.15,x-g*.2,g);[1,.65,.25,0].forEach((L,T)=>E.addColorStop(T/3,`rgba(255, 255, 255, ${d*L})`)),o.fillStyle=E,o.beginPath(),o.arc(h,x,g,0,Math.PI*2),o.fill()},f=(h,x,g,w)=>{let d=n()*Math.PI*2;Math.sin(d)>.2&&n()<.7&&(d=-d);const S=(h[0]+(h[1]-h[0])*n())*m(d);p(i+Math.cos(d)*s*S,r+Math.sin(d)*l*S,he*(x[0]+(x[1]-x[0])*n()),g,w)};for(let h=0;h<3;h++)p(i+(n()-.5)*s*1.2,r+l*(.4+.15*n()),he*(.15+.05*n()),.5,.15);for(let h=0,x=5+Math.floor(n()*3);h<x;h++){const g=n()*Math.PI*2,w=.45*Math.sqrt(n());p(i+Math.cos(g)*s*w,r+Math.sin(g)*l*w-l*.1,he*(.19+.06*n()),.85,.55)}for(let h=0,x=10+Math.floor(n()*5);h<x;h++)f([.55,.82],[.1,.15],.75,.8);for(let h=0,x=12+Math.floor(n()*7);h<x;h++)f([.82,1],[.04,.07],.6,.7);for(let h=0;h<30;h++)f([.9,1.15],[.025,.05],.22,.4)}function qn(){const t=_t.size,o=v=>{const p=document.createElement("canvas");p.width=p.height=t;const f=p.getContext("2d",{willReadFrequently:!0});return f.fillStyle=v,f.fillRect(0,0,t,t),f},a=o("#000"),e=o("#000"),n=Me(53);for(let v=0;v<_t.tiles;v++)Yn(a,e,v%2*he,Math.floor(v/2)*he,n);const i=a.getImageData(0,0,t,t).data,r=e.getImageData(0,0,t,t).data,s=new Uint8Array(t*t*2),{smoothstep:l,lerp:u}=R;for(let v=0;v<t;v++)for(let p=0;p<t;p++){const f=(v*t+p)*4,h=((t-1-v)*t+p)*2;let x=l(i[f]/255,.04,.95),g=r[f]/255;if(x>0){const w=$n(p,v);x*=u(.25+.75*w,1,l(x,.45,.95)),g+=(w-.5)*.05}s[h]=Math.round(R.clamp(g,0,1)*255),s[h+1]=Math.round(x*255)}const m=new Ha(s,t,t,Va,$a);return m.minFilter=It,m.magFilter=Ya,m.generateMipmaps=!0,m.needsUpdate=!0,m}function Xn(){const t=Me(59),o=ba,a=[];ro.length=0;for(const[l,u,m]of Vn){const v=R.degToRad,p=fe.from.clone().addScaledVector(fe.dir,l*fe.length).add(new y(0,Math.tan(v(u))*Ze,0)),f=Math.tan(v(m))*Ze,h=m>=11?3:2,x=[];for(let d=0;d<h;d++){const S=(d/(h-1)-.5)*f*(h===2?.3:.5)+(t()-.5)*f*.06,E=1-(S/(f*.5))**2,L=f*.5*(.45+.55*E);for(let T=0,G=6+Math.round(t()*4);T<G;T++){const I=.25+t(),M=L*(.22*I+.12*(t()-.3));x.push({centre:p,offset:new y().addScaledVector(o,S+(t()-.5)*L*.4).setY(M).addScaledVector(q,(t()-.5)*L*.8),size:L*I,turn:t()*Math.PI*2,spin:(t()<.5?-1:1)*(.012+.03*t()),tile:Math.floor(t()*_t.tiles),height:M})}}const g=Math.max(...x.map(d=>d.height));for(const d of x)d.height/=g;a.push(...x);const w=(d,S,E)=>(E==="side"?d.offset.dot(o):d.offset.y)+S*d.size*.5;ro.push({centre:p,left:Math.min(...x.map(d=>w(d,-1,"side"))),right:Math.max(...x.map(d=>w(d,1,"side"))),bottom:Math.min(...x.map(d=>w(d,-1,"up"))),top:Math.max(...x.map(d=>w(d,1,"up")))})}a.sort((l,u)=>u.centre.clone().add(u.offset).distanceTo(Z)-l.centre.clone().add(l.offset).distanceTo(Z));const e=[],n=[],i=[],r=[];for(const l of a)e.push(l.centre.x,l.centre.y,l.centre.z),n.push(l.offset.x,l.offset.y,l.offset.z),i.push(l.size,l.turn,l.spin,l.tile),r.push(l.height);const s=new dt;return s.setAttribute("position",new be([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),s.setIndex([0,1,2,0,2,3]),s.setAttribute("aCloud",new ne(new Float32Array(e),3)),s.setAttribute("aOffset",new ne(new Float32Array(n),3)),s.setAttribute("aPuff",new ne(new Float32Array(i),4)),s.setAttribute("aHeight",new ne(new Float32Array(r),1)),s.instanceCount=a.length,s.boundingSphere=new mt(Z.clone(),Ze*2),s}const ro=[],Zn=(t,o,a=new y)=>{const e=a.copy(t).sub(fe.from).dot(fe.dir),n=((e+o*fe.speed)%fe.length+fe.length)%fe.length;return a.copy(t).addScaledVector(fe.dir,n-e)},go=`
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
`,Ho=R.clamp,xo=(t,o,a,e=new y)=>{const n=Ho(t.y/10,0,1.2),i=Math.sin(o*.83)*.55+Math.sin(o*1.37+1.9)*.3+Math.sin(o*2.11+.7)*.15,r=a*.22+(.07+.09*a)*i;e.set(r,0,-.18*r).multiplyScalar(n*n);const s=Ho(Math.hypot(t.x,t.z)/4,0,1.3),l=t.x*.73+t.y*.41+t.z*.57,u=(.05+.075*a)*(.35+s)*n;return e.x+=u*Math.sin(o*2.4+l),e.y+=u*.55*Math.sin(o*3.1+l*1.31+.8),e.z+=u*.6*Math.sin(o*2+l*.77+2.1),e},Vo=t=>t*t*(3-2*t),Bt=(t,[o,a])=>o+(a-o)*t();class Kn{constructor(o){this.rand=o,this.time=0,this.level=0,this.nextAt=Ie.firstGust,this.onGust=null,this.carrying=!1,this.held=!1,this.start=-1,this.from=0,this.hold=2,this.peak=1}get blowing(){return this.start>=0}trigger(){this.begin()}update(o){if(this.time+=o,this.held&&this.start<0&&(this.nextAt=Math.max(this.nextAt,this.time+Ie.afterHold)),this.start<0&&this.time>=this.nextAt&&this.begin(),this.start<0){this.level=0;return}const a=this.time-this.start,{rise:e,fall:n}=Ie;let i;a<e?i=this.from+(1-this.from)*Vo(a/e):a<e+this.hold?i=1:a<e+this.hold+n?i=1-Vo((a-e-this.hold)/n):(i=0,this.start=-1,this.nextAt=this.time+Bt(this.rand,Ie.calm)),this.level=i*this.peak}begin(){var o;this.peak=Bt(this.rand,Ie.strength),this.from=Math.min(1,this.level/this.peak),this.hold=Bt(this.rand,Ie.hold),this.start=this.time,(o=this.onGust)==null||o.call(this,this.peak)}}const X=(t,o=new y)=>{const a=new Xa;return a.setStyle(t,Za),o.set(a.r,a.g,a.b)},Xe=t=>t.map(o=>X(o)),Qn=(t,o)=>{const a=R.degToRad(t+po),e=R.degToRad(o);return new y(Math.sin(a)*Math.cos(e),Math.sin(e),-Math.cos(a)*Math.cos(e))},Jn=(t,o)=>{const a=ua[t];return{uTime:{value:0},uGust:{value:0},uCalm:{value:0},uSun:{value:new y(...ja).normalize()},uCastSun:{value:new y(...Na).normalize()},uLobes:{value:Array.from({length:Rt},()=>new Ct(0,-1e4,0,.001))},uLeaf:{value:Xe(a.leaf)},uLeafAlt:{value:Xe(a.leafAlt)},uGrass:{value:Xe(a.grass)},uGrassPatch:{value:X(a.grassPatch)},uGrove:{value:Xe(a.grove)},uDusk:{value:o?1:0},uMoonlight:{value:X(ce.moonlight)},uMoonDir:{value:Qn(ce.moon.az,ce.moon.el)},uSheen:{value:X(ce.moon.sheen)},uHaze:{value:X(le.haze)},uDuskHaze:{value:X(ce.haze)}}},Ue=`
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
`,yo=`
  float gustWave(vec2 p) {
    return smoothstep(0.55, 0.92, noise2(vec2((p.x - uTime * 3.4) * 0.16, p.y * 0.05 + 3.0))) * uGust;
  }
`,es=`
  #define RIVER_POINTS ${qe.points.length}
  uniform vec2 uRiver[RIVER_POINTS];
  uniform vec4 uRiverBox;
  uniform vec4 uRiverRing;
  uniform vec2 uRiverWidth;
  uniform float uRiverLevel;

  vec2 riverAt(vec2 p) {
    float best = 1e9;
    float along = 0.0;
    for (int i = 0; i < RIVER_POINTS - 1; i++) {
      vec2 a = uRiver[i];
      vec2 ab = uRiver[i + 1] - a;
      float t = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0);
      float d = length(p - a - ab * t);
      if (d < best) {
        best = d;
        along = (float(i) + t) / float(RIVER_POINTS - 1);
      }
    }
    return vec2(best, along);
  }
`,_e=`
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
`,et=`
  #define MAX_LOBES ${Rt}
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
`,wo=`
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
`;function ts(t,o){return new ve({uniforms:{...t,uAtlas:{value:o}},side:Ge,vertexShader:`
      attribute vec3 aCenter;
      attribute vec3 aNormal;
      attribute vec4 aLeaf;  // size, roll, a random number, atlas tile
      attribute vec3 aShade; // ambient occlusion, which mass, which clump
      uniform float uDusk;
      ${go}
      ${et}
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
      ${_e}
      ${Re}

      void main() {
        vec4 tex = texture2D(uAtlas, vUv);
        vec2 texel = vUv * ${ft.toFixed(1)};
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
    `})}function os(t){return new ve({uniforms:{...t},vertexShader:`
      ${go}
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
      ${Ue}
      ${et}
      ${_e}
      ${Re}

      void main() {
        float direct = clamp((dot(normalize(vNormal), uSun) + 0.45) / 1.45, 0.0, 1.0) * mix(0.25, 1.0, lobeShadow(vWorld, -1.0));
        // Deep in the crown it's all shade, broken up a little like leaves.
        float L = duskLight(mix(0.2, 1.0, direct) * 0.5 * (0.85 + 0.3 * noise3(vWorld * 2.5)));
        gl_FragColor = vec4(duskTone(ramp(L, uLeaf[0], uLeaf[1], uLeaf[2], uLeaf[3])), 1.0);
      }
    `})}function as(t,o){return new ve({uniforms:{...t,uAtlas:{value:o},uTint:{value:0},uShadow:{value:1},uBend:{value:.35},uFlutter:{value:0},uSeed:{value:0}},side:Ge,vertexShader:`
      uniform float uTime;
      uniform float uBend;
      uniform float uFlutter;
      uniform float uSeed;
      varying vec2 vUv;
      varying vec3 vNormalW;

      void main() {
        vec3 p = position;
        // Cupped along the midrib, and rippling as it's buffeted.
        float k = uBend;
        float ripple = sin(uTime * 9.0 + uSeed * 20.0 + p.y * 5.0) * 0.06 * uFlutter;
        p.z += k * p.x * p.x + ripple * (p.y + 0.5);
        vec3 n = normalize(vec3(-2.0 * k * p.x, -0.3 * ripple, 1.0));
        vNormalW = normalize(mat3(modelMatrix) * n);
        vUv = uv * 0.5;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;
      uniform vec3 uSun;
      uniform vec3 uLeaf[4];
      uniform vec3 uLeafAlt[4];
      uniform float uTint;
      uniform float uShadow;
      varying vec2 vUv;
      varying vec3 vNormalW;
      ${_e}
      ${Re}

      void main() {
        vec4 tex = texture2D(uAtlas, vUv);
        vec2 texel = vUv * ${ft.toFixed(1)};
        float mip = max(0.0, 0.5 * log2(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel)))));
        if (tex.a * (1.0 + mip * 0.22) < 0.5) discard;
        vec3 n = normalize(vNormalW) * (gl_FrontFacing ? 1.0 : -1.0);
        float ndl = dot(n, uSun);
        // A leaf is thin: sun on one face shows through the other. Out in the
        // open the whole bright sky lights it too, so it never goes dark.
        float direct = clamp(max(ndl, -ndl * 0.45), 0.0, 1.0) * mix(0.3, 1.0, uShadow);
        float L = duskLight(mix(0.46, 1.02, direct) * (0.55 + 0.47 * tex.r));
        vec3 col = mix(ramp(L, uLeaf[0], uLeaf[1], uLeaf[2], uLeaf[3]),
                       ramp(L, uLeafAlt[0], uLeafAlt[1], uLeafAlt[2], uLeafAlt[3]), uTint);
        // The underside is paler.
        if (!gl_FrontFacing) col = mix(col, uLeafAlt[3], 0.14);
        gl_FragColor = vec4(duskTone(col), 1.0);
      }
    `})}function ns(t){return new ve({uniforms:{...t,uBark:{value:Xe(le.bark)},uGirth:{value:re.roomGirth}},vertexShader:`
      attribute vec2 aBark;
      // Out from the trunk's (or a stem's) own line to this point on its bark; nothing elsewhere on the tree.
      attribute vec3 aGirth;
      uniform float uGirth;
      ${go}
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
      ${Ue}
      ${et}
      ${_e}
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
    `})}function ss(t,o,a){return new ve({uniforms:{...t,uRiver:{value:qe.points},uRiverBox:{value:qe.box},uRiverRing:{value:qe.ring},uRiverWidth:{value:new B(...vo)},uRiverLevel:{value:qe.level},uWater:{value:le.water.map(e=>X(e))},uDuskWater:{value:ce.water.map(e=>X(e))},uShadowCentre:{value:o},uShadowReach:{value:a}},vertexShader:`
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
      uniform vec3 uWater[3];
      uniform vec3 uDuskWater[3];
      varying vec3 vWorld;
      varying vec3 vNormal;
      ${Ue}
      ${yo}
      ${et}
      ${wo}
      ${es}
      ${_e}
      ${Re}

      void main() {
        float shade = groundShade(vWorld.xz);
        float foot = smoothstep(0.4, 1.8, length(vWorld.xz));
        float wave = gustWave(vWorld.xz);

        float L = grassLight(vNormal, shade) * mix(0.72, 1.0, foot);
        float dist = distance(vWorld, cameraPosition);
        float mottle = fbm2(vWorld.xz * 0.09);
        L = duskLight(L + (mottle - 0.5) * 0.09 + wave * 0.12);

        vec3 col = ramp(L, uGrass[0], uGrass[1], uGrass[2], uGrass[3]);
        col = mix(col, uGrassPatch, smoothstep(0.55, 0.8, mottle) * 0.3 * (1.0 - shade));
        col = duskTone(col);

        // The river: water where it runs, a darker line of bank either side, and
        // a glint of sky down its middle — only on the level plain, never up a slope.
        float away = distance(vWorld.xz, uRiverRing.xy);
        if (away > uRiverRing.z && away < uRiverRing.w &&
            all(greaterThan(vWorld.xz, uRiverBox.xy)) && all(lessThan(vWorld.xz, uRiverBox.zw))) {
          vec2 r = riverAt(vWorld.xz);
          float across = mix(uRiverWidth.y, uRiverWidth.x, r.y);
          float level = 1.0 - smoothstep(uRiverLevel + 0.3, uRiverLevel + 0.7, vWorld.y);
          float edge = max(fwidth(r.x), 0.05);
          float bank = (1.0 - smoothstep(0.0, max(0.6, edge * 1.5), abs(r.x - across - 0.35))) * level;
          col = mix(col, col * 0.72, bank * 0.7);
          float water = (1.0 - smoothstep(across - edge, across + edge, r.x)) * level;
          // At night it mirrors the night's sky instead of the day's.
          vec3 wet = mix(mix(uWater[0], uDuskWater[0], uDusk), mix(uWater[1], uDuskWater[1], uDusk), smoothstep(0.0, 0.7, 1.0 - r.x / across));
          wet = mix(wet, mix(uWater[2], uDuskWater[2], uDusk), (1.0 - smoothstep(0.0, across * 0.3, r.x)) * 0.55);
          col = mix(col, wet, water);
        }
        col = mix(col, haze(), smoothstep(30.0, 220.0, dist) * 0.62);
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function is(t,o,a,e){return new ve({uniforms:{...t,uAtlas:{value:o},uShadowCentre:{value:a},uShadowReach:{value:e}},side:Ge,vertexShader:`
      attribute vec3 aBase;
      attribute vec3 aNormal;
      attribute vec4 aTuft; // height, atlas cell, a random number, width
      uniform float uTime;
      uniform float uGust;
      ${Ue}
      ${yo}
      ${et}
      ${wo}
      varying vec2 vUv;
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
        vec3 p = aBase + right * c.x * h * aTuft.w + vec3(0.0, c.y * h, 0.0);
        p.x += bend * h * c.y * c.y;
        p.y -= 0.3 * bend * bend * h * c.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        vUv = vec2((aTuft.y + c.x + 0.5) / ${Dt.tufts.toFixed(1)}, c.y);

        vLight = grassLight(aNormal, groundShade(aBase.xz)) + 0.12 * wave;
        vHaze = smoothstep(30.0, 220.0, distance(aBase, cameraPosition)) * 0.62;
        vRand = aTuft.z;
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;
      uniform vec3 uGrass[4];
      varying vec2 vUv;
      varying float vLight;
      varying float vHaze;
      varying float vRand;
      ${_e}
      ${Re}

      void main() {
        vec4 tex = texture2D(uAtlas, vUv);
        vec2 texel = vUv * vec2(${Dt.width.toFixed(1)}, ${Dt.height.toFixed(1)});
        float mip = max(0.0, 0.5 * log2(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel)))));
        if (tex.a * (1.0 + mip * 0.3) < 0.5) discard;
        float L = duskLight(vLight + (tex.r - 0.65) * 0.5 + (tex.g - 0.5) * 0.08 + (vRand - 0.5) * 0.06);
        vec3 col = mix(duskTone(ramp(L, uGrass[0], uGrass[1], uGrass[2], uGrass[3])), haze(), vHaze);
        gl_FragColor = vec4(col, 1.0);
      }
    `})}function rs(t,o,a,e){return new ve({uniforms:{...t,uAtlas:{value:o},uPetal:{value:le.petal.flat().map(n=>X(n))},uEye:{value:le.daisyEye.map(n=>X(n))},uShadowCentre:{value:a},uShadowReach:{value:e},uSwayShare:{value:1}},side:Ge,vertexShader:`
      attribute vec3 aBase;
      attribute vec3 aNormal;
      attribute vec4 aFlower; // height, atlas tile, a random number, width
      attribute float aSway;  // 1 for a daisy that sways, 0 for one that stands still
      attribute float aPetal; // its petals: 0 white, 1 pink, 2 yellow
      uniform vec3 uPetal[${le.petal.length*2}]; // each colour in shade, then in sun
      uniform float uTime;
      uniform float uGust;
      // Of the daisies that sway, the share still swaying: all at home, a few beside a pane. Each eases to a stand
      // as the share passes its random number, so the field calms a flower at a time rather than all at once.
      uniform float uSwayShare;
      ${Ue}
      ${yo}
      ${et}
      ${wo}
      varying vec2 vUv;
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
        vec3 p = aBase + right * c.x * h * aFlower.w + vec3(0.0, c.y * h, 0.0);
        p.x += bend * h * c.y * c.y;
        p.y -= 0.3 * bend * bend * h * c.y;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
        vUv = vec2((aFlower.y + c.x + 0.5) / ${De.tiles.toFixed(1)}, c.y);
        vLight = grassLight(aNormal, groundShade(aBase.xz)) + 0.1 * wave;
        vHaze = smoothstep(30.0, 220.0, distance(aBase, cameraPosition)) * 0.62;
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;
      uniform vec3 uGrass[4];
      uniform vec3 uEye[2];
      varying vec2 vUv;
      varying float vLight;
      varying float vHaze;
      varying vec3 vPetalShade;
      varying vec3 vPetalSun;
      ${_e}
      ${Re}

      void main() {
        vec4 tex = texture2D(uAtlas, vUv);
        vec2 texel = vUv * vec2(${De.width.toFixed(1)}, ${De.height.toFixed(1)});
        float mip = max(0.0, 0.5 * log2(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel)))));
        if (tex.a * (1.0 + mip * 0.3) < 0.5) discard;
        float L = duskLight(vLight * (0.6 + 0.45 * tex.r));
        float lit = smoothstep(0.35, 0.8, L);
        vec3 col = tex.g < 0.35 ? ramp(L, uGrass[0], uGrass[1], uGrass[2], uGrass[3])
                 : tex.g < 0.75 ? mix(vPetalShade, vPetalSun, lit)
                 : mix(uEye[0], uEye[1], lit);
        // Flowers are too small to ink: 253 in alpha tells the ink pass to leave them be.
        gl_FragColor = vec4(mix(duskTone(col), haze(), vHaze), 253.0 / 255.0);
      }
    `})}function ls(t,o){return new ve({uniforms:{...t,uAtlas:{value:o},uEvergreen:{value:Xe(le.evergreen)}},side:Ge,vertexShader:`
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
        vUv = vec2((aTree.y + c.x + 0.5) / ${ze.tiles.toFixed(1)}, c.y);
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
      ${_e}
      ${Re}

      void main() {
        vec4 tex = texture2D(uAtlas, vUv);
        vec2 texel = vUv * vec2(${ze.width.toFixed(1)}, ${ze.height.toFixed(1)});
        float mip = max(0.0, 0.5 * log2(max(dot(dFdx(texel), dFdx(texel)), dot(dFdy(texel), dFdy(texel)))));
        if (tex.a * (1.0 + mip * 0.25) < 0.5) discard;
        float L = duskLight(0.16 + 0.8 * tex.r);
        vec3 col = mix(ramp(L, uEvergreen[0], uEvergreen[1], uEvergreen[2], uEvergreen[3]),
                       ramp(L, uGrove[0], uGrove[1], uGrove[2], uGrove[3]), smoothstep(0.3, 0.6, vTurn));
        gl_FragColor = vec4(mix(duskTone(col), haze(), vHaze), 1.0);
      }
    `})}function $o(t,o,a){return new ve({uniforms:{...t,uColour:{value:X(o)},uMist:{value:a}},side:Ge,vertexShader:`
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
    `})}function cs(t){return new ve({uniforms:{uZenith:{value:X(le.skyZenith)},uMid:{value:X(le.skyMid)},uHorizon:{value:X(le.skyHorizon)},uBearing:{value:po},uDusk:t.uDusk,uDuskSky:{value:ce.sky.map(([,o])=>X(o))},uDuskAt:{value:ce.sky.map(([o])=>o)},uStars:{value:new y(ce.stars.patch,ce.stars.share,ce.stars.light)},uFrom:{value:new y},uAlong:{value:new y},uSide:{value:new y},uFall:{value:new Ct}},side:qa,depthWrite:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_Position.z = gl_Position.w;
      }
    `,fragmentShader:`
      #define DUSK_STOPS ${ce.sky.length}
      uniform vec3 uZenith;
      uniform vec3 uMid;
      uniform vec3 uHorizon;
      uniform float uBearing;
      uniform float uDusk;
      uniform vec3 uDuskSky[DUSK_STOPS];
      uniform float uDuskAt[DUSK_STOPS];
      uniform vec3 uStars; // patch, share, light
      uniform vec3 uFrom;  // where a falling star's line starts, the way it runs, and square off it
      uniform vec3 uAlong;
      uniform vec3 uSide;
      uniform vec4 uFall;  // how far along its head is, in degrees; how long its tail; how bright the tail, and the head
      varying vec3 vDir;
      ${Ue}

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
        // Blue soon after the horizon, so the middle of the frame isn't a white haze.
        vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 9.0, el));
        col = mix(col, uZenith, smoothstep(5.0, 38.0, el));
        // The night's, each colour easing into the next as the sky rises.
        vec3 eve = uDuskSky[0];
        for (int i = 1; i < DUSK_STOPS; i++) eve = mix(eve, uDuskSky[i], smoothstep(uDuskAt[i - 1], uDuskAt[i], el));
        col = mix(col, eve, uDusk);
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
    `})}function us(t,o){return new ve({uniforms:{uTime:t.uTime,uDusk:t.uDusk,uAtlas:{value:o},uCloud:{value:X(le.cloud)},uCloudShade:{value:X(le.cloudShade)},uDuskCloud:{value:X(ce.cloud)},uDuskCloudShade:{value:X(ce.cloudShade)},uEye:{value:Z},uThin:{value:0},uDriftFrom:{value:fe.from},uDriftDir:{value:fe.dir},uDriftLength:{value:fe.length},uDriftSpeed:{value:fe.speed}},transparent:!0,depthWrite:!1,blending:pa,blendSrc:fa,blendDst:ma,blendSrcAlpha:da,blendDstAlpha:ha,vertexShader:`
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
      varying vec2 vUv;
      varying float vHeight;
      varying float vUp;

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
        vUv = (vec2(mod(aPuff.w, 2.0), floor(aPuff.w / 2.0)) + position.xy + 0.5) * 0.5;
        vHeight = aHeight;
        vUp = off.y;
      }
    `,fragmentShader:`
      uniform sampler2D uAtlas;
      uniform float uDusk;
      uniform float uThin;
      uniform vec3 uCloud;
      uniform vec3 uCloudShade;
      uniform vec3 uDuskCloud;
      uniform vec3 uDuskCloudShade;
      varying vec2 vUv;
      varying float vHeight;
      varying float vUp;

      void main() {
        vec4 tex = texture2D(uAtlas, vUv); // r: how light, g: how much cloud
        float light = smoothstep(0.0, 1.0, 0.14 + 0.55 * vHeight + 0.35 * vUp + (tex.r - 0.84) * 2.6);
        // By night the moon lights them as the sun does by day, only dimmer and bluer.
        vec3 col = mix(mix(uCloudShade, uDuskCloudShade, uDusk), mix(uCloud, uDuskCloud, uDusk), light);
        // A clear sky by night: they're gone by the time the stars come out. And beside a pane, thinned away (uThin),
        // as the night thins them.
        gl_FragColor = vec4(col, tex.g * 0.8 * (1.0 - smoothstep(0.0, 0.6, uDusk)) * (1.0 - uThin));
      }
    `})}function hs(){return new ve({uniforms:{uHead:{value:0},uTail:{value:0},uOpacity:{value:0},uWidth:{value:2.6},uRes:{value:new B(1,1)},uColour:{value:X(le.streak)}},transparent:!0,depthWrite:!1,side:Ge,blending:pa,blendSrc:fa,blendDst:ma,blendSrcAlpha:da,blendDstAlpha:ha,vertexShader:`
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
    `})}const Sa=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function ds(){return new ve({uniforms:{tColor:{value:null},tDepth:{value:null},uRes:{value:new B(1,1)},uDpr:{value:1},uNear:{value:.5},uFar:{value:1500},uWeight:{value:1},uThreshold:{value:new B(.01,.05)},uFade:{value:new B(70,260)},uInk:{value:X(le.ink)},uClumpLine:{value:.24},uClumpShadow:{value:.09},uClumpReach:{value:3.5}},depthTest:!1,depthWrite:!1,vertexShader:Sa,fragmentShader:`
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
      ${Ue}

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
    `})}function ms(){return new ve({uniforms:{tDiffuse:{value:null},resolution:{value:new B(1,1)}},depthTest:!1,depthWrite:!1,vertexShader:Sa,fragmentShader:pn.fragmentShader})}const{first:fs,every:ps,flight:vs,linger:Yo,length:gs,slant:xs,tail:ys}=ce.shootingStars,qo={land:.05,crown:.04},Ht=.92,ws=32,rt=([t,o])=>t+Math.random()*(o-t),Ae=new y,Vt=new y,Xo=new y,lt=new y,$t=new y,Zo=new y,Yt=new y,bs=(t,o,a,e,n,i)=>{const r=n-a,s=i-e,l=R.clamp(((t-a)*r+(o-e)*s)/(r*r+s*s),0,1);return Math.hypot(t-a-r*l,o-e-s*l)};class Ss{constructor(o,a,e){this.sky=o,this.land=a,this.lobes=e,this.falling=!1,this.span=0,this.time=0,this.flies=0,this.next=0,this.waiting=!1}path(o){o.updateMatrixWorld();let a=-1;for(const r of this.land)for(let s=0;s<r.length;s+=3)Ae.set(r[s],r[s+1],r[s+2]).project(o),Ae.z<1&&Math.abs(Ae.x)<1.05&&Ae.y>a&&(a=Ae.y);const e=o.aspect,n=a+2*qo.land;Xo.setFromMatrixColumn(o.matrixWorld,0);const i=this.lobes.map(r=>(Ae.copy(r.centre).project(o),Vt.copy(r.centre).addScaledVector(Xo,r.radius).project(o),{x:Ae.x*e,y:Ae.y,r:Math.hypot((Vt.x-Ae.x)*e,Vt.y-Ae.y)+2*qo.crown}));for(let r=0;r<ws;r++){const s=2*rt(gs)*Math.min(1,e),l=R.degToRad(rt(xs)),u=Math.cos(l)*s*(Math.random()<.5?-1:1),m=Math.sin(l)*s*(Math.random()<.5?-1:1),v=Ht*e,p=-v+Math.random()*2*v,f=n+Math.random()*(Ht-n),h=p+u,x=f+m;if(!(Math.abs(h)>v||x>Ht||x<n)&&!i.some(g=>bs(g.x,g.y,p,f,h,x)<g.r))return{from:[p/e,f],to:[h/e,x]}}return null}launch(o){const a=this.path(o);return a?(lt.set(a.from[0],a.from[1],.5).unproject(o).sub(o.position).normalize(),$t.set(a.to[0],a.to[1],.5).unproject(o).sub(o.position).normalize(),Yt.crossVectors(lt,$t).normalize(),Zo.crossVectors(Yt,lt).normalize(),this.sky.uFrom.value.copy(lt),this.sky.uAlong.value.copy(Zo),this.sky.uSide.value.copy(Yt),this.span=R.radToDeg(lt.angleTo($t)),this.flies=rt(vs),this.time=0,this.falling=!0,a):null}update(o,a,e,n){e?this.waiting||(this.waiting=!0,this.next=rt(fs)):this.waiting=!1,this.falling?this.fly(o):this.waiting&&n&&(this.next-=o)<=0&&(this.next=rt(ps),this.launch(a),this.falling&&this.fly(0))}fly(o){this.time+=o;const a=this.sky.uFall.value,e=this.time/this.flies;if(this.time>=this.flies+Yo){this.falling=!1,a.set(0,0,0,0);return}const n=R.smoothstep,i=this.span*Math.min(1,e),r=n(e,0,.12)*(1-n(this.time,this.flies,this.flies+Yo)),s=n(e,0,.12)*(1-n(e,.7,1));a.set(i,this.span*ys,r,s)}}const Ko=Math.PI*2,lo=new y(0,0,1),Qo=new y(0,1,0),wt=t=>Math.min(1,Math.max(0,t)),qt=t=>t*t*(3-2*t),Ma=-13,Aa=[[.45,.3],[.6,.95],[.05,1.3],[-.45,.9],[-.15,.3],[.75,.02]],Jo=[[[1.8,.15],[3.6,.05],[5.4,.25],[7,.2]],[[1.8,.25],[3.6,.7],[5.2,1.3],[6.6,1.8]],[[1.7,.15],[3.2,.5],[4.2,1.05],[4.7,1.6],[4.45,1.95],[4.05,1.8]],[[1.8,-.2],[3.6,-.55],[5.4,-.7],[7,-.6]]],Ta=(t,o)=>{const a=(Math.random()-.5)*1.6;o(t,a-.3),o(t*.72,a*.7+.25),o(t*.45,a*.4-.1),o(t*.2,.08)},za=(t,o,a)=>{const e=Jo[Math.floor(Math.random()*Jo.length)],n=.85+.35*Math.random(),i=.75+.5*Math.random();for(const[r,s]of e)a(t+r*n,o+s*i)},bo=(t,o)=>{const a=new Qa(t,!1,"centripetal"),e=(t.length-1)*24;a.arcLengthDivisions=e;const n=a.getLengths(e);return{curve:a,at:o.map(i=>n[i*24])}},Ms=(t,o)=>{const a=[],e=(Math.random()-.25)*.24,n=(p,f)=>a.push(new y(t.x+p,t.y+f,t.z+Math.max(0,p)*e));Ta(Ma-t.x,n),n(-1.4,-.04);const i=a.length;n(0,0),n(1.3,.22);let r=2.4;const s=.4;if(o){const p=1.05+.4*Math.random();for(const[f,h]of Aa)n(r+f*p,s+h*p);r+=1.2*p}n(r+1.4,s+(Math.random()-.5)*.4);const l=a.length-1;za(r+1.4,s,n);const{curve:u,at:[m,v]}=bo(a,[i,l]);return{curve:u,start:m,release:v}},As=t=>{const o=new y(t.x-.8,t.y+1,t.z+.3),a=[],e=(n,i)=>a.push(new y(o.x+n,o.y+i,o.z));return Ta(Ma-o.x,e),e(-1.2,-.1),e(0,0),e(1.8,.1),za(1.8,.1,e),bo(a,[]).curve},Ts=t=>{for(let o=0;o<6;o++){const a=Math.random(),e=a<.55,n=a>=.88,i=e?3+Math.random()*13:n?-6+Math.random()*12:-14-Math.random()*26,r=e?1.2+Math.random():n?11.5+Math.random()*2:1.5+Math.random()*3.5,s=x=>n?r:ue(x,i)+r,l=e?-26+Math.random()*10:-50+Math.random()*14,u=(e?30+Math.random()*12:40+Math.random()*15)/8,m=Math.random()*6,v=Math.random()<.3?3+Math.floor(Math.random()*3):-1,p=[];for(let x=0;x<=8;x++){const g=l+u*x,w=s(g)+Math.sin(x*.9+m)*.35;if(p.push(new y(g,w,i+Math.sin(g*.15+m)*.8)),x!==v)continue;const d=.9+.5*Math.random();for(const[S,E]of Aa)p.push(new y(g+S*d,w+E*d,p[p.length-1].z))}const{curve:f}=bo(p,[]);if(f.getSpacedPoints(48).every(x=>t.every(g=>x.distanceTo(g.centre)>g.radius+Lt.clearance)))return f}return null},bt=180;class zs{constructor(){this.material=hs(),this.active=!1,this.geometry=new ht,this.t=0,this.length=1,this.opacity=.82;const o=bt+1,a=new Float32Array(o*2),e=new Float32Array(o*2);for(let i=0;i<o;i++)a[i*2]=-1,a[i*2+1]=1,e[i*2]=e[i*2+1]=i/bt;const n=[];for(let i=0;i<bt;i++)n.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2);this.geometry.setAttribute("position",new Ye(new Float32Array(o*6),3)),this.geometry.setAttribute("aNext",new Ye(new Float32Array(o*6),3)),this.geometry.setAttribute("aSide",new Ye(a,1)),this.geometry.setAttribute("aU",new Ye(e,1)),this.geometry.setIndex(n),this.mesh=new mo(this.geometry,this.material),this.mesh.frustumCulled=!1,this.mesh.visible=!1,this.mesh.renderOrder=2}launch(o,a,e,n=.82){const i=o.getSpacedPoints(bt),r=this.geometry.attributes.position.array,s=this.geometry.attributes.aNext.array;i.forEach((l,u)=>{const m=i[u+1]??l.clone().multiplyScalar(2).sub(i[u-1]);for(let v=0;v<2;v++){const p=(u*2+v)*3;r[p]=l.x,r[p+1]=l.y,r[p+2]=l.z,s[p]=m.x,s[p+1]=m.y,s[p+2]=m.z}}),this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.aNext.needsUpdate=!0,this.length=o.getLength(),this.opacity=n,this.t=-a,this.material.uniforms.uWidth.value=e,this.active=!0}update(o){if(!this.active)return;this.t+=o;const a=this.t*me.streakSpeed,e=Math.min(this.length,Math.max(0,a)),n=Math.min(this.length,Math.max(0,a-me.streakLength)),i=this.material.uniforms;i.uHead.value=e/this.length,i.uTail.value=n/this.length,i.uOpacity.value=this.opacity,this.mesh.visible=e-n>.01,n>=this.length&&(this.active=!1,this.mesh.visible=!1)}}const Ls=.55,ea=1.6,St=new y,Pt=new Je,Mt=new y,Es=new Je,ks=(t,o,a)=>{let e=0;for(const n of o){const i=n.x-t.x,r=n.y-t.y,s=n.z-t.z,l=i*a.x+r*a.y+s*a.z;if(l<=0)continue;const u=Math.hypot(i-a.x*l,r-a.y*l,s-a.z*l)/n.w;e=Math.max(e,1-R.smoothstep(u,.62,.96))}return 1-.78*e},ta=(t,o,a)=>a.setFromUnitVectors(lo,t).premultiply(Pt.setFromAxisAngle(t,o));class Ds{constructor(o,a,e){this.phase="idle",this.landedAt=0,this.clock=0,this.hang=new y,this.curve=null,this.length=1,this.release=1,this.s=0,this.speed=0,this.offset=new y,this.pos=new y,this.base=new y,this.vel=new y,this.quat=new Je,this.hold=new Je,this.spinAxis=new y(1,0,0),this.swing=0,this.swingAmp=0,this.swingDir=new y(1,0,0),this.yaw=0,this.size=1,this.material=as(a,e),this.mesh=new mo(o,this.material),this.mesh.visible=!1,this.mesh.frustumCulled=!1}launch(o,a,e,n,i){this.phase="waiting",this.clock=-i,this.hang.copy(o),this.curve=a,this.length=a.getLength(),this.release=n,this.s=e,this.speed=0,this.size=.88+.24*Math.random(),this.spinAxis.set(Math.random()-.5,Math.random()-.5,Math.random()-.5).normalize(),this.material.uniforms.uTint.value=Math.random(),this.material.uniforms.uSeed.value=Math.random()}fadeOut(){this.phase==="rest"&&(this.phase="fade",this.clock=0)}update(o,a,e,n){if(this.phase==="idle")return;this.clock+=o;let i=1,r=0,s=1;switch(this.phase){case"waiting":if(this.clock<0)break;this.hold.copy(e.quaternion).multiply(Pt.setFromAxisAngle(lo,(Math.random()-.5)*1.6)),this.phase="tug",this.clock=0;case"tug":{s=0,xo(this.hang,a.time,a.level,this.pos).add(this.hang);const u=Math.sin(this.clock*26)*.32*Math.min(1,this.clock*4);this.quat.copy(this.hold).multiply(Pt.setFromAxisAngle(lo,u)),r=.6,this.clock>=Ls&&(this.phase="ride",this.clock=0,this.offset.copy(this.pos).sub(this.curve.getPointAt(Math.min(1,this.s/this.length),St)));break}case"ride":{const u=me.rideSpeed*(.35+.65*wt(a.level/.6));this.speed+=(u-this.speed)*(1-Math.exp(-o*2.5)),this.s+=this.speed*o;const m=Math.min(1,this.s/this.length);this.curve.getPointAt(m,this.pos).addScaledVector(this.offset,1-qt(wt(this.clock/.6))),s=qt(wt(this.clock/1.4)),this.spinAxis.applyAxisAngle(Qo,o*.7).normalize(),this.quat.multiply(Pt.setFromAxisAngle(this.spinAxis,o*(2.4+3*a.level))).normalize(),r=1,(this.s>=this.release||a.level<.18&&this.clock>2)&&(this.phase="fall",this.clock=0,this.curve.getTangentAt(m,this.vel).multiplyScalar(this.speed),this.base.copy(this.pos),this.swing=0,this.swingAmp=0,this.swingDir.set(1,0,(Math.random()-.5)*1.2).normalize(),this.yaw=Math.random()*Ko);break}case"fall":{St.set(me.drift*(.5+a.level),-.85,0),this.vel.lerp(St,1-Math.exp(-o*1.4)),this.base.addScaledVector(this.vel,o),this.swingAmp=Math.min(1,this.swingAmp+o/1.8),this.swing+=o*Ko/me.swingPeriod;const u=Math.sin(this.swing)*this.swingAmp;this.pos.copy(this.base).addScaledVector(this.swingDir,me.swingWidth*u),this.pos.y+=me.swingLift*u*u,this.yaw+=o*.45,Mt.subVectors(e.position,this.pos).normalize().multiplyScalar(.7).add(Qo).addScaledVector(this.swingDir,-.85*u).normalize(),this.quat.slerp(ta(Mt,this.yaw,Es),1-Math.exp(-o*(.8+3*this.swingAmp))),r=.35;const m=ue(this.pos.x,this.pos.z);this.pos.y<m+.12&&(this.pos.y=m+.12,ut(this.pos.x,this.pos.z,Mt).lerp(St.subVectors(e.position,this.pos).normalize(),.45).normalize(),ta(Mt,this.yaw,this.hold),this.phase="rest",this.clock=0,this.landedAt=a.time);break}case"rest":this.quat.slerp(this.hold,1-Math.exp(-o*6)),this.clock>me.restFor&&this.fadeOut();break;case"fade":if(i=1-qt(wt(this.clock/ea)),this.pos.y-=o*.03,this.clock>=ea){this.phase="idle",this.mesh.visible=!1;return}break}this.mesh.visible=this.phase!=="waiting",this.mesh.position.copy(this.pos),this.mesh.quaternion.copy(this.quat),this.mesh.scale.setScalar(R.lerp(me.size,me.flyingSize,s)*this.size*i);const l=this.material.uniforms;l.uFlutter.value+=(r-l.uFlutter.value)*(1-Math.exp(-o*4)),l.uShadow.value=ks(this.pos,n.uLobes.value,n.uSun.value)}}const Ps=({model:t,wind:o,uniforms:a,atlas:e})=>{const n=H(f=>f.gl),i=H(f=>f.scene),r=H(f=>f.camera),s=H(f=>f.size.width),l=H(f=>f.size.height),u=D.useMemo(()=>new Ka(1,1,6,6),[]),m=D.useMemo(()=>Array.from({length:8},()=>new zs),[]),v=D.useMemo(()=>({next:6+Math.random()*4}),[]),p=D.useMemo(()=>Array.from({length:10},()=>new Ds(u,a,e)),[u,a,e]);return D.useEffect(()=>()=>{u.dispose(),m.forEach(f=>{f.mesh.geometry.dispose(),f.material.dispose()}),p.forEach(f=>f.material.dispose())},[u,m,p]),D.useEffect(()=>{m.forEach(f=>f.material.uniforms.uRes.value.set(s/2,l/2))},[m,s,l]),D.useEffect(()=>{var g;const f=[m[0].mesh,p[0].mesh],h=new Jt(1,1,{depthTexture:new va(1,1)}),x=n.getRenderTarget();f.forEach(w=>w.visible=!0),n.setRenderTarget(h),n.render(i,r),n.setRenderTarget(x),f.forEach(w=>w.visible=!1),(g=h.depthTexture)==null||g.dispose(),h.dispose()},[n,i,r,m,p]),D.useEffect(()=>(o.onGust=()=>{var x,g;const f=Math.random()<me.twoLeafChance?2:1;let h=null;for(let w=0;w<f;w++){const d=p.find(M=>M.phase==="idle");if(!d||t.loose.length===0)break;const S=t.loose[Math.floor(Math.random()*t.loose.length)],E=xo(S,o.time,o.level).add(S),{curve:L,start:T,release:G}=Ms(E,Math.random()<me.loopChance),I=w*.9;(x=m.find(M=>!M.active))==null||x.launch(L,I,w?1.8:2.5),d.launch(S,L,T,G,I+T/me.streakSpeed),h??(h=E)}h&&((g=m.find(w=>!w.active))==null||g.launch(As(h),.25,1.9))},()=>{o.onGust=null}),[o,t,p,m]),pe((f,h)=>{const x=Math.min(h,.05);if(o.held&&(v.next=Math.max(v.next,o.time+Ie.afterHold)),o.time>=v.next){const[S,E]=Lt.every;v.next=o.time+S+Math.random()*(E-S);const L=Math.random()<Lt.pairChance?2:1;for(let T=0;T<L;T++){const G=Ts(t.lobes),I=m.find(z=>!z.active);if(!G||!I)break;const M=G.getPointAt(.6).distanceTo(Z);I.launch(G,T*.7,2.4*R.clamp(34/M,.85,1.15),Lt.opacity)}}for(const S of m)S.update(x);let g=0,w=null,d=!1;for(const S of p)S.update(x,o,r,a),(S.phase==="tug"||S.phase==="ride")&&(d=!0),S.phase==="rest"&&(g++,(!w||S.landedAt<w.landedAt)&&(w=S));g>me.maxResting&&(w==null||w.fadeOut()),o.carrying=d}),$.jsxs($.Fragment,{children:[m.map((f,h)=>$.jsx("primitive",{object:f.mesh},`streak${h}`)),p.map((f,h)=>$.jsx("primitive",{object:f.mesh},`leaf${h}`))]})},Rs=()=>{const t=H(s=>s.gl),o=H(s=>s.scene),a=H(s=>s.camera),e=H(s=>s.size.width),n=H(s=>s.size.height),i=H(s=>s.viewport.dpr),r=D.useMemo(()=>{const s=new Jt(1,1,{depthTexture:new va(1,1)}),l=new Jt(1,1,{depthBuffer:!1}),u=ds();u.uniforms.tColor.value=s.texture,u.uniforms.tDepth.value=s.depthTexture,u.uniforms.uWeight.value=We.weight,u.uniforms.uThreshold.value.set(...We.threshold),u.uniforms.uFade.value.set(...We.fade),u.uniforms.uClumpLine.value=We.clumpLine,u.uniforms.uClumpShadow.value=We.clumpShadow,u.uniforms.uClumpReach.value=We.clumpShadowWidth;const m=ms();m.uniforms.tDiffuse.value=l.texture;const v=new ht;v.setAttribute("position",new be([-1,-1,0,3,-1,0,-1,3,0],3)),v.setAttribute("uv",new be([0,0,2,0,0,2],2));const p=new mo(v,u);p.frustumCulled=!1;const f=new Ja;return f.add(p),{painted:s,inked:l,ink:u,smooth:m,geometry:v,quad:p,post:f,camera:new Et(-1,1,1,-1,0,1)}},[]);return D.useEffect(()=>()=>{var s;(s=r.painted.depthTexture)==null||s.dispose(),r.painted.dispose(),r.inked.dispose(),r.ink.dispose(),r.smooth.dispose(),r.geometry.dispose()},[r]),D.useLayoutEffect(()=>{const s=Math.max(1,Math.round(e*i)),l=Math.max(1,Math.round(n*i));r.painted.setSize(s,l),r.inked.setSize(s,l),r.ink.uniforms.uRes.value.set(s,l),r.ink.uniforms.uDpr.value=i,r.smooth.uniforms.resolution.value.set(1/s,1/l)},[r,e,n,i]),pe(()=>{r.ink.uniforms.uNear.value=a.near,r.ink.uniforms.uFar.value=a.far,t.setRenderTarget(r.painted),t.render(o,a),r.quad.material=r.ink,t.setRenderTarget(r.inked),t.render(r.post,r.camera),r.quad.material=r.smooth,t.setRenderTarget(null),t.render(r.post,r.camera)},1),null},So=new y().subVectors(fo,Z),Cs=So.length();So.normalize();const Fs=t=>{const o=1-R.smoothstep(t,.6,1.6),a=fo.clone().lerp(new y(...J.narrowTarget),o),e=a.clone().addScaledVector(So,-Cs*(1+(J.drawBack-1)*o)),n=1-R.smoothstep(t,...J.phone.aspect),i=new y(...J.phone.target),r=new y(...J.phone.position).sub(i).multiplyScalar(Math.max(1,J.phone.framedFor/t)).add(i);return a.lerp(i,n),e.lerp(r,n),e.y=Math.max(e.y,ue(e.x,e.z)+J.minEyeHeight),{position:e,target:a,phone:n}},je=new y(...re.crownCentre),Ke=re.crownRadii[0]+re.lobeRadius[1],Xt={fill:.62,minBack:.12,maxFov:50},oa={stiffness:170,damping:28},aa=.001,Qe=t=>Math.tan(R.degToRad(t)/2),na=t=>[t.position.x,t.position.y,t.position.z,t.fov*.2,t.shift*10,t.lift*10],sa=(t,o)=>{const a=na(t);return na(o).map((e,n)=>e-a[n])},La=(t,o)=>{const a=(t.x-Pe.apex.x)*q.x+(t.z-Pe.apex.z)*q.z,e=o.x*q.x+o.z*q.z;return e>.001?Math.max(0,(a-3)/e):0},te=new kt,co=new y(0,ue(0,0),0),_s=2.5,Os=1.1,Is=18,Ns=(t,o,a)=>{if(a>=1)return t;const e=t.target.clone().sub(t.position).normalize(),n=t.position.clone(),i=Xt.fill*a*o,r=n.distanceTo(je),s=Math.min(Math.max(r*Xt.minBack,Ke/(i*Qe(t.fov))-r),La(n,e));n.addScaledVector(e,-s),n.y=Math.max(n.y,ue(n.x,n.z)+J.minEyeHeight);const l=n.distanceTo(je),u=Ke/(l*Qe(t.fov))>i?Math.min(Xt.maxFov,R.radToDeg(2*Math.atan(Ke/(l*i)))):t.fov;te.fov=u,te.aspect=o,te.filmOffset=0,te.position.copy(n),te.lookAt(t.target),te.updateMatrixWorld(),te.updateProjectionMatrix();const m=je.clone().project(te).x,v=-(a-1-m)*Qe(u)*o*te.getFilmWidth();return{position:n,target:t.target.clone(),fov:u,shift:v,lift:0}},js=58,Gs=(t,o,a)=>{const e=t.target.clone().sub(t.position).normalize(),n=t.position.clone(),i=a.width*o,r=n.distanceTo(je),s=Math.max(-.4*r,Math.min(Ke/(i*Qe(t.fov))-r,La(n,e)));n.addScaledVector(e,-s),n.y=Math.max(n.y,ue(n.x,n.z)+J.minEyeHeight);const l=n.distanceTo(je),u=Ke/(l*Qe(t.fov))>i?Math.min(js,R.radToDeg(2*Math.atan(Ke/(l*i)))):t.fov;te.fov=u,te.aspect=o,te.filmOffset=0,te.position.copy(n),te.lookAt(t.target),te.updateMatrixWorld(),te.updateProjectionMatrix();const m=je.clone().project(te).x,v=co.clone().project(te).y,p=-(2*a.centre-1-m)*Qe(u)*o*te.getFilmWidth(),f=(1-2*a.foot-v)/2;return{position:n,target:t.target.clone(),fov:u,shift:p,lift:f}},Zt=t=>({position:t.position.clone(),target:t.target.clone(),fov:t.fov,shift:t.shift,lift:t.lift}),Us=(t,o,a,e)=>{t.position.lerpVectors(o.position,a.position,e),t.target.lerpVectors(o.target,a.target,e),t.fov=R.lerp(o.fov,a.fov,e),t.shift=R.lerp(o.shift,a.shift,e),t.lift=R.lerp(o.lift,a.lift,e)},Ea=(t,o)=>{if(Math.abs(o)<1e-6){t.view&&(t.view.enabled=!1);return}t.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:o,width:1,height:1}},ia=(t,o)=>{t.position.copy(o.position),t.lookAt(o.target),t.fov=o.fov,t.filmOffset=o.shift,Ea(t,o.lift),t.updateProjectionMatrix()},Ot=()=>{var t;return((t=window.matchMedia)==null?void 0:t.call(window,"(prefers-reduced-motion: reduce)").matches)??!1},Ws=({free:t,fov:o,clear:a,place:e,motion:n})=>{const i=H(h=>h.camera),r=H(h=>h.size.width),s=H(h=>h.size.height),l=r/s,u=D.useMemo(()=>Fs(l),[l]),m=D.useMemo(()=>({position:u.position,target:u.target,fov:R.lerp(o,J.phone.fov,u.phone),shift:0,lift:0}),[u,o]),v=D.useMemo(()=>e?Gs(m,l,e):Ns(m,l,a),[m,l,a,e]),p=D.useRef({now:null,from:null,to:null,p:0,v:0,size:""});D.useLayoutEffect(()=>{const h=p.current,x=`${r}x${s}`;if(i.near=.5,i.far=1500,i.aspect=l,!h.now||x!==h.size||t||Ot())h.now=Zt(v),h.from=null,h.v=0;else{let g=0;if(h.from&&h.to&&h.v){const w=sa(h.from,h.to),d=sa(h.now,v),S=d.reduce((E,L)=>E+L*L,0);S>1e-9&&(g=h.v*w.reduce((E,L,T)=>E+L*d[T],0)/S)}h.from=Zt(h.now),h.to=Zt(v),h.p=0,h.v=g}h.size=x,n.moving=!!h.from,t?(i.fov=m.fov,i.filmOffset=0,Ea(i,0),i.updateProjectionMatrix()):ia(i,h.now)},[i,r,s,l,m,v,t,n]),pe((h,x)=>{if(t){const S=ue(i.position.x,i.position.z)+J.minEyeHeight;i.position.y<S&&(i.position.y=S);return}const g=p.current;if(!g.from||!g.now)return;const w=Math.min(x,1/20);for(let S=0;S<w;S+=1/120){const E=Math.min(.008333333333333333,w-S);g.v+=(oa.stiffness*(1-g.p)-oa.damping*g.v)*E,g.p+=g.v*E}const d=Math.abs(1-g.p)<aa&&Math.abs(g.v)<aa;Us(g.now,g.from,v,d?1:g.p),d&&(g.from=null,g.to=null,g.v=0,n.moving=!1),ia(i,g.now)},-2);const f=D.useMemo(()=>{const h=u.position.clone().sub(u.target),x=Math.atan2(h.x,h.z),g=Math.acos(h.y/h.length()),w=R.degToRad;return{azimuth:[x-w(J.freeTurn),x+w(J.freeTurn)],polar:[g-w(J.freeTilt),Math.min(Math.PI/2+.02,g+w(J.freeTilt))],distance:[h.length()*J.freeReach[0],h.length()*J.freeReach[1]]}},[u]);return t?$.jsx(fn,{makeDefault:!0,target:u.target,enableDamping:!0,enablePan:!1,dampingFactor:.08,minAzimuthAngle:f.azimuth[0],maxAzimuthAngle:f.azimuth[1],minPolarAngle:f.polar[0],maxPolarAngle:f.polar[1],minDistance:f.distance[0],maxDistance:f.distance[1]}):null},Bs=({wind:t,stars:o,motion:a,settling:e,drawn:n,paused:i,wake:r})=>{const s=H(u=>u.frameloop);D.useEffect(()=>{if(s!=="never")return;let u=0,m=-1/0;const v=()=>a.moving||e.season||e.dusk||e.calm||e.clouds,p=f=>{i&&n.frames>=2&&!v()||(u=requestAnimationFrame(p),!(f-m<1e3/(t.carrying||a.moving||o.falling?Po.full:Po.calm)-2)&&(m=f,Co(f/1e3)))};return u=requestAnimationFrame(p),()=>cancelAnimationFrame(u)},[t,o,a,e,n,i,s,r]);const l=H(u=>u.size);return D.useEffect(()=>{if(!i||s!=="never"||n.frames<2)return;const u=requestAnimationFrame(m=>Co(m/1e3));return()=>cancelAnimationFrame(u)},[l,i,s,n]),null},At=new y,Te=new y,Kt=new y,Tt=new y,ra=new y,Qt=new B,Ve=new B,$e=new B,zt=new B,la=new B,Hs=(t,o,a)=>{zt.subVectors(a,o);const e=R.clamp(zt.dot(la.subVectors(t,o))/Math.max(zt.lengthSq(),1e-6),0,1);return la.copy(o).addScaledVector(zt,e).distanceTo(t)},Vs=.05,$s=1.2,Ys=.4,qs=.8,Xs=(t,o,a)=>{pe((e,n)=>{t.update(Math.min(n,1/20)),a.uTime.value=t.time,a.uGust.value=t.level;for(let i=0;i<o.lobes.length;i++){const r=o.lobes[i];xo(r.centre,t.time,t.level,At).add(r.centre),a.uLobes.value[i].set(At.x,At.y,At.z,r.radius)}},-1)},Zs=(t,o,a)=>{const e=D.useMemo(()=>{const n=ua[o],i=[],r=(s,l)=>l.forEach((u,m)=>i.push([s[m],X(u)]));return r(t.uLeaf.value,n.leaf),r(t.uLeafAlt.value,n.leafAlt),r(t.uGrass.value,n.grass),r([t.uGrassPatch.value],[n.grassPatch]),r(t.uGrove.value,n.grove),{pairs:i,settled:!1}},[t,o]);D.useLayoutEffect(()=>{a.season=!0},[e,a]),pe((n,i)=>{if(e.settled)return void(a.season=!1);const r=1-Math.exp(-Math.min(i,1/20)*2.2);let s=0;for(const[l,u]of e.pairs)l.lerp(u,r),s=Math.max(s,l.distanceToSquared(u));if(s<1e-7){for(const[l,u]of e.pairs)l.copy(u);e.settled=!0,a.season=!1}})},Ks=(t,o,a)=>{const e=D.useRef(t.uDusk.value);D.useLayoutEffect(()=>{a.dusk=e.current!==(o?1:0)},[o,a]),pe((n,i)=>{const r=o?1:0;if(e.current===r)return void(a.dusk=!1);const s=Math.min(i,1/20)/ce.turn;e.current=r>e.current?Math.min(r,e.current+s):Math.max(r,e.current-s),t.uDusk.value=R.smoothstep(e.current,0,1),a.dusk=e.current!==r})},ca={still:1.1,stir:1.4},Qs=(t,o,a)=>{const e=D.useRef(t.uCalm.value);D.useLayoutEffect(()=>{a.calm=e.current!==(o?1:0)},[o,a]),pe((n,i)=>{const r=o?1:0;if(e.current===r)return void(a.calm=!1);const s=Math.min(i,1/20)/(o?ca.still:ca.stir);e.current=Ot()?r:r>e.current?Math.min(r,e.current+s):Math.max(r,e.current-s),t.uCalm.value=R.smoothstep(e.current,0,1),a.calm=e.current!==r})},Js=({season:t,dusk:o=!1,freeCamera:a=!1,fov:e=J.fov,clear:n=1,place:i=null,still:r=!1,calm:s=!1,paused:l=!1,onReady:u,handle:m})=>{const v=H(M=>M.camera),p=H(M=>M.gl),f=H(M=>M.get),h=D.useRef(t).current,x=D.useRef(o).current,g=D.useRef(s).current,w=D.useRef(r).current,d=D.useMemo(()=>{const M=An(),z=Hn(),_=Nn(),U=En(),W=Fn(),K=qn(),O=Jn(h,x);O.uCalm.value=g?1:0;const A=O.uCastSun.value,C=ee=>ee.clone().addScaledVector(A,-ee.y/A.y),F=C(M.lobes.reduce((ee,ge)=>ee.add(ge.centre),new y).divideScalar(M.lobes.length)),N=Math.max(...M.lobes.map(ee=>{const ge=C(ee.centre);return Math.hypot(ge.x-F.x,ge.z-F.z)+ee.radius/A.y})),V=new en(new tn(1,1),os(O),M.lobes.length),Y=new on;M.lobes.forEach((ee,ge)=>{const Se=ee.radius*.66;V.setMatrixAt(ge,Y.makeScale(Se,Se*.82,Se).setPosition(ee.centre))}),V.frustumCulled=!1;const de=gn(),se=_n(),ie=Io(xa,yn),oe=Io(xn,wn),Q=cs(O),xe=[de,ie,oe].map(ee=>ee.getAttribute("position").array);return{model:M,atlas:z,tuftAtlas:_,daisyAtlas:U,groveAtlas:W,puffAtlas:K,cores:V,uniforms:O,drawn:{frames:0},motion:{moving:!1},settling:{season:!1,dusk:!1,calm:!1,clouds:!1},wind:new Kn(Math.random),stars:new Ss(Q.uniforms,[...xe,On(se)],M.lobes),geometry:{ground:de,tufts:jn(),daisies:Rn(),grove:se,clouds:Xn(),nearRidge:ie,farRidge:oe,sky:new an(600,48,24)},material:{leaves:ts(O,z),wood:ns(O),ground:ss(O,F,N+.5),tufts:is(O,_,F,N+.5),daisies:rs(O,U,F,N+.5),grove:ls(O,W),clouds:us(O,K),nearRidge:$o(O,le.ridgeNear,.42),farRidge:$o(O,le.ridgeFar,.55),sky:Q}}},[h,x,g]);D.useLayoutEffect(()=>{w&&(d.material.clouds.uniforms.uThin.value=1)},[d,w]),D.useEffect(()=>()=>{d.model.wood.dispose(),d.model.leaves.dispose(),d.atlas.dispose(),d.tuftAtlas.dispose(),d.daisyAtlas.dispose(),d.groveAtlas.dispose(),d.puffAtlas.dispose(),d.cores.geometry.dispose(),d.cores.dispose(),d.cores.material.dispose(),Object.values(d.geometry).forEach(M=>M.dispose()),Object.values(d.material).forEach(M=>M.dispose())},[d]),D.useEffect(()=>{p.setClearColor(le.skyHorizon)},[p]),D.useEffect(()=>{if(!m)return;const{wind:M}=d;return m.current={gust:()=>M.trigger(),shootingStar:()=>d.stars.launch(f().camera),nextGust:()=>M.blowing?0:Math.max(0,M.nextAt-M.time),view:()=>{const{camera:z,controls:_}=f(),U=(_==null?void 0:_.target)??null;return{position:z.position,target:U,fov:z.fov}},frames:()=>d.drawn.frames,sky:(z,_)=>{const{camera:U,gl:W}=f(),K=W.domElement.getBoundingClientRect();return Te.copy(io(z,_)).project(U),{x:K.left+(Te.x+1)/2*K.width,y:K.top+(1-Te.y)/2*K.height}},clouds:(z=M.time)=>{const{camera:_,gl:U}=f(),W=U.domElement.getBoundingClientRect(),K=new y().setFromMatrixColumn(_.matrixWorld,0).setY(0).normalize(),O=A=>(Te.copy(A).project(_),{x:W.left+(Te.x+1)/2*W.width,y:W.top+(1-Te.y)/2*W.height});return ro.map(A=>{const C=Zn(A.centre,z),F=O(C.clone().addScaledVector(K,A.left).setY(C.y+A.top)),N=O(C.clone().addScaledVector(K,A.right).setY(C.y+A.bottom));return{left:Math.min(F.x,N.x),top:Math.min(F.y,N.y),right:Math.max(F.x,N.x),bottom:Math.max(F.y,N.y)}})},treeAt:(z,_)=>{const{camera:U,gl:W}=f(),K=W.domElement.getBoundingClientRect(),O=(C,F)=>(Te.copy(C).project(U),F.set(K.left+(Te.x+1)/2*K.width,K.top+(1-Te.y)/2*K.height),Te.z<1);Qt.set(z,_),ra.setFromMatrixColumn(U.matrixWorld,0);for(let C=0;C<d.model.lobes.length;C++){const F=d.uniforms.uLobes.value[C];if(Kt.set(F.x,F.y,F.z),!!O(Kt,Ve)&&(Tt.copy(Kt).addScaledVector(ra,F.w*Os),O(Tt,$e),Qt.distanceTo(Ve)<=Ve.distanceTo($e)))return!0}Tt.set(re.trunkRadius*_s,0,0).add(co),O(co,Ve),O(Tt,$e);const A=Math.max(Is,Ve.distanceTo($e));return O(je,$e),Hs(Qt,Ve,$e)<=A}},()=>{m.current=null}},[m,d,f]),Xs(d.wind,d.model,d.uniforms),Zs(d.uniforms,t,d.settling),Ks(d.uniforms,o,d.settling),Qs(d.uniforms,s,d.settling),D.useEffect(()=>{d.wind.held=r},[d,r]);const S=D.useRef(r);S.current=r,pe((M,z)=>{const _=d.material.daisies.uniforms.uSwayShare,U=S.current?Vs:1;if(_.value===U)return;const W=Math.min(z,1/20)*(U<_.value?Ys:qs);_.value=U<_.value?Math.max(U,_.value-W):Math.min(U,_.value+W)});const E=D.useRef(u);E.current=u;const L=D.useRef(!1);pe(()=>{var M;L.current||d.drawn.frames<2||(L.current=!0,(M=E.current)==null||M.call(E))},2);const T=D.useRef(null);pe(()=>{var M;(M=T.current)==null||M.position.copy(v.position),d.drawn.frames++}),D.useLayoutEffect(()=>{d.settling.clouds=d.material.clouds.uniforms.uThin.value!==(r?1:0)},[d,r]),pe((M,z)=>{const _=d.material.clouds.uniforms.uThin,U=S.current?1:0;if(_.value===U)return void(d.settling.clouds=!1);if(Ot())_.value=U;else{const W=Math.min(z,.05)/$s;_.value=U>_.value?Math.min(U,_.value+W):Math.max(U,_.value-W)}d.settling.clouds=_.value!==U});const G=D.useRef(null);pe((M,z)=>{const _=d.uniforms.uDusk.value;G.current&&(G.current.visible=_<1&&d.material.clouds.uniforms.uThin.value<1),d.stars.update(Math.min(z,1/10),v,_===1,!S.current&&!d.motion.moving&&!Ot())});const I=D.useRef(null);return pe(()=>{I.current&&(I.current.visible=d.uniforms.uCalm.value<1)}),$.jsxs($.Fragment,{children:[$.jsx(Bs,{wind:d.wind,stars:d.stars,motion:d.motion,settling:d.settling,drawn:d.drawn,paused:l,wake:`${t}:${o}:${s}:${r}`}),$.jsx(Ws,{free:a,fov:e,clear:n,place:i,motion:d.motion}),$.jsx("mesh",{ref:T,geometry:d.geometry.sky,material:d.material.sky,renderOrder:1,frustumCulled:!1}),$.jsx("mesh",{ref:G,geometry:d.geometry.clouds,material:d.material.clouds}),$.jsx("mesh",{geometry:d.geometry.farRidge,material:d.material.farRidge}),$.jsx("mesh",{geometry:d.geometry.nearRidge,material:d.material.nearRidge}),$.jsx("mesh",{geometry:d.geometry.ground,material:d.material.ground}),$.jsx("mesh",{geometry:d.geometry.grove,material:d.material.grove}),$.jsx("mesh",{geometry:d.geometry.tufts,material:d.material.tufts}),$.jsx("mesh",{geometry:d.geometry.daisies,material:d.material.daisies}),$.jsx("mesh",{geometry:d.model.wood,material:d.material.wood}),$.jsx("primitive",{object:d.cores}),$.jsx("mesh",{geometry:d.model.leaves,material:d.material.leaves}),$.jsx("group",{ref:I,children:$.jsx(Ps,{model:d.model,wind:d.wind,uniforms:d.uniforms,atlas:d.atlas})}),$.jsx(Rs,{})]})},ni=t=>$.jsx(nn,{flat:!0,frameloop:"never",dpr:[1,1.5],gl:{antialias:!1,depth:!1,stencil:!1,powerPreference:"default"},style:{position:"absolute",inset:0},children:$.jsx(Js,{...t})});export{ni as default};
