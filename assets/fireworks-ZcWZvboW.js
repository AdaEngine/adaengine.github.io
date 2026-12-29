import{K as H,t as O,p as K,b as V,F as B,u as j,A as D,s as J,v as N,i as Q,m as U}from"./three.module-BH6XzbQ7.js";function X(){const f=document.querySelector("#fireworks"),x=document.querySelector("#celebrate h2");if(!f.getContext("webgl2",{alpha:!0,antialias:!0}))return;const m=new H({canvas:f,alpha:!0,antialias:!0}),w=new O,u=new K(53.13,1,.1,5);u.position.z=1;const b=[],y=[];let P=120;function c(){return P=Math.imul(P,1664525)+1013904223>>>0,P/4294967296}for(let e=0;e<980;e++)b.push(c()-.5,c()-.5,0),y.push(-1,c(),c(),0);for(let e=0;e<5;e++){for(let i=0;i<165;i++){const o=c()*Math.PI*2,t=2*c()-1,s=(.48+c()*.28)*(i<36?.53:1),p=Math.sqrt(1-t*t)*s,v=c(),d=c();for(let g=0;g<17;g++)b.push(Math.sin(o)*p,Math.cos(o)*p,t*s),y.push(e,v,d,g/16)}for(let i=0;i<92;i++)b.push(c()-.5,c()-.5,0),y.push(e,c(),c(),2+i/92)}const A=new V;A.setAttribute("position",new B(b,3)),A.setAttribute("spark",new B(y,4));const h={clock:{value:0},aspect:{value:1},pixels:{value:1}},G=new j({uniforms:h,transparent:!0,depthWrite:!1,blending:D,vertexShader:`
      attribute vec4 spark;
      uniform float clock, aspect, pixels;
      varying vec3 tint;
      varying float strength;
      void main() {
        float shell = spark.x, seed = spark.y, light = spark.z, trail = spark.w;
        vec3 p = position;
        float size;
        if (shell < 0.) {
          p.x *= aspect;
          tint = mix(vec3(.58,.8,1.),vec3(1.,.84,.49),seed);
          strength = (.21 + light * .56) * (.8 + .2 * sin(clock * 2. + seed * 31.));
          size = 1.4 + 3.8 * pow(light,5.);
        } else {
          // The first three shells form a gold and blue opening tableau.
          float start = shell == 0. ? .76 : shell == 1. ? .49 : shell == 2. ? .28 : shell == 3. ? 3.65 : 2.15;
          float time = mod(clock + start + .86, 5.2) - .86;
          float wave = floor((clock + start + .86) / 5.2);
          float base = shell == 0. ? -.34 : shell == 1. ? .33 : shell == 2. ? -.025 : shell == 3. ? -.24 : .22;
          float x = base + .057 * sin(7.3 * wave + shell);
          float y = .19 + .094 * sin(shell * 2.7 + .25 + wave * 4.);
          float scale = clamp(aspect * .55,.49,1.);
          if (aspect < 1.25) y = .265 + .075 * sin(shell * 4. + wave * 3.);
          vec3 center = vec3(x * aspect, y, 0.);
          float palette = mod(shell + wave, 4.);
          tint = palette < .5 ? vec3(1.,.58,.18) : palette < 1.5 ? vec3(.32,.68,1.) :
                 palette < 2.5 ? vec3(1.,.39,.46) : vec3(.35,1.,.84);
          if (trail >= 2.) {
            float tail = trail - 2.;
            float flight = clamp(1. + time / .86 - tail * .44,0.,1.);
            p = center + vec3(.10 * sign(x) * (flight-1.), -(y+.51)*pow(1.-flight,1.55), 0.);
            p.xy += position.xy * (.004 + tail * .028);
            strength = (1.-tail) * .75 * (1.-smoothstep(-.07,.03,time));
            tint = vec3(1.,.72,.35);
            size = 3. + 5. * light;
          } else {
            float t = time - trail * (.12 + .25 * seed);
            float drag = (1. - exp(-2.2 * max(t,0.))) / 2.2;
            p = center + scale * (position * drag - vec3(0., .123 * t*t, 0.));
            float life = 1.14 + .89 * light;
            float fade = 1. - smoothstep(.34 * life,life,t);
            float glitter = .7 + .3 * sin(19. * t + 200. * seed);
            strength = step(.0,t) * fade * pow(1.-trail,1.7) * glitter;
            if (trail == 0.) strength *= 2.1;
            tint = mix(tint, vec3(1.,.97,.80), .54 * light * (1.-trail));
            size = (3.3 + light * 3.8) * (1. - .6 * trail);
          }
        }
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p,1.);
        gl_PointSize = pixels * size / gl_Position.w;
        if (strength < .009) gl_Position = vec4(2.,2.,2.,1.);
      }
    `,fragmentShader:`
      varying vec3 tint;
      varying float strength;
      void main() {
        vec2 uv = gl_PointCoord * 2. - 1.;
        float r2 = dot(uv, uv);
        float glow = exp(-12. * r2) + .21 * exp(-3. * r2);
        gl_FragColor = vec4(tint, min(1., glow * strength));
      }
    `}),L=new J(A,G);L.frustumCulled=!1,w.add(L);function z(e,i,o){const t=new N;t.moveTo(e+o[0][0],i+o[0][1]);for(const[s,p,v,d]of o.slice(1))v===void 0?t.lineTo(e+s,i+p):t.quadraticCurveTo(e+s,i+p,e+v,i+d);return t.closePath(),t}function I(){const e=[],i=[];let o=0;function t(a,n,r){const l=z(o,0,n);r&&l.holes.push(z(o,0,r)),e.push(l),o+=a+12}function s(a,n,r){const l=r;i.push(z(o+a,n,[[-2,0],[-2,7,l*.26,7],[l*.48,14,l*.72,7],[l+3,8,l+2,-1],[l+1,-5,l*.81,-3],[l*.7,-2,l*.68,-7],[l*.6,-13,l*.53,-6],[l*.48,-2,l*.27,-4],[-3,-7,-2,0]]))}function p(){t(68,[[45,6],[38,-2,24,-2],[-1,-2,0,20],[0,43,43,43],[43,53,30,53],[17,53,9,47],[4,62],[17,71,35,71],[67,71,67,43],[67,0],[47,0]],[[44,30],[22,30,22,20],[22,14,30,14],[44,14,44,26]])}function v(){t(70,[[69,27],[24,27],[26,15,42,15],[54,15,63,21],[68,6],[57,-2,38,-2],[0,-2,0,35],[0,71,36,71],[73,71,69,27]],[[23,42],[48,42],[47,55,36,55],[26,55,23,42]])}s(-1,99,26),s(56,99,25),t(80,[[0,0],[0,100],[24,100],[24,62],[56,62],[56,100],[80,100],[80,0],[56,0],[56,40],[24,40],[24,0]]),p();for(let a=0;a<2;a++)a===0&&s(26,69,32),t(73,[[0,-24],[0,69],[21,69],[22,62],[30,71,44,71],[73,71,73,35],[73,-2,43,-2],[31,-2,23,5],[23,-24]],[[23,35],[23,17,36,17],[50,17,50,35],[50,53,36,53],[23,53,23,35]]);t(75,[[0,69],[25,69],[38,27],[51,69],[75,69],[49,0],[40,-31,5,-24],[8,-6],[24,-9,26,2]]),o+=30,s(-1,99,26),t(85,[[0,0],[0,100],[24,100],[62,42],[62,100],[85,100],[85,0],[61,0],[23,58],[23,0]]),v(),s(73,68,24),t(99,[[0,69],[22,69],[32,29],[41,69],[58,69],[68,29],[77,69],[99,69],[80,0],[57,0],[49,33],[41,0],[18,0]]),o+=28,s(0,99,27),s(59,99,26),t(86,[[0,100],[27,100],[43,64],[59,100],[86,100],[55,41],[55,0],[31,0],[31,41]]),v(),p(),s(25,69,25),t(50,[[0,0],[0,69],[21,69],[22,57],[31,73,50,70],[49,48],[24,53,24,28],[24,0]]),o+=4,s(0,99,26),t(0,[[4,32],[0,100],[26,100],[22,32]]),e.push(z(o-10,0,[[0,11],[0,23,13,23],[26,23,26,11],[26,-2,13,-2],[0,-2,0,11]]));const d=o-12+26,g={value:[0,0,1,1]};function E(a,n){const r=new Q(a,{curveSegments:10,depth:n?4:15,bevelThickness:2,bevelSize:n?1:2,bevelSegments:3});r.translate(-d/2,-40,n?17:0);const l=new j({uniforms:{placement:g,clock:h.clock,ice:{value:n}},vertexShader:`
          uniform vec4 placement;
          varying vec3 surface;
          varying vec2 local;
          void main() {
            local = position.xy;
            surface = normal;
            vec2 p = position.xy;
            // Tilt the extrusion toward the viewer and bow the baseline.
            p.x += (position.z-12.) * (.18 + .00031 * p.x);
            p.y += .53 * (position.z-12.) + 9. - .000071 * p.x * p.x;
            gl_Position = vec4(placement.xy + p * placement.zw, -.02 * position.z, 1.);
          }
        `,fragmentShader:`
          uniform float clock;
          uniform bool ice;
          varying vec3 surface;
          varying vec2 local;
          void main() {
            vec3 n = normalize(surface);
            float light = dot(n, normalize(vec3(-.52,.83,.33)));
            float t = clamp((local.y + 42.) * .01, 0., 1.);
            vec3 color;
            if (ice) {
              color = mix(vec3(.32,.68,.94),vec3(.97,1.,1.),smoothstep(-.86,.24,light));
            } else {
              vec3 face = mix(vec3(1.,.61,.12), vec3(1.,.97,.70), t);
              face += vec3(.06,.13,.17) * pow(1.-t,5.);
              float gloss = smoothstep(.49,.53,t + .06*sin(local.x * .019));
              face += gloss * vec3(0.,.065,.13);
              vec3 edge = mix(vec3(.45,.16,.045),vec3(1.,.67,.17),light*.5+.5);
              edge += vec3(.45,.51,.55)*smoothstep(.15,.83,light);
              color = mix(edge,face,smoothstep(.86,1.,n.z));
              float shine = local.x - local.y * .48 - 835. * sin(clock * .48 - .47);
              color += vec3(.05,.20,.43) * exp(-shine * shine * .00029);
            }
            gl_FragColor = vec4(color,1.);
          }
        `}),R=new U(r,l);R.frustumCulled=!1,w.add(R)}return E(e,!1),E(i,!0),(a,n)=>{const r=a.width/(d+26);g.value=[2*(a.left+a.width/2-n.left)/n.width-1,1-2*(a.top+a.height/2-n.top)/n.height,2*r/n.width,2*r/n.height]}}const W=I(),C=matchMedia("(prefers-reduced-motion: reduce)");let F=!1,k=0,S=0;function T(e){if(S&&(h.clock.value+=(e-S)/1e3),S=e,h.clock.value>=4.9){h.clock.value=0,m.render(w,u);return}m.render(w,u),k=requestAnimationFrame(T)}function M(){cancelAnimationFrame(k),S=0,(!F||C.matches)&&(h.clock.value=0),m.render(w,u),F&&!document.hidden&&!C.matches&&(k=requestAnimationFrame(T))}function _(){const{clientWidth:e,clientHeight:i}=f;!e||!i||(h.pixels.value=Math.min(1.75,window.devicePixelRatio),m.setPixelRatio(h.pixels.value),m.setSize(e,i,!1),h.aspect.value=u.aspect=e/i,u.updateProjectionMatrix(),W(x.getBoundingClientRect(),f.getBoundingClientRect()),M(),x.classList.add("sculpted"))}const q=new ResizeObserver(_);q.observe(f),q.observe(x),new IntersectionObserver(([e])=>{F=e.isIntersecting,M()}).observe(f),C.addEventListener("change",M),document.addEventListener("visibilitychange",M),f.addEventListener("webglcontextlost",()=>{cancelAnimationFrame(k),x.classList.remove("sculpted")}),f.addEventListener("webglcontextrestored",_),_()}X();
