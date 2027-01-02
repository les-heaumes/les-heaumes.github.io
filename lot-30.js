// Les Heaumes : 19 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ ouverture.js
'use strict'
// Un seul fichier, ouverture.mp3, fait de six petits MP3 bout à bout : le film (montée et choc), puis les cinq parties du thème. Partition, outils et sources dans atelier/ouverture, licences dans ouverture-LICENSE.txt.
const ouverture16={repere: {"tranches":{"film":[0,159347],"defi":[159347,280449],"camp":[439796,280449],"serment":[720245,280449],"chevauchee":[1000694,280449],"tous":[1281143,280449]},"debut":0.1,"montee":[0.1,2.96],"choc":[3.105,4.728254],"avant":0.246667,"tour":15.786667,"queue":1.2499} ,mesure:4*2.96/6,volume:.74,page:.46,tranches:{},suite:null,etat:'silence',passees:[]}
{
 const O=ouverture16,D=typeof depart==='object'?depart:{},box=typeof $==='function'?$('#menu'):null,ici=()=>sound?.currentTime||0,airs=k=>k.split('+'),prete=k=>airs(k).every(q=>O.tranches[q])
 let octets=null,poste=null,choc=0,film=false,joue=false,terme=0,apres=0,coups={},theme=null,garde=0,baisse=0
 const enRoute={},rates={},calme=O.calme=()=>!film&&performance.now()>apres
 O.lire=nom=>{
  if(O.tranches[nom])return Promise.resolve(O.tranches[nom]);if(enRoute[nom])return enRoute[nom];if(!calme()||rates[nom]>2)return Promise.resolve(null)
  return enRoute[nom]=(async()=>{
   if(D.lu!==false)D.demander?.();octets??=await D.musique;const s=D.ecouter?.()||sound,[de,l]=O.repere.tranches[nom];if(!octets||!s||!calme())return null
   const b=await new Promise((ok,non)=>{const p=s.decodeAudioData(octets.slice(de,de+l),ok,non);p?.catch?.(non)});return O.recevoir(nom,b)
  })().catch(()=>{rates[nom]=(rates[nom]||0)+1;return null}).finally(()=>{delete enRoute[nom]})
 }
 O.recevoir=(nom,b)=>{const n=min(b.length,floor(b.sampleRate*.085)),x=new Float32Array(n);if(b.copyFromChannel)b.copyFromChannel(x,0);else x.set(b.getChannelData(0).subarray(0,n));let haut=0,i=0;for(let k=0;k<n;k++)haut=max(haut,abs(x[k]));while(i<n&&abs(x[i])<haut*.35)i++;return O.tranches[nom]={b,clap:i/b.sampleRate}}
 const menage=()=>{const {tour,queue}=O.repere,G=new Set([...(theme?.U||[]).filter(u=>u[1]+tour+queue>ici()-.2).flatMap(u=>airs(u[0])),...airs(O.suite||'')]);if(!joue||ici()<choc+O.repere.choc[1]+.3)G.add('film');for(const q in O.tranches)if(!G.has(q))delete O.tranches[q]}
 const gain=(v,vers)=>{const g=sound.createGain();g.gain.value=v;g.connect(vers);return g}
 const table=()=>{
  if(poste?.s===sound)return poste
  const V=gain(O.volume,sound.sortie||sound.destination),F=sound.createBiquadFilter();F.type='lowpass';F.frequency.value=19000;F.Q.value=.3;F.connect(V);coups={};theme=null;return poste={s:sound,V,F}
 }
 const source=(g,nom,quand,de,duree)=>{const q=sound.createBufferSource(),t9=O.tranches[nom];q.buffer=t9.b;q.connect(g);q.start(max(ici(),quand),t9.clap+de,duree);return q}
 const poser=(nom,quand,{de=0,fondu=0}={})=>{
  const P=table(),[d0,l]=O.repere[nom],t0=max(ici(),quand),g=gain(fondu?.0001:1,P.V);if(fondu){g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(1,t0+fondu)}
  const e={g,t0,nom,L:[source(g,'film',t0,d0+de,max(.01,l-de))]};e.L[0].onended=()=>{try{g.disconnect()}catch{}if(coups[nom]===e)delete coups[nom]};return coups[nom]=e
 }
 const eteindre=(e,d=.05)=>{
  if(!e)return;const n=ici();if(coups[e.nom]===e)delete coups[e.nom]
  if(theme===e){theme=null;while(e.U.length&&e.U.at(-1)[1]>n-2){O.suite=e.U.pop()[0];O.passees.pop()}}
  try{if(e.t0>n+.002){for(const q of e.L)q.stop(0);return}const v=e.g.gain.value;e.g.gain.cancelScheduledValues?.(n);e.g.gain.setValueAtTime(v,n);e.g.gain.linearRampToValueAtTime(0,n+d);for(const q of e.L)q.stop(n+d+.02)}catch{}
 }
 O.ordre=['defi','camp','serment','chevauchee','tous'];O.poids={defi:1,camp:1.2,serment:1,chevauchee:1.1,tous:.5,'camp+defi':.7,'camp+serment':.7,'camp+tous':.5,'defi+tous':.6,'serment+defi':.6,'serment+tous':.5}
 O.suivante=(L,hasard=Math.random)=>{
  if(L.length<O.ordre.length)return O.ordre[L.length]
  const fin=L.at(-1),grande=airs(fin).at(-1)==='tous',choix=n=>Object.keys(O.poids).filter(k=>!airs(k).some(q=>airs(fin).includes(q))&&!L.slice(-n).includes(k)&&!(grande&&(airs(k).includes('tous')||!['camp','serment'].includes(airs(k)[0])))),C=[4,2,1].map(choix).find(c=>c.length)||['camp']
  let q=hasard()*C.reduce((s,k)=>s+O.poids[k],0);for(const k of C)if((q-=O.poids[k])<0)return k;return C.at(-1)
 }
 const apresCela=()=>O.suite??=O.suivante(O.passees)
 const partie16=(k,quand)=>{
  const {debut,avant,tour,queue}=O.repere,[p,q]=airs(k),m=tour/2,u=quand+m-avant;if(!q)return [source(theme.g,p,quand-avant,debut,avant+tour+queue)]
  const g1=gain(1,theme.g),g2=gain(0,theme.g);g1.gain.setValueAtTime(1,u-.02);g1.gain.linearRampToValueAtTime(0,u+.08);g2.gain.setValueAtTime(0,u-.02);g2.gain.linearRampToValueAtTime(1,u+.02)
  return [source(g1,p,quand-avant,debut,m+.1),source(g2,q,u-.02,debut+m-.02,avant+m+queue+.02)]
 }
 const jouerTheme=(quand,fondu=0)=>{
  const P=table(),g=gain(fondu?.0001:1,P.F),t0=max(ici(),quand-O.repere.avant);if(fondu){g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(1,t0+fondu)}
  theme={g,t0,nom:'theme',L:[],U:[],prochaine:quand};enchainer()
 }
 const enchainer=()=>{
  const {tour}=O.repere,reste=()=>theme.prochaine-ici();if(!film)menage()
  if(theme.U.length&&reste()<13&&!prete(apresCela()))for(const q of airs(O.suite))O.lire(q)
  while(reste()<10){
   let k=apresCela();if(prete(k))O.suite=null;else{if(!theme.U.length||reste()>.9)break;k=airs(theme.U.at(-1)[0]).at(-1)}
   O.passees.push(k);theme.U.push([k,theme.prochaine]);theme.L=[...theme.L.slice(-4),...partie16(k,theme.prochaine)];theme.prochaine+=tour
  }
 }
 const retard=()=>min(.12,max(0,(sound.outputLatency||sound.baseLatency||0)-.012))
 const armer=q=>{eteindre(coups.choc);eteindre(theme);choc=q;poser('choc',q);if(prete(apresCela()))jouerTheme(q+O.mesure);O.etat='film'}
 const peut=()=>!!O.tranches.film&&typeof sound==='object'&&!!sound&&audioOn()&&!muted
 const rejoindre=()=>{
  if(!film||coups.montee||O.etat==='film'||!peut())return false;const n=ici(),l=O.repere.montee[1],reste=(terme-performance.now())/1000;if(reste<.15)return false
  rumeur?.taire?.(.05);const de=l-reste;poser('montee',n+.012,de<.05?{}:{de,fondu:.03});armer(n+.012+reste-retard());return true
 }
 O.ecoute=(quoi,ms=0,presse=false)=>{
  const n=ici()
  if(quoi==='film'){film=true;terme=performance.now()+ms;apres=terme+2500;return rejoindre()}
  if(quoi==='choc')apres=performance.now()+ms+2500;if(quoi==='fini')joue=true
  if(!film||!peut()){film=film&&quoi!=='fini';return false}
  if(quoi==='choc'){
   const q=n+ms/1000-retard();if(O.etat==='silence'){armer(q);return true}
   if(presse){const [,l]=O.repere.montee,de=max(0,l-ms/1000);eteindre(coups.montee,.05);poser('montee',n+.004,{de,fondu:.045})}
   if(abs(q-choc)>.004)armer(q);return true
  }
  if(quoi==='fini'){film=false;if(n<choc-.03){eteindre(coups.montee,.03);armer(n+.016)}return true}
  return false
 }
 const cache=()=>typeof document==='object'&&!!document.hidden,enPage=()=>typeof accueil==='object'&&accueil.vue!=='jeu'||document.querySelector?.('dialog[open]:not(#menu)')?.open===true||$('#boutique')?.hidden===false
 O.sonne=()=>!!(theme||coups.choc||coups.montee)
 O.ceder=(d=.09)=>{for(const e of [theme,...Object.values(coups)])eteindre(e,d);film=false;baisse=0;O.etat='silence'}
 O.regler=()=>{
  if(!poste&&!octets&&!Object.keys(O.tranches).length&&!D.musique)return
  const la=!!box?.open;if(la)joue=true;if(theme)enchainer();else if(film)rejoindre();if(film&&!la&&ici()<choc+.6)return
  if(film&&la&&ici()>choc)film=false
  if(!la||muted||cache()){
   if(O.sonne())O.ceder(muted?.03:cache()?.2:.6);if(joue&&!film&&!garde&&Object.keys(O.tranches).length&&typeof setTimeout==='function')garde=setTimeout(()=>{garde=0;if(!O.sonne()&&!film)O.tranches={}},20000);return
  }
  if(garde){clearTimeout(garde);garde=0}
  if(!audioOn())return
  if(!theme&&!film){
   if(!prete(apresCela())){for(const q of airs(O.suite))O.lire(q);return}
   rumeur?.taire?.(.05);jouerTheme(ici()+.02+O.repere.avant,.3);O.etat='menu';O.vise=0
  }
  if(baisse&&ici()-baisse>1.4){baisse=0;const g=theme?.g.gain,n=ici();try{g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(1,n+.4)}catch{}}
  const v=(enPage()?O.page:1)*(1-.24*min(1,max(0,(theme?.U.length||0)-9)/16)),n=ici()
  if(abs((O.vise||0)-v)>.004&&n>choc+.4){O.vise=v;try{poste.V.gain.setTargetAtTime(O.volume*v,n,.16);poste.F.frequency.setTargetAtTime(enPage()?1500:19000,n,enPage()?.12:.3)}catch{}}
 }
 O.porte=()=>{const s=D.oreille;return !!s&&!muted&&!!D.musique&&s.state!=='running'&&!(globalThis.navigator?.webdriver&&!globalThis.porteEssai16)}
 O.ouvrir=()=>{
  O.muetBip=true;try{enableAudio()}catch{}confirmSound=false
  return new Promise(ok=>{const de=performance.now(),voir=()=>{if(audioOn()||performance.now()-de>110){O.muetBip=false;ok(audioOn())}else setTimeout(voir,12)};voir()})
 }
 {const prets=audioReady;audioReady=()=>{if(O.muetBip||box?.open||film)confirmSound=false;prets();O.regler()}}
 {const dit=audioStatus;audioStatus=()=>{dit();if(poste)O.regler()}}
 if(typeof arrivee==='object')arrivee.ecoute=(...x)=>{try{return O.ecoute(...x)}catch(e){console.error('ouverture',e);return false}}
 if(typeof keep==='object'&&keep.get('muet',false)===true)muted=true
 {const bascule=toggleAudio;toggleAudio=()=>{bascule();keep.set('muet',!!muted)};const b=$('#audio');if(b)b.onclick=toggleAudio}
 if(typeof setInterval==='function'&&box?.addEventListener&&typeof document.createElement==='function'){
  if(!muted)O.lire('film').then(()=>O.lire(airs(apresCela())[0]))
  setInterval(()=>{try{O.regler()}catch{}},100);box.addEventListener('close',()=>O.regler());document.addEventListener('visibilitychange',()=>O.regler())
  box.addEventListener('click',e=>{if(theme&&e.target?.closest?.('.combattre,.gold.large')&&coulisses.pret){const g=theme.g.gain,n=ici();baisse=n;try{g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(.22,n+.25)}catch{}}},true)
 }
}
//@@ repit.js
'use strict'
const repit15={vif:0,mot:null,sautes:0,refus:0,coups:0,forts:new Set(['hit','bare','cut','lost','shield','break','parry','block','smash','smashed','tronc','delie','disarm','brise','slam','bond'])}
if(!R.software){
 const P=repit15,duel=()=>!roam?.active&&!paused
 listeners.unshift(name=>{if(P.forts.has(name)&&duel()){if(P.vif<3)P.coups++;P.vif=3}})
 listeners.push(name=>{if(name==='ready')brouiller15()})
 const dire=billets.dire,rendre=()=>{const [s,d]=P.mot;P.mot=null;if(!billets.annonce())dire(s,d)};billets.dire=(s,d)=>{if(s&&duel()&&!ended){P.mot=[s,d,P.vif>2?3:2,0];msg=max(msg,.05)}else{P.mot=null;dire(s,d)}}
 const due=pageDue14;pageDue14=now=>{if(P.vif>2&&P.sautes<3){P.sautes++;return false}P.sautes=0;return due(now)}
 listeners.push(name=>{if(name==='tick'){if(P.mot&&++P.mot[3]>8)rendre();return}if(name!=='draw')return;if(P.vif>0)P.vif--;if(P.mot&&--P.mot[2]<=0)rendre()})
}
{
 const P=repit15
 P.apprets=function*(q){
  if(R.software||!q?.chair||!q.corps9||typeof corpsNu!=='object'||!corpsNu.pret)return
  const C=corpsNu,lod=q.corps9.lod||0,peau=q.skinMat.color.getHex(),nus=(q.outfit!=='armure'||q.enBraies)&&!q.tronc10
  for(const [d,g] of [[true,true],[true,false],[false,true]]){C.retroussees(lod,d,g);yield}
  if(q.worn&&typeof empoigne==='object'&&empoigne.reperer){empoigne.reperer(q);yield}
  if(typeof gore!=='undefined'&&!gore)return
  for(const n of ['bras','jambe'])for(const g of [false,true]){C.moignon(n,g,lod,peau,nus);yield;limbMesh(q,n+(g?'G':'D'));yield}
  if(typeof tronc10==='object'&&tronc10.decouper&&q.suit){const o=yield* tronc10.decouper(q);if(o&&typeof coupePlate==='object'&&coupePlate.tailler){yield;const F=yield* coupePlate.tailler(q,o);if(F&&fighters.includes(q))aisance?.envoyer?.(...F)}}
  if(q.crin&&fighters.includes(q)&&typeof filmCrin9==='function')yield* filmCrin9(q)
 }
 P.figurant=(suit,v)=>({chair:true,corps9:{lod:0},light:0,outfit:'armure',suit:{geometry:suit},skinMat:material(v.peau)})
 if(!R.software&&typeof aisance==='object')listeners.push(name=>{if(name==='round'&&!roam?.active)aisance.etaler?.((function*(){yield* P.apprets(a);yield* P.apprets(b)})(),'apprets')})
}
//@@ plateau.js
'use strict'
const plateau19={pret:false,cles:new Set(),sons:{},appret:{}}
if(typeof reveils==='object'&&reveils.riche&&layered){
 const P=plateau19,A=apparat,L=entrees9,R9=reveils,neuves=S=>!!S&&!!S.E.tout19
 {const a0=parade.aide;parade.aide=(...q)=>neuves(A.en)?!q.length&&A.en.flou19>.02:a0(...q)}
 {const p0=parade.prises;parade.prises=(p,...q)=>p===a&&P.cles.has(A.de(p))?[]:p0(p,...q)}
 {const p0=parade.pouls;if(p0)parade.pouls=(...q)=>{if(!neuves(A.en))p0(...q)}}
 const ici=V(),reste={rais:1,brume:.16,lisere:1}
 {const d0=A.peindre;A.peindre=(...q)=>{
  const S=A.en;if(!neuves(S)||!parade.sujet||q[1]===0){d0(...q);return}
  parade.flou=S.flou19||0;const o=S.point19;parade.sujet={x:S.x,z:S.z,y:S.sol,r:S.large19||4.6,d:o?camera.position.distanceTo(ici.set(o[0],o[1],o[2])):0};for(const k in reste)parade[k]=S[k+'19']??reste[k]
  try{d0(...q)}finally{for(const k in reste)parade[k]=reste[k]}}}
 P.hausser=o=>{if(o.oeil){const y=level(o.oeil[0],o.oeil[2])+.15;if(o.oeil[1]<y)o.oeil[1]=y}return o}
 P.loger=(cle=A.de(a))=>!!P.sons[cle]?.some(q=>grenier.garnir?.(q))||!!P.appret[cle]?.(a)
 coulisses.file.push(()=>{if(typeof aisance!=='object'||!aisance.loge)return;const l0=aisance.loge;aisance.loge=()=>l0()||!!figurines.pret&&!roam.active&&P.loger()})
 listeners.push(name=>{if(name==='round'&&coulisses.pret)etaler((function*(){while(P.loger())yield})(),'plateau')})
 P.bruit=(S,nom,o={})=>R9.bruit(nom,S.son9?{...o,vers:S.son9.g}:o)
 const RUBAN=48,FIN=3,RANGS=[[0,0],[.55,.30],[.96,1],[1.05,0]],ruban=P.ruban={m:null,L:[],vie:.30,force:1,teinte:new T.Color(1,.96,.86)},r1=V(),r2=V()
 coulisses.file.push(()=>{
  const g=new T.BufferGeometry(),I=[],n=RANGS.length;for(const k of ['position','color'])g.setAttribute(k,new T.BufferAttribute(new Float32Array(RUBAN*n*3),3).setUsage(T.DynamicDrawUsage));for(let i=0;i<RUBAN-1;i++)for(let k=0;k<n-1;k++){const q=i*n+k;I.push(q,q+n,q+1,q+1,q+n,q+n+1)}g.setIndex(I)
  const m=ruban.m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;world.add(m)})
 ruban.vide=()=>{ruban.L.length=0;if(ruban.m)ruban.m.visible=false}
 const courbe=(v,q,i,u,c)=>{const p0=q[max(0,i-1)][c],p1=q[i][c],p2=q[min(q.length-1,i+1)][c],p3=q[min(q.length-1,i+2)][c],f=(a9,b9,d9,e9)=>.5*(2*b9+(d9-a9)*u+(2*a9-5*b9+4*d9-e9)*u*u+(3*b9-a9-3*d9+e9)*u*u*u);return v.set(f(p0.x,p1.x,p2.x,p3.x),f(p0.y,p1.y,p2.y,p3.y),f(p0.z,p1.z,p2.z,p3.z))}
 ruban.suivre=(x,A9,B9)=>{
  const q=ruban.L,m=ruban.m;if(!m)return;if(A9&&(!q.length||x>q[0].x+.004))q.unshift({x,a:A9.clone(),b:B9.clone()});while(q.length&&(q.length*FIN>RUBAN||x-q.at(-1).x>ruban.vie))q.pop();m.visible=q.length>1;if(!m.visible)return
  const P9=m.geometry.attributes.position.array,K9=m.geometry.attributes.color.array,c=ruban.teinte;let n=0,rangs=0;for(let i=0;i<q.length;i++)for(let s=0;s<(i<q.length-1?FIN:1);s++,rangs++){const w=s/FIN,o=courbe(r1,q,i,w,'a'),h=courbe(r2,q,i,w,'b'),x9=mix(q[i].x,q[min(q.length-1,i+1)].x,w),u=clamp(1-(x-x9)/ruban.vie),f=u*u*ruban.force*(i+s?1:.4)
   for(const [k,v] of RANGS){P9[n]=mix(o.x,h.x,k);P9[n+1]=mix(o.y,h.y,k);P9[n+2]=mix(o.z,h.z,k);K9[n]=c.r*f*v;K9[n+1]=c.g*f*v;K9[n+2]=c.b*f*v;n+=3}}
  m.geometry.setDrawRange(0,(rangs-1)*(RANGS.length-1)*6);m.geometry.attributes.position.needsUpdate=m.geometry.attributes.color.needsUpdate=true}
 P.jouer=(cle,grande,note)=>{const courte={...L[cle]};P.cles.add(cle);Object.assign(L[cle],{film:null,debut:null,pas:null,vue:null,fin:null},grande,{tout19:true,note:note||L[cle].note,court:courte});return courte}
 P.ouvrir=(p,S)=>{while(veiled&&P.loger(S.cle));S.son9=A.outils.canal()}
 P.fermer=(p,S)=>{S.son9?.taire(.4);R9.eteint(p,S);if(R9.rayons)R9.rayons.visible=false;ruban.vide();p.root.visible=true;p.oeil11=undefined;if(p.eyes)p.eyes.visible=true;if(p.cape)parade.souffler(p,0);A.nuit=0;tribunes.chut=0;for(const k in p.weapons)p.weapons[k].position.z=0}
 P.objets=()=>[typeof petales19==='object'&&petales19.objets,typeof banniere19==='object'&&banniere19.objets,typeof adeux19==='object'&&adeux19.objets].filter(Boolean).flatMap(o=>Object.values(o).filter(m=>m?.isObject3D&&m.parent===world))
 P.pret=true
}
//@@ petales.js
'use strict'
const petales19={}
if(plateau19.pret){
 const P19=petales19,S19=plateau19,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,etape,alea,boum,clameur,poussiere,onde,grains}=A.outils,doux=R9.doux
 const Q=P19.Q={T:6.8,pose:1.14,large:1.36,vent:[1.42,2.0],monte:[2.26,3.22],tait:[3.26,3.46],lame:3.60,coupe:3.84,eclate:4.44,droit:[4.92,5.44],dernier:5.98}
 const RONDE=R9.ralenti([[0,0],[Q.vent[0],0],[Q.vent[0]+.30,1.5],[Q.tait[0],1.5],[Q.tait[1],.05],[9,.05]],9),ENVOL=R9.ralenti([[0,1.8],[.10,1.5],[.27,.16],[.60,.20],[1.02,1.14],[6,1.14]],6)
 const large=v=>{v=clamp(v);return v<.64?.05*sqrt(min(1,v/.05))+.38*Math.pow(sin(PI/2*v/.64),1.35):.43*Math.pow(max(0,1-((v-.64)/.36)**2),.46)}
 const forme=(nx,ny)=>{
  const M=[],O=[],I=[];for(let j=0;j<=ny;j++){const v=j/ny,l=max(large(v),large(clamp(v-.5/ny)),large(clamp(v+.5/ny)))*1.03+.012,bout=ease((v-.62)/.38);for(let i=0;i<=nx;i++){const u=i/nx*2-1,x=u*l,e=min(1.2,(x/.43)**2);M.push(x,.15*e*ease(v/.5)+.34*(v-.46)**2-.17*bout*bout*(.45+.55*e),v-.5);O.push(x,v);if(i<nx&&j<ny){const a=j*(nx+1)+i;I.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(M,3));g.setAttribute('ou',new T.Float32BufferAttribute(O,2));g.setIndex(I);g.computeVertexNormals();return g}
 const u19=P19.u={uLieu:{value:V()},uRonde:{value:0},uEclat:{value:0},uLueur:{value:0},uPerce:{value:.6},uQui:{value:[0,1,2,3].map(()=>new T.Vector4())},uHaut:{value:2.4},uCap:{value:0},uBas:{value:0},uCoeur:{value:new T.Vector4()},uTete:{value:new T.Vector4()}}
 const VOL=`attribute vec2 ou;attribute vec4 nee,jet,robe;uniform vec3 uLieu;uniform float uRonde,uEclat,uHaut,uCap,uBas;uniform vec4 uQui[4],uTete;varying vec2 vOu;varying vec4 vRobe;
  mat3 tourne19(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}
  // La ronde : ils arrivent de loin, au ras du sable, par bonds, de derrière l'\u0153il et le long du mur ; ils tournent autour de lui, puis montent. Avant leur heure, personne.
  vec3 ronde19(float s,out vec3 a,out float la){float g=nee.w,h=fract(g*17.31),de=.95*fract(g*7.77),t=max(0.,s-de),q=clamp(t/(1.05+.25*h),0.,1.),k=smoothstep(.35,1.5,t);la=step(.0005,s-de);
   float galbe=1.26+.70*pow(abs(nee.z-.28)/.72,1.5)+.40*(h-.5),r=galbe+(nee.x-galbe)*pow(1.-q,1.9),th=nee.y+uCap+2.9*q*q*q+(1.9+2.9*fract(g*5.31))*max(0.,t-.50)*smoothstep(.4,1.1,t);
   vec3 p=uLieu+vec3(cos(th)*r,.03+(.06+.26*g)*abs(sin(t*6.5+g*30.))*(1.-k)+nee.z*2.80*smoothstep(.70,2.05,t)+k*.07*sin(t*3.1+g*40.),sin(th)*r);
   a=vec3(1.3*sin(t*(3.4+2.*h)+g*50.)+h*2.,g*40.+t*(1.6+h),1.1*sin(t*(2.6+g)+g*70.)+.5);return p;}
  void voler19(out vec3 p,out mat3 M9,out float taille){
   float g=nee.w,h=fract(g*17.31),la;vec3 a,c=ronde19(uRonde,a,la);p=c;taille=robe.w*la;vOu=ou;vRobe=vec4(robe.rgb,g);
   if(uEclat>0.){vec3 d;if(jet.w>.5){d=vec3(cos(nee.y),0.,sin(nee.y));c=uLieu+vec3(d.x*nee.x,nee.z,d.z*nee.x);a=vec3(g*7.,g*40.,g*5.);}else{d=vec3(c.x-uLieu.x,0.,c.z-uLieu.z);d/=max(length(d),1e-3);}
    // Lancé, freiné par l'air, puis il tombe en se balançant ; à terre il se couche et ne bouge plus.
    float K=2.4,vt=jet.w>.5?.50+.48*h:1.15+.85*h,Tl=max(.02,(c.y-uLieu.y+(jet.y+vt)/K-.016)/vt),t=min(uEclat,Tl),f=(1.-exp(-K*t))/K,b=t*(2.2+1.9*g)+g*40.,fou=exp(-t*2.1),pose=smoothstep(Tl-.30,Tl,uEclat);
    vec3 v=d*jet.x+vec3(-d.z,0.,d.x)*jet.z;v.y=jet.y;p=c+v*f;p.y-=vt*(t-f);p.xz+=.21*min(1.,t*1.5)*sin(b)*vec2(cos(g*50.),sin(g*50.));p.y=max(p.y,uLieu.y+.014+.010*g);
    a=vec3((1.-pose)*mix(.95*cos(b)+.35,a.x+t*(14.*g-7.),fou),g*40.+t*1.6*(h-.5),(1.-pose)*mix(.85*sin(b*.9+g*9.),a.z+t*(12.*h-6.),fou));}
   else if(jet.w>.5)taille=0.;
   // Il glisse autour du corps, de l'écu, de la bête : il ne les traverse pas.
   {vec2 e=p.xz-uQui[0].xz;float R=uQui[0].w*smoothstep(uHaut+.35,uHaut-.05,p.y),l=length(e);p.xz=uQui[0].xz+e*sqrt(l*l+R*R)/max(l,1e-3);}
   for(int i=1;i<4;i++){vec3 e=p-uQui[i].xyz;float l=length(e);p=uQui[i].xyz+e*sqrt(l*l+uQui[i].w*uQui[i].w)/max(l,1e-3);}p.y=max(p.y,uLieu.y+.012);
   #ifndef OMBRE19
   // Rien devant son regard ; et contre la vitre, ils s'effacent.
   if(uTete.w>0.){vec3 x=uTete.xyz-cameraPosition;float u=dot(p-cameraPosition,x)/dot(x,x);if(u>0.&&u<1.){vec3 e=p-cameraPosition-x*u;e.y-=clamp(e.y,-uBas*u,.12*u);float l=length(e),r=(.36*u+.05)*uTete.w*smoothstep(0.,.14,u)*smoothstep(1.,.86,u);p+=e*(sqrt(l*l+r*r)/max(l,1e-3)-1.);}}
   taille*=smoothstep(.45,2.3,distance(p,cameraPosition));
   #endif
   M9=tourne19(a);}`
 const PEAU=`varying vec2 vOu;varying vec4 vRobe;uniform float uLueur,uPerce;uniform vec4 uCoeur;float net19=1.,fil19=0.;
  float large19(float v){v=clamp(v,0.,1.);float q=(v-.64)/.36;return v<.64?.05*sqrt(min(1.,v/.05))+.38*pow(sin(1.5708*v/.64),1.35):.43*pow(max(0.,1.-q*q),.46);}
  float dedans19(vec2 o){return min(large19(o.y)-abs(o.x),(1.-.115*exp(-abs(o.x)/.062)-o.y)*.8);}`
 const COULEUR=`#include <color_fragment>
  {float v=vOu.y,l=large19(v),u=vOu.x/max(l,.03),d=dedans19(vOu),w=max(fwidth(d),1e-4);net19=clamp(d/w+.5,0.,1.);
   #ifdef VEDETTE19
   {float s=vOu.x*vCoupe.y+(v-.5)*vCoupe.z,q=s*vCoupe.x;if(vCoupe.x!=0.){net19*=clamp(q/max(fwidth(s),1e-4)+.5,0.,1.);fil19=exp(-abs(s)*46.)*vCoupe.w;}}
   #endif
   if(net19<.02)discard;vec3 c=vRobe.rgb,k=mix(mix(c*.70,uCoeur.rgb,uCoeur.a),c,smoothstep(.04,.52,v));k=mix(k,mix(c,vec3(.98,.97,.96),.40),.80*smoothstep(.45,1.0,v+.12*u*u));k=mix(mix(c,vec3(1.,.93,.76),.62),k,smoothstep(.0,.13,v));
   #ifdef VEDETTE19
   {float f=u*4.5*(1.+.5*v)+.22*sin(v*11.+u*3.)+.10*sin(v*29.),m=smoothstep(.13,.0,abs(fract(f)-.5))*(1.-smoothstep(.62,.95,v)),g=u*21.+1.4*sin(v*15.+u*5.),n=smoothstep(.5,.0,abs(fract(g)-.5));k*=1.-(.085*m+.04*n)*clamp(1.4-fwidth(g)*1.2,0.,1.);} // des veines fines, à peine
   #endif
   diffuseColor.rgb=k*(.93+.14*fract(vRobe.w*7.7));}`
 const LUMIERE=`#include <lights_fragment_end>
  #if NUM_DIR_LIGHTS > 0
  for(int i=0;i<NUM_DIR_LIGHTS;i++){float dos=max(0.,-dot(normal,directionalLights[i].direction));reflectedLight.directDiffuse+=diffuseColor.rgb*mix(vec3(1.),diffuseColor.rgb,.35)*directionalLights[i].color*dos*uPerce;}
  #endif`
 const matiere=vedette=>{
  const m=new T.MeshPhongMaterial({color:0xffffff,specular:0x3a3230,shininess:22,side:T.DoubleSide});m.alphaToCoverage=true;if(vedette)m.defines={VEDETTE19:1};m.customProgramCacheKey=()=>'petale19'+(vedette?'v':'')
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u19)
   s.vertexShader=vedette?s.vertexShader.replace('#include <common>','#include <common>\nattribute vec2 ou;attribute vec4 coupe,robe;varying vec2 vOu;varying vec4 vRobe,vCoupe;').replace('#include <begin_vertex>','#include <begin_vertex>\nvOu=ou;vRobe=robe;vCoupe=coupe;')
    :s.vertexShader.replace('#include <common>','#include <common>\n'+VOL).replace('#include <beginnormal_vertex>','vec3 lieu19;mat3 sens19;float long19;voler19(lieu19,sens19,long19);vec3 objectNormal=sens19*normal;').replace('#include <begin_vertex>','vec3 transformed=sens19*(position*long19)+lieu19;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+(vedette?'varying vec4 vCoupe;':'')+PEAU).replace('#include <color_fragment>',COULEUR).replace('#include <lights_fragment_end>',LUMIERE)
    .replace('#include <opaque_fragment>','outgoingLight+=diffuseColor.rgb*uLueur+vec3(1.,.97,.88)*fil19;\n#include <opaque_fragment>\ngl_FragColor.a=net19;')}
  return m}
 const N=1060,TOUR=720;let O19=null
 {const f={};coulisses.file.push(()=>{f.fin=forme(2,4);f.gros=forme(12,14);f.ombre=forme(1,2)})
  coulisses.file.push(()=>{
   const r=dice(1907),nee=new Float32Array(N*4),jet=new Float32Array(N*4),robe=new Float32Array(N*4)
   for(let i=0;i<N;i++){const tour=i<TOUR,g=r(),k=i*4;nee.set(tour?[r(8.6,12.5),(i%5<3?-.72:1.10)+r(-.42,.42),r()**1.05,g]:[r(.05,.5),r(tau),r(.9,2.3),g],k);jet.set(tour?[r(1.2,6.6),r(-.6,3.4)+(i%7?0:2.2),r(.5,1.9),0]:[7.2*sqrt(r()),r(4.6,11.5),r(-.6,.6),1],k);robe[k+3]=r(.105,.190)}
   const inst=(g0,n)=>{const g=new T.InstancedBufferGeometry();for(const k in g0.attributes)g.setAttribute(k,g0.attributes[k]);g.setIndex(g0.index);for(const [k,x] of [['nee',nee],['jet',jet]])g.setAttribute(k,new T.InstancedBufferAttribute(x,4));g.instanceCount=n;return g},teinte=new T.InstancedBufferAttribute(robe,4)
   const g=inst(f.fin,N);g.setAttribute('robe',teinte);const nuee=new T.Mesh(g,matiere(false));nuee.castShadow=false;nuee.receiveShadow=false
   const go=inst(f.ombre,0);go.setAttribute('robe',teinte);const ombre=new T.Mesh(go,nuee.material),d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});d.defines={OMBRE19:1};d.customProgramCacheKey=()=>'petale19-ombre'
   d.onBeforeCompile=s=>{Object.assign(s.uniforms,u19);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VOL).replace('#include <begin_vertex>','vec3 lieu19;mat3 sens19;float long19;voler19(lieu19,sens19,long19);vec3 transformed=sens19*(position*long19*.9)+lieu19;')};ombre.customDepthMaterial=d;ombre.castShadow=true
   Object.defineProperty(ombre,'frustumCulled',{get:()=>false,set(){}});ombre.onBeforeShadow=()=>go.instanceCount=N;ombre.onAfterShadow=()=>go.instanceCount=0
   const gv=f.gros;gv.setAttribute('coupe',new T.InstancedBufferAttribute(new Float32Array(12),4));gv.setAttribute('robe',new T.InstancedBufferAttribute(new Float32Array(12),4));for(const k of ['coupe','robe'])gv.attributes[k].setUsage(T.DynamicDrawUsage)
   const vedettes=new T.InstancedMesh(gv,matiere(true),3);vedettes.instanceMatrix.setUsage(T.DynamicDrawUsage);vedettes.count=0;vedettes.castShadow=true
   for(const m of [nuee,ombre,vedettes]){m.frustumCulled=false;m.visible=false;world.add(m)}O19=P19.objets={nuee,ombre,vedettes,robe,teinte,N}})}
 const habiller=p=>{
  const l=wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,hem:gold},c=h=>new T.Color(h),blanc=c(0xfffaf2),vif=h=>{const q=c(h),n=max(q.r,q.g,q.b);return n<.42?q.multiplyScalar(.42/max(.012,n)).lerp(blanc,.05):q},doser=q=>{const n=max(q.r,q.g,q.b);return n>.50?q.multiplyScalar(.50/n):q},m=doser(vif(l.main)),s=doser(vif(l.second??l.main))
  const clair=k=>m.clone().lerp(blanc,k).multiplyScalar(1-.16*k),K=[[.44,m],[.72,clair(.16)],[.88,clair(.34)],[.97,l.second!==undefined?s:clair(.52)],[1,clair(.72)]],r=dice(77);for(let i=0;i<N;i++){const u=r(),q=K.find(k=>u<=k[0])[1];O19.robe[i*4]=q.r;O19.robe[i*4+1]=q.g;O19.robe[i*4+2]=q.b}O19.teinte.needsUpdate=true
  {const force=h=>{const q=c(h),n=max(q.r,q.g,q.b),b9=min(q.r,q.g,q.b);return n<.03?0:(n-b9)/n*(1-.6*n)},k=[l.hem,l.second].filter(h=>h!==undefined).sort((x,y)=>force(y)-force(x))[0],q=c(l.main),pale=clamp((min(q.r,q.g,q.b)-.18)/.25),v=c(k??l.main).lerp(blanc,.10);u19.uCoeur.value.set(v.r,v.g,v.b,.70*pale)}
  P19.vif=m.clone().lerp(blanc,.07);P19.pale=m.clone().lerp(blanc,.45)}
 {const {mouler,mode,souffle,al}=grenier
  mouler('ronde19',1.5,.05,2,x=>{souffle(x,0,{a:.5,d:.34,lo:500,hi:2600,k:1.1,rude:7});for(let i=0;i<70;i++){const q=al(.05,1.25);souffle(x,q,{a:al(.004,.012),d:al(.010,.026),lo:al(900,1700),hi:al(2600,5200),k:al(.2,1)*sin(PI*min(1,.1+q*.7))})}})
  mouler('taille19',.9,.085,2,x=>{souffle(x,0,{a:.018,d:.035,lo:900,hi:7000,k:2.2});for(const [f,k] of [[2093,1],[3140,.6],[4186,.42],[5274,.25]])mode(x,.022,f*al(.997,1.003),.16,k*.5)})
  mouler('gerbe19',1.4,.09,2,x=>{souffle(x,0,{a:.006,d:.11,lo:140,hi:3600,k:2.2});for(let i=0;i<120;i++){const q=1.15*al(0,1)**1.6;souffle(x,q,{a:al(.003,.01),d:al(.010,.030),lo:al(700,1500),hi:al(2600,5600),k:al(.3,1.1)*(1-q*.6)})}})
  S19.sons.petales=['ronde19','taille19','gerbe19']}
 const goutte=(f,v=.05,l=1.4)=>{tone(f,f*.999,l,'sine',v);tone(f*2.01,f*2,l*.55,'sine',v*.34);tone(f*3.02,f*3,l*.3,'sine',v*.14)}
 const GESTE={noms:['rx','ry','tx','ty','bas','py'],
  b:[[0,.60,.12,-.34],[2.30,.60,.12,-.34],[2.80,.70,.50,-.30],[3.20,.60,1.00,-.10],[3.60,.60,1.02,-.06],[3.72,.64,.90,-.36],[3.84,.62,.60,-.54],[4.00,.44,.30,-.58],[4.18,.14,.04,-.54],[4.44,-.10,-.02,-.46],[4.92,-.12,-.02,-.44],[5.18,.38,.22,-.54],[5.44,.66,.36,-.40],[5.98,.66,.36,-.40],[6.07,.66,.342,-.40],[6.5,.66,.36,-.40],[6.8,.66,.36,-.40]],
  a:[[0,-.58,.02,-.18],[2.30,-.58,.02,-.18],[3.20,-.62,.16,-.36],[3.60,-.62,.18,-.38],[3.84,-.72,.10,-.14],[4.44,-.84,.10,.16],[4.92,-.84,.10,.16],[5.44,-.64,.20,-.36],[6.8,-.64,.20,-.36]],
  l:[[0,-1.12,-.30],[2.30,-1.12,-.30],[2.80,-.80,.62],[3.20,.10,1.40],[3.60,.20,1.45],[3.84,.70,.10],[4.18,1.0,-.70],[4.44,1.42,-.40],[4.92,1.42,-.40],[5.18,.12,.24],[5.44,-1.0,1.20],[5.98,-1.0,1.20],[6.07,-1.0,1.17],[6.5,-1.0,1.20],[6.8,-1.0,1.20]],
  c:[[0,-.16,-.04,-.56,.04,.05,0],[2.30,-.16,-.04,-.56,.04,.05,0],[3.20,-.02,-.30,-.30,.26,.10,.01],[3.60,-.01,-.34,-.28,.30,.12,.01],[3.84,-.10,.06,-.16,-.04,.14,0],[4.18,-.20,.26,-.02,-.20,.18,-.01],[4.44,-.24,.30,.10,-.58,.27,-.02],[4.92,-.23,.28,.10,-.56,.26,-.02],[5.44,.04,-.05,.02,.04,.02,.02],[6.8,.03,-.05,.04,.04,.02,.02]],
  s:[[0,-.06,-.04,.08,.06],[2.75,-.12,-.18,.14,.22],[4.38,-.16,.24,.20,-.34],[5.10,-.10,-.04,.12,.04]]}
 const PRISE={spear:1.12},vX=V(),vY=V(),vZ=V(),qA=new T.Quaternion(),qB=new T.Quaternion(),eA=new T.Euler(),mA=new T.Matrix4(),un=V(1,1,1)
 const fer=(p,S,s,v=V())=>p.sword.localToWorld(v.set(0,0,(S.prise||0)-(allonge9[p.weapon]||.5)*mix(.18,1,s)))
 const perchoir=(p,S)=>{
  if(!p.armed||!p.sword.visible)return p.hands[1].hand.localToWorld(V(0,.17,-.03));const m=p.weapons[p.weapon].children[0],g=m.geometry,L9=allonge9[p.weapon];m.updateWorldMatrix(true,false)
  if(S.perche?.g!==g||S.perche.quand!==S.scene){const Z=g.attributes.position;let y=-9,k=0;for(let i=0;i<Z.count;i++){if(Z.getZ(i)>-L9+.17||Z.getZ(i)<-L9+.03)continue;vX.fromBufferAttribute(Z,i).applyMatrix4(m.matrixWorld);if(vX.y>y){y=vX.y;k=i}}S.perche={g,quand:S.scene,v:V().fromBufferAttribute(Z,k)}}
  return S.perche.v.clone().applyMatrix4(m.matrixWorld)}
 Object.assign(P19,{fer,perchoir,habiller});const DEVANT=P19.DEVANT=[.0,1.12,1.49]
 const LONG=.235,montrer=(S,p9,q9,taille,moitie=0,fil=0,c=P19.vif)=>{const m=O19.vedettes,n=m.count++,g=m.geometry.attributes;m.setMatrixAt(n,mA.compose(p9,q9,vZ.setScalar(taille)));g.coupe.array.set([moitie,S.trait[0],S.trait[1],fil],n*4);g.robe.array.set([c.r,c.g,c.b,.4],n*4)}
 const vedettes=(p,S,X)=>{
  const m=O19.vedettes;m.count=0;const T9=X<Q.monte[0]||X>Q.dernier-1.3?perchoir(p,S):null
  if(X<Q.monte[0]){
   const u=clamp(X/Q.pose),r=1-u,ph=X*4.3+.6,x=X-Q.pose,pend=x>0?Math.exp(-x*4.2)*cos(x*15):0,frisson=etape(Q.vent[0]-.1,Q.vent[0]+.4,X);S.ou=vY.copy(T9);const [dx,,dz]=R9.la(S,.30*cos(ph)*r**.8,.24*sin(ph*.8)*r**.8)
   vY.x+=dx-S.x;vY.z+=dz-S.z;vY.y+=.020+1.02*r**1.25-.05*sin(ph*2)*r;eA.set(.95*sin(ph)*min(1,r*2.4)+.42*pend+.10+.16*frisson*sin(X*31),S.h+1.9+X*.9*r,.70*cos(ph*.9)*min(1,r*2.4)+.20*pend+.10*frisson*sin(X*37),'YXZ');montrer(S,S.p19=vY.clone(),S.q19=qA.setFromEuler(eA).clone(),LONG)}
  else if(X<Q.eclate){
   const u=ease((X-Q.monte[0])/(Q.monte[1]-Q.monte[0])),H=V(...R9.la(S,...DEVANT)),cap=S.h+PI+(S.phi19||0),x=X-Q.coupe;eA.set(PI/2-.10+.05*sin(X*1.7),cap,.16+.05*sin(X*2.1),'YXZ');qB.setFromEuler(eA)
   vY.copy(S.p19).lerp(H,u);vY.y+=.34*sin(PI*u)*(1-u)+.012*sin(X*2.3);const w=(1-u)*u*4;eA.set(3.1*w,2.4*w,1.2*w);qA.copy(S.q19).slerp(qB,u).multiply(new T.Quaternion().setFromEuler(eA))
   if(x<0)montrer(S,vY,qA,LONG*mix(1,1.12,u))
   else{
    const e=.115*(1-Math.exp(-x*8))+.13*x,l=.055*(1-Math.exp(-x*7)),[rx,,rz]=R9.la(S,-1,0);for(const f of [1,-1]){const o=vY.clone();o.y+=f*(f>0?e*1.02:e*.92)-.05*x*x;o.x+=(rx-S.x)*l*(f>0?1.25:.65);o.z+=(rz-S.z)*l*(f>0?1.25:.65);{const k=f*.045*(1-Math.exp(-x*16)),[fx,,fz]=R9.la(S,0,1);o.x+=(fx-S.x)*k;o.z+=(fz-S.z)*k}eA.set(-f*.95*(1-Math.exp(-max(0,x-.03)*3.4)),f*.35*(1-Math.exp(-x*3)),f*.30*(1-Math.exp(-x*4)));montrer(S,o,qA.clone().multiply(qB.setFromEuler(eA)),LONG*1.12,f,1.6*Math.exp(-x*4.5))}}}
  if(X>Q.dernier-1.3){
   const x=X-Q.dernier,u=clamp(1+x/1.3),r=1-u,ph=X*3.7+1.2,pend=x>0?Math.exp(-x*4.2)*cos(x*14):0,[dx,,dz]=R9.la(S,.34*cos(ph)*r**.8,.26*sin(ph)*r**.8);vY.copy(T9);vY.x+=dx-S.x;vY.z+=dz-S.z;vY.y+=.020+1.25*r**1.15-.05*sin(ph*2)*r
   eA.set(.9*sin(ph)*min(1,r*2.4)+.38*pend+.10,S.h+1.2+X*.7*r,.65*cos(ph*.9)*min(1,r*2.4)+.18*pend,'YXZ');montrer(S,vY,qA.setFromEuler(eA),LONG*1.42,0,0,P19.pale)}
  m.visible=m.count>0;m.instanceMatrix.needsUpdate=m.geometry.attributes.coupe.needsUpdate=m.geometry.attributes.robe.needsUpdate=true}
 P19.pluie=(p,S,x)=>{
  const vu=x!==undefined;for(const m of [O19.nuee,O19.ombre])m.visible=vu;if(!vu)return;if(S.pluie9!==1){S.pluie9=1;habiller(p);u19.uLieu.value.set(S.x,S.sol,S.z);u19.uRonde.value=1.5;u19.uLueur.value=.05;u19.uPerce.value=.70;for(const v of u19.uQui.value)v.set(S.x,S.sol-9,S.z,0)}
  const E9=u19.uQui.value;u19.uEclat.value=max(.001,x);E9[0].set(p.x,0,p.z,.56);u19.uHaut.value=S.sol+2.15;u19.uBas.value=1.5;if(p.shield.visible){p.shield.getWorldPosition(vX);E9[1].set(vX.x,vX.y,vX.z,.34)}p.head.getWorldPosition(vX);u19.uTete.value.set(vX.x,vX.y+.04,vX.z,1.7)}
 const film19=film([0,{a:GESTE.a[0].slice(1),b:GESTE.b[0].slice(1),l:GESTE.l[0].slice(1),c:{rx:-.12,tx:-.40,bas:.05}}],[Q.T,{}])
 S19.jouer('petales',{T:Q.T,bref:.3,dit:Q.eclate+.34,film:film19,Q,
  debut(p,S){
   S19.ouvrir(p,S);habiller(p);S.trait=[sin(.62),cos(.62)];S.scene=0;S.p19=V(S.x,S.sol+.4,S.z);S.q19=new T.Quaternion();S.prise0=PRISE[p.weapon]||0;const e=a===p&&typeof escorte==='object'&&escorte.avec?pals.get(a):null;S.bete=e
   u19.uLieu.value.set(S.x,S.sol,S.z);u19.uRonde.value=u19.uEclat.value=0;for(const v of u19.uQui.value)v.set(S.x,S.sol-9,S.z,0);for(const m of [O19.nuee,O19.ombre])m.visible=true},
  pas(p,S,X,d){
   const m=p.mise9,u=X-Q.eclate,bruit=(k,o)=>S19.bruit(S,k,o);S.scene=X<Q.monte[0]?0:1;tenir(p,GESTE,X)
   S.prise=S.prise0*etape(2.35,3.05,X)*(1-.30*etape(4.98,5.40,X));const w=p.weapons?.[p.weapon];if(w)w.position.z=S.prise
   if(X>Q.lame&&X<Q.eclate+.10&&p.point&&p.armed){const H=vX.set(...R9.la(S,...DEVANT)).sub(p.hands[1].hand.getWorldPosition(vY)),cap=angleDiff(atan2(-H.x,-H.z),p.h),el=Math.asin(clamp(H.y/H.length(),-1,1)),[de]=piste([[Q.lame,1.36],[Q.lame+.12,.92],[Q.coupe-.04,.17],[Q.coupe,.03],[Q.coupe+.07,-.10],[Q.coupe+.17,-.36],[Q.coupe+.30,-.95],[Q.eclate,-1.0]],X),k=etape(Q.lame,Q.lame+.10,X)*(1-etape(Q.coupe+.20,Q.eclate-.04,X));p.point=[mix(p.point[0],cap,k),mix(p.point[1],el+de,k)]}
   if(m&&X>Q.droit[1]){m.b[1]+=.005*sin(X*2.6);m.py+=.004*sin(X*2.6)}
   S.lent=X<Q.tait[0]?1:X<Q.eclate?mix(1,.16,etape(...Q.tait,X)):mix(mix(1,.30,etape(.10,.24,u)),1,etape(.62,1.05,u))
   if(p.cape){const v=etape(...Q.vent,X)*(1-etape(...Q.tait,X));parade.souffler(p,u<0?.05+.46*v:1.0*Math.exp(-u*1.7)+.34,u<0?1:-1);p.cime9=[u<0?.22*v*(1+.3*sin(X*9)):.48*Math.exp(-u*2.4)*cos(u*8),(u<0?.12*v:.10*Math.exp(-u))*sin(X*5)]}
   const y=X-Q.coupe-.05;if(p.eyes)p.eyes.visible=y>0;if(p.lids)p.oeil11=y<=0?0:y<.12?2.0*ease(y/.12):1+1.0*Math.exp(-(y-.12)*3.2)
   tribunes.chut=X<Q.eclate?max(.85-.25*etape(Q.large-.2,Q.large+.4,X),etape(Q.tait[0]-.35,Q.tait[0],X)):0;clameur(X<Q.eclate?.10:1.5)
   u19.uRonde.value=RONDE(X);u19.uEclat.value=u>0?ENVOL(u):0
   if(grains.m&&!doux){S.po=(S.po||0)+d*20*S.lent;while(S.po>1){S.po--;const h=alea(tau),r=alea(.5,2.6);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.05,2.6),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.18),alea(-.1,.1),alea(.010,.022),alea(1.8,3),0xffe2ae)}}
   if(X<.04&&grains.m&&!doux&&!S.fait.or){S.fait.or=1;for(let i=0;i<34;i++){const h=alea(tau),r=alea(.4,2.4);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.1,1.8),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.14),alea(-.1,.1),alea(.010,.022),alea(2,3.4),0xffe2ae,{dans:-alea(.3,1.5)})}}
   S.une('air',.04,()=>foley(420,760,1.3,.035));S.une('pose',Q.pose,()=>goutte(1568,.060,1.8))
   S.une('vent',Q.vent[0],()=>{foley(300,900,1.2,.12);bruit('ronde19',{g:.55,v:.9})});S.une('vent2',2.25,()=>{foley(500,1500,1.0,.13);bruit('ronde19',{g:.85,v:1.05})});[[1.86,784],[2.12,988],[2.40,1175],[2.70,1480],[2.98,1568]].forEach(([x,f],i)=>S.une('note'+i,x,()=>goutte(f,.030,1.1)))
   S.une('tait',Q.tait[0]+.02,()=>S.son9?.taire(.16));S.une('coeur',3.30,()=>parade.son.coeur(.55))
   S.une('taille',Q.coupe-.05,()=>{S.son9?.rendre();bruit('taille19',{g:2.8,v:.94});foley(4200,1300,.16,.55);rumeur.jouer?.('acier1',{gain:.30,vitesse:1.62,plat:true});tone(2349,2330,.75,'sine',.10);tone(3520,3496,.5,'sine',.06);tone(5274,5230,.3,'sine',.03)})
   S.une('yeux',Q.coupe+.06,()=>{tone(147,294,.42,'sine',.13);tone(587,1175,.40,'sine',.035)})
   S.une('eclate',Q.eclate,()=>{boum(56,.50,.75);boum(112,.24,.30);foley(1900,300,.5,.40);bruit('gerbe19',{g:1.5,v:.95});R9.secoue(1.5);cheer(1.7);tribunes.ola.prete=0;tribunes.lancerOla?.();onde(S.x,S.z,3.6,.7);poussiere(S.x,S.z,{n:14,v:3.4,taille:.42,force:.35,haut:.4,rayon:.5});});[784,988,1175,1568].forEach((f,i)=>S.une('gerbe'+i,Q.eclate+.10+.09*i,()=>goutte(f,.038,1.6)))
   S.une('essuie',5.10,()=>{foley(2300,480,.24,.18);tone(1320,1296,.6,'sine',.030)});S.une('dernier',Q.dernier,()=>{goutte(1568,.055,1.8);if(grains.m&&!doux){const q=perchoir(p,S);for(let i=0;i<9;i++){const h=alea(tau),k=alea(.12,.5);grains.jette(4,q.x,q.y+.03,q.z,sin(h)*k,alea(.05,.5),cos(h)*k,alea(.018,.034),alea(.4,.9),0xfff0d0)}}})
  },
  vue:(()=>{
   const pointe=S=>{const q=S.p19,x=q.x-S.x,z=q.z-S.z,s=sin(S.h),c=cos(S.h);return [x*c-z*s,-x*s-z*c,q.y-S.sol]},E=Q.eclate
   const v=R9.vues(
    [Q.large,(u,X,p,S)=>{const [s,f,y]=pointe(S),k=ease(u);return {de:[s-mix(1.02,.80,k),f+mix(.84,.74,k),mix(y,y+.02,k)+mix(.10,.16,k)],a:[s+.02,f,y+mix(.02,.05,k)],large:.25,f:mix(31,28,k)}}],
    [Q.coupe-.16,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[Q.large,1.20,5.85,.24,-.05,0,1.14,38],[2.20,.86,5.25,.32,-.04,0,1.16,38],[2.88,.48,4.50,.62,-.02,.04,1.30,38],[3.44,-.03,2.36,1.49,0,.26,1.50,33],[Q.coupe-.16,-.02,2.28,1.53,0,.30,1.505,33]],X);return {de:[s,f,y],a:[as,af,ay],large:.32,f:o}}],
    [E,u=>({de:[mix(-.02,-.05,u),mix(2.24,2.04,ease(u)),mix(1.53,1.50,u)],a:[0,.30,mix(1.50,1.475,u)],large:.32,f:33})],
    [Q.T,(u,X)=>{const x=X-E;return {phi:mix(-.52,-.20,etape(.1,1.7,x)),D:mix(3.1,5.5,ease(x/.19))-mix(0,.75,etape(.45,1.8,x)),y:mix(.34,.74,etape(.3,1.6,x)),vise:mix(1.55,1.34,etape(.4,1.5,x)),f:mix(48,40,etape(.4,1.7,x))}}])
   return (p,S,X,U)=>{
    if(X<Q.large)vedettes(p,S,X)
    const o=S19.hausser(v(p,S,X,U)),q=R9.cadrer(S,o),x=X-E;S.phi19=X>2.5?clamp(atan2(q.p[0]-S.x,q.p[2]-S.z)-S.h-PI,-9,9):0;S.phi19=angleDiff(S.phi19,0)*.6;camera.position.set(...q.p);vedettes(p,S,X)
    const E9=u19.uQui.value;E9[0].set(p.x,0,p.z,X<Q.eclate?.30:.58);u19.uHaut.value=S.sol+2.15;u19.uBas.value=X<Q.large||x>0?1.5:0;if(p.shield.visible){p.shield.getWorldPosition(vX);E9[1].set(vX.x,vX.y,vX.z,.34)}else E9[1].w=0;const b9=S.bete;if(b9?.g.visible)E9[2].set(b9.x,b9.y+.32,b9.z,.40);else E9[2].w=0;fer(p,S,1,vX);E9[3].set(vX.x,vX.y+.06,vX.z,.80*etape(Q.droit[1]-.3,Q.dernier-.3,X))
    p.head.getWorldPosition(vX);u19.uTete.value.set(vX.x,vX.y+.04,vX.z,x<0?.95*etape(2.3,3.1,X):mix(1.0,1.75,etape(.35,1.1,x)))
    const k=etape(Q.large-.1,Q.tait[0],X)*(x<0?1:0),y9=etape(Q.coupe,Q.coupe+.10,X),fend=x<0?etape(Q.coupe-.10,Q.coupe-.03,X)*(1-etape(Q.coupe+.06,Q.coupe+.26,X)):0;R9.lune(.80*k,x<0?mix(1,.24,k):mix(1.08,1,etape(.05,.9,x)));u19.uLueur.value=x<0?mix(.05,.24,k):mix(.26,.04,etape(0,.8,x));u19.uPerce.value=.70
    if(x<0)R9.eclaire(p,S,0,0xffe6c4,.10*etape(2.4,3.3,X)+.16*y9+.55*fend,mix(.95,-.05,fend),mix(.95,1.62,fend),mix(1.15,1.74,fend),2.4);else R9.eclaire(p,S,0,0xffd9a0,1.1*Math.exp(-x*2.2),.5,1.5,1.9,5)
    R9.eclaire(p,S,1,0xffb978,x<0?8*k:3*Math.exp(-x*2),-1.1,-1.7,2.5,6.5)
    S.flou19=X<Q.large?1:x<0?mix(.40,1,etape(2.2,3.3,X)):mix(.26,.44,etape(.4,1.6,x));S.point19=X<Q.large?[S.p19.x,S.p19.y,S.p19.z]:null;S.rais19=X<Q.large?.8:x<0?.9:1;S.brume19=.14
    S19.ruban.force=.30;S19.ruban.vie=.20;S19.ruban.teinte.copy(P19.pale);if(p.armed&&X>Q.lame+.02&&X<E-.10)S19.ruban.suivre(X,X<Q.coupe+.24?fer(p,S,.55,vX):null,X<Q.coupe+.24?fer(p,S,1,vZ):null);else S19.ruban.vide()
    return o}
  })(),
  fin(p,S){S19.fermer(p,S);if(O19)for(const m of [O19.nuee,O19.ombre,O19.vedettes])m.visible=false;O19.vedettes.count=0}
 },'Un pétale se pose sur ton arme. Tu le tranches, et mille autres pleuvent.')
}
//@@ banniere.js
'use strict'
const banniere19={}
if(plateau19.pret){
 const B19=banniere19,S19=plateau19,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,etape,alea,boum,clameur,poussiere,onde,grains}=A.outils,doux=R9.doux
 const Q=B19.Q={T:6.8,main:1.24,leve:[1.40,2.00],terre:2.30,plante:2.40,pres:2.76,delie:2.86,devide:[2.90,3.56],tait:3.46,claque:3.76,recule:[4.18,4.98],fanions:[4.40,5.16],lache:5.04,tire:5.27,droit:5.52}
 const HAMPE=3.26,BAS=1.76,HAUT=1.26,LONG=2.0,QUEUE=.36,RAYON=.036,EPAIS=.012,GRIP=1.06,TENUE=1.28,FICHE=.17
 let O19=null
 const tailler=()=>{const M=new Mason(),bois=0x5e3a22,or=0xf0b848,cuir=0x4a2318
  M.lathe(0,0,0,[[0,0],[.010,.03],[.026,.13],[.037,.17],[.040,.19]],0x8f98a6,0,16);M.lathe(0,0,0,[[.046,.17],[.052,.19],[.046,.22],[.040,.235]],or,0,18)
  M.lathe(0,0,0,[[.034,.22],[.036,.8],[.034,1.7],[.031,HAMPE]],bois,3,16)
  M.lathe(0,0,0,[[.0385,.92],[.0395,1.0],[.0395,1.40],[.0385,1.48]],cuir,0,18);{const P=[],n=96;for(let i=0;i<=n;i++){const h=i/n*tau*9;P.push([.0405*sin(h),.93+.54*i/n,.0405*cos(h)])}M.strand(P,P.map(()=>.0048),0x7a4028,0,5)}
  for(const [y,k] of [[.90,1],[1.50,1],[BAS-.05,1.15],[BAS+HAUT+.05,1.15]])M.lathe(0,y,0,[[.034,-.032],[.044*k,-.026],[.050*k,-.010],[.050*k,.010],[.044*k,.026],[.034,.032]],or,0,20)
  for(const [y0,y1,t9] of [[.25,.86,3],[1.54,BAS-.10,1]]){const P=[],n=t9*18;for(let i=0;i<=n;i++){const h=i/n*tau*t9;P.push([.0355*sin(h),y0+(y1-y0)*i/n,.0355*cos(h)])}M.strand(P,P.map(()=>.0042),0xd99a34,0,5)}
  M.lathe(0,HAMPE,0,[[.030,-.04],[.050,-.02],[.058,.01],[.046,.04],[.026,.06]],or,0,20);M.ball(0,HAMPE+.095,0,.050,.044,.050,or,0,16);M.lathe(0,HAMPE+.12,0,[[.024,0],[.030,.015],[.022,.04]],or,0,16);M.at(0,HAMPE+.14,0,PI/4,()=>M.lathe(0,0,0,[[.012,0],[.034,.03],[.062,.12],[.046,.21],[0,.34]],0xffd27a,0,4))
  for(const f of [-1,1])M.strand([...Array(9)].map((_,i)=>{const a=i/8*4.3;return [f*(.030+.052*sin(a)*(1-i*.035)),HAMPE+.13+.050*(1-cos(a))*(1-i*.04),0]}),[...Array(9)].map((_,i)=>.013*(1-i*.07)),or,0,7)
  for(const [x,z,l] of [[-.05,-.030,.62],[-.045,.034,.78]]){
   const y=BAS+HAUT+.12,n=Math.round(l*92),C=u=>[x-.10*sin(u*2.6),y-l*u,z*(1+.7*u)],[ex,ey,ez]=C(1);for(const f of [0,PI]){const P=[];for(let i=0;i<=n;i++){const [px,py,pz]=C(i/n),h=f+i/n*tau*l/.078;P.push([px+.0054*cos(h),py,pz+.0054*sin(h)])}M.strand(P,P.map(()=>.0060),0xe5ac3e,0,5)}
   M.lathe(ex,ey,ez,[[.007,.012],[.016,.004],[.0205,-.012],[.017,-.026],[.0115,-.032],[.0150,-.038]],0xf0b848,0,12);M.lathe(ex,ey,ez,[[.0118,-.033],[.018,-.070],[.0185,-.132]],0x8a5a1c,0,9);for(let i=0;i<11;i++){const h=i/11*tau,c=cos(h),q=sin(h),k=.004*sin(i*7.1);M.strand([[ex+.0125*c,ey-.034,ez+.0125*q],[ex+.0205*c,ey-.066,ez+.0205*q],[ex+.0225*c,ey-.138+k,ez+.0225*q]],[.0044,.0056,.0050],i%2?0xe5ac3e:0xd39a30,0,4)}}
  return M}
 const u19=B19.u={uToile:{value:null},uFilets:{value:null},uFil:{value:LONG},uSens:{value:new T.Vector2(1,0)},uChute:{value:1},uVent:{value:0},uGonfle:{value:0},uClaque:{value:-1},uHeure:{value:0},uLacs:{value:-1},uOr:{value:new T.Color(0xffcb53)},uPerce:{value:.5},uLueur:{value:.03}}
 const DRAP=`attribute vec4 lien;uniform float uFil,uChute,uVent,uGonfle,uClaque,uHeure,uLacs;uniform vec2 uSens;varying vec2 vOu;varying float vLien;
  const float L19=${LONG.toFixed(3)},H19=${HAUT.toFixed(3)},R19=${RAYON.toFixed(4)},E19=${EPAIS.toFixed(4)};
  float rayon19(float a){return sqrt(R19*R19+a*E19*.31831);}
  vec3 drap19(vec2 q){float a=q.x*L19,m=min(a,uFil),r=rayon19(m),th=6.28319/E19*(r-rayon19(uFil)),y=q.y*H19;vec2 d=uSens,n=vec2(-d.y,d.x),p=r*(-n*cos(th)+d*sin(th));float b=a-m;
   if(b>0.){float w=b/L19,A=uVent*pow(w,.85),o=uHeure;
    // Elle vole : des ondes qui filent vers le bout, un ventre, et le fouet quand elle claque.
    float z=A*(.215*sin(4.5*b-o*5.2+.9*y)+.085*sin(9.3*b-o*8.6-1.8*y+.7)+.022*sin(17.*b-o*13.+3.3*y))+uGonfle*b*(1.-.50*w)*sin(2.5*q.y+.3)*.34,yy=y-.05*w*w-A*.05*sin(4.5*b-o*5.2+1.2),x=b*(1.-.080*uVent*w-.05*uGonfle);
    if(uClaque>=0.){float c=uClaque,g=(b-7.6*c)/.30;z+=.36*exp(-g*g-c*1.4)*(.75+.25*cos(3.*y));z+=.17*exp(-c*2.3)*w*w*sin(c*30.-b*5.5+1.4*y);yy+=.05*exp(-c*2.6)*w*sin(c*24.-b*4.);}
    // Elle pend. Tout tombe du coin d'en haut : chaque fil garde sa distance à ce coin, l'éventail se referme et l'étoffe de trop fait des plis qui en rayonnent. Le long du bois, rien ne bouge ; le bas quitte la hampe à plat, puis s'arrondit.
    if(uChute>0.){float t9=(1.-q.y)*H19,ro=length(vec2(b,t9)),al=atan(b,t9+1e-4),r9=smoothstep(0.,.42,al),k=uChute,ph=al*9.2+ro*1.5+.35*sin(ro*3.7+al*2.+o*.5),be=al*(.235+.012*sin(o*.9))+.030*sin(ph+1.5)*r9;
     z=mix(z,ro*r9*(.098*sin(ph)+.026*sin(ph*2.2+1.+ro*2.))+.020*sin(o*1.1+ro)*w,k);yy=mix(yy,H19-ro*cos(be),k);x=mix(x,ro*sin(be),k);}
    p+=d*x+n*z;y=yy;}
   return vec3(p.x,y,p.y);}
  vec3 lacs19(out vec3 nn){float r=rayon19(L19)+lien.y,f=lien.x,t=max(0.,uLacs),k=floor(lien.w)-1.5;vec2 e=vec2(cos(f),sin(f));r*=(1.+t*(2.0+k))*(1.-smoothstep(.16,.34,t));vec2 n=vec2(-uSens.y,uSens.x);vec3 p=vec3(e*r,lien.z).xzy;p.y+=t*(.7+.5*k)-6.5*t*t+.22*t*sin(f*2.+t*20.);p.xz-=n*(2.2*t);p.xz-=uSens*(.9*t*(1.+.5*k));
   nn=vec3(e.x*position.x-e.y*position.y,position.z,e.y*position.x+e.x*position.y);return p;}
  vec3 place19(out vec3 nn){vOu=position.xy;vLien=lien.w;if(lien.w>.5)return lacs19(nn);const float h=.004;vec2 q=position.xy;vec3 dx=drap19(q+vec2(h,0.))-drap19(q-vec2(h,0.)),dy=drap19(q+vec2(0.,h))-drap19(q-vec2(0.,h));nn=normalize(cross(dx,dy)+1e-7);return drap19(q);}`
 const COUPE=`varying vec2 vOu;varying float vLien;float bord19=0.;
  float net19(){if(vLien>.5)return 1.;float fin=${LONG.toFixed(3)}-${QUEUE.toFixed(3)}*(1.-abs(2.*vOu.y-1.));bord19=(fin-vOu.x*${LONG.toFixed(3)})*.87;return bord19;}`
 const matiere=()=>{
  const m=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:20,side:T.DoubleSide});m.alphaToCoverage=true;m.customProgramCacheKey=()=>'banniere19'
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,u19)
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+DRAP).replace('#include <beginnormal_vertex>','vec3 objectNormal;vec3 lieu19=place19(objectNormal);').replace('#include <begin_vertex>','vec3 transformed=lieu19;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>\n${COUPE}
    uniform sampler2D uToile,uFilets;uniform vec3 uOr;uniform float uPerce,uLueur;float orF=0.,ombreF=0.,reliefF=0.,franF=0.,alpha19=1.;
    float hB(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
    float nB(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hB(i),hB(i+vec2(1,0)),f.x),mix(hB(i+vec2(0,1)),hB(i+vec2(1,1)),f.x),f.y);}`)
    .replace('#include <color_fragment>',`#include <color_fragment>
    {float d=net19(),e=max(fwidth(d),1e-4);if(vLien<.5){alpha19=clamp(d/e+.5,0.,1.);vec2 q=vec2(1.-vOu.x,vOu.y);vec4 k=texture2D(uToile,q),f=texture2D(uFilets,q);orF=f.r;reliefF=f.b;vec2 fil=vOu*vec2(${LONG.toFixed(3)},${HAUT.toFixed(3)});
      // La frange : des fils serrés, au-delà du galon.
      franF=smoothstep(.052,.046,d);float s=vOu.y*${HAUT.toFixed(3)}/.0105,pas=fwidth(s),brin=.5+.5*sin(s*6.28319+1.5*sin(floor(s)*7.));if(franF>.5){alpha19*=mix(smoothstep(.10,.42,brin+(.03-d)*3.),.8,clamp(pas*1.4-.5,0.,1.));k.rgb=uOr*(.50+.55*brin)*(.72+6.*d);orF=.8;reliefF=brin;}
      if(alpha19<.02)discard;float pas2=length(fwidth(fil)),loupe=clamp(1.5-pas2*420.,0.,1.),trame=.5+.5*sin(fil.x*2300.)*sin(fil.y*2300.);diffuseColor.rgb=k.rgb*(1.-.14*loupe*trame*(1.-orF))*(.95+.10*nB(fil*7.));}
     else{orF=.8;diffuseColor.rgb=uOr*mix(.92,.30,min(1.,fract(vLien)*2.));}}`)
    .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
    if(vLien<.5){vec2 q=vOu*vec2(${LONG.toFixed(3)},${HAUT.toFixed(3)});float pas=length(fwidth(q)),h=reliefF*.0042*orF+.00035*nB(q*34.)*(1.-orF)+.0004*nB(q*vec2(330.,210.))*clamp(1.5-pas*380.,0.,1.);vec3 px=dFdx(-vViewPosition),py=dFdy(-vViewPosition),r1=cross(py,normal),r2=cross(normal,px);float det=dot(px,r1);vec2 dh=vec2(dFdx(h),dFdy(h));normal=normalize(abs(det)*normal-sign(det)*(dh.x*r1+dh.y*r2));}`)
    .replace('#include <specularmap_fragment>','float specularStrength=.07+.55*orF*orF;')
    .replace('#include <lights_fragment_end>',`#include <lights_fragment_end>
    #if NUM_DIR_LIGHTS > 0
    for(int i=0;i<NUM_DIR_LIGHTS;i++){float dos=max(0.,-dot(normal,directionalLights[i].direction));reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[i].color*dos*uPerce*(1.-.72*orF)*(1.-.4*vLien);}
    #endif`)
    .replace('#include <opaque_fragment>',`{float nv=clamp(abs(dot(normal,normalize(vViewPosition))),0.,1.);vec3 li=(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)/max(diffuseColor.rgb,vec3(.02));outgoingLight*=mix(1.,.40+.66*nv,1.-.35*orF);outgoingLight+=mix(diffuseColor.rgb,vec3(1.),.24)*li*pow(1.-nv,2.6)*.55*(1.-orF)+diffuseColor.rgb*uLueur;}
    #include <opaque_fragment>\ngl_FragColor.a=alpha19;`)}
  return m}
 const sombre=()=>{const d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});d.customProgramCacheKey=()=>'banniere19-ombre';d.onBeforeCompile=s=>{Object.assign(s.uniforms,u19);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+DRAP).replace('#include <begin_vertex>','vec3 sans19;vec3 transformed=place19(sans19);');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+COUPE).replace('void main() {','void main() {\nif(net19()<0.)discard;')};return d}
 const nappe=()=>{
  const NX=120,NY=20,P=[],K=[],I=[];for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){P.push(i/NX,j/NY,0);K.push(0,0,0,0);if(i<NX&&j<NY){const q=j*(NX+1)+i;I.push(q,q+1,q+NX+1,q+1,q+NX+2,q+NX+1)}}
  const RT=.112,CORDE=[],ROND=[],JUPE=[];for(let j=0;j<=12;j++){const h=j/12*tau,c=cos(h),q=sin(h),r=.50*abs(c)+sqrt(.3844-.25*q*q),n=atan2(r*q,abs(c)<.02?0:r*c-.50*Math.sign(c));CORDE.push([r,h,n,.47*(1-abs(c))**1.5]);ROND.push([1,h,h,0])}
  for(let i=0;i<11;i++)for(const [e,r,n,o] of [[-1,.82,-1.15,.45],[-.38,1,-.35,0],[.38,1,.35,0],[1,.82,1.15,.45]]){const h=(i+.5+e/2)/11*tau;JUPE.push([r,h,(i+.5)/11*tau+n,o,sin(i*7.1)])}
  const cordon=(n,S9,id,ou,R9,tours=0,dent=0)=>{const de=P.length/3,m=S9.length-1;for(let i=0;i<=n;i++){const u=i/n,[f,o,y,k=1]=ou(u),A=ou(min(1,u+.004)),B9=ou(max(0,u-.004)),dt=(A[0]-B9[0])*RT,dy=A[2]-B9[2],L=hypot(dt,dy)||1,tx=dt/L,ty=dy/L,tord=tours*u*tau,file=tours*tau*R9*k/(abs(L)/(min(1,u+.004)-max(0,u-.004)))
    for(let j=0;j<=m;j++){const [r,h,nn,ao,d=0]=S9[j],a9=h+tord,b9=nn+tord,c=R9*k*r*cos(a9),q=R9*k*r*sin(a9),av=S9[(j-1+m)%m],ap=S9[(j+1)%m],al=tours?clamp((ap[0]-av[0])/(2*tau/m)*file,-1.2,1.2)*cos(nn-h):0,l=1/hypot(1,al)
     P.push(cos(b9)*l,(tx*al-ty*sin(b9))*l,(ty*al+tx*sin(b9))*l);K.push(f-ty*q/RT,o+c,y+tx*q+dent*d*u*u,id+ao);if(i<n&&j<m){const q9=de+i*(m+1)+j;I.push(q9,q9+1,q9+m+1,q9+1,q9+m+2,q9+m+1)}}}}
  ;[.20,.79].forEach((v,c)=>{const y=v*HAUT,id=c+1
   for(const e of [-1,1])cordon(62,CORDE,id,u=>[-PI/2+u*tau,.0135+.0026*sin(2*u*tau+c+e),y+e*.0142+.0075*sin(u*tau+.4+c*1.3)+.0022*sin(3*u*tau+e*1.1)],.0118,8)
   cordon(34,CORDE,id,u=>{const h=u*2.2*tau+.6;return [-PI/2+.30*(u-.5),.0120+.0225*cos(h),y+.0350*sin(h)]},.0098,5)
   for(const f of [-1,1]){const l=.165+.035*f,q=u=>[-PI/2+f*(.05+.27*(1-(1-u)**2.6)),.018+.012*sin(PI*u),y-.026-l*(.35*u+.65*u*u)],[ef,eo,ey]=q(1);cordon(16,CORDE,id,q,.0084,3)
    cordon(8,ROND,id,u=>[ef,eo,ey+.006-.040*u,[.7,1.25,1.72,1.95,1.95,1.72,1.35,1.12,1.25][Math.round(u*8)]],.0100);cordon(5,JUPE,id,u=>[ef,eo,ey-.032-.074*u,[1.18,1.62,1.92,2.08,2.14,2.12][Math.round(u*5)]],.0102,0,.007)}})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('lien',new T.Float32BufferAttribute(K,4));g.setIndex(I);return g}
 const NAPPE=120*20*6
 const PM=640,W19=LONG*PM,H19=Math.round(HAUT*PM),capeDe=p=>(p===a?myLook():p.look)?.cape||(p===a?'azur':''),blasonDe=p=>(p===a?myLook():p.look)?.blason||'croix'
 function* peindre(C,F,k,camp,art){
  const w=wares.cape.items[k]||{main:camp,hem:gold},B=w.bord||bordures[k]||bordures.azur,G=galons[B.g]||galons.entrelacs,second=w.second??w.main,pale=luisance9(w.main)>.6,fil=B.fil??w.hem??gold,drapU=pale?fondre(w.main,0x9a8c80,.30):w.main,H=H19,W=W19,q=QUEUE*PM,xe=W*.545,ye=H/2
  const encres={fil,clair:fondre(fil,0xffffff,.55),ombre:fondre(B.fond??w.main,0x120a10,.68),fond:B.fond??fondre(w.main,pale?0x3a2a20:0x080a18,pale?.62:.5),joyau:second!==w.main?second:fondre(w.main,0xffffff,.3),bord:fondre(fil,0x5a3410,.12)},dor=new Set(['fil','clair','bord'])
  const deux=f=>{f(C,(e,h=.3)=>{C.fillStyle=C.strokeStyle=pleine(encres[e]??e)});F.save();F.scale(.5,.5);f(F,(e,h=.3)=>{F.fillStyle=F.strokeStyle=`rgb(${dor.has(e)?235:0},0,${Math.round(h*255)})`});F.restore()}
  const contour=g=>{g.beginPath();g.moveTo(W,0);g.lineTo(0,0);g.lineTo(q,ye);g.lineTo(0,H);g.lineTo(W,H);g.closePath()}
  for(const g of [C,F]){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  deux((g,d)=>{d(drapU);g.fillRect(0,0,W,H)});yield
  if(second!==w.main)deux((g,d)=>{const m=w.motif;d(luisance9(second)>.72?fondre(second,0x9a8c80,.22):second,.34);if(m==='parti')g.fillRect(0,ye,W,ye);else if(m==='raies')for(const i of [0,2,4])g.fillRect(0,H*(i+.5)/5.5,W,H/5.5);else if(m==='damier'){const n=H/4;for(let i=0;i*n<W;i++)for(let j=0;j<4;j++)if((i+j)%2)g.fillRect(W-(i+1)*n,j*n,n,n)}
   else if(m==='pointe'){for(const [x0,x1] of [[W*.02,W*.16],[W*.20,W*.23],[W*.86,W*1.3]]){g.beginPath();g.moveTo(x0,0);g.lineTo(x0+W*.16,ye);g.lineTo(x0,H);g.lineTo(x1,H);g.lineTo(x1+W*.16,ye);g.lineTo(x1,0);g.fill()}}
   else if(m==='rayons'){for(let i=0;i<16;i++){const a9=i*tau/16,b9=a9+PI/16;g.beginPath();g.moveTo(xe,ye);g.lineTo(xe+cos(a9)*2*W,ye+sin(a9)*2*W);g.lineTo(xe+cos(b9)*2*W,ye+sin(b9)*2*W);g.fill()}}
   else if(m==='losange'){const n=H/5;g.save();g.translate(W,0);for(let i=0;i<14;i++)for(let j=0;j<=5;j++){g.beginPath();g.moveTo(-i*n-n/2,j*n);g.lineTo(-i*n,j*n-n/2);g.lineTo(-i*n+n/2,j*n);g.lineTo(-i*n,j*n+n/2);g.fill()}g.restore()}
   else if(m==='semis'){for(let i=0;i<13;i++)for(let j=0;j<7;j++){const x=W-40-i*102-(j%2)*51,y=36+j*(H-72)/6;if(hypot(x-xe,y-ye)>330){etoile9(g,x,y,17,7,5);g.fill()}}}
   else g.fillRect(0,ye,W,ye)});yield
  deux((g,d)=>{const n=84;d(fondre(w.main,pale?0x5a4a3a:0xffffff,pale?.10:.13),.62);if(g===C)g.globalAlpha=.55;for(let i=0;i*n<W+n;i++)for(let j=0;j*n<H+n;j++)for(const o of [0,.5]){const x=(i+o)*n,y=(j+o)*n;for(let e=0;e<4;e++){g.save();g.translate(x,y);g.rotate(e*PI/2);g.beginPath();g.ellipse(0,-n*.20,n*.075,n*.15,0,0,tau);g.fill();g.restore()}g.beginPath();g.arc(x,y,n*.045,0,tau);g.fill()}g.globalAlpha=1});yield
  const e=.074*PM,bande=(x0,y0,x1,y1,dedans=0)=>deux((g,d)=>{const l=hypot(x1-x0,y1-y0),n=max(1,Math.round(l/(G.pas*e*.42)));g.save();contour(g);g.clip();g.translate(x0,y0);g.rotate(atan2(y1-y0,x1-x0));if(dedans){d(drapU);g.fillRect(-e,-2,l+2*e,dedans+4);g.translate(0,dedans)}d('fond',.12);g.fillRect(-e,-2,l+2*e,e+2);for(let i=-1;i<=n;i++){g.save();g.translate((i+.5)*l/n,e*.5);g.scale(l/n/G.pas,e*.40);G.trace(g,d);g.restore()}
   d('bord',.75);g.fillRect(-e,0,l+2*e,e*.09);g.fillRect(-e,e*.91,l+2*e,e*.09);d('clair',1);g.fillRect(-e,e*.03,l+2*e,2);g.fillRect(-e,e*.94,l+2*e,2);d('fil',.7);g.fillRect(-e,e*1.12,l+2*e,3);g.restore()})
  bande(W,H,0,H);yield;bande(0,0,W,0);yield;{const f=.050*PM;bande(q,ye,0,0,f);bande(0,H,q,ye,f);yield;deux((g,d)=>{const x=q+f*1.15+e*.55;d('fond',.12);g.beginPath();g.moveTo(x-e*1.05,ye);g.lineTo(x,ye-e*.95);g.lineTo(x+e*1.05,ye);g.lineTo(x,ye+e*.95);g.fill();d('fil',.9);g.beginPath();g.moveTo(x-e*.8,ye);g.lineTo(x,ye-e*.72);g.lineTo(x+e*.8,ye);g.lineTo(x,ye+e*.72);g.fill();d('joyau',.95);g.beginPath();g.moveTo(x-e*.5,ye);g.lineTo(x,ye-e*.45);g.lineTo(x+e*.5,ye);g.lineTo(x,ye+e*.45);g.fill();perle9(g,d,x,ye,e*.16)})}yield;bande(W,0,W,H);yield
  deux((g,d)=>{for(const [x,y] of [[W-e*.5,e*.5],[W-e*.5,H-e*.5]]){d('fond',.12);g.fillRect(x-e*.5,y-e*.5,e,e);d('fil',.9);g.save();g.translate(x,y);g.rotate(PI/4);g.fillRect(-e*.27,-e*.27,e*.54,e*.54);g.restore();perle9(g,d,x,y,e*.15)}});yield
  const R0=.455*PM,m0=.352*PM
  deux((g,d)=>{if(g===C){d(encres.ombre);g.globalAlpha=.20;g.beginPath();g.arc(xe,ye+5,R0+26,0,tau);g.fill();g.globalAlpha=1}d('fond',.10);if(g===C)g.globalAlpha=.42;g.beginPath();g.arc(xe,ye,R0-26,0,tau);g.fill();g.globalAlpha=1;for(const [r,l] of [[R0-26,5],[R0+27,4]]){d('ombre',.2);g.lineWidth=l+5;g.beginPath();g.arc(xe,ye+2,r,0,tau);g.stroke();d('fil',.85);g.lineWidth=l;g.beginPath();g.arc(xe,ye,r,0,tau);g.stroke()}});yield
  deux((g,d)=>{const n=28;for(const f of [-1,1])for(let i=0;i<n/2;i++){const a9=PI/2+f*(.17+i*(PI-.30)/(n/2)),x=xe+R0*cos(a9),y=ye+R0*sin(a9);for(const s of [-1,1]){g.save();g.translate(x,y);g.rotate(a9+f*PI/2+s*f*.50);for(const [en,kk,h] of [['ombre',1.22,.3],['fil',1,.8],['clair',.42,1]]){d(en,h);g.beginPath();g.moveTo(-4,0);g.quadraticCurveTo(18*kk,-15*kk,47*kk,0);g.quadraticCurveTo(18*kk,15*kk,-4,0);g.fill()}g.restore()}perle9(g,d,xe+(R0+s9(i))*cos(a9+f*.05),ye+(R0+s9(i))*sin(a9+f*.05),4.6)}
   perle9(g,d,xe,ye+R0,11);perle9(g,d,xe,ye-R0,9)});yield
  const im=art.dessin?yield* armorial12.broder(art,Math.round(m0*2*armorial12.marge),{drap:B.fond??w.main}):null
  if(im){const c=m0*2*armorial12.marge;C.save();C.shadowColor='rgba(0,0,0,.55)';C.shadowBlur=16;C.shadowOffsetY=6;C.drawImage(im,xe-c/2,ye-c/2,c,c);C.restore();yield;const t9=document.createElement('canvas');t9.width=t9.height=Math.round(c/2);const g=t9.getContext('2d');g.drawImage(im,0,0,t9.width,t9.height);g.globalCompositeOperation='source-in';g.fillStyle='rgb(48,0,215)';g.fillRect(0,0,t9.width,t9.height);F.drawImage(t9,(xe-c/2)/2,(ye-c/2)/2)}
 }
 const s9=i=>i%2?17:-17
 const tiroirs=new Map(),toile=(w,h,couleur)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=new T.CanvasTexture(c);q.anisotropy=8;if(couleur)q.colorSpace=T.SRGBColorSpace;return [c,q]}
 const avancer=p=>{const cle=p===a?'a':'b',o=tiroirs.get(cle)??tiroirs.set(cle,{C:toile(W19,H19,true),F:toile(W19/2,Math.round(H19/2))}).get(cle),k=capeDe(p),n=blasonDe(p),nom=k+'|'+n+'|'+(blasons[n]?.art.clef||'')+'|'+(k?'':p.team);if(o.nom===nom)return false
  if(o.cours!==nom){o.cours=nom;o.g=peindre(o.C[0].getContext('2d'),o.F[0].getContext('2d'),k,p.team,(blasons[n]||blasons.croix).art)}
  if(o.g.next().done){o.nom=nom;o.g=null;for(const q of [o.C[1],o.F[1]]){q.needsUpdate=true;R.initTexture?.(q)}}return true}
 S19.appret.banniere=avancer
 const habiller=p=>{while(avancer(p));const o=tiroirs.get(p===a?'a':'b'),k=capeDe(p),w=wares.cape.items[k]||{main:p.team,hem:gold};u19.uToile.value=o.C[1];u19.uFilets.value=o.F[1];u19.uOr.value.setHex((w.bord||bordures[k])?.fil??w.hem??gold);u19.uOr.value.lerp(new T.Color(0xffc850),.25)
  const c=h=>new T.Color(h),f=fan19;f.uUn.value.copy(c(w.main));f.uDeux.value.copy(c(w.second??w.hem??gold));f.uTrois.value.copy(c(w.hem??gold));for(const q of [f.uUn,f.uDeux])if(max(q.value.r,q.value.g,q.value.b)<.12)q.value.lerp(c(0xffffff),.08).multiplyScalar(1.6)}
 const fan19=B19.fanions={uUn:{value:new T.Color(1,1,1)},uDeux:{value:new T.Color(1,1,1)},uTrois:{value:new T.Color(1,1,1)},uHeure:u19.uHeure,uLeve:{value:0},uVers:{value:new T.Vector2(1,0)}}
 const fanionner=()=>{
  const {rang,haut,estPassage}=tribunes.outils,r=dice(319),lieu=[],humeur=[],P=[],K=[],I=[],PAS=tribunes.pas,portail=i=>i%10===2,loge=i=>i>=16&&i<=18
  for(let j=0;j<2;j++)for(let i=0;i<3;i++){const h=i*tau/3;P.push(.016*cos(h),j,.016*sin(h));K.push(0)}for(let i=0;i<3;i++){const q=(i+1)%3;I.push(i,q,i+3,q,q+3,i+3)}
  const N=7,de=P.length/3;for(let i=0;i<=N;i++)for(const s of [-1,1]){P.push(i/N,s*(1-i/N),0);K.push(1);if(i<N&&s<0){const q=de+i*2;I.push(q,q+1,q+2,q+1,q+3,q+2)}}
  for(let i=12;i<=32;i++){if(portail(i)||loge(i)||estPassage(i))continue;for(let k=0;k<4;k++)for(let n=0;n<5;n++){if(r()<.16)continue;const h=(i-.5+(n+.15+.7*r())/5)*PAS,q=rang(k)+.50+.28*r();lieu.push(q*sin(h),haut(k)+.1,q*cos(h),r());humeur.push(clamp(abs(i-22)/10)*.62+.10*r()+k*.035,1.50+.42*r()+.05*k,r(),.62+.24*r())}}
  const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('genre',new T.Float32BufferAttribute(K,1));g.setIndex(I);g.setAttribute('lieu',new T.InstancedBufferAttribute(new Float32Array(lieu),4));g.setAttribute('humeur',new T.InstancedBufferAttribute(new Float32Array(humeur),4));g.instanceCount=lieu.length/4
  const m=new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide});m.customProgramCacheKey=()=>'fanions19';m.onBeforeCompile=s=>{Object.assign(s.uniforms,fan19)
   s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nattribute float genre;attribute vec4 lieu,humeur;uniform vec3 uUn,uDeux,uTrois;uniform float uHeure,uLeve;uniform vec2 uVers;varying vec3 vTeinte19;
    vec3 fanion19(out vec3 nn){float k=clamp((uLeve-humeur.x)/.30,0.,1.),e=k*k*(3.-2.*k)+.16*sin(k*3.14159)*k,o=uHeure*(3.1+humeur.z)+lieu.w*40.,H=humeur.y,l=humeur.w;vec3 d=vec3(uVers.x,0.,uVers.y),n=vec3(-uVers.y,0.,uVers.x);vec3 p;
     if(genre<.5){p=vec3(position.x,position.y*(H+.34)-.34,position.z);nn=normalize(vec3(position.x,0.,position.z));}else{float b=position.x*l,z=position.x*.095*sin(b*11.-o*3.2)+position.x*position.x*.03*sin(o*1.7);p=vec3(0.,H-.20+position.y*.195-.07*position.x*position.x,0.)+d*b+n*z;nn=n+d*.60*cos(b*11.-o*3.2);nn=normalize(nn);}
     float a=.14*sin(o)+.05*sin(o*2.3);p.xz+=d.xz*a*p.y;p.y+=mix(-1.25,.07*sin(o*2.)*step(.98,k),e);return p*step(.001,k)+lieu.xyz;}`)
    .replace('#include <beginnormal_vertex>','vec3 objectNormal;vec3 lieu19=fanion19(objectNormal);').replace('#include <begin_vertex>','vec3 transformed=lieu19;vTeinte19=genre<.5?vec3(.30,.17,.09):humeur.z<.62?mix(uUn,uTrois,smoothstep(.42,.40,position.x)*step(.24,position.x)):humeur.z<.88?uDeux:mix(uTrois,uUn,step(.5,position.x));')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTeinte19;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=vTeinte19;')}
  const o=new T.Mesh(g,m);o.frustumCulled=false;o.visible=false;o.castShadow=o.receiveShadow=false;return o}
 const mot19=B19.mottes={uChoc:{value:-1},uPied:{value:V()}},MOTTES=150
 const emietter=()=>{
  const r=dice(733),b9=new T.OctahedronGeometry(1,0),g=new T.InstancedBufferGeometry(),E9=[],F9=[];g.setAttribute('position',b9.attributes.position);g.setAttribute('normal',b9.attributes.normal);if(b9.index)g.setIndex(b9.index)
  for(let i=0;i<MOTTES;i++){const h=r()*tau,k=r(),haute=i%3===0,v=haute?.30+1.2*k:1.3+3.0*k;E9.push(v*sin(h),haute?2.6+2.8*r():.9+2.2*r(),v*cos(h),haute?.012+.020*r():.012+.032*r()*r());F9.push(r(),r(),r(),.55+.45*r())}
  g.setAttribute('elan',new T.InstancedBufferAttribute(new Float32Array(E9),4));g.setAttribute('grain',new T.InstancedBufferAttribute(new Float32Array(F9),4));g.instanceCount=MOTTES
  const m=new T.MeshLambertMaterial({color:0xffffff});m.customProgramCacheKey=()=>'mottes19';m.onBeforeCompile=s=>{Object.assign(s.uniforms,mot19)
   s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>\nattribute vec4 elan,grain;uniform float uChoc;uniform vec3 uPied;varying float vGrain;
    mat3 roule19(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}`)
    .replace('#include <beginnormal_vertex>',`float t19=max(0.,uChoc),sol19=(elan.y+sqrt(elan.y*elan.y+19.6*.05))/9.8,vol19=min(t19,sol19),glisse19=.10*(1.-exp(-6.*max(0.,t19-sol19)));mat3 M19=roule19(grain.xyz*6.28+vol19*(grain.zxy*22.-8.));vec3 objectNormal=M19*normal;`)
    .replace('#include <begin_vertex>','vec3 transformed=M19*(position*vec3(1.,.72,.86)*elan.w)*smoothstep(0.,.03,t19)+uPied+vec3(elan.x*(vol19+glisse19)*.86,.05+elan.y*vol19-4.9*vol19*vol19-.045*step(sol19,t19),elan.z*(vol19+glisse19)*.86);vGrain=grain.w;')
   s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying float vGrain;').replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=vec3(.58,.33,.155)*vGrain;')}
  const o=new T.Mesh(g,m);o.frustumCulled=false;o.visible=false;o.castShadow=o.receiveShadow=false;return o}
 coulisses.file.push(()=>{O19=B19.objets={mat:group(world)};O19.mat.visible=false;O19.mat.rotation.order='YXZ';tailler().build(O19.mat)})
 coulisses.file.push(()=>{const m=O19.drap=new T.Mesh(nappe(),matiere());m.position.y=BAS;m.customDepthMaterial=sombre();m.castShadow=true;m.receiveShadow=false;m.frustumCulled=false;m.onBeforeShadow=()=>{m.lacs=m.geometry.drawRange.count;m.geometry.setDrawRange(0,NAPPE)};m.onAfterShadow=()=>m.geometry.setDrawRange(0,m.lacs);O19.mat.add(m)})
 coulisses.file.push(()=>{world.add(O19.fanions=fanionner());world.add(O19.mottes=emietter())})
 {const {mouler,mode,souffle,masse,al}=grenier
  mouler('devide19',1.0,.07,2,x=>{let q=.02;for(let i=0;i<9;i++){souffle(x,q,{a:.05,d:.045,lo:120+14*i,hi:620+130*i,k:.5+.10*i,rude:al(14,22)});q+=.075+.007*i}souffle(x,.0,{a:.6,d:.25,lo:300,hi:1500,k:.5,rude:9})})
  mouler('claque19',1.1,.11,2,x=>{souffle(x,0,{a:.0010,d:.010,lo:500,hi:7500,k:3.4});masse(x,.001,150,62,.040,1.5);souffle(x,.012,{a:.004,d:.05,lo:160,hi:2400,k:1.8});let q=.11;for(let i=0;i<6;i++){souffle(x,q,{a:.012,d:.030,lo:150,hi:al(1100,1900),k:1.25*Math.pow(.72,i)});q+=.105+.012*i}})
  mouler('fanions19',1.4,.05,2,x=>{for(let i=0;i<90;i++){const q=1.15*al(0,1);souffle(x,q,{a:al(.004,.014),d:al(.012,.03),lo:al(350,800),hi:al(1500,3600),k:al(.3,1)*sin(PI*min(1,q/1.15+.08))})}})
  mouler('plante19',.7,.12,2,x=>{masse(x,0,96,38,.10,2.2);mode(x,0,118,.09,1.3);mode(x,0,286,.05,.9);mode(x,.001,640,.022,.6);souffle(x,0,{a:.0006,d:.006,lo:300,hi:3800,k:2.2});souffle(x,.02,{a:.02,d:.10,lo:160,hi:1500,k:1.1})})
  S19.sons.banniere=['devide19','claque19','fanions19','plante19','velours']}
 const commun=[[0,.50,.40,-.50],[1.24,.50,.40,-.50],[1.50,.55,.28,-.50],[2.02,.64,1.03,-.24],[2.26,.66,1.07,-.20],[2.33,.74,.80,-.42],[2.40,.84,.40,-.42],[2.62,.86,.36,-.40],[5.04,.86,.42,-.36]],FIN=[[5.52,.56,.46,-.42],[6.8,.56,.46,-.42]]
 const GESTE={noms:['rx','ry','tx','ty','bas','py'],
  a:[[0,-.56,.10,-.30],[1.24,-.56,.10,-.30],[2.02,-.76,.02,.0],[2.26,-.78,.00,.04],[2.40,-.66,.30,-.34],[2.9,-.60,.16,-.38],[5.04,-.62,.18,-.38],[5.29,-.74,.26,-.16],[5.52,-.64,.20,-.38],[6.8,-.64,.20,-.38]],
  c:[[0,-.04,0,-.36,0,.05,0],[1.24,-.04,0,-.32,0,.05,0],[1.50,-.13,-.05,-.20,0,.15,0],[2.02,.15,-.12,.18,.05,0,.02],[2.26,.19,-.14,.24,.05,0,.03],[2.40,-.30,-.10,-.16,0,.30,0],[2.62,-.27,-.10,-.22,0,.28,0],[3.4,-.10,-.05,-.05,0,.14,0],[4.3,.02,-.05,.02,.05,.04,.01],[5.04,.02,-.05,.03,.05,.04,.01],[5.29,-.07,.26,.02,-.16,.11,0],[5.41,0,-.10,.02,.10,.06,.01],[5.54,.05,-.06,.03,.05,.02,.02],[6.8,.04,-.06,.04,.05,.02,.02]],
  s:[[0,-.08,-.06,.10,.06],[1.44,-.10,-.02,.16,-.04],[2.34,-.18,.18,.20,-.26],[3.9,-.12,-.02,.14,.04]]}
 const HANCHE={...GESTE,b:[...commun,[5.17,.34,.08,-.52],[5.27,-.16,-.06,-.38],[5.40,.40,.10,-.62],...FIN],l:[[0,0,1.50],[1.24,0,1.50],[2.02,-.6,1.40],[2.26,-.6,1.37],[2.40,0,1.55],[5.04,0,1.55],[5.17,1.6,.2],[5.27,2.35,-.36],[5.34,1.5,-.30],[5.42,-.10,.06],[5.52,-.42,1.30],[6.8,-.30,1.32]]}
 const DOS={...GESTE,b:[...commun,[5.17,.68,.66,-.06],[5.27,.52,.86,.10],[5.40,.64,.98,-.12],...FIN],l:[[0,0,1.50],[1.24,0,1.50],[2.02,-.6,1.40],[2.26,-.6,1.37],[2.40,0,1.55],[5.04,0,1.55],[5.07,PI,1.55],[5.17,PI,-.6],[5.27,PI,-1.20],[5.40,PI,.55],[5.52,PI,1.80],[6.8,PI,1.80]]}
 const PRISE={spear:1.12},TOUR={axe:PI/2+.55,hammer:PI/2+.35},v1=V(),v2=V(),HAUTV=V(0,1,0),q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler()
 const porter=(p,S,X)=>{
  const m=O19.mat,grip=mix(GRIP,TENUE,etape(1.30,2.20,X));if(X<Q.plante){p.sword.updateWorldMatrix(true,false);p.sword.getWorldPosition(v1);v2.set(0,0,-1).transformDirection(p.sword.matrixWorld);q1.setFromUnitVectors(HAUTV,v2);q2.setFromAxisAngle(HAUTV,S.h+.10);m.quaternion.copy(q1).multiply(q2);m.position.copy(v1).addScaledVector(v2,-grip);S.ou=[v1.x,v1.z]}
  else{if(!S.la)S.la={x:m.position.x+v2.x*0,z:m.position.z};const x=X-Q.plante,f=.045*Math.exp(-x*5)*cos(x*26)+.010*sin(X*1.7)*etape(3,4,X);e1.set(f*.6,S.h+.10*(1-etape(0,.12,x)),f,'YXZ');m.quaternion.setFromEuler(e1);m.position.set(S.la.x,S.sol-FICHE,S.la.z)}
  if(S.tour&&S.outil)S.outil.rotation.z=S.tour
  m.updateMatrixWorld(true)}
 const SABLE=[.80,.58,.35],jaillir=(x,y,z)=>{if(!A.outils.riche)return;if(fumees.grain){for(let i=0;i<30;i++){const h=i/30*tau+alea(-.08,.08),v=alea(1.5,3.1);fumees.grain(0,x+.10*sin(h),y+.08,z+.10*cos(h),alea(.42,.70),alea(.75,.98),alea(.45,.95),sin(h)*v,alea(.10,.50),cos(h)*v,SABLE,.10)}for(let i=0;i<14;i++){const h=alea(tau),v=alea(.15,.8);fumees.grain(0,x,y+.06,z,alea(.24,.44),alea(.7,.98),alea(.35,.70),sin(h)*v,alea(.9,2.4),cos(h)*v,SABLE,.10)}}
  if(grains.m&&!doux)for(let i=0;i<70;i++){const h=alea(tau),k=alea(.4,2.8);grains.jette(6,x+.05*sin(h),y+.04,z+.05*cos(h),sin(h)*k,alea(.8,4.2),cos(h)*k,alea(.010,.030),alea(.5,1.2),i%3?0xd9a566:0xffdca0)}}
 Object.assign(B19,{LONG,TENUE,FICHE,avancer})
 const film19=film([0,{a:GESTE.a[0].slice(1),b:commun[0].slice(1),l:[0,1.5],c:{rx:-.04,tx:-.36,bas:.05}}],[Q.T,{}])
 S19.jouer('banniere',{T:Q.T,bref:.3,dit:4.86,film:film19,Q,
  debut(p,S){
   S19.ouvrir(p,S);habiller(p);S.geste=p.weapon==='sword'||p.weapon==='sun'?HANCHE:DOS;S.outil=p.weapons?.[p.weapon]||null;if(S.outil)S.outil.visible=false;S.arme0=p.armed;S.prise0=PRISE[p.weapon]||0;S.tour=TOUR[p.weapon]||0;S.corr=[0,0,0]
   u19.uFil.value=LONG;u19.uClaque.value=u19.uLacs.value=-1;fan19.uLeve.value=0;O19.mat.visible=true;O19.drap.visible=true;O19.fanions.visible=O19.mottes.visible=false;const [x,,z]=R9.la(S,1,0);fan19.uVers.value.set(x-S.x,z-S.z)},
  pas(p,S,X,d){
   const m=p.mise9,x=X-Q.claque,bruit=(k,o)=>S19.bruit(S,k,o);tenir(p,S.geste,X)
   if(m&&S.la&&X<Q.lache+.12){const h=p.hands[1].hand.getWorldPosition(v1),y=S.sol-FICHE+TENUE,dx=S.la.x-h.x,dz=S.la.z-h.z,s=sin(S.h),c=cos(S.h),k=1-etape(Q.lache-.04,Q.lache+.12,X),w=min(1,d*22);S.corr[0]=clamp(S.corr[0]+(dx*c-dz*s)*w,-.3,.3);S.corr[1]=clamp(S.corr[1]+(y-h.y)*w,-.3,.3);S.corr[2]=clamp(S.corr[2]+(dx*s+dz*c)*w,-.3,.3);for(let i=0;i<3;i++)m.b[i]+=S.corr[i]*k}
   if(S.outil){S.outil.visible=X>=Q.tire;S.outil.position.z=S.prise0*(1-.25*etape(5.34,5.62,X))}
   if(m&&X>Q.droit){m.b[1]+=.005*sin(X*2.6);m.py+=.004*sin(X*2.6)}
   S.lent=X<Q.tait?1:x<0?.30:mix(mix(.42,.34,etape(0,.25,x)),1,etape(.42,.85,x))
   if(p.cape){const v=X<Q.leve[0]?.08:X<Q.plante?.22*etape(...Q.leve,X):x<0?.10+.5*Math.exp(-(X-Q.plante)*3):.34+.60*Math.exp(-x*1.4);parade.souffler(p,v,-1);p.cime9=[X<Q.plante?.04:x<0?.30*Math.exp(-(X-Q.plante)*4)*cos((X-Q.plante)*13):.34*Math.exp(-x*1.8)*cos(x*7),.06*sin(X*4)]}
   if(p.eyes)p.eyes.visible=X>1.46;if(p.lids)p.oeil11=X<1.46?0:X<Q.plante?1.25*etape(1.46,1.75,X):1+.6*Math.exp(-max(0,X-4.7)*2.2)*etape(4.5,4.7,X)
   tribunes.chut=X<Q.claque?max(.85-.35*etape(1.1,1.5,X),.9*etape(2.05,2.2,X)*(1-etape(Q.plante,Q.plante+.05,X)),etape(Q.tait-.2,Q.tait,X)):0;clameur(X<Q.plante?.10:X<Q.claque?.35:1.5)
   const u=u19,S9=S.lent;S.heure=(S.heure||0)+d*(x<0?1:mix(.55,1,etape(.4,.9,x)));u.uHeure.value=S.heure
   u.uFil.value=LONG*(1-piste([[Q.devide[0],0],[Q.devide[0]+.22,.16],[Q.devide[1]-.10,.94],[Q.devide[1]+.04,1]],X)[0]);u.uLacs.value=X<Q.delie?-1:X-Q.delie;O19.drap.geometry.setDrawRange(0,X>Q.delie+.40?NAPPE:Infinity)
   u.uChute.value=x<0?piste([[Q.devide[0],1],[3.58,1],[Q.claque-.02,.90]],X)[0]:.90*Math.exp(-x*17)*(1-etape(.18,.30,x));u.uVent.value=x<0?.4:.78+.20*Math.exp(-x*1.2)+.08*sin(X*1.9);u.uGonfle.value=x<0?.4:-.30*Math.exp(-x*5)+.12;u.uClaque.value=x<0?-1:x*mix(.46,1,etape(.35,.9,x))
   {const h=x<0?-.10:mix(-.02,.20,etape(.5,1.6,x));u.uSens.value.set(cos(h),sin(h))}
   fan19.uLeve.value=etape(...Q.fanions,X)*1.15+(X>Q.fanions[1]?X-Q.fanions[1]:0);O19.fanions.visible=X>Q.fanions[0]-.02;O19.mottes.visible=!!S.la;mot19.uChoc.value=S.la?mot19.uChoc.value+d*S9:0;if(S.la)mot19.uPied.value.set(S.la.x,S.sol,S.la.z)
   if(grains.m&&!doux){S.po=(S.po||0)+d*16*S9;while(S.po>1){S.po--;const h=alea(tau),r=alea(.5,2.6);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.05,3),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.18),alea(-.1,.1),alea(.010,.022),alea(1.8,3),0xffe2ae)}}
   const sol=S.la||{x:S.x,z:S.z}
   S.une('cuir',.10,()=>{foley(900,380,.5,.05);grenier.voix?.('grince',{g:.7,v:.72})});S.une('air',.04,()=>foley(300,620,1.6,.05));S.une('serre',.86,()=>{foley(1300,520,.18,.10);grenier.voix?.('grince',{g:.9,v:.9})})
   S.une('leve',Q.leve[0]-.10,()=>{bruit('velours',{g:.8,v:.7});foley(260,520,.7,.14)});[1.50,1.74,1.96].forEach((q,i)=>S.une('t'+i,q,()=>parade.son.tambour(.17+.08*i)));S.une('haut',2.02,()=>{S.son9?.taire(.12)})
   S.une('plante',Q.plante-.01,()=>{S.son9?.rendre();bruit('plante19',{g:2.2,v:.9});boum(46,.55,.9);boum(92,.26,.4);rumeur.jouer?.('bois',{gain:.9,vitesse:.62,plat:true});R9.secoue(1.5);onde(sol.x,sol.z,3.4,.8);jaillir(sol.x,S.sol,sol.z);poussiere(sol.x,sol.z,{n:14,v:3.0,taille:.40,force:.40,haut:.5,rayon:.2});})
   S.une('delie',Q.delie,()=>{bruit('claque19',{g:.45,v:1.9});foley(2600,900,.08,.20)});S.une('devide',Q.devide[0]+.02,()=>bruit('devide19',{g:1.7,v:1.12}));S.une('tait',Q.tait,()=>S.son9?.taire(.18))
   S.une('claque',Q.claque-.01,()=>{S.son9?.rendre();bruit('claque19',{g:3.0,v:.92});boum(58,.52,.7);boum(116,.24,.3);foley(2200,320,.42,.40);R9.secoue(1.2);cheer(1.7);tribunes.ola.prete=0;tribunes.lancerOla?.();if(grains.m&&!doux)for(let i=0;i<46;i++){const w=alea(.1,1.9),[qx,,qz]=R9.la(S,w,alea(-.1,.2));grains.jette(i%3?6:4,sol.x+qx-S.x,S.sol+alea(1.6,2.85),sol.z+qz-S.z,(qx-S.x)/w*alea(.6,3.2),alea(-.3,.9),(qz-S.z)/w*alea(.6,3.2),alea(.010,.026),alea(.5,1.4),0xffe6a8)}});[392,523,659,784].forEach((f,i)=>S.une('or'+i,Q.claque+.10+.07*i,()=>{tone(f,f,1.3,'triangle',.045);tone(f*2,f*2,.9,'sine',.022)}))
   S.une('fanions',Q.fanions[0]+.04,()=>{bruit('fanions19',{g:2.2});cheer(1.2)});S.une('bat1',4.60,()=>bruit('velours',{g:.7,v:.8}));S.une('bat2',5.62,()=>bruit('velours',{g:.55,v:.72}));S.une('bat3',6.30,()=>bruit('velours',{g:.45,v:.78}))
   S.une('tire',Q.tire,()=>{rumeur.jouer?.('acier2',{gain:.55,vitesse:1.18,plat:true});foley(5200,1500,.22,.42);tone(1760,1746,.9,'sine',.07);tone(2637,2620,.6,'sine',.04)});S.une('droit',Q.droit-.02,()=>{foley(520,160,.16,.20);boum(74,.16,.3)})
  },
  vue:(()=>{
   const v=R9.vues(
    [Q.main,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[0,.10,1.44,1.05,.50,.50,1.10,27],[.50,.12,1.40,1.12,.50,.50,1.17,27],[Q.main,.20,1.36,1.98,.52,.50,2.16,31]],X);return {de:[s,f,y],a:[as,af,ay],large:.25,f:o}}],
    [Q.terre,(u,X)=>{const [s,f,y,as,ay,o]=piste([[Q.main,1.30,4.75,.24,.26,1.42,43],[2.0,.95,4.20,.22,.30,1.92,47],[Q.terre,.86,4.05,.22,.32,2.02,48]],X);return {de:[s,f,y],a:[as,0,ay],large:.32,f:o}}],
    [Q.pres,(u,X)=>({de:[mix(1.86,1.94,u),mix(1.86,1.96,ease(u)),mix(.25,.31,u)],a:[.84,.42,mix(.42,.48,etape(Q.plante,Q.pres,X))],large:.30,f:38})],
    [Q.claque,(u,X)=>{const [s,f,y,as,ay,o]=piste([[Q.pres,1.62,2.62,1.62,1.00,2.44,36],[3.18,1.72,2.92,1.40,1.06,2.16,39],[Q.claque,1.80,3.05,1.30,1.14,1.94,40]],X);return {de:[s,f,y],a:[as,.42,ay],large:.36,f:o}}],
    [Q.T,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[Q.claque,1.86,2.16,2.20,1.78,.42,2.25,36],[Q.recule[0],1.78,2.36,2.10,1.78,.42,2.25,36],[4.56,1.30,3.86,1.52,1.08,.20,1.92,39],[Q.recule[1],.92,5.42,.98,.70,.10,1.66,41],[Q.T,.70,5.16,.92,.68,.10,1.64,41]],X);return {de:[s,f,y],a:[as,af,ay],large:.30,f:o}}])
   return (p,S,X,U)=>{
    const o=S19.hausser(v(p,S,X,U)),q=R9.cadrer(S,o),x=X-Q.claque;camera.position.set(...q.p);porter(p,S,X)
    const sombre9=X<Q.main?.70:X<Q.plante?mix(.50,.86,etape(...Q.leve,X)):x<0?mix(.52,.86,etape(3.0,Q.tait,X)):0,choc=X<Q.plante?0:Math.exp(-(X-Q.plante)*7);R9.lune(.78*sombre9*(1-choc),x<0?mix(1-.80*sombre9,1.05,choc*.7):mix(1.10,1,etape(.05,.9,x)));u19.uPerce.value=x<0?.95:.70;u19.uLueur.value=x<0?.10*sombre9:.05
    const [ms,mf]=S.la?[.95,-.9]:[.9,-1.3];R9.eclaire(p,S,1,0xffc07a,x<0?mix(5,11,etape(Q.pres-.05,Q.pres+.1,X))*max(.4,sombre9):3*Math.exp(-x*2),X>Q.pres&&x<0?1.9:-.9,X>Q.pres&&x<0?-.9:-1.7,2.7,6.5);R9.eclaire(p,S,0,0xffdcb0,X<Q.main?.16:X<Q.terre?.30:X<Q.pres?.5+1.6*choc*(X>Q.plante?1:0):x<0?.12:.9*etape(.6,1.3,x),X<Q.main?1.30:X<Q.pres&&X>Q.terre?1.6:.6,X<Q.main?.95:X<Q.pres&&X>Q.terre?1.2:1.7,X<Q.main?1.5:X<Q.pres&&X>Q.terre?.7:2.0,X<Q.main?2.4:4.5)
    S.flou19=X<Q.main?1:X<Q.terre?.36:X<Q.pres?1:x<0?.85:mix(.95,.26,etape(.55,1.3,x));S.large19=5.2;const w=O19.mat.position;S.point19=X<Q.main?[w.x,S.sol+mix(1.1,2.1,etape(.4,Q.main,X)),w.z]:X>Q.terre&&X<Q.pres?[w.x,S.sol+.2,w.z]:X>Q.pres&&X<Q.recule[0]?[w.x,S.sol+2.2,w.z]:null;S.rais19=X<Q.main?.8:x<0?.9:1;S.brume19=.14
    return o}
  })(),
  fin(p,S){S19.fermer(p,S);if(S.outil)S.outil.visible=true;if(O19){O19.mat.visible=O19.drap.visible=O19.fanions.visible=O19.mottes.visible=false}}
 },'Tu plantes ta bannière, elle claque au vent, et tes couleurs se lèvent dans les gradins.')
}
//@@ adeux.js
'use strict'
const adeux19={}
if(plateau19.pret){
 const D19=adeux19,S19=plateau19,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,etape,alea,boum,clameur,poussiere,onde,grains}=A.outils,doux=R9.doux
 const Q=D19.Q={T:6.8,leve:.46,siffle:[.76,.95],large:1.26,voix:2.24,epaule:2.36,tait:3.04,elan:3.12,ciel:3.16,passe:3.48,pose:4.02,front:4.26,touche:4.56,tourne:[5.02,5.44]}
 const GENOU=[-.17,-.32,.17,.44],commun={
  b:[[0,.38,-.05,-.47],[.24,.36,-.125,-.50],[Q.leve,.36,-.12,-.49],[.74,.13,.75,-.51],[1.20,.13,.75,-.51],[1.46,.34,.0,-.40],[2.26,.36,-.10,-.38]],
  a:[[0,-.80,.26,.02],[.62,-.80,.26,.02],[1.20,-.62,.20,-.38],[2.26,-.60,.20,-.38]],
  c:[[0,-.26,.04,-.52,0,.40,0],[Q.leve,-.26,.04,-.50,0,.40,0],[.76,-.06,.0,.02,0,.38,0],[1.20,-.05,0,.06,0,.38,0],[1.42,-.08,0,.04,.10,.39,0],[1.58,-.07,.05,.05,.52,.39,0],[1.72,-.07,.05,.05,.52,.39,0],[1.88,-.07,-.05,.04,-.50,.39,0],[1.98,-.08,-.04,.02,-.42,.39,0],[2.18,-.24,0,-.44,0,.40,0]]}
 const DEUX={noms:['rx','ry','tx','ty','bas','py'],s:[[0,...GENOU]],
  b:[...commun.b,[Q.elan,.38,-.06,-.40],[3.48,.60,.18,-.38],[Q.pose,.68,.20,-.42],[4.32,.40,.24,-.56],[Q.touche,.22,.20,-.64],[Q.tourne[0],.22,.20,-.64],[Q.tourne[1],.17,.20,-.60],[Q.T,.17,.20,-.60]],
  a:[...commun.a,[Q.elan,-.60,.20,-.38],[3.50,-.78,.24,-.16],[Q.pose,-.82,.26,-.12],[Q.touche,-.76,.22,-.06],[Q.tourne[0],-.76,.22,-.06],[Q.tourne[1],-.74,.32,-.26],[Q.T,-.74,.32,-.26]],
  c:[...commun.c,[2.40,-.10,0,.06,0,.38,0],[Q.elan,-.02,0,.10,0,.35,0],[3.32,.04,0,.42,0,.34,0],[3.54,.06,0,.40,0,.34,0],[3.86,.02,0,.04,0,.36,0],[4.06,.07,0,-.12,0,.38,0],[4.36,-.34,-.02,-.22,0,.41,0],[Q.touche+.02,-.42,-.02,-.34,0,.42,0],[Q.tourne[0],-.42,-.02,-.34,0,.42,0],[Q.tourne[1],-.13,.10,-.04,-.16,.38,0],[Q.T,-.12,.10,-.02,-.16,.38,0]]}
 const SEUL={noms:DEUX.noms,s:[[0,...GENOU],[3.70,-.14,-.06,.16,.16],[4.40,-.11,.02,.13,.05]],
  b:[...commun.b,[Q.elan,.38,-.06,-.40],[3.60,.42,-.02,-.40],[4.16,.94,.34,-.18],[4.66,.98,.42,-.10],[5.02,.18,.30,-.54],[5.24,.12,.32,-.52],[Q.T,.12,.34,-.51]],
  a:[...commun.a,[3.60,-.60,.20,-.38],[4.16,-.92,.34,-.16],[4.66,-.95,.40,-.10],[5.04,-.74,.22,-.22],[5.46,-.64,.24,-.40],[Q.T,-.64,.24,-.40]],
  c:[...commun.c,[2.40,-.10,0,.14,.40,.38,0],[2.60,-.08,0,.16,.46,.38,0],[2.82,-.07,0,.18,-.40,.38,0],[3.02,-.05,0,.20,.10,.37,0],[3.34,-.02,0,.44,0,.36,0],[3.60,-.04,0,.36,.10,.34,0],[4.16,.10,.10,.24,.30,.03,.02],[4.40,.12,.02,.26,.06,.01,.03],[4.66,.13,-.10,.24,-.26,.0,.03],[5.06,-.40,-.02,-.34,.0,.09,0],[5.18,-.42,-.02,-.36,.0,.09,0],[5.52,.02,-.05,.02,.05,.02,.01],[Q.T,.03,-.05,.03,.05,.02,.01]]}
 const POING={noms:DEUX.noms,s:DEUX.s,
  b:[...commun.b,[Q.elan,.38,-.06,-.40],[3.44,.32,.06,-.66],[Q.pose-.12,.24,.05,-.90],[Q.pose,.24,.05,-.90],[Q.pose+.09,.24,-.09,-.90],[4.26,.17,.08,-.88],[Q.touche,-.04,.14,-.84],[Q.tourne[0],-.04,.14,-.84],[Q.tourne[1],.50,.24,-.66],[Q.T,.50,.24,-.64]],
  a:[...commun.a,[Q.elan,-.60,.20,-.38],[3.50,-.70,.14,-.26],[Q.pose,-.72,.14,-.22],[Q.touche,-.68,.18,-.20],[Q.tourne[0],-.68,.18,-.20],[Q.tourne[1],-.70,.28,-.28],[Q.T,-.70,.28,-.28]],
  c:[...commun.c,[2.40,-.10,0,.06,0,.38,0],[Q.elan,-.02,0,.10,0,.35,0],[3.32,.04,0,.42,0,.34,0],[3.54,.06,0,.40,0,.34,0],[3.86,.0,0,.08,0,.36,0],[4.06,.05,0,-.06,0,.38,0],[4.30,.0,-.02,-.02,0,.39,0],[Q.touche+.02,-.04,-.04,-.24,.04,.40,0],[Q.tourne[0],-.04,-.04,-.24,.04,.40,0],[Q.tourne[1],-.06,.06,-.02,-.12,.38,0],[Q.T,-.05,.06,.0,-.12,.38,0]]}
 D19.gestes={DEUX,SEUL,POING}
 const perche=S=>S.q?.kind==='hibou'&&!!S.q.bete
 const PISTE=22,TAILLE={chien:.125,chat:.095,renard:.108,hibou:.125},K9=96
 {const bras=(u,v,x,y,l)=>{const L9=x*x+y*y,k=clamp((u*x+v*y)/L9);return hypot(u-x*k,v-y*k)/l},rond=(u,v,x,y,a,b)=>hypot((u-x)/a,(v-y)/b)
  const FORME=[(u,v)=>min(rond(u,v,0,.20,.25,.19),rond(u,v,-.12,.29,.13,.12),rond(u,v,.12,.29,.13,.12),rond(u,v,-.30,-.05,.095,.135),rond(u,v,-.115,-.24,.10,.145),rond(u,v,.115,-.24,.10,.145),rond(u,v,.30,-.05,.095,.135)),
   (u,v)=>min(rond(u,v,0,.06,.10,.10),bras(u,v-.05,-.30,-.30,.060),bras(u,v-.05,.0,-.44,.060),bras(u,v-.05,.30,-.30,.060),bras(u,v-.05,.03,.32,.055)),
   (u,v)=>min(rond(u,v,0,.12,.19,.17),bras(u,v-.10,-.29,-.33,.075),bras(u,v-.10,.0,-.48,.080),bras(u,v-.10,.29,-.33,.075),rond(u,v,0,.37,.055,.085))]
  const carte9=new Uint8Array(K9*3*K9).fill(128),creux=(k,i,j)=>{const u=(i+.5)/K9-.5,v=(j+.5)/K9-.5,e=.10*sin(u*41+k)*sin(v*37),f=FORME[k](u,v)+e;return 1-ease((f-.62)/.42)-.34*ease((f-.95)/.25)*(1-ease((f-1.25)/.55))}
  for(let k=0;k<3;k++)coulisses.file.push(()=>{for(let j=2;j<K9-2;j++)for(let i=2;i<K9-2;i++){const h=creux(k,i,j),gx=creux(k,i+1,j)-creux(k,i-1,j),gy=creux(k,i,j+1)-creux(k,i,j-1);carte9[j*K9*3+k*K9+i]=clamp(.5-.25*max(0,h)+.62*(gx*.55-gy*.83),.05,.95)*255+.5}})
  coulisses.file.push(()=>{
   const c=new T.DataTexture(carte9,K9*3,K9,T.RedFormat);c.magFilter=T.LinearFilter;c.minFilter=T.LinearMipmapLinearFilter;c.generateMipmaps=true;c.anisotropy=8;c.unpackAlignment=1;c.needsUpdate=true
   const u=D19.u={uCarte:{value:c},uQui:{value:0},uForce:{value:1}},g=new T.PlaneGeometry(1,1);g.rotateX(-PI/2)
   const m=new T.InstancedMesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-6,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.DstColorFactor,blendDst:T.SrcColorFactor,uniforms:u,
    vertexShader:'uniform float uQui;varying vec2 vOu;void main(){vOu=vec2((uv.x+uQui)/3.,1.-uv.y);gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}',
    fragmentShader:'uniform sampler2D uCarte;uniform float uForce;varying vec2 vOu;void main(){float k=mix(.5,texture2D(uCarte,vOu).r,uForce);gl_FragColor=vec4(k<.5?mix(vec3(k),vec3(.5),vec3(.10,.0,-.06)):vec3(k),1.);}'}),PISTE)
   m.instanceMatrix.setUsage(T.DynamicDrawUsage);m.castShadow=m.receiveShadow=false;m.frustumCulled=false;m.renderOrder=1;m.visible=false;world.add(m);D19.objets={piste:m}})}
 const mP=new T.Matrix4(),qP=new T.Quaternion(),eP=new T.Euler(),pP=V(),sP=V()
 const tracer=(p,S)=>{
  const m=D19.objets?.piste,q=S.q;if(!m)return;m.visible=!!q;if(!q)return;const r=dice(190),k=TAILLE[q.kind]||.165,pas=q.kind==='hibou'?.15:.175;D19.u.uQui.value=q.kind==='hibou'?1:TAILLE[q.kind]?0:2;D19.u.uForce.value=1
  for(let i=0;i<PISTE;i++){const n=i*pas,[x,,z]=R9.la(S,.29-.20*n+.05*n*n+(i%2?1:-1)*k*.50+r(-.008,.008),.67+n);qP.setFromEuler(eP.set(0,S.h+PI-.20+.10*n+r(-.12,.12),0));m.setMatrixAt(i,mP.compose(pP.set(x,level(x,z)+.006,z),qP,sP.setScalar(k*r(.94,1.06))))}m.instanceMatrix.needsUpdate=true}
 const COURSE=13.4,ELAN=5.6,TOMBE=1.36,HAUT=.86,LOIN=1.27,FIN9=[.05,1.12],v1=V(),v2=V(),v3=V(),dragon=q=>typeof estDragon10==='function'&&estDragon10(q.kind),ailee=q=>flyers.includes(q.kind)||dragon(q)
 const vole=X=>piste([[Q.elan,0],[3.36,.40],[3.72,.64],[Q.pose,1]],X)[0]
 const chemin=(S,X)=>{
  const q=S.q,L9=ailee(q);if(X<Q.elan){const u=clamp((X-Q.voix)/(Q.elan-Q.voix)),r=1-u;return L9?[2.0*r*cos(X*2.6)+.12,mix(COURSE+1.5,ELAN,u),1.15+2.3*r**1.2+.10*sin(X*7)*r,1]:[1.1*r**1.4+.12,mix(COURSE,ELAN,u),0,0]}
  if(X<Q.pose&&perche(S)){const w=vole(X),n=S.nid;return [mix(.12,n[0],ease(w)),mix(ELAN,n[1],w),mix(1.15,n[2],ease((w-.46)/.54))+.10*sin(PI*w)-.05*sin(PI*clamp((w-.70)/.30)),1]}
  if(X<Q.pose){const w=vole(X),y=L9?mix(1.15,0,ease((w-.50)/.50))+.06*sin(PI*w):4*HAUT*w*(1-w);return [mix(.12,.03,w),mix(ELAN,TOMBE,w),y,y>.10?1:0]}
  if(perche(S))return [...S.nid,0]
  const k=etape(Q.pose,Q.front+.06,X),t9=etape(...Q.tourne,X);return [mix(.03,FIN9[0],t9),mix(mix(TOMBE,S.pres,k),FIN9[1],t9),0,0]}
 const semis=(P,L,M)=>{const L9=new Map(),n=L?L.length:P.count;for(let j=0;j<n;j++){v1.fromBufferAttribute(P,L?L[j]:j);if(M)v1.applyMatrix4(M);const k=Math.round(v1.x/.034)+','+Math.round(v1.y/.034)+','+Math.round(v1.z/.034),r=v1.lengthSq(),q=L9.get(k);if(!q||r>q[3])L9.set(k,[v1.x,v1.y,v1.z,r])}return [...L9.values()]}
 const peaux=(p,S)=>{
  const B=S.q?.bete,h=p.worn?.heaume?.m;S.peau=null;if(!B?.m?.skeleton||!B.b.tete||!h)return;const g=B.m.geometry.attributes,J=g.skinIndex,W=g.skinWeight,K=B.m.skeleton,os=new Map();B.b.tete.traverse(o=>{const i=K.bones.indexOf(o);if(i>=0)os.set(i,[])})
  for(let i=0;i<g.position.count;i++){let w=0,o=-1;for(let k=0;k<4;k++){const v=W.array[i*4+k];if(v>w){w=v;o=J.array[i*4+k]}}os.get(o)?.push(i)}
  S.peau={heaume:semis(h.geometry.attributes.position),m:h,tete:[...os].filter(([,L])=>L.length).map(([i,L])=>[K.bones[i],semis(g.position,L,K.boneInverses[i])])}}
 const CASE=.045,NC=26,GR=new Float32Array(NC*NC),ecart=S=>{
  const c=cos(S.h),s=sin(S.h),case9=()=>{const dx=v1.x-S.x,dz=v1.z-S.z,i=floor((dx*c-dz*s+NC*CASE/2)/CASE),j=floor((v1.y-S.sol-.28)/CASE);f9=-dx*s-dz*c;return i<0||j<0||i>=NC||j>=NC?-1:j*NC+i};let f9=0,e=9,haut=0;GR.fill(-9);S.peau.m.updateWorldMatrix(true,false);S.q.g.updateMatrixWorld(true)
  for(const q of S.peau.heaume){v1.set(q[0],q[1],q[2]).applyMatrix4(S.peau.m.matrixWorld);const n=case9();if(n>=0)GR[n]=max(GR[n],f9)}
  for(const [o,L] of S.peau.tete)for(const q of L){v1.set(q[0],q[1],q[2]).applyMatrix4(o.matrixWorld);const n=case9();if(o===S.q.bete.b.tete)haut=max(haut,v1.y-S.sol);if(n>=0&&GR[n]>-8)e=min(e,f9-GR[n])}S.crane=haut;return e}
 const approcher=(S,X,d)=>{
  if(!S.peau||X<Q.front-.10||X>Q.tourne[0]+.08)return;const e=S.ecart=ecart(S),k=etape(Q.front+.06,Q.touche+.04,X),P=perche(S),pres=P||S.tendre>.70;if(e>=8){if(pres&&X<Q.touche+.1)S.pres=max(P?.5:.8,S.pres-.30*d);return}
  const v=(mix(.16,-.003,k)-e)*min(1,d*13);S.pres=clamp(S.pres+clamp(v,pres?-1.5*d:0,3.2*d),P?.40:.60,1.7)}
 const NID=X=>piste([[Q.passe,.28,.86,.54],[Q.pose-.10,.24,.93,.52],[Q.pose,.24,.93,.52],[Q.pose+.09,.24,.92,.41],[4.26,.20,.90,.52],[Q.touche,.04,.72,.44],[Q.tourne[0],.04,.72,.44],[Q.tourne[1],.50,.62,.60],[Q.T,.50,.60,.61]],X)
 const nid=(p,S)=>{const h=p.hands[1].hand.getWorldPosition(v3),dx=h.x-S.x,dz=h.z-S.z,c=cos(S.h),s=sin(S.h);return [dx*c-dz*s,-dx*s-dz*c,h.y-S.sol+.055]}
 const poser9=(p,S)=>{const q=S.q,h=p.hands[1].hand.getWorldPosition(v3);q.x=h.x;q.z=h.z;q.y=h.y+.055;q.g.position.set(q.x,q.y,q.z)}
 const DRESSE=.78,dresser=(B,C,k)=>{const P=B.F.pattes,Lz=P[2].A.z-P[0].A.z,o=.70*k;C.tangue+=o;C.haut+=Lz*sin(o)*.92;C.avance+=Lz*(1-cos(o));for(const i of [0,1]){C['p'+i]=max(C['p'+i],k);C['x'+i]=-.008;C['y'+i]=-.145;C['z'+i]=-.100;C['r'+i]=-.95}}
 const habiter=S=>{
  const B=S.q?.bete;if(!B)return;const ici=()=>A.en===S?S.X:9
  if(dragon(S.q))B.geler=()=>{const C=B.but,k=S.tendre||0;if(k<=0)return;dresser(B,C,k);C.cou+=.12*k;C.tete-=.52*k;C.cilG=max(C.cilG,k);C.cilD=max(C.cilD,k);C.ouieG=C.ouieD=-.35*k;C.rire=.8*k;C.bat=.4*k;C.ouvreG=C.ouvreD=.24*k;C.leveG=C.leveD=.10*k}
  else{
   if(!B.oiseau&&S.q.kind!=='chien'){const o0=B.oreille;B.oreille=(...q)=>{o0.apply(B,q);const k=S.tendre||0;if(k>0)for(const n of ['oreilleG','oreilleD'])B.b[n]?.rotateX(.95*k)}}
   B.apres=d=>{
   const G=B.G,X=ici(),k=S.tendre||0;if(!G)return;const met=(n,v,w)=>{G[n]+=(v-G[n])*w}
   if(k>0){for(const [n,v] of B.oiseau?[['yG',1],['yD',1],['hp',-.42],['tp',-.20],['e',.7]]:[['yG',1],['yD',1],['cp',.10],['hp',-.56],['m',S.q.kind==='chien'?.20:.04],['oG',S.q.kind==='chien'?-.45:.1],['oD',S.q.kind==='chien'?-.45:.1],['s',.9],['qo',.6]])met(n,v,k)
    if(!B.oiseau){const P=B.F.pattes,Lz=P[2].A.z-P[0].A.z,o=DRESSE*k,y=Lz*sin(o)*.92,z=Lz*(1-cos(o));G.tp=o;G.ty=y;G.tz=z;for(const i of [0,1]){const l=P[i];Object.assign(B.P9[i],{w:k,c:0,h:0,os:null,x:l.D.x*.9,y:mix(l.D.y,l.A.y+y-.055,k),z:mix(l.D.z,l.A.z+z-.165,k),p:-.55*k})}}}
   if(B.oiseau||X<Q.elan-.02||X>Q.pose+.30)return
   const w=vole(X),b=etape(Q.elan-.02,Q.elan+.07,X)*(1-etape(Q.pose-.05,Q.pose+.03,X)),r=etape(.62,.96,w),h=max(0,X-Q.pose);if(b>0)B.saute9=max(B.saute9,b)
   for(const [n,v] of [['oG',1.1-.5*r],['oD',1.1-.5*r],['qp',-.55],['m',.75],['lg',.8],['s',1],['bp',mix(-.20,.24,r)],['cp',mix(.16,.05,r)],['yG',-.3],['yD',-.3]])met(n,v,b)
   for(let i=0;i<4;i++){const l=B.F.pattes[i],av=i<2,L9=l.l1+l.l2,q=B.P9[i],[y,z,p9]=av?[mix(-.20,-.74,r),mix(-.96,-.62,r),mix(-.35,.10,r)]:[mix(-.34,-.72,r),mix(.92,-.18,r),mix(-1.9,-.5,r)];if(b<=0)continue;Object.assign(q,{w:max(q.w,b),c:1,h:0,os:null,x:l.D.x*(av?.85:1),y:l.A.y+y*L9*.96-(l.C.y-l.D.y)*.4,z:l.A.z+z*L9*.96,p:p9})}
   if(h>0){G.ty=-.050*sin(PI*clamp(h/.20))*(h<.20?1:0);G.tp=-.16*sin(PI*clamp(h/.24))*(h<.24?1:0)}}}}
 const quitter=S=>{const B=S.q?.bete;if(B){delete B.geler;delete B.apres;delete B.oreille}}
 const mener=(p,S,X,d)=>{
  const q=S.q,B=q.bete;if(X<Q.voix){q.g.visible=false;return}approcher(S,X,d);const [s,f,y,air]=chemin(S,X),[s1,f1]=chemin(S,X+.02),[x,,z]=R9.la(S,s,f),t9=etape(...Q.tourne,X),neuf=!S.la;S.la=1;S.tendre=etape(Q.pose+.10,Q.touche-.08,X)*(1-etape(Q.tourne[0]-.04,Q.tourne[0]+.22,X))
  const cap=X<Q.pose-.02?S.h-atan2(s1-s,f1-f):S.h-PI*(1-t9)+t9*S.regard;q.h=cap;q.x=x;q.z=z;q.y=(perche(S)&&X>Q.passe?S.sol:level(x,z))+y;q.pace=0;q.still=0;q.joy=0
  const w=X>Q.elan&&X<Q.pose?vole(X):-1,tangue=w<0?0:ailee(q)?.10*sin(PI*w)-.22*etape(.72,.98,w):.34*cos(PI*Math.pow(w,.9))*etape(0,.06,w)*(1-etape(.92,1,w));q.g.visible=true;q.g.position.set(x,q.y,z);q.g.rotation.order='YXZ';q.g.rotation.set(tangue,cap,ailee(q)&&X<Q.elan?.35*sin(X*2.6+.9)*(1-etape(Q.elan-.36,Q.elan,X)):0)
  if(B){if(neuf){B.x=null;B.reprendre();B.vol=air?1:0}const m=B.veut;m.vol=air&&ailee(q)?1:0;m.assis=X>Q.tourne[1]-.10?1:0;m.couche=m.dodo=0;m.joie=X>Q.pose&&X<Q.front?1:0;B.calme=B.sage=false;B.face=X>Q.pose;B.suite=max(B.suite,.5);B.incline=X>Q.tourne[1]?-.06:0
   if(S.air&&!air&&B.pieds)for(const o of B.pieds){o.x=null;o.u=null}S.air=air
   if(X>Q.tourne[0]+.10)B.vise=oeillade9(B,...camera.position);else{p.head.getWorldPosition(v3);B.vise=oeillade9(B,v3.x,mix(v3.y+.10,B.y+.56*(B.s||1.15),S.tendre),v3.z)}
   S.une('fier',Q.tourne[1]+.26,()=>B.dire(dragon(q)?'admire':({chien:'halete',chat:'penche',renard:'oreilles',hibou:'hulule'})[q.kind]||'regard',1))}
  else q.gait.uGait.value.set((q.step=(q.step||0)+d*(X<Q.elan?34:0)),X<Q.elan?.7:0,ailee(q)?air:.4,0)
  if(!ailee(q)&&X<Q.elan&&(S.foulee=(S.foulee||0)-d)<0){S.foulee=.060;if(fumees.grain&&A.outils.riche)for(let i=0;i<3;i++)fumees.grain(0,x+alea(-.12,.12),q.y+.06,z+alea(-.12,.12),alea(.22,.60),alea(.30,.62),alea(.5,1.1),alea(-.6,.6),alea(.25,1.1),alea(-.6,.6),SABLE,.10)}}
 const SABLE=[.80,.58,.35]
 const VOIX={chien:[[0,()=>[[330,170,.10,'triangle',.10],[640,290,.09,.32]]],[.20,()=>[[350,175,.11,'triangle',.11],[680,300,.10,.34]]]],chat:[[0,()=>[[640,820,.16,'triangle',.06]]],[.15,()=>[[820,470,.30,'triangle',.07]]]],renard:[[0,()=>[[980,1420,.09,'triangle',.06]]],[.13,()=>[[1050,1500,.10,'triangle',.06]]],[.27,()=>[[900,1380,.12,'triangle',.05]]]],hibou:[[0,()=>[[392,372,.22,'sine',.12]]],[.30,()=>[[400,344,.42,'sine',.13]]]],
  dragon:[[0,()=>[[240,330,.26,'triangle',.10],[900,240,.30,.26]]],[.24,()=>[[330,196,.40,'triangle',.09],[420,150,.34,.20]]]]}
 const DIT={loin:['A',.50],joie:['B',1],fier:['A',.55]},vraie=q=>({chien:1,chat:1,renard:1,hibou:1})[q.kind]?q.kind:'dragon'
 const crier=(S,nom,x,v)=>{const q=S.q;S.une('dit'+nom,x,()=>{const d=DIT[nom];S['dit'+nom]=typeof bande18==='object'&&!!bande18.vives.gestes&&(!d||bande18.voix(vraie(q)+d[0],d[1]))});if(S['dit'+nom])return;for(const [t9,f] of VOIX[q.kind]||VOIX.dragon)S.une(nom+t9,x+t9,()=>{for(const n of f())n.length===5?tone(n[0],n[1],n[2],n[3],n[4]*v):foley(n[0],n[1],n[2],n[3]*v)})}
 const siffler=(v=1,h=1)=>{tone(1480*h,2380*h,.17,'sine',.17*v);foley(3200*h,3600*h,.16,.07*v)},siffler2=(v=1,h=1)=>{tone(2300*h,1560*h,.30,'sine',.17*v);foley(3600*h,2900*h,.26,.07*v)}
 {const {mouler,souffle,masse,al}=grenier
  mouler('passe19',1.3,.10,2,x=>{souffle(x,0,{a:.34,d:.22,lo:90,hi:900,k:2.6,rude:7});souffle(x,.12,{a:.26,d:.16,lo:500,hi:2600,k:.8,rude:16});masse(x,.22,74,44,.22,.9)})
  mouler('foulee19',.22,.07,5,x=>{for(const [q,k] of [[0,1],[.052,.72],[.118,.9]]){masse(x,q*al(.92,1.08),al(96,122),52,.020,k);souffle(x,q,{a:.002,d:al(.012,.022),lo:180,hi:al(900,1500),k:1.6*k})}})
  mouler('coule19',.8,.04,2,x=>{souffle(x,0,{a:.10,d:.20,lo:1800,hi:6200,k:1});for(let i=0;i<60;i++)souffle(x,al(0,.6),{a:.001,d:al(.002,.006),lo:al(2400,4200),hi:al(5000,9000),k:al(.2,.9)})})
  S19.sons.compagnon=['passe19','foulee19','coule19','velours']}
 const film19=film([0,{a:commun.a[0].slice(1),b:commun.b[0].slice(1),l:[0,.2],c:{rx:-.26,tx:-.50,bas:.40},s:GENOU}],[Q.T,{}])
 if(typeof coiffe13==='object')coiffe13.pour.add('compagnon')
 S19.jouer('compagnon',{T:Q.T,bref:.3,dit:5.10,film:film19,Q,chemin,vole,ecart,
  debut(p,S){
   S19.ouvrir(p,S);const q=p===a?palOf(a,a.look?.compagnon||'seul'):null;S.q=q&&q.kind!=='seul'?q:null;S.pres=perche(S)?.92:LOIN;S.nid=[.24,.92,.52];S.regard=0;S.corr=[0,0,0];S.ecu0=p.ecu;p.armed=false;p.ecu=true
   if(S.q){S.q.joy=0;S.q.g.visible=false;peaux(p,S);habiter(S)}tracer(p,S)},
  pas(p,S,X,d){
   const m=p.mise9,q=S.q,x=X-Q.passe,bruit=(k,o)=>S19.bruit(S,k,o);tenir(p,!q?SEUL:perche(S)?POING:DEUX,X);if(q)mener(p,S,X,d);if(D19.objets)D19.objets.piste.visible=!!q&&X<Q.epaule
   if(m&&q&&S.crane&&!perche(S)){const k=etape(Q.front,Q.touche,X)*(1-etape(...Q.tourne,X)),n=clamp((1.04-S.crane)/.20,-1,1.6);S.bas9=mix(S.bas9??n,n,min(1,d*6));m.rx-=.15*S.bas9*k;m.bas+=.02*S.bas9*k}
   if(m&&perche(S)&&X>Q.passe-.10){const h=p.hands[1].hand.getWorldPosition(v1),n=NID(X),f=mix(n[1],S.pres,etape(4.26,Q.touche,X)*(1-etape(...Q.tourne,X))),[ox,,oz]=R9.la(S,n[0],f),k=etape(Q.passe-.10,Q.passe+.20,X),dx=ox-h.x,dy=S.sol+n[2]-.055-h.y,dz=oz-h.z,s=sin(S.h),c=cos(S.h),w=min(1,d*11)
    S.corr[0]=clamp(S.corr[0]+(dx*c-dz*s)*w,-.30,.30);S.corr[1]=clamp(S.corr[1]+dy*w,-.34,.34);S.corr[2]=clamp(S.corr[2]+(dx*s+dz*c)*w,-.30,.30);for(let i=0;i<3;i++)m.b[i]+=S.corr[i]*k;S.nid=nid(p,S)}
   if(m&&q?.bete?.b.cou&&X>Q.front&&X<Q.T){const k=etape(Q.front,Q.touche,X),h=p.hands[1].hand.getWorldPosition(v1),n=q.bete.b.cou.getWorldPosition(v2),t9=etape(...Q.tourne,X),[ox,,oz]=R9.la(S,mix(.14,.16,t9),mix(.02,-.14,t9)),dx=n.x+ox-S.x-h.x,dy=n.y+mix(.02,.06,t9)-h.y,dz=n.z+oz-S.z-h.z,s=sin(S.h),c=cos(S.h),w=min(1,d*8);S.corr[0]=clamp(S.corr[0]+(dx*c-dz*s)*w,-.26,.26);S.corr[1]=clamp(S.corr[1]+dy*w,-.30,.30);S.corr[2]=clamp(S.corr[2]+(dx*s+dz*c)*w,-.26,.22);for(let i=0;i<3;i++)m.b[i]+=S.corr[i]*k;if(X<Q.tourne[0])m.b[1]+=.018*sin(X*9)*k}
   if(m&&X>Q.tourne[1]){m.rx+=.010*sin(X*2.4);m.b[1]+=.006*sin(X*2.4)}
   S.lent=X<Q.elan?1:X<Q.pose?mix(1,.34,etape(3.26,3.38,X)*(1-etape(3.68,3.84,X))):1
   if(p.cape){parade.souffler(p,X<Q.large?.05:X<Q.passe?.14+.05*sin(X*1.7):.16+.55*Math.exp(-x*2.2),-1);p.cime9=[X<Q.passe?.05+.04*sin(X*1.9):.30*Math.exp(-x*2.4)*cos(x*8),.05*sin(X*2.6)]}
   if(p.eyes)p.eyes.visible=X>.56;if(p.lids)p.oeil11=X<.56?0:piste([[.56,.2],[.74,1.1],[2.02,.95],[2.18,.30],[Q.voix+.06,.30],[2.42,1.5],[3.1,1.2],[3.34,1.7],[3.95,1.3],[Q.touche-.10,q?.9:1.2],[Q.touche,q?.12:1.1],[Q.tourne[0],q?.12:1.1],[Q.tourne[1]-.08,1.7],[5.95,1.05],[Q.T,1]],X)[0]
   tribunes.chut=X<Q.voix?mix(.78,.97,etape(1.1,1.5,X)):X<Q.passe-.16?max(q?.86:mix(.9,.3,etape(Q.voix,Q.tait,X)),etape(Q.tait-.20,Q.tait-.04,X)*(q||X>Q.tait?1:.3)):X>Q.touche-.2&&X<Q.tourne[0]?.80:0;clameur(X<Q.passe?(q?.08:mix(.08,1.1,etape(2.44,Q.tait,X))):X<Q.front?1.5:X<Q.tourne[0]?(q?.5:1.5):1.35)
   if(grains.m&&!doux){S.po=(S.po||0)+d*14*S.lent;while(S.po>1){S.po--;const h=alea(tau),r=alea(.5,2.8);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.05,2.2),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.16),alea(-.1,.1),alea(.010,.020),alea(1.8,3),0xffe2ae)}
    if(X>Q.leve-.02&&X<1.02){S.coule=(S.coule||0)+d*110*(1-etape(.70,1.02,X));const h=p.hands[1].hand.getWorldPosition(v1);while(S.coule>1){S.coule--;grains.jette(6,h.x+alea(-.035,.035),h.y-.06,h.z+alea(-.035,.035),alea(-.05,.05),alea(-.5,-.1),alea(-.05,.05),alea(.006,.013),alea(.35,.6),S.coule%2?0xd9a566:0xf0c88a)}}}
   S.une('sable',.06,()=>{foley(700,240,.4,.05);foley(260,420,1.4,.05)});S.une('touche',.20,()=>foley(1500,600,.12,.07));S.une('main',Q.leve,()=>{foley(1300,500,.22,.08);bruit('coule19',{g:.9})});S.une('s1',Q.siffle[0],()=>siffler());S.une('s2',Q.siffle[1],()=>siffler2())
   S.une('e1',Q.siffle[0]+.60,()=>siffler(.10,.99));S.une('e2',Q.siffle[1]+.60,()=>siffler2(.10,.99));S.une('vent',1.34,()=>foley(230,460,1.2,.11));S.une('soupir',2.0,()=>foley(620,240,.36,.09));S.une('coeur0',1.88,()=>parade.son.coeur(.16))
   if(q){
    crier(S,'loin',Q.voix,.42);crier(S,'pres',2.64,.95);if(!ailee(q))for(let i=0;i<4;i++)S.une('g'+i,2.30+i*.18,()=>bruit('foulee19',{g:.45+.5*i,v:.96+.03*i}));else for(let i=0;i<3;i++)S.une('g'+i,2.38+i*.24,()=>{foley(210,90,.18,.12+.10*i);bruit('velours',{g:.20+.16*i,v:1.5})})
    S.une('tait',Q.tait-.06,()=>S.son9?.taire(.07));S.une('passe',Q.passe-.14,()=>{S.son9?.rendre();bruit('passe19',{g:4.0,v:.86});boum(48,.60,.9);boum(96,.26,.4);tone(98,147,.8,'sine',.16)})
    S.une('grains',Q.passe-.12,()=>{if(!grains.m||doux||ailee(q))return;for(let i=0;i<54;i++)grains.jette(6,q.x+alea(-.26,.26),q.y+alea(.05,.5),q.z+alea(-.34,.34),alea(-.35,.35),alea(-.2,.7),alea(-.35,.35),alea(.008,.020),alea(.7,1.3),i%2?0xe0ae6c:0xffe0a8)})
    S.une('pose',Q.pose,()=>{const [px,,pz]=R9.la(S,.03,TOMBE);if(!perche(S)){poussiere(px,pz,{n:16,v:2.1,taille:.32,force:.5,haut:.4});onde(px,pz,1.6,.5)}boum(66,.56,.5);boum(132,.24,.2);foley(320,90,.24,.60);foley(1500,420,.12,.26);R9.secoue(.6);cheer(1.6);tribunes.ola.prete=0;tribunes.lancerOla?.()});crier(S,'joie',Q.pose+.12,1.15)
    S.une('oh',Q.touche-.06,()=>rumeur.jouer?.('oh',{gain:.22,vitesse:.94,plat:true}));[[0,392],[.10,523],[.22,659],[.40,784]].forEach(([t9,f],i)=>S.une('doux'+i,Q.touche-.02+t9,()=>{tone(f,f,1.5,'triangle',.052);tone(f*2,f*2,1.0,'sine',.018)}));S.une('coeur',Q.touche+.02,()=>parade.son.coeur(.34))
    S.une('lueurs',Q.touche,()=>{if(!grains.m||doux)return;p.head.localToWorld(v1.set(0,.05,-.44));for(let i=0;i<16;i++){const h=alea(tau),k=alea(.05,.45);grains.jette(i%2?4:6,v1.x+.10*sin(h),v1.y+alea(-.1,.1),v1.z+.10*cos(h),sin(h)*k,alea(.10,.55),cos(h)*k,alea(.012,.026),alea(.7,1.5),0xffe3a4)}})
    S.une('regard',Q.tourne[1]-.10,()=>{tone(294,587,.45,'sine',.08);cheer(1.2)});crier(S,'fier',Q.tourne[1]+.14,1.3)}
   else{
    S.une('vague',2.50,()=>{const [fx,,fz]=R9.la(S,3.4,-6.8),h=atan2(fx,fz);roar.from=h;roar.at=t;roar.value=1.2;tribunes.ola.prete=0;tribunes.lancerOla?.();tribunes.ola.sens=1;tribunes.ola.angle=h-.9})
    ;[[Q.voix,.16,.94],[2.48,.20,1.10],[2.64,.22,.86],[2.76,.24,1.18],[2.85,.26,.98],[2.92,.28,1.06],[2.98,.28,.90]].forEach(([t9,v,h],i)=>{S.une('r'+i,t9,()=>siffler(v,h));S.une('rr'+i,t9+.19,()=>siffler2(v,h))})
    S.une('tait',Q.tait+.10,()=>S.son9?.taire(.10));S.une('passe',Q.passe-.02,()=>{S.son9?.rendre();boum(50,.62,.9);boum(100,.28,.4);foley(1500,300,.4,.34);cheer(1.8);rumeur.jouer?.('hourra',{gain:.6,vitesse:.96,plat:true});R9.secoue(.8);tribunes.ola.prete=0;tribunes.lancerOla?.()});for(let i=0;i<6;i++){S.une('f'+i,Q.passe+.06+i*.13,()=>siffler(.18,.9+.06*i));S.une('ff'+i,Q.passe+.22+i*.13,()=>siffler2(.18,.9+.06*i))}
    S.une('leve',3.72,()=>foley(900,300,.4,.14));S.une('leve2',4.30,()=>cheer(1.5));S.une('poing',5.02,()=>{boum(88,.20,.3);foley(1500,500,.10,.24)});S.une('merci',5.30,()=>cheer(1.3))
    petales19.pluie?.(p,S,X>=Q.ciel?3.0+1.25*(X-Q.ciel):undefined)}
  },
  vue:(()=>{
   const haut=(S,f,y,e)=>[f-2*cos(e),y+2*sin(e)]
   const P=[
    [Q.large,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[0,1.04,1.42,.44,.14,.68,.05,28],[Q.leve,1.00,1.46,.40,.16,.64,.08,28],[.78,.40,1.68,.93,.06,.20,1.02,34],[Q.large,.32,1.62,.98,.04,.20,1.05,34]],X),h=camera.aspect<1?1-etape(Q.leve,.78,X):0;return {de:[s,f,y],a:[as+.17*h,af-.06*h,ay],large:mix(.62,.34,h),f:o}}],
    [Q.epaule,(u,X)=>{const [s,y,ay]=piste([[Q.large,2.5,.40,1.50],[Q.epaule,1.6,.48,1.42]],X);return {de:[s,mix(9.3,8.6,ease(u)),y],a:[-.15,0,ay],large:0,f:33}}],
    [Q.ciel,(u,X,p,S)=>S.q?{de:[mix(1.16,1.04,u),mix(-2.30,-2.10,ease(u)),mix(.98,.86,u)],a:[mix(-.30,-.52,u),9,mix(.92,.74,u)+(ailee(S.q)?mix(.62,.34,u):0)],large:.30,f:mix(26,24,u)}:{de:[mix(-1.30,-.95,ease(u)),mix(-1.45,-1.80,ease(u)),mix(2.50,2.66,u)],a:[mix(3.9,3.35,u),-6.8,mix(3.70,3.82,u)],large:.10,f:mix(34,30,ease(u))}],
    [Q.front,(u,X,p,S)=>{const de=[mix(.16,.30,u),mix(3.56,3.40,u),mix(.27,.33,u)];if(!S.q){const [ay,o]=piste([[Q.ciel,1.10,46],[Q.passe,1.45,50],[4.0,1.62,50],[Q.front,1.58,48]],X);return {de,a:[0,.2,ay],large:.30,f:o}}
     const [e,o,as]=piste([[Q.ciel,.36,48,0],[3.34,1.20,54,.06],[3.46,1.30,56,.07],[3.62,1.16,55,.06],[3.80,.62,52,.03],[Q.pose,.17,46,0],[Q.front,.15,43,0]],X),[f,y]=haut(S,de[1],de[2],e);return {de,a:[as,f,y],large:.30,f:o}}],
    [Q.T,(u,X,p,S)=>{const [s,f,y,as,af,ay,o]=S.q?piste([[Q.front,2.46,1.14,.90,.06,.74,.92,35],[Q.tourne[0],2.38,1.06,.88,.04,.72,.92,34],[Q.tourne[1]+.04,.80,3.36,.84,.30,.40,1.00,41],[Q.T,.60,3.16,.86,.30,.40,.97,39]],X):piste([[Q.front,2.2,4.2,.40,.1,0,1.52,42],[4.9,1.7,4.4,.46,.15,0,1.50,41],[5.44,.95,4.5,.70,.42,0,1.26,38],[Q.T,.70,4.3,.74,.42,0,1.26,38]],X);return {de:[s,f,y],a:[as,af,ay],large:.34,f:o}}]]
   const v=R9.vues(...P)
   return (p,S,X,U)=>{
    if(perche(S)&&X>=Q.pose)poser9(p,S)
    const o=S19.hausser(v(p,S,X,U)),q=R9.cadrer(S,o),x=X-Q.passe;camera.position.set(...q.p);S.regard=clamp(angleDiff(atan2(S.x-q.p[0],S.z-q.p[2]),S.h),-.5,.5)
    const seul=etape(Q.large-.1,Q.large+.3,X)*(1-etape(Q.voix+.10,2.90,X)),tendre=S.q?etape(Q.front-.05,Q.touche,X)*(1-etape(Q.tourne[0]+.05,Q.tourne[1]+.05,X)):0,eclat=x>-.1?Math.exp(-abs(x)*4):0,bas=X<Q.large?.30*(1-seul):0
    const dos9=X>=Q.epaule&&X<Q.ciel;R9.lune(.84*seul+bas+.46*tendre,(1-.66*seul-1.2*bas)*(1-.83*tendre)*(1+.14*eclat)*(dos9?S.q?.74:mix(.62,1.08,etape(2.40,2.95,X)):1))
    if(dos9&&S.q){const [s,f,y]=chemin(S,X);R9.eclaire(p,S,0,0xffe0b0,1.4,s+.5,f-1.2,y+1.5,5)}
    else R9.eclaire(p,S,0,0xffd9a0,X<Q.large?.30:X<Q.front?.25*(1-seul):S.q?mix(.20,.52,tendre):.3,X<Q.front?.8:mix(.9,1.10,tendre),X<Q.front?1.5:mix(2.6,1.85,tendre),X<Q.front?1.4:mix(1.9,.62,tendre),X<Q.front?3:4.5)
    R9.eclaire(p,S,1,0xffb978,X<Q.large?3.4:dos9?.30:1.8+3.6*tendre+2.2*seul,-1.2,-1.5,2.2,6)
    S.flou19=X<Q.large?1:X<Q.epaule?.12:X<Q.ciel?0:X<Q.front?.30:mix(1,.52,S.q?etape(Q.tourne[0],Q.tourne[1]+.2,X):etape(Q.front,Q.front+.4,X));S.large19=5;S.point19=X<Q.leve?R9.la(S,.28,.60,.05):null;S.rais19=X<Q.large?.7:.95;S.brume19=.14
    return o}
  })(),
  fin(p,S){S19.fermer(p,S);p.ecu=S.ecu0;if(D19.objets)D19.objets.piste.visible=false;petales19.pluie?.(p,S);const q=S.q;if(q){quitter(S);q.g.rotation.order='XYZ';q.g.rotation.set(0,q.h,0);if(q.bete){q.bete.incline=0;q.bete.face=false;q.bete.veut.vol=0;q.bete.veut.joie=0}q.y=level(q.x,q.z);q.g.position.y=q.y}}
 },'Tu siffles. Rien. Puis ton compagnon accourt, bondit par-dessus tout, et te retrouve.')
}
//@@ regards-ville.js
'use strict'
const regardsVille17={pas:0.2,x0:-62,z0:17,nx:620,nz:400,ville:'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'}
//@@ regards.js
'use strict'
const regards17={on:true,carte:null,pans:null,glisse:null,court:0}
{
 const O=regards17,D=regardsVille17,BAS=.9,ETAGE=.3
 const lettres='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
 const octets=s=>{const T9=new Uint8Array(128);for(let i=0;i<64;i++)T9[lettres.charCodeAt(i)]=i;const n=s.length,fin=s.endsWith('==')?2:s.endsWith('=')?1:0,B=new Uint8Array(n/4*3-fin);for(let i=0,j=0;i<n;i+=4){const v=T9[s.charCodeAt(i)]<<18|T9[s.charCodeAt(i+1)]<<12|T9[s.charCodeAt(i+2)&127]<<6|T9[s.charCodeAt(i+3)&127];if(j<B.length)B[j++]=v>>16;if(j<B.length)B[j++]=v>>8&255;if(j<B.length)B[j++]=v&255}return B}
 O.lire=()=>{
  const {nx,nz}=D,L=octets(D.ville),C=new Uint8Array(nx*nz);for(let i=0,c=0;i<L.length;){if(L[i])C[c++]=L[i++];else if(L[i+1]<255){c+=L[i+1];i+=2}else{c+=L[i+2]<<8|L[i+3];i+=4}}
  const B=new Uint8Array(nx*nz),vu=new Uint8Array(nx*nz),plein=c=>(C[c]&14)===14;for(let c0=0;c0<C.length;c0++){if(vu[c0]||!C[c0]||!plein(c0))continue;const F=[c0];vu[c0]=1;let x0=1e9,x1=-1,z0=1e9,z1=-1
   for(let i=0;i<F.length;i++){const c=F[i],x=c%nx,z=(c-x)/nx;x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){const X=x+u,Z=z+v,q=Z*nx+X;if(X<0||Z<0||X>=nx||Z>=nz||vu[q]||!plein(q))continue;vu[q]=1;F.push(q)}}
   if(hypot(x1-x0+1,z1-z0+1)*D.pas>=.8)for(const c of F)B[c]=1}
  O.carte=C;O.pans=B}
 const pris=(x,z,y,B)=>{const i=floor((x-D.x0)/D.pas),k=floor((z-D.z0)/D.pas);if(i<0||k<0||i>=D.nx||k>=D.nz)return false;const c=k*D.nx+i;if(!(B?B[c]:O.carte[c]))return false;const h=floor((y-ground(x,z)-BAS)/ETAGE);return h>=0&&h<8&&(O.carte[c]>>h&1)===1}
 const dehors=()=>O.on&&outside&&roam.active&&!roomNow&&!pastime&&!(typeof pecheur==='object'&&pecheur.rentre?.())
 O.panneau=(h,p,want,tx,ty,tz)=>{
  if(!O.carte)O.lire();const u=cos(p),A=toTown(tx,tz),E=toTown(tx+sin(h)*u*want,tz+cos(h)*u*want),y0=a.floor+1.66+.62*high,y1=ty+want*sin(p),n=Math.ceil(want/.13)
  for(let i=4;i<=n;i++){const s=i/n;if(pris(mix(A.x,E.x,s),mix(A.z,E.z,s),mix(y0,y1,s),O.pans))return max(.8,want*s-.24)}
  return 99}
 O.libre=(...q)=>dehors()?O.panneau(...q):99
 {const avant=portee;portee=(h,p,want,tx,ty,tz,n,e)=>{const r=avant(h,p,want,tx,ty,tz,n,e);if(!dehors()){O.pan=false;return r}const q=O.panneau(h,p,want,tx,ty,tz);O.pan=q<r;return min(r,q)}}
 const vises=[[0,1.66,2],[0,2.02,1],[-.34,1.62,1],[.34,1.62,1],[0,1.2,1]]
 O.cache=(h,p,R9)=>{
  if(!O.carte)O.lire();const u=cos(p),ty=a.floor+1.217+.62*high,[X,Z]=cadre(a.x,a.z),E=toTown(X+sin(h)*u*R9,Z+cos(h)*u*R9),P=toTown(a.x,a.z),y1=ty+R9*sin(p),dx=E.x-P.x,dz=E.z-P.z,l=hypot(dx,dz)||1,n=Math.ceil(l/.15);let s9=0
  for(const [c,y,w] of vises){const x=P.x-dz/l*c,z=P.z+dx/l*c;for(let i=5;i<n;i++){const s=i/n;if(pris(mix(x,E.x,s),mix(z,E.z,s),mix(a.floor+y+.62*high,y1,s),null)){s9+=w;break}}}
  return s9}
 let repos=0,X0=0,Z0=0,lacet=0,juge=0,vitesse=0,tenue=false
 const glisser=d=>{
  const bouge=hypot(here.x-X0,here.z-Z0),pousse9=abs(angleDiff(yaw,lacet))>.002;X0=here.x;Z0=here.z
  if(!dehors()||sheet||speech||pastime||veiled||efface9){repos=O.court=0;O.glisse=null;tenue=false;return}
  if(fingers.size||pousse9&&bouge<.2*d&&!versant&&repos>.1){tenue=true;repos=O.court=0;O.glisse=null;return}
  if(bouge>.35*d||versant){repos=O.court=0;O.glisse=null;if(bouge>.35*d)tenue=false;return}
  if(tenue)return;repos+=d;if(repos<.4)return
  if(O.glisse===null){
   if(t<juge)return;juge=t+.35;const want=voulu(),ty=a.floor+1.217+.62*high,[X,Z]=cadre(a.x,a.z)
   if(O.cache(yaw,pitch,min(reach,portee(yaw,pitch,want,X,ty,Z)))<3)return
   let mieux=2.6,cap=null
   for(let k=1;k<=14;k++)for(const s of [1,-1]){const h=yaw+s*k*.1,L=portee(h,pitch,want,X,ty,Z,16,.3);if(L<2.3)continue;const n=O.cache(h,pitch,L);if(n>1)continue;const q=n*.5+max(0,min(want,3.6)-L)*.8+k*.06;if(q<mieux){mieux=q;cap=h;O.court=L<3.6?L:0}}
   if(cap===null)return;O.glisse=cap;vitesse=0}
  const e=angleDiff(O.glisse,yaw);if(abs(e)<.012){O.glisse=null;return}
  vitesse=min(1.05,vitesse+d*2.4);yaw+=Math.sign(e)*min(abs(e),d*min(vitesse,abs(e)*3.2+.05))}
 {const avant=roam.enter;roam.enter=(...x)=>{const r=avant.apply(roam,x);if(!O.carte)O.lire();return r}}
 {const avant=longeMur;longeMur=d=>{if(O.court&&repos>0&&!fingers.size)versant=serre=0;else avant(d);glisser(d);lacet=yaw}}
}
//@@ cabine.js
'use strict'
const cabine19={on:true,s:0,loin:6.6,porte:false,tour:0,tangue:0,oisif:9,libre:null,groupe:null}
{
 const K=cabine19,dom=!R.software&&typeof document.createElement==='function'&&!!document.body
 const plans={armure:{y:1.17,h:2.62,l:1.9,r:1.25},heaume:{y:1.77,h:1.46,l:1.42,r:1.05},cimier:{y:2.02,h:1.52,l:1.42,r:1.05},cape:{y:1.13,h:2.55,l:2.0,r:1.25},blason:{y:1.02,h:2.0,l:1.75,r:1.25},ecu:{y:1.16,h:2.62,l:2.2,r:1.5},lame:{y:1.30,h:2.9,l:2.3,r:1.6},arme:{y:1.34,h:3.0,l:2.3,r:1.7},lance:{y:1.62,h:3.7,l:2.4,r:1.7},corps:{y:1.17,h:2.74,l:2.0,r:1.25},monture:{y:1.36,h:3.1,l:3.05,r:2.7},tete:{y:1.96,h:1.62,l:1.45,r:1.05},compagnon:{y:1.12,h:2.5,l:2.35,r:1.8}},pieces=['lame','arme','ecu']
 const marge={rencontre:2.4}
 const visages26={tete:{y:1.70,h:1.36,l:1.30,r:1.15,tombe:true},traits:{y:1.62,h:.92,l:1.10,r:1.05,serre:true},corps:{y:1.27,h:1.94,l:1.80,r:1.25}},visage26=()=>{const v=typeof psyche==='object'?psyche.vu:'';return v==='corps'?visages26.corps:['yeux','sourcils','nez','bouche','marques'].includes(v)?visages26.traits:visages26.tete}
 const vaut=()=>K.on&&!!sheet&&sheet.turn!==undefined&&!sheet.fixe&&!R.software&&!(typeof reflet13==='object'&&reflet13.on),
  seule=()=>vaut()&&pieces.includes(sheet.tab)&&!K.porte
 const plan=()=>{if(!vaut()||!K.libre||marge[sheet.tab])return null;if(sheet.tab==='visage')return visage26();const p=plans[sheet.tab==='dragon'||sheet.tab==='parure'?'compagnon':sheet.tab==='arme'&&a.weapon==='spear'?'lance':sheet.tab];if(p)return p;if(!sheet.large)return plans.corps;const z=sheet.zoom/(sheet.libre?.k||1);return z<3.7?null:z<4?plans.tete:z>6?plans.monture:plans.corps}
 K.mesurer=()=>{if(!dom)return;const r=$('#boutique')?.getBoundingClientRect?.();if(!r?.width){if(K.libre){K.libre=null;poser()}return}const W=innerWidth,H=innerHeight;const F=r.left>W*.15?[0,0,r.left,H]:r.top>H*.24?[0,0,W,r.top]:null;if(F?.join()!==K.libre?.join()){K.libre=F;poser()}}
 K.devant=(Y,max=1.6)=>{const sx=sin(Y),sz=cos(Y),{x:X,z:Z}=K.marche||a;for(let r=.55;r<max;r+=.12)for(const u of [0,-.42,.42]){const p=toTown(X+sx*r+sz*u,Z+sz*r-sx*u);for(const y of [.55,1.2])if(!clearView(p.x,p.z,a.floor+y,.04))return r
   if(pres(p.x,p.z).some(s=>!s.tall&&horsDe(s,{x:p.x,z:p.z},.04)))return r+.35}
  return max}
 const serrer=()=>{const v=roomNow?9:K.devant(sheet.yaw,2.4);K.garde=v>=2.39?9:clamp(v-.05,.45,.74)}
 K.choisir=()=>{
  const Y0=sheet.yaw;let best=0,mieux=-1e9;for(let i=0;i<24;i++){const e=(i%2?1:-1)*Math.ceil(i/2)*PI/12,v=K.devant(Y0+e)-.24*abs(e);if(v>mieux+.03){mieux=v;best=e}if(!i&&v>=1.59)break}
  sheet.yaw+=best;sheet.turn+=best}
 const abri=(x,z)=>auvents.some(q=>{const X=x-q.x,Z=z-q.z,y=ground(x,z)+2.35;return y>q.y0&&y<q.y1+.6&&abs(X*q.c-Z*q.s)<(q.w||1.72)+.34&&abs(X*q.s+Z*q.c+(q.w?0:.17))<(q.d||1.12)+.34})||stores.some(q=>{const [u,v]=chez(q.phi,x,z);return v<0&&v>-2.6&&abs(u)<(q.w||5.6)/2+.3}),libre9=(x,z)=>!pres(x,z).some(q=>!q.tall&&horsDe(q,{x,z},.40))
 const avancer=()=>{const s=!roomNow&&!sheet.shop?.mine&&shops.find(s=>s.id===sheet.shop?.id),L=s?hypot(here.x-s.x,here.z-s.z):9;if(!(L<3.4)){K.marche=null;return}
  const w=toWorld(s.x,s.z),Y=gateAngle+sheet.shop.facing+PI;let p={x:w.x,z:w.z};for(let d=0;d<1.25;d+=.1){const x=w.x+sin(Y)*d,z=w.z+cos(Y)*d,q=toTown(x,z);if(d&&!libre9(q.x,q.z))break;p={x,z};if(!abri(q.x,q.z))break}
  const q=toTown(p.x,p.z);K.marche=hypot(here.x-q.x,here.z-q.z)>.12?{...p,t:0}:null},marcher=d=>{
  const m=K.marche;if(!m)return;const dx=m.x-a.x,dz=m.z-a.z,L=hypot(dx,dz);if(!sheet||L<.02){K.marche=null;return}if((m.t+=d)>1.2){K.marche=null;aim();return}move(a,atan2(-dx,-dz),min(L,d*max(1.6,L*6)));here=toTown(a.x,a.z);a.floor=ground(here.x,here.z)}
 {const avant=direct;direct=function(d){avant(d);if(vaut())marcher(d)}}
 {const avant=aim;aim=function(...x){avant(...x);if(!vaut())return;if(K.fiche!==sheet){K.fiche=sheet;K.porte=false;K.tour=K.tangue=0;K.oisif=9;K.libre=null;avancer()}if(sheet.tab!=='rencontre'&&!roomNow)K.choisir();serrer();K.mesurer();poser()}}
 let G=null,quoi='',boite=new T.Box3(),milieu=V(),taille=V();const bX=V(),bY=V(),bZ=V(),M=new T.Matrix4(),Q1=new T.Quaternion(),axe=V()
 const source=()=>sheet.tab==='ecu'?a.shield:a.sword.children.find(o=>o.visible&&o.userData.forme)
 const garnir=()=>{
  const S=source();if(!S){if(G)G.visible=false;return false}
  const L=[];S.updateMatrixWorld(true);S.traverse(m=>{if(!m.isMesh||m.isSkinnedMesh||!m.visible)return;let p=m.parent;while(p&&p!==S){if(!p.visible)return;p=p.parent}L.push(m)})
  const cle=L.map(m=>m.geometry.uuid+(m.material.uuid||'')+m.material.version).join();if(!G){G=K.groupe=new T.Group();G.name='cabine';G.userData.vivant=true;G.visible=false;world.add(G)}
  if(cle===quoi)return L.length>0;quoi=cle;G.clear();boite.makeEmpty();const inv=S.matrixWorld.clone().invert()
  for(const m of L){const c=new T.Mesh(m.geometry,m.material);c.matrixAutoUpdate=false;c.matrix.multiplyMatrices(inv,m.matrixWorld);c.castShadow=c.receiveShadow=false;c.frustumCulled=false;m.geometry.boundingBox||m.geometry.computeBoundingBox();boite.union(new T.Box3().copy(m.geometry.boundingBox).applyMatrix4(c.matrix));G.add(c)}
  boite.getCenter(milieu);boite.getSize(taille);return L.length>0}
 const orienter=(cam,C,F)=>{
  bZ.subVectors(cam,C).setY(0).normalize();bX.set(bZ.z,0,-bZ.x);bY.set(0,1,0);const tour=K.tour+.30*sin(t*.55)*K.calme,ecu=sheet.tab==='ecu'
  let h,l
  if(ecu){M.makeBasis(bX.clone().negate(),bY,bZ.clone().negate());G.quaternion.setFromRotationMatrix(M);h=taille.y;l=taille.x}
  else{const D9=clamp(atan2(F[3]-F[1],F[2]-F[0]),.62,1.2),dir=V().addScaledVector(bX,cos(D9)).addScaledVector(bY,sin(D9)),plat=bZ.clone();M.makeBasis(V().crossVectors(dir,plat),plat,dir.clone().negate());G.quaternion.setFromRotationMatrix(M);h=taille.z*sin(D9)+taille.x*cos(D9);l=taille.z*cos(D9)+taille.x*sin(D9)}
  Q1.setFromAxisAngle(axe.set(0,1,0),tour);G.quaternion.premultiply(Q1);Q1.setFromAxisAngle(bX,K.tangue);G.quaternion.premultiply(Q1)
  G.position.copy(milieu).applyQuaternion(G.quaternion).negate().add(C);return [h,l]}
 K.calme=1;K.partis=[];K.anneau=a.shadow?.children?.[2]
 let gaze=null;const tendre=()=>{const c=document.createElement('canvas');c.width=4;c.height=128;const g=c.getContext('2d'),A=g.createImageData(4,128),D=A.data;for(let i=0;i<D.length;i+=4){const v=1-(i/16|0)/127;D[i]=7;D[i+1]=10;D[i+2]=22;D[i+3]=255*(.47*ease(clamp(v/.2))+.10*v)}g.putImageData(A,0,0)
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;gaze=new T.Mesh(new T.PlaneGeometry(1,1).translate(0,.5,0),new T.MeshBasicMaterial({map:m,transparent:true,depthWrite:false,fog:false}));gaze.name='gaze19';gaze.frustumCulled=false;gaze.renderOrder=60;gaze.visible=false;world.add(gaze)}
 if(dom)tendre()
 const decor=new T.PerspectiveCamera();let coupe=0,creux=0,etage=0,ami=null
 const gl=typeof R.getContext==='function'?R.getContext():null,entier=!!gl&&typeof gl.depthRange==='function'&&typeof R.renderBufferDirect==='function'
 const lui=o=>{for(let p=o;p;p=p.parent)if(p===a.root||p===G||p===ami)return true;return false}
 if(entier){const direct=R.renderBufferDirect,monter=n=>{if(etage!==n){etage=n;gl.depthRange(n?creux:0,1)}}
  R.renderBufferDirect=function(c,s,g,m,o,gr){if(!coupe&&!etage){direct.call(R,c,s,g,m,o,gr);return}const d=coupe>0&&c===camera&&!lui(o);monter(d?1:0);direct.call(R,d?decor:c,s,g,m,o,gr)}}
 const couper=L=>{
  if(!(L>camera.near*1.05)){coupe=0;if(etage){etage=0;gl.depthRange(0,1)}return}
  const n=camera.near,f=camera.far;coupe=L;creux=(1/n-1/L)/(1/n-1/f);etage=-1;ami=pals.get(a)?.g||null
  const E=decor.projectionMatrix.copy(camera.projectionMatrix).elements;E[10]=-(f+L)/(f-L);E[14]=-2*f*L/(f-L);decor.projectionMatrixInverse.copy(decor.projectionMatrix).invert();decor.matrixWorld.copy(camera.matrixWorld);decor.matrixWorldInverse.copy(camera.matrixWorldInverse);decor.near=L;decor.far=f;decor.fov=camera.fov;decor.aspect=camera.aspect}
 const coin=V(),large=K.large={h:0,l:0,b:9},coiffe=(o,cx,cz)=>{if(!o.visible)return;const g=o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&o.geometry;if(g){if(!g.boundingBox)g.computeBoundingBox();const B=g.boundingBox;if(!B.isEmpty())for(let i=0;i<8;i++){coin.set(i&1?B.max.x:B.min.x,i&2?B.max.y:B.min.y,i&4?B.max.z:B.min.z).applyMatrix4(o.matrixWorld);large.h=max(large.h,coin.y-a.floor);large.b=min(large.b,coin.y-a.floor);large.l=max(large.l,abs((coin.x-a.x)*cx-(coin.z-a.z)*cz))}}for(const c of o.children)coiffe(c,cx,cz)}
 const P0=V(),Q0=V(),P1=V(),C1=V(),ici={x:0,y:1.2,z:0,h:2.7,l:2,pente:.07,r:1.3,cx:0,cy:0,vu:0};let sort=0,quand=0,vue=false,devant9=.075
 K.cadrer=d=>{
  const V9=vaut(),but=V9?1:0;K.s=but?min(1,K.s+d*2.3):max(0,K.s-d*3.2);if(!V9){if(bouton19&&!bouton19.hidden)poser()
   if(G)G.visible=false;if(gaze)gaze.visible=false}if(K.s<=0){if(vue){vue=false;couper(0);camera.near=.075;camera.updateProjectionMatrix()}ici.vu=0;return}
  const e=ease(K.s),W=innerWidth,H=innerHeight,k=ici.vu?1-Math.exp(-d*7.5):1;P0.copy(camera.position)
  if(V9){
   if(!K.libre||(K.age=(K.age||0)+d)>.4){K.age=0;K.mesurer()}
   const p=plan(),solo=seule()&&!!K.libre&&garnir(),F=[...K.libre||[0,0,W,H]],want=voulu(),lift=1.05*clamp(1-want/3.4),tx=a.x+focus.x,tz=a.z+focus.z,ty=a.floor+1.217+focus.y+.62*high
   K.solo=solo;if(G)G.visible=solo
   let y,h,l,pente,r,cx,cy
   if(p){y=solo?1.42:p.y;pente=solo?.02:p.y>1.6?.05:.075;r=solo?.32+.5*taille.z*(abs(sin(K.tour))*.8+abs(sin(K.tangue))):p===plans.compagnon?p.r:min(p.r,K.garde??9);cx=(F[0]+F[2])/2;cy=(F[1]+F[3])/2;h=p.h;l=p.l
    if(!solo&&a.head){if((K.rang=(K.rang|0)+1)%6===1){a.head.updateWorldMatrix(true,true);large.h=large.l=0;large.b=9;coiffe(a.head,cos(yaw),sin(yaw))}if(!p.serre){let bas=p.y-p.h/2;if(p.tombe&&large.b<bas+.06){const b9=max(.30,large.b-.06);h+=bas-b9;bas=b9}const trop=large.h+(p.tombe?.13:.05)-(p.y+p.h/2);if(trop>0&&trop<2)h+=trop;y=bas+h/2;if(large.l<2)l=max(l,2*large.l+.06)}}
    if(solo){C1.set(a.x,a.floor+y,a.z);P1.set(a.x+sin(yaw)*4,a.floor+y,a.z+cos(yaw)*4);[h,l]=orienter(P1,C1,F);h=max(h,.72);l=max(l,.55)}
    else if(fingers.size||ici.lache>0)pente=clamp(pitch,-.02,.5)}
   else{
    y=lift*.5+ty-a.floor;pente=atan2(want*sin(pitch)+lift*.5,want*cos(pitch));r=marge[sheet.tab]||min(sheet.large?1.6:1.5,K.garde??9);h=l=0;const o=camera.view?.enabled?camera.view:null;cx=W/2-(o?.offsetX||0);cy=H/2-(o?.offsetY||0)}
   const plein=p?H/min((F[3]-F[1])*.90/h,(F[2]-F[0])*.92/l):2*want*Math.tan(49*PI/360)
   for(const [q,v] of [['x',p?a.x:tx],['z',p?a.z:tz],['y',y],['h',plein],['pente',pente],['r',r],['cx',cx],['cy',cy]])ici[q]=ici.vu?mix(ici[q],v,k):v;ici.vu=1;ici.yaw=yaw;ici.sol=a.floor}
  const D=K.loin,Y=ici.yaw,cp=cos(ici.pente);C1.set(ici.x,ici.sol+ici.y,ici.z);P1.set(C1.x+sin(Y)*D*cp,C1.y+D*sin(ici.pente),C1.z+cos(Y)*D*cp)
  camera.getWorldDirection(Q0);const L0=max(1.2,P0.distanceTo(C1));Q0.multiplyScalar(L0).add(P0);const t0=L0*Math.tan(49*PI/360),t1=ici.h/2,o=camera.view?.enabled?camera.view:null,ox=o?.offsetX||0,oy=o?.offsetY||0
  P1.lerpVectors(P0,P1,e);Q0.lerp(C1,e);const L=P1.distanceTo(Q0);camera.position.copy(P1);camera.lookAt(Q0);camera.fov=2*atan2(mix(t0,t1,e),L)*180/PI;{const haut9=max(.3,P1.y-ici.sol),u9=Math.atan(Math.tan(camera.fov*PI/360)*max(0,(K.libre?.[3]??H)-mix(H/2-oy,ici.cy,e))*2/H),bas9=atan2(P1.y-Q0.y,hypot(P1.x-Q0.x,P1.z-Q0.z))+u9,pave=bas9>.02?haut9/sin(bas9)*cos(u9)*.985:1e9;devant9=max(.075,min(L-ici.r,pave)*ease(min(1,K.s*2.2)));camera.near=entier?.075:devant9};vue=true
  if(V9||e>.01)camera.setViewOffset(W,H,mix(ox,W/2-ici.cx,e),mix(oy,H/2-ici.cy,e),W,H)
  camera.updateProjectionMatrix();camera.updateMatrixWorld();if(entier)couper(devant9)
  if(gaze){const f=K.solo&&V9?e:0;gaze.visible=f>.02;if(gaze.visible){const h9=max(5,2.6*ici.h);gaze.position.set(C1.x-sin(Y)*1.2,ici.sol+.02,C1.z-cos(Y)*1.2);gaze.rotation.y=Y;gaze.scale.set(h9*max(1.2,camera.aspect*1.3),h9,1);gaze.material.opacity=f}}
  const o9=pals.get(a),g=o9?.g;if(g?.visible&&V9&&(K.cache()||!/^(compagnon|dragon|parure|rencontre)$/.test(sheet.tab)&&(o9.x-a.x)*sin(Y)+(o9.z-a.z)*cos(Y)>ici.r-.62&&K.s>.5)){g.visible=false;K.partis.push(g)}
  if(V9&&K.s>.4&&!roomNow&&K.anneau?.visible){K.anneau.visible=false;K.partis.push(K.anneau)}}
 K.cache=()=>!!K.solo&&vaut()&&K.s>.35
 listeners.push(name=>{if(name==='draw'&&K.partis.length){for(const o of K.partis)o.visible=true;K.partis.length=0}
  if(name==='view'&&roam.active){const n=typeof performance==='object'?performance.now()/1000:t,d=clamp(n-quand,0,.1);quand=n;if(!R.software)K.cadrer(d)}
  else if(name==='town'){K.s=0;K.solo=false;if(G)G.visible=false;if(entier)couper(0)}})
 {const pas=roam.step;let y0=0,p0=0;roam.step=function(d){
   const V9=vaut();if(V9&&fingers.size===1){const dy=angleDiff(yaw,y0),dp=pitch-p0
     if(K.solo){K.tour-=dy*1.25;K.tangue=clamp(K.tangue+dp*1.4,-.9,.9);yaw=y0;pitch=p0;K.oisif=0}
     else if(!/^(rencontre|compagnon|dragon|parure|visage)$/.test(sheet.tab)&&abs(dy)+abs(dp)>1e-4){sheet.yaw=yaw;ici.lache=1;serrer()}}
   else if(V9){K.oisif+=d;if(K.oisif>3.5&&K.solo){const u=min(1,d*1.4);K.tour=angleDiff(K.tour,0)*(1-u);K.tangue*=1-u}}
   K.calme=mix(K.calme,K.oisif>1.2?1:0,min(1,d*2.5));dresser(V9&&pieces.includes(sheet.tab)&&a.armed);pas.call(this,d);y0=yaw;p0=pitch}}
 const brandir=(A,B)=>{const m=a.gaucher?A:B;m.lerp(bX.set((a.gaucher?-1:1)*.66,.24,-.40),.9)},dresser=on=>{if(on){if(!a.pose)a.pose=brandir;if(a.pose===brandir)a.point=[-.10,1.24]}else if(a.pose===brandir)a.pose=a.point=null}
 let bouton19=null
 const poser=()=>{if(!dom)return;const on=vaut()&&pieces.includes(sheet.tab)&&!!K.libre
  if(!bouton19){bouton19=document.createElement('button');bouton19.id='cabine19';bouton19.type='button';bouton19.onpointerdown=e=>e.stopPropagation();bouton19.onclick=()=>{K.porte=!K.porte;K.tour=K.tangue=0;foley(1100,620,.08,.09);poser()};document.body.append(bouton19)}
  bouton19.hidden=!on;if(!on)return;const dit=K.porte?({ecu:'Voir l\u2019écu'}[sheet.tab]||'Voir l\u2019arme'):'Voir sur moi';if(bouton19.textContent!==dit)bouton19.textContent=dit;const F=K.libre;bouton19.style.left=F[2]+'px';bouton19.style.top=F[3]+'px'}
 const ranger26=()=>{const B=dom&&$('#boutique'),C=$('#sheetBody');if(!B?.classList||!C?.classList)return;const L=C.classList,G9=L.contains('grid')?C:C.querySelector?.('.goods,.cintres12a'),n=G9?G9.children.length:0,etabli=L.contains('brodoir12a')||L.contains('teint12a'),plan9=!etabli&&!!C.querySelector?.(':scope>.chart')
  B.classList.toggle('etabli26',etabli);B.classList.toggle('plan26',plan9);B.classList.toggle('fiche26',!etabli&&!plan9);B.classList.toggle('peu26',!etabli&&!plan9&&n>0&&n<4&&!L.contains('nid'));B.style.setProperty('--col26',L.contains('nid')?4:n<3?2:n===3||G9?.classList.contains('cintres12a')?3:4)}
 K.tailler=()=>{const B=dom&&$('#boutique'),C=$('#sheetBody');if(!B?.style||!C?.getBoundingClientRect)return;B.style.height=B.style.bottom='';if(!sheet||B.classList.contains('atelier13a')||C.clientHeight<40)return
  const r=C.getBoundingClientRect(),q=B.getBoundingClientRect();let b=0;for(const e of C.children){const k=e.getBoundingClientRect();if(k.height)b=max(b,k.bottom-r.top+C.scrollTop)}
  const vide=C.clientHeight-b-12;if(vide<90)return;const h=max(190,q.height-vide);B.style.height=h+'px';if(q.left>innerWidth*.15)B.style.bottom='auto';const plus=C.scrollHeight-C.clientHeight;if(plus>0)B.style.height=h+plus+2+'px'}
 {const avant=renderSheet;renderSheet=function(...x){avant(...x);ranger26();if(sheet){K.tailler();K.mesurer()}poser()}}
 {const avant=closeSheet;closeSheet=function(...x){avant(...x);K.fiche=null;K.solo=false;dresser(false);poser()}}
 K.encoche=()=>{const E=dom&&document.documentElement;if(!E?.classList)return;const r=typeof globalThis.orientation==='number'?globalThis.orientation:globalThis.screen?.orientation?.angle;E.classList.toggle('droite31',r===90)}
 K.encoche()
 if(dom&&typeof addEventListener==='function')addEventListener('resize',()=>{K.encoche();setTimeout(()=>{if(sheet){K.tailler();K.mesurer();poser()}},120)})
}
//@@ temoin.js
'use strict'
const temoin18={niveau:0,la:'',et:'',noter(){},ouvrir(){},lever(){},fermer(){}}
if(!R.software&&typeof carnet==='object'&&typeof document.createElement==='function'){
 const W=temoin18,V=+(document.documentElement?.dataset?.version||document.querySelector?.('script[src*="carnet.js"]')?.src?.match?.(/v=(\d+)/)?.[1])||48,cle='temoin18';partie.communs?.add(cle)
 const lire=()=>{const q=keep.get(cle,null);return q&&typeof q==='object'&&!Array.isArray(q)?q:{}},ecrire=q=>keep.set(cle,q),E=lire();let de=0,dernier=0,etapes=[],leve=0,mat=0
 E.p=Array.isArray(E.p)?E.p.slice(-7):[];E.n=[0,1,2].includes(E.n)?E.n:0;E.ok|=0
 if(E.la){
  E.p.push({v:E.v,la:E.la,et:E.et||'',s:E.s||0,j:E.j||0,g:E.g||0,n:E.n,c:E.cache?1:0})
  if(!E.cache||E.s>12){E.n=min(2,E.n+1);E.ok=0}
  E.la='';E.cache=0;ecrire(E)
 }
 if(E.n&&E.v!==V){E.n=0;E.ok=0;ecrire(E)}
 W.niveau=E.n;W.traces=()=>E.p
 if(W.niveau>0){if(typeof plat14==='object')plat14.direct=false;if(typeof rail14==='object')rail14.on=false;if(typeof aisance==='object'){aisance.prudent=true;aisance.lots21=4}}
 if(W.niveau>1&&typeof tas14==='object')tas14.on=false
 W.ouvrir=la=>{de=performance.now();dernier=0;etapes=[];leve=0;mat=R.info.programs?.length||0;W.la=la;E.la=la;E.et='';E.s=0;E.g=0;E.cache=0;E.v=V;E.j=Date.now();ecrire(E);carnet.envoyer?.()}
 W.noter=(et,force)=>{if(!W.la)return;W.et=et;const now=performance.now(),mot=et.split(/[ ,]/)[0];if(etapes.at(-1)?.[0]!==mot&&etapes.length<9)etapes.push([mot,Math.round(now-de),R.info.programs?.length||0]);if(!force&&now-dernier<400)return;dernier=now;E.et=et;E.s=+((now-de)/1000).toFixed(1);E.g=R.info.programs?.length||0;ecrire(E)}
 W.lever=()=>{leve=performance.now()}
 W.fermer=()=>{if(!W.la)return;const s=+(((leve||performance.now())-de)/1000).toFixed(2);E.d=[...(Array.isArray(E.d)?E.d:[]).slice(-13),{v:V,la:W.la,s,g:R.info.programs?.length||0,g0:mat,n:W.niveau,j:Date.now(),e:etapes}];W.la=E.la='';if(++E.ok>=6&&E.n>0){E.n--;E.ok=0}ecrire(E)}
 if(typeof setTimeout==='function'){let fois=0;const noterDepart=()=>{const o=depart.temps;if(!o?.menu){if(++fois<60)setTimeout(noterDepart,2000);return}E.o=[...(Array.isArray(E.o)?E.o:[]).slice(-4),{v:V,j:Date.now(),...o}];ecrire(E);if(!o.pret)setTimeout(noterPret,4000)},noterPret=()=>{const o=depart.temps,q=E.o?.at?.(-1);if(!q)return;if(!o.pret){if(++fois<90)setTimeout(noterPret,4000);return}Object.assign(q,o);ecrire(E)};setTimeout(noterDepart,2000)}
 document.addEventListener('visibilitychange',()=>{if(!W.la)return;E.cache=document.hidden?1:0;W.noter(W.et,true);if(document.hidden)carnet.envoyer?.()})
}
//@@ accrocs.js
'use strict'
const accrocs26={liste:[],texte:()=>'',geste:()=>null}
if(!R.software&&typeof pace==='object'){
 const A=accrocs26,P=pace,cle='accrocs26',{round}=Math,mem=R.info.memory,MAX=36;partie.communs?.add(cle);{const q=keep.get(cle,null);if(Array.isArray(q))A.liste=q.slice(-MAX)}
 const E=Array.from({length:8},()=>({n:'',k:null,t:0})),muets=new Set(['draw','view','step','tick','look','temps','unread']);let e9=0
 listeners.push((n,e)=>{if(muets.has(n))return;const q=E[e9++&7];q.n=n;q.k=e?.k??e?.kind??null;q.t=performance.now()})
 const avant=(n,long)=>{const L=[];for(let i=0;i<8;i++){const q=E[(e9+i)&7];if(q.n&&n-q.t<long)L.push(q.n+(typeof q.k==='string'?':'+q.k:''))}return [...new Set(L)].slice(-4).join(' ')}
 const la=()=>typeof stage!=='undefined'&&stage?'entree':typeof fatal==='object'&&fatal.S?'finale':P.lieu;let lieu='',debut=0,p0=0,t0=0,g0=0,serie=0,der=0,neuf=false
 const f=P.compter;P.compter=d=>{
  const h=P.der||0;f?.(d);const n=performance.now(),l=la(),p=R.info.programs?.length||0,t=mem.textures,g=mem.geometries;if(l!==lieu){lieu=l;debut=n}
  if(d>2.15*max(16.7,P.beat||16.7)&&d<1500&&n-debut>1200&&!veiled&&!paused){
   if(n-der>3000)serie=0;der=n;neuf=true
   if(++serie<=6){A.liste.push([Date.now(),l,round((n-debut)/100)/10,round(d),round(h),p-p0,t-t0,g-g0,avant(n,d+120),P.level,0,P.cause||0,P.pouls?[round(P.pouls.libre),round(P.pouls.vu),round(P.pouls.carte)]:0,n-(P.ramasse??-1e9)<d+60?1:0]);if(A.liste.length>MAX)A.liste.shift()}
   else{const q=A.liste.at(-1);if(q)q[10]=(q[10]||0)+1}}
  p0=p;t0=t;g0=g;grand9.image(d,h,l)}
 A.doigts=0;for(const [n9,v9] of [['pointerdown',1],['pointerup',-1],['pointercancel',-1]])document.addEventListener?.(n9,()=>{A.doigts=max(0,A.doigts+v9)},{capture:true,passive:true})
 const boite9=document.createElement?.('div'),adresses9=Array.from({length:48},(_,i)=>Array.from({length:7},(_,k)=>'div.s'+i+'x'+k+':not(.a'+i%7+') > i.b'+k+':nth-child('+(i%9+1)+'n+'+k+') ~ u.c'+i).join(','))
 A.sonde=()=>{if(!boite9?.querySelector)return -1;const n=performance.now();for(const q of adresses9)boite9.querySelector(q);return round((performance.now()-n)*10)/10}
 A.reste=60
 A.bilan=[0,0,0]
 const sonder31=()=>{const q=A.sonde();if(q>=0){A.bilan[0]++;if(q>1.5)A.bilan[1]++;A.bilan[2]=round(10*(A.bilan[2]+q))/10}return q}
 const faits9=A.faits=[0,0,0];document.addEventListener?.('pointermove',()=>{faits9[0]++},{capture:true,passive:true})
 {const s0=keep.set;keep.set=function(){faits9[2]++;return s0.apply(this,arguments)}}
 let ecoute9=null;const ecouter9=()=>{if(typeof sound==='undefined'||!sound||ecoute9===sound)return;ecoute9=sound;for(const k of ['createBufferSource','createOscillator']){const f=sound[k];if(typeof f==='function')try{sound[k]=function(){faits9[1]++;return f.apply(sound,arguments)}}catch{}}};listeners.push(name=>{if(name==='round')ecouter9()})
 A.grands=[];A.nb=0
 const grand9=(()=>{
  const D=new Float32Array(64),H=new Float32Array(64);let i=0,tenu=null,der=performance.now(),petits=0,suivi=null,reste=0;const moyenne=(de,k)=>{let s=0;for(let q=de;q<de+k;q++)s+=H[(i-1-q+128)&63];return round(10*s/k)/10}
  const vieillir=()=>{tenu={n:i};A.registre.register(tenu,0)}
  if(typeof FinalizationRegistry==='function'){A.registre=new FinalizationRegistry(()=>{
   const n=performance.now();let m=0;for(let q=0;q<16;q++)m=max(m,D[(i-1-q+64)&63]);suivi=[Date.now(),round((n-der)/100)/10,round(m),moyenne(16,30),0,petits,la(),A.reste-->0?sonder31():-1,A.doigts,...faits9];faits9.fill(0);reste=36;der=n;petits=0;A.nb++;A.grands.push(suivi);if(A.grands.length>14)A.grands.shift();vieillir()});vieillir()}
  return {image(d,h,l){D[i]=d<1500?d:0;H[i]=h;i=(i+1)&63;if(reste>0&&!--reste)suivi[4]=moyenne(0,30)},passe(){petits++;tenu=null}}})()
 P.balayee=()=>{grand9.passe();const q=A.liste.at(-1);if(q&&performance.now()-der<160&&neuf)q[13]=1}
 const garder=()=>{if(neuf){neuf=false;keep.set(cle,A.liste.slice(-MAX))}};listeners.push(n=>{if(n==='end'||n==='town'||n==='room')garder()});document.addEventListener?.('visibilitychange',()=>{if(document.hidden)garder()})
 const nombre=x=>String(x).replace('.',','),heure=j=>{const d=new Date(j),z=x=>String(x).padStart(2,'0');return z(d.getDate())+'/'+z(d.getMonth()+1)+' '+z(d.getHours())+':'+z(d.getMinutes())},lieux={duel:'En duel',ville:'En ville',salle:'Dans les maisons',entree:'Entrées'}
 const causes=['cause inconnue','notre calcul','la page après nous','la page tenue ailleurs','la carte','l\u2019écran n\u2019a pas appelé','sans mesure']
 A.texte=()=>{
  P.relever?.();const K=P.releves?.()||[],V=document.documentElement?.dataset?.version||document.querySelector?.('script[src*="carnet.js"]')?.src?.match?.(/v=(\d+)/)?.[1]||'?',W=keep.get('temoin18',null)||{},m=keep.get('mesure14',null)||{},L=['LES HEAUMES, mesures du '+heure(Date.now()),
   'version '+V+' · '+(typeof depart==='object'&&depart.temps?.app||'appareil inconnu')+' ×'+nombre(globalThis.devicePixelRatio||1)+(m.q?' · système '+nombre(m.q):'')+' · fluidité : '+(P.choix[P.mode]?.[0]||P.mode)+' · écran '+round(1000/(P.beat||16.7))+' battements par seconde'+(P.frein?' · appareil bridé (batterie ou chaleur)':'')]
  const parts=Q=>{const dire=(k,mot)=>{const T=[0,0,0,0,0,0,0];for(const o of Q)if(Array.isArray(o[k]))o[k].forEach((n,i)=>T[i]+=n||0);const s=T.reduce((x,y)=>x+y,0);return s?' ; '+mot+' : '+T.map((n,i)=>n?causes[i]+' '+n:'').filter(Boolean).join(', '):''},b=Q.reduce((x,o)=>x+(o.B||0),0);return dire('q','retards')+dire('Q','dont accrocs')+(b?' ; ramasse-miettes '+b+' fois':'')}
  for(const l in lieux){const Q=K.filter(o=>o.l===l).slice(-6);if(!Q.length)continue;const s=Q.reduce((x,o)=>x+o.s,0),moy=k=>nombre((Q.reduce((x,o)=>x+(o[k]||0)*o.s,0)/s).toFixed(1));L.push(lieux[l]+' ('+round(s)+' s) : '+moy('i')+' images par seconde, '+moy('r')+' % en retard, pire '+max(...Q.map(o=>o.p))+' ms ; calcul '+moy('c')+', page '+moy('w')+', carte '+moy('u')+' ms ; finesse '+Q.map(o=>o.n+(o.d?'d':'')+(o.a?'a':'')).join(' ')+parts(Q))}
  if(A.liste.length){L.push('Accrocs (quand, où, depuis combien de temps, durée, calcul, ce que la carte apprenait, gestes) :');for(const q of A.liste.slice(-24).reverse())L.push('· '+heure(q[0])+' '+q[1]+' +'+nombre(q[2])+' s : '+q[3]+' ms, calcul '+q[4]+(q[5]>0||q[6]>0||q[7]>0?', neuf '+max(0,q[5])+'p '+max(0,q[6])+'i '+max(0,q[7])+'f':'')+(q[11]?', '+causes[q[11]]+(q[12]?' ('+q[12].join('/')+')':''):'')+(q[13]?', ramasse-miettes':'')+(q[8]?', '+q[8]:'')+(q[10]?' (et '+q[10]+' autres à la suite)':''))}
  else L.push('Aucun accroc relevé.')
  if(typeof textes29==='object'&&textes29.de>1.04)L.push('Textes : agrandis '+nombre(textes29.de.toFixed(2))+' fois par l\u2019appareil, '+(textes29.par?'ramenés ('+textes29.par+', reste '+nombre(textes29.reste.toFixed(2))+')':'laissés ainsi'))
  {const G=A.grands.length?A.grands:m.F||[];if(G.length>1){const S=G.map(g=>g[7]).filter(x=>x>=0);L.push('Grands ramassages : '+G.length+', un toutes les '+nombre((G.slice(1).reduce((x,g)=>x+g[1],0)/(G.length-1)).toFixed(1))+' s, image la plus longue '+round(G.reduce((x,g)=>x+g[2],0)/G.length)+' ms en moyenne'+(S.length?' ; sonde '+S.map(nombre).join(' '):'')+' ; doigts '+G.map(g=>g[8]??'?').join(' '))}}
  {const q=keep.get('finale29',null);if(Array.isArray(q)&&q.length)L.push('Coups finaux : '+q.slice(-6).map(o=>heure(o[0])+' '+o[1]+' '+nombre(o[2])+' images par seconde, pire '+o[3]+' ms, '+o[4]+' % en retard, finesse '+nombre(o[5])+(o[6]?' après '+o[6]+' cran'+(o[6]>1?'s':''):'')).join(' ; '))}
  const s9=x=>nombre((x/1000).toFixed(1));if(W.o?.length)L.push('Ouvertures : '+W.o.slice(-3).map(o=>heure(o.j)+' menu '+s9(o.menu)+' s (reçu '+s9(o.recus||o.recu||0)+', lu '+s9(o.lu||0)+(o.travail?' dont calcul '+s9(o.travail):'')+(o.pauses?.length>2?' et '+o.pauses[0]+' pauses '+s9(o.pauses[1])+', la pire '+s9(o.pauses[2]):'')+(o.forme?', arène '+s9(o.forme):'')+(o.appris?', matières '+s9(o.appris):'')+', bâti '+s9(o.bati||0)+(o.porte?', porte '+s9(o.porte)+', touchée '+s9(o.touche||0):'')+(o.tot?', touchée d\u2019avance '+s9(o.tot):'')+(o.pret?', prêt '+s9(o.pret):'')+(o.coul?', coulisses '+s9(o.coul[0]):'')+(o.cachee?', cachée '+s9(o.cachee):'')+')').join(' ; '))
  if(W.d?.length)L.push('Passages : '+W.d.slice(-8).map(o=>o.la+' '+nombre(o.s)+' s').join(' ; '))
  if(typeof etalon19==='object')L.push(...(etalon19.texte?.()||[]))
  return L.join('\n')}
 let dit='',zone='',banc=''
 A.geste=o=>{const b=o.geste('Copier mes mesures',dit||'À envoyer à qui fait le jeu, quand il ralentit',async()=>{const s=A.texte();try{await navigator.clipboard.writeText(s);dit='Copiées. Colle-les dans ton message.';zone=''}catch{dit='Garde le doigt sur le texte pour le copier';zone=s}o.bruit('reglage');o.peindre()});const E=typeof etalon19==='object'&&etalon19.lancer?etalon19:null,m=E?o.geste('Mesurer cet appareil',banc||'Quinze secondes sans rien toucher, pour savoir ce qui ralentit',async()=>{if(E.force)return;o.bruit('reglage')
   const n=await E.lancer((k,sur)=>{banc='Mesure '+(k+1)+' sur '+sur+'\u2026';const q=m.querySelector?.('small');if(q)q.textContent=banc});banc=n?'C\u2019est fait. Touche « Copier mes mesures » et envoie-les.':'La mesure n\u2019a pas pu se faire. Réessaie depuis le menu.';o.peindre()}):null
  const L=m?[m,b]:[b];if(zone){const t=make('textarea','code11');t.readOnly=true;t.value=zone;t.onclick=()=>t.select();L.push(t)}if(L.length<2)return b;const w=o.el2('div','',...L);if(w.style)w.style.display='contents';return w}
}
//@@ etalon.js
'use strict'
const etalon19={V:62,joue:0,vu:0,occupe:false,stop:false,force:false,borne:900}
if(!R.software&&R.getContext&&typeof MessageChannel==='function'&&typeof performance==='object'&&typeof document.createElement==='function'&&document.body){
 const E=etalon19,g=R.getContext(),{round}=Math,neuf=()=>({v:E.V,e:pace.ecran(),t:[innerWidth,innerHeight],s:[screen.width,screen.height,devicePixelRatio,navigator.hardwareConcurrency||0,g.getParameter(g.MAX_SAMPLES)],r:{}})
 let su=null,garde=true;E.su=()=>{if(!su||su.e!==pace.ecran()){const v=keep.get('etalon19',null);su=v&&v.v===E.V&&v.e===pace.ecran()&&v.r?v:neuf()}return su}
 if(typeof partie==='object'&&partie.communs)partie.communs.add('etalon19')
 for(const q of ['pointerdown','keydown','wheel'])addEventListener(q,()=>{E.vu=performance.now();E.stop=!E.force},{capture:true,passive:true})
 const fini=t0=>new Promise(ok=>{const s=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0),C=new MessageChannel();g.flush();let n=0
  C.port1.onmessage=()=>{const e=performance.now()-t0;if(g.isContextLost()||e>E.borne||++n>4e6){C.port1.close();ok(-1)}else if(g.getSyncParameter(s,g.SYNC_STATUS)===g.SIGNALED){g.deleteSync(s);C.port1.close();ok(e)}else C.port2.postMessage(0)};C.port2.postMessage(0)})
 const salve=async(f,n)=>{await fini(performance.now());const t0=performance.now();for(let i=0;i<n;i++)f();const c=performance.now()-t0;return [await fini(t0),c]}
 const prix=async(f,n=5)=>{await salve(f,2);let u=1e9,v=1e9,c=1e9;for(let i=0;i<2&&!E.stop;i++){const a=await salve(f,1),b=await salve(f,n);if(a[0]<0||b[0]<0)return null;u=min(u,a[0]);v=min(v,b[0]);c=min(c,b[1]/n)}return E.stop||u>1e8?null:[+((v-u)/(n-1)).toFixed(2),+u.toFixed(1),+c.toFixed(1)]}
 const points=k=>k*R.getPixelRatio()/(finesse||1)
 const toile=(k,n)=>{const c=new T.WebGLRenderTarget(max(2,round(innerWidth*points(k))),max(2,round(innerHeight*points(k))),{samples:n,colorSpace:T.SRGBColorSpace,generateMipmaps:false});c.texture.internalFormat='RGBA8';c.isXRRenderTarget=true;return c}
 const dans=(c,cacher)=>()=>{const la=R.getRenderTarget(),L=cacher?cacher().filter(o=>o?.visible):[];for(const o of L)o.visible=false;R.setRenderTarget(c);try{R.render(world,camera)}finally{R.setRenderTarget(la);for(const o of L)o.visible=true}}
 const S=R.shadowMap,F=typeof filtres14==='object'&&filtres14.regler?filtres14:null
 const sans=async(c,couper)=>{const rendre=couper();if(!rendre)return [0,0,0];try{return await prix(dans(c))}finally{rendre()}}
 const facons={entiere:c=>prix(dans(c)),nue:[1,0],demi:[.5,4],
  formes:c=>{c.scissor.set(0,0,1,1);c.scissorTest=true;return prix(dans(c))},
  sansombre:c=>{const f=dans(c);return prix(()=>{const auto=S.autoUpdate;S.autoUpdate=false;try{f()}finally{S.autoUpdate=auto}})},
  rase:async c=>{if(!F)return [0,0,0];const n=F.plafond;F.regler(1);try{return await prix(dans(c))}finally{F.regler(n)}},
  unie:c=>{const m=new T.MeshBasicMaterial({color:0x8a93a6}),L=[],f=dans(c,()=>L);world.traverse(o=>{if(o.visible&&o.material&&(Array.isArray(o.material)?o.material:[o.material]).some(x=>x.transparent))L.push(o)})
   return prix(()=>{world.overrideMaterial=m;try{f()}finally{world.overrideMaterial=null}}).finally(()=>m.dispose())},
  sansable:c=>prix(dans(c,()=>land.children.filter(o=>o.userData.sand))),
  seuls:c=>prix(dans(c,()=>[land])),
  sanseux:c=>prix(dans(c,()=>[a.root,b.root])),
  sansneige:c=>sans(c,()=>{const q=airs.uEtat12?.value;if(!q||!(q.x+q.y+q.z>.004))return null;const la=[q.x,q.y,q.z];q.x=q.y=q.z=0;return ()=>{[q.x,q.y,q.z]=la}}),
  sansgrain:c=>sans(c,()=>{const a9=airs.uPret?.value,b9=airs.uPare?.value;if(a9===undefined||b9===undefined)return null;airs.uPret.value=airs.uPare.value=0;return ()=>{airs.uPret.value=a9;airs.uPare.value=b9}}),
  sansrelief:c=>sans(c,()=>{const v=airs.uRelief.value;airs.uRelief.value=0;return ()=>{airs.uRelief.value=v}}),
  ecran:()=>prix(dans(null),4),
  nette:async()=>{if(!nettete.on)return [0,0,0];const p=R.getPixelRatio();R.setPixelRatio(points(.58));try{return await prix(()=>nettete.livrer(R),8)}finally{R.setPixelRatio(p);dessiner15();finir14()}},
  encore:c=>prix(dans(c))}
 const ordre9=['entiere','unie','nue','sansneige','sansrelief','sanseux','sansombre','sansgrain','formes','seuls','demi','nette','ecran','rase','sansable','encore']
 const chezlui=['entiere','unie','nue','sansombre','formes','sanseux','sansgrain','sansrelief']
 E.reste=()=>{const v=E.su(),L=ordre9,ou=pace.ici();if(ou==='salle'&&!E.force){for(const n of chezlui)if(!(n in (v.s||{})))return ['s',n];return null}if(ou==='ville'&&!E.force)return null;for(const n of L)if(!(n in v.r))return ['r',n];if(E.joue>420)for(const n of L)if(!(n in (v.c||{})))return ['c',n];return null}
 const ranger=()=>{if(garde)return;garde=true;su.j=Date.now();su.n=pace.level;keep.set('etalon19',su)}
 E.essai=async()=>{
  const q=E.reste();if(!q)return true;const [ou,nom]=q,f=facons[nom],v=E.su();E.occupe=true;E.stop=false;let c=null
  try{c=toile(...(Array.isArray(f)?f:[1,4]));const x=await(Array.isArray(f)?prix(dans(c)):f(c));if(!x||E.stop||paused!==true||document.hidden)return false;(v[ou]||(v[ou]={}))[nom]=x;if(ou==='c')v.cj=E.joue;garde=false;return true}
  catch(e){E.erreur=nom+' '+e;return false}
  finally{c?.dispose();E.occupe=false;if(E.reste()?.[0]!==ou)ranger()}}
 E.tout=async()=>{let n=0;while(E.reste()?.[0]==='r'&&n++<30)if(!await E.essai())break;return E.reste()?.[0]!=='r'}
 const calme=()=>paused&&!veiled&&!ended&&document.querySelector('dialog[open]')&&coulisses.pret&&pace.sue&&builtTown&&!aisance.file.length&&!aisance.travaux.length&&!stage&&(!roam?.active||!!roomNow)&&!document.hidden&&performance.now()-E.vu>3e3&&!(typeof manette==='object'&&manette.actif)&&!g.isContextLost()
 const veiller=()=>{
  if(!paused)E.joue+=1.3
  if(!garde&&!E.occupe&&!calme())ranger()
  if(!E.occupe&&(E.rates||0)<6&&E.reste()&&calme()){const un=n=>E.essai().then(ok=>{if(!ok){if(!E.stop)E.rates=(E.rates||0)+1}else if(n>1&&E.reste()&&calme())later(()=>un(n-1),90)});un(2)}
  later(veiller,1300)}
 later(veiller,4000)
 E.lancer=async dire=>{if(E.occupe||E.force)return 0;E.force=true;const v=E.su();v.r={};v.la=pace.ici();let n=0
  try{while(E.reste()?.[0]==='r'&&n++<ordre9.length+8){dire?.(Object.keys(v.r).length,ordre9.length);await new Promise(ok=>setTimeout(ok,70));if(document.hidden)break;await E.essai()}}finally{E.force=false;garde=false;ranger();if(typeof carnet==='object')carnet.envoyer?.()}
  return Object.keys(v.r).length}
 E.texte=()=>{const v=keep.get('etalon19',null);if(!v?.r||!Object.keys(v.r).length)return [];const dire=(nom,q)=>nom+' : '+Object.entries(q).map(([k,x])=>k+' '+x.join('/')).join(' ; ');return [dire('Banc'+(v.la&&v.la!=='duel'?' ('+v.la+')':'')+', cran '+v.n,v.r),...(v.c&&Object.keys(v.c).length?[dire('Banc à chaud',v.c)]:[]),...(v.s&&Object.keys(v.s).length?[dire('Banc, chez lui',v.s)]:[])]}
}
//@@ bande.js
'use strict'
// (orage, corbeaux, roche, étoffe, gradins) et le même orchestre que le film d'arrivée ; partition, outils et sources dans atelier/entrees, licences dans entrees-LICENSE.txt.
const bande18={joue:null,sourd:false,octets:{},vives:{},rates:{},volume:.66,
 fiches:{foudre:[3.80,8.3,3.36],foudreC:[1.50,4.6,1.40],ciel:[2.84,8.3,2.24],cielC:[1.08,4.5,.96],statue:[3.88,8.6,3.60],statueC:[1.92,5.3,1.70],corbeaux:[3.88,7.9,3.34],corbeauxC:[2.28,5.2,2.12],cape:[4.24,8,3.34,3.68],capeC:[2.54,5,1.88,2.00],petales:[3.84,8.2,3.24],petalesC:[2,4.6,1.86],
  banniere:[3.76,8.2,3.48],banniereC:[.92,4.6],foule:[3.94,8,3.48],fouleC:[2.6,4.8],tambour:[3.78,7.9,3.36],tambourC:[2.32,5.2],geant:[3.66,7.7,3.22],geantC:[2.4,4.8],compagnon:[4.02,7.9,3.04,3.30],seul:[3.46,7.9,3.14],compagnonC:[1.22,4.8],base:[1.76,4.2],herse:[2.25,5.6],fer:[0,3.2],gestes:[0,24.1]},
 gestes:{tambour:[.1,1],pouls:[1.22,.42],pouls2:[1.76,.4],coeur:[2.28,.7],pas:[3.1,.55],pied:[3.77,1.2],gant:[5.09,.6],lame:[5.81,1.3],yeux:[7.23,1.7],etoffe:[9.05,.8],camp:[9.97,.8],montee:[10.89,.5],separe:[11.51,.7],plaque:[12.33,.5],garde:[12.95,1.5],
  chienA:[14.57,.75],chienB:[15.44,.8],chatA:[16.36,.85],chatB:[17.33,.9],renardA:[18.35,.7],renardB:[19.17,.75],hibouA:[20.04,1],hibouB:[21.16,.85],dragonA:[22.13,.85],dragonB:[23.1,.95]}}
{
 const B=bande18,A=apparat,F=B.fiches,BLANC=.08,entendu=audioOn
 audioOn=()=>!B.sourd&&entendu()
 let enRoute=null,decode=null,voulus=[],bus=null,reste=null
 const lire=n=>{if(enRoute||B.octets[n]||B.rates[n]>2||typeof fetch!=='function'||typeof location!=='object'||location.protocol==='file:')return;enRoute=n;const rate=()=>{B.rates[n]=(B.rates[n]||0)+1};fetch('e-'+n+'.mp3?v=20',{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null).then(o=>{if(o)B.octets[n]=o;else rate()},rate).finally(()=>{enRoute=null;B.veiller()})}
 B.recevoir=(n,b)=>{const k=min(b.length,floor(b.sampleRate*.1)),x=new Float32Array(k);if(b.copyFromChannel)b.copyFromChannel(x,0);else x.set(b.getChannelData(0).subarray(0,k));let haut=0,i=0;for(let q=0;q<k;q++)haut=max(haut,abs(x[q]));while(i<k&&abs(x[i])<haut*.35)i++;return B.vives[n]={b,de:i/b.sampleRate+BLANC}}
 const decoder=n=>{if(decode||B.vives[n]||!B.octets[n]||!sound||typeof ouverture16==='object'&&ouverture16.calme&&!ouverture16.calme())return;decode=n;new Promise((ok,non)=>{const p=sound.decodeAudioData(B.octets[n].slice(0),ok,non);p?.catch?.(non)}).then(b=>B.recevoir(n,b),()=>{delete B.octets[n];B.rates[n]=(B.rates[n]||0)+1}).finally(()=>{decode=null;B.veiller()})}
 const accompagne=p=>p===a&&(a.look?.compagnon||'seul')!=='seul'
 B.nom=(cle,E,p)=>{const n=E&&E!==entrees9[cle]?cle+'C':cle==='compagnon'&&p&&!accompagne(p)?'seul':cle;return F[n]&&!R.software?n:null}
 B.aVenir=()=>{const L=['gestes','fer'];for(const p of [a,...fighters.filter(p=>p!==a)]){if(p.absent)continue;const cle=A.de(p),n=B.nom(cle,p===a?entrees9[cle]:entrees9[cle]?.court||entrees9[cle],p);if(n&&!L.includes(n))p===a?L.unshift(n):L.push(n)}if(typeof entree==='object'&&!entree.faite)L.push('herse');return L}
 B.vouloir=L=>{voulus=L;B.veiller()}
 B.veiller=()=>{
  const L=[...voulus,...(typeof roam==='object'&&roam.active&&!stage?[]:B.aVenir())];for(const n in B.vives)if(!L.includes(n)&&B.joue?.n!==n&&reste?.n!==n)delete B.vives[n]
  const m=L.find(n=>!B.vives[n]&&B.octets[n]);if(m)decoder(m);const q=L.find(n=>!B.octets[n]&&!(B.rates[n]>2));if(q)lire(q)
 }
 const ici=()=>sound.currentTime,vers=()=>{if(bus?.s!==sound||bus.m!==master){const g=sound.createGain();g.gain.value=B.volume/1.55;g.connect(master);bus={s:sound,m:master,g}}return bus.g}
 const poser=(n,de,fondu)=>{const v=B.vives[n],q=sound.createBufferSource(),g=sound.createGain(),i=ici()+.012;q.buffer=v.b;g.gain.setValueAtTime(fondu?.0001:1,i);if(fondu)g.gain.linearRampToValueAtTime(1,i+fondu);q.connect(g);g.connect(vers());q.start(i,v.de+max(0,de));const o={n,q,g,i,de};q.onended=()=>{try{g.disconnect()}catch{}if(reste===o)reste=null};return o}
 const eteindre=(o,d=.08)=>{if(!o||o.mort)return;o.mort=true;try{const n=ici(),v=o.g.gain.value;o.g.gain.cancelScheduledValues?.(n);o.g.gain.setValueAtTime(v,n);o.g.gain.linearRampToValueAtTime(.0001,n+d);o.q.stop(n+d+.03)}catch{}}
 B.eteindre=(d=.25)=>{eteindre(B.joue?.o,d);eteindre(reste,d);reste=null;if(B.joue)B.joue.o=null}
 const place=(S,n,x)=>{const c=F[n][0];return S.t0<c?c-(c-S.t0)/S.v+x:S.t0+x}
 const suivre=(S,x)=>{
  let J=B.joue;if(J?.S!==S){J=B.joue={S,n:S.n18,o:null,vu:0,cale:-1,sauts:[0,0]}}
  J.vu=performance.now();if(!entendu())return
  const muet=S.X>=F[J.n][2]&&S.X<(F[J.n][3]??F[J.n][0]);fond(muet?.03:.4)
  const p=place(S,J.n,x);if(!J.o){if(B.vives[J.n]&&(J.parti||x<.05||S.X<F[J.n][0]-.25)){eteindre(reste,.5);reste=null;if(!J.parti)rumeur.taire?.(.14);J.o=poser(J.n,p,p>.03||J.parti?.05:0);J.parti=true}return}
  const e=ici()-J.o.i+J.o.de-p;if(abs(e)>(muet?.028:.25)&&J.sauts[+muet]<3+muet&&ici()-J.cale>.12&&p<F[J.n][1]-.1){J.cale=ici();J.sauts[+muet]++;eteindre(J.o,.03);J.o=poser(J.n,p,muet?.012:.04)}
 }
 const fond=k=>{if((rumeur.fond??1)===k)return;rumeur.fond=k;try{rumeur.respirer?.(0)}catch{}}
 const debut=A.debut,pas=A.pas,fin=A.fin
 A.debut=(p,d,cle=A.de(p))=>{
  if(B.joue)quitter();const n=B.nom(cle,A.version(cle,d),p),la=!!n&&!!(B.vives[n]||B.octets[n]||enRoute===n);B.sourd=la;let S;try{S=debut(p,d,cle)}finally{B.sourd=dansPas&&la}
  S.n18=la?n:null;if(la){suivre(S,0);if(!B.vives[n])B.vouloir([n])}return S
 }
 A.pas=(p,x,k)=>{const S=A.en;if(!S?.n18||S.p!==p)return pas(p,x,k);if(!B.vives[S.n18]&&!B.joue?.parti&&x>1.1){S.n18=null;B.joue=null;B.sourd=false;fond(1);return pas(p,x,k)}
  const de=B.sourd;B.sourd=true;try{pas(p,x,k)}finally{B.sourd=de}if(k>0)suivre(S,x)}
 const quitter=()=>{const J=B.joue;B.joue=null;B.sourd=false;fond(1);if(!J?.o)return;if(J.S.X>J.S.E.T-.35){eteindre(reste,.3);reste=J.o}else eteindre(J.o,.22)}
 A.fin=p=>{const S=A.en;fin(p);if(B.joue&&A.en!==B.joue.S)quitter()}
 let dansPas=false,H=null;const image=step;step=d=>{dansPas=true;B.sourd=!!(B.joue||H?.o);try{image(d)}finally{dansPas=B.sourd=false}}
 B.geste=(nom,force=1)=>{
  if(B.joue)return true;if(A.en&&!A.en.n18)return false
  const seul=nom==='fer',v=B.vives[seul?'fer':'gestes'];if(!v||!entendu())return false
  return morceau(v,seul?[0,F.fer[1]]:B.gestes[nom],force)
 }
 const morceau=(v,[de,d],force)=>{try{const q=sound.createBufferSource(),g=sound.createGain();q.buffer=v.b;g.gain.value=force;q.connect(g);g.connect(vers());q.start(ici()+.004,v.de+de,d);q.onended=()=>g.disconnect()}catch{return false}return true}
 B.voix=(nom,force=1)=>{const v=B.vives.gestes,G=B.gestes[nom];return !!v&&!!G&&entendu()&&morceau(v,G,force)}
 const S9=parade.son,vieux={...S9},un=(k,nom,f=v=>v)=>{S9[k]=(...l)=>{if(!B.geste(nom,f(...l)))vieux[k](...l)}}
 un('tambour','tambour',(v=1)=>.85*v);un('coeur','coeur',(v=1)=>v);un('etoffe','etoffe',(v=1)=>v);un('fer','fer');un('montee','montee',(d,v=.13)=>min(1,v*8))
 {const p0=parade.pouls;parade.pouls=(x,b9,s)=>{if(!B.vives.gestes||A.en&&!A.en.n18)return p0(x,b9,s);const n=floor(x/b9+1e-6);if(n===s.pouls)return;s.pouls=n;if(n>0&&!B.joue&&!reste)B.geste(n%2?'pouls2':'pouls')}}
 B.muet=f=>{const de=B.sourd,n=quiEntre();B.sourd=!!n&&!!B.vives[n];try{f()}finally{B.sourd=de}}
 const quiEntre=()=>B.nom(A.de(a),entrees9[A.de(a)],a)
 B.herse=x=>{if(H?.non)return false;if(!H){if(!B.vives.herse||!entendu()||!quiEntre()||x>.3){H={non:true};return false}H={o:poser('herse',x,x>.03?.05:0)}}else if(H.o){const e=ici()-H.o.i+H.o.de-x;if(abs(e)>.13&&x<4){eteindre(H.o,.03);H.o=poser('herse',x,.03)}}H.vu=performance.now();return true}
 B.tient=()=>!!H?.o
 B.herseFinie=()=>{if(H?.o){eteindre(reste,.1);reste=H.o}H=null}
 listeners.push((name,e)=>{
  if(name==='entree'&&e.acte==='passe'){B.eteindre(.25);eteindre(H?.o,.25);H=null}
  if(name==='round'){H=null;if(!stage)B.eteindre(.2)}
  if(name==='round'||name==='end'||name==='town'||name==='ready'||name==='essai'){voulus=[];B.veiller()}
 })
 if(typeof setInterval==='function'&&typeof document==='object'&&typeof performance==='object'){
  setInterval(()=>{const n=performance.now(),J=B.joue;if(J?.o&&n-J.vu>240){eteindre(J.o,.08);J.o=null}if(H?.o&&n-H.vu>240){eteindre(H.o,.08);H.o=null}if(J&&!J.o&&!A.en){B.joue=null;fond(1)}},120)
  setInterval(()=>{if(!document.hidden&&!B.joue)B.veiller()},900)
 }
}
//@@ machinerie.js
'use strict'
const machinerie18={vague:{value:null},pied:{value:null},grandes:{}}
if(!R.software&&layered){
 const M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{etape,alea}=A.outils
 M18.vague.value=new T.Vector4(0,0,.2,1);M18.pied.value=new T.Vector4(9,0,0,0)
 coulisses.file.push(()=>{
  const faits=new Set(),mal=[],change=(s,de,vers)=>{if(!s.includes(de))mal.push(de.slice(0,40));return s.replace(de,vers)}
  for(const q of tribunes.secteurs)for(const m of q.peuple||[]){if(faits.has(m)||!m.onBeforeCompile)continue;faits.add(m);const f0=m.onBeforeCompile,k0=m.customProgramCacheKey;m.customProgramCacheKey=()=>k0.call(m)+'+18';m.needsUpdate=true;m.onBeforeCompile=(s,r)=>{
   f0.call(m,s,r);s.uniforms.uVague18=M18.vague;s.uniforms.uPied18=M18.pied;let v=s.vertexShader
   v=change(v,'vec3 teinte(float c)',`uniform vec4 uVague18,uPied18;
    float loin18(float h){return atan(sin(h-uVague18.x),cos(h-uVague18.x))*(uVague18.w<0.?-1.:1.);}
    float vague18(float h){float e=loin18(h);return uVague18.y*(e>0.?smoothstep(uVague18.z,0.,e):smoothstep(-uVague18.z*abs(uVague18.w),-uVague18.z*.4,e));}
    float crete18(float h){float e=loin18(h)/uVague18.z+.45;return uVague18.y*exp(-e*e*1.3);}
    vec3 teinte(float c)`)
   v=change(v,'vague=uOla.y*smoothstep(.62,.0,ecart(h,uOla.x));','vague=max(uOla.y*smoothstep(.62,.0,ecart(h,uOla.x)),vague18(h)),reflet18=crete18(h-.035*(fract(phase*2.9)-.5));float u18=(uPied18.x-.035*fract(phase*5.3)-.05*ecart(h,uPied18.z))/.27,saut18=uPied18.y*(1.-.8*step(6.5,metier)*step(metier,7.5))*max(0.,4.*u18*(1.-u18))*step(0.,u18)*step(u18,1.);')
   v=change(v,'float debout=max(1.-etat.x,','float debout=max(max(1.-etat.x,uPied18.w*step(fract(phase*3.7),.94)),')
   v=change(v,'q.y+=debout*.2+bond+.06*sursaut;','q.y+=debout*.2+bond+.06*sursaut+saut18+.30*reflet18*(1.-.8*noble);')
   v=change(v,'float o=clarte*etat.w;vA=c*o;','vec3 o=clarte*etat.w*(vec3(1.)+reflet18*vec3(1.7,1.25,.65)+.85*vague18(h));vA=c*o;')
   s.vertexShader=v;if(mal.length&&!M18.mal){M18.mal=mal;console.error('machinerie : le public a changé',mal.join(' | '))}}}
 })
 M18.azimut=(q,o=R9.oeil,r=23)=>{const dx=q.x-o.x,dz=q.z-o.z,a9=dx*dx+dz*dz||1e-6,b9=o.x*dx+o.z*dz,k=(sqrt(max(0,b9*b9-a9*(o.x*o.x+o.z*o.z-r*r)))-b9)/a9;return atan2(o.x+dx*k,o.z+dz*k)}
 M18.calme=()=>{M18.vague.value.set(0,0,.2,1);M18.pied.value.set(9,0,0,0)}
 M18.humeur=(v,chut=0)=>{tribunes.joie[0]=tribunes.joie[1]=v;tribunes.chut=chut}
 {const a0=animate;animate=function(p,d){a0(p,d);const S=A.en;if(S?.p===p&&S.E.apres)S.E.apres(p,S,S.X,d)}}
 {const g0=gait,ha=V(),ch=V(),ge=V(),pl=V(),ax=V();gait=function(p,d,X,Z,height,flop){
   const J=p.jambes18;if(!J){g0(p,d,X,Z,height,flop);return}p.pelvis=mix(p.pelvis,0,.2);p.bond=0;const cs=cos(p.h),sn=sin(p.h)
   for(const l of p.legs){const q=J[l.f<0?0:1],{leg,knee,foot,f}=l,x=cs*(q.x-p.x)-sn*(q.z-p.z),z=sn*(q.x-p.x)+cs*(q.z-p.z);leg.rotation.y=0;leg.position.set(f*.222,0,0);ha.set(p.body.position.x*.66,height+.025,p.body.position.z*.72);ch.set(x-f*.222,.151+q.y+level(q.x,q.z)-p.floor,z)
    ax.copy(ch).sub(ha);const L9=ax.length(),bas=ch.y;let peler=0;if(L9>.655){ch.copy(ha).addScaledVector(ax,.655/L9);ax.copy(ch).sub(ha);if(q.y<.03)peler=Math.asin(clamp((ch.y-bas)/.24,0,.7))}
    pl.set(0,0,-1).projectOnPlane(ge.copy(ax).normalize()).normalize();ge.copy(ha).lerp(ch,.5).addScaledVector(pl,sqrt(max(.002,.34**2-ax.lengthSq()/4)))
    knee.position.copy(ge);l.b.knee.position.copy(ge);foot.position.copy(ch);foot.rotation.set((q.rx||0)-peler,-.08*f,0);jamber13(p,l,ha,ge,ch,pl);if(l.perdu){l.cap.position.copy(ge);l.cap.quaternion.copy(l.thigh.quaternion)}l.px=q.x;l.pz=q.z;l.heading=p.h;l.swing=null}}}
 {const l0=lookAlive;lookAlive=(p,d)=>{l0(p,d);const k=p.regard18;if(k&&p.lids){p.lids.lid.value.set(k[2],k[0],k[1]);p.lids.mood.value.set(k[3],k[4],0,0)}}}
 const qA=new T.Quaternion(),qB=new T.Quaternion(),eA=new T.Euler(),vA=V(),mA=new T.Matrix4(),un9=V(1,1,1)
 const extremes=g=>{const P=g.attributes.position,L=new Set();for(let i=0;i<40;i++){const y=1-2*(i+.5)/40,r=sqrt(1-y*y),h=i*2.39996,d=[r*cos(h),r*sin(h),y];let m=-9,ou=0;for(let k=0;k<P.count;k++){const v=P.getX(k)*d[0]+P.getY(k)*d[1]+P.getZ(k)*d[2];if(v>m){m=v;ou=k}}L.add(ou)}return new Float32Array([...L].flatMap(k=>[P.getX(k),P.getY(k),P.getZ(k)]))}
 const plusBas=(p,m)=>{const B=m.geometry.userData.extremes18??=extremes(m.geometry),E=m.matrixWorld.elements;let bas=9;for(let i=0;i<B.length;i+=3){const x=E[0]*B[i]+E[4]*B[i+1]+E[8]*B[i+2]+E[12],y=E[1]*B[i]+E[5]*B[i+1]+E[9]*B[i+2]+E[13],z=E[2]*B[i]+E[6]*B[i+1]+E[10]*B[i+2]+E[14];bas=min(bas,y-level(x,z))}return bas}
 M18.pointer=(p,cap,haut,{tour=0,sol=0,mord=.015}={})=>{
  const main=p.sword.parent,m=p.weapons?.[p.weapon]?.children[0];if(!main||main===world||!p.sword.visible)return;main.updateWorldMatrix(true,false);main.getWorldQuaternion(qB).invert()
  const poser=h=>{p.sword.quaternion.copy(qB).multiply(qA.setFromEuler(eA.set(h,cap,tour,'YXZ')))};poser(haut)
  if(sol>0&&m){let h=haut;for(let i=0;i<4;i++){p.sword.updateWorldMatrix(false,true);const e=plusBas(p,m)+mord;if(abs(e)<.002)break;h=clamp(h-Math.asin(clamp(e/(allonge9[p.weapon]||1.3),-.6,.6)),-1.5,1.4);poser(h)}poser(mix(haut,h,sol))}
  if(figurines.pret)tenir(p,0)
 }
 const vD=V(),vN=V();M18.relever=(p,marge=.02)=>{const m=p.weapons?.[p.weapon]?.children[0],main=p.sword.parent;if(!m||!p.sword.visible||main===world)return;for(let i=0;i<4;i++){p.sword.updateWorldMatrix(true,true);const e=plusBas(p,m)-marge;if(e>-.002)return;vD.set(0,0,-1).transformDirection(p.sword.matrixWorld);vN.set(-vD.z,0,vD.x);if(vN.lengthSq()<1e-4)return;main.getWorldQuaternion(qB).invert();vN.normalize().applyQuaternion(qB);p.sword.quaternion.premultiply(qA.setFromAxisAngle(vN,Math.asin(clamp(-e/(allonge9[p.weapon]||1.3),0,.6))))}}
 const vB=V();M18.sommet=(m,v)=>{const B=m.geometry.userData.extremes18??=extremes(m.geometry);let h=-99;for(let i=0;i<B.length;i+=3){vB.set(B[i],B[i+1],B[i+2]).applyMatrix4(m.matrixWorld);if(vB.y>h){h=vB.y;v.copy(vB)}}return v}
 M18.ficher=(p,S)=>{p.sword.updateWorldMatrix(true,false);S.fiche18=p.sword.matrixWorld.clone()}
 const tenirLa=(o,M,k)=>{o.parent.updateWorldMatrix(true,false);if(k<1)qB.copy(o.quaternion);mA.copy(o.parent.matrixWorld).invert().multiply(M).decompose(o.position,o.quaternion,vA);if(k<1){o.position.multiplyScalar(k);o.quaternion.slerpQuaternions(qB,qA.copy(o.quaternion),k)}}
 M18.garder=(p,S,k=1)=>{if(!S.fiche18||p.sword.parent===world)return;tenirLa(p.sword,S.fiche18,k)}
 M18.rendreArme=(p,S)=>{if(S)S.fiche18=null;p.sword.position.set(0,0,0);p.sword.scale.copy(un9)}
 const enfonce={hammer:.05,axe:.10,spear:.24}
 M18.planter=(p,S,[x,,z],{cap=0,haut=-1.46,mord}={})=>{
  const m=p.weapons?.[p.weapon]?.children[0],q=new T.Quaternion().setFromEuler(eA.set(haut,S.h+cap,0,'YXZ')),l=V(0,0,-(allonge9[p.weapon]||1.3)).applyQuaternion(q),o=V(x-l.x,S.sol+1.4,z-l.z),M=S.fiche18=new T.Matrix4().compose(o,q,un9);if(!m)return M
  M18.garder(p,S);p.sword.updateWorldMatrix(false,true);o.y-=plusBas(p,m)+(mord??enfonce[p.weapon]??.16);return M.compose(o,q,un9)}
 M18.planterEcu=(p,S,[x,,z],{cap=0,penche=.18,mord=.07}={})=>{
  const m=p.worn?.ecu?.m,q=new T.Quaternion().setFromEuler(eA.set(penche,S.h+cap,0,'YXZ')),o=V(x,S.sol+.6,z),M=S.ecu18=new T.Matrix4().compose(o,q,un9);S.bras18??=p.shield.position.clone();if(!m)return M
  M18.garderEcu(p,S);p.shield.updateWorldMatrix(false,true);o.y-=plusBas(p,m)+mord;return M.compose(o,q,un9)}
 M18.garderEcu=(p,S)=>{if(S.ecu18&&p.shield.parent!==world)tenirLa(p.shield,S.ecu18,1)}
 M18.rendreEcu=(p,S)=>{if(!S?.bras18)return;p.shield.position.copy(S.bras18);p.shield.quaternion.identity();p.shield.scale.copy(un9);S.ecu18=S.bras18=null}
 M18.montrerEcu=(p,k)=>{const o=p.shield;if(k<.01||!o.visible||o.parent!==p.hands[0].hand)return;o.updateWorldMatrix(true,false);vD.set(0,0,-1).transformDirection(o.matrixWorld);vN.setFromMatrixPosition(o.matrixWorld);const e=angleDiff(atan2(R9.oeil.x-vN.x,R9.oeil.z-vN.z),atan2(vD.x,vD.z)),h=clamp(e*.75,-.62,.62)*k;o.parent.getWorldQuaternion(qB).invert();o.quaternion.premultiply(qA.setFromAxisAngle(vN.set(0,1,0).applyQuaternion(qB),h))}
 const vX=V(1,0,0);M18.serrer=(p,qD,qG)=>{if(!figurines.pret||!p.sword.visible)return;for(const [m,o,q,x] of [[p.hands[1],p.sword,qD,0],[p.hands[0],p.shield,qG,-PI/2]]){if(!q||o.parent!==m.hand)continue;m.hand.getWorldQuaternion(qB).invert();o.quaternion.copy(qB).multiply(q);if(x)o.quaternion.multiply(qA.setFromAxisAngle(vX,x))}tenir(p,0)}
 const doigts=new WeakMap(),PH=[{d:[-.038,-.085],f:[-.095,-.012],a:.20},{d:[-.080,-.020],f:[-.075,.070],a:.13},{d:[-.068,.062],f:[.030,.088],a:.22}]
 M18.index=G=>{
  let g=doigts.get(G);if(g)return g;const J=G.attributes.skinIndex,P=G.attributes.position,X=G.index,N=G.attributes.normal,D=G.attributes.dye,T9=[],os=joints.indexOf('fistR');for(let i=0;i<X.count;i+=3)if(J.getX(X.getX(i))===os)T9.push([X.getX(i),X.getX(i+1),X.getX(i+2)])
  const cle=i=>P.getX(i).toFixed(4)+P.getY(i).toFixed(4)+P.getZ(i).toFixed(4),pere=new Map(),tete=k=>{while(pere.get(k)!==k)k=pere.get(k);return k};for(const q of T9){const K=q.map(cle);for(const k of K)if(!pere.has(k))pere.set(k,k);for(const k of K)pere.set(tete(k),tete(K[0]))}
  const boites=new Map();for(const q of T9){const r=tete(cle(q[0])),b=boites.get(r)||boites.set(r,{lo:[9,9,9],hi:[-9,-9,-9]}).get(r);for(const i of q)[P.getX(i),P.getY(i),P.getZ(i)].forEach((v,c)=>{b.lo[c]=min(b.lo[c],v);b.hi[c]=max(b.hi[c],v)})}
  let trouves=0;for(const b of boites.values()){b.ph=b.lo[0]>-.112&&b.hi[0]<-.045&&b.lo[1]>-.125&&b.hi[1]-b.lo[1]<.13?b.hi[2]<.004&&b.lo[2]>-.102&&b.lo[1]<-.09?0:b.lo[2]>.03?2:b.hi[2]>.05&&b.lo[2]<0?1:-1:-1;if(b.ph>=0)trouves|=1<<b.ph}
  const entier=trouves===7,p9=[],n9=[],d9=[],s9=[],chaine=[];{let y=PH[0].d[0],z=PH[0].d[1],cumul=0;for(const h of PH){const l=hypot(h.f[0]-h.d[0],h.f[1]-h.d[1]),a0=atan2(h.f[1]-h.d[1],h.f[0]-h.d[0]);cumul+=h.a;const a1=PI-cumul;chaine.push({y,z,w:a1-a0,dy:h.d[0],dz:h.d[1]});y+=cos(a1)*l;z+=sin(a1)*l}}
  const pose=(i,h,G9=G)=>{const P9=G9.attributes.position,N9=G9.attributes.normal,D9=G9.attributes.dye;let x=P9.getX(i),y=P9.getY(i),z=P9.getZ(i),a=N9.getX(i),b=N9.getY(i),c=N9.getZ(i);if(h>=0){const q=chaine[h],co=cos(q.w),si=sin(q.w),u=y-q.dy,v=z-q.dz;y=q.y+co*u-si*v;z=q.z+si*u+co*v;const e=co*b-si*c;c=si*b+co*c;b=e}p9.push(x,y,z);n9.push(a,b,c);d9.push(D9.getX(i),D9.getY(i),D9.getZ(i));s9.push(os,0,0,0)}
  for(const q of T9){const h=entier?boites.get(tete(cle(q[0]))).ph:-1;for(const i of q)pose(i,h)}
  if(!entier){const F=figurine('suit',0)||G,X2=F.index,J2=F.attributes.skinIndex,P2=F.attributes.position,ton=D.getX(T9[0]?.[0]||0);for(let i=0;i<X2.count;i+=3){const K=[0,1,2].map(k=>X2.getX(i+k));if(J2.getX(K[0])!==os)continue;const c=[0,1,2].map(k=>K.reduce((s,j)=>s+P2.array[j*3+k],0)/3),h=c[0]>-.050||c[0]<-.103||c[1]>.03?-1:c[2]>.045&&c[1]>-.085?2:c[2]>-.012&&c[1]<-.045&&c[2]<.08?1:c[2]>-.098&&c[1]<-.03&&c[2]<-.004?0:-1;if(h<0)continue;const n=d9.length/3;for(const j of K)pose(j,h,F);for(let k=n;k<n+3;k++)d9[k*3]=ton}}
  g=new T.BufferGeometry();for(const [k,x,w] of [['position',p9,3],['normal',n9,3],['dye',d9,3],['skinIndex',s9,4]])g.setAttribute(k,new T.Float32BufferAttribute(x,w));g.userData.entier=entier;doigts.set(G,g);return g
 }
 let main18=null;coulisses.file.push(()=>{main18=M18.main=new T.Mesh(new T.BufferGeometry(),a.cloak);main18.frustumCulled=false;main18.castShadow=true;main18.visible=false})
 const xA=V(),yA=V(),zA=V()
 M18.lever=(p,axe,dos)=>{const m=main18,o=p.hands[1];if(!m||p.outfit!=='armure'||!p.suit?.geometry)return false;if(m.parent!==p.body)p.body.add(m);m.geometry=M18.index(p.suit.geometry);m.material=p.suit.material;m.visible=true;yA.copy(axe).normalize().negate();zA.copy(dos).negate();zA.addScaledVector(yA,-zA.dot(yA)).normalize();xA.crossVectors(yA,zA);m.quaternion.setFromRotationMatrix(mA.makeBasis(xA,yA,zA));m.position.copy(o.hand.position);o.b.fist.scale.set(.001,.001,.001);return true}
 M18.baisser=p=>{if(main18?.parent){main18.parent.remove(main18);main18.visible=false}p.hands[1].b.fist.scale.set(1,1,1)}
 const grande=k=>!!M18.grandes[k]&&A.en?.cle===k&&!!L[k].court&&A.en.E===L[k]
 {const a0=parade.aide;parade.aide=k=>k===undefined?(grande(A.en?.cle)?(A.en.flou18||0)>.02:a0()):grande(k)?false:a0(k)}
 if(typeof coiffe13==='object'){const h0=coiffe13.pour.has.bind(coiffe13.pour);coiffe13.pour.has=k=>h0(k)||grande(k)}
 {const p0=parade.prises;parade.prises=(p,...q)=>{const k=A.de(p);if(!M18.grandes[k])return p0(p,...q);if(A.longue(p))return [];const E=L[k];if(!E?.court)return p0(p,...q);L[k]=E.court;try{return p0(p,...q)}finally{L[k]=E}}}
 {const v0=A.vue;A.vue=(p,x,cote)=>{const r=v0(p,x,cote);if(grande(A.en?.cle)||M18.grandes[A.en?.cle]){const y=level(r.p[0],r.p[2])+.11;if(r.p[1]<y)r.p[1]=y}return r}}
 M18.nettete=S=>{parade.flou=S.flou18||0;if(parade.sujet&&S.flou18>.02)Object.assign(parade.sujet,{d:S.point18||0,r:4.4})}
 M18.sable=(cle,u,{tete='',hauteur='return 0.;',couleur='return vec3(1.);',mouille='',fondu=0})=>{
  const q=piste.sol.material,m=new T.MeshLambertMaterial({color:0xffffff,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),F=`${tete}\nfloat haut18(vec2 P,vec2 q){${hauteur}}`;m.customProgramCacheKey=()=>'sable18'+cle
  m.onBeforeCompile=(s,r)=>{q.onBeforeCompile.call(m,s,r);Object.assign(s.uniforms,u);const mal=[],change=(t9,de,vers)=>{if(!t9.includes(de))mal.push(de);return t9.replace(de,vers)}
   s.vertexShader=change(change(s.vertexShader,'void main() {',`attribute vec2 trait;varying vec2 vTrait;${F}\nvoid main() {`),'#include <begin_vertex>','#include <begin_vertex>\nvTrait=trait;transformed.y+=haut18((modelMatrix*vec4(position,1.)).xz,trait);')
   let f9=change(s.fragmentShader,'void main() {',`varying vec2 vTrait;${F}\nvec3 ton18(vec2 P,vec2 q){${couleur}}${mouille?`\nfloat eau18(vec2 P,vec2 q){${mouille}}`:''}\nvoid main() {`)
   f9=change(f9,'NmS=normalize(vec3(dh.x*dPy.y-dh.y*dPx.y,det,dh.y*dPx.x-dh.x*dPy.x)*sign(det));','NmS=normalize(vec3(dh.x*dPy.y-dh.y*dPx.y,det,dh.y*dPx.x-dh.x*dPy.x)*sign(det));{vec2 tx=dFdx(vTrait),ty=dFdy(vTrait);float dt=dPx.x*dPy.y-dPx.y*dPy.x,h0=haut18(P,vTrait),e9=.006;if(abs(dt)>1e-12){vec2 qx=(tx*dPy.y-ty*dPx.y)/dt,qz=(ty*dPx.x-tx*dPy.x)/dt;vec2 g9=vec2(haut18(P+vec2(e9,0.),vTrait+qx*e9),haut18(P+vec2(0.,e9),vTrait+qz*e9))-h0;NmS=normalize(vec3(NmS.x-NmS.y*g9.x/e9,NmS.y,NmS.z-NmS.y*g9.y/e9));}}');f9=change(f9,'diffuseColor.rgb=mix(sableC,dallage,inc*.93);','diffuseColor.rgb=mix(sableC,dallage,inc*.93)*ton18(P,vTrait);')
   if(fondu)f9=f9.replace('void main() {','void main() {\n{float b18=max(abs(vTrait.x),abs(vTrait.y))+.46*(texture2D(uVoile,vLieu.xz*.55).r-.5)+.14*(texture2D(uVoile,vLieu.xz*3.1).g-.5);if(b18>.90-.16*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}')
   if(mouille)f9=change(f9,',flaque=smoothstep(.80,.88,mouille);',';mouille=max(mouille,eau18(P,vTrait));float flaque=smoothstep(.80,.88,mouille);')
   if(mouille)f9=f9.replace('-mouille*.35);','-mouille*.35)*(1.-smoothstep(.40,.72,eau18(P,vTrait)));')
   s.fragmentShader=f9;if(mal.length)console.error('machinerie : le sable a changé',mal.join(' | '))}
  return m}
 const uCentre={value:new T.Vector4()},uOnde={value:new T.Vector4(0,0,0,5)};let onde18=null
 coulisses.file.push(()=>{
  const V9=[],P=[],N9=[],I=[],nt=108,L9=[];for(let j=0;j<=13;j++)L9.push([0,j/13]);for(let j=0;j<=26;j++)L9.push([1,j/26]);L9.forEach(([q,v],j)=>{for(let i=0;i<=nt;i++){const h=i*tau/nt;P.push(sin(h),0,cos(h));N9.push(0,1,0);V9.push(q,v);if(j<L9.length-1&&L9[j+1][0]===q&&i<nt){const a=j*(nt+1)+i,b=a+nt+1;I.push(a,b,a+1,a+1,b,b+1)}}})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('trait',new T.Float32BufferAttribute(V9,2));g.setIndex(I)
  const m=M18.sable('onde',{uCentre,uOnde,uBlanc:fumees.blanc},{tete:`uniform float uBlanc;uniform vec4 uCentre,uOnde;
     float cret18(float d,float l){return d>0.?exp(-d*d/(l*l*.45)):exp(-d*d/(l*l*1.9));}`,
    hauteur:`vec2 v=P-uCentre.xz;float r=length(v),n=textureLod(uVoile,P*.55,0.).r,k=mix(textureLod(uVoile,P*3.7,0.).g,textureLod(uVoile,P*1.3,0.).g,uBlanc),d=r-uOnde.x-(n-.5)*.34;float o=uOnde.y*(cret18(d,.36)*(.62+.76*n)*(.86+.28*k)+.34*cret18(d+1.05,.30)*(.5+n)+.15*cret18(d+1.95,.26));
     float l=smoothstep(.74,1.15,r)*smoothstep(uOnde.w,uOnde.w*.52,r)*smoothstep(-.35,-1.1,d),e=.5+.5*cos((r+(n-.5)*.20)*15.7);return .0035+o+uOnde.z*l*e*e*(.35+1.15*n)*(.8+.4*k);`,
    couleur:'float h=haut18(P,q)-.0035;return mix(vec3(1.),mix(vec3(.88,.82,.78),vec3(1.),uBlanc),clamp(h*7.,0.,.7));'})
  const f0=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{f0(s,r);s.vertexShader=s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat r18=trait.x<.5?(uOnde.z<.001?0.:mix(.62,uOnde.w,trait.y)):max(.30,uOnde.x+mix(-uCentre.w,.95,trait.y));transformed.xz=uCentre.xz+position.xz*r18;transformed.y=uCentre.y;').replace('haut18((modelMatrix*vec4(position,1.)).xz,trait)','haut18(transformed.xz,trait)')
   s.fragmentShader=s.fragmentShader.replace('void main() {','void main() {\nif(length(vLieu.xz)>20.35)discard;')}
  onde18=M18.nappe=new T.Mesh(g,m);onde18.receiveShadow=true;onde18.userData.sol18=true;onde18.frustumCulled=false;onde18.visible=false;world.add(onde18)})
 M18.rider=(ou,front=0,haut=0,rides=0,{jusque=5.4,traine=2.35}={})=>{if(!onde18)return;ou=haut>.001||rides>.001?ou:null;onde18.visible=!!ou;if(ou){uCentre.value.set(ou[0],ou[1],ou[2],traine);uOnde.value.set(front,haut,rides,jusque)}}
 let feu18=null;coulisses.file.push(()=>{feu18=M18.etoile=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,uniforms:{ou:{value:V()},k:{value:new T.Vector2(1,1)},teinte:{value:new T.Color()}},
  vertexShader:'uniform vec3 ou;uniform vec2 k;varying vec2 q;void main(){q=position.xy;vec4 v=viewMatrix*vec4(ou,1.);v.xyz*=1.-.12/max(.3,-v.z);v.xy+=q*k.x;gl_Position=projectionMatrix*v;}',
  fragmentShader:'uniform vec2 k;uniform vec3 teinte;varying vec2 q;void main(){float r=length(q),c=exp(-r*r*46.)+.30*exp(-r*r*7.)*(1.-r),b=exp(-abs(q.x)*46.)*exp(-abs(q.y)*4.2)+exp(-abs(q.y)*46.)*exp(-abs(q.x)*4.2);float e=(c+b*.9)*smoothstep(1.,.55,r)*k.y;if(e<.004)discard;gl_FragColor=vec4(mix(teinte,vec3(1.),min(1.,c*.9))*e,1.);}'}));feu18.frustumCulled=false;feu18.renderOrder=6;feu18.visible=false;world.add(feu18)})
 M18.eclat=(q,taille,force=1,couleur=0xffd890)=>{if(!feu18)return;feu18.visible=taille>.01&&force>.01;if(!feu18.visible)return;const u=feu18.material.uniforms;u.ou.value.copy(q);u.k.value.set(taille,force);u.teinte.value.setHex(couleur)}
 M18.ici=(S,q)=>{const x=q.x-S.x,z=q.z-S.z,c=cos(S.h),s=sin(S.h);return [x*c-z*s,-x*s-z*c,q.y-S.sol]}
 {const oeil=new T.PerspectiveCamera(),av=V(),ht=V(),dr=V(),ar=V(),v4=new T.Vector4(),m4=new T.Matrix4(),moitie=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ton=new T.Color();oeil.matrixAutoUpdate=oeil.matrixWorldAutoUpdate=false
  const U9=M18.mire={uMire:{value:null},uMireM:{value:new T.Matrix4()},uMireF:{value:null},uMireD:{value:new T.Matrix4()},uMireO:{value:V()},uMireK:{value:new T.Vector2()}},rts=[null,null]
  const cadrer=(y,bords,marge)=>{const E=camera.matrixWorld.elements;ht.set(E[4],-E[5],E[6]);ar.set(E[8],-E[9],E[10]);dr.crossVectors(ht,ar).normalize();ht.crossVectors(ar,dr);oeil.matrixWorld.makeBasis(dr,ht,ar).setPosition(E[12],2*y-E[13],E[14]);oeil.matrixWorldInverse.copy(oeil.matrixWorld).invert();m4.multiplyMatrices(camera.projectionMatrix,oeil.matrixWorldInverse)
   let x0=9,x1=-9,y0=9,y1=-9;for(const [x,z] of bords){v4.set(x,y,z,1).applyMatrix4(m4);const w=max(.05,v4.w),X=clamp(v4.x/w,-1.1,1.1),Y=clamp(v4.y/w,-1.1,1.1);x0=min(x0,X);x1=max(x1,X);y0=min(y0,Y);y1=max(y1,Y)}
   const mx=(x1-x0)*marge+.02,my=(y1-y0)*marge+.02;x0-=mx;x1+=mx;y0-=my;y1+=my;const sx=2/(x1-x0),sy=2/(y1-y0);oeil.projectionMatrix.set(sx,0,0,-(x0+x1)/(x1-x0),0,sy,0,-(y0+y1)/(y1-y0),0,0,1,0,0,0,0,1).multiply(camera.projectionMatrix);oeil.projectionMatrixInverse.copy(oeil.projectionMatrix).invert()}
  const tirer=(k,W,H,enfants)=>{const rt=rts[k]??=new T.WebGLRenderTarget(W,H,{samples:4,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter}),cible=R.getRenderTarget(),fond=world.background,garde=world.children,lie=world.matrixWorldAutoUpdate,ombres=R.shadowMap.autoUpdate,voile=R.getClearAlpha(),avant=world.onBeforeRender,apres=world.onAfterRender;R.getClearColor(ton)
   const L=[];world.traverseVisible(o=>{if(o.isLight)L.push(o)});world.children=[...L,...enfants];world.background=null;world.matrixWorldAutoUpdate=false;world.onBeforeRender=world.onAfterRender=()=>{};R.setClearColor(0,0);R.shadowMap.autoUpdate=false
   try{R.setRenderTarget(rt);R.clear();R.render(world,oeil)}finally{R.setRenderTarget(cible);world.children=garde;world.background=fond;world.matrixWorldAutoUpdate=lie;world.onBeforeRender=avant;world.onAfterRender=apres;R.setClearColor(ton,voile);R.shadowMap.autoUpdate=ombres}return rt.texture}
  M18.mirer=(S,y,bords,sauf)=>{const p=S.p;if(shadowSun&&!shadowSun.shadow.map)return;p.root.updateMatrixWorld(true)
   if(!U9.uMireF.value){const caches=[...sauf,p.root,p.shadow,skyDome].filter(o=>o?.visible);for(const o of caches)o.visible=false;cadrer(y,bords,.30);try{U9.uMireF.value=tirer(1,512,256,world.children.filter(o=>!o.isLight&&o.visible))}finally{for(const o of caches)o.visible=true}U9.uMireD.value.copy(moitie).multiply(oeil.projectionMatrix).multiply(oeil.matrixWorldInverse);U9.uMireO.value.setFromMatrixPosition(oeil.matrixWorld)}
   cadrer(y,bords,.16);const L=[];p.root.traverseVisible(o=>{if(o.frustumCulled){o.frustumCulled=false;L.push(o)}});try{U9.uMire.value=tirer(0,768,448,[p.root])}finally{for(const o of L)o.frustumCulled=true}U9.uMireM.value.copy(moitie).multiply(oeil.projectionMatrix).multiply(oeil.matrixWorldInverse);U9.uMireK.value.x=1}
  M18.rts18=rts;M18.ternir=()=>{rts.forEach((q,i)=>{q?.dispose();rts[i]=null});U9.uMire.value=U9.uMireF.value=null;U9.uMireK.value.x=0}}
 M18.flouter=(p,oui)=>{const o=oui?land:world;for(const m of [p.root,p.shadow]){if(m.parent!==o)o.add(m);if(oui)m.updateMatrixWorld(true)}}
 M18.bete=(p,cacher)=>{if(p!==a||typeof escorte!=='object'||!escorte.avec)return;const q=pals.get(a);if(q&&cacher)q.g.visible=false}
 {const {mouler,mode,souffle,masse,al}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
  mouler('clameur18',2.1,0.17,2,x=>{for(const [lo,hi,k,a9,d9,r9] of [[420,820,2.3,.045,.75,9],[760,1300,1.9,.030,.62,12],[1500,2300,.85,.025,.50,15],[2500,3600,.45,.03,.40,19],[180,420,1.5,.06,.70,6]])souffle(x,al(0,.05),{a:a9,d:d9*al(.85,1.1),lo:lo*al(.94,1.06),hi:hi*al(.94,1.06),k,rude:r9*al(.8,1.2)})
   for(let i=0;i<20;i++){const q=.02+.9*al(0,1)**1.6,f=al(190,460),d9=al(.07,.16),k=va(.18);for(let h=1;h<5;h++)mode(x,q,f*h*al(.995,1.005),d9*(h<3?1:.6),k*[1,.9,1.1,.6][h-1])}
   for(let i=0;i<3;i++){const q=.25+.6*al(0,1),f=al(1900,2600);masse(x,q,f,f*al(1.25,1.5),al(.10,.18),.10);masse(x,q+.16,f*1.4,f*.9,.12,.08)}})}
 M18.loger=(L9=[a,b].map(p=>[p,A.de(p)]))=>{for(const [p,k] of L9){const G=M18.grandes[k];if(!G||!A.longue(p))continue;if(G.sons?.some(q=>grenier.garnir?.(q)))return true;if(G.preparer?.(p))return true}return false}
 M18.voile=k=>{if(veiled)while(M18.loger([[a,k]]));}
 M18.bruit=(S,k,o)=>R9.bruit(k,S.son9?{...o,vers:S.son9.g}:o)
 coulisses.file.push(()=>{if(typeof aisance!=='object'||!aisance.loge)return;const l0=aisance.loge;aisance.loge=()=>l0()||!!figurines.pret&&!roam.active&&M18.loger()})
 listeners.push(name=>{if(name==='round'&&coulisses.pret)etaler((function*(){while(M18.loger())yield})(),'machinerie')})
 M18.finir=(p,S)=>{M18.calme();M18.baisser(p);M18.rendreArme(p,S);M18.rendreEcu(p,S);S.flou18=0;p.regard18=p.jambes18=null;M18.eclat(null,0);M18.rider(null);M18.flouter(p,false)}
}
//@@ vivats.js
'use strict'
const vivats18={}
if(machinerie18.pointer){
 const U18=vivats18,M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,canal,etape,alea,secousse,boum,clameur,poussiere,onde,bout,grains}=A.outils,doux=R9.doux
 const lin=c=>{const k=new T.Color(c);return [k.r,k.g,k.b]},mele=(p,q,u)=>p.map((v,i)=>mix(v,q[i],u))
 const capeDe=p=>wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,second:p.team,hem:gold}
 class Fleur{constructor(){this.P=[];this.N=[];this.K=[];this.I=[]}
  nappe(L9,c){const n0=this.P.length/3,m=L9[0].length;for(const l of L9)for(const q of l){this.P.push(q[0],q[1],q[2]);this.K.push(...q[3]||c)}for(let j=1;j<L9.length;j++)for(let i=1;i<m;i++){const a=n0+(j-1)*m+i-1,b=a+1,d=a+m,e=d+1;this.I.push(a,d,b,b,d,e)}return this}
  petale({tour,ouvre,l,w,roule=.9,creux=.55,y0=0,r0=.004,nu=4,nv=4,cs,cb,ple=0}){
   const X=[sin(tour),0,cos(tour)],Y=[cos(tour),0,-sin(tour)],L9=[];let r=r0,y=y0,av=0;for(let j=0;j<=nv;j++){const v=j/nv,th=ouvre*v**.7+roule*max(0,(v-.62)/.38)**2;if(j){const dv=v-av;r+=sin(th)*l*dv;y+=cos(th)*l*dv}av=v
    const large=w*sin(PI*(.10+.76*v))**.62,rang=[];for(let i=0;i<=nu;i++){const u=i/nu*2-1,e=u*u,bord=v>.99?-.10*l*e+.03*l*(abs(u)<.2?-1:0):0,x=u*large,q=r-creux*e*large+ple*sin(u*5+v*4)*.12*w*v,c=mele(cs,cb,min(1,(.15+.85*v)*(.75+.25*e)));rang.push([X[0]*q+Y[0]*x,y+bord+.10*w*e*v,X[2]*q+Y[2]*x,c])}L9.push(rang)}
   return this.nappe(L9)}
  tige(Q,r,c,n=5){let av=null;const L9=Q.map(([x,y,z],k)=>Array.from({length:n+1},(_,i)=>{const h=i/n*tau,s=typeof r==='function'?r(k/(Q.length-1)):r;return [x+s*cos(h),y,z+s*sin(h),c]}));return this.nappe(L9)}
  feuille(p,h,l,w,c,pen=.7){const X=[sin(h)*cos(pen),sin(pen),cos(h)*cos(pen)],Y=[cos(h),0,-sin(h)],n=5,L9=[];for(let j=0;j<=n;j++){const v=j/n,e=w*sin(PI*min(1,.06+v*.94))**.8*(1-.25*v);L9.push([-1,0,1].map(u=>[p[0]+X[0]*l*v+Y[0]*e*u,p[1]+X[1]*l*v-.35*l*v*v+(u?.22*e:-.05*e),p[2]+X[2]*l*v+Y[2]*e*u,mele(c,[c[0]*1.7,c[1]*1.6,c[2]*1.5],u?.75:0)]))}return this.nappe(L9)}
  geometrie(){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(this.P,3));g.setAttribute('color',new T.Float32BufferAttribute(this.K,3));g.setIndex(this.I);g.computeVertexNormals();return g}
 }
 const rose18=()=>{const F=new Fleur(),r=dice(71),s=lin(0x5c0510),b=lin(0xd0142c),b2=lin(0xee4a52),v=lin(0x2f5a1f),v2=lin(0x1f4417)
  for(let i=0;i<3;i++)F.petale({tour:i*tau/3+.3,ouvre:-.06,l:.078,w:.040,roule:.35,creux:1.1,r0:.006,y0:.010,cs:s,cb:mele(s,b,.65),nu:4,nv:4})
  for(let i=0;i<4;i++)F.petale({tour:i*tau/4+.9+r(-.1,.1),ouvre:.20,l:.092,w:.052,roule:.75,creux:.85,r0:.012,cs:s,cb:b,nu:4,nv:4})
  for(let i=0;i<5;i++)F.petale({tour:i*tau/5+.2+r(-.12,.12),ouvre:.52+r(-.05,.05),l:.104,w:.062,roule:1.15,creux:.60,r0:.012,cs:mele(s,b,.3),cb:mele(b,b2,.55),nu:4,nv:5,ple:.6})
  for(let i=0;i<5;i++)F.petale({tour:i*tau/5+.85+r(-.12,.12),ouvre:1.02+r(-.08,.08),l:.108,w:.066,roule:1.35,creux:.42,r0:.010,cs:mele(s,b,.45),cb:b2,nu:4,nv:5,ple:1})
  for(let i=0;i<5;i++)F.feuille([.008*sin(i*tau/5),.004,.008*cos(i*tau/5)],i*tau/5+.4,.062,.011,v,-.25)
  const T9=Array.from({length:8},(_,i)=>{const u=i/7;return [.050*u*u,-.36*u,.022*sin(u*2.4)]});F.tige([[0,.006,0],...T9.slice(1)],u=>.0125-.0045*u,v2,6)
  for(const [k,h] of [[2,.4],[4,2.9]])F.feuille(T9[k],h,.026,.0055,v2,.5);for(const [k,h,l] of [[3,1.2,.13],[3,2.0,.10],[5,4.2,.12]])F.feuille(T9[k],h,l,.030,v,.35)
  return F.geometrie()}
 const fleur18=()=>{const F=new Fleur(),s=[.30,.30,.30],b=[1,1,1],v=lin(0x2f5a1f);for(let i=0;i<5;i++)F.petale({tour:i*tau/5,ouvre:.95,l:.100,w:.060,roule:.9,creux:.35,cs:s,cb:b,nu:2,nv:3});for(let i=0;i<4;i++)F.petale({tour:i*tau/4+.5,ouvre:.30,l:.080,w:.046,roule:.6,creux:.7,cs:s,cb:[.86,.86,.86],nu:2,nv:2})
  F.tige([[0,.004,0],[.006,-.10,0],[.020,-.21,.004]],.0085,v,3);F.feuille([.008,-.11,0],1.1,.095,.026,v,.4);return F.geometrie()}
 const uX={value:-9},uSol={value:0},VOL=`uniform float uX,uSol;attribute vec4 depart,but,robe;
  float h18(float n){return fract(sin(n*12.9898)*43758.5453);}
  vec3 lieu18(float t,vec4 d,vec4 b){float u=clamp((t-d.w)/b.w,0.,1.),h=1.25*b.w*b.w;vec3 p=mix(d.xyz,b.xyz,u*(1.12-.12*u));p.y=mix(d.y,b.y,u)+h*4.*u*(1.-u)*.62;return p;}
  mat3 tourne18(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}`
 const serie=(g,n)=>{const q=new T.InstancedBufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.setIndex(g.index);for(const k of ['depart','but','robe']){const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);q.setAttribute(k,b)}q.instanceCount=n;return q}
 const translucide='{float d18=max(0.,dot(-normal,normalize(vec3(viewMatrix*vec4(uSoleil18,0.)))));outgoingLight+=diffuseColor.rgb*(.10+.42*d18);}\n#include <opaque_fragment>'
 coulisses.file.push(()=>{
  const O=U18.objets={},cacher=m=>{m.visible=false;m.frustumCulled=false;world.add(m);return m},soleil=s=>{s.uniforms.uSoleil18=airs.uJour;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uSoleil18;').replace('#include <opaque_fragment>',translucide)}
  const mR=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});mR.customProgramCacheKey=()=>'rose18';mR.onBeforeCompile=soleil
  O.rose=cacher(new T.Mesh(rose18(),mR));O.rose.castShadow=true
  const mF=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});mF.customProgramCacheKey=()=>'fleurs18';mF.onBeforeCompile=s=>{Object.assign(s.uniforms,{uX,uSol});soleil(s)
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VOL).replace('#include <beginnormal_vertex>',`float t18=uX-depart.w,g18=robe.w,u18=clamp(t18/but.w,0.,1.),fin18=smoothstep(.90,1.,u18);vec3 a18=vec3(g18*9.+t18*(3.+4.*g18),g18*40.+t18*2.*(g18-.5),t18*(2.+3.*h18(g18*7.)));a18=mix(a18,vec3(1.35+.5*(h18(g18*3.)-.5),g18*40.,.35*(h18(g18*5.)-.5)),fin18);mat3 M18=tourne18(a18);vec3 objectNormal=M18*normal;`)
    .replace('#include <begin_vertex>','vec3 transformed=M18*(position*(.85+.5*h18(g18*11.)))+lieu18(uX,depart,but);transformed.y=max(transformed.y,uSol+.012+.02*h18(g18*13.)*step(.01,position.y));if(t18<0.)transformed=vec3(0.,-60.,0.);').replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb=color.g>color.r*1.3?color:color*robe.rgb;')}
  O.fleurs=cacher(new T.Mesh(serie(fleur18(),U18.N=170),mF))
  {const n=30,P=[],I=[];for(let i=0;i<=n;i++){P.push(i/n,-1,0,i/n,1,0);if(i<n){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I)
   const m=new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide});m.customProgramCacheKey=()=>'serpentins18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uX,uSol});soleil(s)
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRobe18;\n'+VOL).replace('#include <beginnormal_vertex>',`float k18=position.x,g18=robe.w,t18=uX-k18*(.34+.22*g18),nait=smoothstep(0.,.10,uX-depart.w-.02);vec3 p18=lieu18(t18,depart,but),q18=lieu18(t18+.03,depart,but),V18=q18-p18;float v18=length(V18);V18=v18>1e-4?V18/v18:vec3(0.,1.,0.);
     vec3 N18=normalize(cross(V18,vec3(.31,.95,.12))),B18=cross(V18,N18);float pose18=smoothstep(.86,1.,(t18-depart.w)/but.w),a18=k18*(17.+9.*h18(g18*3.))+uX*(3.+2.*g18)+g18*40.,r18=(.05+.13*k18)*(1.+.5*h18(g18*9.))*nait;vec3 D18=cos(a18)*N18+sin(a18)*B18,objectNormal=normalize(D18+.35*V18);
     vRobe18=mix(robe.rgb,vec3(1.,.93,.76),step(.5,fract(k18*7.+g18))*step(.45,h18(g18*17.)));`)
     .replace('#include <begin_vertex>',`vec3 transformed=p18+D18*r18+V18*position.y*.023*(1.-.35*k18);transformed.xz+=pose18*.42*k18*vec2(cos(g18*50.+k18*3.),sin(g18*50.+k18*3.));transformed.y=max(transformed.y,uSol+.010+.05*max(0.,sin(a18))*pose18);if(uX<depart.w+.01||uX<depart.w+k18*.02)transformed=lieu18(uX,depart,but)-vec3(0.,60.*step(uX,depart.w),0.);`)
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vRobe18;').replace('#include <color_fragment>','diffuseColor.rgb=vRobe18;')}
   O.serpentins=cacher(new T.Mesh(serie(g,U18.R=70),m))}
  {const n=U18.nS=84,m9=U18.mS=12,P=new Float32Array((n+1)*(m9+1)*3),V9=[],N9=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m9;j++){V9.push(i/n,j/m9*2-1);N9.push(0,1,0);if(i<n&&j<m9){const a=i*(m9+1)+j,b=a+m9+1;I.push(a,a+1,b,a+1,b+1,b)}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('trait',new T.Float32BufferAttribute(V9,2));g.setIndex(I);const u=O.sillonU={uFront:{value:0}}
   const m=M18.sable('sillon',u,{tete:'uniform float uFront;',
    hauteur:`float a=abs(q.y),n=textureLod(uVoile,P*1.7,0.).r,k=textureLod(uVoile,P*5.3,0.).g+.6*(textureLod(uVoile,P*17.,0.).r-.5),vif=smoothstep(0.,.05,q.x)*smoothstep(0.,.022,uFront-q.x);return .001+vif*(.031*exp(-pow((a-.42+.12*(k-.5))/.20,2.))*(.30+1.25*n)*(.80+.4*k)*smoothstep(1.,.80,a));`,
    couleur:`float a=abs(q.y),vif=smoothstep(0.,.05,q.x)*smoothstep(0.,.022,uFront-q.x);return mix(vec3(1.),vec3(.50,.44,.40),vif*smoothstep(.30,.06,a))*mix(1.,.88,vif*smoothstep(1.,.5,a));`})
   m.side=T.DoubleSide;O.sillon=cacher(new T.Mesh(g,m));O.sillon.receiveShadow=true;O.sillon.userData.sol18=true}
 })
 const {mouler,mode,souffle,masse,al,chance}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 mouler('racle18',1.5,0.1,2,x=>{souffle(x,0,{a:.30,d:.42,lo:900,hi:5600,k:1.1,rude:13});souffle(x,.05,{a:.3,d:.4,lo:260,hi:1300,k:1.0,rude:9});souffle(x,0,{a:.2,d:.5,lo:1800,hi:7600,k:1.3,n:520});for(let i=0;i<14;i++){const q=al(.02,1.1);mode(x,q,al(2300,2700),al(.02,.06),va(.10));mode(x,q,al(3900,4700),al(.01,.03),va(.07))}})
 mouler('chut18',.62,0.12,2,x=>{souffle(x,0,{a:.07,d:.13,lo:2300,hi:8200,k:1.7});souffle(x,.02,{a:.09,d:.10,lo:1200,hi:3000,k:.35})})
 mouler('houle18',2.2,.13,2,x=>{for(let i=0;i<3;i++)souffle(x,i*.45,{a:.62,d:.42,lo:260+100*i,hi:820+420*i,k:1.2+.6*i,rude:5+i*2});souffle(x,.5,{a:.9,d:.36,lo:1100,hi:2600,k:.9,rude:9})})
 mouler('pop18',.22,0.13,5,x=>{masse(x,0,al(210,320),90,.018,1.4);souffle(x,0,{a:.0006,d:.007,lo:500,hi:6400,k:2.4});souffle(x,.01,{a:.02,d:.05,lo:1800,hi:7000,k:.5,n:900})})
 mouler('petales18',1.6,0.06,2,x=>{souffle(x,0,{a:.3,d:.32,lo:1500,hi:6800,k:.8,rude:6});souffle(x,.1,{a:.4,d:.3,lo:2600,hi:8000,k:.7,n:240})})
 const Q18=U18.Q={quitte:1.26,plante:3.06,serre:3.22,doigt:[3.12,3.38,3.78,3.90],tait:3.48,coup:3.94,lent:[.15,.07,.20,.70,1.32],pose:5.06,rose:5.78,fin:6.80}
 const GESTE={noms:['rx','ry','rz','tx','ty','bas','py'],
  tour:[[0,2.52],[1.20,2.84],[1.50,3.14],[1.78,3.62],[2.06,4.74],[2.46,5.40],[2.76,5.86],[2.92,6.18],[3.06,tau]],
  cap:[[0,-.40],[1.06,.40],[1.26,.60],[1.50,1.32],[1.78,2.20],[2.04,3.68],[2.44,4.20],[2.74,4.66],[2.88,5.44],[3.00,6.18],[3.06,tau]],
  haut:[[1.20,-.50],[1.42,-.12],[1.62,.34],[1.80,.62],[2.08,.86],[2.46,.62],[2.70,.72],[2.86,1.26],[2.93,.66],[3.0,-1.0],[3.04,-1.42]],
  sol:[[1.08,1],[1.28,0],[2.97,0],[3.05,1]],
  b:[[0,.70,-.06,.20],[1.20,.74,-.02,.20],[1.50,.90,.36,.04],[1.80,.88,.72,-.02],[2.08,.80,.90,-.30],[2.46,.84,.82,-.36],[2.70,.78,.88,-.34],[2.86,.48,1.14,-.28],[2.96,.26,.92,-.50],[3.05,.10,.42,-.58],[3.12,.10,.44,-.57]],
  a:[[0,-.60,.04,-.20],[1.20,-.52,.10,-.34],[1.80,-.66,-.02,.14],[2.50,-.64,-.05,.16],[2.86,-.70,.10,-.08],[3.06,-.58,.04,-.24],[3.12,-.58,.04,-.24]],
  c:[[0,-.14,.10,0,-.18,.12,.06,0],[1.10,-.18,.16,0,-.16,.26,.10,0],[1.32,-.10,.18,0,-.02,.30,.10,0],[1.90,.06,.06,0,.14,.40,.01,.02],[2.60,.14,-.04,0,.18,.16,0,.03],[2.84,.18,0,0,.16,0,0,.04],[3.02,-.24,0,0,-.10,0,.15,-.02],[3.10,-.26,0,0,-.12,0,.17,-.02],[3.32,-.10,.02,0,-.04,0,.06,0]],
  s:[[0,-.04,-.08,.05,.10],[2.84,-.10,-.16,.12,.14]]}
 const LONGUE={cap:[[0,-.30],[1.06,.24],[1.30,.36],[1.48,.62],[1.78,2.20],[2.04,3.68],[2.44,4.20],[2.74,4.66],[2.88,5.44],[2.98,6.18],[3.06,tau]],haut:[[1.20,-.26],[1.32,-.04],[1.50,.98],[1.66,1.12],[1.84,1.06],[2.10,.96],[2.46,.72],[2.70,.78],[2.86,1.26],[2.95,.50],[3.02,-.42],[3.06,-.42]],sol:[[1.08,1],[1.28,0],[2.94,0],[3.00,1]]}
 const partie=(p,k)=>p.armed&&(allonge9[p.weapon]||1.3)>1.7?LONGUE[k]:GESTE[k]
 const FETE={noms:GESTE.noms,
  b:[[3.32,.10,.44,-.57],[3.90,.44,.40,-.50],[4.04,.58,1.18,-.16],[4.80,.60,1.14,-.16],[5.30,.86,.62,-.12],[5.74,.88,.48,-.16],[6.80,.88,.47,-.16]],
  a:[[3.32,-.58,.02,-.24],[3.90,-.62,.10,-.30],[4.06,-.90,.62,.02],[4.80,-.90,.58,.0],[5.36,-.76,.24,-.26],[6.80,-.75,.23,-.27]],
  c:[[3.32,-.10,.02,0,-.02,0,.06,0],[3.90,-.16,0,0,-.06,0,.20,0],[4.04,.20,0,0,.12,0,-.03,.05],[4.80,.17,0,0,.10,0,0,.04],[5.26,.09,0,0,.06,0,.02,.02],[5.66,.07,.02,0,.03,.08,.01,.01],[5.86,.07,.02,0,-.06,.46,.01,.01],[6.22,.07,.02,0,-.06,.46,.01,.01],[6.46,.07,.01,0,.05,.06,0,.01],[6.86,.07,.01,0,.05,.06,0,.01]],
  l:[[3.90,.10,.30],[4.03,.02,1.50],[4.80,.02,1.46],[5.30,-1.05,.62],[5.74,-1.18,.38],[6.80,-1.18,.40]]}
 const PUBLIC=[[0,.97],[2.72,.95],[3.04,.10],[3.16,.10],[3.46,1.13],[3.92,1.13],[3.94,0]],DOIGT=[.03,.575,-.67]
 const YEUX=[[3.12,0,0,1,.2,0],[3.42,0,0,.74,.35,0],[3.50,.085,.004,.70,.35,0],[3.60,.085,.004,.70,.35,0],[3.66,-.085,.004,.70,.35,0],[3.76,-.085,.004,.70,.35,0],[3.82,0,0,.86,.25,0],[3.94,0,0,1,.1,0]]
 const v1=V(),v2=V(),v3=V(),vHaut=V(-.06,1,-.04),vDos=V(.36,.05,-1)
 const doigter=X=>etape(...Q18.doigt.slice(0,2),X)*(1-etape(...Q18.doigt.slice(2),X)),AVANCE=.62
 const saluer={T:Q18.fin,bref:.2,dit:Q18.coup+.42,Q:Q18,gros:false,film:film([0,{a:[-.60,.04,-.20],b:[.74,-.02,.14],l:[0,0]}],[Q18.fin,{}]),
  debut(p,S){
   const O=U18.objets;M18.voile('foule');S.son9=canal();S.feu9={};S.image9=()=>M18.nettete(S);S.suite=0;S.seme=0;S.trace=[];S.flou18=0;S.nez=[-.6,1.3,0];uSol.value=S.sol;uX.value=-9;p.h=S.h+piste(GESTE.tour,S.t0)[0];presente.poser(p,S.x,S.z,p.h);for(const k in O)if(O[k].isMesh)O[k].visible=false
   const c=capeDe(p);S.teintes=[c.main,c.second??c.main,c.hem??0xffcb53,0xfff4e4,0xd8323c];O.sillonU.uFront.value=0},
  pas(p,S,X,d){
   const Q=Q18,u=X-Q.coup,apres=u>=0,bruit=(k,o)=>M18.bruit(S,k,o)
   p.h=S.h+piste(GESTE.tour,X)[0]-(X>=Q.serre?tau:0);tenir(p,X<Q.serre+.10?GESTE:FETE,X);{const k=doigter(X),m=p.mise9;if(m&&k>0)m.b=m.b.map((v,i)=>mix(v,DOIGT[i],k)+(i===1?.07*sin(PI*k)*(X<Q.tait?1:0):0))}
   p.regard18=X>Q.plante&&X<Q.coup?piste(YEUX,X):null
   {const [v,a0,a1,b0,b1]=Q.lent;S.lent=apres?mix(mix(1,v,etape(a0,a1,u)),1,etape(b0,b1,u)):1}if(apres)S.suite+=d*S.lent;uX.value=apres?S.suite+AVANCE:-9
   const tait=etape(Q.doigt[0]+.06,Q.tait,X)*(apres?0:1);M18.humeur(apres?1.5:.2,piste(PUBLIC,X)[0]);if(apres)M18.pied.value.set(S.suite<.5?S.suite*.62+.04:(S.suite-.5)%.62*.55,S.suite<.5?.46:.24*Math.exp(-(S.suite-.5)*.9),S.h,1)
   if(apres)S.une('sonne',Q.coup,()=>{if(typeof cohue==='object')cohue.sonne=t+3})
   const nuit=etape(1.2,1.7,X)*(1-etape(2.80,3.06,X));Object.assign(S.feu9,{hemi:(1-.26*nuit)*mix(1,.62,tait)*(apres?1+.22*Math.exp(-u*3):1),soleil:(1-.36*nuit)*mix(1,.66,tait)*(apres?1+.30*Math.exp(-u*3):1),froid:1,expo:apres?1+.10*Math.exp(-u*4)*(doux?.3:1):1})
   this.sons(p,S,X,bruit);if(p.cape)parade.souffler(p,apres?.95*Math.exp(-S.suite*1.5)+.14:.34*etape(1.4,2.0,X)*(1-etape(2.7,3.0,X)),1);if(apres)p.cime9=[.34*Math.exp(-S.suite*2.4)*cos(S.suite*9),.05*sin(X*3)]
   if(apres)this.fete(p,S,X,d,u)
  },
  sons(p,S,X,bruit){
   const Q=Q18
   S.une('racle',.04,()=>bruit('racle18',{g:.95,v:.86,q:0}));S.une('leve',Q.quitte-.02,()=>{foley(420,1500,1.1,.10);const q=bout(p,1);poussiere(q.x,q.z,{n:4,v:.9,taille:.16,force:.4,haut:.5,rayon:.04})})
   S.une('houle',Q.quitte+.10,()=>bruit('houle18',{g:.95,v:1.1}));for(const [i,x] of [[0,1.62],[1,2.06],[2,2.50]])S.une('oh'+i,x,()=>{const q=bout(p,1);rumeur.jouer?.(i>1?'hourra':'oh',{gain:.20+.10*i,vitesse:.94+.06*i,x:q.x*1.5,z:q.z*1.5})})
   S.une('plante',Q.plante,()=>{const q=bout(p,1);boum(58,.52,.6);foley(1500,240,.16,.34);tone(1180,1160,.9,'sine',.05);tone(1770,1745,.7,'sine',.025);R9.secoue(1.0);poussiere(q.x,q.z,{n:18,v:2.2,taille:.32,force:.5,haut:.5,rayon:.12})})
   S.une('chut',Q.doigt[1]-.04,()=>bruit('chut18',{g:1,v:.92}));S.une('tait',Q.tait,()=>S.son9?.taire(.14));S.une('coeur',Q.tait+.02,()=>parade.son.coeur(.40))
   S.une('coup',Q.coup,()=>{S.son9?.rendre();boum(52,.62,.9);boum(104,.30,.35);foley(2600,420,.6,.40);tone(1320,1290,.8,'sine',.06);bruit('clameur18',{g:1.25});cheer(1.9);rumeur.jouer?.('hourra',{gain:.95,plat:true});rumeur.jouer?.('bravo',{gain:.55,plat:true,attente:.5});rumeur.jouer?.('appel1',{gain:.42,plat:true,attente:.18});R9.secoue(1.3);poussiere(S.x,S.z,{n:22,v:3.4,taille:.46,force:.5,haut:.5,rayon:.4})
    for(let i=0;i<7;i++)bruit('pop18',{g:alea(.35,.8),v:alea(.8,1.25),q:.02+i*.07+alea(.05)})});S.une('petales',Q.coup+.25,()=>bruit('petales18',{g:.9}));S.une('hourra2',Q.coup+1.35,()=>rumeur.jouer?.('hourra',{gain:.5,vitesse:.92,plat:true}));S.une('rose',Q.rose,()=>{tone(1568,1560,.5,'sine',.045);tone(2349,2340,.4,'sine',.02);foley(2600,900,.08,.12)})
  },
  semer(p,S){
   const O=U18.objets,F=O.fleurs.geometry.attributes,G9=O.serpentins.geometry.attributes,lib=S.teintes.map(lin),poser=(B,i,de,vers,t0,vol,c)=>{B.depart.array.set([...de,t0],i*4);B.but.array.set([...vers,vol],i*4);B.robe.array.set([...c,Math.random()],i*4)}
   const gradin=h=>{const r=21.6+alea(3);return [r*sin(h),3.6+(r-21.3)*.66,r*cos(h)]},ombre=(s,f)=>s*.46+f*.89>.2&&abs(s*.89-f*.46)<1.25,la=(s,f,y)=>R9.la(S,s,f,y),derriere=()=>la(alea(-2.2,3.2),alea(-3.4,-.7),.02),dessus=()=>la(alea(-3.6,3.6),alea(4.4,6.4),alea(2.2,4.4))
   const ici=(r0,r1,long)=>{for(let k=0;k<14;k++){const h=alea(tau),r=r0+(r1-r0)*sqrt(alea()),s=r*sin(h),f=r*cos(h)*.85+.35;if(long&&ombre(s,f))continue;const q=la(s,f,0);if(level(q[0],q[2])<S.sol+.05)return [q[0],S.sol+.02,q[2]]}return la(1.6,-1.2,.02)}
   for(let i=0;i<U18.N;i++){const c=lib[[4,3,0,2,1][i%5]];if(i<72)poser(F,i,gradin(S.h+alea(-.85,.85)),ici(.8,3.6),alea(-.14,.42),alea(1.2,1.8),c);else if(i<104)poser(F,i,dessus(),derriere(),alea(-.10,.34),alea(1.1,1.6),c);else poser(F,i,gradin(S.h+alea(-1.1,1.1)),ici(.75,3.4),alea(.65,2.15),alea(1.4,2.1),c)}
   for(let i=0;i<U18.R;i++){const c=lib[i%4];if(i<34)poser(G9,i,gradin(S.h+alea(-.9,.9)),ici(1.0,4.2,1),alea(-.18,.26),alea(1.1,1.7),c);else if(i<48)poser(G9,i,dessus(),derriere(),alea(-.16,.20),alea(1.05,1.5),c);else poser(G9,i,gradin(S.h+alea(-1.1,1.1)),ici(1.1,4.2,1),alea(.7,1.9),alea(1.3,1.9),c)}
   for(const B of [F,G9])for(const k of ['depart','but','robe'])B[k].needsUpdate=true;O.fleurs.visible=O.serpentins.visible=true
   for(let i=0;i<130;i++){const h=alea(tau),r=alea(.5,4.0),c=S.teintes[i%5];grains.jette(5,S.x+sin(h)*r,S.sol+alea(.9,5.0),S.z+cos(h)*r,sin(h)*alea(.1,.9),alea(-.1,.8),cos(h)*alea(.1,.9),alea(.042,.090),alea(2.2,3.6),c)}
   fumees.fleurs?.(S.x,S.z,{n:90,duree:1.3,rayon:3.2})},
  fete(p,S,X,d,u){
   if(!S.seme){S.seme=1;this.semer(p,S)}
   S.pet=(S.pet||0)+d*S.lent*46;while(S.pet>1){S.pet--;const h=alea(tau),r=alea(.4,3.4);grains.jette(5,S.x+sin(h)*r,S.sol+alea(2.2,4.6),S.z+cos(h)*r,alea(-.5,.5),-alea(.1,.7),alea(-.5,.5),alea(.030,.058),alea(1.5,2.5),S.teintes[floor(alea(S.teintes.length))])}
  },
  apres(p,S,X){
   const Q=Q18,O=U18.objets
   if(p.armed){
    if(X<Q.plante){const s=piste(partie(p,'sol'),X)[0];M18.pointer(p,S.h+piste(partie(p,'cap'),X)[0],piste(partie(p,'haut'),X)[0],{sol:s,mord:X>2.5?mix(.02,.16,etape(2.98,3.06,X)):.022})}
    else if(X<Q.coup){if(!S.fiche18){M18.pointer(p,S.h,-1.42,{sol:1,mord:.16});M18.ficher(p,S)}M18.garder(p,S)}
    else if(S.fiche18)M18.rendreArme(p,S)}
   const k=doigter(X);if(X>Q.doigt[0]&&X<Q.doigt[3]+.02&&k>.01)M18.lever(p,vHaut,vDos);else M18.baisser(p)
   const q=p.armed?bout(p,1,v1):p.hands[1].hand.getWorldPosition(v1);if(X<Q.quitte-.04)S.nez=M18.ici(S,q)
   if(X<Q.quitte+.3&&p.armed){const T9=S.trace,l=T9.at(-1);if(X<Q.quitte-.04&&(!l||hypot(q.x-l[0],q.z-l[1])>.012))T9.push([q.x,q.z]);this.creuser(S)}
   if(X>Q.pose)M18.montrerEcu(p,etape(Q.pose,Q.pose+.6,X));if(X>Q.coup+.5)this.tomber(p,S,X)
  },
  creuser(S){const O=U18.objets,T9=S.trace,g=O.sillon.geometry,P=g.attributes.position.array,n=U18.nS,m=U18.mS;if(T9.length<3){O.sillon.visible=false;return}O.sillon.visible=true;O.sillonU.uFront.value=min(1,(T9.length-1)/n)
   for(let i=0;i<=n;i++){const k=min(i,T9.length-1),q=T9[k],e=T9[max(0,k-3)],f=T9[min(T9.length-1,k+3)],l=hypot(f[0]-e[0],f[1]-e[1])||1,nx=-(f[1]-e[1])/l,nz=(f[0]-e[0])/l;for(let j=0;j<=m;j++){const x=(j/m*2-1)*.165,o=(i*(m+1)+j)*3;P[o]=q[0]+nx*x;P[o+1]=S.sol;P[o+2]=q[1]+nz*x}}g.attributes.position.needsUpdate=true},
  tomber(p,S,X){const O=U18.objets,Q=Q18,k=clamp((X-Q.coup-.5)/(Q.rose-Q.coup-.5)),r=O.rose;r.visible=true;const e=p.hands[1].shoulder;e.updateWorldMatrix(true,false);const but=e.localToWorld(v2.set(.10,.235,-.10)),h=1-k,la=R9.la(S,.5+1.5*h*h+.22*sin(k*9)*h,.35+1.1*h,0)
   r.position.set(mix(la[0],but.x,k*k),but.y+3.2*h*h*(1.2-.2*h)+.02*abs(sin((X-Q.rose)*14))*Math.exp(-max(0,X-Q.rose)*7)*(X>Q.rose?1:0),mix(la[2],but.z,k*k));const pose=etape(.82,1,k);r.rotation.set(mix(.5+k*5,-.62,pose),S.h+mix(k*7,.5,pose),mix(.6*sin(k*8),-.95,pose),'YXZ');r.scale.setScalar(1.25)},
  vue:(()=>{
   const Q=Q18
   const LARGE=[[1.02,-.35,3.15,.17,-.75,1.0,.30,35],[1.45,-.60,4.10,.24,-.10,.2,1.10,42],[1.86,-.74,5.05,.32,.50,-.2,1.66,42],[2.45,-.84,5.70,.40,1.02,-.6,1.92,41],[3.06,-.72,5.55,.48,.50,-.2,1.48,38],[3.30,-.70,5.50,.48,.50,-.2,1.46,38]]
   const v=R9.vues(
    [Q.serre,(u,X,p,S)=>{const q=piste(LARGE,X),k=etape(1.02,1.76,X),[s,f,y]=S.nez,x=X/1.2,w=p.armed?0:y;return {de:mele([s+mix(.50,.34,x),f+mix(1.0,1.24,x),mix(.105,.15,x)+w*.8],q.slice(0,3),k),a:mele([s-.09,f-.12,mix(.13,.19,x)+w*.8],q.slice(3,6),k),f:mix(34,q[6],k),large:.55}}],
    [Q.coup,u=>({de:[mix(.44,.30,ease(u)),mix(2.04,1.80,ease(u)),mix(1.26,1.32,u)],a:[.02,.10,mix(1.47,1.51,u)],cote:-.06,large:.3,f:mix(36,34,u)})],
    [Q.pose,(u,X)=>{const x=X-Q.coup;return {phi:mix(.02,.14,u),D:mix(2.75,4.55,ease(x/1.15)),y:mix(.17,.30,u),vise:mix(1.62,1.96,ease(x/1.15)),f:mix(62,56,u),cote:-.2}}],
    [Q.fin,(u,X)=>{const x=X-Q.pose;return {phi:mix(-.62,-.36,etape(0,1.5,x)),D:mix(4.7,4.35,etape(0,1.5,x)),y:mix(.62,.86,etape(0,1.4,x)),vise:mix(1.50,1.40,etape(0,1.2,x)),f:mix(44,41,etape(0,1.4,x))}}])
   return (p,S,X,u)=>{
    const r=v(p,S,X,u);R9.cadrer(S,r);const O=U18.objets,serre=X>=Q.serre&&X<Q.coup,q=p.armed?bout(p,1,v3):p.hands[1].hand.getWorldPosition(v3)
    {const f=etape(Q.quitte+.06,Q.quitte+.40,X)*(1-etape(2.90,3.20,X)),az=M18.azimut(q,p.armed?p.hands[1].hand.getWorldPosition(v2):p.hands[1].shoulder.getWorldPosition(v2),22.5);if(f>0&&X<2.76){S.az0??=az;S.az=az;const e=angleDiff(az,S.az0);if(abs(e)>.03)S.sens18=e<0?-1:1}M18.vague.value.set(S.az??az,f,.15,9*(S.sens18||1))}
    {const x=X-Q.coup,e=x>=0?Math.exp(-x*2.2)*1.3:.62*etape(1.40,1.66,X)*(1-etape(2.74,2.92,X))*(.8+.2*sin(X*31));M18.eclat(q,e>.02&&!serre?.26+.14*e:0,e*.9,0xffd890)}
    S.flou18=serre?.85:X>=Q.pose?.30*etape(0,.5,X-Q.pose):X<1.7?.80*(1-etape(1.05,1.62,X)):0;S.point18=serre?1.55:X<1.7?mix(1.12,3.6,etape(1.0,1.6,X)):0
    if(serre){R9.eclaire(p,S,0,0xffd9a8,.75,.9,1.5,1.45,3.4);R9.eclaire(p,S,1,0xffc27a,5,-1.0,-1.3,2.3,5)}else R9.eteint(p,S)
    M18.bete(p,X<Q.pose);O.sillon.visible&&=X<Q.serre;return r}
  })(),
  fin(p,S){S.son9?.taire(.4);M18.finir(p,S);R9.eteint(p,S);S.feu9=null;const O=U18.objets;for(const k in O)if(O[k].isMesh)O[k].visible=false;uX.value=-9;p.h=S.h;p.cime9=null;if(p.cape)parade.souffler(p,0);tribunes.chut=0;p.oeil11=undefined}}
 machinerie18.grandes.foule={sons:['clameur18','racle18','chut18','houle18','pop18','petales18']}
 L.foule=Object.assign(saluer,{name:L.foule.name,price:L.foule.price,note:'Là où passe ta lame, les gradins se lèvent. Un doigt, et tout se tait. Puis tout explose.',court:L.foule})
}
//@@ tambour.js
'use strict'
const tambour18={}
if(machinerie18.pointer){
 const U18=tambour18,M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,canal,etape,alea,secousse,boum,poussiere,bout,grains}=A.outils,doux=R9.doux
 const capeDe=p=>wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,second:p.team,hem:gold},hexa=c=>'#'+new T.Color(c).getHexString()
 const LUI=[0,-.90],FER=[1.22,.10],ECU=[-1.16,.04],RAYON=.47,HAUT=.82,PENTE=.115,TETE=.092,MANCHE=.38
 const Q18=U18.Q={un:.92,deux:1.82,roule:[2.44,3.27],leve:3.32,coup:3.78,lent:[.16,.06,.18,.62,1.0],jette:4.26,pose:4.80,pied:4.98,toc:5.62,fin:6.68}
 const COUPS=[[Q18.un,1,1],[Q18.deux,0,1.05],[Q18.deux,1,1.05],...[2.44,2.62,2.78,2.91,3.02,3.11,3.19,3.27].map((x,i)=>[x,1-i%2,.42+.05*i]),[Q18.coup,0,1.5],[Q18.coup,1,1.5]],PIEDS=[2.12,2.36,2.62,2.84,3.02,3.17]
 const uPli={value:V()},uOmbres={value:[new T.Vector4(0,0,.2,0),new T.Vector4(0,0,.2,0)]},uDanse={value:new T.Vector4()},uSauts={value:new T.Vector4(-1,-1,-1,0)}
 const N18=U18.N=1700
 coulisses.file.push(()=>{
  const O=U18.objets={},cacher=m=>{m.visible=false;m.frustumCulled=false;world.add(m);return m}
  {const M=new Mason(),y0=HAUT-.74;M.lathe(0,y0,0,[[.415,0],[.475,.09],[.525,.28],[.525,.44],[.475,.65],[.430,.735]],0x8d2a21,3,26)
   for(let i=0;i<13;i++){const h=i*tau/13,k=h+tau/26,g=h+tau/13;for(const [u,v,s] of [[h,k,1],[k,g,0]]){const haut=y0+.655,bas=y0+.085,yu=s?haut:bas,yv=s?bas:haut;M.strand([[.490*sin(u),yu,.490*cos(u)],[.532*sin(u+(v-u)*.3),yu+(yv-yu)*.3,.532*cos(u+(v-u)*.3)],[.540*sin(u+(v-u)*.55),yu+(yv-yu)*.55,.540*cos(u+(v-u)*.55)],[.490*sin(v),yv,.490*cos(v)]],[.013,.013,.013,.013],0xe9d7ae,9,5)}M.box(.541*sin(k-tau/52),y0+.30,.541*cos(k-tau/52),.050,.075,.022,0x5b3018,0,{ry:k-tau/52})}
   for(const y of [y0+.07,y0+.665]){M.lathe(0,y,0,[[.470,-.045],[.503,-.032],[.507,0],[.503,.032],[.470,.045]],0xd99a34,4,28);for(let i=0;i<20;i++){const h=(i+.5)*tau/20;M.ball(.506*sin(h),y,.506*cos(h),.016,.016,.016,0xf2c766,4,6)}}
   M.lathe(0,HAUT,0,[[.483,-.075],[.492,-.055],[.488,-.020],[.476,-.004],[RAYON-.004,-.003]],0xdcc59a,0,28);for(let i=0;i<26;i++){const h=i*tau/26;M.ball(.492*sin(h),HAUT-.045,.492*cos(h),.012,.012,.012,0x3a2a20,4,5)}
   for(let i=0;i<4;i++){const h=i*tau/4+tau/8,s=sin(h),c=cos(h);M.strand([[.42*s,y0+.16,.42*c],[.56*s,y0+.10,.56*c],[.66*s,.05,.66*c],[.76*s,-.03+.06*-c,.76*c]],[.036,.040,.040,.046],0x5e3a22,3,7)}M.lathe(0,y0-.005,0,[[0,-.01],[.42,0]],0x4a2d1b,3,20)
   const g=cacher(group(world));M.build(g);O.caisse=g;g.rotation.order='YXZ'}
  {const P=[],U=[],K=[],I=[],nr=16,nt=44,B=R=>[-R]
   for(let j=0;j<=nr;j++){const r=j/nr;for(let i=0;i<=nt;i++){const h=i*tau/nt,x=RAYON*r*sin(h),z=RAYON*r*cos(h);P.push(x,HAUT+.012*(1-r*r),z);U.push((.5-x/(2*RAYON)*.985)*.5,.5+z/(2*RAYON)*.985);K.push(r);if(j<nr&&i<nt){const a=j*(nt+1)+i,b=a+nt+1;I.push(a,b,a+1,a+1,b,b+1)}}}
   const n0=P.length/3,na=12,nh=7,y0=HAUT-.74,ventre=v=>{const L9=[[.09,.475],[.28,.525],[.44,.525],[.65,.475]];for(let i=1;i<L9.length;i++)if(v<=L9[i][0]){const u=(v-L9[i-1][0])/(L9[i][0]-L9[i-1][0]);return mix(L9[i-1][1],L9[i][1],clamp(u))}return .475}
   for(let j=0;j<=nh;j++){const v=.115+.52*j/nh,r=ventre(v)+.016;for(let i=0;i<=na;i++){const h=PI+(i/na-.5)*1.12;P.push(r*sin(h),y0+v,r*cos(h));U.push(.5+.5*(.02+.96*i/na),.02+.96*j/nh);K.push(-1);if(j<nh&&i<na){const a=n0+j*(na+1)+i,b=a+na+1;I.push(a,a+1,b,a+1,b+1,b)}}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('loin',new T.Float32BufferAttribute(K,1));g.setIndex(I);g.computeVertexNormals()
   const c=document.createElement('canvas');c.width=1024;c.height=512;const map=O.image=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;map.minFilter=T.LinearMipmapLinearFilter
   const m=new T.MeshLambertMaterial({map,alphaTest:.5});m.customProgramCacheKey=()=>'peau18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uPli,uOmbres,uVoile:ciel.commun.uVoile})
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float loin;uniform vec3 uPli;varying vec3 vPeau;').replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\nvPeau=vec3(position.x,position.z,loin);if(loin>=0.){float b18=1.-loin*loin,e=11.*loin-uPli.z,dr=-2.*loin*(uPli.x+uPli.y*cos(e))-b18*uPli.y*11.*sin(e);vec2 u18=position.xz/max(.02,length(position.xz));objectNormal=normalize(vec3(-u18.x*dr/.47,1.,-u18.y*dr/.47));}').replace('#include <begin_vertex>','#include <begin_vertex>\nif(loin>=0.)transformed.y+=(1.-loin*loin)*(uPli.x+uPli.y*cos(11.*loin-uPli.z));')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vPeau;uniform vec4 uOmbres[2];uniform sampler2D uVoile;').replace('#include <map_fragment>',`#include <map_fragment>
     if(vPeau.z>=0.){float n18=texture2D(uVoile,vPeau.xy*3.1).g,m18=texture2D(uVoile,vPeau.xy*13.+.3).r;diffuseColor.rgb*=(.80+.40*n18)*(.90+.20*m18);for(int i=0;i<2;i++){float d=length(vPeau.xy-uOmbres[i].xy);diffuseColor.rgb*=1.-uOmbres[i].w*smoothstep(uOmbres[i].z,uOmbres[i].z*.25,d);}diffuseColor.rgb*=1.-.45*smoothstep(.90,1.,vPeau.z);}`)}
   O.peau=new T.Mesh(g,m);O.peau.receiveShadow=true;O.peau.frustumCulled=false;O.caisse.add(O.peau)}
  {const f=new T.BoxGeometry(1.3,1.0,1.2),q=f.attributes.position;for(let i=0;i<q.count;i++){const x=Math.sign(q.getX(i)),y=Math.sign(q.getY(i)),z=Math.sign(q.getZ(i)),s=1+.30*sin(x*2.1+y*3.7+z*5.3),k=1-.22*(y>0?1:0)*(.5+.5*sin(x*4+z*9));q.setXYZ(i,q.getX(i)*s*k,q.getY(i)*s,q.getZ(i)*(2-s)*k)}f.computeVertexNormals()
   const g=new T.InstancedBufferGeometry();g.setAttribute('position',f.attributes.position);g.setAttribute('normal',f.attributes.normal);g.setIndex(f.index);for(const k of ['lieuxA','lieuxB','grain']){const b=new T.InstancedBufferAttribute(new Float32Array(N18*4),4);g.setAttribute(k,b)}g.instanceCount=N18
   const r=dice(1871),G9=g.attributes.grain.array,PA=g.attributes.lieuxA.array,PB=g.attributes.lieuxB.array,disque=(r0,r1)=>{const h=r(0,tau),d=sqrt(r(r0*r0,r1*r1));return [d*sin(h),d*cos(h)]}
   for(let i=0;i<N18;i++){let a=disque(0,.93);for(let k=0;k<3&&sin(a[0]*9+1)*cos(a[1]*8-.6)+.25<r(0,.9);k++)a=disque(0,.93);const C=[.34,.60,.86][i%3],h=r(0,tau),e=C+r(-1,1)*r(0,1)*.055,b=[e*sin(h),e*cos(h)],k=floor(r(0,8)),ry=r(.12,.92),l=r(-1,1)*r(0,1)*.05,ph=k*tau/8+.2,c=i%4?[ry*sin(ph)+l*cos(ph),ry*cos(ph)-l*sin(ph)]:[(.88+l)*sin(h),(.88+l)*cos(h)]
    PA.set([a[0]*RAYON,a[1]*RAYON,b[0]*RAYON,b[1]*RAYON],i*4);PB.set([c[0]*RAYON,c[1]*RAYON,0,0],i*4);G9.set([r(0,1)**3*.0062+.0030,r(0,1),r(0,1),r(0,1)],i*4)}
   const m=new T.MeshLambertMaterial({color:0xffffff,flatShading:true});m.customProgramCacheKey=()=>'grains18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uDanse,uSauts,uPli,uOmbres})
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
     attribute vec4 lieuxA,lieuxB,grain;uniform vec4 uDanse,uSauts,uOmbres[2];uniform vec3 uPli;varying vec3 vTon18;
     mat3 tour18(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}
     // Un saut : parti à 0, haut de « h », d'autant plus long qu'il est haut ; puis un petit rebond.
     float saut18(float t,float h){float d=2.*sqrt(2.*h/9.8),u=t/max(.01,d),v=(t-d)/max(.01,d*.42);return t<0.?0.:u<1.?h*4.*u*(1.-u):v<1.?h*.16*4.*v*(1.-v):0.;}`)
     .replace('#include <beginnormal_vertex>',`float e18=uDanse.x,g18=grain.y,p18=clamp(e18*1.35-g18*.35,0.,1.),q18=clamp((e18-1.)*1.35-g18*.35,0.,1.),z18=clamp((e18-2.)*1.5-g18*.5,0.,1.);
      vec2 w18=mix(mix(mix(lieuxA.xy,lieuxA.zw,p18),lieuxB.xy,q18),lieuxB.zw,z18*z18*(3.-2.*z18));float l18=length(w18)/.47,f18=.30+.70*exp(-l18*l18*3.),b18=1.-l18*l18;
      float k18=.4+1.1*grain.z*grain.z,y18=max(saut18(uSauts.x-l18*.02,.200*k18*f18),saut18(uSauts.y-l18*.02,.190*k18*f18));y18=max(y18,saut18(uSauts.z-l18*.02,uSauts.w*k18*f18));
      float r18=uDanse.z*(31.+14.*g18)+grain.w*6.28;y18+=uDanse.y*(.4+k18)*.030*abs(sin(r18));w18+=uDanse.y*.012*vec2(sin(r18*.37+g18*40.),cos(r18*.41+grain.w*40.));
      // Le dernier coup les jette tous dehors, en gerbe ; quelques-uns restent.
      float s18=uDanse.w,reste18=step(g18,.10);vec2 d18=normalize(w18+vec2(sin(g18*60.),cos(g18*60.))*.05);if(s18>0.){float v18=(1.2+3.6*grain.z)*(1.-reste18*.94),u18=(1.8+3.4*grain.w)*(1.-reste18*.72);w18+=d18*v18*s18;float a18=u18*s18-4.9*s18*s18;y18=max(y18,reste18>.5?max(0.,a18):a18);}
      vec3 t18=vec3(g18*40.,grain.z*40.,grain.w*40.)+vec3(3.,5.,4.)*(y18*22.);mat3 R18=tour18(t18);vec3 f19=vec3(.72+.62*fract(g18*7.),.60+.50*fract(g18*13.),.72+.62*fract(g18*23.)),objectNormal=R18*(normal/f19);
      float o18=1.;for(int i=0;i<2;i++)o18*=1.-uOmbres[i].w*smoothstep(uOmbres[i].z,uOmbres[i].z*.25,length(w18-uOmbres[i].xy))*exp(-y18*12.);
      vTon18=(g18<.46?vec3(.90,.60,.24):g18<.76?vec3(.98,.76,.40):g18<.90?vec3(.66,.36,.13):vec3(1.,.90,.70))*(.74+.42*grain.w)*o18;`)
     .replace('#include <begin_vertex>','vec3 transformed=R18*(position*f19*grain.x)+vec3(w18.x,.82+.012*b18+max(0.,b18)*(uPli.x+uPli.y*cos(11.*l18-uPli.z))*step(0.,b18)+y18+grain.x*.62,w18.y);if(s18>0.&&transformed.y<-.1)transformed=vec3(0.,-9.,0.);')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTon18;').replace('#include <color_fragment>','diffuseColor.rgb=vTon18;')}
   O.grains=new T.Mesh(g,m);O.grains.frustumCulled=false;O.caisse.add(O.grains);O.places=g.attributes.lieuxB}
  O.mailloches=[0,1].map(()=>{const M=new Mason();M.at(0,0,0,0,()=>{M.lathe(0,-.17,0,[[0,-.012],[.026,-.008],[.030,.012],[.021,.03],[.0195,.24],[.024,.36],[.024,.46]],0x9a6536,3,9);M.lathe(0,-.06,0,[[.0245,-.05],[.0275,-.04],[.0275,.055],[.0245,.065]],0x4b2816,0,9)
    const TOUR=Array.from({length:12},(_,i)=>{const e=(i/11-.5)*PI*.97;return [max(.004,TETE*cos(e)**.86),.100*sin(e)]});M.lathe(0,MANCHE,0,TOUR,0xe3cda2,9,26);M.lathe(0,MANCHE-.086,0,[[.030,-.022],[.051,-.015],[.058,.004],[.054,.016]],0xd99a34,4,16);M.lathe(0,MANCHE+.0935,0,[[.043,-.006],[.041,.002],[.030,.006],[0,.0075]],0x6d3420,0,16);for(let i=0;i<8;i++){const h=i*tau/8;M.ball(.035*sin(h),MANCHE+.0985,.035*cos(h),.0045,.0035,.0045,0xe9d7ae,0,5)}},{rx:-PI/2});const g=cacher(new T.Group());M.build(g);world.add(g);g.traverse(m=>{m.castShadow=false});return g})
 })
 U18.peindre=p=>{
  const O=U18.objets;if(!O?.image)return false;const nom=R9.nomBlason(p),c=capeDe(p),cle=[nom,c.main,c.hem].join();if(O.cle===cle)return false;O.cle=cle;const g=O.image.image.getContext('2d'),r=dice(77),S=512;if(!g)return false
  g.clearRect(0,0,1024,512);g.save();g.beginPath();g.rect(0,0,S,S);g.clip();const f=g.createRadialGradient(256,256,20,256,256,262);f.addColorStop(0,'#8a5c33');f.addColorStop(.30,'#96683b');f.addColorStop(.74,'#875a31');f.addColorStop(1,'#5b381d');g.fillStyle=f;g.fillRect(0,0,S,S)
  for(let i=0;i<60;i++){g.globalAlpha=r(.04,.13);g.fillStyle=i%3?'#4e2e17':'#c08f58';g.beginPath();g.ellipse(r(0,S),r(0,S),r(12,80),r(8,40),r(0,3),0,tau);g.fill()}
  g.lineCap='round';for(let i=0;i<40;i++){let x=r(0,S),y=r(0,S),h=r(0,tau);g.globalAlpha=r(.12,.30);g.strokeStyle='#40230f';g.lineWidth=r(.7,2.1);g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++){h+=r(-.5,.5);x+=cos(h)*r(8,22);y+=sin(h)*r(8,22);g.lineTo(x,y)}g.stroke()}
  g.globalAlpha=.85;g.strokeStyle=hexa(c.main);g.lineWidth=13;g.beginPath();g.arc(256,256,228,0,tau);g.stroke();g.globalAlpha=.9;g.strokeStyle=hexa(c.hem??0xe0a840);g.lineWidth=3;for(const l of [219,237]){g.beginPath();g.arc(256,256,l,0,tau);g.stroke()}
  g.globalCompositeOperation='source-atop';for(let i=0;i<300;i++){g.globalAlpha=r(.08,.30);g.fillStyle=i%2?'#7b4f2a':'#b98a55';const h=r(0,tau),d=i<180?r(0,1)**.8*110:r(200,250);g.beginPath();g.ellipse(256+d*cos(h),256+d*sin(h),r(2,11),r(1,5),r(0,3),0,tau);g.fill()}g.restore()
  g.save();g.translate(768,256);const ecu=k=>{g.beginPath();g.moveTo(-190*k,-214*k);g.lineTo(190*k,-214*k);g.lineTo(190*k,-10*k);g.bezierCurveTo(190*k,120*k,80*k,190*k,0,226*k);g.bezierCurveTo(-80*k,190*k,-190*k,120*k,-190*k,-10*k);g.closePath()};g.globalAlpha=1;ecu(1);g.fillStyle='#e2a63c';g.fill();ecu(.90);g.fillStyle='#2a1710';g.fill();ecu(.875);g.fillStyle=hexa(c.main);g.fill()
  g.fillStyle=hexa(blasons[nom]?.color??0xffcb53);R9.embleme(g,nom,0,-22,122);g.fill('evenodd');g.globalCompositeOperation='source-atop';for(let i=0;i<70;i++){g.globalAlpha=r(.12,.5);g.fillStyle=i%2?'#3a1d12':'#7a2a1e';g.beginPath();g.ellipse(r(-190,190),r(-214,226),r(1,7),r(1,4),r(0,3),0,tau);g.fill()}g.restore();O.image.needsUpdate=true;R.initTexture?.(O.image)
  try{const n=120,d=U18.brouillon??=Object.assign(document.createElement('canvas'),{width:n,height:n}),q=d.getContext('2d',{willReadFrequently:true});q.clearRect(0,0,n,n);q.fillStyle='#fff';R9.embleme(q,nom,n/2,n/2,n*.355);q.fill('evenodd');const D=q.getImageData(0,0,n,n).data,pleins=[];for(let i=0;i<n*n;i++)if(D[i*4+3]>128)pleins.push(i);const B=O.places.array,e=dice(9)
   for(let i=0;i<N18;i++){let x,z;if(i%5===0||pleins.length<20){const h=e(0,tau),l=.90+e(-1,1)*.022;x=l*sin(h);z=l*cos(h)}else{const k=pleins[floor(e(0,pleins.length))];x=-(((k%n)+e(0,1))/n*2-1);z=-((floor(k/n)+e(0,1))/n*2-1)}B[i*4+2]=x*RAYON;B[i*4+3]=z*RAYON}O.places.needsUpdate=true}catch{}
  return true}
 const {mouler,mode,souffle,masse,al,chance}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 mouler('peau18',1.5,0.085,3,x=>{masse(x,0,118,52,.34,3.4);for(const [r,d,k] of [[1,.40,1.5],[1.59,.26,.9],[2.14,.17,.55],[2.30,.14,.4],[2.65,.11,.32],[3.16,.08,.2]])mode(x,.001,58*r*al(.99,1.01),d,va(k,.15));souffle(x,0,{a:.0008,d:.012,lo:240,hi:2600,k:2.0});souffle(x,0,{a:.002,d:.055,lo:70,hi:520,k:2.6});mode(x,.002,al(232,246),.05,.5);mode(x,.002,al(402,420),.03,.3)})
 mouler('gravier18',.8,0.07,3,x=>{for(let i=0;i<150;i++){const q=.05+.62*al(0,1)**.8,k=va(.5,.8)*(1-q);mode(x,q,al(2600,7400),al(.0015,.005),k);if(chance(.3))souffle(x,q,{a:.0003,d:.0015,lo:2500,hi:9000,k})}})
 mouler('pieds18',.7,0.1,3,x=>{for(let i=0;i<34;i++){const q=.004+.085*al(0,1),k=va(.42);masse(x,q,al(86,128),al(46,60),al(.05,.10),k);souffle(x,q,{a:.001,d:.012,lo:160,hi:1200,k:k*.7})}souffle(x,.02,{a:.02,d:.12,lo:50,hi:260,k:1.7})})
 mouler('dune18',2.2,0.1,2,x=>{souffle(x,0,{a:.10,d:.42,lo:180,hi:1500,k:1.6,rude:9});souffle(x,.06,{a:.35,d:.55,lo:900,hi:5200,k:1.1,rude:15});souffle(x,.1,{a:.5,d:.5,lo:2200,hi:8200,k:.7,n:900});souffle(x,0,{a:.02,d:.5,lo:34,hi:120,k:2.2,rude:7})})
 const leve=(X,i)=>{let p=null,n=null;for(const c of COUPS)if(c[1]===i){if(c[0]<=X)p=c;else if(!n)n=c}const un=p&&p[0]===Q18.un,T9=n&&n[0]===Q18.un?.36:n&&n[0]===Q18.deux?.26:.15,monte=p?1-Math.exp(-max(0,X-p[0]-(un?.10:.018))*(un?5.5:n&&n[0]-p[0]<.4?15:8.5)):1,bat=p&&n?min(1,(n[0]-p[0])*2.1+.12):1,chute=n?1-clamp((X-n[0]+T9)/T9)**2.2:1;return max(0,monte)*chute*bat}
 U18.pli=()=>uPli.value.x*.8
 const GESTE={noms:['rx','ry','rz','tx','ty','bas','py'],
  c:[[0,.02,0,0,-.06,0,.05,0],[.60,.06,.05,0,-.04,0,.03,.01],[.92,-.10,.05,0,-.16,0,.09,0],[1.04,-.09,.05,0,-.15,0,.09,0],[1.40,.10,.04,0,.02,.0,.03,.02],[1.72,.16,-.05,0,.06,0,.0,.03],[1.82,-.20,-.05,0,-.14,0,.12,-.02],[2.30,.0,.0,0,.0,0,.06,0],[3.24,-.16,0,0,-.10,0,.12,0],[3.40,.16,0,0,.10,0,.0,.04],[3.62,.20,0,0,.10,0,.0,.05],[3.78,-.30,0,0,-.14,0,.20,-.03],[4.10,-.26,0,0,-.04,0,.18,-.02],[4.44,.02,0,0,.02,0,.06,0],[4.56,.16,0,0,.12,0,-.02,.04],[5.10,.06,0,0,.04,0,.02,.01]]}
 const FINALE={noms:GESTE.noms,
  b:[[4.80,.62,1.10,-.16],[4.94,.66,1.04,-.10],[5.02,.74,.56,-.06],[5.16,.78,.52,-.08],[5.44,.88,.62,-.10],[5.70,.88,.52,-.17],[6.70,.88,.51,-.17]],
  a:[[4.80,-.86,.62,.04],[4.94,-.90,.58,.04],[5.04,-.74,.02,-.22],[5.18,-.74,.0,-.24],[5.50,-.78,.28,-.28],[6.70,-.77,.26,-.29]],
  c:[[4.80,.10,0,0,-.04,0,0,.03],[4.96,.04,0,0,-.10,0,0,.02],[5.04,-.30,0,0,-.10,0,.22,-.05],[5.16,-.30,0,0,-.08,0,.20,-.04],[5.46,.12,0,0,.08,0,.0,.03],[5.74,.06,.02,0,.02,.0,.02,.01],[6.70,.07,.02,0,.03,.0,.01,.01]],
  l:[[4.80,.05,1.30],[4.96,.0,1.36],[5.05,-.90,-.30],[5.18,-1.05,-.34],[5.46,-1.10,.62],[5.74,-1.12,.42],[6.70,-1.12,.45]]}
 const PUBLIC=[[0,1],[1.90,.98],[2.05,.80],[3.20,.72],[3.36,1.13],[3.76,1.13],[3.78,0]]
 const v1=V(),v2=V(),v3=V(),qA=new T.Quaternion(),mA=new T.Matrix4(),eA=new T.Euler()
 const frapper={T:Q18.fin,bref:.2,dit:Q18.coup+.60,Q:Q18,gros:false,film:film([0,{a:[-.42,1.0,-.2],b:[.42,1.0,-.2],l:[0,0]}],[Q18.fin,{}]),
  debut(p,S){
   const O=U18.objets;M18.voile('tambour');S.son9=canal();S.feu9={};S.image9=()=>M18.nettete(S);S.suite=0;S.flou18=0;U18.peindre(p);p.armed=S.arme
   {const q=toTown(S.x,S.z);airs.uSec18?.value.set(q.x,q.z,S.sol+3.4,2.9)}
   S.C=[S.x,S.sol,S.z];const l=R9.la(S,...LUI);presente.poser(p,l[0],l[2],S.h);O.caisse.position.set(S.x,S.sol,S.z);O.caisse.rotation.set(-PENTE,S.h,0);O.caisse.visible=true;O.caisse.updateWorldMatrix(true,true);O.mailloches.forEach(m=>{m.visible=true})
   uPli.value.set(0,0,0);uDanse.value.set(0,0,0,0);uSauts.value.set(-1,-1,-1,0);for(const o of uOmbres.value)o.w=0;S.vol=null},
  pas(p,S,X,d){
   const Q=Q18,O=U18.objets,u=X-Q.coup,apres=u>=0,bruit=(k,o)=>M18.bruit(S,k,o),fin=X>=Q.pose
   {const [v,a0,a1,b0,b1]=Q.lent,w=X-Q.un;S.lent=apres?mix(mix(1,v,etape(a0,a1,u)),1,etape(b0,b1,u)):w>0?1-.62*etape(.02,.07,w)*(1-etape(.24,.46,w)):1}S.suite+=d*S.lent;const T9=S.suite;S.une('t1',Q.un,()=>{S.t1=T9});S.une('t2',Q.deux,()=>{S.t2=T9});S.une('t3',Q.coup,()=>{S.t3=T9});S.une('t4',Q.pied,()=>{S.t4=T9})
   {const l=R9.la(S,...(fin?[0,0]:LUI)),w=max(0,Q.pied-X),y=HAUT+.014+4.9*w*w*1.6;p.x=l[0];p.z=l[2];p.h=S.h;p.floor=S.sol+(fin?y:0);tenir(p,fin?FINALE:GESTE,X);p.jambes18=fin?[-1,1].map(c=>{const q=R9.la(S,c*.235,c*.05),r=min(1,w*8);return {x:q[0],y:y+.16*r*(c>0?1.2:.8),z:q[2],rx:-.35*r}}):null}
   if(!fin&&p.mise9){const k0=leve(X,0),k1=leve(X,1),haut=etape(Q.leve-.06,Q.leve+.10,X)*(1-etape(Q.coup-.13,Q.coup-.03,X)),jet=etape(Q.jette-.10,Q.jette+.03,X),bras=(k,c)=>{const b=X>=Q.coup?.16*k:k,e=[c*(mix(.17,.70,ease(b))),mix(.27,.98,b)+.10*sin(PI*b),mix(-.54,-.20,b)];e[0]=mix(e[0],c*.66,haut);e[1]=mix(e[1],1.17,haut);e[2]=mix(e[2],-.16,haut);return [mix(e[0],c*.80,jet),mix(e[1],1.02,jet),mix(e[2],-.18,jet)]};p.mise9.a=bras(k0,-1);p.mise9.b=bras(k1,1);S.leve=[k0,k1];S.haut=haut;S.jet=jet}
   {let pli=0,ride=0,ph=0;for(const [x,,k] of COUPS){const w=X-x;if(w>=0&&w<.8){const e=k*Math.exp(-w*9);pli-=.040*e*cos(w*62);ride+=.007*k*Math.exp(-w*6);ph=w*60}}if(S.t4!==undefined){const w=T9-S.t4;pli-=.026*Math.exp(-w*9)*cos(w*62)+.008*min(1,w*20);ride+=.004*Math.exp(-w*6);ph=w*60}uPli.value.set(pli,min(.012,ride),ph)
    const roule=etape(Q.roule[0]-.04,Q.roule[0]+.20,X)*(1-etape(Q.roule[1],Q.roule[1]+.05,X)),e=S.t1===undefined?0:min(1,(T9-S.t1)/.30)+(S.t2===undefined?0:min(1,(T9-S.t2)/.30))+etape(Q.roule[0]+.06,Q.roule[1]+.02,X)
    uDanse.value.set(e,roule*(.55+.6*etape(...Q.roule,X)),T9,S.t3===undefined?0:max(1e-4,T9-S.t3));uSauts.value.set(S.t1===undefined?-1:T9-S.t1,S.t2===undefined?-1:T9-S.t2,S.t4===undefined?-1:T9-S.t4,.11)}
   if(apres){const deux=S.t4!==undefined,w=T9-(deux?S.t4:S.t3),r=deux?.45+11*w:.45+11.6*w;S.front=r;M18.rider(S.C,r,(deux?.085:.27)*etape(0,.05,w)/(1+.05*r)*(1-etape(5.5,8.5,r)),fin&&!deux?0:.044*etape(0,.3,w))}
   M18.humeur(apres?1.5:.2,piste(PUBLIC,X)[0]);{const n=PIEDS.find(x=>X<x+.10);if(apres){const w=T9-S.t3-(5.8-.45)/11.6;M18.pied.value.set(w>-.05?w+.05:-1,.50*Math.exp(-max(0,w)*1.2),S.h,1)}else M18.pied.value.set(n?X-n+.27:-1,.15,S.h,etape(1.86,2.04,X))}
   const ombre=.16*etape(Q.un,Q.un+.3,X)+.12*etape(Q.deux,Q.deux+.3,X)+.14*etape(...Q.roule,X);Object.assign(S.feu9,{hemi:(apres?1+.25*Math.exp(-u*4):1-ombre),soleil:(apres?1+.30*Math.exp(-u*4):1-ombre*.9),froid:1,expo:apres?1+.10*Math.exp(-u*5)*(doux?.3:1):1})
   this.sons(p,S,X,bruit);if(p.cape)parade.souffler(p,apres?1.0*Math.exp(-(T9-S.t3)*1.6)+.10:.10,1);if(apres)p.cime9=[.40*Math.exp(-(T9-S.t3)*2.4)*cos((T9-S.t3)*9),.04*sin(X*3)]
   if(apres)this.suites(p,S,X,d,T9-S.t3)
  },
  sons(p,S,X,bruit){
   const Q=Q18,[x,,z]=S.C;COUPS.forEach(([q,i,k],n)=>{if(n&&COUPS[n-1][0]===q)return;S.une('c'+n,q,()=>{const gros=q===Q.un||q===Q.deux,der=q===Q.coup;if(der)S.son9?.rendre();bruit('peau18',{g:der?1.5:gros?1.05:.34+.42*k,v:der?.80:gros?.94:1.06+.03*(n%2)});if(gros){boum(62,.34,.5);R9.secoue(.8);bruit('gravier18',{g:.9,q:.20})}else if(der){boum(44,.62,1.2);boum(88,.40,.6);foley(900,90,.7,.45);bruit('pieds18',{g:1.1,q:.0});bruit('dune18',{g:1.2,q:.04});R9.secoue(1.3)}else R9.secoue(.16+.05*n)})})
   PIEDS.forEach((q,i)=>S.une('p'+i,q,()=>{bruit('pieds18',{g:.95-.07*i,v:.92+.02*i});R9.secoue(.55);if(i<3)for(let k=0;k<9;k++){const h=S.h+alea(-.6,.6);poussiere(20.1*sin(h),20.1*cos(h),{n:1,v:.5,taille:.30,force:.30,haut:2.4,rayon:.3})}}))
   S.une('tait',Q.roule[1]+.06,()=>S.son9?.taire(.10));S.une('coeur',Q.leve+.14,()=>parade.son.coeur(.55))
   S.une('cri',Q.coup+.30,()=>{bruit('clameur18',{g:.95,v:.94});cheer(1.8);rumeur.jouer?.('hourra',{gain:.50,plat:true});rumeur.jouer?.('oh',{gain:.40,plat:true})});S.une('mur',Q.coup+1.02,()=>{bruit('pieds18',{g:.6,v:.8});boum(56,.30,.7)});S.une('bravo',Q.pied+.55,()=>{rumeur.jouer?.('hourra',{gain:.42,vitesse:.94,plat:true});rumeur.jouer?.('bravo',{gain:.40,plat:true,attente:.5})})
   S.une('jette',Q.jette,()=>{foley(700,2200,.18,.20)});S.une('passe',Q.pose-.20,()=>{foley(300,1500,.40,.34);const o=R9.oeil,q=R9.la(S,0,0),l=hypot(o.x-q[0],o.z-q[2])||1;for(let i=0;i<7;i++)poussiere(o.x-(o.x-q[0])/l*(.5+.12*i),o.z-(o.z-q[2])/l*(.5+.12*i),{n:3,v:.9,taille:.62,force:.62,haut:.6,rayon:.5})})
   S.une('pied',Q.pied,()=>{bruit('peau18',{g:1.35,v:.88});boum(54,.44,.9);foley(420,1900,.40,.24);tone(1320,1290,.9,'sine',.05);tone(1980,1950,.7,'sine',.025);R9.secoue(1.1);bruit('gravier18',{g:.8,q:.12});cheer(1.2);poussiere(S.x,S.z,{n:18,v:2.8,taille:.42,force:.5,haut:.5,rayon:.6})})
   S.une('toc',Q.toc,()=>{bruit('sable1',{g:.8});foley(240,120,.10,.20)});S.une('toc2',Q.toc+.30,()=>foley(260,140,.07,.10))
  },
  suites(p,S,X,d,w){
   S.une('gerbe',Q18.coup,()=>{for(let i=0;i<34;i++){const h=alea(tau),v=alea(.6,3.2);grains.jette(7,S.C[0]+.3*sin(h),S.sol+HAUT+.05,S.C[2]+.3*cos(h),sin(h)*v,alea(1.4,3.6),cos(h)*v,alea(.02,.05),alea(.9,1.8),0xf0c987)}poussiere(S.C[0],S.C[2],{n:20,v:4.2,taille:.5,force:.5,haut:.5,rayon:.6})})
   S.pous=(S.pous||0)+d*S.lent*70;while(S.pous>1){S.pous--;if(S.front<16){const h=S.h+PI+alea(-1.5,1.5)+(Math.random()<.5?PI:0),r=S.front-alea(.1,.7),x=S.C[0]+r*sin(h),z=S.C[2]+r*cos(h);if(hypot(x,z)<20)poussiere(x,z,{n:1,v:1.4,taille:.38,force:.34,haut:.7,rayon:.2})}}
   S.une('mur9',Q18.coup+1.0,()=>{for(let i=0;i<15;i++){const h=S.h+(i-7)*.095;poussiere(20.0*sin(h),20.0*cos(h),{n:3,v:2.2,taille:.62,force:.42,haut:1.5,rayon:.3})}})
  },
  apres(p,S,X){
   const Q=Q18,O=U18.objets,fin=X>=Q.pose
   if(!fin){
    if(S.jet<.98||!S.vol)for(const i of [0,1]){const m=O.mailloches[i],c=i?1:-1,k=S.leve?.[i]??1,h=p.hands[i].hand.getWorldPosition(v1),haut=S.haut||0;const ouvre=X>=Q.coup?.16*k:k;let phi=mix(mix(-.30,1.16,clamp(ouvre)**.8),1.20,haut);phi=mix(phi,1.1,S.jet||0);const yaw=S.h+c*mix(mix(.16,-.95,clamp(ouvre)),-1.05,max(haut,S.jet||0))
      for(let j=0;j<5;j++){v2.set(-sin(yaw)*cos(phi),sin(phi),-cos(yaw)*cos(phi)).multiplyScalar(MANCHE).add(h);O.caisse.worldToLocal(v3.copy(v2));const y=HAUT+.012+uPli.value.x*.8+TETE*.96,e=y-v3.y,dessus=hypot(v3.x,v3.z)<RAYON+.06;if(!dessus||e<0&&!(k<.03))break;phi=clamp(phi+clamp(e/MANCHE,-.3,.3),-1.1,1.4)}
      m.quaternion.setFromEuler(eA.set(phi,yaw,0,'YXZ'));m.position.copy(h);m.updateMatrixWorld();O.caisse.worldToLocal(v3.copy(v2));const o=uOmbres.value[i],e=max(0,v3.y-HAUT-TETE);o.set(v3.x-.10*e,v3.z+.16*e,TETE*(1.15+1.5*e),.62*Math.exp(-e*2.6))}
    if(X>=Q.jette&&!S.vol){S.vol=O.mailloches.map((m,i)=>({p:m.position.clone(),v:R9.la({x:0,z:0,sol:0,h:S.h},(i?1:-1)*alea(1.0,1.5),alea(-.4,.3),4.6),r:alea(9,13)*(i?1:-1)}));S.volT=S.suite}
    if(S.vol){const w=S.suite-S.volT;O.mailloches.forEach((m,i)=>{const o=S.vol[i];m.position.set(o.p.x+o.v[0]*w,o.p.y+o.v[1]*w-4.9*w*w,o.p.z+o.v[2]*w);m.rotation.set(o.r*w,S.h,0,'YXZ');uOmbres.value[i].w=0})}
    if(S.vol&&X>Q.pose-.02)O.mailloches.forEach(m=>{m.visible=false});if(p.armed){M18.serrer(p,O.mailloches[1].quaternion,O.mailloches[0].quaternion);S.fer??=M18.planter(p,S,R9.la(S,...FER),{haut:-1.46});S.fiche18=S.fer;M18.garder(p,S);if(!S.ecu18)M18.planterEcu(p,S,R9.la(S,...ECU),{cap:.24,penche:.20});M18.garderEcu(p,S)}
   }else{
    if(S.fiche18)M18.rendreArme(p,S);M18.rendreEcu(p,S);M18.montrerEcu(p,etape(Q.pied+.1,5.6,X))
    const m=O.mailloches[1],w=X-Q.toc,y=w<0?4.9*w*w:w<.30?4.9*w*(.30-w):w<.44?4.9*(w-.30)*(.44-w):0,l=max(0,min(w,.9)),q=R9.la(S,-1.02-.34*ease(l/.9),.72+.10*l,TETE*.98+y);m.position.set(q[0],q[1],q[2]);m.rotation.set(w<0?-.12+w*10:.10*y,S.h+.9+.8*ease(l/.9),0,'YXZ');m.visible=w>-.7;O.mailloches[0].visible=false;for(const o of uOmbres.value)o.w=0
   }
  },
  vue:(()=>{
   const Q=Q18
   const v=R9.vues(
    [1.36,(u,X)=>{const k=etape(0,1.0,X),l=etape(Q.un,1.36,X);return {de:[mix(.20,.03,k),mix(.63,.57,k)+.20*l,mix(.848,.862,k)+.150*l],a:[mix(.03,.0,k),-.05,mix(.850,.858,k)+.030*l],f:mix(30,31,k)+3*l,large:.35}}],
    [2.44,(u,X)=>({de:[mix(.46,.24,u),mix(3.70,3.05,ease(u)),mix(.32,.40,u)],a:[0,-.35,mix(1.38,1.33,u)],f:mix(48,46,u),large:.5})],
    [3.30,(u,X)=>{const k=ease(u);return {de:[mix(.40,.06,k),mix(1.10,.70,k),mix(1.66,2.06,k)],a:[0,mix(-.08,.0,k),mix(.90,.84,k)],f:mix(40,36,k),large:.3}}],
    [Q.coup,u=>({de:[mix(.30,.20,ease(u)),mix(2.50,2.20,ease(u)),mix(1.02,1.10,u)],a:[0,-.85,mix(1.80,1.84,u)],f:mix(43,41,u),large:.45})],
    [Q.pose,(u,X,p,S)=>{const w=X-Q.coup,e=[mix(.46,.60,u),mix(3.55,3.80,ease(w/.9)),mix(.27,.25,u)],r=hypot(e[0],e[1])-(S.front||0);e[2]+=.10*Math.exp(-r*r/.35);return {de:e,a:[mix(.06,.0,u),-.4,mix(1.02,1.16,u)],f:mix(48,46.5,u),large:.5}}],
    [Q.fin,(u,X)=>{const x=X-Q.pose;return {phi:mix(-.54,-.26,etape(0,1.45,x)),D:mix(5.0,4.65,etape(0,1.45,x)),y:mix(.34,.60,etape(0,1.4,x)),vise:mix(1.74,1.72,etape(0,1.2,x)),f:mix(46,43.5,etape(0,1.4,x))}}])
   return (p,S,X,u)=>{
    const r=v(p,S,X,u);R9.cadrer(S,r);const gros=X<1.36,yeux=X>=3.30&&X<Q.coup
    M18.flouter(p,gros);S.flou18=gros?1:X>=2.44&&X<3.30?.40:yeux?.80:X>=Q.pose?.26*etape(0,.5,X-Q.pose):0;S.point18=gros?.62:X<3.30?1.25:yeux?3.2:0
    if(yeux){R9.eclaire(p,S,0,0xffd2a0,.8,.6,1.4,1.3,3.8);R9.eclaire(p,S,1,0xffb870,4,-1.1,-2.2,2.3,5)}else if(gros){R9.eclaire(p,S,0,0xffc98a,.50,-.62,.18,1.06,1.5)}else R9.eteint(p,S)
    M18.bete(p,X<Q.pose);return r}
  })(),
  fin(p,S){S.son9?.taire(.4);M18.finir(p,S);R9.eteint(p,S);S.feu9=null;airs.uSec18?.value.set(0,0,0,0);const O=U18.objets;if(O){O.caisse.visible=false;O.mailloches.forEach(m=>{m.visible=false})}p.h=S.h;p.x=S.x;p.z=S.z;for(const l of p.legs){l.px=null;l.swing=null}p.cime9=null;if(p.cape)parade.souffler(p,0);tribunes.chut=0}}
 machinerie18.grandes.tambour={sons:['clameur18','peau18','gravier18','pieds18','dune18'],preparer:p=>U18.peindre(p)}
 L.tambour=Object.assign(frapper,{name:L.tambour.name,price:L.tambour.price,note:'Le sable saute sur la peau et dessine ton emblème. Au dernier coup, la lice se ride.',court:L.tambour})
}
//@@ colosse.js
'use strict'
const colosse18={}
if(machinerie18.pointer){
 const U18=colosse18,M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,canal,etape,alea,secousse,boum,poussiere,bout,grains}=A.outils,doux=R9.doux
 const capeDe=p=>wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,second:p.team,hem:gold}
 const Q18=U18.Q={vole:.98,large:1.36,semelle:2.70,tait:3.22,coup:3.66,lent:[.15,.05,.16,.62,1.10],pose:4.46,penche:5.02,revient:5.72,fin:6.56}
 const PAS=[[-1,-1,-.27,-3.68],[-.5,1,.27,-3.46],[.64,1,.27,-2.86],[1.30,-1,-.27,-2.04],[1.96,1,.27,-1.22],[2.60,-1,-.27,-.40],[3.66,1,.25,.42],[4.40,-1,-.27,-.26]]
 const LUI=[[0,-3.70],[.12,-3.66],[.64,-3.24],[.80,-3.18],[1.30,-2.42],[1.46,-2.36],[1.96,-1.60],[2.12,-1.54],[2.60,-.78],[2.80,-.70],[3.26,-.12],[3.54,-.07],[3.66,.02],[4.0,.0],[4.4,0]]
 const EAU=[.10,.66,.46,.31],FORCES=[.42,.68,.86,1,1.7]
 const CHOCS=PAS.slice(2,7).map((p,i)=>[p[0],FORCES[i],p[2],p[3]])
 const uChocs={value:Array.from({length:5},()=>new T.Vector4(-1,0,0,0))},uLui={value:new T.Vector4()},uPieds={value:new T.Vector2()},uCoul={value:[V(),V(),V()]},uAile={value:new T.Vector4()},uRide={value:new T.Vector4()},uChute={value:-1},uCour={value:new T.Vector4()},uNet18={value:0}
 const uLa={value:new T.Matrix4()},uPlace={value:new T.Vector4()}
 coulisses.file.push(()=>{
  const O=U18.objets={},cacher=m=>{m.visible=false;m.frustumCulled=false;world.add(m);return m}
  {const nx=52,nz=46,W=3.3,D=2.9,P=[],N9=[],V9=[],I=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=(i/nx-.5)*W+EAU[0],z=-((j/nz-.5)*D+EAU[1]-.10);P.push(x,0,z);N9.push(0,1,0);V9.push(i/nx*2-1,j/nz*2-1);if(i<nx&&j<nz){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,a+1,b,a+1,b+1,b)}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('trait',new T.Float32BufferAttribute(V9,2));g.setIndex(I)
   const m=M18.sable('flaque',{uChocs,uLui,uPieds,uCoul,uPlace,uRide,uZen18:skyDome.material.uniforms.zenith,uMil18:skyDome.material.uniforms.milieu,uBas18:skyDome.material.uniforms.bas,...M18.mire,uNet18},{tete:`uniform float uNet18;uniform vec4 uChocs[5],uLui,uPlace,uRide;uniform vec2 uPieds,uMireK;uniform vec3 uCoul[3],uZen18,uMil18,uBas18,uMireO;uniform sampler2D uMire,uMireF;uniform mat4 uMireM,uMireD;
     vec2 chez18(vec2 P){vec2 v=P-uPlace.xy;return vec2(v.x*uPlace.z-v.y*uPlace.w,-v.x*uPlace.w-v.y*uPlace.z);}
     float bord18(vec2 s){vec2 v=(s-vec2(${EAU[0].toFixed(2)},${EAU[1].toFixed(2)}))/vec2(${EAU[2].toFixed(2)},${EAU[3].toFixed(2)});float h=atan(v.y,v.x);return length(v)*(1.+.13*sin(h*2.+.8)+.08*sin(h*3.-1.1)+.05*sin(h*5.+2.));}`,
    hauteur:`vec2 s=chez18(P);float d=bord18(s),n=textureLod(uVoile,P*1.3,0.).r,k=textureLod(uVoile,P*4.9,0.).g,fond=smoothstep(1.,.72,max(abs(q.x),abs(q.y)));
     float h=.030*exp(-pow((d-1.30)/.24,2.))*(.45+1.1*n)*(.8+.4*k)+.016*(n-.32)*smoothstep(1.0,1.7,d);h=max(h,0.)*smoothstep(.98,1.16,d);
     // Le grand pas : un cratère sous la semelle, une crête qui s'en va.
     float r=length((s-uRide.xy)*vec2(1.25,.86)),e=r-uRide.z;h+=uRide.w*(.085*exp(-e*e/(e>0.?.010:.045))*(.6+.8*n))*smoothstep(3.0,.6,uRide.z);
     return .0025+h*fond;`,
    couleur:`vec2 s=chez18(P);float d=bord18(s),fond=smoothstep(1.,.72,max(abs(q.x),abs(q.y)));return mix(vec3(1.),vec3(.52,.46,.42),smoothstep(1.55,1.02,d)*fond);`,
    fondu:1,mouille:`vec2 s=chez18(P);return smoothstep(1.055,.915,bord18(s))*(1.-smoothstep(.2,1.4,uRide.z)*.55*uRide.w);`})
   const f0=m.onBeforeCompile;m.onBeforeCompile=(s,r)=>{f0(s,r);const mal=[],change=(t9,de,vers)=>{if(!t9.includes(de))mal.push(de);return t9.replace(de,vers)};let f9=s.fragmentShader
    f9=change(f9,'vec3 ton18(vec2 P,vec2 q){',`vec3 lui18(vec3 P,vec3 r,vec3 fond){
      vec2 s=chez18(P.xz),v=chez18(r.xz+uPlace.xy);float t=(uLui.x-s.y)/min(-.02,v.y);if(v.y>-.02||t<0.||uLui.w<.01)return fond;if(uMireK.x>.5){vec4 k=uMireM*vec4(P+r*t,1.);vec2 u=k.xy/max(.01,k.w);vec4 l=texture2D(uMire,u);l*=step(0.,u.x)*step(u.x,1.)*step(0.,u.y)*step(u.y,1.);return mix(fond,l.rgb/max(.05,l.a)*vec3(.86,.90,.97),l.a*uLui.w);}float x=s.x+v.x*t,y=P.y+r.y*t-uLui.y;vec3 c=fond;float e=.012+.004*t;
      float jambe=min(max(abs(x-.24)-.15,abs(y-.32-uPieds.x*.5)-.34),max(abs(x+.24)-.15,abs(y-.32-uPieds.y*.5)-.34)),torse=length(max(abs(vec2(x,y-.98))-vec2(.30,.26),0.))-.14,tete=length(vec2(x*.98,y-1.66))-.49,ecu=length(vec2(x+.66,y-.98))-.45,plume=min(length(vec2(x+.02,y-2.25))-.17,min(length(vec2(x+.17,y-2.40))-.18,min(length(vec2(x+.36,y-2.43))-.135,length(vec2(x+.50,y-2.34))-.085)));
      vec3 fer=mix(vec3(.10,.115,.15),vec3(.30,.33,.40),smoothstep(-.4,1.,x+y-1.1));c=mix(c,uCoul[1]*.55,smoothstep(e,-e,plume));c=mix(c,fer*.75,smoothstep(e,-e,jambe));c=mix(c,fer*.9,smoothstep(e,-e,torse));c=mix(c,vec3(.55,.33,.08),smoothstep(e,-e,ecu));c=mix(c,uCoul[0]*.45,smoothstep(e,-e,ecu+.05));
      c=mix(c,fer+vec3(.42,.27,.12)*smoothstep(.10,.0,abs(tete+.045))*smoothstep(-.05,.4,x)+.20*smoothstep(.030+e,.0,abs(x))*step(1.88,y),smoothstep(e,-e,tete));c=mix(c,vec3(.60,.36,.09),smoothstep(e,-e,max(tete,abs(y-1.86)-.03)));c=mix(c,vec3(.006),smoothstep(e,-e,max(abs(x)-.31,abs(y-1.70)-.075)));
      float yeux=length((vec2(abs(x)-.155,y-1.70))/vec2(.085,.046));c+=uCoul[2]*uLui.z*(smoothstep(1.15,.75,yeux)*2.4+.55*exp(-yeux*yeux*.32));return mix(fond,c,uLui.w);}
     // Des ronds dans l'eau, un par pas, qui partent du bord d'où il vient.
     vec3 ronds18(vec2 P){vec2 s=chez18(P),o=vec2(0.);for(int i=0;i<5;i++){float a=uChocs[i].x;if(a<=0.||a>1.6)continue;vec2 v=s-vec2(${EAU[0].toFixed(2)}+.10,${(EAU[1]-.10).toFixed(2)});float d=length(v),f=smoothstep(a*1.15,a*1.15-.16,d)*exp(-a*2.5)*exp(-d*1.1);o+=v/max(d,.02)*f*uChocs[i].y*sin(d*62.-a*46.);}
      // Après le grand pas, l'eau qui reste clapote dans tous les sens.
      o+=uRide.w*(vec2(textureLod(uVoile,P*2.7+uRide.z*.30,0.).r,textureLod(uVoile,P.yx*2.7-uRide.z*.26,0.).g)+.5*vec2(textureLod(uVoile,P*7.9-uRide.z*.5,0.).g,textureLod(uVoile,P.yx*7.9+uRide.z*.4,0.).r)-.75)*3.2;return vec3(o.x*uPlace.z-o.y*uPlace.w,0.,-o.x*uPlace.w-o.y*uPlace.z);}
     vec3 ton18(vec2 P,vec2 q){`)
    f9=change(f9,'float flaque=smoothstep(.80,.88,mouille);','float flaque=smoothstep(.80,.88,mouille);bool sec18=uNet18>.5&&flaque<.5;');f9=change(f9,'*.011*flaque);','*.004*flaque+ronds18(P)*.20*flaque);');f9=change(f9,'mix(3.6,.6,flaque)).rgb;','mix(3.6,.6,flaque)).rgb;if(flaque>.5){float h9=max(.02,rebond.y);image=mix(uBas18,uMil18,smoothstep(-.03,.2,h9));image=mix(image,uZen18,smoothstep(.1,.72,h9));if(uMireK.x>.5){vec4 k9=uMireD*vec4(uMireO+rebond*24.,1.);vec2 u9=k9.xy/max(.01,k9.w);vec4 l9=texture2D(uMireF,u9);image=mix(image,l9.rgb/max(.05,l9.a)*vec3(.80,.84,.92),l9.a*step(0.,u9.x)*step(u9.x,1.)*step(0.,u9.y)*step(u9.y,1.));}image=lui18(vLieu,rebond,image);image=mix(image,image*vec3(.62,.54,.48),.55*uRide.w);}');f9=change(f9,'image,clamp(brille*(.10+.9*rasant),0.,.92)','image,clamp(brille*(.10+.9*rasant)+.62*flaque,0.,.94)')
    f9=change(f9,'#include <opaque_fragment>','if(sec18)discard;\n#include <opaque_fragment>')
    s.fragmentShader=f9;if(mal.length)console.error('colosse : le sable a changé',mal.join(' | '))}
   O.flaque=cacher(new T.Mesh(g,m));O.flaque.receiveShadow=true;O.flaque.userData.sol18=true;O.flaque.userData.net18=uNet18}
  {const f=new T.OctahedronGeometry(1,1),q=f.attributes.position,nn=f.attributes.normal,v=V();for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),s=1+.15*sin(x*3.1+y*2.3)+.09*sin(z*4.7-x*2.);v.set(x+.16*sin(y*5+z*3),y/.66,z/.88+.16*sin(x*6)).normalize();nn.setXYZ(i,v.x,v.y,v.z);q.setXYZ(i,x*s,y*s*.66,z*s*.88)}
   const n0=U18.np=84,n2=60,n=n0+n2,g=new T.InstancedBufferGeometry();g.setAttribute('position',q);g.setAttribute('normal',f.attributes.normal);const A9=['lieu','sorte','elan'].map(k=>{const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);g.setAttribute(k,b);return b.array});g.instanceCount=n
   const r=dice(404),pose=(i,L9)=>L9.forEach((v,j)=>A9[j].set(v,i*4)),[ex,ey,ea,eb]=EAU,C=[0xa88a68,0x8a6a4c,0xc3ab86,0x6d5a4a,0xb79a72,0x94836e].map(c=>new T.Color(c))
   const G9=[[-.17,.94,.056],[-.47,.78,.030],[.62,.98,.044],[.50,1.14,.024],[-.12,1.22,.021],[.30,1.26,.030],[-.62,1.16,.036],[.70,.56,.034],[-.40,.41,.028],[.16,1.12,.016]]
   for(let i=0;i<n0;i++){let s,f9,t9;if(i<G9.length)[s,f9,t9]=G9[i];else for(let k=0;k<20;k++){const h=r(0,tau),l=r(1.22,3.1);s=ex+cos(h)*ea*l*.95;f9=ey+sin(h)*eb*l*1.1;t9=.006+.016*r(0,1)**2.2;if(f9>.08&&f9<1.48)break}const c=C[floor(r(0,C.length))],k=r(.75,1.15);pose(i,[[s,t9*.42,-f9,t9],[r(0,1),r(0,1),r(0,1),0],[c.r*k,c.g*k,c.b*k,0]])}
   for(let i=0;i<n2;i++)pose(n0+i,[[PAS[6][2]+r(-.12,.12),.585,-(PAS[6][3]+.16+r(-.24,.24)),r(.0022,.0050)],[r(0,1),r(0,1),r(0,1),2],[.86,.56,.26,0]])
   const m=new T.MeshPhongMaterial({color:0xffffff,shininess:26,specular:0x3a3a3a});m.customProgramCacheKey=()=>'cailloux18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uChocs,uChute})
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
     attribute vec4 lieu,sorte,elan;uniform vec4 uChocs[5];uniform float uChute;varying vec3 vTon18;
     mat3 tour18(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}
     float saut18(float t,float h){float d=2.*sqrt(2.*h/9.8),u=t/max(.01,d),v=(t-d)/max(.01,d*.45);return t<0.?0.:u<1.?h*4.*u*(1.-u):v<1.?h*.18*4.*v*(1.-v):0.;}`)
     .replace('#include <beginnormal_vertex>',`vec3 p18=lieu.xyz;float t18=lieu.w,y18=0.,tour9=0.;
      for(int i=0;i<4;i++){float d=length(p18.xz-uChocs[i].zw),h=.020*uChocs[i].y*uChocs[i].y*(.35+1.3*sorte.x)*exp(-d*.10)*(.022/(.012+t18));float a=uChocs[i].x-.02*sorte.y;if(uChocs[i].x>0.){y18=max(y18,saut18(a,h));tour9+=smoothstep(0.,.2,a)*h*(9.+14.*sorte.z);}}
      // Le grand pas : ce qui est près s'envole, et retombe plus loin.
      {float a=uChocs[4].x;vec2 v=p18.xz-uChocs[4].zw;float d=max(.05,length(v)),k=exp(-d*.9)*(.45+.9*sorte.y);if(sorte.w>1.5){float b=mod(uChute-sorte.x*.9,.9);y18=uChute>sorte.x*.9&&uChocs[4].x<=0.&&b<.35?-4.9*b*b:-9.;}
       else if(a>0.){float vy=(1.2+2.6*sorte.x)*k*(.030/(.016+t18)),T=2.*vy/9.8,b=min(a,T);p18.xz+=v/d*(.4+1.5*sorte.z)*k*b;y18=vy*b-4.9*b*b;tour9+=b*(8.+14.*sorte.y);}}
      mat3 R18=tour18(vec3(sorte.x*6.28,sorte.y*6.28,sorte.z*6.28)*(1.-sorte.w)+vec3(tour9,tour9*.6,tour9*.8));vec3 objectNormal=R18*normal;vTon18=elan.rgb*(sorte.w>.5?1.:.62+.38*smoothstep(-.8,.5,(R18*position).y));`)
     .replace('#include <begin_vertex>','vec3 transformed=R18*(position*t18)*(sorte.w>.5?.8:1.)+p18+vec3(0.,y18,0.);if(transformed.y<-.2)transformed=vec3(0.,-9.,0.);')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTon18;').replace('#include <color_fragment>','diffuseColor.rgb=vTon18;')}
   O.cailloux=cacher(new T.Mesh(g,m));O.cailloux.castShadow=false}
  {const DOIGTS=15,phase=a=>a*DOIGTS+1.1*sin(a*2+.7)+.9*sin(a*3-1),sky=skyDome.material.uniforms,NAPPE=`
      uniform vec4 uCour;
      // x : le doigt (0 au creux, 1 au bout, tout en rondeur) ; y : la nappe, plus haute d'un côté que de l'autre.
      vec2 dent18(float a){float f=.5+.5*cos(a*${DOIGTS}.+1.1*sin(a*2.+.7)+.9*sin(a*3.-1.));return vec2(f*f*(3.-2.*f)*(.62+.38*sin(a*4.+1.3)*cos(a*3.+.4)),.5+.5*sin(a*2.-.6)*cos(a*3.+1.));}
      vec3 nappe18(float a,float v,float w){float vie=sin(3.1416*min(1.,(w+.03)/.52)),s=min(1.,v/.60),t=max(0.,(v-.60)/.40)*4.9;vec2 d=dent18(a);
       float H=vie*(.24+.13*d.y+.27*d.x),r=(.0115+.0215*d.x)*(.40+.60*vie),R=.26+1.05*w+(.13+.70*w)*s+(.07+.06*d.x+.34*w)*s*s*s,y=H*s*(1.36-.36*s*s);
       vec2 q=vec2(R,y)+vec2(.70,.71)*r*sin(t)+vec2(.71,-.70)*r*(1.-cos(t));return vec3(uCour.x+q.x*sin(a)*.94,max(-.05,q.y-.02),uCour.y+q.x*cos(a)*1.05);}`,
    CIEL=`uniform vec3 uZen18,uMil18;vec3 dehors18(vec3 n){return mix(vec3(.50,.30,.15),mix(uMil18,uZen18,smoothstep(.1,.9,n.y)),smoothstep(-.12,.16,n.y));}`
   const nu=240,nv=20,P=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++)P.push(i/nu*tau,j/nv,0);for(const i of Array.from({length:nu},(_,i)=>i).sort((a,b)=>cos((b+.5)/nu*tau)-cos((a+.5)/nu*tau)))for(let j=0;j<nv;j++){const a=j*(nu+1)+i,b=a+nu+1;I.push(a,a+1,b,a+1,b+1,b)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(P.map((_,i)=>i%3===2?1:0),3));g.setIndex(I)
   const m=new T.MeshPhongMaterial({color:0xffffff,side:T.DoubleSide,shininess:140,specular:0xffffff,transparent:true,forceSinglePass:true});m.customProgramCacheKey=()=>'couronne18c';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uCour,uVoile:ciel.commun.uVoile,uZen18:sky.zenith,uMil18:sky.milieu})
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec4 vEau;'+NAPPE)
     .replace('#include <beginnormal_vertex>','float w18=max(0.,uCour.z);vec3 q18=nappe18(position.x,position.y,w18),objectNormal=normalize(cross(nappe18(position.x+.012,position.y,w18)-nappe18(position.x-.012,position.y,w18),nappe18(position.x,position.y+.012,w18)-nappe18(position.x,position.y-.012,w18))+vec3(0.,1e-6,0.));vEau=vec4(position.xy,w18,dent18(position.x).x);').replace('#include <begin_vertex>','vec3 transformed=q18;')
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vEau;uniform sampler2D uVoile;'+CIEL).replace('#include <color_fragment>',`float v18=min(1.,vEau.y/.60),levre18=smoothstep(.56,.70,vEau.y);vec2 c18=vec2(cos(vEau.x),sin(vEau.x));float n18=texture2D(uVoile,c18*.62+vec2(v18*.34-vEau.z*.5,v18*.22)).r,l18=texture2D(uVoile,c18*1.7+vec2(v18*.10-vEau.z*.9,.4)).g;
      // Elle se perce en ronds, tard, d'abord là où elle est mince : jamais en éclats.
      float plein18=(n18-.20)*1.7+.34*(1.-v18)+.22*levre18-1.25*smoothstep(.16,.50,vEau.z)*(.55+.45*v18);if(plein18<0.)discard;float bord18=smoothstep(.10,.02,plein18);
      diffuseColor.rgb=mix(vec3(.30,.56,.66),vec3(.92,.97,1.),clamp(.55*levre18+.8*bord18+.45*smoothstep(.20,.0,v18)+.35*smoothstep(.46,.70,l18),0.,1.));diffuseColor.a=clamp(.24+.26*smoothstep(.36,.68,l18)+.46*smoothstep(.30,.0,v18)+.36*levre18+.55*bord18,0.,1.);`)
     .replace('#include <opaque_fragment>',`vec3 oeil18=normalize(vViewPosition),r18=inverseTransformDirection(reflect(-oeil18,normal),viewMatrix);float ras18=pow(1.-abs(dot(normal,oeil18)),2.2),brille18=min(1.,dot(reflectedLight.directSpecular,vec3(.33))*1.6);
      outgoingLight=mix(outgoingLight,dehors18(r18)*1.25,.18+.62*ras18)+reflectedLight.directSpecular*1.2;diffuseColor.a=min(1.,diffuseColor.a+.55*ras18+brille18);\n#include <opaque_fragment>`)}
   O.couronne=cacher(new T.Mesh(g,m));O.couronne.castShadow=false
   {const r=dice(733),L9=[];for(let k=0;k<DOIGTS;k++){let a=0,b=tau;const but=(Math.ceil(phase(0)/tau)+k)*tau;for(let i=0;i<40;i++){const c=(a+b)/2;phase(c)<but?a=c:b=c}for(let q=0;q<4;q++)L9.push([(a+b)/2+r(-.012,.012),.05+.065*q+r(0,.03),(.026-.0038*q)*r(.75,1.2),0])}
    for(let i=0;i<230;i++)L9.push([r(0,tau),r(0,1),.0065+.020*r(0,1)**2.4,1+r(0,.99)])
    const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setAttribute('normal',new T.Float32BufferAttribute([0,0,1,0,0,1,0,0,1,0,0,1],3));g.setIndex([0,1,2,0,2,3]);g.setAttribute('sorte',new T.InstancedBufferAttribute(new Float32Array(L9.flat()),4));g.instanceCount=L9.length
    const m=new T.MeshPhongMaterial({color:0xffffff,shininess:160,specular:0xffffff,transparent:true});m.customProgramCacheKey=()=>'gouttes18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uCour,uZen18:sky.zenith,uMil18:sky.milieu})
     s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 sorte;varying vec2 vRond;varying vec4 vAxe;'+NAPPE).replace('#include <project_vertex>',`float w18=uCour.z,de18=0.,k18=fract(sorte.w);vec3 p18,e18;
       if(sorte.w<.5){de18=sorte.y;p18=nappe18(sorte.x,.82,de18);e18=(nappe18(sorte.x,.82,de18+.012)-nappe18(sorte.x,.82,de18-.012))/.024;e18.y=max(e18.y,0.)+.25;}
       else{vec2 d=vec2(sin(sorte.x),cos(sorte.x));float f=sorte.y*sorte.y;p18=vec3(uCour.x,.0,uCour.y)+vec3(d.x*.20,.01,d.y*.23);e18=vec3(d.x,0.,d.y)*(.55+3.1*f+.5*k18);e18.y=1.2+3.9*k18*(1.-.55*f);}
       float a18=w18-de18;vec3 c18=p18+e18*a18-vec3(0.,4.9*a18*a18,0.);e18.y-=9.8*a18;float t18=sorte.z*smoothstep(0.,.03,a18);if(a18<=0.||c18.y<-.03)t18=0.;
       vec4 mvPosition=modelViewMatrix*vec4(c18,1.);vec3 f18=mat3(modelViewMatrix)*e18;float l18=length(f18.xy);vec2 x18=l18>.05?f18.xy/l18:vec2(0.,1.);mvPosition.xy+=x18*position.y*t18*(1.+min(1.5,l18*.26))+vec2(x18.y,-x18.x)*position.x*t18;vRond=position.xy;vAxe=vec4(x18,vec2(x18.y,-x18.x));gl_Position=projectionMatrix*mvPosition;`)
     s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vRond;varying vec4 vAxe;'+CIEL).replace('#include <normal_fragment_begin>','float d18=length(vRond),bout18=fwidth(d18)*1.4;if(d18>1.)discard;vec2 u18=vRond.y*vAxe.xy+vRond.x*vAxe.zw;vec3 normal=normalize(vec3(u18,sqrt(max(.0004,1.-d18*d18)))),nonPerturbedNormal=normal;').replace('#include <normal_fragment_maps>','')
      .replace('#include <opaque_fragment>',`vec3 n18=inverseTransformDirection(normal,viewMatrix);float ras18=pow(1.-normal.z,1.6);vec3 dedans18=dehors18(vec3(-n18.x,-n18.y*1.3-.05,-n18.z));outgoingLight=mix(dedans18*vec3(.80,.93,1.),dehors18(n18)*1.1,ras18*.7)+reflectedLight.directSpecular*2.5;diffuseColor.a=min(1.,.62+.38*ras18+dot(reflectedLight.directSpecular,vec3(.5)))*smoothstep(1.,1.-bout18,d18);\n#include <opaque_fragment>`)}
    O.gouttes=cacher(new T.Mesh(g,m));O.gouttes.castShadow=false}}
  {const M=new Mason(),bord=(h,k=1)=>{const z=-.055-.249*k*cos(h),w=.149*k*(1-.17*Math.exp(-(((z-.045)/.075)**2)));return [w*sin(h),z]},n=30;M.color(0x40281a);const c=M.vert(0,-.1545,-.055,0,-1,0,0,0,0);let av=null;for(let i=0;i<=n;i++){const [x,z]=bord(i*tau/n),q=M.vert(x,-.1535,z,.15*x,-1,.1*z,x,z,0);if(av!==null)M.tri(c,av,q);av=q}
   M.strand(Array.from({length:n+1},(_,i)=>{const [x,z]=bord(i*tau/n,.985);return [x,-.150,z]}),Array(n+1).fill(.0095),0x6b4a2c,0,5);for(let i=0;i<22;i++){const [x,z]=bord((i+.5)*tau/22,.80);if(z<.07)M.lathe(x,-.1535,z,[[0,-.0085],[.008,-.0075],[.0125,-.003],[.0135,.001]],0xb9bcc6,4,9)}
   for(const [x,z] of [[0,-.225],[-.045,-.175],[.045,-.175],[0,-.125],[-.05,-.075],[.05,-.075],[0,-.02]])M.lathe(x,-.1535,z,[[0,-.009],[.009,-.008],[.0135,-.003],[.0145,.001]],0xb9bcc6,4,9);M.strand(Array.from({length:13},(_,i)=>{const [x,z]=bord(PI+(i/12-.5)*2.5,.80);return [x,-.157,z]}),Array(13).fill(.0115),0x9a9da8,4,6)
   const g=cacher(new T.Group());M.build(g);world.add(g);g.traverse(m=>{m.castShadow=false});O.semelle=g}
  {const P=[],N9=[],K=[],B=[],I=[],coque=(cote)=>{const n0=P.length/3,na=16,nb=12;for(let j=0;j<=nb;j++)for(let i=0;i<=na;i++){const h=PI*i/na,e=PI*.5*j/nb,x=cote*sin(h)*cos(e)*.82,z=-cos(h)*cos(e),y=sin(e)*.72;P.push(x,y+.10,z);N9.push(x/.7,y/.55,z);const pts=[[.36,.56,-.40],[.40,.56,.16],[.62,.22,-.10],[.34,.36,.66]],noir=pts.some(([a9,b9,c9])=>hypot(abs(x)-a9,(y-b9)*.8,z-c9)<.125);K.push(...(noir?[.02,.015,.015]:[.95,.035,.018]));B.push(cote);if(i<na&&j<nb){const a=n0+j*(na+1)+i,b=a+na+1;I.push(a,b,a+1,a+1,b,b+1)}}}
   coque(1);coque(-1)
   const boule=(x,y,z,rx,ry,rz,c,part=0)=>{const n0=P.length/3,na=10,nb=6;for(let j=0;j<=nb;j++)for(let i=0;i<=na;i++){const h=tau*i/na,e=PI*(j/nb-.5),X=cos(e)*sin(h),Y=sin(e),Z=cos(e)*cos(h);P.push(x+X*rx,y+Y*ry,z+Z*rz);N9.push(X/rx,Y/ry,Z/rz);K.push(...c);B.push(part);if(i<na&&j<nb){const a=n0+j*(na+1)+i,b=a+na+1;I.push(a,a+1,b,a+1,b+1,b)}}}
   boule(0,.14,.02,.70,.20,.88,[.03,.025,.03]);boule(0,.24,-.94,.42,.30,.30,[.03,.025,.03]);for(const c of [-1,1]){boule(c*.26,.34,-1.12,.10,.11,.07,[.95,.93,.86]);boule(c*.15,.40,-1.32,.028,.028,.20,[.03,.025,.03]);for(let k=0;k<3;k++)boule(c*.78,.05,-.55+.5*k,.38,.05,.055,[.04,.03,.03],c*(3+k))}
   for(const c of [-1,1]){const n0=P.length/3;const tour=[[.95,.08],[.05,-.52],[.35,-.64],[.80,-.62],[1.30,-.42],[1.70,-.05],[1.88,.35],[1.80,.66],[1.50,.80],[1.10,.72],[.65,.42],[.20,-.10]];for(const [x,z] of tour){P.push(c*x,.46,z);N9.push(0,1,0);K.push(x/1.9,(z+.65)/1.45,2);B.push(c*2)}for(let k=1;k<tour.length;k++)I.push(n0,n0+k,n0+(k+1<tour.length?k+1:1))}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setAttribute('morceau',new T.Float32BufferAttribute(B,1));g.setIndex(I)
   const m=new T.MeshPhongMaterial({vertexColors:true,side:T.DoubleSide,shininess:60,specular:0x777777});m.customProgramCacheKey=()=>'coccinelle18b';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uAile});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute float morceau;uniform vec4 uAile;')
     .replace('#include <begin_vertex>',`vec3 transformed=position;float m18=abs(morceau),c18=sign(morceau);
      if(m18>.5&&m18<1.5){float a=uAile.x*1.25*c18;vec3 v=transformed-vec3(0.,.35,-.85);float co=cos(a),si=sin(a);v.xz=vec2(co*v.x+si*v.z,-si*v.x+co*v.z);v.y+=uAile.x*.45*(v.z*.5+.2);transformed=v+vec3(0.,.35,-.85);}
      else if(m18>1.5&&m18<2.5){float a=uAile.x<.05?0.:sin(uAile.y)*1.05;transformed.y+=abs(position.x)*sin(a);transformed.x*=cos(a)*smoothstep(0.,.35,uAile.x);if(uAile.x<.05)transformed=vec3(0.,.2,0.);}
      else if(m18>2.5){transformed.z+=.12*sin(uAile.z+m18*2.1+c18*1.57);transformed.y-=.02;}`)
    s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
      if(vColor.b>1.5){vec2 w=vColor.rg;float v18=smoothstep(.040,.014,min(min(abs(w.y-.12-.30*w.x),abs(w.y-.08-.62*w.x)),abs(w.y-.04-.95*w.x*w.x)));if(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))>.30+.55*v18)discard;diffuseColor.rgb=mix(vec3(.66,.55,.44),vec3(.16,.10,.08),v18);}`)}
   O.bete=cacher(new T.Mesh(g,m));O.bete.castShadow=false}
 })
 const {mouler,mode,souffle,masse,al,chance}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 mouler('pas18',1.3,0.085,3,x=>{masse(x,0,74,34,.26,3.6);masse(x,.012,128,58,.10,1.5);souffle(x,0,{a:.002,d:.07,lo:40,hi:380,k:3.0});souffle(x,.01,{a:.006,d:.06,lo:500,hi:3000,k:.7,rude:8});for(let i=0;i<7;i++)mode(x,.05+.16*al(0,1),al(700,2600),al(.02,.06),va(.12));souffle(x,.05,{a:.04,d:.20,lo:60,hi:260,k:1.3})})
 mouler('cailloux18',.55,0.06,4,x=>{for(let i=0;i<26;i++){const q=.02+.34*al(0,1)**.8,b=al(1500,4200),k=va(.8,.6)*(1-q);mode(x,q,b,al(.003,.009),k);mode(x,q,b*al(1.7,2.4),al(.002,.005),k*.5);souffle(x,q,{a:.0003,d:.0014,lo:1800,hi:8000,k:k*.7})}})
 mouler('gerbe18',1.1,0.12,2,x=>{souffle(x,0,{a:.003,d:.09,lo:300,hi:5200,k:2.8});souffle(x,.03,{a:.05,d:.22,lo:900,hi:7800,k:1.5,n:1200});masse(x,0,190,70,.05,1.4);for(let i=0;i<34;i++){const q=.12+.7*al(0,1),f=al(700,2300);mode(x,q,f,al(.006,.016),va(.35)*(1-q));mode(x,q+.004,f*1.5,.006,va(.2)*(1-q))}})
 mouler('aile18',.9,0.05,2,x=>{souffle(x,0,{a:.10,d:.30,lo:140,hi:900,k:1.6,rude:118});souffle(x,.02,{a:.12,d:.26,lo:900,hi:3000,k:.5,rude:118})})
 mouler('plaque18',.9,0.07,3,x=>{for(let i=0;i<9;i++){const q=.02+.6*al(0,1),b=al(380,1500);mode(x,q,b,al(.03,.09),va(.4));mode(x,q,b*al(2.1,2.9),al(.015,.05),va(.22));souffle(x,q,{a:.004,d:.03,lo:600,hi:3600,k:va(.25)})}souffle(x,0,{a:.16,d:.24,lo:90,hi:420,k:.9,rude:16})})
 const piedsA=(X,cote)=>{let p=null,n=null;for(const k of PAS)if(k[1]===cote){if(k[0]<=X)p=k;else if(!n)n=k}if(!n)return {s:p[2],f:p[3],y:0,rx:0,u:-1};const grand=n[0]===Q18.coup,petit=n[0]>Q18.coup,de=petit?n[0]-.42:n[0]===PAS[2][0]?.10:(PAS.filter(k=>k[0]<n[0]).at(-1)[0]+(grand?.16:.12)),u=clamp((X-de)/(n[0]-de)),H=petit?.07:grand?.60:.30
  const haut=grand?(u<.42?ease(u/.42):u<.885?1:1-((u-.885)/.115)**2.4):(u<.5?ease(u/.5):u<.68?1:1-((u-.68)/.32)**2.6),av=grand?ease(clamp(u/.60)):ease(clamp((u-.08)/.80));return {s:mix(p[2],n[2],av)+.03*cote*sin(PI*u),f:mix(p[3],n[3]+(grand?.10*(1-ease(clamp((u-.885)/.115))):0),av),y:H*haut,rx:u<=0||u>=1?0:grand?mix(-.5*sin(PI*min(1,u*2.2)),.30,ease(clamp((u-.45)/.25)))*(u>.9?1-(u-.9)/.1:1):(-.55*sin(PI*min(1,u*2.1))+.34*sin(PI*clamp((u-.45)/.55))),u}}
 const CORPS={noms:['rx','ry','rz','tx','ty','bas','py'],
  a:[[0,-.76,.02,-.10],[3.0,-.80,.06,-.08],[3.56,-.86,.22,.02],[3.70,-.84,.06,-.18],[4.46,-.82,.10,-.20],[5.10,-.70,.30,-.44],[6.56,-.70,.31,-.45]],
  b:[[0,.78,.0,-.06],[3.0,.82,.06,-.02],[3.56,.90,.34,.10],[3.70,.92,.10,-.10],[4.46,.88,.30,-.08],[5.00,.86,.62,-.06],[6.56,.86,.63,-.06]],
  c:[[0,.03,0,0,-.06,0,.02,0],[2.7,.05,0,0,-.12,0,.02,0],[3.50,.16,0,0,-.10,0,-.02,.03],[3.66,-.16,.05,0,-.14,0,.17,-.03],[3.90,-.20,.05,0,-.10,0,.19,-.03],[4.46,-.10,.02,0,-.10,0,.10,0],[5.02,-.44,-.05,.03,-.34,.06,.13,0],[5.62,-.45,-.05,.03,-.36,.07,.13,0],[5.82,-.44,-.03,.03,-.42,-.26,.13,0],[6.14,-.44,-.03,.03,-.42,-.26,.13,0],[6.36,-.45,-.04,.03,-.36,.07,.13,0],[6.56,-.45,-.04,.03,-.36,.07,.13,0]],
  l:[[0,-1.15,-.40],[3.0,-1.10,-.30],[3.56,-1.0,.30],[3.72,-1.25,-.35],[4.46,-1.0,.40],[5.02,-.62,1.18],[6.56,-.60,1.20]]}
 const YEUX=[[4.9,0,-.004,1,.35,0],[5.10,0,-.006,1.12,.35,0],[5.70,0,-.006,1.12,.35,0],[5.84,-.085,-.008,1.15,0,0],[6.10,-.085,-.008,1.10,0,.15],[6.30,0,-.004,.95,0,.85],[6.6,0,-.004,.95,0,.85]]
 const PUBLIC=[[0,.97],[1.30,.95],[2.70,.93],[3.24,1.13],[3.64,1.13],[3.66,0]]
 const v1=V(),v2=V(),v3=V()
 const marcher={T:Q18.fin,bref:.2,dit:Q18.coup+.74,Q:Q18,gros:false,film:film([0,{a:[-.76,.02,-.10],b:[.78,.0,-.06],l:[-1.15,-.40]}],[Q18.fin,{}]),
  debut(p,S){
   const O=U18.objets;M18.voile('geant');S.son9=canal();S.feu9={};S.image9=()=>M18.nettete(S);S.suite=0;S.flou18=0;S.sortie=0
   for(const m of [O.flaque,O.cailloux,O.couronne,O.gouttes]){m.position.set(S.x,S.sol,S.z);m.rotation.y=S.h;m.visible=m===O.flaque||m===O.cailloux;m.updateMatrixWorld()}O.bete.visible=true
   uPlace.value.set(S.x,S.z,cos(S.h),sin(S.h));uRide.value.set(PAS[6][2],PAS[6][3]+.08,0,0);for(const c of uChocs.value)c.x=-1;const c=capeDe(p);[new T.Color(c.main),new T.Color(c.second??c.main),p.lids?p.lids.tone.value:new T.Color(0xffc048)].forEach((k,i)=>uCoul.value[i].set(k.r,k.g,k.b))
   const l=R9.la(S,0,piste(LUI,S.t0)[0]);presente.poser(p,l[0],l[2],S.h);p.legs[1].foot.add(O.semelle);O.semelle.position.set(0,0,0);O.semelle.visible=false},
  pas(p,S,X,d){
   const Q=Q18,O=U18.objets,u=X-Q.coup,apres=u>=0,bruit=(k,o)=>M18.bruit(S,k,o)
   {const [v,a0,a1,b0,b1]=Q.lent;S.lent=apres?mix(mix(1,v,etape(a0,a1,u)),1,etape(b0,b1,u)):.80}S.suite+=d*(apres?S.lent:1)
   const l=R9.la(S,0,piste(LUI,X)[0]);p.x=l[0];p.z=l[2];p.h=S.h;tenir(p,CORPS,X)
   const D9=piedsA(X,1),G9=piedsA(X,-1);S.pieds=[G9,D9];p.jambes18=S.pieds.map(q=>{const w=R9.la(S,q.s,q.f,q.y);return {x:w[0],y:q.y,z:w[2],rx:q.rx}})
   if(p.mise9){const k=clamp((D9.y-G9.y)/.3,-1,1),c=CHOCS.reduce((s,[x,f9])=>{const w=X-x;return w>=0&&w<.5?max(s,min(1,f9)*Math.exp(-w*8)*min(1,w/.03)):s},0),m=p.mise9,h=X<Q.pose?1:0;m.bas=(m.bas||0)+.055*CHOCS.reduce((s,[x])=>x<Q.coup?max(s,etape(x-.12,x,X)*(1-etape(x+.10,x+.44,X))):s,0);m.rz=(m.rz||0)+.085*k*h;m.px=(m.px||0)-.05*k*h;m.py=(m.py||0)-.050*c+.02*abs(k)*h;m.rx-=.05*c;m.a[2]+=.10*k*h;m.b[2]-=.10*k*h}
   p.regard18=X>4.9?piste(YEUX,X):null
   CHOCS.forEach(([x,f9,s,f],i)=>{const c=uChocs.value[i];S.une('h'+i,x,()=>{S['s'+i]=S.suite});c.set(S['s'+i]===undefined?-1:max(1e-4,S.suite-S['s'+i]),f9,s,-(f+.08))})
   {const w=S.s4===undefined?0:S.suite-S.s4,r=.52+10.5*w;uRide.value.z=.18+1.9*w;uRide.value.w=w>0?etape(0,.03,w)*Math.exp(-w*.9):0;S.front=w>0?r:0;if(w>0){const q=R9.la(S,PAS[6][2],PAS[6][3]+.08);M18.rider(q,r,.125*etape(0,.05,w)/(1+.08*r)*(1-etape(5.5,8.5,r)),0,{traine:.75})}}
   uLui.value.set(piste(LUI,X)[0],p.mise9?-(p.mise9.bas||0)*.3:0,.9+.25*sin(X*5),1-etape(Q.semelle-.1,Q.semelle+.5,X));uPieds.value.set(D9.y,G9.y)
   M18.humeur(apres?1.4:.2,piste(PUBLIC,X)[0]);{let k=-1,f9=0;for(const [x,q9] of CHOCS)if(X>=x){k=X-x;f9=q9}if(apres)k=S.suite-S.s4;M18.pied.value.set(k,min(.5,.10+.26*f9*f9),S.h,apres?1:.0)}
   const nuit=etape(1.96,3.30,X)*(1-etape(Q.coup,Q.coup+.05,X));Object.assign(S.feu9,{hemi:(1-.40*nuit)*(apres?1+.22*Math.exp(-u*4):1),soleil:(1-.52*nuit)*(apres?1+.26*Math.exp(-u*4):1),froid:1,expo:apres?1+.08*Math.exp(-u*5)*(doux?.3:1):1})
   this.sons(p,S,X,bruit);if(p.cape)parade.souffler(p,apres?.8*Math.exp(-max(0,S.suite-(S.s4||0))*1.8)+.10:.16,1);if(apres)p.cime9=[.34*Math.exp(-(S.suite-S.s4)*2.4)*cos((S.suite-S.s4)*9),.04*sin(X*3)]
   uChute.value=X>3.0?X-3.0:-1;uCour.value.set(PAS[6][2],-(PAS[6][3]+.10),S.s4===undefined?-1:S.suite-S.s4,0)
   this.voler(p,S,X)
  },
  sons(p,S,X,bruit){
   const Q=Q18;CHOCS.forEach(([x,f9,s,f],i)=>S.une('b'+i,x,()=>{const grand=i===4,q=R9.la(S,s,f+.06);if(grand)S.son9?.rendre();bruit('pas18',{g:grand?1.6:.55+.55*f9,v:grand?.78:1.02-.05*i});bruit('cailloux18',{g:.35+.5*f9,q:.10+.02*i,v:alea(.9,1.1)});boum(grand?40:62-4*i,grand?.62:.26+.16*f9,grand?1.3:.6);R9.secoue(grand?1.7:.35+.55*f9)
     poussiere(q[0],q[2],{n:grand?9:8+i*3,v:grand?4.4:1.5+.4*i,taille:grand?.44:.34+.03*i,force:grand?.34:.5,haut:.5,rayon:.22});if(grand){bruit('gerbe18',{g:1.1});foley(1200,140,.5,.4)}}))
   S.une('vole',Q.vole,()=>bruit('aile18',{g:.9,q:0}));S.une('plaque',Q.semelle+.10,()=>bruit('plaque18',{g:.55}));S.une('tait',Q.tait,()=>S.son9?.taire(.12));S.une('coeur',Q.tait+.12,()=>parade.son.coeur(.55))
   S.une('cri',Q.coup+.34,()=>{bruit('clameur18',{g:.85,v:.9});cheer(1.6);rumeur.jouer?.('oh',{gain:.9,plat:true});rumeur.jouer?.('hourra',{gain:.55,plat:true,attente:.7})});S.une('penche',Q.pose+.05,()=>bruit('plaque18',{g:1.0,v:.88}));S.une('souffle',Q.penche,()=>foley(160,70,.9,.16));S.une('vient',Q.revient-.42,()=>bruit('aile18',{g:.8,v:1.06}));S.une('pose',Q.revient+.06,()=>tone(1760,1740,.35,'sine',.035));S.une('sourit',6.30,()=>{tone(1175,1172,.5,'sine',.03);tone(1568,1560,.6,'sine',.03)})
  },
  voler(p,S,X){const O=U18.objets,m=O.bete,Q=Q18,t18=.024;let q,cap,ouvre=0,pique=0,roule=0;const saut=(w,h)=>{const D9=2*sqrt(2*h/9.8);return w<0||w>D9?0:h*4*(w/D9)*(1-w/D9)}
   if(X<Q.vole){const k=.02*sin(X*1.4),h=saut(X-CHOCS[0][0],.016);q=[-.17+.010*sin(X*2.1),.945+.012*X,.056*.72+.012+h];cap=2.1+.6*X+k;pique=-.05}
   else if(X<Q.large){const w=X-Q.vole,k=w/(Q.large-Q.vole);ouvre=min(1,w/.10);q=[-.17+.16*k+.10*k*k+.04*sin(w*22),.96+.16*k,.062+.50*k**1.4+.02*sin(w*31)];cap=2.9+1.2*k;pique=.5*k}
   else if(X<Q.revient-.62){m.visible=false;return}
   else{const w=clamp((X-Q.revient+.62)/.62),e=this.rebord(p);if(!e){m.visible=false;return}const h=1-w,c=R9.la(S,.9*h+.12*sin(w*13)*h,1.0*h,0),b=R9.la(S,0,0,0);ouvre=w<1?1:1-ease(clamp((X-Q.revient-.12)/.16));m.position.set(e.x+(c[0]-b[0]),e.y-.55*h*h+.10*sin(w*9)*h,e.z+(c[2]-b[2]));m.rotation.set(.35*h,S.h+mix(.4,1.5,w)+.10*sin(X*3),0,'YXZ');m.scale.setScalar(t18*1.35);m.visible=true;uAile.value.set(ouvre,X*150,X>Q.revient?X*9:0,0);return}
   const w9=R9.la(S,q[0],q[1],q[2]);m.position.set(w9[0],w9[1],w9[2]);m.rotation.set(pique,S.h+cap,roule,'YXZ');m.scale.setScalar(t18);m.visible=true;uAile.value.set(ouvre,X*150,X<Q.vole?X*14:0,0)},
  rebord(p){const m=p.shield.visible&&p.worn?.ecu?.m;if(!m){p.hands[0].hand.updateWorldMatrix(true,false);return p.hands[0].hand.localToWorld(v1.set(0,.10,-.02))}m.updateWorldMatrix(true,false);return M18.sommet(m,v1)},
  vue:(()=>{
   const Q=Q18
   const v=R9.vues(
    [Q.large,(u,X)=>({de:[mix(.24,.16,u),mix(1.80,1.68,u),mix(.455,.53,u)],a:[mix(.10,.09,u),-.10,mix(.04,.07,u)],f:mix(38,36,u),large:.25})],
    [Q.semelle,(u,X,p,S)=>{const f=piste(LUI,X)[0];return {de:[mix(1.15,.95,u),f+mix(3.05,2.62,u),.17],a:[mix(-.05,.0,u),f-.2,mix(1.18,1.28,u)],f:mix(52,57,u),large:.45}}],
    [Q.coup,(u,X)=>{const k=ease(clamp(u*1.25));return {de:[mix(.44,.31,k),mix(1.36,1.00,k),mix(.17,.115,k)],a:[mix(.10,.255,k),mix(-.10,.38,k),mix(.86,.60,k)],f:mix(56,64,k),large:.3}}],
    [Q.pose,(u,X)=>({de:[mix(1.22,1.50,ease(u)),mix(2.05,2.72,ease(u)),mix(.27,.33,u)],a:[mix(.12,.04,u),.20,mix(.80,1.14,ease(u))],f:mix(57,52,u),large:.45})],
    [Q.fin,(u,X)=>{const k=ease(clamp((X-Q.pose)/.9)),l=clamp((X-Q.pose)/(Q.fin-Q.pose));return {de:[mix(.70,.92,l),mix(2.10,2.36,l),mix(.26,.46,l)],a:[mix(.02,.0,k),.30,mix(1.12,1.33,k)],cote:.24,f:mix(60,55.5,l),large:.35}}])
   return (p,S,X,u)=>{
    const r=v(p,S,X,u);R9.cadrer(S,r);const un=X<Q.large,trois=X>=Q.semelle&&X<Q.coup
    if(un&&!parade.mire){const O=U18.objets,tour=Array.from({length:14},(_,i)=>{const h=i/14*tau,q=R9.la(S,EAU[0]+cos(h)*EAU[2]*1.12,EAU[1]+sin(h)*EAU[3]*1.12);return [q[0],q[2]]});parade.mire=()=>M18.mirer(S,S.sol+.003,tour,[O.flaque,O.cailloux,O.couronne,O.bete])}else if(!un&&parade.mire){parade.mire=null;M18.ternir()}
    S.flou18=un?1:trois?.35:X>=Q.pose?.38*etape(0,.5,X-Q.pose):0;S.point18=un?2.2:trois?2.0:X>=Q.pose?1.9:0
    if(trois){R9.eclaire(p,S,0,0xffb878,1.15*etape(2.95,3.25,X),.62,1.10,.16,1.7);R9.eclaire(p,S,1,0xffb870,2.4,-1.3,-1.4,1.9,4.5)}else if(X>=Q.pose)R9.eclaire(p,S,0,0xffe0b4,1.1*etape(0,.4,X-Q.pose),.9,1.9,.55,3.6);else R9.eteint(p,S)
    {const O=U18.objets;O.flaque.visible=O.cailloux.visible=true;O.semelle.visible=trois&&!p.legs[1].perdu;O.couronne.visible=uCour.value.z>0&&uCour.value.z<.50&&X<Q.pose;O.gouttes.visible=uCour.value.z>0&&uCour.value.z<1.1&&X<Q.pose}M18.flouter(p,un);M18.bete(p,X<Q.pose);return r}
  })(),
  fin(p,S){parade.mire=null;M18.ternir();S.son9?.taire(.4);p.jambes18=null;for(const l of p.legs){l.px=null;l.swing=null}M18.finir(p,S);R9.eteint(p,S);S.feu9=null;const O=U18.objets;if(O){for(const k in O)O[k].visible=false;world.add(O.semelle)}p.h=S.h;p.x=S.x;p.z=S.z;p.cime9=null;if(p.cape)parade.souffler(p,0);tribunes.chut=0}}
 marcher.apres=(p,S,X)=>{if(p.armed&&X<Q18.pose+.4)M18.relever(p);if(X>Q18.pose)M18.montrerEcu(p,etape(Q18.pose+.1,Q18.penche+.2,X));if(X>Q18.revient-.7)marcher.voler(p,S,X)}
 machinerie18.grandes.geant={sons:['clameur18','pas18','cailloux18','gerbe18','aile18','plaque18']}
 L.geant=Object.assign(marcher,{name:L.geant.name,price:L.geant.price,note:'Les cailloux sautent avant qu\u2019on te voie. Puis tu te penches, et tu regardes.',court:L.geant})
}
//@@ fresque.js
'use strict'
const fresque19={but:'',montrer(){},ranger(){}}
{
 const W=fresque19,o=$('#veil'),dom=!R.software&&typeof document.createElement==='function'&&!!document.body&&typeof Image==='function'&&typeof setTimeout==='function'&&typeof o?.append==='function'
 const titres={maison:'Ta maison',histoire:'Ton histoire'},conseils=['Reste un instant au menu : la ville s\u2019y prépare toute seule, et elle s\u2019ouvre bien plus vite.','Devant un marchand, ton doigt fait tourner l\u2019arme ou le bouclier que tu regardes.','La foire t\u2019attend : tir à l\u2019arc, course de chevaux et quilles. Cherche son grand panneau sur la place.',
  'En duel, glisse depuis Frappe : chaque direction donne un autre coup.','Un bon repas te donne de l\u2019entrain : tu marches plus vite.','Les habitants n\u2019oublient pas ce que vous vous êtes dit.','Un ami peut venir se promener dans ta ville : « Avec un ami », au menu.','Dans ta garde-robe, tu changes de visage quand tu veux.']
 const hiver=()=>{try{return saisons12.but().sol>.3}catch{return false}},vues=['place','rue','port'],tour=keep.get('fresque19',0)|0
 const milieux={maison:22,port:26,hiver:44,place:50,rue:44}
 const quelle=()=>['maison','chevalier'].includes(W.but)?'maison':W.but==='histoire'?'rue':hiver()?'hiver':vues[tour%vues.length]
 if(dom){
  const T9=make('div','fresque19'),bas=make('div','bas19'),nom=make('b',''),mot=make('p','');bas.append(nom,mot);const images={};let la='',voulue='',fin=0,n=tour
  const charger=k=>{let i=images[k];if(i)return i;i=images[k]=new Image();i.alt='';i.decoding='async';if(i.style)i.style.objectPosition=milieux[k]+'% 50%';i.onload=()=>{i.prete19=true;if(voulue===k)poser(k)};i.src='voile-'+k+'.webp?v=20';return i}
  const poser=k=>{if(la!==k){for(const q of [...T9.children])if(q!==bas)q.remove();T9.prepend(images[k]);la=k}o.classList.add('peinte19')}
  T9.append(bas);o.append(T9);keep.set('fresque19',(tour+1)%840)
  W.montrer=()=>{if(voulue)return;const k=quelle();voulue=k;clearTimeout(fin);nom.textContent=titres[k==='maison'?'maison':W.but]||'Heaumebourg';mot.textContent=conseils[n++%conseils.length];if(charger(k).prete19)poser(k)}
  W.ranger=()=>{if(!voulue)return;voulue='';clearTimeout(fin);fin=setTimeout(()=>{if(!voulue)o.classList.remove('peinte19')},700)}
  charger(quelle());setTimeout(()=>charger('maison'),9000)
 }
}
//@@ faille.js
'use strict'
const faille={on:true,pret:false,actif:false,reste:0}
if(!R.software&&typeof piste==='object'&&piste?.sol){
 const Z=faille,LONG=6.4,LARGE=.30,W=2048,H=192,FOND=.27,v1=V(),v2=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),m1=new T.Matrix4(),IMPACT=Z.impact=1.15,e9=new T.Euler()
 let graine=7411;const r=(a=0,b=1)=>{graine=(graine*16807)%2147483647;return a+(b-a)*(graine-1)/2147483646}
 const lis=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)}
 const ampleur=Z.ampleur=l=>lis(0,.55,l)*(1-.78*lis(1.6,LONG,l))*(1-lis(LONG-.7,LONG,l))
 const bords=[0,1].map(()=>{const L=[[0,.4]];let l=0;while(l<LONG){l+=r(.045,.15);L.push([l,r()<.16?r(1.35,1.75):r(.70,1.25)])}return L}),axe=l=>.012*sin(l*2.3+.6)+.006*sin(l*5.9)
 const bord=(k,l)=>{const L=bords[k];let i=0;while(i<L.length-2&&L[i+1][0]<l)i++;const u=clamp((l-L[i][0])/((L[i+1][0]-L[i][0])||1));return (.004+.080*ampleur(l))*mix(L[i][1],L[i+1][1],u)}
 Z.bord=bord;Z.axe=axe
 const PLAQUES=[],FISSURES=[]
 for(const k of [0,1]){let l=.34+k*.07,d=r(.12,.2);const s=k?1:-1;let pente=r(-.35,.35);while(l<LONG-1.0){const a=ampleur(l),n=l+r(.15,.40)*mix(.75,1.15,a),d2=clamp(r(.13,.34)*mix(.62,1.1,a),.10,.40),p2=r(-.45,.45);PLAQUES.push({k,s,l0:l,l1:n,d0:d,d1:d2,p0:pente,p1:p2,haut:a>.14?(r(.35,1)**1.3)*.14*a+.008:.004,tour:r(-.16,.16),ep:r(.045,.075)});FISSURES.push([l,k,pente,d]);l=n;d=d2;pente=p2}FISSURES.push([l,k,pente,d])}
 const texte=new Uint16Array(W*H*4),demi=T.DataUtils.toHalfFloat,tex=new T.DataTexture(texte,W,H,T.RGBAFormat,T.HalfFloatType)
 const dessiner=function*(){
  const n1=Array.from({length:512},()=>r()),val=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v),h=(p,q)=>n1[((p*73+q*179)%512+512)%512];return mix(mix(h(i,j),h(i+1,j),a),mix(h(i,j+1),h(i+1,j+1),a),b)},fbm=(x,y)=>.55*val(x,y)+.3*val(x*2.1+7,y*2.1+3)+.15*val(x*4.3+1,y*4.3+9)
  const E=new Float32Array(W*H).fill(9),px=W/LONG,py=H/(2*LARGE)
  const seg=(ax,ay,bx,by,wa,wb)=>{const m=.05,i0=max(0,Math.floor((min(ax,bx)-m)*px)),i1=min(W-1,Math.ceil((max(ax,bx)+m)*px)),j0=max(0,Math.floor((min(ay,by)-m+LARGE)*py)),j1=min(H-1,Math.ceil((max(ay,by)+m+LARGE)*py)),ux=bx-ax,uy=by-ay,L2=ux*ux+uy*uy||1e-6;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=(i+.5)/px-ax,y=(j+.5)/py-LARGE-ay,t9=clamp((x*ux+y*uy)/L2),d=hypot(x-ux*t9,y-uy*t9)-mix(wa,wb,t9),o=j*W+i;if(d<E[o])E[o]=d}}
  for(const [l,k,p,d] of FISSURES){const s=k?1:-1,b=bord(k,l),n=4;let x=l,y=axe(l)+s*b*.6;for(let i=1;i<=n;i++){const u=i/n,X=l+p*d*u+r(-.012,.012),Y=axe(l)+s*(b+d*u*1.12);seg(x,y,X,Y,.0095*(1-.7*(i-1)/n),.0095*(1-.7*u));if(i===2&&r()<.5){const q=r(-1,1);seg(X,Y,X+q*.09,Y+s*.05,.004,.0012)}x=X;y=Y}}
  yield
  for(let i=0;i<W;i++){const l=(i+.5)/px,c=axe(l),a=ampleur(l),wp=bord(1,l),wm=bord(0,l),wx=(wp+wm)/2,prof=FOND*mix(.10,1,Math.pow(a,.7)),f=Math.floor(l*9.3),j1=.10+.10*n1[f%512],j2=.40+.16*n1[(f*7+3)%512];
   for(let j=0;j<H;j++){const e=(j+.5)/py-LARGE-c,o=(j*W+i)*4,t9=min(wp-e,e+wm),x=clamp(t9/max(.004,wx)),g=fbm(l*38.,e*46.+9),g2=fbm(l*150.,e*150.);let h=0
    if(t9>0){const q=x+.10*(g-.5),d=q<j1?q/j1*.30:q<j1+.10?.30+(q-j1)/.10*.05:q<j2+.12?.35+(q-j1-.10)/(j2+.02-j1)*.36:q<j2+.22?.71+(q-j2-.12)*.5:.76+(q-j2-.22)/(.78-j2)*.24;h=-prof*clamp(d,.004,1)-.006*(g2-.3)}
    const w=-E[j*W+i];if(w>0)h=min(h,-w*3.6-.002);const dehors=max(0,-t9),bout=min(1,a*3),pou=Math.exp(-dehors/.020)*bout*(.45+.75*g)
    texte[o]=demi(h);texte[o+1]=demi(t9>0?Math.exp(h*9.5)*(1-.42*x):w>0?.16:1);texte[o+2]=demi(clamp(pou));texte[o+3]=demi(g*.6+g2*.4)}
   if(i%96===95)yield}
  tex.minFilter=T.LinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true}
 const u=Z.u={tFaille:{value:tex},uDe:{value:new T.Vector2(1,1)},uForce9:{value:1},uSangF:{value:new T.Vector4(0,3,.6,0)},uSoleilF:{value:V(.3,.4,.8)},uRoche:{value:new T.Color(.40,.315,.25)},uRoche2:{value:new T.Color(.235,.185,.155)},uCraie:{value:new T.Color(.80,.76,.74)}}
 const gq=new T.PlaneGeometry(LONG,2*LARGE,48,4).rotateX(-PI/2),
  matiere=Z.matiere=(u,{L=LONG,l2=2*LARGE,fond=FOND,rond=false}={})=>{const matC=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:320,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4});matC.customProgramCacheKey=()=>'faille29'+(rond?'r':'')
 matC.onBeforeCompile=s=>{Object.assign(s.uniforms,u);s.vertexShader='attribute vec2 lieu9;varying vec2 vF9;varying vec3 vO9,vX9,vZ9;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vF9=lieu9;{mat3 m9=mat3(modelMatrix);vec3 c9=cameraPosition-(modelMatrix*vec4(position,1.)).xyz;vO9=vec3(dot(c9,m9[0]),dot(c9,m9[2]),c9.y);vX9=mat3(viewMatrix)*m9[0];vZ9=mat3(viewMatrix)*m9[2];}')
  s.fragmentShader=`varying vec2 vF9;varying vec3 vO9,vX9,vZ9;uniform sampler2D tFaille;uniform vec2 uDe;uniform float uForce9;uniform vec4 uSangF;uniform vec3 uSoleilF,uRoche,uRoche2,uCraie;float om9=1.,lu9=0.;vec3 no9=vec3(0.,0.,1.);
   vec4 lf(vec2 p){return texture2D(tFaille,vec2(p.x/${L.toFixed(3)},p.y/${l2.toFixed(3)}+.5));}
   `+s.fragmentShader.replace('#include <map_fragment>',`
   {vec2 p=vF9;float gm=(lf(p).a-.5)*.22;${rond?`if(length(p-vec2(${(L/2).toFixed(3)},0.))>uDe.y+gm)discard;`:'if(p.x<uDe.x+gm||p.x>uDe.y+gm)discard;'}vec4 a=lf(p);float dedans=smoothstep(-.0008,-.0045,a.r),craie=a.b*(1.-dedans);if(max(dedans,craie)<.02)discard;
    vec3 V9=normalize(vO9),d9=-V9/max(V9.z,.16);vec3 q=vec3(p,0.);float pas=${(fond/22).toFixed(5)};
    if(dedans>.0){for(int i=0;i<23;i++){if(q.z<=lf(q.xy).r)break;q+=d9*pas;}float b=pas*.5;q-=d9*b;for(int i=0;i<4;i++){b*=.5;q+=d9*(q.z<=lf(q.xy).r?-b:b);}}
    // le sang, à plat au fond, de plus en plus haut autour du corps
    float ns=uSangF.x*smoothstep(uSangF.z,uSangF.z*.35,abs(p.x-uSangF.y)),zs=mix(-.30,-.050,ns);bool sang9=ns>.01&&q.z<zs&&dedans>.3;if(sang9){q=vec3(p,0.)+d9*(-zs);}
    vec4 t=lf(q.xy);const float e=.0034;vec2 g=vec2(lf(q.xy+vec2(e,0.)).r-lf(q.xy-vec2(e,0.)).r,lf(q.xy+vec2(0.,e)).r-lf(q.xy-vec2(0.,e)).r)/(2.*e);no9=sang9?normalize(vec3(sin(q.x*19.+1.7*sin(q.y*23.)),cos(q.y*27.+1.3*sin(q.x*13.)),22.)):normalize(vec3(-clamp(g,-3.2,3.2),1.));
    // l'ombre du bord sur la paroi d'en face
    {vec3 s9=uSoleilF/max(uSoleilF.z,.15)*(-q.z)/9.;vec3 w=q+vec3(0.,0.,.004);float c=0.;for(int i=0;i<9;i++){w+=s9;c=max(c,(lf(w.xy).r-w.z)*(1.+float(i)*.0));}om9=1.-smoothstep(.0,.010,c);}
    float pr=-q.z,st=fract(pr*21.+t.a*.55+sin(q.x*3.)*.25);vec3 roche=mix(uRoche,uRoche2,smoothstep(.35,.65,st))*(.62+.76*t.a);roche=mix(roche,uCraie*(.75+.4*t.a),smoothstep(.022,.0,pr)*.75*smoothstep(.10,.40,t.b));float ao=mix(1.,lf(q.xy).g,.96)*mix(1.,.55,smoothstep(.10,.27,pr));
    vec3 c=roche*ao;if(sang9){c=vec3(.27,.002,.008);om9=mix(om9,1.,.4);lu9=.5;}
    c=mix(uCraie*(.62+.55*a.a),c,dedans);om9=mix(1.,om9,dedans);float al=max(dedans,craie*smoothstep(.18,.62,craie*.8+a.a*.5)*.9);
    diffuseColor=vec4(c,al*uForce9);if(diffuseColor.a<.012)discard;}`)
  .replace('#include <specularmap_fragment>','float specularStrength=lu9*.9;').replace('#include <normal_fragment_maps>','normal=normalize(normalize(vX9)*no9.x+normalize(vZ9)*no9.y+normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz)*no9.z);')
  .replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n reflectedLight.directDiffuse*=om9;reflectedLight.directSpecular*=om9;')};return matC},matC=matiere(u)
 {const P=gq.attributes.position,L9=new Float32Array(P.count*2);for(let i=0;i<P.count;i++){L9[i*2]=P.getX(i)+LONG/2;L9[i*2+1]=P.getZ(i)}gq.setAttribute('lieu9',new T.BufferAttribute(L9,2))}
 const creux=Z.creux=new T.Mesh(gq,matC);creux.receiveShadow=true;creux.frustumCulled=false;creux.renderOrder=-.55;creux.visible=false;creux.name='faille29';creux.matrixAutoUpdate=false;world.add(creux)
 const DESSUS=[],TRANCHE=[];let gd=null,gt=null,dessus=null,tranche=null,eclats=null
 const batirPlaques=()=>{const I=[],J=[],C=[];let n=0,m=0
  for(const q of PLAQUES){const {k,s,l0,l1,d0,d1,p0,p1}=q,P=[],ajout=(l,e)=>P.push([l,e]),jeu=.006;ajout(l0+jeu,axe(l0)+s*(bord(k,l0)+.002));for(const [l] of bords[k])if(l>l0+.02&&l<l1-.02)ajout(l,axe(l)+s*(bord(k,l)+.002));ajout(l1-jeu,axe(l1)+s*(bord(k,l1)+.002));const nb=P.length;ajout(l1-jeu+p1*d1,axe(l1)+s*(bord(k,l1)+d1));if(l1-l0>.24)ajout((l0+l1)/2+(p0*d0+p1*d1)/2,axe((l0+l1)/2)+s*(bord(k,(l0+l1)/2)+(d0+d1)/2+r(-.03,.05)));ajout(l0+jeu+p0*d0,axe(l0)+s*(bord(k,l0)+d0))
   const T9=T.ShapeUtils.triangulateShape(P.map(([x,y])=>new T.Vector2(x,y)),[]);q.P=P;q.n0=n;for(const [i,j,h] of T9){const a=(P[j][0]-P[i][0])*(P[h][1]-P[i][1])-(P[j][1]-P[i][1])*(P[h][0]-P[i][0]);I.push(n+i,n+(a>0?h:j),n+(a>0?j:h))}n+=P.length;
   const A=[l0+p0*d0,axe(l0)+s*(bord(k,l0)+d0)],B=[l1+p1*d1,axe(l1)+s*(bord(k,l1)+d1)];q.A=A;q.B=B;q.loin=(d0+d1)/2+(bord(k,l0)+bord(k,l1))/2*0;q.ang=Math.asin(clamp(q.haut/max(.06,(d0+d1)/2),0,.72));q.m0=m;const c=P.length;q.ec=P.map(()=>[r(-.008,.008),r(.75,1.2),r(.8,1.15)])
   for(let i=0;i<c;i++){const i2=(i+1)%c;for(let y=0;y<3;y++){const a=m+i*4+y,b=m+i2*4+y;J.push(a,a+1,b,b,a+1,b+1)}const g9=q.ec[i][2];C.push(.86,.83,.82, .80*g9,.75*g9,.72*g9, .42*g9,.335*g9,.27*g9, .20*g9,.16*g9,.135*g9)}m+=c*4}
  gd=new T.BufferGeometry();gd.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage));gd.setAttribute('normal',new T.BufferAttribute(new Float32Array(n*3),3).setUsage(T.DynamicDrawUsage));gd.setIndex(I)
  gt=new T.BufferGeometry();gt.setAttribute('position',new T.BufferAttribute(new Float32Array(m*3),3).setUsage(T.DynamicDrawUsage));gt.setAttribute('color',new T.Float32BufferAttribute(C,3));gt.setIndex(J);gt.setAttribute('normal',new T.BufferAttribute(new Float32Array(m*3).map((_,i)=>i%3===1?1:0),3))
  dessus=Z.dessus=new T.Mesh(gd,piste.sol.material);tranche=Z.tranche=new T.Mesh(gt,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,flatShading:true}));
  tranche.material.onBeforeCompile=s=>{s.uniforms.uVoile=ciel.commun.uVoile;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vG29;').replace('#include <project_vertex>','#include <project_vertex>\nvG29=transformed;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vG29;uniform sampler2D uVoile;').replace('#include <color_fragment>','#include <color_fragment>\n{vec2 g=vec2(vG29.x+vG29.z*.7,vG29.y*1.6+vG29.x*.4-vG29.z*.5);float n=texture2D(uVoile,g*1.9).r,m=texture2D(uVoile,g*6.3+.3).g,k=texture2D(uVoile,g*17.+.7).r;diffuseColor.rgb*=.30+.55*n+.50*m+.42*k;}')}
  for(const o of [dessus,tranche]){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.visible=false;o.matrixAutoUpdate=false;world.add(o)}dessus.name='plaques29';tranche.name='tranches29'
  const g=new T.IcosahedronGeometry(1,1),A=g.attributes.position,vu=new Map();for(let i=0;i<A.count;i++){v1.fromBufferAttribute(A,i);const c=v1.toArray().map(x=>x.toFixed(2)).join();if(!vu.has(c))vu.set(c,r(.72,1.18));v1.multiplyScalar(vu.get(c));A.setXYZ(i,v1.x*1.2,v1.y*.72,v1.z)}g.computeVertexNormals()
  eclats=Z.eclats=new T.InstancedMesh(g,new T.MeshLambertMaterial({color:0xffffff,flatShading:true}),NE);eclats.castShadow=eclats.receiveShadow=true;eclats.frustumCulled=false;eclats.visible=false;eclats.count=0;eclats.name='eclats29';const c=new T.Color();for(let i=0;i<NE;i++)eclats.setColorAt(i,c.setRGB(...(i%4===0?[.74,.70,.68]:i%3?[.40,.325,.265]:[.52,.44,.38])).multiplyScalar(r(.75,1.15)));world.add(eclats)}
 const NE=120,E9=Array.from({length:NE},()=>({p:[0,0,0],v:[0,0,0],q:new T.Quaternion(),w:[0,0,0],t:0,r:0,pose:0}))
 let M=new T.Matrix4(),de=[0,0],age=0,av=[0,0,-1],dr=[1,0,0],O9=[0,0,0]
 const monde=Z.monde=(l,e,y=0,o=v1)=>o.set(O9[0]+av[0]*l+dr[0]*e,O9[1]+y,O9[2]+av[2]*l+dr[2]*e)
 const bouger=()=>{const P=gd.attributes.position,N=gd.attributes.normal,Q=gt.attributes.position
  for(const q of PLAQUES){const x=age-(q.t0??1e9),s=q.s;let k=0;if(x>0){k=1-Math.exp(-x*15)*cos(x*17);k*=Z.force}if(q.pese>0){q.presse=min(1,(q.presse||0)+Z.dt*7);k*=mix(1,q.pese<1?.35:.06,ease(q.presse))}const an=q.ang*k,saut=x>0?.055*Math.exp(-x*9)*sin(min(PI,x*16))*ampleur(q.l0):0,ax=q.B[0]-q.A[0],ay=q.B[1]-q.A[1],al=hypot(ax,ay)||1,ux=ax/al,uy=ay/al,c=cos(an),n=sin(an),ferme=Z.force
   const g9=(q.P[0][0]-q.A[0])*-uy+(q.P[0][1]-q.A[1])*ux<0?-1:1,px=-uy*g9,py=ux*g9,place=(l,e,b)=>{const X=l-q.A[0],Y=e-q.A[1],t9=X*ux+Y*uy,D=X*px+Y*py,h=D*c+b*n;return [q.A[0]+ux*t9+px*h,q.A[1]+uy*t9+py*h,D*n-b*c+saut+.004]}
   q.P.forEach(([l,e],i)=>{const a=place(l,e,0);monde(a[0],a[1],a[2]);v1.y+=level(v1.x,v1.z)-O9[1]+0;P.setXYZ(q.n0+i,v1.x,v1.y,v1.z)
    const [j1,j2]=q.ec[i],cx=(q.l0+q.l1)/2,cy=(q.A[1]+q.B[1])/2,vx=l-cx,vy=e-cy,h=hypot(vx,vy)||1,o=q.m0+i*4;for(let y=0;y<4;y++){const b=[0,.007,q.ep*.45*j2,q.ep*j2][y],w=[0,.006,.003+j1,-.010+j1][y],z=place(l+vx/h*w,e+vy/h*w,b);monde(z[0],z[1],z[2]);v1.y+=level(v1.x,v1.z)-O9[1];Q.setXYZ(o+y,v1.x,v1.y,v1.z)}})
   const a=place(q.A[0],q.A[1],0),b=place(q.B[0],q.B[1],0),d=place(q.P[0][0],q.P[0][1],0),f=place((q.l0+q.l1)/2,axe(q.l0)+s*(bord(q.k,q.l0)),0);const e1=[b[0]-a[0],b[2]-a[2],b[1]-a[1]],e2=[f[0]-a[0],f[2]-a[2],f[1]-a[1]];let nx=e1[1]*e2[2]-e1[2]*e2[1],ny=e1[2]*e2[0]-e1[0]*e2[2],nz=e1[0]*e2[1]-e1[1]*e2[0];const l9=(nz<0?-1:1)/(hypot(nx,ny,nz)||1);nx*=l9;ny*=l9;nz*=l9
   for(let i=0;i<q.P.length;i++)N.setXYZ(q.n0+i,av[0]*nx+dr[0]*ny,nz,av[2]*nx+dr[2]*ny)}
  P.needsUpdate=N.needsUpdate=Q.needsUpdate=true}
 Z.poser=(x,y,z,a,d)=>{if(!Z.on||!Z.pret)return false;av=a;dr=d;O9=[x,y,z];age=0;Z.force=1;for(const q of PLAQUES){q.t0=null;q.pese=q.presse=0}for(const g of E9)g.t=0;m1.makeBasis(v1.set(...a),v2.set(0,1,0),V(...d));monde(LONG/2,0,.014);m1.setPosition(v1);creux.matrix.copy(m1);creux.matrixWorldNeedsUpdate=true;u.uDe.value.set(IMPACT,IMPACT);u.uForce9.value=1;u.uSangF.value.set(0,3,.6,0);Z.actif=true;Z.reste=16;Z.lance=0;for(const o of [creux,dessus,tranche])o.visible=false;eclats.visible=false;eclats.count=0;return true}
 Z.ouvrir=k=>{if(!Z.actif)return;const a=IMPACT*(1-k),b=mix(IMPACT,LONG,k);u.uDe.value.set(a-.02,b);creux.visible=dessus.visible=tranche.visible=k>0
  for(const q of PLAQUES)if(q.t0===null&&(q.l0+q.l1)/2>=a&&(q.l0+q.l1)/2<=b)q.t0=age+(q.k?.0:.018)
  while(Z.lance<NE&&Z.lance<k*NE*1.15){const i=Z.lance++,g=E9[i],pres=i%3!==0,l=pres?clamp(IMPACT+(r()-.5)*2.0*r(.3,1),.2,LONG-.6):r(.3,LONG-1.2),am=max(.15,ampleur(l)),s=i%2?1:-1,e=axe(l)+s*(bord(i%2,l)+.01);monde(l,e,.03).toArray(g.p);const h=r(.5,1.9)*s,f=r(-.5,1.1);g.v=[dr[0]*h+av[0]*f,r(1.8,4.8)*mix(.5,1.1,am),dr[2]*h+av[2]*f];g.r=(.009+.046*r()**2.6)*mix(.7,1.2,am);g.w=[r(-14,14),r(-9,9),r(-14,14)];g.q.setFromEuler(e9.set(r(0,6),r(0,6),r(0,6)));g.t=1;g.pose=0}eclats.visible=Z.lance>0}
 Z.peser=(l0,l1)=>{for(const q of PLAQUES){const m=(q.l0+q.l1)/2;q.pese=m>l0&&m<l1?1:m>l0-.2&&m<l1+.25?.5:0}Z.poids=.5}
 Z.dt=0;Z.poids=0;Z.avancer=d=>{if(!Z.actif)return;age+=d;Z.dt=d;if(age<2.2||Z.force<1||Z.poids>0)bouger();Z.poids-=d;let n=0,vifs=0;for(const g of E9){if(!g.t)continue;if(!g.pose){vifs++;let h=d;while(h>1e-5){const k=min(h,1/90);h-=k;g.v[1]-=9.8*k;for(let c=0;c<3;c++)g.p[c]+=g.v[c]*k;const y=level(g.p[0],g.p[2])+g.r*.55;if(g.p[1]<y){g.p[1]=y;const X=g.p[0]-O9[0],Y=g.p[2]-O9[2],l=X*av[0]+Y*av[2],e=X*dr[0]+Y*dr[2];if(l>0&&l<LONG&&abs(e-axe(l))<bord(e>axe(l)?1:0,l)+.004){g.t=0;break}if(abs(g.v[1])<.55){g.pose=1;break}g.v[1]*=-.30;g.v[0]*=.58;g.v[2]*=.58;for(let c=0;c<3;c++)g.w[c]*=.5}const w=hypot(...g.w)||1e-4;q1.setFromAxisAngle(v2.set(g.w[0]/w,g.w[1]/w,g.w[2]/w),w*k);g.q.premultiply(q1).normalize()}}if(!g.t)continue;m1.compose(v1.set(...g.p),g.q,v2.setScalar(g.r*Z.force));eclats.setMatrixAt(n++,m1)}
  if(eclats.count!==n||vifs){eclats.count=n;eclats.instanceMatrix.needsUpdate=true}}
 Z.vieillir=d=>{if(!Z.actif)return;Z.reste-=d;if(Z.reste<2.2){Z.force=clamp(Z.reste/2.2);u.uForce9.value=clamp(Z.reste/1.4)}Z.avancer(d);if(Z.reste<=0)Z.cacher()}
 Z.sang=(k,l,n)=>{u.uSangF.value.set(k,l,n,0)}
 Z.soleil=(x,y,z)=>{const n=hypot(x,y,z)||1;u.uSoleilF.value.set((x*av[0]+z*av[2])/n,(x*dr[0]+z*dr[2])/n,y/n)}
 Z.cacher=()=>{Z.actif=false;for(const o of [creux,dessus,tranche,eclats])if(o)o.visible=false}
 Z.preparer=function*(){yield* dessiner();batirPlaques();yield;R.initTexture?.(tex);yield;Z.pret=true}
 listeners.push((name,e)=>{if(name==='round'||name==='town')Z.cacher();if(name==='tick'&&Z.actif&&!(typeof fatal==='object'&&fatal.S))Z.vieillir(e.d)})
 {const k=Z.preparer(),pas=()=>{if(!Z.pret&&!k.next().done)coulisses.file.unshift(pas)};coulisses.file.push(pas)}
}
//@@
