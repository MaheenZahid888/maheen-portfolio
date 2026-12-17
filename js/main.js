import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {MD,PIMG,PIC2} from './data.js';
const $=i=>document.getElementById(i);
const names=['About','Education','Skills','Projects','Creative','Interests','Achievements','Goals','Contact'];
function html(t){return t.trim().split('\n').map(l=>{
  l=l.replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
  if(l.startsWith('### '))return `<h3>${l.slice(4)}</h3>`;
  if(l.startsWith('- ')){const x=l.slice(2),v=x.split(' — ')[1],w={'Beginner':30,'Beginner to Intermediate':52,'Intermediate':70,'Moderate':65,'Basic':25}[v];
    return `<div class="li">${x}${w?`<i style="--w:${w}%;--n:${w/100}"></i>`:''}</div>`}
  return `<p>${l}</p>`}).join('')}
const sec=MD.split(/^## .*$/m).slice(1),S={Home:''};
names.forEach((n,i)=>S[n]=html(sec[i]));
const PR=sec[3].split(/^### /m).slice(1),ICON=['🏃','🎬','🕹️','📊','⏱️','🚗','👻','🧙','🔀'];
S.Contact+=`<h3>✉️ Drop Me a Message</h3><input id="fn" placeholder="Your name *" aria-label="Your name"><input id="fe" placeholder="Your email *" type="email" aria-label="Your email"><textarea id="fm" placeholder="Message *" rows="4" aria-label="Message"></textarea><button id="send">Send</button><p id="sent" role="status"></p><p><small>Made with creativity, curiosity, and a little bit of code.<br>© 2026 Maheen Zahid. Keep Exploring. Keep Creating.</small></p>`;
let cur=0;
const LINK={0:'GODOT-3D-INFINITE-RUNNER-GAME',2:'FrontendProject',3:'-Sorting-Algorithms-Comparison'};
function project(i){cur=(i+PR.length)%PR.length;const [title,...rest]=PR[cur].split('\n');
  const [about,more]=html(rest.join('\n')).split('<p><b>My contributions</b></p>');
  const pic=(src,alt)=>`<button class="shot pic" aria-label="Picture badi karo"><img src="${src}" alt="${alt}"><span class="tap">🔍 Tap to zoom</span></button>`;
  const shots=(PIMG[cur]?pic(PIMG[cur],title):'')+(cur==8?pic(PIC2,'Sorting algorithms overview')+'<p><small>General overview. My project covers Merge Sort and Insertion Sort.</small></p>':'');
  $('panel').innerHTML=`<h2>Projects</h2><div class="pick"><button data-p="${cur-1}" aria-label="Previous">◀</button>${PR.map((_,k)=>`<button data-p="${k}" class="${k==cur?'on':''}">${ICON[k]}</button>`).join('')}<button data-p="${cur+1}" aria-label="Next">▶</button></div>
  <div class="stage"><h3>${title}</h3><span class="st ${cur==6?'pend':''}">${cur==6?'⏳ Pending':'✅ Completed'}</span>${about}${shots}${LINK[cur]?`<p><a class="gh" href="https://github.com/MaheenZahid888/${LINK[cur]}" target="_blank" rel="noopener">🐙 View code on GitHub</a></p>`:''}<h3>My contributions</h3>${more}</div><div class="hint">▼ Scroll for more details</div>`;hud('Projects');$('panel').scrollTop=0;hint()}
function hint(){const P=$('panel'),h=P.querySelector('.hint');if(h)h.style.visibility=P.scrollTop+P.clientHeight<P.scrollHeight-30?'visible':'hidden'}
$('panel').addEventListener('scroll',hint);
/* sounds: WebAudio se, koi file nahi chahiye */
let ac;
function tone(f,to,at,dur,type='sine',vol=.12){if(!ac||ac.state!='running')return;const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+at;
  o.type=type;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+dur)}
const click=()=>{tone(900,1600,0,.09,'square',.06);tone(1800,2400,.05,.08)};
const whoosh=()=>{tone(150,900,0,1.2,'sawtooth',.05);tone(300,1800,.3,1.1);[880,1108,1318,1760].forEach((f,i)=>tone(f,f,1.6+i*.09,.5,'triangle',.08))};
/* background music: code se banti hai, default on */
const TR=[
[.18,'sawtooth',[0,7,12,7,3,10,15,10],[-24,-28],1],
[.25,'triangle',[0,null,7,null,8,null,7,3],[-24,-28,-21,-26],2,[[0,3,7],[-4,0,3],[3,7,10],[-2,2,5]]],
[.22,'triangle',[0,null,3,5,6,5,3,null],[-24,-24,-19,-18],2,[[0,3,7],[0,3,6],[5,8,12],[6,9,12]]]];
let mOn=true,mTr=0,mOut,mTimer,mNext=0,mStep=0,nb;
function mNote(n,type,t,d,v){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.value=261.6*2**(n/12);
  g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(mOut);o.start(t);o.stop(t+d)}
function noise(t,d,v,f){if(!nb){nb=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const a=nb.getChannelData(0);for(let i=0;i<a.length;i++)a[i]=Math.random()*2-1}
  const x=ac.createBufferSource(),h=ac.createBiquadFilter(),g=ac.createGain();x.buffer=nb;h.type='highpass';h.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);x.connect(h).connect(g).connect(mOut);x.start(t);x.stop(t+d)}
function kick(t){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(140,t);o.frequency.exponentialRampToValueAtTime(40,t+.15);g.gain.setValueAtTime(.45,t);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g).connect(mOut);o.start(t);o.stop(t+.2)}
function music(){
  clearInterval(mTimer);mOut?.disconnect();
  document.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',mOn&&+b.dataset.t==mTr));
  $('mute').innerHTML=mOn?'🔊 <em>Music on</em>':'🔇 <em>Music off</em>';
  if(!mOn||!ac)return;
  mOut=ac.createGain();mOut.gain.value=.5;mOut.connect(ac.destination);mStep=0;mNext=ac.currentTime+.05;
  const [d,w,m,bass,drum,ch]=TR[mTr];
  mTimer=setInterval(()=>{
    if(ac.state!='running')return;
    mOut.gain.setTargetAtTime(performance.now()<talkUntil?.15:.5,ac.currentTime,.2); /* bolte waqt music dheema */
    if(mNext<ac.currentTime)mNext=ac.currentTime;
    while(mNext<ac.currentTime+.2){const t=mNext,k=mStep,n=m[k%m.length];
      if(n!==null)mNote(n,w,t,d*1.5,w=='sawtooth'?.04:.12);
      if(k%8==0)mNote(bass[(k/8)%bass.length],'triangle',t,d*8,.14);
      if(ch&&k%8==0)ch[(k/8)%ch.length].forEach(c=>{mNote(c-12,'sawtooth',t,d*8,.022);mNote(c,'triangle',t,d*8,.035)});
      if(drum==1&&k%4==0)mNote(-30,'sine',t,.12,.3);
      if(drum==2){if(k%4==0)kick(t);if(k%8==4)noise(t,.18,.16,1500);if(k%2==1)noise(t,.04,.06,7000)}
      mStep++;mNext+=d}},50);
}
$('mute').onclick=()=>{mOn=!mOn;music();$('music').classList.toggle('mute',!mOn)};
$('mbtn').onclick=()=>{const o=$('music').classList.toggle('open');$('mbtn').setAttribute('aria-expanded',o);click()};
addEventListener('pointerdown',e=>{if(!e.target.closest('#music'))$('music').classList.remove('open')});
document.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{mTr=+b.dataset.t;mOn=true;music();$('music').classList.remove('mute','open')});
document.addEventListener('visibilitychange',()=>document.hidden?ac?.suspend():ac?.resume());
for(const k in S){const b=document.createElement('button');b.textContent=b.dataset.s=k;$('nav').append(b)}

const R=new THREE.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,2));R.setSize(innerWidth,innerHeight);document.body.prepend(R.domElement);
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(30,innerWidth/innerHeight,.02,100);
const hemi=new THREE.HemisphereLight(0xffffff,0x334466,2),key=new THREE.DirectionalLight(0xffffff,1.6),r1=new THREE.DirectionalLight(0x38f3ff,2),r2=new THREE.DirectionalLight(0xb388ff,2);
key.position.set(1,2,3);r1.position.set(-3,1,-2);r2.position.set(3,1,-2);scene.add(hemi,key,r1,r2);
const N=900,pts=new Float32Array(N*3).map((_,i)=>i%3==1?Math.random()*5-1:(Math.random()-.5)*9);
const dust=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(pts,3)),new THREE.PointsMaterial({color:0x38f3ff,size:.015,transparent:true,opacity:.7}));scene.add(dust);
const rings=[.55,.72].map((r,i)=>{const m=new THREE.Mesh(new THREE.TorusGeometry(r,.004,8,120,Math.PI*1.6),new THREE.MeshBasicMaterial({color:i?0xb388ff:0x38f3ff}));m.rotation.x=Math.PI/2;m.position.y=.02;scene.add(m);return m});
new THREE.TextureLoader().load('assets/images/background.jpg',t=>{t.mapping=THREE.EquirectangularReflectionMapping;t.colorSpace=THREE.SRGBColorSpace;scene.background=t});

function fail(t){$('sub').textContent=t}
addEventListener('error',e=>fail('Error: '+e.message));
const headFwd=new THREE.Vector3();
const root=new THREE.Group();scene.add(root);let mixer,head,faces=[],ready=false;
/* blob textures ko <img> se load karo; fetch kuch browsers mein block hota hai */
window.createImageBitmap=undefined;
new GLTFLoader().load('assets/models/maheen.glb',g=>{
  const m=g.scene;let foot;
  m.traverse(o=>{if(/^base_mesh/.test(o.name))o.visible=false;if(o.isMesh){o.frustumCulled=false;const q=o.material;
    if(q.emissiveMap){o.material=new THREE.MeshBasicMaterial({name:q.name,map:q.emissiveMap,side:q.side});}
    if(q.emissiveMap&&!q.emissiveMap.image)fail('Texture load nahi hua: '+q.name);if(o.morphTargetInfluences)faces.push(o)}
    if(/Head_05/.test(o.name))head=o;if(/LeftToeBase/.test(o.name))foot=o});
  closeZip(m);outfit(m);slim(m);m.traverse(o=>{if(o.isSkinnedMesh&&o.material.name=='Body_mt'){o.geometry.computeBoundingBox();if(o.geometry.boundingBox.min.y<70)cover(o)}});
  faces.forEach(f=>{const g=f.geometry,p=g.attributes.position;[0,14].forEach(t=>['position','normal'].forEach(n=>{const a=g.morphAttributes[n]?.[t];if(!a)return;
    for(let i=0;i<p.count;i++)if(p.getY(i)>138.8)a.setXYZ(i,0,0,0)}))});m.updateMatrixWorld(true);headFwd.set(0,0,1).applyQuaternion(head.getWorldQuaternion(new THREE.Quaternion()).invert());mixer=new THREE.AnimationMixer(m);if(g.animations[0])mixer.clipAction(g.animations[0]).play();mixer.update(0);
  root.add(m);root.updateMatrixWorld(true);
  const h=head.getWorldPosition(new THREE.Vector3()),f=foot.getWorldPosition(new THREE.Vector3());
  m.scale.setScalar(1.45/(h.y-f.y));m.updateMatrixWorld(true);
  head.getWorldPosition(h);foot.getWorldPosition(f);m.position.set(-h.x,-f.y+.05,-h.z);
  ready=true;$('go').disabled=false;$('gate').classList.add('rdy');$('gst').textContent='CLICK TO BOOT';
},undefined,e=>{$('gst').textContent='MODEL LOAD NAHI HUA';console.error(e)});

/* pant ki zip band: khule V hisse par denim patch, usi skeleton ke saath */
function closeZip(model){
  let p;model.traverse(o=>{if(o.isSkinnedMesh){o.geometry.computeBoundingBox();const b=o.geometry.boundingBox;if(Math.abs(b.min.y-77.23)<.5&&Math.abs(b.max.y-94.31)<.5)p=o}});
  if(!p)return fail('Pant mesh nahi mila');
  const g=p.geometry,P=g.attributes.position;
  const near=(x,y,z)=>{let best=0,d=1e9;for(let i=0;i<P.count;i++){const e=(P.getX(i)-x)**2+(P.getY(i)-y)**2+(P.getZ(i)-z)**2;if(e<d){d=e;best=i}}return best};
  const edge=[[-8.6,90.4,6.7],[-6.7,88.3,7.6],[-5.1,87.4,8.2],[-3,86.8,10],[-2,86.1,9.8],[0,85.4,9.8],[2.3,85.9,9.2],[3.6,86.4,8.7],[5,87.3,8.2],[6.7,88.3,7.6],[8.6,90.4,6.7]];
  const uv=near(0,83,10),pos=[],uvs=[],si=[],sw=[],idx=[],R_=6;
  edge.forEach(([x,y,z])=>{for(let r=0;r<=R_;r++){
    const t=r/R_,v=[x,(y-.4)*(1-t)+90.4*t,z*(1-t)+(6.7+2.6*(1-(x/8.6)**2))*t],n=near(...v);
    pos.push(...v);uvs.push(g.attributes.uv.getX(uv),g.attributes.uv.getY(uv));
    for(let k=0;k<4;k++){si.push(g.attributes.skinIndex.getComponent(n,k));sw.push(g.attributes.skinWeight.getComponent(n,k))}
  }});
  for(let c=0;c<edge.length-1;c++)for(let r=0;r<R_;r++){const a=c*(R_+1)+r,b=a+R_+1;idx.push(a,b,a+1,b,b+1,a+1)}
  const n=new THREE.BufferGeometry();
  n.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));n.setAttribute('uv',new THREE.Float32BufferAttribute(uvs,2));
  n.setAttribute('skinIndex',new THREE.Uint16BufferAttribute(si,4));n.setAttribute('skinWeight',new THREE.Float32BufferAttribute(sw,4));n.setIndex(idx);
  const mat=p.material.clone();mat.side=THREE.DoubleSide;
  const patch=new THREE.SkinnedMesh(n,mat);patch.frustumCulled=false;patch.position.copy(p.position);patch.quaternion.copy(p.quaternion);patch.scale.copy(p.scale);
  patch.name='zip';p.parent.add(patch);patch.bind(p.skeleton,p.bindMatrix);
}

/* naye kapde: background (gunmetal panels + cyan/red neon) se milta sci-fi suit.
   texture ki shading rakh ke brushed-metal panels, seams, rivets aur emissive neon lines */
const CY='vec3(.1,.95,1.)',PU='vec3(.62,.3,1.)';
const LIB=`
float H(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float ln(float d,float w){return 1.-smoothstep(w*.45,w,abs(d));}
float rbox(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float circ(vec2 p){vec2 id=floor(p),f=fract(p)-.5;
  float col=H(vec2(id.x,7.));if(col>.72)return 0.;                      /* this column has a bus line */
  float d=abs(f.x);float on=step(H(id)*1.,.88);                           /* occasional gaps */
  float v=ln(d,.12)*on;
  float jog=step(.8,H(id+1.));                                            /* horizontal jog to next column */
  float hz=ln(f.y,.12)*step(abs(f.x-.25),.25)*jog*step(H(vec2(id.x+1.,7.)),.72);
  float node=(1.-smoothstep(.08,.14,length(f-vec2(0.,.0))))*jog;
  return max(max(v,hz),node);}
void G(float a,vec3 c){if(a>glw_){glw_=a;gc_=c;}}
`;
function paint(o,color,gain,lines,tex=1){
  const mat=o.material.clone(),c=new THREE.Color(color);
  mat.onBeforeCompile=sh=>{
    sh.vertexShader='varying vec3 vP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
    sh.fragmentShader='varying vec3 vP;\nfloat glw_=0.;vec3 gc_=vec3(0.);\n'+LIB+sh.fragmentShader
    .replace('#include <map_fragment>',`#include <map_fragment>
    float l=dot(diffuseColor.rgb,vec3(.3,.6,.1));
    vec3 base=vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})*(.45+l*${gain.toFixed(2)});
    float hx=vP.x+vP.z*.8;
    float brush=.5+.5*sin(vP.y*46.+sin(hx*2.3)*3.);
    if(${tex}==1){ /* armour panels: seams + rivets + brushed metal */
      vec2 pc=vec2(hx*.11,vP.y*.09),pf=abs(fract(pc+.5)-.5),rc=abs(fract(pc+.5)-.5);
      float seam=1.-smoothstep(.0,.03,min(pf.x,pf.y)),rivet=1.-smoothstep(.04,.07,length(rc-vec2(.44,.44)));
      base*=(.8+.22*brush)*(1.-.6*seam);base+=vec3(.5,.7,.9)*rivet*.07;
    }else if(${tex}==2){ /* fine diamond tech-mesh */
      vec2 q=vec2(hx,vP.y)*1.5;
      float net=1.-smoothstep(.0,.1,min(abs(fract(q.x+q.y*.5)-.5),abs(fract(q.x-q.y*.5)-.5)));
      base=base*(.75+.25*brush)+vec3(.02,.07,.1)*net;
    }
    diffuseColor.rgb=base;
    ${lines}
    diffuseColor.rgb=mix(diffuseColor.rgb,gc_*.55,clamp(glw_*1.3,0.,1.));`)
    .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    totalEmissiveRadiance+=gc_*glw_*1.7;`);
  };
  mat.customProgramCacheKey=()=>color+lines+tex;o.material=mat;
}
function outfit(model){
  const list=[];model.traverse(o=>{if(o.isSkinnedMesh&&o.name!='zip')list.push(o)});
  let pant;
  const JACKET=`
    float ax=abs(vP.x),fr=step(0.,vP.z),sl=step(17.,ax),y=vP.y;
    vec2 gq=abs(fract(vec2(hx,y)*.8)-.5);
    diffuseColor.rgb+=vec3(.0,.035,.045)*(1.-smoothstep(.02,.09,.5-max(gq.x,gq.y)))*step(122.,y);
    /* sleeves: bands + circuit boxes */
    G(ln(y-116.-(ax-24.)*.3,.8)*sl,${CY});G(ln(y-113.6-(ax-24.)*.3,.45)*sl,${PU});
    G(ln(y-107.,.8)*sl,${PU});G(ln(y-101.,.55)*sl,${CY});
    G(ln(rbox(vec2(ax-23.,y-123.),vec2(2.6,4.),1.),.35)*fr,${CY});
    G(circ(vec2(hx,y)*.34)*sl*.9,${CY});
    /* body: angled panel lines */
    G(ln(ax-9.-(y-110.)*.22,.45)*(1.-sl)*fr,${CY});
    G(ln(ax-11.5-(y-110.)*.22,.3)*(1.-sl)*fr,${PU});
    G(ln(y-91.,.6),${CY});`;
  list.forEach(o=>{o.geometry.computeBoundingBox();const {min,max}=o.geometry.boundingBox,is=(a,b)=>Math.abs(min.y-a)<.5&&Math.abs(max.y-b)<.5;
    if(is(88.63,133.61))paint(o,'#0b0f1b',.45,JACKET,0);
    /* fur collar: white with icy tint */
    else if(is(125.4,136.07))paint(o,'#dcecff',3.4,'',2);
    /* inner top: black, glowing V-neckline, mesh chest */
    else if(is(100.81,129.9))paint(o,'#0b0f1a',.5,`
      float ax=abs(vP.x),fr=step(0.,vP.z),v=vP.y-115.5-ax*.62;
      vec2 gq=abs(fract(vec2(vP.x,vP.y)*.95)-.5);
      float grid=1.-smoothstep(.02,.1,.5-max(gq.x,gq.y));
      diffuseColor.rgb+=vec3(.02,.13,.15)*grid*(v>0.?1.:.3);
      G(ln(v,.75)*fr,${CY});G(ln(v+1.7,.28)*fr*step(ax,9.),${CY});      /* V lines */
      G(ln(vP.y-(122.+ax*ax*.11),.7)*fr*step(ax,8.),${PU});             /* neckline trim */
      float sx=6.2+pow((vP.y-108.)/7.,2.)*1.6;
      G(ln(ax-sx,.3)*fr*step(101.,vP.y)*step(v,-1.),${PU});             /* side curves */
      G(ln(ax-sx-1.3,.22)*fr*step(101.,vP.y)*step(v,-1.),${CY});
      G(ln(vP.y-104.5-ax*ax*.02,.45),${CY});                            /* underbust */`,0);
    /* shoes: black platform, glowing outlines + ankle bands */
    else if(is(1.02,17.9))paint(o,'#0c1018',1.2,`
      float lx=abs(vP.x)-5.5,fr=step(-2.,vP.z);
      G(ln(vP.y-4.2,.7),${CY});G(ln(vP.y-6.2,.45),${PU});
      G(ln(vP.y-11.5,.7),${CY});G(ln(vP.y-13.6,.5),${PU});
      G(ln(lx,.35)*fr*step(7.,vP.y)*step(vP.y,17.),${CY});
      G(circ(vec2(hx,vP.y)*.4)*step(7.,vP.y)*.9,${PU});`,1);
    /* legs: mesh stockings, knee armour plates, glowing traces */
    else if(is(9.22,66.97))paint(o,'#090b12',1.0,`
      vec2 lp=vec2(abs(vP.x)-7.4,vP.y-36.);float fr=step(-1.,vP.z);
      float pl=rbox(lp,vec2(3.9,5.3),1.6);
      G(ln(pl,.7)*fr,${CY});G(ln(rbox(lp,vec2(2.3,3.5),.9),.4)*fr,${PU});
      if(pl<0.&&fr>0.)diffuseColor.rgb=diffuseColor.rgb*.5+vec3(.0,.04,.07);
      float seg=step(11.,vP.y)*step(vP.y,60.);
      G(ln(lp.x,.5)*fr*seg*(1.-step(30.,vP.y)*step(vP.y,42.)),${CY});    /* front line */
      G(ln(abs(lp.x)-4.3,.4)*seg*.9,${PU});                               /* side lines */
      G(circ(vec2(hx,vP.y)*.28)*seg*step(abs(lp.x),4.)*.85*(1.-step(30.,vP.y)*step(vP.y,42.)),${CY});
      G(ln(vP.y-61.5,1.0),${CY});G(ln(vP.y-64.3,.7),${PU});               /* thigh bands */`,2);
    /* shorts: charcoal, glowing hem + side circuits */
    else if(is(77.23,94.31)){paint(o,'#0a0d15',1.0,`
      float ax=abs(vP.x);
      G(ln(vP.y-79.3,.6),${CY});G(ln(vP.y-91.,.6),${PU});
      G(circ(vec2(hx,vP.y)*.3)*step(10.,ax)*.9,${CY});
      G(ln(ax-9.,.35)*step(vP.y,90.),${PU});
      float b=step(0.,vP.z);G(ln(vP.y-86.,.35)*b*step(ax,3.)+ln(vP.y-84.8,.3)*b*step(ax,2.),${CY});`,2);pant=o}
  });
  if(pant)model.getObjectByName('zip').material=Object.assign(pant.material,{side:THREE.DoubleSide});
}

/* skin wale pet aur thighs par black ribbed kapda; haath, gardan, chehra skin hi rehte hain */
function cover(o){
  const mat=o.material.clone();
  mat.onBeforeCompile=sh=>{
    sh.vertexShader='varying vec3 vP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
    sh.fragmentShader='varying vec3 vP;\n'+sh.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
    if(vP.y<108.&&abs(vP.x)<19.){
      float rib=.5+.5*sin(vP.x*5.5),weave=.5+.5*sin(vP.y*7.);
      diffuseColor.rgb=vec3(.007,.007,.012)*(.7+rib*1.1+weave*.35);
    }
    if(vP.y>93.&&vP.y<105.&&abs(vP.x)<19.){ /* corset */
      float ax=abs(vP.x),g=0.;vec3 gc=vec3(.1,.95,1.);
      diffuseColor.rgb=vec3(.008,.011,.022);
      g=max(g,1.-smoothstep(.2,.45,abs(vP.y-102.5-ax*ax*.03)));
      g=max(g,1.-smoothstep(.2,.45,abs(vP.y-95.5)));
      g=max(g,(1.-smoothstep(.12,.3,abs(ax-4.2-(vP.y-99.)*.18)))*step(95.5,vP.y)*step(vP.y,102.5));
      float t=(1.-smoothstep(.2,.4,abs(ax-7.)))*step(96.5,vP.y)*step(vP.y,100.);
      diffuseColor.rgb=mix(diffuseColor.rgb,gc*.7,g);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.6,.25,1.),t);
    }`);
  };
  mat.customProgramCacheKey=()=>'cover';o.material=mat;
}

/* chest ka ubhaar kam: aage nikle vertices ko andar dabao (body aur kapde saath) */
function slim(model){
  const done=new Set(),S=THREE.MathUtils.smoothstep;
  model.traverse(o=>{if(!o.isSkinnedMesh)return;const P=o.geometry.attributes.position;if(done.has(P))return;done.add(P);
    for(let i=0;i<P.count;i++){const x=Math.abs(P.getX(i)),y=P.getY(i),z=P.getZ(i);if(z<=7)continue;
      const w=S(y,103,111)*(1-S(y,120,127))*(1-S(x,12,17));if(w)P.setZ(i,z-(z-7)*.5*w)}
    P.needsUpdate=true});
}

/* timeline: rise 0-2.2s, talk 2.2-5.6, twirl 5.6-8.6, then home */
let t0=null,state='wait',talkUntil=0,spin=0;
/* voice clips: [shuru, khatam] seconds mein */
const CLIP={start:[0,3.3],touch:[3.35,6.5],wohoo:[6.6,7.55],card:[26.95,29.88],
  About:[7.6,9.3],Education:[9.35,11.15],Skills:[11.25,13],Projects:[13.1,14.65],Creative:[14.75,16.55],
  Interests:[16.65,20.35],Achievements:[20.45,22.25],Goals:[22.35,24.6],Contact:[24.75,26.85]};
let vbuf,vsrcs=[],vjob=0;
function stopVoice(){vjob++;vsrcs.forEach(v=>{try{v.stop()}catch(e){}});vsrcs=[];talkUntil=0}
async function say(...clips){
  stopVoice();const job=vjob;ac||=new AudioContext();
  if(ac.state!='running'){ac.resume();await new Promise(r=>setTimeout(r,80));if(job!=vjob||ac.state!='running')return}
  vbuf||=fetch('assets/audio/voice.mp3').then(r=>r.arrayBuffer()).then(b=>ac.decodeAudioData(b));
  const buf=await vbuf;if(job!=vjob)return;
  let d=0;
  for(const [from,to] of clips){const v=ac.createBufferSource();v.buffer=buf;v.connect(ac.destination);v.start(ac.currentTime+d,from,to-from);vsrcs.push(v);d+=to-from+.1}
  talkUntil=performance.now()+d*1000;
}
addEventListener('click',e=>{const t=e.target,k=t.dataset?.s;
  if(k){if(CLIP[k])say(CLIP.wohoo,CLIP[k]);else stopVoice()}
  else if(t.closest('#panel [data-p]'))say(CLIP.wohoo);
  else if(t.closest('#panel .card')&&!t.closest('input,textarea,#send'))say(CLIP.card)});
const clearSub=ms=>setTimeout(()=>{if(performance.now()>talkUntil)$('sub').textContent=''},ms);
let said=false;
const BLOG=[[.2,'NEURAL LINK','OK'],[1.4,'AVATAR LOAD','OK'],[2.8,'CREATIVE CORE','OK'],[4.3,'DEV MODE','ARMED'],[6,'WELCOME','VISITOR']];
let hudT=0,hudFx=[0,0];
function hudStop(){clearInterval(hudT);document.body.classList.remove('intro')}
function hudStart(){
  hudStop();document.body.classList.add('intro');hudFx=[0,0];
  const lg=$('blog'),np=document.querySelector('.np'),bu=document.querySelector('.burst'),fl=document.querySelector('.flash');
  lg.innerHTML='';np.classList.remove('on');bu.classList.remove('go');fl.classList.remove('go');
  let n=0;
  hudT=setInterval(()=>{
    const s=(performance.now()-t0)/1000,p=Math.min(100,Math.round(s/8.7*100));
    $('sbf').style.width=p+'%';$('spc').textContent=String(p).padStart(3,'0')+'%';
    while(n<BLOG.length&&s>BLOG[n][0]){const[,a,b]=BLOG[n++];const d=document.createElement('div');d.innerHTML='&gt; '+a+' ... <b>'+b+'</b>';lg.append(d)}
    if(s>5.6&&!hudFx[0]){hudFx[0]=1;bu.classList.add('go');fl.classList.add('go')}
    if(s>6.4&&!hudFx[1]){hudFx[1]=1;np.classList.add('on')}
  },60);
}
function intro(){hudStart();document.body.classList.remove('home','open');speechSynthesis?.cancel();$('sub').textContent='';t0=performance.now();state='intro';said=false;stopVoice();$('skip').style.display='block';$('gate').classList.add('off')}
function home(){hudStop();state='home';document.body.classList.add('home');$('skip').style.display='none';clearSub(1200);show('Home');spin=0}
function show(k){document.body.classList.toggle('open',k!='Home');$('panel').innerHTML=`<h2>${k}</h2>${S[k]}`;if(k=='Projects')project(0);else hud(k);$('panel').scrollTop=0;
  rx=null;$('emo').style.opacity=0;const P=$('panel');P.classList.remove('boot');void P.offsetWidth;P.classList.add('boot');if(k!='Home'){react(k);fx(k)}
  document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.s==k));if(k=='Home')spin=Math.PI*2}
const start=()=>{ac||=new AudioContext();ac.resume();click();music();whooshed=false;intro()};$('gate').onclick=()=>{if(ready)start()};let whooshed=false;['pointerdown','keydown','touchstart'].forEach(e=>addEventListener(e,()=>{if(!ac||ac.state=='running')return;
  ac.resume().then(()=>{if(state=='intro'){const s=(performance.now()-t0)/1000;if(s<3.1)say([CLIP.start[0]+s,CLIP.start[1]])}})},{capture:true}));$('replay').onclick=start;$('skip').onclick=()=>{stopVoice();home()};
addEventListener('click',e=>{const s=e.target.dataset?.s,p=e.target.closest('[data-p]');if(s||p||e.target==R.domElement)click();if(p)project(+p.dataset.p);if(s)show(s);
  if(p||(s&&s!='Home')){ac||=new AudioContext();ac.resume();spin=Math.PI*2;tone(250,1400,0,.45,'sawtooth',.06);[880,1320,1760].forEach((f,k)=>tone(f,f,.3+k*.08,.25,'triangle',.08))}
  else if(e.target==R.domElement&&state=='home'){say(CLIP.touch);spin=Math.PI*2;clearSub(3500)}});
let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/innerWidth-.5;my=e.clientY/innerHeight-.5});
addEventListener('resize',()=>{cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();R.setSize(innerWidth,innerHeight)});

const ease=x=>{x=Math.min(1,Math.max(0,x));return x<.5?4*x*x*x:1-(-2*x+2)**3/2},L=THREE.MathUtils.lerp;
/* game window: title bar, har block ek card */
let typer;
function hud(k){
  const P=$('panel'),h=P.querySelector('h2');if(!h||k=='Home')return;
  P.dataset.k=k;
  if(!P.querySelector('.stage')){let box,head=false;
    [...P.children].forEach(el=>{if(el==h)return;const t=el.tagName=='H3';
      if(t||!box){box=document.createElement('div');box.className='card';el.before(box);head=t}
      box.append(el)});
    P.querySelectorAll('.card').forEach((c,i)=>{c.style.animationDelay=.2+i*.14+'s';if(i<6)tone(700+i*140,900+i*140,.2+i*.14,.07,'square',.035)})}
  P.insertAdjacentHTML('afterbegin',`<div class="bar">▣<span>${k.toUpperCase()}</span><button data-s="Home" aria-label="Close">✕</button></div>`);
  clearInterval(typer);let n=0;typer=setInterval(()=>{h.textContent=k.slice(0,++n)+(n<k.length?'▌':'');if(n>=k.length)clearInterval(typer)},55);
}
/* model ka reaction har section ke saath */
const REACT={About:['wave','👋'],Education:['think','🎓'],Skills:['cheer','⚡'],Projects:['jump','🚀'],Creative:['spin','🎨'],Interests:['sway','🎮'],Achievements:['victory','🏆'],Goals:['point','🎯'],Contact:['wave','💌']};
let rx=null,saved=[];const BONE={};
function twist(name,axis,ang){
  const b=BONE[name]||(BONE[name]=root.getObjectByName(name));if(!b)return;saved.push([b,b.quaternion.clone()]);
  const local=axis.clone().applyQuaternion(b.parent.getWorldQuaternion(new THREE.Quaternion()).invert());
  b.quaternion.premultiply(new THREE.Quaternion().setFromAxisAngle(local,ang));b.updateMatrixWorld(true);
}
/* cyber FX: data particles, scroll par card print, heading decrypt, 3D tilt, XP */
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,FX=$('fx').getContext('2d'),seen=new Set();
let bits=[],io;
function burst(x0,y0,to,n){if(still)return;const c=$('fx');if(c.width!=innerWidth||c.height!=innerHeight){c.width=innerWidth;c.height=innerHeight}
  const run=!bits.length,t=performance.now();
  for(let i=0;i<n;i++){const a=Math.random()*7,d=40+Math.random()*130;
    bits.push({x0,y0,x1:to?to.left+Math.random()*to.width:x0+Math.cos(a)*d,y1:to?to.top+Math.random()*to.height:y0+Math.sin(a)*d,t:t+Math.random()*250,s:3+Math.random()*7,col:['#38f3ff','#b388ff','#ffffff'][i%3],ch:i%5?'':(i%2?'1':'0')})}
  if(run)requestAnimationFrame(draw)}
function draw(now){FX.clearRect(0,0,innerWidth,innerHeight);
  bits=bits.filter(b=>now-b.t<650);
  bits.forEach(b=>{const u=Math.max(0,(now-b.t)/650),e=1-(1-u)**3,x=b.x0+(b.x1-b.x0)*e,y=b.y0+(b.y1-b.y0)*e-Math.sin(u*3.14)*60;
    FX.globalAlpha=1-u*u;FX.fillStyle=b.col;if(b.ch){FX.font='700 18px monospace';FX.fillText(b.ch,x,y)}else FX.fillRect(x,y,b.s,b.s)});
  FX.globalAlpha=1;if(bits.length)requestAnimationFrame(draw)}
function decrypt(el){const text=el.textContent,g='01#<>/_$%';let n=0;
  const id=setInterval(()=>{n+=2;el.textContent=[...text].map((c,i)=>i<n||c==' '?c:g[Math.random()*g.length|0]).join('');if(n>=text.length+1){el.textContent=text;clearInterval(id)}},35)}
function fx(k){
  const P=$('panel');io?.disconnect();let q=0,last=0;
  io=new IntersectionObserver(list=>list.forEach(x=>{if(!x.isIntersecting)return;const c=x.target,now=performance.now();io.unobserve(c);
    if(now-last>100)q=0;last=now;const d=still?0:350+q++*180;
    setTimeout(()=>{c.classList.add('go');const h=c.querySelector('h3');if(h&&!still)decrypt(h);tone(500,1800,0,.12,'sawtooth',.025)},d);
    c.querySelectorAll('.li').forEach((li,i)=>li.style.animationDelay=(d/1000+.45+i*.06)+'s')}),{root:P,threshold:.05});
  P.querySelectorAll('.card').forEach(c=>io.observe(c));
  const v=head.getWorldPosition(new THREE.Vector3()).project(cam),r=P.getBoundingClientRect();
  burst((v.x+1)/2*innerWidth,(1-v.y)/2*innerHeight,r,110);
  const first=seen.size<names.length;seen.add(k);
  P.querySelector('.bar')?.querySelector('button').insertAdjacentHTML('beforebegin',`<small>XP ${seen.size}/${names.length}</small><div class="xp"><i style="width:${seen.size/names.length*100}%"></i></div>`);
  if(first&&seen.size==names.length){$('toast').className='on';[523,659,784,1046].forEach((f,i)=>tone(f,f,i*.12,.3,'square',.07));burst(innerWidth/2,innerHeight-60,null,160);setTimeout(()=>$('toast').className='',4000)}
}
$('panel').addEventListener('pointermove',e=>{const c=e.target.closest('.card');if(!c||e.pointerType=='touch')return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.style.setProperty('--ry',(x-.5)*9+'deg');c.style.setProperty('--rx',(.5-y)*9+'deg');c.style.setProperty('--gx',x*100+'%');c.style.setProperty('--gy',y*100+'%')});
$('panel').addEventListener('click',e=>{if(e.target.closest('.card')&&!e.target.closest('input,textarea,button')){burst(e.clientX,e.clientY,null,30);tone(1200,2600,0,.08,'square',.04)}});
function react(k){
  const [type,emo]=REACT[k];rx={type,t:performance.now()};$('emo').textContent=emo;
  const f={wave:600,think:420,cheer:760,jump:520,spin:680,sway:480,victory:880,point:560}[type];
  tone(120,f*2,0,.35,'sawtooth',.05);[1,1.25,1.5,2].forEach((m,i)=>tone(f*m,f*m,.1+i*.07,.14,'square',.045));
  if(type=='spin')spin=Math.PI*2;
}
function pose(now,el){
  if(!rx)return;const e=(now-rx.t)/1000;if(e>3){rx=null;$('emo').style.opacity=0;return}
  const w=Math.min(1,e/.35,(3-e)/.45),t=rx.type,a=root.rotation.y;
  root.updateMatrixWorld(true);
  const fwd=new THREE.Vector3(Math.sin(a),0,Math.cos(a)),side=new THREE.Vector3(Math.cos(a),0,-Math.sin(a));
  const arm=(L_,up,bend=0)=>{const sg=L_?1:-1,n=L_?['LeftArm_0100','LeftForeArm_0101']:['RightArm_0165','RightForeArm_0166'];
    twist('Shibahu_'+n[0],fwd,sg*up*w);if(bend)twist('Shibahu_'+n[1],fwd,sg*bend*w)};
  if(t=='wave')arm(true,1.7,1+Math.sin(el*11)*.45);
  if(t=='cheer'){twist('Shibahu_Head_05',fwd,Math.sin(e*4)*.14*w);twist('Shibahu_Spine1_02',side,Math.sin(e*7)*.05*w);arm(true,.15);arm(false,.15)}
  if(t=='jump'){twist('Shibahu_Head_05',fwd,.12*w);twist('Shibahu_Spine1_02',fwd,Math.sin(e*4)*.05*w);twist('Shibahu_RightForeArm_0166',side,-.6*w)}
  if(t=='victory'){arm(true,.25);arm(false,.25)}
  if(t=='spin')arm(true,.3);
  if(t=='point')arm(true,.6);
  if(t=='think'){twist('Shibahu_RightForeArm_0166',side,-2.2*w);twist('Shibahu_Head_05',fwd,.22*w)}
  if(t=='sway'){twist('Shibahu_Spine1_02',fwd,Math.sin(el*5)*.16*w);arm(true,.6);arm(false,.6)}
  if(t=='jump'||t=='cheer'||t=='victory')root.position.y+=Math.abs(Math.sin(e*5))*.025*w;
}
document.addEventListener('pointerover',e=>{if(e.target.closest('#panel .card,button'))tone(1500,1900,0,.04,'sine',.025)});
addEventListener('click',e=>{const pic=e.target.closest('.shot.pic');
  if(pic){$('zoom').firstChild.src=pic.firstChild.src;$('zoom').className='on';click()}else if(e.target.closest('#zoom'))$('zoom').className='';
  if(e.target.id=='send'){click();sendMsg(e.target)}});
const MY_EMAIL='maheenzahid888@gmail.com';
async function sendMsg(btn){
  const out=$('sent'),f=['fn','fe','fm'].map($),[name,email,message]=f.map(x=>x.value.trim());
  if(!name||!/^\S+@\S+\.\S+$/.test(email)||!message){out.textContent='Please fill in your name, a valid email and a message.';return}
  btn.disabled=true;btn.textContent='Sending…';out.textContent='';
  try{
    const r=await fetch('https://formsubmit.co/ajax/'+MY_EMAIL,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
      body:JSON.stringify({name,email,message,_subject:'Portfolio message from '+name,_replyto:email,_template:'table',_captcha:'false'})});
    const d=await r.json();if(!r.ok||String(d.success)!='true')throw 0;
    f.forEach(x=>x.value='');btn.textContent='Sent ✓';
    out.textContent='✅ Message sent! Thank you, '+name+'. I will reply soon.';
    tone(523,523,0,.15,'square',.06);tone(784,784,.12,.15,'square',.06);tone(1046,1046,.24,.3,'square',.06);
    const r2=btn.getBoundingClientRect();burst(r2.left+r2.width/2,r2.top,null,60);
    setTimeout(()=>{btn.textContent='Send';btn.disabled=false},2500);return;
  }catch{
    /* fallback: user ka mail app khol do, message pehle se likha hua */
    out.innerHTML='⚠️ Direct send failed. <a href="mailto:'+MY_EMAIL+'?subject='+encodeURIComponent('Portfolio message from '+name)+'&body='+encodeURIComponent(message+'\n\n— '+name+' ('+email+')')+'">Click here to send it with your email app</a>.';
    btn.textContent='Send';
  }
  btn.disabled=false;
}
$('panel').addEventListener('pointermove',e=>{const r=$('panel').getBoundingClientRect();$('panel').style.setProperty('--mx',e.clientX-r.left+'px');$('panel').style.setProperty('--my',e.clientY-r.top+'px')});
/* model ke ird-gird holographic HUD: rings, screens, drone, cubes, icons */
function makeHolo(){
  const C='#38f3ff',P='#b388ff',g=new THREE.Group(),floor=new THREE.Group(),mats=[],floaters=[],spinners=[];
  g.visible=floor.visible=false;scene.add(g,floor);
  const mat=(o,max=1)=>{const m=new THREE.MeshBasicMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,...o});mats.push([m,max]);return m};
  const float=(o,x,y,z,amp=.02)=>{o.position.set(x,y,z);g.add(o);floaters.push([o,y,amp,floaters.length*1.3]);return o};
  /* canvas par bana hua flat ya muda hua screen */
  function card(w,h,draw,bend=0){
    const c=document.createElement('canvas');c.width=w*1000;c.height=h*1000;const x=c.getContext('2d');
    const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;
    const paint=()=>{x.clearRect(0,0,c.width,c.height);x.lineWidth=3;x.strokeStyle=x.fillStyle=C;x.shadowColor=C;x.shadowBlur=10;draw(x,c.width,c.height);t.needsUpdate=true};
    paint();document.fonts.ready.then(paint);
    const geo=new THREE.PlaneGeometry(w,h,24,1),p=geo.attributes.position;
    for(let i=0;i<p.count;i++)p.setZ(i,bend*(p.getX(i)/w*2)**2);
    return new THREE.Mesh(geo,mat({map:t}));
  }
  const line=(x,...p)=>{x.beginPath();p.forEach(([a,b],i)=>i?x.lineTo(a,b):x.moveTo(a,b));x.stroke()};
  const dot=(x,a,b,r=6)=>{x.beginPath();x.arc(a,b,r,0,7);x.fill()};
  const dial=(x,a,b,r)=>{[[1,0,5],[.78,1,12],[.52,2.5,4],[.28,4,8]].forEach(([k,s,w],i)=>{x.lineWidth=w;x.strokeStyle=i%2?P:C;x.beginPath();x.arc(a,b,r*k,s,s+4.8);x.stroke()});x.lineWidth=3;x.strokeStyle=C};
  const glass=(x,w,h)=>{x.save();x.shadowBlur=0;x.fillStyle='#38f3ff22';x.fillRect(8,8,w-16,h-16);x.restore();x.strokeRect(8,8,w-16,h-16);
    [[8,8,1,1],[w-8,8,-1,1],[8,h-8,1,-1],[w-8,h-8,-1,-1]].forEach(([a,b,i,j])=>{x.lineWidth=9;line(x,[a,b+40*j],[a,b],[a+40*i,b]);x.lineWidth=3})};
  const bars=(x,a,b,n)=>{for(let i=0;i<n;i++){const h=18+(i*37%50);x.fillStyle=i%3?C:P;x.fillRect(a+i*20,b-h,11,h)}x.fillStyle=C};
  const rows=(x,a,b,n,w)=>{for(let i=0;i<n;i++){x.fillStyle=i%3==2?P:C;x.fillRect(a,b+i*20,w*(.45+(i*29%55)/100),6)}x.fillStyle=C};

  float(card(.38,.42,(x,w,h)=>{glass(x,w,h);dial(x,w*.45,h*.42,105);bars(x,w*.42,h-30,9);rows(x,28,h-95,4,100)},.07),-.53,.76,-.05).rotation.y=.3;
  float(card(.36,.48,(x,w,h)=>{glass(x,w,h);dial(x,w*.38,h*.34,95);rows(x,w*.64,45,9,100);bars(x,40,h-40,13);rows(x,40,h*.64,4,270)},.07),.63,.95,-.1).rotation.y=-.3;
  float(card(.3,.24,(x,w,h)=>{glass(x,w,h);dial(x,85,h/2,58);rows(x,170,55,7,110)},.04),.54,.36,.05).rotation.y=-.35;
  float(card(.34,.26,(x,w,h)=>{x.font="700 34px 'Chakra Petch',sans-serif";x.fillText('SYSTEM ACTIVE',10,40);line(x,[10,56],[w-20,56]);line(x,[10,56],[10,h-20]);rows(x,30,80,8,240)}),-.64,1.2,-.1);
  float(card(.24,.09,(x,w,h)=>{glass(x,w,h);x.font="700 40px 'Chakra Petch',sans-serif";x.textAlign='center';x.fillText('DEV MODE',w/2,h/2+14)}),.4,.73,.1);
  float(card(.3,.16,(x,w,h)=>{x.font="700 80px 'Chakra Petch',sans-serif";x.fillText('</>',100,85);line(x,[14,h-12],[60,h-45],[w-10,h-45]);dot(x,14,h-12,10)}),.43,1.53,0);
  float(card(.2,.13,(x,w,h)=>{x.lineWidth=7;x.beginPath();x.roundRect(14,20,w-28,h-40,45);x.stroke();line(x,[45,65],[85,65]);line(x,[65,45],[65,85]);[[140,50],[165,70],[140,90],[115,70]].forEach(([a,b])=>dot(x,a,b-5,8))}),-.42,.27,.2).rotation.z=-.15;
  /* circuit lines dono taraf */
  [-1,1].forEach(s=>{const m=card(.3,.3,(x,w,h)=>{if(s<0){x.translate(w,0);x.scale(-1,1)}[[40,110],[95,150],[150,150],[205,190],[260,230]].forEach(([y,n],i)=>{x.strokeStyle=x.fillStyle=i%2?P:C;line(x,[0,y],[n,y],[n+40,y-30],[w-20,y-30]);dot(x,w-20,y-30,9)})});float(m,s*.86,s<0?.72:1.12,-.25,.008)});

  /* cubes aur sparkles */
  [[-.53,1.04,.06],[-.56,.44,.1],[.68,1.36,.1],[.82,.63,.07]].forEach(([x,y,s])=>{
    const box=new THREE.BoxGeometry(s,s,s),c=new THREE.Mesh(box,mat({color:0xb388ff},.4));
    c.add(new THREE.LineSegments(new THREE.EdgesGeometry(box),new THREE.LineBasicMaterial({color:0xd9c2ff})));float(c,x,y,.05,.035);spinners.push(c)});
  const stars=[[-.63,.14,P],[-.2,1.72,C],[.5,1.3,C],[.76,.12,P],[.55,.08,C]].map(([x,y,col])=>{
    const m=card(.09,.09,(k)=>{k.fillStyle=col;k.shadowColor=col;k.beginPath();k.moveTo(45,2);k.quadraticCurveTo(45,45,88,45);k.quadraticCurveTo(45,45,45,88);k.quadraticCurveTo(45,45,2,45);k.quadraticCurveTo(45,45,45,2);k.fill()});
    return float(m,x,y,.15,.01)});

  /* udne wala drone */
  const drone=new THREE.Group(),white=mat({color:0xdfe8f5}),glow=mat({color:0x38f3ff});
  const ball=(r,m,x,y,z)=>{const s=new THREE.Mesh(new THREE.SphereGeometry(r,24,16),m);s.position.set(x,y,z);drone.add(s);return s};
  ball(.09,white,0,0,0);ball(.066,mat({color:0x0a1830}),0,0,.045);ball(.022,glow,0,0,.112);
  [-1,1].forEach(s=>{ball(.03,white,s*.095,0,0);
    const fin=new THREE.Mesh(new THREE.ConeGeometry(.022,.13,4),white);fin.position.set(s*.13,.065,0);fin.rotation.z=-s*.6;drone.add(fin);
    const tip=new THREE.Mesh(new THREE.ConeGeometry(.01,.06,4),glow);tip.position.set(s*.175,.13,0);tip.rotation.z=-s*.6;drone.add(tip)});
  const jet=new THREE.Mesh(new THREE.ConeGeometry(.035,.11,16,1,true),mat({color:0x38f3ff},.45));jet.position.y=-.135;jet.rotation.x=Math.PI;drone.add(jet);
  float(drone,-.47,1.47,.05,.04);

  /* pairon ke neeche platform */
  [[.3,.006,C],[.42,.014,C],[.62,.004,P],[.78,.006,C],[.9,.004,P]].forEach(([r,t,col])=>{
    const m=new THREE.Mesh(new THREE.TorusGeometry(r,t,8,128),mat({color:col},.85));m.rotation.x=Math.PI/2;m.position.y=.015;floor.add(m)});
  const disc=new THREE.Mesh(new THREE.CircleGeometry(.62,64),mat({color:0x38f3ff},.1));disc.rotation.x=-Math.PI/2;disc.position.y=.01;floor.add(disc);
  const beam=new THREE.Mesh(new THREE.CylinderGeometry(.62,.62,.22,64,1,true),mat({color:0x38f3ff},.07));beam.position.y=.12;floor.add(beam);

  let a=0;
  return (el,dt,on)=>{
    a=Math.max(0,Math.min(1,a+(on?dt:-dt*3)));
    g.visible=floor.visible=a>0;if(!a)return;
    mats.forEach(([m,max])=>m.opacity=a*max);
    g.traverse(o=>{if(o.isLineSegments){o.material.transparent=true;o.material.opacity=a}});
    /* chhoti screen par side mein kat na jaye */
    const wide=innerWidth>760,half=innerWidth*(wide?.26:.5)/innerHeight*(wide?2.3:3),k=Math.max(.6,Math.min(1,half/.98));
    g.scale.set(k,1,1);floor.scale.set(k,1,k);
    g.children.forEach(o=>o.scale.x=1/k*Math.min(1,k+.08));
    floaters.forEach(([o,y,amp,ph])=>o.position.y=still?y:y+Math.sin(el*1.4+ph)*amp);
    if(still)return;
    spinners.forEach((c,i)=>c.rotation.set(el*.5+i,el*.7+i,0));
    stars.forEach((s,i)=>s.scale.y=s.scale.x=.7+.3*Math.sin(el*3+i*2));
  };
}
const holo=makeHolo();
const clock=new THREE.Clock(),H=new THREE.Vector3(),target=new THREE.Vector3();let eye=0,look=0,mouth=0,off=0,offY=0;
R.setAnimationLoop(()=>{
  const dt=Math.min(clock.getDelta(),.05),now=performance.now(),el=clock.elapsedTime;
  if(ready){
    const s=state=='intro'?(now-t0)/1000:state=='home'?99:0;
    saved.reverse().forEach(([b,q])=>b.quaternion.copy(q));saved=[];
    mixer.update(dt*(s<5.6?0:1)); /* poori Take 001 animation */
    const rise=ease(s/2.2),tw=ease((s-5.6)/3),wide=innerWidth>760;
    if(state=='intro'&&s>.3&&!said){said=true;say(CLIP.start)}
    if(state=='intro'&&s>5.6&&!whooshed){whooshed=true;whoosh()}
    if(state=='intro'&&s>8.7)home();
    root.position.y=0;root.updateMatrixWorld(true);head.getWorldPosition(H);
    const face=H.clone();face.y+=.08;
    const full=(wide?4.3:5.6),d=L(L(.95,.62,rise),full,tw);
    target.lerpVectors(face,new THREE.Vector3(0,.85,0),tw);
    const a=-.95*(1-ease(s/5.6))+tw*Math.PI*2; /* left side se dheere dheere saamne */
    cam.position.set(target.x+Math.sin(a)*d,target.y+(s>8.6?.1:0),target.z+Math.cos(a)*d);
    cam.lookAt(target);cam.rotateZ(Math.sin(tw*Math.PI)*.22);
    root.position.y=-(1-rise)*.55;
    spin=Math.max(0,spin-dt*7);
    look=L(look,state=='home'?mx*1.8:0,.08);root.rotation.y=look-tw*Math.PI*4+(spin?ease(1-spin/(Math.PI*2))*Math.PI*2:0);
    /* chehra seedha saamne; mouse ko follow nahi karta */
    pose(now,el);
    const turnY=root.rotation.y;root.rotation.y=0;root.updateMatrixWorld(true);
    const q=head.getWorldQuaternion(new THREE.Quaternion()),fwd=headFwd.clone().applyQuaternion(q),to=new THREE.Vector3(0,state=='intro'&&s<5.6?.28:0,1).normalize(); /* shuru mein chin thodi upar */
    /* camera ki taraf dekhna: intro mein 2s ke baad, aur Home par */
    const want=state=='home'&&!spin?1:state=='intro'&&s<5.6?ease((s-2)/2):0;eye=L(eye,want,.1);
    to.lerp(cam.position.clone().sub(head.getWorldPosition(new THREE.Vector3())).normalize().applyAxisAngle(new THREE.Vector3(0,1,0),-turnY),eye).normalize();
    const turn=new THREE.Quaternion().slerp(new THREE.Quaternion().setFromUnitVectors(fwd,to),1);
    head.quaternion.copy(head.parent.getWorldQuaternion(new THREE.Quaternion()).invert().multiply(turn.multiply(q)));
    root.rotation.y=turnY;
    off=L(off,state=='home'&&wide?-.24:0,.05);offY=L(offY,state=='home'&&!wide?(document.body.classList.contains('open')?.2:.08):0,.05);
    cam.setViewOffset(innerWidth,innerHeight,off*innerWidth,offY*innerHeight,innerWidth,innerHeight);
    const light=state=='wait'?0:ease(s/2.5);R.toneMappingExposure=light;
    hemi.intensity=2*light;key.intensity=1.6*light;scene.backgroundIntensity=L(.08,.32,tw);scene.backgroundBlurriness=L(.08,0,tw);
    R.domElement.style.filter=`brightness(${light})`;
    /* morphs: 0,14 = open mouth; 8 = closed eyes */
    mouth=L(mouth,now<talkUntil?Math.abs(Math.sin(el*11))*(.55+.45*Math.sin(el*4.3)**2):0,.35);
    const blink=(state=='intro'?(s>1.6&&s<1.74)||(s>4.6&&s<4.74):state=='home'&&el%5<.12)?1:0;
    if(rx){const v=head.getWorldPosition(new THREE.Vector3());v.y+=.25;v.project(cam);const q=$('emo');q.style.left=(v.x+1)/2*innerWidth+62+'px';q.style.top=Math.max(150,(1-v.y)/2*innerHeight)+'px';q.style.opacity=1;q.style.scale=1+Math.sin(el*8)*.1}
    faces.forEach(f=>{const w=f.morphTargetInfluences;w.fill(0);w[0]=mouth*.65;w[14]=mouth*.3;w[8]=blink});
  }
  rings.forEach((r,i)=>r.rotation.z=el*(i?-.8:.6));dust.rotation.y=el*.03;
  scene.backgroundRotation.y=el*.05;
  holo(el,dt,ready&&state=='home');
  R.render(scene,cam);
});
