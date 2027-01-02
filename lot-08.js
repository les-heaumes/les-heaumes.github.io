// Les Heaumes : 14 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ haras.js
'use strict'
const yard={ready:false,head:null,parts:{},shapes:new Map(),herd:new Set(),inverses:null,arts:new Map()}
const outfits={bai:['peau','crins','toupet','harnais','tapis'],blanc:['peau','crins','toupet','harnais','tapis'],pie:['peau','crins','toupet','harnais','tapis'],frison:['peau','crinsLongs','toupetLong','fanons','harnais','tapis'],destrier:['peau','crins','harnais','tapis','caparacon'],licorne:['peau','crinsLongs','toupetLong','harnais','tapis','corne']}
const robes={
 bai:{c:[0x8f4a20,0xc58a4c,0x1c1110,0x2a1a15,0x1b1110,0x4a2c1c,0x2d2320],k:[0,0,1,.62],socks:[0,.27,.36,0],sheen:.34},
 blanc:{c:[0x8f929c,0xf0eeea,0x4a4b56,0x4a454c,0xe9e6e2,0xa9acb6,0x4a4540],k:[1,0,.8,0],socks:[0,0,0,0],sheen:.24},
 pie:{c:[0xf4eee2,0x6b3a20,0xf4eee2,0xc99a8e,0x2c1a14,0x5c3b28,0xb9a182],k:[0,1,0,0],socks:[0,0,0,0],sheen:.22},
 frison:{c:[0x1d1a24,0x34303e,0x0e0c12,0x17141c,0x0f0d14,0x2c2836,0x1a171c],k:[0,0,.6,0],socks:[0,0,0,0],sheen:.62},
 destrier:{c:[0xc98f3e,0xf0cf8c,0xa8712c,0x6a4a3a,0xfbf3e0,0xe2cfa4,0x5a4636],k:[.18,0,.25,.85],socks:[.34,.30,.38,.36],sheen:.4},
 licorne:{c:[0xf6f0f4,0xffffff,0xe6d6e6,0xe9b3c6,0xf39ac8,0x8fd6f6,0xe9cf9a],k:[.12,0,.3,0],socks:[0,0,0,0],sheen:.3}}
const motifNames=['uni','parti','raies','damier','pointe','semis','rayons','losange']
const steedGLSL=`
 uniform vec3 uRobe[7];uniform vec4 uKind,uSocks;uniform vec3 uDrape[2],uBadge,uCuir12,uMetal12;uniform float uMotif,uSeed,uSheen,uTack;uniform sampler2D uArt;
 varying vec3 vRest;varying vec4 vDye;varying vec2 vLock;
 float hash3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
 float noise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);}
 float cells(vec3 p){vec3 c=floor(p-.5)+.5;float d=9.;for(int i=0;i<8;i++){vec3 k=c+vec3(mod(float(i),2.),mod(floor(float(i)/2.),2.),floor(float(i)/4.));vec3 r=vec3(hash3(k),hash3(k+7.3),hash3(k+13.7))-.5;vec3 q=p-k-r*.72;d=min(d,dot(q,q));}return sqrt(d);}
 const vec3 poll=vec3(0.,1.985,-.955),down=vec3(0.,-.8,-.6),fore=vec3(0.,.6,-.8);
 vec3 coatOf(vec3 p,out float satin){
  vec3 d=p-poll;float s=dot(d,down),n=dot(d,fore),ax=abs(p.x),onHead=smoothstep(1.40,1.56,p.y)*smoothstep(-.80,-.92,p.z+.35*(p.y-1.75)),g=noise3(p*9.+uSeed),hair=noise3(p*vec3(70.,22.,70.)),leg=1.-smoothstep(.74,.90,p.y);
  float knee=p.z<.05?smoothstep(.66,.42,p.y+.10*(g-.5)):smoothstep(.76,.50,p.y+.10*(g-.5));
  vec3 c=uRobe[0]*mix(1.10,.90,smoothstep(1.42,.84,p.y));c=mix(c,uRobe[1],.10*smoothstep(.5,.9,g)*(1.-uKind.y));
  if(uKind.x>0.){float body=smoothstep(.70,1.0,p.y)*(1.-.75*onHead)*(1.-.5*smoothstep(-.45,-.75,p.z)),w=cells(p*vec3(14.5,14.,12.5)+.35*vec3(noise3(p*11.),noise3(p*11.+5.),noise3(p*11.+9.))+uSeed);float zone=smoothstep(.28,.72,noise3(p*4.6+3.));c=mix(c,uRobe[1],uKind.x*body*(.22+.30*zone+(.16+.34*zone)*smoothstep(.56,.16,w+.10*(g-.5))));c=mix(c,uRobe[1],uKind.x*onHead*.62*smoothstep(.75,.2,noise3(p*7.)));}
  if(uKind.y>0.){float q=noise3(p*vec3(2.3,2.6,2.3)+uSeed*1.7)+.30*noise3(p*7.+uSeed),e=.018;float k=smoothstep(.66-e,.66+e,q+.10*(1.-leg)-.30*leg-.25*onHead*step(s,.40));c=mix(c,uRobe[1]*mix(1.1,.9,smoothstep(1.4,.9,p.y)),k*uKind.y);}
  c=mix(c,uRobe[2],uKind.z*max(knee,max(smoothstep(2.05,2.12,p.y)*.8,.55*smoothstep(.40,.52,s)*onHead)));
  float h=p.z<.05?(p.x<0.?uSocks.x:uSocks.y):(p.x<0.?uSocks.z:uSocks.w);if(h>0.)c=mix(c,vec3(.92,.88,.82),step(p.y,h+.045*(g-.5)+.012*(hair-.5)));
  if(uKind.w>0.){float w=uKind.w*(.030-.018*smoothstep(.12,.30,s)+.020*smoothstep(.34,.50,s))+.010*(g-.5);c=mix(c,vec3(.95,.92,.87),onHead*smoothstep(.004,-.004,ax-w)*step(.045,s)*step(s,.50)*step(-.02,n));}
  c=mix(c,uRobe[3],onHead*smoothstep(.43,.535,s+.03*(g-.5))*.92);
  satin=uSheen*(1.-.6*leg);return c*(.88+.22*hair)*(.95+.10*g);
 }
 float motifAt(vec2 q){
  if(uMotif<.5)return 0.;if(uMotif<1.5)return step(.5,fract(q.x*1.6));if(uMotif<2.5)return step(.5,fract(q.x*4.6));if(uMotif<3.5){vec2 k=floor(q*5.4);return mod(k.x+k.y,2.);}
  if(uMotif<4.5)return step(.5,fract(q.y*2.2-abs(fract(q.x*1.5)-.5)*1.6));if(uMotif<5.5){vec2 k=q*6.;k.x+=.5*mod(floor(k.y),2.);return step(length(fract(k)-.5),.17);}
  if(uMotif<6.5)return step(.5,fract(atan(q.x-.45,1.25-q.y)*3.2));vec2 k=vec2(q.x+q.y,q.x-q.y)*3.6;return mod(floor(k.x)+floor(k.y),2.);
 }`
function steedMaterial(){
 const m=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:30,side:T.DoubleSide}),v=()=>new T.Vector3(.5,.5,.5)
 const u=m.userData.u={uRobe:{value:Array.from({length:7},v)},uKind:{value:new T.Vector4()},uSocks:{value:new T.Vector4()},uDrape:{value:[v(),v()]},uBadge:{value:v()},uCuir12:{value:new T.Vector3(-1,0,0)},uMetal12:{value:new T.Vector3(-1,0,0)},uMotif:{value:0},uSeed:{value:0},uSheen:{value:.3},uTack:{value:1},uArt:{value:null},uTime:airs.uTime,uHang:{value:new T.Vector3()},uBreath:{value:0},shine}
 if(mirrorSky)m.envMap=mirrorSky;m.customProgramCacheKey=()=>'haras'
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u)
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 dye;attribute vec2 lock;uniform float uTime,uBreath;uniform vec3 uHang;varying vec3 vRest;varying vec4 vDye;varying vec2 vLock;')
   .replace('#include <begin_vertex>',`vec3 transformed=position;vRest=position;vDye=dye;vLock=lock;
    transformed+=objectNormal*uBreath*smoothstep(-.38,-.1,position.z)*smoothstep(.5,.2,position.z)*smoothstep(.72,.92,position.y)*smoothstep(1.42,1.2,position.y)*step(dye.x,.5);`)
   .replace('#include <skinning_vertex>',`#include <skinning_vertex>
    if(dye.w>0.){float w=dye.w,q=dye.z*6.+position.y*5.;transformed+=uHang*w+vec3(.030*sin(uTime*1.7+q)+.014*sin(uTime*4.3+q*2.),.008*sin(uTime*3.1+q),.024*cos(uTime*1.35+q*1.4))*w*(1.+2.2*length(uHang));}`)
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float shine;'+steedGLSL)
   .replace('#include <color_fragment>',`int role=int(vDye.x+.5);float gloss=0.,satin=0.,power=30.,shade=vDye.y,glowing=0.;vec3 tint=vec3(.5);
    if(role==0){tint=coatOf(vRest,satin);power=17.;}
    else if(role==1){ // crin : mèches, reflet en travers, pointes effilées
     float a=vLock.x*7.+vDye.z*37.,k=floor(a),r=hash3(vec3(k,vDye.z*91.,3.)),e=vLock.y;if(e>.60&&r*.94+.06<(e-.60)/.40)discard;
     tint=mix(uRobe[4],uRobe[5],smoothstep(.45,.95,r)*.75+.25*step(.62,vDye.z));tint*=(.72+.46*r)*(1.+.9*exp(-pow((e-.27-.10*vDye.z)/.10,2.))*(.35+.65*r));satin=.30;power=26.;}
    else if(role==2){float r=noise3(vec3(4.,vRest.y*90.,atan(vRest.x-.15,vRest.z)*2.));tint=uRobe[6]*(.80+.4*r);satin=.45;power=40.;}
    else if(role==3){float r=noise3(vRest*46.),w=noise3(vRest*7.);tint=(uCuir12.r<0.?mix(vec3(.105,.036,.016),vec3(.21,.085,.036),.35+.65*w):uCuir12*mix(.55,1.08,.35+.65*w))*(.82+.36*r);satin=.42*(.5+w);power=24.;}
    else if(role==4){tint=uMetal12.r<0.?vec3(.93,.55,.135):max(uMetal12,vec3(.05));gloss=1.;}
    else if(role==5){tint=vec3(.50,.58,.70);gloss=1.;}
    else if(role==6||role==7){
     vec3 A=uDrape[0],B=uDrape[1];tint=role==7?B:A;float id=vDye.z,soie=0.;
     if(role==6&&id<.62){vec2 q=id<.3?vLock*vec2(.80,.78):vec2(vLock.x*2.7,vLock.y*1.25);tint=mix(A,B,motifAt(q));
      vec2 b=id<.3?(vLock-vec2(.80,.72))/vec2(.30,.30):(vec2(id<.5?vLock.x-.5:abs(vLock.x-.5)-.27,vLock.y-(id<.5?.60:.46)))/vec2(id<.5?.17:.15,id<.5?.36:.38);
      if(abs(b.x)<.5&&abs(b.y)<.5){if(uBadge.r<0.){vec4 art=texture2D(uArt,vec2(b.x+.5,.5-b.y));soie=smoothstep(.04,.96,art.a);tint=mix(tint,art.rgb*art.rgb/max(art.a,.02),soie);}else tint=mix(tint,uBadge,step(.5,texture2D(uArt,vec2(b.x+.5,.5-b.y)).r));}
      if(id<.3){vec2 k=abs(fract(vec2(q.x+q.y,q.x-q.y)*7.)-.5);shade*=.84+.20*smoothstep(.0,.10,min(k.x,k.y));}}
     float fade=clamp(1.6-length(fwidth(vRest))*420.,0.,1.);tint*=1.+fade*(1.-soie)*.10*(sin(vRest.y*900.)*sin((vRest.x+vRest.z)*900.));satin=.10+.42*soie;power=9.+17.*soie;}
    else if(role==8){ // \u0153il : iris brun, pupille allongée, reflet
     vec3 e=vec3(abs(vRest.x),vRest.y,vRest.z)-vec3(.060,poll.y-.8*.182+.6*.030,poll.z-.6*.182-.8*.030);vec2 q=vec2(dot(e,down),dot(e,fore)-.006)/.0345;float iris=length(q*vec2(1.05,1.3));tint=mix(vec3(.10,.035,.012),vec3(.030,.012,.008),smoothstep(.45,.80,iris));tint=mix(tint,vec3(.004),smoothstep(1.,.86,length(q*vec2(1.9,3.4))));tint*=1.-.8*smoothstep(.80,1.,iris);satin=1.;power=90.;shade=1.;
     glowing=.85*smoothstep(.945,.965,dot(normalize(vNormal),normalize(vec3(-.30,.52,.80))));}
    else if(role==9){tint=mix(vec3(.045,.030,.032),uRobe[3]*.55,.35);satin=.35;}
    else {tint=mix(vec3(1.,.93,.74),vec3(1.,.72,.30),.5-.5*shade);satin=.9;power=46.;glowing=.10;}
    if(role>2&&role<8&&uTack<.5)discard;
    diffuseColor.rgb=tint*shade;`)
   .replace('#include <specularmap_fragment>','float specularStrength=mix(satin,1.,gloss)*mix(.35,1.,shade);')
   .replace('#include <lights_phong_fragment>',`BlinnPhongMaterial material;material.diffuseColor=diffuseColor.rgb;material.specularColor=mix(mix(vec3(1.,.95,.88),tint,.35),vec3(1.,.96,.90),gloss)*.42;material.specularShininess=mix(power,54.,gloss);material.specularStrength=specularStrength;`)
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance+=tint*glowing+vec3(role==8?glowing:0.);')
   .replace('#include <envmap_fragment>',`
    float rim=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.6);
    #ifdef USE_ENVMAP
     vec3 eye=normalize(vWorldPosition-cameraPosition),wn=inverseTransformDirection(normal,viewMatrix),bounce=reflect(eye,wn),mirror=textureCube(envMap,vec3(flipEnvMap*bounce.x,bounce.yz),role==8?1.:3.2).rgb;
     if(gloss>.5)outgoingLight=outgoingLight*(.86-.2*rim)+mirror*mix(tint*1.25,vec3(1.),rim)*(.36+.5*rim)*shine*shade;
     else outgoingLight+=mirror*satin*(role==8?.05+.25*rim:.30*rim)*shine*shade;
    #else
     outgoingLight+=vec3(.7,.8,1.)*satin*rim*.12*shade;
    #endif`)
 }
 return m
}
function readYard(buf){
 const n=new DataView(buf).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),at=4+n;yard.head=h
 for(const [k,p] of Object.entries(h.pieces)){
  const q={n:p.n,P:new Int16Array(buf,at+p.p,p.n*3),M:new Int8Array(buf,at+p.m,p.n*3),R:new Uint8Array(buf,at+p.r,p.n*2),B:new Uint8Array(buf,at+p.b,p.n*(p.w===undefined?1:4)),I:new Uint16Array(buf,at+p.i,p.f*3)}
  if(p.h!==undefined)q.H=new Uint8Array(buf,at+p.h,p.n*4);if(p.w!==undefined)q.W=new Uint8Array(buf,at+p.w,p.n*4);yard.parts[k]=q
 }
 const chain=boneChain();chain[0].updateMatrixWorld(true);yard.inverses=chain.map(b=>b.matrixWorld.clone().invert());yard.ready=true
 for(const s of [...yard.herd])adopt(s)
}
function boneChain(){
 const list=[];for(const [name,up1,x,y,z] of yard.head.os){const b=new T.Bone();b.name=name;b.rest=V(x,y,z);const p=list[up1];b.position.copy(b.rest);if(p){b.position.sub(p.rest);p.add(b)}list.push(b)}
 return list
}
function steedShape(kind){
 if(yard.shapes.has(kind))return yard.shapes.get(kind)
 const list=outfits[kind].map(k=>yard.parts[k]),n=list.reduce((s,q)=>s+q.n,0),f=list.reduce((s,q)=>s+q.I.length,0),P=new Float32Array(n*3),M=new Int8Array(n*4),D=new Uint8Array(n*4),L=new Uint8Array(n*4),B=new Uint8Array(n*4),W=new Uint8Array(n*4),I=n>65535?new Uint32Array(f):new Uint16Array(f);let o=0,e=0
 for(const q of list){
  for(let i=0;i<q.n;i++){const j=o+i,a=j*4;for(let c=0;c<3;c++){P[j*3+c]=q.P[i*3+c]*yard.head.unit;M[a+c]=q.M[i*3+c]}D[a]=q.R[i*2];D[a+1]=q.R[i*2+1];if(q.H){L[a]=q.H[i*4];L[a+1]=q.H[i*4+1];D[a+2]=q.H[i*4+3];D[a+3]=q.H[i*4+2]}if(q.W)for(let c=0;c<4;c++){B[a+c]=q.B[i*4+c];W[a+c]=q.W[i*4+c]}else{B[a]=q.B[i];W[a]=255}}
  for(let i=0;i<q.I.length;i++)I[e+i]=q.I[i]+o;o+=q.n;e+=q.I.length
 }
 const dye=new Float32Array(n*4);for(let i=0;i<n;i++){dye[i*4]=D[i*4];dye[i*4+1]=D[i*4+1]/200;dye[i*4+2]=D[i*4+2]/255;dye[i*4+3]=D[i*4+3]/255}
 const g=new T.BufferGeometry(),set=(k,a,s,q)=>g.setAttribute(k,new T.BufferAttribute(a,s,q));set('position',P,3);set('normal',M,4,true);set('dye',dye,4);set('lock',L,4,true);set('skinIndex',B,4);set('skinWeight',W,4,true);g.setIndex(new T.BufferAttribute(I,1));g.boundingSphere=new T.Sphere(V(0,1.05,-.1),2.1);yard.shapes.set(kind,g);return g
}
const badgeMap=name=>brodeur12.fini(broderBadge13(name))
function* broderBadge13(name){
 const k=blasons[name]?name:'croix';if(!yard.arts.has(k)&&!R.software&&blasons[k].art.dessin){
  const B=brodeur12,n=192,m=1.12,e=yield* B.eclaircir(yield* B.coudre(blasons[k].art.dessin,B.vue(n,n,-m,-m,2*m,2*m),{gros:1.25})),L=c=>c<.04045?c/12.92:Math.pow((c+.055)/1.055,2.4),d=new Uint8Array(n*n*4)
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4,j=((n-1-y)*n+x)*4,a=e[i+3]/255;for(let c=0;c<3;c++)d[j+c]=Math.round(Math.sqrt(L(e[i+c]/255)*a)*255);d[j+3]=e[i+3]}
  const t9=new T.DataTexture(d,n,n);t9.magFilter=T.LinearFilter;t9.minFilter=T.LinearMipmapLinearFilter;t9.generateMipmaps=true;t9.anisotropy=4;t9.brode=true;t9.needsUpdate=true;yard.arts.set(k,t9)}
 if(!yard.arts.has(k)){const art=blasons[k].art,n=art.length,d=new Uint8Array(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=art[y][x]==='#'?255:0,i=((n-1-y)*n+x)*4;d[i]=d[i+1]=d[i+2]=v;d[i+3]=255}const m=new T.DataTexture(d,n,n);m.needsUpdate=true;yard.arts.set(k,m)}
 return yard.arts.get(k)
}
const mountScale=1.12
const legSet=[['G',-1,1],['D',1,1],['G',-1,0],['D',1,0]].map(([L,f,front])=>({f,front:!!front,names:front?['epaule','bras','canon','boulet'].map(n=>n+L):['cuisse','jambe','jarret','bouletA'].map(n=>n+L),home:[f*.152,front?-.5:.58],foot:[f*.152*mountScale,(front?-.5:.58)*mountScale]}))
const pitchOf=(y,z)=>atan2(z,y),wrapped=a=>a>PI?a-tau:a<-PI?a+tau:a
class Steed{
 constructor(kind,parent,look){
  this.kind=kind;const mat=steedMaterial(),bones=boneChain(),m=new T.SkinnedMesh(steedShape(kind),mat);m.add(bones[0]);m.bind(new T.Skeleton(bones,yard.inverses),new T.Matrix4());m.castShadow=!R.software;m.receiveShadow=false;m.boundingSphere=new T.Sphere(V(0,1.1,-.1),2.3);m.scale.setScalar(mountScale);parent.add(m)
  this.m=m;this.b=Object.fromEntries(bones.map(b=>[b.name,b]));this.u=mat.userData.u;this.phase=.3;this.v=0;this.turn=0;this.gait=[1,0,0];this.sink=0;this.clock=rand()*20;this.feet=legSet.map(()=>({x:null,z:0,y:0,u:null,from:0,ax:0,az:0,ay:0,lift:0}));this.at={x:0,y:0,z:0,h:0};this.wind=0;this.lean=0;this.blink=1+rand()*3;this.act='';this.actT=0;this.next=3+rand()*5;this.ear=[0,0];this.earGo=[0,0];this.low=0;this.gaze=0;this.toss=0;this.nod=0;this.tail=0;this.tailV=0
  this.dress(look)
 }
 dress(look={}){
  const r=robes[this.kind],u=this.u,cape=wares.cape.items[look.cape]||wares.cape.items.azur,c=new T.Color(),put=(v,hex)=>{c.setHex(hex);v.set(c.r,c.g,c.b)}
  r.c.forEach((hex,i)=>put(u.uRobe.value[i],hex));u.uKind.value.set(...r.k);u.uSocks.value.set(...r.socks);u.uSheen.value=r.sheen;const H=cuve12.fils('harnais',look.harnais),peut=(v,h)=>h===undefined?v.set(-1,0,0):put(v,h);put(u.uDrape.value[0],H.main??cape.main);put(u.uDrape.value[1],H.second??cape.second??cape.hem);peut(u.uCuir12.value,H.cuir);peut(u.uMetal12.value,H.metal);u.uMotif.value=max(0,motifNames.indexOf(cape.motif||'uni'));const art=blasons[look.blason]?look.blason:'croix';u.uArt.value=badgeMap(art);if(u.uArt.value.brode)u.uBadge.value.set(-1,0,0);else put(u.uBadge.value,blasons[art].color)
  this.seed=({bai:3.1,blanc:8.7,pie:21.3,frison:1.2,destrier:5.5,licorne:9.9})[this.kind];u.uSeed.value=this.seed
 }
 place(x,y,z,h){Object.assign(this.at,{x,y,z,h})}
 spot(i,extra=0){const [hx,hz]=legSet[i].foot,{x,z,h}=this.at,c=cos(h),s=sin(h);return [x+c*hx+s*(hz+extra),z-s*hx+c*(hz+extra)]}
 still(){this.feet.forEach((f,i)=>{[f.x,f.z]=this.spot(i);f.y=this.at.y;f.u=null});this.pose();return this}
 stand(){this.feet.forEach((f,i)=>{[f.x,f.z]=this.spot(i);f.y=level(f.x,f.z);f.u=null})}
 step(d,v,turn){
  const near1=this.feet[0].x!==null&&hypot(this.feet[0].x-this.at.x,this.feet[0].z-this.at.z)<1.6;if(!near1)this.stand()
  this.v=mix(this.v,v,min(1,d*9));this.turn=mix(this.turn,clamp(turn,-3.4,3.4),min(1,d*7));this.clock+=d
  const s=max(abs(this.v),abs(this.turn)*.62),back=this.v<-.05,run=clamp((s-5.1)/1.1),trot=clamp((s-2.5)/.8)*(1-run),goal=[1-run-trot,trot,run];for(let i=0;i<3;i++)this.gait[i]=mix(this.gait[i],goal[i],min(1,d*5))
  const [w,q,g]=this.gait,moving=s>.12,length=w*(1.02+.40*s)+q*(1.15+.38*s)+g*(1.7+.38*s),rate=moving?max(clamp(s/length,.34,2.35),abs(this.turn)*.5):0,duty=min(w*.63+q*.46+g*.33,1.04*rate/max(.3,s));this.rate=rate;this.duty=duty;this.phase+=rate*d;if(this.phase>=1)this.phase-=1
  const off=back?[.5,0,0,.5]:[w*.25+q*.5+g*.46,w*.75+q*1+g*.60,0,w*.5+q*.5+g*.14],hx=-sin(this.at.h),hz=-cos(this.at.h),high=w*.075+q*.135+g*.215;let up1=0;for(const f of this.feet)if(f.u!==null)up1++
  this.feet.forEach((f,i)=>{
   const ph=((this.phase-off[i])%1+1)%1,air=(ph-duty)/(1-duty),[nx,nz]=this.spot(i)
   if(f.u===null){
    f.lift*=Math.exp(-d*28)
    if(moving?ph>duty&&air<.8:hypot(f.x-nx,f.z-nz)>.11&&!up1&&this.act!=='gratte'){f.u=0;f.from=moving?air:0;f.ax=f.x;f.az=f.z;f.ay=f.y;up1++}
   }else{
    const done=moving&&ph<duty;f.u=done?1:min(1,moving?max(f.u,(air-f.from)/(1-f.from)):f.u+d*2.7)
    const left=moving?(1-ph)/rate:(1-f.u)/2.7,ahead=done?0:moving?left+duty/(2*rate):0,k=ease(f.u),side1=clamp(this.turn*ahead,-.5,.5),c=cos(this.at.h+side1),s1=sin(this.at.h+side1),[ox,oz]=legSet[i].foot
    if(!done){f.x=mix(f.ax,this.at.x+hx*this.v*ahead+c*ox+s1*oz,k);f.z=mix(f.az,this.at.z+hz*this.v*ahead-s1*ox+c*oz,k)}
    const g1=level(f.x,f.z);f.y=mix(f.ay,g1,k);f.lift=mix(f.lift,high*(i<2?1:.84)*sin(PI*f.u)**.9,min(1,d*40));if(f.u>=1){f.u=null;f.y=g1;this.landed?.(i,s)}
   }
  })
  this.lean=mix(this.lean,clamp(this.turn*.05*min(1.6,s/4),-.17,.17),min(1,d*5));this.tailV+=(-this.turn*.10-this.tail)*d*60;this.tailV*=Math.exp(-d*7);this.tail+=this.tailV*d;this.wind=mix(this.wind,min(1,max(0,this.v)/9),min(1,d*4))
  this.live(d,s)
 }
 live(d,s){
  this.blink-=d;if(this.blink<-.16)this.blink=1.6+rand()*3.6;const idle=s<.15
  for(const i of [0,1]){if(rand()<d*.55)this.earGo[i]=(rand()-.5)*1.5+(s>5?-.75:.1);this.ear[i]=mix(this.ear[i],s>6?-.85:this.earGo[i],min(1,d*(6+6*rand())))}
  if(this.act){this.actT+=d;if(this.actT>this.actD||!idle&&this.act!=='brouhe'){if(this.act==='gratte'&&!idle)this.feet[this.actLeg].x=null;this.act='';this.next=2.5+rand()*6}}
  else if(idle&&(this.next-=d)<0){const k=rand();this.actT=0;this.actLeg=rand()<.5?0:1;[this.act,this.actD]=k<.30?['gratte',1.9]:k<.58?['brouhe',1.15]:k<.84?['repos',6+rand()*5]:['regard',3.2];this.look1=(rand()-.5)*1.3;this.onAct?.(this.act)}
  const u=this.act?this.actT/this.actD:0,soft=this.act?sin(PI*clamp(u))**.5:0
  this.toss=this.act==='brouhe'?sin(this.actT*26)*sin(PI*u):0;this.gaze=mix(this.gaze,this.act==='regard'?this.look1:this.watch||0,min(1,d*2.4));this.low=mix(this.low,this.graze?1:0,min(1,d*1.4));this.rest=mix(this.rest||0,this.act==='repos'?1:0,min(1,d*2.2));this.paw=this.act==='gratte'?soft:0
 }
 pose(){
  const b=this.b,[w,q,g]=this.gait,p=this.phase,T4=tau*2*p,T1=tau*p,go=min(1,abs(this.v)/1.2+abs(this.turn)*.4),c=this.clock,{x,y,z,h}=this.at,cs=cos(h),sn=sin(h)
  const F=this.feet,fy=(F[0].y+F[1].y)/2,ry=(F[2].y+F[3].y)/2,slope=clamp(atan2(fy-ry,1.08*mountScale),-.3,.3),base=((fy+ry)/2-y)/mountScale
  const bob=go*(-.011*w*cos(T4-1.5)-.030*q*cos(T4-tau*.45)+.052*g*cos(T1-tau*.94)),pitch=slope+go*(.012*w*sin(T4)+.082*g*cos(T1-tau*.12)),rest=this.rest||0
  b.tronc.position.set(-sin(this.lean)*1.1+.012*w*go*sin(T1),1.18+base+bob-this.sink-.012*rest,-.05);b.tronc.rotation.set(pitch,0,this.lean+.014*w*go*sin(T1)+.02*rest)
  b.bassin.rotation.set(go*g*.13*cos(T1-tau*.03),clamp(-this.turn*.055,-.16,.16),go*w*.03*sin(T1)+.035*rest)
  const nodding=go*w*.055*sin(T4+.6),stretch=-.25*g*go-.05*q*go,yawN=clamp(this.turn*.13,-.34,.34)+this.gaze*.45,low=this.low
  b.encolure.rotation.set(nodding+stretch-.55*(pitch-slope)-.92*low+.02*sin(c*.9),yawN*.55,this.toss*.10);b.nuque.rotation.set(.04*sin(c*.7+1)-.30*low-.05*g*go,yawN*.55,this.toss*.16)
  b.tete.rotation.set(-.35*nodding+.16*g*go+.52*low+.05*sin(c*.53)+(this.act==='gratte'?-.16*this.paw:0),this.gaze*.35,this.toss*.30);b.machoire.rotation.x=low*.10*max(0,sin(c*7))+.05*max(0,sin(c*.8)-.75)
  b.oreilleG.rotation.set(this.ear[0]*.45,this.ear[0]*.6,this.toss*.4);b.oreilleD.rotation.set(this.ear[1]*.45,-this.ear[1]*.6,this.toss*.4)
  const lid=clamp(this.blink<0?sin(PI*clamp(-this.blink/.16)):0)*1.45+.30*rest;b.paupiereG.quaternion.setFromAxisAngle(lidAxis,lid);b.paupiereD.quaternion.setFromAxisAngle(lidAxis,-lid)
  const carry=.10+.16*q*go+.52*g*go*.9,swish=.20*sin(c*1.9)*(1-go)*max(0,sin(c*.43))+.07*sin(T1)*go;for(let i=1;i<6;i++)b['queue'+i].rotation.set((i<3?carry*.62:-carry*.10)+.03*sin(c*1.1-i*.7),0,(this.tail+swish)*(.35+.22*i)*(i===1?.5:1))
  b.tronc.updateMatrix();b.bassin.updateMatrix();trunkInv.copy(b.tronc.matrix).invert();rumpInv.copy(b.bassin.matrix).invert()
  let deep=0;this.ahead=this.behind=0;legSet.forEach((l,i)=>{
   const f=F[i],dx=f.x-x,dz=f.z-z,u=f.u===null?0:f.u,air=f.u===null?0:sin(PI*min(1,u))**.9;let lx=(cs*dx-sn*dz)/mountScale,lz=(sn*dx+cs*dz)/mountScale,ly=(f.y-y)/mountScale+f.lift,curl=0
   if(f.u!==null)curl=(w*.62+q*.80+g*.95)*sin(PI*min(1,u*1.12))*(u<.88?1:0)*(1-.2*u)
   else{const behind=clamp(((lz-l.home[1])*(this.v<0?-1:1)-.16)/.26);curl=.30*behind*go;ly+=.035*behind*go}
   if(this.paw&&l.front&&i===this.actLeg){const k=this.actT*5.4;lz+=this.paw*(-.13+.15*sin(k));ly+=this.paw*max(0,.10+.10*cos(k));curl+=this.paw*(.35+.3*cos(k))}
   if(rest&&!l.front&&i-2===this.actLeg){lz-=.05*rest;ly+=.030*rest;curl+=.55*rest}
   deep=max(deep,this.leg(l,lx,ly,lz,curl,air))
  })
  this.sink=mix(this.sink,clamp(this.sink+deep,0,.12),.35);if(deep<=0)this.sink*=.93
  this.flapA=mix(this.flapA||0,clamp(this.ahead-.05,0,1.1),.45);this.flapB=mix(this.flapB||0,clamp(this.behind-.42,0,.9),.45);b.drapeAv.rotation.x=this.flapA+.03*sin(c*1.7);b.drapeAr.rotation.x=-this.flapB-.10*this.wind+.03*sin(c*1.5+1)
  const m=this.u;m.uBreath.value=.010*(.5+.5*sin(c*(1.5+2.8*go)))+.004;m.uHang.value.set(-this.turn*.05+this.toss*.10,.10*this.wind+.05*abs(bob)*8*go,.34*this.wind)
 }
 leg(l,lx,ly,lz,curl,air){
  const b=this.b,[n0,n1,n2,n3]=l.names,B0=b[n0],B1=b[n1],B2=b[n2],B3=b[n3],q=legPoint.set(lx,ly,lz).applyMatrix4(trunkInv);let tilt=b.tronc.rotation.x
  if(l.front)q.add(b.tronc.rest);else{q.applyMatrix4(rumpInv).add(b.bassin.rest);tilt+=b.bassin.rotation.x}
  const T0=B0.rest,E0=B1.rest,K0=B2.rest,F0=B3.rest,hoof=-tilt-curl,G0z=l.home[1],oy=F0.y,oz=F0.z-G0z,co=cos(hoof),si=sin(hoof),Fx=q.x,Fy1=q.y+oy*co-oz*si,Fz=q.z+oy*si+oz*co,roll=Math.asin(clamp((Fx-F0.x)/(T0.y-Fy1),-.5,.5)),Fy=T0.y+(Fy1-T0.y)/cos(roll),dz=Fz-F0.z;let short=0,a0,a1,a2
  if(l.front){
   a0=clamp(-.60*dz+.10*air,-.34,.40);const ey=T0.y+(E0.y-T0.y)*cos(a0)-(E0.z-T0.z)*sin(a0),ez=T0.z+(E0.y-T0.y)*sin(a0)+(E0.z-T0.z)*cos(a0),L1=hypot(K0.y-E0.y,K0.z-E0.z),L2=hypot(F0.y-K0.y,F0.z-K0.z);let D=hypot(Fy-ey,Fz-ez);const M=(L1+L2)*.9992;if(D>M){short=D-M;D=M}
   const t1=pitchOf(Fy-ey,Fz-ez)+Math.acos(clamp((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1)),ky=ey+L1*cos(t1),kz=ez+L1*sin(t1);a1=wrapped(t1-pitchOf(K0.y-E0.y,K0.z-E0.z));a2=wrapped(pitchOf(Fy-ky,Fz-kz)-pitchOf(F0.y-K0.y,F0.z-K0.z));for(const [Y,Z] of [[ky,kz-.05],[Fy,Fz-.05],[(ky+Fy)/2,(kz+Fz)/2-.04]])this.ahead=max(this.ahead,atan2(-.62-Z,max(.2,1.12-Y)))
  }else{
   const L3=hypot(K0.y-F0.y,K0.z-F0.z),g=pitchOf(K0.y-F0.y,K0.z-F0.z)-clamp(1.05*dz,-.62,.62)-.62*air,ky=Fy+L3*cos(g),kz=Fz+L3*sin(g),L1=hypot(E0.y-T0.y,E0.z-T0.z),L2=hypot(K0.y-E0.y,K0.z-E0.z);let D=hypot(ky-T0.y,kz-T0.z);const M=(L1+L2)*.995;if(D>M){short=D-M;D=M}
   const t1=pitchOf(ky-T0.y,kz-T0.z)+Math.acos(clamp((L1*L1+D*D-L2*L2)/(2*L1*D),-1,1)),sy=T0.y+L1*cos(t1),sz=T0.z+L1*sin(t1);a0=wrapped(t1-pitchOf(E0.y-T0.y,E0.z-T0.z));a1=wrapped(pitchOf(ky-sy,kz-sz)-pitchOf(K0.y-E0.y,K0.z-E0.z));a2=wrapped(pitchOf(Fy-ky,Fz-kz)-pitchOf(F0.y-K0.y,F0.z-K0.z));for(const [Y,Z] of [[ky,kz+.07],[Fy,Fz+.05]])this.behind=max(this.behind,atan2(Z-.60,max(.2,1.15-Y)))
  }
  B0.rotation.set(a0,0,roll);B1.rotation.x=a1-a0;B2.rotation.x=a2-a1;B3.rotation.x=hoof-a2;return short
 }
 hold(left,right){
  const b=this.b;for(const [k,p,f] of [['mainG',left,-1],['mainD',right,1]]){const o=b[k];if(p){legPoint.copy(p);this.m.worldToLocal(legPoint);legPoint.applyMatrix4(trunkInv);o.position.copy(legPoint)}else o.position.set(f*.10,.52,-.30)}
 }
}
const lidAxis=V(0,-.8,-.6),trunkInv=new T.Matrix4(),rumpInv=new T.Matrix4(),legPoint=V()
function adopt(s){
 if(R.software||s.horse)return
 const old=s.m,h=new Steed(s.kind,s.parent,s.look);if(old){h.m.castShadow=old.castShadow;s.parent.remove(old);old.material.dispose()}
 s.m=h.m;s.horse=h.still();s.fresh?.(h)
}
function rideHorse(p,d,v,turn){
 const r=p.ride,s=r.horse;r.v=v;r.hop=max(0,r.hop-d);const u=1-r.hop/.5,come=r.hop?1.9*(1-ease(u)):0
 s.place(p.x+sin(p.h)*come,p.floor,p.z+cos(p.h)*come,p.h);r.g.position.z=come;s.step(d,r.hop?5:v,turn);const back=s.b.tronc.position.y-1.18;r.sway=mix(r.sway??back,back,min(1,d*22));r.y=seatRise+r.sway*mountScale+(r.hop?.62*sin(PI*u):0);r.lean=s.lean
}
const seatRise=1.475*mountScale-.667-saddle
function seatHorse(p,height){
 const s=p.ride.horse,trotting=s.gait[1],post=.030*trotting*max(0,sin(tau*s.phase)),k=.012*sin(tau*2*s.phase)*min(1,abs(s.v)/4);p.body.position.y+=post;p.body.position.x+=-sin(s.lean)*.5
 for(const l of p.legs){const {leg,knee,foot,f}=l;leg.rotation.y=0;leg.position.set(f*.222,0,0)
  const hip=V(p.body.position.x*.66,height+.03+post,p.body.position.z*.72),ank=V(f*.215,.905*mountScale+.135-saddle-p.ride.y+k,-.055*mountScale),axis=ank.clone().sub(hip),bend=V(f*.42,.12,-1).projectOnPlane(axis.clone().normalize()).normalize(),mid3=hip.clone().lerp(ank,.5).addScaledVector(bend,sqrt(max(.002,.34**2-axis.lengthSq()/4)))
  knee.position.copy(mid3);l.b.knee.position.copy(mid3);foot.position.copy(ank);foot.rotation.set(.10,-.14*f,0);jamber13(p,l,hip,mid3,ank,bend);l.px=null;l.swing=null
  const e=s.b[f<0?'etrierG':'etrierD'];e.rotation.set(k*2,0,f*.10)}
}
function steerRide(dir,speed,d){
 const r=a.ride,want=speed*1.62,off=angleDiff(dir,a.h),wide=abs(off)
 if(speed&&want<3.6&&wide>2.15&&r.v<.7){r.v=mix(r.v,-min(1.45,want*.55),min(1,d*3));a.h+=angleDiff(dir+PI,a.h)*(1-Math.exp(-d*1.1))}
 else if(speed&&wide>1.75){r.v=mix(r.v,1.1,min(1,d*4.5));a.h+=Math.sign(off)*min(wide,d*3.5)}
 else{r.v=mix(r.v,want,min(1,d*(speed?2.2:3.4)));if(speed)a.h+=off*(1-Math.exp(-d*(7.5-max(0,r.v)*.32)))}
 if(abs(r.v)>.05)move(a,a.h,r.v*d);return r.v
}
const softGround=()=>['lices','allee'].includes(zones.find(q=>inside(q,here.x,here.z,.05))?.k)
function hoofBeat(i,s){
 const soft=softGround(),loud=min(1,.35+s*.09);if(soft){foley(300+i*20,120,.09,.13*loud);tone(92,58,.07,'sine',.05*loud)}else{foley(1650-i*70,720,.04,.12*loud);tone(1180-i*60,820,.03,'triangle',.022*loud)}
 if(s>6.5&&soft&&i>1)burst({x:a.ride.horse.feet[i].x,z:a.ride.horse.feet[i].z,floor:a.floor},a.h+PI,'dust')
}
const whinny=()=>{for(const [i,[f,e]] of [[640,900],[930,600],[760,520]].entries())later(()=>tone(f,e,.17,'sawtooth',.018),i*140)}
const snort=()=>{foley(520,210,.34,.12);later(()=>foley(430,180,.28,.09),190)}
function greetHorse(p){const h=p.ride?.horse;if(!h)return;h.landed=p===a?hoofBeat:null;h.onAct=p===a?k=>{if(k==='brouhe')snort();if(k==='gratte')later(()=>foley(900,300,.12,.07),300)}:null}
function stableLife(d9){
 for(const q of stabled){
  const L=hypot(here.x-q.x,here.z-q.z);if(L>34)continue
  const w=toWorld(q.x,q.z),vu=oeil14.voit(w.x,1.2,w.z,2.4),e=q.reste14=(q.reste14||0)+d9;if(q.set&&e+.003<(L<6?0:oeil14.repos(oeil14.loin(w.x,w.z)-2,vu)))continue;q.reste14=0;q.pose14=true
  const d=min(e,.1),h=q.horse;if(h){if(!q.set){q.set=true;h.place(w.x,ground(q.x,q.z),w.z,gateAngle+q.h);h.stand();h.onAct=k=>{if(k==='brouhe'&&hypot(here.x-q.x,here.z-q.z)<9)snort()}}h.graze=L>3.4&&sin(t*.13+q.x*2)>-.25;h.watch=L<6?clamp(angleDiff(atan2(q.x-here.x,q.z-here.z),q.h),-.8,.8):0;h.step(d,0,0);continue}
  q.next-=d;if(q.next<-.12)q.next=1.6+(t*3+q.x)%2.4;q.gait.uGait.value.set(0,0,L<3?.5:.16,q.next<0?1:0);q.gait.uLook.value.set(L<5?clamp(angleDiff(atan2(q.x-here.x,q.z-here.z),q.h),-.6,.6):.2*sin(t*.5+q.x),.16*sin(t*.4+q.z)*max(0,sin(t*.21+q.x)),0,0)}
}
const reinL=V(),reinR=V(),railAt=V()
function drawHerd(){
 for(let i=-1;i<crew.length;i++){const p=i<0?a:crew[i],h=p.ride?.horse;if(!h||!p.root.visible||i>=0&&p.recul14)continue;h.pose();const [l,r]=p.hands;l.hand.getWorldPosition(reinL);if(p.armed)reinR.copy(reinL);else r.hand.getWorldPosition(reinR);h.hold(reinL,reinR)}
 for(const q of stabled){const h=q.horse;if(!h||!q.pose14||!q.set||q.g.visible===false)continue;q.pose14=false;h.pose();const w=toWorld(q.x-.55*sin(q.h),80.6);railAt.set(w.x,.98,w.z);h.hold(railAt,railAt)}
}
listeners.push(name=>{if(name==='draw'&&roam.active)drawHerd()})
async function loadYard(){
 const r=await fetch('chevaux.txt?v=20');if(!r.ok)throw r.status
 const raw=atob((await r.text()).trim()),bytes=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 readYard(bytes.buffer);for(const k of [...photos.keys()])if(k.startsWith('monture'))photos.delete(k)
}
if(!R.software&&typeof fetch==='function'&&typeof document.createElement==='function'){let n=0;const attendre=()=>{if(typeof depart==='object'&&depart.encours&&++n<160)later(attendre,400);else loadYard().catch(()=>{})};later(attendre,900)}
//@@ betes.js
'use strict'
const menagerie9={formes:new Map(),vives:new Set(),images:0,loin:26,actif:!R.software}
const pelages={
 chien:{c:[0xcb9558,0x9c6435,0xfbf0dc,0x6a3d25,0xd98a86,0x2a1c1b],iris:[0x7c4419,0xd99142],genre:0,fente:0,pupille:.52,lustre:.16},
 chat:{c:[0x3e3850,0x2a2536,0xf6f0ea,0x17141d,0xe79aa4,0xdf8b96],iris:[0x36ad55,0xd2f486],genre:0,fente:.72,pupille:.42,lustre:.34},
 renard:{c:[0xde6f2b,0xb84a1b,0xfff3e2,0x33201c,0xf3c6a6,0x241817],iris:[0xb86a12,0xffc850],genre:0,fente:.25,pupille:.46,lustre:.18},
 hibou:{c:[0xa67a4e,0x7d5533,0xf8ebd0,0x4f331f,0xcf9a5c,0x3a2a20],iris:[0xf08a12,0xffe063],genre:1,fente:0,pupille:.48,lustre:.14},
 dragonnet:{c:[0x2bb486,0x127a70,0xf8e6ac,0x0a4a50,0xe89a7c,0x173c3c],iris:[0xf07a12,0xffe25c],genre:2,fente:.40,pupille:.50,lustre:.55}}
const beteGLSL=`
 uniform vec3 uTeinte[6],uIris[2],uDrape[2];uniform vec4 uOeil;uniform vec2 uRegard;uniform float uGenre,uChaleur,uLustre,uTime,uAppoint,shine;
 varying vec3 vRest,vNu;varying vec4 vDye;varying vec3 vLock;
 float hash3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
 float noise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);}
 // Rangées qui se recouvrent, bout rond : x en travers (-.5 à .5), y de la racine au bout, z un nombre par pièce, w l'ombre portée par la rangée du dessus.
 vec4 tuile(vec2 p){
  float r=floor(p.y),y=p.y-r,x=fract(p.x+.5*mod(r-1.,2.))-.5,b=.42*sqrt(max(0.,1.-4.*x*x));
  if(y<b){float c=floor(p.x+.5*mod(r-1.,2.));return vec4(x,(y+1.)/1.42,hash3(vec3(c,r-1.,3.)),0.);}
  float X=fract(p.x+.5*mod(r,2.))-.5,c=floor(p.x+.5*mod(r,2.));return vec4(X,y/1.42,hash3(vec3(c,r,3.)),smoothstep(.30,0.,y-b));}`
function beteMaterial(kind){
 const p=pelages[kind],m=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:30,side:T.DoubleSide}),lin=h=>{const c=new T.Color(h);return new T.Vector3(c.r,c.g,c.b)}
 const u=m.userData.u={uTeinte:{value:p.c.map(lin)},uIris:{value:p.iris.map(lin)},uDrape:{value:[lin(0x1742bc),lin(0xffc83c)]},uOeil:{value:new T.Vector4(p.fente,p.pupille,0,0)},uRegard:{value:new T.Vector2()},uGenre:{value:p.genre},uChaleur:{value:0},uLustre:{value:p.lustre},uTime:airs.uTime,uSouffle:{value:0},uGonfle:{value:0},uAppoint:{value:0},shine}
 if(mirrorSky)m.envMap=mirrorSky;m.customProgramCacheKey=()=>'betes'
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u)
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 dye;attribute vec4 lock;uniform float uSouffle,uGonfle,uGenre;varying vec3 vRest,vNu;varying vec4 vDye;varying vec3 vLock;')
   .replace('#include <begin_vertex>',`vec3 transformed=position;vRest=position;vNu=normal;vDye=vec4(floor(dye.x*255.+.5),dye.y*1.275,dye.zw);vLock=lock.xyz;
    if(vDye.x<.5){float z=uGenre>.5&&uGenre<1.5?1.:smoothstep(.24,.05,abs(position.z+.05));transformed+=normal*uSouffle*z*smoothstep(.09,.19,position.y)*smoothstep(.45,.33,position.y);}
    else if(vDye.x>5.5&&vDye.x<6.5&&lock.z<.45)transformed+=normal*uGonfle*sin(3.1416*lock.x)*lock.y;`)
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+beteGLSL)
   .replace('#include <color_fragment>',`int role=int(vDye.x+.5);float ombre=min(1.,vDye.y),satin=uLustre,power=22.,feu=0.,duvet=0.,verre=0.,perce=0.,irise=0.;vec3 tint=vec3(.5),clarte=vec3(0.),P=vRest;float A=(vDye.z-.5)*.06,B=(vDye.w-.5)*.06,grain=noise3(P*34.),loin=clamp(1.5-length(fwidth(P))*260.,0.,1.);
    if(role==0){
     float haut=smoothstep(-.35,.75,normalize(vNu).y),jambe=smoothstep(.20,.12,P.y);
     if(uGenre<.5){ // pelage : mèches couchées vers l'arrière, vers le bas sur les pattes
      float f=noise3(mix(vec3(P.x*120.,P.y*120.,P.z*26.),vec3(P.x*130.,P.y*30.,P.z*130.),jambe)),g=noise3(mix(vec3(P.x*48.,P.y*48.,P.z*13.),vec3(P.x*52.,P.y*14.,P.z*52.),jambe)),poil=mix(.5,.55*f+.45*g,loin),e=.0016+.004*(1.-loin);
      tint=mix(uTeinte[0],uTeinte[1],haut*.75*smoothstep(.22,.40,P.y+.05*g));tint=mix(tint,uTeinte[3],smoothstep(-e,e,B+(poil-.5)*.013));tint=mix(tint,uTeinte[2],smoothstep(-e,e,A+(poil-.5)*.015));
      tint*=.80+.40*poil;tint*=.94+.12*grain;duvet=1.;power=14.;}
     else if(uGenre<1.5){ // plumes : gouttes sombres sur le ventre clair, barres sur le dos
      float tete=step(.415,P.y),a=atan(P.x,-P.z);vec4 q=tuile(vec2(a*mix(3.0,3.8,tete),(.66-P.y)*mix(23.,30.,tete)));float bord=smoothstep(.62,1.,q.y+.9*q.x*q.x*2.),e=.0016,clair=smoothstep(-e,e,A+(q.z-.5)*.010*(1.-tete)+(noise3(P*vec3(90.,60.,90.))-.5)*.006),face=clair*tete;
      vec3 brun=mix(uTeinte[0],uTeinte[1],.25+.55*q.z*haut+.2*q.z);brun=mix(brun,uTeinte[2],.42*bord*(1.-.5*tete));brun=mix(brun,uTeinte[3],.55*smoothstep(.20,.05,abs(q.y-.55))*smoothstep(.42,.2,abs(q.x)));
      vec3 creme=mix(uTeinte[2],uTeinte[0],.10*q.z);creme=mix(creme,mix(uTeinte[0],uTeinte[3],.35),smoothstep(.17,.10,length(vec2(q.x*1.25,(q.y-.60)*.8)))*(1.-face)*step(.12,P.y));creme*=1.-.10*(1.-face)*smoothstep(.55,1.,q.y);
      if(face>.5){vec2 w=vec2(abs(P.x)-.064,P.y-.512);float ray=noise3(vec3(atan(w.y,w.x)*9.,length(w)*20.,2.));creme=mix(creme,uTeinte[0],.30*ray*smoothstep(.045,.10,length(w)));}
      tint=mix(brun,creme,clair);tint=mix(tint,uTeinte[3],smoothstep(-e,e,B+(noise3(P*vec3(110.,80.,110.))-.5)*.008));tint*=(1.-.34*q.w*loin*(1.-face))*(.90+.18*noise3(P*vec3(160.,60.,160.)));duvet=.8;power=12.;}
     else{ // écailles : elles se recouvrent vers la queue et changent de couleur avec l'angle
      float tete=smoothstep(.38,.46,P.y),yc=mix(.272,.560,tete),large=step(.17,abs(P.x));vec2 k=jambe>.5?vec2(atan(abs(P.x)-.100,P.z-(P.z<.02?-.11:.11))*2.6,(.3-P.y)*44.):vec2(atan(P.x,P.y-yc)*4.6,P.z*mix(34.,40.,tete)+30.);vec4 q=tuile(k);
      float net=loin*(1.-large)*smoothstep(.86,.55,abs(normalize(vNu).z))*smoothstep(-.012,.004,-A)*(1.-tete*max(smoothstep(.60,.65,P.y)*smoothstep(-.13,-.21,P.z),smoothstep(-.225,-.285,P.z))),dos=haut*smoothstep(.16,.34,P.y)*(1.-.45*tete),e=.0018,ventre=smoothstep(-e,e,A);
      tint=mix(uTeinte[0],uTeinte[1],clamp(.15+.85*dos+.10*(grain-.5),0.,1.));vec3 vif=tint*(.82+.36*q.z)+uTeinte[2]*.10*smoothstep(.55,.95,q.y)*(1.-dos*.4);vif*=1.-.38*q.w;tint=mix(tint,vif,net*.9);irise=net*(.35+.65*q.z);
      float pas=P.y>.20||P.z>.17?P.y*32.+P.z*10.:P.z*26.,b=fract(pas),creuse=smoothstep(.0,.10,b)*smoothstep(1.,.86,b);vec3 lame=uTeinte[2]*(.90+.14*b)*(.66+.34*mix(1.,creuse,loin));lame=mix(lame,mix(uTeinte[2],uTeinte[4],.30),.35*(1.-smoothstep(.0,.028,A)));tint=mix(tint,lame,ventre);
      feu=vLock.z*uChaleur*(.55+.45*mix(1.,1.-creuse*.7,ventre)+.35*q.w*(1.-ventre));satin=mix(uLustre,.18,ventre);power=30.;}
    }
    else if(role==1){float x=vLock.z/clamp(vDye.x,.5,1.);tint=x<.3?uTeinte[4]:x<.5?uTeinte[5]:x<.7?mix(uTeinte[5],vec3(.02,.012,.012),.6):x<.9?vec3(.80,.20,.24):vec3(.30,.035,.05);satin=x>.3&&x<.5?.9:x>.7?.6:.12;power=x>.3&&x<.5?48.:26.;if(x>.9)feu=uChaleur*.9;}
    else if(role==2){float v=vLock.y,r=noise3(vec3(P.x*60.,P.y*150.,P.z*60.));tint=vLock.z>.8?vec3(.055,.045,.05):vLock.z>.3?mix(vec3(.94,.56,.12),vec3(.42,.20,.06),smoothstep(.45,1.,v)):mix(vec3(.80,.66,.42),vec3(.98,.93,.80),smoothstep(.0,.7,v))*(.86+.20*r-.10*smoothstep(.7,1.,fract(v*7.))*step(.12,P.y));satin=.55;power=40.;}
    else if(role==3){ // \u0153il : iris rayonné, cercle sombre, pupille ronde ou fendue, deux éclats
     vec2 e=(vLock.xy-.5)*2.,q=(e-uRegard)/.80;float r=length(q),an=atan(q.y,q.x),fil=noise3(vec3(an*7.,r*3.,1.)),bas=smoothstep(.5,-.7,q.y);vec3 iris=mix(uIris[0],uIris[1],clamp(bas*.75+.35*fil*r+.15,0.,1.))*(.62+.55*smoothstep(1.,.45,r)+.35*bas*smoothstep(.95,.5,r));
     float pu=length(q*vec2(1.+uOeil.x*2.1,1.-uOeil.x*.32))/uOeil.y;tint=mix(iris,vec3(.012,.009,.012),smoothstep(1.06,.94,pu));tint=mix(tint,vec3(.02,.014,.014),smoothstep(.80,.93,r));tint=mix(tint,vec3(.86,.82,.78),smoothstep(1.0,1.05,r));tint*=1.-.45*smoothstep(.15,.95,e.y);
     satin=1.;power=90.;verre=1.;ombre=1.;feu=0.;clarte=iris*smoothstep(.96,1.08,pu)*smoothstep(.90,.78,r)*(1.-.45*smoothstep(.1,.9,e.y));}
    else if(role==4){tint=vec3(1.,.66,.20);satin=1.;power=60.;verre=.6;}
    else if(role==5){vec2 q=vLock.xy;tint=mix(uDrape[0],uDrape[1],smoothstep(.02,.0,abs(q.y-.80)-.045));tint*=.90+.14*sin(P.x*900.)*sin(P.y*900.)*loin;satin=.08;power=9.;duvet=.25;}
    else if(role==6){ // voile de l'aile : nervures fines, plus claire vers le bord, percée par la lumière
     float u=vLock.x,v=vLock.y,ne=abs(fract(u*3.+.5*sin(v*5.))-.5),br=noise3(vec3(u*9.,v*16.-abs(u-.5)*7.,4.));tint=vLock.z>.8?mix(vec3(.92,.30,.10),vec3(1.,.62,.16),v):mix(vec3(.80,.17,.075),vec3(.98,.50,.16),smoothstep(.25,1.05,v+.12*br));tint*=.86+.20*br;tint*=1.-.30*smoothstep(.06,.0,ne)*(1.-v*.5);tint*=1.-.25*smoothstep(.93,1.,v)*step(vLock.z,.7);satin=.22;power=18.;perce=vLock.z>.8?.35:1.;}
    else if(role==7){float v=vLock.y,f=noise3(vec3(vLock.x*6.,v*5.-uTime*2.3,uTime*.7));tint=mix(vec3(.95,.20,.03),vec3(1.,.74,.16),smoothstep(.0,.75,v+.35*(f-.5)));feu=(.55+.45*f)*(.55+.6*uChaleur);satin=.3;if(vLock.z<.8){tint=mix(vec3(.85,.10,.03),vec3(1.,.55,.12),f);verre=.6;feu*=.9;}}
    else if(role==8){ // rémiges et couvertures : tuyau clair, barbes, barres sombres
     float u=abs(vLock.x-.5)*2.,v=vLock.y,x=vLock.z;if(x>.95){tint=vec3(.90,.80,.60)*(.86+.2*grain);satin=.05;}
     else{float barbe=.5+.5*sin((v*46.+u*15.)*1.6),bar=smoothstep(.35,.75,sin(v*21.+x*6.));tint=mix(uTeinte[0],uTeinte[1],x<.4?.75:.30+.5*grain);tint=mix(tint,uTeinte[3],x<.4?.62*bar*smoothstep(.02,.25,v):.35*smoothstep(.45,.75,v)*smoothstep(.95,.75,v));tint=mix(tint,uTeinte[2],x<.4?.30*smoothstep(.86,1.,v):.75*smoothstep(.80,.97,v+.10*u));tint*=mix(1.,.90+.16*barbe,loin);tint=mix(tint,uTeinte[2]*.8,smoothstep(.12,.0,u)*.5*step(x,.55));tint*=1.-.28*smoothstep(.75,1.,u);}
     duvet=.5;power=16.;}
    else{float x=vLock.z,y=vLock.y,c=fract(vLock.x*30.);tint=x>.8?vec3(.42,.03,.03):mix(vec3(.20,.075,.030),vec3(.34,.13,.05),grain);if(x<.8)tint=mix(tint,vec3(.86,.70,.42),step(abs(abs(y-.5)-.21),.045)*step(.25,c)*step(c,.75)*loin);satin=x>.8?.7:.35;power=26.;}
    diffuseColor.rgb=tint*mix(.30,1.,ombre);`)
   .replace('#include <specularmap_fragment>','float specularStrength=satin*mix(.3,1.,ombre);')
   .replace('#include <lights_phong_fragment>','BlinnPhongMaterial material;material.diffuseColor=diffuseColor.rgb;material.specularColor=mix(vec3(1.,.96,.90),tint,.35)*.34;material.specularShininess=power;material.specularStrength=specularStrength;')
   .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    if(perce>0.){float dos=max(0.,-dot(normal,directionalLights[0].direction));reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.25,.80,.45)*directionalLights[0].color*dos*.34*perce;}
    if(duvet>0.){float l=dot(normal,directionalLights[0].direction);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*.10*duvet*smoothstep(-.45,.15,l)*smoothstep(.55,.0,l);}
    #endif`)
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    totalEmissiveRadiance+=clarte*.42*(.35+.65*shine);
    if(role==7)totalEmissiveRadiance+=tint*feu*1.15;else if(feu>0.)totalEmissiveRadiance+=mix(vec3(1.,.20,.02),vec3(1.,.62,.14),feu)*feu*.95;`)
   .replace('#include <envmap_fragment>',`
    float rim=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.4);
    #ifdef USE_ENVMAP
     vec3 oeil=normalize(vWorldPosition-cameraPosition),wn=inverseTransformDirection(normal,viewMatrix),bond=reflect(oeil,wn),mir=textureCube(envMap,vec3(flipEnvMap*bond.x,bond.yz),role==3?1.:3.4).rgb;
     if(role==4)outgoingLight=outgoingLight*.55+mir*mix(tint*1.3,vec3(1.),rim)*(.45+.5*rim)*shine;
     else outgoingLight+=mir*(satin*(role==3?.07+.30*rim:.26*rim)+duvet*.10*rim)*shine*ombre;
    #endif
    outgoingLight+=tint*duvet*rim*.42*ombre*(.35+.65*shine);
    if(uAppoint>0.&&role!=7){float face=clamp(dot(normal,normalize(vViewPosition)),0.,1.);outgoingLight+=diffuseColor.rgb*vec3(1.,.95,.87)*uAppoint*(.25+.75*face)*(role==3?.5:1.);} // lumière d'appoint, venue de l'\u0153il : la bête que l'on choisit se voit le soir aussi
    if(irise>0.){float an=dot(normal,normalize(vViewPosition));vec3 ir=mix(vec3(.10,.95,.62),vec3(.98,.86,.22),smoothstep(.85,.45,an));ir=mix(ir,vec3(.25,.55,1.),smoothstep(.45,.12,an));outgoingLight+=ir*irise*.20*smoothstep(1.,.35,an)*(.35+.65*shine)*ombre;}
    if(role==3){vec3 n=normalize(vNormal);float a=dot(n,normalize(vec3(-.34,.46,.82))),b=dot(n,normalize(vec3(.34,-.30,.89)));outgoingLight+=vec3(1.)*(smoothstep(.962,.975,a)+.45*smoothstep(.985,.993,b))*(.45+.55*shine);}`)
 }
 return m
}
function lireBete(buf){
 {const o=new Uint8Array(buf);if(o[0]===68&&o[1]===49&&o[2]===48)buf=ouvrir10(o)}
 const n=new DataView(buf).getUint32(0,true),h=JSON.parse(new TextDecoder().decode(new Uint8Array(buf,4,n))),at=4+n,N=h.n,P=new Int16Array(buf,at+h.p,N*3),M=new Int8Array(buf,at+h.m,N*3),C=new Uint8Array(buf,at+h.c,N*4),L3=new Uint8Array(buf,at+h.t,N*3),B3=new Uint8Array(buf,at+h.b,N*3),W3=new Uint8Array(buf,at+h.w,N*3)
 const pos=new Float32Array(N*3),nor=new Int8Array(N*4),lock=new Uint8Array(N*4),si=new Uint8Array(N*4),sw=new Uint8Array(N*4);for(let i=0;i<N;i++)for(let k=0;k<3;k++){pos[i*3+k]=P[i*3+k]/16384;nor[i*4+k]=M[i*3+k];lock[i*4+k]=L3[i*3+k];si[i*4+k]=B3[i*3+k];sw[i*4+k]=W3[i*3+k]}
 const g=new T.BufferGeometry(),set=(k,a,s,q)=>g.setAttribute(k,new T.BufferAttribute(a,s,q));set('position',pos,3);set('normal',nor,4,true);set('dye',new Uint8Array(C),4,true);set('lock',lock,4,true);set('skinIndex',si,4);set('skinWeight',sw,4,true);g.setIndex(new T.BufferAttribute(new Uint16Array(buf,at+h.i,h.f*3),1));g.boundingSphere=new T.Sphere(V(0,.36,.05),.95)
 const F={nom:h.nom,h,g,os:h.os.map(o=>({nom:o[0],pere:o[1],rest:V(o[2],o[3],o[4])})),pli:Object.fromEntries(Object.entries(h.pli||{}).map(([k,q])=>[k,new T.Quaternion(...q)]))};F.id=Object.fromEntries(F.os.map((o,i)=>[o.nom,i]));F.inverses=F.os.map(o=>new T.Matrix4().makeTranslation(-o.rest.x,-o.rest.y,-o.rest.z))
 F.axe=[-1,1].map(f=>V(cos(-h.yeux.yaw*f),0,-sin(-h.yeux.yaw*f)));if(h.avant)F.pattes=[-1,1].flatMap(f=>[[h.avant,1,f],[h.arriere,0,f]]).sort((p,q)=>q[1]-p[1]).map(([J,av,f])=>{const [A,B,C,D]=J.map(q=>V(q[0]*f,q[1],q[2])),n=B.clone().sub(A).cross(C.clone().sub(B)).normalize(),L=f<0?'G':'D';return {av:!!av,f,A,B,C,D,l1:A.distanceTo(B),l2:B.distanceTo(C),i1:cadre9(B.clone().sub(A),n).invert(),i2:cadre9(C.clone().sub(B),n).invert(),noms:av?['bras'+L,'avant'+L,'patte'+L]:['cuisse'+L,'jambe'+L,'pied'+L]}})
 if(h.v===2)completer10(F,buf,at)
 return F
}
const matBete9=new T.Matrix4(),x9=V(),y9=V(),z9=V()
function cadre9(d,n){x9.copy(d).normalize();z9.copy(n).addScaledVector(x9,-n.dot(x9)).normalize();y9.crossVectors(z9,x9);return new T.Quaternion().setFromRotationMatrix(matBete9.makeBasis(x9,y9,z9))}
async function chercherBete(nom){
 const r=await fetch('bete-'+nom+'.txt?v=20');if(!r.ok)throw r.status
 const raw=atob((await r.text()).trim()),b=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)b[i]=raw.charCodeAt(i);recevoirBete(lireBete(b.buffer))
}
function recevoirBete(F){
 menagerie9.formes.set(F.nom,F);for(const q of [...menagerie9.vives])if(q.kind===F.nom)vetirBete(q)
 for(const k of [...photos.keys()])if(k==='compagnon:'+F.nom)photos.delete(k);if(typeof sheet!=='undefined'&&sheet?.tab==='compagnon'&&typeof renderSheet==='function')renderSheet()
}
const demandes9=new Set()
function vouloirBete(nom){if(!menagerie9.actif||demandes9.has(nom)||!pelages[nom]||typeof fetch!=='function'||typeof document.createElement!=='function')return;demandes9.add(nom);chercherBete(nom).catch(()=>{later(()=>demandes9.delete(nom),9000)})}
function vetirBete(q){
 const F=menagerie9.formes.get(q.kind);if(!F||q.bete||!menagerie9.actif)return
 const vieux=q.m;q.bete=new (estDragon10(q.kind)?Dragon:Bete)(F,q.parent,q.look9);q.m=q.bete.m;q.m.castShadow=vieux.castShadow;q.parent.remove(vieux);vieux.material.dispose()
}
function quitterBete(q){world.remove(q.g||q.parent);menagerie9.vives.delete(q);q.m.material.dispose();q.m.skeleton?.dispose()}
const hasard9=(a=1,b)=>b===undefined?Math.random()*a:a+(b-a)*Math.random(),eul9=new T.Euler(),id9=new T.Quaternion(),qa9=new T.Quaternion(),qb9=new T.Quaternion(),qc9=new T.Quaternion(),va9=V(),vb9=V(),vc9=V(),vd9=V(),vn9=V(),vu9=V()
const lisse9=(a,b,x)=>ease(clamp((x-a)/(b-a))),vers9=(a,b,k,d)=>mix(a,b,1-Math.exp(-k*d))
const naturels9={
 chien:{pas:1,assis:.78,lit:.124,queue:[[0,0,0,0],[.35,.15,0,0],[.35,.10,0,0],[-.35,-.2,0,0]],enroule:.15,remue:1,oreille:.6,gestes:['gratte','ebroue','baille','regard','penche','langue']},
 chat:{pas:.92,assis:.86,lit:.108,queue:[[0,0,0,0],[.98,.38,-.10,-.15],[.98,.34,-.10,-.15],[.55,.25,-.05,0]],enroule:.95,remue:.35,oreille:1,gestes:['toilette','baille','regard','etire','penche','gratte']},
 renard:{pas:1,assis:.80,lit:.116,queue:[[0,0,0,0],[.10,.16,.14,.10],[.06,.16,.16,.10],[.12,.10,.05,0]],enroule:.55,remue:.45,oreille:1,gestes:['flaire','ebroue','regard','baille','penche','gratte']},
 dragonnet:{pas:1,assis:.74,lit:.132,queue:[[0,0,0,0],[-.30,.02,.14,.12],[-.16,.02,.06,.06],[-.05,0,0,-.05]],enroule:.42,remue:.5,oreille:1,gestes:['anneau','eternue','ailes','regard','penche','baille','gratte']},
 hibou:{pas:1,assis:0,lit:.1,queue:[[0,0,0,0]],enroule:0,remue:.3,oreille:.7,gestes:['tourne','ebouriffe','penche','regard','ailes','hulule']}}
const dureeGeste={gratte:1.7,ebroue:1.05,baille:1.9,regard:2.6,penche:1.7,langue:3.2,toilette:2.8,etire:1.9,flaire:2.2,anneau:2.1,eternue:1.35,ailes:1.7,tourne:3.2,ebouriffe:1.5,hulule:1.8,fete:2.4}
class Bete{
 constructor(F,parent,look){
  this.F=F;this.kind=F.nom;this.car=naturels9[F.nom];this.parent=parent;const mat=beteMaterial(F.nom),os=[];for(const o of F.os){const b=new T.Bone();b.position.copy(o.rest);const p=os[o.pere];if(p){b.position.sub(F.os[o.pere].rest);p.add(b)}os.push(b)}
  const m=this.m=new T.SkinnedMesh(F.g,mat);m.add(os[0]);m.bind(new T.Skeleton(os,F.inverses),new T.Matrix4());m.boundingSphere=new T.Sphere(V(0,.38,.05),1.05);m.castShadow=true;m.userData.bete=this;parent.add(m)
  this.b=Object.fromEntries(F.os.map((o,i)=>[o.nom,os[i]]));this.base=os.map(b=>b.position.clone());this.u=mat.userData.u;this.vole=F.nom==='hibou'||F.nom==='dragonnet';this.oiseau=F.nom==='hibou'
  Object.assign(this,{x:null,y:0,z:0,h:0,s:1,v:0,tour:0,phase:hasard9(),allure:[1,0,0],horloge:hasard9(40),assis:0,couche:0,vol:0,plie:1,batt:0,ail:hasard9(6),clin:1+hasard9(3),geste:'',gt:0,gd:1,suite:1.5+hasard9(3),lacet:0,tangage:0,roulis:0,regX:0,regY:0,cote:1,gk:0,gu:0,souffle:0,vise:null,veut:{assis:0,couche:0,vol:0,joie:0},joie:0,chaud:.2,queueV:[0,0],queueX:[0,0],oreilles:[0,0],oreillesV:[0,0],oreillesA:[0,0],balance:0,balV:0,tasse:0,gueule:0,repos:0,dodo:0,vyPrec:0})
  this.pieds=F.pattes?F.pattes.map(()=>({x:null,y:0,z:0,u:null,de:0,ax:0,ay:0,az:0,leve:0})):null;this.habiller(look);this.temps=0
 }
 habiller(look={}){const c=wares.cape.items[look?.cape]||wares.cape.items.azur,put=(v,h)=>{const q=new T.Color(h);v.set(q.r,q.g,q.b)};const H=cuve12.fils('collier',look?.collier);put(this.u.uDrape.value[0],H.main??c.main);put(this.u.uDrape.value[1],H.second??c.second??c.hem)}
 dire(k,dir){if(this.geste===k)return;this.geste=k;this.gt=0;this.gd=dureeGeste[k]||1.5;this.cote=dir??(hasard9()<.5?-1:1);this.fait=0;this.debut?.(k)}
 place(d){
  this.parent.updateWorldMatrix(true,false);const e=this.parent.matrixWorld.elements,x=e[12],y=e[13],z=e[14],h=atan2(e[8],e[10]),s=hypot(e[0],e[1],e[2]);this.s=s
  if(this.x===null||hypot(x-this.x,z-this.z)>1.6||abs(y-this.y)>1.2){this.v=this.tour=0;if(this.pieds)for(const f of this.pieds)f.x=null}
  else if(d>0){const dx=(x-this.x)/d,dz=(z-this.z)/d,av=-sin(h)*dx-cos(h)*dz;this.v=vers9(this.v,clamp(av,-3,9),14,d);this.tour=vers9(this.tour,clamp(angleDiff(h,this.h)/d,-7,7),10,d);this.vy=(y-this.y)/d}
  this.x=x;this.y=y;this.z=z;this.h=h
 }
 reprendre(){const w=this.veut;this.assis=w.assis;this.couche=w.couche;this.vol=w.vol;this.plie=w.vol?0:1;this.dodo=w.dodo&&w.couche?1:0;this.joie=w.joie;if(!this.geste.endsWith('12'))this.geste='';this.gueule=0}
 sol(x,z){if(this.socle)return this.y;const g=level(x,z);return abs(g-this.y)>.42?this.y:g}
 vivre(d){
  this.place(d);this.horloge+=d;const w=this.veut,vite=abs(this.v),bouge=vite>.12||abs(this.tour)>.9,c=this.car
  this.vol=vers9(this.vol,w.vol,w.vol?9:7,d);this.assis=vers9(this.assis,bouge||w.vol?0:w.assis,bouge?14:7,d);this.couche=vers9(this.couche,bouge||w.vol?0:w.couche,bouge?12:4.5,d);this.dodo=vers9(this.dodo,w.dodo&&this.couche>.6?1:0,1.6,d)
  this.joie=vers9(this.joie,w.joie?1:0,w.joie?9:2.6,d)
  if(this.geste){this.gt+=d;if(this.gt>=this.gd||bouge&&!['ebroue','eternue','anneau','fete'].includes(this.geste)&&(vite>.6||!this.geste.endsWith('12'))){this.geste='';this.suite=(this.calme?6:2.2)+hasard9(this.calme?7:4.5)}}
  else if(!w.joie&&!this.dodo&&(this.suite-=d)<0&&!bouge){const L=c.gestes.filter(k=>!(this.vol>.4&&['gratte','toilette','etire','ebouriffe','tourne','ailes'].includes(k))&&!(this.couche>.5&&['gratte','etire','ailes','flaire'].includes(k))&&!(this.sage&&['gratte','toilette','flaire','etire'].includes(k))&&!(this.face&&['regard','tourne','gratte','toilette','flaire','etire'].includes(k)))
;this.dire(L[floor(hasard9(L.length))])}
  const g=this.geste,u=g?this.gt/this.gd:0,k=g?sin(PI*clamp(u))**.6:0;this.gk=k;this.gu=u
  this.clin-=d;if(this.clin<-.15)this.clin=hasard9()<.18?.10:1.5+hasard9(3.4)
  let ly=0,lp=0;const cible=this.vise;if(cible){const dx=cible.x-this.x,dz=cible.z-this.z,L=hypot(dx,dz);ly=angleDiff(atan2(-dx,-dz),this.h);lp=atan2(cible.y-(this.y+.56*this.s),max(.35,L));const m=this.oiseau?2.3:1.15;if(abs(ly)>m+.5){ly=0;lp*=.3}ly=clamp(ly,-m,m);lp=clamp(lp,-.55,.62)}
  else{const q=this.horloge*.31;ly=.5*sin(q*2.1)*sin(q*.83+1.7);lp=.12*sin(q*1.3)}
  if(g==='regard'){ly=mix(ly,this.cote*.9,k);lp=mix(lp,.22,k)}if(g==='tourne')ly=mix(ly,this.cote*2.7,lisse9(0,.28,u)*(1-lisse9(.68,.95,u)))
  const vif=this.oiseau?11:6.5;this.lacet=vers9(this.lacet,ly,vif,d);this.tangage=vers9(this.tangage,lp,vif,d);this.roulis=vers9(this.roulis,g==='penche'?this.cote*.42*k:this.incline||0,8,d)
  this.regX=vers9(this.regX,clamp((ly-this.lacet)*.5+.10*sin(this.horloge*.9)*(cible?0:1),-.26,.26),18,d);this.regY=vers9(this.regY,clamp((lp-this.tangage)*.5,-.2,.2),18,d)
  const rythme=this.dodo?1.1:1.9+2.8*min(1,vite/4)+this.joie*1.4;this.resp=(this.resp||0)+d*rythme;const r=.5+.5*sin(this.resp);this.souffle=r;this.chaud=vers9(this.chaud,.16+.34*r+.5*this.joie+(g==='anneau'||g==='eternue'?.75*k:0),9,d)
  for(const i of [0,1]){if(hasard9()<d*.5)this.oreillesA[i]=hasard9(-.5,.5);const but=this.oreillesA[i]*c.oreille-(vite>2.6?.55:0)-(g==='ebroue'?.4*sin(this.gt*40+i*2):0);this.oreillesV[i]+=((but-this.oreilles[i])*90-this.oreillesV[i]*9)*d;this.oreilles[i]+=this.oreillesV[i]*d}
  this.queueV[0]+=((-this.tour*.10-this.queueX[0])*46-this.queueV[0]*7)*d;this.queueX[0]+=this.queueV[0]*d;const vy=clamp(this.vy||0,-4,4);this.queueV[1]+=((-vy*.10-this.queueX[1])*46-this.queueV[1]*7)*d;this.queueX[1]+=this.queueV[1]*d
  this.balV+=((-this.v*.05-this.tour*.03-this.balance)*120-this.balV*5)*d;this.balance+=this.balV*d
  if(this.vole)this.ailes(d,vite);if(this.pieds)this.marcher(d,vite);this.gueule=vers9(this.gueule,this.bouche(g,u,k),16,d);this.apres?.(d)
 }
 bouche(g,u,k){if(g==='baille')return lisse9(.12,.45,u)*(1-lisse9(.72,.95,u));if(g==='anneau')return .45*lisse9(.35,.5,u)*(1-lisse9(.75,.9,u));if(g==='eternue')return u>.5&&u<.72?.9:.12*k;if(g==='langue')return .42*k;if(g==='hulule')return .5*max(0,sin(u*PI*4))*k;if(g==='toilette')return .22;return (this.joie*.42*(.6+.4*sin(this.horloge*9)))+(this.kind==='chien'&&abs(this.v)>2?.35:0)}
 ailes(d,vite){
  const g=this.geste,k=this.gk,libre=this.vol,montre=g==='ailes'?k:0,freq=(this.oiseau?2.35:2.9)+(this.vy>0?.9:0)+this.joie*.6;this.ail+=d*freq*tau*(libre>.15?1:0);const plane=this.oiseau&&vite>2.6?lisse9(.2,.8,sin(this.horloge*1.3)):0
  this.plane=vers9(this.plane||0,plane,5,d);this.plie=vers9(this.plie,1-max(libre>.12?1:0,montre*.92,this.joie*(libre>.3?0:.75)),libre>.12?12:7,d);this.batt=vers9(this.batt,libre>.12?(1-.86*this.plane):montre*.10+this.joie*.42,9,d);if(libre<.15)this.ail+=d*(this.joie*20+montre*9)
 }
 marcher(d,vite){
  if(this.vol>.35){for(const f of this.pieds){f.x=null;f.u=null}return}
  const S=this.s,P=this.F.pattes,s=max(vite,abs(this.tour)*.16),run=clamp((s-2.7)/.9),trot=clamp((s-1.0)/.5)*(1-run),but=[1-run-trot,trot,run];for(let i=0;i<3;i++)this.allure[i]=vers9(this.allure[i],but[i],7,d)
  const [w,q,g]=this.allure,va=s>.10,long=(w*(.26+.30*s)+q*(.34+.27*s)+g*(.72+.19*s))*S,cad=va?clamp(s/long,.8,4.2):0,portee=min(w*.62+q*.48+g*.34,1.02*cad*.31*S/max(.25,s));this.phase=(this.phase+cad*d)%1;this.cad=cad;this.portee=portee
  const dec=[w*.25+q*.5+g*.50,w*.75+q*1+g*.60,g*.12,w*.5+q*.5],hx=-sin(this.h),hz=-cos(this.h),haut=(w*.045+q*.070+g*.10)*S,c=cos(this.h),n=sin(this.h);let leves=0;for(const f of this.pieds)if(f.u!==null)leves++
  this.pieds.forEach((f,i)=>{
   const [ox,oz]=this.logis(i),nx=this.x+c*ox+n*oz,nz=this.z-n*ox+c*oz,ph=((this.phase-dec[i])%1+1)%1,air=(ph-portee)/(1-portee);if(f.x===null){f.x=nx;f.z=nz;f.y=this.sol(nx,nz);f.u=null;f.leve=0}
   if(f.u===null){f.leve*=Math.exp(-d*30);if(va?ph>portee&&air<.8:hypot(f.x-nx,f.z-nz)>.035*S&&leves<2&&!(this.geste==='gratte'&&i===(this.cote<0?2:3))){f.u=0;f.de=va?air:0;f.ax=f.x;f.az=f.z;f.ay=f.y;leves++}}
   else{
    const fini=va&&ph<portee;f.u=fini?1:min(1,va?max(f.u,(air-f.de)/(1-f.de)):f.u+d*5.2);const reste=va?(1-ph)/cad:0,devant=fini||!va?0:reste+portee/(2*cad),k=ease(f.u),t1=clamp(this.tour*devant,-.6,.6),c1=cos(this.h+t1),n1=sin(this.h+t1)
    if(!fini){f.x=mix(f.ax,this.x+hx*this.v*devant+c1*ox+n1*oz,k);f.z=mix(f.az,this.z+hz*this.v*devant-n1*ox+c1*oz,k)}const sol=this.sol(f.x,f.z);f.y=mix(f.ay,sol,k);f.leve=vers9(f.leve,(va?haut:.030*S)*sin(PI*f.u)**.9,45,d);if(f.u>=1){f.u=null;f.y=sol;f.leve*=.2}
   }
  })
 }
 logis(i){const l=this.F.pattes[i],a=this.assis,k=this.couche,S=this.s;let x=l.D.x,z=l.D.z;if(l.av){x*=1-.10*a+.04*k;z+=.018*a-.075*k}else{x*=1+.26*a+.34*k;z+=-.052*a-.030*k}if(this.geste==='etire'){if(l.av)z-=.09*this.gk}return [x*S,z*S]}
 pose(){
  const b=this.b,F=this.F,c=this.horloge,g=this.geste,k=this.gk,u=this.gu,j=this.joie;for(const e of [['cilG',0],['cilD',1],['sousG',0],['sousD',1]]){const cil=e[0][0]==='c',ferme=max(this.clin<0?sin(PI*clamp(-this.clin/.15)):0,this.dodo,g==='baille'?k*.85:0,g==='eternue'&&u<.62?k*.9:0,g==='toilette'?.75*k:0,g==='ebroue'?.9*k:0),las=.10+.18*this.couche,rire=.55*j*(cil?0:1);b[e[0]].quaternion.setFromAxisAngle(F.axe[e[1]],cil?-1.10*max(ferme,las*(1-j)):.62*max(ferme,rire,.12))}
  this.u.uRegard.value.set(this.regX,this.regY);this.u.uChaleur.value=this.kind==='dragonnet'?this.chaud*(1+.9*airs.uGlow.value):0;this.u.uSouffle.value=(.0035+.0045*this.souffle)*(1+this.dodo*.5);this.u.uGonfle.value=this.vol*(-.022*sin(this.ail+.9)*this.batt)+.004*sin(c*2.1);this.u.uOeil.value.y=pelages[this.kind].pupille*(1+.22*j+.10*sin(c*.7))
  this.oiseau?this.poseOiseau():this.poseQuatre();this.poseAiles()
 }
 tourne(nom,x,y=0,z=0){const o=this.b[nom];if(o)o.rotation.set(x,y,z)}
 poseQuatre(){
  const b=this.b,F=this.F,P=F.pattes,S=this.s,c=this.horloge,g=this.geste,k=this.gk,u=this.gu,[w,q,ga]=this.allure,vite=abs(this.v),va=min(1,vite/.8),T1=tau*this.phase,a=this.assis,cc=this.couche,v=this.vol,j=this.joie,rT=F.os[F.id.tronc].rest,rB=F.os[F.id.bassin].rest,Lz=P[2].A.z-P[0].A.z,hanche=P[2].A.y,bas=this.car.assis*(hanche-.098)
  const etire=g==='etire'?k:0,secoue=g==='ebroue'?sin(this.gt*34)*k:0,assisA=Math.asin(clamp(bas/Lz,-.95,.95))*a;let penche=assisA*.96-etire*.30,py=-.012*a,pz=.030*a
  py-=cc*(P[0].A.y-this.car.lit)-etire*-.055;penche+=ga*va*.12*cos(T1-.75)+.015*w*va*sin(2*T1)-v*(.10+clamp(this.v*.055,-.12,.30))+v*.10*sin(this.ail)*this.batt*.4;py+=va*(-.006*w*cos(2*T1)-.014*q*cos(2*T1-2.6)+.040*ga*cos(T1-5.6))+.004*sin(this.resp||0)*(1-va)
  const fy=this.vol<.35&&this.pieds[0].x!==null?((this.pieds[0].y+this.pieds[1].y)/2-this.y)/S:0,ry=this.vol<.35&&this.pieds[0].x!==null?((this.pieds[2].y+this.pieds[3].y)/2-this.y)/S:0,pente=clamp(atan2(fy-ry,Lz),-.4,.4)*(1-v);penche+=pente;py+=(fy+ry)/2*(1-v)
  const pivot=P[0].A,cp=cos(penche),sp=sin(penche),dy=rT.y-pivot.y,dz=rT.z-pivot.z,leger=clamp(-this.tour*.035*min(1.4,vite/2.5),-.2,.2)
  b.tronc.position.set(leger*-.05,pivot.y+py+dy*cp-dz*sp,pivot.z+pz+dy*sp+dz*cp);eul9.set(penche,secoue*.05,leger+secoue*.22+.012*w*va*sin(T1)+(g==='gratte'?this.cote*.10*k:0));b.tronc.quaternion.setFromEuler(eul9)
  b.bassin.rotation.set(-ga*va*.26*cos(T1-.35)+assisA*.10+etire*.55-.12*cc,clamp(-this.tour*.05,-.2,.2)+j*.10*sin(c*13)*(this.kind==='chien'?1:.3),-secoue*.16+w*va*.05*sin(T1)+cc*.10)
  const rend=penche,by=this.lacet,bp=this.tangage,baille=g==='baille'?k:0,hoche=va*(.05*w*sin(2*T1+.6)+.05*q*sin(2*T1)+.10*ga*sin(T1+.4)),flaire=g==='flaire'?k:0,dort=this.dodo,atch=g==='eternue'?(u<.55?lisse9(.1,.5,u)*.38:-.55*(1-lisse9(.55,.85,u))):0,anneau=g==='anneau'?.20*k:0,gra=g==='gratte'?k:0,toi=g==='toilette'?k:0
  this.tourne('cou',-rend*.52-hoche*.6+bp*.40-.12*a+.10*cc*(1-dort)-.95*dort*.55-.80*flaire+atch*.45+baille*.18-etire*-.30-.55*toi,by*.42+gra*-this.cote*.25,this.roulis*.28+secoue*.25+gra*this.cote*.35);this.tourne('tete',-rend*.48+hoche*.5+bp*.60+.10*a-.28*dort+.30*flaire+.10*flaire*sin(c*13)+atch*.55+baille*.24+anneau-.30*toi+.10*toi*sin(c*8)+.03*sin(c*1.1)*(1-va),by*.58-gra*this.cote*.2+j*.06*sin(c*7),this.roulis*.72+secoue*.75+gra*this.cote*.45)
  this.tourne('machoire',-.62*this.gueule);if(b.langue){const L=this.kind==='chien'?clamp(this.gueule*1.7):toi*.9;b.langue.position.copy(this.base[F.id.langue]);b.langue.position.z-=.030*L;b.langue.position.y-=.004*L;b.langue.rotation.set(-.38*L+.10*L*sin(c*11),0,0);b.langue.scale.setScalar(.55+.45*L)}
  this.oreille(j,secoue);if(b.medaille)b.medaille.rotation.set(clamp(this.balance*2.2-rend*.55,-.9,.9),0,secoue*.7+.05*sin(c*2.3))
  this.queue(va,a,cc,v,j,secoue,penche+b.bassin.rotation.x);for(let i=0;i<4;i++)this.patte(i,P[i],penche)
 }
 oreille(j,secoue=0){for(const [i,L,f] of [[0,'G',-1],[1,'D',1]]){const e=this.oreilles[i],o=this.kind;if(o==='chien'){this.tourne('oreille'+L,-e*.35+clamp(this.queueX[1],-.6,.6),0,f*(.10*j+clamp(abs(e)*.12,0,.3))+clamp(this.queueX[0]*1.4,-.5,.5)-secoue*.6);this.tourne('bout'+L,-e*.5,0,f*.05-secoue*.5)}else if(o==='dragonnet'){this.tourne('oreille'+L,0,f*(-.10-.42*max(0,-e)+.34*j+.18*e),f*(.10*j+.10*e));}else if(o==='hibou')this.tourne('oreille'+L,-.30*max(0,-e)-.12*e+.18*j,0,f*(-.20*j+.10*e));else{this.tourne('oreille'+L,.30*min(0,e),f*(-.55*e),f*(-.25*max(0,-e)+.06*j));}}}
 queue(va,a,cc,v,j,secoue,rend=0){
  const c=this.horloge,Q=this.car.queue,run=clamp((abs(this.v)-1.6)/2),n=5,en=this.car.enroule*max(a*.9,cc)*(this.sens||1),bat=this.kind==='chien'?(.12+.55*j+.18*(this.vise?1:0)*(1-va)+.10*va)*sin(c*(j>.3?19:9)):this.kind==='chat'?.16*sin(c*1.5)+.10*j*sin(c*6):this.kind==='renard'?.12*sin(c*1.9)+.30*j*sin(c*10):.16*sin(c*1.7)+.26*j*sin(c*8)
  for(let i=0;i<n;i++){const o='queue'+(i+1);if(!this.b[o])break;const r=m=>Q[m][min(3,i)]||0,debout=1-max(a,cc,run*.999),x=r(0)*debout+r(1)*a+r(2)*cc*(1-a)+r(3)*run*(1-max(a,cc)),lag=c*2.2-i*.75;this.tourne(o,x-(i?0:rend*(.96-.30*run*(1-a)))+.05*sin(lag)*(1-va*.5)+clamp(this.queueX[1],-.7,.7)*(.3+.15*i)-v*(.10-.05*i)+(this.kind==='chat'?.10*sin(c*1.1-i*.9):0),clamp(this.queueX[0],-1,1)*(.35+.18*i)+bat*(i?.6+.10*i:1)*(1-.5*en)+en*(i?.62:.35),secoue*.2)}
 }
 patte(i,l,penche){
  const b=this.b,F=this.F,f=this.pieds[i],S=this.s,g=this.geste,k=this.gk,[w,q,ga]=this.allure,av=l.av,parent=av?b.tronc:b.bassin,rT=F.os[F.id.tronc].rest,rB=F.os[F.id.bassin].rest
  qa9.copy(b.tronc.quaternion);va9.copy(l.A).sub(rT).applyQuaternion(qa9).add(b.tronc.position);if(!av){va9.copy(rB).sub(rT).applyQuaternion(qa9).add(b.tronc.position);qa9.multiply(b.bassin.quaternion);va9.add(vb9.copy(l.A).sub(rB).applyQuaternion(qa9))}
  let tx,ty,tz,plie=0;const v=this.vol
  if(f.x===null){
   const p=.03*sin(this.ail-1.2+i)*this.batt,at=1-lisse9(0,.6,(this.y-this.sol(this.x,this.z))/.55);tx=l.D.x*(av?.92:.96);ty=l.D.y+b.tronc.position.y-rT.y+(av?.055:.030)*(1-at)+p*.4;tz=l.D.z+(av?.035:.095)*(1-at)-.03*at*(av?1:.4);plie=(av?-1.15:-.95)*(1-at)
  }else{
   const dx=f.x-this.x,dz=f.z-this.z,cs=cos(this.h),sn=sin(this.h);tx=(cs*dx-sn*dz)/S;tz=(sn*dx+cs*dz)/S;ty=(f.y-this.y)/S+l.D.y+f.leve/S
   if(f.u!==null)plie=-(w*.7+q*.95+ga*1.15)*sin(PI*min(1,f.u*1.1))*(f.u<.9?1:0);else if(this.v>.2){const [ox,oz]=this.logis(i),arr=clamp((tz-oz/S-.02)/.10);plie=-.55*arr*(1-this.assis);ty+=.012*arr}
   if(!av){plie+=.66*max(this.assis,this.couche);ty+=.027*max(this.assis,this.couche)}else if(this.couche>.01){plie+=.42*this.couche;ty+=.017*this.couche}
  }
  if(g==='gratte'&&!av&&(l.f===this.cote)){const e=k,t1=sin(this.gt*32);tx=mix(tx,l.f*(.150),e);ty=mix(ty,.40+.018*t1,e);tz=mix(tz,-.085+.020*t1,e);plie=mix(plie,-.35,e)}
  if(g==='toilette'&&av&&l.f===this.cote){const e=k;tx=mix(tx,l.f*.030,e);ty=mix(ty,.355+.014*sin(this.gt*8),e);tz=mix(tz,-.300,e);plie=mix(plie,-1.5,e)}
  if(this.fete9&&av&&this.assis>.5){const e=this.fete9;ty=mix(ty,.24+.03*sin(this.horloge*15+i*1.6),e);tz=mix(tz,l.D.z-.055,e);plie=mix(plie,-1.1,e)}
  const cr=cos(plie),sr=sin(plie),ry=l.C.y-l.D.y,rz=l.C.z-l.D.z;vc9.set(tx+l.C.x-l.D.x,ty+ry*cr-rz*sr,tz+ry*sr+rz*cr);vb9.copy(vc9).sub(va9);let D=vb9.length();const M=(l.l1+l.l2)*.997,m=abs(l.l1-l.l2)+.012;if(D>M){vb9.multiplyScalar(M/D);D=M}else if(D<m){vb9.multiplyScalar(m/D);D=m}
  vc9.copy(va9).add(vb9);vb9.divideScalar(D);vn9.set(l.f*(av?.22:.42),av?-.10:.15,av?1:-1);vn9.addScaledVector(vb9,-vn9.dot(vb9)).normalize();const ca=clamp((l.l1*l.l1+D*D-l.l2*l.l2)/(2*l.l1*D),-1,1),sa=sqrt(1-ca*ca);vd9.copy(vb9).multiplyScalar(ca*l.l1).addScaledVector(vn9,sa*l.l1);vu9.copy(va9).add(vd9);vc9.sub(vu9);vn9.crossVectors(vd9,vc9)
  qb9.copy(cadre9(vd9,vn9)).multiply(l.i1);b[l.noms[0]].quaternion.copy(qc9.copy(qa9).invert()).multiply(qb9);qa9.copy(cadre9(vc9,vn9)).multiply(l.i2);b[l.noms[1]].quaternion.copy(qb9.invert()).multiply(qa9);eul9.set(plie,0,0);qb9.setFromEuler(eul9);b[l.noms[2]].quaternion.copy(qa9.invert()).multiply(qb9)
 }
 poseOiseau(){
  const b=this.b,F=this.F,c=this.horloge,g=this.geste,k=this.gk,u=this.gu,v=this.vol,j=this.joie,rT=F.os[0].rest,gonfle=(g==='ebouriffe'?k:0),pi=v*(-.42-clamp(this.v*.09,-.25,.5))+.05*sin(c*1.3)*(1-v),bas=(1-v)*(.012*this.couche+.006*(1-this.souffle))
  b.tronc.position.set(0,rT.y-bas+v*.012*sin(this.ail),rT.z);b.tronc.rotation.set(pi,0,clamp(-this.tour*.10,-.35,.35)*v+gonfle*.10*sin(this.gt*30));b.tronc.scale.set(1+.10*gonfle+.02*j,1+.03*gonfle,1+.10*gonfle)
  this.tourne('tete',-pi*.96+this.tangage+(g==='hulule'?.16*k-.12*max(0,sin(u*PI*4)):0)-.10*this.dodo,this.lacet+j*.25*sin(c*6),this.roulis*1.5+gonfle*.12*sin(this.gt*30));this.tourne('machoire',-.7*this.gueule);this.oreille(j);if(b.medaille)b.medaille.rotation.set(clamp(this.balance*1.6,-.8,.8),0,.06*sin(c*2.1))
  this.tourne('queue1',-.18*sin(c*1.4)*.2+v*(.42+.12*sin(this.ail+1))-.25*(this.freine||0),clamp(this.queueX[0],-.5,.5),0);const at=1-lisse9(.05,.55,this.y-this.sol(this.x,this.z)),r=v*(1-at);for(const L of ['G','D']){b['cuisse'+L].position.y=this.base[F.id['cuisse'+L]].y+bas;this.tourne('cuisse'+L,1.05*r-pi*(1-r)-.45*v*at,0,0);this.tourne('pied'+L,.75*r+.45*v*at,0,0)}
 }
 poseAiles(){
  if(!this.vole)return;const b=this.b,p=this.F.pli,o=ease(clamp(this.plie)),A=this.ail,B=this.batt,oi=this.oiseau,monte=max(0,cos(A)),haut=(oi?.98:.92)*sin(A)*B+.16*(1-o)*(this.vol>.2?1:.8)+(oi?.10:.0)*(1-o)+(oi?.44:.16)*(1-o)*(1-min(1,this.vol*1.6)),avant=.22*cos(A)*B,f3=[[-1,'G'],[1,'D']]
  for(const [f,L] of f3){
   const pose=(n,k,rx,ry,rz)=>{const q=b[n+L];if(!q)return;q.quaternion.slerpQuaternions(id9,p[n+L],clamp(k));if(rx||ry||rz){eul9.set(rx,f*ry,f*rz);q.quaternion.premultiply(qa9.setFromEuler(eul9))}}
   const w=1-o;pose('aile',o,0,-avant*w,haut*w+(oi?.62:.10)*sin(PI*o)*(1-min(1,this.vol*1.4))+(o>.5?.03*this.souffle:0));pose('availe',o+w*.30*monte*B,0,0,.42*sin(A-.7)*B*w);if(oi){pose('tertiaire',o,0,0,.08*sin(A-.4)*B*w);pose('main',o+w*.34*monte*B,0,0,.36*sin(A-1.2)*B*w);pose('doigt1',o,0,0,.18*sin(A-1.7)*B*w);pose('doigt2',o,0,0,.10*sin(A-1.5)*B*w)}else for(let i=1;i<4;i++)pose('doigt'+i,o+w*.16*monte*B,0,0,(.34-.05*i)*sin(A-1.25-.15*i)*B*w)
  }
 }
}
const cone9=new T.Frustum(),voir9=new T.Matrix4(),rond9=new T.Sphere()
function visible9(o){for(let q=o;q;q=q.parent)if(!q.visible)return false;return true}
function animerBetes(){
 const u=airs.uTime.value;camera.updateMatrixWorld();cone9.setFromProjectionMatrix(voir9.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));menagerie9.images++
 for(const q of menagerie9.vives){
  const B=q.bete;if(!B)continue;const de=B.temps??t,d=min(.1,max(0,t-de));B.temps=t;if(!q.parent.parent){menagerie9.vives.delete(q);continue}
  if(!visible9(q.parent)){B.x=null;B.absente=99;continue}
  const e=q.parent.matrixWorld.elements,L=hypot(camera.position.x-e[12],camera.position.z-e[14]);rond9.center.set(e[12],e[13]+.4,e[14]);rond9.radius=1.1;B.enVue=L<menagerie9.loin&&cone9.intersectsSphere(rond9);if(!B.enVue){B.x=null;B.absente=(B.absente||0)+1;continue}if(B.absente>20)B.reprendre();B.absente=0
  if(L>7&&t>=de&&t-de+.003<(L<14?1/36:1/23)){B.temps=de;continue}
  if(!q.g)flaner9(q,B,d);B.vivre(d);B.pose()
 }
}
listeners.push(name=>{if(name==='draw')animerBetes()})
//@@ fourrure.js
'use strict'
const poil9={get actif(){return menagerie9.actif},seuils:[[1.7,13],[3,10],[5,7],[8,5],[12,3]],budget:9,part:1,somme:0,image:-1}
const genresPoil9={chat:0,chien:0,renard:0,hibou:1}
const poilGLSL=`
 uniform vec3 uTeinte[7],uIris[2],uDrape[2],uBords;uniform vec4 uOeil,uMot,uMot2;uniform vec2 uRegard;uniform float uGenre,uLustre,uTime,uAppoint,shine,uMotif,uMeche,uDense;uniform vec4 uPointe,uB1,uB2;
 varying vec3 vRest,vNu,vSens,vFil;varying vec4 vDye,vLock;varying float vPoil,vH;
 float hash3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
 vec3 hash33(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
 float noise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);}
 // La mèche la plus proche : le chemin jusqu'à son c\u0153ur, et un nombre qui n'est qu'à elle.
 vec4 meche(vec3 q,vec3 s,float al){vec3 i=floor(q-.5),best=vec3(0.);float d=9.,id=0.;for(int n=0;n<8;n++){vec3 c=i+vec3(float(n&1),float((n>>1)&1),float(n>>2)),k=hash33(c),r=c+.5+(k-.5)*.72-q;float l=dot(r,s),e=dot(r,r)-al*l*l;if(e<d){d=e;best=r;id=k.y;}}return vec4(best,id);}
 // La robe en un point : deux teintes de fond, un motif, trois taches dessinées à l'atelier.
 vec3 robe(vec3 P,vec3 N,float id){
  float haut=smoothstep(-.35,.75,N.y),A=(vDye.z-.5)*.06,B=(vDye.w-.5)*.06,C=(vLock.w-.5)*.06,j=(id-.5)*.0036,gr=noise3(P*17.),x=abs(P.x);vec3 c=mix(uTeinte[0],uTeinte[1],haut*.85*smoothstep(.18,.36,P.y+.05*gr));
  float tete=smoothstep(uMot2.x,uMot2.x+.04,P.y)*step(P.z,.04),queue=smoothstep(uMot2.y,uMot2.y+.05,P.z)*smoothstep(uMot2.z,uMot2.z+.05,P.y),jambe=smoothstep(uMot2.w,uMot2.w-.05,P.y)*(1.-queue);
  if(uMotif>.5&&uMotif<1.5){ // tigré : flammes sur le corps, bracelets aux pattes, anneaux à la queue, le M du front
   float n=noise3(P*vec3(9.,13.,9.))*2.6,s=P.z*uMot.x+x*13.-(P.y-.28)*17.+n,corps=sin(s),pat=sin(P.y*96.+n*.8),que=sin(P.y*66.+P.z*20.+n*.4),fr=atan(P.x,-(P.z+.04)),m=P.y>uMot2.x+.145?sin(abs(fr)*23.+4.3-(P.y-uMot2.x-.145)*9.+n*.25):sin(P.y*118.+x*26.+n*.5)*smoothstep(.070,.105,x)*smoothstep(-.29,-.24,P.z);
   float f=mix(mix(corps,pat,jambe),que,queue);f=mix(f,m,tete);float dos=smoothstep(.020,.0,x)*smoothstep(.33,.36,P.y)*(1.-tete)*(1.-queue);f=max(f,dos*2.-.6);float w=uMot.y,sous=smoothstep(.17,.24,P.y+jambe*.2);c=mix(c,uTeinte[3],smoothstep(w-.22,w+.22,f+(id-.5)*.5)*uMot.z*mix(1.,sous,1.-tete));}
  else if(uMotif>1.5&&uMotif<2.5){float n=noise3(P*vec3(uMot.x)+3.),n2=noise3(P*uMot.x*2.3+9.);n=n*.7+n2*.3+(id-.5)*uMot.w;c=mix(c,uTeinte[6],smoothstep(uMot.y-.03,uMot.y+.03,n));c=mix(c,uTeinte[3],smoothstep(uMot.z-.03,uMot.z+.03,1.-n));} // écaille : trois teintes brassées
  else if(uMotif>2.5&&uMotif<3.5){vec4 s=meche(P*uMot.x,vec3(0.),0.);float r=length(s.xyz-N*dot(s.xyz,N))/(.72+.62*fract(s.w*7.7));c=mix(c,uTeinte[3],smoothstep(uMot.y+.03,uMot.y-.03,r+(id-.5)*uMot.w)*step(uMot.z,s.w));} // mouchetures
  else if(uMotif>3.5&&uMotif<4.5){float n=noise3(P*vec3(26.,26.,26.)),s=sin(P.z*uMot.x+x*20.-P.y*24.+n*5.);c=mix(c,uTeinte[3],smoothstep(uMot.y,uMot.y+.3,s*n*1.6+(id-.5)*.6)*uMot.z);} // bringé
  else if(uMotif>4.5){float n=noise3(P*uMot.x)*.65+noise3(P*uMot.x*2.7)*.35;c=mix(c,uTeinte[3],smoothstep(uMot.y-.02,uMot.y+.02,n+(id-.5)*uMot.w)*uMot.z);} // merle
  c=mix(c,uTeinte[6],smoothstep(-uBords.z,uBords.z,C+j));c=mix(c,uTeinte[3],smoothstep(-uBords.y,uBords.y,B+j));c=mix(c,uTeinte[2],smoothstep(-uBords.x,uBords.x,A+j));return c*(.90+.20*id);}
 // Plumes qui se recouvrent, bout rond : x en travers, y de la racine au bout, z un nombre par plume, w l'ombre du rang du dessus.
 vec4 tuile(vec2 p){
  float r=floor(p.y),y=p.y-r,x=fract(p.x+.5*mod(r-1.,2.))-.5,b=.46*sqrt(max(0.,1.-4.*x*x));
  if(y<b){float c=floor(p.x+.5*mod(r-1.,2.));return vec4(x,(y+1.)/1.46,hash3(vec3(c,r-1.,3.)),0.);}
  float X=fract(p.x+.5*mod(r,2.))-.5,c=floor(p.x+.5*mod(r,2.));return vec4(X,y/1.46,hash3(vec3(c,r,3.)),smoothstep(.34,0.,y-b));}`
const poilVertex=`#include <common>
 attribute vec4 dye,lock;uniform float uSouffle,uGonfle,uGenre,uLong,uTime,uVent;varying vec3 vRest,vNu,vSens,vFil;varying vec4 vDye,vLock;varying float vPoil,vH;
 #ifdef COUCHES
 attribute float couche;uniform float uN;
 #endif
 vec3 octa9(vec2 e){vec3 v=vec3(e,1.-abs(e.x)-abs(e.y));if(v.z<0.)v.xy=(1.-abs(v.yx))*vec2(v.x>=0.?1.:-1.,v.y>=0.?1.:-1.);return normalize(v);}`
const poilBegin=`vec3 transformed=position;vRest=position;vNu=normal;vDye=vec4(floor(dye.x*255.+.5),dye.y*1.275,dye.zw);vLock=lock;vPoil=0.;vH=0.;vec3 sens9=vec3(0.,-.4,1.);
    if(vDye.x<.5){float z=uGenre>.5?1.:smoothstep(.24,.05,abs(position.z+.05));transformed+=normal*uSouffle*z*smoothstep(.09,.19,position.y)*smoothstep(.45,.33,position.y);sens9=octa9(lock.yz*2.-1.);vPoil=lock.x*.064*uLong;}
    vFil=sens9;
    #ifdef COUCHES
     float h9=(couche+1.)/uN;vH=h9;vec3 air9=vec3(sin(uTime*2.3+position.z*9.+position.y*5.),0.,cos(uTime*1.7+position.x*8.))*uVent;transformed+=normal*vPoil*h9*(1.-.34*h9)+(sens9*.92+air9)*vPoil*h9*h9;
    #endif
    #ifdef USE_SKINNING
     vSens=normalMatrix*(skinMatrix*vec4(sens9,0.)).xyz;
    #else
     vSens=normalMatrix*sens9;
    #endif`
const poilCouleur=`
    int role=int(vDye.x+.5);bool perdu=false;vec2 pente9=vec2(0.);vec3 dx9=dFdx(-vViewPosition),dy9=dFdy(-vViewPosition);float ombre=min(1.,vDye.y),satin=uLustre,power=20.,duvet=0.,verre=0.,cheveu=0.,relief=0.;vec3 tint=vec3(.5),clarte=vec3(0.),P=vRest,N0=normalize(vNu);float loin=clamp(1.5-length(fwidth(P))*230.,0.,1.),A=(vDye.z-.5)*.06,B=(vDye.w-.5)*.06;
    if(role==0){
     if(uGenre<.5){
      vec3 S0=vFil-N0*dot(vFil,N0);S0=normalize(S0+vec3(.0007,.0011,.0003)*step(dot(S0,S0),1e-5));vec4 m=meche(P*uMeche,S0,.76);vec3 r9=m.xyz-N0*dot(m.xyz,N0);float le=dot(r9,S0),d=sqrt(max(0.,dot(r9,r9)-.84*le*le)),ras=smoothstep(.0015,.0085,vPoil),pres=clamp(1.75-length(fwidth(P))*620.,0.,1.),tr=dot(r9,cross(N0,S0)),fin=mix(.5,noise3(vec3(tr*(7.+4.*fract(m.w*5.1))+m.w*37.,le*1.5+m.w*9.,m.w*71.)),pres)+.20*sin(tr*54.+m.w*90.+2.6*le)*clamp(1.8-length(fwidth(P))*1500.,0.,1.);tint=robe(P+S0*(le+1.5*(fin-.5)*ras)/uMeche*loin,N0,mix(.5,m.w,loin*mix(.25,.72,ras)));
      #ifdef COUCHES
       float reste=(.74+.26*fract(m.w*7.3))*(1.-pow(min(d/.62,1.),1.7))+.10*le+mix(.34,.80,smoothstep(.004,.016,vPoil))*(fin-.5)-vH*.94,w=max(fwidth(reste),.015);alpha9=clamp(reste/w+.5,0.,1.);perdu=alpha9<.06||vPoil<.0010;
       tint*=mix(1.,mix(.60,1.12,vH)*(.78+.44*fin),mix(.30,1.,ras));tint=mix(tint,uPointe.rgb,uPointe.a*smoothstep(.45,.95,vH));ombre=mix(ombre,1.,.35*vH);
      #else
       float long9=smoothstep(.001,.012,vPoil)*uDense;tint*=mix(1.,.66,long9*ras);if(uPointe.a>0.)tint=mix(tint,uPointe.rgb,uPointe.a*(1.-uDense)*.55*smoothstep(.45,.2,d));
       tint*=mix(1.,(1.10-.30*d)*(.86+.28*fin),(1.-uDense)*loin);
      #endif
      relief=(d*.40+.60*(1.-fin)*pres)*ras;duvet=1.;power=13.;cheveu=.55+.9*m.w;}
     else{ // plumage : gouttes sur le ventre clair, barres sur le dos, disque du visage rayonné
      float tete=step(.415,P.y),a=atan(P.x,-P.z);vec4 q=tuile(vec2(a*mix(3.18310,4.45634,step(.5,tete)),(.66-P.y)*mix(21.,33.,tete)+.35*sin(a*5.)*(1.-tete)));float e=.0016,clair=smoothstep(-e,e,A+(q.z-.5)*.012*(1.-tete)+(noise3(P*vec3(90.,60.,90.))-.5)*.005),face=clair*tete,tige=smoothstep(.05,.0,abs(q.x))*smoothstep(.15,.5,q.y);
      float haut=smoothstep(-.35,.75,N0.y),frange=smoothstep(.62,1.,q.y+.9*q.x*q.x*2.);
      #ifdef COUCHES
       float brins=noise3(vec3(P.x*260.,P.y*60.,P.z*260.)),reste=(face>.5?.25+.6*noise3(P*vec3(210.,210.,210.)):mix(.10,1.,smoothstep(.15,.95,q.y))*(1.-pow(abs(q.x)*2.,3.5)*.55)+.22*(brins-.5))-vH*.96,w=max(fwidth(reste),.02);alpha9=clamp(reste/w+.5,0.,1.);perdu=alpha9<.06||vPoil<.0008;
      #endif
      vec3 brun=mix(uTeinte[0],uTeinte[1],.25+.55*q.z*haut+.2*q.z);
      if(uMotif<.5){brun=mix(brun,uTeinte[3],.62*smoothstep(.22,.05,abs(q.y-.58))*smoothstep(.46,.2,abs(q.x)));brun=mix(brun,uTeinte[2],.40*frange*(1.-.5*tete));}
      else if(uMotif<1.5){float g=step(.45,q.z);brun=mix(brun,uTeinte[3],.75*g*smoothstep(.16,.06,length(vec2(q.x*1.2,(q.y-.74)*.7))));brun=mix(brun,uTeinte[2],g*smoothstep(.09,.03,length(vec2(q.x*1.2,(q.y-.80)*.7))));} // effraie : perles
      else{float ba=smoothstep(.10,.05,abs(q.y-.80))*smoothstep(.40,.30,abs(q.x))*step(uMot.y,q.z);brun=mix(brun,uTeinte[3],ba*uMot.z);} // harfang : barres rares
      brun=mix(brun,uTeinte[3],tige*.25);
      vec3 creme=mix(uTeinte[2],uTeinte[6],.22*q.z+.12*frange);creme=mix(creme,mix(uTeinte[0],uTeinte[3],.45),smoothstep(.17,.09,length(vec2(q.x*1.35,(q.y-.66)*.62)))*(1.-face)*step(.12,P.y)*uMot.x*step(.25,q.z));
      if(face>.5){vec2 w2=vec2(abs(P.x)-.064,P.y-.512);float ray=noise3(vec3(atan(w2.y,w2.x)*11.,length(w2)*16.,2.));creme=mix(uTeinte[2],uTeinte[6],.55*ray*smoothstep(.040,.105,length(w2)));creme=mix(creme,uTeinte[3],.38*smoothstep(.066,.050,length(w2*vec2(1.,.92)))*uMot2.x);}
      tint=mix(brun,creme,clair);tint=mix(tint,uTeinte[5],smoothstep(-e,e,B+(noise3(P*vec3(110.,80.,110.))-.5)*.006)*uMot2.y);tint*=(1.-.42*q.w*loin*(1.-face))*(.88+.22*noise3(P*vec3(170.,60.,170.)));
      #ifdef COUCHES
       tint*=mix(.66,1.10,vH);
      #else
       tint*=mix(1.,.80,uDense*smoothstep(.001,.008,vPoil));
      #endif
      relief=-q.y*(1.-face)*.9;duvet=.8;power=12.;cheveu=.5;}
     // Les pentes se mesurent avant de jeter un point : après, ses voisins ne savent plus rien de lui et l'image se pique de blanc.
     pente9=vec2(dFdx(relief),dFdy(relief));if(perdu)discard;
    }`
const poilBouche=`
    if(uB2.y>0.&&P.z<uB1.y+.05&&abs(P.y-uB1.x)<.06){float X9=abs(P.x)-uB2.x,ly=uB1.x+uB1.z*(X9*X9-uB2.x*uB2.x)+uB1.w*(P.z-uB1.y),bo=length(vec2(P.x/uB2.y,(P.z-uB1.y)/uB2.z)),li=smoothstep(.0034,.0014,abs(P.y-ly))*smoothstep(1.75,1.35,bo)*smoothstep(1.12,.92,abs(P.x)/uB2.y),fi=smoothstep(.0020,.0007,abs(P.x))*step(ly,P.y)*step(P.y,uB2.w)*smoothstep(.2,.5,-N0.z);li=P.z<uB1.y?li:0.;fi=P.z<uB1.y?fi:0.;float fond9=smoothstep(.20,.55,N0.y)*smoothstep(.0014,.0006,vPoil)*smoothstep(.40,.60,abs(P.x)/uB2.y)*smoothstep(1.6,1.4,bo);if(role==0)tint*=1.-.30*smoothstep(.0115,.0035,abs(P.y-ly))*smoothstep(1.7,1.25,bo);tint=mix(tint,vec3(.045,.018,.022),max(max(li,fi*.85),fond9*.8)*(role==0?1.:0.));}`
const poilRoles=`
    else if(role==1){float x=vLock.z/clamp(vDye.x,.5,1.);tint=x<.3?uTeinte[4]:x<.5?uTeinte[5]:x<.7?mix(uTeinte[5]*.3,vec3(.010,.007,.009),.80):x<.9?vec3(.80,.24,.28):vec3(.17,.020,.030);if(x>.3&&x<.5){tint*=.86+.28*noise3(P*620.);satin=1.;power=62.;}else{satin=x>.7?.7:.16;power=26.;}if(x<.3){tint=mix(tint*.72,tint,ombre);}}
    else if(role==2){float v=vLock.y,r=noise3(vec3(P.x*60.,P.y*150.,P.z*60.));tint=vLock.z>.8?vec3(.055,.045,.05):vLock.z>.3?mix(uMot2.z>.5?vec3(.86,.72,.58):vec3(.94,.60,.14),vec3(.42,.22,.08),smoothstep(.45,1.,v)):mix(vec3(.80,.66,.42),vec3(.98,.95,.86),smoothstep(.0,.7,v))*(.88+.16*r);satin=.6;power=44.;}
    else if(role==3){ // \u0153il : cornée humide, iris en creux strié de fils, anneau sombre, pupille ronde ou fendue, deux éclats
     vec3 vue9=normalize(vViewPosition),n9=normalize(vNormal);vec2 e=(vLock.xy-.5)*2.;vec2 fuite=(n9.xy-vue9.xy)*.10;vec2 q=(e-uRegard-fuite)/.86;float r=length(q),an=atan(q.y,q.x),fil=noise3(vec3(an*9.,r*2.4,1.)),fil2=noise3(vec3(an*21.,r*5.,4.)),bas=smoothstep(.55,-.75,q.y);
     vec3 iris=mix(uIris[0],uIris[1],clamp(bas*.80+.30*fil*r+.22*fil2*r,0.,1.))*(.50+.62*smoothstep(1.,.40,r)+.45*bas*smoothstep(.98,.55,r));iris*=1.-.55*smoothstep(.72,.98,r);
     float pu=length(q*vec2(1.+uOeil.x*2.1,1.-uOeil.x*.32))/uOeil.y;iris=mix(iris,uIris[1]*1.1,.35*smoothstep(1.35,1.05,pu)*smoothstep(1.,1.08,pu));tint=mix(iris,vec3(.008,.006,.010),smoothstep(1.05,.95,pu));tint=mix(tint,vec3(.018,.011,.012),smoothstep(.90,1.0,r));tint*=1.-.62*smoothstep(.10,.95,e.y+.12*abs(e.x));
     satin=1.;power=120.;verre=1.;ombre=1.;clarte=iris*smoothstep(.96,1.08,pu)*smoothstep(.95,.74,r)*(1.-.60*smoothstep(.0,.85,e.y));}
    else if(role==4){tint=uMot2.w>90.?vec3(.86,.89,.95):vec3(1.,.66,.20);satin=1.;power=60.;verre=.6;}
    else if(role==5){vec2 q=vLock.xy;tint=mix(uDrape[0],uDrape[1],smoothstep(.02,.0,abs(q.y-.80)-.045));tint*=.90+.14*sin(P.x*900.)*sin(P.y*900.)*loin;satin=.10;power=9.;duvet=.30;}
    else if(role==8){ // rémiges et couvertures : tuyau clair, barbes, barres sombres
     float u=abs(vLock.x-.5)*2.,v=vLock.y,x=vLock.z;if(x>.95){tint=vec3(.90,.80,.60)*(.86+.2*noise3(P*34.));satin=.05;}
     else{float barbe=.5+.5*sin((v*46.+u*15.)*1.6),bar=smoothstep(.35,.75,sin(v*21.+x*6.)),g=noise3(P*34.);tint=mix(uTeinte[0],uTeinte[1],x<.4?.75:.30+.5*g);
      if(uMotif<1.5){tint=mix(tint,uTeinte[3],(x<.4?.62*bar*smoothstep(.02,.25,v):.35*smoothstep(.45,.75,v)*smoothstep(.95,.75,v))*(uMotif>.5?.45:1.));}else tint=mix(tint,uTeinte[3],uMot.z*(x<.4?.8*bar*smoothstep(.10,.3,v)*smoothstep(.95,.6,u):.6*smoothstep(.10,.05,abs(v-.78))*step(uMot.y,g)));
      tint=mix(tint,uTeinte[2],x<.4?.30*smoothstep(.86,1.,v):.70*smoothstep(.80,.97,v+.10*u));tint*=mix(1.,.88+.20*barbe,loin);tint=mix(tint,uTeinte[2]*.8,smoothstep(.12,.0,u)*.5*step(x,.55));tint*=1.-.32*smoothstep(.72,1.,u);
      if(abs(x-.62)<.006){vec4 q=tuile(vec2(atan(N0.z,N0.y)*2.3,abs(P.x)*41.));tint=mix(uTeinte[0],uTeinte[1],.25+.5*q.z);tint=mix(tint,uTeinte[3],(uMotif<.5?.16:.06)*smoothstep(.30,.06,abs(q.y-.56)));tint=mix(tint,uTeinte[2],.24*smoothstep(.70,1.05,q.y+1.2*q.x*q.x));tint*=1.-.26*q.w*loin;}} // le bras : de petites plumes en rangs, jamais un bâton nu
     duvet=.5;power=16.;}
    else{float x=vLock.z,y=vLock.y,c=fract(vLock.x*30.);tint=x>.8?vec3(.42,.03,.03):mix(vec3(.20,.075,.030),vec3(.34,.13,.05),noise3(P*34.));if(x<.8)tint=mix(tint,vec3(.86,.70,.42),step(abs(abs(y-.5)-.21),.045)*step(.25,c)*step(c,.75)*loin);satin=x>.8?.7:.35;power=26.;}`
function poilMaterial(kind,base){
 const p=pelages[kind],couches=!!base,m=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:30,side:couches?T.FrontSide:T.DoubleSide}),lin=h=>{const c=new T.Color(h);return new T.Vector3(c.r,c.g,c.b)}
 const u=m.userData.u=base||{uTeinte:{value:[...p.c,p.c[0]].slice(0,7).map(lin)},uIris:{value:p.iris.map(lin)},uDrape:{value:[lin(0x1742bc),lin(0xffc83c)]},uOeil:{value:new T.Vector4(p.fente,p.pupille,0,0)},uRegard:{value:new T.Vector2()},uGenre:{value:genresPoil9[kind]||0},uChaleur:{value:0},uLustre:{value:p.lustre},uTime:airs.uTime,uSouffle:{value:0},uGonfle:{value:0},uAppoint:{value:0},shine,
  uBords:{value:V(.0016,.0016,.0016)},uMotif:{value:0},uMot:{value:new T.Vector4(1,0,0,0)},uMot2:{value:new T.Vector4(.41,.20,.28,.20)},uMeche:{value:84},uDense:{value:0},uPointe:{value:new T.Vector4(1,1,1,0)},uB1:{value:new T.Vector4()},uB2:{value:new T.Vector4()},uLong:{value:1},uVent:{value:.05},uN:{value:10}}
 if(couches){m.defines={COUCHES:1};m.alphaToCoverage=true}
 if(mirrorSky)m.envMap=mirrorSky;m.customProgramCacheKey=()=>couches?'poil-couches':'poil'
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u)
  s.vertexShader=s.vertexShader.replace('#include <common>',poilVertex).replace('#include <begin_vertex>',poilBegin)
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+poilGLSL)
   .replace('#include <color_fragment>','float alpha9=1.;'+poilCouleur+(couches?'else discard;':poilRoles)+poilBouche+'\n diffuseColor.rgb=tint*mix(.30,1.,ombre);')
   .replace('#include <specularmap_fragment>','float specularStrength=satin*mix(.3,1.,ombre);')
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    if(role==0&&loin>.05){vec3 R1=cross(dy9,normal),R2=cross(normal,dx9);float det=dot(dx9,R1);vec3 g9=sign(det)*(pente9.x*R1+pente9.y*R2);float k9=uGenre<.5?-.50/uMeche:-.022;vec3 n8=normalize(abs(det)*normal+k9*g9*min(1.,length(vec3(1.)))*-1.);normal=normalize(mix(normal,n8,loin*(uGenre<.5?.42:.75)));}`)
   .replace('#include <lights_phong_fragment>','BlinnPhongMaterial material;material.diffuseColor=diffuseColor.rgb;material.specularColor=mix(vec3(1.,.96,.90),tint,.35)*.34;material.specularShininess=power;material.specularStrength=specularStrength*(role==0?.45:1.);')
   .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    if(duvet>0.){float l=dot(normal,directionalLights[0].direction);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*.13*duvet*smoothstep(-.5,.15,l)*smoothstep(.55,.0,l);}
    if(cheveu>0.){vec3 S9=normalize(vSens),H9=normalize(directionalLights[0].direction+normalize(vViewPosition));float th=dot(S9,H9),l=max(0.,dot(normal,directionalLights[0].direction)+.25);reflectedLight.directSpecular+=directionalLights[0].color*mix(vec3(.90,.95,1.),tint*1.8,.45)*pow(max(0.,1.-th*th),46.)*l*l*cheveu*uLustre*.24*mix(.3,1.,ombre);}
    #endif`)
   .replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n totalEmissiveRadiance+=clarte*.46*(.35+.65*shine);')
   .replace('#include <envmap_fragment>',`
    float rim=pow(1.-clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.),2.4);
    #ifdef USE_ENVMAP
     vec3 oeil=normalize(vWorldPosition-cameraPosition),wn=inverseTransformDirection(normal,viewMatrix),bond=reflect(oeil,wn),mir=textureCube(envMap,vec3(flipEnvMap*bond.x,bond.yz),role==3?.6:3.4).rgb;
     if(role==4)outgoingLight=outgoingLight*.55+mir*mix(tint*1.3,vec3(1.),rim)*(.45+.5*rim)*shine;
     else outgoingLight+=mir*(satin*(role==3?.05+.20*rim:.22*rim)+duvet*.08*rim)*shine*ombre;
    #endif
    outgoingLight+=tint*duvet*rim*.38*ombre*(.35+.65*shine);
    if(uAppoint>0.){float face=clamp(dot(normal,normalize(vViewPosition)),0.,1.);outgoingLight+=diffuseColor.rgb*vec3(1.,.95,.87)*uAppoint*(.25+.75*face)*(role==3?.5:1.);} // lumière d'appoint, venue de l'\u0153il : la bête que l'on choisit se voit le soir aussi
    if(role==3){vec3 n=normalize(vNormal);float a=dot(n,normalize(vec3(-.30,.44,.84))),b=dot(n,normalize(vec3(.32,-.30,.90)));outgoingLight+=vec3(1.)*(smoothstep(.955,.968,a)+.40*smoothstep(.984,.992,b))*(.50+.50*shine);}`)
   .replace('#include <dithering_fragment>','#include <dithering_fragment>'+(couches?'\n gl_FragColor.a=alpha9;':''))
 }
 return m
}
{
 const lire=lireBete,matiere=beteMaterial;beteMaterial=k=>poil9.actif&&k in genresPoil9?poilMaterial(k):matiere(k)
 lireBete=buf=>{const F=lire(buf),h=F.h;F.cle=h.nom;if(h.robes){const at=4+new DataView(buf).getUint32(0,true);F.masques=Object.fromEntries(h.robes.map(([k,o])=>[k,new Uint8Array(buf,at+o,h.n*3)]))}if(h.yeux?.roulis)F.axe=[-1,1].map((f,i)=>{const q=h.yeux.roulis*f,x=V(1,0,0).applyAxisAngle(V(0,0,1),q);return x.applyAxisAngle(V(0,1,0),-h.yeux.yaw*f)});F.habits=new Map();F.gros9=F.os.filter(o=>o.nom.startsWith('queue')).map((o,i,L)=>{const a=F.id[o.nom],P=F.g.attributes.position.array,S=F.g.attributes.skinIndex.array,W=F.g.attributes.skinWeight.array,q=(L[i+1]||L[i]).rest;let r=.012;const u=q.clone().sub(o.rest),l=u.lengthSq()||1,v=V();for(let j=0;j<h.n;j+=2)if(S[j*4]===a&&W[j*4]>140){v.set(P[j*3],P[j*3+1],P[j*3+2]).sub(o.rest);const k=clamp(v.dot(u)/l);r=max(r,v.addScaledVector(u,-k).length())}return min(r,.10)*1.15});return F}
 function habit(F,masque,acc){
  const k=masque+'|'+acc,fait=F.habits.get(k);if(fait)return fait
  const h=F.h,g0=F.g,N=h.n,I=g0.index.array,debut=min(h.f,...Object.values(h.acc||{}).map(v=>v[0])),plus=h.acc?.[acc],J=plus?new Uint16Array((debut+plus[1])*3):I.slice(0,debut*3);if(plus){J.set(I.subarray(0,debut*3));J.set(I.subarray(plus[0]*3,(plus[0]+plus[1])*3),debut*3)}
  const M=F.masques?.[masque]||(F.masques&&Object.values(F.masques)[0]);let dye=g0.attributes.dye,lock=g0.attributes.lock
  if(M){let q=F.teints?.get(masque);if(!q){const D=new Uint8Array(dye.array),L=new Uint8Array(lock.array);for(let i=0;i<N;i++)if(D[i*4]===0){D[i*4+2]=M[i*3];D[i*4+3]=M[i*3+1];L[i*4+3]=M[i*3+2]}q=[new T.BufferAttribute(D,4,true),new T.BufferAttribute(L,4,true)];(F.teints??=new Map()).set(masque,q)}[dye,lock]=q}
  const pose=g=>{for(const n in g0.attributes)g.setAttribute(n,n==='dye'?dye:n==='lock'?lock:g0.attributes[n]);g.boundingSphere=g0.boundingSphere;return g},g=pose(new T.BufferGeometry());g.setIndex(new T.BufferAttribute(J,1))
  const S=[],D=dye.array,L=lock.array;for(let i=0;i<J.length;i+=3){const [a,b,c]=[J[i],J[i+1],J[i+2]];if(D[a*4]===0&&D[b*4]===0&&D[c*4]===0&&L[a*4]+L[b*4]+L[c*4]>12)S.push(a,b,c)}
  const o={g,S:new T.BufferAttribute(new Uint16Array(S),1),pose,facettes:J.length/3};F.habits.set(k,o);return o
 }
 const rang=new T.InstancedBufferAttribute(Float32Array.from({length:16},(_,i)=>i),1)
 const Avant=Bete
 Bete=class extends Avant{
  constructor(F,parent,look,robe,acc){super(F,parent,look);if(this.kind in genresPoil9&&poil9.actif&&F.habits)this.robe(robe,acc)}
  robe(id,acc){
   const F=this.F,L=typeof robes9==='object'?robes9[this.kind]:null,o=L?.find(o=>o.id===id)||L?.find(o=>(o.forme||'')===(F.h.forme||''))||L?.[0]||{},u=this.u,p=pelages[this.kind],noms=Object.keys(F.h.acc||{}),a=acc==='aucun'?'':noms.includes(acc)?acc:noms[0]||'',H=habit(F,o.masque||o.id||'',a);this.robe9=o.id;this.parure9=a
   this.m.geometry=H.g;const lin=(v,h)=>{const c=new T.Color(h);v.set(c.r,c.g,c.b)},C=o.c||p.c;for(let i=0;i<7;i++)lin(u.uTeinte.value[i],C[i]??C[0]);(o.iris||p.iris).forEach((h,i)=>lin(u.uIris.value[i],h));u.uOeil.value.set(o.fente??p.fente,o.pupille??p.pupille,0,0);this.pupille9=o.pupille??p.pupille
   u.uLustre.value=o.lustre??p.lustre;u.uBords.value.set(...(o.bords||[.0016,.0016,.0016]));u.uMotif.value=o.motif||0;u.uMot.value.set(...(o.mot||[1,0,0,0]));u.uMot2.value.set(...(o.mot2||p.mot2||[.41,.20,.28,.20]));u.uMeche.value=o.meche||p.meche||84;u.uLong.value=o.long||1;{const c=new T.Color(o.pointe?.[0]??0xffffff);u.uPointe.value.set(c.r,c.g,c.b,o.pointe?.[1]||0)}
   {const q=F.h.bouche;if(q){u.uB1.value.set(q[0],q[1],q[4],q[5]);u.uB2.value.set(q[6],q[2],q[3],q[7])}}
   if(this.couches){this.couches.removeFromParent();this.couches.geometry.dispose();this.couches=null}
   if(H.S.count){const g=H.pose(new T.InstancedBufferGeometry());g.setIndex(H.S);g.setAttribute('couche',rang);g.instanceCount=0;const c=this.couches=new T.SkinnedMesh(g,this.mat9??=poilMaterial(this.kind,u));c.bind(this.m.skeleton,this.m.bindMatrix);c.boundingSphere=this.m.boundingSphere;c.castShadow=c.receiveShadow=false;c.renderOrder=1;this.m.add(c);c.visible=false}
  }
  coucher(D){
   const c=this.couches;if(!c)return;let n=0;if(this.finesse9!==undefined)n=this.finesse9;else{for(const [d,k] of poil9.seuils)if(D<d){n=k;break}
    if(poil9.image!==menagerie9.images){poil9.image=menagerie9.images;poil9.part=min(1,poil9.budget/max(.01,poil9.somme))*(typeof pace==='object'&&pace.level>0?pace.level>1?.5:.7:1);poil9.somme=0}poil9.somme+=n/max(1,D*D);if(n>3)n=max(3,Math.round(n*poil9.part))}
   if(n!==this.nc9){this.nc9=n;c.visible=n>0;c.geometry.instanceCount=n;this.u.uN.value=max(1,n);this.u.uDense.value=min(1,n/6)}
  }
  pose(){super.pose();if(this.couches){const e=this.m.matrixWorld.elements;this.coucher(hypot(camera.position.x-e[12],camera.position.y-e[13]-.4,camera.position.z-e[14])/max(.2,this.s||1));this.u.uVent.value=.04+.10*min(1,abs(this.v||0)/4)}}
  quitter(){this.couches?.geometry.dispose();this.mat9?.dispose()}
 }
 const partir=quitterBete;quitterBete=q=>{q.bete?.quitter?.();partir(q)}
}
//@@ mimiques.js
'use strict'
const canaux9=['tx','ty','tz','tp','tl','tr','bp','bl','br','cp','cl','cr','hp','hl','hr','hx','hy','m','lg','lp','oG','oD','yG','yD','s','qp','ql','qo','qe','h','e','aG','aD','libre'],neutre9=()=>Object.fromEntries(canaux9.map(k=>[k,0]))
const pic9=(u,a,b,c,d)=>lisse9(a,b,u)*(1-lisse9(c,d,u)),bosse9=(u,a,b)=>u>a&&u<b?sin(PI*(u-a)/(b-a)):0
const avant9=s=>s<0?0:1,arriere9=s=>s<0?2:3
const mimes9={
 baille:{d:2.1,f(G,P,u){const o=pic9(u,.12,.42,.64,.9);G.m=o;G.lg=.55*o;G.cp=.20*o;G.hp=.32*o;G.yG=G.yD=.95*o;G.oG=G.oD=-.8*o;G.tp=.05*o;G.qo=.1*o}},
 penche:{d:2.2,f(G,P,u,s){const o=pic9(u,.04,.16,.42,.50),q=pic9(u,.50,.60,.86,.97);G.hr=s*.42*(o-q);G.cr=s*.16*(o-q);G.oG=.5*o-.1*q;G.oD=.5*q-.1*o;G.hp=.06*(o+q);G.cl=s*.10*(o-q)}},
 regard:{d:2.6,f(G,P,u,s){const o=pic9(u,.05,.2,.80,.96);G.cl=s*.42*o;G.hl=s*.50*o;G.cp=.14*o;G.hp=.08*o;G.oG=G.oD=.6*o;G.qo=.05*o}},
 oreilles:{d:2.4,sage:1,f(G,P,u,s,B,x){const o=pic9(u,.04,.12,.9,.98);G.oG=o*(sin(x*5.1)>.1?.9:-.6);G.oD=o*(sin(x*4.1+2.)>-.2?-.7:.9);G.hl=.10*sin(x*2.2)*o;G.hp=.05*o}},
 cligne:{d:2.6,sage:1,f(G,P,u,s){const o=pic9(u,.08,.28,.40,.56)+pic9(u,.58,.74,.82,.96);G.yG=G.yD=o;G.s=.6*pic9(u,.05,.2,.85,.98);G.hp=-.05*o;G.hr=s*.10*pic9(u,.05,.3,.8,.97)}},
 gratte:{d:2.0,base:'assis',f(G,P,u,s,B,x){const o=pic9(u,.08,.22,.84,.98),v=sin(x*36);G.tr=s*.16*o;G.tl=-s*.10*o;G.cr=s*.40*o;G.hr=s*.42*o+.05*v*o;G.cl=s*.16*o;G.hp=-.10*o;G.yG=G.yD=.75*o;G.oG=G.oD=-.4*o;G.s=.5*o;P[arriere9(s)]={w:o,x:s*.215,y:.40+.022*v,z:-.075+.022*v,p:-.55}}},
 toilette:{d:4.2,base:'assis',f(G,P,u,s,B,x){const a=pic9(u,.05,.15,.44,.52),b=pic9(u,.46,.55,.90,.98),l=.5+.5*sin(x*11),q=fract9(x*1.05),r=q<.62?q/.62:1-(q-.62)/.38;G.cp=-.34*a-.26*b;G.hp=-.20*a-.20*b+.07*l*a;G.hl=s*(.10*a-.26*b);G.hr=-s*(.10*a+.34*b*(1-r*.5));G.yG=G.yD=.55*a+.85*b;G.m=.24*a;G.lg=a*(.55+.45*l);G.lp=.4*a*l;P[avant9(s)]=a>b?{w:max(a,b),os:'machoire',x:s*.012,y:-.020+.016*l,z:-.088,p:-1.35}:{w:b,os:'tete',x:s*mix(.100,.052,r),y:mix(.165,.030,r),z:mix(-.055,-.135,r),p:-1.5};G.oG=s<0?-.7*b:0;G.oD=s>0?-.7*b:0}},
 flanc:{d:3.0,base:'assis',f(G,P,u,s,B,x){const o=pic9(u,.10,.26,.84,.98),l=.5+.5*sin(x*10);G.cl=s*1.05*o;G.hl=s*.85*o;G.cp=-.42*o+.05*l*o;G.hp=-.22*o+.16*l*o;G.tl=s*.16*o;G.tr=-s*.08*o;G.yG=G.yD=.55*o;G.m=.22*o;G.lg=o*(.5+.5*l);G.lp=.5*l*o}},
 etire:{d:2.7,base:'debout',f(G,P,u,s,B){const a=pic9(u,.06,.28,.46,.62),b=pic9(u,.56,.72,.82,.96),z=B.F.pattes[0].D.z,y=B.F.pattes[0].D.y;G.tp=-.44*a+.10*b;G.ty=-.128*a+.012*b;G.tz=.085*a-.050*b;G.bp=.10*a-.16*b;G.cp=.42*a+.10*b;G.hp=.24*a+.16*b;G.m=.55*pic9(u,.20,.32,.42,.54);G.yG=G.yD=.8*a;G.qp=-.45*a-.25*b;G.oG=G.oD=-.5*a;for(const i of [0,1])P[i]={w:a,x:B.F.pattes[i].D.x*.95,y,z:z-.060,p:.10};P[arriere9(s)]={w:b,x:s*.076,y:.030,z:B.F.pattes[2].D.z+.105,p:-.75}}},
 grosdos:{d:2.3,base:'debout',f(G,P,u,s,B){const o=pic9(u,.10,.30,.72,.95),z0=B.F.pattes[0].D.z,z1=B.F.pattes[2].D.z;G.tp=-.46*o;G.ty=.050*o;G.bp=1.02*o;G.cp=-.12*o;G.hp=.30*o;G.qp=-.95*o;G.e=1.1*o;G.oG=G.oD=-.9*o;for(let i=0;i<4;i++)P[i]={w:o,x:B.F.pattes[i].D.x*.85,y:B.F.pattes[i].D.y,z:i<2?z0+.030:z1-.045,p:0};G.yG=G.yD=.25*o}},
 petrit:{d:4.0,base:'couche',f(G,P,u,s,B,x){const o=pic9(u,.06,.16,.90,.98);G.yG=G.yD=.72*o;G.s=.9*o;G.hp=.10*o+.03*sin(x*5)*o;G.oG=G.oD=.1*o;G.qo=.12*o;for(const i of [0,1]){const v=max(0,sin(x*5+i*PI));P[i]={w:o,x:B.F.pattes[i].D.x*.8,y:.016+.052*v,z:B.F.pattes[i].D.z-.085-.012*v,p:-.5*v}}G.tr=.03*sin(x*5)*o}},
 guette:{d:2.9,base:'debout',f(G,P,u,s,B,x){const a=pic9(u,.04,.18,.66,.72),f=bosse9(u,.70,.88),l=pic9(u,.88,.91,.93,1.);G.ty=-.128*a-.03*l;G.tp=-.05*a+.34*bosse9(u,.70,.80)-.42*bosse9(u,.79,.90);G.bl=.17*sin(x*17)*a*step9(.34,u);G.br=.09*sin(x*17+.6)*a*step9(.34,u);G.cp=-.40*a;G.hp=.34*a+.15*l;G.oG=G.oD=.95*a;G.qp=.25*a;G.qo=.35*a;G.h=.20*f;G.tz=-.07*pic9(u,.72,.82,.90,1.);for(const i of [0,1])if(f>0)P[i]={w:min(1,f*1.6),x:B.F.pattes[i].D.x*.8,y:.10*f+.02,z:B.F.pattes[i].D.z-.11*f,p:-.4,h:1};G.yG=G.yD=-.3*a}},
 griffe:{d:2.6,base:'assis',f(G,P,u,s,B,x){const o=pic9(u,.05,.12,.90,.98),q=fract9(u*3.6),v=q<.45?ease(q/.45):1-ease((q-.45)/.55),i=floor(u*3.6)%2?-s:s;G.cl=i*.12*o;G.hl=i*.10*o;G.hp=(.16+.10*sin(x*6))*o;G.oG=G.oD=.8*o;G.tp=.08*o;G.tr=-i*.06*v*o;G.qo=.3*o;P[avant9(i)]={w:o*v,x:i*mix(.10,-.01,v),y:mix(.16,.38,v),z:mix(-.18,-.31,v),p:-.6};G.yG=G.yD=-.4*o}},
 ronronne:{d:3.6,sage:1,f(G,P,u,s,B,x){const o=pic9(u,.08,.26,.80,.97);G.yG=G.yD=.86*o;G.s=o;G.hp=.18*o;G.cp=.10*o;G.hr=s*.14*sin(x*1.9)*o;G.ty=.003*sin(x*60)*o;G.oG=G.oD=-.15*o;G.qo=.08*o}},
 roule:{d:3.9,base:'couche',f(G,P,u,s,B,x){const o=pic9(u,.10,.28,.76,.96),v=sin(x*6.5)*o;G.libre=o;G.tr=-s*2.45*o+.16*v;G.ty=.088*o;G.bl=.16*v;G.br=-s*.10*o;G.cl=.18*v;G.cp=-1.50*o;G.hr=s*.35*o;G.hp=.50*o;G.yG=G.yD=.35*o;G.s=.9*o;G.qo=.35*o;G.oG=G.oD=-.2*o;for(let i=0;i<4;i++){const l=B.F.pattes[i],k=sin(x*6.5+i*1.7);P[i]={w:o,c:1,x:l.D.x*1.05,y:l.D.y+(i<2?.125:.110)+.018*k,z:l.D.z+(i<2?.030:-.010)+.030*k,p:i<2?-1.25:-.7}}}},
 reclame:{d:3.4,base:'assis',f(G,P,u,s,B,x){const o=pic9(u,.06,.20,.84,.98),v=max(bosse9(u,.26,.47),bosse9(u,.52,.73)),k=B.kind;G.cp=.16*o;G.hp=(.20+.05*sin(x*2.2))*o;G.hr=s*.24*sin(x*2.4+.6)*o;G.cr=s*.10*sin(x*2.4+.6)*o;G.oG=G.oD=(k==='chien'?-.25:-.12)*o+.35*v;G.s=.95*o;G.yG=G.yD=(k==='chat'?.42:.12)*o;G.tp=.06*v;G.tr=-s*.05*v;G.bl=k==='chien'?.10*sin(x*14)*o:0;G.qo=(k==='chien'?1.1:.5)*o;G.m=.26*v+.10*o*(k==='chien'?1:0);G.lg=k==='chien'?.6*o:0;P[avant9(s)]={w:min(1,v*1.5),x:s*.050,y:.215+.050*v,z:B.F.pattes[0].D.z-.125,p:-.75}}},
 aboie:{d:1.7,f(G,P,u,s,B,x){for(const [a,b] of [[.08,.34],[.42,.68]]){const v=bosse9(u,a,b);G.m+=.85*v;G.hp+=.26*v;G.cp+=.10*v;G.tp+=.06*v;G.ty+=.014*v}const o=pic9(u,.02,.10,.85,.98);G.oG=G.oD=.6*o;G.qp=-.25*o;G.qo=.55*o;G.s=.3*o}},
 ebroue:{d:1.35,f(G,P,u,s,B,x){const o=pic9(u,.05,.18,.72,.98),v=k=>sin(x*36-k)*o;G.hr=.62*v(0);G.cr=.26*v(.4);G.tr=.26*v(1.);G.br=-.24*v(1.9);G.bl=.10*v(2.);G.ql=.30*v(2.8);G.yG=G.yD=.95*o;G.oG=.9*v(.6);G.oD=.9*v(3.4);G.e=.55*o;G.m=.10*o;G.hp=-.08*o}},
 jeu:{d:2.6,base:'debout',f(G,P,u,s,B,x){const a=pic9(u,.03,.15,.40,.50),b=pic9(u,.56,.66,.86,.96),o=max(a,b),z=B.F.pattes[0].D.z,f=bosse9(u,.46,.60);G.tp=-.46*o;G.ty=-.130*o;G.tz=.060*o;G.bp=.06*o;G.cp=.40*o;G.hp=.16*o;G.qp=-.30*o;G.qo=.95*o;G.h=.10*f;G.tl=s*(.16*a-.16*b);G.m=.42*o;G.lg=.4*o;G.s=.8*o;G.oG=G.oD=.6*o;for(const i of [0,1])P[i]={w:o,x:B.F.pattes[i].D.x*1.25,y:B.F.pattes[i].D.y,z:z-.055,p:.05}}},
 donne:{d:2.7,base:'assis',f(G,P,u,s,B,x){const o=pic9(u,.08,.24,.80,.96),v=sin(x*7)*pic9(u,.30,.40,.70,.80);P[avant9(s)]={w:o,x:s*.074,y:.255+.030*v,z:B.F.pattes[0].D.z-.145,p:-.55};G.hr=-s*.22*o;G.hp=.10*o;G.tr=-s*.05*o;G.qo=.7*o;G.s=.7*o;G.oG=G.oD=.3*o;G.m=.25*o}},
 beau:{d:3.0,base:'assis',f(G,P,u,s,B,x){const o=pic9(u,.10,.28,.82,.97);G.tp=.40*o;G.ty=.020*o;G.tz=.020*o;G.cp=-.14*o;G.hp=-.06*o;for(const i of [0,1]){const l=B.F.pattes[i];P[i]={w:o,c:1,x:l.D.x*.82,y:l.D.y+.135+.016*sin(x*9+i*1.3),z:l.D.z-.050,p:-1.25}}G.qo=.6*o;G.oG=G.oD=.4*o;G.s=.6*o;G.m=.2*o}},
 halete:{d:3.4,sage:1,f(G,P,u,s,B,x){const o=pic9(u,.06,.16,.90,.98),v=sin(x*19);G.m=(.46+.06*v)*o;G.lg=o;G.lp=.06*v*o;G.s=.9*o;G.yG=G.yD=.12*o;G.ty=.0025*v*o;G.hp=.06*o;G.oG=G.oD=-.2*o;G.qo=.4*o}},
 creuse:{d:2.6,base:'debout',f(G,P,u,s,B,x){const o=pic9(u,.08,.20,.84,.98),z=B.F.pattes[0].D.z;G.tp=-.34*o;G.ty=-.095*o;G.cp=-.20*o;G.hp=.02*o;G.hl=.12*sin(x*3)*o;G.qp=-.30*o;G.qo=.7*o;for(const i of [0,1]){const q=fract9(x*3.6+i*.5),a=q<.4?q/.4:1-(q-.4)/.6;P[i]={w:o,x:B.F.pattes[i].D.x*.7,y:.018+.060*sin(PI*a)*(q<.4?1:.1),z:z+mix(.075,-.085,a),p:-.45*(q<.4?1:.2)}}B.gravats?.(x)}},
 fretille:{d:2.2,f(G,P,u,s,B,x){const o=pic9(u,.05,.15,.85,.98),v=sin(x*15);G.qo=1.5*o;G.bl=.24*v*o;G.br=.07*v*o;G.tl=-.07*v*o;G.hl=-.08*v*o;G.m=.35*o;G.lg=.3*o;G.s=o;G.oG=G.oD=-.4*o;G.hp=.10*o}},
 flaire:{d:3.0,base:'debout',f(G,P,u,s,B,x){const o=pic9(u,.08,.24,.84,.97);G.cp=-.86*o;G.hp=(.26+.05*sin(x*21))*o;G.cl=.26*sin(x*1.9)*o*s;G.hl=.18*sin(x*1.9+.5)*o*s;G.tp=-.07*o;G.oG=G.oD=.2*o;G.qo=.35*o;G.yG=G.yD=.25*o}},
 mulot:{d:3.6,base:'debout',f(G,P,u,s,B,x){const e=pic9(u,.03,.10,.44,.50),c=pic9(u,.44,.52,.58,.61),f=u>.60&&u<.84?(u-.60)/.24:-1,v=f<0?0:4*f*(1-f),l=pic9(u,.82,.85,.93,1.);G.hr=(u<.27?1:-1)*s*.34*e*step9(.06,abs(u-.27));G.oG=G.oD=e+c;G.hp=.10*e-.30*l;G.cp=.08*e-.52*l;G.ty=-.080*c-.020*l;G.bl=.06*sin(x*20)*c;G.h=.50*v;G.tp=f<0?-.16*l:mix(.62,-1.05,ease(f));G.qp=f<0?-.25*l:-.35*v;G.qo=.12*e;if(f>=0)for(let i=0;i<4;i++){const l9=B.F.pattes[i];P[i]={w:min(1,v*2.4),c:1,x:l9.D.x*.8,y:l9.D.y+(i<2?.085:.050)*v,z:l9.D.z+(i<2?-.045:.055)*v,p:i<2?-.8:-.6}}if(l>.5)B.gravats?.(x)}},
 glapit:{d:2.0,f(G,P,u,s,B,x){const o=pic9(u,.05,.18,.84,.98);G.cp=.24*o;G.hp=.30*o;for(const a of [.18,.40,.62]){const v=bosse9(u,a,a+.17);G.m+=.62*v;G.hp+=.14*v;G.tp+=.03*v}G.yG=G.yD=.5*o;G.oG=G.oD=-.5*o;G.qo=.3*o}},
 queue:{d:3.6,base:'assis',f(G,P,u,s,B,x){const o=pic9(u,.10,.28,.84,.98),l=.5+.5*sin(x*9);G.cl=s*.95*o;G.hl=s*.75*o;G.cp=-.52*o;G.hp=-.12*o+.12*l*o;G.tl=s*.14*o;G.qe=s*.75*o;G.qp=.02*o;G.yG=G.yD=.6*o;G.m=.2*o;G.lg=(.4+.6*l)*o;G.lp=.4*l*o}},
 cabriole:{d:1.9,base:'debout',f(G,P,u,s,B,x){const a=bosse9(u,.12,.42),b=bosse9(u,.52,.82);G.h=.17*a+.15*b;G.tx=s*.12*(lisse9(.12,.42,u)-lisse9(.52,.82,u));G.tl=s*.30*(a-b);G.tp=.20*(bosse9(u,.12,.27)+bosse9(u,.52,.67))-.16*(bosse9(u,.27,.44)+bosse9(u,.67,.84));G.bl=-s*.20*(a-b);G.qo=.5;G.qp=-.3*(a+b);G.s=.8*pic9(u,.05,.15,.85,.97);G.m=.3*(a+b);for(let i=0;i<4;i++){const l=B.F.pattes[i],v=max(a,b);if(v>0)P[i]={w:min(1,v*2),c:1,x:l.D.x*.85,y:l.D.y+.060*v,z:l.D.z+(i<2?-.02:.04)*v,p:-.8}}}}
}
const fract9=x=>x-floor(x),step9=(a,x)=>x>a?1:0
const mimesH9={
 tourne:{d:3.6,f(G,P,u,s){G.hl=s*(2.9*lisse9(.04,.30,u)-2.9*lisse9(.62,.92,u));G.hr=s*.10*pic9(u,.1,.3,.6,.9);G.yG=G.yD=.9*bosse9(u,.42,.50)}},
 triangule:{d:3.0,sage:1,f(G,P,u,s,B,x){const o=pic9(u,.05,.15,.85,.97),v=x*4.2;G.hx=.034*sin(v)*o;G.hy=.018*sin(v*2)*o;G.hr=-.10*sin(v)*o;G.hp=.06*o;G.yG=G.yD=-.4*o}},
 penche:{d:2.6,f(G,P,u,s){const o=pic9(u,.04,.16,.42,.52),q=pic9(u,.50,.62,.86,.97);G.hr=s*1.05*(o-.8*q);G.hx=s*-.018*(o-q);G.yG=G.yD=-.3*(o+q)}},
 ebouriffe:{d:1.9,f(G,P,u,s,B,x){const o=pic9(u,.10,.36,.62,.95),v=sin(x*40)*pic9(u,.44,.52,.66,.76);G.e=1.35*o;G.tl=.16*v;G.tr=.05*v;G.hl=-.20*v;G.aG=G.aD=.16*o;G.yG=G.yD=.85*o;G.hy=-.018*o;G.ty=.006*o}},
 hulule:{d:2.6,sage:1,f(G,P,u,s,B,x){for(const [a,b,k] of [[.08,.30,.7],[.42,.52,.45],[.55,.92,1]]){const v=bosse9(u,a,b);G.m+=.42*k*v;G.hy+=-.014*k*v;G.e+=.5*k*v}const o=pic9(u,.04,.14,.86,.98);G.tp=-.12*o;G.hp=.10*o;G.yG=G.yD=.55*o}},
 ailes:{d:2.4,f(G,P,u,s,B,x){const o=pic9(u,.08,.28,.76,.95);G.aG=G.aD=o*(.92+.08*sin(x*9));G.ty=.014*o;G.tp=-.10*o;G.hp=.08*o;G.e=.2*o}},
 etirade:{d:3.0,f(G,P,u,s,B,x){const o=pic9(u,.10,.34,.74,.95);G[s<0?'aG':'aD']=.95*o;G.tr=-s*.14*o;G.hl=-s*.35*o;G.hr=s*.10*o;G.yG=G.yD=.65*o;P[s<0?0:1]={w:o,x:.55,y:0};G.ty=-.006*o}},
 lisse:{d:4.0,f(G,P,u,s,B,x){const o=pic9(u,.10,.26,.84,.97),v=sin(x*13);G.hl=s*2.25*o+.05*v*o;G.hp=(-.62+.12*sin(x*3.1))*o;G.hy=-.024*o;G[s<0?'aG':'aD']=.20*o;G.m=(.10+.14*max(0,v))*o;G.yG=G.yD=.75*o;G.tl=s*.12*o;G.e=.25*o}},
 clin:{d:2.4,sage:1,f(G,P,u,s){const k=s<0?['yG','yD']:['yD','yG'];G[k[0]]=pic9(u,.08,.2,.34,.46);G[k[1]]=pic9(u,.46,.58,.72,.84);G.hr=s*.10*pic9(u,.05,.2,.8,.95)}},
 danse:{d:3.4,f(G,P,u,s,B,x){const o=pic9(u,.05,.15,.86,.97),v=sin(x*5.2),h=abs(sin(x*5.2));G.tr=.17*v*o;G.tx=.030*v*o;G.hx=-.022*v*o;G.hr=-.17*v*o;G.ty=-.010*h*o;P[v>0?0:1]={w:o*h*.6,x:.22,y:.5};G.aG=G.aD=.10*h*o;G.e=.2*o}},
 sautille:{d:1.7,f(G,P,u,s){const a=bosse9(u,.12,.40),b=bosse9(u,.50,.78);G.h=.075*(a+b);G.aG=G.aD=.42*(a+b);G.tl=s*.22*(lisse9(.12,.40,u)-lisse9(.50,.78,u));G.ty=-.016*(bosse9(u,.02,.14)+bosse9(u,.40,.52)+bosse9(u,.78,.9))}},
 mante:{d:2.6,f(G,P,u,s,B,x){const o=pic9(u,.08,.24,.78,.96);G.aG=G.aD=.62*o;G.tp=-.30*o;G.hp=.26*o;G.hy=-.010*o;G.e=1.1*o;G.tr=.07*sin(x*3)*o;G.hr=-.07*sin(x*3)*o;G.yG=G.yD=-.3*o;G.m=.25*bosse9(u,.4,.5)}}
}
const sommeil9={
 chat:{t:[.075,-.045],tr:[.02,.42,-.75],ba:[-.12,-1.18,-.10],co:[-1.75,.70,.20],te:[.42,.95,.78],av:[[-.105,.020,-.175],[-.060,.022,-.225]],ar:[[-.215,.020,-.020],[-.150,.024,-.005]],q:[1.30,.50,-.55]},
 chien:{t:[.085,-.050],tr:[.02,.42,-.72],ba:[-.12,-1.10,-.10],co:[-1.70,.70,.20],te:[.42,.80,.66],av:[[-.120,.022,-.215],[-.068,.024,-.270]],ar:[[-.245,.022,-.030],[-.172,.026,-.010]],q:[1.15,.50,-.50]},
 renard:{t:[.080,-.050],tr:[.02,.42,-.75],ba:[-.12,-1.15,-.10],co:[-1.75,.70,.20],te:[.42,.90,.70],av:[[-.110,.020,-.185],[-.062,.022,-.235]],ar:[[-.225,.020,-.020],[-.158,.024,-.005]],q:[1.25,.48,-.30]}}
const carrure9={chat:[.127,.271,-.566],'chat-angora':[.122,.232,0],chien:[.133,.21,-.662],'chien-border':[.131,.255,-.532],'chien-bouvier':[.142,.171,-.656],'chien-shiba':[.137,.231,-.58],'chien-levrier':[.132,.316,-.59,1.3],renard:[.125,.24,-.392],'renard-polaire':[.133,.226,-.488],'renard-fennec':[.116,.285,-.322]}
function posture9(F,fl){
 const K=F.posture??={};return K[fl]??=(()=>{
  const d=sommeil9[F.nom],[haut,pente,pli]=carrure9[F.cle]||carrure9[F.nom],e=new T.Euler(),ang=(q,x=0)=>new T.Quaternion().setFromEuler(e.set(q[0]+x,q[1]*fl,q[2]*fl,'YXZ')),tr=ang(d.tr,pente),co=ang(d.co,pli),port=ang(d.tr).multiply(ang(d.co)).multiply(ang(d.te)),cou=tr.clone().multiply(co)
  const o={t:V(d.t[0]*fl,haut,d.t[1]),tr,ba:ang(d.ba),co,te:cou.clone().invert().multiply(port)},m=F.id.medaille
  if(m!==undefined){
   const at=F.g.attributes,R9=n=>F.os[F.id[n]].rest,p=F.os[m].rest;let L=.02;for(let i=0;i<F.h.n;i++)if(at.skinIndex.array[i*4]===m)L=max(L,p.y-at.position.array[i*3+1])
   const y=p.clone().sub(R9('cou')).applyQuaternion(cou).add(R9('cou').clone().sub(R9('tronc')).applyQuaternion(tr)).add(o.t).y,b=min(1,(y-.018)/L),plat=sqrt(1-b*b);o.me=cou.clone().invert().multiply(new T.Quaternion().setFromUnitVectors(V(0,-1,0).applyQuaternion(cou),V(-fl*plat*.95,-b,-plat*.31).normalize())).multiply(cou)}
  return o})()
}
function bondir9(q,d){
 const sol=level(q.x,q.z),avant=q.sol9??sol,dx=q.x-(q.ax9??q.x),dz=q.z-(q.az9??q.z),vit=d>0?min(8,hypot(dx,dz)/d):0,h=vit>.25?atan2(-dx,-dz):q.h||0,L=.24+.17*vit,bout=vit>.25?level(q.x-sin(h)*L,q.z-cos(h)*L):sol;q.ax9=q.x;q.az9=q.z;q.sol9=sol
 if(!q.bond9){const monte=bout-sol,saut=sol-avant,vers=monte>.22&&monte<1.6?bout:abs(saut)>.22&&abs(saut)<4?sol:null;if(vers===null)return null;const de=q.vuY9??avant,H=abs(vers-de),t0=vers<de?min(.24,.16/max(.6,vit)):0;q.bond9={de,vers,t:0,t0,T:clamp(.26+.13*H,.28,.62)+t0,h:.10+.15*min(1.2,H)}}
 const b=q.bond9;b.t+=d;const u=min(1,b.t/b.T),w=max(0,(b.t-b.t0)/(b.T-b.t0)),k=b.vers>b.de?1-(1-u)*(1-u):min(1,w*w),y=mix(b.de,b.vers,k);if(u>=1&&!(sol<b.vers-.22&&bout>b.vers-.1&&b.t<b.T+.5)){q.bond9=null;q.sol9=abs(sol-b.vers)>.22?b.vers:sol}return [y,y+b.h*4*u*(1-u)]
}
const repertoire9={
 chat:['reclame','toilette','flanc','etire','grosdos','petrit','guette','griffe','ronronne','roule','baille','gratte','penche','oreilles','cligne','regard'],
 chien:['reclame','aboie','ebroue','jeu','donne','beau','halete','creuse','fretille','flaire','roule','gratte','baille','penche','etire','regard'],
 renard:['reclame','mulot','flaire','glapit','queue','cabriole','oreilles','ebroue','creuse','etire','gratte','baille','penche','guette','roule','regard'],
 hibou:['tourne','triangule','penche','ebouriffe','hulule','ailes','etirade','lisse','clin','danse','sautille','mante']}
{
 for(const k in mimes9)dureeGeste[k]=mimes9[k].d
 const deFace=new Set(['reclame','penche','cligne','oreilles','ronronne','baille','aboie','donne','beau','halete','fretille','jeu','griffe','petrit','glapit','cabriole','triangule','ebouriffe','hulule','ailes','clin','danse','sautille','etirade','mante'])
 const surPlace=new Set(['toilette','flanc','baille','penche','oreilles','cligne','regard','ronronne','petrit','griffe','gratte','tourne','triangule','ebouriffe','hulule','lisse','clin','halete','aboie','donne'])
 const Avant=Bete,q0=new T.Quaternion(),q1=new T.Quaternion(),v0=V(),v1=V()
 Bete=class extends Avant{
  constructor(...a){super(...a);this.mien=this.kind in repertoire9;if(this.mien){this.G=neutre9();this.P9=[0,1,2,3].map(()=>({w:0,x:0,y:0,z:0,p:0,c:0,h:0,os:null}));this.sac9=[];this.flanc9=hasard9()<.5?-1:1;this.freine9=0;this.saute9=0;this.flou9=0}}
  piocher(){
   const L=repertoire9[this.kind],T9=this.oiseau?mimesH9:mimes9,va=k=>{const g=T9[k];if(this.face&&!deFace.has(k))return false;if(this.sage&&!g.sage||this.etroit&&!surPlace.has(k))return false;if(this.couche>.5&&g.base&&g.base!=='couche'&&hasard9()<.7)return false;if(this.vol>.3)return false;return this.dernier9!==k}
   for(let n=0;n<2;n++){if(!this.sac9.length)this.sac9=[...L].sort(()=>hasard9()-.5);const i=this.sac9.findIndex(va);if(i>=0)return this.sac9.splice(i,1)[0];this.sac9.length=0}return null
  }
  dire(k,dir){if(!this.mien)return super.dire(k,dir);const T9=this.oiseau?mimesH9:mimes9;if(!T9[k]){k={ebouriffe:'ebouriffe',langue:'halete',regard:'regard',eternue:'ebroue',ailes:'ailes'}[k]||'penche';if(!T9[k])k='penche'}if(this.geste===k)return;this.geste=k;this.gt=0;this.gd=T9[k].d*hasard9(.94,1.10);this.cote=dir??(hasard9()<.5?-1:1);this.fait=0;this.dernier9=k;this.debut?.(k)}
  vivre(d){
   if(!this.mien)return super.vivre(d)
   this.place(d);this.horloge+=d;const w=this.veut,vite=abs(this.v),bouge=vite>.12||abs(this.tour)>1.4,c=this.car,T9=this.oiseau?mimesH9:mimes9,g0=T9[this.geste],base=bouge?'':g0?.base
   const vAssis=base?(base==='assis'?1:0):w.assis,vCouche=base?(base==='couche'?1:0):w.couche
   this.vol=vers9(this.vol,w.vol,w.vol?9:7,d);this.assis=vers9(this.assis,bouge||w.vol?0:vAssis,bouge?14:6.5,d);this.couche=vers9(this.couche,bouge||w.vol?0:vCouche,bouge?12:4.5,d);this.dodo=vers9(this.dodo,w.dodo&&this.couche>.6||w.dodo&&this.oiseau?1:0,1.5,d);this.joie=vers9(this.joie,w.joie?1:0,w.joie?9:2.6,d)
   const acc=clamp((this.v-(this.vPrec??this.v))/max(d,.004),-26,26);this.vPrec=this.v;this.freine9=vers9(this.freine9,acc,7,d)
   if(this.geste){this.gt+=d;if(this.gt>=this.gd||bouge&&!g0?.bouge&&!['ebroue','aboie','fretille','hulule'].includes(this.geste)){this.geste='';this.suite=(this.calme?6:1.6)+hasard9(this.calme?7:4.2)}}
   else if(!w.joie&&!this.dodo&&!bouge&&(this.suite-=d)<0){const k=this.piocher();if(k)this.dire(k);else this.suite=1.5}
   this.gk=this.geste?1:0;this.gu=this.geste?this.gt/this.gd:0
   const N=neutre9(),P=[null,null,null,null],g=T9[this.geste];if(g)g.f(N,P,this.gu,this.cote,this,this.gt);const k=1-Math.exp(-d*(g?24:11)),G=this.G;for(const n of canaux9)G[n]+=(N[n]-G[n])*k
   for(let i=0;i<4;i++){const p=this.P9[i],q=P[i];if(q){if(p.w<.02)Object.assign(p,{x:q.x,y:q.y,z:q.z,p:q.p||0});p.c=q.c||0;p.h=q.h||0;p.os=q.os||null;for(const n of ['x','y','z','p'])p[n]+=((q[n]||0)-p[n])*min(1,k*1.4);p.w+=(q.w-p.w)*k}else p.w+=(0-p.w)*k}
   this.clin-=d;if(this.clin<-.15)this.clin=hasard9()<.18?.10:1.5+hasard9(3.4)
   let ly=0,lp=0;const cible=this.vise;if(cible){const dx=cible.x-this.x,dz=cible.z-this.z,L=hypot(dx,dz);ly=angleDiff(atan2(-dx,-dz),this.h);lp=atan2(cible.y-(this.y+.56*this.s),max(.35,L));const m=this.oiseau?2.3:1.15;if(abs(ly)>m+.5){ly=0;lp*=.3}ly=clamp(ly,-m,m);lp=clamp(lp,-.55,.62)}else{const q=this.horloge*.31;ly=.5*sin(q*2.1)*sin(q*.83+1.7);lp=.12*sin(q*1.3)}
   if(g){const e=.75*lisse9(0,.15,this.gu)*(1-lisse9(.88,1,this.gu));ly*=1-e;lp*=1-e}if(bouge)ly=clamp(ly*.35-this.tour*.16,-.8,.8)
   const vif=this.oiseau?11:6.5;this.lacet=vers9(this.lacet,ly*(1-this.dodo),vif,d);this.tangage=vers9(this.tangage,lp*(1-this.dodo),vif,d);this.roulis=vers9(this.roulis,this.incline||0,8,d);this.regX=vers9(this.regX,clamp((ly-this.lacet)*.5+.10*sin(this.horloge*.9)*(cible?0:1),-.26,.26),18,d);this.regY=vers9(this.regY,clamp((lp-this.tangage)*.5,-.2,.2),18,d)
   const rythme=this.dodo>.5?1.1:1.9+2.8*min(1,vite/4)+this.joie*1.4;this.resp=(this.resp||0)+d*rythme;this.souffle=.5+.5*sin(this.resp);this.chaud=0
   for(const i of [0,1]){if(hasard9()<d*.5)this.oreillesA[i]=hasard9(-.5,.5);const but=this.oreillesA[i]*c.oreille*(1-this.dodo)-(vite>2.6?.55:0)+(i?G.oD:G.oG);this.oreillesV[i]+=((but-this.oreilles[i])*110-this.oreillesV[i]*11)*d;this.oreilles[i]+=this.oreillesV[i]*d}
   this.queueV[0]+=((-this.tour*.13-this.queueX[0])*46-this.queueV[0]*7)*d;this.queueX[0]+=this.queueV[0]*d;const vy=clamp(this.vy||0,-4,4);this.queueV[1]+=((-vy*.10-this.queueX[1])*46-this.queueV[1]*7)*d;this.queueX[1]+=this.queueV[1]*d;this.balV+=((-this.v*.05-this.tour*.03-this.balance)*120-this.balV*5)*d;this.balance+=this.balV*d
   const h9=this.oiseau?0:clamp((this.y-this.sol(this.x,this.z))*3.5,0,1);this.saute9=vers9(this.saute9,h9>.12?h9:0,14,d)
   if(this.vole)this.ailes(d,vite);if(this.pieds)this.marcher(d,vite);const L9=.42*this.joie*(.6+.4*sin(this.horloge*9))+(this.kind==='chien'&&vite>2?.35:0);this.gueule=vers9(this.gueule,max(G.m,this.oiseau?0:L9*(1-this.dodo)),18,d);this.apres?.(d)
  }
  foulee9(){const F=this.F;return F.foulee??=(()=>{const l=F.pattes[0],H=l.A.y-l.C.y,M=(l.l1+l.l2)*.985,b=.020*H/.206;return {H:H/.206,b,D:2*sqrt(max(.002,M*M-(H-b)*(H-b)))+.074*H/.206}})()}
  dessous9(x,z){const g=this.sol(x,z);return g<this.y-.22?this.y:g}
  marcher(d,vite){
   if(!this.mien)return super.marcher(d,vite)
   if(this.saute9>.4){for(const f of this.pieds){f.x=null;f.u=null;f.leve=0}this.vole9=1;return}
   const S=this.s,s=max(vite,abs(this.tour)*.16),e=this.foulee9(),run=clamp((s-2.7)/.9),trot=clamp((s-1.0)/.5)*(1-run),but=[1-run-trot,trot,run];for(let i=0;i<3;i++)this.allure[i]=vers9(this.allure[i],but[i],7,d)
   const [w,q,g]=this.allure,va=s>.10,cad=va?(w*(1.0+1.1*s)+q*(1.6+.82*s)+g*(2.9+.21*s))/sqrt(e.H*S):0,portee=min(w*.62+q*.50+g*.40,e.D*S*cad/max(.25,s));this.phase=(this.phase+cad*d)%1;this.cad=cad;this.portee=portee
   const dec=[w*.25+q*.5+g*.50,w*.75+q*1+g*.60,g*.12,w*.5+q*.5],hx=-sin(this.h),hz=-cos(this.h),haut=(w*.042+q*.062+g*.085)*S*e.H,c=cos(this.h),n=sin(this.h);let leves=0;for(const f of this.pieds)if(f.u!==null)leves++
   this.pieds.forEach((f,i)=>{
    const [ox,oz]=this.logis(i),nx=this.x+c*ox+n*oz,nz=this.z-n*ox+c*oz,ph=((this.phase-dec[i])%1+1)%1,air=(ph-portee)/(1-portee);if(f.x===null){f.x=nx;f.z=nz;f.y=this.vole9?max(this.dessous9(nx,nz),this.y-.08):this.dessous9(nx,nz);f.u=null;f.leve=0}
    if(f.u===null){f.leve*=Math.exp(-d*30);if(va?ph>portee&&air<.8:hypot(f.x-nx,f.z-nz)>.030*S&&leves<2&&this.P9[i].w<.3){f.u=0;f.de=va?air:0;f.ax=f.x;f.az=f.z;f.ay=f.y;leves++}}
    else{
     const fini=va&&ph<portee;f.u=fini?1:min(1,va?max(f.u,(air-f.de)/(1-f.de)):f.u+d*5.2);const reste=va?(1-ph)/cad:0,devant=fini||!va?0:reste+portee/(2*cad),t1=clamp(this.tour*devant,-.7,.7),c1=cos(this.h+t1),n1=sin(this.h+t1),bx=this.x+hx*this.v*devant+c1*ox+n1*oz,bz=this.z+hz*this.v*devant-n1*ox+c1*oz
     const marche=fini?0:this.dessous9(bx,bz)-f.ay,k=marche>.05?ease(clamp((f.u-.25)/.70)):marche<-.05?ease(min(1,f.u*1.6)):ease(f.u),ky=marche>.05?ease(min(1,f.u*2.1)):marche<-.05?ease(clamp((f.u-.50)/.50)):k
     if(!fini){f.x=mix(f.ax,bx,k);f.z=mix(f.az,bz,k)}const sol=fini?this.dessous9(f.x,f.z):f.ay+marche;f.y=mix(f.ay,sol,fini?1:ky);f.leve=vers9(f.leve,(va?haut:.030*S)*sin(PI*f.u)**.9,45,d);if(f.u>=1){f.u=null;f.y=this.dessous9(f.x,f.z);f.leve*=.2}
    }
   });this.vole9=0
  }
  debut(k){
   this.grav9=0;if(this.muet||!roam.active||this.x===null||typeof foley!=='function')return;const D=hypot(this.x-a.x,this.z-a.z);if(D>8)return;const v=(1-D/8)*.8,ici=(u,f)=>later(()=>{if(this.geste===k)f()},u*this.gd*1000)
   if(k==='aboie')for(const u of [.14,.48])ici(u,()=>{foley(640,290,.09,.15*v);tone(330,170,.10,'triangle',.05*v)})
   else if(k==='glapit')for(const u of [.20,.42,.64])ici(u,()=>tone(880,1380,.10,'triangle',.035*v))
   else if(k==='hulule'){ici(.10,()=>tone(392,372,.24,'sine',.055*v));ici(.44,()=>tone(392,380,.12,'sine',.04*v));ici(.58,()=>tone(400,344,.46,'sine',.06*v))}
   else if(k==='ronronne'||k==='petrit')for(let i=0;i<9;i++)ici(.12+i*.08,()=>foley(170,120,.16,.035*v))
   else if(k==='grosdos')ici(.22,()=>foley(3600,2200,.34,.045*v))
   else if(k==='ebroue'||k==='ebouriffe')for(let i=0;i<4;i++)ici(.18+i*.13,()=>foley(1500,900,.06,.035*v))
  }
  gravats(x){if(this.muet||R.software||x<(this.grav9||0)||typeof fumees!=='object')return;this.grav9=x+.15;const c=.20*this.s;fumees.poussiere?.(this.x-sin(this.h)*c,this.y+.03,this.z-cos(this.h)*c,{n:2,v:.8,taille:.13,force:.42,vie:.55,haut:.5,rayon:.06,h:this.h+PI,ouvert:1.6})}
  lieu(nom,v){let i=this.F.id[nom];v.set(0,0,0);for(let o=this.b[nom];o&&o.isBone;o=o.parent)v.applyQuaternion(o.quaternion).add(o.position);return v}
  pose(){
   super.pose();if(!this.mien)return
   const G=this.G,j=this.joie,c=this.clin<0?sin(PI*clamp(-this.clin/.15)):0,las=.06+.16*this.couche*(1-j)
   for(const [L,i,y] of [['G',0,G.yG],['D',1,G.yD]]){const f=clamp(max(c,this.dodo,y,las+min(0,y)*.4),0,1);this.b['cil'+L].quaternion.setFromAxisAngle(this.F.axe[i],-1.22*f);this.b['sous'+L].quaternion.setFromAxisAngle(this.F.axe[i],.66*max(f*.85,.55*max(j,G.s),.10))}
   this.u.uLong.value=(robes9[this.kind]?.find(o=>o.id===this.robe9)?.long||1)*(1+.75*G.e+.05*this.dodo);this.u.uOeil.value.y=(this.pupille9||.45)*(1+.22*j+.18*max(0,-G.yG)+.08*sin(this.horloge*.7))
  }
  poseQuatre(){
   if(!this.mien)return super.poseQuatre()
   const b=this.b,F=this.F,P=F.pattes,S=this.s,G=this.G,c=this.horloge,[w,q,ga]=this.allure,vite=abs(this.v),va=min(1,vite/.8),T1=tau*this.phase,a=this.assis,cc=this.couche,j=this.joie,dort=this.dodo,rT=F.os[F.id.tronc].rest,Lz=P[2].A.z-P[0].A.z,hanche=P[2].A.y,bas=this.car.assis*(hanche-.098),fl=this.flanc9,sa=this.saute9,fr=clamp(this.freine9*.010,-.16,.16)*(1-a)*(1-cc)
   const assisA=Math.asin(clamp(bas/Lz,-.95,.95))*a;let penche=assisA*.96+G.tp-fr*.55,py=-.012*a+G.ty,pz=.030*a+G.tz+fr*.10
   py-=cc*(P[0].A.y-this.car.lit);penche+=ga*va*.13*cos(T1-.75)+.018*w*va*sin(2*T1);py-=va*(w*.9+q*1.+ga*.6)*this.foulee9().b;py+=va*(-.007*w*cos(2*T1)-.015*q*cos(2*T1-2.6)+.042*ga*cos(T1-5.6))+.004*sin(this.resp||0)*(1-va)
   const fy=this.pieds[0].x!==null?((this.pieds[0].y+this.pieds[1].y)/2-this.y)/S:0,ry=this.pieds[0].x!==null?((this.pieds[2].y+this.pieds[3].y)/2-this.y)/S:0,auSol=1-min(1,sa*1.4);penche+=clamp(atan2(fy-ry,Lz),-.5,.5)*auSol+sa*clamp((this.vy||0)*.14,-.42,.42);py+=(fy+ry)/2*auSol+G.h/S
   const pivot=P[0].A,cp=cos(penche),sp=sin(penche),dy=rT.y-pivot.y,dz=rT.z-pivot.z,leger=clamp(-this.tour*.040*min(1.4,vite/2.5),-.24,.24),cambre=clamp(this.tour*.055,-.30,.30)*va,boule=dort*cc
   const li=G.libre,rouleY=li*-(pivot.y+py-dy*0-.105)
   b.tronc.position.set(leger*-.05+G.tx,pivot.y+py+dy*cp-dz*sp+rouleY*.90,pivot.z+pz+dy*sp+dz*cp);eul9.set(penche,G.tl+cambre*.5,leger+G.tr+.014*w*va*sin(T1),'YXZ');b.tronc.quaternion.setFromEuler(eul9);eul9.order='XYZ'
   b.bassin.rotation.set(-ga*va*.30*cos(T1-.35)+assisA*.10+G.bp-.12*cc,clamp(-this.tour*.060,-.28,.28)-cambre+G.bl+j*.12*sin(c*13)*(this.kind==='chien'?1:.3)+cc*fl*.16,w*va*.06*sin(T1)+cc*fl*.20+G.br)
   const rend=penche,by=this.lacet,bp=this.tangage,hoche=va*(.05*w*sin(2*T1+.6)+.05*q*sin(2*T1)+.10*ga*sin(T1+.4))
   this.tourne('cou',-rend*.52-hoche*.6+bp*.40-.12*a+.10*cc+G.cp,by*.42+G.cl-cambre*.3,this.roulis*.28+G.cr);this.tourne('tete',-rend*.48+hoche*.5+bp*.60+.10*a+G.hp+.03*sin(c*1.1)*(1-va)*(1-dort),by*.58+G.hl+j*.06*sin(c*7),this.roulis*.72+G.hr)
   const lit9=boule>.002?posture9(F,fl):null;if(lit9){const k=ease(boule);b.tronc.position.lerp(v0.copy(lit9.t).setY(lit9.t.y+.0022*sin(this.resp||0)),k);b.tronc.quaternion.slerp(lit9.tr,k);b.bassin.quaternion.slerp(lit9.ba,k);b.cou.quaternion.slerp(lit9.co,k);b.tete.quaternion.slerp(lit9.te,k)}
   if(li>.03){
    const oe=F.h.yeux.c,t9=F.os[F.id.tete].rest,c9=v1.set(0,oe[1]+.012-t9.y,oe[2]+.080-t9.z);for(let o=b.tete;o&&o.isBone;o=o.parent)c9.applyQuaternion(o.quaternion).add(o.position);const manque=(.128*F.foulee.H**.3-c9.y)*li
    if(manque>0){const n9=v0.copy(b.cou.position).applyQuaternion(b.tronc.quaternion).add(b.tronc.position),dx=c9.x-n9.x,dz=c9.z-n9.z,plat=hypot(dx,dz)||.001,L=c9.distanceTo(n9),w=Math.asin(clamp((c9.y-n9.y+manque)/L,-.98,.98))-Math.asin(clamp((c9.y-n9.y)/L,-1,1));q0.setFromAxisAngle(va9.set(-dz/plat,0,dx/plat),w);q1.copy(b.tronc.quaternion);b.cou.quaternion.premultiply(q0.multiply(q1).premultiply(qa9.copy(q1).invert()))}
   }
   this.tourne('machoire',-.62*this.gueule);if(b.langue){const L=max(G.lg,this.kind==='chien'?clamp(this.gueule*1.5)*.9:0);b.langue.position.copy(this.base[F.id.langue]);b.langue.position.z-=.030*L;b.langue.position.y-=.004*L;b.langue.rotation.set(-.38*L+.10*L*sin(c*11)+G.lp,0,0);b.langue.scale.setScalar(.55+.45*L)}
   this.oreille(j);if(b.medaille){b.medaille.rotation.set(clamp(this.balance*2.2-rend*.55,-.9,.9),0,.05*sin(c*2.3)-G.tr*.4);if(lit9?.me)b.medaille.quaternion.slerp(lit9.me,ease(boule))}
   this.queueMienne(va,a,cc,j,boule,penche+b.bassin.rotation.x);for(let i=0;i<4;i++)this.patteMienne(i,P[i])
  }
  queueMienne(va,a,cc,j,boule,rend){
   const c=this.horloge,G=this.G,Q=this.car.queue,run=clamp((abs(this.v)-1.6)/2),en=this.car.enroule*max(a*.9,cc)*this.flanc9*(1-.3*j),k=this.kind,F9=k==='chien'?(j>.3||G.qo>.5?19:9):k==='chat'?1.5+3*G.qo:1.9+7*max(j,G.qo),bat=(k==='chien'?.12+.55*j+.18*(this.vise?1:0)*(1-va)+.10*va+.42*G.qo:k==='chat'?.16+.10*j+.35*G.qo:.12+.30*j+.40*G.qo)*sin(c*F9),spire=this.F.h.forme==='shiba'?0:1
   const b=this.b,F=this.F,R9=F.os,p9=v0.copy(R9[F.id.bassin].rest).sub(R9[F.id.tronc].rest).applyQuaternion(b.tronc.quaternion).add(b.tronc.position),acc=q0.copy(b.tronc.quaternion).multiply(b.bassin.quaternion);let avant=R9[F.id.bassin].rest
   for(let i=0;i<5;i++){const o='queue'+(i+1),os=b[o];if(!os)break;const r=m=>Q[m][min(3,i)]||0,debout=1-max(a,cc,run*.999),x=(r(0)*debout+r(1)*a+r(2)*cc*(1-a)+r(3)*run*(1-max(a,cc)))*spire,lag=c*2.2-i*.75
    this.tourne(o,x-(i?0:rend*(.96-.30*run*(1-a)))+.05*sin(lag)*(1-va*.5)+clamp(this.queueX[1],-.7,.7)*(.3+.15*i)+(k==='chat'?.10*sin(c*1.1-i*.9)*(1-boule):0)+G.qp*(i?.42:.95)+va*.05*sin(2*tau*this.phase-i*.8),clamp(this.queueX[0],-1,1)*(.35+.18*i)+bat*(i?.6+.10*i:1)*(1-.5*abs(en))*(1-boule*.9)*spire+en*(i?.62:.35)*spire+G.ql*(.4+.3*i)+G.qe*(i?.55:.8),G.tr*-.3)
    const n=R9[F.id[o]],suite=F.id['queue'+(i+2)],bout=suite!==undefined?v1.copy(R9[suite].rest).sub(n.rest):v1.copy(n.rest).sub(R9[F.id['queue'+i]].rest).multiplyScalar(.8),L=bout.length();p9.add(va9.copy(n.rest).sub(avant).applyQuaternion(acc));avant=n.rest
    qa9.copy(acc);acc.multiply(os.quaternion);bout.applyQuaternion(acc)
    if(boule>.002){const d=sommeil9[k].q,cap=(d[0]+d[1]*i)*this.flanc9,el=d[2]*(i<2?1:.6);qb9.setFromUnitVectors(vb9.copy(bout).normalize(),vc9.set(-sin(cap)*cos(el),sin(el),cos(cap)*cos(el)));q1.identity().slerp(qb9,ease(boule));bout.applyQuaternion(q1);acc.premultiply(q1);os.quaternion.copy(qb9.copy(qa9).invert()).multiply(acc)}
    const ras9=(F.gros9?.[i]??.03),y=p9.y+bout.y;if(y<ras9){const plat=hypot(bout.x,bout.z)||.001,vise=clamp((ras9-p9.y)/L,-.98,.98),w=Math.asin(vise)-Math.asin(clamp(bout.y/L,-1,1));if(w>0){qb9.setFromAxisAngle(vb9.set(-bout.z/plat,0,bout.x/plat),w);acc.premultiply(qb9);os.quaternion.copy(qa9.invert()).multiply(acc)}}
   }
  }
  patteMienne(i,l){
   const b=this.b,F=this.F,f=this.pieds[i],S=this.s,G=this.G,[w,q,ga]=this.allure,av=l.av,parent=av?b.tronc:b.bassin,rT=F.os[F.id.tronc].rest,rB=F.os[F.id.bassin].rest,p9=this.P9[i],sa=this.saute9
   qa9.copy(b.tronc.quaternion);va9.copy(l.A).sub(rT).applyQuaternion(qa9).add(b.tronc.position);if(!av){va9.copy(rB).sub(rT).applyQuaternion(qa9).add(b.tronc.position);qa9.multiply(b.bassin.quaternion);va9.add(vb9.copy(l.A).sub(rB).applyQuaternion(qa9))}
   let tx=l.D.x,ty=l.D.y,tz=l.D.z,plie=0
   if(f.x!==null){
    const dx=f.x-this.x,dz=f.z-this.z,cs=cos(this.h),sn=sin(this.h);tx=(cs*dx-sn*dz)/S;tz=(sn*dx+cs*dz)/S;ty=(f.y-this.y)/S+l.D.y+f.leve/S
    if(f.u!==null)plie=-(w*.75+q*1.+ga*1.2)*sin(PI*min(1,f.u*1.1))*(f.u<.9?1:0);else if(this.v>.2){const [ox,oz]=this.logis(i),arr=clamp((tz-oz/S-.02)/.10);plie=-.55*arr*(1-this.assis);ty+=.012*arr}
    if(!av){plie+=.66*max(this.assis,this.couche);ty+=.027*max(this.assis,this.couche)}else if(this.couche>.01){plie+=.42*this.couche;ty+=.017*this.couche}
   }
   const dort9=this.dodo*this.couche;if(dort9>.002){const d=sommeil9[this.kind],q=(av?d.av:d.ar)[(l.f>0?1:0)^(this.flanc9<0?1:0)],k=ease(dort9),loin=carrure9[F.cle]?.[3]||1;tx=mix(tx,q[0]*loin*this.flanc9,k);ty=mix(ty,q[1]+l.D.y*.6,k);tz=mix(tz,q[2]*loin,k);plie=mix(plie,av?.35:.75,k)}
   ty+=G.h/S*(p9.w>.3?0:1)
   if(sa>.01){const m=clamp(-(this.vy||0)*.3+.3);tx=mix(tx,l.D.x*.9,sa);ty=mix(ty,b.tronc.position.y-rT.y+l.D.y+(av?mix(.075,.0,m):mix(.02,.07,m)),sa);tz=mix(tz,l.D.z+(av?mix(-.02,-.07,m):mix(.10,-.03,m)),sa);plie=mix(plie,av?-.7*(1-m):-.6,sa)}
   if(p9.w>.004){let x=p9.x,y=p9.y,z=p9.z;if(p9.os){this.lieu(p9.os,v0);x+=v0.x;y+=v0.y;z+=v0.z}else if(p9.c){v0.set(p9.x,p9.y,p9.z).sub(rT).applyQuaternion(b.tronc.quaternion).add(b.tronc.position);x=v0.x;y=v0.y;z=v0.z}else if(p9.h)y+=G.h/S;tx=mix(tx,x,p9.w);ty=mix(ty,y,p9.w);tz=mix(tz,z,p9.w);plie=mix(plie,p9.p,p9.w)}
   if(this.fete9&&av&&this.assis>.5){const e=this.fete9;ty=mix(ty,.24+.03*sin(this.horloge*15+i*1.6),e);tz=mix(tz,l.D.z-.055,e);plie=mix(plie,-1.1,e)}
   const cr=cos(plie),sr=sin(plie),ry=l.C.y-l.D.y,rz=l.C.z-l.D.z;vc9.set(tx+l.C.x-l.D.x,ty+ry*cr-rz*sr,tz+ry*sr+rz*cr);if(p9.c&&p9.w>.01){v1.set(l.C.x-l.D.x,ry*cr-rz*sr,ry*sr+rz*cr).applyQuaternion(b.tronc.quaternion);v0.set(tx,ty,tz).add(v1);vc9.lerp(v0,p9.w)}
   const M=(l.l1+l.l2)*.990,m=abs(l.l1-l.l2)+.012,os0=b[l.noms[0]],roule=.032*this.foulee9().H,b0=this.base[F.id[l.noms[0]]];os0.position.copy(b0);let D=vb9.copy(vc9).sub(va9).length()
   if(f.x!==null&&p9.w<.3&&D>M-.016){const u=clamp((D-M+.016)/(roule+.016),0,1),g=roule*u*(2-u);v1.copy(vb9).multiplyScalar(g/D);va9.add(v1);os0.position.add(v1.applyQuaternion(qc9.copy(qa9).invert()));for(let n=0;n<4&&(D=vb9.copy(vc9).sub(va9).length())>M&&plie>-1.25&&tz>l.D.z-.02;n++){plie=max(-1.25,plie-min(.45,(D-M)/.030));const c2=cos(plie),s2=sin(plie);vc9.set(tx+l.C.x-l.D.x,ty+.022*max(0,-plie-.35)+ry*c2-rz*s2,tz+ry*s2+rz*c2)}}
   vb9.copy(vc9).sub(va9);D=vb9.length();if(D>M){vb9.multiplyScalar(M/D);D=M}else if(D<m){vb9.multiplyScalar(m/D);D=m}
   vc9.copy(va9).add(vb9);vb9.divideScalar(D);vn9.set(l.f*(av?.22:.42),av?-.10:.15,av?1:-1);if(p9.c&&p9.w>.01)vn9.lerp(v1.copy(vn9).applyQuaternion(b.tronc.quaternion),p9.w);vn9.addScaledVector(vb9,-vn9.dot(vb9)).normalize();const ca=clamp((l.l1*l.l1+D*D-l.l2*l.l2)/(2*l.l1*D),-1,1),sa2=sqrt(1-ca*ca);vd9.copy(vb9).multiplyScalar(ca*l.l1).addScaledVector(vn9,sa2*l.l1);vu9.copy(va9).add(vd9);vc9.sub(vu9);vn9.crossVectors(vd9,vc9)
   qb9.copy(cadre9(vd9,vn9)).multiply(l.i1);b[l.noms[0]].quaternion.copy(qc9.copy(qa9).invert()).multiply(qb9);qa9.copy(cadre9(vc9,vn9)).multiply(l.i2);b[l.noms[1]].quaternion.copy(qb9.invert()).multiply(qa9);eul9.set(plie,0,0);qb9.setFromEuler(eul9);if(p9.c&&p9.w>.01)qb9.premultiply(q0.identity().slerp(q1.copy(b.tronc.quaternion),p9.w));b[l.noms[2]].quaternion.copy(qa9.invert()).multiply(qb9)
  }
  poseOiseau(){
   if(!this.mien)return super.poseOiseau()
   const b=this.b,F=this.F,c=this.horloge,v=this.vol,j=this.joie,G=this.G,S=this.s,rT=F.os[0].rest,e=G.e,dort=this.dodo*(1-v),pi=v*(-.42-clamp(this.v*.09,-.25,.5))+.05*sin(c*1.3)*(1-v)*(1-dort)+G.tp,bas=(1-v)*(.012*this.couche+.006*(1-this.souffle)+.014*dort)-G.ty,pas=this.trotte9||0
   b.tronc.position.set(G.tx,rT.y-bas+v*.012*sin(this.ail)+G.h/S,rT.z);b.tronc.rotation.set(pi,G.tl,clamp(-this.tour*.10,-.35,.35)*v+G.tr+.10*sin(pas)*(1-v)*min(1,abs(this.v)*2));b.tronc.scale.set(1+.05*e+.02*j,1+.02*e,1+.05*e)
   this.tourne('tete',-pi*.96+this.tangage+G.hp-.20*dort,this.lacet+j*.25*sin(c*6)+G.hl-G.tl,this.roulis*1.5+G.hr-G.tr);const t0=this.base[F.id.tete];b.tete.position.set(t0.x+G.hx,t0.y+G.hy-.016*dort,t0.z);this.tourne('machoire',-.7*this.gueule);this.oreille(j);if(b.medaille)b.medaille.rotation.set(clamp(this.balance*1.6,-.8,.8),0,.06*sin(c*2.1))
   this.tourne('queue1',-.18*sin(c*1.4)*.2+v*(.42+.12*sin(this.ail+1))-.25*(this.freine||0)-.12*G.h*8,clamp(this.queueX[0],-.5,.5),0)
   const at=1-lisse9(.05,.55,this.y-this.sol(this.x,this.z)),r=v*(1-at);for(const [i,L] of [[0,'G'],[1,'D']]){const p=this.P9[i],u=p.w*p.x,dor=dort*(i===(this.flanc9<0?0:1)?1:0),mar=max(0,sin(pas+i*PI))*min(1,abs(this.v)*2.2)*(1-v);b['cuisse'+L].position.y=this.base[F.id['cuisse'+L]].y+bas-G.h/S*0-p.w*p.y*.0+.055*dor+.030*mar;this.tourne('cuisse'+L,1.05*r-pi*(1-r)-.45*v*at+u-.25*dor-.35*mar,0,-G.tr*(1-v)*(1-p.w));this.tourne('pied'+L,.75*r+.45*v*at-u*.8+.5*dor+.3*mar,0,0)}
   if(abs(this.v)>.1&&v<.3)this.trotte9=(pas+abs(this.v)*9*.016)%tau
  }
  poseAiles(){
   super.poseAiles();if(!this.mien||!this.vole)return;const b=this.b,p=this.F.pli,G=this.G
   if(b.repliG)for(const [f,L] of [[-1,'G'],[1,'D']]){const ou=max(1-ease(clamp(this.plie)),(f<0?G.aG:G.aD)*(1-this.vol)),k=lisse9(.05,.34,ou),r=1-lisse9(.20,.52,ou);b['aile'+L].scale.setScalar(max(.001,k));b['repli'+L].scale.setScalar(max(.001,r));eul9.set(0,f*-.35*ou,f*1.5*ou);b['repli'+L].quaternion.setFromEuler(eul9)}
   for(const [f,L] of [[-1,'G'],[1,'D']]){const o=(f<0?G.aG:G.aD)*(1-this.vol);if(o<.004)continue;for(const n of ['aile','availe','tertiaire','main','doigt1','doigt2']){const q=b[n+L];if(q)q.quaternion.slerpQuaternions(id9,p[n+L],1-o*(n==='aile'?.96:1))}eul9.set(0,0,f*.66*sqrt(o));b['aile'+L].quaternion.premultiply(qa9.setFromEuler(eul9))}
  }
 }
}
//@@ chenil.js
'use strict'
const oeillade9=(B,x,y,z)=>(B.oeil9??=V()).set(x,y,z)
function regarde9(q,p){
 const B=q.bete;if(p===a&&roam.active&&typeof voliere==='object'&&B&&sin(B.horloge*.23)>.72){let best=null,gap=36;for(const o of voliere){const x=o.x-here.x,z=o.z-here.z,L=x*x+z*z;if(L<gap){gap=L;best=o}}if(best){const w=toWorld(best.x,best.z);return oeillade9(B,w.x,ground(best.x,best.z)+(best.y||0)+.2,w.z)}}
 return B?oeillade9(B,p.x,p.floor+1.55,p.z):null
}
function feter(q,d,base){
 const B=q.bete,j=q.joy;if(B?.feter)return B.feter(q,d,base);if(j<=0||!B){if(q.tour9){q.tour9=mix(q.tour9,Math.round(q.tour9/tau)*tau,min(1,d*8));if(abs(q.tour9-Math.round(q.tour9/tau)*tau)<.01)q.tour9=0}if(B)B.fete9=vers9(B.fete9||0,0,8,d);q.fete=0;return 0}
 q.fete=(q.fete||0)+d;const f=q.fete,k=min(1,j*1.6),sage=!roam.active
 if(q.kind==='chien'){B.veut.assis=0;q.tour9=(q.tour9||0)+(f%2.2<.95?d*6.6:0);return .15*abs(sin(f*PI*2.3))*k*(f%2.2<.95?.5:1)}
 if(q.kind==='chat'){B.veut.assis=1;B.fete9=vers9(B.fete9||0,1,7,d);return .02*abs(sin(f*7))*k}
 if(q.kind==='renard'){B.veut.assis=0;const s=(f*1.05)%1;return .40*max(0,sin(PI*clamp(s/.62)))*k*(sage?.6:1)}
 if(q.kind==='hibou'){B.veut.vol=1;B.veut.assis=0;q.tour9=(q.tour9||0)+d*2.9;return (.34+.08*sin(f*5))*k*(q.y-base>.5?.4:1)}
 B.veut.vol=1;B.veut.assis=0;q.tour9=(q.tour9||0)+d*(f%2.4<1.1?5.7:0);return (.36+.10*sin(f*4.2))*k*(q.y-base>.5?.4:1)
}
let guetBete9=0
listeners.push(name=>{if(name!=='draw'||!menagerie9.actif||!roam.active||(guetBete9=(guetBete9+1)%20))return;const s=shops.find(s=>s.id==='menagerie');if(s&&hypot(here.x-s.x,here.z-s.z)<24)for(const k in pelages)if(!demandes9.has(k)){vouloirBete(k);break}})
let socle9=null,basVue9=0
function tabouret9(){
 if(!socle9){const M=new Mason();M.lathe(0,0,0,[[.225,0],[.232,.026],[.19,.046],[.10,.085],[.088,.20],[.13,.27],[.27,.31],[.29,.34],[.29,.37],[.0,.37]],0x8a5230,0,22);for(let i=0;i<3;i++){const h=i*tau/3+.5;M.ball(sin(h)*.19,.028,cos(h)*.19,.042,.030,.042,0x5e3420,0,9)}for(const [y,r] of [[.205,.100],[.325,.292],[.030,.238]])M.lathe(0,y,0,[[r-.006,-.011],[r+.006,0],[r-.006,.011]],0xffc83c,4,20);M.lathe(0,.37,0,[[.25,0],[.285,.022],[.285,.045],[.24,.066],[.0,.074]],0xa82a2a,9,18);M.lathe(0,.392,0,[[.282,-.008],[.294,0],[.282,.008]],0xffc83c,4,18);for(let i=0;i<4;i++){const h=i*tau/4+.4;M.ball(sin(h)*.285,.375,cos(h)*.285,.022,.032,.022,0xffc83c,4,6)}
  const g=group(world);M.build(g);g.visible=false;socle9=g}
 return socle9
}
const appoint9=()=>.27+.36*max(lens.dusk*.62,lens.night||0,lens.indoor?.5:0)
const estrade9=()=>sheet&&(sheet.tab==='compagnon'||sheet.tab==='parure'||cuve12.bete())&&sheet.turn!==undefined&&roam.active
function menerIci(q,d){
 if(q.bete instanceof Dragon&&estrade9())return vitrine10(q,d)
 const B=q.bete||(q.simple9??={veut:{},u:{uAppoint:{value:0}},vole:flyers.includes(q.kind)});if(socle9)socle9.visible=false
 if(estrade9()){
  const yw=sheet.yaw,cx=sin(yw),cz=cos(yw),rx=cz,rz=-cx,S=tabouret9(),fly=B.vole,px=a.x+cx*1.34+rx*.34,pz=a.z+cz*1.34+rz*.34,py=a.floor+.442;S.visible=true;S.position.set(px,a.floor,pz)
  if(!q.scene){q.scene=1;q.entree=0;q.x=px;q.z=pz;B.x=null;B.assis=0;q.joy=0;q.tour9=0;q.achat=0}
  q.entree=min(1,q.entree+d*2.6);q.still+=d;q.joy=max(0,q.joy-d);const w=B.veut;B.calme=B.sage=false;B.face=true;let x=px,z=pz,y=py,h=yw+PI-.10,hop=.22*sin(PI*q.entree)*(q.entree<1?1:0)
  w.vol=0;w.couche=w.dodo=0;w.assis=q.entree>.9&&!B.oiseau?1:0;w.joie=0;B.vise=oeillade9(B,...camera.position);B.incline=.10*sin(t*.6);B.u.uAppoint.value=vers9(B.u.uAppoint.value,appoint9(),5,d)
  if(q.achat>0){
   q.achat-=d;const u=3.6-q.achat,av=fly?.86:.46,co=fly?.78:.62,ax=a.x+cx*av+rx*co,az=a.z+cz*av+rz*co,va=lisse9(.25,.75,u)*(1-lisse9(3.1,3.55,u));x=mix(px,ax,va);z=mix(pz,az,va);y=mix(py,level(ax,az)+(fly?.62:0),va)+.30*(sin(PI*clamp((u-.25)/.5))+sin(PI*clamp((u-3.1)/.45)));w.assis=va>.5&&u<3.1?0:w.assis;h=mix(h,h+angleDiff(angle({x,z},a),h),lisse9(.4,.8,u)*(1-lisse9(2.2,2.6,u)));if(u>.8&&u<3.0){q.joy=.8;w.joie=1;hop=feter(q,d,y)}else{q.joy=0;feter(q,d,y)}w.vol=B.vole&&(u<3.5)?1:w.vol;B.vise=u<2.4?oeillade9(B,a.x,a.floor+1.5,a.z):oeillade9(B,...camera.position)
  }
  B.socle=y-level(x,z)>.05;q.x=x;q.z=z;q.y=y;q.h=h;q.g.position.set(x,y+hop,z);q.g.rotation.set(0,h+(q.tour9||0),0);q.g.scale.setScalar(1.15*(.55+.45*ease(q.entree)));return true
 }
 if(q.scene){q.scene=0;q.achat=0;B.face=false;B.u.uAppoint.value=0;q.tour9=0;B.socle=false;B.incline=0;B.fete9=0;q.g.scale.setScalar(1.15);q.y=level(q.x,q.z);q.still=0;B.veut.assis=0}
 return q.bete?auPanier9(q,d):false
}
const nid9={x:1.35,z:2.2}
function coucheDe(M,k,c1,c2){
 const osier=[0xb98a4c,0xa67638,0xc79a5c],{x,z}=nid9
 if(k==='hibou'){M.lathe(x,0,z,[[.24,0],[.25,.03],[.20,.055],[.06,.08],[.034,.14],[.030,.86],[.045,.89]],0x7a4c2c,3,14);M.cyl(x,.905,z,.024,.024,.56,0x8a5a34,3,9,{rz:PI/2});for(const s of [-1,1])M.ball(x+s*.29,.905,z,.034,.034,.034,0xffc83c,4,9);M.lathe(x,.86,z,[[.05,-.02],[.058,0],[.05,.02]],0xffc83c,4,12);M.sheet([[x-.16,.90,z-.028],[x+.16,.90,z-.028],[x+.16,.66,z-.034],[x,.58,z-.036],[x-.16,.66,z-.034]].reverse(),c1,9);M.sheet([[x-.10,.86,z-.034],[x+.10,.86,z-.034],[x,.70,z-.040]].reverse(),c2??c1,9)}
 else{
  M.lathe(x,0,z,[[.33,0],[.38,.02],[.40,.05]],osier[1],3,20);for(let r=0;r<4;r++)for(let i=0;i<18;i++){const h=(i+.5*(r%2))*tau/18,R=.395+.012*r-(r===3?.004:0);M.ball(x+sin(h)*R,.045+.034*r,z+cos(h)*R,.075,.021,.022,osier[(i+r)%3],3,6,{ry:h})}
  M.lathe(x,.186,z,[[.40,-.016],[.425,0],[.405,.020],[.380,.004]],osier[2],3,20);M.lathe(x,.03,z,[[.36,0],[.355,.055],[.30,.082],[.12,.072],[0,.066]],c1,9,18);for(let i=0;i<8;i++){const h=i*tau/8;M.ball(x+sin(h)*.33,.088,z+cos(h)*.33,.016,.012,.016,c2??0xffc83c,9,6)}}
 M.lathe(x-.62,0,z+.22,[[.13,0],[.145,.012],[.115,.065],[.10,.065],[.09,.03],[0,.028]],0x9fb2c8,0,14);M.disc(x-.62,.05,z+.22,.098,0x6fb6d6,0,14)
 if(k==='chien')M.at(x+.10,.13,z-.30,.6,()=>{M.cyl(0,0,0,.014,.014,.13,0xf6ead0,0,7,{rz:PI/2});for(const s of [-1,1])for(const e of [-1,1])M.ball(s*.07,e*.013,0,.022,.020,.018,0xf6ead0,0,7)})
 if(k==='chat'||k==='renard')M.ball(x+.56,.055,z-.24,.055,.055,.055,c2??0xc52323,9,9)
 if(estDragon10(k))nidDe10(M,k,x,z);else if(k==='dragonnet')for(let i=0;i<6;i++){const h=i*1.05+.4;M.ball(x+.58+.05*sin(h),.022,z-.12+.05*cos(h),.030,.024,.028,i%2?0x2b2226:0x4a2a22,0,6,{glow:i%2?0:.9})}
}
function auPanier9(q,d){
 const B=q.bete,haut=B.oiseau?.93:.10,chez=roomNow&&roomNow===rooms.logis;if(!chez){if(q.panier){q.panier=0;B.socle=false}return false}
 const o=inRoom('logis',nid9.x,nid9.z),w=toWorld(o.x,o.z),pres9=hypot(a.x-w.x,a.z-w.z);q.calme9=hypot(a.x-(q.ax??1e9),a.z-(q.az??1e9))<.02?(q.calme9||0)+d:0;q.ax=a.x;q.az=a.z
 if(!q.panier&&q.calme9>2.6&&pres9>.9)q.panier=1;if(q.panier&&(q.calme9<.01&&hypot(a.x-w.x,a.z-w.z)>3.6||pres9<.5||t-greeted<.1)){q.panier=0;q.calme9=0;B.socle=false;return false}
 if(!q.panier)return false
 const dx=w.x-q.x,dz=w.z-q.z,L=hypot(dx,dz),v=min(2.6,L*2.6+.25),but=haut;q.joy=max(0,q.joy-d);if(L>.02){q.x+=dx/L*min(L,v*d);q.z+=dz/L*min(L,v*d);if(L>.12)q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*8);q.still=0}else{q.still+=d;q.h+=angleDiff(angle(q,a)+.5,q.h)*min(1,d*2)}
 const dans=1-lisse9(.16,.48,L);q.y=mix(q.y,level(q.x,q.z)+but*dans,min(1,d*12));B.socle=dans>.5;const W=B.veut;W.vol=B.vole&&(L>.05||abs(q.y-level(q.x,q.z)-but*dans)>.06)?1:0;W.assis=q.still>.4&&q.still<3?1:0;W.couche=q.still>=3?1:0;W.dodo=q.still>16?1:0;W.joie=q.joy>.2?1:0;B.vise=q.still>16?null:oeillade9(B,a.x,a.floor+1.5,a.z);q.tour9=0
 q.g.position.set(q.x,q.y+.14*sin(PI*clamp(dans))*(dans<1?1:0),q.z);q.g.rotation.set(0,q.h,0);return true
}
function flaner9(q,B,d){
 q.flane=(q.flane??hasard9(20))+d;if(B instanceof Dragon)B.appui=B.y??null;const u=q.flane%46,w=B.veut;w.vol=0;w.assis=u<20?1:0;w.couche=u>=20?1:0;const e=q.parent.matrixWorld.elements,L=hypot(a.x-e[12],a.z-e[14]);w.dodo=u>30&&L>2.4?1:0;B.vise=L<5?oeillade9(B,a.x,a.floor+1.5,a.z):null
}
{
 const viserAvant=aim;aim=function(){viserAvant();if(sheet?.tab==='compagnon'){sheet.zoom=(innerWidth<=680&&innerHeight>innerWidth*.8)?3.5:3.4;sheet.turn+=.10}}
 const dirigerAvant=direct;direct=function(d){dirigerAvant(d);const but=estrade9()?-.46:0;basVue9=abs(basVue9-but)<.002?but:mix(basVue9,but,min(1,d*4.5));if(basVue9)focus.y=basVue9}
 const saluer9=(k,ok)=>{if(ok&&k==='compagnon'){const q=pals.get(a);if(eclore10(q))return ok;if(q?.bete&&estrade9()){q.achat=3.6;q.fete=0;q.entree=1;voix9(q.kind)}}return ok}
 const acheterAvant=buy;buy=function(k,id){return saluer9(k,acheterAvant(k,id))}
 const prendreAvant=put;put=function(k,id){const change=purse.worn[k]!==id;return saluer9(change?k:'',prendreAvant(k,id))}
}
function voix9(k){if(!roam.active)return;if(especes10[k]?.cri){especes10[k].cri();return}const s={chien:()=>{foley(620,320,.09,.16);later(()=>foley(660,330,.10,.16),190)},chat:()=>tone(620,470,.34,'triangle',.05),renard:()=>{tone(980,1420,.08,'triangle',.04);later(()=>tone(1040,1500,.09,'triangle',.04),130)},hibou:()=>{tone(392,370,.26,'sine',.07);later(()=>tone(392,340,.42,'sine',.07),330)},dragonnet:()=>{foley(900,240,.30,.10);tone(240,330,.26,'triangle',.05)}}[k];s?.()}

const poses9={chien:[.40,1.46,.36],chat:[.375,1.36,-.34],renard:[.425,1.56,.38],hibou:[.355,1.28,-.32],dragonnet:[.415,1.56,.36]},modeles9=new Map(),cadre99=[]
let tourne9=0
function portrait9(id){
 if(!menagerie9.actif)return null
 let o=modeles9.get(id);if(!o){const g=new T.Group();o={g,q:petMesh(id,g,myLook()),t:-1};menagerie9.vives.delete(o.q);modeles9.set(id,o)}
 if(!o.q.bete)vetirBete(o.q);const B=o.q.bete;if(!B){vouloirBete(id);return null}
 booth.add(o.g);const [y,far,an]=poses9[id]||poses9.dragonnet,eye=[-far*sin(an),y+.16,-far*cos(an)],neuf=o.t<0;o.q.m.castShadow=false;B.muet=B.socle=B.face=true;B.u.uAppoint.value=appoint9()+.10;B.veut.assis=B.oiseau?0:1;B.vise=(o.v??=V()).set(eye[0],heaven+eye[1],eye[2]);if(o.cape!==purse.worn.cape+'|'+(purse.collier||'')){o.cape=purse.worn.cape+'|'+(purse.collier||'');B.habiller(myLook())}
 for(let i=neuf?70:1,d=neuf?1/30:min(.2,max(0,t-o.t));i--;)B.vivre(d);if(neuf&&B.geste){B.geste='';B.vivre(1/60)}B.pose();o.t=t;return {g:o.g,eye,aim:[0,y,0]}
}
listeners.push(name=>{
 if(name!=='draw')return;if(socle9&&!(estrade9()&&pals.get(a)?.bete))socle9.visible=false
 if(R.software||wishes.length||!estrade9())return
 for(const [k,c] of photos)if(k.startsWith('compagnon:')&&k!=='compagnon:seul'&&c.isConnected)cadre99.push([k.slice(10),c]);if(cadre99.length){const [id,c]=cadre99[tourne9++%cadre99.length];if(modeles9.get(id)?.q.bete)wishes.push(['compagnon',id,c]);cadre99.length=0}
})
//@@ dragon.js
'use strict'
const especes10={},repos10={}
const cordes10={
 haut:[13,.60],cote:[11,.8],avance:[11,.8],tangue:[12,.72],vire:[11,.8],roule:[10,.74],croupe:[12,.7],hanche:[11,.7],dehanche:[11,.6],
 cou:[13,.70],couY:[12,.74],couZ:[12,.74],tete:[15,.68],teteY:[14,.72],teteZ:[11,.66],
 gueule:[26,.8],langue:[18,.7],cilG:[42,1],cilD:[42,1],sous:[24,1],sourcil:[18,.7],fronce:[18,.8],rire:[13,.9],pupille:[8,.8],ouieG:[17,.40],ouieD:[17,.40],
 ouvreG:[13,.72],ouvreD:[13,.72],leveG:[13,.60],leveD:[13,.60],avantG:[12,.7],avantD:[12,.7],tordG:[12,.7],tordD:[12,.7],vouteG:[11,.78],vouteD:[11,.78],doigts:[15,.55],
 queueX:[10,.6],queueY:[9,.6],boucle:[7,.8],crosse:[7,.75],bat:[6,1],batF:[5,1],px:[9,.9],pz:[9,.9],cap:[7,.9],saut:[34,.95],train:[9,.62],fente:[7,.8]}
for(let i=0;i<4;i++)Object.assign(cordes10,{['p'+i]:[17,.9],['x'+i]:[16,.7],['y'+i]:[17,.66],['z'+i]:[16,.7],['r'+i]:[18,.7],['o'+i]:[16,.6]})
const noms10=Object.keys(cordes10);for(const k of noms10)repos10[k]=0;Object.assign(repos10,{ouieG:.12,ouieD:.12,batF:1.7})
const vives10=Float64Array.from(noms10,k=>cordes10[k][0]),amortis10=Float64Array.from(noms10,k=>cordes10[k][1]),depart10=Float64Array.from(noms10,k=>repos10[k])
class Cordes10{constructor(){this.v=depart10.slice()}}
noms10.forEach((k,i)=>Object.defineProperty(Cordes10.prototype,k,{get(){return this.v[i]},set(x){this.v[i]=x}}))
const descente10=.57,battue10=p=>{p-=floor(p);return p<descente10?cos(PI*p/descente10):-cos(PI*(p-descente10)/(1-descente10))},remontee10=p=>{p-=floor(p);return p<descente10?0:sin(PI*(p-descente10)/(1-descente10))**2},poussee10=p=>{p-=floor(p);return p<descente10?sin(PI*p/descente10):-.55*sin(PI*(p-descente10)/(1-descente10))}
const cloche10=(a,b,c,d,x)=>lisse9(a,b,x)*(1-lisse9(c,d,x)),vraiVol10={f:2.15,ample:.92,dièdre:.20,plane:.45,cabre:.60,bat:.050}
const q0=new T.Quaternion(),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),qM10=new T.Quaternion(),v0=V(),v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),xx10=V(1,0,0)
function gonfler10(S,i){
 let o=new Uint8Array(S.length*4),n=0,b=0,m=0;const place=k=>{if(n+k>o.length){const p=new Uint8Array(max(o.length*2,n+k));p.set(o);o=p}},fini=S.length+4,bits=k=>{while(m<k){if(i>fini)throw Error('fichier abîmé');b|=S[i++]<<m;m+=8}const v=b&(1<<k)-1;b>>>=k;m-=k;return v}
 const arbre=L=>{const N=new Uint16Array(16),D=new Uint16Array(16),T=new Uint16Array(L.length);for(const l of L)N[l]++;N[0]=0;for(let k=1;k<16;k++)D[k]=D[k-1]+N[k-1];const V9=new Uint16Array(1024),C9=new Uint16Array(16);for(let k=1,c=0;k<16;k++)C9[k]=c=c+(k>1?N[k-1]:0)<<1;for(let k=0;k<L.length;k++)if(L[k]){T[D[L[k]]++]=k;const l=L[k],c=C9[l]++;if(l<11){let q=0;for(let w=0;w<l;w++)q|=(c>>w&1)<<l-1-w;for(;q<1024;q+=1<<l)V9[q]=k<<4|l}}return {N,T,V9}},lit=({N,T,V9})=>{while(m<10&&i<S.length){b|=S[i++]<<m;m+=8}const v=V9[b&1023],r=v&15;if(v&&r<=m){b>>>=r;m-=r;return v>>4}let c=0,f=0,x=0;for(let l=1;;l++){if(l>15)throw Error('fichier abîmé');c|=bits(1);const k=N[l];if(c-k<f)return T[x+c-f];x+=k;f=f+k<<1;c<<=1}}
 const lb=[3,4,5,6,7,8,9,10,11,13,15,17,19,23,27,31,35,43,51,59,67,83,99,115,131,163,195,227,258],le=[0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0],db=[1,2,3,4,5,7,9,13,17,25,33,49,65,97,129,193,257,385,513,769,1025,1537,2049,3073,4097,6145,8193,12289,16385,24577],de=[0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13],ordre=[16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]
 for(let fin=0;!fin;){fin=bits(1);const k=bits(2);if(!k){i-=m>>3;b=m=0;const l=S[i]|S[i+1]<<8;i+=4;place(l);o.set(S.subarray(i,i+l),n);n+=l;i+=l;continue}
  let A,B;if(k===1){const L=new Uint8Array(288);for(let q=0;q<288;q++)L[q]=q<144?8:q<256?9:q<280?7:8;A=arbre(L);B=arbre(new Uint8Array(30).fill(5))}else{const a=bits(5)+257,c=bits(5)+1,e=bits(4)+4,L=new Uint8Array(19);for(let q=0;q<e;q++)L[ordre[q]]=bits(3);const H=arbre(L),Z=new Uint8Array(a+c);for(let q=0;q<a+c;){const s=lit(H);if(s<16)Z[q++]=s;else{const v=s===16?Z[q-1]:0,r=s===16?3+bits(2):s===17?3+bits(3):11+bits(7);for(let w=0;w<r;w++)Z[q++]=v}}A=arbre(Z.subarray(0,a));B=arbre(Z.subarray(a))}
  for(;;){const s=lit(A);if(s<256){place(1);o[n++]=s}else if(s===256)break;else{const l=lb[s-257]+bits(le[s-257]),q=lit(B),d=db[q]+bits(de[q]);place(l);for(let w=0;w<l;w++,n++)o[n]=o[n-d]}}}
 return o.subarray(0,n)
}
function ouvrir10(S){
 const o=gonfler10(S,3),V9=new DataView(o.buffer,o.byteOffset,o.length),j=V9.getUint32(0,true),total=V9.getUint32(4,true),n=V9.getUint32(8,true),B=new ArrayBuffer(4+j+total),b=new Uint8Array(B);new DataView(B).setUint32(0,j,true);b.set(o.subarray(12,12+j),4);let i=12+j
 for(let s=0;s<n;s++){const at=4+j+V9.getUint32(i,true),N=V9.getUint32(i+4,true),k=o[i+8],w=o[i+9],M=N*k;i+=12;if(w===2){const v=new Uint16Array(B,at,M);for(let c=0;c<k;c++){let a=0;for(let q=0;q<N;q++){a=a+o[i+c*N+q]+(o[i+M+c*N+q]<<8)&65535;v[q*k+c]=a}}}else for(let c=0;c<k;c++){let a=0;for(let q=0;q<N;q++){a=a+o[i+c*N+q]&255;b[at+q*k+c]=a}}i+=M*w}
 return B
}
function completer10(F,buf,at){
 const h=F.h,N=h.n,g=F.g,net=new Uint8Array(buf,at+h.r,N),l=g.attributes.lock.array;for(let i=0;i<N;i++)l[i*4+3]=net[i];g.setAttribute('ecu',new T.BufferAttribute(new Int16Array(buf,at+h.e,N*2),2))
 F.tout=g.index.array;F.parts=h.parts||{corps:[0,h.f]};F.tout1=new Uint16Array(buf,at+h.l,h.lf*3).slice();F.parts1=h.partsl||{corps:[0,h.lf]};F.tailles=new Map();F.oeil10=h.yeux.c[1];F.sommets10=g;F.loin=forme10(F,'dos',1);F.g=forme10(F,'')
 if(h.voile)F.voile10=[-1,1].map(f=>{const L=f<0?'G':'D',v=q=>V(q[0]*f,q[1],q[2]),H=v(h.voile.h),bout=v(h.voile.t),x=F.os[F.id['availe'+L]].rest.clone().sub(H),y=bout.clone().sub(H);return {L,H,q:h.voile.q,chaine:['phal'+h.voile.n+L,'doigt'+h.voile.n+L,'availe'+L,'aile'+L],bout:bout.sub(F.os[F.id['phal'+h.voile.n+L]].rest),inverse:new T.Matrix4().makeBasis(x,y,x.clone().cross(y).normalize()).invert()}})
 const P=g.attributes.position.array,S=g.attributes.skinIndex.array,o=F.os,n=[];for(let i=1;F.id['queue'+i]!==undefined;i++)n.push(o[F.id['queue'+i]].rest);const r=F.dessous10=n.map(()=>.02),l9=F.large10=n.map(()=>.02),d9=F.dessus10=n.map(()=>.02),fA=n.at(-1),fD=fA.clone().sub(n.at(-2)).normalize();F.bout10=.05;for(let i=0;i<N;i++){const k=n.indexOf(o[S[i*4]].rest);if(k<0)continue;const A=n[k],B=n[k+1]||A.clone().multiplyScalar(2).sub(n[k-1]),u=clamp((P[i*3+2]-A.z)/((B.z-A.z)||1),0,1.6);r[k]=max(r[k],min(.24,A.y+(B.y-A.y)*u-P[i*3+1]));l9[k]=max(l9[k],min(.20,abs(P[i*3])));d9[k]=max(d9[k],min(.24,P[i*3+1]-A.y-(B.y-A.y)*u));if(k===n.length-1)F.bout10=max(F.bout10,(P[i*3]-fA.x)*fD.x+(P[i*3+1]-fA.y)*fD.y+(P[i*3+2]-fA.z)*fD.z)}
}
function forme10(F,parures,loin){
 const cle=loin?'~'+parures:parures,P=loin?F.parts1:F.parts,X=loin?F.tout1:F.tout,S=F.sommets10;let g=F.tailles.get(cle);if(g)return g;const L=['corps',...parures.split(' ')].map(k=>P[k]).filter(q=>q&&q[1]),n=L.reduce((s,q)=>s+q[1],0),I=new Uint16Array(n*3);let o=0;for(const [a,c] of L){I.set(X.subarray(a*3,(a+c)*3),o);o+=c*3}
 g=new T.BufferGeometry();for(const k in S.attributes)g.setAttribute(k,S.attributes[k]);g.setIndex(new T.BufferAttribute(I,1));g.boundingSphere=S.boundingSphere;F.tailles.set(cle,g);return g
}
const coulisse10=[];let chaud10=null
function chauffer10(F){
 if(chaud10)return chaud10;return chaud10=new Promise(ok=>{const fin=()=>{chaud10.pret=true;ok()};setTimeout(fin,2500);try{const L=coulisse10.loges=[new T.SkinnedMesh(F.g,robe10(F.nom)),...coulisse10.map(f=>f())];R.compileAsync({traverse:f=>L.forEach(f),traverseVisible(){}},camera,world).then(fin,fin)}catch(e){fin()}})
}
{const avant=recevoirBete;recevoirBete=F=>{if(F.h.v!==2||R.software||!R.compileAsync||chaud10?.pret)avant(F);else chauffer10(F).then(()=>avant(F))}}
class Dragon extends Bete{
 constructor(F,parent,look){
  super(F,parent,look);if(F.h.v===2){const u=this.m.material.userData.u;this.m.material.dispose();this.m.material=robe10(F.nom);this.u=this.m.material.userData.u;this.u.uVoile.value.x=F.h.voile?.p||6;this.habiller(look)}this.vole=true;this.oiseau=false;this.esp=especes10[F.nom]||{};this.air={...vraiVol10,...this.esp.air};this.c=new Cordes10;this.cv=new Cordes10;this.but=new Cordes10;this.cv.v.fill(0)
  this.car=naturels9[F.nom]||naturels9.dragonnet;const id=F.id;for(const z of F.voile10||[])this.b['voile'+z.L].matrixAutoUpdate=false;this.nq=0;while('queue'+(this.nq+1) in id)this.nq++;this.nd=0;while('doigt'+(this.nd+1)+'G' in id)this.nd++
  const L=[];for(let i=1;i<=this.nq;i++)L.push(F.os[id['queue'+i]].rest);L.push(L.at(-1).clone().addScaledVector(L.at(-1).clone().sub(L.at(-2)),.9));this.maillons=L.slice(1).map((p,i)=>p.clone().sub(L[i]));if(F.bout10)this.maillons.at(-1).setLength(F.bout10);this.noeuds=L.map(()=>V());this.passe=L.map(()=>V());this.vises=L.map(()=>V());this.chaineVide=true;this.dt=0
  Object.assign(this,{appui:null,vl:0,acc:0,vPrec:0,vyL:0,vyP:0,haute:0,train:0,ouvert:0,freine:0,pas10:0,sautille:0,posee:1,attente:0,croise:0,penchee:0,memoire:[],paires:new Set(),pose10:[0,0,0,0,0,0,0,0],fige10:0,brule:0})
 }
 support(){return this.appui??(this.socle?this.y:level(this.x,this.z))}
 place(d){
  const m=this.m;m.position.set(this.c.px,0,this.c.pz);m.rotation.y=this.c.cap;m.updateWorldMatrix(true,false);const e=m.matrixWorld.elements,x=e[12],y=e[13],z=e[14],h=atan2(e[8],e[10]),s=hypot(e[0],e[1],e[2]);this.s=s
  if(this.x===null||hypot(x-this.x,z-this.z)>1.6||abs(y-this.y)>1.2){this.v=this.vl=this.tour=this.vy=this.vyL=this.vyP=this.vPrec=this.acc=0;this.chaineVide=true;for(const f of this.pieds){f.x=null;f.u=null}}
  else if(d>0){const dx=(x-this.x)/d,dz=(z-this.z)/d,sn=sin(h),cs=cos(h);this.v=vers9(this.v,clamp(-sn*dx-cs*dz,-3,14),14,d);this.vl=vers9(this.vl,clamp(cs*dx-sn*dz,-6,6),10,d);this.tour=vers9(this.tour,clamp(angleDiff(h,this.h)/d,-7,7),10,d);this.vy=(y-this.y)/d;this.vyL=vers9(this.vyL,clamp(this.vy,-6,6),12,d);this.acc=vers9(this.acc,clamp((this.v-this.vPrec)/d,-14,14),8,d);this.vPrec=this.v}
  this.x=x;this.y=y;this.z=z;this.h=h
 }
 sol(x,z){if(this.appui!==null||this.socle)return this.appui??this.y;const g=level(x,z);return abs(g-this.y)>.42?this.y:g}
 reprendre(){super.reprendre();this.c.v.set(depart10);this.cv.v.fill(0);this.ouvert=this.veut.vol?1:0;this.chaineVide=true}
 dire(k,dir){if(this.geste===k)return;const g=gestes10[k];if(!g){super.dire(k,dir);return}this.geste=k;this.gt=0;this.gd=Array.isArray(g.d)?hasard9(...g.d):g.d;this.cote=dir??(hasard9()<.5?-1:1);this.fait=0;this.alea=hasard9();g.debut?.(this);this.debut?.(k)}
 tait(){const g=gestes10[this.geste];g?.fin?.(this);this.geste='';this.suite=(this.calme?6:2.0)+hasard9(this.calme?7:4.2)}
 vivre(d){
  this.place(d);this.horloge+=d;this.dt=min(.12,this.dt+d);const w=this.veut,C=this.but,vite=hypot(this.v,this.vl),c=this.horloge,bouge=vite>.12||abs(this.tour)>.9,E=this.esp;C.v.set(depart10);this.pose10.fill(0);this.fige10=0
  const haut=max(0,(this.y-this.support())/this.s),descend=clamp(-this.vyL/1.1);this.haute=haut
  this.vol=vers9(this.vol,w.vol,w.vol?7:8,d);this.assis=vers9(this.assis,bouge||w.vol?0:w.assis,bouge?14:6,d);this.couche=vers9(this.couche,bouge||w.vol?0:w.couche,bouge?12:4,d);this.dodo=vers9(this.dodo,w.dodo&&this.couche>.6?1:0,1.3,d);if(this.couche<.02&&this.assis<.02)this.sens=hasard9()<.5?-1:1;
  this.joie=vers9(this.joie,w.joie?1:0,w.joie?9:2.6,d)
  const pres=1-lisse9(.16,.74,haut),pose=w.vol?pres*(descend>.12||this.freine>.4?1:.25):1;this.approche=vers9(this.approche||0,w.vol?pres*clamp(descend*1.6+this.freine):0,8,d);C.train=w.vol?1-pose:0
  this.croise=vers9(this.croise,clamp((this.v-1.0)/3.6),3.4,d);this.freine=vers9(this.freine,clamp(-this.acc/7+(this.approche>.3?.55:0)),7,d);C.fente=this.croise
  if(w.vol&&haut>.16)this.envole=1;else if(this.envole&&(!w.vol||haut<.03)){this.envole=0;this.posee=0;this.cv.haut-=clamp(.9-this.vyL*.5,.9,1.4);this.cv.tangue-=1.2;this.cv.tete-=1.6;this.cv.ouieG-=5;this.cv.ouieD-=5;this.touche?.()}
  this.posee+=d;if(w.vol&&!this.avantVol){this.elan10=0;this.cv.haut-=.9}this.avantVol=w.vol;this.elan10=(this.elan10??9)+d
  if(this.ramasse){this.ramasse=0;C.haut-=.095;C.tangue+=.03;C.croupe-=.16;C.tete-=.05;C.cou-=.16;C.avance+=.02;C.ouvreG=C.ouvreD=.62;C.leveG=C.leveD=.62;C.avantG=C.avantD=-.2;C.ouieG=C.ouieD=-.3;C.fronce=.25}
  if(this.posee<.55&&!w.vol){const k=1-this.posee/.55;C.ouvreG=C.ouvreD=.9*k;C.leveG=C.leveD=.55*k+.16*sin(this.posee*46)*k;C.ouieG=C.ouieD=.7*k}
  this.geler?.(d);this.gestuelle(d,bouge,C);this.regarder(d,C,vite)
  {const a=this.c.v,b=this.cv.v,g=C.v,vif=this.vif||1;for(let i=0;i<a.length;i++){const r=vives10[i]*vif,f=1+2*d*amortis10[i]*r,o=r*r*d,e=1/(f+o*d),x=a[i],y=g[i];a[i]=(f*x+d*b[i]+o*d*y)*e;b[i]=(b[i]+o*(y-x))*e}}
  this.respire(d,vite);this.ailes(d,vite);this.marcher(d,vite);this.gueule=this.c.gueule;this.apres?.(d)
 }
 gestuelle(d,bouge,C){
  const w=this.veut,g=gestes10[this.geste];this.vif=1
  if(this.geste&&!g){this.gt+=d;if(this.gt>=this.gd)this.tait();this.gk=0;this.gu=0;return}
  if(g){this.gt+=d;if(this.gt>=this.gd||bouge&&!g.libre&&!g.bouge&&(!this.geste.endsWith('12')||hypot(this.v,this.vl)>.6)||w.vol&&!g.vol&&this.vol>.4)this.tait()}
  else if(!w.joie&&this.dodo<.3&&!bouge&&(this.suite-=d)<0){const k=this.choisir();if(k)this.dire(k);else this.suite=1}
  const h=gestes10[this.geste],u=h?clamp(this.gt/this.gd):0,k=h?lisse9(0,h.entre??.16,u)*(1-lisse9(1-(h.sort??.18),1,u)):0;this.gk=k;this.gu=u;if(h){this.vif=h.vif||1;h.fait(this,C,u,k,this.gt)}
 }
 choisir(){
  const vol=this.vol>.4,L=[];for(const k in gestes10){const g=gestes10[k];if(g.appel||!g.poids||vol!==!!(g.vol===true)&&g.vol!==2||this.couche>.5&&!g.couche||(this.sage||this.appui!==null&&!g.perche)&&!g.sage||this.face&&!g.face||g.si&&!g.si(this))continue;const n=this.memoire.lastIndexOf(k),age=n<0?9:this.memoire.length-n;if(age<4||this.paires.has((this.memoire.at(-1)||'')+'>'+k))continue;L.push([k,g.poids*min(1,age/7)*(this.esp.gouts?.[k]??1)])}
  if(!L.length){this.paires.clear();return null}let s=0;for(const q of L)s+=q[1];s*=hasard9();for(const q of L)if((s-=q[1])<=0){const k=q[0];this.paires.add((this.memoire.at(-1)||'')+'>'+k);this.memoire.push(k);if(this.memoire.length>12)this.memoire.shift();return k}return L[0][0]
 }
 regarder(d,C,vite){
  let ly=0,lp=0;const cible=this.regard10||this.vise;if(cible){const dx=cible.x-this.x,dz=cible.z-this.z,L=hypot(dx,dz);ly=angleDiff(atan2(-dx,-dz),this.h);lp=atan2(cible.y-(this.y+(this.F.oeil10??.56)*this.s),max(.35,L));const m=1.25;if(abs(ly)>m+.5){ly=0;lp*=.3}ly=clamp(ly,-m,m);lp=clamp(lp,-.6,.7)}
  else{const q=this.horloge*.31;ly=.5*sin(q*2.1)*sin(q*.83+1.7);lp=.12*sin(q*1.3)}
  const f=this.fige10||0;ly*=1-f;lp*=1-f;if(this.vol>.5&&!cible)ly=clamp(this.tour*.22,-.6,.6)
  this.saccade=(this.saccade??0)-d;if(this.saccade<0||abs(ly-this.lyV)>.3){this.saccade=.35+hasard9(1.1);this.lyV=ly+hasard9(-.05,.05);this.lpV=lp+hasard9(-.03,.03)}
  this.lacet=vers9(this.lacet,this.lyV,6.5,d);this.tangage=vers9(this.tangage,this.lpV,6.5,d);C.teteZ+=this.incline||0
  this.regX=vers9(this.regX,clamp((ly-this.lacet)*.55+(this.oeilX||0),-.27,.27),22,d);this.regY=vers9(this.regY,clamp((lp-this.tangage)*.55+(this.oeilY||0),-.22,.22),22,d);this.oeilX=this.oeilY=0
 }
 respire(d,vite){
  const g=this.geste,k=this.gk,rythme=this.dodo>.4?1.05:1.9+2.8*min(1,vite/4)+this.joie*1.4;this.resp=(this.resp||0)+d*rythme;const r=.5+.5*sin(this.resp);this.souffle=r;this.chaud=vers9(this.chaud,.16+.34*r+.5*this.joie+(this.brule||0),9,d);this.brule=0
  this.clin-=d;if(this.clin<-.15)this.clin=hasard9()<.2?.09:1.4+hasard9(3.6)
  for(const i of [0,1]){if(hasard9()<d*.45)this.oreillesA[i]=hasard9(-.4,.5);if(hasard9()<d*.12)this.cv[i?'ouieD':'ouieG']+=hasard9(3,7)}
  this.balV+=((-this.v*.05-this.tour*.03-this.balance)*120-this.balV*5)*d;this.balance+=this.balV*d
 }
 ailes(d,vite){
  const A=this.air,libre=this.vol,monte=clamp(this.vyL*.9),freine=max(this.freine,this.approche||0),f=A.f*(1+.55*monte+.50*freine+(this.elan10<.7?.55:0)-.16*this.croise)+this.joie*.5;this.ail+=d*f*tau*(libre>.05?1:0);const n=floor(this.ail/tau);if(n!==this.coup9){this.coup9=n;if(libre>.3&&(this.elan10<1.1||freine>.35))this.battement?.()}
  const peut=this.croise>.45&&monte<.25&&freine<.35?1:0;this.plane=vers9(this.plane||0,peut*lisse9(1-A.plane*2,1.02-A.plane,.5+.5*sin(this.horloge*.92+this.phase0)),2.6,d)
  const voulu=this.veut.vol?1:this.posee<.42&&this.vol<.9?1-.35*lisse9(.2,.42,this.posee):0;this.ouvert=vers9(this.ouvert,voulu,voulu>this.ouvert?11:6.5,d);this.batt=vers9(this.batt,libre>.1?(1-.94*this.plane)*(1+.12*monte+.10*freine):0,libre>.1?7:10,d);this.plie=1-this.ouvert
 }
 get phase0(){return this.phi0??=hasard9(tau)}
 marcher(d,vite){
  if(this.vol>.3&&this.haute>.05||this.veut.vol&&this.haute>.09){for(const f of this.pieds){f.x=null;f.u=null}return}
  if(this.veut.vol){for(const f of this.pieds){if(f.x===null)continue;f.u=null;f.y=min(f.y,this.sol(f.x,f.z));f.leve*=Math.exp(-d*30)}if(this.pieds.every(f=>f.x!==null))return}
  const S=this.s,s=max(vite,abs(this.tour)*.16),run=clamp((s-2.7)/.9),trot=clamp((s-1.0)/.5)*(1-run),but=[1-run-trot,trot,run];for(let i=0;i<3;i++)this.allure[i]=vers9(this.allure[i],but[i],7,d)
  const [w,q,g]=this.allure,va=s>.10,long=(w*(.26+.30*s)+q*(.34+.27*s)+g*(.72+.19*s))*S,cad=va?clamp(s/long,.8,4.2):0,portee=min(w*.62+q*.48+g*.34,1.02*cad*.31*S/max(.25,s));this.phase=(this.phase+cad*d)%1;this.cad=cad;this.portee=portee
  const dec=[w*.25+q*.5+g*.50,w*.75+q*1+g*.60,g*.12,w*.5+q*.5],sens=this.v<-.05?-1:1,haut=(w*.045+q*.070+g*.10)*S,cs=cos(this.h),sn=sin(this.h),vx=-sn*this.v+cs*this.vl,vz=-cs*this.v-sn*this.vl;let leves=0;for(const f of this.pieds)if(f.u!==null)leves++
  this.pieds.forEach((f,i)=>{
   const [ox,oz]=this.logis(i),nx=this.x+cs*ox+sn*oz,nz=this.z-sn*ox+cs*oz,ph=((this.phase-dec[i])%1+1)%1,air=(ph-portee)/(1-portee);if(f.x===null){f.x=nx;f.z=nz;f.y=this.sol(nx,nz);f.u=null;f.leve=0}
   if(f.u===null){f.leve*=Math.exp(-d*30);if(va?ph>portee&&air<.8:hypot(f.x-nx,f.z-nz)>.035*S&&leves<2&&this.c['p'+i]<.2){f.u=0;f.de=va?air:0;f.ax=f.x;f.az=f.z;f.ay=f.y;leves++}}
   else{
    const fini=va&&ph<portee;f.u=fini?1:min(1,va?max(f.u,(air-f.de)/(1-f.de)):f.u+d*5.2);const reste=va?(1-ph)/cad:0,devant=fini||!va?0:reste+portee/(2*cad),k=ease(f.u),t1=clamp(this.tour*devant,-.6,.6),c1=cos(this.h+t1),n1=sin(this.h+t1)
    if(!fini){f.x=mix(f.ax,this.x+vx*devant+c1*ox+n1*oz,k);f.z=mix(f.az,this.z+vz*devant-n1*ox+c1*oz,k)}const sol=this.sol(f.x,f.z);f.y=mix(f.ay,sol,k);f.leve=vers9(f.leve,(va?haut:.030*S)*sin(PI*f.u)**.9,45,d);if(f.u>=1){f.u=null;f.y=sol;f.leve*=.2}
   }
  })
 }
 logis(i){const l=this.F.pattes[i],a=this.assis,k=this.couche,S=this.s;let x=l.D.x,z=l.D.z;if(l.av){x*=1-.10*a+.04*k;z+=.018*a-.075*k}else{x*=1+.26*a+.34*k;z+=-.052*a-.030*k}return [(x+this.pose10[i*2])*S,(z+this.pose10[i*2+1])*S]}
 pose(){
  const b=this.b,F=this.F,c=this.c,h=this.horloge,j=this.joie,dodo=this.dodo,cligne=this.clin<0?sin(PI*clamp(-this.clin/.15)):0,las=.07+.20*this.couche*(1-j);for(const [n,i] of [['G',0],['D',1]]){const ferme=clamp(max(cligne,dodo,c['cil'+n])),bas=max(c.sous,ferme*.95,.10,.5*j);b['cil'+n]?.quaternion.setFromAxisAngle(F.axe[i],-1.12*max(ferme,las));b['sous'+n]?.quaternion.setFromAxisAngle(F.axe[i],.62*bas);const s=b['sourcil'+n];if(s){const f=i?1:-1;s.rotation.set(-.30*c.sourcil+.34*max(ferme-.3,0)+.22*las,0,f*(-.42*c.fronce));s.position.copy(this.base[F.id['sourcil'+n]]);s.position.y+=.010*c.sourcil-.006*c.fronce-.010*max(0,ferme-.4);s.position.x+=-f*.004*c.fronce}const m=b['coin'+n];if(m){const f=i?1:-1;m.position.copy(this.base[F.id['coin'+n]]);const r=c.rire+.55*j;m.position.y+=.012*r;m.position.x+=f*.004*r;m.position.z+=.004*r}}
  const u=this.u;u.uRegard.value.set(this.regX,this.regY);u.uSouffle.value=(.0035+.0045*this.souffle)*(1+dodo*.6);u.uOeil.value.y=this.pupille10*(1+.22*j+c.pupille*.45+.05*sin(h*.7));u.uChaleur.value=this.chaud*(1+.9*airs.uGlow.value)
  this.corps10();this.voilure();this.queue10();this.dt=0
 }
 feter(q,d){if(q.joy<=0){q.fete=0;q.tour9=0;return 0}q.fete=(q.fete||0)+d;const g=gestes10[this.geste];if(gestes10.fete&&!g?.appel&&this.vol<.3)this.dire('fete');return 0}
 get serre10(){return this.F.h.levres?-.004:this.F.h.v===2?.095:0}
 get pupille10(){return this.pup??=this.u.uOeil.value.y}
 corps10(){
  const b=this.b,F=this.F,P=F.pattes,c=this.c,S=this.s,[w,q,ga]=this.allure,vite=abs(this.v),vol=this.vol,va=min(1,vite/.8)*(1-vol),T1=tau*this.phase,a=this.assis,cc=this.couche,j=this.joie,A=this.air,rT=F.os[F.id.tronc].rest,rB=F.os[F.id.bassin].rest,Lz=P[2].A.z-P[0].A.z,hanche=P[2].A.y,bas=this.car.assis*(hanche-.098),ph=this.ail/tau
  const assisA=Math.asin(clamp(bas/Lz,-.95,.95))*a,au_sol=vol<.35&&this.pieds[0].x!==null,vit=clamp(this.v/6,0,1),flot=this.batt*vol
  const attitude=vol*(A.cabre*(1-this.croise*1.02)-.06*this.croise+.42*this.freine+clamp(this.vyL*.10,-.22,.20)+.05*sin(tau*(ph-.18))*flot),porte=A.bat*flot*(1-.45*this.croise),bob=-porte*cos(tau*(ph-descente10-.36))
  let penche=assisA*.96+c.tangue+attitude,py=-.012*a+c.haut+c.saut,pz=.030*a+c.avance;this.bob=bob
  py-=cc*(P[0].A.y-this.car.lit);penche+=ga*va*.12*cos(T1-.75)+.015*w*va*sin(2*T1);py+=va*(-.006*w*cos(2*T1)-.014*q*cos(2*T1-2.6)+.040*ga*cos(T1-5.6))+.004*sin(this.resp||0)*(1-va)*(1-vol)+bob
  const fy=this.avantY=vers9(this.avantY??0,au_sol?((this.pieds[0].y+this.pieds[1].y)/2-this.y)/S:0,au_sol?60:16,this.dt),ry=this.arrY=vers9(this.arrY??0,au_sol?((this.pieds[2].y+this.pieds[3].y)/2-this.y)/S:0,au_sol?60:16,this.dt),pente=clamp(atan2(fy-ry,Lz),-.4,.4)*(1-vol);penche+=pente;py+=(fy+ry)/2*(au_sol?1-vol:1-clamp(vol*1.4))
  this.penchee=vers9(this.penchee,vol*clamp(Math.atan(max(.6,vite)*this.tour/9.8)*1.15-this.vl*.10*(1-this.croise*.5),-.85,.85)+(1-vol)*clamp(this.tour*.03*min(1.4,vite/2.5),-.16,.16),6.5,this.dt)
  py+=vol*.55*Lz*max(0,sin(penche))
  const onde=(A.onde||0)*vol,T2=(this.T2||0)+this.dt*tau*(.55+.35*this.croise);this.onde10=onde;this.T2=T2;const roule=c.roule+this.penchee+.012*w*va*sin(T1),pivot=P[0].A,cp=cos(penche),sp=sin(penche),dy=rT.y-pivot.y,dz=rT.z-pivot.z;this.penche10=penche
  b.tronc.position.set(c.cote-roule*.05*(1-vol),pivot.y+py+dy*cp-dz*sp,pivot.z+pz+dy*sp+dz*cp);eul9.set(penche+.10*onde*sin(T2),c.vire+.16*onde*sin(T2*.5),roule,'YXZ');b.tronc.quaternion.setFromEuler(eul9);eul9.order='XYZ'
  const cambre=vol*(.18*(1-this.croise)-.05*this.croise-.10*c.train*(1-this.croise)+.06*sin(tau*(ph-.30))*flot);b.bassin.rotation.set(-ga*va*.26*cos(T1-.35)+assisA*.10-.12*cc+c.croupe-cambre,clamp(-this.tour*.05,-.2,.2)+c.hanche-.38*this.dodo*(this.sens||1),w*va*.05*sin(T1)+cc*.10*(this.sens||1)+c.dehanche);if(onde){b.bassin.rotation.x-=.22*onde*sin(T2-.9);b.bassin.rotation.y-=.26*onde*sin(T2*.5-.8)}
  const rend=penche*(1-.12*vol),by=this.lacet,bp=this.tangage,hoche=va*(.05*w*sin(2*T1+.6)+.05*q*sin(2*T1)+.10*ga*sin(T1+.4)),dort=this.dodo,file=vol*this.croise,deux=!!b.cou2,n1=deux?.55:1,n2=deux?.45:0
  const sens=this.sens||1,nx=-rend*.52-hoche*.6+bp*.40-.12*a+.10*cc*(1-dort)-1.16*dort+.012*sin(this.resp||0)*dort+c.cou-.40*file+vol*.10*(1-this.croise),ny=by*.42*(1-dort)+c.couY+.62*dort*sens,nz=c.couZ-roule*.40*vol+.34*dort*sens
  this.tourne('cou',nx*n1-(deux?.10*file:0),ny*n1,nz*n1);if(deux)this.tourne('cou2',nx*n2+.10*file,ny*n2,nz*n2);b.cou.position.copy(this.base[F.id.cou]);b.cou.position.y-=bob*.55*cp;b.cou.position.z-=-bob*.55*sp
  this.tourne('tete',-rend*.48+hoche*.5+bp*.60+.10*a+.60*dort+c.tete+.40*file-vol*.10*(1-this.croise)+.02*sin(this.horloge*1.1)*(1-va),by*.58*(1-dort)+c.teteY+.62*dort*sens,c.teteZ-roule*.52*vol+.20*dort*sens);const tn=b.tete.parent===b.cou?'cou':'cou2';b.tete.position.copy(this.base[F.id.tete]);b.tete.position.y-=bob*.42
  this.tourne('machoire',-.62*c.gueule+this.serre10*(1-clamp(c.gueule*5)));if(b.langue){const L=c.langue;b.langue.position.copy(this.base[F.id.langue]);b.langue.position.z-=.030*L;b.langue.position.y-=.004*L;b.langue.rotation.set(-.38*L+.10*L*sin(this.horloge*11),0,0);b.langue.scale.setScalar(.55+.45*L)}
  for(const [i,n,f] of [[0,'G',-1],[1,'D',1]]){const e=c['ouie'+n],vent=vol*(.18+.55*this.croise+.05*sin(this.horloge*23+i));this.tourne('oreille'+n,.10*vol*this.croise,f*(-.12+.62*e-vent),f*(.16*e-.05*vent));if(b['bout'+n])this.tourne('bout'+n,0,f*(.30*e-.5*vent),0)}
  if(b.medaille)b.medaille.rotation.set(clamp(this.balance*2.2-(rend+b.cou.rotation.x)*.55*(1-vol)+vol*.25*this.croise,-.9,.9),0,.05*sin(this.horloge*2.3)-roule*.4)
  for(let i=0;i<4;i++)this.membre(i,P[i],penche,bob)
 }
 moelleux(f,k,q){const p=f[k]??=q.clone(),a=p.angleTo(q),m=50*this.dt;if(m>0&&a>m&&!this.chaineVide)q.copy(p.slerp(q,m/a));else p.copy(q)}
 membre(i,l,penche,bob){
  const b=this.b,F=this.F,f=this.pieds[i],S=this.s,c=this.c,[w,q,ga]=this.allure,av=l.av,rT=F.os[F.id.tronc].rest,rB=F.os[F.id.bassin].rest,L=(l.l1+l.l2),e=L/.21,x=l.f,vol=this.vol
  q0.copy(b.tronc.quaternion);v0.copy(l.A).sub(rT).applyQuaternion(q0).add(b.tronc.position);if(!av){v0.copy(rB).sub(rT).applyQuaternion(q0).add(b.tronc.position);q0.multiply(b.bassin.quaternion);v0.add(v1.copy(l.A).sub(rB).applyQuaternion(q0))}
  const T1=clamp(c.train),fi=clamp(c.fente),so=clamp(this.approche||0),sw=.020*sin(this.ail-1.3-(av?0:.8))*this.batt*vol,g=clamp(-this.acc*.010,-.06,.06);let lx,ly,lz,lp
  if(av){lx=mix(-.004,mix(-.012,-.010,fi),T1);ly=mix(-.200,mix(-.098,-.112,fi),T1);lz=mix(-.030,mix(-.060,-.046,fi),T1);lp=mix(-.35,mix(-1.15,-1.75,fi),T1);lz=mix(lz,-.085,so);ly=mix(ly,-.205,so);lp=mix(lp,.42,so)}
  else{lx=mix(.012,mix(.014,.012,fi),T1);ly=mix(-.190,mix(-.112,-.118,fi),T1);lz=mix(.020,mix(-.034,.136,fi),T1);lp=mix(-.45,mix(-.80,-2.35,fi),T1);lz=mix(lz,-.105,so);ly=mix(ly,-.185,so);lp=mix(lp,.50,so)}
  v1.set(x*(lx*e)+(l.D.x-l.A.x)*.55,ly*e+sw*.7-bob*.35,lz*e+sw-g);v1.applyQuaternion(q0).add(v0);let plie=lp+penche*(av?1:.9)+sw*3
  let tx=v1.x,ty=v1.y,tz=v1.z;if(f.x!==null){const dx=f.x-this.x,dz=f.z-this.z,cs=cos(this.h),sn=sin(this.h);tx=(cs*dx-sn*dz)/S;tz=(sn*dx+cs*dz)/S;ty=(f.y-this.y)/S+l.D.y+f.leve/S+c.saut;let p=0
   if(f.u!==null)p=-(w*.7+q*.95+ga*1.15)*sin(PI*min(1,f.u*1.1))*(f.u<.9?1:0);else if(this.v>.2){const [,oz]=this.logis(i),arr=clamp((tz-oz/S-.02)/.10);p=-.55*arr*(1-this.assis);ty+=.012*arr}
   if(!av){p+=.66*max(this.assis,this.couche);ty+=.027*max(this.assis,this.couche)}else if(this.couche>.01){p+=.42*this.couche;ty+=.017*this.couche}
   if(c.saut>.01)p-=min(.9,c.saut*9);plie=p}
  const k=clamp(c['p'+i]);if(k>.003){v2.set(x*c['x'+i],c['y'+i],c['z'+i]).multiplyScalar(e).applyQuaternion(q0).add(v0);tx=mix(tx,v2.x,k);ty=mix(ty,v2.y,k);tz=mix(tz,v2.z,k);plie=mix(plie,c['r'+i]+penche,k)}
  const enlair=f.x===null;if(f.air!==enlair){if(f.air!==undefined&&!this.chaineVide){f.tr=1;f.qx=f.px;f.qy=f.py;f.qz=f.pz;f.qp=f.pp}f.air=enlair}
  if(f.tr>0){f.tr=max(0,f.tr-this.dt/(enlair?.24:.15));const e1=ease(f.tr);tx=mix(tx,f.qx,e1);ty=mix(ty,f.qy,e1);tz=mix(tz,f.qz,e1);plie=mix(plie,f.qp,e1)}f.px=tx;f.py=ty;f.pz=tz;f.pp=plie
  const libre=f.libre=vers9(f.libre??(enlair?1:0),enlair?1:0,14,this.dt),lib=max(libre,k),cr=cos(plie),sr=sin(plie),ry=l.C.y-l.D.y,rz=l.C.z-l.D.z;v3.set(tx+l.C.x-l.D.x,ty+ry*cr-rz*sr,tz+ry*sr+rz*cr);v2.copy(v3).sub(v0);let D=v2.length()
  if(D<.34*L)v2.y-=.34*L-D;D=clamp(D,max(abs(l.l1-l.l2)+.012,.06*L),L*.997);v2.setLength(D);v3.copy(v0).add(v2);v2.divideScalar(D)
  const g9=av?1:-1,coude=(o,v,large,haut)=>{const t9=max(.45,haut*g9*v.z-v.y);return o.set(x*large,g9*v.z*t9,-g9*v.y*t9)};coude(v4,v2,av?.22:.42,av?-.10:.15);if(lib>.01)v4.lerp(coude(v5,v1.copy(v2).applyQuaternion(q2.copy(q0).invert()),av?.42:.46,av?-.25:mix(.10,-.35,fi*vol)).applyQuaternion(q0),lib);v4.addScaledVector(v2,-v4.dot(v2)).normalize()
  const ca=clamp((l.l1*l.l1+D*D-l.l2*l.l2)/(2*l.l1*D),-1,1),sa=sqrt(1-ca*ca);v5.copy(v2).multiplyScalar(ca*l.l1).addScaledVector(v4,sa*l.l1);v1.copy(v0).add(v5);v3.sub(v1);v4.crossVectors(v5,v3)
  this.moelleux(f,'os1',q1.copy(cadre9(v5,v4)).multiply(l.i1));b[l.noms[0]].quaternion.copy(q2.copy(q0).invert()).multiply(q1);this.moelleux(f,'os2',q0.copy(cadre9(v3,v4)).multiply(l.i2));b[l.noms[1]].quaternion.copy(q1.invert()).multiply(q0);eul9.set(plie,0,lib*this.penchee*.6);q1.setFromEuler(eul9);b[l.noms[2]].quaternion.copy(q0.invert()).multiply(q1)
  const o=b['orteils'+(av?'A':'P')+(x<0?'G':'D')];if(o)o.rotation.x=c['o'+i]+(f.x===null?mix(.55,-.75,clamp(T1-so*1.4)):f.u!==null?.35*sin(PI*f.u):0)
 }
 voilure(){
  const b=this.b,p=this.F.pli,c=this.c,A=this.air,ph=this.ail/tau,B=this.batt,vol=this.vol,cr=this.croise,ouv=this.ouvert,plane=this.plane*vol,tr=this.horloge,s=battue10(ph),haut=A.ample*mix(1,.66,cr),pos=poussee10(ph)
  this.u.uGonfle.value=vol*(.034*pos*B+.016*plane*(1+.25*sin(tr*17)))+.0025*sin(tr*2.1)
  for(const [f,n] of [[-1,'G'],[1,'D']]){
   const couv=this.dodo*(f===-(this.sens||1)?.34:0),o=clamp(max(ouv,c['ouvre'+n],couv)),w1=ease(o),k=1-w1,asy=clamp(this.penchee*f,-.6,.6)*vol,rem=remontee10(ph-.02)*B*(.55+.25*cr)*vol
   const lever=(haut*s*B+A.dièdre*(1-.4*cr)+.16*plane+.05*sin(tr*1.9)*plane+.34*asy)*vol+c['leve'+n]+(1-vol)*.13*w1-couv*.9,avant=(-.30*(1-.72*cr)*s*B+.16*this.freine-.26*cr)*vol+c['avant'+n],tord=vol*(mix(-1.02,-1.30,cr)+.26*pos*B+.34*this.freine-.12*asy)+c['tord'+n],vt=c['voute'+n]
   const mets=(nom,q,rx,ry,rz)=>{const o1=b[nom+n];if(!o1)return;o1.quaternion.slerpQuaternions(id9,p[nom+n]||id9,clamp(q,0,1.06));if(rx||ry||rz){eul9.set(rx,f*ry,f*rz,'ZYX');o1.quaternion.premultiply(q1.setFromEuler(eul9));eul9.order='XYZ'}}
   this.u.uPlis?.value.setComponent(f<0?0:1,k);mets('aile',k,tord*w1,avant*w1+.30*vt,lever*w1+(.10*sin(PI*k)+k*max(0,-c.roule*f-.7)*.8)*(1-vol)+(k>.5?.03*this.souffle:0));const r2=battue10(ph-.075),r3=battue10(ph-.15),r4=battue10(ph-.22)
   mets('availe',k+w1*rem*.62,0,(.10*rem+max(0,c['avant'+n]-.6)*1.05)*w1+1.06*vt,(r2-s)*haut*.55*B*w1*vol+.05*plane);const ecart=c.doigts*.10-.06*plane
   for(let i=1;i<=this.nd;i++){const u=(i-1)/max(1,this.nd-1);mets('doigt'+i,k+w1*rem*(.40-.12*u),0,(ecart-.05*pos*B*vol)*(1-2*u)+(.46-.20*u)*vt,(r3-r2)*haut*(.80-.30*u)*B*w1*vol+c.doigts*.10*(1-u));mets('phal'+i,k+w1*rem*.12,0,0,(r4-r3)*haut*(1.0-.35*u)*B*w1*vol-.05*w1*plane)}
  }
  this.tendre()
 }
 tendre(){
  const b=this.b,F=this.F,rT=F.os[F.id.tronc].rest,rB=F.os[F.id.bassin].rest
  for(const z of F.voile10||[]){v0.copy(z.H).sub(rB).applyQuaternion(b.bassin.quaternion).add(b.bassin.position).lerp(v1.copy(z.H).sub(rT),1-z.q);v3.copy(z.bout);for(const n of z.chaine)v3.applyQuaternion(b[n].quaternion).add(b[n].position);const A=b['aile'+z.L];v2.copy(b['availe'+z.L].position).applyQuaternion(A.quaternion).add(A.position).sub(v0);v3.sub(v0);b['voile'+z.L].matrix.makeBasis(v2,v3,v4.crossVectors(v2,v3).normalize()).multiply(z.inverse).setPosition(v0)}
 }
 sous10(i){const G=this.garde10,N=this.nq;return this.F.dessous10?max(G[i],G[min(N-1,i+1)]*.9):.052-.036*(i+1)/N}
 queue10(){
  const N=this.nq,F=this.F,b=this.b,c=this.c,S=this.s,Q=this.car.queue,a=this.assis,cc=this.couche,vol=this.vol,cr=this.croise,j=this.joie,h=this.horloge,X=this.noeuds,Y=this.vises,O=this.passe,G=this.garde10??=[...(F.dessous10||[])],ph=this.ail/tau,run=clamp((abs(this.v)-1.6)/2)*(1-vol)
  const en=(this.car.enroule*max(a*.85,cc)+.66*this.dodo)*(this.sens||1)*(1-vol),pas=this.batP=(this.batP??this.phase0)+this.dt*mix(c.batF,8,j)*1.05,batte=(.15+.05*cr*vol+.30*j+c.bat)*(1-.55*abs(en)),debout=1-max(a,cc,run*.999,vol)
  this.m.updateWorldMatrix(true,false);this.m.getWorldQuaternion(qM10);q1.copy(b.tronc.quaternion).multiply(b.bassin.quaternion);const rT=F.os[F.id.tronc].rest,rB=F.os[F.id.bassin].rest,r1=F.os[F.id.queue1].rest
  v0.copy(rB).sub(rT).applyQuaternion(b.tronc.quaternion).add(b.tronc.position).add(v1.copy(r1).sub(rB).applyQuaternion(q1)).applyMatrix4(this.m.matrixWorld);q0.copy(qM10).multiply(q1);const rend=this.penche10+b.bassin.rotation.x
  Y[0].copy(v0);q2.copy(q0);const fin=5/N,ras=abs(this.y-this.support())<.6*S||this.appui!==null?this.support():-1e9;let ax=v4.set(0,0,1).applyQuaternion(qM10).x,az=v4.z
  for(let i=0;i<N;i++){const s=i/(N-1),z=s*4,lit=m=>{const u=min(3,z),e=floor(u),k=u-e;return (Q[m][e]||0)*(1-k)+(Q[m][min(3,e+1)]||0)*k},lag=pas-s*3.1
   let rx=(lit(0)*debout+lit(1)*a+lit(2)*cc*(1-a)+lit(3)*run*(1-max(a,cc)))*fin,ry=batte*sin(lag)*(i?.55+.55*s:.8)*fin+en*(i?.66:.4)*fin+c.boucle*(.5+.9*s)*fin+(i?0:c.queueY)
   if(!i)rx-=rend*(1-vol)*(.96-.30*run*(1-a))+vol*(rend*.62+.16*(1-cr)-.10*cr);else rx+=vol*((.15*(1-cr)-.02*cr)*(1-1.7*s)+.07*sin(tau*(ph-.25-s*.34))*this.batt)*fin
   rx+=(i?c.crosse*(.4+1.1*s)*fin:c.queueX)+.04*sin(h*2.2-i*.75)*(1-vol);if(vol>.01){ry+=vol*(-clamp(this.tour*.11,-.45,.45)*(.6+.5*s)*fin);if(this.onde10){rx+=.24*this.onde10*sin(this.T2-1.6-s*3.6)*fin;ry+=.30*this.onde10*sin(this.T2*.5-1.4-s*3.2)*fin}}
   eul9.set(rx,ry,0);q2.multiply(q3.setFromEuler(eul9));v1.copy(this.maillons[i]).applyQuaternion(q2)
   if(ras>-1e8){const l=v1.length(),bas=(ras-Y[i].y)/S+this.sous10(i);if(v1.y<bas){const y=clamp(bas,-l*.95,l*.95);let hx=v1.x,hz=v1.z;const dos=hx*ax+hz*az<0;if(dos||hypot(hx,hz)<l*.4){hx=(dos?0:hx)+ax*l;hz=(dos?0:hz)+az*l}const e=sqrt(l*l-y*y)/(hypot(hx,hz)||1);v2.set(hx*e,y,hz*e);q2.premultiply(q3.setFromUnitVectors(v3.copy(v1).normalize(),v4.copy(v2).normalize()));v1.copy(v2)}}
   const plat=hypot(v1.x,v1.z);if(plat>1e-3){ax=v1.x/plat;az=v1.z/plat}Y[i+1].copy(v1).multiplyScalar(S).add(Y[i])}
  let d=this.dt;this.pasQ=d;if(this.chaineVide||d<=0){for(let i=0;i<=N;i++){X[i].copy(Y[i]);O[i].copy(Y[i])}this.chaineVide=false}
  else{const n=max(1,Math.ceil(d/.017)),e=d/n;for(let k=0;k<n;k++){const u=(k+1)/n;for(let i=N;i>0;i--){const s=i/N,amorti=Math.exp(-e*(5.5-2.2*s)),rappel=1-Math.exp(-e*mix(26,8.5,s)*(1-.25*vol));v1.copy(X[i]).sub(O[i]).multiplyScalar(amorti);O[i].copy(X[i]);X[i].add(v1);X[i].y-=1.6*e*e*S;X[i].addScaledVector(v2.copy(Y[i]).sub(X[i]),rappel)}
    O[0].copy(X[0]);X[0].lerp(Y[0],1/(n-k));for(let i=0;i<N;i++){
     const l0=this.maillons[i].length()*S;v1.copy(X[i+1]).sub(X[i]).normalize();if(!i)v3.copy(Y[1]).sub(Y[0]).normalize();const a=v1.dot(v3),lim=i?.62:.45
     if(a<lim){v1.addScaledVector(v3,-a);if(v1.lengthSq()<1e-6)v1.copy(Y[i+1]).sub(Y[i]).addScaledVector(v3,-v4.copy(Y[i+1]).sub(Y[i]).dot(v3));v1.normalize().multiplyScalar(sqrt(1-lim*lim)).addScaledVector(v3,lim);O[i+1].lerp(v4.copy(X[i]).addScaledVector(v1,l0),.6)}
     X[i+1].copy(X[i]).addScaledVector(v1,l0);if(ras>-1e8){const r=ras+this.sous10(i)*S;if(X[i+1].y<r){const y=clamp(r-X[i].y,-l0*.98,l0*.98);let hx=v1.x,hz=v1.z;if(hypot(hx,hz)<.35||hx*v3.x+hz*v3.z<0){hx=Y[i+1].x-Y[i].x;hz=Y[i+1].z-Y[i].z}const e=sqrt(l0*l0-y*y)/(hypot(hx,hz)||1e-6);X[i+1].set(X[i].x+hx*e,X[i].y+y,X[i].z+hz*e);O[i+1].lerp(X[i+1],.5)}}
     v3.copy(X[i+1]).sub(X[i]).normalize()}}}
  q2.copy(q0);for(let i=0;i<N;i++){v1.copy(X[i+1]).sub(X[i]).normalize().applyQuaternion(q3.copy(q2).invert());v2.copy(this.maillons[i]).normalize();const o=b['queue'+(i+1)];o.quaternion.setFromUnitVectors(v2,v1);q2.multiply(o.quaternion);if(F.dessous10){const u=1-2*(q2.x*q2.x+q2.z*q2.z);G[i]=vers9(G[i],(u>0?F.dessous10[i]*u:-F.dessus10[i]*u)+F.large10[i]*abs(2*(q2.x*q2.y+q2.w*q2.z)),16,this.pasQ||.016)}}
 }
}
const gestes10={}
//@@ caprices.js
'use strict'
{
const G=gestes10,L=lisse9,W=cloche10,pas2=x=>x-floor(x)
const leve=(C,i,k,x,y,z,r=-1)=>{C['p'+i]=max(C['p'+i],k);C['x'+i]=x;C['y'+i]=y;C['z'+i]=z;C['r'+i]=r}
const ailes=(C,o,l,a=0,t=0)=>{C.ouvreG=C.ouvreD=o;C.leveG=C.leveD=l;C.avantG=C.avantD=a;C.tordG=C.tordD=t}
const ferme=(C,k)=>{C.cilG=max(C.cilG,k);C.cilD=max(C.cilD,k)},oreilles=(C,v)=>{C.ouieG=C.ouieD=v},cotes=B=>B.cote<0?['G','D']:['D','G']
G.etire={d:[2.9,3.5],poids:1.1,fait(B,C,u,k,s){
 const a=W(.02,.24,.46,.58,u),b=W(.54,.70,.84,.97,u),t1=sin(s*31)*.02*a;C.haut-=.085*a-.012*b;C.tangue+=-.36*a+.13*b;C.croupe+=.30*a+.20*b;C.cou+=.34*a+.12*b;C.tete+=.34*a-.05*b;C.gueule=.72*W(.12,.26,.40,.52,u);C.langue=.6*W(.16,.28,.38,.48,u);ferme(C,.95*a+.4*b)
 B.pose10[1]=B.pose10[3]=-.095*a;B.pose10[5]=.05*b;B.pose10[7]=-.02*b;ailes(C,.95*a,(.34+t1*3)*a,-.58*a);C.doigts=.9*a+t1*8;C.crosse=.22*a-.05*b;C.queueX+=.25*a;oreilles(C,-.5*a+.2);C.rire=.8*b}}
G.eternue={d:[2.3,2.8],poids:.9,face:1,sage:1,couche:1,perche:1,entre:.05,sort:.1,vif:1.25,fait(B,C,u,k,s){
 const a=L(.03,.46,u)*(1-L(.50,.53,u)),h=.5+.5*sin(s*13),p=W(.50,.535,.60,.70,u),apres=W(.66,.74,.90,.99,u);C.tangue+=.10*a*h-.10*p;C.cou+=(.18+.08*h)*a-.52*p;C.tete+=(.20+.10*h)*a-.50*p;C.gueule=(.10+.24*h)*a+.95*p;C.sourcil=.7*a-.5*p+1*apres;C.fronce=.6*p;ferme(C,.62*a+1.1*p);oreilles(C,-.4*a-.8*p+.9*apres);ailes(C,.12*a+.62*p,.2*p)
 C.avance+=.045*p;C.haut-=.02*p;C.queueX+=.5*p;C.pupille=1*apres;B.brule=.8*max(a*h,p);if(apres>.1){B.fige10=apres;B.oeilX=.0;B.oeilY=-.20;C.tete-=.10*apres;C.teteZ+=.18*B.cote*apres}if(u>.525&&!B.fait){B.fait=1;B.cv.saut+=.55;B.cv.haut-=.4;B.souffle10?.('eternue')}}}
G.gratte={d:[2.0,2.7],poids:1,face:0,si:B=>B.assis>.6,fait(B,C,u,k,s){const i=B.cote<0?2:3,t1=sin(s*34);leve(C,i,k,.075,.150+.020*t1,-.155+.022*t1,-.3);C.roule+=-B.cote*.16*k;C.couZ+=B.cote*.36*k;C.teteZ+=B.cote*.34*k;C.couY-=B.cote*.22*k;C.cou-=.12*k;C['cil'+cotes(B)[0]]=1*k;C['cil'+cotes(B)[1]]=.45*k;C.rire=.9*k;C.gueule=.10*k;C['ouie'+cotes(B)[0]]=-.5*k+.3*t1*k;C.teteY+=.03*t1*k;C.bat=.2*k;C.dehanche+=.05*t1*k}}
G.toilette={d:[3.2,4.2],poids:.9,face:0,couche:1,si:B=>B.assis>.5||B.couche>.5,fait(B,C,u,k,s){const i=B.cote<0?0:1,q=L(.42,.52,u),r=sin(s*8.4);leve(C,i,k,mix(-.040,.010+.010*r,q),mix(.045+.012*r,.120+.030*r,q),mix(-.140,-.150,q),mix(-1.5,-1.9,q));C.cou-=.30*k*(1-q*.4);C.tete-=.22*k-.10*r*k*q;C.teteZ+=B.cote*(.10+.24*q)*k;C.teteY-=B.cote*.10*k;C.langue=k*(1-q)*(.6+.4*r);C.gueule=.26*k*(1-q);ferme(C,k*(.55+.45*q));C.rire=.5*k;C['ouie'+cotes(B)[0]]=-.6*k*q*(.5+.5*r)}}
G.papillon={d:[7.2,8.4],poids:.75,sort:.05,bouge:1,si:B=>!B.sage&&B.appui===null&&!B.dodo&&!(typeof roomNow==='object'&&roomNow),debut(B){B.pap10={x:0,y:0,z:0,k:0,a:hasard9(tau)}},fin(B){B.regard10=null;if(B.pap10)B.pap10.k=0;B.pap10=null},fait(B,C,u,k,s){
 const P=B.pap10;if(!P)return;const S=B.s,sn=sin(B.h),cs=cos(B.h),nez=B.nez10?.(v0)||v0.set(B.x-sn*.5*S,B.y+.55*S,B.z-cs*.5*S),pose=W(.70,.755,.90,.925,u),part=L(.915,1,u),w=s*1.9+P.a,r=.62-.20*L(.3,.5,u),lx=sin(w)*.34+.14*sin(w*2.3),ly=.60+.16*sin(w*1.7)+.05*sin(s*9)-.10*L(.35,.5,u)+.35*W(.55,.60,.66,.74,u)+1.1*part,lz=-r-.10*cos(w*1.4)-.9*part
 let X=B.x+(cs*lx+sn*lz)*S,Y=B.y+ly*S,Z=B.z+(-sn*lx+cs*lz)*S;P.x=mix(X,nez.x,pose);P.y=mix(Y,nez.y+.012*S,pose);P.z=mix(Z,nez.z,pose);P.k=L(0,.06,u)*(1-L(.965,1,u));P.pose=pose;B.regard10=P;B.papillon10?.(P)
 const guet=W(.30,.40,.52,.555,u),bond=W(.545,.57,.62,.66,u),perdu=W(.63,.67,.71,.76,u);C.pupille=.9*(1-pose)*L(.02,.1,u);C.sourcil=.5*L(0,.1,u);oreilles(C,.75);C.haut-=.070*guet-.02*pose;C.tangue-=.14*guet-.30*bond;C.croupe+=.24*guet;C.dehanche+=.20*sin(s*17)*guet;C.bat+=.55*guet;C.cou-=.12*guet;C.pz=-.34*L(.545,.60,u)*(1-L(.93,1,u));if(u>.548&&!B.fait){B.fait=1;B.cv.saut+=2.5}
 leve(C,0,bond,.0,.02,-.17,-.3);leve(C,1,bond,.0,.05,-.16,-.3);C.gueule=.55*bond;ailes(C,.75*bond,.6*bond,.2*bond);C.teteY+=.75*B.cote*sin(PI*2*L(.64,.76,u))*perdu*.8;if(pose>.02){B.fige10=pose;B.oeilX=0;B.oeilY=-.24*pose;C.tete+=.06*pose;C.sourcil=1.1*pose;C.pupille=-.35*pose;C.teteZ+=.05*sin(s*3)*pose;C.rire=.6*pose}C.ouieG+=.5*pose*(u>.86?sin(s*40):0)}}
G.queue={d:[4.6,5.6],poids:.8,bouge:1,sort:.12,si:B=>!B.sage&&B.appui===null&&!B.dodo&&B.couche<.3,debut(B){B.tours10=hasard9()<.35?3:2;B.tourne10=true},fin(B){B.tourne10=false;const n=Math.round(B.c.cap/tau)*tau;B.c.cap-=n;B.m.rotation.y-=n},fait(B,C,u,k,s){
 const c=B.cote,voit=W(.02,.10,.22,.28,u),court=W(.20,.28,.62,.70,u),ivre=W(.64,.70,.92,1,u);C.couY+=c*(.75*voit+.50*court);C.teteY+=c*(.85*voit+.62*court);C.pupille=.9*(voit+court);oreilles(C,.8*voit-.3*court);C.boucle=c*(.40*voit+.62*court);C.bat=.5*voit;C.vire+=c*.16*court;C.roule+=c*.12*court;C.gueule=.45*court;C.rire=.8*court;C.cap=c*tau*B.tours10*L(.22,.70,u)
 C.teteZ+=.34*sin(s*4.2)*ivre;C.cou-=.10*ivre;C.roule+=.09*sin(s*4.2-.8)*ivre;C.cilG=C.cilD=.42*ivre;B.oeilX=.22*sin(s*9)*ivre;B.oeilY=.18*cos(s*9)*ivre;C.pupille-=.4*ivre;C.langue=.5*ivre;C.gueule=max(C.gueule,.16*ivre);C.haut-=.03*ivre}}
G.penche={d:[2.2,3.0],poids:1.2,face:1,sage:1,couche:1,perche:1,fait(B,C,u,k,s){const q=1-2*L(.46,.56,u),e=B.cote*q*k;C.teteZ+=.46*e;C.couZ+=.16*e;C.ouieG=.35+.45*e;C.ouieD=.35-.45*e;C.sourcil=.7*k;C.pupille=.5*k;C.cou+=.05*k;C.avance-=.02*k;if(abs(u-.47)<.03)ferme(C,1)}}
G.anneau={d:[3.0,3.6],poids:1.15,face:1,sage:1,couche:1,perche:1,fait(B,C,u,k,s){const a=W(.02,.24,.30,.36,u),p=W(.32,.38,.52,.62,u),v=W(.56,.66,.88,1,u);C.tangue+=.08*a-.03*p;C.cou+=.16*a-.12*p+.10*v;C.tete+=.14*a+.04*p+.18*v;C.gueule=.10*a+.46*p;C.rire=.9*v;C.sourcil=.4*a+.8*v;C.pupille=.7*v;oreilles(C,-.2*a+.7*v);B.brule=.75*(a*.6+p);if(u>.37&&!B.fait){B.fait=1;B.souffle10?.('souffle')}if(u>.50&&B.fait===1){B.fait=2;B.souffle10?.('suite')}C.bat=.35*v}}
G.cache={d:[4.6,5.8],poids:.8,face:1,couche:1,entre:.10,fait(B,C,u,k,s){
 const a=W(.03,.15,.76,.83,u),oeil=W(.34,.42,.56,.62,u),ha=W(.80,.86,.94,1,u),[p,q]=cotes(B);C.haut-=.045*a;C.tangue-=.10*a;C.avance+=.045*a;C.cou-=.46*a-.14*oeil;C.tete-=.26*a-.16*oeil;C.ouvreG=C.ouvreD=1*a+.8*ha;C.vouteG=C.vouteD=a;C['voute'+p]-=.50*oeil;C.leveG=C.leveD=-.12*a+.55*ha;C['leve'+p]+=.16*oeil;C.tordG=C.tordD=.10*a;C.doigts=.5*a;C.teteY+=B.cote*.26*oeil;C.teteZ+=B.cote*.18*oeil;ferme(C,.9*a*(1-oeil));C.pupille=.8*oeil+.4*ha;C.sourcil=.9*oeil+.6*ha;oreilles(C,-.6*a+.5*oeil+.9*ha);C.boucle=B.cote*.4*a;C.gueule=.5*ha;C.rire=.5*oeil+1*ha;C.tangue+=.16*ha;C.dehanche+=.03*sin(s*21)*a*(1-oeil);if(u>.81&&!B.fait){B.fait=1;B.cv.saut+=1.0}}}
G.baille={d:[2.4,3.0],poids:1,face:1,sage:1,couche:1,perche:1,fait(B,C,u,k,s){const a=W(.06,.34,.56,.74,u),z=W(.78,.82,.92,.98,u);C.cou+=.20*a;C.tete+=.22*a;C.gueule=1.05*a+.16*z*(.5+.5*sin(s*22));C.langue=.95*W(.18,.40,.54,.68,u);ferme(C,1.05*a+.35*z);oreilles(C,-.65*a+.2);C.sourcil=.5*a;C.tangue+=.05*a;C.roule+=.03*B.cote*a;ailes(C,.10*a,.05*a);C.rire=.5*z}}
G.ailes={d:[2.6,3.3],poids:.9,face:1,fait(B,C,u,k,s){const a=W(.04,.20,.52,.70,u),b=W(.04,.20,.64,.84,u),[p,q]=cotes(B),t1=sin(s*24)*W(.22,.28,.40,.48,u);C['ouvre'+p]=a;C['ouvre'+q]=b;C['leve'+p]=(.62+.16*t1)*a;C['leve'+q]=(.62-.16*t1)*b;C.avantG=C.avantD=-.25*max(a,b);C.doigts=.9*max(a,b);C.tangue+=.10*max(a,b);C.cou+=.10*b;C.teteY+=(B.cote>0?-1:1)*.30*W(.50,.60,.70,.80,u);C.haut+=.012*a;C.roule+=.02*t1;oreilles(C,.3*b);ferme(C,.5*W(.22,.28,.40,.48,u))}}
G.grand={d:[3.0,3.7],poids:.7,face:1,si:B=>!B.sage&&B.couche<.3,fait(B,C,u,k,s){const a=W(.05,.22,.60,.76,u),r=W(.26,.33,.50,.60,u),f=W(.66,.74,.90,1,u);C.tangue+=.62*a;C.haut+=.012*a;C.croupe-=.10*a;C.cou+=-.20*a+.22*r;C.tete+=-.24*a+.26*r;C.gueule=.95*r;C.fronce=.9*a;C.sourcil=-.3*a+.6*f;leve(C,0,a,.030,-.085,-.115,-.4);leve(C,1,a,.030,-.085,-.115,-.4);C.o0=C.o1=.5*a;ailes(C,1.0*a,.78*a+.05*sin(s*30)*r,-.10*a);C.doigts=1*a;C.queueX+=.55*a;C.crosse=.25*a;oreilles(C,1.1*a);B.brule=.9*r;if(u>.31&&!B.fait){B.fait=1;B.souffle10?.('rugit');B.cri10?.('petit')}C.rire=1*f;C.teteZ+=.14*B.cote*f;C.pupille=.5*f}}
G.roule={d:[4.2,5.4],poids:.6,entre:.08,si:B=>!B.sage&&!B.face&&B.appui===null&&B.assis<.4&&!B.dodo,fait(B,C,u,k,s){const a=W(.06,.24,.74,.92,u),g=sin(s*6.5)*W(.24,.32,.66,.76,u),c=B.cote;C.haut-=.098*a+.02*W(.02,.10,.18,.30,u);C.roule+=c*1.98*a+.20*g;C.vire+=.12*g;C.tangue+=.06*a;C.cou+=.02*a;C.couZ-=c*.62*a;C.teteZ-=c*.74*a+.12*g;C.couY+=c*.18*a;C.tete-=.05*a;C.teteY+=.14*g;for(let i=0;i<4;i++)leve(C,i,L(.04,.14,u)*(1-L(.86,.96,u)),.020,i<2?-.125-.02*sin(s*9+i*2):-.135-.02*sin(s*8+i*2),i<2?-.050:-.020,-1.0);const [p]=cotes(B);C['ouvre'+p]=.72*a;C['leve'+p]=(-.35+.10*g)*a;C.rire=1*k;C.gueule=.35*W(.26,.34,.66,.74,u);C.langue=.5*W(.26,.34,.66,.74,u);ferme(C,.55*W(.30,.38,.60,.70,u));C.bat=.8*a;oreilles(C,.3*a)}}
G.tresor={d:[5.4,6.4],poids:.55,bouge:1,si:B=>!B.sage&&B.appui===null&&!B.dodo&&!B.face,debut(B){B.or10={k:0}},fin(B){if(B.or10)B.or10.k=0;B.or10=null;B.regard10=null},fait(B,C,u,k,s){const O=B.or10;if(!O)return;const S=B.s,sn=sin(B.h),cs=cos(B.h),i=B.cote<0?0:1,j=1-i,tape=W(.20,.23,.25,.30,u)+W(.36,.39,.41,.46,u),lx=B.cote*(.06+.05*sin(s*1.5)*(1-L(.55,.62,u))),lz=-.30-.05*L(.21,.3,u);O.x=B.x+(cs*lx+sn*lz)*S;O.z=B.z+(-sn*lx+cs*lz)*S;O.y=B.sol(O.x,O.z);O.k=L(.01,.05,u)*(1-L(.965,1,u));O.tour=1-W(.22,.26,.50,.60,u);O.a=s*(3+9*W(.22,.26,.4,.6,u));B.piece10?.(O);v1.set(O.x,O.y+.05*S,O.z);B.regard10=O;const garde=L(.60,.68,u)*(1-L(.94,1,u));C.pupille=1*k;C.cou-=.30*k;C.tete-=.10*k;C.haut-=.03*k;C.teteZ+=.22*sin(s*2.1)*(1-garde)*k;oreilles(C,.7*k);C.bat=.5*k;leve(C,i,max(tape,garde),-.01,-.225+.06*tape*(1-garde),-.165,-.05);C.fronce=.55*garde;C.rire=.8*garde;C.teteY+=B.cote*.6*sin(PI*2*W(.72,.78,.86,.92,u))*garde;if(garde>.5)B.regard10=null}}
G.flaire={d:[2.6,3.4],poids:.8,si:B=>!B.sage&&!B.face&&B.appui===null&&B.couche<.3,fait(B,C,u,k,s){C.haut-=.025*k;C.tangue-=.10*k;C.cou-=.95*k;C.tete+=.22*k+.05*sin(s*15)*k;C.couY+=.34*sin(s*1.9)*k;C.pupille=.3*k;oreilles(C,.4*k);C.pz=-.07*k;C.gueule=.05*k;C.crosse=.10*k}}
G.ecoute={d:[2.2,3.0],poids:.9,sage:1,face:1,perche:1,si:B=>B.couche<.3,fait(B,C,u,k,s){const i=B.cote<0?0:1;if(B.appui===null&&!B.face)leve(C,i,k,.0,-.150,-.050,-1.2);C.cou+=.14*k;C.haut+=.010*k;C.teteY+=B.cote*.5*k;C.ouieG=(.7+.35*sin(s*5))*k;C.ouieD=(.7-.35*sin(s*5))*k;C.sourcil=.6*k;C.pupille=.35*k;C.tangue+=.03*k;C.queueX+=.12*k}}
G.tonneau={d:1.05,poids:.5,vol:true,entre:.02,sort:.02,si:B=>B.croise>.6&&abs(B.tour)<.6&&B.approche<.1,fin(B){const n=Math.round(B.c.roule/tau)*tau;B.c.roule-=n},fait(B,C,u,k,s){C.roule=B.cote*tau*ease(clamp(u*1.12));ailes(C,0,-.35*sin(PI*u));C.rire=1;C.gueule=.4*k;C.haut+=.05*sin(PI*u)}}
G.pedale={d:[1.8,2.6],poids:.9,vol:true,fait(B,C,u,k,s){for(let i=0;i<4;i++)leve(C,i,.85*k,.0,(i<2?-.110:-.140)-.040*sin(s*9+(i%2?PI:0)+(i>1?PI/2:0)),(i<2?-.075:-.010)+.045*cos(s*9+(i%2?PI:0)+(i>1?PI/2:0)),-.9);C.rire=.7*k;C.tete+=.05*k}}
G.volsouffle={d:[2.0,2.6],poids:.9,vol:true,fait(B,C,u,k,s){const p=W(.28,.36,.60,.74,u);C.cou+=.14*W(0,.18,.24,.32,u)-.10*p;C.gueule=.62*p;C.fronce=.5*p;B.brule=.9*p;if(u>.34&&!B.fait){B.fait=1;B.souffle10?.('souffle')}if(u>.5&&B.fait===1){B.fait=2;B.souffle10?.('suite')}C.rire=.9*L(.7,.8,u)*k}}
G.regardevol={d:[1.8,2.6],poids:.8,vol:true,fait(B,C,u,k,s){C.teteZ+=.40*B.cote*k;C.pupille=.5*k;C.rire=.9*k;C.sourcil=.6*k;oreilles(C,.5*k)}}
G.fete={d:[2.6,3.2],appel:1,sage:1,face:1,bouge:1,entre:.04,sort:.10,vif:1.2,debut(B){B.tour11=hasard9()<.6?1:0;B.tourne10=true},fin(B){B.tourne10=false;const n=Math.round(B.c.cap/tau)*tau;B.c.cap-=n;B.m.rotation.y-=n},fait(B,C,u,k,s){const b=s*2.15,q=pas2(b),n=floor(b);if(n!==B.fait-1&&q<.5&&u<.80){B.fait=n+1;B.cv.saut+=1.35;B.cv.haut-=.35}const h=sin(PI*q);C.tangue+=(.30+.16*sin(b*PI))*k;C.cou-=.10*k;C.gueule=(.30+.35*h)*k;C.rire=1*k;ailes(C,.92*k,(.30+.45*sin(s*19))*k);C.bat=.6*k;oreilles(C,.9*k);C.teteZ+=.20*sin(b*PI)*k;const e=k*(.4+.6*h);leve(C,0,e,.030,-.105-.03*sin(s*15),-.120,-.5);leve(C,1,e,.030,-.105+.03*sin(s*15),-.120,-.5);C.cap=B.tour11*B.cote*tau*L(.16,.62,u);B.brule=.7*k;if(u>.66&&B.feu11!==1){B.feu11=1;B.souffle10?.('haut')}if(u<.5)B.feu11=0;ferme(C,.35*h*k)}}
G.boude={d:[7,9],appel:1,couche:1,entre:.06,sort:.07,debut(B){B.boude10=true},fin(B){B.boude10=false},fait(B,C,u,k,s){const o=W(.34,.38,.46,.50,u)+W(.70,.74,.80,.84,u),c=B.cote;C.haut-=.02*k;C.cou-=.24*k-.14*o;C.tete+=.02*k;C.couY+=c*(.30-.75*o)*k;C.teteY+=c*(.36-1.15*o)*k;C.fronce=.85*k-.6*o;C.rire=-1*k+.5*o;C.cilG=C.cilD=(.36-.36*o)*k;oreilles(C,(-.75+.8*o)*k);const q=pas2(s*.72);C.queueX+=(.34*W(.05,.35,.40,.46,q)-.05)*k;C.boucle=-c*.35*k;const f=pas2(s*.42);if(f<.1&&B.fait!==floor(s*.42)+1){B.fait=floor(s*.42)+1;B.souffle10?.('naseaux')}C.tangue+=.03*W(0,.08,.10,.2,f)*k}}
G.reclame={d:[3.8,4.8],appel:1,face:1,perche:1,fait(B,C,u,k,s){const t1=sin(s*9)*W(.2,.3,.8,.9,u);B.force10=k;C.tangue+=.52*k;C.haut-=.014*k;C.cou-=.12*k;C.tete-=.16*k;leve(C,0,k,-.018,-.082+.022*t1,-.105,-1.0);leve(C,1,k,-.018,-.082-.022*t1,-.105,-1.0);C.pupille=1.2*k;C.sourcil=1*k;C.fronce=-.6*k;C.teteZ+=.20*sin(s*1.7)*k;C.bat=.75*k;C.batF=6;oreilles(C,(.2+.5*sin(s*2.3))*k);C.rire=.35*k;C.gueule=.14*k*(.5+.5*sin(s*7));if(B.fait<1&&u>.3){B.fait=1;B.cri10?.('doux')}}}
G.calin={d:[3.8,4.8],appel:1,bouge:1,face:1,perche:1,entre:.12,sort:.16,vif:.85,fait(B,C,u,k,s){const c=-B.cote,r=sin(s*2.7),w=W(.10,.24,.78,.92,u),v=.5+.5*r;C.roule+=c*.13*w;C.cote-=c*.022*w;C.couY+=c*(.34+.12*r)*w;C.couZ+=c*(.16+.08*r)*w;C.teteY+=c*(.26-.20*r)*w;C.teteZ+=c*(.30+.16*r)*w;C.cou+=(.10*r-.04)*w;C.tete+=(.10-.12*r)*w;C.haut+=.010*r*w;C.tangue+=.05*w;ferme(C,w*(.86+.14*v));C.rire=1*k;C.sourcil=.35*w;oreilles(C,(-.38+.14*r)*w);C.boucle=-c*.55*w;C.bat=.20*k;C.batF=2.4;C.gueule=.05*w*v;ailes(C,.12*w,.03*w);B.brule=.5*w;if(u>.18&&!B.fait){B.fait=1;B.cri10?.('ronron')}if(u>.84&&B.fait===1){B.fait=2;B.souffle10?.('naseaux')}}}
G.salue={d:[2.3,2.7],appel:1,face:1,fait(B,C,u,k,s){const [p,q]=cotes(B),i=B.cote<0?0:1;C.haut-=.060*k;C.tangue-=.26*k;C.croupe+=.16*k;C.cou-=.26*k;C.tete-=.10*k;leve(C,i,k,-.010,-.100,-.020,-1.7);C['ouvre'+p]=1*k;C['leve'+p]=.30*k;C['ouvre'+q]=.5*k;C['leve'+q]=.05*k;C['avant'+q]=.5*k;ferme(C,.8*W(.25,.4,.62,.72,u));C.rire=.7*k;C.queueX+=.3*k}}
G.sursaut={d:[1.5,1.9],appel:1,sage:1,face:1,perche:1,bouge:1,entre:.02,sort:.3,vif:1.8,debut(B){B.cv.saut+=1.7},fait(B,C,u,k,s){const a=1-L(.35,.9,u);C.pz=.10*a;C.haut-=.03*a;C.tangue+=.10*a;C.pupille=-.5*a;C.sourcil=1.3*a;oreilles(C,1.2*a*(u<.2?1:-.4));ailes(C,.9*a,.6*a+.1*sin(s*40)*a);C.gueule=.4*W(0,.05,.2,.35,u);C.queueX+=.6*a;C.cou+=.12*a}}
G.admire={d:[2.6,3.2],appel:1,face:1,sage:1,couche:1,perche:1,fait(B,C,u,k,s){C.cou+=.12*k;C.teteZ+=.26*B.cote*sin(s*1.6)*k;C.pupille=1.1*k;C.sourcil=1.0*k;C.gueule=.30*k;C.rire=.9*k;oreilles(C,.9*k);C.bat=.6*k;C.haut+=.008*sin(s*8)*k}}
G.charge={d:[2.4,2.9],poids:.55,bouge:1,sort:.05,si:B=>!B.sage&&!B.face&&B.appui===null&&B.couche<.3&&!B.dodo,fait(B,C,u,k,s){const p=W(.02,.16,.30,.36,u),f=W(.33,.42,.60,.70,u);C.haut-=.055*p;C.tangue-=.14*p;C.cou-=.30*p+.22*f;C.tete-=.05*p+.18*f;C.fronce=1*(p+f);C.dehanche+=.14*sin(s*19)*p;C.bat=.6*p;C.pz=-.42*L(.34,.50,u)*(1-L(.72,.97,u));C.queueX+=.25*f;oreilles(C,-.5*(p+f)+.7*L(.7,.8,u)*k);C.rire=.9*L(.66,.76,u)*k;C.teteY+=.5*sin(PI*2*L(.70,.92,u));if(u>.36&&!B.fait){B.fait=1;B.cv.saut+=1.1}}}
}
//@@ robes.js
'use strict'
const voiles11={dragonnet:{},givre:{nerf:.55},orage:{eclair:1},foret:{racine:.5,nerf:1.25},cristal:{racine:.5,lisere:.85},lanterne:{racine:.5,lisere:.6},ombre:{nerf:.9},corail:{nerf:.8}}
const robeGLSL10=`
 uniform vec3 uTeinte[12],uIris[2],uDrape[2];uniform vec4 uOeil,uRobe,uReflet;uniform vec2 uRegard,uPlis;uniform vec4 uVoile;uniform float uGenre,uMotif,uChaleur,uTime,uAppoint,shine;
 varying vec3 vRest,vNu;varying vec4 vDye,vLock;varying vec2 vEcu;
 float hash3(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
 float noise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);}
 // Rangées qui se recouvrent, bout rond : x en travers, y de la racine au bout, z un nombre par écaille, w l'ombre que porte la rangée du dessus.
 vec4 tuile(vec2 p){float r=floor(p.y),y=p.y-r,x=fract(p.x+.5*mod(r-1.,2.))-.5,b=.46*sqrt(max(0.,1.-4.*x*x));
  if(y<b){float c=floor(p.x+.5*mod(r-1.,2.));return vec4(x,(y+1.)/1.46,hash3(vec3(c,r-1.,3.)),0.);}
  float X=fract(p.x+.5*mod(r,2.))-.5,c=floor(p.x+.5*mod(r,2.));return vec4(X,y/1.46,hash3(vec3(c,r,3.)),smoothstep(.34,0.,y-b));}
 // Cellules : distance au bord et un nombre par cellule.
 vec3 cellule(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,n=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 g=vec2(x,y),h=vec2(hash3(vec3(i+g,1.)),hash3(vec3(i+g,7.))),r=g+.15+.7*h-f;float d=dot(r,r);if(d<a){b=a;a=d;n=h.x+h.y*.37;}else if(d<b)b=d;}return vec3(sqrt(b)-sqrt(a),fract(n*7.3),sqrt(a));}
 // Zigzags d'éclair sur les flancs et la queue ; bandes de tigre sur le dos.
 float zigzag(vec3 P,float e){float q=P.z*8.2+P.y*2.4,n=floor(q+.5),z=q-n,y=(P.y-.165)*8.6+hash3(vec3(n,3.,1.))*.45,k=(abs(fract(y)-.5)-.25)*.72,w=.105*clamp(min(y*1.1,(2.15-y)*.9),0.,1.);return smoothstep(w+e*10.,w-e*4.,abs(z-k))*step(.004,w)*smoothstep(.022,.040,abs(P.x))*smoothstep(-.150,-.120,P.z);}
 float bandes(vec3 P,float b){float q=P.z*15.+1.3*noise3(P*vec3(9.,5.,9.))+abs(P.x)*3.;return smoothstep(.62,.74,abs(fract(q)-.5)*2.)*b;}
 mat3 repere10(vec3 P,vec3 N,vec2 uv){vec3 a=dFdx(P),b=dFdy(P);vec2 s=dFdx(uv),t=dFdy(uv);vec3 p=cross(b,N),q=cross(N,a),T=p*s.x+q*t.x,B=p*s.y+q*t.y;float d=max(dot(T,T),dot(B,B)),k=d==0.?0.:inversesqrt(d);return mat3(T*k,B*k,N);}`
function robe10(kind){
 const p=pelages[kind],E=especes10[kind]||{},m=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:30,side:T.DoubleSide}),lin=h=>{const c=new T.Color(h);return new T.Vector3(c.r,c.g,c.b)},r=E.robe||{}
 const c=[...p.c];while(c.length<12)c.push(p.c[c.length%p.c.length])
 const u=m.userData.u={uTeinte:{value:c.map(lin)},uIris:{value:p.iris.map(lin)},uDrape:{value:[lin(0x1742bc),lin(0xffc83c)]},uOeil:{value:new T.Vector4(p.fente,p.pupille,r.oeil||0,r.lueurOeil||0)},uRegard:{value:new T.Vector2()},uGenre:{value:r.genre||0},uMotif:{value:r.motif||0},uRobe:{value:new T.Vector4(p.lustre,r.relief??1,r.rayure??.5,r.irise??1)},uReflet:{value:new T.Vector4(r.miroir??.3,r.brule??0,r.poudre??0,r.perce??1)},uChaleur:{value:0},uTime:airs.uTime,uSouffle:{value:0},uGonfle:{value:0},uPlis:{value:new T.Vector2(1,1)},uVoile:{value:new T.Vector4(6,voiles11[kind]?.racine??1,(voiles11[kind]?.nerf??1)*(voiles11[kind]?.eclair?-1:1),voiles11[kind]?.lisere??0)},uAppoint:{value:0},shine}
 if(mirrorSky)m.envMap=mirrorSky;m.customProgramCacheKey=()=>'robes10'
 m.onBeforeCompile=s=>{
  Object.assign(s.uniforms,u)
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 dye,lock;attribute vec2 ecu;uniform float uSouffle,uGonfle,uTime;uniform vec2 uPlis;uniform vec4 uVoile;varying vec3 vRest,vNu;varying vec4 vDye,vLock;varying vec2 vEcu;')
   .replace('#include <begin_vertex>',`vec3 transformed=position;vRest=position;vNu=normal;vDye=vec4(floor(dye.x*255.+.5),dye.y*1.275,dye.zw);vLock=lock;vEcu=ecu/256.;
    if(vDye.x<.5||vDye.x>18.5||vDye.x>9.5&&vDye.x<10.5){float z=smoothstep(.24,.05,abs(position.z+.03));transformed+=normal*uSouffle*z*smoothstep(.09,.19,position.y)*smoothstep(.45,.33,position.y);}
    else if(vDye.x>5.5&&vDye.x<6.5){float m=sin(3.1416*lock.x),c=position.x<0.?uPlis.x:uPlis.y;if(lock.z>.33&&lock.z<.45)transformed+=vec3(vEcu*.01,(dye.z*2.-1.)*.1)*smoothstep(.35,1.,c);if(lock.z<.45)transformed+=normal*(m*lock.y*(c-1.)*uGonfle*(lock.z>.33?.25:1.)+(lock.z<.27?c*.0065*cos(3.1416*uVoile.x*lock.x)*min(1.,2.5*m)*smoothstep(0.,.35,lock.y):0.));else transformed+=normal*uGonfle*m*lock.y*.35;}
    else if(vDye.x>12.5&&vDye.x<13.5)transformed+=normal*.004*lock.y*sin(uTime*2.6+position.x*40.+position.y*23.);`)
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+robeGLSL10)
   .replace('#include <color_fragment>',`int role=int(vDye.x+.5);float mat9=1.;if(role==19){role=0;mat9=mix(.04,1.,vLock.x*vLock.x);} /* la racine de l\u2019aile : la robe, moins brillante dans le pli */ float ombre=min(1.,vDye.y),satin=uRobe.x,power=26.,feu=0.,duvet=0.,verre=0.,perce=0.,irise=0.,metal=0.,rel=0.,givre=0.;vec3 tint=vec3(.5),clarte=vec3(0.),P=vRest,braise=uTeinte[11];vec2 pente=vec2(0.),plan=vEcu;float A=(vDye.z-.5)*.06,B=(vDye.w-.5)*.06,grain=noise3(P*36.),fin=length(fwidth(P)),loin=clamp(1.6-fin*250.,0.,1.),pres=clamp(1.7-fin*620.,0.,1.),net=vLock.w;
    float haut=smoothstep(-.35,.75,normalize(vNu).y),e=max(.0014,fin*.7);
    if(role==0){
     bool ec=uGenre<.5||uGenre>4.5;vec4 q=ec?tuile(vEcu):vec4(0.,.5,.5,0.);
     float dos=haut*smoothstep(.15,.33,P.y),ventre=smoothstep(-e,e,A+(ec?(q.z-.5)*.009*net*loin:0.)+(noise3(P*70.)-.5)*.003),pale=smoothstep(-.029,.002,A)*(1.-ventre),raie=uMotif<.5?smoothstep(-e,e,B+(grain-.5)*.006)*(1.-ventre):uMotif<1.5?zigzag(P,e)*(1.-ventre):bandes(P,smoothstep(.24,.36,P.y+.10*step(.2,P.z))*haut*smoothstep(.52,.44,P.y))*(1.-ventre);tint=mix(uTeinte[0],uTeinte[1],clamp(.10+.85*dos+.14*(grain-.5),0.,1.));tint=mix(tint,mix(uTeinte[0],uTeinte[2],.5),pale*.42);tint=mix(tint,uTeinte[3],raie*uRobe.z);power=30.;
     if(uGenre<.5||uGenre>4.5&&uGenre<6.5){ // écailles, laque à bord doré, nuit
      float r=net*(1.-ventre)*loin,bord=smoothstep(.70,1.,q.y+1.5*q.x*q.x);pente=vec2(-2.7*q.x,.34-1.9*bord)*r;rel=r;vec3 v=tint*(.80+.36*q.z);v+=uTeinte[2]*.13*smoothstep(.62,.92,q.y)*(1.-bord)*(1.-dos*.35);v*=1.-.50*q.w;tint=mix(tint,v,r);irise=r*(.30+.70*q.z)*uRobe.w;satin=mix(uRobe.x,uRobe.x*1.35,r*(1.-q.w));
      feu=r*q.w*uReflet.y*uChaleur*(.35+.65*dos)*(.6+.4*sin(P.z*21.-uTime*2.2+q.z*3.));if(uMotif>.5&&uMotif<1.5)feu=raie*uChaleur*(.45+.35*step(.82,fract(sin(floor(uTime*9.)*7.1)*43.)));
      if(uGenre>4.5&&uGenre<5.5){float or=smoothstep(.80,.90,q.y+1.3*q.x*q.x)*r;tint=mix(tint,uTeinte[7],or*.9);metal=or;}
      if(uGenre>5.5){float v0=smoothstep(.40,.78,noise3(P*vec3(9.,11.,6.)+vec3(3.,1.,7.))*.7+.3*grain)*(1.-ventre);vec3 c=floor(P*46.),f=fract(P*46.)-.5;float h=hash3(c),gros=.20+.26*fract(h*57.),d0=length(f-(vec3(hash3(c+3.),hash3(c+5.),hash3(c+8.))-.5)*.5),et=(smoothstep(gros,.0,d0)+.35*smoothstep(gros*2.,.0,d0))*step(mix(.955,.80,v0),h)*clamp(2.1-fin*190.,0.,1.);clarte+=mix(uTeinte[9],braise,.35+.4*grain)*v0*.34+mix(braise,vec3(1.),.35)*et*(.62+.38*sin(uTime*(1.+3.*h)+h*40.))*2.3;}
     }
     else if(uGenre<1.5){ // peau de lagon : taches rondes cerclées, brillante comme mouillée
      vec3 q=cellule(vEcu*.52);float t=smoothstep(.40,.30,q.z)*step(.38,q.y)*net*(1.-ventre),c=smoothstep(.40,.35,q.z)*smoothstep(.26,.31,q.z)*step(.38,q.y)*net*(1.-ventre);tint=mix(tint,uTeinte[3],t*.55);tint=mix(tint,uTeinte[7],c*.55*loin);pente=vec2(0.);irise=.45*uRobe.w*(1.-ventre);satin=uRobe.x;power=64.;duvet=.10;}
     else if(uGenre<2.5){ // écorce : plaques allongées, sillons, mousse sur ce qui regarde le ciel
      vec3 q=cellule(vEcu*vec2(1.05,.42)+vec2(.35*sin(vEcu.y*1.3),0.));float r=max(net,.35)*(1.-ventre)*loin,s=smoothstep(.16,.02,q.x),fil=noise3(vec3(vEcu.x*9.,vEcu.y*1.6,2.));pente=vec2((fil-.5)*1.5,-.8*s)*r;rel=r;tint*=1.+r*(.30*(q.y-.5)+.30*(fil-.5)-.62*s);
      float mo=smoothstep(.50,.72,haut*smoothstep(.17,.30,P.y)+.55*(noise3(P*26.)-.5)+.25*(noise3(P*90.)-.5));vec3 mv=mix(uTeinte[8],uTeinte[9],noise3(P*170.)*.7+.3*haut);tint=mix(tint,mv,mo*(1.-ventre));duvet=mo*.8;satin=mix(uRobe.x,.03,mo);power=mix(24.,8.,mo);pente=mix(pente,(vec2(noise3(P*210.),noise3(P*210.+9.))-.5)*2.2*pres,mo);rel=max(rel,mo);}
     else if(uGenre<3.5){ // gemme : grandes facettes, chacune son inclinaison
      vec3 q=cellule(vEcu*.46);float r=max(net,.45)*(1.-ventre*.6);vec2 h=vec2(hash3(vec3(q.y*91.,1.,2.)),hash3(vec3(q.y*57.,3.,4.)))-.5;pente=h*2.1*r;rel=r;float ar=smoothstep(.07*(1.+fin*300.),.0,q.x)*r*loin;tint=mix(tint,uTeinte[3],.55*q.y*r);tint=mix(tint,uTeinte[7],ar*.55);irise=(.35+.65*q.y)*r*uRobe.w;verre=.55*r;satin=uRobe.x;power=90.;clarte+=braise*.10*r*(1.-q.y);}
     else{ // givre : fourrure courte couchée vers la queue, poudrée de cristaux
      vec2 k=vEcu*vec2(1.7,.55);float f=noise3(vec3(k*4.6,1.)),g=noise3(vec3(k*vec2(11.,6.),5.)),poil=mix(.5,.58*f+.42*g,loin);pente=vec2(f-.5,g-.5)*vec2(2.4,1.)*loin*(.35+.65*net);rel=loin;vec3 o=cellule(vEcu*.40+(f-.5)*.16);float bris=smoothstep(.40,.58,noise3(vec3(vEcu*1.25+f*.5,4.))),ro=smoothstep(.50,.36,o.z)*smoothstep(.16,.27,o.z)*step(.22,o.y)*bris*net*(1.-ventre)*smoothstep(.10,.22,P.y),co=smoothstep(.40,.16,o.z)*step(.22,o.y)*net*(1.-ventre)*smoothstep(.10,.22,P.y);tint=mix(tint,uTeinte[3],(ro*.60+co*.16)*(.55+.45*poil));tint*=.80+.36*poil;tint=mix(tint,uTeinte[2],ventre);duvet=1.;satin=uRobe.x;power=12.;givre=1.;}
     if(uGenre<3.5||uGenre>4.5){tint=mix(tint,uTeinte[2]*(.92+.12*grain),ventre*(uGenre>2.5&&uGenre<3.5?.7:1.));satin=mix(satin,.20,ventre);}
     feu=max(feu,vLock.z*uChaleur*(.42+.58*uReflet.y));
     if(role==0)tint=mix(tint,uTeinte[4],.18*smoothstep(.55,.95,vLock.z));
     satin*=mat9;verre*=mat9;irise*=mat9;
    }
    else if(role==1){float x=vLock.z;tint=x<.3?uTeinte[4]:x<.5?uTeinte[5]:x<.7?mix(uTeinte[5],vec3(.02,.012,.012),.55):x<.9?mix(vec3(.86,.27,.30),vec3(.62,.12,.17),smoothstep(.12,.0,abs(vLock.x-.5))*.7)*(.9+.2*noise3(P*260.)):vec3(.26,.028,.045);satin=x>.3&&x<.5?.9:x>.7?.75:.14;power=x>.3?44.:24.;if(x>.9)feu=uChaleur*.95;}
    else if(role==2){float v=vLock.y,an=v*17.+.5*sin(vLock.x*6.28),b=fract(an),anneau=smoothstep(0.,.16,b)*smoothstep(1.,.62,b),k=smoothstep(.96,.70,v)*loin*step(.10,P.y);pente=vec2(0.,(.5-b)*1.1*k);rel=k;plan=vLock.xy;tint=mix(uTeinte[6],uTeinte[7],smoothstep(.0,.80,v))*mix(1.,.74+.34*anneau,k)*(.88+.24*noise3(vec3(P.x*70.,P.y*150.,P.z*70.)));satin=.62;power=46.;feu=uReflet.y*.55*uChaleur*smoothstep(.18,.0,v)*step(.2,P.y);}
    else if(role==3){ // \u0153il : l'iris est au fond, derrière la cornée ; il se décale quand on tourne autour
     vec2 e0=(vLock.xy-.5)*2.;mat3 R=repere10(-vViewPosition,normalize(vNormal),vLock.xy);vec3 V=normalize(vViewPosition);vec2 par=vec2(dot(V,R[0]),dot(V,R[1]))*.30*(1.-dot(e0,e0)*.6);vec2 q=(e0-uRegard-par*.55)/.80;float r=length(q),an=atan(q.y,q.x),fil=noise3(vec3(an*8.,r*3.4,1.)),fil2=noise3(vec3(an*19.,r*6.,4.)),bas=smoothstep(.6,-.7,q.y);
     vec3 iris=mix(uIris[0],uIris[1],clamp(bas*.72+.42*fil*r+.12,0.,1.))*(.58+.50*smoothstep(1.,.42,r)+.42*bas*smoothstep(.95,.5,r));iris*=.84+.34*fil2*smoothstep(.2,.7,r);iris=mix(iris,uIris[1]*1.25,.35*smoothstep(.10,.0,abs(r-.52-.06*fil)));
     float pu=uOeil.z>1.5&&uOeil.z<2.5?r*(1.-.34*cos(an*4.+1.57))/uOeil.y*.92:uOeil.z>.5&&uOeil.z<1.5?length(q*vec2(1.-uOeil.x*.3,1.+uOeil.x*1.6))/uOeil.y:length(q*vec2(1.+uOeil.x*2.1,1.-uOeil.x*.32))/uOeil.y;
     tint=mix(iris,vec3(.012,.009,.014),smoothstep(1.07,.93,pu));tint=mix(tint,vec3(.02,.014,.016),smoothstep(.80,.93,r));float bl=length((e0-uRegard)/.80);tint=mix(tint,vec3(.88,.85,.82)*(1.-.18*noise3(P*160.)),smoothstep(1.0,1.05,bl));tint*=1.-.55*smoothstep(.05,.95,e0.y);
     satin=1.;power=110.;verre=1.;ombre=1.;clarte=iris*smoothstep(.96,1.08,pu)*smoothstep(.90,.78,r)*(1.-.45*smoothstep(.1,.9,e0.y))*(1.+uOeil.w*5.);}
    else if(role==4){tint=vLock.z>.5?vec3(.62,.68,.80)*(.86+.22*noise3(P*vec3(40.,140.,40.))):vec3(1.,.66,.20);satin=1.;power=60.;metal=1.;}
    else if(role==5){vec2 q=vLock.xy;tint=mix(uDrape[0],uDrape[1],smoothstep(.02,.0,abs(q.y-.80)-.045));tint*=.90+.14*sin(P.x*900.)*sin(P.y*900.)*loin;satin=.08;power=9.;duvet=.25;}
    else if(role==6){ // voile : nervures en arbre, teinte par case, bord roulé ; la lumière passe au travers. z : 0 à .24 entre deux doigts, .30 le grand pan, .36 le repli de l'avant ; au-delà, les ouïes et les nageoires
     float u0=vLock.x,v=vLock.y,z0=vLock.z,aile=step(z0,.45),pan=step(.27,z0)*step(z0,.33),avant=step(.33,z0)*aile,U=u0*(1.+pan),plie=aile*(vRest.x<0.?uPlis.x:uPlis.y),br=noise3(vec3(U*8.,v*13.-abs(u0-.5)*7.,z0*40.)),milieu=sin(3.1416*u0),fx=fwidth(U)*3.,fy=fwidth(v)*6.;tint=mix(uTeinte[8],uTeinte[9],smoothstep(.15,1.0,v+.16*(br-.5)));plan=vLock.xy;
     // l'arbre des nervures : trois branches par case, et leurs rameaux qui filent vers le bord
     float q0=U*3.+.10*sin(v*7.+U*5.+z0*50.)+.05*sin(v*19.),d0=fract(q0)-.5,l0=.034*(1.-.72*v)+.004,n0=smoothstep(l0+fx,l0*.35,abs(d0)),q1=v*7.-abs(d0)*3.4+.22*sin(floor(q0)*2.4+v*3.),d1=fract(q1)-.5,l1=.050*(1.-1.5*abs(d0)),n1=smoothstep(l1+fy*1.2,l1*.3,abs(d1))*smoothstep(.02,.10,v)*(1.-.5*v);
     float os0=mix(min(u0,1.-u0),1.-u0,pan)*(1.+pan)*(.35+.65*v),doigt=aile*(1.-avant)*smoothstep(.055,.0,os0),our=smoothstep(.935,.962,v)*(1.-avant);
     if(uGenre>2.5&&uGenre<3.5){vec3 q=cellule(vec2(U*2.2+z0*31.,v*3.4));float pl=smoothstep(.085,.05,q.x)*loin;vec3 co=.5+.5*cos(6.283*(q.y+vec3(.0,.33,.62)));tint=mix(tint,mix(uTeinte[8],uTeinte[9],q.y),.7)*(.75+.5*co);tint=mix(tint,vec3(.05,.045,.075),pl);satin=.9;verre=.6*(1.-pl);pente=(vec2(hash3(vec3(q.y*31.,2.,1.)),hash3(vec3(q.y*77.,5.,2.)))-.5)*.5;rel=1.;perce=1.25*(1.-pl);} // vitrail
     else if(uGenre>4.5&&uGenre<5.5){float pli=abs(fract(U*4.)-.5)*2.;tint*=.62+.5*pli;tint=mix(tint,uTeinte[7],smoothstep(.86,.90,v)*smoothstep(.985,.95,v));pente=vec2((fract(U*4.)-.5)*2.2,0.);rel=1.;perce=.9;satin=.12;clarte+=braise*.16*uChaleur*(1.-v);} // éventail de papier
     else if(uGenre>5.5){vec2 c=vec2(U*7.+z0*90.,v*8.),i=floor(c),f=fract(c)-.5;float h=hash3(vec3(i,2.)),et=smoothstep(.17,.0,length(f-(vec2(h,hash3(vec3(i,6.)))-.5)*.6))*step(.60,h);tint*=(.55+.6*br)*(1.-.30*n0*loin-.14*n1*loin);clarte+=braise*et*(.6+.4*sin(uTime*(1.5+2.*h)+h*30.))*1.5*loin+uTeinte[9]*.22*pow(br,3.);perce=.5;satin=.3;pente=vec2(d0*n0*6.,0.)*loin;rel=1.;} // nuit
     else{tint*=.88+.20*br;float nf9=abs(uVoile.z),w=(n0*.34+n1*.17)*nf9;tint*=1.-w*loin;tint+=uTeinte[9]*.05*smoothstep(.5,.9,br)*(1.-w);pente=vec2(d0*n0*7.,d1*n1*2.5)*pres*nf9;rel=1.;if(uVoile.z<0.&&aile>.5)clarte+=braise*(n0+.6*n1)*loin*(.10+uChaleur*(.35+1.5*step(.72,fract(sin(floor(uTime*8.)*7.1)*43.))*step(.45,noise3(vec3(U*3.,v*4.,floor(uTime*8.))))));satin=uGenre>3.5?.55:.30;perce=1.-.45*w;if(uGenre>3.5){float pl=smoothstep(.35,.75,noise3(vec3(U*14.,v*22.,3.))*.6+v*.55);tint=mix(tint,vec3(.93,.98,1.),.65*pl);givre=.8;verre=.35;}}
     // près de l'os, la peau s'épaissit ; au bord, elle se roule ; fermée, elle se plisse
     tint*=1.-.20*doigt;perce*=1.-.55*doigt;pente.x+=aile*doigt*(u0>.5?-1.:1.)*.55;
     tint=mix(tint,mix(tint*.80,uTeinte[7],uVoile.w),our*.75);perce*=1.-.6*our;pente.y+=our*(v-.978)*42.;satin=mix(satin,.55,our*.6);
     {float k=3.1416*uVoile.x*u0,pf=plie*smoothstep(.02,.25,v)*(1.-avant)*min(1.,3.*milieu);pente.x+=-1.5*sin(k)*pf;tint*=1.-.30*pf*(.5-.5*cos(k));perce*=1.-.5*plie;}
     // la racine : la peau du corps s'avance sur la voile, écaille après écaille, puis s'efface ; repliée, l'aile ne montre pas le repli de l'avant
     {float os1=step(.75,uVoile.y),bout=avant*smoothstep(.91,.94,v),a0=mix(smoothstep(.10,.0,v)*os1,max(smoothstep(.20,.0,v)*os1,smoothstep(.15,.0,u0)),pan);a0=max(mix(a0,smoothstep(.60,.05,v)*os1,avant),max(avant*plie,bout)*os1)*aile;
      if(a0>.002){bool ec=uGenre<.5||uGenre>4.5;float net9=clamp(2.-fin*560.,0.,1.);vec4 q=ec?tuile(vec2(U*17.+z0*9.,v*24.)):vec4(0.,.5,noise3(P*95.)*.7+.3*noise3(P*230.),0.);q=mix(vec4(0.,.5,.5,.12),q,net9);float g0=max(smoothstep(.86,.99,a0),mix(smoothstep(.10,.75,a0),smoothstep(0.,.12,a0*1.30-.14-q.z*.85),net9))*min(1.,uVoile.y*2.),bd=smoothstep(.70,1.,q.y+1.5*q.x*q.x)*net9;
       vec3 chair=mix(uTeinte[0],uTeinte[1],gl_FrontFacing?.18:.86)*(ec?(.80+.36*q.z)*(1.-.50*q.w):.84+.30*grain);if(ec)chair+=uTeinte[2]*.10*smoothstep(.62,.92,q.y)*(1.-bd)*net9;tint=mix(tint,chair,g0);pente=mix(pente,ec?vec2(-2.7*q.x,.34-1.9*bd)*net9*.85:vec2(0.),g0);satin=mix(satin,uRobe.x,g0);perce*=1.-.88*g0;clarte*=1.-g0;verre*=1.-g0;irise=ec?g0*(.3+.7*q.z)*uRobe.w*net9:0.;}
      if(os1<.5&&bout>0.){tint=mix(tint,mix(uTeinte[6],uTeinte[7],.55),bout);perce*=1.-bout;verre*=1.-bout;satin=mix(satin,.6,bout);}}
     tint*=1.-.10*smoothstep(.94,1.,v);power=24.;perce*=uReflet.w;if(z0>.4)perce*=.55;}
    else if(role==7){float v=vLock.y,f=noise3(vec3(vLock.x*6.,v*5.-uTime*2.1,uTime*.7)),g=noise3(P*150.+vec3(0.,-uTime*.5,0.));tint=mix(braise*.55,mix(braise,vec3(1.),.55),smoothstep(.30,.80,f*.6+g*.5));feu=.65+.45*f+.5*uChaleur;satin=.3;}
    else if(role==9){float x=vLock.z,y=vLock.y,c=fract(vLock.x*30.);tint=x>.8?vec3(.42,.03,.03):mix(vec3(.20,.075,.030),vec3(.34,.13,.05),grain);if(x<.8)tint=mix(tint,vec3(.86,.70,.42),step(abs(abs(y-.5)-.21),.045)*step(.25,c)*step(c,.75)*loin);if(x>.4&&x<.8)tint=mix(uDrape[0],uDrape[1],smoothstep(.36,.42,abs(y-.5)));satin=x>.8?.7:.35;power=26.;}
    else if(role==10){ // lames du ventre : douces au milieu, bord poli, ombre sous la suivante
     float v=vLock.y,c=abs(vLock.x-.5)*2.,fil=noise3(vec3(vLock.x*26.,v*2.4,P.z*30.));tint=mix(uTeinte[2],mix(uTeinte[2],uTeinte[4],.55),.55*smoothstep(.55,1.,c)+.18*smoothstep(.5,.0,v))*(.90+.16*fil);tint*=1.+.12*smoothstep(.55,.88,v)-.30*smoothstep(.93,1.,v);satin=.34;power=34.;pente=vec2(0.,.10-.55*smoothstep(.80,1.,v));plan=vLock.xy;rel=.8;feu=vLock.z*uChaleur;
     if(uGenre>3.5&&uGenre<4.5){duvet=.7;satin=.10;}if(uGenre>4.5&&uGenre<5.5){float l=.5+.5*sin(v*3.1416);clarte+=braise*(.20+.55*uChaleur)*l*(1.-.6*c);tint=mix(tint,uTeinte[7],smoothstep(.86,.92,v)*.8);}if(uGenre>5.5)clarte+=braise*.05*(1.-c)*(1.+2.*uChaleur);}
    else if(role==11){ // cristal : clair au c\u0153ur, arêtes blanches, couleur qui s'épaissit vers le pied
     float v=vLock.y;vec3 f=vec3(dot(normalize(vNu),vec3(.61,.52,.60)),v,P.x*9.);float d=noise3(P*46.+f);tint=mix(uTeinte[6],uTeinte[7],smoothstep(.0,.95,v+.25*(d-.5)));verre=1.;satin=1.;power=140.;irise=.55*uRobe.w;clarte+=mix(braise,uTeinte[7],.35)*(.16+.30*uChaleur*(1.-v)+.10*d);perce=.45;}
    else if(role==12){ // toison, neige, crinière : des mèches, plus claires au bout
     float v=vLock.y,f=noise3(vec3(vLock.x*11.,v*3.6,P.x*24.)),x=vLock.z;vec3 a=x>.66?uTeinte[11]:x>.33?uTeinte[10]:uTeinte[8],b=x>.66?mix(uTeinte[11],vec3(1.),.45):x>.33?uTeinte[7]:uTeinte[9];tint=mix(a,b,smoothstep(.05,.95,v+.22*(f-.5)))*(.80+.34*f);duvet=1.;satin=.10;power=12.;pente=vec2((f-.5)*1.8,0.)*loin;plan=vLock.xy;rel=.7;if(uGenre>3.5&&uGenre<4.5)givre=1.;}
    else if(role==13){ // feuille : nervure, dents, un peu de lumière au travers
     float u0=abs(vLock.x-.5)*2.,v=vLock.y,n=abs(fract(v*6.-u0*1.5)-.5);tint=mix(uTeinte[8],uTeinte[9],smoothstep(.0,1.,v*.55+.45*u0)+.25*(grain-.5));if(vLock.z>.5)tint=mix(uTeinte[10],uTeinte[7],v);tint=mix(tint,tint*1.55+.05,smoothstep(.09,.0,u0)*.7);tint*=1.-.26*smoothstep(.07,.0,n)*loin*step(.09,u0);satin=.30;power=22.;perce=.9;pente=vec2(0.,(fract(v*6.-u0*1.5)-.5)*.5);plan=vLock.xy;rel=.5;}
    else if(role==14){ // corail : branches grenues, bouts pâles
     float v=vLock.y;vec3 q=cellule(vec2(vLock.x*7.,v*16.));tint=mix(uTeinte[10],uTeinte[7],smoothstep(.25,1.,v))*(.86+.24*q.y);tint=mix(tint,vec3(1.,.96,.90),smoothstep(.26,.12,q.z)*.55*loin);pente=vec2(0.);satin=.34;power=30.;duvet=.25;clarte+=uTeinte[11]*.10*uChaleur*smoothstep(.5,1.,v);}
    else if(role==15){float v=vLock.y,pli=abs(fract(v*7.)-.5)*2.;tint=mix(uTeinte[10],uTeinte[7],smoothstep(.78,.95,pli));clarte+=braise*(.30+.75*uChaleur)*(.55+.45*sin(v*3.1416));satin=.25;power=20.;metal=.6*smoothstep(.78,.95,pli);pente=vec2(0.,(fract(v*7.)-.5)*1.6);plan=vLock.xy;rel=1.;}
    else if(role==16){ // nuée : ronde, sombre dessous, un éclair dedans
     float f=noise3(P*38.+vec3(0.,uTime*.12,0.)),g=noise3(P*95.),h=normalize(vNu).y*.5+.5;tint=mix(uTeinte[8],uTeinte[9],smoothstep(.10,.95,h*.75+.35*f));tint*=.88+.20*g;duvet=1.;satin=.02;power=6.;pente=vec2(f-.5,g-.5)*1.1;plan=P.xy*30.;rel=.8;clarte+=braise*uChaleur*.55*smoothstep(.45,.85,f)*(1.-h*.5);}
    else if(role==17){vec3 q=normalize(vNu);tint=mix(vec3(.98,.93,.90),uTeinte[7],.35*grain);irise=1.1;satin=.8;power=70.;pente=vec2(0.,sin(vLock.y*40.)*.35);plan=vLock.xy;rel=.8;}
    else if(role==18){ // lames dressées : crête et sourcils
     float v=vLock.y,s=noise3(vec3(P.x*50.,v*9.,P.z*50.)),x=step(.5,vLock.z);tint=mix(mix(uTeinte[1],uTeinte[10],.35+.65*x*smoothstep(.0,.9,v)),uTeinte[7],.55*x*smoothstep(.72,1.05,v))*(.86+.26*s);satin=.55;power=44.;feu=x*uReflet.y*uChaleur*(.20+1.0*smoothstep(.45,.0,v));perce=.35*x;irise=.25*uRobe.w;}
    else{tint=uTeinte[0];}
    if(uGenre>1.5&&uGenre<2.5&&role==18){tint=mix(tint,uTeinte[0],.4);}
    diffuseColor.rgb=tint*mix(.26,1.,ombre);`)
   .replace('#include <specularmap_fragment>','float specularStrength=satin*mix(.3,1.,ombre);')
   .replace('#include <normal_fragment_maps>',`if(rel>0.&&dot(pente,pente)>.0001){mat3 R=repere10(-vViewPosition,normal,plan);normal=normalize(normal-(R[0]*pente.x+R[1]*pente.y)*.42*uRobe.y);}`)
   .replace('#include <lights_phong_fragment>','BlinnPhongMaterial material;material.diffuseColor=diffuseColor.rgb*(1.-.55*metal);material.specularColor=mix(mix(vec3(1.,.97,.92),tint,.35)*.36,tint*1.1,metal);material.specularShininess=power;material.specularStrength=specularStrength;')
   .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    if(perce>0.){float dos=max(0.,-dot(normal,directionalLights[0].direction));reflectedLight.directDiffuse+=diffuseColor.rgb*mix(vec3(1.2,1.05,.9),normalize(uTeinte[9]+.15)*1.7,.6)*directionalLights[0].color*dos*.36*perce;}
    if(duvet>0.){float l=dot(normal,directionalLights[0].direction);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*.11*duvet*smoothstep(-.45,.15,l)*smoothstep(.55,.0,l);}
    #endif`)
   .replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
    totalEmissiveRadiance+=clarte*.42*(role==3?(.35+.65*shine)*(1.+uOeil.w*2.):1.);
    if(role==7)totalEmissiveRadiance+=tint*feu*1.05;else if(feu>0.)totalEmissiveRadiance+=mix(braise,mix(braise,vec3(1.,.95,.85),.45),min(1.,feu))*feu*.95;`)
   .replace('#include <envmap_fragment>',`
    vec3 vue=normalize(vViewPosition);float nv=clamp(abs(dot(normal,vue)),0.,1.),rim=pow(1.-nv,2.6);
    #ifdef USE_ENVMAP
     vec3 oeil=normalize(vWorldPosition-cameraPosition),wn=inverseTransformDirection(normal,viewMatrix),bond=reflect(oeil,wn),mir=textureCube(envMap,vec3(flipEnvMap*bond.x,bond.yz),role==3?1.:role==11?1.5:3.2).rgb;
     if(metal>.01)outgoingLight=mix(outgoingLight,outgoingLight*.55+mir*mix(tint*1.35,vec3(1.),rim)*(.50+.5*rim)*shine,metal);
     if(verre>.01&&role!=3){vec3 tr=refract(oeil,wn,.68),dedans=textureCube(envMap,vec3(flipEnvMap*tr.x,tr.yz),2.6).rgb;outgoingLight=mix(outgoingLight,outgoingLight*.45+dedans*tint*1.15*(.35+.65*shine)+mir*(.10+.75*rim)*shine,.72*verre);outgoingLight+=mix(tint,vec3(1.),.6)*smoothstep(.55,1.,rim)*.35*verre;}
     else outgoingLight+=mir*(satin*(role==3?.07+.32*rim:uReflet.x*(.05+rim))+duvet*.10*rim)*shine*ombre;
    #endif
    outgoingLight+=tint*duvet*rim*.46*ombre*(.35+.65*shine);
    if(givre>0.){vec3 c=floor(P*300.);float h=hash3(c),k=pow(max(0.,sin(h*90.+dot(vue,vec3(17.,23.,11.))*2.2)),26.)*step(.80,h);outgoingLight+=vec3(.85,.95,1.)*k*givre*pres*1.1*ombre*(.4+.6*shine);}
    if(uGenre>5.5&&role!=3&&role!=7){float f=noise3(P*30.+vec3(0.,-uTime*.6,0.));outgoingLight+=mix(uTeinte[9],braise,.35)*pow(1.-nv,2.0)*(.25+.75*f)*.62;}
    if(uAppoint>0.&&role!=7){float face=clamp(dot(normal,vue),0.,1.);outgoingLight+=diffuseColor.rgb*vec3(1.,.95,.87)*uAppoint*(.25+.75*face)*(role==3?.5:1.);} // la bête que l'on choisit se voit le soir aussi
    if(irise>0.){float an=dot(normal,vue);vec3 a0=.5+.5*cos(6.283*(an*.85+uReflet.z+vec3(.0,.33,.67)));outgoingLight+=a0*mix(vec3(1.),tint*2.2,.35)*irise*.17*smoothstep(1.,.30,an)*(.35+.65*shine)*ombre;}
    if(role==3){vec3 n=normalize(vNormal);float a=dot(n,normalize(vec3(-.34,.46,.82))),b=dot(n,normalize(vec3(.34,-.30,.89))),c=dot(n,normalize(vec3(-.16,.24,.96)));outgoingLight+=vec3(1.)*(smoothstep(.962,.975,a)+.50*smoothstep(.985,.993,b)+.35*smoothstep(.9965,.9985,c))*(.45+.55*shine);}`)
 }
 return m
}
//@@ couvee.js
'use strict'
const couvee10={
 dragonnet:{c:[0x1f9d74,0x0e6a5c,0xf7e2a8,0x0b4c4a,0xe8937a,0x163c3a,0x6b4a34,0xf6e8c4,0xb8330f,0xff9a35,0xd8481c,0xff6a1c],iris:[0xe8620c,0xffd94a],fente:.42,pupille:.50,lustre:.42,robe:{genre:0,relief:1,rayure:.55,irise:.55,miroir:.34,brule:1,perce:1,motif:2},air:{},
  cri:q=>q==='petit'?tone(520,780,.13,'triangle',.05):q==='doux'?tone(430,560,.18,'triangle',.04):(foley(900,240,.30,.10),tone(240,330,.26,'triangle',.05))},
 givre:{c:[0xc6e0f3,0x7fb2da,0xf8fcff,0x5e93c4,0xc4abd6,0x34507a,0x5fa4e2,0xf4fcff,0x6fb0e6,0xf2faff,0x9fd0f0,0x9fe4ff],iris:[0x1f62cc,0xa6f2ff],fente:.30,pupille:.52,lustre:.16,robe:{genre:4,relief:1,rayure:.4,irise:.5,miroir:.30,brule:.25,perce:1.1,poudre:.5},air:{f:1.75,ample:.84,plane:.60,cabre:.50,bat:.060},gouts:{penche:1.4,roule:1.7,grand:.5,baille:1.3},lueur:.8,
  cri:q=>{tone(1180,q==='petit'?1500:1760,.10,'sine',.040);later(()=>tone(1560,2100,.24,'sine',.032),90)}},
 orage:{c:[0x35457a,0x1b2346,0xccd3ea,0xffd437,0x8f7fb8,0x161b33,0xf2a516,0xfff6b0,0x27315e,0x9db4f2,0x51659f,0xffdf45],iris:[0x1aa2f5,0xf4ff96],fente:.55,pupille:.44,lustre:.46,robe:{genre:0,relief:.95,rayure:.95,irise:.7,miroir:.42,brule:.55,perce:.9,poudre:.6,lueurOeil:.05,motif:1},air:{f:2.85,ample:.80,plane:.35,cabre:.66,bat:.030},gouts:{grand:1.9,charge:1.9,queue:1.3,baille:.5,etire:.7},lueur:1.1,
  cri:q=>{if(q==='petit'||q==='doux'){tone(880,1240,.09,'triangle',.035);return}foley(190,60,.55,.15);tone(96,58,.42,'triangle',.06);later(()=>foley(2600,900,.08,.05),170)}},
 foret:{c:[0x8d6538,0x5b3d22,0xe9d3a0,0x46301b,0xc98a62,0x33210f,0x573a20,0xd2ab72,0x3c641f,0xa9bf45,0xcb3a20,0xc8ff5a],iris:[0x38701a,0xcfe85c],fente:0,pupille:.54,lustre:.14,robe:{genre:2,relief:1.1,rayure:.35,irise:0,miroir:.12,brule:.2,perce:1.3,oeil:1},air:{f:2.35,ample:1.0,plane:.30,cabre:.62,bat:.060},gouts:{papillon:2,flaire:1.8,baille:1.4,grand:.5,tresor:.6},lueur:.7,
  cri:q=>{tone(392,523,.16,'triangle',.05);later(()=>tone(523,440,.20,'triangle',.042),150);if(!q)foley(1500,700,.14,.04)}},
 cristal:{c:[0x6b50b4,0x38277a,0xe6daff,0x9d80e6,0xd58ac0,0x1f1644,0x7d3fe0,0xf6e8ff,0x7436d6,0x58d2ec,0x6a50bd,0xc48fff],iris:[0xc83fd4,0xffd2ff],fente:0,pupille:.42,lustre:.80,robe:{genre:3,relief:1,rayure:.5,irise:1.25,miroir:.60,brule:.35,perce:1.4,poudre:.25,oeil:2},air:{f:1.95,ample:.80,plane:.42,cabre:.55,bat:.044},gouts:{toilette:1.7,ailes:1.7,grand:1.3,roule:.3,flaire:.6},lueur:1,
  cri:q=>{tone(1046,1046,.50,'sine',.034);later(()=>tone(1568,1568,.50,'sine',.028),60);if(!q)later(()=>tone(2093,2093,.62,'sine',.018),130)}},
 lanterne:{c:[0xc4282a,0x86121f,0xffe3a4,0x64101a,0xf0a07a,0x3a0d10,0xa8701a,0xffd766,0xd4341d,0xffca52,0xda2c1c,0xffa22a],iris:[0x8a4a08,0xffe27c],fente:0,pupille:.50,lustre:.62,robe:{genre:5,relief:1,rayure:.4,irise:.25,miroir:.50,brule:.35,perce:1.2},air:{f:3.3,ample:.66,plane:.22,cabre:.40,bat:.022,onde:1},gouts:{anneau:1.6,queue:1.4,grand:1.2,ecoute:.6},lueur:1.4,
  cri:q=>{tone(1318,1318,.34,'sine',.038);later(()=>tone(1760,1760,.42,'sine',.032),q?90:130);if(!q){foley(3200,1800,.10,.03);later(()=>tone(2637,2637,.3,'sine',.018),250)}}},
 ombre:{c:[0x2b2250,0x130f27,0x63549a,0x0d0a1c,0x6b4f93,0x0a0714,0x43347a,0xe6efff,0x120d29,0x6c50d8,0x4b3a8a,0x9adcff],iris:[0x2f9fe8,0xbdf2ff],fente:.85,pupille:.36,lustre:.40,robe:{genre:6,relief:.7,rayure:.3,irise:.8,miroir:.30,brule:.3,perce:.8,poudre:.62,lueurOeil:.12},air:{f:1.5,ample:.80,plane:.78,cabre:.46,bat:.052},gouts:{cache:2.2,ecoute:1.8,charge:1.5,roule:.5,grand:.7},lueur:.9,
  cri:q=>{tone(262,208,.46,'sine',.055);later(()=>tone(349,262,q?.35:.62,'sine',.036),190)}},
 corail:{c:[0x27b5b3,0x0f7c92,0xfff1de,0x0b6480,0xff9d8c,0x0d4450,0xd4523c,0xffdcb6,0xff7059,0xffd0b0,0xf2573e,0xff8f7a],iris:[0x0a68b4,0x7cf2e2],fente:0,pupille:.58,lustre:.62,robe:{genre:1,relief:.9,rayure:.8,irise:1.1,miroir:.46,brule:.2,perce:1.2,poudre:.45},air:{f:1.45,ample:.72,plane:.35,cabre:.34,bat:.046,onde:.75},gouts:{roule:1.8,penche:1.4,toilette:1.3,charge:.5},lueur:.7,
  cri:q=>{tone(320,650,.09,'sine',.060);later(()=>tone(420,830,.09,'sine',.050),100);if(!q)later(()=>tone(360,770,.10,'sine',.045),190)}}
}
const formeSimple10=beasts.dragonnet
for(const k in couvee10){const {robe,air,gouts,cri,lueur,...p}=couvee10[k];pelages[k]={genre:2,...p};especes10[k]=couvee10[k];naturels9[k]??={...naturels9.dragonnet};if(!flyers.includes(k))flyers.push(k);beasts[k]=(M,on,S)=>formeSimple10(M,on,S,[p.c[0],p.c[2],p.c[8]])}
const estDragon10=k=>k in couvee10
Dragon.prototype.cri10=function(q){if(this.muet||!roam.active||this.calme||this.x===null||hypot(this.x-a.x,this.z-a.z)>=7)return;if(q==='ronron'){for(let i=0;i<9;i++)later(()=>this.m.parent&&foley(96+(i%2)*22,58,.17,.018),i*270);return}this.esp.cri?.(q)}
//@@ braises.js
'use strict'
const braises={max:104,fixes:6,libre:0,maille:null,A:null,fin:-9,foyers:null,teintes:null,pose:0,a:[]}
const souffles10={}
if(!R.software){
 const G=braises,champs={uTime:airs.uTime,uSoir:airs.uGlow,uFoyer:{value:Array.from({length:4},()=>new T.Vector4(0,-99,0,0))},uTeinteF:{value:Array.from({length:4},()=>new T.Vector3(1,.45,.13))}};G.foyers=champs.uFoyer.value;G.teintes=champs.uTeinteF.value
 const matiere=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,side:T.DoubleSide,uniforms:champs,
  vertexShader:`attribute vec4 lieu,elan,genre,teinte;uniform float uTime,uSoir;uniform vec4 uFoyer[4];uniform vec3 uTeinteF[4];varying vec2 q;varying vec4 m,c;varying float force;
  void main(){
   float k=genre.x,t=genre.y,g=genre.z,vie=elan.w,age=k>4.5&&k<6.5||k>14.5&&k<16.5?0.:uTime-lieu.w;q=position.xy;m=vec4(k,0.,g,genre.w);c=teinte;force=1.;
   if(age<0.||age>=vie){gl_Position=vec4(2.,2.,2.,1.);return;}
   float u=age/vie,tour=g*6.2832;vec3 p=lieu.xyz,D=vec3(viewMatrix[0][0],viewMatrix[1][0],viewMatrix[2][0]),H=vec3(viewMatrix[0][1],viewMatrix[1][1],viewMatrix[2][1]),F=vec3(viewMatrix[0][2],viewMatrix[1][2],viewMatrix[2][2]);vec2 e=vec2(t);
   if(k<.5||k>13.5&&k<14.5){p+=elan.xyz*(1.-exp(-age*2.4))/2.4;p.y+=(k<.5?.13:.05)*age;p.x+=.02*sin(age*3.+g*20.);e*=.35+1.5*u;tour+=(g-.5)*1.6*age;force=smoothstep(0.,.12,u)*pow(1.-u,1.4);}
   else if(k<1.5){vec3 ax=normalize(elan.xyz);p+=elan.xyz*(1.-exp(-age*1.5))/1.5;p.y+=.05*age*age;vec3 o=normalize(cameraPosition-p);ax=normalize(mix(ax,dot(ax,o)<0.?-o:o,.38));D=normalize(cross(ax,vec3(0.,1.,.001)));H=cross(D,ax);e*=.34+1.25*sqrt(u);tour=age*.7;force=smoothstep(0.,.08,u)*pow(1.-u,1.25);}
   else if(k<2.5){float gr=genre.w>0.?genre.w:2.6;vec3 v=elan.xyz;v.y-=gr*age;p+=elan.xyz*age;p.y-=.5*gr*age*age;vec3 w=(viewMatrix*vec4(v,0.)).xyz;float L=length(w.xy);vec2 d=L>.01?w.xy/L:vec2(0.,1.);H=D*d.x+H*d.y;D=normalize(cross(H,F));e=vec2(t*.45,t*(1.+L*.9));tour=0.;force=1.-u*u;}
   else if(k<3.5){float a=genre.w+elan.y*age,r=elan.x*(1.-.35*u);p+=vec3(cos(a)*r,elan.z*u+.03*sin(age*5.+g*30.),sin(a)*r);e*=1.-.45*u;tour=0.;force=smoothstep(0.,.15,u)*(1.-u)*(.65+.35*sin(uTime*19.+g*50.));}
   else if(k<4.5){vec3 w=(viewMatrix*vec4(elan.xyz,0.)).xyz;float L=length(w.xy);vec2 d=L>.01?w.xy/L:vec2(0.,1.);p+=elan.xyz*age;p.y+=.25*age*age;vec3 h=D*d.x+H*d.y;D=D*d.y-H*d.x;H=h;e=vec2(t*.55,t*(1.+.5*L))*(.45+.75*sin(3.1416*min(1.,u+.18)));tour=0.;force=smoothstep(1.,.45,u);}
   else if(k<6.5){vec4 f=uFoyer[int(lieu.x)];c.rgb=uTeinteF[int(lieu.x)];p=f.xyz;force=f.w*(.86+.14*sin(uTime*9.+lieu.x*3.)*sin(uTime*5.7));tour=0.;if(f.w<.004){gl_Position=vec4(2.,2.,2.,1.);return;}if(k>5.5){D=vec3(1.,0.,0.);H=vec3(0.,0.,1.);}}
   else if(k<7.5){p+=elan.xyz*(1.-exp(-age*1.8))/1.8;p.y-=.16*age;p.xz+=vec2(sin(age*2.1+g*40.),cos(age*1.7+g*23.))*.05*min(1.,age);tour+=age*(g-.5)*3.;float f=.55+.45*cos(age*(2.+3.*g)+g*9.);D=normalize(D+F*(1.-f)*.8);force=smoothstep(0.,.1,u)*smoothstep(1.,.7,u);}
   else if(k<8.5){vec3 L=elan.xyz;H=L*.5;p+=H;vec3 o=normalize(cameraPosition-p);D=normalize(cross(L,o));e=vec2(t,1.);tour=0.;force=step(.25,fract(sin(floor(uTime*34.)*12.9+g*78.)*43.7))*(1.-u*.6);}
   else if(k<9.5){float ch=1.-exp(-age*1.6);p+=elan.xyz*ch/1.6;p.y-=.10*age+.12*age*age*.5;p.xz+=vec2(sin(age*3.+g*40.),cos(age*2.6+g*17.))*.07*min(1.,age);float a=age*(3.+4.*g)+g*6.,b=age*(2.2+2.*g);D=vec3(cos(a),sin(b)*.5,sin(a));H=normalize(cross(D,vec3(sin(b),.4,cos(b))));D=normalize(D);tour=0.;force=smoothstep(0.,.06,u)*smoothstep(1.,.75,u);}
   else if(k<10.5){p+=elan.xyz*age;p.y-=1.5*age*age;tour+=age*(6.+8.*g);e=vec2(t*.5*(.35+.65*abs(cos(age*(9.+5.*g)))),t);force=smoothstep(1.,.6,u);}
   else if(k<11.5){p+=elan.xyz*(1.-exp(-age*2.6))/2.6;p.y-=.20*age;p.x+=.03*sin(age*6.+g*50.);tour+=age*(g-.5)*9.;e=vec2(t*.62,t*(.18+.82*abs(cos(age*(7.+6.*g)))));force=smoothstep(1.,.75,u);}
   else if(k<12.5){p+=elan.xyz*(1.-exp(-age*1.7))/1.7;p.y+=.17*age;p.xz+=vec2(sin(age*4.+g*40.),cos(age*3.3+g*30.))*.025;tour=0.;float po=smoothstep(.95,1.,u);e*=min(1.,.25+age*3.)*(1.+.35*po);e.x*=1.+.05*sin(age*9.+g*20.);force=1.-po;}
   else if(k<13.5){p+=elan.xyz*(1.-exp(-age*2.))/2.;tour=.3*sin(g*30.);e*=.35+.65*sin(3.1416*u);force=sin(3.1416*u)*(.6+.4*sin(uTime*23.+g*60.));}
   else if(k<15.5){vec3 w=vec3(cos(elan.x),0.,-sin(elan.x));float b=genre.w>.5?.30+.70*abs(sin(uTime*2.2)):abs(cos(uTime*17.+g*9.));D=w*(.12+.88*b);H=normalize(vec3(-w.z,1.3-.9*b,w.x));p+=vec3(0.,1.,0.)*abs(position.x)*t*(1.-b)*.8;tour=0.;}
   else if(k<16.5){vec3 w=vec3(cos(elan.x),0.,-sin(elan.x));D=mix(w,vec3(1.,0.,0.),elan.y);H=mix(vec3(0.,1.,0.),vec3(0.,0.,1.),elan.y);m.y=elan.x;tour=0.;}
   else{D=vec3(1.,0.,0.);H=vec3(0.,0.,1.);e*=.30+.70*(1.-exp(-age*7.));force=smoothstep(1.,.55,u);}
   if(k<14.5||k>16.5)m.y=u;float s=sin(tour),n=cos(tour);vec2 z=vec2(n*position.x*e.x-s*position.y*e.y,s*position.x*e.x+n*position.y*e.y);p+=D*z.x+H*z.y;vec4 v=viewMatrix*vec4(p,1.);force*=smoothstep(.25,.8,-v.z);gl_Position=projectionMatrix*v;}`,
  fragmentShader:`uniform float uTime,uSoir;varying vec2 q;varying vec4 m,c;varying float force;
  float h2(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
  float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
  void main(){
   float k=m.x,u=m.y,g=m.z,r=length(q),a=0.,plein=1.;vec3 o=vec3(1.),T=c.rgb,clair=mix(T,vec3(1.),.62);float froid=c.a;if(r>1.42||force<.004)discard;
   if(k<.5){float n=n2(q*2.3+g*40.)*.65+n2(q*5.1+g*17.)*.35;a=smoothstep(u*.55,u*.55+.5,(1.-r*r)*(.45+.9*n));o=mix(mix(vec3(.46,.42,.44),T*.75,froid),mix(vec3(.88,.84,.80),clair,froid),.5+.5*q.y)*(1.-.42*uSoir)+T*.5*(1.-froid)*(1.-u)*(1.-u);a*=force*.62;}
   else if(k<1.5){float an=atan(q.y,q.x),n=n2(vec2(an*1.6+g*20.,u*3.))-.5,x=abs(r-.74+n*.10),l=mix(.15,.24,u);a=smoothstep(l,l*.15,x)*(.72+.5*n);float relief=.5+.5*q.y/max(r,.1)*sign(r-.74);o=mix(mix(vec3(.50,.47,.52),T*.7,froid),mix(vec3(1.,.98,.95),clair,froid),relief)*(1.-.35*uSoir)+T*.65*pow(1.-u,3.);a=min(1.,a*1.45)*force;}
   else if(k<2.5){a=smoothstep(1.,.1,abs(q.x))*smoothstep(1.,0.,abs(q.y))*force;o=mix(T,clair,smoothstep(.6,0.,r))*1.5;plein=froid*.5;}
   else if(k<3.5){a=pow(max(0.,1.-r),2.)*force;float w=smoothstep(.34,.08,r);o=mix(T*.8,clair,w)*1.7;plein=.25*w;}
   else if(k<4.5){float y=q.y*.5+.5,n=n2(vec2(q.x*2.+g*9.,y*3.-uTime*6.))-.5,l=.80*sqrt(max(0.,sin(3.1416*min(1.,pow(y,.62)*.94+.05))))*(1.-.35*y),d=1.-abs(q.x+n*.35*y)/max(l,.01);a=smoothstep(0.,.45,d)*smoothstep(1.02,.7,y);o=mix(T*.85,mix(T,vec3(1.,.9,.5),.35),smoothstep(.05,.5,d));o=mix(o,mix(clair,vec3(1.,.97,.8),.6),smoothstep(.45,.95,d)*smoothstep(.95,.15,y))*1.02;a*=force*.92;plein=.62;}
   else if(k<6.5){a=pow(max(0.,1.-r),k>5.5?1.7:2.4)*force;o=T*(k>5.5?.62:.8);plein=0.;}
   else if(k<7.5){float an=atan(q.y,q.x),s=abs(mod(an+.5236,1.0472)-.5236),x=r*cos(s),y=r*sin(s);a=smoothstep(.075,.02,y)*step(x,.92);for(int i=1;i<4;i++){float d=float(i)*.24;vec2 z=vec2(x-d,y);z=vec2(z.x*.5+z.y*.866,-z.x*.866+z.y*.5);a=max(a,smoothstep(.055,.015,abs(z.y))*step(0.,z.x)*step(z.x,.30-.05*float(i)));}a=max(a,.55*smoothstep(.28,.0,r))*force;o=mix(T,vec3(1.),.7)*1.12;plein=.75;}
   else if(k<8.5){float y=q.y*3.6+g*30.,z=(n2(vec2(floor(y),g*9.))*(1.-fract(y))+n2(vec2(floor(y)+1.,g*9.))*fract(y)-.5)*1.25*smoothstep(1.,.75,abs(q.y)),d=abs(q.x-z);a=(smoothstep(.16,.02,d)+.35*smoothstep(.75,.05,d))*force;o=mix(T*1.4,vec3(1.),smoothstep(.14,.0,d));plein=.25*smoothstep(.12,.0,d);}
   else if(k<9.5){float y=q.y*.5+.5,l=.62*sqrt(max(0.,sin(3.1416*pow(y,.85))))*(1.-.10*cos(y*30.));a=step(abs(q.x),l)*force;o=mix(T*.65,T*1.25,smoothstep(.0,.9,y))*(gl_FrontFacing?1.:.72);o=mix(o,o*1.5,smoothstep(.07,.02,abs(q.x)));o*=1.-.45*uSoir;}
   else if(k<10.5){float d=abs(q.x)*.9+abs(q.y);a=step(d,.96)*force;o=mix(T*.7,clair,step(0.,q.x*.6+q.y))*(1.+.7*smoothstep(.25,.0,abs(d-.5)));plein=.8;}
   else if(k<11.5){a=step(max(abs(q.x),abs(q.y)),.95)*force;o=T*(.75+.4*u)*(1.-.35*uSoir);}
   else if(k<12.5){float bo=smoothstep(.70,.96,r)*smoothstep(1.,.965,r),ec=smoothstep(.22,.08,length(q-vec2(-.38,.42))),ec2=.5*smoothstep(.14,.04,length(q-vec2(.40,-.44)));vec3 ir=.5+.5*cos(6.283*(r*1.1+q.y*.35+vec3(.0,.33,.67)+g));a=(bo*.75+ec+ec2+.07*step(r,.98))*force;o=mix(mix(T,ir,.45),vec3(1.),max(ec,.35*bo));plein=.65;}
   else if(k<13.5){float d=min(abs(q.x)+abs(q.y)*.12,abs(q.y)+abs(q.x)*.12);a=(smoothstep(.10,.0,d)*smoothstep(1.,.1,r)+smoothstep(.30,.0,r))*force;o=mix(T*1.3,vec3(1.),smoothstep(.35,.0,r));plein=.15;}
   else if(k<14.5){float n=n2(q*2.1+g*40.+u)*.65+n2(q*4.7+g*17.)*.35;a=smoothstep(u*.5,u*.5+.5,(1.-r*r)*(.45+.9*n))*force*.86;o=mix(T*.10,T*.55,smoothstep(.45,.9,n)*(.4+.6*u));float s=step(.965,h2(floor(q*9.+g*50.)));o+=clair*s*1.2;}
   else if(k<15.5){vec2 z=vec2(abs(q.x),q.y);float a1=length((z-vec2(.50,.30))*vec2(1.05,1.35)),a2=length((z-vec2(.40,-.34))*vec2(1.35,1.45));float w=min(a1,a2);a=step(w,.56);float co=step(z.x,.055)*step(abs(q.y+.02),.52);o=mix(T,clair,smoothstep(.50,.12,w));o=mix(o,vec3(.10,.06,.10),smoothstep(.40,.52,w));o=mix(o,vec3(1.),step(length(z-vec2(.68,.46)),.07));o=mix(o,vec3(.12,.07,.06),co);a=max(a,co)*force;}
   else if(k<16.5){a=smoothstep(1.,.96,r);float w=smoothstep(.80,.84,r),e=.5+.5*q.y*.7-.3*q.x;o=mix(vec3(.93,.58,.12),vec3(1.,.86,.36),e)*(1.-.30*w*(1.-e));float an=atan(q.y,q.x),cr=step(r,.52)*step(abs(q.y+.10),.22+.14*abs(sin(an*2.5)));o=mix(o,vec3(.80,.44,.06),cr*.7);o+=vec3(1.,.95,.75)*pow(max(0.,sin(m.y*1.+q.x*2.)),14.)*.8;a*=c.a;o*=1.-.35*uSoir;}
   else{float an=atan(q.y,q.x);if(m.w<.5){float s=abs(mod(an+g*6.,1.0472)-.5236),f=n2(vec2(an*5.,r*7.+g*20.));a=smoothstep(1.,.35,r+.35*f)*(.35+.65*smoothstep(.20,.02,abs(fract(r*5.+s*2.)-.5)*r));o=mix(T,vec3(1.),.65);a*=force*.75;plein=.8;}else{float x=abs(r-.80);a=smoothstep(.12,.0,x)*force*.6+smoothstep(.09,.0,abs(r-.48))*force*.3;o=clair;plein=.5;}}
   if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(o,1.)).rgb*a,a*plein);}`})
 function monter9(){
  const N=G.max+G.fixes,g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);g.instanceCount=N
  G.A=['lieu','elan','genre','teinte'].map((nom,j)=>{const d=new Float32Array(N*4);for(let i=0;i<N;i++){if(!j){d[i*4]=i<4?i:0;d[i*4+3]=1e6}if(j===1)d[i*4+3]=i<4?1:i<6?0:1;if(j===2&&i<G.fixes){d[i*4]=i<2?5:i<4?6:i===4?15:16;d[i*4+1]=i<2?.21:i<4?.62:i===4?.050:.045}if(j===3)d.set(i===4?[1,.62,.10,1]:[1,.5,.12,1],i*4)}const b=new T.InstancedBufferAttribute(d,4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(nom,b);return b})
  G.maille=new T.Mesh(g,matiere);G.maille.frustumCulled=false;G.maille.renderOrder=4;G.maille.visible=false;world.add(G.maille)
 }
 coulisse10.push(()=>{if(!G.maille)monter9();return G.maille})
 G.grain=(k,x,y,z,vx,vy,vz,vie,taille,c,w=0)=>{if(!G.maille)monter9();const i=(G.fixes+G.libre)*4,T0=airs.uTime.value;G.libre=(G.libre+1)%G.max;G.A[0].array.set([x,y,z,T0],i);G.A[1].array.set([vx,vy,vz,vie],i);G.A[2].array.set([k,taille,hasard9(),w],i);G.A[3].array.set(c||feuC,i);for(const b of G.A)b.needsUpdate=true;G.fin=max(G.fin,t+vie)}
 const teinte=(h,froid=0)=>{const c=new T.Color(h);return [c.r,c.g,c.b,froid]},feuC=teinte(0xff7a1c),bec=V(),bout=V(),dir=V(),nez9=V(),pt9=V(),os9=(B,nom,x,y,z,v)=>{const b=B.b[nom],r=B.F.os[B.F.id[nom]].rest;return v.set(x-r.x,y-r.y,z-r.z).applyMatrix4(b.matrixWorld)}
 const g=G.grain,H=hasard9,rond=(n,f)=>{for(let i=0;i<n;i++)f(i*tau/n+H(tau/n*.6),i)},parmi=L=>L[floor(H(L.length))]
 function reperes(B){const y=B.F.h.yeux.c,q=B.F.os[B.F.id['queue'+B.nq]].rest,l=B.maillons.at(-1),n=B.F.h.v===2?B.F.os[B.F.id.langue].rest:null;B.m.updateMatrixWorld(true);n?os9(B,'tete',0,n.y+.006,n.z-.150,bec):os9(B,'tete',0,.505,-.43,bec);os9(B,'queue'+B.nq,0,q.y+l.y*(n?.82:1.7),q.z+l.z*(n?.82:1.7),bout);dir.set(0,-.08,-1).transformDirection(B.b.tete.matrixWorld)}
 const jet=(n,k,v,e,vie,taille,c,w=0,y=0)=>{for(let i=0;i<n;i++){const a=v*(.55+.45*H());g(k,bec.x+dir.x*.02,bec.y+dir.y*.02,bec.z+dir.z*.02,dir.x*a+H(-e,e),dir.y*a+y+H(-e,e),dir.z*a+H(-e,e),vie*(.7+.5*H()),taille*(.7+.6*H()),Array.isArray(c[0])?parmi(c):c,w)}}
 const flamme=(B,n,c,k=1)=>{for(let i=0;i<n;i++)g(4,bec.x+dir.x*.03*i,bec.y+dir.y*.03*i,bec.z+dir.z*.03*i,dir.x*(.75+.3*i)+H(-.1,.1),dir.y*.7+H(-.05,.15),dir.z*(.75+.3*i)+H(-.1,.1),.34+.05*i,(.062+.012*i)*B.s*k,c)}
 const anneau=(v,y,vie,taille,c)=>g(1,bec.x,bec.y+.01,bec.z,dir.x*v,dir.y*v+y,dir.z*v,vie,taille,c)
 const S0=souffles10
 const feu=teinte(0xff7a1c),fumee=teinte(0xff7a1c,0)
 S0.dragonnet={c:feu,souffle(B){anneau(.44,.07,2.3,.155*B.s,feu)},suite(B){anneau(.62,.09,1.8,.092*B.s,feu);jet(1,0,.3,.02,1.1,.05*B.s,feu,0,.1)},eternue(B){flamme(B,4,feu);jet(B.calme?4:11,2,1.6,.7,.55,.015*B.s,feu,0,.4);jet(1,0,.5,.02,1.3,.10*B.s,feu,0,.12)},rugit(B){flamme(B,2,feu,.7);jet(2,0,.4,.1,1,.06*B.s,feu)},haut(B){flamme(B,5,feu,1.2);jet(9,2,1.4,.6,.6,.014*B.s,feu,0,.9)},
  traine(B,d,o){if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?1.5:B.joie>.4?.07:.21)+H(.10);g(3,B.x,B.y+(.10+H(.35))*B.s,B.z,(.34+H(.16))*B.s,(H()<.8?1:-1)*(1.7+H(1.5)),.42*B.s,1.7,(.024+H(.018))*B.s,feu,H(tau))}if((B.pique=(B.pique??0)-d)<0){B.pique=(o?.9:.30)+H(.3);g(2,bout.x,bout.y,bout.z,H(-.25,.25),.35+H(.5),H(-.25,.25),.55,.012*B.s,feu)}},
  sol(B,y,o){rond(o?6:18,h=>{const v=.55+H(.75);g(2,B.x+.15*sin(h)*B.s,y+.05,B.z+.15*cos(h)*B.s,sin(h)*v,.55+H(.85),cos(h)*v,.5+H(.35),(.014+H(.008))*B.s,feu)})}}
 const glace=teinte(0x8fd4ff,1),neige=teinte(0xdff3ff,1)
 S0.givre={c:glace,souffle(B){jet(4,0,.75,.10,1.5,.085*B.s,neige);jet(13,7,1.0,.32,1.9,.030*B.s,neige)},suite(B){anneau(.55,.06,2.0,.135*B.s,glace);jet(7,7,.8,.35,2.0,.036*B.s,neige)},eternue(B){jet(16,7,1.5,.6,1.7,.028*B.s,neige,0,.25);jet(3,0,.9,.2,1.2,.10*B.s,neige)},rugit(B){jet(6,7,.8,.4,1.4,.026*B.s,neige);jet(2,0,.5,.1,1,.07*B.s,neige)},haut(B){jet(18,7,1.0,.6,2.3,.032*B.s,neige,0,.9)},
  traine(B,d,o){if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?1.4:B.vol>.4?.09:.26)+H(.12);g(7,B.x+H(-.34,.34)*B.s,B.y+(.35+H(.35))*B.s,B.z+H(-.34,.34)*B.s,H(-.1,.1),-.02,H(-.1,.1),2.1,(.014+H(.014))*B.s,neige)}},
  sol(B,y,o){g(17,B.x,y+.014,B.z,0,0,0,4.2,.46*B.s,glace,0);rond(o?5:11,h=>g(7,B.x+.12*sin(h)*B.s,y+.06,B.z+.12*cos(h)*B.s,sin(h)*.7,.5+H(.4),cos(h)*.7,1.5,.024*B.s,neige));rond(5,h=>g(0,B.x+.16*sin(h)*B.s,y+.05,B.z+.16*cos(h)*B.s,sin(h)*.5,.03,cos(h)*.5,1.0,.085*B.s,neige))}}
 const volt=teinte(0xffe14a),arcC=teinte(0x9fd0ff),nuee=teinte(0x5b6a8c,1),arc=(p,x,y,z,e,vie=.16,c=volt)=>g(8,p.x,p.y,p.z,x,y,z,vie,e,c)
 const foudre=(B,n,l,e)=>{for(let i=0;i<n;i++){const v=l*(.6+.5*H());arc(bec,dir.x*v+H(-e,e),dir.y*v+H(-e,e)*.7,dir.z*v+H(-e,e),.030*B.s,.14+H(.12),H()<.6?volt:arcC)}}
 S0.orage={c:volt,souffle(B){jet(2,0,.35,.08,1.4,.09*B.s,nuee);foudre(B,4,.55,.16)},suite(B){foudre(B,4,.80,.26);jet(7,2,1.5,.8,.4,.011*B.s,volt,3.5);later(()=>B.m.parent&&(reperes(B),foudre(B,3,.7,.3)),110)},eternue(B){foudre(B,6,.6,.35);jet(10,2,1.8,.9,.45,.012*B.s,volt,3.5,.3)},rugit(B){foudre(B,3,.35,.2);jet(2,0,.4,.1,1.1,.08*B.s,nuee)},haut(B){for(let i=0;i<6;i++)arc(bec,H(-.3,.3),.5+H(.3),H(-.3,.3),.032*B.s,.2);jet(8,2,1.2,.8,.5,.012*B.s,volt,3.5,.8)},
  traine(B,d,o){if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?1.6:B.joie>.4||B.brule>.3?.09:B.vol>.4?.24:.55)+H(.35);if(H()<.55){const s=H()<.5?-1:1;os9(B,'tete',.14*s,.90,.02,pt9);os9(B,'tete',-.10*s,.80,-.06,nez9);arc(pt9,nez9.x-pt9.x,nez9.y-pt9.y+.03,nez9.z-pt9.z,.018*B.s,.12)}else{arc(bout,H(-.14,.14)*B.s,H(-.06,.18)*B.s,H(-.14,.14)*B.s,.018*B.s,.13)}g(2,bout.x,bout.y,bout.z,H(-.6,.6),.3+H(.6),H(-.6,.6),.35,.009*B.s,volt,3.5)}},
  sol(B,y,o){rond(o?4:8,h=>{pt9.set(B.x+.10*sin(h)*B.s,y+.03,B.z+.10*cos(h)*B.s);arc(pt9,sin(h)*.36*B.s,.02,cos(h)*.36*B.s,.026*B.s,.18+H(.12))});rond(5,h=>g(0,B.x+.16*sin(h)*B.s,y+.06,B.z+.16*cos(h)*B.s,sin(h)*.5,.05,cos(h)*.5,1.0,.10*B.s,nuee))}}
 const vertsF=[0x7fb83a,0xb9cf4a,0xe0a23a,0xd8662a,0x5d9a35].map(h=>teinte(h,1)),pollen=teinte(0xe8e27a,1),luciole=teinte(0xc8ff5a)
 S0.foret={c:luciole,souffle(B){jet(3,0,.55,.10,1.5,.080*B.s,pollen);jet(8,9,.95,.30,2.3,.042*B.s,vertsF)},suite(B){jet(8,9,.8,.40,2.5,.036*B.s,vertsF,0,.15);jet(5,3,.1,.1,1.6,.02*B.s,luciole)},eternue(B){jet(13,9,1.6,.6,2.0,.036*B.s,vertsF,0,.3);jet(3,0,.8,.2,1.2,.09*B.s,pollen)},rugit(B){jet(5,9,.8,.4,1.6,.034*B.s,vertsF);jet(2,0,.4,.1,1.1,.06*B.s,pollen)},haut(B){jet(15,9,1.0,.5,2.6,.040*B.s,vertsF,0,1.1)},
  traine(B,d,o){const soir=airs.uGlow.value;if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?2.2:B.vol>.4?.28:1.15)+H(.6);g(9,B.x+H(-.26,.26)*B.s,B.y+(.45+H(.35))*B.s,B.z+H(-.26,.26)*B.s,H(-.2,.2),.02,H(-.2,.2),2.4,(.022+H(.014))*B.s,parmi(vertsF))}if((B.pique=(B.pique??0)-d)<0){B.pique=(o?1.6:.55-.25*soir)+H(.4);g(3,B.x,B.y+(.15+H(.5))*B.s,B.z,(.30+H(.25))*B.s,H(-1.1,1.1),.16*B.s,2.6,(.020+.014*soir)*B.s,luciole,H(tau))}},
  sol(B,y,o){rond(o?5:12,h=>g(9,B.x+.12*sin(h)*B.s,y+.06,B.z+.12*cos(h)*B.s,sin(h)*(.6+H(.5)),.7+H(.5),cos(h)*(.6+H(.5)),1.8,.036*B.s,parmi(vertsF)));rond(4,h=>g(0,B.x+.16*sin(h)*B.s,y+.05,B.z+.16*cos(h)*B.s,sin(h)*.4,.04,cos(h)*.4,.9,.075*B.s,pollen))}}
 const gemmes=[0xc58bff,0x8fd0ff,0xff9ad5,0xa6f7e6,0xf7f0ff].map(h=>teinte(h,1)),prisme=teinte(0xc79bff)
 S0.cristal={c:prisme,souffle(B){jet(10,10,1.2,.35,.9,.026*B.s,gemmes,0,.25);jet(8,13,.8,.30,1.1,.060*B.s,gemmes)},suite(B){anneau(.7,.05,1.4,.12*B.s,teinte(0xd9b8ff,1));jet(7,13,.9,.4,1.3,.075*B.s,gemmes)},eternue(B){jet(14,10,1.7,.7,.9,.024*B.s,gemmes,0,.5);jet(5,13,1,.4,.8,.07*B.s,gemmes)},rugit(B){jet(5,13,.7,.4,.9,.06*B.s,gemmes);jet(4,10,1,.4,.7,.02*B.s,gemmes)},haut(B){jet(12,13,1.0,.6,1.4,.070*B.s,gemmes,0,.9);jet(8,10,1.2,.5,1,.022*B.s,gemmes,0,1.2)},
  traine(B,d,o){if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?1.2:B.vol>.4?.12:.30)+H(.2);g(13,B.x+H(-.30,.30)*B.s,B.y+(.15+H(.65))*B.s,B.z+H(-.30,.40)*B.s,0,.04,0,.75,(.030+H(.030))*B.s,parmi(gemmes))}},
  sol(B,y,o){rond(o?5:12,h=>g(10,B.x+.14*sin(h)*B.s,y+.04,B.z+.14*cos(h)*B.s,sin(h)*.55,1.1+H(.8),cos(h)*.55,.9,.026*B.s,parmi(gemmes)));rond(5,h=>g(13,B.x+.20*sin(h)*B.s,y+.08,B.z+.20*cos(h)*B.s,0,.1,0,.6,.07*B.s,parmi(gemmes)))}}
 const fetes=[0xd92b2b,0xffc83c,0xf6ead0,0x2f8f6a,0x2f6fd0,0xff7ab0].map(h=>teinte(h,1)),or9=teinte(0xffb52e)
 S0.lanterne={c:or9,souffle(B){flamme(B,2,or9,.8);jet(14,11,1.5,.5,1.7,.019*B.s,fetes,0,.3)},suite(B){const x=bec.x+dir.x*.55*B.s,y=bec.y+.32*B.s,z=bec.z+dir.z*.55*B.s,c=parmi(fetes);for(let i=0;i<16;i++){const a=i*tau/16,e=H(-.5,.5);g(2,x,y,z,cos(a)*.85,sin(a)*.85+.35,sin(a+e)*.5,.75,.014*B.s,c,1.6)}g(13,x,y,z,0,0,0,.5,.20*B.s,or9)},eternue(B){flamme(B,2,or9,.8);jet(16,11,1.9,.8,1.6,.018*B.s,fetes,0,.5)},rugit(B){flamme(B,2,or9,.8);jet(5,2,1.2,.5,.6,.012*B.s,or9)},haut(B){jet(20,11,1.4,.6,2.2,.020*B.s,fetes,0,1.6)},
  traine(B,d,o){if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?1.4:B.vol>.4?.09:.28)+H(.12);g(3,bout.x-B.x>9?B.x:bout.x,bout.y-.10*B.s,bout.z,.05*B.s,H(-2,2),-.10*B.s,1.1,(.014+H(.012))*B.s,or9,H(tau))}},
  sol(B,y,o){rond(o?6:14,h=>g(11,B.x+.12*sin(h)*B.s,y+.06,B.z+.12*cos(h)*B.s,sin(h)*(.8+H(.6)),1.5+H(.9),cos(h)*(.8+H(.6)),1.4,.018*B.s,parmi(fetes)))}}
 const encre=teinte(0x7a5cff,1),astre=teinte(0x9fd8ff)
 S0.ombre={c:astre,souffle(B){jet(5,14,.70,.12,1.8,.095*B.s,encre);jet(9,13,.8,.28,1.4,.040*B.s,astre)},suite(B){anneau(.5,.05,2.2,.150*B.s,teinte(0x4a35b0,1));jet(4,14,.5,.15,1.7,.08*B.s,encre)},eternue(B){jet(6,14,1.1,.3,1.5,.09*B.s,encre);jet(10,13,1.4,.6,1.0,.045*B.s,astre)},rugit(B){jet(4,14,.6,.2,1.3,.08*B.s,encre)},haut(B){jet(5,14,.7,.3,2,.11*B.s,encre,0,.6);jet(12,13,1,.5,1.6,.05*B.s,astre,0,.9)},
  traine(B,d,o){if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?1.4:B.vol>.4?.10:.34)+H(.1);g(14,bout.x,bout.y,bout.z,H(-.08,.08),.02,H(-.08,.08),1.3,(.040+H(.025))*B.s,encre);if(H()<.5)g(14,B.x+H(-.15,.15)*B.s,B.y+.06*B.s,B.z+H(-.15,.15)*B.s,H(-.1,.1),.02,H(-.1,.1),1.4,.06*B.s,encre)}if((B.pique=(B.pique??0)-d)<0){B.pique=(o?1.6:.5)+H(.4);g(13,B.x+H(-.35,.35)*B.s,B.y+(.2+H(.6))*B.s,B.z+H(-.35,.35)*B.s,0,.05,0,.9,.026*B.s,astre)}},
  sol(B,y,o){rond(o?5:12,h=>g(14,B.x+.14*sin(h)*B.s,y+.05,B.z+.14*cos(h)*B.s,sin(h)*.75,.05,cos(h)*.75,1.2,.085*B.s,encre))}}
 const eau=teinte(0x8fe8f2,1),goutte=teinte(0xa8f0ff,1)
 S0.corail={c:teinte(0xff8f7a),souffle(B){jet(11,12,.75,.22,2.0,.034*B.s,eau,0,.05)},suite(B){g(12,bec.x,bec.y,bec.z,dir.x*.42,.10,dir.z*.42,2.9,.115*B.s,eau);jet(6,12,.6,.3,1.8,.022*B.s,eau)},eternue(B){jet(16,2,1.9,.6,.6,.017*B.s,goutte,5.5,.8);jet(7,12,1,.5,1.6,.026*B.s,eau)},rugit(B){jet(6,12,.7,.4,1.4,.026*B.s,eau)},haut(B){jet(14,2,.9,.4,.9,.018*B.s,goutte,4.5,2.4);jet(10,12,.8,.5,2.2,.032*B.s,eau,0,.6)},
  traine(B,d,o){if((B.ronde=(B.ronde??0)-d)<0){B.ronde=(o?1.6:B.vol>.4?.15:.55)+H(.3);g(12,B.x+H(-.28,.28)*B.s,B.y+(.12+H(.4))*B.s,B.z+H(-.28,.28)*B.s,H(-.06,.06),.02,H(-.06,.06),2.0,(.010+H(.018))*B.s,eau)}},
  sol(B,y,o){g(17,B.x,y+.014,B.z,0,0,0,1.0,.55*B.s,eau,1);rond(o?6:14,h=>g(2,B.x+.14*sin(h)*B.s,y+.04,B.z+.14*cos(h)*B.s,sin(h)*(.5+H(.4)),1.3+H(.8),cos(h)*(.5+H(.4)),.6,.016*B.s,goutte,5.5))}}
 const de=B=>S0[B.kind]||S0.dragonnet
 Dragon.prototype.souffle10=function(q){if(this.muet)return;if(q==='naseaux'){naseaux(this);return}reperes(this);(de(this)[q]||de(this).souffle)(this)}
 Dragon.prototype.nez10=function(v){this.m.updateMatrixWorld(true);const n=this.F.h.v===2?this.F.os[this.F.id.langue].rest:null;return n?os9(this,'tete',0,n.y+.092,n.z-.118,v):os9(this,'tete',0,.585,-.39,v)}
 function naseaux(B){reperes(B);const c=de(B).c,n=B.F.h.v===2?B.F.os[B.F.id.langue].rest:null;for(const f of [-1,1]){n?os9(B,'tete',f*.044,n.y+.064,n.z-.150,nez9):os9(B,'tete',f*.046,.552,-.425,nez9);const k=B.kind==='ombre'?14:B.kind==='corail'?12:0;g(k,nez9.x,nez9.y,nez9.z,dir.x*.22+.05*f*cos(B.h),.05,dir.z*.22-.05*f*sin(B.h),1.25,(k===12?.014:.052)*B.s,k===12?eau:B.kind==='dragonnet'?feu:[c[0],c[1],c[2],1])}}
 const fixe=(i,P,a,b,w,al=1)=>{if(!G.maille)monter9();G.A[0].array.set([P.x,P.y,P.z,0],i*4);G.A[1].array.set([a,b,0,P.k>.01?9:0],i*4);G.A[2].array[i*4+3]=w;G.A[3].array[i*4+3]=al;if(i===4)G.A[2].array[i*4+1]=.056*P.k;for(const q of G.A)q.needsUpdate=true;G.fin=max(G.fin,t+.05)}
 Dragon.prototype.papillon10=function(P){if(!this.muet&&(G.a[4]=this))fixe(4,P,this.h+sin(this.horloge*1.7)*(P.pose>.5?.1:1.2),0,P.pose>.5?1:0)}
 Dragon.prototype.piece10=function(O){if(!this.muet){G.a[5]=this;pt9.set(O.x,O.y+(O.tour>.5?.014:.046)*this.s,O.z);pt9.k=O.k;fixe(5,pt9,O.a,O.tour>.5?1:0,0,O.k)}}
 Dragon.prototype.touche=function(){if(!this.muet){const y=this.support();de(this).sol(this,y,this.calme)}}
 function vivreFeu(B,d){
  const E=de(B),calme=B.calme;reperes(B);B.fume=(B.fume??H(2))-d;if(B.fume<0){B.fume=(calme?4.2:B.dodo>.4?2.9:2.3)+H(1.6);naseaux(B)}
  E.traine(B,d,calme);for(const [i,k] of [[4,'pap10'],[5,'or10']]){const D=G.a[i];if(D&&(!D[k]||!D.m.parent)){fixe(i,{x:0,y:-9,z:0,k:0},0,0,0,0);G.a[i]=null}}
  if(G.pose<2){const i=G.pose++,soir=airs.uGlow.value,c=E.c,sol=B.support(),f=B.esp.lueur??1;G.teintes[i].set(c[0],c[1],c[2]);G.teintes[2+i].set(c[0],c[1],c[2]);if(B.kind==='lanterne')bout.y-=.09*B.s;G.foyers[i].set(bout.x,bout.y,bout.z,(.30+.55*soir)*(.75+.5*B.chaud)*f);G.foyers[2+i].set(B.x,sol+.022,B.z,soir*(.55+.35*B.chaud)*max(0,1-(B.y-sol)*.6)*f)}
  G.fin=max(G.fin,t+.05)
 }
 Dragon.prototype.apres=function(d){if(!this.muet){if(!G.maille)monter9();vivreFeu(this,d)}}
 const animerAvant=animerBetes;animerBetes=function(){for(let i=0;i<4;i++)G.foyers[i].w=0;G.pose=0;animerAvant();if(G.maille)G.maille.visible=t<G.fin}
}
//@@ envol.js
'use strict'
const allures10={haut:1.30,pied:3.3,vite:13,elan:.20,saut:2.5}
function placeAupres10(q,p,ecart){const side=(q.cote10??=p===a?-1:1),back=versCote29(q,p,p.h+PI+side*.62),r=ecart+(p.ride?.7:0);return [p.x-sin(back)*r,p.z-cos(back)*r]}
function versCote29(q,p,back){
 if(p!==a||!roam.active||sheet||typeof camera!=='object')return back
 const x=camera.position.x-p.x,z=camera.position.z-p.z;if(hypot(x,z)<.8)return back
 const oeil=atan2(-x,-z),ici=angleDiff(atan2(p.x-q.x,p.z-q.z),oeil),L=hypot(q.x-p.x,q.z-p.z);let e=angleDiff(back,oeil);if(L>.3&&L<3.6&&abs(ici)<2.6&&ici*e<0)e=-e
 return oeil+(e<0?-1:1)*clamp(abs(e),1.32,2.15)}
function place10(x,z,r){const p=toTown(x,z);if(!roam.active||!(horsLice9(p)||p.z>18&&abs(p.x)<1.7))return {x,z};const o=settle(p,r),w=toWorld(o.x,o.z);return {x:w.x,z:w.z}}
function flanc10(p){const h=p.h+PI+2,x=p.x-sin(h)*.72,z=p.z-cos(h)*.72,o=place10(x,z,.2);return hypot(o.x-x,o.z-z)>.05?null:[x,z]}
function libre10(x,z,p){
 const P=place10(x,z,.34),dx=P.x-p.x,dz=P.z-p.z,L=hypot(dx,dz);if(L<.8){const k=L>.01?.8/L:0;P.x=p.x+(k?dx*k:.8);P.z=p.z+(k?dz*k:0)}return P
}
const PERCHOIR10={taille:.80,chat:[.237,-.124,.032,.08,.09,.20],renard:[.259,-.084,.023,-.10,.24,.10],hibou:[.249,.020,-.069,.31,-.02,.08],dragon:[.262,-.110,-.030,.14,.06,.20]},perchoir10=k=>PERCHOIR10[k]||PERCHOIR10.dragon
const epaule10=V();function surEpaule10(p,v){const m=p.hands?.[0];if(!m)return null;m.shoulder.getWorldPosition(v);const s=sin(p.h),c=cos(p.h);v.x-=c*.035;v.z+=s*.035;v.y+=.165;return v}
function percher10(p,q,v){if(!surEpaule10(p,v))return null;const [l,f,h]=perchoir10(q.kind),s=sin(p.h),c=cos(p.h);v.x-=c*l+s*f;v.z+=s*l-c*f;v.y+=h;return v}
function suivre10(q,p,d){
 if(d<=0)return;const B=q.bete,W=B.veut,A=q.air10??={mode:'sol',vx:0,vy:0,vz:0,t:0,cours:0,vp:0,calme:0,envie:14+hasard9(16),ronde:0},P=allures10,dans=!!roomNow
 const px=(p.x-(A.px??p.x))/d,pz=(p.z-(A.pz??p.z))/d,saut=hypot(px,pz)>40;A.px=p.x;A.pz=p.z;A.vpx=saut?0:vers9(A.vpx||0,px,9,d);A.vpz=saut?0:vers9(A.vpz||0,pz,9,d);A.vp=hypot(A.vpx,A.vpz);A.calme=A.vp<.25?A.calme+d:0;A.t+=d
 if(A.calin&&(A.mode!=='sol'||A.vp>.9||p.ride||A.t>9&&!B.geste))A.calin=0;const flanc=A.calin&&flanc10(p);if(A.calin&&!flanc)A.calin=0;let [gx,gz]=flanc||placeAupres10(q,p,1.28);const r31=A.calin?.2:A.mode==='sol'||A.mode==='pose'?corps31de(q):.24;if(!flanc&&A.mode==='sol'){const o=place10(gx,gz,r31);gx=o.x;gz=o.z}let dx=gx-q.x,dz=gz-q.z,L=hypot(dx,dz);if(L>9||saut&&L>4){q.x=gx;q.z=gz;q.y=level(gx,gz)+(A.mode==='sol'?0:P.haut);dx=dz=L=0;B.x=null;if(A.mode==='pose'){A.mode='vol';A.t=1}}
 const sol0=level(q.x,q.z);q.joy=max(0,q.joy-d);A.taille=vers9(A.taille??1,A.vers==='epaule'||A.mode==='epaule'?PERCHOIR10.taille:1,A.mode==='epaule'?9:2.6,d);const occupe=p.ride||p!==a||sheet||p.k||(typeof pastime==='object'&&pastime);if(p===a&&t-greeted<.1)q.joy=2.4
 if(A.mode==='sol'&&q.y-sol0>.45&&!sheet){A.mode='vol';A.t=1;A.vx=A.vpx;A.vz=A.vpz;A.vy=0}
 const change=m=>{A.mode=m;A.t=0}
 if(A.mode==='sol'){
  A.cours=A.vp>3.5||L>2.7||p.ride?A.cours+d:max(0,A.cours-d*2);const go=A.calin?L>.05&&B.geste!=='calin':L>(q.still>1.2?1.05:.34),v=go?min(P.pied,L*2.7+A.vp*.35+(A.calin?.22:0)):0;q.pace=mix(q.pace||0,v,min(1,d*7))
  if(go){const [X,Z]=A.calin?[gx,gz]:vers31(q,gx,gz),u=X-q.x,w=Z-q.z,U=hypot(u,w)||1,m=min(L,q.pace*d);glisse31(q,u/U*m,w/U*m,r31);q.h+=angleDiff(atan2(-u,-w),q.h)*min(1,d*8);q.still=0}else if(A.calin){
   q.still+=d;const f=p.h+.60;q.h+=angleDiff(f,q.h)*min(1,d*6);if(A.calin===1&&abs(angleDiff(f,q.h))<.35){A.calin=2;B.dire('calin',-1)}else if(A.calin===2&&B.geste!=='calin'){A.calin=0;q.still=1.3}}
  else{q.still+=d;if(!B.tourne10)q.h+=angleDiff(q.still>.8?angle(q,p)+(B.boude10?PI*.8:0):q.h,q.h)*min(1,d*3)}
  q.y=mix(q.y,sol0,min(1,d*16));A.envie-=q.still>5&&!B.dodo&&!dans&&p===a?d:0
  if(p===a&&!occupe&&!dans&&!A.calin&&A.calme>4.5&&q.still>3.5&&!B.geste&&!B.dodo&&(A.tendre=(A.tendre??3+hasard9(8))-d)<0){if(flanc10(p)){A.tendre=46+hasard9(50);A.calin=1;A.t=0}else A.tendre=5}
  if(A.calme>12&&q.still>8&&!A.calin&&!occupe&&!B.geste&&(A.sieste=(A.sieste??5)-d)<0){A.sieste=26+hasard9(30);A.vers='epaule';A.cours=0;change('elan')}
  else if(A.cours>.22||A.envie<0&&!B.geste){A.ronde=A.envie<0?4.6+hasard9(2.6):0;A.envie=22+hasard9(26);A.cours=0;A.tour=hasard9()<.5?-1:1;change('elan')}
 if(p===a&&!B.geste&&q.still>.8&&!B.dodo){
   const jeu=typeof pastime==='object'&&pastime?pastime.kind:'';if(jeu==='banc')q.still+=d*4;if(jeu==='repas'){if((A.faim=(A.faim??.7)-d)<0){A.faim=4+hasard9(3);B.dire('reclame')}}else A.faim=.7
   if(jeu==='peche'&&(A.guet=(A.guet??4)-d)<0){A.guet=9+hasard9(8);B.dire(hasard9()<.5?'penche':'reclame')}if(typeof speech==='object'&&speech){if(!A.ecoute){A.ecoute=1;B.dire('penche')}}else A.ecoute=0
   if(q.still>20&&A.calme>20&&(A.moue=(A.moue??hasard9(18))-d)<0){A.moue=70+hasard9(60);B.dire('boude')}}
 }else if(A.mode==='elan'){
  B.ramasse=1;q.still=0;q.y=mix(q.y,sol0,min(1,d*16));if(A.t>P.elan){A.vy=P.saut;A.vx=A.vpx*.4;A.vz=A.vpz*.4;change('vol')}
 }else if(A.mode==='epaule'){
  A.cours=A.vp>2.7||occupe||p.look?.compagnon!==q.kind?A.cours+d:max(0,A.cours-d);const v=percher10(p,q,epaule10);if(!v||A.cours>.25||A.t>A.reste){A.vers='';A.vx=A.vpx;A.vz=A.vpz;A.vy=1.5;q.still=0;change('vol')}else{q.x=v.x;q.y=v.y;q.z=v.z;q.still+=d;q.h+=angleDiff(p.h+perchoir10(q.kind)[3],q.h)*min(1,d*5);q.pace=0}
 }else{
  let hy=P.haut+(p.ride?.45:0)+.10*sin(t*1.7)+.05*sin(t*3.1),but=level(p.x,p.z),k=2.5,vmax=P.vite;if(dans)hy=min(hy,1.05)
  if(A.mode==='pose'){[gx,gz]=[A.lieu.x,A.lieu.z];but=level(gx,gz);const e=hypot(gx-q.x,gz-q.z);hy=clamp((e-.12)*.75,0,.9);k=2.1;vmax=2.4;if(A.vp>1.2&&A.t>.3){A.ronde=0;change('vol')}}
  else if(A.vers==='epaule'){const v=occupe||A.vp>1.6?null:percher10(p,q,epaule10);if(!v)A.vers='';else{gx=v.x;gz=v.z;const e=hypot(gx-q.x,gz-q.z);hy=v.y-but+min(.34,e*.8);k=3.1;vmax=3;if(e<.10&&abs(q.y-v.y)<.12){A.reste=24+hasard9(26);A.cours=0;q.still=0;B.cv.haut-=.8;change('epaule')}}}
  else if(A.ronde>0){A.ronde-=d;const u=atan2(q.x-p.x,q.z-p.z)+A.tour*.85,r=1.75;gx=p.x+sin(u)*r;gz=p.z+cos(u)*r;hy=1.05+.42*sin(A.t*1.5);k=2.9;vmax=3.4;if(A.vp>1.5)A.ronde=0}
  else if(A.calme>.9&&L<1.15&&A.t>1&&!p.ride){A.lieu=libre10(q.x+dx*.9,q.z+dz*.9,p);change('pose')}
  dx=gx-q.x;dz=gz-q.z;let ux=dx*k+(A.mode==='pose'?0:A.vpx*.86),uz=dz*k+(A.mode==='pose'?0:A.vpz*.86);const u=hypot(ux,uz);if(u>vmax){ux*=vmax/u;uz*=vmax/u}
  const g=1-Math.exp(-d*(A.mode==='pose'?5.5:3.8));A.vx+=(ux-A.vx)*g;A.vz+=(uz-A.vz)*g;q.x+=A.vx*d;q.z+=A.vz*d
  const sol=level(q.x,q.z),e=max(sol,but)+hy-q.y,vy=A.mode==='pose'?clamp(e*2.6,-1.25,.6)-(hy<.02?.16:0):clamp(e*2.4,-1.6,2.2);A.vy=vers9(A.vy,vy,A.t<.25?1.5:7,d);q.y+=A.vy*d;if(q.y<sol){q.y=sol;A.vy=max(0,A.vy)}
  const v=hypot(A.vx,A.vz),vers=v>.7?atan2(-A.vx,-A.vz):A.mode==='pose'?angle(q,p):p.h;q.h+=angleDiff(vers,q.h)*min(1,d*mix(3.2,6.5,clamp(v/3)));q.still=0;q.pace=v
  if(A.mode==='pose'&&q.y-sol<.012){A.cours=0;A.vx=A.vy=A.vz=0;q.pace=0;change('sol')}
 }
 const bas=q.y-level(q.x,q.z)<.7;if(bas&&A.mode!=='elan'&&A.mode!=='epaule'){ecarter(q,p,p.ride?.95:A.calin?.50:.66);if(p!==a)ecarter(q,a,.55)}
 else if(A.mode!=='epaule'&&A.mode!=='elan'&&A.vers!=='epaule'&&q.y<p.floor+(p.ride?3.2:2.35))ecarter(q,p,p.ride?1.25:.95)
 if(roam.active&&A.mode!=='epaule'&&A.vers!=='epaule'){const p0=toTown(q.x,q.z);if(horsLice9(p0)||p0.z>18&&abs(p0.x)<1.7){const o=settle(p0,r31),w=toWorld(o.x,o.z);q.x=w.x;q.z=w.z}else bound(q,radius)}
 W.vol=A.mode==='vol'||A.mode==='pose'?1:0;const perche=A.mode==='epaule';W.assis=!W.vol&&(perche?q.still<2.2:A.mode==='sol'&&!A.calin&&q.still>1.7&&q.still<16)?1:0;W.couche=!W.vol&&!A.calin&&(perche?q.still>=2.2:q.still>=16)?1:0;W.dodo=perche?q.still>4.5?1:0:q.still>38?1:0;W.joie=q.joy>.2?1:0;B.vise=regarde9(q,p);B.appui=perche?q.y:null
 const y=feter(q,d,sol0);A.pli=vers9(A.pli||0,perche?1:0,7,d);const [,,,,nez9,pen9]=perchoir10(q.kind);q.g.position.set(q.x,q.y+y,q.z);q.g.rotation.order='YXZ';q.g.rotation.set(nez9*A.pli,q.h+(q.tour9||0),pen9*A.pli);q.g.scale.setScalar(1.15*A.taille)
}
//@@ aire.js
'use strict'
const famille10=all=>{const D=sheet.famille==='dragon';return Object.fromEntries(Object.entries(all).filter(([k])=>estDragon10(k)===D||!D&&k===purse.worn.compagnon).sort((p,q)=>D?p[1].price-q[1].price:0))}
const etalage10=()=>sheet&&(sheet.tab==='compagnon'||sheet.tab==='parure'||cuve12.bete())
Object.defineProperty(wares,'dragon',{value:{label:'Dragons',items:{}},enumerable:false})
{
 const normer=()=>{if(sheet?.tab==='dragon'){sheet.tab='compagnon';sheet.famille='dragon';if(!estDragon10(trying||purse.worn.compagnon)&&!sheet.pris){sheet.pris=1;essayer10('dragonnet')}}}
 const viser=aim;aim=function(){normer();viser();if(sheet?.tab==='parure'){sheet.zoom=(innerWidth<=680&&innerHeight>innerWidth*.8)?3.5:3.4;sheet.turn+=.10;if(!estDragon10(a.look?.compagnon))essayer10(purse.owned.compagnon.find(estDragon10)||'dragonnet')}}
 const rendre=renderSheet;renderSheet=function(){
  normer();const C=wares.compagnon,tout=C.items,deux=sheet?.tab==='compagnon'&&sheet.shop.tabs.includes('dragon');if(deux)C.items=famille10(tout);try{rendre()}finally{C.items=tout}if(!sheet)return;const T9=$('#sheetTabs'),shop=sheet.shop;if(!T9?.children||!shop.tabs.includes('dragon'))return
  shop.tabs.forEach((k,i)=>{const b=T9.children[i];if(!b||k!=='compagnon'&&k!=='dragon')return;const on=sheet.tab==='compagnon'&&(k==='dragon')===(sheet.famille==='dragon');b.className=on?'on':'';b.setAttribute?.('aria-pressed',String(on));b.onclick=()=>{sheet.tab=k;sheet.famille=k==='dragon'?'dragon':'';sheet.pris=0;trying=null;redress();aim();renderSheet()}})
  if(sheet.famille==='dragon'&&sheet.tab==='compagnon')tirelire10()
  if(sheet.tab==='parure'&&!estDragon10(purse.worn.compagnon))$('#sheetNote').textContent='Une parure pour dragon. Choisis d\u2019abord le tien à l\u2019onglet Dragons.'
 }
}
shops.find(s=>s.id==='menagerie').tabs=['compagnon','dragon','parure','monture']
{const ouvrir=openSheet;openSheet=function(shop){if(shop.id==='armoire'&&!shop.tabs.includes('parure')&&estDragon10(purse.worn.compagnon))shop.tabs.splice(shop.tabs.indexOf('compagnon')+1,0,'parure');ouvrir(shop)}}
function essayer10(k){trying=k;dress(a,{...myLook(),compagnon:k})}
function tirelire10(){
 const k=trying||purse.worn.compagnon,w=wares.compagnon.items[k],n=$('#sheetNote');if(!w||purse.owned.compagnon.includes(k)||typeof document.createElement!=='function'||!n?.append)return
 const j=document.createElement('i');j.className='jauge10';const q=Math.round(clamp(purse.coins/w.price)*100);j.style.cssText='display:block;height:10px;margin-top:8px;border-radius:6px;border:1px solid #140b06;box-shadow:inset 0 1px 3px #000a;background:linear-gradient(90deg,#e0a63a,#ffe08a '+q+'%,#2a1a10 '+q+'%)';j.setAttribute('role','img');j.setAttribute('aria-label',min(purse.coins,w.price)+' pièces sur '+w.price);n.append(j)
}
let oeuf10=null
function oeufDe10(k){
 if(!oeuf10){
  const n=26,moitie=haut=>{const P=[],C=[],I=[],N=haut?7:8;for(let j=0;j<=N;j++)for(let i=0;i<=n;i++){const z=(i%2?.055:-.055)*(j===0?1:0),v=haut?mix(.58+z,1,j/N):mix(.58+z,0,j/N),y=v*.46,r=.165*sin(PI*clamp(v,0,1)**.86)**.62*(1-.10*v),h=i/n*tau;P.push(sin(h)*r,y,cos(h)*r);const t1=.5+.5*sin(h*5+v*19)*sin(h*3-v*13);C.push(t1,v,0)}for(let j=0;j<N;j++)for(let i=0;i<n;i++){const o=j*(n+1)+i;haut?I.push(o,o+1,o+n+1,o+1,o+n+2,o+n+1):I.push(o,o+n+1,o+1,o+1,o+n+1,o+n+2)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return g}
  const u={cA:{value:new T.Color()},cB:{value:new T.Color()},cL:{value:new T.Color()},fente:{value:0},uTime:airs.uTime},m=new T.MeshPhongMaterial({specular:0x99907c,shininess:46,side:T.DoubleSide,vertexColors:true});if(mirrorSky)m.envMap=mirrorSky;m.reflectivity=.10
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vO;').replace('#include <begin_vertex>','#include <begin_vertex>\nvO=position;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 cA,cB,cL;uniform float fente,uTime;varying vec3 vO;float h1(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}float n1(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}')
   .replace('#include <color_fragment>','float t9=smoothstep(.50,.62,n1(vO*21.)*.72+n1(vO*60.)*.28);diffuseColor.rgb=mix(mix(cA,vec3(1.),.28*smoothstep(.0,.46,vO.y)),cB,t9*.85)*(.9+.16*n1(vO*140.));if(!gl_FrontFacing)diffuseColor.rgb=vec3(.96,.90,.78);')
   .replace('#include <emissivemap_fragment>','float f9=abs(n1(vO*11.+3.)-.5)+.10*n1(vO*46.);float c9=smoothstep(.055*fente,.0,f9)*step(.01,fente);totalEmissiveRadiance+=cL*c9*(1.3+.5*sin(uTime*17.));diffuseColor.rgb*=1.-c9*.7;')}
  const g=group(world),h=new T.Mesh(moitie(true),m),b=new T.Mesh(moitie(false),m);h.castShadow=b.castShadow=true;g.add(h,b);g.visible=false;oeuf10={g,h,b,u}
 }
 const c=pelages[k].c,u=oeuf10.u;u.cA.value.setHex(c[0]);u.cB.value.setHex(c[3]===c[0]?c[1]:c[8]);u.cL.value.setHex(c[11]);return oeuf10
}
coulisse10.push(()=>oeufDe10('dragonnet').h)
const salut10={dragonnet:'grand',givre:'penche',orage:'grand',foret:'penche',cristal:'ailes',lanterne:'fete',ombre:'cache',corail:'penche'}
function vitrine10(q,d){
 const B=q.bete,yw=sheet.yaw,cx=sin(yw),cz=cos(yw),rx=cz,rz=-cx,S=tabouret9(),px=a.x+cx*1.34+rx*.34,pz=a.z+cz*1.34+rz*.34,py=a.floor+.442,w=B.veut,face=yw+PI-.10,O=oeuf10;S.visible=true;S.position.set(px,a.floor,pz)
 if(!q.scene){q.scene=1;q.t10=0;q.phase10=0;q.achat=0;q.joy=0;q.tour9=0;q.x=px-rx*1.5-cx*.3;q.z=pz-rz*1.5-cz*.3;q.y=py+1.15;B.x=null;B.geste='';B.memoire=[];B.boude10=B.tourne10=false;q.air10=null}
 q.t10+=d;q.still+=d;const s=q.t10;B.calme=B.sage=false;B.face=true;Object.assign(w,{vol:0,assis:0,couche:0,dodo:0,joie:0});B.incline=.06*sin(t*.6);B.u.uAppoint.value=vers9(B.u.uAppoint.value,appoint9(),5,d);B.vise=oeillade9(B,...camera.position);if(O)O.g.visible=false
 let x=px,y=py,z=pz,h=face,k=1,tourne=0
 if(q.achat>0){
  q.achat-=d;const u=q.dure10-q.achat,E=oeufDe10(q.kind),nait=2.25,f=lisse9(.55,2.1,u),bouge=u<nait?(W10(.50,.60,.72,.86,u)+1.3*W10(1.05,1.15,1.30,1.48,u)+1.8*W10(1.62,1.72,2.0,2.2,u)):0;E.g.visible=u<nait+1.1
  E.u.fente.value=f;const ap=ease(clamp(u/.35)),r=.17*bouge*sin(u*27);E.g.position.set(px+rx*r*.12,py-.012+.05*abs(sin(u*27))*bouge*.3+(1-ap)*.5,pz+rz*r*.12);E.g.rotation.set(0,face,r);E.g.scale.setScalar(1.12*ap)
  if(q.coup10<3&&u>[.55,1.10,1.66][q.coup10]){q.coup10++;foley(1500-250*q.coup10,700,.05,.07);tone(700+q.coup10*90,500,.05,'square',.02);if(!B.muet&&braises.grain)for(let i=0;i<4+q.coup10*2;i++)braises.grain(2,px,py+.27,pz,hasard9(-.6,.6),.5+hasard9(.6),hasard9(-.6,.6),.5,.010,(souffles10[q.kind]||{}).c,3)}
  const o=max(0,u-nait);E.h.position.set(-.30*o,.27+(o?1.7*o-2.6*o*o:0)-.27,.35*o);E.h.rotation.set(o*5,0,o*3.4);E.b.position.y=0;E.b.scale.setScalar(o?max(.001,1-lisse9(.55,1.05,o)):1);if(o>1)E.h.scale.setScalar(max(.001,1-lisse9(.8,1.05,o)));else E.h.scale.setScalar(1)
  if(u<nait){q.g.visible=false;k=.3;B.x=null}
  else{
   if(!q.ne10){q.ne10=1;q.g.visible=true;B.reprendre();B.x=null;B.dire('fete');voix9(q.kind);cheer?.(.8);B.cv.saut=2.2;later(()=>B.m.parent&&B.souffle10?.('haut'),160)}
   const v=u-nait,av=.90,co=.74,ax=a.x+cx*av+rx*co,az=a.z+cz*av+rz*co,sol=level(ax,az),va=lisse9(1.0,1.9,v)*(1-lisse9(6.4,7.4,v)),haut=.30*sin(PI*clamp((v-.95)/1.0))+.30*sin(PI*clamp((v-6.35)/1.1));k=mix(.62,1,ease(clamp(v/.7)));x=mix(px,ax,va);z=mix(pz,az,va);y=mix(py,sol,va)+haut
   const vole=v>.9&&v<1.98||v>6.3&&v<7.45;w.vol=vole?1:0;B.appui=vole?null:va>.5?sol:py;if(vole)B.appui=va>.5?sol:py;h=mix(h,h+angleDiff(angle({x,z},a),h),lisse9(1.2,1.8,v)*(1-lisse9(6.2,6.8,v)));B.vise=v>1.2&&v<6.2?oeillade9(B,a.x,a.floor+1.5,a.z):B.vise
   if(v>2.1&&q.ne10===1){q.ne10=2;B.dire('reclame')}w.assis=v>2.1&&v<6.2?1:0;w.joie=v<1.6?1:0
  }
  if(q.achat<=0){q.t10=3;q.phase10=2;q.g.visible=true;E.g.visible=false}
 }else{
  const u=clamp(s/1.35),e=1-(1-u)**2.2;if(u<1){x=mix(px-rx*1.5-cx*.3,px,e);z=mix(pz-rz*1.5-cz*.3,pz,e);y=py+1.15*(1-e)**1.35+.10*sin(PI*u);w.vol=1;h=face+.9*(1-e)}else{
   w.assis=s>2.2?1:0;if(q.phase10<1){q.phase10=1;B.suite=99}if(q.phase10<2&&s>2.0){q.phase10=2;B.dire('anneau')}if(q.phase10<3&&s>5.6){q.phase10=3;w.assis=0;B.dire(salut10[q.kind]||'penche');B.suite=3}if(q.phase10>=3&&s<9.5)w.assis=B.geste==='grand'||B.geste==='fete'||B.geste==='ailes'?0:1
   const c=(s-10)%17;if(s>10&&!sheet.fixe)tourne=tau*ease(clamp(c/8));if(s>10&&c<8){B.vise=abs(angleDiff(tourne,0))<1.4?B.vise:null;if(B.geste==='anneau'||B.geste==='eternue')B.tait()}}
  B.appui=py
 }
 h+=tourne;S.rotation.y=tourne;q.x=x;q.z=z;q.y=y;q.h=h;B.socle=false;q.g.position.set(x,y,z);q.g.rotation.set(0,h,0);q.g.scale.setScalar(1.15*k*min(1,.6+s*1.6));return true
}
const W10=(a,b,c,d,x)=>lisse9(a,b,x)*(1-lisse9(c,d,x))
function eclore10(q){if(!q?.bete||!estDragon10(q.kind)||!etalage10())return false;q.achat=q.dure10=9.9;q.coup10=0;q.ne10=0;q.t10=3;q.phase10=3;q.g.visible=false;return true}
{const pres=B=>roam.active&&!B.muet&&!B.calme&&B.kind!=='ombre'&&hypot(B.x-a.x,B.z-a.z)<5;Dragon.prototype.battement=function(){if(pres(this))foley(330+hasard9(120),120+hasard9(40),.10+hasard9(.04),.014+hasard9(.010))};const avant=Dragon.prototype.touche;Dragon.prototype.touche=function(){avant?.call(this);if(pres(this))foley(150+hasard9(50),70,.07,.022)}}
const pieces10={collier:'collier',echarpe:'echarpe',selle:'collier selle',casque:'collier casque'}
Dragon.prototype.parer=function(k){if(k===this.porte10&&this.parure10)return;this.porte10=k;const n=pieces10[k]||pieces10.collier,p=k==='selle'?n:n+' dos';if(this.parure10===p)return;this.parure10=p;if(this.F.h.v===2)this.m.geometry=forme10(this.F,p,this.loin10)}
{const avant=Dragon.prototype.habiller;Dragon.prototype.habiller=function(look){avant.call(this,look);this.parer(look?.parure)}}
{const avant=palOf;palOf=(p,kind)=>{const q=avant(p,kind);if(q?.bete instanceof Dragon)q.bete.parer(p.look?.parure);return q}}
{const avant=Dragon.prototype.pose;Dragon.prototype.pose=function(){if(this.F.loin&&!this.muet){const L=hypot(camera.position.x-this.x,camera.position.z-this.z),loin=!this.face&&L>(this.loin10?10:11);if(loin!==!!this.loin10){this.loin10=loin;this.m.geometry=forme10(this.F,this.parure10||'collier dos',loin)}if(loin&&L>15&&(this.saute10=!this.saute10))return}avant.call(this)}}
{const avant=stagePhoto;stagePhoto=(k,id)=>{
 if(k!=='parure')return avant(k,id);const n=estDragon10(a.look?.compagnon)?a.look.compagnon:'dragonnet',o=portrait9(n);habillerMannequin();mannequin.root.visible=false;if(!o){booth.clear();return [[0,.6,-2],[0,.4,0]]}
 booth.clear();booth.add(o.g);const B=modeles9.get(n).q.bete,g=B.m.geometry;B.parer(id);const vues={selle:[[1.05,.86,-1.05],[0,.34,.02]],casque:[[-.62,.86,-1.18],[0,.62,-.16]]}[id]||[[-.50,.60,-1.22],[0,.42,-.10]];later(()=>B.parer(purse.worn.parure),0);return vues}
}
for(const k in couvee10)poses9[k]=[.475,1.86,.34]
function nidDe10(M,k,x,z){
 const C=pelages[k].c,X=x+.58,Z=z-.12,rond=(n,r,f,h0=.4)=>{for(let i=0;i<n;i++){const h=i*tau/n+h0;f(X+r*sin(h),Z+r*cos(h),i,h)}}
 if(k==='dragonnet')rond(6,.05,(u,v,i)=>M.ball(u,.022,v,.030,.024,.028,i%2?0x2b2226:0x4a2a22,0,6,{glow:i%2?0:.9}))
 else if(k==='givre'){M.ball(X,.012,Z,.105,.050,.095,0xf4faff,0,10);M.ball(X+.045,.020,Z-.05,.055,.040,.050,0xffffff,0,8);for(let i=0;i<3;i++)M.lathe(X-.03+.045*i,.03,Z+.02*(i-1),[[.012,0],[.014,.05],[0,.085+.02*i]],0xa9dcf6,0,5,{rz:.25*(i-1)})}
 else if(k==='orage'){for(let i=0;i<5;i++)M.ball(X+(i-2)*.042,.036+.016*(i%2),Z+.018*((i*7)%3-1),.046,.036,.042,i%2?0x7f8fbf:0x55659a,0,8)}
 else if(k==='foret')rond(5,.055,(u,v,i)=>{const h=.05+.018*(i%3);M.lathe(u,0,v,[[.012,0],[.009,h]],0xe9d3a0,0,6);M.ball(u,h,v,.030,.018,.030,i%2?0xcb3a20:0xd98a3a,0,8)})
 else if(k==='cristal')rond(6,.045,(u,v,i,h)=>M.lathe(u,0,v,[[.012,0],[.018,.03],[.014,.07+.012*(i%3)],[0,.10+.018*(i%3)]],i%2?C[7]:C[6],0,6,{rx:.35*cos(h),rz:-.35*sin(h)}))
 else if(k==='lanterne'){M.lathe(X,.0,Z,[[.028,0],[.030,.012],[.062,.040],[.066,.070],[.060,.100],[.028,.124],[.026,.136],[0,.138]],0xffb545,0,12,{glow:.8});for(const y of [.006,.130])M.lathe(X,y,Z,[[.031,-.008],[.034,0],[.031,.008]],0xd92b1c,0,12)}
 else if(k==='ombre')rond(7,.060,(u,v,i)=>M.ball(u,.018+.006*(i%2),v,.022,.018,.022,i%3?0x4b3a8a:0x9adcff,0,6,{glow:i%3?0:.7}))
 else{M.ball(X,.026,Z,.050,.030,.044,0xffdcb6,0,10);rond(4,.075,(u,v,i,h)=>M.lathe(u,0,v,[[.014,0],[.011,.045],[.014,.052],[0,.066]],i%2?0xf2573e:0xff8f7a,0,6,{rz:.25*sin(h*3)}))}
}
const estMien10=()=>{const q=pals.get(a);return q?.bete instanceof Dragon&&q.g.visible?q:null}
listeners.push((name,e)=>{
 if(name==='draw')return;if(name==='round'||name==='town')for(const q of pals.values())if(q.bete instanceof Dragon){q.air10=null;q.scene=0;q.achat=0;q.g.scale.setScalar(1.15);Object.assign(q.bete,{appui:null,regard10:null,face:false,boude10:false,tourne10:false,geste:''});if(oeuf10)oeuf10.g.visible=false}
 const q=estMien10();if(!q||!roam.active)return;const B=q.bete,sol=q.air10?.mode==='sol'&&!B.dodo
 if(name==='salute'){q.joy=0;if(sol){B.dire('salue');if(q.air10&&hypot(q.x-a.x,q.z-a.z)<3){q.air10.tendre=1.2;q.air10.calme=max(q.air10.calme,3.3)}}else B.dire('regardevol')}
 else if(name==='smashed'||name==='smash'){if(sol&&q.still>.3)B.dire('sursaut')}
 else if(name==='look'&&!sheet&&sol)B.dire('admire')
 else if(name==='service'&&sol)B.dire('grand')
 else if(name==='end'&&e?.win)q.joy=4
})
//@@ livrees.js
'use strict'
const robes9={
 chat:[
  {id:'reglisse',nom:'Noir à gants blancs',prix:0,c:[0x34303f,0x25222f,0xf8f3ec,0x17141d,0xe99aa6,0xd9808e,0x34303f],iris:[0x2f9a4c,0xd6f58c],lustre:.62},
  {id:'tigre',nom:'Tigré gris',prix:60,masque:'tigre',c:[0xa3937e,0x83735f,0xf4ead9,0x2d251f,0xd99a8c,0xb9655c,0xa3937e],iris:[0x5d8a2a,0xe6e27a],motif:1,mot:[48,.22,.92,0],lustre:.34},
  {id:'roux',nom:'Tigré roux',prix:60,masque:'tigre',c:[0xe89a4e,0xd9803a,0xfff2df,0xb4521c,0xf0a890,0xd9806e,0xe89a4e],iris:[0xb8721a,0xffd865],motif:1,mot:[48,.18,.85,0],lustre:.34},
  {id:'siamois',nom:'Siamois',prix:80,masque:'siamois',c:[0xf0e2cb,0xdcc7a8,0xf8f0e2,0x3c2a26,0xb98a80,0x4a302c,0xf0e2cb],iris:[0x1f6fd0,0x9fdcff],bords:[.002,.020,.002],lustre:.40},
  {id:'calico',nom:'Trois couleurs',prix:80,masque:'calico',c:[0xf6efe4,0xf6efe4,0xfbf6ee,0x2f2830,0xeaa3a3,0xdd8d92,0xe38a3c],iris:[0x9a7a1c,0xf4d768],lustre:.38},
  {id:'chartreux',nom:'Chartreux',prix:60,masque:'uni',c:[0x7f8da3,0x6b788e,0xb9c3d1,0x4d586b,0x8a7f8f,0x565064,0x7f8da3],iris:[0xc26a10,0xffb83a],lustre:.55,long:1.15},
  {id:'norvegien',nom:'Chat des forêts',forme:'angora',prix:120,masque:'norvegien',c:[0x9a7a58,0x7a5c40,0xf8f0e2,0x2c211b,0xd99a8c,0xb9655c,0x9a7a58],iris:[0x4f8f3a,0xe0ea80],motif:1,mot:[44,.20,.80,0],lustre:.30},
  {id:'neige',nom:'Angora blanc',forme:'angora',prix:120,masque:'uni',c:[0xf7f3ee,0xf0eae4,0xffffff,0xd9d2cc,0xf2b0b0,0xe89aa0,0xf7f3ee],iris:[0x2a7fd8,0xa6e0ff],lustre:.34}],
 chien:[
  {id:'biscuit',nom:'Beagle',prix:0,c:[0xd09650,0xb57b3c,0xfbf0dc,0x2d2327,0xd98a86,0x2a1c1b,0x8c4c27],iris:[0x6d3b16,0xd99142],bords:[.002,.010,.002],lustre:.36},
  {id:'border',nom:'Border collie',forme:'border',prix:100,c:[0x26232b,0x1c1a21,0xf9f5ee,0x121015,0xb98a88,0x1d1718,0x26232b],iris:[0x5f3414,0xd08a3e],lustre:.60},
  {id:'merle',nom:'Border bleu merle',forme:'border',masque:'border',prix:120,c:[0x8f9db0,0x7f8da2,0xf9f5ee,0x2b2c36,0xb98a88,0x241c1e,0xc98a55],iris:[0x2f78c8,0xb5e2ff],motif:5,mot:[15,.56,.95,.10],lustre:.40},
  {id:'bouvier',nom:'Bouvier des montagnes',forme:'bouvier',prix:140,c:[0x231f24,0x1a171b,0xfbf6ee,0x121013,0xb98a88,0x191415,0xb5642c],iris:[0x54300f,0xc07c34],lustre:.55},
  {id:'shiba',nom:'Shiba roux',forme:'shiba',prix:120,c:[0xdc8a45,0xc9712f,0xfff4e4,0x9a4e1e,0xe0a090,0x241817,0xdc8a45],iris:[0x4f2a10,0xb8752e],bords:[.006,.002,.002],lustre:.28},
  {id:'levrier',nom:'Lévrier sable',forme:'levrier',prix:120,c:[0xd9b382,0xc79a66,0xfdf6ea,0x7a5636,0xd39a90,0x2c2020,0xd9b382],iris:[0x5f3414,0xc98a3e],lustre:.42},
  {id:'bleu',nom:'Lévrier bringé',forme:'levrier',masque:'levrier',prix:120,c:[0x9a7c5c,0x84684c,0xfaf4ea,0x46352a,0xa58580,0x201818,0x9a7c5c],iris:[0x54300f,0xb87a34],motif:4,mot:[150,.34,.72,0],lustre:.42},
  {id:'dalmatien',nom:'Dalmatien',masque:'dalmatien',prix:100,c:[0xf8f5ef,0xf3efe8,0xffffff,0x1e1b20,0xd99a98,0x1d1718,0xf8f5ef],iris:[0x54300f,0xc07c34],motif:3,mot:[25,.30,.40,.04],lustre:.34}],
 renard:[
  {id:'cannelle',nom:'Rousse',prix:0,c:[0xe0742c,0xc9561e,0xfff4e4,0x33201c,0xe9b496,0x241817,0xe0742c],iris:[0xb0600e,0xffcc55],lustre:.30},
  {id:'argente',nom:'Argentée',masque:'argente',prix:120,c:[0x35343d,0x26252d,0xf6f4f2,0x1a191f,0x8a7476,0x181315,0x35343d],iris:[0xb8761a,0xffd964],lustre:.45,pointe:[0xd5dae4,.22]},
  {id:'croise',nom:'Croisée',masque:'croise',prix:100,c:[0xc9793c,0xa85f2c,0xf6e8d2,0x2b1f1f,0xd9a58c,0x241817,0xc9793c],iris:[0xa8660e,0xffc850],bords:[.003,.014,.002],lustre:.30},
  {id:'polaire',nom:'Polaire',forme:'polaire',prix:140,c:[0xf5f6fa,0xeceff6,0xffffff,0xc9d1de,0xb59a9c,0x2a2326,0xf5f6fa],iris:[0x9a5a14,0xf2b04a],lustre:.30},
  {id:'fennec',nom:'Fennec des sables',forme:'fennec',prix:140,c:[0xecc88c,0xdcae6c,0xfff6e6,0x5a3a26,0xf0b9a0,0x2a1c1b,0xecc88c],iris:[0x5a3210,0xc88a3c],bords:[.008,.006,.002],lustre:.26}],
 hibou:[
  {id:'minerve',nom:'Moyen-duc',prix:0,c:[0xa67a4e,0x7d5533,0xf8ebd0,0x4a2f1e,0xcf9a5c,0x5a3a26,0xe2c79c],iris:[0xe8860e,0xffe063],lustre:.20,mot:[.85,0,0,0],mot2:[.5,.85,0,0]},
  {id:'grandduc',nom:'Grand-duc',prix:120,masque:'minerve',c:[0xb98a52,0x6a4a30,0xf0d9ae,0x2a1c15,0xcf9a5c,0x33211a,0xd0a467],iris:[0xe0560a,0xffae3a],lustre:.20,mot:[1,0,0,0],mot2:[.8,.95,0,0]},
  {id:'lune',nom:'Petit-duc gris',prix:120,masque:'minerve',c:[0x8f98a6,0x6a7485,0xeef1f5,0x3a404e,0xc9b28a,0x3f4656,0xc3cad6],iris:[0xc9a012,0xfff07a],lustre:.20,mot:[.8,0,0,0],mot2:[.55,.80,1,0]},
  {id:'effraie',nom:'Dame blanche',forme:'effraie',prix:140,c:[0xdcae6c,0xb98f62,0xfffaf0,0x5a4334,0xe9c9a4,0xa9743c,0xf6e6cc],iris:[0x1a1010,0x4a2c1c],pupille:.62,lustre:.20,motif:1,mot:[.35,0,0,0],mot2:[.18,.75,1,0]},
  {id:'harfang',nom:'Harfang des neiges',forme:'harfang',prix:160,c:[0xf4f6fa,0xe9edf4,0xffffff,0x4d5364,0xd9c9b0,0x39404e,0xe6ebf3],iris:[0xe0a00a,0xfff06a],lustre:.22,motif:2,mot:[0,.55,.62,0],mot2:[.12,0,0,0]}]
}
const parures9={
 chat:[{id:'grelot',nom:'Collier à grelot',prix:0},{id:'noeud',nom:'N\u0153ud papillon',prix:30},{id:'aucun',nom:'Rien',prix:0}],
 chien:[{id:'medaille',nom:'Collier à médaille',prix:0},{id:'bandana',nom:'Bandana',prix:30},{id:'aucun',nom:'Rien',prix:0}],
 renard:[{id:'foulard',nom:'Foulard noué',prix:0},{id:'medaille',nom:'Collier à médaille',prix:30},{id:'aucun',nom:'Rien',prix:0}],
 hibou:[{id:'ruban',nom:'Ruban et parchemin',prix:0},{id:'noeud',nom:'N\u0153ud papillon',prix:30},{id:'aucun',nom:'Rien',prix:0}]}
const cleForme9=(k,id)=>{const o=robes9[k]?.find(o=>o.id===id)||robes9[k]?.[0];return o?.forme?k+'-'+o.forme:k}
let essai9=null,acheterLivree9=null
const sansMaitre9={chat:['calico','roux','tigre'],chien:['dalmatien','biscuit'],hibou:['lune','minerve'],renard:['cannelle']},compte9={}
function livreeDe9(k,look){
 const L=robes9[k],P=parures9[k];if(look?.livrees)return look.livrees[k]||[L[0].id,P[0].id]
 if(!look)return [sansMaitre9[k][(compte9[k]=(compte9[k]??-1)+1)%sansMaitre9[k].length],P[0].id]
 let n=7;for(const c of [look.armure,look.cape,look.cimier,look.heaume,look.ecu,look.blason].join())n=(n*31+c.charCodeAt(0))%9973;const T=L.filter(o=>!o.forme||menagerie9.formes.has(k+'-'+o.forme));return [T[n%T.length].id,P[n%2].id]
}
{
 const ranger=()=>{const B=purse.betes&&typeof purse.betes==='object'?purse.betes:{},W=purse.worn.livrees&&typeof purse.worn.livrees==='object'?purse.worn.livrees:{};purse.betes={};purse.worn.livrees={}
 for(const k in robes9){const garde=(l,L)=>[...new Set([L[0].id,...L.filter(o=>!o.prix).map(o=>o.id),...(Array.isArray(l)?l:[])])].filter(id=>L.some(o=>o.id===id)),o=purse.betes[k]={r:garde(B[k]?.r,robes9[k]),p:garde(B[k]?.p,parures9[k])},w=Array.isArray(W[k])?W[k]:[];purse.worn.livrees[k]=[o.r.includes(w[0])?w[0]:robes9[k][0].id,o.p.includes(w[1])?w[1]:parures9[k][0].id]}}
 suitesBourse.push(ranger);ranger()
}
const mienne9=k=>essai9?.k===k?essai9.v:purse.worn.livrees[k]
async function chercherForme9(cle){
 const r=await fetch('bete-'+cle+'.txt?v=20');if(!r.ok)throw r.status
 const raw=atob((await r.text()).trim()),b=new Uint8Array(raw.length);for(let i=0;i<raw.length;i++)b[i]=raw.charCodeAt(i);const F=lireBete(b.buffer);F.cle=cle;recevoirBete(F);return F
}
{
 const vouloir=vouloirBete,recevoir=recevoirBete,vetir=vetirBete
 vouloirBete=cle=>{const k=cle.split('-')[0];if(!robes9[k])return vouloir(cle);if(!menagerie9.actif||demandes9.has(cle)||menagerie9.formes.has(cle)||typeof fetch!=='function'||typeof document.createElement!=='function')return;demandes9.add(cle);chercherForme9(cle).catch(()=>{later(()=>demandes9.delete(cle),9000)})}
 recevoirBete=F=>{
  if(!robes9[F.nom])return recevoir(F);menagerie9.formes.set(F.cle||F.nom,F);for(const q of [...menagerie9.vives])if(q.kind===F.nom)vetirBete(q)
  if(typeof photos==='object')for(const k of [...photos.keys()])if(k.startsWith('livree:'+F.nom)||k==='compagnon:'+F.nom)photos.delete(k);if(typeof sheet!=='undefined'&&sheet?.tab==='compagnon'&&typeof renderSheet==='function')renderSheet()
 }
 vetirBete=q=>{
  if(!robes9[q.kind])return vetir(q);if(!menagerie9.actif)return
  const [robe,acc]=q.livree9??=livreeDe9(q.kind,q.look9),cle=cleForme9(q.kind,robe);let F=menagerie9.formes.get(cle),r=robe;if(!F){vouloirBete(cle);if(q.bete)return;F=menagerie9.formes.get(q.kind);r=undefined;if(!F){vouloirBete(q.kind);return}}
  if(q.bete?.F===F){q.bete.robe(r,acc);return}
  const vieux=q.m,B0=q.bete,B=q.bete=new Bete(F,q.parent,q.look9,r,acc);q.m=B.m;q.m.castShadow=vieux.castShadow;q.parent.remove(vieux);vieux.material.dispose()
  if(B0){B0.quitter?.();vieux.skeleton?.dispose();Object.assign(B.veut,B0.veut);for(const n of ['calme','sage','face','muet','socle','finesse9'])B[n]=B0[n];B.u.uAppoint.value=B0.u.uAppoint.value;B.reprendre()}
 }
 const pal=palOf;palOf=function(p,kind){const q=pal(p,kind);if(q&&robes9[q.kind]&&p===a){const v=mienne9(q.kind);if(!q.livree9||q.livree9[0]!==v[0]||q.livree9[1]!==v[1]){q.livree9=[...v];if(menagerie9.actif)vetirBete(q)}}return q}
 const portrait=portrait9;portrait9=function(id){if(robes9[id]){const q=modeles9.get(id)?.q,v=mienne9(id);if(q&&(q.livree9?.[0]!==v[0]||q.livree9?.[1]!==v[1])){q.livree9=[...v];vetirBete(q)}}const r=portrait(id),B=modeles9.get(id)?.q.bete;if(B&&robes9[id])B.finesse9=8;return r}
 const poser=stagePhoto;stagePhoto=function(k,id){
  if(k!=='livree')return poser(k,id);const [kind,robe,acc]=id.split('/'),F=menagerie9.formes.get(cleForme9(kind,robe));habillerMannequin();mannequin.root.visible=false;booth.clear();if(!F){vouloirBete(cleForme9(kind,robe));return [[0,.5,-1.6],[0,-3,0]]}
  const g=new T.Group();booth.add(g);const B=new Bete(F,g,myLook(),robe,acc);B.muet=B.socle=true;B.finesse9=8;B.m.castShadow=false;B.u.uAppoint.value=appoint9()+.12;B.veut.assis=B.oiseau?0:1;const h=F.os[F.id.tete].rest.y,an=-.42,far=1.42,eye=[-far*sin(an),h*.86+.10,-far*cos(an)];for(let i=0;i<60;i++){B.suite=9;B.vise=null;B.vivre(1/30)}B.lacet=.16;B.tangage=0;B.regX=B.regY=0;B.clin=2;B.pose();later(()=>{g.removeFromParent();B.quitter();B.m.material.dispose();B.m.skeleton.dispose()},0);return [eye,[0,h*(B.oiseau?.80:.84),-.05]]}
}
{
 const suivre=palStep;palStep=function(p,d,on=true){
  suivre(p,d,on);const q=pals.get(p),B=q?.bete;if(!on||!B?.mien||B.oiseau||q.scene||q.panier)return
  if(q.still>2.6&&!q.reclame9){q.reclame9=1;if(p===a&&!B.geste&&!B.veut.joie&&hasard9()<.5)B.dire('reclame')}else if(q.still<.5)q.reclame9=0
  const saut=bondir9(q,d);if(saut)[q.y,q.g.position.y]=saut;q.vuY9=q.g.position.y
 }
 const flaner=flaner9;flaner9=function(q,B,d){flaner(q,B,d);if(B.mien)B.etroit=q.parent.position.y>.3&&q.parent.parent!==world}
}
{
 const rendre=renderSheet,fermer=closeSheet,titre=(k,id)=>robes9[k].find(o=>o.id===id),prixDe=(k,v)=>(purse.owned.compagnon.includes(k)?0:wares.compagnon.items[k].price)+(purse.betes[k].r.includes(v[0])?0:titre(k,v[0]).prix)+(purse.betes[k].p.includes(v[1])?0:parures9[k].find(o=>o.id===v[1]).prix)
 const feter=()=>{const q=pals.get(a);if(q?.bete&&estrade9()){q.achat=3.6;q.fete=0;q.entree=1;voix9(q.kind)}}
 const prendre=(k,v)=>{
  const o=purse.betes[k],p=prixDe(k,v);if(purse.coins<p)return false;const neuf=p>0;if(!purse.owned.compagnon.includes(k))purse.owned.compagnon.push(k);if(!o.r.includes(v[0]))o.r.push(v[0]);if(!o.p.includes(v[1]))o.p.push(v[1]);purse.coins-=p;purse.worn.compagnon=k;purse.worn.livrees[k]=[...v];savePurse();return neuf?2:1}
 acheterLivree9=prendre
 renderSheet=function(){
  rendre();if(!sheet||sheet.tab!=='compagnon'||typeof document.createElement!=='function')return
  const k=trying||purse.worn.compagnon,body=$('#sheetBody'),cta=$('#sheetBuy');if(essai9&&essai9.k!==k)essai9=null;if(!robes9[k]||!body?.append||sheet.shop.mine&&!purse.owned.compagnon.includes(k))return
  const v=mienne9(k),o=purse.betes[k],porte=purse.worn.livrees[k],bande=make('div','livrees9'),rang=(nom,L,i,mien,image)=>{
   const l=make('div','rang9');l.append(...L.map(w=>{const b=make('button','robe9'+(w.id===v[i]?' on':'')+(mien.includes(w.id)?' mien':''));b.type='button';b.setAttribute('aria-pressed',String(w.id===v[i]));b.setAttribute('aria-label',w.nom);if(image)b.append(still('livree',k+'/'+w.id+'/'+v[1]));b.append(make('span','',w.nom),make('small','',mien.includes(w.id)?(w.id===porte[i]&&purse.worn.compagnon===k?'Porté':'À toi'):w.prix+' pièces'))
    b.onclick=()=>{const n=[...v];n[i]=w.id;essai9={k,v:n};if(!trying&&purse.worn.compagnon!==k)trying=k;const h=body.scrollTop,x=l.scrollLeft;foley(1300,700,.12,.1);renderSheet();body.scrollTop=h;const l2=body.querySelectorAll?.('.rang9')[i];if(l2)l2.scrollLeft=x};return b}));return [make('h3','',nom),l]}
  bande.append(...rang(k==='hibou'?'Son plumage':'Sa robe',robes9[k],0,o.r,true),...rang('Sa parure',parures9[k],1,o.p,false));body.append(bande)
  if(v[0]===porte[0]&&v[1]===porte[1])return
  const p=prixDe(k,v),manque=p-purse.coins,adopte=!purse.owned.compagnon.includes(k);cta.hidden=false;cta.disabled=manque>0;cta.textContent=manque>0?'Il te manque '+manque+' pièces':p?(adopte?'Adopter ainsi · ':'Acheter · ')+p:'Lui mettre';$('#sheetNote').textContent=titre(k,v[0]).nom+(v[1]!=='aucun'?' · '+parures9[k].find(o=>o.id===v[1]).nom.toLowerCase():'')+'. Pour le plaisir des yeux, aucun avantage.'
  cta.onclick=()=>{const r=prendre(k,v);if(!r)return;essai9=null;trying=null;redress();aim();cheer(.6);if(r>1)coinSound();burst(a,a.h+PI,'block');feter();renderSheet()}
 }
 closeSheet=function(){essai9=null;fermer()}
}
//@@ escorte.js
'use strict'
const escorte={acte:'',t:0,sortie:null,marge:1.25,vite:8.8,cote:-.55,avec:false,scene:null,moment:{chien:'aboie',chat:'penche',renard:'oreilles',hibou:'ailes'}}
{
 const E=escorte,cone=new T.Frustum(),vp=new T.Matrix4(),boule=new T.Sphere(V(),.5),ici=V(),autre=V(),bord=18.5,yeux=[0,1,2].map(()=>new T.PerspectiveCamera()),dragon=q=>typeof estDragon10==='function'&&estDragon10(q.kind)
 const droite=(s,f)=>({x:a.x+cos(a.h)*s-sin(a.h)*f,z:a.z-sin(a.h)*s-cos(a.h)*f})
 const vole=q=>flyers.includes(q.kind)
 const aLImage=q=>{camera.updateMatrixWorld();cone.setFromProjectionMatrix(vp.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));boule.center.set(q.g.position.x,q.g.position.y+.4,q.g.position.z);return cone.intersectsSphere(boule)}
 const nuage=(q,n=5)=>{if(!R.software&&typeof fumees==='object')fumees.poussiere?.(q.x,q.y+.04,q.z,{n,v:.9,taille:.26,force:.42,vie:.7,haut:.45,rayon:.12})}
 const humeur=(q,w)=>{const B=q.bete;if(!B)return;Object.assign(B.veut,{assis:0,couche:0,vol:0,joie:0,dodo:0},w);B.calme=B.sage=false;B.suite=max(B.suite,4)}
 function cacher(q,acte=''){E.acte=acte;E.sortie=null;if(!q)return;q.g.visible=false;q.tour9=0;q.pace=0;if(q.bete){q.bete.x=null;q.bete.fete9=0;q.bete.geste='';humeur(q,{})}}
 function montrer(q,d,saut=0){
  q.g.visible=true;q.g.position.set(q.x,q.y+saut,q.z);q.g.rotation.set(0,q.h,0);q.g.updateWorldMatrix(false,false)
  if(!q.bete){q.step+=(q.pace||0)*d*5.2;q.gait.uGait.value.set(q.step,min(.75,(q.pace||0)*.2),vole(q)&&q.y>level(q.x,q.z)+.1?1:clamp((q.pace||0)*.2,.12,.6),0);airs.uTime.value=t%3600}
 }
 function aller(q,x,z,v,d,vif=6){
  const dx=x-q.x,dz=z-q.z,L=hypot(dx,dz);q.pace=mix(q.pace||0,v,min(1,d*vif));const p=min(L,q.pace*d);if(L>.004){q.x+=dx/L*p;q.z+=dz/L*p;q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*12)}return L-p
 }
 function placer(devant,vues=[camera]){
  let best=null,cout=1e9,rang=0;for(const v of vues)v.updateMatrixWorld()
  for(const [s,f] of devant?[[-1.32,.38],[-1.2,.5],[-1.4,.2],[-1.05,.42],[-1.2,-.55],[-1.1,-1],[1.3,.35],[1.05,.42],[1.1,.05]]:[[-1,-.2],[1,-.2],[-1,.25],[1,.25],[-.8,-.75],[.8,-.75]]){
   const o=droite(s,f),y=level(o.x,o.z);let c=devant?.02*rang++:.05*abs(f);if(abs(y-a.floor)>.3)c+=9;for(const l of barrels)if(l.state==='ground'&&dist(l,o)<.75)c+=6
   for(const p of fighters)if(p!==a&&!p.absent&&dist(p,o)<1.15)c+=8
   for(const v of vues){
    ici.set(o.x,y+.4,o.z).project(v);if(devant&&abs(ici.y)>1.1)continue;if(abs(ici.z)>1){c+=9;continue}
    if(devant){const e=v.matrixWorld.elements;autre.set(o.x+e[0]*.21,y+.4,o.z+e[2]*.21).project(v);const w=abs(autre.x-ici.x);c+=max(0,abs(ici.x)+w-.97)*12+(v.aspect>1&&ici.x-w<.06?1.5:0)+(s>-1.15?.25:0);continue}
    c+=max(0,abs(ici.x)-.6)*14+.4*abs(ici.x);for(const p of fighters)if(p!==a&&!p.absent){autre.set(p.x,p.floor+.6,p.z).project(v);if(autre.z<1&&abs(autre.x-ici.x)<.13)c+=2}
   }
   if(c<cout){cout=c;best=o}
  }
  return best
 }
 function parLeCote(q){
  camera.updateMatrixWorld();const e=camera.matrixWorld.elements,l=hypot(e[0],e[2])||1,rx=e[0]/l,rz=e[2]/l;ici.set(q.x,q.y+.4,q.z).project(camera);const s=ici.x>=0?1:-1;let best=null,cout=1e9
  for(const w of [.35,0,.7,-.35,1.05,-.7]){const ux=rx*s*cos(w)+rz*sin(w),uz=rz*s*cos(w)-rx*sin(w);let L=3.6;while(L>1&&hypot(q.x+ux*L,q.z+uz*L)>17.9)L-=.2;const x=q.x+ux*L,z=q.z+uz*L,c=abs(w-.35)+(3.6-L)+(vole(q)||clearWay(q.x,q.z,x,z)?0:9);if(c<cout){cout=c;best={x,z,porte:true}}}
  return best
 }
 const horsImage=(q,ux,uz)=>{const f=fight.melee&&melee.large||1,D=7.06*.92*f,mx=(a.x+b.x)*.5+sin(yaw)*D,mz=(a.z+b.z)*.5+cos(yaw)*D,T9=.4557*max(.3,camera.aspect||1.4);for(let k=0;k<3;k+=.1){const r=max(0,k-.18)*E.vite,x=q.x+ux*r-mx,z=q.z+uz*r-mz,w=-(x*sin(yaw)+z*cos(yaw)),e=x*cos(yaw)-z*sin(yaw);if(w<.3||abs(e)>w*T9+.35)return k}return 3}
 function issue(q){
  let best=null,cout=1e9;const lx=sin(yaw),lz=cos(yaw)
  for(let i=0;i<40;i++){
   const h=i*tau/40,x=bord*sin(h),z=bord*cos(h),dx=x-q.x,dz=z-q.z,L=hypot(dx,dz),ux=dx/L,uz=dz/L,vers=ux*lx+uz*lz,cote=ux*lz-uz*lx,place=(q.x-a.x*.5-b.x*.5)*lz-(q.z-a.z*.5-b.z*.5)*lx
   let c=L*.10+7*(1-max(vers,abs(cote)*(cote*place>=0?1:.55)))+(horsImage(q,ux,uz)-1)*3;if(i===gateIndex&&gate>.5)c-=2.5
   if(!vole(q)&&!clearWay(q.x,q.z,x,z))c+=12
   for(const p of fighters)if(!p.absent){const w=(p.x-q.x)*ux+(p.z-q.z)*uz,e=abs((p.x-q.x)*uz-(p.z-q.z)*ux);if(w>0&&w<L&&e<1)c+=p===a?4:14}
   for(const l of barrels)if(l.state==='ground'){const w=(l.x-q.x)*ux+(l.z-q.z)*uz,e=abs((l.x-q.x)*uz-(l.z-q.z)*ux);if(w>0&&w<L&&e<.7)c+=vole(q)?0:3}
   if(c<cout){cout=c;best={x,z,porte:i===gateIndex&&gate>.5}}
  }
  return best
 }
 function partir(q,vif){if(E.acte==='part')return;E.acte='part';E.t=0;E.vif=vif?1.3:E.avec?.7:1;E.fin=0;E.sortie=E.avec?parLeCote(q):issue(q);nuage(q,vif?9:5);if(q.bete){q.bete.geste='';q.bete.fete9=0}}
 function escorter(d){
  const q=pals.get(a);if(!q||!E.acte||roam.active)return;if(E.acte==='attend'||E.acte==='scene')return;const B=q.bete;E.t+=d;q.next-=d
  if(E.acte==='marche'){
   const o=droite(.86,-.05),L=hypot(o.x-q.x,o.z-q.z);if(L>2.4){q.x=o.x;q.z=o.z;q.h=a.h;q.pace=0;if(B)B.x=null}
   aller(q,o.x,o.z,min(6.2,L*7),d,9);q.still=q.pace>.25?0:(q.still||0)+d;if(q.still>.15)q.h+=angleDiff(a.h,q.h)*min(1,d*6);q.y=level(q.x,q.z);humeur(q,{assis:q.still>.4?1:0});if(B)B.vise=E.t<1.2||q.still<.1?null:oeillade9(B,a.x,a.floor+1.6,a.z);montrer(q,d);return
  }
  if(E.acte==='pose'){
   if(!E.place)return
   const long=E.duree>1.2,o=E.place,L=hypot(o.x-q.x,o.z-q.z);if(E.avec&&L>.03){aller(q,o.x,o.z,min(3.4,L*6+.35),d,14);q.y=level(q.x,q.z);humeur(q,{});if(B)B.vise=oeillade9(B,a.x,a.floor+1.6,a.z);montrer(q,d);return}
   q.pace=0;q.y=level(q.x,q.z);E.la=(E.la||0)+d;if(E.avec)q.h+=angleDiff(E.cap,q.h)*min(1,d*9);humeur(q,{assis:1,joie:!E.avec&&E.t>.12&&E.t<(long?.75:9)?1:0})
   if(B){B.vise=E.avec?E.la<.35?null:oeillade9(B,...camera.position):long&&E.t>.9?oeillade9(B,...camera.position):oeillade9(B,a.x,a.floor+1.55,a.z);if(long&&!E.dit&&(E.avec?E.la>.30&&E.duree-E.t>.7:E.t>.8)){E.dit=1;B.dire(dragon(q)?'salue':E.moment[q.kind]||'regard',1)}}
   montrer(q,d,!E.avec&&q.kind==='chien'?.05*abs(sin(E.t*11))*(E.t<.7?1:0):0);if(E.t>=E.duree)partir(q);return
  }
  if(E.acte==='part'){
   const o=E.sortie,v=E.vite*E.vif*ease(clamp((E.t+.12)/.42)),L=aller(q,o.x,o.z,v,d,16),r=hypot(q.x,q.z);let saut=0
   if(vole(q)){q.y=max(level(q.x,q.z),q.y+d*(E.t<.18?.8:3.6+1.6*E.t));humeur(q,{vol:1})}
   else{
    q.y=level(q.x,q.z);if(L<1.5&&!o.porte){q.bond=min(1,(q.bond||0)+d*2.3);saut=2.3*sin(PI*.5*q.bond)}else q.bond=0;humeur(q,{})}
   if(B)B.vise=null;montrer(q,d,saut);if(L<.05||r>bord+1.5||E.t>3.2)cacher(q)
   if(!stage){E.fin+=d;if(E.fin>.7){nuage(q,8);cacher(q)}}return
  }
 }
 function regarder(){
  const q=pals.get(a);if(!q||roam.active||!E.acte)return
  if(E.acte==='pose'&&!E.place){E.place=placer(E.duree>1.2);const o=E.place;Object.assign(q,{x:o.x,z:o.z,y:level(o.x,o.z),pace:0,h:E.duree>1.2?atan2(o.x-camera.position.x,o.z-camera.position.z):a.h+angleDiff(angle(o,a),a.h)*.6});if(q.bete){q.bete.x=null;q.bete.reprendre();q.bete.assis=1}}
  if(E.acte==='part'&&hypot(q.x-a.x,q.z-a.z)>1.6&&!aLImage(q))cacher(q)
 }
 function revenir(q,d){
  if(E.acte!=='revient')return false;E.t+=d;const L=hypot(q.x-a.x,q.z-a.z);if(L<2.1||L>32||E.t>7||roomNow||sheet){E.acte='';q.still=0;q.joy=L<2.1?1.7:0;return false}
  const fly=vole(q),passe=gate>.6||q.passee;let but=a;if(passe)q.passee=1;q.g.visible=!!passe
  if(passe){if(!fly)but=route(q,a)||a;aller(q,but.x,but.z,min(8.2,2.4+L*1.6),d,5);const sol=level(q.x,q.z);q.y=fly?mix(q.y,sol+1.25,min(1,d*4)):mix(q.y,sol,min(1,d*14));humeur(q,{vol:fly?1:0});if(q.bete)q.bete.vise=oeillade9(q.bete,a.x,a.floor+1.55,a.z);montrer(q,d)}
  return true
 }
 {const suivre=palStep;palStep=function(p,d,on=true){if(p===a&&on){const q=palOf(p,p.look?.compagnon||'seul');if(q&&revenir(q,d))return}suivre(p,d,on)}}
 function commencer(){
  const q=palOf(a,a.look?.compagnon||'seul');cacher(q);E.avec=false;if(!q||a.outfit!=='armure')return
  Object.assign(q,{joy:0,still:0,tour9:0,scene:0,panier:0,bond:0});if(q.bete){q.bete.socle=q.bete.face=false;q.bete.u.uAppoint.value=0}
  E.t=0;E.place=null;E.dit=0
  if(stage.kind==='complete'){E.acte='marche';const o=droite(.86,-.05);Object.assign(q,{x:o.x,z:o.z,h:a.h,y:level(o.x,o.z)})}
  else if(stage.kind==='abregee'){E.acte='pose';E.duree=max(.6,(stage.fin||2.15)-E.marge)}
  else E.acte='attend'
 }
 function arriver(q){
  E.avec=true;if(apparat.en?.cle==='compagnon'){E.acte='scene';return}
  const S=apparat.en,D=stage?.plan?.e||stage?.plan?.d||2.6,B=q.bete,x0=a.x,z0=a.z,h0=a.h,X0=S?.X,v=yeux[1];if(S){a.x=S.x;a.z=S.z;a.h=S.h}
  yeux.forEach((o,i)=>{if(S)S.X=S.E.T*(.15+.3*i);const w=apparat.vue(a,0,E.cote);o.fov=w.f;o.aspect=camera.aspect;o.position.set(...w.p);o.lookAt(...w.c);o.updateProjectionMatrix()});if(S)S.X=X0
  const o=placer(true,yeux),cap=a.h;a.x=x0;a.z=z0;a.h=h0;const dx=S?x0-S.x:0,dz=S?z0-S.z:0,k=hypot(dx,dz)<2.2?1:0
  E.acte='pose';E.t=E.dit=E.la=0;E.place=o;E.cap=cap+clamp(angleDiff(atan2(o.x-v.position.x,o.z-v.position.z),cap),-.7,.7);E.duree=D>2.2?D-.86:99
  Object.assign(q,{x:o.x+dx*k,z:o.z+dz*k,h:a.h,pace:k*1.2,tour9:0});q.y=level(q.x,q.z);if(B){B.x=null;B.reprendre();B.assis=k?0:1}montrer(q,0)
 }
 {const pas=step,image=draw,guetter=()=>{if(stage!==E.scene){E.scene=stage;if(stage&&!roam.active)commencer()}};step=d=>{guetter();pas(d);if(E.acte&&!roam.active)escorter(d)};draw=()=>{guetter();image();if(E.acte)regarder()}}
 listeners.push((name,e)=>{
  if(name==='round'&&!roam.active){
   if(typeof stray==='object'&&stray)stray.g.visible=false
   for(const [p,o] of pals)if(p!==a)o.g.visible=false
   cacher(palOf(a,a.look?.compagnon||'seul'))
  }
  if(name==='entree'){
   const q=pals.get(a),avec=E.avec,ailleurs=['nom','camp','gueules','salut'].includes(e.acte);if(ailleurs||e.acte==='passe'||e.acte==='fin')E.avec=false;if(!q||!E.acte)return
   if(e.acte==='azur')arriver(q)
   else if(ailleurs){if(E.acte!=='attend')cacher(q,'attend')}
   else if(e.acte==='passe'){if(E.acte==='pose'&&E.place&&!avec)partir(q,true);else if(E.acte!=='part'||avec)cacher(q)}
   else if(e.acte==='fin'&&E.acte!=='part')cacher(q)
  }
  if(name==='town'){
   const q=palOf(a,a.look?.compagnon||'seul');if(!e.open){if(typeof stray==='object'&&stray)stray.g.visible=false;return}
   if(!q)return;cacher(q);if(q.bete)q.bete.calme=q.bete.sage=false;const r=21.7,w={x:r*sin(gateAngle)+.35*cos(gateAngle),z:r*cos(gateAngle)-.35*sin(gateAngle)}
   Object.assign(q,{x:w.x,z:w.z,y:level(w.x,w.z),h:gateAngle,pace:0,passee:0,road:null,still:0,joy:0,scene:0});if(q.bete)q.bete.x=null;E.acte='revient';E.t=0
  }
 })
}
//@@
