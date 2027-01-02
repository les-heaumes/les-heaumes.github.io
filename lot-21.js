// Les Heaumes : 12 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ aisance.js
'use strict'
const aisance={figurants:[],file:[],neuves:0,envois:0,repos:0,prise:null,treve:0,jauge:''}
Object.assign(aisance,{veut:[],appele:null,rang:q=>q===aisance||typeof debris==='object'&&q===debris?3:fighters.some(p=>p.cape===q)?0:q?.isObject3D?1:2})
aisance.place=qui=>{if(typeof stage==='object'&&stage?.t<.12)return false;
 if(typeof repit15==='object'&&repit15.vif>0&&aisance.prise!==qui){repit15.refus++;return false}
 const A=aisance;if(A.prise===qui)return true;if(A.prise||A.appele&&A.appele!==qui){if(!A.veut.includes(qui))A.veut.push(qui);return false}
 A.prise=qui;return true}
aisance.rendre=()=>{const A=aisance,q=A.prise;let m=null;for(const o of A.veut)if(o!==q&&(!m||A.rang(o)<A.rang(m)))m=o
 A.appele=m&&(!q||q.aTisser===false||A.rang(m)<=A.rang(q))?m:m?q:null;A.veut.length=0;A.prise=null;return q}
aisance.calme=()=>aisance.jauge==='essai'||performance.now()<aisance.treve
const coquille14=(o,g=o.geometry,m=o.material)=>{const q=o.isSkinnedMesh?new T.SkinnedMesh(g,m):o.isPoints?new T.Points(g,m):o.isLineSegments?new T.LineSegments(g,m):o.isLine?new T.Line(g,m):o.isSprite?new T.Sprite(m):new T.Mesh(g,m)
 if(o.isSkinnedMesh){q.bindMode=o.bindMode;q.bindMatrix=o.bindMatrix;q.bindMatrixInverse=o.bindMatrixInverse;q.skeleton=o.skeleton;q.boundingSphere=o.boundingSphere||g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere)}
 if(o.isInstancedMesh){q.isInstancedMesh=true;q.instanceMatrix=o.instanceMatrix;q.instanceColor=o.instanceColor;q.count=o.count;q.boundingBox=null;q.boundingSphere=o.boundingSphere;q.computeBoundingSphere=()=>{o.computeBoundingSphere();q.boundingSphere=o.boundingSphere}}
 if(o.isSprite)q.center=o.center;if(o.customDepthMaterial)q.customDepthMaterial=o.customDepthMaterial;if(o.customDistanceMaterial)q.customDistanceMaterial=o.customDistanceMaterial
 if(o.morphTargetInfluences){q.morphTargetInfluences=o.morphTargetInfluences;q.morphTargetDictionary=o.morphTargetDictionary}
 q.name=o.name;q.userData=o.userData;q.layers=o.layers;q.renderOrder=o.renderOrder;q.castShadow=o.castShadow;q.receiveShadow=o.receiveShadow;q.frustumCulled=o.frustumCulled;q.matrix=o.matrix;q.matrixWorld=o.matrixWorld;q.matrixAutoUpdate=q.matrixWorldAutoUpdate=false;return q}
if(!R.software){
 let vues=new WeakMap(),ombrees=new WeakMap(),recus=new WeakSet(),faits=new WeakMap()
 const A=aisance,formes=new WeakMap(),oeil=new T.PerspectiveCamera(50,1,.1,50),tous=new T.Layers(),rien=()=>{}
 tous.enableAll();oeil.layers.enableAll();oeil.position.set(0,2,6);oeil.updateMatrixWorld()
 const veilleuses=[0,1].map(()=>{const l=new T.PointLight(0,0,1);l.visible=false;l.layers.enableAll();world.add(l);return l}),lampes=()=>{let n=0;for(const p of fighters)if(p.root.visible&&p.accents.lamp.visible)n++;return n}
 const soleils=world.children.filter(o=>o.isLight&&!veilleuses.includes(o)),compile=R.compile
 const eclairer=faire=>{const n=lampes(),[u,v]=veilleuses,u0=u.visible,v0=v.visible;u.visible=n<2;v.visible=n<1;try{return faire()}finally{u.visible=u0;v.visible=v0}}
 if(typeof compile==='function')R.compile=function(s,c,cible){return (cible||s)===world?eclairer(()=>compile.call(R,s,c,cible)):compile.call(R,s,c,cible)}
 const nature=o=>(o.isSkinnedMesh?'s':'')+(o.isInstancedMesh?'i':'')+(o.instanceColor?'c':'')+(o.isPoints?'p':'')+(o.isSprite?'e':'')+(o.isLine?'l':''),forme=g=>{let f=formes.get(g);if(!f)formes.set(g,f=Object.keys(g.attributes).join()+(g.attributes.color?.itemSize||''));return f}
 const signe=(o,m)=>nature(o)+forme(o.geometry)+m.version+m.transparent+m.side+m.blending
 let partis22=new WeakSet();const poids=g=>{let n=g.index&&!partis22.has(g.index)?g.index.array?.byteLength||0:0;for(const k in g.attributes){const q=g.attributes[k],o=q.isInterleavedBufferAttribute?q.data:q;if(!partis22.has(o))n+=o.array?.byteLength||0}return n}
 const partir22=g=>{if(g.index)partis22.add(g.index);for(const k in g.attributes){const q=g.attributes[k];partis22.add(q.isInterleavedBufferAttribute?q.data:q)}}
 const seul=(o,ombre,faire)=>{
  const q=coquille14(o),g=o.geometry,L=Array.isArray(o.material)?o.material:[o.material],etats=L.map(m=>m.visible),enfants=world.children,fond=world.background,calque=world.matrixWorldAutoUpdate,avant=world.onBeforeRender,apres=world.onAfterRender,auto=R.autoClear,portee0=g.drawRange,vis=veilleuses.map(l=>l.visible)
  Object.assign(q,{children:[],visible:true,frustumCulled:false,layers:tous,castShadow:!!ombre,onBeforeRender:rien,onAfterRender:rien,onBeforeShadow:rien,onAfterShadow:rien});if(o.isInstancedMesh)q.count=1
  g.drawRange={start:0,count:3};for(const m of L)m.visible=true;for(const l of veilleuses)l.visible=true
  world.children=[...soleils,...veilleuses,q];world.background=null;world.matrixWorldAutoUpdate=false;world.onBeforeRender=world.onAfterRender=rien;const ombres=R.shadowMap.autoUpdate;R.autoClear=false;R.shadowMap.autoUpdate=!!ombre;R.setScissor(0,0,1,1);R.setScissorTest(true)
  try{faire(q)}finally{
   R.setScissorTest(false);R.setScissor(0,0,innerWidth,innerHeight);R.autoClear=auto;R.shadowMap.autoUpdate=ombres;world.children=enfants;world.background=fond;world.matrixWorldAutoUpdate=calque;world.onBeforeRender=avant;world.onAfterRender=apres
   g.drawRange=portee0;L.forEach((m,i)=>m.visible=etats[i]);veilleuses.forEach((l,i)=>l.visible=vis[i])
  }
 }
 const jouer=(o,ombre)=>seul(o,ombre,()=>rend.call(R,world,oeil));A.jouer=jouer
 const annonce=typeof R.compile==='function'&&typeof R.properties?.get==='function'&&typeof T.MeshDepthMaterial==='function',revers={[T.FrontSide]:T.BackSide,[T.BackSide]:T.FrontSide,[T.DoubleSide]:T.DoubleSide},sombres=new Map();let puits=null,annoncees=new WeakMap()
 const sombre=(o,m)=>{const d=o.customDepthMaterial;if(!d&&!(m.alphaTest>0)){const k=m.side+(m.wireframe?'w':'');let q=sombres.get(k);if(!q){sombres.set(k,q=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking}));q.side=m.shadowSide??revers[m.side];q.wireframe=m.wireframe}return q}
  const q=d||new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking});Object.assign(q,{side:m.shadowSide??revers[m.side],wireframe:m.wireframe,alphaMap:m.alphaMap??null,alphaTest:m.alphaTest,map:m.map??null});return q}
 const annoncer=(o,neuf,ombre)=>{
  const P=[],lire=m=>{for(const p of R.properties.get(m).programs?.values?.()||[])P.push(p)}
  seul(o,false,q=>{
   if(neuf){compile.call(R,world,oeil);for(const m of Array.isArray(o.material)?o.material:[o.material])lire(m)}
   if(ombre){
    if(!puits){puits=new T.WebGLRenderTarget(1,1);puits.texture.name='aisance.shadowMap'}
    const m=sombre(o,Array.isArray(o.material)?o.material[0]:o.material),brume=world.fog;q.material=m;world.fog=null;R.setRenderTarget(puits);try{compile.call(R,world,oeil);lire(m)}finally{R.setRenderTarget(null);world.fog=brume}
   }
  })
  return P
 }
 Object.assign(A,{lot:[],lourd:-1e4,souffle:70,presse:false,lots21:12})
 const suivi=(o,q)=>{const m=Array.isArray(o.material)?o.material[0]:o.material,cle=()=>(q.neuf?signe(o,m):'')+(q.ombre?'|'+nature(o)+m.side+(o.customDepthMaterial?.uuid||''):'');let S=annoncees.get(m);if(!S)annoncees.set(m,S=new Map());return {S,cle,e:S.get(cle())}}
 const lireLot=(de,ms,presse)=>{while(A.lot.length){
  const e=A.lot[0],t0=performance.now();if(t0-e.t<(presse?2500:4e3)&&!e.P.every(p=>!p.program||p.isReady())){A.attend=true;return false}
  for(const p of e.P)if(p.program)p.getUniforms();const dt=performance.now()-t0;A.souffle=dt>9?min(360,A.souffle*1.35+dt*.4):max(44,A.souffle*.96);if(!presse)A.pire=max(A.pire||0,dt)
  e.lu=true;A.lot.shift();if(performance.now()-de>ms)return !A.lot.length}
  return true}
 const pret=m=>{for(const k of ['map','envMap','alphaMap','emissiveMap','normalMap'])if(m[k]&&m[k].version<1&&!m[k].isRenderTargetTexture&&!m[k].isCubeTexture)return false;return true}
 function manque(o){
  if(!(o.isMesh||o.isPoints||o.isLine||o.isSprite)||o.layers.muet||!o.geometry||!o.material||!o.geometry.attributes.position?.count)return null
  const f=faits.get(o);if(f&&f.g===o.geometry&&f.m===o.material&&f.v===(o.material.version||0)&&f.t===o.material.transparent&&(f.c||!o.castShadow))return null
  let neuf=false,ombre=false;for(const m of Array.isArray(o.material)?o.material:[o.material]){if(!pret(m))return null;const s=vues.get(m);if(!s||!s.has(signe(o,m)))neuf=true}
  if(o.isMesh&&(o.castShadow||o.customDepthMaterial)){const d=o.customDepthMaterial||T.Mesh,m=Array.isArray(o.material)?o.material[0]:o.material,s=ombrees.get(d);if(!s||!s.has(nature(o)+m.side+(m.alphaTest>0?m.uuid:'')))ombre=true}
  const octets=recus.has(o.geometry)?0:poids(o.geometry);if(neuf||ombre||octets)return {neuf,ombre,octets}
  retient(o);return null
 }
 const retient=o=>faits.set(o,{g:o.geometry,m:o.material,v:o.material.version||0,t:o.material.transparent,c:o.castShadow})
 function note(o,ombre){
  for(const m of Array.isArray(o.material)?o.material:[o.material]){let s=vues.get(m);if(!s)vues.set(m,s=new Set());s.add(signe(o,m))}
  if(ombre){const d=o.customDepthMaterial||T.Mesh,m=Array.isArray(o.material)?o.material[0]:o.material;let s=ombrees.get(d);if(!s)ombrees.set(d,s=new Set());s.add(nature(o)+m.side+(m.alphaTest>0?m.uuid:''))}
  recus.add(o.geometry);partir22(o.geometry)
 }
 const jumelles=new Map()
 const separe=()=>{const seules=new Set(),series=[];world.traverse(o=>{if(o.isInstancedMesh){series.push(o);if(!o.frustumCulled){o.frustumCulled=true;o.userData.partout=true}}else if(o.isMesh&&!Array.isArray(o.material))seules.add(o.material)})
  for(const o of series){const m=o.material;if(!seules.has(m))continue;let j=jumelles.get(m);if(!j){j=m.clone();j.onBeforeCompile=m.onBeforeCompile;j.customProgramCacheKey=m.customProgramCacheKey;j.userData=m.userData;jumelles.set(m,j)}o.material=j}}
 const rang15=o=>{let vu=true,ailleurs=false,p=o;for(;p&&p!==world;p=p.parent){if(!p.visible)vu=false;const q=p.userData.q;if(q&&q in rooms&&roomNow?.k!==q)ailleurs=true}if(!p)vu=false;return vu?0:ailleurs?2:1}
 const taille21=o=>{for(let p=o;p;p=p.parent)if(p===a.root)return 0;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const R9=g.boundingSphere.radius;return R9>14||!o.frustumCulled?1:R9>4.5||o.isInstancedMesh?2:3},grand21=o=>taille21(o)<3
 A.trier=()=>{const L=[[],[],[],[],[],[],[]],C=new Set(typeof crew==='object'?crew.map(p=>p.root):[]),visite=o=>{for(;o;o=o.parent)if(C.has(o))return true;return false};for(const o of A.file){const r=rang15(o);L[r?r===1&&visite(o)?4:r+4:taille21(o)].push(o)}A.file=L.flat()}
 A.pressants=(grands,neufs)=>{let n=0;for(const o of A.file)if(!rang15(o)&&(!grands||grand21(o))){const q=manque(o);if(q&&(!neufs||q.neuf||q.ombre))n++}return n}
 A.croises=()=>{for(const o of A.file)if(rang15(o)<2){const q=manque(o);if(q&&(q.neuf||q.ombre))return true}return false}
 const absents=A.absents=new Map()
 const effacer21=()=>{for(const o of A.file){if(absents.has(o)||rang15(o))continue;const q=manque(o);if(q&&(q.neuf||q.ombre)){absents.set(o,o.layers.mask);o.layers.mask=0}}}
 const paraitre21=()=>{for(const [o,m] of absents){const q=manque(o);if(q&&(q.neuf||q.ombre)&&A.file.includes(o))continue;if(o.layers.mask===0)o.layers.mask=m;absents.delete(o)}}
 A.scene=new WeakSet();A.seuls=null
 A.recense=(racine=world)=>{const L=[],V=[],voir=(o,P)=>o.traverse(q=>{if(manque(q))P.push(q)});if(racine===world||racine===town)separe();if(racine!==world)voir(racine,L);else{
  for(let i=0;i<A.figurants.length;i++){let o=A.figurants[i];const f=A.figurants[i];if(typeof o==='function'){try{o=f()}catch(e){o=null}if(!f.toujours)A.figurants[i]=o}for(const r of Array.isArray(o)?o:[o])if(r){const n=L.length;voir(r,L);if(f?.scene||r.userData?.scene9)for(let j=n;j<L.length;j++)A.scene.add(L[j])}}
  for(const o of world.children)if(o===land)for(const q of land.children)voir(q,q===town?V:L);else voir(o,L);for(const o of V)L.push(o)}A.file=L;if(racine===world&&(roam.active||A.voile))A.trier();return L.length}
 A.tour=(ms,octets,compile,neufs,loin=9)=>{
  const de=performance.now();if(!compile&&de<A.repos)return A.file.length
  let reste=octets,rien=true,neuves=0;A.attend=false
  const presse=compile===2||A.presse,libre=!!compile&&(!annonce||presse||de-A.lourd>A.souffle)&&(!annonce||lireLot(de,ms,presse)),lus=performance.now()
  for(let i=0;i<A.file.length;){
   const o=A.file[i];if(A.seuls&&!A.seuls.has(o)){i++;continue}const q=manque(o);if(!q){A.file.splice(i,1);continue}
   if(neufs&&!q.neuf&&!q.ombre||loin<9&&rang15(o)>loin){i++;continue}
   if(q.ombre&&R.shadowMap.autoUpdate===false&&typeof stage==='object'&&stage){i++;if(i>40)break;continue}
   if((q.neuf||q.ombre)&&!compile||q.octets>reste&&(reste<octets||!compile&&q.octets>12e5)){i++;if(i>40)break;continue}
   if(annonce&&(q.neuf||q.ombre)){
    if(!libre){A.attend=true;i++;if(i>60)break;continue}
    const {S,cle,e}=suivi(o,q);if(!e?.lu){A.attend=true;i++;if(!e&&neuves<(presse?A.lots21:arret()?6:1)&&performance.now()-lus<ms){const n={t:performance.now(),P:annoncer(o,q.neuf,q.ombre),lu:false};S.set(cle(),n);A.lot.push(n);A.neuves+=n.P.length;A.lourd=performance.now();neuves++;rien=false}if(i>120)break;continue}
   }
   A.file.splice(i,1);rien=false;const n=R.info.programs.length;jouer(o,q.ombre);note(o,q.ombre);reste-=q.octets;A.envois+=q.octets;const oubli=R.info.programs.length-n;A.neuves+=oubli;A.oublis=(A.oublis||0)+(annonce?oubli:0)
   if(q.neuf||q.ombre)A.lourd=performance.now()
   if(oubli&&!presse||reste<=0||performance.now()-lus>ms)break
  }
  if(rien)A.repos=de+600
  return A.file.length
 }
 let vus22=0,rang22=0;const graines22=[]
 A.semer=ms=>{
  if(A.prudent||!annonce||R.getContext().isContextLost())return;const de=performance.now(),K=town.children;if(K.length<vus22)vus22=0
  for(;vus22<K.length;vus22++){const o=K[vus22];if(o.userData.q in rooms)continue;o.traverse(q=>{if((q.isMesh||q.isPoints||q.isLine||q.isSprite)&&q.material&&q.geometry)graines22.push(q)})}
  if(A.lot.length&&(de-A.lourd<max(A.souffle,180)||!lireLot(de,ms,true)))return
  let n=0;for(;rang22<graines22.length&&n<A.lots21&&performance.now()-de<ms;rang22++){const o=graines22[rang22],q=manque(o);if(!q||!q.neuf&&!q.ombre)continue;const {S,cle,e}=suivi(o,q);if(e)continue
   const c={t:performance.now(),P:annoncer(o,q.neuf,q.ombre),lu:false};S.set(cle(),c);A.lot.push(c);A.neuves+=c.P.length;A.lourd=performance.now();n++}
  if(rang22>=graines22.length)graines22.length=rang22=0}
 A.vues22=A.vue22=A.peintes22=0
 Object.assign(A,{vers22:false,clos22:false,porte22:false,juge22:false,debut22:0})
 const commeOuverte22=f=>{const v=town.visible;town.visible=true;A.juge22=true;try{return f()}finally{town.visible=v;A.juge22=false}}
 A.fermer22=()=>{A.porte22=true;A.debut22=0;town.visible=false;say('On ouvre la porte de la ville\u2026',6)}
 A.ouvrir22=()=>{if(!A.porte22)return;A.porte22=false;town.visible=roam.active;seen='';if(roam.active&&!roomNow&&hypot(here.x,here.z)<21){say('La porte de la ville est ouverte',2.4);foley(170,60,.5,.16);foley(620,240,.7,.07)}}
 let ouvrira26=false;const antichambre22=()=>{
  if(!roam.active||roomNow||hypot(here.x,here.z)>21){A.ouvrir22();return}
  const de=performance.now();if(!A.debut22){A.debut22=de;if(typeof fete12==='object')fete12.tenir?.();if(typeof congeres12==='object')congeres12.commencer?.();commeOuverte22(()=>A.recense())}
  const dure22=de-A.debut22,m27=A.marge(),ms=here.z>12||dure22>8e3?min(11,max(m27,5)):min(6,m27),fini=commeOuverte22(()=>{
   if(dure22>2e4){effacer21();return true}
   if(A.travaux.length&&A.reste()){A.prise=A.appele=null;A.avancer(ms);if(!A.reste())A.recense();else A.tour(min(3,m27),4e5,1,true);if(!A.lot.length&&!tas14.vient()&&typeof ombres14==='object')ombres14.avance?.();A.attente='travaux';return false}
   A.tour(ms,16e5,1);if(A.pressants()&&dure22<14e3){if(!A.lot.length&&typeof ombres14==='object')ombres14.avance?.();A.attente='visibles';return false}
   if(dure22<15e3&&typeof ombres14==='object'&&ombres14.avance?.()){A.attente='ombre';return false}
   if(here.z<16.5&&dure22<12e3&&A.croises()){A.attente='croisés';return false}
   rail14.purger?.();effacer21();return true})
  if(fini)ouvrira26=true}
 listeners.push((name,e)=>{if(name==='round'||name==='town'&&!e.open)A.porte22=false})
 const rend=R.render
 world.updateMatrixWorld(true);for(const o of [world,land,town])o.matrixAutoUpdate=false
 const fixer=()=>{for(const o of town.children)if(o.isMesh&&o.matrixAutoUpdate&&!o.isInstancedMesh&&!o.children.length&&(o.material===stoneWork||o.userData.q==='sol')){o.updateMatrixWorld(true);o.matrixAutoUpdate=false}}
 const dormir=oui=>{
  if(tas14.plate)return
  for(const p of [world,land,town])if(p!==town||town.visible){const L=p.children;for(let i=0;i<L.length;i++){const o=L[i];if(!o.visible&&!o.isLight)o.matrixWorldAutoUpdate=!oui}}
  if(roam.active&&!b.enVille)for(const o of b.root.children)if(o!==b.accents.lamp)o.matrixWorldAutoUpdate=!oui
 }
 const fond27=()=>{if(A.presses.length)A.depecher();if(A.porte22){A.rendre();antichambre22()}else if(A.file.length)A.pendant();else A.rendre()}
 A.apres=false;A.fond=()=>{if(A.apres){A.apres=false;fond27()}}
 A.marge=()=>avance27.on&&avance27.actif&&!paused&&!veiled?max(1.5,(pace.cible()>25?22:9.5)-(performance.now()-debut26)):1e9
 R.render=function(s,c){
  if(s!==world){rend.call(R,s,c);return}
  if(c===camera&&!R.getRenderTarget()){if(absents.size)paraitre21();if(A.voile){A.vues22++;A.vue22=performance.now();A.noir=true;return}if(avance27.part)A.apres=true;else fond27();A.peintes22++}
  dormir(true);eclairer(()=>rend.call(R,s,c));dormir(false);if(ouvrira26){ouvrira26=false;A.ouvrir22()}
 }
 listeners.push((name,e)=>{if(name==='town')b.root.traverse(o=>{if(!o.isLight){if(e.open)o.layers.disable(0);else o.layers.enable(0)}})})
 A.presses=[];A.envoyer=(...L)=>{for(const r of L)r?.traverse?.(o=>{if((o.isMesh||o.isPoints||o.isLine)&&o.geometry?.attributes.position?.count&&!recus.has(o.geometry)&&!A.presses.includes(o))A.presses.push(o)});return A.presses.length}
 const petit9=new T.BufferAttribute(new Float32Array(9),3),convoi9=new T.Mesh(new T.BufferGeometry().setAttribute('position',petit9),new T.MeshBasicMaterial({colorWrite:false,depthTest:false,depthWrite:false,fog:false,toneMapped:false}));convoi9.name='convoi9';A.figurants.push(()=>convoi9)
 A.depecher=(octets=42e4)=>{const h=convoi9.geometry,S=[];let n=0
  const partir=()=>{if(S.length||h.index)jouer(convoi9,false);for(const k of S)h.deleteAttribute(k);S.length=0;h.setIndex(null);h.setAttribute('position',petit9)}
  boucle:while(A.presses.length){const o=A.presses[0],g=o.geometry,m=Array.isArray(o.material)?o.material[0]:o.material;if(recus.has(g)||!m||!R.properties.get(m).programs?.size){A.presses.shift();continue}
   for(const k in g.attributes){const q=g.attributes[k],b=q.isInterleavedBufferAttribute?q.data:q,p=b.array?.byteLength||0;if(partis22.has(b))continue;if(n&&n+p>octets)break boucle;h.setAttribute('lourd'+S.length,q);S.push('lourd'+S.length);partis22.add(b);n+=p}
   if(g.index&&!partis22.has(g.index)){const p=g.index.array.byteLength;if(n&&n+p>octets)break;h.setAttribute('position',g.attributes.position);h.setIndex(g.index);partir();partis22.add(g.index);n+=p}
   A.presses.shift();recus.add(g)}
  partir();A.envois+=n;return n}
 let doigt15=-1e9;document.addEventListener?.('pointerdown',()=>{doigt15=performance.now()},{capture:true,passive:true})
 let vu29=-9;
 const arret=()=>veiled||paused,regarde=A.regarde=()=>{const S=typeof fatal==='object'&&!!fatal.S,E=typeof epilogue==='object'?epilogue.en:null;if(S)vu29=t;return S||!!E&&E.X<17&&E.oisif<=epilogue.calme||!E&&ended&&t-vu29>=0&&t-vu29<4},entracte=()=>ended&&!stage&&t-fini>1.6&&!regarde();let dernier=0,fini=0,remis=true
 let neuve21=0,sans26=null
 A.pendant=()=>{
  const occupe=A.rendre();if(!coulisses.pret)return;const now=performance.now()
  if(arret()){A.tour(veiled?45:8,4e6,veiled?2:1);dernier=now}
  else if(entracte()&&now-dernier>240){dernier=now;A.tour(6,1e6,1)}
  else if(!occupe&&stage)A.tour(1.5,6e5,1)
  else if(typeof fatal==='object'&&fatal.S&&fatal.S.u<0&&A.file.length){A.seuls=A.scene;A.repos=0;try{A.tour(1.5,4e5,1)}finally{A.seuls=null}}
  else if(absents.size){if(now-dernier>60){dernier=now;A.tour(min(4,A.marge()),6e5,1)}}
  else if(!occupe&&roam.active){
   const neuf=now-neuve21>320;if(!calme15()){
    if(roomNow||pastime||speech||!neuf||sans26===A.file)return;neuve21=now;if(A.croises())A.tour(1,26e4,1,true,1);else sans26=A.file;return}
   if(neuf||now-dernier>90){dernier=now;if(neuf)neuve21=now;A.tour(1,neuf?26e4:13e4,neuf?1:0)}}
 }
 for(const l of [flecks,stains])if(l.all&&!l.all.instanceColor)l.all.setColorAt(0,new T.Color(0xffffff))
 const doublure=(s,quoi,m)=>()=>{const S=tribunes.secteurs[s];return new T.Mesh((quoi==='mur'?S.mur:S.gens[0]).geometry,S[m][1])}
 A.figurants.push(doublure(0,'mur','murs'),doublure(0,'gens','peuple'))
 const marques=typeof tracerTorse==='function'
 if(marques)A.figurants.push(()=>new T.Mesh(moulerDent(),a.tete.material))
 A.travaux=[];A.etaler=(suite,nom)=>{const i=A.travaux.findIndex(o=>o.nom===nom);if(i>=0)A.travaux.splice(i,1)[0].suite.return();A.travaux.push({suite,nom})}
 const bourg=/^(fete|congeres|dehors|statue|plan12|armurerie|portrait|habitant|tas|finesses)/;let debout=0,seuil=null;const chezToi=()=>{seuil??=doors.find(d=>d.id==='logis')||{x:1e4,z:0};return hypot(here.x-seuil.x,here.z-seuil.z)<11}
 const geste15=()=>max(doigt15,typeof manette==='object'&&manette.vive||0),calme15=()=>!!sheet||pastime?.kind==='course'&&pastime.etat==='avant'||t-debout>1.2&&!pastime&&!speech&&performance.now()-geste15()>1200,longs15=/^(dehors|finesses|tas)$/
 let pair26=0;const goutte26=o=>o.nom==='tas'&&coulisses.pret&&!roam.active&&!stage&&!ended&&!a.k&&!b.k&&!(pair26&1)&&performance.now()-debut26<(pace.cible()>25?13:6.5)
 const permis=o=>arret()||entracte()||!bourg.test(o.nom||'')||goutte26(o)||roam.active&&(!longs15.test(o.nom)||calme15()||o.nom==='dehors'&&!roomNow&&chezToi())
 const tard22=/^(finesses|dehors|statue|portrait|carte des passages|plan12)/,bourg22=/^(tas|contact|lueur|abri|congeres|fete|monture|habitant)/,arene22=/^(orages|grain|meubles13|plateau|piste|machinerie|reveils|prochain|crin)/,presse9=o=>!tard22.test(o.nom||'')&&!(roam.active&&!roomNow&&arene22.test(o.nom||''))&&!(A.porte22&&!A.juge22&&bourg22.test(o.nom||''))||o.nom==='dehors'&&!!roomNow&&!!alentour9.lieux?.[roomNow.k]&&!alentour9.lieux[roomNow.k].vif
 A.reste=()=>{let n=0;for(const o of A.travaux)if(presse9(o))n++;return n}
 A.avancer=ms=>{const de=performance.now();let las=null;for(;;){const o=A.travaux.find(q=>!las?.includes(q)&&(veiled||A.juge22?presse9(q):permis(q)||ms>90));if(!o)break;let r;try{r=o.suite.next()}catch(e){console.error('travail',o.nom,e);r={done:true}}
  if(r.done){const i=A.travaux.indexOf(o);if(i>=0)A.travaux.splice(i,1)}else if(r.value==='attend')(las??=[]).push(o);if(performance.now()-de>ms)break}return A.travaux.length}
 let versees=new WeakMap()
 A.verser=(q,k,data,tout)=>{
  const I=q.image,gl=R.getContext(),c=gl.TEXTURE_2D_ARRAY,n=I.width*I.height*4;if(!R.capabilities.isWebGL2)return false
  let v=versees.get(q);if(!v){gl.texSubImage3D=gl.generateMipmap=rien;try{q.needsUpdate=true;R.initTexture(q)}finally{delete gl.texSubImage3D;delete gl.generateMipmap}versees.set(q,v={reste:I.depth})}
  if(tout)v.reste=I.depth
  R.state.bindTexture(c,R.properties.get(q).__webglTexture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4)
  gl.texSubImage3D(c,0,0,0,k,I.width,I.height,1,gl.RGBA,gl.UNSIGNED_BYTE,data||I.data.subarray(k*n,k*n+n));if(!--v.reste)gl.generateMipmap(c);R.state.unbindTexture();return true
 }
 A.oublier=()=>{partis22=new WeakSet();vues=new WeakMap();ombrees=new WeakMap();recus=new WeakSet();faits=new WeakMap();annoncees=new WeakMap();versees=new WeakMap();A.lot.length=0;A.repos=0;A.lourd=-1e4}
 A.lacher=o=>{const g=o.geometry||o;if(o.geometry)faits.delete(o);if(!g?.attributes)return;recus.delete(g);if(g.index)partis22.delete(g.index);for(const k in g.attributes){const q=g.attributes[k];partis22.delete(q.isInterleavedBufferAttribute?q.data:q)}}
 A.lacherImage=q=>versees.delete(q)
 const repete=()=>{if(A.tour(14,24e6,1)){coulisses.file.unshift(repete);if(A.attend)coulisses.pause=true}else depart.temps.appris??=Math.round(performance.now())}
 const tisserTienne=()=>{const c=a.cape;if(!c?.aTisser)return;const de=performance.now();do{A.prise=A.appele=null;c.flush()}while(c.aTisser&&performance.now()-de<14);A.rendre();if(c.aTisser)coulisses.file.unshift(tisserTienne)}
 coulisses.file.unshift(tisserTienne)
 coulisses.file.push(()=>entree.batir?.())
 if(marques){
  const essai=n=>()=>{const m=neuf9(),q=['oeilD','pommetteG','arcadeD','joueG','nez','levreD','front','menton'];q.forEach((k,i)=>m.visage[k]={n:1+(i+n)%3,type:i%2?'lame':'choc',ne:t});m.terre=n;m.gouttes=6;for(const f of [()=>forgerTorse({choc:n%4,lame:3,ne:t},0xe8b48c,2),()=>forgerMembre({choc:2,lame:n%4,ne:t},0xe8b48c,1,1)])f()?.dispose()}
  for(let n=1;n<4;n++)coulisses.file.push(essai(n))
 }
 coulisses.file.push(()=>{depart.temps.forme??=Math.round(performance.now());A.recense();repete()})
 A.batir=ms=>{
  if(builtTown)return true
  if(works.length||!started){workshop(ms)}else if(finitions.length)finitions.shift()();else{builtTown=true;scatter();if(typeof tackle==='function')tackle();A.recense();return true}
  return false
 }
 const cache=p=>{p.root.visible=p.shadow.visible=false},naissances=[0,1,2,3,4].map(()=>()=>{const n=crew.length;builtAt=-9;seat(0);if(crew.length>n&&!roam.active)crew.forEach(cache)})
 naissances.unshift(function tracer(){if(dressePlan(9))naissances.unshift(tracer)});naissances.push(()=>cache(galaKnight(0)),()=>cache(galaKnight(1)),()=>cache(habillerMannequin()))
 A.naitre=A.naitre22=()=>{if(!naissances.length)return false;naissances.shift()();if(!naissances.length)A.recense();return true}
 A.capes=()=>{for(const p of [a,b])if(p.cape?.aTisser){A.prise=A.appele=null;p.cape.flush();A.rendre();return true}return false}
 A.loge=()=>{
  if(!figurines.pret||roam.active)return false
  if(miroir.target&&miroir.face<6){reflect();return true}
  if(!A.crins&&typeof preparerCrin9==='function'){A.crins=true;for(const p of [a,b])if(p.crin)preparerCrin9(p);return true}
  if(A.capes())return true;for(const p of [a,b])if(p.outfit==='armure'&&ajustage.relever(p.suit?.geometry,p.coupe||''))return true
  if(A.travaux.length){A.avancer(9);return true}
  return debris.devancer?.(a)||debris.devancer?.(b)||contact.tenir?.(true)||!!grenier.garnir?.('mCombat')||false
 }
 let pair22=0,habitude22=keep.get('premier22',''),su22=false;const choisir22=q=>{if(su22)return;su22=true;if(q!==habitude22)keep.set('premier22',q)}
 const ronde=()=>{
  let bientot=coulisses.pret?700:200;const film22=typeof arrivee==='object'&&!!arrivee.acte&&arrivee.acte!=='fini',franc22=paused&&!film22&&performance.now()-doigt15>900,menu22=coulisses.pret&&!stage&&paused&&!roam.active&&!document.hidden&&figurines.pret
  if(typeof avance13==='object')avance13.pas=franc22?14:9
  if(A.calme())bientot=250
  else if(menu22&&miroir.target&&miroir.face<6){reflect();bientot=8}
  else if(menu22&&!builtTown&&habitude22!=='duel'&&++pair22%(habitude22==='ville'?4:2)){A.batir(franc22?22:10);A.semer(franc22?8:4);bientot=franc22?4:14;if(!works.length&&started)A.recense(town)}
  else if(coulisses.pret&&!stage&&(paused||entracte())&&!document.hidden&&A.loge())bientot=paused?(franc22?4:18):32
  else if(coulisses.pret&&!stage&&paused&&!A.jauge&&!pace.sue&&figurines.pret&&!roam.active&&$('#menu')?.open){A.jauge='essai';pace.essayer?.(ok=>{A.jauge=ok?'faite':''});bientot=300}
  else if(coulisses.pret&&!stage&&!paused&&!document.hidden&&typeof epilogue==='object'&&epilogue.en&&regarde()&&typeof avance13==='object'&&avance13.duel(2))bientot=36
  else if(coulisses.pret&&!stage){
   if(!roam.active&&!builtTown&&(paused||entracte())){A.batir(paused?14:6);bientot=paused?26:140;if(!works.length&&started)A.recense(town)}
   else if(builtTown&&paused&&!roam.active&&poserSols())bientot=40
   else if(builtTown&&(paused||entracte())&&A.naitre())bientot=paused?40:300
   else if(paused&&A.file.length&&!document.hidden){if($('#menu')?.open)A.pendant();else{R.render(world,camera);finir14()}bientot=A.attend?48:24}
   else if(remis){remis=false;A.recense()}
  }
  later(ronde,bientot)
 }
 later(ronde,900)
 let attendus=false;const arriver=()=>{attendus=false;const L=[];const reste=A.file,vus=new Set();for(const p of fighters)if(p!==a&&!p.absent){A.recense(p.root);for(const o of A.file)if(!vus.has(o)){vus.add(o);L.push(o)}}for(const o of reste)if(!vus.has(o)&&!deVille(o))L.push(o);A.file=L},deVille=o=>{for(;o;o=o.parent)if(o===town)return true;return false}
 listeners.push(name=>{if(name==='round'){attendus=true;if(bot&&!roam.active)choisir22('duel')}if(name==='draw'){if(attendus&&stage?.t>.12)arriver();if(roam.active&&(a.v>.4||a.ride?.v>.4))debout=t;if(A.travaux.length){pair26++;if(veiled||A.travaux.some(permis)&&A.place(A))A.avancer(min(A.marge(),veiled?60:stage?4:regarde()?1:roam.active||ended?2:1))}}if(name==='sols')A.recense();if(name==='town'&&builtTown)fixer();if(name==='end')fini=t;if(['round','town','room','meuble','ready'].includes(name))remis=true})
 const voile=veil
 veil=fn=>{
  const vers22=A.vers22,portail22=vers22&&!A.prudent;A.vers22=false
  const o=$('#veil');if(typeof setTimeout!=='function'||!o?.classList||typeof o.append!=='function'){voile(fn);return}
  veiled=true;o.classList.add('on');document.body?.classList.add('voile22');const de=performance.now(),W=typeof temoin18==='object'?temoin18:null
  const fresque22=typeof fresque19==='object'&&!roam.active?fresque19:null;if(fresque22&&(!builtTown||naissances.length||A.file.length>160))fresque22.montrer()
  const but22=fresque22?.but,dire=setTimeout(()=>{o.classList.add('long13');if(fresque22){fresque22.but=but22;fresque22.montrer();fresque22.but=''}},1100),lever=()=>{clearTimeout(dire);fresque22?.ranger();W?.lever?.();avancer21(1);o.classList.remove('on','long13');document.body?.classList.remove('voile22');veiled=false;A.voile=A.noir=A.clos22=false;if(W)setTimeout(()=>W.fermer(),1200)},prets=()=>{try{prets22()}catch(e){noterFaute15('voile',e);lever()}},prets22=()=>{
   if(coulisses.pret&&rates22<6)try{if(A.travaux.length&&A.reste()){A.prise=A.appele=null;A.avancer(24)}if(A.file.length){if(A.porte22)commeOuverte22(()=>{if(!trie22){trie22=true;A.trier()}A.tour(36,6e6,2,true)});else A.tour(36,6e6,2,A.reste()>0)}}catch(e){rates22++;noterFaute15('voile',e)}
   if(roam.active&&!roomNow&&layered&&!soils.laid)poserSols();A.noir=A.vues22>=2&&performance.now()-A.vue22<600
   const q=performance.now()-de,ville=roam.active,la=A.porte22?commeOuverte22(()=>A.pressants(false,true)):A.pressants(),reste=A.travaux.length&&A.reste(),sols=ville&&!roomNow&&layered&&!soils.laid;W?.noter('prépare '+la+(reste?', bâtit':'')+(sols?', sols':''))
   tout21=max(tout21,la);avancer21(.45+.55*(1-la/max(1,tout21)))
   if((la||reste||sols)&&(q<3500||q<16e3&&(reste||sols||(A.porte22?commeOuverte22(()=>A.pressants(true,true)):A.pressants(true))))){if(A.attend||!A.file.length)setTimeout(prets,A.attend?12:24);else suite22(prets);return}
   if(ville&&la&&!A.porte22)effacer21();W?.noter('première image',true);A.voile=A.noir=false
   const n0=A.peintes22,h0=performance.now();let seul22=0;const paraitre=()=>{if(A.peintes22>n0||performance.now()-h0>1800||!A.vues22&&++seul22>6)lever();else setTimeout(paraitre,12)};setTimeout(paraitre,30)}
  let pas22=0;const canal=typeof MessageChannel==='function'?new MessageChannel():null,suite22=f=>{if(!canal||!(++pas22&3)){setTimeout(f,0);return}canal.port1.onmessage=()=>{canal.port1.onmessage=null;f()};canal.port2.postMessage(0)}
  let bati=0,tout21=0,part21=0,rates22=0,trie22=false;const avancer21=x=>{if(x>part21)o.style?.setProperty?.('--avance',(part21=x).toFixed(3))};avancer21(.02)
  let entre22=false,noirci22=false;const entrer=()=>{try{entrer22()}catch(e){noterFaute15('voile',e);if(entre22)setTimeout(prets,40);else if(++rates22<6)setTimeout(entrer,30);else lever()}},entrer22=()=>{A.noir=true;if(!coulisses.pret&&performance.now()-de<9e3){coulisses.avance(40);W?.noter('ouverture');suite22(entrer);return}if(!roam.active&&miroir.target&&miroir.face<6&&coulisses.pret){reflect();suite22(entrer);return}if(!roam.active&&!builtTown){const fini=A.batir(40);A.semer(12);if(!fini){avancer21(.36*(1-Math.exp((de-performance.now())/2600)));W?.noter('bâtit la ville');suite22(entrer);return}}bati||=performance.now();if(builtTown&&performance.now()-bati<(A.prudent?1:3e3)&&(portail22?A.naitre22:A.naitre)()){avancer21(.36+.09*(performance.now()-bati)/3e3);W?.noter('les passants');suite22(entrer);return}const noir22=230-(performance.now()-de);if(noir22>0&&!noirci22){noirci22=true;setTimeout(entrer,noir22);return}W?.noter('entre',true);A.noir=false;A.voile=true;A.vues22=0;entre22=true;A.clos22=portail22||!vers22;fn();A.clos22=false;if(portail22&&roam.active&&!roomNow&&layered&&hypot(here.x,here.z)<19.5)A.fermer22();if(W)W.la=W.la&&(roomNow?.k||(roam.active?'ville':'arène'))||W.la;A.recense();W?.noter('recensé '+A.file.length,true);setTimeout(prets,40)}
  if(!roomNow&&!roam.active)choisir22('ville');W?.ouvrir(roomNow?'de '+roomNow.k:roam.active?'de la ville':builtTown?'de l\u2019arène':'de l\u2019arène, ville à bâtir');setTimeout(entrer,!roam.active&&!builtTown?50:230)
 }
 for(const k of ['#toTown','#toTown2']){const e=$(k),f=e?.onclick;if(f)e.onclick=ev=>{if(builtTown&&!A.file.length)f.call(e,ev);else{if($('#menu').open){oldPause=false;$('#menu').close()}A.vers22=true;veil(()=>f.call(e,ev))}}}
}
//@@ cadence.js
'use strict'
const pace={level:0,last:0,crans:[[1,0],[.87,1],[.75,1],[.66,2],[.58,2],[.5,2]],mode:'auto',beat:0,demi:false,leger:0,tete:false,lieu:'duel',lieux:{},script:0,selon:[]}
pace.steps=pace.crans.map(c=>c[0])
const metronome={h:0,vu:0,pas:0}
function rythme(now){
 const M=metronome,e=now-M.vu;M.vu=now;pace.battre(e);if(!(e>2&&e<90)){M.h=now;M.pas=0;return now}
 const n=M.pas?max(1,Math.round(e/M.pas)):1,q=e/n;M.pas=M.pas&&abs(q-M.pas)<M.pas*.25?mix(M.pas,q,.06):q
 M.h+=n*M.pas;M.h+=(now-M.h)*.1;return M.h
}
function refine(level){pace.level=level;finesse=pace.steps[level];pace.alleger();resize();pace.retenir?.()}
function keepPace(now){const d=now-pace.last;pace.last=now;if(d<-1)pace.neuf();else if(d>4&&d<420)pace.noter(d)}
{
 const P=pace,N=320,D=new Float32Array(N)
 P.choix={auto:['Automatique','Soixante images par seconde d\u2019abord : le jeu allège l\u2019image tout seul, juste ce qu\u2019il faut pour ta tablette.',{de:0,bas:5,trente:2}],
  beau:['Plus beau','L\u2019image la plus fine que ta tablette tienne à soixante images par seconde. Elle ne descend jamais loin, même au plus fort du combat.',{de:0,bas:nettete.on?5:4,trente:1,fond:nettete.on?4:3}],
  fluide:['Plus fluide','Le mouvement avant tout : l\u2019image est un peu moins fine, le jeu répond mieux et la batterie dure plus longtemps.',{de:1,bas:5,trente:3}]}
 let i=0,n=0,k=0,repos=0,sage=0,attente=0,avant=null,depuis=0,vain=0,essai=null,echecs=0,ecoute=0,saut=0,creux=0,suspect=0,doute=0,sur=0,calme=0,vient=0,curieux=0,graces=0,lents=0;const inutile={},fois={}
 const regle=()=>(P.choix[P.mode]||P.choix.auto)[2],fond=(R9,T)=>{const b=T>25?R9.fond??R9.bas:R9.bas;return P.lieu==='salle'&&(T>25||!nettete.on)?min(b,max(R9.de,2)):b},vider=()=>{i=n=k=0}
 const oublier=()=>{cartes.length=0;vider();repos=sage=attente=vain=echecs=calme=vient=0;essai=avant=null}
 P.neuf=()=>{oublier();ecoute=sur=saut=suspect=doute=0;P.beat=0;P.demi=P.tete=false}
 const bride=()=>P.beat>25
 P.cible=()=>bride()||P.demi?33.3:16.7
 P.leste=l=>avance27.on?(l===P.level?P.promis?.()??l:l)>3||P.tete?1:0:P.mode==='beau'?l||P.tete?1:0:P.tete?2:P.crans[l][1]
 P.alleger=()=>{const l=P.leste(P.level);if(l!==P.leger||!P.regle){P.leger=l;P.regle=true;for(const f of P.selon)f(l)}}
 const changer=(l,demi=P.demi)=>{const autre=l!==P.level||demi!==P.demi;P.demi=demi;vider();sage=depuis=0;repos=260;if(autre)refine(l);else P.alleger()}
 P.changer=changer;P.regle9=regle;P.fond9=fond;P.ecouter=()=>{if(sur>0||bride()||P.demi)return false;ecoute=2;creux=0;vider();return true}
 const lire=ms=>{const T=P.cible();let s=0,u=0,r=0,g=0,h=0;for(let q=0;q<n&&s<ms;q++){const d=D[(i-1-q+2*N)%N];if(d<0){s-=d;h++;continue}s+=d;u+=d;g++;if(d>T*1.36)r++}return {n:g,rates:r,tetes:h,part:g?r/g:0,moyen:g?u/g:0,plein:s>=ms*.96}}
 const auPas=()=>{let u=1e9,v=0;for(let q=0;q<min(n,10);q++){const d=abs(D[(i-1-q+2*N)%N]);u=min(u,d);v=max(v,d)}return u>28&&v<42}
 P.viser=(m,T,bas)=>{const F=min(5,.3*m),veut=P.steps[P.level]*Math.sqrt(max(.05,(.92*T-F)/max(1,m-F)));let l=min(bas,P.level+1);while(l<bas&&l<P.level+3&&P.steps[l]>veut)l++;return l}
 let horloge=1;const chutes={},heure=()=>horloge
 const cartes=[];P.chrono=false;P.presse=0;P.tenir=(o,u)=>{cartes.push({o,u,l:P.level,k:P.leger});if(cartes.length>9)cartes.shift();P.chrono=true;P.presse=max(0,P.presse-1);if(!paused)P.apprendre(P.lieu,P.level,u)}
 P.carte=()=>{const L=cartes.filter(q=>q.l===P.level&&q.k===P.leger);if(L.length<3)return null;const milieu=c=>L.map(c).sort((x,y)=>x-y)[L.length>>1];return {o:milieu(q=>q.o),u:milieu(q=>q.u)}}
 P.loi=null;const vues={};P.apprendre=(lieu,l,p,k=.25)=>{const M=vues[lieu]??=[],q=M[l];if(q&&heure()-q.h<12e4){q.p=mix(q.p,p,k);q.n++;q.h=heure()}else M[l]={p,n:1,h:heure()}}
 P.lire2=lieu=>{const M=vues[lieu];if(!M)return null;let u=-1,v=-1;for(let l=0;l<P.steps.length;l++)if(M[l]&&M[l].n>3&&heure()-M[l].h<12e4){if(u<0)u=l;v=l}if(u<0||u===v||P.steps[u]**2-P.steps[v]**2<.15)return null;const K=max(0,(M[u].p-M[v].p)/(P.steps[u]**2-P.steps[v]**2));return {F:max(0,M[v].p-K*P.steps[v]**2),K}}
 P.sait=()=>P.lire2(P.lieu)||P.loi
 P.rapport=l=>{const L=P.sait(),s=P.steps[P.level]**2,q=P.steps[l]**2;return L&&L.F+L.K>0?(L.F+L.K*q)/max(.01,L.F+L.K*s):q/s*1.2**max(0,P.leger-P.leste(l))}
 P.outil=()=>({vues,loi:P.loi,tards})
 const tards={},tarder=oui=>{const K=tards[P.lieu]??=[];K[P.level]=mix(K[P.level]??.04,oui?1:0,1/240)}
 P.egal=()=>{const haut=P.haut(P.lieu),M=vues[P.lieu],q=M?.[P.level];if(!q||q.n<4||P.level<=haut)return P.level
  const K=tards[P.lieu]||[],vu=l=>M[l]&&M[l].n>3&&heure()-M[l].h<6e5
  for(let l=haut;l<P.level;l++)if(vu(l)&&M[l].p<15.4&&M[l].p<q.p*1.06+.2&&(K[l]??0)<(K[P.level]??0)+.04)return l
  for(let l=max(haut,P.level-2);l<P.level;l++)if(!vu(l)&&(!P.sait()||q.p*P.rapport(l)<17.5))return l
  return P.level}
 const tenter=()=>{const l=P.egal();if(l>=P.level)return false;const r=tards[P.lieu]?.[P.level]??.04;(tards[P.lieu]??=[])[l]=r;essai={level:P.level,tete:P.tete,egal:r,p:vues[P.lieu][P.level].p};changer(l);return true}
 const peser=()=>{const e=essai;if(e?.egal===undefined)return false;if(depuis<.9)return true;const w=lire(900),c=P.carte(),r=tards[P.lieu]?.[P.level]??0
  if(w.plein&&w.moyen>1.4*P.cible()||depuis>3&&r>e.egal+.06||depuis>2&&c&&c.u>15.4&&c.u>e.p*1.1){const n=(chutes[P.lieu]?.n||0)+1;chutes[P.lieu]={l:P.level,n,h:heure()+9e4*n};essai=null;changer(e.level);return true}
  if(!c)P.presse=max(P.presse,1);if(depuis>7){essai=null;attente=max(attente,20)}return true}
 P.prevoir=(G,T,de,bas,c=P.carte())=>{if(!c)return -1;if(avance27.on&&T<18)G=T-=2;const p=max(1,c.u-c.o),loi=!!P.sait();let l=de;for(;l<bas;l++){const q=loi?max(.5,p+c.u*(P.rapport(l)-1)):p*P.rapport(l);if(q<=G&&c.o+q<=T)break}return l}
 P.frais=()=>{if(avance27.on)return max(regle().de,1);const R9=regle(),bas=min(fond(R9,33.3),R9.trente+1),c=P.carte();return c?P.prevoir(17,20,R9.de,bas,c):min(P.level,bas)}
 let demandee=0;const interroger=()=>{if(!demandee||horloge-demandee>4e3)demandee=horloge;if(horloge-demandee<1600){P.presse=3;return true}demandee=0;return false}
 const juger=()=>{
  if(ecoute||peser())return true
  if(bride()&&P.chrono&&depuis>3&&P.carte()){const l=P.frais();if(l>P.level){essai=avant=null;attente=max(attente,45);changer(l);return true}}
  const R9=regle(),T=P.cible(),bas=fond(R9,T)
  if(avant?.l!==undefined){
   const e=avant,c=T<25?P.carte():null,rendre=()=>{const k9=e.tete?'tete':P.lieu;avant=null;fois[k9]=(fois[k9]||0)+1;inutile[k9]=heure()+min(12e4,2e4*2**(fois[k9]-1));vain=0;if(e.tete)P.tete=false;changer(e.l);calme=8;return true};if(!c&&depuis<3){P.presse=max(P.presse,1);return true}
   if(c&&!e.tete&&!(e.part>.06)&&c.u>e.u-.15*e.p)return rendre()
   if(c&&(c.u-c.o>.6*T||c.u>T)&&(e.tete||P.level<bas))avant=null;else{if(depuis<4.2)return true;const w=lire(4000);if(e.part&&w.part>.02&&w.part>.72*e.part&&!(e.m&&w.moyen<e.m*.96))return rendre();fois[e.tete?'tete':P.lieu]=0;avant=null}}
  const v=lire(420),c=lire(800),l=lire(2300),L=lire(4800)
  const q=v.n>=7&&v.rates>2&&(v.part>.32||v.moyen>1.3*T)?v:c.plein&&c.part>(essai?.05:.14)?c:l.plein&&l.part>.05?l:L.plein&&L.part>.022?L:null,tete=!P.tete&&!R9.tot&&l.tetes>2&&l.tetes>.05*(l.n+l.tetes)
  if(!q&&!tete)return false
  if(!bride()&&!P.demi&&P.passe.vu&&sur<=0&&auPas()){if(n>9){ecoute=2;creux=0;vider()}return true}
  if(essai?.demi){const w=lire(1300);if(!(w.plein&&w.moyen>1.5*T)){if(depuis<3)return true;essai=null;echecs=max(0,echecs-1)}}
  if(essai){const e=essai;essai=null;attente=e.demi?min(40,10*2**echecs++):min(900,60*3**echecs++);P.tete=!!e.tete;changer(e.level,!!e.demi);return true}
  if(tete&&!q){P.tete=true;changer(P.level);return true}
  if(P.level>R9.de&&attente<=0&&depuis>8&&T<25&&!P.occupe?.()&&P.carte()&&tenter())return true
  if(calme>0)return true
  const c9=T<25?P.carte():null
  if(c9)demandee=0;else if(q&&T<25&&P.chrono&&interroger())return true
  if(c9&&q){const p=c9.u-c9.o,fort=p>.6*T||c9.u>T,w=lire(4800),part=w.n>50?w.part:q.part,m9=w.n>50?w.moyen:q.moyen
   const deborde=c9.u>.92*T&&q.part>.05
   if(!P.demi&&P.passe.vu&&heure()<(inutile[P.lieu]||0)&&c9.u>1.25*T&&L.plein&&L.moyen>1.75*T&&L.part>.9){vain=0;attente=max(attente,min(40,10*2**echecs++));changer(R9.trente,true);return true}
   if(p<.46*T&&c9.u<.85*T||P.level<bas&&(heure()<(inutile[P.lieu]||0)||!deborde&&P.rapport(bas)>.85)){vain=0;if(!P.tete&&heure()>=(inutile.tete||0)){const e={l:P.level,p,u:c9.u,part,m:m9,tete:true};P.tete=true;changer(P.level);avant=e}else calme=15;return true}
   if(P.level<bas){const e={l:P.level,p,u:c9.u,part,m:m9};attente=max(attente,20);vain=0
    if(fort){const n=(chutes[P.lieu]?.n||0)+1;chutes[P.lieu]={l:P.level,n,h:heure()+9e4*n}}
    changer(fort?max(P.level+1,P.prevoir(.7*T,.98*T,P.level+1,bas,c9)):P.level+1);avant=e;return true}}
  const m=max(q.moyen,1.06*T);if(avant&&depuis<15&&m>avant.m*.95&&q.part>avant.part*.6)vain++;else{vain=0;P.sien=P.level}avant=null
  if(!P.passe.vu&&vain&&auPas()){P.beat=33.3;vain=0;changer(R9.de);return true}
  if(!P.tete&&!R9.tot&&(vain||tete)){P.tete=true;changer(P.level);avant={m,part:q.part};vain=0;return true}
  if(P.level<bas&&!vain){attente=max(attente,20);changer(P.viser(m,T,bas));avant={m,part:q.part};return true}
  if(T<25&&P.passe.vu&&(R9.tot||m>26)){if(!R9.tot&&!(L.plein&&L.moyen>1.65*T)){calme=L.plein?2:.4;return true}const d=vain?R9.de:R9.trente;vain=0;attente=max(attente,min(40,8*2**echecs++));changer(d,true);return true}
  if(vain){vain=0;calme=40;attente=max(attente,60);changer(max(R9.de,min(P.level,P.sien)));return true}
  calme=12;return true}
 P.haut=lieu=>{const de=regle().de,f=chutes[lieu];return f&&heure()<f.h?max(de,f.l+1):de}
 P.rafraichir=(oser=true)=>{const R9=regle();if(P.demi&&!bride()&&P.passe.vu){essai=null;attente=0;changer(fond(R9,16.7),false);return}if(P.demi||bride()||P.level<=R9.de)return;const haut=P.haut(P.lieu),v=vues[P.lieu]?.[P.level],c=v&&v.n>3&&heure()-v.h<12e4?{o:min(3,v.p/2),u:v.p}:null;let l=c?P.prevoir(9.5,14.5,min(P.level,haut),P.level,c):P.level;if(oser&&l===P.level&&tenter())return;if(oser&&l===P.level&&haut<l&&!P.lire2(P.lieu))l=max(haut,l-2);if(l<P.level){essai={level:P.level,tete:P.tete};changer(l)}}
 const monter=()=>{
  const R9=regle()
  if(essai){const c=P.cible()<25?P.carte():null;if(sage>(c&&c.u-c.o<.6*P.cible()?1.6:5)){essai=null;echecs=max(0,echecs-1);sage=0}return}
  if(P.demi&&!bride()&&P.passe.vu&&attente<=0){const c=P.carte(),b=fond(R9,16.7);if(!c&&P.chrono&&sage<6){P.presse=max(P.presse,1);return}
   if(sage>3){let l=b;if(c&&P.script<12){const p=max(1,c.u-c.o),va=l=>{const q=P.sait()?max(.5,p+c.u*(P.rapport(l)-1)):p*P.rapport(l);return q<=12.4&&c.o+q<=15.2};l=min(P.level+1,b);while(l<b&&!va(l))l++}
    avant=null;essai={level:P.level,demi:true,tete:P.tete};changer(l,false)}return}
  if(P.occupe?.())return
  const c9=P.demi||P.cible()>25?null:P.carte()
  if(c9&&P.level>R9.de){const haut=P.haut(P.lieu),l=P.prevoir(9.5,14.5,min(P.level,haut),P.level,c9)
   if(l<P.level){if(sage>1.6&&(attente<=0||l<P.level-1)){essai={level:P.level,tete:P.tete};changer(l)}return}
   if(attente<=0&&depuis>8&&tenter())return
   if(P.level>haut&&sage>5&&!P.lire2(P.lieu)&&heure()>curieux){curieux=heure()+9e4;essai={level:P.level,tete:P.tete};changer(max(haut,P.level-2));return}
   attente=max(attente,20);return}
  if(attente>0||sage<12||P.demi)return
  if(bride()&&P.chrono){const l=P.frais();if(l<P.level){essai={level:P.level,tete:P.tete};changer(l)}return}
  if(P.level>R9.de){essai={level:P.level,tete:P.tete};changer(P.level-1)}
  else if(P.tete){essai={level:P.level,tete:true};P.tete=false;changer(P.level)}}
 P.noter=d=>{
  P.compter?.(d)
  if(bride()){if(d<(avance27.on?29:25)){if(++suspect>4){P.beat=0;suspect=doute=0;sur=20;vider()}return}suspect=max(0,suspect-.12);if(!avance27.on&&(doute+=d)>2e4&&P.passe.vu){doute=0;ecoute=1;creux=0;return}}else suspect=doute=0
  attente=max(0,attente-d/1000);sur=max(0,sur-d/1000);calme=max(0,calme-d/1000);if(repos<=0&&!P.demi)tarder(P.cause===4&&d>22.7)
  horloge+=d;depuis+=d/1000;const h=vient;vient=0;if(repos>0){repos-=d;return}
  if(P.apple?.(d))return
  if(P.cause!==2&&P.cause!==3&&P.cause!==5)graces=max(0,graces-.08);else if(graces<4&&P.cible()<25){const c=P.carte();if(!c||c.u<.92*P.cible()){graces++;P.graciees=(P.graciees||0)+1;return}}
  const T9=P.cible(),calcul=h>.75*T9&&d>1.36*T9;
  if(calcul&&P.tete&&lents<150){lents++;return}if(!calcul)lents=max(0,lents-.5)
  D[i]=!P.tete&&calcul?-d:d;i=(i+1)%N;n=min(N,n+1);if(++k<4)return;k=0
  if(juger())return
  const v=lire(1200),T=P.cible();if(!v.plein)return
  if(v.part<.025&&v.moyen<1.12*T)sage+=v.moyen*4/1000;else sage=max(0,sage-v.moyen*8/1000)
  monter()}
 P.ici=()=>typeof roam==='object'&&roam?.active?typeof roomNow!=='undefined'&&roomNow?'salle':'ville':'duel'
 P.aller=l=>{P.lieux[P.lieu]=P.level;const de=regle().de,su=P.lieux[l];P.lieu=l;const c=l==='salle'?min(fond(regle(),16.7),max(P.haut(l),su??P.level-3)):max(de,su??P.level);oublier();repos=900;P.last=0;if(P.demi||c!==P.level||P.tete){P.demi=P.tete=false;refine(c)}P.rafraichir(false)}
 let vides=0;const V9=[];P.dessine=()=>{vides=0;V9.length=0}
 P.battre=e=>{if(++vides<5||!(e>5&&e<130))return;V9.push(e);if(V9.length<20)return;const q=V9.sort((x,y)=>x-y)[4];V9.length=0;P.beat=q>28?33.3:16.7}
 P.touchee=false;const toucher=()=>{if(P.touchee)return;P.touchee=globalThis.navigator?.userActivation?.hasBeenActive??true;if(P.touchee&&bride()){P.beat=0;sur=0}}
 let vue=0;P.passe=now=>{
  P.passe.vu=true;P.guet?.();if(paused)return false
  const l=P.ici();if(l!==P.lieu)P.aller(l)
  if(veiled)return false
  toucher()
  if(ecoute){
   if(saut){const e=now-vue;vue=now;if(e<25){saut=ecoute=0;P.last=0;sur=25;P.beat=16.7;P.entendu[0]++;return false}if(++saut<3)return true
    saut=0;P.last=0;if(!--ecoute){P.beat=33.3;P.entendu[1]++;vain=0;avant=null;const R9=regle(),l=P.chrono?P.frais():R9.de;if(l!==P.level&&(P.chrono||P.level>R9.de))changer(l)}return false}
   if(++creux>4){creux=0;saut=1;vue=now;return true}}
  if(P.demi&&now-vue<26)return true
  if(!P.demi&&vue&&now-vue<10&&now>=vue)return true
  vue=now;return false}
 P.passe.vu=false;P.entendu=[0,0];P.minuterie=0
 P.frein=false
 P.fin=ms=>{vient=P.der=ms;P.script=P.script?mix(P.script,ms,.05):ms;P.calcul?.(ms);P.suite?.()}
 P.choisir=mode=>{P.mode=Object.hasOwn(P.choix,mode)?mode:'auto';const R9=regle(),b=P.beat;P.neuf();P.beat=b;P.lieux={};for(const k in inutile)delete inutile[k];for(const k in fois)delete fois[k];for(const k in chutes)delete chutes[k];for(const k in vues)delete vues[k];for(const k in tards)delete tards[k];curieux=0;P.level=mode==='beau'?R9.de:min(max(P.level,R9.de),R9.bas);refine(P.level)}
}
if(!R.software){
 pace.occupe=()=>!roam.active&&!ended&&!stage
 listeners.push(name=>{if(name==='round'&&!roam.active&&coulisses.pret&&pace.lieu==='duel')pace.rafraichir()})
 listeners.push(name=>{if(name!=='draw')return;pace.dessine();const now=relais31.heure||globalThis.performance?.now?.();if(!coulisses.pret||veiled)pace.last=0;else if(now)keepPace(now)})
}
if(!R.software){let q=null;try{q=new URLSearchParams(location.search).get('avance')}catch{}const n=globalThis.navigator,ua=n?.userAgent||'';avance27.on=q==='1'||q!=='0'&&(/iP(ad|hone|od)/.test(ua)||/Macintosh/.test(ua)&&n?.maxTouchPoints>1);try{relais31.on=new URLSearchParams(location.search).get('relais')!=='0'}catch{}}
pace.relais={utile:false,plus:0,suivre:null}
if(!R.software&&typeof ResizeObserver==='function'&&typeof MessageChannel==='function'&&globalThis.navigator?.userActivation?.hasBeenActive===false){
 const L=pace.relais,e=document.createElement('i'),C=new MessageChannel();let appelee=false,vu=0,n=0,large=false,fini=false,suivis=0
 e.setAttribute('aria-hidden','true');e.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;visibility:hidden;pointer-events:none;contain:strict'
 const noter=now=>{if(fini)return;appelee=true;vu=now;requestAnimationFrame(noter)}
 const O=new ResizeObserver(()=>{
  if(navigator.userActivation.hasBeenActive){suivis=appelee?suivis+1:max(0,suivis-2);if(suivis>90){fini=true;L.utile=false;O.disconnect();e.remove();C.port1.close();return}}
  C.port2.postMessage(0)
  if(appelee){appelee=false;n=max(0,n-.34);L.utile=n>5;return}
  n=min(20,n+1);L.utile=n>5;L.plus++
  const v=performance.now(),h=+document.timeline?.currentTime||0,now=h>vu+8&&abs(v-h)<40?h:v
  enPlus14=true;try{if(typeof manette==='object')manette.relire?.(now);frame(now)}finally{enPlus14=false}})
 C.port1.onmessage=()=>{large=!large;e.style.width=large?'2px':'1px'}
 document.body.append(e);O.observe(e);requestAnimationFrame(noter)
}
const filtres14={vus:[],plafond:16}
if(!R.software&&R.getContext){
 const F=filtres14,g=R.getContext(),ext=g.getExtension?.('EXT_texture_filter_anisotropic')
 if(ext&&g.texParameterf){
  const K=ext.TEXTURE_MAX_ANISOTROPY_EXT,poser=g.texParameterf,lien={[g.TEXTURE_2D]:g.TEXTURE_BINDING_2D,[g.TEXTURE_2D_ARRAY]:g.TEXTURE_BINDING_2D_ARRAY,[g.TEXTURE_CUBE_MAP]:g.TEXTURE_BINDING_CUBE_MAP}
  g.texParameterf=function(cible,quoi,v){if(quoi!==K)return poser.call(this,cible,quoi,v);const x=lien[cible]&&g.getParameter(lien[cible]);if(x){const q=F.vus.find(o=>o.x===x);if(q)q.v=v;else F.vus.push({x,v,cible})}return poser.call(this,cible,quoi,min(v,F.plafond))}
  F.regler=n=>{if(n===F.plafond)return;F.plafond=n;F.vus=F.vus.filter(o=>g.isTexture(o.x));for(const o of F.vus){R.state.bindTexture(o.cible,o.x);poser.call(g,o.cible,K,min(o.v,n))}R.state.unbindTexture()}
  pace.selon.push(l=>F.regler([16,4,2][l]))}
}
if(typeof ombre14==='object')pace.selon.push(l=>ombre14.regler([2048,1536,1024][l]))
pace.ecran=()=>[min(innerWidth,innerHeight),max(innerWidth,innerHeight),globalThis.devicePixelRatio||1].join('x')
if(!R.software){
 const mode=keep.get('fluidite','auto');if(Object.hasOwn(pace.choix,mode))pace.mode=mode
 if(typeof partie==='object'&&partie.communs)for(const k of ['fluidite','mesure14','ips14','relais31'])partie.communs.add(k)
 const VU=avance27.on?29:14
 const lue=()=>{const su=keep.get('finesse',null);return su&&su.v===VU&&su.m===pace.mode&&su.e===pace.ecran()&&su.l&&typeof su.l==='object'?su:null},de=()=>pace.choix[pace.mode][2].de
 {const su=lue(),R9=pace.choix[pace.mode][2];if(su?.loi&&su.loi.F>=0&&su.loi.K>=0)pace.loi=su.loi;if(su)for(const k of ['duel','ville','salle'])if(pace.steps[su.l[k]]!==undefined)pace.lieux[k]=min(R9.bas,su.l[k])
  pace.sue=!!su&&!su.d&&!su.b&&Date.now()-(+su.t||0)<216e5&&!(pace.lieux.duel>R9.de);const l=pace.lieux.duel??de();if(l>0)refine(l);else pace.alleger()}
 pace.retenir=()=>{if(coulisses.pret&&!(avance27.on&&pace.beat>25))keep.set('finesse',{v:VU,t:Date.now(),m:pace.mode,e:pace.ecran(),l:{...pace.lieux,[pace.lieu]:pace.promis?.()??pace.level},loi:pace.loi,d:pace.demi?1:0,b:pace.beat>25||pace.frein?1:0})}
 pace.essayer=fini=>{
  const R9=pace.choix[pace.mode][2],depart=R9.de;if(avance27.on){const l=pace.lieux.duel??max(depart,3);if(l!==pace.level)refine(l);pace.sue=true;pace.retenir()
   const E=[];let der=0;const pas=h=>{if(der)E.push(h-der);der=h;if(!paused||document.hidden){fini(true);return}if(E.length<15){requestAnimationFrame(pas);return}E.sort((x,y)=>x-y);if(E[7]>29&&E[7]<38&&E[12]<45){pace.beat=33.3;pace.entendu[1]++}fini(true)};requestAnimationFrame(pas);return}
  let n=0,s=0,der=0,avant=0,tours=0,fine=null;if(pace.level!==depart)refine(depart)
  const lent=pace.beat>25||pace.relais.utile,double=lent&&globalThis.navigator?.userActivation?.hasBeenActive===false,T=lent?33.3:16.7
  const clore=l=>{if(l!==pace.level)refine(l);pace.sue=true;pace.retenir();fini(true)}
  const image=now=>{
   if(document.hidden||!paused||stage||roam?.active||!$('#menu')?.open){fini(false);return}
   const d=now-der;der=now;if(n>4)s+=min(d,120);if(++n<16){pace.last=0;pace.guet?.();draw();finir14();if(double){draw();finir14()}if(n>3)pace.borner?.();requestAnimationFrame(image);return}
   const c9=double?null:pace.carte();if(c9){
    if(!fine&&R9.bas>depart+1){fine=c9;refine(R9.bas);n=s=0;requestAnimationFrame(image);return}
    if(fine){const p1=fine.u,p2=c9.u,q1=pace.steps[depart]**2,q2=pace.steps[pace.level]**2,K=max(0,(p1-p2)/(q1-q2));pace.loi={F:+max(0,p2-K*q2).toFixed(2),K:+K.toFixed(2)};refine(depart)}
    clore(pace.prevoir(7.5,12.5,depart,R9.bas,fine||c9));return}
   const m=s/11;if(avant&&m>avant*.95&&m>1.2*T){clore(depart);return}
   if(m>1.12*T&&pace.level<R9.bas&&tours++<4){avant=m;refine(pace.viser(m,T,R9.bas));n=s=0;requestAnimationFrame(image);return}
   clore(pace.level)}
  requestAnimationFrame(image)}
}
if(!R.software){
 const P=pace,{round}=Math,cours={},la=()=>stage?'entree':P.lieu,dom=typeof document.createElement==='function'&&!!document.body
 let vif=null,vn=0,vt=0
 const memoire9=()=>[typeof accrocs26==='object'?accrocs26.nb||0:0,typeof tas14==='object'&&tas14.pret?1:0,typeof soute29==='object'?round(soute29.pris/1e6):0]
 P.compter=d=>{
  relais31.compter(d)
  const m=cours[la()]??={n:0,t:0,r:0,g:0,p:0,s:0,k:0,w:0,x:0,u:0,v:0,y:0,a:0,b:0,e:0,B:P.ramasses||0,N:memoire9(),Z:[patience28.retenus,R.info?.programs?.length||0],H:[0,0,0,0,0,0]},e=typeof page14==='object'&&!!page14.ecrite,h=P.der||0;if(e){page14.ecrite=false;m.e++}P.cause=d>22.7&&P.accuser?.(d,h)||0;P.der=0;m.n++;m.t+=d;if(d>22.7){m.r++;if(h>9)m.a++;else if(e)m.b++;(m.q??=[0,0,0,0,0,0,0])[P.cause]++}m.H[d<14?0:d<18.4?1:d<22.7?2:d<30?3:d<36?4:5]++;if(d>45){m.g++;(m.G??=[0,0,0,0,0,0,0])[P.cause]++}m.p=max(m.p,d);if(m.t>9e4)P.relever()
  if(vif){vn++;vt+=d;if(vt>500){const v=round(1000*vn/vt),sur=P.beat>25?30:60;vif.textContent=v+' / '+sur;vif.className=v>sur*.93?'':v>sur*.73?'moyen':'bas';vn=vt=0}}}
 P.calcul=ms=>{const m=cours[la()];if(m){m.s+=ms;m.k++}}
 P.etape=(k,ms)=>{const m=cours[la()];if(m&&ms<200){const q=m.D??=[0,0,0,0];q[2*k]+=ms;q[2*k+1]++}}
 const systeme14=()=>{try{const S=[[26,'Error',Error.isError],[18.4,'It',globalThis.Iterator?.prototype?.map],[18.2,'Try',Promise.try],[17.4,'Res',Promise.withResolvers],[17,'Can',globalThis.URL?.canParse],[16.4,'Arr',Array.fromAsync]];return S.find(s=>s[2])?.[0]||16}catch{return 0}}
 P.releves=()=>{const L=keep.get('mesure14',null);return Array.isArray(L?.k)?L.k:[]}
 P.relever=()=>{
  const K=P.releves().slice();let neuf=false
  for(const l in cours){const m=cours[l];if(m.t<4000)continue;delete cours[l];neuf=true
   K.push({j:Date.now(),l,s:round(m.t/1000),i:+(1000*m.n/m.t).toFixed(1),r:+(100*m.r/m.n).toFixed(1),g:m.g,p:round(m.p),c:+(m.s/max(1,m.k)).toFixed(1),n:P.level,a:P.tete?1:0,d:P.demi?1:0,b:+P.beat.toFixed(1),t:P.touchee?1:0,x:P.relais.utile?1:0,w:m.x?+(m.w/m.x).toFixed(1):0,u:m.v?+(m.u/m.v).toFixed(1):0,y:m.v?+(m.y/m.v).toFixed(1):0,z:P.frein?1:0,A:avance27.on?[avance27.actif?1:0,+avance27.d.toFixed(1),avance27.oublis]:0,H:m.H,o:[...P.entendu,P.minuterie],j9:typeof aisance==='object'?[aisance.file?.length||0,aisance.travaux?.length||0]:0,h:Object.entries(P.outil().vues[l]||{}).map(([c,q])=>[+c,+q.p.toFixed(1),round(100*(P.outil().tards[l]?.[c]??-.01))]),f:[round(100*m.a/max(1,m.r)),round(100*m.b/max(1,m.r)),round(100*m.e/m.n)],q:m.q||0,Q:m.G||0,D:m.D?[0,2].map(k=>+(m.D[k]/max(1,m.D[k+1])).toFixed(1)):0,B:(P.ramasses||0)-(m.B||0),perdu:typeof relance13==='object'&&relance13.fois?[relance13.fois,soute29.repeintes]:0,N:m.N?memoire9().map((v,i)=>i?v:v-m.N[0]).concat(m.N[1],typeof sommeil29==='object'?[sommeil29.dort?1:0,sommeil29.fois]:[]):0,Z:m.Z?[patience28.retenus-m.Z[0],(R.info?.programs?.length||0)-m.Z[1]]:0})}
  if(neuf)keep.set('mesure14',{v:1,ou:[(globalThis.location?.hostname||'').split('.').slice(-2)[0].slice(0,8),globalThis.top===globalThis.self?0:1],loi:P.loi,e:P.ecran(),q:systeme14(),m:P.mode,o:typeof ombre14==='object'&&ombre14.on?1:0,T:typeof tenue28==='object'?tenue28.releve():0,W:relais31.n?[relais31.pair?1:0,relais31.rattrapes,relais31.X]:0,er:journal15.map(q=>[q.s,q.n]),F:typeof accrocs26==='object'?accrocs26.grands||0:0,S:typeof accrocs26==='object'?accrocs26.bilan||0:0,k:K.slice(-24)})}
 listeners.push(name=>{if(name==='end'||name==='town'||name==='room')P.relever()})
 document.addEventListener?.('visibilitychange',()=>{if(document.hidden)P.relever()})
 if(typeof MessageChannel==='function'&&typeof performance==='object'){
  const g=R.getContext?.(),C=new MessageChannel();let rang=0,parti=0,borne=null,pose=0,ordres=0,tours=0,calcul9=0,promise=false
  const sourde=P.sourde=/^Apple/.test(globalThis.navigator?.vendor||'')
  P.ordre27=(c,e)=>{const A=avance27;if(!A.on)return;const x=c+e+(A.actif?max(0,c-A.d):0);A.moy=A.moy===undefined?x:mix(A.moy,x,.12);const [bas,haut]=P.cible()>25?[25,30]:[9.5,12];if(A.actif?A.moy<bas:A.moy>haut){A.actif=!A.actif;A.moy=A.actif?haut+2:bas-2}}
  P.borner=()=>{if(borne||!g?.fenceSync||g.isContextLost())return;calcul9=P.der||0;borne=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);g.flush();pose=performance.now();ordres=tours=0;C.port2.postMessage(0)}
  P.guet=()=>{if(!borne)return;if(g.isContextLost()){borne=null;return}const fini=g.getSyncParameter(borne,g.SYNC_STATUS)===g.SIGNALED,e=performance.now()-pose;ordres||=max(.1,e);if(!fini)return
   g.deleteSync(borne);borne=null;if(e>400)return;P.tenir(ordres,e+(avance27.on?max(0,calcul9-1):0));P.ordre27(calcul9,e);const m=cours[la()];if(m){m.u+=e;m.y+=ordres;m.v++}}
  const relire=()=>{P.guet();if(borne&&performance.now()-pose<70)setTimeout(relire,4)}
  const promettre=()=>{if(borne||promise||!g?.fenceSync)return;const h=performance.now(),c=P.der||0;promise=true;setTimeout(()=>{promise=false;if(borne||paused||g.isContextLost())return;calcul9=c;borne=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);g.flush();pose=h;ordres=performance.now()-h;tours=400;setTimeout(relire,1)},8)}
  P.suite=()=>{if(++rang%3===0&&!parti){parti=performance.now();C.port2.postMessage(0)}if(sourde){if(rang%240===7||P.presse>0&&rang%40===2)promettre()}else if(rang%24===7||P.presse>0&&rang%5===2)P.borner()}
  C.port1.onmessage=()=>{if(parti){const e=performance.now()-parti,m=cours[la()];parti=0;if(m&&e<400){m.w+=e;m.x++}}P.guet();if(borne&&tours++<400&&performance.now()-pose<24)C.port2.postMessage(0)}
  const Q={fin:0,libre:0,vu:0,carte:0,mure:0,borne:null,arme:false},D9=new MessageChannel(),AT=20,armer=ms=>{if(!Q.arme){Q.arme=true;setTimeout(garde,ms)}}
  D9.port1.onmessage=()=>{if(!Q.libre)Q.libre=max(.1,performance.now()-Q.fin)}
  function garde(){
   Q.arme=false;const e=performance.now()-Q.fin;if(!Q.fin||e>400||paused)return
   if(e<AT-2){armer(AT-e);return}
   const premier=!Q.vu;if(premier)Q.vu=e
   if(Q.borne&&Q.carte<=0){if(g.isContextLost()){Q.borne=null;return}const fini=g.getSyncParameter(Q.borne,g.SYNC_STATUS)===g.SIGNALED;Q.carte=fini?premier?.1:e:-1;if(!fini)armer(4)}}
  const suite=P.suite;P.suite=()=>{suite();if(Q.borne)g.deleteSync(Q.borne);Q.borne=!sourde&&g?.fenceSync&&!g.isContextLost()?g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0):null;Q.libre=Q.vu=Q.carte=0;Q.fin=performance.now();D9.port2.postMessage(0);armer(AT)}
  P.pouls=Q;P.accuser=(d,h)=>{
   if(!Q.fin||d>400)return 6;if(h>14||h>.5*d)return 1
   if(!Q.libre||Q.libre>max(9,.42*d))return 2
   if(d>h+AT+16&&(!Q.vu||Q.vu>AT+14))return 3
   if(Q.carte<0||Q.carte>.5*d||sourde&&Q.vu)return 4
   if(d<40){const c=P.carte();if(c&&c.u>.8*P.cible())return 4}
   return Q.vu?5:0}
  P.ramasses=0;P.ramasse=-1e9;if(typeof FinalizationRegistry==='function'){const L=new FinalizationRegistry(()=>{P.ramasses++;P.ramasse=performance.now();P.balayee?.();temoin()}),temoin=()=>L.register({n:P.ramasses},0);P.registre=L;temoin()}
 }
 P.sonder=()=>{const T=[];let der=0,n=0;const pas=()=>{const h=performance.now();if(n>11)T.push(h-der);der=h;if(++n<23)setTimeout(pas,0);else{T.sort((x,y)=>x-y);P.minuterie=round(T[T.length>>1]);P.frein=P.minuterie>20}};setTimeout(pas,0)}
 P.conseil=()=>globalThis.navigator?.userActivation?.hasBeenActive===false?P.beat>25?'toucher':'':P.beat>25?P.frein?'eco':'batterie':P.frein?'chaud':''
 const tel19=min(globalThis.screen?.width||1e3,globalThis.screen?.height||1e3)<500,ordi19=!(globalThis.navigator?.maxTouchPoints>0)
 const conseils=tel19?{eco:'Ton téléphone économise sa batterie : il limite les jeux à trente images par seconde. Pour en avoir soixante : Réglages, Batterie, puis coupe « Mode économie d\u2019énergie ».',chaud:'Ton téléphone a chaud et ralentit de lui-même. Quelques minutes de repos, et le jeu retrouve ses soixante images.',
  toucher:'Touche l\u2019écran une fois avec le doigt : ton téléphone ne donne que trente images par seconde à un jeu qu\u2019il n\u2019a pas encore senti.',batterie:'En ce moment, ton téléphone limite l\u2019écran à trente images par seconde : c\u2019est son mode économie d\u2019énergie, ou il a trop chaud. Réglages, puis Batterie.'}
  :ordi19?{eco:'Ton ordinateur économise sa batterie et limite les jeux à trente images par seconde. Branche-le pour en avoir soixante.',chaud:'Ton ordinateur ralentit de lui-même : il a chaud, ou il est sur batterie. Branche-le, et le jeu retrouve ses soixante images.',
  toucher:'Clique une fois dans le jeu : le navigateur ne donne que trente images par seconde à une page que personne n\u2019a touchée.',batterie:'En ce moment, ton ordinateur limite l\u2019écran à trente images par seconde. Branche-le pour en avoir soixante.'}
  :{eco:'Ta tablette économise sa batterie : elle limite les jeux à trente images par seconde. Pour en avoir soixante : Réglages de la tablette, Batterie, puis coupe « Mode économie d\u2019énergie ».',chaud:'Ta tablette a chaud et ralentit d\u2019elle-même. Quelques minutes de repos, et le jeu retrouve ses soixante images.',
  toucher:'Touche l\u2019écran une fois avec le doigt : ta tablette ne donne que trente images par seconde à un jeu qu\u2019elle n\u2019a pas encore senti.',batterie:'En ce moment, ta tablette limite l\u2019écran à trente images par seconde : c\u2019est son mode économie d\u2019énergie, ou elle a trop chaud. Réglages de la tablette, puis Batterie.'}
 const courts={eco:ordi19?'Trente images par seconde : branche ton ordinateur.':'Trente images par seconde : coupe l\u2019économie d\u2019énergie '+(tel19?'du téléphone.':'de la tablette.'),chaud:tel19?'Ton téléphone a chaud : il ralentit un peu.':ordi19?'Ton ordinateur a chaud : il ralentit un peu.':'Ta tablette a chaud : elle ralentit un peu.',toucher:'Touche l\u2019écran une fois : le jeu devient fluide.',batterie:ordi19?'Trente images par seconde : branche ton ordinateur.':'Trente images par seconde : économie d\u2019énergie, ou appareil trop chaud.'}
 if(dom){
  P.montrer=on=>{if(!on){vif?.remove();vif=null;return}if(vif)return;vif=make('div','','');vif.id='ips14';vif.setAttribute?.('aria-hidden','true');document.body.append(vif);vn=vt=0}
  P.montrer(keep.get('ips14',false)===true)
  let mot=null,dit='',quand=0,fin=0,tour=0
  const poser=mots9=>{const texte=mots9.replace(/ ([!?;:»])/g,'\u00a0$1'),ou=$('#menu')?.open?$('#menu'):document.body;if(!mot){mot=make('div','toucher14','');mot.setAttribute?.('role','status')}if(mot.textContent!==texte)mot.textContent=texte;if(mot.parentNode!==ou)ou.append(mot)}
  const veiller=()=>{
   const vierge=globalThis.navigator?.userActivation?.hasBeenActive===false
   if(vierge&&typeof manette==='object'&&manette.actif)poser(P.beat>25?'Touche l\u2019écran une fois avec le doigt : le jeu passe à soixante images par seconde':'Touche l\u2019écran une fois avec le doigt : le son se réveille')
   else if(!vierge&&P.conseil()&&(dit!==P.conseil()||performance.now()-quand>18e5)&&$('#menu')?.open&&coulisses.pret){dit=P.conseil();quand=performance.now();fin=6;poser(courts[dit]||conseils[dit])}
   else if(fin>0)fin--
   else if(mot){mot.remove();mot=null}
   const chantier=!coulisses.pret||typeof aisance==='object'&&(aisance.file?.length||aisance.travaux?.length)
   if(!vierge&&paused&&!document.hidden&&++tour%5===2){if(chantier)P.frein=false;else P.sonder()}
   later(veiller,1000)}
  later(veiller,2500)}
 P.regler=k=>{keep.set('fluidite',k);P.choisir(k);P.sue=false;if(typeof aisance==='object')aisance.jauge=''}
 P.dernier=()=>{const K=P.releves(),D=[['duel','en duel'],['ville','en ville'],['salle','dans les maisons']].map(([l,mot])=>{const q=K.findLast?.(o=>o.l===l);return q?round(q.i)+' '+mot:''}).filter(Boolean);return D.length?'Dernier relevé : '+D.join(', ')+' (images par seconde).':''}
 if(typeof accueil==='object'&&accueil.rayons)accueil.rayons.push(o=>{
  const {rayon,bouton,coche,bruit,peindre}=o,c=conseils[P.conseil()],d=P.dernier(),montre=keep.get('ips14',false)===true
  return o.el2('div','cadence13',rayon('Fluidité','qui',...Object.entries(P.choix).map(([k,[nom]])=>coche(bouton('carte',()=>{P.regler(k);bruit('choix');peindre()},make('strong','',nom)),P.mode===k))),make('p','note12',P.choix[P.mode][1].replace(/ta tablette/g,tel19?'ton téléphone':ordi19?'ton ordinateur':'ta tablette')),c?make('p','note12 conseil14',c):null,d?make('p','note12',d):null,
   o.inter?o.el2('section','confort',o.el2('div','choix',o.inter('Compteur d\u2019images','Le nombre d\u2019images par seconde, dans un coin',montre,()=>{keep.set('ips14',!montre);P.montrer?.(!montre)}),typeof accrocs26==='object'&&o.geste?accrocs26.geste(o):null)):null)
 })
}
//@@ finesse.js
const tenue28={on:true,journal:[],vus:{},base:{},releve:()=>null,etat:()=>null}
{
 const P=pace,S=tenue28,N=240,F9=new Uint8Array(N),D9=new Float32Array(N);let i=0,n=0,chaud=0,but=null,phase=null,t9=0,l0=0,m0=0,m1=0,entre=0,gueri=-1e9,saine=false,sonde=null,cede=0,pese=0,b9=0,rates=[],essai=false,libre=0,muet=0,h=0,garde=null,mode0=P.mode,lance=-1e9,vu=0,T9=16.7,l60=null,k30=0;const E9=new Uint8Array(60)
 const bloc={},vain={},actif=()=>S.on&&avance27.on&&P.passe.vu&&!P.demi,lent9=()=>T9>25,cle=()=>P.lieu+(lent9()?'30':''),K=x=>lent9()?Math.ceil(x*.55):x
 const bornes=()=>{const R9=P.regle9(),de=max(R9.de,P.lieu==='duel'||P.mode==='beau'?0:P.mode==='fluide'?2:1);return {de,bas:P.fond9(R9,T9),trente:max(de,R9.trente)}}
 const vider=(ms=350)=>{i=n=0;chaud=ms}
 const part=k=>{if(n<k)return -1;let r=0;for(let q=0;q<k;q++)r+=F9[(i-1-q+2*N)%N];return r/k}
 const moyenne=(k=N)=>{if(n<k)return 0;let s=0;for(let q=0;q<k;q++)s+=D9[(i-1-q+2*N)%N];return s/k}
 const juge=d=>d<=(lent9()?45:22.7)?0:P.cause===4?1:P.cause===1||d>=(lent9()?80:38)?-1:1
 const fort=()=>P.lieu==='duel'?bornes().de:max(bornes().de,3)
 const haut=()=>{let l=bornes().de;for(const [k,q] of Object.entries(bloc[cle()]||{}))if(q.h>h)l=max(l,+k+1);return l}
 const refuser=(l,ms)=>{const q=(bloc[cle()]??={})[l]??={n:0,h:0};q.h=h+min(9e5,ms*2**q.n++)}
 const dire=(quoi,l,p)=>{S.journal.push([Math.round(h/1000),P.lieu[0]+(lent9()?'½':''),quoi,P.level,l,Math.round(p*100),Math.round(P.carte()?.u||0)]);if(S.journal.length>40)S.journal.shift()}
 const aller=(l,ms)=>{vider(ms);entre=h;nettete.tenue=P.steps[min(l,garde??but??l)];P.changer(l)}
 const compter9=(l,ms,net=false)=>{rates.push([l,h]);rates=rates.filter(q=>h-q[1]<(lent9()?9e4:3e4));if(net||rates.filter(q=>q[0]===l).length>1){refuser(l,ms);but=min(bornes().bas,max(but,l+1));rates=[]}}
 const base9=l=>(S.base[cle()]??=[])[l]??={n:0,r:0},taux=l=>{const q=base9(l);return q.n>=K(1500)?q.r/q.n:-1}
 const peser9=l=>{const x=taux(l);if(l>=bornes().bas||x<.06||h<pese)return;pese=h+2e4;const c=taux(l+1);if(c<0){sonde={l,h};but=l+1;libre=h+6e4;dire('sonde',l+1,x)}else if(c<.6*x-.005){refuser(l,12e4);but=l+1;dire('mieux vaut',l+1,x)}}
 const vitrine=()=>typeof vitrine31==='object'&&vitrine31.la
 const scene=()=>!!stage||ended||typeof fatal==='object'&&!!fatal.S||vitrine()
 const calme=()=>P.lieu!=='duel'||!a.k&&!b.k&&hypot(a.x-b.x,a.z-b.z)>1.5
 const zero=()=>{but=garde=phase=null;rates=[];essai=saine=false;sonde=null;pese=h+1e4;entre=h;libre=h+3e3}
 P.promis=()=>garde??(but===null?P.level:essai?min(bornes().bas,but+1):but)
 const dormir=()=>{const l=P.promis(),v=min(bornes().bas,max(l+2,4));if(!actif())return;essai=false;phase=null;if(v<=l||lent9())return;but=l;if(v!==P.level)aller(v,150)}
 P.apple=d=>{
  if(!actif()){const l=P.promis();zero();nettete.tenue=0;vider();if(P.level<l)P.changer(l);return false}
  {const n9=performance.now(),e=n9-vu;vu=n9;if(e>2500&&vu!==e){dormir();return true}}
  if(P.mode!==mode0){mode0=P.mode;zero();for(const o of [bloc,vain,S.base])for(const k in o)delete o[k];vider()}
  if((P.beat>25)!==lent9()){const q=P.promis();zero()
   if(P.beat>25){l60={...P.lieux,[P.lieu]:q};P.lieux={};T9=33.3;aller(max(bornes().de,min(q,1)))}else{P.lieux=l60||P.lieux;T9=16.7;l60=null;const l=P.lieux[P.lieu]??3;if(l!==P.level)P.changer(l);dormir()}
   dire('écran',Math.round(1e3/T9),0);return true}
  h+=d;if(chaud>0){chaud-=d;return true}
  const j=juge(d),l=P.level,V=(S.vus[cle()]??=[])[l]??=[0,0,0];V[0]++;if(j>0)V[1]++;else if(j<0)V[2]++
  if(!lent9()&&!phase){E9[k30++%60]=d>29.5&&d<38?1:d<29?2:0;if(k30>=60&&!(k30%20)){let x=0,y=0;for(const q of E9)q===1?x++:q===2&&y++;if(x>=40&&y<7&&P.ecouter()){k30=0;vider();return true}}}
  if(phase)t9+=d
  if(j<0&&!phase)return true
  F9[i]=max(0,j);D9[i]=d;i=(i+1)%N;n=min(N,n+1)
  const {de,bas,trente}=bornes(),en=scene();but??=l
  if(en){if(garde===null){garde=P.promis();phase=null;essai=false;sonde=null;cede=0}but=min(bas,(typeof fatal==='object'&&fatal.S?min(garde,lent9()?1:2):vitrine()?min(garde,1):garde)+cede)}
  else if(garde!==null){but=garde;garde=null;phase=null;entre=h}
  const prise=part(K(en?8:12))>=.8?1:part(K(36))>.55?.6:part(K(110))>.34?.35:0
  if(phase){
   if(phase==='élan'){if(t9>800){phase='chute';aller(min(bas,max(but,3)),150)}return true}
   const p=part(K(18)),p9=part(K(14)),fini=quoi=>{dire(quoi,but,max(p,p9));phase=null;entre=h;saine=quoi==='mieux';if(saine){gueri=h;delete vain[cle()]}return true}
   if(p>=0&&p<=.2)return fini('mieux')
   const q=part(K(36));if(!(p9>.7)&&q<0)return true
   if(q>=0&&q<=.34)return fini('assez')
   const m=moyenne(min(n,K(36)))
   if(phase==='creux'&&en&&l<bas){phase='fond';cede++;aller(bas,120);return true}
   if(phase!=='chute'&&h-lance>(en?4e3:1.8e3)){lance=h;phase='élan';m1=m;t9=0;aller(fort(),120);return true}
   if(en){phase=null;cede=min(bas,cede+2);entre=h;dire('scène',l,max(q,p9));return true}
   if(phase==='chute'&&p9>.7)compter9(l,4e4)
   const w=vain[cle()]??={n:0,h:0};w.h=h+min(h-gueri<9e4?5e3:3e4,1e3*2**w.n++);phase=null;saine=false;const v=m1&&m1<.93*m0?bas:max(l0,but);dire('rien',v,max(q,p9));but=v;aller(v);return true}
  const ouvert=h>=(vain[cle()]?.h??0)
  if(prise&&ouvert){
   if(en){if(h-entre<2e3&&l<=but)cede++}else if(lent9()||h-entre<4e3&&(saine||essai))compter9(l,lent9()?18e4:essai?6e4:4e4,essai&&prise>.5);

   essai=false;l0=but;m0=moyenne(min(n,K(36)));m1=0;t9=0;dire('moins',but,part(K(12)))
   if(l>bas-2&&h-lance>1.8e3){lance=h;phase='élan';aller(fort(),120)}else{phase='creux';aller(min(bas,l+2),120)}if(l<=l0&&!en)base9(l).r+=25;return true}
  if(l>but){const p=part(K(20));if(p>=0&&p<=.12){const v=l-1;if(v<haut())but=l;else aller(v,120)}return true}
  if(l<but){aller(but);return true}
  if(en)return true
  {const b=base9(l);b.n++;b.r+=j>0?1:0;if(b.n>12e3){b.n/=2;b.r/=2}}
  if(sonde&&h-sonde.h>4e4&&l===sonde.l+1&&taux(l)>=0){const v=sonde.l,x=taux(l),y=taux(v);sonde=null;if(!(x<.6*y-.005)&&v>=haut()){but=v;pese=h+24e4;dire('égal',v,x);aller(v,150);return true}refuser(v,12e4);dire('mieux vaut',l,y)}
  if(!sonde&&!essai&&!(b9++%300)){peser9(l);if(but!==l)return true}
  if(!lent9()&&(l>=bas||!ouvert)&&moyenne()>27.5){dire('trente',trente,part(K(N)));P.changer(l>=bas?trente:l,true);return true}
  if(essai&&h-entre>6e3){essai=false;libre=h+9e3;dire('oui',l,max(0,part(K(110))));P.retenir?.()}
  if(!essai&&!sonde&&h>libre&&l>de&&h-entre>5e3&&!(taux(l)>.15)&&n>=K(200)&&part(K(200))<=.12&&calme()){if(l-1<haut()){libre=h+4e3;return true}essai=true;but=l-1;rates=[];dire('essai',but,part(K(200)));aller(but,150)}
  return true}
 {const r0=P.rafraichir;P.rafraichir=oser=>{if(!actif())r0(oser);else if(oser!==false)dormir()}}
 {const a0=P.aller;P.aller=l=>{const q=P.lieu,v=P.promis(),su=P.lieux[l];zero();a0(l);P.lieux[q]=v;vider();if(!actif())return;const {de,bas}=bornes(),b9=min(bas,su??max(de,lent9()?1:3)),c=lent9()?b9:min(bas,max(b9+2,4));but=b9;if(c!==P.level)refine(c)}}
 S.releve=()=>{const o={};for(const [k,L] of Object.entries(S.vus))o[k]=L.map((q,l)=>q?[l,...q]:0).filter(Boolean);return avance27.on?{v:o,j:S.journal.slice(-24)}:0}
 S.neuf=()=>{h=0;zero();lance=gueri=-1e9;T9=16.7;l60=null;k30=0;S.vus={};S.journal.length=0;for(const o of [bloc,vain,S.base])for(const k in o)delete o[k];vider()}
 S.actif=actif;S.etat=()=>({but,phase,essai,rates:rates.length,haut:haut(),n})
}
//@@ brasier.js
'use strict'
const brasier={porteurs:new Set(),portee:34,devant:-.36,derriere:.52}
{
 const B=brasier,fiches=new WeakMap(),up9=[0,1,0]
 B.profil=(g,assise=.51,visage=false)=>{
  const P=g.attributes.position,n=56,z0=-.56,pas=.02,C=new Float32Array(n).fill(-9),F=new Float32Array(n).fill(-9)
  for(let i=0;i<P.count;i++){const x=abs(P.getX(i)),z=P.getZ(i);if(x>.075||abs(z)>.56)continue;const y=P.getY(i)-assise,j=(z-z0)/pas;if(y<-.45||hypot(x,z)<.145)continue;for(let k=max(0,Math.ceil(j-1.9));k<=min(n-1,j+1.9);k++){if(x<.05)C[k]=max(C[k],y);if(x>.028)F[k]=max(F[k],y)}}
  const lisse=(L,rab)=>{let a=-1;for(let i=0;i<n;i++)if(L[i]>-1){if(a>=0)for(let k=a+1;k<i;k++)L[k]=mix(L[a],L[i],(k-a)/(i-a));else for(let k=0;k<i;k++)L[k]=L[i];a=i}for(let k=a+1;k<n;k++)L[k]=a<0?0:L[a];for(let t=0;t<4;t++){const q=L.slice();for(let i=0;i<n;i++){const m=(q[max(0,i-1)]+q[i]*2+q[min(n-1,i+1)])/4;L[i]=t<2?max(m,q[i]-rab):m}}return L}
  lisse(C,.004);lisse(F,.004);const lire=L=>z=>{const x=clamp((z-z0)/pas,0,n-1.001),i=Math.floor(x);return mix(L[i],L[i+1],x-i)},crete=lire(C),flanc=lire(F)
  let av=visage?-.02:B.devant,ar=B.derriere;while(av<-.16&&crete(av)<-.2)av+=.02;while(ar>.2&&crete(ar)<-.24)ar-=.02
  return {crete,flanc:z=>min(flanc(z),crete(z)),av,ar,normale:z=>{const d=(crete(z+.03)-crete(z-.03))/.06,l=hypot(1,d);return [0,1/l,-d/l]}}
 }
 B.peigne=(A)=>{
  const M=new Smith().on('cimier'),{trim:T9,gold:O,brass:G}=hue,L=A.ar-A.av,N9=max(3,Math.round(L/.082)),z=u=>mix(A.av,A.ar,u),bout=u=>ease(min(u,1-u)*7)
  for(const f of [-1,1])M.patch((u,v)=>{const q=z(u),k=abs(sin(PI*N9*u)),h=(.022+.034*k**.7)*bout(u)+.004,y=mix(max(A.flanc(q)-.02,A.crete(q)-.09),A.crete(q)+h,v);return [f*(mix(.056,.041,v)*(.25+.75*bout(u))+.004*sin(PI*v)),y,q+(1-k)*.006*v,mix(.66,1.12,v)]},seg(N9*5.4),1,T9,{both:true,out:[-f*.4,A.crete(z(.5)),z(.5)]})
  for(const f of [-1,1])M.patch((u,v)=>{const q=z(u),a=tau*v,r=.0095*(.3+.7*bout(u));return [f*(.060*(.22+.78*bout(u))+r*cos(a)),max(A.flanc(q),A.crete(q)-.07)+.006+r*sin(a),q]},seg(22),3,O,{out:[f*.06,A.flanc(z(.5)),z(.5)]})
  for(const [u,s] of [[0,-1],[1,1]]){const q=z(u);M.ball(0,A.crete(q)+.012,q+s*.012,.040,.034,.034,G,0,seg(9));M.ball(0,A.crete(q)+.036,q+s*.030,.021,.021,.021,O,0,seg(6))}
  M.lathe(0,.136,0,[[.088,0],[.106,.014],[.104,.030],[.082,.036]],G,0,seg(16));for(let i=0;i<8;i++){const h=i*PI/4;M.ball(.103*sin(h),.156,.103*cos(h),.0135,.0135,.0135,O,0,4)}
  return M
 }
 class Foyer9{
  constructor(){this.P=[];this.N=[];this.F=[];this.A=[];this.I=[];this.n=0}
  point(p,n,f,a){this.P.push(...p);this.N.push(...n);this.F.push(...f);this.A.push(...a);return this.n++}
  langue(r,dir,L,l,e,{couche=.5,cote=0,tors=0,grain=0,n=9,K=7,genre=0,ventre=.3}={}){
   const c=langue9(r,dir,L,{couche,cote,grain}),W=u=>ventre9(u,ventre),o=this.n,nor=v=>{const q=hypot(...v)||1;return v.map(x=>x/q)}
   for(let i=0;i<=n;i++){const u=i/n,p=c(u),q=c(min(1,u+.04)),z=c(max(0,u-.04)),t=nor([q[0]-z[0],q[1]-z[1],q[2]-z[2]]),w=tors*u,X=[cos(w),0,sin(w)],d=X[0]*t[0]+X[2]*t[2],a=nor([X[0]-t[0]*d,-t[1]*d,X[2]-t[2]*d]),b=[t[1]*a[2]-t[2]*a[1],t[2]*a[0]-t[0]*a[2],t[0]*a[1]-t[1]*a[0]],R=max(1e-4,W(u)*L*.5),la=R*l,ea=R*e,pente=(W(min(1,u+.03))-W(max(0,u-.03)))*.5/.06*l
    if(i===n){this.point(p,t,[1,grain,L,genre],t);for(let k=0;k<K;k++)this.I.push(o+(n-1)*K+k,o+n*K,o+(n-1)*K+(k+1)%K);break}
    for(let k=0;k<K;k++){const h=k/K*tau,C=cos(h),S=sin(h),g=nor([0,1,2].map(j=>b[j]*C/la+a[j]*S/ea).map(v=>v));this.point([0,1,2].map(j=>p[j]+b[j]*C*la+a[j]*S*ea),nor([0,1,2].map(j=>g[j]-t[j]*clamp(pente,-1,1))),[u,grain,L,genre],t)}
    if(i)for(let k=0;k<K;k++){const A=o+(i-1)*K+k,A1=o+(i-1)*K+(k+1)%K;this.I.push(A,A+K,A1,A1,A+K,A1+K)}}
  }
  lit(A,n,K=5){const o=this.n;for(let i=0;i<=n;i++){const u=i/n,z=mix(A.av,A.ar,u),y=A.crete(z)+.012,r=.034*ease(min(u,1-u)*5)+.002;for(let k=0;k<K;k++){const h=k/K*tau,C=cos(h),S=sin(h);this.point([C*r,y+S*r*1.3,z],[C,S,0],[.04,u,.2,1],up9)}if(i)for(let k=0;k<K;k++){const a=o+(i-1)*K+k,b=o+(i-1)*K+(k+1)%K;this.I.push(a,b,a+K,b,b+K,a+K)}}}
  goutte(c,r,grain,L,m=4,K=6){const o=this.n,Q=[[0,-1],[.62,-.66],[.8,-.2],[.46,.55],[0,1.7]];for(let i=0;i<=m;i++){const [q,y]=Q[Math.round(i*4/m)];for(let k=0;k<K;k++){const h=k/K*tau,a=[q*r*cos(h),y*r,q*r*sin(h)];this.point(c.map((v,j)=>v+a[j]),q<.01?[0,Math.sign(y),0]:[cos(h)*.9,y<0?-.5:.4,sin(h)*.9],[i/m,grain,L,2],a)}if(i)for(let k=0;k<K;k++){const a=o+(i-1)*K+k,b=o+(i-1)*K+(k+1)%K;this.I.push(a,a+K,b,b,a+K,b+K)}}}
  etincelle(c,grain){const o=this.n;for(const [x,y] of [[0,-1],[.55,0],[0,1.5],[-.55,0]])this.point(c,up9,[0,grain,.5,3],[x,y,0]);this.I.push(o,o+1,o+2,o,o+2,o+3)}
  maille(){const g=new T.BufferGeometry(),f=(k,a,n)=>g.setAttribute(k,new T.BufferAttribute(new Float32Array(a),n));f('position',this.P,3);f('normal',this.N,3);f('feu',this.F,4);f('axe',this.A,3);g.setIndex(new T.BufferAttribute(new Uint16Array(this.I),1));g.boundingSphere=new T.Sphere(V(0,.3,.12),1.1);return g}
 }
 B.flammes=(A,lod=0)=>{
  const M=new Foyer9(),r=dice(29),fin=!lod,o=fin?{n:9,K:6}:{n:5,K:4},pose=(z,h=.0)=>[0,A.crete(z)+h,z],penche=(z,k)=>{const n=A.normale(z);return [0,mix(1,n[1],k),n[2]*k].map((v,i,L)=>v/hypot(...L))}
  M.lit(A,fin?18:8,fin?5:4)
  for(const [x,z,L,l,c,s,g,t] of [[.0,.035,.56,.50,.44,.02,.13,.7],[-.034,-.045,.48,.46,.26,-.12,.51,-.8],[.036,-.005,.44,.44,.42,.15,.83,.9]])M.langue([x,.120,z],[0,1,0],L,l,l*.62,{couche:c,cote:s,tors:t,grain:g,...o})
  const nb=fin?6:4;for(let i=0;i<nb;i++){const u=(i+.35)/nb,z=mix(.13,A.ar-.01,u),s=i%2?1:-1,L=mix(.46,.25,u**.9);M.langue([s*.010,A.crete(z)+.004,z],penche(z,.72),L,.50-.08*u,.30,{couche:.50+.22*u,cote:s*.05,tors:s*.5,grain:r(),...o})}
  if(A.av<-.15){const nf=fin?4:2;for(let i=0;i<nf;i++){const u=(i+.4)/nf,z=mix(-.12,A.av+.015,u),s=i%2?-1:1,L=mix(.36,.19,u);M.langue([s*.010,A.crete(z)+.004,z],penche(z,.5),L,.50,.31,{couche:.30+.25*u,cote:s*.06,tors:-s*.5,grain:r(),...o})}}
  const L9=A.ar-A.av,ns=fin?Math.round(L9/.125):Math.round(L9/.24);for(const f of [-1,1])for(let i=0;i<ns;i++){const u=(i+(f>0?.35:.7))/ns,z=mix(A.av+.02,A.ar-.02,u),milieu=Math.exp(-(((z-.02)/.30)**2)),L=(.15+.17*milieu)*(1+.2*(i%2));M.langue([f*.024,(abs(z)<.12?.11:A.crete(z)),z],[f*.42,.9,.05],L,.56,.36,{couche:.28+.3*u,cote:f*.16,tors:f*.9,grain:r(),n:fin?6:4,K:fin?5:4})}
  if(fin)for(const [x,y,z] of [[.02,.58,.20],[-.05,.46,.02],[.05,.42,.32],[-.03,.34,.46]])M.goutte([x,y+A.crete(.2)*.6,z],.028+r(.012),r(),.4)
  for(let i=0;i<(fin?9:4);i++)M.etincelle([r(-.06,.06),.22+r(.22),mix(A.av+.1,A.ar-.06,r())],r())
  return M.maille()
 }
 if(R.software)B.poser=()=>{}
 else{
 const item=wares.cimier.items.flamme,lin=c=>({value:new T.Color(c)}),commun={uT9:{value:0},uFeuA:lin(item.second),uFeuB:lin(item.main),uFeuC:lin(0xe4240a)}
 const bouge9=`attribute vec4 feu;attribute vec3 axe;uniform float uT9;uniform vec3 uCouche;varying vec4 vF9;varying vec3 vN9,vV9,vP9;`,place9=`
  vec3 transformed=position;vF9=feu;{float u=feu.x,g=feu.y*6.2832,L=feu.z,k=feu.w,T=uT9;
   if(k<1.5){float n=k<.5?1.:.3,m=L*(.03+.13*u)*u*n;transformed+=vec3(sin(T*5.3-u*4.4+g)*.62+sin(T*8.9-u*7.3+g*2.3)*.38,0.,cos(T*4.6-u*3.9+g*1.7)*.8)*m+axe*L*u*(.055*sin(T*6.1+g)+.035*sin(T*10.7+g*3.1))+uCouche*L*pow(u,1.5)*n;}
   else if(k<2.5){float v=fract(T*(.55+.25*feu.y)+feu.y*7.);transformed=position-axe+vec3(.05*sin(v*7.+g)*v,v*.34,0.)+uCouche*v*.6+axe*smoothstep(0.,.2,v)*pow(1.-v,.8);vF9.x=.3+.62*v;}
   else{float v=fract(T*(.7+.5*feu.y)+feu.y*11.);transformed+=vec3(sin(v*9.+g)*.07,v*(.45+.4*feu.y),cos(v*7.+g)*.06)+uCouche*v*1.1;vF9.x=v;}}
  vP9=position;`
 const teinte9=`{float w=max(0.,dot(normalize(vN9),normalize(vV9))),k=vF9.w;vec3 o=k>2.5?mix(vec3(1.,.9,.6),vec3(1.,.35,.06),vF9.x)*1.5:feu9(1.10-.86*vF9.x+(w*w-.48)*.70+(onde9(vP9,uT9,vF9.y)-.5)*.34+(k>.5&&k<1.5?.1:0.),uFeuA,uFeuB,uFeuC)*(.97+.1*w);diffuseColor.rgb=o;}`
 const matiere=()=>{const u={...commun,uCouche:{value:V()}},m=new T.MeshBasicMaterial({color:0xffffff});m.userData.u=u;m.customProgramCacheKey=()=>'brasier';m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);const O='#include '
  s.vertexShader=s.vertexShader.replace(O+'<common>',O+'<common>\n'+bouge9).replace(O+'<begin_vertex>',place9).replace(O+'<project_vertex>','vec4 mvPosition=modelViewMatrix*vec4(transformed,1.);if(feu.w>2.5)mvPosition.xy+=axe.xy*.014*(1.-vF9.x)*length(modelMatrix[1].xyz);vN9=normalMatrix*normal;vV9=-mvPosition.xyz;gl_Position=projectionMatrix*mvPosition;')
  s.fragmentShader=s.fragmentShader.replace(O+'<common>',O+'<common>\nuniform float uT9;uniform vec3 uFeuA,uFeuB,uFeuC;varying vec4 vF9;varying vec3 vN9,vV9,vP9;'+crin9.feu).replace(O+'<color_fragment>',teinte9)};return m}
 const pan=new T.PlaneGeometry(2,2),lueur=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,uniforms:{uT9:commun.uT9,uNight:airs.uNight,uDusk:airs.uDusk},
  vertexShader:`varying vec2 q;varying float f;uniform float uT9,uNight,uDusk;void main(){q=position.xy;float s=length(modelMatrix[1].xyz);vec4 v=modelViewMatrix*vec4(0.,.22,.06,1.);v.z+=.42*s;v.xy+=position.xy*vec2(.62,.70)*s;f=(.05+.15*uDusk+.24*uNight)*(.90+.07*sin(uT9*9.+modelMatrix[3].x)+.05*sin(uT9*14.3));gl_Position=projectionMatrix*v;}`,
  fragmentShader:`varying vec2 q;varying float f;void main(){float r=length(q);if(r>1.)discard;float a=pow(1.-r,2.1)*f;gl_FragColor=vec4(linearToOutputTexel(vec4(mix(vec3(1.,.24,.04),vec3(1.,.58,.18),1.-r),1.)).rgb*a,a);}`})
 const fiche=(g,p)=>{let o=fiches.get(g);if(!o){const h=p.look?.heaume||'rond';fiches.set(g,o={A:B.profil(g,.51+(crestSeat[h]??0),typeof frontPris9==='object'&&frontPris9.has(h)),peigne:[],feu:[]})}return o}
 const peigneDe=(o,l)=>o.peigne[l]??=(()=>{const f=fineness;if(l)fineness*=l===2?.42:.62;const g=B.peigne(o.A).suitGeometry();fineness=f;return g})()
 const feuDe=(o,l)=>o.feu[l]??=B.flammes(o.A,l)
 B.prevoir=p=>{const w=p.worn;if(w?.cimier?.key!=='cimier-flamme'||!w.heaume||p.light)return false;const o=fiche(w.heaume.m.geometry,p);if(o.feu[0])return false;feuDe(o,0);return true}
 B.poser=p=>{
  const w=p.worn?.cimier;if(w?.key!=='cimier-flamme'||!p.worn.heaume){if(p.feu9){p.feu9.removeFromParent();p.feu9=null;B.porteurs.delete(p)}return}
  const g=p.worn.heaume.m.geometry,o=fiche(g,p);let f=p.feu9;if(!f){f=p.feu9=new T.Mesh(feuDe(o,1),matiere());f.castShadow=f.receiveShadow=false;f.userData.bare=true;f.userData.o={de:V(),vit:V(),neuf:true,loin:1};const h=new T.Mesh(pan,lueur);h.frustumCulled=false;h.renderOrder=3;h.userData.bare=true;f.add(h)}
  if(f.parent!==w.m)w.m.add(f);f.userData.o.heaume=g;w.m.geometry=peigneDe(o,+p.light||0);f.geometry=feuDe(o,p.light?1:f.userData.o.loin);B.porteurs.add(p)
 }
 let avant=0;const q9=new T.Quaternion(),v9=V(),w9=V(),c9=V()
 const vivre=()=>{const d=clamp(t-avant,0,.1);avant=t;commun.uT9.value=t%628.3185
  for(const p of B.porteurs){const f=p.feu9,m=f.parent,o=f.userData.o;if(!p.root.visible||!p.head.visible||!p.plume.visible)  {o.neuf=true;continue}
   if(p.worn.heaume.m.geometry!==o.heaume)B.poser(p);m.quaternion.copy(p.plume.quaternion).invert();m.updateWorldMatrix(true,false);v9.setFromMatrixPosition(m.matrixWorld)
   const loin=camera.position.distanceTo(v9),k=p.light||loin>(o.loin?7.2:8)?1:0;f.visible=loin<B.portee;f.children[0].visible=loin<16;if(k!==o.loin){o.loin=k;f.geometry=feuDe(fiche(o.heaume,p),k)}
   if(o.neuf){o.neuf=false;o.vit.set(0,0,0)}else if(d>0){w9.subVectors(v9,o.de).divideScalar(d);if(w9.lengthSq()<200)o.vit.lerp(w9,1-Math.exp(-d*8))}o.de.copy(v9)
   m.getWorldQuaternion(q9).invert();c9.copy(o.vit).multiplyScalar(-.115);if(lens.indoor<.5){c9.x+=ciel.vent.x*.011;c9.z+=ciel.vent.z*.011}c9.clampLength(0,.72).applyQuaternion(q9);w9.set(0,1,0).applyQuaternion(q9);w9.y-=1;c9.addScaledVector(w9,.72);c9.z+=clamp(p.plume.rotation.x,-.5,.5)*.35;f.material.userData.u.uCouche.value.copy(c9)}}
 const mettre=don;don=function(p,quoi,...r9){const m=mettre(p,quoi,...r9);if(quoi==='cimier'||quoi==='heaume')B.poser(p);return m}
 const perdre=dropCrest;dropCrest=function(p,info){const f=p.feu9;if(f&&p.plume.visible&&fumees.etincelles){f.parent.updateWorldMatrix(true,false);v9.set(0,.2,.05).applyMatrix4(f.parent.matrixWorld);fumees.etincelles(v9.x,v9.y,v9.z,(info?.h??p.h),{n:16,v:2.6,taille:.024,ouvert:tau});for(let i=0;i<4;i++)fumees.grain(2,v9.x+(i-1.5)*.05,v9.y+.05*i,v9.z,.16,.34,.9+.2*i,(i-1.5)*.12,.7,.1,[0,0,0])}return perdre(p,info)}
 if(typeof melee==='object'&&melee.affiner){const fin=melee.affiner;melee.affiner=function(p,n){const q=fin.call(this,p,n);if(p.feu9)B.poser(p);return q}}
 B.vivre=vivre;listeners.push(name=>{if(name==="draw")vivre()})
 for(const p of tousLesChevaliers())B.poser(p)
 aisance.figurants.push(()=>{const A=B.profil(forgeHead('rond').suitGeometry()),g=new T.Mesh(B.flammes(A,1),matiere());g.add(new T.Mesh(pan,lueur));return g})
 }
}
//@@ debris.js
'use strict'
const debris={on:true,eveil:16,g:15.5,bord:20.32,eveilles:0,cout:0,touches:0}
const lourds10={heaume:[3.2,.75],cimier:[.45,5],ecu:[4.4,1.5],plastron:[5,2.6],epaule:[1.4,1.7],bras:[1.5,2],cuisse:[1.8,2.4],tibia:[2,2.4],membre:[2.6,1.9],jambe:[4.6,2.1],sword:[1.7,3],sun:[1.8,3],axe:[2.7,2.8],hammer:[4.6,2.4],spear:[2.1,3],plaque:[2,2.4]}
const poussee12={sword:2.3,sun:2.5,spear:1.9,axe:3.4,hammer:8,hands:2.6,pied:4}
{
 const D=debris,formes=new Map(),tourAxes14=n=>Array.from({length:n},(_,k)=>{const y=1-(k+.5)*2/n,r=sqrt(1-y*y),a=k*2.39996;return [r*cos(a),y,r*sin(a)]}),axes10=tourAxes14(44),fins14=tourAxes14(160),v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),m1=new T.Matrix4(),m2=new T.Matrix4()
 function coque(g,M,fin=false){
  const cle=g.uuid+'/'+[12,13,14].map(i=>M.elements[i].toFixed(2)).join()+(fin?'+':'');let o=formes.get(cle);if(o)return o
  const axes=fin?fins14:axes10,N0=axes.length
  const P=g.attributes.position,X=g.index,n=P.count,E=M.elements,vus=X?new Uint8Array(n):null;if(X)for(let i=0;i<X.count;i++)vus[X.getX(i)]=1
  const A9=new Float64Array(n*3),lo=[9,9,9],hi=[-9,-9,-9];let N9=0;for(let i=0;i<n;i++){if(vus&&!vus[i])continue;const x=P.getX(i),y=P.getY(i),z=P.getZ(i),a=E[0]*x+E[4]*y+E[8]*z+E[12],b=E[1]*x+E[5]*y+E[9]*z+E[13],c=E[2]*x+E[6]*y+E[10]*z+E[14];A9[N9++]=a;A9[N9++]=b;A9[N9++]=c;if(a<lo[0])lo[0]=a;if(a>hi[0])hi[0]=a;if(b<lo[1])lo[1]=b;if(b>hi[1])hi[1]=b;if(c<lo[2])lo[2]=c;if(c>hi[2])hi[2]=c}
  const A=A9.subarray(0,N9),ou=new Int32Array(N0),rond=Math.fround;for(let k=0;k<N0;k++){const u=axes[k][0],v=axes[k][1],w=axes[k][2];let m=-9,o9=0;for(let i=0;i<N9;i+=3){const s=A[i]*u+A[i+1]*v+A[i+2]*w;if(s>m){m=rond(s);o9=i}}ou[k]=o9}
  const S=[...new Set(ou)],L=[];for(const i of S)L.push(A[i],A[i+1],A[i+2]);let r=0;for(let i=0;i<L.length;i+=3)r=max(r,hypot(L[i],L[i+1],L[i+2]))
  const c=[0,1,2].map(k=>(lo[k]+hi[k])/2),h=[0,1,2].map(k=>max(.02,(hi[k]-lo[k])/2)),rho=min(...h)*.62;o={P:new Float32Array(L),c,h,rho,r,tout:{P:new Float32Array(A)}};if(formes.size>90)formes.clear();formes.set(cle,o);return o
 }
 D.coque=coque
 const inertie=(m,[x,y,z])=>[1/(m*.3*(y*y+z*z)+.004),1/(m*.3*(x*x+z*z)+.004),1/(m*.3*(x*x+y*y)+.004)]
 const unir=L=>{if(L.length<2)return L[0];const [lo,hi]=[-1,1].map(s=>[0,1,2].map(k=>s*max(...L.map(f=>s*f.c[k]+f.h[k])))),c=lo.map((v,k)=>(v+hi[k])/2),h=lo.map((v,k)=>max(.02,(hi[k]-v)/2)),joint=q=>{const P=L.map(q),R9=new Float32Array(P.reduce((n,p)=>n+p.length,0));let n=0;for(const p of P){R9.set(p,n);n+=p.length}return R9};return {P:joint(f=>f.P),c,h,rho:min(...h)*.62,r:max(...L.map(f=>f.r)),tout:{P:joint(f=>f.tout.P)}}}
 function incorporer(o,quoi){
  const g=o.g,M=[];g.traverse(x=>{if(x.isMesh&&x.geometry.attributes.position.count>12)M.push(x)});if(!M.length)return o
  const f=unir((quoi==='heaume'?M:M.slice(0,1)).map(m=>{m1.identity();for(let x=m;x&&x!==g;x=x.parent){x.updateMatrix();m1.premultiply(x.matrix)}return coque(m.geometry,m1,quoi==='bas')})),[kg,roule]=lourds10[quoi]||lourds10.plaque;Object.assign(o,{f,quoi,m:kg,im:1/kg,ii:inertie(kg,f.h),roule,R:new Float32Array(9),calme:0,ne:t,sol:0,bruit:-9,vieuxP:null});matrice(o);return o
 }
 D.incorporer=incorporer
 D.prevoir=function*(g,quoi,de=null){const M=[],m9=new T.Matrix4();g.traverse(x=>{if(x.isMesh&&x.geometry.attributes.position.count>12)M.push(x)});for(const m of quoi==='heaume'?M:M.slice(0,1)){m9.identity();for(let x=m;x&&x!==g;x=x.parent){x.updateMatrix();m9.premultiply(x.matrix)}if(de)for(let k=0;k<3;k++)m9.elements[12+k]-=de[k];coque(m.geometry,m9,quoi==='bas');yield}}
 const matrice=o=>{const {x,y,z,w}=o.q,R=o.R;R[0]=1-2*(y*y+z*z);R[1]=2*(x*y-w*z);R[2]=2*(x*z+w*y);R[3]=2*(x*y+w*z);R[4]=1-2*(x*x+z*z);R[5]=2*(y*z-w*x);R[6]=2*(x*z-w*y);R[7]=2*(y*z+w*x);R[8]=1-2*(x*x+y*y)}
 const tourne=(o,ax,ay,az,out)=>{const R=o.R,I=o.ii,a=(R[0]*ax+R[3]*ay+R[6]*az)*I[0],b=(R[1]*ax+R[4]*ay+R[7]*az)*I[1],c=(R[2]*ax+R[5]*ay+R[8]*az)*I[2];out[0]=R[0]*a+R[1]*b+R[2]*c;out[1]=R[3]*a+R[4]*b+R[5]*c;out[2]=R[6]*a+R[7]*b+R[8]*c}
 const w3=[0,0,0],masse=(o,rx,ry,rz,nx,ny,nz)=>{const ax=ry*nz-rz*ny,ay=rz*nx-rx*nz,az=rx*ny-ry*nx;tourne(o,ax,ay,az,w3);return o.im+ax*w3[0]+ay*w3[1]+az*w3[2]}
 function pousser10(o,rx,ry,rz,jx,jy,jz){const v=o.v,w=o.w;v.x+=jx*o.im;v.y+=jy*o.im;v.z+=jz*o.im;tourne(o,ry*jz-rz*jy,rz*jx-rx*jz,rx*jy-ry*jx,w3);w.x+=w3[0];w.y+=w3[1];w.z+=w3[2]}
 const reveiller=o=>{if(o.rest){o.bascule=0;o.rest=false;o.down=false;o.ne=t;o.g.traverse(m=>{if(m.isMesh)m.castShadow=true})}o.calme=0}
 function bordEn(x,z){
  if(x*x+z*z<353)return D.bord
  const h=atan2(x,z);for(let k=0;k<4;k++)if(abs(angleDiff(h,gateAngle+k*PI/2))<.115)return 19.92
  for(const f of (typeof tribunes==='object'&&tribunes?.fontaines)||[]){const l=abs(angleDiff(h,f))*20;if(l<1.1)return 20.5-.77*sqrt(1-(l/1.12)**2)}
  return D.bord
 }
 D.bordEn=bordEn
 const C=Array.from({length:72},()=>({})),contact=(o,rx,ry,rz,nx,ny,nz,dep,mu,e,mur)=>{
  if(o.nc>=72)return;const c=C[o.nc++],v=o.v,w=o.w,vx=v.x+w.y*rz-w.z*ry,vy=v.y+w.z*rx-w.x*rz,vz=v.z+w.x*ry-w.y*rx,vn=vx*nx+vy*ny+vz*nz
  c.rx=rx;c.ry=ry;c.rz=rz;c.nx=nx;c.ny=ny;c.nz=nz;c.dep=dep;c.mu=mu;c.k=1/masse(o,rx,ry,rz,nx,ny,nz);c.but=vn<-.7?-e*(vn+.35):0;c.j=c.tx=c.ty=c.tz=0;c.mur=mur;if(-vn>o.choc){o.choc=-vn;o.chocMur=mur}
 }
 const B10=[],rien10=[]
 function toucher(o){
  const P=o.g.position,R=o.R,L=o.f.P,r9=o.f.r;o.nc=0;o.choc=0;o.chocMur=''
  const sol0=level(P.x,P.z),pres=platformAt(P.x,P.z,r9+.1),bord=bordEn(P.x,P.z),loin=sqrt(P.x*P.x+P.z*P.z)+r9>bord,B=B10,q9=(r9+.42)*(r9+.42);B.length=0;if(P.y-r9<sol0+1.05)for(const b of barrels){const x=b.x-P.x,z=b.z-P.z;if(x*x+z*z<q9&&(b.state==='ground'||b.state===undefined)&&abs((b.floor||0)-sol0)<1)B.push(b)}
  const E=typeof stalls==='object'&&layout==='marche'?stalls.filter(s=>s.up&&hypot(s.x-P.x,s.z-P.z)<r9+1.5):rien10;if(P.y-r9>sol0+.02&&!pres&&!loin&&!B.length&&!E.length)return
  let gx=0,gy=1,gz=0;if(pres){const [a,b]=groundTilt(P.x,P.z);if(a||b){gx=-sin(b);gy=cos(a)*cos(b);gz=sin(a)}}const mu=sol0>.02?.55:.72,e=sol0>.02?.34:.24
  for(let i=0;i<L.length;i+=3){
   const x=L[i],y=L[i+1],z=L[i+2],rx=R[0]*x+R[1]*y+R[2]*z,ry=R[3]*x+R[4]*y+R[5]*z,rz=R[6]*x+R[7]*y+R[8]*z,X=P.x+rx,Y=P.y+ry,Z=P.z+rz,h=pres?level(X,Z):sol0,dp=h+.006-Y
   if(dp>-.003){
    if(pres&&h-sol0>.2&&dp>.1){
     const pad=platformAt(X,Z);if(pad){const u=(pad.axis==='x'?X:Z)*pad.side,q=pad.cross==='x'?X:Z,s=Math.sign(q)||1,a=pad.width-abs(q),b=pad.deck?9:pad.end-u;if(a<b)contact(o,rx,ry,rz,pad.cross==='x'?s:0,0,pad.cross==='z'?s:0,min(a,.12),.35,.36,'bois');else contact(o,rx,ry,rz,pad.axis==='x'?pad.side:0,0,pad.axis==='z'?pad.side:0,min(b,.12),.35,.36,'bois')}
    }else if(pres&&(h-sol0>.02||sol0-h>.02)&&!(gx||gz))contact(o,rx,ry,rz,0,1,0,dp,mu,e,'');else contact(o,rx,ry,rz,gx,gy,gz,dp*gy,mu,e,'')
   }
   if(loin){const q=sqrt(X*X+Z*Z);if(q>bord)contact(o,rx,ry,rz,-X/q,0,-Z/q,q-bord,.35,.42,'pierre')}
   for(let k=0;k<B.length;k++){const b=B[k],dx=X-b.x,dz=Z-b.z,q=sqrt(dx*dx+dz*dz)||.01,y0=Y-(b.floor||0);if(q<.415&&y0>-.05&&y0<.97)y0>.86?contact(o,rx,ry,rz,0,1,0,.97-y0,.4,.4,'fut'):contact(o,rx,ry,rz,dx/q,0,dz/q,.415-q,.35,.45,'fut')}
   for(const s of E){const c=cos(s.h),n=sin(s.h),dx=X-s.x,dz=Z-s.z,a=dx*c-dz*n,b=dx*n+dz*c+.22;if(abs(a)<1.18&&abs(b)<.6&&Y<.96){const p=1.18-abs(a),k=.6-abs(b);if(p<k){const f=Math.sign(a)||1;contact(o,rx,ry,rz,f*c,0,-f*n,min(p,.1),.35,.4,'bois')}else{const f=Math.sign(b)||1;contact(o,rx,ry,rz,f*n,0,f*c,min(k,.1),.35,.4,'bois')}}}
  }
 }
 function resoudre(o){
  const v=o.v,w=o.w;for(let it=0;it<5;it++)for(let i=0;i<o.nc;i++){
   const c=C[i],rx=c.rx,ry=c.ry,rz=c.rz,nx=c.nx,ny=c.ny,nz=c.nz;let vx=v.x+w.y*rz-w.z*ry,vy=v.y+w.z*rx-w.x*rz,vz=v.z+w.x*ry-w.y*rx,vn=vx*nx+vy*ny+vz*nz,j=max(0,c.j+(c.but-vn)*c.k),d=j-c.j;c.j=j;if(d)pousser10(o,rx,ry,rz,nx*d,ny*d,nz*d)
   vx=v.x+w.y*rz-w.z*ry;vy=v.y+w.z*rx-w.x*rz;vz=v.z+w.x*ry-w.y*rx;vn=vx*nx+vy*ny+vz*nz;const tx=vx-vn*nx,ty=vy-vn*ny,tz=vz-vn*nz,l=sqrt(tx*tx+ty*ty+tz*tz);if(l<1e-4)continue
   const k=1/masse(o,rx,ry,rz,tx/l,ty/l,tz/l);let X=c.tx-tx*k,Y=c.ty-ty*k,Z=c.tz-tz*k;const q=sqrt(X*X+Y*Y+Z*Z),m=c.mu*c.j;if(q>m){const s=q?m/q:0;X*=s;Y*=s;Z*=s}pousser10(o,rx,ry,rz,X-c.tx,Y-c.ty,Z-c.tz);c.tx=X;c.ty=Y;c.tz=Z
  }
  const P=o.g.position;let g=null,m=null;for(let i=0;i<o.nc;i++){const c=C[i];if(c.mur){if(!m||c.dep>m.dep)m=c}else if(!g||c.dep>g.dep)g=c}for(const c of [g,m])if(c&&c.dep>.003){const k=(c.dep-.003)*.55;P.x+=c.nx*k;P.y+=c.ny*k;P.z+=c.nz*k}
 }
 function avancer(o,d){
  const P=o.g.position,v=o.v,w=o.w,X=P.x,Z=P.z;v.y-=D.g*d;v.multiplyScalar(1-(o.quoi==='cimier'?1.3:.12)*d);w.multiplyScalar(1-.5*d);let s=v.length();if(s>12.5)v.multiplyScalar(12.5/s);s=w.length();if(s>24)w.multiplyScalar(24/s)
  if(o.droit10&&o.nc&&t-o.ne<4){const R=o.R,D9=o.droit10,x=R[0]*D9.x+R[1]*D9.y+R[2]*D9.z,y=R[3]*D9.x+R[4]*D9.y+R[5]*D9.z,z=R[6]*D9.x+R[7]*D9.y+R[8]*D9.z,l=hypot(x,z)||1,k=(abs(y)>.3?26:0)*y*d;w.x+=z/l*k;w.z-=x/l*k;if(abs(y)>.5)o.calme=0}
  P.addScaledVector(v,d);if(level(P.x,P.z)>P.y+.3&&level(X,Z)<=P.y+.3){P.x=X;P.z=Z;v.x*=-.35;v.z*=-.35;sonner(o,min(1,hypot(v.x,v.z)/3),'bois')}
  {const q=hypot(P.x,P.z),b=bordEn(P.x,P.z);if(q>b-.02){P.x*=(b-.02)/q;P.z*=(b-.02)/q}}
  s=w.length();if(s>.001){q1.setFromAxisAngle(v1.copy(w).divideScalar(s),s*d);o.q.premultiply(q1).normalize()}matrice(o);toucher(o)
  if(o.nc){
   resoudre(o);const k=Math.exp(-o.roule*d*(level(P.x,P.z)<.02?1.15:.8));w.multiplyScalar(k);const vit=v.length(),tour=w.length();if(vit<.4&&tour<1.6){v.multiplyScalar(1-min(.5,5*d));w.multiplyScalar(1-min(.5,9*d))}
   if(o.choc>1)frapperSol(o);if(!o.vole9)o.bounce=max(o.bounce,1)
   o.calme=vit<.13&&tour<.5?o.calme+d:0;if(o.calme>.2||t-o.ne>6.5&&vit<.6){if((o.bascule||0)<3&&t-o.ne<5.5&&basculer10(o)){o.bascule=(o.bascule||0)+1;o.calme=0}else coucher10(o)}
  }else o.calme=0
  if(P.y<-3||!isFinite(P.y+v.x+w.x+o.q.x)){P.set(X,level(X,Z)+o.f.r,Z);v.set(0,0,0);w.set(0,0,0);o.q.identity();coucher10(o)}
 }
 function basculer10(o){
  let h=0,pire=9,X=0,Z=0;for(let i=0;i<o.nc;i++){if(C[i].mur)return false;h=max(h,-C[i].ry)}
  for(let k=0;k<8;k++){const x=cos(k*PI/4),z=sin(k*PI/4);let m=-9;for(let i=0;i<o.nc;i++)m=max(m,C[i].rx*x+C[i].rz*z);if(m<pire){pire=m;X=x;Z=z}}
  if(pire>.3*h)return false;o.w.x+=Z*1.5;o.w.z-=X*1.5;o.v.x+=X*h*.9;o.v.z+=Z*h*.9;return true
 }
 function asseoir10(o){
  const P=o.f.tout.P,R=o.R,p=o.g.position;let bas=9;for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2],Y=p.y+R[3]*x+R[4]*y+R[5]*z;if(Y-p.y>0&&!o.pente10)continue;const g=o.pente10?level(p.x+R[0]*x+R[1]*y+R[2]*z,p.z+R[6]*x+R[7]*y+R[8]*z):o.sol;if(Y-g<bas)bas=Y-g}
  if(bas>-.09&&bas<.02)p.y-=bas-.001
 }
 function coucher10(o){
  o.pente10=!!platformAt(o.g.position.x,o.g.position.z,.7);o.sol=level(o.g.position.x,o.g.position.z);asseoir10(o);o.rest=o.down=true;o.v.set(0,0,0);o.w.set(0,0,0);o.calme=0;if(o.kind!=='arme'&&heap.filter(x=>x.rest).length>8)o.g.traverse(m=>{m.castShadow=false})
  o.landed?.(o)
 }
 function frapperSol(o){
  const f=min(1,o.choc/6.5);sonner(o,f,o.chocMur);if(o.choc>2.2&&!o.chocMur&&typeof fumees==='object'&&fumees.poussiere){const P=o.g.position,g=level(P.x,P.z);fumees.poussiere(P.x,g,P.z,{n:round10(1+4*f*min(1.4,o.m/3)),v:.8+1.4*f,taille:.16+.16*f,force:.32,haut:.4,vie:.6})}
  if(o.kind==='membre'&&o.choc>1.8)signal('ploc',{o,force:f})
 }
 const round10=Math.round
 function sonner(o,f,mur=''){
  if(t-o.bruit<.06||f<.12)return;o.bruit=t;if(!audioOn())return;const q=o.quoi,v=f*f*.7+f*.3
  if(q==='membre'||q==='jambe'){foley(300,95,.09,.22*v);tone(120,60,.07,'sine',.1*v)}
  else if(q==='cimier')foley(1900,700,.07,.06*v)
  else if(q==='ecu'&&typeof boisDe==='function'&&o.owner&&boisDe(o.owner)){tone(near9(230,.05),150,.1,'triangle',.2*v);foley(near9(760,.1),220,.09,.26*v);if(f>.4)tone(near9(1240,.03),1200,.12,'sine',.03*v)}
  else{const hz=q==='heaume'?620:q==='ecu'?520:q==='plastron'?470:o.kind==='arme'?1350:940,L=q==='heaume'?.42:o.kind==='arme'?.26:.15,K=chords[Math.floor(Math.random()*4)];K.forEach((k,i)=>{const F=near9(hz*k,.04);if(F<8000)tone(F,F*.98,L/(1+i*.55),i?'sine':'triangle',.085*v/(1+i))});foley(near9(2500,.15),700,.05,.12*v)}
  if(mur==='pierre'){foley(900,240,.08,.16*v)}else if(mur==='fut'||mur==='bois'){tone(near9(150,.06),84,.12,'triangle',.2*v);foley(500,160,.09,.2*v)}
 }
 D.sonner=sonner
 function heurt10(o,cx,cy,cz,r,ux,uy,uz,M,{e=.25,mu=.25,pousse=1,lift=0,sage=false}={}){
  const P=o.g.position,R=o.R,{c,h,rho}=o.f,dx=cx-P.x,dy=cy-P.y,dz=cz-P.z;if(dx*dx+dy*dy+dz*dz>(o.f.r+r+.02)**2)return 0
  const lx=R[0]*dx+R[3]*dy+R[6]*dz-c[0],ly=R[1]*dx+R[4]*dy+R[7]*dz-c[1],lz=R[2]*dx+R[5]*dy+R[8]*dz-c[2],hx=h[0]-rho,hy=h[1]-rho,hz=h[2]-rho,qx=clamp(lx,-hx,hx),qy=clamp(ly,-hy,hy),qz=clamp(lz,-hz,hz);let ex=lx-qx,ey=ly-qy,ez=lz-qz,l=hypot(ex,ey,ez);const s=r+rho;if(l>=s)return 0
  if(l<1e-4){const a=hx-abs(lx),b=hy-abs(ly),g=hz-abs(lz);if(a<b&&a<g)ex=Math.sign(lx)||1;else if(b<g)ey=Math.sign(ly)||1;else ez=Math.sign(lz)||1;l=1e-4;const k=hypot(ex,ey,ez);ex/=k;ey/=k;ez/=k}else{ex/=l;ey/=l;ez/=l}
  const px=qx+ex*rho+c[0],py=qy+ey*rho+c[1],pz=qz+ez*rho+c[2],rx=R[0]*px+R[1]*py+R[2]*pz,ry=R[3]*px+R[4]*py+R[5]*pz,rz=R[6]*px+R[7]*py+R[8]*pz;let nx=-(R[0]*ex+R[1]*ey+R[2]*ez),ny=-(R[3]*ex+R[4]*ey+R[5]*ez),nz=-(R[6]*ex+R[7]*ey+R[8]*ez)
  if(ny<.05){ny=.05+lift;const k=hypot(nx,nz);if(k<.2){nx=dx?-dx:.1;nz=dz?-dz:.1}const m=hypot(nx,ny,nz);nx/=m;ny/=m;nz/=m}else if(lift){ny+=lift;const m=hypot(nx,ny,nz);nx/=m;ny/=m;nz/=m}
  const v=o.v,w=o.w,vx=v.x+w.y*rz-w.z*ry-ux,vy=v.y+w.z*rx-w.x*rz-uy,vz=v.z+w.x*ry-w.y*rx-uz,vn=vx*nx+vy*ny+vz*nz,dep=s-l
  if(o.rest&&(vn>-.12&&dep<.045||sage&&vn>-.8&&dep<.08))return 0
  reveiller(o);const K=masse(o,rx,ry,rz,nx,ny,nz);let j=0;if(vn<0){j=-(1+e)*vn/(K+1/M);pousser10(o,rx,ry,rz,nx*j,ny*j,nz*j);const tx=vx-vn*nx,ty=vy-vn*ny,tz=vz-vn*nz,q=hypot(tx,ty,tz);if(q>.01){const jt=min(mu*j,q/(masse(o,rx,ry,rz,tx/q,ty/q,tz/q)+1/M));pousser10(o,rx,ry,rz,-tx/q*jt,-ty/q*jt,-tz/q*jt)}}
  const k=min(.06,dep*.6+(o.v.x*o.v.x+o.v.z*o.v.z<.2?.02:0))*pousse;P.x+=nx*k;P.y+=max(0,ny)*k;P.z+=nz*k;o.point9=[P.x+rx,P.y+ry,P.z+rz];if(j*o.im>.9)sonner(o,min(1,j*o.im/7));return dep
 }
 D.heurt=heurt10
 const pointDe=(L,cle,x,y,z,d)=>{const o=L[cle]??={x,y,z,t:-9,vx:0,vy:0,vz:0},dt=t-o.t;if(dt>0&&dt<.05){const k=1/dt;o.vx=(x-o.x)*k;o.vy=(y-o.y)*k;o.vz=(z-o.z)*k}else if(dt!==0)o.vx=o.vy=o.vz=0;o.x=x;o.y=y;o.z=z;o.t=t;return o}
 const boules14=Array.from({length:11},()=>({b:null,r:0,k:undefined})),cles14={G:['oG','tG','jG','gG'],D:['oD','tD','jD','gD']},bustes14=[[['b',.1,.36],['c',.42,.4],['h',.94,.5]],[['b',.05,.34],['c',.42,.38],['h',.94,.46]]];let nb14=0
 const boule14=(b,r,k)=>{const q=boules14[nb14++];q.b=b;q.r=r;q.k=k}
 const pressage=(o,p)=>o.kind==='arme'&&(!p.armed&&fight.able?.(p,'loot')!==false||p.quest9&&p.quest9===o.pad||p.k==='loot')
 function bousculer(p,L,d){
  const S=p.t10??={},bras=p.k==='fall'||p.k==='lutte'||p.k==='agonie'?1.9:.95;let proche=false;for(let i=0;i<L.length;i++){const o=L[i],P=o.g.position,x=P.x-p.x,z=P.z-p.z,q=o.f.r+bras;if(x<q&&x>-q&&z<q&&z>-q&&hypot(x,z)<q&&abs(P.y-p.floor)<2.4){proche=true;break}}
  if(!proche)return
  const M=p.k==='rush'?9:4.2,plein10=p.k==='rush'?10:p.k==='kick'?3:1+1.12*hypot(p.x-(p.prevX??p.x),p.z-(p.prevZ??p.z))/max(d,.004),sage=!p.k&&plein10<1.35,couche=p.k==='fall'||p.k==='lutte'||p.k==='agonie'&&!p.agonie?.debout
  nb14=0;p.body.updateWorldMatrix(true,false)
  for(const l of p.legs){if(l.perdu)continue;const c=l.f<0?cles14.G:cles14.D;l.leg.updateWorldMatrix(false,false);l.foot.updateWorldMatrix(false,false);l.knee.updateWorldMatrix(false,false);const M=l.foot.matrixWorld
   v1.set(0,-.03,-.17).applyMatrix4(M);boule14(pointDe(S,c[0],v1.x,v1.y,v1.z,d),.13);v1.set(0,-.02,.02).applyMatrix4(M);boule14(pointDe(S,c[1],v1.x,v1.y,v1.z,d),.15);v2.setFromMatrixPosition(l.knee.matrixWorld);boule14(pointDe(S,c[2],mix(v1.x,v2.x,.55),mix(v1.y,v2.y,.55),mix(v1.z,v2.z,.55),d),.145);boule14(pointDe(S,c[3],v2.x,v2.y,v2.z,d),.16)}
  for(let i=0;i<3;i++){const [k,y,r]=bustes14[couche?1:0][i];v1.set(0,y,0).applyMatrix4(p.body.matrixWorld);boule14(pointDe(S,k,v1.x,v1.y,v1.z,d),r,k)}
  for(const o of L){
   if(o.owner===p&&t-o.ne<.5&&!o.rest)continue
   const passe=pressage(o,p),P=o.g.position
   for(let i=0;i<nb14;i++){
    const {b,r,k}=boules14[i],dx=b.x-P.x,dy=b.y-P.y,dz=b.z-P.z;if(dx*dx+dy*dy+dz*dz>(o.f.r+r+.02)**2)continue
    if(k?couche?false:P.y<p.floor+.55:passe)continue;const arme=o.kind==='arme',vb=hypot(b.vx,b.vy,b.vz),f=vb>plein10?plein10/vb:1,dep=heurt10(o,b.x,b.y,b.z,r,b.vx*f,max(-.5,b.vy*f*.4),b.vz*f,k?30:arme?1.1:M,{pousse:arme&&!k?.5:1,lift:p.k==='rush'?.25:.06,sage})
    if(dep&&k&&!couche){const q=hypot(o.v.x-b.vx,o.v.y,o.v.z-b.vz);if(o.lance10>t&&o.par10!==p&&t-(o.vu10||-9)>.4&&(o.elan10||0)>3){o.vu10=t;const h=atan2(P.x-p.x,P.z-p.z);if(typeof encaisser==='function'&&p.corps&&p.k!=='fall')encaisser(p,k==='h'?'tete':'torse',h,clamp(o.elan10*o.m*.022,.15,.7),q>0?1:-1);sonner(o,.8);if(typeof fumees==='object'&&o.kind!=='membre')fumees.etincelles?.(P.x,P.y,P.z,h+PI,{n:7,v:2.6,taille:.016,ouvert:4});signal('ricoche',{p,o})}}
   }
  }
 }
 const donner=(o,p,x,y,z,ux,uy,uz,M,bas)=>{
  const P=o.g.position,h=p.dir,fx=-sin(h),fz=-cos(h),q=hypot(ux,uy,uz)||1,vit=min(16,q);let dx=ux/q*.55+fx*.75,dy=.3+.12*Math.random(),dz=uz/q*.55+fz*.75;if(bas){dx=fx*.6+(P.x-x)*1.2;dz=fz*.6+(P.z-z)*1.2;dy=.55}const l=hypot(dx,dy,dz);dx/=l;dy/=l;dz/=l
  reveiller(o);const rx=clamp(x-P.x,-o.f.r,o.f.r)*.7,ry=clamp(y-P.y,-o.f.r,o.f.r)*.5,rz=clamp(z-P.z,-o.f.r,o.f.r)*.7,K=masse(o,rx,ry,rz,dx,dy,dz),j=min(8.6*o.m,1.2*vit/(K+1/M));pousser10(o,rx,ry,rz,dx*j,dy*j,dz*j);o.v.y=max(o.v.y,1.2);o.elan10=o.v.length();o.lance10=t+1.6;o.par10=p;D.touches++
  if(o.kind==='membre')signal('ploc',{o,force:.8});else if(typeof fumees==='object'&&p.weapon!=='hands'&&p.k==='hit')fumees.etincelles?.(x,y,z,h+PI,{n:8,v:3,taille:.016,ouvert:4});if(typeof fumees==='object')fumees.poussiere?.(P.x,level(P.x,P.z),P.z,{n:4,h,ouvert:2,v:1.6,taille:.28,force:.4,haut:.4})
  if(o.kind!=='membre'&&typeof timbre==='function'&&p.k==='hit')play9(timbre(p.weapon,o.quoi==='heaume'?'tete':o.quoi==='ecu'?'ecu':'brasG',false,.5,'hit'),.75);else sonner(o,.9);if(p===a){hitStop=max(hitStop,.025);if(typeof jolt==='function')jolt(h,.35)}signal('shoot',{p,o})
 }
 function faucher(p,L,d){
  const T9=p.fil10??={act:-1,A:null};if(p.k!=='hit'&&p.k!=='kick'){T9.A=null;return}
  const pied=p.k==='kick'||p.k==='hit'&&!p.armed,de=p.k==='kick'?.16:p.geste?gestes[p.geste].at[0]-.14:.24,a9=p.k==='kick'?.6:p.geste?gestes[p.geste].at[1]+.1:.62;if(p.u<de-.06||p.u>a9||p.held){T9.A=null;return}
  let proche=false;const R9=(pied?1.7:(allonge9[p.weapon]||1.3)+1.1);for(const o of L)if(hypot(o.g.position.x-p.x,o.g.position.z-p.z)<R9+o.f.r){proche=true;break}if(!proche){T9.A=null;return}
  const S=[];if(pied){const l=p.legs[1];if(!l.perdu){l.foot.updateWorldMatrix(true,false);for(const z of [-.24,-.05,.1]){l.foot.localToWorld(v1.set(0,-.02,z));S.push(v1.x,v1.y,v1.z)}}if(p.k==='hit'&&p.geste!=='fauche')for(const m of p.hands)if(!m.perdu){m.hand.getWorldPosition(v1);S.push(v1.x,v1.y,v1.z)}}
  else{p.sword.updateWorldMatrix(true,false);const n=8,l=allonge9[p.weapon]||1.3;for(let i=0;i<n;i++){p.sword.localToWorld(v1.set(0,0,-mix(.22,l,i/(n-1))));S.push(v1.x,v1.y,v1.z)}}
  const A=T9.act===p.act&&T9.A?.length===S.length?T9.A:null;T9.act=p.act;T9.A=S;if(!A||p.u<de)return
  const gros=pied?.17:p.weapon==='hammer'?.2:p.weapon==='axe'?.15:.085,M=poussee12[pied?'pied':p.weapon]*(p.geste==='appuye'?1.25:1)
  {const o=p.tir10;if(o&&p.u>de+(a9-de)*.62&&o.frappe10!==p.act+'/'+p.k&&L.includes(o)&&hypot(o.g.position.x-p.x,o.g.position.z-p.z)<R9){let i=0,m=9;for(let j=0;j<S.length;j+=3){const q=hypot(S[j]-o.g.position.x,S[j+1]-o.g.position.y,S[j+2]-o.g.position.z);if(q<m){m=q;i=j}}if(m<o.f.r+.75){const k=1/max(d,.004);o.frappe10=p.act+'/'+p.k;donner(o,p,mix(S[i],o.g.position.x,.6),mix(S[i+1],o.g.position.y,.6),mix(S[i+2],o.g.position.z,.6),(S[i]-A[i])*k,(S[i+1]-A[i+1])*k,(S[i+2]-A[i+2])*k,M,false)}}}
  for(const o of L){
   if(o.frappe10===p.act+'/'+p.k&&o.par10===p||o.owner===p&&t-o.ne<.3&&!o.rest)continue
   const P=o.g.position;let fait=false;for(let j=1;j<=3&&!fait;j++)for(let i=S.length-3;i>=0&&!fait;i-=3){
    const u=j/3,x=mix(A[i],S[i],u),y=mix(A[i+1],S[i+1],u),z=mix(A[i+2],S[i+2],u);if(!dans10(o,x,y,z,gros))continue
    fait=true;o.frappe10=p.act+'/'+p.k;const k=1/max(d,.004);donner(o,p,x,y,z,(S[i]-A[i])*k,(S[i+1]-A[i+1])*k,(S[i+2]-A[i+2])*k,M,(S[i+1]-A[i+1])*k<-5)
   }
  }
 }
 const dans10=(o,x,y,z,r)=>{const P=o.g.position,R=o.R,{c,h}=o.f,dx=x-P.x,dy=y-P.y,dz=z-P.z;if(dx*dx+dy*dy+dz*dz>(o.f.r+r)**2)return false;const a=R[0]*dx+R[3]*dy+R[6]*dz-c[0],b=R[1]*dx+R[4]*dy+R[7]*dz-c[1],g=R[2]*dx+R[5]*dy+R[8]*dz-c[2];return hypot(max(0,abs(a)-h[0]*.92),max(0,abs(b)-h[1]*.92),max(0,abs(g)-h[2]*.92))<r}
 function ondes10(L){
  if(typeof waves!=='object')return;for(const w of waves){const s=w.vus10??=new Set();for(const o of L){if(s.has(o))continue;const P=o.g.position,q=hypot(P.x-w.x,P.z-w.z);if(q>w.r+.1||q>w.far+.3||abs(P.y-w.floor)>1)continue;s.add(o)
   const k=1-.6*q/(w.far+.3),x=(P.x-w.x)/(q||1),z=(P.z-w.z)/(q||1);reveiller(o);const j=o.m*k;pousser10(o,.12*(Math.random()-.5),0,.12*(Math.random()-.5),x*(1.6+1.6*w.charge)*j,(3+1.7*w.charge)*j,z*(1.6+1.6*w.charge)*j);o.lance10=t+1;o.par10=w.p;o.elan10=2}}
 }
 const rayonVers=(o,x,y,z)=>{const R=o.R,h=o.f.h,a=(R[0]*x+R[3]*y+R[6]*z)*h[0],b=(R[1]*x+R[4]*y+R[7]*z)*h[1],c=(R[2]*x+R[5]*y+R[8]*z)*h[2];return hypot(a,b,c)*.86}
 function entreEux(L){
  for(let i=0;i<L.length;i++){const o=L[i];if(o.rest)continue;const P=o.g.position;for(let j=0;j<L.length;j++){const q=L[j];if(q===o||!q.rest&&j<i)continue;const Q=q.g.position;let x=Q.x-P.x,y=Q.y-P.y,z=Q.z-P.z;const l=hypot(x,y,z);if(l>o.f.r+q.f.r||l<.001)continue
   x/=l;y/=l;z/=l;const dep=rayonVers(o,x,y,z)+rayonVers(q,x,y,z)-l;if(dep<=0)continue;const vn=(q.v.x-o.v.x)*x+(q.v.y-o.v.y)*y+(q.v.z-o.v.z)*z
   if(q.rest&&vn>-.35){const k=min(.02,dep*.3);P.x-=x*k;P.y-=min(0,y*k);P.z-=z*k;continue}
   reveiller(q);if(vn<0){const I=-1.35*vn/(o.im+q.im),rx=x*rayonVers(o,x,y,z),rz=z*rayonVers(o,x,y,z);pousser10(o,rx*.6,0,rz*.6,-x*I,-y*I,-z*I);pousser10(q,-rx*.6,0,-rz*.6,x*I,y*I,z*I);if(vn<-1.2)sonner(o,min(1,-vn/6))}
   const k=min(.03,dep*.35),s=o.im/(o.im+q.im);P.x-=x*k*s;P.z-=z*k*s;Q.x+=x*k*(1-s);Q.z+=z*k*(1-s)}}
 }
 const marques10=(pad,on)=>{for(const c of pad.root.children)if(c!==pad.blade)c.visible=on}
 function gisante(pad){
  const m=pad.model;if(!m||pad.flying||pad.ready>t||!pad.root.visible||m.parent!==pad.blade)return null
  const o=pad.gise;if(o&&o.model===m&&o.x===pad.x&&o.z===pad.z)return o
  const body=new T.Group();pad.root.updateMatrixWorld(true);m.updateWorldMatrix(true,true);const L=m.children[0]?.geometry;if(!L||L.attributes.position.count<20)return null;if(!L.boundingBox)L.computeBoundingBox();const c=L.boundingBox.getCenter(v2)
  m2.copy(m.matrixWorld).multiply(m1.makeTranslation(c.x,c.y,c.z));m2.decompose(body.position,body.quaternion,v3)
  const s=pad.gise={g:body,half:[1,1,1],owner:pad.owner||null,kind:'arme',life:1e9,v:V(),w:V(),q:body.quaternion.clone(),rest:true,bounce:2,flat:1,pad,model:m,x:pad.x,z:pad.z,cx:c.x,cy:c.y,cz:c.z}
  const f=coque(L,m1.makeTranslation(-c.x,-c.y,-c.z)),[kg,roule]=lourds10[pad.type]||lourds10.sword;Object.assign(s,{f,quoi:pad.type,m:kg,im:1/kg,ii:inertie(kg,f.h),roule,R:new Float32Array(9),calme:0,ne:-9,sol:0,bruit:-9});matrice(s);return s
 }
 function deloger(o){
  const pad=o.pad;if(pad.flying)return;pad.chez10??=pad.stray?null:{x:pad.x,z:pad.z,turn:pad.turn}
  world.add(o.g);const m=o.model;o.g.add(m);m.position.set(-o.cx,-o.cy,-o.cz);m.rotation.set(0,0,0);pad.flying=o;pad.gise=null;marques10(pad,false);heap.push(o)
  o.landed=()=>reposer(pad,o)
 }
 function reposer(pad,o){
  const i=heap.indexOf(o);if(i>=0)heap.splice(i,1);o.g.updateMatrixWorld(true);const m=o.model,W=m.matrixWorld.clone(),P=o.g.position,dir=v1.set(0,0,-1).applyQuaternion(o.q),turn=atan2(-dir.x,-dir.z);world.remove(o.g);if(pad.flying!==o)return
  pad.flying=null;const X=clamp(P.x,-radius,radius),Z=clamp(P.z,-radius,radius);settlePad(pad,X,Z,turn);pad.turn=turn;marques10(pad,true)
  pad.blade.add(m);pad.blade.updateWorldMatrix(true,false);m2.copy(pad.blade.matrixWorld).invert().multiply(W);m2.decompose(m.position,m.quaternion,v3);m.scale.set(1,1,1)
 }
 D.reposer=reposer
 const heapStep0=heapStep,tas14=[]
 const pres14=s=>{for(let i=0;i<fighters.length;i++){const p=fighters[i];if(!p.absent&&abs(p.x-s.x)<3.6&&abs(p.z-s.z)<3.6)return true}return false}
 const pads10=()=>wire?strays.filter(s=>s.owner===a):[...strays,...plinths]
 heapStep=function(d){
  if(R.software||!D.on)return heapStep0(d)
  for(let i=heap.length-1;i>=0;i--){const o=heap[i];if(!o.f)incorporer(o,o.quoi||(o.kind==='membre'?'membre':'plaque'));o.life-=d;if(o.life<0){world.remove(o.g);heap.splice(i,1);continue}if(o.life<.4)o.g.scale.setScalar(max(.01,o.life/.4))}
  const L=tas14;L.length=0;let roule=typeof waves==='object'&&waves.length>0;for(let i=0;i<heap.length;i++){const o=heap[i];if(o.f&&o.life>.4){L.push(o);if(!o.rest)roule=true}}
  for(let i=0;i<strays.length;i++){const s=strays[i];if((!wire||s.owner===a)&&s.model&&(roule||pres14(s))){const o=gisante(s);if(o)L.push(o)}}if(!wire)for(let i=0;i<plinths.length;i++){const s=plinths[i];if(s.model&&(roule||pres14(s))){const o=gisante(s);if(o)L.push(o)}}
  if(!L.length){D.eveilles=0;return}
  ondes10(L);for(const p of fighters){if(p.absent)continue;bousculer(p,L,d);faucher(p,L,d)}
  let n=0;for(const o of L){if(o.pad&&!o.rest&&o.pad.gise===o)deloger(o);if(!o.rest)n++}
  if(n>D.eveil)for(const o of L.filter(o=>!o.rest&&o.nc).sort((x,y)=>x.ne-y.ne).slice(0,n-D.eveil))coucher10(o)
  const pas=max(1,Math.ceil(d*90-.01));for(let k=0;k<pas;k++){for(const o of L)if(!o.rest)avancer(o,d/pas);entreEux(L)}
  D.eveilles=0;for(const o of L)if(!o.rest){D.eveilles++;o.g.quaternion.copy(o.q);if(o.pad){o.pad.x=o.g.position.x;o.pad.z=o.g.position.z;o.pad.floor=level(o.pad.x,o.pad.z)}}else{const q=o.g.quaternion,r=o.q;if(q.x!==r.x||q.y!==r.y||q.z!==r.z||q.w!==r.w)q.copy(r)}
 }
 const lancer0=toss;toss=function(g,half,pos,quat,vel,o={}){const r=lancer0(g,half,pos,quat,vel,o);if(R.software||!D.on)return r;r.quoi=o.quoi;return incorporer(r,o.quoi||(o.kind==='membre'?'membre':'plaque'))}
 function aPortee(p,portee){
  if(R.software||!D.on||roam?.active)return null;const q=other(p),L=dist(p,q),loin=L>portee+1.15||q.k==='fall'&&L>1.7;let best=null,C=9;const vers=p===a&&controls().strength>.3?controls().dir:null
  const T9=heap.filter(o=>o.f&&o.life>.5);for(const s of pads10()){const o=gisante(s);if(o)T9.push(o)}
  for(const o of T9){const P=o.g.position,l=hypot(P.x-p.x,P.z-p.z);if(l>portee-.12+o.f.r*.5||l<.2||abs(P.y-p.floor)>.8||o.quoi==='cimier'&&T9.length>1&&l>1.4)continue
   const h=atan2(p.x-P.x,p.z-P.z),e=abs(angleDiff(h,vers??p.h));if(!loin&&(e>.42||L<portee+.35))continue;if(e>(vers===null?1.25:.95))continue;const c=l+1.4*e+(o.kind==='arme'?.5:0);if(c<C){C=c;best=o;best.vers10=h}}
  return best
 }
 D.aPortee=aPortee;const bas10=p=>({k:'fauche',side:sin(p.tir10.vers10-p.h)>0?-1:1})
 {const frappe=fight.strike;fight.strike=p=>{
  p.tir10=null;if(p===a&&!p.next&&!armless(p)){const o=aPortee(p,p.armed?weaponStats[p.weapon].reach:1.7);if(o){p.tir10=o;if(!touch||touch.done)p.next=bas10(p)}}
  frappe(p)}}
 listeners.push((name,e)=>{
  if(name==='act'){const p=e.p;if(e.k!=='hit')p.tir10=null;if(e.k==='kick'&&p===a)p.tir10=aPortee(p,1.55);if(p.tir10)p.dir=p.tir10.vers10}
  else if(name==='tick'){if(a.tir10&&a.k==='hit'&&!a.geste&&!a.held&&a.u<.27){const o=bas10(a);setStyle(a,o.k,o.side)}}
  else if(name==='take'){const s=e.pad;marques10(s,true);s.gise=null}
  else if(name==='round'||name==='town'){D.touches=0;for(const s of plinths){s.gise=s.vue15=null;if(s.flying){s.flying=null;if(s.model&&s.model.parent!==s.blade)s.blade.add(s.model);marques10(s,true)}if(s.chez10){Object.assign(s,s.chez10);s.floor=level(s.x,s.z);s.root.position.set(s.x,s.floor,s.z);s.root.rotation.set(0,s.turn,0);s.blade.position.set(0,0,0);s.blade.quaternion.identity();s.chez10=null}if(s.model)layDown(s.model,s.type)}for(const s of strays)s.gise=null}
 })
 D.tailler=function*(g,entieres=[]){for(const z of ['torse','brasG','brasD','jambeG','jambeD'])for(const l of platesOf(z).fall){const q=pieceOf({geometry:g},l);yield;coque(q.g,m1.makeTranslation(-q.c.x,-q.c.y,-q.c.z));yield}
  for(const e of entieres)if(e){const q=pieceOf({geometry:e},null);yield;coque(q.g,m1.makeTranslation(-q.c.x,-q.c.y,-q.c.z));yield}}
 const prets=new WeakMap();D.devancer=(p,voir)=>{
  if(R.software||p.outfit!=='armure'||p.light||!p.suit?.isSkinnedMesh)return false;const g=p.suit.geometry,cle=g.uuid+p.worn.heaume.m.geometry.uuid+p.worn.ecu.m.geometry.uuid;let o=prets.get(p);if(o?.cle!==cle)prets.set(p,o={cle,i:0,L:[...['torse','brasG','brasD','jambeG','jambeD'].flatMap(z=>platesOf(z).fall),...['heaume','cimier','ecu'].map(s=>[s])]})
  if(o.i>=o.L.length)return false;if(voir)return true;const l=o.L[o.i++],s=l.length===1&&p.worn[l[0]];const q=pieceOf(s?s.m:p.suit,s?null:l);coque(q.g,m1.makeTranslation(-q.c.x,-q.c.y,-q.c.z));return true
 }
 D.armes=voir=>{if(!R.software&&!wire)for(const s of pads10())if(s.model&&s.model!==s.vue15&&!s.flying&&s.ready<=t&&s.root.visible){if(!voir){s.vue15=s.model;gisante(s)}return true}return false}
 listeners.push(name=>{if(name==='draw'&&!roam?.active&&!a.k&&!b.k&&figurines.pret&&!(typeof stage==='object'&&stage?.t<.12)&&(D.devancer(a,true)||D.devancer(b,true)||D.armes(true))&&(typeof aisance!=='object'||aisance.place(D)))D.devancer(a)||D.devancer(b)||D.armes()})
 if(typeof hints==='object')hints.push(['tas','Un casque ou un écu au sol ? Frappe-le'])
}
//@@ saignee.js
'use strict'
const saignee={on:true,plaies:[],jets:0,taches:0,rend:null}
const G10=13
const coule10={moignon:{jet:7.5,fin:48},bout:{jet:2.6,fin:13},lance:{jet:0,fin:1e9},tronc:{jet:5,fin:40}}
if(!R.software){
 const S=saignee,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),lin10=h=>{const c=new T.Color(h);return [c.r,c.g,c.b]},alea10=(a,b)=>a+(b-a)*Math.random(),rouges10=[lin10(0xc4141f),lin10(0xa90d1a),lin10(0xd8222b)]
 S.glslBruit='float brun10(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=mod(dot(i,vec3(1.,57.,113.)),4096.);vec4 a=fract(sin(vec4(n,n+1.,n+57.,n+58.))*4375.5),b=fract(sin(vec4(n+113.,n+114.,n+170.,n+171.))*4375.5),c=mix(a,b,f.z);vec2 e=mix(c.xz,c.yw,f.x);return mix(e.x,e.y,f.y);}'
 const matiereCoupe=S.matiereCoupe=new T.MeshPhongMaterial({vertexColors:true,specular:0x9a6a66,shininess:70}),coupes=new Map()
 function coupe10(r,peau,o={}){
  const cle=o.cle||r.toFixed(3)+'/'+peau;let g=coupes.get(cle);if(g)return g
  const P=[],K=[],I=[],bord=o.bord||(()=>r),oss=o.os||[[0,0,.385]],p=new T.Color(peau),C=h=>new T.Color(h),lard=C(0xf2b27f),creux=C(0x5a0a14),chair1=C(0x9a1522),chair2=C(0xd63c44),vif=C(0xb3202e),n=o.n||34,faisc=o.faisceaux||5
  const rangs=[[1.03,-.06,p],[1.05,-.022,p.clone().lerp(vif,.28)],[1.03,.002,C(0x8a1420)],[.985,.014,lard],[.93,.015,lard],[.9,.003,creux],[.86,.013,0],[.7,.021,0],[.5,.02,0],[.28,.017,0],[0,.016,0]]
  rangs.forEach(([k,y,c],j)=>{for(let i=0;i<=n;i++){const a=i/n*tau,R0=bord(a),x=k*R0*sin(a),z=k*R0*cos(a);let q=c,Y=y;if(!c){const s=abs(sin(a*faisc/2+.7+.5*k)),f=ease(clamp(s*2.6)),w=k<.55?mix(.75,f,k/.55):f;q=chair1.clone().lerp(chair2,.25+.75*w*(.75+.25*sin(a*3+k*9)));Y-=(1-w)*.012}P.push(x,Y,z);K.push(q.r,q.g,q.b)}})
  for(let j=0;j<rangs.length-1;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i,b=a+n+1;I.push(a,a+1,b,a+1,b+1,b)}
  for(const [x0,z0,k] of oss){const R1=k*r,b0=P.length/3,m=18,L=[[1.16,.008,creux],[1.02,.014,C(0xd8c49c)],[1,.04,C(0xf3e7ca)],[.9,.053,C(0xfffaec)],[.68,.053,C(0xfff6e0)],[.6,.036,C(0xb8505a)],[0,.03,C(0xe79a92)]];L.forEach(([q,y,c])=>{for(let i=0;i<=m;i++){const a=i/m*tau;P.push(x0+q*R1*sin(a),y,z0+q*R1*cos(a));K.push(c.r,c.g,c.b)}});for(let j=0;j<L.length-1;j++)for(let i=0;i<m;i++){const a=b0+j*(m+1)+i,b=a+m+1;I.push(a,a+1,b,a+1,b+1,b)}}
  g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);g.computeVertexNormals()
  const N=g.attributes.normal;for(let j=0;j<rangs.length;j++){const a=j*(n+1),b=a+n,x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=hypot(x,y,z)||1;for(const i of [a,b])N.setXYZ(i,x/l,y/l,z/l)}
  g.computeBoundingSphere();if(coupes.size>40)coupes.clear();coupes.set(cle,g);return g
 }
 S.coupe=coupe10
 function trancher10(g,y0,sens=1,si=null){
  const A=g.attributes,noms=['position','normal','color','dye','part10','skinIndex','skinWeight'].filter(n=>A[n]),out=noms.map(()=>[]),map=new Map(),I=[],X=g.index,bords=[],n9=X?X.count:A.position.count
  const garde=i=>{let k=map.get(i);if(k===undefined){k=out[0].length/3;map.set(i,k);noms.forEach((n,a)=>{const q=A[n];for(let c=0;c<q.itemSize;c++)out[a].push(q.array[i*q.itemSize+c])})}return k},entre=(i,j)=>{const cle=i<j?i+'_'+j:j+'_'+i;let k=map.get(cle);if(k===undefined){const yi=A.position.getY(i),u=(y0-yi)/(A.position.getY(j)-yi);k=out[0].length/3;map.set(cle,k);noms.forEach((n,a)=>{const q=A[n],s=q.itemSize;for(let c=0;c<s;c++)out[a].push(n==='skinIndex'||n==='skinWeight'?q.array[i*s+c]:mix(q.array[i*s+c],q.array[j*s+c],u))})}return k}
  for(let t9=0;t9<n9;t9+=3){
   const v=[0,1,2].map(k=>X?X.getX(t9+k):t9+k);if(si&&!si(v[0])){I.push(garde(v[0]),garde(v[1]),garde(v[2]));continue}
   const d=v.map(i=>(A.position.getY(i)-y0)*sens<=0),n=d[0]+d[1]+d[2];if(n===3)I.push(garde(v[0]),garde(v[1]),garde(v[2]));else if(n){
    const k=n===1?d.indexOf(true):d.indexOf(false),a=v[k],b=v[(k+1)%3],c=v[(k+2)%3],p=entre(a,b),q=entre(a,c);if(n===1)I.push(garde(a),p,q);else I.push(p,garde(b),garde(c),p,garde(c),q);bords.push(p,q)}
  }
  const o=new T.BufferGeometry();noms.forEach((n,a)=>o.setAttribute(n,n==='skinIndex'?new T.BufferAttribute(new Uint16Array(out[a]),4):new T.Float32BufferAttribute(out[a],A[n].itemSize)));o.setIndex(I);o.computeBoundingSphere()
  const N=48,R9=new Float32Array(N);for(const i of bords){const x=out[0][i*3],z=out[0][i*3+2],k=Math.floor((atan2(x,z)/tau+1)*N)%N;R9[k]=max(R9[k],hypot(x,z))}for(let k=0;k<N;k++)if(!R9[k])for(let e=1;e<N/2;e++){const a=R9[(k+e)%N],b=R9[(k+N-e)%N];if(a||b){R9[k]=a&&b?(a+b)/2:a||b;break}}
  const L=R9.map((q,k)=>(R9[(k+N-1)%N]+2*q+R9[(k+1)%N])/4);return {g:o,bord:a=>{const u=((a/tau*N)%N+N)%N,i=Math.floor(u),f=u-i;return mix(L[i],L[(i+1)%N],f)},moyen:L.reduce((x,y)=>x+y,0)/N}
 }
 S.trancher=trancher10
 const moignons10=new Map(),coupeEn={bras:.58,cuisse:.24},sang10=new T.Color(0x9a1019)
 function moignon10(p,bras,gauche){
  const c=p.skinMat.color.getHex(),nom=bras?'bras':'cuisse',cle=nom+(gauche?'-':'')+c;let o=moignons10.get(cle);if(o)return o
  const y0=coupeEn[nom],q=trancher10(chair(nom,0,gauche),y0),P=q.g.attributes.position,K=q.g.attributes.color,s=p.skinMat.color,B=[sang10.r/max(.004,s.r),sang10.g/max(.004,s.g),sang10.b/max(.004,s.b)]
  if(K)for(let i=0;i<P.count;i++){const a=atan2(P.getX(i),P.getZ(i)),k=clamp((P.getY(i)-(y0-.16-.16*(.5+.5*sin(a*3+1))-.2*max(0,sin(a*5+.4))))/.05)*.95;K.setXYZ(i,mix(K.getX(i),B[0],k),mix(K.getY(i),B[1],k),mix(K.getZ(i),B[2],k))}
  o={g:q.g,coupe:coupe10(q.moyen,c,{bord:q.bord,cle:'m'+cle}),y:(y0-.5)*(bras?.154:.34)};if(moignons10.size>24)moignons10.clear();moignons10.set(cle,o);return o
 }
 S.moignon=moignon10
 const cap0=capOf;capOf=function(p,o,r){
  if(!p.chair)return cap0(p,o,r);const c=p.skinMat.color.getHex();if(o.cap&&o.cap.peau10===c)return o.cap;if(o.cap)o.cap.removeFromParent()
  const q=moignon10(p,!o.leg,o.f<0),g=o.cap=group(o.leg||p.body),m=new T.Mesh(q.coupe,matiereCoupe);g.peau10=c;m.position.y=q.y;g.add(m);g.y10=q.y;return g
 }
 const vetir0=dressLimb;dressLimb=function(p,z){
  vetir0(p,z);if(!p.chair)return;const bras=z.startsWith('bras'),o=(bras?p.hands:p.legs)[z.endsWith('G')?0:1],m=bras?o.upper:o.thigh
  if(o.perdu){m.entier10??=m.geometry;m.geometry=moignon10(p,bras,o.f<0).g}else if(m.entier10){m.geometry=m.entier10;m.entier10=null}
 }
 const matiereChair10=new T.MeshPhongMaterial({vertexColors:true,specular:0}),membres10=new Map(),limb0=limbMesh
 matiereChair10.customProgramCacheKey=()=>'peau';matiereChair10.onBeforeCompile=s=>teint.eclairer(s)
 const souder10=(L,peau,rougir)=>{
  const P=[],N=[],K=[],I=[],c=new T.Color(peau),s=new T.Color(0x8e1019),n3=new T.Matrix3();for(const [g,M] of L){const A=g.attributes,b=P.length/3;n3.getNormalMatrix(M);for(let i=0;i<A.position.count;i++){v1.fromBufferAttribute(A.position,i).applyMatrix4(M);v2.fromBufferAttribute(A.normal,i).applyMatrix3(n3).normalize();P.push(v1.x,v1.y,v1.z);N.push(v2.x,v2.y,v2.z);const k=rougir?.(v1.x,v1.y,v1.z)||0,q=A.color;K.push(mix(c.r*(q?q.getX(i):1),s.r,k),mix(c.g*(q?q.getY(i):1),s.g,k),mix(c.b*(q?q.getZ(i):1),s.b,k))}for(let i=0;i<g.index.count;i++)I.push(b+g.index.getX(i))}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);g.computeBoundingSphere();return g}
 S.souder=souder10;S.matiereChair=matiereChair10
 limbMesh=function(p,z){
  if(!p.chair)return limb0(p,z)
  const bras=z.startsWith('bras'),g=z.endsWith('G'),c=p.skinMat.color.getHex(),cle=(bras?'b':'j')+(g?'-':'')+c,haut=bras?.29:.265;let q=membres10.get(cle)
  if(!q){const e=new T.Euler(),M=(y,s=1,rz=0)=>new T.Matrix4().compose(V(0,y,0),new T.Quaternion().setFromEuler(e.set(0,0,rz)),V(1,s,1)),reste=chair(bras?'bras':'cuisse',0,g).clone().applyMatrix4(M(bras?.31:.34,.34,PI)),T9=trancher10(reste,haut),L=[[T9.g,new T.Matrix4()],...bras?[[chair('avant',0,g),M(-.03,.34,PI)],[chair('coude',0,g),M(.14)],[chair('poing',0,g),M(-.24)]]:[[chair('mollet',0,g),M(0,.34,PI)],[chair('genou',0,g),M(.17)],[chair('pied',0,g),M(-.19)]]]
   q=souder10(L,c,(x,y,z)=>{const a=atan2(x,z),h=haut-.03-.05*(.5+.5*sin(a*3+1))-.05*max(0,sin(a*5+.4));return clamp((y-h)/.012)*.94});q.coupe10=coupe10(T9.moyen,c,{bord:T9.bord,cle:'t'+cle});if(membres10.size>24)membres10.clear();membres10.set(cle,q)}
  const m=new T.Mesh(q,matiereChair10),k=new T.Mesh(q.coupe10,matiereCoupe);m.castShadow=true;k.position.y=haut;m.add(k);return m
 }
 const NT=210,A10={};let tn=0,tSale=false
 const geoT=new T.InstancedBufferGeometry();geoT.setAttribute('position',new T.Float32BufferAttribute([-1,0,-1,1,0,-1,1,0,1,-1,0,1],3));geoT.setAttribute('normal',new T.Float32BufferAttribute([0,1,0,0,1,0,0,1,0,0,1,0],3));geoT.setIndex([0,1,2,0,2,3]);geoT.instanceCount=0
 for(const n of ['lieu10','fiche10','sens10']){const b=A10[n]=new T.InstancedBufferAttribute(new Float32Array(NT*4),4);b.setUsage(T.DynamicDrawUsage);geoT.setAttribute(n,b)}
 for(let i=0;i<NT;i++)A10.fiche10.array[i*4]=-1e6
 const uT10={value:0},matT=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:110,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3})
 matT.customProgramCacheKey=()=>'taches10';matT.onBeforeCompile=s=>{
  s.uniforms.uT10=uT10
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 lieu10,fiche10,sens10;uniform float uT10;varying vec2 vQ10,vC10;varying vec4 vF10;varying vec3 vTa10,vTb10;')
   .replace('#include <beginnormal_vertex>','vec3 n10=vec3(sens10.z,sqrt(max(0.,1.-sens10.z*sens10.z-sens10.w*sens10.w)),sens10.w);vec3 objectNormal=n10;')
   .replace('#include <begin_vertex>',`float age10=uT10-fiche10.x,k10=fiche10.w>1.5?1.:.3+.7*(1.-exp(-age10*16.)),c10=cos(sens10.x),s10=sin(sens10.x);
    vec3 b10=normalize(vec3(-s10,0.,-c10)-n10*dot(vec3(-s10,0.,-c10),n10)),a10=cross(b10,n10);float t10=age10<0.||age10>fiche10.y?0.:lieu10.w*k10;
    vec3 transformed=lieu10.xyz+(a10*position.x+b10*position.z*sens10.y)*t10;vQ10=position.xz*vec2(1.,sens10.y);vC10=vec2(sens10.y,max(.02,lieu10.w*k10));vTa10=normalMatrix*a10;vTb10=normalMatrix*b10;vF10=vec4(fiche10.z,fiche10.w,smoothstep(fiche10.y,fiche10.y-5.,age10),smoothstep(9.,34.,age10));`)
  s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
   varying vec2 vQ10,vC10;varying vec4 vF10;varying vec3 vTa10,vTb10;float ep10=0.,net10=1.,pente10=0.;vec2 gr10=vec2(0.);`)
   .replace('#include <color_fragment>',`
   float g=vF10.x,e10=max(1.,vC10.x),d10;bool frottis=vF10.y>2.5,flaque=vF10.y>1.5&&!frottis,larme=vF10.y>.5&&vF10.y<1.5;vec2 q=vQ10;
   if(larme){ // une goutte tombée en marchant : une tête ronde, une queue qui file dans le sens de la marche
    float r1=.40+.05*sin(g*40.),r2=.09,h=max(.12,2.*e10-r1-r2-.42),c=(r1-r2)/h,k=sqrt(max(0.,1.-c*c));vec2 p=vec2(abs(q.x)+.02*sin(q.y*7.+g*30.),e10-.12-r1-q.y);float m=dot(p,vec2(-c,k));
    d10=m<0.?length(p)-r1:m>k*h?length(p-vec2(0.,h))-r2:dot(p,vec2(k,c))-r1;
    for(int i=0;i<3;i++){float f=float(i);d10=min(d10,length(q-vec2(.26*sin(g*53.+f*2.4),-e10+.06+.17*f+.1*fract(g*17.+f*.7)))-.055*(.4+fract(g*29.+f*.61)));}
    gr10=vec2(clamp(q.x*5.,-1.,1.),0.);
   }else if(frottis){ // un corps qui se traîne : une bande large, brossée dans le sens de la marche
    float x=q.x*.5+.5,b1=sin(q.x*19.+g*40.)*.5+.5,b2=sin(q.x*47.+g*90.+sin(q.y*3.+g*9.))*.5+.5;d10=max(abs(q.x)-.60-.05*sin(q.y*4.+g*20.),abs(q.y)-e10+.12+.34*b1*b1+.12*b2);d10=max(d10,.10*(b2*b1-.42)-.02);
   }else{
    float r=length(q),an=atan(q.y,q.x),ond=smoothstep(.02,.40,r),bord=flaque?.66+ond*(.07*sin(an*3.+g*6.)+.045*sin(an*5.+g*17.)+.02*sin(an*8.+g*31.)):.47+ond*(.05*sin(an*3.+g*6.)+.045*sin(an*5.+g*19.));d10=r-bord;gr10=q/max(r,.001);
    for(int i=0;i<5;i++){float f=float(i),a=g*37.+f*1.7+sin(g*91.+f)*.6,R=(flaque?.70:.68)+.17*fract(g*13.+f*.37),e=(flaque?.16:.075)*(.35+fract(g*29.+f*.61));vec2 c5=q-vec2(cos(a),sin(a))*R;float l5=length(c5),b5=l5-e,k5=flaque?.10:.05,h5=clamp(.5+.5*(b5-d10)/k5,0.,1.);d10=mix(b5,d10,h5)-k5*h5*(1.-h5);gr10=mix(c5/max(l5,.001),gr10,h5);}
   }
   float w10=fwidth(d10)*.8+.003,plein10=smoothstep(w10,-w10,d10),halo10=flaque?smoothstep(.15,.0,d10)*.28*smoothstep(1.,.84,max(abs(q.x),abs(q.y))):0.,sec10=vF10.w,raide=flaque?11.:frottis?3.:8.;ep10=1.-exp(-max(0.,-d10)*raide);net10=smoothstep(.034,.010,max(length(dFdx(vQ10)),length(dFdy(vQ10))));pente10=frottis?0.:min(.9,.016*raide/vC10.y*(1.-ep10))*(1.-.75*sec10);
   vec3 c10=mix(mix(vec3(.43,.010,.014),vec3(.235,.0015,.006),ep10),vec3(.115,.014,.010),sec10*.8);diffuseColor.rgb=mix(vec3(.17,.045,.025),c10,plein10);diffuseColor.a=max(plein10*mix(frottis?.86:.98,.80,sec10),halo10)*vF10.z;if(diffuseColor.a<.01)discard;`)
   .replace('#include <specularmap_fragment>','#include <specularmap_fragment>\nspecularStrength=plein10*(1.-.85*sec10)*(.022+(frottis?0.:.5*net10*smoothstep(.03,.22,pente10)));')
   .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+pente10*net10*(gr10.x*vTa10+gr10.y*vTb10));')
   .replace('#include <opaque_fragment>','{float f=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),5.);outgoingLight+=vec3(.60,.55,.55)*f*.16*plein10*(1.-sec10);}\n#include <opaque_fragment>')
 }
 const nappe10=S.maillage=new T.Mesh(geoT,matT);nappe10.frustumCulled=false;nappe10.receiveShadow=true;nappe10.renderOrder=-.5;nappe10.visible=false;world.add(nappe10)
 function tache10(x,z,taille,{genre=0,h=Math.random()*tau,etire=1,vie=34,delai=0,y}={}){
  if(hypot(x,z)>20.4)return -1;let i=tn++%NT;if(A10.fiche10.array[i*4+3]===2&&t-A10.fiche10.array[i*4]<40)i=tn++%NT
  const Y=y??level(x,z),[rx,rz]=groundTilt(x,z);A10.lieu10.array.set([x,Y+.013,z,taille],i*4);A10.fiche10.array.set([t+delai,vie,Math.random(),genre],i*4);A10.sens10.array.set([h,etire,rx||rz?-sin(rz):0,rx||rz?sin(rx)*cos(rz):0],i*4);if(genre===2){ancre10.set([x,z,Y],i*3);caler10(i,taille)}tSale=true;S.taches=min(NT,tn);return i
 }
 S.tache=tache10
 const ancre10=new Float32Array(NT*3)
 function caler10(i,taille){
  const A=A10.lieu10.array,N9=A10.sens10.array,b=i*4,nx=N9[b+2],nz=N9[b+3],ny=sqrt(max(.2,1-nx*nx-nz*nz));let x=ancre10[i*3],z=ancre10[i*3+1],r=taille;const Y=ancre10[i*3+2],plan=(X,Z)=>Y-(nx*(X-ancre10[i*3])+nz*(Z-ancre10[i*3+1]))/ny
  for(let k=0;k<4;k++){let px=0,pz=0,n=0;for(let a=0;a<10;a++){const h=a*tau/10,c=sin(h),s=cos(h);for(const q of [.45,.80]){const X=x+c*r*q,Z=z+s*r*q;if(abs(level(X,Z)-plan(X,Z))>.022){px-=c*(1.05-q);pz-=s*(1.05-q);n++;break}}}if(!n)break;const l=hypot(px,pz);if(l<.05){r*=.7;continue}x+=px/l*r*.30;z+=pz/l*r*.30;r*=.93}
  A[b]=x;A[b+2]=z;A[b+1]=plan(x,z)+.013;A[b+3]=r;tSale=true
 }
 const grossir10=(i,taille)=>{if(A10.fiche10.array[i*4+3]===2)caler10(i,taille);else{A10.lieu10.array[i*4+3]=taille;tSale=true}}
 const chute10=(x,y,z,vx,vy,vz)=>{let h=level(x,z),T0=0;for(let k=0;k<2;k++){T0=(vy+sqrt(max(0,vy*vy+2*G10*max(.01,y-h))))/G10;h=level(x+vx*T0,z+vz*T0)}return T0}
 function goutte10(x,y,z,vx,vy,vz,taille,{marque=1,etire=0}={}){
  const T0=chute10(x,y,z,vx,vy,vz),v=hypot(vx,vz);fumees.grain?.(12,x,y,z,taille,1,T0,vx,vy,vz,rouges10[Math.random()*3|0])
  if(Math.random()<marque)tache10(x+vx*T0,z+vz*T0,taille*alea10(1.5,2.5)*(1+.25*min(2,v)),{delai:T0,h:v>.4?atan2(-vx,-vz):Math.random()*tau,etire:1+min(1.4,etire+v*.22),genre:v>1.5||etire>.5?1:0,vie:alea10(24,38)})
 }
 S.goutte=goutte10
 function gicler10(x,y,z,h,{n=12,v=3.1,ouvert=1.7,haut=2.2,taille=.034}={}){for(let i=0;i<n;i++){const a=h+(Math.random()-.5)*ouvert,s=v*alea10(.25,1);goutte10(x,y+alea10(-.05,.05),z,-sin(a)*s,alea10(.3,1)*haut,-cos(a)*s,taille*alea10(.55,1.35),{marque:.75})}}
 S.gicler=gicler10
 {const eclat0=burst;burst=(p,h,kind,y=1.26)=>{if(kind!=='blood'||!gore||!fumees.grain||!S.on)return eclat0(p,h,kind,y);gicler10(p.x+.36*sin(h),(p.floor||0)+y,p.z+.36*cos(h),h,{n:13});fight.remue?.('goutte',p)||foley(620,170,.08,.1)}}
 const NJ=5,NP=42,NS=7,Jv=NJ*NP*7*NS,geoJ=new T.BufferGeometry(),posJ=new Float32Array(Jv*3),norJ=new Float32Array(Jv*3),idxJ=new Uint16Array(NJ*NP*7*(NS-1)*6);geoJ.setAttribute('position',new T.BufferAttribute(posJ,3).setUsage(T.DynamicDrawUsage));geoJ.setAttribute('normal',new T.BufferAttribute(norJ,3).setUsage(T.DynamicDrawUsage));geoJ.setIndex(new T.BufferAttribute(idxJ,1).setUsage(T.DynamicDrawUsage));geoJ.setDrawRange(0,0)
 const matJ=new T.MeshPhongMaterial({color:0xcf1a25,emissive:0x2c0003,specular:0xffe8e4,shininess:120,transparent:true})
 matJ.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW10;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW10=position;')
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW10;'+S.glslBruit)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {float f=abs(dot(normal,normalize(vViewPosition))),n=brun10(vW10*52.)*.62+brun10(vW10*131.)*.38,q=f-.06-.52*n*n-.10*n,bord=clamp(q/clamp(fwidth(q),.004,.25)+.5,0.,1.);if(bord<.02)discard;
    float e=smoothstep(.12,.85,f-.25*n);diffuseColor.rgb=mix(vec3(.66,.030,.036),vec3(.34,.004,.010),e*.75+.25*n);diffuseColor.a=mix(.58,.96,e)*bord;normal=normalize(normal+.38*(vec3(brun10(vW10*70.+3.),brun10(vW10*70.+9.),.5)-.5));}`)
 }
 const tubes10=new T.Mesh(geoJ,matJ);tubes10.renderOrder=.5;S.tubes=tubes10;tubes10.frustumCulled=false;tubes10.visible=false;world.add(tubes10)
 const battre10=(age,duree)=>{const b=age*1.65%1,A=Math.exp(-age*2.4/duree);return [A,b]}
 function ouLa10(o){
  const n=o.noeud;n.updateWorldMatrix(true,false);v1.set(0,o.y,0).applyMatrix4(n.matrixWorld);v2.set(0,1,0).transformDirection(n.matrixWorld);return o
 }
 function jaillir10(o,d,vx,vz){
  const c=coule10[o.quoi],age=t-o.ne;if(age>c.jet){o.trou=true;return}
  o.reste=(o.reste||0)+d;while(o.reste>.02){o.reste-=.02
   const [A,b]=battre10(age-o.reste,c.jet),f=A*(.24+.95*Math.exp(-2.5*b));if(f<.07||b>.87){o.trou=true;continue}
   const F=o.force||1,w=.10*sin(age*3.1)+.05*sin(age*7.7),vit=(1.15+2.5*sqrt(A)*Math.exp(-1.35*b))*F*(age<.45?1.2:1)
   let dx=v2.x+w*v2.z,dy=v2.y*.35+o.leve,dz=v2.z-w*v2.x;if(o.dehors){dx+=o.dehors[0]*.9;dz+=o.dehors[1]*.9}const l=hypot(dx,dy,dz)||1,X=vit*dx/l+vx*.8,Y=vit*dy/l,Z=vit*dz/l+vz*.8,T0=chute10(v1.x,v1.y,v1.z,X,Y,Z)
   o.P.unshift({x:v1.x,y:v1.y,z:v1.z,X,Y,Z,t:t-o.reste,T0,r:(.012+.021*sqrt(f))*sqrt(F),n:Math.random(),trou:!!o.trou});o.trou=false;if(o.P.length>NP)o.P.pop()
   if(Math.random()<.46*F)goutte10(v1.x,v1.y,v1.z,X*alea10(.55,1.1)+alea10(-.55,.55),Y+alea10(-.4,.7),Z*alea10(.55,1.1)+alea10(-.55,.55),alea10(.008,.024),{marque:.3})
  }
 }
 function tomber10(o){
  for(let i=o.P.length-1;i>=0;i--){const q=o.P[i];if(t<q.t+q.T0)break;o.P.pop();const x=q.x+q.X*q.T0,z=q.z+q.Z*q.T0,u=o.sol
   if(u&&hypot(u.x-x,u.z-z)<.16+u.r*.5&&t-u.t<.8){u.v+=q.r;u.r=min(.34,.05+.30*sqrt(u.v));u.t=t;grossir10(u.i,u.r)}else{const r=.05+.3*sqrt(q.r);o.sol={x,z,r,v:q.r,t,i:tache10(x,z,r,{genre:2,vie:42})}}
   if(Math.random()<.28)goutte10(x,level(x,z)+.03,z,alea10(-1,1)+q.X*.2,alea10(.7,1.7),alea10(-1,1)+q.Z*.2,alea10(.012,.022),{marque:.8})}
 }
 const rondC=Array.from({length:NS},(_,q)=>cos(q/(NS-1)*tau)),rondS=Array.from({length:NS},(_,q)=>sin(q/(NS-1)*tau)),brins10=[[.74,0,2,17,0,9],[.46,1,2,27,2.2,.46],[.34,1.25,2,34,4.4,.34]]
 function tisser10(){
  let nv=0,ni=0,k=0;for(const o of S.plaies){if(!o.P?.length||k>=NJ)continue;k++;const L=o.P,n=L.length;let i=0
   while(i<n){let j=i;while(j<n-1&&!L[j].trou)j++;const colle=i===0&&t-L[0].t<.05
    if(j>i)for(const [part,ecart,SUB,freq,dep,finB] of brins10){const tot=(j-i)*SUB+1;for(let m9=0;m9<tot;m9++){
     const a=L[i+(m9/SUB|0)],b=L[min(j,i+(m9/SUB|0)+1)],u=m9%SUB/SUB,w=1-u,te=a.t*w+b.t*u,s=min(t-te,a.T0*w+b.T0*u),X=a.X*w+b.X*u,Y=a.Y*w+b.Y*u,Z=a.Z*w+b.Z*u,r0=(a.r*w+b.r*u)*clamp((finB-s)*9);if(s>finB+.03)break;let x=a.x*w+b.x*u+X*s,y=a.y*w+b.y*u+Y*s-.5*G10*s*s,z=a.z*w+b.z*u+Z*s
     const vy=Y-G10*s,l=hypot(X,vy,Z)||1,tx=X/l,ty=vy/l,tz=Z/l;let ax=-tz,az=tx,al=hypot(ax,az);if(al<.05){ax=1;az=0;al=1}ax/=al;az/=al
     const bx=ty*az,by=tz*ax-tx*az,bz=-ty*ax,h9=te*31+dep+2.6*s,ec=ecart*r0*(.42+3.4*s)*(1+.35*sin(te*19+dep)),c9=cos(h9)*ec,s9=sin(h9)*ec;x+=ax*c9+bx*s9;y+=by*s9;z+=az*c9+bz*s9
     const tete=min(1,(tot-1-m9)/4),queue=colle?1:min(1,m9/6),perle=.5+.5*cos(tau*(te*freq+.3*sin(te*8.3+dep))),def=ease(clamp((s-.02)/(ecart?.16:.24)))
     const r=r0*part*sqrt(clamp(hypot(X,Y,Z)/l,.4,1.1))*sqrt(max(0,1-(1-tete)*(1-tete)))*queue*(1+.22*sin(te*83+dep*3))*max(0,mix(1,1.8*perle-.34,def)),base=nv
     for(let q=0;q<NS;q++){const c=rondC[q],e=rondS[q],nx=ax*c+bx*e,ny=by*e,nz=az*c+bz*e,B=nv*3;posJ[B]=x+nx*r;posJ[B+1]=y+ny*r;posJ[B+2]=z+nz*r;norJ[B]=nx;norJ[B+1]=ny;norJ[B+2]=nz;nv++}
     if(m9)for(let q=0;q<NS-1;q++){const A=base-NS+q,B=base+q;idxJ[ni++]=A;idxJ[ni++]=B;idxJ[ni++]=A+1;idxJ[ni++]=A+1;idxJ[ni++]=B;idxJ[ni++]=B+1}
    }}
    i=j+1}}
  geoJ.setDrawRange(0,ni);tubes10.visible=ni>0;S.jets=k;if(ni)for(const a of [geoJ.attributes.position,geoJ.attributes.normal,geoJ.index])a.needsUpdate=true
 }
 function perler10(o,d,vx,vz){
  const c=coule10[o.quoi],age=t-o.ne;if(age>c.fin)return false
  const v=hypot(vx,vz),debit=o.quoi==='lance'?1.5:mix(6.5,.7,ease(age/(c.fin*.62)))*(o.force||1);o.goutte=(o.goutte||0)+debit*d;o.arret=v<.35?(o.arret||0)+d:0
  const loin=o.x9===undefined?9:hypot(v1.x-o.x9,v1.z-o.z9);if(v>.5&&loin>(o.pas9||.3)&&age<c.fin*.8){o.x9=v1.x;o.z9=v1.z;o.goutte=0;o.pas9=alea10(.14,.46);const gros=Math.random();goutte10(v1.x+alea10(-.09,.09),v1.y-.03,v1.z+alea10(-.09,.09),vx*.6,-.1,vz*.6,mix(.013,.038,gros*gros)*mix(1.25,.75,age/c.fin),{etire:min(1.3,v*.3)})}
  if(o.goutte>1){o.goutte-=1;goutte10(v1.x+alea10(-.05,.05),v1.y-.04,v1.z+alea10(-.05,.05),vx*.7+alea10(-.12,.12),-.05,vz*.7+alea10(-.12,.12),alea10(.016,.026),{marque:o.flaque?.15:.9})}
  if(o.arret>.35){const F=o.flaque;if(!F||hypot(F.x-v1.x,F.z-v1.z)>.5+F.r*.4){const r=.05;o.flaque={x:v1.x,z:v1.z,v:.02,r,i:tache10(v1.x,v1.z,r,{genre:2,vie:60})}}else if(F.v<1){F.v+=d*debit*(o.quoi==='bout'?.028:.021);const r=min(o.quoi==='bout'?.42:.62,.05+.6*sqrt(F.v));if(r-F.r>.004){F.r=r;grossir10(F.i,r)}}}else if(v>.8)o.flaque=null
  return true
 }
 function ouvrir10(o){if(!gore||!S.on)return null;const q={ne:t,P:[],leve:.5,...o};S.plaies.push(q);if(S.plaies.length>10)S.plaies.shift();return q}
 S.ouvrir=ouvrir10
 const effacer10=(si=()=>true)=>{for(let i=S.plaies.length-1;i>=0;i--)if(si(S.plaies[i]))S.plaies.splice(i,1)},tout10=()=>{effacer10();for(let i=0;i<NT;i++)A10.fiche10.array[i*4]=-1e6;tn=0;S.taches=S.jets=0;tSale=true;geoJ.setDrawRange(0,0);tubes10.visible=nappe10.visible=false}
 S.vider=tout10
 const NF=8,filets10=p=>p.filets10??={value:Array.from({length:NF},()=>new T.Vector4(0,0,0,0)),L:[],u:{value:0},eclat:{value:new T.Vector2()}}
 S.filets=filets10
 S.glsl=`uniform vec4 filets10[${NF}];uniform vec2 eclat10;
  ${S.glslBruit}
  vec2 couler10(float piece,vec3 P){
   vec2 k=vec2(0.);float a=atan(P.x,-P.z),R=length(P.xz),cote=0.,bas=0.;bool tronc=piece<.5||piece>18.5&&piece<19.5;
   if(!tronc){if(piece<10.5||piece>18.5)return k;float n=piece-11.;cote=mod(n,2.)<.5?-1.:1.;bas=n<1.5?.20:n<3.5?.44:n<5.5?.56:.86;}
   for(int i=0;i<${NF};i++){vec4 f=filets10[i];if(f.z<=0.)continue;if(!tronc&&sign(f.x)!=cote)continue;
    float s=tronc?f.y-P.y:f.y+bas-P.y,g=f.w;if(s<-.02||s>f.z+.03)continue;
    float d=a-f.x;d-=6.2831853*floor(d/6.2831853+.5);float x=abs(R*d+.020*sin(s*13.+g*20.)+.010*sin(s*29.+g*50.)),l=(.013+.012*fract(g*7.))*(1.+.35*sin(s*17.+g*30.))*mix(1.25,.85,clamp(s/max(.1,f.z),0.,1.));
    float bout=s-f.z;l+=.009*exp(-bout*bout*900.);if(bout>0.)l*=sqrt(max(0.,1.-bout*bout*1400.));if(s<0.)l*=1.+s*40.;
    float u=1.-x/max(.001,l);if(u>0.)k=max(k,vec2(smoothstep(0.,.22,u),sqrt(u)));}
   return k;}`
 const patine10=m=>{
  if(m.userData.filets10)return;m.userData.filets10=true;const avant=m.onBeforeCompile,F=m.userData.porteur10
  m.onBeforeCompile=s=>{avant(s);s.uniforms.filets10=F;s.uniforms.eclat10=F.eclat
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nfloat ep10=0.;'+S.glsl)
    .replace('#include <specularmap_fragment>',`{vec2 k=couler10(floor(vScar.x+.5),vRest);
     // Autour du moignon, l'épaule et le flanc sont trempés.
     if(eclat10.x+eclat10.y>.01){float c=vScar.x<.5||vScar.x>18.5&&vScar.x<19.5?(vRest.x<0.?eclat10.x:eclat10.y)*smoothstep(.16,.36,abs(vRest.x))*smoothstep(.12,.36,vRest.y):vScar.x<2.5?(vScar.x<1.5?eclat10.x:eclat10.y)*smoothstep(.10,-.10,vRest.y):0.;if(c>.01){float n=brun10(vRest*9.+3.)*.55+brun10(vRest*24.)*.3+brun10(vRest*61.)*.15,l=.78-.34*c,q=smoothstep(l,l+.02,n);k=max(k,vec2(q,q*smoothstep(l,l+.14,n)*.8));}}
     if(k.x>.003){diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.40,.006,.012),vec3(.24,.001,.006),k.y),k.x);gloss=mix(gloss,.34,k.x);ep10=k.y*k.x;}}
     #include <specularmap_fragment>`)
    .replace('#include <emissivemap_fragment>','if(ep10>.001){vec2 dh=vec2(dFdx(ep10),dFdy(ep10))*.011;vec3 qx=dFdx(-vViewPosition),qy=dFdy(-vViewPosition),r1=cross(qy,normal),r2=cross(normal,qx);float det=dot(qx,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}\n#include <emissivemap_fragment>')}
  const cle=m.customProgramCacheKey();m.customProgramCacheKey=()=>cle+'+filets';m.needsUpdate=true
 }
 const tremper10=p=>{if(!p.cloak||p.trempe10)return;p.trempe10=true;p.cloak.userData.porteur10=filets10(p);patine10(p.cloak)}
 for(const p of fighters)tremper10(p)
 {const naitre=fighter;fighter=function(...r){const p=naitre(...r);if(!r[1]||r[1]===1)tremper10(p);return p}}
 function couler10(p,z){
  const F=filets10(p),g=z.endsWith('G')?-1:1;if(z.startsWith('bras')){F.eclat.value[g<0?'x':'y']=.35;for(const [a,y,l] of [[1.05,.42,1.15],[1.5,.4,1.7],[1.95,.44,.95],[2.4,.4,.7]])F.L.push({a:g*(a+alea10(-.1,.1)),y:y+alea10(-.03,.03),l:l*alea10(.75,1.15),v:alea10(.22,.5),n:t+alea10(.15,.9),g:Math.random()})}
  else F.L.push({a:g*1.2,y:-.02,l:.24,v:.2,n:t+.2,g:Math.random()},{a:g*1.9,y:-.04,l:.2,v:.2,n:t+.5,g:Math.random()})
  while(F.L.length>NF)F.L.shift()
 }
 S.couler=couler10
 const descendre10=(p,d)=>{const F=p.filets10;if(!F?.L.length&&!F?.eclat.value.x&&!F?.eclat.value.y)return;for(let i=0;i<NF;i++){const f=F.L[i],w=F.value[i];if(!f||!gore){w.set(0,0,0,0);continue}const u=max(0,t-f.n);w.set(f.a,f.y,u?f.l*(1-Math.exp(-u*f.v/f.l*1.6)):0,f.g)}for(const [k,z] of [['x','brasG'],['y','brasD']])if(F.eclat.value[k]>0)F.eclat.value[k]=gore&&p.corps?.perdu.has(z)?min(1,F.eclat.value[k]+.48*d):0}
 const secher10=p=>{const F=p.filets10;if(!F)return;F.L.length=0;for(const w of F.value)w.set(0,0,0,0);F.eclat.value.set(0,0)}
 const avant10=new WeakMap()
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){tout10();for(const p of fighters)secher10(p)}
  else if(name==='mend'){effacer10(o=>o.p===e.p);secher10(e.p)}
  else if(name==='gore'){if(!e.on){tout10();for(const p of fighters)secher10(p)}else for(const p of fighters)if(p.corps)for(const z of p.corps.perdu)couler10(p,z)}
  else if(name==='lost'&&gore){
   const {p,z}=e,bras=z.startsWith('bras'),o=(bras?p.hands:p.legs)[z.endsWith('G')?0:1],f=signOf(z);if(o.cap){const c=[f*cos(p.h),-f*sin(p.h)];ouvrir10({p,noeud:o.cap,y:.02+(o.cap.y10||0),quoi:'moignon',leve:bras?.75:.35,dehors:bras?c:[sin(p.h)*.6+c[0]*.35,cos(p.h)*.6+c[1]*.35]})}
   couler10(p,z);const m=[...heap].reverse().find(x=>x.kind==='membre'&&x.owner===p);if(m)ouvrir10({p,o:m,noeud:m.g,y:bras?.30:.275,quoi:'bout',leve:.1,force:.7})
   if(!fight.remue?.('tranche',p)){foley(900,120,.24,.34);foley(300,90,.3,.2)}
  }
  else if(name==='bleed'){effacer10(o=>o.quoi==='lance'&&o.p===e.p);if(e.on)ouvrir10({p:e.p,noeud:e.p.body,y:.32,quoi:'lance'})}
  else if(name==='drip'&&gore){const {p,z}=e,s=z.endsWith('G')?-1:z.endsWith('D')?1:.3;gicler10(p.x-.32*sin(p.h)+.3*s*cos(p.h),p.floor+(places[z]?.y??1.2),p.z-.32*cos(p.h)-.3*s*sin(p.h),p.h,{n:7,v:1.1,haut:1.1,taille:.03})}
  else if(name==='ploc'&&gore){const P=e.o.g.position;gicler10(P.x,P.y,P.z,Math.random()*tau,{n:Math.round(3+5*e.force),v:1.6,ouvert:tau,haut:1.4,taille:.022})}
  else if(name==='tick'){
   uT10.value=t;for(let i=S.plaies.length-1;i>=0;i--){const o=S.plaies[i];if(o.o&&!heap.includes(o.o)){S.plaies.splice(i,1);continue}if(o.noeud.visible===false&&o.quoi==='moignon'){S.plaies.splice(i,1);continue}
    ouLa10(o);const q=o.o?o.o.g.position:o.p,w=avant10.get(o),vx=w?clamp((q.x-w.x)/e.d,-14,14):0,vz=w?clamp((q.z-w.z)/e.d,-14,14):0;avant10.set(o,{x:q.x,z:q.z})
    if(o.o)o.leve=.12;if(o.dehors&&o.p&&!o.o){const f=o.noeud===o.p.hands[0].cap||o.noeud===o.p.legs[0].cap?-1:1,bras=o.noeud.parent===o.p.body;o.dehors[0]=bras?f*cos(o.p.root.rotation.y):.6*sin(o.p.root.rotation.y)+.35*f*cos(o.p.root.rotation.y);o.dehors[1]=bras?-f*sin(o.p.root.rotation.y):.6*cos(o.p.root.rotation.y)-.35*f*sin(o.p.root.rotation.y)}
    if(coule10[o.quoi].jet)jaillir10(o,e.d,vx,vz);const reste=perler10(o,e.d,vx,vz);if(!reste&&!o.P.length)S.plaies.splice(i,1)}
   for(const o of S.plaies)if(o.P.length)tomber10(o);for(const p of fighters)descendre10(p,e.d)
  }
  else if(name==='draw'){
   if(tSale){for(const k in A10)A10[k].needsUpdate=true;tSale=false;geoT.instanceCount=S.taches;nappe10.visible=S.taches>0&&!roam?.active}
   if(S.plaies.length||geoJ.drawRange.count)tisser10()
  }
 })
 if(typeof aisance==='object')aisance.figurants.push(()=>{const g=new T.Group();g.add(new T.Mesh(coupe10(.13,0x9a5430),matiereCoupe),new T.Mesh(coupe10(.13,0x9a5430),matiereChair10));for(const m of g.children)m.castShadow=true;return g})
 S.rend=()=>({plaies:S.plaies.length,taches:S.taches,jets:S.jets,facettes:geoJ.drawRange.count/3+2*S.taches})
}
//@@ agonie.js
'use strict'
const agonie={on:true,part:[.3,.55,.8],grace:5.4,assaut:5.6,suspens:0,dernier:'',conseil:null}
const agonise=p=>p.k==='agonie'
{
 const G=agonie,{repere,ici,vers,tourne,duCorps,bascule,cote9:cote10,doux:doux10,pointes}=empoigne.outils,v1=V(),v2=V(),v3=V(),vD=V(),vE=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),e1=new T.Euler(),m1=new T.Matrix4(),alea10=(a,b)=>a+(b-a)*Math.random()
 const dire=(p,moi,lui,d)=>say(p===a?moi:lui,d)
 function penchants(p){
  const c=coeur(p),n=armsLeft(p),jambe=!!p.corps?.jambe,arme=p.armed
  const P={rampe:max(0,(1-c)*1.1+(jambe?1.2:.1)-(n?0:.7)),supplie:n?(1-c)*1.25+(n<2?.3:0):0,genoux:.45+.55*c+(arme?.3:0)+(n?0:.9),assaut:jambe||!n||!arme?0:max(0,c*1.55-.25)}
  if(P[G.dernier])P[G.dernier]*=.4;return P
 }
 G.penchants=penchants
 function choisir(p){const P=penchants(p);let s=0;for(const k in P)s+=P[k];let r=Math.random()*s;for(const k in P)if((r-=P[k])<=0&&P[k])return k;return 'genoux'}
 {const s0=fight.soak;fight.soak=(p,q,kind,spot,full)=>{p.fatal10={q,kind,spot,geste:q.k==='hit'?q.geste:null,weapon:q.weapon,full,t};return s0?s0(p,q,kind,spot,full):full}}
 const seul=p=>bot&&!wire&&p===b&&!fight.melee&&!roam?.active&&!(typeof school!=='undefined'&&school)
 function peut(p){
  if(!G.on||R.software||!souffle.on||!seul(p)||p.agonie||p.air||!a.hp||a.k==='fall'||p.sous||p.monte||p.k==='held'||p.k==='hold')return false
  if(G.net?.(p))return false
  const f=p.fatal10,net=f&&f.t===t&&(f.geste==='appuye'||f.geste==='plongeant'||f.weapon==='hammer'||f.kind==='barrel'||f.kind==='slam');if(G.force)return true
  return Math.random()<G.part[p.corps?.perdu.size?2:p.corps?.fer.torse<=0?1:0]*(net?.45:1)
 }
 {const r0=fight.rise;fight.rise=p=>{if(r0?.(p))return true;if(!peut(p))return false;p.hp=1;entamer(p,G.force||choisir(p));return true}}
 function entamer(p,quoi){
  G.dernier=quoi;p.agonie={quoi,phase:'attente',pose:'',i:0,ne:t,t:0,graine:Math.random()*9,peur:0,patience:0,phi:0,res:0,cap:p.h,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0}
  p.repli=null;p.rompt=0;p.wait=9;p.quest9=null;p.carry&&drop(p);signal('agonie',{p,quoi})
 }
 G.entamer=entamer
 const suites10={rampe:[['plie',.62],['quatre',1.05],['rampe',99]],supplie:[['plie',.5],['supplie',99]],genoux:[['genoux',99]]}
 function tomber(p,sol){
  const A=p.agonie;p.initialHeading=p.h;Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,done:true,whoosh:true,geste:null,held:0,charge:0,guarding:false,balance:0,vy:0,wobble:0,wobbleSpeed:0,next:null,loot:null})
  A.pares=A.quoi==='genoux'&&!A.epuise&&armsLeft(p)&&(p.armed||hasShield(p))?1:0;A.bloc=0;A.pareA=-9;A.perd=null
  if(A.quoi==='assaut')A.quoi='genoux';A.L=[...(sol?[['assis',.95]]:[]),...suites10[A.quoi]];A.phase='vit';A.i=0;A.pose=A.L[0][0];A.reste=A.L[0][1];A.passe=sol?.42:.36;A.ne=t;A.t=0
  if(A.quoi!=='genoux'){lacher10(p);if(hasShield(p)){p.ecu=false;signal('shield',{p,h:p.h+PI/2})}}
  nuage(p,.7);if(!fight.remue?.('monte',p)){foley(280,80,.16,.26);tone(110,52,.2,'triangle',.16)};A.annonce=0
 }
 function lacher10(p,f=1){
  if(!p.armed)return;const s=p.gaucher?-1:1,o=fight.unhand?.(p,p.h-PI/2*s,1.2)?.flying,c=cos(p.h),n=sin(p.h);if(!o?.w)return
  o.v.set(s*c*1.5*f-n*.5,.5*f*f,-s*n*1.5*f-c*.5);v1.set(0,0,-1).applyQuaternion(o.q);v2.set(s*c*.8-n*.6,-.3,-s*n*.8-c*.6).normalize();o.w.crossVectors(v1,v2).multiplyScalar(4.6*f)
 }
 const nuage=(p,f)=>{if(typeof fumees==='object')for(const s of [-1,1])fumees.poussiere?.(p.x+s*.24*cos(p.h),p.floor,p.z-s*.24*sin(p.h),{n:3,v:.9,taille:.26*f+.1,force:.4,haut:.4})}
 const gemir=(p,f=1)=>{if(audioOn?.()){const g=.92+.16*Math.random();tone(172*g,118*g,.24,'triangle',.05*f);foley(620,300,.22,.05*f)}}
 const mots10={rampe:'Il rampe, il fuit',supplie:'Il demande grâce',genoux:'Un genou à terre, il tient encore'}
 function vivre(p,d){
  const A=p.agonie,q=other(p),L=dist(p,q),frappe=q.k==='hit'||q.k==='rush'||q.k==='kick'||q.k==='throw';A.t+=d;A.res+=d*(3.7+2.4*A.peur);A.peur=mix(A.peur,frappe&&L<3.6?1:L<2.7?.55:L<4?.2:0,min(1,d*7))
  if((A.reste-=d)<=0&&A.i<A.L.length-1){A.i++;A.pose=A.L[A.i][0];A.reste=A.L[A.i][1];A.passe=A.pose==='rampe'?.5:.42;A.pris[0]=A.pris[1]=false;if(A.pose==='quatre')nuage(p,.6)}
  if(!A.annonce&&A.t>.35){A.annonce=1;say(mots10[A.quoi],1.5);gemir(p)}else if(A.annonce===1&&A.t>2){A.annonce=2;say('Achève-le, ou laisse-lui la vie',2.6)}
  if((A.plainte=(A.plainte??1.4)-d)<0){A.plainte=alea10(1.6,3);gemir(p,.7)}
  if(A.pose==='quatre'){A.cap=versOu(p,q);p.h+=clamp(angleDiff(A.cap,p.h),-3.1*d,3.1*d)}
  else if(A.pose==='rampe')ramper(p,q,d)
  else{
   p.h+=clamp(angleDiff(angle(p,q),p.h),-1.5*d,1.5*d);garder10(p,q,L,d);if(A.pose==='supplie'&&L<2.3&&A.t>1.3)glisser10(p,angle(p,q)+PI,.55*d*ease((2.3-L)/.5))
  }
  if(A.i===A.L.length-1)A.temps=(A.temps||0)+d;if(A.temps>.6&&q.hp>0){A.patience=frappe?max(0,A.patience-d*2.5):A.patience+=d*(L>3.3?1.7:1);if(A.patience>G.grace||A.temps>12||(A.trainee>5.2&&A.pose==='rampe'))epargner(p)}
 }
 function versOu(p,q){const h=angle(p,q),w=typeof issue==='function'?issue(p,q,h):null;let c=w??h+PI,m=1.1;for(let k=0;k<4;k++){const g=gateAngle+k*PI/2,x=radius*sin(g),z=radius*cos(g),e=atan2(p.x-x,p.z-z),D=abs(angleDiff(e,h+PI));if(D<m){m=D;c=e}}
  const A=p.agonie,D=portee10(p)+.45,r=A.voie??c;let sur=null;m=9;for(let k=-6;k<=6;k++){const e=abs(angleDiff(c+k*.3,r))+.09*abs(k);if(e<m&&!marche10(p,c+k*.3,D)){m=e;sur=c+k*.3}}
  A.voie=sur===c?null:sur;return sur??c}
 const portee10=p=>p.agonie?.tronc?.62:/quatre|rampe/.test(p.agonie?.pose)?.95:.44
 const tonneau10=(p,x,z)=>barrels.some(o=>{const l=hypot(o.x-x,o.z-z);return o.state==='ground'&&l<.95&&l<hypot(o.x-p.x,o.z-p.z)})
 const marche10=(p,h,loin)=>{const s=sin(h),c=cos(h),y=(k,x=0)=>level(p.x-k*s+x*c,p.z-k*c-x*s);let a=y(0),b=y(.22)
  for(let k=.44;k<loin+.1;k+=.22){const n=y(k);if(abs(n-2*b+a)>.05||abs(n-a)>.235)return true;a=b;b=n}
  return loin>.5&&(abs(y(loin,.42)+y(loin,-.42)-2*y(loin))>.07||hypot(p.x-loin*s,p.z-loin*c)>radius||tonneau10(p,p.x-.3*s,p.z-.3*c)||tonneau10(p,p.x-(loin-.2)*s,p.z-(loin-.2)*c))}
 function glisser10(p,h,l){const x=p.x-sin(h)*l,z=p.z-cos(h)*l;if(hypot(x,z)>radius-.5||marche10(p,h,portee10(p))||tonneau10(p,x,z))return false;p.x=x;p.z=z;p.floor=level(x,z);return true}
 function ramper(p,q,d){
  const A=p.agonie,tronc=!!A.tronc;A.phi+=d*(tronc?.82:.74);if((A.vers=(A.vers||0)-d)<0){A.vers=.6;A.cap=versOu(p,q)}
  p.h+=clamp(angleDiff(A.cap,p.h),-(A.coince?1.8:.7)*d,(A.coince?1.8:.7)*d);const pousse=abs(sin(tau*A.phi)),v=(tronc?.74:.78)*(.15+1.2*pousse)*pousse
  if(glisser10(p,p.h,v*d)){A.trainee+=v*d;A.trace+=v*d;A.coince=0}else if((A.coince=(A.coince||0)+d)>.5&&!tronc&&armsLeft(p)&&A.phase==='vit'){
   A.quoi='supplie';A.L=[['quatre',.7],['supplie',99]];A.i=0;A.pose='quatre';A.reste=.7;A.coince=0;A.passe=.4;return}
  if(A.trace>.15){A.trace=0;const s=sin(p.h),c=cos(p.h),k=tronc?.55:.3;if(gore)saignee.tache?.(p.x+k*s+alea10(-.05,.05),p.z+k*c+alea10(-.05,.05),tronc?.36:.27,{genre:3,h:p.h+alea10(-.08,.08),etire:1.25,vie:70});if(Math.random()<.5&&typeof fumees==='object')fumees.poussiere?.(p.x+.5*s,p.floor,p.z+.5*c,{n:1,v:.5,taille:.24,force:.3,haut:.3});foley(420,160,.12,.05)}
 }
 function clore(duree){G.suspens=t+duree;closing=.95;cancelAim()}
 G.clore=clore
 function epargner(p){
  const A=p.agonie,q=other(p);A.phase='epargne';A.i++;A.pose=A.pose==='rampe'?'rampe':'merci';A.passe=.6;A.L=[[A.pose,99]];A.i=0;p.hp=0;G.epargne=true;clore(2.2);signal('epargne',{p,par:q});say('Tu lui laisses la vie',1.9)
  if(typeof tribunes==='object'){tribunes.beau?.(q,1.5);tribunes.lancerOla?.()}if(typeof fumees==='object')fumees.fleurs?.(q.x,q.z,{n:46,duree:1.5});cheer(1.35);tone(392,588,.5,'triangle',.08);tone(494,740,.6,'sine',.06)
 }
 {const t0=tumble;tumble=function(p,h,power){
  const A=p.agonie;if(!A||p.k!=='agonie')return t0(p,h,power);if(p.hp>0)return
  other(p).score++;A.phase='mort';A.mort=t;A.dos=/genoux|plie|assis/.test(A.pose);A.pose=A.dos&&cos(p.h-h)<0?'dos':'ventre';A.i=9;A.passe=.46;A.pares=0;A.bloc=0;lacher10(p,1.2);if(hasShield(p)&&A.dos){p.ecu=false;signal('shield',{p,h:p.h+PI/2})}
  if(!fight.remue?.('arrache',p)){tone(260,62,.44,'triangle',.17);foley(420,90,.24,.3)}cheer(1);say('Achevé',1);A.choc=t+.4}}
 {const s0=fight.strike;fight.strike=p=>{const q=other(p);if(agonise(q)&&q.agonie.phase==='vit'&&!p.next&&!armless(p)&&(!touch||touch.done)&&dist(p,q)<3.4)p.next={k:'plongeant'};s0(p)}}
 {const t0=fight.touche;fight.touche=(p,q,u,L)=>{
  if(!agonise(q)||typeof touche==='undefined'||!touche.on||!touche.vue)return t0(p,q,u,L);const g=p.geste?gestes[p.geste]:null;if(L>fight.reach(p)+.35||u<(g?g.at[0]-.06:.3))return false
  return croisent10(p,q)||p.heurt?.acte===p.act||u>(p.geste==='plongeant'?.67:g?g.at[1]-.01:.55)}}
 listeners.push((name,e)=>{if(name==='act'&&e.k==='kick'&&!e.p.tir10&&agonise(other(e.p))&&/quatre|rampe|ventre|glisse/.test(other(e.p).agonie.pose))e.p.tir10={vers10:e.p.dir,frappe10:''}})
 const ecus10={haut:[-.25,1.36,-.48,.78,.05],gauche:[-.68,.98,-.32,.05,.95],droite:[-.02,1.02,-.50,.1,-.6],face:[-.15,1.06,-.52,.18,0],bas:[-.60,.54,-.34,-.06,.85]},fers10={haut:[.43,1.30,-.47,-.90,.36,-.24],gauche:[-.10,.84,-.60,-.34,.92,-.18],droite:[.52,.80,-.40,.22,.95,-.2],face:[.38,.86,-.48,-.76,.62,-.2]}
 const vient10=q=>{const g=q.geste,c=q.cote;return g==='fauche'?'bas':g==='revers'?c>0?'gauche':'droite':g==='appuye'?q.weapon==='hammer'?'haut':q.weapon==='axe'?'gauche':'face':'haut'}
 function garder10(p,q,L,d){
  const A=p.agonie,vu=A.pares>0&&A.pose==='genoux'&&q.k==='hit'&&!q.done&&L<3.9&&abs(angleDiff(angle(p,q),p.h))<1.1
  if(vu){A.ou=vient10(q);A.avec=hasShield(p)&&!(p.armed&&(A.ou==='droite'))?'ecu':'fer'}
  A.bloc=mix(A.bloc,vu||t<A.pareA+.26?1:0,min(1,d*(vu?17:6)));if(A.bloc<.004)A.bloc=0
  if(A.perd&&t>A.perd){A.perd=null;if(A.avec==='ecu'&&hasShield(p)){p.ecu=false;signal('shield',{p,h:p.h+PI/2})}else lacher10(p,1.9);fight.remue?.('lance',p)||foley(1500,300,.12,.2)}
 }
 const fil10=(p,H,B)=>{p.sword.updateWorldMatrix(true,false);p.sword.getWorldPosition(H);p.sword.localToWorld(B.set(0,0,-(allonge9[p.weapon]||1.3)))},fA=V(),fB=V(),fC=V(),fD=V(),fU=V(),fV=V(),fW=V()
 function croisent10(p,q){
  const A=q.agonie;if(!(A.pares>0)||A.avec!=='fer'||A.bloc<.45||!p.sword.visible||!q.sword.visible||p.weapon==='hands')return false
  fil10(p,fA,fB);fil10(q,fC,fD);fU.subVectors(fB,fA);fV.subVectors(fD,fC);fW.subVectors(fA,fC);const a9=fU.dot(fU),b9=fU.dot(fV),c9=fV.dot(fV),d9=fU.dot(fW),e9=fV.dot(fW),D9=a9*c9-b9*b9,s=D9>1e-6?clamp((b9*e9-c9*d9)/D9):.5,r=clamp((b9*s+e9)/c9)
  v1.copy(fA).addScaledVector(fU,s);v2.copy(fC).addScaledVector(fV,r);const l=v1.distanceTo(v2),S=v3.crossVectors(fU,fV).dot(fW),passe=A.acte10===p.act&&S*A.signe10<0&&s>.05&&s<.99&&r>.02&&r<.99&&l<.5;A.acte10=p.act;A.signe10=S
  if(l>.09&&!passe)return false;(A.point10??=V()).copy(v2);return true
 }
 {const c0=fight.croise;fight.croise=(p,q)=>{const A=p.agonie;if(!A||p.k!=='agonie')return c0?.(p,q);if(A.phase!=='vit'||!(A.pares>0)||A.bloc<.45||q.k!=='hit')return false
  const h=q.dir;A.pares--;A.pareA=t;A.perd=t+.19;A.patience=0;if(A.avec==='fer'&&A.point10&&A.acte10===q.act&&typeof heurter==='function'){const o=q.heurt?.acte===q.act?q.heurt:heurter(q,'ecu',q.u);(o.P??=V()).copy(A.point10)}
  fight.eclat?.(p,q,'hit',h)||burst(p,h,'block');fight.knock?.(p,q,'hit',null)||clang();signal('guard',{p,q,h,kind:'hit'});signal('sursis',{p,q});hitStop=max(hitStop,.05);nuage(p,.7);gemir(p);cheer(.9);say('Il pare encore !',1.3);return true}}
 {const l0=fight.label;fight.label=()=>l0?.()||(b.agonie?.phase==='vit'&&!a.k&&dist(a,b)<3.1?'Achever':'')}
 {const s0=fight.score;fight.score=()=>{const s=s0?.()||'';return G.epargne&&bot?(s?s+' · ':'')+'Rival épargné':s}}
 {const f0=fight.pace;fight.pace=p=>(f0?.(p)??1)*(p.agonie?.phase==='assaut'?1.24:1)}
 {const f0=fight.power;fight.power=q=>(f0?.(q)??1)*(q.agonie?.phase==='assaut'?.7:1)}
 {const f0=fight.able;fight.able=(p,k,ask)=>(k==='guard'||k==='grip')&&p.agonie?.phase==='assaut'?false:f0?f0(p,k,ask):true}
 function charger10(p,d){
  const A=p.agonie,q=other(p);A.t+=d;if(!A.annonce){A.annonce=1;say('Dernier assaut !',1.5);tone(98,196,.5,'sawtooth',.07);foley(300,900,.5,.16);burst(p,p.h,'dust');cheer(.9);if(!p.k&&dist(p,q)>2.3)act(p,'rush');p.rushReady=t+99}
  p.wait=min(p.wait,.07);p.repli=null;p.rompt=0;p.jambes=0;p.haleine=0
  if((A.vapeur=(A.vapeur||0)-d)<0&&typeof fumees==='object'){A.vapeur=.12;fumees.poussiere?.(p.x,p.floor+1.3,p.z,{n:1,v:.4,taille:.2,force:.22,haut:.9,vie:.5})}
  if((t>A.fin&&q.k!=='fall'||q.hp<=0)&&!p.k){A.quoi='genoux';A.phase='attente';A.epuise=true;p.rushReady=t+2}
 }
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'||name==='mend'){for(const p of name==='mend'?[e.p]:fighters){if(p.k==='agonie'){p.k='';p.u=0}p.agonie=null;p.mal10=null}if(name!=='mend'){G.suspens=0;G.epargne=false;G.conseil=null}return}
  if(name==='lost'){const m=malDe(e.p),bras=e.z.startsWith('bras');if(bras){m.fin=t+(e.p===a?3.4:4.2);m.cote=e.z.endsWith('G')?-1:1}
   if(e.p===a&&!wire){const n=armsLeft(a);G.conseil={t:t+1.75,s:!n?'Plus de bras : léger et vif, esquive, charge, joue des pieds':!bras?'Sur une jambe : tiens ta garde, laisse-le venir':e.z==='brasD'&&!a.armed?'Ramasse ton arme de la main gauche':''}}
   return}
  if(name==='act'&&e.p.mal10)e.p.mal10.pause=null
  if(name!=='tick')return
  if(G.conseil&&t>G.conseil.t){if(G.conseil.s&&a.hp>0&&!closing)say(G.conseil.s,1.9);G.conseil=null}
  if(G.suspens){if(t<G.suspens)closing=max(closing,.95);else{G.suspens=0;closing=final9.duree}}
  for(const p of fighters){
   const A=p.agonie;if(!A)continue
   if(A.phase==='attente'){
    if(!p.hp){p.agonie=null;continue}
    if(A.quoi==='assaut'){if(!p.k){A.phase='assaut';A.fin=t+G.assaut;A.t=0;A.annonce=0}}
    else if(!p.k&&!p.air||p.k==='hurt'&&p.u>.72||p.k==='fall'&&!p.air&&p.alt<=.001&&p.u>.5||p.k==='guard')tomber(p,p.k==='fall')
   }else if(A.phase==='assaut')charger10(p,e.d)
   else if(A.phase==='vit'){if(p.k!=='agonie'){p.agonie=null;continue}if(!closing)vivre(p,e.d);else A.t+=e.d}
   else{A.t+=e.d;A.res+=e.d*3.4;if(A.phase==='epargne'&&A.pose==='rampe'||A.tronc&&A.phase==='tronc'&&A.pose==='rampe')ramper(p,other(p),e.d);if(A.choc&&t>A.choc){A.choc=0;nuage(p,1);if(typeof poings26!=='object'||poings26.couvert(p,'torse')||!poings26.jouer('tombe',{x:p.x,z:p.z,gain:.7}))fight.clink?.(.7,'plaque');fight.remue?.('rebond',p,1)||foley(300,70,.2,.3)}}
  }
 })
 const tete10=(o,x,y,z)=>o.h.setFromEuler(e1.set(x,y,z)),regard=(p,q)=>clamp(angleDiff(angle(p,q),p.h),-.8,.8)
 const plie10=(o,i,x,z,av=-2.25)=>{const s=cote10(i);ici(o.P[i],s*(.24+x),.16,.27+z);vers(o.G[i],s*.28,-.3,-1);tourne(o.F[i],av,-s*.14,0)}
 function mainPlaie(p,o,i,k=1){
  const s=cote10(i),C=p.corps,autre=C&&C.perdu.has(i?'brasG':'brasD'),r=.014*sin(p.agonie.res);if(autre)duCorps(o.M[i],o,-s*.30,.34+r,-carrure(p).c*.62-.10);else duCorps(o.M[i],o,s*.10,.12+r,-carrure(p).v-.10);o.C[i].set(s*.9,-.55,-.1).applyQuaternion(o.q)
 }
 const poses10={
  plie(p,o,A){
   const r=sin(A.res),w=regard(p,other(p))*.5;repere(p,p.h);ici(o.b,0,.45+.010*r,.08);tourne(o.q,-.30-.05*r,0,.05*sin(A.t*5));o.k.copy(o.q);tete10(o,-.10,w,.06*sin(A.t*5))
   for(const i of [0,1]){const s=cote10(i);plie10(o,i,0,0);duCorps(o.M[i],o,s*.52,-.06+.02*r,-.20);o.C[i].set(s*.9,-.1,.5).applyQuaternion(o.q)}
  },
  genoux(p,o,A){
   const r=sin(A.res),q=other(p),w=regard(p,q)*.7,arme=p.armed,c=ease((A.bloc-.04)/.82),e=t-A.pareA,choc=e<1.2?Math.exp(-e*8)*(1+.5*sin(e*26)):0,las=(1-A.peur)*(1-c)*max(0,sin(A.t*1.15+A.graine))**3,m=p.gaucher?-1:1,av=p.legs[0].perdu?1:p.legs[1].perdu?0:p.gaucher?1:0,deux=p.legs[0].perdu||p.legs[1].perdu
   repere(p,p.h);ici(o.b,(deux?0:-.03*cote10(av))+.012*sin(A.res*.31),(deux?.445:.50)+.016*r-.035*las+.02*c-.10*choc,.07+.05*choc)
   tourne(o.q,mix(-.20-.06*r-.16*las-(arme?.05:0),-.05,c)+.20*choc,(deux?0:.10*cote10(av))*(1-c),.035*sin(A.res*.31)-.03*las);o.k.copy(o.q);if(!deux)tourne(o.k,-.05,0,0)
   tete10(o,mix(-.02-.06*r-.34*las,.16,c)-.22*choc,w,.05*las*cote10(av)+.03*sin(A.res*.4))
   for(const i of [0,1])if(deux||i!==av)plie10(o,i,0,.02);else{const s=cote10(i);ici(o.P[i],s*.27,.151,-.36);vers(o.G[i],s*.42,.75,-.6);tourne(o.F[i],0,-s*.16,0)}
   const i=p.gaucher?0:1,j=1-i;for(const k of [0,1]){if(p.hands[k].perdu)continue;if(k===(p.corps?.perdu.has('brasD')?0:1)&&!arme||p.corps?.perdu.has(k?'brasG':'brasD'))mainPlaie(p,o,k);else{duCorps(o.M[k],o,cote10(k)*.36,-.03+.012*r,-.38);o.C[k].set(cote10(k)*.9,-.2,.4).applyQuaternion(o.q)}}
   if(arme){canne(p,o,A);o.M[i].copy(A.garde);o.C[i].set(cote10(i)*.95,-.25,.3).applyQuaternion(o.q)}
   if(p.shield.visible){ici(o.M[0],-.60,.55+.014*r,-.20);o.C[0].set(-.9,-.3,.3).applyQuaternion(o.q)}else if(arme&&!p.hands[j].perdu){o.M[j].copy(A.garde).add(vers(v1,cote10(j)*.30,.95,.05).multiplyScalar(.085));o.C[j].set(cote10(j)*.95,-.25,.3).applyQuaternion(o.q)}
   if(c>0){if(A.avec==='ecu'){const G=ecus10[A.ou]||ecus10.face;ici(v1,G[0]-.05*choc,G[1]-.17*choc,G[2]+.10*choc);o.M[0].lerp(v1,c);v2.set(-.9,-.45,.1).applyQuaternion(o.q);o.C[0].lerp(v2,c)}
    else if(arme&&A.ou!=='bas'){const G=fers10[A.ou]||fers10.face;ici(v1,(G[0]-.03*choc)*m,G[1]-.15*choc,G[2]+.10*choc);o.M[i].lerp(v1,c);v2.set(cote10(i)*.9,-.45,.1).applyQuaternion(o.q);o.C[i].lerp(v2,c);A.sens.lerp(vers(v2,G[3]*m,G[4]-.25*choc,G[5]),c).normalize()
     if(!p.hands[j].perdu&&!p.shield.visible){v2.copy(v1).addScaledVector(A.sens,-.09);o.M[j].lerp(v2,c)}}}
  },
  supplie(p,o,A){
   const r=sin(A.res),x=A.peur,f=ease((x-.6)/.35),q=other(p),w=regard(p,q),tr=.012*sin(t*31)*(.4+x),s9=A.graine>4.5?1:-1,prie=max(0,sin(A.t*4.6))**1.5;repere(p,p.h)
   ici(o.b,tr,.475+.010*r-.03*f,.06+.07*f);tourne(o.q,-.06+.07*prie*(1-f)-.03*r+.30*f,.10*s9*f,.05*s9*f+tr);o.k.copy(o.q);tete10(o,.10+.10*prie*(1-f)-.12*f,w*.8+.55*s9*f,.12*s9*f+tr);for(const i of [0,1])plie10(o,i,.03*f,-.02)
   const ecu=p.shield.visible,un=armsLeft(p)<2
   for(const i of [0,1]){const s=cote10(i);if(p.hands[i].perdu)continue
    if(ecu&&i===0){duCorps(o.M[i],o,-.20+.08*f,.40+.26*f+tr,-.56);o.C[i].set(-.9,-.4,.2).applyQuaternion(o.q);continue}
    if(un||ecu)duCorps(v1,o,s*.10+.13*sin(A.t*4.2),.62+.05*prie,-.64);else duCorps(v1,o,s*.062,.50+.10*prie,-.62)
    duCorps(v2,o,s*.27,.84+(i?.07:0)+tr,-.56);o.M[i].copy(v1).lerp(v2,f);o.C[i].set(s*.95,-.5,.05).applyQuaternion(o.q)}
  },
  assis(p,o,A){
   const r=sin(A.res);repere(p,p.h);ici(o.b,0,.40,.26);tourne(o.q,.42-.05*r,0,.04);o.k.copy(o.q);tete10(o,-.30,regard(p,other(p)),0)
   for(const i of [0,1]){const s=cote10(i);ici(o.M[i],s*.56,.12,.74);o.C[i].set(s*.8,-.2,.9).applyQuaternion(o.q);ici(o.P[i],s*.29,.151,-.30-(i?.08:0));vers(o.G[i],s*.3,1,-.3);tourne(o.F[i],.15,-s*.3,0)}
  },
  quatre(p,o,A){
   const k=A.t*8.4,r=sin(k);repere(p,p.h);ici(o.b,.03*r,.50,.16);tourne(o.q,-.98,.05*r,.07*r);tourne(o.k,-.5,0,0);tete10(o,.42,.25*sin(k*.5),0)
   for(const i of [0,1]){const s=cote10(i),z=max(0,sin(k+i*PI));ici(o.M[i],s*.40,.12+.16*z,-.66-.10*z);o.C[i].set(s*.9,.1,.6).applyQuaternion(o.q);plie10(o,i,0,.10-.06*z,-1.9);o.P[i].y+=.05*z}
  },
  rampe(p,o,A,d){
   if(A.tronc)return tirer10(p,o,A,d);const Gp=carrure(p),y=tau*A.phi,sw=sin(y),haut=Gp.v+.02,leve=.27+(A.col||0),n=armsLeft(p),arr=max(0,sin(A.t*1.35+A.graine))**6;repere(p,p.h)
   ici(o.b,.05*sw,haut+.02*abs(sw),.10);tourne(o.q,-(PI/2-leve-.05*abs(sw)),.17*sw,.10*sw);o.k.copy(o.q);tete10(o,.44-.10*abs(sw),-.14*sw+(A.graine>4.5?1:-1)*.85*arr,.06*sw);redresser10(p,o,A,d)
   for(const i of [0,1]){
    const s=cote10(i),m=p.hands[i],u=((A.phi+i*.5)%1+1)%1,seul9=n<2?((A.phi*1.15)%1+1)%1:u,x=n<2?seul9:u;if(m.perdu)continue
    const sous=(A.sous??=[.05,.05])[i],sol=v=>{v.y=level(v.x,v.z)+.115+sous;return v};sol(ici(v1,s*.42,0,-.86))
    if(!A.pris[i]||x>=.5){v2.copy(A.pris[i]?A.main[i]:v1);const z=A.pris[i]?ease((x-.5)/.44):1;sol(o.M[i].copy(v2).lerp(v1,z)).y+=.19*sin(PI*z)*(A.pris[i]?1:0);if(x>.95||!A.pris[i]){A.main[i].copy(v1);A.pris[i]=true}}else sol(o.M[i].copy(A.main[i]))
    vers(o.C[i],s*.9,-.36+3*sous,.25)
   }
   for(const i of [0,1]){const s=cote10(i),z=sin(y+i*PI);ici(o.P[i],s*(.27+.05*max(0,z)),.17,.64-.16*max(0,z));vers(o.G[i],s*.9,-.35,-.3-.3*max(0,z));tourne(o.F[i],-1.75+.2*z,-s*.25,0)}
  },
  merci(p,o,A){
   const r=sin(A.res),k=ease((A.t%9)/.9),q=other(p);repere(p,p.h);ici(o.b,0,.45+.01*r,.08);tourne(o.q,-.40-.12*sin(A.t*1.6)*k,0,0);o.k.copy(o.q);tete10(o,-.34,regard(p,q)*.3,0);for(const i of [0,1])plie10(o,i,0,0)
   for(const i of [0,1]){const s=cote10(i);if(p.hands[i].perdu)continue;if(i===(p.hands[1].perdu?0:1)&&!(p.armed&&i===(p.gaucher?0:1)))duCorps(o.M[i],o,-s*.10,.30,-carrure(p).c-.10);else if(p.armed&&i===(p.gaucher?0:1)){canne(p,o,A);o.M[i].copy(A.garde)}else if(p.shield.visible&&i===0)ici(o.M[i],-.62,.55,-.16);else ici(o.M[i],s*.40,.13,-.62);o.C[i].set(s*.9,-.3,.2).applyQuaternion(o.q)}
  },
  ventre(p,o,A,d){
   const Gp=carrure(p),s9=A.graine>4.5?1:-1,e=t-(A.mort||-9),x=e<1?Math.exp(-e*5.5)*sin(e*15):0;repere(p,p.h);tete10(o,.34+.5*x,.95*s9,.10*s9);if(A.tronc){ici(o.b,0,0,.42);reposer10(p,o,A,d,0,.04*s9)}else{ici(o.b,0,Gp.v+.09*max(0,x),-.04);tourne(o.q,-(PI/2-.18-.22*x-(A.col||0)),0,.06*s9);redresser10(p,o,A,d)}o.k.copy(o.q)
   for(const i of [0,1]){const s=cote10(i),av=i===(s9>0?1:0);if(A.tronc){ici(o.M[i],s*(av?.44:.66),0,av?-.52:.02);o.M[i].y=level(o.M[i].x,o.M[i].z)+.115+(A.sous?.[i]??.05);vers(o.C[i],s*.9,-.42+3*(A.sous?.[i]??.05),.25)}else{ici(o.M[i],s*(av?.66:.80),.115,av?-1.02:-.30);o.C[i].set(s,.3,.3).applyQuaternion(o.q)}ici(o.P[i],s*.30,.17+.34*max(0,x)*(i?1:.7),.66-.10*max(0,x));vers(o.G[i],s*.7,-.5,-.2);tourne(o.F[i],-1.8,-s*.5,0)}
  },
  dos(p,o,A){
   const Gp=carrure(p),s9=A.graine>4.5?1:-1;repere(p,p.h);ici(o.b,0,Gp.d+.005,.30);tourne(o.q,bascule(p)+.02,0,.05*s9);o.k.copy(o.q);tete10(o,.05,.5*s9,.1*s9)
   for(const i of [0,1]){const s=cote10(i);ici(o.M[i],s*.95,.12,.50-(i?.15:0));o.C[i].set(s*.75,-.5,.6).applyQuaternion(o.q);ici(o.P[i],s*.31,.151,-.34-(i?.05:0));vers(o.G[i],s*.5,1,-.2);tourne(o.F[i],.35,-s*.5,0)}
  }}
 const dessous9=new Map(),dessousDe=g=>{
  let L=dessous9.get(g.uuid);if(L)return L;const P=g.attributes.position.array,S=new Set()
  for(let k=0;k<200;k++){const y=-1+.55*(k+.5)/200,r=sqrt(1-y*y),x=r*cos(k*2.4),z=r*sin(k*2.4);let m=-9,j=0;for(let i=0;i<P.length;i+=3){const e=P[i]*x+P[i+1]*y+P[i+2]*z;if(e>m){m=e;j=i}}S.add(j)}
  L=[...pointes(g),...[...S].map(i=>[P[i],P[i+1],P[i+2]])];if(dessous9.size>12)dessous9.clear();dessous9.set(g.uuid,L);return L}
 function reposer10(p,o,A,d,lacet=0,roulis=0){
  const L=p.tronc10?.pts||[],H=p.head.visible&&p.worn?.heaume?dessousDe(p.worn.heaume.m.geometry):[[0,-.44,0],[0,-.38,-.22],[0,-.38,.22]],c=cos(p.h),n=sin(p.h),pas=d==null?.35:d*2.6
  const pente=Math.atan(clamp((level(p.x-.55*n,p.z-.55*c)-level(p.x+.35*n,p.z+.35*c))/.9,-.6,.6)),devers=Math.atan(clamp((level(p.x+.35*c,p.z-.35*n)-level(p.x-.35*c,p.z+.35*n))/.7,-.5,.5));A.th??=.40
  const caler=()=>{
   tourne(o.q,-(PI/2-A.th-pente),lacet,roulis);if(devers)o.q.premultiply(q3.setFromAxisAngle(v1.set(-n,0,-c),-devers));let y=-9,e=-9
   for(const q of L){v1.fromArray(q).applyQuaternion(o.q);y=max(y,level(o.b.x+v1.x,o.b.z+v1.z)+.008-v1.y)}o.b.y=y
   for(const q of H){v2.fromArray(q).applyQuaternion(o.h);v1.set(v2.x,.943+v2.y,v2.z).applyQuaternion(o.q);e=max(e,level(o.b.x+v1.x,o.b.z+v1.z)+.012-y-v1.y)}return e}
  let e=caler();for(let k=0;k<(d==null?6:3)&&abs(e+.026)>.006;k++){const w=A.th;A.th=clamp(A.th+clamp((e+.026)/.74,-pas,pas),.10,.85);if(A.th===w)break;e=caler()}
 }
 G.reposer=reposer10
 function redresser10(p,o,A,d){
  if(!p.head.visible||!p.worn?.heaume)return;let e=-9;for(const q of pointes(p.worn.heaume.m.geometry)){v2.fromArray(q).applyQuaternion(o.h);v1.set(v2.x,.943+v2.y,v2.z).applyQuaternion(o.q);e=max(e,p.floor+.022-o.b.y-v1.y)}
  A.col=clamp((A.col||0)+clamp(e/.9,-.8*d,3*d),0,.34)
 }
 const dessous10=new Map(),appuis10=(p,i)=>{
  const G=p.suit.geometry,cle=G.uuid+i;let L=dessous10.get(cle);if(L)return L;const P=G.attributes.position,J=G.attributes.skinIndex,X=G.index,vu=new Set()
  L=['fist','fore','elbow'].map(n=>{const k=joints.indexOf(n+(i?'R':'L')),A=[];for(let a=0;a<X.count;a++){const v=X.getX(a);if(J.getX(v)===k&&!vu.has(v)){vu.add(v);A.push(P.getX(v),P.getY(v),P.getZ(v))}}return [k,A.length?pointes({uuid:cle+n,attributes:{position:new T.BufferAttribute(new Float32Array(A),3)}}):[]]})
  if(dessous10.size>24)dessous10.clear();dessous10.set(cle,L);return L}
 function appuyer10(p,A){
  A.sous??=[.05,.05];for(const i of [0,1]){
   const m=p.hands[i];if(m.perdu)continue;if(p.outfit!=='armure'||m.nu){A.sous[i]=.022;continue}let bas=9
   for(const [k,L] of appuis10(p,i)){m1.multiplyMatrices(p.suit.skeleton.bones[k].matrixWorld,p.suit.skeleton.boneInverses[k]);for(const q of L){v1.fromArray(q).applyMatrix4(m1);bas=min(bas,v1.y-level(v1.x,v1.z))}}
   A.bas10=bas;const x=((A.phi*(armsLeft(p)<2?1.15:1)+i*.5)%1+1)%1,pose=A.pose!=='rampe'||x<.5||x>.94;if(bas<.004||pose)A.sous[i]=clamp(A.sous[i]+(.009-bas)*.5,-.02,.14)
  }
 }
 function tirer10(p,o,A,d){
  const y=tau*A.phi,sw=sin(y),n=armsLeft(p);repere(p,p.h);ici(o.b,.02*sw,0,.42);tete10(o,.74-.08*abs(sw),-.16*sw,.05*sw);reposer10(p,o,A,d,.15*sw,.05*sw);o.k.copy(o.q)
  for(const i of [0,1]){
   const s=cote10(i);duCorps(o.P[i],o,s*.2,-.4,0);o.G[i].set(0,0,-1);o.F[i].copy(o.q);if(p.hands[i].perdu)continue
   const x=((A.phi*(n<2?1.15:1)+i*.5)%1+1)%1,sous=(A.sous??=[.05,.05])[i],sol=v=>{v.y=level(v.x,v.z)+.115+sous;return v};sol(ici(v1,s*.41,0,-.50))
   if(!A.pris[i]||x>=.5){v2.copy(A.pris[i]?A.main[i]:v1);const z=A.pris[i]?ease((x-.5)/.44):1;sol(o.M[i].copy(v2).lerp(v1,z)).y+=.15*sin(PI*z)*(A.pris[i]?1:0);if(x>.95||!A.pris[i]){A.main[i].copy(v1);A.pris[i]=true}}else sol(o.M[i].copy(A.main[i]))
   vers(o.C[i],s*.9,-.42+3*sous,.25)
  }
 }
 const nor10=V();function incliner10(p,o,part,mains){
  const c=cos(p.h),n=sin(p.h),av=(level(p.x-.6*n,p.z-.6*c)-level(p.x+.6*n,p.z+.6*c))/1.2,dr=(level(p.x+.4*c,p.z-.4*n)-level(p.x-.4*c,p.z+.4*n))/.8;if(abs(av)+abs(dr)<.02||abs(av)+abs(dr)>1.2)return
  q3.setFromUnitVectors(v1.set(0,1,0),nor10.set(av*n-dr*c,1,av*c+dr*n).normalize());if(part<1)q3.slerp(q2.identity(),1-part)
  const tour=v=>{v.x-=p.x;v.y-=p.floor;v.z-=p.z;v.applyQuaternion(q3);v.x+=p.x;v.y+=p.floor;v.z+=p.z};tour(o.b);for(let i=0;i<2;i++){if(!mains)tour(o.M[i]);tour(o.P[i]);o.C[i].applyQuaternion(q3);o.G[i].applyQuaternion(q3);o.F[i].premultiply(q3)}o.q.premultiply(q3);o.k.premultiply(q3)
 }
 empoigne.agonie=(p,o,s,d)=>{const A=p.agonie;(poses10[A?.pose]||poses10.genoux)(p,o,A,d);if(A&&!A.tronc)incliner10(p,o,/quatre|rampe|ventre|dos|assis/.test(A.pose)?1:.45,A.pose==='rampe')}
 G.poses=poses10
 const capeDos=[[.59,.128],[.36,.105],[.13,.085],[.04,.115],[-.08,.155],[-.20,.17],[-.29,.13],[-.34,-.02],[-1,-.12]],dosEn=(y,coupe)=>{if(coupe&&y<.2)return -9;for(let i=1;i<capeDos.length;i++){const a=capeDos[i-1],b=capeDos[i];if(y>=b[0])return mix(b[1],a[1],clamp((y-b[0])/(a[0]-b[0])))}return -.12}
 function coucher11(p,P,nx,ny){
  const A=p.agonie;if(!A||p.k!=='agonie')return;const C=p.cape;C.updateWorldMatrix(true,false);const m=C.matrixWorld.elements,k=ease((m[9]-.12)/.34),sol=p.floor+.028
  if(m[9]<-.15){for(let n=0;n<(nx+1)*(ny+1)*3;n+=3)P[n+2]=min(P[n+2],(sol-m[13]-m[1]*P[n]-m[5]*P[n+1])/m[9]);return}
  if(A.tronc){const n1=nx+1,jc=Math.round(.38*ny);for(let j=jc+1;j<=ny;j++)for(let i=0;i<=nx;i++){const n=(j*n1+i)*3,c=(jc*n1+i)*3,f=(j-jc)/(ny-jc);P[n]=P[c];P[n+1]=P[c+1]-.055*f;P[n+2]=P[c+2]+.004*f}}
  if(k<=0)return;const q=hypot(m[5],m[9])||1,gy=-m[5]/q,gz=-m[9]/q,R9=.43,mil=nx/2|0,n1=nx+1;let y=P[mil*3+1],z=min(P[mil*3+2],dosEn(.59)),y0=y
  for(let j=0;j<=ny;j++){
   const o=j*n1*3,l=j?max(A.tronc?.002:.02,abs(P[o+mil*3+1]-y0)):0;y0=P[o+mil*3+1];if(j){let Y=y+gy*l,Z=z+gz*l;for(let i=0;i<3;i++){const s=dosEn(.59+Y,A.tronc);if(Z<s){Z=s;const e=Z-z;Y=y-sqrt(max(l*l*.12,l*l-e*e))}}y=Y;z=Z}
   for(let i=0;i<=nx;i++){const n=o+i*3,x=P[n],u=i/nx*2-1,f=P[n+2]-P[o+mil*3+2];let Z=z-(R9-sqrt(max(.004,R9*R9-x*x)))*.86+clamp(f+.09*u*u,-.05,.05)*.55;const w=m[13]+m[1]*x+m[5]*y+m[9]*Z;if(w<sol)Z+=(sol-w)/m[9];P[n+1]=mix(P[n+1],y,k);P[n+2]=mix(P[n+2],Z,k)}
  }
 }
 for(const p of fighters)if(p.cape)p.cape.coucher=(P,nx,ny)=>coucher11(p,P,nx,ny)
 {const n0=fighter;fighter=function(...r){const p=n0(...r);if(p.cape)p.cape.coucher=(P,nx,ny)=>coucher11(p,P,nx,ny);return p}}
 const talon10=p=>{const g=p.weapons[p.weapon]?.children[0]?.geometry;if(!g?.attributes)return .3;if(!g.boundingBox)g.computeBoundingBox();return max(.12,g.boundingBox.max.z)}
 const pique10=p=>p.weapon==='spear',lame10=p=>p.weapon==='sword'||p.weapon==='sun'
 function canne(p,o,A){
  const l=allonge9[p.weapon]||1.3,g=A.garde??=V(),D=A.sens??=V(),m=p.gaucher?-1:1
  if(pique10(p)){const h=min(1.0,max(.7,talon10(p)));ici(g,.30*m,h,-.46);vers(D,.02*m,1,-.05);return}
  if(lame10(p)){ici(g,.05*m,.96+.02*sin(A.res),-.55);vers(D,-.03*m,-1,-.11);return}
  const y=min(.92,l*.72);ici(g,.03*m,y,-.50);const z=sqrt(max(.05,(l+.03)*(l+.03)-y*y));ici(v1,.02*m,0,-.50-z);v1.y=level(v1.x,v1.z)-.03;D.subVectors(v1,g).normalize()
 }
 function planter10(p,D,w=1){
  const m=p.hands[p.gaucher?0:1].hand;m.updateWorldMatrix(true,false);const fz=v1.copy(D).negate(),fx=v2.set(cos(p.h),0,-sin(p.h));fx.addScaledVector(fz,-fx.dot(fz)).normalize();const fy=v3.crossVectors(fz,fx);q1.setFromRotationMatrix(basis3.makeBasis(fx,fy,fz));q1.premultiply(m.getWorldQuaternion(q2).invert());p.sword.quaternion.slerp(q1,w)
 }
 empoigne.tenirA=(p,o)=>{
  const A=p.agonie;if(!A)return;p.root.updateMatrixWorld(true);if(A.tronc?A.pose!=='glisse':A.pose==='rampe')appuyer10(p,A);if(p.armed&&(A.pose==='genoux'||A.pose==='merci')&&A.sens)planter10(p,A.sens);else if(p.armed)aimSword(p,p.h-.4,.02,0,undefined,undefined,.05)
  if(p.shield.visible){const G=ecus10[A.ou]||ecus10.face,c=A.avec==='ecu'?ease((A.bloc-.04)/.82):0,f=A.flanc||0;repere(p,p.h);tourne(q3,mix(mix(-.10,G[3],c),.05,f),mix(mix(.62,G[4],c),1.46,f)+(A.tour||0),.05*(1-c)*(1-f));p.shield.quaternion.copy(q1.copy(o.q).invert().multiply(q3))}
 }
 {const a0=animate;animate=function(p,d){a0(p,d);const A=p.agonie;if(A?.sens&&p.k==='agonie'&&p.armed&&(A.pose==='genoux'||A.pose==='merci')&&p.sword.parent!==world)planter10(p,A.sens)}}
 const malDe=p=>p.mal10??={fin:0,cote:1,tient:0,appui:0,calme:0,garde:V(),sens:V(),pause:null,apres:0}
 const use10=p=>p.corps&&(p.corps.jambe||p.hp<=24&&!p.souffles&&bot)
 const pret10=p=>!R.software&&p.corps&&!p.light&&!(roam?.active&&p===a)&&p.outfit!==undefined&&!p.agonie
 {const c0=fight.corps;fight.corps=(p,d)=>{
  const o=c0?.(p,d);if(o&&p.agonie?.phase==='assaut'&&!R.software){const x=p.k?.45:1,y=sin(t*6.3);o.rx-=.17*x;o.tx+=.13*x+.03*y;o.rz+=.07*y*x;o.py-=.05*x+.015*abs(y);return o}
  if(!o||!pret10(p))return o;const m=p.mal10;if(!m&&!use10(p))return o;const M=malDe(p),q=other(p),libre=!p.k&&!p.guarding&&!p.air,k=min(1,d*9)
  M.tient=mix(M.tient,libre&&t<M.fin?ease((M.fin-t)/.6):0,k);M.calme=libre&&p.v<.14&&!aimOf(p)?M.calme+d:0
  const veut=p.armed&&use10(p)&&libre&&M.calme>(p===a?.75:.12)&&dist(p,q)>2.75&&(p===a||M.pause);M.appui=mix(M.appui,+!!veut,min(1,d*(veut?5:16)));if(M.appui<.004)M.appui=0
  if(M.tient>.01){const s=M.cote;o.rx-=.20*M.tient;o.rz-=s*.13*M.tient;o.ry+=s*.18*M.tient;o.py-=.05*M.tient;o.tx+=.10*M.tient;o.ty+=s*-.30*M.tient}
  if(M.appui>.01){const w=M.appui,r=sin(t*4.4);o.rx-=(.20+.03*r)*w;o.py-=.05*w;o.pz-=.03*w;o.tx+=(.05-.04*r)*w;o.rz+=.03*sin(t*1.3)*w}
  return o}}
 const aimOf=p=>p===a&&(!!aiming||!!stick&&controls().strength>.1)
 {const b0=fight.bras;fight.bras=(p,A,B)=>{
  b0?.(p,A,B);if(!pret10(p))return
  if(p.k==='loot'&&p.loot&&p.corps.perdu.has('brasD')){const w=ease(p.u/.43)-ease((p.u-.46)/.4);p.body.updateWorldMatrix(true,false);v1.set(p.loot.x,p.loot.floor+.2,p.loot.z);p.body.worldToLocal(v1);A.lerp(v1,w)}
  const M=p.mal10;if(!M)return
  if(M.tient>.01){const s=M.cote,H=s>0?A:B,r=.012*sin(t*5.2);H.lerp(v1.set(s*.34,.36+r,-.40),M.tient*.94)}
  if(M.appui>.01&&p.armed){
   const m=p.gaucher?-1:1,l=allonge9[p.weapon]||1.3,s=sin(p.h),c=cos(p.h),H=p.gaucher?A:B,O=p.gaucher?B:A,pique=pique10(p),av=pique?.44:.46,la=(pique?.30:.05)*m,y=pique?max(.8,talon10(p)):min(1.12,l*.80)
   M.garde.set(p.x-av*s+la*c,p.floor+y,p.z-av*c-la*s);if(pique)M.sens.set(-.05*s,1,-.05*c).normalize();else{const z=sqrt(max(.05,(l+.03)*(l+.03)-y*y)),x=p.x-(av+z)*s,Z=p.z-(av+z)*c;M.sens.set(x,level(x,Z)-.03,Z).sub(M.garde).normalize()}
   p.body.updateWorldMatrix(true,false);v1.copy(M.garde);p.body.worldToLocal(v1);H.lerp(v1,M.appui);if(!p.shield.visible&&!p.hands[p.gaucher?1:0].perdu)O.lerp(v2.copy(v1).add(v3.set(-.05*m,.075,0)),M.appui)
  }}}
 {const l0=fight.lame;fight.lame=(p,d)=>{l0?.(p,d);const M=p.mal10;if(M?.appui>.01&&p.armed&&pret10(p)&&p.sword.visible)planter10(p,M.sens,M.appui)}}
 {const p0=fight.pas;fight.pas=(p,q,L,h,d)=>{
  if(G.on&&!R.software&&p!==a&&bot&&!wire&&use10(p)&&p.armed&&!p.agonie&&!p.carry&&!p.guarding&&q.k!=='fall'){
   const M=malDe(p),menace=L<2.7||q.k==='hit'||q.k==='rush'||q.carry
   if(M.pause){if(menace||t>M.pause){M.pause=null;M.apres=t+alea10(5,9);p.wait=min(p.wait,.3)}else{p.pas??={v:0,h:0};p.pas.v=0;p.pas.h=h;p.wait=max(p.wait,.25);p.tenue=min(1,p.tenue+d*.22);return true}}
   else if(!menace&&L>3.1&&t>(M.apres||0)&&!p.repli?.k?.startsWith?.('cherche')){M.pause=t+alea10(1.7,2.9);p.pas??={v:0,h:0};p.pas.v=0;p.pas.h=h;return true}
  }
  return p0?.(p,q,L,h,d)}}
}
//@@ tronc.js
'use strict'
const tronc10={on:true,y:.205,repos:3,tours:9,bas:null,pret:null}
if(!R.software&&saignee.trancher){
 const B=tronc10,{repere,ici,vers,tourne,duCorps,cote9:cote10,pointes}=empoigne.outils,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler(),m1=new T.Matrix4(),m2=new T.Matrix4(),jambes10=['thighL','thighR','kneeL','kneeR','shinL','shinR','footL','footR']
 lourds10.bas=[15,2.6]
 B.merite=p=>{const f=p.fatal10,c=p.corps;return !!(B.on&&B.tours>=B.repos&&gore&&saignee.on&&bot&&!wire&&!fight.melee&&!roam?.active&&p.chair&&c&&f&&f.t===t&&f.kind==='hit'&&f.q.armed&&blades.has(f.weapon)&&(f.geste==='revers'||f.weapon==='axe'&&f.geste==='appuye')&&c.fer.torse<=0&&c.coups.torse>=2&&!p.air&&!p.sol&&!p.sous&&!p.monte)}
 agonie.net=B.merite
 const moities=new Map()
 function* decouper(p){
  const lod=+p.light||0,suit=p.outfit==='armure',cle=(suit?p.suit.geometry.uuid:'nu')+'/'+p.skinMat.color.getHex()+lod;let o=moities.get(cle);if(o){moities.delete(cle);moities.set(cle,o);return o}
  const T9=chair('torse',lod),haut=saignee.trancher(T9,B.y,-1);yield;const bas=saignee.trancher(T9,B.y,1);yield;const L=haut.bord,peau=p.skinMat.color.getHex(),coupe=(cle,bord,z)=>saignee.coupe(haut.moyen,peau,{cle:cle+peau,bord,n:44,faisceaux:9,os:[[0,.62*haut.moyen*z,.27]]})
  o={haut:haut.g,bas:bas.g,capBas:coupe('tb',L,1)};yield;o.capHaut=coupe('th',a=>L(PI-a),-1);yield;if(!suit&&p.corps9){const Q=bas.g.attributes.position,X=bas.g.index.array,F=[];for(let i=0;i<X.length;i+=3)if(max(Q.getY(X[i]),Q.getY(X[i+1]),Q.getY(X[i+2]))>.12)F.push(X[i],X[i+1],X[i+2]);bas.g.setIndex(F)}
  if(suit){const g=pieceOf(p.suit,['body']).g;yield;if(g.index?.count){o.ceintHaut=saignee.trancher(g,B.y,-1).g;yield;o.ceintBas=saignee.trancher(g,B.y,1).g;yield}}
  {const P=o.haut.attributes.position,X=o.haut.index,L9=[],vu=new Set();for(let i=0;i<X.count;i++){const k=X.getX(i);if(vu.has(k))continue;vu.add(k);if(P.getY(k)<B.y+.006)L9.push([P.getX(k),P.getY(k),P.getZ(k)])}o.pts=[...L9,...pointes({uuid:o.haut.uuid,attributes:{position:P}})]}
  while(moities.size>6)moities.delete(moities.keys().next().value);moities.set(cle,o);return o
 }
 const tailler=p=>{const k=decouper(p);let r;while(!(r=k.next()).done);return r.value}
 B.tailler=tailler;B.decouper=decouper
 function fendre(p,h,s,couche=false){
  B.tours=0;const o=tailler(p),t0=p.shorts.children;if(p.armed)fight.unhand?.(p,h+.9*s,2.6);if(hasShield(p)){p.ecu=false;signal('shield',{p,h:h-.9*s})}
  p.root.updateMatrixWorld(true);const G9=new T.Group(),inv=m1.copy(p.body.matrixWorld).invert().clone();p.body.matrixWorld.decompose(G9.position,G9.quaternion,v1);world.add(G9)
  const P=[],poser=(g,mat,M,large=9)=>{const m=new T.Mesh(g,mat);if(M)M.decompose(m.position,m.quaternion,m.scale);m.castShadow=true;G9.add(m);const A=g.attributes.position;m.updateMatrix();for(let i=0;i<A.count;i+=3){v1.fromBufferAttribute(A,i).applyMatrix4(m.matrix);if(hypot(v1.x,v1.z)<large)P.push(v1.x,v1.y,v1.z)}return m},de=m=>m2.multiplyMatrices(inv,m.matrixWorld)
  const qB=new T.Quaternion(),haut9=V(0,1,0).applyQuaternion(q1.copy(G9.quaternion).invert()),pli=Math.acos(clamp(haut9.y,-1,1));if(pli>.16&&!couche)qB.slerp(q2.setFromUnitVectors(v1.set(0,1,0),haut9),1-.16/pli);const mB=new T.Matrix4().makeRotationFromQuaternion(qB),bas9=M=>M?new T.Matrix4().multiplyMatrices(mB,M):mB
  if(p.outfit==='armure'){if(o.ceintBas)poser(o.ceintBas,p.hard,bas9(),.45);
  if(p.outfit==='armure')for(const n of jambes10){const i=joints.indexOf(n),E=p.suit.skeleton?.boneInverses[i].elements;if(E&&E[0]===0)continue;const g=pieceOf(p.suit,[n]).g;if(g.index?.count)poser(g,p.hard,de(p.bones[i]))}}
  poser(o.bas,p.skinMat,bas9());if(p.corps9)for(const [g,mat] of corpsNu.statue(p,inv,mB))poser(g,mat)
  else{for(const m of [t0[1],p.bare])if(m?.visible&&(m===p.bare||p.shorts.visible))poser(m.geometry,m.material,bas9(de(m)));for(const l of p.legs)for(const m of l.skin)if(m.visible)poser(m.geometry,m.material,de(m))}
  for(const l of p.legs)if(l.cap?.visible)l.cap.traverse(m=>{if(m.isMesh)poser(m.geometry,m.material,de(m))})
  const cb=poser(o.capBas,saignee.matiereCoupe,bas9(m2.makeTranslation(0,B.y,0)))
  for(const n of ['body',...jambes10])setJoint(p,n,null);for(const l of p.legs){l.skin.forEach(m=>{m.visible=false});if(l.cap)l.cap.visible=false}t0[1].visible=p.bare.visible=false;p.shorts.visible=t0[0].visible=true
  const T8={entier:t0[0].geometry,L:[],pts:o.pts};t0[0].geometry=o.haut;const ajoute=(g,mat)=>{const m=new T.Mesh(g,mat);m.castShadow=true;p.body.add(m);T8.L.push(m);return m};if(o.ceintHaut)ajoute(o.ceintHaut,p.hard);const ch=ajoute(o.capHaut,saignee.matiereCoupe);ch.position.y=B.y;ch.rotation.x=PI;p.tronc10=T8;corpsNu.torse?.(p)
  const g0=new T.BufferGeometry();g0.setAttribute('position',new T.Float32BufferAttribute(P,3));g0.computeBoundingBox();const c=g0.boundingBox.getCenter(V());g0.translate(-c.x,-c.y,-c.z);const fant=new T.Mesh(g0,saignee.matiereCoupe);fant.visible=false;for(const m of G9.children)m.position.sub(c);G9.children.unshift(fant);fant.parent=G9;G9.position.add(v2.copy(c).applyQuaternion(G9.quaternion))
  return {G9,cb,ch,haut9,g0,c}
 }
 B.fendre=fendre
 function ceder(p,h){
  const q=p.fatal10.q,s=q.cote||(q.second?-1:1);p.k='';const {G9,cb,ch,haut9,g0,c}=fendre(p,h,s)
  const pied=V(p.x,p.floor,p.z);B.bas={g:G9,p,ne:t,pied,ecart:G9.position.clone().sub(pied),q:G9.quaternion.clone(),h,s,haut:c.y,t:0,corps:p.h,droit:haut9.clone(),pts:pointes(g0)}
  for(let i=0;i<3;i++){const a9=h+i*tau/3+.6;saignee.ouvrir({p,noeud:cb,y:.03,quoi:'tronc',leve:1.5,force:i?1.15:1.4,dehors:[sin(a9)*(i?.42:.12),cos(a9)*(i?.42:.12)],fixe:true})}
  saignee.ouvrir({p,noeud:ch,y:.03,quoi:'bout',leve:.05,force:1.1});saignee.gicler(p.x,p.floor+.95,p.z,h+PI/2*s,{n:26,v:4.2,ouvert:1.2,haut:2.4,taille:.036})
  Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,done:true,whoosh:true,geste:null,held:0,guarding:false,balance:0,wobble:0,wobbleSpeed:0,vy:0});other(p).score++
  const cap=angle(p,q)+PI*.62*s;p.agonie={quoi:'tronc',tronc:true,phase:'tronc',pose:'glisse',i:0,passe:.12,ne:t,t:0,graine:Math.random()*9,peur:0,patience:0,phi:.1,res:0,cap,vers:2,main:[V(),V()],pris:[false,false],trace:0,trainee:0,L:[],glisse:{h,s,x:p.x,z:p.z,h0:p.h,h1:p.h+angleDiff(cap,p.h)}}
  agonie.clore(armsLeft(p)?3.9:2.6);say('Coupé en deux !',1.7);hitStop=max(hitStop,.12);if(typeof suspend==='function')suspend(.7,.3);cheer(1.6);if(typeof tribunes==='object'){tribunes.beau?.(q,1.6);tribunes.lancerOla?.()}
  foley(2600,300,.34,.34);foley(900,110,.3,.34);tone(210,48,.5,'triangle',.2);signal('tronc',{p,q})
 }
 {const t0=tumble;tumble=function(p,h,power){if(!p.hp&&B.merite(p))return ceder(p,h);return t0(p,h,power)}}
 agonie.poses.glisse=(p,o,A,d)=>{
  const u=clamp(A.t/.62),k=ease(u),s=A.glisse.s;repere(p,p.h);o.h.setFromEuler(e1.set(.40*k-.2*sin(PI*u),.3*s*sin(PI*u),0));ici(o.b,0,0,.05+.37*k);agonie.reposer(p,o,A,null);const y1=o.b.y-p.floor;q2.copy(o.q)
  o.b.y=p.floor+mix(.70,y1,u*u*u)+.10*sin(PI*min(1,u*1.3))*(1-u);tourne(q1,0,0,-.42*s*sin(PI*u));o.q.copy(q1).slerp(q2,k**1.4);o.k.copy(o.q)
  for(const i of [0,1]){const f=cote10(i);duCorps(v1,o,f*(.70+.12*sin(A.t*23+i)),.62+.22*sin(A.t*19+i*2),-.34);ici(v2,f*.42,.115,-.40);o.M[i].copy(v1).lerp(v2,ease((u-.5)/.5));vers(o.C[i],f*.9,-.35,.25);duCorps(o.P[i],o,f*.2,-.4,0);o.G[i].set(0,0,-1);o.F[i].copy(o.q)}
 }
 function basculer11(J,d){
  const g=J.g;if(!J.pivot){
   const a9=J.corps+.1*J.s,x=-sin(a9),z=-cos(a9),A=g.children[0].geometry.attributes.position;let r=0;for(let i=0;i<A.count;i++){v1.fromBufferAttribute(A,i).applyQuaternion(g.quaternion).add(g.position);if(v1.y<J.pied.y+.05)r=max(r,(v1.x-g.position.x)*x+(v1.z-g.position.z)*z)}
   Object.assign(J,{pivot:V(g.position.x+x*r,J.pied.y,g.position.z+z*r),axe:V(z,0,-x),a:0,va:.6,q1:g.quaternion.clone(),p1:g.position.clone()})}
  J.va+=13*sin(J.a+.07)*d;J.a+=J.va*d;q1.setFromAxisAngle(J.axe,J.a);g.position.copy(J.p1).sub(J.pivot).applyQuaternion(q1).add(J.pivot);g.quaternion.copy(J.q1).premultiply(q1)
  let y=0;for(const q of J.pts){v1.fromArray(q).applyQuaternion(g.quaternion).add(g.position);y=max(y,level(v1.x,v1.z)-v1.y)}g.position.y+=y;if(J.a<1.1&&(y<.03||J.a<.6))return
  v2.copy(J.axe).multiplyScalar(J.va).cross(v1.copy(g.position).sub(J.pivot));const o=toss(g,[.4,.45,.3],g.position.clone(),g.quaternion,[v2.x,v2.y,v2.z],{owner:J.p,kind:'membre',spin:0,quoi:'bas'});o.w.copy(J.axe).multiplyScalar(J.va);o.droit10=J.droit;B.bas=null
 }
 listeners.push((name,e)=>{
  if(name==='tick'){
   const J=B.bas;if(J){
    J.t+=e.d;const w=J.t<.95?.028*J.t*sin(J.t*15)+.05*ease((J.t-.45)/.5)*J.s:0;if(J.t<.95){q1.setFromAxisAngle(v1.set(cos(J.h),0,-sin(J.h)),-w);q2.setFromAxisAngle(v1.set(sin(J.h),0,cos(J.h)),w*J.s*.8);q1.multiply(q2);J.g.position.copy(J.ecart).applyQuaternion(q1).add(J.pied);J.g.quaternion.copy(J.q).premultiply(q1)}
    else basculer11(J,e.d)}
   for(const p of fighters){const A=p.agonie;if(!A?.tronc)continue
    if(A.pose==='glisse'){const u=clamp(A.t/.62),g=A.glisse,l=1.12*ease(u),w=g.h+PI/2*g.s*-1,x=g.x-sin(w)*l,z=g.z-cos(w)*l;if(hypot(x,z)<radius-.4&&abs(level(x,z)-p.floor)<.08){p.x=x;p.z=z}p.h=mix(g.h0,g.h1,u);if(u===1){fumees.poussiere?.(p.x,p.floor,p.z,{n:8,v:1.6,taille:.34,force:.5,haut:.5});foley(300,70,.24,.34);tone(92,40,.24,'triangle',.2);A.i++;A.t=0;if(armsLeft(p)){A.pose='rampe';A.passe=.3}else{A.pose='ventre';A.phase='mort'}}}
    else if(A.pose==='rampe'&&A.t>3){A.pose='ventre';A.phase='mort';A.passe=.55;A.i++;foley(260,80,.2,.2)}}
  }
  else if(name==='cut'&&e.z==='torse'&&e.n===2&&e.p.corps?.fer.torse<=0){B.pret=e.p;if(e.p===b&&bot&&!wire&&!e.p.souffles&&gore&&B.tours>=B.repos&&!fight.melee&&blades.has(a.weapon))say('Il ne tient plus · un revers le trancherait',1.6)}
  else if(name==='draw'&&B.pret&&!a.k){const p=B.pret;B.pret=null;if(p.chair)tailler(p)}
  if(name==='round')B.tours++
  if(name==='mend'||name==='round'||name==='town'||name==='gore'&&!e.on){for(const p of name==='mend'?[e.p]:fighters)rendre(p);if(B.bas&&(name!=='mend'||B.bas.p===e.p)){world.remove(B.bas.g);B.bas=null}}
 })
 function rendre(p){
  const T8=p.tronc10;if(!T8)return;for(const m of T8.L)m.removeFromParent();p.shorts.children[0].geometry=T8.entier;p.tronc10=null;corpsNu.torse?.(p)
  if(p.agonie?.tronc){p.agonie.tronc=false;p.agonie.phase='mort';p.agonie.pose='ventre';p.agonie.i++;setJoint(p,'body',identity);for(const l of p.legs){const z=l.f<0?'jambeG':'jambeD';if(p.outfit==='armure'&&p.corps.fer[z]>0)for(const n of zoneJoints(z))setJoint(p,n,identity);else l.skin.forEach(m=>{m.visible=true})}if(p.outfit!=='armure'){p.bare.visible=p.outfit==='nu';p.shorts.children[1].visible=p.outfit==='short'}for(const z of p.corps.perdu)dressLimb(p,z)}
 }
}
//@@ meurtri.js
'use strict'
const meurtri={on:true,max:16,bras:.34}
if(!R.software){
 const M=meurtri,NM=M.max,v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),noms10=['torse','epaule','bras','avant','coude','poing','cuisse','mollet','genou','pied'],alea10=(a,b)=>a+(b-a)*Math.random()
 const numero=(nom,gauche)=>{const i=noms10.indexOf(nom);return i<1?0:i*2-(gauche?1:0)},long10=nom=>['bras','avant','cuisse','mollet'].includes(nom)
 const marquer10=(g,n)=>{if(g&&!g.attributes.part10)g.setAttribute('part10',new T.BufferAttribute(new Float32Array(g.attributes.position.count).fill(n),1));return g}
 {const c0=chair;chair=function(nom,lod,gauche){return marquer10(c0(nom,lod,gauche),numero(nom,gauche))}}
 const TT={value:0},GG={value:gore?1:0}
 const vert10=`attribute float part10;varying vec3 vPe10;varying float vIe10,vRo10;uniform vec4 imp10,souf10;`
 const frag10=`varying vec3 vPe10;varying float vIe10,vRo10;uniform vec4 mA10[${NM}],mB10[${NM}],mC10[${NM}],eM10,eN10;uniform int nM10;uniform float tM10,gM10;float hP10=0.,luit10=0.,sec10=0.;${saignee.glsl||'uniform vec4 filets10[8];uniform vec2 eclat10;float brun10(vec3 p){return .5;}vec2 couler10(float a,vec3 b){return vec2(0.);}'}`
 const teint10=`{
  vec3 P=vPe10,base=diffuseColor.rgb,c=base;float id=floor(vIe10+.5),clair=smoothstep(.05,.26,dot(base,vec3(.3,.6,.1))),n1=.5,n2=.5,n3=.5,px=length(fwidth(P));
  if(nM10>0||eM10.x+eM10.z+eM10.w>.03){n1=brun10(P*26.+7.);n2=brun10(P*78.);n3=brun10(P*8.5+3.);} // une peau neuve ne coûte presque rien
  #ifdef USE_SKINNING
  float mb10=max(smoothstep(.34,.52,abs(P.x)),smoothstep(.02,-.16,P.y)); // du tronc (0) aux membres (1), sans marche à la couture
  #else
  float mb10=id<.5?0.:1.;if(id>=11.&&id<=14.||id>=3.&&id<=6.)n3=brun10(P*vec3(8.5,5.,8.5)+id);
  #endif
  // La terre : devant, derrière, et d'abord là où ça frotte.
  {float av=smoothstep(.10,-.12,P.z),te=mix(mix(eM10.w,eM10.z,av),max(eM10.z,eM10.w)*.8,mb10),k=smoothstep(1.-te*.80,1.12-te*.45,n3*.62+n1*.30+n2*.16);if(te>.02){vec3 b=mix(vec3(.40,.25,.13),vec3(.16,.085,.040),clair)*(.75+.5*n2);c=mix(c,b,k*.80);sec10=k*.8;hP10+=k*.0012*n2;}}
  // Les côtes, sous la peau tirée.
  if(id<.5&&eM10.y>.01){float x=abs(P.x),m=smoothstep(.09,.17,x)*(1.-smoothstep(.24,.33,x))*smoothstep(.19,.26,P.y)*(1.-smoothstep(.43,.50,P.y))*(1.-.45*smoothstep(-.02,.16,P.z)),r=sin((P.y+.26*x-.10*P.z)*108.);hP10+=.0036*eM10.y*m*r;c*=1.-eM10.y*m*(.10+.13*smoothstep(.1,-.9,r));float s=exp(-P.x*P.x/.0007)*smoothstep(.10,.2,P.y)*(1.-smoothstep(.42,.55,P.y))*smoothstep(.0,-.1,P.z);hP10-=.0022*eM10.y*s;}
  // L'axe d'un membre : le sang y descend de l'attache vers le bout.
  #ifdef USE_SKINNING
  float co10=mod(id,2.)<.5?1.:-1.;vec3 O10=id<10.?vec3(co10*.435,.47,0.):vec3(co10*.222,.025,0.),D10=id<10.?vec3(co10*.6428,-.766,0.):vec3(0.,-1.,0.);
  #else
  vec3 O10=vec3(0.),D10=id<.5?vec3(0.,-1.,0.):vec3(0.,1.,0.);
  #endif
  vec3 E10=cross(vec3(0.,0.,1.),D10);
  for(int i=0;i<${NM};i++){
   if(i>=nM10)break;vec4 A=mA10[i];if(abs(A.w-id)>.4&&dot(P-A.xyz,P-A.xyz)>.045)continue;
   vec4 B=mB10[i],C=mC10[i];float age=tM10-C.w,k=floor(B.w*.25+.01),dg=B.w-4.*k,g=fract(sin(dot(A.xyz,vec3(127.1,311.7,74.7)))*4375.85);vec3 r=P-A.xyz;
   vec3 rouge=mix(base*vec3(1.05,.46,.40)+vec3(.085,.002,.002),base*vec3(1.02,.42,.38)+vec3(.13,.008,.010),clair);
   if(k<.5){
    float R=B.x,q=length(r)/R;if(q<1.7){
     float e=q+.55*(n3-.5)+.24*(n1-.5),m=smoothstep(1.02,.42,e),mur=smoothstep(4.,10.,age),vieux=smoothstep(20.,42.,age);
     vec3 violet=mix(base*vec3(.52,.27,.72)+vec3(.018,.0,.034),base*vec3(.50,.22,.52)+vec3(.012,.0,.055),clair),noyau=mix(base*vec3(.24,.12,.30)+vec3(.003,.0,.010),base*vec3(.22,.10,.26)+vec3(.006,.0,.022),clair),jaune=mix(base*vec3(1.12,1.0,.34)+vec3(.012,.014,.0),base*vec3(.86,.78,.26),clair);
     float h=smoothstep(1.50,1.02,e)*smoothstep(.50,.98,e)*max(vieux,.35*mur)*(.45+.2*dg);c=mix(c,jaune,clamp(h,0.,.85));
     vec3 t=mix(rouge,violet,mur*(.72+.28*n1));t=mix(t,noyau,smoothstep(.62,.12,e)*mur*clamp(dg-.6,0.,1.4)*.62);
     c=mix(c,t,m*(.60+.13*dg));c=mix(c,rouge*.62,m*(1.-mur)*smoothstep(.62,.80,n2)*.55); // des piqûres rouges sous la peau, au début
     float d=max(0.,1.-q*q);hP10+=.0028*dg*d*d*(1.-.6*vieux);luit10=max(luit10,.22*m*(1.-vieux));}
    continue;
   }
   float l=length(B.xyz);vec3 d=B.xyz/l,N=cross(d,C.xyz);float u=dot(r,d)/l,v=dot(r,C.xyz),w=dot(r,N);
   if(k<1.5){
    if(gM10<.5){ // une bande de toile à la place
     float a=abs(v+.004*sin(u*7.+g*9.)),b=smoothstep(.031+px,.031,a)*(id<.5?smoothstep(1.35,1.30,abs(u))*step(-.16,w):1.);if(b>0.){float f=.5+.5*sin((v+u*l*.35)*900.),e=smoothstep(.019,.031,a);c=mix(c,vec3(.74,.67,.52)*(.82+.14*f+.10*n1)*(1.-.30*e),b);hP10=mix(hP10,.0045*(1.-e*e)+.0006*f,b);sec10=max(sec10,b);luit10*=1.-b;}continue;}
    if(abs(u)<1.12&&abs(v)<.11&&w>-.17){
     float s=v+.0045*sin(u*7.+g*20.)+.0036*(n1-.5),f=max(0.,1.-u*u),W=(dg<1.5?.0036:dg<2.5?.0088:.0135)*pow(f,.46)*(.80+.42*n1)*smoothstep(0.,.10,age),a=abs(s),p=max(px*.75,.0008),croute=smoothstep(24.,44.,age)*(dg<2.5?1.:.6);
     float plaie=smoothstep(W+p,W-p,a)*step(.0001,W),fond=smoothstep(W*.62,0.,a),levre=smoothstep(W*2.6+.004,W*1.05,a)*(1.-plaie)*smoothstep(0.,.25,f),feu=exp(-a*a/(.00022+.00042*dg))*smoothstep(0.,.5,f);
     c=mix(c,rouge,feu*(.42+.12*dg)*(1.-.35*croute));c=mix(c,mix(base*1.22+vec3(.09,.016,.014),base*1.08+vec3(.10,.0,.0),clair),levre*.62*(1.-croute));
     vec3 chairs=mix(vec3(.46,.022,.026),vec3(.085,.0,.004),fond),seche=vec3(.082,.018,.010)*(.55+.9*n2);c=mix(c,mix(chairs,seche,croute),plaie);
     hP10+=(levre*.0019*dg-fond*plaie*.0050*dg*.5)*(1.-croute)+plaie*croute*(.0025+.0022*n2);luit10=max(luit10*(1.-plaie*croute),plaie*(1.-croute)*.95);sec10=max(sec10*(1.-plaie),plaie*croute*.6);
    }
    // Ce qui en coule : deux ou trois filets qui descendent, puis sèchent.
    if(dg>1.5&&w>-.24)for(int j=0;j<3;j++){float jj=float(j),z=fract(g*(17.+jj*31.7)+jj*.37),uj=(jj-1.)*.52+.34*(z-.5);vec3 S=A.xyz+d*l*uj;float s=dot(P-S,D10);if(s<-.004||abs(A.w-id)>.4)continue;
     float L=(.05+.13*z+.05*dg)*(dg-1.)*.8*(1.-exp(-max(0.,age-.25-jj*.6)*.42));if(s>L+.012)continue;float px10=dot(P-O10,E10),da=atan(px10,-P.z)-atan(dot(S-O10,E10),-S.z);da-=6.2831853*floor(da/6.2831853+.5);
     float dx=length(vec2(px10,P.z))*da+.007*sin(s*27.+g*40.)-.007*sin(g*40.)+.003*sin(s*66.+z*30.),W=(.0038+.0030*z)*(1.+.22*sin(s*41.+z*9.))*mix(1.25,.9,clamp(s/.05,0.,1.)),b=s-L;W+=.0032*exp(-b*b*9000.);if(b>0.)W*=sqrt(max(0.,1.-b*b*7500.));
     float q=1.-abs(dx)/max(W,.0004);if(q>0.){float t=smoothstep(0.,.30,q),vx=smoothstep(34.,60.,age);c=mix(c,mix(mix(vec3(.36,.008,.012),vec3(.18,.0,.004),sqrt(q)),vec3(.085,.016,.010),vx*.8),t);hP10+=.0030*sqrt(q)*(1.-.7*vx);luit10=max(luit10,t*(1.-vx));}}
    continue;
   }
   // Des éraflures : des traits serrés, rosés, quelques points de sang ; elles croûtent vite.
   if(abs(u)<1.15&&abs(v)<.12&&w>-.17){
    float R=.034+.012*dg,m=smoothstep(1.05,.55,length(vec2(u*(1.+.3*n3),v/R))+.5*(n3-.5)),s=sin(v*430.+n3*9.+u*2.),t=smoothstep(.35,.95,s)*smoothstep(.30,.62,brun10(vec3(u*l*22.,v*260.,g*30.))),cr=smoothstep(12.,30.,age);
    c=mix(c,rouge,m*.45*(1.-.5*cr));c=mix(c,mix(vec3(.34,.030,.026),vec3(.10,.030,.018),cr),m*t*.80);c=mix(c,vec3(.36,.012,.014),m*smoothstep(.74,.84,n2)*.75*(1.-cr));hP10-=.0011*m*t*(1.-1.8*cr);sec10=max(sec10,m*.35*cr);
   }
  }
  // Le sang du moignon passe aussi sur le torse nu.
  if(id<.5){vec2 k=couler10(0.,P);if(eclat10.x+eclat10.y>.01){float z=(P.x<0.?eclat10.x:eclat10.y)*smoothstep(.16,.34,abs(P.x))*smoothstep(.16,.40,P.y);if(z>.01){float n=brun10(P*9.+3.)*.55+n1*.3+n2*.15,l=.78-.34*z,q=smoothstep(l,l+.02,n);k=max(k,vec2(q,q*smoothstep(l,l+.14,n)*.8));}}if(k.x>.003){c=mix(c,mix(vec3(.38,.007,.012),vec3(.20,.001,.005),k.y),k.x);hP10+=.004*k.y*k.x;luit10=max(luit10,k.x);sec10*=1.-k.x;}}
  // La sueur : un film qui brille, et des perles.
  if(eM10.x>.02){float f=eM10.x*(1.-sec10);luit10=max(luit10,f*.42*(.55+.65*n3));if(px<.0042&&f>.18){vec3 G=P*60.,I=floor(G),F=fract(G)-.5;float z=fract(sin(dot(I,vec3(12.99,78.23,37.72)))*4375.5);if(z<f*.42){vec3 o=vec3(fract(z*97.),fract(z*57.),fract(z*31.))-.5;float b=1.-length(F-o*.45)/(.20+.22*fract(z*13.));if(b>0.){hP10+=.0016*sqrt(b);luit10=max(luit10,.95*smoothstep(0.,.2,b));c*=1.-.10*smoothstep(.5,0.,b);}}}}
  diffuseColor.rgb=c;
 }`
 const relief10=`{float px=length(fwidth(vPe10)),k=smoothstep(.0075,.0022,px);if(k>0.){vec2 dh=vec2(dFdx(hP10),dFdy(hP10))*k;vec3 qx=dFdx(-vViewPosition),qy=dFdy(-vViewPosition),r1=cross(qy,normal),r2=cross(normal,qx);float det=dot(qx,r1);vec3 n9=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));normal=dot(n9,n9)>.5?n9:normal;}}`
 function matiere10(couleur){
  const m=new T.MeshPhongMaterial({color:couleur,vertexColors:true,specular:0}),F={A:Array.from({length:NM},()=>new T.Vector4(0,0,0,-9)),B:Array.from({length:NM},()=>new T.Vector4()),C:Array.from({length:NM},()=>new T.Vector4(0,0,0,-99)),n:{value:0},etat:{value:new T.Vector4(0,0,0,0)},etat2:{value:new T.Vector4(0,0,0,0)},imp:{value:new T.Vector4(0,0,0,0)},souf:{value:new T.Vector4(0,0,-9,0)},filets:null}
  m.userData.peau=true;m.userData.fiche10=F;m.customProgramCacheKey=()=>'peau10'
  m.onBeforeCompile=s=>{
   const f=F.filets||{value:Array.from({length:8},()=>new T.Vector4()),eclat:{value:new T.Vector2()}};Object.assign(s.uniforms,{mA10:{value:F.A},mB10:{value:F.B},mC10:{value:F.C},nM10:F.n,eM10:F.etat,eN10:F.etat2,imp10:F.imp,souf10:F.souf,tM10:TT,gM10:GG,filets10:f,eclat10:f.eclat})
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+vert10)
    .replace('#include <beginnormal_vertex>',`#include <beginnormal_vertex>
     vIe10=part10;vPe10=position;vRo10=.10; // un peu de sang partout, comme au visage (.157 en moyenne) : sans lui le corps tire vers le jaune
     #ifdef USE_SKINNING
     // Le sang affleure au coude, au genou, aux doigts et aux orteils, comme aux joues.
     {vec3 q9=vec3(abs(position.x),position.yz),a9=q9-vec3(.665,.200,.050),b9=q9-vec3(.222,-.285,-.085),c9=q9-vec3(.945,-.120,-.02),d9=(q9-vec3(.225,-.700,-.235))*vec3(.7,1.3,1.);vRo10+=.60*exp(-dot(a9,a9)/.0036)+.60*exp(-dot(b9,b9)/.0040)+.42*exp(-dot(c9,c9)/.0060)+.50*exp(-dot(d9,d9)/.0040);}
     #endif
     #ifdef USE_SKINNING
     const bool os10=false,cousu9=true; // corpsnu.js : une seule peau ; elle plie et respire selon l'endroit, pas selon le morceau, sinon la couture s'ouvre
     #else
     const bool cousu9=false;
     bool os10=part10>2.5&&part10<6.5||part10>10.5&&part10<14.5;if(os10)vPe10.y*=${M.bras.toFixed(2)};
     #endif
     float en10=0.;vec3 rr10=vPe10-imp10.xyz;if(abs(part10-souf10.z)<.4||cousu9&&souf10.z>-5.){float q=dot(rr10,rr10);en10=exp(-q/.0110)*imp10.w;float o=length(rr10);objectNormal=normalize(objectNormal-(2.*en10/.0110)*(rr10-normal*dot(rr10,normal))*.8);en10+=souf10.w*sin(o*34.-tM10M)*exp(-q/.05);}`.replace('-tM10M','+souf10.w*900.'))
    .replace('#include <begin_vertex>',`#include <begin_vertex>
     if(en10!=0.)transformed-=normal*en10/(os10?vec3(1.,.34,1.):vec3(1.));
     if(cousu9||part10<.5){float th=smoothstep(.20,.42,position.y)*(1.-smoothstep(.56,.69,position.y))*(1.-smoothstep(.20,.36,abs(position.x))),ve=exp(-(position.y-.17)*(position.y-.17)/.016-position.x*position.x/.045)*smoothstep(.02,-.10,position.z);transformed+=normal*souf10.x*th;transformed.z+=souf10.y*ve;}`)
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+frag10)
    .replace('#include <color_fragment>','#include <color_fragment>\n'+teint10)
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+relief10)
   teint.eclairer(s,{creux:'clamp(pow(max((vColor.g-.54)/.46,0.),1.11),0.,1.)',rouge:'vRo10',suite:'{float w9=mix(60.,95.,luit10);brille=vec4(brille.x*(1.-.8*sec10),brille.y,brille.z*(1.-.8*sec10)+.0374*luit10*(w9*.5+1.),w9);frange9*=1.-.6*sec10;}'})
  }
  return m
 }
 const vetir10=p=>{
  if(!M.on||!p.chair||p.light||p.roi||!fighters.includes(p)&&!p.extra)return;const avant=p.skinMat;if(avant===p.peau10)return
  const m=p.peau10??=matiere10(avant.color);m.color.copy(avant.color);if(p.filets10&&!m.userData.fiche10.filets)m.userData.fiche10.filets=p.filets10
  p.skinMat=m;for(const q of [...[...p.hands,...p.legs].flatMap(o=>o.skin),p.bare,p.shorts.children[0]])if(q.material===avant)q.material=m;marquer10(p.bare.geometry,99)
 }
 {const i0=incarner;incarner=function(p){if(p.peau10&&p.skinMat!==p.peau10&&!p.skinMat.userData.peau){ }i0(p);vetir10(p)}}
 {const n0=notch;notch=function(p,z,n){n0(p,z,gore&&p.peau10&&p.skinMat===p.peau10?0:n)}}
 if(figurines.pret)for(const p of fighters)vetir10(p)
 const mal=p=>p.meurtri10??={L:[],sueur:0,cotes:0,av:0,ar:0,imp:{t:9,a:0,ventre:0},coupe:0}
 const partDe=(p,z,parade)=>{
  if(z==='torse')return [p.shorts.children[0],'torse',false];const g=z.endsWith('G'),o=(z.startsWith('bras')?p.hands:p.legs)[g?0:1],k=parade||Math.random()<.62?1:0;return z.startsWith('bras')?[o.skin[1+k],k?'avant':'bras',g]:[o.skin[k],k?'mollet':'cuisse',g]}
 function surface10(m,nom,P,D,p,g9){
  if(p?.corps9&&nom!=='torse'){const r=corpsNu.toucher(p,nom,g9,P,D,q1);if(r)return r}
  m.updateWorldMatrix(true,false);const g=chairDe(m,nom),A=g.attributes.position,N=g.attributes.normal,l=long10(nom),e=m.matrixWorld;v1.copy(P);m.worldToLocal(v1);m.getWorldQuaternion(q1).invert();v2.copy(D).applyQuaternion(q1);let b=0,s0=9
  for(let i=0;i<A.count;i++){const x=A.getX(i)-v1.x,y=(A.getY(i)-v1.y)*(l?M.bras:1),z=A.getZ(i)-v1.z,f=N.getX(i)*v2.x+N.getY(i)*v2.y+N.getZ(i)*v2.z,s=x*x+y*y+z*z+(f<.15?.05*(.15-f)+.02:0)+(l&&abs(A.getY(i))>.52?.05:0);if(s<s0){s0=s;b=i}}
  return {x:A.getX(b),y:A.getY(b)*(l?M.bras:1),z:A.getZ(b),nx:N.getX(b),ny:N.getY(b),nz:N.getZ(b)}
 }
 const chairDe=(m,nom)=>m.entier10||nom==='torse'&&m.geometry.attributes.part10===undefined?chair(nom,0):m.geometry
 function porter(p,z,kind,deg,taille,P,D,sens,parade){
  if(!p.peau10)return;const [m,nom,g]=partDe(p,z,parade);if(!m?.geometry||!m.geometry.attributes.position)return;const o=mal(p),s=surface10(m,nom,P,D,p,g),part=p.corps9?corpsNu.partie(nom,g):numero(nom,g)
  const voisin=o.L.find(q=>q.part===part&&q.kind===kind&&hypot(q.x-s.x,q.y-s.y,q.z-s.z)<(kind===0?.10:.035));if(voisin&&(kind!==1||Math.random()<.5)){voisin.deg=min(3,voisin.deg+1);voisin.taille*=kind?1.06:1.14;voisin.ne=kind===0?max(voisin.ne,t-3):t;ecrire(p);return voisin}
  const q={part,kind,deg:min(3,deg),taille,x:s.x,y:s.y,z:s.z,ne:t,dx:1,dy:0,dz:0,mx:0,my:1,mz:0}
  if(kind){v3.copy(sens).applyQuaternion(q1);v4.set(s.nx,s.ny,s.nz).normalize();v3.addScaledVector(v4,-v3.dot(v4));if(v3.lengthSq()<.02)v3.set(-v4.z,.2,v4.x);v3.normalize();q.dx=v3.x;q.dy=v3.y;q.dz=v3.z;v3.crossVectors(v4,v3).normalize();q.mx=v3.x;q.my=v3.y;q.mz=v3.z}
  o.L.push(q);while(o.L.length>NM)o.L.splice(o.L.reduce((b,x,i,L)=>x.deg<L[b].deg||x.deg===L[b].deg&&x.ne<L[b].ne?i:b,0),1);ecrire(p);return q
 }
 M.porter=porter
 function ecrire(p){const F=p.peau10.userData.fiche10,L=mal(p).L;L.forEach((q,i)=>{F.A[i].set(q.x,q.y,q.z,q.part);if(q.kind)F.B[i].set(q.dx*q.taille,q.dy*q.taille,q.dz*q.taille,q.kind*4+q.deg);else F.B[i].set(q.taille,0,0,q.deg);F.C[i].set(q.mx,q.my,q.mz,q.ne)});F.n.value=L.length}
 function plier10(p,z,s,force,mou){const o=mal(p);if(!p.peau10||!s)return;Object.assign(o.imp,{t:0,a:force,x:s.x,y:s.y,z:s.z,part:s.part,ventre:z==='torse'&&s.z<.05&&s.y<.36?force*(mou?1.9:.8):0});if(o.imp.ventre>.03)o.coupe=t+.75+12*force}
 const taille10={hands:.062,kick:.095,rush:.12,shove:.05,onde:.07,lutte:.066,slam:.13,barrel:.15,hammer:.125}
 const contact10=(p,q,h,z)=>{if(p.touche9&&t-p.toucheA<.12)return v2.copy(p.touche9);const y=places[z]?.y??1.2;return v2.set(p.x+.36*sin(h),p.floor+y+alea10(-.10,.10),p.z+.36*cos(h))}
 const course10=(q,h)=>{const c=q.cote||(q.second?-1:1);return q.geste==='plongeant'||q.geste==='appuye'?V(-.45*sin(h)+.25*cos(h)*c,-1,-.45*cos(h)-.25*sin(h)*c):V(-c*cos(h),q.geste==='revers'?.10:.42*(Math.random()-.35)*c,c*sin(h))}
 function recevoir(p,q,kind,h,z,full,parade){
  const lame=kind==='hit'&&(blades.has(q.weapon)||q.weapon==='spear'),lourd=q.weapon==='hammer'&&kind==='hit'||kind==='barrel'||kind==='slam'||kind==='rush'||full>=14,D=V(sin(h),0,cos(h)),P=contact10(p,q,h,z).clone();let s
  if(lame){const pique=q.weapon==='spear',n=p.corps?.coups[z]||0;s=porter(p,z,1,pique?2:clamp(n+(Math.random()<.35?1:0),1,3),pique?.020:z==='torse'?alea10(.095,.165):alea10(.048,.075),P,D,course10(q,h),parade)}
  else s=porter(p,z,0,lourd?2:1,(taille10[kind==='hit'?q.weapon:kind]||.08)*(z==='torse'?1:.72)*alea10(.88,1.15),P,D,V(0,1,0),parade)
  if(s&&(kind==='barrel'||kind==='slam'))porter(p,z,2,2,.11,P.clone().add(V(0,.08,0)),D,V(cos(h),.3,-sin(h)))
  plier10(p,z,s,clamp(.012+full*.0014,.014,.036)*(lame?.55:1),!lame)
 }
 const nettoyer=p=>{const o=p.meurtri10;if(!o)return;o.L.length=0;Object.assign(o,{sueur:0,cotes:0,av:0,ar:0,coupe:0});o.imp.t=9;if(p.peau10){const F=p.peau10.userData.fiche10;F.n.value=0;F.etat.value.set(0,0,0,0);F.imp.value.w=0;F.souf.value.set(0,0,-9,0)}}
 listeners.push((name,e)=>{
  if(name==='mend')nettoyer(e.p)
  else if(name==='gore')GG.value=e.on?1:0
  else if(name==='hit'&&e.p.corps&&e.spot&&e.p.peau10&&e.spot.z!=='tete'){if(e.spot.nu)recevoir(e.p,e.q,e.kind,e.h,e.spot.z,e.full||e.points)}
  else if(name==='cut'&&e.parade&&e.p.peau10)recevoir(e.p,e.q||other(e.p),'hit',e.h??angle(e.p,other(e.p)),e.z,10,true)
  else if(name==='bare'&&e.p.peau10&&e.z!=='tete'){const p=e.p,z=e.z,h=e.h??p.h+PI;for(let i=0;i<(z==='torse'?2:1);i++){const w=h+alea10(-1.1,1.1),y=places[z].y+alea10(-.12,.16);porter(p,z,2,1+(Math.random()<.4),z==='torse'?.10:.055,V(p.x+.36*sin(w),p.floor+y,p.z+.36*cos(w)),V(sin(w),0,cos(w)),V(cos(w)*.8,alea10(-.6,.6),-sin(w)*.8))}
   const b=Math.round(p.bleus?.[z]||0);for(let i=0;i<min(2,b);i++){const w=h+alea10(-.7,.7),s=porter(p,z,0,1,z==='torse'?.085:.055,V(p.x+.36*sin(w),p.floor+places[z].y+alea10(-.1,.12),p.z+.36*cos(w)),V(sin(w),0,cos(w)),V(0,1,0));if(s)s.ne=t-7;}if(b)ecrire(p)}
  else if(name==='tick'){TT.value=t
   for(const p of fighters){const o=p.meurtri10,F=p.peau10?.userData.fiche10;if(!F||!p.corps)continue;const m=mal(p),k=min(1,e.d*.5),las=typeof fatigue==='function'?fatigue(p):0,nu=p.shorts.visible||p.hands.some(q=>q.nu)||p.legs.some(q=>q.nu);if(!nu)continue
    m.sueur+=(clamp(.10+las*.9+.25*(1-p.tenue))-m.sueur)*k*.6;m.cotes+=(clamp(.38+.62*las+(p.haleine||0)*.4)-m.cotes)*k
    if(p.k==='fall'&&p.landed!==m.chu&&p.u>.24){m.chu=p.landed;const dos=true;m.ar=min(1,m.ar+(dos?.36:.12));m.av=min(1,m.av+.10);if(p.shorts.visible&&p.bounces>0){const w=p.h+alea10(-.7,.7);porter(p,'torse',2,1,.10,V(p.x+.3*sin(w),p.floor+alea10(1.0,1.35),p.z+.3*cos(w)),V(sin(w),0,cos(w)),V(cos(w),.4,-sin(w)))}}else if(p.k!=='fall')m.chu=undefined
    if(p.k==='agonie'&&(p.agonie?.pose==='rampe'||p.agonie?.pose==='ventre'))m.av=min(.95,m.av+e.d*.22)
    const terre=p.marques?.terre||0;F.etat.value.set(m.sueur,m.cotes,min(1,m.av+terre*.12),min(1,m.ar+terre*.16))
    const i=m.imp;i.t+=e.d;const a9=i.t<.9?i.a*Math.exp(-i.t*6.5)*(cos(i.t*27)):0,c=p.choc?.phase||0,libre=t>m.coupe?1:0;m.air=mix(m.air??1,libre,min(1,e.d*(libre?3:16)))
    if(i.t<.9){F.imp.value.set(i.x,i.y,i.z,a9);F.souf.value.z=i.part;F.souf.value.w=i.a*.16*Math.exp(-i.t*7)*(i.t>.03?1:0)}else if(F.souf.value.z>-5){F.imp.value.w=0;F.souf.value.z=-9;F.souf.value.w=0}
    F.souf.value.x=(.0035+.0085*las)*sin(c)*m.air+.010*(1-m.air);F.souf.value.y=i.t<1.1?i.ventre*Math.exp(-i.t*3.6)*(1+.35*sin(i.t*21)):0
   }
  }
 })
 {const c0=fight.corps;fight.corps=(p,d)=>{const o=c0?.(p,d);if(!o)return o;const m=p.meurtri10;if(!m||t>m.coupe||p.k&&p.k!=='hurt')return o;const w=ease(clamp((m.coupe-t)/.45));o.rx-=.20*w;o.py-=.045*w;o.tx+=.16*w;return o}}
}
//@@ corpsnu.js
'use strict'
const corpsNu={pret:false,geo:new Map(),os:29,jambe:.3067,bras:.34,hanche:[.222,.025],epaule:[.435,.47],ourlet:-.222}
if(!R.software){
 const C=corpsNu,LJ=C.jambe,LB=C.bras,TOR=50*PI/180,A40=40*PI/180,NOMS=['corps','delto','haut','bras','coude','avant','tors1','tors2','poing','cuisse','genou','tibia','pied','hanche']
 const un=V(1,1,1),un9=V(1,1,1),X0=V(1,0,0),Y0=V(0,1,0),cadre=new T.Object3D(),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),q4=new T.Quaternion(),qp9=new T.Quaternion(),q0=new T.Quaternion(),m1=new T.Matrix4(),m2=new T.Matrix4(),m3=new T.Matrix4(),mp9=new T.Matrix4(),v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),v6=V(),k9=V(),a9=V(),Uf=[V(-sin(A40),-cos(A40),0),V(sin(A40),-cos(A40),0)]
 const TAILLE=27,BASSIN=28,rang=(i,g)=>i===0?0:i===14?BASSIN:i===15?TAILLE:i+(g?13:0)
 C.lire=B=>{
  const n=B[0]|B[1]<<8|B[2]<<16,h=JSON.parse(new TextDecoder().decode(B.subarray(4,4+n))),L=[];let o=4+n
  const plan=(m,k)=>{const N=m*k,R9=new Float64Array(N);for(let c=0;c<k;c++){let x=0;for(let i=0;i<m;i++){const j=c*m+i,d=B[o+j]|B[o+N+j]<<8;x+=d>32767?d-65536:d;R9[i*k+c]=x}}o+=N*2;return R9},octets=(m,k)=>{const R9=new Float32Array(m*k);for(let c=0;c<k;c++)for(let i=0;i<m;i++)R9[i*k+c]=B[o+c*m+i];o+=m*k;return R9}
  for(const [nom,lod,v,f,skin,vus] of h.p){
   const P=Float32Array.from(plan(v,3),x=>x*h.u),O=plan(v,2),N=new Float32Array(v*3),K=octets(v,3).map(x=>x/140),J=skin&&octets(v,4),W=skin&&octets(v,4).map(x=>x/255),I=Uint16Array.from(plan(f,3))
   for(let i=0;i<v;i++){let x=O[i*2]/2000,y=O[i*2+1]/2000;const z=1-abs(x)-abs(y);if(z<0){const q=x;x=(1-abs(y))*(x<0?-1:1);y=(1-abs(q))*(y<0?-1:1)}const s=1/hypot(x,y,z);N[i*3]=x*s;N[i*3+1]=y*s;N[i*3+2]=z*s}
   L.push({nom,lod,P,N,K,J,W,I,vus})
  }
  return L
 }
 const cleDe=(nom,lod,g)=>nom+(lod?'~':'')+(g?'-':''),vetu=p=>(p.outfit!=='armure'||p.enBraies)&&(!p.tronc10||!!p.tronc10.bassin)
 C.forme=(nom,lod=0,g=false)=>C.geo.get(cleDe(nom,lod?1:0,g))
 const demis9=new Map()
 C.entre=(lod,g,[de,a])=>{const cle=cleDe('bras',lod?1:0,g)+de+' '+a;let G=demis9.get(cle);if(G)return G
  const B=C.forme('bras',lod,g),P=B.attributes.position.array,I=B.index.array,u=Uf[1],l=i=>((abs(P[i*3])-C.epaule[0])*u.x+(P[i*3+1]-C.epaule[1])*u.y)/LB;G=new T.BufferGeometry();for(const k in B.attributes)G.setAttribute(k,B.attributes[k]);const X=[]
  if(de>0){const Q=P.slice(),K=B.attributes.color?.array.slice(),J=B.attributes.skinIndex.array.slice(),W=B.attributes.skinWeight.array.slice(),cz=C.epaule[2]||0;for(let i=0;i<Q.length/3;i++){const L=l(i);if(L>=max(de,.95))continue;const k=ease(clamp((de-L)/.24)),s=P[i*3]<0?-1:1,ax=s*(C.epaule[0]+u.x*L*LB),ay=C.epaule[1]+u.y*L*LB,loin=hypot(P[i*3]-ax,P[i*3+1]-ay,P[i*3+2]-cz),r=(1-.17*k)*(loin>.104?.104/loin:1);if(L>=de&&loin<=.104)continue;Q[i*3]=ax+(P[i*3]-ax)*r;Q[i*3+1]=ay+(P[i*3+1]-ay)*r;Q[i*3+2]=cz+(P[i*3+2]-cz)*r;if(K)for(let c=0;c<3;c++)K[i*3+c]*=1-.45*k
    const e=max(ease(clamp((de-L)/.10)),ease(clamp((loin-.100)/.025))),h=s<0?15:2,w=new Map([[h,e]]);for(let c=0;c<4;c++){const v=W[i*4+c]*(1-e);if(v>0)w.set(J[i*4+c],(w.get(J[i*4+c])||0)+v)}const T9=[...w].sort((p,q)=>q[1]-p[1]).slice(0,4),n=T9.reduce((q,o)=>q+o[1],0);for(let c=0;c<4;c++){J[i*4+c]=T9[c]?.[0]||0;W[i*4+c]=(T9[c]?.[1]||0)/n}}
   G.setAttribute('skinIndex',new T.BufferAttribute(J,4));G.setAttribute('skinWeight',new T.BufferAttribute(W,4));G.setAttribute('position',new T.BufferAttribute(Q,3));if(K)G.setAttribute('color',new T.BufferAttribute(K,3))}
  for(const q of B.groups){const n0=X.length;for(let i=q.start;i<q.start+q.count;i+=3){const m=(l(I[i])+l(I[i+1])+l(I[i+2]))/3;if(m>=de-(de>0?.42:0)&&m<=a)X.push(I[i],I[i+1],I[i+2])}G.addGroup(n0,X.length-n0,q.materialIndex)}
  G.setIndex(new T.BufferAttribute(new Uint16Array(X),1));G.boundingSphere=B.boundingSphere;demis9.set(cle,G);return G}
 const ombre9=(x,y,z,nx,ny,nz)=>{const r=hypot(x,z)||1e-4,dy=1.06-y,l=hypot(x,dy,z),h=l/.40,o=clamp(.5*((ny*dy-nx*x-nz*z)/l*h+1)/(h*h))**1.5,d=r<.2&&y>.55?0:hypot(r-.2,y-.68);return (1-.35*o-.15*(.5-.5*z/r)*Math.exp(-d*d/.0064))**.9}
 const nuque9=(q,i)=>{const x=q.P[i],y=q.P[i+1],z=q.P[i+2],r=hypot(x,z)||1e-4;if(y<.5||r>.4)return;const t9=.5-.5*z/r,rs=mix(.20,.165,ease((t9-.55)/.4))+.018*sin(PI*clamp(t9)),ys=mix(.68,.645,ease((t9-.6)/.4)),d=r<rs&&y>ys-.03?0:y>ys?max(0,r-rs):hypot(max(0,r-rs),y-ys),k=ease(t9/.72),w=mix(1,.55,k)*Math.exp(-d*d/.0042),o=mix(.86,.32,k),n=[x/r*o,-sqrt(1-o*o),z/r*o];let l=0;for(let c=0;c<3;c++){q.N[i+c]=mix(q.N[i+c],n[c],w);l+=q.N[i+c]**2}l=1/sqrt(l||1);for(let c=0;c<3;c++)q.N[i+c]*=l}
 const lisse9=(a,b,x)=>{const u=clamp((x-a)/(b-a));return u*u*(3-2*u)}
 const adoucir9=q=>{const v=q.P.length/3,S=new Float32Array(v*3);for(let t9=0;t9<4;t9++){S.fill(0);for(let i=0;i<q.I.length;i+=3)for(let k=0;k<3;k++)for(let c=0;c<3;c++)S[q.I[i+k]*3+c]+=q.N[q.I[i+(k+1)%3]*3+c]+q.N[q.I[i+(k+2)%3]*3+c]
   for(let i=0;i<v;i++){const w=.72*lisse9(.30,.20,abs(q.P[i*3]))*lisse9(.60,.48,q.P[i*3+1]);if(w<.01)continue;const l=hypot(S[i*3],S[i*3+1],S[i*3+2])||1;let m=0;for(let c=0;c<3;c++){q.N[i*3+c]=mix(q.N[i*3+c],S[i*3+c]/l,w);m+=q.N[i*3+c]**2}m=1/sqrt(m||1);for(let c=0;c<3;c++)q.N[i*3+c]*=m}}}
 const mi13=.128,bord13=.106,haut13=.225
 C.retroussees=(lod,D,G)=>{const cle='retrousse'+(lod?1:0)+(D?'d':'')+(G?'g':'');let R=demis9.get(cle);if(R)return R
  const B=C.forme('braies',lod),A=B.attributes,S=[],mil=new Map();let I=Array.from(B.index.array)
  for(let i=0;i<A.position.count;i++){const w=new Map();for(let k=0;k<4;k++){const p=A.skinWeight.getComponent(i,k);if(p>.001){const o=A.skinIndex.getComponent(i,k);w.set(o,(w.get(o)||0)+p)}}S.push({p:[A.position.getX(i),A.position.getY(i),A.position.getZ(i)],n:[A.normal.getX(i),A.normal.getY(i),A.normal.getZ(i)],c:A.color.getX(i),l:A.lin9.getX(i),w,d:0})}
  if(!lod){const N=[],m=(a,b)=>{const k=min(a,b)*65536+max(a,b);let n=mil.get(k);if(n===undefined){const u=S[a],v=S[b],w=new Map(),q=(x,y)=>x.map((e,i)=>(e+y[i])/2);for(const o of [u,v])for(const [z,p] of o.w)w.set(z,(w.get(z)||0)+p/2);n=S.push({p:q(u.p,v.p),n:q(u.n,v.n),c:(u.c+v.c)/2,l:(u.l+v.l)/2,w,d:0})-1;mil.set(k,n)}return n}
   for(let i=0;i<I.length;i+=3){const [a,b,c]=[I[i],I[i+1],I[i+2]],d=m(a,b),e=m(b,c),f=m(c,a);N.push(a,d,f,d,b,e,f,e,c,d,e,f)}I=N}
  for(const v of S){const d=v.p[0]>0;if(d?!D:!G)continue;const f=d?1:-1,x=v.p[0]*f-C.hanche[0],z=v.p[2],r=hypot(x,z)||1e-4,h=abs(atan2(x,-z)),t9=v.p[1]+mi13;if(t9>=haut13)continue
   const w=(1-lisse9(2.13,2.45,h))*(1-lisse9(.19,.235,r));if(w<.002)continue;let y,q
   if(t9>=.06){const u=(t9-.06)/(haut13-.06);y=bord13+u*(haut13-bord13);q=mix(.142,mix(max(r,.152)+.017,r,lisse9(.34,1,u)),lisse9(0,.30,u))}else{const u=(.06-t9)/.16;y=bord13-.006*lisse9(0,.1,u)-.05*u;q=mix(.142,.117,lisse9(0,.2,u))}
   const k=mix(1,q/r,w);v.p=[f*(C.hanche[0]+x*k),mix(v.p[1],y-mi13,w),z*k];v.d=min(1,w*3);v.c*=1-.34*w*Math.exp(-(((t9-.055)/.03)**2))
   const T9=w*(1-lisse9(.135,haut13,y)),o=rang(9,!d);for(const [j,p] of v.w)v.w.set(j,p*(1-T9));v.w.set(o,(v.w.get(o)||0)+T9)}
  const lieux=new Map(),de=S.map(v=>{const k=v.p.map(x=>Math.round(x*4e3)).join();let o=lieux.get(k);if(!o)lieux.set(k,o=[0,0,0]);return o})
  for(let i=0;i<I.length;i+=3){const [a,b,c]=[S[I[i]].p,S[I[i+1]].p,S[I[i+2]].p],ux=b[0]-a[0],uy=b[1]-a[1],uz=b[2]-a[2],vx=c[0]-a[0],vy=c[1]-a[1],vz=c[2]-a[2],n=[uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx];for(let k=0;k<3;k++)for(let e=0;e<3;e++)de[I[i+k]][e]+=n[e]}
  const v9=S.length,P=new Float32Array(v9*3),N=new Float32Array(v9*3),K=new Float32Array(v9*3),L9=new Float32Array(v9),J=new Uint16Array(v9*4),W=new Float32Array(v9*4)
  S.forEach((v,i)=>{const l=hypot(...de[i])||1,m=v.n.map((x,k)=>mix(x,de[i][k]/l,v.d)),e=hypot(...m)||1,Q=[...v.w].sort((x,y)=>y[1]-x[1]).slice(0,4),s=Q.reduce((x,q)=>x+q[1],0)||1;P.set(v.p,i*3);N.set(m.map(x=>x/e),i*3);K.fill(v.c,i*3,i*3+3);L9[i]=v.l;Q.forEach(([j,p],k)=>{J[i*4+k]=j;W[i*4+k]=p/s})})
  R=new T.BufferGeometry();const set=(k,a,n)=>R.setAttribute(k,new T.BufferAttribute(a,n));set('position',P,3);set('normal',N,3);set('color',K,3);set('lin9',L9,1);set('skinIndex',J,4);set('skinWeight',W,4);R.setIndex(new T.BufferAttribute(v9>65535?new Uint32Array(I):new Uint16Array(I),1));R.boundingSphere=B.boundingSphere;demis9.set(cle,R);return R}
 C.chausse=(lod,g,sous)=>{const cle='chausse'+(lod?1:0)+(g?'g':'')+(sous?'s':'');let R=demis9.get(cle);if(R)return R
  const B=sous&&C.forme('sous-jambe',lod,g)||C.forme('jambe',lod,g),A=B.attributes,n=A.position.count,P=A.position.array.slice(),I=B.index.array,bas=C.hanche[1]-2*LJ,lieux=new Map(),de=new Uint32Array(n),L9=[];let sol=9
  for(let i=0;i<n;i++){const k=[0,1,2].map(c=>Math.round(P[i*3+c]*4e3)).join();let j=lieux.get(k);if(j===undefined){lieux.set(k,j=L9.length);L9.push({p:[P[i*3],P[i*3+1],P[i*3+2]],n:[0,0,0],v:new Set()});sol=min(sol,P[i*3+1])}de[i]=j}
  for(let i=0;i<I.length;i+=3)for(let k=0;k<3;k++){const a=de[I[i+k]],b=de[I[i+(k+1)%3]];if(a!==b){L9[a].v.add(b);L9[b].v.add(a)}}
  const normales=()=>{for(const v of L9)v.n=[0,0,0];for(let i=0;i<I.length;i+=3){const [a,b,c]=[0,1,2].map(k=>L9[de[I[i+k]]]),u=b.p.map((x,k)=>x-a.p[k]),w=c.p.map((x,k)=>x-a.p[k]),N=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];for(const v of [a,b,c])for(let k=0;k<3;k++)v.n[k]+=N[k]}for(const v of L9){const l=hypot(...v.n)||1;v.n=v.n.map(x=>x/l)}}
  const pied=L9.map(v=>lisse9(bas+.035,bas-.025,v.p[1]));for(let t9=0;t9<(lod?7:18);t9++){const Q=L9.map((v,i)=>{const w=.6*pied[i],c=v.v.size;if(w<.01||!c)return v.p;const m=[0,0,0];for(const j of v.v)for(let k=0;k<3;k++)m[k]+=L9[j].p[k]/c;return v.p.map((x,k)=>mix(x,m[k],w))});Q.forEach((q,i)=>L9[i].p=q)}
  normales();L9.forEach((v,i)=>{const d=mix(.0075,.0185,pied[i])+.0045*lisse9(bas+.075,bas+.085,v.p[1])*lisse9(bas+.13,bas+.10,v.p[1]);v.p=v.p.map((x,k)=>x+v.n[k]*d);if(pied[i]>.4)v.p[1]=max(sol-.004,v.n[1]<-.45?mix(v.p[1],sol-.004,lisse9(-.45,-.8,v.n[1])):v.p[1])});normales()
  const N=new Float32Array(n*3),K=new Float32Array(n*3);for(let i=0;i<n;i++){const v=L9[de[i]];P.set(v.p,i*3);N.set(v.n,i*3);K.fill(min(1,A.color.array[i*3+1]*1.04),i*3,i*3+3)}
  R=new T.BufferGeometry();const set=(k,a,s)=>R.setAttribute(k,new T.BufferAttribute(a,s));set('position',P,3);set('normal',N,3);set('color',K,3);set('lin9',new Float32Array(n).fill(-2),1);R.setAttribute('skinIndex',A.skinIndex);R.setAttribute('skinWeight',A.skinWeight);R.setIndex(B.index);R.boundingSphere=B.boundingSphere;demis9.set(cle,R);return R}
 function batir(L){
  for(const q of L)if(q.nom==='torse')adoucir9(q)
  for(const q of L)if(q.nom!=='braies')for(let i=0;i<q.K.length;i+=3){const e=q.nom==='jambe'?1:ombre9(q.P[i],q.P[i+1],q.P[i+2],q.N[i],q.N[i+1],q.N[i+2]);for(let c=0;c<3;c++)q.K[i+c]*=.962*mix([.72,.54,.49][c],1,e);if(q.nom!=='jambe')nuque9(q,i)}
  for(const q of L)for(const g of q.nom==='bras'||q.nom==='jambe'?[false,true]:[false]){
   const v=q.P.length/3,P=q.P.slice(),N=q.N.slice(),I=q.I.slice(),G=new T.BufferGeometry(),set=(k,a,s)=>G.setAttribute(k,new T.BufferAttribute(a,s));if(g){for(let i=0;i<v;i++){P[i*3]*=-1;N[i*3]*=-1}for(let i=0;i<I.length;i+=3){const a=I[i];I[i]=I[i+1];I[i+1]=a}}
   set('position',P,3);set('normal',N,3);set('color',q.K,3)
   if(q.nom==='braies'){const T9=new Float32Array(v),K=new Float32Array(v*3);for(let i=0;i<v;i++){T9[i]=q.K[i*3+1]>.5?1:0;K.fill(q.K[i*3],i*3,i*3+3)}set('color',K,3);set('lin9',T9,1)}
   else set('part10',new Float32Array(v).fill(q.nom==='torse'?0:(q.nom==='bras'?6:14)-(g?1:0)),1)
   if(q.J){const J=new Uint16Array(v*4),de=q.nom==='braies'?[BASSIN,rang(13),rang(9),rang(13,true),rang(9,true),rang(10),rang(10,true)]:null;for(let i=0;i<v*4;i++)J[i]=q.W[i]?de?de[q.J[i]]:rang(q.J[i],g):0;set('skinIndex',J,4);set('skinWeight',q.W,4)}
   const U=Uf[1],bas=i=>q.nom==='bras'?((q.P[i*3]-C.epaule[0])*U.x+(q.P[i*3+1]-C.epaule[1])*U.y)/LB:(C.hanche[1]-q.P[i*3+1])/LJ
   const ranger=(G,I)=>{if(q.nom==='bras'||q.nom==='jambe'){const a=[],b=[];for(let i=0;i<I.length;i+=3)(bas(I[i])+bas(I[i+1])+bas(I[i+2])>3.06?b:a).push(I[i],I[i+1],I[i+2]);I=Uint16Array.from(a.concat(b));G.addGroup(0,a.length,0);G.addGroup(a.length,b.length,1)}G.setIndex(new T.BufferAttribute(I,1))}
   ranger(G,I);G.computeBoundingSphere();C.geo.set(cleDe(q.nom,q.lod,g),G)
   if(q.vus<I.length/3){const S=new T.BufferGeometry();for(const k in G.attributes)S.setAttribute(k,G.attributes[k]);ranger(S,I.slice(0,q.vus*3));S.boundingSphere=G.boundingSphere;C.geo.set(cleDe('sous-'+q.nom,q.lod,g),S)}
  }
 }
 const poser=(M,q,p)=>M.compose(p,q,un),selon=(M,a,b,pole,at,raide,p)=>{cadre.scale.set(1,1,1);frame3(cadre,a,b,pole,at,raide);if(p)cadre.position.copy(p);cadre.updateMatrix();return M.copy(cadre.matrix)}
 const tw=new T.Quaternion()
 C.osBras=(B,f,A,E,Q,pole,poing)=>{
  v5.copy(E).sub(A).normalize();q1.setFromUnitVectors(Uf[f<0?0:1],v5);poser(B[2],q1,A);poser(B[1],q2.copy(q0).slerp(q1,.5),A)
  selon(B[3],A,E,pole);selon(B[4],A,Q,pole,.5,true,E);selon(B[5],E,Q,pole);q2.copy(cadre.quaternion)
  q3.copy(q2).invert().multiply(poing);const w=2*atan2(q3.y,q3.w)-f*TOR,d=w-tau*Math.round(w/tau)
  for(let k=1;k<3;k++){m1.makeRotationFromQuaternion(tw.setFromAxisAngle(Y0,d*k/3));B[5+k].multiplyMatrices(B[5],m1)}
  poser(B[8],poing,Q)
 }
 C.longueur=d=>max(mix(LJ,.34,ease((.52-d)/.12)),d/2/cos((mix(24,16,ease((d-.6)/.15)))*PI/360))
 const droit9=(qP,axe)=>{v3.set(0,-1,0).applyQuaternion(qP);v4.set(0,0,-1).applyQuaternion(qP).applyQuaternion(tw.setFromUnitVectors(v3,axe));const w=atan2(v3.crossVectors(v4,v6).dot(axe),v4.dot(v6)),a=abs(w),l=50*PI/180;if(a>l)v6.copy(v4).applyAxisAngle(axe,Math.sign(w)*l*(PI-a)/(PI-l))}
 C.osJambe=(B,H,K,A,qP,fer,cote=1)=>{
  v5.copy(A).sub(H);const d2=v5.lengthSq(),d=sqrt(d2);v6.copy(H).add(A).multiplyScalar(-.5).add(K);v6.addScaledVector(v5,-v6.dot(v5)/max(d2,1e-6));if(v6.lengthSq()<1e-6)v6.set(0,0,-1).addScaledVector(v5,v5.z/max(d2,1e-6));v6.normalize();if(qP&&!fer)droit9(qP,v2.copy(v5).divideScalar(d||1))
  if(cote&&qP&&!fer&&d<.50){v2.set(cote*.46,.50,-1).applyQuaternion(qP);v2.addScaledVector(v5,-v2.dot(v5)/max(d2,1e-6));if(v2.lengthSq()>1e-4)v6.lerp(v2.normalize(),ease(clamp((.50-d)/.15))).normalize()}
  const l=fer?.34:C.longueur(d),g=v4.copy(H).add(A).multiplyScalar(.5).addScaledVector(v6,sqrt(max(4e-4,l*l-d2/4)));v3.copy(v6)
  selon(B[9],H,g,v3);const Q=cadre.quaternion.clone();selon(B[10],H,A,v3,.5,true,g);selon(B[11],g,A,v3);return {g:g.clone(),q:Q}
 }
 const repos=Array.from({length:C.os},()=>new T.Matrix4())
 {
  const c=cos(TOR),s=sin(TOR)
  for(const f of [1,-1]){
   const B=repos.slice(f>0?0:13);if(f<0)B[0]=repos[0];const U=Uf[f<0?0:1],A=V(f*C.epaule[0],C.epaule[1],0),E=A.clone().addScaledVector(U,LB),Q=A.clone().addScaledVector(U,2*LB)
   const n=V(cos(A40),sin(A40),0),x=n.clone().multiplyScalar(-c).add(V(0,0,s)),y=V(-sin(A40),cos(A40),0),z=n.clone().multiplyScalar(-s).add(V(0,0,-c));if(f<0){x.y*=-1;x.z*=-1;y.x*=-1;z.x*=-1}
   C.osBras(B,f,A,E,Q,V(0,0,1),new T.Quaternion().setFromRotationMatrix(m1.makeBasis(x,y,z)))
   const H=V(f*C.hanche[0],C.hanche[1],0),K=V(H.x,H.y-LJ,0),P=V(H.x,H.y-2*LJ,0);selon(B[9],H,K,V(0,0,-1));selon(B[10],H,P,V(0,0,-1),.5,true,K);selon(B[11],K,P,V(0,0,-1));B[12].makeTranslation(P.x,P.y,P.z);B[13].makeTranslation(H.x,H.y,0)
  }
 }
 const inverses=repos.map(m=>m.clone().invert())
 class Squelette extends T.Skeleton{constructor(p){super(Array.from({length:C.os},()=>new T.Object3D()),inverses);this.p=p}update(){C.suivre(this.p,this);super.update()}}
 const L1=Array.from({length:14},()=>new T.Matrix4())
 C.suivre=(p,sq=p.corps9.sq,droit)=>{
  const B=sq.bones,MB=p.body.matrixWorld;B[0].matrixWorld.copy(MB)
  for(const o of p.hands){
   const b=o.f<0?13:0,A=o.shoulder.position,E=v1.copy(o.elbow.position),Q=v2.copy(o.hand.position);let P=o.b.fist.quaternion
   if(o.perdu){v3.copy(Q).sub(A).normalize();E.copy(A).addScaledVector(v3,LB);Q.copy(A).addScaledVector(v3,2*LB);v3.set(o.f*.2,-.2,.9)}
   else{v3.copy(A).add(Q).multiplyScalar(-.5).add(E);if(v3.lengthSq()<4e-4){v4.copy(Q).sub(A).normalize();v3.set(o.f*.54,-.84,.77).addScaledVector(v4,-v3.dot(v4))}}
   C.osBras(L1,o.f,A,E,Q,v3.clone(),P);for(let i=1;i<9;i++)B[b+i].matrixWorld.multiplyMatrices(MB,L1[i])
   if(o.perdu&&o.cap?.y9!==undefined)calerCoupe(o.cap,B[b+3].matrixWorld,inverses[b+3],'bras',o.f<0)
  }
  const H9=C.h9??=[V(),V()],e=MB.elements,s9=hypot(e[0],e[1],e[2]);v3.set(0,0,0)
  for(const l of p.legs){const h=l.thigh,M=l.leg.matrixWorld;H9[l.f<0?1:0].set(0,-.5*h.scale.y,0).applyQuaternion(h.quaternion).add(h.position).applyMatrix4(M);v3.x+=M.elements[4];v3.y+=M.elements[5];v3.z+=M.elements[6]}
  q1.setFromRotationMatrix(m1.extractRotation(MB));v4.setFromMatrixColumn(MB,1).normalize().lerp(v3.normalize(),.35).normalize()
  v5.subVectors(H9[0],H9[1]).normalize();v6.setFromMatrixColumn(MB,0).normalize();{const w=Math.acos(clamp(v5.dot(v6),-1,1)),l=35*PI/180;if(w>2)v5.copy(v6);else if(w>l)v5.lerp(v6,(w-l)*.5/w).normalize()}
  v5.addScaledVector(v4,-v5.dot(v4)).normalize();v6.crossVectors(v5,v4);q2.setFromRotationMatrix(m1.makeBasis(v5,v4,v6))
  v1.addVectors(H9[0],H9[1]).multiplyScalar(.5);v2.set(0,C.hanche[1],0).applyMatrix4(MB);v3.subVectors(v1,v2);v3.addScaledVector(v4,-.5*v3.dot(v4))
  v2.add(v3);un9.setScalar(s9);B[BASSIN].matrixWorld.compose(v1.set(0,-C.hanche[1]*s9,0).applyQuaternion(q2).add(v2),q2,un9)
  q3.copy(q1).slerp(q2,.5);v1.set(0,.27,0).applyMatrix4(MB);v2.set(0,.27,0).applyMatrix4(B[BASSIN].matrixWorld);v1.lerp(v2,.5);B[TAILLE].matrixWorld.compose(v1.add(v2.set(0,-.27*s9,0).applyQuaternion(q3)),q3,un9)
  if(droit||!vetu(p)){B[BASSIN].matrixWorld.copy(MB);if(droit)q2.setFromRotationMatrix(m1.extractRotation(B[BASSIN].matrixWorld.multiply(droit)));else q2.copy(q1);B[TAILLE].matrixWorld.copy(B[BASSIN].matrixWorld)}
  if(p.tronc10?.bassin){B[BASSIN].matrixWorld.copy(p.tronc10.bassin.M);B[TAILLE].matrixWorld.copy(p.tronc10.bassin.M);q2.setFromRotationMatrix(m1.extractRotation(p.tronc10.bassin.M))}
  const MP=B[BASSIN].matrixWorld;mp9.copy(MP).invert();q4.copy(q2)
  if(p.sheath.visible&&vetu(p)){p.sheath.matrixWorld.multiplyMatrices(MP,p.sheath.matrix);for(const m of p.sheath.children)m.matrixWorld.multiplyMatrices(p.sheath.matrixWorld,m.matrix)}
  for(const l of p.legs){
   const b=l.f<0?13:0,ML=l.leg.matrixWorld,h=l.thigh;v1.set(0,-.5*h.scale.y,0).applyQuaternion(h.quaternion).add(h.position);if(l.perdu){v2.set(0,LJ,0).applyQuaternion(h.quaternion);k9.addVectors(v1,v2);a9.addVectors(k9,v2)}else{k9.copy(l.knee.position);a9.copy(l.foot.position)}
   const r=C.osJambe(L1,v1,k9,a9,qp9.setFromRotationMatrix(m1.extractRotation(ML)).invert().multiply(q4),p.outfit==='armure'&&!l.nu,p.k?0:l.f);for(let i=9;i<12;i++)B[b+i].matrixWorld.multiplyMatrices(ML,L1[i]);B[b+12].matrixWorld.copy(l.foot.matrixWorld)
   m3.multiplyMatrices(mp9,ML);v2.copy(v1).applyMatrix4(m3).lerp(v3.set(l.f*C.hanche[0],C.hanche[1],0),.5);q1.setFromRotationMatrix(m1.extractRotation(m3)).multiply(r.q);B[b+13].matrixWorld.multiplyMatrices(MP,poser(m1,q2.copy(q0).slerp(q1,.5),v2))
   if(l.perdu&&l.cap?.y9!==undefined)calerCoupe(l.cap,B[b+9].matrixWorld,inverses[b+9],'jambe',l.f<0)
  }
 }
 const plier10=(G,S)=>{
  const A=G.attributes,n=A.position.count,P=new Float32Array(n*3),N=new Float32Array(n*3),J=A.skinIndex.array,W=A.skinWeight.array
  for(let i=0;i<n;i++){v1.fromBufferAttribute(A.position,i);v2.fromBufferAttribute(A.normal,i);let x=0,y=0,z=0,a=0,b=0,c=0;for(let k=0;k<4;k++){const w=W[i*4+k];if(!w)continue;const e=S[J[i*4+k]].elements;x+=w*(e[0]*v1.x+e[4]*v1.y+e[8]*v1.z+e[12]);y+=w*(e[1]*v1.x+e[5]*v1.y+e[9]*v1.z+e[13]);z+=w*(e[2]*v1.x+e[6]*v1.y+e[10]*v1.z+e[14]);a+=w*(e[0]*v2.x+e[4]*v2.y+e[8]*v2.z);b+=w*(e[1]*v2.x+e[5]*v2.y+e[9]*v2.z);c+=w*(e[2]*v2.x+e[6]*v2.y+e[10]*v2.z)}
   const s=1/(hypot(a,b,c)||1);P.set([x,y,z],i*3);N.set([a*s,b*s,c*s],i*3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));for(const k of ['color','part10','lin9'])if(A[k])g.setAttribute(k,A[k]);g.setIndex(G.index);g.computeBoundingSphere();return g
 }
 const peaux9=(p,M,droit)=>{p.root.updateMatrixWorld(true);const sq=p.corps9.sq;C.suivre(p,sq,droit);return sq.bones.map((o,i)=>new T.Matrix4().multiplyMatrices(o.matrixWorld,inverses[i]).premultiply(M))}
 C.statue=(p,M,droit)=>{const S=peaux9(p,M,droit),L=[];for(const m of [p.corps9.jambes[0],p.corps9.jambes[1],p.corps9.braies])if(m.visible&&(m!==p.corps9.braies||vetu(p)))L.push([plier10(m.geometry,S),m.material]);return L}
 const zone9={bras:[1,2,3],avant:[4,5,6,7,8],cuisse:[9,13],mollet:[10,11,12]}
 C.toucher=(p,nom,g,P,D,q)=>{
  const Z=zone9[nom];if(!Z||!p.corps9)return null;p.root.updateMatrixWorld(true);C.suivre(p);const G=C.forme(nom==='bras'||nom==='avant'?'bras':'jambe',p.light,g),b=g?13:0,os=b+(nom==='bras'?3:nom==='avant'?5:nom==='cuisse'?9:11),S=m1.multiplyMatrices(p.corps9.sq.bones[os].matrixWorld,inverses[os]).invert()
  v1.copy(P).applyMatrix4(S);q.setFromRotationMatrix(m2.extractRotation(S));v2.copy(D).applyQuaternion(q);const A=G.attributes.position,N=G.attributes.normal,J=G.attributes.skinIndex,W=G.attributes.skinWeight;let k=-1,s0=99
  for(let i=0;i<A.count;i++){let w=0,j=0;for(let c=0;c<4;c++){const x=W.array[i*4+c];if(x>w){w=x;j=J.array[i*4+c]}}if(!Z.includes(j-b))continue;const x=A.getX(i)-v1.x,y=A.getY(i)-v1.y,z=A.getZ(i)-v1.z,f=N.getX(i)*v2.x+N.getY(i)*v2.y+N.getZ(i)*v2.z,s=x*x+y*y+z*z+(f<.15?.05*(.15-f)+.02:0);if(s<s0){s0=s;k=i}}
  return k<0?null:{x:A.getX(k),y:A.getY(k),z:A.getZ(k),nx:N.getX(k),ny:N.getY(k),nz:N.getZ(k)}
 }
 C.partie=(nom,g)=>nom==='torse'?0:(nom==='bras'||nom==='avant'?6:14)-(g?1:0)
 const versMembre=(nom,g)=>{const f=g?-1:1;return (nom==='bras'?new T.Matrix4().makeBasis(V(-cos(A40),-f*sin(A40),0),V(f*sin(A40),-cos(A40),0),V(0,0,f)).setPosition(f*C.epaule[0],C.epaule[1],0):new T.Matrix4().makeBasis(V(-1,0,0),V(0,-1,0),V(0,0,1)).setPosition(f*C.hanche[0],C.hanche[1],0))}
 const coupe9={bras:.55*LB,jambe:.90*LJ},tailles=new Map()
 const passer=(g,M)=>{const c=g.clone();c.applyMatrix4(M);return c}
 function moignon9(nom,g,lod,couleur,sous=false){
  const cle=nom+(g?'-':'')+(lod?'~':'')+(sous?'s':'')+couleur;let o=tailles.get(cle);if(o)return o
  const M=versMembre(nom,g),q=saignee.trancher(passer(sous&&C.forme('sous-'+nom,lod,g)||C.forme(nom,lod,g),M.clone().invert()),coupe9[nom],1),y0=coupe9[nom],P=q.g.attributes.position,K=q.g.attributes.color,s=new T.Color(couleur),r=new T.Color(0x9a1019),B=[r.r/max(.004,s.r),r.g/max(.004,s.g),r.b/max(.004,s.b)]
  for(let i=0;i<P.count;i++){const a=atan2(P.getX(i),P.getZ(i)),k=clamp((P.getY(i)-(y0-.035-.04*(.5+.5*sin(a*3+1))-.05*max(0,sin(a*5+.4))))/.014)*.95;if(k)K.setXYZ(i,mix(K.getX(i),B[0],k),mix(K.getY(i),B[1],k),mix(K.getZ(i),B[2],k))}
  o={g:passer(q.g,M),coupe:saignee.coupe(q.moyen,couleur,{bord:q.bord,cle:'n'+cle})};o.g.clearGroups();if(tailles.size>24)tailles.clear();tailles.set(cle,o);return o
 }
 function calerCoupe(cap,W,inv,nom,g){m1.multiplyMatrices(W,inv).multiply(m2.copy(versMembre(nom,g)).multiply(m3.makeTranslation(0,coupe9[nom],0)));cap.matrixWorld.copy(m1);for(const m of cap.children)m.matrixWorld.multiplyMatrices(cap.matrixWorld,m.matrix)}
 const nus9=new WeakMap()
 C.panoplie=g=>{
  let o=nus9.get(g);if(o)return o
  const A=g.attributes,I=g.index.array,J=A.skinIndex,D=A.dye,rg=n=>joints.indexOf(n),peau=i=>D.getX(i)>15.5&&D.getX(i)<16.5,cotes=['R','L'].map(c=>{const u=rg('upper'+c);for(let i=0;i<I.length;i+=3)if(J.getX(I[i])===u&&peau(I[i]))return true;return false})
  o={g,cotes};nus9.set(g,o);if(!cotes[0]&&!cotes[1])return o
  const P=Array.from(A.position.array),N=Array.from(A.normal.array),K=Array.from(D.array),R9=Array.from(J.array),W=Array.from(A.skinWeight.array);let X=Array.from(I)
  cotes.forEach((nu,gauche)=>{
   if(!nu)return;const c=gauche?'L':'R',f=gauche?-1:1,[ep,ha,co,av,po]=['shoulder','upper','elbow','fore','fist'].map(n=>rg(n+c)),vieux=[],bouge=new Set(),X2=[]
   for(let i=0;i<X.length;i+=3){const j=J.getX(X[i]);if(peau(X[i])&&(j===ha||j===co||j===av||j===po)){if(j===av)vieux.push(X[i],X[i+1],X[i+2]);continue}if(j===ep&&Math.round(D.getX(X[i]))===hue.leather)continue;if(j===av)for(let k=0;k<3;k++)bouge.add(X[i+k]);X2.push(X[i],X[i+1],X[i+2])}
   X=X2
   const L=Array.from({length:14},()=>new T.Matrix4()),S=Array.from({length:C.os},()=>new T.Matrix4()),b=gauche?13:0,At=V(f*C.epaule[0],C.epaule[1],0),E=At.clone().addScaledVector(V(f*.35,-.92,.15).normalize(),LB),Q=E.clone().addScaledVector(V(f*.1,-.75,-.65).normalize(),LB),pole=E.clone().addScaledVector(At,-.5).addScaledVector(Q,-.5)
   cadre.scale.set(1,1,1);frame3(cadre,E,Q,pole);C.osBras(L,f,At,E,Q,pole.clone(),cadre.quaternion.clone().multiply(new T.Quaternion().setFromAxisAngle(Y0,f*TOR)));for(let i=1;i<9;i++)S[b+i].multiplyMatrices(L[i],inverses[b+i])
   const G=plier10(C.forme('bras',0,!!gauche),S),vers=(a9,b9)=>{const M=selon(new T.Matrix4(),a9,b9,pole).invert(),B=G.attributes.position,Z=[];for(let i=0;i<B.count;i++)Z.push(V().fromBufferAttribute(B,i).applyMatrix4(M));return Z}
   const rayons=(Z,m)=>y=>{let r9=0;for(const p of Z)if(abs(p.y-y)<.02){const q=hypot(p.x,p.z);if(q<m)r9=max(r9,q)}return r9||.09},neuf=rayons(vers(E,Q),.13),ancien=rayons(vieux.map(i=>V(P[i*3],P[i*3+1],P[i*3+2])),.2)
   for(const i of bouge){const y=P[i*3+1],q=hypot(P[i*3],P[i*3+2])||1e-4,y2=mix(-.048,.080,clamp((y+.13)/.2)),k=(neuf(max(y2,-.026))+.0035+clamp(q-ancien(y),0,.018))/q;P[i*3]*=k;P[i*3+1]=y2;P[i*3+2]*=k}
   const Zh=vers(At,E),ix=G.index.array,ray=new T.Ray(),t9=V(),n0=P.length/3,NB=22,coupe=[[-.019,.0015],[-.017,.0070],[0,.0095],[.017,.0070],[.019,.0015]],F=[];for(let i=0;i<ix.length;i+=3){const q=[Zh[ix[i]],Zh[ix[i+1]],Zh[ix[i+2]]];if(q.some(p=>p.y>-.15&&p.y<.02))F.push(q)}
   const sur=(y,h)=>{ray.origin.set(0,y,0);ray.direction.set(sin(h),0,cos(h));let m=9;for(const q of F){const p=ray.intersectTriangle(q[0],q[1],q[2],false,t9);if(p)m=min(m,max(.05,hypot(p.x,p.z)))}return min(m,.105)}
   for(let i=0;i<=NB;i++){const h=i/NB*tau;for(const [dy,e] of coupe){const y=-.084+.009*sin(h+.6)+dy,q=sur(y,h)+e;P.push(q*sin(h),y,q*cos(h));N.push(sin(h),dy*22,cos(h));K.push(hue.leather,.92-abs(dy)*9,0);R9.push(ha,0,0,0);W.push(1,0,0,0)}}
   for(let i=0;i<NB;i++)for(let k=0;k<coupe.length-1;k++){const u=n0+i*coupe.length+k,w=u+coupe.length;X.push(u,w,u+1,w,w+1,u+1)}
   for(let i=n0;i<P.length/3;i++){const l=1/hypot(N[i*3],N[i*3+1],N[i*3+2]);for(let k=0;k<3;k++)N[i*3+k]*=l}
  })
  const G9=new T.BufferGeometry(),set=(k,a9,n)=>G9.setAttribute(k,new T.BufferAttribute(a9,n));set('position',new Float32Array(P),3);set('normal',new Float32Array(N),3);set('dye',new Float32Array(K),3);set('skinIndex',new Uint16Array(R9),4);set('skinWeight',new Float32Array(W),4);G9.setIndex(new T.BufferAttribute(P.length/3>65535?new Uint32Array(X):new Uint16Array(X),1));Object.assign(G9.userData,g.userData,{pleine9:g});if(g.boundingSphere)G9.boundingSphere=g.boundingSphere;o.g=G9;nus9.set(G9,o);return o
 }
 const denuder9=p=>{if(!p.corps9||!p.suit?.isSkinnedMesh)return;const q=C.panoplie(p.suit.geometry.userData.pleine9||p.suit.geometry);p.corps9.nus=q.cotes;if(p.suit.geometry!==q.g)p.suit.geometry=q.g}
 {const c0=couper;couper=function(p){c0(p);denuder9(p)}}
 const muet9=new T.Layers();muet9.mask=0;muet9.muet=true;for(const k of ['set','enable','enableAll','toggle'])muet9[k]=()=>{};muet9.test=()=>false
 const cacher=m=>{m.layers=muet9},torse9=C.torse=p=>{if(!p.corps9)return;const t0=p.shorts.children[0];if(!p.tronc10)cacher(t0);else if(t0.layers.muet)t0.layers=new T.Layers();if(!p.tronc10)t0.geometry=C.forme('torse',p.corps9.lod)}
 const calme=new T.Sphere(V(0,.95,0),1.9)
 function monter(p){
  if(p.corps9||!p.chair||!C.pret)return;const lod=p.light?1:0,sq=new Squelette(p),fil=(nom,voir,forme,matiere)=>{
   const m=new T.SkinnedMesh(C.forme(nom,lod),p.skinMat);m.bind(sq,new T.Matrix4());m.boundingSphere=calme;m.castShadow=true;m.name=nom
   Object.defineProperty(m,'visible',{get:voir,set(v){if(this!==m)Object.defineProperty(this,'visible',{value:v,writable:true})}});Object.defineProperty(m,'geometry',{get:forme,set(){}});Object.defineProperty(m,'material',{get:matiere,set(){}});p.root.add(m);return m}
  const K=p.corps9={sq,lod},t0=p.shorts.children,membre=(o,nom)=>{const g=o.f<0,a=nom==='bras'?1:0,bande=nom==='bras'?2:1,plein=C.forme(nom,lod,g),sous=C.forme('sous-'+nom,lod,g)||plein,deux=[];for(const m of o.skin)cacher(m)
   return fil(nom,()=>o.skin[a].visible||nom==='bras'&&!!K.nus?.[g?1:0]&&p.outfit==='armure'&&!o.perdu,()=>o.perdu?moignon9(nom,g,lod,p.skinMat.color.getHex(),vetu(p)).g:o.chausse13?C.chausse(lod,g,vetu(p)):o.decouvert?C.entre(lod,g,o.decouvert):vetu(p)?sous:plein,()=>{if(o.chausse13&&!o.perdu&&K.braies)return K.braies.material;const s=o.skin[a].material;if(!o.bande)return s;deux[0]=s;deux[1]=o.skin[bande].material;return deux})}
  K.bras=p.hands.map(o=>membre(o,'bras'));K.jambes=p.legs.map(o=>membre(o,'jambe'));t0[0].name='torse';K.torse=fil('torse',()=>!p.tronc10&&p.shorts.visible&&t0[0].visible,()=>p.chemise9?.visible?nippes.gorge(lod):C.forme(vetu(p)?'sous-torse':'torse',lod),()=>t0[0].material);torse9(p);cacher(t0[1]);cacher(p.bare);for(const m of t0.slice(2))cacher(m)
  const lin=C.lin(p);K.braies=fil('braies',()=>(p.tronc10?!!p.tronc10.bassin&&p.tronc10.vus[1]&&(p.outfit!=='armure'||p.legs.some(l=>l.nu||l.perdu)):p.shorts.visible)&&vetu(p)!==false,()=>{const [g,d]=p.legs.map(l=>p.outfit==='armure'&&!l.nu&&!l.perdu);return g||d?C.retroussees(lod,d,g):C.forme('braies',lod)},()=>lin)
 }
 C.lin=p=>{
  const m=new T.MeshPhongMaterial({color:0xffffff,vertexColors:true,specular:0x0c0a07,shininess:6,side:T.DoubleSide}),pal=p.cloak?.userData.palette[hue.cloth]||new T.Vector4(.1,.2,.6,0),sali=p.cloak?.userData.scars.sali||{value:new T.Vector2()};m.customProgramCacheKey=()=>'lin9'
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{camp9:{value:pal},sali9:sali})
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float lin9;varying float vLin;varying vec3 vToile;').replace('#include <begin_vertex>','#include <begin_vertex>\nvLin=lin9;vToile=position;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
    varying float vLin;varying vec3 vToile;uniform vec4 camp9;uniform vec2 sali9;float tisse=0.,relief9=0.;
    // Un pli doux et vertical : son angle autour de la taille (0 devant), sa largeur, là où il s'éteint. Il tombe de la ceinture.
    float pli9(float a,float l,float y,vec3 P){float d=(atan(P.x,-P.z)-a)*.30/l;return exp(-d*d)*smoothstep(y,y+.13,P.y);}
    float brun9(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);float n=mod(dot(i,vec3(1.,57.,113.)),4096.);vec4 a=fract(sin(vec4(n,n+1.,n+57.,n+58.))*4375.5),b=fract(sin(vec4(n+113.,n+114.,n+170.,n+171.))*4375.5),c=mix(a,b,f.z);vec2 e=mix(c.xz,c.yw,f.x);return mix(e.x,e.y,f.y);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
    {vec3 P=vToile;float a=atan(P.x,-P.z)*.30,px=length(fwidth(P)),net=smoothstep(.0028,.0009,px);vec2 f=vec2(a,P.y)*1050.;tisse=(sin(f.x)*.5+.5)*(sin(f.y)*.5+.5)*net;float n=brun9(P*17.),g=brun9(P*61.);
     // Jamais de pli au milieu, ni devant ni derrière ; aucun ne descend jusqu'à la fourche.
     float q=pli9(.47,.021,.0,P)+.8*pli9(.92,.026,.03,P)+pli9(-.43,.023,.01,P)+.9*pli9(-.96,.024,-.01,P)+.9*pli9(1.44,.028,.0,P)+pli9(-1.52,.026,.02,P)+.5*pli9(2.02,.025,.02,P)+.4*pli9(2.46,.022,.04,P)+.5*pli9(-2.08,.026,.01,P)+.4*pli9(-2.52,.023,.04,P);q*=1.-smoothstep(.4,.6,vLin);relief9=.0098*q;
     // L'ourlet cousu : un point de fil tous les treize millimètres, à deux centimètres du bord ; de loin il se fond.
     float c=P.y-(${C.ourlet.toFixed(3)}),fil=atan(abs(P.x)-.2205,-P.z)*.145/.013,point=smoothstep(.0021,.0009,abs(c-.0185))*smoothstep(.34,.22,abs(fract(fil)-.5))*smoothstep(.0036,.0014,px)*step(vLin,.5)*step(-1.5,vLin);relief9-=.0006*point;
     vec3 lin=mix(vec3(.745,.650,.480),vec3(.790,.700,.530),n)*(.96+.07*g)*(1.-.10*net+.2*tisse)*(1.02-.09*q)*mix(vec3(1.),vec3(.62,.52,.40),point),bande=camp9.rgb*(.86+.26*n)*(1.-.12*net+.24*tisse);vec3 toile9=mix(lin,bande,smoothstep(.4,.6,vLin));
     if(vLin<-1.5){ // les chausses : une laine à côtes, une jarretière à la couleur de la cape, une pièce au genou droit ; les souliers, leur revers et leur semelle
       float h=atan((abs(P.x)-.222)*sign(P.x),-P.z),cote=.5+.5*sin(h*30.),y=P.y,b=-.497+.007*sin(h*2.+.7),loin=smoothstep(.0085,.0030,px);
       toile9=mix(vec3(.215,.136,.074),vec3(.285,.186,.104),n)*(.93+.12*g)*(1.-.10*net+.2*tisse)*(1.-.16*loin*(1.-cote));
       float G=smoothstep(.0135,.0118,abs(y+.350+.004*sin(h*2.+2.)));toile9=mix(toile9,bande*(1.-.25*smoothstep(.006,.0125,abs(y+.350))),G);
       vec2 q=vec2((P.x-.226)*1.03,y+.262);float dans=step(0.,-P.z)*step(0.,P.x)*smoothstep(.0405,.0390,max(abs(q.x+.10*q.y)*1.06,abs(q.y-.08*q.x))),bout=smoothstep(.0325,.0340,max(abs(q.x+.10*q.y)*1.06,abs(q.y-.08*q.x)))*step(.45,fract((abs(q.x)>abs(q.y)?q.y:q.x)*82.));
       toile9=mix(toile9,mix(vec3(.200,.215,.120),vec3(.070,.050,.030),bout*loin*.8)*(.9+.2*n),dans);
       float S=smoothstep(b+.0016,b-.0016,y),rev=smoothstep(b-.0245,b-.0215,y),sem=smoothstep(-.6865,-.6895,y);
       vec3 cuir=mix(vec3(.112,.055,.026),vec3(.165,.086,.040),brun9(P*19.))*(.88+.24*g);cuir=mix(cuir,cuir*vec3(1.75,1.62,1.45),rev);cuir*=1.-.45*smoothstep(.0022,.0006,abs(y-b+.0225))*loin;cuir=mix(cuir,vec3(.050,.030,.018),sem);
       toile9=mix(toile9,cuir,S);tisse*=1.-S;
       relief9+=(1.-S)*.0042*sin(y*235.+2.2*sin(h*1.6))*exp(-pow((y+.462)/.030,2.))+(1.-S)*.0030*sin(y*190.+1.5*h)*exp(-pow((y+.292)/.030,2.))*step(0.,P.z)+.0032*S*rev+.0016*G+.0012*dans;}
     diffuseColor.rgb*=toile9;
     if(sali9.x+sali9.y>.01){float k=smoothstep(.74-.42*sali9.y,1.-.34*sali9.y,brun9(P*8.+3.)*.6+n*.4)*min(1.,sali9.y*3.);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.115,.052)*(.7+.6*g),k*.75);if(sali9.x>.01){ // le sang : de larges éclaboussures aux bords ronds, bues par la toile, et des gouttes autour
       vec3 Q=vec3(.8*P.x-.6*P.z,P.y,.6*P.x+.8*P.z);Q+=.034*(vec3(brun9(Q*19.+3.),brun9(Q*19.+17.),brun9(Q*19.+31.))-.5);float s=brun9(Q*9.+9.)*.78+brun9(Q*24.+2.)*.22,l=.84-.26*sali9.x,k=smoothstep(l,l+.045,s),bord=smoothstep(l-.05,l,s)*(1.-k);
       vec3 G=Q*21.,I=floor(G),F=fract(G)-.5;float z=fract(sin(dot(I,vec3(12.99,78.23,37.72)))*4375.5);if(z<.30*sali9.x){vec3 o=vec3(fract(z*97.),fract(z*57.),fract(z*31.))-.5;float r=.16+.20*fract(z*13.);k=max(k,smoothstep(r,r-.09,length(F-o*.5)));}
       diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.98,.55,.50),bord*.7);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.36,.014,.018),vec3(.20,.006,.010),smoothstep(l+.03,l+.16,s)),k*.93);}}
     if(!gl_FrontFacing)diffuseColor.rgb*=vLin<-.5?.94:.42;}`)
    .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(!gl_FrontFacing&&vLin<-.5)normal=-normal;\n{vec2 dh=vec2(dFdx(tisse),dFdy(tisse))*.0007+vec2(dFdx(relief9),dFdy(relief9));vec3 qx=dFdx(-vViewPosition),qy=dFdy(-vViewPosition),r1=cross(qy,normal),r2=cross(normal,qx);float det=dot(qx,r1);normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}')}
  return m
 }
 C.moignon=moignon9
 {const i0=incarner;incarner=function(p){i0(p);monter(p);if(p.corps9)torse9(p)}}
 {const w0=wear;wear=function(p,kind,armed){const r=w0(p,kind,armed);if(p.corps9)torse9(p);return r}}
 {const t0=tournerCorps;tournerCorps=function(p){if(!p.corps9)t0(p)}}
 {const c0=capOf;capOf=function(p,o,r){
  if(!p.corps9)return c0(p,o,r);const c=p.skinMat.color.getHex();if(o.cap&&o.cap.peau10===c)return o.cap;if(o.cap)o.cap.removeFromParent()
  const q=moignon9(o.leg?'jambe':'bras',o.f<0,p.corps9.lod,c),g=o.cap=group(o.leg||p.body),m=new T.Mesh(q.coupe,saignee.matiereCoupe);g.peau10=c;g.y9=g.y10=0;g.add(m);return g}}
 {const d0=dressLimb;dressLimb=function(p,z){d0(p,z);if(!p.corps9)return;const o=(z.startsWith('bras')?p.hands:p.legs)[z.endsWith('G')?0:1];for(const m of o.skin)if(m.entier10){m.geometry=m.entier10;m.entier10=null}}}
 {const n0=notch;notch=function(p,z,n){n0(p,z,p.corps9?0:n)}}
 const envol=new Map()
 {const l0=limbMesh;limbMesh=function(p,z){
  if(!p.corps9)return l0(p,z);const nom=z.startsWith('bras')?'bras':'jambe',g=z.endsWith('G'),f=g?-1:1,c=p.skinMat.color.getHex(),cle=nom+(g?'-':'')+c;let q=envol.get(cle)
  if(!q){
   const L=Array.from({length:14},()=>new T.Matrix4()),S=Array.from({length:C.os},()=>new T.Matrix4()),b=g?13:0,h=nom==='bras'?.49:.47,A=V(0,h,0),y0=h-coupe9[nom]
   if(nom==='bras'){const E=V(0,h-LB,0),Q=E.clone().add(V(0,-cos(.62)*LB,-sin(.62)*LB));cadre.scale.set(1,1,1);frame3(cadre,E,Q,V(0,0,1));C.osBras(L,f,A,E,Q,V(0,.0,1),cadre.quaternion.clone().multiply(tw.clone().setFromAxisAngle(Y0,f*TOR)))}
   else{const K=V(0,h-LJ,0),P=K.clone().add(V(0,-cos(.55)*LJ,sin(.55)*LJ));selon(L[9],A,K,V(0,0,-1));selon(L[10],A,P,V(0,0,-1),.5,true,K);selon(L[11],K,P,V(0,0,-1));L[12].makeRotationX(-.75).setPosition(P);L[13].makeTranslation(0,h,0)}
   for(let i=1;i<14;i++)S[b+i].multiplyMatrices(L[i],inverses[b+i]);const G=plier10(C.forme(nom,0,g),S),T9=saignee.trancher(G,y0,1),r=saignee.souder([[T9.g,new T.Matrix4()]],c,(x,y,z)=>{const a=atan2(x,z),e=y0-.03-.05*(.5+.5*sin(a*3+1))-.05*max(0,sin(a*5+.4));return clamp((y-e)/.012)*.94})
   q={g:r,coupe:saignee.coupe(T9.moyen,c,{bord:T9.bord,cle:'v'+cle}),y:y0};if(envol.size>24)envol.clear();envol.set(cle,q)
  }
  const m=new T.Mesh(q.g,saignee.matiereChair),k=new T.Mesh(q.coupe,saignee.matiereCoupe);m.castShadow=true;k.position.y=q.y;m.add(k);return m}}
 C.poser=B=>{batir(C.lire(B));C.pret=true;const c0=chair;chair=function(nom,lod,g){return nom==='torse'?C.forme('torse',lod):c0(nom,lod,g)};for(const p of tousLesChevaliers())if(p.chair){incarner(p);denuder9(p)}}
 C.charger=async()=>{const r=await fetch('corps.txt?v=20');if(!r.ok)throw r.status;const s=atob((await r.text()).trim()),o=new Uint8Array(s.length);for(let i=0;i<s.length;i++)o[i]=s.charCodeAt(i);C.poser(await deplier(o.buffer))}
 if(typeof fetch==='function'&&typeof document.createElement==='function')C.charger().catch(()=>{})
}
//@@ mains.js
'use strict'
const mains27={on:true}
{
 const H=mains27,{hypot,sqrt,min,max,abs,sin,cos}=Math,lie=(a,b,k)=>{const h=max(k-abs(a-b),0)/k;return min(a,b)-h*h*k*.25}
 const D9=H.doigts=[
  {b:[-.089,-.046,.003],e:-.27,L:[.068,.048,.040],r:[.0330,.0315,.0292,.0262]},
  {b:[-.030,-.058,.000],e:-.085,L:[.076,.053,.042],r:[.0338,.0322,.0298,.0266]},
  {b:[.030,-.054,.000],e:.105,L:[.070,.049,.040],r:[.0328,.0312,.0288,.0258]},
  {b:[.086,-.038,.004],e:.31,L:[.054,.038,.034],r:[.0300,.0284,.0264,.0238]}],P9=H.pouce={b:[-.060,.066,.020],d:[[-.80,-.52,.30],[-.66,-.72,.22],[-.60,-.79,.12]],L:[.066,.056,.046],r:[.0420,.0375,.0345,.0300]}
 const norme=v=>{const l=hypot(...v)||1;return v.map(x=>x/l)},plus=(a,b,k=1)=>[a[0]+b[0]*k,a[1]+b[1]*k,a[2]+b[2]*k]
 const chaines=[...D9.map(o=>{const d=[sin(o.e),-cos(o.e),0],J=[o.b];for(const l of o.L)J.push(plus(J.at(-1),d,l));return {J,d:[d,d,d],r:o.r,n:[0,0,1]}}),(()=>{const J=[P9.b],d=P9.d.map(norme);P9.L.forEach((l,i)=>J.push(plus(J.at(-1),d[i],l)));return {J,d,r:P9.r,n:norme([.42,-.10,.90])}})()]
 H.chaines=chaines
 const cone=(x,y,z,A,B,ra,rb)=>{const bx=B[0]-A[0],by=B[1]-A[1],bz=B[2]-A[2],px=x-A[0],py=y-A[1],pz=z-A[2],u=min(1,max(0,(px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz)));return hypot(px-bx*u,py-by*u,pz-bz*u)-(ra+(rb-ra)*u)},boule=(x,y,z,c,r,sx=1,sy=1,sz=1)=>{const a=(x-c[0])/sx,b=(y-c[1])/sy,d=(z-c[2])/sz,l=hypot(a,b,d);return (l-r)*min(sx,sy,sz)}
 const pas=(a,b,v)=>{const u=min(1,max(0,(v-a)/(b-a)));return u*u*(3-2*u)}
 const paume=(x,y,z)=>{
  const w=.052+.036*pas(.125,-.005,y),e=.020+.005*pas(-.05,.05,y),qx=abs(x)-w,qy=abs(y-.036)-.070,qz=abs(z+.002)-e,r=.029;let d=hypot(max(qx,0),max(qy,0),max(qz,0))+min(max(qx,qy,qz),0)-r
  d=lie(d,cone(x,y,z,[0,.085,-.002],[0,.138,-.002],.0660,.0735),.040)
  d=lie(d,boule(x,y,z,[-.050,.046,.030],.040,1,1.25,.86),.030);d=lie(d,boule(x,y,z,[.058,.036,.022],.036,.86,1.55,.88),.030)
  for(const o of D9)d=lie(d,boule(x,y,z,[o.b[0]*.98,o.b[1]+.010,-.012],.0285),.022)
  return -lie(-d,boule(x,y,z,[.006,-.004,.088],.046,1.25,1.35,1),.030)}
 const doigt=(x,y,z,c)=>{let d=9;for(let i=0;i<3;i++){const e=cone(x,y,z,c.J[i],c.J[i+1],c.r[i],c.r[i+1]);d=i?lie(d,e,.008):e}const J=c.J[3],D=c.d[2],n=c.n,b=c.r[3];return lie(d,boule(x,y,z,[J[0]-D[0]*.012+n[0]*.006,J[1]-D[1]*.012+n[1]*.006,J[2]-D[2]*.012+n[2]*.006],b*.98),.012)}
 const forme=H.forme=(x,y,z)=>{const p=paume(x,y,z);let d=p;for(let i=0;i<5;i++)d=min(d,lie(p,doigt(x,y,z,chaines[i]),i<4?.020:.034));return d}
 const LO=[-.250,-.292,-.098],HI=[.150,.222,.112],os=16,tenue=v=>min(1,max(0,v))
 function* mailler(h){
  const n=[0,1,2].map(i=>Math.ceil((HI[i]-LO[i])/h)+1),[nx,ny,nz]=n,F=new Float32Array(nx*ny*nz),at=(i,j,k)=>(k*ny+j)*nx+i,g=3,pres=h*g*1.05
  F.fill(1);const vu=new Uint8Array(nx*ny*nz),lire=(i,j,k)=>{const q=at(i,j,k);if(!vu[q]){vu[q]=1;F[q]=forme(LO[0]+i*h,LO[1]+j*h,LO[2]+k*h)}return F[q]}
  for(let k=0;k<nz;k+=g)for(let j=0;j<ny;j+=g){yield;for(let i=0;i<nx;i+=g){const c=forme(LO[0]+(i+g/2)*h,LO[1]+(j+g/2)*h,LO[2]+(k+g/2)*h);if(abs(c)>pres){if(c<0)for(let z=k;z<=k+g&&z<nz;z++)for(let y=j;y<=j+g&&y<ny;y++)for(let x=i;x<=i+g&&x<nx;x++){const q=at(x,y,z);if(!vu[q])F[q]=-1}continue}for(let z=k;z<=k+g&&z<nz;z++)for(let y=j;y<=j+g&&y<ny;y++)for(let x=i;x<=i+g&&x<nx;x++)lire(x,y,z)}}
  const P=[],I=[],ici=new Int32Array(nx*ny*nz).fill(-1),coin=[[0,0,0],[1,0,0],[0,1,0],[1,1,0],[0,0,1],[1,0,1],[0,1,1],[1,1,1]],arete=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]]
  for(let k=0;k<nz-1;k++,yield)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let s=0;const V9=coin.map(([a,b,c],m)=>{const v=F[at(i+a,j+b,k+c)];if(v<0)s|=1<<m;return v});if(!s||s===255)continue;let x=0,y=0,z=0,c=0;for(const [a,b] of arete){if((s>>a&1)===(s>>b&1))continue;const u=V9[a]/(V9[a]-V9[b]);x+=coin[a][0]+(coin[b][0]-coin[a][0])*u;y+=coin[a][1]+(coin[b][1]-coin[a][1])*u;z+=coin[a][2]+(coin[b][2]-coin[a][2])*u;c++}
   ici[at(i,j,k)]=P.length/3;P.push(LO[0]+(i+x/c)*h,LO[1]+(j+y/c)*h,LO[2]+(k+z/c)*h)}
  const q4=(a,b,c,d,sens)=>{if(a<0||b<0||c<0||d<0)return;sens?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)}
  for(let k=1;k<nz-1;k++,k%6||(yield))for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const v=F[at(i,j,k)]<0;if(v!==F[at(i+1,j,k)]<0)q4(ici[at(i,j-1,k-1)],ici[at(i,j,k-1)],ici[at(i,j,k)],ici[at(i,j-1,k)],v);if(v!==F[at(i,j+1,k)]<0)q4(ici[at(i-1,j,k-1)],ici[at(i-1,j,k)],ici[at(i,j,k)],ici[at(i,j,k-1)],v);if(v!==F[at(i,j,k+1)]<0)q4(ici[at(i-1,j-1,k)],ici[at(i,j-1,k)],ici[at(i,j,k)],ici[at(i-1,j,k)],v)}
  const N=new Float32Array(P.length),e=.0016;for(let v=0;v<P.length;v+=3){if(v%360===0)yield;let x=P[v],y=P[v+1],z=P[v+2],a,b,c;for(let t9=0;t9<2;t9++){const d=forme(x,y,z);a=forme(x+e,y,z)-forme(x-e,y,z);b=forme(x,y+e,z)-forme(x,y-e,z);c=forme(x,y,z+e)-forme(x,y,z-e);const l=hypot(a,b,c)||1;a/=l;b/=l;c/=l;const k=max(-h*.6,min(h*.6,d));x-=a*k;y-=b*k;z-=c*k}P[v]=x;P[v+1]=y;P[v+2]=z;N[v]=a;N[v+1]=b;N[v+2]=c}
  return {P,N,I}}
 function ongles(m,J,W,K){const P=[...m.P],N=[...m.N],I=[...m.I],J9=[...J],W9=[...W],K9=[...K],nu=8,nv=6
  chaines.forEach((c,q)=>{const D=c.d[2],n=c.n.map(v=>-v),o=c.J[3],R9=c.r[3],k0=n[0]*D[0]+n[1]*D[1]+n[2]*D[2],up=norme(plus(n,D,-k0)),la=[up[1]*D[2]-up[2]*D[1],up[2]*D[0]-up[0]*D[2],up[0]*D[1]-up[1]*D[0]],d0=P.length/3
   for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=i/nu*2-1,v=j/nv*2-1,w=sqrt(max(0,1-.50*v**4*(v>0?1.2:1)))*(1-.06*v),a=u*w*.74,b=v*.80*R9+R9*.12,ch=a*1.05,bord=max(abs(u),abs(v)),haut=.0024*(1-bord**6),R8=(R9+(c.r[2]-R9)*max(0,-b)/c.r[2]*.9)*.985+haut,l=[0,1,2].map(t9=>o[t9]+D[t9]*b*.92+(la[t9]*sin(ch)+up[t9]*cos(ch))*R8+up[t9]*(-.16*R9*max(0,b/R9)**2)),nn=norme([0,1,2].map(t9=>la[t9]*(sin(ch)+.45*u**5)+up[t9]*cos(ch)+D[t9]*(.10+.45*v**5)))
    P.push(...l);N.push(...nn);J9.push(1+q*3+2,0,0,0);W9.push(1,0,0,0);const lu=pas(-.42,-.62,v-.12*(1-u*u)),br=pas(.86,1,bord),bout=pas(.74,.92,v);K9.push(1.16+.06*lu-.34*br,1.06+.18*lu+.14*bout-.46*br,1.04+.24*lu+.20*bout-.46*br)}
   for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const e=d0+j*(nu+1)+i,f=e+nu+1;I.push(e,f,e+1,e+1,f,f+1)}})
  return {P,N,I,J:new Uint8Array(J9),W:new Float32Array(W9),K:new Float32Array(K9)}}
 function* habiller(m){
  const n=m.P.length/3,J=new Uint8Array(n*4),W=new Float32Array(n*4),K=new Float32Array(n*3)
  for(let v=0;v<n;v++){if(v%160===0)yield;const x=m.P[v*3],y=m.P[v*3+1],z=m.P[v*3+2],nx=m.N[v*3],ny=m.N[v*3+1],nz=m.N[v*3+2],p=paume(x,y,z);let q=-1,e=9;for(let i=0;i<5;i++){const d=doigt(x,y,z,chaines[i]);if(d<e){e=d;q=i}}
   const c=chaines[q],w=[0,0,0,0];{let s=-9;const A=c.J,rel=(j)=>(x-A[j][0])*c.d[min(2,j)][0]+(y-A[j][1])*c.d[min(2,j)][1]+(z-A[j][2])*c.d[min(2,j)][2],l=q===4?[.020,.022,.018]:[.022,.019,.016]
    const a=pas(-l[0],l[0],rel(0))*pas(.012,-.006,e-p),b=pas(-l[1],l[1],rel(1))*a,d=pas(-l[2],l[2],rel(2))*b;w[0]=1-a;w[1]=a-b;w[2]=b-d;w[3]=d}
   for(let k=0;k<4;k++){J[v*4+k]=k?1+q*3+k-1:0;W[v*4+k]=w[k]}
   let r=1,g=1,b=1;const teinte=(R9,G9,B9,k)=>{r*=1+(R9-1)*k;g*=1+(G9-1)*k;b*=1+(B9-1)*k};{const D=c.d[2],n9=c.n,bx=x-c.J[3][0],by=y-c.J[3][1],bz=z-c.J[3][2],le=bx*D[0]+by*D[1]+bz*D[2],dos=-(nx*n9[0]+ny*n9[1]+nz*n9[2])
     teinte(1.04,.90,.88,.55*pas(-.030,.004,le)*pas(.2,-.4,dos))
     for(let k=0;k<3;k++){const A=c.J[k],d9=c.d[k],t9=(x-A[0])*d9[0]+(y-A[1])*d9[1]+(z-A[2])*d9[2]-(k?0:.022);if(e<p+.012){teinte(.80,.66,.60,.42*pas(.0042,.0010,abs(t9))*pas(.1,-.5,dos)*(q<4||k?1:0));teinte(1.05,.90,.87,.42*pas(.020,.002,abs(t9))*pas(.3,.9,dos))}}}
   if(p<e-.004){
    const ligne=(f,k)=>teinte(.80,.66,.61,k*pas(.0036,.0008,abs(f))*pas(.45,.9,nz));ligne(hypot(x+.112,y-.030)-.086,.5*pas(.125,.05,y));ligne(y+.004-.22*(x+.03)-1.6*(x+.01)**2,.42*pas(.085,.06,abs(x)));ligne(y+.026-.10*x-2.2*(x-.03)**2,.36*pas(.085,.06,abs(x)));teinte(1.03,.94,.92,.35*pas(.4,.9,nz))}
   K[v*3]=r;K[v*3+1]=g;K[v*3+2]=b}
  return ongles(m,J,W,K)}
 const moules=new Map(),chantiers=new Map(),ouvrir=h=>{let c=chantiers.get(h);if(!c)chantiers.set(h,c=(function*(){moules.set(h,yield* habiller(yield* mailler(h)))})());return c},finir=h=>{const c=ouvrir(h);while(!moules.has(h))c.next();return moules.get(h)}
 H.preparer=function*(h=.0085){const c=ouvrir(h);while(!moules.has(h)){c.next();yield}H.moule(false,h);yield;H.moule(true,h)};H.pret=(h=.0085)=>moules.has('-'+h)
 H.moule=(gauche=false,h=.0085)=>{const cle=(gauche?'-':'')+h;let g=moules.get(cle);if(g)return g;const m=finir(h);const n=m.P.length/3,P=Float32Array.from(m.P),N=Float32Array.from(m.N),I=Uint16Array.from(m.I);if(gauche){for(let i=0;i<n;i++){P[i*3]*=-1;N[i*3]*=-1}for(let i=0;i<I.length;i+=3){const a=I[i];I[i]=I[i+1];I[i+1]=a}}
  g=new T.BufferGeometry();for(const [k,A,w] of [['position',P,3],['normal',N,3],['color',m.K,3],['skinIndex',m.J,4],['skinWeight',m.W,4]])g.setAttribute(k,new T.BufferAttribute(A,w));g.setIndex(new T.BufferAttribute(I,1));g.boundingSphere=new T.Sphere(new T.Vector3(0,-.04,.02),.42);moules.set(cle,g);return g}
 const X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3(),mo=new T.Matrix4(),cadres=chaines.map(c=>c.d.map((d,i)=>{Y.set(-d[0],-d[1],-d[2]);Z.set(...c.n).addScaledVector(Y,-Y.dot(Z)).normalize();X.crossVectors(Y,Z);return new T.Matrix4().makeBasis(X,Y,Z).setPosition(...c.J[i])}))
 H.squelette=(gauche=false)=>{const B=[new T.Bone()],M=new T.Matrix4().makeScale(-1,1,1),W=[new T.Matrix4()];cadres.forEach((L,q)=>L.forEach((m,i)=>{const w=m.clone();if(gauche)w.premultiply(M).multiply(M);const o=new T.Bone(),pa=i?1+q*3+i-1:0,l=W[pa].clone().invert().multiply(w);l.decompose(o.position,o.quaternion,o.scale);o.userData.q0=o.quaternion.clone();B[pa].add(o);B.push(o);W.push(w)}));return {os:B,sq:new T.Skeleton(B,W.map(w=>w.clone().invert()))}}
 const D4=(e,a,b,c,d=0)=>[0,1,2,3].map(i=>[e,a+d*i,b+d*i*.6,c]),G=H.gestes={
  plat:{d:D4(.62,-.10,.07,.05),p:[-.05,.10,-.10,.05,.02]},
  souple:{d:D4(.42,.38,.42,.26,.05),p:[.10,-.10,.05,.22,.18]},
  poing:{d:D4(.05,1.42,1.62,.80),p:[.62,-1.02,.42,.62,.62]},
  manche:{d:D4(.06,1.18,1.40,.62,.03),p:[.50,-.86,.30,.48,.42]},
  couteau:{d:[[.05,1.02,1.18,.52],[.05,1.14,1.34,.60],[.05,1.20,1.42,.64],[.05,1.26,1.48,.68]],p:[.30,-.62,.02,.10,.06]},
  anse:{d:D4(.20,.62,1.05,.52),p:[.18,-.30,.20,.30,.22]},
  pince:{d:[[.10,.92,.72,.28],[.0,1.02,.66,.24],[.15,1.02,1.02,.44],[.28,.98,1.10,.46]],p:[.44,-.66,.22,.34,.30]},
  griffe:{d:D4(.18,.42,1.22,.52),p:[.36,-.52,.20,.40,.40]},
  appui:{d:D4(.45,-.16,.26,.20),p:[.02,-.05,.0,.12,.10]},
  pose:{d:D4(.38,-.02,.16,.12,.03),p:[-.02,.02,.0,.12,.10]},
  ouvre:{d:D4(.55,.18,.24,.14,.03),p:[-.06,.05,-.05,.10,.06]},
  panse:{d:D4(.42,.10,.24,.18,.02),p:[-.12,.32,-.30,.06,.02]},
  bord:{d:D4(.45,.16,.30,.22,.02),p:[.42,-.10,.20,.16,.10]},
  coupe:{d:D4(.10,.34,.34,.22,.03),p:[.06,-.22,.10,.16,.12]},
  pense:{d:[[.20,.22,.20,.10],[.05,1.15,1.35,.60],[.05,1.25,1.45,.65],[.05,1.32,1.50,.70]],p:[-.10,.35,-.30,.06,.02]},
  frotte:{d:[[.10,.86,.94,.36],[.0,.94,.86,.32],[.15,1.02,1.02,.44],[.28,.98,1.10,.46]],p:[.50,-.80,.34,.44,.40]}}
 const eu=new T.Euler(),qa=new T.Quaternion(),qb=new T.Quaternion(),aX=new T.Vector3(1,0,0),aZ=new T.Vector3(0,0,1)
 H.plier=(m,pose,k=1)=>{const g=typeof pose==='string'?G[pose]:pose,s=m.gauche?-1:1,aller=(o)=>{k<1?o.quaternion.slerp(qa,k):o.quaternion.copy(qa)};m.ferme=g.d[1][1]+g.d[1][2]>1.5
  for(let q=0;q<4;q++){const F=g.d[q];for(let i=0;i<3;i++){const o=m.os[1+q*3+i];qa.copy(o.userData.q0);if(!i)qa.premultiply(qb.setFromAxisAngle(aZ,s*D9[q].e*(F[0]-1)));qa.multiply(qb.setFromAxisAngle(aX,-F[i+1]));aller(o)}}
  const F=g.p;for(let i=0;i<3;i++){const o=m.os[13+i];qa.copy(o.userData.q0);if(i)qa.multiply(qb.setFromAxisAngle(aX,-F[i+2]));else qa.multiply(qb.setFromEuler(eu.set(-F[0],s*-F[1],s*-F[2],'YXZ')));aller(o)}}
 const melange={d:[[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0]],p:[0,0,0,0,0]};H.meler=(A,B,u)=>{const a=G[A]||A,b=G[B]||B;for(let q=0;q<4;q++)for(let i=0;i<4;i++)melange.d[q][i]=a.d[q][i]+(b.d[q][i]-a.d[q][i])*u;for(let i=0;i<5;i++)melange.p[i]=a.p[i]+(b.p[i]-a.p[i])*u;return melange}
 H.faire=(gauche,matiere,h)=>{const {os,sq}=H.squelette(gauche),m=new T.SkinnedMesh(H.moule(gauche,h),matiere);m.add(os[0]);m.bind(sq,new T.Matrix4());m.frustumCulled=false;m.castShadow=true;return Object.assign(m,{os,gauche})}
 H.creux={plat:[0,-.020,.052],souple:[0,-.03,.060],poing:[0,-.052,.046],manche:[-.004,-.058,.050],couteau:[-.004,-.056,.050],anse:[0,-.050,.056],pince:[-.040,-.118,.112],griffe:[0,-.112,.088],appui:[0,-.010,.050],pose:[0,-.030,.048],ouvre:[0,-.03,.055],panse:[0,-.050,.052],bord:[0,-.075,.050],coupe:[0,-.030,.062],pense:[-.090,-.170,.012],frotte:[-.040,-.118,.112]}
 const BRAS=.34,POIGNET=[0,.138,-.002],AVANT=.206
 if(typeof corpsNu==='object'&&corpsNu.suivre&&!R.software){
  const s0=corpsNu.suivre,un=new T.Vector3(.0001,.0001,.0001),po=new T.Vector3(),qo=new T.Quaternion(),ec=new T.Vector3();corpsNu.suivre=(p,sq=p.corps9.sq,droit)=>{s0(p,sq,droit);const L=p.mains27;if(L)for(const o of L){if(!o.la)continue;const b=(o.i?0:13)+8;sq.bones[b].matrixWorld.decompose(po,qo,ec);po.copy(o.W).applyMatrix4(p.body.matrixWorld);sq.bones[b].matrixWorld.compose(po,qo,un)}}
  const bracelet=M=>{const c=0x6b3f22,o=0xd9a441,r9=y=>.0826+.150*max(0,y);M.lathe(0,0,0,[[.060,-.006],[.0752,-.012],[.0790,-.0165],[.0824,-.0140],[.0838,-.004],[r9(.036)+.0008,.036],[r9(.060)+.0014,.060],[r9(.068)-.0002,.068],[r9(.069)-.0070,.069]],c,g9.cuir,32);for(const y of [-.006,.060])M.lathe(0,y,0,[[r9(y)+.0002,-.0032],[r9(y)+.0030,0],[r9(y)+.0002,.0032]],mixColor(c,0x1c0d05,.45),g9.mat,32);for(let i=0;i<5;i++){const y=.001+i*.013,z=-r9(y);for(const k of [-1,1])M.strand([[k*.021,y-.004,z+.0030],[0,y,z-.0032],[-k*.021,y+.004,z+.0030]],()=>.0024,0xd9b46a,g9.etoffe,5);for(const k of [-1,1])M.ball(k*.0225,y+.004*k,z+.0026,.0031,.0031,.0024,o,g9.metal,6)}}
  H.prendre=p=>{if(p.mains27||!p.corps9)return p.mains27;const L=[0,1].map(i=>{const m=H.faire(!i,p.skinMat),b=group(p.body);p.body.add(m);const br=typeof gantelet27==='object'&&gantelet27.bracelet(p);if(br)b.add(br);else{const M=metier9();bracelet(M);M.build(b,{cast:true})}H.plier(m,'souple');m.visible=b.visible=false;return {i,m,b,la:false,W:new T.Vector3(),E:new T.Vector3(),O:new T.Vector3(),Q:new T.Quaternion(),neuf:true}});return p.mains27=L}
  H.lacher=p=>{for(const o of p.mains27||[]){o.m.removeFromParent();o.m.skeleton.dispose();o.b.removeFromParent();o.b.traverse(q=>q.geometry?.attributes.dye||q.geometry?.dispose());p.hands[o.i].b.fist.scale.setScalar(1)}p.mains27=null}
  const BU=H.buste={w:.396,e:.276,p:2.6,bas:-.24,haut:.60},N9=new T.Vector3(),R1=.074,enfonce=H.enfonce=(x,y,z,r)=>{if(y<BU.bas-r||y>BU.haut)return 0;const k=y>.46?1-.55*((y-.46)/.14)**2:1,X=abs(x)/(BU.w*(y>.46?1-.10*(y-.46)/.14:1)),Z=abs(z)/(BU.e*k),q=Math.pow(Math.pow(X,BU.p)+Math.pow(Z,BU.p),1/BU.p)||1e-4,l=hypot(x,z),d=l*(1/q-1)+r;if(d<=0)return 0;N9.set(Math.sign(x)*Math.pow(X,BU.p-1)/BU.w,0,Math.sign(z)*Math.pow(Z,BU.p-1)/BU.e);if(N9.lengthSq()<1e-6)N9.set(0,0,-1);N9.normalize();return d}
  const PTS=H.points=[[0,-.030,.010,.074],[-.05,-.110,.020,.040],[.05,-.110,.020,.040],[-.13,.0,.05,.030],[0,.138,-.002,.070],[-.02,-.170,.022,.032],[-.04,-.215,.026,.026],[-.122,-.180,.022,.028],[.112,-.145,.022,.028]],c9=new T.Vector3(),g9_=new T.Vector3(),dehors=H.dehors=(O,Q,f,ferme)=>{for(let t9=0;t9<5;t9++){let m=0;for(const [x,y,z,r] of PTS){if(ferme&&y<-.12)continue;c9.set(x*f,y,z).applyQuaternion(Q).add(O);const d=enfonce(c9.x,c9.y,c9.z,r);if(d>m){m=d;g9_.copy(N9)}}if(m<.001)return;O.addScaledVector(g9_,m)}}
  const entre=(A,E,W)=>{let m=0;for(const u of [.55,.8]){c9.lerpVectors(A,E,u);m=max(m,enfonce(c9.x,c9.y,c9.z,.066)*.6)}for(const u of [0,.25,.5,.75,1]){c9.lerpVectors(E,W,u);m=max(m,enfonce(c9.x,c9.y,c9.z,R1))}return m}
  const c9e=new T.Vector3(),A=new T.Vector3(),n=new T.Vector3(),u=new T.Vector3(),v=new T.Vector3(),w=new T.Vector3(),pole=new T.Vector3()
  H.poser=(p,i,O,Q,coude,d=0)=>{const L=p.mains27,o=L?.[i],arm=p.hands[i];if(!o||arm.perdu)return;const f=arm.f;o.la=true;o.m.visible=o.b.visible=true;arm.b.fist.scale.setScalar(1e-4);A.copy(arm.shoulder.position);if(H.plein!==false)dehors(O=o.O.copy(O),Q,f,o.m.ferme);w.set(...POIGNET).applyQuaternion(Q).add(O);n.subVectors(w,A);let l=n.length();const M=BRAS+AVANT-.004;if(l>M){v.copy(n).multiplyScalar(M/l-1);w.add(v);O=o.O.copy(O).add(v);if(H.plein!==false){c9e.copy(O);dehors(O,Q,f,o.m.ferme);w.add(c9e.subVectors(O,c9e))}n.subVectors(w,A);l=min(M,n.length())}
   n.divideScalar(l);pole.set(coude?coude[0]:f*.86,coude?coude[1]:-.42,coude?coude[2]:.22);pole.addScaledVector(n,-pole.dot(n)).normalize();if(d&&o.po){v.copy(o.po).addScaledVector(n,-o.po.dot(n));if(v.lengthSq()>1e-4){v.normalize();pole.lerp(v,Math.exp(-d*11));if(pole.lengthSq()<1e-3)pole.copy(v);pole.normalize()}}(o.po??=new T.Vector3()).copy(pole);const c=clamp((BRAS*BRAS+l*l-AVANT*AVANT)/(2*BRAS*l),-1,1),coudeA=h=>{X.copy(pole).applyAxisAngle(n,h);return o.E.copy(A).addScaledVector(n,BRAS*c).addScaledVector(X,BRAS*sqrt(1-c*c))};
   {let but=0;if(H.plein!==false){let m=entre(A,coudeA(0),w);if(m>.002){let note=m*30;for(let k=1;k<=22;k++)for(const s of [1,-1]){const h=s*k*.075,q=entre(A,coudeA(h),w)*30+abs(h)*.55;if(q<note){note=q;but=h}}}}o.vire=d?(o.vire||0)+(but-(o.vire||0))*(1-Math.exp(-d*(abs(but)>abs(o.vire||0)?48:9))):but;coudeA(o.vire);pole.copy(X)}
   u.subVectors(w,o.E).normalize();o.W.copy(w);v.copy(o.E).addScaledVector(u,BRAS);(o.V??=new T.Vector3()).copy(v)
   arm.elbow.position.copy(o.E);arm.hand.position.copy(v);bone(arm.upper,A,o.E);bone(arm.fore,o.E,v);ferrer13(arm.b,A,o.E,v,pole);o.m.position.copy(O);o.m.quaternion.copy(Q);X.copy(pole).addScaledVector(u,-pole.dot(u)).normalize().negate();Y.copy(u).negate();Z.crossVectors(X,Y).normalize();X.crossVectors(Y,Z);mo.makeBasis(X,Y,Z);o.b.quaternion.setFromRotationMatrix(mo);o.b.position.copy(w)}
  const px=new T.Vector3(),py=new T.Vector3(),pz=new T.Vector3()
  H.serrer=(f,axe,y,q,plie=.75)=>{const s=clamp(axe.dot(y),-plie,plie),c=sqrt(1-s*s);pz.copy(axe).addScaledVector(y,-axe.dot(y));if(pz.lengthSq()<1e-4)pz.set(-f,0,0).addScaledVector(y,f*y.x);pz.normalize();px.copy(pz).multiplyScalar(-f*c).addScaledVector(y,-f*s);py.copy(y).multiplyScalar(c).addScaledVector(pz,-s);pz.crossVectors(px,py);return q.setFromRotationMatrix(mo.makeBasis(px,py,pz))}
  H.empoigner=(f,D,paume,biais,q)=>{px.copy(D).multiplyScalar(-f);pz.copy(paume).addScaledVector(px,-paume.dot(px)).normalize();py.crossVectors(pz,px);const c=cos(biais),s=sin(biais);cu.copy(px);px.multiplyScalar(c).addScaledVector(py,-f*s);py.multiplyScalar(c).addScaledVector(cu,f*s);return q.setFromRotationMatrix(mo.makeBasis(px,py,pz))}
  const cE=new T.Vector3(),cn=new T.Vector3(),cp=new T.Vector3(),cw=new T.Vector3(),cu=new T.Vector3(),cr=new T.Vector3(),cf=new T.Vector3(),hx=new T.Vector3(),hy=new T.Vector3(),hz=new T.Vector3(),qr=new T.Quaternion(),b1=new T.Vector3(),b2=new T.Vector3(),b3=new T.Vector3()
  const LIM=H.poignet={petit:.50,pouce:.30,dos:.60,paume:.60}
  const SOU={appui:.25,pose:.25,plat:.5,panse:.45,bord:.5,griffe:.6,coupe:.7,pense:.6},depasse=(x,a9,b9)=>x>b9?x-b9:x<a9?x-a9:0
  const angles=(e,f)=>{const y=e.dot(hy);bras27.lat=Math.atan2(e.dot(hx)*f,y);bras27.fl=Math.asin(clamp(e.dot(hz),-1,1));const a9=depasse(bras27.lat,-LIM.petit,LIM.pouce),b9=depasse(bras27.fl,-LIM.dos,LIM.paume);return .45*bras27.lat*bras27.lat+.30*bras27.fl*bras27.fl+9*(a9*a9+b9*b9)}
  const bras27={lat:0,fl:0,h:0,cout:0}
  const accouder=(epaule,pole9,f,q,m,dur,h0,pas9=.16,N=10)=>{
   cn.subVectors(cw,epaule);const L=cn.length(),l=min(BRAS+AVANT-.006,L);cn.divideScalar(L||1);cp.copy(pole9).addScaledVector(cn,-pole9.dot(cn));if(cp.lengthSq()<1e-6)cp.set(0,-1,0).addScaledVector(cn,cn.y);cp.normalize();cr.crossVectors(cn,cp);const co=clamp((BRAS*BRAS+l*l-AVANT*AVANT)/(2*BRAS*l),-1,1),si=BRAS*sqrt(1-co*co)
   hx.set(1,0,0).applyQuaternion(q.Q);hy.set(0,1,0).applyQuaternion(q.Q);hz.set(0,0,1).applyQuaternion(q.Q);let mieux=1e9,hm=0
   const essai=h=>{cE.copy(epaule).addScaledVector(cn,BRAS*co).addScaledVector(cp,si*cos(h)).addScaledVector(cr,si*sin(h));cf.subVectors(cE,cw).normalize();let k=angles(cf,f)+.10*h*h+(h0===undefined?0:.30*(h-h0)*(h-h0));const haut=cE.y-epaule.y+.07,leve=cE.y-cw.y-.09;if(haut>0)k+=90*haut*haut;if(leve>0)k+=22*leve*leve
    if(m){b1.copy(cE).applyMatrix4(m);b2.copy(cw).applyMatrix4(m);b3.copy(epaule).applyMatrix4(m);let e=0;for(const u9 of [0,.35,.7]){c9.lerpVectors(b1,b2,u9);e=max(e,enfonce(c9.x,c9.y,c9.z,R1))}c9.lerpVectors(b3,b1,.75);e=max(e,.6*enfonce(c9.x,c9.y,c9.z,.066));k+=40*e}
    if(dur)k+=40*dur(cE,cw);return k}
   for(let i=-N;i<=N;i++){const h=i*pas9,k=essai(h);if(k<mieux){mieux=k;hm=h}}
   for(const e of [.5,.25])for(const s9 of [-1,1]){const h=hm+s9*e*pas9,k=essai(h);if(k<mieux){mieux=k;hm=h}}
   essai(hm);bras27.h=hm;bras27.cout=mieux;return mieux}
  H.chercher=(epaule,pole9,f,q,m=null,dur=null)=>{
   const c=H.creux[q.geste],placer=()=>{q.O.copy(q.P).sub(cu.set(c[0]*f,c[1],c[2]).applyQuaternion(q.Q));cw.set(...POIGNET).applyQuaternion(q.Q).add(q.O)},vu=q.vuC===q.cle&&q.vuG===q.geste,h0=vu?q.h9:undefined;q.pole??=new T.Vector3()
   if(q.biais){
    if(!vu||q.ro===undefined){q.ro=0;q.be=q.biais;let mieux=1e9,R9=0,B9=q.biais;const RO=q.roule??1.4;for(let i=-7;i<=7;i++)for(const b9 of [-.20,-.05,.10]){const r9=i*RO/7;cu.copy(q.vers).applyAxisAngle(q.D,r9);H.empoigner(f,q.D,cu,q.biais+b9,q.Q);placer();const k=accouder(epaule,pole9,f,q,m,dur,undefined,.32,5)+.12*r9*r9+.5*b9*b9;if(k<mieux){mieux=k;R9=r9;B9=q.biais+b9}}q.ro=R9;q.be=B9}
    let mieux=1e9,R9=q.ro,B9=q.be;for(const [dr,db] of [[0,0],[.05,0],[-.05,0],[0,.04],[0,-.04]]){const RO=q.roule??1.4,r9=clamp(q.ro+dr,-RO,RO),b9=clamp(q.be+db,q.biais-.22,q.biais+.10);cu.copy(q.vers).applyAxisAngle(q.D,r9);H.empoigner(f,q.D,cu,b9,q.Q);placer();const k=accouder(epaule,pole9,f,q,m,dur,h0,.16,7)+.12*r9*r9+.5*(b9-q.biais)**2;if(k<mieux-1e-4){mieux=k;R9=r9;B9=b9}}
    q.ro=R9;q.be=B9;cu.copy(q.vers).applyAxisAngle(q.D,R9);H.empoigner(f,q.D,cu,B9,q.Q);placer();accouder(epaule,pole9,f,q,m,dur,h0)
   }else{
    cw.subVectors(epaule,q.P).setLength(.14).add(q.P);cn.subVectors(cw,epaule);{const l=min(BRAS+AVANT-.006,cn.length());cn.normalize();cp.copy(pole9).addScaledVector(cn,-pole9.dot(cn)).normalize();const co=clamp((BRAS*BRAS+l*l-AVANT*AVANT)/(2*BRAS*l),-1,1);cE.copy(epaule).addScaledVector(cn,BRAS*co).addScaledVector(cp,BRAS*sqrt(1-co*co))}
    q.y.subVectors(cE,q.P).normalize();const tourner=()=>q.paume?H.poserA(q.D,q.libre?cu.copy(q.y).negate():q.vers,q.Q):H.serrer(f,q.D,q.y,q.Q,q.plie);tourner();placer();accouder(epaule,pole9,f,q,m,dur,h0)
    if(!q.paume||q.libre){q.y.add(cu.subVectors(cE,cw).normalize()).normalize();tourner();placer();accouder(epaule,pole9,f,q,m,dur,h0)}
    if(q.paume){const mou=SOU[q.geste]??.85,to=q.geste==='appui'?1.45:.7;let L9=0,F9=0;for(let t9=0;t9<3;t9++){
     const a9=depasse(bras27.lat,-LIM.petit*to,LIM.pouce*to),b9=depasse(bras27.fl,-LIM.dos,LIM.paume)*mou;if(abs(a9)+abs(b9)<.02)break
     const da=clamp(L9+a9,-.95,.95)-L9,db=clamp(F9+b9,-.70,.70)-F9;L9+=da;F9+=db;q.Q.multiply(qr.setFromAxisAngle(hz.set(0,0,1),-f*da)).multiply(qr.setFromAxisAngle(hx.set(1,0,0),db));placer();accouder(epaule,pole9,f,q,m,dur,h0)}}
   }
   q.vuC=q.cle;q.vuG=q.geste;q.h9=bras27.h;q.lat=bras27.lat;q.fl=bras27.fl;q.pole.copy(cp).multiplyScalar(cos(bras27.h)).addScaledVector(cr,sin(bras27.h));return q}
  H.delier=(epaule,pole9,f,q,m=null,dur=null,force=1)=>{
   const placer=()=>cw.set(...POIGNET).applyQuaternion(q.Q).add(q.O);let L9=0,F9=0;placer();accouder(epaule,pole9,f,q,m,dur,undefined,.2,8)
   for(let t9=0;t9<4&&force>0;t9++){const a9=depasse(bras27.lat,-LIM.petit,LIM.pouce)*force,b9=depasse(bras27.fl,-LIM.dos,LIM.paume)*force;if(abs(a9)+abs(b9)<.02)break;const da=clamp(L9+a9,-1.4,1.4)-L9,db=clamp(F9+b9,-1.2,1.2)-F9;L9+=da;F9+=db;q.Q.multiply(qr.setFromAxisAngle(hz.set(0,0,1),-f*da)).multiply(qr.setFromAxisAngle(hx.set(1,0,0),db));placer();accouder(epaule,pole9,f,q,m,dur,undefined,.2,8)}
   q.pole.copy(cp).multiplyScalar(cos(bras27.h)).addScaledVector(cr,sin(bras27.h));return q}
  H.poserA=(paume,doigts,q)=>{pz.copy(paume).normalize();py.copy(doigts).negate();py.addScaledVector(pz,-py.dot(pz)).normalize();px.crossVectors(py,pz);return q.setFromRotationMatrix(mo.makeBasis(px,py,pz))}
  const commencer=()=>{if(!H.pret()&&roam.active&&!A9.some(o=>o==='mains27')){A9.push('mains27');etaler(H.preparer(),'mains27')}},A9=[];if(typeof later==='function')listeners.push((name,e)=>{if(name==='room'||name==='town'&&e?.open)later(commencer,name==='room'?900:7000)})
 }else{H.prendre=()=>null;H.lacher=()=>{};H.poser=()=>{};H.chercher=(a,b,f,q)=>q}
}
//@@ epilogue.js
'use strict'
const epilogue={on:true,en:null,scenes:{},actes:{},calme:20,force:'',outils:null}
{
 const E=epilogue,{film,poser,etape,alea,clameur,poussiere,grains}=apparat.outils,v1=V(),v2=V(),v3=V(),v8=V(),riche=!R.software
 const peut=()=>E.on&&riche&&bot&&!wire&&!roam?.active&&!stage&&!(typeof school!=='undefined'&&school)&&!(typeof gala==='object'&&gala.playing)
 function contexte(e){
  const M=melee.actif,g=e.draw||e.win?a:b,p=g===a?b:a,C=p.corps,perdu=C?.perdu,debout=q=>!q.hors&&!q.absent&&q.k!=='fall'&&q.k!=='agonie'&&q.hp>0
  const cloue=!!p.agonie?.enfoui
  return {e,win:e.win,nul:!!e.draw,g,p,melee:M,amis:M?fighters.filter(q=>q!==g&&q!==p&&debout(q)&&!melee.cfg?.solo&&q.camp===g.camp):[],bas:M?fighters.filter(q=>q!==g&&q!==p&&!q.absent&&!debout(q)):[],
   net:g.hp>=maxHP&&(g.souffles??0)>=(g.reserve??0),juste:g.hp<=24&&!(g.souffles>0),nu:!g.armed||g.weapon==='hands',marteau:g.weapon==='hammer'&&g.armed,lame:g.armed&&/sword|sun|axe|spear/.test(g.weapon),
   epargne:!!agonie.epargne,ouvert:cloue||(typeof fendu==='object'&&!!fendu.S&&fendu.S.p===p),tronc:cloue||!!p.tronc10||(typeof fendu==='object'&&!!fendu.S&&fendu.S.p===p),morceaux:!!p.tronc10||!!p.sanstete11||!!p.jambes33||!!perdu&&(perdu.size>1||perdu.has('jambeG')||perdu.has('jambeD')),bras:armsLeft(p),mains:armsLeft(g),debout:p.hp>0&&p.k!=='fall'&&p.k!=='agonie',
   ami:pals.get(g)?.kind||g.look?.compagnon&&g.look.compagnon!=='seul'&&g.look.compagnon||''}
 }
 function tirer(C){
  const camp=C.nul?'n':C.win?'v':'d',vu=keep.get('epilogue',null)||{},der=vu[camp]||[];if(E.force&&E.scenes[E.force])return E.force
  const L=[];for(const k in E.scenes){const s=E.scenes[k];if(s.pour!==camp)continue;const w=(s.quand?s.quand(C):1)*(k===der[0]?0:k===der[1]?.3:1);if(w>0)L.push([k,w])}
  if(!L.length)for(const k in E.scenes)if(E.scenes[k].pour===camp&&E.scenes[k].toujours)L.push([k,1]);if(!L.length)return ''
  let r=Math.random()*L.reduce((s,x)=>s+x[1],0),k=L[0][0];for(const x of L)if((r-=x[1])<=0){k=x[0];break}
  keep.set('epilogue',{...vu,[camp]:[k,der[0]]});return k
 }
 E.contexte=contexte;E.tirer=tirer
 E.commencer=e=>{
  if(!peut())return false;E.finir();const C=contexte(e),cle=tirer(C),s=E.scenes[cle];if(!s)return false
  const vue={p:camera.position.clone(),q:camera.quaternion.clone(),f:camera.fov};final9.ceder?.();document.body?.classList.add('fin');document.body?.classList.add('epilogue')
  const S=E.en={C,e,cle,s,g:C.g,p:C.p,X:0,fait:{},suites:new Map(),touches:new Set(),oisif:0,plan:-1,reste:0,depart:vue,k:0,ola:3.5,fleurs:5,libre:0,daz:0,del:0,yaw0:yaw,pitch0:pitch,cap:0,joie:1,objets:[],bonds:[],nus:[],buts:new Map()}
  S.une=(k,x,f)=>{if(S.X>=x&&!S.fait[k]){S.fait[k]=1;f();return true}return false};S.face=()=>(S.azcam??S.cap)+PI;S.role=(p,L,boucle=0)=>{S.touches.add(p);S.suites.set(p,{L,i:-1,x:9e9,boucle})}
  closing=.9;hitStop=0;aiming=null;for(const q of fighters){if(q.carry)drop(q);q.salute=0;q.cheerful=0;q.next=null;if(q.k!=='fall'&&q.k!=='agonie'&&!q.hors)Object.assign(q,{k:'',u:0,guarding:false,geste:null,held:0,charge:0,force:0,air:null,balance:0,wait:9});else if(q===C.g)debout(q)}
  S.cap=atan2(vue.p.x-C.g.x,vue.p.z-C.g.z);S.titre=typeof s.titre==='function'?s.titre(S):s.titre;S.vieux=$('#finish .kicker')?.textContent;if(S.titre)setText('#finish .kicker',S.titre)
  for(const q of fighters)rond(q,false);s.debut?.(S);S.plans=typeof s.plans==='function'?s.plans(S):s.plans;if(!S.pal&&!C.melee){const p=C.ami&&C.g===a?a:C.p===a&&a.look?.compagnon&&a.look.compagnon!=='seul'?a:null;S.palA=p?7:0}
  if(globalThis.performance?.now)aisance.treve=max(aisance.treve||0,performance.now()+9000)
  paused=false;mesurer();return true
 }
 const rond=(p,on)=>{const m=p.shadow.children[2];if(m)m.visible=on},cernes=on=>{for(const L of [strays,plinths])for(const q of L)for(const m of q.root.children)if(m!==q.blade)m.visible=on&&!q.flying;if(!on){if(sheen)sheen.visible=false;if(halo)halo.visible=false}}
 E.finir=()=>{
  const S=E.en;if(!S)return;E.en=null;S.s.fin?.(S);if(ended)closing=0;for(const q of fighters)rond(q,true);cernes(true);rendre()
  for(const p of S.touches){lacher(p);p.mine9=null;if(p.sonne>t)p.sonne=0;p.porte11=null;if(!roam.active){p.root.visible=p.shadow.visible=!p.absent}if(p.agonie?.phase==='epilogue'){p.agonie=null;if(p.k==='agonie'){p.k='';p.u=0}}}
  for(const q of S.nus)if(q!==a&&q!==b)teteNue(q,false);for(const o of S.objets)o.visible=false;document.body?.classList.remove('epilogue');if(S.vieux)setText('#finish .kicker',S.vieux);if(camera.view?.enabled)camera.clearViewOffset();capes(0);grains.fin?.()
 }
 const lacher=p=>{p.pose=p.point=null;p.mise9=null}
 fight.apres=()=>E.commencer(ended9)
 {const r0=reset;reset=(...x)=>{E.finir();return r0(...x)}}
 listeners.push((name,e)=>{if((name==='round'||name==='town')&&E.en)E.finir()})
 const auSol=(p,pose,passe=.55)=>{
  const A=p.agonie??={quoi:'epilogue',phase:'epilogue',pose:'',i:0,passe,ne:t,t:0,res:0,graine:Math.random()*9,peur:0,patience:0,phi:0,cap:p.h,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9}
  if(A.pose===pose&&p.k==='agonie')return A;A.phase='epilogue';A.pose=pose;A.i++;A.t=0;A.passe=passe;A.sens=null
  if(p.k!=='agonie')Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,done:true,whoosh:true,geste:null,held:0,charge:0,guarding:false,balance:0,vy:0,wobble:0,wobbleSpeed:0,next:null,loot:null,sol:null,air:null});return A
 }
 function debout(p){p.k='';p.u=0;p.force=0;p.agonie=null;p.guarding=false;p.sol=null}
 const poserEcu=p=>{if(p.shield.visible&&p.shield.parent!==world){p.ecu=false;signal('shield',{p,h:p.h+PI/2})}}
 const deposer=p=>{if(p.armed){const s=p.gaucher?-1:1,o=fight.unhand?.(p,p.h-PI/2*s,1.1)?.flying;if(!o)p.armed=false}poserEcu(p)}
 const face=(p,h,d,k=6)=>{p.h+=angleDiff(h,p.h)*min(1,d*k);return abs(angleDiff(h,p.h))}
 const marcher=(p,x,z,v,d)=>{const L=hypot(x-p.x,z-p.z);if(L<.08)return true;const h=atan2(p.x-x,p.z-z);face(p,h,d,9);move(p,p.h,min(L,v*d*max(0,cos(angleDiff(h,p.h)))));terrain(p);return false}
 const plat=(x,z,y)=>hypot(x,z)<16.5&&abs(level(x,z)-y)<.05&&[[.5,0],[-.5,0],[0,.5],[0,-.5]].every(([i,j])=>abs(level(x+i,z+j)-y)<.08)&&!barrels.some(o=>o.state==='ground'&&hypot(o.x-x,o.z-z)<.9)
 const place=(p,h,r)=>{for(let k=0;k<13;k++){const w=h+(k%2?1:-1)*Math.ceil(k/2)*.26,x=p.x-sin(w)*r,z=p.z-cos(w)*r;if(plat(x,z,level(p.x,p.z)))return {x,z,h:w}}return {x:p.x,z:p.z,h}}
 const jouer=(p,F,x)=>{const m=poser(p,F,x);if(p.gaucher){const k=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-k[0],k[1],k[2]];for(const j of ['ry','ty','tz','rz','px'])m[j]*=-1;if(p.point)p.point[0]*=-1;if(m.s)m.s=[-m.s[2],m.s[3],-m.s[0],m.s[1]]}return m}
 const suivre=(S,d)=>{for(const [p,s] of S.suites){
  s.x+=d;if(s.i<0||s.x>=s.L[s.i][1]&&(s.i<s.L.length-1||s.boucle)){if(s.i>=0)E.actes[s.L[s.i][0]]?.fin?.(p,S);s.i++;if(s.i>=s.L.length)s.i=max(0,s.L.length-s.boucle);s.x=0;s.une={};lacher(p);s.A={};const o=E.actes[s.L[s.i][0]];if(o?.libre)poserEcu(p);o?.debut?.(S,p,s.A,s)}
  if(E.actes[s.L[s.i][0]]?.pas(S,p,s.x,d,s.A,(k,x,f)=>{if(s.x>=x&&!s.une[k]){s.une[k]=1;f()}})===true)s.x=9e9}
  for(let i=S.bonds.length-1;i>=0;i--){const o=S.bonds[i],u=(S.X-o.t)/o.T,y=level(o.p.x,o.p.z);if(u>=1){o.p.floor=y;S.bonds.splice(i,1);poussiere(o.p.x,o.p.z,{n:6,v:1.3,taille:.3,force:.5,haut:.4})}else if(u>0)o.p.floor=y+o.h*4*u*(1-u)}}
 const casq={m:null,L:[],i:0,o:new T.Object3D()}
 function tailler(){
  const M=new Mason();M.lathe(0,0,0,[[.165,0],[.19,.02],[.215,.085],[.185,.155],[.10,.195],[.0,.20]],0xffffff,9,14);M.lathe(0,0,0,[[.12,.004],[.205,-.004],[.21,.018],[.175,.05]],0xd9c9b4,9,14);M.at(0,.012,-.15,0,()=>M.ball(0,0,-.03,.15,.018,.11,0xd9c9b4,9,10),{rx:.12});M.ball(0,.205,0,.032,.022,.032,0xe8dcc8,9,8)
  const m=casq.m=new T.InstancedMesh(M.geometry(),typeof foire12==='object'&&foire12.matiere?foire12.matiere(true):cityMaterial(),22);m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.castShadow=true;m.frustumCulled=false;m.count=0;m.visible=false;world.add(m)
  const c=new T.Color(),T9=[0xb8362c,0x2f5fa8,0xe0a42e,0x3f7a4a,0x7a4a9a,0xd97a3a,0xe9e0cf,0x4a3a34];for(let i=0;i<22;i++)m.setColorAt(i,c.setHex(T9[i%8]))
 }
 if(riche)coulisses.file.push(()=>{if(!casq.m)tailler()})
 function lancerCasquettes(S,n){if(!casq.m)return;for(let i=0;i<n;i++){
  const h=S.cap+PI+alea(-1.25,1.25),R0=alea(21.4,23.4);let cx=0,cz=0;for(let k=0;k<16;k++){const w=alea(tau),r=alea(1.5,5);cx=clamp(S.g.x+sin(w)*r,-15,15);cz=clamp(S.g.z+cos(w)*r,-15,15);if(fighters.every(q=>hypot(q.x-cx,q.z-cz)>1.25)&&hypot(S.p.x+.6*sin(S.p.h)-cx,S.p.z+.6*cos(S.p.h)-cz)>1.2&&(!S.chute||hypot(S.chute[0]-cx,S.chute[1]-cz)>(S.chute[2]||1.7)))break}const x=R0*sin(h),z=R0*cos(h),y=4+(R0-21.3)*.66+1.1,T0=alea(1.5,2.2),sol=level(cx,cz)+.02
  const o=casq.L[casq.i]??={};casq.i=(casq.i+1)%22;Object.assign(o,{x,y,z,u:(cx-x)/T0,v:(sol-y)/T0+4.9*T0,w:(cz-z)/T0,ry:alea(tau),rx:alea(-1,1),rz:alea(-1,1),sx:alea(-9,9),sy:alea(-7,7),sz:alea(-9,9),t:-alea(.9),pose:0,ne:S.X})}}
 function capes(d){const m=casq.m;if(!m||!m.visible&&!d)return;if(!d){m.visible=false;m.count=0;casq.L.length=casq.i=0;return}
  let n=0,bouge=false;for(const o of casq.L){n++;if(o.pose>2)continue;bouge=true;o.t+=d;if(o.t>0){if(!o.pose||o.pose===1&&!o.dort){o.v-=9.8*d;o.x+=o.u*d;o.y+=o.v*d;o.z+=o.w*d;o.rx+=o.sx*d;o.ry+=o.sy*d;o.rz+=o.sz*d
     const s=level(o.x,o.z)+.012;if(o.y<s&&o.v<0){o.y=s;if(o.pose){o.dort=1;o.v=0}else{o.pose=1;o.v*=-.34;o.u*=.45;o.w*=.45;o.sx*=.3;o.sz*=.3}}}
    if(o.pose){const k=min(1,d*9);o.rx+=angleDiff(0,o.rx)*k;o.rz+=angleDiff(0,o.rz)*k;if(o.dort&&abs(angleDiff(0,o.rx))+abs(angleDiff(0,o.rz))<.02)o.pose=3}}
   const q=casq.o;q.position.set(o.x,o.t>0?o.y:-9,o.z);q.rotation.set(o.rx,o.ry,o.rz);q.updateMatrix();m.setMatrixAt(n-1,q.matrix)}
  m.count=n;m.visible=n>0;if(bouge)m.instanceMatrix.needsUpdate=true}
 const feux=[0xffc24a,0xff6a4a,0x7ab8ff,0xc98aff,0x8ee07a,0xfff0c8]
 function fusees(S,d){
  if(!S.C.win||S.X>30||!(lens.dusk>.45||lens.night>.1)||(S.fusee=(S.fusee??2.4)-d)>0)return;S.fusee=alea(.9,2.7);const h=(S.azcam??S.cap)+PI+alea(-.8,.8),r=alea(27,33),x=r*sin(h),z=r*cos(h),y=alea(11.5,16.5),c=feux[floor(alea(6))]
  for(let i=0;i<34;i++){const w=alea(tau),e=Math.acos(alea(-1,1)),v=alea(4,5.6);grains.jette(1,x,y,z,sin(e)*cos(w)*v,cos(e)*v+.9,sin(e)*sin(w)*v,alea(.13,.24),alea(1,1.8),i%5?c:0xffffff)}
  later(()=>{foley(900,120,.5,.10);tone(150,60,.35,'triangle',.05)},180)
 }
 function foule(S,d){
  fusees(S,d)
  const v=S.C.nul?-1:S.C.g===a?0:1,X=S.X,ardeur=clamp(1.15-X/70,.45,1);S.ardeur=ardeur
  if(v>=0){S.joie=mix(S.joie,.55+.75*max(0,sin(X*.55))**.6*ardeur+(tribunes.ola.reste>0?.3:0),min(1,d*2));const J=tribunes.joie;J[v]=S.joie;J[1-v]=max(J[1-v],.12)}else for(const k of [0,1])tribunes.joie[k]=max(tribunes.joie[k],.7)
  if((S.ola-=d)<0){S.ola=alea(8,12)/ardeur;tribunes.ola.prete=0;tribunes.lancerOla?.();cheer(.8*ardeur)}
  if((S.fleurs-=d)<0){S.fleurs=alea(4.5,7)/ardeur**2;if(!S.triste)fumees.fleurs?.(S.g.x,S.g.z,{n:Math.round(26*ardeur),duree:1.8,rayon:2.8})}
  if(!S.triste)S.une('casq',1.1,()=>lancerCasquettes(S,9));if(!S.triste)S.une('casq2',6.5,()=>lancerCasquettes(S,5));capes(d)
 }
 E.pas=d=>{
  const S=E.en;t+=d;if(typeof pas99!=='undefined')pas99=d;closing=.9;S.X+=d;S.oisif+=d;roar.value=max(0,roar.value-d*1.14);roar.banner=max(0,roar.banner-d*.5)
  for(const p of fighters){p.prevX=p.x;p.prevZ=p.z}
  suivre(S,d);S.une('nu',.4,()=>{if(!S.C.nul)E.oter?.(S,S.C.g)});S.s.pas?.(S,S.X,d);foule(S,d);if(S.X<2.5){barrelTick(d);selection=near=null}if(S.palA&&S.X>S.palA){S.palA=0;S.pal=a}if(S.pal)compagnon(S,d)
  grains.vit(d);fx(d);for(const p of fighters)if(!p.absent){if(p.hors&&S.touches.has(p))p.pose9=0;animate(p,d)}
  signal('tick',{d});if(msg>0&&(msg-=d)<=0)$('output').value=''
 }
 {const s0=step;step=d=>{if(E.en&&!roam.active&&!stage){E.pas(d);return}s0(d)}}
 const compagnon=(S,d)=>{const p=S.pal,q=palOf(p,p.look?.compagnon||'seul');if(!q){S.pal=null;return}
  if(!S.palla){S.palla=1;const h=S.palcap??S.cap+PI-.7,r=7.6;Object.assign(q,{x:p.x+sin(h)*r,z:p.z+cos(h)*r,still:0,joy:0,pace:0,panier:0,scene:0,tour9:0});q.h=angle(q,p);q.y=level(q.x,q.z);if(q.bete){q.bete.reprendre?.();for(const f of q.bete.pieds||[]){f.x=null;f.u=null}}}
  palStep(p,d,true);const L=hypot(q.x-p.x,q.z-p.z);if(L<2.1){S.palpres=(S.palpres||0)+d;if(S.palpres>.2&&(S.palsaut=(S.palsaut||0)-d)<0){q.joy=max(q.joy,1.5);S.palsaut=S.X<16?alea(1.9,2.8):alea(5,9)}}}
 const bord={x:0,y:0,W:0,H:0}
 function mesurer(){
  bord.W=innerWidth;bord.H=innerHeight;bord.x=bord.y=0;const r=$('#finish .panel')?.getBoundingClientRect?.();if(!r?.width||$('#finish').hidden)return
  if(r.left>innerWidth*.3)bord.x=(innerWidth-r.left)/2;else if(r.top>innerHeight*.25)bord.y=(innerHeight-r.top)/2
 }
 globalThis.addEventListener?.('resize',()=>{if(E.en)later(mesurer,60)})
 const TAILLES={debout:[[0,.16,.30,.5],[0,.80,.62,1],[0,1.50,.48,1.6]],assis:[[-.60,.18,.22,.5],[0,.46,.46,1],[0,1.06,.48,1.6]],couche:[[-1.02,.20,.22,.5],[0,.32,.46,1],[.86,.38,.48,1.6]],valet:[[0,.12,.15,.4],[0,.62,.28,.8],[0,1.14,.30,1.2]],brouette:[[1.25,.5,.2,.2],[0,.48,.5,.6],[-.8,.4,.32,.4]],civiere:[[-1.4,0,.2,.2],[0,0,.42,.5],[1.4,0,.2,.2]]}
 const MASSES={debout:[.40,1.88],assis:[.46,1.48],couche:[.55,.74],valet:[.27,1.42],brouette:[.62,.95],civiere:[.5,.1]}
 const posture=p=>p.os?'valet':p===E.en?.bro?'brouette':p===E.en?.civ?'civiere':p.k==='fall'||p.k==='agonie'&&/^(dos|ventre|civiere|gisant|glisse|fendu29)$/.test(p.agonie?.pose)?'couche':p.k==='agonie'?'assis':'debout'
 const loin=(p,q)=>hypot(p.x-q.x,p.z-q.z),present9=p=>p.root?!p.absent&&p.root.visible:!p.g||p.g.visible
 const reel=p=>{const S=E.en,m=S.reels??=new Map();if(m.X!==S.X){m.clear();m.X=S.X}let L=m.get(p);if(!L){p.body.updateWorldMatrix(true,false);m.set(p,L=[0,.2,.93].map(y=>{v8.set(0,y,0).applyMatrix4(p.body.matrixWorld);return [v8.x-p.x,v8.y-(p.floor||0),v8.z-p.z]}))}return L}
 const boules=(p,quoi,x=p.x,z=p.z)=>{const n=sin(p.h||0),c=cos(p.h||0),y=p.floor??p.y??0,P=posture(p),L=TAILLES[P],a=P==='debout'&&p.mise9?clamp(p.mise9.rx||0,-1.4,.6):0,V9=p.body&&(P==='couche'||P==='assis')&&reel(p),i0=quoi==='buste'?1:0;return (i0?L.slice(1):L).map(([l,h,r,w],i)=>{if(V9&&i+i0){const o=V9[i+i0];return [x+o[0],y+o[1],z+o[2],r,w]}if(a&&h>.5){l+=(h-.5)*1.15*sin(a);h=.5+(h-.5)*cos(a)}return [x+l*n,y+h,z+l*c,r,w]})}
 const vaVers=(S,p)=>{const b=S.buts.get(p),s=b&&S.suites.get(p);return s&&s.L[max(0,s.i)][0]==='va'?b:null},bientot=(S,p,u)=>u>.3&&(vaVers(S,p)||S.ira?.(p,u))||p
 const prises=(S,o,u,qui)=>o.L.flatMap(([p,q])=>{const b=bientot(S,p,u),v=u<=.3&&vaVers(S,p),L=boules(p,q,b.x,b.z);if(v)L.push(...boules(p,q,v.x,v.z));if(qui)for(const _ of L)qui.push(p);return L})
 const planter=()=>(ressorts.ici?.().pieux||[]).map(o=>({x:o.x,z:o.z,R:o.l?.4:o.r,y0:0,y1:o.l?o.y+2.4:o.r>.23?o.y+5.2:o.r<.14?1.15:o.y>.1?o.y+.36:.64,w:1})).concat(layout==='marche'?stalls.filter(s=>s.up).flatMap(s=>[-.6,.6].map(l=>({x:s.x+l*cos(s.h),z:s.z-l*sin(s.h),R:.62,y0:0,y1:2.5,w:1}))):[])
 function obstacles(S,u=-1){
  const L=[],gens=p=>{const b=u>0?bientot(S,p,u):p,[R,h]=MASSES[posture(p)],y=p.floor??p.y??0;L.push({p,x:b.x,z:b.z,R,y0:y-.05,y1:y+h,w:1})}
  for(const p of fighters)if(present9(p))gens(p);for(const v of S.gens||[])if(v.g.visible)gens(v);for(const o of [S.bro,S.civ])if(o&&S.gens?.[0].g.visible)gens(o)
  for(const o of barrels)if(o.state==='ground')L.push({o,x:o.x,z:o.z,R:.41,y0:o.y-.48,y1:o.y+.48,w:u>0&&(S.plan>0||dehors(o))?.1:1});return L.concat(S.pieux??=planter())
 }
 function tenir(o,az,del,B){
  const f=Math.tan((o.f||38)*PI/360),tl=f*.93*max(.3,(innerWidth-2*bord.x)/innerHeight),tv=f*.93*max(.35,1-2*bord.y/innerHeight),sa=sin(az),ca=cos(az),[X0,Y0,Z0]=B[0],el0=Math.asin(clamp((o.y-(o.vise??1.2))/o.D,-.9,.95));let el=clamp(el0+del,-.5,1.3),q=null
  for(let n=0;n<4;n++){
   const se=sin(el),ce=cos(el);let p1=-9e9,p2=p1,q1=p1,q2=p1;for(const [x,y,z,r] of B){const X=x-X0,Y=y-Y0,Z=z-Z0,e=X*sa+Z*ca,a=X*ca-Z*sa,b=Y*ce-e*se,d=-e*ce-Y*se;p1=max(p1,(a+r)/tl-d);p2=max(p2,(r-a)/tl-d);q1=max(q1,(b+r)/tv-d);q2=max(q2,(r-b)/tv-d)}
   const D0=max((p1+p2)/2,(q1+q2)/2);let D=max(o.D,D0);const cx=tl*(p1-p2)/2,cy=tv*(q1-q2)/2+(D-(q1+q2)/2)*tv*.3,x=X0+cx*ca-cy*se*sa,y=Y0+cy*ce,z=Z0-cx*sa-cy*se*ca
   const m=x*sa+z*ca,k=-m+sqrt(max(.01,m*m-x*x-z*z+18.7*18.7));D=min(D,k/ce);const px=x+D*ce*sa,py=y+D*se,pz=z+D*ce*ca,sol=level(px,pz)+.45;q={x:px,y:py,z:pz,cx:x,cy:y,cz:z,D,el,el0,manque:max(0,D0-D),sa,ca,tl:tl/.93,tv:tv/.93}
   if(py>=sol||el>1.1)break;el+=min(.4,(sol-py)/D+.02)}
  return q
 }
 const masque=(P,b,c)=>{const dx=b[0]-P.x,dz=b[2]-P.z,L=hypot(dx,dz)||1,u=((c.x-P.x)*dx+(c.z-P.z)*dz)/(L*L);if(u<.02||u>1-(c.R*.8+.12)/L)return 0;const l=abs((c.x-P.x)*dz-(c.z-P.z)*dx)/L,y=mix(P.y,b[1],u),r=b[3]*u;return l>c.R+r||y-r>c.y1||y+r<c.y0?0:clamp((c.R+r-l)/(2*r+.001))*clamp((c.y1-y+r)/(2*r+.001))*clamp((y+r-c.y0)/(2*r+.001))}
 function gene(S,o,az,O,u=-1){
  const qui=[],B=prises(S,o,u,qui)
  const P=tenir(o,az,0,B),montre=new Set(qui);let s=P.manque*3+max(0,P.D/o.D-1.2)*1.5+max(0,P.el-P.el0-.12)*1.6,K=0,W=0
  B.forEach((b,i)=>{let c=0;for(const x of O)if(x.p!==qui[i]&&!(x.p&&montre.has(x.p)&&loin(x.p,qui[i])<.5))c=max(c,masque(P,b,x)*x.w);if(c<.9)for(const k of [.15,.3,.45,.6,.75,.9])if(level(mix(P.x,b[0],k),mix(P.z,b[2],k))>mix(P.y,b[1],k)-.03){c=1;break}s+=c*b[4]*2.4;K+=c*b[4];W+=b[4]});S.cache=K/W
  for(const c of O){const d=hypot(c.x-P.x,c.z-P.z)-c.R;if(d<.7&&P.y<c.y1+.5&&P.y>c.y0-.6)s+=(.7-d)*9*max(.4,c.w)
   if(!c.p||montre.has(c.p))continue;let x0=9e9,x1=-9e9,y0=9e9,y1=-9e9;const se=sin(P.el),ce=cos(P.el);for(const [x,y,z,r] of boules(c.p,'',c.x,c.z)){const X=x-P.x,Y=y-P.y,Z=z-P.z,v=-(X*P.sa+Z*P.ca)*ce-Y*se;if(v<.4){x0=9e9;break}const a=X*P.ca-Z*P.sa;x0=min(x0,(a-r)/v/P.tl);x1=max(x1,(a+r)/v/P.tl);const h=Y*ce-(X*P.sa+Z*P.ca)*se;y0=min(y0,(h-r)/v/P.tv);y1=max(y1,(h+r)/v/P.tv)}if(x0>8||y0>1||y1<-1)continue
   const w=(c.p===S.g?7:c.p.root?3:.5)*clamp((x1-x0)*1.5)**1.5,g=(-1-x0)/(x1-x0),e=(x1-1)/(x1-x0);if(g>.04&&g<.97)s+=w;if(e>.04&&e<.97)s+=w*(bord.x?.6:1);if(y1>1.02&&x1>-1&&x0<1)s+=w*.8}
  for(const [p] of o.L)if(p.k==='agonie'&&posture(p)==='assis'&&!o.dos)s+=.9*max(0,cos(az-p.h));return s
 }
 const biais=[0,.28,-.28,.56,-.56,.85,-.85,1.15,-1.15,1.5,-1.5,1.9,-1.9,2.3,-2.3,2.7,-2.7,PI],temps=[.04,.35,.65,.96]
 function chercher(S,plan){let B=9e9,k=0,avec=0;const O=temps.map(u=>obstacles(S,u))
  for(const av of [0,1])for(const w of biais){if(abs(w)>(plan.ecart??9))continue;let s=.36*abs(w)+.1*av;for(let i=0;i<4&&s<B;i++){const o=plan(S,temps[i],0);if(av){if(o.seul||o.L.some(x=>x[0]===S.g)||loin(S.g,o.L[0][0])>6){s=9e9;break}o.L.push([S.g])}s+=gene(S,o,o.az+w,O[i],temps[i])/4}if(s<B){B=s;k=w;avec=av}}
  S.cout=B-.36*abs(k);S.avec=avec;return k}
 const v7=V(),dehors=q=>{v7.set(q.x,q.y,q.z).project(camera);return v7.z>1||abs(v7.x)>1.2||abs(v7.y)>1.3},pousses=[]
 const rendre=()=>{for(const o of pousses.splice(0))if(o.state==='away')o.state='ground'}
 const bondir=(q,P,b)=>{const dx=b[0]-P.x,dz=b[2]-P.z,L=hypot(dx,dz)||1,c=(q.x-P.x)*dz-(q.z-P.z)*dx>0?1:-1;for(const s of [c,-c])for(const r of [1.5,2,1.1]){const x=q.x+s*dz/L*r,z=q.z-s*dx/L*r;if(hypot(x,z)<17.8&&abs(level(x,z)-level(q.x,q.z))<.05&&fighters.every(p=>p.absent||hypot(p.x-x,p.z-z)>1)&&barrels.every(o=>o===q||o.state!=='ground'||hypot(o.x-x,o.z-z)>.9)){const T0=.56;Object.assign(q,{state:'air',vx:(x-q.x)/T0,vz:(z-q.z)/T0,vy:T0/2*gravity,time:0,spent:true,owner:a});return}}}
 function pousser(S,plan){
  rendre();for(const u of [.02,.25,.5,.75,.98]){const o=complet(S,plan(S,u,0)),az=o.az+S.biais,B=prises(S,o,u),P=tenir(o,az,0,B),tout=[...B,...(o.fond||[]).filter(present9).flatMap(p=>{const b=bientot(S,p,u);return boules(p,'',b.x,b.z)})]
   for(const q of barrels)if(q.state==='ground'){const c={x:q.x,z:q.z,R:.55,y0:q.y-.48,y1:q.y+.6},b=tout.find(b=>masque(P,b,c)>.02);if(!b&&hypot(q.x-P.x,q.z-P.z)>1.5)continue;if(S.plan>0||dehors(q)){q.state='away';pousses.push(q)}else if(b)bondir(q,P,b)}}
 }
 const complet=(S,o)=>{if(S.avec&&present9(S.g)&&!o.L.some(x=>x[0]===S.g))o.L.push([S.g]);return o}
 function voir(){
  const S=E.en,L=S.plans,d9=S.X-(S.vuA??S.X);S.vuA=S.X;let neuf=bord.W!==innerWidth||bord.H!==innerHeight;if(neuf)mesurer()
  if((S.reste-=d9)<=0){S.plan=S.plan<0?0:S.plan<L.length-1?S.plan+1:max(0,L.length-(S.s.boucle??L.length-1));S.duree=S.reste=L[S.plan][0];S.x0=S.X;S.mal=0;S.biais=chercher(S,L[S.plan][1]);if(S.plan)S.depart=null;pousser(S,L[S.plan][1]);neuf=true}
  const u=typeof gentle!=='undefined'&&gentle?.5:clamp((S.X-S.x0)/S.duree),o=complet(S,L[S.plan][1](S,u,S.X-S.x0));S.vus=o.L;S.fonds=o.fond||[]
  const dy=angleDiff(yaw,S.yaw0),dp=pitch-S.pitch0;S.yaw0=yaw;S.pitch0=pitch;if(fingers.size&&abs(dy)+abs(dp)>1e-4){S.libre=4;S.oisif=0;S.daz+=dy;S.del=clamp(S.del+dp,-.3,.9)}else if(S.libre>0)S.libre-=d9;else if(!fingers.size){const k=min(1,d9*1.4);S.daz-=S.daz*k;S.del-=S.del*k}
  if(S.libre>0)S.reste=max(S.reste,.6);else if(S.X-S.x0>3){gene(S,o,o.az+S.biais,obstacles(S));S.mal=S.cache>.42?S.mal+d9:max(0,S.mal-d9);if(S.mal>.7)S.reste=0}
  const az=o.az+S.biais+S.daz,q=tenir(o,az,S.del,prises(S,o,-1)),v=S.vue9??={};if((o.fin||q.manque>.6&&!o.L.some(x=>vaVers(S,x[0])))&&S.libre<=0&&S.X-S.x0>1.4)S.reste=0
  if(neuf)Object.assign(v,q);else{const k=1-Math.exp(-d9*6);for(const n of ['cx','cy','cz','D','el'])v[n]=mix(v[n],q[n],k)}
  const r9=v.D*cos(v.el);let x=v.cx+sin(az)*r9,y=v.cy+v.D*sin(v.el),z=v.cz+cos(az)*r9;{const r=hypot(x,z);if(r>19){x*=19/r;z*=19/r}}y=max(y,level(x,z)+.42)
  S.azcam=az-S.daz;camera.position.set(x,y,z);camera.lookAt(v.cx,v.cy,v.cz);let f=o.f||38
  if(terrasses?.cercles)terrasses.cercles.visible=false;cernes(false)
  const V9=S.depart;S.k=min(1,S.k+d9/1.5);if(V9){const k=ease(clamp((S.X-S.x0)/1.5));v1.copy(camera.position);q9.copy(camera.quaternion);camera.position.copy(V9.p).lerp(v1,k);camera.quaternion.copy(V9.q).slerp(q9,k);f=mix(V9.f,f,k);if(k>=1)S.depart=null}
  if(apparat.tremble>.02&&!(typeof gentle!=='undefined'&&gentle)){const k=(apparat.tremble||0)*.05;camera.position.x+=sin(S.X*61)*k;camera.position.y+=sin(S.X*47)*k;apparat.tremble=(apparat.tremble||0)*Math.exp(-d9*7)}
  if(abs(camera.fov-f)>.01)camera.fov=f;const k9=ease(S.k);camera.setViewOffset(bord.W,bord.H,bord.x*k9,bord.y*k9,bord.W,bord.H)
 }
 const q9=new T.Quaternion()
 {const c0=fight.cadre;fight.cadre=()=>{if(E.en&&!roam.active){voir();return}c0?.()}}
 {const d0=fight.degage;fight.degage=(tx,tz)=>{if(E.en&&!roam.active){for(const w of walls)w.visible=true;return}d0?.(tx,tz)}}
 let dessin=0;fight.saute=now=>{const S=E.en;if(!S||roam.active)return false;if(document.hidden)return true;if(S.oisif>E.calme){if(now-dessin<30)return true;if(typeof pace==='object')pace.last=0}dessin=now;return false}
 document.addEventListener('pointerdown',()=>{if(E.en)E.en.oisif=0},{capture:true,passive:true})
 const groupe=S=>{const L=[[S.g]],p=S.lui||S.p;for(const q of S.C.amis)if(loin(q,S.g)<3.8)L.push([q]);if(p!==S.g&&present9(p)&&loin(p,S.g)<5.4)L.push([p]);return L}
 const cap9=(S,p)=>{const m=S.caps??=new Map();if(m.plan!==S.plan){m.clear();m.plan=S.plan}let h=m.get(p);if(h===undefined)m.set(p,h=p.h);return h}
 const V11={
  large:(o={})=>(S,u)=>({L:groupe(S),az:S.cap+mix(o.a0??-.3,o.a1??.4,u),D:mix(o.D??5.4,o.D1??4.8,u),y:mix(o.y??1.9,o.y1??1.5,u),vise:o.vise??.95,f:o.f??40}),
  heros:(o={})=>(S,u)=>{const p=o.de?.(S)||S.g;return {L:o.tous?[[p],...S.C.amis.filter(q=>loin(q,p)<3.8).map(q=>[q])]:[[p]],az:(o.fixe?S.cap:cap9(S,p)+PI)+mix(o.a0??-.55,o.a1??.25,u),D:mix(o.D??3.9,o.D1??3.5,u),y:o.y??.62,vise:o.vise??1.36,f:o.f??40}},
  visage:(o={})=>(S,u)=>{const p=o.de?.(S)||S.g;return {L:[[p,'buste']],az:cap9(S,p)+PI+mix(o.a0??.5,o.a1??.15,u),D:mix(o.D??2.7,o.D1??2.4,u),y:o.y??1.6,vise:o.vise??1.42,f:o.f??36}},
  bas:(o={})=>(S,u)=>{const p=o.de?.(S)||S.p;return {L:[[p]],az:cap9(S,p)+PI+mix(o.a0??-.6,o.a1??.1,u),D:mix(o.D??3.6,o.D1??3.2,u),y:o.y??1.15,vise:o.vise??.74,f:o.f??38}},
  dos:(o={})=>(S,u)=>{const p=o.de?.(S)||S.g;return {L:[[p]],dos:1,az:cap9(S,p)+mix(o.a0??-.5,o.a1??.2,u),D:mix(o.D??4.2,o.D1??3.8,u),y:o.y??1.9,vise:o.vise??1.5,f:o.f??46}},
  haut:(o={})=>(S,u)=>({L:groupe(S),az:S.cap+mix(o.a0??.6,o.a1??-.2,u),D:mix(o.D??7.6,o.D1??6.2,u),y:mix(o.y??5,o.y1??2.6,u),vise:.8,f:o.f??40})}
 E.outils={poserEcu,auSol,debout,deposer,face,marcher,plat,place,jouer,lacher,plans:V11,lancerCasquettes,mesurer,present9}
}
//@@
