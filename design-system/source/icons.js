import {Scene,PerspectiveCamera,WebGLRenderer,HemisphereLight,DirectionalLight,Group,Mesh,MeshStandardMaterial,BoxGeometry,CylinderGeometry,ConeGeometry,SphereGeometry,TorusGeometry,ExtrudeGeometry,Shape,TubeGeometry,CatmullRomCurve3,Vector3,Color,PCFSoftShadowMap,NoToneMapping,CircleGeometry,DoubleSide} from 'three';
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';

const HEX={Earthy:'#835100',Sky:'#0082fc',Grass:'#248700',Grains:'#ffe789',Sunset:'#ff6624',cream:'#f7f4ee',forest:'#1c2420'};
const lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a,b)=>Math.min(b,Math.max(a,v)), ease=t=>t*t*(3-2*t);

/* ---------- building blocks ---------- */
function kit(colors){
  const cache={};
  const mat=(name,o={})=>{const k=name+JSON.stringify(o);if(!cache[k])cache[k]=new MeshStandardMaterial({color:new Color(colors[name]||name),roughness:.72,metalness:0,...o});return cache[k]};
  const add=(p,geo,m,x=0,y=0,z=0)=>{const o=new Mesh(geo,typeof m==='string'?mat(m):m);o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;p.add(o);return o};
  const box=(p,w,h,d,m,x,y,z,r=.04)=>add(p,new RoundedBoxGeometry(w,h,d,3,Math.min(r,w/2.01,h/2.01,d/2.01)),m,x,y,z);
  const cyl=(p,a,b,h,m,x,y,z,n=28)=>add(p,new CylinderGeometry(a,b,h,n),m,x,y,z);
  const cone=(p,r,h,m,x,y,z,n=28)=>add(p,new ConeGeometry(r,h,n),m,x,y,z);
  const ball=(p,r,m,x,y,z)=>add(p,new SphereGeometry(r,24,18),m,x,y,z);
  const group=(p,x=0,y=0,z=0)=>{const g=new Group();g.position.set(x,y,z);p.add(g);return g};
  const extrude=(p,pts,depth,m,x,y,z,bevel=.02)=>{const s=new Shape();pts.forEach(([a,b],i)=>i?s.lineTo(a,b):s.moveTo(a,b));s.closePath();
    const g=new ExtrudeGeometry(s,{depth:depth-2*bevel,bevelEnabled:true,bevelSize:bevel,bevelThickness:bevel,bevelSegments:3});g.translate(0,0,-(depth-2*bevel)/2);return add(p,g,m,x,y,z)};
  const glow=name=>new MeshStandardMaterial({color:new Color(colors[name]),emissive:new Color(colors[name]),emissiveIntensity:0,roughness:.6});
  const pine=(p,x,z,s=1)=>{const g=group(p,x,0,z);g.scale.setScalar(s);cyl(g,.05,.06,.22,'Earthy',0,.11,0,12);cone(g,.27,.36,'Grass',0,.36,0,24);cone(g,.21,.32,'Grass',0,.56,0,24);cone(g,.14,.28,'Grass',0,.75,0,24);return g};
  const ground=(p,top='Grass')=>{box(p,2.3,.16,2.3,'Earthy',0,-.2,0,.08);box(p,2.3,.13,2.3,top,0,-.065,0,.06)};
  return {mat,add,box,cyl,cone,ball,group,extrude,glow,pine,ground};
}

/* ---------- six models; each returns act(t), t from 0 (rest) to 1 (open), with time for loops while open ---------- */
const MODELS={
  rv(r,k){
    k.ground(r);k.box(r,2.0,.02,.62,'Grains',0,.005,.62,.01);
    const b=k.group(r,.04,.2,-.18);
    k.box(b,1.62,.86,.78,'cream',0,.5,0,.2);k.box(b,1.63,.15,.79,'Sky',0,.36,0,.05);k.box(b,1.632,.06,.792,'Sunset',0,.22,0,.03);
    k.box(b,.3,.6,.03,'Earthy',.38,.38,.392,.03);k.ball(b,.022,'Grains',.48,.36,.415);
    const w=k.glow('Sky');k.box(b,.5,.26,.03,w,-.32,.64,.392,.05);k.box(b,.17,.17,.032,w,.38,.56,.396,.03);k.box(b,.03,.26,.4,w,-.81,.62,0,.05);
    k.box(b,.36,.09,.34,'cream',.1,.96,0,.04);
    for(const x of [-.2,.12]){const t=k.group(b,x,.03,.36);const c=k.cyl(t,.16,.16,.1,'forest',0,0,0);c.rotation.x=Math.PI/2;const h=k.cyl(t,.075,.075,.11,'Grains',0,0,0);h.rotation.x=Math.PI/2}
    const h=k.box(b,.34,.05,.06,'forest',-.95,.1,0,.02);k.cyl(b,.03,.03,.24,'forest',-1.05,0,0,12);
    const aw=k.group(b,-.02,.84,.38),cv=k.group(aw);
    for(let i=0;i<6;i++)k.box(cv,.2,.025,.62,i%2?'cream':'Sunset',-.5+i*.2,0,.31,.008);
    const poles=[-.56,.56].map(x=>k.cyl(aw,.018,.018,.8,'forest',x,-.4,.6,10));
    return (t)=>{const e=ease(t);cv.scale.z=lerp(.12,1,e);cv.rotation.x=lerp(.05,.2,e);poles.forEach(p=>{p.scale.y=Math.max(.001,e);p.position.set(p.position.x,-.12*e-.4*e,lerp(.08,.6,e));p.visible=e>.05});w.emissive.set(HEX.Grains);w.emissiveIntensity=e*.55};
  },
  tent(r,k){
    k.ground(r);k.pine(r,-.82,-.72,1.05);k.pine(r,.86,-.78,.8);
    const g=k.group(r,-.08,0,-.08),H=.98,W=.74,D=1.15;
    const slope=Math.atan2(W,H),L=Math.hypot(W,H);
    for(const s of [-1,1]){const p=k.box(g,.05,L+.06,D,'Sunset',s*W/2,H/2,0,.02);p.rotation.z=s*slope}
    k.extrude(g,[[-W+.03,0],[W-.03,0],[0,H-.04]],.04,'Sunset',0,0,-D/2+.06);
    k.box(g,1.36,.03,D-.06,'Earthy',0,.02,0,.01);
    const inn=k.glow('Grains');k.extrude(g,[[-.6,0],[.6,0],[0,.8]],.03,inn,0,.03,-.3);
    const flap=s=>{const p=k.group(g,s*(W-.03),0,D/2-.05);const sh=k.extrude(p,[[0,0],[-s*(W-.03),0],[-s*(W-.03),H-.05]],.03,'Grains',0,0,0,.01);p.userData.s=s;return p};
    const fl=[flap(-1),flap(1)];
    k.cyl(g,.025,.025,1.16,'Earthy',0,.58,D/2+.02,12);
    const fire=k.group(r,.68,0,.74);for(let i=0;i<3;i++){const l=k.cyl(fire,.035,.035,.34,'Earthy',0,.05,0,10);l.rotation.set(Math.PI/2,0,i*Math.PI/3)}
    const f1=k.glow('Sunset'),f2=k.glow('Grains');const a=k.cone(fire,.1,.28,f1,0,.2,0,16),b=k.cone(fire,.055,.17,f2,.0,.17,.06,16);
    return (t,time)=>{const e=ease(t);fl.forEach(p=>{p.rotation.y=p.userData.s*1.0*e});inn.emissiveIntensity=e*.6;f1.emissiveIntensity=.25+.3*e;f2.emissiveIntensity=.4;const j=e*(.12*Math.sin(time*9)+.08*Math.sin(time*14));a.scale.set(1+.15*e,1+.45*e+j,1+.15*e);a.position.y=.2+.05*e;b.scale.y=1+.3*e-j};
  },
  cabin(r,k){
    k.ground(r);k.pine(r,-.88,-.7,1.15);k.box(r,.36,.02,.62,'Grains',.02,.005,.86,.01);
    const g=k.group(r,.06,0,-.14),W=1.36,D=1.02;
    for(let i=0;i<5;i++){const y=.09+i*.155;for(const z of [-D/2,D/2]){const l=k.cyl(g,.082,.082,W+.16,'Earthy',0,y,z,16);l.rotation.z=Math.PI/2}for(const x of [-W/2,W/2]){const l=k.cyl(g,.082,.082,D+.16,'Earthy',x,y+.03,0,16);l.rotation.x=Math.PI/2}}
    k.box(g,W-.04,.8,D-.04,'Earthy',0,.42,0,.02);
    k.extrude(g,[[-.7,0],[.7,0],[0,.52]],D-.02,'Earthy',0,.82,0,.01);
    const a=Math.atan2(.52,.7),L=Math.hypot(.52,.7)+.2;for(const s of [-1,1]){const p=k.box(g,L,.075,D+.36,'Sunset',s*.39,1.085,0,.03);p.rotation.z=-s*a}
    k.box(g,.2,.5,.2,'cream',.42,1.3,-.22,.03);k.box(g,.25,.07,.25,'forest',.42,1.56,-.22,.02);
    const inn=k.glow('Grains');k.box(g,.32,.56,.03,inn,-.04,.33,D/2+.075,.01);
    const d=k.group(g,-.2,.33,D/2+.105);k.box(d,.32,.56,.04,'Sky',.16,0,0,.015);k.ball(d,.022,'Grains',.27,0,.035);
    const w=k.glow('Grains');k.box(g,.28,.26,.05,'cream',.4,.46,D/2+.075,.02);k.box(g,.2,.18,.06,w,.4,.46,D/2+.08,.01);
    const sm=[0,1,2].map(()=>k.ball(g,.09,'cream',.42,1.6,-.22));sm.forEach(s=>s.castShadow=false);
    return (t,time)=>{const e=ease(t);d.rotation.y=-1.75*e;inn.emissiveIntensity=e*.6;w.emissiveIntensity=.1+e*.5;sm.forEach((s,i)=>{const q=((time*.45+i/3)%1);s.visible=e>.02;s.position.y=1.62+q*.42;s.position.x=.42+Math.sin(q*5+i)*.06;s.scale.setScalar(Math.max(.001,e*Math.sin(q*Math.PI)*(.6+q*.7)))})};
  },
  pond(r,k){
    k.ground(r);
    const rim=k.cyl(r,.93,.93,.05,'Grains',0,.0,0,56);const wm=k.mat('Sky',{roughness:.25});const water=k.cyl(r,.84,.84,.05,wm,0,.012,0,56);
    for(let i=0;i<4;i++)k.box(r,.36,.05,.16,'Earthy',-.34,.13,.98-i*.185,.015);for(const [x,z] of [[-.49,.46],[-.19,.46]])k.cyl(r,.03,.03,.28,'Earthy',x,.08,z,10);
    const reeds=[[.72,-.6],[.82,-.46],[.6,-.72],[.88,-.62]].map(([x,z],i)=>{const g=k.group(r,x,0,z);k.cyl(g,.014,.018,.56+i%2*.14,'Grass',0,.28+i%2*.07,0,8);const c=k.cyl(g,.036,.036,.17,'Earthy',0,.6+i%2*.14,0,12);return g});
    k.pine(r,-.84,-.8,.95);
    const ring=[0,1].map(()=>{const o=k.add(r,new TorusGeometry(.2,.012,8,48),k.mat('cream',{transparent:true}),.28,.045,.1);o.rotation.x=Math.PI/2;o.castShadow=false;return o});
    const fish=k.group(r,.28,.3,.1);const body=k.ball(fish,.17,'Sunset',0,0,0);body.scale.set(1.35,.78,.5);
    const tail=k.extrude(fish,[[0,0],[-.2,.14],[-.15,0],[-.2,-.14]],.05,'Sunset',-.18,0,0,.012);k.extrude(fish,[[-.08,0],[.08,0],[-.06,.12]],.04,'Grains',0,.11,0,.01);
    for(const z of [-.07,.07])k.ball(fish,.022,'forest',.14,.035,z);
    return (t,time)=>{const e=ease(t);const q=e>0?(time*.62)%1:0;const j=Math.sin(Math.PI*q);const mix=clamp(e*1.4,0,1);
      fish.position.set(lerp(.28,-.12+q*.8,mix),lerp(.33,-.02+j*.82,mix),.1);fish.rotation.z=lerp(.5,lerp(1.05,-1.05,q),mix);tail.rotation.y=Math.sin(time*12)*.35*e;
      ring.forEach((o,i)=>{const p=(q+.5+i*.18)%1;o.position.x=lerp(.28,q<.5?-.12:.68,mix);const s=.7+p*1.3;o.scale.set(e?s:1-i*.35,e?s:1-i*.35,1)});
      reeds.forEach((g,i)=>g.rotation.z=Math.sin(time*2+i)*.06*e)};
  },
  trail(r,k){
    k.ground(r);
    const pts=[[-.95,1.02],[-.5,.62],[.2,.62],[.55,.2],[.05,-.18],[-.35,-.5],[.1,-1.02]].map(([x,z])=>new Vector3(x,.0,z));const cv=new CatmullRomCurve3(pts);
    const path=k.add(r,new TubeGeometry(cv,60,.15,10,false),'Grains',0,.0,0);path.scale.y=.12;path.castShadow=false;
    const trees=[k.pine(r,-.82,-.1,1.15),k.pine(r,.86,-.62,1.3),k.pine(r,.5,-.86,.85),k.pine(r,-.8,-.86,.9)];
    const s=k.group(r,.78,0,.62);k.cyl(s,.045,.05,1.16,'Earthy',0,.58,0,14);k.ball(s,.055,'Earthy',0,1.17,0);
    const arrow=(y,m,d)=>{const g=k.group(s,0,y,.0);k.extrude(g,[[-.3,-.1],[.24,-.1],[.38,0],[.24,.1],[-.3,.1]],.07,m,0,0,.05,.018);g.scale.x=d;return g};
    const a1=arrow(.98,'Sunset',-1),a2=arrow(.7,'Sky',1);
    const boot=k.group(r);k.cyl(boot,.02,.02,.36,'forest',0,.18,0,8);const pin=k.ball(boot,.105,'Sunset',0,.4,0);k.ball(boot,.045,'cream',0,.4,.075);
    return (t,time)=>{const e=ease(t);const q=e>0?.06+.86*(.5-.5*Math.cos(time*.9)):.12;const p=cv.getPoint(lerp(.12,q,e));boot.position.set(p.x,.02+e*.06*Math.abs(Math.sin(time*7)),p.z);
      a1.rotation.y=-.12*e+Math.sin(time*2.4)*.12*e;a2.rotation.y=.1*e+Math.sin(time*2+1)*.12*e;trees.forEach((g,i)=>g.rotation.z=Math.sin(time*1.7+i)*.045*e)};
  },
  event(r,k){
    k.ground(r);k.box(r,1.5,.02,.72,'Grains',0,.005,.7,.01);
    const g=k.group(r,0,0,-.32),W=1.5,D=1.18,F=D/2,H=.8;
    k.box(g,W,H,.05,'cream',0,H/2,-F,.01);for(const s of [-1,1]){k.box(g,.05,H,D,'cream',s*W/2,H/2,0,.01);k.box(g,.33,H,.05,'cream',s*.585,H/2,F,.01)}
    const inn=k.glow('Grains');k.box(g,W-.1,.03,D-.08,'Earthy',0,.015,0,.01);k.box(g,W-.14,H-.08,.03,inn,0,H/2,-F+.1,.01);
    for(const z of [-F,F])k.extrude(g,[[-.76,0],[.76,0],[0,.5]],.05,'cream',0,H-.01,z,.01);
    const a=Math.atan2(.5,.76),L=Math.hypot(.5,.76)+.16;for(const s of [-1,1]){const p=k.box(g,L,.08,D+.24,'Sky',s*.415,1.09,0,.03);p.rotation.z=-s*a}
    k.box(g,.24,1.5,.24,'stone',.5,.8,-F-.02,.03);k.box(g,.86,.05,.05,'forest',0,H-.06,F+.09,.015);
    const door=s=>{const p=k.group(g,0,0,F+.07);k.box(p,.42,.7,.04,'Earthy',0,.36,0,.012);for(const y of [.06,.36,.66])k.box(p,.42,.045,.02,'Sunset',0,y,.028,.006);const b=k.box(p,.5,.04,.018,'Sunset',0,.21,.028,.006);b.rotation.z=s*.62;p.userData.s=s;return p};
    const ds=[door(-1),door(1)];
    const tb=k.group(g,0,.02,.1);k.cyl(tb,.24,.24,.035,'Sunset',0,.27,0,32);k.cyl(tb,.03,.03,.26,'forest',0,.13,0,10);k.cyl(tb,.028,.02,.08,'Grass',0,.33,0,12);
    const PX=.92,PZ=1.0;for(const s of [-1,1])k.cyl(r,.026,.03,.98,'Earthy',s*PX,.49,PZ,12);
    const bulbs=[];const str=(A,B,n,sag)=>{const at=u=>new Vector3(lerp(A[0],B[0],u),lerp(A[1],B[1],u)-sag*Math.sin(Math.PI*u),lerp(A[2],B[2],u));k.add(r,new TubeGeometry(new CatmullRomCurve3([...Array(9)].map((_,i)=>at(i/8))),32,.009,6),'forest').castShadow=false;for(let i=1;i<n;i++){const m=k.glow('Grains'),q=at(i/n);const o=k.ball(r,.05,m,q.x,q.y-.035,q.z);o.castShadow=false;bulbs.push(m)}};
    str([-.72,.92,.3],[-PX,.96,PZ],4,.06);str([-PX,.96,PZ],[PX,.96,PZ],9,.2);str([.72,.92,.3],[PX,.96,PZ],4,.06);
    return (t,time)=>{const e=ease(t);ds.forEach(p=>p.position.x=p.userData.s*lerp(.213,.6,e));inn.emissiveIntensity=.1+e*.5;bulbs.forEach((m,i)=>{m.emissiveIntensity=.1+e*(.4+.35*Math.sin(time*5-i*.8))});tb.position.y=.02};
  }
};
const LABEL={rv:'RV',tent:'Tent',cabin:'Cabin',pond:'Fishing pond',trail:'Trail',event:'Event hall'};

/* ---------- one renderer shared by every icon ---------- */
let R=null,failed=false;
function renderer(){
  if(R||failed)return R;
  try{const r=new WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.shadowMap.enabled=true;r.shadowMap.type=PCFSoftShadowMap;r.toneMapping=NoToneMapping;r.setClearColor(0,0);R=r}catch(e){failed=true}
  return R;
}
const REST={yaw:-.62,pitch:.0};
const active=new Set();let raf=0,last=0;
function loop(now){const dt=Math.min(.05,(now-(last||now))/1000);last=now;for(const e of [...active])if(!e._step(dt))active.delete(e);if(active.size)raf=requestAnimationFrame(loop);else{raf=0;last=0}}
const wake=e=>{active.add(e);if(!raf)raf=requestAnimationFrame(loop)};
const calm=typeof matchMedia==='function'?matchMedia('(prefers-reduced-motion: reduce)'):{matches:false,addEventListener(){}};
const all=new Set();calm.addEventListener('change',()=>all.forEach(e=>{e._open=0;e._t=0;e._ty=e._tx=0;wake(e)}));

const Base=typeof HTMLElement==='undefined'?class{}:HTMLElement;
class IconElement extends Base{
  static get observedAttributes(){return['name','size','label','interactive']}
  connectedCallback(){if(!this._built)this._build();all.add(this);this._bind();this._setup()}
  disconnectedCallback(){all.delete(this);active.delete(this);this._unbind&&this._unbind();this._unbind=null}
  attributeChangedCallback(n,a,b){if(this._built&&this.isConnected&&a!==b)this._setup()}
  _build(){this._built=true;const s=this.attachShadow({mode:'open'});
    s.innerHTML='<style>:host{display:inline-block;line-height:0;touch-action:pan-y;-webkit-user-select:none;user-select:none;border-radius:10px}:host([interactive]){cursor:grab}:host(.dragging){cursor:grabbing}canvas{display:block;width:100%;height:100%}:host(:focus-visible){outline:2px solid currentColor;outline-offset:3px}</style><canvas part="canvas" aria-hidden="true"></canvas><slot></slot>';
    this._cv=s.querySelector('canvas');this._slot=s.querySelector('slot');this._ctx=this._cv.getContext('2d');
    Object.assign(this,{_yaw:0,_v:0,_px:0,_py:0,_tx:0,_ty:0,_t:0,_open:0,_time:0,_drag:null})}
  _setup(){
    const n=this.getAttribute('name'),size=parseFloat(this.getAttribute('size'))||96;this.style.width=this.style.height=size+'px';
    const live=this.hasAttribute('interactive'),label=this.getAttribute('label')||(live?LABEL[n]:'');
    if(label){this.setAttribute('role','img');this.setAttribute('aria-label',live?label+', 3D model. Arrow keys turn it, Enter plays it.':label);this.removeAttribute('aria-hidden')}else{this.setAttribute('aria-hidden','true');this.removeAttribute('role')}
    if(live)this.tabIndex=0;else this.removeAttribute('tabindex');
    if(!MODELS[n]||!renderer()){this._cv.style.display='none';this._slot.style.display='';return}
    this._slot.style.display='none';this._cv.style.display='';
    const cs=getComputedStyle(this),col={};for(const k of ['Earthy','Sky','Grass','Grains','Sunset','cream','forest','stone']){const v=cs.getPropertyValue('--'+k).trim();col[k]=/^#[0-9a-f]{6}$/i.test(v)?v:(HEX[k]||'#eae6df')}
    if(this._name!==n){
      const sc=this._scene=new Scene(),root=this._root=new Group();sc.add(root);
      sc.add(new HemisphereLight(0xffffff,0xd8cfc0,2.05));const d=new DirectionalLight(0xffffff,2.0);d.position.set(-2.4,5,3.6);d.castShadow=true;d.shadow.mapSize.set(1024,1024);d.shadow.radius=5;d.shadow.bias=-.0006;d.shadow.normalBias=.02;Object.assign(d.shadow.camera,{left:-2,right:2,top:2,bottom:-2,near:1,far:12});sc.add(d);
      this._act=MODELS[n](root,kit(col));root.position.y=-.5;
      const c=this._cam=new PerspectiveCamera(24,1,.1,40);c.position.set(0,3.5,7.6);c.lookAt(0,-.02,0);this._name=n}
    this._size=size;this._draw()}
  _bind(){
    const host=this.closest('[data-kg-hover],.amenity-card')||this;const on=(t,e,f,o)=>{t.addEventListener(e,f,o);offs.push(()=>t.removeEventListener(e,f,o))},offs=[];
    on(host,'pointerenter',e=>{if(e.pointerType==='mouse'&&!calm.matches){this._open=1;wake(this)}});
    on(host,'pointermove',e=>{if(e.pointerType!=='mouse'||calm.matches||this._drag)return;const b=host.getBoundingClientRect();this._tx=clamp((e.clientX-b.left)/b.width*2-1,-1,1);this._ty=clamp((e.clientY-b.top)/b.height*2-1,-1,1);wake(this)});
    on(host,'pointerleave',()=>{this._tx=this._ty=0;if(!this._held)this._open=0;wake(this)});
    on(host,'focusin',()=>{if(!calm.matches){this._open=1;wake(this)}});on(host,'focusout',()=>{this._open=this._held=0;wake(this)});
    on(this,'pointerdown',e=>{this._drag={x:e.clientX,m:0};this.setPointerCapture(e.pointerId);this.classList.add('dragging')});
    on(this,'pointermove',e=>{const d=this._drag;if(!d)return;const dx=e.clientX-d.x;d.x=e.clientX;d.m+=Math.abs(dx);this._yaw+=dx*.013;this._v=calm.matches?0:dx*.013*40;wake(this)});
    const up=()=>{const d=this._drag;if(!d)return;this._drag=null;this.classList.remove('dragging');if(d.m<5)this.play();wake(this)};
    on(this,'pointerup',up);on(this,'pointercancel',()=>{this._drag=null;this.classList.remove('dragging');wake(this)});
    on(this,'keydown',e=>{if(!this.hasAttribute('interactive'))return;const s={ArrowLeft:-1,ArrowRight:1}[e.key];if(s){e.preventDefault();if(calm.matches)this._yaw+=s*.35;else this._v+=s*2.4;wake(this)}else if(e.key==='Enter'||e.key===' '){e.preventDefault();this.play()}});
    this._unbind=()=>offs.forEach(f=>f())}
  /* Opens the model (door, awning, flaps...) or closes it again. */
  play(){this._open=this._open?0:1;this._held=this._open;if(calm.matches)this._t=this._open;wake(this)}
  _step(dt){
    if(!this._scene)return false;
    if(!this._drag){this._yaw+=this._v*dt;this._v*=Math.exp(-3.2*dt);
      if(!this._open&&Math.abs(this._v)<.25){const home=Math.round(this._yaw/(2*Math.PI))*2*Math.PI;this._yaw=calm.matches?this._yaw:lerp(this._yaw,home,1-Math.exp(-3*dt))}}
    const s=1-Math.exp(-9*dt);this._px=lerp(this._px,this._tx,s);this._py=lerp(this._py,this._ty,s);
    const go=this._open-this._t;this._t=calm.matches?this._open:clamp(this._t+Math.sign(go)*Math.min(Math.abs(go),dt*2.2),0,1);
    if(!calm.matches)this._time+=dt*(this._t>0?1:0);if(this._t===0)this._time=0;
    this._draw();
    const settled=!this._drag&&Math.abs(this._v)<.02&&Math.abs(this._px-this._tx)<.003&&Math.abs(this._py-this._ty)<.003&&this._t===this._open;
    const home=calm.matches||Math.abs(this._yaw-Math.round(this._yaw/(2*Math.PI))*2*Math.PI)<.004;
    return !(settled&&(this._open?calm.matches:home))}
  _draw(){
    const r=renderer();if(!r||!this._scene)return;const px=Math.round(this._size*Math.min(2,Math.max(1,window.devicePixelRatio||1)));
    if(this._cv.width!==px||this._cv.height!==px){this._cv.width=this._cv.height=px}
    if(r.domElement.width!==px||r.domElement.height!==px)r.setSize(px,px,false);
    this._root.rotation.set(this._py*.16,REST.yaw+this._yaw+this._px*.42,0);this._act(this._t,this._time);r.render(this._scene,this._cam);
    this._ctx.clearRect(0,0,px,px);this._ctx.drawImage(r.domElement,0,0)}
}
if(typeof customElements!=='undefined'&&!customElements.get('kg-icon'))customElements.define('kg-icon',IconElement);
/* React wrapper: <Icon3D name="cabin" size={96} interactive /> */
const Icon3D=p=>{const {interactive,...rest}=p||{};return window.React.createElement('kg-icon',{...rest,...(interactive?{interactive:''}:{})})};
window.Kampground=Object.assign(window.Kampground||{},{Icon3D,IconElement,iconNames:Object.keys(MODELS)});
