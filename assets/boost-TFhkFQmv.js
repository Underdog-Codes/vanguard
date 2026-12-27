import{A as e,Ga as t,Wr as n,an as r,ar as i,ct as a,j as o,jr as s,jt as c,ro as l,ta as u,za as d}from"./three.core-DtjtRha-.js";var f=.006,p=.045,m=.98,h=.28,g={transparent:!0,depthWrite:!1,blending:5,blendSrc:204,blendDst:201,blendSrcAlpha:200,blendDstAlpha:201},_=`
  float softBorder(vec2 uv){
    vec2 margin=min(uv,1.-uv);
    return smoothstep(${f},${p},min(margin.x,margin.y));
  }
`,v=e=>Math.max(0,Math.min(1,e)),y=e=>(e=v(e),e*e*(3-2*e));function b(e){let t=e.boostT||0;switch(e.boostPhase){case`charge`:return .28*y(t/.18);case`kick`:case`hold`:return 1;case`release`:return 1-y(t/.5);default:return!e.boostPhase&&e.boosting?1:0}}var x=`
  varying vec2 st;
  uniform float thrust;
  void main(){
    float id=float(gl_InstanceID);
    float a=id*2.39996+uv.y*.23;
    float k=fract(id*.618);
    float r=(1.-thrust)*(1.1+1.75*k)+uv.y*(.25+.68*k);
    vec2 dir=vec2(cos(a),sin(a));
    vec3 pt=vec3(dir*r+vec2(-dir.y,dir.x)*position.x*.014,r*(k-.25));
    st=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(pt,1.);
  }
`,S=`
  ${_}
  varying vec2 st;
  uniform float opacity;
  void main(){
    float line=(1.-smoothstep(0.,.5,abs(st.x-.5)))*(1.-st.y);
    float mask=softBorder(st)*(1.-smoothstep(.75,.99,length(2.*st-1.)));
    gl_FragColor=vec4(vec3(2.2,.025,.014)*mask,opacity*line*mask);
  }
`,C=`
  varying vec2 st;
  void main(){
    st=uv;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
  }
`,w=`
  varying vec2 st;
  uniform float clock, opacity;
  void main(){
    float rim=exp(-abs(st.y-.82)*54.);
    float body=smoothstep(.02,.68,st.y)*(1.-smoothstep(.78,1.,st.y));
    // The angular coordinate wraps around the cone. Only the ends are open.
    float mask=smoothstep(${f},${p},min(st.y,1.-st.y));
    gl_FragColor=vec4(vec3(.59,.76,.88)*mask,opacity*(body*.19+rim*.18)*mask);
  }
`,T=`
  varying vec2 st;
  uniform float opacity;
  void main(){
    float r=length(st-.5)*2.;
    float aa=max(.0006,fwidth(r)*.6);
    float edge=1.-smoothstep(.003,.004+aa,abs(r-.91));
    float mask=1.-smoothstep(.93,${m},r);
    gl_FragColor=vec4(vec3(.76,.88,1.)*edge*mask,opacity*mask*edge);
  }
`,E=`
  varying vec2 st;
  uniform float reach, halfSpan;
  void main(){
    st=uv;
    vec3 axis=mat3(modelViewMatrix)*vec3(0.,1.,0.);
    axis/=max(.0001,length(axis));
    vec3 start=modelViewMatrix[3].xyz;
    vec3 side=cross(axis,start);
    side/=max(.0001,length(side));
    vec3 eye=start+axis*uv.y*reach+side*position.x*2.*halfSpan;
    gl_Position=projectionMatrix*vec4(eye,1.);
  }
`,D=`
  ${_}
  varying vec2 st;
  uniform float clock, opacity, seed;
  // One shoulder, then a straight taper. Noise never displaces the silhouette.
  float bladeWidth(float t,float time){
    float taper=min(.92+.08*t/.055,(1.-t)/.945);
    return .16*taper*(1.+.025*sin(time*7.));
  }
  float grain(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.103,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float stream(vec2 p){
    vec2 cell=floor(p), f=fract(p);
    f=f*f*(3.-2.*f);
    return mix(mix(grain(cell),grain(cell+vec2(1,0)),f.x),
               mix(grain(cell+vec2(0,1)),grain(cell+1.),f.x),f.y);
  }
  void main(){
    float t=st.y, x=2.*st.x-1., d=abs(x);
    float w=bladeWidth(t,clock);
    float aa=max(.001,fwidth(x)*.52);
    // Strongly anisotropic flow. Each cell travels from root to tip.
    vec2 q=vec2(x*52.+seed,t*2.8-clock*14.);
    float n=.68*stream(q)+.32*stream(q*1.93+17.);
    float body=(1.-smoothstep(w-aa,w+aa,d))*min(1.,w/aa);
    float edge=smoothstep(.38,1.,d/max(.0001,w));
    float coreWidth=w*.21;
    float core=(1.-smoothstep(coreWidth-aa,coreWidth+aa,d))*min(1.,coreWidth/aa);
    float radius=length(vec2(x,2.*t-1.));
    float wake=1.-smoothstep(.08,${m},radius);
    float mask=softBorder(st)*(1.-smoothstep(.76,${m},length(vec2(x,.72*(2.*t-1.)))));
    vec3 c=vec3(2.45,.012,.006)*body*(1.-edge*(.14+.58*n));
    c+=vec3(3.2,2.12,1.31)*core*(1.-.36*t);
    c+=vec3(${h},.005,.002)*wake*wake*(1.-t);
    gl_FragColor=vec4(c*mask,opacity*mask*max(body,wake));
  }
`;function O(e,n,r,i=!1){let a=k(e,i?`Cruise flame`:`Afterburner`,new s(1,1),D,n,E),o=a.material.uniforms;return o.reach=new t(i?.46:3.2),o.halfSpan=new t(i?.23:.48),o.seed=new t(r*18.7),a}function k(e,n,r,a,o,s=C){let c=new u({vertexShader:s,fragmentShader:a,...g,side:2,forceSinglePass:!0,uniforms:{clock:o,opacity:new t(1),thrust:new t(1)}}),l=new i(r,c);return l.name=n,l.visible=!1,l.frustumCulled=!1,e.add(l),l}var A=`
  uniform float clock;
  varying vec3 st;
  void main(){
    float age=clamp((clock-uv.y)*.666667,0.,1.);
    vec3 p=position+vec3(2.4*age,age*(.7+.21*sin(uv.y*18.)),.35*age);
    vec4 v=viewMatrix*vec4(p,1.);
    v.x+=uv.x*(.016+.14*age);
    st=vec3(uv.x,age,-v.z);
    gl_Position=projectionMatrix*v;
  }
`,j=`
  varying vec3 st;
  uniform float opacity;
  void main(){
    float a=(1.-smoothstep(0.,1.,abs(st.x)))*(1.-smoothstep(.04,1.,st.y));
    float mask=1.-smoothstep(.82,${m},abs(st.x));
    gl_FragColor=vec4(vec3(.49,.65,.79)*mask,a*opacity*mask*smoothstep(3.,5.,st.z));
  }
`;function M(t,n){let r=new o,i=[],a=new e(new Float32Array(576),3),s=new e(new Float32Array(384),2);for(let e=2;e<192;e+=2)i.push(e-2,e-1,e,e,e-1,e+1);r.setIndex(i),r.setAttribute(`position`,a),r.setAttribute(`uv`,s);let c=k(t,`Boost contrail`,r,j,n,A),l=0,u=-10;return(e,t,i)=>{let o=n.value;(o-u>1.5||t&&o-u>.15)&&(l=0),t&&((!l||o-u>=1/60)&&(a.array.copyWithin(6,0,570),s.array.copyWithin(4,0,380),u=o,l=Math.min(96,l+1)),a.setXYZ(0,e.x,e.y,e.z),a.setXYZ(1,e.x,e.y,e.z),s.setXY(0,-1,o),s.setXY(1,1,o),a.needsUpdate=s.needsUpdate=!0,r.setDrawRange(0,6*Math.max(0,l-1))),c.visible=l>1,c.material.uniforms.opacity.value=.19*i}}function N(e){let n=e.children.find(e=>e.geometry?.attributes.drop&&e.material?.uniforms?.engine);if(!n)return null;let r=n.material,i={origin:new l,back:new l,right:new l,power:new t(0)};return r.uniforms.wakeOrigin=new t(i.origin),r.uniforms.wakeBack=new t(i.back),r.uniforms.wakeRight=new t(i.right),r.uniforms.wakePower=i.power,r.vertexShader=`uniform vec3 wakeOrigin,wakeBack,wakeRight;
    uniform float wakePower;
    varying float redWake;
  `+r.vertexShader.replace(`vec3 eye = view*center;`,`
    redWake=0.;
    if(wakePower>.001){
      vec3 rel=center+(cameraPosition-wakeOrigin);
      float aft=dot(rel,wakeBack);
      float sideSign=sign(dot(rel,wakeRight));
      vec3 offset=rel-wakeBack*aft-wakeRight*sideSign*(.104+.25*aft);
      float reach=smoothstep(-.2,.45,aft)*(1.-smoothstep(2.2,4.9,aft));
      redWake=wakePower*reach*(1.-smoothstep(.1,1.35,length(offset)));
    }
    vec3 eye = view*center;`),r.fragmentShader=`varying float redWake;
`+r.fragmentShader.replace(`vec3(.36,.48,.61)`,`mix(vec3(.36,.48,.61),vec3(2.8,.10,.04),redWake)`),r.needsUpdate=!0,i}function P(e){let t=new d,n=new l,r=new l;return i=>{n.copy(i);let a=20;for(let i=0;i<e.children.length;i++){let o=e.children[i];if(o.isGroup)for(let e=0;e<o.children.length;e++){let i=o.children[e];if(!i.userData.facade)continue;let s=i.geometry;if(s.boundingBox&&s.boundingBox.distanceToPoint(n)>=a)continue;let c=s.attributes.position,l=s.index?.array,u=l?l.length:c.count;for(let e=0;e<u;e+=3){t.a.fromBufferAttribute(c,l?l[e]:e),t.b.fromBufferAttribute(c,l?l[e+1]:e+1),t.c.fromBufferAttribute(c,l?l[e+2]:e+2);let{a:i,b:o,c:s}=t;if(!(Math.min(i.x,o.x,s.x)>n.x+a||Math.max(i.x,o.x,s.x)<n.x-a||Math.min(i.z,o.z,s.z)>n.z+a||Math.max(i.z,o.z,s.z)<n.z-a||Math.min(i.y,o.y,s.y)>n.y+a||Math.max(i.y,o.y,s.y)<n.y-a)&&(t.closestPointToPoint(n,r),a=Math.min(a,r.distanceTo(n)),a<=14))return 0}}}return y((a-14)/6)}}function F(e,n){if(!n)return null;let r=n.uniforms.get(`uIgnition`);if(!r)return null;let i=new t(0),a=P(e);return n.uniforms.set(`uKickSpill`,i),n.setFragmentShader(`uniform float uKickSpill;
`+n.getFragmentShader().replace(`dot(radial,radial)*9.`,`dot(radial,radial)*36.`).replace(`float up=N.y`,`if(uKickSpill>0.){
          float r=length(local);
          float falloff=smoothstep(14.,19.,r)*(1.-smoothstep(20.,38.,r));
          outputColor.rgb+=vec3(.14,.014,.009)*uKickSpill*falloff/max(196.,r*r);
        }
        float up=N.y`)),(e,t)=>{r.value=.5*(1-y(t/.06)),i.value=t<.18?73.6*(1-y(t/.18))*a(e):0}}function I({scene:e,atmosphere:i}){let o=N(e),u=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),d=new t(0),f=new s(1,1,1,8),p=new r;p.index=f.index,p.setAttribute(`position`,f.attributes.position),p.setAttribute(`uv`,f.attributes.uv),p.instanceCount=38;let m=k(e,`Intake`,p,S,d,x),h=k(e,`Pressure front`,new s(2,2),T,d),g=new a(1,.11,1,64,8,!0);g.translate(0,.5,0).rotateX(Math.PI/2);let _=k(e,`Condensation`,g,w,d),v=F(e,i?.fogEffect),C=[-1,1].map(t=>({sign:t,jet:O(e,d,t),trail:M(e,d),tip:null,axis:new n().setFromUnitVectors(new l(0,1,0),new l(t*.24,-.935,.26).normalize())})),E=new l,D=new l,A=new n,j=new c(0,0,0,`YXZ`),P,I,L=`none`,R=0,z=!1;function B(t,n,r){d.value+=Math.max(0,n);let i=t.boostPhase||(t.boosting?`hold`:`none`),a=Math.max(0,t.boostT||0),s=i===`kick`,c=s||i===`hold`,l=i===`release`,f=u?.matches,p=f?.32:1;if(l?L===`charge`&&(z=!0):z=!1,R=z?0:b(t),!P&&R>0&&(P=e.getObjectByName(`\x52ookPivot`),I=P?.getObjectByName(`Pack`),I))for(let e=0;e<2;e++)C[e].tip=I.getObjectByName(e?`TipR1`:`TipL1`);A.setFromEuler(j.set(t.pitch||0,t.yaw||0,t.roll||0)),P&&A.copy(P.quaternion),m.visible=i===`charge`,m.visible&&(I?I.localToWorld(m.position.set(0,-.28,.1125)):m.position.set(0,.28,.1).applyQuaternion(A).add(t),m.quaternion.copy(A),m.material.uniforms.thrust.value=y(a/.18),m.material.uniforms.opacity.value=p*y(a/.09)),s&&L!==`kick`&&(E.copy(t),h.position.copy(E),h.quaternion.copy(A)),L=i,h.visible=s&&a<.35&&!f,h.visible&&(h.scale.setScalar((.32+13.68*y(a/.35))/.91),h.material.uniforms.opacity.value=1.5*(1-y(a/.35))),v?.(t,s&&!f?a:1);let g=a/.4;if(_.visible=s&&g<1,_.visible){_.position.set(0,.16,-.55).applyQuaternion(A).add(t),_.quaternion.copy(A);let e=.48+2.35*y(g*1.8);_.scale.set(e,e,.45+2.5*g),_.material.uniforms.opacity.value=p*1.18*(1-y(g))}let x=c?1:l&&!z?1-y(a/.22):0;I&&x>0&&I.updateWorldMatrix(!0,!1),o&&(o.power.value=x*p,x>0&&(I?(o.origin.set(0,-.28,.1125).applyMatrix4(I.matrixWorld),o.back.set(0,-.935,.26).transformDirection(I.matrixWorld),o.right.set(1,0,0).transformDirection(I.matrixWorld)):(o.origin.copy(t),o.back.set(0,0,1).applyQuaternion(A),o.right.set(1,0,0).applyQuaternion(A))));for(let e=0;e<2;e++){let n=C[e],r=n.jet;r.material.uniforms.reach.value=3.2*x,r.material.uniforms.halfSpan.value=.48*x,r.material.uniforms.opacity.value=x*(f?.5:1),r.visible=x>0&&P?.visible!==!1,r.visible&&(I?(r.position.set(n.sign*.104,-.28,.1125).applyMatrix4(I.matrixWorld),I.getWorldQuaternion(r.quaternion).multiply(n.axis)):(r.position.set(n.sign*.104,.28,.1).applyQuaternion(A).add(t),r.quaternion.setFromEuler(j.set(Math.PI/2,0,-n.sign*.22)).premultiply(A))),c&&(n.tip?n.tip.localToWorld(D.set(n.sign*.55,0,0)):D.set(n.sign*2.4,.28,0).applyQuaternion(A).add(t)),n.trail(D,c,p)}}return{update:B,get level(){return R}}}export{g as i,I as n,O as r,b as t};