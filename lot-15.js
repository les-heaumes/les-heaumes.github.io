// Les Heaumes : 38 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ temoin.js
'use strict'
const temoin18={niveau:0,la:'',et:'',noter(){},ouvrir(){},lever(){},fermer(){}}
if(!R.software&&typeof carnet==='object'&&typeof document.createElement==='function'){
 const W=temoin18,V=+(document.querySelector?.('script[src*="carnet.js"]')?.src?.match?.(/v=(\d+)/)?.[1])||48,cle='temoin18';partie.communs?.add(cle)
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
  p0=p;t0=t;g0=g}
 P.balayee=()=>{const q=A.liste.at(-1);if(q&&performance.now()-der<160&&neuf)q[13]=1}
 const garder=()=>{if(neuf){neuf=false;keep.set(cle,A.liste.slice(-MAX))}};listeners.push(n=>{if(n==='end'||n==='town'||n==='room')garder()});document.addEventListener?.('visibilitychange',()=>{if(document.hidden)garder()})
 const nombre=x=>String(x).replace('.',','),heure=j=>{const d=new Date(j),z=x=>String(x).padStart(2,'0');return z(d.getDate())+'/'+z(d.getMonth()+1)+' '+z(d.getHours())+':'+z(d.getMinutes())},lieux={duel:'En duel',ville:'En ville',salle:'Dans les maisons',entree:'Entrées'}
 const causes=['cause inconnue','notre calcul','la page après nous','la page tenue ailleurs','la carte','l’écran n’a pas appelé','sans mesure']
 A.texte=()=>{
  P.relever?.();const K=P.releves?.()||[],V=document.querySelector?.('script[src*="carnet.js"]')?.src?.match?.(/v=(\d+)/)?.[1]||'?',W=keep.get('temoin18',null)||{},m=keep.get('mesure14',null)||{},L=['LES HEAUMES, mesures du '+heure(Date.now()),
   'version '+V+' · '+(typeof depart==='object'&&depart.temps?.app||'appareil inconnu')+' ×'+nombre(globalThis.devicePixelRatio||1)+(m.q?' · système '+nombre(m.q):'')+' · fluidité : '+(P.choix[P.mode]?.[0]||P.mode)+' · écran '+round(1000/(P.beat||16.7))+' battements par seconde'+(P.frein?' · appareil bridé (batterie ou chaleur)':'')]
  const parts=Q=>{const dire=(k,mot)=>{const T=[0,0,0,0,0,0,0];for(const o of Q)if(Array.isArray(o[k]))o[k].forEach((n,i)=>T[i]+=n||0);const s=T.reduce((x,y)=>x+y,0);return s?' ; '+mot+' : '+T.map((n,i)=>n?causes[i]+' '+n:'').filter(Boolean).join(', '):''},b=Q.reduce((x,o)=>x+(o.B||0),0);return dire('q','retards')+dire('Q','dont accrocs')+(b?' ; ramasse-miettes '+b+' fois':'')}
  for(const l in lieux){const Q=K.filter(o=>o.l===l).slice(-6);if(!Q.length)continue;const s=Q.reduce((x,o)=>x+o.s,0),moy=k=>nombre((Q.reduce((x,o)=>x+(o[k]||0)*o.s,0)/s).toFixed(1));L.push(lieux[l]+' ('+round(s)+' s) : '+moy('i')+' images par seconde, '+moy('r')+' % en retard, pire '+max(...Q.map(o=>o.p))+' ms ; calcul '+moy('c')+', page '+moy('w')+', carte '+moy('u')+' ms ; finesse '+Q.map(o=>o.n+(o.d?'d':'')+(o.a?'a':'')).join(' ')+parts(Q))}
  if(A.liste.length){L.push('Accrocs (quand, où, depuis combien de temps, durée, calcul, ce que la carte apprenait, gestes) :');for(const q of A.liste.slice(-24).reverse())L.push('· '+heure(q[0])+' '+q[1]+' +'+nombre(q[2])+' s : '+q[3]+' ms, calcul '+q[4]+(q[5]>0||q[6]>0||q[7]>0?', neuf '+max(0,q[5])+'p '+max(0,q[6])+'i '+max(0,q[7])+'f':'')+(q[11]?', '+causes[q[11]]+(q[12]?' ('+q[12].join('/')+')':''):'')+(q[13]?', ramasse-miettes':'')+(q[8]?', '+q[8]:'')+(q[10]?' (et '+q[10]+' autres à la suite)':''))}
  else L.push('Aucun accroc relevé.')
  {const q=keep.get('finale29',null);if(Array.isArray(q)&&q.length)L.push('Coups finaux : '+q.slice(-6).map(o=>heure(o[0])+' '+o[1]+' '+nombre(o[2])+' images par seconde, pire '+o[3]+' ms, '+o[4]+' % en retard, finesse '+nombre(o[5])+(o[6]?' après '+o[6]+' cran'+(o[6]>1?'s':''):'')).join(' ; '))}
  const s9=x=>nombre((x/1000).toFixed(1));if(W.o?.length)L.push('Ouvertures : '+W.o.slice(-3).map(o=>heure(o.j)+' menu '+s9(o.menu)+' s (reçu '+s9(o.recus||o.recu||0)+', lu '+s9(o.lu||0)+(o.travail?' dont calcul '+s9(o.travail):'')+(o.pauses?.length>2?' et '+o.pauses[0]+' pauses '+s9(o.pauses[1])+', la pire '+s9(o.pauses[2]):'')+(o.forme?', arène '+s9(o.forme):'')+(o.appris?', matières '+s9(o.appris):'')+', bâti '+s9(o.bati||0)+(o.porte?', porte '+s9(o.porte)+', touchée '+s9(o.touche||0):'')+(o.tot?', touchée d’avance '+s9(o.tot):'')+(o.pret?', prêt '+s9(o.pret):'')+(o.coul?', coulisses '+s9(o.coul[0]):'')+(o.cachee?', cachée '+s9(o.cachee):'')+')').join(' ; '))
  if(W.d?.length)L.push('Passages : '+W.d.slice(-8).map(o=>o.la+' '+nombre(o.s)+' s').join(' ; '))
  if(typeof etalon19==='object')L.push(...(etalon19.texte?.()||[]))
  return L.join('\n')}
 let dit='',zone='',banc=''
 A.geste=o=>{const b=o.geste('Copier mes mesures',dit||'À envoyer à qui fait le jeu, quand il ralentit',async()=>{const s=A.texte();try{await navigator.clipboard.writeText(s);dit='Copiées. Colle-les dans ton message.';zone=''}catch{dit='Garde le doigt sur le texte pour le copier';zone=s}o.bruit('reglage');o.peindre()});const E=typeof etalon19==='object'&&etalon19.lancer?etalon19:null,m=E?o.geste('Mesurer cet appareil',banc||'Quinze secondes sans rien toucher, pour savoir ce qui ralentit',async()=>{if(E.force)return;o.bruit('reglage')
   const n=await E.lancer((k,sur)=>{banc='Mesure '+(k+1)+' sur '+sur+'…';const q=m.querySelector?.('small');if(q)q.textContent=banc});banc=n?'C’est fait. Touche « Copier mes mesures » et envoie-les.':'La mesure n’a pas pu se faire. Réessaie depuis le menu.';o.peindre()}):null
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
  if(!E.occupe&&(E.rates||0)<6&&E.reste()&&calme())E.essai().then(ok=>{if(!ok&&!E.stop)E.rates=(E.rates||0)+1})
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
 const lire=n=>{if(enRoute||B.octets[n]||B.rates[n]>2||typeof fetch!=='function'||typeof location!=='object'||location.protocol==='file:')return;enRoute=n;const rate=()=>{B.rates[n]=(B.rates[n]||0)+1};fetch('e-'+n+'.mp3?v=64',{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null).then(o=>{if(o)B.octets[n]=o;else rate()},rate).finally(()=>{enRoute=null;B.veiller()})}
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
 L.geant=Object.assign(marcher,{name:L.geant.name,price:L.geant.price,note:'Les cailloux sautent avant qu’on te voie. Puis tu te penches, et tu regardes.',court:L.geant})
}
//@@ fresque.js
'use strict'
const fresque19={but:'',montrer(){},ranger(){}}
{
 const W=fresque19,o=$('#veil'),dom=!R.software&&typeof document.createElement==='function'&&!!document.body&&typeof Image==='function'&&typeof setTimeout==='function'&&typeof o?.append==='function'
 const titres={maison:'Ta maison',histoire:'Ton histoire'},conseils=['Reste un instant au menu : la ville s’y prépare toute seule, et elle s’ouvre bien plus vite.','Devant un marchand, ton doigt fait tourner l’arme ou le bouclier que tu regardes.','La foire t’attend : tir à l’arc, course de chevaux et quilles. Cherche son grand panneau sur la place.',
  'En duel, glisse depuis Frappe : chaque direction donne un autre coup.','Un bon repas te donne de l’entrain : tu marches plus vite.','Les habitants n’oublient pas ce que vous vous êtes dit.','Un ami peut venir se promener dans ta ville : « Avec un ami », au menu.','Dans ta garde-robe, tu changes de visage quand tu veux.']
 const hiver=()=>{try{return saisons12.but().sol>.3}catch{return false}},vues=['place','rue','port'],tour=keep.get('fresque19',0)|0
 const milieux={maison:24,port:84,hiver:30,place:52,rue:42}
 const quelle=()=>['maison','chevalier'].includes(W.but)?'maison':W.but==='histoire'?'rue':hiver()?'hiver':vues[tour%vues.length]
 if(dom){
  const T9=make('div','fresque19'),bas=make('div','bas19'),nom=make('b',''),mot=make('p','');bas.append(nom,mot);const images={};let la='',voulue='',fin=0,n=tour
  const charger=k=>{let i=images[k];if(i)return i;i=images[k]=new Image();i.alt='';i.decoding='async';if(i.style)i.style.objectPosition=milieux[k]+'% 50%';i.onload=()=>{i.prete19=true;if(voulue===k)poser(k)};i.src='voile-'+k+'.webp?v=64';return i}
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
//@@ cratere.js
'use strict'
const cratere29={on:true,pret:false,actif:false,reste:0}
if(!R.software&&typeof faille==='object'&&faille.matiere){
 const acos9=x=>Math.acos(clamp(x,-1,1)),Z=cratere29,S=5.2,M2=S/2,W=896,FOND=.16,NR=12,v1=V(),v2=V(),q1=new T.Quaternion(),m1=new T.Matrix4(),e9=new T.Euler()
 let graine=90210;const r=(a=0,b=1)=>{graine=(graine*16807)%2147483647;return a+(b-a)*(graine-1)/2147483646},pol=(h,d)=>[d*cos(h),d*sin(h)],lis=(a,b,x)=>{const k=clamp((x-a)/(b-a));return k*k*(3-2*k)}
 const FENTES=[],ANNEAUX=[]
 for(let i=0;i<NR;i++){const h=i/NR*tau+r(-.15,.15),long=r(1.65,2.48),P=[];let dh=0;for(const d of [.12,.32,.52,.72,.92,1.12,1.34,1.58,1.84,2.12,2.42]){if(d>long)break;P.push([...pol(h+dh,d),d]);dh+=r(-.070,.070)}FENTES.push({h,long,P})}
 const enD=(f,d)=>{const P=f.P;for(let i=0;i<P.length-1;i++)if(d<=P[i+1][2]){const k=clamp((d-P[i][2])/(P[i+1][2]-P[i][2]));return [mix(P[i][0],P[i+1][0],k),mix(P[i][1],P[i+1][1],k)]}return P[P.length-1].slice(0,2)}
 const D1=FENTES.map(()=>r(.76,.94)),D2=FENTES.map((f,i)=>min(f.long-.06,r(1.26,1.62)))
 for(let i=0;i<NR;i++){const j=(i+1)%NR,A=FENTES[i],B=FENTES[j];for(const [D,ou] of [[D1,1],[D2,2]]){const a=enD(A,D[i]),b=enD(B,D[j]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],l=hypot(...m)||1,k=(D[i]+D[j])/2*r(.95,1.07)/l,m2=[m[0]*k,m[1]*k],n=[mix(a[0],m2[0],.5)*r(.98,1.05),mix(a[1],m2[1],.5)*r(.98,1.05)];ANNEAUX.push({i,j,ou,P:[a,n,m2,b]})}}
 const DALLES=[],anneau=(i,ou)=>ANNEAUX.find(q=>q.i===i&&q.ou===ou).P,entre=(f,d0,d1)=>f.P.filter(p=>p[2]>d0+.03&&p[2]<d1-.03).map(p=>p.slice(0,2))
 for(let i=0;i<NR;i++){const j=(i+1)%NR,A=FENTES[i],B=FENTES[j],a1=anneau(i,1),a2=anneau(i,2)
  DALLES.push({genre:'petale',P:[a1[0],...entre(A,D1[i],D2[i]),...a2,...entre(B,D1[j],D2[j]).reverse(),a1[3],a1[2],a1[1]],A:a1[0],B:a1[3],haut:r(.50,1)**1.2*.25,ep:r(.065,.105),t0:.02+r(0,.03)})
  if(i%4===1)DALLES.push({genre:'coin',P:[enD(A,.10),...entre(A,.10,D1[i]),...a1,...entre(B,.10,D1[j]).reverse(),enD(B,.10)],A:a1[0],B:a1[3],haut:-r(.05,.085),ep:.05,t0:0})}
 const texte=new Uint16Array(W*W*4),demi=T.DataUtils.toHalfFloat,tex=new T.DataTexture(texte,W,W,T.RGBAFormat,T.HalfFloatType)
 const dessiner=function*(){
  const n1=Array.from({length:512},()=>r()),val=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=x-i,v=y-j,a=u*u*(3-2*u),b=v*v*(3-2*v),h=(p,q)=>n1[((p*73+q*179)%512+512)%512];return mix(mix(h(i,j),h(i+1,j),a),mix(h(i,j+1),h(i+1,j+1),a),b)},fbm=(x,y)=>.55*val(x,y)+.3*val(x*2.1+7,y*2.1+3)+.15*val(x*4.3+1,y*4.3+9)
  const E=new Float32Array(W*W).fill(9),px=W/S
  const seg=(ax,ay,bx,by,wa,wb)=>{const m=.05,i0=max(0,Math.floor((min(ax,bx)-m+M2)*px)),i1=min(W-1,Math.ceil((max(ax,bx)+m+M2)*px)),j0=max(0,Math.floor((min(ay,by)-m+M2)*px)),j1=min(W-1,Math.ceil((max(ay,by)+m+M2)*px)),ux=bx-ax,uy=by-ay,L2=ux*ux+uy*uy||1e-6;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=(i+.5)/px-M2-ax,y=(j+.5)/px-M2-ay,t9=clamp((x*ux+y*uy)/L2),d=hypot(x-ux*t9,y-uy*t9)-mix(wa,wb,t9),o=j*W+i;if(d<E[o])E[o]=d}}
  for(const f of FENTES)for(let i=0;i<f.P.length-1;i++){const a=f.P[i],b=f.P[i+1],w=d=>.030*(1-.88*clamp(d/f.long))*(d<.14?.6:1);seg(a[0],a[1],b[0],b[1],w(a[2]),i===f.P.length-2?.0006:w(b[2]));if(i>2&&r()<.6){const s=r()<.5?1:-1,h=atan2(b[1]-a[1],b[0]-a[0])+s*r(.5,1.0),l=r(.10,.26);let x=a[0],y=a[1];for(let k=0;k<3;k++){const X=x+cos(h+r(-.3,.3))*l/3,Y=y+sin(h+r(-.3,.3))*l/3;seg(x,y,X,Y,.0060*(1-k/3),.0060*(1-(k+1)/3)+.0004);x=X;y=Y}}}
  for(const q of ANNEAUX)for(let i=0;i<3;i++){const w=q.ou===1?.026:.014;seg(...q.P[i],...q.P[i+1],w*r(.7,1.2),w*r(.7,1.2))}
  yield
  for(let j=0;j<W;j++){const y=(j+.5)/px-M2;for(let i=0;i<W;i++){const x=(i+.5)/px-M2,d=hypot(x,y),o=(j*W+i)*4;if(d>M2-.02){texte[o]=0;texte[o+1]=demi(1);texte[o+2]=0;texte[o+3]=demi(.5);continue}
   const g=fbm(x*34.+40,y*34.+9),g2=fbm(x*140.+70,y*140.+30),w=-E[j*W+i]+.004*(g-.5);let h=0
   const bd=(q=>{const i=Math.floor(q),k=q-i;return mix(D1[i%NR],D1[(i+1)%NR],k)})(((atan2(y,x)-FENTES[0].h)/tau+2)%1*NR),b=lis(bd+.015,bd-.17,d+.05*(g-.5));if(b>0){const c1=val(x*7.1+20,y*7.1+31),c2=val(x*15+60,y*15+11);h=-(.045+.055*lis(.30,.62,c1)+.022*lis(.35,.6,c2))*b-.007*(g2-.3)}
   if(w>0)h=min(h,-min(FOND,w*6.5+.006)-.006*(g2-.3))
   const dehors=max(0,E[j*W+i]),pou=Math.exp(-dehors/.022)*(1-lis(1.7,2.5,d))*(.45+.75*g)
   texte[o]=demi(h);texte[o+1]=demi(w>0?Math.exp(h*11):mix(1,.62,b));texte[o+2]=demi(clamp(max(pou*(1-b),b*.22)));texte[o+3]=demi(g*.6+g2*.4)}
   if(j%64===63)yield}
  tex.minFilter=T.LinearFilter;tex.magFilter=T.LinearFilter;tex.needsUpdate=true}
 const u=Z.u={...faille.u,tFaille:{value:tex},uDe:{value:new T.Vector2(0,0)},uForce9:{value:1},uSangF:{value:new T.Vector4(0,3,.6,0)},uSoleilF:{value:V(.3,.4,.8)}}
 const gq=new T.PlaneGeometry(S,S,28,28).rotateX(-PI/2);{const P=gq.attributes.position,L9=new Float32Array(P.count*2);for(let i=0;i<P.count;i++){L9[i*2]=P.getX(i)+M2;L9[i*2+1]=P.getZ(i)}gq.setAttribute('lieu9',new T.BufferAttribute(L9,2))}
 const creux=Z.creux=new T.Mesh(gq,faille.matiere(u,{L:S,l2:S,fond:FOND,rond:true}));creux.receiveShadow=true;creux.frustumCulled=false;creux.renderOrder=-.56;creux.visible=false;creux.name='cratere29';creux.matrixAutoUpdate=false;world.add(creux)
 let gd=null,gt=null,dessus=null,tranche=null,eclats=null;const NE=64,E9=Array.from({length:NE},()=>({p:[0,0,0],v:[0,0,0],q:new T.Quaternion(),w:[0,0,0],t:0,r:0,pose:0}))
 const batir=()=>{const I=[],J=[],C=[];let n=0,m=0
  for(const q of DALLES){let P=q.P;if(T.ShapeUtils.area(P.map(([x,y])=>new T.Vector2(x,y)))<0)P=P.slice().reverse();q.P=P;const T9=T.ShapeUtils.triangulateShape(P.map(([x,y])=>new T.Vector2(x,y)),[]);q.n0=n;for(const [i,j,h] of T9){I.push(n+i,n+h,n+j);if(q.genre==='petale')J.push(m+i*4+3,m+j*4+3,m+h*4+3)}
   n+=P.length;q.m0=m;const c=P.length;q.ec=P.map(()=>[r(-.008,.008),r(.75,1.2),r(.8,1.15)]);q.cx=P.reduce((s,p)=>s+p[0],0)/c;q.cy=P.reduce((s,p)=>s+p[1],0)/c
   const ax=q.B[0]-q.A[0],ay=q.B[1]-q.A[1],al=hypot(ax,ay)||1;q.ux=ax/al;q.uy=ay/al;const g=((q.cx-q.A[0])*-q.uy+(q.cy-q.A[1])*q.ux)<0?-1:1;q.px=-q.uy*g;q.py=q.ux*g;q.loin=max(...P.map(p=>(p[0]-q.A[0])*q.px+(p[1]-q.A[1])*q.py));q.ang=Math.asin(clamp(q.haut/max(.08,q.loin),-.6,.6));q.P=P.map(p=>{const X=p[0]-q.cx,Y=p[1]-q.cy,l=hypot(X,Y)||1,k=1-.007/l;return [q.cx+X*k,q.cy+Y*k]})
   for(let i=0;i<c;i++){const i2=(i+1)%c;for(let y=0;y<3;y++){const a=m+i*4+y,b=m+i2*4+y;J.push(a,a+1,b,b,a+1,b+1)}const g9=q.ec[i][2];C.push(.86,.83,.82, .80*g9,.75*g9,.72*g9, .42*g9,.335*g9,.27*g9, .20*g9,.16*g9,.135*g9)}m+=c*4}
  const neuf=(k,c=3)=>new T.BufferAttribute(new Float32Array(k*c),c).setUsage(T.DynamicDrawUsage);gd=new T.BufferGeometry();gd.setAttribute('position',neuf(n));gd.setAttribute('normal',neuf(n));gd.setAttribute('plat29',neuf(n,2));
  gd.setIndex(I);gt=new T.BufferGeometry();gt.setAttribute('position',neuf(m));gt.setAttribute('color',new T.Float32BufferAttribute(C,3));gt.setIndex(J);gt.setAttribute('normal',new T.BufferAttribute(new Float32Array(m*3).map((_,i)=>i%3===1?1:0),3))
  dessus=new T.Mesh(gd,piste.sol.material);tranche=new T.Mesh(gt,faille.tranche.material);for(const o of [dessus,tranche]){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.visible=false;o.matrixAutoUpdate=false;world.add(o)}dessus.name='dalles29';tranche.name='tranches-dalles29'
  eclats=new T.InstancedMesh(faille.eclats.geometry,faille.eclats.material,NE);eclats.castShadow=eclats.receiveShadow=true;eclats.frustumCulled=false;eclats.visible=false;eclats.count=0;eclats.name='eclats-cratere29';const c=new T.Color();for(let i=0;i<NE;i++)eclats.setColorAt(i,c.setRGB(...(i%4===0?[.74,.70,.68]:i%3?[.40,.325,.265]:[.52,.44,.38])).multiplyScalar(r(.75,1.15)));world.add(eclats)}
 let O9=[0,0,0],cc=1,ss=0,age=0,ZT=1
 const monde=(x,y,h=0,o=v1)=>o.set(O9[0]+(cc*x-ss*y)*ZT,O9[1]+h*ZT,O9[2]+(ss*x+cc*y)*ZT)
 const bouger=()=>{const P=gd.attributes.position,N=gd.attributes.normal,Q=gt.attributes.position
  for(const q of DALLES){const x=age-q.t0,k=x>0?(1-Math.exp(-x*14)*cos(x*16))*Z.force*(q.libre??1):0,an=q.ang*k*(q.genre==='petale'?q.cabre||1:1),saut=x>0&&q.genre==='petale'?.07*Math.exp(-x*8)*sin(min(PI,x*14)):0,c=cos(an),s=sin(an)
   const place=(x9,y9,b)=>{const X=x9-q.A[0],Y=y9-q.A[1],t9=X*q.ux+Y*q.uy,D=X*q.px+Y*q.py,h=D*c+b*s;return [q.A[0]+q.ux*t9+q.px*h,q.A[1]+q.uy*t9+q.py*h,D*s-b*c+saut+(q.genre==='coin'?.0045-.03*k*clamp(D/.2+.4):.0045)]}
   q.P.forEach(([x9,y9],i)=>{const a=place(x9,y9,0);monde(a[0],a[1],a[2]);v1.y+=level(v1.x,v1.z)-O9[1];P.setXYZ(q.n0+i,v1.x,v1.y,v1.z);const [j1,j2]=q.ec[i],vx=x9-q.cx,vy=y9-q.cy,h=hypot(vx,vy)||1,o=q.m0+i*4;for(let y=0;y<4;y++){const b=[0,.007,q.ep*.45*j2,q.ep*j2][y],w=[0,.006,.003+j1,-.010+j1][y],z=place(x9+vx/h*w,y9+vy/h*w,b);monde(z[0],z[1],z[2]);v1.y+=level(v1.x,v1.z)-O9[1];Q.setXYZ(o+y,v1.x,v1.y,v1.z)}})
   const nx=-q.px*s,ny=-q.py*s;for(let i=0;i<q.P.length;i++)N.setXYZ(q.n0+i,cc*nx-ss*ny,c,ss*nx+cc*ny)}
  P.needsUpdate=N.needsUpdate=Q.needsUpdate=true}
 Z.poser=(x,y,z,h,taille=1,o={})=>{if(!Z.on||!Z.pret)return false;ZT=taille;O9=[x,y,z];age=0;Z.force=1;const g=r(0,tau);cc=cos(g);ss=sin(g);const ax=-sin(h),az=-cos(h)
  for(const q of DALLES){monde(q.cx,q.cy);const X=v1.x-x,Y=v1.z-z,l=X*ax+Y*az,c=abs(X*az-Y*ax);q.libre=q.genre==='coin'?1:o.droit?1:c<.62&&l>-1.7&&l<2.1?.30:c<1.45&&l>-.35&&l<.75?.5:1;q.cabre=(o.cabre||1)*(o.devant===undefined?1:mix(o.bas??.12,1,ease(clamp((acos9(cos(atan2(X,Y)-o.devant))-.45)/.55))))}
  {const L=gd.attributes.plat29;for(const q of DALLES)q.P.forEach(([x9,y9],i)=>{monde(x9,y9);L.setXY(q.n0+i,v1.x||1e-4,v1.z)});L.needsUpdate=true}
  m1.makeBasis(v1.set(cc*ZT,0,ss*ZT),v2.set(0,ZT,0),V(-ss*ZT,0,cc*ZT));m1.setPosition(x,y+.012,z);creux.matrix.copy(m1);creux.matrixWorldNeedsUpdate=true;u.uDe.value.set(0,0);u.uForce9.value=1;creux.visible=dessus.visible=tranche.visible=true;Z.actif=true;Z.reste=16
  E9.forEach((g9,i)=>{const h9=i/NE*tau+r(-.2,.2),d=r(.7,1.5),v=r(.5,2.8);monde(d*cos(h9),d*sin(h9),.04);v1.toArray(g9.p);g9.v=[(v1.x-x)/d*v,r(1.5,4.4),(v1.z-z)/d*v];g9.r=(.009+.044*r()**2.6)*mix(.6,1,ZT);g9.w=[r(-14,14),r(-9,9),r(-14,14)];g9.q.setFromEuler(e9.set(r(0,6),r(0,6),r(0,6)));g9.t=1;g9.pose=0});eclats.visible=true;bouger();return true}
 Z.avancer=d=>{if(!Z.actif)return;age+=d;u.uDe.value.y=2.62*clamp(age/.13);if(age<2||Z.force<1)bouger();let n=0,vifs=0
  for(const g of E9){if(!g.t)continue;if(!g.pose){vifs++;let h=min(d,.1);while(h>1e-5){const k=min(h,1/90);h-=k;g.v[1]-=9.8*k;for(let c=0;c<3;c++)g.p[c]+=g.v[c]*k;const y=level(g.p[0],g.p[2])+g.r*.55;if(g.p[1]<y){g.p[1]=y;if(abs(g.v[1])<.55){g.pose=1;break}g.v[1]*=-.30;g.v[0]*=.58;g.v[2]*=.58;for(let c=0;c<3;c++)g.w[c]*=.5}const w=hypot(...g.w)||1e-4;q1.setFromAxisAngle(v2.set(g.w[0]/w,g.w[1]/w,g.w[2]/w),w*k);g.q.premultiply(q1).normalize()}}m1.compose(v1.set(...g.p),g.q,v2.setScalar(g.r*Z.force));eclats.setMatrixAt(n++,m1)}
  if(eclats.count!==n||vifs||Z.force<1){eclats.count=n;eclats.instanceMatrix.needsUpdate=true}}
 Z.soleil=(x,y,z)=>{const n=hypot(x,y,z)||1;u.uSoleilF.value.set((x*cc+z*ss)/n,(-x*ss+z*cc)/n,y/n)}
 Z.vieillir=d=>{if(!Z.actif)return;Z.reste-=d;if(Z.reste<2.2){Z.force=clamp(Z.reste/2.2);u.uForce9.value=clamp(Z.reste/1.4)}Z.avancer(d);if(Z.reste<=0)Z.cacher()}
 Z.cacher=()=>{Z.actif=false;for(const o of [creux,dessus,tranche,eclats])if(o)o.visible=false}
 Z.tiedir=()=>{if(Z.tiede||!Z.pret||typeof R.compile!=='function')return;Z.tiede=true;try{for(const o of [creux,dessus,tranche,eclats])R.compile(o,camera,world)}catch{}}
 Z.preparer=function*(){while(!faille.pret)yield;yield* dessiner();batir();yield;R.initTexture?.(tex);yield;Z.pret=true}
 listeners.push((name,e)=>{if(name==='round'||name==='town')Z.cacher();if(name==='tick'&&Z.actif&&!(typeof fatal==='object'&&fatal.S))Z.vieillir(e.d)})
 {const k=Z.preparer(),pas=()=>{if(!Z.pret&&!k.next().done)coulisses.file.push(pas)};coulisses.file.push(pas)}
}
//@@ sang-vif.js
'use strict'
const sangvif={on:true,actif:false,n:0}
if(!R.software){
 const Z=sangvif,PAS=.026,NX=162,NZ=138,X0=-NX*PAS/2,Z0=-1.32,n=NX*NZ,F=new Float32Array(n),v1=V(),v2=V(),q1=new T.Quaternion(),m1=new T.Matrix4(),haut=V(0,1,0),un=V(),T9=new Uint16Array(n),demi=T.DataUtils.toHalfFloat
 const tex=new T.DataTexture(T9,NX,NZ,T.RedFormat,T.HalfFloatType);tex.minFilter=tex.magFilter=T.LinearFilter;T9.fill(demi(1));tex.needsUpdate=true
 Z.soleil={value:V(.4,.7,.5).normalize()};const uTaille={value:new T.Vector2(NX,NZ)},mat=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:75,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-5,polygonOffsetUnits:-5,premultipliedAlpha:true});mat.customProgramCacheKey=()=>'sangvif29b'
 mat.onBeforeCompile=s=>{Object.assign(s.uniforms,{tSang:{value:tex},uTaille,uSoleil9:Z.soleil,uVoile:orages.outils13.voile});s.vertexShader='varying vec2 vS29;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vS29=uv;')
  s.fragmentShader=`uniform mat3 normalMatrix;varying vec2 vS29;uniform sampler2D tSang,uVoile;uniform vec2 uTaille;uniform vec3 uSoleil9;float ha29=0.,pl29=0.;vec2 pe29=vec2(0.);
   float lire29(vec2 p){vec2 q=p*uTaille-.5,f=fract(q),i=floor(q);vec2 w0=f*(f*(f*-1.+3.)-3.)+1.,w1=f*f*(3.*f-6.)+4.,w2=f*(f*(f*-3.+3.)+3.)+1.,w3=f*f*f,g0=w0+w1,g1=w2+w3,a=(i-.5+w1/g0)/uTaille,b=(i+1.5+w3/g1)/uTaille;return (g0.y*(g0.x*texture2D(tSang,a).r+g1.x*texture2D(tSang,vec2(b.x,a.y)).r)+g1.y*(g0.x*texture2D(tSang,vec2(a.x,b.y)).r+g1.x*texture2D(tSang,b).r))/36.;}
   `+s.fragmentShader.replace('#include <color_fragment>',`
   {vec2 e=.7/uTaille;float d=lire29(vS29),dx=lire29(vS29+vec2(e.x,0.))-lire29(vS29-vec2(e.x,0.)),dz=lire29(vS29+vec2(0.,e.y))-lire29(vS29-vec2(0.,e.y));vec2 g=vec2(dx,dz)/(1.4*${PAS});float w=fwidth(d)*.75+.0006;pl29=smoothstep(w,-w,d);
    // le galbe : raide au bord, presque plat au milieu
    float t=clamp(-d/.050,0.,1.);ha29=sqrt(max(0.,1.-(1.-t)*(1.-t)));pe29=g*(1.-t)/max(.30,ha29)*1.15;pe29+=(texture2D(uVoile,vS29*2.6).rg-.5)*.10*t;
    vec3 c=mix(vec3(.70,.014,.022),vec3(.44,.004,.011),smoothstep(.10,.95,t));c=mix(c,vec3(.24,.001,.005),(1.-smoothstep(.0,.20,t))*.85);float om=smoothstep(.020,.0,d)*(1.-pl29)*.30;
    diffuseColor.rgb=mix(vec3(.10,.03,.06),c,pl29);diffuseColor.a=max(pl29,om);if(diffuseColor.a<.01)discard;}`)
   .replace('#include <specularmap_fragment>','float specularStrength=0.;')
   .replace('#include <normal_fragment_maps>','normal=normalize(normal+(normalMatrix*vec3(pe29.x,0.,pe29.y))*pl29);')
   .replace('#include <opaque_fragment>',`{vec3 vu=normalize(vViewPosition),r=reflect(-vu,normal),h=normalize((viewMatrix*vec4(uSoleil9,0.)).xyz);float f=pow(1.-clamp(dot(normal,vu),0.,1.),3.),b=smoothstep(.80,.93,dot(r,h))+.45*smoothstep(.80,.92,dot(r,normalize(h*vec3(-1.,.35,1.)+vec3(0.,0.,.4))));float co=1.-smoothstep(.70,.985,ha29);outgoingLight+=pl29*(vec3(1.,.90,.91)*b*co*.85+vec3(.80,.25,.32)*f*.35*co);}
    #include <opaque_fragment>`)}
 const nappe=Z.nappe=new T.Mesh(new T.PlaneGeometry(NX*PAS,NZ*PAS,8,8).rotateX(PI/2),mat);{const g=nappe.geometry,N=g.attributes.normal,I=g.index.array;for(let i=0;i<N.count;i++)N.setXYZ(i,0,1,0);for(let i=0;i<I.length;i+=3){const x=I[i+1];I[i+1]=I[i+2];I[i+2]=x}const P=g.attributes.position,U=g.attributes.uv;for(let i=0;i<P.count;i++)U.setXY(i,(P.getX(i)+NX*PAS/2)/(NX*PAS),(P.getZ(i)+NZ*PAS/2)/(NZ*PAS))}
 nappe.matrixAutoUpdate=false;nappe.frustumCulled=false;nappe.receiveShadow=true;nappe.renderOrder=-.4;nappe.visible=false;nappe.name='sangvif';world.add(nappe)
 const fondre=(d,e,k)=>{const h=max(0,k-abs(d-e))/k;return min(d,e)-h*h*k*.25}
 const trait=(ax,az,bx,bz,ra,rb,k)=>{const m=max(ra,rb)+k+.05,i0=max(0,Math.floor((min(ax,bx)-m-X0)/PAS)),i1=min(NX-1,Math.ceil((max(ax,bx)+m-X0)/PAS)),j0=max(0,Math.floor((min(az,bz)-m-Z0)/PAS)),j1=min(NZ-1,Math.ceil((max(az,bz)+m-Z0)/PAS)),ux=bx-ax,uz=bz-az,L=ux*ux+uz*uz||1e-9;for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=(i+.5)*PAS+X0-ax,z=(j+.5)*PAS+Z0-az,t9=clamp((x*ux+z*uz)/L),d=hypot(x-ux*t9,z-uz*t9)-mix(ra,rb,t9),o=j*NX+i;F[o]=fondre(F[o],d,k)}}
 const coulee=(x,z,a,L,courbe,w0,w1,rb,u,k=.055)=>{if(u<=0)return null;const n9=7,P=[];for(let i=0;i<=n9;i++){const s=i/n9*u,h=a+courbe*s;P.push([s,h])}let X=x,Z9=z,ox=x,oz=z;const pas=L*u/n9;for(let i=1;i<=n9;i++){const h=(P[i-1][1]+P[i][1])/2;X=ox+cos(h)*pas;Z9=oz+sin(h)*pas;const f=s=>{const b=clamp((s-.62)/.38);return mix(w0,w1,Math.pow(s,.55))+(rb-w1)*b*b*(3-2*b)*min(1,u*1.6)};trait(ox,oz,X,Z9,f((i-1)/n9),f(i/n9),k);ox=X;oz=Z9}return [ox,oz,P[n9][1]]}
 const COULEES=[[[.02,1,.75,.62,.5,.120,.046,.074,.02],[.30,1,.30,.52,-.35,.110,.042,.066,.00],[.52,1,-.05,.40,.45,.090,.036,.056,.06],[-.12,1,1.25,.50,-.3,.120,.050,.072,.05],[.88,1,-.30,.30,.3,.070,.030,.046,.10],[.98,1,-.95,.42,.35,.070,.028,.050,.08],[-.16,-1,-1.25,.44,.25,.120,.050,.072,.04],[.10,-1,-.55,.10,.2,.110,.055,.060,.08],[.40,-1,.30,.09,-.3,.100,.050,.056,.02],[.66,-1,.75,.13,.3,.090,.044,.054,.06],[.93,-1,1.15,.36,-.3,.080,.032,.056,.03]],
  [[.04,1,.55,.58,-.4,.120,.046,.076,.03],[.26,1,.10,.46,.4,.110,.040,.062,.00],[.50,1,.0,.50,-.3,.090,.034,.060,.05],[-.14,1,1.15,.56,.3,.120,.050,.074,.02],[.80,1,-.25,.34,-.3,.075,.030,.050,.09],[1.0,1,-.80,.34,.3,.070,.028,.046,.12],[-.14,-1,-1.20,.48,-.2,.120,.050,.076,.03],[.14,-1,-.40,.11,.3,.110,.054,.060,.07],[.36,-1,.25,.08,-.2,.100,.050,.054,.04],[.64,-1,.70,.12,.2,.090,.044,.052,.05],[.90,-1,1.20,.30,.3,.080,.032,.052,.06]]]
 const LARMES=[[[.05,1,.55,1.02,.036,.10],[.22,1,.42,.90,.024,.05],[.45,1,.15,.86,.030,.09],[.95,1,-.55,.74,.026,.07],[1.05,-1,1.45,.62,.028,.09],[-.2,1,1.5,.92,.030,.08],[-.2,-1,-1.45,.80,.024,.05],[.98,1,-1.2,.92,.018,.03],[.60,1,-.1,.98,.018,.03]],[[.08,1,.35,.98,.034,.09],[.30,1,.12,.90,.028,.09],[.55,1,-.05,.98,.036,.12],[.92,1,-.35,.80,.024,.05],[1.05,-1,1.5,.56,.026,.08],[-.2,1,1.3,1.02,.026,.06],[-.15,-1,-1.45,.86,.030,.08],[.16,1,.7,1.12,.018,.03],[.75,1,-.4,1.08,.020,.04]]]
 const dessiner=(corps,v)=>{F.fill(1);for(const [k,[bx,bz,cap,s]] of corps.entries()){const dx=sin(cap),dz=cos(cap),nx=dz*s,nz=-dx*s,L=1.12,at=(t,c,e)=>[bx+dx*L*t+nx*c*e,bz+dz*L*t+nz*c*e],g=ease(clamp(v/.75));const r0=mix(.05,.30,g),de=.07*g;
   {const [ax,az]=at(-.05,1,de),[cx,cz]=at(.42,1,de),[ex,ez]=at(.95,1,de);trait(ax,az,cx,cz,r0*.92,r0*.86,.08);trait(cx,cz,ex,ez,r0*.86,r0*.98,.08)}
   for(const [t,c,da,l,co,w0,w1,rb,re] of COULEES[k]){const u=1-Math.pow(1-clamp((v-.12-re)/.85),3);if(u<=0)continue;const [x,z]=at(t,c,r0*.70+de*c),a=atan2(nz*c,nx*c)-da*s*c;coulee(x,z,a,(l+r0*.38+(c>0?.46:0))*mix(.35,1,g),co*s*c,w0,w1,rb,u)}
   for(const [t,c,da,di,r,e] of LARMES[k]){const q=clamp((v-.42-di*.22)/.16);if(q<=0)continue;const [x,z]=at(t,c,0),a=atan2(nz*c,nx*c)-da*s*c,X=x+cos(a)*(di+(c>0?.46:.05)),Z9=z+sin(a)*(di+(c>0?.46:.05)),k9=ease(q);trait(X,Z9,X-cos(a)*e*1.35*k9,Z9-sin(a)*e*1.35*k9,r*1.35*k9,r*.30*k9,.012)}}
  {const b=[.031,.017,.043];for(let j=0;j<NZ;j++){const z=(j+.5)*PAS+Z0,l=.082+b[0]*sin(z*5.1+.4)*.6+b[1]*sin(z*13.+1.2)*.7+b[2]*sin(z*2.3)*.4;for(let i=0;i<NX;i++){const x=abs((i+.5)*PAS+X0);if(x>.30)continue;const o=j*NX+i,e=l-x,h=max(0,.05-abs(F[o]-e))/.05;F[o]=max(F[o],e)+h*h*.0125}}}
  for(const g of Z.points)trait(g[0],g[1],g[0]-g[2]*.6,g[1]-g[3]*.6,g[4],g[4]*.45,.018)
  for(let i=0;i<n;i++)T9[i]=demi(F[i]);tex.needsUpdate=true}
 Z.points=[]
 const NG=140,G=Array.from({length:NG},()=>({t:0,p:[0,0,0],v:[0,0,0],r:0})),larme=(()=>{const g=new T.SphereGeometry(1,14,12),P=g.attributes.position;for(let i=0;i<P.count;i++){const y=P.getY(i);if(y<0){const u=-y,k=Math.sqrt(max(0,1-u*u)),c=k>1e-3?(1-Math.pow(u,1.35))/k*.98:0;P.setXYZ(i,P.getX(i)*c,y*2.5,P.getZ(i)*c)}}g.computeVertexNormals();return g})()
 const matG=new T.MeshPhongMaterial({color:0xb30914,specular:0xfff0f0,shininess:70,emissive:0x3a0004}),nuee=Z.gouttes=new T.InstancedMesh(larme,matG,NG);nuee.frustumCulled=false;nuee.castShadow=true;nuee.visible=false;nuee.count=0;nuee.name='gouttes29';world.add(nuee);let ng=0
 Z.jeter=(p,v,r)=>{if(!Z.on||!gore)return;const g=G[ng++%NG];g.t=3;for(let c=0;c<3;c++){g.p[c]=p[c];g.v[c]=v[c]}g.r=r;nuee.visible=true}
 let M=new T.Matrix4(),inv=new T.Matrix4(),v0=0,vD=-1
 Z.commencer=repere=>{if(!Z.on||!gore)return;M.copy(repere);inv.copy(M).invert();m1.makeTranslation(0,.011,Z0+NZ*PAS/2);nappe.matrix.multiplyMatrices(M,m1);nappe.matrixWorldNeedsUpdate=true;Z.points.length=0;Z.actif=true;v0=0;vD=-1;F.fill(1);T9.fill(demi(1));tex.needsUpdate=true}
 Z.couler=(corps,v)=>{if(!Z.actif)return;nappe.visible=v>0||Z.points.length>0;if(v<2.2||v-vD>.0&&Z.neuf){if(v-vD<.012&&!Z.neuf)return;vD=v;Z.neuf=false;dessiner(v>0?corps:[],v)}}
 Z.verser=(f,v)=>{if(!Z.actif)return;nappe.visible=v>0||Z.points.length>0;if(v<2.8||Z.neuf){if(v-vD<.012&&!Z.neuf)return;vD=v;Z.neuf=false;F.fill(1);if(v>0)f(trait,coulee,v);for(const g of Z.points)trait(g[0],g[1],g[0]-g[2]*.6,g[1]-g[3]*.6,g[4],g[4]*.45,.018);for(let i=0;i<n;i++)T9[i]=demi(F[i]);tex.needsUpdate=true}}
 Z.avancer=d=>{if(!nuee.visible)return;let k9=0
  for(let i=0;i<NG;i++){const g=G[i];if(g.t<=0)continue;g.t-=d;g.v[1]-=9.8*d;const fr=Math.exp(-d*.35);g.v[0]*=fr;g.v[2]*=fr;for(let c=0;c<3;c++)g.p[c]+=g.v[c]*d;const y=level(g.p[0],g.p[2]);if(g.p[1]<y+g.r*.3){g.t=0;if(Z.actif&&Z.points.length<46){v1.set(g.p[0],0,g.p[2]).applyMatrix4(inv);v2.set(g.v[0],0,g.v[2]).transformDirection(inv);const l=hypot(g.v[0],g.v[2])*.03;Z.points.push([v1.x,v1.z,v2.x*l,v2.z*l,g.r*1.5]);Z.neuf=true}continue}
   const l=hypot(...g.v)||1,e=clamp(.55+l*.13,.55,1.25);un.set(g.v[0]/l,g.v[1]/l,g.v[2]/l);q1.setFromUnitVectors(haut,un);m1.compose(v1.set(...g.p),q1,v2.set(g.r,g.r*e,g.r));nuee.setMatrixAt(k9++,m1)}
  nuee.count=k9;nuee.instanceMatrix.needsUpdate=true;Z.n=k9}
 Z.finir=()=>{Z.actif=false;nappe.visible=false;nuee.visible=false;nuee.count=0;Z.points.length=0;for(const g of G)g.t=0}
}
//@@ coup-final.js
'use strict'
const fatal={on:true,flou:true,S:null,styles:[],manieres:[],avant:.16,reste:.2,vu:-1,T:{moi:1.24,lui:2.06,lache:2.52,arrive:.72,fendu:1.90,tombe:4.65,ouvre:6.50,jour:1.5,haut:4.4,foule:11.0,rend:99,fin:13.4},sans:{jour:1.9,haut:1.75,foule:2.75,rend:4.1,fin:4.8}}
if(!R.software&&orages.outils13){
 const F=fatal,O=orages,A=apparat,{lin,lisse,pulse,cacher,naitre,jourGrains,PREMUL,voile,uT,doux}=O.outils13,{etape,onde,clameur,poussiere,boum,secousse}=A.outils,P=F.T
 const v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),un9=V(1,1,1),haut9=()=>clamp((1.2-camera.aspect)/.75)
 const K=96,taille=F.taille={m:null,B:null,n:0,u:{uVoile:voile,uT,uForce:{value:0},uUsure:{value:0},uFront:{value:1},uTeinte:{value:lin(0x3d74ff)},uClair:{value:lin(0xdcebff)},uQueue:{value:0}}}
 naitre(()=>{const g=new T.BufferGeometry(),I=[];const B=taille.B={};for(const [k,w] of [['position',3],['bord',3]]){B[k]=new T.BufferAttribute(new Float32Array(K*2*w),w);B[k].setUsage(T.DynamicDrawUsage);g.setAttribute(k,B[k])}for(let i=0;i<K-1;i++){const o=i*2;I.push(o,o+1,o+2,o+1,o+3,o+2)}g.setIndex(I)
  taille.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:taille.u,vertexShader:'attribute vec3 bord;varying vec3 q;void main(){q=bord;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 q;uniform sampler2D uVoile;uniform float uT,uForce,uUsure,uFront,uQueue;uniform vec3 uTeinte,uClair;
    void main(){float s=q.x,v=q.y,l=q.z;if(s>uFront)discard;float n=texture2D(uVoile,vec2(l*.055,v*.42+.13)).r,m=texture2D(uVoile,vec2(l*.16+.4,v*1.7)).g,fil=texture2D(uVoile,vec2(l*.030,v*3.1)).g;
     float d=(v-.86)/.055,coeur=exp(-d*d*(v>.86?2.6:1.)),dedans=pow(clamp(v/.86,0.,1.),2.6)*step(v,.90),dehors=exp(-max(0.,v-.86)*22.);
     float corps=dedans*(.22+1.10*fil*n*1.7);float usure=smoothstep(uUsure*1.25-.22,uUsure*1.25+.10,n*.65+m*.35+.30*v*v);
     float a=(coeur*1.25+corps*.62+dehors*.10*step(.86,v))*usure*uForce*mix(1.,s*s,uQueue);vec3 c=mix(uTeinte,uClair,clamp(coeur*1.15+corps*.28,0.,1.))*a;c+=vec3(1.)*coeur*coeur*usure*uForce*mix(.8,.8*s*s,uQueue);
     if(max(c.r,c.b)<.0015)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb*min(1.,a*4.),0.);}`})));taille.m.renderOrder=7})
 taille.poser=(L,gonfle,epais,pousse)=>{const B=taille.B;if(!B||L.length<3)return;const P9=B.position.array,Q9=B.bord.array;let l=0,ox=0,oy=0,oz=0
  for(let i=0;i<K;i++){const x=i/(K-1)*(L.length-1),j=min(L.length-2,Math.floor(x)),k=x-j,a=L[j],b=L[j+1],s=i/(K-1),w=sin(PI*clamp(s*.985+.0075))**.62
   v1.set(mix(a[0],b[0],k),mix(a[1],b[1],k),mix(a[2],b[2],k));v2.set(mix(a[3],b[3],k),mix(a[4],b[4],k),mix(a[5],b[5],k)).normalize();const R1=a[6]*(1.03+gonfle*w),R0=max(.12,R1-epais*w*(1+gonfle*.9))
   v1.x+=pousse[0]*w;v1.y+=pousse[1]*w;v1.z+=pousse[2]*w;for(const [c,r] of [[0,R0],[1,R1]]){const o=(i*2+c)*3;P9[o]=v1.x+v2.x*r;P9[o+1]=v1.y+v2.y*r;P9[o+2]=v1.z+v2.z*r;Q9[o]=s;Q9[o+1]=c;Q9[o+2]=l}
   const o=i*6+3;if(i)l+=hypot(P9[o]-ox,P9[o+1]-oy,P9[o+2]-oz);ox=P9[o];oy=P9[o+1];oz=P9[o+2];Q9[i*6+2]=Q9[i*6+5]=l}
  B.position.needsUpdate=B.bord.needsUpdate=true;taille.m.visible=taille.u.uForce.value>.004}
 const M=64,sillon=F.sillon={m:null,B:null,reste:0,u:{uVoile:voile,uFront:{value:0},uChaud:{value:0},uForce:{value:1},uJour:{value:V(1,1,1)}}}
 naitre(()=>{const g=new T.BufferGeometry(),I=[];const B=sillon.B={};for(const [k,w] of [['position',3],['bord',3]]){B[k]=new T.BufferAttribute(new Float32Array(M*2*w),w);B[k].setUsage(T.DynamicDrawUsage);g.setAttribute(k,B[k])}for(let i=0;i<M-1;i++){const o=i*2;I.push(o,o+1,o+2,o+1,o+3,o+2)}g.setIndex(I)
  sillon.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,uniforms:sillon.u,vertexShader:'attribute vec3 bord;varying vec3 q;void main(){q=bord;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 q;uniform sampler2D uVoile;uniform float uFront,uChaud,uForce;uniform vec3 uJour;void main(){float s=q.x,l=q.z;if(s>uFront)discard;float n=texture2D(uVoile,vec2(l*.21,q.y*.06+.2)).r,m=texture2D(uVoile,vec2(l*.9,q.y*.3)).g,w=pow(sin(3.1416*clamp(s,0.,1.)),.45),x=q.y*1.0+(n-.5)*.34+(m-.5)*.10,d=abs(x)/max(.02,w);
     float creux=smoothstep(.40,.26,d),levre=smoothstep(.74,.46,d)*(1.-creux),suie=smoothstep(1.,.35,d+(m-.5)*.55)*.30;float pan=x>0.?1.:.30;vec3 c=mix(vec3(.020,.018,.024),vec3(.74,.70,.76)*pan,levre)*uJour;float a=max(max(creux*.98,levre*.86),suie)*uForce;
     float chaud=uChaud*(.75+.5*n);vec3 feu=mix(vec3(.10,.28,1.),vec3(.86,.94,1.),smoothstep(.35,1.,chaud))*(smoothstep(.20,.02,d)*1.5+exp(-d*d*6.)*.50)*chaud;gl_FragColor=vec4(linearToOutputTexel(vec4(c,1.)).rgb*a+linearToOutputTexel(vec4(feu*uForce,1.)).rgb,a);}`})));sillon.m.renderOrder=1})
 sillon.poser=(S,L)=>{const B=sillon.B;if(!B||L.length<4)return;const Q=[];for(let i=0;i<L.length;i++){const a=L[i],s=i/(L.length-1),k=a[6]*(1.15+.85*sin(PI*min(1,s*1.02))),x=a[0]+a[3]*k,z=a[2]+a[5]*k,p=Q.at(-1);if(!p||hypot(x-p[0],z-p[1])>.05)Q.push([x,z])}
  let i0=0,m0=-1e9;const av=S.av;for(let i=0;i<Q.length;i++){const p=(Q[i][0]-S.x)*av[0]+(Q[i][1]-S.z)*av[2];if(p<-.2&&-p>m0){m0=-p;i0=i}}const D=Q.slice(i0);if(D.length<2)return;let b=D.at(-1),a=D[max(0,D.length-4)],u=b[0]-a[0],v=b[1]-a[1],h=hypot(u,v)||1;const droit=abs(u*av[0]+v*av[2])/h>.8;if(droit){D.length=0;const c0=S.fend&&S.Q?S.Q[1]*S.cote:0,pe=S.fend?0:S.biais;for(let i=0;i<=24;i++){const l=mix(-1.1,S.L+4.6,i/24),e=c0+pe*(l-S.L);D.push([S.x+av[0]*l+S.dr[0]*e,S.z+av[2]*l+S.dr[2]*e])}}else for(let i=1;i<=6;i++){const w=i*.16;D.push([b[0]+u/h*.34*i*cos(w*.0)+0,b[1]+v/h*.34*i])}
  const P9=B.position.array,Q9=B.bord.array;let l=0,ox=0,oz=0;for(let i=0;i<M;i++){const x=i/(M-1)*(D.length-1),j=min(D.length-2,Math.floor(x)),k=x-j,X=mix(D[j][0],D[j+1][0],k),Z=mix(D[j][1],D[j+1][1],k),dx=D[j+1][0]-D[j][0],dz=D[j+1][1]-D[j][1],n=hypot(dx,dz)||1;if(i)l+=hypot(X-ox,Z-oz);ox=X;oz=Z
   for(const c of [0,1]){const e=(c*2-1)*.19,o=(i*2+c)*3,px=X-dz/n*e,pz=Z+dx/n*e;P9[o]=px;P9[o+1]=level(px,pz)+.018;P9[o+2]=pz;Q9[o]=i/(M-1);Q9[o+1]=c*2-1;Q9[o+2]=l}}
  B.position.needsUpdate=B.bord.needsUpdate=true;sillon.m.visible=true;sillon.reste=14;sillon.u.uForce.value=1;sillon.u.uFront.value=0;sillon.u.uChaud.value=0}
 listeners.push((name,e)=>{if(name==='round'||name==='town'){if(sillon.m)sillon.m.visible=false;sillon.reste=0}if(name==='tick'&&sillon.reste>0){sillon.reste-=e.d;sillon.u.uForce.value=clamp(sillon.reste/4);if(!F.S)sillon.u.uChaud.value*=Math.exp(-e.d*2);if(sillon.reste<=0)sillon.m.visible=false}})
 const longue=p=>p.weapon==='hands'?.35:max(.7,(allonge9?.[p.weapon]||1.4))
 const lireLame=(S,p)=>{const o=p.weapon==='hands'?(p.hands[p.gaucher?0:1].hand):p.sword;o.updateWorldMatrix(true,false);const e=o.matrixWorld.elements,k=hypot(e[8],e[9],e[10])||1;return [e[12],e[13],e[14],-e[8]/k,-e[9]/k,-e[10]/k,S.long]}
 F.lire=lireLame
 const suivre=S=>{const L=S.arc,n=lireLame(S,S.p),a=L.at(-1);if(!a){L.push(n);return}const c=clamp(a[3]*n[3]+a[4]*n[4]+a[5]*n[5],-1,1),w=Math.acos(c);if(w<.012)return
  const k=Math.ceil(w/.07);q1.setFromUnitVectors(v1.set(a[3],a[4],a[5]),v2.set(n[3],n[4],n[5]));for(let i=1;i<=k;i++){const u=i/k;q2.identity().slerp(q1,u);v3.copy(v1).applyQuaternion(q2);L.push([mix(a[0],n[0],u),mix(a[1],n[1],u),mix(a[2],n[2],u),v3.x,v3.y,v3.z,S.long])}}
 const prolonger=S=>{const L=S.arc,n=L.length;if(n<4)return L.slice();const b=L[n-1],a=L[max(0,n-9)],D=v1.set(b[3],b[4],b[5]),ax=v2.set(a[3],a[4],a[5]).cross(D);if(ax.lengthSq()<1e-6)ax.set(S.dr[0],0,S.dr[2]);ax.normalize();S.axe=ax.toArray();const M=L.slice(max(0,n-30));for(let i=1;i<=22;i++){const w=i*.075;v3.copy(D).applyAxisAngle(ax,w);M.push([b[0]+S.av[0]*.012*i,b[1]-.006*i,b[2]+S.av[2]*.012*i,v3.x,v3.y,v3.z,S.long])}return M}
 F.degager=(L,r=.80)=>{let n=0;for(let i=0;i<2;i++)for(const [x0,z0,x1,z1] of L){const dx=x1-x0,dz=z1-z0,l=hypot(dx,dz)||1;for(const o of heap){const g=o?.g;if(!g||g.position.y-level(g.position.x,g.position.z)>1.4)continue;const X=g.position.x-x0,Z9=g.position.z-z0,k=clamp((X*dx+Z9*dz)/(l*l),0,1),ex=X-dx*k,ez=Z9-dz*k,d=hypot(ex,ez);if(d>=r)continue
  const nx=d>.02?ex/d:-dz/l,nz=d>.02?ez/d:dx/l,x=x0+dx*k+nx*r,z=z0+dz*k+nz*r;if(hypot(x,z)>19)continue;g.position.y+=level(x,z)-level(g.position.x,g.position.z);g.position.x=x;g.position.z=z;n++}}return n}
 const envoler=F.envoler=(S,elan=null)=>{const p=S.q;if(p.outfit!=='armure'||!p.head.visible||p.nue9)return null;const g=new T.Group(),m1=new T.Matrix4();p.head.updateWorldMatrix(true,true);const inv=p.head.matrixWorld.clone().invert(),h=p.worn?.heaume?.m?.geometry;h?.boundingBox||h?.computeBoundingBox()
  p.head.traverse(o=>{if(!o.isMesh||o===p.eyes)return;for(let q=o;q&&q!==p.head;q=q.parent)if(!q.visible)return;const m=new T.Mesh(o.geometry,o.material);m1.multiplyMatrices(inv,o.matrixWorld).decompose(m.position,m.quaternion,m.scale);m.castShadow=true;g.add(m)})
  const b=h?.boundingBox,half=b?[(b.max.x-b.min.x)/2,(b.max.y-b.min.y)/2,(b.max.z-b.min.z)/2]:[.4,.4,.4];world.add(g);p.head.getWorldPosition(v1);p.head.getWorldQuaternion(q1);if(elan?.tenir){g.position.copy(v1);g.quaternion.copy(q1);teteNue(p,true);p.aPeindre=true;return {g,p0:v1.clone(),q0:q1.clone(),lancer:(vel,w)=>{const o=toss(g,half,g.position.clone(),g.quaternion.clone(),vel,{owner:p,spin:7,quoi:'heaume'});o.w.set(...w);o.frappe10=S.p.act+'/'+S.p.k;o.par10=S.p;S.casque=o;return o}}}v1.y+=.05
  const s=S.cote,[ea,ed]=elan?elan.vers:S.fend?[1.05,-2.55]:[1.15,.50],o=toss(g,half,v1.clone(),q1.clone(),[S.av[0]*ea+S.dr[0]*s*ed,elan?.haut??7.4,S.av[2]*ea+S.dr[2]*s*ed],{owner:p,spin:7,quoi:'heaume'});o.w.set(S.dr[0]*-5.4+S.av[0]*2.2*s,1.6*s,S.dr[2]*-5.4+S.av[2]*2.2*s);o.frappe10=S.p.act+'/'+S.p.k;o.par10=S.p;teteNue(p,true);p.aPeindre=true;S.casque=o;return o}
 const metal9=new T.MeshPhongMaterial({color:0xd3d8df,specular:0xffffff,shininess:90,side:T.DoubleSide}),revers9=new T.MeshPhongMaterial({color:0x2b2825,specular:0x8d857a,shininess:34,side:T.BackSide})
 const coquer=function*(S){const p=S.q;if(p.outfit!=='armure'||!p.head.visible||p.nue9)return null;const G=[new T.Group(),new T.Group()],m1=new T.Matrix4(),jeter=[];p.head.updateWorldMatrix(true,true);const inv=p.head.matrixWorld.clone().invert(),L=[],fer=p.worn?.heaume?.m
  p.head.traverse(o=>{if(!o.isMesh||o===p.eyes||o.material.isShaderMaterial)return;for(let q=o;q&&q!==p.head;q=q.parent)if(!q.visible)return;L.push(o)});L.sort((p9,q9)=>(q9===fer)-(p9===fer))
  for(const o of L){const g=o.geometry,A9=g.attributes.position,n=A9.count,M=m1.clone().multiplyMatrices(inv,o.matrixWorld),D=new Float32Array(n);for(let i=0;i<n;i++)D[i]=v1.fromBufferAttribute(A9,i).applyMatrix4(M).x;const q=fendu.trancher(g,D,null)
   for(const k of [0,1])if(q.G[k]){for(const mt of [o.material,revers9]){let gk=q.G[k];if(mt===revers9&&o!==fer&&g!==fer?.geometry){const I9=gk.index.array.slice();for(let i=0;i<I9.length;i+=3){const z=I9[i+1];I9[i+1]=I9[i+2];I9[i+2]=z}const h=new T.BufferGeometry();for(const nom in gk.attributes)h.setAttribute(nom,gk.attributes[nom]);h.setIndex(new T.BufferAttribute(I9,1));gk=h;jeter.push(h)}const x=new T.Mesh(gk,gk===q.G[k]?mt:o.material);M.decompose(x.position,x.quaternion,x.scale);x.castShadow=mt!==revers9;x.receiveShadow=true;x.frustumCulled=false;G[k].add(x)}jeter.push(q.G[k])}
   if(q.S.length&&(o===fer||!fer||g===fer.geometry)){const P9=[],I=[],X=i=>{if(i<n)return v1.fromBufferAttribute(A9,i).applyMatrix4(M).toArray();const [a9,b9,u]=q.plus[i-n];return v1.fromBufferAttribute(A9,a9).lerp(v2.fromBufferAttribute(A9,b9),u).applyMatrix4(M).toArray()};g.boundingBox||g.computeBoundingBox();const c=g.boundingBox.getCenter(v3).applyMatrix4(M).toArray(),NB9=72,loin9=new Float32Array(NB9),ou9=w=>((Math.atan2(w[1]-c[1],w[2]-c[2])/tau+1)*NB9|0)%NB9,L9=[];for(let i=0;i<q.S.length;i+=2){const a9=X(q.S[i]),b9=X(q.S[i+1]);L9.push([a9,b9]);for(let k=0;k<=6;k++){const w=[0,mix(a9[1],b9[1],k/6),mix(a9[2],b9[2],k/6)],j=ou9(w);loin9[j]=max(loin9[j],hypot(w[1]-c[1],w[2]-c[2]))}}
    for(const paire of L9){const m9=[0,mix(paire[0][1],paire[1][1],.5),mix(paire[0][2],paire[1][2],.5)],j=ou9(m9);if(hypot(m9[1]-c[1],m9[2]-c[2])<max(loin9[j],loin9[(j+1)%NB9],loin9[(j+NB9-1)%NB9])-.030)continue;const o9=P9.length/3;for(const w of paire){const y=c[1]-w[1],z=c[2]-w[2],h=hypot(y,z)||1;P9.push(0,w[1]-y/h*.002,w[2]-z/h*.002,0,w[1]+y/h*.024,w[2]+z/h*.024)}I.push(o9,o9+1,o9+2,o9+1,o9+3,o9+2)}
    const h=new T.BufferGeometry();h.setAttribute('position',new T.Float32BufferAttribute(P9,3));h.setIndex(I);h.computeVertexNormals();jeter.push(h);for(const k of [0,1]){const x=new T.Mesh(h,metal9);x.frustumCulled=false;x.position.x=k?.0006:-.0006;G[k].add(x)}}
   yield}
  const b=fer?.geometry?.boundingBox;{const m=fer?new T.Matrix4().multiplyMatrices(inv,fer.matrixWorld):null,B9=b&&m?b.clone().applyMatrix4(m):new T.Box3(V(-.42,-.42,-.42),V(.42,.42,.42)),mil=[B9.max.x/2,(B9.max.y+B9.min.y)/2,(B9.max.z+B9.min.z)/2]
   if(typeof debris==='object'&&debris.prevoir)for(const k of [0,1])yield* debris.prevoir(G[k],'heaume',[(k?1:-1)*mil[0],mil[1],mil[2]])
   return {G,jeter,half:[B9.max.x/2,(B9.max.y-B9.min.y)/2,(B9.max.z-B9.min.z)/2],mil,libre:false}}}
 const porterCoques=(S,tout=false)=>{const C=S.coques;if(!C||C.libre)return;const p=S.q,g=S.maniere?S.maniere.coques(S):part(S),e=.004+.016*etape(.05,.30,g)+.060*etape(.36,.70,g),w=.03*etape(.05,.3,g)+.30*etape(.34,.74,g);p.head.updateWorldMatrix(true,false);const de=p.head.matrixWorld
  for(const k of [0,1]){const s=k?1:-1,o=C.G[k];o.matrixAutoUpdate=false;o.matrix.copy(de).multiply(M0.makeTranslation(s*e,-.30,0)).multiply(new T.Matrix4().makeRotationZ(-s*w)).multiply(M0.makeTranslation(0,.30,0));o.matrixWorldNeedsUpdate=true}
  if(!tout&&S.u<(S.T.coques??S.T.fendu*.86))return;C.libre=true;S.nu29=S.u
  for(const k of [0,1]){const s=k?1:-1,o=C.G[k];o.matrixAutoUpdate=true;o.matrix.decompose(v1,q1,v3);
   v2.set(s*C.mil[0],C.mil[1],C.mil[2]);for(const x of o.children)x.position.sub(v2);v1.add(v2.multiply(v3).applyQuaternion(q1));const d=[-S.dr[0]*s,-S.dr[2]*s];const r9=toss(o,C.half,v1.clone(),q1.clone(),[d[0]*2.75+S.av[0]*(k?3.1:2.8),1.9,d[1]*2.75+S.av[2]*(k?3.1:2.8)],{owner:S.q,spin:3,quoi:'heaume'});if(r9?.w)r9.w.set(S.av[0]*s*-3.4,.7*s,S.av[2]*s*-3.4);if(r9){r9.frappe10=S.p.act+'/'+S.p.k;r9.par10=S.p}}}
 const jeterCoques=S=>{if(!S?.coques||S.coques.libre)return;if(S.u>=0&&S.coques.G[0].parent)porterCoques(S,true);else for(const g of S.coques.G)world.remove(g)}
 F.juge=true;const suivreImages=S=>{const n=performance.now(),d=n-(S.im9??n);S.im9=n;if(!F.juge||R.software||paused||d<=0||d>400)return;const M=S.mes9??={n:0,s:0,tot:0,som:0,pire:0,tard:0,crans:0},pas9=max(16.7,typeof pace==='object'&&pace.beat||16.7);M.tot++;M.som+=d;if(d>M.pire)M.pire=d;if(d>pas9*1.6)M.tard++;M.n++;M.s+=d;if(M.n<18)return;const moy=M.s/M.n,bas=S.finesse0??finesse;M.n=M.s=0;if(moy>pas9*1.25&&finesse>bas+.01){finesse=max(bas,finesse*.84);M.crans++;resize()}}
 const noterImages=S=>{const M=S.mes9;if(!M||M.tot<40)return;try{const q=keep.get('finale29',null),L=Array.isArray(q)?q.slice(-7):[];L.push([Date.now(),S.style?.nom||(S.fend?'fend':'autre'),Math.round(1000/(M.som/M.tot)*10)/10,Math.round(M.pire),Math.round(M.tard/M.tot*100),+finesse.toFixed(2),M.crans]);keep.set('finale29',L)}catch{}}
 if(typeof partie==='object')partie.communs?.add('finale29')
 const net29=(S,oui)=>{if(typeof piste==='object'&&piste?.pres)piste.pres.value=oui?1:0;if(oui){S.finesse0=finesse;const v=nettete.on?max(finesse,.66):1;if(finesse<v){finesse=v;resize()}}else if(S.finesse0!==undefined&&S.finesse0!==finesse){finesse=S.finesse0;resize()}}
 {const k0=keepPace;keepPace=n=>{if(F.S){pace.last=n;return}k0(n)}}
 F.fil=false;F.libre=()=>!wire||F.fil
 F.lancer=(p,q,{reste=.15,contact=false,depuis=0}={})=>{
  if(F.S)return F.S;croise.apres=max(croise.apres,t+3);relier29();const h=angle(p,q),av=[-sin(h),0,-cos(h)],dr=[cos(h),0,-sin(h)]
  const S=F.S={p,q,h,av,dr,t:depuis,differe:depuis>0,u:-1,tc:0,reste,arc:[],long:longue(p),cote:p.second?-1:1,faits:new Set(),feu9:{},x:p.x,z:p.z,sol:p.floor,L:dist(p,q),closing0:0,yaw,nuit:0}
  poudre.u.uLieu.value.set(q.x,q.floor+.09,q.z);if(typeof fumees==='object'&&fumees.leve)fumees.leve.value=.13
  S.T=P;S.fend=F.coupera?.(p,q)||null;S.style=S.fend?null:F.styles.find(x=>x.convient(p,q))||null;S.lent=!!(S.fend||S.style);if(!S.fend)S.T={...P,...(S.style?S.style.T:F.sans)};S.style?.debut?.(S);if(S.fend&&!contact){S.maniere=F.manieres.find(m=>m.convient(S))||null;if(S.maniere){S.T={...P,...S.maniere.T};S.maniere.debut?.(S)}}S.agonie0=agonie.on;S.v=S.lent?.010:.020;S.bas=S.lent?.082:.050;S.c=max(.012,reste-S.bas-S.v*P.lache);if(S.lent&&reste<.13){S.v=min(.010,.25*reste/P.lache);S.bas=min(.082,reste*.65);S.c=max(.004,reste-S.bas-S.v*P.lache)}S.tau=S.c/(1-S.v);S.uneFois=(k,f)=>{if(!S.faits.has(k)){S.faits.add(k);f()}}
  O.temps=O.temps||0;O.rythme=1;voute.u.uOuvre.value=0;voute.u.uPlat.value=13;voute.u.uTour.value=1.25;voute.u.uAge.value=6;const x=S.x-av[0]*25,z=S.z-av[2]*25;voute.u.uAxe.value.set(x,z);S.axe9=[x,z]
  voute.u.uNoir.value.copy(lin(0x0a0e18));voute.u.uGris.value.copy(lin(0x2d3750));voute.u.uClair.value.copy(lin(0x8090b6));voute.u.uLueur.value.copy(lin(0xbcd6ff));if(S.lent){voute.u.uNoir.value.copy(lin(0x37435a));voute.u.uGris.value.copy(lin(0x62708a));voute.u.uClair.value.copy(lin(0xaab7d0))}
  if(eclairs.m)eclairs.m.rotation.y=h;document.body?.classList?.add('scene','breve');for(const w of fighters){const o=w.rond11??=w.shadow.children.find(o=>o.geometry?.type==='RingGeometry')||{};o.visible=false}
  if(S.lent&&gestes[p.geste]){const g=gestes[p.geste];S.trait0=[g,g.trail];g.trail=[9,9]}
  net29(S,true);S.son=poserSon(S,contact?coupDe(S):depuis);fond(.04);signal('fatal',{acte:'debut',p,q});if(contact)F.contact();return S}
 const {voute,eclairs,arcs,poudre,trace,rais}=O
 const fendre=S=>{const q=S.q,O9=fendu,l=lireLame(S,S.p),c=clamp((l[0]-q.x)*S.dr[0]+(l[2]-q.z)*S.dr[2],-.22,.22);q.x+=S.dr[0]*c;q.z+=S.dr[2]*c;q.h=S.h+PI;q.dir=S.h;q.root.position.x+=S.dr[0]*c;q.root.position.z+=S.dr[2]*c;q.root.rotation.y=q.h;q.root.updateMatrixWorld(true);if(S.coques){teteNue(q,true);q.aPeindre=true;for(const g of S.coques.G)world.add(g);porterCoques(S)}O9.poser(S.moities);q.ouvert29=true;S.Qx=[q.x,q.z];{const x=q.x-S.x,z=q.z-S.z;S.Q=[x*S.av[0]+z*S.av[2],(x*S.dr[0]+z*S.dr[2])*S.cote]}S.C=[q.x-S.av[0]*.25,q.floor+1.45,q.z-S.av[2]*.25]}
 const {repere,ici,vers,tourne,bascule,cote9,etatDe}=empoigne.outils
 agonie.poses.fendu29=(p,o,A,d)=>{
  repere(p,p.h);const D=carrure(p),TF=bascule(p)+.02,cp=cos(p.h),sp=sin(p.h);let m=A.mou29
  if(!m){const vu=etatDe(p).vu,loc=v=>{const x=v.x-p.x,z=v.z-p.z;return [cp*x-sp*z,v.y-p.floor,sp*x+cp*z]},b=loc(vu.b);m=A.mou29={w:0,o:.03,v:.35,b0:[0,b[1],b[2]],y:0,vy:0,f:0,vf:-3.6,sol:0,M:[0,1].map(i=>loc(vu.M[i])),VM:[0,1].map(()=>[0,0,0]),P:[0,1].map(i=>loc(vu.P[i])),VP:[0,1].map(()=>[0,0,0]),lx:b[0]}}
  const S29=fatal.S,debout=!!S29?.fend&&S29.u<S29.T.tombe;let reste=min(d,.05);do{const h=min(reste,1/120);reste-=h;m.w+=h;let g=7.4*sin(m.o+.05)*clamp(1.25-m.o*.12)+.35;if(debout){g=0;m.o=.03+.016*sin(m.w*2.3);m.v=.35}m.v+=g*h;if(!debout)m.o+=m.v*h;let choc=0
   if(m.o>TF){m.o=TF;if(m.v>.5){choc=m.v;m.v*=-.17;m.vy=min(1.05,choc*.24);if(!m.sol){m.sol=1e-5;fatal.S?.uneFois('sol',()=>fatal.auSol?.(fatal.S))}}else m.v=0}
   if(m.sol)m.sol+=h;m.vy-=9.8*h;m.y+=m.vy*h;if(m.y<0){m.y=0;if(m.vy<0)m.vy*=-.25}
   m.vf+=(-(m.sol?95:34)*m.f-(m.sol?9:4.2)*m.vf-.55*g+(choc?choc*.95/h:0))*h;m.f+=m.vf*h;const fm=.10;if(m.f>fm){m.f=fm;if(m.vf>0)m.vf*=-.42}if(m.f<-.62){m.f=-.62;m.vf=max(0,m.vf)}
   const s1=sin(m.o),c1=cos(m.o),kf=clamp(s1/sin(TF)),by=mix(D.d+.005,m.b0[1],clamp((c1-cos(TF))/(1-cos(TF))))+m.y,bz=mix(m.b0[2],.30,kf);m.B=[mix(m.lx,0,clamp(kf*2)),by,bz]
   const lie=(q,v,a,mx,mn)=>{let x=q[0]-a[0],y=q[1]-a[1],z=q[2]-a[2],l=hypot(x,y,z)||1e-4;if(l>mx||l<mn){const c=l>mx?mx:mn,k=c/l;q[0]=a[0]+x*k;q[1]=a[1]+y*k;q[2]=a[2]+z*k;x/=l;y/=l;z/=l;const n=(v[0]-a[3])*x+(v[1]-a[4])*y+(v[2]-a[5])*z;if(l>mx?n>0:n<0){v[0]-=n*x;v[1]-=n*y;v[2]-=n*z}}}
   const pose9=ease(clamp((m.sol-.16)/.45))
   for(const i of [0,1]){const s=cote9(i)
    {const q=m.M[i],v=m.VM[i],ax=s*.435,ay=.47,a=[m.B[0]+ax,m.B[1]+ay*c1,m.B[2]+ay*s1],av=m.a9?.[i]?a.map((x,c)=>(x-m.a9[i][c])/h):[0,0,0];(m.a9??=[])[i]=a.slice();const but=[s*1.0,.12,.52],raide9=60*pose9,fr=Math.exp(-h*(1.1+9*pose9+(debout?3.2:0)))
     v[1]-=9.8*h;v[0]+=s*(m.sol?2:debout?5.2:7.5)*h;for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*raide9*h;v[c]*=fr;q[c]+=v[c]*h}lie(q,v,[...a,...av],.655,mix(.56,.585,clamp(m.o)));if(q[1]<.12){q[1]=.12;if(v[1]<0)v[1]*=-.34;v[0]*=Math.exp(-h*8);v[2]*=Math.exp(-h*8)}}
    {const q=m.P[i],v=m.VP[i],a=[m.B[0]+s*.222,m.B[1]+.036*c1,m.B[2]+.036*s1],but=[s*.33,.151,-.36],tenu=!m.sol&&m.o<1.02;if(choc&&m.sol<2*h){v[1]+=2.15-i*.22;v[2]-=.35;v[0]+=s*.55}
     if(tenu){const k=1-Math.exp(-h*9*clamp(m.o*1.4));q[0]+=(but[0]-q[0])*k;q[2]+=(mix(q[2],but[2],.5)-q[2])*k;q[1]=max(.151,q[1]-h)}else{v[1]-=9.8*h;const k9=48*pose9,fr=Math.exp(-h*(.8+9*pose9));for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*k9*h*(c===1?.3:1);v[c]*=fr;q[c]+=v[c]*h}}
     lie(q,v,[...a,0,0,0],.71,.34);if(q[1]<.151){q[1]=.151;if(v[1]<0)v[1]*=-.28;v[0]*=Math.exp(-h*7);v[2]*=Math.exp(-h*7)}}}
  }while(reste>1e-6)
  const [bx,by,bz]=m.B,k=clamp(m.o/TF);ici(o.b,bx,by,bz);tourne(o.q,m.o,0,0);tourne(o.k,min(TF,m.o+.16*sin(PI*k)),0,0);o.h.set(sin(m.f/2),0,0,cos(m.f/2))
  for(const i of [0,1]){const s=cote9(i),M9=m.M[i],P9=m.P[i],leve=clamp((P9[1]-.151)/.25);ici(o.M[i],...M9);o.C[i].set(s*.34,-.42,.86).applyQuaternion(o.q);ici(o.P[i],...P9);vers(o.G[i],s*.5,1,mix(-1,-.2,k));tourne(o.F[i],mix(mix(0,.55,k),1.05,leve*k),-s*mix(.2,.55,k),0)}}
 const coucher=S=>{const p=S.q;if(S.couche||p.k!=='fall'||p.air||p.alt>.03)return;S.couche=max(S.u,1e-4);p.agonie={phase:'acharne',quoi:'acharne',pose:'fendu29',i:0,passe:.05,ne:t,t:0,res:0,graine:3,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9};Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null})}
 const pose29=S=>S.q.agonie?.mou29
 const vif29=typeof sangvif==='object'?sangvif:null,axe29=(S,l,c=0)=>{const g=(S.Q?S.Q[1]*S.cote:0)+c;return [S.x+S.av[0]*l+S.dr[0]*g,S.z+S.av[2]*l+S.dr[2]*g]}
 F.auSol=S=>{const q=S.Q[0];S.sol0=S.u;secousse?.(.5);for(let i=0;i<34;i++){const h=i/34*tau+Math.random()*.2,v=1.1+1.5*Math.random(),[X,Z]=axe29(S,q+.75+cos(h)*.85,sin(h)*.5);poudre.jette(4,X,S.sol+.10,Z,(S.av[0]*cos(h)+S.dr[0]*sin(h))*v,.25+.7*Math.random(),(S.av[2]*cos(h)+S.dr[2]*sin(h))*v,.34+.22*Math.random(),.9+.6*Math.random(),0xdfe4ee,{w:.4,p:.25})}
  if(!vif29?.on||!gore)return;const h=atan2(S.av[0],S.av[2]),[X,Z]=axe29(S,q+.30);vif29.commencer(m9.makeRotationY(h).setPosition(X,S.sol,Z),{})
  for(let i=0;i<16;i++){const l=q+mix(.2,2.0,Math.random()),s=i%2?1:-1,[a,b]=axe29(S,l,s*.02),e=(.5+1.5*Math.random())*s,f=(Math.random()-.5)*.8;vif29.jeter([a,S.sol+.72,b],[S.dr[0]*e+S.av[0]*f,1.2+2.0*Math.random(),S.dr[2]*e+S.av[2]*f],.010+.014*Math.random()**2)}}
 F.pierre=S=>{const q=S.Q[0];{const [X,Z9]=axe29(S,q-.45);F.onde29?.(S,X,Z9,1.05,{fentes:0,balaie:0,gerbe:false});for(let i=0;i<40;i++){const h=i/40*tau+Math.random()*.15,v=3.2+2.6*Math.random();poudre.jette(4,X+sin(h)*.35,S.sol+.07,Z9+cos(h)*.35,sin(h)*v,.12+.35*Math.random(),cos(h)*v,.30+.26*Math.random(),1.2+.8*Math.random(),0xe3e6ee,{w:.45,p:.22})}}
  for(let i=0;i<46;i++){const l=q-.55+(Math.random()-.5)*2.0*Math.random()**.6,s=i%2?1:-1,[X,Z9]=axe29(S,l,s*.08),v=(.8+2.4*Math.random())*s,f=(Math.random()-.4)*1.2;poudre.jette(4,X,S.sol+.10,Z9,S.dr[0]*v+S.av[0]*f,.6+2.0*Math.random(),S.dr[2]*v+S.av[2]*f,.22+.34*Math.random(),1.1+1.0*Math.random(),i%3?0xd8d2cc:0xb7a898,{w:.45,p:.35})}}
 const m9=new T.Matrix4(),jaillir=(S,n,force)=>{const M9=S.moities;if(!vif29?.on||!M9)return;for(let i=0;i<n;i++){const k=i%2,Y=Math.random()<.35?mix(.62,.80,Math.random()):mix(.12,.50,Math.random());fendu.lieu(M9,k,mix(-.10,.18,Math.random()),Y,.02,v1);const s=k?1:-1,e=(.35+1.1*Math.random())*s*force,f=(Math.random()-.45)*1.1*force;vif29.jeter(v1.toArray(),[S.dr[0]*-e+S.av[0]*f,(1.5+1.9*Math.random())*force,S.dr[2]*-e+S.av[2]*f],.010+.020*Math.random()**2)}}
 const relier29=()=>{if(F.lie||typeof fendu!=='object')return;F.lie=true;fendu.bat=(M9,n)=>{const S=F.S;if(S?.moities===M9){S.pouls=S.u;jaillir(S,Math.round(20*Math.exp(-n*.22)),.95-.05*n)}};if(vif29){const f0=fendu.finir;fendu.finir=()=>{f0();vif29.finir()}}}
 const saigner=(S,d)=>{if(!vif29?.on||!gore)return;const u=S.u,M9=S.moities,T9=S.T
  if(u>(T9.trait??.12)&&u<(S.maniere?T9.fendu:T9.fendu*.93)&&!doux){S.perle=(S.perle||0)+d*95;const g=part(S),y0=mix(S.haut0||1.9,-.02,g);while(S.perle>1){S.perle-=1;const av9=Math.random()<.6,y=y0+.10*Math.random(),l=S.Q[0]+(av9?-.34:.30)-.05*Math.random();if(y<.55)continue;const [a,b]=axe29(S,l,(Math.random()-.5)*.03),e=(Math.random()-.5)*2.2,f=(av9?-1:1)*(.6+1.7*Math.random());vif29.jeter([a,S.sol+y,b],[S.dr[0]*e+S.av[0]*f,.3+1.9*Math.random(),S.dr[2]*e+S.av[2]*f],.006+.014*Math.random()**2)}}
  if(S.sol0&&vif29.actif){const o=M9?.ouvert||0,v=M9?.ouvre?u-T9.ouvre:0;vif29.couler([1,0].map(k=>{const s=k?1:-1;return [s*fendu.loin*o,-.02,s*fendu.cap[k]*o,s]}),v)}
  vif29.avancer(d)}
 const COURSE=[[0,0],[.10,.018],[.24,.075],[.44,.24],[.80,.62],[1.02,.86],[1.18,1]],AVANCE=.16,RECUL=.85
 const part=F.part=(S,u=S.u)=>u<=0?0:S.maniere?S.maniere.part(S,u):A.outils.piste(COURSE,u/S.T.fendu*1.18)[0],inverse=g=>.5-sin(Math.asin(clamp(1-2*g,-1,1))/3)
 const gesteV=S=>{const p=S.p;if(p.weapon==='hands'||!p.armed)return;if(S.maniere){S.maniere.geste(S);return}const u=S.u,T9=S.T,f=T9.fendu,g=S.Q?S.Q[1]*S.cote:.3,m=p.gaucher?-1:1,x=g*m,z=t9=>1+t9-f;S.film9??=A.outils.film([0,{w:0,b:[x,.02,-.56],a:[-.70,.10,.20],l:[0,-.40],c:{rx:.16,pz:.06,tx:-.02,bas:.13},s:[-.06,.32,.04,-.34]}],[1,{w:1}],[z(f+.32),{c:{rx:.15,bas:.14}}],
   [z(f+.72),{b:[mix(x,.40,.5),.20,-.40],a:[-.60,.10,-.02],c:{rx:-.02,pz:0,tx:.08,bas:.12},s:[-.05,.30,.05,-.10]}],[z(f+1.05),{b:[.46,.06,-.40],a:[-.58,.08,-.14],l:[-.10,-.34],c:{rx:-.20,pz:0,tx:.16,bas:.12},s:[-.05,.22,.05,-.16]}],[z(T9.fin-3.0),{c:{rx:-.19,tx:.15,bas:.115}}],
   [z(T9.fin-2.2),{b:[.44,.16,-.44],a:[-.56,.06,-.10],l:[-.15,.10],c:{rx:-.10,pz:0,tx:.10,bas:.04},s:[-.04,.10,.04,-.08]}],[z(T9.fin-1.86),{b:[.70,.10,-.18],l:[-1.05,-.34],c:{rx:0,ry:-.18,tx:.02,ty:.16,bas:.02},v:1}],[z(T9.fin-1.2),{b:[.62,.0,-.20],l:[-.62,-.42],c:{rx:.03,ry:-.05,tx:-.02,ty:.04,bas:0}}],[z(T9.fin+.2),{}])
  S.geste=A.outils.poser(p,S.film9,u<f?inverse(part(S)):z(u));if(p.gaucher&&S.geste){const q=S.geste,a9=q.a;q.a=[-q.b[0],q.b[1],q.b[2]];q.b=[-a9[0],a9[1],a9[2]];if(p.point)p.point[0]*=-1}}
 const Q0=new T.Quaternion(),Q1=new T.Quaternion(),M0=new T.Matrix4(),w9a=V(),w9b=V(),w9c=V()
 const tenirLame=S=>{if(S.maniere)return;const p=S.p,u=S.u,f=S.T.fendu;if(p.weapon==='hands'||!p.armed||!S.Q)return;const k=1-etape(f+.34,f+.86,u);if(k<=0)return;const o=p.sword,g=part(S);o.updateWorldMatrix(true,false);const e=o.matrixWorld.elements,h=[e[12],e[13],e[14]]
  if(!S.lame0){o.getWorldQuaternion(S.lame0=new T.Quaternion());const l=lireLame(S,p),d=(S.q.x-l[0])*S.av[0]+(S.q.z-l[2])*S.av[2],n=max(.2,l[3]*S.av[0]+l[5]*S.av[2]);S.haut0=l[1]+l[4]*d/n-S.sol}
  const y=S.sol+mix(S.haut0,-.02,g),cx=S.Qx[0]+S.av[0]*.10*g,cz=S.Qx[1]+S.av[2]*.10*g,D=w9a.set(cx-h[0],y-h[1],cz-h[2]).normalize();w9c.copy(D).negate();w9b.set(0,1,0).applyQuaternion(S.lame0);{const s=w9b.set(1,0,0).applyQuaternion(S.lame0).y>=0?1:-1;w9b.set(0,s,0).addScaledVector(D,-s*D.y).normalize()}
  M0.makeBasis(w9b,w9a.crossVectors(w9c,w9b).normalize(),w9c);Q1.setFromRotationMatrix(M0);if(g<.22)Q1.copy(Q0.copy(S.lame0).slerp(Q1,ease(g/.22)));o.getWorldQuaternion(Q0);if(k<1)Q1.copy(q2.copy(Q0).slerp(Q1,k));o.parent.getWorldQuaternion(q1);o.quaternion.copy(q1.invert()).multiply(Q1);o.updateMatrixWorld(true)}
 const pendre=S=>{const q=S.q,o=q.sword;if(S.sansFer29??=q.weapon==='hands'||!q.armed||!o?.visible||o.parent===world)return;const k=S.u<0?etape(.35,1.7,S.t):1-etape(S.T.tombe-.02,S.T.tombe+.62,S.u);if(k<=0)return
  o.updateWorldMatrix(true,false);const e=o.matrixWorld.elements,n=hypot(e[8],e[9],e[10])||1,L=longue(q),cote=((e[12]-q.x)*S.dr[0]+(e[14]-q.z)*S.dr[2])>=0?1:-1,B9=[-e[8]/n,-e[9]/n,-e[10]/n],av=-(B9[0]*S.av[0]+B9[2]*S.av[2]),cx=(B9[0]*S.dr[0]+B9[2]*S.dr[2])*cote,a0=atan2(cx,av),w=mix(a0<-1.4?a0+tau:a0,2.50,k),d0=Math.asin(clamp(B9[1],-1,1)),d1=-Math.asin(clamp((e[13]-S.sol-.035)/L,.02,.92)),y=mix(d0,d1,k),h=cos(y)
  w9a.set((-S.av[0]*cos(w)+S.dr[0]*sin(w)*cote)*h,sin(y),(-S.av[2]*cos(w)+S.dr[2]*sin(w)*cote)*h).normalize();w9c.copy(w9a).negate();w9b.set(0,1,0).addScaledVector(w9a,-w9a.y).normalize();M0.makeBasis(w9b,w9a.crossVectors(w9c,w9b).normalize(),w9c);Q1.setFromRotationMatrix(M0);o.getWorldQuaternion(Q0);if(k<.3)Q1.copy(q2.copy(Q0).slerp(Q1,ease(k/.3)));o.parent.getWorldQuaternion(q1);o.quaternion.copy(q1.invert()).multiply(Q1);o.updateMatrixWorld(true)}
 const glisserV=S=>{if(S.maniere){S.maniere.marche(S);return}const p=S.p,f=S.T.fendu,k=AVANCE*ease(clamp(part(S)*1.25))-(AVANCE+RECUL)*ease(clamp((S.u-f-.30)/.62)),e=k-(S.recule||0);if(abs(e)>1e-5&&abs(level(p.x+S.av[0]*e,p.z+S.av[2]*e)-S.sol)<.12){p.x+=S.av[0]*e;p.z+=S.av[2]*e;S.recule=k}
  {const w=ease(clamp((S.u-f-.30)/.62));S.ecart0??=(S.Qx[0]-p.x)*S.dr[0]+(S.Qx[1]-p.z)*S.dr[2];const c=S.ecart0*(w-(S.ecartv||0));S.ecartv=w;p.x+=S.dr[0]*c;p.z+=S.dr[2]*c}}
 const lacherV=S=>{const p=S.p;if(S.geste){p.pose=p.point=null;p.mise9=null}}
 {const a0=fight.acheve;fight.acheve=p=>{const S=F.S;if((S?.fend&&S.moities||S?.style)&&p===S.q){S.clos=true;return true}return !!a0?.(p)}}
 F.coupera=(p,q)=>typeof fendu==='object'&&fendu.on&&fendu.pret&&gore&&saignee.on&&F.libre()&&bot&&p.geste==='plongeant'&&!p.art&&blades.has(p.weapon)&&p.armed&&q.outfit!=='mannequin'&&!q.light?'haut':null
 F.contact=()=>{const S=F.S;if(!S||S.u>=0)return;S.u=0;S.tc=S.t;if(S.t>.05){taireSon(S.son);S.son=poserSon(S,coupDe(S))}S.trait=prolonger(S);S.biais=(S.p.second?-.10:.10);S.C=[S.q.x-S.av[0]*.25,S.q.floor+1.45,S.q.z-S.av[2]*.25];if(S.fend&&S.moities){fendre(S);S.maniere?.contact(S)}else if(S.style)S.style.contact(S);else{S.fend=S.maniere=null;S.T={...P,...F.sans};envoler(S)}{const o=S.fend&&typeof faille==='object'?axe29(S,0):null;S.faille=!!o&&faille.poser(o[0],S.sol,o[1],S.av,S.dr)}if(!S.faille&&!S.style)sillon.poser(S,S.trait);S.closing0=closing;S.bout=(()=>{const n=S.arc.at(-1)||lireLame(S,S.p);return [n[0]+n[3]*S.long,n[1]+n[4]*S.long,n[2]+n[5]*S.long]})()}
 F.finir=(vite=false)=>{const S=F.S;if(!S)return;F.S=null;if(typeof aisance==='object'&&aisance.presses)aisance.presses.length=0;if(typeof fumees==='object'&&fumees.leve)fumees.leve.value=0;noterImages(S);S.style?.fin?.(S);if(S.trait0)S.trait0[0].trail=S.trait0[1];lacherV(S);if(S.panache!==undefined)S.p.plume.visible=S.panache;agonie.on=S.agonie0;jeterCoques(S);if(S.moities)S.moities.cheveu=1;S.moities=null;net29(S,false);if(S.clos)closing=final9.duree;if(S.lent&&S.u>0&&!R.software)F.apres={p:camera.position.clone(),q:camera.quaternion.clone(),f:camera.fov,t:0,d:1.3};fond(1);if(vite)taireSon(S.son,.25);for(const m of [voute.m,eclairs.m,rais.m,taille.m])if(m)m.visible=false;arcs.vide();poudre.vide();document.body?.classList?.remove('scene','breve');for(const p of [S.p,S.q]){parade.souffler?.(p,0);p.cime9=null;p.oeil11=undefined}for(const w of fighters)if(w.rond11)w.rond11.visible=true;for(const m of S.anneaux||[])m.visible=true;tribunes.chut=0;signal('fatal',{acte:'fin',p:S.p,q:S.q})}
 F.passer=()=>{const S=F.S;if(!S||S.saut||S.t<.3)return;S.saut=1e-3;taireSon(S.son,.25);if(S.u<0){S.q.hp=min(S.q.hp,1);S.q.seen=S.p.act;S.q.guarding=false}}
 let doigt9=0;F.toucher=()=>{const n=performance.now(),calme=n-doigt9;doigt9=n;if(F.S&&F.S.t>.9&&calme>650)F.passer()}
 const allure=S=>{const t=S.t,T9=S.T;if(S.saut)return 1;if(S.differe&&S.u<0)return t<P.lache?.008:.03;if(S.u<0)return t<P.lache?S.c/S.tau*Math.exp(-t/S.tau)+S.v:S.lent?mix(S.v,S.bas/P.arrive*1.12,etape(P.lache,P.lache+.12,t)):.42;if(S.style)return S.style.allure(S);if(S.maniere)return S.maniere.allure(S);const u=S.u;return S.fend?mix(mix(mix(.05,.30,etape(T9.fendu-.06,T9.fendu+.03,u)),.85,etape(T9.fendu+.30,T9.fendu+1.0,u)),mix(.80,1,etape(T9.tombe+1.25,T9.tombe+1.9,u)),etape(T9.tombe-.05,T9.tombe+.35,u)):mix(mix(.05,.19,etape(.15,.9,u)),1,etape(T9.haut-.35,T9.haut+.35,u))}
 F.allure=allure;F.trainee=.42;F.poudre=poudre;F.metaux=[metal9,revers9]
 const pt=(S,l,c,y)=>[S.x+S.av[0]*l+S.dr[0]*c,S.sol+y,S.z+S.av[2]*l+S.dr[2]*c]
 const tete=p=>{p.head.updateWorldMatrix(true,false);return v3.setFromMatrixPosition(p.head.matrixWorld).toArray()}
 const vers29=S=>S.fend?-S.cote:S.cote,la=(S,p,s=vers29(S))=>{const H=tete(p),x=H[0]-S.x,z=H[2]-S.z;return [x*S.av[0]+z*S.av[2],(x*S.dr[0]+z*S.dr[2])*s,H[1]-S.sol]}
 const courbe=(K,t)=>{const n=K.length;if(t<=K[0][0])return K[0].slice(1);if(t>=K[n-1][0])return K[n-1].slice(1);let i=0;while(t>=K[i+1][0])i++;const a=K[i],b=K[i+1],z=K[max(0,i-1)],e=K[min(n-1,i+2)],h=b[0]-a[0],u=(t-a[0])/h,u2=u*u,u3=u2*u,O9=[];const c0=K.net!==false&&i&&a[0]-z[0]<.045,c1=K.net!==false&&i+2<n&&e[0]-b[0]<.045
  for(let k=1;k<a.length;k++){const ma=c0?b[k]-a[k]:i?(b[k]-z[k])/(b[0]-z[0])*h:0,mb=c1?b[k]-a[k]:i+2<n?(e[k]-a[k])/(e[0]-a[0])*h:0;O9.push((2*u3-3*u2+1)*a[k]+(u3-2*u2+u)*ma+(3*u2-2*u3)*b[k]+(u3-u2)*mb)}return O9}
 const autour=(w,D,y,c=0)=>[c+cos(w)*D,sin(w)*D,y]
 F.profil=[[-1.30,2.90,1.34,-.66,0,1.64,42,0,0],[-1.26,2.62,1.42,-.55,0,1.62,38,0,0]]
 F.ciels=[()=>voute.m]
 F.vue=S=>{const t=S.t,u=S.u,L=S.L,s=S.style?1:vers29(S),T9=S.T,sortir=(q,o={})=>{const f=clamp(q[8]);return {p:pt(S,q[0],q[1]*s,q[2]),c:pt(S,q[3],q[4]*s,q[5]),f:q[6],r:q[7]*s,flou:f*.85,...o}}
  if(S.style)return S.style.vue(S,{la,courbe,autour,sortir,pt,haut9,D:(w,f)=>w/(2*Math.tan(f*PI/360)*max(camera.aspect,.35))})
  if(u<0){const [l,c,y]=la(S,S.p),[m,e,h]=la(S,S.q),K=[
    [.42,...autour(2.42,3.0,.92,.12),.50,.05,1.45,54,.0,0],[.92,...(S.fend?autour(1.66,2.8,.50,.12):autour(1.52,2.62,.42,.12)),.36,.05,1.66,52,.055,0],
    ...(S.fend?[[T9.moi,l+1.50,c+1.80,y-.08,l,c+.02,y+.02,27,-.03,1],[T9.moi+.50,l+1.26,c+1.68,y-.02,l,c+.03,y+.04,24,-.02,1],[T9.lui,m-1.70,e+1.82,h-.08,m,e,h+.02,27,.03,1],[T9.lache-.10,m-1.42,e+1.74,h-.12,m,e,h+.01,24.5,.02,1],...F.profil.map((o,i)=>[T9.lache+(i?T9.arrive:.30),m+o[0],e+o[1],o[2],m+o[3],e+o[4],o[5],o[6],o[7],o[8]])]:
    [[T9.moi,l+1.66,c+1.12,y-.10,l,c+.02,y+.06,37,-.04,1],[T9.moi+.62,l+1.36,c+.82,y+.0,l,c+.05,y+.08,31.5,-.02,1],
    [T9.lui,m-2.20,e+1.02,h-.12,m,e,h+.04,36,.05,1],[T9.lache-.04,m-1.62,e+.90,h-.21,m,e+.03,h+.02,31.5,.03,1],[T9.lache+.07,m-1.02,e+.86,h-.28,m,e+.04,h+.10,45,.02,1],[T9.lache+.30,m-.94,e+.86,h-.28,m,e+.04,h+.10,47,.02,1]])]
   S.vue0=courbe(K,t);return sortir(S.vue0,{serre:1,k:etape(0,.62,t),de:t<.7,net:t>T9.moi-.42&&(!S.fend||t<T9.lache+.10)?(w9=>({x:w9.x,z:w9.z,y:S.sol,r:1.5}))(t<(T9.moi+.62+T9.lui)/2?S.p:S.q):null})}
  const h=haut9(),D=(w,f)=>w/(2*Math.tan(f*PI/360)*max(camera.aspect,.35)),R9=(w,d,y)=>[L*.55+cos(w)*d,-sin(w)*d,y]
  if(S.fend){const [q,g]=S.Q||[L,0],G=g*S.cote*s,m=q+.60,PI8=62*PI/180,H9=(w,f)=>w/(2*Math.tan(f*PI/360)),oeil=(w,l)=>{const d=max(H9(w*sin(PI8),38),D(l,38));return [d*cos(PI8),d*sin(PI8)]},[a1,b1]=oeil(3.55,3.4),[a2,b2]=oeil(3.05,3.1),V9=T9.tombe,O8=T9.ouvre,pr2=max(1.50,min(D(1.22,45),q-.45)),F1=T9.fendu,
     PR=max(1,D(1.55,42)/1.86),P0=[q+1.0-.72*PR,G,.15+1.80*PR],P1=[q+1.0-.66*PR,G,.15+1.66*PR],
     grue=[0,.17,.33,.5,.67,.83,1].map(x=>{if(S.maniere?.grue)return S.maniere.grue(x,{S,q,G,PR,D,O8});const b=ease(clamp(x*1.35)),w=PI-ease(clamp((x-.06)/.94))*2.78,el=mix(atan2(1.66,.66),.20,b),R1=mix(1.786*PR,max(3.75,D(1.9,42)),ease(x)),M=[mix(q+1.0,q-.60,ease(x)),mix(G,G*.6,ease(x)),mix(.15,.82,b)];return [O8+3.65+x*2.90,M[0]+R1*cos(el)*cos(w),M[1]+R1*cos(el)*sin(w),M[2]+R1*sin(el),...M,mix(41,40,x),0,0]}),
     chute=[
     [V9-.42,q-pr2,G,1.66,q,G,1.60,45,0,0],[V9+.02,q-pr2*.98,G,1.68,q,G,1.60,46,0,0],
     [V9+.55,q-pr2*1.45,G,2.35,q+.06,G,1.18,50,0,0],[V9+.95,m-a1*1.03,G,b1*.80,q+.30,G,.60,46,0,0],[V9+1.32,m-a1*1.02,G,b1*.97,m-.06,G,.16,40,0,0],
     [O8-.30,m-a1,G,b1,m,G,.08,38,0,0],[O8+.80,m-a1,G,b1,m,G,.08,38,0,0],[O8+2.55,...P0,q+1.0,G,.15,42,0,0],[O8+3.60,...P1,q+1.0,G,.15,41,0,0],...grue,[T9.fin,...grue[6].slice(1)]],
     propre=S.maniere?S.maniere.vue(S,{q,G,D,pr2,chute,courbe,s}):null,
     A1=(o=>[q+o[0],G+o[1],o[2],q+o[3],G+o[4],o[5],o[6],o[7],o[8]])(F.profil[1]),K=[
     [0,...A1],[F1*.18,A1[0]+.02,A1[1]-.08,1.44,q-.48,G,1.62,38,0,0],[F1*.46,q-1.16,G+1.62,1.64,q-.20,G,1.66,40,0,0],[F1*.64,q-1.13,G+1.16,1.72,q-.12,G,1.64,41,0,0],
     [F1*.86,q-1.24,G+1.78,1.06,q-.36,G,.92,55,0,0],[F1,q-1.30,G+1.90,.86,q-.42,G,.74,58,0,0],[F1+.40,q-1.34,G+1.76,.94,q-.34,G,.86,57,0,0],
     [F1+.80,q-1.56,G+.86,1.36,q-.08,G,1.32,50,0,0],[F1+1.20,q-pr2*1.12,G,1.58,q,G,1.56,46,0,0],
     ...chute];if(propre)return sortir(propre,{serre:1-etape(V9+.2,V9+1.2,u),dessus:1,biais:0,...(propre.net?{net:propre.net}:{})});const V=courbe(K,u);
    {const w=1-ease(clamp(u/.30));if(w>0&&S.vue0)for(let i=0;i<8;i++)V[i]+=(S.vue0[i]-A1[i])*w}
    return sortir(V,{serre:1-etape(V9+.2,V9+1.2,u),dessus:1,biais:0})}
  {const loin=mix(6.1,8.2,h),K=[[0,...R9(.42,3.35,.42),L*.42,0,1.62,64,-.09,0],[.70,...R9(1.02,3.30,.66),L*.62,0,1.62,57,-.05,0],[1.35,...R9(1.95,3.30,1.35),L*.95,.05,1.80,53,0,0],[2.0,...R9(2.62,3.35,2.5),L*1.1,.05,1.5,50,.03,0],[2.75,L*.55,-.85,5.0,L*1.12+.2,0,.5,48,0,0],[3.4,L*1.05+.35,-.20,loin,L*1.05+.4,0,0,46,0,0],[T9.rend,L*1.05+.35,0,loin*1.10,L*1.05+.4,0,0,45,0,0]]
   return sortir(courbe(K,u),{vers:etape(T9.rend-.05,T9.fin,u),dessus:1,biais:.52})}
 }
 F.ombre=.70
 const contre=S=>{const c=camera.position,x=S.x+S.av[0]*S.L*.5-c.x,z=S.z+S.av[2]*S.L*.5-c.z,m=hypot(x,z)||1,w=(S.u<0?mix(1.95,.62,etape(P.moi-.5,P.moi,S.t)):.62)*S.cote,a=x/m,b=z/m;return [(a*cos(w)-b*sin(w))*24,27,(a*sin(w)+b*cos(w))*24]}
 const eclat=S=>{const u=S.u;let e=0;if(u>=0)for(const [x,f,d] of doux?[[0,.4,.25]]:S.fend?[[.0,1,.18],[.42,.40,.11],[.95,.22,.16]]:[[.0,1,.18],[.42,.50,.11],[.95,.34,.16],[1.7,.16,.2]]){const v=(x?pulse(u,x,.004,d):Math.exp(-max(0,u-.13)/d*1.6))*f;if(v>e)e=v}return e}
 F.lumiere=S=>{const t=S.t,u=S.u,G=S.feu9,s0=sin(S.h),c0=cos(S.h),T9=S.T,J=T9.jour,f9=S.lent,n=(f9?F.ombre*etape(0,1.1,t):etape(0,.55,t))*(u<0?1:1-(f9?etape(J,J+2.2,u):etape(J-.05,J+1.05,u)))*(S.saut?1-ease(S.saut/.28):1),av=S.av,dr=S.dr,s=S.cote,e=f9?0:eclat(S)
  const clair=u<0?0:etape(J,J+(f9?2.2:1.0),u),veille=u<0?etape(.15,.8,t):0,tip=S.bout||S.lame||[S.x,S.sol+2,S.z],U=voute.u
  U.uBouche.value=mix(-.05,1,etape(-.10,.62,t));U.uOuvre.value=clair*1.1;U.uCharge.value=.30*n+.5*veille;U.uAge.value=6+t*1.3;U.uEclair.value[0].set(S.axe9[0]*0+9,-6,.012,.5*pulse(t,.75,.05,.14)*(doux?.4:1));U.uEclair.value[1].set(0,0,.0052,e*1.9);if(voute.m)voute.m.visible=n>.004||clair<.98&&u>=0
  const g1=u<0?etape(P.moi-.42,P.moi-.02,t)*(1-etape(P.moi+.66,P.lui-.12,t)):0,g2=u<0?etape(P.lui-.26,P.lui+.05,t):0,g=max(g1,g2)
  Object.assign(G,{hemi:mix(1,mix(u>=0?.70:.54,.30,g),n)+e*.75,soleil:mix(1,.10,n)+e*2.4+mix(1.25,1.1,g)*veille*(u<0?1:0)+(u>=0?1.25*n*etape(.05,.6,u):0)+1.1*clair*(1-clair)*2,froid:mix(1,.55,n)+e*2.0+.35*veille,teinte:.90*n,teinteS:e>.04?1:max(n,.0),soleilC:0xcfe2ff,cielC:0x7f95d8,solC:0x4c4a66,ciel:.95*n,nuit:.55*n,expo:(1-.10*n+(u>=0?.12*n:0))*(1+.25*e),reflet:mix(1,u>=0?.80:.55,n)+e*1.4,
   de:n>.1?contre(S):null,froidDe:e>.04?[-s0*3+c0*9,9,-c0*3-s0*9]:null})
  if(f9)Object.assign(G,{hemi:mix(1,.80,n),soleil:mix(1,.50,n),froid:mix(1,.95,n),teinte:.62*n,teinteS:.62*n,nuit:.42*n,expo:1-.04*n,reflet:mix(1,.80,n),de:null,froidDe:null})
  const vac=.75+.25*sin(t*61)*sin(t*37),L=[[tip[0],tip[1],tip[2],0x86b6ff,(e*24*(u<0?1:S.style?.lampe??1)+(u<0?5.5*veille*vac:4*Math.exp(-u*1.6)))*n,8]]
  if(g1>.01&&g1>=g2){const H=tete(S.p),k=clamp((t-P.moi+.3)/(P.lui-P.moi));L.push([H[0]+av[0]*.9+dr[0]*mix(-1.4,1.5,k),H[1]+.5,H[2]+av[2]*.9+dr[2]*mix(-1.4,1.5,k),0xbfd8ff,5.2*g1,4])}
  else if(g2>.01){const H=tete(S.q),k=clamp((t-P.lui)/(P.lache-P.lui));L.push([H[0]-av[0]*.95+dr[0]*mix(1.3,-.2,k)*s,H[1]+mix(1.2,.5,k),H[2]-av[2]*.95+dr[2]*mix(1.3,-.2,k)*s,0xcfe4ff,mix(1.5,11,k*k)*g2,4.5])}
  else if(u>=0&&!S.style){const o=S.fend?etape(T9.ouvre-.2,T9.ouvre+.9,u):0,w=S.fend?etape(1.1,1.7,u):0;L.push([S.C[0]+av[0]*mix(mix(-.5,.9,w),.75,o),S.C[1]+mix(.2+.5*w,1.35,o),S.C[2]+av[2]*mix(mix(-.5,.9,w),.75,o),u<.14?0xffffff:o>.5?0xffe9d6:0x8fb8ff,(e*20+9*Math.exp(-u*1.5)*(1-w))*n+o*4.2*mix(1,.6,clair),8])}
  if(S.fend&&u>0&&vif29){const q=shadowSun?.position,c=shadowSun?.target?.position;if(q)vif29.soleil.value.set(q.x-(c?.x||0),q.y-(c?.y||0),q.z-(c?.z||0)).normalize()}
  if(f9){const k=u<0?.16:.22;for(const l of L)l[4]*=k}
  S.maniere?.lumiere?.(S,G,L);G.lampes=L;return G}
 if(typeof saisons12==='object'){const avant=saisons12.appliquer;saisons12.appliquer=()=>{avant();const S=F.S;if(S&&S.u>0)F.deneige=true;if(F.deneige)airs.uEtat12.value.y=0};listeners.push(name=>{if(name==='round'||name==='town')F.deneige=false})}
 const B=typeof bande18==='object'?bande18:null,COUP9=3.45
 if(B){B.fiches.final=B.fiches.tetenue=[COUP9,18.1,1.24];const v0=B.aVenir;B.aVenir=()=>{const L=v0();if(F.on&&bot&&F.libre()&&!roam?.active&&!L.includes('final'))for(const q of F.moi&&b.armed&&blades.has(b.weapon)?[b,a]:[b])for(const n of casque29(q)?['final']:B.vives.tetenue?['tetenue']:['tetenue','final'])if(!L.includes(n))L.push(n);return L}}
 const entendu=audioOn;audioOn=()=>!F.S?.muet&&entendu()
 const casque29=p=>p?.outfit==='armure'&&p.head.visible&&!p.nue9;const sienne=S=>S.style||(S.maniere&&B?.vives[S.maniere.son]?S.maniere:null),coupDe=S=>{const o=sienne(S);return o&&B?.vives[o.son]?o.coup:COUP9};const poserSon=(S,de,fondu=0)=>{const o9=sienne(S),v=o9?B?.vives[o9.son]:casque29(S.q)?B?.vives.final:B?.vives.tetenue||B?.vives.final;if(!v||!entendu())return null;try{const q=sound.createBufferSource(),g=sound.createGain(),i=sound.currentTime+.008,k=(B.volume||.66)/1.55*1.25;q.buffer=v.b;g.gain.setValueAtTime(fondu?.0001:k,i);if(fondu)g.gain.linearRampToValueAtTime(k,i+fondu);q.connect(g);g.connect(master);q.start(i,v.de+de);q.onended=()=>{try{g.disconnect()}catch{}};return {q,g}}catch{return null}}
 const taireSon=(o,d=.012)=>{if(!o)return;try{const n=sound.currentTime,v=o.g.gain.value;o.g.gain.cancelScheduledValues?.(n);o.g.gain.setValueAtTime(v,n);o.g.gain.linearRampToValueAtTime(.0001,n+d);o.q.stop(n+d+.02)}catch{}}
 const fond=k=>{if(typeof rumeur!=='object'||(rumeur.fond??1)===k)return;rumeur.fond=k;try{rumeur.respirer?.(0)}catch{}}
 const porter=S=>{S.q.guarding=false;if(wire&&S.q===b)F.tombe?.(S);else impact(S.q,S.p.dir,weaponStats[S.p.weapon].force,false,'hit');S.p.done=true}
 const jouer=(S,d,pas)=>{
  S.t+=d;if(S.u>=0)S.u+=d;if(S.saut&&(S.saut+=d)>.30){const du=S.differe&&S.u<0;F.finir(true);if(du&&S.q.hp>0){const m=F.moi;F.moi=false;try{porter(S)}finally{F.moi=m}}pas(d);return}lens.tempo=1;hitStop=0;const v=allure(S),W=[S.p,S.q],ds=d*v;{const k=Math.exp(-d*7);for(const p of W)if(p.flash>0)p.flash=p.flash*k<.02?0:p.flash*k}
  O.rythme=max(.12,v);O.temps+=d*O.rythme;uT.value+=d*O.rythme
  if(S.fend&&!S.moities&&S.u<0&&S.t>.25){S.taille??=fendu.batir(S.q);for(const de=performance.now(),ms=S.t<P.lache?2.5:S.t<P.lache+.45?6:1e3;;){const o=S.taille.next();if(o.done){S.moities=o.value;if(typeof aisance==='object')aisance.envoyer?.(...(o.value?.G||[]));break}if(performance.now()-de>ms)break}}else if(S.fend&&S.moities&&S.coques===undefined&&S.u<0){S.coq9??=coquer(S);for(const de=performance.now(),ms=S.t<P.lache+.45?3:1e3;;){const o=S.coq9.next();if(o.done){S.coques=o.value;if(typeof aisance==='object')aisance.envoyer?.(...(Array.isArray(o.value)?o.value:o.value?.G||[]));break}if(performance.now()-de>ms)break}}
  if(S.fend&&S.u<0&&S.t>.5){const q=S.q,k=1-Math.exp(-d*5),l=lireLame(S,S.p),c=clamp((l[0]-q.x)*S.dr[0]+(l[2]-q.z)*S.dr[2],-.22,.22)*k*etape(1.2,2.4,S.t);q.x+=S.dr[0]*c*.5;q.z+=S.dr[2]*c*.5;S.p.x-=S.dr[0]*c*.5;S.p.z-=S.dr[2]*c*.5;q.h+=angleDiff(S.h+PI,q.h)*k
   {const p=S.p,m=(q.x-p.x)*S.av[0]+(q.z-p.z)*S.av[2],e=(min(2.42,1.04+S.long)-m)*(1-Math.exp(-d*4.5))*etape(.5,1.0,S.t);if(e>0&&abs(level(p.x-S.av[0]*e,p.z-S.av[2]*e)-S.sol)<.06){p.x-=S.av[0]*e;p.z-=S.av[2]*e}}}
  
  if(S.style){const p=S.p,q=S.q;if(S.u<0){const k=1-Math.exp(-d*5);q.h+=angleDiff(S.h+PI,q.h)*k;const m=(q.x-p.x)*S.av[0]+(q.z-p.z)*S.av[2],e=((S.style.pres||1.22)-m)*(1-Math.exp(-d*4.5))*etape(.5,1.0,S.t);if(abs(e)>1e-5&&abs(level(p.x-S.av[0]*e,p.z-S.av[2]*e)-S.sol)<.06){p.x-=S.av[0]*e;p.z-=S.av[2]*e}const c=((q.x-p.x)*S.dr[0]+(q.z-p.z)*S.dr[2])*k*etape(1.2,2.4,S.t);p.x+=S.dr[0]*c;p.z+=S.dr[2]*c}S.style.geste(S);S.style.avant(S,ds)}
  if(S.u<0){const q=S.q;q.wait=99;agonie.on=false;q.guarding=false;q.guardUntil=0;q.block*=Math.exp(-d*9);if(S.t>P.lache-.02&&S.q.hp>1)S.q.hp=1}
  {const u=S.u,f=u<0?.10+.10*sin(S.t*5):.16+.95*Math.exp(-u*1.5);for(const p of W){parade.souffler?.(p,f*(p===S.q?.8:1),p===S.p?-1:1);p.cime9=[(u<0?.05:.42*Math.exp(-u*1.7)*cos(u*9))*(p===S.q?-1:1),.06*sin(S.t*6)]}
   if(S.p.lids)S.p.oeil11=u<0?mix(1,1.35,etape(P.moi-.3,P.moi+.3,S.t)):1.1;if(S.q.lids)S.q.oeil11=u<0?mix(1,1.95,etape(P.lui-.1,P.lui+.25,S.t)):.3}
  if(S.u>=0&&S.fend){gesteV(S);glisserV(S)}else if(S.fend&&S.t>.25&&S.p.weapon!=='hands'){const w=etape(.25,1.0,S.t);S.p.pose=(A9,B9)=>{const o=S.p.gaucher?B9:A9;o.lerp(v1.set(S.p.gaucher?.70:-.70,.10,.20),w)}}
  if(ds>0){const n=S.u<0&&S.t>=P.lache?2:1;S.muet=!!S.son&&S.u<S.T.haut;try{for(let i=0;i<n;i++){sansMains(pas,ds/n);if(S.u<0)suivre(S)}}finally{S.muet=false}}
  if(S.fend)pendre(S);else if(S.style&&S.u>=0)S.style.pas(S,d,ds)
  F.onde29?.avancer(S,ds)
  if(S.u>=0&&S.fend&&fendu.S){const q=S.q;q.h=S.h+PI;q.x=S.Qx[0];q.z=S.Qx[1];coucher(S);tenirLame(S);S.maniere?.pas(S,d);porterCoques(S);if(typeof dents29==='object'){if(S.moities.sol9&&S.u>S.T.ouvre+.10)S.uneFois('dents',()=>dents29.jaillir([0,1].map(k=>fendu.lieu(S.moities,k,.36,.80,.04,V())),S.moities.sol9));dents29.avancer(ds)}if(S.coques&&S.moities)S.moities.cheveu=S.coques.libre?mix(.05,1,ease(clamp((S.u-S.nu29-.10)/.36))):0;fendu.avancer(d,{u:S.u,tOuvre:S.T.ouvre,tTombe:S.T.tombe,couche:!!S.couche&&S.u>=S.T.ouvre-.02,lent:.80,trait:part(S),des:S.maniere?.T.trait||0});saigner(S,ds)}
  if(S.u>=0){for(const p of [S.p,S.q])p.flash=(p.flash||0)*Math.exp(-d*13)
   const k=S.lent?0:1.35*Math.exp(-S.u*3.4)*d;if(k&&level(S.q.x+S.av[0]*.5,S.q.z+S.av[2]*.5)<S.q.floor+.3)move(S.q,S.h,k);if(S.faille){const T9=S.T,k=ease(clamp((S.u-T9.fendu+.035)/.42));if(k>0&&S.ouvre29!==1){faille.ouvrir(k);S.ouvre29=k}if(S.sol0)S.uneFois('pese',()=>faille.peser(S.Q[0]-.62,S.Q[0]+1.42));{const p=shadowSun?.position,c=shadowSun?.target?.position;if(p)faille.soleil(p.x-(c?.x||0),p.y-(c?.y||0),p.z-(c?.z||0));if(typeof cratere29==='object')cratere29.soleil?.(p.x-(c?.x||0),p.y-(c?.y||0),p.z-(c?.z||0))}const v=S.u-T9.ouvre-.3;if(v>0&&gore)faille.sang(ease(clamp(v/1.6)),S.Q[0]+.45,mix(.3,1.75,ease(clamp(v/2.4))));faille.avancer(ds)}
   {const f9=S.fend?S.T.fendu-.05:.015;sillon.u.uFront.value=etape(f9,f9+(S.fend?.34:.085),S.u);sillon.u.uChaud.value=S.u<f9?0:(S.fend?.5:1.25)*Math.exp(-(S.u-f9)*1.6)}}
  if(S.u<0){const l=lireLame(S,S.p);S.lame=[l[0]+l[3]*S.long,l[1]+l[4]*S.long,l[2]+l[5]*S.long];if(S.t>(S.differe?3.42:P.lache+(S.lent?P.arrive+.30:.30))&&S.q.hp>0)porter(S);if(S.t>4.3&&S.u<0){F.finir(true);return}}
  if(S.closing0)closing=S.closing0
  const u=S.u;if(u>=-1&&taille.m&&S.fend){if(u>=0&&u<(S.maniere?.5:S.T.fendu+.04))suivre(S);const L=S.arc.slice(-16),k=L.length>3?1:0;taille.u.uQueue.value=1;taille.u.uForce.value=k*F.trainee*(u<0?etape(P.lache+.05,P.lache+.4,S.t):S.maniere?S.maniere.trace(S):1-etape(0,.35,u))*(S.saut?1-ease(S.saut/.28):1);taille.u.uUsure.value=u<0?0:.55*etape(S.T.fendu,S.T.fendu+.5,u);taille.u.uFront.value=1;if(k)taille.poser(L,.42*etape(-.05,.35,u<0?-1:u),.62,[0,0,0])}
  else if(S.style){if(taille.m)taille.m.visible=false}
  else if(u>=0&&taille.m){taille.u.uQueue.value=0;const g=1-Math.exp(-u*3.6),k=S.trait?.length?1:0;taille.u.uForce.value=k*1.15*(1-etape(1.15,1.95,u))*(S.saut?1-ease(S.saut/.28):1);taille.u.uUsure.value=etape(.40,1.85,u);taille.u.uFront.value=1;if(k)taille.poser(S.trait,.10+.80*g+.12*u,.36+.36*g,[S.av[0]*.70*g,.05*g,S.av[2]*.70*g])}
  const m=eclairs.m;if(m){const e=S.lent?0:eclat(S),k=u<.38?0:u<.90?1:2,on=u>=0&&e>.03;m.visible=on;if(on){m.position.set(...S.bout);m.geometry.setDrawRange(...eclairs.morceaux[k]);m.material.uniforms.uForce.value=min(1.6,e*1.8);m.material.uniforms.uFront.value=-1}}
  S.arc9=(S.arc9||0)-d;if(S.arc9<=0){S.arc9=doux?.12:.048;arcs.vide();const k=u<0?.35+.65*etape(.05,P.lui,S.t):.9*Math.exp(-u*2.4);if(k>.08&&S.p.weapon!=='hands'&&!S.style&&!S.maniere){const l=lireLame(S,S.p),b=x=>[l[0]+l[3]*S.long*x,l[1]+l[4]*S.long*x,l[2]+l[5]*S.long*x],o=()=>(Math.random()-.5)*.10
   for(let i=0;i<(u<0?3:5);i++){const s1=Math.random()*.7,s2=min(1.02,s1+.18+Math.random()*.3),A9=b(s1),B9=b(s2);arcs.tirer([A9[0]+o(),A9[1]+o(),A9[2]+o()],[B9[0]+o(),B9[1]+o(),B9[2]+o()],{large:.045,force:.7*k,ecart:.17})}
   const T9=b(1);for(let i=0;i<2;i++){const h=Math.random()*tau,m=.18+.32*Math.random()*k;arcs.fendre([T9,[T9[0]+sin(h)*m,T9[1]+(Math.random()-.2)*m,T9[2]+cos(h)*m]],(q,z)=>z.set(q[0],q[1],q[2]),{large:.034,force:.75*k,ecart:.18,fin:.1,lon:.45,niveaux:3,fourches:1})}if(arcs.m)arcs.m.material.uniforms.uForce.value=1}}
  if(u>=0&&!S.style){if(!S.fend||u>=S.T.fendu-.03)S.uneFois('choc',()=>{if(S.maniere?.pierre)S.maniere.pierre(S);else if(S.fend)F.pierre?.(S);else onde(S.q.x,S.q.z,3.4,.8);secousse?.(S.fend?.85:0);for(let i=0;i<16;i++){const h=i/16*tau+Math.random()*.3,v=1.6+1.8*Math.random();poudre.jette(4,S.q.x+sin(h)*.5,S.sol+.16,S.q.z+cos(h)*.5,sin(h)*v,.15+.4*Math.random(),cos(h)*v,.42+.30*Math.random(),1.0+.7*Math.random(),0xb9c0cf,{w:.42,p:.25})}clameur?.(.4)})
   if(u>S.T.foule)S.uneFois('foule',()=>{cheer(2);clameur?.(1.6)})}
  if(u>S.T.foule-.05)fond(1);else if(u>=0)fond(.12)
  tribunes.chut=u<0?etape(.05,.3,S.t):u<S.T.foule-.05?1:0
  jourGrains(.3,.7);poudre.avance?.();slowUntil=0;lens.tempo=1;hitStop=0;if(u>=S.T.fin)F.finir()}
 const peindre=(S,image)=>{
  suivreImages(S)
  const rend=R.render,foule0=animateCrowd;R.render=(w,c)=>{if(c!==camera)rend.call(R,w,c)};animateCrowd=()=>{};try{image()}finally{R.render=rend;animateCrowd=foule0}
  const jeu={p:camera.position.toArray(),q:camera.quaternion.clone(),f:camera.fov},o=F.vue(S),k=1+.30*haut9();if(!S.jeu0)S.jeu0=jeu
  {const g=level(o.p[0],o.p[2])+.16;if(o.p[1]<g)o.p[1]=g}camera.position.set(...o.p);if(o.dessus){const e9=atan2(o.p[1]-o.c[1],hypot(o.p[0]-o.c[0],o.p[2]-o.c[2])),k9=etape(1.18,1.50,e9),h9=-(o.biais||0)*(1-haut9())*S.cote+(o.tourne||0)*haut9();camera.up.set((S.av[0]*cos(h9)*o.dessus+S.dr[0]*sin(h9))*k9,1-k9,(S.av[2]*cos(h9)*o.dessus+S.dr[2]*sin(h9))*k9).normalize()}camera.lookAt(...o.c);camera.up.set(0,1,0);if(o.r)camera.rotateZ(o.r);const f9=min(86,mix(o.f*k,2*Math.atan(Math.tan(o.f*PI/360)*max(1,.95/camera.aspect)**.8)*180/PI,o.serre||0));camera.fov=f9
  if(o.de){const a=S.jeu0,w=o.k;q1.copy(camera.quaternion);camera.position.lerpVectors(v1.set(...a.p),v2.set(...o.p),w);camera.quaternion.copy(a.q).slerp(q1,w);camera.fov=mix(a.f,f9,w)}
  {const w=max(o.vers||0,S.saut?ease(S.saut/.28):0);if(w>0){camera.position.lerp(v1.set(...jeu.p),w);camera.quaternion.slerp(jeu.q,w);camera.fov=mix(camera.fov,jeu.f,w)}}
  if(S.fend&&S.p.plume){S.panache??=S.p.plume.visible;S.p.plume.visible=S.panache&&(S.u<0||S.u>1.5||!!S.maniere)}
  camera.updateProjectionMatrix();camera.updateMatrixWorld();for(const q of strays)for(const m of q.root.children)if(m!==q.blade&&m.visible){m.visible=false;(S.anneaux??=[]).push(m)}
  for(const w of walls)w.visible=true
  const cercles=typeof terrasses==='object'&&terrasses.cercles,vus=cercles?.visible;if(cercles)cercles.visible=false
  const en=A.en,suj=parade.sujet;A.en={p:S.p,feu9:F.lumiere(S),x:S.x,z:S.z,h:S.h,sol:S.sol,E:{},image9:()=>{if(arcs.n){camera.updateMatrixWorld();arcs.montrer()}}};const flou0=parade.flou;parade.sujet=F.flou&&o.net?o.net:null;parade.flou=o.flou??.8;const rendre=R.render;if(parade.sujet&&voute.m)R.render=(w,c)=>{const L=w===world&&!R.getRenderTarget()?F.ciels.map(f=>f()).filter(m=>m?.visible):[];for(const m of L)m.visible=false;try{rendre.call(R,w,c)}finally{for(const m of L)m.visible=true}};try{A.peindre(1,1)}finally{R.render=rendre;A.en=en;parade.sujet=suj;parade.flou=flou0;if(cercles)cercles.visible=vus}}
 const premier=(p,q,L)=>{const g=p.geste?gestes[p.geste]:null;for(let u=max(p.u,g?g.at[0]-.016:.26);u<.72;u+=.008)if(fight.touche(p,q,u,L))return u;return 0}
 F.menace=()=>{
  const p=a,q=b;if(!F.on||F.S||!bot||wire||stage||closing>0||ended||paused||melee.actif||fight.melee||typeof school!=='undefined'&&school||p.k!=='hit'||p.done||p.light||!q.hp||q.souffles>0||q.hors||q.absent||p.air||q.air||q.sous||p.sous||/^(fall|lutte|held|hold|croise)$/.test(q.k)||q.guarding&&cos(q.h-angle(p,q))<-.1||evading(q)||q.k==='evade'||abs(p.floor-q.floor)>.4||p.held)return
  if(!F.ancien&&!F.coupera?.(p,q)&&!F.styles.some(x=>x.convient(p,q)))return
  const v=fight.lent?.(p)??1,g=p.geste?gestes[p.geste]:null,vite=((g?g.at[0]-.016:.30)-p.u)*p.d/v;if(vite>F.avant+.12)return
  const L=dist(p,q)-.9*max(0,vite),u=premier(p,q,L);if(!u)return;const reste=(u-p.u)*p.d/v;if(reste>F.avant||reste<(p.geste==='appuye'?.022:.085)||cos(angle(p,q)-p.dir)<(g?g.arc:.66)+.05)return
  if(q.k==='hit'&&!q.done&&t>croise.apres&&q.armed&&p.armed&&q.weapon!=='hands'&&p.weapon!=='hands'){const v=q.u+reste/(q.d||1);if(v>.16&&v<.64)return}
  if(F.vu===p.act)return;F.vu=p.act;const plein=Math.round(weaponStats[p.weapon].damage*(fight.power?.(p)??1)),ou=fight.spot?.(q,p,'hit',angle(p,q)),k=absorbe[p.weapon==='hammer'?'marteau':'hit'];if(q.hp>(souffle.on&&ou?max(1,Math.round(plein*k[+ou.nu])):plein))return
  if(q.k!=='agonie'&&F.reste!==0&&Math.random()<F.reste)return
  F.lancer(p,q,{reste})}
 F.moi=true;F.entree=.86
 F.perdra=(p,q,h,kind)=>{
  if(!F.on||!F.moi||F.S||!bot||!F.libre()||stage||closing>0||ended||paused||roam?.active||melee.actif||fight.melee||typeof school!=='undefined'&&school||kind!=='hit'||p.k!=='hit'||p.light||q.light||!q.hp||q.souffles>0||q.hors||q.absent||p.air||q.air||q.sous||p.sous||/^(fall|lutte|held|hold|croise|agonie)$/.test(q.k)||evading(q)||q.guarding&&cos(q.h-h)<-.22||abs(p.floor-q.floor)>.4||peutCroiser(q,p))return false
  const ou=fight.spot?.(q,p,kind,h),plein=Math.round(weaponStats[p.weapon].damage*(fight.power?.(p)??1));if(q.hp>(fight.soak?.(q,p,kind,ou,plein)??plein))return false
  return !!(F.coupera?.(p,q)||F.styles.some(x=>x.convient(p,q)))}
 {const i0=impact;impact=(p,h,power,object=false,kind=object?'barrel':'hit')=>{if(p===a&&!object&&F.perdra(b,a,h,kind)){b.done=true;F.lancer(b,a,{reste:.10,depuis:F.entree});return false}return i0(p,h,power,object,kind)}}
 const sansMains=F.sansMains=(pas,d)=>{const g=[stick,stickX,stickZ,guard];stick='scene';stickX=stickZ=0;guard=null;try{pas(d)}finally{[stick,stickX,stickZ,guard]=g}}
 {const p0=fight.pas;fight.pas=(p,q,L,h,d)=>{const S=F.S;if(S&&p!==a&&(p===S.p||p===S.q)){p.pas??={v:0,h:0};p.pas.v=0;p.pas.h=p.h;p.wait=max(p.wait||0,.4);return true}return p0?.(p,q,L,h,d)}}
 {const pas=step,image=draw,touche0=queueAction,arrete0=arreter,garde0=rivalGuards
  step=d=>{const S=F.S;if(!S||roam?.active||stage){if(S)F.finir(true);else{F.menace();if(F.S){jouer(F.S,d,pas);return}}pas(d);return}jouer(S,d,pas)}
  const glisser=()=>{const o=F.apres,k=ease(clamp((o.t+=1/60)/o.d)),rend=R.render;let fait=false;R.render=(w,c)=>{if(w===world&&c===camera&&!fait){fait=true;camera.position.lerpVectors(o.p,v1.copy(camera.position),k);q1.copy(camera.quaternion);camera.quaternion.copy(o.q).slerp(q1,k);camera.fov=mix(o.f,camera.fov,k);camera.updateProjectionMatrix();camera.updateMatrixWorld()}rend.call(R,w,c)};try{image()}finally{R.render=rend}if(k>=1)F.apres=null}
  draw=()=>{const S=F.S;if(!S||roam?.active||stage){if(F.apres&&!stage&&!roam?.active)glisser();else{F.apres=null;image()}return}peindre(S,image)}
  rivalGuards=(p,q,L)=>F.S&&p===F.S.q?false:garde0(p,q,L)
  queueAction=k=>{if(F.S)return;touche0(k)}
  if(typeof document==='object'){document.addEventListener('pointerdown',()=>F.toucher(),{capture:true,passive:true});document.addEventListener('keydown',e=>{if(!e.repeat)F.toucher()},{capture:true})}
  arreter=(p,q)=>{if(F.S&&F.S.p===p){p.libre9=null;if(p.heurt)p.heurt=null;return}arrete0(p,q)}}
 {const d0=drawAccents;drawAccents=(p,d)=>{d0(p,d);const S=F.S;if(p===S?.q)p.accents.stars.visible=false;if(S?.differe&&S.u<0)p.accents.swipe.visible=false}}
 {const vif=lookAlive;F.regard=vif;lookAlive=(p,d)=>{vif(p,d);const S=F.S;if(!S||p!==S.q||S.u>=0||!p.lids)return;const k=etape(P.lui+.02,P.lui+.20,S.t);if(k>0){p.lids.mood.value.x=mix(p.lids.mood.value.x,-.45,k);p.lids.lid.value.x=mix(p.lids.lid.value.x,1.34,k)}}}
 if(vif29){listeners.push((name,e)=>{if(name==='tick'&&!F.S&&vif29.actif)vif29.avancer(min(.034,e.d))})}
 listeners.push((name,e)=>{if((name==='round'||name==='town')&&F.S)F.finir(true);if(name==='round'||name==='hit'&&e.p===b&&!b.souffles)B?.veiller?.();if(name==='hit'&&F.S&&F.S.u<0&&e.p===F.S.q&&!e.p.hp)F.contact()})
}
//@@ dedans.js
'use strict'
const dedans={on:true,pret:false,modele:null}
if(!R.software){
 const D=dedans,v1=V(),v2=V(),m1=new T.Matrix4(),BORD=.047,TOUR=300
 D.ourler=h=>{const {P,N,U,G,I}=h,n=P.length/3,cle=new Map(),id=new Int32Array(n);let m=0;for(let i=0;i<n;i++){const k=Math.round(P[i*3]*2e4)+','+Math.round(P[i*3+1]*2e4)+','+Math.round(P[i*3+2]*2e4);let q=cle.get(k);if(q===undefined)cle.set(k,q=m++);id[i]=q}
  const A=new Map();for(let t9=0;t9<I.length;t9+=3)for(let c=0;c<3;c++){const a=I[t9+c],b=I[t9+(c+1)%3],p=id[a],q=id[b];if(p===q)continue;const k=p<q?p*m+q:q*m+p,e=A.get(k);if(e)e[0]++;else A.set(k,[1,a,b])}
  const R9=[...A.values()].filter(e=>e[0]===1&&(G[e[1]*2]>.5||G[e[2]*2]>.5)),pres=new Map(),mettre=(a,b)=>{let L=pres.get(a);if(!L)pres.set(a,L=[]);L.push(b)};for(const [,a,b] of R9){mettre(id[a],id[b]);mettre(id[b],id[a])}
  let Q=new Float32Array(m*3);for(let i=0;i<n;i++)for(let c=0;c<3;c++)Q[id[i]*3+c]=P[i*3+c];for(let k=0;k<8;k++){const f=k%2?-.36:.50,O=Q.slice();for(const [a,L] of pres){if(L.length!==2)continue;for(let c=0;c<3;c++)O[a*3+c]+=f*((Q[L[0]*3+c]+Q[L[1]*3+c])/2-Q[a*3+c])}Q=O}
  const e=R9.length*2,P2=new Float32Array((n+e)*3),N2=new Float32Array((n+e)*3),U2=new Float32Array((n+e)*2),G2=new Float32Array((n+e)*2),I2=[];for(let i=0;i<n;i++)for(let c=0;c<3;c++)P2[i*3+c]=Q[id[i]*3+c];N2.set(N);U2.set(U);G2.set(G);let o=n
  for(const [,a,b] of R9){const x=P2[b*3]-P2[a*3],y=P2[b*3+1]-P2[a*3+1],l=hypot(x,y)||1;for(const [i,j] of [[a,o],[b,o+1]]){P2[j*3]=P2[i*3]-y/l*.012;P2[j*3+1]=P2[i*3+1]+x/l*.012;P2[j*3+2]=P2[i*3+2]-.15;N2[j*3]=y/l;N2[j*3+1]=-x/l;U2[j*2]=U[i*2];U2[j*2+1]=U[i*2+1];G2[j*2]=G[i*2];G2[j*2+1]=G[i*2+1]*.6}I2.push(o,o+1,b,o,b,a);o+=2}
  const T9=n+e>65535?Uint32Array:Uint16Array,I3=new T9(I.length+I2.length);I3.set(I);I3.set(I2,I.length);return {...h,P:P2,N:N2,U:U2,G:G2,I:I3,plein:I.length,vrais:n}}
 D.lire=B=>{const n=B[0]|B[1]<<8|B[2]<<16,H=JSON.parse(new TextDecoder().decode(B.subarray(4,4+n)));let o=4+n;const deux=m=>{const A=new Int32Array(m);let x=0;for(let i=0;i<m;i++){x=x+(B[o+i]|B[o+m+i]<<8)&65535;A[i]=x}o+=m*2;return A}
  H.moities=H.moities.map(h=>{const N9=h.v,P=new Float32Array(N9*3),N=new Float32Array(N9*3),U=new Float32Array(N9*2),G=new Float32Array(N9*2);for(let c=0;c<3;c++){const A=deux(N9);for(let i=0;i<N9;i++)P[i*3+c]=(A[i]<<16>>16)*3e-5+(c===1?.6:0)}for(let c=0;c<3;c++){for(let i=0;i<N9;i++)N[i*3+c]=(B[o+i]<<24>>24)/127;o+=N9}for(let c=0;c<2;c++){const A=deux(N9);for(let i=0;i<N9;i++)U[i*2+c]=A[i]/65535}for(let i=0;i<N9;i++)G[i*2]=B[o+i];o+=N9;for(let i=0;i<N9;i++)G[i*2+1]=B[o+i]/255;o+=N9;const I=Uint16Array.from(deux(h.f*3));return D.ourler({...h,P,N,U,G,I})});return H}
 D.poserModele=o=>{D.modele=D.lire(o);D.modele.rives=D.rives(D.modele.creux)}
 D.charger=async()=>{const r=await fetch('dedans.txt?v=64');if(!r.ok)throw r.status;const s=atob((await r.text()).trim()),o=new Uint8Array(s.length);for(let i=0;i<s.length;i++)o[i]=s.charCodeAt(i);D.poserModele(new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()))
  const t=await new Promise((ok,non)=>new T.TextureLoader().load('dedans.webp?v=64',ok,undefined,non));t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.minFilter=T.LinearMipmapLinearFilter;R.initTexture?.(t);for(const m of D.matieres){m.map=t;m.needsUpdate=true}D.pret=true}
 const CU=D.cadre={x:-.63,y:-.31,h:.0074,W:172,H:252},{W,H,h,x:x0,y:y0}=CU,n9=W*H
 const loin=function*(M,v){const E=new Float32Array(n9),G=1e9,m=max(W,H),f=new Float32Array(m),q=new Int32Array(m),z=new Float32Array(m+1);for(let i=0;i<n9;i++)E[i]=M[i]===v?0:G
  const ligne=(o,pas,l)=>{let k=0;for(let i=0;i<l;i++)f[i]=E[o+i*pas];q[0]=0;z[0]=-G;z[1]=G;for(let i=1;i<l;i++){let s=((f[i]+i*i)-(f[q[k]]+q[k]*q[k]))/(2*i-2*q[k]);while(s<=z[k]){k--;s=((f[i]+i*i)-(f[q[k]]+q[k]*q[k]))/(2*i-2*q[k])}k++;q[k]=i;z[k]=s;z[k+1]=G}k=0;for(let i=0;i<l;i++){while(z[k+1]<i)k++;const e=i-q[k];E[o+i*pas]=e*e+f[q[k]]}}
  for(let x=0;x<W;x++)ligne(x,W,H);yield;for(let y=0;y<H;y++)ligne(y*W,1,W);yield;for(let i=0;i<n9;i++)E[i]=Math.sqrt(E[i])*h;return E}
 D.contour=function*(formes){const M=new Uint8Array(n9);for(const L of formes){const m=L.length;for(let y=0;y<H;y++){const Y=y0+(y+.5)*h,X=[];for(let i=0;i<m;i++){const a=L[i],b=L[(i+1)%m];if(a[1]>Y!==b[1]>Y)X.push(a[0]+(b[0]-a[0])*(Y-a[1])/(b[1]-a[1]))}X.sort((p,q)=>p-q);for(let i=0;i+1<X.length;i+=2)for(let x=max(2,Math.ceil((X[i]-x0)/h-.5)),e=min(W-3,Math.floor((X[i+1]-x0)/h-.5));x<=e;x++)M[y*W+x]=1}}yield
  {const A=yield* loin(M,1),B=new Uint8Array(n9);for(let i=0;i<n9;i++)B[i]=A[i]<.085?1:0;const C=yield* loin(B,0),haut=Math.floor((.55-y0)/h);for(let y=0;y<haut;y++)for(let x=0;x<W;x++){const o=y*W+x;if(C[o]>.085)M[o]=1}}
  let F=Float32Array.from(M);const flou=(o,pas,l,r,T9)=>{let s=0;for(let i=0;i<l;i++)T9[i]=F[o+i*pas];for(let i=0;i<=r;i++)s+=T9[i];for(let i=0;i<l;i++){F[o+i*pas]=s/(2*r+1);s+=(i+r+1<l?T9[i+r+1]:0)-(i-r>=0?T9[i-r]:0)}},T9=new Float32Array(max(W,H));for(let k=0;k<3;k++){for(let y=0;y<H;y++)flou(y*W,1,W,5,T9);for(let x=0;x<W;x++)flou(x,W,H,5,T9);yield}
  for(let i=0;i<n9;i++)M[i]=F[i]>.47?1:0;const A=yield* loin(M,0),B=yield* loin(M,1);let E=new Float32Array(n9);for(let i=0;i<n9;i++)E[i]=M[i]?A[i]-h*.5:h*.5-B[i];for(let k=0;k<3;k++){const G=E;E=G.slice();for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const o=y*W+x;E[o]=(G[o]*4+(G[o-1]+G[o+1]+G[o-W]+G[o+W])*2+G[o-W-1]+G[o-W+1]+G[o+W-1]+G[o+W+1])/16}}yield
  const C={E};C.d=(X,Y)=>{const u=clamp((X-x0)/h-.5,0,W-1.001),v=clamp((Y-y0)/h-.5,0,H-1.001),i=u|0,j=v|0,a=u-i,b=v-j,o=j*W+i;return (E[o]*(1-a)+E[o+1]*a)*(1-b)+(E[o+W]*(1-a)+E[o+W+1]*a)*b}
  const vers=(P,d,n)=>{for(let k=0;k<n;k++)for(const [i9,p] of P.entries()){const e=.006,gx=C.d(p[0]+e,p[1])-C.d(p[0]-e,p[1]),gy=C.d(p[0],p[1]+e)-C.d(p[0],p[1]-e),l=hypot(gx,gy)||1,s=clamp((d.length?d[i9]:d)-C.d(p[0],p[1]),-.05,.05);p[0]+=gx/l*s;p[1]+=gy/l*s}return P}
  const etale=(P,n)=>{const m=P.length,L=[0];for(let i=0;i<m;i++)L.push(L[i]+hypot(P[(i+1)%m][0]-P[i][0],P[(i+1)%m][1]-P[i][1]));const O=[];let j=0;for(let i=0;i<n;i++){const s=i/n*L[m];while(L[j+1]<s)j++;const k=(s-L[j])/((L[j+1]-L[j])||1),a=P[j],b=P[(j+1)%m];O.push([mix(a[0],b[0],k),mix(a[1],b[1],k)])}return O},rond=(P,n)=>{for(let k=0;k<n;k++){const m=P.length,Q=P.map((p,i)=>{const a=P[(i+m-1)%m],b=P[(i+1)%m];return [(a[0]+2*p[0]+b[0])/4,(a[1]+2*p[1]+b[1])/4]});P=Q}return P}
  let P=etale(vers(D.modele.contour.map(p=>p.slice()),0,14),TOUR);P=rond(etale(vers(P,0,3),TOUR),4);C.bord=P;C.vers=vers;yield
  C.rives=D.rives(vers(P.map(p=>p.slice()),BORD,8));return C}
 const NL=120;D.rives=P=>{let y0=9,y1=-9;for(const p of P){y0=min(y0,p[1]);y1=max(y1,p[1])}const G=new Float32Array(NL).fill(9),E=new Float32Array(NL).fill(-9),m=P.length;for(let i=0;i<m;i++){const a=P[i],b=P[(i+1)%m];for(let k=0;k<4;k++){const X=mix(a[0],b[0],k/4),Y=mix(a[1],b[1],k/4),j=clamp(Math.round((Y-y0)/(y1-y0)*(NL-1)),0,NL-1);if(X<G[j])G[j]=X;if(X>E[j])E[j]=X}}for(let j=1;j<NL;j++){if(G[j]>8){G[j]=G[j-1];E[j]=E[j-1]}}for(let j=NL-2;j>=0;j--)if(G[j]>8){G[j]=G[j+1];E[j]=E[j+1]}
   for(let k=0;k<2;k++){const A=G.slice(),B=E.slice();for(let j=1;j<NL-1;j++){G[j]=(A[j-1]+2*A[j]+A[j+1])/4;E[j]=(B[j-1]+2*B[j]+B[j+1])/4}}return {y0,y1,G,E}}
 const rive=(R9,A,y)=>{const u=clamp((y-R9.y0)/(R9.y1-R9.y0)*(NL-1),0,NL-1.001),i=u|0;return A[i]+(A[i+1]-A[i])*(u-i)}
 const PROFIL=(()=>{const c=(...h)=>h.map(x=>{const q=new T.Color(x);return [q.r,q.g,q.b]}),gras=c(0xf0c4a6,0x3b2a20),chair=c(0xb02a30,0x7a1d22),os=c(0xf3e9d6,0xf3e9d6),fond=c(0x8a1c24,0x8a1c24);return [
  [-.0010,-.0060,-1,.1,0,.80,.02],[-.0006,-.0012,-.85,.5,0,.86,.02],[.0006,.0008,-.35,.94,0,.92,.08],[.0036,.0014,0,1,0,.90,.10],[.0050,.0006,.5,.85,0,.72,.2],[.0052,.0004,-.3,.95,gras,.9,.2],[.0096,.0011,.2,.98,gras,1,.35],[.0099,.0004,-.2,.98,chair,.8,.7],[.0158,.0024,0,1,chair,1.1,1],
  [.0163,.0018,-.7,.7,os,.72,.1],[.0190,.0048,-.35,.94,os,1,.35],[.0262,.0055,0,1,os,.97,.25],[.0318,.0046,.35,.93,os,.90,.3],[.0342,.0014,.8,.6,os,.60,.1],[.0345,.0004,-.5,.85,fond,.8,.6],[.0402,.0030,0,1,fond,1.35,1],[.0455,.0016,.35,.93,fond,1.1,.9],[.0500,-.0080,.9,.4,fond,.6,.4]].map(([o,z,a,b,col,k,g])=>({o,z,n:[a,b],c:col||null,k,g}))})()
 D.reel=(C,segs)=>{const m=C.bord.length,O=new Float32Array(m).fill(NaN),e=.008;for(let i=0;i<m;i++){const [X,Y]=C.bord[i],gx=C.d(X-e,Y)-C.d(X+e,Y),gy=C.d(X,Y-e)-C.d(X,Y+e),l=hypot(gx,gy)||1,nx=gx/l,ny=gy/l,t9=Y>.665?1:0;let s9=-9;for(const q of segs){if(q[0]!==t9)continue;const ax=q[1]-X,ay=q[2]-Y,bx=q[3]-X,by=q[4]-Y,ca=ax*ny-ay*nx,cb=bx*ny-by*nx;if(ca*cb>0||ca===cb)continue;const k=ca/(ca-cb),s=(ax+(bx-ax)*k)*nx+(ay+(by-ay)*k)*ny;if(s>-.045&&s<.075&&s>s9)s9=s}if(s9>-9)O[i]=s9}
  const lit=i=>O[(i+m)%m],B=O.map((x,i)=>{if(x===x)return x;for(let k=1;k<5;k++){const a=lit(i-k),b=lit(i+k);if(a===a&&b===b)return (a+b)/2}return 0}),M=B.map((x,i)=>{const L=[B[(i+m-1)%m],x,B[(i+1)%m]].sort((p,q)=>p-q);return L[1]});return M.map((x,i)=>(M[(i+m-1)%m]+2*x+M[(i+1)%m])/4)}
 D.bordure=function*(C,{peau,metal,segs=null}){const m=TOUR,reel=segs?.length?D.reel(C,segs):null;yield;const K=PROFIL.length,P=new Float32Array(m*K*3),N=new Float32Array(m*K*3),Q=new Float32Array(m*K*3),L=new Float32Array(m*K),I=[],J=[],dehors=[peau,metal].map(q=>[q.r,q.g,q.b]),alea9=(i,k)=>{const w=i/m*tau;return sin(5*w+k*1.7)+.7*sin(11*w+k*2.9+1)+.5*sin(23*w+k*4.1+2)+.4*sin(41*w+k)},lignes=[];for(const [k,p] of PROFIL.entries()){lignes.push(C.vers(C.bord.map(a=>a.slice()),k<3?p.o:C.bord.map((_,i)=>p.o+(k<5?.0004:.0011)*alea9(i,k>13?3:k>8?2:k>6?1:0)),3));if(k%3===2)yield}
  for(let i=0;i<m;i++){const e=.008,[X,Y]=C.bord[i],gx=C.d(X+e,Y)-C.d(X-e,Y),gy=C.d(X,Y+e)-C.d(X,Y-e),l=hypot(gx,gy)||1,a=gx/l,b=gy/l;for(let k=0;k<K;k++){const p=PROFIL[k],o=(i*K+k)*3,h9=clamp((C.bord[i][1]-.67)/.05),j9=p.c||dehors,c=[0,1,2].map(x=>mix(j9[1][x],j9[0][x],h9)*p.k*(p.c?1+.06*sin(i*1.9+k*2.3)+.05*sin(i*4.7+k):1));{const e=reel?reel[i]*(1-ease(clamp((p.o-.0048)/.0105))):0;P[o]=lignes[k][i][0]-a*e;P[o+1]=lignes[k][i][1]-b*e}P[o+2]=p.z;N[o]=a*p.n[0];N[o+1]=b*p.n[0];N[o+2]=p.n[1];Q[o]=c[0];Q[o+1]=c[1];Q[o+2]=c[2];L[i*K+k]=p.g;if(k<K-1){const s=i*K+k,t9=((i+1)%m)*K+k;I.push(s,s+1,t9,s+1,t9+1,t9)}}if(i%75===74)yield}
  {const s=(5*K+3)*3,a=((6%m)*K+3)*3,b=s+3,nz=(P[b]-P[s])*(P[a+1]-P[s+1])-(P[b+1]-P[s+1])*(P[a]-P[s]);
   const C6=[0,3,7,11,13,K-1];for(let i=0;i<m;i+=3)for(let k=0;k<5;k++){const s=i*K,t9=(i+3>=m?0:i+3)*K,u=C6[k],v=C6[k+1];J.push(s+u,s+v,t9+u,s+v,t9+v,t9+u)}
   if(nz<0)for(const L9 of [I,J])for(let i=0;i<L9.length;i+=3){const x=L9[i+1];L9[i+1]=L9[i+2];L9[i+2]=x}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(Q,3));g.setAttribute('luit',new T.BufferAttribute(L,1));g.setIndex(I);g.userData.court=J;g.boundingSphere=new T.Sphere(V(),9);return g}
 const NO=16,commun=D.commun={uDoux:{value:.62},uAmb:{value:new T.Color(1,1,1)},uMouille:{value:0},uTemps:{value:0},uVie:{value:1}},penche=`
   vTete29=smoothstep(.60,.86,position.y);`
 const matiere=organe=>{const m=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:organe?20:60,vertexColors:!organe}),u=m.userData.u={uTete:{value:new T.Matrix4()},uO:{value:Array.from({length:NO},()=>new T.Vector3())},uE:{value:Array.from({length:NO},()=>new T.Vector4(0,0,1,0))},uC:{value:Array.from({length:NO},()=>new T.Vector3())}};m.customProgramCacheKey=()=>'dedans29'+(organe?'o':'b')
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,commun,u);s.vertexShader=(organe?`attribute vec2 org;uniform vec3 uO[${NO}],uC[${NO}];uniform vec4 uE[${NO}];uniform float uTemps,uVie;varying float vO29;`:'attribute float luit;varying float vL29;')+'uniform mat4 uTete;varying float vTete29;\n'+s.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>'+penche+'objectNormal=mix(objectNormal,mat3(uTete)*objectNormal,vTete29);').replace('#include <begin_vertex>','#include <begin_vertex>\n'+(organe?`vO29=org.x;{int i9=int(org.x+.5);vec3 o9=uO[i9],c9=uC[i9];vec4 e9=uE[i9];float w9=org.y;vec3 r9=position-c9;float a9=dot(r9,e9.xyz);transformed+=w9*(o9+e9.xyz*a9*e9.w-(r9-e9.xyz*a9)*e9.w*.5);transformed+=w9*uVie*length(o9)*.35*sin(vec3(position.y*31.,position.x*27.,position.x*19.+position.y*23.)+uTemps*vec3(17.,19.,23.));}`:'vL29=luit;')+'\ntransformed=mix(transformed,(uTete*vec4(transformed,1.)).xyz,vTete29);')
   s.fragmentShader='uniform float uDoux,uMouille;uniform vec3 uAmb;'+(organe?'varying float vO29;':'varying float vL29;')+'\n'+s.fragmentShader.replace('#include <specularmap_fragment>',organe?'float specularStrength=mix(.0,.085,step(.5,vO29))*(.6+.6*uMouille);':'float specularStrength=mix(.10,1.15,vL29);').replace('#include <opaque_fragment>',`{vec3 p9=diffuseColor.rgb*uAmb;outgoingLight=mix(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,p9,uDoux)+reflectedLight.directSpecular+reflectedLight.indirectSpecular;float nv=clamp(dot(normalize(vViewPosition),normal),0.,1.);outgoingLight+=diffuseColor.rgb*vec3(1.1,.55,.5)*pow(1.-nv,3.)*.30;}
    #include <opaque_fragment>`)};return m}
 D.matiere=matiere;D.profil=PROFIL;D.matieres=[matiere(true),matiere(true)];D.matieresBord=[matiere(false),matiere(false)]
 D.tailler=function*(C,quoi,k){const M=D.modele.moities[quoi],A=D.modele.rives,B=C.rives,n=M.P.length/3,P=new Float32Array(n*3),e=(B.y1-B.y0)/(A.y1-A.y0);for(let i=0;i<n;i++){const x=M.P[i*3],y=M.P[i*3+1],a=rive(A,A.G,y),b=rive(A,A.E,y),Y=B.y0+(y-A.y0)*e,c=rive(B,B.G,Y),d=rive(B,B.E,Y);P[i*3]=c+(x-a)/(b-a)*(d-c);P[i*3+1]=Y;P[i*3+2]=i<(M.vrais??n)?M.P[i*3+2]:max(M.P[i*3+2],D.paroi(C,P[i*3],Y)+.004)}yield
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(M.N,3));g.setAttribute('uv',new T.BufferAttribute(M.U,2));g.setAttribute('org',new T.BufferAttribute(M.G,2));g.setIndex(new T.BufferAttribute(M.I,1));g.boundingSphere=new T.Sphere(V(),9)
  const S=Array.from({length:NO},()=>[0,0,0,0]);for(let i=0;i<n;i++){const s=S[M.G[i*2]];s[0]+=P[i*3];s[1]+=P[i*3+1];s[2]+=P[i*3+2];s[3]++}const U=D.matieres[k].userData.u;S.forEach((s,i)=>s[3]&&U.uC.value[i].set(s[0]/s[3],s[1]/s[3],s[2]/s[3]));
  {const w9=52,h9=84,Z=new Float32Array(w9*h9),px=1.2/w9,py=1.65/h9;for(let j=0;j<h9;j++)for(let i=0;i<w9;i++)Z[j*w9+i]=D.paroi(C,-.6+(i+.5)*px,-.12+(j+.5)*py);for(let i=0;i<n;i++){const a=Math.round((P[i*3]+.6)/px-.5),b=Math.round((P[i*3+1]+.12)/py-.5),z=P[i*3+2];for(let y=-1;y<2;y++)for(let x=-1;x<2;x++){const q=a+x,s=b+y;if(q<0||s<0||q>=w9||s>=h9)continue;const o=s*w9+q,v=z-.006*(abs(x)+abs(y));if(v>Z[o])Z[o]=v}}(C.relief??=[])[k]={w9,h9,Z,px,py}}yield
  {const w9=300,h9=412,px=1.2/w9,py=1.648/h9,Z=new Float32Array(w9*h9).fill(-9),V9=new Uint16Array(w9*h9),I=M.I;for(let t9=0;t9<(M.plein||I.length);t9+=3){if(t9&&t9%9000===0)yield;const a=I[t9]*3,b=I[t9+1]*3,c=I[t9+2]*3,ax=(P[a]+.6)/px-.5,ay=(P[a+1]+.12)/py-.5,bx=(P[b]+.6)/px-.5,by=(P[b+1]+.12)/py-.5,cx=(P[c]+.6)/px-.5,cy=(P[c+1]+.12)/py-.5,d=(bx-ax)*(cy-ay)-(by-ay)*(cx-ax);if(abs(d)<1e-6)continue;const i0=max(0,Math.ceil(min(ax,bx,cx))),i1=min(w9-1,Math.floor(max(ax,bx,cx))),j0=max(0,Math.ceil(min(ay,by,cy))),j1=min(h9-1,Math.floor(max(ay,by,cy)));for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const u=((i-ax)*(cy-ay)-(j-ay)*(cx-ax))/d,v=((bx-ax)*(j-ay)-(by-ay)*(i-ax))/d;if(u<-.001||v<-.001||u+v>1.002)continue;const z=P[a+2]+(P[b+2]-P[a+2])*u+(P[c+2]-P[a+2])*v,o=j*w9+i;if(z>Z[o]){Z[o]=z;V9[o]=u>v?(u>.5?I[t9+1]:I[t9]):v>.5?I[t9+2]:I[t9]}}}(C.fin??=[])[k]={w9,h9,Z,px,py,V9,G:M.G}}
  g.userData.milieux=S.map(s=>s[3]?[s[0]/s[3],s[1]/s[3],s[2]/s[3]]:null);return g}
 D.paroi=(C,X,Y)=>{const u=clamp((C.d(X,Y)-BORD)/.105),t9=1/(1+Math.exp(-(Y-.74)/.03));return -(.175+.075*t9)*Math.sqrt(max(0,1-(1-u)**2))}
 D.chair=(C,X,Y,k)=>{const F=C.fin[k],i=Math.round((X+.6)/F.px-.5),j=Math.round((Y+.12)/F.py-.5);return i<0||j<0||i>=F.w9||j>=F.h9?-9:F.Z[j*F.w9+i]}
 D.quel=(C,X,Y,k)=>{const F=C.fin[k],i=clamp(Math.round((X+.6)/F.px-.5),0,F.w9-1),j=clamp(Math.round((Y+.12)/F.py-.5),0,F.h9-1),v=F.V9[j*F.w9+i];return [Math.round(F.G[v*2]),F.G[v*2+1]]}
 D.fond=(C,X,Y,k)=>{const R9=C.relief[k],u=clamp((X+.6)/R9.px-.5,0,R9.w9-1.001),v=clamp((Y+.12)/R9.py-.5,0,R9.h9-1.001),i=u|0,j=v|0,a=u-i,b=v-j,o=j*R9.w9+i,Z=R9.Z;return (Z[o]*(1-a)+Z[o+1]*a)*(1-b)+(Z[o+R9.w9]*(1-a)+Z[o+R9.w9+1]*a)*b}
 const TENUE=D.tenue={1:[95,3.6,.045],3:[150,5,.020],4:[130,4,.020],6:[80,3.4,.040],7:[320,9,.010],8:[85,3.2,.040],9:[62,2.6,.050],10:[70,3,.040],11:[120,3,.040]}
 D.eveiller=S=>{S.calme29=false;commun.uVie.value=1;S.mou=[0,1].map(k=>S.D[k].dedans.geometry.userData.milieux.map((c,i)=>c&&TENUE[i]?{i,c,o:[0,0,0],v:[0,0,0],p:null,w:null}:null).filter(Boolean))}
 D.remuer=(S,d,v=0)=>{if(!S.mou||S.calme29)return;const calme=ease(clamp((v-.45)/.75));commun.uTemps.value+=d;for(const k of [0,1]){const U=D.matieres[k].userData.u,M=S.D[k];for(const q of S.mou[k]){const g=q.c[1]>.73?1:0,E=m1.multiplyMatrices(M.F[g],M.miroir).elements,[K9,C9,J9]=TENUE[q.i],[x,y,z]=q.c,p=[E[0]*x+E[4]*y+E[8]*z+E[12],E[1]*x+E[5]*y+E[9]*z+E[13],E[2]*x+E[6]*y+E[10]*z+E[14]];if(!q.p){q.p=p;q.w=[0,0,0];continue}
    const w=p.map((a,c)=>clamp((a-q.p[c])/max(d,1e-4),-6,6)),a=w.map((a,c)=>clamp((a-q.w[c])/max(d,1e-4),-60,60));q.p=p;q.w=w;a[1]+=9.8;const l=[E[0]*a[0]+E[1]*a[1]+E[2]*a[2],E[4]*a[0]+E[5]*a[1]+E[6]*a[2],E[8]*a[0]+E[9]*a[1]+E[10]*a[2]];let r=d;while(r>1e-5){const h9=min(r,1/120);r-=h9;for(let c=0;c<3;c++){q.v[c]+=(-K9*q.o[c]-(C9+4+46*calme)*q.v[c]-l[c]*.55)*h9;q.o[c]+=q.v[c]*h9}}
    const n=hypot(...q.o);if(n>J9){const s=J9/n;for(let c=0;c<3;c++){q.o[c]*=s;q.v[c]*=.7}}U.uO.value[q.i].fromArray(q.o);const v=hypot(...q.v);U.uE.value[q.i].set(q.v[0]/(v||1),q.v[1]/(v||1),q.v[2]/(v||1)+(v?0:1),min(.16,v*.16)*(1-calme))}}commun.uVie.value=1-calme;if(calme>=1&&v>1.9)S.calme29=true}
}
//@@ corps-ouvert.js
'use strict'
const fendu={on:true,pret:false,S:null,modele:null}
if(!R.software&&typeof fatal==='object'){
 const O=fendu,v1=V(),v2=V(),v3=V(),v8=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),m1=new T.Matrix4(),m2=new T.Matrix4(),m3=new T.Matrix4(),un9=V(1,1,1)
 const uGelee={value:0},uCoeur={value:0}
 O.charger=async()=>{await dedans.charger();O.modele=dedans.modele;O.pret=true}
 const TETE=.943,muet=new T.Layers();muet.mask=0;muet.muet=true
 const porteurs=p=>{const M=new Map([[p.body,[0,0]],[p.head,[1,0]],[p.face,[1,0]]]);p.hands.forEach((o,i)=>{for(const q of [o.hand,o.elbow,o.upper,o.fore,o.b.upper,o.b.elbow,o.b.fore,o.b.fist])if(q)M.set(q,[2,i?1:-1])});p.legs.forEach((o,i)=>M.set(o.leg,[3,i?1:-1]));return M},porteur=(M,o)=>{for(let q=o;q;q=q.parent){const g=M.get(q);if(g)return g}return [0,0]}
 const nu29=(p,m)=>!!p.corps9&&m.skeleton===p.corps9.sq,rangNu=i=>{if(i<1||i>26)return [0,0];const g=i>13,k=g?i-13:i;return k<=8?[2,g?-1:1]:k<=12?[3,g?-1:1]:[0,0]},calerNu=p=>{if(p.corps9&&typeof corpsNu==='object')corpsNu.suivre(p)}
 O.figer=(m,rel)=>{const A=m.geometry.attributes,n=A.position.count,P=new Float32Array(n*3),J=A.skinIndex,W=A.skinWeight,sk=m.skeleton,nul=[],cote=new Int8Array(n),G=new Uint8Array(n),os=new Uint8Array(n),mort=new Uint8Array(n)
  const B=sk.bones.map((b,i)=>{const e=sk.boneInverses[i].elements;nul[i]=!e[0]&&!e[5]&&!e[10];return new T.Matrix4().multiplyMatrices(rel[i].M,sk.boneInverses[i]).multiply(m.bindMatrix).elements})
  for(let i=0;i<n;i++){const x=A.position.getX(i),y=A.position.getY(i),z=A.position.getZ(i);let X=0,Y=0,Z=0,w9=0,j9=0;for(let k=0;k<4;k++){const w=W.getComponent(i,k);if(w<=0)continue;const j=J.getComponent(i,k),e=B[j];if(w>w9){w9=w;j9=j}X+=w*(e[0]*x+e[4]*y+e[8]*z+e[12]);Y+=w*(e[1]*x+e[5]*y+e[9]*z+e[13]);Z+=w*(e[2]*x+e[6]*y+e[10]*z+e[14])}
   if(nul[j9])mort[i]=1;P[i*3]=X;P[i*3+1]=Y;P[i*3+2]=Z;os[i]=j9;G[i]=rel[j9].g;cote[i]=rel[j9].c}
  return {P,mort,cote,G,os}}
 O.trancher=(g,D,mort)=>{const A=g.attributes,n=A.position.count,X=g.index,I=X?X.array:null,d0=g.drawRange?.start||0,m=min(I?I.length:n,d0+(g.drawRange?.count??1e9)),plus=[],cle=new Map(),GR=g.groups?.length>1?g.groups:[null],LL=[0,1].map(()=>GR.map(()=>[])),S=[],entre=(i,j)=>{const k=i<j?i*n+j:j*n+i;let q=cle.get(k);if(q===undefined){q=n+plus.length;plus.push([i,j,D[i]/(D[i]-D[j])]);cle.set(k,q)}return q}
  GR.forEach((gr,ig)=>{const L=[LL[0][ig],LL[1][ig]],t0=gr?max(d0,gr.start):d0,t1=gr?min(m,gr.start+gr.count):m;for(let t9=t0;t9<t1;t9+=3){const i=I?I[t9]:t9,j=I?I[t9+1]:t9+1,k=I?I[t9+2]:t9+2;if(mort&&(mort[i]||mort[j]||mort[k]))continue;const x=D[i]>=0?1:0,y=D[j]>=0?1:0,z=D[k]>=0?1:0,s=x+y+z;if(s===0||s===3){L[s?1:0].push(i,j,k);continue}
   const seul=s===1?1:0,[p,q,r]=x===seul?[i,j,k]:y===seul?[j,k,i]:[k,i,j],u=entre(p,q),v=entre(p,r);L[seul].push(p,u,v);L[1-seul].push(u,q,r,u,r,v);S.push(u,v)}});const L=LL.map(q=>q.length>1?q.flat():q[0])
  const e=plus.length,G=[null,null],T9={};for(const nom in A){const q=A[nom],w=q.itemSize,C=q.isInterleavedBufferAttribute?Float32Array:q.array.constructor,o=new C((n+e)*w);if(q.isInterleavedBufferAttribute){for(let i=0;i<n;i++)for(let c9=0;c9<w;c9++)o[i*w+c9]=q.getComponent(i,c9)}else o.set(q.array.subarray(0,n*w))
   const net=/^(skinIndex|skinWeight|part10|dye|joint)$/.test(nom);for(let i=0;i<e;i++){const [p,r,u]=plus[i];for(let c9=0;c9<w;c9++){const s=o[p*w+c9],t9=o[r*w+c9];o[(n+i)*w+c9]=net?(u<.5?s:t9):s+(t9-s)*u}}T9[nom]=new T.BufferAttribute(o,w,!!q.normalized)}
  for(const c9 of [0,1]){if(!L[c9].length)continue;const h=G[c9]=new T.BufferGeometry();for(const nom in T9)h.setAttribute(nom,T9[nom]);h.setIndex(new T.BufferAttribute(n+e>65535?new Uint32Array(L[c9]):new Uint16Array(L[c9]),1));if(GR[0]){let a=0;LL[c9].forEach((q,i)=>{if(q.length)h.addGroup(a,q.length,GR[i].materialIndex);a+=q.length})}h.boundingSphere=new T.Sphere(V(),9)}
  return {G,S,plus,n,T9}}
 const NR=128,centres={tete:[0,1.05],buste:[0,.28]},cran=(z,y,c)=>{let u=atan2(y-c[1],-z-c[0])/tau;u-=Math.floor(u);return min(NR-1,Math.floor(u*NR))}
 O.fond=(C,X,Y,k)=>dedans.fond(C,X,Y,k);O.dedansDe=(C,X,Y)=>C.d(X,Y)
 const uTrait={value:0},uLong={value:0},uSang={value:0},uTon9={value:new T.Color(0xffd9cc)}
 O.ton=c=>uTon9.value.setHex(c)
 O.matiereTrait=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:{uTrait,uLong,uSang,uTon:uTon9},vertexShader:'varying vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform float uTrait,uLong,uSang;uniform vec3 uTon;void main(){float d=abs(q.x),t=q.y-uLong,a=step(t,0.)*exp(t*1.1)+exp(-t*t*900.)*2.6;float f=exp(-d*d*42.)*1.2+exp(-d*d*9.)*.16,n=.62+.38*sin(q.y*173.+sin(q.y*61.)*2.),r=smoothstep(.62*n,.20*n,d)*uSang*step(t,.02);vec3 c=(uTon*f+vec3(1.)*exp(-d*d*70.))*a*uTrait;gl_FragColor=vec4(linearToOutputTexel(vec4(vec3(.20,.004,.008),1.)).rgb*r+c,r);}'})
 const envers9=p=>{const u=R.software?null:p.crin?.u,cle=u||envers9,T9=envers9.T??=new WeakMap();let m=T9.get(cle);if(m)return m;m=new T.MeshPhongMaterial({side:T.BackSide,shininess:10,specular:0x181410,color:0xffffff});T9.set(cle,m)
  if(!u){m.color.setHex(p.traits?.cheveux??0x3a2418).multiplyScalar(.55);return m}
  m.customProgramCacheKey=()=>'envers29';m.onBeforeCompile=s=>{Object.assign(s.uniforms,u);const I='#include ';s.vertexShader=s.vertexShader.replace(I+'<common>',I+'<common>\n'+crin9.sommet).replace(I+'<beginnormal_vertex>',crin9.normale).replace(I+'<begin_vertex>',crin9.place)
   s.fragmentShader=s.fragmentShader.replace(I+'<common>',I+'<common>\nvarying vec4 vBrin;uniform vec3 uTeint[10];').replace(I+'<color_fragment>','{float c9=floor(vBrin.w+.5);diffuseColor.rgb=(c9>.5&&c9<1.5||c9>2.5&&c9<3.5?uTeint[4]:uTeint[0])*.55;}')}
  return m};O.envers=envers9
 O.batir=function*(p){
  p.root.updateMatrixWorld(true);calerNu(p);const W0=p.body.matrixWorld.clone(),inv=W0.clone().invert(),qui=porteurs(p),L=[],D=[0,1].map(()=>({G:new T.Group(),D:[0,1,2,3].map(()=>new T.Matrix4()),F:[new T.Matrix4(),new T.Matrix4()],os:[],fixes:[],armes:[],pts:[[],[],[],[]]})),ext={tete:new Float32Array(NR),buste:new Float32Array(NR),cheveu:new Float32Array(NR)},segs=[],crin=p.crin,S={p,D,G:D.map(o=>o.G),muets:[],vifs:[],h:p.h}
  const cadre=o=>{for(let q=o;q;q=q.parent)if(q===p.head||q===p.face)return q;return null},invs=new Map(),relatif=o=>{const c=cadre(o);if(!c)return new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);let i=invs.get(c);if(!i)invs.set(c,i=new T.Matrix4().makeTranslation(0,TETE,0).multiply(c.matrixWorld.clone().invert()));return new T.Matrix4().multiplyMatrices(i,o.matrixWorld)}
  if(crin&&!crin.a.pres&&typeof pasCrin9==='function')yield* pasCrin9(p,true)
  const visiter=(o,arme)=>{if(o===p.head||o===p.cape||o===p.eyes)return;if(o===p.sword||o===p.shield)arme=o;const cheveu=crin&&o===crin.mesh;if(!o.visible&&o!==p.face&&!cheveu)return
   if(o.isMesh&&(o.layers.mask&1)&&!o.layers.muet&&o.material.visible!==false){let g=o.geometry;if(cheveu)g=crin.film||crin.pres||crin.loin;if(g?.attributes?.position?.count>3)L.push([o,g,arme]);if(cheveu){if(g?.voile&&crin.voile)L.push([crin.voile,g.voile,null]);return}}
   for(const q of o.children)visiter(q,arme)}
  visiter(p.root,null)
  const noeud=(k,os,nu)=>{const L9=os.map((b,i)=>{const [g]=nu?rangNu(i):porteur(qui,b),q={matrixWorld:new T.Matrix4()};D[k].os.push([q,b,g]);return q});return L9}
  for(const [m,g,arme] of L){S.muets.push(m)
   if(arme){const c=p.hands.findIndex(o=>{for(let q=arme;q;q=q.parent)if(q===o.hand)return true;return false}),k=c<0?(relatif(m).elements[12]>=0?1:0):c,x=new T.Mesh(g,m.material);x.matrixAutoUpdate=false;x.castShadow=m.castShadow;x.receiveShadow=m.receiveShadow;x.frustumCulled=false;x.userData.quoi='arme';x.userData.garde=true;D[k].G.add(x);D[k].armes.push({x,m,ecu:arme===p.shield});continue}
   const s=m.isSkinnedMesh,visage=!s&&porteur(qui,m)[0]===1;let P,mort=null,cote=null,G9=null,rel=null,os=null;const n=g.attributes.position.count
   if(s){rel=m.skeleton.bones.map((b,i)=>{const [q,c]=nu29(p,m)?rangNu(i):porteur(qui,b);return {g:q,c,M:relatif(b)}});({P,mort,cote,G:G9,os}=O.figer(m,rel))}else{const e=relatif(m).elements,A=g.attributes.position;P=new Float32Array(n*3);for(let i=0;i<n;i++){const x=A.getX(i),y=A.getY(i),z=A.getZ(i);P[i*3]=e[0]*x+e[4]*y+e[8]*z+e[12];P[i*3+1]=e[1]*x+e[5]*y+e[9]*z+e[13];P[i*3+2]=e[2]*x+e[6]*y+e[10]*z+e[14]}}
   const [gm,cm]=s?[0,0]:porteur(qui,m),Q=new Float32Array(n);for(let i=0;i<n;i++){const c=cote?cote[i]:cm;Q[i]=c?c*.5:P[i*3]}
   const q=O.trancher(g,Q,mort),paire=[null,null];for(const k of [0,1])if(q.G[k]){let x;if(s){x=new T.SkinnedMesh(q.G[k],m.material);x.bindMode='detached';x.bind(new T.Skeleton(noeud(k,m.skeleton.bones,nu29(p,m)),m.skeleton.boneInverses),m.bindMatrix);}else{x=new T.Mesh(q.G[k],m.material);x.matrixAutoUpdate=false;D[k].fixes.push([x,m,gm]);if(crin&&(m===crin.mesh||m===crin.voile)){(D[k].poils??=[]).push(x);x.userData.poil=true}}
     paire[k]=x;x.castShadow=m.castShadow;x.receiveShadow=m.receiveShadow;x.renderOrder=m.renderOrder;x.frustumCulled=false;x.userData.quoi=m.name||(visage?'visage':'piece');x.userData.accessoire=!s&&!visage&&porteur(qui,m)[0]===0&&!!m.material.isMeshLambertMaterial;D[k].G.add(x)
     if(crin&&(m===crin.mesh||m===crin.voile)){const I9=q.G[k].index.array,J9=[],pr=i=>{const X=(c)=>i<n?P[i*3+c]:P[q.plus[i-n][0]*3+c];return X(1)<.96&&X(2)>.10};for(let i=0;i<I9.length;i+=3)if(!(pr(I9[i])&&pr(I9[i+1])&&pr(I9[i+2])))J9.push(I9[i],I9[i+1],I9[i+2]);q.G[k].setIndex(new T.BufferAttribute(new I9.constructor(J9),1))}
     if(m===p.fig?.peau)(S.peaux??=[]).push([q.G[k],P,q.plus,n]);
     if(crin&&m===crin.mesh){const y=new T.Mesh(q.G[k],envers9(p));y.matrixAutoUpdate=false;y.frustumCulled=false;y.userData.garde=true;y.userData.quoi='revers';D[k].fixes.push([y,m,gm]);D[k].poils.push(y);y.userData.poil=true;D[k].G.add(y)}}
   if(!s&&g.attributes.position.usage===T.DynamicDrawUsage)S.vifs.push({m,g,q,v:g.attributes.position.version,paire,e:relatif(m).elements.slice()})
   {const poil=crin&&(m===crin.mesh||m===crin.voile);if(m!==p.fig?.vif&&m!==crin?.voile){const N=n,X=(i,c)=>{if(i<N)return P[i*3+c];const [a9,b9,u]=q.plus[i-N];return P[a9*3+c]+(P[b9*3+c]-P[a9*3+c])*u};if(!poil&&(!visage||m===p.fig?.peau)&&(s||visage||!m.material.isMeshLambertMaterial))for(let i=0;i<q.S.length;i+=2)segs.push([visage?1:0,-X(q.S[i],2),X(q.S[i],1),-X(q.S[i+1],2),X(q.S[i+1],1)]);for(let i=0;i<q.S.length;i+=2)for(const w of [0,.25,.5,.75,1]){const y=mix(X(q.S[i],1),X(q.S[i+1],1),w),z=mix(X(q.S[i],2),X(q.S[i+1],2),w),t9=visage||y>.80,R9=poil?ext.cheveu:t9?ext.tete:ext.buste,c=t9||poil?centres.tete:centres.buste;if(!t9&&!poil&&(y>.52&&abs(z)>.27))continue;const j=cran(z,y,c);R9[j]=max(R9[j],hypot(-z-c[0],y-c[1]))}}}
   {const pas9=max(1,Math.floor(n/520));for(let i=0;i<n;i+=pas9){if(mort?.[i])continue;const k=Q[i]>=0?1:0,gr=s?G9[i]:gm,b=s?m.skeleton.bones[os[i]]:m;v1.fromBufferAttribute(g.attributes.position,i);if(s)v1.applyMatrix4(m.bindMatrix).applyMatrix4(m.skeleton.boneInverses[os[i]]);D[k].pts[gr].push([b,v1.x,v1.y,v1.z])}}
   yield}
  const T8=O.modele.peau,lisser=(R9,n)=>{for(let t9=0;t9<n;t9++){const M9=R9.map((q,i)=>[R9[(i+NR-2)%NR],R9[(i+NR-1)%NR],q,R9[(i+1)%NR],R9[(i+2)%NR]].sort((a9,b9)=>a9-b9)[2]);R9=M9.map((q,i)=>(M9[(i+NR-1)%NR]+2*q+M9[(i+1)%NR])/4)}return R9}
  for(let i=0;i<NR;i++){const w=(i+.5)/NR*tau,s9=sin(w);let a9=ext.tete[i]||T8.tete[i];if(s9<-.2)a9=min(a9,.455/-s9);ext.tete[i]=a9;let b9=ext.buste[i]||T8.buste[i];b9=max(b9,min(T8.buste[i],b9+.02));if(s9<-.05)b9=min(b9,.385/-s9);if(s9>.4)b9=min(b9,.375/s9);ext.buste[i]=min(b9,.47)}
  ext.tete=lisser(ext.tete,1);ext.buste=lisser(ext.buste,7);const forme=(R9,c)=>Array.from(R9,(r9,i)=>{const w=(i+.5)/NR*tau;return [c[0]+r9*cos(w),c[1]+r9*sin(w)]})
  const tolle=p.outfit==='armure'&&(!p.corps||p.corps.fer.torse>0),bas=forme(ext.buste,centres.buste).map(([x,y])=>[x,min(y,.60)]),C=S.C=yield* dedans.contour([forme(T8.tete,centres.tete),bas]);yield;ext.visage=ext.tete.slice();for(let i=0;i<NR;i++)ext.tete[i]=max(ext.tete[i],ext.cheveu[i])
  const fer9=p.cloak?.userData?.palette?.[0],bord=yield* dedans.bordure(C,{segs,peau:p.skinMat.color,metal:tolle&&fer9?new T.Color(fer9.x,fer9.y,fer9.z):p.outfit==='armure'||!p.outfit?p.skinMat.color:new T.Color(0x7a4a2c)});C.jeter=[bord];yield
  for(const k of [0,1]){const d=k?-1:1,mis=(x,q)=>{x.matrixAutoUpdate=false;x.frustumCulled=false;x.castShadow=q==='bord';x.receiveShadow=true;x.userData.quoi=q;x.userData.garde=true;D[k].G.add(x);return x},g=yield* dedans.tailler(C,k?0:1,k);C.jeter.push(g);D[k].dedans=mis(new T.Mesh(g,dedans.matieres[k]),'creux');D[k].bord=mis(new T.Mesh(bord,dedans.matieresBord[k]),'bord');if(bord.userData.court)ombreCourte(D[k].bord,bord.userData.court);D[k].miroir=new T.Matrix4().set(0,0,d,0, 0,1,0,0, -1,0,0,0, 0,0,0,1);yield}
  for(const [gr,nom] of [[1,'tete'],[0,'buste']]){const P9=[],Q9=[],I9=[],c=centres[nom];for(let i=0;i<=NR;i++){const j=i%NR,w=(j+.5)/NR*tau,z=(ext[nom][j]||.02)+.010,y=c[1]+z*sin(w);for(const x of [-1,1]){P9.push(x*.012,y,-(c[0]+z*cos(w)));Q9.push(x,(1.62-y)/1.85)}}for(let i=0;i<NR;i++){const w=(i+.5)/NR*tau,r=ext[nom][i],y=c[1]+r*sin(w),z=r*cos(w);if(nom==='tete'?y<.665&&abs(z)<.30:y>.56)continue;const a9=i*2;I9.push(a9,a9+1,a9+2,a9+1,a9+3,a9+2)}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P9,3));g.setAttribute('uv',new T.Float32BufferAttribute(Q9,2));g.setIndex(I9);const x=new T.Mesh(g,O.matiereTrait);x.matrixAutoUpdate=false;x.frustumCulled=false;x.renderOrder=8;x.userData.quoi='trait';x.userData.cadre=gr;D[0].G.add(x)}
  for(const [g,P,plus,n] of S.peaux||[]){const I9=g.index.array,J9=[],D9=i=>{const [a,b,u]=i<n?[i,i,0]:plus[i-n],X=c=>P[a*3+c]+(P[b*3+c]-P[a*3+c])*u,d=C.d(-X(2),X(1));return d>.045&&abs(X(0))<.29*Math.sqrt(max(0,1-(1-min(1,d/.30))**2))};const X9=(i,c)=>{const [a,b,u]=i<n?[i,i,0]:plus[i-n];return P[a*3+c]+(P[b*3+c]-P[a*3+c])*u};for(let i=0;i<I9.length;i+=3){const [a,b,e]=[I9[i],I9[i+1],I9[i+2]];if(D9(a)&&D9(b)&&D9(e)){
     const ux=X9(b,0)-X9(a,0),uy=X9(b,1)-X9(a,1),uz=X9(b,2)-X9(a,2),vx=X9(e,0)-X9(a,0),vy=X9(e,1)-X9(a,1),vz=X9(e,2)-X9(a,2),nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=hypot(nx,ny,nz)||1;if(-nx/l*(X9(a,0)>0?1:-1)>-nz/l-.12)continue}J9.push(a,b,e)}g.setIndex(new T.BufferAttribute(new I9.constructor(J9),1))}S.peaux=null
  S.ext=ext;yield* nouer(S);return S}
 O.batirTout=p=>{const k=O.batir(p);let r;while(!(r=k.next()).done);return r.value}
 const NB=2,NA=72,TB=14,NF=26,NFA=64,TF=10,NT=14,liens=O.liens={m:null},rose=new T.Color(0xe88f88),rose2=new T.Color(0xc05a58),rouge9=new T.Color(0x9c0a17),chair9=new T.Color(0xd9787f),c9a=new T.Color()
 {const n=NB*NA*(TB+1)+NF*NFA*(TF+1),g=new T.BufferGeometry(),I=[];for(const [k,nom,w] of [['P','position',3],['N','normal',3],['C','color',3],['R','ray',1]]){const q=liens[k]=new T.BufferAttribute(new Float32Array(n*w),w);q.setUsage(T.DynamicDrawUsage);g.setAttribute(nom,q)}
  let b=0;for(const [m,a,t9] of [[NB,NA,TB],[NF,NFA,TF]])for(let i=0;i<m;i++){for(let j=0;j<a-1;j++)for(let k=0;k<t9;k++){const o=b+j*(t9+1)+k;I.push(o,o+t9+1,o+1,o+1,o+t9+1,o+t9+2)}b+=a*(t9+1)}g.setIndex(I)
  const m=new T.MeshPhongMaterial({vertexColors:true,specular:0xffe9e4,shininess:70}),uEcran=liens.ecran={value:900};m.customProgramCacheKey=()=>'liens29'
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uEcran29:uEcran,uAmb29:dedans.commun.uAmb});s.vertexShader='attribute float ray;uniform float uEcran29;varying float vPx29;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n {float w9=max(.05,-(modelViewMatrix*vec4(position,1.)).z),p9=uEcran29*projectionMatrix[1][1]*.5/w9,r9=max(ray,step(1e-5,ray)*1.25/p9);transformed+=normal*(r9-ray);vPx29=r9*p9;}')
   s.fragmentShader='varying float vPx29;uniform vec3 uAmb29;\n'+s.fragmentShader.replace('#include <lights_phong_fragment>','#include <lights_phong_fragment>\n {float v9=1.6/max(.6,vPx29*vPx29);material.specularShininess=1./(1./shininess+v9);}').replace('#include <opaque_fragment>','{float nv=clamp(dot(normalize(vViewPosition),normal),0.,1.),b9=pow(1.-nv,2.2);outgoingLight=mix(outgoingLight,diffuseColor.rgb*uAmb29+reflectedLight.directSpecular,.38);outgoingLight+=diffuseColor.rgb*vec3(1.15,.30,.28)*b9*.40;}\n#include <opaque_fragment>')}
  liens.m=new T.Mesh(g,m);liens.m.frustumCulled=false;liens.m.castShadow=true;liens.m.receiveShadow=true;liens.m.visible=false;liens.m.name='liens29';ombreCourte(liens.m,null,[0,NB*(NA-1)*TB*6]);world.add(liens.m)}
 const tuyau=(L,b,t9,teinte)=>{const m=L.length,P9=liens.P.array,N9=liens.N.array,C9=liens.C.array,R9=liens.R.array;v3.set(.13,1,.07);for(let j=0;j<m;j++){const a=L[max(0,j-1)],c=L[min(m-1,j+1)],o0=L[j];v1.set(c[0]-a[0],c[1]-a[1],c[2]-a[2]);if(v1.lengthSq()<1e-12)v1.set(1,0,0);v1.normalize();v2.crossVectors(v1,v3);if(v2.lengthSq()<1e-6)v2.set(0,0,1);v2.normalize();v3.crossVectors(v2,v1).normalize();const r=o0[3],pr=(c[3]-a[3])/(hypot(c[0]-a[0],c[1]-a[1],c[2]-a[2])||1),l=1/hypot(1,pr);teinte(j/(m-1),c9a,j)
   for(let k=0;k<=t9;k++){const h=k/t9*tau,u=cos(h),w=sin(h),i=b+j*(t9+1)+k,o=i*3,nx=v2.x*u+v3.x*w,ny=v2.y*u+v3.y*w,nz=v2.z*u+v3.z*w;P9[o]=o0[0]+nx*r;P9[o+1]=o0[1]+ny*r;P9[o+2]=o0[2]+nz*r;N9[o]=(nx-v1.x*pr)*l;N9[o+1]=(ny-v1.y*pr)*l;N9[o+2]=(nz-v1.z*pr)*l;C9[o]=c9a.r;C9[o+1]=c9a.g;C9[o+2]=c9a.b;R9[i]=r}}}
 const lieu=(S,k,X,Y,Z,o=v1)=>{const w=ease(clamp((Y-.60)/.26)),D=S.D[k];o.set((k?-1:1)*Z,Y,-X);if(w<=0)return o.applyMatrix4(D.F[0]);if(w>=1)return o.applyMatrix4(D.F[1]);v8.copy(o).applyMatrix4(D.F[1]);return o.applyMatrix4(D.F[0]).lerp(v8,w)}
 O.lieu=lieu
 const nouer=function*(S){const C=S.C,de=(i,k)=>{const x=sin(i*127.1+k*311.7)*43758.5;return x-Math.floor(x)},pose=(X,Y,k,f)=>[X,Y,dedans.chair(C,X,Y,k)-f,...dedans.quel(C,X,Y,k)],TOURS=Array.from({length:8},(_,i)=>[cos(i*PI/4)*.034,sin(i*PI/4)*.034])
  const dans=(X,Y,m=.075)=>C.d(X,Y)>m&&[0,1].every(k=>{const z=dedans.chair(C,X,Y,k);return z>dedans.paroi(C,X,Y)+.05&&TOURS.every(([a,b])=>dedans.chair(C,X+a,Y+b,k)>z-.034)})
  const fil9=i=>{const tete=i<NT;let X=0,Y=0,U=0,W=0,n=0;do{X=tete?mix(-.24,.20,de(i,1+n*9)):mix(-.18,.20,de(i,1+n*9));Y=tete?mix(.93,1.33,((i+.5)/NT*.8+.2*de(i,2+n*9))):mix(.05,.60,((i-NT+.5)/(NF-NT)*.8+.2*de(i,2+n*9)));n++}while(!dans(X,Y)&&n<90);n=0
   do{const e=de(i,3)<.4?.15:.05;U=X+(de(i,4+n*7)-.5)*2*e;W=Y+(de(i,5+n*7)-.5)*2*e;n++}while(!dans(U,W)&&n<90);if(!dans(U,W)){U=X;W=Y}
   const gros=i%4===0,ra=gros?.036+.012*de(i,6):.017+.014*de(i,6);return {a:pose(X,Y,0,.050),b:pose(U,W,1,.050),r:gros?.0105+.004*de(i,7):.0034+.0044*de(i,7)**1.5,ra,rb:ra*mix(.75,1.2,de(i,13)),perle:de(i,8)<.62?[mix(.30,.70,de(i,9)),.007+.010*de(i,10)]:null,creux:.10+.20*de(i,11),biais:(de(i,12)-.5)*.22,tete}};S.fils=[];for(let i=0;i<NF;i++){S.fils.push(fil9(i));if(i%3===2)yield}
  S.boyaux=[[.06,.10],[-.05,.27]].map(([X,Y],i)=>({a:pose(X,Y,0,.03),b:pose(X+(i?.06:-.05),Y+(i?-.06:.05),1,.03),creux:i?.30:.55,onde:i?.10:.16,biais:i?-.10:.16}))}
 const ancre=(S,k,a,dz,O9)=>{const q=S.mou?.[k]?.find(m=>m.i===a[3]),w=a[4]||0;return lieu(S,k,a[0]+(q?q.o[0]*w:0),a[1]+(q?q.o[1]*w:0),a[2]+(q?q.o[2]*w:0)+dz).toArray(O9)}
 const relier=(S,v)=>{if(v>2.6&&S.noue29&&S.serre===undefined)return;S.noue29=v>2.6;liens.ecran.value=R.domElement.height;const L=[],A9=[0,0,0],B9=[0,0,0],Z9=S.sol9.elements,tendu=ease(clamp(v/.9)),na=[0,0,0],nb=[0,0,0],tour=v<.045||v>.30&&v<2.6||S.serre!==undefined?(S.tour29=(S.tour29||0)+1)&1:-1;let i9=0
  const courbe=(o,n,g9)=>{ancre(S,0,o.a,0,A9);ancre(S,1,o.b,0,B9);ancre(S,0,o.a,.1,na);ancre(S,1,o.b,.1,nb);const D9=hypot(B9[0]-A9[0],B9[1]-A9[1],B9[2]-A9[2]),h=D9*3.4;L.length=0
   for(let j=0;j<n;j++){let u=j/(n-1);if(!o.onde)u-=.125*sin(tau*u);if(g9!==undefined){const x=u-g9,w=x<0?g9:1-g9,y=abs(x)/w;u=g9+(x<0?-1:1)*w*mix(y*y*y,y,.22)}const v9=1-u,c0=v9*v9*v9,c1=3*v9*v9*u,c2=3*v9*u*u,c3=u*u*u,p=4*u*v9,w=o.biais*D9*p*(1+.4*sin(u*7)),q=[0,1,2].map(c=>c0*A9[c]+c1*(A9[c]+(na[c]-A9[c])*h)+c2*(B9[c]+(nb[c]-B9[c])*h)+c3*B9[c]);if(o.onde){const k=sin(PI*u)*o.onde*tendu*sin(u*13.5+o.biais*9);q[0]+=Z9[8]*k;q[2]+=Z9[10]*k}q[0]+=Z9[8]*w;q[2]+=Z9[10]*w;q[1]=max(level(q[0],q[2])+(o.onde?.036:.02),q[1]-o.creux*D9*p*(.55+.45*tendu));L.push([q[0],q[1],q[2],u,u])}return D9}
  let b=0;for(const o of S.boyaux){if(tour>=0&&(i9++&1)!==tour){b+=NA*(TB+1);continue}const D9=courbe(o,NA);for(let j=0;j<NA;j++){const u=j/(NA-1);L[j][3]=D9<.04?0:.031+.0062*abs(sin(j*.62))+.012*abs(2*u-1)**5}tuyau(L,b,TB,(u,c)=>{const k=abs(sin(u*(NA-1)*.62));c.copy(rose2).lerp(rose,clamp(.15+k*1.1))});b+=NA*(TB+1)}
  for(const f of S.fils){if(tour>=0&&(i9++&1)!==tour){b+=NFA*(TF+1);continue}const p9=f.perle,D9=courbe(f,NFA,p9?.[0]),fin=clamp(1.22-D9*.62,.5,1),l0=min(.070,D9*.22);for(let j=0;j<NFA;j++){const u=L[j][3];if(D9<.12){L[j][3]=0;continue}const ea=Math.exp(-((max(0,u*D9-.040)/l0)**1.3)),eb=Math.exp(-((max(0,(1-u)*D9-.040)/l0)**1.3));let q=f.r*fin+(f.ra-f.r)*ea+(f.rb-f.r)*eb;{const e=min(u,1-u)*D9,b9=min(.040,(u<.5?f.ra:f.rb)*.95);q*=1+.45*Math.exp(-(((e-.048)/.017)**2));if(e<b9)q*=Math.sqrt(max(.0004,1-(1-e/b9)**2))}if(p9){const x=(u-p9[0])*D9/(p9[1]*1.35);if(abs(x)<1)q=max(q,mix(q,p9[1]*Math.sqrt(1-x*x),tendu*ease(clamp((1-abs(x))*3))))}L[j][3]=q}
   const V9=L.map(q=>q[4]);tuyau(L,b,TF,(_,c,j)=>{const u=V9[j],e=min(u,1-u)*D9,k=clamp((e-.055)/(f.tete?.13:.10));c.copy(chair9).lerp(rouge9,ease(k))});b+=NFA*(TF+1)}
  for(const k of ['P','N','C','R'])liens[k].needsUpdate=true}
 const J9=44,W9=1.76,JB=60,B0=-1.2,PB=.05
 O.suivre=()=>{const S=O.S;if(!S)return;const p=S.p,b9=!!S.W0;if(!b9){p.root.updateMatrixWorld(true);calerNu(p);S.W=[p.body.matrixWorld,m3.makeTranslation(0,-TETE,0).premultiply(p.face.matrixWorld)]}const [W0,W1]=S.W0?[S.W0,S.W1]:S.W;if(!S.ouvre)serrer(S,W0)
  for(const k of [0,1]){const o=S.D[k];o.F[0].multiplyMatrices(o.D[0],W0);o.F[1].multiplyMatrices(o.D[1],W1);for(const q of o.os)q[0].matrixWorld.multiplyMatrices(o.D[q[2]],q[3]||q[1].matrixWorld)
   const mettre=(x,A,B)=>{x.matrix.multiplyMatrices(A,B);x.matrixWorldNeedsUpdate=true};for(const q of o.fixes){const c9=S.cheveu;if(c9!==undefined&&q[0].userData.poil){q[0].visible=c9>0;if(c9<1){m1.copy(q[3]||q[1].matrixWorld).multiply(m2.makeScale(mix(.72,1,c9),mix(.80,1,c9),mix(.72,1,c9)));mettre(q[0],o.D[q[2]],m1);continue}}mettre(q[0],o.D[q[2]],q[3]||q[1].matrixWorld)}for(const q of o.armes)if(q.libre===undefined)mettre(q.x,o.D[2],q.base||q.m.matrixWorld)
   for(const x of o.G.children)if(x.userData.cadre!==undefined){x.matrix.copy(o.F[x.userData.cadre]);x.matrixWorldNeedsUpdate=true}mettre(o.dedans,o.F[0],o.miroir);mettre(o.bord,o.F[0],o.miroir)
   for(const m of [dedans.matieres[k],dedans.matieresBord[k]])m.userData.u.uTete.value.copy(o.miroir).invert().multiply(m1.copy(o.F[0]).invert()).multiply(o.F[1]).multiply(o.miroir)}
  for(const o of S.vifs){if(o.m.geometry!==o.g){const g=o.m.geometry,A9=g.attributes.position,n9=A9?.count||0,Q=new Float32Array(n9),e=o.e;if(n9<4)continue;for(let i=0;i<n9;i++)Q[i]=e[0]*A9.getX(i)+e[4]*A9.getY(i)+e[8]*A9.getZ(i)+e[12];const q=O.trancher(g,Q,null);for(const k of [0,1])if(o.paire[k]){const vieux=o.paire[k].geometry;o.paire[k].visible=!!q.G[k];if(q.G[k])o.paire[k].geometry=q.G[k];vieux.dispose()}o.g=g;o.q=q;o.v=A9.version;continue}
   const A=o.g.attributes;if(A.position.version===o.v)continue;o.v=A.position.version;for(const nom of ['position','normal']){const a=A[nom].array,T9=o.q.T9[nom],B=T9.array,n=o.q.n;B.set(a.subarray(0,n*3));o.q.plus.forEach(([i,j,u],e)=>{for(let c=0;c<3;c++)B[(n+e)*3+c]=a[i*3+c]+(a[j*3+c]-a[i*3+c])*u});T9.needsUpdate=true}}}
 const serrer=(S,W)=>{const E=W.elements;for(const k of [0,1]){const s=(k?1:-1)*S.fente,v=k?-(S.glisse||0):0;for(const M of S.D[k].D)M.makeTranslation(E[0]*s+E[4]*v,E[1]*s+E[5]*v,E[2]*s+E[6]*v)}}
 O.poser=S=>{if(O.S)O.finir();O.S=S;Object.assign(S,{an:[[0,0],[0,0]],va:[[0,0],[0,0]],ecart:0,fente:.0022,t:0,lent:1,ouvre:false,choc:[0,0],W0:null,calques:S.muets.map(m=>[m,m.layers])});for(const [m] of S.calques)m.layers=muet;for(const g of S.G){g.matrixAutoUpdate=false;world.add(g)}liens.m.visible=false;uGelee.value=uCoeur.value=uSang.value=0;O.suivre();return S}
 const rang9=(A,n,k)=>{let g=0,d=n-1;while(g<d){const x=A[k];let i=g,j=d;do{while(A[i]<x)i++;while(x<A[j])j--;if(i<=j){const w=A[i];A[i]=A[j];A[j]=w;i++;j--}}while(i<=j);if(j<k)g=i;if(k<i)d=j}return A[k]};O.rang9=rang9
 let L9=new Float32Array(1024);const bas9=(P,c,n,k)=>{const l=P.length;if(!l)return 0;if(L9.length<l)L9=new Float32Array(l*2);for(let i=0;i<l;i++){const q=P[i];L9[i]=q[1]*c-q[0]*n}return rang9(L9,l,Math.floor(l*k))}
 O.coucher=S=>{const p=S.p;p.root.updateMatrixWorld(true);calerNu(p);S.W0=p.body.matrixWorld.clone();S.W1=new T.Matrix4().makeTranslation(0,-TETE,0).premultiply(p.face.matrixWorld);const E=S.W0.elements,h=atan2(E[4],E[6]);S.h9=h;S.sol9=new T.Matrix4().makeRotationY(h).setPosition(E[12],p.floor,E[14]);S.loc9=S.sol9.clone().invert()
  {const m=p.cape.children.find(x=>x.isMesh&&x.visible&&x.geometry.index?.count>600);if(m&&p.cape.visible){const g=m.geometry,A=g.attributes.position,M=new T.Matrix4().multiplyMatrices(S.loc9,m.matrixWorld),Q=new Float32Array(A.count);for(let i=0;i<A.count;i++)Q[i]=v1.fromBufferAttribute(A,i).applyMatrix4(M).x;const q=O.trancher(g,Q,null);S.calques.push([m,m.layers]);m.layers=muet;S.pans=[0,1].map(k=>{if(!q.G[k])return null;const x=new T.Mesh(q.G[k],m.material);x.matrixAutoUpdate=false;x.frustumCulled=false;x.receiveShadow=true;x.userData.quoi='pan';S.D[k].G.add(x);x.matrix.copy(m.matrixWorld);x.matrixWorldNeedsUpdate=true;return {x,M:m.matrixWorld.clone()}})}}
  for(const k of [0,1]){const o=S.D[k],sx=k?1:-1;for(const q of o.os)q[3]=q[1].matrixWorld.clone();for(const q of o.fixes)q[3]=q[1].matrixWorld.clone();for(const q of o.armes)q.base=q.m.matrixWorld.clone()
   const pts=o.pts.map(L=>L.map(([b,x,y,z])=>{v1.set(x,y,z).applyMatrix4(b.matrixWorld).applyMatrix4(S.loc9);return [sx*v1.x,v1.y]}))
   o.T=[0,1].map(g=>{const H=new Float32Array(J9+1),X=new Float32Array(J9+1);for(let j=0;j<=J9;j++){const w=j/J9*W9,c=cos(w),n=sin(w);H[j]=bas9(pts[g],c,n,.05)}const H0=H[0];for(let j=1;j<=J9;j++)X[j]=X[j-1]+(H0-(H[j]+H[j-1])/2)*W9/J9;for(let j=0;j<=J9;j++){const w=j/J9*W9;H[j]=-(H[j]-H0)-H0*ease(clamp(w/.35))}return {H,X}})
   o.L=[null,null,...[2,3].map(g=>{const S0=(g===2?v1.setFromMatrixPosition(p.hands[k].shoulder.matrixWorld):v1.set(sx*.222,.036,0).applyMatrix4(S.W0)).clone().applyMatrix4(S.loc9),B=new Float32Array(JB+1),N9=pts[g].map(([x,y])=>[x-sx*S0.x,y-S0.y]);for(let j=0;j<=JB;j++){const w=B0+j*PB,c=cos(w),n=sin(w);B[j]=bas9(N9,c,n,.02)}return {S0,B,vide:!N9.length}})];o.A=[new T.Matrix4(),new T.Matrix4()]}}
 const lire9=(A,w,p9,w0=0)=>{const j=clamp((w-w0)/p9,0,A.length-1.001),i=Math.floor(j);return A[i]+(A[i+1]-A[i])*(j-i)}
 const placer=S=>{const o9=S.ouvert||0;for(const k of [0,1]){const o=S.D[k],sx=k?1:-1,cap=sx*CAP9[k]*o9,e9=sx*LOIN9*o9;for(const g of [0,1]){const w=S.an[g][k],A=o.A[g].makeRotationY(cap).multiply(m2.makeRotationZ(-sx*w)),x9=sx*(lire9(o.T[g].X,w,W9/J9)*.45+S.fente);A.elements[12]=e9+x9*cos(cap);A.elements[13]=lire9(o.T[g].H,w,W9/J9);A.elements[14]=-x9*sin(cap);o.D[g].multiplyMatrices(S.sol9,A).multiply(S.loc9)}
   {const q=S.pans?.[k];if(q){m1.makeRotationY(cap*.8);m1.elements[12]=e9*1.7;q.x.matrix.multiplyMatrices(S.sol9,m1).multiply(S.loc9).multiply(q.M);q.x.matrixWorldNeedsUpdate=true}}
   for(const g of [2,3]){const q=o.L[g],w=S.an[0][k],tour=cap*(g===3?.35:1)+(g===2?sx*O.bras9*o9:0);v1.copy(q.S0).applyMatrix4(o.A[0]);let b=g===3?w*.55:w*.8;if(!q.vide)while(b>-.9&&v1.y+lire9(q.B,b,PB,B0)<.004)b-=.02;q.b=b;m1.makeRotationY(tour).multiply(m2.makeRotationZ(-sx*b));m1.setPosition(v1);m1.multiply(m2.makeTranslation(-q.S0.x,-q.S0.y,-q.S0.z));o.D[g].multiplyMatrices(S.sol9,m1).multiply(S.loc9)}}}
 O.bras9=-.30;O.centres=centres;O.TETE=TETE
 O.refermer=(S,k)=>{S.serre=k}
 const FIN9=O.roule=[[.20,.15],[.35,.28]],CAP9=O.cap=[.23,.255],LOIN9=O.loin=.105
 O.avancer=(d,{u,tOuvre=3,tTombe=.95,couche=false,lent=1,chaud=1,trait=null,des=0}={})=>{const S=O.S;if(!S)return;S.t+=d;S.lent=lent;{const x=clamp((u-tTombe+.34)/.13),y=clamp((u-tTombe-.35)/.5);S.glisse=.036*(x*x*(3-2*x)+.25*sin(PI*x))*(1-ease(y))}dedans.commun.uMouille.value=ease(clamp((u-tOuvre)/1.2))
  if(couche&&!S.W0)O.coucher(S)
  if(u>=tOuvre&&S.W0&&!S.ouvre){S.ouvre=true;S.u0=u;dedans.eveiller(S);liens.P.array.fill(0);liens.m.visible=true;O.touche?.(S,'ouvre')}
  uLong.value=trait===null?mix(-.05,1.25,ease(clamp((u-.16)/.85))):mix(-.05,1.25,trait);uTrait.value=trait===null?chaud*(u<.14?0:1)*Math.exp(-max(0,u-tTombe)*1.7):trait<=0?0:trait<1?.8*chaud:uTrait.value*Math.exp(-d*5);uSang.value=ease(clamp(des?(u-des-.05)/.22:(u-.55)/.8))*(S.ouvre?clamp(1-(u-S.u0)*3):1);dedans.remuer(S,d,S.ouvre?u-S.u0:0)
  if(S.W0)for(const k of [0,1])for(const q of S.D[k].armes)if(q.ecu){if(!q.libre){q.libre=0;q.de=[V(),new T.Quaternion(),V()];m1.multiplyMatrices(S.loc9,q.base).decompose(...q.de)}q.libre+=d;const x=q.libre,e=ease(clamp(x/.62)),s=k?1:-1,w=.34*Math.exp(-max(0,x-.40)*3.4)*clamp(x*3),f9=x*15+x*x*5;v1.copy(q.de[0]).lerp(v2.set(s*(1.70+(S.large||0)),.118+.46*w,.20-(S.large||0)*1.1),e);v1.y+=.22*sin(PI*clamp(x/.5))*(1-e);q1.copy(q.de[1]).slerp(q2.setFromEuler(new T.Euler(PI/2+w*cos(f9),w*sin(f9),s*.6,'XZY')),e);m1.compose(v1,q1,q.de[2]);q.x.matrix.multiplyMatrices(S.sol9,m1);q.x.matrixWorldNeedsUpdate=true}
  if(des&&!S.bords9){const vu=u>=des+.32;for(const o of S.D)if(o.bord)o.bord.visible=vu;S.bords9=vu}
  if(!S.ouvre)S.fente=des&&u<des+.36?-.0012:mix(des?.0034:.0022,.0075,ease(clamp((u-des-(des?.36:.3))/1.6)))
  else if(S.serre!==undefined){const f9=1-S.serre;S.ouvert=f9;S.fente=mix(.0012,.0075,max(0,f9));for(const g of [0,1])for(const k of [0,1]){S.an[g][k]=max(0,FIN9[g][k]*f9);S.va[g][k]=0}if(S.serre!==S.serre0){S.serre0=S.serre;placer(S);if(f9>.001)relier(S,u-S.u0);else liens.m.visible=false}}
  else{const v=u-S.u0;S.ouvert=mix(S.ouvert||0,1,1-Math.exp(-d*3.4*ease(clamp(v/.45))));S.ecart=0;for(const g of [0,1])for(const k of [0,1]){const x=v-(g?0:.13)-k*.05,but=FIN9[g][k]*ease(clamp(x/.80));S.va[g][k]+=((but-S.an[g][k])*78-S.va[g][k]*11.5)*d;S.an[g][k]=max(0,S.an[g][k]+S.va[g][k]*d)}
   for(const k of [0,1])if(!S.choc[k]&&S.an[0][k]>FIN9[0][k]*.96){S.choc[k]=1;uGelee.value=max(uGelee.value,.10);O.touche?.(S,'choc',k)}
   uGelee.value*=Math.exp(-d*1.9);placer(S);relier(S,v);}
  }
 const pulse9=(x,c)=>Math.exp(-(((x-c)/.048)**2))
 O.finir=()=>{const S=O.S;if(!S)return;O.S=null;for(const g of S.G){world.remove(g);g.traverse(m=>{if(!m.isMesh)return;m.skeleton?.dispose?.();if(!m.userData.garde)m.geometry.dispose()})}for(const g of S.C?.jeter||[])g.dispose();liens.m.visible=false;for(const [m,l] of S.calques)m.layers=l;O.range?.()}
 listeners.push((name,e)=>{if((name==='round'||name==='town')&&O.S)O.finir();if(name==='tick'&&O.S&&!fatal.S)O.avancer(e.d,{u:O.S.t,tOuvre:-1,couche:true});if(name==='draw'&&O.S)O.suivre()})
}
//@@ coupe-plate.js
'use strict'
const coupePlate={on:true,pret:false,modele:null}
if(!R.software&&typeof dedans==='object'&&dedans.matiere&&typeof tronc10==='object'){
 const Z=coupePlate,D=dedans,NT=192,CY=.30,BORD=.047,Y=tronc10.y,dehors=D.matiere(true),bords=D.matiere(false);Z.matieres=[dehors,bords]
 Z.charger=async()=>{const r=await fetch('section.txt?v=64');if(!r.ok)throw r.status;const s=atob((await r.text()).trim()),o=new Uint8Array(s.length);for(let i=0;i<s.length;i++)o[i]=s.charCodeAt(i);const M=D.lire(new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer()))
  const t9=await new Promise((ok,non)=>new T.TextureLoader().load('section.webp?v=64',ok,undefined,non));t9.colorSpace=T.SRGBColorSpace;t9.anisotropy=4;t9.minFilter=T.LinearMipmapLinearFilter;R.initTexture?.(t9);dehors.map=t9;dehors.needsUpdate=true;M.rayons=enRayons(M.contour.map(([x,y])=>[x,y-CY]));Z.modele=M;Z.pret=true}
 const combler=A=>{const n=A.length;let k0=A.findIndex(x=>x>0);if(k0<0)return A.fill(.36);for(let i=1;i<=n;i++){const k=(k0+i)%n;if(A[k]>0)continue;let a=i-1,b=i;while(!(A[(k0+b)%n]>0))b++;const u=A[(k0+a)%n],v=A[(k0+b)%n];for(let q=i;q<b;q++)A[(k0+q)%n]=mix(u,v,(q-a)/(b-a));i=b}return A}
 const lisser=(A,k)=>{const n=A.length;for(;k>0;k--){const B=A.slice();for(let i=0;i<n;i++)A[i]=(B[(i+n-1)%n]+2*B[i]+B[(i+1)%n])/4}return A}
 const enRayons=(P,ferme=true)=>{const A=new Float32Array(NT),m=P.length;for(let i=0;i<m-(ferme?0:1);i++){const a=P[i],b=P[(i+1)%m];for(let k=0;k<12;k++){const x=mix(a[0],b[0],k/12),y=mix(a[1],b[1],k/12),q=Math.round(atan2(x,y)/tau*NT+NT)%NT;A[q]=max(A[q],hypot(x,y))}}return lisser(combler(A),2)}
 const lireR=(A,a)=>{const u=(a/tau*NT+NT*2)%NT,i=u|0;return mix(A[i%NT],A[(i+1)%NT],u-i)}
 const large=(geos,y0=-.03,y1=.03)=>{const A=new Float32Array(NT);for(const g of geos){const P=g.attributes.position,I=g.index;for(let i=0;i<I.count;i++){const a=I.getX(i),y=P.getY(a);if(y-Y<y0||y-Y>y1)continue;const x=P.getX(a),z=-P.getZ(a),r=hypot(x,z),q=Math.round(atan2(x,z)/tau*NT+NT)%NT;if(r<.60)for(const k of [-1,0,1])A[(q+k+NT)%NT]=max(A[(q+k+NT)%NT],r)}}return lisser(combler(A),2)}
 const taille=(geos,sens)=>{const A=new Float32Array(NT);for(const g of geos){const P=g.attributes.position,I=g.index;for(let i=0;i<I.count;i+=3)for(let c=0;c<3;c++){const a=I.getX(i+c),b=I.getX(i+(c+1)%3);if(abs(P.getY(a)-Y)>.0025||abs(P.getY(b)-Y)>.0025)continue;for(let k=0;k<=6;k++){const x=mix(P.getX(a),P.getX(b),k/6),y=-mix(P.getZ(a),P.getZ(b),k/6),r=hypot(x,y),q=Math.round(atan2(x,y)/tau*NT+NT)%NT;if(r<.62)A[q]=max(A[q],r)}}}return lisser(combler(A),3)}
 const face=(k,A,peau,fer,B)=>{
  const M=Z.modele.moities[k],n=M.P.length/3,P=new Float32Array(n*3),N=new Float32Array(n*3),s=k?-1:1,G=new T.Group(),mettre=(o,g,nom,w,C=Float32Array)=>g.setAttribute(nom,new T.BufferAttribute(o instanceof C?o:new C(o),w))
  for(let i=0;i<n;i++){const x=M.P[i*3],y=M.P[i*3+1]-CY,a=atan2(x,y),r0=hypot(x,y),R0=lireR(Z.modele.rayons,a),R1=lireR(A,a*s),d=(R0-r0),r=r0*clamp((R1-BORD)/(R0-BORD),.5,1.5)*(d<BORD?1:1),z=M.P[i*3+2];P[i*3]=s*r*sin(a);P[i*3+1]=Y+s*z;P[i*3+2]=-r*cos(a);N[i*3]=s*M.N[i*3];N[i*3+1]=s*M.N[i*3+2];N[i*3+2]=-M.N[i*3+1]}
  {const g=new T.BufferGeometry();mettre(P,g,'position',3);mettre(N,g,'normal',3);mettre(M.U,g,'uv',2);mettre(M.G,g,'org',2);g.setIndex(new T.BufferAttribute(M.I,1));g.boundingSphere=new T.Sphere(V(0,Y,0),.7);const m=new T.Mesh(g,dehors);m.receiveShadow=true;G.add(m)}
  {const L=[{o:.014,z:-.066,n:[-1,0],c:null,k:.60,g:.05,pan:1},{o:.006,z:-.030,n:[-1,.05],c:null,k:.80,g:.05,pan:2},...D.profil],K=L.length,m9=NT,P9=[],N9=[],C9=[],L9=[],I9=[],alea9=(i,q)=>{const w=i/m9*tau;return sin(5*w+q*1.7)+.7*sin(11*w+q*2.9+1)+.5*sin(23*w+q*4.1+2)}
   for(let i=0;i<m9;i++){const a=i/m9*tau,R1=A[i];for(let q=0;q<K;q++){const p=L[q],r=(p.pan===1?min(R1,B[i]):p.pan?mix(R1,min(R1,B[i]),.55):R1)-p.o-(q>4?.0009*alea9(i,q>15?3:q>10?2:q>8?1:0):0),c=p.c?p.c[1]:[peau.r,peau.g,peau.b],v=p.k*(p.c?1+.06*sin(i*1.9+q*2.3)+.05*sin(i*4.7+q):p.pan&&fer?.86+.14*sin(i*.98):1);P9.push(r*sin(a),Y+s*p.z,-r*cos(a));N9.push(-sin(a)*p.n[0],s*p.n[1],cos(a)*p.n[0]);C9.push(c[0]*v,c[1]*v,c[2]*v);L9.push(p.g);if(q<K-1){const o=i*K+q,t9=((i+1)%m9)*K+q;s>0?I9.push(o,o+1,t9,o+1,t9+1,t9):I9.push(o,t9,o+1,o+1,t9,t9+1)}}}
   const g=new T.BufferGeometry();mettre(P9,g,'position',3);mettre(N9,g,'normal',3);mettre(C9,g,'color',3);mettre(L9,g,'luit',1);g.setIndex(I9);g.boundingSphere=new T.Sphere(V(0,Y,0),.7);const m=new T.Mesh(g,bords);m.receiveShadow=true;G.add(m)}
  G.name='coupe31';return G}
 const faits=new Map()
 Z.faces=(p,o)=>{if(!Z.on||!Z.pret)return null;const fer=!!o.ceintHaut,cle=(o.ceintHaut||o.haut).uuid,peau=fer?new T.Color(0x4c3426):p.skinMat.color;let F=faits.get(cle);if(!F){const A=taille([o.ceintHaut||o.haut]);F=[0,1].map(k=>face(k,A,peau,fer,large([k?o.ceintHaut||o.haut:o.ceintBas||o.bas],k?.03:-.085,k?.085:-.03)));F.rayons=A;F.large=large([o.ceintHaut||o.haut,o.ceintBas||o.bas]);if(faits.size>4)faits.clear();faits.set(cle,F)}return F}
}
//@@ dents.js
'use strict'
const dents29={on:true,L:[],m:null}
if(!R.software){
 const D=dents29,v1=V(),v2=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),m1=new T.Matrix4(),e9=new T.Euler(),TAILLE=.066
 const CHUTES=[[-.185,.80,.02,.60],[.175,1.02,.10,.66],[-.165,1.27,.16,.72],[.20,.62,.24,.58],[.88,1.40,.06,.70],[-.93,1.28,.14,.74],[.36,1.66,.20,.78]]
 const forme=()=>{const P=[],N=[],C=[],I=[],J=[],c=new T.Color(),blanc=new T.Color(0xfffdf4),collet=new T.Color(0xf0dcae),racine=new T.Color(0xe8cb98),rose=new T.Color(0xb9444c)
  const nappe=(nu,nv,f,teinte)=>{const o=P.length/3;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const p=f(i/nu,j/nv);P.push(...p);const e=1e-3,a=f((i/nu+e)%1,j/nv),b=f(i/nu,min(1,j/nv+e)),d=f(i/nu,max(0,j/nv-e));v1.set(a[0]-p[0],a[1]-p[1],a[2]-p[2]);v2.set(b[0]-d[0],b[1]-d[1],b[2]-d[2]);v1.cross(v2);if(v1.lengthSq()<1e-16)v1.set(0,j<nv/2?-1:1,0);v1.normalize();N.push(-v1.x,-v1.y,-v1.z);teinte(p,c);C.push(c.r,c.g,c.b)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*(nu+1)+i;I.push(a,a+nu+1,a+1,a+1,a+nu+1,a+nu+2)}for(let j=0;j<nv;j+=4)for(let i=0;i<nu;i+=4){const a=o+j*(nu+1)+i,b=a+4,c=o+min(nv,j+4)*(nu+1)+i,d=c+4;J.push(a,c,b,b,c,d)}}
  const pu=(x,k)=>Math.sign(x)*Math.abs(x)**k
  nappe(28,20,(u,v)=>{const a=u*tau,b=(v-.5)*PI,cb=pu(cos(b),.62),sb=pu(sin(b),.7),x=pu(cos(a),.66)*cb*.50,z=pu(sin(a),.66)*cb*.43,h=sb>0?1:0,bos=h*.10*(cos(x*8.6)*-.5+.5)*(cos(z*9.6)*-.5+.5)*smooth9(sb)-h*.075*smooth9(sb);return [x*(1-.10*(sb<0?-sb:0)),sb*.40+bos,z*(1-.10*(sb<0?-sb:0))]},(p,c)=>c.copy(blanc).lerp(collet,clamp((-.18-p[1])/.22)))
  for(const s of [-1,1])nappe(16,14,(u,v)=>{const a=u*tau,t9=v,x=s*(.20+.13*sin(t9*2.2)-.05*t9),y=-.24-.92*t9,z=.03*sin(t9*3)*s,r=.215*(1-t9)**.62+.012;return [x+cos(a)*r*(t9>=1?0:1),y,z+sin(a)*r*1.15*(t9>=1?0:1)]},(p,c)=>c.copy(collet).lerp(racine,clamp((-.3-p[1])/.3)).lerp(rose,clamp((-.72-p[1])/.42)*.85))
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.userData.court=J;return g}
 const smooth9=x=>{const k=clamp(x*1.4);return k*k*(3-2*k)}
 const monter=()=>{const g=forme();{const P=g.attributes.position,N=g.attributes.normal,I=g.index.array;let s=0;for(let i=0;i<I.length;i+=3){const [a,b,c]=[I[i],I[i+1],I[i+2]].map(k=>V().fromBufferAttribute(P,k));s+=b.sub(a).cross(c.sub(a)).dot(V().fromBufferAttribute(N,I[i]))>0?1:-1}if(s<0)for(const L of [I,g.userData.court])for(let i=0;i<L.length;i+=3){const x=L[i+1];L[i+1]=L[i+2];L[i+2]=x}}
  const m=D.m=new T.InstancedMesh(g,new T.MeshPhongMaterial({vertexColors:true,specular:0xffffff,shininess:110,emissive:0x141210}),CHUTES.length);ombreCourte(m,g.userData.court);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;m.visible=false;m.count=0;m.name='dents29';world.add(m)}
 D.jaillir=(de,sol,liste=CHUTES,haut=0)=>{if(!D.on||!gore||!D.m)return;D.L=liste.slice(0,CHUTES.length).map(([x,z,t0,T9],i)=>{const p=V(x,.02,z).applyMatrix4(sol);p.y=level(p.x,p.z)+TAILLE*.42;return {de:de[x>0?1:0].clone(),but:p,t:-t0,T:T9,haut,v:null,q:new T.Quaternion().setFromEuler(e9.set(i*1.7,i*2.3,i)),ax:V(sin(i*3.1),cos(i*1.9),sin(i*5.3)).normalize(),repos:new T.Quaternion().setFromEuler(e9.set(0,i*2.17+.6,PI/2+.10*sin(i*4))).multiply(q1.setFromAxisAngle(v1.set(0,1,0),i*1.3)),pose:false,bond:0}});D.m.visible=true;D.m.count=0}
 D.avancer=d=>{const L=D.L;if(!L.length||!D.m.visible)return;let n=0,vifs=false;for(const o of L){if(!o.pose){vifs=true;o.t+=d;if(o.t<=0)continue;const u=o.t/o.T;if(u<1){const w9=o.haut?1-Math.exp(-u*130):0,k9=u+.085*w9*(1-u);o.p=v1.copy(o.de).lerp(o.but,k9).add(v2.set(0,4.9*o.T*o.T*k9*(1-k9),0)).addScaledVector(o.ax,.055*w9*(1-u)).clone()}else{const w=o.t-o.T,d1=.26,d2=.16,h=w<d1?.085*4*(w/d1)*(1-w/d1):w<d1+d2?.028*4*((w-d1)/d2)*(1-(w-d1)/d2):0,k=ease(clamp(w/(d1+d2)));o.p=o.but.clone();o.p.y+=h;v2.copy(o.but).sub(o.de).setY(0).normalize();o.p.addScaledVector(v2,.055*k);if(w>d1+d2)o.pose=true}
     q1.setFromAxisAngle(o.ax,d*13*(1-clamp((u-.8)/.5)));o.q.premultiply(q1);o.q.slerp(o.repos,u<.85?0:1-Math.exp(-d*16))}
    m1.compose(o.p,o.pose?o.repos:o.q,v2.setScalar(TAILLE));D.m.setMatrixAt(n++,m1)}
  if(vifs||D.m.count!==n){D.m.count=n;D.m.instanceMatrix.needsUpdate=true}}
 D.finir=()=>{D.L=[];if(D.m){D.m.visible=false;D.m.count=0}}
 listeners.push((name,e)=>{if(name==='round'||name==='town')D.finir();if(name==='tick'&&D.L.length&&!(typeof fatal==='object'&&fatal.S))D.avancer(e.d)})
 coulisses.file.push(monter)
}
//@@ stupeur.js
'use strict'
const stupeur29={on:true}
if(!R.software&&typeof figure==='object'&&figure.vivre&&typeof fatal==='object'&&typeof mines==='object'){
 const Z=stupeur29,E9=mines.humeur('calme'),h0=mines.humeur;mines.humeur=k=>k==='stupeur29'?E9:h0(k)
 const M=Z.mines={
  colere:{sf:1.0,sh:-.1,pb:.25,pg:-.05,pd:-.05,co:-.35,la:-.05,av:.15},
  vide:{sf:.15,sh:.15,pb:.05,co:-.10,la:-.10,av:.1},
  cherche:{sf:-.10,sh:.70,sa:.30,pg:-.25,pd:-.25,co:-.10,la:-.18,av:.2},
  louche:{sf:-.30,sh:.72,sa:.55,pg:-.35,pd:-.35,m:.010,lh:.002,lb:.003,la:-.40,co:-.15,av:.45},
  oups:{sf:-.60,sh:.80,pg:-.62,pd:-.62,m:.030,lh:.006,lb:.006,la:-.34,co:-.35,av:.35},
  horreur:{sf:-.85,sh:.78,pg:-.70,pd:-.70,m:.058,lh:.012,lb:.013,la:.06,co:-.70,av:.12,lg:.25},
  chute:{sf:-.9,sh:.72,pg:-.60,pd:-.60,m:.062,lh:.014,lb:.012,la:.02,co:-.55,av:.1,lg:.35},
  sonne:{sh:.9,sf:-.75,sa:.35,pg:-.20,pd:.02,m:.022,lh:.004,lb:.005,la:-.16,co:-.35,bi:.3,lg:.45},
  hebete:{sh:1.05,sf:-.80,pg:-.42,pd:-.42,m:.018,lh:.003,lb:.004,la:-.30,co:-.40,av:.2},
  las:{sh:.45,sf:-.90,pg:.20,pd:.34,m:.026,lh:.005,lb:.005,la:-.08,co:-.40,bi:.4,lg:.75},
  fini:{sh:.30,sf:-.80,pg:.46,pd:.62,m:.034,lh:.006,lb:.006,la:-.02,co:-.30,bi:.5,lg:1.0}}
 const partition=T9=>{const t=T9.tombe,o=T9.ouvre,c=T9.fin,f=T9.fendu;return [
  [0,'colere',0,.02,0,.40,0],[f*.52,'vide',0,.01,0,.42,0],[f+.62,'cherche',.17,.02,0,.40,0],[f+.98,'cherche',.02,.17,0,.40,0],[f+1.18,'louche',0,.10,.10,.34,0],[f+1.48,'louche',0,-.03,.165,.30,0],
  [t-.98,'oups',0,-.02,.13,.24,.4],[t-.52,'horreur',0,.03,0,.20,1],[t+.22,'chute',0,.10,0,.20,1],[t+1.28,'sonne',.05,.05,-.02,.34,0],[t+1.62,'hebete',-.02,.02,.05,.38,0],
  [o-.18,'hebete',0,-.03,.15,.30,0],[o+.10,'oups',0,0,.10,.24,.6],[o+.75,'hebete',0,0,.12,.30,.2],[o+1.7,'hebete',0,.04,.02,.36,0],[o+2.6,'las',0,.03,.05,.42,0],[c-2.2,'las',0,-.02,.03,.46,0],[c-1.3,'fini',0,.05,0,.50,0]]}
 const cils=T9=>[[T9.fendu+.26,.09],[T9.fendu+.43,.08],[T9.tombe-1.10,.08],[T9.tombe+1.42,.13],[T9.ouvre+1.35,.11],[T9.ouvre+2.35,.22]]
 const V9=mines.zero,pose={}
 Z.jouer=(S,p)=>{const o=p.fig,u=S.u,K=S.mimes29??=partition(S.T),C=S.cils29??=cils(S.T);let i=0;while(i+1<K.length&&u>=K[i+1][0])i++;const [t0,nom,x,y,l,q,tr]=K[i],A=M[nom],w=u-t0;for(const k in V9)E9[k]=A[k]||0
  if(tr){E9.m*=1+.10*tr*sin(u*53);E9.la+=.04*tr*sin(u*47);E9.sh+=.05*tr*sin(u*39)}
  let ferme=0;for(const [c,d9] of C){const z=(u-c)/d9;if(z>0&&z<2.2)ferme=max(ferme,z<1?ease(z):1-ease((z-1)/1.2))}S.clos29=ferme
  o.but='stupeur29';o.phase=1-t;const r=o.u.uRegard.value,d=min(.1,max(0,u-(S.vuM29??u)));S.vuM29=u;return {x,y,l,q,d,w}}
 const vivre0=figure.vivre;figure.vivre=(p,d)=>{const S=fatal.S;if(!Z.on||!S||p!==S.q||S.u<0||!(S.fend||S.mimes29)||!p.fig?.masque||S.saut){if(p.fig?.louche29){p.fig.louche29=0;p.fig.u.uPupille.value.w=0;if(p.fig.but==='stupeur29')p.fig.but='ko'}return vivre0(p,d)}
  const o=p.fig,g=Z.jouer(S,p),e=o.e,ferme=S.clos29;o.oeil[3]=9;o.oeil[0]=o.oeil[1]=0;if(ferme>0){E9.pg=mix(E9.pg,1,ferme);E9.pd=mix(E9.pd,1,ferme);const k=1-Math.exp(-g.d*60);e.pg=mix(e.pg,E9.pg,k);e.pd=mix(e.pd,E9.pd,k)}
  vivre0(p,g.d);const r=o.u.uRegard.value,k=1-Math.exp(-g.d*34);S.oeil29??=[r.x,r.y,0,r.w];const q=S.oeil29;q[0]+=(g.x-q[0])*k;q[1]+=(g.y-q[1])*k;q[2]+=(g.l-q[2])*k;q[3]+=(g.q-q[3])*(1-Math.exp(-g.d*14));r.x=q[0];r.y=q[1];r.w=q[3];o.u.uPupille.value.w=q[2];o.louche29=1}
}
//@@ coup-passage.js
'use strict'
const passage30={on:true}
if(!R.software&&typeof fatal==='object'&&fatal.manieres&&typeof fendu==='object'&&typeof apparat==='object'&&orages.outils13){
 const F=fatal,A=apparat,O=orages,Z=passage30,{etape,film,poser}=A.outils,{lin,cacher,naitre,PREMUL,voile}=O.outils13,{poudre,voute}=O
 const T9={trait:3.70,fendu:4.04,coques:1.46,tombe:5.80,ouvre:7.62,jour:4.72,haut:5.55,foule:12.10,rend:99,fin:14.5},LOIN=3.15,COTE=1.30,MARCHE=[6.7,11.9]
 let tour=typeof keep==='object'?keep.get('maniere29','classique'):'classique'
 const plat=(S,l,c)=>{const q=S.q,x=q.x+S.av[0]*l+S.dr[0]*c,z=q.z+S.av[2]*l+S.dr[2]*c;return hypot(x,z)<17.3&&abs(level(x,z)-q.floor)<.10},place=S=>{for(let l=.4;l<=LOIN+.6;l+=.35)if(!plat(S,l,COTE*S.camera9*min(1,l/LOIN)))return false;return true}
 const vu=(S,v,f)=>{const s=-S.cote,X=(x,y)=>[S.x+S.av[0]*x+S.dr[0]*y*s,S.z+S.av[2]*x+S.dr[2]*y*s];for(let k=1;k>.36;k-=.04){let bon=true;for(let i=1;i<=6&&bon;i++){const t9=k*i/6,[a9,b9]=X(mix(v[3],v[0],t9),mix(v[4],v[1],t9)),h=mix(v[5],v[2],t9);if(i>5&&hypot(a9,b9)>17.5||i>1&&level(a9,b9)-S.sol>h-.12)bon=false}if(bon)return k}return .36}
 const serrer=(k,[t9,x,y,z,a9,b9,c9,f,...r])=>[t9,mix(a9,x,k),mix(b9,y,k),mix(c9,z,k),a9,b9,c9,min(74,2*Math.atan(Math.tan(f*PI/360)/k)*180/PI),...r],plan=(S,nom,K,courbe,u)=>{const o=S.vus30??={};o[nom]??=K.reduce((m,v)=>min(m,vu(S,v.slice(1))),1);return courbe(o[nom]<1?K.map(v=>serrer(o[nom],v)):K,u)}
 const poignet=(W,E)=>[[2.94,W+3.02,E-1.42,.54,W-1.1,E-.50,1.04,43,.02,0],[3.40,W+2.86,E-1.34,.60,W-1.1,E-.50,1.10,43,.01,0],[3.60,W+2.80,E-1.32,.62,W-1.1,E-.50,1.10,43,0,0]]
 const profil=(S,q,G,d)=>{const vues=w=>[[0,q+.10+d*1.04*sin(w),G+d*1.04*cos(w),.74,q-.10,G,1.10,46,-.02,0],[.42,q+.75+d*1.04*sin(w),G+d*1.04*cos(w),.62,q+1.05,G,1.02,45,0,0],[1.24,q+.85+d*.97*sin(w),G+d*.97*cos(w),.56,q+1.15,G,1.0,44,0,0]];if(S.biais30===undefined){let m=0;for(const w of [0,.35,-.35,.7,-.7,1.0,-1.0,PI,PI-.5,PI+.5]){const k=min(...vues(w).map(v=>vu(S,v.slice(1))));if(k>m+.05){m=k;S.biais30=w}if(m>.93)break}}return vues(S.biais30)}
 const sonnera=()=>typeof bande18!=='object'||!bande18.fiches||!audioOn()||!!bande18.vives.passage
 const entier=p=>![...(p.corps?.perdu||[])].some(k=>/jambe|pied/i.test(k))
 const GESTE=film([0,{w:0}],[.07,{w:1,v:1,b:[.40,.05,-.56],a:[-.56,.02,-.12],l:[-.20,-.30],c:{rx:.34,pz:-.10,tx:-.26,bas:.12},s:[-.10,.40,.10,-.46]}],[.20,{b:[.70,-.20,-.16],a:[-.50,.06,-.26],l:[-1.05,-.52],c:{rx:.46,ry:-.12,pz:-.12,tx:-.34,bas:.22}}],
  [.40,{b:[.80,-.12,.12],a:[-.46,.10,-.34],l:[-2.05,-.16],c:{rx:.40,ry:-.24,pz:-.06,tx:-.30,bas:.33},s:[-.13,-.50,.15,.52]}],[.62,{c:{rx:.34,ry:-.22,pz:-.02,tx:-.24,bas:.30}}],[1.10,{c:{bas:.29}}],[2.86,{b:[.80,-.11,.10],l:[-2.02,-.15],c:{rx:.33,tx:-.22,bas:.285}}],
  [3.28,{b:[.60,.16,-.26],a:[-.52,.06,-.24],l:[-.95,.30],c:{rx:.06,ry:-.05,pz:0,tx:-.06,bas:.05},s:[-.08,-.18,.09,.16]}],[3.46,{b:[.46,.40,-.34],l:[-.30,1.02],c:{rx:-.04,ry:.10,tx:.02,bas:.03}}],
  [3.60,{v:1,b:[.84,-.06,-.10],a:[-.56,.02,-.16],l:[-1.42,-.66],c:{rx:.08,ry:-.20,tx:-.04,bas:.05}}],[3.78,{l:[-1.36,-.60],c:{rx:.05,ry:-.16}}],[5.40,{b:[.82,-.05,-.10]}],
  [MARCHE[0]-.10,{b:[.62,.0,-.18],a:[-.55,.05,-.20],l:[-.85,-.55],c:{rx:.0,ry:0,tx:.02,bas:0},s:null}],[MARCHE[1],{}],[T9.foule+.02,{v:1,b:[.52,.86,-.16],a:[-.62,.02,-.12],l:[-.12,1.34],c:{rx:-.06,tx:.14,bas:0},s:[-.09,.05,.11,-.05]}],[T9.foule+1.5,{}],[T9.fin-.55,{b:[.60,.06,-.24],l:[-.4,.35],c:{rx:0,tx:0}}],[T9.fin+.1,{}])
 const course=(S,u)=>S.long9*(1-(1-clamp(u/.50))**3.4)
 const mines9=t=>[[0,'colere',0,.02,0,.40,0],[.30,'vide',0,.01,0,.42,0],[T9.coques+.06,'oups',0,.06,0,.24,.5],[T9.coques+.42,'vide',.16,.02,0,.40,0],[T9.coques+.74,'cherche',-.17,.0,0,.40,0],[T9.coques+1.02,'cherche',.0,-.16,0,.40,0],[T9.coques+1.34,'ouf',0,.03,0,.44,0],
  [T9.trait+.02,'louche',0,.12,.06,.36,0],[T9.trait+.20,'louche',0,-.02,.165,.30,0],[T9.fendu+.16,'louche',0,-.10,.12,.28,.2],[t.tombe-.92,'oups',0,-.02,.13,.24,.4],[t.tombe-.50,'horreur',0,.03,0,.20,1],[t.tombe+.22,'chute',0,.10,0,.20,1],[t.tombe+1.28,'sonne',.05,.05,-.02,.34,0],[t.tombe+1.60,'hebete',-.02,.02,.05,.38,0],
  [t.ouvre-.18,'hebete',0,-.03,.15,.30,0],[t.ouvre+.10,'oups',0,0,.10,.24,.6],[t.ouvre+.75,'hebete',0,0,.12,.30,.2],[t.ouvre+1.7,'hebete',0,.04,.02,.36,0],[t.ouvre+2.6,'las',0,.03,.05,.42,0],[t.fin-2.2,'las',0,-.02,.03,.46,0],[t.fin-1.3,'fini',0,.05,0,.50,0]]
 const cils9=t=>[[T9.coques+.10,.10],[T9.coques+.30,.08],[T9.coques+.90,.08],[T9.coques+1.44,.20],[t.tombe-1.05,.08],[t.tombe+1.42,.13],[t.ouvre+1.35,.11],[t.ouvre+2.35,.22]]
 if(typeof stupeur29==='object'&&stupeur29.mines)stupeur29.mines.ouf={sf:.18,sh:.42,pb:.10,pg:.12,pd:.12,co:.75,la:.06,av:.05,m:.012,lh:.003,lb:.003}
 const HAUT=26,ciel=Z.ciel={m:null,u:{uVoile:voile,uK:{value:0},uL:{value:0},uJ:{value:0},uF:{value:1},uOr:{value:lin(0xffe0b0)},uBleu:{value:lin(0x8dbaf0)}}}
 naitre(()=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,0,-1, 1,0,-1, -1,0,1, 1,0,1, -1,1,0, 1,1,0, -1,1,1, 1,1,1],3));g.setIndex([0,1,2,1,3,2,4,5,6,5,7,6])
  ciel.m=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:ciel.u,
   vertexShader:`varying vec3 q;void main(){vec3 p;if(position.y<.5){q=vec3(position.x*15.,position.z*130.,0.);p=(modelMatrix*vec4(q.x,${HAUT.toFixed(1)},q.y,1.)).xyz;}
    else{vec3 b=(modelMatrix*vec4(0.,0.,0.,1.)).xyz,v=b-cameraPosition;q=vec3(position.x,position.z,1.);p=b+normalize(vec3(-v.z,0.,v.x))*position.x*1.5+vec3(0.,position.z*${HAUT.toFixed(1)},0.);}gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
   fragmentShader:`varying vec3 q;uniform sampler2D uVoile;uniform float uK,uL,uJ,uF;uniform vec3 uOr,uBleu;void main(){
    if(q.z>.5){float x=abs(q.x),n=texture2D(uVoile,vec2(q.x*.35,q.y*.9)).r,a=(exp(-x*x*1700.)*.10+exp(-x*x*80.)*.036+exp(-x*x*7.)*.026*(.4+1.2*n))*smoothstep(0.,.03,q.y)*smoothstep(1.,.80,x)*uJ*uF;gl_FragColor=vec4(linearToOutputTexel(vec4(uOr*a,1.)).rgb,0.);return;}
    float n=texture2D(uVoile,q.xy*vec2(.021,.012)+.2).r-.5,e=texture2D(uVoile,q.xy*vec2(.052,.034)+.6).r-.5,h=texture2D(uVoile,q.xy*vec2(.105,.080)+.3).r-.5,l=abs(q.y),w=uK*6.4*smoothstep(uL,uL*.55,l),d=abs(q.x+n*.5)-w+(e*3.4+h*1.9)*min(1.7,w*.80),s=.10+w*.17;
    float dans=smoothstep(s,-s,d)*smoothstep(.02,.10,w),z=max(d,0.),bord=(exp(-z*z/(.012+w*w*.034))*.60+exp(-z*z/(.06+w*w*.30))*.28)*(1.-dans)*smoothstep(.02,.3,w),loin=exp(-max(0.,l-45.)*.014);
    vec3 c=mix(uOr*1.02,uBleu,smoothstep(.05,1.,-d/max(w*.70,.05)));gl_FragColor=vec4(linearToOutputTexel(vec4(mix(uOr*.70,c,loin)*dans+uOr*bord*max(0.,.62+e*1.5+h*1.0),1.)).rgb*uF,dans*uF);}`})));ciel.m.renderOrder=-6})
 const fendreCiel=S=>{const u=S.u,m=ciel.m;if(!m)return;const k=u<T9.trait-.16?0:1-etape(T9.jour+.5,T9.jour+2.0,u);m.visible=k>.003;if(!m.visible)return;const x=u-(T9.trait-.16),U=ciel.u;U.uK.value=.035*etape(0,.08,x)+.265*etape(.24,.56,x)+.70*ease(clamp((x-.45)/1.5));U.uL.value=14+150*(1-(1-clamp(x/.34))**2);U.uJ.value=(etape(.10,.24,x)*(1+.9*Math.exp(-max(0,x-.40)*5)))*(1-etape(T9.jour-.1,T9.jour+1.2,u));U.uF.value=k
  const l=S.Q[0]+.30;m.position.set(S.x+S.av[0]*l+S.dr[0]*S.Q[1]*S.cote,S.sol,S.z+S.av[2]*l+S.dr[2]*S.Q[1]*S.cote);m.rotation.y=S.h}
 const M=Z.maniere={nom:'passage',son:'passage',coup:3.45,T:T9,arcs:false,
  convient:S=>{const v=F.maniere29||(tour==='passage'?'passage':'classique');S.camera9=-S.cote;if(!Z.on||v!=='passage'||wire||S.p.weapon==='hands'||!entier(S.p)||!sonnera()||!place(S))return false;const q=S.q,x=(q.x-S.x)*S.av[0]+(q.z-S.z)*S.av[2];return poignet(x+LOIN,COTE).every(v=>vu(S,v.slice(1))>.55)},
  debut:S=>{S.mimes29=mines9(S.T);S.cils29=cils9(S.T);const p=S.p,q=S.q,o=(l,c)=>[q.x+S.av[0]*l+S.dr[0]*c*S.camera9,q.z+S.av[2]*l+S.dr[2]*c*S.camera9];F.degager?.([[...o(-1.9,0),...o(.6,.4)],[...o(.6,.4),...o(LOIN+2.4,COTE)]],.95)},
  contact:S=>{const p=S.p,x=p.x-S.x,z=p.z-S.z;S.l0=x*S.av[0]+z*S.av[2];S.c0=x*S.dr[0]+z*S.dr[2];S.long9=S.Q[0]+LOIN-S.l0;S.marche9=0;S.sillage9=0;let l=LOIN;while(l<LOIN+2.5&&plat(S,l+.9,COTE*S.camera9))l+=.25;S.libre9=l-LOIN},
  part:(S,u)=>ease(clamp((u-T9.trait)/(T9.fendu-T9.trait))),
  coques:S=>clamp((S.u-1.20)/.30)*.80,
  trace:S=>2.1*(1-etape(.10,.62,S.u)),
  allure:S=>{const u=S.u;if(u<.52)return mix(.95,.42,etape(.26,.52,u));const v=mix(mix(.42,.80,etape(1.18,1.50,u)),.30,etape(T9.trait-.16,T9.trait+.02,u));return mix(mix(v,.85,etape(T9.fendu+.30,T9.fendu+.90,u)),mix(.80,1,etape(T9.tombe+1.25,T9.tombe+1.9,u)),etape(T9.tombe-.05,T9.tombe+.35,u))},
  marche:(S,d=0)=>{if(S.u<0||S.long9===undefined)return;const p=S.p,u=S.u;if(u>MARCHE[0]&&S.libre9>.3){const o=S.va9??=[p.x,p.z];p.x=o[0];p.z=o[1];const fini=S.marche9>=S.libre9||u>MARCHE[1];p.h=S.h;p.dir=S.h;if(d&&!fini){const v=.62*etape(MARCHE[0],MARCHE[0]+.5,u)*(1-etape(MARCHE[1]-.5,MARCHE[1],u))*d;move(p,S.h,v);S.marche9+=v;o[0]=p.x;o[1]=p.z}p.root.position.x=p.x;p.root.position.z=p.z;return}
   const l=course(S,u),x=l/S.long9,m=(S.Q[0]-S.l0)/S.long9,w=Math.exp(-(((x-m)/.20)**2)),c=mix(S.c0,S.Q[1]*S.cote+COTE*S.camera9,ease(clamp((x-m*.6)/(1-m*.6))))+w*.42*S.camera9;p.x=S.x+S.av[0]*(S.l0+l)+S.dr[0]*c;p.z=S.z+S.av[2]*(S.l0+l)+S.dr[2]*c;p.h=S.h;p.dir=S.h;p.root.position.x=p.x;p.root.position.z=p.z},
  geste:S=>{const p=S.p;S.geste=poser(p,GESTE,S.u);if(p.gaucher&&S.geste){const q=S.geste,a9=q.a;q.a=[-q.b[0],q.b[1],q.b[2]];q.b=[-a9[0],a9[1],a9[2]];if(p.point)p.point[0]*=-1}},
  elan:(S,d)=>{const u=S.u;if(u>.62||!poudre.jette)return;const p=S.p,dense=pace?.leger>1?.5:1,l1=course(S,u);S.sillage9+=dense*(l1-(S.l9||0))*26;S.l9=l1;const v0=max(0,1-u/.5);while(S.sillage9>1){S.sillage9--;const s=Math.random()<.5?-1:1,b=Math.random()*.5,v=1.2+2.4*Math.random();poudre.jette(4,p.x-S.av[0]*b+S.dr[0]*s*.18,S.sol+.07,p.z-S.av[2]*b+S.dr[2]*s*.18,S.av[0]*v*.7*v0+S.dr[0]*s*v,.30+1.1*Math.random(),S.av[2]*v*.7*v0+S.dr[2]*s*v,.22+.34*Math.random(),1.0+1.0*Math.random(),0xe4e7ef,{w:.45,p:.24})}
   if(u>.34)S.uneFois('freine',()=>{for(let i=0;i<26*dense;i++){const h=(Math.random()-.5)*2.2,v=1.4+2.6*Math.random();poudre.jette(4,p.x+S.av[0]*.45,S.sol+.07,p.z+S.av[2]*.45,(S.av[0]*cos(h)+S.dr[0]*sin(h))*v,.4+1.3*Math.random(),(S.av[2]*cos(h)+S.dr[2]*sin(h))*v,.26+.32*Math.random(),1.0+.9*Math.random(),0xe4e7ef,{w:.45,p:.24})}})},
  vue:(S,{q,G,D,pr2,chute,courbe})=>{const O8=T9.ouvre+.80,u=S.u<O8?S.u:O8+min(2.18,S.u-O8)*1.284+max(0,S.u-O8-2.18),V=T9.tombe,W=q+LOIN,E=G+COTE,d=min(8.4,D(7.3,44)),r9=D(1.9,46)
   if(u<1.24)return plan(S,'profil',profil(S,q,G,d),courbe,u)
   if(u<2.94)return plan(S,'face',[[1.24,q-1.95,G+.30,1.50,q,G,1.50,40,0,0],[1.90,q-1.76,G+.24,1.54,q,G,1.54,39,0,0],[2.94,q-1.56,G+.14,1.60,q,G,1.60,37,0,0]],courbe,u)
   if(u<T9.trait-.10)return plan(S,'poignet',poignet(W,E),courbe,u)
   const large=[[T9.trait-.10,q-max(4.0,r9*1.15),G,.98,q,G,1.20,53,0,0],[T9.fendu+.40,q-max(3.8,r9*1.1),G,1.00,q,G,1.20,52,0,0]],k9=S.vu30??=vu(S,large[0].slice(1));
   return courbe([...(k9<1?large.map(v=>serrer(k9,v)):large),[T9.fendu+.98,q-pr2*1.04,G,1.60,q,G,1.58,43,0,0],...chute],u)},
  grue:(x,{S,q,G,PR,D,O8})=>{const b=ease(clamp(x*1.2)),R0=1.786*PR,e0=atan2(1.66,.66),A9=[q+1.0-R0*cos(e0),G,.15+R0*sin(e0)],r=clamp(D(2.9,42)/2.55,1,2.2),k9=S.fin30??=vu(S,[q+1.0-2.95*r,G-1.05*r,.98+.26*r,q+1.0,G,.9]),B9=[q+1.0-2.95*r*k9,G-1.05*r*k9,.98+.26*r],H9=sin(PI*b)*.35;return [O8+3.65+(x<.834?x*1.95:1.63+(x-.834)*12),mix(A9[0],B9[0],b)-(x>.834?(x-.834)*-1.1:0),mix(A9[1],B9[1],b),mix(A9[2],B9[2],b)+H9,mix(q+1.0,q+2.1,b),mix(G,G+.50,b),mix(.15,1.04,b),mix(41,42,x),0,0]},
  goutter:(S,d)=>{const u=S.u,v=typeof sangvif==='object'?sangvif:null;if(!v||!gore||u<3.47||u>3.64||!F.lire){S.fer9=null;return}const l=F.lire(S,S.p),L=l[6]||1,A9=k=>[l[0]+l[3]*L*k,l[1]+l[4]*L*k,l[2]+l[5]*L*k],b=A9(1),a9=S.fer9;S.fer9=b;if(!a9||d<=0)return;const V=b.map((x,i)=>(x-a9[i])/d),m=min(1,7/(hypot(...V)||1));S.goutte9=(S.goutte9||0)+d*190;while(S.goutte9>1){S.goutte9--;const k=.30+.70*Math.random(),e=.45*(.6+.5*Math.random());v.jeter(A9(k),V.map(x=>x*m*k*e+(Math.random()-.5)*.5),.005+.013*Math.random()**2)}},
  pierre:S=>{const q=S.Q[0],g=S.Q[1]*S.cote;F.onde29?.(S,S.x+S.av[0]*(q-.45)+S.dr[0]*g,S.z+S.av[2]*(q-.45)+S.dr[2]*g,1.05,{fentes:0,balaie:0,gerbe:false,nu:true});const n=pace?.leger>1?44:88;for(let i=0;i<n;i++){const l=mix(-2.6,5.4,Math.random()),s=i%2?1:-1,c=g+s*(.10+.12*Math.random()),v=(1.0+2.8*Math.random())*s,f=(Math.random()-.4)*1.0;poudre.jette(4,S.x+S.av[0]*(q+l)+S.dr[0]*c,S.sol+.08,S.z+S.av[2]*(q+l)+S.dr[2]*c,S.dr[0]*v+S.av[0]*f,.5+1.7*Math.random(),S.dr[2]*v+S.av[2]*f,.20+.32*Math.random(),1.1+1.1*Math.random(),i%4?0xe4e6ee:0xc9beb2,{w:.45,p:.30})}},
  lumiere:(S,G,L)=>{const u=S.u,U=voute.u;U.uTour.value=.20;U.uPlat.value=6;if(u<0)return;U.uOuvre.value=0;U.uBouche.value=mix(1,-.06,ease(clamp((u-T9.jour)/2.1)));if(voute.m)voute.m.visible=u<T9.jour+2.1;const k=ciel.u.uJ.value*ciel.u.uF.value;if(k>.01&&ciel.m?.visible){L[0]=[S.q.x+S.av[0]*.80,S.sol+2.9,S.q.z+S.av[2]*.80,0xffe2b8,1.2*k,7];G.soleil=(G.soleil||0)+.35*k}},
  pas:(S,d)=>{M.marche(S,d);M.elan(S,d);M.goutter(S,d);fendreCiel(S)},fin:()=>{if(ciel.m)ciel.m.visible=false}}
 {const vif=lookAlive;lookAlive=(p,d)=>{vif(p,d);const S=F.S;if(!S||S.maniere!==M||p!==S.p||!p.lids||S.u<.1)return;const k=etape(.1,.6,S.u)*(1-etape(T9.fin-1.2,T9.fin-.3,S.u));p.lids.mood.value.x=mix(p.lids.mood.value.x,.38,k);p.lids.lid.value.x=min(p.lids.lid.value.x,mix(1,.70,k))}}
 F.manieres.push(M);F.ciels.push(()=>ciel.m)
 listeners.push((nom,e)=>{if(nom!=='fatal')return;if(e.acte==='debut'&&F.S?.fend)F.dernier29=F.S.maniere?'passage':'classique';if(e.acte==='fin'){M.fin();if(F.dernier29){tour=F.dernier29==='passage'?'classique':'passage';F.dernier29=null;try{keep.set('maniere29',tour)}catch{}}}})
 if(typeof partie==='object')partie.communs?.add('maniere29')
 {const B=typeof bande18==='object'?bande18:null;if(B&&B.fiches){B.fiches.passage=[M.coup,19.2,1.24];const v0=B.aVenir;B.aVenir=()=>{const L=v0();const i=L.indexOf('final');if(i>=0&&(F.maniere29||tour)==='passage'&&!L.includes('passage'))L.splice(i,0,'passage');return L}}}
}
//@@ entrailles.js
'use strict'
const entrailles={on:true,pret:false,S:null,lent:1}
if(!R.software&&typeof fendu==='object'){
 const E=entrailles,O=fendu,v1=V(),v2=V(),v3=V(),m1=new T.Matrix4(),m2=new T.Matrix4(),M9=new T.Matrix4(),alea9=g=>{let s=g*7919+17;return (a=0,b=1)=>{s=(s*16807)%2147483647;return a+(b-a)*(s-1)/2147483646}}
 E.lire=B=>{const n=B[0]|B[1]<<8|B[2]<<16,h=JSON.parse(new TextDecoder().decode(B.subarray(4,4+n)));let o=4+n;const N9=h.v,P=new Float32Array(N9*3),N=new Float32Array(N9*3),U=new Float32Array(N9*2),I=new Uint16Array(h.i),deux=(m,f)=>{let x=0;for(let i=0;i<m;i++){x=x+(B[o+i]|B[o+m+i]<<8)&65535;f(i,x)}o+=m*2}
  for(let c=0;c<3;c++)deux(N9,(i,x)=>{P[i*3+c]=(x<<16>>16)*1e-5});for(let c=0;c<3;c++){for(let i=0;i<N9;i++)N[i*3+c]=(B[o+i]<<24>>24)/127;o+=N9}for(let c=0;c<2;c++)deux(N9,(i,x)=>{U[i*2+c]=x/65535});deux(h.i,(i,x)=>{I[i]=x})
  let v=0,f=0;const L={};for(const q of h.formes){L[q.n]={P:P.subarray(v*3,(v+q.v)*3),N:N.subarray(v*3,(v+q.v)*3),U:U.subarray(v*2,(v+q.v)*2),I:I.subarray(f*3,(f+q.f)*3),n:q.v,e:q.e};v+=q.v;f+=q.f}
  for(const n of ['court','moyen','long','colon']){const F=L[n],A=F.I=F.I.slice(),d=A.length-126*3,vus=new Set();F.N=F.N.slice();for(let i=d;i<A.length;i+=3){const x=A[i+1];A[i+1]=A[i+2];A[i+2]=x;for(let c=0;c<3;c++)vus.add(A[i+c])}for(const i of vus){const s9=F.P[i*3]<0?-1:1;if(F.N[i*3]*s9<0)for(let c=0;c<3;c++)F.N[i*3+c]*=-1}}
  return L}
 const uSang={value:0};E.uSang=uSang
 E.matiere=new T.MeshPhongMaterial({color:0xffffff,specular:0xffffff,shininess:26});E.matiere.customProgramCacheKey=()=>'entrailles29c'
 E.matiere.onBeforeCompile=s=>{Object.assign(s.uniforms,dedans.commun);s.vertexShader='attribute float luit;varying float vL29;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n vL29=luit;')
  s.fragmentShader='uniform vec3 uAmb;varying float vL29;\n'+s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.98,.80,.78),vL29);').replace('#include <specularmap_fragment>','float specularStrength=.10;').replace('#include <opaque_fragment>',`outgoingLight=mix(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse,diffuseColor.rgb*uAmb,.45)+reflectedLight.directSpecular;{float nv=clamp(dot(normalize(vViewPosition),normal),0.,1.);outgoingLight+=diffuseColor.rgb*vec3(1.1,.5,.45)*pow(1.-nv,3.)*.3*vL29;}
   #include <opaque_fragment>`)}
 E.poserFormes=o=>{E.formes=E.lire(o);monter();E.pret=true}
 E.charger=async()=>{const r=await fetch('entrailles.txt?v=64');if(!r.ok)throw r.status;const s=atob((await r.text()).trim()),o=new Uint8Array(s.length);for(let i=0;i<s.length;i++)o[i]=s.charCodeAt(i);const B=new Uint8Array(await new Response(new Blob([o]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer())
  E.matiere.map=await new Promise((ok,non)=>new T.TextureLoader().load('entrailles.webp?v=64',t=>{t.colorSpace=T.SRGBColorSpace;t.flipY=true;t.anisotropy=4;R.initTexture?.(t);ok(t)},undefined,non));E.matiere.needsUpdate=true;E.poserFormes(B)}
 const TUBES={court:3,moyen:5,long:8,colon:5},DUR=new Set(['vertebre','cote','dent','piece','arete']),SEC=new Set(['piece','bretzel','poulet','trognon','dent'])
 const TROUPE=E.troupe=[]
 for(const k of [0,1]){const g=alea9(k?5:3),p=(...a)=>TROUPE.push(a)
  for(let i=0;i<3;i++)p('court',k,g(-.12,.16),g(.0,.12),.05,g(.70,.86),.8,0,g(.22,.50),[i===1?g(-1.0,-.5):g(1.2,2.5),g(-2.3,-.5),g(2.3,3.3)])
  p('moyen',k,.02,.10,.05,.74,.8,0,.30,[k?1.6:.9,-2.2,2.7]);p('rond',k,.10,.05,.06,.86,.5,0,.26,[k?.4:2.1,-1.8,3.0])
  p('dent',k,.31,.86,.03,1.05,.0,0,.08,[g(.5,1.2),g(-.2,.7),2.1])
  if(k)p('piece',k,.06,.16,.08,.92,.0,0,.20,[1.1,-.6,2.6]);else p('bretzel',k,.06,.16,.08,.80,.15,0,.24,[1.0,-.9,2.3])}
 let mesh=null,L=[],NP=0,X=null,Y9=null,VV=null,RA=null,W=null,OS=[]
 const inv3=A=>{const [a,b,c,d,e,f,g,h,i]=A,D=a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g)||1e-9;return [(e*i-f*h)/D,(c*h-b*i)/D,(b*f-c*e)/D,(f*g-d*i)/D,(a*i-c*g)/D,(c*d-a*f)/D,(d*h-e*g)/D,(b*g-a*h)/D,(a*e-b*d)/D]}
 const monter=()=>{const P=[],N=[],U=[],J=[],Wt=[],Lu=[],I=[],inverses=[];OS=[];L=[];NP=0;const pts=[]
  for(const [f,k,x,y,z,t9,mou,att,dep,el] of TROUPE){const F=E.formes[f],v0=P.length/3,o0=OS.length,b={f,k,anc:[x,y,z],att,dep,el,mou,t9,i0:pts.length,o0,q:new T.Quaternion(),parti:false};const lu=SEC.has(f)?.25:DUR.has(f)?.45:1
   if(TUBES[f]){const n=b.n=TUBES[f],l=F.e[0]*2*t9*.93;b.corde=true;b.l=l/(n-1);b.r=(F.e[1]*.86)*t9;for(let i=0;i<n;i++){pts.push([0,0,0,b.r,1]);OS.push({matrixWorld:new T.Matrix4()});inverses.push(new T.Matrix4().makeTranslation(-(-l/2+i*b.l),0,0))}b.nor=[0,1,0]
    for(let i=0;i<F.n;i++){const a=F.P[i*3]*t9;P.push(a,F.P[i*3+1]*t9,F.P[i*3+2]*t9);const u=clamp((a+l/2)/b.l,0,n-1),j=min(n-2,Math.floor(u)),w=u-j,s=w*w*(3-2*w);J.push(o0+j,o0+j+1,0,0);Wt.push(1-s,s,0,0)}}
   else{
    const n9=F.n,ch=[],D=new Float32Array(n9).fill(9),r=b.r=min(F.e[0],F.e[1],F.e[2])*t9*(DUR.has(f)?.55:.62);let c=0,m9=-1;for(let i=0;i<n9;i++){const d=hypot(F.P[i*3],F.P[i*3+1],F.P[i*3+2]);if(d>m9){m9=d;c=i}}const K=min(DUR.has(f)?6:9,n9);while(ch.length<K){ch.push(c);let s=-1,e=0;for(let i=0;i<n9;i++){const d=hypot(F.P[i*3]-F.P[c*3],F.P[i*3+1]-F.P[c*3+1],F.P[i*3+2]-F.P[c*3+2]);if(d<D[i])D[i]=d;if(D[i]>s){s=D[i];e=i}}c=e}
    b.n=K;const Q=b.Q=ch.map(i=>[0,1,2].map(c9=>F.P[i*3+c9]*t9-F.N[i*3+c9]*r));const m=[0,1,2].map(c9=>Q.reduce((s,q)=>s+q[c9],0)/K);b.cm=m;for(const q of Q)for(let c9=0;c9<3;c9++)q[c9]-=m[c9];const A=new Array(9).fill(0);for(const q of Q)for(let i=0;i<3;i++)for(let j=0;j<3;j++)A[i*3+j]+=q[i]*q[j];for(const i of [0,4,8])A[i]+=1e-5;b.Ai=inv3(A);b.M=[1,0,0,0,1,0,0,0,1];for(let i=0;i<K;i++)pts.push([0,0,0,r,1]);OS.push({matrixWorld:new T.Matrix4()});inverses.push(new T.Matrix4().makeTranslation(-m[0],-m[1],-m[2]));for(let i=0;i<n9;i++){P.push(F.P[i*3]*t9,F.P[i*3+1]*t9,F.P[i*3+2]*t9);J.push(o0,0,0,0);Wt.push(1,0,0,0)}}
   for(let i=0;i<F.n;i++){N.push(F.N[i*3],F.N[i*3+1],F.N[i*3+2]);U.push(F.U[i*2],F.U[i*2+1]);Lu.push(lu)}for(const i of F.I)I.push(v0+i);L.push(b)}
  NP=pts.length;X=new Float32Array(NP*3);Y9=new Float32Array(NP*3);VV=new Float32Array(NP*3);RA=Float32Array.from(pts,q=>q[3])
  const g=new T.BufferGeometry(),A=(n,a,w,C=Float32Array)=>g.setAttribute(n,new T.BufferAttribute(new C(a),w));A('position',P,3);A('normal',N,3);A('uv',U,2);A('luit',Lu,1);A('skinIndex',J,4,Uint16Array);A('skinWeight',Wt,4);g.setIndex(I);g.boundingSphere=new T.Sphere(V(),9)
  mesh=E.mesh=new T.SkinnedMesh(g,E.matiere);mesh.bindMode='detached';mesh.bind(new T.Skeleton(OS,inverses),new T.Matrix4());mesh.frustumCulled=false;mesh.castShadow=true;mesh.receiveShadow=true;mesh.visible=false;mesh.name='entrailles29';world.add(mesh)
  if(typeof arrondi==='object'&&arrondi.on&&fineness>.6)etaler(function*(){const m=mesh,F=yield* arrondi.faire(g);if(F&&E.mesh===m&&m.geometry===g){F.boundingSphere=g.boundingSphere;m.geometry=F;g.dispose()}}(),'entrailles')}
 const tourner=(q,A)=>{for(let n=0;n<4;n++){const {x,y,z,w}=q,r=[1-2*(y*y+z*z),2*(x*y+w*z),2*(x*z-w*y),2*(x*y-w*z),1-2*(x*x+z*z),2*(y*z+w*x),2*(x*z+w*y),2*(y*z-w*x),1-2*(x*x+y*y)];let ox=0,oy=0,oz=0,s=0;for(let c=0;c<3;c++){const a=r[c*3],b=r[c*3+1],d=r[c*3+2],e=A[c],f=A[3+c],g=A[6+c];ox+=b*g-d*f;oy+=d*e-a*g;oz+=a*f-b*e;s+=a*e+b*f+d*g}const k=1/(abs(s)+1e-9);ox*=k;oy*=k;oz*=k;const l=hypot(ox,oy,oz);if(l<1e-6)return;const h=l/2,t9=sin(h)/l;dq.set(ox*t9,oy*t9,oz*t9,cos(h));q.premultiply(dq).normalize()}},dq=new T.Quaternion()
 const mat9=q=>{const {x,y,z,w}=q;return [1-2*(y*y+z*z),2*(x*y-w*z),2*(x*z+w*y),2*(x*y+w*z),1-2*(x*x+z*z),2*(y*z-w*x),2*(x*z-w*y),2*(y*z+w*x),1-2*(x*x+y*y)]}
 const former=(b,raide)=>{const {i0,n,Q}=b;let cx=0,cy=0,cz=0;for(let i=i0;i<i0+n;i++){cx+=X[i*3];cy+=X[i*3+1];cz+=X[i*3+2]}cx/=n;cy/=n;cz/=n;const A=[0,0,0,0,0,0,0,0,0];for(let i=0;i<n;i++){const o=(i0+i)*3,x=X[o]-cx,y=X[o+1]-cy,z=X[o+2]-cz,q=Q[i];A[0]+=x*q[0];A[1]+=x*q[1];A[2]+=x*q[2];A[3]+=y*q[0];A[4]+=y*q[1];A[5]+=y*q[2];A[6]+=z*q[0];A[7]+=z*q[1];A[8]+=z*q[2]}
  tourner(b.q,A);const M=mat9(b.q);let G=M;if(b.mou>0){const B=b.Ai,Z=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)Z[i*3+j]=A[i*3]*B[j]+A[i*3+1]*B[3+j]+A[i*3+2]*B[6+j];const D=Z[0]*(Z[4]*Z[8]-Z[5]*Z[7])-Z[1]*(Z[3]*Z[8]-Z[5]*Z[6])+Z[2]*(Z[3]*Z[7]-Z[4]*Z[6]);if(D>.2&&D<4){const k=1/Math.cbrt(D);G=Z.map((v,i)=>mix(M[i],v*k,b.mou))}}
  b.M=G;b.c=[cx,cy,cz];for(let i=0;i<n;i++){const o=(i0+i)*3,q=Q[i];X[o]+=(cx+G[0]*q[0]+G[1]*q[1]+G[2]*q[2]-X[o])*raide;X[o+1]+=(cy+G[3]*q[0]+G[4]*q[1]+G[5]*q[2]-X[o+1])*raide;X[o+2]+=(cz+G[6]*q[0]+G[7]*q[1]+G[8]*q[2]-X[o+2])*raide}}
 const corder=b=>{const {i0,n,l}=b;for(let i=i0;i<i0+n-1;i++){const a=i*3,c=a+3,x=X[c]-X[a],y=X[c+1]-X[a+1],z=X[c+2]-X[a+2],d=hypot(x,y,z)||1e-5,e=(d-l)/d*.5;X[a]+=x*e;X[a+1]+=y*e;X[a+2]+=z*e;X[c]-=x*e;X[c+1]-=y*e;X[c+2]-=z*e}for(let i=i0;i<i0+n-2;i++){const a=i*3,c=a+6,x=X[c]-X[a],y=X[c+1]-X[a+1],z=X[c+2]-X[a+2],d=hypot(x,y,z)||1e-5,mi=l*1.62;if(d<mi){const e=(d-mi)/d*.22;X[a]+=x*e;X[a+1]+=y*e;X[a+2]+=z*e;X[c]-=x*e;X[c+1]-=y*e;X[c+2]-=z*e}}}
 const inverses9=[[m1.clone(),m1.clone()],[m1.clone(),m1.clone()]],droits=[[m1.clone(),m1.clone()],[m1.clone(),m1.clone()]]
 const reperes=S=>{for(const k of [0,1])for(const g of [0,1]){droits[k][g].multiplyMatrices(S.D[k].F[g],S.D[k].miroir);inverses9[k][g].copy(droits[k][g]).invert()}}
 const app=(M,x,y,z)=>{const e=M.elements;return [e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]]}
 const heurter=(S,i,fr)=>{const o=i*3,r=RA[i];const sol=level(X[o],X[o+2])+r+(typeof faille==='object'&&faille.actif?.017:0);if(X[o+1]<sol){X[o+1]=sol;Y9[o]+=(X[o]-Y9[o])*fr;Y9[o+2]+=(X[o+2]-Y9[o+2])*fr}
  for(const k of [0,1]){let q=app(inverses9[k][0],X[o],X[o+1],X[o+2]),g=0;if(q[1]>.73){q=app(inverses9[k][1],X[o],X[o+1],X[o+2]);g=1}const [x,y,z]=q;if(z>r+.02||z<-.45||y<-.3||y>1.62||x<-.6||x>.6)continue;if(O.dedansDe(S.C,x,y)<.004)continue;const f=O.fond(S.C,x,y,k),pe=f+r-z;if(pe<=0||pe>.12+r)continue;const h=.014,nx=(O.fond(S.C,x-h,y,k)-O.fond(S.C,x+h,y,k))/(2*h),ny=(O.fond(S.C,x,y-h,k)-O.fond(S.C,x,y+h,k))/(2*h),l=1/hypot(nx,ny,1),p=pe*l,e=droits[k][g].elements,a=nx*l*p,b=ny*l*p,c=l*p,dx=e[0]*a+e[4]*b+e[8]*c,dy=e[1]*a+e[5]*b+e[9]*c,dz=e[2]*a+e[6]*b+e[10]*c;X[o]+=dx;X[o+1]+=dy;X[o+2]+=dz;const u=fr*.35;Y9[o]+=(X[o]-Y9[o])*u;Y9[o+1]+=(X[o+1]-Y9[o+1])*u*.5;Y9[o+2]+=(X[o+2]-Y9[o+2])*u}}
 const pousser=()=>{const n=L.length;for(let i=0;i<n;i++){const a=L[i];let x=0,y=0,z=0,R9=0;for(let j=a.i0;j<a.i0+a.n;j++){x+=X[j*3];y+=X[j*3+1];z+=X[j*3+2]}x/=a.n;y/=a.n;z/=a.n;for(let j=a.i0;j<a.i0+a.n;j++)R9=max(R9,hypot(X[j*3]-x,X[j*3+1]-y,X[j*3+2]-z));a.B=[x,y,z,R9+a.r]}
  for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=L[i],b=L[j],A=a.B,B=b.B,x=A[0]-B[0],y=A[1]-B[1],z=A[2]-B[2],q=A[3]+B[3];if(x*x+y*y+z*z>q*q)continue;const s=(a.r+b.r)*.94,s2=s*s;for(let p=a.i0;p<a.i0+a.n;p++)for(let e=b.i0;e<b.i0+b.n;e++){const u=X[p*3]-X[e*3],v=X[p*3+1]-X[e*3+1],w=X[p*3+2]-X[e*3+2],d2=u*u+v*v+w*w;if(d2>=s2||d2<1e-9)continue;const d=Math.sqrt(d2),k=(s-d)/d*.32;X[p*3]+=u*k;X[p*3+1]+=v*k;X[p*3+2]+=w*k;X[e*3]-=u*k;X[e*3+1]-=v*k;X[e*3+2]-=w*k}}}
 E.naitre=S=>{if(!E.on||!E.pret)return;E.S=S;S.te=0;reperes(S);const g=alea9(11);for(const b of L){b.parti=false;b.att9=b.att;b.q.setFromEuler(new T.Euler(g(-3,3),g(-3,3),g(-3,3)));if(b.f==='poumon'||b.f==='cerveau')b.q.setFromRotationMatrix(M9.extractRotation(droits[b.k][b.f==='cerveau'?1:0])).multiply(dq.setFromEuler(new T.Euler(0,0,b.f==='cerveau'?-.42:0)));const M=droits[b.k][b.anc[1]>.73?1:0],dir=[g(-1,1),g(-1,1),g(-.4,.4)],l=hypot(...dir),R9=mat9(b.q);for(let i=0;i<b.n;i++){let p;if(b.corde){const u=(i-(b.n-1)/2)*b.l;let a=b.anc[0]+dir[0]/l*u*.55+.03*sin(i*2.1),c=b.anc[1]+dir[1]/l*u*.55+.03*cos(i*1.7);p=app(M,a,c,b.anc[2]+.02*sin(i*1.3))}else{const q=b.Q[i];p=app(M,...b.anc);for(let c=0;c<3;c++)p[c]+=R9[c*3]*q[0]+R9[c*3+1]*q[1]+R9[c*3+2]*q[2]}const o=(b.i0+i)*3;for(let c=0;c<3;c++){X[o+c]=Y9[o+c]=p[c];VV[o+c]=0}}}
  mesh.visible=true;E.poser()}
 E.pas=(S,d)=>{const h=d/2;S.te+=d;reperes(S)
  for(let s=0;s<2;s++){for(const b of L){const j0=b.i0*3,j1=(b.i0+b.n)*3;if(!b.parti&&S.te>=b.dep&&b.att<1){b.parti=true;const e=droits[b.k][b.anc[1]>.73?1:0].elements,[a,c,f]=b.el,x=e[0]*a+e[4]*c+e[8]*f,y=e[1]*a+e[5]*c+e[9]*f,z=e[2]*a+e[6]*c+e[10]*f;for(let o=j0,i=0;o<j1;o+=3,i++){const w=1+.22*sin(i*2.7+b.i0);VV[o]+=x*w;VV[o+1]+=y*w;VV[o+2]+=z*w}}
    const fr=Math.exp(-h*(b.parti?.35:2.2));for(let o=j0;o<j1;o+=3){VV[o+1]-=9.81*h;for(let c=0;c<3;c++){VV[o+c]*=fr;Y9[o+c]=X[o+c];X[o+c]+=VV[o+c]*h}}
    const at=b.parti?b.att*.10:max(.5,b.att);if(at>0){const M=droits[b.k][b.anc[1]>.73?1:0],p=app(M,...b.anc);let x=0,y=0,z=0;for(let o=j0;o<j1;o+=3){x+=X[o];y+=X[o+1];z+=X[o+2]}const k=1-Math.exp(-h*at*38);x=(p[0]-x/b.n)*k;y=(p[1]-y/b.n)*k;z=(p[2]-z/b.n)*k;for(let o=j0;o<j1;o+=3){X[o]+=x;X[o+1]+=y;X[o+2]+=z}}}
   for(let n=0;n<3;n++){for(const b of L)if(b.corde)corder(b);else former(b,DUR.has(b.f)?1:n===2?.55:.40);if(n<2)pousser();for(let i=0;i<NP;i++)heurter(S,i,.22)}
   const q=1/h;for(let o=0;o<NP*3;o++)VV[o]=clamp((X[o]-Y9[o])*q,-7,7)}}
 E.poser=()=>{for(const b of L){if(!b.corde){const G=b.M,[x,y,z]=b.c||[X[b.i0*3],X[b.i0*3+1],X[b.i0*3+2]],b9=b.f==='coeur'?1+(O.battement?.()||0):1;OS[b.o0].matrixWorld.set(G[0]*b9,G[1]*b9,G[2]*b9,x,G[3]*b9,G[4]*b9,G[5]*b9,y,G[6]*b9,G[7]*b9,G[8]*b9,z,0,0,0,1);continue}
   v3.fromArray(b.nor);for(let i=0;i<b.n;i++){const o=(b.i0+i)*3,a=(b.i0+max(0,i-1))*3,c=(b.i0+min(b.n-1,i+1))*3;v1.set(X[c]-X[a],X[c+1]-X[a+1],X[c+2]-X[a+2]).normalize();v3.addScaledVector(v1,-v3.dot(v1));if(v3.lengthSq()<1e-6)v3.set(v1.y,-v1.x,.01).addScaledVector(v1,-v3.dot(v1));v3.normalize();if(!i)b.nor=v3.toArray();v2.crossVectors(v1,v3);OS[b.o0+i].matrixWorld.set(v1.x,v3.x,v2.x,X[o],v1.y,v3.y,v2.y,X[o+1],v1.z,v3.z,v2.z,X[o+2],0,0,0,1)}}}
 E.avancer=(S,d,lent=1)=>{if(E.S!==S||!mesh?.visible)return;if(S.te>7.5||S.sac)return;let r=min(d,.034)*lent;while(r>1e-5){const p=min(r,1/60);E.pas(S,p);r-=p}uSang.value=ease(clamp(S.te/1.4));E.poser()}
 E.finir=()=>{E.S=null;if(mesh)mesh.visible=false}
 E.ranger=(S,u)=>{if(E.S!==S||!mesh?.visible)return 0;if(!S.sac){S.sac=Float32Array.from(X);S.rang=L.map((_,i)=>i).sort((a,b)=>L[a].anc[1]-L[b].anc[1]||a-b)}reperes(S);let la=0
  S.rang.forEach((q,i)=>{const b=L[q],t9=clamp((u*1.45-i/L.length*.95)/.50),k=t9*t9*(3-2*t9),M=droits[b.k][b.anc[1]>.73?1:0],but=app(M,...b.anc);let x=0,y=0,z=0;for(let j=b.i0*3,e=(b.i0+b.n)*3;j<e;j+=3){x+=S.sac[j];y+=S.sac[j+1];z+=S.sac[j+2]}x/=b.n;y/=b.n;z/=b.n;if(t9>=1)la++
   const X9=mix(x,but[0],k),Y8=mix(y,but[1],k)+.52*4*t9*(1-t9),Z9=mix(z,but[2],k),r9=1-.25*k,w=t9*tau*1.2*(i%2?1:-1),c=cos(w),n=sin(w);for(let j=b.i0*3,e=(b.i0+b.n)*3;j<e;j+=3){const a=(S.sac[j]-x)*r9,h=(S.sac[j+1]-y)*r9,f=(S.sac[j+2]-z)*r9;X[j]=X9+a*c-h*n;X[j+1]=Y8+a*n+h*c;X[j+2]=Z9+f}if(!b.corde)b.c=[X9,Y8,Z9]})
  E.poser();if(u>=1)mesh.visible=false;return la}
 {const t0=O.touche;O.touche=(S,quoi,k)=>{t0?.(S,quoi,k);if(quoi==='ouvre')E.naitre(S)};const f0=O.finir;O.finir=()=>{f0();E.finir()};const a0=O.avancer;O.avancer=(d,o)=>{a0(d,o);const S=O.S;if(S?.ouvre)E.avancer(S,d,E.lent)}}
}
//@@ coup-poing.js
'use strict'
const coupPoing={on:true}
if(!R.software&&typeof fatal==='object'&&fatal.styles&&typeof empoigne==='object'&&empoigne.outils){
 const Z=coupPoing,F=fatal,A=apparat,{etape,secousse,clameur}=A.outils,{repere,ici,vers,tourne,bascule,cote9,etatDe}=empoigne.outils,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),e9=new T.Euler(),m1=new T.Matrix4()
 const VOL=1.02,LOIN=2.55,AXE=.45,LENT=.31,GLISSE=1.5,T9={decolle:.66,sol:4.02,visage:5.78,jour:1.3,haut:3.6,foule:8.70,rend:99,fin:11.3}
 Z.T=T9;Z.vol=VOL
 const style=Z.style={nom:'poing',lent:true,pres:1.52,son:'poing',coup:3.12,T:T9,
  convient:(p,q)=>Z.on&&bot&&fatal.libre()&&(p.weapon==='hands'||!p.armed)&&q.outfit!=='mannequin'&&!q.light&&!p.light&&!q.sanstete11&&armsLeft(p)>0,
  allure:S=>{const u=S.u;return u<T9.decolle-.08?.035:u<T9.sol-.12?mix(.035,LENT,etape(T9.decolle-.08,T9.decolle+.10,u)):mix(LENT,1,etape(T9.sol-.12,T9.sol+.06,u))}}
 const rebond=x=>{for(const [d,h] of [[.34,.150],[.20,.045],[.12,.012]]){if(x<d)return 4*h*(x/d)*(1-x/d);x-=d}return 0}
 agonie.poses.poing29=(p,o,A9,d)=>{
  repere(p,p.h);const D=carrure(p),TF=bascule(p)+.02,cp=cos(p.h),sp=sin(p.h),S=F.S?.q===p?F.S:null;let m=A9.mou30
  if(!m){const vu=etatDe(p).vu,loc=v=>{const x=v.x-p.x,z=v.z-p.z;return [cp*x-sp*z,v.y-p.floor,sp*x+cp*z]},b=loc(vu.b);m=A9.mou30={x:0,sol:0,vol:false,b0:[0,b[1],b[2]],f:0,vf:0,M:[0,1].map(i=>loc(vu.M[i])),VM:[0,1].map(()=>[0,0,0]),P:[0,1].map(i=>loc(vu.P[i])),VP:[0,1].map(()=>[0,0,0]),lx:b[0],racine:0,suit:0,vz:GLISSE,zs:0,o:0,tete:[0,0,0]}}
  const u=S?S.u:99,k0=ease(clamp(u/.55)),fond=D.d+.005,o0=.03+.09*k0,y0=m.b0[1]+.075*k0,z0=m.b0[2]+.05*k0;let reste=min(d,.05)
  do{const h=min(reste,1/120);reste-=h;let by,bz,o9,choc=0
   if(!m.vol&&!m.sol){o9=o0;by=y0;bz=z0;if(u>=T9.decolle){m.vol=true;m.dep=[y0+AXE*cos(o0),z0+AXE*sin(o0),o0];m.x=0}}
   else if(!m.sol){m.x+=h;const [Y0,Z0,O0]=m.dep,q=min(1,m.x/VOL),Y1=fond+AXE*cos(TF),vy=(Y1-Y0+4.9*VOL*VOL)/VOL;o9=mix(O0,tau+TF,q*(.82+.18*q));const yc=Y0+vy*q*VOL-4.9*(q*VOL)**2,zc=Z0+LOIN*q;by=yc-AXE*cos(o9);bz=zc-AXE*sin(o9);m.suit=max(0,bz-.30);if(q>=1){m.sol=1e-5;m.zf=bz;choc=1;S?.uneFois('sol',()=>Z.auSol(S))}}
   else{m.sol+=h;m.vz*=Math.exp(-h*4.2);m.zs+=m.vz*h;const r=rebond(m.sol);o9=tau+TF-.35*r;by=fond+r;bz=m.zf+m.zs;m.suit=max(0,bz-.30);for(const x of [.34,.54])if(m.sol-h<x&&m.sol>=x)S?.uneFois('sol'+x,()=>Z.auSol(S,x))}
   m.o=o9;m.B=[m.lx*(1-k0),by,bz];const s1=sin(o9),c1=cos(o9),libre=m.vol&&!m.sol,pose9=ease(clamp((m.sol-.35)/.5))
   const but=m.sol?.02:m.vol?.30:.42*k0;m.vf+=((m.sol?90:libre?30:260)*(but-m.f)-(m.sol?9:libre?4:22)*m.vf-(choc?3.2/h:0))*h;m.f=clamp(m.f+m.vf*h,-.50,m.sol?.10:.62);if(m.sol&&m.f>.099&&m.vf>0)m.vf*=-.4
   const lie=(q,v,a,mx,mn)=>{let x=q[0]-a[0],y=q[1]-a[1],z=q[2]-a[2],l=hypot(x,y,z)||1e-4;if(l>mx||l<mn){const c=l>mx?mx:mn,k=c/l;q[0]=a[0]+x*k;q[1]=a[1]+y*k;q[2]=a[2]+z*k;x/=l;y/=l;z/=l;const n=(v[0]-a[3])*x+(v[1]-a[4])*y+(v[2]-a[5])*z;if(l>mx?n>0:n<0){v[0]-=n*x;v[1]-=n*y;v[2]-=n*z}}},ancre=(c,i,a)=>{const v=m[c]?.[i]?a.map((x,j)=>(x-m[c][i][j])/h):[0,0,0];(m[c]??=[])[i]=a.slice();return v}
   for(const i of [0,1]){const s=cote9(i)
    {const q=m.M[i],v=m.VM[i],ax=s*.435,ay=.47,a=[m.B[0]+ax,m.B[1]+ay*c1,m.B[2]+ay*s1],av=ancre('a9',i,a),but=m.sol?[s*1.02,.12,m.B[2]+.24]:[m.B[0]+s*(.86+.10*sin(m.x*5+i)),a[1]-.10*c1+.12*s1,a[2]-.10*s1-.12*c1],raide=m.sol?60*pose9:libre?46:14*k0,fr=Math.exp(-h*(1.1+(m.sol?9*pose9:libre?5:7)))
     v[1]-=(libre?3.2:9.8)*h;for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*raide*h;if(libre)v[c]+=(av[c]-v[c])*min(1,4*h);v[c]*=fr;q[c]+=v[c]*h}lie(q,v,[...a,...av],.655,.50);if(q[1]<.12){q[1]=.12;if(v[1]<0)v[1]*=-.34;if(m.sol){v[0]*=Math.exp(-h*8);v[2]*=Math.exp(-h*8)}}}
    {const q=m.P[i],v=m.VP[i],a=[m.B[0]+s*.222,m.B[1]+.036*c1,m.B[2]+.036*s1],av=ancre('h9',i,a);if(!m.vol&&!m.sol){q[1]+=(.151+.05*k0-q[1])*min(1,h*30)}
     else{const L9=.60,dx=s*(.10+.05*sin(m.x*6+i*2)),w=o9+(libre?.42*sin(m.x*5.2+i*1.1)-.10:0),but=m.sol?[s*.33,.151,m.B[2]-.66]:[a[0]+dx,a[1]-L9*cos(w),a[2]-L9*sin(w)],raide=m.sol?48*pose9:90,fr=Math.exp(-h*(.8+(m.sol?9*pose9:7)));if(choc){v[1]=1.9-i*.3;v[2]=.8;v[0]+=s*.5}v[1]-=(libre?0:9.8)*h;for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*raide*h*(m.sol&&c===1?.3:1);if(libre)v[c]+=(av[c]-v[c])*min(1,6*h);v[c]*=fr;q[c]+=v[c]*h}}
     lie(q,v,[...a,...av],.71,.34);if(q[1]<.151){q[1]=.151;if(v[1]<0)v[1]*=-.28;if(m.sol){v[0]*=Math.exp(-h*7);v[2]*=Math.exp(-h*7)}}}}
  }while(reste>1e-6)
  if(!S&&m.suit>m.racine){const z9=(m.suit-m.racine)*(m.place??1);m.racine=m.suit;p.x+=sin(p.h)*z9;p.z+=cos(p.h)*z9}
  const [bx,by,bz]=m.B,r9=m.racine,en=v=>[v[0],v[1],v[2]-r9],k=m.sol?1:0;ici(o.b,bx,by,bz-r9);tourne(o.q,m.o,0,0);o.k.copy(o.q)
  {const c=m.tete,s=S?.main30||1;c[0]+=((m.sol?.10:-.62*k0)*s-c[0])*(1-Math.exp(-d*(m.sol?9:60)));o.h.setFromEuler(e9.set(m.f,c[0],-.5*c[0],'YXZ'))}
  for(const i of [0,1]){const s=cote9(i),M9=en(m.M[i]),P9=en(m.P[i]),leve=clamp((P9[1]-.151)/.25);ici(o.M[i],...M9);o.C[i].set(s*.34,-.42,.86).applyQuaternion(o.q);ici(o.P[i],...P9)
   if(m.sol)vers(o.G[i],s*.5,1,-.2);else o.G[i].set(s*.30,.10,-1).applyQuaternion(o.q)
   if(m.sol)tourne(o.F[i],mix(.55,1.05,leve),-s*.55,0);else if(m.vol)tourne(o.F[i],m.o-.35,-s*.25,0);else tourne(o.F[i],-.42*k0,-s*.2,0)}}
 const coucher=S=>{const p=S.q;if(S.couche||p.k!=='fall'||p.air||p.alt>.03)return;S.couche=max(S.u,1e-4);p.agonie={phase:'acharne',quoi:'acharne',pose:'poing29',i:0,passe:.05,ne:t,t:0,res:0,graine:3,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9};Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null})}
 const mou=S=>S.q.agonie?.mou30
 const menton=(S,o=v1)=>{const f=S.q.face;f.updateWorldMatrix(true,false);return o.set(.045*(S.main30||1),-.17,-.30).applyMatrix4(f.matrixWorld)}
 const milieu=S=>{const m=mou(S);if(!m?.B)return [0,1.25];return [m.B[2]+AXE*sin(m.o)*1.25,m.B[1]+AXE*cos(m.o)*1.25]}
 const film=A.outils.film([0,{w:1,b:[.62,.06,-.16],a:[-.34,.44,-.40],c:{rx:-.08,ry:-.42,rz:-.06,bas:.16,tx:.14,ty:.24},s:[0,.26,0,-.24]}],[1,{b:[.10,.48,-.98],a:[-.46,.22,-.10],c:{rx:-.03,ry:.36,rz:.04,bas:.05,tx:.10,pz:-.10},s:[0,.22,0,-.16]}],[1+T9.decolle,{b:[.06,.76,-.96],c:{rx:.05,ry:.48,bas:-.01}}],[1+T9.decolle+.55,{b:[.34,.96,-.44],a:[-.46,.06,-.06],c:{rx:.12,ry:.62,rz:.08,bas:-.03,tx:.24,ty:-.10},s:[0,.18,.02,-.10]}],[1+T9.sol-.2,{b:[.36,.94,-.42]}],
  [1+T9.sol+.7,{b:[.44,.02,-.36],a:[-.46,.02,-.26],c:{rx:0,ry:.05,rz:0,bas:.02,tx:.02,ty:0},s:[0,.06,.04,-.06]}],[1+T9.fin-3.1,{}],[1+T9.fin-2.75,{b:[.36,.44,-.44],a:[-.30,.36,-.44],c:{tx:-.14,bas:.03}}],[1+T9.fin-1.55,{}],[1+T9.fin-1.05,{b:[.82,1.00,-.10],a:[-.52,.0,-.16],c:{rx:.07,rz:.05,tx:.14,ty:.06,bas:-.02}}],[1+T9.fin+.4,{}])
 const calme=p=>{const e=p.elan9;if(e){e.lx=p.x;e.lz=p.z;e.vx=e.vz=0}}
 const surpris=A.outils.film([0,{w:0,b:[.558,.055,-.292],a:[-.544,.165,-.37]}],[F.T.lui+.10,{w:0}],[F.T.lui+.42,{w:1,b:[.80,.10,-.02],a:[-.76,.10,-.06],l:[-.9,-.62],c:{rx:.07,tx:.10,bas:.02}}],[F.T.lache+.4,{b:[.84,.16,.06],a:[-.80,.16,.02],c:{rx:.12,tx:.16}}],[9,{}])
 const geste=S=>{if(S.u<0){A.outils.poser(S.q,surpris,S.t);if(S.q.elan9)S.q.elan9.t=9}else if(S.q.mise9){S.q.pose=S.q.point=null;S.q.mise9=null}
 const p=S.p,u=S.u;if(p.elan9)p.elan9.t=9;calme(p);calme(S.q);S.geste=A.outils.poser(p,film,u<0?0:1+u);const m=S.geste;if(u<0){const w=etape(.30,1.1,S.t),x=etape(F.T.lache+.10,F.T.lache+F.T.arrive+.22,S.t);if(x>0){const n=film[1];m.b=m.b.map((v,i)=>mix(v,n.b[i],x*x));m.a=m.a.map((v,i)=>mix(v,n.a[i],x*x));for(const k of ['rx','ry','rz','bas','tx','ty'])m[k]=mix(m[k],n.c[k]||0,x*x)}m.w=w;for(const k of ['rx','ry','rz','bas','tx','ty'])m[k]*=w}
  if(u>=0&&u<T9.decolle+.06){menton(S,v1);p.body.updateWorldMatrix(true,false);v1.applyMatrix4(m1.copy(p.body.matrixWorld).invert());const c=[v1.x,v1.y-.055,v1.z+.085],k=1-etape(T9.decolle-.06,T9.decolle+.06,u);if(p.gaucher)c[0]=-c[0];S.colle=c.map((v,i)=>mix((S.colle||m.b)[i],v,u<.02?1:.6));m.b=m.b.map((v,i)=>mix(v,S.colle[i],k))}
  {const x=u-(T9.fin-2.7),k=clamp(x*6)*clamp((1.25-x)*4);if(k>0){m.b[0]+=.075*sin(x*38)*k;m.b[1]+=.05*sin(x*31+1)*k}}
  if(p.gaucher){const a9=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-a9[0],a9[1],a9[2]];for(const k of ['ry','rz','ty'])m[k]*=-1}
  p.pose=(A9,B9)=>{A9.lerp(v2.set(...m.a),m.w);B9.lerp(v3.set(...m.b),m.w)};p.point=null}
 {const c0=fight.corps,K9=['px','py','pz','rx','ry','rz','tx','ty','tz'];fight.corps=(p,d)=>{const o=c0?.(p,d),S=F.S,m=p.mise9;if(!o||!m||p!==S?.p||S.style!==style)return o;const w=etape(.25,1.0,S.t);for(const k of K9)o[k]=mix(o[k]||0,m[k]||0,w);return o}}
 {const k0=keyPose;keyPose=p=>{const o=k0(p),S=F.S;if(!o||p!==S?.p||S.style!==style)return o;const w=1-etape(.25,1.0,S.t);o.pos.multiplyScalar(w);o.rot.set(o.rot.x*w,o.rot.y*w,o.rot.z*w);o.tour*=w;o.sweep*=w;return o}}
 {const an=animate;animate=function(p,d){an(p,d);const S=F.S;if(S&&S.style===style&&p===S.p)p.rig.position.z*=1-etape(.25,1.0,S.t)}}
 const touffe=(q,k)=>{for(const m of [q.crin?.mesh,q.crin?.voile])if(m)m.scale.set(mix(.74,1,k),mix(.82,1,k),mix(.74,1,k))}
 style.contact=S=>{const q=S.q;S.main30=S.p.gaucher?-1:1;q.h=S.h+PI;q.dir=S.h;q.root.rotation.y=q.h;q.root.updateMatrixWorld(true);S.Qx=[q.x,q.z];{const x=q.x-S.x,z=q.z-S.z;S.Q=[x*S.av[0]+z*S.av[2],x*S.dr[0]+z*S.dr[2]]}
  S.place=1;for(let k=.4;k<=LOIN+.9;k+=.2){const x=q.x+S.av[0]*k,z=q.z+S.av[2]*k;if(hypot(x,z)>radius-1.1||abs(level(x,z)-S.sol)>.10||barrels.some(b=>(b.state==='ground'||b.state===undefined)&&hypot(b.x-x,b.z-z)<.75)){S.place=clamp((k-.7)/(LOIN+.8),.12,1);break}}
  S.dents0=false;S.C=[q.x,q.floor+1.5,q.z]
  if(typeof stupeur29==='object'&&stupeur29.mines&&q.fig?.masque){Object.assign(stupeur29.mines,{coup30:{sf:-.55,sh:.55,sa:S.main30*.5,pg:S.main30>0?-.35:1,pd:S.main30>0?1:-.35,pb:.35,m:.050,lh:.014,lb:.010,la:.16,co:-.30,bi:-S.main30*.9,av:.55,lg:.25},vol30:{sf:-.75,sh:.70,pg:-.55,pd:-.55,m:.062,lh:.013,lb:.013,la:.05,co:-.45,av:.15,lg:.55},sonne30:{sf:-.45,sh:.55,sa:.45,pg:.42,pd:-.05,m:.026,lh:.009,lb:.007,la:.16,co:.35,bi:.6,lg:.4},beat30:{sf:-.35,sh:.45,sa:-.35,pg:.10,pd:.38,m:.030,lh:.011,lb:.007,la:.24,co:.80,bi:-.3,lg:.4,jo:.7}})
   const a=T9.sol,b=T9.visage;S.mimes29=[[0,'coup30',S.main30*.10,.06,.10,.30,.8],[T9.decolle+.10,'vol30',0,.10,-.10,.22,1],[1.9,'vol30',.12,-.08,.16,.26,.6],[2.9,'vol30',-.10,.10,.05,.24,.8],[a,'sonne30',.05,.10,-.06,.36,.6],[a+.55,'sonne30',.12,.02,.16,.42,0],[b,'sonne30',-.10,.06,-.10,.44,0],[b+.45,'beat30',.10,-.02,.18,.42,0],[b+.95,'beat30',-.08,.08,.02,.46,0],[b+1.45,'beat30',0,-.05,.24,.40,0],[b+2.1,'sonne30',.06,.05,.05,.48,0]];S.cils29=[[a+.02,.16],[b+.30,.10],[b+1.30,.12],[b+2.0,.30]]}
  S.heaume30=q.outfit==='armure'&&q.head.visible&&!q.nue9?F.envoler?.(S,{tenir:true}):null;if(S.heaume30)touffe(S.q,0)}
 style.avant=(S,ds)=>{const m=mou(S);if(m){m.racine=m.suit||0;m.place=S.place;const q=S.q,k=m.racine*S.place;q.h=S.h+PI;q.x=S.Qx[0]+S.av[0]*k;q.z=S.Qx[1]+S.av[2]*k;m.suit9=k}else if(S.u>=0){S.q.h=S.h+PI;S.q.x=S.Qx[0];S.q.z=S.Qx[1]}}
 const bosse=(U,i,c,r,h,d,e=1.4)=>{U[i*3].set(c[0],c[1],c[2],h);U[i*3+1].set(1/r[0],1/r[1],1/r[2],e);U[i*3+2].set(d[0],d[1],d[2],0)}
 const joue=S=>{const o=S.q.fig,U=o?.u?.uBosse?.value;if(!U||U.length<36||!o.masque)return;const u=S.u,s=S.main30,k=u<T9.decolle?ease(clamp(u/.30))*(1+.10*sin(u*46)*Math.exp(-u*5)):Math.exp(-(u-T9.decolle)*3.4)*cos((u-T9.decolle)*17);if(u>T9.decolle+2){if(S.joue30!==2){S.joue30=2;for(const i of [9,10,11])U[i*3].w=0}return}
  bosse(U,9,[s*.085,-.165,-.235],[.135,.100,.15],.050*k,[-s*.42,.66,.62]);const w=u<T9.decolle?clamp((u-.12)/.34):1,x=mix(s*.06,-s*.16,w);bosse(U,10,[x,-.125,-.215],[.070,.095,.12],.026*k*(u<T9.decolle?.4+.6*sin(PI*min(1,w*1.3)):1),[-s*.75,.10,-.65]);bosse(U,11,[-s*.16,-.06,-.17],[.075,.11,.12],.024*k*w,[-s*.95,.10,-.25])}
 const vif=typeof sangvif==='object'?sangvif:null
 style.pas=(S,d,ds)=>{const u=S.u,q=S.q;coucher(S);joue(S)
  {const h=S.heaume30;if(h&&!h.parti){const x9=clamp(u/T9.decolle),k=1-(1-x9)**2.4,[ax,,az]=S.av,s=S.main30;h.g.position.copy(h.p0);h.g.position.x+=ax*.16*k;h.g.position.z+=az*.16*k;h.g.position.y+=.66*k;h.g.quaternion.copy(h.q0).premultiply(q1.setFromAxisAngle(v3.set(-S.dr[0],0,-S.dr[2]),.62*k));if(u>=T9.decolle){h.parti=true;h.lancer([ax*1.5*S.place+S.dr[0]*s*1.7,3.9,az*1.5*S.place+S.dr[2]*s*1.7],[S.dr[0]*-5.4+ax*2.2*s,1.6*s,S.dr[2]*-5.4+az*2.2*s])}}
   if(h&&u<T9.decolle+1.6)touffe(q,ease(clamp((u-.18)/1.0)))}
  if(u>.10&&!S.dents0){S.dents0=true;if(typeof dents29==='object'&&gore){menton(S,v1);const de=[v1.clone(),v1.clone()];m1.makeRotationY(atan2(S.av[0],S.av[2])).setPosition(S.Qx[0],S.sol,S.Qx[1]);dents29.jaillir(de,m1,[[-.62*S.main30,.10,.02,1.02],[.30*S.main30,.55,.05,1.18],[-1.05*S.main30,.75,.0,.94],[-.25*S.main30,1.30,.09,1.30],[-.70*S.main30,1.75,.05,1.42]].map(([x,z,t0,T0])=>[x,z*S.place,t0*LENT*.3,T0]),2.6)}
   if(vif?.on&&gore){menton(S,v1);for(let i=0;i<16;i++){const e=(Math.random()-.75)*1.5*S.main30,f=(Math.random()-.2)*1.1;const e9=[S.dr[0]*e+S.av[0]*f,1.6+2.0*Math.random(),S.dr[2]*e+S.av[2]*f],k9=.015+.075*Math.random();vif.jeter(v1.toArray().map((x,j)=>x+e9[j]*k9),e9,.006+.012*Math.random()**2)}}}
  if(typeof dents29==='object')dents29.avancer(ds);if(vif?.on)vif.avancer(ds);if(typeof cratere29==='object')cratere29.avancer(d)
  if(u>=T9.decolle)S.uneFois('part30',()=>{secousse?.(.45);if(q.armed&&q.weapon!=='hands'){const o=fight.unhand(q,S.h-1.0*S.main30,.6)?.flying;if(o){o.v.set(S.av[0]*1.1-S.dr[0]*.25*S.main30,-1.5,S.av[2]*1.1-S.dr[2]*.25*S.main30);o.w?.multiplyScalar(.25)}}if(hasShield(q)){q.ecu=false;signal('shield',{p:q,h:S.h-1.25*S.main30})}for(let i=0;i<22;i++){const h=i/22*tau,v=1.0+1.2*Math.random();fatal.poudre?.jette(4,S.Qx[0]+sin(h)*.3,S.sol+.08,S.Qx[1]+cos(h)*.3,sin(h)*v,.4+.9*Math.random(),cos(h)*v,.26+.22*Math.random(),.9+.6*Math.random(),0xdfe4ee,{w:.4,p:.25})}clameur?.(.5)})
  if(u>T9.foule)S.uneFois('foule',()=>{cheer(2);clameur?.(1.6)})
  if(u>T9.fin-2.7)S.uneFois('secoue30',()=>{})}
 style.geste=geste
 Z.auSol=(S,encore=0)=>{const m=mou(S),k=(m?.zf||2.4)*S.place+.98,x=S.Qx[0]+S.av[0]*k,z=S.Qx[1]+S.av[2]*k,f=encore?.35:1;secousse?.(encore?.2:.95);if(!encore&&typeof cratere29==='object')cratere29.poser(x,S.sol,z,S.h);fatal.onde29?.(S,x,z,encore?.35:.85,encore?{fentes:0,balaie:0,portee:4}:{fentes:3.2,balaie:3.4});for(let i=0;i<(encore?14:52);i++){const h=i/(encore?14:52)*tau+Math.random()*.15,v=(1.6+2.6*Math.random())*f;fatal.poudre?.jette(4,x+sin(h)*.55,S.sol+.08,z+cos(h)*.55,sin(h)*v,(.25+.9*Math.random())*f,cos(h)*v,.30+.30*Math.random(),1.0+.9*Math.random(),i%3?0xe3e6ee:0xb7a898,{w:.45,p:.28})}
  if(!encore)signal('fatal',{acte:'sol',p:S.p,q:S.q})}
 const rep=(S,v)=>{const x=v.x-S.x,z=v.z-S.z;return [x*S.av[0]+z*S.av[2],x*S.dr[0]+z*S.dr[2],v.y-S.sol]},poing=(S,o=v2)=>{const h=S.p.hands[S.p.gaucher?0:1].hand;h.updateWorldMatrix(true,false);return o.setFromMatrixPosition(h.matrixWorld)}
 style.vue=(S,O)=>{const {la,courbe,autour,sortir,D}=O,t9=S.t,u=S.u,s=S.main30||(S.p.gaucher?-1:1),P9=F.T
  if(u<0){const [l,c,y]=la(S,S.p,1),[m,e,h]=la(S,S.q,1),[fl,fc,fy]=rep(S,poing(S)),co=v=>v*s,mi=(l+m)/2,K=[[.42,...autour(2.42,3.0,.92,.12),.50,.05,1.45,54,.0,0],[.92,...autour(1.66,2.8,.50,.12),.36,.05,1.66,52,.055,0],
    [P9.moi-.10,l+1.42,c+co(1.30),y-.04,l+.02,c+.02,y+.03,30,-.03,1],[P9.moi+.20,l+1.34,c+co(1.26),y-.06,l+.02,c+.02,y+.02,28,-.03,1],[P9.moi+.62,fl+.86,fc+co(.52),fy+.10,fl,fc,fy+.01,27,-.02,1],[P9.lui-.04,fl+.78,fc+co(.48),fy+.08,fl,fc,fy+.01,25,-.02,1],[P9.lui+.12,fl+.74,fc+co(.45),fy+.07,fl,fc,fy+.01,24.5,-.02,1],[P9.lui+.14,m-1.36,e-co(1.30),h-.05,m-.17,e-co(.02),h+.01,33,.03,1],[P9.lache-.02,m-1.26,e-co(1.16),h-.07,m-.18,e-co(.02),h,30,.02,1],[P9.lache+.34,mi-.02,e-co(2.36),1.10,mi+.02,e,1.22,46,0,0],[P9.lache+P9.arrive,m-.46,e-co(1.86),1.18,m-.24,e,1.42,40,0,0]]
   S.vue0=courbe(K,t9);return sortir(S.vue0,{serre:1,k:etape(0,.62,t9),de:t9<.7,net:t9>P9.moi-.42&&t9<P9.lache+.10?(w9=>({x:w9.x,z:w9.z,y:S.sol,r:1.5}))(t9<P9.lui+.1?S.p:S.q):null},1)}
  const L1=S.Q[0],G=S.Q[1],[z9,y9]=milieu(S),k=S.place,F9=T9,X=L1+z9,c=-s,fin9=L1+(LOIN+.72)*k,W=L1-(style.pres||1.22)
  if(u>F9.sol+.25){const H=la(S,S.q,1);S.tete30=S.tete30?S.tete30.map((v,i)=>mix(v,H[i],.12)):H}const [hl,hc,hh]=S.tete30||[fin9+1.15,G,.50],pr=max(1,D(1.0,36)/1.54),h9=max(1,D(3.0,44)/3.2)
  const K=[[0,L1-.46,G+1.86*c,1.18,L1-.24,G,1.42,40,0,0],[.26,L1-.62,G+1.60*c,1.24,L1-.14,G+.02*c,1.50,40,.01*c,0],[F9.decolle,L1-.66,G+1.52*c,1.12,L1-.08,G,1.64,42,.02*c,0],
   [F9.decolle+.50,L1-.62,G+1.98*c,.62,L1+.15*k,G,1.95,52,.03*c,0],[1.95,L1+.10*k,G+2.62*c,.42,L1+.95*k,G,1.95,54,.03*c,0],[2.75,L1+.95*k,G+2.90*c,.46,L1+1.65*k,G,1.55,54,.01*c,0],[3.45,L1+1.75*k,G+2.90*c,.50,L1+2.25*k,G,.95,52,0,0],[F9.sol,L1+2.30*k,G+2.62*c,.44,L1+2.70*k,G,.45,50,0,0],[F9.sol+.34,fin9-.10,G+2.30*c,.66,fin9+.20,G,.40,50,0,0],[F9.sol+1.02,hl-.80-2.05*h9,hc+.62*c*h9,hh+2.75*h9,hl-.80,hc,hh-.25,44,0,0],[F9.sol+1.36,hl-.80-1.86*h9,hc+.50*c*h9,hh+2.66*h9,hl-.76,hc,hh-.22,44,0,0],
   [F9.visage-.10,hl-.62,hc+.42*c,hh+1.30*pr,hl-.04,hc,hh,37,0,0],[F9.visage+.6,hl-.50,hc+.16*c,hh+1.22*pr,hl-.03,hc,hh,36,0,0],[F9.fin-3.1,hl-.44,hc-.02*c,hh+1.12*pr,hl-.02,hc,hh,35,0,0],
   [F9.fin-2.50,hl+.40,hc+1.30*c,1.60,hl-1.2,hc,.50,43,0,0],[F9.fin-1.8,hl+.55,hc+1.62*c,.86,W+1.5,G+.30*c,.86,43,0,0],[F9.fin-1.0,hl+.44,hc+1.54*c,.56,W+1.0,G+.22*c,1.04,35,0,0],[F9.fin,hl+.30,hc+1.46*c,.50,W+.8,G+.18*c,1.12,31,0,0]],V9=courbe(K,u)
  {const w=etape(F9.decolle-.05,F9.decolle+.4,u)*(1-etape(F9.sol+.05,F9.sol+.5,u));V9[3]=mix(V9[3],X,w*.85);V9[5]=mix(V9[5],y9,w*.85)}
  {const w=1-ease(clamp(u/.30));if(w>0&&S.vue0){const a=S.vue0;for(let i=0;i<8;i++)V9[i]+=(a[i]-K[0][i+1])*w}}
  return sortir(V9,{serre:1-etape(F9.decolle+.6,F9.decolle+1.5,u),dessus:1,biais:0},1,true)}
 F.styles.push(style)
 style.fin=S=>{const h=S.heaume30;if(h&&!h.parti){h.parti=true;h.lancer([S.av[0]*1.4,2.2,S.av[2]*1.4],[S.dr[0]*-4,1,S.dr[2]*-4])}touffe(S.q,1);const U=S.q.fig?.u?.uBosse?.value;if(U&&S.joue30!==2)for(const i of [9,10,11])U[i*3].w=0}
 listeners.push(name=>{if(name==='round'||name==='town'){if(typeof sangvif==='object')sangvif.finir?.()}})
 {const B=typeof bande18==='object'?bande18:null;if(B){B.fiches.poing=[style.coup,15.9,1.24];const v0=B.aVenir,nu=p=>p&&(p.weapon==='hands'||!p.armed);B.aVenir=()=>{const L=v0();if(Z.on&&F.on&&bot&&fatal.libre()&&!roam?.active&&(nu(a)||nu(b))&&!L.includes('poing'))L.unshift('poing');return L}}}
 for(const n of ['eclair','etincelles']){const f0=fumees[n];if(f0)fumees[n]=(...r)=>F.S?.style&&F.S.u<T9.decolle+.2?0:f0(...r)}
 {const c0=contacts;contacts=(...r)=>{if(!F.S?.style)return c0(...r);for(const p of fighters)terrain(p)}}
}
//@@ coup-cote.js
'use strict'
const coupCote={on:true}
if(!R.software&&typeof fatal==='object'&&fatal.styles&&typeof tronc10==='object'&&tronc10.tailler&&typeof empoigne==='object'&&empoigne.outils){
 const Z=coupCote,F=fatal,A=apparat,{etape,secousse,clameur}=A.outils,{repere,ici,vers,tourne,bascule,cote9,etatDe}=empoigne.outils,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),e9=new T.Euler(),m1=new T.Matrix4(),un=V(1,1,1)
 const T9={decolle:.16,passe:.16,arret:.46,repit:2.45,ligne:3.50,glisse:4.30,quitte:5.20,sol:5.88,jambes:7.20,genoux:7.72,tombe:8.40,haut:9.10,foule:8.80,rend:99,fin:12.10},Y=tronc10.y,AU=.62
 Z.T=T9
 const style=Z.style={nom:'cote',lent:true,pres:1.62,son:'cote',coup:3.53,T:T9,
  convient:(p,q)=>Z.on&&bot&&fatal.libre()&&gore&&saignee.on&&p.armed&&blades.has(p.weapon)&&(!p.geste||p.geste==='revers')&&q.chair&&q.outfit!=='mannequin'&&!q.light&&!p.light&&!q.tronc10&&!q.sanstete11,
  allure:S=>{const u=S.u;return u<T9.glisse?.035:u<T9.sol-.1?.30:mix(.30,1,etape(T9.sol-.1,T9.sol+.1,u))}}
 const poserBas=C=>{C.M.compose(C.b,C.q,C.e);C.G.matrix.copy(C.M);C.G.matrixWorldNeedsUpdate=true}
 Z.poserBas=poserBas
 const couper=Z.couper=p=>{
  if(p.tronc10)return p.tronc10;const o=tronc10.tailler(p),t0=p.shorts.children;p.root.updateMatrixWorld(true);const G=new T.Group(),C={b:V(),q:new T.Quaternion(),e:V(1,1,1),M:p.body.matrixWorld.clone(),G};C.M.decompose(C.b,C.q,C.e);G.matrixAutoUpdate=false;G.name='bassin31';world.add(G)
  const T8={entier:t0[0].geometry,L:[],pts:o.pts,bassin:C,vus:[t0[0].visible,p.shorts.visible]},mettre=(par,g,mat)=>{const m=new T.Mesh(g,mat);m.castShadow=m.receiveShadow=true;par.add(m);return m}
  mettre(G,o.bas,p.skinMat);if(o.ceintBas)mettre(G,o.ceintBas,p.hard);const faces=typeof coupePlate==='object'?coupePlate.faces(p,o):null;if(faces){G.add(faces[0]);C.coupe=faces[0];T8.faces=faces}else{C.coupe=mettre(G,o.capBas,saignee.matiereCoupe);C.coupe.position.y=Y}
  if(p.outfit==='armure')setJoint(p,'body',null);p.shorts.visible=t0[0].visible=true;t0[0].geometry=o.haut
  const haut=(g,mat)=>{const m=mettre(p.body,g,mat);T8.L.push(m);return m};if(o.ceintHaut)haut(o.ceintHaut,p.hard);if(faces){p.body.add(faces[1]);T8.L.push(faces[1]);T8.coupe=faces[1]}else{const ch=T8.coupe=haut(o.capHaut,saignee.matiereCoupe);ch.position.y=Y;ch.rotation.x=PI}
  p.tronc10=T8;corpsNu.torse?.(p);poserBas(C);return T8}
 const recoller=Z.recoller=p=>{const T8=p.tronc10;if(!T8?.bassin)return;for(const m of T8.L)m.removeFromParent();T8.bassin.G.removeFromParent();const t0=p.shorts.children;t0[0].geometry=T8.entier;[t0[0].visible,p.shorts.visible]=T8.vus;p.tronc10=null;corpsNu.torse?.(p);if(p.outfit==='armure')setJoint(p,'body',identity);ranger();if(ruban)ruban.m.removeFromParent();p.regard18=null}
 const rebond=x=>{for(const [d,h] of [[.30,.085],[.17,.026],[.10,.007]]){if(x<d)return 4*h*(x/d)*(1-x/d);x-=d}return 0}
 const base=(x,y,z,o=q3)=>{const X=v1.set(...x),Y9=v2.set(...y),Z9=v3.set(...z);return o.setFromRotationMatrix(m1.makeBasis(X,Y9,Z9))}
 agonie.poses.cote31=(p,o,A9,d)=>{
  repere(p,p.h);const D=carrure(p),cp=cos(p.h),sp=sin(p.h),S=F.S?.q===p?F.S:null,e=A9.sens31||1;let m=A9.mou31
  if(!m){const vu=etatDe(p).vu,loc=v=>{const x=v.x-p.x,z=v.z-p.z;return [cp*x-sp*z,v.y-p.floor,sp*x+cp*z]};m=A9.mou31={b0:loc(vu.b),M0:[0,1].map(i=>loc(vu.M[i])),P0:[0,1].map(i=>loc(vu.P[i])),M:[0,1].map(i=>loc(vu.M[i])),VM:[0,1].map(()=>[0,0,0]),f:0,vf:0,t:0,h:[0,0,0],u:0}}
  const u=m.u=S?S.u:m.u+d,fond=D.d+.012,by0=m.b0[1],bx0=m.b0[0],bz0=m.b0[2],lerp=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k))
  const G0=T9.glisse,G1=T9.quitte,G2=T9.sol,k1=clamp((u-G0)/(G1-G0)),k2=clamp((u-G1)/(G2-G1)),fini=u>=G2,leve=.66*etape(G2+.34,G2+.92,u)*(1-etape(T9.tombe+.30,T9.tombe+.56,u))+.03*sin(u*9)*etape(G2+.6,G2+.9,u)*(1-etape(T9.tombe+.2,T9.tombe+.4,u)),x1=.30*k1*k1,r1=.24*k1*k1,TF=p.tronc10?.fin31||0
  const X9=e*(AU-Y+.02),Z9=-.30,qa=tourne(q1,.05*k1,0,-e*r1),qb=(base([0,0,-e],[e,.02,0],[0,-1,0]),q3).clone().premultiply(tourne(q2,0,0,0))
  let bx,by,bz,Q;const xa=bx0+e*x1+e*.012*etape(T9.ligne,T9.ligne+.2,u),ya=by0-.006*k1;if(k2<=0){bx=xa;by=ya;bz=bz0;Q=qa}
  else{const w=k2**1.35,t9=k2;bx=mix(xa,X9,k2*.9+.1*k2*k2);bz=mix(bz0,Z9,k2);by=mix(ya,fond,t9*t9)+.16*t9*(1-t9);Q=qa.clone().slerp(qb,ease(w)*.35+w*.65);if(fini){const a=leve;bx=e*(AU+.02)-e*Y*cos(a)-e*fond*sin(a);by=fond*cos(a)-Y*sin(a)+rebond(u-G2);Q=(base([0,0,-e],[e*cos(a),sin(a),0],[e*sin(a),-cos(a),0]),q3).clone().premultiply(tourne(q2,0,0,0))}}
  if(fini&&!m.sol){m.sol=true;S?.uneFois('sol',()=>Z.auSol(S))}
  ici(o.b,bx,by,bz);o.q.copy(Q);const inv=q2.copy(R0q(p)).invert().multiply(Q)
  {let bf=0,by9=0,bz9=0;if(u<T9.repit)bf=-.05;else if(u<T9.ligne)bf=.02;else if(u<G0)bf=-.52*etape(T9.ligne,T9.ligne+.35,u);else if(!fini)bf=mix(-.52,.35,k2);else{const x=u-G2;bf=x<.34?.10:-.16*etape(.34,.95,x)*(1-etape(T9.tombe+.26-G2,T9.tombe+.5-G2,x))+.06*etape(T9.tombe+.4-G2,T9.tombe+.7-G2,x);by9=0}
   m.vf+=((fini?95:60)*(bf-m.f)-(fini?11:12)*m.vf-(fini&&!m.choc?(m.choc=true,2.2/max(d,.004)):0))*min(d,.033);m.f=clamp(m.f+m.vf*min(d,.033),-.62,.42);o.h.setFromEuler(e9.set(m.f,by9,bz9,'YXZ'))}
  let reste=min(d,.05);do{const h=min(reste,1/120);reste-=h;for(const i of [0,1]){const s=cote9(i),q=m.M[i],v=m.VM[i],a=v1.set(s*.435,.47,0).applyQuaternion(inv);const ax=bx+a.x,ay=by+a.y,az=bz+a.z;let but,raide,fr
    if(u<G0){const k=etape(T9.ligne+.1,T9.ligne+.6,u);but=lerp(m.M0[i],[s*.40,.62,-.40],.55*k);raide=60;fr=9}
    else if(!fini){const w=clamp((u-G0)/.35),b=[s*.62,.62+.30*sin(u*13+i*2.4),-.12+.22*cos(u*13+i*2.4)];const c=v2.set(...b).applyQuaternion(inv);but=[bx+c.x,by+c.y+.25*k2,bz+c.z];raide=mix(20,70,w)*(1-.6*k2);fr=7}
    else{const j=etape(G2+.30,G2+.70,u)*(1-etape(T9.tombe+.28,T9.tombe+.5,u)),c=v2.set(s*mix(.92,.66,j),mix(.40+.12*i,.30,j),mix(-.02,.30,j)).applyQuaternion(inv);but=[bx+c.x,.12,bz+c.z];raide=mix(60*ease(clamp((u-G2-.25)/.5)),130,j);fr=1.2+9*ease(clamp((u-G2-.25)/.5));v[1]-=9.8*h}
    const f9=Math.exp(-h*fr);for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*raide*h;v[c]*=f9;q[c]+=v[c]*h}
    let x=q[0]-ax,y=q[1]-ay,z=q[2]-az,l=hypot(x,y,z)||1e-4;const L9=clamp(l,.26,.655);if(L9!==l){const c=L9/l;q[0]=ax+x*c;q[1]=ay+y*c;q[2]=az+z*c}if(q[1]<.12){q[1]=.12;if(v[1]<0)v[1]*=-.3;v[0]*=Math.exp(-h*8);v[2]*=Math.exp(-h*8)}}}while(reste>1e-6)
  for(const i of [0,1]){const s=cote9(i);ici(o.M[i],...m.M[i]);o.C[i].set(s*.6,-.55,.6).applyQuaternion(o.q)}
  const C=p.tronc10?.bassin,J0=T9.jambes,J1=T9.genoux,J2=T9.tombe,g1=ease(clamp((u-J0)/(J1-J0))),g2=clamp((u-J1)/(J2-J1)),w2=g2*g2*(1.35-.35*g2),tr=clamp((u-G1)/.5)*(1-g1),pousse=.05*sin(PI*clamp((u-G0)/1.3))
  const px=bx0-e*pousse+tr*.020*sin(u*8.3),py=mix(mix(by0,.455,g1),.235,w2)-tr*.014*abs(sin(u*10.1))+(g2>=1?.6*rebond(u-J2):0),pz=mix(mix(bz0,-.02,g1),-.40,w2)+tr*.018*sin(u*6.1+1)
  if(C){ici(C.b,px,py,pz);tourne(C.q,.10*g1*(1-w2)-1.36*w2+tr*.03*sin(u*7),0,e*.05*tr*sin(u*5.2)+e*.10*g1*(1-w2));o.k.copy(C.q);poserBas(C)}else o.k.copy(o.q)
  for(const i of [0,1]){const s=cote9(i),P0=m.P0[i],g=i===(e>0?0:1)?ease(clamp((u-J0)/(J1-J0)*1.35)):ease(clamp((u-J0)/(J1-J0)*1.35-.35));const arr=[s*.25,.17,mix(.36,.30,w2)+.08*(i?1:0)*w2],q=lerp(P0,arr,g);q[1]+=.05*sin(PI*g);ici(o.P[i],...q);vers(o.G[i],s*mix(.22,.10,g),mix(.10,-.55,g),-1);tourne(o.F[i],-1.75*g,-s*.16,0)}
  if(g1>0)S?.uneFois('genoux',()=>{fumees.poussiere?.(p.x,p.floor,p.z,{n:6,v:1.0,taille:.3,force:.4,haut:.3})})
  if(g2>=1)S?.uneFois('basausol',()=>Z.basAuSol?.(S))}
 const R0q=p=>tourne(q3,0,0,0)
 const coucher=S=>{const p=S.q;if(S.couche||p.k!=='fall'||p.air||p.alt>.03)return;S.couche=max(S.u,1e-4);p.agonie={phase:'acharne',quoi:'acharne',pose:'cote31',i:0,passe:.05,ne:t,t:0,res:0,graine:3,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9,sens31:S.sens31};Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null})}
 const NC=5,NN=11,NT=40,NA=12,CORDES=[[-.13,.13,1.02,.040],[.10,.17,1.16,.037],[.02,.05,.92,.043],[-.04,.22,1.30,.034],[.17,.04,1.10,.036]]
 const cordes=Z.cordes={m:null,X:new Float32Array(NC*NN*3),O:new Float32Array(NC*NN*3),vif:false}
 {const n=NC*NT*NA,P=new Float32Array(n*3),N=new Float32Array(n*3),C9=new Float32Array(n*3),L=new Float32Array(n).fill(.16),I=[],teintes=[0xe98f92,0xd9777d,0xf0a5a2,0xc9666f,0xe08489].map(x=>new T.Color(x))
  for(let c=0;c<NC;c++)for(let i=0;i<NT;i++)for(let k=0;k<NA;k++){const o=(c*NT+i)*NA+k,q=teintes[c],a=k/NA*tau,v=(.84+.16*cos(a))*(1+.07*sin(i*2.1+c));C9[o*3]=q.r*v;C9[o*3+1]=q.g*v;C9[o*3+2]=q.b*v;if(i<NT-1){const b=(c*NT+i)*NA+(k+1)%NA;I.push(o,b,o+NA,b,b+NA,o+NA)}}
  const g=new T.BufferGeometry();for(const [k,A9,w] of [['position',P,3],['normal',N,3],['color',C9,3],['luit',L,1]])g.setAttribute(k,new T.BufferAttribute(A9,w));g.setIndex(I);g.boundingSphere=new T.Sphere(V(),99);if(typeof coupePlate==='object'&&coupePlate.matieres){const m=cordes.m=new T.Mesh(g,coupePlate.matieres[1]);m.frustumCulled=false;m.castShadow=m.receiveShadow=true;m.visible=false;m.name='boyaux31';world.add(m)}}
 const bout=(M,c,y,o)=>o.set(CORDES[c][0],Y+y,-CORDES[c][1]).applyMatrix4(M),inv0=new T.Matrix4(),inv1=new T.Matrix4()
 const derouler=(S,p,ds)=>{const Q=cordes,{X,O}=Q,T8=p.tronc10;if(!Q.m||!T8?.bassin)return;const M0=T8.bassin.M,M1=p.body.matrixWorld,F9=T8.faces?.rayons?T8.faces.rayons.reduce((a,b)=>a+b)/T8.faces.rayons.length:.38
  if(!Q.vif){Q.vif=true;Q.m.visible=true;for(let c=0;c<NC;c++){bout(M0,c,-.05,v1);bout(M1,c,.05,v2);for(let i=0;i<NN;i++){v3.copy(v1).lerp(v2,i/(NN-1));const o=(c*NN+i)*3;X[o]=O[o]=v3.x;X[o+1]=O[o+1]=v3.y;X[o+2]=O[o+2]=v3.z}}}
  inv0.copy(M0).invert();inv1.copy(M1).invert();const sol=S?S.sol:p.floor;let reste=min(ds,.05);while(reste>1e-5){const h=min(reste,1/90);reste-=h;const fr=Math.exp(-h*1.6)
   for(let c=0;c<NC;c++){const o0=c*NN*3,r=CORDES[c][3];for(let i=1;i<NN-1;i++){const o=o0+i*3;for(let k=0;k<3;k++){const x=X[o+k],v=(x-O[o+k])*fr;O[o+k]=x;X[o+k]=x+v-(k===1?9.8*h*h:0)}}
    bout(M0,c,-.05,v1);bout(M1,c,.05,v2);const long9=min(CORDES[c][2],1.12*v1.distanceTo(v2)+.03),l=long9/(NN-1);for(let n=0;n<7;n++){for(let k=0;k<3;k++){X[o0+k]=v1.getComponent(k);X[o0+(NN-1)*3+k]=v2.getComponent(k)}
     for(let i=0;i<NN-1;i++){const a=o0+i*3,b=a+3,x=X[b]-X[a],y=X[b+1]-X[a+1],z=X[b+2]-X[a+2],d=hypot(x,y,z)||1e-5,e=(d-l)/d*.5,wa=i?1:0,wb=i<NN-2?1:0,w=2/(wa+wb||1);X[a]+=x*e*wa*w;X[a+1]+=y*e*wa*w;X[a+2]+=z*e*wa*w;X[b]-=x*e*wb*w;X[b+1]-=y*e*wb*w;X[b+2]-=z*e*wb*w}
     if(n%3===2)for(let i=1;i<NN-1;i++){const o=o0+i*3;v3.set(X[o],X[o+1],X[o+2]);for(const [M,In,s] of [[M0,inv0,1],[M1,inv1,-1]]){const q=v3.clone().applyMatrix4(In),R9=hypot(q.x,q.z),e=(q.y-Y)*s;if(R9<F9+r*.6&&e<r*.9&&e>-.34){if(R9>F9-.05&&e<-.03){const k=(F9+r*.6)/(R9||1);q.x*=k;q.z*=k}else q.y=Y+s*r*.9;v3.copy(q.applyMatrix4(M))}}X[o]=v3.x;X[o+1]=max(v3.y,sol+r*.85);X[o+2]=v3.z;if(X[o+1]<=sol+r*.86){O[o]+=(X[o]-O[o])*.35;O[o+2]+=(X[o+2]-O[o+2])*.35}}}}}
  const g=Q.m.geometry,P=g.attributes.position.array,N=g.attributes.normal.array,pt=(c,u,o)=>{const x=clamp(u*(NN-1),0,NN-1.0001),i=x|0,f=x-i,q=j=>(c*NN+clamp(j,0,NN-1))*3;for(let k=0;k<3;k++){const a=X[q(i-1)+k],b=X[q(i)+k],e=X[q(i+1)+k],d=X[q(i+2)+k];o[k]=.5*(2*b+(e-a)*f+(2*a-5*b+4*e-d)*f*f+(3*b-a-3*e+d)*f*f*f)}return o},A9=[0,0,0],B9=[0,0,0],D9=[0,0,0]
  for(let c=0;c<NC;c++){let nx=0,ny=1,nz=0;for(let i=0;i<NT;i++){const u=i/(NT-1);pt(c,max(0,u-.012),A9);pt(c,min(1,u+.012),B9);pt(c,u,D9);let tx=B9[0]-A9[0],ty=B9[1]-A9[1],tz=B9[2]-A9[2],l=hypot(tx,ty,tz)||1;tx/=l;ty/=l;tz/=l;let e=nx*tx+ny*ty+nz*tz;nx-=e*tx;ny-=e*ty;nz-=e*tz;l=hypot(nx,ny,nz);if(l<.02){nx=tz;ny=0;nz=-tx;l=hypot(nx,nz)||1}nx/=l;ny/=l;nz/=l;const bx=ty*nz-tz*ny,by=tz*nx-tx*nz,bz=tx*ny-ty*nx,r=CORDES[c][3]*(1+.13*sin(u*52+c*2)+.05*sin(u*23+c));for(let k=0;k<NA;k++){const a=k/NA*tau,ca=cos(a),sa=sin(a),o=((c*NT+i)*NA+k)*3,x=nx*ca+bx*sa,y=ny*ca+by*sa,z=nz*ca+bz*sa;P[o]=D9[0]+x*r;P[o+1]=D9[1]+y*r;P[o+2]=D9[2]+z*r;N[o]=x;N[o+1]=y;N[o+2]=z}}}
  g.attributes.position.needsUpdate=g.attributes.normal.needsUpdate=true}
 const ranger=()=>{cordes.vif=false;if(cordes.m)cordes.m.visible=false}
 let ruban=null;const encre=typeof dedans==='object'&&dedans.matiere?dedans.matiere(false):null;if(encre)Object.assign(encre,{polygonOffset:true,polygonOffsetFactor:-12,polygonOffsetUnits:-12})
 const tracer=(p,k)=>{const F9=p.tronc10?.faces,A9=F9?.large||F9?.rayons;if(!A9||!coupePlate.matieres)return;if(!ruban||ruban.de!==A9){ruban?.m.removeFromParent();const n=A9.length,P=[],N=[],C9=[],L=[],I=[];for(let i=0;i<n;i++){const a=i/n*tau,r=A9[i];for(const [e,y,q] of [[-.002,.011,.45],[.006,.0045,.95],[.006,-.0045,.85],[-.002,-.012,.4]]){P.push((r+e)*sin(a),Y+y*(1+.35*sin(i*.9)*sin(i*.37)),-(r+e)*cos(a));N.push(sin(a),y*24,-cos(a));C9.push(.62*q,.008*q,.018*q);L.push(.30)}}for(let i=0;i<n;i++)for(let j=0;j<3;j++){const o=i*4+j,b=((i+1)%n)*4+j;I.push(o,b,o+1,b,b+1,o+1)}
   const g=new T.BufferGeometry();for(const [q,A,w] of [['position',P,3],['normal',N,3],['color',C9,3],['luit',L,1]])g.setAttribute(q,new T.Float32BufferAttribute(A,w));g.setIndex(I);g.computeBoundingSphere();ruban={de:A9,m:new T.Mesh(g,encre),n:I.length};ruban.m.name='trait31'}
  const m=ruban.m,G=p.tronc10.bassin.G;if(m.parent!==G)G.add(m);m.visible=k>.001;m.geometry.setDrawRange(0,Math.floor(ruban.n/18*clamp(k))*18)}
 const YEUX=[[0,0,0,.10,.55],[T9.repit-.02,0,0,.10,.55],[T9.repit+.12,-.05,.0,.52,.1],[T9.repit+.34,.09,.0,.95,-.15],[T9.repit+.58,-.09,.01,.95,-.15],[T9.repit+.80,.0,.02,.50,-.50],[T9.ligne-.02,.0,.02,.46,-.50],[T9.ligne+.10,.0,.0,.95,-.2],[T9.ligne+.30,.0,-.10,1.15,-.25],[T9.ligne+.62,.0,-.12,1.45,-.55],[T9.glisse,.0,-.11,1.5,-.7],[T9.quitte,.05,.02,1.55,-.8],[T9.sol,.0,.0,.10,.3],[T9.sol+.4,0,0,.5,0]]
 const regarder=S=>{const p=S.q,u=S.u;if(u>T9.sol+.4){p.regard18=null;return}let i=0;while(i<YEUX.length-2&&u>YEUX[i+1][0])i++;const a=YEUX[i],b=YEUX[i+1],k=ease(clamp((u-a[0])/(b[0]-a[0])*1.6));p.regard18=[1,2,3,4,5].map(j=>j<5?mix(a[j],b[j],k):0)}
 const sillon=(()=>{const m=60,P=[],C9=[],I=[],mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});for(let i=0;i<=m;i++){const u=i/m,a=mix(-1.95,1.75,u),h=Math.pow(sin(PI*Math.pow(u,.8)),.7),re=mix(1.18,1.66,u),ri=re-.02-.46*h;for(const [r,q] of [[ri,0],[mix(ri,re,.62),.10*h],[mix(ri,re,.90),.42*h],[re-.012,1.05*h],[re+.014,0]]){P.push(r*sin(a),0,-r*cos(a));C9.push(q*.93,q*.97,q)}if(i<m)for(let k=0;k<4;k++){const o=i*5+k;I.push(o,o+1,o+5,o+1,o+6,o+5)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C9,3));g.setIndex(I);g.boundingSphere=new T.Sphere(V(),2);const o=new T.Mesh(g,mat);o.visible=false;o.name='sillon31';o.renderOrder=4;world.add(o);F.metaux?.push?.(mat);return {o,mat,n:m*24}})()
 const trancher=S=>{const u=S.u,o=sillon.o,k=clamp(u/.13),e=u<.42?1:Math.exp(-(u-.42)*3.4);o.visible=u>=0&&e>.02;if(!o.visible)return;const s=S.sens;o.position.set(S.Qx[0],S.sol+.93,S.Qx[1]);o.rotation.set(0,S.h,0);o.rotateZ(.24*s);o.scale.set(s*(1+.05*u),1,1+.05*u);sillon.mat.opacity=.95*e;const n=Math.floor(sillon.n/24*k)*24;o.geometry.setDrawRange(0,n)}
 const venter=(S,ds)=>{const u=S.u,p=S.p,J=F.poudre;if(!J)return;if(u<.34){S.vent31=(S.vent31||0)+ds*260;while(S.vent31>1){S.vent31-=1;const c=(Math.random()-.5)*.7,v=2.2+3.4*Math.random();J.jette(4,p.x+S.dr[0]*c-S.av[0]*.3*Math.random(),S.sol+.06+.35*Math.random()**2,p.z+S.dr[2]*c-S.av[2]*.3*Math.random(),S.av[0]*v+S.dr[0]*c*2,.2+.7*Math.random(),S.av[2]*v+S.dr[2]*c*2,.34+.52*Math.random(),.7+.9*Math.random(),0xf4f7ff,{w:.62,p:.40})}}
  else if(u<T9.glisse){S.vent31=(S.vent31||0)+ds*42;while(S.vent31>1){S.vent31-=1;const l=-3.2+2*Math.random(),c=(Math.random()-.5)*4.6,v=3.0+2.4*Math.random();J.jette(4,S.Qx[0]+S.av[0]*l+S.dr[0]*c,S.sol+.05+.22*Math.random(),S.Qx[1]+S.av[2]*l+S.dr[2]*c,S.av[0]*v,.05+.18*Math.random(),S.av[2]*v,.40+.60*Math.random(),1.4+.9*Math.random(),0xf1f5ff,{w:.50,p:.10})}}}
 const vif=typeof sangvif==='object'?sangvif:null
 const jet=(M,n,force,haut,ouvert=1)=>{if(!vif?.on||!gore)return;v3.setFromMatrixPosition(M);for(let i=0;i<n;i++){const a=Math.random()*tau,r=.05+.22*Math.random();v1.set(r*sin(a),Y+.03,-r*cos(a)).applyMatrix4(M);v2.set(sin(a)*ouvert*(.3+.9*Math.random())*force,haut*(.55+.6*Math.random()),-cos(a)*ouvert*(.3+.9*Math.random())*force).transformDirection(M).multiplyScalar(hypot(ouvert*force,haut));vif.jeter(v1.toArray(),v2.toArray(),.008+.016*Math.random()**2)}}
 const flaque=e=>(trait,coulee,v)=>{const g=ease(clamp(v/1.1)),r=mix(.04,.40,g);trait(e*.30,-.12,e*.62,-.24,r,r*.92,.08);trait(e*.02,-.10,e*.30,-.12,r*.62,r,.08);trait(e*.62,-.24,e*1.18,-.30,r*.86,r*.62,.08);for(const [x,z,a,L,co,w0,w1,rb,re] of [[.30,-.10,-1.75,.70,.4,.12,.046,.074,.0],[.55,-.22,-1.25,.62,-.5,.11,.042,.066,.06],[.95,-.30,-.95,.52,.4,.10,.038,.060,.10],[1.15,-.30,.10,.44,-.3,.09,.034,.056,.16],[.80,-.24,1.35,.50,.35,.10,.040,.062,.05],[.35,-.08,1.75,.58,-.4,.11,.044,.070,.03],[.0,-.10,2.65,.52,.4,.10,.038,.062,.12],[-.02,-.12,-2.65,.46,-.35,.09,.036,.058,.18]]){const u=1-Math.pow(1-clamp((v-.15-re)/1.0),3);if(u>0)coulee(e*x,z,e>0?a:PI-a,L+r*.75,co*e,w0,w1,rb,u)}}
 const film=A.outils.film([0,{w:0,b:[.60,.16,.10],a:[-.42,.11,-.34],l:[-1.9,-.10],c:{rx:.10,ry:-.55,rz:-.04,bas:.15,tx:.10,ty:.42},s:[-.05,.20,.05,-.30]}],[1,{w:1}],[1+T9.passe*.5,{b:[.40,.22,-.52],a:[-.62,.16,.10],l:[.2,-.06],c:{rx:.20,ry:.10,bas:.20},s:[-.06,.40,.05,-.42],v:1}],[1+T9.arret,{b:[-.34,.34,-.44],a:[-.66,.22,.24],l:[1.55,.04],c:{rx:.24,ry:.70,rz:.03,bas:.22,tx:.06,ty:-.46},s:[-.10,-.42,.08,.40]}],[1+T9.ligne,{c:{rx:.22,ry:.66,bas:.215}}],
  [1+T9.ligne+.5,{b:[-.06,.14,-.50],a:[-.60,.10,.02],l:[.9,-.30],c:{rx:.10,ry:.30,bas:.13,ty:-.20},s:[-.08,-.26,.06,.26]}],[1+T9.glisse-.10,{b:[.56,.26,-.26],a:[-.56,.06,-.10],l:[-1.0,.20],c:{rx:.02,ry:-.10,bas:.05,ty:0},v:1}],[1+T9.glisse+.12,{b:[.60,.02,-.18],l:[-.95,-.52],c:{rx:.03,ry:-.12,bas:.04},s:[-.05,-.10,.05,.10],v:1}],[1+T9.fin-2.4,{}],[1+T9.fin-1.4,{b:[.58,.0,-.22],l:[-.60,-.46],c:{rx:-.02,ry:.0,bas:0,ty:.55,tx:.02}}],[1+T9.fin+.3,{}])
 const calme=p=>{const e=p.elan9;if(e){e.lx=p.x;e.lz=p.z;e.vx=e.vz=0}}
 const geste=S=>{const p=S.p,u=S.u;if(p.elan9)p.elan9.t=9;calme(p);calme(S.q);const m=S.geste=A.outils.poser(p,film,u<0?0:1+u)
  if(u<0){const w=etape(.25,1.15,S.t),x=.8*etape(F.T.lache+.16,F.T.lache+F.T.arrive+.20,S.t)**2,o=film[0],n=film[2];m.b=o.b.map((v,i)=>mix(v,n.b[i],x));m.a=o.a.map((v,i)=>mix(v,n.a[i],x));for(const k of ['rx','ry','rz','bas','tx','ty'])m[k]=mix(o.c[k]||0,n.c[k]||0,x)*w;m.w=w;p.point=o.l.map((v,i)=>mix(i?.44:-.337,mix(v,n.l[i],x),w));m.s=w>.4?o.s:null}
  if(S.sens<0){for(const k of ['ry','rz','ty','tx'])m[k]*=-1;m.b=[u<0?-.22:mix(-.22,.62,etape(T9.passe*.3,T9.arret,u)),m.b[1]+.04,u<0?-.40:m.b[2]];if(p.point)p.point[0]*=-1}
  if(p.gaucher){const a9=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-a9[0],a9[1],a9[2]];for(const k of ['ry','rz','ty'])m[k]*=-1;if(p.point)p.point[0]*=-1}
  p.pose=(A9,B9)=>{A9.lerp(v2.set(...m.a),m.w);B9.lerp(v3.set(...m.b),m.w)}}
 {const c0=fight.corps,K9=['px','py','pz','rx','ry','rz','tx','ty','tz'];fight.corps=(p,d)=>{const o=c0?.(p,d),S=F.S,m=p.mise9;if(!o||!m||p!==S?.p||S.style!==style)return o;const w=etape(.25,1.0,S.t);for(const k of K9)o[k]=mix(o[k]||0,m[k]||0,w);return o}}
 {const k0=keyPose;keyPose=p=>{const o=k0(p),S=F.S;if(!o||p!==S?.p||S.style!==style)return o;const w=1-etape(.25,1.0,S.t);o.pos.multiplyScalar(w);o.rot.set(o.rot.x*w,o.rot.y*w,o.rot.z*w);o.tour*=w;o.sweep*=w;return o}}
 {const an=animate;animate=function(p,d){an(p,d);const S=F.S;if(S&&S.style===style&&p===S.p)p.rig.position.z*=1-etape(.25,1.0,S.t)}}
 const LOIN=2.35
 Z.mines=q=>{if(typeof stupeur29==='object'&&stupeur29.mines&&q.fig?.masque)Object.assign(stupeur29.mines,{serre31:{sf:-.75,sh:-.10,pg:1,pd:1,pb:.55,m:.006,lh:.004,lb:.002,la:.10,co:-.35,av:.10,lg:.05},guigne31:{sf:-.10,sh:.45,sa:.55,pg:1,pd:-.05,pb:.2,m:.006,lh:.004,lb:.002,la:.06,co:-.15,av:.0,lg:.2},ouf31:{sf:.30,sh:.55,pg:.30,pd:.30,pb:.55,m:.020,lh:.012,lb:.006,la:.22,co:.95,av:.0,lg:.1},quoi31:{sf:.10,sh:.90,pg:-.45,pd:-.45,m:.014,lh:.010,lb:.006,la:-.02,co:-.10,av:.1,lg:.1},peur31:{sf:-.35,sh:1.0,pg:-.70,pd:-.70,m:.058,lh:.012,lb:.012,la:.03,co:-.50,av:.12,lg:.15},sonne31:{sf:-.40,sh:.50,sa:.4,pg:.40,pd:.0,m:.028,lh:.009,lb:.007,la:.14,co:.10,bi:.5,lg:.12},mort31:{sf:.05,sh:.10,sa:.2,pg:1,pd:1,pb:.10,m:.012,lh:.008,lb:.006,la:.02,co:-.12,bi:.25,av:.0,lg:.05}})}
 style.debut=S=>{const p=S.p;S.sens=S.sens31=p.second||p.cote<0&&p.geste==='revers'?-1:1}
 style.contact=S=>{const q=S.q,p=S.p;q.h=S.h+PI;q.dir=S.h;q.root.rotation.y=q.h;q.root.updateMatrixWorld(true);S.Qx=[q.x,q.z];S.Px=[p.x,p.z];{const x=q.x-S.x,z=q.z-S.z;S.Q=[x*S.av[0]+z*S.av[2],x*S.dr[0]+z*S.dr[2]]}
  S.place=1;for(let k=.4;k<=LOIN+.6;k+=.2){const x=q.x+S.av[0]*k,z=q.z+S.av[2]*k;if(hypot(x,z)>radius-.9||abs(level(x,z)-S.sol)>.10){S.place=clamp((k-.5)/LOIN,.35,1);break}}S.C=[q.x,q.floor+1.2,q.z]
  S.mimes29=[[0,'serre31',0,.10,0,.10,0],[T9.repit-.10,'guigne31',0,.05,.06,.30,.2],[T9.repit+.45,'ouf31',.06,-.03,-.05,.34,0],[T9.ligne-.05,'quoi31',0,.12,.04,.22,.3],[T9.ligne+.42,'peur31',0,.16,.0,.24,.7],[T9.glisse+.1,'peur31',.10,.0,.10,.24,.8],[T9.sol,'sonne31',.05,.08,-.06,.36,.4],[T9.sol+.62,'quoi31',.0,.10,.0,.34,.2],[T9.jambes+.05,'peur31',0,.10,.02,.24,.5],[T9.tombe+.2,'sonne31',.05,.06,.05,.46,0]];S.cils29=[[T9.repit+.30,.14],[T9.ligne+.20,.10],[T9.sol+.02,.18],[T9.sol+.75,.12],[T9.jambes-.35,.12],[T9.tombe+.1,.30]]
  Z.mines(q)
  S.trait31=null}
 style.avant=(S,ds)=>{const q=S.q,p=S.p,u=S.u;if(u<0)return;q.h=S.h+PI;q.x=S.Qx[0];q.z=S.Qx[1]
  const L0=(S.Px[0]-S.Qx[0])*S.av[0]+(S.Px[1]-S.Qx[1])*S.av[2],k=1-(1-clamp(u/T9.arret))**3.2,l=mix(L0,LOIN*S.place,k),c=S.sens*(-.62*sin(PI*clamp((l-L0)/(LOIN*S.place-L0)))**1.1);p.x=S.Qx[0]+S.av[0]*l+S.dr[0]*c;p.z=S.Qx[1]+S.av[2]*l+S.dr[2]*c;p.h=S.h;p.dir=S.h}
 style.pas=(S,d,ds)=>{const u=S.u,q=S.q;coucher(S);if(u>=T9.passe&&q.k==='agonie')S.uneFois('coupe31',()=>{couper(q);jet(q.body.matrixWorld,0,1,1)})
  trancher(S);venter(S,ds);regarder(S);const T8=q.tronc10;if(T8?.bassin){tracer(q,u<T9.ligne?0:u<T9.quitte?ease(clamp((u-T9.ligne-.12)/.42)):0);for(const f of T8.faces||[])f.visible=u>T9.glisse+.03;if(u>T9.glisse+.16)derouler(S,q,ds)
   if(vif?.on&&gore){const M0=T8.bassin.M,M1=q.body.matrixWorld
    if(u>T9.ligne+.35&&u<T9.glisse){S.suinte=(S.suinte||0)+ds*16;while(S.suinte>1){S.suinte-=1;const F9=T8.faces?.rayons,a=(Math.random()-.5)*2.2,r=(F9?F9[Math.round((a/tau+1)*F9.length)%F9.length]:.38)+.008;v1.set(r*sin(a),Y-.012,-r*cos(a)).applyMatrix4(M0);vif.jeter(v1.toArray(),[0,-.05,0],.007+.006*Math.random())}}
    if(u>T9.glisse+.05)S.uneFois('gicle',()=>jet(M0,34,1.5,1.2,1.3))
    if(u>T9.quitte-.1&&u<T9.tombe){const n=Math.floor((u-T9.quitte+.1)/.36);if(S.bat31!==n){S.bat31=n;jet(M0,Math.round(16*Math.exp(-n*.16)),.55,3.1*Math.exp(-n*.13),.55);jet(M1,7,.7,1.3,.6)}}
    if(u>=T9.sol){S.uneFois('nappe',()=>{m1.makeRotationY(q.h).setPosition(q.x,S.sol,q.z);vif.commencer(m1,{});vif.neuf=true;jet(M1,22,1.3,1.6,1.2)});vif.verser(S.flaque??=flaque(S.sens31),u-T9.sol-.05)}}}
  if(vif?.on)vif.avancer(ds)
  if(u>T9.quitte-.35)S.uneFois('lache31',()=>{const e=S.sens,cap=(k,l)=>atan2(-(S.dr[0]*e*k+S.av[0]*l),-(S.dr[2]*e*k+S.av[2]*l));if(q.armed&&q.weapon!=='hands'){const o=fight.unhand(q,cap(1,.5),1.2)?.flying;if(o){o.v.set((S.dr[0]*e*1.55+S.av[0]*.75),1.5,(S.dr[2]*e*1.55+S.av[2]*.75));o.w?.multiplyScalar(.35)}}if(hasShield(q)){q.ecu=false;signal('shield',{p:q,h:cap(1,.6)});const o=heap.findLast(x=>x.owner===q&&x.quoi==='ecu');if(o){o.v.set(S.dr[0]*e*2.5+S.av[0]*2.7,1.7,S.dr[2]*e*2.5+S.av[2]*2.7);o.w?.multiplyScalar(.5)}}})
  if(u>=T9.sol)S.uneFois('casque31',()=>{if(q.outfit==='armure'&&q.head.visible&&!q.nue9){const e=S.sens,o=F.envoler?.(S);if(o){o.v.set(-S.dr[0]*e*1.5-S.av[0]*.5,2.3,-S.dr[2]*e*1.5-S.av[2]*.5);o.w?.set(S.av[0]*5*e,1,S.av[2]*5*e)}}})
  if(u>T9.foule)S.uneFois('foule',()=>{cheer(2);clameur?.(1.6)})}
 style.geste=geste
 Z.auSol=S=>{secousse?.(.35);const x=S.q.x,z=S.q.z;fatal.onde29?.(S,x+cos(S.q.h)*S.sens*.9,z-sin(S.q.h)*S.sens*.9,.42,{fentes:0,balaie:0,portee:4.6,gerbe:false,nu:true});for(let i=0;i<22;i++){const h=i/22*tau,v=.8+1.1*Math.random();F.poudre?.jette(4,x+cos(S.q.h)*S.sens*.9+sin(h)*.4,S.sol+.08,z-sin(S.q.h)*S.sens*.9+cos(h)*.4,sin(h)*v,.2+.6*Math.random(),cos(h)*v,.26+.2*Math.random(),.9+.6*Math.random(),0xdfe4ee,{w:.4,p:.25})}signal('fatal',{acte:'sol',p:S.p,q:S.q})}
 const debout=()=>clamp((1.05-camera.aspect)/.4)
 style.vue=(S,O)=>{const {la,courbe,autour,sortir,D}=O,t9=S.t,u=S.u,s=S.sens||1,P9=F.T
  if(u<0){const [l,c0,y]=la(S,S.p,1),[m,e,h]=la(S,S.q,1),mi=(l+m)/2,co=v=>-v*s,K=[[.42,...autour(2.42,3.0,.92,.12),.50,.05,1.45,54,.0,0],[.92,...autour(1.66,2.8,.50,.12),.36,.05,1.66,52,.055,0],[P9.moi-.04,l+1.52,c0+co(1.24),y+.07,l+.02,c0,y+.01,33,-.03,1],[P9.moi+.58,l+1.38,c0+co(1.08),y+.03,l+.02,c0,y-.02,30,-.03,1],[P9.lui+.06,m-1.30,e+co(1.62),h-.02,m,e,h+.02,31,.03,1],[P9.lache-.02,m-1.14,e+co(1.44),h-.06,m,e,h,28.5,.02,1],[P9.lache+.34,mi-.02,e+co(3.0),1.05,mi+.02,e,1.08,46,0,0],[P9.lache+P9.arrive,m-.25,e+co(3.30),1.55,m+.05,e,.95,46,0,0]]
   S.vue0=courbe(K,t9);return sortir(S.vue0,{serre:1,k:etape(0,.62,t9),de:t9<.7,net:t9>P9.moi-.42&&t9<P9.lache+.10?(w9=>({x:w9.x,z:w9.z,y:S.sol,r:1.5}))(t9<(P9.moi+.58+P9.lui)/2?S.p:S.q):null},1)}
  const L1=S.Q[0],G=S.Q[1],W=L1+LOIN*S.place,db=debout(),X=L1+.35,gros=S.trait30?.gros,tonneau=gros?k=>{
    const A=L1+gros.A,B=G+gros.B,D9=S.place*LOIN/2,M=[L1+D9,G],e=S.oeil30??=(()=>{const n=.16+.92*clamp((camera.aspect-.5)/.8),v=k9=>{const h=atan2(B-M[1],A-M[0])+k9*n,x=S.x+S.av[0]*(A+2*cos(h))+S.dr[0]*(B+2*sin(h)),z=S.z+S.av[2]*(A+2*cos(h))+S.dr[2]*(B+2*sin(h));return hypot(x,z)>18.4||abs(level(x,z)-S.sol)>.25?9:hypot(x,z)/40+(k9*S.sens*c>0?.3:0)};return v(1)<=v(-1)?n:-n})()
    const h=atan2(B-M[1],A-M[0])+e,m=2.28+.20*k,X9=A+m*cos(h),Y9=B+m*sin(h),h1=atan2(B-Y9,A-X9),h2=h1+angleDiff(atan2(M[1]-Y9,M[0]-X9),h1)*.56;return [X9,Y9,1.16+.05*k,X9+3*cos(h2),Y9+3*sin(h2),.70,47,0,0]}:null,[hl,hc,hh]=la(S,S.q,1),c=-s,K=[[0,L1-.25,G+3.35*c,1.62,L1+.05,G,.94,46,0,0],[T9.arret,L1+.92,G+3.75*c,1.78,L1+1.02,G,.90,46,0,0],
   ...(S.trait30?[[T9.arret+.10,L1+.95,G+3.74*c,1.74,L1+1.03,G,.90,46,0,0],[T9.arret+.11,L1-4.7,G+1.05*c,3.15,L1+5.0,G-1.55*c,.10,48,0,0],...(tonneau?[[1.42,L1-4.2,G+.95*c,2.90,L1+5.6,G-1.50*c,.20,47,0,0],[1.43,...tonneau(1)],[T9.repit-.04,...tonneau(0)]]:[[T9.repit-.04,L1-3.4,G+.85*c,2.30,L1+6,G-1.20*c,.50,45,0,0]])]:[[.95,L1+1.0,G+3.70*c,1.60,L1+1.06,G,.92,45,0,0],[T9.repit-.04,L1+1.08,G+3.55*c,1.30,L1+1.10,G,.96,44,0,0]]),
   [T9.repit-.02,L1-1.30-.95*db,G+(.50-.20*db)*c,1.52,L1,G,1.52-.06*db,34,0,0],[T9.ligne,L1-1.22-.95*db,G+(.42-.16*db)*c,1.48,L1,G,1.50-.06*db,33,0,0],[T9.ligne+.32,L1-1.36-.70*db,G+.50*c,1.10,L1,G+.02*c,1.02,36,0,0],[T9.ligne+.66,L1-1.42-.70*db,G+.52*c,1.06,L1,G+.02*c,1.02,36,0,0],[T9.glisse+.10,L1-1.95-.35*db,G+.62*c,1.02,L1,G+.08*c,1.10,42,0,0],[T9.quitte,L1-2.40-.35*db,G+.75*c,.95,L1,G+.34*c,.98,46,0,0],[T9.sol-.2,L1-2.65-.55*db,G+.75*c,.95,L1-.1,G+(.52+.14*db)*c,.66,48,0,0],[T9.sol+.50,L1-2.55-.55*db,G+.62*c,1.05,L1-.1,G+(.56+.18*db)*c,.50,46,0,0],
   [T9.sol+.54,L1-1.42-.43*db,G-(1.02-.32*db)*c,.98+.16*db,L1-.28,G+(.92+.02*db)*c,.52-.10*db,43,0,0],[T9.jambes,L1-1.58-.47*db,G-(.92-.32*db)*c,.96+.16*db,L1-.22,G+(.80+.08*db)*c,.52-.10*db,43,0,0],[T9.genoux,L1-2.15-.40*db,G-(.60-.25*db)*c,1.05+.15*db,L1-.25,G+(.54+.16*db)*c,.44-.06*db,44,0,0],[T9.tombe+.1,L1-2.65-.35*db,G-.10*c,1.38+.27*db,L1-.40,G+(.46+.12*db)*c,.24-.04*db,44,0,0],
   [T9.haut+.4,L1-1.35,G+.62*c,3.25,L1-.46,G+.66*c,.05,46,0,0],[T9.fin-2.3,L1-1.15,G+.66*c,3.0,L1-.44,G+.68*c,.05,45,0,0],[T9.fin-1.5,L1-2.70,G-.10*c,.62,L1+.4,G+.22*c,.62,44,0,0],[T9.fin,L1-2.50,G-.16*c,.54,L1+.8,G+.16*c,.84,40,0,0]]
  const V9=courbe(Object.assign(K,{net:true}),u),w=debout()*(1-etape(T9.repit-.04,T9.repit-.03,u))*(S.trait30&&u>T9.arret+.10?0:1);if(w>0){const n=courbe([[0,L1+1.5,G+2.9*c,1.55,L1+.10,G,1.02,50,0,0],[T9.arret,W+1.75,G+1.45*c,1.50,L1+.55,G-.05*c,1.00,50,0,0],[.95,W+1.80,G+1.35*c,1.42,L1+.50,G-.05*c,1.02,49,0,0],[T9.repit-.06,W+1.70,G+1.22*c,1.30,L1+.45,G-.05*c,1.04,47,0,0]],u);for(let i=0;i<8;i++)V9[i]=mix(V9[i],n[i],w)}
  return sortir(V9,{serre:1,dessus:1,biais:0,tourne:c*PI/2},1,true)}
 F.styles.push(style)
 {const B=typeof bande18==='object'?bande18:null;if(B){B.fiches.cote=[style.coup,17.2,1.24];const v0=B.aVenir,lame=p=>p?.armed&&blades.has(p.weapon);B.aVenir=()=>{const L=v0();if(Z.on&&F.on&&bot&&fatal.libre()&&!roam?.active&&(lame(a)||lame(b))&&!L.includes('cote'))L.push('cote');return L}}}
 style.fin=S=>{sillon.o.visible=false;S.q.regard18=null;if(ruban)ruban.m.visible=false}
 listeners.push((name,e)=>{if(name==='mend'||name==='round'||name==='town'||name==='gore'&&!e.on)for(const p of name==='mend'?[e.p]:fighters)recoller(p)})
 {const c0=contacts;contacts=(...r)=>{if(F.S?.style!==style)return c0(...r);for(const p of fighters)terrain(p)}}
}
//@@ trait-long.js
'use strict'
const traitLong={on:true,L:[]}
if(!R.software&&typeof coupCote==='object'&&coupCote.style&&typeof fendu==='object'&&fendu.trancher&&orages.outils13){
 const Z=traitLong,F=fatal,st=coupCote.style,T9=coupCote.T,{etape}=apparat.outils,{cacher,naitre}=orages.outils13,{poudre}=orages,N=4,PENTE=.17,Y0=.06,PIVOT=.275,OUVERT=.82,HAUT=.95,v1=V(),v2=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),m1=new T.Matrix4(),m2=new T.Matrix4(),un=V(1,1,1),axeZ=V(0,0,1),axeX=V(1,0,0),nul=new T.Matrix4().makeScale(0,0,0)
 const Q=Z.reglages={t0:.56,mur:1.16,glisse:.74,bascule:1.20,sol:1.60}
 let bas=null,haut=null,jus=null,nue=null,onde=null,rayure=null
 const jet=(x,y,z,u,v,w9,taille,vie,c,{w=.5,p=0}={})=>{const r=1/clamp(orages.rythme||1,.1,1);poudre.jette?.(4,x,y,z,u*r,v*r,w9*r,taille,vie/r,c,{w,p:p*r})}
 const joindre=(...L)=>{const g=new T.BufferGeometry(),n=L.map(x=>x.attributes.position.count),I=[];for(const k in L[0].attributes){const a=L[0].attributes[k];if(!L.every(x=>x.attributes[k]?.itemSize===a.itemSize))continue;const A9=new a.array.constructor(n.reduce((x,y)=>x+y)*a.itemSize);let o=0;for(const x of L){A9.set(x.attributes[k].array.subarray(0,x.attributes.position.count*a.itemSize),o);o+=x.attributes.position.count*a.itemSize}g.setAttribute(k,new T.BufferAttribute(A9,a.itemSize,a.normalized))}
  let o=0;L.forEach((x,i)=>{const J=x.index?.array;for(let k=0;k<(J?J.length:n[i]);k++)I.push(o+(J?J[k]:k));o+=n[i]});g.setIndex(I);g.computeBoundingSphere();return g}
 naitre(()=>{const g=terrasses?.futs?.geometry;if(!g)return;const P=g.attributes.position,D=new Float32Array(P.count),k=Math.tan(PENTE);for(let i=0;i<P.count;i++)D[i]=P.getY(i)-Y0+k*P.getX(i)||1e-5
  const q=fendu.trancher(g,D,null),biais=x=>x.applyMatrix4(m1.makeRotationZ(-PENTE)).applyMatrix4(m1.makeTranslation(0,Y0,0)),A9=new Mason(),B9=new Mason(),bois=grain.bois
  A9.lathe(0,0,0,[[.401,-.014],[.401,.001],[.371,.001],[.371,-.09]],0xd2a56c,bois,30);B9.lathe(0,0,0,[[.371,.09],[.371,-.001],[.401,-.001],[.401,.014]],0xd2a56c,bois,30);B9.disc(0,.075,0,.374,0x2a190e,0,24,-1)
  const pose=(G,mat,ombre)=>[...Array(N)].map(()=>{const m=cacher(new T.Mesh(G,mat));m.castShadow=ombre;m.receiveShadow=true;m.matrixAutoUpdate=false;m.name='tonneau30';return m})
  nue=typeof remede==='object'&&remede.outils?.sansNeige?remede.outils.sansNeige({}):stoneWork
  bas=Z.bas=pose(joindre(q.G[0],biais(A9.geometry())),nue,true);haut=Z.haut=pose(joindre(q.G[1],biais(B9.geometry())),stoneWork,true);jus=Z.jus=pose(new T.CircleGeometry(.374,28).applyMatrix4(m1.makeRotationX(-PI/2)).applyMatrix4(m1.makeTranslation(0,Y0-k*.372-.012,0)),new T.MeshPhongMaterial({color:0xb06a18,specular:0xffe2b4,shininess:130}),false)})
 const NA=56,NR=112,B9=.60,RANGS=[[0,0,3.2],[0,.13,1.7],[0,.34,.7],[0,.62,.12],[.10,.86],[.40,.42],[HAUT-.20,.16],[HAUT-.030,.42],[HAUT,1],[HAUT+.030,.42],[HAUT+.13,0]],KR=RANGS.length;naitre(()=>{const mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,fog:false}),g=new T.BufferGeometry(),I=[],C9=[];for(let i=0;i<=NA;i++){const e=1-Math.pow(abs(i/NA*2-1),3.2);for(const [,q] of RANGS)C9.push(.95,.975,1,q*e);if(i<NA)for(let j=0;j<KR-1;j++){const o=i*KR+j;I.push(o,o+KR,o+1,o+1,o+KR,o+KR+1)}}
  g.setAttribute('position',new T.BufferAttribute(new Float32Array((NA+1)*KR*3),3));g.setAttribute('color',new T.Float32BufferAttribute(C9,4));g.setIndex(I);onde=Z.onde=cacher(new T.Mesh(g,mat));onde.renderOrder=4
  const r=new T.BufferGeometry(),P=[],K=[],J=[];let s=9;const h=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<=NR;i++){const u=i/NR*2-1,e=Math.pow(1-abs(u),.5),l=(.026+.030*h())*e;for(const [y,c,a] of [[-l-.045*e*h(),.86,0],[-l,.66,.60*e],[-l*.62,.05,.97*e],[l*.62,.025,.97*e],[l,.78,.66*e],[l+.055*e*h(),.90,0]]){P.push(u,y,0);K.push(c,c*.93,c*.82,a)}if(i<NR)for(let j=0;j<5;j++){const o=i*6+j;J.push(o,o+1,o+6,o+1,o+7,o+6)}}
  r.setAttribute('position',new T.Float32BufferAttribute(P,3));r.setAttribute('color',new T.Float32BufferAttribute(K,4));r.setIndex(J);rayure=Z.rayure=cacher(new T.Mesh(r,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4})));rayure.renderOrder=1;rayure.plat=Float32Array.from(P)})
 const PIERRES='uxxytxyyoooyyxxvvvvvvvxxd82beqppoooooooooppqeb28dxxvvvvvvvxxyyoooyyxtyxxuxxytxyyoooyyxxyqrqrqyxxyyoooyyxtyxxuxxytxyyoooyyxxyqrqrqyxxyyoooyyxtyxxuxxytxyyoooyyxxyqrqrqyxxyyoooyyxtyxxuxxytxyyoooyyxxvvvvvvvxxd82beqppoooooooooppqeb28dxxvvvvvvvxxyyoooyymtttttttttmyyoooyyxxyqrqrqyxxyyoooyyxxyyyyyyyxxyyoooyyxxyyyhyyyxxyyoooyyxxyyyyyyyxxyyoooyyxxyqrqrqyxxyyoooyyxtyxxuxxytxyyoooyyxxvvvvvvvxxd82beqppoooooooooppqeb28dxxvvvvvvvxxyyoooyyxtyxxuxxytxyyoooyyxxyqrqrqyxxyyoooyymtttttttttmyyoooyyxxyqrqrqyxxyyoooyyxtyxxuxxytxyyoooyyxxyqrqrqyxxyyoooyyxtyxxuxxytxyyoooyyxxvvvvvvvxxd82beqppoooooooooppqeb28dxxvvvvvvvxxyyoooyyxtyxxuxxytxyyoooyyxxyqrqrqyxxyyoooyyxtyxxuxxytxyyoooyyxxyqrqrqyxxyyoooyyxtyxxuxxytxyyoooyyxxyqrqrqyxxyyoooyyxtyxx',mur=(x,z)=>20+parseInt(PIERRES[Math.round(((atan2(x,z)/tau%1)+1)%1*720)%720],36)*.021
 const auMur=(x,z,s,c)=>{const b=x*s+z*c,q=x*x+z*z;let l=0,R=20.6;for(let i=0;i<3;i++){l=-b+Math.sqrt(max(0,b*b-q+R*R));R=mur(x+s*l,z+c*l)}return l-.015}
 const portee=(x,z,h,sol)=>{const s=-sin(h),c=-cos(h),l=auMur(x,z,s,c)
  for(let i=.8;i<l;i+=.4)if(level(x+s*i,z+c*i)-sol>HAUT){let u=i-.4,v=i;for(let k=0;k<6;k++){const m=(u+v)/2;if(level(x+s*m,z+c*m)-sol>HAUT)v=m;else u=m}return u-.01}return l}
 Z.portee=portee
 Z.viser=S=>{ranger();S.trait30=null;if(!Z.on||!bas||S.sens===undefined||abs(S.sol)>.4)return;const q=S.q,D=new Float32Array(NR+1);let l=0;for(let i=0;i<=NR;i++){const u=(i/NR*2-1)*B9;D[i]=portee(q.x,q.z,S.h-u,S.sol);if(abs(u)<.42)l=max(l,D[i])}if(l<6)return;const L=[],au=w=>D[Math.round((clamp(w/B9,-1,1)+1)/2*NR)]
  for(const o of barrels){if(o.state!=='ground'||abs(o.y-.48-S.sol)>.3)continue;const x=o.x-q.x,z=o.z-q.z,A=x*S.av[0]+z*S.av[2],B=x*S.dr[0]+z*S.dr[2],d=hypot(A,B),w=atan2(B,A);if(d<1.5||abs(w)>OUVERT||(abs(w)<B9?au(w):portee(q.x,q.z,atan2(-x,-z),S.sol))<d-.3)continue;L.push({o,d,w,A,B})}
  L.sort((x,y)=>x.d-y.d);const v=l/(Q.mur-Q.t0);Z.L=L.slice(0,N).map((e,i)=>({...e,i,t:Q.t0+e.d/v,s:-1,cap:atan2(-S.dr[2]*S.sens,S.dr[0]*S.sens),roule:(i%2?1:-1)*(.10+.12*((e.d*7.3)%1)),bruits:0}))
  S.trait30={l,v,D,au,gros:Z.L.find(e=>e.d>2.9&&e.d<11&&(e.A<LOIN9-.6||e.A>LOIN9+1||abs(e.B)>1.2))||null}}
 const LOIN9=2.35
 const CLE='marques30',GARDE=5;if(typeof partie==='object')partie.communs?.add(CLE)
 const bon=m=>Array.isArray(m)&&m.length===3&&m.every(Number.isFinite)&&hypot(m[0],m[1])<20;let anciennes=null
 const lues=()=>Z.marques??=(L=>Array.isArray(L)?L.filter(bon).slice(-GARDE):[])(typeof keep==='object'?keep.get(CLE,[]):[])
 const graver=()=>{if(!rayure)return;const L=lues();if(!L.length){if(anciennes)anciennes.visible=false;return}
  if(!anciennes){const g=new T.BufferGeometry(),n=(NR+1)*6,I0=rayure.geometry.index.array,I=[],C0=rayure.geometry.attributes.color.array,C9=new Float32Array(n*4*GARDE);for(let k=0;k<GARDE;k++){C9.set(C0,k*n*4);for(const i of I0)I.push(i+k*n)}g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*3*GARDE),3));g.setAttribute('color',new T.BufferAttribute(C9,4));g.setIndex(I);anciennes=Z.anciennes=cacher(new T.Mesh(g,rayure.material));anciennes.renderOrder=1;anciennes.name='marques30'}
  const P=anciennes.geometry.attributes.position,F9=rayure.plat;L.forEach(([x,z,h],k)=>{for(let i=0;i<=NR;i++){const a=h-(i/NR*2-1)*B9,s=-sin(a),c=-cos(a),l=auMur(x,z,s,c);for(let j=0;j<6;j++){const o=i*6+j;P.setXYZ((k*(NR+1)+i)*6+j,x+s*l,HAUT+F9[(k%2?NR-i:i)*18+j*3+1],z+c*l)}}});P.needsUpdate=true;anciennes.geometry.setDrawRange(0,L.length*rayure.geometry.index.count);anciennes.visible=Z.on&&!roam.active}
 Z.graver=graver
 const X1=.29,placer=e=>{const {o,s,i}=e,x0=.5*X1/(.5*(Q.bascule-Q.glisse)**2)*max(0,min(s,Q.bascule)-Q.glisse)**2,k=clamp((s-Q.bascule)/(Q.sol-Q.bascule)),f=s-Q.sol,y1=PIVOT-X1*Math.tan(PENTE);let x=x0,y=PIVOT-x0*Math.tan(PENTE),w=0,z=0,r=0
  if(k>0){x=X1+.44*k;y=mix(y1,-.48+.385,k*k)+.02*k*(1-k);w=(PI/2+.03)*k**1.35;if(f>0){const b=f<.20?.030*sin(PI*f/.20):f<.32?.008*sin(PI*(f-.20)/.12):0;y=-.48+.385+b;w=PI/2+.05*Math.exp(-f*3.2)*cos(f*15);const g=1-Math.exp(-f*1.5);z=e.roule*g*2.2;r=z/.39;x+=.05*g}}
  q1.setFromAxisAngle(v1.set(0,1,0),e.cap);q2.setFromAxisAngle(axeZ,-w);if(r)q2.premultiply(q3.setFromAxisAngle(axeX,r));m1.compose(v1.set(o.x,o.y,o.z),q1,un);m2.compose(v2.set(x,y,z),q2,un);const M=haut[i].matrix.copy(m1).multiply(m2).multiply(m2.makeTranslation(0,-PIVOT,0));M.elements[12]+=e.dx||0;M.elements[14]+=e.dz||0;bas[i].matrix.copy(m1);jus[i].matrix.copy(m1)
  if(s>Q.bascule+.13&&haut[i].material!==nue){haut[i].material=nue;if(typeof neige12!=='object'||neige12.etat.x>.3)for(let n=0;n<9;n++){const h=Math.random()*tau,q=.34*Math.sqrt(Math.random());v1.set(q*sin(h),.49,q*cos(h)).applyMatrix4(M);jet(v1.x,v1.y,v1.z,cos(e.cap)*(.3+.7*Math.random()),-.2,-sin(e.cap)*(.3+.7*Math.random()),.16+.22*Math.random(),.7+.5*Math.random(),0xf4f8ff,{w:.9,p:-.9})}}
  for(const m of [bas[i],haut[i],jus[i]]){m.visible=true;m.matrixWorldNeedsUpdate=true}}
 const bois=(o,gain,vitesse)=>{if(typeof fers29!=='object'||!fers29.jouer?.('bois',{x:o.x,z:o.z,gain,vitesse}))foley?.(420,140,.12,gain*.3)}
 const avancer=(d,S)=>{for(const e of Z.L){e.s=S?S.u-e.t:e.s+d;if(e.s<0)continue;const o=e.o
   if(!e.fait){e.fait=true;o.state='broken';bois(o,.75,1.5);for(let i=0;i<10;i++){const h=Math.random()*tau,v=.5+1.2*Math.random();jet(o.x+.36*sin(h),o.y+.07,o.z+.36*cos(h),sin(h)*v,.3+.6*Math.random(),cos(h)*v,.10+.16*Math.random(),.6+.5*Math.random(),i%3?0xe9eaf0:0xc9a06a,{w:.5,p:.5})}}
   if(e.s>Q.sol&&!e.bruits){e.bruits=1;bois(o,.9,.78);fumees?.poussiere?.(o.x+cos(e.cap)*.7,o.y-.48,o.z-sin(e.cap)*.7,{n:4,v:.8,taille:.18,force:.32,haut:.08})}placer(e)}}
 const filer=S=>{const u=S.u,T30=S.trait30,r=.9+(u-Q.t0)*T30.v,o=onde,x=(u-Q.t0)/(Q.mur-Q.t0),pt=(a,R9)=>{const s=sin(a)*R9,c=cos(a)*R9;return [S.Qx[0]+S.av[0]*c+S.dr[0]*s,S.Qx[1]+S.av[2]*c+S.dr[2]*s]};if(T30.w)T30.w.r=r
  S.uneFois('vent30',()=>{if(typeof effroi==='object'&&effroi.lancer)effroi.lancer(T30.w={x:S.Qx[0],z:S.Qx[1],r,f:.8,portee:30})})
  o.visible=x<1.15;if(o.visible){const P=o.geometry.attributes.position;for(let i=0;i<=NA;i++){const a=(i/NA*2-1)*B9,f=r<T30.au(a),[X,Y9]=pt(a,f?r:T30.au(a)),y=f?level(X,Y9):S.sol,k=f?1:0;const cr=.72+.38*sin(i*1.7+u*31)*sin(i*.61-u*17);for(let j=0;j<KR;j++){const [h9,,tr]=RANGS[j];if(tr){const [X1,Z1]=pt(a,f?max(.5,r-tr*min(1,r/5)):T30.au(a));P.setXYZ(i*KR+j,X1,(f?level(X1,Z1):S.sol)+.035,Z1)}else P.setXYZ(i*KR+j,X,y+max(0,S.sol+(h9<.5?h9*cr:h9)-y)*k,Y9)}}P.needsUpdate=true;o.material.opacity=clamp(1.15-.35*x)
   {S.neige30=(S.neige30||0)+(pace?.leger>1?2:4);while(S.neige30>=1){S.neige30--;const a=(Math.random()*2-1)*B9*.92,R9=r-Math.random()*.7;if(r>T30.au(a))continue;const [X,Y9]=pt(a,R9),y=level(X,Y9);if(y-S.sol>.8)continue;const s=sin(a),c=cos(a),v=1.2+2.6*Math.random();jet(X,y+.05+.25*Math.random()**2,Y9,(S.av[0]*c+S.dr[0]*s)*v,.4+1.0*Math.random(),(S.av[2]*c+S.dr[2]*s)*v,.34+.46*Math.random(),.8+.8*Math.random(),0xf6f9ff,{w:.85,p:.30})}}}
  if(x<1.4){const P=rayure.geometry.attributes.position,F9=rayure.plat;let n=0;for(let i=0;i<=NR;i++){const d=T30.D[i],a=(i/NR*2-1)*B9,f=r>=d,saut=i&&abs(d-T30.D[i-1])>1||i<NR&&abs(d-T30.D[i+1])>1,[X,Y9]=pt(a,d);if(f)n++;for(let j=0;j<6;j++){const o9=i*6+j;P.setXYZ(o9,X,S.sol+HAUT+(f&&!saut?F9[o9*3+1]:0),Y9)}
     if(f&&!(T30.vus||(T30.vus={}))[i]){T30.vus[i]=1;if(!saut&&i%(pace?.leger>1?4:2)===0){const s=sin(a),c=cos(a),nx=-(S.av[0]*c+S.dr[0]*s),nz=-(S.av[2]*c+S.dr[2]*s);const br=.5+.5*sin(i*.83+T30.l*7)*sin(i*.29+T30.l*3),al=Math.random;for(let k=0;k<2;k++)if(al()<.35+.6*br)jet(X+nx*(.40+.2*al())+c*.2*(al()-.5),S.sol+HAUT+.16*(al()-.4),Y9+nz*(.40+.2*al())+s*.2*(al()-.5),nx*(.3+2.2*al()*br),.1+.9*al(),nz*(.3+2.2*al()*br),.18+.62*al()*(.4+.6*br),.9+1.4*al(),k?0xd9cbb0:0xc2b394,{w:.45+.4*al(),p:.25})
      if(d>12&&hypot(X,Y9)>19.6)for(let k=0;k<(pace?.leger>1?2:4);k++)if(al()<.18+.9*br*br)jet(X+nx*(.52+.5*al())+c*.42*(al()-.5),S.sol+2.55-.55*al()*al(),Y9+nz*(.52+.5*al())+s*.42*(al()-.5),nx*(.1+.7*al()),-.8*al(),nz*(.1+.7*al()),.20+.62*al()*(.35+.65*br),.75+.75*al(),0xf4f8ff,{w:.55+.4*al(),p:-1.5-3.2*al()})}}}
   P.needsUpdate=true;rayure.visible=n>0}}
 const ranger=Z.ranger=()=>{Z.L=[];for(const L of [bas,haut,jus])for(const m of L||[]){m.visible=false;if(L===haut)m.material=stoneWork}if(onde)onde.visible=false;if(rayure)rayure.visible=false}
 {const c0=st.contact,p0=st.pas,f0=st.fin;st.contact=S=>{c0(S);Z.viser(S)};st.pas=(S,d,ds)=>{p0(S,d,ds);if(S.trait30&&S.u>=Q.t0){filer(S);avancer(d,S)}};st.fin=S=>{f0?.(S);if(onde)onde.visible=false;if(S.trait30&&S.u>Q.mur+.3){lues().push([S.Qx[0],S.Qx[1],S.h%tau].map(v=>+v.toFixed(3)));Z.marques=Z.marques.slice(-GARDE);try{keep.set(CLE,Z.marques)}catch{}}}}
 const ecarter=()=>{const E9=typeof epilogue==='object'?epilogue.en:null,C=[];for(const p of fighters)if(!p.absent){C.push(p);const b=p.tronc10?.bassin?.b;if(b)C.push(b)}for(const v of [...(E9?.gens||[]),E9?.bro,E9?.civ])if(v&&v.g?.visible!==false&&isFinite(v.x))C.push(v)
  const loin=(x,z,c,R)=>{const X=x-c.x,Y9=z-c.z,l=hypot(X,Y9);return l<R&&l>1e-3?[X*(R-l)/l,Y9*(R-l)/l]:null}
  for(const e of Z.L)if(e.fait)for(const c of C){const a=loin(e.o.x,e.o.z,c,.84);if(a&&hypot(e.o.x+a[0],e.o.z+a[1])<radius-.5){e.o.x+=a[0];e.o.z+=a[1]}if(e.s>Q.sol){v1.set(0,PIVOT,0).applyMatrix4(haut[e.i].matrix);const b=loin(v1.x,v1.z,c,.80);if(b&&hypot(v1.x+b[0],v1.z+b[1])<radius-.5){e.dx=(e.dx||0)+b[0];e.dz=(e.dz||0)+b[1]}}}}
 listeners.push((n,e)=>{if(n==='tick'&&Z.L.length&&!F.S){ecarter();avancer(e.d)}if(n==='round'||n==='town'){ranger();if(n==='round')graver();else if(anciennes)anciennes.visible=false}})
}
//@@ coup-tete.js
'use strict'
const coupTete={on:true}
if(!R.software&&typeof fatal==='object'&&fatal.styles&&typeof acharne==='object'&&acharne.recoller&&typeof empoigne==='object'&&empoigne.outils){
 const Z=coupTete,F=fatal,A=apparat,{etape,secousse,clameur}=A.outils,{repere,ici,vers,tourne,cote9,etatDe}=empoigne.outils,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler(),m1=new T.Matrix4()
 const T9={decolle:.04,apex:1.10,vertige:1.62,choc:3.02,pose:4.20,cherche:4.55,genoux:6.95,tombe:7.72,foule:8.05,grue:8.75,leve:9.55,rend:99,fin:11.2}
 Z.T=T9
 const style=Z.style={nom:'tete',lent:true,pres:1.62,son:'tete',coup:3.42,T:T9,
  convient:(p,q)=>Z.on&&bot&&fatal.libre()&&gore&&saignee.on&&p.armed&&blades.has(p.weapon)&&(p.geste==='appuye'||p.art==='volte')&&q.chair&&q.outfit!=='mannequin'&&!q.light&&!p.light&&!q.tronc10&&!q.sanstete11,
  allure:S=>{const u=S.u;return u<T9.vertige?.10:u<T9.choc-.1?.24:mix(.24,1,etape(T9.choc-.1,T9.choc+.1,u))}}
 style.debut=S=>{const p=S.p;S.sens=S.sens31=p.second||p.cote<0&&p.geste==='revers'?-1:1}
 const coupes=new Map(),RC=.165,COU={cle:'cou',R:RC,os:[0,.058,.050,1],trachee:[0,-.066,.036],arteres:[[-.082,-.026,.017],[.082,-.026,.017]],paquets:13}
 const coupeCou=Z.coupe=(peau,o9=COU)=>{const cle=o9.cle+peau;let g=coupes.get(cle);if(g)return g;const RC=o9.R,e9=RC/.165,r=dice(4711),nr=30,na=72,P=[],C9=[],L9=[],I=[],lin=h=>{const c=new T.Color(h);return [c.r,c.g,c.b]},P9=lin(peau),gras=lin(0xf0c98e),os=lin(0xf4ead6),moelle=lin(0xb4524c),noir=lin(0x2a0608),chair=[lin(0x9e1f26),lin(0xb93238),lin(0x86161d)],anneau=lin(0xf0c4bc),M=[];for(let i=0;i<o9.paquets;i++){const a=i/o9.paquets*tau+r(-.15,.15),d=r(.55,.78)*RC;M.push([sin(a)*d,-cos(a)*d,r(0,3)|0])}for(let i=0;i<5;i++){const a=i/5*tau+.4;M.push([sin(a)*RC*.38,-cos(a)*RC*.38+.012*e9,i%3])}
  const rond=(x,z,cx,cz,R9)=>hypot(x-cx,z-cz)/R9,mel=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),pas=(a,b,x)=>ease(clamp((x-a)/(b-a)))
  for(let i=0;i<=nr;i++)for(let j=0;j<=na;j++){const f=i/nr,a=j/na*tau,x=RC*f*sin(a),z=-RC*f*cos(a);let y,c,l=.42
   {let m=9,m2=9,k=0;for(const [cx,cz,q] of M){const d=hypot(x-cx,z-cz);if(d<m){m2=m;m=d;k=q}else if(d<m2)m2=d}const e=pas(0,.012*e9,m2-m);c=mel(mel(chair[k],noir,.45),chair[k],e);c=c.map(v=>v*(.92+.14*sin(x*420+k)*sin(z*390)));y=.004+.007*e+.0015*sin(x*330)*sin(z*300)}
   const F9=f+.012*sin(a*5+1)+.008*sin(a*11);if(F9>.80){const k=pas(.80,.84,F9);c=mel(c,gras,k);y=mix(y,.012,k);l=mix(l,.35,k)}if(F9>.915){const k=pas(.915,.94,F9);c=mel(c,P9.map(v=>v*.92),k);y=mix(y,.010-.010*pas(.965,1,f),k);l=mix(l,.12,k)}
   {const o=rond(x,z,o9.os[0],o9.os[1],o9.os[2])-.10*o9.os[3]*abs(sin(atan2(x-o9.os[0],z-o9.os[1])*1.5));if(o<1.05){const k=1-pas(.94,1.05,o);c=mel(c,o<.26?moelle:mel(os,anneau,.25*pas(.70,.40,o)),k);y=mix(y,o<.26?.004:.020-.004*pas(.55,.95,o),k);l=mix(l,.45,k)}}
   if(o9.trachee){const o=rond(x,z,...o9.trachee);if(o<1.1){const k=1-pas(1.0,1.1,o);c=mel(c,o<.66?noir:anneau,k);y=mix(y,o<.66?-.034:.015,k);l=mix(l,.7,k)}}
   for(const q of o9.arteres){const o=rond(x,z,...q);if(o<1.15){const k=1-pas(1.0,1.15,o);c=mel(c,o<.55?noir:lin(0xd04a4c),k);y=mix(y,o<.55?-.012:.021,k);l=mix(l,.7,k)}}
   P.push(x,y,z);C9.push(...c);L9.push(l)}
  for(let i=0;i<nr;i++)for(let j=0;j<na;j++){const a=i*(na+1)+j,b=a+na+1;I.push(a,a+1,b,a+1,b+1,b)}
  g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C9,3));g.setAttribute('luit',new T.Float32BufferAttribute(L9,1));g.setIndex(I);g.computeVertexNormals()
  {const N=g.attributes.normal,n=na+1;for(let i=0;i<=nr;i++){const a=i*n,b=a+na;v1.fromBufferAttribute(N,a).add(v2.fromBufferAttribute(N,b)).normalize();N.setXYZ(a,v1.x,v1.y,v1.z);N.setXYZ(b,v1.x,v1.y,v1.z)}for(let j=0;j<=na;j++)N.setXYZ(j,0,1,0)}
  if(g.attributes.normal.getY(5*(na+1)+3)<0){for(let i=0;i<I.length;i+=3){const x=I[i+1];I[i+1]=I[i+2];I[i+2]=x}g.setIndex(I);const N=g.attributes.normal;for(let i=0;i<N.count;i++)N.setXYZ(i,-N.getX(i),abs(N.getY(i)),-N.getZ(i))}
  g.boundingSphere=new T.Sphere(V(),.3);coupes.set(cle,g);return g}
 const dedansM=new T.MeshBasicMaterial({color:0x120b09,side:T.BackSide})
 const chairM=dedans.matiere(false);F.metaux?.push?.(dedansM);F.metaux?.push?.(chairM);const blanc=g=>{g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));return g}
 const COL=.79,epaules=blanc(new T.LatheGeometry([[.41,-.20],[.40,-.150],[.34,-.128],[.27,-.112],[.215,-.085],[.182,-.045],[.166,-.004]].map(([x,y])=>new T.Vector2(x,y)),40))
 const fils=(()=>{const n=72,r=dice(77),L=new Array(n+1).fill(0);for(let k=0;k<17;k++){const c=r(0,n)|0,h=r(.03,.21),w=r(1.1,2.9);for(let j=0;j<=n;j++){const d=min(abs(j%n-c),n-abs(j%n-c));L[j]=max(L[j],h*max(0,1-(d/w)**2))}}return L})()
 const tourner=(R9,s0,ombre)=>{const n=72,m=n+1,P=[],C9=[],I=[];let s=s0;R9.forEach(([q,y],i)=>{if(i)s+=hypot(q-R9[i-1][0],y-R9[i-1][1]);for(let j=0;j<=n;j++){const a=j/n*tau,S9=ease(clamp((fils[j]-s)/.014+.5)),o=ombre?mix(1,.16,ease(clamp((q-ombre)/(.41-ombre)))):1;P.push(q*sin(a),y,-q*cos(a));C9.push(o*mix(1,.90,S9),o*mix(1,.13,S9),o*mix(1,.11,S9))}})
  for(let i=0;i<R9.length-1;i++)for(let j=0;j<n;j++){const a=i*m+j,b=a+m;I.push(a,b,a+1,a+1,b,b+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C9,3));g.setIndex(I);g.computeVertexNormals()
  const N=g.attributes.normal,X=g.attributes.position;let d=0;for(let i=0;i<N.count;i+=7)d+=N.getX(i)*X.getX(i)+N.getZ(i)*X.getZ(i)+(ombre?-N.getY(i)*.3:0);if(d<0){for(let i=0;i<I.length;i+=3){const x=I[i+1];I[i+1]=I[i+2];I[i+2]=x}g.setIndex(I);g.computeVertexNormals()}
  {const N=g.attributes.normal;for(let i=0;i<R9.length;i++){const a=i*m,b=a+n;v1.fromBufferAttribute(N,a).add(v2.fromBufferAttribute(N,b)).normalize();N.setXYZ(a,v1.x,v1.y,v1.z);N.setXYZ(b,v1.x,v1.y,v1.z)}}return g}
 const suite=(a,b,n,f=x=>x)=>Array.from({length:n+1},(_,i)=>[mix(a[0],b[0],f(i/n)),mix(a[1],b[1],i/n)])
 const cou=tourner(suite([RC*1.002,.001],[.186,-.24],16,x=>x*x),0,0),menton=tourner([[.172,.085],[.176,.094],[.184,.104],[.196,.113],[.212,.120],[.232,.126],[.254,.132],[.278,.139],[.302,.149],[.326,.163],[.350,.182],[.372,.205],[.392,.232],[.408,.262]],.085,.25)
 const couper=Z.couper=p=>{if(p.sanstete11)return p.sanstete11;p.root.updateMatrixWorld(true);const G9=new T.Group(),n=new T.Group(),peau=p.skinMat.color.getHex(),y0=p.face.position.y;G9.name='tete31';G9.add(n);world.add(G9);v1.set(0,y0,0);p.body.localToWorld(v1);G9.position.copy(v1);p.body.getWorldQuaternion(G9.quaternion);n.position.y=-y0
  const morceau=(par,y,sens)=>{const g=new T.Group(),d9=new T.Mesh(coupeCou(peau),chairM),tb=new T.Mesh(cou,p.skinMat);g.position.y=y;if(sens<0)g.rotation.x=PI;tb.castShadow=d9.castShadow=true;d9.receiveShadow=true;g.add(d9,tb);par.add(g);return g}
  p.sanstete11={G9,n,L:[morceau(n,y0-.46,-1),morceau(p.body,COL,1)],parents:[p.head.parent,p.face.parent],y0};const peau9=(par,g,y)=>{const m=new T.Mesh(g,p.skinMat);m.position.y=y;m.castShadow=m.receiveShadow=true;par.add(m);p.sanstete11.L.push(m);return m};peau9(p.body,epaules,.60);if(p.outfit==='armure'&&p.head.visible&&!p.face.visible){p.sanstete11.menton=peau9(n,menton,y0-.46);const h=p.worn?.heaume?.m;if(h?.geometry&&h.visible){const m=new T.Mesh(h.geometry,dedansM);m.position.copy(h.position);m.quaternion.copy(h.quaternion);m.scale.copy(h.scale);h.parent.add(m);p.sanstete11.L.push(m)}}n.add(p.head,p.face);n.updateMatrixWorld(true);return p.sanstete11}
 const rebond=x=>{for(const [d,h] of [[.46,.34],[.30,.12],[.18,.035]]){if(x<d)return 4*h*(x/d)*(1-x/d);x-=d}return 0}
 const HAUT=.43
 const course=(S,u,o)=>{const [l0,c0,y0]=S.T0,d=-S.sens,k=S.place,[l1,c1]=[l0-.95*k,c0+d*.95*k],[l2,c2]=[l0-1.62*k,c0+d*.66*k],sol=(l,c)=>level(S.x+S.av[0]*l+S.dr[0]*c,S.z+S.av[2]*l+S.dr[2]*c)
  if(u<T9.choc){const A9=T9.apex,s=clamp(u/T9.choc),fin=sol(l1,c1)+HAUT,H=y0+.92,y=u<A9?mix(y0,H,1-(1-u/A9)**2):mix(H,fin,((u-A9)/(T9.choc-A9))**2),w=s*(1.25-.25*s);o.l=mix(l0,l1,s*s*.75+s*.25)+.10*sin(PI*min(1,s*1.4));o.c=mix(c0,c1,w);o.y=y;o.roule=-d*tau*1.0*clamp(u/T9.vertige)-d*tau*.5*clamp((u-T9.vertige)/(T9.choc-T9.vertige));o.pique=-.35*clamp(u/.6)*(1-clamp((u-1.0)/.7));o.tour=d*.25*etape(.2,1.4,u)}
  else{const x=u-T9.choc,D9=T9.pose-T9.choc,s=1-(1-clamp(x/D9))**2.4;o.l=mix(l1,l2,s);o.c=mix(c1,c2,s);o.y=sol(o.l,o.c)+HAUT-.012*(1-clamp(x*3))+rebond(x);const w=x-D9;o.pique=-tau*s+(w>0?.20*Math.exp(-w*3.4)*sin(w*10.5):0);o.roule=-d*(tau*1.5-tau)*0+d*.14*etape(.7,1.2,x);o.tour=d*mix(.25,mix(-.34,.32,S.haut31||0),etape(0,1,x))}
  return o}
 const O9={},porter=(S,u)=>{const H=S.q.sanstete11;if(!H)return;const o=course(S,u,O9);H.G9.position.set(S.x+S.av[0]*o.l+S.dr[0]*o.c,o.y,S.z+S.av[2]*o.l+S.dr[2]*o.c);H.G9.quaternion.setFromEuler(e9.set(0,S.h+PI+o.tour,0)).multiply(q1.setFromEuler(e9.set(o.pique,0,0))).multiply(q2.setFromEuler(e9.set(0,0,o.roule)));H.G9.updateMatrixWorld(true)}
 agonie.poses.tete31=(p,o,A9,d)=>{
  repere(p,p.h);const D=carrure(p),cp=cos(p.h),sp=sin(p.h),S=F.S?.q===p?F.S:null,e=A9.sens31||1;let m=A9.mou31
  if(!m){const vu=etatDe(p).vu,loc=v=>{const x=v.x-p.x,z=v.z-p.z;return [cp*x-sp*z,v.y-p.floor,sp*x+cp*z]};m=A9.mou31={b0:loc(vu.b),P0:[0,1].map(i=>loc(vu.P[i])),M:[0,1].map(i=>loc(vu.M[i])),VM:[0,1].map(()=>[0,0,0]),u:0}}
  const u=m.u=S?S.u:m.u+d,[bx0,by0,bz0]=m.b0,lerp=(a,b,k)=>a.map((v,i)=>mix(v,b[i],k)),recul=.16*etape(0,.25,u)*(1-etape(.6,1.6,u)),J0=T9.genoux-.42,J1=T9.genoux,J2=T9.tombe,g1=ease(clamp((u-J0)/(J1-J0))),g2=clamp((u-J1-.12)/(J2-J1-.12)),w2=g2*g2*(1.35-.35*g2),ch=etape(T9.cherche,T9.cherche+.5,u)*(1-etape(J0-.12,J0+.10,u)),tourneB=ch*.34*sin((u-T9.cherche)*3.1),plat=D.v+.03
  const bond=x=>{for(const [t9,h] of [[.26,.045],[.14,.012]]){if(x<t9)return 4*h*(x/t9)*(1-x/t9);x-=t9}return 0}
  const px=bx0+.018*sin(u*2.3)*(1-g1),py=mix(mix(by0-.02*ch*abs(sin(u*4)),.455,g1),plat,w2)+(g2>=1?bond(u-J2):0),pz=mix(mix(bz0+recul*.4,-.02,g1),-.46,w2),rx=mix(mix(recul*.9+.05*sin(u*1.9)*(1-g1),-.12,g1),-(PI/2-.04),w2),rz=.05*sin(u*2.7)*(1-g1)*(u>.8?1:0)+.06*e*g1*(1-w2)
  ici(o.b,px,py,pz);tourne(o.q,rx,tourneB*(1-g1),rz);tourne(o.k,mix(rx*.5,rx,w2),tourneB*.3*(1-g1),0);o.h.identity();const inv=q2.copy(tourne(q1,0,0,0)).invert().multiply(o.q)
  const pres9=e>0?1:0;let reste=min(d,.05);do{const h=min(reste,1/120);reste-=h;for(const i of [0,1]){const s=cote9(i),q=m.M[i],v=m.VM[i],a=v1.set(s*.435,.47,0).applyQuaternion(inv),ax=px+a.x,ay=py+a.y,az=pz+a.z;let but,raide=60,fr=9
    if(u<T9.choc-.2){const c=v2.set(s*.56,.16+.03*sin(u*3+i),-.24).applyQuaternion(inv);but=lerp(q,[px+c.x,py+c.y,pz+c.z],etape(.3,1.4,u));raide=40}
    else if(u<J0){const k=ch,x=(u-T9.cherche)*7.4+i*1.3,c=v2.set(s*mix(.50,.13+.09*max(0,sin(x*.5+i*2)),k),mix(.02,.86+.10*sin(x),k),mix(-.20,-.06+.10*cos(x*.7+i),k)).applyQuaternion(inv);but=[px+c.x,py+c.y,pz+c.z];raide=mix(50,120,k);fr=11}
    else if(g2<=0){const c=v2.set(s*.52,.0,-.16).applyQuaternion(inv);but=[px+c.x,py+c.y,pz+c.z];raide=46;fr=6}
    else{const x=i===pres9;but=x?[e*.40,.10+.10*(1-w2),-1.44]:[s*.62,.10,-.72];raide=mix(30,120,w2);fr=mix(5,11,w2);v[1]-=9.8*h}
    const f9=Math.exp(-h*fr);for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*raide*h;v[c]*=f9;q[c]+=v[c]*h}
    let x=q[0]-ax,y=q[1]-ay,z=q[2]-az,l=hypot(x,y,z)||1e-4;const L9=clamp(l,.24,.655);if(L9!==l){const c=L9/l;q[0]=ax+x*c;q[1]=ay+y*c;q[2]=az+z*c}if(q[1]<.11){q[1]=.11;if(v[1]<0)v[1]*=-.2;v[0]*=Math.exp(-h*8);v[2]*=Math.exp(-h*8)}}}while(reste>1e-6)
  for(const i of [0,1]){const s=cote9(i);ici(o.M[i],...m.M[i]);o.C[i].set(s*mix(.9,1.0,ch),mix(-.5,.25,ch),mix(.4,.2,ch)).applyQuaternion(o.q)}
  for(const i of [0,1]){const s=cote9(i),P0=m.P0[i],g=i===(e>0?0:1)?ease(clamp((u-J0)/(J1-J0)*1.35)):ease(clamp((u-J0)/(J1-J0)*1.35-.35)),q=lerp(P0,[s*.25,.17,mix(.36,.46,w2)],g);q[1]+=.05*sin(PI*g);ici(o.P[i],...q);vers(o.G[i],s*mix(.22,.10,g),mix(.10,-.55,g),-1);tourne(o.F[i],-1.75*g,-s*.16,0)}
  if(g1>=1)S?.uneFois('genoux',()=>fumees.poussiere?.(p.x,p.floor,p.z,{n:6,v:1.0,taille:.3,force:.4,haut:.3}))
  if(g2>=1)S?.uneFois('corps',()=>Z.corpsAuSol(S))}
 const coucher=S=>{const p=S.q;if(S.couche||p.k!=='fall'||p.air||p.alt>.03)return;S.couche=max(S.u,1e-4);p.agonie={phase:'acharne',quoi:'acharne',pose:'tete31',i:0,passe:.05,ne:t,t:0,res:0,graine:3,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9,sens31:S.sens31};Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null})}
 const vif=typeof sangvif==='object'?sangvif:null
 const jet=Z.jet=(M,y,sens,n,force,haut,ouvert=1)=>{if(!vif?.on||!gore)return;for(let i=0;i<n;i++){const a=Math.random()*tau,r=.09*Math.random();v1.set(r*sin(a),y+.03*sens,-r*cos(a)).applyMatrix4(M);v2.set(sin(a)*ouvert*(.2+.8*Math.random())*force,sens*haut*(.55+.6*Math.random()),-cos(a)*ouvert*(.2+.8*Math.random())*force).transformDirection(M).multiplyScalar(hypot(ouvert*force,haut)*(.7+.4*Math.random()));vif.jeter(v1.toArray(),v2.toArray(),.008+.016*Math.random()**2)}}
 const OZ=1.5,flaque=(e,xh,zh)=>(trait,coulee,v)=>{const g=ease(clamp(v/1.2)),r=mix(.03,.27,g),z0=zh+OZ;trait(xh-.03,z0+.02,xh+e*.06,z0-.10,r,r*.90,.08);for(const [x,z,a,L,co,w0,w1,rb,re] of [[.02,-.10,-1.35,.50,.5,.10,.036,.062,.0],[.10,-.02,-.35,.46,-.5,.09,.034,.056,.10],[-.10,-.06,-2.45,.44,.4,.09,.034,.054,.05],[-.12,.06,2.75,.36,-.4,.08,.030,.050,.18]]){const u=1-Math.pow(1-clamp((v-.12-re)/1.05),3);if(u>0)coulee(xh+e*x,z0+z,e>0?a:PI-a,L+r*.5,co*e,w0,w1,rb,u)}
  const w=v-1.4;if(w>0){const g=ease(clamp(w/1.0)),r=mix(.05,.40,g);trait(0,-1.12+OZ,-e*.18,-1.34+OZ,r,r*.90,.10);trait(-e*.12,-1.24+OZ,-e*.56,-1.46+OZ,r*.70,r*.56,.10);for(const [x,z,a,L,co,w0,w1,rb,re] of [[-.10,-1.46,-1.75,.70,-.4,.13,.050,.080,.0],[-.44,-1.50,-2.35,.62,.4,.12,.046,.074,.06],[-.56,-1.36,3.05,.60,-.4,.12,.044,.072,.02],[-.36,-1.10,2.25,.54,.4,.11,.042,.066,.10],[.10,-1.34,-.75,.36,.4,.10,.040,.060,.08]]){const u=1-Math.pow(1-clamp((w-.10-re)/.95),3);if(u>0)coulee(e*x,z+OZ,e>0?a:PI-a,L+r*.5,co*e,w0,w1,rb,u)}}}
 Z.corpsAuSol=S=>{secousse?.(.40);const q=S.q,x=q.x-sin(q.h)*.7,z=q.z-cos(q.h)*.7;F.onde29?.(S,x,z,.42,{fentes:0,balaie:0,portee:4.6,gerbe:false});for(let i=0;i<20;i++){const h=i/20*tau,v=.7+1.0*Math.random();F.poudre?.jette(4,x+sin(h)*.45,S.sol+.08,z+cos(h)*.45,sin(h)*v,.2+.5*Math.random(),cos(h)*v,.24+.2*Math.random(),.9+.6*Math.random(),0xdfe4ee,{w:.4,p:.25})}signal('fatal',{acte:'sol',p:S.p,q:S.q})}
 Z.tourner=tourner;Z.suite=suite;Z.chair=chairM
 const sillon=Z.sillon=(()=>{const m=60,P=[],C9=[],I=[],mat=new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false});for(let i=0;i<=m;i++){const u=i/m,a=mix(-1.75,1.55,u),h=Math.pow(sin(PI*Math.pow(u,.8)),.7),re=mix(1.22,1.58,u),ri=re-.02-.34*h;for(const [r,q] of [[ri,0],[mix(ri,re,.62),.10*h],[mix(ri,re,.90),.42*h],[re-.012,1.05*h],[re+.014,0]]){P.push(r*sin(a),0,-r*cos(a));C9.push(q*.93,q*.97,q)}if(i<m)for(let k=0;k<4;k++){const o=i*5+k;I.push(o,o+1,o+5,o+1,o+6,o+5)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C9,3));g.setIndex(I);g.boundingSphere=new T.Sphere(V(),2);const o=new T.Mesh(g,mat);o.visible=false;o.name='sillon32';o.renderOrder=4;world.add(o);F.metaux?.push?.(mat);return {o,mat,n:m*24}})()
 const trancher=S=>{const u=S.u,o=sillon.o,k=clamp(u/.12),e=u<.24?1:Math.exp(-(u-.24)*4.2);o.visible=u>=0&&e>.02;if(!o.visible)return;const s=S.sens;o.position.set(S.Px[0]+S.av[0]*.42,S.ycou,S.Px[1]+S.av[2]*.42);o.rotation.set(0,S.h,0);o.rotateZ(-.10*s);o.scale.set(s*(1+.05*u),1,1+.05*u);sillon.mat.opacity=.95*e;o.geometry.setDrawRange(0,Math.floor(sillon.n/24*k)*24)}
 const film=A.outils.film([0,{w:0,b:[.62,.78,.04],a:[-.40,.11,-.38],l:[-1.75,.24],c:{rx:.04,ry:-.80,rz:-.04,bas:.11,tx:.08,ty:.58},s:[-.05,.18,.05,-.28]}],[1,{w:1}],[1.05,{b:[.42,.80,-.50],a:[-.48,.34,-.12],l:[.15,.02],c:{rx:.06,ry:.14,bas:.13},s:[-.06,-.05,.06,.0],v:1}],[1.32,{b:[-.36,.74,-.42],a:[-.62,.26,.22],l:[1.55,.0],c:{rx:.10,ry:.60,rz:.03,bas:.17,tx:.04,ty:-.36},s:[-.09,-.34,.08,.34]}],[2.0,{b:[-.34,.34,-.36],l:[1.75,-.30],c:{rx:.08,ry:.50,bas:.14,ty:-.24}}],
  [3.6,{b:[.48,.06,-.28],a:[-.52,.04,-.12],l:[-.45,-.62],c:{rx:.02,ry:.0,rz:0,bas:.02,ty:0,tx:0},s:[-.05,-.08,.05,.08]}],[1+T9.cherche+.10,{}],[1+T9.cherche+.75,{c:{rx:.04,ry:-.12,ty:-.55,tx:.02}}],[1+T9.tombe+.10,{}],[1+T9.tombe+.60,{c:{rx:.08,ry:-.12,ty:-.50,tx:.22}}],[1+T9.leve-.45,{}],[1+T9.leve-.05,{b:[.54,.66,-.46],l:[-.60,1.15],c:{rx:.02,ry:-.12,bas:.02,ty:-.06,tx:.02}}],[1+T9.leve+.36,{b:[.50,.42,-.26],a:[-.56,.06,-.10],l:[1.05,2.20],c:{rx:-.05,ry:-.10,bas:0,ty:.10,tx:.06},v:1}],[1+T9.fin+.3,{}])
 const calme=p=>{const e=p.elan9;if(e){e.lx=p.x;e.lz=p.z;e.vx=e.vz=0}}
 style.geste=S=>{const p=S.p,u=S.u;if(p.elan9)p.elan9.t=9;calme(p);calme(S.q);const m=S.geste=A.outils.poser(p,film,u<0?0:1+u)
  if(u<0){const w=etape(.25,1.15,S.t),x=.8*etape(F.T.lache+.16,F.T.lache+F.T.arrive+.20,S.t)**2,o=film[0],n=film[2];m.b=o.b.map((v,i)=>mix(v,n.b[i],x));m.a=o.a.map((v,i)=>mix(v,n.a[i],x));for(const k of ['rx','ry','rz','bas','tx','ty'])m[k]=mix(o.c[k]||0,n.c[k]||0,x)*w;m.w=w;p.point=o.l.map((v,i)=>mix(i?.44:-.337,mix(v,n.l[i],x),w));m.s=w>.4?o.s:null}
  if(S.sens<0&&u<T9.leve-.6){const k9=1-etape(1.4,2.4,u);for(const k of ['ry','rz','ty','tx'])m[k]*=mix(1,-1,k9);m.b=[mix(m.b[0],u<0?-.22:mix(-.22,.62,etape(.02,.32,u)),k9),m.b[1]+.04*k9,mix(m.b[2],u<0?-.40:m.b[2],k9)];if(p.point)p.point[0]*=mix(1,-1,k9)}
  if(S.sens<0&&u>=2.4){const k9=mix(-1,1,etape(T9.leve-1.0,T9.leve-.05,u));m.ty*=k9;m.ry*=k9}
  if(p.gaucher){const a9=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-a9[0],a9[1],a9[2]];for(const k of ['ry','rz','ty'])m[k]*=-1;if(p.point)p.point[0]*=-1}
  p.pose=(A9,B9)=>{A9.lerp(v2.set(...m.a),m.w);B9.lerp(v3.set(...m.b),m.w)}}
 {const c0=fight.corps,K9=['px','py','pz','rx','ry','rz','tx','ty','tz'];fight.corps=(p,d)=>{const o=c0?.(p,d),S=F.S,m=p.mise9;if(!o||!m||p!==S?.p||S.style!==style)return o;const w=etape(.25,1.0,S.t);for(const k of K9)o[k]=mix(o[k]||0,m[k]||0,w);return o}}
 {const k0=keyPose;keyPose=p=>{const o=k0(p),S=F.S;if(!o||p!==S?.p||S.style!==style)return o;const w=1-etape(.25,1.0,S.t);o.pos.multiplyScalar(w);o.rot.set(o.rot.x*w,o.rot.y*w,o.rot.z*w);o.tour*=w;o.sweep*=w;return o}}
 {const an=animate;animate=function(p,d){an(p,d);const S=F.S;if(S&&S.style===style&&p===S.p)p.rig.position.z*=1-etape(.25,1.0,S.t)}}
 const debout=()=>clamp((1.05-camera.aspect)/.4)
 const COTE=1.55
 style.contact=S=>{const q=S.q,p=S.p;q.h=S.h+PI;q.dir=S.h;q.root.rotation.y=q.h;q.root.updateMatrixWorld(true);S.Qx=[q.x,q.z];S.Px=[p.x,p.z];{const x=q.x-S.x,z=q.z-S.z;S.Q=[x*S.av[0]+z*S.av[2],x*S.dr[0]+z*S.dr[2]]}
  v1.set(0,q.face.position.y,0);q.body.localToWorld(v1);S.T0=[(v1.x-S.x)*S.av[0]+(v1.z-S.z)*S.av[2],(v1.x-S.x)*S.dr[0]+(v1.z-S.z)*S.dr[2],v1.y];v1.set(0,.73,0);q.body.localToWorld(v1);S.ycou=v1.y
  const libre=(l,c)=>{const x=S.Qx[0]+S.av[0]*l+S.dr[0]*c,z=S.Qx[1]+S.av[2]*l+S.dr[2]*c;return hypot(x,z)<radius-.8&&abs(level(x,z)-S.sol)<.10},d=-S.sens;S.place=1;for(let k=.2;k<=1.01;k+=.1)if(!libre(-1.62*k,d*.66*k)||!libre(-.95*k,d*.95*k)){S.place=max(.35,k-.1);break}S.loin=1;for(let k=.2;k<=1.01;k+=.1)if(!libre(-.45,S.sens*COTE*k)){S.loin=max(.3,k-.1);break}
  S.haut31=debout();S.C=[q.x,q.floor+1.3,q.z];coupCote.mines?.(q)
  S.mimes29=[[0,'quoi31',0,.06,0,.24,.2],[.45,'peur31',0,-.06,.0,.22,.8],[1.25,'peur31',.06,-.14,.04,.20,1],[T9.choc,'sonne31',.05,.08,-.06,.40,.6],[T9.pose+.10,'sonne31',-.03,.04,.10,.44,.1],[T9.pose+.62,'quoi31',.16,.02,0,.30,0],[T9.pose+1.02,'quoi31',-.17,.02,0,.30,0],[T9.pose+1.42,'guigne31',-S.sens*.22,.05,0,.26,.1],[T9.pose+1.86,'peur31',-S.sens*.24,.08,.0,.18,1],[T9.genoux+.05,'peur31',0,.02,.04,.22,.5],[T9.tombe+.02,'serre31',0,0,0,.30,.5],[T9.tombe+.55,'ouf31',S.sens*-.12,-.08,0,.36,0],[T9.tombe+1.25,'sonne31',S.sens*.05,.10,.03,.50,0],[T9.leve+.05,'mort31',0,.06,.03,.55,0]];S.cils29=[[T9.pose+.32,.10],[T9.pose+.50,.09],[T9.pose+1.62,.10],[T9.tombe+.95,.22]]
  S.trait31=null}
 style.avant=(S,ds)=>{const q=S.q,p=S.p,u=S.u;if(u<0)return;q.h=S.h+PI;q.x=S.Qx[0];q.z=S.Qx[1]
  const L0=(S.Px[0]-S.Qx[0])*S.av[0]+(S.Px[1]-S.Qx[1])*S.av[2],k=1-(1-clamp(u/.95))**3,l=mix(L0,-.42,k),c=S.sens*COTE*S.loin*k;p.x=S.Qx[0]+S.av[0]*l+S.dr[0]*c;p.z=S.Qx[1]+S.av[2]*l+S.dr[2]*c;p.h=S.h+S.sens*PI*ease(clamp(u/.90))**.9;p.dir=p.h}
 const YEUX=[[0,0,0,1.0,-.3],[.30,0,-.04,1.5,-.6],[1.2,.05,-.12,1.6,-.8],[T9.choc,0,0,.1,.3]]
 const regarder=S=>{const p=S.q,u=S.u;if(u>=T9.choc){p.regard18=null;return}let i=0;while(i<YEUX.length-2&&u>YEUX[i+1][0])i++;const a=YEUX[i],b=YEUX[i+1],k=ease(clamp((u-a[0])/(b[0]-a[0])*1.6));p.regard18=[1,2,3,4,5].map(j=>j<5?mix(a[j],b[j],k):0)}
 style.pas=(S,d,ds)=>{const u=S.u,q=S.q;coucher(S);if(u>=T9.decolle&&q.k==='agonie')S.uneFois('coupe32',()=>{couper(q);S.uCoupe=u;jet(q.body.matrixWorld,COL,1,26,1.6,1.5)})
  trancher(S);regarder(S);const H=q.sanstete11;if(H){porter(S,u);H.G9.visible=!(u>T9.vertige&&u<T9.choc)}
  if(H&&vif?.on&&gore){const MB=q.body.matrixWorld,MT=H.n.matrixWorld
   if(u<T9.tombe){const n=Math.floor((u+.10)/.36);if(S.bat31!==n){S.bat31=n;const f=Math.exp(-n*.050);jet(MB,COL,1,Math.round(17*f)+3,.50,3.0*f+1.0,.45)}}
   if(u<T9.choc){const n=Math.floor(u/(u<T9.vertige?.060:.14));if(S.sem31!==n){S.sem31=n;jet(MT,H.y0-.46,-1,2,.75,1.1,.8)}}
   if(u>=T9.pose-.05){S.uneFois('nappe',()=>{const s=sin(q.h),c=cos(q.h),x=H.G9.position.x-q.x,z=H.G9.position.z-q.z;m1.makeRotationY(q.h).setPosition(q.x-s*OZ,S.sol,q.z-c*OZ);vif.commencer(m1,{});vif.neuf=true;S.flaque=flaque(S.sens,c*x-s*z,s*x+c*z)});if(u>=T9.tombe)S.uneFois('gorgee',()=>jet(MB,COL,1,18,1.0,1.4,1));vif.verser(S.flaque,u<T9.tombe?min(1.35,u-T9.pose+.05):1.40+u-T9.tombe-.02)}}
  if(vif?.on)vif.avancer(ds)
  if(u>T9.choc+.35)S.uneFois('lache31',()=>{const e=S.sens;if(q.armed&&q.weapon!=='hands'){const o=fight.unhand(q,q.h+PI*.5*e,1.0)?.flying;if(o){o.v.set(S.dr[0]*e*.9+S.av[0]*.5,.8,S.dr[2]*e*.9+S.av[2]*.5);o.w?.multiplyScalar(.35)}}if(hasShield(q)){q.ecu=false;signal('shield',{p:q,h:q.h+PI});const o=heap.findLast(x=>x.owner===q&&x.quoi==='ecu');if(o){o.v.set(S.dr[0]*e*1.6+S.av[0]*1.2,1.0,S.dr[2]*e*1.6+S.av[2]*1.2);o.w?.multiplyScalar(.5)}}})
  if(u>=T9.choc)S.uneFois('choc',()=>{Z.tombe(S);if(H?.menton)H.menton.visible=false;if(q.outfit==='armure'&&q.head.visible&&!q.nue9){const o=F.envoler?.(S),k=-S.sens;if(o){o.v.set(S.dr[0]*k*2.7+S.av[0]*3.6,2.9,S.dr[2]*k*2.7+S.av[2]*3.6);o.w?.set(S.av[0]*6*k,1.5,S.av[2]*6*k)}}})
  if(u>=T9.choc+.46)S.uneFois('choc2',()=>{secousse?.(.12);fumees.poussiere?.(H.G9.position.x,S.sol,H.G9.position.z,{n:4,v:.8,taille:.24,force:.35,haut:.2})})
  if(u>T9.foule)S.uneFois('foule',()=>{cheer(2);clameur?.(1.6)})}
 Z.tombe=S=>{secousse?.(.34);const g=S.q.sanstete11?.G9.position;if(!g)return;for(let i=0;i<16;i++){const h=i/16*tau,v=.7+.9*Math.random();F.poudre?.jette(4,g.x+sin(h)*.2,S.sol+.07,g.z+cos(h)*.2,sin(h)*v,.25+.6*Math.random(),cos(h)*v,.20+.18*Math.random(),.8+.5*Math.random(),0xdfe4ee,{w:.42,p:.25})}}
 style.vue=(S,O)=>{const {la,courbe,autour,sortir}=O,t9=S.t,u=S.u,s=S.sens||1,P9=F.T,co=v=>-v*s
  if(u<0){const [l,c0,y]=la(S,S.p,1),[m,e,h]=la(S,S.q,1),mi=(l+m)/2,K=[[.42,...autour(2.42,3.0,.92,.12),.50,.05,1.45,54,.0,0],[P9.moi-.42,...autour(1.80,2.8,.56,.12),.38,.05,1.64,52,.05,0],
    [P9.moi-.40,l+1.34,c0-co(1.56),y+.16,l+.28,c0-co(.30),y+.0,43,s*.10,1],[P9.moi+.50,l+1.12,c0-co(1.24),y+.34,l+.02,c0-co(.02),y-.02,33,s*.03,1],
    [P9.moi+.52,m-1.26,e-co(1.50),h-.02,m-.02,e,h,31,s*.03,1],[P9.lui+.16,m-1.12,e-co(1.34),h+.02,m-.02,e,h,28.5,s*.02,1],[P9.lui+.48,m+.62,e-co(1.62),h+.16,m-.30,e,h-.02,38,0,0],[P9.lache+.26,m+1.62,e-co(.10),h+.44,m-.55,e,h-.10,46,0,0],[P9.lache+.46,m+.92,e+co(1.95),h+.40,m-.30,e,h-.18,43,0,0],[P9.lache+.62,m-.28,e+co(2.74),2.10,m-.06,e,1.50,38,0,0],[P9.lache+1.10,m-.31,e+co(2.75),2.10,m-.06,e,1.50,38,0,0]]
   S.vue0=courbe(K,t9);return sortir(S.vue0,{serre:1,k:etape(0,.62,t9),de:t9<.7,net:t9>P9.moi-.41&&t9<P9.lui+.40?(w9=>({x:w9.x,z:w9.z,y:S.sol,r:1.6}))(t9<P9.moi+.51?S.p:S.q):null},1)}
  const [L1,G]=S.Q,d=-s,k=S.place,o=course(S,u,{}),R9=(l,c)=>[L1+l,G+d*c]
  if(u<T9.vertige){
   const w=etape(.04,.62,u),a=mix(.10,1.05,ease(clamp(u/1.5))),r=mix(2.75,1.62,ease(clamp(u/.95)))-.18*etape(1.0,1.6,u),tl=mix(L1-.06,o.l,w),tc=mix(G,o.c,w),ty=mix(1.50,o.y+.02,w);return sortir([tl-r*sin(a),tc+d*r*cos(a),ty+mix(.60,-.20,ease(clamp((u-.10)/.62))),tl,tc,ty,mix(38,34,w),d*.07*sin(u*1.4),0],{serre:.7,dessus:1,biais:0},1,true)}
  if(u<T9.choc){
   const x=(u-T9.vertige)/(T9.choc-T9.vertige),tl=mix(L1,o.l-.35,etape(.70,1,x)),tc=mix(G,o.c+d*.05,etape(.70,1,x)),ty=mix(mix(1.02,.85,x),S.sol,etape(.72,1,x));return sortir([o.l+.02,o.c,o.y+.05,tl,tc,ty,mix(58,68,x),d*mix(-.35,2.35,x*x*.55+x*.45),0],{serre:1,dessus:0,biais:0},1,true)}
  const [l2,c2]=[S.T0[0]-1.62*k,S.T0[1]+d*.66*k],B=S.sol,suivi=1-etape(T9.pose-.30,T9.pose+.25,u),K=[[T9.choc,l2-2.35,c2-d*.62,B+.36,0,0,0,41,0,0],[T9.pose,l2-2.22,c2-d*.74,B+.46,l2,c2-d*.54,B+.69,39,0,0],[T9.genoux,l2-1.98,c2-d*.72,B+.44,l2,c2-d*.52,B+.66,39,0,0],[T9.tombe+.25,l2-2.06,c2-d*.70,B+.54,l2,c2-d*.48,B+.52,39,0,0],[T9.grue,l2-1.98,c2-d*.66,B+.58,l2,c2-d*.44,B+.50,38,0,0],[T9.leve-.10,L1-4.25,G+d*.02,B+1.52,L1-.95,G-d*.30,B+.60,42,0,0],[T9.fin-.7,L1-4.40,G-d*.10,B+1.02,L1-.60,G-d*.50,B+.96,41,0,0],[T9.fin,L1-4.32,G-d*.14,B+.94,L1-.55,G-d*.54,B+1.02,40,0,0]]
  const V9=courbe(K,u),haut9=debout();if(haut9>0){const n=courbe([[T9.choc,l2-2.30,c2+d*.50,B+.70,0,0,0,44,0,0],[T9.pose,l2-2.10,c2+d*.72,B+1.05,l2+.45,c2-d*.16,B+.86,46,0,0],[T9.genoux,l2-1.95,c2+d*.66,B+1.00,l2+.45,c2-d*.16,B+.82,46,0,0],[T9.tombe+.25,l2-2.05,c2+d*.66,B+1.10,l2+.40,c2-d*.14,B+.66,46,0,0],[T9.grue,l2-2.00,c2+d*.66,B+1.15,l2+.40,c2-d*.14,B+.66,45,0,0],[T9.leve-.10,l2-2.75,c2+d*.85,B+2.00,l2+.55,c2-d*.42,B+.78,52,0,0],[T9.fin,l2-2.90,c2+d*.80,B+1.72,l2+.60,c2-d*.46,B+.92,51,0,0]],u);for(let i=0;i<8;i++)V9[i]=mix(V9[i],n[i],haut9)}
  if(suivi>0){V9[3]=mix(V9[3],o.l,suivi);V9[4]=mix(V9[4],o.c,suivi);V9[5]=mix(V9[5],o.y+.02,suivi)}
  return sortir(V9,{serre:.7,dessus:1,biais:0},1,true)}
 F.styles.unshift(style)
 {const B=typeof bande18==='object'?bande18:null;if(B){B.fiches.tete=[style.coup,16.2,1.24];const v0=B.aVenir,lame=p=>p?.armed&&blades.has(p.weapon);B.aVenir=()=>{const L=v0();if(Z.on&&F.on&&bot&&fatal.libre()&&!roam?.active&&(lame(a)||lame(b))&&!L.includes('tete'))L.push('tete');return L}}}
 style.fin=S=>{sillon.o.visible=false;S.q.regard18=null;const H=S.q.sanstete11;if(H)H.G9.visible=true}
 listeners.push((name,e)=>{if(name==='mend'||name==='round'||name==='town'||name==='gore'&&!e.on)for(const p of name==='mend'?[e.p]:fighters)if(p.sanstete11?.G9.name==='tete31'){acharne.recoller(p);p.regard18=null}})
 {const c0=contacts;contacts=(...r)=>{if(F.S?.style!==style)return c0(...r);for(const p of fighters)terrain(p)}}
}
//@@ coup-jambes.js
'use strict'
const coupJambes={on:true}
if(!R.software&&typeof fatal==='object'&&fatal.styles&&typeof coupTete==='object'&&coupTete.coupe&&typeof empoigne==='object'&&empoigne.outils){
 const Z=coupJambes,F=fatal,A=apparat,{etape,secousse,clameur}=A.outils,{repere,ici,vers,tourne,cote9,etatDe}=empoigne.outils,{coupe,tourner,suite,chair:chairM,jet,sillon}=coupTete,v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler(),m1=new T.Matrix4(),m2=new T.Matrix4(),haut=V(0,1,0),un=V(1,1,1)
 const T9={tombe:1.12,sol:1.42,bas:1.80,leve:3.05,prend:4.05,tient:4.45,essaie:4.75,lache:5.70,bascule:6.20,dos:6.98,foule:7.30,grue:7.75,epaule:8.75,rend:99,fin:10.5}
 Z.T=T9
 const style=Z.style={nom:'jambes',lent:true,pres:1.62,son:'jambes',coup:3.42,T:T9,
  convient:(p,q)=>Z.on&&bot&&fatal.libre()&&gore&&saignee.on&&p.armed&&blades.has(p.weapon)&&p.geste==='fauche'&&q.chair&&q.outfit!=='mannequin'&&!q.light&&!p.light&&!q.tronc10&&!q.sanstete11&&!q.jambes33&&!(q.corps?.perdu.has('jambeG')&&q.corps.perdu.has('jambeD')),
  allure:S=>{const u=S.u;return u<.34?.13:u<T9.tombe?.42:1}}
 style.debut=S=>{const p=S.p;S.sens=S.sens31=p.cote<0?-1:1;S.cam=S.q.gaucher?1:-1}
 const RJ=.122,JAMBE={cle:'jambe33',R:RJ,os:[0,-.012,.052,.25],arteres:[[.045,.062,.014],[-.05,.058,.011]],paquets:9},peauJ=tourner(suite([RJ*1.003,.001],[RJ*1.04,-.10],8),0,0)
 const tranche=(p,par)=>{const g=new T.Group(),d9=new T.Mesh(coupe(p.skinMat.color.getHex(),JAMBE),chairM),c=new T.Mesh(peauJ,p.skinMat);d9.castShadow=c.castShadow=true;d9.receiveShadow=true;g.add(d9,c);par.add(g);return g}
 const nues=new Map(),jambeNue=(p,g)=>{const c=p.skinMat.color.getHex(),cle=(g?'-':'')+c;let q=nues.get(cle);if(!q){const M=(y,s,rz)=>new T.Matrix4().compose(V(0,y,0),new T.Quaternion().setFromEuler(new T.Euler(0,0,rz)),V(1,s,1));q=saignee.souder([[chair('mollet',0,g),M(0,.34,PI)],[chair('pied',0,g),M(-.19,1,0)]],c,(x,y,z)=>{const a=atan2(x,z),h=.13-.03*(.5+.5*sin(a*3+1))-.05*max(0,sin(a*5+.4));return clamp((y-h)/.012)*.9});if(nues.size>12)nues.clear();nues.set(cle,q)}const m=new T.Mesh(q,saignee.matiereChair);m.castShadow=m.receiveShadow=true;return m}
 const bouts=z=>z==='jambeG'?['shinL','footL']:['shinR','footR']
 const couper=Z.couper=p=>{if(p.jambes33)return p.jambes33;p.root.updateMatrixWorld(true);const J=p.jambes33={B:[null,null],M:[new T.Matrix4(),new T.Matrix4()]}
  for(const i of [0,1]){const l=p.legs[i],z=i?'jambeD':'jambeG';if(p.corps.perdu.has(z))continue;const fer=p.outfit==='armure'&&!l.nu&&p.corps.fer[z]>0,pied=l.foot.getWorldPosition(V()),genou=l.b.knee.getWorldPosition(V()),base=V(pied.x,level(pied.x,pied.z),pied.z),b=J.B[i]={fer,z,base,genou,pied}
   if(fer){b.S=l.b.shin.matrixWorld.clone();b.P=l.foot.matrixWorld.clone();b.haut=tranche(p,world);b.bas=tranche(p,l.leg);v1.copy(genou).sub(pied).normalize();b.H=new T.Matrix4().compose(v2.copy(genou).addScaledVector(v1,-.050),q1.setFromUnitVectors(haut,v1),un);b.haut.matrixAutoUpdate=false}
   else{p.corps.perdu.add(z);dressLimb(p,z);const g=b.g=new T.Group();g.add(jambeNue(p,i===0));{const h=tranche(p,g);h.position.y=.212;h.scale.set(.90,1,.90)}g.matrixAutoUpdate=false;world.add(g);b.G=new T.Matrix4().compose(v1.copy(base).setY(base.y+.30),q1.setFromEuler(e9.set(0,p.h+(i?-.10:.10),0,'YXZ')),un);b.H=b.G.clone().multiply(m1.makeTranslation(0,.212,0))}}
  return J}
 const recoudre=Z.recoudre=p=>{const J=p.jambes33;if(!J)return;for(const b of J.B)if(b){b.haut?.removeFromParent();b.bas?.removeFromParent();b.g?.removeFromParent();b.forme?.dispose();if(b.libre&&b.S&&p.corps.fer[b.z]>0&&p.outfit==='armure')for(const n of bouts(b.z))setJoint(p,n,identity)}p.jambes33=null;for(const l of p.legs){l.px=null;l.swing=null}}
 const deplacer=(b,M,dx,dy,dz,q)=>{M.makeTranslation(b.base.x+dx,b.base.y+dy,b.base.z+dz).multiply(m1.makeRotationFromQuaternion(q)).multiply(m1.makeTranslation(-b.base.x,-b.base.y,-b.base.z))}
 {const j0=jamber13;jamber13=(p,l,hanche,genou,pied,pli)=>{j0(p,l,hanche,genou,pied,pli);const J=p.jambes33;if(!J)return;const i=p.legs.indexOf(l),b=J.B[i];if(!b)return
  if(!b.fer)return;if(l.nu&&!l.perdu){p.corps.perdu.add(b.z);dressLimb(p,b.z);b.bas.visible=b.haut.visible=false;b.fer=false;return}
  v1.copy(pied).sub(hanche).normalize();v2.copy(hanche).addScaledVector(v1,.34);v3.copy(v2).addScaledVector(v1,.34);frame3(l.b.thigh,hanche,v2,pli);frame3(l.b.knee,hanche,v3,pli,.5,true);l.b.knee.position.copy(v2);l.knee.position.copy(v2);b.bas.position.copy(v2).addScaledVector(v1,.108);b.bas.quaternion.setFromUnitVectors(haut,v4.copy(v1))
  if(b.libre)return;l.leg.updateWorldMatrix(true,false);m2.copy(l.leg.matrixWorld).invert();const M=J.M[i];m1.multiplyMatrices(m2,M).multiply(b.S).decompose(l.b.shin.position,l.b.shin.quaternion,l.b.shin.scale);m1.multiplyMatrices(m2,M).multiply(b.P).decompose(l.foot.position,l.foot.quaternion,l.foot.scale)}}
 const chausser=J=>{for(const i of [0,1]){const b=J.B[i];if(!b||b.libre)continue;if(b.haut){b.haut.matrix.multiplyMatrices(J.M[i],b.H);b.haut.matrixWorldNeedsUpdate=true}if(b.g){b.g.matrix.multiplyMatrices(J.M[i],b.G);b.g.matrixWorldNeedsUpdate=true}}}
 const poserBottes=Z.poserBottes=p=>{const J=p.jambes33;if(!J)return;p.root.updateMatrixWorld(true);for(const i of [0,1]){const b=J.B[i];if(!b||b.libre)continue;const M=J.M[i],g=new T.Group(),enfant=(o,W)=>{o.removeFromParent();o.matrixAutoUpdate=true;W.decompose(o.position,o.quaternion,o.scale);g.add(o);return o}
  v1.set(b.base.x,b.base.y+.29,b.base.z);m2.copy(M).multiply(m1.makeTranslation(v1.x,v1.y,v1.z));m2.decompose(v2,q1,v3);const pos=v2.clone(),quat=q1.clone(),inv=new T.Matrix4().compose(pos,quat,un).invert(),W=o=>new T.Matrix4().multiplyMatrices(inv,M).multiply(o);let half=[.17,.30,.24]
  if(b.g)enfant(b.g,W(b.G))
  else{if(!b.fer)continue;const [ns,np]=bouts(b.z),L=[[ns,W(b.S)],[np,W(b.P)]],X=[];for(const [n,m] of L){const q=pieceOf(p.suit,[n]),A9=q.g.attributes.position;for(let k=0;k<A9.count;k++){v1.fromBufferAttribute(A9,k).applyMatrix4(m);X.push(v1.x,v1.y,v1.z)}}
   const f=b.forme=new T.BufferGeometry();f.setAttribute('position',new T.Float32BufferAttribute(X,3));const tout=new T.Mesh(f,p.hard);tout.visible=false;g.add(tout)
   for(const [n,m] of L){const x=new T.Mesh(pieceOf(p.suit,[n]).g,p.hard);x.castShadow=x.receiveShadow=true;enfant(x,m);setJoint(p,n,null)}enfant(b.haut,W(b.H))}
  world.add(g);const o=toss(g,half,pos,quat,[0,0,0],{owner:p,kind:'membre',spin:0,quoi:b.g?'membre':'tibia'});o.w.set(0,0,0);b.libre=o;v1.set(0,1,0).applyQuaternion(quat);if(v1.y>.995&&M.elements[13]<.03){o.rest=o.down=true;o.sol=level(pos.x,pos.z)}else{o.v.set(0,-.6,0);o.w.set(.6,0,.4)}}}
 const RECUL=.44
 agonie.poses.jambes33=(p,o,A9,d)=>{
  repere(p,p.h);const D=carrure(p),cp=cos(p.h),sp=sin(p.h),S=F.S?.q===p?F.S:null,e=A9.cam33||-1,J=p.jambes33;let m=A9.mou33
  if(!m){const vu=etatDe(p).vu,loc=v=>{const x=v.x-p.x,z=v.z-p.z;return [cp*x-sp*z,v.y-p.floor,sp*x+cp*z]};m=A9.mou33={b0:loc(vu.b),M:[0,1].map(i=>loc(vu.M[i])),VM:[0,1].map(()=>[0,0,0]),u:0,k:A9.recul33??1}}
  const u=m.u=S?S.u:m.u+d,[bx0,by0,bz0]=m.b0,hS=J&&J.B.some(b=>b&&!b.fer)?.33:.385,k9=m.k,w1=etape(0,.75,u),air=clamp(u/T9.tombe),g1=clamp((u-T9.tombe)/(T9.sol-T9.tombe)),x=u-T9.sol,g2=clamp((u-T9.bascule)/(T9.dos-T9.bascule)),w2=g2*g2*(1.30-.30*g2),y2=u-T9.dos
  const mou=x>0?Math.exp(-x*6.5)*cos(x*19)*.075:0,bat=.022*sin(u*2.4),bas9=etape(T9.bas-.15,T9.bas+.30,u)*(1-etape(T9.leve-.05,T9.leve+.35,u)),leve9=etape(T9.leve,T9.leve+.45,u)*(1-etape(T9.prend-.10,T9.prend+.20,u)),pris9=etape(T9.prend-.05,T9.prend+.35,u)*(1-etape(T9.tient,T9.tient+.45,u)),vois9=etape(T9.essaie-.1,T9.essaie+.3,u)*(1-etape(T9.lache,T9.lache+.3,u))
  let py=u<T9.tombe?by0+.07*sin(PI*.5*min(1,u/.45)):x<0?mix(by0+.07,hS,g1*g1):hS-mou*(1-g2),pz=bz0+RECUL*k9*w1,rx=-.30*etape(.10,.55,u)*(1-g1)-.10*g1*(1-g2)+bat*(1-air)-.10*bas9+.16*leve9-.34*pris9-.02*vois9,rz=.06*sin(u*7.5)*etape(.35,.6,u)*(1-g1)+.03*sin(u*1.7)*(x>0?1:0)*(1-g2),ry=0
  const th=w2*(PI/2-.04),px=bx0-e*hS*sin(th),saut9=g2>=1&&y2<.22?.045*4*(y2/.22)*(1-y2/.22):0;py=mix(py,.50,ease(g2))+saut9;rx=mix(rx,-.06,ease(g2*1.4));rz=mix(rz,e*th,ease(g2*3));ry=.10*e*w2
  ici(o.b,px,py,pz);tourne(o.q,rx,ry,rz);tourne(o.k,mix(rx*.35,-.10,w2),ry,mix(rz*.5,e*th,w2))
  const ou9=-e*.42*leve9;o.h.setFromEuler(e9.set(-.40*etape(.25,.60,u)*(1-g1)-.26*bas9+.34*leve9-.26*pris9-.10*vois9,ou9+.16*sin(u*3.1)*bas9,.10*sin(u*5.2)*etape(T9.lache+.1,T9.bascule,u)*(1-g2)-e*.12*w2))
  const inv=q2.copy(tourne(q1,0,0,0)).invert().multiply(o.q),B1=J?.B[1]||J?.B[0],tenue=m.botte;let reste=min(d,.05);do{const h=min(reste,1/120);reste-=h;for(const i of [0,1]){const s=cote9(i),q=m.M[i],v=m.VM[i],a=v1.set(s*.435,.47,0).applyQuaternion(inv),ax=px+a.x,ay=py+a.y,az=pz+a.z;let but,raide=70,fr=9;const corps=(x,y,z)=>{const c=v2.set(x,y,z).applyQuaternion(inv);return [px+c.x,py+c.y,pz+c.z]}
    if(u<T9.sol){const w=u*12+i*2.4;but=corps(s*(.66+.10*sin(w)),.52+.26*cos(w)*etape(.2,.5,u)+.18*g1,-.10+.20*sin(w*.7));raide=mix(40,95,air)}
    else if(tenue&&u<T9.lache){const c=tenue[i];but=[c[0],c[1],c[2]];raide=150;fr=13}
    else if(u<T9.prend-.10)but=corps(s*mix(.60,.52,bas9),mix(.10,-.04,bas9)+.05*Math.exp(-x*3)*sin(x*16+i),-.30-.06*bas9)
    else if(u<T9.bascule){but=corps(s*.34,.22,-.44);raide=60}
    else if(g2<1){but=corps(s*(.74),.60-.2*g2,-.25+.30*sin(u*9+i*2));raide=70}
    else{const bas=s*e<0;but=bas?[px-e*.02,.11,pz-.52]:[px-e*.10,.16,pz-.60];raide=bas?60:44;v[1]-=9.8*h}
    const f9=Math.exp(-h*fr);for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*raide*h;v[c]*=f9;q[c]+=v[c]*h}
    let X=q[0]-ax,Y=q[1]-ay,Z9=q[2]-az,l=hypot(X,Y,Z9)||1e-4;const L9=clamp(l,.24,.655);if(L9!==l){const c=L9/l;q[0]=ax+X*c;q[1]=ay+Y*c;q[2]=az+Z9*c}if(q[1]<.11){q[1]=.11;if(v[1]<0)v[1]*=-.2;v[0]*=Math.exp(-h*8);v[2]*=Math.exp(-h*8)}}}while(reste>1e-6)
  for(const i of [0,1]){const s=cote9(i);ici(o.M[i],...m.M[i]);o.C[i].set(s*.95,-.35,.35).applyQuaternion(o.q)}
  for(const i of [0,1]){const s=cote9(i),f=u<T9.tombe?.10*sin(u*13+i*PI)*etape(.3,.5,u):0;v1.set(s*.222,.036,0).applyQuaternion(o.k).add(o.b);v2.set(mix(s*.03,e*1,w2),mix(-1,.02+.05*Math.exp(-max(0,y2)*4)*sin(y2*11+i),w2),mix(f,s*e>0?-.34:-.10,w2)).normalize().applyQuaternion(tourne(q1,0,0,0));o.P[i].copy(v1).addScaledVector(v2,.68);vers(o.G[i],s*.10,0,-1);tourne(o.F[i],0,0,0)}
  if(x>=0)S?.uneFois('moignons',()=>Z.auSol(S));if(g2>=1)S?.uneFois('dos',()=>Z.surLeDos(S))}
 const coucher=S=>{const p=S.q;if(S.couche||p.k!=='fall'||p.air||p.alt>.03)return;S.couche=max(S.u,1e-4);p.agonie={phase:'acharne',quoi:'acharne',pose:'jambes33',i:0,passe:.05,ne:t,t:0,res:0,graine:3,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9,sens31:S.sens,cam33:S.cam,recul33:S.place};Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null})}
 const poudrer=(x,z,n,r,v,s)=>{for(let i=0;i<n;i++){const h=i/n*tau,w=v*(.7+.6*Math.random());F.poudre?.jette(4,x+sin(h)*r,level(x,z)+.07,z+cos(h)*r,sin(h)*w,.2+.6*Math.random(),cos(h)*w,s*(.8+.5*Math.random()),.8+.6*Math.random(),0xdfe4ee,{w:.42,p:.25})}}
 Z.auSol=S=>{const q=S.q;secousse?.(.34);fatal.onde29?.(S,q.x+S.av[0]*RECUL*S.place,q.z+S.av[2]*RECUL*S.place,.45,{fentes:0,balaie:0,portee:4.8,gerbe:false});poudrer(q.x+S.av[0]*RECUL*S.place,q.z+S.av[2]*RECUL*S.place,16,.34,1.0,.22);const M=q.body.matrixWorld;for(const s of [-1,1]){v1.set(s*.222,-.36,0).applyMatrix4(M);m1.makeTranslation(v1.x,S.sol+.06,v1.z);jet(m1,0,1,16,1.5,1.1,1)}const o=F.envoler?.(S);if(o){o.v.set(S.av[0]*2.0-S.dr[0]*S.cam*2.6,4.4,S.av[2]*2.0-S.dr[2]*S.cam*2.6);o.w?.set(S.dr[0]*7,1.2,S.dr[2]*7)}}
 Z.surLeDos=S=>{const q=S.q;secousse?.(.36);poudrer(q.x+S.av[0]*RECUL*S.place+S.dr[0]*S.cam*.9,q.z+S.av[2]*RECUL*S.place+S.dr[2]*S.cam*.9,20,.6,1.1,.24);signal('fatal',{acte:'sol',p:S.p,q})}
 const O9=new T.Quaternion(),bottes=(S,u)=>{const p=S.q,J=p.jambes33;if(!J)return;const m=p.agonie?.mou33,cp=cos(p.h),sp=sin(p.h),i1=J.B[1]?1:0
  for(const i of [0,1]){const b=J.B[i];if(!b)continue;const s=cote9(i),t9=max(0,u-.05),br=.10*Math.exp(-t9*2.6)*sin(t9*13+i*1.3)
   q1.setFromEuler(e9.set(0,p.h,0)).multiply(q2.setFromEuler(e9.set(br*.6,0,br*s))).multiply(O9.setFromEuler(e9.set(0,-p.h,0)))
   if(i!==i1||!m||u<T9.prend+.30){deplacer(b,J.M[i],0,0,0,q1);if(i===i1&&m)m.botte=u>T9.prend-.05?prises(b,p,J.M[i],cp,sp):null;continue}
   const x0=b.base.x-p.x,z0=b.base.z-p.z,bl=[cp*x0-sp*z0,0,sp*x0+cp*z0],k=ease(clamp((u-T9.prend-.30)/.55)),z1=m.b0[2]+RECUL*m.k,tenue=[.02,.80+.012*sin(u*9),z1-.60],sec=.10*sin(u*17)*etape(T9.essaie+.35,T9.essaie+.5,u)*(1-etape(T9.lache-.22,T9.lache-.05,u))
   let lx=mix(bl[0],tenue[0],k),ly=mix(bl[1],tenue[1],k)+.10*sin(PI*k),lz=mix(bl[2],tenue[2],k),ax=.42*k,az=sec,ay=0
   if(u>=T9.lache){const x=u-T9.lache,tc=sqrt(2*tenue[1]/9.8),pose=[bl[0]+.05,0,bl[2]-.10],c=clamp(x/tc);lx=mix(tenue[0],pose[0],c);lz=mix(tenue[2],pose[2],c);ly=x<tc?tenue[1]-4.9*x*x:(y=>y<.20?.055*4*(y/.20)*(1-y/.20):0)(x-tc);const w=max(0,x-tc),r=Math.exp(-w*3.2);ax=mix(.42,0,ease(c))+.20*r*sin(w*11)*(c>=1?1:0);az=.26*r*sin(w*8.5+.6)*(c>=1?1:0);ay=-.42*c;if(c>=1)S.uneFois('botte',()=>{poudrer(b.base.x,b.base.z,8,.14,.6,.14)})}
   const X=p.x+cp*lx+sp*lz,Z9=p.z-sp*lx+cp*lz;q1.setFromEuler(e9.set(0,p.h+ay,0)).multiply(q2.setFromEuler(e9.set(ax,0,az))).multiply(O9.setFromEuler(e9.set(0,-p.h,0)));deplacer(b,J.M[i],X-b.base.x,ly,Z9-b.base.z,q1);m.botte=u<T9.lache?prises(b,p,J.M[i],cp,sp):null}
  chausser(J)}
 const prises=(b,p,M,cp,sp)=>[-1,1].map(s=>{v1.set(b.genou.x,b.base.y+.36,b.genou.z);v1.x+=cp*s*.17;v1.z-=sp*s*.17;v1.applyMatrix4(M);const x=v1.x-p.x,z=v1.z-p.z;return [cp*x-sp*z,v1.y-p.floor,sp*x+cp*z]})
 const vif=typeof sangvif==='object'?sangvif:null,OZ=.30
 const flaque=(L,z1)=>(trait,coulee,v)=>{for(const [x,z] of L){const g=ease(clamp(v/1.0)),r=mix(.03,.15,g);trait(x,z+OZ,x*1.05,z-.05+OZ,r,r*.9,.05);const u=1-Math.pow(1-clamp((v-.25)/1.1),3);if(u>0)coulee(x*1.1,z-.06+OZ,x>0?-.9:-2.25,.34,x>0?.4:-.4,.06,.026,.044,u)}
  const w=v-.35;if(w>0){const g=ease(clamp(w/1.3)),r=mix(.04,.26,g)+.12*ease(clamp((v-1.7)/.9));trait(-.20,z1+OZ,.20,z1+OZ,r,r*.96,.10);for(const [x,z,a,L9,co,w0,w1,rb,re] of [[-.34,.02,2.95,.50,-.4,.10,.038,.062,.0],[.36,.0,.25,.54,.4,.10,.038,.064,.08],[-.24,-.16,-2.2,.40,.4,.09,.034,.056,.16],[.26,-.14,-.95,.42,-.4,.09,.034,.056,.12],[.05,.22,1.35,.36,.4,.09,.034,.054,.20]]){const u=1-Math.pow(1-clamp((w-.12-re)/1.1),3);if(u>0)coulee(x,z1+z+OZ,a,L9+r*.4,co,w0,w1,rb,u)}}}
 const film=A.outils.film([0,{w:0,b:[.64,.26,.02],a:[-.42,.11,-.38],l:[-1.70,-.14],c:{rx:.16,ry:-.78,rz:-.04,bas:.16,tx:.04,ty:.56},s:[-.06,.18,.06,-.28]}],[1,{w:1}],[1.05,{b:[.46,-.14,-.52],a:[-.50,.28,-.10],l:[.12,-.12],c:{rx:.46,ry:.10,rz:.05,bas:.31,tx:-.20},s:[-.12,-.10,.10,.10],v:1}],[1.30,{b:[-.30,-.08,-.46],a:[-.66,.18,.22],l:[1.52,-.05],c:{rx:.46,ry:.62,rz:.03,bas:.34,tx:-.16,ty:-.42},s:[-.16,-.32,.10,.32]}],[2.0,{b:[-.32,.02,-.40],l:[1.70,-.22],c:{rx:.34,ry:.50,bas:.26,tx:-.10,ty:-.30}}],
  [3.3,{b:[.48,.04,-.28],a:[-.52,.04,-.12],l:[-.45,-.62],c:{rx:.05,ry:0,rz:0,bas:.02,ty:.0,tx:.16},s:[-.05,-.08,.05,.08]}],[1+T9.leve+.2,{}],[1+T9.leve+.9,{c:{rx:.10,tx:.26}}],[1+T9.lache,{}],[1+T9.lache+.6,{c:{rx:.02,tx:.10,ty:-.12}}],[1+T9.epaule-.60,{}],[1+T9.epaule-.12,{b:[.54,.66,-.46],l:[-.60,1.15],c:{rx:.02,ry:-.12,bas:.02,ty:-.06,tx:.02}}],[1+T9.epaule+.30,{b:[.50,.42,-.26],a:[-.56,.06,-.10],l:[-.60,2.20],c:{rx:-.05,ry:-.10,bas:0,ty:.10,tx:.06},v:1}],[1+T9.fin+.3,{}])
 const calme=p=>{const e=p.elan9;if(e){e.lx=p.x;e.lz=p.z;e.vx=e.vz=0}}
 style.geste=S=>{const p=S.p,u=S.u;if(p.elan9)p.elan9.t=9;calme(p);calme(S.q);const m=S.geste=A.outils.poser(p,film,u<0?0:1+u)
  if(u<0){const w=etape(.25,1.15,S.t),x=.8*etape(F.T.lache+.16,F.T.lache+F.T.arrive+.20,S.t)**2,o=film[0],n=film[2];m.b=o.b.map((v,i)=>mix(v,n.b[i],x));m.a=o.a.map((v,i)=>mix(v,n.a[i],x));for(const k of ['rx','ry','rz','bas','tx','ty'])m[k]=mix(o.c[k]||0,n.c[k]||0,x)*w;m.w=w;p.point=o.l.map((v,i)=>mix(i?.44:-.337,mix(v,n.l[i],x),w));m.s=w>.4?o.s:null}
  if(S.sens<0&&u<T9.epaule-.7){const k9=1-etape(1.4,2.4,u);for(const k of ['ry','rz','ty'])m[k]*=mix(1,-1,k9);m.b=[mix(m.b[0],u<0?-.22:mix(-.22,.62,etape(.02,.32,u)),k9),m.b[1]+.04*k9,mix(m.b[2],u<0?-.40:m.b[2],k9)];if(p.point)p.point[0]*=mix(1,-1,k9)}
  if(p.gaucher){const a9=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-a9[0],a9[1],a9[2]];for(const k of ['ry','rz','ty'])m[k]*=-1;if(p.point)p.point[0]*=-1}
  p.pose=(A9,B9)=>{A9.lerp(v2.set(...m.a),m.w);B9.lerp(v3.set(...m.b),m.w)}}
 {const c0=fight.corps,K9=['px','py','pz','rx','ry','rz','tx','ty','tz'];fight.corps=(p,d)=>{const o=c0?.(p,d),S=F.S,m=p.mise9;if(!o||!m||p!==S?.p||S.style!==style)return o;const w=etape(.25,1.0,S.t);for(const k of K9)o[k]=mix(o[k]||0,m[k]||0,w);return o}}
 {const k0=keyPose;keyPose=p=>{const o=k0(p),S=F.S;if(!o||p!==S?.p||S.style!==style)return o;const w=1-etape(.25,1.0,S.t);o.pos.multiplyScalar(w);o.rot.set(o.rot.x*w,o.rot.y*w,o.rot.z*w);o.tour*=w;o.sweep*=w;return o}}
 {const an=animate;animate=function(p,d){an(p,d);const S=F.S;if(S&&S.style===style&&p===S.p)p.rig.position.z*=1-etape(.25,1.0,S.t)}}
 style.contact=S=>{const q=S.q,p=S.p;q.h=S.h+PI;q.dir=S.h;q.root.rotation.y=q.h;q.root.updateMatrixWorld(true);S.Qx=[q.x,q.z];S.Px=[p.x,p.z];{const x=q.x-S.x,z=q.z-S.z;S.Q=[x*S.av[0]+z*S.av[2],x*S.dr[0]+z*S.dr[2]]}
  S.yg=S.sol+.42;const libre=(l,c)=>{const x=S.Qx[0]+S.av[0]*l+S.dr[0]*c,z=S.Qx[1]+S.av[2]*l+S.dr[2]*c;return hypot(x,z)<radius-.7&&abs(level(x,z)-S.sol)<.10};S.place=1;for(let k=.2;k<=1.01;k+=.1)if(!libre(.95*k,0)||!libre(.44,S.cam*1.7*k)){S.place=max(.25,k-.1);break}S.loin=1;for(let k=.2;k<=1.01;k+=.1)if(!libre(-1.35,-S.cam*1.25*k)){S.loin=max(.35,k-.1);break}
  S.C=[q.x,q.floor+.6,q.z];coupCote.mines?.(q);const e=-S.cam
  S.mimes29=[[0,'quoi31',0,.02,0,.26,.2],[.34,'quoi31',0,-.20,0,.24,.1],[.80,'peur31',0,-.22,.02,.18,.9],[T9.sol,'serre31',0,-.05,0,.34,.8],[T9.sol+.36,'sonne31',.05,.06,.12,.40,.3],[T9.bas+.10,'quoi31',.10,-.22,0,.28,0],[T9.bas+.60,'quoi31',-.12,-.22,0,.28,0],[T9.bas+.98,'guigne31',.02,-.24,.04,.24,.1],[T9.leve+.05,'quoi31',e*.16,.16,0,.26,0],[T9.leve+.48,'peur31',e*.18,.20,0,.18,.7],[T9.prend+.10,'guigne31',.08,-.20,0,.28,0],[T9.essaie,'quoi31',.0,-.16,.03,.24,0],[T9.essaie+.45,'peur31',0,-.18,.04,.17,1],[T9.lache+.12,'ouf31',0,.05,0,.34,0],[T9.bascule,'sonne31',0,.16,.12,.44,.2],[T9.dos,'serre31',0,0,0,.34,.8],[T9.dos+.42,'quoi31',.03,-.20,0,.28,0],[T9.dos+.95,'ouf31',0,.02,0,.34,0],[T9.dos+1.45,'sonne31',0,-.06,.03,.48,0],[T9.epaule+.1,'mort31',0,.06,.03,.55,0]];S.cils29=[[T9.sol+.70,.09],[T9.bas+1.05,.09],[T9.leve+.30,.08],[T9.leve+.80,.08],[T9.essaie+.20,.09],[T9.dos+.90,.20]]}
 style.avant=(S,ds)=>{const q=S.q,p=S.p,u=S.u;if(u<0)return;q.h=S.h+PI;q.x=S.Qx[0];q.z=S.Qx[1]
  const L0=(S.Px[0]-S.Qx[0])*S.av[0]+(S.Px[1]-S.Qx[1])*S.av[2],k=1-(1-clamp(u/1.1))**3,g=ease(clamp((u-T9.grue)/.95)),l=mix(mix(L0,-1.42,k),.35,g*.55),c=-S.cam*mix(1.22,1.55,g)*S.loin*k;p.x=S.Qx[0]+S.av[0]*l+S.dr[0]*c;p.z=S.Qx[1]+S.av[2]*l+S.dr[2]*c;p.h=S.h-S.cam*mix(.74*ease(clamp(u/1.0)),1.74,g);p.dir=p.h}
 const YEUX=[[0,0,-.02,1.2,-.4],[.34,0,-.30,1.5,-.6],[.90,0,-.34,1.6,-.8],[T9.sol,0,0,.1,.3]]
 const regarder=S=>{const p=S.q,u=S.u;if(u>=T9.sol){p.regard18=null;return}let i=0;while(i<YEUX.length-2&&u>YEUX[i+1][0])i++;const a=YEUX[i],b=YEUX[i+1],k=ease(clamp((u-a[0])/(b[0]-a[0])*1.6));p.regard18=[1,2,3,4,5].map(j=>j<5?mix(a[j],b[j],k):0)}
 const trait9=S=>{const u=S.u,o=sillon.o,k=clamp(u/.12),e=u<.24?1:Math.exp(-(u-.24)*4.2);o.visible=u>=0&&e>.02;if(!o.visible)return;const s=S.sens;o.position.set(S.Px[0]+S.av[0]*.42,S.yg,S.Px[1]+S.av[2]*.42);o.rotation.set(0,S.h,0);o.rotateZ(-.05*s);o.scale.set(s*(1+.05*u),1,1+.05*u);sillon.mat.opacity=.95*e;o.geometry.setDrawRange(0,Math.floor(sillon.n/24*k)*24)}
 style.pas=(S,d,ds)=>{const u=S.u,q=S.q;coucher(S);if(u>=.03&&q.k==='agonie')S.uneFois('coupe33',()=>{const J=couper(q);for(const b of J.B)if(b){v1.setFromMatrixPosition(b.H);m1.makeTranslation(v1.x,v1.y,v1.z);jet(m1,0,1,12,1.4,1.0,1)}})
  trait9(S);regarder(S);const J=q.jambes33;if(J){bottes(S,u)
   if(vif?.on&&gore&&u<T9.dos){const n=Math.floor((u+.12)/.40);if(S.bat33!==n){S.bat33=n;const f=Math.exp(-n*.075);for(const i of [0,1]){const b=J.B[i];if(!b||i===1&&u>T9.prend&&u<T9.lache+.4)continue;v1.setFromMatrixPosition(b.H).applyMatrix4(J.M[i]);m1.makeTranslation(v1.x,v1.y,v1.z);jet(m1,.01,1,Math.round(6*f)+2,.42,2.0*f+.8,.5)}}
    if(u>.12&&u<T9.tombe){const n=Math.floor(u/.09);if(S.gou33!==n){S.gou33=n;const s=n%2?1:-1;v1.set(s*.222,-.38,0).applyMatrix4(q.body.matrixWorld);m1.makeTranslation(v1.x,v1.y,v1.z);jet(m1,0,-1,2,.35,.5,.6)}}}
   if(vif?.on&&gore&&u>=T9.sol-.3){S.uneFois('nappe',()=>{const s=sin(q.h),c=cos(q.h),L=J.B.filter(Boolean).map(b=>{const x=b.base.x-q.x,z=b.base.z-q.z;return [c*x-s*z,s*x+c*z]});m1.makeRotationY(q.h).setPosition(q.x-s*OZ,S.sol,q.z-c*OZ);vif.commencer(m1,{});vif.neuf=true;S.flaque=flaque(L,(q.agonie?.mou33?.b0[2]||0)+RECUL*S.place)});vif.verser(S.flaque,u<T9.dos?min(1.70,u-T9.sol+.30):1.72+(u-T9.dos))}}
  if(vif?.on)vif.avancer(ds)
  if(u>.03&&q.k==='agonie')S.uneFois('lache31',()=>{const e=S.cam;if(q.armed&&q.weapon!=='hands'){const o=fight.unhand(q,q.h+PI*.5*e,1.0)?.flying;if(o){o.v.set(S.dr[0]*-e*3.4+S.av[0]*3.6,3.6,S.dr[2]*-e*3.4+S.av[2]*3.6)}}if(hasShield(q)){q.ecu=false;signal('shield',{p:q,h:q.h+PI});const o=heap.findLast(x=>x.owner===q&&x.quoi==='ecu');if(o){o.v.set(S.dr[0]*-e*2.6+S.av[0]*2.0,2.6,S.dr[2]*-e*2.6+S.av[2]*2.0);o.w?.multiplyScalar(.5)}}})
  if(u>T9.foule)S.uneFois('foule',()=>{cheer(2);clameur?.(1.6)})}
 const debout=()=>clamp((1.05-camera.aspect)/.4)
 style.vue=(S,O)=>{const {la,courbe,autour,sortir}=O,t9=S.t,u=S.u,d=S.cam||-1,s=-d,P9=F.T,co=v=>v*d
  if(u<0){const [l,c0,y]=la(S,S.p,1),[m,e,h]=la(S,S.q,1),B=S.sol,K=[[.42,...autour(2.42,3.0,.92,.12),.50,.05,1.45,54,.0,0],[P9.moi-.42,...autour(1.90,2.8,.40,.12),.42,.05,1.30,52,.05,0],
    [P9.moi-.40,l+1.66,c0-co(1.22),y+.10,l+.20,c0-co(.16),y-.06,43,s*.08,1],[P9.moi+.50,l+1.42,c0-co(.98),y+.20,l+.02,c0-co(.02),y-.04,34,s*.03,1],
    [P9.moi+.52,m-1.26,e-co(1.50),h-.06,m-.02,e,h-.02,31,s*.03,1],[P9.lui+.44,m-1.10,e-co(1.32),h+.02,m-.02,e,h-.02,28.5,s*.02,1],
    [P9.lui+.46,m-2.05,e+co(1.62),B+.30,m-.10,e+co(.02),B+.52,46,0,0],[P9.lache+.62,m-1.74,e+co(1.38),B+.20,m-.02,e+co(.02),B+.44,43,0,0],[P9.lache+1.10,m-1.70,e+co(1.36),B+.19,m-.02,e+co(.02),B+.44,43,0,0]]
   S.vue0=courbe(K,t9);return sortir(S.vue0,{serre:1,k:etape(0,.62,t9),de:t9<.7,net:t9>P9.moi-.41&&t9<P9.lui+.40?(w9=>({x:w9.x,z:w9.z,y:S.sol,r:1.6}))(t9<P9.moi+.51?S.p:S.q):null},1)}
  const [L1,G]=S.Q,B=S.sol,k=S.place,z1=RECUL*k,P1=debout()>.5,c9=clamp((2.1-camera.aspect)/.7),K=[[0,L1-1.70,G+d*1.36,B+.19,L1-.02,G+d*.02,B+.44,43,0,0],[.55,L1-1.62,G+d*1.05,B+.17,L1+.10,G,B+.62,42,0,0],[T9.tombe,L1-1.78,G+d*.80,B+.24,L1+z1*.8,G,B+.90,45,0,0],[T9.sol+.12,L1-2.15,G+d*.66,B+.44,L1+z1*.8,G,B+.80,43,0,0],[T9.bas+.35,L1-2.15,G+d*.54,B+.52,L1+z1*.6,G,B+.86,40,0,0],[T9.leve-.04,L1-1.95,G+d*.46,B+.50,L1+z1*.6,G,B+.90,39,0,0],
   [T9.leve,L1-2.50,G-d*.30,B+2.16,L1+z1*.9,G-d*.12,B+1.08,38,0,0],[T9.prend-.06,L1-2.28,G-d*.26,B+2.08,L1+z1*.9,G-d*.10,B+1.12,35,0,0],
   [T9.prend-.04,L1-1.95,G+d*.72,B+.86,L1+z1*.7,G,B+.86,41,0,0],[T9.essaie,L1-1.62,G+d*.66,B+1.16,L1+z1*.7,G,B+1.12,38,0,0],[T9.lache+.10,L1-1.48,G+d*.60,B+1.18,L1+z1*.7,G,B+1.14,37,0,0],[T9.bascule+.05,L1-2.20,G+d*.72,B+.92,L1+z1*.9,G+d*.12,B+.84,42,0,0],
   ...(P1?[[T9.dos+.05,L1-4.30,G+d*.95,B+.86,L1+z1*.8,G+d*.70,B+.46,48,0,0],[T9.grue+.08,L1-4.20,G+d*1.0,B+.78,L1+z1*.8,G+d*.70,B+.46,47,0,0],[T9.grue+.10,L1-2.0,G+d*4.30,B+1.10,L1+.05,G+d*.84,B+.48,57,0,0],[T9.epaule,L1-1.80,G+d*4.0,B+.86,L1+.05,G+d*.74,B+.58,56,0,0],[T9.fin,L1-1.75,G+d*3.90,B+.82,L1+.05,G+d*.72,B+.60,55,0,0]]
   :[[T9.dos+.05,L1-2.55,G+d*.86,B+.62,L1+z1*.8,G+d*.50,B+.52,43,0,0],[T9.grue+.10,L1-2.30,G+d*.98,B+.42,L1+z1*.8,G+d*.52,B+.50,42,0,0],[T9.epaule,L1-2.85-.75*c9,G+d*.72,B+.46+.10*c9,L1+z1*.8,G-d*.10,B+.80,45,0,0],[T9.fin,L1-2.98-.75*c9,G+d*.62,B+.50+.10*c9,L1+z1*.8,G-d*.12,B+.84,44,0,0]])]
  return sortir(courbe(K,u),{serre:.7,dessus:1,biais:0},1,true)}
 F.styles.unshift(style)
 {const B=typeof bande18==='object'?bande18:null;if(B){B.fiches.jambes=[style.coup,15.5,1.24];const v0=B.aVenir,lame=p=>p?.armed&&blades.has(p.weapon);B.aVenir=()=>{const L=v0();if(Z.on&&F.on&&bot&&fatal.libre()&&!roam?.active&&(lame(a)||lame(b))&&!L.includes('jambes'))L.push('jambes');return L}}}
 style.fin=S=>{sillon.o.visible=false;S.q.regard18=null;if(S.q.jambes33){if(S.q.agonie?.mou33)S.q.agonie.mou33.botte=null;poserBottes(S.q)}}
 listeners.push((name,e)=>{if(name==='mend'||name==='round'||name==='town'||name==='gore'&&!e.on)for(const p of name==='mend'?[e.p]:fighters)if(p.jambes33){recoudre(p);p.regard18=null}})
 {const c0=contacts;contacts=(...r)=>{if(F.S?.style!==style)return c0(...r);for(const p of fighters)terrain(p)}}
}
//@@ mur-brise.js
'use strict'
const murBrise={on:true,pret:false,actif:false,reste:0,travee:-1}
if(!R.software&&typeof tribunes==='object'&&tribunes.outils&&typeof faille==='object'&&typeof piste==='object'&&piste?.sol){
 const Z=murBrise,PAS=tribunes.pas,{ruban,portail,loge,couleurs:{pale,miel,miel2,chene2,azurT,gueules,or}}=tribunes.outils,g=grain,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler(),m1=new T.Matrix4()
 const RAYON=Z.rayon=20.72,CY=1.26,LX=1.02,LY=.90;let graine=31337;const r=(a=0,b=1)=>{graine=(graine*16807)%2147483647;return a+(b-a)*(graine-1)/2147483646}
 const BONNES=Z.bonnes=[...Array(40).keys()].filter(i=>!portail(i)&&!loge(i)&&![14,26,15,19].includes(i)&&(i%2===0||![1,3].includes(i%10)))
 const PIERRES=[],SAUTE=[]
 for(let j=0;j<8;j++){const y=.44+.1075+.215*j;let x=-1.62-(j%2)*.23+r(-.04,.04);while(x<1.62){const w=r(.38,.52),c=x+w/2,a=max(-1.62,x),b=min(1.62,x+w);if(b-a>.06){const X=(a+b)/2,e=hypot(X/LX,(y-CY)/LY)+r(-.08,.08),q={x:X,y,w:b-a-.008,h:.207,e,ton:r(.80,1.08)};(e<.93?SAUTE:PIERRES).push(q)}x+=w}}
 const bol=(x,y)=>{const e=hypot(x/(LX+.16),(y-CY)/(LY+.14));return .55*clamp(1-e*e*e)}
 const batir=()=>{const M=new Mason(),fin=(x,y,w,h,d,z,ton,o={})=>{const t0=M.tone;M.tone=ton;M.at(0,0,0,x/RAYON,()=>M.box(0,y,RAYON+d/2+z,w,h,d,o.c??miel,o.g??g.pierre,o));M.tone=t0}
  for(const q of PIERRES){const k=clamp((1.36-q.e)/.42),t0=q.ton
   if(k<.55){M.at(0,0,0,q.x/RAYON,()=>M.sheet([[q.w/2+.012,q.y-.110,RAYON+.030],[-q.w/2-.012,q.y-.110,RAYON+.030],[-q.w/2-.012,q.y+.110,RAYON+.030],[q.w/2+.012,q.y+.110,RAYON+.030]],0x5a4433,0,{single:true}))}
   if(k<=0)fin(q.x,q.y,q.w,q.h,.09,r(-.004,.004),t0,{skip:'btulr'})
   else fin(q.x,q.y,q.w*(k>.6&&r()<.4?r(.55,.8):1),q.h*r(.94,1),.30,.17*k*r(.35,1),t0*mix(1,.86,k),{rx:r(-.17,.17)*k,ry:r(-.24,.24)*k,rz:r(-.13,.13)*k,skip:k<.4?'b':''})}
  {const N=14,L=8;M.color(0x4a3527);const f=M.n,P=(i,j)=>{const a=i/N*tau,e=j/L*1.22,x=(LX+.1)*e*sin(a),y=CY+(LY+.1)*e*cos(a),b=bol(x,y)*(1+.18*sin(x*9+y*7)*cos(y*11-x*5));return [x,y,RAYON+.02+b]};for(let j=0;j<=L;j++)for(let i=0;i<=N;i++){const [x,y,z]=P(i,j),[x1,y1,z1]=P(i+.2,j),[x2,y2,z2]=P(i,j+.2),ux=x1-x,uy=y1-y,uz=z1-z,wx=x2-x,wy=y2-y,wz=z2-z;let nx=uy*wz-uz*wy,ny=uz*wx-ux*wz,nz=ux*wy-uy*wx;if(nz>0){nx=-nx;ny=-ny;nz=-nz}if(!j){nx=ny=0;nz=-1}const a=x/RAYON;M.vert(z*sin(a),y,z*cos(a),nx,ny,nz,x,y,g.dalle,0,0,mix(.42,.80,j/L))}
   for(let j=0;j<L;j++)for(let i=0;i<N;i++){const a=f+j*(N+1)+i,b=a+N+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}}
  for(let i=0;i<64;i++){const a=r(0,tau),e=Math.sqrt(r(.02,1))*1.04,x=LX*e*sin(a),y=CY+LY*e*cos(a);if(y<.42)continue;const s=r(.09,.27)*(e<.45?1.1:.9),b=bol(x,y);fin(x,y,s*r(.9,1.5),s*r(.7,1.1),s,b-s*r(.35,.8)-.02,r(.50,.92)*mix(.72,1,e),{c:i%5===0?0xb98f66:i%2?0x9a7753:0xc7a27a,g:i%3?g.dalle:g.pierre,rx:r(-.7,.7),ry:r(-.7,.7),rz:r(-.8,.8)})}
  const a0=-PAS/2,a1=PAS/2;ruban(M,a0,a1,4,[[20.5,0,.5],[20.5,.36,.86],[20.7,.46]],miel2,g.dalle)
  const PROFIL=[[20.72,2.14,.7],[20.56,2.24,.86],[20.52,2.44],[20.62,2.52],[21.34,2.52,.9]],W=(a1-a0)/7,bout=(M,a,s)=>{const L=[[20.72,2.14],[20.56,2.24],[20.52,2.44],[20.62,2.52],[21.34,2.52],[21.34,2.14]].map(([R9,y])=>[R9*sin(a),y,R9*cos(a),0,.62]);M.sheet(s>0?L:L.reverse(),0xd9bd95,g.dalle,{single:true})}
  Z.pierreDe=M9=>{ruban(M9,-W/2+.0006,W/2-.0006,1,PROFIL,pale,g.dalle);bout(M9,W/2-.0006,1);bout(M9,-W/2+.0006,-1);const c=[];for(const a of [-W/2,W/2])for(const R9 of [20.72,21.34])c.push([R9*sin(a),2.14,R9*cos(a),0,.55]);M9.sheet([c[0],c[2],c[3],c[1]],0xc7a884,g.dalle,{single:true});M9.sheet([[21.34*sin(W/2),2.14,21.34*cos(W/2)],[21.34*sin(W/2),2.52,21.34*cos(W/2)],[21.34*sin(-W/2),2.52,21.34*cos(W/2)],[21.34*sin(-W/2),2.14,21.34*cos(W/2)]],0xb99a78,g.dalle,{single:true})}
  for(let i=0;i<7;i++){if(i===3)continue;const m=a0+W*(i+.5),k=i===2||i===4?1:0,s=i<3?1:-1;M.at(20.9*sin(m),2.33,20.9*cos(m),0,()=>M.at(-20.9*sin(m),-2.33,-20.9*cos(m),0,()=>{ruban(M,m-W/2+.0006,m+W/2-.0006,1,PROFIL,pale,g.dalle);bout(M,m+W/2-.0006,1);bout(M,m-W/2+.0006,-1)}),{rx:-.045*k,rz:-.055*k*s});if(k)M.at(0,0,0,m,()=>M.box(0,2.12,20.86,.40,.05,.26,0x6b4f3a,0,{skip:'t'}))}
  const fente=(a,l0,long,w0)=>{let x=LX*l0*sin(a),y=CY+LY*l0*cos(a),h=a,l=0;const n=Math.ceil(long/.11);for(let i=0;i<n;i++){const d=long/n;h+=r(-.55,.55);h=mix(h,a,.3);const X=x+sin(h)*d,Y=y+cos(h)*d,w=w0*(1-i/n)+.0015,W2=w0*(1-(i+1)/n)+.0015;if(abs(X)>1.60||Y<.46||Y>2.13)break;const px=cos(h),py=-sin(h),b=RAYON-.006,p=(x,y)=>[b*sin(x/RAYON),y,b*cos(x/RAYON)];M.sheet([p(x+px*w,y+py*w),p(x-px*w,y-py*w),p(X-px*W2,Y-py*W2),p(X+px*W2,Y+py*W2)],0x1c120c,0,{single:false});x=X;y=Y;l+=d;if(l>.2&&r()<.16&&w0>.008)fente(h+(r()<.5?-1:1)*r(.6,1.1),hypot(x/LX,(y-CY)/LY),long*.35,w0*.5)}}
  for(let i=0;i<13;i++)fente(i/13*tau+r(-.2,.2),1.10,r(.35,.80),r(.009,.018))
  const G=M.geometry();G.setAttribute('sect',new T.BufferAttribute(new Float32Array(M.n).fill(41),1));return G}
 const accroche={ecu:(M,c)=>{M.lathe(0,0,0,[[.54,-.04],[.5,.02],[.26,.09],[0,.12]],c,0,18,{rx:-PI/2});M.lathe(0,0,.02,[[.54,.0],[.5,-.01],[0,-.02]],chene2,g.bois,18,{rx:PI/2});M.lathe(0,0,-.02,[[.55,0],[.52,.06],[.47,.05]],or,0,18,{rx:-PI/2});const s=.62,q=s*.3,b=-s*.16;M.sheet([...Array(8)].map((_,i)=>{const a=-PI/2+PI*i/7;return [q*sin(a),b+q*cos(a),-.15]}),or,0);for(let i=-2;i<=2;i++){const a=i*.62,p=(R9,x)=>[R9*sin(a)+x*cos(a),b+R9*cos(a)-x*sin(a),-.12+.02*abs(i)];M.sheet([p(s*.38,-s*.05),p(s*.38,s*.05),p(s*.6,s*.09),p(s*.6,-s*.09)],or,0)}},
  grille:M=>{for(let k=-2;k<=2;k++){const x=k*.22,h=1.28-.46+.62*.86*sqrt(1-(x/.62)**2);M.strand([[x,-.62,0],[x*1.25,-.25,.10-.05*abs(k)],[x*1.3,.10,.16-.07*abs(k)],[x,-.62+h,0]],()=>.024,iron,0,6)}for(const y of [-.30,.20])M.strand([[-.62,y,0],[-.25,y+.03,.12],[.2,y-.02,.14],[.62,y,0]],()=>.026,iron,0,6)}}
 const NB=min(30,SAUTE.length+6),NE=70,B9=Array.from({length:NB+NE},(_,i)=>({gros:i<NB,p:[0,0,0],v:[0,0,0],q:new T.Quaternion(),w:[0,0,0],s:[.1,.1,.1],t:0,pose:0,sol:0}));let blocs=null,eclats=null,mur=null,pierre=null,objets={}
 const pave=()=>{const b=new T.BoxGeometry(1,1,1,2,2,2).toNonIndexed(),P=b.attributes.position,h=(x,y,z)=>{const s=sin(x*127.1+y*311.7+z*74.7)*43758.5453;return s-Math.floor(s)};for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),c=(abs(x)>.4)+(abs(y)>.4)+(abs(z)>.4),k=c===3?1-.26*h(x,y,z):c===2?1-.10*h(x+3,y,z):1+.05*(h(x,y+5,z)-.5);P.setXYZ(i,x*k,y*k,z*k)}b.computeVertexNormals();b.deleteAttribute('uv');return b}
 const loose=(o,x,y,z,h)=>{const R9=z,a=h+x/RAYON;o.p=[R9*sin(a),y,R9*cos(a)]}
 Z.poser=(i,force=1,oeil=0)=>{if(!Z.on||!Z.pret)return false;const h=i*PAS,s=sin(h),c=cos(h);Z.travee=i;Z.cap=h;Z.force=1;Z.reste=18;Z.actif=true;Z.age=0;mur.rotation.y=h;mur.visible=true;mur.updateMatrixWorld();tribunes.breche.value=i;Z.chute=0;pierre.visible=true;poserPierre(0)
  graine=9001+i*77;B9.forEach((o,k)=>{const q=SAUTE[k%SAUTE.length],gros=o.gros;let x,y,z;if(gros){x=q.x;y=q.y;z=RAYON-.02;o.s=[q.w*r(.55,1),q.h*r(.85,1),r(.16,.27)]}else{const a=r(0,tau),e=Math.sqrt(r())*1.05;x=LX*e*sin(a);y=CY+LY*e*cos(a);z=RAYON-.08;const t9=.012+.055*r()**2.4;o.s=[t9*r(.8,1.5),t9*r(.7,1.2),t9*r(.8,1.4)]}
   loose(o,x,y,z,h);const e=hypot(x/LX,(y-CY)/LY),u0=r(gros?1.6:1.5,gros?4.6:9.5)*force*(1.15-.45*e),u=gros&&x*oeil>-.2?min(u0,1.9):u0,l=x*r(1.2,2.9)*force+r(-.7,.7),up=(y-CY)*r(1.0,2.4)+r(.4,gros?2.6:4.8);o.v=[-s*u+c*l,up,-c*u-s*l];o.w=[r(-9,9),r(-7,7),r(-9,9)];o.q.setFromEuler(e9.set(gros?0:r(0,6),h+(gros?0:r(0,6)),0,'YXZ'));o.t=1;o.pose=0});for(const o of [blocs,eclats]){o.visible=true}
  const quoi=i%2?'ecu':'grille',O=objets[quoi+(i%2?(floor(((i+38)%40)/10)%2?1:0):'')];if(O&&typeof toss==='function'){const G=new T.Group();for(const m of O)G.add(new T.Mesh(m.geometry,m.material));G.children.forEach(m=>{m.castShadow=m.receiveShadow=true});world.add(G);v1.set((RAYON-.35)*s,1.45,(RAYON-.35)*c);q1.setFromAxisAngle(v2.set(0,1,0),h);const o=toss(G,quoi==='ecu'?[.55,.55,.08]:[.62,.72,.08],v1.clone(),q1.clone(),[-s*3.4+c*1.9,3.1,-c*3.4-s*1.9],{owner:null,spin:4,quoi:quoi==='ecu'?'ecu':'plaque'});o.mur29=true;o.w?.set(c*-5,2.2,s*5);Z.objet=o}
  return true}
 const poserPierre=(k,y=0,z=0,w=0,x=0)=>{const R9=20.62-z,h=(Z.cap||0)+x/R9;e9.set(-(.10+.52*k)-w,h,.05*k,'YXZ');pierre.quaternion.setFromEuler(e9);pierre.position.set(R9*sin(h),2.33+.02*k-y,R9*cos(h));pierre.updateMatrix();pierre.matrixWorldNeedsUpdate=true}
 Z.pierreA=(k,y,z,w,x)=>{if(Z.actif)poserPierre(k,y,z,w,x)}
 const PAS9=1/90,G9=9.8
 Z.avancer=d=>{if(!Z.actif)return;Z.age+=d;let nb=0,ne=0,vifs=0
  for(const o of B9){if(!o.t)continue;if(!o.pose){vifs++;let h=min(d,.1);while(h>1e-5){const k=min(h,PAS9);h-=k;o.v[1]-=G9*k;for(let c=0;c<3;c++)o.p[c]+=o.v[c]*k;const w=hypot(...o.w)||1e-4;q1.setFromAxisAngle(v2.set(o.w[0]/w,o.w[1]/w,o.w[2]/w),w*k);o.q.premultiply(q1).normalize()
      m1.makeRotationFromQuaternion(o.q);const E=m1.elements,H=.5*(abs(E[1])*o.s[0]+abs(E[5])*o.s[1]+abs(E[9])*o.s[2]),R9=hypot(o.p[0],o.p[2]);if(R9>20.45){const x=o.p[0]/R9,z=o.p[2]/R9,n=o.v[0]*x+o.v[2]*z;o.p[0]=x*20.45;o.p[2]=z*20.45;if(n>0){o.v[0]-=1.3*n*x;o.v[2]-=1.3*n*z}}const y=level(o.p[0],o.p[2])+H*.94
      if(o.p[1]<y){o.p[1]=y;if(o.gros&&o.v[1]<-1.6&&Z.tombe)Z.tombe(o,-o.v[1]);if(abs(o.v[1])<.62){o.v[1]=0;o.sol+=k;const f=Math.exp(-k*(o.gros?7:5));o.v[0]*=f;o.v[2]*=f;for(let c=0;c<3;c++)o.w[c]*=f
        let m=0;for(let c=1;c<3;c++)if(abs(E[c*4+1])*(1/o.s[c])>abs(E[m*4+1])*(1/o.s[m]))m=c;const sg=E[m*4+1]<0?-1:1;v1.set(E[m*4],E[m*4+1],E[m*4+2]).multiplyScalar(sg);q2.setFromUnitVectors(v1,v2.set(0,1,0));q1.identity().slerp(q2,1-Math.exp(-k*14));o.q.premultiply(q1).normalize();if(o.sol>.55){o.pose=1;break}}
       else{o.v[1]*=-.26;o.v[0]*=.62;o.v[2]*=.62;for(let c=0;c<3;c++)o.w[c]*=.55}}}}
   m1.compose(v1.set(...o.p),o.q,v2.set(o.s[0]*Z.force,o.s[1]*Z.force,o.s[2]*Z.force));o.gros?blocs.setMatrixAt(nb++,m1):eclats.setMatrixAt(ne++,m1)}
  if(vifs||Z.force<1||blocs.count!==nb){blocs.count=nb;eclats.count=ne;blocs.instanceMatrix.needsUpdate=eclats.instanceMatrix.needsUpdate=true}}
 Z.cacher=()=>{Z.actif=false;Z.travee=-1;tribunes.breche.value=-1;for(const o of [mur,pierre,blocs,eclats])if(o)o.visible=false;Z.objet=null}
 Z.choisir=(x,z,cap,ecart=0)=>{let best=null,B=9;const y0=level(x,z);for(const i of BONNES){const h=i*PAS,X=20.2*sin(h),Z9=20.2*cos(h),dx=X-x,dz=Z9-z,L=hypot(dx,dz),dir=atan2(-dx,-dz),e=abs(angleDiff(dir,cap+ecart));if(L<3.2)continue
   let ok=true;for(let k=1;k<=12&&ok;k++){const s=k/12,hy=mix(y0+.95,.98,s)+1.0*4*s*(1-s)*.55;if(level(x+dx*s,z+dz*s)>hy-.62)ok=false}for(const l of [17.6,18.6,19.6])for(const w of [-.05,0,.05])if(level(l*sin(h+w),l*cos(h+w))>.05)ok=false;if(!ok)continue
   for(const b of barrels)if((b.state==='ground'||b.state===undefined)&&hypot(b.x-19.3*sin(h),b.z-19.3*cos(h))<1.25)ok=false;if(!ok)continue
   const rase=abs(angleDiff(atan2(dx,dz),h));if(rase>.95)continue;const c=e+.55*rase+(L>27?.3:0)+(L<6?.5:0);if(c<B){B=c;best={i,h,L,dir,e,rase}}}
  return best}
 const roche=()=>{const m=new T.MeshLambertMaterial({color:0xffffff,flatShading:true});m.onBeforeCompile=s=>{s.vertexShader='varying vec3 vR9;\n'+s.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
   vR9=position*vec3(length(instanceMatrix[0].xyz),length(instanceMatrix[1].xyz),length(instanceMatrix[2].xyz))+vec3(instanceColor.r*17.,instanceColor.g*31.,0.);`)
   s.fragmentShader=`varying vec3 vR9;
   float hR9(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
   float nR9(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hR9(i),hR9(i+vec3(1.,0.,0.)),f.x),mix(hR9(i+vec3(0.,1.,0.)),hR9(i+vec3(1.,1.,0.)),f.x),f.y),mix(mix(hR9(i+vec3(0.,0.,1.)),hR9(i+vec3(1.,0.,1.)),f.x),mix(hR9(i+vec3(0.,1.,1.)),hR9(i+vec3(1.,1.,1.)),f.x),f.y),f.z);}
   `+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
   diffuseColor.rgb*=.66+.34*nR9(vR9*8.)+.24*nR9(vR9*31.)+.18*nR9(vR9*90.);diffuseColor.rgb*=1.-.42*smoothstep(.72,.86,nR9(vR9*19.+4.));`)};m.customProgramCacheKey=()=>'pierre-mur29';return m}
 Z.tiedir=()=>{if(Z.tiede||!Z.pret||typeof R.compile!=='function')return;Z.tiede=true;try{for(const o of [blocs,eclats,mur])R.compile(o,camera,world)}catch{}}
 Z.preparer=function*(){while(!tribunes.secteurs.length||!faille.pret||!faille.eclats)yield;const G=batir();yield;mur=Z.mur=new T.Mesh(G,tribunes.secteurs[0].murs[0]);mur.name='mur-brise29';mur.receiveShadow=true;mur.castShadow=true;mur.visible=false;mur.frustumCulled=false;world.add(mur);yield
  {const M=new Mason();M.at(0,-2.33,-20.62,0,()=>Z.pierreDe(M));const G2=M.geometry();G2.setAttribute('sect',new T.BufferAttribute(new Float32Array(M.n).fill(41),1));pierre=Z.pierre=new T.Mesh(G2,tribunes.secteurs[0].murs[0]);pierre.name='pierre-corniche29';pierre.castShadow=pierre.receiveShadow=true;pierre.visible=false;pierre.matrixAutoUpdate=false;world.add(pierre)}yield
  for(const [k,c] of [['ecu1',gueules],['ecu0',azurT],['grille',0]]){const M=new Mason(),G3=new T.Group();accroche[k.replace(/\d/,'')](M,c);const m=M.build(G3);objets[k]=[m&&m.isMesh?m:G3.children[0]]}yield
  const c=new T.Color(),gp=pave();blocs=new T.InstancedMesh(gp,roche(),NB);eclats=new T.InstancedMesh(faille.eclats.geometry,faille.eclats.material,NE);for(const [o,n,k] of [[blocs,NB,1],[eclats,NE,0]]){o.castShadow=o.receiveShadow=true;o.frustumCulled=false;o.visible=false;o.count=0;o.name=k?'pierres-mur29':'eclats-mur29';for(let i=0;i<n;i++)o.setColorAt(i,c.setRGB(...(k?i%4===0?[.62,.42,.245]:i%3?[.50,.325,.18]:[.70,.49,.30]:i%4===0?[.62,.47,.33]:i%3?[.50,.37,.255]:[.70,.55,.40])).multiplyScalar(r(.78,1.12)));world.add(o)}
  yield;Z.pret=true}
 listeners.push((name,e)=>{if(name==='round'||name==='town')Z.cacher();if(name==='tick'&&Z.actif&&!(typeof fatal==='object'&&fatal.S))Z.avancer(e.d)})
 {const k=Z.preparer(),pas=()=>{if(!Z.pret&&!k.next().done)coulisses.file.push(pas)};coulisses.file.push(pas)}
}
//@@ coup-marteau.js
'use strict'
const coupMarteau={on:true}
if(!R.software&&typeof fatal==='object'&&fatal.styles&&typeof murBrise==='object'&&murBrise.poser&&typeof empoigne==='object'&&empoigne.outils){
 const Z=coupMarteau,F=fatal,A=apparat,W9=murBrise,{etape,secousse,clameur}=A.outils,{repere,ici,vers,tourne,cote9,etatDe}=empoigne.outils,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler()
 const T9={part:.46,choc:2.30,bras:4.05,glisse:4.80,assis:5.55,main:6.70,pierre:7.18,verse:7.52,foule:7.85,rend:99,fin:10.9},CHU=.41,PLANTE=W9.rayon?W9.rayon+.05:20.77,ASSIS=20.16,BORD=19.15
 Z.T=T9
 const style=Z.style={nom:'marteau',lent:true,pres:1.52,son:'marteau',coup:3.42,T:T9,
  convient:(p,q)=>{if(!(Z.on&&bot&&fatal.libre()&&p.armed&&p.weapon==='hammer'&&W9.on&&W9.pret&&q.outfit!=='mannequin'&&!q.light&&!p.light&&!q.sanstete11&&!q.tronc10&&!q.jambes33))return false;Z.but=W9.choisir(q.x,q.z,angle(p,q),sensDe9(p)*.35);return !!Z.but},
  allure:S=>{const u=S.u;return u<T9.part-.10?.035:u<T9.part+.08?mix(.035,.55,etape(T9.part-.10,T9.part+.08,u)):u<T9.choc-.03?.62:u<T9.choc+.62?mix(.20,1,etape(T9.choc+.10,T9.choc+.62,u)):1}}
 const sensDe9=p=>p.second||p.cote<0&&(p.geste==='revers'||p.geste==='fauche')?-1:1
 style.debut=S=>{S.sens=S.sens31=sensDe9(S.p);S.but=Z.but;W9.tiedir()}
 const DESCENTE=[[T9.choc,PLANTE,.98,.03],[T9.glisse,PLANTE,.97,.02],[T9.glisse+.24,20.50,.92,-.24],[T9.glisse+.50,20.25,.62,-.10],[T9.assis,ASSIS,.245,.12],[T9.assis+.10,ASSIS+.01,.300,.16],[T9.assis+.24,ASSIS,.245,.13]]
 const descente=u=>{const K=DESCENTE;if(u<=K[0][0])return K[0].slice(1);for(let i=1;i<K.length;i++)if(u<K[i][0]){const a=K[i-1],b=K[i],k=ease((u-a[0])/(b[0]-a[0]));return [mix(a[1],b[1],k),mix(a[2],b[2],k),mix(a[3],b[3],k)]}return K[K.length-1].slice(1)}
 const lieu=(S,u)=>{const b=S.but,H=b.h,sH=sin(H),cH=cos(H);if(u>=T9.choc){const [R9,y,r]=descente(u);return {x:R9*sH,z:R9*cH,y,h:H,r}}
  const s=clamp((u-T9.part)/(T9.choc-T9.part)),k=clamp(u/T9.part),x0=S.Qx[0]-S.dr[0]*S.sens*.10*ease(k)+S.av[0]*.05*k,z0=S.Qx[1]-S.dr[2]*S.sens*.10*ease(k)+S.av[2]*.05*k,X=PLANTE*sH,Z9=PLANTE*cH,haut=max(.42+.016*b.L,mix(4.1,.70,clamp((b.L-4)/9)))
  let h=S.h+PI;h+=angleDiff(S.hv,h)*ease(clamp((u-T9.part)/.42));h+=angleDiff(H,S.hv)*ease(clamp((u-T9.choc+.40)/.40))*(u>T9.part?1:0);return {x:mix(x0,X,s),z:mix(z0,Z9,s),y:mix(S.y0+S.yb0,.98,s)+haut*4*s*(1-s),h,r:0}}
 Z.lieu=lieu
 agonie.poses.mur33=(p,o,A9,d)=>{
  repere(p,p.h);const S=F.S?.q===p?F.S:null,cp=cos(p.h),sp=sin(p.h);let m=A9.mou35
  if(!m){const vu=etatDe(p).vu,loc=v=>{const x=v.x-p.x,z=v.z-p.z;return [cp*x-sp*z,v.y-p.floor,sp*x+cp*z]};m=A9.mou35={b0:loc(vu.b),M:[0,1].map(i=>loc(vu.M[i])),VM:[0,1].map(()=>[0,0,0]),P:[0,1].map(i=>loc(vu.P[i])),VP:[0,1].map(()=>[0,0,0]),e:A9.sens35||1,u:0,a:[0,0,0,0,0],va:[0,0,0,0,0],L:null}}
  const u=S?S.u:max(m.u,T9.verse+.6)+d,e=m.e;d=clamp(u-m.u,0,.05);m.u=u;if(S?.L35)m.L=S.L35;const L=m.L
  let bx=m.b0[0],by=m.b0[1],bz=m.b0[2];if(L){const X=L.x-p.x,Z9=L.z-p.z,k=S?ease(clamp(u/.12)):1;bx=mix(m.b0[0],cp*X-sp*Z9,k);bz=mix(m.b0[2],sp*X+cp*Z9,k);by=mix(m.b0[1],L.y-p.floor,k)}
  const pris=clamp(u/.30),vol=u>=T9.part&&u<T9.choc,mur=u>=T9.choc&&u<T9.glisse,x=u-T9.choc,assis=u>=T9.assis-.08,mur9=L?hypot(L.x,L.z):0,zMur=bz+(W9.rayon-mur9)-.12
  const B=u<T9.part?[-.20*pris,.46*e*ease(pris),.12*pris,.42*e*ease(pris),0]:vol?[-.70+.05*sin(u*7),.10*sin(u*3.3),-.30+.06*sin(u*9),.10*sin(u*4.1+1),0]:mur?[L?.r||0,.02*e,u<T9.choc+.9?-.10:-.24+.05*sin(u*2.1),.16*e,0]:u<T9.assis?[L?.r||0,0,-.12,.05*e,0]
   :u<T9.main-.25?[L?.r||.13,0,-.42+.10*sin((u-T9.assis)*3.2),.10*e*sin((u-T9.assis)*4.2),.22*sin((u-T9.assis)*3.1)]:u<T9.pierre?[.10,0,.16,-.04*e,0]:u<T9.verse?[.02,.05*e,-.40,.12*e,0]:[-.02,-.30*e*ease(clamp((u-T9.verse)/.7)),-.46,-.24*e*ease(clamp((u-T9.verse)/.6)),.10*e]
  const K=u<T9.part?[260,260,120,90,60]:vol?[90,60,60,40,40]:x<.5?[900,420,150,120,80]:[220,70,85,60,50],C9=u<T9.part?[24,24,10,8,9]:vol?[12,9,7,6,8]:x<.5?[52,30,9,9,9]:[26,10,8.5,8,9]
  if(u>=T9.choc&&!m.choc){m.choc=1;m.va[2]+=15;m.va[0]+=6;m.va[3]+=5*e}if(u>=T9.assis&&!m.pose){m.pose=1;m.va[2]-=5}if(u>=T9.pierre&&!m.tape){m.tape=1;m.va[2]-=13;m.va[0]-=2.2}
  const inv=q2;let reste=min(d,.05);do{const h=min(reste,1/120);reste-=h;for(let i=0;i<5;i++){m.va[i]+=((B[i]-m.a[i])*K[i]-m.va[i]*C9[i])*h;m.a[i]+=m.va[i]*h}m.a[2]=clamp(m.a[2],-.62,.50)
   inv.copy(tourne(q1,0,0,0)).invert().multiply(tourne(o.q,m.a[0],0,m.a[1]));const corps=(x,y,z)=>{const c=v2.set(x,y,z).applyQuaternion(inv);return [bx+c.x,by+c.y,bz+c.z]},lie=(q,v,a,mx,mn)=>{const X=q[0]-a[0],Y=q[1]-a[1],Z9=q[2]-a[2],l=hypot(X,Y,Z9)||1e-4,g=clamp(l,mn,mx);if(g!==l){const c=g/l;q[0]=a[0]+X*c;q[1]=a[1]+Y*c;q[2]=a[2]+Z9*c;const n=(v[0]*X+v[1]*Y+v[2]*Z9)/l;if((l>mx)===(n>0)){v[0]-=n*X/l;v[1]-=n*Y/l;v[2]-=n*Z9/l}}}
   for(const i of [0,1]){const s=cote9(i),q=m.M[i],v=m.VM[i],a=corps(s*.435,.47,0),mou=i===(e>0?1:0);let but,raide=80,fr=9,g9=0
    if(u<T9.part)but=corps(s*.36-e*.40*pris,.56,-.52),raide=110
    else if(vol)but=corps(s*(.30+.07*sin(u*9+i*2)),.50+.12*sin(u*11+i*2.4),-.66),raide=70,fr=7
    else if(mur&&!(mou&&u>T9.bras))but=[bx+s*1.02,by+.60+.05*i,zMur],raide=x<.4?620:150,fr=x<.4?30:16
    else if(mur)but=corps(s*.52,-.14,-.20),raide=14,fr=2.2,g9=9.8
    else if(!assis)but=corps(s*.56,.02,-.22),raide=46,fr=6,g9=5
    else if(i===(e>0?0:1)&&u>T9.main-.28&&u<T9.pierre)but=corps(s*(.40+.05*sin(u*15)),.86,-.42),raide=120,fr=12
    else but=[bx+s*.60,.125,bz-.16],raide=60,fr=8,g9=6
    v[1]-=g9*h;const f=Math.exp(-h*fr);for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*raide*h;v[c]*=f;q[c]+=v[c]*h}lie(q,v,a,.655,.24);if(q[1]<.12){q[1]=.12;if(v[1]<0)v[1]*=-.25;v[0]*=Math.exp(-h*8);v[2]*=Math.exp(-h*8)}}
   for(const i of [0,1]){const s=cote9(i),q=m.P[i],v=m.VP[i],a=corps(s*.222,.036,0);let but,raide=90,fr=10
    if(u<T9.part)but=[m.P[i][0],.151+.10*ease(clamp((u-.15)/.3)),m.P[i][2]],raide=60
    else if(vol)but=corps(s*(.20+.05*sin(u*8+i)),-.10+.10*sin(u*10+i*2.7),-.64),raide=80,fr=7
    else if(mur)but=[bx+s*.50,by-.52,zMur+.02],raide=x<.4?560:140,fr=x<.4?28:15
    else but=[bx+s*(assis?.36:.34),.151,bz-(assis?.64:.50)],raide=assis?120:60,fr=assis?12:7
    const f=Math.exp(-h*fr);for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*raide*h;v[c]*=f;q[c]+=v[c]*h}lie(q,v,a,.70,.30);if(q[1]<.151){q[1]=.151;if(v[1]<0)v[1]*=-.2}}
  }while(reste>1e-6)
  ici(o.b,bx,by,bz);tourne(o.q,m.a[0],0,m.a[1]);o.k.copy(o.q);o.h.setFromEuler(e9.set(m.a[2],m.a[4],m.a[3]))
  for(const i of [0,1]){const s=cote9(i);ici(o.M[i],...m.M[i]);if(mur)vers(o.C[i],s*.4,-.7,-.5);else o.C[i].set(s*.9,-.4,.3).applyQuaternion(o.q);ici(o.P[i],...m.P[i]);if(vol||u<T9.part)o.G[i].set(s*.25,.8,-.5).applyQuaternion(o.q);else vers(o.G[i],s*(mur?.9:.35),mur?.1:1,mur?-.6:-.25)
   if(u<T9.part)tourne(o.F[i],-.2*pris,-s*.2,0);else if(vol)tourne(o.F[i],.95+.2*sin(u*10+i),-s*.25,0);else if(mur)tourne(o.F[i],.35,-s*.9,0);else tourne(o.F[i],assis?1.0:.6,-s*.42,0)}}
 const coucher=S=>{const p=S.q;if(S.couche||p.k!=='fall'||p.air||p.alt>.03)return;S.couche=max(S.u,1e-4);p.agonie={phase:'acharne',quoi:'acharne',pose:'mur33',i:0,passe:.05,ne:t,t:0,res:0,graine:3,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9,sens35:S.sens};Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null})}
 const suite=ecu=>[[1+T9.part+1.30,{b:[.10,-.14,-.62],a:[-.30,-.02,-.50],l:[.30,-1.05],c:{rx:.42,ry:.08,rz:0,bas:.27,tx:-.06,ty:0},s:[-.10,-.10,.08,.12],v:1}],
  [1+3.0,{b:[.20,.06,-.50],a:[-.42,.10,-.24],l:[.05,-1.22],c:{rx:.10,bas:.05},s:[-.04,-.04,.04,.06]}],...(ecu?[[1+T9.foule+.04,{c:{rx:.10,tx:-.04}}],[1+T9.foule+.36,{c:{rx:.24,rz:-.10,ty:.42,tx:-.16}}],[1+T9.foule+.62,{}],[1+T9.foule+.88,{c:{rz:.10,ty:-.30,tx:-.16}}],[1+T9.foule+1.14,{}],[1+T9.foule+1.50,{c:{rx:0,rz:0,tx:.04,ty:0}}]]:[[1+T9.foule+.04,{}],[1+T9.foule+.42,{a:[-.10,.90,-.40],c:{rx:.05,tx:-.12,rz:-.05}}],[1+T9.foule+1.18,{}],[1+T9.foule+1.50,{a:[-.50,.10,-.16],c:{rx:0,rz:0,tx:.04}}]]),[1+T9.foule+1.95,{b:[.50,.42,-.24],l:[.95,2.15],c:{rx:-.05,bas:0,tx:.08},v:1}],[1+T9.fin+.3,{}]]
 const tourner=ecu=>({droit:A.outils.film([0,{w:0,b:[.60,.26,.14],a:[-.36,.11,-.40],l:[-2.05,.34],c:{rx:.04,ry:-.92,rz:-.05,bas:.14,tx:.10,ty:.40},s:[-.06,.20,.08,-.28]}],[1,{w:1,b:[.80,.30,-.33],a:[-.46,.28,-.16],l:[-.10,.07],c:{rx:.14,ry:.20,rz:.03,bas:.13,tx:-.02,ty:0},s:[-.12,-.10,.10,.10]}],[1+T9.part-.04,{b:[.74,.28,-.44],l:[.12,.04],c:{rx:.18,ry:.36,rz:.04,bas:.15,tx:-.08,ty:-.10}}],
   [1+T9.part+.26,{b:[-.44,.26,-.52],a:[-.62,.24,.14],l:[1.70,.10],c:{rx:.12,ry:.92,rz:.10,bas:.10,tx:-.16,ty:-.40},v:1}],[1+T9.part+.95,{b:[-.40,.18,-.56],l:[1.62,-.04],c:{ry:.78,rz:.08}}],...suite(ecu)),
  revers:A.outils.film([0,{w:0,b:[-.28,.38,-.36],a:[-.54,.12,.10],l:[2.15,.34],c:{rx:.04,ry:1.02,rz:.05,bas:.14,tx:-.10,ty:-.44},s:[-.08,-.28,.06,.20]}],[1,{w:1,b:[.25,.30,-.60],a:[-.56,.20,.06],l:[.49,.07],c:{rx:.14,ry:.90,rz:-.03,bas:.13,tx:.04,ty:-.30},s:[-.10,.10,.12,-.10]}],[1+T9.part-.04,{b:[.32,.28,-.60],l:[.26,.04],c:{rx:.18,ry:.68,rz:-.04,bas:.15,tx:.08,ty:-.10}}],
   [1+T9.part+.26,{b:[.72,.30,-.14],a:[-.50,.24,-.10],l:[-1.55,.10],c:{rx:.12,ry:-.78,rz:-.10,bas:.10,tx:.16,ty:.38},v:1}],[1+T9.part+.95,{b:[.70,.22,-.18],l:[-1.48,-.04],c:{ry:-.62,rz:-.08}}],...suite(ecu))}),FILM=[tourner(false),tourner(true)]
 const calme=p=>{const e=p.elan9;if(e){e.lx=p.x;e.lz=p.z;e.vx=e.vz=0}}
 style.geste=S=>{const p=S.p,u=S.u,film=S.film35||=FILM[+!!hasShield(p)][(S.sens>0)===!p.gaucher?'droit':'revers'];if(p.elan9)p.elan9.t=9;calme(p);calme(S.q);const m=S.geste=A.outils.poser(p,film,u<0?0:1+u)
  if(u<0){const w=etape(.25,1.15,S.t),x=.8*etape(F.T.lache+.16,F.T.lache+F.T.arrive+.20,S.t)**2,o=film[0],n=film[1];m.b=o.b.map((v,i)=>mix(v,n.b[i],x));m.a=o.a.map((v,i)=>mix(v,n.a[i],x));for(const k of ['rx','ry','rz','bas','tx','ty'])m[k]=mix(o.c[k]||0,n.c[k]||0,x)*w;m.w=w;p.point=o.l.map((v,i)=>mix(i?.44:-.337,mix(v,n.l[i],x),w));m.s=w>.4?o.s:null}
  if(p.gaucher){const a9=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-a9[0],a9[1],a9[2]];for(const k of ['ry','rz','ty'])m[k]*=-1;if(p.point)p.point[0]*=-1}
  p.pose=(A9,B9)=>{A9.lerp(v2.set(...m.a),m.w);B9.lerp(v3.set(...m.b),m.w)}}
 {const c0=fight.corps,K9=['px','py','pz','rx','ry','rz','tx','ty','tz'];fight.corps=(p,d)=>{const o=c0?.(p,d),S=F.S,m=p.mise9;if(!o||!m||p!==S?.p||S.style!==style)return o;const w=etape(.25,1.0,S.t);for(const k of K9)o[k]=mix(o[k]||0,m[k]||0,w);return o}}
 {const k0=keyPose;keyPose=p=>{const o=k0(p),S=F.S;if(!o||p!==S?.p||S.style!==style)return o;const w=1-etape(.25,1.0,S.t);o.pos.multiplyScalar(w);o.rot.set(o.rot.x*w,o.rot.y*w,o.rot.z*w);o.tour*=w;o.sweep*=w;return o}}
 {const an=animate;animate=function(p,d){an(p,d);const S=F.S;if(S&&S.style===style&&p===S.p)p.rig.position.z*=1-etape(.25,1.0,S.t)}}
 const libre=(p,oui)=>{if(oui&&!p.vus35){p.vus35=[];p.root.traverse(o=>{if(o.isMesh&&o.frustumCulled){o.frustumCulled=false;p.vus35.push(o)}})}else if(!oui&&p.vus35){for(const o of p.vus35)o.frustumCulled=true;p.vus35=null}}
 listeners.push(name=>{if(name==='round'||name==='town')for(const p of fighters)libre(p,false)})
 style.contact=S=>{const q=S.q,p=S.p;libre(q,true);q.h=S.h+PI;q.dir=S.h;q.root.rotation.y=q.h;q.root.updateMatrixWorld(true);S.Qx=[q.x,q.z];S.Px=[p.x,p.z];S.y0=q.floor;S.yb0=.86;{const x=q.x-S.x,z=q.z-S.z;S.Q=[x*S.av[0]+z*S.av[2],x*S.dr[0]+z*S.dr[2]]}
  S.but=W9.choisir(q.x,q.z,S.h,S.sens*.35)||S.but;const H=S.but.h,dx=PLANTE*sin(H)-q.x,dz=PLANTE*cos(H)-q.z,l=hypot(dx,dz)||1;S.hv=atan2(dx,dz);S.f=[dx/l,dz/l];S.capP=atan2(-(PLANTE*sin(H)-p.x),-(PLANTE*cos(H)-p.z));S.cam=angleDiff(atan2(PLANTE*sin(H)-S.f[0]*3,PLANTE*cos(H)-S.f[1]*3),H)>0?-1:1;S.dos=(q.x-p.x)*-S.f[1]+(q.z-p.z)*S.f[0]>=0?1:-1
  for(const s of [S.cam,-S.cam])if([[1.7,3.0],[2.7,3.9],[3.1,4.5]].every(([a,r])=>level((W9.rayon-r)*sin(H+s*a/W9.rayon),(W9.rayon-r)*cos(H+s*a/W9.rayon))<.1)){S.cam=s;break}
  S.C=[q.x,q.floor+1,q.z];coupCote.mines?.(q);const c=T9.choc,e=-S.sens
  S.mimes29=[[0,'serre31',0,0,.10*S.sens,.30,.9],[T9.part-.06,'peur31',0,-.10,0,.22,1],[1.05,'peur31',.10,-.16,.05,.24,1],[1.7,'quoi31',-.05,-.10,0,.22,.4],[c,'serre31',0,.05,0,.34,1],[c+.62,'sonne31',.05,.05,.12,.40,.3],[c+1.35,'sonne31',-.08,-.05,-.06,.36,0],[T9.bras+.10,'quoi31',e*-.18,-.20,0,.26,0],[T9.glisse,'ouf31',0,-.05,0,.34,0],[T9.assis,'serre31',0,0,0,.34,.6],[T9.assis+.30,'sonne31',0,.05,.08,.38,0],[T9.main-.30,'quoi31',0,.10,0,.24,.2],[T9.main+.02,'ouf31',.02,.08,0,.22,.4],[T9.pierre,'serre31',0,-.05,0,.34,1],[T9.pierre+.22,'sonne31',.06,.12,.16,.46,.2],[T9.verse+.5,'sonne31',-.05,.0,.10,.42,0],[T9.foule+1.6,'mort31',0,.05,.03,.55,0]];S.cils29=[[c+.02,.16],[c+1.0,.10],[T9.bras+.30,.08],[T9.assis+.55,.09],[T9.main-.10,.08]]}
 style.avant=(S,ds)=>{const q=S.q,p=S.p,u=S.u;if(u<0)return;const L=S.L35=lieu(S,u),R9=hypot(L.x,L.z),k=R9>BORD?BORD/R9:1;q.x=L.x*k;q.z=L.z*k;q.h=L.h;q.dir=L.h+PI;q.floor=level(q.x,q.z)
  const tour=S.sens*tau*ease(clamp((u-T9.part)/1.02)),w=ease(clamp((u-T9.part-1.15)/.8));p.x=S.Px[0]+S.av[0]*.16*ease(clamp(u/.5));p.z=S.Px[1]+S.av[2]*.16*ease(clamp(u/.5));p.h=S.h+tour+angleDiff(S.capP,S.h)*w;p.dir=p.h}
 const jeter9=(x,y,z,vx,vy,vz,s,l,c,o)=>F.poudre?.jette(4,x,y,z,vx,vy,vz,s,l,c,o)
 const auMur=(S,t9,y,r)=>{const h=S.but.h+t9/W9.rayon,R9=W9.rayon-r;return [R9*sin(h),y,R9*cos(h)]}
 Z.choc=S=>{const H=S.but.h,n=[-sin(H),-cos(H)],l=[cos(H),-sin(H)],q=S.q;W9.poser(S.but.i,1,S.cam);fatal.onde29?.(S,19.7*sin(H),19.7*cos(H),1.05,{fentes:0,balaie:3.2,foule:false});secousse?.(1.25);cohue.saut={t,f:1.6,h:H,k:1,pres:1}
  for(let i=0;i<78;i++){const a=Math.random()*tau,e=Math.sqrt(Math.random()),x=1.05*e*sin(a),y=1.25+.95*e*cos(a),[X,Y,Z9]=auMur(S,x,max(.2,y),.10),v=1.2+5.4*Math.random()*(1.2-.6*e),w=x*1.9+(Math.random()-.5)*1.6,up=(y-1.1)*1.5+.3+1.3*Math.random();jeter9(X,Y,Z9,n[0]*v+l[0]*w,up,n[1]*v+l[1]*w,.34+.52*Math.random(),1.3+1.7*Math.random(),i%3?0xcfb795:i%2?0xe9dcc6:0xa8896a,{w:.55,p:.30})}
  if(typeof saisons12==='object'&&saisons12.air.neige>.25)for(let i=0;i<54;i++){const x=(i%2?1:-1)*(1.3+4.2*Math.random()),[X,,Z9]=auMur(S,x,2.5,-.05+.4*Math.random()),r=abs(x)*.05;jeter9(X,2.50-r*Math.random(),Z9,n[0]*(.2+.5*Math.random()),-.2-1.3*Math.random()-r,n[1]*(.2+.5*Math.random()),.20+.34*Math.random(),1.1+.9*Math.random(),0xf4f7ff,{w:.5,p:.9})}
  const o=F.envoler?.(S,{vers:[0,0],haut:3.0});if(o){o.v.set(n[0]*2.6-l[0]*S.cam*1.7,3.4,n[1]*2.6-l[1]*S.cam*1.7);o.w?.set(l[0]*6,1.4,l[1]*6)}
  signal('fatal',{acte:'sol',p:S.p,q})}
 const gravier=(S,n,y,r=.15)=>{for(let i=0;i<n;i++){const [X,Y,Z9]=auMur(S,(Math.random()-.5)*1.5,y+.2*(Math.random()-.5),r),v=.2+.5*Math.random();jeter9(X,Y,Z9,-sin(S.but.h)*v,-.1-.5*Math.random(),-cos(S.but.h)*v,.12+.16*Math.random(),.7+.6*Math.random(),0xc7ae8c,{w:.4,p:.2})}}
 const pierre=(S,u)=>{const x=u-(T9.pierre-CHU),b=u<5.95?.16:.16+.34*(.5-.5*cos((u-5.95)*6.2))*clamp((u-5.95)/.35);if(x<0)return W9.pierreA(b,0,0,0,0);if(x<CHU){const k=x/CHU;return W9.pierreA(mix(b,1,ease(k*1.6)),4.9*x*x,.44*ease(clamp(k*1.3)),x*1.5,0)}
  const z=x-CHU,s=S.cam,y0=4.9*CHU*CHU,sol=2.33-.215,y=y0-(1.55*z-4.9*z*z),tz=.70,k=min(z,tz);if(y<sol)W9.pierreA(1,y,.44+.55*k,CHU*1.5+3.4*k,s*1.25*k);else{const r=min(1,(z-tz)*5);W9.pierreA(1,sol,.44+.55*tz,mix(CHU*1.5+3.4*tz,PI-.62,r),s*1.25*tz)}}
 const vif=typeof sangvif==='object'?sangvif:null
 const YEUX=[[0,.4,.0,.6,0],[T9.part,0,-.2,3,-.2],[T9.choc,0,.1,3,.2],[T9.bras+.05,.5,-.3,.8,-.5],[T9.assis+.4,0,0,3,.2],[T9.main-.3,0,.05,2.2,.4],[T9.pierre,0,.3,.6,.9],[T9.verse+.6,0,0,2,0]]
 style.pas=(S,d,ds)=>{const u=S.u,q=S.q;coucher(S)
  if(u>=0){let i=0;while(i<YEUX.length-2&&u>YEUX[i+1][0])i++;const a=YEUX[i],b=YEUX[i+1],k=ease(clamp((u-a[0])/(b[0]-a[0])*1.6));q.regard18=[1,2,3,4].map(j=>mix(a[j],b[j],k)).concat(0)}
  if(u>=.02)S.uneFois('fer',()=>{if(hasShield(q)){q.ecu=false;signal('shield',{p:q,h:q.h+PI});const o=heap.findLast(x=>x.owner===q&&x.quoi==='ecu');if(o){S.ecu35=o;o.v.set(-S.av[0]*1.2-S.dr[0]*S.sens*2.6,3.6,-S.av[2]*1.2-S.dr[2]*S.sens*2.6);o.w?.set(S.dr[0]*7,2,S.dr[2]*7)}}
   const h=S.p.sword;h.updateWorldMatrix(true,false);v1.setFromMatrixPosition(h.matrixWorld);for(let i=0;i<14;i++){const a=i/14*tau;jeter9(q.x+S.dr[0]*S.sens*.3,q.floor+1.0,q.z+S.dr[2]*S.sens*.3,cos(a)*.8,sin(a)*.8,sin(a+1)*.5,.10+.10*Math.random(),.6,0xe6e2da,{w:.4,p:.2})}
   if(vif?.on&&gore){q.face?.getWorldPosition(v1);for(let i=0;i<14;i++){const e=(Math.random()-.8)*1.3*S.sens,f=(Math.random()-.3)*.9;vif.jeter([v1.x,v1.y-.12,v1.z],[-S.dr[0]*e+S.av[0]*f,1.2+1.6*Math.random(),-S.dr[2]*e+S.av[2]*f],.006+.011*Math.random()**2)}}})
  if(S.ecu35&&u>=.02&&u<T9.part){const g9=S.ecu35.g,k=d*Math.exp(-(u-.02)*2.2);g9.position.x+=S.ecu35.v.x*k;g9.position.y+=k*.7;g9.position.z+=S.ecu35.v.z*k;g9.quaternion.premultiply(q1.setFromAxisAngle(v1.set(S.dr[0]*.8,.5,S.dr[2]*.8).normalize(),k*9))}
  if(u>=T9.part)S.uneFois('part',()=>{secousse?.(.6);if(S.ecu35){const n9=[-S.f[1]*S.dos,S.f[0]*S.dos];S.ecu35.v.set(-S.f[0]*1.4+n9[0]*2.6,-.6,-S.f[1]*1.4+n9[1]*2.6)}if(q.armed&&q.weapon!=='hands'){const o=fight.unhand(q,S.h+PI*.5*S.sens,1.0)?.flying;if(o)o.v.set(S.dr[0]*S.sens*1.6+S.av[0]*1.2,3.0,S.dr[2]*S.sens*1.6+S.av[2]*1.2)}for(let i=0;i<26;i++){const h=i/26*tau,v=1.4+1.6*Math.random();jeter9(S.Qx[0]+sin(h)*.3,S.y0+.08,S.Qx[1]+cos(h)*.3,sin(h)*v+S.f[0]*1.4,.3+.9*Math.random(),cos(h)*v+S.f[1]*1.4,.26+.26*Math.random(),.9+.7*Math.random(),0xdfe4ee,{w:.42,p:.25})}clameur?.(.7)})
  if(u>T9.part+.05&&u<T9.choc-.05){S.sil=(S.sil||0)+d*46;while(S.sil>1){S.sil-=1;const L=S.L35;jeter9(L.x+(Math.random()-.5)*.6,L.y+.2+(Math.random()-.3)*.8,L.z+(Math.random()-.5)*.6,S.f[0]*2.2,.1+.3*Math.random(),S.f[1]*2.2,.12+.20*Math.random(),.5+.4*Math.random(),0xe6eaf2,{w:.35,p:.18})}}
  if(u>=T9.choc){S.uneFois('choc',()=>Z.choc(S));W9.avancer(ds);if(u>=T9.part)pierre(S,u);const n=Math.floor((u-T9.choc)/.34);if(S.gra!==n&&u<T9.assis+.8){S.gra=n;gravier(S,3,u<T9.glisse?2.05:1.2)}
   if(u>T9.assis-.04)S.uneFois('assis',()=>{secousse?.(.30);for(let i=0;i<20;i++){const h=i/20*tau,v=.7+.9*Math.random(),L=S.L35;jeter9(L.x+sin(h)*.4,.07,L.z+cos(h)*.4,sin(h)*v,.2+.5*Math.random(),cos(h)*v,.22+.18*Math.random(),.9+.6*Math.random(),0xd8c6a8,{w:.42,p:.25})}})
   if(u>T9.pierre-CHU-.02)S.uneFois('lache',()=>gravier(S,8,2.2,.35))
   if(u>=T9.pierre)S.uneFois('tete',()=>{secousse?.(.42);const [X,Y,Z9]=auMur(S,0,1.42,W9.rayon-ASSIS+.02);for(let i=0;i<26;i++){const h=i/26*tau,v=.8+1.5*Math.random();jeter9(X,Y,Z9,sin(h)*v,.3+1.1*Math.random(),cos(h)*v,.12+.16*Math.random(),.6+.6*Math.random(),0xd9c7a6,{w:.4,p:.25})}})}
  else W9.actif&&W9.cacher()
  if(u>T9.choc+.35&&u<T9.foule-.1)tribunes.chutBut=max(tribunes.chutBut||0,.8);if(vif?.on)vif.avancer(ds);if(u>T9.foule)S.uneFois('foule',()=>{tribunes.chutBut=0;cheer(2);clameur?.(1.8)})}
 const debout=()=>clamp((1.05-camera.aspect)/.4)
 style.vue=(S,O)=>{const {la,courbe,autour,sortir}=O,t9=S.t,u=S.u,P9=F.T,g=S.sens||1,B=S.sol,P1=debout()
  if(u<0){const [l,c0,y]=la(S,S.p,1),[m,e,h]=la(S,S.q,1),K=[[.42,...autour(2.42,3.0,.92,.12),.50,.05,1.45,54,.0,0],[P9.moi-.42,...autour(1.90,2.8,.40,.12),.42,.05,1.30,52,.05,0],
    [P9.moi-.40,l+1.34,c0+g*1.50,y+.02,l+.24,c0+g*.24,y-.10,43,.08*g,1],[P9.moi+.50,l+1.14,c0+g*1.20,y+.10,l+.02,c0+g*.02,y-.08,34,.03*g,1],[P9.moi+.52,m-1.26,e+g*1.50,h-.06,m-.02,e,h-.02,31,.03*g,1],[P9.lui+.44,m-1.10,e+g*1.32,h+.02,m-.02,e,h-.02,28.5,.02*g,1],
    [P9.lui+.46,m-.30,e+g*1.96,B+.50,l+.20,c0+g*.34,B+1.24,54,-.03*g,0],[P9.lache+.62,m-.42,e+g*1.80,B+.52,l+.34,c0+g*.36,B+1.20,51,-.02*g,0],[P9.lache+1.10,m-.44,e+g*1.78,B+.53,l+.40,c0+g*.36,B+1.18,50,-.02*g,0]]
   S.vue0=courbe(K,t9);return sortir(S.vue0,{serre:1,k:etape(0,.62,t9),de:t9<.7,net:t9>P9.moi-.41&&t9<P9.lui+.40?(w9=>({x:w9.x,z:w9.z,y:S.sol,r:1.6}))(t9<P9.moi+.51?S.p:S.q):null},1)}
  const [L1,G]=S.Q,en=(x,z)=>{const X=x-S.x,Z9=z-S.z;return [X*S.av[0]+Z9*S.av[2],X*S.dr[0]+Z9*S.dr[2]]},w=(t,y,r)=>{const [X,,Z9]=auMur(S,t*S.cam,y,r);return [...en(X,Z9),y-0]},vers9=(t,a,b,f,r=0)=>[t,...a,...b,f,r,0],f=[S.f[0]*S.av[0]+S.f[1]*S.av[2],S.f[0]*S.dr[0]+S.f[1]*S.dr[2]],n=[-f[1],f[0]],L=S.L35||lieu(S,u),[ql,qc]=en(L.x,L.z),qy=L.y
  if(u<T9.part+.02){const k=u/(T9.part+.02),w9=mix(.62,-.42,ease(k*.5+.5*k*k)),r=mix(1.92,2.10,k)*(1+.42*P1);return sortir([L1-.05+sin(w9)*r,G+g*(.12+cos(w9)*r),B+mix(1.50,1.24,k),L1-.10,G+g*mix(.18,.02,k),B+mix(1.12,1.18,k),mix(47,45,k)+8*P1,mix(.02,-.05,k)*g,0],{serre:.7,dessus:1,biais:0},1,true)}
  const [pl,pc]=en(S.p.x,S.p.z);if(u<1.24){const k=ease(clamp((u-T9.part)/.8)),r=mix(2.5,2.9,k),d9=mix(2.05,1.35,k)*S.dos;return sortir([pl-f[0]*r+n[0]*d9,pc-f[1]*r+n[1]*d9,B+mix(2.25,2.15,k),ql,qc,qy+.15,mix(58,36,k)+10*P1,.02*g,0],{serre:0,dessus:1,biais:0},1,true)}
  if(u<1.92){const k=(u-1.24)/.68,s=S.cote35??=[1,-1].map(s=>{let h=0;for(let i=0;i<=6;i++){const M=lieu(S,1.24+.68*i/6);for(const d of [1.2,2.5])h=max(h,level(M.x-S.f[1]*s*d,M.z+S.f[0]*s*d))}return [h+(hypot(L.x-S.f[1]*s*2.5,L.z+S.f[0]*s*2.5)>18.6?2:0),s]}).sort((x,y)=>x[0]-y[0])[0][1],N=[-S.f[1]*s,S.f[0]*s],[nl,nc]=[N[0]*S.av[0]+N[1]*S.av[2],N[0]*S.dr[0]+N[1]*S.dr[2]];const r9=2.45+.75*P1;return sortir([ql+nl*r9+f[0]*mix(-.95,.30,k)*(1-.5*P1),qc+nc*r9+f[1]*mix(-.95,.30,k)*(1-.5*P1),qy+mix(-.16,.12,k),ql-f[0]*.10,qc-f[1]*.10,qy+.40,51+17*P1,mix(.05,-.03,k)*s,0],{serre:0,dessus:1,biais:0},1,true)}
  if(u<T9.foule){const F1=v=>v+v*.22*P1,K=[vers9(1.92,w(3.05,.74,4.5),w(.35,1.45,.9),F1(58),.03),vers9(T9.choc,w(2.66,.78,3.9),w(.20,1.40,.7),F1(56),.02),vers9(3.30,w(1.70,.95,3.0),w(.02,1.44,.1),F1(48),0),
    vers9(3.32,w(.46,1.62,2.65),w(.0,1.84,.1),F1(40),0),vers9(T9.bras-.05,w(.16,1.80,1.95),w(.0,1.92,.1),F1(38),0),vers9(4.62,w(.14,1.78,2.05),w(.0,1.86,.1),F1(39),0),
    vers9(4.64,w(-.80,1.10,3.2),w(.0,1.44,.2),F1(45),-.01),vers9(T9.assis,w(-.70,.92,3.0),w(.0,1.00,.4),F1(44),0),vers9(5.94,w(-.66,.90,2.9),w(.0,1.00,.4),F1(43),0),
    vers9(5.96,w(.62,1.42,1.95),w(.0,2.26,.05),F1(42),.03),vers9(6.58,w(.52,1.46,1.80),w(.0,2.30,.05),F1(38),.02),
    vers9(6.60,w(.40,1.10,2.95),w(.0,1.30,.4),F1(48),0),vers9(T9.pierre,w(.32,1.10,2.80),w(.0,1.28,.4),F1(47),0),vers9(T9.verse+.12,w(.26,1.04,2.55),w(.0,1.04,.4),F1(43),0),vers9(T9.foule,w(.24,1.02,2.50),w(-.04,.98,.4),F1(42),0)];return sortir(courbe(K,u),{serre:.4,dessus:1,biais:0},1,true)}
  const E=w(0,1.10,.4),k=clamp((u-T9.foule)/1.15);if(u<T9.foule+1.16)return sortir([pl+f[0]*mix(2.05,1.80,k)+n[0]*mix(.95,.70,k)*S.cam,pc+f[1]*mix(2.05,1.80,k)+n[1]*mix(.95,.70,k)*S.cam,B+1.18,pl,pc,B+1.34,44+12*P1,0,0],{serre:0,dessus:1,biais:0},1,true)
  if(u<T9.foule+2.06){const z=clamp((u-T9.foule-1.16)/.9);return sortir([pl-f[0]*3.3+n[0]*1.30*S.cam,pc-f[1]*3.3+n[1]*1.30*S.cam,B+1.42,E[0],E[1],1.30,mix(23,19,z)+8*P1,0,0],{serre:0,dessus:1,biais:0},1,true)}
  return sortir(courbe([vers9(T9.foule+2.08,w(.95,1.12,3.9+1.6*P1),w(.0,1.24,.2),50,0),vers9(T9.fin,w(.80,1.20,4.4+1.8*P1),w(.0,1.24,.2),49,0)],u),{serre:.3,dessus:1,biais:0},1,true)}
 F.styles.unshift(style)
 {const B=typeof bande18==='object'?bande18:null;if(B){B.fiches.marteau=[style.coup,15.9,1.24];const v0=B.aVenir,porte9=p=>p?.armed&&p.weapon==='hammer';B.aVenir=()=>{const L=v0();if(Z.on&&F.on&&bot&&fatal.libre()&&!roam?.active&&(porte9(a)||porte9(b))&&!L.includes('marteau'))L.push('marteau');return L}}}
 style.fin=S=>{S.q.regard18=null;tribunes.chutBut=0;if(cohue.saut)cohue.saut.pres=0;if(S.u>=0&&S.but&&S.hv!==undefined&&S.u<T9.fin-.2){const q=S.q,H=S.but.h;if(!W9.actif)W9.poser(S.but.i,1);S.L35={x:ASSIS*sin(H),z:ASSIS*cos(H),y:.245,h:H,r:.13};const m=q.agonie?.mou35;if(m){m.L=S.L35;m.choc=m.pose=m.tape=1;m.u=T9.verse+1}q.x=BORD*sin(H);q.z=BORD*cos(H);q.h=H;q.floor=level(q.x,q.z);pierre({...S,cam:S.cam||1},T9.fin)}}
 {const c0=contacts;contacts=(...r)=>{if(F.S?.style!==style)return c0(...r);for(const p of fighters)terrain(p)}}
}
//@@ coup-lance.js
'use strict'
const coupLance={on:true}
if(!R.software&&typeof fatal==='object'&&fatal.styles&&typeof empoigne==='object'&&empoigne.outils){
 const Z=coupLance,F=fatal,A=apparat,{etape,secousse,clameur}=A.outils,{repere,ici,vers,tourne,cote9,etatDe}=empoigne.outils,v1=V(),v2=V(),v3=V(),v4=V(),v5=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),m1=new T.Matrix4(),m2=new T.Matrix4(),e9=new T.Euler()
 const LONG=2.35,TALON=.72,SORT=.45,CREUX=.12,MILIEU=.30
 const T9={traverse:.56,voit:.64,leve:1.20,plante:2.12,lache:2.60,g1:3.02,g2:3.36,g3:3.74,sol:4.38,main:4.92,tombe:5.46,pied:5.50,tire1:6.06,tire2:6.46,sort:6.92,rend:99,foule:7.16,fin:9.9}
 Z.T=T9
 const depuis=(K,u)=>{if(u<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(u<K[i][0]){const a=K[i-1],b=K[i],k=(u-a[0])/(b[0]-a[0]);return mix(a[1],b[1],b[2]===1?k*k:b[2]===2?1-(1-k)*(1-k):ease(k))}return K[K.length-1][1]}
 const plat=(x,z,y)=>{if(hypot(x,z)>18.5||abs(level(x,z)-y)>.07)return false;for(let i=0;i<14;i++){const a=i/7*tau+(i>6?.45:0),r=i>6?1.30:.70,X=x+sin(a)*r,Z9=z+cos(a)*r;if(abs(level(X,Z9)-y)>.07||hypot(X,Z9)>19)return false}return !(typeof barrels==='object'&&barrels.some(b=>(b.state==='ground'||b.state===undefined)&&hypot(b.x-x,b.z-z)<1.55))}
 const placer=(x,z,h,y)=>{let R9=null,m=9;const s=sin(h),c=cos(h);for(const a of [.12,-.35,.55,-.8,-1.3,-1.8])for(const b of [0,.6,-.6,1.2,-1.2,1.8,-1.8]){const l=hypot(a-.12,b*1.1);if(l<m){const X=x-s*a+c*b,Z9=z-c*a-s*b;if(plat(X,Z9,y)){m=l;R9=[X,Z9]}}}return R9}
 const corpsDe=p=>{const c=carrure(p);return {v:c.v,d:c.d}}
 const style=Z.style={nom:'lance',lent:true,lampe:.35,pres:3.20,son:'lance',coup:3.42,T:T9,
  convient:(p,q)=>{if(!(Z.on&&gore&&bot&&fatal.libre()&&p.armed&&p.weapon==='spear'&&q.outfit!=='mannequin'&&!q.light&&!p.light&&!q.sanstete11&&!q.tronc10&&!q.jambes33))return false;const h=angle(p,q),k=LONG-SORT-corpsDe(q).d;return !!placer(q.x+sin(h)*k,q.z+cos(h)*k,h,q.floor)},
  allure:S=>{const u=S.u;return u<.40?.035:u<.62?mix(.035,.60,etape(.40,.62,u)):u<T9.leve?.60:1}}
 style.debut=S=>{S.sens=S.sens31=1;S.cam=hasShield(S.q)?(S.q.gaucher?1:-1):S.p.gaucher?-1:1;tiedir();if(typeof cratere29==='object')cratere29.tiedir?.()}
 const etat=(S,u)=>{const L=S.L36??={g:V(),D:V(),X:V(),C:V(),Y:V(),th:0,s:0,phi:0},{v,d}=S.corps36,s0=LONG-SORT-d,B=S.B36,fin=v+.012-(TALON-CREUX),ca=cos(S.az36),sa=sin(S.az36),fx=S.av[0]*ca+S.dr[0]*sa,fz=S.av[2]*ca+S.dr[2]*sa
  const e=max(S.e36,depuis([[0,0],[.10,.15,2],[.36,.34],[T9.traverse,v+d+SORT]],u)),recul=.24*ease(clamp((u-.34)/.26)),k=ease(clamp((u-T9.leve)/(T9.plante-.20-T9.leve))),y=u-T9.plante
  L.th=mix(.05,PI/2,k)+(y>0?-.035*sin(y*21)*Math.exp(-y*5):0);const y9=u-T9.sol;if(y9>0)L.th+=.03*sin(y9*24)*Math.exp(-y9*4.5)
  L.D.set(fx*cos(L.th),sin(L.th),fz*cos(L.th));L.X.set(S.dr[0]*ca-S.av[0]*sa,0,S.dr[2]*ca-S.av[2]*sa)
  L.s=u<T9.leve?LONG+v-e:depuis([[T9.leve,s0],[T9.plante,s0],[T9.plante+.07,s0-.10,2],[T9.g1,s0-.10],[T9.g1+.17,s0-.36,2],[T9.g2,s0-.37],[T9.g2+.19,s0-.70,2],[T9.g3,s0-.72],[T9.sol,fin,1]],u)
  L.phi=S.tour36*depuis([[T9.leve,0],[1.95,.5*PI],[T9.g1,.5*PI],[T9.g1+.20,.82*PI,2],[T9.g2,.84*PI],[T9.g2+.22,1.30*PI,2],[T9.g3,1.32*PI],[T9.sol,3*PI]],u)
  const x1=S.Qx[0]+fx*recul-L.D.x*L.s,z1=S.Qx[1]+fz*recul-L.D.z*L.s,yc=S.hy36
  if(u<T9.leve)L.g.set(x1,yc-L.D.y*L.s,z1)
  else{const s9=LONG+v-(v+d+SORT),D0=cos(.05),X1=S.Qx[0]+fx*.24-fx*D0*s9,Z1=S.Qx[1]+fz*.24-fz*D0*s9,h0=yc-sin(.05)*s9-B-TALON*sin(.05),h=depuis([[T9.leve,h0],[T9.plante-.16,.36],[T9.plante,-CREUX,1]],u);L.g.set(mix(X1,S.pl36[0],k),B+TALON*sin(L.th)+h,mix(Z1,S.pl36[1],k))
   if(u>T9.tire1){const t9=depuis([[T9.tire1,0],[T9.tire1+.14,.045,2],[T9.tire2,.040],[T9.tire2+.16,.11,2],[T9.sort,.12],[T9.sort+.20,1.45,2]],u);L.g.y+=t9;L.s-=t9}}
  L.C.copy(L.g).addScaledVector(L.D,L.s)
  v1.crossVectors(L.X,L.D);v2.crossVectors(L.D,v1);L.Y.copy(v1).multiplyScalar(cos(L.phi)).addScaledVector(v2,sin(L.phi));L.u=u;return L}
 Z.etat=etat
 agonie.poses.lance36=(p,o,A9,d)=>{
  repere(p,p.h);const S=F.S?.q===p&&F.S.style===style?F.S:null,cp=cos(p.h),sp=sin(p.h),loc=(x,y,z)=>{const X=x-p.x,Z9=z-p.z;return [cp*X-sp*Z9,y-p.floor,sp*X+cp*Z9]};let m=A9.mou36
  if(!m){const vu=etatDe(p).vu,l=v=>loc(v.x,v.y,v.z);m=A9.mou36={b0:l(vu.b),M:[0,1].map(i=>l(vu.M[i])),VM:[0,1].map(()=>[0,0,0]),P:[0,1].map(i=>l(vu.P[i])),VP:[0,1].map(()=>[0,0,0]),u:0,a:[0,0,0],va:[0,0,0],qh:new T.Quaternion(),w:0}}
  const L=S?.L36;if(L)m.L={C:[L.C.x-p.x,L.C.y-p.floor,L.C.z-p.z],D:[L.D.x,L.D.y,L.D.z],Y:[L.Y.x,L.Y.y,L.Y.z],g:[L.g.x-p.x,L.g.y-p.floor,L.g.z-p.z],s:L.s};const N=m.L;if(!N){ici(o.b,...m.b0);tourne(o.q,0,0,0);o.k.copy(o.q);return}
  const u=S?S.u:max(m.u,T9.foule)+d;d=clamp(u-m.u,0,.05);m.u=u;const sol=u>=T9.sol,TF=0,k0=S?ease(clamp(u/.14)):1
  v3.set(...N.D);v2.set(...N.Y);if(TF>0){v4.copy(v2);v2.multiplyScalar(cos(TF)).addScaledVector(v3,sin(TF));v3.multiplyScalar(cos(TF)).addScaledVector(v4,-sin(TF))}v1.crossVectors(v2,v3).normalize();v3.crossVectors(v1,v2);m1.makeBasis(v1,v2,v3);q1.setFromRotationMatrix(m1)
  const plie=u<T9.leve?-.30*Math.exp(-abs(u-.5)*2.2)*k0:0;tourne(q2,0,0,0);o.q.slerpQuaternions(q2,q1,k0);if(plie){q2.setFromEuler(e9.set(plie,0,0));o.q.multiply(q2)}
  const B=[N.C[0]-v2.x*MILIEU,N.C[1]-v2.y*MILIEU,N.C[2]-v2.z*MILIEU];if(plie){v4.set(0,MILIEU,0).applyQuaternion(o.q);B[0]=N.C[0]-v4.x;B[1]=N.C[1]-v4.y;B[2]=N.C[2]-v4.z}
  const b=[cp*B[0]-sp*B[2],B[1],sp*B[0]+cp*B[2]].map((x,i)=>mix(m.b0[i],x,k0)),inv=q2.copy(tourne(q1,0,0,0)).invert().multiply(o.q),corps=(x,y,z)=>{const c=v5.set(x,y,z).applyQuaternion(inv);return [b[0]+c.x,b[1]+c.y,b[2]+c.z]}
  const bois=l=>{const x=N.g[0]+N.D[0]*l,y=N.g[1]+N.D[1]*l,z=N.g[2]+N.D[2]*l;return [cp*x-sp*z,y,sp*x+cp*z]}
  const cote=S?.cote36??m.cote??1;m.cote=cote;const glisse=u>T9.g1&&u<T9.sol,but=u<.30?[.30,0,.10]:u<T9.voit?[.10,0,0]:u<T9.voit+.40?[-.50,0,.05]:u<T9.leve?[.06,.10,-.06]:u<T9.plante?[.10,.05,0]:u<T9.g1?[.30,.30*sin((u-T9.plante)*3.2),.06]:glisse?[.34,.20*sin(u*7),.14*sin(u*5)]:u<T9.main-.1?[.46,.10*cote,.10*cote]:u<T9.tombe?[1.05,.12*cote,.05]:u<T9.tire1?[.62,.16*cote,.16*cote]:u<T9.sort?[1.0,.10*cote,.08*cote]:[.66,.18*cote,.20*cote]
  const regarde=u<T9.voit+.44?0:u<T9.leve?.75:u<T9.g3?.80:u<T9.main-.06?0:u<T9.tombe?.72:u<T9.tire1?0:u<T9.sort+.34?.62:.30
  const [K,C9]=u<.30?[260,20]:sol?[110,12]:[90,11];if(sol&&!m.pose){m.pose=1;m.va[0]+=6}if(u>=T9.plante&&!m.choc){m.choc=1;m.va[0]-=7;for(const v of [...m.VM,...m.VP])v[1]-=2.2}if(u>=T9.sort&&!m.sorti){m.sorti=1;m.va[0]+=3.5;for(const v of m.VP)v[1]+=2.4;for(const v of m.VM)v[1]+=1.6}
  let reste=d;const tient=u>T9.voit&&u<T9.g3+.10,secoue=u>T9.tire1&&u<T9.sort?.05*max(sin((u-T9.tire1)*17),0)*(u<T9.tire1+.2||u>T9.tire2&&u<T9.tire2+.25?1:.2):0
  while(reste>1e-6){const h=min(reste,1/120);reste-=h;for(let i=0;i<3;i++){m.va[i]+=((but[i]-m.a[i])*K-m.va[i]*C9)*h;m.a[i]+=m.va[i]*h}
   const lie=(q,v,a,mx,mn)=>{const X=q[0]-a[0],Y=q[1]-a[1],Z9=q[2]-a[2],l=hypot(X,Y,Z9)||1e-4,g=clamp(l,mn,mx);if(g!==l){const c=g/l;q[0]=a[0]+X*c;q[1]=a[1]+Y*c;q[2]=a[2]+Z9*c;const n=(v[0]*X+v[1]*Y+v[2]*Z9)/l;if((l>mx)===(n>0)){v[0]-=n*X/l;v[1]-=n*Y/l;v[2]-=n*Z9/l}}}
   for(const i of [0,1]){const s=cote9(i),q=m.M[i],v=m.VM[i],a=corps(s*.435,.47,0),leve=i===(cote>0?1:0);let but9,raide=60,fr=8,g9=0
    if(u<T9.voit-.10)but9=corps(s*.70,.62,-.44),raide=130,fr=11
    else if(tient){const l=N.s-(S?.corps36.v||.42)-.15-.17*(i?1:0);but9=bois(l);but9[0]+=s*.05;raide=u<T9.voit+.12?160:420;fr=20}
    else if(!sol)but9=corps(s*.95,.55,.30),raide=50,fr=6
    else if(leve&&u>T9.main-.24&&u<T9.tombe)but9=corps(s*(.52+.05*sin(u*13)),.98,.62),raide=90,fr=10
    else but9=corps(s*.96,.66-(i?.12:0),-.28),raide=u<T9.sol+.12?8:64,fr=8,g9=9.8
    v[1]-=g9*h;const f=Math.exp(-h*fr);for(let c=0;c<3;c++){v[c]+=(but9[c]-q[c])*raide*h;v[c]*=f;q[c]+=v[c]*h}lie(q,v,a,.655,.22);if(q[1]<.12){q[1]=.12;if(v[1]<0)v[1]*=-.30;v[0]*=Math.exp(-h*8);v[2]*=Math.exp(-h*8)}}
   for(const i of [0,1]){const s=cote9(i),q=m.P[i],v=m.VP[i],a=corps(s*.222,.036,0);let but9,raide=26,fr=2.6,g9=9.8
    if(u<.40)but9=[m.P[i][0],.151,m.P[i][2]],raide=40,fr=12,g9=0
    else if(u<T9.leve)but9=corps(s*(.24+.02*sin(u*9)),-.66,.10),raide=80,fr=9,g9=2
    else if(!sol)but9=corps(s*(.30+.14*sin(u*(glisse?11:6)+i*2.4)),-.62,-.10+.22*sin(u*(glisse?13:7)+i*2.9))
    else but9=corps(s*.32,-.66,-.27),raide=u<T9.sol+.10?6:70,fr=9
    v[1]-=g9*h;const f=Math.exp(-h*fr);for(let c=0;c<3;c++){v[c]+=(but9[c]-q[c])*raide*h;v[c]*=f;q[c]+=v[c]*h}lie(q,v,a,.70,.30);if(q[1]<.151){q[1]=.151;if(v[1]<0)v[1]*=-.32;if(sol){v[0]*=Math.exp(-h*7);v[2]*=Math.exp(-h*7)}}}}
  ici(o.b,b[0],b[1]+secoue*.6,b[2]);o.k.copy(o.q);o.h.setFromEuler(e9.set(m.a[0],m.a[1],m.a[2],'YXZ'))
  {v1.set(0,.92,0).applyQuaternion(o.q).add(o.b);v2.copy(camera.position).sub(v1).normalize();v3.set(0,1,0).applyQuaternion(o.q);v3.y+=.9;v3.normalize();v4.copy(v2).negate();v1.crossVectors(v3,v4);if(v1.lengthSq()>.01){v1.normalize();v3.crossVectors(v4,v1);m1.makeBasis(v1,v3,v4);q2.setFromRotationMatrix(m1).premultiply(q1.copy(o.q).invert());const w=2*Math.acos(min(1,abs(q2.w))),mx=1.45;if(w>mx)q2.slerp(q1.identity(),1-mx/w);m.qh.slerp(q2,1-Math.exp(-d*8))}m.w+=(regarde-m.w)*(1-Math.exp(-d*7));if(m.w>.01)o.h.slerp(m.qh,m.w)
   v1.set(0,0,-1).applyQuaternion(o.h);const bas=Math.asin(clamp(-v1.y,-1,1))-.36;if(bas>0){v2.set(-v1.z,0,v1.x).normalize();o.h.premultiply(q1.setFromAxisAngle(v2,bas))}}
  for(const i of [0,1]){const s=cote9(i);ici(o.M[i],...m.M[i]);o.C[i].set(s*.95,tient?-.45:-.10,tient?.10:.45).applyQuaternion(o.q);ici(o.P[i],m.P[i][0],m.P[i][1],m.P[i][2]);o.G[i].set(s*.25,-.05,-1).applyQuaternion(o.q)
   if(u<T9.leve)tourne(o.F[i],-.10*k0,-s*.2,0);else{q2.setFromEuler(e9.set(sol?1.25:.75+.25*sin(u*9+i),0,0));o.F[i].copy(o.q).multiply(q2)}}}
 const coucher=S=>{const p=S.q;if(S.couche||p.k!=='fall'||p.air||p.alt>.03)return;S.couche=max(S.u,1e-4);p.agonie={phase:'acharne',quoi:'acharne',pose:'lance36',i:0,passe:.05,ne:t,t:0,res:0,graine:3,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9};Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null})}
 const chairM=new T.MeshPhongMaterial({color:0xffffff,vertexColors:true,side:T.DoubleSide,shininess:70,specular:0x5a2020});let gAnneau=null,gTole=null,gBois=null,tiede=false
 const forme=(P,C,I)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return g}
 Z.preparer=()=>{if(gAnneau)return;const N=22,bruit=(i,k)=>.5+.5*sin(i*12.9898*k+k*4.1);
  {const P=[],C=[],I=[],R9=[[.046,-.012,[.10,.0,.004]],[.062,.012,[.62,.02,.03]],[.088,.016,[.44,.006,.012]],[.118,.002,[.20,.002,.006]]];R9.forEach(([r,z,c],j)=>{for(let i=0;i<N;i++){const a=i/N*tau,q=r*(1+(j===3?.34*(bruit(i,1.7)-.4):j===2?.12*(bruit(i,2.3)-.5):0));P.push(sin(a)*q,cos(a)*q,z);C.push(...c)}});for(let j=0;j<3;j++)for(let i=0;i<N;i++){const a=j*N+i,b=j*N+(i+1)%N;I.push(a,b,a+N,b,b+N,a+N)}gAnneau=forme(P,C,I)}
  {const P=[],C=[],I=[],n=8;for(let i=0;i<n;i++){const a=i/n*tau+.2,w=tau/n*.46,L=.085+.055*bruit(i,3.1),f=P.length/3,q=(r,b,z,c)=>{P.push(sin(b)*r,cos(b)*r,z);C.push(...c)};q(.074,a-w,.0,[.34,.34,.36]);q(.074,a+w,.0,[.34,.34,.36]);q(.074+L*.62,a-w*.55,.050,[.52,.53,.56]);q(.074+L*.62,a+w*.55,.050,[.52,.53,.56]);q(.074+L*.86,a+.05,.115,[.74,.75,.78]);I.push(f,f+1,f+2,f+1,f+3,f+2,f+2,f+3,f+4)}gTole=forme(P,C,I)}
  {const P=[],C=[],I=[],H9=8;for(let k=0;k<7;k++){const a0=k/7*tau+.5*bruit(k,2.1),w=.09+.20*bruit(k,3.7),z0=.10*bruit(k,1.9),z1=.72+.28*bruit(k,4.3),f=P.length/3;for(let j=0;j<=H9;j++){const t9=j/H9,z=mix(z0,z1,t9),l=w*(j===0?.55:j===H9?.12:1+.35*(bruit(k*3+j,1.3)-.5)),a=a0+.10*sin(z*9+k);for(const [s,r] of [[-1,.0440],[-.45,.0485],[.45,.0485],[1,.0440]]){const b=a+s*l;P.push(sin(b)*r,cos(b)*r,-z);const c=abs(s)>.5?[.24,.003,.008]:[.46,.008,.016];C.push(...c)}}for(let j=0;j<H9;j++)for(let i=0;i<3;i++){const q=f+j*4+i;I.push(q,q+1,q+4,q+1,q+5,q+4)}}gBois=forme(P,C,I)}}
 coulisses.file.push(()=>Z.preparer());if(typeof aisance==='object')aisance.figurants?.push(()=>{Z.preparer();return new T.Mesh(gAnneau,chairM)})
 const tiedir=()=>{Z.preparer();if(tiede||typeof R.compile!=='function')return;tiede=true;try{R.compile(new T.Mesh(gAnneau,chairM),camera,world)}catch{}}
 const percer=(q,c)=>{if(q.trou36)return q.trou36;Z.preparer();const o=q.trou36={L:[]},acier=q.outfit==='armure'&&(q.corps?.fer?.torse??1)>0;for(const [z,s] of [[-c.v,-1],[c.d,1]]){const g=new T.Group();g.position.set(0,MILIEU,z*.985);if(s<0)g.rotation.y=PI;g.add(new T.Mesh(gAnneau,chairM));if(acier){const m=new T.Mesh(gTole,chairM);if(s<0)m.scale.set(.8,.8,-.55);g.add(m)}g.traverse(m=>{if(m.isMesh){m.castShadow=false;m.receiveShadow=true}});g.visible=false;q.body.add(g);o.L.push(g)}return o}
 const recoudre=q=>{if(!q.trou36)return;for(const g of q.trou36.L)g.removeFromParent();q.trou36=null}
 Z.recoudre=recoudre
 const libre=(p,oui)=>{if(oui&&!p.vus35){p.vus35=[];p.root.traverse(o=>{if(o.isMesh&&o.frustumCulled){o.frustumCulled=false;p.vus35.push(o)}})}else if(!oui&&p.vus35){for(const o of p.vus35)o.frustumCulled=true;p.vus35=null}}
 listeners.push((name,e)=>{if(name==='round'||name==='town')for(const p of fighters){libre(p,false);recoudre(p)}else if(name==='mend'&&e?.p)recoudre(e.p);else if(name==='gore'&&!gore)for(const p of fighters)recoudre(p)})
 const lancer36=S=>{if(S.g36)return S.g36;const g=S.g36=new T.Group();weaponModel(g,'spear',S.p);g.traverse(m=>{if(m.isMesh){m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false}});g.matrixAutoUpdate=false;const s=S.sang36=new T.Mesh(gBois,chairM);s.visible=false;s.frustumCulled=false;s.receiveShadow=true;g.add(s);world.add(g);return g}
 const dresser=S=>{const L=S.L36,g=lancer36(S);v1.copy(L.D).negate();v2.crossVectors(v1,L.X).normalize();m2.makeBasis(L.X,v2,v1).setPosition(L.g.x,L.g.y,L.g.z);g.matrix.copy(m2);g.matrixWorldNeedsUpdate=true;const {d}=S.corps36,de=L.s+d-.06,a=1.70,s=S.sang36;s.visible=de<a-.06&&S.u>T9.traverse;if(s.visible){s.position.z=-de;s.scale.set(1,1,a-de)}}
 const ranger36=S=>{if(S.g36){S.g36.removeFromParent();S.g36=null}S.p.sword.visible=S.p.armed}
 const film=A.outils.film([0,{w:0,b:[.50,.12,.20],a:[.02,.22,-.46],l:[-.04,.02],c:{rx:.10,ry:-.66,rz:-.03,bas:.17,tx:.05,ty:.54},s:[-.02,.34,.10,-.42]}],[1,{w:1,b:[.34,.26,-.44],a:[-.16,.22,-.78],l:[.10,.05],c:{rx:.24,ry:.06,rz:0,bas:.20,tx:-.10,ty:0},s:[-.06,-.40,.06,.44]}],[1+T9.traverse,{c:{rx:.30,ry:.18,bas:.22}}],[1+T9.leve,{c:{rx:.24,ry:.10,bas:.21}}],
  [1+1.62,{c:{rx:-.06,ry:.04,bas:.07,tx:.10},s:[-.10,-.20,.10,.22],v:1}],[1+T9.plante,{c:{rx:.20,ry:0,bas:.21,tx:.12}}],[1+T9.plante+.26,{c:{rx:.02,bas:.08,tx:.36}}],[1+T9.lache,{}],[1+T9.lache+.42,{b:[.62,.06,-.10],a:[-.58,.10,-.14],l:[-.3,-.4],c:{rx:-.08,bas:.03,tx:.30},s:[-.03,.03,.04,-.05],v:1}],[1+T9.g3,{c:{tx:.10}}],
  [1+T9.sol+.12,{c:{rx:.08,tx:-.20}}],[1+T9.pied,{}],[1+T9.pied+.40,{c:{rx:.26,bas:.17,tx:-.16},s:[-.12,-.06,.12,.06]}],[1+T9.tire1,{}],[1+T9.tire1+.16,{c:{rx:.02,bas:.10,tx:.06},v:1}],[1+T9.tire2-.06,{c:{rx:.24,bas:.17,tx:-.10}}],[1+T9.tire2+.18,{c:{rx:-.08,bas:.08,tx:.12},v:1}],[1+T9.sort-.07,{c:{rx:.28,bas:.20,tx:-.12}}],[1+T9.sort+.18,{b:[.40,.62,-.40],a:[-.44,.30,-.36],l:[.1,1.50],c:{rx:-.24,bas:.02,tx:.20},s:[-.10,.14,.12,.20],v:1}],
  [1+T9.foule+.20,{b:[.40,.96,-.22],a:[-.56,.10,-.16],l:[.04,1.46],c:{rx:-.10,tx:.14,bas:-.01,ty:0},s:[-.06,.05,.06,-.04]}],[1+T9.foule+1.55,{}],[1+T9.foule+2.0,{b:[.52,.16,-.34],l:[.10,1.52],c:{rx:.02,tx:-.02}}],[1+T9.fin+.3,{}])
 const calme=p=>{const e=p.elan9;if(e){e.lx=p.x;e.lz=p.z;e.vx=e.vz=0}}
 style.geste=S=>{const p=S.p,u=S.u;if(p.elan9)p.elan9.t=9;calme(p);calme(S.q);const m=S.geste=A.outils.poser(p,film,u<0?0:1+u),main=p.gaucher?-1:1
  if(u<0){const w=etape(.25,1.15,S.t),x=.75*etape(F.T.lache+.20,F.T.lache+F.T.arrive+.20,S.t)**3,o=film[0],n=film[1];m.b=o.b.map((v,i)=>mix(v,n.b[i],x));m.a=o.a.map((v,i)=>mix(v,n.a[i],x));for(const k of ['rx','ry','rz','bas','tx','ty'])m[k]=mix(o.c[k]||0,n.c[k]||0,x)*w;m.w=w;p.point=o.l.map((v,i)=>mix(i?.44:-.337,mix(v,n.l[i],x),w));m.s=w>.4?o.s:null}
  if(p.gaucher){const a9=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-a9[0],a9[1],a9[2]];for(const k of ['ry','rz','ty'])m[k]*=-1;if(p.point)p.point[0]*=-1}
  const L=S.L36,k9=u<0||!L?0:u<T9.lache?1:u<T9.lache+.22?1-ease((u-T9.lache)/.22):u<T9.pied+.16?0:u<T9.sort+.10?ease(clamp((u-T9.pied-.16)/.24)):1-ease(clamp((u-T9.sort-.10)/.16))
  if(k9>0){const reprend=u>T9.lache+.3;p.body.updateWorldMatrix(true,false);m1.copy(p.body.matrixWorld).invert();const sur=l=>v4.copy(L.g).addScaledVector(L.D,l).applyMatrix4(m1).toArray(),arme=p.gaucher?'a':'b',autre=p.gaucher?'b':'a',l1=reprend?.30:0,l2=reprend?.66:mix(.62,.50,etape(T9.leve,T9.plante,u));const x=sur(l1);m[arme]=m[arme].map((v,i)=>mix(v,x[i],k9));if(!hasShield(p)&&armsLeft(p)>1){const y=sur(l2);m[autre]=m[autre].map((v,i)=>mix(v,y[i],k9))}
   if(p.point){const c=p.h,az=atan2(-(L.D.x*cos(c)-L.D.z*sin(c)),-(L.D.x*sin(c)+L.D.z*cos(c))),el=Math.asin(clamp(L.D.y,-1,1));p.point=[mix(p.point[0],el>1.3?0:az,k9),mix(p.point[1],el,k9)]}}
  p.pose=(A9,B9)=>{A9.lerp(v2.set(...m.a),m.w);B9.lerp(v3.set(...m.b),m.w)}}
 {const c0=fight.corps,K9=['px','py','pz','rx','ry','rz','tx','ty','tz'];fight.corps=(p,d)=>{const o=c0?.(p,d),S=F.S,m=p.mise9;if(!o||!m||p!==S?.p||S.style!==style)return o;const w=etape(.25,1.0,S.t);for(const k of K9)o[k]=mix(o[k]||0,m[k]||0,w);return o}}
 {const k0=keyPose;keyPose=p=>{const o=k0(p),S=F.S;if(!o||p!==S?.p||S.style!==style)return o;const w=1-etape(.25,1.0,S.t);o.pos.multiplyScalar(w);o.rot.set(o.rot.x*w,o.rot.y*w,o.rot.z*w);o.tour*=w;o.sweep*=w;return o}}
 {const an=animate;animate=function(p,d){an(p,d);const S=F.S;if(S&&S.style===style&&p===S.p){p.rig.position.z*=1-etape(.25,1.0,S.t);if(S.g36)p.sword.visible=false}}}
 style.contact=S=>{const q=S.q,p=S.p;q.h=S.h+PI;q.dir=S.h;q.root.rotation.y=q.h;q.root.updateMatrixWorld(true);libre(q,true);S.Qx=[q.x,q.z];S.Px=[p.x,p.z];S.B36=q.floor;S.corps36=corpsDe(q);S.hy36=clamp(v1.setFromMatrixPosition(q.body.matrixWorld).y,q.floor+.60,q.floor+.84)+MILIEU;{const x=q.x-S.x,z=q.z-S.z;S.Q=[x*S.av[0]+z*S.av[2],x*S.dr[0]+z*S.dr[2]]}
  const main=p.gaucher?-1:1,{v,d}=S.corps36;S.az36=-.10*main;const dist=(q.x-p.x)*S.av[0]+(q.z-p.z)*S.av[2];S.e36=clamp(LONG+v-dist-.42,0,1.2);S.tour36=S.cam;S.cote36=S.cam
  {const k=LONG-SORT-d-.24,h=S.h+PI;S.pl36=placer(q.x+sin(h)*k*-1*-1,q.z+cos(h)*k,h,q.floor)||[q.x-S.av[0]*k,q.z-S.av[2]*k]}
  const s0=hasShield(p)?-main:S.cam;for(const s of [s0,-s0]){let ok=true;for(const [l,c] of [[.5,3.2],[-.6,3.0],[1.6,2.0]]){const x=S.pl36[0]+S.av[0]*l+S.dr[0]*c*s,z=S.pl36[1]+S.av[2]*l+S.dr[2]*c*s;if(level(x,z)-q.floor>.5||hypot(x,z)>19.6)ok=false}if(ok){S.cam=s;break}}S.tour36=S.cam;S.cote36=S.cam
  S.C=[q.x,q.floor+1,q.z];coupCote.mines?.(q);percer(q,S.corps36);lancer36(S);etat(S,0)
  S.mimes29=[[0,'serre31',0,.05,0,.12,1],[T9.voit-.08,'quoi31',0,.10,.04,.22,.2],[T9.voit+.38,'peur31',.05,-.06,0,.22,.9],[T9.leve,'peur31',0,.05,.05,.24,1],[T9.plante+.02,'serre31',0,0,0,.30,1],[T9.plante+.34,'sonne31',.1,.0,.08,.34,.2],[T9.g1-.06,'peur31',0,.10,0,.22,1],[T9.g1+.22,'ouf31',0,0,.05,.26,0],[T9.g2,'peur31',.1,.05,0,.22,1],[T9.g3,'peur31',0,.15,0,.24,1],[T9.sol,'serre31',0,0,0,.34,.8],[T9.sol+.32,'sonne31',0,.05,.08,.40,.1],[T9.main-.06,'ouf31',.04,.06,0,.30,.3],[T9.tombe,'sonne31',0,0,.05,.40,0],[T9.tire1,'serre31',0,0,0,.30,.9],[T9.tire1+.26,'quoi31',.05,.05,0,.24,.2],[T9.tire2,'serre31',0,0,0,.30,1],[T9.tire2+.28,'peur31',.05,.05,0,.24,.6],[T9.sort,'serre31',0,0,0,.30,1],[T9.sort+.34,'ouf31',.02,.04,0,.36,0],[T9.foule+1.5,'mort31',0,.05,.03,.50,0]];S.cils29=[[.02,.16],[T9.plante+.02,.14],[T9.sol+.02,.22],[T9.main+.28,.09],[T9.tire1+.2,.10],[T9.sort+.5,.12]]}
 style.avant=(S,ds)=>{const q=S.q,p=S.p,u=S.u;if(u<0)return;const L=etat(S,u),main=p.gaucher?-1:1,ca=cos(S.az36),sa=sin(S.az36),fx=S.av[0]*ca+S.dr[0]*sa,fz=S.av[2]*ca+S.dr[2]*sa,X=L.X
  {const r=hypot(L.C.x,L.C.z),k=r>19.1?19.1/r:1;q.x=L.C.x*k;q.z=L.C.z*k;q.h=S.h+PI;q.dir=S.h;q.floor=level(q.x,q.z)}
  const k1=ease(clamp(u/.50)),k2=ease(clamp((u-T9.leve)/(T9.plante-.25-T9.leve))),k3=ease(clamp((u-T9.lache)/.46)),k4=ease(clamp((u-T9.pied+.42)/.62)),k5=ease(clamp((u-T9.sort)/.22)),av9=mix(.58,.74,k2),co=mix(.30,.10,k2)*main,gx=L.g.x,gz=L.g.z
  let x=mix(S.Px[0],gx-fx*av9-X.x*co,k1),z=mix(S.Px[1],gz-fz*av9-X.z*co,k1),h=S.h;const [px,pz]=S.pl36;x=mix(x,px-fx*1.72,k3);z=mix(z,pz-fz*1.72,k3);const s=-S.cam,bx=px+X.x*.74*s-fx*.18,bz=pz+X.z*.74*s-fz*.18;x=mix(x,bx+X.x*s*.34*k5,k4);z=mix(z,bz+X.z*s*.34*k5,k4)
  if(k4>0)h+=angleDiff(atan2(-(px-bx),-(pz-bz)),S.h)*k4;const k6=ease(clamp((u-T9.foule+.02)/.10));if(k6>0)h+=angleDiff(atan2(-(fx*1.0+X.x*S.cam*.55),-(fz*1.0+X.z*S.cam*.55)),h)*k6
  const r=hypot(x,z),k=r>19.1?19.1/r:1;p.x=x*k;p.z=z*k;p.h=h;p.dir=h;p.floor=level(p.x,p.z)}
 const jeter9=(x,y,z,vx,vy,vz,s,l,c,o)=>F.poudre?.jette(4,x,y,z,vx,vy,vz,s,l,c,o),vif=typeof sangvif==='object'?sangvif:null
 const gicler=(P,D,n,f,ouvre=.5)=>{if(!vif?.on||!gore)return;for(let i=0;i<n;i++){const a=.4+.8*Math.random();vif.jeter([P.x+(Math.random()-.5)*.06,P.y+(Math.random()-.5)*.06,P.z+(Math.random()-.5)*.06],[D.x*f*a+(Math.random()-.5)*ouvre*f,D.y*f*a+(Math.random()-.3)*ouvre*f,D.z*f*a+(Math.random()-.5)*ouvre*f],.007+.013*Math.random()**2)}}
 const bord=(S,s)=>v3.copy(S.L36.C).addScaledVector(S.L36.D,s>0?S.corps36.d:-S.corps36.v)
 const rond=(x,y,z,n,v,s,c=0xe3e6ee)=>{for(let i=0;i<n;i++){const h=i/n*tau+Math.random()*.2,w=v*(.7+.6*Math.random());jeter9(x+sin(h)*.12,y+.05,z+cos(h)*.12,sin(h)*w,.15+.8*Math.random(),cos(h)*w,s*(.7+.6*Math.random()),.8+.7*Math.random(),c,{w:.42,p:.25})}}
 const OZ=1.5,flaque=(trait,coulee,v)=>{const g=ease(clamp(v/1.3)),r=mix(.03,.42,g);trait(-.10,OZ-.05,.12,OZ+.05,r,r*.9,.07);for(const [x,z,a,L,co,w0,w1,rb,re] of [[.20,.05,-.4,.62,.5,.10,.038,.060,.05],[-.22,.0,3.5,.66,-.5,.10,.038,.060,.10],[.10,-.20,-1.1,.55,.4,.09,.034,.056,.16],[-.12,.22,2.2,.52,.4,.09,.034,.054,.20],[.24,.16,.55,.58,-.4,.10,.036,.058,.26],[-.16,-.18,-2.2,.46,-.4,.08,.032,.052,.32]]){const u=1-Math.pow(1-clamp((v-.2-re)/1.2),3);if(u>0)coulee(x,z+OZ,a,L,co,w0,w1,rb,u)}}
 const YEUX=[[0,.0,.1,.5,1],[T9.voit,0,-.9,.0,-.9],[T9.voit+.36,0,.1,.0,.1],[T9.leve,0,-.3,.0,-.3],[T9.plante,.3,-.6,-.2,-.6],[T9.g1,0,-.8,0,-.8],[T9.sol,0,0,.6,.3],[T9.main-.05,.1,.1,.1,.1],[T9.tombe,0,-.2,.4,.2],[T9.tire1,.3,.6,.3,.6],[T9.foule,0,.1,0,.1],[T9.fin,0,0,0,0]]
 const marquer=S=>{if(typeof cratere29==='object'&&S.pl36&&!S.marque36){S.marque36=cratere29.poser(S.pl36[0],S.B36,S.pl36[1],S.h,.46);fatal.onde29?.(S,S.pl36[0],S.pl36[1],.8,{fentes:2.4,balaie:2.6})}}
 style.pas=(S,d,ds)=>{const u=S.u,q=S.q,p=S.p;coucher(S);if(u<0)return;const L=S.L36,o=q.trou36
  {let i=0;while(i<YEUX.length-2&&u>YEUX[i+1][0])i++;const a=YEUX[i],b=YEUX[i+1],k=ease(clamp((u-a[0])/(b[0]-a[0])*1.6));q.regard18=[1,2,3,4].map(j=>mix(a[j],b[j],k)).concat(0)}
  if(S.g36)dresser(S);if(o){o.L[0].visible=u>.03;o.L[1].visible=u>.44}
  if(u>=.02)S.uneFois('entre',()=>{gicler(bord(S,-1),v2.copy(L.D).negate(),16,2.4,.7);S.vol36=[]
   if(hasShield(q)){q.ecu=false;signal('shield',{p:q,h:q.h+PI});const o=heap.findLast(x=>x.owner===q&&x.quoi==='ecu');if(o)S.vol36.push([o,4.2,-2.6,1.3,4])}
   if(q.armed&&q.weapon!=='hands'){const o=fight.unhand(q,S.h,.5)?.flying;if(o)S.vol36.push([o,.2,-.7,-2.0,1.5])}
   {const o=F.envoler?.(S,{vers:[0,0],haut:.2});if(o)S.vol36.push([o,1.2,-2.7,2.6,5])}
   for(const [o,l,c,y,w] of S.vol36){o.v.set(S.av[0]*l+S.dr[0]*S.cam*c,y,S.av[2]*l+S.dr[2]*S.cam*c);o.w?.set(-S.dr[0]*w,.6,-S.dr[2]*w)}})
  if(S.vol36&&u<.50)for(const [o,l,c,y,w] of S.vol36){const k=d*.85;o.g.position.x+=o.v.x*k;o.g.position.y=max(o.g.position.y+y*k,S.B36+.12);o.g.position.z+=o.v.z*k;o.g.quaternion.premultiply(q1.setFromAxisAngle(v1.set(-S.dr[0],.2,-S.dr[2]).normalize(),k*w))}
  if(u>=.47)S.uneFois('sort',()=>{gicler(bord(S,1),L.D,40,4.2,.55);p.filSang=.75;secousse?.(.45);clameur?.(.8)})
  if(u>T9.traverse&&u<T9.sol&&vif?.on&&gore){S.gou36=(S.gou36||0)+d*(u<T9.leve?14:26);while(S.gou36>1){S.gou36-=1;bord(S,Math.random()<.5?1:-1);vif.jeter([v3.x+(Math.random()-.5)*.1,v3.y-.04,v3.z+(Math.random()-.5)*.1],[(Math.random()-.5)*.4,-.2-.5*Math.random(),(Math.random()-.5)*.4],.007+.009*Math.random())}}
  if(u>=T9.plante)S.uneFois('plante',()=>{const [x,z]=S.pl36,y=S.B36;secousse?.(.9);rond(x,y,z,44,3.0,.30);rond(x,y,z,22,1.2,.34,0xcfc3b0);marquer(S);signal('fatal',{acte:'sol',p,q});tribunes.chutBut=0;clameur?.(1.4);cheer(1)})
  if(u>=T9.sol-.27)S.uneFois('net',()=>{const [x,z]=S.pl36,P=(l,c)=>[x+S.av[0]*l+S.dr[0]*S.cam*c,z+S.av[2]*l+S.dr[2]*S.cam*c];F.degager?.([[...P(3.1,.8),...P(1.0,0)],[...P(2.2,2.1),...P(.7,.3)],[...P(3.2,1.3),...P(1.0,.1)]])})
  for(const [t9,k] of [[T9.g1,.4],[T9.g2,.5]])if(u>=t9)S.uneFois('g'+t9,()=>gicler(bord(S,-1),v2.set(0,-1,0),9,1.2,.6))
  if(u>=T9.sol)S.uneFois('sol',()=>{const [x,z]=S.pl36,y=S.B36;secousse?.(.7);rond(x,y,z,40,2.6,.34);gicler(v3.set(x,y+.12,z),v2.set(0,1,0),26,1.7,1.3);if(vif?.on&&gore){const h=q.h+PI,s=sin(h),c=cos(h);m1.makeRotationY(h).setPosition(x-s*OZ,y,z-c*OZ);vif.commencer(m1,{});vif.neuf=true}})
  if(vif?.on&&gore&&u>=T9.sol+.12)vif.verser(flaque,u-T9.sol-.12)
  if(u>=T9.sort)S.uneFois('sortie',()=>{const [x,z]=S.pl36;gicler(v3.set(x,S.B36+S.corps36.v*2,z),v2.set(0,1,0),44,3.4,.45);secousse?.(.35)})
  if(u>=T9.foule)S.uneFois('foule',()=>{ranger36(S);tribunes.chutBut=0;cheer(2);clameur?.(1.8)})
  if(u>T9.voit&&u<T9.leve)tribunes.chutBut=max(tribunes.chutBut||0,.8);if(vif?.on)vif.avancer(ds);if(S.marque36)cratere29.avancer(d)}
 const debout=()=>clamp((1.05-camera.aspect)/.4)
 style.vue=(S,O)=>{const {la,courbe,autour,sortir}=O,t9=S.t,u=S.u,P9=F.T,g=S.cam||1,B=S.sol,P1=debout()
  if(u<0){const M9=(A9,B9)=>A9.map((v,i)=>mix(v,B9[i],P1)),[l,c0,y]=la(S,S.p,1),[m,e,h]=la(S,S.q,1),K=[[.42,...autour(2.42,3.0,.92,.12),.50,.05,1.45,54,.0,0],[P9.moi-.42,...autour(1.90,2.8,.40,.12),.42,.05,1.30,52,.05,0],
    [P9.moi-.40,l+1.34,c0+g*1.50,y+.02,l+.24,c0+g*.24,y-.10,43,.08*g,1],[P9.moi+.50,l+1.14,c0+g*1.20,y+.10,l+.02,c0+g*.02,y-.08,34,.03*g,1],[P9.moi+.52,m-1.26,e+g*1.50,h-.06,m-.02,e,h-.02,31,.03*g,1],[P9.lui+.44,m-1.10,e+g*1.32,h+.02,m-.02,e,h-.02,28.5,.02*g,1],
    M9([P9.lui+.46,m+.04,e+g*1.22,B+1.44,l+.60,c0+.04,B+1.14,54,-.03*g,0],[P9.lui+.46,m-.78,e+g*.56,B+.92,l+.10,c0+.10,B+1.16,52,-.03*g,0]),M9([P9.lache+.62,m+.08,e+g*1.10,B+1.36,l+.95,c0,B+1.08,50,-.02*g,0],[P9.lache+.62,m-.66,e+g*.50,B+.95,l+.20,c0+.10,B+1.16,46,-.02*g,0]),M9([P9.lache+1.10,m+.08,e+g*1.05,B+1.34,l+1.15,c0,B+1.04,48,-.02*g,0],[P9.lache+1.10,m-.64,e+g*.48,B+.96,l+.20,c0+.10,B+1.16,45,-.02*g,0])]
   S.vue0=courbe(K,t9);return sortir(S.vue0,{serre:1,k:etape(0,.62,t9),de:t9<.7,net:t9>P9.moi-.41&&t9<P9.lui+.40?(w9=>({x:w9.x,z:w9.z,y:S.sol,r:1.6}))(t9<P9.moi+.51?S.p:S.q):null},1)}
  const L=S.L36||etat(S,u),en=(x,z)=>{const X=x-S.x,Z9=z-S.z;return [X*S.av[0]+Z9*S.av[2],X*S.dr[0]+Z9*S.dr[2]]},[cl,cc]=en(L.C.x,L.C.z),cy=L.C.y,[pl,pc]=en(...S.pl36),G9=S.B36,o=(t,a,b,f,r=0)=>[t,...a,...b,f,r,0],F1=v=>v+v*.20*P1,z9=1+.34*P1
  if(u<T9.voit-.04){const k=ease(clamp(u/(T9.voit-.06))),w=mix(-.72,.92,k),r=mix(1.95,2.15,k)*z9;return sortir([cl+sin(w)*r,cc+g*cos(w)*r,mix(1.24,1.52,k)+G9,cl+mix(-.22,.22,k),cc,cy+mix(.27,.22,k),F1(mix(47,50,k)),mix(-.03,.04,k)*g,0],{serre:.7,dessus:1,biais:0},1,true)}
  if(u<T9.leve-.02)return sortir(courbe([o(T9.voit-.04,[cl-1.36*z9,cc-g*1.04*z9,cy+.34],[cl-.10,cc,cy+.33],F1(50),-.02*g),o(T9.leve-.02,[cl-1.22*z9,cc-g*.88*z9,cy+.28],[cl-.08,cc,cy+.40],F1(46),0)],u),{serre:.4,dessus:1,biais:0},1,true)
  if(u<T9.lache){const k=ease(clamp((u-T9.leve)/(T9.plante-T9.leve))),w=mix(1.42,.26,k),r=mix(3.1,3.5,k)*z9;const [pw]=en(S.p.x,S.p.z);return sortir([pl+cos(w)*r,pc+g*sin(w)*r,G9+mix(.46,.34,k),mix((cl+pw)/2+.10,pl-.05,k),pc,G9+mix(1.12,1.42,k)+.06*clamp((u-T9.plante)*2),F1(mix(54,53,k)),mix(.04,-.02,k)*g,0],{serre:.4,dessus:1,biais:0},1,true)}
  if(u<T9.sol-.26){const k=clamp((u-T9.lache)/(T9.sol-.26-T9.lache)),w=mix(.30,-.10,ease(k)),r=mix(2.75,2.55,k)*z9;return sortir([pl+cos(w)*r,pc+g*sin(w)*r,G9+max(cy-G9-.75,.42),pl,pc,cy-.02,F1(mix(48,50,k)),.02*g,0],{serre:.4,dessus:1,biais:0},1,true)}
  if(u<T9.pied+.16)return sortir(courbe([o(T9.sol-.26,[pl+3.05*z9,pc+g*.75,G9+.56],[pl+.30,pc,G9+.78],F1(47),0),o(T9.sol+.25,[pl+2.80*z9,pc+g*.62,G9+.46],[pl+.40,pc,G9+.74],F1(44),0),o(T9.pied+.16,[pl+2.60*z9,pc+g*.50,G9+.44],[pl+.45,pc,G9+.72],F1(42),0)],u),{serre:.4,dessus:1,biais:0},1,true)
  if(u<T9.foule-.02)return sortir(courbe([o(T9.pied+.18,[pl+2.15*z9,pc+g*2.05*z9,G9+.62],[pl+.18,pc-g*.12,G9+.92],F1(48),.02*g),o(T9.sort-.05,[pl+1.95*z9,pc+g*1.85*z9,G9+.58],[pl+.16,pc-g*.14,G9+.94],F1(46),0),o(T9.foule-.02,[pl+2.05*z9,pc+g*1.95*z9,G9+.62],[pl+.10,pc-g*.20,G9+1.10],F1(52),-.02*g)],u),{serre:.4,dessus:1,biais:0},1,true)
  return sortir(courbe([o(T9.foule,[pl+2.75*z9,pc+g*1.05*z9,G9+.46],[pl+.10,pc-g*.30,G9+1.08],F1(49),.02*g),o(T9.fin,[pl+3.10*z9,pc+g*1.20*z9,G9+.56],[pl+.10,pc-g*.28,G9+1.10],F1(48),0)],u),{serre:.4,dessus:1,biais:0},1,true)}
 F.styles.unshift(style)
 {const B=typeof bande18==='object'?bande18:null;if(B){B.fiches.lance=[style.coup,14.9,1.24];const v0=B.aVenir,porte9=p=>p?.armed&&p.weapon==='spear';B.aVenir=()=>{const L=v0();if(Z.on&&gore&&F.on&&bot&&fatal.libre()&&!roam?.active&&(porte9(a)||porte9(b))&&!L.includes('lance'))L.push('lance');return L}}}
 style.fin=S=>{const q=S.q;q.regard18=null;tribunes.chutBut=0;ranger36(S);if(S.u>=0&&S.pl36&&S.L36&&S.u<T9.fin-.2){marquer(S);if(q.trou36)for(const g of q.trou36.L)g.visible=true;etat(S,T9.foule+1);const L=S.L36;q.x=L.C.x;q.z=L.C.z;q.floor=level(q.x,q.z);const m=q.agonie?.mou36;if(m){const v=x=>[x.x,x.y,x.z];m.L={C:[0,L.C.y-q.floor,0],D:v(L.D),Y:v(L.Y),g:[L.g.x-q.x,L.g.y-q.floor,L.g.z-q.z],s:L.s};m.u=T9.foule+1;m.pose=m.choc=m.sorti=1;m.cote=S.cote36}}}
 {const c0=contacts;contacts=(...r)=>{if(F.S?.style!==style)return c0(...r);for(const p of fighters)terrain(p)}}
}
//@@ onde-choc.js
'use strict'
const ondeChoc={on:true,actif:false,reste:0,L:[]}
if(!R.software&&typeof fatal==='object'&&fatal.styles&&typeof orages==='object'&&orages.outils13?.rafale&&typeof piste==='object'&&piste?.sol){
 const Z=ondeChoc,F=fatal,{PREMUL,voile,naitre,cacher,uT,rafale}=orages.outils13,poudre=orages.poudre,v1=V(),NA=144,NV=12,NS=17,BORD=20.3,CORNICHE=2.52
 const u=Z.u={uVoile:voile,uT,uJourC:poudre.u.uJourC,uOmbreC:poudre.u.uOmbreC,uSoleil:ciel.commun.uSoleil,uO:{value:new T.Vector4(0,0,0,0)},uF:{value:new T.Vector4(.4,1,0,0)},uTeinte:{value:V(.88,.92,1)}}
 let anneau=null,sols=null
 naitre(()=>{
  const g=new T.BufferGeometry(),P=new Float32Array((NA+1)*NS*3),I=[];let n=0;for(let i=0;i<=NA;i++)for(let j=0;j<NS;j++){P[n++]=i/NA*tau;P[n++]=j<NV?j/(NV-1)*2-1:2+(j-NV)/(NS-NV-1);P[n++]=0}
  for(let i=0;i<NA;i++)for(let j=0;j<NS-1;j++){if(j===NV-1)continue;const a=i*NS+j,b=a+NS;I.push(a,b,a+1,b,b+1,a+1)}g.setAttribute('position',new T.BufferAttribute(P,3));g.setIndex(I);sols=g.attributes.position;sols.setUsage(T.DynamicDrawUsage)
  anneau=Z.anneau=cacher(new T.Mesh(g,new T.ShaderMaterial({...PREMUL,side:T.DoubleSide,uniforms:u,vertexShader:`uniform vec4 uO,uF;varying vec3 vN,vP;varying float vH,vS;
   float al9(float a){return .46*sin(a*5.+uF.w*1.7)+.30*sin(a*11.-uF.w*2.3+1.7)+.24*sin(a*23.+uF.w*3.9+4.1)+.16*sin(a*47.-uF.w*5.1);}
   float pr9(float s){float t=smoothstep(-1.,.45,s);return smoothstep(1.,.45,s)*t*t;}
   void main(){float a=position.x,s=position.y,g=al9(a),W=uF.y*(1.+.22*g),H=uF.x*(1.+.42*g);vec3 e=vec3(sin(a),0.,cos(a));vS=s;
    if(s>1.5){float v=s-2.,r=max(.04,uO.z+.30*W-.55*W*v*v+.16*g*min(1.,uO.z*.4));vP=vec3(uO.x,position.z+.02+v*H*2.7,uO.y)+e*r;vN=normalize(e+vec3(0.,.55,0.));vH=1.-v;}
    else{float r=max(.04,uO.z+s*W+.16*g*min(1.,uO.z*.4)),h=pr9(s),k=(pr9(s+.05)-h)*H/(.05*W);vN=normalize(vec3(-k*e.x,1.,-k*e.z));vP=vec3(uO.x,position.z+.012+h*H,uO.y)+e*r;vH=h;}
    gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
   fragmentShader:`uniform sampler2D uVoile;uniform vec4 uO,uF;uniform vec3 uJourC,uOmbreC,uSoleil,uTeinte;varying vec3 vN,vP;varying float vH,vS;
   void main(){float bord=smoothstep(20.65,19.9,length(vP.xz));if(bord<=0.)discard;vec2 q=vP.xz-uO.xy,e=q/max(.05,length(q));float a,w,x,y;
    if(vS>1.5){float v=vS-2.,b=atan(q.x,q.y)*max(1.2,uO.z);vec2 l=vec2(b*.21+uF.w*.12,v*.46-uF.w*.80);w=texture2D(uVoile,l).r;x=texture2D(uVoile,l*2.3+.37).r;y=texture2D(uVoile,l*5.3+.11).g;
      a=smoothstep(.10,.80,(1.-v)*(.22+1.15*w)+.30*(x-.5)+.18*(y-.5)-.30*v)*smoothstep(0.,.10,v)*.80*uF.z*uO.w*smoothstep(1.1,3.2,uO.z);}
    else{vec2 l=vP.xz*.40-e*uF.w*.55;w=texture2D(uVoile,l).r;x=texture2D(uVoile,l*2.7+.3-e*uF.w*.4).r;y=texture2D(uVoile,l*6.7+.7-e*uF.w*.9).g;a=smoothstep(.02,.62,vH*(.34+1.30*w)-.46*(1.-x)-.26*(1.-y)+.10)*uF.z;}
    vec3 Z9=cameraPosition-vP;float z9=length(Z9);a*=bord*smoothstep(.7,vS>1.5?4.2:2.2,z9)*mix(smoothstep(.05,.66,abs(dot(normalize(vN),Z9/z9))),1.,smoothstep(4.,11.,z9));if(a<.006)discard; // tout près de l'œil, elle s'efface : une vague que l'on traverse n'est pas une vitre. Et là où on la voit par la tranche, elle fond : de la poussière n'a pas d'arête
    vec3 N=normalize(vN+vec3(e.x,0.,e.y)*(x-.5)*1.7+vec3(-e.y,0.,e.x)*(w-.5)*1.9+vec3(0.,1.,0.)*(y-.5)*.9);float j=clamp(.34+.72*dot(N,uSoleil)+(x-.5)*.8+(y-.5)*.35,0.,1.15);vec3 o=uTeinte*(uOmbreC*(1.-.50*j)+uJourC*j);
    gl_FragColor=vec4(linearToOutputTexel(vec4(max(o,0.),1.)).rgb*a,a);}`})));anneau.renderOrder=4;anneau.name='onde29'})
 const C=airs.uChoc29.value,D=airs.uChocB29.value,neige=()=>typeof neige12==='object'&&neige12.etat.x>.12
 const angle9=()=>Math.random()*tau
 const vu=(x,y,z)=>{v1.set(x,y,z).project(camera);return v1.z<1&&abs(v1.x)<1.35&&abs(v1.y)<1.5}
 const blanc=[0xdfe4ee,0xd5dbe7,0xe8ecf3],terre=[0xcdb18a,0xbfa27c,0xd8c19c],gris=[0xc9b79c,0xa8988a]
 F.onde29=(S,x,z,f=1,o={})=>{if(!Z.on)return null;if(Z.L[0]?.f>f*1.4&&Z.L[0].r<18)return Z.L[0]
  const y=level(x,z),fentes=o.fentes??(f>=.6?2.2+4.6*clamp(f-.5):0),balaie=o.balaie??2.0+4.4*clamp(f-.3),avant=C.w>.5&&hypot(C.x-x,C.y-z)<1.2?Z.fait:0
  if(fentes||balaie||!(C.w>.5))C.set(x,z,max(.05,avant),fentes||balaie?1:0);if(fentes||balaie)D.set(max(fentes,avant&&D.x||0),max(balaie,avant&&D.y||0),avant?D.z:Math.random(),f);Z.actif=true;Z.reste=16;Z.fait=max(avant,balaie*1.3)
  const portee=o.portee??99,w={x,y,z,f,portee,t:0,r:0,avant,dit:0,vus:new Set(),mur:portee<18,foule:o.foule===false||portee<18,nu:!!o.nu};Z.L=[w]
  u.uTeinte.value.set(...(neige()?[1.22,1.28,1.40]:[1.12,.90,.66]));if(anneau)anneau.visible=!o.nu
  const K=neige()?blanc:terre;if(o.gerbe!==false)for(let i=0;i<26*f;i++){const h=angle9(),d=.28+.40*Math.random(),v=.35+1.0*Math.random(),k=(3.2+4.6*Math.random())*Math.sqrt(f);poudre.jette(4,x+sin(h)*d,y+.05,z+cos(h)*d,sin(h)*v,k,cos(h)*v,.16+.26*Math.random(),.9+.8*Math.random(),i%4?K[i%3]:gris[i%2],{w:.55,p:-.9})}
  return w}
 const rayon=t9=>12.4*t9+5.0*(1-Math.exp(-t9*3.8))
 const pas=(w,d)=>{
  w.t+=d;const r0=w.r,r=w.r=rayon(w.t),f=w.f,K=neige()?blanc:terre,vif=clamp(1-r/23);if(C.w>0)C.z=max(C.z,min(r,60))
  if(anneau){const a=clamp(r/.7)*clamp((w.portee-r)/(.35*w.portee))*clamp((BORD+hypot(w.x,w.z)+.6-r)/3.2);anneau.visible=a>0&&!w.nu;if(a>0){u.uO.value.set(w.x,w.z,r,w.portee<18?0:1);
   u.uF.value.set((.10+.46*Math.exp(-r/7.5))*mix(.6,1,clamp(f)),.62+.060*r,a*mix(.55,1,clamp(f)),w.t);for(let i=0;i<=NA;i++){const h=i/NA*tau,y=level(w.x+sin(h)*r,w.z+cos(h)*r);for(let j=0;j<NS;j++)sols.array[(i*NS+j)*3+2]=y}sols.needsUpdate=true}}
  if(r<min(BORD+hypot(w.x,w.z),w.portee))for(let q=floor(r/.62);q>w.dit;w.dit++){const R9=(w.dit+1)*.62,n=min(90,18+R9*8)*Math.sqrt(f);for(let i=0;i<n;i++){const h=angle9(),R1=R9+.35*(Math.random()-.5),X=w.x+sin(h)*R1,Z9=w.z+cos(h)*R1;if(hypot(X,Z9)>BORD||!vu(X,w.y+.2,Z9))continue;const v=(4.2+3*Math.random())*vif;poudre.jette(4,X,level(X,Z9)+.08,Z9,sin(h)*v,.5+1.7*Math.random()*vif*f,cos(h)*v,.20+.32*Math.random()+.014*R9,.55+.85*Math.random(),K[i%3],{w:.58,p:.34,ton:1.25})}}
  if(r<w.portee)for(const o of heap){if(w.vus.has(o)||!o.rest||o.life<.5)continue;const P=o.g.position,dx=P.x-w.x,dz=P.z-w.z,l=hypot(dx,dz);if(l>r)continue;w.vus.add(o);const k=f*Math.exp(-l/9)*mix(.3,1,clamp((hypot(P.x-camera.position.x,P.z-camera.position.z)-1.8)/2.4)),s=l>.05?1/l:0;if(k<.12)continue;o.v.set(dx*s*1.7*k,.9+1.9*k,dz*s*1.7*k);
   o.w?.set(dz*s*7*k,(Math.random()-.5)*6*k,-dx*s*7*k);o.rest=o.down=false;o.bounce=1}
  if(r<w.portee)for(const o of barrels){if(o.state!=='ground'||w.vus.has(o))continue;const l=hypot(o.x-w.x,o.z-w.z);if(l>r)continue;w.vus.add(o);const k=f*mix(.35,1,Math.exp(-l/8));o.bond29={t:0,v:1.15+1.7*k,k,h:atan2(o.x-w.x,o.z-w.z)}}
  if(w.portee>18)rafale.value.set(w.x,w.z,r,1.5*f*Math.exp(-w.t*1.1))
  if(!w.foule&&r>11){w.foule=true;if(typeof cohue==='object'&&cohue.saut)Object.assign(cohue.saut,{t,f:min(1.7,.5+1.1*f),h:atan2(w.x-camera.position.x,w.z-camera.position.z),k:0,pres:f>.8?1:0})}
  if(!w.mur&&r>BORD-.8-hypot(w.x,w.z)*.92){w.mur=true;for(let i=0;i<150;i++){const h=angle9(),haut=i%5>1,R1=haut?20.62:20.2,X=R1*sin(h),Z9=R1*cos(h),y=haut?CORNICHE:.15;if(!vu(X,y,Z9))continue;const e=.4+.6*Math.random();if(haut)poudre.jette(4,X,y,Z9,-sin(h)*.5*e,.10,-cos(h)*.5*e,.14+.24*Math.random(),1.3+1.1*Math.random(),K[i%3],{w:.5*min(1,f),p:-1.15-.5*Math.random(),dans:.02+.5*Math.random()*Math.random()});else poudre.jette(4,X,y,Z9,-sin(h)*.8*e,1.5+2.2*e,-cos(h)*.8*e,.34+.30*Math.random(),1.0+.7*Math.random(),K[i%3],{w:.42*min(1,f),p:.10})}}}
 {const b0=barrelTick;barrelTick=function(d){b0(d);if(!Z.actif)return;for(const o of barrels){const q=o.bond29;if(!q)continue;if(o.state!=='ground'){o.bond29=null;o.penche=0;continue}q.t+=d;const T1=2*q.v/9.8,T2=T1*.42;let y=0;if(q.t<T1)y=q.v*q.t-4.9*q.t*q.t;else if(q.t<T1+T2){const s=q.t-T1;y=q.v*.42*s-4.9*s*s}const a=.20*q.k*Math.exp(-q.t*2.6)*sin(q.t*15);o.y+=max(0,y)+.36*abs(sin(a));o.rot=a*cos(q.h);o.penche=-a*sin(q.h);if(q.t>1.9){o.bond29=null;o.penche=0}}}}
 F.onde29.avancer=(S,d)=>{for(const w of Z.L)pas(w,min(d,.05));Z.L=Z.L.filter(w=>w.t<2.6);if(!Z.L.length){if(anneau)anneau.visible=false;rafale.value.w=0}}
 F.onde29.cacher=()=>{Z.L=[];Z.actif=false;Z.fait=0;C.w=0;if(anneau)anneau.visible=false;rafale.value.w=0;for(const o of barrels){o.bond29=null;o.penche=0}}
 listeners.push((name,e)=>{if(name==='round'||name==='town')F.onde29.cacher();if(name==='tick'&&Z.actif&&!F.S){F.onde29.avancer(null,e.d);Z.reste-=e.d;if(Z.reste<2.2)C.w=clamp(Z.reste/2.2);if(Z.reste<=0)F.onde29.cacher()}})
}
//@@ effroi.js
'use strict'
const effroi={on:true,H:[],P:[],w:null,max:[54,34],vol:22}
if(!R.software&&typeof ondeChoc==='object'&&typeof cohue==='object'&&typeof fatal==='object'){
 const E=effroi,F=fatal,BORD=20.3,CORNICHE=2.52,v1=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),m1=new T.Matrix4(),e1=new T.Euler(0,0,0,'YXZ'),c1=new T.Color(),un=V(1,1,1),zero=new T.Matrix4().makeScale(0,0,0)
 const vu=(x,y,z,k=1.25)=>{v1.set(x,y,z).project(camera);return v1.z<1&&abs(v1.x)<k&&abs(v1.y)<1.4},alea=(a,b)=>a+(b-a)*Math.random(),sobre=()=>1-.33*(typeof pace==='object'&&pace.leger||0)
 let M=null,feutres=null,pailles=null,volee=null,A9=null
 const tour=(L,n=13)=>{const P=[],C=[],I=[];for(let i=0;i<L.length;i++)for(let j=0;j<=n;j++){const a=j/n*tau,[r,y,t,ov=0]=L[i],o=1+ov*cos(a*2);P.push(r*o*sin(a),y+ov*.16*cos(a*2),r*cos(a)/o);C.push(t,t,t);if(i&&j<n){const k=(i-1)*(n+1)+j,q=k+n+1;I.push(k,q,k+1,k+1,q,q+1)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();return g}
 E.batir=()=>{if(M)return;M=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide})
  const poser=(g,n)=>{const o=new T.InstancedMesh(g,M,n);o.instanceColor=new T.InstancedBufferAttribute(new Float32Array(n*3).fill(1),3);o.frustumCulled=false;o.castShadow=false;o.receiveShadow=false;o.visible=false;o.count=0;o.name='chapeaux29';world.add(o);return o}
  feutres=poser(tour([[.001,.235,1],[.10,.232,1.02],[.175,.200,1],[.205,.130,.94],[.214,.070,.90],[.217,.068,.38],[.219,.022,.38],[.222,.020,.92,.02],[.300,.004,1,.07],[.350,.022,1.04,.10],[.348,.014,.66,.10],[.222,-.004,.55,.02]]),E.max[0])
  pailles=poser(tour([[.001,.190,1],[.090,.190,1.05],[.165,.180,1],[.186,.150,.92],[.200,.060,.86],[.203,.058,.45],[.206,.022,.45],[.210,.016,.95],[.330,-.012,1.06],[.450,-.004,1],[.448,-.012,.70],[.210,-.010,.6]],15),E.max[1])
  if(typeof formePigeon==='function'){const n=E.vol,g=formePigeon();A9={};for(const k of ['vol','geste9','pas9']){const b=A9[k]=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);g.setAttribute(k,b)}volee=new T.InstancedMesh(g,matierePigeon(),n);volee.frustumCulled=false;volee.castShadow=false;volee.visible=false;volee.count=0;volee.name='volee29';world.add(volee)
   if(typeof layered!=='undefined'&&layered&&typeof etaler==='function'&&typeof degrossir14==='function')etaler((function*(){const A=g.attributes,[I]=yield* degrossir14(g,[[60,.0042]],{formes:[A.replie.array],traits:[[A.pl.array,4,[.012,.012,1,.02]],[A.aile.array,1,[1]]]});g.setIndex(new T.BufferAttribute(I,1))})(),'pigeons-arene')}}
 coulisses.file.push(()=>E.batir())
 E.lancer=w=>{if(!E.on||!M||w.portee<18)return;E.ranger();E.w=w;const L=[];for(const s of cohue.gens){if(!s||s.metier===11||Math.random()>(.34+.12*w.f)*sobre())continue;L.push([hypot(s.x-w.x,s.z-w.z),s])}L.sort((p,q)=>p[0]-q[0]);E.file=L;E.i=0;E.envol=E.pres=0}
 const partir=(s,f)=>{const paille=Math.random()<.4,k=paille?1:0,n=E.H.filter(h=>h.k===k).length;if(n>=E.max[k])return;const dx=s.x-E.w.x,dz=s.z-E.w.z,l=hypot(dx,dz)||1,dedans=Math.random()<.42,o=dedans?-alea(1.1,3.2):alea(.4,1.7),t9=alea(-1.3,1.3)
  c1.setHex(paille?[0xe6c374,0xd9b262,0xf0d594][n%3]:s.coiffe||0x9c4a3c);const S=paille?pailles:feutres;S.setColorAt(n,c1);S.instanceColor.needsUpdate=true
  const y=s.y+(.62+.36)*(s.taille||1);E.H.push({k,i:n,x:s.x,y,z:s.z,u:dx/l*o-dz/l*t9,v:alea(4.2,7.6)*mix(.8,1.1,clamp(f)),w:dz/l*o+dx/l*t9,q:new T.Quaternion().setFromAxisAngle(AXE9,s.h+alea(-.4,.4)),ax:V(alea(-1,1),alea(-.3,.3),alea(-1,1)).normalize(),om:alea(4,11),t:0,ph:alea(0,6),r:(s.taille||1)*alea(1.18,1.38),sol:false})}
 const AXE9=V(0,1,0),bruit=gain=>typeof remue29==='object'&&remue29.jouer('envol',{gain,plat:true})
 const fond=(x,z)=>{const r=hypot(x,z);return r<BORD-.35?level(x,z)+.012:r<21.3?CORNICHE+.30:2.52+.62*(r-21.3)/.93+.62}
 const poserH=h=>{const S=h.k?pailles:feutres;S.setMatrixAt(h.i,m1.compose(v1.set(h.x,h.y,h.z),h.q,un.setScalar(h.r*(h.g??1))));S.instanceMatrix.needsUpdate=true}
 const effaroucher=w=>{if(!volee)return;const X=w.x-camera.position.x,Z=w.z-camera.position.z,l=hypot(X,Z)||1,ux=X/l,uz=Z/l,b=camera.position.x*ux+camera.position.z*uz,c=camera.position.x**2+camera.position.z**2-20.55**2,d=-b+Math.sqrt(max(0,b*b-c)),h0=atan2(camera.position.x+ux*d,camera.position.z+uz*d);bruit(.55)
  for(let i=0;i<Math.round((E.vol-9)*sobre());i++){const s=i%2?1:-1,h=h0+s*alea(.05,.62),x=20.55*sin(h),z=20.55*cos(h);if(!vu(x,CORNICHE+.3,z,1.2))continue;const cap=h+PI+s*alea(-.35,1.25),v=alea(3.4,5.2)
   E.P.push({x,y:CORNICHE+.12,z,h:h+PI*alea(.7,1.3),cap,vit:0,but:v,t:-alea(0,.26),f:0,ph:alea(0,6),amp:0,di:0,incl:0,roul:0,monte:alea(3.0,4.6),vire:alea(-.5,.5),s:alea(1.7,2.15),sorte:[0,4,1,0,4,3,2][i%7]})}}
 const passer=()=>{if(!volee)return true;camera.getWorldDirection(v1);if(v1.y<-.42)return false;const l=hypot(v1.x,v1.z)||1,ux=v1.x/l,uz=v1.z/l,C=camera.position,sol=level(C.x,C.z);bruit(.95);for(let i=0;i<Math.round(9*sobre());i++){const s=(i%2?1:-1)*alea(.8,4.4),de=alea(-.4,3.4),v=alea(8.6,11.4),cap=atan2(ux,uz)+alea(-.16,.16)-s*.02;E.P.push({x:C.x-ux*de-uz*s,y:max(C.y,sol+1)+alea(1.2,2.2),z:C.z-uz*de+ux*s,h:cap+PI,cap,vit:v*.8,but:v/1.25,t:.3,f:1,ph:alea(0,6),amp:.9,di:.1,incl:.2,roul:0,monte:alea(.4,1.3),vire:alea(-.12,.12),s:alea(1.15,1.4),sorte:[0,1,4,0,3,1,4,2,0][i]})}return true}
 const pasP=(p,d)=>{p.t+=d;if(p.t<0)return;p.f+=(1-p.f)*min(1,d*13);const monte=p.t<1.5,plane=!monte&&sin(p.t*4.2+p.ph)>.35;p.ph+=d*(monte?64:plane?12:46);p.amp+=((monte?.98:plane?.08:.62)-p.amp)*min(1,d*10);p.di+=((plane?.2:.1)-p.di)*min(1,d*6);p.vit+=(p.but*1.25-p.vit)*min(1,d*2.6);p.cap+=p.vire*d
  const q=angleDiff(p.cap,p.h+PI);p.h+=clamp(q,-d*7,d*7);p.roul+=(clamp(-q*1.6,-.7,.7)-p.roul)*min(1,d*5);p.incl+=((monte?.50:.02)-p.incl)*min(1,d*6);p.x+=sin(p.cap)*p.vit*d;p.z+=cos(p.cap)*p.vit*d;p.y+=p.monte*min(1,p.t*5)*Math.exp(-max(0,p.t-1.4)*.5)*d}
 E.avancer=d=>{const w=E.w;if(!w&&!E.H.length&&!E.P.length)return
  if(w){while(E.i<E.file.length&&E.file[E.i][0]<w.r+.4){const s=E.file[E.i++][1];if(vu(s.x,s.y+.9,s.z))partir(s,w.f)}if(!E.pres&&w.r>hypot(camera.position.x-w.x,camera.position.z-w.z)+3.2)E.pres=passer()||w.r>27?1:0;if(!E.envol&&w.r>BORD-1.6-hypot(w.x,w.z)*.9){E.envol=1;effaroucher(w)}if(E.i>=E.file.length&&E.envol&&E.pres)E.w=null}
  let vifs=false
  for(const h of E.H){const g=clamp((hypot(h.x-camera.position.x,h.y-camera.position.y,h.z-camera.position.z)-1.15)/.55);if(h.sol){if(h.r&&g!==(h.g??1)){h.g=g;poserH(h)}continue}h.g=g;vifs=true;
   h.t+=d;const tombe=h.v<0;h.v=max(tombe?-2.5:-9,h.v-(tombe?4.6:7.4)*d);const f=Math.exp(-d*.8);h.u*=f;h.w*=f;const s=tombe?.55*sin(h.t*5.1+h.ph):0;h.x+=(h.u+s*cos(h.ph))*d;h.z+=(h.w+s*sin(h.ph))*d;h.y+=h.v*d;h.om*=Math.exp(-d*(tombe?1.5:.5));h.q.premultiply(q1.setFromAxisAngle(h.ax,h.om*d))
   const y=fond(h.x,h.z);if(tombe&&h.y-y<.6){e1.setFromQuaternion(h.q);q2.setFromEuler(e1.set(h.ph>5?PI:0,e1.y,0));h.q.slerp(q2,1-Math.exp(-d*9))}
   if(tombe&&h.y<=y){h.sol=true;h.y=y;if(hypot(h.x,h.z)>BORD-.35){h.r=0;(h.k?pailles:feutres).setMatrixAt(h.i,zero);(h.k?pailles:feutres).instanceMatrix.needsUpdate=true;continue}e1.setFromQuaternion(h.q);h.q.setFromEuler(e1.set(h.ph>5?PI:0,e1.y,0));if(h.ph>5)h.y+=.22*h.r;orages.poudre?.jette?.(4,h.x,y+.05,h.z,0,.35,0,.22,.7,0xdfe4ee,{w:.4,p:.2})}
   poserH(h)}
  for(const [S,k] of [[feutres,0],[pailles,1]])if(S){S.count=E.H.reduce((n,h)=>n+(h.k===k),0);S.visible=S.count>0&&!roam.active}
  if(volee){let n=0;for(const p of E.P){pasP(p,d);if(p.t<0||p.t>5.4||p.y>17)continue;e1.set(p.incl,p.h,p.roul);volee.setMatrixAt(n,m1.compose(v1.set(p.x,p.y,p.z),q1.setFromEuler(e1),un.set(p.s,p.s,p.s)));A9.vol.setXYZW(n,p.f,p.ph%tau,p.amp,p.di);A9.geste9.setXYZW(n,.01,.55,0,0);A9.pas9.setXYZW(n,p.sorte,p.s%1,0,0);n++}
   E.P=E.P.filter(p=>p.t<5.4&&p.y<=17);volee.count=n;volee.visible=n>0&&!roam.active;if(n){volee.instanceMatrix.needsUpdate=true;for(const k in A9)A9[k].needsUpdate=true}}
  E.vifs=vifs||E.P.length>0}
 E.ranger=()=>{E.H=[];E.P=[];E.w=null;E.file=[];for(const S of [feutres,pailles,volee])if(S){S.count=0;S.visible=false}}
 {const a0=F.onde29.avancer;F.onde29.avancer=(S,d)=>{a0(S,d);E.avancer(min(d,.05))}}
 {const l0=F.onde29;const f=(...x)=>{const de=ondeChoc.L[0],w=l0(...x);if(w&&w!==de)E.lancer(w);return w};Object.assign(f,l0);F.onde29=f}
 listeners.push((name,e)=>{if(name==='round'||name==='town')E.ranger();if(name==='tick'&&!F.S&&!ondeChoc.actif&&(E.vifs||E.w))E.avancer(e.d)})
}
//@@ coup-clou.js
'use strict'
const coupClou={on:true}
if(!R.software&&typeof fatal==='object'&&fatal.styles&&typeof empoigne==='object'&&empoigne.outils&&typeof cratere29==='object'){
 const Z=coupClou,F=fatal,A=apparat,{etape,secousse,clameur,onde}=A.outils,{repere,ici,vers,tourne,cote9,etatDe}=empoigne.outils,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler()
 const T9={cede:.40,mains:.78,pousse:1.26,voit:1.86,coup2:2.82,cede2:3.00,calme:4.30,penche:4.90,vise:5.70,toc:6.56,debout:7.20,foule:7.70,rend:99,fin:10.4}
 Z.T=T9
 const depuis=(K,u)=>{if(u<=K[0][0])return K[0][1];for(let i=1;i<K.length;i++)if(u<K[i][0]){const a=K[i-1],b=K[i],k=(u-a[0])/(b[0]-a[0]);return mix(a[1],b[1],b[2]===1?k*k:b[2]===2?1-(1-k)*(1-k):ease(k))}return K[K.length-1][1]}
 const BAS=[[0,.68],[.10,.58,2],[T9.cede,.53],[T9.cede+.11,-.46,1],[T9.cede+.24,-.30],[T9.cede+.40,-.34],[T9.pousse,-.34],[T9.pousse+.20,-.25],[T9.pousse+.36,-.345],[T9.coup2,-.34],[T9.coup2+.06,-.40,2],[T9.cede2,-.42],[T9.cede2+.10,-.76,1],[T9.cede2+.24,-.59],[T9.cede2+.44,-.62],[T9.toc,-.62],[T9.toc+.05,-.70,2],[T9.toc+.22,-.68],[99,-.68]]
 const plat=q=>{if(abs(q.floor)>.05||hypot(q.x,q.z)>17.6)return false;for(let i=0;i<14;i++){const a=i/7*tau+(i>6?.45:0),r=i>6?1.25:.65;if(abs(level(q.x+sin(a)*r,q.z+cos(a)*r)-q.floor)>.05)return false}return true}
 const style=Z.style={nom:'clou',lent:true,pres:1.52,son:'clou',coup:3.42,T:T9,
  convient:(p,q)=>Z.on&&bot&&fatal.libre()&&p.armed&&p.weapon==='hammer'&&p.geste==='plongeant'&&!p.art&&q.outfit!=='mannequin'&&!q.light&&!p.light&&!q.sanstete11&&!q.tronc10&&!q.jambes33&&plat(q),
  allure:S=>{const u=S.u;return u<T9.cede-.08?.035:u<T9.cede+.10?mix(.035,.60,etape(T9.cede-.08,T9.cede+.10,u)):u<1.1?.62:u<T9.coup2-.05?1:u<T9.cede2-.03?.05:u<T9.cede2+.12?mix(.05,.62,etape(T9.cede2-.03,T9.cede2+.12,u)):u<T9.cede2+1.1?mix(.62,1,etape(T9.cede2+.5,T9.cede2+1.1,u)):1}}
 style.debut=S=>{S.sens=S.sens31=1;S.cam=S.p.gaucher?-1:1;cratere29.tiedir?.()}
 agonie.poses.clou36=(p,o,A9,d)=>{
  repere(p,p.h);const S=F.S?.q===p&&F.S.style===style?F.S:null,cp=cos(p.h),sp=sin(p.h);let m=A9.mou37
  if(!m){const vu=etatDe(p).vu,loc=v=>{const x=v.x-p.x,z=v.z-p.z;return [cp*x-sp*z,v.y-p.floor,sp*x+cp*z]};m=A9.mou37={b0:loc(vu.b),M:[0,1].map(i=>loc(vu.M[i])),VM:[0,1].map(()=>[0,0,0]),u:0,a:[0,0,0,0,0],va:[0,0,0,0,0]}}
  const u=S?S.u:max(m.u,T9.debout+1.6)+d;d=clamp(u-m.u,0,.05);m.u=u;const k0=S?ease(clamp(u/.12)):1,bx=mix(m.b0[0],0,k0),bz=mix(m.b0[2],0,k0),by=mix(m.b0[1],depuis(BAS,u),k0)-(m.fond||0),x2=u-T9.cede2
  const flou=u-T9.mains,B=u<T9.cede?[-.10,0,-.36,.04,0]:u<T9.mains?[.06,0,.30,0,0]:u<T9.pousse?[.03*sin(flou*3.1),.06*sin(flou*3.7),-.16+.13*sin(flou*6.1),.18*sin(flou*6.1+1.5),.12*sin(flou*3)]:u<T9.voit?[-.16*sin(PI*clamp((u-T9.pousse)/.40)),0,-.04,.02,0]:u<T9.coup2?[.10,0,.46+.02*sin(u*46),.03*sin(u*31),0]
   :u<T9.cede2?[0,0,-.36,0,0]:u<T9.calme-.2?[0,0,-.12+.12*sin(x2*6.3),.17*sin(x2*6.3+1.5),.10*sin(x2*3)]:u<T9.vise-.5?[0,0,-.10+.05*sin(u*2.6),.10*sin(u*2.1),0]:u<T9.vise+.10?[0,0,.02,.05,.46*ease(clamp((u-T9.vise+.5)/.3))]:u<T9.toc-.34?[0,0,.02,-.05,-.42]:u<T9.toc?[0,0,.10,0,.04]:u<T9.toc+.14?[0,0,-.40,0,0]:[0,0,-.12+.07*sin((u-T9.toc)*3.2)*Math.exp(-(u-T9.toc)*.6),.12*sin((u-T9.toc)*3.2+1.4)*Math.exp(-(u-T9.toc)*.5)+.04,0]
  const K=u<T9.cede||u>=T9.coup2&&x2<.05||u>=T9.toc&&u<T9.toc+.14?[300,260,420,260,160]:[120,90,95,70,70],C9=u<T9.cede||x2<.05&&u>=T9.coup2?[24,22,30,24,18]:[15,13,10,9,11]
  if(u>=T9.cede&&!m.un){m.un=1;m.va[2]+=5;for(const v of m.VM)v[1]+=3.4}if(u>=T9.cede2&&!m.deux){m.deux=1;m.va[2]+=4;for(const v of m.VM)v[1]+=2.6}if(u>=T9.toc&&!m.trois){m.trois=1;m.va[2]-=9;for(const v of m.VM)v[1]+=1.5}
  {const n9=typeof acharne==='object'&&acharne.p===p&&acharne.n||0;if(!S&&n9>(m.n9??n9)){m.va[2]-=9;m.va[3]+=n9%2?4:-4;for(const v of m.VM)v[1]+=1.5;m.fond=min(.09,(m.fond||0)+.013)}m.n9=n9}
  const inv=q2;let reste=min(d,.05);do{const h=min(reste,1/120);reste-=h;for(let i=0;i<5;i++){m.va[i]+=((B[i]-m.a[i])*K[i]-m.va[i]*C9[i])*h;m.a[i]+=m.va[i]*h}m.a[2]=clamp(m.a[2],-.62,.55)
   inv.copy(tourne(q1,0,0,0)).invert().multiply(tourne(o.q,m.a[0],0,m.a[1]));const corps=(x,y,z)=>{const c=v2.set(x,y,z).applyQuaternion(inv);return [bx+c.x,by+c.y,bz+c.z]},lie=(q,v,a,mx,mn)=>{const X=q[0]-a[0],Y=q[1]-a[1],Z9=q[2]-a[2],l=hypot(X,Y,Z9)||1e-4,g=clamp(l,mn,mx);if(g!==l){const c=g/l;q[0]=a[0]+X*c;q[1]=a[1]+Y*c;q[2]=a[2]+Z9*c;const n=(v[0]*X+v[1]*Y+v[2]*Z9)/l;if((l>mx)===(n>0)){v[0]-=n*X/l;v[1]-=n*Y/l;v[2]-=n*Z9/l}}}
   for(const i of [0,1]){const s=cote9(i),q=m.M[i],v=m.VM[i],a=corps(s*.435,.47,0);let but,raide=90,fr=10,g9=0
    if(u<T9.cede)but=corps(s*.66,.66,-.34),raide=120
    else if(u<T9.mains-.12)but=corps(s*.60,1.02,-.04),raide=150,fr=9
    else if(u<T9.pousse-.06)but=[bx+s*.90,.115,bz-.12],raide=190,fr=13,g9=8
    else if(u<T9.voit+.20)but=[bx+s*.68,.115,bz-.24],raide=170,fr=14,g9=6
    else if(u<T9.coup2)but=[bx+s*(.52+.03*sin(u*23+i*2)),by+1.08+.03*sin(u*27+i),bz-.34],raide=120,fr=11
    else if(x2<.30)but=corps(s*.66,.98,-.06),raide=160,fr=10
    else if(u<T9.calme-.4)but=[bx+s*.62,.14,bz-.10],raide=60,fr=8,g9=8
    else but=[bx+s*.475,.112,bz-.335],raide=130,fr=13,g9=3
    v[1]-=g9*h;const f=Math.exp(-h*fr);for(let c=0;c<3;c++){v[c]+=(but[c]-q[c])*raide*h;v[c]*=f;q[c]+=v[c]*h}lie(q,v,a,.655,.24);if(q[1]<.112){q[1]=.112;if(v[1]<0)v[1]*=-.24;v[0]*=Math.exp(-h*9);v[2]*=Math.exp(-h*9)}}
  }while(reste>1e-6)
  ici(o.b,bx,by,bz);tourne(o.q,m.a[0],0,m.a[1]);o.k.copy(o.q);o.h.setFromEuler(e9.set(m.a[2],m.a[4],m.a[3],'YXZ'))
  const debout=by>.30;for(const i of [0,1]){const s=cote9(i);ici(o.M[i],...m.M[i]);if(u<T9.mains-.12||x2>=0&&x2<.30)vers(o.C[i],s*1,.1,.3);else if(u>=T9.voit+.20&&u<T9.coup2)vers(o.C[i],s*.9,-.5,.1);else vers(o.C[i],s*.8,.1,.7);ici(o.P[i],bx+s*(debout?.27:.20),debout?.151:by-.70,bz+(debout?.02:.02));vers(o.G[i],s*.55,.1,-1);tourne(o.F[i],debout?0:.9,-s*.25,0)}}
 const coucher=S=>{const p=S.q;if(S.couche||p.k!=='fall'||p.air||p.alt>.03)return;S.couche=max(S.u,1e-4);p.agonie={phase:'acharne',quoi:'acharne',pose:'clou36',enfoui:true,i:0,passe:.05,ne:t,t:0,res:0,graine:3,peur:0,patience:0,phi:0,cap:0,main:[V(),V()],pris:[false,false],trace:0,trainee:0,coup:0,L:[],bloc:0,pares:0,pareA:-9};Object.assign(p,{k:'agonie',u:0,d:1e9,force:0,alt:0,vy:0,done:true,whoosh:true,wobble:0,wobbleSpeed:0,sol:null,air:null})}
 const FILM=A.outils.film([0,{w:0,b:[.20,.96,-.04],a:[-.10,.90,-.08],l:[.04,2.35],c:{rx:-.14,bas:.06},s:[-.06,.10,.06,-.10]}],[1,{w:1,b:[.12,.70,-.42],a:[-.05,.58,-.34],l:[0,.42],c:{rx:.14,bas:0}}],[1+T9.cede-.05,{b:[.12,.64,-.44],a:[-.05,.52,-.36],l:[0,.36],c:{rx:.18}}],
  [1+T9.cede+.13,{b:[.12,.34,-.56],a:[-.04,.20,-.48],l:[0,.18],c:{rx:.26,bas:.16},v:1}],[1+T9.mains+.30,{b:[.12,.36,-.56],a:[-.04,.22,-.48],l:[0,.22],c:{rx:.22,bas:.12}}],[1+T9.pousse+.10,{}],
  [1+T9.voit+.30,{b:[.20,.98,.0],a:[-.10,.92,-.04],l:[.03,2.40],c:{rx:-.18,bas:0},v:1}],[1+T9.coup2-.26,{b:[.20,1.0,.02],a:[-.10,.94,-.02],l:[.03,2.52],c:{rx:-.24}}],
  [1+T9.coup2,{b:[.12,.36,-.56],a:[-.04,.22,-.48],l:[0,.20],c:{rx:.26,bas:.10},v:1}],[1+T9.cede2-.02,{b:[.12,.33,-.56],a:[-.04,.19,-.48],l:[0,.17]}],[1+T9.cede2+.12,{b:[.12,.12,-.60],a:[-.04,-.02,-.52],l:[0,.10],c:{rx:.46,bas:.30},v:1}],[1+T9.calme-.5,{b:[.12,.14,-.60],a:[-.04,0,-.52],l:[0,.12],c:{rx:.42,bas:.26}}],
  [1+T9.penche-.10,{b:[.24,-.10,-.46],a:[-.34,-.10,-.42],l:[1.28,-.12],c:{rx:.12,bas:.04}}],[1+T9.vise-.30,{c:{rx:.50,rz:.16,bas:.30,tx:.10,ty:.16}}],[1+T9.vise+.10,{c:{rx:.46,rz:-.12,tx:.06,ty:-.12}}],[1+T9.toc-.40,{b:[.24,.34,-.46],a:[-.36,-.36,-.36],l:[.05,.92],c:{rx:.40,rz:0,bas:.26,ty:0}}],[1+T9.toc-.12,{b:[.24,.40,-.44],l:[.05,1.06]}],
  [1+T9.toc,{b:[.16,.10,-.60],l:[.02,.10],c:{rx:.44,bas:.28},v:1}],[1+T9.toc+.26,{b:[.16,.14,-.58],l:[.02,.24],c:{rx:.42}}],[1+T9.debout+.40,{b:[.50,.42,-.24],a:[-.44,-.06,-.06],l:[.95,2.15],c:{rx:-.08,rz:0,bas:0,tx:.10,ty:0},v:1}],[1+T9.fin+.3,{}])
 const calme=p=>{const e=p.elan9;if(e){e.lx=p.x;e.lz=p.z;e.vx=e.vz=0}}
 style.geste=S=>{const p=S.p,u=S.u,film=FILM;if(p.elan9)p.elan9.t=9;calme(p);calme(S.q);const m=S.geste=A.outils.poser(p,film,u<0?0:1+u)
  if(u<0){const w=etape(.25,1.15,S.t),x=.8*etape(F.T.lache+.16,F.T.lache+F.T.arrive+.20,S.t)**2,o=film[0],n=film[1];m.b=o.b.map((v,i)=>mix(v,n.b[i],x));m.a=o.a.map((v,i)=>mix(v,n.a[i],x));for(const k of ['rx','ry','rz','bas','tx','ty','py'])m[k]=mix(o.c[k]||0,n.c[k]||0,x)*w;m.w=w;p.point=o.l.map((v,i)=>mix(i?.44:-.337,mix(v,n.l[i],x),w));m.s=w>.4?o.s:null}
  if(hasShield(p))m.a=[-.58,mix(.20,m.a[1],.22),-.32]
  if(p.gaucher){const a9=m.a;m.a=[-m.b[0],m.b[1],m.b[2]];m.b=[-a9[0],a9[1],a9[2]];for(const k of ['ry','rz','ty'])m[k]*=-1;if(p.point)p.point[0]*=-1}
  p.pose=(A9,B9)=>{A9.lerp(v2.set(...m.a),m.w);B9.lerp(v3.set(...m.b),m.w)}}
 {const c0=fight.corps,K9=['px','py','pz','rx','ry','rz','tx','ty','tz'];fight.corps=(p,d)=>{const o=c0?.(p,d),S=F.S,m=p.mise9;if(!o||!m||p!==S?.p||S.style!==style)return o;const w=etape(.25,1.0,S.t);for(const k of K9)o[k]=mix(o[k]||0,m[k]||0,w);return o}}
 {const k0=keyPose;keyPose=p=>{const o=k0(p),S=F.S;if(!o||p!==S?.p||S.style!==style)return o;const w=1-etape(.25,1.0,S.t);o.pos.multiplyScalar(w);o.rot.set(o.rot.x*w,o.rot.y*w,o.rot.z*w);o.tour*=w;o.sweep*=w;return o}}
 {const an=animate;animate=function(p,d){const S=F.S,lui=S&&S.style===style&&p===S.p;if(lui&&(S.bond37>.01||S.pas37>.001)){const f=p.floor,x=p.x,z=p.z,e=S.pas37||0;p.tuck=max(p.tuck||0,S.bond37*1.5);p.floor=f+S.bond37;p.x=x+S.av[0]*e;p.z=z+S.av[2]*e;try{an(p,d)}finally{p.floor=f;p.x=x;p.z=z}}else an(p,d);if(lui)p.rig.position.z*=1-etape(.25,1.0,S.t)}}
 const libre=(p,oui)=>{if(oui&&!p.vus37){p.vus37=[];p.root.traverse(o=>{if(o.isMesh&&o.frustumCulled){o.frustumCulled=false;p.vus37.push(o)}})}else if(!oui&&p.vus37){for(const o of p.vus37)o.frustumCulled=true;p.vus37=null}}
 listeners.push(name=>{if(name==='round'||name==='town')for(const p of fighters)libre(p,false)})
 style.contact=S=>{const q=S.q,p=S.p;libre(q,true);q.h=S.h+PI;q.dir=S.h;q.root.rotation.y=q.h;q.root.updateMatrixWorld(true);S.Qx=[q.x,q.z];S.Px=[p.x,p.z];{const x=q.x-S.x,z=q.z-S.z;S.Q=[x*S.av[0]+z*S.av[2],x*S.dr[0]+z*S.dr[2]]}
  S.C=[q.x,q.floor+1.45,q.z];S.tour37=2.62*S.cam;coupCote.mines?.(q)
  S.mimes29=[[0,'serre31',0,.05,0,.32,1],[T9.cede+.02,'peur31',0,.05,0,.22,1],[T9.mains,'sonne31',.06,.05,.10,.36,.2],[T9.pousse,'serre31',0,0,0,.30,1],[T9.voit-.10,'quoi31',0,-.12,0,.24,.2],[T9.voit+.34,'peur31',0,-.22,0,.20,1],[T9.coup2,'serre31',0,.05,0,.34,1],[T9.cede2+.30,'sonne31',.05,.05,.12,.40,.2],[T9.vise-.52,'quoi31',.14,0,0,.26,.1],[T9.vise+.10,'quoi31',-.14,0,0,.26,.1],[T9.toc-.32,'ouf31',0,-.04,0,.26,.4],[T9.toc,'serre31',0,.05,0,.34,1],[T9.toc+.30,'sonne31',.05,.10,.14,.44,.1],[T9.foule+1.4,'mort31',0,.05,.03,.55,0]];S.cils29=[[T9.mains+.30,.09],[T9.calme+.1,.12],[T9.penche+.3,.09],[T9.vise-.2,.08],[T9.toc+.6,.10]]}
 style.avant=(S,ds)=>{const q=S.q,p=S.p,u=S.u
  S.bond37=u<0?depuis([[0,0],[2.52,0],[3.16,.46,2],[3.42,.42,1]],S.t):depuis([[0,.42],[T9.cede-.03,.37],[T9.cede+.12,0,1]],u);S.pas37=u<0?(S.L-1.52)*ease(clamp((S.t-2.3)/1.1)):0;if(u<0)return
  q.x=S.Qx[0];q.z=S.Qx[1];q.floor=level(q.x,q.z);q.h=S.h+PI+S.tour37*ease(clamp((u-T9.cede2)/.34));q.dir=q.h+PI
  const l0=1.52,l=depuis([[0,l0],[T9.cede,l0],[T9.cede+.14,1.62,2],[T9.voit,1.62],[T9.coup2,1.60],[T9.cede2,1.60],[T9.cede2+.14,1.60,2],[T9.calme,1.60],[T9.penche,1.30],[T9.toc-.3,1.34],[T9.toc,1.52,2],[T9.debout,1.52],[T9.debout+.5,1.34]],u);p.x=S.Qx[0]-S.av[0]*l-S.dr[0]*S.Q[1]*0;p.z=S.Qx[1]-S.av[2]*l;p.h=S.h;p.dir=S.h}
 const jeter9=(x,y,z,vx,vy,vz,s,l,c,o)=>F.poudre?.jette(4,x,y,z,vx,vy,vz,s,l,c,o)
 const frapper=(S,f)=>{const q=S.q,B=q.floor;const H9=S.h+PI+S.tour37;cratere29.poser(q.x,B,q.z,S.h,f<.8?.46:.86,{droit:true,cabre:f<.8?1.2:2.1,devant:f<.8?S.h+PI*.5*S.cam:H9+PI,bas:f<.8?.5:.05});F.onde29?.(S,q.x,q.z,f,f<.8?{fentes:1.9,balaie:2.1}:{fentes:7.4,balaie:7.0})
  for(let i=0;i<60*f;i++){const h=i/(60*f)*tau+Math.random()*.2,v=(1.2+3.0*Math.random())*f;jeter9(q.x+sin(h)*.45,B+.06,q.z+cos(h)*.45,sin(h)*v,.5+2.4*Math.random()*f,cos(h)*v,(.26+.40*Math.random())*min(1,f),(1.0+1.1*Math.random())*(f<.8?.55:1),i%3?0xdfe4ee:i%2?0xc9b79c:0xa8988a,{w:.5,p:.28})}}
 const vif=typeof sangvif==='object'?sangvif:null
 const saigner=(S,n,f)=>{const q=S.q;if(!vif?.on||!gore)return;q.head.getWorldPosition(v1);for(let i=0;i<n;i++){const h=Math.random()*tau,v=(.5+1.5*Math.random())*f;vif.jeter([v1.x+sin(h)*.30,v1.y-.05+.2*Math.random(),v1.z+cos(h)*.30],[sin(h)*v,1.0+2.0*Math.random()*f,cos(h)*v],.006+.012*Math.random()**2)}}
 const YEUX=[[0,0,.4,.6,.2],[T9.mains,.5,-.3,.8,-.5],[T9.pousse,0,.3,2,.1],[T9.voit,0,-.9,3,-.8],[T9.coup2,0,-.6,.4,.3],[T9.cede2+.3,.5,.3,1,-.4],[T9.calme,-.4,-.2,1,.4],[T9.vise-.5,.9,0,2.4,0],[T9.vise+.1,-.9,0,2.4,0],[T9.toc-.3,0,-.4,2.4,-.3],[T9.toc,0,.4,.6,.8],[T9.toc+.4,.4,-.4,1.2,.5],[T9.foule+1.4,0,0,2,0]]
 style.pas=(S,d,ds)=>{const u=S.u,q=S.q;coucher(S)
  if(u>=0){let i=0;while(i<YEUX.length-2&&u>YEUX[i+1][0])i++;const a=YEUX[i],b=YEUX[i+1],k=ease(clamp((u-a[0])/(b[0]-a[0])*1.6));q.regard18=[1,2,3,4].map(j=>mix(a[j],b[j],k)).concat(0)}
  if(u>=.02)S.uneFois('fer',()=>{if(hasShield(q)){q.ecu=false;signal('shield',{p:q,h:q.h+PI});const o=heap.findLast(x=>x.owner===q&&x.quoi==='ecu');if(o){o.v.set(S.dr[0]*S.cam*-2.6-S.av[0]*.6,3.2,S.dr[2]*S.cam*-2.6-S.av[2]*.6);o.w?.set(S.av[0]*6,2,S.av[2]*6)}}saigner(S,8,.7)})
  if(u>=T9.cede)S.uneFois('un',()=>{frapper(S,.72);secousse?.(1.0);if(q.armed&&q.weapon!=='hands'){const o=fight.unhand(q,S.h-PI*.5*S.cam,1.0)?.flying;if(o)o.v.set(S.dr[0]*S.cam*-2.7-S.av[0]*.5,3.6,S.dr[2]*S.cam*-2.7-S.av[2]*.5)}const o=F.envoler?.(S,{vers:[0,0],haut:3.4});if(o){o.v.set(S.av[0]*2.6-S.dr[0]*S.cam*1.7,3.8,S.av[2]*2.6-S.dr[2]*S.cam*1.7);o.w?.set(S.dr[0]*7,2,S.dr[2]*7)}clameur?.(.9);saigner(S,16,.9);signal('fatal',{acte:'sol',p:S.p,q})})
  if(u>=T9.cede2)S.uneFois('deux',()=>{frapper(S,1.25);secousse?.(1.9);clameur?.(1.5);saigner(S,30,1.2)})
  if(u>=T9.toc)S.uneFois('toc',()=>{secousse?.(.22);for(let i=0;i<14;i++){const h=i/14*tau,v=.4+.5*Math.random();jeter9(q.x+sin(h)*.40,q.floor+.05,q.z+cos(h)*.40,sin(h)*v,.2+.3*Math.random(),cos(h)*v,.12+.12*Math.random(),.7+.5*Math.random(),0xdcd6cc,{w:.4,p:.25})}saigner(S,5,.5)})
  cratere29.avancer(d);if(u>T9.cede2+.9&&u<T9.foule-.1)tribunes.chutBut=max(tribunes.chutBut||0,.9);if(vif?.on)vif.avancer(ds);if(u>T9.foule)S.uneFois('foule',()=>{tribunes.chutBut=0;cheer(2);clameur?.(1.9)})}
 const debout9=()=>clamp((1.05-camera.aspect)/.4)
 style.vue=(S,O)=>{const {la,courbe,autour,sortir}=O,t9=S.t,u=S.u,P9=F.T,g=S.cam||1,B=S.sol,P1=debout9(),F1=v=>v+v*.20*P1
  if(u<0){const [l,c0,y]=la(S,S.p,1),[m,e,h]=la(S,S.q,1),K=[[.42,...autour(2.42,3.0,.92,.12),.50,.05,1.45,54,.0,0],[P9.moi-.42,...autour(1.90,2.8,.40,.12),.42,.05,1.30,52,.05,0],
    [P9.moi-.40,l+.84,c0+g*1.50,B+.36,l-.02,c0+g*.05,B+1.60,50,.07*g,1],[P9.moi+.50,l+.74,c0+g*1.30,B+.32,l-.04,c0+g*.05,B+1.78,46,.03*g,1],[P9.moi+.52,m-1.06,e+g*.74,h+.56,m-.02,e,h-.10,38,.03*g,1],[P9.lui+.44,m-.96,e+g*.66,h+.62,m-.02,e,h-.10,34,.02*g,1],
    [P9.lui+.46,m-.60,e+g*2.90,B+.62,l+.62,c0+g*.10,B+1.62,56,-.03*g,0],[P9.lache+.62,m-.70,e+g*2.70,B+.64,l+.74,c0+g*.10,B+1.62,52,-.02*g,0],[P9.lache+1.10,m-.72,e+g*2.66,B+.66,l+.80,c0+g*.10,B+1.62,50,-.02*g,0]]
   S.vue0=courbe(K,t9);return sortir(S.vue0,{serre:1,k:etape(0,.62,t9),de:t9<.7,net:t9>P9.moi-.41&&t9<P9.lui+.40?(w9=>({x:w9.x,z:w9.z,y:S.sol,r:1.6}))(t9<P9.moi+.51?S.p:S.q):null},1)}
  const [L,G]=S.Q,H=S.tour37,fl=-cos(H),fc=sin(H)
  const vue=(E,f,r=0,o={})=>sortir([...E,f,r,0],{serre:0,dessus:1,biais:0,...o},1,true)
  if(u<T9.cede+.02){const k=ease(u/(T9.cede+.02));return vue([L-.95+.25*k,G+g*(2.05-.12*k),B+mix(1.72,1.46,k),L-.18,G,B+mix(1.86,1.70,k)],F1(mix(46,43,k)),mix(-.02,-.06,k)*g,{serre:.6})}
  if(u<1.22){const k=ease(clamp((u-T9.cede)/.8));return vue([L-.62+.10*k,G+g*(4.7+.35*k),B+mix(.62,.78,k),L-.62,G,B+mix(1.12,1.02,k)],F1(mix(46,49,k)),mix(-.03,.02,k)*g)}
  if(u<T9.voit+.36){const k=clamp((u-1.22)/(T9.voit+.36-1.22));return vue([L-1.10+.08*k,G+g*(1.60-.20*k),B+mix(.72,.60,k),L+mix(.20,.08,k),G-g*.02,B+mix(.62,.70,k)],F1(mix(41,37,k)),.02*g)}
  if(u<T9.coup2-.06){const k=clamp((u-T9.voit-.36)/(T9.coup2-.06-T9.voit-.36));return vue([L+1.16-.08*k,G+g*(1.28-.06*k),B+mix(.46,.40,k),L-.92,G+g*.02,B+mix(1.50,1.72,k)],F1(mix(63,59,k)),-.05*g)}
  if(u<T9.cede2+.52){const k=ease(clamp((u-T9.coup2+.06)/.74));return vue([L-.55+.02*k,G+g*.30,B+mix(5.0,6.3,k),L-.02,G,B+.2],F1(mix(40,50,k)),mix(.10,-.06,k)*g)}
  const X=(d9,c9)=>[L+fl*d9-fc*c9*g,G+fc*d9*1+fl*c9*g]
  if(u<T9.penche-.10){const k=clamp((u-T9.cede2-.52)/(T9.penche-.62-T9.cede2));return vue([...X(3.3-.5*k,.80),B+mix(.34,.46,k),...X(-.35,.05),B+mix(.80,.70,k)],F1(mix(50,46,k)),.02*g)}
  if(u<T9.toc-.30){const k=clamp((u-T9.penche+.10)/(T9.toc-.20-T9.penche));return vue([...X(1.62-.14*k,.26),B+mix(.50,.44,k),...X(-.10,-.02),B+mix(.50,.46,k)],F1(mix(44,40,k)),0)}
  if(u<T9.toc+.66){const k=clamp((u-T9.toc+.30)/.96);return vue([...X(2.15-.10*k,.62),B+mix(.62,.56,k),...X(-.22,.0),B+mix(.66,.56,k)],F1(45),-.02*g)}
  if(u<T9.debout+.30){const k=clamp((u-T9.toc-.66)/(T9.debout-.36-T9.toc));return vue([...X(1.36,-.20),B+.42,...X(0,.02),B+.40],F1(mix(37,34,k)),.03*g)}
  const k=ease(clamp((u-T9.debout-.30)/(T9.fin-T9.debout-.30)));return vue([...X(mix(2.55,3.35,k),mix(.95,1.30,k)),B+mix(.24,.42,k),...X(-.62,.12),B+mix(1.02,1.00,k)],F1(mix(52,50,k)),mix(.03,0,k)*g)}
 F.styles.unshift(style)
 {const B=typeof bande18==='object'?bande18:null;if(B){B.fiches.clou=[style.coup,15.4,1.24];const v0=B.aVenir,porte9=p=>p?.armed&&p.weapon==='hammer';B.aVenir=()=>{const L=v0();if(Z.on&&F.on&&bot&&fatal.libre()&&!roam?.active&&(porte9(a)||porte9(b))&&!L.includes('clou'))L.push('clou');return L}}}
 style.fin=S=>{const q=S.q;q.regard18=null;tribunes.chutBut=0;if(typeof cohue==='object'&&cohue.saut)cohue.saut.pres=0;if(S.u>=0&&S.Qx&&S.u<T9.fin-.2){if(!S.faits.has('deux')){cratere29.poser(q.x,q.floor,q.z,S.h,.86,{droit:true,cabre:2.1,devant:S.h+(S.tour37||0),bas:.05});cratere29.avancer(1)}q.h=S.h+PI+(S.tour37||0);q.dir=q.h+PI;const m=q.agonie?.mou37;if(m)m.u=T9.debout+1.6}}
 {const c0=contacts;contacts=(...r)=>{const S=F.S;if(S?.style!==style)return c0(...r);for(const p of fighters)terrain(p)}}
}
//@@ coup-ami.js
'use strict'
if(typeof fatal==='object'&&fatal.styles&&typeof hear==='function'){
 const F=fatal;F.fil=true
 tells.push(o=>{const S=F.S;if(!wire||!S||S.q!==a)return;o.p=0;o.Z9=S.p.geste||''})
 const lancer=d=>{
  const w=wire,g=typeof d.Z9==='string'&&d.Z9.length<14?d.Z9:null;if(g===null||g&&!Object.hasOwn(gestes,g)||F.S||!F.on||!F.moi||stage||closing>0||ended||roam?.active||!a.hp||a.air||b.air||/^(fall|lutte|held|hold|agonie)$/.test(a.k)||/^(lutte|held|hold|agonie)$/.test(b.k)||a.light||b.light)return false
  const avant={k:a.k,u:a.u,d:a.d,geste:a.geste,done:a.done,next:a.next};a.k='';a.next=g?{k:g,side:a.second?-1:1}:null;act(a,'hit');a.geste=g||null;a.u=.38;a.done=true
  if(!(F.coupera?.(a,b)||F.styles.some(x=>x.convient(a,b)))){Object.assign(a,avant);return false}
  if(w.attente){w.hold=t;w.attente=null;dire15()}b.guarding=false;F.lancer(a,b,{reste:.10,depuis:F.entree});return !!F.S}
 {const h0=hear;hear=function(peer,d,k){const w=wire
  if(w&&!ended&&peer===w.peer&&d&&typeof d==='object'&&d.to===myPeer&&d.n===w.n&&d.s==='go'&&d.q>w.seq){
   if(!F.S&&d.p===0&&w.hp>0&&typeof d.Z9==='string')lancer(d)
   const S=F.S;if(S||w.joue29){const c0=closing;d={...d,c:w.c};if(S){d.F=d.T=undefined;if(S.q===b&&S.u<0)d.p=max(1,w.hp)}const r=h0(peer,d,k);if(S&&F.S===S&&!c0)closing=0;return r}}
  return h0(peer,d,k)}}
 listeners.push((n,e)=>{if(n!=='fatal'||e.acte!=='debut'||!wire)return;wire.joue29=true;if(F.S?.q===a)wire.frappe=wire.c})
 {const v0=veiller15;veiller15=()=>{if(F.S&&wire&&!ended)return;v0()}}
 F.tombe=S=>{const w=wire,h=S.h;if(!w||!w.hp&&!b.hp)return;w.hp=b.hp=0;b.flash=.27;b.k='';const spot=fight.spot?.(b,a,'hit',h)||null;signal('hit',{p:b,q:a,h,kind:'hit',points:1,full:1,power:weaponStats[a.weapon].force,spot});fallState(b,h,max(3,min(14,weaponStats[a.weapon].force)));if(F.S===S)S.clos=true;else if(!closing)closing=final9.duree}
}
//@@ coup-pret.js
'use strict'
const coupPret={etat:'attente',rates:0}
if(!R.software&&typeof fendu==='object'&&typeof fatal==='object'&&typeof fetch==='function'&&typeof location==='object'&&location.protocol!=='file:'){
 const Z=coupPret,repos=()=>!document.hidden&&!roam?.active&&(paused||!!stage||closing>0||ended)&&!(typeof ouverture16==='object'&&ouverture16.calme&&!ouverture16.calme()),dormir=ms=>new Promise(ok=>setTimeout(ok,ms)),calme=async()=>{while(!repos())await dormir(400)}
 const figurer=()=>{const g=new T.PlaneGeometry(.1,.1),n=g.attributes.position.count,c=new T.BufferAttribute(new Float32Array(n*3).fill(1),3);g.setAttribute('color',c);g.setAttribute('org',new T.BufferAttribute(new Float32Array(n*2),2));g.setAttribute('luit',new T.BufferAttribute(new Float32Array(n),1))
  const G=new T.Group();for(const m of [...dedans.matieres,...dedans.matieresBord,fendu.matiereTrait,fendu.envers(a),...fatal.metaux,...(typeof coupePlate==='object'?coupePlate.matieres:[])])G.add(new T.Mesh(g,m));for(const p of fighters)if(p.peau10)G.add(new T.Mesh(g,p.peau10))
  for(const o of G.children)o.receiveShadow=true;return G}
 const preparer=async()=>{
  Z.etat='en route';for(const [quoi,pret] of [[fendu,()=>fendu.pret],[typeof entrailles==='object'?entrailles:null,()=>entrailles.pret],[typeof coupePlate==='object'?coupePlate:null,()=>coupePlate.pret]]){if(!quoi?.charger)continue;await calme();if(!pret())await quoi.charger();await dormir(250)}
  await calme();if(typeof aisance==='object'){aisance.figurants.push(figurer);aisance.recense?.()}Z.etat='prêt'}
 const lancer=()=>{preparer().catch(()=>{Z.etat='raté';if(++Z.rates<5)setTimeout(lancer,15e3*Z.rates)})}
 coulisses.file.push(()=>setTimeout(lancer,2500))
}
//@@ assises.js
'use strict'
const assises29={on:true,locales:[],chez:false,charges:[[-225.80,61.70],[-230.10,60.31]],meubles:{
 chaise:[[0,-.13,0,.47]],tabouret:[[0,0,null,.41]],cathedre:[[0,-.25,0,.57]],curule:[[0,-.06,0,.54]],banc:[[-.40,-.16,0,.53],[.40,-.16,0,.53]],banc_jardin:[[.44,-.05,0,.48],[.02,-.05,0,.48]],banc_lions:[[-.34,-.15,0,.50],[.34,-.15,0,.50]],
 trone:[[0,-.21,0,.88,.80]],trone_lions:[[0,-.09,0,.62,.9]],fauteuil:[[0,-.17,0,.48]],banquette:[[-.42,-.20,0,.48],[.40,-.20,0,.48]],meridienne:[[.12,-.16,0,.51]],coussins:[[0,0,null,.57]],pouf:[[0,0,null,.40]],lit:[[.02,-.28,-PI/2,.57,1.35]]},
 mots:{chaise:['Tu souffles un moment','Une chaise. Une vraie.'],tabouret:['Trois pieds. Ça suffit.','Tu souffles un moment'],cathedre:['Tu te tiens tout droit, d’un coup','On dirait un évêque'],curule:['Comme à Rome','Tu te sens de bon conseil'],banc:['Il reste de la place à côté','Tu souffles un moment'],banc_jardin:['Le jardin sent la terre et le fer chaud','Tu souffles un moment'],banc_lions:['Les lions ne disent rien','La pierre est fraîche'],
  trone:['Le royaume attendra','Tes pieds ne touchent pas le sol. Un détail.'],trone_lions:['Les lions sont d’accord','Tu lèves un peu le menton'],fauteuil:['Il t’avale presque','Tu ne te relèveras plus jamais'],banquette:['Il y en a pour deux','Les coussins soupirent'],meridienne:['Très chic. Un peu glissant.','On s’y ferait'],coussins:['Tu t’enfonces. Doucement.','La montagne tient bon'],pouf:['Pouf.','C’est plus bas que prévu'],lit:['Le matelas rebondit','Juste cinq minutes'],tablee:['Tu prends place à table','Le banc grince. Tout va bien.'],hote:['Tu prends sa place. Il est sorti, après tout.','Elle est encore chaude'],autre:['Tu souffles un moment','Personne ne te demande rien']}}
{
 const A=assises29,dernier={},vers=(x,z,X,Z)=>atan2(-(X-x),-(Z-z))
 const inscrire=(M,u,v,cap,haut,k)=>{if(M.m[5]<.9)return;const p=M.point(u,0,v),q={x:p.x,z:p.z,h:cap===null?null:atan2(M.m[2],M.m[0])+cap,haut,k,chez:A.chez};for(let i=A.locales.length;i--;)if(hypot(A.locales[i].x-q.x,A.locales[i].z-q.z)<.24)A.locales.splice(i,1);A.locales.push(q)}
 {const s0=stool;stool=(M,x,z,...r)=>{s0(M,x,z,...r);inscrire(M,x,z,null,.495,'tabouret')}}
 {const t0=trestle;trestle=(M,x,z,len,turn=0)=>{t0(M,x,z,len,turn);const n=max(1,Math.round(len*1.17));M.at(x,0,z,turn,()=>{for(const s of [-1,1])for(let i=0;i<n;i++)inscrire(M,(i+.5-n/2)*len*.94/n,s*.86,s>0?0:PI,.475,'tablee')})}}
 if(typeof meubler==='object'){const c0=meubler.chaise,f0=meubler.fauteuil
  meubler.chaise=function(M,x,z,ry,c,coussin=null,h=.47){c0.apply(this,arguments);M.at(x,0,z,ry,()=>inscrire(M,0,-.04,0,h+(coussin===null?0:.05),'chaise'))}
  meubler.fauteuil=function(M,x,z,ry){f0.apply(this,arguments);M.at(x,0,z,ry,()=>inscrire(M,0,-.14,0,.52,'fauteuil'))}}
 if(typeof batir7==='function'){const b0=batir7;batir7=function(k){A.locales=A.locales.filter(q=>!q.chez);A.chez=true;try{return b0(k)}finally{A.chez=false}}}
 const duMeuble=o=>(A.meubles[o.k]||[]).map(([u,v,cap,haut,pas=.55])=>{const c=cos(o.h),s=sin(o.h);return {k:o.k,o,pas,haut:haut+(nidLift(o)||0),x:nidR.x+o.x+u*c+v*s,z:nidR.z+o.z-u*s+v*c,h:cap===null?null:o.h+cap}})
 const dedans=(r,q)=>abs(q.x-r.x)<r.w/2+.1&&abs(q.z-r.z)<r.d/2+.1
 A.places=()=>{const r=roomNow;if(!r)return [];const L=A.locales.filter(q=>dedans(r,q)),I=r.foyer&&(r.places||interieurs7[r.foyer]?.places);
  if(I)for(const id in I)for(const p of I[id])if(p[4]&&/^assis/.test(p[3])){const x=r.x+p[0],z=r.z+p[1];if(!L.some(q=>hypot(q.x-x,q.z-z)<.45))L.push({k:'hote',x,z,h:p[2],haut:p[4]})}
  if(typeof nidR==='object'&&nidR===r)for(const o of nidP())if(nidGoods[o.k]&&nidGoods[o.k].kind!=='mur')L.push(...duMeuble(o));if(r.dehors)for(const q of bancs)if(dedans(r,{x:q[0],z:q[1]}))for(const u of q.seul?[0]:[-.42,.42]){const [x,z]=auBanc(q,u,.06);L.push({k:'banc_jardin',x,z,h:q[2],haut:sieges.haut})}return L}
 const pris=q=>folk.some(n=>!n.absent&&hypot(n.x-q.x,n.z-q.z)<.58)||A.charges.some(c=>hypot(c[0]-q.x,c[1]-q.z)<.12)
 const cap=q=>{if(q.h!==null)return q.h
  if(typeof nidR==='object'&&nidR===roomNow){let m=1.35,h=null;for(const o of nidP())if(nidGoods[o.k]?.shelf==='table'&&nidGoods[o.k].kind===''){const X=nidR.x+o.x,Z=nidR.z+o.z,l=hypot(X-q.x,Z-q.z);if(l>.2&&l<m){m=l;h=vers(q.x,q.z,X,Z)}}if(h!==null)return h}
  const h=vers(q.x,q.z,here.x,here.z);for(const e of [0,.4,-.4,.8,-.8,1.2,-1.2,1.6,-1.6,2,-2,2.5,-2.5,PI])if(enfonce(q.x-sin(h+e)*.44,q.z-cos(h+e)*.44,.15)<.02)return h+e;return h}
 A.proche=()=>{let b=null,m=1.12;for(const q of A.places()){const l=hypot(here.x-q.x,here.z-q.z),e=q.pas||.55,f=q.h===null?l-.2:min(l,hypot(here.x-(q.x-sin(q.h)*e),here.z-(q.z-cos(q.h)*e))+.2);if(f<m&&l<e+.75&&!pris(q)){m=f;b=q}}return b&&[b,m]}
 const dire=k=>{const L=A.mots[k]||A.mots.autre;let i=Math.floor(Math.random()*L.length);if(L.length>1&&i===dernier[k])i=(i+1)%L.length;dernier[k]=i;return L[i]}
 A.asseoir=q=>{
  hush();goal=null;const de=[here.x,here.z],D=clamp(hypot(q.x-de[0],q.z-de[1])*.55,.5,.85),h=gateAngle+cap(q),mou=['fauteuil','banquette','coussins','pouf','meridienne','lit'].includes(q.k);a.assise29=q.haut
  pastime={kind:'banc',label:'Se lever',objet:q.o,time:0,leve:0,de,assis:[q.x,q.z],debout:de,h,dedans:true,meuble:q.k,
   step(d){
    if(!this.leve){this.time+=d;if(this.time>.7&&controls().strength>.3)this.leve=.001}else this.leve+=d
    const k=this.leve?1-ease(this.leve/D):ease((this.time-.12)/D),x=mix(this.de[0],this.assis[0],k),z=mix(this.de[1],this.assis[1],k),w=toWorld(x,z)
    a.x=w.x;a.z=w.z;here={x,z};a.floor=ground(x,z);a.v=0;a.siege=k;a.h+=angleDiff(this.h,a.h)*min(1,d*9)
    if(!this.leve&&this.time-d<D+.1&&this.time>=D+.1){if(mou){foley(520,140,.16,.13);foley(300,90,.22,.08)}else foley(260,150,.12,.16);say(dire(this.meuble),2.2);signal('assis',{meuble:this.meuble})}
    if(this.leve>=D)this.end()},
   key(){if(!this.leve)this.leve=.001},end(){a.siege=0;a.assise29=undefined;pastime=null;hudKey='';for(const l of a.legs){l.px=null;l.swing=null}}}
  hudKey=''}
 const cede=d=>/^(amenager|regard|trophees|achat-)/.test(d.id)
 {const f0=findAction;findAction=()=>{f0();if(!A.on||!roomNow||nearShop||nearDoor&&!cede(nearDoor)||guestNear||pastime||sheet||speech||typeof passe!=='undefined'&&passe)return
  const r=A.proche();if(!r)return;const [q,m]=r;if(nearDoor&&hypot(here.x-nearDoor.x,here.z-nearDoor.z)<m||talkTo&&(m>.62||talkTo.close<1.05))return
  talkTo=null;nearDoor={id:'siege',name:'S’asseoir',x:q.x,z:q.z,inside:true,open(){A.asseoir(q)}}}}
}
//@@ couture.js
'use strict'
const couture={on:true}
if(!R.software&&typeof remede==='object'&&remede.outils&&typeof fendu==='object'&&fendu.refermer&&typeof entrailles==='object'&&entrailles.ranger){
 const Z=couture,E=epilogue,Va=valets,O=fendu,{TAILLE,vivre,aller,porte,ouvrir,finPorte}=Va.outils,{auSol,but,nuage,plans:Vu}=E.outils,{alea,poussiere,clameur,boum,secousse}=apparat.outils,{etape,son,voix,sansNeige,mainDe}=remede.outils
 const v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),e9=new T.Euler(),m1=new T.Matrix4(),m3=new T.Matrix4(),FIL=0xf6e7c2,GROS=.0105,PAS=.100,NF=18,CF=6,decor=Z.decor={points:[null,null],aiguille:null,fil:null,noeud:null}
 const chemin=S9=>[['buste',-.62,1.05,.03,.585],['tete',-.62,1.30,.72,1.54]].map(([nom,a,b,y0,y1])=>{const tete=nom==='tete',A9=tete?S9.ext.visage:S9.ext.buste,H9=S9.ext.cheveu,N=A9.length,c=O.centres[nom],L=[];for(let w=a;w<=b;w+=.02){const j=((w/tau*N-.5)%N+N)%N,i=Math.floor(j),k=(i+1)%N,poil=tete?mix(H9[i],H9[k],j-i):0;let r=mix(A9[i],A9[k],j-i);if(poil>r+.014){if(w>.32)break;if(w<-.1)r=poil}const y=c[1]+r*sin(w);if(y>=y0&&y<=y1)L.push([c[0]+r*cos(w),y])}return L})
 const semer=L=>{const K=[0];for(let i=1;i<L.length;i++)K.push(K[i-1]+hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]));const l=K[K.length-1]||0,n=max(3,Math.round(l/PAS)),lire=s=>{s=clamp(s,0,l);let i=1;while(i<K.length-1&&K[i]<s)i++;const k=clamp((s-K[i-1])/(K[i]-K[i-1]||1));return [mix(L[i-1][0],L[i][0],k),mix(L[i-1][1],L[i][1],k)]}
  return Array.from({length:n},(_,i)=>{const s=(i+.5)*l/n,p=lire(s),a=lire(s-.05),b=lire(s+.05),d=hypot(b[0]-a[0],b[1]-a[1])||1,t9=[(b[0]-a[0])/d,(b[1]-a[1])/d];return {p,t:t9,n:[t9[1],-t9[0]]}})}
 const ou=(o,x,s,h)=>[x,o.p[1]+o.t[1]*s+o.n[1]*h,-(o.p[0]+o.t[0]*s+o.n[0]*h)]
 const croix=(M,o)=>{for(const k of [0,1]){const de=M.n,s9=k?-1:1,L=[];for(let j=0;j<=8;j++){const t9=j/8,u=2*t9-1;L.push(ou(o,.056*u,.034*u*s9,-.013+(.034+.013*k)*sin(PI*t9)**.55))}M.strand(L,()=>GROS,FIL,0,CF,{shade:.30});M.glaze(de,x=>abs(x)>.045?.50:1)}}
 const geometries=S9=>chemin(S9).map(L=>{const M=new Mason(),P=semer(L);for(const o of P)croix(M,o);return {g:M.geometry(),P,pas:P.length?M.idx.length/P.length:0}})
 function tailler(){
  const mat=sansNeige({}),M=new Mason();croix(M,{p:[0,0],t:[0,1],n:[1,0]});for(const i of [0,1]){const m=decor.points[i]=new T.Mesh(M.geometry(),mat);m.matrixAutoUpdate=false;m.frustumCulled=false;m.castShadow=false;m.receiveShadow=true;m.visible=false;m.name='points38';world.add(m)}
  const A=new Mason(),acier=0xd6dee8,chas=[];A.lathe(0,0,0,[[0,0],[.009,.07],[.017,.22],[.021,.40],[.019,.50],[.024,.54]],acier,0,10);for(let i=0;i<=12;i++){const w=i/12*tau;chas.push([.034*sin(w),.585-.050*cos(w),0])}A.strand(chas,()=>.0125,acier,0,7);const a9=decor.aiguille=group(world);A.build(a9,{material:mat});a9.visible=false
  const F=new Mason();F.strand(Array.from({length:NF},(_,i)=>[0,i*.03,0]),()=>.008,FIL,0,CF);const f=decor.fil=new T.Mesh(F.geometry(),mat);for(const k of ['position','normal'])f.geometry.attributes[k].setUsage(T.DynamicDrawUsage);f.frustumCulled=false;f.castShadow=true;f.visible=false;f.name='fil38';world.add(f)
  const N=new Mason();for(const s of [-1,1]){const L=[];for(let i=0;i<=14;i++){const w=i/14*tau;L.push([s*.105*(1-cos(w))/1.7,.070*sin(w)+.030*(1-cos(w))/2,-.030-.040*sin(w/2)])}N.strand(L,()=>.0145,FIL,0,7,{shade:.3});N.strand([[0,0,-.03],[s*.035,-.05,-.055],[s*.062,-.115,-.045],[s*.075,-.175,-.018]],u=>.0135-.004*u,FIL,0,7,{shade:.3})}N.ball(0,0,-.040,.030,.028,.026,FIL,0,10);const n9=decor.noeud=group(world);N.build(n9,{material:mat});n9.matrixAutoUpdate=false;n9.visible=false}
 coulisses.file.push(tailler)
 const filer=L=>{const A=decor.fil.geometry.attributes,P=A.position.array,N=A.normal.array;v3.set(.2,1,.13);for(let i=0;i<NF;i++){const a=L[max(0,i-1)],b=L[min(NF-1,i+1)],o=L[i];v1.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);if(v1.lengthSq()<1e-10)v1.set(0,1,0);v1.normalize();v2.crossVectors(v1,v3);if(v2.lengthSq()<1e-6)v2.set(1,0,0);v2.normalize();v3.crossVectors(v2,v1);for(let j=0;j<=CF;j++){const w=j/CF*tau,c=cos(w),n=sin(w),k=(i*(CF+1)+j)*3,x=v2.x*c+v3.x*n,y=v2.y*c+v3.y*n,z=v2.z*c+v3.z*n;P[k]=o[0]+x*.0108;P[k+1]=o[1]+y*.0108;P[k+2]=o[2]+z*.0108;N[k]=x;N[k+1]=y;N[k+2]=z}}A.position.needsUpdate=A.normal.needsUpdate=true}
 const repere=(S,g,o=m1)=>{const p=S.lui;if(O.S&&O.S===S.F)return o.copy(g?S.F.W1:S.F.W0);if(!g)return o.copy(p.body.matrixWorld);return o.makeTranslation(0,-O.TETE,0).premultiply(p.face.matrixWorld)}
 const tenir=S=>{for(const g of [0,1]){const m=decor.points[g];if(!m.visible)continue;repere(S,g,m.matrix);m.matrixWorldNeedsUpdate=true}const n=decor.noeud;if(n.visible){const o=S.K[S.K.length-1],k=max(.001,S.tn||0);repere(S,o.g,n.matrix);const Y=o.t[1],F9=o.t[0];m2.set(k,0,0,0, 0,Y*k,o.n[1]*-k,o.p[1]+o.t[1]*.03, 0,-F9*k,o.n[0]*k,-(o.p[0]+o.t[0]*.03), 0,0,0,1);n.matrix.multiply(m2);n.matrixWorldNeedsUpdate=true}},m2=new T.Matrix4()
 listeners.push((name,e)=>{if(name==='draw'&&E.en?.K)tenir(E.en)})
 const lieu=(S,i,h,o)=>{const q=S.K[clamp(i,0,S.K.length-1)];o.set(...ou(q,0,0,h));return o.applyMatrix4(repere(S,q.g))}
 const viser=(v,w,o)=>{const x=w.x-v.x,z=w.z-v.z,c=cos(v.h),n=sin(v.h);o[0]=(x*c-z*n)/TAILLE;o[1]=(w.y-v.floor-(v.haut||0))/TAILLE;o[2]=(x*n+z*c)/TAILLE;const l=hypot(o[0],o[1]-1.02,o[2]),k=l>.62?.62/l:1;o[0]*=k;o[1]=1.02+(o[1]-1.02)*k;o[2]*=k;return o}
 const T0={voit:1.35,range:1.45,ferme:.95,noeud:1.35}
 function debut(S){
  const p=S.lui=S.p,F=S.F=O.S,e=F.sol9.elements,h=S.h9=F.h9,g=porte(21),hg=atan2(g.x-p.x,g.z-p.z);S.vols=[];S.gens=Va.L;S.capv=h+PI;S.o9=[e[12],e[13],e[14]]
  S.P=(x,z)=>[S.o9[0]+x*cos(h)+z*sin(h),S.o9[2]-x*sin(h)+z*cos(h)]
  S.role(S.g,[['va',3.6],['attend',99]]);S.role(p,[['couche38',99]]);S.mine='sonne';S.chute=[...S.P(0,-1.3),4.1]
  const L=min(10.5,hypot(g.x-p.x,g.z-p.z)-1);Va.L.forEach((v,i)=>{const e9=(i?1:-1)*.55;Object.assign(v,{x:p.x+sin(hg)*(L+i*.5)+e9*cos(hg),z:p.z+cos(hg)*(L+i*.5)-e9*sin(hg),h:hg,vit:3.2,pas:1,haut:0,roulis:0});v.floor=level(v.x,v.z);v.g.visible=true;S.objets.push(v.g)})
  const cote=v=>(v.x-S.o9[0])*cos(h)-(v.z-S.o9[2])*sin(h);S.duo=cote(Va.L[0])>cote(Va.L[1])?[Va.L[1],Va.L[0]]:[Va.L[0],Va.L[1]];S.versLui=[-1,1].map(s=>atan2(s*cos(h),-s*sin(h)));S.place=[-1,1].map((s,i)=>{const [x,z]=S.P(s*1.34,.34);return {x,z,h:S.versLui[i]}})
  S.ira=(v,u9)=>{const i=S.etat==='vient'?S.duo.indexOf(v):-1;return i<0?null:S.place[i]}
  const G=geometries(F);S.K=[];G.forEach((q,g9)=>{const m=decor.points[g9];m.geometry.dispose();m.geometry=q.g;m.geometry.setDrawRange(0,0);m.visible=true;S.objets.push(m);q.P.forEach(o=>S.K.push({...o,g:g9}))});S.nb=G.map(q=>q.P.length);S.par=G.map(q=>q.pas);decor.noeud.visible=false;S.tn=0;S.objets.push(decor.aiguille,decor.fil,decor.noeud)
  {let u=0;const n=S.K.length;S.tc=[0];for(let i=0;i<n;i++){u+=mix(.40,.125,clamp(i/(n*.62))**.7);S.tc.push(u)}}
  S.etat='vient';S.quand=0;S.cousus=0
  let o=null;for(const [x,z] of [[.35,3.5],[-.35,3.5],[1.2,3.2],[-1.2,3.2],[2.0,2.6],[-2.0,2.6],[2.6,1.2],[-2.6,1.2]]){const [X,Z9]=S.P(x,z);if(hypot(X,Z9)<16.5&&abs(level(X,Z9)-level(p.x,p.z))<.08){o={x:X,z:Z9};break}}if(o)but(S,S.g,o.x,o.z,null,2.2)
  fatal.degager?.([[-.9,-3.4],[0,-3.8],[.9,-3.4]].map(([x,z])=>[...S.P(x,z),...S.P(0,.4)]),1.35);fatal.degager?.([[...S.P(-2.0,.3),...S.P(-.9,.3)],[...S.P(2.0,.3),...S.P(.9,.3)],[...S.P(-1.5,1.3),...S.P(1.5,1.3)]],.85)
 }
 const suite=(S,k,coupe)=>{S.etat=k;S.quand=S.X;if(coupe)S.reste=0}
 function pas(S,X,d){
  const p=S.lui,F=S.F,e=S.etat,u=S.X-S.quand,Q=[{},{}],duo=S.duo;if(S.ecu9!==undefined)F.large=.74*ease(clamp((S.X-S.ecu9)/.42));S.mine=e==='vient'?(X<1.6?'sonne':'surpris'):e==='ferme'||e==='noeud'?'dents':'surpris';S.trem=max(0,(S.trem||0)-d*3);if(S.palA&&S.palA<17)S.palA=17;if(typeof faille==='object'&&faille.actif)faille.reste=max(faille.reste,3)
  ouvrir(S,d,S.X<2.4||S.etat==='part'&&duo.some(v=>hypot(v.x,v.z)>11&&v.g.visible));decor.aiguille.visible=false;decor.fil.visible=false
  if(e==='vient'){let la=0;duo.forEach((v,i)=>{if(aller(v,S.place[i].x,S.place[i].z,3.4,d,S.place[i].h))la++;v.foulee=.42});{const s=O.S===F&&F.W0?[0,1].find(k=>F.D[k].armes.some(q=>q.ecu)):undefined,v=s===undefined?null:duo[s];if(v&&hypot(v.x-S.place[s].x,v.z-S.place[s].z)<1.0)S.une('ecu',S.X,()=>{S.ecu9=S.X;son('racle',p)||foley(900,300,.3,.12);fight.clink?.(.5,'arme')})}
   if(la===2&&u>.3||X>8.5)suite(S,'voit')}
  else if(e==='voit'){
   duo.forEach((v,i)=>{v.vit=0;aller(v,v.x,v.z,0,d,S.place[i].h)});const k=etape(.05,.35,u)*(1-etape(.95,1.25,u)),k2=etape(.45,.80,u);Object.assign(Q[0],{mgx:-.13,mgy:mix(.62,1.38,k),mgz:mix(-.05,-.40,k),mdx:.13,mdy:mix(.62,1.38,k),mdz:mix(-.05,-.40,k),try:.55*k,trx:-.10*k,cgx:-.8,cdx:.8,bouche:.5*k,sourcil:.8,clin:k>.6?1:0})
   Object.assign(Q[1],{mdx:mix(.34,.26,k2),mdy:mix(.62,1.62,k2),mdz:mix(.10,-.24,k2),cdx:1,cdy:.1,mgx:-.34,mgy:.72,mgz:-.10,trx:-.16*k2,sourcil:.6,bouche:.18+.4*k2});if(u>.45){aiguilleEnMain(S,duo[1],Q[1],.62);S.une('sort',S.X,()=>{fight.remue?.('tinte',p,1)||tone(1700,1500,.3,'triangle',.05);son('manche',duo[1])})}
   if(u>T0.voit)suite(S,'range',true)}
  else if(e==='range'){
   const k=clamp(u/(T0.range-.12)),n=entrailles.on&&F.te!==undefined?entrailles.ranger(F,k)||0:0;if(n>(S.mis||0)){S.mis=n;son('goutte',p)||foley(600,200,.05,.14);if(n%2)fight.remue?.('succion',p,0)}
   duo.forEach((v,i)=>{v.vit=0;const w=u*9.5+i*2.2,b=sin(w),c=sin(w+1.4),[x,z]=S.P((i?1:-1)*1.12,.30);v.x=mix(v.x,x,min(1,d*7));v.z=mix(v.z,z,min(1,d*7));v.h=S.versLui[i];Object.assign(Q[i],{urx:.42+.12*b,brx:.16,py:-.09,trx:.12,mgx:-.20,mgy:.72+.24*b,mgz:-.42-.05*c,mdx:.20,mdy:.72+.24*c,mdz:-.42-.05*b,cgx:-.8,cdx:.8,bouche:.2,sourcil:-.3})});if(u>T0.range)suite(S,'ferme')}
  else if(e==='ferme'){
   const k=clamp(u/.62),r=k<1?k*k*(3-2*k):1+.10*Math.exp(-(u-.62)*9)*sin((u-.62)*30),f=etape(0,.16,u)*(1-etape(.72,.92,u));O.refermer(F,min(1,r));duo.forEach((v,i)=>{const s=i?1:-1,[x,z]=S.P(s*mix(1.12,.80,k),.34);v.x=x;v.z=z;v.h=S.versLui[i];v.vit=.5*(1-k);Object.assign(Q[i],{urx:.62*f,brx:.34*f,py:-.14*f,trx:-.10*f,mgx:-.24,mgy:mix(.70,.60,f),mgz:-.44,mdx:.24,mdy:mix(.70,.60,f),mdz:-.44,cgx:-.7,cdx:.7,bouche:.35,clin:k>.4&&k<1?.95:0,sourcil:-.8})})
   if(u>.02)S.une('pousse',S.X,()=>{son('pese',p)||foley(200,80,.3,.2)});if(u>.60)S.une('clac',S.X,()=>{O.refermer(F,1);son('rebond',p,1)||boum(110,.2,.3);fight.remue?.('succion',p,2);voix(p,'han',.5);S.trem=.8;secousse(.7);clameur(.9);poussiere(...S.P(0,.4),{n:9,v:1.5,taille:.26,force:.45,haut:.5,rayon:.7})});if(u>T0.ferme){O.refermer(F,1);suite(S,'coud',true)}}
  else if(e==='coud')coudre(S,Q,d,u)
  else if(e==='noeud'){
   const n=S.K.length-1,tire=etape(.10,.55,u)*(1-etape(.80,1.05,u)),P=lieu(S,n,.05,v4);duo.forEach((v,i)=>{const s=i?1:-1;v.vit=0;v.h=S.versLui[i];v2.set(P.x,P.y+.10+.10*tire,P.z);const [x,z]=S.P(s*mix(.34,.62,tire),S.zt);v2.x=x;v2.z=z;const m=viser(v,v2,[0,0,0]);Object.assign(Q[i],{mgx:m[0]-.05,mgy:m[1],mgz:m[2],mdx:m[0]+.05,mdy:m[1]+.04,mdz:m[2],cgx:-.8,cdx:.8,urx:.30-.70*tire,brx:.10-.2*tire,py:-.08*tire,trx:.05,bouche:tire>.4?.4:.15,clin:tire>.5?.9:0,sourcil:-.6});S.bout??=[V(),V()];S.bout[i].copy(v2)})
   {const a9=S.bout[0],b9=S.bout[1],L=[];for(let i=0;i<NF;i++){const t9=i/(NF-1),c=1-abs(2*t9-1);L.push([mix(a9.x,b9.x,t9),mix(a9.y,b9.y,t9)-(a9.y-P.y+.02)*c**(2-tire),mix(a9.z,b9.z,t9)+(P.z-mix(a9.z,b9.z,t9))*c])}if(u<.92){filer(L);decor.fil.visible=true}}
   if(u>.12)S.une('serre',S.X,()=>{son('fil',p);voix(p,'han',.4)});if(u>.55)S.une('serre2',S.X,()=>son('fil',p))
   if(u>.86){S.une('noeud',S.X,()=>{decor.noeud.visible=true;S.pop=S.X;son('cueille',p)||tone(500,1200,.06,'triangle',.2);son('ciseaux',p);clameur(.8)});const w=S.X-S.pop;S.tn=1-Math.exp(-w*9)*cos(w*26)}
   if(u>T0.noeud){S.tn=1;suite(S,'reveil',true);reveiller(S)}}
  else if(e==='reveil'){
   S.tn=mix(S.tn,1,min(1,d*8));duo.forEach((v,i)=>{const s=i?1:-1,[x,z]=S.P(s*1.42,-.10),la=aller(v,x,z,2.0,d,S.capv+PI-s*.30);if(la||u>.7){v.vit=0;v.h+=angleDiff(S.capv+PI-s*.30,v.h)*min(1,d*8);const k=etape(.75,1.05,u)*(1-etape(2.5,2.9,u)),r=etape(3.0,3.3,u)*(1-etape(4.1,4.5,u));Object.assign(Q[i],{mgx:mix(-.36,-.62,k),mgy:mix(.62,1.32,k),mgz:mix(-.05,-.16,k),mdx:mix(.36,.62,k),mdy:mix(.62,1.32,k),mdz:mix(-.05,-.16,k),cgx:-1,cdx:1,cgy:-.4,cdy:-.4,urx:.75*r,trx:-.06*k+.25*r,bouche:.15+.45*k,clin:k>.5?.7:0,sourcil:.6*k});if(i&&k<.3&&r<.3)aiguilleEnMain(S,v,Q[1],.0)}})
   if(u>1.0)S.une('tada',S.X,()=>{fight.remue?.('tinte',p,1);clameur(1.6);cheer(1.4);tribunes.ola.prete=0;tribunes.lancerOla?.()});if(u>4.8)suite(S,'part')}
  else if(e==='part'){const g=porte(24);duo.forEach((v,i)=>{if(!v.g.visible)return;v.haut=0;const s=i?.5:-.5;aller(v,g.x+s*cos(gateAngle),g.z-s*sin(gateAngle),2.5,d);v.foulee=.36;if(hypot(v.x,v.z)>21.5)v.g.visible=false;if(i)Object.assign(Q[1],{mdx:.40,mdy:1.02,mdz:-.16,cdx:1,cdy:-.4});else if(X*.6%3>1.7)Object.assign(Q[0],{mdx:.40,mdy:1.36+.05*sin(X*12),mdz:-.12,bouche:.4})});if(duo[1].g.visible)aiguilleEnMain(S,duo[1],Q[1],-.35)}
  if(e==='reveil'||e==='part')p.regard18=null;else{const w=S.X*2.1,cote=e==='coud'&&S.na?clamp(((S.na.x-S.o9[0])*cos(S.h9)-(S.na.z-S.o9[2])*sin(S.h9))*1.5,-.85,.85):e==='noeud'?0:.75*sin(w),k=S.yeux??=[0,0];k[0]=mix(k[0],cote,min(1,d*14));k[1]=mix(k[1],e==='noeud'?.25:-.70,min(1,d*8));p.regard18=[k[0],k[1],k[0],k[1],0]}
  apparat.tremble=max(apparat.tremble||0,S.trem);duo.forEach((v,i)=>vivre(v,d,Q[i]))
 }
 function aiguilleEnMain(S,v,Q,penche){const a=decor.aiguille;mainDe(v,Q.mdx??.36,Q.mdy??.62,Q.mdz??-.05,v1);a.quaternion.setFromEuler(e9.set(PI-penche,v.h,.12,'YXZ'));v2.set(0,-.42,0).applyQuaternion(a.quaternion);a.position.copy(v1).add(v2);a.visible=true}
 function coudre(S,Q,d,u){
  const p=S.lui,n=S.K.length,tc=S.tc;let i=S.cousus;while(i<n&&u>=tc[i+1])i++;const j=min(i,n-1),t9=i>=n?1:clamp((u-tc[j])/(tc[j+1]-tc[j])),s=j%2?1:-1,PIQ=.44
  const faits=i>=n?n:j+(t9>PIQ?1:0);if(faits>(S.vus9||0)){S.vus9=faits;for(const g of [0,1])decor.points[g].geometry.setDrawRange(0,clamp(faits-(g?S.nb[0]:0),0,S.nb[g])*S.par[g]);son('pique',p)||foley(2600,900,.04,.14);if(faits%3===1||tc[j+1]-tc[j]>.22)son('fil',p);if(faits%4===2)voix(p,'han',.22);S.trem=max(S.trem,.12)}S.cousus=min(i,n)
  const place=(k,s9,o)=>{lieu(S,k,.0,v1);const x=v1.x-S.o9[0],z=v1.z-S.o9[2],h=S.h9,az=x*sin(h)+z*cos(h);S.zt=az;const [X,Z9]=S.P(s9*.60,az);return o.set(X,max(v1.y+.16,S.o9[1]+.62),Z9)},A=place(j-1<0?0:j-1,s,S.ma??=V()),B=place(j,-s,S.mb??=V()),C=lieu(S,j,-.05,v4),N=v3
  if(t9<PIQ){const k=t9/PIQ,w=k*k;N.set(mix(A.x,C.x,w),mix(A.y,C.y,k)+.34*sin(PI*k)*(1-k*.4),mix(A.z,C.z,w))}else{const k=(t9-PIQ)/(1-PIQ),w=1-(1-k)*(1-k);N.set(mix(C.x,B.x,w),mix(C.y,B.y,w)+.40*sin(PI*k),mix(C.z,B.z,w))}
  S.na??=N.clone();v2.copy(N).sub(S.na);if(v2.lengthSq()>1e-7){v2.normalize();S.dir=S.dir?S.dir.lerp(v2,.45).normalize():v2.clone()}S.na.copy(N);const a=decor.aiguille,D9=S.dir||v2.set(0,-1,0);a.quaternion.setFromUnitVectors(v1.set(0,-1,0),D9);a.position.copy(N).addScaledVector(D9,.10);a.visible=true
  {const q=lieu(S,max(0,faits-1),.02,v1),x0=q.x,y0=q.y,z0=q.z,X=a.position.x-D9.x*.60,Y=a.position.y-D9.y*.60,Z9=a.position.z-D9.z*.60,l=hypot(X-x0,Y-y0,Z9-z0),mou=.10+.12*max(0,.7-l),L=[];for(let k=0;k<NF;k++){const w=k/(NF-1);L.push([mix(x0,X,w)+.03*sin(w*9+u*7)*sin(PI*w),mix(y0,Y,w)-mou*4*w*(1-w)+.10*sin(PI*w),mix(z0,Z9,w)])}if(faits>0){filer(L);decor.fil.visible=true}}
  S.duo.forEach((v,k)=>{const s9=k?1:-1,moi=s9===(t9<PIQ?s:-s);lieu(S,min(n-1,j+(t9>.5?1:0)),0,v1);const x=v1.x-S.o9[0],z=v1.z-S.o9[2],az=x*sin(S.h9)+z*cos(S.h9),[X,Z9]=S.P(s9*1.02,az),dx=X-v.x,dz=Z9-v.z,l=hypot(dx,dz);v.x+=dx*min(1,d*9);v.z+=dz*min(1,d*9);v.h=S.versLui[k]+.0;v.vit=0;v.haut=.035*abs(sin(u*11+k*1.5))*clamp(l*6);const m=viser(v,moi?v2.copy(N):v2.copy(k===(s>0?1:0)?A:B),[0,0,0]);
   Object.assign(Q[k],{urx:.22+.10*(moi?1:0),brx:.08,py:-.04,trx:.10,try:0,mgx:m[0]-.09,mgy:m[1]-.02,mgz:m[2],mdx:m[0]+.07,mdy:m[1]+.02,mdz:m[2],cgx:-.8,cdx:.8,cgy:-.2,cdy:-.2,bouche:moi?.30:.16,sourcil:.3,clin:0})})
  S.mine=t9>PIQ&&t9<PIQ+.3?'dents':'surpris';if(i>=n&&u>tc[n]+.12)suite(S,'noeud')}
 function reveiller(S){const p=S.lui,F=S.F,A=F?.D?.flatMap(o=>o.armes)||[],e=A.find(q=>q.ecu&&q.libre!==undefined);if(e){e.x.updateWorldMatrix?.(true,false);m1.copy(e.x.matrixWorld)}if(O.S===F)O.finir()
  if(e&&p.shield?.visible&&p.ecu!==false){p.shield.updateWorldMatrix(true,false);m3.copy(p.shield.matrixWorld).invert();const deja=heap.length;p.ecu=false;signal('shield',{p,h:p.h+PI/2});p.shield.visible=false;const o=heap.length>deja&&heap[heap.length-1];if(o?.quoi==='ecu'){o.g.updateMatrix();m1.multiply(m3.multiply(o.g.matrix)).decompose(o.g.position,o.q,v1);o.g.quaternion.copy(o.q);o.v.set(0,0,0);o.w.set(0,0,0);o.bounce=2}}
  E.outils.deposer(p);p.sonne=0;S.role(p,[['couture38',5.4],['moue',11],['applaudit',7]],2);S.role(S.g,[['attend',.8],['leve',3.6],['repos',6],['attend',99]]);voix(p,'aie',.6);foley(400,150,.2,.2);S.trem=.4}
 agonie.poses.couture38=(p,o,A9,d)=>{agonie.poses.assis(p,o,A9,d);const x=A9.x38=(A9.x38||0)+min(d||0,.05),b=etape(.55,1.0,x)*(1-etape(2.5,2.9,x)),t9=etape(2.7,3.2,x)*(1-etape(4.7,5.1,x));q1.setFromEuler(e9.set(-.34*b+.07*t9+.03*sin(x*2.3),.13*sin(x*3.1)*b+.05*sin(x*1.3),.05*t9,'YXZ'));o.h.slerp(q1,etape(.05,.45,x))
  if(b>.01||t9>.01){const {ici}=empoigne.outils;for(const i of [0,1]){const s=i?1:-1;if(p.hands[i].perdu)continue;ici(v1,s*.30,.74+.05*sin(x*7+i*2),-.44);o.M[i].lerp(v1,b*.9)}if(!p.hands[1].perdu){ici(v1,.10,1.42+.02*sin(x*9),-.50);o.M[1].lerp(v1,t9)}}}
 E.actes.couche38={pas(S,p){p.mine9=S.mine||'sonne';p.sonne=S.mine==='sonne'?t+.4:0}};E.actes.couche38.nom='couche38'
 E.actes.couture38={debut(S,p){auSol(p,'couture38',.6)},pas(S,p,x){p.mine9=x<.6?'sonne':x<2.6?'surpris':x<4.6?'dents':'sourire'}};E.actes.couture38.nom='couture38'
 const faux=(S,x,z,y=0)=>{const [X,Z9]=S.P(x,z);return [{x:X,z:Z9,h:0,floor:S.o9[1]+y,os:1}]}
 const eux=S=>S.duo.filter(v=>v.g.visible&&hypot(v.x-S.lui.x,v.z-S.lui.z)<3.2).map(v=>[v]),large=(k,f)=>{f.ecart=k;return f}
 const plans=[[9,large(.6,(S,u)=>({L:[[S.lui],...(S.etat==='vient'?[faux(S,-1.34,.34),faux(S,1.34,.34)]:eux(S))],az:S.capv+mix(.42,.20,u),D:mix(5.0,4.2,u),y:2.1,vise:.55,f:40}))],
  [9,large(.6,(S,u)=>({L:[[S.lui],...eux(S)],az:S.capv+mix(-.24,.08,u),D:mix(3.9,3.5,u),y:2.5,vise:.45,f:40}))],
  [14,large(.6,(S,u,x)=>{const k=clamp((S.zt??0)/1.15);return {L:[...eux(S),faux(S,0,mix(-.25,.95,k),-.75)],az:S.capv+mix(.36,-.24,ease(clamp(x/4.2))),D:mix(3.2,2.8,k),y:mix(2.0,2.3,k),vise:mix(.55,.70,k),f:40}})],
  [6.4,(S,u)=>({L:[[S.lui],...eux(S)],az:S.capv+mix(-.22,.16,u),D:mix(4.4,3.7,u),y:1.25,vise:.75,f:40})],
  [5.4,(S,u)=>({L:[[S.lui]],az:S.capv+mix(.34,.10,u),D:mix(2.9,2.5,u),y:1.15,vise:.85,f:38})],[6,Vu.large()],[6,Vu.haut({k:.1})]]
 const fin=S=>{finPorte(S);if(S.lui)S.lui.regard18=null;for(const m of [...decor.points,decor.aiguille,decor.fil,decor.noeud])if(m)m.visible=false;if(S.F&&O.S===S.F)O.finir();for(const v of Va.L){v.haut=0;v.roulis=0}},veut=C=>Z.on&&decor.noeud&&valets.pret&&O.S?.W0&&O.S.p===C.p&&C.p.root.visible&&!C.p.sanstete11&&remede.libre({x:O.S.W0.elements[12],z:O.S.W0.elements[14]},O.S.h9,[[-1.34,.34],[1.34,.34],[-1,1.1],[1,1.1],[-1.4,-.1],[1.4,-.1]])?40:0
 Object.assign(E.scenes,{cousu:{pour:'v',titre:'Cousu main',quand:veut,debut,pas,fin,plans,boucle:3},recousu:{pour:'d',titre:'Recousu, comme neuf',quand:veut,debut,pas,fin,plans,boucle:3}})
}
//@@ bouchon.js
'use strict'
const bouchon={on:true}
if(!R.software&&typeof remede==='object'&&remede.outils){
 const Z=bouchon,E=epilogue,Va=valets,{TAILLE,vivre,aller,porte,ouvrir,finPorte}=Va.outils,{auSol,but,nuage,plans:Vu}=E.outils,{alea,poussiere,clameur,boum,secousse}=apparat.outils,{etape,son,voix,sansNeige,mainDe,cote9,champ}=remede.outils,{repere,ici,vers,tourne}=empoigne.outils
 const v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler(),m1=new T.Matrix4(),haut9=V(0,1,0),decor=Z.decor={L:[null,null]},TROU=.30
 function tailler(){
  const M=new Mason();M.lathe(0,0,0,[[0,-.195],[.080,-.193],[.090,-.172],[.096,-.02],[.106,.014],[.140,.040],[.151,.084],[.137,.128],[.092,.156],[0,.165]],0xe39a4a,0,20);M.lathe(0,0,0,[[.142,.070],[.153,.082],[.140,.128],[.094,.160],[0,.170]],0xf0b93a,0,20);M.lathe(0,0,0,[[.060,.166],[.058,.174],[0,.177]],0xc0242c,0,18);M.glaze(0,(x,y,z)=>{const k=x=>{const s=sin(x)*43758.5;return s-Math.floor(s)},a=k(Math.round(x*46)*12.9+Math.round(y*46)*78.2+Math.round(z*46)*37.7);return y>.064?1:(y<-.02?.94:1.06)*(a>.84?.66:a>.66?.86:1)})
  const mat=sansNeige({});for(const i of [0,1]){const m=decor.L[i]=new T.Mesh(M.geometry(),mat);m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;m.visible=false;m.name='bouchon38';world.add(m)}}
 coulisses.file.push(tailler)
 agonie.poses.perce38=(p,o,A9,d)=>{const N=A9.perce;repere(p,p.h);d=min(d||0,.05);N.x+=d;{const f=(-N.lean*190-N.vl*15)*d;N.vl+=f;N.lean+=N.vl*d}const r=sin(N.x*2.2),l=clamp(N.lean,-.42,.42)
  ici(o.b,0,.34,.16+.10*l);tourne(o.q,.13+l-.02*r,0,.015*r);o.k.copy(tourne(q1,.10+.35*l,0,0));for(let i=0;i<3;i++)N.t[i]+=(N.tete[i]-N.t[i])*min(1,d*9);o.h.setFromEuler(e9.set(N.t[0]-.35*l,N.t[1],N.t[2],'YXZ'))
  for(const i of [0,1]){const s=cote9(i);ici(o.P[i],s*.29,.151,-.42+(i?.03:0)+(l<0?.0:.05*l));vers(o.G[i],s*.3,1,-.3);tourne(o.F[i],.15+.5*max(0,l),-s*.3,0);if(p.hands[i].perdu)continue;const lib=i===(p.gaucher?0:1);v1.set(s*.50,.30,-.30);if(lib&&N.doigt>.01){v2.set(.03,TROU+.02*sin(N.x*13),-(A9.devant||.36)-.10).applyQuaternion(o.q).add(o.b);ici(o.M[i],s*.50,.30,-.34).lerp(v2,N.doigt)}else ici(o.M[i],s*(.50+.16*abs(l)),.30+.22*abs(l),-.34-.10*l);vers(o.C[i],s*.9,-.2,.4)}}
 E.actes.perce38={debut(S,p){const T8=p.trou36?.L,A=p.agonie;if(A){A.perce??={x:0,lean:0,vl:0,t:[.2,0,0],tete:[0,0,0],doigt:0};A.devant=abs(T8?.[0]?.position.z??.36)}auSol(p,'perce38',.75);p.sonne=0},pas(S,p){p.mine9=S.bo?.mine||'surpris'}};E.actes.perce38.nom='perce38'
 const bord=(p,k,dehors,o)=>{const L=p.trou36?.L,z=L?.[k]?.position.z??(k?.34:-.36),s=k?1:-1;p.body.updateWorldMatrix(true,false);o.set(0,TROU,z+s*(dehors+(k&&p.cape?.visible?.05:0))).applyMatrix4(p.body.matrixWorld);return o},sens=(p,k,o)=>o.set(0,0,k?1:-1).transformDirection(p.body.matrixWorld)
 const viser=(v,w,o)=>{const x=w.x-v.x,z=w.z-v.z,c=cos(v.h),n=sin(v.h);o[0]=(x*c-z*n)/TAILLE;o[1]=(w.y-v.floor-(v.haut||0))/TAILLE;o[2]=(x*n+z*c)/TAILLE;return o}
 const T0={voit:2.7,pousse:1.0,vol:1.45,regard:1.15,deux:1.55,tenue:1.55,tada:1.8}
 function debut(S){
  const p=S.lui=S.p,h=p.h,g=porte(21),hg=atan2(g.x-p.x,g.z-p.z),o=S.bo={de:0,mine:'sonne',tour:0,lances:[null,null],chutes:[-9,-9],mis:[0,0]};S.gens=Va.L;S.etat='vient';const c=cos(h),n=sin(h);o.P=(x,z)=>[p.x+x*c+z*n,p.z-x*n+z*c];o.caps=[h+PI,h]
  S.role(S.g,[['va',3.4],['attend',99]]);S.role(p,[['couche',1.15],['perce38',99]])
  const L=min(10.5,hypot(g.x-p.x,g.z-p.z)-1);Va.L.forEach((v,i)=>{const e9=(i?1:-1)*.55;Object.assign(v,{x:p.x+sin(hg)*(L+i*.5)+e9*cos(hg),z:p.z+cos(hg)*(L+i*.5)-e9*sin(hg),h:hg,vit:3.2,pas:1,haut:0,roulis:0});v.floor=level(v.x,v.z);v.g.visible=true;S.objets.push(v.g)});S.objets.push(...decor.L)
  const dev=v=>(v.x-p.x)*n+(v.z-p.z)*c;o.duo=dev(Va.L[0])<dev(Va.L[1])?[Va.L[0],Va.L[1]]:[Va.L[1],Va.L[0]];o.loc=[[.04,-.98],[.20,1.16]];o.place=o.loc.map(([x,z],i)=>{const [X,Z9]=o.P(x,z);return {x:X,z:Z9,h:o.caps[i]+(i?.17:-.04)}});S.ira=v=>{const i=S.etat==='vient'?o.duo.indexOf(v):-1;return i<0?null:o.place[i]}
  const cote=[1,-1].sort((u,w)=>abs(angleDiff(h+u*PI/2,S.cap))-abs(angleDiff(h+w*PI/2,S.cap)))[0];S.capv=h+PI-cote*(PI/2-.20);o.vue=angleDiff(S.capv+PI,h)*.76;o.cote=cote;S.chute=[p.x+sin(S.capv)*2,p.z+cos(S.capv)*2,3.2];let b=null;for(const w of [2.35,2.05,1.70,-2.5,2.7,-2.1,0]){const x=p.x-sin(S.capv)*2.3-cote*w*cos(S.capv),z=p.z-cos(S.capv)*2.3+cote*w*sin(S.capv);if(hypot(x,z)<16.5&&abs(level(x,z)-level(p.x,p.z))<.08){b={x,z};break}}if(b)but(S,S.g,b.x,b.z,null,2.2)
  S.degage9=()=>{champ(p.x,p.z,S.capv);fatal.degager?.([[...o.P(0,-2.2),...o.P(0,2.3)]],.75)};S.degage9()
 }
 const suite=(S,k,coupe)=>{S.etat=k;S.bo.de=S.X;if(coupe){S.reste=0;S.degage9()}}
 const planter=(p,k,m,e)=>{bord(p,k,e,m.position);sens(p,k,v4);m.quaternion.setFromUnitVectors(haut9,v4);m.visible=true}
 const enMain=(v,m,x,y,z)=>{mainDe(v,x,y,z,m.position);v4.set(sin(v.h),.12,cos(v.h)).normalize();m.quaternion.setFromUnitVectors(haut9,v4);m.visible=true}
 function voler(S,k,u){const o=S.bo,p=S.lui,v=o.duo[k],m=decor.L[0],f=o.vol??={de:bord(p,k,.02,V()).clone(),w:alea(8,14)};mainDe(v,0,1.30,-.40,v1);const T1=.13;if(u<T1){const t9=u/T1;m.position.copy(f.de).lerp(v1,t9);sens(p,k,v4);m.quaternion.setFromUnitVectors(haut9,v4)}
  else{f.choc??=v1.clone();const x=u-T1,b=k?1:-1,y9=v.floor+.13;let y=f.choc.y+3.2*x-6.2*x*x;const pose=y<y9;if(pose){y=y9;f.pose??=x}const t9=min(x,f.pose??x),[dx,dz]=[sin(p.h)*b,cos(p.h)*b],l=-.55*t9+.10,lat=.50*t9;m.position.set(f.choc.x+dx*l+cos(p.h)*lat,y,f.choc.z+dz*l-sin(p.h)*lat);q1.setFromAxisAngle(v3.set(cos(p.h),.2,-sin(p.h)).normalize(),t9*f.w);m.quaternion.copy(q1).multiply(q2.setFromUnitVectors(haut9,v4.set(0,0,1)));if(pose)S.une('sol'+o.tour,S.X,()=>{foley(900,300,.06,.2);son('froisse',p)})}
  m.visible=true;if(u>=T1)S.une('front'+o.tour,S.X,()=>{o.chutes[k]=S.X;boum(190,.16,.4);foley(1700,500,.06,.4);if(typeof poings26==='object')poings26.jouer?.('gifle',{x:v.x,z:v.z,gain:.7});clameur(1);cheer(1);secousse(.35);grains?.jette&&[...Array(9)].forEach(()=>grains.jette(1,v1.x,v1.y,v1.z,alea(-1.4,1.4),alea(.4,2),alea(-1.4,1.4),alea(.05,.09),alea(.35,.6),0xffd45a))})}
 function sonner(S,k,Q){const o=S.bo,v=o.duo[k],x=S.X-o.chutes[k];if(x>1.75)return 0;const t9=clamp(x/.42),leve=etape(1.15,1.70,x),b=(1-leve)*etape(.10,.40,x),s=k?1:-1,L=.50*ease(t9)*(1-leve),[X,Z9]=o.P(o.loc[k][0],o.loc[k][1]+s*L);v.x=X;v.z=Z9;v.vit=0;v.h=o.place[k].h;v.haut=t9<1?.22*4*t9*(1-t9)*.8:0
  if(x>.40)S.une('assis'+o.tour,S.X,()=>{foley(280,80,.16,.28);nuage(v,6,1.4,.26)});Object.assign(Q[k],{assis:b,py:-.31*b,pgz:-.2*b,pdz:-.2*b,urx:-.34*(1-t9)-.08*b,trx:-.30*(1-etape(.2,.6,x)),mgx:-.36,mgy:mix(.62,.40,b),mgz:mix(-.05,.24,b),mdx:mix(.36,.06,etape(.45,.7,x)),mdy:mix(.62,1.22,etape(.45,.7,x)),mdz:mix(-.05,-.42,etape(.45,.7,x)),cdx:.9,cdy:-.3,bouche:x<.5?.6:.2,clin:x<.8?.95:.3,sourcil:x<.6?.9:-.6});return 1}
 function pas(S,X,d){
  const p=S.lui,o=S.bo,A=p.agonie,N=A?.perce,duo=o.duo,Q=[{},{}],u=S.X-o.de,e=S.etat,[m0,m9]=decor.L;S.trem=max(0,(S.trem||0)-d*3);if(S.palA&&S.palA<20)S.palA=20;ouvrir(S,d,S.X<2.4||e==='part'&&duo.some(v=>hypot(v.x,v.z)>11&&v.g.visible));m0.visible=m9.visible=false
  const face=k=>{const v=duo[k];v.h+=angleDiff(o.place[k].h,v.h)*min(1,d*9);v.vit=0;v.x+=(o.place[k].x-v.x)*min(1,d*8);v.z+=(o.place[k].z-v.z)*min(1,d*8);v.haut=0},pousser=(k,f)=>{const v=duo[k];bord(p,k,mix(.42,.10,f),v2);const m=viser(v,v2,[0,0,0]);Object.assign(Q[k],{urx:.16+.44*f,brx:.10+.22*f,py:-.10*f-.04,trx:-.08,mgx:m[0]-.09,mgy:m[1]-.03,mgz:m[2]+.10,mdx:m[0]+.09,mdy:m[1]+.03,mdz:m[2]+.10,cgx:-.8,cdx:.8,cgy:-.3,cdy:-.3,bouche:.28,sourcil:-.7,clin:f>.55&&f<1?.9:0})}
  if(e==='vient'){let la=0;duo.forEach((v,i)=>{if(aller(v,o.place[i].x,o.place[i].z,3.4,d,o.place[i].h))la++;v.foulee=.42});o.mine=X<1.7?'sonne':'surpris';if(N){N.tete=[-.38*etape(1.8,2.2,X),.45*o.vue*etape(1.8,2.2,X),.05];N.doigt=etape(2.2,2.7,X)}if(la===2&&X>2.6||X>8.5)suite(S,'voit',true)}
  else if(e==='voit'){
   face(0);face(1);const k=etape(.10,.50,u)*(1-etape(1.35,1.65,u)),c9=etape(1.75,2.05,u);N.doigt=1-etape(0,.25,u);N.tete=[mix(-.34,.02,etape(1.2,1.6,u)),o.vue*mix(.45,.9,etape(1.2,1.6,u))+.22*sin(u*4)*(u<1.3?1:.3),0];duo.forEach((v,i)=>Object.assign(Q[i],{urx:.60*k,brx:.34*k,py:-.24*k,trx:-.26*k,mgx:-.30,mgy:.60,mgz:-.24*k-.05,mdx:mix(.30,.16,k),mdy:mix(.60,1.10+.05*sin(u*15+i),k*etape(.6,.8,u)),mdz:-.30*k-.05,sourcil:.8*k,bouche:.35*etape(.6,.8,u)*k,clin:0}))
   if(u>.62)S.une('coucou',S.X,()=>{voix(p,'han',.3)});if(c9>0){Object.assign(Q[0],{mdx:mix(.34,.30,c9),mdy:mix(.62,1.46,c9),mdz:mix(.16,-.20,c9),cdx:1,cdy:.1,bouche:.5*c9,sourcil:.7});if(u>1.85)enMain(duo[0],m0,.30,1.52,-.26);S.une('trouve',S.X,()=>{fight.remue?.('tinte',p,1)})}
   if(u>T0.voit){o.tour=1;suite(S,'pousse')}}
  else if(e==='pousse'){
   const k=o.tour===1?0:1,f=etape(.12,.40,u)*.45+etape(.45,.86,u)*.55,s=k?-1:1;face(0);face(1);pousser(k,f);const g=1-k;if(sonner(S,g,Q)===0)Object.assign(Q[g],{urx:.14,trx:.05,mgx:-.24,mgy:.80,mgz:-.24,mdx:.24,mdy:.80,mdz:-.24,sourcil:.5,bouche:.15})
   if(f>.02)N.vl+=s*(f<.98?1:0)*(6+3*sin(X*50))*d*(f>.4?1.6:1);N.tete=[k?-.10:.06,o.vue,0];o.mine=f>.4?'dents':'surpris';if(f<.985){planter(p,k,m0,.20*(1-etape(.40,.86,u))+.30*(1-etape(.12,.40,u))-.02)}
   if(f>.40)S.une('serre'+o.tour,S.X,()=>{son('succion',p,1);voix(p,'han',.4)});if(u>.62)S.une('grince'+o.tour,S.X,()=>son('fil',p))
   if(u>=.90){S.trem=.5;N.vl+=s*2.6;son('bouchon',p)||tone(180,720,.09,'triangle',.22);o.vol=null;poussiere(...o.P(0,k?-.5:.6),{n:5,v:1.2,taille:.14,force:.4,haut:.8,rayon:.12});suite(S,'vol')}}
  else if(e==='vol'){const k=o.tour===1?1:0,g=1-k;face(g);voler(S,k,u);if(!sonner(S,k,Q)&&u<.14)Object.assign(Q[k],{urx:.14,mgx:-.24,mgy:.80,mgz:-.24,mdx:.24,mdy:.80,mdz:-.24,sourcil:.7})
   Object.assign(Q[g],{urx:.16*(1-etape(.1,.4,u)),mgx:-.14,mgy:1.24,mgz:-.36,mdx:.14,mdy:1.24,mdz:-.36,cgx:-.8,cdx:.8,bouche:.5,sourcil:1,clin:u>.7?.5:0});N.tete=[.03,o.vue*.8+.45*sin(u*5)*Math.exp(-u*1.5),0];o.mine='surpris';if(u>T0.vol){if(o.tour===1){o.tour=2;suite(S,'pousse')}else suite(S,'regard')}}
  else if(e==='regard'){
   face(0);face(1);const k=etape(.15,.45,u),h=etape(.62,.82,u);duo.forEach((v,i)=>{const s=i?1:-1;if(sonner(S,i,Q))return;Object.assign(Q[i],{trz:.16*k*s,try:-.22*k*s,trx:.10*sin((u-.5)*18)*etape(.45,.55,u)*(1-etape(.95,1.1,u)),mdx:.26,mdy:mix(.62,1.0,h),mdz:mix(-.05,-.34,h),mgx:-.26,mgy:mix(.62,1.0,h),mgz:mix(-.05,-.34,h),sourcil:-.4,bouche:.12})});N.tete=[0,o.vue*.55+.55*sin(u*5.5),0];o.mine='surpris';if(h>.05)enMain(duo[0],m0,0,1.0,-.42);if(h>.05)enMain(duo[1],m9,0,1.0,-.42);if(u>T0.regard){o.tour=3;suite(S,'deux')}}
  else if(e==='deux'){
   const f=u<.36?.16*sin(PI*u/.36):u<.72?.16*sin(PI*(u-.36)/.36):etape(.78,.98,u)*.5+etape(1.0,1.18,u)*.5;face(0);face(1);pousser(0,f);pousser(1,f);const ou=mix(.30,-.02,u<.72?f:etape(.78,1.18,u));planter(p,0,m0,ou);planter(p,1,m9,ou);N.tete=[.08*f,o.vue,.03*sin(X*40)*f];o.mine=f>.4?'dents':'surpris'
   for(const [i,x] of [[0,.16],[1,.52]])if(u>x)S.une('compte'+i,S.X,()=>foley(420,160,.10,.22));if(u>1.10)S.une('ploc',S.X,()=>{son('cueille',p)||tone(300,900,.08,'triangle',.2);son('succion',p,0);boum(130,.16,.3);voix(p,'aie',.6);S.trem=.8;secousse(.6);clameur(1.1)});if(u>T0.deux){o.mis=[1,1];suite(S,'tenue')}}
  else{
   const h9=e==='tenue'?Math.exp(-abs(u-.85)*16):0,j=.05*h9;if(N){planter(p,0,m0,-.02+j);planter(p,1,m9,-.02+j)}
   if(e==='tenue'){const k=1-etape(.25,.55,u),r=u>.85?Math.exp(-(u-.85)*5):0;face(0);face(1);duo.forEach((v,i)=>Object.assign(Q[i],{urx:.60*k-.16*r,py:-.10*k-.06*r,mgx:-.20,mgy:mix(1.02,.84,k),mgz:-.42,mdx:.20,mdy:mix(1.02,.84,k),mdz:-.42,cgx:-.8,cdx:.8,sourcil:.9,bouche:.10+.4*r,clin:0}));N.tete=[-.04+.24*h9,o.vue*.9+.16*sin(u*3),0];o.mine='surpris';if(u>.83)S.une('hoquet',S.X,()=>{N.vl+=.9;voix(p,'han',.7);tone(420,760,.07,'triangle',.05);for(const v of duo)v.haut=0});if(u>T0.tenue){suite(S,'tada',true);S.role(S.g,[['leve',3.6],['repos',6],['attend',99]])}}
   else if(e==='tada'){const k=etape(.05,.3,u);duo.forEach((v,i)=>{const b=S.capv+PI,[X9,Z9]=o.P(i?o.cote*.86:o.cote*.10,i?1.02:-1.06),L9=hypot(X9-v.x,Z9-v.z),m=min(L9,2.6*d);v.vit=L9>.05?1.6:0;if(L9>1e-3){v.x+=(X9-v.x)/L9*m;v.z+=(Z9-v.z)/L9*m}v.h+=angleDiff(b+(i?.25:-.25)*o.cote*-1,v.h)*min(1,d*8);Object.assign(Q[i],{mgx:mix(-.36,-.62,k),mgy:mix(.62,1.32,k),mgz:-.16,mdx:mix(.36,.62,k),mdy:mix(.62,1.32,k),mdz:-.16,cgx:-1,cdx:1,cgy:-.4,cdy:-.4,bouche:.6*k,clin:.6*k,sourcil:.6})});N.tete=[-.38*etape(.2,.5,u)*(1-etape(1.1,1.4,u)),o.vue*.8,0];o.mine=u>1.1?'sourire':'surpris';if(u>.06)S.une('voila',S.X,()=>{fight.remue?.('tinte',p,1);clameur(1.6);cheer(1.4);tribunes.ola.prete=0;tribunes.lancerOla?.()});if(u>T0.tada)suite(S,'part')}
   else{const g=porte(24);if(N)N.tete=[-.06+.16*sin(X*.8),o.vue*.75+.2*sin(X*.6),0];o.mine=(X%7)<4.6?'sourire':'surpris';duo.forEach((v,i)=>{if(!v.g.visible)return;const s=i?.5:-.5;aller(v,g.x+s*cos(gateAngle),g.z-s*sin(gateAngle),2.5,d);v.foulee=.36;if(hypot(v.x,v.z)>21.5)v.g.visible=false;if((X*.6+i)%3>1.7)Object.assign(Q[i],{mdx:.40,mdy:1.36+.05*sin(X*12),mdz:-.12,bouche:.4})})}}
  apparat.tremble=max(apparat.tremble||0,S.trem);duo.forEach((v,i)=>vivre(v,d,Q[i]))
 }
 const eux=S=>S.bo.duo.filter(v=>v.g.visible&&hypot(v.x-S.lui.x,v.z-S.lui.z)<3).map(v=>[v]),large=(k,f)=>{f.ecart=k;return f},faux=(S,x,z)=>{const [X,Z9]=S.bo.P(x,z);return [{x:X,z:Z9,h:0,floor:level(X,Z9),os:1}]}
 const plans=[[9,large(.7,(S,u)=>({L:[[S.lui],faux(S,0,-1.1),faux(S,0,1.2)],az:S.capv+mix(.42,.20,u),D:mix(4.6,3.9,u),y:1.35,vise:.62,f:40}))],[30,large(.6,(S,u,x)=>({L:[[S.lui],faux(S,0,-1.62),faux(S,0,1.30)],az:S.capv+.16*sin(x*.32),D:mix(3.9,3.4,clamp(x/9)),y:1.12,vise:.68,f:40}))],[6.5,large(.6,(S,u)=>({L:[[S.lui],...eux(S)],az:S.capv+mix(-.12,.20,u),D:mix(3.7,3.3,u),y:1.05,vise:.70,f:38}))],[5.4,large(.8,(S,u)=>({L:[[S.lui]],az:S.capv+mix(.10,.30,u),D:mix(2.7,2.4,u),y:1.05,vise:.75,f:38}))],[6,Vu.large()],[6,Vu.haut({k:.1})]]
 const fin=S=>{finPorte(S);for(const m of decor.L)if(m)m.visible=false;for(const v of Va.L){v.haut=0;v.roulis=0}},veut=C=>Z.on&&decor.L[1]&&valets.pret&&C.p.root.visible&&C.p.trou36&&C.p.agonie?.pose==='lance36'&&!C.p.sanstete11&&remede.libre(C.p,C.p.h,[[0,-1.3],[0,1.5],[.5,-1],[-.5,1.2],[1,0],[-1,0]])?40:0
 Object.assign(E.scenes,{bouche:{pour:'v',titre:'Rebouché',quand:veut,debut,pas,fin,plans,boucle:3},rebouche:{pour:'d',titre:'Rebouché, et ça tient',quand:veut,debut,pas,fin,plans,boucle:3}})
}
//@@ tete-envers.js
'use strict'
const envers={on:true}
if(!R.software&&typeof remede==='object'&&remede.outils&&typeof acharne==='object'&&acharne.recoller){
 const Z=envers,E=epilogue,Va=valets,{TAILLE,vivre,aller,porte,ouvrir,finPorte}=Va.outils,{auSol,but,nuage,plans:Vu}=E.outils,{alea,poussiere,clameur,boum,secousse}=apparat.outils,{etape,son,voix,mainDe,cote9,champ}=remede.outils,{repere,ici,vers,tourne}=empoigne.outils
 const v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e9=new T.Euler(),AXE=.27,PENTE=.95
 agonie.poses.sanstete38=(p,o,A9,d)=>{const N=A9.tetu;repere(p,p.h);d=min(d||0,.05);N.x+=d;{const f=(N.but-N.lean)*130-N.vl*15;N.vl+=f*d;N.lean+=N.vl*d}const r=sin(N.x*2.1),l=N.lean
  ici(o.b,0,.34,.16);tourne(o.q,.10-l-.02*r,0,.02*r+N.roule);o.k.copy(tourne(q1,.10-.35*l,0,0));o.h.setFromEuler(e9.set(N.t[0],N.t[1],N.t[2],'YXZ'))
  for(const i of [0,1]){const s=cote9(i);ici(o.P[i],s*.29,.151,-.42+(i?.03:0));vers(o.G[i],s*.3,1,-.3);tourne(o.F[i],.15,-s*.3,0);if(p.hands[i].perdu)continue;const m=N.m[i],M=N.M[i],k=1-Math.exp(-d*(N.vif||10));for(let c=0;c<3;c++)m[c]+=(M[c]-m[c])*k
   v1.set(s*.435,.47,0).applyQuaternion(o.q).add(o.b);ici(v2,...m);v3.subVectors(v2,v1);const L9=v3.length();if(L9>.655)v2.copy(v1).addScaledVector(v3,.655/L9);o.M[i].copy(v2);vers(o.C[i],s*.9,-.3,.3)}}
 E.actes.sanstete38={debut(S,p){const A=p.agonie;if(A)A.tetu??={x:0,but:0,lean:.35,vl:0,roule:0,t:[0,0,0],vif:10,M:[0,1].map(i=>[cote9(i)*.56,.11,-.02]),m:[0,1].map(i=>[cote9(i)*.50,.11,-.40])};auSol(p,'sanstete38',.85);p.sonne=0},pas(S,p){p.mine9=S.te?.mine||'surpris'}};E.actes.sanstete38.nom='sanstete38'
 const monde=(G,x,y,z,h,rx=0,rz=0)=>{if(G.parent!==world)world.add(G);G.position.set(x,y,z);G.quaternion.setFromEuler(e9.set(rx,h,rz,'YXZ'))},vers9=(v,x,z)=>atan2(v.x-x,v.z-z)
 const auCou=(S,tour,leve,rx=0,rz=0)=>{const p=S.lui,H=p.sanstete11;if(!H)return;if(H.G9.parent!==p.body)p.body.add(H.G9);H.G9.position.set(0,(H.y0||1.25)+leve,0);H.G9.quaternion.setFromEuler(e9.set(rx,tour,rz,'YXZ'))}
 const BRAS={mgx:-.44,mdx:.44,mgz:-.60,mdz:-.60,cgx:-1,cdx:1,cgy:-.35,cdy:-.35},tenir=(Q,y,k=1)=>Object.assign(Q,BRAS,{mgy:y,mdy:y}),centre=(v,y,o)=>mainDe(v,0,y,-.74,o)
 const T0={ramasse:1.55,passe:3.05,pose:1.75,gaffe:3.0,manege:3.25,sonne:1.5,tada:1.8}
 function debut(S){
  const p=S.lui=S.p,h=p.h,g=porte(21),hg=atan2(g.x-p.x,g.z-p.z),o=S.te={de:0,mine:'sonne',tour:PI},H=p.sanstete11;S.gens=Va.L;S.etat='vient';const c=cos(h),n=sin(h);o.P=(x,z)=>[p.x+x*c+z*n,p.z-x*n+z*c];o.ou=(x,z)=>[(x-p.x)*c-(z-p.z)*n,(x-p.x)*n+(z-p.z)*c]
  {const i=heap.findIndex(x=>x.g===H.G9);if(i>=0)heap.splice(i,1)}H.G9.visible=true;o.p0=H.G9.position.clone();o.q0=H.G9.quaternion.clone();o.dep=[...o.p0]
  S.role(S.g,[['va',3.4],['attend',99]]);S.role(p,[['couche',1.0],['sanstete38',99]])
  const L=min(10.5,hypot(g.x-p.x,g.z-p.z)-1);Va.L.forEach((v,i)=>{const e9=(i?1:-1)*.55;Object.assign(v,{x:p.x+sin(hg)*(L+i*.5)+e9*cos(hg),z:p.z+cos(hg)*(L+i*.5)-e9*sin(hg),h:hg,vit:3.2,pas:1,haut:0,roulis:0});v.floor=level(v.x,v.z);v.g.visible=true;S.objets.push(v.g)})
  const [lx,lz]=o.ou(o.p0.x,o.p0.z);o.s=lx<0?-1:1;const pres=v=>hypot(v.x-o.p0.x,v.z-o.p0.z);o.duo=pres(Va.L[0])<=pres(Va.L[1])?[Va.L[0],Va.L[1]]:[Va.L[1],Va.L[0]]
  {v1.set(0,0,-1).applyQuaternion(o.q0);const pref=h+PI-o.s*.6,a0=hypot(v1.x,v1.z)>.35?atan2(v1.x,v1.z):pref;o.az0=a0+clamp(angleDiff(pref,a0),-.7,.7);const a9=[1,-1].map(k=>o.az0+k*PI/2).sort((u,w)=>hypot(o.p0.x+sin(w)-p.x,o.p0.z+cos(w)-p.z)-hypot(o.p0.x+sin(u)-p.x,o.p0.z+cos(u)-p.z))[0];o.la={x:o.p0.x+sin(a9)*.68,z:o.p0.z+cos(a9)*.68,h:a9};o.htete=a9+angleDiff(o.az0,a9)*.55+PI}const bord=(s,x=1.22)=>{const [X,Z9]=o.P(s*x,.10);return {x:X,z:Z9,h:h+s*PI/2}};o.bords=[bord(o.s),bord(-o.s)];{const [x,z]=o.P(0,-1.42);o.face={x,z,h:h+PI}}{const [x,z]=o.P(0,1.06);o.dos={x,z,h}}
  S.ira=v=>S.etat==='vient'?o.duo.indexOf(v)?o.bords[1]:o.la:null
  S.capv=h+o.s*PI/2;S.capv=[h+PI/2,h-PI/2].sort((u,w)=>abs(angleDiff(u,S.cap))-abs(angleDiff(w,S.cap)))[0];S.chute=[...o.P(0,-2.1),3.0];const loin9=-Math.sign(sin(S.capv-h))||1;let b=null;for(const [X,Z9] of [[2.35,.55],[2.1,.9],[2.6,.2],[1.7,1.6],[-2.35,.55],[-1.7,1.6],[0,2.5]]){const [x,z]=o.P(X*loin9,Z9);if(hypot(x,z)<16.5&&abs(level(x,z)-level(p.x,p.z))<.08){b={x,z};break}}if(b)but(S,S.g,b.x,b.z,null,2.2)
  const milieu=[(p.x+o.p0.x)/2,(p.z+o.p0.z)/2],VUES={vient:()=>champ(...milieu,o.az0),ramasse:()=>champ(o.p0.x,o.p0.z,o.az0,3.6,1.9),porte:()=>champ(p.x,p.z,h+PI),avance:()=>champ(p.x,p.z,S.capv+angleDiff(h+PI,S.capv)*.17),gaffe:()=>champ(p.x,p.z,h,3.6,2),manege:()=>champ(p.x,p.z,h+PI),tada:()=>champ(p.x,p.z,h+PI)};S.degage9=k=>VUES[k]?.();S.degage9('vient');fatal.degager?.([[...o.P(-1.6,0),...o.P(1.6,0)],[...o.P(0,-1.8),p.x,p.z]],.8)
 }
 const suite=(S,k,coupe)=>{S.etat=k;S.te.de=S.X;if(coupe){S.reste=0;S.degage9(k)}}
 const tate=(N,X)=>{for(const i of [0,1]){const s=cote9(i),a=X*3.1+i*PI,l=max(0,sin(a));N.M[i][0]=s*(.46+.22*sin(X*1.3+i*2));N.M[i][1]=.11+.16*l;N.M[i][2]=-.05-.34*(.5+.5*cos(a))}N.roule=.08*sin(X*3.1)}
 function pas(S,X,d){
  const p=S.lui,o=S.te,N=p.agonie?.tetu,H=p.sanstete11,duo=o.duo,Q=[{},{}],u=S.X-o.de,e=S.etat,[A9,B9]=duo;S.trem=max(0,(S.trem||0)-d*3);if(S.palA&&S.palA<24)S.palA=24;ouvrir(S,d,S.X<2.4||e==='part'&&duo.some(v=>hypot(v.x,v.z)>11&&v.g.visible))
  const fixe=(v,b)=>{v.h+=angleDiff(b.h,v.h)*min(1,d*9);v.vit=0;v.x+=(b.x-v.x)*min(1,d*8);v.z+=(b.z-v.z)*min(1,d*8);v.haut=0},regarde=(a,b,c=.85,f=0,j=0)=>{p.regard18=[a,b,c,f,j]},repos=i=>{const s=cote9(i);return [s*.54,.12,-.04]}
  if(N&&!/passe|gaffe|manege/.test(e))N.vif=10
  if(e==='vient'){let la=0;if(aller(A9,o.la.x,o.la.z,3.4,d,o.la.h))la++;if(aller(B9,o.bords[1].x,o.bords[1].z,3.4,d,o.bords[1].h))la++;A9.foulee=B9.foulee=.42;if(N)tate(N,X);o.mine=X<1.7?'sonne':'surpris';if(X>1.6)regarde(.5*sin(X*2.2),.35,.95);if(la===2&&X>2.7||X>8.5){o.p0.copy(H.G9.position);o.q0.copy(H.G9.quaternion);suite(S,'ramasse',true)}}
  else if(e==='ramasse'){
   fixe(A9,o.la);fixe(B9,o.bords[1]);if(N)tate(N,X);const b=etape(0,.38,u)*(1-etape(.46,.95,u)),m=etape(.42,.95,u),y=mix(.42,.98,m);Object.assign(Q[0],{urx:.62*b,py:-.20*b,brx:.30*b,trx:-.10*b+.12*m*etape(1,1.2,u),bouche:.35*etape(1.05,1.2,u),sourcil:.6});tenir(Q[0],mix(.62,y,etape(0,.35,u)));centre(A9,y,v2);if(u<.42)monde(H.G9,o.p0.x,o.p0.y,o.p0.z,0),H.G9.quaternion.copy(o.q0)
   else{q2.setFromEuler(e9.set(-.10,o.htete+.18*sin(u*5)*etape(1,1.2,u),0,'YXZ'));if(H.G9.parent!==world)world.add(H.G9);H.G9.position.lerpVectors(o.p0,v2,m);H.G9.quaternion.slerpQuaternions(o.q0,q2,m)}
   Object.assign(Q[1],{mdx:.34,mdy:1.30+.05*sin(X*11),mdz:-.20,cdx:1,bouche:.4,sourcil:.6});o.mine=u<1?'surpris':'sourire';regarde(0,.25,1);if(u>.42)S.une('prise',S.X,()=>{son('saisit',p);son('froisse',p)});if(u>1.1)S.une('bonjour',S.X,()=>voix(p,'han',.4));if(u>T0.ramasse)suite(S,'porte',true)}
  else if(e==='porte'){fixe(B9,o.bords[1]);if(N)tate(N,X);const la=aller(A9,o.bords[0].x,o.bords[0].z,2.6,d,o.bords[0].h);A9.foulee=.30;tenir(Q[0],.98);centre(A9,.98,v2);monde(H.G9,v2.x,v2.y+.02*sin(X*12),v2.z,o.htete+angleDiff(A9.h,o.htete)*etape(0,.5,u),0,.06*sin(X*12));Object.assign(Q[1],{mgx:-.34,mdx:.34,mgy:1.05,mdy:1.05,mgz:-.40,mdz:-.40,bouche:.4,sourcil:.6});o.mine='surpris';regarde(.3*sin(X*3),0,1);if(la&&u>.5||u>4)suite(S,'passe')}
  else if(e==='passe'){
   fixe(A9,o.bords[0]);fixe(B9,o.bords[1]);const J=[[.25,.97,0],[1.40,2.12,1]];let vol=null,chez=u<J[0][0]?0:u<J[1][0]?1:0;for(const [a,b,k] of J)if(u>=a&&u<b)vol={k,x:(u-a)/(b-a)}
   duo.forEach((v,i)=>{const j=J[i],prend=J[1-i][1],lance=etape(j[0]-.22,j[0]-.05,u)*(1-etape(j[0]+.05,j[0]+.35,u)),recu=Math.exp(-abs(u-prend-.05)*9)*(u>prend-.1?1:0),ici9=chez===i&&!vol;tenir(Q[i],.98-.22*etape(j[0]-.24,j[0]-.10,u)*(1-etape(j[0]-.08,j[0],u))+.42*etape(j[0]-.08,j[0]+.02,u)*(1-etape(j[0]+.2,j[0]+.5,u))-.16*recu);Object.assign(Q[i],{urx:.12*lance-.16*recu,py:-.10*recu-.06*lance,bouche:.45,sourcil:.7,clin:ici9?0:.2})})
   if(vol){const v=duo[vol.k],w=duo[1-vol.k],x=vol.x;centre(v,1.30,v1);centre(w,.96,v2);v3.lerpVectors(v1,v2,x);v3.y+=4*.96*x*(1-x);const s=vol.k?-1:1;monde(H.G9,v3.x,v3.y,v3.z,p.h,0,-s*o.s*tau*x);S.une('lance'+vol.k,S.X,()=>{fight.remue?.('envol',p,1)||son('froisse',p);voix(p,'aie',.5)});regarde(0,0,1);o.mine='surpris'}
   else{const v=duo[chez];centre(v,Q[chez].mgy,v2);monde(H.G9,v2.x,v2.y,v2.z,v.h+PI,0,0);o.mine=u>2.2?'sourire':'surpris';regarde(.2*sin(u*7),0,1)}
   for(const [i,j] of J.entries())if(u>j[1])S.une('recu'+i,S.X,()=>{son('saisit',p);foley(520,200,.05,.2);clameur(.8)})
   if(N){N.vif=14;N.roule=0;const [gx]=o.ou(H.G9.position.x,H.G9.position.z),k=u<2.45;for(const i of [0,1]){const s=cote9(i),f=u>2.45?etape(2.45,2.62,u)-etape(2.62,2.72,u):0;N.M[i]=k?[clamp(gx*.75,-.42,.42)+s*.17,1.32+.05*sin(u*16+i*2),.02]:[s*.50,.12+.55*f,-.30]}N.but=k?0:.25*etape(2.55,2.7,u);if(u>2.68)S.une('poing',S.X,()=>{boum(150,.14,.4);foley(300,90,.12,.3);nuage(A9,3,.8,.16);S.trem=.6;poussiere(...o.P(0,-.35),{n:6,v:1.3,taille:.14,force:.5,haut:.12,rayon:.4})})
    if(u>2.72)duo.forEach((v,i)=>{const b=Math.exp(-(u-2.72)*7);v.haut=.18*4*clamp((u-2.72)/.26)*(1-clamp((u-2.72)/.26));Q[i].sourcil=1;Q[i].bouche=.6*b+.1})}
   if(u>T0.passe){for(const v of duo)v.haut=0;suite(S,'avance',true)}}
  else if(e==='avance'){aller(B9,o.dos.x,o.dos.z,2.2,d,o.dos.h);B9.foulee=.30;const la=aller(A9,o.face.x,o.face.z,2.5,d,o.face.h);A9.foulee=.28;tenir(Q[0],.98);centre(A9,.98,v2);monde(H.G9,v2.x,v2.y+.02*sin(X*12),v2.z,A9.h+PI,0,.05*sin(X*12));o.mine='sourire';regarde(0,0,.9);if(N){N.but=0;N.M=[repos(0),repos(1)]}if(la&&u>.4||u>4)suite(S,'pose')}
  else if(e==='pose'){
   fixe(A9,o.face);fixe(B9,o.dos);{const k=etape(0,.35,u)*(1-etape(1.35,1.6,u));Object.assign(Q[1],{urx:.42*k,brx:.10*k,mgx:-.20,mdx:.20,mgy:mix(.66,.98,k),mdy:mix(.66,.98,k),mgz:mix(-.06,-.44,k),mdz:mix(-.06,-.44,k),cgx:-.8,cdx:.8,bouche:.2*k,sourcil:-.5*k})}if(N){N.but=PENTE*etape(0,.1,u)*(1-etape(1.35,1.4,u));N.M=[repos(0),repos(1)]}const f=etape(.55,.82,u),y=mix(.98,1.22,etape(.1,.5,u));tenir(Q[0],y);Object.assign(Q[0],{urx:.10*f,brx:.10*f,py:-.04*f,sourcil:-.4,bouche:.2,clin:u>.7&&u<1?.95:0})
   if(u<.55){centre(A9,y,v2);monde(H.G9,v2.x,v2.y,v2.z,A9.h+PI,0,.06*sin(u*20));o.pq=null}
   else if(u<.86){if(!o.pq){const G=H.G9;p.body.attach(G);o.pq={p:G.position.clone(),q:G.quaternion.clone()}}const k=(u-.55)/.31,g=ease(k);H.G9.position.copy(o.pq.p).lerp(v2.set(0,H.y0||1.25,0),k<1?k*k:1);q2.setFromEuler(e9.set(0,PI,0));H.G9.quaternion.slerpQuaternions(o.pq.q,q2,g)}
   else{auCou(S,PI,-.03*Math.exp(-(u-.86)*8)*cos((u-.86)*30));const w=etape(1.0,1.2,u),b=sin((u-1.0)*16);Object.assign(Q[0],{mgx:mix(-.44,-.10,w),mdx:mix(.44,.10,w),mgy:mix(y,.86+.06*b,w),mdy:mix(y,.86-.06*b,w),mgz:mix(-.60,-.36,w),mdz:mix(-.60,-.36,w),bouche:.5*w,clin:.8*w,sourcil:.6*w,urx:0})}
   if(u>.84)S.une('plante',S.X,()=>{son('cueille',p);son('succion',p,0);boum(170,.13,.35);voix(p,'han',.8);S.trem=.5;secousse(.45);clameur(1)});o.mine=u>.8&&u<1.05?'dents':'sonne';regarde(0,0,u>.8&&u<1.05?.1:.9);if(u>T0.pose){suite(S,'gaffe',true);const b=o.bords[1];B9.x=b.x;B9.z=b.z;B9.h=b.h}}
  else if(e==='gaffe'){
   fixe(A9,u<.7?o.face:o.bords[0]);if(u>=.7)A9.vit=1.4;fixe(B9,o.bords[1]);if(N){N.but=0;N.vif=9;const k=etape(.7,1.0,u);N.M=[0,1].map(i=>{const s=cote9(i);return k>.5?[s*(.20+.05*sin(u*9+i)),1.36+.07*sin(u*11+i*2),-.34]:repos(i)})}
   auCou(S,PI+.10*sin(u*7)*etape(1.6,1.7,u),0,.16*etape(.5,.8,u)*(1-etape(1.5,1.7,u)),0);const bas=etape(.45,.7,u)*(1-etape(1.45,1.6,u));regarde(u>1.6?.75*sin((u-1.6)*6):0,-.75*bas,1);o.mine='surpris';if(u>.75)S.une('mondos',S.X,()=>{voix(p,'aie',1);tone(620,330,.16,'triangle',.05)})
   duo.forEach((v,i)=>{const k=etape(1.5,1.8,u);Object.assign(Q[i],{urx:.18*k,try:0,trx:-.05*k,mgx:-.30,mdx:.30,mgy:mix(.62,1.12,k),mdy:mix(.62,1.12,k),mgz:-.20,mdz:-.20,sourcil:1*k,bouche:.55*k})});if(u>T0.gaffe)suite(S,'manege',true)}
  else if(e==='manege'){
   const k=clamp((u-.42)/2.0),tour=3*PI*k*k*(3-2*k),saut=clamp(u/.42),R9=.70+.20*ease(clamp((u-.42)/.45))*(1-etape(2.0,2.4,u)),pend=u<.42?ease(saut):1-etape(2.44,2.56,u),lache=u>2.46
   if(!o.colle)auCou(S,PI+tour,0,0,0);duo.forEach((v,i)=>{const s=i?-o.s:o.s,th=s*PI/2+tour,r=lache?mix(R9,1.10,ease(clamp((u-2.46)/.28))):mix(1.22,R9,ease(saut)),[x,z]=o.P(sin(th)*r,AXE+cos(th)*r);v.x=x;v.z=z;v.vit=0;v.h=p.h+th;const c=clamp((u-2.46)/.28),vite=min(1,k*4)*(1-etape(.8,1,k));v.haut=u<.42?.40*ease(saut)+.16*4*saut*(1-saut):lache?.40*(1-c*c):.40+.02*sin(u*20)
    if(!lache)Object.assign(Q[i],{mgx:-.20,mdx:.20,mgy:mix(.62,1.36,ease(saut)),mdy:mix(.62,1.36,ease(saut)),mgz:-.44-.12*vite,mdz:-.44-.12*vite,cgx:-.8,cdx:.8,cgy:-.2,cdy:-.2,urx:.10*vite,brx:.16*vite,pgz:.52*vite+.10*sin(u*17+i),pdz:.52*vite-.10*sin(u*17+i),pgy:.16*vite,pdy:.16*vite,trx:-.22*vite,bouche:.7,sourcil:1,clin:vite>.6?.85:0})
    else{const b=etape(.75,1,c);Object.assign(Q[i],{assis:b,py:-.31*b,pgz:-.2*b,pdz:-.2*b,urx:-.10*b,mgx:-.36,mdx:.36,mgy:mix(1.0,.40,b),mdy:mix(1.0,.40,b),mgz:.10*b,mdz:.10*b,bouche:.6,sourcil:.9,clin:.9*b})}})
   {const n=Math.floor(tour/(PI/3));if(n>(o.cran||0)&&!lache){o.cran=n;foley(1500,700,.035,.22);fight.remue?.('racle',p,.5)}}if(N){N.vif=12;N.roule=.05*sin(tour);N.M=[0,1].map(i=>{const s=cote9(i);return [s*.60,.30+.10*sin(tour+i*PI),-.06]})}
   o.mine=lache?'sonne':'surpris';regarde(.8*sin(u*19),.4*cos(u*19),1);if(lache&&!o.colle){o.colle=1;acharne.recoller(p);S.une('clac',S.X,()=>{son('releve',p);foley(900,220,.09,.4);boum(200,.15,.4);S.trem=.7;secousse(.6);clameur(1.6);cheer(1.2)})}if(u>2.74)S.une('assis',S.X,()=>{foley(280,80,.16,.3);for(const v of duo)nuage(v,6,1.4,.26)});if(u>T0.manege){suite(S,'sonne')}}
  else{duo.forEach(v=>v.haut=0);const z=S.X-(o.t9??=S.X),r=Math.exp(-z*1.1);if(N){N.t=[.10*r*sin(z*8),.34*r*sin(z*5.2),.24*r*sin(z*6.4+1)];N.but=0;N.roule=0;N.vif=8}
   if(e==='sonne'){duo.forEach((v,i)=>{const b=1-etape(.55,1.05,u);v.vit=0;Object.assign(Q[i],{assis:b,py:-.31*b,pgz:-.2*b,pdz:-.2*b,trz:.16*sin(u*7+i)*b,mgx:-.36,mdx:.36,mgy:mix(.62,.40,b),mdy:mix(.62,.40,b),mgz:.1*b,mdz:.1*b,bouche:.3,clin:.4*b,sourcil:.3})});regarde(.7*cos(u*9)*r,.6*sin(u*9)*r,.8);o.mine='sonne';if(N)N.M=[repos(0),repos(1)];if(u>T0.sonne){suite(S,'tada',true);S.role(S.g,[['leve',3.6],['repos',6],['attend',99]])}}
   else if(e==='tada'){p.regard18=null;const k=etape(.05,.3,u);duo.forEach((v,i)=>{v.vit=0;v.h+=angleDiff(p.h+(sin(v.h-p.h)>0?.25:-.25),v.h)*min(1,d*8);Object.assign(Q[i],{mgx:mix(-.36,-.62,k),mgy:mix(.62,1.32,k),mgz:-.16,mdx:mix(.36,.62,k),mdy:mix(.62,1.32,k),mdz:-.16,cgx:-1,cdx:1,cgy:-.4,cdy:-.4,bouche:.6*k,clin:.6*k,sourcil:.6})});if(N){const g=etape(.3,.6,u);N.M=[0,1].map(i=>{const s=cote9(i);return g>.5?[s*.40,1.10+.02*sin(u*14),-.16]:repos(i)});N.t[1]+=.35*sin((u-.5)*6)*etape(.5,.7,u)}o.mine=u>.9?'sourire':'surpris';if(u>.06)S.une('voila',S.X,()=>{fight.remue?.('tinte',p,1);clameur(1.6);cheer(1.4);tribunes.ola.prete=0;tribunes.lancerOla?.()});if(u>T0.tada)suite(S,'part')}
   else{const g=porte(24);if(N){N.t[1]+=.2*sin(X*.6);N.t[0]+=.06*sin(X*.8);const w=(X*.5)%3;N.M=[0,1].map(i=>{const s=cote9(i);return w<1.1&&i===0?[s*.36,1.10,-.18]:repos(i)})}o.mine=(X%7)<4.6?'sourire':'surpris';duo.forEach((v,i)=>{if(!v.g.visible)return;const s=i?.5:-.5;aller(v,g.x+s*cos(gateAngle),g.z-s*sin(gateAngle),2.5,d);v.foulee=.36;if(hypot(v.x,v.z)>21.5)v.g.visible=false;if((X*.6+i)%3>1.7)Object.assign(Q[i],{mdx:.40,mdy:1.36+.05*sin(X*12),mdz:-.12,bouche:.4})})}}
  apparat.tremble=max(apparat.tremble||0,S.trem);duo.forEach((v,i)=>vivre(v,d,Q[i]))
 }
 const large=(k,f)=>{f.ecart=k;return f},faux=(S,x,z)=>{const [X,Z9]=S.te.P(x,z);return [{x:X,z:Z9,h:0,floor:level(X,Z9),os:1}]},eux=S=>S.te.duo.filter(v=>v.g.visible&&hypot(v.x-S.lui.x,v.z-S.lui.z)<3).map(v=>[v]),av=S=>S.lui.h+PI
 const plans=[[9,large(.7,(S,u)=>{const [x,z]=S.te.ou(S.te.p0.x,S.te.p0.z);return {L:[[S.lui],faux(S,x*1.12,z*1.12)],az:S.te.az0+mix(-.10,.12,u),D:mix(4.4,3.8,u),y:.85,vise:.50,f:40}})],[9,large(.6,(S,u)=>({L:[[S.te.duo[0]],[{x:S.te.p0.x,z:S.te.p0.z,h:0,floor:level(S.te.p0.x,S.te.p0.z),os:1}]],az:S.te.az0+mix(.12,-.06,u),D:mix(2.9,2.6,u),y:.85,vise:.72,f:38}))],[9,large(.6,(S,u)=>({L:[[S.lui],faux(S,1.2,.1),faux(S,-1.2,.1)],az:av(S)+mix(.16,-.10,u),D:mix(3.7,3.3,u),y:1.15,vise:.85,f:40}))],[9,large(.6,(S,u)=>({L:[[S.lui],faux(S,0,-1.6)],az:S.capv+angleDiff(av(S),S.capv)*mix(.10,.24,u),D:mix(3.4,2.9,u),y:1.05,vise:.75,f:39}))],[9,large(.5,(S,u)=>({L:[[S.lui],faux(S,1.0,.1),faux(S,-1.0,.1)],az:S.lui.h+mix(-.16,.10,u),D:mix(3.0,2.45,ease(u)),y:1.40,vise:1.02,f:38}))],[9,large(.5,(S,u,x)=>({L:[[S.lui],faux(S,.8,.2),faux(S,-.8,.2)],az:av(S)+.14*sin(x*.5),D:mix(3.7,3.2,clamp(x/3)),y:1.20,vise:.98,f:40}))],[6.5,large(.6,(S,u)=>({L:[[S.lui],...eux(S)],az:av(S)+mix(-.14,.18,u),D:mix(3.6,3.2,u),y:1.10,vise:.85,f:38}))],[5.4,large(.8,(S,u)=>({L:[[S.lui]],az:av(S)+mix(.30,.10,u),D:mix(2.6,2.3,u),y:1.10,vise:.90,f:38}))],[6,Vu.large()],[6,Vu.haut({k:.1})]]
 const fin=S=>{finPorte(S);const p=S.lui;if(p){p.regard18=null;const H=p.sanstete11;if(H&&H.G9.parent!==world)world.attach(H.G9)}for(const v of Va.L){v.haut=0;v.roulis=0}},veut=C=>Z.on&&valets.pret&&C.p.root.visible&&C.p.sanstete11?.G9.name==='tete31'&&C.p.agonie?.pose==='tete31'&&!C.p.tronc10&&!C.p.jambes33&&remede.libre(C.p,C.p.h,[[0,-1.42],[1.22,.1],[-1.22,.1],[0,1],[.8,-1],[-.8,-1]])?40:0
 Object.assign(E.scenes,{envers:{pour:'v',titre:'La tête à l’envers',quand:veut,debut,pas,fin,plans,boucle:3},endroit:{pour:'d',titre:'La tête sur les épaules',quand:veut,debut,pas,fin,plans,boucle:3}})
}
//@@ jambes-folles.js
'use strict'
const folles={on:true}
if(!R.software&&typeof remede==='object'&&remede.outils&&typeof coupCote==='object'&&coupCote.poserBas){
 const Z=folles,E=epilogue,Va=valets,{TAILLE,vivre,aller,porte,ouvrir,finPorte}=Va.outils,{auSol,but,nuage,plans:Vu}=E.outils,{alea,poussiere,clameur,boum,secousse}=apparat.outils,{etape,son,voix,mainDe,cote9,champ}=remede.outils,{repere,ici,vers,tourne,etatDe}=empoigne.outils
 const v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),e9=new T.Euler(),Y9=tronc10.y,DEBOUT=.70,RAYON=1.5
 const neuves=(x,z,h)=>({x,z,h,floor:level(x,z),y:.235,Y:.235,rx:-1.36,RX:-1.36,rz:0,RZ:0,saut:0,vit:0,ph:0,amp:.36,lift:.24,court:0,vif:16,pieds:[[-.25,.17,.74,-1.75],[.25,.17,.80,-1.75]],but9:[[-.25,.17,.74,-1.75],[.25,.17,.80,-1.75]]})
 function marcher(J,d){const k=1-Math.exp(-d*J.vif);J.y+=(J.Y-J.y)*k;J.rx+=(J.RX-J.rx)*k;J.rz+=(J.RZ-J.rz)*k;J.floor=mix(J.floor,level(J.x,J.z),min(1,d*14));if(J.court>.01){const p0=J.ph;J.ph+=PI*J.vit/(2*J.amp)*d;for(const i of [0,1])if(Math.floor((p0+i*PI)/PI)!==Math.floor((J.ph+i*PI)/PI)&&Math.floor((J.ph+i*PI)/PI)%2)foley(alea(300,420),130,.05,.16)}
  for(const i of [0,1]){const s=cote9(i),f=J.ph+i*PI,c=J.pieds[i],b=J.but9[i];let q=b;if(J.court>.01){const l=max(0,sin(f));q=[s*.19,.151+J.lift*l,J.amp*cos(f)-.02,-.75*l*(cos(f)>0?1:.25)].map((v,j)=>mix(b[j],v,J.court))}const k9=J.court>.5?1-Math.exp(-d*40):k;for(let j=0;j<4;j++)c[j]+=(q[j]-c[j])*k9}}
 agonie.poses.folles38=(p,o,A9,d)=>{const N=A9.folles,J=N.J,T8=p.tronc10;d=min(d||0,.05);N.x+=d;marcher(J,d);for(let i=0;i<3;i++)N.t[i]+=(N.T[i]-N.t[i])*min(1,d*9)
  const pris=ease(clamp(N.x/.7)),bob=J.court*.045*abs(sin(J.ph)),leve=J.saut
  repere(J,J.h);const C=T8?.bassin,B=C?C.b:v4,K=C?C.q:q1;ici(B,0,J.y+bob+leve,0);tourne(K,J.rx,0,J.rz+J.court*.05*sin(J.ph));if(C){if(pris<1){B.lerpVectors(N.b0,v1.copy(B),pris);K.copy(q1.copy(K)).slerp(N.q0,1-pris)}coupCote.poserBas(C)}o.k.copy(K)
  for(const i of [0,1]){const s=cote9(i),f=J.pieds[i],u=clamp((J.y-.455)/.245);ici(o.P[i],f[0],f[1]+leve,f[2]);vers(o.G[i],s*mix(.24,.14,u),mix(-.55,.34,u),-1);tourne(o.F[i],f[3],-s*.14,0)}
  if(N.entier){tourne(o.q,J.rx*.5+N.rx,0,N.rz);o.b.copy(B)}else{repere(N.siege,p.h+N.yaw);ici(o.b,0,N.haut-Y9+.012,0);tourne(o.q,N.rx+.02*sin(N.x*2.2),0,N.rz+.02*sin(N.x*1.7))}
  o.h.setFromEuler(e9.set(N.t[0],N.t[1],N.t[2],'YXZ'))
  for(const i of [0,1]){const s=cote9(i);if(p.hands[i].perdu)continue;const m=N.m[i],M=N.M[i],k=1-Math.exp(-d*N.vif);if(N.monde[i]){v2.copy(N.monde[i])}else{for(let c=0;c<3;c++)m[c]+=(M[c]-m[c])*k;v2.set(...m).applyQuaternion(o.q).add(o.b)}
   v1.set(s*.435,.47,0).applyQuaternion(o.q).add(o.b);v3.subVectors(v2,v1);const L9=v3.length();if(L9>.655)v2.copy(v1).addScaledVector(v3,.655/L9);v2.y=max(v2.y,level(v2.x,v2.z)+.11);o.M[i].copy(v2);v3.set(s*.9,N.entier?-.25:-.3,.35).applyQuaternion(o.q);o.C[i].copy(v3)}}
 const appui=i=>[cote9(i)*.52,.13+Y9,-.12]
 E.actes.folles38={debut(S,p){const A=p.agonie,C=p.tronc10?.bassin;if(A&&C&&!A.folles){const o=S.fo;A.folles={x:0,J:o.J,siege:o.siege,yaw:0,haut:0,rx:.06,rz:0,t:[0,0,0],T:[0,0,0],vif:10,entier:false,monde:[null,null],M:[appui(0),appui(1)],m:[appui(0),appui(1)],b0:C.b.clone(),q0:C.q.clone()}}auSol(p,'folles38',.8);p.sonne=0},pas(S,p){p.mine9=S.fo?.mine||'surpris'}};E.actes.folles38.nom='folles38'
 const T0={eveil:2.9,voit:1.05,fuite:3.9,stop:1.15,danse:2.05,tient:1.65,pose:1.75,entier:1.75,repart:9}
 function debut(S){
  const p=S.lui=S.p,h=p.h,e=p.agonie.sens31||1,g=porte(21),hg=atan2(g.x-p.x,g.z-p.z),C=p.tronc10.bassin,o=S.fo={de:0,mine:'sonne'};S.gens=Va.L;S.etat='eveil';const c=cos(h),n=sin(h),P=(x,z)=>[p.x+x*c+z*n,p.z-x*n+z*c]
  o.J=neuves(C.b.x,C.b.z,h);{const [x,z]=P(e*.66,-.24);o.siege={x,z,floor:level(x,z)}}o.sg=1
  S.role(S.g,[['va',3.4],['attend',99]]);S.role(p,[['folles38',99]]);if(coupCote.cordes?.m)coupCote.cordes.m.visible=false;S.depart=null
  const L=min(10.5,hypot(g.x-p.x,g.z-p.z)-1);Va.L.forEach((v,i)=>{const e9=(i?1:-1)*.55;Object.assign(v,{x:p.x+sin(hg)*(L+i*.5)+e9*cos(hg),z:p.z+cos(hg)*(L+i*.5)-e9*sin(hg),h:hg,vit:3.2,pas:1,haut:0,roulis:0});v.floor=level(v.x,v.z);v.g.visible=true;S.objets.push(v.g)})
  const A9=atan2(o.J.x-o.siege.x,o.J.z-o.siege.z);
  const av=atan2(S.g.x-o.siege.x,S.g.z-o.siege.z);S.capv=[A9+PI/2,A9-PI/2].sort((u,w)=>abs(angleDiff(w,av))-abs(angleDiff(u,av)))[0];S.cap=S.capv;S.chute=[o.siege.x+sin(S.capv)*1.4,o.siege.z+cos(S.capv)*1.4,3.4]
  const fond=-Math.sign(angleDiff(S.capv,A9)||1),loin=[0,1].map(i=>{const a=A9+fond*(i?.62:.12),r=i?2.35:2.6;return {x:o.siege.x+sin(a)*r,z:o.siege.z+cos(a)*r}});o.place=loin.map(q=>({...q,h:atan2(q.x-o.J.x,q.z-o.J.z)}));o.duo=[Va.L[0],Va.L[1]];S.ira=v=>S.etat==='eveil'?o.place[o.duo.indexOf(v)]:null
  let b=null;for(const w of [0,.4,-.4,.8,-.8,1.2,-1.2]){const x=o.siege.x-sin(S.capv+w)*3.1,z=o.siege.z-cos(S.capv+w)*3.1;if(hypot(x,z)<16.5&&abs(level(x,z)-o.siege.floor)<.08){b={x,z};break}}if(b)but(S,S.g,b.x,b.z,null,2.2)
  S.degage9=()=>{for(const q of heap){const G=q?.g?.position;if(!G)continue;const x=G.x-o.siege.x,z=G.z-o.siege.z,l=hypot(x,z)||.01,r=2.5+(q.f?.r||.3);if(l<r){const X=o.siege.x+x/l*r,Z9=o.siege.z+z/l*r;if(hypot(X,Z9)<18){G.y+=level(X,Z9)-level(G.x,G.z);G.x=X;G.z=Z9}}}champ(o.siege.x,o.siege.z,S.capv,5.4,2.8)};S.degage9()
 }
 const suite=(S,k,coupe)=>{S.etat=k;S.fo.de=S.X;if(coupe){S.reste=0;S.degage9()}}
 const rond=(o,a,r)=>[o.siege.x+sin(a)*r,o.siege.z+cos(a)*r],cap9=(a,sg)=>atan2(-cos(a)*sg,sin(a)*sg)
 const tendre=(Q,y,z,k=1)=>Object.assign(Q,{mgx:-.18*k-.30*(1-k),mdx:.18*k+.30*(1-k),mgy:mix(.62,y,k),mdy:mix(.62,y,k),mgz:mix(-.05,z,k),mdz:mix(-.05,z,k),cgx:-.8,cdx:.8,cgy:-.3,cdy:-.3})
 function pas(S,X,d){
  const p=S.lui,o=S.fo,N=p.agonie?.folles,J=o.J,duo=o.duo,Q=[{},{}],u=S.X-o.de,e=S.etat;S.trem=max(0,(S.trem||0)-d*3);if(S.palA&&S.palA<26)S.palA=26;ouvrir(S,d,S.X<2.4||e==='repart'&&u>2);if(!N)return
  const suivre9=(vers9=.5,az=S.capv)=>{const c=atan2(o.siege.x-J.x,o.siege.z-J.z),w=angleDiff(c+angleDiff(az+PI,c)*vers9,p.h+N.yaw);N.yaw+=w*min(1,d*6);return w},pied=(i,...f)=>{J.but9[i]=f},repos=(l=.21)=>{pied(0,-l,.151,.02,0);pied(1,l,.151,-.02,0)};for(const v of duo)if(e!=='stop'&&e!=='fuite')v.haut=0
  J.saut=0;N.monde[0]=N.monde[1]=null
  if(e==='eveil'){
   J.vif=14;const kick=u<.55?.10*abs(sin(u*17)):0;if(u<.55){J.Y=.235+kick*.4;J.RX=-1.36;pied(0,-.25,.17+kick,.74,-1.75);pied(1,.25,.17+.10*abs(cos(u*17))*(u<.5?1:0),.80,-1.75)}
   else if(u<1.05){J.Y=.455;J.RX=0;pied(0,-.24,.17,.40,-1.75);pied(1,.24,.17,.40,-1.75)}else if(u<1.40){J.Y=.52;pied(0,-.22,.17,.34,-1.45);pied(1,.24,.151,-.16,0)}else if(u<1.75){J.Y=DEBOUT;repos()}
   else{const k=u<2.2?0:1,a=u<2.2?u-1.75:u-2.2;J.Y=DEBOUT-.01;const l=etape(0,.10,a)*(1-etape(.34,.44,a)),s=cote9(k);J.RZ=-s*.10*l;pied(1-k,-s*.20,.151,0,0);pied(k,s*(.24+.10*sin(X*46)*l),.151+.20*l,-.12*l,-.4*l)}
   for(const [k,x] of [[0,.12],[1,1.08],[2,1.42],[3,1.80],[4,2.25]])if(u>x)S.une('e'+k,S.X,()=>{foley(260,90,.10,.2);if(k>2)son('froisse',p)});if(u>1.45)S.une('debout',S.X,()=>{clameur(1);voix(p,'han',.6)})
   suivre9(.62);N.T=[-.06,.5*sin(u*2.4),0];o.mine=u<.7?'sonne':'surpris';N.M=[appui(0),u>1.5&&u<2.6?[.50,.58+.03*sin(u*9),-.46]:appui(1)];let la=0;duo.forEach((v,i)=>{if(aller(v,o.place[i].x,o.place[i].z,3.4,d,o.place[i].h))la++;v.foulee=.42});if(u>T0.eveil&&la===2||u>7)suite(S,'voit')}
  else if(e==='voit'){
   const cible=atan2(J.x-(duo[0].x+duo[1].x)/2,J.z-(duo[0].z+duo[1].z)/2);J.h+=angleDiff(cible,J.h)*min(1,d*12);J.RZ=0;J.saut=.17*4*clamp((u-.22)/.26)*(1-clamp((u-.22)/.26));J.Y=DEBOUT-.10*etape(.5,.7,u);const w=.02*sin(X*52)*etape(.5,.6,u);pied(0,-.17+w,.151,.03,0);pied(1,.17+w,.151,-.03,0);if(u>.24)S.une('sursaut',S.X,()=>{fight.remue?.('envol',p,1);foley(900,300,.05,.2)});if(u>.5)S.une('trem',S.X,()=>{fight.remue?.('racle',p,.4)})
   duo.forEach((v,i)=>{aller(v,o.place[i].x,o.place[i].z,1,d,atan2(o.place[i].x-J.x,o.place[i].z-J.z));const k=etape(.1,.3,u);tendre(Q[i],1.30,-.24,k);Object.assign(Q[i],{bouche:.7*k,sourcil:1})});suivre9(.62);N.T=[.05,0,0];o.mine='surpris';N.M=[appui(0),appui(1)];if(u>T0.voit){const a=atan2(J.x-o.siege.x,J.z-o.siege.z),v=duo[0],w=angleDiff(atan2(v.x-o.siege.x,v.z-o.siege.z),a);o.a0=o.a=a;o.r=hypot(J.x-o.siege.x,J.z-o.siege.z);o.sg=w>0?-1:1;{
     const G=S.buts?.get?.(S.g),W=atan2((G?.x??S.g.x)-o.siege.x,(G?.z??S.g.z)-o.siege.z),fin9=W+PI+o.sg*1.45;let D=o.sg*angleDiff(fin9,a);while(D<5.4)D+=tau;o.reste=D-.18;o.allant=clamp(D/3.7,1.8,2.9)}o.v0=duo.map(v=>({a:atan2(v.x-o.siege.x,v.z-o.siege.z),r:hypot(v.x-o.siege.x,v.z-o.siege.z)}));o.w=0;suite(S,'fuite',true)}}
  else if(e==='fuite'){
   o.w=mix(o.w,o.allant,min(1,d*5));o.a+=o.sg*o.w*d;o.reste-=o.w*d;o.r=mix(o.r,RAYON,min(1,d*3));[J.x,J.z]=rond(o,o.a,o.r);J.h+=angleDiff(cap9(o.a,o.sg),J.h)*min(1,d*14);J.vit=o.w*o.r;J.court=etape(0,.15,u);J.Y=DEBOUT-.03;J.RX=-.17;J.RZ=-o.sg*.10
   duo.forEach((v,i)=>{const q=o.v0[i],k=ease(clamp(u/.7)),rec=o.sg*(.80+i*.52),but9=o.a-rec,a=q.a+angleDiff(but9,q.a)*k,r=mix(q.r,1.62+.12*i,k),A8=k<1?a:but9,[x,z]=rond(o,A8,r);v.vit=hypot(x-v.x,z-v.z)/max(d,.004);v.vit=min(v.vit,4.2);v.x=x;v.z=z;v.h+=angleDiff(cap9(A8,o.sg),v.h)*min(1,d*12);v.haut=0;v.foulee=.40;tendre(Q[i],1.02+.05*sin(X*9+i),-.62);Object.assign(Q[i],{urx:.26,bouche:.6,sourcil:-.5})})
   const w=suivre9(.18);N.vif=12;N.T=[.02,clamp(w*.5,-.6,.6),0];N.M=[appui(0),[.70,.98+.12*sin(X*11),-.06]];o.mine=u%2<1.2?'furieux':'surpris';if(u%.32<d)poussiere(J.x,J.z,{n:3,v:1.2,taille:.16,force:.45,haut:.12,rayon:.12});if(u>.4)S.une('course',S.X,()=>{clameur(1.4);cheer(1.2)});if(u>2.2)S.une('ola',S.X,()=>{tribunes.ola.prete=0;tribunes.lancerOla?.()});if(o.reste<=0||u>8){o.v1=duo.map((v,i)=>o.a-o.sg*(.80+i*.52));suite(S,'stop')}}
  else if(e==='stop'){
   const f=etape(0,.22,u);o.w=mix(o.w,0,min(1,d*13));o.a+=o.sg*o.w*d;[J.x,J.z]=rond(o,o.a,RAYON);J.h+=angleDiff(cap9(o.a,o.sg),J.h)*min(1,d*14);J.court=max(0,1-u/.10);J.vit=o.w*RAYON;J.vif=20;J.RX=u<.25?.30:-.10;J.RZ=0;J.Y=mix(DEBOUT-.05,.44,f)+.26*etape(.85,1.1,u);if(u<.8){pied(0,-.24,.151,-.24,.10);pied(1,.24,.151,-.18,.10)}else repos();if(u<.25)S.une('frein',S.X,()=>{fight.remue?.('racle',p,1);poussiere(J.x,J.z,{n:9,v:1.8,taille:.22,force:.55,haut:.15,rayon:.2})})
   duo.forEach((v,i)=>{const t1=.10+i*.17,t2=t1+.52,k=clamp((u-t1)/(t2-t1)),a0=o.v1[i],a1=o.a+o.sg*(.62+.46*(1-i)),A8=u<t1?a0+o.sg*2.0*u:mix(a0+o.sg*2.0*t1,a0+o.sg*2.0*t1+angleDiff(a1,a0+o.sg*2.0*t1),k),[x,z]=rond(o,A8,1.62+.10*i);v.x=x;v.z=z;v.h+=angleDiff(cap9(A8,o.sg),v.h)*min(1,d*12);v.vit=u<t1?3.2:0;v.haut=k>0&&k<1?.95*4*k*(1-k):0;if(k>=1)S.une('chute'+i,S.X,()=>{foley(280,80,.16,.3);boum(170,.12,.3);nuage(v,7,1.5,.28);S.trem=.4;clameur(1.2)});if(k>0)S.une('vole'+i,S.X,()=>fight.remue?.('envol',p,1))
    const b=etape(.82,1,k);Object.assign(Q[i],k<=0?{mgx:-.18,mdx:.18,mgy:1.02,mdy:1.02,mgz:-.62,mdz:-.62,bouche:.8,sourcil:1}:{mgx:-.50,mdx:.50,mgy:mix(1.15+.12*sin(u*24),.42,b),mdy:mix(1.15-.12*sin(u*24),.42,b),mgz:mix(-.40,.16,b),mdz:mix(-.40,.16,b),urx:.55*(1-b)-.10*b,pgz:mix(.42,-.2,b),pdz:mix(.42,-.2,b),assis:b,py:-.31*b,bouche:.8,sourcil:1,clin:b>.8?.8:0})})
   suivre9(.4);N.T=[.02,0,0];N.M=[appui(0),appui(1)];o.mine='surpris';if(u>T0.stop){o.h0=J.h;suite(S,'danse',true)}}
  else if(e==='danse'){
   const face=o.a+PI;J.h+=angleDiff(face,J.h)*min(1,d*9);const r=mix(RAYON,.92,etape(.5,1.7,u));[J.x,J.z]=rond(o,o.a,r);J.court=0;J.vif=26;const b=u/.24,k=Math.floor(b)%2,f=b%1,l=sin(PI*f),s=cote9(k);J.Y=DEBOUT-.05*l+.03;J.RX=.08*sin(b*PI);J.RZ=-s*.14*l;J.saut=.05*l;pied(k,s*.20,.151+.30*l,-.26*l,-.5*l);pied(1-k,-s*.20,.151,.02,0);if(f<d/.24)foley(k?520:640,220,.05,.2)
   duo.forEach((v,i)=>{v.vit=0;v.haut=0;Object.assign(Q[i],{assis:1,py:-.31,pgz:-.2,pdz:-.2,urx:-.06,try:clamp(angleDiff(atan2(v.x-J.x,v.z-J.z),v.h),-1,1)*.8,trz:.12*sin(X*6+i),mgx:-.36,mdx:.36,mgy:.40,mdy:.40,mgz:.16,mdz:.16,bouche:.2,sourcil:-.6,clin:0})})
   suivre9(.42,o.azd=o.a-o.sg*1.45);const m=etape(1.35,1.62,u);N.vif=14;N.T=[-.14,0,.05];o.mine=u>.8?'sourire':'furieux';N.M=[appui(0),u<.9?appui(1):[.10,.46,-.42]];N.rx=mix(.06,-.22,etape(1.1,1.5,u));if(m>0){ici9(J,1,v2);N.monde[1]=(o.main??=V()).copy(o.main1??=main9(p,1,V())).lerp(v2,m)}if(u>T0.danse){o.pa=J.pieds[1].slice();suite(S,'tient');son('saisit',p);foley(700,240,.06,.35);clameur(1.5);S.trem=.4}}
  else if(e==='tient'){
   const l=1-etape(1.25,1.5,u);J.court=0;J.vif=30;J.RX=-.42*l;J.Y=DEBOUT-.07;J.RZ=.06*sin(X*37)*l;const f=X*24;pied(1,.20,.20+.03*sin(X*31)*l,.30*l,-.55*l);pied(0,-.20,.151+.20*max(0,sin(f))*l,-.10+.34*cos(f)*l,-.6*max(0,sin(f))*l);[J.x,J.z]=rond(o,o.a,.92+.03*sin(X*29)*l);if(u%.14<d&&l>.5){foley(alea(300,420),130,.05,.2);poussiere(J.x,J.z,{n:3,v:1.6,taille:.18,force:.5,haut:.12,rayon:.15})}
   ici9(J,1,v2);N.monde[1]=(o.main??=V()).copy(v2);N.rx=-.26;N.T=[-.10,0,.06*sin(X*30)*l];o.mine='dents';N.M=[[-.50,.13+Y9,.10],appui(1)];suivre9(.36,o.azd);duo.forEach((v,i)=>{const k=1-etape(.15+i*.1,.65+i*.1,u);v.vit=0;v.haut=0;Object.assign(Q[i],{assis:k,py:-.31*k,pgz:-.2*k,pdz:-.2*k,urx:.30*k*(1-k)*4,mgx:-.36,mdx:.36,mgy:mix(.62,.40,k),mdy:mix(.62,.40,k),mgz:.1*k,mdz:.1*k,bouche:.4,sourcil:.7})});if(u>T0.tient){
     o.cap=S.capv+PI;const a=o.cap;p.x=o.siege.x;p.z=o.siege.z;N.yaw=0;p.h=o.cap;duo.forEach((v,i)=>{const s=i?1:-1;v.x=o.siege.x+s*.72*cos(a)+.10*sin(a);v.z=o.siege.z-s*.72*sin(a)+.10*cos(a);v.h=atan2(v.x-o.siege.x,v.z-o.siege.z);v.haut=0});J.x=o.siege.x+sin(a)*.62;J.z=o.siege.z+cos(a)*.62;J.h=a;J.RX=J.rx=0;N.rx=.04;suite(S,'pose',true)}}
  else if(e==='pose'){
   const k=etape(.28,.92,u),bas=etape(1.05,1.20,u);N.haut=mix(0,DEBOUT+.20,k)-.20*bas+(k>.5?.012*sin(X*33)*(1-bas):0);N.vif=10;N.rx=.05*sin(u*9)*k*(1-bas);N.rz=.05*sin(u*7)*k*(1-bas);N.T=[-.20*k,.3*sin(u*4)*k,0];o.mine='surpris';N.M=[0,1].map(i=>k>.05?[cote9(i)*.66,.62+.05*sin(u*13+i*2),-.10]:appui(i));J.court=0;J.vif=16;J.Y=DEBOUT;J.RX=0;const g=etape(.55,1.0,u);J.x=o.siege.x+sin(o.cap)*.62*(1-g);J.z=o.siege.z+cos(o.cap)*.62*(1-g);{const w=sin(u*22)*(g>0&&g<1?1:0);pied(0,-.21,.151+.08*max(0,w),.02,0);pied(1,.21,.151+.08*max(0,-w),-.02,0)}
   duo.forEach((v,i)=>{const y=(N.haut+.62-.12)/TAILLE,t9=min(1.40,max(.66,y)),b=etape(.05,.28,u);v.haut=max(0,(y-1.40)*TAILLE)*.6;Object.assign(Q[i],{mgx:-.14,mdx:.14,mgy:mix(.62,t9,b),mdy:mix(.62,t9,b),mgz:-.42,mdz:-.42,cgx:-.8,cdx:.8,urx:.30*b*(1-k),brx:.12*b*(1-k),py:-.10*b*(1-k),clin:k>.1&&k<.95?.9:0,bouche:.3,sourcil:-.6})});if(u>.3)S.une('hisse',S.X,()=>{voix(p,'han',.6);son('succion',p,1);fight.remue?.('charge',p,.6)})
   if(u>1.18)S.une('emboite',S.X,()=>{coupCote.recoller(p);N.entier=true;p.x=J.x=o.siege.x;p.z=J.z=o.siege.z;p.floor=level(p.x,p.z);son('cueille',p);boum(180,.14,.4);foley(900,220,.09,.35);S.trem=.6;secousse(.5);clameur(1.5);cheer(1.2);poussiere(p.x,p.z,{n:8,v:1.5,taille:.18,force:.5,haut:.2,rayon:.3})});if(u>T0.pose){suite(S,'entier');S.role(S.g,[['leve',3.6],['repos',6],['attend',99]])}}
  else if(e==='entier'){
   repos();J.Y=DEBOUT;N.haut=0;N.rx=.02;N.rz=0;const k=etape(.05,.3,u),t9=etape(.95,1.2,u);N.T=[-.34*etape(.1,.35,u)*(1-t9),.30*sin(u*5)*(1-t9),0];o.mine=u<.95?'surpris':'sourire';N.M=[0,1].map(i=>{const s=cote9(i);return t9>.5?[s*.62,.86+.04*sin(u*12),-.16]:[s*.20,.20+.02*sin(u*16),-.46]});if(u>.9)S.une('voila',S.X,()=>{fight.remue?.('tinte',p,1);clameur(1.6);cheer(1.4)})
   duo.forEach((v,i)=>{const s=i?1:-1,a=o.cap,x=o.siege.x+s*1.02*cos(a)-.05*sin(a),z=o.siege.z-s*1.02*sin(a)-.05*cos(a),L9=hypot(x-v.x,z-v.z),m=min(L9,2.4*d);v.haut=0;if(L9>1e-3){v.x+=(x-v.x)/L9*m;v.z+=(z-v.z)/L9*m}v.vit=L9>.05?1.5:0;v.h+=angleDiff(o.cap+(i?-.2:.2),v.h)*min(1,d*8);Object.assign(Q[i],{mgx:mix(-.36,-.62,k),mgy:mix(.62,1.32,k),mgz:-.16,mdx:mix(.36,.62,k),mdy:mix(.62,1.32,k),mdz:-.16,cgx:-1,cdx:1,cgy:-.4,cdy:-.4,bouche:.6*k,clin:.6*k,sourcil:.6})});if(u>T0.entier){o.guide={x:p.x,z:p.z,h:p.h,vit:0,floor:p.floor};suite(S,'repart')}}
  else if(e==='repart'){
   const part=.75,g=porte(24);if(S.plan>4)S.p=S.g;if(u<part){const w=.03*sin(X*48)*etape(.1,.3,u);pied(0,-.19+w,.151,.02,0);pied(1,.19+w,.151,-.02,0);J.Y=DEBOUT-.07*etape(.2,.6,u);N.T=[-.40*etape(.15,.4,u),0,0];o.mine='surpris';N.M=[0,1].map(i=>[cote9(i)*.50,.34,-.22]);duo.forEach((v,i)=>{v.vit=0;Object.assign(Q[i],{sourcil:1,bouche:.4*etape(.3,.5,u)})});if(u>.1)S.une('retrem',S.X,()=>fight.remue?.('racle',p,.5))}
   else if(!o.sorti){const G=o.guide,w=u-part;aller(G,g.x,g.z,mix(1.5,3.9,etape(0,.5,w)),d);J.x=p.x=G.x;J.z=p.z=G.z;p.floor=level(p.x,p.z);J.h=p.h=G.h;J.vit=G.vit;J.court=etape(0,.12,w);J.Y=DEBOUT-.03;J.RX=-.10;N.rx=.26+.05*sin(X*12);N.rz=.08*sin(X*9);N.T=[.16,.4*sin(X*5),0];o.mine='furieux';N.vif=12;N.M=[0,1].map(i=>[cote9(i)*(.44+.14*sin(X*14+i*2)),1.02+.08*sin(X*17+i),.12]);S.une('fuit',S.X,()=>{S.reste=0;voix(p,'aie',1);clameur(1.8);cheer(1.5);tribunes.ola.prete=0;tribunes.lancerOla?.();fight.remue?.('envol',p,1)});if(u%.3<d)poussiere(p.x,p.z,{n:3,v:1.3,taille:.18,force:.45,haut:.12,rayon:.12});if(hypot(p.x,p.z)>21.6){o.sorti=1;p.root.visible=p.shadow.visible=false;S.p=S.g}}
   if(u>=part)duo.forEach((v,i)=>{if(!v.g.visible)return;const w=u-part-.75-i*.45;if(w<0){
     const dx=g.x-o.siege.x,dz=g.z-o.siege.z,l=hypot(dx,dz)||1,lat=((v.x-o.siege.x)*dz-(v.z-o.siege.z)*dx)/l,s=Math.sign(lat)||(i?1:-1),m=max(0,1.35-abs(lat))*min(1,d*9)*s,b=clamp((u-part)/.32);v.x+=dz/l*m;v.z-=dx/l*m;v.haut=.22*4*b*(1-b);v.h+=angleDiff(atan2(v.x-p.x,v.z-p.z),v.h)*min(1,d*9);Object.assign(Q[i],{bouche:.8,sourcil:1,mgx:-.50,mdx:.50,mgy:1.05,mdy:1.05,mgz:-.16,mdz:-.16,urx:-.20});return}v.haut=0;const s=(hypot(v.x,v.z)<16?1.5:.5)*(v.cote9??=((v.x-o.siege.x)*(g.z-o.siege.z)-(v.z-o.siege.z)*(g.x-o.siege.x)>0?1:-1));aller(v,g.x+s*cos(gateAngle),g.z-s*sin(gateAngle),3.6,d);v.foulee=.42;tendre(Q[i],1.20+.08*sin(X*11+i),-.55);Object.assign(Q[i],{urx:.20,bouche:.7,sourcil:1});if(hypot(v.x,v.z)>21.5)v.g.visible=false})}
  apparat.tremble=max(apparat.tremble||0,S.trem);duo.forEach((v,i)=>vivre(v,d,Q[i]))
 }
 const ici9=(J,i,o)=>{const f=J.pieds[i],c=cos(J.h),n=sin(J.h);return o.set(J.x+f[0]*c+f[2]*n,J.floor+f[1]+.10,J.z-f[0]*n+f[2]*c)},main9=(p,i,o)=>o.copy(etatDe(p).vu.M[i])
 const large=(k,f)=>{f.ecart=k;return f},faux=(x,z,y=0)=>[{x,z,h:0,floor:level(x,z)+y,os:1}],R9=(S,r)=>{const o=S.fo.siege,a=S.capv+PI/2;return [faux(o.x+sin(a)*r,o.z+cos(a)*r),faux(o.x-sin(a)*r,o.z-cos(a)*r)]},eux=S=>S.fo.duo.filter(v=>v.g.visible&&hypot(v.x-S.lui.x,v.z-S.lui.z)<4).map(v=>[v])
 const plans=[[9,large(.7,(S,u)=>({L:[faux(S.fo.siege.x,S.fo.siege.z),faux(S.fo.J.x,S.fo.J.z),...(S.etat==='voit'?eux(S):[])],az:S.capv+mix(-.12,.14,u),D:mix(4.2,3.6,u),y:.95,vise:.55,f:40}))],[9,large(.5,(S,u,x)=>({L:[faux(S.fo.siege.x,S.fo.siege.z),...(S.etat==='stop'?[faux(S.fo.J.x,S.fo.J.z),...eux(S)]:R9(S,1.75))],az:S.capv+.12*sin(x*.6),D:mix(5.2,4.7,u),y:1.75,vise:.45,f:42}))],[9,large(.7,(S,u)=>({L:[faux(S.fo.siege.x,S.fo.siege.z),faux(S.fo.J.x,S.fo.J.z),...eux(S)],az:S.fo.a-S.fo.sg*(1.45+mix(-.08,.10,u)),D:mix(3.9,3.3,u),y:.95,vise:.55,f:40}))],[9,large(.6,(S,u)=>({L:[faux(S.fo.siege.x,S.fo.siege.z),faux(S.fo.siege.x,S.fo.siege.z,.75),...R9(S,.85)],az:S.capv+mix(-.14,.10,u),D:mix(4.1,3.7,u),y:1.15,vise:.95,f:40}))],[2.8,large(.7,(S,u,x)=>{const p=S.lui,g=porte(24),dos=atan2(p.x-g.x,p.z-g.z);return {L:[S.fo.sorti?[S.g]:[p],...(S.fo.sorti?[]:eux(S))],az:dos+angleDiff(S.capv,dos)*mix(.62,-.02,ease(clamp(x/2.0))),D:mix(3.8,4.4,u),y:mix(1.35,2.05,ease(clamp(x/2.4))),vise:.95,f:44}})],[6,Vu.large()],[6,Vu.haut({k:.1})]]
 const fin=S=>{finPorte(S);for(const v of Va.L){v.haut=0;v.roulis=0;v.cote9=undefined}},veut=C=>{const T8=C.p.tronc10,o=C.p.agonie;if(!Z.on||!valets.pret||!C.p.root.visible||!T8?.bassin||o?.pose!=='cote31'||C.p.sanstete11||C.p.corps?.perdu?.has?.('jambeG')||C.p.corps?.perdu?.has?.('jambeD'))return 0;const e=o.sens31||1;return remede.libre({x:C.p.x+e*.66*cos(C.p.h),z:C.p.z-e*.66*sin(C.p.h)},C.p.h,[0,1,2,3,4,5,6,7].map(i=>[1.75*sin(i*PI/4),1.75*cos(i*PI/4)]))?40:0}
 Object.assign(E.scenes,{folles:{pour:'v',titre:'Ses jambes n’en font qu’à leur tête',quand:veut,debut,pas,fin,plans,boucle:3},cou:{pour:'d',titre:'Prendre ses jambes à son cou',quand:veut,debut,pas,fin,plans,boucle:3}})
}
//@@
