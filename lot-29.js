// Les Heaumes : 20 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ debuts.js
'use strict'
const debut13={etat:null}
{
 const D=debut13,N=nippes,{floor,tan}=Math,riche=!R.software,dom=()=>riche&&typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 D.bourse=25;D.prix={gants:30,plastron:90,jambes:60,casque:60,ecu:50,cape:40,cimier:35,epee:60}
 const rangs={heaume:'casque',ecu:'ecu',cape:'cape',cimier:'cimier'},fer=['gants','plastron','jambes'],tout=[...fer,'casque','ecu','cape','cimier'],ordreDon=['plastron','casque','jambes','gants','ecu','cape','cimier']
 const noms={gants:['Les gants','Du cuir épais, du fer dessus. On tient mieux sa chope.'],plastron:['Le plastron','Il brille devant. Derrière, il y a une bosse.'],jambes:['Les jambières','Genoux compris.'],epee:['Une vraie épée','En fer. Elle ne prend pas feu.']}
 D.noms=noms
 const neuf=()=>({v:1,pieces:{},bois:'',don:0,fini:0})
 const lire=v=>{if(!v||typeof v!=='object'||Array.isArray(v))return null;const o=neuf(),p=v.pieces&&typeof v.pieces==='object'?v.pieces:{};for(const k of tout)if(p[k])o.pieces[k]=1;o.bois=['sword','spear','non'].includes(v.bois)?v.bois:'';o.don=v.don?1:0;o.fini=v.fini?1:0;return o}
 const banc=()=>!partie.monde&&(typeof banc10==='object'?banc10.on:dom()&&keep.get('essai',true)!==false)
 D.actif=()=>!!D.etat&&!D.etat.fini&&partie.courante==='libre'
 const garder=()=>keep.set('debut',D.etat),manque=k=>!D.etat.pieces[k],bois=()=>D.etat.bois!=='non'
 D.reste=()=>D.actif()?tout.filter(manque).length+(bois()?1:0):0
 let frais=false;const sansBourse=()=>partie.vus&&'bourse' in partie.vus?(partie.vus.bourse??null)===null:keep.get('bourse',null)===null
 const ouvrir=v=>{D.etat=null;frais=false;if(partie.courante!=='libre')return;D.etat=lire(v);if(!D.etat&&(partie.monde||dom()&&!banc())&&sansBourse()){D.etat=neuf();frais=true}}
 const troisSous=()=>{if(frais){frais=false;purse.coins=max(purse.coins,D.bourse)}}
 partie.volet('debut',ouvrir,()=>partie.courante==='libre'&&D.etat||undefined)
 let mis=false
 const accorder=()=>{
  const oui=D.actif();if(!oui&&!mis)return;mis=oui
  for(const [k,q] of Object.entries(rangs)){const s=starter[k],libre=!oui||!manque(q);wares[k].items[s].price=libre?0:D.prix[q];purse.owned[k]=libre?[...new Set([s,...purse.owned[k]])]:purse.owned[k].filter(x=>x!==s)}
  {const L=oui?fer.filter(manque):[];wares.armure.items.acier.price=L.reduce((s,k)=>s+D.prix[k],0);purse.owned.armure=L.length?purse.owned.armure.filter(x=>x!=='acier'):[...new Set(['acier',...purse.owned.armure])]}
  if(!oui){if(!recit.on)wares.arme.items.sword.price=0;return}
  const b=bois();wares.arme.items.sword.price=b?D.prix.epee:0;purse.owned.arme=b?purse.owned.arme.filter(x=>x!=='sword'):[...new Set(['sword',...purse.owned.arme])];if(b)purse.worn.arme=D.etat.bois||'sword'}
 const tenue=(plus={})=>{const o={...D.etat.pieces,...plus,ecu:1,apparence:1};if(!o.casque)delete o.cimier;return o}
 D.habiller=()=>{accorder();if(!D.actif())return false;a.armeVille=purse.worn.arme;a.etatArme=bois()?3:undefined;if((a.look?.ecu==='couvercle')!==manque('ecu'))dress(a,myLook());N.mettre(a,tenue());return true}
 {const d0=dress;dress=function(p,look){return d0(p,p===a&&D.actif()&&manque('ecu')&&!(sheet?.tab==='ecu'&&trying)?{...look,ecu:'couvercle'}:look)}}
 let muet=false
 {const l0=entree.lever;entree.lever=(...x)=>{
  if(!D.actif()||school){if(!muet)l0(...x);return}
  const armer=()=>{D.habiller();N.armer(a,purse.worn.arme,bois()?3:2)},suite=()=>{if(D.actif()){armer();rival13()}l0(...x)}
  if(!D.etat.bois&&dom()&&!wire){D.habiller();if(!muet)choisir(suite)}else if(muet)armer();else suite()}}
 listeners.push((name,e)=>{
  if(name==='partie'){troisSous()
   if(D.etat&&e?.sujets?.includes('bourse')&&!e.sujets.includes('debut')&&keep.get('bourse',null)){D.etat=null;keep.set('debut',null)}
   if(!D.actif())ranger();if(!D.habiller()&&!recit.on&&a.nippes?.apparence)nu(a)}
  else if(name==='look'&&D.actif())D.habiller()
  else if(name==='town'&&e.open&&D.actif()){apres=null;D.habiller();if(!D.etat.bois&&dom())later(()=>{if(roam.active&&D.actif()&&!D.etat.bois&&!speech&&!sheet)choisir()},700)}
  else if(name==='end'&&e.win&&D.actif()&&!wire&&bot&&!school&&!D.etat.don)offrir()})
 const nu=p=>{p.etatArme=undefined;p.armeVille='';N.mettre(p,null)}
 const finir=()=>{if(!D.etat||bois()||tout.some(manque))return;D.etat.fini=1;garder();accorder();nu(a);redress();say('Ton armure est complète',3.2);cheer(1);tone(523,1046,.4,'triangle',.08)}
 D.recevoir=(...L)=>{if(!D.actif())return;for(const k of L)if(k==='epee')D.etat.bois='non';else D.etat.pieces[k]=1;garder();accorder();savePurse();D.habiller();signal('debut',{recu:L});finir()}
 {const b0=buy;buy=function(k,id){const ok=b0(k,id);if(ok&&D.actif()){if(k==='armure')D.recevoir(...fer);else if(rangs[k])D.recevoir(rangs[k]);else if(k==='arme')D.recevoir('epee')}return ok}}
 D.acheter=k=>{const n=D.prix[k];if(!D.actif()||!n||(k==='epee'?!bois():!manque(k))||purse.coins<n)return false;purse.coins-=n;if(k==='epee')purse.worn.arme='sword';D.recevoir(k);return true}
 const offrir=()=>{const k=ordreDon.find(manque);D.etat.don=1;garder();if(!k)return;D.offert=k;D.etat.pieces[k]=1;garder();savePurse()
  const voir=()=>{const box=$('#gain');if(!box)return;box.textContent+='\nPremière victoire : '+N.noms[k]+(k==='jambes'||k==='gants'?' sont à toi':' est à toi');if(dom()){$('#don13')?.remove();const f=make('div','');f.id='don13';f.append(N.photo(k));box.before?.(f)}accorder();D.habiller();burst(a,a.h+PI,'block',1.4);foley(1800,700,.2,.16);tone(784,1174,.3,'triangle',.06);finir()}
  typeof setTimeout==='function'?later(voir,1500):voir()}
 listeners.push(name=>{if(name==='round')el('#don13',o=>o.remove?.())})
 const rival13=()=>{if(!bot||wire||foeLook?.legende||foeLook?.lesson||typeof gala==='object'&&gala.playing||melee?.actif)return
  const n=tout.length-tout.filter(manque).length,voulu=['gants','jambes','casque','plastron','ecu','cimier','cape'].slice(0,min(7,n+1));N.mettre(b,{...Object.fromEntries(voulu.map(k=>[k,1])),ecu:1,apparence:1});N.armer(b,b.weapon==='hands'?'sword':b.weapon,bois()?0:2)}
 const armes={sword:['L\u2019épée de bois','Deux planches, de la ficelle, et beaucoup d\u2019espoir.'],spear:['Le bâton','Long et simple. Il servait à garder des oies.']};D.armes=armes
 D.prendre=k=>{if(!D.actif())return;D.etat.bois=k in armes?k:'sword';purse.worn.arme=D.etat.bois;garder();accorder();savePurse();D.habiller();signal('debut',{bois:D.etat.bois})}
 let boite=null,apres=null,vue13=null
 const ranger=()=>{if(!boite)return;boite.remove?.();boite=apres=null;document.body.classList.remove('butin9');oldPause=false;vue13?.finir()}
 const devant=()=>{
  const s={t:0,de:.35,court:true,caches:[],passer(){},finir(){if(stage===s)stage=null;if(vue13===s)vue13=null;a.salute=0;for(const p of s.caches.splice(0))p.root.visible=true},
   step(d){s.t+=d;a.salute=ease(clamp((s.t-s.de)/.45));for(const p of fighters){p.prevX=p.x;p.prevZ=p.z;if(p.root.visible)animate(p,d)}fx(d)},
   draw(){stage=null;try{draw()}finally{stage=s}},
   oeil(){
    const large=camera.aspect>1,W=innerWidth,H=innerHeight;if(s.W!==W||s.H!==H){s.W=W;s.H=H;const q=boite?.firstChild?.getBoundingClientRect?.();s.x=q&&large?q.left/W-1:0;s.y=q&&!large?1-q.top/H:0}
    const k=1-.16*(1-ease(min(1,s.t/1.4))),f=large?34:40,D=(large?5.1:6.2)*k,u=a.h-.62+.06*sin(s.t*.35),y=D*tan(f*PI/360),x=y*camera.aspect,rx=-cos(u),rz=sin(u)
    const ex=-sin(u),ez=-cos(u),lx=s.x*x,ly=-s.y*y,cx=a.x-rx*lx,cz=a.z-rz*lx,cy=a.floor+1.02+ly
    camera.position.set(cx+ex*D*.985,max(level(cx+ex*D,cz+ez*D)+.25,cy+D*.17),cz+ez*D*.985);camera.lookAt(cx,cy,cz);for(const w of walls)w.visible=true;for(const p of fighters)if(p!==a&&p.root.visible){p.root.visible=false;s.caches.push(p)}
    if(abs(camera.fov-f)>.01){camera.fov=f;camera.updateProjectionMatrix()}}}
  stage?.finir();stage=vue13=s}
 {const c0=fight.cadre;fight.cadre=()=>{if(vue13&&!roam.active){vue13.oeil();return}c0?.()}}
 const choisir=fin=>{
  if(!D.actif()){fin?.();return}apres=fin;if(boite){if(roam.active)paused=oldPause=true;else devant();return}let k='sword'
  boite=make('div','');boite.id='butin9';boite.setAttribute('role','dialog');const panneau=make('div','panel'),photo=make('div','photos9 deux13'),nom=make('strong',''),mot=make('p',''),b9=make('button','gold','La prendre');b9.type='button'
  const montre=()=>{N.armer(a,k,3);if(!roam.active)a.armed=true;if(vue13)vue13.de=vue13.t;nom.textContent=armes[k][0];mot.textContent=armes[k][1];for(const e of photo.children)e.classList.toggle('on',e.dataset.k===k)}
  photo.append(...Object.keys(armes).map(q=>{const e=make('button','');e.type='button';e.dataset.k=q;e.setAttribute('aria-label',armes[q][0]);e.append(N.photo(q,3));e.onclick=()=>{k=q;foley(700,300,.10,.1);montre()};return e}))
  b9.onclick=()=>{const f=apres;ranger();paused=false;D.prendre(k);tone(523,784,.16,'triangle',.09);f?.()}
  panneau.append(make('div','kicker','Une chemise, des chausses, et ceci'),make('h2','','Ta première arme'),photo,nom,mot,b9);boite.append(panneau);document.body.append(boite);document.body.classList.add('butin9');montre();b9.focus?.({preventScroll:true});if(roam.active)paused=oldPause=true;else devant()
  later(()=>{for(let i=0;i<wishes.length*2+2;i++)develop()},60)}
 D.choisir=choisir
 if(typeof setTimeout==='function')later(()=>{if(typeof manette==='object')manette.plans.unshift(()=>boite&&!$('#menu')?.open?boite:null)},0)
 const echarpe=()=>{const M=new Smith().on('body'),h=hue
  for(const [y,r,t9,k] of [[.572,.335,.066,0],[.640,.305,.062,1.4]])M.patch((u,v)=>{const a=tau*u,q=tau*v,w=t9*(1+.16*sin(a*7+k+q)),R0=r+.016*sin(a*3+k);return [(R0+w*cos(q)*1.1)*sin(a),y+w*.82*sin(q)+.014*cos(a*2)-.030*(.5+.5*cos(a)),-(R0*.86+w*cos(q))*cos(a),.82+.18*cos(q-.9)]},seg(38),seg(9),k?h.lining:h.cloth,{out:[0,y,0]})
  for(const f of [-1,1]){M.cyl(.240*f,.530,-.262,.060,.060,.045,h.brass,0,seg(18),{rx:PI/2+.24,ry:-f*.62});M.stud(.256*f,.533,-.285,.032,h.gold,.8,10)}return M}
 if(riche){const p0=N.poser;N.poser=p=>{p0(p);if(p.nippes?.cape&&!p.nippes.plastron&&p.suit&&!p.echarpe13){const m=p.echarpe13=plate(p,p.body,'echarpe13',echarpe);Object.defineProperty(m,'visible',{get:()=>!!p.nippes?.cape&&!p.nippes.plastron&&p.outfit==='armure'&&!p.tronc10,set(){}})}}}
 wares.pieces13={label:'Pièce par pièce',items:{}}
 {const o0=openSheet;openSheet=function(shop,...x){if(shop&&D.actif()&&shop.id==='forge'&&(fer.some(manque)||bois()))shop={...shop,tabs:['pieces13',...shop.tabs]};return o0(shop,...x)}}
 let choix='',montre13=''
 const essayer=(cle,plus)=>{if(montre13===cle)return;montre13=cle;N.mettre(a,tenue(plus))}
 panes.pieces13=(body,cta)=>{
  const L=[...fer,'epee'],reste=L.filter(k=>k==='epee'?bois():manque(k));if(!reste.includes(choix))choix=reste[0]||L[0];const fini=!reste.length||!reste.includes(choix),court=D.prix[choix]-purse.coins
  essayer(fini?'':'p-'+choix,fini||choix==='epee'?{}:{[choix]:1});body.className='grid'
  body.replaceChildren(...L.map(k=>{const mien=!reste.includes(k),b=make('button','ware'+(k===choix?' on':'')+(mien?' mine':''));b.type='button';b.append(k==='epee'?N.photo('sword',2):N.photo(k),make('span','',noms[k][0]),make('small','',mien?'À toi':D.prix[k]+' pièces'));b.setAttribute('aria-pressed',String(k===choix));b.onclick=()=>{choix=k;burst(a,a.h+PI,'block');foley(1300,700,.12,.1);renderSheet()};return b}))
  $('#sheetNote').textContent=fini?'C\u2019est à toi.':noms[choix][1];cta.hidden=false;cta.disabled=fini||court>0;cta.textContent=fini?'À toi':court>0?'Il te manque '+court+' pièces':'Acheter · '+D.prix[choix]
  cta.onclick=()=>{if(!D.acheter(choix))return;montre13='';cheer(.6);coinSound();burst(a,a.h+PI,'block');renderSheet()}}
 {const r0=renderSheet;renderSheet=function(...x){
  if(!sheet||!D.actif()||sheet.tab==='pieces13'){r0(...x);return}const k=sheet.tab,q=rangs[k],absent=!panes[k]&&(q?manque(q):k==='arme'?bois():k==='armure'&&fer.some(manque))
  if(!absent){if(montre13){montre13='';N.mettre(a,tenue())}r0(...x);return}
  trying??=k==='arme'?'sword':starter[k];essayer(k,q?{[q]:1,...(q==='cimier'?{casque:1}:{})}:k==='armure'?{gants:1,plastron:1,jambes:1}:{});const w=purse.worn[k];purse.worn[k]='';try{r0(...x)}finally{purse.worn[k]=w}}}
 listeners.push(name=>{if(name==='look'||name==='town'||name==='partie')montre13=''})
 tells.push((o,p=a)=>{if(p===a&&D.actif()&&a.nippes?.apparence)o.t=tout.reduce((n,k,i)=>n|(D.etat.pieces[k]?1<<i:0),0)|(a.etatArme===3?128:0)})
 hears.push((d,w)=>{const n=Number.isInteger(d.t)&&d.t>=0&&d.t<256?d.t:-1;if((w.t13??-1)===n)return;w.t13=n;if(n<0){if(b.nippes)nu(b);return}
  const o=Object.fromEntries(tout.flatMap((k,i)=>n>>i&1?[[k,1]]:[])),k=weaponStats[d.w]?d.w:b.weapon;dress(b,{...starter,...b.look,...(o.ecu?{}:{ecu:'couvercle'})});b.etatArme=n&128?3:undefined;N.mettre(b,{...o,ecu:1,apparence:1});N.armer(b,k,n&128?3:2)})
 D.monde=(oui,neuve=false)=>veil(()=>{if(recit.on)recit.sortir();if(typeof visite==='object'&&visite.active)visite.finir();partie.monder(oui?'n':'',oui&&neuve);muet=true;try{reset()}finally{muet=false}ruban();if(dom()&&$('#kit')?.onclick){accueil.vu=false;$('#kit').onclick();accueil.neuf=true;accueil.redire()}})
 const ruban=()=>{if(!dom()||typeof accueil!=='object'||!accueil.reprise?.before)return;let e=$('#retour13');if(!e){if(!partie.monde)return;e=make('button','reprise','Revenir à ma partie');e.id='retour13';e.type='button';e.onclick=()=>D.monde(false);accueil.reprise.before(e)}e.hidden=!partie.monde}
 if(typeof accueil==='object'&&accueil.avis)accueil.avis.push(()=>partie.monde&&partie.courante==='libre'&&purse.duels?{petit:'Comme un nouveau joueur',grand:D.actif()&&D.reste()?'Il te manque '+D.reste()+(D.reste()>1?' pièces':' pièce'):'Ton armure est complète',texte:'Ta vraie partie t\u2019attend à côté, intacte.',bouton:'Y revenir',fn:()=>D.monde(false)}:null)
 ouvrir(keep.get('debut',null));troisSous();if(D.actif())D.habiller()
}
//@@ rail14.js
'use strict'
const rail14={on:true,partout:false,ville:false,vite:0,lent:0,dire:null,refus:0}
if(layered&&typeof R.renderBufferDirect==='function'&&typeof R.properties?.get==='function'&&typeof R.state?.useProgram==='function'&&typeof R.getContext?.()?.bindVertexArray==='function'){
 const O=rail14,gl=R.getContext(),lentement=R.renderBufferDirect,rien=T.Object3D.prototype.onBeforeRender,rienM=T.Material.prototype.onBeforeRender,V9=V()
 let props=R.properties,etat=R.state
 const lier=gl.bindVertexArray;let selon3=null,vrai=null,leger=false,epoque=0
 gl.bindVertexArray=function(v){selon3=vrai=v;lier.call(gl,v)}
 R.domElement?.addEventListener?.('webglcontextrestored',()=>{epoque++;props=R.properties;etat=R.state;selon3=vrai=null;leger=false;textures=faux=courant=null;pf=-1})
 const rendreMain=()=>{if(!leger)return;leger=false;courant=null;if(vrai!==selon3){lier.call(gl,selon3);vrai=selon3}etat.useProgram(null)}
 let textures=null,faux=null,prise=0;const prises=new Map(),usage=new Int32Array(64),nPrises=min(32,R.capabilities?.maxTextures||16)
 const espion={id:'',setValue(g,v,x){textures=x;faux={allocateTextureUnit:()=>prise++,setTexture2D:x.setTexture2D,setTexture2DArray:x.setTexture2DArray,setTexture3D:x.setTexture3D,setTextureCube:x.setTextureCube}}}
 const parTrois=(c,s,g,m,o,gr)=>{const L=textures?null:props.get(m).uniformsList;if(!L?.length){lentement.call(R,c,s,g,m,o,gr);return}espion.id=L[0].id;L.unshift(espion);try{lentement.call(R,c,s,g,m,o,gr)}finally{L.shift()}}
 const image=new Set([35678,36198,36298,36306,35682,35679,36299,36307,35680,36300,36308,36293,36289,36303,36311,36292]),lampes=/^(ambientLightColor|lightProbe|(directional|spot|point|rectArea|hemisphere)(Light|Shadow)\w*|ltc_\d|fog(Color|Near|Far|Density))$/
 const ficheP=P=>{let F=P.rail14;if(F&&F.e===epoque)return F
  const u=P.getUniforms(),m=u.map;F=P.rail14={e:epoque,p:P.program,seq:u.seq,passe:-1,U:null,recoit:undefined,listes:new WeakMap(),ecarts:new WeakMap(),prises:new Map(),pm:m.projectionMatrix,vm:m.viewMatrix,cp:m.cameraPosition,ortho:m.isOrthographic,expo:m.toneMappingExposure,rs:m.receiveShadow,mv:m.modelViewMatrix,nm:m.normalMatrix,mm:m.modelMatrix,bm:m.bindMatrix,bi:m.bindMatrixInverse,bt:m.boneTexture}
  const pris=new Set(),S=F.seq.filter(q=>image.has(q.type)).sort((a,b)=>(prises.has(b.id)?1:0)-(prises.has(a.id)?1:0));for(const q of S){const n=q.size||1;let k=prises.get(q.id);const libre=k=>{for(let i=0;i<n;i++)if(k+i>=nPrises||pris.has(k+i))return false;return true}
   if(k===undefined||!libre(k)){let mieux=-1,moins=1e9;for(let i=0;i+n<=nPrises;i++)if(libre(i)){let s=0;for(let j=0;j<n;j++)s+=usage[i+j];if(s<moins){moins=s;mieux=i}}if(mieux<0){F.trop=true;break}if(k===undefined)prises.set(q.id,mieux);k=mieux}
   for(let i=0;i<n;i++){pris.add(k+i);usage[k+i]++}F.prises.set(q,k)}
  return F}
 const liste=(F,U)=>{let L=F.listes.get(U);if(!L){L={I:[],N:[]};for(const q of F.seq){if(!(q.id in U))continue;image.has(q.type)?L.I.push(q,F.prises.get(q)):L.N.push(q)}F.listes.set(U,L)}return L}
 const ecart=(F,A,B)=>{let M=F.ecarts.get(A);if(!M)F.ecarts.set(A,M=new WeakMap());let L=M.get(B);if(!L){L=[];for(const q of liste(F,B).N)if(A[q.id]!==B[q.id]&&!lampes.test(q.id))L.push(q);M.set(B,L)}return L}
 const image9=(c,U,k,t)=>{const q=c[k];if(!q)return;U[k].value=q;if(q.matrixAutoUpdate===true)q.updateMatrix();U[t].value.copy(q.matrix)}
 const rafraichir=(m,U,s,q)=>{
  if(s&&m.fog===true&&s.fog){const f=s.fog;if(brume&&U.fogColor!==brume)U.fogColor.value.copy(brume.value);if(f.isFog){U.fogNear.value=f.near;U.fogFar.value=f.far}else if(f.isFogExp2)U.fogDensity.value=f.density}
  if(m.isShaderMaterial)return
  U.opacity.value=m.opacity;if(m.color)U.diffuse.value.copy(m.color);if(m.emissive)U.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);image9(m,U,'map','mapTransform');image9(m,U,'alphaMap','alphaMapTransform');image9(m,U,'emissiveMap','emissiveMapTransform');if(m.alphaTest>0)U.alphaTest.value=m.alphaTest
  if(m.bumpMap){image9(m,U,'bumpMap','bumpMapTransform');U.bumpScale.value=m.side===T.BackSide?-m.bumpScale:m.bumpScale}
  const e=q.envMap;if(e){U.envMap.value=e;U.flipEnvMap.value=e.isCubeTexture&&e.isRenderTargetTexture===false?-1:1;U.reflectivity.value=m.reflectivity;U.ior.value=m.ior;U.refractionRatio.value=m.refractionRatio}
  if(m.isMeshPhongMaterial){U.specular.value.copy(m.specular);U.shininess.value=max(m.shininess,1e-4)}}
 const simple=m=>(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshBasicMaterial||m.isMeshDepthMaterial||m.isShaderMaterial&&!m.isRawShaderMaterial&&!m.uniformsGroups?.length)&&!m.wireframe&&!m.lightMap&&!m.aoMap&&!m.normalMap&&!m.displacementMap&&!m.specularMap&&!m.gradientMap&&m.onBeforeRender===rienM
 let passe=0,pf=-1,pc=null,pt=null,a0=0,a1=0,a2=0,a3=0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,lumieres=-1,brume=null,courant=null,ctx=0
 const situer=c=>{const f=R.info.render.frame,e=c.matrixWorldInverse.elements,p=c.projectionMatrix.elements,t=R.getRenderTarget()
  if(f===pf&&c===pc&&t===pt&&e[12]===a0&&e[13]===a1&&e[14]===a2&&e[0]===a3&&p[0]===b0&&p[5]===b1&&p[12]===b2&&p[13]===b3&&p[8]===b4&&p[9]===b5)return
  pf=f;pc=c;pt=t;a0=e[12];a1=e[13];a2=e[14];a3=e[0];b0=p[0];b1=p[5];b2=p[12];b3=p[13];b4=p[8];b5=p[9];passe++;lumieres=-1;brume=null;courant=null
  ctx=t===null?0:t.isXRRenderTarget===true?t.texture.colorSpace===R.outputColorSpace?0:2:1}
 const memes=(r,g)=>{const A=r.A,G=g.attributes;for(let i=0;i<A.length;i+=2)if(G[A[i]]!==A[i+1])return false;return true}
 const cherche=(g,m,k)=>{const L=g.rail14;if(L===undefined)return null;for(let i=0;i<L.length;i++){const r=L[i];if(r.m===m&&r.k===k)return r}return null}
 const vaut=(r,s,g,m,o)=>{const q=r.q,I=g.index
  return r.e===epoque&&r.v===m.version&&q.__version===m.version&&props.get(m)===q&&q.uniforms===r.U&&q.currentProgram===r.P&&r.expo===R.toneMapping&&(!q.needsLights||q.lightsStateVersion===lumieres)&&(m.fog!==true||r.fog===(s?s.fog:null)&&(!r.fog||brume!==null))&&(m.envMap||null)===r.env&&I===r.I&&(I===null||I.version===r.iv)&&(!o.isInstancedMesh||o.instanceMatrix===r.im&&o.instanceColor===r.ic)&&m.uniformsNeedUpdate!==true&&memes(r,g)}
 const noter=(r,s,g,m,o,k)=>{const q=props.get(m),P=q.currentProgram;if(!P||selon3===null)return
  if(q.needsLights)lumieres=q.lightsStateVersion;if(s?.fog&&m.fog===true&&q.uniforms.fogColor)brume=q.uniforms.fogColor
  m.prog14=P.id;const F=ficheP(P);F.passe=passe;F.U=q.uniforms;F.recoit=o.receiveShadow;F.neuf=true;if(F.trop)return
  if(!r){const L=g.rail14||(g.rail14=[],g.addEventListener('dispose',jeter),g.rail14);if(L.length>7)L.shift();L.push(r={m,k})}
  const A=[];for(const n in g.attributes)A.push(n,g.attributes[n])
  const I=g.index;Object.assign(r,{e:epoque,q,U:q.uniforms,P,F,v:m.version,vao:selon3,A,I,iv:I?I.version:0,t:I?I.isGLBufferAttribute?I.type:I.array instanceof Uint32Array?5125:I.array instanceof Uint16Array?5123:5121:0,pas:I?I.isGLBufferAttribute?I.elementSize:I.array.BYTES_PER_ELEMENT:0,im:o.instanceMatrix,ic:o.instanceColor,fog:s?s.fog:null,env:m.envMap||null,expo:R.toneMapping})}
 const jeter=e=>{e.target.rail14=[]}
 const envoyer=(L,U)=>{for(let i=0;i<L.length;i++){const q=L[i];q.setValue(gl,U[q.id].value,faux)}}
 const brancher=(I,U)=>{for(let i=0;i<I.length;i+=2){const q=I[i];prise=I[i+1];q.setValue(gl,U[q.id].value,faux)}}
 R.renderBufferDirect=function(c,s,g,m,o,gr){
  if(!O.on||!O.partout&&!O.ville){if(leger)rendreMain();lentement.call(R,c,s,g,m,o,gr);return}
  if(!(o.isMesh||o.isPoints)||o.onBeforeRender!==rien||g.morphAttributes.position||R.localClippingEnabled||!simple(m)){rendreMain();O.lent++;O.dire?.(o,m,'à part');parTrois(c,s,g,m,o,gr);return}
  situer(c);const k=ctx|(o.isInstancedMesh?o.instanceColor!==null?12:4:0)|(o.isSkinnedMesh?16:0)|(o.isPoints?32:0),r=cherche(g,m,k)
  if(r===null||!faux||!vaut(r,s,g,m,o)){rendreMain();O.lent++;O.dire?.(o,m,r===null?'première fois':!faux?'sans outil':r.v!==m.version?'matière retouchée':r.q.needsLights&&r.q.lightsStateVersion!==lumieres?'lampes à lire':r.fog&&!brume?'brume à lire':r.I!==g.index||r.I&&r.I.version!==r.iv?'triangles':!memes(r,g)?'sommets':r.e!==epoque||props.get(m)!==r.q||r.q.uniforms!==r.U?'tiroirs':'autre');parTrois(c,s,g,m,o,gr);if(!patience28.tenu)noter(r,s,g,m,o,k);return}
  O.vite++;leger=true
  const F=r.F,U=r.U,q=r.q;let brancheTout=etat.useProgram(F.p)||courant!==F
  if(F.passe!==passe){
   F.passe=passe;F.pm?.setValue(gl,c.projectionMatrix);F.vm?.setValue(gl,c.matrixWorldInverse);F.cp?.setValue(gl,V9.setFromMatrixPosition(c.matrixWorld));F.ortho?.setValue(gl,c.isOrthographicCamera===true);F.expo?.setValue(gl,R.toneMappingExposure)
   rafraichir(m,U,s,q);envoyer(liste(F,U).N,U);F.U=U;brancheTout=true;F.recoit=undefined}
  else if(F.U!==U){rafraichir(m,U,s,q);envoyer(ecart(F,F.U,U),U);F.U=U;brancheTout=true}
  if(brancheTout||F.neuf){F.neuf=false;brancher(liste(F,U).I,U)}
  courant=F
  if(F.recoit!==o.receiveShadow){F.recoit=q.receiveShadow=o.receiveShadow;F.rs?.setValue(gl,o.receiveShadow)}
  if(o.isSkinnedMesh){F.bm?.setValue(gl,o.bindMatrix);F.bi?.setValue(gl,o.bindMatrixInverse);const S=o.skeleton;if(S&&F.bt){if(S.boneTexture===null)S.computeBoneTexture();prise=F.prises.get(F.bt);F.bt.setValue(gl,S.boneTexture,faux)}}
  F.mv?.setValue(gl,o.modelViewMatrix);F.nm?.setValue(gl,o.normalMatrix);F.mm?.setValue(gl,o.matrixWorld)
  etat.setMaterial(m,o.isMesh&&o.matrixWorld.determinant()<0)
  if(vrai!==r.vao){lier.call(gl,r.vao);vrai=r.vao}
  const D=g.drawRange,I=r.I;let d=D.start,f=D.start+D.count;if(gr){d=max(d,gr.start);f=min(f,gr.start+gr.count)}const plein=I?I.count:g.attributes.position.count;d=max(d,0);f=min(f,plein);const n=f-d;if(!(n>0))return
  const mode=o.isPoints?0:4,x=o.isInstancedMesh?o.count:g.isInstancedBufferGeometry?min(g.instanceCount,g._maxInstanceCount??Infinity):0
  if(o.isInstancedMesh||g.isInstancedBufferGeometry){if(!(x>0))return;I?gl.drawElementsInstanced(mode,n,r.t,d*r.pas,x):gl.drawArraysInstanced(mode,d,n,x);R.info.update(n,mode,x)}
  else{I?gl.drawElements(mode,n,r.t,d*r.pas):gl.drawArrays(mode,d,n);R.info.update(n,mode,1)}}
 let veille=0;const refus=()=>{let n=0;for(let i=0;i<8&&!gl.isContextLost();i++){const e=gl.getError();if(!e)break;if(e!==37442)n=e}return n}
 const rendre=R.render;R.render=function(s,c){try{return rendre.call(R,s,c)}finally{rendreMain();if(O.on&&O.vite&&veille<600){veille++;if(veille===1)refus();else if(veille===90||veille===600){O.refus=refus();if(O.refus)O.on=false}}}}
 O.rendreMain=rendreMain
 O.purger=()=>{if(!veille){veille=1;refus()}}
}
//@@ degrossir.js
'use strict'
const rabot14=(()=>{
 const NQ=11,sqrt=Math.sqrt,abs=Math.abs,max=Math.max,min=Math.min
 let libre=null,place=[0,0]
 const plein=q=>{if(!q.isInterleavedBufferAttribute)return q.array;const A=new Float32Array(q.count*q.itemSize);for(let i=0;i<q.count;i++)for(let k=0;k<q.itemSize;k++)A[i*q.itemSize+k]=q.array[i*q.data.stride+q.offset+k];return A}
 function* prendre(geo,formes,traits,autre){const E=libre||{fonds:{}};libre=null
  const n=E.n=geo.attributes.position.count,X=E.X=[plein(geo.attributes.position),...formes],I0=E.I0=geo.index?.array||null,m0=E.m0=I0?I0.length:n,N0=max(n,place[0]),M0=max(m0,place[1]);E.nf=X.length;E.bits=X.map(A=>new Int32Array(A.buffer,A.byteOffset,n*3));E.m=E.ne=0;E.heure=1;E.DV=[]
  const L=[],W=[];for(const [A,l,p] of traits)for(let k=0;k<l;k++)if(p[k]!==0){L.push([A,l,k]);W.push(p[k])}E.colonnes=L;E.l=L.length;E.W=Float64Array.from(W);E.autre=autre;E.nuance=!!(traits.length||autre);E.taille=1<<Math.ceil(Math.log2(n*2+2));E.cases=1<<Math.ceil(Math.log2(m0*1.4+2))
  const court=L.every(([A])=>A instanceof Float32Array||A.BYTES_PER_ELEMENT<3),petit=Int32Array,grand=Float64Array
  let neuf=0;for(const [noms,N,C] of [['table ta',max(E.taille,E.cases),petit],['point',N0,petit],['suite',N0,petit],['I',M0,petit],['P',M0,petit],['NO cher',M0,grand],['N2',M0/3,grand],['DE ea',M0,petit],['A9 eb',M0,petit],['CO ev',M0,petit],['coins',M0,petit],['rang',M0,petit],['cout',M0,Float32Array],['prix',M0,Float32Array],['juge',M0,petit],['refus',M0,petit],
   ['tete',N0+1,petit],['ou pere',N0+1,petit],['vers',N0,petit],['va',N0,petit],['mue',N0,petit],['dette',N0,Float32Array],['pris',N0,Uint8Array],['servis garde',N0,Uint8Array],['T',n*L.length,court?Float32Array:grand],['casiers',4098,petit],...X.flatMap((A,f)=>[['q'+f,N0*NQ,grand],['soi'+f,N0,grand]])]){
   const k=noms.split(' ')[0];let A=E.fonds[k];if(!A||A.length<N||!(A instanceof C)){A=E.fonds[k]=new C(Math.ceil(N*1.1));neuf+=A.byteLength}for(const q of noms.split(' '))E[q]=A;if(neuf>4e5){neuf=0;yield}}
  E.Q=X.map((A,f)=>E['q'+f]);E.soi=X.map((A,f)=>E['soi'+f]);E.chiffres=new Int32Array(E.cout.buffer)
  if(!(E.fonds.meme?.length>=n)){const A=E.fonds.meme=new Int32Array(E.vers.length);for(let v=0;v<A.length;v++)A[v]=v}E.meme=E.fonds.meme.subarray(0,n);return E}
 const rendre=E=>{E.X=E.bits=E.I0=E.colonnes=E.autre=null;libre=E}
 const prevoir=(n,m)=>{place=[n,m]},vider=()=>{libre=null;place=[0,0]}
 const points=(E,v0,v1)=>{const {bits,point,suite,table}=E,nf=bits.length,masque=E.taille-1;if(!v0)table.fill(-1,0,E.taille)
  for(let v=v0;v<v1;v++){let h=0;for(let f=0;f<nf;f++){const B=bits[f];for(let k=0;k<3;k++)h=Math.imul(h^B[v*3+k],0x5bd1e995)^h>>>13}h=(h^h>>>15)&masque
   for(;;){const q=table[h];if(q<0){table[h]=v;point[v]=v;suite[v]=v;break}let meme=true;for(let f=0;f<nf&&meme;f++){const B=bits[f];if(B[v*3]!==B[q*3]||B[v*3+1]!==B[q*3+1]||B[v*3+2]!==B[q*3+2])meme=false}if(meme){point[v]=q;suite[v]=suite[q];suite[q]=v;break}h=h+1&masque}}}
 const colonne=(E,v0,v1,c)=>{const [A,l,k]=E.colonnes[c],T=E.T,L=E.l;for(let v=v0,i=v0*l+k,o=v0*L+c;v<v1;v++,i+=l,o+=L)T[o]=A[i]}
 const facettes=(E,k0,k1)=>{const {I0,point,I,P}=E;let m=E.m;for(let k=k0;k<k1;k+=3){const a=I0?I0[k]:k,b=I0?I0[k+1]:k+1,c=I0?I0[k+2]:k+2,p=point[a],q=point[b],r=point[c];if(p!==q&&q!==r&&p!==r){I[m]=a;I[m+1]=b;I[m+2]=c;P[m]=p;P[m+1]=q;P[m+2]=r;m+=3}}E.m=m}
 const sens=(E,k0,k1)=>{const {P,NO,N2}=E,A=E.X[0];for(let k=k0;k<k1;k+=3){const a=P[k]*3,b=P[k+1]*3,c=P[k+2]*3,ux=A[b]-A[a],uy=A[b+1]-A[a+1],uz=A[b+2]-A[a+2],vx=A[c]-A[a],vy=A[c+1]-A[a+1],vz=A[c+2]-A[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;NO[k]=x;NO[k+1]=y;NO[k+2]=z;N2[k/3]=x*x+y*y+z*z}}
 const aretes=(E,k0,k1)=>{const {P,NO,N2,ta,ea,eb,ev}=E,masque=E.cases-1;let ne=E.ne
  for(let k=k0;k<k1;k+=3)for(let e=0;e<3;e++){const p=P[k+e],q=P[e===2?k:k+e+1],a=p<q?p:q,b=p<q?q:p;let h=Math.imul(a,0x9e3779b1)^Math.imul(b,0x85ebca6b);h=(h^h>>>15)&masque
   for(;;){const i=ta[h]-1;if(i<0){ta[h]=ne+1;ea[ne]=a;eb[ne]=b;ev[ne++]=k*4+e;break}
    if(ea[i]===a&&eb[i]===b){const la=ev[i];let v=-1;if(la>=0){const j=(la>>2);if(NO[k]*NO[j]+NO[k+1]*NO[j+1]+NO[k+2]*NO[j+2]<-.9*sqrt(N2[k/3]*N2[j/3]))v=-2-la}ev[i]=v;break}
    h=h+1&masque}}
  E.ne=ne}
 const plan=(q,o,p0,p1,p2,p3,p4,p5,p6,p7,p8,p9,w)=>{q[o]+=p0;q[o+1]+=p1;q[o+2]+=p2;q[o+3]+=p3;q[o+4]+=p4;q[o+5]+=p5;q[o+6]+=p6;q[o+7]+=p7;q[o+8]+=p8;q[o+9]+=p9;q[o+10]+=w}
 const plans=(E,k0,k1,f)=>{const {P,NO,N2}=E,A=E.X[f],q=E.Q[f]
  for(let k=k0;k<k1;k+=3){const pa=P[k],pb=P[k+1],pc=P[k+2],a=pa*3;let x,y,z,l
   if(f){const b=pb*3,c=pc*3,ux=A[b]-A[a],uy=A[b+1]-A[a+1],uz=A[b+2]-A[a+2],vx=A[c]-A[a],vy=A[c+1]-A[a+1],vz=A[c+2]-A[a+2];x=uy*vz-uz*vy;y=uz*vx-ux*vz;z=ux*vy-uy*vx;l=sqrt(x*x+y*y+z*z)}else{x=NO[k];y=NO[k+1];z=NO[k+2];l=sqrt(N2[k/3])}
   if(l<1e-14)continue;x/=l;y/=l;z/=l;const d=-(x*A[a]+y*A[a+1]+z*A[a+2]),p0=l*x*x,p1=l*x*y,p2=l*x*z,p3=l*x*d,p4=l*y*y,p5=l*y*z,p6=l*y*d,p7=l*z*z,p8=l*z*d,p9=l*d*d
   plan(q,pa*NQ,p0,p1,p2,p3,p4,p5,p6,p7,p8,p9,l);plan(q,pb*NQ,p0,p1,p2,p3,p4,p5,p6,p7,p8,p9,l);plan(q,pc*NQ,p0,p1,p2,p3,p4,p5,p6,p7,p8,p9,l)}}
 const bordures=(E,i0,i1,f,bords)=>{const {P,ev}=E,A=E.X[f],q=E.Q[f]
  for(let i=i0;i<i1;i++){const s=ev[i];if(s===-1)continue;const s1=s<0?-2-s:s,k=s1>>2,e=s1&3,pa=P[k+e],pb=P[k+(e+1)%3],a=pa*3,b=pb*3,c=P[k+(e+2)%3]*3,ux=A[b]-A[a],uy=A[b+1]-A[a+1],uz=A[b+2]-A[a+2],vx=A[c]-A[a],vy=A[c+1]-A[a+1],vz=A[c+2]-A[a+2],L=ux*ux+uy*uy+uz*uz;if(L<1e-14)continue
   const t=(ux*vx+uy*vy+uz*vz)/L;let x=vx-t*ux,y=vy-t*uy,z=vz-t*uz;const l=sqrt(x*x+y*y+z*z);if(l<1e-9)continue;x/=l;y/=l;z/=l;const d=-(x*A[a]+y*A[a+1]+z*A[a+2]),w=L*bords,p0=w*x*x,p1=w*x*y,p2=w*x*z,p3=w*x*d,p4=w*y*y,p5=w*y*z,p6=w*y*d,p7=w*z*z,p8=w*z*d,p9=w*d*d
   plan(q,pa*NQ,p0,p1,p2,p3,p4,p5,p6,p7,p8,p9,w);plan(q,pb*NQ,p0,p1,p2,p3,p4,p5,p6,p7,p8,p9,w)}}
 const juger=(q,o,x,y,z)=>x*(q[o]*x+2*(q[o+1]*y+q[o+2]*z+q[o+3]))+y*(q[o+4]*y+2*(q[o+5]*z+q[o+6]))+z*(q[o+7]*z+2*q[o+8])+q[o+9]
 const chezSoi=(E,p0,p1,f)=>{const A=E.X[f],q=E.Q[f],soi=E.soi[f];for(let p=p0;p<p1;p++)soi[p]=juger(q,p*NQ,A[p*3],A[p*3+1],A[p*3+2])}
 const ouvrir=(E,i0,i1)=>{E.ta.fill(0,i0,i1);E.ne=0},vierge=(E,p0,p1,f)=>{E.Q[f].fill(0,p0*NQ,p1*NQ)},oublier=(E,k0,k1)=>{if(!k0){E.dette.fill(0,0,E.n);E.mue.fill(1,0,E.n)}E.juge.fill(0,k0,k1);E.refus.fill(0,k0,k1)}
 const compter=(E,k0,k1)=>{const {P,I,tete,servis}=E;for(let k=k0;k<k1;k++){tete[P[k]+1]++;servis[I[k]]=1}}
 const cumuler=(E,i0,i1)=>{const {tete,ou}=E;let s=tete[i0];for(let i=i0;i<i1;i++){ou[i]=s;s+=tete[i+1];tete[i+1]=s}}
 const ranger=(E,k0,k1)=>{const {P,ou,coins}=E;for(let k=k0;k<k1;k+=3){coins[ou[P[k]]++]=k*4;coins[ou[P[k+1]]++]=k*4+1;coins[ou[P[k+2]]++]=k*4+2}}
 const couts=(E,k0,k1)=>{const {P,tete,coins,X,Q,soi,DE,A9,CO,cout,nf,mue,juge,prix,refus,heure}=E,A0=X[0],q0=Q[0],s0=soi[0];let nc=E.nc
  for(let k=k0;k<k1;k+=3)for(let e=0;e<3;e++){const n9=k+e,a=P[n9],b=P[e===2?k:n9+1],su=juge[n9],de=su>>2;let sens=su&3
   if(de<mue[a]||de<mue[b]){let u=0,v=0,neuf=0
    if(a>b)for(let i=tete[b],i1=tete[b+1];i<i1;i++){const c=coins[i],r=c&3,j=c>>2;if(P[r===2?j:j+r+1]===a){neuf=2;break}}
    if(neuf===0){const oa=a*NQ,ob=b*NQ;let w=q0[oa+10]+q0[ob+10]||1,s=abs(juger(q0,oa,A0[b*3],A0[b*3+1],A0[b*3+2])+s0[b])/w;u=s>0?s:0;s=abs(juger(q0,ob,A0[a*3],A0[a*3+1],A0[a*3+2])+s0[a])/w;v=s>0?s:0
     for(let f=1;f<nf;f++){const q=Q[f],A=X[f],S=soi[f];w=q[oa+10]+q[ob+10]||1;s=abs(juger(q,oa,A[b*3],A[b*3+1],A[b*3+2])+S[b])/w;if(s>u)u=s;s=abs(juger(q,ob,A[a*3],A[a*3+1],A[a*3+2])+S[a])/w;if(s>v)v=s}
     if(u<=v)prix[n9]=u;else{neuf=1;prix[n9]=v}}
    if(neuf!==sens)refus[n9]=0;sens=neuf;juge[n9]=heure*4+neuf}
   if(sens===2)continue;if(sens===0){DE[nc]=a;A9[nc]=b}else{DE[nc]=b;A9[nc]=a}CO[nc]=n9;cout[nc++]=prix[n9]}
  E.nc=nc}
 const trier=(E,i0,i1)=>{const {casiers,chiffres}=E;for(let i=i0;i<i1;i++)casiers[(chiffres[i]>>>19)+1]++}
 const classer=(E,i0,i1)=>{const {casiers,chiffres,rang}=E;for(let i=i0;i<i1;i++)rang[casiers[chiffres[i]>>>19]++]=i}
 const teinte=(T,L,W,autre,v,w)=>{let s=autre===null?0:autre(v,w);v*=L;w*=L;for(let k=0;k<L;k++){const d=(T[v+k]-T[w+k])*W[k];s+=d*d}return s}
 const jumeau=(E,v,a,b)=>{const {tete,coins,I,P,suite,T,W,l,autre}=E;let best=-1,B=1e18
  for(let i=tete[a],i1=tete[a+1];i<i1;i++){const c=coins[i],e=c&3,k=c>>2;if(I[k+e]!==v)continue;const x=e===2?k:k+e+1,y=e===0?k+2:k+e-1,j=P[x]===b?x:P[y]===b?y:-1;if(j<0)continue;const s=teinte(T,l,W,autre,v,I[j])*.25;if(s<B){B=s;best=I[j]}}
  if(best<0){let w=b;do{const s=teinte(T,l,W,autre,v,w);if(s<B){B=s;best=w}w=suite[w]}while(w!==b)}return best}
 const perte=(E,v,w,a,b)=>{const {tete,coins,I,P,vers,va,T,W,l,autre}=E,A=E.X[0],bx=A[b*3],by=A[b*3+1],bz=A[b*3+2],gx=A[a*3]-bx,gy=A[a*3+1]-by,gz=A[a*3+2]-bz;let best=-9,x1=0,x2=0,p9=-1,q9=-1
  for(let j=tete[a],j1=tete[a+1];j<j1;j++){const c=coins[j],e=c&3,k=c>>2;if(I[k+e]!==v)continue;const x=e===2?k:k+e+1,y=e===0?k+2:k+e-1,p=va[P[x]],q=va[P[y]];if(p===b||q===b||p===q)continue
   const ex=A[p*3]-bx,ey=A[p*3+1]-by,ez=A[p*3+2]-bz,fx=A[q*3]-bx,fy=A[q*3+1]-by,fz=A[q*3+2]-bz,ee=ex*ex+ey*ey+ez*ez,ef=ex*fx+ey*fy+ez*fz,ff=fx*fx+fy*fy+fz*fz,D9=ee*ff-ef*ef;if(D9<1e-18)continue
   const ge=gx*ex+gy*ey+gz*ez,gf=gx*fx+gy*fy+gz*fz,m1=(ff*ge-ef*gf)/D9,m2=(ee*gf-ef*ge)/D9,dans=min(m1,m2,1-m1-m2);if(dans>best){best=dans;x1=m1;x2=m2;p9=vers[I[x]];q9=vers[I[y]]}}
  let s=autre===null?0:autre(v,w)*.36;const V9=v*l,W9=w*l;if(p9<0||best<-.4){for(let k=0;k<l;k++){const d=(T[V9+k]-T[W9+k])*W[k]*.6;s+=d*d}return sqrt(s)}
  x1=max(0,x1);x2=max(0,x2);let x0=max(0,1-x1-x2);const t=x0+x1+x2;x0/=t;x1/=t;x2/=t;const p=p9*l,q=q9*l;for(let k=0;k<l;k++){const d=(T[V9+k]-x0*T[W9+k]-x1*T[p+k]-x2*T[q+k])*W[k];s+=d*d}return sqrt(s)}
 const fondre=(E,permis,assez)=>{const {P,tete,coins,X,Q,soi,DE,A9,CO,cout,rang,vers,va,pris,servis,suite,dette,DV,nf,nuance,nc,faut,seuil,mue,refus,cher:cher9,debut}=E,X0=X[0];let i=E.i,ote=E.ote,faits=E.faits,heure=E.heure,peine=0,fini=false
  for(;;i++){if(i>=nc||ote>=faut){fini=true;break}if(peine>assez)break;const c=rang[i];if(cout[c]>seuil){fini=true;break}const a=DE[c],b=A9[c];peine++;if(pris[a]||pris[b])continue
   const n9c=CO[c];if(refus[n9c]>=mue[a]&&cher9[n9c]>permis)continue
   let net=true,n9=0;const j0=tete[a],j1=tete[a+1];peine+=j1-j0;for(let j=j0;j<j1&&net;j++){const c=coins[j],e=c&3,k=c>>2,p=va[P[e===2?k:k+e+1]],q=va[P[e===0?k+2:k+e-1]];if(p===b||q===b){n9++;continue}if(p===q||p===a||q===a)continue
    for(let f=0;f<nf&&net;f++){const A=f?X[f]:X0,px=A[p*3],py=A[p*3+1],pz=A[p*3+2],ex=A[q*3]-px,ey=A[q*3+1]-py,ez=A[q*3+2]-pz,ax=A[a*3]-px,ay=A[a*3+1]-py,az=A[a*3+2]-pz,bx=A[b*3]-px,by=A[b*3+1]-py,bz=A[b*3+2]-pz,x=ey*az-ez*ay,y=ez*ax-ex*az,z=ex*ay-ey*ax,X9=ey*bz-ez*by,Y9=ez*bx-ex*bz,Z9=ex*by-ey*bx,d=x*X9+y*Y9+z*Z9;if(d<.2*sqrt((x*x+y*y+z*z)*(X9*X9+Y9*Y9+Z9*Z9)))net=false}}
   if(!net){refus[n9c]=mue[a]<=debut?heure:0;cher9[n9c]=Infinity;continue}
   let v=a,cher=0,nd=0;do{if(servis[v]){const w=jumeau(E,v,a,b);if(nuance)cher=max(cher,perte(E,v,w,a,b));DV[nd]=v;DV[nd+1]=w;nd+=2;peine+=2*(j1-j0)}v=suite[v]}while(v!==a);if(cher){cher+=dette[a]*.7;if(cher>permis){refus[n9c]=mue[a]<=debut?heure:0;cher9[n9c]=cher;continue}}
   if(nuance)dette[b]=max(dette[b],cher,dette[a]*.7)
   for(let j=0;j<nd;j+=2)vers[DV[j]]=DV[j+1];heure++;mue[b]=heure;for(let j=j0;j<j1;j++){const c=coins[j],e=c&3,k=c>>2;mue[va[P[e===2?k:k+e+1]]]=heure;mue[va[P[e===0?k+2:k+e-1]]]=heure}
   va[a]=b;pris[a]=pris[b]=1;faits++;ote+=max(1,n9);for(let f=0;f<nf;f++){const q=Q[f],A=X[f],oa=a*NQ,ob=b*NQ;for(let k=0;k<NQ;k++)q[ob+k]+=q[oa+k];soi[f][b]=juger(q,ob,A[b*3],A[b*3+1],A[b*3+2])}}
  E.i=i;E.ote=ote;E.faits=faits;E.heure=heure;return fini}
 const suivre=(E,k,o)=>{const {juge,prix,refus,cher}=E;for(let e=0;e<3;e++){juge[o+e]=juge[k+e];prix[o+e]=prix[k+e];refus[o+e]=refus[k+e];cher[o+e]=cher[k+e]}}
 const reecrire=(E,k0,k1)=>{const {I,P,vers,va}=E;let o=E.o;for(let k=k0;k<k1;k+=3){const p=va[P[k]],q=va[P[k+1]],r=va[P[k+2]];if(p!==q&&q!==r&&p!==r){const a=vers[I[k]],b=vers[I[k+1]],c=vers[I[k+2]];I[o]=a;I[o+1]=b;I[o+2]=c;P[o]=p;P[o+1]=q;P[o+2]=r;if(o!==k)suivre(E,k,o);o+=3}}E.o=o}
 const chef=(pere,i)=>{while(pere[i]!==i){pere[i]=pere[pere[i]];i=pere[i]}return i}
 const lier=(E,k0,k1)=>{const {P,pere}=E;for(let k=k0;k<k1;k+=3){const a=chef(pere,P[k]);pere[chef(pere,P[k+1])]=a;pere[chef(pere,P[k+2])]=chef(pere,a)}}
 const emboiter=(E,k0,k1)=>{const {P,pere,garde,boite,vers}=E,A=E.X[0];for(let k=k0;k<k1;k++){const p=P[k]*3,c=chef(pere,P[k]);if(!garde[c]){garde[c]=1;vers[c]=boite.length/6;boite.push(1e9,1e9,1e9,-1e9,-1e9,-1e9)}const o=vers[c]*6;for(let r=0;r<3;r++){const w=A[p+r];if(w<boite[o+r])boite[o+r]=w;if(w>boite[o+r+3])boite[o+r+3]=w}}}
 const mesurer=(E,p0,p1,permis)=>{const {garde,boite,vers}=E;for(let c=p0;c<p1;c++)if(garde[c]){const o=vers[c]*6,x=boite[o+3]-boite[o],y=boite[o+4]-boite[o+1],z=boite[o+5]-boite[o+2],grand=max(x,y,z),moyen=max(min(x,y),min(max(x,y),z));garde[c]=grand>1.5*permis&&moyen>.5*permis?2:1}}
 const garder=(E,k0,k1)=>{const {I,P,pere,garde}=E;let o=E.o;for(let k=k0;k<k1;k+=3)if(garde[chef(pere,P[k])]===2){I[o]=I[k];I[o+1]=I[k+1];I[o+2]=I[k+2];P[o]=P[k];P[o+1]=P[k+1];P[o+2]=P[k+2];if(o!==k)suivre(E,k,o);o+=3}E.o=o}
 return {prendre,rendre,prevoir,vider,points,colonne,facettes,sens,ouvrir,aretes,vierge,plans,bordures,chezSoi,oublier,compter,cumuler,ranger,couts,trier,classer,fondre,reecrire,lier,emboiter,mesurer,garder}
})()
function* degrossir14(geo,paliers,{formes=[],traits=[],autre=null,bords=10}={}){
 const r=rabot14,E=yield* r.prendre(geo,formes,traits,autre),{n,m0,nf}=E,sorties=[]
 const elan={},allure=(nom,c)=>{const q=elan[nom]||c>>4;elan[nom]=Math.min(c,q*2);return q},tranches=function*(nom,N,c,...o){for(let i=0;i<N;){const j=Math.min(N,i+allure(nom,c));r[nom](E,i,j,...o);i=j;yield}}
 try{
  yield* tranches('points',n,2048);for(let c=0;c<E.l;c++)yield* tranches('colonne',n,16384,c);yield* tranches('facettes',m0,12288);let m=E.m
  yield* tranches('sens',m,6144);yield* tranches('ouvrir',E.cases,65536);yield* tranches('aretes',m,3072)
  for(let f=0;f<nf;f++){yield* tranches('vierge',n,6144,f);yield* tranches('plans',m,3072,f);yield* tranches('bordures',E.ne,4096,f,bords);yield* tranches('chezSoi',n,8192,f)}
  yield* tranches('oublier',m,32768)
  for(const [but,permis] of paliers){const E2=permis*permis
   for(let tour=0;tour<40&&m/3>but;tour++){
    E.tete.fill(0,0,n+1);E.servis.fill(0,0,n);yield* tranches('compter',m,12288);yield* tranches('cumuler',n,16384);yield* tranches('ranger',m,12288)
    E.nc=0;yield* tranches('couts',m,3072);const nc=E.nc
    E.casiers.fill(0,0,4098);yield* tranches('trier',nc,16384);for(let i=0;i<4097;i++)E.casiers[i+1]+=E.casiers[i];yield* tranches('classer',nc,16384)
    const faut=E.faut=m/3-but;E.seuil=nc?Math.min(E2,Math.max(1e-12,E.cout[E.rang[Math.min(nc-1,faut>>1)]]*1.6)):0;E.vers.set(E.meme);E.va.set(E.meme);E.pris.fill(0,0,n);E.i=E.ote=E.faits=0;E.debut=E.heure
    while(!r.fondre(E,permis,allure('fondre',2048)))yield
    if(!E.faits)break;E.o=0;yield;yield* tranches('reecrire',m,6144);m=E.o}
   E.pere.set(E.meme);E.garde.fill(0,0,n);E.boite=[];yield* tranches('lier',m,6144);yield* tranches('emboiter',m,6144);yield* tranches('mesurer',n,8192,permis);E.o=0;yield* tranches('garder',m,6144);m=E.o
   const L=n>65535?new Uint32Array(m):new Uint16Array(m);L.set(E.I.subarray(0,m));sorties.push(L);yield}
 }finally{r.rendre(E)}
 return sorties}
const ombreCourte=(o,court,bout=null)=>{const g=o.geometry;let q=g.userData.ombre14
 if(!q){const n=g.index.count;if(bout)q={n,d:bout[0],m:bout[1]};else{const A=g.index.array,B=new A.constructor(n+court.length);B.set(A);B.set(court,n);g.setIndex(new T.BufferAttribute(B,1));q={n,d:n,m:court.length}}g.userData.ombre14=q;g.setDrawRange(0,n)}
 o.onBeforeShadow=()=>g.setDrawRange(q.d,q.m);o.onAfterShadow=()=>g.setDrawRange(0,q.n);return o}
//@@ auloin.js
'use strict'
const oeil14={f:new T.Frustum(),m:new T.Matrix4(),s:new T.Sphere(),x:0,y:0,z:0,
 lire(){camera.updateMatrixWorld();this.f.setFromProjectionMatrix(this.m.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));const p=camera.position;this.x=p.x;this.y=p.y;this.z=p.z},
 voit(x,y,z,r){const s=this.s,D=hypot(x-this.x,z-this.z);s.center.set(x,y,z);s.radius=r+.06*D;return this.f.intersectsSphere(s)},
 loin(x,z){return hypot(x-this.x,z-this.z)},
 repos:(D,vu)=>!vu?.16:D<9?0:D<16?1/36:D<28?1/23:1/16}
const fins14={on:true,ecarts:[.0018,.0045,.011,.026],mini:2400,lots:new WeakMap(),file:[],faites:0,gagne:0,pour:()=>null,choisir:(m,D)=>m.geometry,prendre:m=>m.geometry,ombre:m=>m.geometry}
if(layered){
 const O=fins14,tol=()=>2*Math.tan((camera.fov||49)*PI/360)/max(400,R.domElement.height)
 const poids={normal:[.006,.006,.006,0],color:[.2,.2,.2,0],uv:[.05,.05],uv1:[.05,.05],uvw:[.004,.004,1],fx:[.06,.06],dye:[1,.06,.06,.06],lock:[.02,.02,.02,.02],et:[.3,.3,.02,.02],d2:[.1,.1,.1,0],d3:[.1,.1,.1,0],pl:[.03,.03,1,.03],aile:[1]}
 const bouge=/^(joint|skinIndex|skinWeight|position|tangent)$/
 const os14=g=>{const J=g.attributes.joint,I=g.attributes.skinIndex,W=g.attributes.skinWeight;if(J){const A=J.array;return (v,w)=>{v*=4;w*=4;let s=0;if(A[v]!==A[w]||A[v+2]!==A[w+2])s=.012;else s=.01*abs(A[v+1]-A[w+1]);return s*s}}
  if(!I||!W)return null;const n=I.itemSize,A=I.array,B=W.array,k9=W.normalized?1/(B instanceof Uint8Array?255:65535):1;return (v,w)=>{let s=0;for(let a=0;a<n;a++){const p=B[v*n+a];if(!p)continue;let q=0;for(let b=0;b<n;b++)if(A[w*n+b]===A[v*n+a])q+=B[w*n+b];s+=max(0,p-q)}s*=k9*.014;return s*s}}
 const traitsDe=g=>{const L=[];for(const k in g.attributes){const q=g.attributes[k];if(bouge.test(k)||q.isInstancedBufferAttribute||q.isInterleavedBufferAttribute)continue;const e=q.normalized?1/({Int8Array:127,Uint8Array:255,Int16Array:32767,Uint16Array:65535}[q.array.constructor.name]||1):1,p=poids[k]||[.03,.03,.03,.03];L.push([q.array,q.itemSize,Array.from({length:q.itemSize},(_,i)=>(p[i]??0)*e)])}return L}
 const tenable=g=>g.index&&g.index.count>=O.mini*3&&g.drawRange.count===Infinity&&g.groups.length<2&&!Object.keys(g.morphAttributes).length&&g.attributes.position.usage===T.StaticDrawUsage&&!g.isInstancedBufferGeometry&&g.attributes.position.array instanceof Float32Array&&!g.attributes.position.isInterleavedBufferAttribute
 O.outils={tenable,traitsDe,os14,variante:(g,I)=>variante(g,I)}
 O.pour=g=>{let f=O.lots.get(g);if(f===undefined){if(!tenable(g)){O.lots.set(g,null);return null}O.lots.set(g,f={g,L:null,v:g.attributes.position.version,i:g.index,iv:g.index.version,t,demande:false,mort:false});return f}
  if(f&&(f.v!==g.attributes.position.version||f.i!==g.index||f.iv!==g.index.version)){f.mort=true;O.lots.set(g,null);return null}
  if(f&&!f.demande&&t-f.t>.8){demander(f);O.reprendre()}
  return f}
 const demander=f=>{f.demande=true;O.file.push(f)}
 const variante=(g,I)=>{const v=new T.BufferGeometry();for(const k in g.attributes)v.setAttribute(k,g.attributes[k]);v.setIndex(new T.BufferAttribute(I,1));if(!g.boundingSphere)g.computeBoundingSphere();v.boundingSphere=g.boundingSphere;v.boundingBox=g.boundingBox;v.userData.de14=g;return v}
 function* tailler(){let it=null;try{while(O.file.length){O.file.sort((p,q)=>(q.vu||0)-(p.vu||0));let n9=0,m9=0;for(const q of O.file)if(!q.mort){n9=max(n9,q.g.attributes.position.count);m9=max(m9,q.g.index.count)}rabot14.prevoir(n9,m9);const f=O.file.shift(),g=f.g;if(f.mort)continue
   it=degrossir14(g,O.ecarts.map(e=>[60,e]),{traits:g.userData.souple?traitsDe(g).map(([A,n,w])=>[A,n,w.map(v=>v*g.userData.souple)]):traitsDe(g),autre:os14(g)});let r;while(!(r=it.next()).done&&!f.mort)yield souffle();if(!r.done)it.return();if(f.mort)continue
   let n=g.index.count;f.L=r.value.map(I=>{if(I.length>n*.86)return null;n=I.length;return variante(g,I)});O.faites++;yield souffle()}}finally{O.enCours=false;it?.return();rabot14.vider()}}
 let image=0,vue=-1,debut=0,mienne=0,depense=0,large=2,suite=null,gens=false,faites=''
 listeners.push(nom=>{if(nom==='draw'){image++;mienne+=(depense-mienne)*.05;depense=0;large=clamp(.7*pace.cible()-(pace.script-mienne),.25,typeof sheet!=='undefined'&&sheet?7:2)}else if(nom==='round'&&!roam.active)O.suspendre();else if(nom==='town'&&roam.active)O.reprendre()})
 const souffle=()=>{if(paused||veiled||!roam.active)return;const h=performance.now();if(vue!==image){vue=image;debut=h;return}depense=h-debut;if(depense>=large)return 'attend'}
 O.annoncer=(...L)=>{let n9=0;for(const r of L)r?.traverse?.(o=>{if(!o.isMesh||o.isInstancedMesh||!(o.geometry.index?.count>=O.mini*3))return;const f=O.pour(o.geometry);if(f&&!f.demande){f.vu=t+1e3-n9++;demander(f)}});return O.reprendre()}
 O.suspendre=()=>{const i=aisance.travaux?.findIndex(o=>o.nom==='finesses')??-1;if(i>=0)suite=aisance.travaux.splice(i,1)[0].suite}
 O.reprendre=()=>{if(suite){const s=suite;suite=null;etaler(s,'finesses');return true}if(O.enCours||!O.file.length)return false;O.enCours=true;etaler(tailler(),'finesses');return true}
 O.devancer=()=>{const cle=town.children.length+'|'+world.children.length;if(cle!==faites){faites=cle;const voir=o=>{if(o.parent===town&&rooms[o.userData.q])return;const g=o.geometry;if(o.isMesh&&!o.isInstancedMesh&&g.index?.count>=O.mini*3&&!tas14.tient(o)){const f=O.pour(g);if(f&&!f.demande)demander(f)}for(const c of o.children)voir(c)};voir(land);for(const o of world.children)if(o===a.root||o.userData.vivant&&o!==b.root)voir(o)}return O.reprendre()}
 coulisses.file.push(()=>{if(typeof aisance!=='object'||!aisance.loge||!aisance.naitre)return;const n0=aisance.naitre,l0=aisance.loge;aisance.naitre=()=>{const v=n0();gens=!v;return v};aisance.loge=()=>l0()||paused&&gens&&!aisance.file.length&&!roam.active&&O.devancer()})
 O.oublier=g=>{const f=O.lots.get(g);if(f){f.mort=true;f.L?.forEach(v=>v?.dispose())}O.lots.delete(g)}
 const PRES=3.4;let point=0;O.regler=()=>{point=tol()}
 O.choisir=(m,D,large=1)=>{const g=m.geometry;if(!g.index||g.index.count<O.mini*3)return g;const f=O.pour(g);if(!f)return g;f.vu=t;if(!f.L||D<PRES){m.userData.fin14=-1;return g}const e=D*point*large,E=O.ecarts;let k=-1;for(let i=0;i<4;i++)if(f.L[i]&&E[i]<=e*(m.userData.fin14>=i?1.08:1))k=i;m.userData.fin14=k;return k<0?g:f.L[k]}
 O.ombre=m=>{const f=O.lots.get(m.geometry.userData.de14||m.geometry);return f?.L&&(f.L[2]||f.L[1]||f.L[0])||m.geometry}
 const boule=new T.Sphere(),oeilLa=V(),envers14=new T.Matrix4()
 const cadres=new WeakMap(),cadre=g=>{let B=cadres.get(g);if(!B){const P=g.attributes.position.array;let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2];if(x!==x||y!==y||z!==z)continue;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}cadres.set(g,B=new T.Box3(V(x0,y0,z0),V(x1,y1,z1)))}return B}
 const bord=(g,m)=>{const B=cadre(g);return max(.6,B.distanceToPoint(oeilLa.copy(camera.position).applyMatrix4(envers14.copy(m.matrixWorld).invert())))}
 O.prendre=m=>{const g=m.geometry;if(!g.index||g.index.count<O.mini*3)return g;const s=g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere);boule.copy(s).applyMatrix4(m.matrixWorld);const p=camera.position;return O.choisir(m,boule.radius>2.5?bord(g,m):max(.6,hypot(boule.center.x-p.x,boule.center.y-p.y,boule.center.z-p.z)-boule.radius*.7))}
}
const series14={lots:new Map(),n:0,recevoir:()=>false,commencer(){},finir(){}}
if(layered){
 const O=series14,noms=new WeakMap(),M=new T.Matrix4()
 const cle=m=>{const q=m.material;let k=noms.get(q);if(k===undefined){k=q.onBeforeCompile!==T.Material.prototype.onBeforeCompile||q.map?q.uuid:[q.opacity,q.type,q.color?.getHex(),q.emissive?.getHex(),q.specular?.getHex(),q.shininess,q.transparent,q.depthWrite,q.side,q.blending].join();noms.set(q,k)}return m.geometry.uuid+'|'+k+'|'+m.renderOrder+(m.receiveShadow?'o':'')}
 O.bonne=m=>m.isMesh&&!m.isSkinnedMesh&&!m.isInstancedMesh&&!Array.isArray(m.material)&&!m.children.length&&(m.geometry.type==='RingGeometry'||m.geometry.type==='CircleGeometry')&&!m.castShadow
 O.commencer=()=>{for(const S of O.lots.values())S.n=0}
 O.recevoir=m=>{const k=cle(m);let S=O.lots.get(k);if(!S){const g=new T.BufferGeometry(),q=m.material.clone(),im=new T.InstancedMesh(g.copy(m.geometry),q,16);im.name='serie14';im.frustumCulled=false;im.castShadow=false;im.receiveShadow=m.receiveShadow;im.renderOrder=m.renderOrder;im.matrixAutoUpdate=im.matrixWorldAutoUpdate=false;im.layers.enableAll();im.userData.serie14=true;O.lots.set(k,S={im,n:0,x:0,z:0,D:1e9})}
  if(S.n>=16||m.material.opacity!==S.im.material.opacity)return false
  const e=m.matrixWorld.elements,A=S.im.instanceMatrix.array,o=S.n*16;for(let i=0;i<16;i++)A[o+i]=e[i];const D=hypot(e[12]-camera.position.x,e[14]-camera.position.z);if(!S.n||D<S.D){S.D=D;S.x=e[12];S.z=e[14]}S.n++;return true}
 O.finir=L=>{for(const S of O.lots.values()){const im=S.im;im.count=S.n;if(!S.n)continue;const A=im.instanceMatrix.array;for(let i=0;i<S.n;i++){A[i*16+12]-=S.x;A[i*16+14]-=S.z}im.instanceMatrix.needsUpdate=true;im.matrixWorld.makeTranslation(S.x,0,S.z);L.push(im)}}
}
//@@ soute.js
'use strict'
const soute29={fil:null,dedans:new Map(),n:0,pris:0,plies:0,peintes:0,repeintes:0,occupee:false,perdu:'',retour:null,sait:typeof Worker==='function'&&typeof CompressionStream==='function'&&typeof DecompressionStream==='function'&&typeof document!=='undefined'&&!!document.baseURI&&!R.software}
{
 const S=soute29,attente=new Map()
 const rater=mot=>{S.perdu=String(mot||'soute');S.sait=false;S.fil?.terminate?.();S.fil=null;for(const ok of [...attente.values()])ok(null);attente.clear()}
 const ouvrir=()=>{if(S.fil||!S.sait)return S.fil;try{
  const f=new Worker('soutier.js?v=76de242c04');f.onerror=e=>rater(e?.message||'fil');f.onmessage=e=>{const d=e.data,non=d.quoi==='non',c=d.k+(non?d.de||'rend':d.quoi),ok=attente.get(c);attente.delete(c);if(non)S.perdu=d.mot;ok?.(non?null:d)};S.fil=f
 }catch(e){S.sait=false}return S.fil}
 const demander=(d,envoi)=>new Promise(ok=>{attente.set(d.k+d.quoi,ok);S.fil.postMessage(d,envoi||[])})
 let essai=null;const eprouver=()=>essai??=(async()=>{if(!ouvrir())return false
  const A=Float32Array.from({length:3000},(_,i)=>i%7?sin(i)*40:-i),B=A.slice(),k='essai',r=await Promise.race([demander({k,quoi:'plie',tampon:B.buffer,pas:3},[B.buffer]).then(r=>r&&demander({k,quoi:'rend'})),new Promise(ok=>later(()=>ok(null),2e4))])
  const C=r&&new Float32Array(r.tampon);if(!C||C.length!==A.length||C.some((v,i)=>v!==A[i])){rater('essai');return false}return true})()
 S.descendre=async(o,cle='array',pas=1)=>{
  const A=o[cle];if(!S.sait||!A||A.BYTES_PER_ELEMENT!==4||A.byteOffset||A.byteLength!==A.buffer.byteLength||A.length<1e5||S.occupee)return false
  if(!await eprouver()||o[cle]!==A||S.occupee||relance13.perdue)return false
  const k=++S.n,octets=A.byteLength;S.dedans.set(k,{o,cle,Sorte:A.constructor});S.pris+=octets;o[cle]=new A.constructor(0)
  const r=await demander({k,quoi:'plie',tampon:A.buffer,pas},[A.buffer]);if(r)S.plies+=r.octets;return !!r}
 S.preter=async(o,cle='array')=>{const A=o[cle];if(A?.length)return A;for(const [k,q] of S.dedans)if(q.o===o&&q.cle===cle){q.pret??=demander({k,quoi:'lit'}).then(r=>{q.pret=null;return r});const r=S.fil?await q.pret:null;return r?new q.Sorte(r.tampon):o[cle]?.length?o[cle]:null}return null}
 S.remonter=()=>S.retour??=(async()=>{
  if(!S.dedans.size){S.retour=null;return true}S.occupee=true;let entier=true
  await Promise.all([...S.dedans].map(async([k,{o,cle,Sorte}])=>{const r=S.fil?await demander({k,quoi:'rend'}):null;if(r){const A=new Sorte(r.tampon);o[cle]=A;S.pris-=A.byteLength}else entier=false;S.dedans.delete(k)}))
  if(!S.dedans.size)S.pris=S.plies=0;later(()=>{S.occupee=false;S.retour=null},0);return entier})()
 let essuie=null;const blanche=c=>{if(!essuie){const k=document.createElement('canvas');k.width=k.height=8;essuie=k.getContext('2d',{willReadFrequently:true})}essuie.clearRect(0,0,8,8);essuie.drawImage(c,0,0,8,8);return !essuie.getImageData(0,0,8,8).data.some(v=>v)}
 S.abriter=async()=>{
  if(!S.sait||S.occupee||relance13.perdue||typeof createImageBitmap!=='function'||!await eprouver())return false
  for(const w of peintes29){const x=w.deref(),c=x?.image;if(!x){peintes29.delete(w);if(w.k)demander({k:w.k,quoi:'oublie'});continue}
   if(!c?.getContext||c.width<2||c.height<2||w.v===x.version)continue
   if(w.vue!==x.version){w.vue=x.version;continue}
   const v=x.version;w.k??='toile'+ ++S.n;let r=null;try{const image=await createImageBitmap(c);if(relance13.perdue||!S.fil){image.close?.();return false}r=await demander({k:w.k,quoi:'peint',image},[image])}catch(e){S.perdu=String(e?.message||e)}
   w.v=v;if(r){w.la=true;S.peintes++}return true}
  return false}
 S.repeindre=async()=>{
  if(!S.fil)return 0;let n=0;const fin=performance.now()+3e3
  await Promise.all([...peintes29].map(async w=>{const x=w.deref(),c=x?.image,g=w.la&&c?.getContext&&c.width>1&&c.getContext('2d');if(!g)return
   while(g.isContextLost?.()&&performance.now()<fin)await new Promise(ok=>setTimeout(ok,60))
   if(!blanche(c))return;const r=await demander({k:w.k,quoi:'repeint'});if(!r?.image)return
   g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='copy';g.drawImage(r.image,0,0);g.restore();r.image.close?.();x.needsUpdate=true;n++}))
  S.repeintes+=n;return n}
 if(S.sait){const ronde=()=>{const calme=!document.hidden&&typeof coulisses==='object'&&coulisses.pret&&!veiled&&!(typeof stage==='object'&&stage)&&(roam?.active||$('#menu')?.open);(calme?S.abriter().catch(()=>false):Promise.resolve(false)).then(n=>setTimeout(ronde,n?1200:5e3))};setTimeout(ronde,12e3)}
}
//@@ maconnerie.js
'use strict'
const tas14={on:true,pret:false,vient:()=>false,plate:false,lots:[],enfants:null,dits:{},tient:()=>false,commun:()=>false,refaire:()=>{},pourOmbre:()=>[],lie:()=>false,*relire(g){return g},coucher:()=>0,*lever(){return true}}
if(layered&&typeof R.renderBufferDirect==='function'){
 let plusieurs=R.getContext().getExtension?.('WEBGL_multi_draw');R.domElement.addEventListener?.('webglcontextrestored',()=>{plusieurs=gl.getExtension('WEBGL_multi_draw')})
 const O=tas14,gl=R.getContext(),PAS=10,NB=10,NF=5,ROLES=[['position',3],['normal',3],['color',3],['uvw',3],['fx',2]]
 const seuils=[0,10.5,19,33,72],ecarts=[0,.0095,.0175,.031,.068]
 const tenus=new WeakMap(),clos=new WeakSet()
 O.tient=o=>tenus.has(o)
 const communs=new WeakSet();O.commun=o=>communs.has(o)
 const saison=o=>o.userData.part||o.userData.q,dedans9=new Set(['taverne','logis','chez','gradins','passants11'])
 const recevable=q=>q&&!dedans9.has(q)&&(!rooms[q]||q==='hotel'||q==='pont')
 const forme=(o,m)=>o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&o.material===m&&o.renderOrder===0&&o.receiveShadow&&!!o.geometry.index&&o.geometry.index.count>0&&!Object.keys(o.geometry.morphAttributes).length&&Object.keys(o.geometry.attributes).length===5&&ROLES.every(([k])=>o.geometry.attributes[k])
 const seuls=()=>{const S=new Set();for(const q of montres9)S.add(q.m);if(typeof maisonnee==='object'&&maisonnee?.mesh)S.add(maisonnee.mesh);if(typeof combles9==='object'&&combles9)S.add(combles9);return S}
 const restes=new Map();O.reste=o=>restes.get(o);const feuillage=c=>!!c.customDepthMaterial&&c.customDepthMaterial===futaie.ombre&&Object.keys(c.geometry.attributes).length===5&&!c.children.length
 const recueillir=()=>{const L=[],S=seuls(),inv=new T.Matrix4().copy(town.matrixWorld).invert()
  const pivots=new Set(Object.values(foyers).map(F=>F.m))
  for(const o of town.children){if(!forme(o,stoneWork)||!recevable(o.userData.q)||tenus.has(o)||clos.has(o)||pivots.has(o))continue
   o.updateMatrixWorld(true);const M=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);if(abs(M.determinant()-1)>1e-3){clos.add(o);continue}
   const u=o.userData,seul=S.has(o)||u.fete||u.cache11||u.sauf11||u.boite12||u.portant||u.dry||u.reperes9||u.sansAbri,propre=seul||rooms[u.q],fam=(seul?'seul '+o.id:saison(o))+(o.castShadow?'':' sans ombre');L.push({o,racine:o,fam,M,mat:false,propre:!!propre})
   for(const c of o.children)if(feuillage(c))L.push({o:c,racine:o,propre:!!propre,fam:fam+' feuilles '+c.material.id,M:new T.Matrix4().multiplyMatrices(inv,c.matrixWorld),mat:c.material,feuille:true})
   const R9=o.children.filter(c=>!feuillage(c));if(R9.length)restes.set(o,R9)}
  if(typeof pays==='object'&&pays)for(const o of pays.children){if(!o.isMesh||tenus.has(o)||o.isInstancedMesh||Object.keys(o.geometry.attributes).length!==5||!ROLES.every(([k])=>o.geometry.attributes[k])||!o.geometry.index||o.renderOrder)continue;o.updateMatrixWorld(true)
   const M=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);if(abs(M.determinant()-1)>1e-3)continue;L.push({o,racine:o,propre:true,garde:true,fam:'pays '+o.id,M,mat:o.material})
   for(const c of o.children)if(feuillage(c))L.push({o:c,racine:o,propre:true,garde:true,fam:'pays '+o.id+' feuilles',M:new T.Matrix4().multiplyMatrices(inv,c.matrixWorld),mat:c.material,feuille:true})}
  return L}
 let P=null,K9=null
 const loin2=(a,b)=>{const x=P[a*3]-P[b*3],y=P[a*3+1]-P[b*3+1],z=P[a*3+2]-P[b*3+2];return x*x+y*y+z*z}
 const fleche=(v,a,b)=>{const ax=P[a*3],ay=P[a*3+1],az=P[a*3+2],dx=P[b*3]-ax,dy=P[b*3+1]-ay,dz=P[b*3+2]-az,x=P[v*3]-ax,y=P[v*3+1]-ay,z=P[v*3+2]-az,L=dx*dx+dy*dy+dz*dz,u=L>1e-12?clamp((x*dx+y*dy+z*dz)/L):0;let c=0;if(K9)for(let k=0;k<3;k++)c=max(c,abs(K9[v*3+k]-K9[a*3+k]-u*(K9[b*3+k]-K9[a*3+k])));return max(hypot(x-u*dx,y-u*dy,z-u*dz),c*.3)}
 class Liste{constructor(n=4096){this.a=new Uint32Array(n);this.n=0} tri(a,b,c){if(this.n+3>this.a.length){const q=new Uint32Array(this.a.length*2);q.set(this.a);this.a=q}const A=this.a;let n=this.n;A[n++]=a;A[n++]=b;A[n++]=c;this.n=n} vue(){return this.a.subarray(0,this.n)}}
 function pieces(I0,v0,v1){
  const n=v1-v0,nt9=I0.length/3,pere=new Int32Array(n),rang=new Int32Array(n).fill(-1),qui=new Int32Array(nt9),comptes=[],tete=i=>{while(pere[i]!==i){pere[i]=pere[pere[i]];i=pere[i]}return i},unir=(a,b)=>{a=tete(a);b=tete(b);if(a<b)pere[b]=a;else if(b<a)pere[a]=b}
  for(let i=0;i<n;i++)pere[i]=i;for(let k=0;k<I0.length;k+=3){unir(I0[k]-v0,I0[k+1]-v0);unir(I0[k]-v0,I0[k+2]-v0)}
  for(let k=0;k<nt9;k++){const r=tete(I0[k*3]-v0);let g=rang[r];if(g<0){g=rang[r]=comptes.length;comptes.push(0)}qui[k]=g;comptes[g]++}
  const ou=new Int32Array(comptes.length),I=new Uint32Array(I0.length),L=[];for(let g=1;g<ou.length;g++)ou[g]=ou[g-1]+comptes[g-1]
  const de=ou.slice();for(let k=0;k<nt9;k++){const o=ou[qui[k]]++*3;I[o]=I0[k*3];I[o+1]=I0[k*3+1];I[o+2]=I0[k*3+2]}
  for(let g=0;g<comptes.length;g++){const i=de[g]*3,nt=comptes[g],j=i+nt*3;let lo=1e9,hi=-1,s=0,egal=true
   for(let k=i;k<j;k+=3){const m=min(I[k],I[k+1],I[k+2]),M=max(I[k],I[k+1],I[k+2]);if(!s)s=M-m;else if(M-m!==s)egal=false;if(M>hi)hi=M;if(m<lo)lo=m}
   let q=null;if(egal&&s>=3&&nt>=3)for(let d=0;d<4&&!q;d++){const b=lo-(d&1),h=hi+(d>>1);if(b>=v0&&h<v1&&(h-b+1)%s===0)q=trame(I,i,j,b,h,s,nt)}
   L.push(q||[i,j,lo,hi,0,0,0,0])}
  return [I,L]}
 function trame(I,i,j,lo,hi,s,nt){
  const R9=(hi-lo+1)/s;if(R9<2)return null
  const plein=2*(R9-1)*(s-1),pole=r=>{for(let k=1;k<s;k++)if(loin2(lo+r*s,lo+r*s+k)>1e-8)return 0;return 1},p0=pole(0),p1=pole(R9-1);let sens=0
  for(let q=i;q<j;q+=3){const m=min(I[q],I[q+1],I[q+2]),c=(m-lo)%s;let k=q;while(I[k]!==m)k++;const b=I[q+(k-q+1)%3]-m,d=I[q+(k-q+2)%3]-m;let w
   if(c<s-1&&(b===s&&d===1||b===1&&d===s))w=b===1?1:-1;else if(c&&(b===s-1&&d===s||b===s&&d===s-1))w=b===s?1:-1;else return null
   if(!sens)sens=w;else if(sens!==w)return null}
  if(nt===plein)return [i,j,lo,hi,s,sens,0,0];const q0=p0?s-1:0,q1=p1?s-1:0;return nt===plein-q0-q1?[i,j,lo,hi,s,sens,p0,p1]:q0&&nt===plein-q0?[i,j,lo,hi,s,sens,1,0]:q1&&nt===plein-q1?[i,j,lo,hi,s,sens,0,1]:null}
 const essais14=[1,2,3,4,5,6,7,8,10,12,14,16,20,24,32],lignes=[],colonnes=[]
 const facette14=(v,a,b,c)=>{const ax=P[a*3],ay=P[a*3+1],az=P[a*3+2],ex=P[b*3]-ax,ey=P[b*3+1]-ay,ez=P[b*3+2]-az,fx=P[c*3]-ax,fy=P[c*3+1]-ay,fz=P[c*3+2]-az,gx=P[v*3]-ax,gy=P[v*3+1]-ay,gz=P[v*3+2]-az,ee=ex*ex+ey*ey+ez*ez,ef=ex*fx+ey*fy+ez*fz,ff=fx*fx+fy*fy+fz*fz,ge=gx*ex+gy*ey+gz*ez,gf=gx*fx+gy*fy+gz*fz,D=ee*ff-ef*ef
  if(D>1e-14){const m=(ff*ge-ef*gf)/D,n=(ee*gf-ef*ge)/D;if(m>=0&&n>=0&&m+n<=1)return hypot(gx-m*ex-n*fx,gy-m*ey-n*fy,gz-m*ez-n*fz)}return min(corde14(v,a,b),corde14(v,b,c),corde14(v,a,c))}
 const corde14=(v,a,b)=>{const ax=P[a*3],ay=P[a*3+1],az=P[a*3+2],dx=P[b*3]-ax,dy=P[b*3+1]-ay,dz=P[b*3+2]-az,x=P[v*3]-ax,y=P[v*3+1]-ay,z=P[v*3+2]-az,L=dx*dx+dy*dy+dz*dz,u=L>1e-12?clamp((x*dx+y*dy+z*dz)/L):0;return hypot(x-u*dx,y-u*dy,z-u*dz)}
 function verifier14(lo,s,R9,sens,e){
  for(let tour=0;tour<24;tour++){let pire=e*1.15,pr=-1,pc=-1
   for(let y=0;y<lignes.length-1;y++)for(let x=0;x<colonnes.length-1;x++){const r0=lignes[y],r1=lignes[y+1],c0=colonnes[x],c1=colonnes[x+1];if(r1-r0<2&&c1-c0<2)continue;const a=lo+r0*s+c0,b=lo+r0*s+c1,c=lo+r1*s+c0,d=lo+r1*s+c1
    for(let r=r0;r<=r1;r++)for(let k=c0;k<=c1;k++){if((r===r0||r===r1)&&(k===c0||k===c1))continue;const v=lo+r*s+k,q=min(facette14(v,a,b,c),facette14(v,b,d,c));if(q>pire){pire=q;pr=r;pc=k}}}
   if(pr<0)return
   const l=lignes.includes(pr),c=colonnes.includes(pc);if(!l){lignes.push(pr);lignes.sort((p,q)=>p-q)}if(!c&&(l||pc>0&&pc<s-1)){colonnes.push(pc);colonnes.sort((p,q)=>p-q)}if(l&&c)return}}
 function garder14(lo,s,R9,e){
  const n=s-1,ferme=loin2(lo+s*(R9>>1),lo+s*(R9>>1)+n)<1e-7;let pris=n
  for(const k of essais14){if(ferme&&k<4)continue;if(k>=n)break;let ok=true;for(let q=0;q<4&&ok;q++){const r=lo+s*Math.round(q*(R9-1)/3);for(let j=0;j<k&&ok;j++){const a=Math.round(j*n/k),b=Math.round((j+1)*n/k);for(let c=a+1;c<b;c++)if(fleche(r+c,r+a,r+b)>e){ok=false;break}}}if(ok){pris=k;break}}
  colonnes.length=0;for(let j=0;j<=pris;j++)colonnes.push(Math.round(j*n/pris))
  lignes.length=0;const couper=(a,b)=>{let D=e,m=-1;for(let r=a+1;r<b;r++)for(let q=0;q<4;q++){const c=Math.round(q*n/4),d=fleche(lo+r*s+c,lo+a*s+c,lo+b*s+c);if(d>D){D=d;m=r}}if(m<0)return;couper(a,m);lignes.push(m);couper(m,b)}
  lignes.push(0);couper(0,R9-1);lignes.push(R9-1)}
 function poser14(I,q,e,F,out){
  const [i,j,lo,hi,s,sens,p0,p1]=q
  if(!e){for(let k=i;k<j;k+=3)out(I[k],I[k+1],I[k+2]);return}
  let x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9,A,B;const brille=abs(F[lo*2+1])>.01
  if(j-i===6&&hi-lo===3){A=sqrt(loin2(I[i],I[i+1]));B=sqrt(loin2(I[i+1],I[i+2]));if(A<B){const w=A;A=B;B=w}}
  else{for(let v=lo;v<=hi;v++){const x=P[v*3],y=P[v*3+1],z=P[v*3+2];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}const a=x1-x0,b=y1-y0,c=z1-z0;A=max(a,b,c);B=a+b+c-A-min(a,b,c)}
  if(!brille&&(A<1.5*e||B<.42*e))return
  if(!s){
   const n=(j-i)/3,c=I[i];let rond=n>=6&&hi-lo===n+1&&c===lo;const haut=rond&&I[i+1]>I[i+2];for(let k=0;rond&&k<n;k++){const p=lo+1+k;rond=I[i+k*3]===c&&I[i+k*3+(haut?2:1)]===p&&I[i+k*3+(haut?1:2)]===p+1}
   if(rond)for(let k=3;k<n;k++){let ok=true;for(let m=0;m<k&&ok;m++){const a=lo+1+Math.round(m*n/k),b=lo+1+Math.round((m+1)*n/k);for(let v=a+1;v<b&&ok;v++)if(corde14(v,a,b)>e)ok=false}if(!ok)continue
    for(let m=0;m<k;m++){const a=lo+1+Math.round(m*n/k),b=lo+1+Math.round((m+1)*n/k);haut?out(c,b,a):out(c,a,b)}return}
   for(let k=i;k<j;k+=3)out(I[k],I[k+1],I[k+2]);return}
  const R9=(hi-lo+1)/s,e9=brille?e*.6:A>.9?min(e*.2,.003):A>.35?e*.45:e;garder14(lo,s,R9,e9);verifier14(lo,s,R9,sens,e9)
  for(let y=0;y<lignes.length-1;y++)for(let x=0;x<colonnes.length-1;x++){const a=lo+lignes[y]*s+colonnes[x],b=lo+lignes[y]*s+colonnes[x+1],c=lo+lignes[y+1]*s+colonnes[x],d=lo+lignes[y+1]*s+colonnes[x+1]
   if(!(p0&&!y))sens>0?out(a,b,c):out(a,c,b);if(!(p1&&y===lignes.length-2))sens>0?out(b,d,c):out(b,c,d)}
 }
 O.outils={pieces,poser14,lire:(q,k)=>{P=q;K9=k||null},lignes,colonnes,ecarts}
 const cote14=(x,y,z)=>y>.8?9:y<-.8?8:floor((atan2(x,z)/tau+1.0625)*8)&7
 function* batir(L){
  const de=performance.now();let V9=0;for(const m of L){m.v0=V9;V9+=m.o.geometry.attributes.position.count}
  const tab=ROLES.map(([k,w])=>new Float32Array(V9*w)),[Pp,N,Cc,,F]=tab;P=Pp;K9=Cc;const nm=new T.Matrix3(),v=V()
  for(const m of L){const A=m.o.geometry.attributes,n=A.position.count;ROLES.forEach(([k,w],i)=>tab[i].set(A[k].array.subarray(0,n*w),m.v0*w))
   const e=m.M.elements,droit=abs(e[0]-1)+abs(e[5]-1)+abs(e[10]-1)+abs(e[12])+abs(e[13])+abs(e[14])<1e-7;m.droit=droit
   if(!droit){nm.setFromMatrix4(m.M);for(let i=m.v0*3;i<(m.v0+n)*3;i+=3){v.fromArray(Pp,i).applyMatrix4(m.M).toArray(Pp,i);v.fromArray(N,i).applyMatrix3(nm).toArray(N,i)}}
   yield}
  const cases=new Map(),familles=new Map(),sortes=[],sorte=m=>{const r=!!m.o.receiveShadow;let i=sortes.findIndex(s=>s.mat===m.mat&&s.recoit===r);if(i<0)i=sortes.push({mat:m.mat,recoit:r,feuille:!!m.feuille})-1;return i}
  for(const m of L){P=Pp;K9=Cc;const I0=Uint32Array.from(m.o.geometry.index.array);for(let k=0;k<I0.length;k++)I0[k]+=m.v0;const [I,L9]=pieces(I0,m.v0,m.v0+m.o.geometry.attributes.position.count)
   let f=familles.get(m.fam);if(!f)familles.set(m.fam,f={nom:m.fam,rang:familles.size,mat:sorte(m),L:[],ombre:m.racine.castShadow,seul:m.propre?1:0,vu:false,la:true});f.L.push(m)
   for(const q of L9){const lo=q[2],hi=q[3];let x=0,z=0,n=0;for(let i=lo;i<=hi;i+=max(1,(hi-lo)>>2)){x+=P[i*3];z+=P[i*3+2];n++}x/=n;z/=n
    const g=abs(x)>62||z<8||z>112?40:PAS,k=f.rang+'|'+g+'|'+floor(x/g)+'|'+floor(z/g);let c=cases.get(k);if(!c)cases.set(k,c={f,L:[]});c.L.push([I,q])}
   yield}
  const C=[...cases.values()].sort((p,q)=>p.f.mat-q.f.mat||p.f.seul-q.f.seul),n=C.length,boites=new Float32Array(n*6),plages=new Int32Array(n*NF*NB*2),cones=new Float32Array(n*NF*NB*4),fam=new Uint16Array(n),sortie=new Liste(1<<21),bacs=Array.from({length:NB},()=>new Liste(3072)),nor=[]
  for(let i=0;i<n;i++){const c=C[i];fam[i]=c.f.rang;let x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9
   for(const [,q] of c.L)for(let v=q[2];v<=q[3];v++){const x=Pp[v*3],y=Pp[v*3+1],z=Pp[v*3+2];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}
   boites.set([x0-.03,y0-.03,z0-.03,x1+.03,y1+.03,z1+.03],i*6);if(i%24===23)yield}
  let entier=0
  for(let f=0;f<NF;f++){for(let i=0;i<n;i++){const c=C[i];P=Pp;K9=Cc;if(!f&&!sortes[c.f.mat].mat&&!c.f.seul)entier=-1;else if(entier<0)entier=sortie.n;for(const b of bacs)b.n=0;for(let b=0;b<NB;b++)nor[b]=[0,0,0]
    const plat=sortes[c.f.mat].feuille
    if(plat&&f){for(let b=0;b<NB*2;b++)plages[(i*NF+f)*NB*2+b]=plages[i*NF*NB*2+b];cones.fill(2,(i*NF+f)*NB*4,(i*NF+f+1)*NB*4);continue}
    const out=(a,b,d)=>{if(plat){bacs[0].tri(a,b,d);return}const ux=P[b*3]-P[a*3],uy=P[b*3+1]-P[a*3+1],uz=P[b*3+2]-P[a*3+2],vx=P[d*3]-P[a*3],vy=P[d*3+1]-P[a*3+1],vz=P[d*3+2]-P[a*3+2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=sqrt(nx*nx+ny*ny+nz*nz);if(l<1e-9)return;nx/=l;ny/=l;nz/=l;const k=cote14(nx,ny,nz);bacs[k].tri(a,b,d);const s=nor[k];s[0]+=nx;s[1]+=ny;s[2]+=nz}
    for(const [I,q] of c.L)poser14(I,q,ecarts[f],F,out)
    for(let b=0;b<NB;b++){const B=bacs[b],o=(i*NF+f)*NB+b,l=hypot(...nor[b])||1,ax=nor[b][0]/l,ay=nor[b][1]/l,az=nor[b][2]/l;let m=1;if(plat)m=-1;else for(let k=0;k<B.n;k+=3){const a=B.a[k],p=B.a[k+1],d=B.a[k+2],ux=P[p*3]-P[a*3],uy=P[p*3+1]-P[a*3+1],uz=P[p*3+2]-P[a*3+2],vx=P[d*3]-P[a*3],vy=P[d*3+1]-P[a*3+1],vz=P[d*3+2]-P[a*3+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,w=(nx*ax+ny*ay+nz*az)/(sqrt(nx*nx+ny*ny+nz*nz)||1);if(w<m)m=w}
     cones.set([ax,ay,az,m<=0?2:sqrt(1-m*m)],o*4);plages[o*2]=sortie.n;plages[o*2+1]=B.n;for(let k=0;k<B.n;k+=3)sortie.tri(B.a[k],B.a[k+1],B.a[k+2])}
    if(i%4===3)yield}
   if(entier<0)entier=sortie.n}
  const index=new T.BufferAttribute(sortie.a.slice(0,sortie.n),1),attr=ROLES.map(([k,w],i)=>new T.BufferAttribute(tab[i],w)),lot={L,C:n,sortes,boites,plages,cones,fam,familles:[...familles.values()],debut:[],mailles:[],triangles:sortie.n/3,sommets:V9,masque:new Uint16Array(n),vuDe:new Float32Array(n*3).fill(1e9),fin:new Uint8Array(n),attr,index,cartes:[],livre:false,ombres:[],entier:null,ms:0}
  const maille=(mat,i,L9)=>{const g=new T.BufferGeometry();ROLES.forEach(([k],r)=>g.setAttribute(k,attr[r]));g.setIndex(index);g.boundingSphere=new T.Sphere(V(0,0,67),400);g.boundingBox=new T.Box3(V(-400,-50,-400),V(400,90,400));g.drawRange.count=0
   const m=new T.Mesh(g,mat||stoneWork);m.name='tas14';m.castShadow=true;m.receiveShadow=sortes[i].recoit;m.frustumCulled=false;m.matrixAutoUpdate=m.matrixWorldAutoUpdate=false;m.matrixWorld=town.matrixWorld;m.layers.enableAll();if(sortes[i].feuille)m.customDepthMaterial=futaie.ombre
   const T9={m,lot,mat:sortes[i].feuille,de:C.findIndex(c=>c.f.mat===i),a:n-[...C].reverse().findIndex(c=>c.f.mat===i),n:0,debuts:new Int32Array(1024),comptes:new Int32Array(1024)};m.userData.tas14=T9;L9.push(T9);return m}
  sortes.forEach(({mat},i)=>{maille(mat,i,lot.mailles);maille(mat,i,lot.ombres)})
  {const g=new T.BufferGeometry();g.setAttribute('position',attr[0]);g.setAttribute('normal',attr[1]);g.setIndex(index);g.setDrawRange(0,entier);g.boundingSphere=new T.Sphere(V(0,0,67),400);g.boundingBox=new T.Box3(V(-400,-50,-400),V(400,90,400));const m=lot.entier=new T.Mesh(g,stoneWork);m.receiveShadow=true;m.visible=false;m.layers.muet=true;Object.assign(m.userData,{q:'bourg14',scenery:true})}
  lot.ms=performance.now()-de;return lot}
 O.morceau=1<<20
 const proteges=new Set(),effacer=gl.deleteBuffer;if(typeof effacer==='function')gl.deleteBuffer=function(b){if(!b||!proteges.has(b))return effacer.call(gl,b)}
 function* livrer(lot,preter){
  if(typeof gl.isContextLost!=='function'||typeof gl.bufferSubData!=='function')return
  const sources=[...lot.attr,lot.index],demande=i=>{const q=sources[i],e={r:null,su:false};if(!q)return e;if(q.array.length||!preter){e.r=q.array;e.su=true}else preter(q).then(r=>{e.r=r;e.su=true},()=>{e.su=true});return e}
  let suite=demande(0)
  for(const [i,q] of sources.entries()){
   const ici=suite;while(!ici.su)yield 'attend';const A9=ici.r;if(!A9?.length){lot.manque=true;return}suite=demande(i+1);let B=null
   for(let k=0;k<A9.length;){
    if(gl.isContextLost()){B=null;k=0;yield 'attend';continue}
    if(!B){B=gl.createBuffer();proteges.add(B);if(q===lot.index){const v=gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,B);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,v)}
     gl.bindBuffer(gl.COPY_WRITE_BUFFER,B);gl.bufferData(gl.COPY_WRITE_BUFFER,A9.byteLength,gl.STATIC_DRAW)}
    const n=min((O.morceau>>2)*(veiled?4:A14.porte22?2:roam.active||paused?1:.5),A9.length-k);gl.bindBuffer(gl.COPY_WRITE_BUFFER,B);gl.bufferSubData(gl.COPY_WRITE_BUFFER,k*4,A9,k,n);gl.bindBuffer(gl.COPY_WRITE_BUFFER,null);k+=n;yield veiled&&preter?0:'attend'}
   const c=lot.cartes[i];if(c){c.buffer=B;c.needsUpdate=true}else lot.cartes[i]=new T.GLBufferAttribute(B,q===lot.index?gl.UNSIGNED_INT:gl.FLOAT,q.itemSize,4,q.count)}
  if(!lot.livre)poserCartes(lot)}
 const poserCartes=lot=>{lot.livre=true;const poser=g=>{ROLES.forEach(([k],i)=>{if(g.attributes[k])g.setAttribute(k,lot.cartes[i])});g.setIndex(lot.cartes[ROLES.length])};for(const T9 of [...lot.mailles,...lot.ombres])poser(T9.m.geometry);if(lot.entier)poser(lot.entier.geometry)}
 const deSalle=()=>{const S=new Set(),voir=o=>{if(o?.isObject3D)o.traverse(m=>S.add(m));else if(o?.m)voir(o.m)};for(const k of Object.keys(rooms)){const r=Object.getOwnPropertyDescriptor(rooms,k).value;for(const L of [r?.walls,r?.hung,r?.hauts])for(const o of L||[])voir(o)}if(typeof magasin11==='object')for(const v of Object.values(magasin11.vues||{}))voir(v);return S}
 const lies=new WeakMap(),decaler=(m,S)=>{const g=m.o.geometry,q=m.o.userData.q||m.racine.userData.q;g.boundingBox||g.computeBoundingBox();g.boundingSphere||g.computeBoundingSphere();m.seul=S.has(m.o)||S.has(m.racine)||!!q&&q in rooms;if(m.seul)return;m.compte=g.attributes.position.count;const I=g.index.array,J=new Uint32Array(I.length);for(let i=0;i<J.length;i++)J[i]=I[i]+m.v0;m.J=J}
 const rattacher=(lot,m)=>{const g=m.o.geometry;if(m.J&&lot.cartes.length){ROLES.forEach(([k],i)=>g.setAttribute(k,lot.cartes[i]));g.setIndex(new T.BufferAttribute(m.J,1));m.J=null;m.lie=true;m.lot=lot;lies.set(g,m);return}
  ROLES.forEach(([k,w],i)=>{const q=g.attributes[k],A=lot.attr[i].array;q.array=lot.cartes.length?A.slice(m.v0*w,(m.v0+q.count)*w):A.subarray(m.v0*w,(m.v0+q.count)*w)})}
 O.lie=g=>lies.has(g)
 O.relire=function*(g){
  const m=lies.get(g),lot=m?.lot;if(!lot)return g;if(m.copie)return m.copie
  while(lot.page&&!lot.page.length)yield 'attend'
  if(!lot.page){
   let L=lot.attr.map(q=>q.array)
   if(L.some(A=>!A.length)){L=null;lot.page=[];Promise.all(lot.attr.map(q=>soute29.preter(q))).then(r=>{L=r},()=>{L=[]});while(!L)yield 'attend';if(L.length<ROLES.length||L.some(q=>!q?.length)){lot.page=null;return null}}
   lot.page=L;const rendre=()=>{if(performance.now()-lot.lu<4e3){later(rendre,1500);return}lot.page=null;for(const m of lot.L)m.copie=null};later(rendre,4e3)}
  lot.lu=performance.now();const J=g.index.array,I=new Uint32Array(J.length),c=m.copie=new T.BufferGeometry();for(let i=0;i<I.length;i++)I[i]=J[i]-m.v0
  ROLES.forEach(([k,w],i)=>c.setAttribute(k,new T.BufferAttribute(lot.page[i].slice(m.v0*w,(m.v0+m.compte)*w),w)));c.setIndex(new T.BufferAttribute(I,1));c.boundingBox=g.boundingBox;c.boundingSphere=g.boundingSphere;return c}
 const naitre=lot=>{if(typeof gl.isContextLost!=='function'||typeof gl.bufferSubData!=='function')return;[...lot.attr,lot.index].forEach((q,i)=>{lot.cartes[i]=new T.GLBufferAttribute(null,q===lot.index?gl.UNSIGNED_INT:gl.FLOAT,q.itemSize,4,q.count)});poserCartes(lot);lot.absent=true;sommeil29.dort=true}
 const descendre=ms=>later(()=>{if(relance13.perdue||O.lots.some(l=>l.enRoute||l.page)){descendre(4e3);return}for(const lot of O.lots)for(const q of lot.cartes.length?[...lot.attr,lot.index]:[lot.index])if(q.array.length)soute29.descendre(q,'array',q===lot.index?3:q.itemSize)},ms),relivrer=()=>{for(const lot of O.lots){if(lot.absent&&!lot.perdu)continue;lot.perdu=false;lot.absent=lot.manque=[...lot.attr,lot.index].some(q=>!q.array.length&&q.count>0);if(!lot.absent)for(const _ of livrer(lot));}descendre(9e3)}
 R.domElement.addEventListener?.('webglcontextlost',()=>{const L=O.lots.filter(l=>!l.absent);if(!L.length||!soute29.dedans.size)return;for(const lot of L)lot.absent=lot.perdu=true;soute29.remonter()})
 R.domElement.addEventListener?.('webglcontextrestored',()=>{proteges.clear();if(!O.lots.some(l=>!l.absent||l.perdu))return;if(soute29.retour||soute29.dedans.size)soute29.remonter().then(relivrer);else relivrer()})
 O.coucher=()=>{let n=0;for(const lot of O.lots){if(!lot.livre||lot.absent||lot.enRoute)continue;lot.absent=true;delier(lot);for(const c of lot.cartes){proteges.delete(c.buffer);if(c.buffer)effacer.call(gl,c.buffer);c.buffer=null}n++}return n}
 const delier=lot=>{for(const m of [...lot.mailles.map(q=>q.m),...lot.ombres.map(q=>q.m),lot.entier])m?.geometry.dispose();for(const m of lot.L)if(m.lie)m.o.geometry.dispose()}
 O.lever=function*(){for(const lot of O.lots){if(!lot.absent)continue;lot.enRoute=true;try{
   for(let e=-1;e!==relance13.fois&&!lot.manque;){e=relance13.fois;yield* livrer(lot,q=>soute29.preter(q))}
   if(lot.manque){relance13.secours?.();return false}
   delier(lot);lot.absent=false}finally{lot.enRoute=false}}return true}
 const plans=new Float32Array(24),fr=new T.Frustum(),M4=new T.Matrix4(),ordre=new Int32Array(4096),dist=new Float32Array(4096),godets=new Int32Array(130),visibles=new Int32Array(4096)
 const familleVue=(f,calques)=>{for(const m of f.L){const r=m.racine;if(r.visible&&(r.parent===town||r.parent===pays&&pays.visible&&land.visible)&&(r.layers.mask&calques)!==0&&(m.o===r||m.o.visible))return true}return false}
 const portails=[{x0:-2.9,x1:2.9,y1:4.5,z:49.9}]
 const portes14=new Float32Array(12);let parArche=false
 function choisir(lot,c,mult){
  const {boites,plages,cones,fam,familles,masque,vuDe,fin}=lot,calques=c.layers.mask;for(const f of familles)f.vu=familleVue(f,calques)
  M4.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(town.matrixWorld);fr.setFromProjectionMatrix(M4);for(let i=0;i<6;i++){const p=fr.planes[i];plans[i*4]=p.normal.x;plans[i*4+1]=p.normal.y;plans[i*4+2]=p.normal.z;plans[i*4+3]=p.constant}
  const q9=toTown(c.position.x,c.position.z),cx=q9.x,cy=c.position.y,cz=q9.z,guet=c===camera&&peep.on,maisons=guet&&derriere31.pret
  parArche=c===camera&&abs(cx-mid(clamp(cz,35.5,49.5)))<3&&cz>34&&cz<46.4&&cy<4.2
  if(parArche){const A=portails[0],dz=A.z-cz,P4=[[dz,0,-(A.x0-cx)],[-dz,0,A.x1-cx],[0,-dz,A.y1-cy]];P4.forEach(([x,y,z],i)=>portes14.set([x,y,z,-(x*cx+y*cy+z*cz)],i*4))}
  const s1=seuils[1]*mult,s2=seuils[2]*mult,s3=seuils[3]*mult,s4=seuils[4]*mult,haut9=[0,s1,s2,s3,s4]
  for(const T9 of lot.mailles){
   let nv=0;godets.fill(0)
   suite:for(let i=T9.de;i<T9.a;i++){
    if(!familles[fam[i]].vu)continue
    const b=i*6,x0=boites[b],y0=boites[b+1],z0=boites[b+2],x1=boites[b+3],y1=boites[b+4],z1=boites[b+5]
    for(let p=0;p<20;p+=4){const X=plans[p],Y=plans[p+1],Z=plans[p+2];if(X*(X>0?x1:x0)+Y*(Y>0?y1:y0)+Z*(Z>0?z1:z0)+plans[p+3]<0)continue suite}
    if(maisons&&derriere31.boite(x0,z0,x1,z1,y1))continue
    if(guet)for(const g of gates)if(derriere(g,cx,cy,cz,x0,x1,y1,z0,z1))continue suite
    if(parArche&&z0>50.3)for(let p=0;p<12;p+=4){const X=portes14[p],Y=portes14[p+1],Z=portes14[p+2];if(X*(X>0?x1:x0)+Y*(Y>0?y1:y0)+Z*(Z>0?z1:z0)+portes14[p+3]<0)continue suite}
    const dx=cx<x0?x0-cx:cx>x1?cx-x1:0,dy=cy<y0?y0-cy:cy>y1?cy-y1:0,dz=cz<z0?z0-cz:cz>z1?cz-z1:0,d=sqrt(dx*dx+dy*dy+dz*dz);dist[nv]=d;visibles[nv++]=i;godets[min(127,d*1.6|0)+1]++}
   for(let k=1;k<129;k++)godets[k]+=godets[k-1];for(let k=0;k<nv;k++)ordre[godets[min(127,dist[k]*1.6|0)]++]=k
   let n=0,bout=-1,total=0,D=T9.debuts,K=T9.comptes
   for(let k=0;k<nv;k++){
    const i=visibles[ordre[k]],d=dist[ordre[k]];let f=d<s1?0:d<s2?1:d<s3?2:d<s4?3:4;const la=fin[i];if(la!==f&&abs(la-f)===1&&abs(d-haut9[max(f,la)])<.35)f=la;fin[i]=f
    const base=(i*NF+f)*NB;let m=masque[i]
    if(T9.mat)m=1023
    else{const v=i*3;if(abs(cx-vuDe[v])+abs(cy-vuDe[v+1])+abs(cz-vuDe[v+2])>.8||m>>12!==f){vuDe[v]=cx;vuDe[v+1]=cy;vuDe[v+2]=cz;m=f<<12
      const b=i*6;for(let s=0;s<NB;s++){const o=base+s;if(!plages[o*2+1])continue;const e=o*4,ax=cones[e],ay=cones[e+1],az=cones[e+2],sa=cones[e+3];let vu=sa>1;for(let p=0;p<8&&!vu;p++){const x=cx-boites[b+(p&1?3:0)],y=cy-boites[b+(p&2?4:1)],z=cz-boites[b+(p&4?5:2)];if(ax*x+ay*y+az*z>-sa*sqrt(x*x+y*y+z*z)-1)vu=true}if(vu)m|=1<<s}masque[i]=m}}
    for(let s=0;s<NB;s++){const o=(base+s)*2,q=plages[o+1];if(!q||!(m&1<<s)&&(q>240||bout!==plages[o]||!(m>>s+1&1)))continue;const a=plages[o];total+=q;if(a===bout)K[n-1]+=q;else{if(n>=D.length)break;D[n]=a;K[n++]=q}bout=a+q}}
   ranger(T9,n,total)}
 }
 const ranger=(T9,n,total)=>{for(let k=0;k<n;k++)T9.debuts[k]*=4;T9.n=n;const D=T9.m.geometry.drawRange;D.start=0;D.count=total}
 const OMBREE=3
 O.pourOmbre=(X,Y,u0,u1,v0,v1)=>{const L9=[];if(!O.pret)return L9;const gx=X.x*gC-X.z*gS,gz=X.x*gS+X.z*gC,hx=Y.x*gC-Y.z*gS,hz=Y.x*gS+Y.z*gC
  for(const lot of O.lots){const {boites,plages,fam,familles}=lot;for(const T9 of lot.ombres){let n=0,bout=-1,total=0;const D=T9.debuts,K=T9.comptes
   for(let i=T9.de;i<T9.a;i++){const F9=familles[fam[i]];if(!F9.ombre||!F9.la)continue;const b=i*6,x=(boites[b]+boites[b+3])/2,y=(boites[b+1]+boites[b+4])/2,z=(boites[b+2]+boites[b+5])/2,X9=boites[b+3]-x,Y9=boites[b+4]-y,Z9=boites[b+5]-z
    const u=x*gx+y*X.y+z*gz,U=X9*abs(gx)+Y9*abs(X.y)+Z9*abs(gz);if(u+U<u0||u-U>u1)continue;const v=x*hx+y*Y.y+z*hz,W=X9*abs(hx)+Y9*abs(Y.y)+Z9*abs(hz);if(v+W<v0||v-W>v1)continue
    const o=(i*NF+OMBREE)*NB*2,a=plages[o];let q=0;for(let s=0;s<NB;s++)q+=plages[o+s*2+1];if(!q)continue;total+=q;if(a===bout)K[n-1]+=q;else{if(n>=D.length)break;D[n]=a;K[n++]=q}bout=a+q}
   ranger(T9,n,total);if(n)L9.push(T9.m)}}
  return L9}
 const direct=R.renderBufferDirect
 R.renderBufferDirect=function(c,s,g,m,o,gr){
  const T9=o.userData.tas14;if(!T9){direct.call(R,c,s,g,m,o,gr);return}if(T9.lot.absent)return
  const D=g.drawRange,n=D.count;D.count=0;direct.call(R,c,s,g,m,o,gr);D.count=n;if(!T9.n||patience28.tenu)return
  if(plusieurs)plusieurs.multiDrawElementsWEBGL(gl.TRIANGLES,T9.comptes,0,gl.UNSIGNED_INT,T9.debuts,0,T9.n);else for(let k=0;k<T9.n;k++)gl.drawElements(gl.TRIANGLES,T9.comptes[k],gl.UNSIGNED_INT,T9.debuts[k])
  R.info.render.triangles+=n/3}
 O.choisir=choisir
 const A14=aisance
 let enCours=false
 function* travail(){enCours=true;try{const L=recueillir();if(!L.length)return;const lot=yield* batir(L);if(typeof sommeil29==='object'&&sommeil29.duel())naitre(lot);else yield* livrer(lot)
   {const S=deSalle();for(const m of L)if(!m.garde&&m.droit){if(!m.propre&&!m.feuille)yield* vitrer29(m.o);decaler(m,S);yield}}
   for(const m of L){tenus.set(m.o,lot);if(m.garde)continue;if(!m.propre&&!m.feuille){communs.add(m.o);m.o.userData.sand=true}m.o.geometry.dispose();if(m.droit)rattacher(lot,m);m.o.layers.muet=true}
   town.add(lot.entier);lot.entier.updateMatrixWorld(true);O.lots.push(lot);O.pret=true;{const file=A14.file.filter(o=>!tenus.has(o)),L9=[];for(const T9 of [...lot.mailles,...lot.ombres]){A14.recense(T9.m);L9.push(...A14.file)}A14.file=[...L9,...file]}
   O.dits={lots:O.lots.length,triangles:O.lots.reduce((n,l)=>n+l.triangles,0),sommets:O.lots.reduce((n,l)=>n+l.sommets,0),carres:O.lots.reduce((n,l)=>n+l.C,0),ms:Math.round(lot.ms)};signal('tas',{lot});descendre(4e3)}finally{enCours=false}}
 O.refaire=()=>{if(!enCours&&builtTown)etaler(travail(),'tas')}
 const fetePrete=()=>typeof saisons12!=='object'||!saisons12.enFete()||typeof fete12!=='object'||!!fete12.posee
 const presente=f=>{const r=f.L[0].racine;return r.parent===town?saison(r)!=='sans12':r.visible}
 O.saisons=salir=>{for(const lot of O.lots)for(const f of lot.familles){const la=presente(f);if(la===f.la)continue;f.la=la;for(let i=0;i<lot.C;i++)if(lot.fam[i]===f.rang)salir(lot.boites,i*6)}}
 O.vient=()=>O.on&&builtTown&&(!O.pret||O.lots.some(l=>l.absent))&&!gl.isContextLost?.()
 let guette=0;O.veiller=()=>{if(enCours||!O.on||!builtTown||!fetePrete())return;if(!O.pret||++guette%40===0&&recueillir().length>3)O.refaire()}
 listeners.push(nom=>{if(nom==='fete'||nom==='town')guette=39})
 if(typeof setTimeout==='function'){const tour=()=>{O.veiller();later(tour,500)};later(tour,1200)}
}
//@@ derriere-ville.js
'use strict'
const derriereVille31={pas:0.5,x0:-72,z0:13,nx:290,nz:184,y0:-3,h:0.25,ville:'AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wD/AP8AUBQBAP8A/wD/AP8AjxQBAP8AJDABAP8AIxoBAP8A/wBIJgEA/wAjLAEA/wAkKgEA/wAjFgEwAQAUGAEA/wD/ADIUASQBAP8A/wBsFAEA/wACGgIwAQAHGgEYAQAOGAEABRQBAAIcARoCAP8AAzACKAEAATgCAA44AiIBMAMA/wAKFgE0ATwCOgIADDoBPAE6AjQBAP8ADjoBPAI6ASwBAAosATwBPgE6AgD/AA88BAAMPAE6ATwBOgEA+hQBAAIaARYBAAIUAQANOgE8AQAOOgE4AQD6IgoA/wAZJAoA/wAZJgoA/wAZKgoA/wAZLAoA/wAZLgIsBy4BAP8AGSoKAP8AGSgKAP8AGSYKAP8AGSQKACAsAS4DAPQiAh4BIgYAHiwBLgMwAwD6GAEaAQAeLgIwAzICNAEA+iwCAA0iAiQBAA4wAjIDNAI2AgD3MgEwAS4CGgEACSICJAMmAgAOMgE0AjYCOAMA9TABMgE0ATIBMAEuASwBFAEAByQDJgMoAgAONgI4AjYDNAEA8ywBLgEwATIBNAEyATABLgIYAQAHJgIoBCoCLAEADTgBNgM0AjICHAEABDABJAEADjYBAEkQAgCSLAEuAjABMgE0ATIBMAEuASwBAAcoAyoCLAIqAgANNgE0AjIDMAMAAyQBMgI0ATYBAAs2AjgCACUSAR4BHAEACh4BAAgUARIBFgEcAQCcLAIuATABMgE0ATIBMAEuASwBGAEAByoBLAIqAigDAA4yAjADLgMAAzABMgE0AjYBOAE2AQAIFgE2ATgCOgEAEigBKgEsAS4BMgEuASwBKgEoAQAKEgEeARwKAAEeAQAIEAISARwCIAEiASQCIgEgARwBGgEAgzoCOAEADiwBLgIwATIBNAEwAi4BLAEAByoBLAEqAigBJgMkAQANMAIuAywCAAMgATABMgE0ATYBOAE2ATQCMgEABjYCOAE6AgASKAEqASwBLgEyAS4BLAEqASgBAAoOAh4KGgEeAQAIDgMcAiABIgEkAiIBIAEcARoBAIJMAlABTgE2AQANLAIuATABMgE0ATIBMAEuASwBFAEABigBLAUmASQCAA0uAiwCAAEsAQAEMAEyAjQBNgE4ATYBNAEyAjABAAQ2AjgCOgE8AQASKAEqASwBLgEyAS4BLAEqASgBIgEACQ4CIAocAR4BAAoOARwCIAEiASQCIgEgARwBGgEABw4BAHk6AU4BUgFOAUwBTgE+AQAJMgEAAywBLgIwATICMAIuASIBAAYmAS4ELAQAFigBMAEyATQBNgE4ATYCNAEyATABFAEAAzYCOAI6AjwBPQEAESgBKgEsAS4BMgEuAioBKAEADCILHgEACxwCIAEiASQCIgEgARwBGgEAgUwBTgFQAVICUAFAAQAHNAEyAwACLAIuATABMgE0ATIBLgEYAQAHGgEwBC4FAA8gAQAFMAEyAjQBNgE4ATYBNAEyAjABAAMqATYBOAI6AjwBPgEAEigBKgEsAS4BMgEuASwBKgEoASQBAAskASYJAAEeAQALHAIgASIBJAIiASABHAEOAQCBTAJOA1ABPAEABjYBNAIyAjABAAEqASwBLgEwAwALMgQwBQANIgIAASIBIAEAAhYBMAEyATQBNgI4ATYBNAEyATABGAEAAhQBNgE4AjoCPAE+AgASKAEqASwBLgEyAS4BLAEqASgBJAEACxYBJAkAAR4BAAwcASABIgEkAiIBIAEcAQCCNgFMAU4DTAE8AQAFOAE2AjQCMgIwAQABLAIeARwBAAw2ATQEMgQADSQEIgIkATABMgI0ATYBOAE2ATQBMgIwAQAFOAE6AjwCPgE8ATsBAAc6AVQBUwEzAQAGKAEqASwBLgEyAS4BLAEqASgBIgEACw4BIgQkASIEAAEeAQAMHAEgASIBJAIiASABHAEaAQCCPgFMAkYBOAEABToBOAI2ATQCMgMUASwCAA42ATgCNgM0AgAOJgQkAyYCNAE2AjgBNgE0ATIBMAEYAQAGOAE8Aj4CPAEABz0BVAFWAVUCPwEABSgBKgEsAS4BMgEuASwBKgEoASIBAAwgBCQBIAQAAR4BAAoeARwCIAEiASQCIgEgARwBAIY2AQAENgE4AToCOAE2AjQCMgIUAQAQNAM2AzgCAA0qAigEJgQAAioBNgE0AjIBMAEACDwBPgI8AToBOQEABlMBWAFWAVcBVQIABSgBKgEsAS4BMgEuASwBKgEoAQABIAEAASIBAAceAQABHgkAAR4BDgEiASQBAAceARABHAEgASIBJAIiASABHAEABRwBLAEuASgBAIE0ATYCOAE6AjgBNgI0AjICAA8kATIDNAUADSwDKgQoAgAFNAEyATACAAk0ATwCOgE5ATcBAAVVAVYCVwJVARYBADwsAy4CIAEATBQCGgEeASABIgEkASYBKAEqASwCKgEoASYBJAEiASABHgEAHCwCAAMyATQCNgE4AjoBOAI2AjQCMgIADi4BMAUyAgAOKgMsBSoBAAcwAQAMMgE6ATcBAAZVAVQBWAFVAkUBADwsAi4ELAEATBYBGAEaAR4BIAEiASQBJgEoASoBLAIqASgBJgEkASIBIAEeARoBABouAywCMgI0AjYCOAI6ATgCNgI0AgAPLAEuBTACAA4mASgEKgMsAQAVGAEABhkBHwFCAVYBVQE1AQA9LAYUAQBMFgEYARoBHgEgASIBJAEmASgBKgEsAioBKAEmASQBIgEgAR4BGgEAGRgBMAEuBDABMgI0AjYCOAI6ATgCNgE0ASYBABEoASwDLgIADiQCJgMoBAAXNQEABRcBFAEWARUCAD0sBi4BAEgUAgABFgIYARoBHgEgASIBJAEmASgBKgEsAioBKAEmASQBIgEgAR4BGgEAGTIBMAIuBDABMgI0AjYCOAE6AjgBNAEAJiIBJAYmAigBABcdAQABMAEABBQBAAYUAQA5LAYAShQBAAMWARoBHAEgASIBJAEmASgBKgEsAioBKAEmASQBIgEgAR4BGgEAGDQBMgIwAi4EMgM0AjYCOAE6ASIBACgUAQABIgQkAiYBAB4aAQAFFAIAOSwGAE0WAhoBHgEgASIBJAEmASgBKgEsAioBKAEmASQBIgEgAR4BGgEAFzYBNAIyAjADLgMyAzQCNgE4ARgBAAwgAS4BAAccASoBHAMADBwGAAEUAgACNAIyAQAULwIABjYBGgEABBQCADkSASwEAEsUAQADGAEaAR4BIAEiASQBJgEoASoBLAIqASgBJgEkASIBIAEeARoBABYmATQBNgE0AjIDMAIuAh4BGAEyATQCNgEADBoBKAEwAS4BLAEABhwDMAEcAQAMMAIcAxQBAAU4ATYBNAIAEjABAAIxATIBAAI1AQABOAEAARUBAAMUAgCNGAEaAR4BIAEiASQBJgEoASoBLAIqASgBJgEkASIBIAEeARoBABUYATICNAI2ATQCMgIwAhQBAAEUATICNAEADDQBOAE0ATIBMAEuAQAGMgEcBAAMHAMyAhoBAAQ2AToCOAE2ATQBFAEADzACMQIzAQADNwEAATgBNgE1ARUBAAIUARYBAI0WARoBHgEgASIBJAEmASgBKgEsAioBKAEmASQBIgEgAR4BGgEAFTACMgI0AjYBNAIyAiQBAAQYAQALLgEyATQBNgI0ATIBLgIABRwFAAwcBQAFMgE0AToCOAI2ATQBFAEADjABMQEzATUBNAEAATgBAAI2AjMCAAIUAgCIFAIAAhQBAAEaARwBIAEiASQBJgEoASoBLAIqASgBJgEkASIBIAEeARoBABQuAjACMgE0AzYBNAIuAQARLgEwATIBNAE4ATQBMgEwAS4BAAUcBDABAAwcAywBHAEABDQCOgE2ATgBPAE6ATgBNgEyATQBAA4zATUBAAM4AQADNAEzATEBGQEAARQCAIgUAQADFAEWARoBHgEgASIBJAEmASgBKgEsAioBKAEmASQBIgEgAR4BGgEAFC4DMAIyAzQBNgIAEiwBLgEwATIBNgI0ATIBMAEuAQAeNgE0ATgCQAE6ATwBNgE6ATgBABA1AQAGNAEyATEBAAExARYBFAEWAQCIFAEAARQBAAEUARgBGgEeASABIgEkASYBKAEqASwCKgEoASYBJAEiASABHAEaAQAVIAEuAjADMgI0ARwBABMuATABMgE0ATYBAAEyARQBLgEsAQAcNAEyATgBNAE+AUABNgE6ATgCLAEAECsBAAM2ATMCMgIxAi0BKAEmAgCIFAMAARQCGgEeASABIgEkASYBKAEqASwCKgEoASYBJAEiASABHgEaAQAXLgIwAzIBGgEADiQBIgEABS4BMAEyATYCNAEyATABLgEAHDQDOgE8AjoBOAI6AQAFJAEADDEBNgE0AQACMwEyATABLwIrASgDAIgUBhoBHgEgASIBJAEmASgBKgEsAioBKAEmASQBIgEgAR4BGgEAGC4DMAIcAQANGAEkAgAFLgEwATIBNAE2AjQBACE6ATwBOgI4AhQBAAMiASQCJgEADCgBAAIxAjACLwEtASsBKgMAjhoBHgEgASIBJAEmASgBKgEsAioBKAEmASQBIgEgAR4BGgEAGS4DGgEADRoBKAEmAiQBIgEABC4BMAEyATQBACQ6ATgCNgIWAQACIgEkAiYBKAIADjECMAItAywBLgIAjhoBHgEgASIBJAEmASgBKgEsAioBKAEmASQBIgEgARwBGgEAFRgBAAQuAgAOLAEqASgBJgIkASIBAAMsAS4BMAEAJjQCOAE0AQACIgEkAiYBKAIqASwBAAwyAQABMQEwAi8CMQEwAwCOGgEcASABIgEkASYBKAEqASwCKgEoASYBJAEiASABHgEaAQAVKAEmASQBAAIWAQANLAEuAiwCKgEmAgA0JAEmASgBKgIsAioBAAwvAjACLwMuAgCPGgEcASABIgEkASYBKAEAASwCKgEoASYBJAEiASABHgEaAQAUKgEoBCYBAA4qAiwBLgEsASoBKAEANSYBKAIqASwCKgEoASYBAAwvATACKwItASwCAI8aAR4BIAEiASQBJgEoAQAEKAEmASQBIgEgAR4BGgEAFCwBKgIoBCYBAAsmASgBKgIsAS4BLAEqAQA2FAEqASwBKgIoASYCJAEACC4BAAEvATEBMAEyASsBKQIqAgC0LgIsAioDKAMWAQAIJAImASgCKgEsAS4BADgsASoCKAEmAiQCIgEABS8BMAMxAjIBNAEpAScCKAMAsy4BMAEuAiwCKgMoAQAKJAImASgCKgEAOioBKAEmAiQCIgEABS8BMQEwAQABMgEzAjQCJwIlAR4BIgEgAQCyGAEsAi4ELAIqARgBAAskAiYCADwmAiQCFAEABjECMgIAATUCNgI3ASUBHwEeAhwBALIqAiwDLgQsAQANJAIAPiQBIgEACDEBMwEyATQBNgE1ATcBNgE4ATcBKwEfAR4BHAEAsiIBKAIqAywCLgIoAQAIHAEABSIBAD4iAQAJLQE1ATQBNgI3AjYCNQEzASMBHAIAsxgBKAMqAywCAAgkAhwBAEkiAgACJwEzATYBOAI1AjQCMwIdARwCDgEAtSgDKgIaAQAIJgIkAgBFFAEiASQCJgIAAi0BNgM1AjICMQMcAgC4KAMACCYBKAImAiQCAEIiASQCJgIoAgACLwE0AzMCMgIxAS8CHgEcAQC6GgEACCwBKgIoAiYBAEEiASQCJgIoAioBLAEtAQACMgMxAjACLwEnASMBHAIAwy4CLAIqASgBAEEiAigCKgIsAS4CKwEAAjABMgIxAjABLAEnAR8CHAIAwioBLAIuAiwBAEMkASgBKgEsAS4BLAIqASkBKwEpASgBAAEwAS8BLQEmAiUCHQEgARwBAMIoAioCLAIAQyIBJAEuASwCKgIoASkBKwEpASYBMAInAiYCJQMgAiIBAMAkASYCKAIqAQBEIgEkASoCKAQpASsBKQEmASQBIgEnAigCJwMoAwDBJAMmAgBFIgEAASYCJAImASkBKwEpASgBJAEiASkBKwEqAikCKwEqAgDEIgEkAgBHFAEkAyYBKQErASkBJgEkASIBLQIsAisBLQIsAgD/AA8kASICJAEmASkBKwEpASYBJAEiAS8CLgEwAS8DLgEwAQD/AA4kAyIBJAEmASkBKwEpASYBJAEiAS8CLgEwAS8DLgEwAgD/AAwkAiYCJAImASkBKwEpASYBJAEiAS0CLAIrAS0CLAMA/wAMJAMoASQCJgEpASsBKQEmASQBIgEpASsBKgIpAisBKgMAxx4BAEQmASQBAAsnASgCJwMoAwD/AA0cAQD/AP8A/wD/AP8A/wD/AP8A/wD/AP8A/wCBJAEA3CABAEQkAgALHwEeAh0CHwEeAwD/AAwkBCYBJAEoASkBLQEpASYBJAIjAiICIQEjAiIDAP8ADCQCJgEkAygBKQEtASkBJgEkAicCJgInAyYDAP8ADiYBJAMoASkBLQEpASYBJAIlAiQBJgElAyQBJgIA/wAQJAIoASkBLQEpASYBJAIjAiIBJAEjAyICAMQkAwBIJgEkAigBKQEtASkBJgEkASIBIQIgASIBIQEnASEBIAIAwRQBJAMmAgBIKAImASoBKQEtASkBJgEkASIBIQEfAR4CHwMeAgDBJAEmAygCAEgqAigCKQEtASkBJgEkASIBIQEdARwCGwEdAhwDAMAWASgDKgIsAQBGKgUpAS0BKQEmASQCJQEjAR4BIAEAxyoCLAIuAgBGKgIsAysBLQEpASYBJAInAiYCJwMmAgDCFgEsAS4CLAIqAQBEKgIsBC0BAAUpAigCJwEpAigCAMMuASwCKgIoAQBEKgEsAioBLAEqASkBAAQmASsCKgIpASsCKgIAxCoCKAImAgBCJgEqBCwCAAUoAS0CLAIrAS0CLAIAxCgBJgMkAgABIgEAPSwBKAEkAiYCKAIqAgAEKAIvAi4BMAEvAy4CAMQmAiQCIgEWAQABFAIiAQA6IAEYARwBLAEkAyYCKAEABSoCLQIsAi0DLAIAxSQBIgIAAyICJAIAODIBFAEuAiwCJAEiASQCJgEABCoDKwIqAisDKgIAxhQBAAQiASQBJgIoAQA2IAEeATIBHAEgARoBIgEsASIDAAUsAysCKgIpAygCDgEAtRgBABIiAiQBJgIoASoBLAEANBoBGAEeARoBMgEwAS4BHgEYASwBIgEABS8BLgEsAisCKgIpAygBJgEAEhIQAJIYASwBLgEAERQBIgEkASYCKAEqASwCADM2ASADGgE0ATIBMAEeAS4BLAIABC0BLwEuAy0CKgIpAyQCIgEAERQQAJAkASwCLgIcAQAQIgEkASYBKAIqASwBFAEqARQBADEgARgCNgEeASICGgEgATABGgEuASwBAAQrAS0BLgIwAS8BLQEsAisCIQEeAwARFhAAjywCLgMwAgAQJAEmASgBKgIsASoBKAImAQABIgEALhQBGAEyATQBIAE2ARoBNgI0ATIBMAIABCkBKwIsAi4BLwIuAisCIQEgAwARGBAAjSwCLgMwAzICAA8UASgBKgEsAioBKAEmAhQBADAuAjABMgE0AjYBGAE4ATYBNAEyAQAFKQIrASoBLAItAS8BLgItASUBIQEiAiABABIcARoBHAMaARwBGgEcARoCHAEaAhwBAI0uAzADMgI0AhgBAA8UASwCKgIoASYBJAEiAQAxLgEcASABIgEeASABNgE4ASABHAEABSgBJwEpAioCLAErAS0BLgItASUCIgIgAQASHA8AjRwBMAMyAjQDMgIAESoBKAEmAiQBIgEABCQCIgEAJjABLgEABC4BGAIyARoCHgE4AQAGJgEnAikBKAEqAisCLAIlASMCIgIgAQASGg8AjjABMgM0AjICMAIkAQAQFgEmASQCIgEABCgCJgEkAhYBACIUATIBMAEuASwBAAMWAS4CGAEeATIBGAEACScCKAMpASsBKgEsASEBIwIiASABABIYEACOGAEyATQCMgIwAy4CABEkAiIBAAUqAigCKgIAITYCNAEyATABLgEUAQAEHgEcATABHAEACycBJgEoAicBKQEqAiEBLQEjASIBIAEAEhYQAI80ATICMAMuAywBGAEAERQBAAUuAiwBKgMoASYBJAEiAQAdMgE0ATYBNAEyATABLgEsAQAFGAEuAQAOJgEoAScCJgEgAR8BLQEhASACABIUEACPFAEyATACLgMsBAAXKAEqASwDKgEoAiYBJAEAGywBLgEwATIBNAE2ATQBMgEwAS4BABYqASkBJwEeAh0DHgMAERIQAJAwAi4CLAQAAhQBNAEAFCQBJgEoAioBLAMqASgBAB0uATABMgE0ATYCMgEwAS4BLAEAFDQCLQEZAQABGAEAAhUBFgEYARQBAGAUDABGLgIsAwAEMgE2ASIBABIiASQCJgIoASoCLAIqAQAeLgEwATIBNAE2ATQBMgEwAS4BABM2AjQBMwElAQAGFAIAXhQQAEQYASwCAAQwATQBNgI4AQAUIgEkAiYCKAEqAS4BIAEAHi4COAE0ATYCMgEwAS4CABE5ATYDNQIiAQAFFAIAWxQJFgQUCQBCLAEABBYBNAE2AjgCOgEcAQAUIgEkAiYBKAIgAQACNgEAChYBAAIYAQAMFAEsAS4BMAEyATQBNgE0ATIBABI7ATkBOAI2ATUCNAEABRQCAFsUBRYMFAYARRwBNAE2AjgCOgI8ARQBABQiAiQCAAQyAzAUMgIAAyIBLgIwATQBNgIAEjsCAAE6ATgCAAE1ATQCAAQUAgBcFAIWEBQFAEQ0ATYCOAI6AjwDFAEAFSIBJAEABTICNgE4ATQBMgE2ATQCMgY0AjYBMgI2ATQBMgIABCwBLgEwATIBABM4ATkBOwI6AjgBNwEAAjQBMwEAAxQCAF0WExQEAEI0ATYCOAI6AjwDOgIWAQAbNAI2ATgBNAI2A0wGNgM0AjgBNgE0AgAEIAEsAQAUNgE4ATcBOQEAAToDOQEAATYCAAQUAgBdFgcYBBYJFAQAQjYBOAI6AjwDOgE4AjYBABs4CDoBTAY4CQAUMgIwAQACFgE2AjcCOQE6AQABPAE5AjgBNgEAARUBAAIUAgBcFgUYChYHFAQAQRQBOAE6AjwDOgE4AjYDABo4AToHPAFKAUwBTgJMAjoJABIYATQBMgIwAQACNAI2ATUBNwE5ATgBOgE8ATsBAAcUAgBbFgQYDhYGFAMAQhwBPAQ6AjgBNgM0AQAaOgE8Bz4BTAFOAUwBUAFMAj4BPAgAECYBFgE2ATQCMgIwAjIBNAI1AjcBOAI6AQAIFAIAWhYEGBAWBhQDAEI8AzoBOAI2AzQBAAIUAQAYOAlMAUoBTAFOAkwBOAkADjQBNgI4AjYBNAIyAjACNAIzATUBNwEAATgBAA0mASgBLAEuATACLgEsASgBJgEAThYDGAgcAR4BGgEYBxYFFAMAQzYBOgE4AjYDNAEAAy4CAA0YATQBGgEACDYIUgFOAkwBTgI2CQANMgE0AjYBOAI2AjQBMgIwAzQBMwE1AjYBOAEAATkBAAsmASgBLAEuATACLgEsASgBJgEAThYDGAUaAR4BKAEqAiQBHgEYBxYEFAQAQy4BOAE2AjQCAAMcAS4CMAEADBwBNAE2ATgBOgEaASIBAAQ0FwAMMAEyAjQCNgE4AzYBNAEyAjACNAFBAT8CAA8mASgBLAEuATACLgEsASgBJgEAThYCGAUaAR4BKgE0ATgBNAE2ASwBHgEYBhYFFAMARDYCNAIAAywBLgIwATICKgEACjQBNgE4AjwBOgE4ATYBNAEoAQABMgEAATIEMAkyCAAMMAIyAjQBNgI4AjYBNAIyAwABUQJPAU4BAA4mASgBLAEuATACLgEsASgBJgEALxYBFAEAHRYCGAQcAR4BJAE2ATgBOgE4AjYBJgEaAhgEFgUUAwBFNAEUAQAELgIwAjIBNAE2ATQBAAgcATQBNgE4AToCOAE2ATQCMAMAATAPAAEwBQAMKgEwATICNAI2ATgCNgI0ATICSgFQAVMBUQEAAlABAA0mASgBLAEuATACLgEsASgBJgEALiABLgEwASIBABwWAhgEGgEeATQBOAI6AzgBKgEcARoBGAQWBRQDAEosAS4CMAEyAjQCMgIwAQAGNAI2ATgBOgI4ATYBNAEyAS4HAAEuEQAJKgMoAjABMgI0AjYBOAI2AjQCQAEAAVUBAAFVAQAPJgEoASwBLgEwAi4BLAEoASYBAC0WAS4BPgIwARgBABsWAhgEHgI0ATgBOgM4AioBHAEYBRYFFAMASSwBLgIwATICNAE2ATQBMgEwAi4BHAEABDQBNgE4AToCOAE2AjQBMgEAHzIBMAEuASwCKgEoAQABMAIyAjQBNgI4AjYBAAJEAVQBUQEAAVUBUAEADiYBKAEsAS4BMAIuASwBKAEmAQAtFgEuAUACPAEaAQAbFgIYBB4CMgE2ATgCOgE4ATQBJAEYBhYFFAMASRwBLgEwAjIBNAE2ATQBMgEwAi4CLAEAAzQCNgE4AToCOAE2ATQCAB4uAjACLgIsASoCAAIwATICNAI2ATgCAANKAQADVwFUAUABAA0mASgBLAEuATACLgEsASgBJgEALiABMgE6ATIBABwWAhgEHgM0ATYBOAI2ASoBHgEYBhYFFAMASS4CMAEyAjQCMgIwAS4CLAEABDQBNgI4AToCOAE2ATQBMgEAGygBKgEsAi4BMAEyATABLgEsASoCKAEAAjABMgI0ATYBAAZOAVEBABEmASgBLAEuATACLgEsASgBJgEALxgBGgEAHRYDGAQeAyQBNAImAR4BGAYWBRQEAEkiATABMgI0ATYBNAEyATACLgIsAQADMgE0ATYBOAE6AjgBNgE0AjIBABwqAiwBLgEwATIBMAEuASwCKgEoAQACMAIyAgByFgMYBR4GGgEYBhYFFAMATDIBNAE2ATQBMgEwAi4CLAI4AToBOAE0ATYCOAE6AjgBNgE0AgAdKgIsAi4BMAIuAiwBKgIAAzABAHQWBBgFHgMYCBYGFAMATjQBMgIwAS4EOAFIAVwCTgE+ATgCPAE6ATgBNgE0ATIBAB0oASoCLAEuATABMgEwAS4BLAEqAhwBAEQSCAAsFgQYDhYGFAMATxgBMgEwAi4CLAE8AVYBXgNcAj4BAAQ0AgAfKgIsAS4BMAMuASwCKgEeAQBEFAgALRYFGAoWBxQEAFEwAS4CLAEAATgBXAFgAmoBXAFeATwBACUoASoBLAIuATADLgEsASoCAEQWAxgBFgQALhYHGAQWCRQEAFMYASwBAAI+AV4BYAFeAWIBYAFeAT4BACUoASoCLAEuATABMgEsAS4BLAEqAQBFGAgALhYTFAQAWDwBXgFiAWQCYgFeATwBACYqAiwBLgIwAi4BAEcaCAAtFAIWEBQFAFo0AVwBYAJeAVYBACcoASoBLAIeAQBKHgEYBwAsFAUWDBQGAFwqAQABSAFaAQAoKAEeARQBAEwWCAAsFAkWBBQJANgUCAAvFBAA2xIIADEUDADdEAgA/wD/ACcSDwD/AP8A/wD/AP8A/wD/AP8A/wD/AHc=',places:{pas:3,x0:-63,z0:3,nx:42,ou:'AA4BDgAdAQ0AHQEMAB8BCwAgAQkAAwEEABwBBQAEAQYAHQEBAAMBAQACAQYAHAEOABoBAQABAQ0AGwEPABsBDgAbAQYAAQEGACABAwADAQEAIwEDAAgBCQAWAQMABwEKABUBBQAGAQsAAwEEAAMBBAAFAQcABQELAAMBCgAFAQgABQEEAAEBBgADAQsAAwELAAMBAgABAQgAAwEBAAEBCAAEAQsAAwELAAMBAQABASYAAgEBAAEBJgACAQEAAQEXAAMBDAACAQEAAQEJAAMBCgAEAQwAAgELAAMBCgAEAQwAAgELAAQBCQAEAQQAAgEGAAIBCgAGAQYABgEEAAIBBgACAQMAAgEBAAEBAQABAQIAEAENAB4BCwAiAQEAAQEFACMBAQABAQUAVg=='}}
//@@ derriere.js
'use strict'
const derriere31={on:true,pret:false,plan:null}
{
 const O=derriere31,D=derriereVille31,N=112,P=10,Z=new Float32Array((N+1)*P),K=new Float32Array((N+1)*P),n=new Uint8Array(N+1),dir=V(),LOIN=112,TOIT=30
 let cx=0,cy=0,cz=0,fx=0,fz=-1,rx=1,rz=0,S=1,k=1,A=null,E=null,cle=''
 const deplier=(s,n9,f)=>{const L='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/',T9=new Uint8Array(128);for(let i=0;i<64;i++)T9[L.charCodeAt(i)]=i;const B=[];for(let i=0;i<s.length;i+=4){const v=T9[s.charCodeAt(i)]<<18|T9[s.charCodeAt(i+1)]<<12|T9[s.charCodeAt(i+2)&127]<<6|T9[s.charCodeAt(i+3)&127];B.push(v>>16,v>>8&255,v&255)}let c=0;for(let i=0;i+1<B.length&&c<n9;i+=2){if(B[i])f(B[i],c,c+B[i+1]);c+=B[i+1]}}
 O.lire=()=>{A=new Float32Array(D.nx*D.nz).fill(-99);deplier(D.ville,A.length,(v,a,b)=>A.fill(D.y0+v*D.h,a,b));const q=D.places;E=new Uint8Array(q.nx*64);deplier(q.ou,E.length,(v,a,b)=>E.fill(1,a,b));return O.plan=A}
 const connu=(x,z)=>{const q=D.places,i=floor((x-q.x0)/q.pas),j=floor((z-q.z0)/q.pas);return i>=0&&i<q.nx&&j>=0&&E[j*q.nx+i]===1}
 const lancer=q=>{const s=q/k-S,dx=fx+s*rx,dz=fz+s*rz,{pas,x0,z0,nx,nz}=D;let i=floor((cx-x0)/pas),j=floor((cz-z0)/pas);const si=dx>0?1:-1,sj=dz>0?1:-1,ti=dx?pas/abs(dx):1e9,tj=dz?pas/abs(dz):1e9;let ni=dx?(dx>0?(i+1)*pas+x0-cx:cx-x0-i*pas)/abs(dx):1e9,nj=dz?(dz>0?(j+1)*pas+z0-cz:cz-z0-j*pas)/abs(dz):1e9,z=0,pente=-9,m=0;const b=q*P
  while(z<LOIN){const suite=ni<nj?ni:nj;if(i>=0&&j>=0&&i<nx&&j<nz){const h=A[j*nx+i];if(h>-9&&z>.4){const p=(h-cy)/(h>cy?z:suite);if(p>pente+.004){if(m&&(z-Z[b+m-1]<.8||m===P)){Z[b+m-1]=z;K[b+m-1]=p}else{Z[b+m]=z;K[b+m]=p;m++}pente=p;if(p*z>TOIT-cy)break}}}else if(si>0?i>=nx:i<0)break;else if(sj>0?j>=nz:j<0)break
   z=suite;if(ni<nj){i+=si;ni+=ti}else{j+=sj;nj+=tj}}
  n[q]=m}
 O.viser=c=>{O.pret=false;if(!O.on)return false
  c.getWorldDirection(dir);const l=hypot(dir.x,dir.z),ty=1/c.projectionMatrix.elements[5],tx=1/c.projectionMatrix.elements[0],w=l-ty*abs(dir.y);if(l<.45||w<.2)return false
  const o=toTown(c.position.x,c.position.z),v=toTown(c.position.x+dir.x/l,c.position.z+dir.z/l),moi=[o.x,c.position.y,o.z,v.x-o.x,tx/w].map(q=>q.toFixed(4)).join();if(moi===cle)return O.pret=true
  if(!A)O.lire();if(!connu(o.x,o.z)){cle='';return false}cle=moi;cx=o.x;cy=c.position.y;cz=o.z;fx=v.x-o.x;fz=v.z-o.z;rx=-fz;rz=fx;S=tx/w;k=N/(2*S);for(let q=0;q<=N;q++)lancer(q);return O.pret=true}
 const ferme=(q,z,p)=>{const b=q*P;let i=b+n[q]-1;while(i>=b&&Z[i]>=z-.05)i--;return i>=b&&K[i]>=p}
 const face=(ax,az,bx,bz,loin,y)=>{
  const l0=(ax-cx)*rx+(az-cz)*rz,z0=(ax-cx)*fx+(az-cz)*fz,l1=(bx-cx)*rx+(bz-cz)*rz,z1=(bx-cx)*fx+(bz-cz)*fz;let c0=(l0/z0+S)*k,c1=(l1/z1+S)*k,i0=1/z0,i1=1/z1;if(c0>c1){let q=c0;c0=c1;c1=q;q=i0;i0=i1;i1=q}if(c1<=0||c0>=N)return true
  const m=c1-c0>1e-6?(i1-i0)/(c1-c0):0;for(let c=max(0,floor(c0)),e=min(N-1,floor(c1));c<=e;c++){const z=1/max(i0+(max(c0,c)-c0)*m,i0+(min(c1,c+1)-c0)*m),p=(y-cy)/(y>cy?z:loin);if(!ferme(c,z,p)||!ferme(c+1,z,p))return false}return true}
 O.boite=(x0,z0,x1,z1,y)=>{if(!O.pret)return false;const a=(x0-cx)*fx,b=(x1-cx)*fx,c=(z0-cz)*fz,d=(z1-cz)*fz;if(min(a,b)+min(c,d)<.3||cx>=x0&&cx<=x1&&cz>=z0&&cz<=z1)return false;const l=max(a,b)+max(c,d)
  return !(cx>x1&&!face(x1,z0,x1,z1,l,y)||cx<x0&&!face(x0,z0,x0,z1,l,y)||cz>z1&&!face(x0,z1,x1,z1,l,y)||cz<z0&&!face(x0,z0,x1,z0,l,y))}
 O.boule=({x,y,z},r)=>{if(!O.pret||r>14)return false;const q=toTown(x,z),dx=q.x-cx,dz=q.z-cz,f=dx*fx+dz*fz,l=dx*rx+dz*rz,z0=f-r;if(z0<.3)return false
  const z1=f+r,g=l-r,d=l+r,c0=((g<0?g/z0:g/z1)+S)*k,c1=((d>0?d/z0:d/z1)+S)*k,p=(y+r-cy)/(y+r>cy?z0:z1);if(c1<=0||c0>=N)return false;for(let c=max(0,floor(c0)),e=min(N,floor(c1)+1);c<=e;c++)if(!ferme(c,z0,p))return false;return true}
 const c9=V();O.objet=o=>{const g=o.geometry,s=g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere);if(s.radius>12)return false;return O.boule(c9.copy(s.center).applyMatrix4(o.matrixWorld),s.radius*o.matrixWorld.getMaxScaleOnAxis())}
}
//@@ aplat.js
'use strict'
const plat14={direct:true,notes:0,confies:0,poser:S=>Object.getPrototypeOf(S).update.call(S)}
if(tas14.choisir){
 const O=tas14,NT=10,M4=new T.Matrix4(),fr=new T.Frustum(),boule=new T.Sphere(),boule2=new T.Sphere(),rien=()=>{},trois=[],aucun=[]
 let image=0,calques=1,rang=0,epoque=0,moiX=0,moiZ=0,aLEcran=false,cachee=rien
 R.domElement.addEventListener?.('webglcontextrestored',()=>{epoque++})
 class Fiche{
  constructor(o){this.o=o;this.x=this.z=this.r=0;this.vu=-9;this.vif=0;this.calme=0;this.change=0;this.tour=rang++&7;this.refaire()}
  refaire(){const L=this.L=[];this.o.traverse(q=>L.push(q));this.n=L.length;this.E=L.map(q=>q.children.length);this.F=L.map(q=>q.children[q.children.length-1]);this.T=new Float64Array(L.length*NT).fill(NaN);this.boule=null;this.mailles=L.filter(q=>q.isMesh&&!q.isInstancedMesh);this.D=L.filter(q=>q.isMesh||q.isPoints||q.isLine||q.isSprite).map(o=>({o,p:null,im:null,iv:-1,iw:-1}));this.feux=L.filter(q=>q.isLight)
   this.marque=layered&&this.mailles.length>0&&this.D.length===this.mailles.length&&this.mailles.every(q=>q.parent===this.o&&series14.bonne(q))}
  bouge(){const {L,T:A,E,F}=this;let oui=false;for(let i=0,k=0;i<L.length;i++,k+=NT){const o=L[i],p=o.position,q=o.quaternion,s=o.scale;if(o.children.length!==E[i]||E[i]&&o.children[E[i]-1]!==F[i]){this.refaire();this.bouge();return true}
    if(p.x!==A[k]||p.y!==A[k+1]||p.z!==A[k+2]||q._x!==A[k+3]||q._y!==A[k+4]||q._z!==A[k+5]||q._w!==A[k+6]||s.x!==A[k+7]||s.y!==A[k+8]||s.z!==A[k+9]||o.matrixWorldNeedsUpdate){oui=true;A[k]=p.x;A[k+1]=p.y;A[k+2]=p.z;A[k+3]=q._x;A[k+4]=q._y;A[k+5]=q._z;A[k+6]=q._w;A[k+7]=s.x;A[k+8]=s.y;A[k+9]=s.z}}
   return oui}
  mettre(){if(this.vu===image)return;if(this.vif>4&&!(image+this.n&31)&&!this.o.userData.vivant)this.boule=null
   const neuf=this.vu!==image-1;this.vu=image;if(!neuf&&this.calme>24&&(image+this.tour&7)&&!this.o.userData.vivant&&max(abs(this.x-moiX),abs(this.z-moiZ))-this.r>16)return
   if(this.bouge()||neuf){this.o.updateMatrixWorld(true);this.change=image;this.calme=0;this.vif=min(60,this.vif+2);boule2.copy(this.sphere()).applyMatrix4(this.o.matrixWorld);this.x=boule2.center.x;this.z=boule2.center.z;this.r=boule2.radius}else{this.calme++;if(this.vif)this.vif--}}
  sphere(){if(this.boule)return this.boule;if(this.o.userData.vivant)return this.boule=new T.Sphere(V(0,1.15,0),2.3)
   const B=new T.Box3(),b=new T.Box3(),i=new T.Matrix4().copy(this.o.matrixWorld).invert(),m=new T.Matrix4();let large=false;for(const q of this.L){if(q.isPoints||q.isSprite||q.isInstancedMesh||q.isMesh&&!q.frustumCulled){large=true;break}if(!q.isMesh||!q.geometry?.attributes.position)continue;q.geometry.boundingSphere||q.geometry.computeBoundingSphere();q.geometry.boundingSphere.getBoundingBox(b);B.union(b.applyMatrix4(m.multiplyMatrices(i,q.matrixWorld)))}
   const S=B.isEmpty()?new T.Sphere(V(),large?1e6:0):B.getBoundingSphere(new T.Sphere());if(large)S.radius=1e6;else S.radius=S.radius*1.15+.4;return this.boule=S}
 }
 const fiches=new WeakMap(),fiche=o=>{let f=fiches.get(o);if(!f)fiches.set(o,f=new Fiche(o));return f}
 const montre=(o,r)=>{for(let p=o;;p=p.parent){if(!p||!p.visible)return false;if(p===r)return true}}
 O.mailles=o=>fiche(o).D;O.montre=montre
 const notes=[];let nn=0
 const noter=(o,g,m,go,z)=>{const q=notes[nn]||(notes[nn]={o:null,g:null,m:null,go:0,z:0});nn++;q.o=o;q.g=g;q.m=m;q.go=go;q.z=z}
 const crochet=new T.LOD();crochet.matrixAutoUpdate=crochet.matrixWorldAutoUpdate=false;crochet.layers.enableAll();crochet.name='plat14'
 let casier=null,ouverte=null;const guetter=()=>{const C=R.renderLists;if(C===casier||typeof C?.get!=='function')return;casier=C;const g=C.get;C.get=(s,n)=>ouverte=g.call(C,s,n)}
 crochet.update=()=>{const L=ouverte||R.renderLists.get(world,0);for(let i=0;i<nn;i++){const q=notes[i];L.push(q.o,q.g,q.m,q.go,q.z,null)}}
 const seul=(d,g)=>{const o=d.o,p=d.p||(d.p=coquille14(o));p.geometry=g;p.material=o.material;p.renderOrder=o.renderOrder;p.receiveShadow=o.receiveShadow;p.frustumCulled=o.isSprite&&o.frustumCulled;p.onBeforeRender=o.onBeforeRender;p.onAfterRender=o.onAfterRender;if(o.isSkinnedMesh)p.boundingSphere=g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere)
  if(o.isInstancedMesh){p.count=o.count;p.instanceMatrix=o.instanceMatrix;p.instanceColor=o.instanceColor;p.boundingSphere=o.boundingSphere}return p}
 const oubli=e=>{e.target.sus14=null}
 const relever=(g)=>{const s=g.sus14;if(!s)g.hasEventListener('dispose',oubli)||g.addEventListener('dispose',oubli);const K=Object.keys(g.attributes),A=K.map(k=>g.attributes[k]);g.sus14={e:epoque,K,A,V:A.map(a=>a.version??a.data?.version??0),bon:!K.some(k=>g.attributes[k].isInterleavedBufferAttribute)&&!Object.keys(g.morphAttributes).length}}
 const aJour=(d,g)=>{const s=g.sus14;if(!s||s.e!==epoque){relever(g);return false}if(!s.bon)return false
  const {K,A,V:W}=s,G=g.attributes;for(let i=0;i<A.length;i++)if(G[K[i]]!==A[i]||A[i].version!==W[i]){relever(g);return false}
  if(d.o.isInstancedMesh){const i=d.o.instanceMatrix,c=d.o.instanceColor,v=i.version,w=c?c.version:-1;if(d.im!==i||d.iv!==v||d.iw!==w){d.im=i;d.iv=v;d.iw=w;return false}}
  return true}
 const profondeur=(o,g)=>{const c=(o.isSkinnedMesh?null:o.boundingSphere)||g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere),{x:X,y:Y,z:Z}=c.center,e=o.matrixWorld.elements,m=M4.elements,x=e[0]*X+e[4]*Y+e[8]*Z+e[12],y=e[1]*X+e[5]*Y+e[9]*Z+e[13],z=e[2]*X+e[6]*Y+e[10]*Z+e[14];return (m[2]*x+m[6]*y+m[10]*z+m[14])/(m[3]*x+m[7]*y+m[11]*z+m[15])}
 plat14.neuve=()=>{image++}
 const majOs=function(){if(O.plate&&this.sur14===image)return;plat14.poser(this);this.sur14=image}
 const squelette=(S,f)=>{if(S.update!==majOs){S.update=majOs;S.pose14=-1}if(S.pose14!==f.change||S.fiche14!==f){plat14.poser(S);S.pose14=f.change;S.fiche14=f}S.sur14=image}
 const entier=()=>{const P=fr.planes;for(let i=0;i<6;i++)if(P[i].distanceToPoint(boule.center)<boule.radius)return false;return true}
 const verser=(f,petit)=>{
  const D=f.D,r=f.o
  for(let i=0;i<f.feux.length;i++)if(montre(f.feux[i],r))trois.push(f.feux[i])
  if(f.marque){for(let i=0;i<D.length;i++)if(D[i].o.visible&&!series14.recevoir(D[i].o))ligne(f,D[i],r,petit);return}
  for(let i=0;i<D.length;i++)ligne(f,D[i],r,petit)}
 const forme=(o,r)=>{if(!o.isMesh)return o.geometry;if(r!==a.root||pastime?.kind==='course')return fins14.prendre(o);fins14.pour(o.geometry);return o.geometry}
 const ligne=(f,d,r,petit)=>{const o=d.o
  if((o.layers.mask&calques)===0||!montre(o,r))return
  const m=o.material,os=o.isSkinnedMesh;if(!petit&&!os&&o.frustumCulled&&!(o.isSprite||fr.intersectsObject(o)))return
  if(!petit&&!os&&cachee!==rien&&o.isMesh&&!o.isInstancedMesh&&o.geometry.index?.count>600&&derriere31.objet(o))return
  if(os)squelette(o.skeleton,f)
  if(o.isSprite||Array.isArray(m)||!plat14.direct){plat14.confies++;trois.push(seul(d,forme(o,r)));return}
  if(!m.visible)return
  if(aLEcran&&m.transparent&&programmes14.nul?.(m)){programmes14.eteints++;return}
  const g=forme(o,r);if(o.isInstancedMesh&&o.boundingSphere===null)o.computeBoundingSphere()
  if(!aJour(d,g)){plat14.confies++;trois.push(seul(d,g));return}
  let go=0;for(let p=o;;p=p.parent){if(p.isGroup){go=p.renderOrder;break}if(p===r)break}
  plat14.notes++;noter(o,g,m,go,m.transparent?profondeur(o,g):0)}
 const suivre=(o,enVille)=>{const w=o.matrixWorld.elements,q=o.matrixAutoUpdate?null:o.matrix.elements,x=q?q[12]:o.position.x,z=q?q[14]:o.position.z,la=enVille?toWorld(x,z):null;boule.center.x+=(la?la.x:x)-w[12];boule.center.z+=(la?la.z:z)-w[14]}
 const aPlat=c=>{
  const L=trois,principal=aLEcran=c===camera&&!R.getRenderTarget(),X=moiX=a.x,Z=moiZ=a.z;L.length=0;nn=0;plat14.notes=plat14.confies=0;calques=c.layers.mask;if(principal)image++
  M4.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);fr.setFromProjectionMatrix(M4);fins14.regler?.();series14.commencer();cachee=c===camera&&peep.on&&derriere31.viser(c)?derriere31.boule:rien
  const E=O.enfants
  for(let i=0;i<E.length;i++){const o=E[i]
   if(o===land)continue
   if(o===b.root&&!b.enVille){const l=b.accents.lamp;if(o.visible){l.updateWorldMatrix(true,false);L.push(l)}continue}
   if(o.isLight){o.updateMatrixWorld();L.push(o);continue}
   if(!o.visible)continue;const f=fiche(o)
   if(o.isGroup&&o!==a.root&&f.vu>=0&&(image+f.n&31)){boule.copy(f.sphere()).applyMatrix4(o.matrixWorld);suivre(o,false);boule.radius+=1.2;const vu=fr.intersectsSphere(boule)&&!cachee(boule.center,min(1.9,boule.radius-1.2));if(!vu&&(!principal||hypot(o.position.x-X,o.position.z-Z)>17))continue;f.mettre();if(vu)verser(f,entier())}
   else{f.mettre();verser(f,o===a.root)}}
  if(land.visible){
   for(const o of land.children){if(o===town||!o.visible)continue;if(o===pays){for(const c of o.children)if(c.visible&&!O.tient(c)){const f=fiche(c);f.mettre();verser(f,false)}continue}const f=fiche(o);f.mettre();verser(f,false)}
   if(town.visible){const K=town.children
    for(let i=0;i<K.length;i++){const o=K[i];if(!o.visible)continue
     if(O.tient(o)){const R9=O.reste(o);if(R9)for(const c of R9)if(c.visible){const f=fiche(c);boule.copy(f.sphere()).applyMatrix4(c.matrixWorld);if(fr.intersectsSphere(boule)&&!cachee(boule.center,boule.radius)){f.mettre();verser(f,false)}}continue}
     const f=fiche(o);if(o.isGroup&&f.vu>=0&&(image+f.n&31)){
      boule.copy(f.sphere()).applyMatrix4(o.matrixWorld);if(f.vif>4){suivre(o,true);boule.radius+=.6}
      const pres=abs(boule.center.x-X)-boule.radius<17&&abs(boule.center.z-Z)-boule.radius<17,vu=fr.intersectsSphere(boule)&&!cachee(boule.center,f.vif>4?boule.radius-.6:boule.radius);if(!pres&&!vu)continue;f.mettre();if(vu)verser(f,entier())}
     else{f.mettre();verser(f,false)}}
    for(const lot of O.lots){O.choisir(lot,c,O.finesse);for(const T9 of lot.mailles)if(T9.n){const m=T9.m;if(plat14.direct&&aJour(T9.d14||(T9.d14={o:m}),m.geometry))noter(m,m.geometry,m.material,0,0);else L.push(m)}}}}
  series14.finir(L);L.push(crochet);return L}
 const parProgramme=(p,q)=>p.groupOrder-q.groupOrder||p.renderOrder-q.renderOrder||(p.material.prog14|0)-(q.material.prog14|0)||p.material.id-q.material.id||p.z-q.z||p.id-q.id
 O.finesse=1
 let perdues=0;const veiller=()=>{if(nn<24||!plat14.direct||R.getContext().isContextLost())return;if(R.info.render.calls>=nn*.6){perdues=0;return}if(++perdues<3)return;plat14.direct=false;plat14.panne=nn+' tendus, '+R.info.render.calls+' dessinés';noterFaute15('scène à plat',plat14.panne)}
 const rendre=R.render
 R.render=function(s,c){
  if(s!==world||!O.on||!O.pret||!roam.active||roomNow||!town.visible||O.plate)return rendre.call(R,s,c)
  if(aisance.voile&&c===camera&&!R.getRenderTarget()&&(aisance.file.length||aisance.reste()))return rendre.call(R,s,c)
  if(c.parent===null)c.updateMatrixWorld()
  guetter();O.finesse=clamp(R.domElement.height/1536*.4557/Math.tan((c.fov||49)*PI/360),.45,1.25)*(c===camera?1:.5)
  const auto=world.matrixWorldAutoUpdate,av=world.onBeforeRender,ap=world.onAfterRender;O.enfants=world.children;O.plate=rail14.ville=true
  try{world.children=aPlat(c);world.matrixWorldAutoUpdate=false;world.onBeforeRender=world.onAfterRender=rien;R.setOpaqueSort(parProgramme);const r=rendre.call(R,s,c);if(aLEcran)veiller();return r}
  finally{R.setOpaqueSort(null);world.children=O.enfants;world.matrixWorldAutoUpdate=auto;world.onBeforeRender=av;world.onAfterRender=ap;O.plate=rail14.ville=false}}
}
//@@ ombreville.js
'use strict'
const ombres14={on:true,refaits:0,fixes:[],vifs:[],recenser:()=>{},oublier:()=>{}}
if(!R.software&&layered&&shadowSun&&R.shadowMap?.render){
 const O=ombres14,S=R.shadowMap,gl=R.getContext(),N=512,LX=4,LY=6,sol=shadowSun,rendre=S.render,haut=V(0,1,0),M=new T.Matrix4(),v9=V(),tous=new T.Layers();tous.enableAll()
 let D=1024,pas=0,serie=null,neuve=null,rangS=0,atlas=null,places=[],tient=false,image=9
 const oeilT=new T.OrthographicCamera(-1,1,1,-1,.5,62),lampe=new T.DirectionalLight(),abri=lampe.shadow,partout={intersectsObject:()=>true};lampe.name='ombre14';abri.camera=oeilT;abri.mapSize.set(N,N);abri.updateMatrices=()=>{};abri.getFrustum=()=>partout
 const rienVu={layers:tous},scene=o=>({visible:true,layers:tous,children:o})
 const u={atlas:{value:null},coin:{value:new T.Vector2()},base:{value:new T.Vector2()},cases:{value:Array.from({length:9},()=>new T.Vector4(0,0,0,0))},ech:{value:1}}
 const pose=new T.Mesh(new T.PlaneGeometry(2,2),new T.MeshBasicMaterial({shadowSide:T.DoubleSide}));pose.castShadow=true;pose.frustumCulled=false;pose.layers=tous;pose.customDepthMaterial=new T.ShaderMaterial({uniforms:u,
  vertexShader:'void main(){gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:`uniform highp sampler2D atlas;uniform vec2 coin,base;uniform vec4 cases[9];uniform float ech;
  #include <packing>
  void main(){ivec2 p=ivec2(gl_FragCoord.xy)+ivec2(coin),q=(p>>9)-ivec2(base);float d=1.;
   if(q.x>=0&&q.y>=0&&q.x<3&&q.y<3){vec4 c=cases[q.y*3+q.x];if(c.w>.5){float e=unpackRGBAToDepth(texelFetch(atlas,ivec2(c.xy)+(p&511),0));if(e<.9999)d=clamp(e*ech+c.z,0.,.9999);}}
   gl_FragColor=vec4(1.);
   #ifndef SEULE_PROFONDEUR
   if(d<1.)gl_FragColor=packDepthToRGBA(d);
   #endif
   gl_FragDepth=d;}`})
 if(ombre14.on)pose.customDepthMaterial.defines={SEULE_PROFONDEUR:1}
 const quartiers=new Set();for(const k in sight)for(const q of String(sight[k]).split(' '))quartiers.add(q);for(const q of ['nord','sud','sente','front','quai','hauts','faubourg','bourg','mer','arene','rue','coeur','est','ouest'])quartiers.add(q)
 const connus=new WeakMap(),recus=new WeakSet()
 const inerte=o=>o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&!!o.geometry?.attributes.position&&!o.geometry.attributes.joint&&!Array.isArray(o.material)&&(!o.customDepthMaterial||o.customDepthMaterial===futaie.ombre)
 const demeureLa=r=>{
  for(let o=r.o;o;o=o.parent){if(o===town||o===land)return true;if(o.parent===town){const q=o.userData.part||o.userData.q;if(q)return quartiers.has(q)}if(!o.visible)return false}return false}
 const inscrire=o=>{o.updateWorldMatrix(true,false);const r={o,p:null,g:o.geometry,la:false,mobile:false,calme:0,el:new Float32Array(16),bas:V(),dem:V(),n:-1,u0:0,u1:0,v0:0,v1:0};const p=r.p=coquille14(o);p.castShadow=true;p.frustumCulled=false;p.layers=tous;placer(r);connus.set(o,r);O.fixes.push(r);return r}
 const tenue=r=>{const p=r.p,o=r.o;p.geometry=fins14.ombre(o);p.material=o.material;if(o.customDepthMaterial!==p.customDepthMaterial)p.customDepthMaterial=o.customDepthMaterial;return p}
 const placer=r=>{const g=r.g=r.o.geometry;g.boundingBox||g.computeBoundingBox();const B=g.boundingBox;B.getCenter(r.bas);B.getSize(r.dem).multiplyScalar(.5);r.el.set(r.o.matrixWorld.elements);r.n=-1}
 const emprise=(r,s)=>{if(r.n===s.n)return r;r.n=s.n;const e=r.el,{x,y,z}=r.bas,c=[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]]
  const sur=A=>{const m=c[0]*A.x+c[1]*A.y+c[2]*A.z,d=abs(e[0]*A.x+e[1]*A.y+e[2]*A.z)*r.dem.x+abs(e[4]*A.x+e[5]*A.y+e[6]*A.z)*r.dem.y+abs(e[8]*A.x+e[9]*A.y+e[10]*A.z)*r.dem.z;return [m-d,m+d]};[r.u0,r.u1]=sur(s.X);[r.v0,r.v1]=sur(s.Y);return r}
 function classer(o){
  if(o.isLight||o===backdrop||o===vista||o.userData.sand)return
  if(tas14.tient(o)){for(const c of o.children)if(!tas14.tient(c))classer(c);return}
  if(inerte(o)){if(o.castShadow&&!connus.has(o))inscrire(o)}
  else if(o.isMesh||o.isPoints||o.isSprite){if(o.isMesh&&!recus.has(o)){recus.add(o);O.vifs.push(o)}return}
  for(const c of o.children)classer(c)}
 let rang=0,racines=null
 O.recenser=()=>{world.updateMatrixWorld();for(const o of land.children)if(o!==town&&o!==backdrop)classer(o);for(const o of town.children)classer(o);racines=null;verifier(O.fixes.length)}
 const verifier=n=>{for(let k=0;k<n&&O.fixes.length;k++){const i=O.fixes.length-1-(rang++%O.fixes.length),r=O.fixes[i];if(!r)continue
   let p=r.o;while(p&&p!==land)p=p.parent
   if(!p){salir(r);connus.delete(r.o);O.fixes.splice(i,1);continue}
   if(r.g!==r.o.geometry&&!r.o.userData.fine14){salir(r);placer(r);salir(r)}
   const la=r.o.castShadow&&demeureLa(r);if(la!==r.la){r.la=la;salir(r)}}}
 const nouvelle=W=>{const s={n:++rangS,W:W.clone(),X:V(),Y:V(),q:new T.Quaternion(),cot:0,m:new Map()};s.X.crossVectors(haut,s.W).normalize();s.Y.crossVectors(s.W,s.X);s.q.setFromRotationMatrix(M.makeBasis(s.X,s.Y,s.W));s.cot=-s.Y.y/s.W.y;return s}
 const cle=(i,j)=>(i+4096)*8192+j+4096
 const salir=r=>{for(const s of [serie,neuve])if(s){emprise(r,s);const c=N*pas;for(let j=floor(r.v0/c);j<=floor(r.v1/c);j++)for(let i=floor(r.u0/c);i<=floor(r.u1/c);i++){const k=s.m.get(cle(i,j));if(k)k.frais=false}}}
 const salirBoite=(B,i)=>{for(const s of [serie,neuve])if(s){let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(let k=0;k<8;k++){const w=toWorld(B[i+(k&1?3:0)],B[i+(k&4?5:2)]),y=B[i+(k&2?4:1)],u=w.x*s.X.x+y*s.X.y+w.z*s.X.z,v=w.x*s.Y.x+y*s.Y.y+w.z*s.Y.z;u0=min(u0,u);u1=max(u1,u);v0=min(v0,v);v1=max(v1,v)}const c=N*pas;for(let j=floor(v0/c);j<=floor(v1/c);j++)for(let q=floor(u0/c);q<=floor(u1/c);q++){const k=s.m.get(cle(q,j));if(k)k.frais=false}}}
 const rendrePlace=k=>{places.push(k.place)}
 const vider=()=>{places=[];for(let i=LX*LY-1;i>=0;i--)places.push(i);serie=neuve=null}
 O.oublier=()=>{atlas?.dispose();atlas=null;vider()}
 const preparer=(taille=ombre14.taille)=>{const c=sol.shadow.camera;D=taille;const p=(c.right-c.left)/D;if(!atlas){atlas=new T.FramebufferTexture(N*LX,N*LY);atlas.minFilter=atlas.magFilter=T.NearestFilter;atlas.generateMipmaps=false;R.initTexture(atlas);u.atlas.value=atlas;vider()}
  if(p!==pas){pas=p;vider();const h=N*pas/2;Object.assign(oeilT,{left:-h,right:h,top:h,bottom:-h});oeilT.updateProjectionMatrix()}}
 const placeLibre=(s,ci,cj)=>{if(places.length)return places.pop();let pire=null,ou=null,D=-1;for(const q of [serie,neuve])if(q)for(const [n,k] of q.m){if(k.vu>=image-1)continue;const d=(q===s?0:1e3)+hypot(k.i-ci,k.j-cj);if(d>D){D=d;pire=n;ou=q}}if(!ou)return -1;const k=ou.m.get(pire);ou.m.delete(pire);return k.place}
 const tirer=(s,i,j,ci,cj)=>{
  let k=s.m.get(cle(i,j));if(!k){const p=placeLibre(s,ci,cj);if(p<0)return null;k={i,j,place:p,frais:false,vu:image,w:0};s.m.set(cle(i,j),k)}
  const c=N*pas,u0=i*c,v0=j*c,L=[];for(const r of O.fixes)if(r.la&&!r.mobile){emprise(r,s);if(r.u1>u0&&r.u0<u0+c&&r.v1>v0&&r.v0<v0+c)L.push(tenue(r))}
  L.push(...tas14.pourOmbre(s.X,s.Y,u0,u0+c,v0,v0+c))
  k.w=(v0+c/2)*s.cot+27;oeilT.position.set(0,0,0).addScaledVector(s.X,u0+c/2).addScaledVector(s.Y,v0+c/2).addScaledVector(s.W,k.w);oeilT.quaternion.copy(s.q);oeilT.updateMatrixWorld()
  const avant=R.getRenderTarget();try{rendre.call(S,[lampe],scene(L),rienVu);R.setRenderTarget(abri.map);R.state.bindTexture(gl.TEXTURE_2D,R.properties.get(atlas).__webglTexture);gl.copyTexSubImage2D(gl.TEXTURE_2D,0,k.place%LX*N,floor(k.place/LX)*N,0,0,N,N);R.state.unbindTexture()}finally{R.setRenderTarget(avant)}
  k.frais=true;O.refaits++;return k}
 const V9b=V(),faux=scene([pose]),W=V(),cible=V(),avantC=V(),ombre=sol.shadow,matrices=ombre.updateMatrices
 ombre.updateMatrices=function(l){if(!tient)return matrices.call(this,l);M.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse);this._frustum.setFromProjectionMatrix(M);this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(M)}
 const vivant=(o,X,Z)=>{
  if(o.isInstancedMesh){if(o.userData.partout&&!o.userData.q&&hypot(X,Z)>36)return false}else{const g=o.geometry;g.boundingSphere||g.computeBoundingSphere();const {center:{x,y,z},radius}=g.boundingSphere,e=o.matrixWorld.elements,L=15+min(radius,40);if(abs(e[0]*x+e[4]*y+e[8]*z+e[12]-X)>L||abs(e[2]*x+e[6]*y+e[10]*z+e[14]-Z)>L)return false}
  let q=o;for(;q&&q!==land;q=q.parent)if(!q.visible)return false;return !!q}
 const morceaux=new WeakMap(),ombrer=(m,g)=>{let p=morceaux.get(m);if(!p){p=coquille14(m);if(m.isSkinnedMesh)p.frustumCulled=false;morceaux.set(m,p)}p.geometry=g;p.material=m.material;p.castShadow=true;if(m.isInstancedMesh){p.count=m.count;p.instanceMatrix=m.instanceMatrix;p.boundingSphere=m.boundingSphere}if(m.customDepthMaterial!==p.customDepthMaterial)p.customDepthMaterial=m.customDepthMaterial;return p}
 const alleger14=o=>{if(!O.gens||O.gens.size!==folk.length)O.gens=new Map(folk.map(n=>[n.m,n]));if(o.children.length)return o;const n=O.gens.get(o);return ombrer(o,n?.leger||fins14.ombre(o))}
 O.dessiner=(lampes,camera9)=>{const auto=S.autoUpdate;S.autoUpdate=true;try{peindre(lampes,camera9)}finally{S.autoUpdate=auto}}
 const peindre=(lampes,camera9)=>{
  image++;preparer();const X=cible.setFromMatrixPosition(sol.target.matrixWorld).x,Z=cible.z;W.setFromMatrixPosition(sol.matrixWorld).sub(cible);const loin=W.length();W.multiplyScalar(1/loin)
  if(!O.fixes.length||O.arecenser){O.arecenser=false;O.recenser()}
  if(!serie)serie=nouvelle(W)
  const ecart=1-serie.W.dot(W),bouge=1-avantC.dot(W);avantC.copy(W)
  if(ecart<2e-6){if(neuve){for(const k of neuve.m.values())rendrePlace(k);neuve=null}}
  else if(!neuve&&(bouge<1e-9||ecart>3e-4)||neuve&&1-neuve.W.dot(W)>3e-4){if(neuve)for(const k of neuve.m.values())rendrePlace(k);neuve=nouvelle(W)}
  const c=N,fenetre=(s,f)=>{const a9=Math.round(cible.dot(s.X)/pas)-D/2,b9=Math.round(cible.dot(s.Y)/pas)-D/2;return f(a9,b9,floor(a9/c),floor(b9/c))}
  let tires=0;const complet=(s,force)=>fenetre(s,(a9,b9,i0,j0)=>{let ok=true;for(let j=j0;j<=j0+2;j++)for(let i=i0;i<=i0+2;i++){if(i*c>=a9+D||j*c>=b9+D)continue;let k=s.m.get(cle(i,j));if(k)k.vu=image;if(!k&&s===serie||(!k||!k.frais)&&(force||tires<1)){k=tirer(s,i,j,i0+1,j0+1)||k;tires++;if(k)k.vu=image}if(!k||!k.frais)ok=false}return ok})
  const c9=N*pas,U=cible.dot(serie.X),V9=cible.dot(serie.Y),R9=D*pas/2+2,mobiles=[]
  for(const r of O.fixes){if(r.n!==serie.n)emprise(r,serie);if(r.u1<U-R9||r.u0>U+R9||r.v1<V9-R9||r.v0>V9+R9){if(r.mobile&&t-r.calme>2){r.mobile=false;placer(r);salir(r)}continue}
   const e=r.o.matrixWorld.elements,w=r.el;if(abs(e[12]-w[12])+abs(e[13]-w[13])+abs(e[14]-w[14])+abs(e[0]-w[0])+abs(e[8]-w[8])+abs(e[5]-w[5])+abs(e[1]-w[1])>4e-4){if(!r.mobile){r.mobile=true;salir(r)}placer(r);r.calme=t}
   else if(r.mobile&&t-r.calme>1.5){r.mobile=false;salir(r);if(r.la)O.presse=image}
   if(r.mobile&&r.la)mobiles.push(tenue(r))}
  tas14.saisons?.(salirBoite);verifier(12);if(racines===null||image%3===0){const L=town.children;racines=((racines??-1)+1)%max(1,L.length);const o=L[racines];if(o&&!connus.has(o)&&!recus.has(o))classer(o)}
  if(neuve&&complet(neuve)){for(const k of serie.m.values())rendrePlace(k);serie=neuve;neuve=null}
  complet(serie,O.presse===image)
  if(O.route&&!neuve){let libre=!tires;const dx=cible.x-a.x,dy=cible.y,dz=cible.z-a.z;for(let d=4;d<=72;d+=6){const p=O.route(d);if(!p)break;V9b.set(p.x+dx,dy,p.z+dz);const a9=Math.round(V9b.dot(serie.X)/pas)-D/2,b9=Math.round(V9b.dot(serie.Y)/pas)-D/2;for(let j=floor(b9/c);j*c<b9+D;j++)for(let i=floor(a9/c);i*c<a9+D;i++){const k=serie.m.get(cle(i,j));if(k?.frais)k.vu=image;else if(libre){libre=false;const q=tirer(serie,i,j,floor(a9/c)+1,floor(b9/c)+1);if(q)q.vu=image}}}}
  else if(!tires&&!neuve)fenetre(serie,(a9,b9,i0,j0)=>{const vx=a.x-a.prevX,vz=a.z-a.prevZ,su=(vx*serie.X.x+vz*serie.X.z)*90/pas,sv=(vx*serie.Y.x+vz*serie.Y.z)*90/pas,mu=(a9+D/2+su)/c,mv=(b9+D/2+sv)/c;let best=null,B=2.1;for(let j=j0-1;j<=j0+3;j++)for(let i=i0-1;i<=i0+3;i++){const k=serie.m.get(cle(i,j));if(k&&k.frais)continue;const d=hypot(i+.5-mu,j+.5-mv);if(d<B){B=d;best=[i,j]}}if(best)tirer(serie,best[0],best[1],i0+1,j0+1)})
  fenetre(serie,(a9,b9,i0,j0)=>{
   const C9=ombre.camera,w=cible.dot(serie.W)+loin,portee9=C9.far-C9.near,T9=oeilT.far-oeilT.near;C9.position.set(0,0,0).addScaledVector(serie.X,(a9+D/2)*pas).addScaledVector(serie.Y,(b9+D/2)*pas).addScaledVector(serie.W,w);C9.quaternion.copy(serie.q);C9.updateMatrixWorld()
   u.coin.value.set(a9,b9);u.base.value.set(i0,j0);u.ech.value=T9/portee9
   for(let j=0;j<3;j++)for(let i=0;i<3;i++){const k=serie.m.get(cle(i0+i,j0+j)),q=u.cases.value[j*3+i];if(k&&k.frais!==undefined&&k.w)q.set(k.place%LX*N,floor(k.place/LX)*N,(w-k.w+oeilT.near-C9.near)/portee9,1);else q.set(0,0,0,0)}})
  const L=faux.children;L.length=1;for(const o of tas14.plate?tas14.enfants:world.children)if(o!==land&&o.visible&&!o.isLight&&(o!==b.root||b.enVille)){
   if(!tas14.plate){L.push(o);continue}
   if(o.isGroup&&hypot(o.position.x-X,o.position.z-Z)>19)continue
   for(const {o:m} of tas14.mailles(o))if(m.isMesh&&m.castShadow&&tas14.montre(m,o))L.push(ombrer(m,fins14.ombre(m)))}
  for(const o of O.vifs)if(o.castShadow&&vivant(o,X,Z))L.push(alleger14(o))
  for(const p of mobiles)L.push(p)
  tient=true;try{rendre.call(S,lampes,faux,camera9)}finally{tient=false}
 }
 let repetee=false,hote=null;O.avance=()=>{
  if(!O.on||S.type===T.VSMShadowMap||gl.isContextLost()||!aisance.jouer)return false
  if(!O.fixes.length||O.arecenser){O.arecenser=false;O.recenser();return true}
  let reste=false;hote=()=>{reste=avancer()};try{aisance.jouer(pose,true)}finally{hote=null}return reste}
 const avancer=()=>{
  image++;preparer(min(1024,ombre14.taille));sol.updateWorldMatrix(true,false);sol.target.updateWorldMatrix(true,false);cible.setFromMatrixPosition(sol.target.matrixWorld);W.setFromMatrixPosition(sol.matrixWorld).sub(cible).normalize()
  if(serie&&1-serie.W.dot(W)>3e-4)vider();if(!serie)serie=nouvelle(W)
  const a9=Math.round(cible.dot(serie.X)/pas),b9=Math.round(cible.dot(serie.Y)/pas),i0=floor((a9-D/2)/N),j0=floor((b9-D/2)/N);let best=null,B=1e9
  for(let j=j0;j<=j0+2;j++)for(let i=i0;i<=i0+2;i++){if(i*N>=a9+D/2||j*N>=b9+D/2)continue;const k=serie.m.get(cle(i,j));if(k){k.vu=image;if(k.frais)continue}const d=hypot((i+.5)*N-a9,(j+.5)*N-b9);if(d<B){B=d;best=[i,j]}}
  if(best){tirer(serie,best[0],best[1],i0+1,j0+1);return true}
  if(repetee)return false
  repetee=true;changer(true);try{O.dessiner([sol],camera)}finally{changer(false)}return true}
 const regler=ombre14.regler;let sienne=0;ombre14.regler=n=>{if(!sienne){regler(n);return}sienne=n;regler(min(1024,n))}
 const changer=chezNous=>{if(chezNous===!!sienne)return;const n=ombre14.taille;if(chezNous){sienne=n;if(n>1024)regler(1024)}else{const q=sienne;sienne=0;if(q!==n)regler(q)}}
 const confier=()=>{if(nettete.on&&!gl.isContextLost()){gl.flush();O.confiees=(O.confiees||0)+1}}
 S.render=function(lampes,s,c){
  if(hote){const f=hote;hote=null;f();return}
  if(O.on&&s===world&&c===camera&&roam.active&&!roomNow&&town.visible&&lampes.length===1&&lampes[0]===sol&&(S.autoUpdate||S.needsUpdate)&&S.type!==T.VSMShadowMap){changer(true);O.dessiner(lampes,c);confier();return}
  if(s===world&&c===camera&&(S.autoUpdate||S.needsUpdate)){changer(false);const peindre=()=>rendre.call(this,lampes,s,c),cour=()=>typeof etalsArene==='object'?etalsArene.ombre(peindre):peindre();if(typeof formesduel==='object')formesduel.ombre(cour);else cour();confier();return}
  return rendre.call(this,lampes,s,c)}
 aisance.figurants?.push(pose)
 listeners.push((nom,e)=>{if(nom==='tas'){O.fixes=O.fixes.filter(r=>!tas14.tient(r.o));return}
  if(nom==='town'){O.arecenser=true;O.gens=null}else if(nom==='fete'||nom==='meuble'||nom==='temps')O.arecenser=true})
 C.addEventListener?.('webglcontextrestored',()=>{atlas=null;u.atlas.value=null;abri.map?.dispose();abri.map=null;vider()})
}
//@@ arrondisseur.js
'use strict'
const arrondisseur9=(()=>{const COIN=.26,DROIT=.80,BOMBE=.12,ENCRE=8
 const faire=function*(d9){

  const {min,max,hypot}=Math,{I,nI,A}=d9
  const P=A.position.array,N=A.normal.array,D9=A.dye?.array,Np=A.normal.normalized?1/127:1,n=A.position.array.length/3,W=new Int32Array(n);let w=0
  {const m=new Map(),q=v=>Math.round(v*8192)+65536;for(let i=0;i<n;i++){const k=(q(P[i*3])*131072+q(P[i*3+1]))*131072+q(P[i*3+2]);let r=m.get(k);if(r===undefined)m.set(k,r=w++);W[i]=r;if(i%3000===2999)yield}}
  const E=new Map(),G=new Map(),T=new Int32Array(nI),ea=[],eb=[],eg=[],en=[],gc=[];
  for(let i=0;i<nI;i+=3){for(let j=0;j<3;j++){const a=I[i+j],b=I[i+(j+1)%3],x=min(a,b),y=max(a,b),k=x*n+y;let e=E.get(k);if(e===undefined){E.set(k,e=ea.length);const wa=W[a],wb=W[b],s=wa<wb;ea.push(s?a:b);eb.push(s?b:a);en.push(0);const K=min(wa,wb)*w+max(wa,wb);let r=G.get(K);if(r===undefined){G.set(K,r=gc.length);gc.push([e])}else gc[r].push(e);eg.push(r)}en[e]++;T[i+j]=e}if(i%6000===5997)yield}
  const nG=gc.length,vive=new Uint8Array(nG),T0=new Int32Array(w).fill(-1),Tn=[],Tv=[],Cn=new Uint8Array(w),mx=new Float32Array(nG*3),ou=new Int32Array(w);for(let i=0;i<n;i++)ou[W[i]]=i
  let fond=null;if(D9){const pere=new Int32Array(w).map((_,i)=>i),f=i=>{while(pere[i]!==i)i=pere[i]=pere[pere[i]];return i};let la=false;for(let i=0;i<nI;i+=3)if(D9[I[i]*3]===ENCRE){la=true;const a=f(W[I[i]]);pere[f(W[I[i+1]])]=a;pere[f(W[I[i+2]])]=a}
   if(la){const aire=new Map();for(let i=0;i<nI;i+=3){if(D9[I[i]*3]!==ENCRE)continue;const a=I[i]*3,b=I[i+1]*3,c=I[i+2]*3,ux=P[b]-P[a],uy=P[b+1]-P[a+1],uz=P[b+2]-P[a+2],vx=P[c]-P[a],vy=P[c+1]-P[a+1],vz=P[c+2]-P[a+2],k=f(W[I[i]]),q=aire.get(k)||[0,0];q[0]+=hypot(uy*vz-uz*vy,uz*vx-ux*vz,ux*vy-uy*vx)/2;q[1]++;aire.set(k,q)}fond=new Uint8Array(w);for(let i=0;i<w;i++){const q=aire.get(f(i));if(q&&q[1]<900*q[0])fond[i]=1}yield}}
  const cote=(e,o)=>{const a=ea[e]*3,b=eb[e]*3;o[0]=(N[a]+N[b])*Np;o[1]=(N[a+1]+N[b+1])*Np;o[2]=(N[a+2]+N[b+2])*Np;const l=hypot(o[0],o[1],o[2])||1;o[0]/=l;o[1]/=l;o[2]/=l;return o},n1=[0,0,0],n2=[0,0,0]
  for(let r=0;r<nG;r++){if(r%3000===2999)yield;const L=gc[r],e0=L[0],a=ea[e0]*3,b=eb[e0]*3,dx=P[b]-P[a],dy=P[b+1]-P[a+1],dz=P[b+2]-P[a+2],l=hypot(dx,dy,dz);mx[r*3]=(P[a]+P[b])/2;mx[r*3+1]=(P[a+1]+P[b+1])/2;mx[r*3+2]=(P[a+2]+P[b+2])/2
   let lisse=false;for(const e of L)if(en[e]>1){lisse=true;break}
   if(!lisse&&L.length>1)for(let i=0;i<L.length&&!lisse;i++){cote(L[i],n1);for(let j=i+1;j<L.length;j++){cote(L[j],n2);if(n1[0]*n2[0]+n1[1]*n2[1]+n1[2]*n2[2]>.90){lisse=true;break}}}
   if(fond&&D9[ea[e0]*3]===ENCRE&&fond[W[ea[e0]]])continue
   if(l>1e-6&&lisse){let X=0,Y=0,H=0,c=0;for(const e of L){const p=ea[e]*3,q=eb[e]*3,w0=(dx*N[p]+dy*N[p+1]+dz*N[p+2])*Np*Np,w1=-(dx*N[q]+dy*N[q+1]+dz*N[q+2])*Np*Np;X-=w0*N[p]+w1*N[q];Y-=w0*N[p+1]+w1*N[q+1];H-=w0*N[p+2]+w1*N[q+2];c++}
    const k=1/(8*c);X*=k;Y*=k;H*=k;const d=hypot(X,Y,H),z=d>BOMBE*l?BOMBE*l/d:1;mx[r*3]+=X*z;mx[r*3+1]+=Y*z;mx[r*3+2]+=H*z}
   else if(l>1e-6){vive[r]=1;const wa=W[ea[e0]],wb=W[eb[e0]];for(const [u,v] of [[wa,wb],[wb,wa]]){Tn.push(T0[u]);Tv.push(v);T0[u]=Tn.length-1;if(Cn[u]<200)Cn[u]++}}}
  const tan=(u,v,o)=>{const p=ou[u]*3,q=ou[v]*3;let x=P[q]-P[p],y=P[q+1]-P[p+1],z=P[q+2]-P[p+2];const l=hypot(x,y,z)||1;x/=l;y/=l;z/=l;o[0]=x;o[1]=y;o[2]=z;if(Cn[u]<2)return o;let c=Cn[u]===2?COIN:DROIT,X=0,Y=0,H=0,m=0
   for(let k=T0[u];k>=0;k=Tn[k]){if(Tv[k]===v)continue;const t=ou[Tv[k]]*3,a=P[p]-P[t],b=P[p+1]-P[t+1],d=P[p+2]-P[t+2],n=hypot(a,b,d)||1,e=(x*a+y*b+z*d)/n;if(e>c){c=e;X=a/n;Y=b/n;H=d/n;m=n}}if(!m)return o
   x=x*m+X*l;y=y*m+Y*l;z=z*m+H*l;const k=hypot(x,y,z)||1;o[0]=x/k;o[1]=y/k;o[2]=z/k;return o}
  for(let r=0;r<nG;r++){if(!vive[r])continue;const e=gc[r][0],u=W[ea[e]],v=W[eb[e]],a=ou[u]*3,b=ou[v]*3,l=hypot(P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2])/8;tan(u,v,n1);tan(v,u,n2);let X=(n1[0]+n2[0])*l,Y=(n1[1]+n2[1])*l,H=(n1[2]+n2[2])*l;const d=hypot(X,Y,H),z=d>BOMBE*l*8?BOMBE*l*8/d:1;mx[r*3]+=X*z;mx[r*3+1]+=Y*z;mx[r*3+2]+=H*z;if(r%3000===2999)yield}
  const nE=ea.length,n9=n+nE,F={attributes:{}}
  for(const k in A){const B=A[k],s=B.itemSize,S=B.array,D=new S.constructor(n9*s);D.set(S.subarray(0,n*s));const entier=!(S instanceof Float32Array);F.attributes[k]={array:D,itemSize:s,normalized:B.normalized};if(k==='skinIndex'||k==='skinWeight')continue
   for(let e=0;e<nE;e++){const a=ea[e],b=eb[e],o=(n+e)*s
    if(k==='position'){const r=eg[e]*3;D[o]=mx[r];D[o+1]=mx[r+1];D[o+2]=mx[r+2]}
    else if(k==='normal'){const X=S[a*3]+S[b*3],Y=S[a*3+1]+S[b*3+1],H=S[a*3+2]+S[b*3+2],f=(entier?127:1)/(hypot(X,Y,H)||1);D[o]=X*f;D[o+1]=Y*f;D[o+2]=H*f}
    else for(let c=0;c<s;c++){const x=S[a*s+c],y=S[b*s+c];D[o+c]=x===y||k==='dye'&&c===0?x:entier?Math.round((x+y)/2):(x+y)/2}
    if(e%6000===5999)yield}}
  if(A.skinIndex&&A.skinWeight){const si=A.skinIndex.array,sw=A.skinWeight.array,di=F.attributes.skinIndex.array,dw=F.attributes.skinWeight.array,L=[];for(let e=0;e<nE;e++){const a=ea[e]*4,b=eb[e]*4,o=(n+e)*4;let pareil=true;for(let c=0;c<4;c++)if(si[a+c]!==si[b+c]||sw[a+c]!==sw[b+c]){pareil=false;break}
    if(pareil){for(let c=0;c<4;c++){di[o+c]=si[a+c];dw[o+c]=sw[a+c]}continue}
    L.length=0;for(const q of [a,b])for(let c=0;c<4;c++){const p=sw[q+c];if(!p)continue;const x=L.find(x=>x[0]===si[q+c]);if(x)x[1]+=p;else L.push([si[q+c],p])}L.sort((x,y)=>y[1]-x[1]);L.length=min(L.length,4);const t9=L.reduce((x,y)=>x+y[1],0)||1,un=sw instanceof Float32Array?1:255;for(let c=0;c<4;c++){di[o+c]=L[c]?L[c][0]:0;dw[o+c]=L[c]?L[c][1]/t9*un:0}}yield}
  else if(A.skinIndex){const si=A.skinIndex.array,s=A.skinIndex.itemSize,di=F.attributes.skinIndex.array;for(let e=0;e<nE;e++)for(let c=0;c<s;c++)di[(n+e)*s+c]=si[ea[e]*s+c]}
  const J=new (n9>65535?Uint32Array:Uint16Array)(nI*4);for(let i=0;i<nI;i+=3){const a=I[i],b=I[i+1],c=I[i+2],x=n+T[i],y=n+T[i+1],z=n+T[i+2],o=i*4;J[o]=a;J[o+1]=x;J[o+2]=z;J[o+3]=x;J[o+4]=b;J[o+5]=y;J[o+6]=z;J[o+7]=y;J[o+8]=c;J[o+9]=x;J[o+10]=y;J[o+11]=z}
  F.index=J;return F}
 return {faire}})()
if(typeof importScripts==='function'&&typeof document==='undefined')onmessage=e=>{const d=e.data;try{const k=arrondisseur9.faire(d);let r;while(!(r=k.next()).done);const F=r.value;if(F)postMessage({id:d.id,F},[...Object.values(F.attributes).map(q=>q.array.buffer),F.index.buffer]);else postMessage({id:d.id,F:null})}catch(x){postMessage({id:d.id,F:null,mot:String(x?.message||x)})}}
//@@ arrondi.js
'use strict'
const arrondi={on:true,faites:0,file:[],fines:new Map()}
{
 const Z=arrondi,FINES=Z.fines,PAR=new WeakMap(),VAR=new WeakMap()
 const nombres=(g,sans)=>{const A=g.attributes,nT=min(g.index.count,g.drawRange.count);if(!A.normal||A.position.itemSize!==3||A.position.isInterleavedBufferAttribute)return null;const D={};for(const k in A)if(!sans||k!=='skinIndex'&&k!=='skinWeight')D[k]={array:A[k].array,itemSize:A[k].itemSize,normalized:A[k].normalized};return {I:g.index.array,nI:nT-nT%3,A:D}}
 const monter=(g,d)=>{const F=new T_BufferGeometry();for(const k in d.attributes){const q=d.attributes[k];F.setAttribute(k,new T_BufferAttribute(q.array,q.itemSize,q.normalized))}
  F.setIndex(new T_BufferAttribute(d.index,1));for(const q of g.groups)F.addGroup(q.start*4,q.count*4,q.materialIndex);F.boundingSphere=g.boundingSphere?.clone()||null;if(F.boundingSphere)F.boundingSphere.radius*=1.02;F.name=g.name;Object.assign(F.userData,g.userData,{arrondi:true});return F}
 Z.faire=function*(g,sans){const d=nombres(g,sans),F=d&&(yield* arrondisseur9.faire(d));return F?monter(g,F):null}
 const fil=Z.fil={w:null,sait:typeof Worker==='function'&&typeof document!=='undefined'&&!!document.baseURI&&!R.software,attente:new Map(),n:0,vu:0,rendues:0}
 const rater=()=>{fil.sait=false;fil.w?.terminate?.();fil.w=null;for(const o of fil.attente.values())o.fini=o.rate=true;fil.attente.clear()}
 const confier=(g,sans)=>{if(!fil.sait)return null;const d=nombres(g,sans),o={g,i:g.index,iv:g.index.version,fini:!d,F:null,rate:false};if(!d)return o
  try{if(!fil.w){const w=fil.w=new Worker('arrondisseur.js?v=cc13cc61a8');w.onerror=rater;w.onmessage=e=>{const {id,F}=e.data,q=fil.attente.get(id);fil.attente.delete(id);fil.vu=performance.now();if(q){q.F=F;q.fini=true;fil.rendues++}}}
   d.I=d.I.slice(0,d.nI);for(const k in d.A)d.A[k].array=d.A[k].array.slice();d.id=++fil.n;fil.attente.set(d.id,o);fil.vu=performance.now();fil.w.postMessage(d,[d.I.buffer,...Object.values(d.A).map(q=>q.array.buffer)]);later(()=>{if(fil.attente.get(d.id)===o)rater()},12e3);return o}catch(e){rater();return null}}
 const recevoir=o=>o.F&&o.g.index===o.i&&o.g.index.version===o.iv?monter(o.g,o.F):null
 listeners.push(name=>{if(name==='draw'&&fil.w&&!fil.attente.size&&performance.now()-fil.vu>2e4){fil.w.terminate?.();fil.w=null}})
 const T_BufferGeometry=THREE.BufferGeometry,T_BufferAttribute=THREE.BufferAttribute
 const intacts=new Set(['lion','crane']),laisses=new WeakSet(),porte=g=>g.attributes.dye||g.attributes.fil&&g.index?.count<=3e4
 Z.inscrire=(calme=()=>true)=>{if(!Z.on||!layered||fineness<=.6)return;const portees=new Set();for(const p of fighters)p.root.traverse(o=>{if(o.isMesh){portees.add(o.geometry);portees.add(o.geometry.attributes.position)}});Z.purger(portees);Z.libres.length=0;for(const p of fighters){const h=intacts.has(p.look?.heaume)?p.worn?.heaume?.m:null;if(h)laisses.add(h.geometry);const armes=new Set(Object.values(p.weapons||{}).flatMap(w=>w?.children||[]));p.root.traverseVisible(o=>{if(!o.isMesh||o===h||armes.has(o)||o.isInstancedMesh||Array.isArray(o.material))return;const g=o.geometry;if(!g.index||g.index.count<240||g.index.count>1.2e5||!porte(g)||Z.de(g)||Z.file.some(e=>e[0]===g))return;Z.file.push([g,o.material,o.isSkinnedMesh?o:null])})}
  if(Z.file.length&&!Z.enCours){Z.enCours=true;etaler(travail(calme),'arrondi')}}
 function* travail(calme){try{while(Z.file.length){const [g,mat,os]=Z.file.shift();if(Z.de(g))continue;let F=null;while(!calme())yield 'attend'
   const o=confier(g,!os);if(o){while(!o.fini)yield 'attend';F=recevoir(o)}
   if(!o||o.rate){const it=Z.faire(g,!os);let r;for(;;){while(!calme())yield 'attend';r=it.next();if(r.done)break;yield}F=r.value}
   if(F){Z.garder(g,F);aisance?.envoyer?.(new THREE.Mesh(F,mat))}yield}}finally{Z.enCours=false}}
 Z.garder=(g,F)=>{FINES.set(g,F);const p=g.attributes.position,B=PAR.get(p)||[];B.push({g,F});PAR.set(p,B);Z.faites++;return F}
 Z.purger=portees=>{for(const [g,F] of FINES)if(!portees.has(g)&&!portees.has(g.attributes.position)){F.dispose();FINES.delete(g);PAR.delete(g.attributes.position)}}
 Z.libres=[];Z.vifs=[];let film=null,prochain=0,enMain=null;const enRoute=[]
 const bon=o=>{if(!o.isMesh||o.isInstancedMesh||Array.isArray(o.material))return false;const g=o.geometry,n=g.index?.count;return n>=240&&n<=1.2e5&&!!porte(g)&&!!g.attributes.normal&&!laisses.has(g)&&!(typeof formesduel==='object'&&formesduel.fine?.(g))},noter=o=>{const g=o.geometry;if(enMain?.g!==g&&!enRoute.some(e=>e.g===g)&&!Z.vifs.some(e=>e[0]===g)&&!Z.de(g))Z.vifs.push([g,o.material,o.isSkinnedMesh])}
 Z.eparpiller=()=>{const miens=new Set();for(const p of fighters){const armes=new Set(Object.values(p.weapons||{}).flatMap(w=>w?.children||[]));p.root.traverseVisible(o=>{miens.add(o);if(!armes.has(o)&&bon(o))noter(o)})}world.traverseVisible(o=>{if(miens.has(o)||Z.libres.includes(o)||!bon(o))return;Z.libres.push(o);noter(o)})}
 const ranger=(g,mat,F)=>{if(F){Z.garder(g,F);aisance?.envoyer?.(new THREE.Mesh(F,mat))}else laisses.add(g)}
 Z.avancer=ms=>{
  if(fil.sait||enRoute.length){for(let i=enRoute.length-1;i>=0;i--){const e=enRoute[i];if(!e.o.fini)continue;enRoute.splice(i,1);if(e.o.rate)Z.vifs.unshift([e.g,e.mat,!e.sans]);else ranger(e.g,e.mat,recevoir(e.o))}
   if(enRoute.length<2&&Z.vifs.length){const [g,mat,os]=Z.vifs.shift();if(!Z.de(g)){const o=confier(g,!os);if(o)enRoute.push({g,mat,sans:!os,o});else Z.vifs.unshift([g,mat,os])}}if(fil.sait)return}
  const h=performance.now();while(enMain||Z.vifs.length){if(!enMain){const [g,mat,os]=Z.vifs.shift();if(Z.de(g))continue;enMain={g,mat,it:Z.faire(g,!os)}}const r=enMain.it.next();if(r.done){ranger(enMain.g,enMain.mat,r.value);enMain=null}if(performance.now()-h>ms)return}}
 listeners.push(name=>{if(name!=='draw'||!Z.on||!layered||fineness<=.6)return;const S=typeof fatal==='object'?fatal.S:null,E=!S&&typeof epilogue==='object'?epilogue.en:null,F=S||E;if(F!==film){film=F;prochain=.30;Z.vifs.length=enRoute.length=0;enMain=null;if(S)for(const p of [S.q,S.p]){const g=p.crin&&!p.crin.film&&p.crin.pres;if(g&&porte(g)&&g.attributes.normal&&!Z.de(g))Z.vifs.push([g,p.crin.m,false])}}if(!F)return;const u=S?S.u:E.X+.30;if(u<.30){if(S&&u<0&&(Z.vifs.length||enRoute.length||enMain))Z.avancer(2);return}if(u>=prochain){prochain=u+.5;Z.eparpiller()}else Z.avancer(2)})
 const dedans=(b,g,c)=>{const X=b.g.index.array,Y=g.index.array,n=b.g.index.count,L=[];let j=0;for(let i=0;i<n&&j<c;i+=3)if(X[i]===Y[j]&&X[i+1]===Y[j+1]&&X[i+2]===Y[j+2]){L.push(i*4);j+=3}else if(!L.length&&i>n*.6)return null;return j<c?null:L}
 Z.de=g=>{if(!Z.on)return null;const F=FINES.get(g);if(F)return F;const B=PAR.get(g.attributes.position);if(!B||!g.index)return null;const c=min(g.index.count,g.drawRange.count);let v=VAR.get(g);if(v&&v.i===g.index&&v.iv===g.index.version&&v.c===c&&v.n===B.length)return v.F
  if(!v)VAR.set(g,v={H:null});v.i=g.index;v.iv=g.index.version;v.c=c;v.n=B.length;v.F=null
  for(const b of B){const L=dedans(b,g,c);if(!L)continue;const J=b.F.index.array;if(!v.H||v.b!==b){v.H?.dispose();const H=v.H=new T_BufferGeometry();v.b=b;for(const k in b.F.attributes)H.setAttribute(k,b.F.attributes[k]);H.setIndex(new T_BufferAttribute(new J.constructor(J.length),1));H.boundingSphere=b.F.boundingSphere}
   const D=v.H.index.array;let o=0;for(const i of L)for(let q=0;q<12;q++)D[o++]=J[i+q];v.H.setDrawRange(0,o);v.H.index.needsUpdate=true;return v.F=v.H}
  return null}
}
//@@ formes-duel.js
'use strict'
const formesduel={on:true,ecarts:[.0045,.011],lots:new WeakMap(),file:[],faites:0,gagne:[0,0],prendre:g=>g,ombre:f=>f(),inscrire(){},fine:()=>null}
if(layered&&fins14.outils){
 const O=formesduel,F=fins14,{tenable,traitsDe,os14,variante}=F.outils,MINI=F.mini*3
 const vaut=(f,g)=>f&&f.L&&f.i===g.index&&f.iv===g.index.version
 O.prendre=(g,e)=>{let f=F.lots.get(g),E=F.ecarts;if(!vaut(f,g)){f=O.lots.get(g);E=O.ecarts;if(!vaut(f,g))return g}let v=g;for(let i=0;i<E.length;i++)if(f.L[i]&&E[i]<=e)v=f.L[i];return v}
 const calme=()=>!coulisses.pret||paused||!!stage||!!veiled||typeof peintre12==='object'&&!!peintre12.actif
 function* tailler(){try{while(O.file.length){const g=O.file.shift(),f=O.lots.get(g);if(!f||!g.attributes.position||f.i!==g.index)continue
   const it=degrossir14(g,O.ecarts.map(e=>[60,e]),{traits:traitsDe(g),autre:os14(g)});let r;for(;;){while(!calme())yield 'attend';r=it.next();if(r.done)break;yield}
   let n=g.index.count;f.L=r.value.map(I=>{if(I.length>n*.86)return null;n=I.length;return variante(g,I)});O.faites++;yield}}finally{O.enCours=false}}
 const voir=(o,f)=>{if(!o.visible)return;const g=o.geometry;if(o.isMesh&&!o.isInstancedMesh&&g.index&&g.index.count>=MINI)f(o,g);const C9=o.children;for(let i=0;i<C9.length;i++)voir(C9[i],f)}
 O.inscrire=()=>{for(const p of fighters)voir(p.root,(o,g)=>{if(O.lots.has(g)||vaut(F.lots.get(g),g)||!tenable(g))return;O.lots.set(g,{g,i:g.index,iv:g.index.version,L:null});O.file.push(g)});if(O.file.length&&!O.enCours){O.enCours=true;etaler(tailler(),'formes du duel')}if(typeof arrondi==='object')arrondi.inscrire(calme)}
 let attendre=0;listeners.push(nom=>{if(nom==='round')attendre=3;else if(nom==='draw'&&attendre&&!roam.active&&!--attendre)O.inscrire()})
 const ciselees=new Map(),fine30=new WeakMap();O.fine=g=>fine30.get(g)||null;O.ciselees=ciselees
 const oisif30=()=>paused||!!veiled||ended&&!stage;O.armer=function*(liste,matiere){for(const [type,facon] of liste){if(!forges9[type])continue;if(!oisif30())return
   const cle='arme'+type+(facon?'-'+facon:''),g=stock(cle,()=>forgeWeapon(type,facon));yield;if(fine30.has(g))continue
   const it=forger13(type,facon);let r;for(;;){while(!paused&&ended&&aisance.regarde?.())yield 'attend';if(!oisif30())return;r=it.next();if(r.done)break;yield}
   const G=r.value;fine30.set(g,G);ciselees.set(cle,[g,G]);aisance.envoyer?.(new T.Mesh(G,matiere));yield
   for(const [k,[g0,G0]] of ciselees){if(ciselees.size<7)break;if(fighters.some(p=>p.weapons?.[p.weapon]?.children[0]?.geometry===g0))continue;ciselees.delete(k);fine30.delete(g0);G0.dispose()}}}
 const L=[];let n9=0
 const nez=O.nez=(o,g,x,y,z,point)=>{if(!g.attributes.fil||g.index.count<3e4)return true;const e=o.matrixWorld.elements;return hypot(e[12]-x,e[13]-y,e[14]-z)*point<.0015}
 const milieu=V(),poser=()=>{n9=0;const point=2*Math.tan((camera.fov||49)*PI/360)/max(400,R.domElement?.height||0),chez=!!roam.active,x=camera.position.x,y=camera.position.y,z=camera.position.z;let g0=0,g1=0
  for(const p of fighters){if(chez&&p!==a)continue;const reel=hypot(p.root.position.x-x,p.root.position.y+.9-y,p.root.position.z-z)-1.1,D=chez?0:reel,fin9=typeof arrondi==='object'&&(typeof pace!=='object'||pace.leger<2),pres=fin9&&reel*point<.0013;const un=(o,g)=>{let v=g;const G=fine30.get(g);if(G){const e=o.matrixWorld.elements;if((hypot(e[12]-x,e[13]-y,e[14]-z)-.8)*point<.0017)v=G}
   if(pres&&v===g&&nez(o,g,x,y,z,point)){const F9=arrondi.de(g);if(F9&&!(o.isSkinnedMesh&&!F9.attributes.skinIndex))v=F9}
   if(v===g){v=D>2.4?O.prendre(g,D*point*(o.userData.court29?1.42:1.3)):g;o.userData.court29=v!==g}const w=L[n9]||(L[n9]=[null,null,null]);w[0]=o;w[1]=g;w[2]=v;n9++;if(v!==g){o.geometry=v;g0+=g.index.count-v.index.count}};voir(p.root,un);if(p.sword?.parent===world)voir(p.sword,un)}O.gagne[0]=g0/3
  if(typeof arrondi==='object'&&(typeof pace!=='object'||pace.leger<2))for(const o of arrondi.libres){if(!o.visible||!o.parent||o.userData.quoi==='revers'||o.userData.poil&&o.parent.userData.large)continue;
   const e=o.matrixWorld.elements;if((hypot(e[12]-x,e[13]-y,e[14]-z)-1.1)*point>.0013)continue;const g=o.geometry;if(!nez(o,g,x,y,z,point))continue;const F9=arrondi.de(g);if(!F9||o.isSkinnedMesh&&!F9.attributes.skinIndex)continue;const w=L[n9]||(L[n9]=[null,null,null]);w[0]=o;w[1]=g;w[2]=F9;n9++;o.geometry=F9}}
 const rendreV=()=>{for(let i=0;i<n9;i++){const w=L[i];w[0].geometry=w[1];w[0]=w[1]=w[2]=null}n9=0}
 O.avec=f=>{poser();try{return f()}finally{rendreV()}};O.sombre=o=>{for(let i=0;i<n9;i++)if(L[i][0]===o)return O.prendre(L[i][1],.0111);return o.geometry}
 O.ombre=f=>{if(!n9)return f();let g1=0;for(let i=0;i<n9;i++){const [o,g]=L[i];if(o.castShadow){const v=O.prendre(g,.0111);o.geometry=v;if(v!==g)g1+=g.index.count-v.index.count}}O.gagne[1]=g1/3;try{return f()}finally{for(let i=0;i<n9;i++)L[i][0].geometry=L[i][2]}}
 const dessine=R.render;R.render=function(s,c){if(s!==world||c!==camera||!O.on||roam.active&&!roomNow)return dessine.apply(this,arguments);poser();try{return dessine.apply(this,arguments)}finally{rendreV()}}
}
//@@ trousseau.js
'use strict'
const refaites15=new Set(['pont2','gradins']),refaite15=r=>!!r&&refaites15.has(r.k==='chez'?r.foyer:r.k)
const peau15=(w,d,e,creux=.16,carre=5)=>{const f=(a,b)=>{const q=hypot(a,b),h=(max(0,1-abs(a)**carre)*max(0,1-abs(b)**carre))**.42,r=.020*sin(atan2(b,a)*4)**2*q*q*(1-q*.5);return [a*w/2*(1-.05*(1-b*b)),e*.42+e*.58*h*(1-creux*Math.exp(-(a*a+b*b)*3.2))+r*e,b*d/2*(1-.05*(1-a*a))]};return (a,b)=>{const h=.02,p=f(a,b);return {p,n:v13.un(v13.croix(v13.moins(f(a,b+h),f(a,b-h)),v13.moins(f(a+h,b),f(a-h,b))))}}}
const plat15=(x,y,z,s,ry=0)=>{const c=cos(ry),q=sin(ry);return (a,b)=>({p:[x+(c*a+q*b)*s,y,z+(-q*a+c*b)*s],n:[0,1,0]})}
const mur15=(x,y,z,s)=>(a,b)=>({p:[x+a*s,y+b*s,z],n:[0,0,-1]})
let brode15=g9.etoffe
const marque15=(l,fn)=>{const a=brode15;brode15=l;try{fn()}finally{brode15=a}}
const tache15=(M,L,p,c,{l=brode15,k=1,o=null,dz=.0028}={})=>{const n=L.length,q=o||[L.reduce((s,v)=>s+v[0],0)/n,L.reduce((s,v)=>s+v[1],0)/n],m=M.n,v=(a,b,k)=>{const {p:P,n:N}=p(a,b);M.vert(...v13.plus(P,N,dz),...N,a*.2,b*.2,l,0,0,k)};M.color(c);v(q[0],q[1],k*1.08);for(const [a,b] of L)v(a,b,k*.92);for(let i=0;i<n;i++)facette13(M,m,m+1+i,m+1+(i+1)%n)}
const fil15=(M,L,p,w,c,{l=brode15,o=0,dz=.0034}={})=>{const R9=L.map(q=>p(q[0],q[1]));galon13(M,R9.map(r=>r.p),w,R9.map(r=>r.n),c,l,{o,dz})}
const tour15=(n,r,x=0,y=0,h=0)=>Array.from({length:n+1},(_,i)=>[x+sin(h+i*tau/n)*r,y+cos(h+i*tau/n)*r])
const ourlet15=(M,p,r,w,c,o=0,n=4)=>{const L=[],K=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++)for(let j=0;j<n;j++)L.push([mix(K[i][0],K[(i+1)%4][0],j/n)*r,mix(K[i][1],K[(i+1)%4][1],j/n)*r]);L.push(L[0]);fil15(M,L,p,w,c,{o})}
const folle15=(M,p,x,y,h,L,W,c)=>{const s=sin(h),k=cos(h),q=(u,v)=>[x+s*u+k*v,y+k*u-s*v];tache15(M,[q(0,0),q(L*.45,W),q(L,0),q(L*.45,-W)],p,c)}
const motifs15={
 rose(M,p,c,c2,s=1){for(const h of [.55,2.65,4.72]){folle15(M,p,sin(h)*.46*s,cos(h)*.46*s,h+.35,.36*s,.10*s,0x5f8a4a);folle15(M,p,sin(h)*.46*s,cos(h)*.46*s,h-.45,.30*s,.09*s,0x79a35c)}for(let i=0;i<6;i++){const h=i*tau/6,q=(u,r)=>[sin(h+u)*r*s,cos(h+u)*r*s];tache15(M,[q(0,.08),q(-.46,.32),q(-.34,.54),q(0,.60),q(.34,.54),q(.46,.32)],p,i%2?c:mixColor(c,0xffffff,.22),{dz:.0036})}tache15(M,rond13(0,0,.17*s,8),p,c2,{dz:.0050})},
 etoile(M,p,c,c2,s=1){for(const [P,q] of etoile13(.70*s,c,mixColor(c,0,.28),{n:8,r2:.42}))tache15(M,P,p,q,{o:P[0]});tache15(M,rond13(0,0,.13*s,7),p,c2,{dz:.0045});for(let i=0;i<8;i++){const h=(i+.5)*tau/8;tache15(M,rond13(sin(h)*.62*s,cos(h)*.62*s,.055*s,5),p,c2)}},
 coeur(M,p,c,c2,s=1){const L=Array.from({length:14},(_,i)=>{const h=i*tau/14;return [sin(h)**3*.52*s,(.45*cos(h)-.18*cos(2*h)-.07*cos(3*h)-.03*cos(4*h)+.02)*s]});tache15(M,L,p,c,{o:[0,.06*s]});for(const q of [-1,1]){folle15(M,p,q*.10*s,-.50*s,q*1.15,.46*s,.09*s,0x5f8a4a);folle15(M,p,q*.62*s,-.10*s,q*.35,.40*s,.08*s,0x79a35c)}tache15(M,rond13(0,.10*s,.10*s,6),p,c2,{dz:.0045})},
 pont(M,p,c,c2,s=1){const q=L=>L.map(([a,b])=>[a*s,b*s]),arc=[];for(let i=0;i<=8;i++){const h=-PI/2+PI*i/8;arc.push([sin(h)*.40*s,(cos(h)*.44-.32)*s])}fil15(M,arc,p,.030,c);tache15(M,q([[-.86,.12],[.86,.12],[.86,.26],[-.86,.26]]),p,c);for(const u of [-1,1]){tache15(M,q([[u*.52,-.34],[u*.80,-.34],[u*.80,.60],[u*.52,.60]]),p,c);tache15(M,q([[u*.45,.58],[u*.87,.58],[u*.66,.92]]),p,c2,{dz:.0038});tache15(M,q([[u*.61,.34],[u*.71,.34],[u*.71,.48],[u*.61,.48]]),p,0x2a2430,{dz:.0045})}for(const y of [-.52,-.70])fil15(M,Array.from({length:9},(_,i)=>[(-.80+i*.20)*s,(y+.05*(i%2))*s]),p,.012,c2)},
 clef(M,p,c,c2,s=1){fil15(M,tour15(10,.22*s,0,.46*s),p,.022,c);tache15(M,[[-.05*s,.26*s],[.05*s,.26*s],[.05*s,-.66*s],[-.05*s,-.66*s]],p,c);for(const y of [-.38,-.58])tache15(M,[[.05*s,(y-.06)*s],[.28*s,(y-.06)*s],[.28*s,(y+.06)*s],[.05*s,(y+.06)*s]],p,c);for(const u of [-1,1])for(const y of [-.30,.05])folle15(M,p,u*.14*s,y*s,u*1.0,.40*s,.09*s,c2)},
 oiseau(M,p,c,c2,s=1){tache15(M,Array.from({length:12},(_,i)=>{const h=i*tau/12;return [(sin(h)*.42-.02)*s,(cos(h)*.26-.06)*s]}),p,c);tache15(M,rond13(.34*s,.26*s,.19*s,9),p,c,{dz:.0034});tache15(M,[[-.36*s,.02*s],[-.82*s,.26*s],[-.78*s,-.02*s],[-.40*s,-.16*s]],p,mixColor(c,0,.22));tache15(M,[[.50*s,.32*s],[.72*s,.24*s],[.50*s,.18*s]],p,0xe8a23c);tache15(M,[[.18*s,.02*s],[-.10*s,.12*s],[-.42*s,-.04*s],[-.10*s,-.18*s]],p,c2,{dz:.0045});tache15(M,rond13(.39*s,.31*s,.035*s,5),p,0x1c1820,{dz:.0050});fil15(M,[[-.70,-.50],[-.30,-.40],[.20,-.48],[.70,-.40]].map(q=>q.map(v=>v*s)),p,.014,0x7a5a34);for(const [x,h] of [[-.45,.6],[.05,-.5],[.42,.5]])folle15(M,p,x*s,-.44*s,h,.28*s,.08*s,0x5f8a4a)},
 heaume(M,p,c,c2,s=1){const q=L=>L.map(([a,b])=>[a*s,b*s]);tache15(M,q([[-.38,-.50],[.38,-.50],[.46,.05],[.34,.36],[0,.48],[-.34,.36],[-.46,.05]]),p,c,{o:[0,0]});tache15(M,q([[-.32,-.02],[.32,-.02],[.32,.10],[-.32,.10]]),p,0x1c1820,{dz:.0042});tache15(M,q([[-.045,-.50],[.045,-.50],[.045,.46],[-.045,.46]]),p,c2,{dz:.0038});for(let i=0;i<4;i++)folle15(M,p,.02*s,.44*s,-.25-i*.42,(.62-.06*i)*s,.10*s,i%2?0xb8332c:0xd8503c)},
 raies(M,p,c,c2){for(const [a,q] of [[-.60,c],[-.30,c2],[0,c],[.30,c2],[.60,c]])fil15(M,Array.from({length:6},(_,i)=>[a,-.88+i*.352]),p,q===c?.040:.016,q)},
 lacis(M,p,c,c2){for(const s of [-1,1])for(const o of [-.8,0,.8])fil15(M,Array.from({length:7},(_,i)=>{const u=-.86+i*.2867;return [u,clamp(s*u+o,-.86,.86)]}).filter(([u,v])=>abs(v)<.86||abs(s*u+o)<.95),p,.009,c);for(const [x,y] of [[0,0],[.4,.4],[-.4,.4],[.4,-.4],[-.4,-.4],[.8,0],[-.8,0],[0,.8],[0,-.8]])if(max(abs(x),abs(y))<.7||x*y===0)tache15(M,rond13(x*.98,y*.98,.075,6),p,c2,{dz:.0045})}}
const coussin15=(M,x,y,z,w,d,e,c,{ry=0,rx=0,rz=0,motif=null,c2=0xf3e2b8,c3=0xd8a23c,passe=orvif13,gland=null,creux=.16,n=7,dessous=false,l=g9.velours,galon=true,s=.92,carre=2.5}={})=>{coussin13(M,x,y,z,w,d,e,c,{ry,rx,rz,l,passe,gland,creux,n,dessous,carre,coins4:gland!==null});if(!motif&&!galon)return;M.at(x,y,z,ry,()=>{const p=peau15(w,d,e,creux,carre);if(galon)ourlet15(M,p,.82,.010,c3);if(motif)motifs15[motif](M,p,c2,c3,s*.86)},{rx,rz})}
const souple15=(P,k=2)=>fil13(P,k).map(p=>[p[0],p[1]])
const miroir15=P=>[...P,...P.slice().reverse().filter(p=>abs(p[0])>1e-4).map(([x,y])=>[-x,y])]
const fut15=(M,x,y,z,P,c,n=9,l=g9.bois)=>M.lathe(x,y,z,P,c,l,n)
const pomme15=(M,x,y,z,r,c,l=g9.bois,n=8)=>M.lathe(x,y,z,[[r*.50,0],[r*.62,r*.22],[r*.46,r*.42],[r*.92,r*.86],[r,r*1.30],[r*.84,r*1.78],[r*.36,r*2.10],[0,r*2.16]],c,l,n)
function vantail15(M,w,h,arc,c,{n=5,fer=0x4a4652}={}){
 const R9=w/2+.02,H=x=>arc?h-R9+sqrt(max(0,R9*R9-(x-w/2)**2)):h,e=.030,X=w*.80,fleur=[[0,-.034],[X*.55,-.024],[X-.090,-.016],[X-.074,-.048],[X-.034,-.042],[X-.036,-.014],[X,0],[X-.036,.014],[X-.034,.042],[X-.074,.048],[X-.090,.016],[X*.55,.024],[0,.034]]
 for(let i=0;i<n;i++){const x0=w*i/n+(i?.0025:0),x1=w*(i+1)/n-(i<n-1?.0025:0),P=[[x0,.02],[x1,.02]];for(let j=0,m=arc?3:1;j<=m;j++){const x=mix(x1,x0,j/m);P.push([x,H(x)])}M.at(0,0,-e,0,()=>decoupe13(M,P,2*e,mixColor(c,i%2?0x1c0f0a:0xffe2b0,[.05,.12,.02,.09,.07][i%5]),{b:.007}))}
 for(const f of [0,1])M.at(f*w,0,0,f*PI,()=>M.at(0,0,-e-.009,0,()=>{const q=x=>f?w-x:x
  for(const y of [h*.19,h*.68]){decoupe13(M,fleur.map(([a,b])=>[q(a),y+b]),.009,fer,{l:g9.metal,b:.003,dos:false});for(const x of [.05,w*.22,w*.40,w*.57])clou13(M,[q(x),y,0],[0,0,-1],.012,fer,g9.metal,6)}
  const x=q(w-.115),y=h*.455;decoupe13(M,[[0,.085],[.030,.062],[.026,-.050],[0,-.078],[-.026,-.050],[-.030,.062]].map(([a,b])=>[x+a,y+b]),.008,0xb8862f,{l:g9.metal,b:.003,dos:false});M.ball(x,y+.030,-.012,.015,.015,.014,0xd9a441,g9.metal,8);ring3(M,x,y-.022,-.016,.046,.0065,0xd9a441,g9.metal,14,{rx:PI/2})}))
}
const listel15=(M,x,y,z,L,h,d,c,{k=1,l=g9.bois,bouts=true}={})=>{const P=[[0,0],[d*.35,0],[d*.50,h*.22],[d*.95,h*.46],[d,h*.62],[d*.86,h*.80],[d*.86,h],[0,h]],X=L/2;for(let i=0;i<P.length-1;i++){const [a,b]=P[i],[e,f]=P[i+1],D=hypot(e-a,f-b);if(D<1e-4)continue;face13(M,[[x-X,y+b,z-a],[x+X,y+b,z-a],[x+X,y+f,z-e],[x-X,y+f,z-e]],[0,-(e-a)/D,-(f-b)/D],[[-X,-D/2],[X,-D/2],[X,D/2],[-X,D/2]],c,l,{mes:[X,D/2],k})}if(bouts)for(const s of [-1,1]){M.color(c);const m=M.n;for(const [a,b] of P)M.vert(x+s*X,y+b,z-a,s,0,0,a,b,l,0,0,.86*k);for(let i=1;i<P.length-1;i++)facette13(M,m,m+i,m+i+1)}}
function banc15(M,{w=1.72,h=1.42,bois=noyer13,clair=chene13,galette=0x1f3f7a,coussins=[[0x1f3f7a,'pont'],[0xd8a23c,'clef'],[0x1f3f7a,'pont']],fond=.62,dos=true}={}){
 const X=w/2-.045,F=fond/2,P=[[-F,0],[-F*.62,0],...souple15([[-F*.52,.035],[0,.080],[F*.52,.035]],3),[F*.62,0],[F,0],...souple15([[F*1.02,.10],[F*.90,.26],[F*.96,.44],[F*1.04,.58],[F*1.03,.68],[F*.84,.735],[F*.52,.715],[F*.12,.735],[-F*.22,.82],[-F*.40,.98],[-F*.46,h*.82],[-F*.60,h*.95],[-F*.84,h],[-F,h*.965]],2)]
 for(const s of [-1,1]){M.at(s*X-.035,0,0,PI/2,()=>decoupe13(M,P,.070,bois,{b:.007}));for(const u of [-1,1])M.at(s*X+u*.0362,.44,-.02,0,()=>M.at(0,0,0,-u*PI/2,()=>incruste13(M,etoile13(.085,poirier13,loupe13,{n:8,r2:.40}),(a,b)=>[a,b,0],[0,0,-1])));clou13(M,[s*X,.655,-F*1.045],[0,0,-1],.020,or13b,g9.metal,8)}
 const L=2*X-.07,n=max(2,Math.round(L/.52)),b=L/n
 M.box(0,.235,.02,L,.36,fond-.12,mixColor(bois,0,.30),g9.bois,{skip:'tuf'});for(let i=0;i<n;i++)panneau13(M,-L/2+b*(i+.5),.245,-fond/2+.055,b,.33,{c:bois,c2:clair,b:.045,chevilles:false});listel15(M,0,.050,-fond/2+.060,L,.050,.022,mixColor(bois,0,.16));listel15(M,0,.396,-fond/2+.058,L,.022,.018,bois)
 plateau13(M,rect13(L,fond+.02),.418,.036,clair,{lt:g9.planche})
 const zd=fond/2-.055,Y0=.47,Y1=h-.20,m=max(3,Math.round(L/.42)),e=L/m;M.at(0,0,zd,0,()=>{for(let i=0;i<m;i++){const x=-L/2+e*(i+.5);panneau13(M,x,(Y0+Y1)/2,0,e,Y1-Y0,{c:bois,c2:clair,b:.040,chevilles:false});const p=mur15(x,Y1-.19,.0008,.105);marque15(g9.bois,()=>motifs15[i%2?'clef':'etoile'](M,p,poirier13,loupe13,.9))}
  frise12(M,0,Y1+.045,-.004,L,.075,orn9.entrelacs,clair,g9.bois);listel15(M,0,Y1+.085,0,L,.030,.034,bois,{bouts:false});listel15(M,0,Y1-.004,0,L,.014,.012,bois,{bouts:false})
  if(dos){M.at(0,0,.052,PI,()=>{for(let i=0;i<m;i++)panneau13(M,-L/2+e*(i+.5),(Y0+Y1)/2-.02,0,e,Y1-Y0+.04,{c:bois,c2:mixColor(clair,bois,.4),b:.050,chevilles:false});M.box(0,Y1+.065,0,L,.13,.002,bois,g9.bois,{skip:'lrtub'})})}
  M.at(0,Y1+.110,-.016,0,()=>decoupe13(M,miroir15([[0,.150],...souple15([[.10,.138],[.17,.086],[.30,.070],[L*.36,.052],[L/2-.03,.070],[L/2+.02,.046]],2),[L/2+.02,0]]).reverse(),.064,bois,{b:.007}));coquille13(M,0,Y1+.150,-.020,.074,{c:poirier13,l:g9.bois,n:7});for(const s of [-1,1])volute13(M,s*.155,Y1+.150,-.018,.026,{c:poirier13,l:g9.bois,e:.007,sens:-s,n:8,q:4})})
 if(galette!==null)coussin13(M,0,.452,-.030,L-.03,fond-.12,.078,galette,{creux:.05,n:7,coins:.02})
 coussins.forEach(([c,motif,c2,c3],i)=>{const k=coussins.length,x=(i-(k-1)/2)*min(.50,(L-.44)/max(1,k-1)),r=[.10,-.07,.05,-.12][i%4];coussin15(M,x,.51+.180,zd-.020-.012*(i%2),.41,.41,.215,c,{rx:-PI/2+.27,rz:r,motif,c2:c2??0xf3e2b8,c3:c3??0xe0b04c,creux:.10,dessous:true})})}
const treteau15=(M,x,h,d,bois,clair)=>{const D=d*.40;M.at(x-.027,0,0,PI/2,()=>decoupe13(M,miroir15([[0,.085],[.10,.085],...souple15([[.125,.13],[.085,.20],[.050,.27],[.075,.33],[.135,.40],[.150,.47],[.105,.54],[.090,h-.115],[.150,h-.085]],2),[.150,h-.07],[0,h-.07]]).filter((p,i,L)=>!i||p[0]!==L[i-1][0]||p[1]!==L[i-1][1]).reverse(),.054,clair,{b:.007}))
 M.at(x-.045,0,0,PI/2,()=>decoupe13(M,miroir15([[0,.030],[D*.55,.030],[D*.70,0],...souple15([[D+.02,0],[D+.05,.028],[D+.035,.062],[D*.80,.080],[D*.45,.100]],2),[0,.105]]).reverse(),.090,bois,{b:.007}))
 pave13(M,x,h-.045,0,.10,.075,d*.80,bois);for(const s of [-1,1])clou13(M,[x+s*.029,h*.52,0],[s,0,0],.026,poirier13,g9.bois,8)}
function chemin15(M,{w=1.8,y=.785,l=.36,L9=.20,c=0x7a2430,c2=0xe0b04c,motif='losange'}={}){
 const T9=w+2*L9,X=w/2+.012,S=u=>(u-.5)*T9,f=(u,v)=>{const s=S(u),a=abs(s),q=Math.sign(s),b=(v-.5)*l;if(a<X-.02)return [s,y+.004,b];const t9=clamp((a-X+.02)/.04),d=max(0,a-X);return [q*(X-.012+.016*t9+.010*sin(b*26+q)*clamp(d/.16)),y+.004-max(0,a-X+.012)*(t9>.99?1:t9*.7),b*(1+.05*clamp(d/L9))]}
 nappe13(M,22,4,f,c,g9.etoffe,{vers:[0,1,0],uv:[T9,l],k:(u,v)=>(abs(S(u))>X?.90+.12*sin((v-.5)*l*26+1):1)})
 const p=(a,b)=>{const u=.5+a/2,v=.5+b/2,P=f(u,v),n=abs(S(u))>X?[Math.sign(a),.12,0]:[0,1,0];return {p:P,n:v13.un(n)}},M9=22,bord=b=>Array.from({length:M9+1},(_,i)=>[i/M9*2-1,b])
 for(const b of [-.84,.84])fil15(M,bord(b),p,.013,c2,{dz:.0022});for(let i=0;i<9;i++){const a=(i-4)*.205,s=.075;if(motif==='losange'){tache15(M,[[a-s,0],[a,-.42],[a+s,0],[a,.42]],p,i%2?c2:0xf3e2b8,{dz:.0020});tache15(M,[[a-s*.45,0],[a,-.19],[a+s*.45,0],[a,.19]],p,i%2?c:0x2a4a7c,{dz:.0034})}}
 for(const s of [-1,1])frange13(M,[[s*(X+.006),y-L9+.020,-l*.52],[s*(X+.006),y-L9+.020,l*.52]],.052,{c:c2,c2:0xf3e2b8,N:[s,0,0],pas:.020})}
function table15(M,{w=1.8,d=.9,h=.785,bois=noyer13,clair=chene13,dessus=0xa9743c,chemin=null}={}){
 const e=.052;plateau13(M,rect13(w-.17,d-.006),h-e+.001,e-.001,dessus,{lt:g9.planche,P:[[-.004,0],[0,.008],[0,e-.012],[-.005,e-.001]]});for(const s of [-1,1]){pave13(M,s*(w/2-.045),h-e/2,0,.090,e+.003,d,mixColor(dessus,bois,.30),g9.bois,{b:.009});for(const q of [-.30,0,.30])cheville13b15(M,s*(w/2-.045),h+.0016,q*d,.007,bois)}
 const X=w/2-.20,Z=d/2-.10;for(const s of [-1,1]){M.at(0,0,0,s>0?PI:0,()=>{pave13(M,0,h-e-.045,-Z,2*X+.10,.088,.028,bois,g9.bois,{skip:'t'});frise12(M,0,h-e-.046,-Z-.0146,2*X-.02,.052,orn9.feuilles,clair,g9.bois)});pave13(M,s*(X+.05),h-e-.045,0,.028,.088,2*Z,bois,g9.bois,{skip:'t'})}
 for(const s of [-1,1])treteau15(M,s*(w/2-.32),h-e,d,bois,clair);pave13(M,0,.300,0,w-.42,.092,.040,bois);for(const s of [-1,1]){pave13(M,s*(w/2-.235),.300,0,.026,.150,.060,clair,g9.bois,{rz:s*.08})}
 if(chemin)chemin15(M,{w,y:h,...chemin})}
const cheville13b15=(M,x,y,z,r,c)=>M.at(x,y,z,0,()=>cheville13(M,0,0,0,r,c),{rx:PI/2})
const pied15=(M,x,z,h,r,c,n=9)=>M.lathe(x,0,z,[[r*.62,0],[r*.86,.010],[r*.80,.040],[r*.50,.062],[r*.62,.085],[r*.78,h*.34],[r*.92,h*.46],[r*.60,h*.56],[r*.98,h*.62],[r*.98,h*.66],[r*.56,h*.70],[r*.70,h*.84],[r,h*.90],[r,h]],c,g9.bois,n)
function lit15(M,{w=1.05,l=1.95,tete=1.15,pied=.62,bois=noyer13,clair=chene13,motif='rose',...o}={}){
 const X=w/2,Z=l/2,poteau=(x,z,h)=>{M.lathe(x,0,z,[[.030,0],[.046,.030],[.030,.085],[.041,.24],[.030,.415],[.047,.450],[.029,.490],[.036,mix(.49,h,.55)],[.026,h-.045],[.043,h-.018],[.022,h]],bois,g9.bois,8);pomme15(M,x,h,z,.044,clair,g9.bois,7)}
 for(const s of [-1,1]){poteau(s*X,Z,tete);poteau(s*X,-Z,pied);pave13(M,s*(X-.004),.335,0,.040,.150,l-.06,bois,g9.bois)}
 const chevet=(z,H,bas,e)=>{const A=souple15([[0,H+.075],[w*.10,H+.060],[w*.20,H-.030],[w*.32,H-.075],[X-.030,H-.130]],2);M.at(0,0,z,0,()=>{decoupe13(M,miroir15([...A,[X-.030,bas],[0,bas]]),e,clair,{b:.006,cf:clair});galon13(M,[...A.slice().reverse().map(([x,y])=>[-x*.94,y-.040,-.001]),...A.slice(1).map(([x,y])=>[x*.94,y-.040,-.001])],.024,[0,0,-1],bois,g9.bois,{dz:.0016,o:orn9.corde})})}
 chevet(Z-.018,tete,.34,.036);chevet(-Z-.018,pied,.26,.036);marque15(g9.bois,()=>{motifs15[motif](M,mur15(0,tete-.185,Z-.0190,.135),poirier13,loupe13);motifs15[motif](M,mur15(0,pied-.135,-Z-.0190,.095),poirier13,loupe13)});literie15(M,{w,l,...o})}
function literie15(M,{w=1.05,l=1.95,C=[0x8a2a2a,0xe9d7b0,0xb8683c],c2=0xe0b04c,drap=0xf4ecdc,lisere=null,carres='fleurs',oreillers=1,defait=0,couette=.50}={}){
 const X=w/2,Z=l/2
 M.box(0,.395,0,w-.05,.21,l-.07,drap,g9.etoffe,{soft:.22,skip:'u'});nappe13(M,8,4,(u,v)=>{const a=(u-.5)*(w-.05),b=mix(Z-couette-.06,Z-.045,v);return [a,.503+.022*(1-(u*2-1)**4)+.006*sin(a*19+b*31)*sin(b*23),b]},drap,g9.etoffe,{k:(u,v)=>.90+.12*v})
 const W=X+.024,R9=.055,T9=W-R9+R9*PI/2+.175,z0=Z-couette,z1=-Z+.052,nz=max(5,Math.round((z0-z1)/.195)),nx=max(6,Math.round(2*T9/.190)),nap=(s,z,off=0)=>{const a=abs(s),g=s<0?-1:1,t9=(a-W+R9)/R9,pli=sin(z*17+g*1.3)*.5+sin(z*31+g)*.3;let p,n;if(t9<=0){p=[s,.560+.020*(1-(s/W)**2)+(defait?.034*sin(s*7+z*3)*sin(z*5+1):0),z];n=[s*.08,1,0]}else if(t9<PI/2){p=[g*(W-R9+R9*sin(t9)),.560-R9*(1-cos(t9)),z];n=[g*sin(t9),cos(t9),0]}else{const d=a-(W-R9)-R9*PI/2;p=[g*(W+.016*d/.175+.020*pli*d/.175),.560-R9-d*(1+.05*pli),z];n=[g,.10,0]}
  const f=clamp((z1+.10-z)/.10);if(f>0&&t9<PI/2)p[1]-=.085*f*f;return {p:v13.plus(p,v13.un(n),off),n:v13.un(n)}}
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const S=u=>((i+u)/nx*2-1)*T9,ZZ=v=>mix(z0,z1,(j+v)/nz),c=C[carres==='damier'?(i+j)%2:carres==='raies'?i%C.length:(i+j*2)%C.length],m=nap(S(.5),ZZ(.5)).n;nappe13(M,2,2,(u,v)=>nap(S(u),ZZ(v),.013*(sin(PI*u)*sin(PI*v))**.6).p,c,g9.etoffe,{vers:m,uv:[2*T9/nx,(z0-z1)/nz],k:(u,v)=>.72+.36*(sin(PI*u)*sin(PI*v))**.5})
  if(carres!=='raies'&&(i+j)%2===0){const P=(a,b)=>{const q=nap(S(.5+a*.5),ZZ(.5-b*.5),.0135);return q};if(carres==='fleurs'){for(let k=0;k<4;k++){const h=k*PI/2+PI/4;tache15(M,[[sin(h-.5)*.18,cos(h-.5)*.18],[sin(h-.42)*.52,cos(h-.42)*.52],[sin(h)*.64,cos(h)*.64],[sin(h+.42)*.52,cos(h+.42)*.52],[sin(h+.5)*.18,cos(h+.5)*.18]],P,c2,{dz:.0016})}tache15(M,rond13(0,0,.17,6),P,C[(i+j*2+1)%C.length],{dz:.0030})}else tache15(M,[[0,.48],[.48,0],[0,-.48],[-.48,0]],P,c2,{dz:.0016})}}
 for(const s of [-1,1])galon13(M,Array.from({length:nz*2+1},(_,i)=>nap(s*(T9-.010),mix(z0,z1,i/nz/2),.002).p),.022,[s,.1,0],c2,g9.etoffe,{o:orn9.corde})
 const zr=z=>mix(z0+.030,z0-.165,z),li=lisere??C[0];nappe13(M,18,4,(u,v)=>{const s=(u*2-1)*(T9-.03),r=v<.18?.030*sin(v/.18*PI/2):.030-.012*(v-.18);return nap(s,zr(v)+(v>.9?.006*sin(s*23):0),r-(v<.02?.018:0)).p},drap,g9.etoffe,{vers:[0,1,0],k:(u,v)=>.88+.16*sin(PI*min(1,v*1.4))})
 for(const [v,q,o] of [[.70,.012,0],[.86,.022,orn9.losanges]])galon13(M,Array.from({length:19},(_,i)=>nap((i/18*2-1)*(T9-.034),zr(v),.030-.012*(v-.18)+.0024).p),q,Array.from({length:19},(_,i)=>nap((i/18*2-1)*(T9-.034),zr(v)).n),li,g9.etoffe,{o})
 for(let i=0;i<oreillers;i++){const q=oreillers>1?(i-.5)*w*.44:.0,W9=oreillers>1?w*.44:w*.80;coussin13(M,q,.500,Z-.245,W9,.40,.185,0xfbf6ea,{l:g9.etoffe,passe:null,creux:.36,n:9,carre:2.6,coins:.09,rx:.16,ry:oreillers>1?(i?.05:-.06):.03,pli:2.2});M.at(q,.500,Z-.245,oreillers>1?(i?.05:-.06):.03,()=>{const p=peau15(W9,.40,.185,.36,2.6);ourlet15(M,p,.86,.010,li)},{rx:.16})}}
const tabouret15=(M,x,z,{h=.46,r=.185,c=chene13,p=noyer13,coussin=null,motif='etoile',ry=0}={})=>M.at(x,0,z,ry,()=>{M.lathe(0,0,0,[[r*.80,h-.048],[r*.98,h-.040],[r*1.04,h-.022],[r*1.02,h-.006],[r*.94,h],[r*.55,h-.010],[0,h-.013]],c,g9.bois,16);for(let i=0;i<3;i++){const a=i*tau/3+.4,s=sin(a),k=cos(a);M.strand([[s*r*.56,h-.040,k*r*.56],[s*r*.70,h*.72,k*r*.70],[s*r*.80,h*.52,k*r*.80],[s*r*.86,h*.44,k*r*.86],[s*r*1.05,h*.12,k*r*1.05],[s*r*1.12,0,k*r*1.12]],[.017,.021,.026,.017,.021,.014],p,g9.bois,7)}for(let i=0;i<3;i++){const a=i*tau/3+.4,b=a+tau/3;M.strand([[sin(a)*r*.88,h*.38,cos(a)*r*.88],[sin(b)*r*.88,h*.38,cos(b)*r*.88]],()=>.009,p,g9.bois,5)}if(coussin!==null)coussin15(M,0,h-.014,0,r*1.75,r*1.75,.075,coussin,{motif,creux:.12,n:6,ry:.3,dessous:true})})
function chaise15(M,{h=.47,w=.42,d=.40,H=1.02,c=chene13,p=noyer13,coussin=null,motif='rose',c2=0xf3e2b8}={}){
 const X=w/2-.02,Z=d/2-.02;for(const s of [-1,1]){pied15(M,s*X,-Z,h-.020,.024,p,8);M.lathe(s*X,0,Z,[[.014,0],[.022,.012],[.018,.10],[.024,h*.5],[.018,h*.62],[.024,h-.03],[.022,h+.05],[.017,h+.16],[.023,h+.30],[.018,H-.05],[.026,H-.03],[.012,H]],p,g9.bois,8);pomme15(M,s*X,H-.004,Z,.026,c)
  M.strand([[s*X,h*.30,-Z],[s*X,h*.30,Z]],()=>.010,p,g9.bois,5)}M.strand([[-X,h*.30,0],[X,h*.30,0]],()=>.010,p,g9.bois,5)
 for(const [q,z] of [[-1,-Z],[1,Z]])pave13(M,0,h-.045,z,2*X-.03,.048,.022,p,g9.bois);for(const s of [-1,1])pave13(M,s*X,h-.045,0,.022,.048,2*Z-.03,p,g9.bois)
 {const y=h-.016,b=.020,A=[[-X-.012,-Z-.012],[X+.012,-Z-.012],[X+.012,Z+.012],[-X-.012,Z+.012]];for(let i=0;i<4;i++){const [a,e]=[A[i],A[(i+1)%4]];for(let j=0;j<5;j++){const u=j/5,v=(j+1)/5,m=(q,k)=>[mix(q[0],0,k),y+b*sin(k*1.4)*.6-(j%2?.001:0),mix(q[1],0,k)];M.color(j%2?0xc9a35a:0xdab872);facette9(M,j<4?[m(a,u),m(e,u),m(e,v),m(a,v)]:[m(a,u),m(e,u),m(e,1)],[0,1,0],[[0,u],[1,u],[1,v],[0,v]].slice(0,j<4?4:3),g9.etoffe)}}}
 for(const [y,e] of [[h+.22,.070],[H-.115,.085]])M.at(0,y,Z-.010,0,()=>decoupe13(M,miroir15([...souple15([[0,e*.62],[X*.35,e*.48],[X*.75,e*.30],[X-.012,e*.36]],2),[X-.012,-e*.36],...souple15([[X*.75,-e*.30],[X*.35,-e*.44],[0,-e*.30]],2)]),.018,c,{b:.004}));marque15(g9.bois,()=>motifs15.coeur(M,mur15(0,H-.110,Z-.0110,.052),poirier13,loupe13))
 if(coussin!==null)coussin15(M,0,h-.008,-.005,w-.01,d-.01,.080,coussin,{motif,c2,creux:.14,n:6,dessous:true})}
function fauteuil15(M,{c=0x8a2a2a,bois=noyer13,c2=0xe0b04c,motif=null,plaid=null}={}){
 const v=g9.velours;for(const s of [-1,1]){galbe13(M,s*.335,-.300,.285,bois,{r:.036,n:7,a:s*.55});M.strand([[s*.315,.30,.290],[s*.325,.14,.330],[s*.335,0,.385]],[.030,.024,.017],bois,g9.bois,7)}
 M.at(0,0,-.342,0,()=>decoupe13(M,miroir15([[0,.345],[.345,.345],[.345,.255],...souple15([[.300,.235],[.190,.250],[.105,.215],[0,.190]],2)]),.030,bois,{b:.006}));coquille13(M,0,.262,-.346,.050,{c:poirier13,l:g9.bois,n:7});for(const s of [-1,1])pave13(M,s*.350,.295,0,.034,.095,.640,bois,g9.bois);pave13(M,0,.295,.318,.68,.095,.034,bois,g9.bois)
 M.box(0,.372,-.010,.665,.070,.625,c,v,{soft:.24});coussin13(M,0,.388,-.030,.640,.600,.150,c,{creux:.20,n:9,carre:3.2,coins:.03});if(motif)M.at(0,.388,-.030,0,()=>motifs15[motif](M,peau15(.64,.60,.15,.20,3.2),c2,0xf3e2b8,.62))
 const W=.315,H=.74,y0=.44,F=(u,q)=>{const a=(u*2-1),y=q*H*(1+.055*(1-a*a)*q),x=a*W*(1-.07*q);return {p:[x,y0+y,.215+.150*q-.045*a*a*(1-q*.4)],n:v13.un([a*.22,.18,-1])}};capiton13(M,(u,q)=>F(u,q),6,6,.050,c,{f:2,bouton:c2,rb:.0095});nappe13(M,6,4,(u,q)=>{const {p,n}=F(u,q);return v13.plus(p,n,-.050)},c,v,{vers:[0,0,1]})
 {const B=[];for(let i=0;i<=4;i++)B.push(F(0,i/4).p);for(let i=1;i<=8;i++)B.push(F(i/8,1).p);for(let i=3;i>=0;i--)B.push(F(1,i/4).p);membre13(M,B.map(p=>[p[0]*1.055,p[1]+.004,p[2]+.018]),.024,.032,bois,g9.bois,7,{p:2.6,S:[0,0,1],bouts:'ab'});clous13(M,B.map(p=>[p[0]*.985,p[1]-.012,p[2]-.004]),[0,.12,-1],{pas:.046,r:.0070})}
 const t9=F(.5,1).p;coquille13(M,0,t9[1]+.030,t9[2]+.002,.062,{c:poirier13,l:g9.bois,n:7});for(const s of [-1,1])volute13(M,s*.100,t9[1]+.026,t9[2]+.002,.024,{c:poirier13,l:g9.bois,e:.007,sens:-s,n:8,q:4})
 for(const s of [-1,1]){const A=courbe29([[s*.318,.735,.255],[s*.365,.715,.100],[s*.385,.690,-.120],[s*.372,.668,-.285]],4);membre13(M,A,u=>.024+.006*sin(PI*u),.020,bois,g9.bois,7,{p:2.8,S:[1,0,0],bouts:'b'});M.lathe(s*.370,.652,-.300,[[.012,-.030],[.034,-.026],[.038,0],[.034,.026],[.012,.030]],bois,g9.bois,10,{rz:PI/2});for(const u of [-1,1])clou13(M,[s*.370+u*.030,.652,-.300],[u,0,0],.012,or13b,g9.metal,7);M.strand(courbe29([[s*.368,.650,-.275],[s*.378,.540,-.215],[s*.352,.430,-.250],[s*.345,.335,-.290]],3),u=>.024-.004*sin(PI*u),bois,g9.bois,7)
  nappe13(M,6,4,(u,q)=>{const i=mix(.16,.72,u),P=long13(A,i).p,h=(q-.5)*PI*.92;return [P[0]+sin(h)*.040,P[1]+.014+cos(h)*.030*sin(PI*clamp(u*1.0,.06,.94))**.35,P[2]]},c,v,{vers:[0,1,0],k:(u,q)=>.80+.26*sin(PI*q)})}
 if(plaid)plaid15(M,plaid)}
const plaid15=(M,{c=0x3f5f7a,c2=0xe9d7b0,x=.10,w=.34,y=1.245,z=.355,av=.52,ar=.40}={})=>{const L9=av+ar,f=(u,v)=>{const s=v*L9-av,a=(u-.5)*w,o=.012*sin(a*34+v*3);if(s<-.05)return [x+a*(1+.10*(-s)),y+s*.985,z-.115+(s+.05)*.165-.010+o];if(s>.05)return [x+a*(1+.06*s),y-s,z+.055+o*.8];const h=s/.05*PI/2;return [x+a,y+.024+.012*cos(h),z-.030+.085*sin(h)*1.0]};nappe13(M,8,16,f,c,g9.etoffe,{vers:[0,.6,-1],dos:.004,cdos:mixColor(c,0,.2)});for(const u of [.12,.30,.70,.88]){const P=[],N=[];for(let i=0;i<=16;i++){const p=f(u,i/16),q=f(min(1,u+.03),i/16),r=f(u,min(1,i/16+.03)),o=f(u,max(0,i/16-.03)),n=v13.un(v13.croix(v13.moins(q,p),v13.moins(r,o))),s=i/16*L9-av;P.push(p);N.push(v13.dot(n,[0,.4,s<.02?-1:1])<0?n.map(v=>-v):n)}galon13(M,P,u<.2||u>.8?.026:.011,N,c2,g9.etoffe,{dz:.0024})}frange13(M,[f(0,0),f(.5,0),f(1,0)],.045,{c:c2,c2:c,N:[0,.1,-1],pas:.018,tete:0})}
const bougie15=(M,x,y,z,{h=.13,r=.016,pied='laiton',c=0xd9a441,n=1}={})=>{if(pied==='laiton'){M.lathe(x,y,z,[[.066,0],[.068,.006],[.058,.012],[.026,.018],[.014,.032],[.020,.046],[.012,.060],[.024,.070],[.046,.074],[.050,.082],[.030,.080],[.022,.100],[.019,.100]],c,g9.metal,12);M.strand(courbe29([[x+.052,y+.010,z],[x+.096,y+.016,z],[x+.098,y+.046,z],[x+.050,y+.014,z]],3),()=>.0048,c,g9.metal,5);return feu15(M,x,cire13(M,x,y+.088,z,h,r,n),z)}
 if(pied==='terre'){M.lathe(x,y,z,[[.050,0],[.070,.008],[.074,.024],[.064,.022],[.030,.012],[r,.012]],c,g9.email,12);return feu15(M,x,cire13(M,x,y+.012,z,h,r,n),z)}return feu15(M,x,cire13(M,x,y,z,h,r,n),z)}
function lustre15(M,x,y,z,{r=.55,n=6,bois=noyer13,fer=0x4a4652,haut=y+.9,bob=0xd9a441}={}){
 const F=[];M.lathe(x,y,z,[[r-.052,-.030],[r+.010,-.030],[r+.018,-.018],[r+.018,.018],[r+.010,.030],[r-.052,.030],[r-.058,0],[r-.052,-.030]],bois,g9.bois,28);for(const q of [-.017,.017])M.lathe(x,y+q,z,[[r+.019,-.006],[r+.024,0],[r+.019,.006]],fer,g9.metal,28);for(let i=0;i<16;i++){const a=(i+.5)*tau/16;clou13(M,[x+sin(a)*(r+.018),y,z+cos(a)*(r+.018)],[sin(a),0,cos(a)],.0085,bob,g9.metal,5)}
 for(let i=0;i<2;i++)pave13(M,x,y-.004*i,z,2*r-.07,.040,.050,bois,g9.bois,{ry:i*PI/2+PI/4});M.lathe(x,y,z,[[0,-.120],[.018,-.112],[.046,-.070],[.026,-.044],[.078,-.026],[.082,.020],[.040,.036],[.026,.090],[.034,.120],[.014,.150]],bois,g9.bois,12);M.lathe(x,y,z,[[.016,.146],[.024,.156],[.016,.168]],fer,g9.metal,9)
 const Y=min(haut-.10,y+.46);for(let i=0;i<4;i++){const a=i*PI/2,s=sin(a),k=cos(a);M.strand([[x+s*(r-.02),y+.028,z+k*(r-.02)],[x+s*r*.52,mix(y,Y,.44),z+k*r*.52],[x+s*.022,Y,z+k*.022]],()=>.0065,fer,g9.metal,5);M.ball(x+s*(r-.02),y+.036,z+k*(r-.02),.015,.015,.015,fer,g9.metal,6)}M.lathe(x,Y+.004,z,[[.026,-.010],[.034,0],[.026,.010],[.018,0],[.026,-.010]],fer,g9.metal,12);if(haut-Y>.06)chaine9b(M,x,Y+.01,haut,z,fer,.030)
 for(let i=0;i<n;i++){const a=(i+.5)*tau/n,X=x+sin(a)*(r-.022),Z=z+cos(a)*(r-.022);M.lathe(X,y,Z,[[.014,.028],[.012,.040],[.034,.050],[.048,.060],[.044,.064],[.022,.058],[.022,.074],[.019,.074]],bob,g9.metal,7);F.push(feu15(M,X,cire13(M,X,y+.062,Z,.088+.022*((i*5)%3),.0185,i+1),Z))}return F}
function lanterne15(M,x,y,z,{s=1,c=0x3a3640,ry=0,vitre=0xe8a24a,laiton=0xc98f3c}={}){let f=null;M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.088,0],[.092,.010],[.080,.022],[.074,.026],[0,.026]],c,g9.metal,8,{from:PI/8});for(let i=0;i<4;i++){const a=i*PI/2+PI/4,X=sin(a)*.074,Z=cos(a)*.074;M.strand([[X,.022,Z],[X,.214,Z]],()=>.0068,c,g9.metal,5)}for(let i=0;i<4;i++)M.at(0,0,0,i*PI/2,()=>{face13(M,[[-.050,.030,-.0505],[.050,.030,-.0505],[.050,.206,-.0505],[-.050,.206,-.0505]],[0,0,-1],[[-.05,-.09],[.05,-.09],[.05,.09],[-.05,.09]],vitre,g9.lueur,{k:[.62,.62,.30,.30]});M.strand([[-.050,.118,-.054],[.050,.118,-.054]],()=>.0032,c,g9.metal,4)})
  M.lathe(0,.206,0,[[.094,0],[.098,.010],[.070,.040],[.036,.072],[.030,.094],[.040,.104],[.022,.126],[0,.132]],laiton,g9.metal,8,{from:PI/8});M.lathe(0,.362,0,[[.026,0],[.031,-.0045],[.036,0],[.031,.0045],[.026,0]],c,g9.metal,10,{rx:PI/2});M.lathe(0,.026,0,[[.026,0],[.024,.014],[.020,.060],[.012,.064],[0,.062]],0xf6e6c4,g9.corne,8);f=feu15(M,0,.092,0,.8)},{s});return f}
const feux15=(g,F,h=.050)=>{if(F.length)flammes12(g,F,h)}
const anneau15=(M,r0,r1,y,c,n=36,l=g9.etoffe,o=0)=>{if(!o)return M.lathe(0,0,0,[[r0,y],[r1,y]],c,l,n);const R9=(r0+r1)/2,w=abs(r0-r1),P=Array.from({length:n+1},(_,i)=>[sin(i*tau/n)*R9,y,cos(i*tau/n)*R9]);galon13(M,P,w,[0,1,0],c,l,{o,ferme:true})}
function rond15(M,x,z,r,{fond=0x7a2430,bord=0x24365f,fil=0xe0b04c,clair=0xf0dfb8,motif='rose',ronde='coeur',n=9,y=0,ry=0}={}){M.at(x,y,z,ry,()=>{
 M.lathe(0,0,0,[[r,0],[r+.004,.007],[r-.008,.016]],bord,g9.etoffe,36);anneau15(M,r-.006,r*.90,.0162,bord);anneau15(M,r*.905,r*.875,.0174,fil);anneau15(M,r*.876,r*.52,.0180,fond);anneau15(M,r*.535,r*.50,.0192,fil,36,g9.etoffe);anneau15(M,r*.502,.001,.0200,bord);for(let i=0;i<40;i++){const a=(i+.5)*tau/40;tache15(M,[[sin(a-.045)*r*.950,cos(a-.045)*r*.950],[sin(a)*r*.978,cos(a)*r*.978],[sin(a+.045)*r*.950,cos(a+.045)*r*.950],[sin(a)*r*.922,cos(a)*r*.922]],plat15(0,.0166,0,1),i%2?fil:clair,{dz:.0010})}
 for(let i=0;i<n;i++){const a=i*tau/n,p=plat15(sin(a)*r*.70,.0186,cos(a)*r*.70,r*.150,a);motifs15[ronde](M,p,i%2?clair:fil,i%2?fil:0xb8483a,.92);const b=a+PI/n;tache15(M,[[0,-.045],[.026,0],[0,.045],[-.026,0]].map(([u,v])=>[u*cos(b)+v*sin(b)+sin(b)*.70,-u*sin(b)+v*cos(b)+cos(b)*.70]),plat15(0,.0186,0,r),fil,{dz:.0012})}
 motifs15[motif](M,plat15(0,.0206,0,r*.46),clair,fil,.95);M.color(clair);for(let i=0;i<96;i++){const a=(i+.5)*tau/96,s=sin(a),k=cos(a),q=.018+.007*((i*7)%3),t9=.012*sin(i*3.1);facette9(M,[[(r-.004)*s-.022*k,.009,(r-.004)*k+.022*s],[(r-.004)*s+.022*k,.009,(r-.004)*k-.022*s],[(r+q+.030)*sin(a+t9)+.015*k,.004,(r+q+.030)*cos(a+t9)-.015*s],[(r+q+.030)*sin(a+t9)-.015*k,.004,(r+q+.030)*cos(a+t9)+.015*s]],[0,1,0],[[-.01,0],[.01,0],[.01,.07],[-.01,.07]],g9.etoffe,i%3?1:.86)}})}
const tapis15=(M,x,z,w,d,{ry=0,fond=0x7a2430,bord=0x24365f,fil=0xe0b04c,frange=0xf0dfb8,motifs=[],y=0,c=0xf0dfb8,c2=0xe0b04c,s=.24,semis=true}={})=>M.at(x,y,z,ry,()=>tapis29(M,w,d,{fond,bord,fil,frange,semis:(M,X,Z)=>{motifs.forEach((m,i)=>motifs15[m](M,plat15((i-(motifs.length-1)/2)*2*X/motifs.length,.0236,0,s),c,c2,1));if(semis){const nx=max(3,Math.round(X*2/.26));for(let i=0;i<nx;i++)for(const q of [-1,1])losange29(M,-X+(i+.5)*2*X/nx,q*(Z-.055),.030,.040,.0245,i%2?fil:frange)}}}))
function cercle15(M,x,z,R9,{c=0xefe2c4,c2=0xa8382c,c3=0xd9a441,bois=0xa9743c,ry=0,graine=5,etoile=true}={}){const r=dice(graine),l=g9.mat,y=.0045,B=tons13(bois),trait=(P,w,c9,use=.18)=>{const n=P.length,A=tons13(c9),ph=r(tau),U=P.map((p,i)=>clamp(use+.20*sin(i*.55+ph)*sin(i*.23+ph*2)+r(-.10,.16))),m=M.n;M.color(c9);for(let i=0;i<n;i++){const a=P[max(0,i-1)],b=P[min(n-1,i+1)],L=hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L,q=w*(1-.55*U[i]*U[i]+r(-.05,.05));for(const s of [-1,1]){peindre13(M,A,B,min(.92,U[i]*(s>0?1.25:.9)),s>0?.95:1.03);M.vert(P[i][0]+nx*q*s,y,P[i][1]+nz*q*s,0,1,0,i*.05,s*w,l)}}for(let i=0;i<n-1;i++){if(min(U[i],U[i+1])>.60)continue;const e=m+i*2;facette13(M,e,e+1,e+3);facette13(M,e,e+3,e+2)}},rond=(q,n,a0=0,a1=tau)=>Array.from({length:n+1},(_,i)=>{const a=mix(a0,a1,i/n);return [sin(a)*q,cos(a)*q]})
 M.at(x,0,z,ry,()=>{trait(rond(R9,80),.034,c,.20);trait(rond(R9-.105,72),.012,c2,.26);
  for(const s of [-1,1]){trait([[-.40,s*.46],[-.14,s*.46],[.14,s*.46],[.40,s*.46]],.022,c,.20);for(const q of [-1,1])trait([[q*.10,s*.60],[q*.13,s*.68],[q*.15,s*.80]],.030,c2,.30)}
  for(let i=0;i<8;i++){const a=i*PI/4,s=sin(a),k=cos(a),q=i%2?.10:.17;M.color(mixColor(i%2?c3:c2,bois,r(.05,.30)));facette9(M,[[s*(R9-.17-q),y+.0008,k*(R9-.17-q)],[s*(R9-.145)+k*.050,y+.0008,k*(R9-.145)-s*.050],[s*(R9-.145)-k*.050,y+.0008,k*(R9-.145)+s*.050]],[0,1,0],[[0,q],[.05,0],[-.05,0]],l)}
  if(etoile)for(let i=0;i<8;i++){const a=i*PI/4,q=(h,R0)=>[sin(h)*R0,y+.0004,cos(h)*R0],L=i%2?.17:.27;for(const s of [-1,1]){M.color(mixColor(s>0?c:c3,bois,r(.10,.42)));facette9(M,[q(0,0),q(a,L),q(a+s*PI/8,.085)],[0,1,0],[[0,0],[.1,.1],[.1,0]],l)}}
  for(let i=0;i<9;i++){const a=r(tau),q=r(.3,R9*.85),b=r(tau),L=r(.06,.15);trait([[sin(a)*q,cos(a)*q],[sin(a)*q+sin(b)*L*.5,cos(a)*q+cos(b)*L*.5],[sin(a)*q+sin(b+.4)*L,cos(a)*q+cos(b+.4)*L]],.010,0x4a3022,.45)}})}
const alphabet15={A:'00 26 40|13 33',B:'00 06 36 45 33 03|33 42 40 00',C:'45 26 04 02 20 41',D:'00 06 26 44 42 20 00',E:'46 06 00 40|03 33',F:'46 06 00|03 33',G:'45 26 04 02 20 41 43 23',H:'00 06|40 46|03 43',I:'20 26',J:'36 32 10 01',K:'00 06|46 03 40',L:'06 00 40',M:'00 06 23 46 40',N:'00 06 40 46',O:'20 02 04 26 44 42 20',P:'00 06 36 45 44 33 03',Q:'20 02 04 26 44 42 20|22 40',R:'00 06 36 45 44 33 03|23 40',S:'45 26 05 04 42 41 20 01',T:'06 46|26 20',U:'06 02 20 42 46',V:'06 20 46',W:'06 10 23 30 46',X:'00 46|06 40',Y:'06 23 46|23 20',Z:'06 46 00 40',0:'20 02 04 26 44 42 20',1:'04 26 20',2:'05 26 45 44 00 40',3:'05 26 45 33 42 20 01',4:'30 36 02 42',5:'46 06 04 33 42 20 01',6:'45 26 03 02 20 42 33 03',7:'06 46 20',8:'23 04 26 44 23 02 20 42 23',9:'01 20 43 44 26 04 13 43','!':'26 22|20 21','?':'05 26 45 44 23 22|20 21','+':'22 24|13 33','-':'13 33',':':'21 22|24 25','.':'20 21','\u2019':'26 14',',':'21 10'}
const craie15=(M,P,z,w=.007,c=0xf2eee2,l=g9.mat)=>pinceau13(M,P.length>2?souple15(P,2):P,u=>w*(.66+.34*sin(u*21+P[0][0]*47+P[0][1]*31)),c,z,{g:l,k:1})
const trait15=(M,P,z,w=.007,c=0xf2eee2,l=g9.mat)=>pinceau13(M,P,u=>w*(.72+.28*sin(u*19+P[0][0]*53)),c,z,{g:l})
const ecrit15=(M,T9,x,y,h,z,{w=h*.055,c=0xf2eee2,l=g9.mat,pas=.86,penche=.06,tremble=.05}={})=>{let X=x;const u=h/6;for(const ch of T9.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')){const G=alphabet15[ch];if(G)G.split('|').forEach((t9,j)=>trait15(M,t9.split(' ').map((q,i)=>{const a=+q[0],b=+q[1];return [X-(a+b*penche+tremble*sin(a*5+b*3+X*40+i))*u,y+(b+tremble*2*sin(a*3+b*7+X*31))*u]}),z,w,c,l));X-=(ch===' '?3:'I1!:.,\u2019'.includes(ch)?3.2:5.4)*u*pas+(ch==='M'||ch==='W'?.4*u:0)}return x-X}
const baton15=(M,x,y,h,z,n,{c=0xf2eee2,w=.006}={})=>{for(let i=0;i<n;i++){const g=floor(i/5),k=i%5,X=x-g*h*1.02-k*h*.17;if(k<4)trait15(M,[[X+.006*sin(i*3),y],[X-.004*sin(i*5),y+h]],z,w,c);else trait15(M,[[X+h*.80,y+h*.14],[X-h*.02,y+h*.84]],z,w,c)}}
function tableau15(M,x,y,z,w,h,fn,{bois=noyer13,ardoise=0x26332f}={}){M.at(x,y,z,0,()=>{const X=w/2,Y=h/2;face13(M,[[-X,-Y,-.012],[X,-Y,-.012],[X,Y,-.012],[-X,Y,-.012]],[0,0,-1],[[-X,-Y],[X,-Y],[X,Y],[-X,Y]],ardoise,g9.mat);const r=dice(17);for(let i=0;i<7;i++){const a=r(-X*.72,X*.72),b=r(-Y*.66,Y*.66),q=r(.10,.24),e=r(.35,.6),t9=r(-.5,.5);aplat13(M,Array.from({length:12},(_,j)=>{const v=j*tau/12,u=sin(v)*q*1.7,k=cos(v)*q*e;return [clamp(a+u*cos(t9)-k*sin(t9),-X,X),clamp(b+u*sin(t9)+k*cos(t9),-Y,Y)]}),mixColor(ardoise,0xffffff,.075),-.0124-.0001*i,{g:g9.mat,c2:ardoise})}
 cadre13(M,0,0,0,rect13(w,h),[[.062,0],{c:bois,l:g9.bois},[.062,.020],{c:bois,l:g9.bois,k:1.08},[.050,.034],[.022,.034],{c:mixColor(bois,0xffe2b0,.22),l:g9.bois,o:orn9.corde},[.008,.026],{c:bois,l:g9.bois,k:.8},[-.004,.010]]);for(const s of [-1,1])for(const q of [-1,1])clou13(M,[s*(X+.036),q*(Y+.036),-.034],[0,0,-1],.012,or13b,g9.metal,6)
 pave13(M,0,-Y-.066,-.050,w*.72,.016,.076,bois);listel15(M,0,-Y-.058,-.086,w*.72,.018,.008,bois);[[.20,0xf6f2e6,.075],[.13,0xe8a0a0,.050],[.075,0xf0d070,.062],[-.24,0x9cc4e0,.040]].forEach(([u,c,L],i)=>M.lathe(u*w,-Y-.050,-.048+.012*(i%2),[[.0085,-L/2],[.0092,L/2-.004],[.006,L/2]],c,g9.mat,7,{rz:PI/2,ry:.2*sin(i*2)}));coussin13(M,-w*.10,-Y-.058,-.046,.115,.055,.036,0x9a8a74,{passe:null,l:g9.etoffe,n:4})
 fn?.(M,-.0145)})}
function livre15(M,x,y,z,{ry=0,rx=0,rz=0,w=.20,d=.27,cuir=0x7a2420,page=0xf4e8cc,encre=0x4a3a34,lettre=0xb8332c,signet=0xc52323,lignes=9,image=null}={}){M.at(x,y,z,ry,()=>{
 for(const s of [-1,1])pave13(M,s*(w*.5+.006),.005,0,w+.016,.010,d+.024,cuir,g9.cuir,{b:.003});M.lathe(0,.006,0,[[.013,-d/2-.010],[.015,0],[.013,d/2+.010]],cuir,g9.cuir,8,{rx:PI/2})
 const Y=u=>.012+.030*sin(PI*min(1,u*.86+.10))**.75;for(const s of [-1,1]){const f=(u,v)=>[s*u*w,Y(u)+.0015*sin(v*9+s)*u,(v-.5)*d];nappe13(M,7,2,f,page,g9.mat,{k:(u,v)=>.70+.34*min(1,u*3)});for(const q of [0,1])face13(M,[0,.18,.42,.70,1].map(u=>f(u,q)).concat([[s*w,.010,(q-.5)*d],[0,.010,(q-.5)*d]]),[0,0,q?1:-1],[[0,0],[.03,.03],[.08,.03],[.14,.03],[.2,.02],[.2,0],[0,0]],mixColor(page,0x9a7a4a,.32),g9.mat);face13(M,[f(1,0),f(1,1),[s*w,.010,d/2],[s*w,.010,-d/2]],[s,0,0],[[0,.02],[.27,.02],[.27,0],[0,0]],mixColor(page,0x9a7a4a,.32),g9.mat)
  const p=(a,b)=>{const u=clamp(s>0?1-a:a),v=clamp(1-b),P=f(u,v),e=.03,t9=v13.moins(f(min(1,u+e),v),f(max(0,u-e),v));return {p:P,n:v13.un([-t9[1]*Math.sign(t9[0]||1),abs(t9[0]),0])}},g=s>0;if(image&&!g){image(M,(a,b)=>p(.5+a*.42,.5+b*.42))}else for(let i=0;i<lignes;i++){const b=.10+.82*i/lignes,a0=g&&i<3?.36:.12,a1=.88-((i*37+(g?5:11))%7)*.035;fil15(M,[0,1,2,3].map(k=>[mix(a0,a1,k/3),b]),p,.0034,encre,{l:g9.mat,dz:.0012})}
  if(g){tache15(M,[[.12,.07],[.31,.07],[.31,.30],[.12,.30]],p,lettre,{l:g9.mat,dz:.0014});tache15(M,[[.165,.12],[.265,.12],[.215,.26]],p,0xf0c65a,{l:g9.metal,dz:.0022})}}
 galon13(M,[[.004,Y(.02)+.004,d*.46],[.008,Y(.05)+.004,0],[.012,Y(.05)+.004,-d*.48],[.018,.010,-d*.56],[.022,-.012,-d*.62]],.010,[0,1,-.1],signet,g9.etoffe,{dz:.001})},{rx,rz})}
function lutrin15(M,x,z,ry,{h=1.06,bois=noyer13,clair=chene13,livre={}}={}){let f=null;M.at(x,0,z,ry,()=>{for(let i=0;i<3;i++)M.at(0,0,0,i*tau/3+PI,()=>M.at(-.020,0,0,PI/2,()=>decoupe13(M,[[.020,.20],...souple15([[.075,.150],[.130,.075],[.205,.050],[.245,.030]],2),[.262,.012],[.255,0],[.190,0],...souple15([[.150,.030],[.090,.060],[.020,.070]],2)],.040,bois,{b:.005})));M.lathe(0,0,0,[[.030,.055],[.046,.075],[.046,.20],[.030,.225],[.050,.250],[.050,.268],[.026,.290]],bois,g9.bois,12);M.lathe(0,0,0,[[.024,.285],[.034,.325],[.040,.385],[.036,.450],[.024,.530],[.018,.600],[.030,.612],[.030,.630],[.018,.642],[.021,.720],[.018,h-.172]],clair,g9.bois,11);M.lathe(0,h-.185,0,[[.026,0],[.046,.020],[.030,.036],[.036,.060],[.058,.090],[.030,.110],[.030,.150]],bois,g9.bois,12)
  M.at(0,h,-.010,0,()=>{pave13(M,0,0,0,.56,.026,.40,bois,g9.bois);for(const s of [-1,1])pave13(M,s*.272,.012,0,.020,.018,.40,clair,g9.bois);pave13(M,0,.026,-.196,.56,.052,.022,clair,g9.bois);frise12(M,0,.022,-.2076,.50,.030,orn9.feuilles,clair,g9.bois);livre15(M,0,.014,.006,{w:.225,d:.315,...livre})},{rx:-.52});
  M.strand(courbe29([[.250,h-.050,-.05],[.330,h-.060,-.04],[.365,h-.010,-.03],[.360,h+.040,-.03]],3),()=>.0055,0xd9a441,g9.metal,5);const [X,Y,Z]=[.360,h+.044,-.03];M.lathe(X,Y,Z,[[.010,0],[.036,.010],[.040,.016],[.018,.014],[.017,.030],[.014,.030]],0xd9a441,g9.metal,10);f=feu15(M,X,cire13(M,X,Y+.020,Z,.115,.0145,3),Z)});return f}
const patere15=(M,x,y,z,w,L,{bois=noyer13,clair=chene13}={})=>M.at(x,y,z,0,()=>{decoupe13b15(M,w,bois);for(const u of L){M.lathe(u,-.010,-.024,[[.020,0],[.024,.008],[.012,.016],[.010,.055],[.013,.066],[.024,.078],[.026,.090],[.018,.104],[0,.110]],clair,g9.bois,7,{rx:-PI/2})}})
const decoupe13b15=(M,w,c)=>{M.at(0,0,-.024,0,()=>decoupe13(M,miroir15([...souple15([[0,.085],[w*.10,.074],[w*.22,.056],[w*.40,.060],[w/2-.03,.052]],2),[w/2,.040],[w/2,-.052],[0,-.060]]),.024,c,{b:.005,dos:false}))}
const cape15=(M,x,y,z,{w=.44,h=1.0,c=0x2f5f7a,d=0xe0b04c,plis=4,col=true,biais=0}={})=>{const f=(u,v)=>{const a=u*2-1,W=mix(.050,w/2,min(1,v*1.5)**.62)*(1-.10*v*v),e=.012+.034*min(1,v*1.8),k=cos(a*PI*plis+v*1.1);return [x+a*W+biais*v*.12+.012*sin(v*5+a*2),y+.012-v*h*(1-.05*a*a),z-.030-.020*(1-v)*(1-a*a)-e*(.5+.5*k)*(1-.55*abs(a))]};nappe13(M,plis*5,7,f,c,g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.70+.34*(.5+.5*cos((u*2-1)*PI*plis+v*1.1))});galon13(M,Array.from({length:plis*5+1},(_,i)=>f(i/plis/5,.965)),.040,Array.from({length:plis*5+1},()=>[0,0,-1]),d,g9.etoffe,{dz:.005});if(col){M.lathe(x,y-.012,z-.052,[[.030,-.030],[.050,-.012],[.054,.010],[.040,.026]],d,g9.velours,10,{sz:.55});clou13(M,[x,y-.030,z-.086],[0,0,-1],.012,or13b,g9.metal,7)}}
const chapeau15=(M,x,y,z,{c=0x5a4632,ruban=0xa8322c,plume=0xf0e2c0,rx=0,ry=0,rz=0,s=1}={})=>M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.196,.018],[.206,.022],[.200,.030],[.150,.018],[.108,.016],[.106,.040],[.102,.090],[.086,.122],[.050,.128],[.030,.112],[0,.108]],c,g9.velours,16,{sx:1.02,sz:.94});M.lathe(0,0,0,[[.1095,.022],[.1105,.034],[.1075,.052]],ruban,g9.etoffe,16,{sx:1.02,sz:.94});if(plume!==null&&typeof plume13==='function')plume13(M,[[.100,.034,-.030],[.140,.110,.020],[.130,.190,.090],[.060,.230,.160]],.030,plume)},{rx,rz,s})
const panier15=(M,x,y,z,{r=.20,h=.20,c=0xb98a4c,c2=0x8f6534,anse=false,n=16}={})=>{for(let j=0;j<6;j++){const u=j/6,v=(j+1)/6,R9=q=>r*mix(.76,1,q**.7);for(let i=0;i<n;i++){const a=i*tau/n,b=(i+1)*tau/n,k=(i+j)%2,e=k?.010:.002,P=(h9,q,o)=>[x+sin(h9)*(R9(q)+o),y+q*h,z+cos(h9)*(R9(q)+o)],m=(a+b)/2;M.color(k?c:c2);facette9(M,[P(a,u,.001),P(m,u,e),P(m,v,e),P(a,v,.001)],[sin(a-.1),-.1,cos(a-.1)],[[0,0],[.03,0],[.03,.03],[0,.03]],g9.etoffe,[.72,.86,1.04,.90]);facette9(M,[P(m,u,e),P(b,u,.001),P(b,v,.001),P(m,v,e)],[sin(b+.1),-.1,cos(b+.1)],[[0,0],[.03,0],[.03,.03],[0,.03]],g9.etoffe,[.86,.72,.90,1.04])}}M.lathe(x,y+h,z,[[r-.012,-.004],[r+.014,-.010],[r+.018,.004],[r+.002,.016],[r-.014,.006],[r-.012,-.004]],c,g9.etoffe,n);M.lathe(x,y+h,z,[[r-.012,0],[r*.76,-h+.010],[0,-h+.012]],c2,g9.etoffe,n);if(anse)M.strand(Array.from({length:9},(_,i)=>{const a=PI*i/8;return [x+cos(a)*r,y+h+sin(a)*r*1.15,z]}),()=>.013,c,g9.etoffe,6)}
const corde15=(M,x,y,z,{r=.17,e=.021,n=5,c=0xc7a56c}={})=>{for(let i=0;i<n;i++){const q=r-(i%2)*.014-.006*((i*3)%4),Y=y+e*(1+i*1.52);M.lathe(x+.008*sin(i*2),Y,z+.008*cos(i*3),[[q-e,0],[q,-e],[q+e,0],[q,e],[q-e,0]],i%2?c:mixColor(c,0x6a4a24,.22),g9.etoffe,20)}M.strand(courbe29([[x+r,y+e*(1+(n-1)*1.52),z],[x+r+.05,y+e*3,z-.09],[x+r+.02,y+e,z-.20],[x+r-.12,y+e*.9,z-.27]],3),()=>e*.92,c,g9.etoffe,6)}
function coffre15(M,{w=.9,d=.48,h=.62,c=chene13,bois=noyer13,fer=0x4a4652}={}){const X=w/2,Z=d/2,Hb=h-Z*.72;M.box(0,.045,0,w+.02,.09,d+.02,bois,g9.bois);listel15(M,0,.078,-Z-.008,w+.02,.026,.018,bois);M.box(0,(Hb+.115)/2,.012,w-.012,Hb-.065,d-.030,bois,g9.bois,{skip:'tuf'});const n=max(2,Math.round(w/.34));for(let i=0;i<n;i++)panneau13(M,-X+w*(i+.5)/n,(Hb+.10)/2,-Z+.004,w/n,Hb-.10,{c:bois,c2:c,b:.044,chevilles:false})
 for(const s of [-1,1])M.at(s*(X-.004),0,0,s*-PI/2,()=>panneau13(M,0,(Hb+.10)/2,0,d-.02,Hb-.10,{c:bois,c2:c,b:.05,chevilles:false}));const L=(u,e=0)=>{const a=-PI/2+u*PI;return [0,Hb+.018+cos(a)*(Z*.72+e),sin(a)*(Z+.012+e)]};nappe13(M,2,12,(u,v)=>{const p=L(v);return [(u-.5)*(w+.030),p[1],p[2]]},c,g9.planche,{centre:[0,Hb-.1,0],mes:[X,d*.75]});for(const s of [-1,1])plein13(M,Array.from({length:13},(_,i)=>{const p=L(i/12);return [p[2],p[1]]}),0,bois,g9.bois,{pose:(a,b)=>[s*(X+.015),b,a],N:[s,0,0]})
 listel15(M,0,Hb-.006,-Z-.010,w+.036,.026,.014,bois);for(const s of [-.62,.62]){const P=Array.from({length:9},(_,i)=>{const p=L(i/8,.003);return [s*X,p[1],p[2]]}),N=P.map(p=>v13.un([0,(p[1]-Hb)/(Z*.72)**2,p[2]/Z**2]));galon13(M,P,.052,N,fer,g9.metal,{dz:.0010});for(let i=1;i<8;i+=2)clou13(M,v13.plus(P[i],N[i],.002),N[i],.0085,0xb8862f,g9.metal,6);galon13(M,[[s*X,Hb-.01,-Z-.002],[s*X,.10,-Z-.002]],.052,[0,0,-1],fer,g9.metal,{dz:.0012});for(const y of [.14,Hb*.55,Hb-.05])clou13(M,[s*X,y,-Z-.004],[0,0,-1],.0085,0xb8862f,g9.metal,6)}
 M.at(0,Hb-.035,-Z-.020,0,()=>{decoupe13(M,miroir15([[0,.062],[.040,.050],[.044,-.010],[.030,-.044],[0,-.062]]),.010,0xc98f3c,{l:g9.metal,b:.003,dos:false});aplat13(M,rond13(0,-.008,.0085,7),0x1c1414,-.0016,{g:g9.mat});aplat13(M,[[-.004,-.010],[.004,-.010],[.006,-.032],[-.006,-.032]],0x1c1414,-.0016,{g:g9.mat})});for(const s of [-1,1])M.strand(courbe29([[s*(X+.006),Hb*.72,-.075],[s*(X+.034),Hb*.62,-.055],[s*(X+.036),Hb*.58,0],[s*(X+.034),Hb*.62,.055],[s*(X+.006),Hb*.72,.075]],3),()=>.0085,fer,g9.metal,6)}
const tablette15=(M,x,y,z,w,d=.20,{c=chene13,bois=noyer13,n=2}={})=>M.at(x,y,z,0,()=>{plateau13(M,[[-w/2,-d],[w/2,-d],[w/2,0],[-w/2,0]],-.026,.026,c,{});for(let i=0;i<n;i++){const u=n===1?0:(i/(n-1)-.5)*(w-.20);M.at(u-.014,-.026,0,PI/2,()=>decoupe13(M,[[0,0],[d*.86,0],...souple15([[d*.80,-.030],[d*.50,-.052],[d*.30,-.095],[.030,-.150]],2),[0,-.165]],.028,bois,{b:.004}))}})
const coupe15=(M,x,y,z,s=1,c=0xd9a441,{cabosse=0,ry=0}={})=>M.at(x,y,z,ry,()=>{tour13(M,[[.052,0,c],[.056,.008,c],[.030,.022,c],[.012,.040,c],[.019,.058,c],[.012,.074,c],[.040,.098,c]],9,{g:g9.metal});tour13(M,[[.040,.098,c],[.066,.140,c],[.074,.190,c],[.080,.232,c],[.086,.240,c],[.074,.236,c],[.050,.130,c]],12,{g:g9.metal,cotes:6,creux:.05+cabosse*.09});for(const k of [-1,1])M.strand(courbe29([[k*.068,.215,0],[k*.108,.222,0],[k*.106,.165,0],[k*.058,.128,0]],2),()=>.0068,c,g9.metal,5)},{s})
const banniere15=(M,x,y,z,w,h,c,motif='heaume',c2=0xf0dfb8,c3=0xe0b04c)=>{const f=(u,v)=>{const a=u-.5;return [x+a*w,y-v*h+(v>.8?-(v-.8)*h*.55*(1-abs(a)*2):0),z-.030-.016*sin(u*9.4+v*1.2)*(.3+v)]};nappe13(M,10,6,f,c,g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.88+.16*sin(u*9.4+v*1.2+1.4)});const p=(a,b)=>{const u=clamp(.5+a*.5),v=clamp(.44-b*.40*w/h*1.05);const q=f(u,v);return {p:[q[0],q[1],q[2]-.002],n:[0,0,-1]}};motifs15[motif](M,p,c2,c3,.80);for(const s of [.035,.965])galon13(M,Array.from({length:7},(_,i)=>f(s,i/6)),.022,[0,0,-1],c3,g9.etoffe,{dz:.003});frange13(M,Array.from({length:7},(_,i)=>f(i/6,1)),.055,{c:c3,c2,pas:.022,tete:.018});M.cyl(x,y+.012,z-.032,.013,.013,w+.16,noyer13,g9.bois,8,{rz:PI/2});for(const s of [-1,1])M.lathe(x+s*(w/2+.08),y+.012,z-.032,[[.013,0],[.026,.012],[.014,.026],[.022,.042],[0,.062]],0xd9a441,g9.metal,8,{rz:-s*PI/2})}
const fanions15=(M,P,C,{pas=.17,h=.17}={})=>{const L=courbe29(P,5),Q=pas13(L,pas);M.strand(L,()=>.0045,0xc9a870,g9.etoffe,4);Q.forEach((q,i)=>{const n=Q[min(Q.length-1,i+1)],p=Q[max(0,i-1)],d=v13.un(v13.moins(n,p)),e=pas*.40;M.color(C[i%C.length]);for(const s of [-1,1])facette9(M,[v13.plus(q,d,-e),v13.plus(q,d,e),[q[0]+.012*sin(i*2),q[1]-h,q[2]-.012*cos(i*2.3)]].map(t9=>[t9[0],t9[1],t9[2]+s*.0012]),[0,.1,s],[[0,0],[pas*.8,0],[pas*.4,h]],g9.etoffe,[1.05,1.05,.85])})}
const toise15=(M,x,y,z,h,N,{c=0xe9d9b4,bois=noyer13}={})=>M.at(x,y,z,0,()=>{decoupe13(M,miroir15([...souple15([[0,h+.10],[.05,h+.085],[.09,h+.02]],2),[.095,h],[.095,.02],[.075,0],[0,0]]),.020,c,{b:.004,dos:false});marque15(g9.mat,()=>motifs15.coeur(M,mur15(0,h+.015,-.0212,.050),0xb8483a,0xe0b04c));for(let i=1;i<h/.05;i++)trait15(M,[[.090,i*.05],[.090-(i%2?.018:.034),i*.05]],-.0212,.0018,0x5a3a28);N.forEach(([v,t9],i)=>{trait15(M,[[.050,v],[-.080,v+.002]],-.0214,.0030,i===N.length-1?0xb8332c:0x3a4a7a);ecrit15(M,t9,.030,v+.008,.030,-.0214,{c:0x3a2a24,w:.0020})});for(const v of [.05,h-.04])clou13(M,[0,v,-.021],[0,0,-1],.008,or13b,g9.metal,6)})
const tonneau15=(M,x,y,z,{r=.26,h=.62,c=chene13,plein=0x3a2418,fer=0x4a4652}={})=>{const n=14,B=v=>r*(.86+.14*sin(PI*(.10+.80*v)))/.98;for(let i=0;i<n;i++)M.lathe(x,y,z,[0,.25,.5,.75,1].map(v=>[B(v),v*h]),mixColor(c,i%3?0x5a3420:0xd9a468,.10+.10*((i*5)%3)),g9.bois,1,{from:tau*(i+.03)/n,arc:tau*.94/n});M.lathe(x,y,z,[0,.25,.5,.75,1].map(v=>[B(v)-.010,v*h]),mixColor(c,0x1a0e08,.72),g9.mat,n);M.lathe(x,y,z,[[B(1),h],[B(1)-.022,h+.002],[B(1)-.024,h-.05],[0,h-.052]],plein,g9.mat,n);for(const v of [.10,.50,.90])M.lathe(x,y+v*h,z,[[B(v)-.004,-.020],[B(v)+.007,-.018],[B(v)+.007,.018],[B(v)-.004,.020]],fer,g9.metal,n)}
const fichee15=(M,x,y,z,{rx=0,rz=0,ry=0,c=0xc99a62,fil=0x24406f}={})=>M.at(x,y,z,ry,()=>{M.box(0,-.13,0,.046,.26,.014,c,g9.bois,{skip:'b'});pave13(M,0,.012,0,.170,.028,.034,mixColor(c,0x5a3420,.35),g9.bois,{b:.006});M.lathe(0,.024,0,[[.015,0],[.018,.045],[.014,.100],[.013,.112]],fil,g9.cuir,6);M.ball(0,.150,0,.024,.024,.024,mixColor(c,0x5a3420,.25),g9.bois,7)},{rx,rz})
const bottes15=(M,x,z,ry,{c=0x4a3024,s=1,revers=0x8a5a38}={})=>M.at(x,0,z,ry,()=>{for(const q of [-1,1])M.at(q*.085,0,q*.022,q*-.12,()=>{M.lathe(0,0,0,[[.052,.020],[.056,.075],[.050,.150],[.058,.250],[.066,.300]],c,g9.cuir,8,{sz:1.12});M.lathe(0,0,0,[[.066,.255],[.074,.262],[.076,.305],[.066,.310],[0,.250]],revers,g9.cuir,8,{sz:1.12});M.ball(0,.046,-.058,.050,.044,.100,c,g9.cuir,8);M.box(0,.010,-.035,.092,.020,.215,0x2a1c16,g9.cuir,{soft:.3})},{rz:q*(q>0?.05:.02)})},{s})
const gueridon15=(M,x,z,{r=.26,h=.60,c=chene13,p=noyer13}={})=>{M.lathe(x,0,z,[[r*.90,h-.034],[r*.98,h-.026],[r,h-.012],[r*.985,h-.002],[r*.93,h],[r*.90,h-.006],[0,h-.006]],c,g9.bois,20);M.lathe(x,0,z,[[.030,.10],[.052,.13],[.030,.18],[.040,.26],[.026,.36],[.022,.44],[.038,h-.09],[.070,h-.034]],p,g9.bois,10);for(let i=0;i<3;i++){const a=i*tau/3+.5,s=sin(a),k=cos(a);M.strand(courbe29([[x+s*.020,.150,z+k*.020],[x+s*.090,.135,z+k*.090],[x+s*.150,.055,z+k*.150],[x+s*.195,.014,z+k*.195]],2),u=>.024-.009*u,p,g9.bois,6)}}
function dais15(M,x,z,w,d,y0,y1,c=0xa8343a,c2=0xf0e2c2,{bois=noyer13,faite=.42,n=8,coins='1111'}={}){const X=w/2,Z=d/2;for(let i=0;i<4;i++){if(coins[i]!=='1')continue;const sx=i%2?1:-1,sz=i<2?-1:1;M.lathe(x+sx*X,0,z+sz*Z,[[.024,y0],[.030,y0+.03],[.018,y0+.06],[.018,y1-.05],[.028,y1-.03],[.016,y1]],bois,g9.bois,7);M.lathe(x+sx*X,y1,z+sz*Z,[[.012,0],[.026,.024],[.012,.052],[0,.070]],0xd9a441,g9.metal,7);if(sz<0){const c9=i%2?c:0x24406f;M.strand([[x+sx*X,y1+.06,z+sz*Z],[x+sx*X,y1+.30,z+sz*Z]],()=>.0045,bois,g9.bois,4);M.color(c9);for(const s of [-1,1])facette9(M,[[x+sx*X,y1+.29,z+sz*Z+s*.001],[x+sx*X,y1+.17,z+sz*Z+s*.001],[x+sx*X-sx*.19,y1+.225,z+sz*Z+.03+s*.001]],[0,0,s],[[0,0],[0,.12],[.19,.06]],g9.etoffe)}}
 for(let i=0;i<n;i++)for(const s of [-1,1])nappe13(M,1,3,(u,v)=>{const a=(i+u)/n,e=1-v;return [x-X-.03+(w+.06)*a,y1+faite*v-.045*sin(PI*v)-.022*sin(PI*a)*(1-v),z+s*(Z+.03)*e]},i%2?c2:c,g9.etoffe,{vers:[0,.6,s*.6],k:(u,v)=>.88+.16*v});
 for(const s of [-1,1])for(let i=0;i<n;i++){const a=x-X-.03+(w+.06)*i/n,b=a+(w+.06)/n,zz=z+s*(Z+.032),q=[[a,y1+.004,zz],[b,y1+.004,zz],[b,y1-.10,zz],[(a+b)/2,y1-.155,zz],[a,y1-.10,zz]];for(const k of [-1,1]){M.color(i%2?c2:c);facette9(M,q.map(p=>[p[0],p[1],p[2]+k*.0015]),[0,0,k],q.map(p=>[p[0]-a,p[1]-y1]),g9.etoffe,[1.05,1.05,.92,.86,.92])}}
 galon13(M,[[x-X-.03,y1-.004,z-Z-.036],[x+X+.03,y1-.004,z-Z-.036]],.022,[0,0,-1],0xe0b04c,g9.etoffe,{o:orn9.corde});for(const s of [-1,1]){M.color(c);for(const k of [-1,1])facette9(M,[[x+s*(X+.03)+k*.001,y1,z-Z-.03],[x+s*(X+.03)+k*.001,y1,z+Z+.03],[x+s*(X+.03)+k*.001,y1+faite,z]],[k,0,0],[[0,0],[d,0],[d/2,faite]],g9.etoffe,[.9,.9,1.1])}}
//@@ chezeux.js
'use strict'
class Huchier15 extends Orfevre{
 constructor(r=null){super();this.feux=[];this.atres=[];this.salle=r}
 cyl(x,y,z,a,b,h,c,l,n,o){if(c===0xfff4dc&&a===.026&&h===.12){feu15(this,x,cire13(this,x,y-.06,z,.118,.0185,this.feux.length+1),z);return this}return super.cyl(x,y,z,a,b,h,c,l,n,o)}
 ball(x,y,z,a,b,d,c,l,n,o){if(c===0xffa94a&&b===.038&&o?.glow)return this;return super.ball(x,y,z,a,b,d,c,l,n,o)}
 box(x,y,z,w,h,d,c,l=0,o={}){const m=min(w,h,d);if((l===3||l===11)&&m>=.030&&w*h+h*d+w*d>.075&&!o.taper&&!o.glow&&!o.skip&&!o.sway)return pave13(this,x,y,z,w,h,d,c,l===11&&m<.20?g9.planche:g9.bois,{rx:o.rx||0,ry:o.ry||0,rz:o.rz||0});return super.box(x,y,z,w,h,d,c,l,o)}
}
const feu15=(M,x,y,z,k=1)=>{if(M.feux){const p=M.point(x,y,z);M.feux.push([p.x,p.y,p.z,k])}return [x,y,z]}
function atre15(r,cote,u,{l=.98,d=.72,hotte=27,jambe=20,bois=0x5a3626,clair=0x9a6a3c,manteau=1.30,chaudron=0xc9713c,s=.86}={}){
 const m=murDe(r,cote),c=cos(m.ry),q=sin(m.ry),X=m.x+c*u,Z=m.z-q*u,zf=-d,o=l*.60,zc=-d*.56,H=r.h+.12,g=group(town),F=new Parement(),M=new Mason();g.userData.face=[m.nx,m.nz];r.walls.push(g);r.atre=g;r[r.k==='chez'?'feu15':'foyer']={x:X-r.x+q*zc,y:.13,z:Z-r.z+c*zc,nx:-m.nx,nz:-m.nz}
 F.at(X,0,Z,m.ry,()=>{const L=l+.24,D=d+.40
  F.face([[-L,.08,-D+.03],[L,.08,-D+.03],[L,.08,zf],[-L,.08,zf]],[0,1,0],22,{k:[.92,.92,1,1]});F.face([[-L,0,-D],[L,0,-D],[L,.08,-D+.03],[-L,.08,-D+.03]],[0,0,-1],22,{k:[.6,.6,.95,.95]});for(const s of [-1,1]){F.face([[s*(L+.03),0,-D],[s*(L+.03),0,0],[s*L,.08,0],[s*L,.08,-D+.03]],[s,0,0],22,{k:[.6,.6,.95,.95]});F.face([[s*l,.08,zf],[s*L,.08,zf],[s*L,.08,0],[s*l,.08,0]],[0,1,0],22,{k:.8})}
  F.face([[-o*.82,.08,-.12],[o*.82,.08,-.12],[o*.82,manteau,-.12],[-o*.82,manteau,-.12]],[0,0,-1],21,{z:[.30,.30,1,1]});for(const s of [-1,1])F.face([[s*o,.08,zf],[s*o*.82,.08,-.12],[s*o*.82,manteau,-.12],[s*o,manteau,zf]],[-s,0,0],20,{z:[.10,.35,1,.80]})
  F.face([[-o,.082,zf],[o,.082,zf],[o*.82,.082,-.12],[-o*.82,.082,-.12]],[0,1,0],20,{z:[.25,.25,.6,.6]});F.face([[-o,manteau-.04,zf],[o,manteau-.04,zf],[o*.82,manteau,-.12],[-o*.82,manteau,-.12]],[0,-1,0],20,{z:1,k:.4})
  for(const s of [-1,1]){const w=l-o,x=s*(o+w/2);F.pave(x,manteau*.53,zf/2,w,manteau*.92,-zf,jambe,'flr',{z:[.12,.12,.30,.30]});F.pave(x,.17,zf/2-.03,w+.07,.18,-zf+.06,26,'flrt');for(const [y,e,h] of [[manteau-.30,.10,.08],[manteau-.215,.17,.08],[manteau-.13,.24,.09]])F.pave(x,y,zf-e/2,w+.05,h,e,26,'flrtu')}
  F.face([[-o,manteau-.09,zf],[o,manteau-.09,zf],[o,manteau,zf],[-o,manteau,zf]],[0,0,-1],20,{z:.9})
  const y0=manteau+.31,w0=l*.94,w1=l*.58,z0=zf*.90,z1=zf*.46,n=5;for(let j=0;j<n;j++){const a=j/n,b=(j+1)/n,W=v=>mix(w0,w1,v**.8),E=v=>mix(z0,z1,v**.8),Y=v=>mix(y0,H,v),k=v=>.5*max(0,1-v*2.8);for(let i=0;i<4;i++){const e=(t9,v)=>[mix(-W(v),W(v),t9),Y(v),E(v)],f=(t9,v)=>k(v)*(1-(2*t9-1)**2);F.face([e(i/4,a),e((i+1)/4,a),e((i+1)/4,b),e(i/4,b)],[0,.2,-1],hotte,{z:hotte===20?[f(i/4,a),f((i+1)/4,a),f((i+1)/4,b),f(i/4,b)]:0,k:hotte===20?1:[1-.5*f(i/4,a),1-.5*f((i+1)/4,a),1-.4*f((i+1)/4,b),1-.4*f(i/4,b)]})}for(const s of [-1,1])F.face([[s*W(a),Y(a),E(a)],[s*W(a),Y(a),0],[s*W(b),Y(b),0],[s*W(b),Y(b),E(b)]],[s,.2,0],hotte,{k:.86})}
  F.pave(0,y0-.03,zf*.50,l*2.02,.10,-zf*1.0,26,'flrt');F.pave(0,H-.10,z1*.6,l*1.3,.11,-z1*1.2,26,'flrtu')
  F.at(0,.085,zc,0,()=>M.at(X,0,Z,m.ry,()=>M.at(0,.085,zc,0,()=>lit9(F,M,s*.92))))})
 M.at(X,0,Z,m.ry,()=>{const y=manteau+.10;M.box(0,y,zf-.055,l*2.26,.19,.34,bois,3);M.box(0,y-.125,zf-.02,l*1.44,.05,.24,mixColor(bois,0,.25),3);M.box(0,y+.125,zf*.62-.08,l*2.42,.07,-zf*.98,clair,3);M.box(0,y+.082,zf-.075,l*2.34,.035,.37,mixColor(bois,0,.2),3);for(let i=-3;i<=3;i++){M.ball(i*l*.33,y,zf-.232,.028,.028,.016,brass,0,8);if(i%2)M.at(i*l*.33,y,zf-.228,0,()=>{for(let k=0;k<4;k++)M.box(0,0,0,.085,.014,.007,brass,0,{rz:k*PI/4})})}
  for(const s of [-1,1])M.at(s*o*.62,.08,zf-.02,0,()=>{for(const k of [-1,1])M.strand([[k*.08,0,0],[k*.07,.055,0],[k*.02,.10,0],[0,.105,0]],()=>.012,iron,0,6);M.strand([[0,.10,0],[0,.25,-.01],[0,.37,0]],v=>.016-.004*v,iron,0,7);M.lathe(0,.365,0,[[.010,0],[.030,.010],[.034,.040],[.022,.070],[0,.082]],brass,0,11);M.strand([[0,.11,0],[0,.12,.10],[0,.11,-zf*.55],[0,.02,-zf*.62]],()=>.013,iron,0,6)})
  for(const [z,k] of [[zf*.66,0],[zf*.40,1]]){const x=-l-.06;M.cyl(x+.02,.90,z,.007,.007,.05,iron,0,5,{rz:PI/2});M.cyl(x,.58,z,.0078,.0078,.60,iron,0,6);M.ball(x,.89,z,.015,.020,.015,brass,0,8);if(k)M.box(x,.27,z,.011,.13,.10,iron,0);else M.strand([[x,.30,z],[x,.24,z+.005],[x,.23,z+.045]],()=>.008,iron,0,5)}})
 F.build(g,{cast:false});M.build(g)
 if(chaudron!==null&&!R.software){const [cx,cz]=[l+.02,zf-.22],k=metier9();k.at(X+c*cx+q*cz,.08,Z-q*cx+c*cz,m.ry,()=>{k.lathe(0,0,0,[[0,.010],[.085,.010],[.140,.045],[.165,.112],[.154,.185],[.134,.214],[.143,.230],[.136,.235],[.127,.215],[.145,.170],[.150,.110],[.122,.052],[0,.036]],chaudron,g9.metal,18);k.strand(Array.from({length:9},(_,i)=>{const v=PI*i/8;return [.148*cos(v),.20+.045*sin(v),.13*sin(v)]}),()=>.0065,0x4a4652,g9.metal,5)});k.build(g,{cast:false})}
 if(!R.software)flammes9(g,X+q*zc,.11,Z+c*zc,s,u*.37+X*.13);else (r.flames??=[]).push(flammesSimples(g,X+q*zc,.18,Z+c*zc));return g}
{
 const neuf=(k,fn)=>{const a=meubler[k];meubler[k]=(M,...q)=>M instanceof Huchier15?fn(M,...q):a(M,...q)},fonce=(c,k=.25)=>mixColor(c,0x1c0f0a,k),pale=(c,k=.25)=>mixColor(c,0xffe2b0,k)
 neuf('lit',(M,x,z,ry,{w=1.05,l=1.95,c=0x7a2a8c,drap=0xfdf8ee,bois=0x7a4a2c,tete=1.15,pied=.62,defait=false,...o}={})=>M.at(x,0,z,ry,()=>lit15(M,{w,l,tete,pied,bois:fonce(bois,.18),clair:pale(bois,.10),C:[c,pale(c,.62),mixColor(c,0xd99a4a,.42)],drap,defait:defait?1:0,...o})))
 neuf('table',(M,x,z,ry,w,d,h=.76,c=0xb07a45,c2=0x6a4027)=>M.at(x,0,z,ry,()=>{if(w>=1.25)table15(M,{w,d,h,bois:fonce(c2,.10),clair:pale(c2,.12),dessus:c});else{const X=w/2-.09,Z=d/2-.09;plateau13(M,rect13(w,d,.02),h-.045,.045,c,{lt:g9.planche});for(const s of [-1,1]){for(const q of [-1,1])pied15(M,s*X,q*Z,h-.045,.036,fonce(c2,.10));pave13(M,s*X,h-.095,0,.024,.085,2*Z-.04,c2,g9.bois);pave13(M,0,h-.095,s*Z,2*X-.04,.085,.024,c2,g9.bois)}}}))
 neuf('chaise',(M,x,z,ry,c=0x8a5a34,coussin=null,h=.47)=>M.at(x,0,z,ry,()=>chaise15(M,{h,c:pale(c,.08),p:fonce(c,.22),coussin,motif:['rose','etoile','coeur','lacis'][floor(abs(x*3+z*5))%4]})))
 neuf('tabouret',(M,x,z,c=0xa9713f,h=.46)=>tabouret15(M,x,z,{h,c,p:fonce(c,.35),ry:x*2+z}))
 neuf('fauteuil',(M,x,z,ry,c,bois=0x5a3626)=>M.at(x,0,z,ry,()=>fauteuil15(M,{c,bois,plaid:{c:mixColor(c,0x2a3a5a,.55)}})))
 neuf('etagere',(M,x,y,z,ry,w,n,pas,fn,c=0x8a5a34,p=.3)=>M.at(x,y,z,ry,()=>{for(let k=0;k<n;k++){M.at(0,k*pas-.0225,0,0,()=>plateau13(M,rect13(w,p),0,.045,c,{}));fn(k,k*pas+.024)}const H=(n-1)*pas+.12;for(const s of [-1,1])M.at(s*(w/2+.02)-.0225,-.06,0,PI/2,()=>decoupe13(M,[[-p/2,0],...souple15([[p*.34,0],[p*.46,.05],[p*.40,H*.30],[p*.48,H*.55],[p*.38,H*.86],[p*.44,H+.02]],2),[p*.30,H+.07],[-p/2,H+.10]],.045,fonce(c),{b:.005}))}))
 neuf('tapis',(M,x,z,w,d,L,ry=0)=>tapis15(M,x,z,w-.08,d,{ry,fond:L[0],bord:L[1]??fonce(L[0]),fil:L[2]??0xe0b04c,frange:L[3]??0xf0dfb8,motifs:w>2.2?['etoile','rose','etoile']:['rose'],c:L[2]??0xf0dfb8,c2:L[1]??0xe0b04c,s:min(.30,d*.16)}))
 neuf('rond',(M,x,z,r,L)=>rond15(M,x,z,r-.05,{bord:L[0],fil:L[1],fond:L[2]??fonce(L[0],-.2),clair:pale(L[1],.4)}))
 neuf('rideau',(M,x,y,z,ry,w,h,L,vent=0)=>M.at(x,y,z,ry,()=>rideau15(M,w,h,L)))
 neuf('atre',(M,x,z,ry,o={})=>{M.atres.push([x,z,ry,o])})
 neuf('poele',(M,x,z,ry,c=0x3f7f8f,h=3.4)=>M.at(x,0,z,ry,()=>poele15(M,c,h)))
 neuf('armoire',(M,x,z,ry,{w=1.4,h=2.1,c=0x6a4027,p=0x8a5a34,panneau=0x4a6d94}={})=>M.at(x,0,z,ry,()=>armoire15(M,{w,h,bois:c,clair:p,panneau})))
 neuf('coffre',(M,x,z,ry,w=.9,c=0x8a5a34,fer=0x4a4652)=>M.at(x,0,z,ry,()=>coffre15(M,{w,d:.48,h:.66,c,bois:fonce(c,.28),fer:fer===iron?0x4a4652:fer})))
 neuf('cadre',(M,x,y,z,w,h,c,fond,fn)=>{cadre13(M,x,y,z,rect13(w,h),[[.060,0],{c,l:g9.bois},[.060,.018],{c,l:g9.bois,k:1.08},[.046,.032],[.018,.030],{c:pale(c,.35),l:g9.bois,o:orn9.perles},[.004,.022],{c,l:g9.bois,k:.8},[-.004,.010]]);face13(M,[[x-w/2,y-h/2,z-.010],[x+w/2,y-h/2,z-.010],[x+w/2,y+h/2,z-.010],[x-w/2,y+h/2,z-.010]],[0,0,-1],[[-w/2,-h/2],[w/2,-h/2],[w/2,h/2],[-w/2,h/2]],fond,g9.etoffe);fn?.(z-.013)})
 neuf('lustre',(M,x,y,z,r=.55,n=6,c=0x7a4a2c)=>lustre15(M,x,y,z,{r,n,bois:fonce(c,.12),haut:(M.salle?.h??y+.8)-.02}))
 neuf('falot',(M,x,y,z,s=1)=>{lanterne15(M,x,y,z,{s:1.25*s});const h=(M.salle?.h??y+1)-.02,b=y+.49*s;if(h>b+.05&&h-b<2.4)chaine9b(M,x,b,h,z,0x4a4652,.017)})
 neuf('poutres',()=>{})
 const tome=(M,x,y,z,e,h,p,c,rz,or)=>M.at(x,y,z,0,()=>{const Z=-p/2,a=e/2,l=g9.cuir;M.color(c);const m=M.n;for(const [u,w,n,v] of [[-a,Z+.012,-.8,-.6],[-a*.5,Z,-.3,-.95],[a*.5,Z,.3,-.95],[a,Z+.012,.8,-.6]])for(const [q,k] of [[0,.72],[h,1.04]])M.vert(u,q,w,n,0,v,q,u,l,0,0,k);for(let i=0;i<3;i++){facette13(M,m+i*2,m+i*2+1,m+i*2+3);facette13(M,m+i*2,m+i*2+3,m+i*2+2)}M.box(0,h/2,.004,e,h,p-.016,c,l,{skip:'fbu'});if(or)for(const q of [.20,.80])face13(M,[[-a*.7,h*q-.004,Z-.0012],[a*.7,h*q-.004,Z-.0012],[a*.7,h*q+.004,Z-.0012],[-a*.7,h*q+.004,Z-.0012]],[0,0,-1],[[0,0],[e,0],[e,.008],[0,.008]],0xd9a441,g9.metal)},{rz})
 neuf('livres',(M,x,y,z,w,r,{L=[0xa03c33,0x28506f,0x3f7d5a,0xd59a38,0x6d4b8a,0x8a5a34],h=[.24,.36],p=.2}={})=>{let X=x-w/2;while(X<x+w/2-.05){const e=r(.036,.072),H=r(...h);tome(M,X+e/2,y,z,e*.95,H,p,L[floor(r(L.length))],r()<.09?.13:0,r()<.6);X+=e+.003}})
 neuf('oiseau',(M,x,y,z,ry,c,s=1,c2=0xf6ead0)=>M.at(x,y,z,ry,()=>oiseau15(M,c,c2,s)))
 neuf('affaires',(M,x,y,z,r,L)=>{L.forEach(([dx,dz,c,h,R0])=>M.lathe(x+dx,y,z+dz,[[R0*.62,0],[R0*.86,h*.08],[R0,h*.36],[R0*.80,h*.62],[R0*.46,h*.80],[R0*.50,h*.90],[R0*.66,h],[R0*.54,h*.98],[R0*.40,h*.86]],c,g9.email,12))})
}
const oiseau15=(M,c=0x9aa4b4,c2=0x7a8a9a,s=1)=>M.at(0,0,0,0,()=>{sculpte13(M,'oiseau',0,0,0,{s:1.15,c,l:g9.velours,patine:.8,teinte:(x,y,z)=>z<-.088?0xe8a43c:z>.075||abs(x)>.043?c2:y>.115?mixColor(c,c2,.45):c});for(const e of [-1,1]){M.ball(e*.0280,.162,-.0785,.0058,.0064,.0050,0x140e12,g9.email,5);M.strand([[e*.018,.036,0],[e*.019,.006,-.002],[e*.021,.001,-.024]],()=>.0034,0xe07a52,g9.mat,4)}},{s})
const rideau15=(M,w,h,L)=>{const n=max(3,Math.round(w/.085)),f=(u,v)=>{const x=(u-.5)*w*(1-.05*sin(PI*v)),k=cos(u*n*PI);return [x,-v*h,.018-(.020+.014*v)*(.5+.5*k)]};if(L.length<2)nappe13(M,n*2,4,f,L[0],g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.72+.32*(.5+.5*cos(u*n*PI))});else{const m=max(2,Math.round(w/.17));for(let i=0;i<m;i++)nappe13(M,4,4,(u,v)=>f((i+u)/m,v),L[i%L.length],g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.72+.32*(.5+.5*cos((i+u)/m*n*PI))})}galon13(M,Array.from({length:n*2+1},(_,i)=>f(i/n/2,.985)),.030,[0,0,-1],mixColor(L[0],0xffe2a0,.5),g9.etoffe,{dz:.003});M.cyl(0,.03,0,.013,.013,w+.18,0xb98a3c,g9.metal,8,{rz:PI/2});for(const s of [-1,1])M.lathe(s*(w/2+.09),.03,0,[[.013,0],[.026,.010],[.016,.022],[.024,.040],[0,.056]],0xd9a441,g9.metal,9,{rz:-s*PI/2});for(let i=0;i<=min(n,9);i++)ring3(M,(i/min(n,9)-.5)*(w-.04),.018,0,.020,.0030,0xb98a3c,g9.metal,8,{rz:PI/2})}
function poele15(M,c=0x3f7f8f,h=3.4){const k=mixColor(c,0xffffff,.55),d=mixColor(c,0x101820,.30);plateau13(M,rect13(.92,.80,.03),0,.10,0xb9ab90,{l:g9.pierre});for(const s of [-1,1])for(const q of [-1,1])M.lathe(s*.34,.10,q*.28,[[.030,0],[.046,.012],[.040,.050],[.050,.070]],d,g9.email,8);plateau13(M,rect13(.82,.72,.02),.165,.055,d,{l:g9.email});M.box(0,.72,0,.74,1.02,.64,c,g9.email,{skip:'tu',soft:.04})
 for(const [ry,W,D] of [[0,.74,.32],[PI/2,.64,.37],[-PI/2,.64,.37]])M.at(0,0,0,ry,()=>{const n=3,e=W/n;for(let j=0;j<4;j++)for(let i=0;i<n;i++){if(!ry&&i===1&&j<2)continue;const x=-W/2+e*(i+.5),y=.225+.255*(j+.5),q=(i+j)%2?c:k;panneau13(M,x,y,-D-.004,e-.006,.248,{c:q,c2:mixColor(q,0xffffff,.12),b:.018,g:.008,ch:.024,chevilles:false,l:g9.email});marque15(g9.email,()=>motifs15[(i+j)%2?'etoile':'rose'](M,mur15(x,y,-D-.0055,.082),(i+j)%2?k:c,0xe0b04c,.9))}})
 plateau13(M,rect13(.86,.76,.03),1.225,.075,d,{l:g9.email,P:[[-.030,0],{c:d,l:g9.email},[0,.022],{c:k,l:g9.email,o:orn9.oves},[0,.052],{c:d,l:g9.email},[-.020,.075]]});M.lathe(0,1.30,0,[[.30,0],[.31,.030],[.25,.085],[.26,.110],[.16,.200],[.17,.225],[.09,.290],[.085,.310]],c,g9.email,16);const H=h-1.6;if(H>.06){M.cyl(0,1.6+H/2,0,.066,.066,H,0x4a4652,g9.metal,11);for(const y of [1.62,1.6+H*.55])M.lathe(0,y,0,[[.067,-.018],[.075,0],[.067,.018]],0x3a3640,g9.metal,11)}
 M.at(0,.475,-.330,0,()=>{decoupe13(M,miroir15([...souple15([[0,.170],[.07,.160],[.12,.110]],2),[.125,-.150],[0,-.150]]),.020,0x3a3640,{l:g9.metal,b:.004,dos:false});for(let i=-1;i<=1;i++)face13(M,[[i*.062-.020,-.090,-.0022],[i*.062+.020,-.090,-.0022],[i*.062+.020,.060,-.0022],[i*.062,.092,-.0022],[i*.062-.020,.060,-.0022]],[0,0,-1],[[-.02,-.08],[.02,-.08],[.02,.06],[0,.08],[-.02,.06]],0xff8a2a,g9.lueur,{k:[1.25,1.25,.70,.45,.70]});M.ball(.098,-.02,-.012,.012,.012,.010,0xd9a441,g9.metal,7)})}
function armoire15(M,{w=1.4,h=2.1,bois=0x6a4027,clair=0x8a5a34,panneau=0x4a6d94}={}){const X=w/2,d=.55,z=-.225;for(const s of [-1,1])for(const q of [-.20,.27])M.lathe(s*(X-.09),0,q,[[.030,0],[.056,.018],[.060,.050],[.040,.080]],bois,g9.bois,9);M.box(0,(h+.08)/2,.05,w,h-.08,d,bois,g9.bois,{skip:'tuf'});M.box(0,h*.5,-.212,w,h-.10,.012,mixColor(bois,0,.3),g9.bois,{skip:'b'})
 for(const s of [-1,1]){const x=s*w*.246,W=w*.462;for(const [y,H] of [[h*.695,h*.50],[h*.262,h*.355]]){panneau13(M,x,y,z,W,H,{c:bois,c2:clair,b:.060,milieu:mixColor(panneau,clair,.25),chevilles:false});M.mesure?.(0,0);M.demi=0;marque15(g9.mat,()=>{motifs15[H>h*.4?'rose':'coeur'](M,mur15(x,y,z+.0002,min(W,H)*.30),0xf0dfb8,0xd9a23c,.95)})}clou13(M,[s*.040,h*.50,z-.004],[0,0,-1],.016,or13b,g9.metal,8);M.at(s*.040,h*.50-.040,z-.006,0,()=>M.lathe(0,0,0,[[.016,-.003],[.021,0],[.016,.003]],or13b,g9.metal,9,{rx:PI/2}))}
 for(const s of [-1,1])M.at(s*(X+.001),0,.05,s*-PI/2,()=>{for(const [y,H] of [[h*.695,h*.50],[h*.262,h*.355]])panneau13(M,0,y,0,d-.03,H,{c:bois,c2:clair,b:.070,chevilles:false})});listel15(M,0,.075,z-.004,w+.02,.050,.026,bois);plateau13(M,rect13(w+.02,d+.04).map(([a,b])=>[a,b+.045]),h-.02,.125,bois,{P:[[-.010,0],[.004,.018],{o:orn9.oves,c:clair,l:g9.bois},[.020,.052],{c:bois,l:g9.bois},[.062,.082],[.066,.108],[.050,.125]]});M.at(0,h+.095,z-.018,0,()=>decoupe13(M,miroir15([...souple15([[0,.170],[.09,.155],[.17,.085],[.30,.060],[X*.72,.045],[X-.02,.006]],2),[X-.02,0],[0,0]]),.030,bois,{b:.005}));coquille13(M,0,h+.170,z-.022,.056,{c:poirier13,l:g9.bois,n:7})}
for(const [g,L] of [['mur',{violette15:{name:'Tenture violette',price:0,s:16,a:0x5c2f6c,b:0xe0b45a},safranee15:{name:'Chaux safran, filet grenat',price:0,s:11,a:0xefcd8e,b:0x8a2444}}],['bois',{lavoir15:{name:'Bleu de lessive',price:0,a:0x6f97a3,b:0x7fb0bf},grenat15:{name:'Grenat',price:0,a:0x4e2420,b:0x7c2440},mer15:{name:'Bleu de mer',price:0,a:0xd9d2c0,b:0x2f7c9c},marine15:{name:'Bleu marine',price:0,a:0x4c2c1c,b:0x223459}}]])for(const k in L)Object.defineProperty(decors9[g],k,{value:L[k],enumerable:false})
const fiches15={
 gradins:{sol:'chene',mur:'creme',bois:'boeuf',rai:[-.62,-.62,.22],masques:{nord:[[-1.5,.72],[-4.65,-4.2],[-2.85,-2.4]],est:[[1.0,2.85],[-.75,.55]],ouest:[[-2.2,-.2],[.25,2.15]],sud:[[1.0,2.42],[-1.75,-1.5]]}},
 fil:{sol:'batons',mur:'violette15',bois:'prune'},craie:{sol:'ardoises',mur:'pierre',bois:'fumee'},plumes:{sol:'jonc',mur:'pochoirVert',bois:'foret'},feu:{sol:'tomettesNuit',mur:'brique',bois:'fumee'},veille:{sol:'azur',mur:'chaux',bois:'roi'},trompe:{sol:'safran',mur:'ocre',bois:'boeuf'},
 serre:{sol:'tomettes',mur:'sinople',bois:'sauge'},etoiles:{sol:'noyer',mur:'nuit',bois:'prune'},lavoir:{sol:'blanc',mur:'faience',bois:'lavoir15'},soupe:{sol:'tomettes',mur:'creme',bois:'sauge'},epices:{sol:'cabochonRouge',mur:'safranee15',bois:'grenat15'},cabane:{sol:'grise',mur:'lambrisBleu',bois:'origine'},
 tablee:{sol:'azur',mur:'chaux',bois:'mer15'},cabine:{sol:'noyer',mur:'lambris',bois:'marine15'},copeaux:{sol:'hongrie',mur:'creme',bois:'clair'}}
const faire15=fn=>{const n=works.length;fn();for(const w of works.splice(n))w()}
const planches15=(r,c)=>{const p=r.porte;if(!p?.pivot)return;p.pivot.traverse(o=>o.geometry?.dispose());p.pivot.clear();const M=new Huchier15(r);vantail15(M,p.w-.055,p.h-.02,false,mixColor(c,0x7a4a2c,.22));M.build(p.pivot,{cast:false})}
function batirFin15(k){
 if(chez7.salle)defait7();const de=typeof performance==='object'?performance.now():0,S=fiches15[k],I=interieurs7[k],o={porte:{w:1.24,h:2.3,arc:false,c:foyers[k].c},graine:k.length*13+5,...I,...S,...chez7.ou},avant=[solids.length,zones.length,doors.length],n0=town.children.length
 const cotes=o.octo?huit11:['nord','est','sud','ouest'],r=chez7.salle={k:'chez',foyer:k,walls:[],hung:[],hauts:[],flames:[],issues:[],lights:o.lampes,...o,name:foyers[k].nom,x0:o.x-o.w/2,x1:o.x+o.w/2,z0:o.z-o.d/2,z1:o.z+o.d/2,enter:()=>installe7(k),objets:[]};delete r.sol;delete r.mur;delete r.bois
 r.decor={sol:S.sol,mur:S.mur,bois:S.bois,porte:'assortie',rideau:'aucun',plafond:'solives'};if(o.octo)r.dalle9=dalleRonde11(0);r.rai=S.rai||[.30,-.58,-.60]
 const murs=cotes.map((c,i)=>[c,o.murs?.[o.octo?i:c],i]),len=c=>murDe(r,c).len,fen0=craft.window;r.cotes=o.octo?mursRonds11(o.w,o.h,{}):{nord:{},est:{},sud:{},ouest:{}};for(const [c,fn] of murs){const L=[];if(fn){craft.window=(M,x,y,w,h)=>{L.push({u:x,y,w,h})};try{fn(new Huchier15(r),len(c),dice(7))}finally{craft.window=fen0}}const W=r.cotes[c];if(L.length)W.fenetres=L.map(f=>({cols:f.w>1.15?3:2,force:.55,...f,soleil:c===(S.soleil||'est')}))}
 for(const c in S.masques||{})(r.cotes[c].masques??=[]).push(...S.masques[c].map(([a,b])=>[a,b,1.3,3]))
 Object.assign(r.cotes.sud,{baies:[{u:0,w:r.porte.w,h:r.porte.h}]})
 r.garnir=()=>{porche11(r,{mur:0xe9d2a8});planches15(r,o.porte.c);if(o.octo)plafondRond11(r);else plafond9(r)
  for(const [c,fn,i] of murs){if(!fn)continue;const W=new Huchier15(r),m=murDe(r,c);craft.window=()=>{};try{W.at(m.x,0,m.z,m.ry,()=>fn(W,m.len,dice(o.graine+i*3)))}finally{craft.window=fen0}if(W.n)W.build(r.murs[c],{cast:false});feux15(r.murs[c],W.feux)}
  const M=new Huchier15(r);M.at(o.x,0,o.z,0,()=>o.meuble(M,r,dice(o.graine)));for(const [x,z,ry,q] of M.atres){const c=abs(sin(ry))<.5?cos(ry)>0?'nord':'sud':sin(ry)>0?'est':'ouest',m=murDe(r,c),u=cos(m.ry)*(o.x+x-m.x)-sin(m.ry)*(o.z+z-m.z);atre15(r,c,u,{l:min(1.05,(q.manteau||2.2)*.445),bois:q.linteau&&q.linteau!==oak?q.linteau:0x5a3626,...S.atre})}
  M.build(town,{cast:true});const g=group(town);feux15(g,M.feux);S.plus?.(r,M)}
 r.bati=false;batir9(r)
 if(!r.feu15)for(const [x,y,z,s] of o.feux||[]){const g=group(town);if(!R.software)flammes9(g,o.x+x,y-.04,o.z+z,(s||1)*.72,x*.31);else r.flames.push(flammesSimples(g,o.x+x,y,o.z+z));r.feu15??={x,y,z,nz:-1}}
 for(const m of town.children.slice(n0)){m.userData.q='chez';chez7.objets.push(m)}
 for(const [x,z,w,d] of o.blocs||[])wall(o.x+x,o.z+z,w,d,false);for(const [x,z,q] of o.ronds||[])post(o.x+x,o.z+z,q)
 if(o.octo)for(const s of [-1,1])for(const q of [-1,1])solids.push({x:o.x+s*o.w*.5,z:o.z+q*o.d*.5,w:o.w*.29,d:.6,c:cos(s*q*PI/4),s:sin(s*q*PI/4),tall:false})
 zones.push({k:'chez',x0:r.x0+.5,x1:r.x1-.5,z0:r.z0+.5,z1:r.z1-.5,m:9,room:true,name:r.name},{k:'chez',room:true,seuil:true,x0:r.x-.2,x1:r.x+.2,z0:r.z0-.75,z1:r.z0+.75,m:9,name:r.name})
 doors.push({id:'sortir',name:'Sortir',x:o.x,z:r.z0+.6,reach:.95,facing:0,inside:true,open:()=>sort()});for(const [name,x,z,texte] of o.regards||[])doors.push({id:'regard',name,x:o.x+x,z:o.z+z,reach:1.0,facing:0,inside:true,open:()=>regarde7(name,texte)})
 chez7.solides=solids.slice(avant[0]);chez7.zones=zones.slice(avant[1]);chez7.portes=doors.slice(avant[2]);chez7.entrees++;r.dormeurs=[];chez7.ms=(typeof performance==='object'?performance.now():0)-de;return r}
{const avant=interieur.regler;interieur.regler=r=>avant(r.k==='chez'?Object.assign(Object.create(r),{foyer:r.feu15||null}):r)}
{const avant=batir7;batir7=k=>fiches15[k]&&refaites15.has(k)&&layered&&!R.software?batirFin15(k):avant(k)}
//@@ maisons.js
'use strict'
{
 const F=interieurs7.gradins,VIN=0x7a2630,NUIT=0x24406f,OR=0xd9a441,LIN=0xf0e2c2,VERT=0x3f7050,ROSE=0xc8687a,bois=0x4e2a20,clair=0x8f5836
 F.lampes=[[-3.5,1.4,-1.2,10,true],[.6,2.9,.0,14]]
 F.regards=[['La coupe cabossée',-3.5,-2.5,'Trois ans qu\u2019Anselme y buvait son café. Clarisse a fini par y planter une marguerite. « Elle est mieux arrosée que moi », dit Anselme.'],['Le tableau',3.4,-2.2,'« Vaisselle : Grand-père 41, Lison 43. » En dessous, d\u2019une autre écriture : « Contestation déposée. » Et encore dessous : « Rejetée. C. »'],['Le cercle d\u2019entraînement',.4,-1.1,'Un vrai cercle, peint par Anselme et repeint par Lison. Ici, on règle les disputes en trois manches. Moustique, le chat, a gagné l\u2019hiver dernier.'],['La toise',1.6,-3.0,'Un trait par anniversaire. Le dernier est tout en haut du ruban rouge. À côté, minuscule : « Dans deux ans, je bats Papi. »']]
 F.ronds=[[2.85,-2.75,.45],[-2.4,-2.7,.34],[-3.42,.20,.26]]
 const dessin=(M,x0,y0,s,z)=>{const p=L=>L.map(([a,b])=>[x0-a*s,y0+b*s]),t9=(L,c,w=.0075)=>craie15(M,p(L),z,w,c),rond=(x,y,r,c,w)=>craie15(M,p(tour15(9,r,x,y)),z,w,c),b=0xf2eee2,j=0xf0d070,r=0xe89a90,v=0x9cc4e0
  rond(-.62,.62,.13,j);for(let i=0;i<8;i++){const a=i*tau/8;t9([[-.62+sin(a)*.18,.62+cos(a)*.18],[-.62+sin(a)*.27,.62+cos(a)*.27]],j,.006)}
  t9([[-.16,.28],[-.20,.60],[-.02,.74],[.16,.60],[.12,.28]],b);t9([[-.16,.28],[.12,.28]],b);t9([[-.12,.50],[.09,.50]],b,.011);t9([[-.02,.74],[-.10,.96],[.10,1.0],[.24,.88]],r,.010);t9([[-.14,.26],[-.24,-.18],[.20,-.18],[.10,.26]],b);t9([[-.10,-.18],[-.12,-.50],[-.22,-.52]],b);t9([[.08,-.18],[.10,-.50],[.20,-.52]],b);t9([[.13,.12],[.36,.20]],b);t9([[.36,.02],[.40,.86]],v,.011);t9([[.27,.24],[.49,.20]],v,.009);t9([[-.18,.12],[-.36,.02]],b);rond(-.44,-.04,.15,r)
  t9([[.74,-.50],[.70,-.22],[.92,-.18],[1.02,-.50]],b);rond(.70,-.08,.115,b);t9([[.61,-.01],[.59,.13],[.68,.03]],b);t9([[.74,.03],[.82,.12],[.81,-.03]],b);t9([[1.02,-.46],[1.18,-.30],[1.12,-.12]],b);for(const q of [-1,1])t9([[.60,-.08+q*.015],[.46,-.08+q*.055]],b,.0035);for(const q of [-.04,.05])t9([[.70+q,-.05],[.70+q,-.08]],b,.009)
  t9([[-.90,-.56],[-.30,-.53],[.30,-.57],[1.20,-.54]],0x9ad0a0,.006)}
 F.murs={
  nord(M){craft.window(M,-3.6,2.25,1.0,1.35);craft.window(M,4.02,2.25,.86,1.35);banniere15(M,-.98,3.42,-.02,.86,1.42,VIN,'heaume');banniere15(M,.22,3.42,-.02,.86,1.42,NUIT,'etoile');fanions15(M,[[-3.0,3.42,-.06],[-2.35,3.24,-.08],[-1.62,3.40,-.06]],[OR,ROSE,NUIT,LIN,VERT]);
   for(const [x,c,m] of [[-4.42,VIN,'lacis'],[-2.62,NUIT,'coeur']])M.at(x,1.72,-.02,0,()=>{decoupe13(M,miroir15([...souple15([[0,.22],[.10,.205],[.185,.215],[.190,.05],[.140,-.12],[0,-.25]],2)]),.030,c,{l:g9.email,b:.010,dos:false});M.at(0,0,-.001,0,()=>motifs15[m](M,mur15(0,0,0,.140),LIN,OR,.9));clous13(M,[[-.16,.19,-.002],[0,.198,-.002],[.16,.19,-.002]],[0,0,-1],{pas:.075})})},
  est(M){craft.window(M,-1.9,2.25,1.05,1.4)
   tableau15(M,1.92,2.12,-.035,1.72,1.06,(M,z)=>{ecrit15(M,'Vaisselle',.76,.335,.105,z);trait15(M,[[.76,.300],[.40,.306],[.10,.298]],z,.004);ecrit15(M,'Papi 41',.76,.165,.078,z);baton15(M,.745,.070,.058,z,41,{w:.0032});ecrit15(M,'Lison 43',.76,-.070,.078,z,{c:0xf0d070});baton15(M,.745,-.165,.058,z,43,{w:.0032,c:0xf0d070});ecrit15(M,'Conteste !',.70,-.315,.060,z,{c:0x9cc4e0,penche:.18});ecrit15(M,'Rejete. C.',.60,-.425,.060,z,{c:0xe89a90});dessin(M,-.42,-.02,.36,z)},{bois})
   M.at(.28,2.12,-.030,0,()=>{cadre13(M,0,0,0,rect13(.46,.60),[[.045,0],{c:bois,l:g9.bois},[.045,.016],[.034,.028],{c:OR,l:g9.metal,o:orn9.perles},[.010,.022],{c:bois,l:g9.bois},[-.002,.008]]);face13(M,[[-.23,-.30,-.008],[.23,-.30,-.008],[.23,.30,-.008],[-.23,.30,-.008]],[0,0,-1],[[-.23,-.3],[.23,-.3],[.23,.3],[-.23,.3]],0xeeddb4,g9.mat);ecrit15(M,'Regles',.165,.185,.062,-.0092,{c:0x7a2a24});for(let i=0;i<6;i++){ecrit15(M,String(i+1),.185,.105-i*.072,.034,-.0092,{c:0x7a2a24});trait15(M,[[.140,.120-i*.072],[0,.122-i*.072],[-.18+.05*((i*3)%4),.119-i*.072]],-.0092,.0042,0x4a3a34)}tache15(M,rond13(-.13,-.235,.035,9),mur15(0,0,-.0092,1),0xa82a2a,{l:g9.email})})
   for(const [s,c] of [[-1,0xb8434a],[1,0x24406f]])M.at(-.42+s*.02,1.98,-.055,0,()=>{M.cyl(0,.0,0,.009,.009,.86,bois,g9.bois,6);M.lathe(0,.43,0,[[.009,0],[.018,.012],[0,.032]],OR,g9.metal,7);nappe13(M,4,3,(u,v)=>[-s*(.008+u*.30),.40-v*.24-.02*sin(u*5),-.012*sin(u*6)],c,g9.etoffe,{vers:[0,0,-1],dos:.003})},{rz:s*.38})},
  ouest(M){
   tablette15(M,1.15,2.02,-.02,1.75,.24,{c:clair,bois});[[-.68,.95,OR,0],[-.34,1.18,0xc3ccdb,0],[.02,.84,0xc98a4a,1],[.36,1.08,0xc3ccdb,0],[.70,.98,OR,0]].forEach(([u,s,c,k],i)=>coupe15(M,1.15+u,2.02,-.14,s,c,{cabosse:k,ry:i*.7}));patere15(M,1.15,1.62,-.02,1.75,[-.66,-.36,0,.36,.66],{bois,clair});for(const u of [-.51,.18])arme9(M,'bois-sword',1.15+u,1.63,-.085,0,.62,{fin:.16});M.at(1.90,1.47,-.09,0,()=>{for(let q=0;q<4;q++)M.lathe(0,0,0,[[.235,-.004],[.210,.012],[.130,.034],[.050,.050],[0,.054]],q%2?VIN:LIN,g9.email,5,{rx:-PI/2,from:q*PI/2,arc:PI/2});ring3(M,0,0,-.004,.236,.015,0x4a4652,g9.metal,22,{rx:PI/2});M.lathe(0,0,0,[[.070,.040],[.050,.070],[.018,.082],[0,.084]],0xb8862f,g9.metal,12,{rx:-PI/2})})},
  sud(M){for(const s of [-1,1])craft.window(M,s*3.15,2.2,1.05,1.4)
   patere15(M,1.72,1.78,-.02,1.36,[-.50,-.17,.17,.50],{bois,clair});cape15(M,1.22,1.72,-.09,{w:.50,h:1.24,c:VIN,d:OR});cape15(M,1.55,1.72,-.09,{w:.40,h:1.06,c:0x2a2632,d:LIN,plis:3});patere15(M,2.24,1.18,-.02,.30,[0],{bois,clair});cape15(M,2.24,1.13,-.09,{w:.30,h:.62,c:ROSE,d:LIN,plis:3});chapeau15(M,1.89,1.79,-.125,{c:0x4a3a2c,ruban:VIN,plume:LIN,rx:-1.36,rz:.25});bottes15(M,1.30,-.24,.1,{});bottes15(M,1.66,-.22,-.1,{c:0x2a2224,revers:0x5a5260,s:.92});bottes15(M,2.20,-.20,.2,{c:0x7a4a30,revers:ROSE,s:.62})
   toise15(M,-1.62,.40,-.02,1.32,[[.38,'2 ans'],[.52,'3 ans'],[.67,'4 ans'],[.80,'5 ans'],[.93,'6 ans'],[1.06,'7 ans']],{bois,c:0xb98a56})}}
 F.meuble=(M,r,g)=>{
  const P9=[[VIN,'heaume'],[LIN,'lacis'],[NUIT,'etoile'],[LIN,'coeur'],[VIN,'heaume']];for(let k=0;k<3;k++){const y=.49+k*.46,z=2.40+k*.5;M.at(.80,0,0,0,()=>{M.box(0,y-.27,z+.30,4.60,.44,.56,bois,g9.bois,{skip:'tuf'});P9.forEach(([c],i)=>{const [q,m]=P9[(i+k)%5];panneau13(M,-1.84+i*.92,y-.255,z,.92,.40,{c:bois,c2:clair,b:.050,milieu:mixColor(q,clair,.18),chevilles:false});marque15(g9.mat,()=>motifs15[m](M,mur15(-1.84+i*.92,y-.255,z+.0010,.115),q===LIN?VIN:LIN,OR,.95))});M.at(0,y-.046,z+.265,0,()=>plateau13(M,rect13(4.70,.62),0,.046,clair,{lt:g9.planche}))})}
  for(const s of [-1,1])for(let k=0;k<3;k++)M.lathe(.80+s*2.30,.49+k*.46-.02,2.42+k*.5,[[.034,-.46],[.034,-.05],[.046,-.02],[.046,.02],[.026,.045],[.042,.085],[.030,.120],[0,.130]],bois,g9.bois,6)
  for(let i=0;i<5;i++){const y=.235*(i+1),z=2.42+i*.29;M.at(-1.80,0,z,0,()=>{pave13(M,0,y-.020,.13,.50,.040,.32,clair,g9.bois);pave13(M,0,y-.130,.0,.46,.180,.024,mixColor(bois,clair,.3),g9.bois,{skip:'btu'})})}for(const s of [-1,1])M.at(-1.80+s*.235,0,0,PI/2,()=>decoupe13(M,[[-3.88,0],[-2.40,0],[-2.40,.20],[-3.60,1.17],[-3.88,1.17]],.022,bois,{b:.004}))
  ;[[-.95,0,VIN,'etoile',.2],[.80,0,OR,'heaume',-.05],[2.35,0,NUIT,'coeur',-.2],[-.10,1,ROSE,'rose',.1],[1.55,1,VERT,'lacis',-.15]].forEach(([x,k,c,m,ry],i)=>coussin15(M,x,.49+k*.46,2.645+k*.5,.46,.42,.115,c,{ry,motif:m,c2:c===OR?VIN:LIN,c3:c===OR?VIN:0xe0b04c,creux:.22,n:6,dessous:true}))
  M.at(1.90,.98,3.37,PI/2,()=>literie15(M,{w:.76,l:1.84,C:[ROSE,LIN,0xe0a0a8],c2:OR,carres:'damier',lisere:ROSE,defait:1}));dais15(M,1.90,3.36,2.02,.90,1.41,2.98,ROSE,LIN,{bois});M.at(1.90,1.41,2.92,0,()=>{for(let i=0;i<9;i++)M.lathe(-.88+i*.22,0,0,[[.016,0],[.024,.05],[.013,.12],[.022,.20],[.013,.28],[.018,.34]],clair,g9.bois,5);pave13(M,0,.360,0,1.98,.036,.056,bois,g9.bois)})
  M.at(-1.02,1.41,3.62,.5,()=>{coussin13(M,0,0,0,.50,.46,.10,0x5a6a8a,{creux:.30,n:6});sculpte13(M,'chat',0,.062,0,{s:1.12,c:0xd08a3c,l:g9.velours,patine:.7,teinte:(x,y,z)=>sin(z*62+x*22)>.55?0xa8622a:y<.045&&z<-.06?0xf0dcc0:0xd08a3c})})
  cercle15(M,.5,-.5,1.45,{bois:0xa8743e,ry:.3})
  meubler.atre(M,-4.6,-1.2,-PI/2,{linteau:0x5a3020,manteau:2.1});rond15(M,-2.62,-1.0,.92,{fond:VIN,bord:0x3a1c22,fil:OR,clair:LIN,motif:'heaume',ronde:'coeur'});M.at(-2.95,0,-1.0,PI/2,()=>fauteuil15(M,{c:VIN,bois:noyer13,plaid:{c:0x3f5a52,c2:LIN}}));gueridon15(M,-3.42,.20,{r:.25,h:.58});bougie15(M,-3.50,.58,.12,{h:.085,n:2});M.at(-3.33,.58,.27,.5,()=>{livre15(M,0,0,0,{w:.105,d:.145,cuir:0x3a5a48,lignes:6})});M.at(-3.52,.58,.32,0,()=>{tour13(M,[[.036,0,0xc98a5a],[.044,.020,0xc98a5a],[.040,.075,0xc98a5a],[.043,.090,0xc98a5a],[.036,.086,0xc98a5a],[.030,.050,0x4a2a1c]],10);M.strand(courbe29([[.040,.074,0],[.070,.066,0],[.066,.030,0],[.040,.026,0]],2),()=>.006,0xc98a5a,g9.email,5)})
  tabouret15(M,-3.5,-2.78,{h:.44,c:clair,p:bois});M.at(-3.5,.432,-2.78,.6,()=>{coupe15(M,0,0,0,1.5,OR,{cabosse:1});M.lathe(0,0,0,[[.098,.330],[0,.338]],0x3a2418,g9.mat,10);const T9=courbe29([[0,.33,0],[.02,.47,-.01],[.05,.60,-.03]],3);tige13(M,T9,.0060);for(const [h,a] of [[.42,1.2],[.48,-1.4]])feuille13(M,[.014,h,-.005],[sin(a),.6,cos(a)],[0,1,.2],.085,.030);const F9=repere13([.05,.603,-.03],[.25,.75,-.6]);for(let i=0;i<11;i++)petale13(M,F9,i*tau/11,{r:.012,L:.050,W:.018,e:.10,ouvre:.25,creux:.15,A:tons13(0xf0e6dc),B:tons13(0xffffff),faces:2,mince:true,rangs:forme13.ovale});coeur13(M,F9,.019,.012,{A:tons13(0xd8902c),B:tons13(0xf6cc50)})})
  M.at(-3.4,0,2.85,PI/2,()=>lit15(M,{w:1.12,l:1.92,C:[VIN,LIN,0xb87a48],c2:OR,bois,clair,motif:'heaume',lisere:VIN}));M.at(-2.62,0,2.02,0,()=>bottes15(M,0,0,2.4,{c:0x6a4a38,revers:0xd9c8a8,s:.62}))
  M.at(-2.4,0,-2.7,0,()=>{M.lathe(0,0,0,[[.20,0],[.215,.016],[.17,.036],[.060,.052],[.038,.085],[.046,.14],[.026,.30],[.034,.62],[.022,.86],[.036,1.02],[.028,1.10]],bois,g9.bois,11);M.lathe(0,1.10,0,[[.028,0],[.13,.018],[.185,.050],[.190,.066],[.165,.052],[0,.030]],clair,g9.bois,14);for(let i=0;i<22;i++){const a=i*2.4,q=.150+.012*sin(i*3);M.strand([[sin(a)*q,1.150+.006*(i%4),cos(a)*q],[sin(a+.55)*(q+.008),1.158+.007*(i%3),cos(a+.55)*(q+.008)],[sin(a+1.05)*q,1.150+.005*(i%2),cos(a+1.05)*q]],()=>.0052,i%3?0xc9a055:0x9a7434,g9.etoffe,3)}M.at(0,1.150,0,.6,()=>oiseau15(M,0xa9b2c2,0x707c90,1.25))})
  M.at(4.1,0,-.6,PI,()=>lit15(M,{w:1.05,l:1.95,C:[0x2a2632,0xf0e8d8],c2:OR,carres:'damier',bois:0xb8ab94,clair:0xe6dfcf,motif:'etoile',lisere:0x2a2632,drap:0xfaf6ec}));tapis15(M,3.02,-.6,.74,1.40,{fond:0xe6dcc4,bord:0x2a2632,fil:OR,motifs:['etoile'],c:0x2a2632,s:.20,semis:false});lutrin15(M,3.88,1.02,PI/2,{bois:0x3a2c30,clair:0x6a4a3c,livre:{cuir:0x24406f}})
  tonneau15(M,3.02,0,-2.92,{r:.25,h:.56});for(let i=0;i<4;i++){const a=i*1.6+.3,s=sin(a),k=cos(a);fichee15(M,3.02+s*.09,.66+.03*(i%2),-2.92+k*.09,{ry:a,rx:.15+.03*i,c:i%2?0xc99a62:0xb98350,fil:[VIN,NUIT,VERT,OR][i]})}panier15(M,2.62,0,-2.50,{r:.21,h:.19,n:12});[[0,0,VIN],[.11,.03,NUIT],[-.10,.05,OR],[.02,-.11,ROSE],[-.04,.11,LIN],[.04,.02,VERT,.11]].forEach(([a,b,c,h=0],i)=>{M.ball(2.62+a,.165+h,-2.50+b,.066,.064,.066,c,g9.cuir,8);M.lathe(2.62+a,.165+h,-2.50+b,[[.0655,-.007],[.0675,.007]],LIN,g9.etoffe,8,{rx:i,rz:i*.7})})
  meubler.lustre(M,.6,2.98,.2,.56,6,bois)}
}
//@@ biensneufs.js
'use strict'
{
 const F=furnishings,ici=()=>nidR?.bien==='pont'?['pont','clef','pont']:['heaume','etoile','heaume']
 F.banc.make=M=>{const o=livery(),m=ici();banc15(M,{w:1.70,h:1.40,fond:.60,galette:o.main,coussins:[[o.main,m[0],o.hem,o.hem],[o.two,m[1],o.main,o.hem],[o.main,m[2],o.hem,o.hem]]})}
 F.grande_table.make=M=>{const o=livery();table15(M,{w:1.8,d:.88,h:.783,chemin:{c:o.main,c2:o.hem,l:.34,L9:.17}})}
 F.tapis_rond.make=M=>{const o=livery();rond15(M,0,0,.85,{fond:mixColor(o.main,0x301018,.12),bord:mixColor(o.two,0x1c1a2a,.45),fil:o.hem,clair:0xf0dfb8})}
 F.bibliotheque.make=M=>biblio15(M)
 const cires=[[-.052,.018,.150,.0165],[.042,-.030,.105,.0165],[.040,.048,.068,.0175]]
 const neuf=(k,make,vivant)=>{const G=nidGoods[k];if(!G)return;G.make=make;if(vivant)G.vivant=vivant;furnishings[k]=G}
 neuf('chandelles',M=>{M.lathe(0,0,0,[[.086,0],[.108,.004],[.116,.016],[.110,.018],[.100,.008],[0,.006]],0xd9a441,g9.metal,20,{sz:.80});for(const [x,z,h,r] of cires)cire13(M,x,.008,z,h,r,floor(h*90));for(const s of [-1,1])M.strand(courbe29([[s*.106,.012,-.026],[s*.128,.026,-.014],[s*.128,.026,.014],[s*.106,.012,.026]],3),()=>.0042,0xd9a441,g9.metal,5)},'cires15')
 vivants29.cires15=g=>{flammes12(g,cires.map(([x,z,h,r])=>[x,.008+h+r*.30,z]),.046);return ()=>{}}
 F.pichet.make=M=>{const c=0xb9693c,c2=0xe9d8b4;tour13(M,[[.058,0,c],[.078,.012,c],[.092,.060,c],[.090,.105,c2],[.074,.140,c2],[.050,.168,c],[.044,.192,c],[.056,.222,c],[.052,.226,c],[.040,.196,0x5a2e1c],[.030,.150,0x5a2e1c]],18,{x:-.10});for(let i=0;i<9;i++){const h=i*tau/9;tache15(M,[[-.012,.106],[.012,.106],[.007,.126],[-.007,.126]],(u,v)=>{const R9=mix(.0905,.079,(v-.105)/.035)+.0008,a=h+u/R9;return {p:[-.10+sin(a)*R9,v,-cos(a)*R9],n:[sin(a),.3,-cos(a)]}},0x2f5f7a,{l:g9.email})}M.strand(courbe29([[-.148,.204,0],[-.200,.196,0],[-.208,.130,0],[-.186,.072,0]],3),u=>.0100-.002*u,c,g9.email,7);M.lathe(-.10,.196,0,[[.040,0],[0,.002]],0x7a1f2a,g9.verre,14);for(const [x,z] of [[.075,-.045],[.115,.055]]){tour13(M,[[.024,0,0xb7bdc9],[.030,.006,0xb7bdc9],[.022,.016,0xb7bdc9],[.032,.050,0xb7bdc9],[.036,.088,0xb7bdc9],[.032,.088,0xb7bdc9],[.026,.040,0x8a8f9c]],13,{g:g9.metal,x,z});M.lathe(x,.064,z,[[.0318,0],[0,.001]],0x7a1f2a,g9.verre,11)}}
 F.fruits.make=M=>{tour13(M,[[.070,0,0x7a4a2c],[.080,.010,0x7a4a2c],[.050,.026,0x7a4a2c],[.120,.056,0x9a6238],[.172,.092,0x9a6238],[.180,.100,0xb87a48],[.168,.098,0x8a5530],[.100,.060,0x6a3e24],[0,.046,0x6a3e24]],20,{g:g9.bois});const fruit=(x,y,z,r,c,k=.92)=>{M.ball(x,y,z,r,r*k,r,c,g9.email,11);M.strand([[x,y+r*k*.86,z],[x+.004,y+r*k+.016,z+.002]],()=>.0022,0x4a3020,g9.bois,3)};fruit(-.070,.112,-.045,.052,0xc23a2c);fruit(.050,.114,-.062,.050,0x9ab83c);fruit(.082,.112,.040,.052,0xd8902c);fruit(-.030,.112,.070,.050,0xc8452c);fruit(.004,.172,-.006,.050,0xd04a34);M.lathe(-.098,.092,.040,[[0,0],[.034,.012],[.040,.034],[.026,.062],[.014,.082],[0,.088]],0xc8c04c,g9.email,11,{rz:.5});for(let i=0;i<17;i++){const a=i*2.4,q=.010+.0068*i**.7,t9=i/17;baie13(M,[.118+sin(a)*q*.8+t9*.030,.118-t9*.030+.010*cos(i),-.026+cos(a)*q],.0145,i%3?0x4a2a5e:0x5e3a78)}feuille13(M,[.10,.142,-.01],[.4,.4,.5],[0,1,0],.070,.034,{})}
 F.grimoire.make=M=>livre15(M,0,0,.005,{w:.200,d:.275,cuir:0x5a1f2a,lignes:11,image:(M,p)=>{tache15(M,[[-.9,-.9],[.9,-.9],[.9,.9],[-.9,.9]],p,0x24406f,{l:g9.mat,dz:.0012});marque15(g9.mat,()=>motifs15.heaume(M,p,0xe8dcc0,0xd9a441,.95));fil15(M,[[-.9,-.9],[.9,-.9],[.9,.9],[-.9,.9],[-.9,-.9]],p,.007,0xd9a441,{l:g9.metal,dz:.0020})}})
}
function biblio15(M,{w=1.50,d=.38,h=2.16,bois=noyer13,clair=chene13}={}){
 const X=w/2,Z=d/2,r=dice(29),b=g9.bois;M.box(0,h/2+.02,Z-.020,w-.02,h-.02,.028,mixColor(bois,0,.35),g9.planche,{skip:'tu'});for(const s of [-1,1]){pave13(M,s*(X-.020),h/2+.03,0,.040,h-.06,d,bois);M.at(s*(X+.0005),0,0,s*-PI/2,()=>{for(const [y,H] of [[.355,.52],[1.36,1.42]])panneau13(M,0,y,0,d-.03,H,{c:bois,c2:clair,b:.045,chevilles:false})})}
 plateau13(M,rect13(w+.05,d+.03),0,.085,bois,{P:[[0,0],[0,.050],[-.010,.062],[-.022,.066],[-.026,.085]]});plateau13(M,rect13(w+.03,d+.03),.640,.036,clair,{});for(const s of [-1,1]){panneau13(M,s*w*.243,.362,-Z-.002,w*.462,.530,{c:bois,c2:clair,b:.052,chevilles:false});marque15(b,()=>motifs15.rose(M,mur15(s*w*.243,.362,-Z-.0018,.125),poirier13,loupe13,.9));clou13(M,[s*.034,.40,-Z-.004],[0,0,-1],.013,or13b,g9.metal,7)}
 const Y=[.676,1.060,1.425,1.780];for(const y of Y.slice(1)){pave13(M,0,y-.013,.012,w-.08,.026,d-.045,clair);listel15(M,0,y-.024,-Z+.034,w-.08,.022,.010,bois,{bouts:false})}
 const x0=-X+.048,x1=X-.048;rang13(M,x0,x0+.62,Y[0],.030,r,.33);rang13(M,x0+.92,x1,Y[0],.030,r,.33);M.lathe(x0+.77,Y[0],-.01,[[.070,0],[.074,.010],[.030,.026],[.022,.050],[.070,.085],[.082,.135],[.066,.190],[.036,.225],[.046,.250]],0x2f6f7a,g9.email,14);M.lathe(x0+.77,Y[0]+.118,-.01,[[.0815,-.012],[.0845,0],[.0815,.012]],0xe0b04c,g9.metal,14)
 rang13(M,x0,x0+.30,Y[1],.030,r,.30);for(const [a,e] of [[0,0],[.066,0],[.033,.056],[.132,0],[.099,.056]]){const x=x0+.40+a;M.lathe(x,Y[1]+.033+e,.02,[[.012,-.13],[.0300,-.131],[.0300,.125],[0,.125]],0xf0e0b8,g9.mat,7,{rx:PI/2});M.lathe(x,Y[1]+.033+e,-.06,[[.0312,-.008],[.0312,.008]],[0xb01f2e,0x1f4f8a,0x2f7a50][(a*100|0)%3],g9.etoffe,7,{rx:PI/2})}rang13(M,x0+.60,x1,Y[1],.030,r,.30)
 rang13(M,x0,x0+.72,Y[2],.030,r,.29);M.at(x0+.95,Y[2],-.01,0,()=>sculpte13(M,'crane',0,0,0,{s:.52,c:0xeadfc4,l:g9.corne,patine:.9}));rang13(M,x0+1.14,x1,Y[2],.030,r,.29)
 rang13(M,x0,x0+.24,Y[3],.030,r,.29);for(const [e,h9,c,q] of [[.24,.040,0x7a2420,.10],[.21,.034,0x1f3f6c,-.14],[.185,.036,0x2f5a40,.20]].reduce((L,[a,k,c,q])=>{L.push([a,k,c,q]);return L},[]))M.at(x0+.42,Y[3]+[0,.040,.074][[.24,.21,.185].indexOf(e)],.01,q,()=>{pave13(M,0,h9/2,0,e,h9,e*.70,c,g9.cuir,{b:.004});M.box(0,h9/2,-.004,e*.96,h9*.66,e*.71,0xf0e4c4,g9.mat,{skip:'tub'})});rang13(M,x0+.60,x1,Y[3],.030,r,.29)
 plateau13(M,rect13(w+.03,d+.02),h-.02,.110,bois,{P:[[-.012,0],[0,.016],{o:orn9.oves,c:clair},[.012,.046],{c:bois},[.044,.074],[.048,.096],[.036,.110]]});M.at(0,h+.088,-Z+.010,0,()=>decoupe13(M,miroir15([...souple15([[0,.135],[.10,.120],[.18,.070],[.32,.052],[X*.76,.036],[X-.01,.004]],2),[X-.01,0],[0,0]]),.028,bois,{b:.005}));coquille13(M,0,h+.150,-Z+.006,.048,{c:poirier13,l:b,n:7})
 M.lathe(-.42,h+.090,.03,[[.075,0],[.078,.010],[.026,.024],[.018,.050],[.030,.060]],bois,b,11);M.ball(-.42,h+.235,.03,.092,.092,.092,0x3f7fa0,g9.email,13);ring3(M,-.42,h+.235,.03,.104,.0055,0xd9a441,g9.metal,16,{rz:.42,rx:PI/2});for(const [a,u] of [[.4,.2],[2.2,-.3],[3.9,.35],[5.2,-.1]]){const c=sqrt(1-u*u);M.ball(-.42+sin(a)*c*.084,h+.235+u*.084,.03+cos(a)*c*.084,.030,.024,.030,0xb7c878,g9.email,6)}}
{let hier=0;const avant=drawRoom;drawRoom=()=>{avant();const L=roomNow?.vantaux15,d=clamp(t-hier,0,.1);hier=t;if(L)for(const p of L){const but=hypot(here.x-p.x,here.z-p.z)<p.pres?p.ouvre:0;if(!but&&!p.ang)continue;if(but&&abs(p.ang)<.04&&!p.bruit){p.bruit=true;foley(300,140,.28,.045)}if(!but&&abs(p.ang)<.04)p.bruit=false;p.ang+=(but-p.ang)*(1-Math.exp(-d*(but?7:3.2)));if(!but&&abs(p.ang)<.003)p.ang=0;p.pivot.rotation.y=p.ang}}}
{
 const R9=rooms.pont2,BOIS=0x4a2c1e,CLAIR=0x8f5f36,FER=0x4a4652,OR=0xd9a441,CORDE=0xc9ab74
 for(const f of [...R9.cotes.nord.fenetres,...R9.cotes.sud.fenetres])f.force=f.soleil?.52:.34
 R9.cotes.ouest.masques=[[-2.75,-1.45,1.3,3]];R9.cotes.est.masques=[[1.42,2.75,1.3,3]]
 fixes29.pont2={...fixes29.pont2,ouest:()=>[[-2.75,-1.15,1.0,2.5],[1.42,2.62,1.2,2.5]],est:()=>[[1.42,2.75,1.2,2.6],[-.42,-.12,1.4,2.4]],sud:()=>[[-1.3,1.3,1.2,2.6]]}
 const base=R9.fixes.map(q=>q.slice()),pose=r=>nidDe9(r)||[],libre=(r,x,z,w,d)=>!pose(r).some(o=>{const G=nidGoods[o.k];if(!G||['mur','plafond','tapis'].includes(G.kind))return false;const [a,b]=nidHalf(o),c=abs(cos(o.h)),s=abs(sin(o.h)),X=a*c+b*s,Z=a*s+b*c;return abs(o.x-x)<X+w/2&&abs(o.z-z)<Z+d/2})
 const oriel=(M,N,o)=>{M.at(0,0,N,0,()=>{M.box(0,.22,-.31,2.56,.40,.56,BOIS,g9.bois,{skip:'tufb'});for(let i=0;i<4;i++){const x=-.96+i*.64;panneau13(M,x,.235,-.602,.64,.37,{c:BOIS,c2:CLAIR,b:.050,chevilles:false});marque15(g9.bois,()=>motifs15[i%3?'pont':'clef'](M,mur15(x,.235,-.6010,.095),poirier13,loupe13,.95))}listel15(M,0,.02,-.598,2.60,.045,.020,BOIS);M.at(0,.418,-.335,0,()=>plateau13(M,rect13(2.68,.66),0,.040,CLAIR,{lt:g9.planche}));for(const s of [-1,1])M.at(s*1.300-.028,0,-.335,PI/2,()=>decoupe13(M,[[-.33,.44],[.30,.44],...souple15([[.325,.52],[.30,.62],[.20,.66],[.05,.64],[-.10,.70],[-.20,.82],[-.33,.86]],2)],.056,BOIS,{b:.006}))
   for(let i=-1;i<=1;i++)coussin13(M,i*.825,.458,-.335,.81,.60,.125,i?o.main:o.two,{creux:.14,n:7,carre:3.4,coins:.03,passe:o.hem});coussin15(M,-1.05,.735,-.140,.42,.42,.20,o.two,{rx:-1.20,rz:.10,ry:-.10,motif:'pont',c2:o.main,c3:o.hem,creux:.12,n:6,dessous:true});coussin15(M,.98,.730,-.150,.40,.40,.20,o.main,{rx:-1.16,rz:-.14,ry:.16,motif:'rose',c2:o.hem,c3:o.hem,creux:.12,n:6,dessous:true});livre15(M,.36,.572,-.36,{ry:.5,rx:-.03,w:.135,d:.185,cuir:0x2f5a40,lignes:7})})}
 const treuil=(M)=>M.at(0,0,-1.95,0,()=>{
  for(const s of [-1,1]){M.at(s*.80-.045,0,0,PI/2,()=>decoupe13(M,miroir15([[0,1.10],...souple15([[.085,1.09],[.115,1.02],[.095,.93],[.105,.80],[.170,.50],[.250,.22]],2),[.300,.10],[.340,0],[.220,0],...souple15([[.150,.20],[.080,.34],[0,.38]],2)]),.090,BOIS,{b:.010}));pave13(M,s*.80,.045,0,.150,.090,1.04,BOIS,g9.bois,{b:.012});M.lathe(s*.80,.86,0,[[.050,-.062],[.088,-.058],[.088,.058],[.050,.062]],FER,g9.metal,12,{rz:PI/2});for(const q of [-.36,.36])clou13(M,[s*.80,.092,q],[0,1,0],.020,FER,g9.metal,6)}
  pave13(M,0,.150,0,1.52,.090,.075,BOIS);M.lathe(0,.86,0,[[.120,-.700],[.176,-.695],[.176,-.500],[.150,-.480],[.150,.420],[.176,.440],[.176,.695],[.120,.700]],CLAIR,g9.bois,14,{rz:PI/2});for(const x of [-.60,.56])M.lathe(x,.86,0,[[.177,-.020],[.183,-.016],[.183,.016],[.177,.020]],FER,g9.metal,16,{rz:PI/2})
  for(let i=0;i<11;i++){const x=-.36+i*.066;M.lathe(x,.86,0,[[.150,-.032],[.176,-.024],[.187,0],[.176,.024],[.150,.032]],i%3?CORDE:mixColor(CORDE,0x5a3f20,.22),g9.etoffe,14,{rz:PI/2})}for(const s of [-1,1])M.strand([[s*.30,.88,-.186],[s*.30,.44,-.204],[s*.30,.02,-.20]],()=>.020,CORDE,g9.etoffe,6)
  M.at(-.665,.86,0,PI/2,()=>decoupe13(M,Array.from({length:32},(_,i)=>{const a=-i*tau/32,q=[.285,.300,.335,.262][i%4];return [sin(a)*q,cos(a)*q]}),.040,FER,{l:g9.metal,b:.004}));M.strand(courbe29([[-.655,1.24,.16],[-.655,1.21,.05],[-.655,1.17,-.02]],3),u=>.022-.008*u,FER,g9.metal,6);M.strand([[-.655,1.24,.16],[-.80,1.24,.16]],()=>.014,FER,g9.metal,6)
  for(const s of [-1,1]){M.cyl(s*.98,.86,0,.026,.026,.26,FER,g9.metal,9,{rz:PI/2});M.at(s*1.085,.86,0,0,()=>{M.strand(courbe29([[0,-.03,0],[0,.10,.03],[0,.24,.02],[0,.34,0]],3),()=>.021,FER,g9.metal,7);M.ball(0,0,0,.040,.040,.040,FER,g9.metal,8)},{rx:s*.5});const y=.86+.34*cos(.5),z=s*.34*sin(.5);M.lathe(s*1.085,y,z,[[.012,0],[.026,.020],[.030,.090],[.024,.160],[.030,.215],[.016,.235],[0,.237]],0xb98350,g9.bois,9,{rz:-s*PI/2})}
  M.box(0,.012,-.16,1.30,.020,.74,0x140e0c,g9.mat,{skip:'u'});for(let i=0;i<8;i++)pave13(M,-.56+i*.16,.032,-.16,.030,.026,.74,FER,g9.metal,{b:.005});for(const z of [-.50,-.16,.18])pave13(M,0,.036,z,1.34,.026,.034,FER,g9.metal,{b:.005});for(const s of [-1,1]){pave13(M,s*.69,.030,-.16,.085,.060,.88,0xc8b896,g9.pierre,{b:.012});pave13(M,0,.030,-.16+s*.425,1.46,.060,.085,0xc8b896,g9.pierre,{b:.012})}
  M.at(.14,1.030,.01,0,()=>{M.lathe(0,0,0,[[.075,-.010],[.128,.010],[.150,.050],[.138,.078],[.112,.070],[.080,.036],[0,.026]],0xa9803c,g9.etoffe,14);for(let i=0;i<26;i++){const a=i*2.4,q=.128+.018*sin(i*3.1),y=.022+.013*(i%5);M.strand([[sin(a)*q,y,cos(a)*q],[sin(a+.55)*(q+.014),y+.012,cos(a+.55)*(q+.014)],[sin(a+1.1)*(q+.004),y+.002,cos(a+1.1)*(q+.004)]],()=>.0050,i%3?0xc9a055:0x8f6c30,g9.etoffe,3)}M.at(-.012,.040,.004,.9,()=>oiseau15(M,0xb4bccb,0x7c88a0,1.25));M.ball(.066,.062,-.050,.022,.028,.022,0xf6f0e2,g9.email,7)})
  M.at(-.80,1.098,.0,-.7,()=>oiseau15(M,0x8f9ab2,0x5c6784,1.15))})
 const murs={
  ouest(M){
   M.strand(courbe29([[-.02,1.44,1.02],[-.10,1.50,1.02],[-.17,1.47,1.02],[-.17,1.41,1.02]],3),()=>.011,FER,g9.metal,6);lanterne15(M,-.17,1.02,1.02,{s:1.0,ry:.4})
   patere15(M,-2.10,1.80,-.02,1.14,[-.40,0,.40],{bois:BOIS,clair:CLAIR});cape15(M,-2.50,1.74,-.09,{w:.48,h:1.18,c:0x2f4a5e,d:OR,plis:4});chapeau15(M,-2.10,1.80,-.13,{c:0x54402c,ruban:0x2f4a5e,plume:0xe8dcc0,rx:-1.36,rz:-.2});M.at(-1.70,1.775,-.125,0,()=>{ring3(M,0,-.075,0,.062,.0065,FER,g9.metal,16,{rx:PI/2});for(let i=0;i<4;i++)M.at(0,-.135,0,0,()=>{M.box(0,-.085,0,.014,.17,.012,i%2?OR:FER,g9.metal);ring3(M,0,.012,0,.024,.006,i%2?OR:FER,g9.metal,9,{rx:PI/2});M.box(.020,-.150,0,.032,.030,.010,i%2?OR:FER,g9.metal)},{rz:(i-1.5)*.20})});bottes15(M,-2.42,-.20,.12,{c:0x3a2a20})
   for(const [u,y] of [[-1.31,1.92],[1.62,1.92]]){M.strand(courbe29([[u,y+.30,-.01],[u,y+.36,-.10],[u,y+.32,-.22],[u,y+.24,-.24]],3),()=>.012,FER,g9.metal,6);M.lathe(u,y+.26,-.012,[[.012,-.05],[.030,-.045],[.030,.045],[.012,.05]],FER,g9.metal,8);lanterne15(M,u,y-.17,-.24,{s:1.12})}
   M.at(2.20,1.84,-.03,0,()=>{decoupe13(M,miroir15([...souple15([[0,.33],[.14,.315],[.27,.325],[.275,.08],[.205,-.17],[0,-.36]],2)]),.034,0x24406f,{l:g9.email,b:.012,dos:false});motifs15.pont(M,mur15(0,.02,-.0010,.205),0xf0e2c2,OR,.95);clous13(M,[[-.24,.285,-.003],[0,.295,-.003],[.24,.285,-.003]],[0,0,-1],{pas:.08})})},
  est(M){tablette15(M,2.08,1.46,-.02,1.20,.24,{c:CLAIR,bois:BOIS});M.at(1.86,1.50,-.14,0,()=>M.at(0,0,0,.35,()=>{M.lathe(0,.040,0,[[.036,-.27],[.040,-.26],[.040,-.06],[.036,-.05]],0x6a3a26,g9.cuir,12,{rz:PI/2});M.lathe(0,.040,0,[[.030,-.05],[.031,.12],[.036,.125],[.036,.140],[.026,.142],[.026,.27],[.032,.275],[.032,.290],[.018,.292],[0,.288]],OR,g9.metal,12,{rz:PI/2});M.lathe(0,.040,0,[[.041,-.275],[.044,-.262],[.041,-.250]],OR,g9.metal,12,{rz:PI/2})}));M.at(2.38,1.46,-.13,0,()=>{for(const y of [0,.185])M.lathe(0,y,0,[[.060,0],[.064,.008],[.060,.018],[0,.018]],BOIS,g9.bois,11);for(let i=0;i<3;i++){const a=i*tau/3;M.cyl(sin(a)*.050,.10,cos(a)*.050,.0055,.0055,.17,OR,g9.metal,6)}M.lathe(0,.018,0,[[.034,0],[.042,.030],[.030,.066],[.006,.084],[.030,.102],[.042,.138],[.034,.168]],0xd4e6ea,g9.verre,11);M.lathe(0,.020,0,[[.030,0],[.020,.026],[0,.042]],0xe0bc74,g9.mat,9)});for(const [x,e,c] of [[2.58,0,0xb01f2e],[2.63,.058,0x1f4f8a]]){M.lathe(x-.02,1.495+e,-.13,[[.012,-.11],[.034,-.112],[.034,.11],[0,.11]],0xf0e0b8,g9.mat,8,{rx:PI/2});M.lathe(x-.02,1.495+e,-.17,[[.0352,-.008],[.0352,.008]],c,g9.etoffe,8,{rx:PI/2})}
   M.at(2.08,2.13,-.030,0,()=>{cadre13(M,0,0,0,rect13(.98,.60),[[.050,0],{c:BOIS,l:g9.bois},[.050,.018],[.038,.030],{c:OR,l:g9.metal,o:orn9.corde},[.012,.022],{c:BOIS,l:g9.bois},[-.002,.008]]);face13(M,[[-.49,-.30,-.008],[.49,-.30,-.008],[.49,.30,-.008],[-.49,.30,-.008]],[0,0,-1],[[-.49,-.3],[.49,-.3],[.49,.3],[-.49,.3]],0xeeddb4,g9.mat);marque15(g9.mat,()=>motifs15.pont(M,(a,b)=>({p:[a*.36,b*.24+.010,-.0092],n:[0,0,-1]}),0x7a4a34,0x9a3a2c,.95));ecrit15(M,'Le Pont',.16,.215,.058,-.0094,{c:0x5a3024});for(const [x,y,l] of [[.42,.06,.10],[.42,.02,.07],[-.32,.10,.11],[-.32,.06,.08],[-.32,-.12,.10]])trait15(M,[[x,y],[x-l,y+.002]],-.0094,.0035,0x6a5648)})
   M.strand(courbe29([[-.27,2.22,-.01],[-.27,2.28,-.10],[-.27,2.24,-.20],[-.27,2.17,-.22]],3),()=>.012,FER,g9.metal,6);lanterne15(M,-.27,1.75,-.22,{s:1.12})},
  sud(M){tableau15(M,.10,1.90,-.03,1.24,.70,(M,z)=>{ecrit15(M,'Passages',.55,.215,.088,z);baton15(M,.54,.095,.070,z,38,{w:.0038});ecrit15(M,'Herse',.55,-.075,.066,z,{c:0x9cc4e0});ecrit15(M,'0 fois',.14,-.075,.066,z,{c:0xf0d070});trait15(M,[[.55,-.115],[.10,-.110],[-.22,-.117]],z,.0035,0x9cc4e0);ecrit15(M,'Pigeons',.55,-.235,.066,z,{c:0xe89a90});baton15(M,.06,-.232,.062,z,7,{w:.0036,c:0xe89a90})},{bois:BOIS})
   M.at(-.86,2.20,-.02,0,()=>{M.strand(courbe29([[0,-.10,-.01],[0,.12,-.05],[0,.20,-.16],[0,.17,-.27]],3),()=>.015,FER,g9.metal,6);M.strand([[0,.02,-.02],[0,.15,-.20]],()=>.009,FER,g9.metal,5);tour13(M,[[.018,.150,OR],[.050,.140,OR],[.070,.100,OR],[.078,.030,OR],[.108,-.040,OR],[.120,-.055,OR],[.108,-.060,OR],[.085,-.020,OR]],16,{g:g9.metal,z:-.27});M.ball(0,-.062,-.27,.022,.026,.022,FER,g9.metal,7);M.strand(courbe29([[0,-.085,-.27],[.012,-.30,-.262],[-.008,-.55,-.268],[0,-.74,-.262]],3),()=>.0085,CORDE,g9.etoffe,5);M.ball(0,-.755,-.262,.022,.026,.022,CORDE,g9.etoffe,7)})
   M.at(.98,1.92,-.075,0,()=>{M.strand(courbe29([[-.10,.17,0],[-.13,.02,-.01],[-.05,-.12,-.02],[.09,-.10,-.02],[.15,.05,-.01]],4),u=>.012+.040*u*u,0xd8c49a,g9.corne,9);M.lathe(.158,.075,-.008,[[.050,0],[.060,.010],[.058,.024],[.044,.020]],OR,g9.metal,11,{rz:-.35});M.strand(courbe29([[-.10,.17,0],[.02,.30,.02],[.15,.10,0]],3),()=>.0055,0x7a2a30,g9.etoffe,4);clou13(M,[.02,.28,.012],[0,0,-1],.012,FER,g9.metal,6)})}}
 const couchette=M=>M.at(3.90,0,-2.45,0,()=>{M.box(0,.20,.02,2.08,.36,.60,BOIS,g9.bois,{skip:'tub'});M.at(0,0,0,PI,()=>{for(let i=0;i<3;i++){panneau13(M,-.69+i*.69,.215,-.322,.67,.31,{c:BOIS,c2:CLAIR,b:.045,chevilles:false});ring3(M,-.69+i*.69,.205,-.335,.028,.005,OR,g9.metal,10,{rx:PI/2});clou13(M,[-.69+i*.69,.236,-.324],[0,0,-1],.010,OR,g9.metal,6)}listel15(M,0,.010,-.318,2.10,.040,.018,BOIS);listel15(M,0,.378,-.318,2.10,.030,.020,CLAIR)});for(const s of [-1,1])M.at(s*1.050-.026,0,0,PI/2,()=>decoupe13(M,[[-.33,0],[.33,0],...souple15([[.33,.40],[.315,.54],[.22,.60],[.02,.58],[-.16,.66],[-.33,s>0?.92:.74]],2)],.052,BOIS,{b:.007}));M.at(0,-.115,0,PI/2,()=>literie15(M,{w:.60,l:2.02,C:[0x2f4a5e,0xe6dac0,0xa8583c],c2:OR,lisere:0x2f4a5e,carres:'fleurs',couette:.56}))})
 const cordages=(M,o)=>M.at(-3.90,0,-2.46,0,()=>{M.box(0,.21,.02,2.40,.38,.56,BOIS,g9.bois,{skip:'tub'});M.at(0,0,0,PI,()=>{for(let i=0;i<4;i++)panneau13(M,-.90+i*.60,.225,-.302,.60,.33,{c:BOIS,c2:CLAIR,b:.045,chevilles:false});listel15(M,0,.010,-.298,2.44,.040,.018,BOIS)});M.at(0,.405,0,0,()=>plateau13(M,rect13(2.50,.64),0,.036,CLAIR,{lt:g9.planche}));for(const s of [-1,1])pave13(M,s*1.215,.21,.02,.040,.38,.57,BOIS)
   coussin13(M,.62,.441,-.01,1.10,.54,.105,o.main,{creux:.10,n:7,carre:3.2,coins:.03,passe:o.hem});coussin15(M,1.00,.690,-.12,.38,.38,.19,o.two,{rx:PI-1.95,ry:PI,rz:.12,motif:'clef',c2:o.main,c3:o.hem,creux:.12,n:6,dessous:true});corde15(M,-.86,.441,.02,{r:.155,e:.019,n:5});M.at(-.36,.441,.05,.5,()=>{for(const [i,c] of [0xb8332c,0xf0e2c2,0x24406f].entries())M.at(.012*i,.022+i*.040,0,.10*(i-1),()=>coussin13(M,0,-.02,0,.30,.22,.044,c,{passe:null,l:g9.etoffe,n:4,creux:0}))});lanterne15(M,-.14,.441,.16,{s:.95});M.at(-.62,.441,-.16,0,()=>{for(let i=0;i<3;i++)M.lathe(-.10+i*.012,.026+i*.046,0,[[.010,-.17],[.025,-.172],[.025,.17],[0,.17]],[0xf0e0b8,0xe6d2a4,0xf0e0b8][i],g9.mat,7,{rz:PI/2,ry:.1*i})})})
 const vieux=R9.garnir;R9.garnir=r=>{
  if(!layered||R.software){r.fixes=base;vieux.call(r,r);return}
  r.hauts=[];plafond9(r);const o=livery(),N=r.d/2,M=new Huchier15(r);r.fixes=base.map(q=>q.slice());M.at(r.x,0,r.z,0,()=>{oriel(M,N,o);treuil(M);if(libre(r,3.90,-2.45,2.2,.72)){couchette(M);r.fixes.push([3.90,-2.47,2.2,.66]);r.couchette15=true}if(libre(r,-3.90,-2.46,2.56,.72)){cordages(M,o);r.fixes.push([-3.90,-2.47,2.56,.66]);r.cordages15=true}})
  {const m=murDe(r,'ouest'),c=cos(m.ry),q=sin(m.ry),u=-.55,g=group(r.murs.ouest,m.x+c*(u-.585)+q*.115,0,m.z-q*(u-.585)+c*.115),V9=new Huchier15(r);g.rotation.y=m.ry;const p=group(g);vantail15(V9,1.17,2.235,true,0x6a4128);V9.build(p,{cast:false});r.vantaux15=[{pivot:p,x:m.x+c*u,z:m.z-q*u,pres:1.75,ouvre:-1.60,ang:0}]}
  M.build(town);feux15(group(town),M.feux);for(const [x,z,w,d] of r.fixes)wall(r.x+x,r.z+z+(z===base[0][1]?0:.0),w-.1,d-.04,false)
  for(const c in murs){const m=murDe(r,c),W=new Huchier15(r),B=new Mason();W.at(m.x,0,m.z,m.ry,()=>B.at(m.x,0,m.z,m.ry,()=>murs[c](W,B)));if(W.n)W.build(r.murs[c],{cast:false});if(B.n)B.build(r.murs[c],{cast:false});feux15(r.murs[c],W.feux)}}
}
{
 const avant=biens.liste.pont.meubles.pont2.map(o=>({...o})),neuf=[{k:'grande_table',x:-2.6,z:.35,h:0},{k:'banc',x:-2.6,z:1.35,h:0},{k:'banc',x:-2.6,z:-.65,h:PI},...avant.filter(o=>!['grande_table','banc'].includes(o.k)),{k:'chandelles',x:-2.62,z:.55,h:0},{k:'pichet',x:-3.12,z:.38,h:.2},{k:'fruits',x:-2.02,z:.36,h:0},{k:'grimoire',x:-2.60,z:.14,h:PI}]
 biens.liste.pont.meubles.pont2=neuf;const pareil=(A,B)=>A.length===B.length&&A.every((o,i)=>['k','x','z','h'].every(c=>typeof o[c]==='number'?abs(o[c]-(B[i][c]||0))<.02:o[c]===B[i][c]))
 const ouvrir=biens.ouvrir;biens.ouvrir=function(id,...q){if(id==='pont'&&nid.salles?.pont2&&pareil(nid.salles.pont2,avant))nid.salles.pont2=neuf.map(o=>({...o}));return ouvrir.call(this,id,...q)}
}
//@@ premiers.js
'use strict'
{
 const B=g9.bois,F=g9.metal,E=g9.email,D=g9.etoffe,fer=0x4a4652,laiton=0xd9a441,etain=0xb7bdc9,lin=0xf4ecda,mie=0xf2d49a,croute=0xc07c34
 const cires={},feu=(M,k,q)=>{const p=M.point(...q);(cires[k]??=[]).push([p.x,p.y,p.z,1])}
 const refait=(k,make,vivant)=>{const G=nidGoods[k];if(!G)return;G.make=M=>{cires[k]=[];make(M)};if(vivant){vivants29['premier_'+k]=vivant===true?g=>{if(cires[k]?.length)flammes12(g,cires[k],.046);return ()=>{}}:vivant;G.vivant='premier_'+k}furnishings[k]=G}
 const assiette=(M,x,y,z,r=.105,c=etain,g=F)=>tour13(M,[[r*.55,0,c],[r*.62,.004,c],[r*.95,.014,c],[r,.018,c],[r*.97,.021,c],[r*.62,.009,c],[0,.007,c]],18,{g,x,y,z})
 const gobelet=(M,x,y,z,c=etain,vin=0x7a1f2a)=>{tour13(M,[[.024,0,c],[.030,.006,c],[.022,.016,c],[.031,.048,c],[.036,.086,c],[.032,.086,c],[.026,.040,0x8a8f9c]],13,{g:F,x,y,z});M.lathe(x,y+.064,z,[[.0318,0],[0,.001]],vin,g9.verre,11)}
 const cruche=(M,x,y,z,s=1,c=0x3f6f9a,c2=0xf0ead8,ry=0)=>M.at(x,y,z,ry,()=>{tour13(M,[[.046,0,c],[.056,.010,c],[.074,.058,c],[.076,.098,c],[.056,.142,c],[.038,.170,c],[.038,.190,c],[.048,.218,c],[.043,.219,c],[.031,.186,mixColor(c,0,.4)]],18,{g:E});for(const [r,h] of [[.0772,.080],[.0392,.180]])M.lathe(0,0,0,[[r,h-.006],[r+.0014,h],[r,h+.006]],c2,E,18);for(let i=0;i<8;i++){const a=i*tau/8;tache15(M,[[-.011,.092],[0,.078],[.011,.092],[0,.112]],(u,v)=>{const R9=mix(.0768,.0735,clamp((v-.078)/.034))+.0006,h=a+u/R9;return {p:[sin(h)*R9,v,-cos(h)*R9],n:[sin(h),.15,-cos(h)]}},c2,{l:E})}M.strand(courbe29([[-.040,.196,0],[-.092,.198,0],[-.108,.142,0],[-.082,.082,0],[-.066,.070,0]],3),u=>.0092-.002*u,c,E,7)},{s})
 const miche=(M,x,y,z,s=1,ry=0)=>M.at(x,y,z,ry,()=>{M.ball(0,.034,0,.100,.050,.078,croute,g9.mat,14,{shade:.42});for(const q of [-.045,0,.045])nappe13(M,4,1,(u,v)=>{const Z=(u-.5)*.096,X=q+(v-.5)*.015*(1-abs(u*2-1)**2)+Z*.30;return [X,.0352+.0496*sqrt(max(0,1-(X/.100)**2-(Z/.078)**2)),Z]},mie,g9.mat)},{s})
 const petitpain=(M,x,y,z,h=0)=>{M.ball(x,y+.026,z,.044,.030,.036,0xcf8a40,g9.mat,10,{ry:h,shade:.35});M.strand([[x-.024*cos(h),y+.0540,z+.024*sin(h)],[x+.024*cos(h),y+.0540,z-.024*sin(h)]],()=>.0032,mie,g9.mat,3)}
 const pomme=(M,x,y,z,c,r=.040)=>{M.ball(x,y+r*.9,z,r,r*.92,r,c,E,12);M.strand([[x,y+r*1.72,z],[x+.004,y+r*2.1,z+.002]],()=>.0022,0x4a3020,B,3)}
 const fromage=(M,x,y,z,ry=0)=>M.at(x,y,z,ry,()=>{const a0=.5,arc=tau*.80;M.lathe(0,0,0,[[.086,0],[.092,.008],[.092,.046],[.084,.056]],0xd8463a,g9.mat,20,{arc,from:a0});M.lathe(0,0,0,[[.084,.0562],[0,.0562]],0xf6d060,g9.mat,20,{arc,from:a0});for(const h of [a0,a0+arc])face13(M,[[0,.002,0],[sin(h)*.089,.002,-cos(h)*.089],[sin(h)*.086,.056,-cos(h)*.086],[0,.056,0]],[h<1?-cos(h):cos(h),0,h<1?-sin(h):sin(h)],[[0,0],[.09,0],[.09,.05],[0,.05]],0xf2c650,g9.mat);for(const [r,q] of [[.034,.030],[.062,.018]])for(const h of [a0,a0+arc])M.ball(sin(h)*r,q,-cos(h)*r,.0075,.0075,.0075,0xd9a83a,g9.mat,6)})
 const planche=(M,x,y,z,w,d,ry=0)=>M.at(x,y,z,ry,()=>{plateau13(M,rect13(w,d,.03,3),0,.018,0xb98350,{});M.lathe(w/2-.03,.0184,0,[[.010,0],[.013,.0012],[.010,.0016]],0x5a3a22,B,10)})
 const couteau=(M,x,y,z,ry=0)=>M.at(x,y,z,ry,()=>{M.box(0,.003,-.045,.013,.003,.100,etain,F);pave13(M,0,.006,.040,.015,.011,.075,0x5a3420,B,{b:.003})})
 const couvert=(M,x,y,z,ry=0,{pain=false}={})=>M.at(x,y,z,ry,()=>{assiette(M,0,0,0);gobelet(M,-.135,0,.050);couteau(M,.125,0,-.005);if(pain)petitpain(M,-.135,0,-.060,.6)})
 const nappe26=(M,X,Z,y,H,c,ourlet,{plis=24,coin=.10}={})=>{const C=rect13(2*X,2*Z,.05,3),L=ligne13([...C,C[0]].map(p=>[p[0],0,p[1]])),k9=(x,z)=>Math.exp(-(((X-abs(x))**2+(Z-abs(z))**2)/.010)),f=(u,v)=>{const [x,,z]=L(u),a=L((u+.004)%1),q=L((u+.996)%1),l=hypot(a[0]-q[0],a[2]-q[2])||1,nx=(a[2]-q[2])/l,nz=-(a[0]-q[0])/l,k=k9(x,z),pli=(sin(u*tau*plis)+.35*sin(u*tau*11+1.3))*(1-k),h=H+coin*k+.006*sin(u*tau*plis+.8),w=v**.62*(.022+.020*pli*(.45+.55*v)+.030*k);return [x+nx*w,y-h*v,z+nz*w]},ton=(u,v)=>.84+.25*sin(u*tau*plis)*min(1,v*2.2)
  for(const [v0,v1,nv,cc] of [[0,.76,3,c],[.76,.90,1,ourlet],[.90,1,1,c]])nappe13(M,96,nv,(u,v)=>f(u,mix(v0,v1,v)),cc,D,{centre:[0,y-.3,0],boucle:true,e:.0015,k:(u,v)=>ton(u,mix(v0,v1,v)),uv:(u,v)=>[u*5,-mix(v0,v1,v)*.25]});nappe13(M,40,1,(u,v)=>{const p=f(u,v);return [p[0]*.992,p[1],p[2]*.992]},mixColor(c,0x8a7a60,.3),D,{centre:[0,y-.3,0],boucle:true,dedans:true,k:()=>.62});fond13(M,C,y+.0015,c,D)}
 refait('chaise',M=>chaise15(M,{h:.48,w:.52,d:.50,H:1.08}))
 refait('tabouret',M=>tabouret15(M,0,0,{h:.42,r:.225}))
 refait('lit',M=>{const o=livery();M.at(-.38,0,.03,0,()=>lit15(M,{w:1.06,l:2.02,tete:1.14,pied:.62,motif:'etoile',C:[o.main,0xf0e2c2,o.two],c2:o.hem,lisere:o.main}))
  tapis15(M,.58,-.12,.62,1.02,{motifs:['etoile'],fond:o.two,bord:o.main,fil:o.hem,s:.20,semis:false});gueridon15(M,.60,.80,{r:.205,h:.56});M.at(.60,.5545,.80,0,()=>{feu(M,'lit',bougie15(M,-.055,0,.045,{h:.105}));M.at(.060,0,-.050,.45,()=>{for(const s of [0,1])pave13(M,0,.004+s*.030,0,.130,.006,.180,0x7a2420,g9.cuir,{b:.002});M.box(.003,.019,0,.120,.025,.170,0xf0e4c4,g9.mat,{skip:'ub'});pave13(M,-.064,.019,0,.006,.034,.180,0x6a1e1c,g9.cuir,{b:.002});M.lathe(0,.0375,0,[[.018,0],[.020,.0015],[.014,.003]],laiton,F,10)})});bottes15(M,.52,-.68,.35,{c:0x5a3a28,revers:0xa8693c})},true)
 refait('gueridon',M=>{gueridon15(M,0,0,{r:.31,h:.70});M.at(0,.6945,0,0,()=>{feu(M,'gueridon',bougie15(M,.055,0,.080,{h:.165,r:.019}))
  M.at(-.105,0,-.060,.38,()=>{pave13(M,0,.0035,0,.165,.005,.105,0xf4e8cc,g9.mat,{b:.001});for(const s of [-1,1])trait15m(M,[[s*.080,.0068,-.050],[0,.0070,.012]]);tour13(M,[[.016,0,0xa8282c],[.017,.003,0xb8333a],[.012,.005,0xc9454a],[0,.0044,0xb8333a]],12,{g:E,x:0,y:.0062,z:.010})})
  M.at(.130,0,-.115,-.5,()=>{ring3(M,0,.005,0,.030,.0036,fer,F,16);for(const [a,l,c] of [[.5,.085,laiton],[1.1,.070,fer]])M.at(0,.0045,0,a,()=>{M.strand([[.028,0,0],[.028+l,0,0]],()=>.0042,c,F,6);ring3(M,.022,.001,0,.0120,.0034,c,F,10);for(const q of [0,.014])M.box(.022+l-q,0,.010,.005,.004,.014,c,F)})})})},true)
 const trait15m=(M,P)=>M.strand(P,()=>.0009,0xb8a27a,g9.mat,3)
 refait('table_nappe',M=>{const o=livery(),X=.66,y=.770;for(const s of [-1,1])for(const k of [-1,1])pied15(M,s*(X-.09),k*(X-.09),y-.03,.036,noyer13,10);nappe26(M,X,X,y,.27,0xf6f0e2,o.main,{plis:26,coin:.11})
  {const r=.60,P=[[0,-r],[r,0],[0,r],[-r,0]];M.color(o.main);facette9(M,P.map(p=>[p[0],y+.0032,p[1]]),[0,1,0],P,g9.velours);for(const [q,w,c] of [[.93,.016,o.hem],[.80,.006,o.hem]])galon13(M,[...P,P[0]].map(p=>[p[0]*q,y+.0035,p[1]*q]),w,[0,1,0],c,D,{dz:.0012,o:w>.01?orn9.corde:0});marque15(D,()=>motifs15.etoile(M,plat15(0,y+.0040,0,.17),o.hem,0xf6f0e2))}
  M.at(0,y+.003,0,0,()=>{for(let i=0;i<4;i++){const a=i*PI/2;M.at(sin(a)*.475,0,-cos(a)*.475,-a,()=>couvert(M,0,0,0,0,{pain:i%2===0}))}
   tour13(M,[[.070,0,etain],[.076,.008,etain],[.026,.022,etain],[.022,.060,etain],[.095,.086,etain],[.150,.112,etain],[.157,.118,etain],[.145,.116,etain],[.080,.094,0x8a8f9c],[0,.088,0x8a8f9c]],22,{g:F});for(const [x,z,h,c] of [[-.055,-.035,.098,0xc23a2c],[.050,-.050,.098,0x9ab83c],[.062,.040,.098,0xd8902c],[-.035,.060,.098,0xc8452c],[.004,-.002,.150,0xd04a34]])pomme(M,x,h,z,c,.042)
   cruche(M,-.250,0,.115,1.0,0x3f6f9a,0xf0ead8,.6);for(const s of [-1,1])feu(M,'table_nappe',bougie15(M,s*.215,0,-.150,{h:.150}))})},true)
 refait('banquet',M=>{const o=livery(),y=.785;M.at(0,0,0,PI/2,()=>{table15(M,{w:2.56,d:.78,h:y,chemin:{c:o.main,c2:o.hem,l:.26,L9:.17}})
   for(const s of [-1,1])M.at(0,0,s*.555,0,()=>{plateau13(M,rect13(2.20,.235,.02,2),.405,.045,chene13,{});for(const q of [-1,1])M.at(q*.86-.025,0,0,PI/2,()=>decoupe13(M,miroir15([[0,.405],[.095,.405],...souple15([[.085,.300],[.060,.210],[.085,.110]],2),[.112,0],[.060,0],...souple15([[.040,.050],[0,.072]],2)]).reverse(),.050,noyer13,{b:.006}));pave13(M,0,.250,0,1.76,.060,.030,noyer13)})
   M.at(0,y+.005,0,0,()=>{
    planche(M,-.02,0,0,.52,.29);M.at(-.02,.018,0,.12,()=>sculpte13(M,'roti',0,0,0,{s:1.28,c:0xb8642a,l:E,patine:.9,teinte:(x,q,z,k)=>q>.135?0x8f4318:q>.09?0xa9551f:q<.045||k<.45?0xd08a3c:0xbd6a28}));for(const [x,z,c] of [[-.235,-.085,0xc8452c],[-.225,.080,0x9ab83c],[.190,.095,0xd8902c],[.200,-.090,0xc23a2c]])pomme(M,x,.018,z,c,.034)
    miche(M,.560,0,.075,1.15,.4);miche(M,.720,0,-.060,1.0,-.5);fromage(M,-.560,0,-.050,.8);planche(M,-.560,-.002,-.050,.26,.24,.2);cruche(M,.420,0,-.135,1.15,0xa8573a,0xf0dfb8,2.4);cruche(M,-.830,0,.090,1.15,0xa8573a,0xf0dfb8,-.5)
    for(const [x,s] of [[.300,1],[-.350,-1]])feu(M,'banquet',bougie15(M,x,0,s*.055,{h:.170}))
    for(const s of [-1,1])for(const [i,x] of [-.92,-.32,.30,.90].entries())M.at(x,0,s*.285,s>0?PI:0,()=>{tour13(M,[[.040,0,0x9a6238],[.048,.006,0x9a6238],[.080,.036,0x9a6238],[.086,.050,0xb87a48],[.079,.050,0x8a5530],[.040,.016,0x6a3e24],[0,.012,0x6a3e24]],16,{g:B});M.lathe(0,.034,0,[[.072,0],[0,.002]],[0xc8863a,0xa8482c,0x9aa04a][(i+(s>0?1:0))%3],E,14);gobelet(M,-.130,0,.030,i%2?laiton:etain);M.strand(courbe29([[.020,.046,.010],[.070,.066,-.020],[.115,.074,-.050]],3),()=>.0046,0xb98350,B,5)})})})},true)
 refait('commode',M=>{const X=.285,Z=.245,h=.560;for(const s of [-1,1])for(const k of [-1,1])pied15(M,s*X,k*Z,h,.027,noyer13,9);for(const s of [-1,1])pave13(M,s*X,.115,0,.030,.036,2*Z,noyer13);pave13(M,0,.115,0,2*X,.036,.030,noyer13);M.lathe(0,.134,0,[[.020,0],[.030,.012],[.018,.030],[0,.036]],chene13,B,9)
  M.box(0,h+.070,.004,2*X+.044,.140,2*Z+.030,mixColor(noyer13,0,.25),B,{skip:'uf'});panneau13(M,0,h+.070,-Z-.026,2*X+.056,.140,{c:noyer13,c2:chene13,b:.028,chevilles:false});for(const s of [-1,1]){M.at(s*(X+.0285),0,0,s*-PI/2,()=>panneau13(M,0,h+.070,0,2*Z+.052,.140,{c:noyer13,c2:chene13,b:.030,chevilles:false}));clou13(M,[s*.110,h+.070,-Z-.024],[0,0,-1],.015,laiton,F,9)}listel15(M,0,h-.010,-Z-.026,2*X+.060,.022,.014,noyer13)
  plateau13(M,rect13(2*X+.090,2*Z+.090,.012,2),h+.140,.028,chene13,{})
  M.at(0,h+.214,-.075,0,()=>{pave13(M,0,0,0,.560,.022,.375,chene13);pave13(M,0,.020,-.184,.560,.030,.018,noyer13);livre15(M,.010,.012,.005,{w:.165,d:.235,cuir:0x24406f,lignes:9})},{rx:-.30});for(const s of [-1,1])M.at(s*.272-.008,h+.168,-.075,PI/2,()=>decoupe13(M,[[-.180,0],[.180,0],[.180,.090],[-.180,-.004+.012]],.016,noyer13,{b:.003}))
  M.at(0,h+.168,.195,0,()=>{for(const x of [-.292,0,.292])pave13(M,x,.075,.010,.016,.150,.120,noyer13);pave13(M,0,.156,.010,.620,.018,.136,chene13);M.box(0,.075,.066,.590,.150,.010,mixColor(noyer13,0,.3),B);for(let i=0;i<4;i++)M.box(-.235+i*.026,.055,.005,.018,.105-.012*(i%3),.085,[0x7a2420,0x2f5a40,0xb0862c,0x2a4a7c][i],g9.cuir);for(const [x,y,c] of [[.085,.022,0xf0e4c4],[.150,.022,0xe6d2a4],[.118,.062,0xf0e4c4]]){M.lathe(x,y,.010,[[0,-.060],[.0205,-.060],[.0205,.050],[0,.050]],c,g9.mat,9,{rx:PI/2});M.lathe(x,y,-.030,[[.0212,-.004],[.0212,.004]],0xa8282c,D,9,{rx:PI/2})}
   M.at(0,.165,.004,0,()=>{tour13(M,[[.032,0,0x2f5f7a],[.036,.006,0x2f5f7a],[.034,.028,0x2f5f7a],[.016,.040,0x2f5f7a],[.018,.046,0x2f5f7a],[.012,.045,0x15131c],[0,.040,0x15131c]],14,{g:E,x:.170});if(typeof plume13==='function')plume13(M,[[.170,.042,0],[.190,.115,-.010],[.225,.190,-.012],[.290,.245,.004]],.026,0xf4ecda);feu(M,'commode',bougie15(M,-.200,0,0,{h:.120}))})})},true)
 refait('coffre',M=>coffre15(M,{w:.88,d:.62,h:.70}))
 const rond=(r,n=20)=>Array.from({length:n},(_,i)=>[sin(i*tau/n)*r,-cos(i*tau/n)*r]),robinet=(M,x,y,z)=>{M.lathe(x,y,z,[[.020,0],[.024,.008],[.013,.016],[.012,.060],[.020,.068],[.020,.078],[.011,.084],[.011,.110]],laiton,F,10,{rx:-PI/2});M.strand(courbe29([[x,y,z-.092],[x,y-.002,z-.112],[x,y-.034,z-.116]],3),()=>.0095,laiton,F,7);M.strand([[x,y+.012,z-.074],[x,y+.044,z-.074]],()=>.0050,laiton,F,6);M.strand([[x-.022,y+.046,z-.074],[x+.022,y+.046,z-.074]],()=>.0062,laiton,F,6)}
 refait('tonneau',M=>{tonneau15(M,0,0,0,{r:.42,h:.92,plein:chene13});M.at(0,.868,0,.4,()=>{plein13(M,rond(.362,22),.003,0xa9743c,g9.planche);pave13(M,0,.014,0,.60,.022,.070,noyer13)});M.lathe(0,.10,0,[[.395,-.02],[0,-.02]],0x4a3020,g9.mat,20)
  M.at(.120,.895,-.110,0,()=>{gobelet(M,0,0,0,laiton,0xc8862a);for(const [x,z,h] of [[-.110,.030,.3],[-.075,-.035,1.1]])pave13(M,x,.012,z,.024,.024,.024,0xf6efe0,g9.corne,{b:.004,ry:h})});M.at(-.160,.8745,.040,.8,()=>{for(let i=0;i<3;i++)pave13(M,.012*i,.003+i*.0022,.010*i,.085,.0016,.120,[0xf2e4c4,0xe8d4a8,0xf6ecd4][i],g9.mat,{b:.0005,ry:.24*i})})})
 refait('futs',M=>{const corps=(x,y,r,l,k)=>M.at(x,y,0,0,()=>{M.at(0,0,l/2,0,()=>{tonneau15(M,0,0,0,{r,h:l,plein:0xa9743c,c:k?0x9a6238:chene13});M.lathe(0,.045,0,[[r*.84,0],[0,.001]].reverse(),0x6a4426,g9.mat,14)},{rx:-PI/2});M.lathe(0,0,-l/2+.050,[[r*.80,0],[r*.12,-.002]],0xa9743c,B,14,{rx:-PI/2})})
  const y0=.300,l=.62;for(const [x,k] of [[-.290,0],[.290,1]]){corps(x,y0,.268,l,k);robinet(M,x,y0-.110,-l/2+.052)}corps(0,y0+.452,.225,.54,0)
  for(const s of [-1,1]){pave13(M,0,.045,s*.215,1.20,.090,.075,noyer13);for(const x of [-.560,-.020,.020,.560])M.at(x,.090,s*.215,0,()=>pave13(M,0,.030,0,.085,.055,.070,chene13,B,{rz:x<-.5||x===.020?-.45:.45}))}
  M.at(0,y0+.452,-.27+.048,0,()=>ecrit15(M,'Cidre',.128,-.028,.058,-.001,{c:0x3a2014,w:.0050}));for(const x of [-.290,.290])M.lathe(x,y0+.262,0,[[.020,0],[.024,.012],[.018,.022],[0,.024]],0xb98350,B,9)
  cruche(M,-.290,0,-l/2-.075,.95,0xa8573a,0xf0dfb8,2.2)})
}
{
 const B=g9.bois,F=g9.metal,E=g9.email,D=g9.etoffe,P9=g9.pierre,T9=g9.mat,laiton=0xd9a441,CREPI=0xf1e6cc,PIERRE=0xcabfa8,HERBE=0x6f9a48
 const refait=(k,make,vivant)=>{const G=nidGoods[k];if(!G)return;G.make=make;if(vivant){vivants29['premier_'+k]=vivant;G.vivant='premier_'+k}furnishings[k]=G}
 const toit=(M,x,y,z,r,h,c,{n=14,rangs=5,l=E,creux=.10}={})=>{const L=[];for(let j=0;j<rangs;j++){const u=j/rangs,v=(j+1)/rangs,R9=q=>r*(1-q)**(1+creux*2)*(1-creux*sin(PI*q));L.push([R9(u)*1.05+.0012,h*u-.003],[R9(v)+.0004,h*v-.002])}L.push([0,h+.004]);for(let j=0;j<rangs;j++)M.lathe(x,y,z,[[max(0,L[j*2][0]-.006),L[j*2][1]-.001],L[j*2],L[j*2+1]],mixColor(c,j%2?0xffffff:0x101828,j%2?.10:.08),l,n);M.lathe(x,y+h-.012,z,[[.005,0],[.007,.006],[.003,.012],[.0075,.021],[0,.030]],laiton,F,8)}
 const fanion=(M,x,y,z,c,h=.075,s=1)=>{M.strand([[x,y,z],[x,y+h,z]],()=>.0020,0x6a4a2c,B,5);for(const k of [-1,1]){M.color(c);facette9(M,[[x,y+h-.002,z+k*.0006],[x+s*.024,y+h-.007,z+.004+k*.0006],[x+s*.050,y+h-.012,z-.002+k*.0006],[x+s*.024,y+h-.020,z+.003+k*.0006],[x,y+h-.026,z+k*.0006]],[0,0,k],[[0,0],[.02,0],[.05,.01],[.02,.02],[0,.02]],D,[1.05,1,.9,.95,1])}}
 const buisson=(M,x,y,z,r,c=0x5f8f3e)=>{for(const [a,b,h,k] of [[0,0,.75,1],[.8,.3,.5,.72],[-.7,.4,.48,.70],[.1,-.8,.46,.66]])M.ball(x+a*r*.7,y+h*r,z+b*r*.7,r*k,r*k*.86,r*k,mixColor(c,k<.7?0x2f5a2a:0xb8d46a,.14),T9,8,{shade:.4})}
 const fenetre=(M,x,y,z,ry,w=.018,h=.030)=>M.at(x,y,z,ry,()=>{decoupe13(M,[[-w/2-.004,-h/2-.004],[w/2+.004,-h/2-.004],[w/2+.004,h*.2],...[1,2,3,4].map(i=>{const a=i/5*PI;return [cos(a)*(w/2+.004),h*.2+sin(a)*(w/2+.006)]}),[-w/2-.004,h*.2]],.004,0x5a3a24,{b:.001,dos:false});face13(M,[[-w/2,-h/2,-.0006],[w/2,-h/2,-.0006],[w/2,h*.2,-.0006],[0,h*.2+w/2+.002,-.0006],[-w/2,h*.2,-.0006]],[0,0,-1],[[-w/2,-h/2],[w/2,-h/2],[w/2,h*.2],[0,h/2],[-w/2,h*.2]],0xf0b45a,g9.lueur,{k:.62});M.box(0,-.002,-.0012,.0016,h,.0012,0x4a3020,B,{skip:'b'});M.box(0,-.002,-.0012,w,.0016,.0012,0x4a3020,B,{skip:'b'})})
 const socle=(M,w,d,h)=>{plateau13(M,rect13(w,d,.04,3),0,h,noyer13,{P:[[-.010,0],[0,.004],[0,h*.36],{c:chene13},[-.004,h*.44],[-.004,h*.62],{c:noyer13},[-.010,h*.70],[-.013,h]]})}
 const AXE=[0,.455,-.108]
 refait('moulin',M=>{const o=livery();socle(M,.60,.43,.046);M.at(0,.046,0,0,()=>{
   nappe13(M,18,12,(u,v)=>{const x=(u-.5)*.560,z=(v-.5)*.390,q=clamp(1-hypot(x/.27,(z-.02)/.19));return [x,.002+.044*ease(q)+.003*sin(x*61+z*43)*sin(z*71),z]},HERBE,T9,{vers:[0,1,0],k:(u,v)=>.86+.20*abs(sin(u*37)*sin(v*29))});
   for(let i=0;i<7;i++){const u=i/6,x=.005+.030*sin(u*4),z=-.080-.105*u;tache15(M,rond13(0,0,1,9,.8),plat15(x,.0445-.040*ease(u*1.05)+.0025,z,.024-.004*u),mixColor(0xe0c890,0xb8955a,.12*(i%3)),{l:T9,dz:.0008+.0002*i})}
   for(const [x,z,r] of [[-.215,.120,.038],[-.170,.150,.027],[.225,.125,.034],[.235,-.120,.024]])buisson(M,x,.004,z,r);for(let i=0;i<5;i++)M.box(.118+i*.034,.024,-.158,.008,.040,.006,0xb98a58,B);for(const y of [.018,.032])M.box(.186,y,-.158,.150,.005,.004,0xa87848,B)
   const tour=[[.128,.030],[.118,.085],[.082,.350]],R8=y=>y<.085?mix(.128,.118,clamp((y-.03)/.055)):mix(.118,.082,(y-.085)/.265),coin=(i,y,e=0)=>{const a=(i+.5)*tau/8;return [sin(a)*(R8(y)+e),y,.02-cos(a)*(R8(y)+e)]};M.lathe(0,0,.02,[[.134,.026],[.136,.040],[.128,.080],[.122,.086]],PIERRE,P9,8,{from:PI/8});M.lathe(0,0,.02,[[R8(.085),.085],[R8(.350),.350]],CREPI,T9,8,{from:PI/8})
   for(let i=0;i<8;i++){M.strand([coin(i,.086),coin(i,.350)],()=>.0052,noyer13,B,5);for(const y of [.200,.300])M.strand([coin(i,y),coin(i+1,y)],()=>.0040,noyer13,B,4)}
   M.at(0,.030,.02-R8(.075)*cos(PI/8)-.004,0,()=>{decoupe13(M,miroir15([[0,.094],...[1,2,3].map(i=>{const a=PI/2-i*PI/6;return [cos(a)*.026,.068+sin(a)*.026]}),[.026,0],[0,0]]).reverse(),.012,0x7a4a2c,{b:.002});for(const x of [-.011,0,.011])M.box(x,.036,-.0008,.0012,.070,.001,0x4a2c1a,B,{skip:'b'});clou13(M,[.016,.042,-.001],[0,0,-1],.0032,laiton,F,6);for(const [y,w] of [[-.004,.070],[-.012,.086]])pave13(M,0,y,-.012-(w-.070)*.8,w,.010,.030,PIERRE,P9,{b:.002})});for(const [i,y] of [[0,.250],[2,.255],[6,.255]]){const a=i*tau/8;fenetre(M,sin(a)*(R8(y)*cos(PI/8)+.0008),y,.02-cos(a)*(R8(y)*cos(PI/8)+.0008),-a)}
   M.lathe(0,.150,.02,[[.090,0],[.156,0],[.158,.004],[.156,.008],[.090,.008]],0xa9743c,g9.planche,24);for(let i=0;i<8;i++){const a=(i+.5)*tau/8,s=sin(a),k=-cos(a);M.strand([[s*R8(.112),.112,.02+k*R8(.112)],[s*.146,.150,.02+k*.146]],()=>.0042,noyer13,B,4)}for(let i=0;i<20;i++){const a=(i+.5)*tau/20;M.strand([[sin(a)*.151,.158,.02-cos(a)*.151],[sin(a)*.151,.186,.02-cos(a)*.151]],()=>.0024,noyer13,B,4)}ring3(M,0,.187,.02,.151,.0036,0xa9743c,B,24)
   M.lathe(0,.350,.02,[[.086,-.002],[.098,.004],[.098,.012],[.090,.016]],noyer13,B,16);toit(M,0,.364,.02,.093,.128,0xa8483a,{n:16,rangs:6,creux:-.16});M.strand([[0,.409,.040],[0,.409,-.100]],()=>.0095,noyer13,B,8);M.at(0,.497,.02,.5,()=>{M.strand([[0,-.012,0],[0,.048,0]],()=>.0020,laiton,F,5);M.box(0,.040,0,.062,.0022,.0022,laiton,F);for(const k of [-1,1]){M.color(laiton);facette9(M,[[-.034,.030,k*.0005],[-.014,.040,k*.0005],[-.034,.052,k*.0005]],[0,0,k],[[0,0],[.02,.01],[0,.02]],F);facette9(M,[[.026,.034,k*.0005],[.044,.040,k*.0005],[.026,.047,k*.0005]],[0,0,k],[[0,0],[.02,.01],[0,.02]],F)}});
   souris13(M,-.105,.026,-.128,.35,{s:.62});for(const [x,z,h] of [[-.160,-.095,.3],[-.142,-.140,1.4],[-.186,-.132,2.2]])M.at(x,.018,z,h,()=>{M.lathe(0,0,0,[[.018,0],[.024,.008],[.024,.028],[.012,.038],[.007,.042],[.013,.050],[0,.047]],0xe9dcc0,D,9);M.lathe(0,.0385,0,[[.0085,-.002],[.0095,0],[.0085,.002]],0xa8583c,D,8)})})
  },g=>{const o=livery(),M=metier9();for(let i=0;i<4;i++)M.at(0,0,0,0,()=>{M.strand([[0,.010,0],[0,.262,0]],u=>.0056-.0020*u,noyer13,B,6);const L=.036;for(let j=0;j<7;j++)M.box(L/2-.002,.072+j*.030,.0005,L+.006,.0030,.0030,0xa9743c,B);for(const x of [L*.48,L])M.box(x,.162,.0005,.0026,.186,.0026,0xa9743c,B)
    nappe13(M,2,8,(u,v)=>[.002+u*(L-.003),.074+v*.176,-.0030-.0065*sin(PI*v)*sin(PI*u)],i%2?0xf4ead2:o.main,D,{vers:[0,0,-1],dos:.0016,k:(u,v)=>.90+.14*sin(PI*v)});for(const v of [.08,.92])galon13(M,[0,.5,1].map(u=>[.002+u*(L-.003),.074+v*.176,-.0036-.0065*sin(PI*v)*sin(PI*u)]),.007,[0,0,-1],o.hem,D,{dz:.0008})},{rz:i*PI/2+.35});
   M.lathe(0,0,0,[[0,.004],[.012,.002],[.014,-.008],[.008,-.018],[.004,-.022],[0,-.023]].map(([r,y])=>[r,y]),laiton,F,10,{rx:PI/2});const h=group(g,...AXE);M.build(h);let v=.35;return (r,d,q)=>{const e=d||0,p=r&&q?clamp(1.6-hypot(here.x-r.x-q.x,here.z-r.z-q.z)*.35):0;v+=(.35+1.5*p-v)*min(1,e*1.5);h.rotation.z-=v*e}})
 refait('chateau',M=>{const o=livery(),bleu=o.main;socle(M,.485,.535,.044);M.at(0,.044,0,0,()=>{
   nappe13(M,14,14,(u,v)=>{const x=(u-.5)*.450,z=(v-.5)*.500;return [x,.004+.0006*sin(x*90+z*30)*sin(z*80),z]},0x3f86a8,g9.verre,{vers:[0,1,0],k:(u,v)=>.86+.22*abs(sin(u*31)*sin(v*23))});const H0=.050,bosse=(h,r)=>1+.05*sin(h*5+r*9)+.035*sin(h*9+1.3);const pente=(L,v)=>{const i=min(L.length-2,floor(v*(L.length-1))),k=v*(L.length-1)-i;return mix(L[i],L[i+1],k)};nappe13(M,44,5,(u,v)=>{const h=u*tau,r=pente([.214,.204,.196,.184,.174,.166],v)*mix(bosse(h,.4),bosse(h,1),v)*(1-(1-v)*.17*Math.exp(-((atan2(sin(h),cos(h))/.42)**2)));return [sin(h)*r,pente([-.004,.012,.024,.036,.046,H0],v),-cos(h)*r*1.1]},0x8d8272,P9,{centre:[0,-.10,0],boucle:true,k:(u,v)=>.70+.34*v+.12*abs(sin(u*47))});nappe13(M,28,2,(u,v)=>{const h=u*tau,r=v*.168*bosse(h,1);return [sin(h)*r,H0+.001,-cos(h)*r*1.1]},HERBE,T9,{vers:[0,1,0],boucle:true})
   nappe13(M,16,8,(u,v)=>{const w=min(1,v*8/7),x=(u-.5)*.200,z=mix(-.198,-.2480,w),q=min(clamp((1-abs(u-.5)*2)*2.6),clamp(w*3.2+.02));return [x,v>.99?.001:.001+.0465*ease(q),v>.99?-.2500:z]},HERBE,T9,{vers:[0,1,0],k:(u,v)=>.86+.22*abs(sin(u*29)*sin(v*17))});for(let i=0;i<4;i++)tache15(M,rond13(0,0,1,9,.8),plat15(.004*(i%2?1:-1),.0478,-.216-i*.009,.0105),mixColor(0xe0c890,0xb8955a,.12*i),{l:T9,dz:.0008+.0002*i})
   M.at(0,H0,0,0,()=>{
    const creneaux=(x0,z0,x1,z1,y,n,e=.012)=>{for(let i=0;i<n;i++){const u=(i+.5)/n;M.box(mix(x0,x1,u),y+.0065,mix(z0,z1,u),abs(x1-x0)>abs(z1-z0)?abs(x1-x0)/n*.56:e,.013,abs(x1-x0)>abs(z1-z0)?e:abs(z1-z0)/n*.56,PIERRE,P9)}},W=.122,h=.092
    for(const s of [-1,1]){pave13(M,s*W,h/2,0,.022,h,2*W,PIERRE,P9,{b:.002});creneaux(s*(W+.005),-W+.03,s*(W+.005),W-.03,h,7)}pave13(M,0,h/2,W,2*W,h,.022,PIERRE,P9,{b:.002});creneaux(-W+.03,W+.005,W-.03,W+.005,h,7);for(const s of [-1,1]){pave13(M,s*.078,h/2,-W,.080,h,.022,PIERRE,P9,{b:.002});creneaux(s*.056,-W-.005,s*.100,-W-.005,h,2)}
    const ronde=(x,z,r,H,t9,{c=bleu,flag=o.hem,s=1,fen=[]}={})=>{M.lathe(x,0,z,[[r*1.14,0],[r*1.03,H*.14],[r,H*.86],[r*1.02,H*.88],[r*1.24,H*.93],[r*1.24,H]],PIERRE,P9,16);M.lathe(x,H,z,[[r*1.24,0],[r*1.24,.003],[r*1.05,.003]],PIERRE,P9,16);for(let i=0;i<8;i++){const a=(i+.5)*tau/8;M.at(x,H+.002,z,a,()=>M.box(0,.0065,-r*1.14,r*.50,.013,r*.22,PIERRE,P9))}for(let i=0;i<10;i++){const a=(i+.5)*tau/10;M.at(x,H*.905,z,a,()=>M.box(0,0,-r*1.10,r*.20,H*.035+.004,r*.20,mixColor(PIERRE,0x6a5a48,.25),P9))}if(t9){M.lathe(x,H,z,[[r*.90,.002],[r*.90,.018]],PIERRE,P9,14);toit(M,x,H+.018,z,r*1.10,t9,c);fanion(M,x,H+.018+t9+.010,z,flag,.052,s)}for(const [a,y] of fen)fenetre(M,x+sin(a)*r*1.005,y,z-cos(a)*r*1.005,-a,.012,.022)}
    ronde(-W,-W,.034,.140,.090,{s:-1,fen:[[0,.085],[-.8,.060]]});ronde(W,-W,.034,.140,.090,{fen:[[0,.085],[.8,.060]]});ronde(-W,W,.034,.150,.095,{s:-1,flag:o.two,fen:[[-1.2,.090]]});ronde(W,W,.034,.150,.095,{flag:o.two,fen:[[1.2,.090]]})
    for(const s of [-1,1])ronde(s*.040,-W-.006,.019,.128,.052,{c:o.two,s});M.at(0,0,-W-.014,0,()=>{decoupe13(M,[[-.034,0],[-.034,.122],[.034,.122],[.034,0],[.018,0],[.018,.042],...[1,2,3,4,5].map(i=>{const a=i*PI/6;return [cos(a)*.018,.042+sin(a)*.018]}),[-.018,.042],[-.018,0]].reverse(),.030,PIERRE,{l:P9,b:.0015});for(const x of [-.012,-.004,.004,.012])M.box(x,.050,.012,.0018,.022,.0018,0x3a3640,F);M.box(0,.045,.012,.030,.0018,.0018,0x3a3640,F);M.box(0,.030,.020,.036,.060,.002,0x2a1c18,T9,{skip:'b'});marque15(D,()=>{tache15(M,[[-.013,.114],[.013,.114],[.013,.090],[0,.078],[-.013,.090]],(a,b)=>({p:[a,b,-.0004],n:[0,0,-1]}),bleu,{dz:.0008});motifs15.etoile(M,mur15(0,.099,-.0012,.011),o.hem,o.hem,.9)})})
    M.at(0,-.001,-W-.016,0,()=>{for(let i=0;i<5;i++)M.box(-.016+i*.008,-.002,-.040,.0072,.004,.086,i%2?0xa9743c:0x9a6632,B);for(const z of [-.016,-.066])M.box(0,-.0055,z,.042,.004,.006,noyer13,B);for(const s of [-1,1])M.strand([[s*.021,.072,.000],[s*.0195,.038,-.034],[s*.0185,.002,-.072]],()=>.0013,0x4a4652,F,4)})
    M.at(.018,0,.030,0,()=>{pave13(M,0,.130,0,.104,.260,.104,PIERRE,P9,{b:.004});pave13(M,0,.262,0,.122,.018,.122,PIERRE,P9,{b:.003});for(const s of [-1,1]){creneaux(s*.055,-.055,s*.055,.055,.270,4,.011);creneaux(-.055,s*.055,.055,s*.055,.270,4,.011)}M.lathe(0,.270,0,[[.066,.001],[.066,.014]],PIERRE,P9,4,{from:PI/4});for(let j=0;j<6;j++){const u=j/6,v=(j+1)/6,R9=q=>.070*(1-q)**1.12;M.lathe(0,.284,0,[[R9(u)*1.06,.110*u-.002],[R9(v),.110*v-.001]],mixColor(bleu,j%2?0xffffff:0x101828,.09),E,4,{from:PI/4})}M.lathe(0,.388,0,[[.004,0],[.007,.008],[.003,.014],[0,.026]],laiton,F,8)
     for(const [x,y] of [[-.026,.205],[.026,.205],[0,.140]])fenetre(M,x,y,-.0525,0,.016,.028);for(const y of [.120,.200])fenetre(M,.0525,y,0,-PI/2,.014,.026);M.at(0,.176,-.0535,0,()=>{for(const s of [-1,1])M.box(s*.032,.004,-.002,.0016,.074,.0016,laiton,F);nappe13(M,3,4,(u,v)=>[(u-.5)*.030,-.004-v*.052+(v>.8?-(v-.8)*.05*(1-abs(u-.5)*2):0),-.0045-.0016*sin(u*7+v*3)],o.main,D,{vers:[0,0,-1]});galon13(M,[0,.5,1].map(u=>[(u-.5)*.030,-.004,-.0055]),.005,[0,0,-1],o.hem,D,{dz:.0006})})})
    ronde(-.046,.066,.030,.400,.150,{flag:o.hem,s:-1,fen:[[0,.340],[-.5,.255],[-1.3,.330]]})
    for(const [x,z,w,d,q] of [[-.074,-.020,.052,.092,0],[.088,-.046,.036,.070,0]])M.at(x,0,z,q,()=>{pave13(M,0,.026,0,w,.052,d,CREPI,T9,{b:.001});for(const s of [-1,1]){const n=[s*.80,.60,0];face13(M,[[s*(w/2+.006),.050,-d/2-.004],[s*(w/2+.006),.050,d/2+.004],[0,.050+w*.62,d/2+.004],[0,.050+w*.62,-d/2-.004]],n,[[0,0],[d,0],[d,w*.7],[0,w*.7]],0xb4573f,g9.brique)}for(const s of [-1,1])face13(M,[[-w/2,.050,s*d/2],[w/2,.050,s*d/2],[0,.050+w*.58,s*d/2]],[0,0,s],[[0,0],[w,0],[w/2,w*.6]],CREPI,T9);for(const k of [-1,1])M.box(k*w*.5,.026,-d/2-.0006,.003,.052,.002,noyer13,B);fenetre(M,0,.030,-d/2-.0014,0,.012,.022)})
    M.at(.018,.283,-.026,.30,()=>sculpte13(M,'braisou',0,0,0,{s:.27,c:0x3f9a5a,l:E,patine:.8}));for(const [x,z,c] of [[-.150,-.004,0],[.152,.050,1],[-.146,.060,0]].map(q=>[q[0],q[1],q[2]]))for(let j=0;j<3;j++)M.lathe(x,.004+j*.017,z,[[.017-j*.004,0],[.006,.024],[0,.026]],j%2?0x3f7f3f:0x35703a,T9,8)})
   for(const [x,c,p] of [[-.018,bleu,0xe9d9a0],[.020,0xb8332c,0xf4ead2]])M.at(x*1.7,.0670,-.2330,x*8,()=>{M.lathe(0,-.0195,0,[[.0060,0],[.0062,.010],[.0078,.016],[.0040,.020]],0xa9b4c4,F,8);M.lathe(0,-.0195,0,[[.0064,.004],[.0072,.012]],c,D,8);M.ball(0,.0065,0,.0070,.0074,.0070,0xb7c0ce,F,9);M.box(0,.0070,-.0064,.0090,.0018,.0020,0x1c1820,T9);M.ball(0,.0148,.0015,.0022,.0042,.0040,p,D,6)})})})
}
{
 const B=g9.bois,F=g9.metal,E=g9.email,D=g9.etoffe,laiton=0xd9a441,fer=0x4a4652
 const HOUX=[[0,.10],[.13,.76],[.25,.42],[.41,1],[.55,.52],[.69,.80],[.81,.34],[1,0]],cires={}
 const refait=(k,make,vivant,plus={})=>{const G=nidGoods[k];if(!G)return;Object.assign(G,plus,{make});if(vivant){vivants29['premier_'+k]=vivant;G.vivant='premier_'+k}furnishings[k]=G}
 const pin26=(M,p,d,s=1,h=0)=>{const A=tons13(0x5a3420),C=tons13(0xc49a64);for(let j=0;j<5;j++){const u=j/4,F9=repere13(plus13(p,unit13(d),(.004+.036*u)*s),d,h+j*.6);for(let i=0;i<7-j;i++)petale13(M,F9,i*tau/(7-j),{r:(.010-.006*u)*s,L:(.017-.008*u)*s,W:(.017-.008*u)*s,e:.35+.85*u,ouvre:-.3,creux:.15,rangs:forme13.rond,A,B:C,g:g9.mat,faces:1,mince:true})}}
 const couronne26=(M,R9,{q=1,graine=3,n=13,baies=7,pins=3,trous=[]}={})=>{const r=dice(90+graine),cer=(a,b,e)=>{const s=sin(a),c=cos(a),N=[s*sin(b),c*sin(b),-cos(b)];return {p:[s*R9+N[0]*e,c*R9+N[1]*e,-.032*q+N[2]*e],t:[c,-s,0],N}},libre=a=>trous.every(([h,w])=>abs(atan2(sin(a-h),cos(a-h)))>w)
  M.strand([...Array(29)].map((_,i)=>{const a=i*tau/28;return [sin(a)*R9,cos(a)*R9,-.030*q]}),()=>.027*q,0x23401f,g9.feuille,6,{shade:.35})
  for(let i=0;i<64;i++){const a=(i+r(-.4,.4))*tau/64,b=r(-1.75,1.75),{p,t,N}=cer(a,b,.016*q);feuille13(M,p,t.map((v,j)=>v*.8+N[j]*r(.5,.95)),N,r(.060,.090)*q,.011*q,{c:0x2c5a38,c2:0x5c8f4e,courbe:.3,rangs:forme13.dard,faces:3,mince:true,k:r(.85,1.1)})}
  for(const [b,m,e,L] of [[1.45,n+3,.018,.098],[-1.35,n-3,.018,.086],[.72,n+1,.026,.094],[-.62,n-1,.026,.090],[0,n,.030,.092]])for(let i=0;i<m;i++){const a=(i+r(-.2,.2))*tau/m,{p,t,N}=cer(a,b+r(-.2,.2),e*q),s=i%2?1:-1,cote=[0,1,2].map(j=>t[(j+1)%3]*N[(j+2)%3]-t[(j+2)%3]*N[(j+1)%3]);feuille13(M,p,t.map((v,j)=>v*.80+N[j]*r(.22,.5)+cote[j]*s*r(.25,.6)),N,L*q*r(.88,1.1),.056*q,{c:[0x2a6a38,0x357a42,0x22562f][i%3],c2:[0x5f9f4e,0x76b056,0x4b8a44][i%3],courbe:.75,creux:.34,rangs:HOUX,faces:3,mince:false,k:r(.9,1.12)})}
  for(let i=0;i<baies;i++){const a=(i+.35+r(-.2,.2))*tau/baies;if(!libre(a))continue;const {p,t,N}=cer(a,r(-.5,.5),.044*q);for(const [u,v,w] of [[0,.012,0],[-.012,-.007,.003],[.012,-.006,-.002]])baie13(M,[0,1,2].map(j=>p[j]+t[j]*u*q+(j===0?-t[1]:j===1?t[0]:0)*v*q+N[j]*w*q),.0112*q,i%4===3?0xb01c24:0xd8262c,N)}
  for(let i=0;i<pins;i++){const a=(i+.80)*tau/pins;if(!libre(a))continue;const {p,t,N}=cer(a,.15,.026*q);pin26(M,p,N.map((v,j)=>v+t[j]*(i%2?.7:-.6)),1.12*q,i)}}
 const noeud26=(M,x,y,z,s,c,ourlet)=>M.at(x,y,z,0,()=>{for(const f of [-1,1]){const O=v=>[f*(.006+.098*sin(PI*v)**.85),.030*sin(PI*v)**1.4,-.010-.024*cos(PI*v)-.012*sin(PI*v)];
   for(const [w0,w1,cc,dz] of [[-.5,.5,c,0]])nappe13(M,2,10,(u,v)=>{const p=O(v),w=.024+.034*sin(PI*v);return [p[0],p[1]+mix(w0,w1,u)*w,p[2]-dz]},cc,g9.velours,{vers:[0,0,-1],dos:.0022,k:(u,v)=>.70+.42*sin(PI*min(1,v*1.15))});for(const k of [-1,1])galon13(M,[...Array(7)].map((_,i)=>{const v=.03+.47*i/6,p=O(v),w=(.024+.034*sin(PI*v))*.40*k;return [p[0],p[1]+w,p[2]-.0016]}),.0052,[0,0,-1],ourlet,D,{dz:.0009})
   const P9=(u,v)=>[f*(.008+.052*v+.012*sin(v*5))+(u-.5)*(.030+.018*v),-.010-.150*v+(v>.99?.020*(1-2*abs(u-.5)):0)+f*(u-.5)*.012,-.020-.010*sin(v*6.5+f)-.006*v];nappe13(M,2,8,P9,c,g9.velours,{vers:[0,0,-1],dos:.0022,k:(u,v)=>.78+.30*abs(sin(v*6.5+f))});for(const u of [.12,.88])galon13(M,[0,.2,.4,.6,.8,.97].map(v=>{const p=P9(u,v);return [p[0],p[1],p[2]-.0014]}),.0052,[0,0,-1],ourlet,D,{dz:.0009})}
  M.ball(0,.002,-.026,.019,.023,.015,mixColor(c,0xffffff,.06),g9.velours,9);for(const k of [-1,1])M.strand([[k*.006,.020,-.034],[k*.0075,.002,-.0415],[k*.006,-.016,-.034]],()=>.0019,ourlet,D,4)},{s})
 const grelot26=(M,x,y,z,r)=>{M.ball(x,y,z,r,r,r,laiton,F,10);M.lathe(x,y,z,[[r*1.01,-r*.10],[r*1.08,0],[r*1.01,r*.10]],0xf0c868,F,11);M.box(x,y-r*.62,z-r*.70,r*.16,r*.55,r*.30,0x3a2414,g9.mat);M.lathe(x,y+r*.94,z,[[r*.18,0],[r*.26,r*.12],[r*.14,r*.30]],laiton,F,7)}
 refait('couronne12',M=>{M.ball(0,.335,-.012,.013,.013,.013,laiton,F,8);M.strand([[0,.332,-.018],[0,.285,-.030],[0,.225,-.036]],()=>.0068,0xc22a2f,g9.velours,4,{flat:.4});M.at(0,.004,0,0,()=>{couronne26(M,.225,{q:1.10,graine:3,n:14,baies:9,pins:4,trous:[[PI,.42]]});noeud26(M,0,-.216,-.062,1.12,0xc22a2f,0xf0c868);for(const [x,y] of [[-.021,-.262],[.020,-.270]])grelot26(M,x,y,-.098,.0135)})})
 refait('bougies12',M=>{cires.bougies12=[];M.lathe(0,0,0,[[.172,0],[.178,.004],[.176,.010],[.120,.012],[.116,.006]],0x7a4a2a,B,22);M.at(0,.010,0,0,()=>couronne26(M,.146,{q:.80,graine:9,n:11,baies:8,pins:4}),{rx:PI/2});const o=[[.45,.092],[2.02,.112],[3.59,.076],[5.16,.100]];o.forEach(([a,h],i)=>{const x=.146*sin(a),z=.146*cos(a),y=.056;tour13(M,[[.012,-.012,laiton],[.030,0,laiton],[.034,.004,laiton],[.032,.009,laiton],[.023,.006,laiton],[.0225,.018,laiton],[.0195,.018,laiton]],13,{g:F,x,y,z});const p=bougie15(M,x,y+.006,z,{h,r:.0185,pied:'',n:i+1}),q=M.point(...p);cires.bougies12.push([q.x,q.y,q.z,1])})},g=>{if(cires.bougies12?.length)flammes12(g,cires.bougies12,.046);return ()=>{}})
 refait('brasero',M=>{const r=dice(8);for(let i=0;i<3;i++){const h=i*tau/3+PI/3,s=sin(h),c=cos(h);M.strand(courbe29([[s*.150,.430,c*.150],[s*.275,.360,c*.275],[s*.215,.190,c*.215],[s*.235,.070,c*.235],[s*.300,.026,c*.300]],4),u=>.0225-.0075*sin(PI*u)+.004*u,fer,F,8);M.ball(s*.305,.026,c*.305,.034,.026,.034,fer,F,9);for(const k of [-.45,0,.45])M.ball(s*.335+c*k*.050,.016,c*.335-s*k*.050,.013,.016,.018,fer,F,7,{ry:h});M.ball(s*.268,.372,c*.268,.026,.026,.026,laiton,F,9);M.strand(courbe29([[s*.224,.196,c*.224],[s*.150,.240,c*.150],[s*.110,.180,c*.110],[s*.150,.150,c*.150]],3),()=>.0090,fer,F,6)}ring3(M,0,.185,0,.212,.0095,fer,F,24)
  tour13(M,[[.040,.372,fer],[.052,.388,laiton],[.040,.402,fer],[.150,.428,fer],[.262,.492,fer],[.300,.560,fer],[.306,.600,fer],[.322,.610,laiton],[.326,.622,laiton],[.314,.632,laiton],[.294,.626,fer],[.280,.560,0x2a2428],[.180,.500,0x2a2428],[0,.492,0x2a2428]],26,{g:F});for(let i=0;i<16;i++){const a=i*tau/16;M.at(0,.556,0,a,()=>{tache15(M,[[-.017,-.024],[.017,-.024],[.017,.006],[.010,.020],[0,.026],[-.010,.020],[-.017,.006]],(u,v)=>{const R9=.2985+.10*v,h=u/R9;return {p:[sin(h)*R9,v,-cos(h)*R9],n:[sin(h),-.25,-cos(h)]}},0xff8a2e,{l:g9.lueur,k:1.15,dz:.0024})})}for(const s of [-1,1]){M.ball(s*.318,.585,0,.020,.022,.020,laiton,F,9);ring3(M,s*.336,.548,0,.036,.0060,laiton,F,16,{rz:PI/2})}
  M.lathe(0,.575,0,[[.285,0],[.20,.020],[0,.030]],0xd8481c,g9.lueur,18);for(let i=0;i<34;i++){const a=i*2.4,q=.262*sqrt((i+.5)/34),e=r(.026,.044);M.ball(q*sin(a),.594+.030*(1-q/.27)+r(.010),q*cos(a),e,e*.72,e*.92,i%3?0x2a1e1c:0xff7a2a,i%3?g9.mat:g9.lueur,6,{ry:a,shade:.3})}for(let i=0;i<5;i++){const a=i*tau/5+.3,s=sin(a),c=cos(a);M.strand([[s*.215,.600,c*.215],[s*.120,.665,c*.120],[s*.030,.735,c*.030]],u=>.029-.010*u,i%2?0x4a3020:0x3a2418,B,8,{shade:.4});M.ball(s*.030,.738,c*.030,.017,.012,.017,0xffa23a,g9.lueur,7)}},null,{feu:[0,.610,0,.46]})
 refait('plante',M=>{const T9=0xb9603c,T2=0xcf7a50,l=0;M.lathe(0,0,0,[[.300,0],[.312,.012],[.296,.030],[.240,.032]],mixColor(T9,0,.12),l,22);M.lathe(0,.030,0,[[.205,0],[.222,.010],[.268,.180],[.300,.300],[.296,.318],[.322,.330],[.336,.352],[.336,.392],[.322,.410],[.296,.410],[.286,.372],[0,.372]],T9,l,24);for(const [y,q] of [[.228,.279],[.240,.284]])M.lathe(0,y,0,[[q,-.003],[q+.007,0],[q,.003]],T2,l,24);for(let i=0;i<9;i++){const a=i*tau/9,b=(i+1)*tau/9,P=[0,.25,.5,.75,1].map(u=>{const h=mix(a,b,u),y=.330-.062*4*u*(1-u),R9=mix(.262,.303,clamp((y-.20)/.13))+.006;return [sin(h)*R9,y,cos(h)*R9]});M.strand(P,u=>.0085+.007*sin(PI*u),T2,l,5);M.ball(sin(a)*.309,.334,cos(a)*.309,.018,.018,.018,T2,l,7)}
  M.lathe(0,.386,0,[[.288,0],[.15,.020],[0,.026]],0x4a3222,l,14);for(let i=0;i<9;i++){const a=i*2.4+.4,q=.09+.018*i;M.ball(q*sin(a),.404,q*cos(a),.022,.012,.019,i%3?0x6f8f45:0x8a7458,l,6)}
  M.strand([[0,.39,0],[.022,.60,.012],[-.012,.82,-.010],[.010,1.02,0]],u=>.050-.018*u,0x7a5236,3,9);for(const [x,y,z] of [[.20,1.12,.10],[-.22,1.16,-.08],[.02,1.24,-.18]])M.strand([[0,.90,0],[x*.5,1.0,z*.5],[x,y,z]],u=>.026-.014*u,0x7a5236,3,6)
  const V=[[0,1.36,0,.40],[.22,1.15,.12,.28],[-.22,1.20,-.10,.30],[.02,1.16,-.24,.25],[-.08,1.12,.24,.24]];for(const [x,y,z,q] of V)futaie.boule(M,x,y,z,q,q*.88,q,0x5f8f3f,11)
  for(let i=0;i<17;i++){const a=i*2.4,e=-.55+1.45*((i*.618)%1),d=[cos(e)*sin(a),sin(e),cos(e)*cos(a)];let u=.1;while(u<.7&&V.some(([x,y,z,q])=>hypot(d[0]*u-x,(1.22+d[1]*u-y)/.88,d[2]*u-z)<q*1.22))u+=.01;const p=[d[0]*u,1.22+d[1]*u-.012,d[2]*u];M.ball(...p,.056,.053,.056,i%4===3?0xf2b23a:0xf58a22,l,10,{shade:.25});M.ball(p[0],p[1]+.052,p[2],.009,.006,.009,0x4a6a2c,l,5)}})
}
//@@ chaperon.js
'use strict'
{
 const pierre=0xcdbd9e
 const dalle=(M,x0,x1,y,h,z0,z1,c,bouts=0)=>{const b=.035,X=(x0+x1)/2,w=x1-x0-.010,P=[[z0,y],[z0,y+h-b],[z0+b,y+h],[(z0+z1)/2,y+h+.012],[z1-b,y+h],[z1,y+h-b],[z1,y]];for(let i=0;i<P.length-1;i++){const [a,e]=P[i],[f,g]=P[i+1],D=hypot(f-a,g-e);M.color(c);M.mesure(w/2,D/2);const n=[0,(f-a)/D,-(g-e)/D],m=M.n;for(const [s,q,t9] of [[-1,0,-1],[1,0,-1],[1,1,1],[-1,1,1]])M.vert(X+s*w/2,q?g:e,q?f:a,...n,s*w/2,t9*D/2,10,0,0,i===0||i===5?.86:1);M.demi=0;M.quad(m,m+3,m+2,m+1)}
  for(const s of [-1,1]){if(!(bouts&(s<0?1:2)))continue;M.color(c);M.mesure((z1-z0)/2,h/2);const m=M.n;for(const [z,v] of P)M.vert(X+s*w/2,v,z,s,0,0,z-(z0+z1)/2,v-y-h/2,10,0,0,.9);M.demi=0;for(let i=1;i<P.length-1;i++)s>0?M.tri(m,m+i,m+i+1):M.tri(m,m+i+1,m+i)}}
 function couronner(M,r,c,len){
  const h=r.h+.092,cote=c==='est'||c==='ouest'||c.length===2,al=dice(Math.round(len*13)+c.length),z0=-.125,z1=.315,e=cote?-.004:.0,X=len/2+(r.octo?.06:.30),n=max(2,Math.round(2*X/.86));let x=-X;for(let i=0;i<n;i++){const v=i===n-1?X:-X+2*X*(i+1)/n+al(-.09,.09);dalle(M,x,v,h+e,.105,z0,z1,mixColor(pierre,al()<.5?0xffffff:0x8a7658,al(.02,.16)),(i?0:1)|(i===n-1?2:0));x=v}
  if(r.octo)return;const k=8,H=(r.h+.09+.02)/k;for(const s of [-1,1])for(let j=0;j<k;j++){const w=j%2?.30:.225;M.box(s*(len/2+w/2+.002),H*(j+.5)-.02,.150,w,H-.010,.30,mixColor(pierre,al()<.5?0xffffff:0x8a7658,al(.02,.18)),10,{skip:s>0?'ltu':'rtu',fade:j?1:.8})}}
 const socler=r=>{const M=new Mason();M.at(r.x,0,r.z,0,()=>{for(const [ry,L,D] of [[0,r.w,r.d],[PI/2,r.d,r.w],[PI,r.w,r.d],[-PI/2,r.d,r.w]])M.at(0,0,0,ry,()=>{const z=D/2+.045,al=dice(Math.round(L*7)),n=max(3,Math.round(L/.92));for(let i=0;i<n;i++)M.box(-L/2-.045+(L+.09)*(i+.5)/n,-.435,z-.02,(L+.09)/n-.012,.215,.20,mixColor(pierre,al()<.5?0xffffff:0x6a5a48,al(.05,.24)),10,{skip:'fu'});M.box(0,-.335,z,L+.24,.045,.28,mixColor(pierre,0xffffff,.14),10,{skip:'fu'})})});return M}
 {const avant=boiser9;boiser9=(r,c,M)=>{avant(r,c,M);if(!refaite15(r))return;const W=r.cotes[c];if(!W.sansSabliere&&!r.dehors&&!r.jardin)couronner(M,r,c,murDe(r,c).len);else if(r.octo&&W.haut11&&!r.dehors)couronner(M,r,c,murDe(r,c).len)}}
 {const avant=sol9;sol9=r=>{avant(r);if(refaite15(r)&&!r.dalle9&&!r.dehors&&!r.jardin&&!R.software)socler(r).build(town,{cast:false})}}
}
const dehors15={on:true,o:null,m:null,k:-9,n:-9,creux:{}}
{
 const O=dehors15
 O.creux={cave:false,cour:false,tourelle:false,tour3:false,chambre:3.4,armes:.62,pont2:4.4,pont3:7.4,tour2:4.2,hotel2:4.2,hotel3:7.6,grange2:3.6,grange3:.62,halle2:4,halle3:.62,moulin2:3.8,boulangerie:.62,'grenier-saline':false,'grenier-voilerie':false,saline:false,voilerie:false}
 function peindre(){
  const P=[],C=[[],[],[]],I=[],al=dice(151),k=new T.Color(),BRUME=[0x93a5ac,0x84596e,0x1c2342],JOUR=[[.80,.80,.78],[.78,.50,.45],[.15,.18,.32]],rvb=h=>{k.setHex(h);return [k.r,k.g,k.b]},voile=BRUME.map(rvb)
  const trois=(c,l=0)=>Array.isArray(c)?c.map(rvb):JOUR.map((L,h)=>rvb(c).map((v,i)=>mix(v*L[i],voile[h][i],l)))
  const poser=(L,c,q=1,envers=false)=>{const n=P.length/3,m=L.length,un=!Array.isArray(c[0][0]);for(let j=0;j<m;j++){const i=envers?m-1-j:j,e=Array.isArray(q)?q[i]:q,t9=un?c:c[i];P.push(...L[i]);for(let h=0;h<3;h++)C[h].push(t9[h][0]*e,t9[h][1]*e,t9[h][2]*e)}for(let i=1;i<m-1;i++)I.push(n,n+i,n+i+1)}
  const normale=L=>{const u=[0,1,2].map(i=>L[1][i]-L[0][i]),v=[0,1,2].map(i=>L[2][i]-L[0][i]);return [u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]}
  const face=(L,c,q)=>{const n=normale(L);poser(L,c,q,-n[0]*L[0][0]+n[1]*(6-L[0][1])-n[2]*L[0][2]<0)}
  const S=[[51,[0x40628c,0x2a2a52,0x090d20]],[31,[0x5b80a4,0x4a3866,0x0f1530]],[17,[0x7c9cb4,0x7a4c72,0x171f42]],[8.4,[0xa0b6be,0xb06a72,0x202a52]],[2.6,[0xc4c8bc,0xd89a78,0x2e3a66]],[-8,[0x9aa69c,0x8a5a66,0x1c2342]]].map(([y,c])=>[y,trois(c)]),R9=53,n=40
  for(let j=0;j<S.length-1;j++)for(let i=0;i<n;i++){const p=(a,[y])=>{const e=sqrt(max(.01,R9*R9-y*y));return [sin(a)*e,y,cos(a)*e]},a=i*tau/n,b=(i+1)*tau/n;face([p(a,S[j+1]),p(b,S[j+1]),p(b,S[j]),p(a,S[j])],[S[j+1][1],S[j+1][1],S[j][1],S[j][1]])}
  face(Array.from({length:12},(_,i)=>[sin(i*tau/12)*15,50.6,cos(i*tau/12)*15]),S[0][1])
  const ciel9=y=>{let j=0;while(j<S.length-2&&y<S[j+1][0])j++;const u=clamp((S[j][0]-y)/(S[j][0]-S[j+1][0]));return S[j][1].map((a,h)=>a.map((v,i)=>mix(v,S[j+1][1][h][i],u)))}
  for(let i=0;i<70;i++){const a=al(tau),y=al(16,48),e=sqrt(max(4,R9*R9-y*y))*.985,q=al(.06,.14),s=sin(a),c=cos(a),f=ciel9(y+q*.5),N=rvb(0xdfe4ff),b=al(.45,1);face([[s*e-c*q,y,c*e+s*q],[s*e+c*q,y,c*e-s*q],[s*e,y+q*1.7,c*e]],[f[0],f[1].map((v,j)=>mix(v,N[j],.22*b)),N.map(v=>v*b)])}
  for(const [r,h,c,c2,l,ph] of [[50,6.0,0x6f8f86,0x86a08c,.78,0],[42,3.9,0x5f8460,0x7a9a6c,.60,2]])for(let i=0;i<48;i++){const H=q=>h*(.45+.35*sin(q*3+ph)+.25*sin(q*7+ph*2)),a=i*tau/48,b=(i+1)*tau/48,A=trois(c,l),B=trois(c2,l);face([[sin(a)*r,-8,cos(a)*r],[sin(b)*r,-8,cos(b)*r],[sin(b)*r,H(b),cos(b)*r],[sin(a)*r,H(a),cos(a)*r]],[B,B,A,A])}
  const L=[0,5,8,11,15,21,30,44],T9=[[0x6d655e,0],[0x6d655e,0],[0x6f6a5e,0],[0x6f7a58,.06],[0x6e8456,.14],[0x708a5c,.26],[0x76906a,.44],[0x86a08c,.60]].map(([c,l])=>trois(c,l));for(let j=0;j<L.length-1;j++)for(let i=0;i<36;i++){const a=i*tau/36,b=(i+1)*tau/36,p=(q,e)=>[sin(q)*e,0,cos(q)*e],g=q=>j<2?1:.95+.09*sin(q*5+j)*sin(q*3+j*2);j?face([p(a,L[j]),p(a,L[j+1]),p(b,L[j+1]),p(b,L[j])],[T9[j],T9[j+1],T9[j+1],T9[j]],[g(a),g(a),g(b),g(b)]):face([p(0,0),p(a,L[1]),p(b,L[1])],T9[0])}
  for(let i=-13;i<=13;i++)for(let j=-14;j<=14;j++){const x=(i+.5*(j&1))*.92+al(-.04,.04),z=j*.72+al(-.03,.03),r=max(abs(x)*.92,abs(z)*1.05);if(r>10.4||al()<clamp((r-7.4)/3.2))continue;const w=al(.40,.445),d=al(.30,.342),q=al(-.035,.035),c=trois(mixColor(0x857b70,0x9f9486,al()));face((r>2.8&&r<7.6?[[-w+.05,-d],[w-.05,-d],[w,-d+.05],[w,d-.05],[w-.05,d],[-w+.05,d],[-w,d-.05],[-w,-d+.05]]:[[-w,-d],[w,-d],[w,d],[-w,d]]).map(([u,v])=>[x+u*cos(q)+v*sin(q),.012,z-u*sin(q)+v*cos(q)]),c,1-.05*max(0,r-6))}
  const M9=[];for(const [r,m,s] of [[37,30,1.08],[30.5,27,1.0],[24.5,22,.94],[19,17,.88]])for(let i=0;i<m;i++)M9.push([r+al(-1.7,1.7),(i+al(-.28,.28))*tau/m,s*al(.85,1.15)]);M9.sort((p,q)=>q[0]-p[0])
  for(const [r,a,s] of M9){const x=sin(a)*r,z=cos(a)*r,loin=clamp((r-18)/20),b9=mix(.10,.62,loin),teint=c=>trois(c,b9)
   if(al()<.18){const h=al(1.5,2.6)*s,e=1.25*s,v0=al(tau),fonce=[0x48693e,0x40603c,0x56703c][floor(al(3))],clair=mixColor(fonce,0xc0d080,.34);for(const [u,v,q,c] of [[-.62,.55,.80,fonce],[.66,.62,.76,fonce],[.05,.98,.94,fonce],[-.20,1.12,.60,clair],[.42,.86,.46,clair]]){const T8=trois(c,b9),B8=trois(mixColor(c,0x1c2a24,.30),b9),n8=12;face(Array.from({length:n8},(_,i)=>{const b=i*tau/n8,g=(sin(b)*(1+.07*sin(b*5+v0))*q+u)*e;return [x+g*cos(a),h*(v*.75+.35)+cos(b)*q*e*.86,z-g*sin(a)]}),Array.from({length:n8},(_,i)=>i<3||i>9?T8:B8))}continue}
   const w=al(3.0,4.6)*s,d=al(3.4,5.2)*s,h=al(2.1,3.4)*s,t9=al(1.5,2.3)*s,ry=a+(al()<.5?0:PI/2)+al(-.22,.22),c=cos(ry),q=sin(ry),pt=(u,y,v)=>[x+c*u+q*v,y,z-q*u+c*v],mur=[0xcdb592,0xc79f6c,0xb9b2a6,0xd9c7a2][floor(al(4))],toit=[0x9c4a34,0xa85a38,0x5c6c80,0x86443a,0x66758a][floor(al(5))],W=w/2,D=d/2,o=.28,Mu=teint(mur),haut=(e,i)=>teint(mixColor(toit,i&1?0x2a1a18:0xffd8b0,i&1?.16:.06))
   const vers=(L,m,c9,e)=>{const n9=[0,1,2].map(i=>(L[0][i]+L[2][i])/2-m[i]);if(n9[0]*L[0][0]+n9[2]*L[0][2]>0&&abs(n9[1])<.4)return;const k9=normale(L);poser(L,c9,e,k9[0]*n9[0]+k9[1]*n9[1]+k9[2]*n9[2]<0)},m=pt(0,h*.5,0)
   for(const f of [-1,1]){vers([pt(f*W,0,-D),pt(f*W,0,D),pt(f*W,h,D),pt(f*W,h,-D)],m,Mu,[.66,.66,1,1]);vers([pt(-W,0,f*D),pt(W,0,f*D),pt(W,h,f*D),pt(0,h+t9,f*D),pt(-W,h,f*D)],m,Mu,[.66,.66,1,1.05,1])}
   for(const f of [-1,1]){const n8=r<34?6:3,E=f*(W+o),y0=h-.20,y1=h+t9+.10;for(let i=0;i<n8;i++){const u0=i/n8,u1=(i+1)/n8,V8=v=>[E*(1-v),mix(y0,y1,v)],[a0,b0]=V8(u0),[a1,b1]=V8(u1);vers([pt(a0,b0,-D-o),pt(a0,b0,D+o),pt(a1,b1,D+o),pt(a1,b1,-D-o)],pt(0,h-.6,0),haut(f,i),[.84,.84,1.04,1.04])}}
   {const y=h+t9+.10;poser([pt(-.16,y-.09,-D-o),pt(.16,y-.09,-D-o),pt(.16,y-.09,D+o),pt(-.16,y-.09,D+o)],teint(mixColor(toit,0xffd8b0,.30)),1.02,normale([pt(-.16,0,-D),pt(.16,0,-D),pt(.16,0,D)])[1]<0)}
   const V9=[0x55666e,0xf2b45c,0xffc772].map(rvb).map((v,h)=>v.map((q,i)=>mix(q,voile[h][i],b9*(h?.35:.8))));for(let j=0;j<4;j++){const cote=j<2,f=j%2?1:-1,N=cote?[c*f,-q*f]:[q*f,c*f];if(N[0]*x+N[1]*z>-.35*r||al()<.30)continue;const e=al(-.22,.22)*(cote?d:w),y=h*al(.42,.62),g=.24*s,u9=.012,veille=al()<.55?1:.38;face(cote?[pt(f*(W+u9),y-g,e-g*.8),pt(f*(W+u9),y-g,e+g*.8),pt(f*(W+u9),y+g,e+g*.8),pt(f*(W+u9),y+g,e-g*.8)]:[pt(e-g*.8,y-g,f*(D+u9)),pt(e+g*.8,y-g,f*(D+u9)),pt(e+g*.8,y+g,f*(D+u9)),pt(e-g*.8,y+g,f*(D+u9))],[V9[0],V9[1].map(v=>v*mix(.6,1,veille)),V9[2].map(v=>v*veille)])}
   if(al()<.6){const u=al(-.2,.2)*w,v=al(-.3,.3)*d,e=.24*s,y=h+t9*.75,Ch=teint(mixColor(mur,0x7a5a4c,.45));for(const f of [-1,1]){vers([pt(u+f*e,y,v-e),pt(u+f*e,y,v+e),pt(u+f*e,y+1.0*s,v+e),pt(u+f*e,y+1.0*s,v-e)],pt(u,y+.5*s,v),Ch,.9);vers([pt(u-e,y,v+f*e),pt(u+e,y,v+f*e),pt(u+e,y+1.0*s,v+f*e),pt(u-e,y+1.0*s,v+f*e)],pt(u,y+.5*s,v),Ch,.8)}}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(P.length),3));G.setIndex(I);G.computeBoundingSphere();O.heures=C.map(L=>new Float32Array(L));return G}
 O.teinter=()=>{const {k,n}=soleil9();if(abs(k-O.k)+abs(n-O.n)<.02)return;O.k=k;O.n=n;const A=O.o.geometry.attributes.color,c=A.array,[J,S,N]=O.heures;for(let i=0;i<c.length;i++)c[i]=mix(mix(J[i],S[i],k),N[i],n);A.needsUpdate=true}
 const ranger=()=>{O.o?.parent?.remove(O.o)};{const rendre=ressort;ressort=r=>{ranger();return rendre(r)}}
 O.suivre=r=>{
  if(!O.on||R.software)return;const c=refaite15(r)?O.creux[r.k]:false;if(c===false){ranger();return}if(!O.o){O.m=new T.MeshBasicMaterial({vertexColors:true,fog:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:1e8});O.o=new T.Mesh(peindre(),O.m);O.o.renderOrder=-9;O.o.frustumCulled=false;O.o.userData.scenery=true;O.o.userData.dehors15=true}
  if(O.o.parent!==town)town.add(O.o);O.o.userData.q=r.k;O.o.visible=true;O.o.rotation.y=floor(abs(r.x*.37+r.z*.11)%4)*PI/2;O.ou=[r.x,-(c??.62),r.z];O.teinter();O.placer()}
 const pres=.60;O.placer=()=>{const o=O.o;if(!o?.visible||!O.ou)return;O.teinter();const c=toTown(camera.position.x,camera.position.z);o.position.set(mix(c.x,O.ou[0],pres),mix(camera.position.y,O.ou[1],pres),mix(c.z,O.ou[2],pres));o.scale.setScalar(pres)}
 {const avant=drawRoom;drawRoom=()=>{avant();O.placer()}}
 const garder=r=>{if(!refaite15(r)||!r.murs||typeof alentour9!=='object'||!alentour9.lieux?.[r.k])return;for(const c in r.murs){const u=r.murs[c].userData;if(u.garde15)continue;u.garde15=true;const W=r.cotes?.[c]||{},P=[],I=[],pan=(x0,x1,y0,y1,z)=>{const n=P.length/3;P.push(x0,y0,z,x1,y0,z,x1,y1,z,x0,y1,z);I.push(n,n+1,n+2,n,n+2,n+3)}
   for(const f of W.fenetres||[])if(f.dehors!==false)pan(f.u-f.w/2-.02,f.u+f.w/2+.02,f.y-f.h/2-.02,f.y+f.h/2+.02,.215);for(const v of W.vides||[])pan(v[0]-.02,v[1]+.02,v[2]-.02,v[3]+.02,.235);for(const q of r.issues||[])if(q.cote===c&&alentour9.porte?.(r,q))pan(q.u-q.w/2-.12,q.u+q.w/2+.12,-.02,q.h+.14,(q.fond||1.75)+.02)
   if(!P.length)continue;const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I);const m=murDe(r,c),o=new T.Mesh(G,ecranMat13());o.position.set(m.x,0,m.z);o.rotation.y=m.ry;o.renderOrder=-10;o.userData.ecran=true;r.murs[c].add(o)}}
 listeners.push(name=>{if(name==='room'&&roomNow&&!R.software){garder(roomNow);O.suivre(roomNow)}})
}
//@@ visiere.js
'use strict'
const visiere15={on:true,partout:true,haut:1.25,lots:11,ms:0,caches:0}
{
 const O=visiere15,M4=new T.Matrix4(),v=V(),E=[0,0,0]
 const place=O.place=o=>{const M=new T.Matrix4();for(let q=o;q&&q!==town;q=q.parent){if(q.matrixAutoUpdate!==false)q.updateMatrix();M.premultiply(q.matrix)}return M}
 function pieces(g,M,vers=null){
  const I=g.index.array,P=g.attributes.position,L=[],Z=min(I.length,g.drawRange.start+g.drawRange.count);let i=g.drawRange.start;while(i<Z){let fin=-1,k=i,bas=1e9;for(;k<Z;k+=3){const u=min(I[k],I[k+1],I[k+2]);if(u>fin&&k>i)break;bas=min(bas,u);fin=max(fin,I[k],I[k+1],I[k+2])}
   const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let n=bas;n<=fin;n++){v.fromBufferAttribute(P,n).applyMatrix4(M);const q=vers?vers(v.x,v.y,v.z):[v.x,v.y,v.z];for(let c=0;c<3;c++){if(q[c]<b[c])b[c]=q[c];if(q[c]>b[c+3])b[c+3]=q[c]}}L.push({i,k,b});i=k}
  return L}
 const touche=(a,b,e)=>a[0]-e<b[3]&&a[3]+e>b[0]&&a[1]-e<b[4]&&a[4]+e>b[1]&&a[2]-e<b[5]&&a[5]+e>b[2],unir=(a,b)=>{for(let c=0;c<3;c++){a[c]=min(a[c],b[c]);a[c+3]=max(a[c+3],b[c+3])}return a}
 const plancher=r=>r.etage?ground(r.x1-.6,(r.z0+r.z1)/2):0
 const auMur=(b,r)=>{if(!r?.w||!r.d)return false;const X=b[3]-b[0],Z=b[5]-b[2];return X>Z?r.d/2-abs((b[2]+b[5])/2-r.z)<.95:r.w/2-abs((b[0]+b[3])/2-r.x)<.95}
 const poutre=O.poutre=(b,s,r=null)=>b[1]>s+1.9&&max(b[3]-b[0],b[5]-b[2])>2.4&&min(b[3]-b[0],b[5]-b[2],b[4]-b[1])<.7&&!auMur(b,r)
 const menu=b=>max(b[3]-b[0],b[4]-b[1],b[5]-b[2])<.16
 const plat=(b,s)=>b[4]<s+.12||b[4]<s+1&&(b[3]-b[0])*(b[5]-b[2])>9||max(b[3]-b[0],b[5]-b[2])>60
 const ecart=(a,b)=>hypot(max(0,a[0]-b[3],b[0]-a[3]),max(0,a[1]-b[4],b[1]-a[4]),max(0,a[2]-b[5],b[2]-a[5]))
 const serrer=B=>{if(B.length<48)return B;const m=new Map();for(const b of B){const k=[0,1,2].map(c=>floor((b[c]+b[c+3])*1.67)).join(),q=m.get(k);if(q)unir(q,b);else m.set(k,b.slice())}return [...m.values()]}
 const solide=o=>o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.geometry?.index&&!o.renderOrder&&!o.material.transparent&&o.material.colorWrite!==false
 const formes=(r,deja)=>{const regles=new Set([...r.walls||[],...r.hung||[],...r.hauts||[]]),L=[],voir=m=>{if(m.userData.visiere){deja.push(m);return}if(regles.has(m)||m.userData.nid||m.userData.rayon||m.userData.plan||m.userData.face||m.userData.dehors15||m.userData.main31)return;if(solide(m)&&m.geometry.index.count>=36)L.push(m);for(const c of m.children)voir(c)};for(const o of town.children)if(o.userData.q===r.k)voir(o);return L}
 const versMur=(r,[nx,nz],p,o)=>{const x=p[0]-r.x,z=p[2]-r.z;o[0]=z*nx-x*nz;o[1]=p[1];o[2]=(nx?r.w:r.d)/2-x*nx-z*nz;return o}
 function saillies(r){const s=plancher(r);for(const m of [...r.walls||[],...r.hung||[]]){const u=m.userData;if(!u.face||u.boites15)continue;const vers=(x,y,z)=>versMur(r,u.face,[x,y,z],[0,0,0]),B=[];m.traverse(o=>{if(o!==m&&o.userData.nid)return;if(solide(o))for(const {b} of pieces(o.geometry,place(o),vers))if(b[4]>s+1.35&&b[5]>.10&&b[2]<2.4&&b[3]-b[0]<60)B.push(b)});u.boites15=serrer(B);u.large15=B.length?B.reduce((a,b)=>unir(a,b),B[0].slice()):null}}
 const flammes=r=>{const L=[];if(!chandelle12)return L;for(const o of town.children)if(o.userData.q===r.k&&!o.userData.nid)o.traverse(m=>{if(m.isMesh&&m.material===chandelle12&&!m.userData.visiere&&!m.userData.vu15)L.push(m)});return L}
 const commune=g=>{for(const F of [typeof forged==='object'?forged:null,typeof figurines==='object'?figurines.formes:null])if(F)for(const v of F.values())if(v===g)return true;return false}
 let tour=0;const debout=m=>{while(m.parent)m=m.parent;return m===world}
 function preparer(r){
  if(R.software)return;const chantier=r.reserve?.groupe||r.murs||r,neuf=!r.visiere15||r.visiere15.de!==chantier;if(!neuf&&++tour%24)return
  const de=typeof performance==='object'?performance.now():0,s=plancher(r),S=[],deja=[];saillies(r);const F9=formes(r,deja).filter(m=>!m.userData.vu15);if(!neuf&&!F9.length)return
  r.visiere15=neuf?[]:r.visiere15.filter(l=>l.M.some(debout));r.visiere15.de=chantier
  for(const m of F9){m.userData.vu15=true;const M=place(m);for(const q of pieces(m.geometry,M))if(q.k>q.i){q.m=m;S.push(q)}}
  const pere=S.map((_,i)=>i),tete=i=>{while(pere[i]!==i)i=pere[i]=pere[pere[i]];return i},cases=new Map(),G=S.map(q=>poutre(q.b,s,r)?1:plat(q.b,s)?2:0)
  S.forEach((q,i)=>{if(G[i])return;const b=q.b;for(let x=floor(b[0]*2);x<=floor(b[3]*2);x++)for(let z=floor(b[2]*2);z<=floor(b[5]*2);z++){const k=x*4099+z,c=cases.get(k);if(!c){cases.set(k,[i]);continue}for(const j of c){const p=tete(i),n=tete(j);if(p!==n&&touche(b,S[j].b,menu(b)||menu(S[j].b)?.045:.012))pere[max(p,n)]=min(p,n)}c.push(i)}})
  const lots=new Map();S.forEach((q,i)=>{if(G[i]===2)return;const k=G[i]===1?'p'+floor(q.b[1]):tete(i),l=lots.get(k);if(l){unir(l.b,q.b);l.L.push(q)}else lots.set(k,{b:q.b.slice(),L:[q],p:G[i]===1})})
  const pese=l=>(l.b[4]-s-1)*hypot(l.b[3]-l.b[0]+.1,l.b[5]-l.b[2]+.1)*(l.b[1]>s+1.5?3:1),H=[...lots.values()].filter(l=>l.b[4]>s+O.haut),W=H.filter(l=>l.p),L=H.filter(l=>!l.p).sort((p,q)=>pese(q)-pese(p)),T9=L.splice(0,O.lots)
  const coins=new Map();for(const l of L){const g=T9.find(g=>ecart(g.b,l.b)<.22);if(g){unir(g.b,l.b);g.L.push(...l.L);continue}const k=(l.b[0]+l.b[3]>2*r.x?1:0)+(l.b[2]+l.b[5]>2*r.z?2:0)+(l.b[1]>s+1.6?4:0),c=coins.get(k);if(c){unir(c.b,l.b);c.L.push(...l.L)}else coins.set(k,l)}
  if(neuf)for(const m of deja){const q=m.userData.lot15;m.visible=true;if(q)r.visiere15.push({...q,M:[m],cache:false})}
  const tous=[...W,...T9,...coins.values()];if(!tous.length)return;const pris=new Map();tous.forEach((l,n)=>{for(const q of l.L)pris.set(q,n);l.M=[];l.B=serrer(l.L.map(q=>q.b))})
  const par=new Map();for(const q of S){let e=par.get(q.m);if(!e)par.set(q.m,e=new Map());const n=pris.get(q)??-1;let l=e.get(n);if(!l)e.set(n,l=[]);l.push(q)}
  for(const [o,e] of par){let g=o.geometry;const I=g.index.array;if(e.size===1&&e.has(-1))continue
   if(commune(g)){const n=new T.BufferGeometry();for(const k in g.attributes)n.setAttribute(k,g.attributes[k]);n.setIndex(g.index);n.boundingSphere=g.boundingSphere?.clone()||null;o.geometry=g=n}
   const liste=L9=>{const J=new I.constructor(L9.reduce((n,q)=>n+q.k-q.i,0));let n=0;for(const q of L9){J.set(I.subarray(q.i,q.k),n);n+=q.k-q.i}return new T.BufferAttribute(J,1)}
   for(const [n,L9] of e){if(n<0)continue;const G9=new T.BufferGeometry();for(const k in g.attributes)G9.setAttribute(k,g.attributes[k]);G9.setIndex(liste(L9));G9.computeBoundingSphere();const m=new T.Mesh(G9,o.material);Object.assign(m,{castShadow:o.castShadow,receiveShadow:o.receiveShadow,customDepthMaterial:o.customDepthMaterial});Object.assign(m.userData,{visiere:true,sand:o.userData.sand,scenery:o.userData.scenery});m.userData.lot15={b:tous[n].b,B:tous[n].B,p:tous[n].p};o.add(m);tous[n].M.push(m)}
   g.setIndex(liste(e.get(-1)||[]));g.setDrawRange(0,Infinity);g.computeBoundingSphere()}
  for(const o of flammes(r)){o.userData.vu15=true;const g=o.geometry,P=g.attributes.position,Mo=place(o),par=new Map();for(let n=0;n<P.count;n+=4){v.fromBufferAttribute(P,n).applyMatrix4(Mo);const q=[v.x-.03,v.y-.07,v.z-.03,v.x+.03,v.y+.01,v.z+.03],l=tous.findIndex(l=>touche(l.b,q,.01)&&(l.B||[l.b]).some(b=>touche(b,q,.02)));let e=par.get(l);if(!e)par.set(l,e=[]);e.push(n,n+1,n+2,n,n+2,n+3)}
   if(par.size===1&&par.has(-1))continue;for(const [l,I] of par){if(l<0)continue;const G9=new T.BufferGeometry();for(const k in g.attributes)G9.setAttribute(k,g.attributes[k]);G9.setIndex(I);G9.boundingSphere=g.boundingSphere;const m=new T.Mesh(G9,o.material);m.renderOrder=o.renderOrder;m.userData.visiere=true;m.userData.lot15={b:tous[l].b,B:tous[l].B,p:tous[l].p};o.add(m);tous[l].M.push(m)}g.setIndex(par.get(-1)||[])}
  r.visiere15.push(...tous.map(({b,B,M,p})=>({b,B,M,p,cache:false})));O.ms=(typeof performance==='object'?performance.now():0)-de}
 O.preparer=preparer
 const fond=(g,r,p)=>{let e=0;g.traverse(o=>{const P=o.isMesh&&o.geometry?.attributes.position;if(!P)return;const M=place(o);for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(M);e=max(e,(v.x-r.x)*p[0]+v.y*p[1]+(v.z-r.z)*p[2]-p[3])}});return min(e,1.1)}
 const coupe=(b,o,q,e,fin)=>{let u=0,w=fin;for(let c=0;c<3;c++){const d=q[c]-o[c],lo=b[c]-e-o[c],hi=b[c+3]+e-o[c];if(abs(d)<1e-6){if(lo>0||hi<0)return false;continue}const s=lo/d,r=hi/d;u=max(u,min(s,r));w=min(w,max(s,r));if(u>=w)return false}return true}
 const vises=[[0,1.66],[0,2.02],[-.34,1.62],[.34,1.62],[-.24,1.94],[.24,1.94],[0,1.28]],Q=vises.map(()=>[0,0,0]),oeil=[0,0,0],K=vises.map(()=>[0,0,0])
 const loin=(b,o)=>{let d=0;for(let c=0;c<3;c++)d+=max(0,b[c]-o[c],o[c]-b[c+3])**2;return d}
 function gene(b,B,cache,pres,combien,o=E,L=Q){
  const e=cache?.16:.05,p=(pres+(cache?.15:0))**2,large=loin(b,o)<p;let vu=false;if(!large){for(let i=0;i<combien&&!vu;i++)vu=coupe(b,o,L[i],e,1);if(!vu)return false}
  for(const q of B||[b]){if(large&&loin(q,o)<p)return true;for(let i=0;i<combien;i++){const c=L[i],d=hypot(c[0]-o[0],c[1]-o[1],c[2]-o[2]);if(coupe(q,o,c,e,max(0,1-.42/d)))return true}}
  return false}
 O.viser=()=>{const c=toTown(camera.position.x,camera.position.z);E[0]=c.x;E[1]=camera.position.y;E[2]=c.z;const dx=here.x-c.x,dz=here.z-c.z,l=hypot(dx,dz)||1,y=a.floor;vises.forEach(([s,h],i)=>{Q[i][0]=here.x-dz/l*s;Q[i][1]=y+h;Q[i][2]=here.z+dx/l*s})}
 const boitesNid=g=>g.userData.boites15??=(()=>{const L=[];g.traverse(o=>{if(solide(o))for(const {b} of pieces(o.geometry,place(o)))if(b[3]>=b[0])L.push(b)});return {B:serrer(L),b:L.length?L.reduce((a,b)=>unir(a,b),L[0].slice()):null}})()
 const libre=()=>pastime?.kind==='nid'||!!sheet?.fixe
 {const avant=drawRoom;drawRoom=()=>{
  avant();const r=roomNow;if(!r||!O.on||!O.partout&&!refaite15(r))return;preparer(r);const tout=libre();O.viser();let n=0
  for(const q of r.visiere15||[]){const c=!tout&&(q.p&&E[1]>q.b[1]-.25||gene(q.b,q.B,q.cache,q.b[1]>a.floor+1.5?.85:.5,7));if(c)n++;if(c!==q.cache){q.cache=c;for(const m of q.M)m.visible=!c}}
  if(!tout)for(const L of [r.walls,r.hung])for(const m of L||[]){const u=m.userData;if(!m.visible||!u.large15)continue;versMur(r,u.face,E,oeil);for(let i=0;i<6;i++)versMur(r,u.face,Q[i],K[i]);const c=gene(u.large15,u.boites15,u.cache15,.45,6,oeil,K);u.cache15=c;if(c){m.visible=false;n++}}
  if(!tout)for(const g of r.hauts||[]){const u=g.userData,p=u.plan;if(p&&g.visible&&(E[0]-r.x)*p[0]+E[1]*p[1]+(E[2]-r.z)*p[2]-p[3]<(u.fond15??=fond(g,r,p))+.32)g.visible=false}
  for(const g of nidMeshes){const o=g.userData.nid;if(!o||o===pastime?.objet)continue;const k=nidGoods[o.k]?.kind;if(k==='mur'||k==='tapis'||k==='petit')continue;const {b,B}=boitesNid(g);if(!b||b[4]<a.floor+1.45&&k!=='plafond')continue;const c=!tout&&gene(b,B,g.userData.cache15,.45,6);g.userData.cache15=c;if(k==='plafond')g.visible=!c;else if(c)g.visible=false;if(c)n++}
  O.caches=n}}
 listeners.push(name=>{if(name==='room'&&roomNow&&(O.partout||refaite15(roomNow)))preparer(roomNow)})
}
//@@
