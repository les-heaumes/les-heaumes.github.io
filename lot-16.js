// Les Heaumes : 5 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ parties.js
'use strict'
{
 const P=partie,rempli=(o,v)=>{for(const k of Object.keys(o))if(!(k in v))delete o[k];return Object.assign(o,v)}
 const nb=(x,n=0)=>Number.isFinite(+x)&&x!==null?max(0,floor(+x)):n,objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},liste=v=>Array.isArray(v)?v:[],tri=(v,ok)=>Object.fromEntries(Object.entries(objet(v)).filter(([k])=>ok[k])),refaire=(L,N)=>{L.splice(0,L.length,...N)}
 P.volet('bourse',v=>ouvrirBourse(v),()=>purse)
 P.volet('emblemes',v=>armorial12.ouvrir(v),()=>armorial12.tenir())
 P.volet('blasons',v=>ouvrirBlasons(v),()=>book)
 P.volet('penderie',v=>penderie12.ouvrir(v),()=>penderie12.tenues)
 P.volet('achats',v=>refaire(bought,liste(v).filter(k=>furnishings[k])),()=>bought)
 P.volet('meubles',v=>{meubles=liste(v).filter(k=>furnishings[k])})
 P.volet('nid',v=>{rempli(nid,lireNid(v));meubles=[];nidRevoir()},()=>nid)
 P.volet('etages',v=>{Object.assign(etages,lireEtages(v));revoirPieces()},()=>({ouvert:etages.ouvert,acquis:etages.acquis,decor:etages.decor}))
 P.volet('bras',v=>{strength=clamp(nb(v),0,2)},()=>strength)
 P.volet('services',v=>{const d=objet(v);duty.open=tri(d.open,errands);duty.done=liste(d.done).filter(k=>errands[k])},()=>duty)
 P.volet('plumes',v=>{refaire(treasure,liste(v).filter(i=>feathers[i]));if(builtTown)scatter()},()=>treasure)
 P.volet('album',v=>rempli(album,tri(v,fishes)),()=>album)
 P.volet('quintaine',v=>{jousted=nb(v)},()=>jousted)
 P.volet('lauriers',v=>rempli(laurels,{titres:0,vaincus:[],...objet(v)}),()=>laurels)
 P.volet('contrat',v=>{contract=contracts[v]?v:null},()=>contract)
 P.volet('besace',v=>rempli(bag,Object.fromEntries(Object.entries(tri(v,foods)).filter(([,n])=>n>0).map(([k,n])=>[k,min(bagRoom,floor(n))]))),()=>bag)
 P.volet('gouts',v=>{tasted.clear();for(const k of liste(v))if(foods[k])tasted.add(k)},()=>[...tasted])
 P.volet('palmares',v=>rempli(palmares,lirePalmares(objet(v))),()=>palmares)
 P.volet('grandtournoi',v=>rempli(gala.book,{titres:0,editions:0,...objet(v)}),()=>gala.book)
 P.volet('renom',v=>{auxGradins.renom=clamp(nb(v,20),0,999)},()=>auxGradins.renom)
 P.volet('causeries',v=>rempli(souvenirs7,relit7(v)),()=>souvenirs7)
 P.volet('modes',v=>rempli(annales,lireAnnales(objet(v))),()=>annales)
 P.volet('rivaux',v=>refaire(panoplies.vus,liste(v).filter(n=>typeof n==='string')),()=>panoplies.vus)
 P.volet('visage',v=>rempli(visage,visagePropre(v||{})))
 P.volet('appris',v=>rempli(met9,objet(v)));P.volet('lecon',v=>{learned=!!v});P.volet('amis',v=>refaire(friends,liste(v).filter(c=>typeof c==='string'&&decodeKnight(c)).slice(0,12)));P.volet('partage',v=>{shareMe=v!==false&&v!==0})
 P.volet('habits',v=>{habits={...freshHabits(),...objet(v)}});P.volet('niveau',v=>{if(niveaux[v]){niveau=v;skill=niveaux[v];const o=$('#rival');if(o&&o.value!=='passif')o.value=v}});P.volet('sang',v=>{gore=v!==false});P.volet('vise',v=>setMire(v!==false,true));P.volet('dirigee',v=>{escrime.option=v===true})
 P.volet('heure',v=>{if(moods[v])mood=v});P.volet('taille',v=>{if(+v)document.documentElement?.style?.setProperty('--taille',+v)});P.volet('agres',v=>v===null?rempli(ressorts.vus,{}):Object.assign(ressorts.vus,objet(v)))
 function nidRevoir(){if(roomNow&&roomNow===nidR){roomNow.enter?.();nidBuild()}}
 function revoirPieces(){
  for(const [k,r] of Object.entries(rooms)){
   if(r.origine||etages.decor[k]){const voulu={...r.origine,...etages.decor[k]},change=JSON.stringify(voulu)!==JSON.stringify(r.decor);r.decor=voulu;if(change&&r.bati&&r.murs)try{habiller9(r,'mur')}catch(e){console.error('decor',e)}}
   for(const q of r.issues||[])if(q.clef){
    const oui=ouvert9(q),i=zones.indexOf(q.zone);if(oui&&i<0)zones.push(q.zone);else if(!oui&&i>=0)zones.splice(i,1)
    if(k===devis9[q.clef].de){
     if(!oui&&!q.achat){const D=devis9[q.clef],v=dansVille(r,q,0,-.72);q.achat={id:'achat-'+q.clef,name:D.nom+' · '+D.prix,x:v.x,z:v.z,facing:cotes9[q.cote][2],inside:true,reach:1.2,open(){proposer9(q)}}}
     const d=q.achat?doors.indexOf(q.achat):-1;if(!oui&&d<0)doors.push(q.achat);else if(oui&&d>=0)doors.splice(d,1)
     if(oui&&q.barre){q.barre.parent?.remove(q.barre);q.barre.traverse(o=>o.geometry?.dispose());q.barre=null;bois9b(r,q.cote)}else if(!oui&&!q.barre&&r.bati&&r.murs?.[q.cote]){bois9b(r,q.cote);barrer9(r,q)}}
    if(oui&&k===q.clef&&!r.bati&&builtTown)batir9(r)}}
  if(builtTown&&typeof facade9==='function'&&revoirPieces.toit!==etages.ouvert.filter(k=>k==='chambre'||k==='tourelle').length)facade9()
  revoirPieces.toit=etages.ouvert.filter(k=>k==='chambre'||k==='tourelle').length
 }
 revoirPieces.toit=etages.ouvert.filter(k=>k==='chambre'||k==='tourelle').length
 const propre=k=>!P.communs.has(k)
 P.garder=()=>{for(const [k,v] of Object.entries(P.volets))if(propre(k)&&v.tenir){const x=v.tenir();if(x!==undefined)keep.set(k,x)}}
 P.relire=sujets=>{
  const nom=P.prefixe(),L=(sujets||Object.keys(P.volets).filter(propre)).filter(k=>!sujets||(P.communs.has(k)?true:nom?k.startsWith(nom):!/^[a-z]{1,2}_/.test(k))).map(k=>nom&&k.startsWith(nom)?k.slice(nom.length):k)
  const vus=P.vus=Object.fromEntries(L.map(k=>[k,keep.get(k,undefined)]))
  for(const k of Object.keys(P.volets))if(L.includes(k)){const v=vus[k];try{P.volets[k].relire(v===undefined&&nom?structure(P.vierge[k]):v??null)}catch(e){if(!document.body)throw e;console.error('partie',k,e)}}
  redress();if(typeof donnerVisage==='function')donnerVisage(a,teintesDe(visage))
  hudKey='';seen='';updateHud();if(roam.active)townHud?.();if(typeof showBag==='function')showBag();if(typeof showContract==='function')showContract()
  signal('partie',{courante:P.courante,sujets:L})
 }
 const structure=v=>v===undefined?null:JSON.parse(JSON.stringify(v))
 const changer=nom=>{
  if(roam.active)roam.leave();if(typeof closeSheet==='function')closeSheet();if(typeof hush==='function')hush();P.garder();P.courante=nom;const neuve=keep.get('bourse',null)===null;P.relire();return neuve}
 P.entrer=(nom='histoire')=>{if(P.courante===nom)return false;const neuve=changer(nom);if(neuve)P.garder();return neuve}
 P.sortir=()=>{if(P.courante!=='libre')changer('libre')}
 P.effacer=(nom=P.courante)=>{const ici=P.courante;P.courante=nom;for(const k of Object.keys(P.volets))if(propre(k)&&k!=='visage'&&(P.volets[k].tenir||keep.get(k,null)!==null))keep.set(k,null);if(nom===ici)P.relire();P.courante=ici}
 P.monder=(m='',neuf=false)=>{
  if(m===P.monde&&!neuf||neuf&&!m)return false;if(P.courante!=='libre')changer('libre');if(roam.active)roam.leave();if(typeof closeSheet==='function')closeSheet();if(typeof hush==='function')hush();P.garder()
  if(neuf)for(const k of carnet.clefs())if(k.startsWith(m+'_')||k.startsWith(m+'h_'))carnet.ecrire(k,null)
  P.monde=m;if(m&&!niveaux[keep.get('niveau',null)])keep.set('niveau','ecuyer');P.relire();for(const k of P.experience)P.volets[k]?.relire(keep.get(k,null));if(P.courante==='libre'&&keep.get('bourse',null)===null)P.garder();return true}
 P.commencee=(nom='histoire')=>{const ici=P.courante;P.courante=nom;const oui=keep.get('bourse',null)!==null;P.courante=ici;return oui}
 const mis13=ici=>Object.fromEntries(kinds.filter(k=>typeof ici.worn?.[k]==='string'&&ici.worn[k]!==starter[k]).map(k=>[k,ici.worn[k]])),libre13=(la,ici)=>{const t9=[...(la.t||[])],n=[...(la.n||[1,1,1])],vu=[...(la.vu||[])];(ici.t||[]).forEach((D,i)=>{const j=D?[i,0,1,2].find(q=>!t9[q]):-1;if(j>=0){t9[j]=D;vu[j]=ici.vu?.[i]??null;n[j]=max(n[j]||1,ici.n?.[i]||1)}});return {...la,t:t9,n,vu}}
 carnet.fondre={bourse:(ici,la)=>({...la,coins:max(la.coins||0,ici.coins||0),wins:(la.wins||0)+(ici.wins||0),duels:(la.duels||0)+(ici.duels||0),owned:Object.fromEntries(kinds.map(k=>[k,[...new Set([...(la.owned?.[k]||[]),...(ici.owned?.[k]||[])])]])),
   worn:{...la.worn,...mis13(ici)},teints:Object.fromEntries([...new Set([...Object.keys(la.teints||{}),...Object.keys(ici.teints||{})])].map(k=>[k,{...la.teints?.[k],...ici.teints?.[k]}])),flacons:[...new Set([...(la.flacons||[]),...(ici.flacons||[])])],harnais:ici.harnais||la.harnais||'',collier:ici.collier||la.collier||''}),
  blasons:(ici,la)=>({...la,worn:ici.worn&&ici.worn!=='croix'?ici.worn:la.worn,won:[...new Set([...(la.won||[]),...(ici.won||[])])]}),
  emblemes:(ici,la)=>libre13(la,ici),penderie:(ici,la)=>Array.isArray(la)&&Array.isArray(ici)?[...la,...ici]:la}
}
//@@ plein.js
'use strict'
const plein19={refus:false,voulu:false,adresse:'https://les-heaumes.github.io/',site:globalThis.site19===true}
{
 const P=plein19,E=document.documentElement,dom=typeof document.createElement==='function'&&!!document.body&&!!E&&typeof document.body.append==='function',nav=globalThis.navigator||{},ua=String(nav.userAgent||'')
 const prendre=E?.requestFullscreen||E?.webkitRequestFullscreen,rendre=document.exitFullscreen||document.webkitExitFullscreen
 P.iphone=/iPhone|iPod/.test(ua);P.ipad=/iPad/.test(ua)||/Macintosh/.test(ua)&&(nav.maxTouchPoints||0)>1
 P.app=nav.standalone===true||!!globalThis.matchMedia?.('(display-mode: standalone),(display-mode: fullscreen),(display-mode: minimal-ui)')?.matches
 P.permis=()=>!!prendre&&(document.fullscreenEnabled??document.webkitFullscreenEnabled)===true
 P.plein=()=>!!(document.fullscreenElement||document.webkitFullscreenElement)
 P.auto=()=>keep.get('plein',!P.ipad)!==false
 P.entrer=()=>{if(!P.permis()||P.plein())return false;P.voulu=true;try{prendre.call(E,{navigationUI:'hide'})?.catch?.(()=>{P.refus=true})}catch{P.refus=true}if(dom)guetter();return true}
 P.remonter=()=>{
  for(const d of document.querySelectorAll?.('dialog[open]')||[]){
   const z=d.getBoundingClientRect(),e=document.elementFromPoint(z.left+z.width/2,z.top+z.height/2);if(!e||e.closest('dialog[open]')||!d.matches(':modal'))continue
   const lieu=d.parentNode,apres=d.nextSibling,foyer=d.contains(document.activeElement)?document.activeElement:null,defile=[...d.querySelectorAll('*')].filter(e=>e.scrollTop||e.scrollLeft).map(e=>[e,e.scrollTop,e.scrollLeft])
   d.remove();d.removeAttribute('open');lieu.insertBefore(d,apres);d.showModal()
   try{for(const n of d.getAnimations({subtree:true}))if(n.effect?.getTiming().iterations!==Infinity)n.finish()}catch{}
   for(const [e,y,x] of defile){e.scrollTop=y;e.scrollLeft=x}foyer?.focus?.({preventScroll:true})}}
 const guetter=()=>{let n=0;const voir=()=>{if(P.plein())P.remonter();if(++n<100)requestAnimationFrame(voir)};requestAnimationFrame(voir)}
 P.sortir=()=>{P.voulu=false;try{rendre?.call(document)?.catch?.(()=>{})}catch{}}
 P.seuil=suite=>{
  if(!P.amorcer())return false;let parti=false;const noms=['fullscreenchange','webkitfullscreenchange','fullscreenerror','webkitfullscreenerror'],va=e=>{if(parti)return;parti=true;setTimeout(()=>{if(e&&!P.plein())P.refus=P.voulu=false;suite()},e?90:0)}
  for(const n of noms)document.addEventListener(n,va,{once:true});setTimeout(va,900);return true}
 P.amorcer=()=>{if(P.refus||P.app||!P.auto()||!P.permis()||P.plein()||globalThis.innerHeight>=(globalThis.screen?.height||1e9)-4)return false;return P.entrer()}
 if(dom){
  const change=()=>{const la=P.plein();document.body.classList.toggle('plein19',la);if(la){P.remonter();setTimeout(P.remonter,120)}if(!la){if(P.voulu){P.refus=true;if(!paused&&!ended&&!roam.active&&!wire&&!$('#menu').open)togglePause()}P.voulu=false}if(typeof accueil==='object'&&accueil.ouvert){accueil.pose9=true;accueil.redire()}boutonner()}
  for(const n of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,change)
  $('#menu')?.addEventListener('click',e=>{if(e.isTrusted!==false&&e.target?.closest?.('.fleche,.medaille,.gold,.avis9 button:not(.ferme9)'))P.amorcer()},true)
  const dessin=on=>'<svg viewBox="0 0 32 32" aria-hidden="true"><path d="'+(on?'M12 5v7H5M27 12h-7V5M20 27v-7h7M5 20h7v7':'M5 12V5h7M20 5h7v7M27 20v7h-7M12 27H5v-7')+'"/></svg>'
  const rond=make('button','rond19');rond.type='button'
  const boutonner=()=>{const on=P.plein(),utile=!P.app&&(P.permis()||P.iphone);rond.hidden=!utile;const n=on?'Quitter le plein écran':'Plein écran';if(rond.title!==n){rond.title=n;rond.setAttribute('aria-label',n);rond.innerHTML=dessin(on)}}
  rond.onclick=()=>{if(typeof sonMenu==='function')sonMenu('reglage');if(P.iphone&&!P.permis())P.carte();else if(P.plein()){P.sortir();P.refus=true}else{P.refus=false;P.entrer()}}
  if(P.site)globalThis.pause19=()=>P.pause()
  P.pause=()=>{if(!paused&&!ended&&!roam.active&&!wire&&!$('#menu')?.open)togglePause()}
  boutonner();const tete=$('#menu')?.querySelector?.('.tete');tete?.append(rond)
  let colis='',colisDe=0;const lien=()=>P.adresse+(colis?'#partie='+colis:'')
  const preparer=()=>{if(P.site||!P.adresse||typeof amis!=='object'||!amis.emporter||Date.now()-colisDe<2500)return;colisDe=Date.now();amis.emporter().then(c=>{colis=c||'';for(const l of document.querySelectorAll('.aller19'))l.href=lien()}).catch(()=>{})}
  P.aller=(classe,...dedans)=>{preparer();const l=make('a',classe+' aller19');l.append(...dedans);l.href=lien();l.target='_blank';l.rel='noopener';l.addEventListener('pointerdown',()=>{colisDe=0;preparer()});l.addEventListener('click',()=>keep.set('adresse19vu',true));return l}
  P.partir=()=>{const l=P.aller('');l.hidden=true;($('#menu')?.open?$('#menu'):document.body).append(l);l.click();setTimeout(()=>l.remove(),900)}
  const icones={page:'<path d="M6 5h20v13H6z"/><path d="M6 23h20M6 28h13"/>',points:'<circle cx="7" cy="16" r="2.6"/><circle cx="16" cy="16" r="2.6"/><circle cx="25" cy="16" r="2.6"/>',partage:'<path d="M11 12H7v16h18V12h-4M16 21V4M10.500 9 16 3.500 21.500 9"/>',plus:'<path d="M6 6h20v20H6zM16 11v10M11 16h10"/>'}
  const touche=(k,mot)=>{const s=make('span','touche19'+(k==='points'?' pleine19':''));s.innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true">'+icones[k]+'</svg>';if(mot)s.append(make('b','',mot));return s}
  const pas=(titre,...L)=>{const a=make('article',''),d=make('div','suite19');L.forEach((o,i)=>{if(i)d.append(make('i','','›'));d.append(typeof o==='string'?make('b','',o):o)});a.append(make('h3','',titre),d);return a}
  let carte=null
  P.carte=()=>{
   if(!carte){
    carte=make('dialog','');carte.id='carte19';const fermer=button('J’ai compris',()=>carte.close(),'gold');const boite=make('div','boite19');boite.append(make('h2','','Tout l’écran pour le jeu'))
    if(P.adresse&&!P.site)boite.append(P.aller('gold ouvrir19','Ouvrir le jeu seul'))
    const un=pas('Le mieux : comme une application',touche('partage','Partager'),touche('plus','Sur l’écran d’accueil'));if(P.site)un.append(make('small','','Fais-le avant de commencer : l’application garde sa propre partie.'))
    const glisser=button('Cacher les barres',()=>{carte.close();try{parent.postMessage('glisse19',location.origin)}catch{}},'puce');glisser.type='button'
    boite.append(un,P.site&&parent!==globalThis?pas('Ou tout de suite',glisser):pas('Ou tout de suite, dans Safari',touche('page'),touche('points'),'Masquer la barre d’outils'),fermer)
    carte.append(boite);carte.addEventListener('click',e=>{if(e.target===carte)carte.close()});document.body.append(carte)}
   if(!carte.open)carte.showModal();keep.set('plein19vu',true)}
  if(typeof accueil==='object'){
   const seul=o=>P.site||!P.adresse?null:P.aller('inter geste10',o.el2('span','',make('strong','','Le jeu à son adresse'),make('small','','Sans rien autour, et ta partie te suit')),make('i',''))
   accueil.rayons.unshift(o=>P.app?null:P.permis()?o.rayon('Écran','confort',o.inter('Plein écran',P.ipad?'Un geste vers le bas en fait sortir':'Le jeu prend tout l’écran dès que tu joues',P.plein()||P.auto()&&!P.ipad,()=>{const on=!(P.plein()||P.auto()&&!P.ipad);keep.set('plein',on);if(on){P.refus=false;P.entrer()}else P.sortir()}),seul(o)):P.iphone?o.rayon('Écran','confort',o.geste('Plein écran','Les gestes qui marchent sur un iPhone',P.carte),seul(o)):P.site?null:o.rayon('Écran','confort',seul(o)))
   accueil.avis.unshift(()=>{if(P.site||!P.adresse||keep.get('adresse19vu',false)||online.size||visite.active)return null;preparer();return {petit:'Le jeu a son adresse',grand:'Joue sans rien autour',texte:'Un simple lien pour tes amis, et ta partie te suit.',bouton:'Y aller',fn:P.partir,ferme:()=>keep.set('adresse19vu',true)}})
   accueil.avis.push(()=>P.iphone&&!P.app&&!P.permis()&&!keep.get('plein19vu',false)?{petit:'Sur ton iPhone',grand:'Joue en plein écran',texte:'Deux gestes, et les barres s’en vont.',bouton:'Montre-moi',fn:P.carte}:null)}
 }
}
//@@ essai.js
'use strict'
const banc10={on:false,plein:99999,bas:30000,suites:[]}
{
 const E=banc10,dom=typeof document.createElement==='function'&&!!document.body
 E.on=dom&&keep.get('essai',true)!==false
 E.remplir=()=>{if(!E.on||partie.monde||partie.courante!=='libre'||purse.coins>=E.bas)return false;purse.reel??=purse.coins;purse.coins=E.plein;savePurse();hudKey='';updateHud();if(typeof accueil==='object'&&accueil.ouvert)setText('#purseMenu',String(purse.coins));return true}
 E.regler=v=>{E.on=!!v;keep.set('essai',E.on);if(E.on)E.remplir();else if(partie.courante==='libre'&&purse.reel!==undefined){purse.coins=purse.reel;delete purse.reel;savePurse()}hudKey='';updateHud()}
 E.tout=()=>{
  for(const k of kinds)purse.owned[k]=Object.keys(wares[k].items)
  if(typeof entrees9==='object')purse.entrees=Object.keys(entrees9);if(typeof robes9==='object')for(const k in robes9)purse.betes[k]={r:robes9[k].map(o=>o.id),p:parures9[k].map(o=>o.id)}
  for(const k in blasons)if(!book.won.includes(k))book.won.push(k);keep.set('blasons',book)
  partie.volets.etages.relire({ouvert:Object.keys(devis9),acquis:Object.fromEntries(Object.entries(decors9).map(([g,L])=>[g,Object.keys(L)])),decor:etages.decor});sauver9()
  for(const [k,G] of Object.entries(nidGoods))if(!G.gift&&!(nid.stock[k]>0)&&!ouPose9(k).length)nid.stock[k]=1;nidSave()
  for(const f of E.suites)try{f()}catch(e){if(!dom)throw e;console.error('essai',e)}
  savePurse();hudKey='';updateHud();return true
 }
 E.zero=()=>{partie.effacer('libre');E.remplir()}
 let n=0;listeners.push(name=>{if(name==='partie'||name==='round'||name==='town'||name==='ready'||name==='draw'&&!(++n%240))E.remplir()});E.remplir()
 let sur=0
 accueil.rayons.push(o=>{
  if(partie.courante!=='libre')return null
  if(partie.monde)return o.rayon('À l’essai','confort',o.geste('Revenir à ma partie','Ton chevalier, ta bourse et ta maison t’attendent',()=>{o.bruit('destination');debut13.monde(false)}),o.geste('Recommencer à neuf','Une chemise, trois sous, tout à refaire',()=>{o.bruit('destination');debut13.monde(true,true)}))
  const fait=(s,k='reglage')=>{o.peindre();o.mot(s);o.bruit(k)},efface=o.geste(sur?'Appuie encore pour effacer':'Repartir de zéro',sur?'Tenues, pièces, maison et victoires de la partie libre':'Pour essayer le jeu comme la première fois',()=>{
   if(!sur){sur=setTimeout(()=>{sur=0;if(accueil.ouvert)o.peindre()},4000);o.bruit('choix');o.peindre();return}clearTimeout(sur);sur=0;E.zero();fait('La partie libre repart de zéro.')})
  if(sur)efface.classList.add('sur10')
  return o.rayon('À l’essai','confort',
   o.inter('Bourse pleine',E.on?'Toujours de quoi tout acheter, sauf dans l’histoire':'Tu comptes tes vraies pièces',E.on,()=>E.regler(!E.on)),
   o.geste('Voir comme un nouveau joueur','En chemise et sans armure. Ta partie reste à côté, intacte',()=>{o.bruit('destination');debut13.monde(true)}),
   o.geste('Tout débloquer','Tenues, armes, bêtes, broderies, meubles et pièces de la maison',()=>{E.tout();fait('Tout est à toi. Passe au miroir de ta maison.')}),efface)})
}
//@@ manette.js
'use strict'
const manette={actif:false,nom:'',famille:'xbox',cible:null,vibre:true,inverse:false,plans:[],x:.5,y:.45}
{
 const M=manette,dom=typeof document.createElement==='function'&&!!document.body,nav=globalThis.navigator
 {const o=keep.get('manette',null);if(o&&typeof o==='object'){M.vibre=o.vibre!==false;M.inverse=o.inverse===true}}
 const garder=()=>keep.set('manette',{vibre:M.vibre,inverse:M.inverse})
 const noms={xbox:['A','B','X','Y','LB','RB','LT','RT'],sony:['✕','○','□','△','L1','R1','L2','R2'],nintendo:['B','A','Y','X','L','R','ZL','ZR']}
 M.bouton=i=>noms[M.famille][i]
 M.deviner=id=>/dual|playstation|sony|054c/i.test(id)?'sony':/nintendo|joy-?con|switch|057e/i.test(id)?'nintendo':'xbox'
 M.envoyer=(code,bas)=>{document.dispatchEvent(new KeyboardEvent(bas?'keydown':'keyup',{code,key:{Enter:'Enter',Escape:'Escape',Space:' '}[code]||code,bubbles:true,cancelable:true}))}
 const coup=code=>{M.envoyer(code,true);M.envoyer(code,false)}
 const tenus=new Map()
 const appuyer=(i,code)=>{if(tenus.has(i))relacher(i);tenus.set(i,code);M.envoyer(code,true)},relacher=i=>{const c=tenus.get(i);if(c===undefined)return;tenus.delete(i);M.envoyer(c,false)}
 const piloter=(x,y)=>{if(stick===null||stick==='manette'){stick='manette';stickX=x;stickZ=y}},rendre=()=>{if(stick==='manette'){stick=null;stickX=stickZ=0}}
 const val=(g,i)=>{const b=g.buttons?.[i];return b===undefined||b===null?0:typeof b==='number'?b:max(+b.value||0,b.pressed?1:0)}
 const manche=(x,y,mort)=>{x=+x||0;y=+y||0;const L=hypot(x,y);if(L<mort)return {x:0,y:0,L:0};const k=min(1,(L-mort)/(.93-mort));return {x:x/L*k,y:y/L*k,L:k}}
 const prises=()=>{try{return [...(nav?.getGamepads?.()||[])].filter(g=>g&&g.connected!==false&&g.buttons?.length>3)}catch{return []}}
 const remue=g=>[...g.buttons].some((b,i)=>val(g,i)>.4)||[...g.axes||[]].slice(0,4).some(v=>abs(v)>.45)
 const ouvert=o=>!!o&&!o.hidden&&o.isConnected!==false
 M.plans.push(()=>dom&&document.querySelector('dialog[open]'),()=>$('#talk'),()=>$('#boutique'),()=>$('#finish'))
 const plan=()=>{if(!dom)return null;for(const f of M.plans){const o=f();if(ouvert(o))return o}return paused&&!ended?document.body:null}
 const visible=o=>!o.disabled&&o.getClientRects().length>0&&!o.closest('[hidden],[inert]')&&getComputedStyle(o).visibility!=='hidden'
 const prenables=P=>[...(P===document.body?document.querySelectorAll('#pauseLabel,header button'):P.querySelectorAll('button,select,input,summary')),...(P.id==='boutique'?[$('#cabine19')].filter(Boolean):[])].filter(visible)
 let dernier=null,ou={x:0,y:0,texte:''},lieu=null
 M.viser=(o,bruit=true)=>{
  if(M.cible===o)return;M.cible?.classList?.remove('vise10');M.cible=o;if(!o)return
  o.classList.add('vise10');o.scrollIntoView?.({block:'nearest',inline:'nearest'});const r=o.getBoundingClientRect();ou={x:(r.left+r.right)/2,y:(r.top+r.bottom)/2,texte:o.textContent};if(bruit&&typeof sonMenu==='function')sonMenu('survol')}
 const retrouver=L=>L.find(o=>o.textContent===ou.texte&&ou.texte)||L.map(o=>{const r=o.getBoundingClientRect();return [hypot((r.left+r.right)/2-ou.x,(r.top+r.bottom)/2-ou.y),o]}).sort((p,q)=>p[0]-q[0])[0]?.[1]
 const premier=(P,L)=>L.find(o=>o.matches('.combattre,#again,#pauseLabel'))||(P.id==='talk'?L[0]:null)||L.find(o=>o.closest('#sheetBody')&&o.matches('.on'))||L.find(o=>o.closest('#sheetBody,.corps')&&!o.matches('.retour'))||L.find(o=>o.matches('.gold'))||L[0]
 M.suivre=P=>{const L=prenables(P);if(!L.length){M.viser(null);return L}const page=P.id+'/'+(P.id==='menu'?accueil.vue:P.id==='boutique'?sheet?.shop?.id:P.id==='talk'?$('#talkText').textContent:'');if(lieu!==page){lieu=page;M.viser(premier(P,L),false)}else if(!M.cible||!M.cible.isConnected||!L.includes(M.cible))M.viser(retrouver(L),false);return L}
 M.aller=(P,dx,dy)=>{
  const L=M.suivre(P),o=M.cible;if(!o)return false
  if(dx&&o.matches('input[type=range]')){o.value=+o.value+dx*(+o.step||1)*(((+o.max||100)-(+o.min||0))/(+o.step||1)>40?4:1);for(const n of ['input','change'])o.dispatchEvent(new Event(n,{bubbles:true}));return true}
  if(dx&&o.tagName==='SELECT'){const i=clamp(o.selectedIndex+dx,0,o.options.length-1);if(i!==o.selectedIndex){o.selectedIndex=i;o.dispatchEvent(new Event('change',{bubbles:true}))}return true}
  const c=o.getBoundingClientRect(),cx=(c.left+c.right)/2,cy=(c.top+c.bottom)/2;let best=null,s=1e9
  for(const q of L){if(q===o||q.contains(o)||o.contains(q))continue;const r=q.getBoundingClientRect(),x=(r.left+r.right)/2,y=(r.top+r.bottom)/2;if((dx?dx*(x-cx):dy*(y-cy))<7)continue
   const devant=max(0,dx?dx>0?r.left-c.right:c.left-r.right:dy>0?r.top-c.bottom:c.top-r.bottom),ecart=dx?max(0,r.top-c.bottom,c.top-r.bottom):max(0,r.left-c.right,c.left-r.right),n=devant+ecart*3.2+(dx?abs(y-cy):abs(x-cx))*.34;if(n<s){s=n;best=q}}
  if(best){M.viser(best);return true}return false}
 M.choisir=P=>{M.suivre(P);const o=M.cible;if(!o)return;enableAudio();if(o.tagName==='SELECT'){o.selectedIndex=(o.selectedIndex+1)%o.options.length;o.dispatchEvent(new Event('change',{bubbles:true}))}else o.click()}
 M.revenir=P=>{
  if(P===document.body){togglePause();return}
  const q=s=>[...P.querySelectorAll(s)].find(visible)
  if(P.id==='talk')hush();else if(P.id==='boutique')$('#sheetClose').click();else{const o=q('.retour,.fermer,[aria-label="Fermer"],[data-retour]')||q('.reprise');o?.click()}}
 M.onglet=(P,s)=>{
  if(accueil.touches&&P.id==='menu'){accueil.touches(s);return}
  const L=[...P.querySelectorAll(P.id==='boutique'?'#sheetTabs button':'[role=tab],.onglets button')].filter(o=>!o.disabled),i=L.findIndex(o=>o.matches('.on,[aria-selected=true]'));if(L.length<2)return
  const o=L[(max(0,i)+s+L.length)%L.length];o.click();o.scrollIntoView?.({block:'nearest',inline:'center'});ou.texte=''}
 const defilant=P=>{for(let e=M.cible;e&&e!==P.parentNode;e=e.parentElement)if(e.scrollHeight>e.clientHeight+4&&/auto|scroll/.test(getComputedStyle(e).overflowY))return e;return [...P.querySelectorAll('#sheetBody,.defile9,.liste9,.long12c')].find(e=>e.scrollHeight>e.clientHeight+4)||null}
 const ID=4242;let main=null,tient=null
 if(dom&&globalThis.Element?.prototype?.setPointerCapture)for(const n of ['setPointerCapture','releasePointerCapture']){const f=Element.prototype[n];Element.prototype[n]=function(id){if(id!==ID)return f.call(this,id)}}
 const doigt=(type,o)=>o?.dispatchEvent(new PointerEvent(type,{pointerId:ID,pointerType:'touch',isPrimary:true,button:0,buttons:type==='pointerup'?0:1,clientX:M.x*innerWidth,clientY:M.y*innerHeight,bubbles:true,cancelable:true}))
 const sous=()=>document.elementFromPoint(M.x*innerWidth,M.y*innerHeight)||C
 const montrerMain=on=>{if(!dom)return;if(!main){if(!on)return;main=make('div','');main.id='main10';main.innerHTML='<svg viewBox="0 0 40 44"><path d="M13 3c2.300 0 3.600 1.700 3.600 4v10l1-.200c1-1.700 4.700-1.500 5.200.500 1.600-1.200 4.600-.500 4.800 1.700 1.900-.600 4.400.600 4.400 3.200v7.800c0 6.300-3.800 10.500-10.200 10.500-5.200 0-7.700-2-10-6L6.600 25c-1.200-2.100.300-4.500 2.700-4.300V7c0-2.300 1.400-4 3.700-4z"/></svg>';document.body.append(main)}main.hidden=!on;if(on)main.style.transform=`translate(${(M.x*innerWidth).toFixed(1)}px,${(M.y*innerHeight).toFixed(1)}px) scale(${tient?.88:1})`}
 const lacherMain=()=>{if(!tient)return;const q=tient;tient=null;doigt('pointerup',q.o===C?C:sous())}
 const bas=[];let repete=0,sens='',fouet=false,visee='',vivant=0
 const sensDe=(m,g)=>{const x=(val(g,15)>.5?1:0)-(val(g,14)>.5?1:0),y=(val(g,13)>.5?1:0)-(val(g,12)>.5?1:0);if(x||y)return [x,x?0:y];if(m.L<.5)return [0,0];return abs(m.x)>abs(m.y)?[Math.sign(m.x),0]:[0,Math.sign(m.y)]}
 const flotte=()=>a.sol||a.sous||typeof fer9==='object'&&fer9.actif
 M.pas=(g,d)=>{
  const neuf=i=>val(g,i)>.5&&!bas[i],fini=i=>val(g,i)<=.5&&!!bas[i],mg=manche(g.axes?.[0],g.axes?.[1],.2),md=manche(g.axes?.[2],g.axes?.[3],.22)
  const scene=typeof stage==='object'&&stage,film=dom&&(depart.encours||!!arrivee.acte&&arrivee.acte!=='fini'),P=film?null:plan(),nid=!P&&pastime?.kind==='nid',assis=!P&&typeof auxGradins==='object'&&auxGradins.assis,apercu=typeof essayage==='object'&&essayage.actif
  for(const i of [...tenus.keys()])if(fini(i)||P&&i<8)relacher(i)
  if(nid||P||assis||film||apercu)rendre()
  montrerMain(nid&&M.actif);if(!nid)lacherMain()
  if(!P){if(M.cible)M.viser(null);lieu=null}
  const [sx,sy]=sensDe(mg,g),cle=sx+','+sy;let pousse=false;if(!sx&&!sy){sens='';repete=0}else if(cle!==sens){sens=cle;repete=.36;pousse=true}else if((repete-=d)<=0){repete=.13;pousse=true}
  const un=[0,1,2,3].some(neuf)
  if(film||apercu||scene&&!paused&&!P){if(un||neuf(9))coup('Enter')}
  else if(P){
   M.suivre(P);if(pousse&&!M.aller(P,sx,sy)&&sy){const e=defilant(P);if(e)e.scrollTop+=sy*90}
   if(neuf(0))M.choisir(P);else if(neuf(1))M.revenir(P);else if(neuf(4))M.onglet(P,-1);else if(neuf(5))M.onglet(P,1);else if(neuf(9)&&P===document.body)togglePause()
   else if((neuf(8)||neuf(9))&&P.id==='menu')M.revenir(P)
   if(md.L){const e=defilant(P);if(e&&abs(md.y)>.1)e.scrollTop+=md.y*d*1000;if(P.id==='boutique'&&sheet?.turn!==undefined&&abs(md.x)>abs(md.y)){if(sheet.fixe)tournette13.manche(md.x,0,d);else if(cabine19.solo){cabine19.tour+=md.x*d*3.2;cabine19.oisif=0}else sheet.turn+=md.x*d*3.2}}
  }
  else if(assis){if(un&&!neuf(1))coup('Enter');if(neuf(1))coup('Escape');const x=abs(md.x)>abs(mg.x)?md.x:mg.x;if(abs(x)>.3){auxGradins.cap=clamp(auxGradins.cap-x*d*1.6,-1.5,1.5);auxGradins.repos=0}if(neuf(9))coup('KeyP')}
  else if(nid){
   const v=tient?.38:.62,k=min(innerWidth,innerHeight);M.x=clamp(M.x+mg.x*d*v*k/innerWidth*1.5,.01,.99);M.y=clamp(M.y+mg.y*d*v*k/innerHeight*1.5,.01,.99)
   if(neuf(0)){const o=sous();tient={o,x:M.x,y:M.y};doigt('pointerdown',o)}else if(tient&&mg.L)doigt('pointermove',tient.o)
   if(fini(0)&&tient){const q=tient,b=q.o.closest?.('button');lacherMain();if(b&&sous().closest?.('button')===b)b.click()}
   if(md.L)tournette13.manche(md.x,md.y*(M.inverse?-1:1),d);if(neuf(10)||neuf(11))tournette13.remettre()
   {const z=val(g,7)-val(g,6);if(abs(z)>.1){if(accrocher9.plan==='mur')pastime.shot.zoom=clamp(pastime.shot.zoom*Math.exp(-z*d),4.5,16);else tournette13.loupe(Math.exp(-z*d))}}
   if(neuf(2)||neuf(5))nidTurn();if(neuf(4))nidStow();if(neuf(3)){const L=[...document.querySelectorAll('#nidVues button')].filter(visible),i=L.findIndex(o=>o.matches('.on')||o.dataset.plan===accrocher9.plan);L[(i+1)%max(1,L.length)]?.click()}if(neuf(1)||neuf(9))$('#nidDone').click()
  }
  else if(!paused&&!veiled9()){
   piloter(mg.x,mg.y)
   if(roam.active){
    yaw-=md.x*d*2.7;pitch=clamp(pitch+md.y*d*1.35*(M.inverse?-1:1),.073,1.27);const z=val(g,7)-val(g,6)+(val(g,12)>.5?1:0)-(val(g,13)>.5?1:0);if(abs(z)>.1&&!pastime)zoom=clamp(zoom*Math.exp(-z*d*.9),3.3,14)
    if(neuf(0))appuyer(0,'Enter');if(neuf(1)&&pastime)pastime.key('leave');if(neuf(3)&&!pastime)coup('KeyG');if(neuf(2)&&!pastime)$('#rideButton').onclick?.();if(neuf(4)&&!pastime)openMap();if(neuf(10)||neuf(11))resetCamera()
   }else if(flotte()){for(const i of [0,1,2,3,4,5,7])if(neuf(i))coup('Space');if(neuf(6))appuyer(6,'ShiftLeft')}
   else{
    if(neuf(0))coup('KeyC');if(neuf(1))coup('KeyK');if(neuf(3))coup('KeyG');if(neuf(5))coup('KeyR')
    if(neuf(2))appuyer(2,'Space');if(neuf(7))appuyer(7,'KeyF');if(neuf(4))appuyer(4,'KeyE');if(neuf(6))appuyer(6,'ShiftLeft')
    if(neuf(11))fight.lock?.();if(neuf(10))resetCamera()
    const s=md.L>.72?abs(md.x)>abs(md.y)?md.x<0?'KeyU':'KeyO':md.y<0?'KeyI':'KeyJ':'',garde=pointerGuard()
    if(fight.locked||garde){if(s&&!fouet){fouet=true;visee=s;garde?M.envoyer(s,true):coup(s)}else if(!s&&md.L<.45){if(visee&&garde)M.envoyer(visee,false);visee='';fouet=false}}
    else{yaw-=md.x*d*2.7;pitch=clamp(pitch+md.y*d*1.35*(M.inverse?-1:1),.073,1.27)}
    for(const [i,c] of [[12,'KeyI'],[13,'KeyJ'],[14,'KeyU'],[15,'KeyO']])if(neuf(i))appuyer(i,c)
   }
   if(neuf(9))coup('KeyP');if(neuf(8)){if(acharne.actif)acharne.finir();else $('#kit').onclick?.()}
  }
  for(let i=0;i<17;i++)bas[i]=val(g,i)>.5
 }
 const veiled9=()=>roam.active&&typeof veiled!=='undefined'&&!!veiled
 M.poser=()=>{for(const i of [...tenus.keys()])relacher(i);lacherMain();bas.length=0;rendre();if(M.cible)M.viser(null);lieu=null;fouet=false;visee=''}
 M.prendre=on=>{if(M.actif===on)return;M.actif=on;if(dom){document.body.classList.toggle('manette10',on);document.body.dataset.manette=M.famille;for(const [k,i] of [['A',0],['B',1],['X',2],['Y',3],['G',4],['D',5]])document.body.style.setProperty('--b'+k,'"'+M.bouton(i)+'"')}if(!on)M.poser();hudKey=''}
 M.secouer=(fort,doux,ms)=>{if(!M.vibre||!M.actif||!dernier)return;try{const v=dernier.vibrationActuator;const p=v?.playEffect?v.playEffect('dual-rumble',{duration:ms,strongMagnitude:clamp(fort),weakMagnitude:clamp(doux)}):dernier.hapticActuators?.[0]?.pulse?.(clamp(max(fort,doux)),ms);p?.catch?.(()=>{})}catch{}}
 listeners.push((name,e)=>{
  if(!M.actif||roam.active&&name!=='smash')return
  if(name==='hit'){if(e.q===a)M.secouer(.45+.05*min(10,e.points||0),.6,150);else if(e.p===a)M.secouer(.1,.38,70)}
  else if(name==='block'){if(e.p===a||e.q===a)M.secouer(.2,.5,80)}else if(name==='parry'){if(e.p===a)M.secouer(.7,.7,120)}else if(name==='land'){if(e.p===a&&e.loss)M.secouer(.8,.4,180)}else if(name==='end')M.secouer(.6,.8,420)
 })
 M.nommer=g=>{dernier=g;const f=M.deviner(g.id||'');if(f!==M.famille){M.famille=f;if(M.actif){M.actif=false;M.prendre(true)}}M.nom=String(g.id||'Manette').replace(/\s*\(.*?\)\s*|extended gamepad|wireless controller/gi,' ').replace(/\s+/g,' ').trim()||'Manette'}
 M.saluer=()=>{if(M.salue)return;M.salue=true;say(`Manette · ${M.bouton(2)} frappe, ${M.bouton(0)} esquive, ${M.bouton(6)} garde`,4.6)}
 if(dom&&typeof nav?.getGamepads==='function'){
  let avant=0;const tour=(now,seul)=>{
   const L=prises();if(!L.length){if(M.actif)M.prendre(false);M.la=false;if(seul!==true)setTimeout(()=>requestAnimationFrame(tour),500);return}
   M.la=true;const d=min(.05,max(0,(now-avant)/1000));avant=now;const g=L.find(q=>q.index===dernier?.index&&q.id===dernier?.id)&&(!L.some(q=>q.index!==dernier.index&&remue(q)))?L.find(q=>q.index===dernier.index):L.find(remue)||L[0]
   if(!dernier||g.index!==dernier.index||g.id!==dernier.id){M.nommer(g);if(accueil.ouvert&&accueil.vue==='duel')accueil.redire?.()}dernier=g;if(remue(g))M.vive=now
   if(!M.actif&&remue(g)){enableAudio();M.prendre(true);M.saluer();for(let i=0;i<17;i++)bas[i]=val(g,i)>.5;if(!plan()&&!paused){}}
   else if(M.actif&&!document.hidden)M.pas(g,d)
   if(seul!==true)requestAnimationFrame(tour)}
  M.relire=now=>{if(M.la)tour(now,true)}
  requestAnimationFrame(tour);window.addEventListener('gamepaddisconnected',()=>{if(!prises().length&&M.actif){M.prendre(false);if(!roam.active&&!paused&&!ended&&!$('#menu').open)togglePause();say('La manette s’est éteinte',2.6)}})
  document.addEventListener('pointerdown',e=>{if(M.actif&&e.isTrusted)M.prendre(false)},{capture:true,passive:true})
 }
 M.legende=()=>[[M.bouton(2),'Frapper, tenir pour un coup appuyé'],['Manche droit','Plongeant, fauche, revers'],[M.bouton(0),'Esquiver'],[M.bouton(6),'Garder'],[M.bouton(5),'Charger'],[M.bouton(3),'Saisir'],[M.bouton(1),'Pied'],[M.bouton(4),'Ramasser, viser, lancer']]
 accueil.rayons.push(o=>{
  const la=M.la,l=make('div','legende10');for(const [b,s] of M.legende())l.append(o.el2('span','',make('b','',b),document.createTextNode(s)))
  const etat=o.el2('div','etat10',make('strong','',la?(M.nom||'Manette')+' est prête':'Aucune manette pour l’instant'),make('small','',la?'Elle mène aussi la ville, les boutiques et les menus.':'Allume-la, associe-la dans les réglages Bluetooth de ta tablette, reviens ici et appuie sur un de ses boutons.'))
  return o.rayon('Manette','confort manette9',etat,o.inter('Vibrations','Elle tremble quand un coup porte',M.vibre,()=>{M.vibre=!M.vibre;garder();M.secouer(.5,.5,160)}),o.inter('Vue inversée','Manche droit vers le haut : regarder en bas',M.inverse,()=>{M.inverse=!M.inverse;garder()}),l)})
}
//@@ repetition.js
'use strict'
const repet26={on:true,etat:'',pas:0,ms:0,fin:0,limite:900,minuteries:0,avancer:()=>false,finir(){},auMenu:()=>false}
{
 const Q=repet26,GESTES='hit hit kick hit evade grip hit shove rush hit slam hit evade kick'.split(' '),NATIFS=['setTimeout','setInterval','requestAnimationFrame','requestIdleCallback'];let reel=null,vrais=null,tete=null,doigt=-9999
 const tenus=()=>{const T9={appris:()=>met9,habits:()=>habits,lecon:()=>learned,agres:()=>ressorts.vus,visage:()=>visage};for(const [k,v] of Object.entries(partie.volets))if(v.tenir)T9[k]=v.tenir;return T9},dire=f=>JSON.stringify(f()??null)
 const entrer=()=>{
  const {on,garde,dernier,suivant}=panoplies;reel={v:{bot,skill,free,limitSeconds,muted,yaw,pitch,zoom,foeLook,manner,paused},rival:{on,garde,dernier,suivant},courante:partie.courante,suite:typeof avance13==='object'?avance13.suite:null,mouler:donnerVisage,pret:coulisses.pret,reflet:reflect}
  if(reel.suite)avance13.suite=null
  partie.courante='visite';muted=bot=free=true;limitSeconds=0;skill=.65;paused=false;if(foeLook)panoplies.garde=true;else panoplies.on=false
  coulisses.pret=true
  reflect=()=>{}
  const mouler=donnerVisage;donnerVisage=(p,v)=>{if(p!==b)mouler(p,v)}
  vrais={};for(const k of NATIFS)if(typeof globalThis[k]==='function'){vrais[k]=globalThis[k];globalThis[k]=()=>{Q.minuteries++;return 0}}}
 const sortir=()=>{for(const k in vrais)globalThis[k]=vrais[k];stick=null;stickX=stickZ=0;({bot,skill,free,limitSeconds,muted,yaw,pitch,zoom,foeLook,manner,paused}=reel.v);Object.assign(panoplies,reel.rival);partie.courante=reel.courante;donnerVisage=reel.mouler;coulisses.pret=reel.pret;reflect=reel.reflet;if(reel.suite)avance13.suite=reel.suite;reel=vrais=null}
 const faute=e=>{if(!document.body)throw e;noterFaute15('répétition',e);Q.limite=0}
 const unPas=()=>{
  const n=Q.pas++;if(n%24===12&&!a.k)queueAction(GESTES[(n/24|0)%GESTES.length])
  const h=n/70;stick=n%210<150?1:null;stickX=stick?sin(h):0;stickZ=stick?-.8+.5*cos(h*1.7):0
  for(const p of [a,b])if(p.hp<55)p.hp=maxHP
  step(1/60)}
 Q.avancer=(ms=12)=>{
  if(!Q.on||Q.etat==='faite')return false;const de=performance.now();entrer()
  try{if(Q.etat!=='joue'){tete=Object.fromEntries(Object.entries(tenus()).map(([k,f])=>[k,dire(f)]));Q.etat='joue';reset();if(typeof stage==='object')stage?.finir?.()}while(Q.pas<Q.limite&&performance.now()-de<ms)unPas()}catch(e){faute(e)}finally{sortir()}
  Q.ms+=performance.now()-de;if(Q.pas>=Q.limite)Q.finir();return Q.etat==='joue'}
 Q.finir=()=>{
  if(Q.etat!=='joue')return
  Q.etat=Q.pas<Q.limite?'pause':'faite';const de=performance.now();entrer()
  try{reset();if(typeof stage==='object')stage?.finir?.();say('');msg=0}catch(e){faute(e)}finally{sortir()}
  try{carnet.oublier();const T9=tenus();for(const k in tete)if(T9[k]&&dire(T9[k])!==tete[k])partie.volets[k]?.relire(JSON.parse(tete[k]))}catch(e){faute(e)}
  tete=null;Q.fin=Math.round(performance.now()-de)}
 const libre=()=>typeof accueil==='object'&&accueil.ouvert&&accueil.neuf&&accueil.vue==='jeu'&&paused&&!stage&&!roam.active&&!wire&&!ended&&!sheet&&(typeof arrivee!=='object'||!arrivee.acte||arrivee.acte==='fini')
 Q.auMenu=()=>{if(Q.etat==='faite'||!Q.on)return false;if(!libre()||performance.now()-doigt<900){Q.finir();return false}Q.avancer(12);return true}
 if(typeof aisance==='object'&&aisance.loge){const loge=aisance.loge;aisance.loge=()=>loge()||Q.auMenu()}
 if(typeof document.addEventListener==='function')for(const n of ['pointerdown','keydown','click'])document.addEventListener(n,()=>{doigt=performance.now();if(!reel)Q.finir()},true)
 {const r=reset,g=partie.garder;reset=(...x)=>{if(!reel)Q.finir();return r(...x)};if(g)partie.garder=(...x)=>{if(!reel)Q.finir();return g(...x)}}
 listeners.push(name=>{if(name==='end'&&!reel)Q.etat='faite'})
}
//@@
