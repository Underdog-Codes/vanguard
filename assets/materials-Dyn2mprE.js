import{A as e,U as t,ft as n,io as r,ir as i,j as a,mr as o,no as s,ro as c}from"./three.core-DtjtRha-.js";var l=`meridian.quality2`,u=2;try{let e=globalThis.localStorage?.getItem(l);[`0`,`1`,`2`].includes(e)&&(u=Number(e))}catch{}function d(e){let t=0,n=0,r=0,i=0,a=0,o=0,s=0,c=!0,d=[],f=document.createElement(`output`);f.style.cssText=`position:fixed;left:12px;top:12px;z-index:2147483647;background:#0a1018df;color:#ffd9a0;font:14px monospace;padding:7px;pointer-events:none`,f.hidden=!0,document.body.append(f),addEventListener(`keydown`,e=>{e.code===`F3`&&(e.preventDefault(),e.stopImmediatePropagation(),e.repeat||(f.hidden=!f.hidden))},!0);let p=null,m=0;function h(t){e.atmosphere.composer.multisampling=[0,2,4][t],e.atmosphere.ao.enabled=t>0,e.atmosphere.reflectionPass.enabled=t>0,p=null;try{localStorage.setItem(l,String(t))}catch{}}function g(t,n=!1){u=Math.max(0,Math.min(2,t)),n?(e.atmosphere.bloom.resolution.scale=[.2,.32,.5][u],h(u)):(p=u,m=.35),i=a=0,o=10}g(u,!0);function _(l,_){let v=l-t;if(t=l,document.hidden||!(v>1&&v<250))return;if(r=r?r+(v-r)*.055:v,s+=v,s>=250&&(f.textContent=`Tier `+u+`   `+Math.round(1e3/r)+` fps   `+r.toFixed(1)+` ms`,s=0),_){i=a=0;return}if(n<1500){if(!performance.getEntriesByName(`meridian-ready`).length)return;if(n+=v,d.push(v),n>=1500){let e=d.sort((e,t)=>e-t)[d.length>>1];r=e,g(e>30?0:e>21?1:2,!0),o=3}return}let y=v*.001;if(p!==null){let t=m;m-=y,t>.18&&m<=.18&&(e.atmosphere.bloom.resolution.scale=[.2,.32,.5][p]),m<=0&&h(p);return}o-=y,!(o>0)&&(i=r>19?i+y:Math.max(0,i-y*2),a=r<17.1?a+y:Math.max(0,a-y*3),i>4&&u>0?(c=!1,g(u-1)):a>(c?5:24)&&u<2&&(g(u+1),c&&(o=2)))}function v(t){!document.querySelector(`#flight`)||n>=1500||(e.coverage&&!document.hidden&&(_(t,!1),e.tick(0)),requestAnimationFrame(v))}return requestAnimationFrame(v),e=>_(performance.now(),e.boosting||!!(e.boostPhase&&e.boostPhase!==`none`))}function f(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),o={},s={},c=e[0].morphTargetsRelative,l=new a,u=0;for(let a=0;a<e.length;++a){let d=e[a],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+a+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+a+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+a+`. Make sure all geometries have the same number of attributes.`),null;if(c!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+a+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+a+`.  .morphAttributes must be consistent throughout all geometries.`),null;s[e]===void 0&&(s[e]=[]),s[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+a+`. The geometry must have either an index or a position attribute`),null;l.addGroup(u,e,a),u+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}l.setIndex(n)}for(let e in o){let t=p(o[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;l.setAttribute(e,t)}for(let e in s){let t=s[e][0].length;if(t!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<s[e].length;++r)t.push(s[e][r][n]);let r=p(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;l.morphAttributes[e].push(r)}}}return l}function p(t){let n,r,i,a=-1,o=0;for(let e=0;e<t.length;++e){let s=t[e];if(n===void 0&&(n=s.array.constructor),n!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(r===void 0&&(r=s.itemSize),r!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(i===void 0&&(i=s.normalized),i!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(a===-1&&(a=s.gpuType),a!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;o+=s.count*r}let s=new n(o),c=new e(s,r,i),l=0;for(let e=0;e<t.length;++e){let n=t[e];if(n.isInterleavedBufferAttribute){let e=l/r;for(let t=0,i=n.count;t<i;t++)for(let i=0;i<r;i++){let r=n.getComponent(t,i);c.setComponent(t+e,i,r)}}else s.set(n.array,l);l+=n.count*r}return a!==void 0&&(c.gpuType=a),c}function m(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c={},l={},u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=[`setX`,`setY`,`setZ`,`setW`];for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.attributes[n];c[n]=new r.constructor(new r.array.constructor(r.count*r.itemSize),r.itemSize,r.normalized);let i=e.morphAttributes[n];i&&(l[n]||(l[n]=[]),i.forEach((e,t)=>{let r=new e.array.constructor(e.count*e.itemSize);l[n][t]=new e.constructor(r,e.itemSize,e.normalized)}))}let p=t*.5,m=10**Math.log10(1/t),h=p*m;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*m+h)},`}if(a in n)u.push(n[a]);else{for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),a=e.morphAttributes[n],u=r.itemSize,p=c[n],m=l[n];for(let e=0;e<u;e++){let t=d[e],n=f[e];if(p[n](o,r[t](i)),a)for(let e=0,r=a.length;e<r;e++)m[e][n](o,a[e][t](i))}}n[a]=o,u.push(o),o++}}let g=e.clone();for(let t in e.attributes){let e=c[t];if(g.setAttribute(t,new e.constructor(e.array.slice(0,o*e.itemSize),e.itemSize,e.normalized)),t in l)for(let e=0;e<l[t].length;e++){let n=l[t][e];g.morphAttributes[t][e]=new n.constructor(n.array.slice(0,o*n.itemSize),n.itemSize,n.normalized)}}return g.setIndex(u),g}function h(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}var g={uNight:{value:0},uDark:{value:0},uTime:{value:0},uOrtho:{value:null},uOrthoRect:{value:new r(0,0,1,1)},uOrthoOn:{value:0},uWindowLife:{value:new s(.5,0)},uCityGlass:{value:0},uRoomLight:{value:1.75},uSoft:{value:1},uTreeGlow:{value:new t(0,0,0)},uSeason:{value:0},uContact:{value:0},uContactMap:{value:null},uContactRect:{value:new r(0,0,1,0)},uGlass:{value:2},uNightBlue:{value:.55},uLampOn:{value:0},uLampMap:{value:null},uLampRect:{value:new r(0,0,1,0)},uMirror:{value:null},uMirrorMatrix:{value:new i},uMirrorOn:{value:0},uCloudMap:{value:null},uCloudOffset:{value:new s},uCloudCover:{value:0},uCloudBase:{value:450},uCloudsOn:{value:0},uWorldToECEF:{value:new i},uCloudRect:{value:new r},uCloudFade:{value:500},uSunDir:{value:new c(0,1,0)},uSunGlint:{value:new t(0,0,0)},uGlintOn:{value:1},uPhotoRange:{value:new s(140,420)},uPhotoMix:{value:1}},_={abstract:!1,landmarks:!1,windows:!0,contact:!1,relief:!1},v=new Set,y=()=>(_.abstract?`a`:``)+(_.abstract&&_.landmarks?`l`:``)+(_.windows?``:`w`)+(_.relief?`r`:``);function b(e){return v.add(e),e.addEventListener(`dispose`,()=>v.delete(e)),e}function x(e){Object.assign(_,e);for(let e of v)e.needsUpdate=!0}var S={shop:[.47,.42,.33],home:[.4,.405,.47],land:[.36,.36,.38],paving:[.4,.4,.43],water:[.2,.36,.6],night:{shop:[.06,.05,.045],home:[.034,.052,.08],land:[.012,.022,.031],tree:[.006,.06,.058]}},C=e=>`vec3(${e.join(`, `)})`,w=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1.0, 0.0)), f.x), mix(hash12(i + vec2(0.0, 1.0)), hash12(i + vec2(1.0, 1.0)), f.x), f.y);
}
// Anti-aliased box [a, b] in x with filter width w.
float box(float x, float a, float b, float w) {
  return smoothstep(a - w, a + w, x) - smoothstep(b - w, b + w, x);
}
vec3 hue(float h) { return clamp(abs(fract(h + vec3(0.0, 2.0 / 3.0, 1.0 / 3.0)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }
`,T=`varying vec3 vWPos;
varying vec3 vWNrm;`,E=`vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
vWNrm = normalize(mat3(modelMatrix) * normal);`,D=`
normal = normalize((viewMatrix * vec4(normalize(gT * gNm.x + gB * gNm.y + gN * gNm.z), 0.0)).xyz);
`,O=`
uniform float uNight;
uniform float uTime;
uniform float uFacadeTier;
float drawRoom(uint x){
  x = (x ^ (x >> 16u))*0x7feb352du;
  x = (x ^ (x >> 15u))*0x846ca68bu;
  return float(x ^ (x >> 16u))*(1./4294967296.);
}

uniform float uCityGlass;
uniform float uRoomLight;
uniform float uSoft;
uniform float uGlass;
uniform float uNightBlue;
uniform vec3 uSunDir;
uniform vec3 uSunGlint;
uniform float uGlintOn;
uniform sampler2DArray uWallAlb;
uniform sampler2DArray uWallNor;
uniform float uWallScale[6];
uniform float uWallDetail[6];
varying vec4 vFacade;
varying vec4 vBldg;
varying vec3 vWPos;
varying vec3 vWNrm;
float gRough, gMetal;
vec3 gGlint = vec3(0.0); // the sun mirrored in a pane (added to the specular light where the sun reaches it)
float gPane = 0.0; // how much of a mirror this fragment is: window glass (written to alpha for the reflection pass)
vec3 gEmissive, gT, gB, gN, gNm;
${w}
float aperture(vec2 p,vec2 w,bool arch){
  float top = .5;
  if(arch) top -= .29*(1.-sqrt(max(0.,1.-4.*p.x*p.x)));
  return box(p.x,-.5,.5,w.x)*box(p.y,-.5,top,w.y);
}
`,k=`
{
  gN = vWNrm / max(length(vWNrm),.0001);
  gT = abs(gN.y) > 0.95 ? vec3(1.0, 0.0, 0.0) : normalize(cross(vec3(0.0, 1.0, 0.0), gN));
  gB = cross(gN, gT);
  float seed = floor(vFacade.w*4096.+.5)/4096., height = vBldg.x, kind = vBldg.z, cellW = vBldg.w;
  float layer = clamp(floor(vBldg.y / 8.0 + 0.01),0.,5.), cat = vBldg.y - layer * 8.0;
  float u = vFacade.x, v = vFacade.y, floorH = vFacade.z;

  // surface texture: detail (mean 1) over the vertex colour, plus a normal map
  vec2 st = vec2(dot(vWPos, gT), dot(vWPos, gB));
  vec3 tuv = vec3(st / max(.001,uWallScale[int(layer)]), layer);
  vec3 wall = diffuseColor.rgb * mix(vec3(1.0), texture(uWallAlb, tuv).rgb * 2.0, uWallDetail[int(layer)]);
  wall *= 0.9 + 0.2 * vnoise(st * 0.11 + seed * 50.0);          // breaks up tiling over large walls
  gNm = texture(uWallNor, tuv).xyz * 2.0 - 1.0;
  gNm = normalize(vec3(gNm.xy * 0.7, max(.001,gNm.z)));
  gRough = 0.82; gMetal = 0.0; gEmissive = vec3(0.0);
  if (layer > 3.5 && layer < 4.5) { gRough = 0.5; gMetal = 0.35; }  // metal siding and roofs

  // weathering on walls: rain streaks, a dirty base, run-off under the roofline
  if (kind < 0.5 || (kind > 1.5 && kind < 2.5)) {
    float streak = vnoise(vec2(st.x * 2.2, st.y * 0.13 + seed * 40.0));
    float grime = smoothstep(0.55, 0.95, streak) * 0.23
      + (1.0 - smoothstep(0.0, 1.6, v)) * 0.1
      + smoothstep(height - 2.5, height, v) * streak * 0.14;
    wall *= 1.0 - grime;
  }
  diffuseColor.rgb = wall;

  // steelwork of a lattice tower (src/world/tower.js): painted steel in the vertex colour, floodlit at night
  if (kind > 3.5) {
    // (a colour brighter than 1 is a lamp: dark glass by day, lit at night; the steel keeps its own paint
    // under the floodlights)
    float lampOn = step(1.5, max(vColor.r, max(vColor.g, vColor.b)));
    diffuseColor.rgb = mix(vColor.rgb * (0.94 + 0.12 * vnoise(st * 0.7)), vec3(0.12), lampOn);
    gRough = 0.5; gMetal = 0.25; gNm = vec3(0.0, 0.0, 1.0);
    // By night the steel keeps its own paint, dimly: it is the bulbs along its frame that light the tower. The
    // warning lights at the top flash for aircraft: on for half of every 1.6 seconds.
    float beat = fract(uTime / 1.6), flash = mix(1.0, 0.08 + 0.92 * smoothstep(0.0, 0.07, beat) * (1.0 - smoothstep(0.45, 0.58, beat)), lampOn * step(vColor.g, 0.037 * vColor.r));
    vec3 steel = vColor.r > 2.0 * vColor.g ? vec3(0.13, 0.14, 0.16) : vColor.rgb * vec3(0.62, 0.46, 0.22);
    gEmissive = mix(steel, vec3(1.,.38,.045) * 1.6 * flash, lampOn) * uNight;
  }

  float rangeM = length(cameraPosition-vWPos);
  vec3 eyeDir = (cameraPosition-vWPos)/max(rangeM,.001);
  float angle = clamp(dot(eyeDir,gN),0.,1.);
  // Street gold climbs the walls: strong at the pavement, a trace at 90 m.
  float climb = exp(-max(0.,v)*.034);
  float street = max(0.,-vPhoto.y-1.)*climb;
  vec3 gold = vec3(1.,.377,.045);
  if(kind<.5) {
    wall *= mix(1.25,.86,smoothstep(30.,170.,v));
    diffuseColor.rgb = wall;
    gRough = .64;
    gEmissive = uNight*wall*(vec3(.020,.024,.031) + gold*.95*street);
  } else if(kind>1.5 && kind<2.5 && layer==1.) {
    // Projecting stone has no baked lamp coordinate. Wash its underside
    // from street level, leaving the top edge in ambient light.
    float wash = 1.-smoothstep(2.,22.,vWPos.y);
    float lip = max(0.,-gN.y);
    gEmissive = gold*uNight*(wash*(.025+.072*lip)+.005*lip);
  }
  if (kind < .5 && cellW > .5) {
    vec2 grid = vec2(u,v/max(floorH,.1));
    vec2 aa = max(fwidth(grid),vec2(.0001));
    float footprint = max(aa.x,aa.y);
    float farMix = smoothstep(.19,.68,footprint);
    float nearMix = 1.-smoothstep(105.,160.,rangeM);
    float relief = (1.-smoothstep(185.,410.,rangeM))*(1.-farMix);
    vec2 delta = vWPos.xz-vec2(651.977,-1298.743);
    float along = dot(delta,vec2(-.4852,.8744));
    float axisDist = length(vec2(dot(delta,vec2(.8744,.4852)),along-clamp(along,0.,1250.)));
    float row = floor(grid.y);
    vec2 f = fract(grid);
    bool base = row==0.;
    bool glass = cat>4.5;
    bool classic = cat<1.5 || (cat>3.5 && cat<4.5);
    bool arch = classic && row>0. && (row+1.5)*floorH>height;
    vec2 span = glass ? (cat>5.5 ? vec2(.91,.84) : vec2(.84,.72)) :
      classic ? vec2(.54,.63) : vec2(.64,.69);
    if(base) span=vec2(.72,.77);
    vec2 sizeM = vec2(cellW,floorH);
    vec2 q = (f-.5-vec2(0.,base ? -.04 : .012))/span;
    vec2 fw = min(.45*aa/span,vec2(.45));
    float valid = step(0.,v)*step(v,height-.04)*step(1.95,height);
    float avg = span.x*span.y*.86;
    float pane = avg;
    vec3 emission = vec3(1.,.52,.16)*.105*.32*avg;
    if(farMix<1.) {
      // Hash integer room coordinates only. Rotate the tenant plan on each exposure.
      uint sid = uint(floor(seed*4096.+.5)) + uint(floor(8.+dot(gN.xz,vec2(3.,5.))+.5))*4096u;
      uint level = sid*65537u + uint(max(0.,row))*7919u;
      uint bayID = uint(max(0.,floor(u)));
      uint tenant = level + (bayID/(3u+sid%4u))*31337u;
      uint roomID = level + bayID*3571u;
      // Office lights wrap corners. Reduce remaining active floors in
      // proportion to the bays already accounted for by these bands.
      float floors = max(1.,floor(height/max(.1,floorH)+.5));
      float bands = cat<2.5 ? 0. : step(18.,floors)+step(36.,floors);
      bool office = (bands>0. && row==floor(floors*(.18+.32*seed))) ||
                    (bands>1. && row==floor(floors*(.62+.28*fract(seed*7.))));
      bool late = drawRoom(level)<.28-2.25*bands/floors && drawRoom(tenant+73u)<.5;
      float lit = drawRoom(roomID+217u)<(office ? .88 : late ? .73 : .005) ? 1. : 0.;
      float decor = drawRoom(roomID+11u);
      float tint = drawRoom(tenant+33u);
      // Linear RGB for sRGB #FFB45A through #FFD08A.
      vec3 amber = mix(vec3(1.,.45641,.10224),vec3(1.,.63076,.25415),tint*tint);
      vec2 slide = vec2(dot(eyeDir,gT),dot(eyeDir,gB))/max(.17,angle);
      float depth = mix(.18,.35,classic ? .7+.3*seed : .36*seed);
      vec2 inside = q-slide*depth*relief/(sizeM*span);
      float mouth = aperture(q,fw,arch);
      float opening = aperture(inside,fw,arch)*mouth;
      float jamb = mouth-opening;
      vec2 edge = (.5-abs(inside))*sizeM*span;
      vec2 blurM = fw*sizeM*span;
      float sash = box(inside.y*span.y*floorH,.27,.335,blurM.y);
      float stile = box(inside.x*span.x*cellW,-.035,.035,blurM.x);
      float bars = max(stile*(glass ? .36 : 1.),sash*(glass ? .56 : 1.));
      float rim = smoothstep(.046-blurM.x,.046+blurM.x,edge.x)*
                  smoothstep(.054-blurM.y,.054+blurM.y,edge.y);
      float clear = opening*rim*(1.-.94*bars);
      pane = mix(clear,avg,farMix);
      float pier = 1.-smoothstep(.025-aa.x,.07+aa.x,min(f.x,1.-f.x));
      float sill = box(q.y,-.56,-.5,fw.y)*box(q.x,-.56,.56,fw.x);
      float course = box(f.y,.005,.047,aa.y);
      float trimLight = (base ? 1.15 : 1.) + pier*(glass ? .65 : .26)+sill*.75+course*.22;
      float shade = mix(trimLight,.28+.78*step(q.y,-.32),jamb);
      diffuseColor.rgb *= mix(shade*(1.-.72*(opening-clear)),1.,farMix);
      gNm.xy += vec2(sign(q.x)*(.22*pier-.38*jamb),.46*sill-.18*course)*relief;
      gEmissive += gold*uNight*street*relief*(pier*.033+sill*.10+course*.055);
      float power = (office ? .48 : .21)+.56*drawRoom(roomID+19u);
      float light = .58 + .38*clamp(inside.y,-.5,.5);
      if(lit>.5 && uFacadeTier>.5 && relief>0.) {
        float curtain = smoothstep(.23-fw.x,.28+fw.x,abs(inside.x)) * step(.74,decor);
        float blind = smoothstep(.46-decor*1.7-fw.y,.46-decor*1.7+fw.y,inside.y)*step(decor,.39);
        float folds = cos(inside.x*52.)*(1.-smoothstep(.012,.06,fw.x));
        float slats = cos(inside.y*114.)*(1.-smoothstep(.006,.027,fw.y));
        float roomLight = .38+.6*max(0.,1.-length(inside*vec2(1.3,1.65)));
        if(uFacadeTier>1.5 && nearMix>0. && (office || (decor>.21 && decor<.84))){
          // Ray-box interior mapping, inspired by three-fenestra (codedgar,
          // MIT). The first side, ceiling or back plane occludes the others.
          vec2 slope = -slide/(sizeM*span);
          vec2 t = (.5-sign(slope)*inside)/max(abs(slope),vec2(.0001));
          float back = 2.75+1.4*tint;
          float hit = clamp(min(t.x,t.y),0.,back);
          vec2 p = inside+slope*hit;
          float ceiling = step(.498,p.y);
          float panel = box(p.x,-.29,.29,fw.x)*box(hit,.58,1.06,.09);
          float rear = step(back-.005,hit);
          float wallLight = .17+.64*smoothstep(-.48,.4,p.y)+.16*rear;
          vec2 desk = inside+slope*1.24;
          float furniture = step(1.24,hit)*max(box(desk.x,-.42,.24,fw.x)*box(desk.y,-.5,-.26,fw.y),
            box(desk.x,-.15,.08,fw.x)*box(desk.y,-.27,-.08,fw.y));
          roomLight = mix(roomLight,mix(wallLight,.53+panel*1.9,ceiling)*(1.-.86*furniture),nearMix);
        }
        roomLight *= (1.-curtain*(.55+.16*folds))*(1.-blind*(.54+.12*slats));
        light = mix(light,roomLight,relief);
      }
      if(decor<.065){
        float phase = fract(uTime*.009+drawRoom(roomID+31u));
        lit *= 1.-smoothstep(.61,.615,phase)*(1.-smoothstep(.82,.84,phase));
      }
      float spill = (.09*jamb+.046*sill+.028*mouth)*relief;
      emission = mix(amber*lit*power*(clear*max(0.,light)+spill),emission,farMix);
    }
    pane *= valid;
    vec3 sky = mix(vec3(.0015,.0018,.0022),vec3(.012,.016,.021),
      clamp(.22-.56*eyeDir.y+.34*(1.-angle),0.,1.));
    sky += gold*street*(.012+.073*max(0.,eyeDir.y));
    diffuseColor.rgb = mix(diffuseColor.rgb,vec3(.011,.012,.013),pane);
    gEmissive = mix(gEmissive,sky*uNight,pane) + emission*valid*uNight*min(2.,uRoomLight);
    gMetal = mix(gMetal,.34,pane);
    gRough = mix(gRough,.21,pane);
    gPane = pane*.22;
    gNm = mix(gNm,vec3(0.,0.,1.),pane);
  }
}
`,A=new n(new Uint8Array([128,128,128,255]),1,1);A.needsUpdate=!0;var j=`
uniform sampler2D uPhoto;
uniform float uPhotoOn;
uniform vec2 uPhotoRange;
uniform float uPhotoMix;
varying vec2 vPhoto;
varying float vMark; // 1 on a landmark (landmarks.js)
`,M=`
{
  vec3 photo = texture2D(uPhoto, vPhoto).rgb; // (sampled outside the branch: derivatives)
  // (a landmark is known by its own look: it keeps its photograph from close by as well)
  float k = uPhotoOn * uPhotoMix * step(0.0, vPhoto.x) * max(smoothstep(uPhotoRange.x, uPhotoRange.y, distance(cameraPosition, vWPos)), step(0.5, vMark));
  diffuseColor.rgb = mix(diffuseColor.rgb, photo * 1.12, k);
  gRough = mix(gRough, 0.85, k);
  gMetal *= 1.0 - k;
}
`,N=`
uniform float uDark;
float gPlain = 1.0; // how plain this fragment is (0: a landmark that keeps its look)
`,P=e=>`#include <lights_fragment_end>
{
  float shadeLum = dot(reflectedLight.indirectDiffuse, vec3(0.2126, 0.7152, 0.0722));
  reflectedLight.indirectDiffuse = mix(reflectedLight.indirectDiffuse, shadeLum * vec3(1.0, 0.985, 0.96), ${e});
}`,F=e=>`
{
  vec3 photo = texture2D(uPhoto, vPhoto).rgb; // (sampled outside any branch: derivatives)
${e?`  // a landmark keeps the photograph of its walls, at any distance (its roofs keep theirs: streamer.js)
  float shown = uPhotoOn * step(0.0, vPhoto.x) * step(0.5, vMark);
  diffuseColor.rgb = mix(diffuseColor.rgb, photo * 1.12, shown);
  gRough = mix(gRough, 0.85, shown);
  gMetal *= 1.0 - shown;`:``}
  float lattice = step(3.5, vBldg.z);
  float plain = ${e?`1.0 - max(step(0.5, vMark), lattice)`:`1.0`};
  float lum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
  float sort = mod(vBldg.y, 8.0), shop = step(1.5, sort) * (1.0 - step(3.5, sort) * step(sort, 4.5));
  float roof = step(0.5, abs(gN.y));
  vec3 pale = mix(${C(S.home)}, ${C(S.shop)}, shop) * mix(1.0, 1.14, roof) * mix(0.93, 1.0, smoothstep(0.03, 0.22, lum));
  pale *= mix(1.0, 0.22, uDark); // (by night the model is dark: it is seen by its own dim colour, below)
  gPlain = plain;
  diffuseColor.rgb = mix(diffuseColor.rgb, pale, plain);
  gRough = mix(gRough, 0.92, plain);
  gMetal *= 1.0 - plain;
  gNm = normalize(mix(gNm, vec3(0.0, 0.0, 1.0), plain));
  gPane *= 1.0 - plain;
  gGlint *= 1.0 - plain;
  vec3 dusk = mix(${C(S.night.home)}, ${C(S.night.shop)}, shop) * mix(0.6 + 0.34 * dot(gN, normalize(vec3(0.5, 0.0, 0.85))), 1.45, roof);
  gEmissive = mix(gEmissive, gEmissive * 0.55 * (1.0 - lattice) + dusk * uDark, plain); // (no floodlights on a plain tower)
}
`;function I(e){let t=b(new o({vertexColors:!0,roughness:.85,metalness:0}));return t.userData.photo={value:A},t.userData.photoOn={value:0},t.onBeforeCompile=n=>{Object.assign(n.uniforms,{uFacadeTier:{get value(){return u}},uLampRect:g.uLampRect,uLampOn:{value:0},uLampMap:g.uLampMap,uPhoto:t.userData.photo,uPhotoOn:t.userData.photoOn,uPhotoRange:g.uPhotoRange,uPhotoMix:g.uPhotoMix,uNight:g.uNight,uTime:g.uTime,uWindowLife:g.uWindowLife,uCityGlass:g.uCityGlass,uRoomLight:g.uRoomLight,uSoft:g.uSoft,uGlass:g.uGlass,uNightBlue:g.uNightBlue,uSunDir:g.uSunDir,uSunGlint:g.uSunGlint,uGlintOn:g.uGlintOn,uWallAlb:{value:e.wall.albedo},uWallNor:{value:e.wall.normal},uWallScale:{value:e.wall.scales},uWallDetail:{value:e.wall.details}}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>\nattribute vec4 aFacade;\nattribute vec4 aBldg;\nattribute vec2 aPhoto;\nattribute float aMark;\nvarying float vMark;\nvarying vec4 vFacade;\nvarying vec4 vBldg;\nvarying vec2 vPhoto;\n${T}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\nvFacade = aFacade;\nvBldg = aBldg;\nvPhoto = aPhoto;\nvMark = aMark;\n${E}`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
`+O+j).replace(`#include <color_fragment>`,`#include <color_fragment>
`+k+M).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = gRough;`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = gMetal;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+D).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += gEmissive;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
reflectedLight.directSpecular += gGlint * smoothstep(0.0, 0.002, dot(reflectedLight.directDiffuse, vec3(0.333)));`).replace(`#include <opaque_fragment>`,`
        if(vBldg.z<.5) {
          // Keep the sky tint on glass only. Leave room light and gold bounce intact.
          vec3 stone = outgoingLight-totalEmissiveRadiance;
          stone.g = min(stone.g,stone.r);
          stone.b = min(stone.b,stone.g);
          outgoingLight = mix(outgoingLight,.5*stone+totalEmissiveRadiance,uNight*(1.-gPane/.22));
        }
        #include <opaque_fragment>
        gl_FragColor.a = 1.0 - 0.95 * gPane;`);let r=(e,t,n)=>(e.includes(t)||console.warn(`facade: the shader has changed; a variant is not applied`),e.replace(t,n));_.windows||(n.fragmentShader=r(n.fragmentShader,`cellW = vBldg.w;`,`cellW = 0.0;`)),_.abstract&&(n.uniforms.uDark=g.uDark,n.fragmentShader=r(r(r(n.fragmentShader,j,j+N),M,F(_.landmarks)),`#include <lights_fragment_end>`,P(`0.92 * gPlain`)))},t.customProgramCacheKey=()=>`facade-v40`+y(),t}var L=`
uniform sampler2DArray uGroundAlb;
uniform sampler2DArray uGroundNor;
uniform float uGroundScale[4];
uniform float uFixedLayer;
uniform sampler2D uOrtho;
uniform vec4 uOrthoRect;
uniform float uOrthoOn;
uniform float uTime;
uniform sampler2D uMirror;
uniform mat4 uMirrorMatrix;
uniform float uMirrorOn;
uniform float uDark;
uniform sampler2D uCloudMap;
uniform vec2 uCloudOffset;
uniform float uCloudCover, uCloudBase, uCloudsOn, uCloudFade;
uniform mat4 uWorldToECEF;
uniform vec4 uCloudRect;
varying float vLayer;
varying vec3 vWPos;
varying vec3 vWNrm;
vec3 gT, gB, gN, gNm;
float gRough;
float gMetal = 0.0;
float gWater = 0.0; // 1 on water: written to alpha for the reflection pass, which mirrors the world in it
vec3 gWaveN = vec3(0.0, 1.0, 0.0); // the water's surface normal with its ripples (world space)
${w}
// Where a point of the globe lies in the clouds' weather map (as the cloud pass maps it: three-clouds, clouds.glsl).
vec2 cloudMapUv(vec3 position) {
  vec3 n = normalize(position), f = abs(n), c = n / max(f.x, max(f.y, f.z));
  vec2 m;
  if (all(greaterThan(f.yy, f.xz))) m = c.y > 0.0 ? vec2(-n.x, n.z) : n.xz;
  else if (all(greaterThan(f.xx, f.yz))) m = c.x > 0.0 ? n.yz : vec2(-n.y, n.z);
  else m = c.z > 0.0 ? n.xy : vec2(n.x, -n.y);
  vec2 m2 = m * m;
  float q = dot(m2.xy, vec2(-2.0, 2.0)) - 3.0;
  vec2 uv;
  uv.x = sqrt(1.5 + m2.x - m2.y - 0.5 * sqrt(-24.0 * m2.x + q * q)) * (m.x > 0.0 ? 1.0 : -1.0);
  uv.y = sqrt(6.0 / (3.0 - uv.x * uv.x)) * m.y;
  return uv * 0.5 + 0.5;
}
// How much cloud a ray from p towards dir (upwards) meets: 0 clear sky .. 1 cloud. The same weather map and
// cover as the cloud pass, without its fine shapes: the clouds are where they are in the sky, a little softer.
float cloudAbove(vec3 p, vec3 dir) {
  if (uCloudsOn < 0.5 || dir.y < 0.03) return 0.0;
  vec3 at = p + dir * ((uCloudBase + 320.0 - p.y) / dir.y);
  vec2 weather = texture2D(uCloudMap, cloudMapUv((uWorldToECEF * vec4(at, 1.0)).xyz) * 100.0 + uCloudOffset).rg;
  vec2 beyond = max(uCloudRect.xy - at.xz, at.xz - uCloudRect.zw);
  weather *= 1.0 - smoothstep(0.0, uCloudFade, max(beyond.x, beyond.y));
  // (the cloud pass wears the weather map down with its shape noise: only the thicker parts are cloud)
  float edge = 1.0 - 1.25 * uCloudCover;
  return smoothstep(edge, edge + 0.22, max(weather.r, weather.g)) * smoothstep(0.03, 0.14, dir.y);
}
// Calm harbour water: the height of its ripples (in units of about 3.5 cm) at a point of the ground plan. Long
// low waves from several quarters crossing each other, bent out of line so they never look ruled.
float ripple(vec2 p, float t) {
  p += 3.2 * vec2(vnoise(p * 0.11 + t * 0.03), vnoise(p * 0.11 + 9.0 - t * 0.03)) + 0.9 * vec2(vnoise(p * 0.45 - t * 0.05), vnoise(p * 0.45 + 23.0 + t * 0.05));
  float h = 0.3 * sin(dot(p, vec2(0.92, 0.39)) * 1.1 + t * 1.1);
  h += 0.28 * sin(dot(p, vec2(-0.45, 0.89)) * 1.6 - t * 1.4 + 1.3);
  h += 0.22 * sin(dot(p, vec2(0.2, -0.98)) * 2.7 + t * 1.9 + 4.0);
  h += 0.14 * sin(dot(p, vec2(-0.8, -0.6)) * 4.3 - t * 2.6);
  h += 0.9 * (vnoise(p * 0.8 + vec2(t * 0.25, -t * 0.18)) - 0.5) + 0.45 * (vnoise(p * 1.9 - vec2(t * 0.4, t * 0.3)) - 0.5);
  return h;
}
`,R=`
{
  gN = normalize(vWNrm);
  gT = normalize(cross(gN, vec3(0.0, 0.0, 1.0)) + vec3(1e-4, 0.0, 0.0));
  gB = cross(gT, gN); // +z on flat ground, matching the texture's v axis
  vec3 tint = diffuseColor.rgb;
  float layer = uFixedLayer >= 0.0 ? uFixedLayer : floor(vLayer + 0.5);
  bool water = layer > 3.5;
  layer = min(layer, 3.0);
  float sc = uGroundScale[int(layer)];
  vec2 st = abs(gN.y) > 0.5 ? vWPos.xz : vec2(vWPos.x + vWPos.z, vWPos.y);
  vec3 a = texture(uGroundAlb, vec3(st / sc, layer)).rgb * 2.0;
  // a second, larger sample hides the repeat
  vec3 b = texture(uGroundAlb, vec3(st / (sc * 3.7) + 0.37, layer)).rgb * 2.0;
  float blotch = vnoise(st * 0.045);
  diffuseColor.rgb *= mix(a, b, 0.4) * (0.86 + 0.28 * blotch);
  // (grass: the green of its texture on the green of its tint is an emerald no lawn has — it is brought back to the
  // yellower, greyer green of real turf, lighter and darker in patches)
  if (layer > 1.5 && layer < 2.5 && !water) {
    float turf = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
    diffuseColor.rgb = mix(vec3(turf), diffuseColor.rgb, 0.58) * vec3(1.12, 1.0, 0.8) * (0.9 + 0.2 * vnoise(st * 0.011 + 3.7));
  }
  gNm = texture(uGroundNor, vec3(st / sc, layer)).xyz * 2.0 - 1.0;
  gNm = normalize(vec3(gNm.xy * 0.8, gNm.z));
  gRough = layer < 0.5 ? 0.86 - 0.12 * blotch : 0.93;
  // Pavements: the pale concrete pavers of a Japanese footway — oblongs of 60 by 30 cm laid in running bond,
  // each a shade of its own, with dark joints between them (fading out where they are smaller than a pixel).
  if (layer > 0.5 && layer < 1.5 && !water) {
    vec2 q = st / vec2(0.6, 0.3);
    q.x += 0.5 * mod(floor(q.y), 2.0);
    vec2 slab = floor(q), f = fract(q), w = fwidth(st) / vec2(0.6, 0.3);
    float fine = 1.0 - smoothstep(0.3, 0.9, max(w.x, w.y));
    vec2 edge = min(f, 1.0 - f) * vec2(0.6, 0.3);                       // metres to the nearest joint
    float joint = 1.0 - smoothstep(0.004, 0.011 + 0.6 * fwidth(st.x), min(edge.x, edge.y));
    float grey = dot(tint, vec3(0.3, 0.59, 0.11));
    vec3 paver = mix(tint, vec3(grey) * vec3(0.99, 1.0, 1.02), 0.65) * 1.12;
    paver *= (0.92 + 0.16 * hash12(slab)) * (0.96 + 0.08 * vnoise(st * 14.0));
    paver = mix(paver, paver * 0.55, joint);
    diffuseColor.rgb = mix(diffuseColor.rgb, paver, fine);
    gNm = normalize(mix(gNm, vec3(0.0, 0.0, 1.0), 0.75 * fine));
    gRough = mix(gRough, 0.88, fine);
  }
  // the open ground (not roads, which have their own surface) shows the aerial photo: car parks, yards, gardens
  if (uFixedLayer >= 0.0 && uOrthoOn > 0.5) {
    vec2 ouv = (vWPos.xz - uOrthoRect.xy) / uOrthoRect.zw;
    if (ouv.x > 0.0 && ouv.x < 1.0 && ouv.y > 0.0 && ouv.y < 1.0) {
      vec3 photo = texture2D(uOrtho, vec2(ouv.x, 1.0 - ouv.y)).rgb;
      diffuseColor.rgb = photo * (0.9 + 0.2 * (mix(a, b, 0.4).g - 0.5));
      gNm = vec3(0.0, 0.0, 1.0);
    }
  }
  if (water) {
    // Water: dark and a little green in itself (what is seen of it is mostly what it mirrors, see the end of the
    // shader); its ripples flatten out with distance, where they are smaller than a pixel.
    diffuseColor.rgb = tint * 0.5;
    // (from far off the water is a calm mirror: ripples left standing there break what it mirrors — the trees on
    // the bank — into green specks)
    float t = uTime, e = 0.12, amp = 0.045 * clamp(170.0 / distance(cameraPosition, vWPos) - 0.12, 0.0, 1.0);
    vec2 slope = vec2(ripple(vWPos.xz + vec2(e, 0.0), t) - ripple(vWPos.xz - vec2(e, 0.0), t), ripple(vWPos.xz + vec2(0.0, e), t) - ripple(vWPos.xz - vec2(0.0, e), t)) * (amp / (2.0 * e));
    gWaveN = normalize(vec3(-slope.x, 1.0, -slope.y));
    gNm = vec3(gWaveN.x, gWaveN.z, gWaveN.y);
    gRough = 0.08;
    gMetal = 0.0;
    gWater = 1.0;
  }
}
`,z=`
  if (!water && (uFixedLayer >= 0.0 || layer > 0.5)) {
    float top = max(tint.r, max(tint.g, tint.b)), low = min(tint.r, min(tint.g, tint.b));
    float lum = dot(tint, vec3(0.3, 0.59, 0.11)), sat = (top - low) / max(top, 1e-3);
    vec3 flatC = mix(${C(S.paving)} * mix(1.0, 0.85, smoothstep(0.15, 0.5, lum)), mix(vec3(1.0), tint / max(top, 1e-3), 0.62) * 0.42, smoothstep(0.12, 0.4, sat));
    if (uFixedLayer >= 0.0) flatC = ${C(S.land)};
    diffuseColor.rgb = flatC;
    gNm = vec3(0.0, 0.0, 1.0);
    gRough = 0.95;
    flatC *= mix(1.0, 0.3, uDark);
    diffuseColor.rgb = flatC;
    gGlow = ${C(S.night.land)} * (flatC / 0.36) * uDark;
  }
`,B=`
    diffuseColor.rgb = ${C(S.water)};
    gWaveN = vec3(0.0, 1.0, 0.0);
    gNm = vec3(0.0, 0.0, 1.0);
    gRough = 0.95;
    gWater = 0.0;
`;function V(e,{fixedLayer:t=-1,...n}={}){let r=b(new o({roughness:.92,...n}));return r.onBeforeCompile=n=>{if(Object.assign(n.uniforms,{uGroundAlb:{value:e.ground.albedo},uGroundNor:{value:e.ground.normal},uGroundScale:{value:e.ground.scales},uFixedLayer:{value:t},uOrtho:g.uOrtho,uOrthoRect:g.uOrthoRect,uOrthoOn:g.uOrthoOn,uTime:g.uTime,uMirror:g.uMirror,uMirrorMatrix:g.uMirrorMatrix,uMirrorOn:g.uMirrorOn,uDark:g.uDark,uCloudMap:g.uCloudMap,uCloudOffset:g.uCloudOffset,uCloudCover:g.uCloudCover,uCloudBase:g.uCloudBase,uCloudsOn:g.uCloudsOn,uWorldToECEF:g.uWorldToECEF,uCloudRect:g.uCloudRect,uCloudFade:g.uCloudFade,uLampOn:g.uLampOn,uLampMap:g.uLampMap,uLampRect:g.uLampRect}),n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>\nattribute float aLayer;\nvarying float vLayer;\n${T}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>\nvLayer = aLayer;\n${E}`).replace(`#include <project_vertex>`,`#include <project_vertex>
if (aLayer > 3.5) gl_Position.z -= 0.0008;`),n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>
`+L).replace(`#include <color_fragment>`,`#include <color_fragment>
`+R).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
roughnessFactor = gRough;`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
metalnessFactor = gMetal;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
`+D).replace(`#include <opaque_fragment>`,`
        if (gWater > 0.5) {
          // What water shows is what it mirrors, by Fresnel's share: hardly anything looking straight down
          // (the dark water itself), nearly everything at a glancing angle. Every ripple turns its sides to
          // different parts of the sky, which is what draws the ripples: light streaks and dark.
          vec3 wv = normalize(vWPos - cameraPosition), wr = reflect(wv, gWaveN);
          float fresnel = 0.05 + 0.95 * pow(1.0 - max(dot(-wv, gWaveN), 0.0), 4.0);
          vec3 seen = mix(vec3(0.8, 0.86, 0.92), vec3(0.3, 0.48, 0.74), pow(clamp(abs(wr.y), 0.0, 1.0), 0.5)) * (0.03 + 0.97 * (1.0 - uDark)) * 0.9;
          // the clouds in it: white where the sun is on them, grey towards the night
          float cloud = cloudAbove(vWPos, vec3(wr.x, abs(wr.y), wr.z));
          seen = mix(seen, vec3(0.96, 0.97, 0.98) * (0.05 + 0.95 * (1.0 - uDark)), 0.9 * cloud);
          float thing = 0.0;
          if (uMirrorOn > 0.5) {
            // the city in the mirror picture (mirror.js), shifted by the ripples and drawn out lengthwise
            vec4 mc = uMirrorMatrix * vec4(vWPos, 1.0);
            float near = clamp(70.0 / distance(cameraPosition, vWPos), 0.12, 1.6);
            vec2 muv = mc.xy / mc.w * 0.5 + 0.5 + gWaveN.xz * vec2(0.5, 0.9) * near;
            vec4 mirrored = vec4(0.0);
            for (int i = -1; i <= 1; i++) mirrored += texture2D(uMirror, clamp(muv + vec2(0.0, float(i) * 0.004 * near), 0.001, 0.999));
            mirrored /= 3.0;
            thing = smoothstep(0.0, 0.3, mirrored.a + dot(mirrored.rgb, vec3(1.0)));
            seen = mix(seen, mirrored.rgb * vec3(0.88, 0.93, 0.95), thing);
          }
          // (the city is wanted in the water from above as well: more of it than Fresnel would give)
          outgoingLight = mix(outgoingLight, seen, max(fresnel, max(0.42 * thing, 0.3 * cloud * (1.0 - thing))));
        }
        #include <opaque_fragment>
        gl_FragColor.a = 1.0 - gWater * (1.0 - uMirrorOn);`),_.contact&&(Object.assign(n.uniforms,{uContact:g.uContact,uContactMap:g.uContactMap,uContactRect:g.uContactRect}),n.fragmentShader=n.fragmentShader.replace(`uniform float uDark;`,`uniform float uDark;
uniform float uContact;
uniform sampler2D uContactMap;
uniform vec4 uContactRect;
float gContactLeft = 1.0; // what a contact shadow leaves of the light`).replace(`roughnessFactor = gRough;`,`roughnessFactor = gRough;
  {
    vec2 cuv = vec2(vWPos.x - uContactRect.x, uContactRect.y - vWPos.z) / (2.0 * uContactRect.z) + 0.5;
    vec2 cedge = smoothstep(vec2(0.0), vec2(0.05), cuv) * (1.0 - smoothstep(vec2(0.95), vec2(1.0), cuv));
    float contact = smoothstep(0.0, 0.75, texture2D(uContactMap, cuv).r) * cedge.x * cedge.y * (1.0 - gWater);
    gContactLeft = 1.0 - uContact * contact;
  }`).replace(`#include <lights_fragment_end>`,`reflectedLight.directDiffuse *= gContactLeft; reflectedLight.directSpecular *= gContactLeft;
  #if defined( RE_IndirectDiffuse )
    irradiance *= gContactLeft; iblIrradiance *= gContactLeft;
  #endif
  #include <lights_fragment_end>`)),_.abstract){let e=(e,t,n)=>(e.includes(t)||console.warn(`ground: the shader has changed; the abstract model is not applied`),e.replace(t,n));n.fragmentShader=e(e(e(e(n.fragmentShader,`float gWater = 0.0;`,`float gWater = 0.0;
vec3 gGlow = vec3(0.0); // the abstract model by night`),`  if (water) {`,z+`  if (water) {`),`    gWater = 1.0;
`,`    gWater = 1.0;
`+B),`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
totalEmissiveRadiance += gGlow;`),n.fragmentShader=e(n.fragmentShader,`#include <lights_fragment_end>`,P(`0.92`))}},r.customProgramCacheKey=()=>`ground-v19`+(_.abstract?`a`:``)+(_.contact?`c2`:``),r}function H(e){return{facade:I(e),facadeFor:()=>I(e),terrain:V(e,{fixedLayer:3,color:new t().setRGB(.2,.2,.185)}),road:V(e,{vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),paint:V(e,{vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8}),models:new o({vertexColors:!0,roughness:.85,metalness:.05,side:2})}}export{g as a,f as c,d,u as f,x as i,m as l,H as n,_ as o,P as r,b as s,S as t,h as u};