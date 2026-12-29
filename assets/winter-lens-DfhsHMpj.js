import"./modulepreload-polyfill-B5Qt9EMX.js";import{a as Ie,J as N,w as H,o as qe,n as Ae,D as Le,k as Oe,G as je,m as Ne,q as ee,I as He,l as Xe,L as Ye,V as $,T as Re,c as _e,z as Ze,y as Je,A as Ve,x as Ke,v as Qe,i as $e,u as O,e as pe,h as le,C as et,S as Fe,r as tt,j as ot,g as be,B as nt,d as Te,b as me,F as U,s as De,f as at,R as st,H as rt,E as it,K as ct,P as lt,t as Me,p as ft,W as dt,M as ht}from"./three.module-BH6XzbQ7.js";const X=new N;function _(o,e,r,n,a,t){const s=2*Math.PI*a/4,c=Math.max(t-2*a,0),l=Math.PI/4;X.copy(e),X[n]=0,X.normalize();const i=.5*s/(s+c),d=1-X.angleTo(o)/l;return Math.sign(X[r])===1?d*i:c/(s+c)+i+i*(1-d)}class ve extends Ie{constructor(e=1,r=1,n=1,a=2,t=.1){const s=a*2+1;if(t=Math.min(e/2,r/2,n/2,t),super(1,1,1,s,s,s),this.type="RoundedBoxGeometry",this.parameters={width:e,height:r,depth:n,segments:a,radius:t},s===1)return;const c=this.toNonIndexed();this.index=null,this.attributes.position=c.attributes.position,this.attributes.normal=c.attributes.normal,this.attributes.uv=c.attributes.uv;const l=new N,i=new N,d=new N(e,r,n).divideScalar(2).subScalar(t),f=this.attributes.position.array,m=this.attributes.normal.array,u=this.attributes.uv.array,g=f.length/6,h=new N,v=.5/s;for(let p=0,w=0;p<f.length;p+=3,w+=2)switch(l.fromArray(f,p),i.copy(l),i.x-=Math.sign(i.x)*v,i.y-=Math.sign(i.y)*v,i.z-=Math.sign(i.z)*v,i.normalize(),f[p+0]=d.x*Math.sign(l.x)+i.x*t,f[p+1]=d.y*Math.sign(l.y)+i.y*t,f[p+2]=d.z*Math.sign(l.z)+i.z*t,m[p+0]=i.x,m[p+1]=i.y,m[p+2]=i.z,Math.floor(p/g)){case 0:h.set(1,0,0),u[w+0]=_(h,i,"z","y",t,n),u[w+1]=1-_(h,i,"y","z",t,r);break;case 1:h.set(-1,0,0),u[w+0]=1-_(h,i,"z","y",t,n),u[w+1]=1-_(h,i,"y","z",t,r);break;case 2:h.set(0,1,0),u[w+0]=1-_(h,i,"x","z",t,e),u[w+1]=_(h,i,"z","x",t,n);break;case 3:h.set(0,-1,0),u[w+0]=1-_(h,i,"x","z",t,e),u[w+1]=1-_(h,i,"z","x",t,n);break;case 4:h.set(0,0,1),u[w+0]=1-_(h,i,"x","y",t,e),u[w+1]=1-_(h,i,"y","x",t,r);break;case 5:h.set(0,0,-1),u[w+0]=_(h,i,"x","y",t,e),u[w+1]=1-_(h,i,"y","x",t,r);break}}static fromJSON(e){return new ve(e.width,e.height,e.depth,e.segments,e.radius)}}const L=Math.PI*2,T=(o,e,r)=>new N(o,e,r);let Se=12027;const z=()=>(Se=Math.imul(Se,1664525)+1013904223>>>0)/4294967296;function xe(o,e,r=0,n=0,a=0){return e.position.set(r,n,a),o.add(e),e}const A=(...o)=>xe(o[0],new je,...o.slice(1)),M=(o,e=.44,r=0,n={})=>new qe({color:o,roughness:e,metalness:r,...n}),ge=o=>new Ae({color:o}),E=M(16186111,.24,.1),P=M(16759630,.21,.76),se=M(12126752,.29,.12),G=M(1055797,.31,.52),j=M(15135999,.78);ge(16775647);const q=M(15274540,.82);function b(o,e,r,...n){const a=new Ne(e,r);return a.castShadow=a.receiveShadow=r.isMeshStandardMaterial,xe(o,a,...n)}const ut=new H(1,40,28),pt=new H(1,14,10);function y(o,e,r,n,a,t,s=t,c=t){const l=b(o,t<.19?pt:ut,e,r,n,a);return l.scale.set(t,s,c),l}function C(o,e,r,n,a,t,s,c,l=.055,i=4){return b(o,new ve(t,s,c,i,l),e,r,n,a)}function D(o,e,r,n,a){const t=b(o,new Re(n,a,12,112),e,0,r,0);return t.rotation.x=Math.PI/2,t}function ze(o,e,r){return b(o,new Ye(r.map(n=>new $(...n)),112),e)}function te(o,e,r,n,a=32){const t=new _e(r.map(s=>T(...s)));return b(o,new Ze(t,a,n,9),e)}function mt(o,e,r,n,a){const t=new Qe;for(let l=0;l<10;l++){const i=l*Math.PI/5,d=l%2?.51:1;t[l?"lineTo":"moveTo"](Math.sin(i)*d,Math.cos(i)*d)}t.closePath();const s=new $e(t,{depth:.23,bevelThickness:.14,bevelSize:.11,bevelSegments:6});s.translate(0,0,-.115);const c=b(o,s,M(16763468,.23,.55,{emissive:10503941}),e,r,n);return c.scale.setScalar(a),c}function vt(){const o=new Uint8Array(65536);for(let r=0;r<128*128;r++){const n=((r%128-63.5)**2+(Math.floor(r/128)-63.5)**2)/4096,a=Math.max(0,Math.exp(-n*5)-.007);o.set([255,255,255,Math.round(255*a)],r*4)}const e=new Le(o,128,128);return e.magFilter=Oe,e.needsUpdate=!0,e}const Ee=vt();function re(o,e,r,n,a,t,s=.55){const c=new Je({map:Ee,color:t,transparent:!0,opacity:s,blending:Ve,depthWrite:!1}),l=xe(o,new Ke(c),e,r,n);return l.scale.set(a,a,1),l.renderOrder=3,l}function oe(o,e,r,n,a,t,s=.55){const c=new Ae({map:Ee,transparent:!0,opacity:s,color:2110555,depthWrite:!1}),l=b(o,new ee(a,t),c,e,r,n);return l.rotation.x=-Math.PI/2,l}function Ge(o){const e=new Map;o.updateMatrixWorld(!0),o.traverse(n=>{if(!n.isMesh||n.material.transparent)return;const a=n.geometry.id+":"+n.material.id;e.has(a)||e.set(a,[]),e.get(a).push(n)});const r=o.matrixWorld.clone().invert();for(const n of e.values()){if(n.length<4)continue;const a=n[0],t=new He(a.geometry,a.material,n.length);t.castShadow=a.castShadow,t.receiveShadow=a.receiveShadow,n.forEach((s,c)=>{t.setMatrixAt(c,new Xe().multiplyMatrices(r,s.matrixWorld)),s.removeFromParent()}),o.add(t)}}function xt(o){function e(a,t,s){const c=new H(1,80,54),l=c.attributes.position;for(let i=0;i<l.count;i++){const d=g=>Math.sign(g)*Math.abs(g)**.66,f=d(l.getX(i)),m=d(l.getY(i)),u=.115*Math.exp(-f*f*15)*Math.max(-m,0)**3;l.setXYZ(i,a*f,t*m+u,s*d(l.getZ(i))-.39*f*f)}return c.computeVertexNormals(),c}b(o,e(1.034,.628,.31),E,0,0,.54),b(o,e(1.012,.588,.25),M(10268361,.18,.83),0,0,.665),b(o,e(.989,.563,.222),G,0,0,.71);const r=new O({vertexShader:`
    varying vec3 vN,vV;
    varying vec3 pos;
    void main(){
      vec4 mv=modelViewMatrix*vec4(position,1.);
      pos=position;
      vN=normalMatrix*normal;
      vV=-mv.xyz;
      gl_Position=projectionMatrix*mv;
    }`,fragmentShader:`
    varying vec3 vN,vV,pos;
    void main(){
      vec3 n=normalize(vN),v=normalize(vV);
      vec3 r=reflect(-v,n);
      float rim=1.-max(0.,dot(n,v));
      float a=clamp(r.y*.58+.46,0.,1.);
      vec3 c=mix(vec3(.021,.009,.061),vec3(.002,.021,.047),a);
      c+=vec3(.018,.19,.38)*pow(a,4.);
      c+=vec3(.22,.036,.19)*pow(1.-a,7.);
      float stripe=abs(r.y-.53+.27*r.x);
      c+=vec3(.24,.42,.68)*(1.-smoothstep(.128,.15,stripe))*(.5+.5*r.y);
      c+=vec3(.14,.41,.83)*pow(rim,1.31);
      c+=vec3(.7,.38,.16)*pow(max(dot(r,normalize(vec3(.95,.12,.17))),0.),12.);
      c+=vec3(.05,.46,.64)*exp(-9.*abs(pos.x+.88));
      c+=vec3(.014,.29,.26)*exp(-9.*length(vec2(abs(pos.x)-.35,pos.y)));
      c+=vec3(1.,.86,.8)*pow(max(dot(r,normalize(vec3(-.84,.35,.3))),0.),60.);
      c+=vec3(.5,.8,1.)*pow(rim,5.);
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});b(o,e(.956,.535,.214),r,0,0,.734);const n=ge(11403263);for(const a of[-1,1]){const t=[];for(let s=0;s<=20;s++){const c=s*Math.PI/20,l=a*.357+.137*Math.cos(c);t.push([l,.143*Math.sin(c)-.049,.975-.42*l*l])}te(o,n,t,.035);for(const s of[t[0],t[20]])y(o,n,...s,.035);C(o,G,a*1.019,.02,.08,.105,.29,.45,.05);for(const[s,c,l]of[[1.05,.268,P],[1.105,.223,G],[1.14,.186,E]]){const i=b(o,new pe(c,c,.073,48),l,a*s,.02,.02);i.rotation.z=Math.PI/2}y(o,n,a*1.18,.02,.02,.009,.053,.053)}}function gt(o){const e=A(o,0,.57,-.04);e.rotation.z=.085;const r=new _e([T(0,0,0),T(0,.27,0),T(-.095,.56,-.01),T(-.37,.78,0),T(-.76,.81,.04),T(-1.04,.68,.11),T(-1.24,.4,.19)]),n=58,a=80,t=new ee(1,1,a,n),s=t.attributes.position;for(let d=0;d<=n;d++){const f=d/n,m=r.getPoint(f),u=r.getTangent(f),g=.9*Math.pow(1-f,.96)+.03;for(let h=0;h<=a;h++){const v=h*L/a,p=g*(1+.018*Math.sin(v*7+f*15)+.025*Math.cos(v*4-f*5));s.setXYZ(d*(a+1)+h,m.x+u.y*p*Math.cos(v),m.y-u.x*p*Math.cos(v),m.z+.78*p*Math.sin(v))}}t.computeVertexNormals();const c=q.clone();c.side=le,b(e,t,c);const l=M(16775920,.91);for(let d=0;d<48;d++){const f=d/48*L,m=y(e,l,.93*Math.cos(f),.02,.76*Math.sin(f),.145,.191+z()*.024,.146);m.rotation.y=-f}const i=A(e,-1.23,.32,.19);y(i,l,0,0,0,.26);for(let d=0;d<105;d++){const f=1-2*d/105,m=Math.sqrt(1-f*f);y(i,l,.22*m*Math.cos(d*2.4),.22*f,.22*m*Math.sin(d*2.4),.043+z()*.03)}}function Pe(o,e,r,n,a){const t=A(o,e,r,n);t.rotation.z=a,y(t,q,0,.12,0,.195,.275,.185),y(t,q,.172,.074,.035,.113,.14,.12).rotation.z=-.43,y(t,j,0,-.08,0,.22,.11,.21);for(let s=0;s<14;s++)y(t,j,.165*Math.sin(s*L/14),-.075,.16*Math.cos(s*L/14),.061,.093,.062)}function wt(o){const e=A(o,-.907,.015,.38);e.rotation.y=.178;for(const t of[-1,1]){const s=A(e,t*.336,0,.02);s.rotation.y=t*.18,y(s,G,0,.4,0,.22,.39,.23),C(s,G,0,.125,.095,.572,.2,.79,.099),C(s,E,0,.25,.095,.59,.35,.8,.165),C(s,P,0,.24,.49,.185,.054,.03,.015),oe(s,0,.019,.1,1.53,1.72,.92)}C(e,E,0,.888,0,1.19,1.05,.984,.41,7),y(e,G,0,.493,0,.45,.161,.395),C(e,G,0,.829,.494,.4,.155,.06,.073),C(e,P,0,.829,.53,.321,.104,.04,.05);for(const t of[-1,1])y(e,G,t*.588,1.05,0,.221),y(e,P,t*.705,1.02,0,.125,.219,.205);y(e,E,-.844,1.225,.07,.205,.384,.209).rotation.z=.62,Pe(e,-1.023,1.54,.21,.45),y(e,E,.813,.889,.083,.192,.343,.215).rotation.z=.45,Pe(e,.943,.65,.235,-2.81);const r=A(e,0,1.314,0);y(r,q,0,0,0,.742,.195,.615);const n=A(r,.393,-.238,.516);n.rotation.z=.25,C(n,q,0,0,0,.26,.684,.159,.079);for(const t of[-.178,-.256])C(n,j,0,t,.003,.257,.038,.16,.017);for(let t=-2;t<3;t++)y(n,q,t*.046,-.335,0,.028,.075,.04);for(let t=0;t<51;t++){const s=t*L/51;y(r,t%17<2?j:q,.665*Math.cos(s),0,.538*Math.sin(s),.093,.165,.093)}const a=A(e,0,2.127,0);return a.rotation.z=-.088,C(a,E,0,0,0,2.014,1.54,1.55,.645,9),xt(a),gt(a),Ge(e),a}const yt=`<svg width="737" height="524" viewBox="0 0 737 524" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M116.277 519.023C111.066 523.023 5.06604 526.023 0.0660448 519.023C-4.93396 512.023 275.566 13.0233 296.603 6.02327C317.64 -0.976731 415.306 -2.97678 434.186 6.02327C453.066 15.0233 741.066 513.523 736.066 519.023C731.066 524.523 624.974 523.023 618.52 519.023C612.066 515.023 381.059 93.6953 366.062 92.8592C351.066 92.0232 121.487 515.023 116.277 519.023Z" fill="white"/>
<path d="M500.974 432.187C497.566 436.523 236.566 437.023 233.823 432.187C231.08 427.351 287.566 330.023 293.932 326.648C300.298 323.273 433.335 322.273 442.2 326.648C451.066 331.023 504.381 427.851 500.974 432.187Z" fill="white"/>
</svg>
`;function Ce(o,e,r,n,a,t,s){const l=t?[[.02,.15],[.68,.125],[.88,.134],[.933,.176],[.94,.214],[.91,.261],[.812,.33],[.68,.44],[.48,.61],[.273,.813],[.14,.977],[.09,1.04],[.001,1.08]]:[[.01,0],[.58,-.021],[.89,-.012],[.995,.05],[1,.104],[.94,.19],[.71,.365],[.4,.673],[.01,1.02]],i=new ee(1,1,96,l.length-1),d=i.attributes.position;for(let f=0;f<l.length;f++){const[m,u]=l[f];for(let g=0;g<=96;g++){const h=g*L/96,v=.5+.5*Math.sin(10*h+s),p=r*m*(1+m*.058*v),w=v*(.68+.32*Math.sin(3*h+s))*m**4;d.setXYZ(f*97+g,Math.sin(h)*p,e+n*u-(t?.245:.113)*w,-Math.cos(h)*p)}}i.computeVertexNormals(),b(o,i,a)}function bt(o){const e=A(o,.043,1.975,.995);te(e,P,[[0,.44,0],[0,.49,-.072],[0,.47,-.24],[0,.41,-.36]],.013),b(e,new Re(.051,.012,8,32),P,0,.427,0),b(e,new pe(.075,.104,.082,28),P,0,.357,0),D(e,P,.333,.097,.012);const r=new DOMParser().parseFromString(yt,"image/svg+xml").documentElement,[,,n,a]=r.getAttribute("viewBox").split(" ").map(Number),t=document.createElement("canvas");t.width=t.height=512;const s=t.getContext("2d");s.fillStyle="#ce0523",s.fillRect(0,0,512,512),s.translate(256,246),s.scale(382/n,382/n),s.translate(-n/2,-a/2),s.fillStyle="#fffbec";for(const u of r.querySelectorAll("path"))s.fill(new Path2D(u.getAttribute("d")));const c=new et(t);c.colorSpace=Fe;const l=M(16777215,.2,.24,{map:c,emissiveMap:c,emissive:7829367}),i=new H(.345,64,40),{normal:d,uv:f}=i.attributes;for(let u=0;u<f.count;u++)f.setXY(u,.5+.5*d.getX(u),.5+.5*d.getY(u));b(e,i,l).rotation.set(-.18,-.11,0)}function Mt(o){const e=A(o,1.074,0,-.43);e.scale.set(.93,.897,.93);const r=M(26454,.54,0,{side:le}),n=j.clone();n.side=le;const a=[P,M(15536936,.18,.42),M(765114,.19,.63)];y(e,M(7946793),0,.42,0,.255,.58,.255),oe(e,0,.027,0,3.54,2.4,.7);const t=M(11296788,.42,.55),s=ge(16773045),c=[];for(let i=0;i<5;i++){const d=1.275-.202*i,f=.52+i*.583,m=1.28-i*.055;Ce(e,f,d,m,r,!1,i*2.7),Ce(e,f+.087,d*.923,m-.078,n,!0,i*2.7);const u=[];for(let h=0;h<=80;h++){const v=h/80*L,p=d*(1.016+.021*Math.cos(v*4))+.012;u.push([p*Math.cos(v),f+.113+.088*Math.sin(v*4+i),p*Math.sin(v)])}te(e,t,u,.011,80);for(let h=0;h<80;h+=i>2?8:4){const[v,p,w]=u[h];y(e,s,v,p,w,.043),w>=-.28&&c.push(re(e,v,p,w+.03,.45,16751138,.84))}const g=10-i;for(let h=0;h<g;h++){if(h===1&&(i===2||i===3))continue;const v=(h+.33*i+.1)*L/g,p=Math.cos(v)*d,w=Math.sin(v)*d,k=f+.093+.088*Math.sin(v*4+i),V=.134-.012*i;y(e,P,p,k-.032,w,.039,.065,.039),y(e,a[(h+i*2)%3],p,k-V-.025,w,V)}}bt(e);const l=mt(e,0,4.164,0,.438);return re(e,0,4.164,.088,1.74,16757546,.53),re(e,0,4.164,.167,.71,16766310,.37),ke(e,0,4.145,.4,16753456,1.05,2.4),ke(e,-.88,1.78,.66,16750122,1.95,2.75),{topper:l,lights:c}}function ke(o,e,r,n,a,t,s){const c=new tt(a,t,s);c.position.set(e,r,n),o.add(c)}function ie(o,e,r,n,a,t,s){const c=A(o,e,0,r);c.rotation.y=a,c.scale.setScalar(n),C(c,t,0,.367,0,1,.743,.88,.065),C(c,t,0,.788,0,1.057,.195,.938,.045),C(c,s,0,.447,0,.179,.902,.95,.018),C(c,s,0,.447,0,1.066,.902,.164,.021);for(const l of[-1,1])te(c,s,[[0,.91,0],[.16*l,1.097,.03],[.33*l,1.07,0],[.29*l,.957,-.03],[0,.91,0]],.045);y(c,s,0,.962,0,.095),oe(c,0,.012,0,2.94,2.63,.93)}function St(o){const e=M(1265793,.16,.51),r=M(9623295,.2,.77),n=M(9297919,.19,.16,{emissive:1398137});ze(o,e,[[0,-.687],[2.109,-.687],[2.32,-.61],[2.42,-.49],[2.37,-.35],[2.369,-.226],[2.46,-.143],[2.45,-.08],[0,-.08]]),D(o,P,-.603,2.329,.039),D(o,n,-.54,2.37,.047),D(o,r,-.486,2.4,.02),D(o,P,-.229,2.407,.025),D(o,n,-.12,2.447,.101),D(o,r,-.144,2.534,.018),D(o,P,-.022,2.428,.034);const a=new pe(.029,.03,.225,8);for(let t=0;t<168;t++){const s=L*t/168;b(o,a,e,2.377*Math.sin(s),-.359,2.377*Math.cos(s)).rotation.y=s}ze(o,j,[[0,-.18],[2.271,-.18],[2.416,-.086],[2.436,-.039],[2.4,.003],[2.24,.006],[0,.006]]);for(let t=0;t<36;t++){const s=L*t/36,c=(.135+.11*z())*(1-.63*Math.max(Math.sin(s),0));y(o,j,2.18*Math.cos(s),-.021,2.18*Math.sin(s),.259,c,.237)}}function zt(o){const e=A(o);St(e);const r=Mt(e);ie(e,1.51,.85,.77,-.32,se,P),ie(e,.749,1.339,.597,.29,M(692118,.3,.2),P),ie(e,1.356,1.52,.451,-.129,E,se);for(let n=0;n<8;n++){const a=n*L/8+.221,t=1.93*Math.cos(a),s=1.93*Math.sin(a);t>0&&s>0||(y(e,n%2?P:se,t,.116,s,.127),oe(e,t,.018,s,.57,.53,.54))}return Ge(e),r}function Pt(){const r=new Uint16Array(131072);for(let a=0;a<128;a++)for(let t=0;t<256;t++){const s=t/256*L,c=(a/128-.5)*Math.PI,l=Math.sin(s)*Math.cos(c),i=Math.sin(c),d=Math.cos(s)*Math.cos(c),f=Math.max(0,i)*.72+.1,m=Math.abs(l+.59)<.14&&i>.08&&i<.84?3.2:0,u=d>.79&&i>-.24&&i<.38?4:0,g=Math.abs(d+.35)<.1&&l>.16?4.3:0,h=i>.886?2.45:0,v=[.62*f+m+u+g*.52+h,.8*f+m+u*.62+g*.83+h,f+m+u*.28+g+h];for(let p=0;p<4;p++)r[(a*256+t)*4+p]=at.toHalfFloat(v[p]??1)}const n=new Le(r,256,128,st,rt);return n.mapping=it,n.needsUpdate=!0,n}function Ct(o,e){o.environment=Pt(),o.environmentIntensity=.29,e.add(new ot(13755647,5866426,.54));const r=new be(16770758,1.58);r.position.set(-4,7,5),r.castShadow=!0,Object.assign(r.shadow.camera,{left:-4,right:4,bottom:-4,top:4,near:.5,far:18}),r.shadow.mapSize.set(1024,1024),r.shadow.normalBias=.018,r.shadow.bias=-36e-5,r.shadow.radius=3,e.add(r,r.target);const n=new be(8900351,1.68);n.position.set(1,4,-3),e.add(n,n.target)}const fe=`
  varying vec3 local;
  varying vec3 normalV;
  varying vec3 eye;
  void main(){
    local=position;
    normalV=normalMatrix*normal;
    vec4 mv=modelViewMatrix*vec4(position,1.);
    eye=-mv.xyz;
    gl_Position=projectionMatrix*mv;
  }`;function kt(o){const e=new O({vertexShader:fe,side:nt,depthWrite:!1,fragmentShader:`
    varying vec3 local;
    void main(){
      vec3 d=normalize(local);
      float x=atan(d.x,-d.z),y=d.y;
      float horizon=exp(-13.*abs(y+.065));
      float wash=exp(-3.9*x*x-10.*pow(abs(y-.067),2.));
      vec3 c=vec3(.001,.003,.018)+wash*vec3(.004,.023,.082)+horizon*vec3(.024,.11,.21);
      float h=y+.007-.038*sin(11.*x)+.041*sin(6.*x);
      float curtain=exp(-(h>0.?14.:47.)*abs(h))*(.5+.33*cos(x*12.)+.043*cos(x*91.));
      c+=vec3(.003,.094,.084)*curtain;
      c=mix(vec3(.002,.011,.043),c,smoothstep(-.19,-.011,y));
      gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`});b(o,new H(64,48,32),e,0,2,0).renderOrder=-10;for(let a=0;a<3;a++){const t=[],s=[],c=[];for(let d=0;d<92;d++){const f=-43+d*.95+z()*.94,m=-23+a*6-z()*3,u=(2.65+z()*3.05)*(.55+Math.min(1,Math.abs(f)/14)*.47),g=new Te([1458788,864597,532288][a]).multiplyScalar(.77+z()*.24),h=u*.38;t.push(f-h,-1,m,f+h,-1,m,f+h,u-.63,m,f-h,-1,m,f+h,u-.63,m,f-h,u-.63,m),c.push(-1,0,1,0,1,1,-1,0,1,1,-1,1);for(let v=0;v<6;v++)s.push(...g.toArray())}const l=new me;l.setAttribute("position",new U(t,3)),l.setAttribute("color",new U(s,3)),l.setAttribute("uv",new U(c,2));const i=new O({transparent:!0,depthWrite:!1,vertexColors:!0,vertexShader:`
        varying vec2 coord;
        varying vec3 tint;
        void main(){
          coord=uv;
          tint=color;
          gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
        }`,fragmentShader:`
        varying vec2 coord;
        varying vec3 tint;
        void main(){
          float y=coord.y;
          float hem=.78*(.955-y)+.054*sin(y*34.);
          float alpha=1.-smoothstep(hem-.093,hem+.093,abs(coord.x));
          alpha*=smoothstep(.0,.48,y)*(1.-smoothstep(.91,1.,y));
          gl_FragColor=vec4(tint,alpha*.89);
          #include <colorspace_fragment>
        }`});b(o,l,i).renderOrder=-6+a}const r=new O({vertexShader:fe,transparent:!0,depthWrite:!1,fragmentShader:`
    varying vec3 local;
    void main(){
      vec2 p=local.xy;
      float r=length(p);
      vec3 c=mix(vec3(.019,.084,.162),vec3(.002,.011,.043),smoothstep(2.,9.,r));
      c+=vec3(.046,.145,.2)*exp(-abs(r-2.56)*3.);
      c*=.14+.86*smoothstep(2.19,2.92,r);
      c+=vec3(.165,.094,.035)*exp(-pow(abs(p.x-.65),2.)*.5)*smoothstep(0.,5.,-p.y)*exp(-abs(p.y)*.21);
      float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
      c+=.002*(noise-.5);
      gl_FragColor=vec4(c,1.-smoothstep(5.,16.,r));
      #include <colorspace_fragment>
    }`}),n=b(o,new ee(36,36),r,0,-.685,0);n.rotation.x=-Math.PI/2,n.renderOrder=-2,At(o)}function At(o){const e=[],r=[];for(let s=0;s<80;s++){const c=(z()-.5)*53,l=.5+Math.sin(c*.48)*.55+z()**3*1.1;e.push(c,l,-9-z()*9),r.push(...new Te(s%4?16760420:8842751).toArray())}const n=new me;n.setAttribute("position",new U(e,3)),n.setAttribute("color",new U(r,3));const a=new O({transparent:!0,depthWrite:!1,vertexColors:!0,blending:Ve,vertexShader:`
      varying vec3 light;
      void main(){
        vec4 mv=modelViewMatrix*vec4(position,1.);
        gl_Position=projectionMatrix*mv;
        gl_PointSize=(33.+18.*cos(position.x*7.))*projectionMatrix[1][1]*.32;
        light=color*(.21+.18*sin(position.z*9.));
      }`,fragmentShader:`
      varying vec3 light;
      void main(){
        float r=2.*length(gl_PointCoord-.5);
        float soft=.4*exp(-5.*r*r);
        float disc=1.-smoothstep(.19,.32,r);
        gl_FragColor=vec4(light,soft+disc*.85);
        #include <colorspace_fragment>
      }`}),t=new De(n,a);t.renderOrder=-3,o.add(t)}function Lt(o){const e=new me,r=[],n=[],a=[];for(let l=0;l<1440;l++){const i=l<300,d=i?z()*5.88-2.94:z()*29-21,f=i?z()*5.88-2.94:z()*35-17.5;i&&Math.hypot(f,d)>2.94||!i&&Math.hypot(f,d)<3.22||(r.push(f,z(),d),n.push(.034+.06*z()),a.push((.35+z()**3)*(.99+Math.max(0,-d)*.065)))}e.setAttribute("position",new U(r,3)),e.setAttribute("speed",new U(n,1)),e.setAttribute("size",new U(a,1));const t={time:{value:0},pixelHeight:{value:900}},s=new O({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
    uniform float time,pixelHeight;
    attribute float speed,size;
    varying float alpha, blur;
    void main(){
      vec3 p=position;
      float phase=fract(p.y-time*speed);
      bool inner=length(p.xz)<3.;
      float span=inner?sqrt(max(0.,8.81-dot(p.xz,p.xz))):8.;
      p.x+=sin(time*1.35+p.z*10.+p.y*190.)*(inner?.081:.31);
      p.y=1.84+span*(2.*phase-1.);
      vec4 mv=modelViewMatrix*vec4(p,1.);
      gl_Position=projectionMatrix*mv;
      blur=clamp(abs(mv.z+12.)*.084,0.,1.);
      alpha=(1.-blur*.64)*smoothstep(.0,.11,min(phase,1.-phase));
      gl_PointSize=clamp(size*pixelHeight*.006*(1.+blur*3.)*12./max(2.,-mv.z),1.,57.);
    }`,fragmentShader:`
    varying float alpha, blur;
    void main(){
      float d=2.*length(gl_PointCoord-.5);
      float f=mix(1.-smoothstep(.3,1.,d),exp(-3.5*d*d),blur);
      gl_FragColor=vec4(.8,.937,1.,alpha*f);
      #include <colorspace_fragment>
    }`}),c=new De(e,s);return c.frustumCulled=!1,c.renderOrder=5,o.add(c),{...t,flakes:c}}function Rt(o,e){const r=new O({vertexShader:fe,transparent:!0,depthWrite:!1,uniforms:{frame:{value:e},size:{value:new $},immersive:{value:!1}},fragmentShader:`
    uniform sampler2D frame;
    uniform vec2 size;
    uniform bool immersive;
    varying vec3 normalV,eye,local;
    float band(float u,float w,float soft){return 1.-smoothstep(w,w+soft,abs(u));}
    float panel(vec2 p,vec2 halfSize,float radius){
      vec2 d=abs(p)-halfSize+radius;
      return 1.-smoothstep(radius-.024,radius+.025,length(max(d,0.))+min(max(d.x,d.y),0.));
    }
    void main(){
      vec3 n=normalize(normalV),v=normalize(eye);
      vec3 r=reflect(-v,n);
      float f=1.-clamp(dot(n,v),0.,1.);
      float fr=pow(f,2.8);
      float a=atan(r.x,r.z)+.09*sin(r.y*5.);
      vec2 p=vec2(a,asin(clamp(r.y,-1.,1.)));
      float softbox=panel(p-vec2(-1.28,.75),vec2(.42,.092),.082);
      softbox+=.5*panel(p-vec2(-1.28,.9),vec2(.41,.026),.025);
      softbox+=.46*panel(p-vec2(1.75,.28),vec2(.058,.54),.055);
      float line=band(a+1.904,.024,.047)*band(p.y-.05,.5,.21);
      float rim=band(f-.662,.007,.034)+.52*band(f-.81,.004,.015);
      vec3 shine=vec3(.35,.76,1.)*fr*.79;
      shine+=vec3(.65,.93,1.)*rim*(.23+.14*sin(9.*n.x+7.*n.y));
      shine+=vec3(.42,.77,1.)*(line*.37+softbox*.29);
      shine+=pow(max(0.,dot(r,normalize(vec3(.6,.81,.24)))),22.)*vec3(.24,.124,.044);
      shine+=vec3(.024,.068,.11)*band(a+1.28,.32,.6)*band(p.y-.74,.22,.52);
      float k=.22*fr+.048*softbox;
      vec3 col;
      if(immersive){
        col=shine;
      } else {
        vec2 uv=gl_FragCoord.xy/size;
        vec2 offset=n.xy*vec2(size.y/size.x,1.)*(.004+.056*pow(f,1.87));
        vec3 transmitted=vec3(texture2D(frame,uv-.89*offset).r,
                               texture2D(frame,uv-offset).g,
                               texture2D(frame,uv-1.11*offset).b);
        col=transmitted*(1.-k)+shine;
      }
      gl_FragColor=vec4(col,immersive?clamp(length(shine),.018,.92):1.);
      #include <colorspace_fragment>
    }`}),n=b(o,new H(3.05,144,96,0,L,0,Math.acos(-1.85/3.05)),r,0,1.85,0);return n.renderOrder=9,n}const B=document.querySelector("canvas"),I=document.querySelector("[role=status]"),Y=document.querySelector("#pause"),Q=document.querySelector("#vr"),ce=matchMedia("(prefers-reduced-motion: reduce)"),F=document.querySelector("main"),de=document.querySelector("img"),he=document.querySelector("nav"),ue=new URLSearchParams(location.search).has("cover")&&parent!==window;document.body.classList.toggle("cover",ue);function Ue(o){he.hidden=!0,B.hidden=!0,de.hidden=!1,I.hidden=!1,I.textContent=o}function _t(){const o=new ct({canvas:B,antialias:!0,alpha:!1,powerPreference:"low-power"});o.shadowMap.enabled=!0,o.shadowMap.type=lt,o.shadowMap.autoUpdate=!1,o.shadowMap.needsUpdate=!0;const e=new Me,r=new Me,n=A(e),a=new ft(29,1,.04,98),t=new dt(1,1,{samples:4,colorSpace:Fe});r.background=t.texture,Ct(e,n),kt(n);const s=Lt(n),{topper:c,lights:l}=zt(n);wt(n);const i=Rt(r,t.texture);let d=0,f=0,m=13,u=0,g=0,h=!0,v=!1,p=ce.matches,w=!0,k=null;const V=new $,Z=new $;function J(){if(k||(d=F.clientWidth,f=F.clientHeight,!d||!f))return;const x=Math.min(2,devicePixelRatio,Math.sqrt(235e4/(d*f)));o.setPixelRatio(x),o.setSize(d,f,!1);const S=o.getDrawingBufferSize(i.material.uniforms.size.value);t.setSize(S.x,S.y),s.pixelHeight.value=S.y,a.aspect=d/f;const R=ue&&d>760?Math.min(d*.213,253):0,W=d-2*R;a.fov=ht.radToDeg(2*Math.atan(.282/Math.min(1,W/f*1.022))),a.setViewOffset(d,f,-R,0,d,f),a.updateProjectionMatrix(),h=!0}new ResizeObserver(J).observe(F),J();function we(x){if(v||!k&&(!w||document.hidden||!d||!f||p&&!h)){g=0;return}const S=g?Math.min(.06,(x-g)/1e3):0;if(g=x,p||(u+=S),!k){p||Z.lerp(V,1-Math.exp(-S*5.8));const R=Z.x*.341,W=.172-Z.y*.102;a.position.set(m*Math.cos(W)*Math.sin(R),1.85+m*Math.sin(W),m*Math.cos(W)*Math.cos(R)),a.lookAt(0,1.85,0)}c.rotation.y=.27*Math.sin(u*1.35);for(let R=0;R<l.length;R++)l[R].material.opacity=.69+.26*Math.sin(u*2+R*1.61);s.time.value=u,k?o.render(e,a):(o.setRenderTarget(t),o.render(e,a),o.setRenderTarget(null),o.render(r,a)),h=!1}function ne(x){p=x,Y.setAttribute("aria-label",p?"Play animation":"Pause animation"),Y.title=Y.getAttribute("aria-label"),Y.dataset.paused=String(p),h=!0}ne(p),Y.onclick=()=>ne(!p),ce.addEventListener("change",()=>ne(ce.matches)),F.addEventListener("pointermove",x=>{if(p||k)return;const S=F.getBoundingClientRect();V.set(2*(x.clientX-S.left)/S.width-1,2*(x.clientY-S.top)/S.height-1)});const K=()=>V.set(0,0);F.addEventListener("pointerleave",K),F.addEventListener("pointercancel",K),B.addEventListener("keydown",x=>{const S={ArrowUp:[0,-.35],ArrowDown:[0,.35],ArrowRight:[.35,0],ArrowLeft:[-.35,0]};if(x.key==="Home")K();else if(Object.hasOwn(S,x.key)){const[R,W]=S[x.key];V.set(V.x+R,V.y+W).clampScalar(-1,1)}else return;p&&Z.copy(V),h=!0,x.preventDefault()}),B.addEventListener("blur",K),new IntersectionObserver(([x])=>{w=x.isIntersecting,h=!0}).observe(F),B.addEventListener("webglcontextlost",x=>{x.preventDefault(),v=!0,Ue("Restoring the 3D view…")}),B.addEventListener("webglcontextrestored",()=>{o.shadowMap.needsUpdate=!0,v=!1,h=!0,B.hidden=he.hidden=!1,de.hidden=I.hidden=!0,J()});function ye(){k=null,o.xr.enabled=!1,n.scale.setScalar(1),n.position.set(0,0,0),r.add(i),i.material.uniforms.immersive.value=!1,o.shadowMap.needsUpdate=!0,Q.disabled=!1,J()}async function We(){Q.disabled=!0;try{const x=await navigator.xr.requestSession("immersive-vr");x.addEventListener("end",ye,{once:!0}),k=x,o.xr.enabled=!0,o.xr.setReferenceSpaceType("local"),n.add(i),n.scale.setScalar(.155),n.position.set(0,-.49,-1.47),a.position.set(0,0,0),a.rotation.set(0,0,0),i.material.uniforms.immersive.value=!0,o.shadowMap.needsUpdate=!0,await o.xr.setSession(x),I.hidden=!0}catch{k&&await k.end().catch(()=>{}),ye(),I.textContent="VR could not start. Check headset access and try again.",I.hidden=!1}}const ae=document.permissionsPolicy??document.featurePolicy,Be=(ae==null?void 0:ae.allowsFeature("xr-spatial-tracking"))??!0;navigator.xr&&Be&&navigator.xr.isSessionSupported("immersive-vr").then(x=>{x&&(Q.hidden=!1,Q.onclick=We)}).catch(()=>{}),we(0),de.hidden=I.hidden=!0,he.hidden=!1,ue&&(window.addEventListener("message",x=>{var S;x.origin!==location.origin||x.source!==parent||((S=x.data)==null?void 0:S.type)!=="winter-lens:snow"||(s.flakes.visible=x.data.enabled===!0,h=!0)}),parent.postMessage("winter-lens:ready",location.origin)),o.setAnimationLoop(we)}try{_t()}catch(o){Ue("Still view. Enable WebGL 2 for the interactive scene."),console.warn(o)}
