'use strict'
// Le départ. Trois temps, l'un après l'autre : un court chargement, le film d'arrivée en entier, le menu.
//  1. Les scripts du jeu portent type="jeu" : le navigateur les laisse de côté, et la page est « lue » tout de suite. L'application retire alors son rond d'attente, et c'est notre écran que l'on voit.
//     On demande tous les fichiers d'avance ; pendant qu'ils arrivent, on relit le carnet (carnet.js), pour que le jeu commence avec ton chevalier, ta bourse et ta maison.
//  2. On les lance dans l'ordre, puis l'arène se bâtit derrière l'écran, tant que l'on patiente encore volontiers.
//  3. La lame est pleine : l'écran s'efface, le film joue (arrivee.js) sur une machine au repos, et le menu s'ouvre quand les épées se croisent.
// Sur tablette, aucun son ne sort avant un vrai toucher : l'écran plein devient alors une porte (« Touche pour entrer »), et le film part avec sa musique dans ce toucher (ouverture.js).
// Hors d'un navigateur (essais), tout est déjà lu et rien n'attend.
const depart={temps:{},lu:true,part:1,encours:false,quand(f){if(typeof setTimeout==='function')setTimeout(f,0)},montrer(menu,batir){menu();batir()},vite(){},patience:3400,oreille:null,musique:null,ecouter:()=>null,demander(){}},pageLue=()=>depart.lu
if(document.readyState==='loading'&&typeof document.createElement==='function'){
 // Entre deux tranches de travail, la page ne souffle qu'un instant. Une minuterie, elle, attend le prochain trentième de seconde dans une page logée dans une autre (Safari, tant qu'aucun doigt ne l'a touchée),
 // et une seconde entière quand la page est derrière une autre : seize secondes d'attente chez un joueur pour deux de travail. Un message revient tout de suite ; de loin en loin une vraie minuterie, pour que la lame avance.
 let souffles=0;const canal=typeof MessageChannel==='function'?new MessageChannel():null,souffler=f=>{if(!canal||!(++souffles&3)&&!document.hidden){setTimeout(f,0);return}canal.port1.onmessage=()=>{canal.port1.onmessage=null;f()};canal.port2.postMessage(0)}
 const D=depart,suite=[],pause=ms=>new Promise(ok=>ms?setTimeout(ok,ms):souffler(ok)),rideau=document.querySelector('#rideau'),mots=[[0,'On cherche les heaumes…'],[.22,'On fourbit les lames…'],[.5,'On sable l’arène…'],[.74,'Le public prend place…'],[.93,'Les chevaliers entrent en lice…']];let dit=-1,ferme=false
 const heure=n=>{D.temps[n]??=Math.round(performance.now())} // ce que dure chaque temps de l'ouverture (temoin.js le garde)
 {const u=globalThis.navigator?.userAgent||'';D.temps.app=(/iPhone/.test(u)?'iPhone':/iPad/.test(u)||/Mac/.test(u)&&navigator.maxTouchPoints>1?'iPad':/Android/.test(u)?'Android':'ordinateur')+' '+globalThis.innerWidth+'x'+globalThis.innerHeight+(globalThis.window&&window.top===window?' seul':'')}
 {let de=document.hidden?0:-1;const voir=()=>{if(document.hidden)de=performance.now();else if(de>=0){D.temps.cachee=Math.round((D.temps.cachee||0)+performance.now()-de);de=-1}};document.addEventListener('visibilitychange',()=>{if(!D.temps.menu)voir()})}
 D.souffler=souffler;D.lu=false;D.part=0;D.encours=true;D.quand=f=>D.lu?setTimeout(f,0):suite.push(f)
 // Ce qui est fait, de 0 à 1 : la moitié pour les fichiers reçus, un quart pour les scripts lancés, le reste pour l'arène.
 D.mesure=(lus,joues,bati,N)=>Math.min(1,.5*Math.min(1,lus/N)+.25*Math.min(1,joues/N)+.25*Math.min(1,Math.max(0,bati)))
 D.avancer=x=>{if(!(x>D.part))return;D.part=Math.min(1,x);rideau?.style?.setProperty('--part',D.part.toFixed(3));const i=mots.findLastIndex?mots.findLastIndex(m=>D.part>=m[0]):mots.length-1-[...mots].reverse().findIndex(m=>D.part>=m[0]),p=i!==dit&&rideau?.querySelector?.('p');if(p){dit=i;p.textContent=mots[i][1]}}
 const fini=()=>{if(D.lu)return;D.lu=true;heure('lu');if(D.temps.travail)D.temps.travail=Math.round(D.temps.travail);if(carnet.retard){const L=carnet.retard;carnet.retard=null;partie.relire?.(L)}for(const f of suite.splice(0))try{f()}catch(e){console.error('départ',e)}}
 const lire=()=>{
  const L=[...document.querySelectorAll('script[type="jeu"]')],lots=L.filter(s=>s.dataset?.lot);let N=L.length,lus=0,joues=0;if(!N){fini();return}
  const noter=()=>D.avancer(D.mesure(lus,joues,0,N)),lancer=s=>new Promise(ok=>{const q=document.createElement('script');q.src=s.src;q.async=false;q.onload=q.onerror=()=>{joues++;noter();ok()};s.replaceWith(q)})
  // Le moteur 3D n'attend rien ; le reste attend le carnet, mais pas plus de deux secondes et demie après l'arrivée du dernier fichier.
  const moteur=lancer(L[0]),livre=carnet.ouvrir().then(x=>{heure('livre');return x}),pret=recus=>Promise.race([livre,recus.then(()=>pause(2500)),pause(9000)]).then(()=>{partie.lancee=true;return moteur})
  if(lots.length){ // en ligne : les scripts arrivent par lots
   N=1+lots.reduce((n,s)=>n+ +s.dataset.lot,0);const total=lots.reduce((n,s)=>n+ +s.dataset.o,0),R=lots.map(s=>D.lot(s.src,+s.dataset.lot,n=>{lus+=n*N/total;noter()})),recus=Promise.all(R);recus.then(()=>{heure('recus');try{D.temps.garde=performance.getEntriesByType('resource').filter(e=>/lot/.test(e.name)&&e.transferSize===0).length}catch{}if(!coupe)D.demander()},()=>{})
   pret(recus).then(async()=>{let de=performance.now();for(let i=0;i<R.length;i++){const T9=await R[i];R[i]=null;lots[i].remove();for(const [nom,code] of T9){const t0=performance.now();D.lancer(nom,code);D.temps.travail=(D.temps.travail||0)+performance.now()-t0;joues++;if(performance.now()-de>24){noter();await pause(0);de=performance.now()}}}noter()}).then(fini,D.panne)
   return
  }
  const demander=s=>new Promise(ok=>{const l=document.createElement('link');l.rel='preload';l.as='script';l.href=s.src;l.onload=l.onerror=()=>{lus++;noter();ok()};document.head.append(l)})
  lus++;const recus=Promise.all(L.slice(1).map(demander));recus.then(()=>{if(!coupe)D.demander()})
  pret(recus).then(async()=>{for(let i=1;i<N;i+=9){await Promise.all(L.slice(i,i+9).map(lancer));await pause(0)}}).then(fini) // par petits paquets : entre deux, l'écran respire
 }
 // Un lot : quelques dizaines de scripts dans un seul fichier, chacun après sa marque (outils/lots.py). La lame avance avec les octets ; une demande qui casse est refaite, trois fois ; un lot incomplet n'est jamais lancé.
 const MARQUE=/^\/\/@@ ([\w-]+\.js)\n/gm
 D.ouvrirLot=(t,n)=>{const P=t.split(MARQUE),T9=[];for(let i=1;i<P.length;i+=2)T9.push([P[i],P[i+1]]);if(T9.length!==n||!t.endsWith('//@@\n'))throw Error('lot incomplet : '+T9.length+' sur '+n);T9.at(-1)[1]=T9.at(-1)[1].slice(0,-5);return T9}
 D.lot=async(url,n,avance)=>{
  for(let essai=0;;essai++){
   let vu=0;const plus=k=>{vu+=k;avance(k)}
   try{const r=await fetch(url);if(!r.ok)throw Error('réponse '+r.status);let t='';const q=r.body?.getReader?.();if(q){const d=new TextDecoder();for(;;){const {done,value}=await q.read();if(done)break;t+=d.decode(value,{stream:true});plus(value.length)}t+=d.decode()}else{const o=await r.arrayBuffer();t=new TextDecoder().decode(o);plus(o.byteLength)}return D.ouvrirLot(t,n)}
   catch(e){avance(-vu);if(essai>=3)throw e;await pause(500*(essai+1))}
  }
 }
 // Chacun dans sa propre balise, dans l'ordre : ils se croient seuls, et une erreur dit encore de quel fichier elle vient.
 D.lancer=(nom,code)=>{const q=document.createElement('script');q.textContent=code+'\n//# sourceURL='+nom;document.head.append(q);q.remove()}
 // La connexion a coupé pour de bon : on le dit, et un toucher recommence.
 D.panne=e=>{console.error('départ',e);const p=rideau?.querySelector?.('p');if(p)p.textContent='La connexion a coupé. Touche l’écran pour reprendre.';document.addEventListener('pointerup',()=>location.reload(),{once:true})}
 document.addEventListener('DOMContentLoaded',lire,{once:true})
 // L'oreille : le son de tout le jeu, ouvert ici pour que l'ouverture soit décodée avant le film. Le premier toucher le réveille, même pendant le chargement : il n'y a plus de porte à passer ensuite.
 D.ecouter=()=>{if(D.oreille)return D.oreille;const C=window.AudioContext||window.webkitAudioContext;if(C)try{try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch{}D.oreille=new C()}catch{}return D.oreille}
 const gestes=['pointerup','touchend','click','keydown'],reveil=()=>{const s=D.ecouter();if(!s||s.state==='running'){for(const n of gestes)document.removeEventListener(n,reveil,{capture:true});return}try{s.resume()?.catch?.(()=>{})}catch{}};for(const n of gestes)document.addEventListener(n,reveil,{capture:true,passive:true})
 // La bande-son passe après tout le reste : on ne la demande qu'une fois les scripts du jeu arrivés, et personne ne l'attend. Son coupé à la dernière visite : elle ne vient que s'il est rendu (ouverture.js).
 let chercher=null,coupe=false;try{coupe=localStorage.getItem('heaumes.muet')==='true'}catch{}
 D.demander=()=>chercher?.();D.musique=typeof fetch==='function'&&location.protocol!=='file:'?new Promise(ok=>{chercher=()=>{chercher=null;fetch('ouverture.mp3?v=52',{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null).then(ok,()=>ok(null))}}):null
 // Le rideau s'efface sur le film, ou sur le menu.
 D.lever=()=>{if(ferme)return;ferme=true;rideau?.classList?.add('leve');setTimeout(()=>rideau?.remove?.(),700)}
 // menu : ouvrir le menu. batir : ce qui reste à préparer continue derrière. Appelé par accueil.js quand tout est lu.
 D.montrer=(menu,batir)=>{
  const de=performance.now(),total=Math.max(1,coulisses.file.length);let ouvert=false;paused=true // rien ne joue derrière l'écran
  const ouvrir=()=>{if(ouvert)return;ouvert=true;paused=false;D.encours=false;heure('menu');menu();D.lever();setTimeout(batir,0)}
  D.vite=()=>{if(typeof arrivee==='object')arrivee.finir?.();ouvrir()}
  const jouer=()=>{if(!ouvert)arrivee.jouer(ouvrir,D.lever)},film=()=>{if(ouvert)return;heure('bati');D.avancer(1);if(typeof arrivee==='object'&&arrivee.jouer)setTimeout(()=>{if(!ouvert)D.entrer(jouer)},260);else setTimeout(ouvrir,320)}
  // Le son est permis ? Le film part. Interdit tant que personne n'a touché l'écran : la porte.
  D.entrer=suite=>{
   const O=typeof ouverture16==='object'?ouverture16:null;if(!O||!D.musique||!D.ecouter()||muted){suite();return}
   if(O.porte()){D.porte(()=>O.ouvrir().then(suite));return}
   O.ouvrir().then(suite) // rien n'attend la musique : si elle n'est pas arrivée, le film part sans elle, et le thème vient après lui
  }
  // La porte : rien qu'un mot sous l'épée pleine. Ce premier geste donne aussi le plein écran (plein.js) ; le film attend que l'écran se soit replacé.
  //  Un toucher n'importe où, une touche du clavier, un bouton de la manette. Derrière elle, l'arène continue de se bâtir.
  D.porte=passer=>{
   const p=rideau?.querySelector?.('p');if(!rideau?.classList||!p){passer();return}
   let faite=false;heure('porte');rideau.classList.add('porte16');rideau.setAttribute('role','button');rideau.setAttribute('aria-label','Touche pour entrer');rideau.tabIndex=0;p.replaceChildren(...['Touche','pour','entrer'].map(m=>{const e=document.createElement('span');e.textContent=m;return e}));rideau.focus?.({preventScroll:true})
   const appuie=()=>rideau.classList.add('presse16'),passe=e=>{if(faite||e?.type==='keydown'&&(e.repeat||['Tab','Shift','Control','Alt','Meta'].includes(e.key)))return;faite=true;heure('touche');clearInterval(guet);if(typeof repet26==='object')repet26.finir();document.removeEventListener('pointerdown',appuie,true);for(const n of ['pointerup','touchend','click','keydown'])document.removeEventListener(n,passe,true);rideau.classList.add('ouverte16');if(!e?.isTrusted||typeof plein19!=='object'||!plein19.seuil(passer))passer()}
   document.addEventListener('pointerdown',appuie,true);for(const n of ['pointerup','touchend','click','keydown'])document.addEventListener(n,passe,true)
   const appuis=()=>{try{return [...navigator.getGamepads?.()||[]].some(g=>g?.buttons?.some(b=>b.pressed))}catch{return false}};let deja=appuis();const guet=setInterval(()=>{const q=appuis();if(q&&!deja)passe();deja=q;if(faite)return;if(!coulisses.pret)coulisses.avance(18);if(typeof repet26==='object')repet26.avancer(14)},40) // les chevaliers répètent (repetition.js) pendant que la carte graphique apprend ses matières
  }
  const pas=()=>{if(ouvert)return;if(coulisses.pret||performance.now()-de>D.patience){film();return}coulisses.avance(24);D.avancer(.75+.25*(1-coulisses.file.length/total));souffler(pas)};setTimeout(pas,30)
 }
}
