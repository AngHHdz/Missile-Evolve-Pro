const $=s=>document.querySelector(s),V=THREE.Vector3,cl=(x,a,b)=>Math.max(a,Math.min(b,x)),RR=(a,b)=>a+Math.random()*(b-a);
const MODELS=[
{n:'Dardo-1',c:0x9aa7b8,sp:30,fu:60,ma:1,pw:60,sub:0,cost:0},
{n:'Halcón',c:0x27e6ff,sp:40,fu:70,ma:1.3,pw:90,sub:0,cost:800},
{n:'Tritón',c:0x2f7bff,sp:36,fu:85,ma:1.1,pw:120,sub:1,cost:2200},
{n:'Fénix',c:0xff8a1f,sp:52,fu:90,ma:1.5,pw:180,sub:1,cost:5500},
{n:'Titán X',c:0xc04bff,sp:64,fu:120,ma:1.8,pw:280,sub:1,cost:12000}];
const UPS=[['motor','Motor'],['fuel','Combustible'],['speed','Velocidad'],['man','Maniobrabilidad'],['pow','Potencia']];
const ENV=[
{k:'desert',n:'Desierto',tg:'Tanques y camiones',sky:0xf2c48d,t:0x4f86c9,lo:0xe6c783,mid:0xd2a156,hi:0x9a6038,wa:0x2f98c9,v:'cactus',fc:0x5f8a46,cl:0xffe9cf,sc:0xffc880,li:1},
{k:'arctic',n:'Ártico',tg:'Buques y radares',sky:0xd3e9fb,t:0x3f86dc,lo:0xe3ebf3,mid:0xfafcff,hi:0x8f8174,wa:0x2a73c4,v:'pine',fc:0x8db5ab,cl:0xffffff,sc:0xffffff,li:1.1},
{k:'tropics',n:'Trópicos',tg:'Bases y radares',sky:0xc4e8ff,t:0x2b78dc,lo:0xe9d596,mid:0x4f9e38,hi:0x76673c,wa:0x28b0d4,v:'palm',fc:0x2f9a3f,cl:0xffffff,sc:0xfff2d0,li:1.05},
{k:'night',n:'Noche',tg:'Flota nocturna',sky:0x1c2f5e,t:0x050a1c,lo:0x9fb5d1,mid:0xd9e6f7,hi:0x7d8aa3,wa:0x0d2554,v:'pine',fc:0x1d3a4a,cl:0x33426b,sc:0x9fb4ff,li:.5}];
const MS=Array.from({length:20},(_,i)=>({e:(i/5|0)%4,d:600+i*70,ar:40+i*22,rw:150+i*90,df:.6+i*.1}));
let D={cr:300,own:[0],sel:0,up:[],done:-1};
try{const j=localStorage.getItem('mev');if(j)D=Object.assign(D,JSON.parse(j))}catch(e){}
const sv=()=>{try{localStorage.setItem('mev',JSON.stringify(D))}catch(e){}};
const U=i=>D.up[i]||(D.up[i]=[0,0,0,0,0]);
const st=i=>{const m=MODELS[i],u=U(i);return{sp:m.sp*(1+.06*u[2]),fu:m.fu*(1+.12*u[1]),ma:m.ma*(1+.1*u[3]),pw:m.pw*(1+.12*u[4]),bo:1.4+.05*u[0]}};
const uc=(i,l)=>Math.round((50+l*60)*(1+i*.6));
const rd=new THREE.WebGLRenderer({canvas:$('#c'),antialias:true});rd.setPixelRatio(Math.min(devicePixelRatio,2));
const HQ=Math.min(innerWidth,innerHeight)>600&&!/Mobi|Android/i.test(navigator.userAgent);rd.shadowMap.enabled=HQ;rd.shadowMap.type=THREE.PCFSoftShadowMap;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(65,1,.1,900);
const hl=new THREE.HemisphereLight(0xcfe8ff,0x223344,1.1);scene.add(hl);
const dl=new THREE.DirectionalLight(0xffffff,.9);dl.position.set(20,50,30);scene.add(dl);scene.add(dl.target);dl.castShadow=HQ;dl.shadow.mapSize.set(2048,2048);dl.shadow.bias=-.0004;dl.shadow.normalBias=.5;Object.assign(dl.shadow.camera,{left:-150,right:150,top:150,bottom:-150,near:1,far:600});
const sky=new THREE.Mesh(new THREE.SphereGeometry(800,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{t:{value:new THREE.Color()},b:{value:new THREE.Color()}},vertexShader:'varying float y;void main(){y=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 t,b;varying float y;void main(){gl_FragColor=vec4(mix(b,t,pow(max(y,0.),.55)),1.);}'}));
const sun=new THREE.Mesh(new THREE.SphereGeometry(22,16,12),new THREE.MeshBasicMaterial({fog:false}));sun.position.set(-260,170,-720);sky.add(sun);
const stars=new THREE.Points(new THREE.BufferGeometry(),new THREE.PointsMaterial({size:2,sizeAttenuation:false,fog:false}));
{const a=[];for(let i=0;i<400;i++){const u=Math.random()*6.28,v=Math.random()*.9+.05,r=780;a.push(Math.cos(u)*Math.cos(v)*r,Math.sin(v)*r,Math.sin(u)*Math.cos(v)*r)}stars.geometry.setAttribute('position',new THREE.Float32BufferAttribute(a,3))}
sky.add(stars);sky.renderOrder=-1;sky.visible=false;scene.add(sky);
function rs(){rd.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
addEventListener('resize',rs);rs();
const mat=(c,o)=>new THREE.MeshStandardMaterial(Object.assign({color:c,metalness:.3,roughness:.6},o||{}));
function mk(c){const g=new THREE.Group(),m=mat(0xe9eef5,{metalness:.3,roughness:.4});
const b=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,4,16),m);b.rotation.x=Math.PI/2;g.add(b);
const n=new THREE.Mesh(new THREE.ConeGeometry(.5,1.6,16),mat(c));n.rotation.x=-Math.PI/2;n.position.z=-2.8;g.add(n);
[[2.4,.08],[.08,2.4]].forEach(f=>{const x=new THREE.Mesh(new THREE.BoxGeometry(f[0],f[1],1.1),mat(c));x.position.z=1.5;g.add(x)});
const fl=new THREE.Mesh(new THREE.ConeGeometry(.35,2,10),new THREE.MeshBasicMaterial({color:0xffaa22}));fl.rotation.x=Math.PI/2;fl.position.z=3.2;g.add(fl);g.userData.fl=fl;return g}
let TN,SM=[],ms,W=new THREE.Group(),S='menu',T='m',P,R,IN=[],DF=[],boom=null,E,M,TG,ang=0;
scene.add(W);
function clearW(){scene.remove(W);W=new THREE.Group();scene.add(W);IN=[];DF=[];SM=[];boom=null}
function setMs(){if(ms)scene.remove(ms);ms=mk(MODELS[D.sel].c);ms.traverse(o=>{o.castShadow=true});scene.add(ms)}
function toMenu(){S='menu';clearW();scene.background=new THREE.Color(0x070b16);scene.fog=null;sky.visible=false;hl.intensity=1.1;dl.intensity=.9;dl.color.set(0xffffff);dl.position.set(20,50,30);dl.target.position.set(0,0,0);setMs();ms.position.set(0,0,0);$('#hud').style.display='none';ui()}
const hr=(x,z)=>{const a=Math.min(1,Math.abs(x)/55)*.75+.25;let n=0,f=.010,A=1;for(let i=0;i<6;i++){n+=A*Math.sin(x*f+1.7*i+Math.sin(z*f*.7)*1.3)*Math.cos(z*f*1.1+.9*i+x*f*.3);f*=2.05;A*=.5}return (n*17+4)*a};
const hf=(x,z)=>Math.max(0,hr(x,z));
const SG=new THREE.SphereGeometry(1,6,6),CG=new THREE.SphereGeometry(1,10,8);
function noiseTex(base,vr,sz,n,ex){const c=document.createElement('canvas');c.width=c.height=sz;const x=c.getContext('2d');x.fillStyle=base;x.fillRect(0,0,sz,sz);for(let i=0;i<n;i++){x.fillStyle='rgba('+(Math.random()<.5?'255,255,255':'0,0,0')+','+Math.random()*vr+')';x.fillRect(Math.random()*sz,Math.random()*sz,1+Math.random()*(ex||3),1+Math.random()*(ex?ex/3:3))}const t=new THREE.CanvasTexture(c);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=4;return t}
const TEX=noiseTex('#e6e6e6',.25,256,14000,4),WTX=noiseTex('#ffffff',.18,256,2500,14);WTX.repeat.set(70,70);
function puff(pos,r,col){const m=new THREE.Mesh(SG,new THREE.MeshBasicMaterial({color:col||0xffffff,transparent:true,opacity:.7}));m.position.copy(pos);m.scale.setScalar(r);W.add(m);SM.push(m)}
function inst(geo,m,a){if(!a.length)return;const im=new THREE.InstancedMesh(geo,m,a.length),d=new THREE.Object3D();a.forEach((v,i)=>{d.position.set(v[0],v[1],v[2]);d.scale.set(v[3],v[4]||v[3],v[3]);d.rotation.y=v[5]||0;d.updateMatrix();im.setMatrixAt(i,d.matrix)});W.add(im)}
function mkI(){const g=new THREE.Group(),w=mat(0xdfe4ea,{metalness:.3}),r=mat(0xd22b2b);
const b=new THREE.Mesh(new THREE.CylinderGeometry(.28,.28,3,12),w);b.rotation.x=Math.PI/2;g.add(b);
const n=new THREE.Mesh(new THREE.ConeGeometry(.28,.9,12),r);n.rotation.x=-Math.PI/2;n.position.z=-1.95;g.add(n);
const s=new THREE.Mesh(new THREE.CylinderGeometry(.29,.29,.4,12),r);s.rotation.x=Math.PI/2;s.position.z=-.3;g.add(s);
[[1.5,.05],[.05,1.5]].forEach(f=>{const x=new THREE.Mesh(new THREE.BoxGeometry(f[0],f[1],.7),mat(0x333b46));x.position.z=1;g.add(x)});
const fl=new THREE.Mesh(new THREE.ConeGeometry(.22,1.6,8),new THREE.MeshBasicMaterial({color:0xffcc33}));fl.rotation.x=Math.PI/2;fl.position.z=2.2;g.add(fl);g.userData.fl=fl;g.scale.setScalar(1.6);return g}
function sam(){const g=new THREE.Group(),O=mat(0x5b6b45),K=mat(0x2c3326),Q=mat(0xb8c0c8);
const bx=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o);return o};
bx(9,.8,9,K,0,.4,0);const t=new THREE.Mesh(new THREE.CylinderGeometry(2.2,2.5,1.6,12),O);t.position.y=1.6;g.add(t);
for(const x of[-1,1]){const l=bx(.8,.5,6,K,x*1.4,3,-.4);l.rotation.x=.65;const m=mkI();m.scale.setScalar(1.1);m.position.set(x*1.4,3.5,-.4);m.rotation.x=.65;m.userData.fl.visible=false;g.add(m)}
bx(.5,6,.5,Q,3.4,3.5,3);const c=new THREE.Mesh(new THREE.CylinderGeometry(1.6,.2,.4,12),Q);c.position.set(3.4,6.6,3);c.rotation.x=.9;g.add(c);
const bc=new THREE.Mesh(new THREE.SphereGeometry(.5,8,8),new THREE.MeshBasicMaterial({color:0xff2a2a}));bc.position.set(3.4,7.2,3);g.add(bc);g.userData.bc=bc;return g}
// Modelos 3D de buques: se cargan una sola vez y se alternan al generar barcos.
let shipModels=[],shipIndex=0;
const shipLoader=new THREE.GLTFLoader();
const shipFiles=['./buques/buque1.glb','./buques/buque2.glb'];
const shipModelsPromise=Promise.all(shipFiles.map(url=>new Promise(resolve=>{
  shipLoader.load(url,gltf=>{
    const model=gltf.scene;
    let box=new THREE.Box3().setFromObject(model),size=box.getSize(new THREE.Vector3());if(size.x>size.z*1.2){model.rotation.y=Math.PI/2;box=new THREE.Box3().setFromObject(model);size=box.getSize(new THREE.Vector3())}
    const max=Math.max(size.x,size.y,size.z)||1;
    model.scale.multiplyScalar(20/max);
    const fitted=new THREE.Box3().setFromObject(model),center=fitted.getCenter(new THREE.Vector3());
    model.position.x-=center.x;model.position.y-=fitted.min.y+fitted.getSize(new THREE.Vector3()).y*.12;model.position.z-=center.z;
    resolve(model);
  },undefined,err=>{console.error('No se pudo cargar '+url,err);resolve(null)});
}))).then(models=>{shipModels=models.filter(Boolean);console.info('Buques 3D cargados:',shipModels.length);return shipModels});
function nextShip(){
  const source=shipModels[shipIndex++%shipModels.length];
  const g=new THREE.Group();g.add(source.clone(true));return g;
}
function veh(k){if(k==='ship'&&shipModels.length)return nextShip();const g=new THREE.Group(),G=mat(0x55703f),Y=mat(0x34492b),Q=mat(0xc9d1db),K=mat(0x222428),S=mat(0x7f8a99);
const bx=(w,h,d,m,x,y,z)=>{const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o)};
const cy=(r,l,m,x,y,z,rx,rz)=>{const o=new THREE.Mesh(new THREE.CylinderGeometry(r,r,l,12),m);o.position.set(x,y,z);o.rotation.set(rx||0,0,rz||0);g.add(o)};
if(k=='tank'){bx(1.2,1.4,8.4,K,-2.2,.8,0);bx(1.2,1.4,8.4,K,2.2,.8,0);bx(3.6,1.2,7.6,G,0,1.4,0);bx(3,1,3.6,Y,0,2.5,.4);cy(.22,5,K,0,2.6,-3.2,Math.PI/2)}
else if(k=='truck'){bx(3,.8,9,K,0,1,0);bx(3,2.4,2.8,Y,0,2.5,-3);bx(3.2,2.6,5.2,G,0,2.7,1.8);for(const z of[-3,.5,3.5])for(const x of[-1.6,1.6])cy(.9,.6,K,x,.9,z,0,Math.PI/2)}
else if(k=='radar'){bx(5,2.5,5,S,0,1.25,0);bx(.8,5,.8,S,0,5,0);cy(3,.6,Q,0,8,-.8,.9,0)}
else if(k=='base'){bx(10,4,14,S,0,2,0);bx(10.6,.7,14.6,Y,0,4.3,0);bx(4,3,.3,K,0,1.5,-7.1);bx(2,6,2,Q,6.5,3,4)}
else{bx(7,3,20,S,0,1.5,0);const b=new THREE.Mesh(new THREE.ConeGeometry(4.95,8,4).rotateY(Math.PI/4),S);b.rotation.x=-Math.PI/2;b.scale.z=.43;b.position.set(0,1.5,-14);g.add(b);bx(5,3,7,Q,0,4.5,2);bx(3.4,2.6,3.4,Q,0,7.2,2);bx(.35,5,.35,K,0,11,2);cy(1.2,.8,K,0,3.4,-6,0,0);cy(.2,4,K,0,3.7,-8,Math.PI/2)}
return g}
function build(mi){clearW();M=MS[mi];E=ENV[M.e];const fc=new THREE.Color(E.sky);scene.background=fc;scene.fog=new THREE.Fog(fc,120,760);
sky.visible=true;sky.material.uniforms.t.value.set(E.t);sky.material.uniforms.b.value.set(E.sky);const nt=E.k=='night';sun.material.color.set(nt?0xdfe8ff:0xfff1c0);sun.scale.setScalar(nt?.6:1);stars.visible=nt;
dl.color.set(E.sc);hl.intensity=1.1*E.li;dl.intensity=.9*E.li;
const L=M.d+500,g=new THREE.PlaneGeometry(440,L,110,Math.round(L/5));g.rotateX(-Math.PI/2);g.translate(0,0,-M.d/2+100);
const ps=g.attributes.position,cs=[],cl_=new THREE.Color(),CL=new THREE.Color(E.lo),CM=new THREE.Color(E.mid),CH=new THREE.Color(E.hi),CS=new THREE.Color(E.k=='arctic'||E.k=='night'?0xffffff:E.hi),CB=new THREE.Color(E.lo).lerp(new THREE.Color(E.wa),.55),CD=new THREE.Color(E.wa).multiplyScalar(.45),CF=new THREE.Color(0xffffff);
for(let i=0;i<ps.count;i++){const x=ps.getX(i),z=ps.getZ(i),r=hr(x,z),h=Math.max(0,r),sl=Math.abs(hf(x+2,z)-h)+Math.abs(hf(x,z+2)-h),pt=Math.sin(x*.03+Math.sin(z*.02)*2)*Math.sin(z*.025)*.5+.5;ps.setY(i,h);
if(h<.3)cl_.copy(CB).lerp(CD,cl(-r/18,0,1));else{cl_.copy(CL).lerp(CM,cl(h/2.5-.3,0,1)).lerp(CH,cl(sl*.18-.25+pt*.3,0,1));if(h>20)cl_.lerp(CS,cl((h-20)/8,0,1));if(h<.9)cl_.lerp(CF,.3*(1-h/.9))}
cl_.offsetHSL(RR(-.008,.008),0,RR(-.04,.04)+(pt-.5)*.05);cs.push(cl_.r,cl_.g,cl_.b)}
g.setAttribute('color',new THREE.Float32BufferAttribute(cs,3));g.computeVertexNormals();
TEX.repeat.set(440/12,L/12);const terr=new THREE.Mesh(g,new THREE.MeshStandardMaterial({vertexColors:true,roughness:1,map:TEX}));terr.receiveShadow=true;W.add(terr);
const w=new THREE.Mesh(new THREE.PlaneGeometry(2400,2400),new THREE.MeshStandardMaterial({color:E.wa,transparent:true,opacity:.82,roughness:.2,metalness:.3,map:WTX}));w.userData.ns=1;w.rotation.x=-Math.PI/2;w.position.set(0,.2,-M.d/2);W.add(w);
const P1=[],P2=[],P3=[];
for(let i=0;i<700;i++){const x=RR(-170,170),z=-RR(0,M.d),h=hf(x,z);if(h<1.5||h>20)continue;const s=RR(.8,1.7);
if(E.v=='pine'){P1.push([x,h+s,z,s]);P2.push([x,h+4*s,z,s]);P3.push([x,h+6.4*s,z,s*.7])}
else if(E.v=='palm'){P1.push([x,h+3*s,z,s]);P2.push([x,h+6.2*s,z,s*1.4,s*.5,RR(0,6)])}
else{P1.push([x,h+2*s,z,s]);P2.push([x+.8*s,h+2.8*s,z,s])}}
const tm=mat(0x6b4a2f),fm=mat(E.fc,{roughness:1});
if(E.v=='pine'){inst(new THREE.CylinderGeometry(.3,.4,2,6),tm,P1);inst(new THREE.ConeGeometry(2.2,4,8),fm,P2);inst(new THREE.ConeGeometry(1.6,3,8),fm,P3)}
else if(E.v=='palm'){inst(new THREE.CylinderGeometry(.25,.4,6,6),tm,P1);inst(new THREE.SphereGeometry(2.2,8,6),fm,P2)}
else{inst(new THREE.CylinderGeometry(.5,.5,4,8),fm,P1);inst(new THREE.CylinderGeometry(.28,.28,1.8,8),fm,P2)}
const RK=[];for(let i=0;i<90;i++){const x=RR(-170,170),z=-RR(0,M.d),h=hf(x,z);if(h>.8)RK.push([x,h+.5,z,RR(.8,2.6),RR(.6,1.8),RR(0,6)])}
inst(new THREE.IcosahedronGeometry(1.5,0),mat(E.hi,{roughness:1}),RK);
const cm=new THREE.MeshBasicMaterial({color:E.cl,transparent:true,opacity:.92});
for(let i=0;i<26;i++){const c=new THREE.Group();for(let j=0;j<5;j++){const s=new THREE.Mesh(CG,cm);s.scale.set(RR(10,18),RR(5,8),RR(8,12));s.position.set(j*9-18,RR(-2,2),RR(-4,4));c.add(s)}c.position.set(RR(-260,260),RR(95,150),-RR(0,M.d+300));W.add(c)}
const ks=['tank','truck','radar','base'];
for(let i=0;i<16;i++){const x=RR(-120,120),z=-RR(100,M.d),h=hf(x,z),o=veh(h<.5?'ship':ks[i%4]);o.position.set(x,h<.5?.2:h,z);o.rotation.y=RR(0,6);W.add(o)}
const tx=RR(-15,15),h=hf(tx,-M.d),sea=h<.5;TN=sea?'Buque':['Tanque','Camión','Radar','Hangar'][mi%4];
TG=veh(sea?'ship':ks[mi%4]);TG.scale.setScalar(sea?2:1.6);const rg=new THREE.Mesh(new THREE.TorusGeometry(9,.3,8,32),new THREE.MeshBasicMaterial({color:0x29e0d0}));rg.position.y=3;TG.add(rg);
TG.position.set(tx,sea?.2:h,-M.d);W.add(TG);
const bm=new THREE.Mesh(new THREE.CylinderGeometry(1.4,1.4,220,10,1,true),new THREE.MeshBasicMaterial({color:0x29e0d0,transparent:true,opacity:.35,fog:false,depthWrite:false,side:THREE.DoubleSide}));bm.userData.ns=1;bm.position.set(tx,(sea?.2:h)+110,-M.d);W.add(bm);
for(let z=-150;z>-(M.d-100);z-=90/M.df){const x=(Math.random()<.5?-1:1)*RR(18,70),y=hf(x,z);if(y<1)continue;const o=sam();o.position.set(x,y,z);o.rotation.y=RR(0,6);W.add(o);DF.push({o,cd:RR(0,3)})}
W.traverse(o=>{if(o.isMesh&&!o.userData.ns&&o.material.isMeshStandardMaterial)o.castShadow=true})}
async function launch(mi){await shipModelsPromise;const m=MS[mi];if(ENV[m.e].s&&!MODELS[D.sel].sub)return;build(mi);setMs();E=ENV[m.e];const s=st(D.sel);
const y=16;ms.position.set(0,y,0);ms.rotation.set(0,0,0);
P={mi,s,fu:s.fu,vx:0,vy:0,it:0,uw:0,sm:0};$('#lv').textContent='LEVEL '+(mi+1);S='fly';$('#hud').style.display='block';ui()}
function end(win,t,msg){if(S!='fly')return;S='end';const pr=cl(-ms.position.z/M.d,0,1);let r=win?Math.round(M.rw+P.fu/P.s.fu*50):Math.round(pr*M.rw*.3);
if(win&&P.mi>D.done)D.done=P.mi;D.cr+=r;sv();R={t,m:msg,r,mi:P.mi};
boom=new THREE.Mesh(new THREE.SphereGeometry(1,16,16),new THREE.MeshBasicMaterial({color:0xffaa33,transparent:true,opacity:1}));boom.position.copy(ms.position);scene.add(boom);ms.visible=false;
setTimeout(()=>{$('#hud').style.display='none';ui()},1300)}
const K={};let B=0,TX=0,TY=0,ds=null;
addEventListener('keydown',e=>{K[e.key.length>1?e.key:e.key.toLowerCase()]=1;if(e.key==' ')e.preventDefault()});
addEventListener('keyup',e=>{K[e.key.length>1?e.key:e.key.toLowerCase()]=0});
const cv=$('#c');cv.onpointerdown=e=>{ds=[e.clientX,e.clientY]};
cv.onpointermove=e=>{if(ds){TX=cl((e.clientX-ds[0])/70,-1,1);TY=cl((ds[1]-e.clientY)/70,-1,1)}};
cv.onpointerup=cv.onpointercancel=()=>{ds=null;TX=TY=0};
$('#bst').onpointerdown=()=>B=1;$('#bst').onpointerup=$('#bst').onpointerleave=()=>B=0;
const IM=new THREE.Mesh(new THREE.ConeGeometry(.8,3,8),mat(0xffcc00,{emissive:0x884400}));
function step(dt){const s=P.s,p=ms.position;
const ax=cl((K.d||K.ArrowRight?1:0)-(K.a||K.ArrowLeft?1:0)+TX,-1,1),ay=cl((K.w||K.ArrowUp?1:0)-(K.s||K.ArrowDown?1:0)+TY,-1,1);
const bo=(K[' ']||K.Shift||B)&&P.fu>0;let v=s.sp*(bo?s.bo:1);if(P.fu<=0)v*=.5;
const uw=p.y<0;if(uw)v*=.7;if(uw!=P.uw){P.uw=uw;const c=new THREE.Color(uw?0x0a3a6a:E.sky);scene.background=c;scene.fog.color=c}
P.fu=Math.max(0,P.fu-dt*(bo?4:1));
P.vx+=(ax*s.ma*22-P.vx)*Math.min(1,dt*5);P.vy+=(ay*s.ma*18-P.vy)*Math.min(1,dt*5);if(P.fu<=0)P.vy-=30*dt;
p.x=cl(p.x+P.vx*dt,-45,45);p.y=Math.min(p.y+P.vy*dt,E.k=='aire'?140:80);p.z-=v*dt;
ms.rotation.z=-P.vx*.03;ms.rotation.x=P.vy*.02;ms.userData.fl.scale.y=bo?2.2:1+Math.random()*.3;
P.sm-=dt;if(P.sm<=0){P.sm=.025;const m=new THREE.Mesh(SG,new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.75}));m.position.set(p.x,p.y,p.z+3.4);m.scale.setScalar(.7);W.add(m);SM.push(m)}
for(let i=SM.length-1;i>=0;i--){const m=SM[i];m.scale.addScalar(dt*2.5);m.material.opacity-=dt*.4;if(m.material.opacity<=0){W.remove(m);m.material.dispose();SM.splice(i,1)}}
if(p.y<hf(p.x,p.z)+.6)return end(0,'Impacto','El misil chocó con el terreno');
if(E.w&&!MODELS[D.sel].sub&&p.y<.3)return end(0,'Hundido','Este misil no es sumergible');
if(p.y<-65)p.y=-65;
if(E.k=='aire'&&p.y<4)return end(0,'Sin combustible','El misil cayó');
P.wn=0;const tn=performance.now()/200;
for(const d of DF){const g=d.o;g.userData.bc.scale.setScalar(1+.5*Math.sin(tn+g.position.x));
if(g.position.distanceToSquared(p)<40)return end(0,'Impacto','Chocaste con una batería');
d.cd-=dt;const dz=p.z-g.position.z;
if(d.cd<=0&&dz>0&&dz<240&&IN.length<5){d.cd=4.5/M.df+RR(0,2);const m=mkI();m.position.copy(g.position);m.position.y+=4;const u=new V().subVectors(p,m.position).normalize();u.y+=.9;u.normalize();Object.assign(m.userData,{u,t:0,sm:0});W.add(m);IN.push(m)}}
for(let i=IN.length-1;i>=0;i--){const m=IN[i],ud=m.userData;ud.t+=dt;const d=new V().subVectors(p,m.position),dd=d.length();
if(dd<3.5)return end(0,'Interceptado','Un misil enemigo te alcanzó');if(dd<160)P.wn=1;
d.divideScalar(dd);ud.u.lerp(d,Math.min(1,dt*(.9+.15*M.df))).normalize();m.position.addScaledVector(ud.u,(30+M.df*5)*dt);m.lookAt(m.position.clone().sub(ud.u));
m.userData.fl.scale.y=1+Math.random()*.4;ud.sm-=dt;if(ud.sm<=0){ud.sm=.04;puff(m.position.clone().addScaledVector(ud.u,-2.8),.5,0xdddddd)}
if(ud.t>10||m.position.z>p.z+60){W.remove(m);IN.splice(i,1)}}
const dt_=p.distanceTo(TG.position);
if(dt_<16){return s.pw>=M.ar?end(1,'¡Objetivo destruido!',TN+' eliminado'):end(0,'Blindaje superior','Potencia '+Math.round(s.pw)+' < '+M.ar+'. Mejora tu misil')}
if(p.z<-M.d-30)return end(0,'Objetivo perdido','Pasaste de largo');
$('#fb').style.width=P.fu/s.fu*100+'%';$('#inf').textContent=E.n+' · '+Math.max(0,Math.round(dt_))+' m · '+Math.round(v*3.6)+' km/h'+(P.fu<=0?' · ¡SIN COMBUSTIBLE!':'')+(P.wn?' · ⚠ MISIL ENEMIGO':'')}
const clamp2=y=>cl(y,E.y[0],E.y[1]);
const tv=new V(),tl=new V();let lt=performance.now();
function loop(n){requestAnimationFrame(loop);const dt=Math.min(.05,(n-lt)/1000);lt=n;WTX.offset.x+=dt*.004;WTX.offset.y+=dt*.003;
if(S=='menu'){ang+=dt*.5;ms.rotation.y=ang;ms.rotation.x=0;ms.rotation.z=0;cam.position.set(0,1.5,9);cam.lookAt(0,0,0);ms.userData.fl.scale.y=1+Math.random()*.3}
else{if(S=='fly')step(dt);if(boom){boom.scale.addScalar(dt*40);boom.material.opacity=Math.max(0,boom.material.opacity-dt*.9)}
const p=ms.position;if(HQ){dl.target.position.copy(p);dl.position.set(p.x+60,p.y+120,p.z+80)}tv.set(p.x*.8,p.y+6,p.z+18);cam.position.lerp(tv,Math.min(1,dt*6));tl.set(p.x,p.y,p.z-25);cam.lookAt(tl)}
sky.position.copy(cam.position);rd.render(scene,cam)}
function ui(){const p=$('#ui');if(S=='fly'){p.style.display='none';return}p.style.display='block';
let h='<h1>MISSILE <span style=color:#ffb21f>EVOLVE</span></h1><div class=cr>💰 '+D.cr+'</div>';
if(S=='end')h+='<div class=res><b>'+R.t+'</b><br>'+R.m+'<br>+'+R.r+' créditos</div><button data-a=go data-i='+R.mi+'>Reintentar</button> <button data-a=menu>Hangar</button>';
else{h+='<div class=tabs>'+[['m','Misiles'],['u','Mejoras'],['x','Misiones']].map(([k,n])=>'<button data-a=tab data-i='+k+(T==k?' class=on':'')+'>'+n+'</button>').join('')+'</div>';
if(T=='m')MODELS.forEach((m,i)=>{const s=st(i),o=D.own.includes(i);h+='<div class=card><b style="color:#'+m.c.toString(16).padStart(6,'0')+'">'+m.n+''+'</b><small>Vel '+(s.sp|0)+' · Comb '+(s.fu|0)+' · Man '+s.ma.toFixed(1)+' · Pot '+(s.pw|0)+'</small>'+(o?(D.sel==i?'<i>Equipado</i>':'<button data-a=sel data-i='+i+'>Equipar</button>'):'<button data-a=buy data-i='+i+(D.cr<m.cost?' disabled':'')+'>Comprar '+m.cost+'</button>')+'</div>'});
if(T=='u'){const u=U(D.sel);h+='<p>'+MODELS[D.sel].n+'</p>';UPS.forEach((x,k)=>{const c=uc(D.sel,u[k]);h+='<div class=card><b>'+x[1]+'</b><small>Nivel '+u[k]+'/10</small>'+(u[k]>=10?'<i>MAX</i>':'<button data-a=up data-i='+k+(D.cr<c?' disabled':'')+'>'+c+'</button>')+'</div>'})}
if(T=='x')MS.forEach((m,i)=>{const e=ENV[m.e],lock=i>D.done+1,ns=e.s&&!MODELS[D.sel].sub;h+='<div class=card><b>'+(i+1)+'. '+e.n+'</b><small>'+e.tg+' · Blindaje '+m.ar+' · 💰'+m.rw+(ns?' · requiere misil 🌊':'')+'</small>'+(i<=D.done?'✓ ':'')+'<button data-a=go data-i='+i+(lock||ns?' disabled':'')+'>'+(lock?'🔒':'Lanzar')+'</button></div>'});
h+='<p style="color:var(--m);font-size:12px">WASD/flechas: dirigir · Espacio/Shift: impulso · Móvil: arrastra + 🔥</p>'}
p.innerHTML=h}
$('#ui').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const a=b.dataset.a,i=b.dataset.i;
if(a=='tab')T=i;else if(a=='menu')return toMenu();
else if(a=='sel'){D.sel=+i;setMs()}
else if(a=='buy'){const c=MODELS[i].cost;if(D.cr>=c){D.cr-=c;D.own.push(+i);D.sel=+i;setMs()}}
else if(a=='up'){const u=U(D.sel),c=uc(D.sel,u[i]);if(D.cr>=c&&u[i]<10){D.cr-=c;u[i]++}}
else if(a=='go'){return launch(+i)}
sv();ui()};
toMenu();requestAnimationFrame(loop);
