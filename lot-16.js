// Les Heaumes : 30 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ debuts.js
'use strict'
// Partir de rien. Une partie neuve commence en chemise et en chausses, un couvercle de baril au bras, une arme de bois à la main et trois sous en poche.
// L'armure vient ensuite, pièce par pièce : on l'achète en ville, ou on la gagne dans l'arène. La première victoire en offre une, et elle se voit.
// Ce n'est qu'une apparence : sous la chemise on encaisse, on bloque et l'on frappe exactement comme en armure (nippes : apparence).
//   debut13.etat         {pieces,bois,don,fini} de la partie en cours ; rien : l'armure est entière, comme dans toutes les parties d'avant
//   debut13.actif()      la partie en est encore là                 debut13.habiller()  met la tenue qui convient
//   debut13.monde(oui)   ouvre ou quitte « comme un nouveau joueur » : une partie à part (partie.monder), la sienne reste à côté, intacte
// Le banc d'essai (essai.js) garde la partie libre comme elle est : tant qu'il est allumé, rien de tout cela n'y commence.
const debut13={etat:null}
{
 const D=debut13,N=nippes,{floor,tan}=Math,riche=!R.software,dom=()=>riche&&typeof document.createElement==='function'&&!!document.body&&typeof document.body.append==='function'
 D.bourse=25;D.prix={gants:30,plastron:90,jambes:60,casque:60,ecu:50,cape:40,cimier:35,epee:60}
 // Ce que l'on achète chez chacun donne la pièce qui va avec, quel que soit le modèle.
 const rangs={heaume:'casque',ecu:'ecu',cape:'cape',cimier:'cimier'},fer=['gants','plastron','jambes'],tout=[...fer,'casque','ecu','cape','cimier'],ordreDon=['plastron','casque','jambes','gants','ecu','cape','cimier']
 const noms={gants:['Les gants','Des doigts de fer. On tient mieux sa chope.'],plastron:['Le plastron','Il brille devant. Derrière, il y a une bosse.'],jambes:['Les jambières','Genoux compris.'],epee:['Une vraie épée','En fer. Elle ne prend pas feu.']}
 D.noms=noms
 const neuf=()=>({v:1,pieces:{},bois:'',don:0,fini:0})
 const lire=v=>{if(!v||typeof v!=='object'||Array.isArray(v))return null;const o=neuf(),p=v.pieces&&typeof v.pieces==='object'?v.pieces:{};for(const k of tout)if(p[k])o.pieces[k]=1;o.bois=['sword','spear','non'].includes(v.bois)?v.bois:'';o.don=v.don?1:0;o.fini=v.fini?1:0;return o}
 const banc=()=>!partie.monde&&(typeof banc10==='object'?banc10.on:dom()&&keep.get('essai',true)!==false)
 D.actif=()=>!!D.etat&&!D.etat.fini&&partie.courante==='libre'
 const garder=()=>keep.set('debut',D.etat),manque=k=>!D.etat.pieces[k],bois=()=>D.etat.bois!=='non'
 D.reste=()=>D.actif()?tout.filter(manque).length+(bois()?1:0):0
 // Une partie sans bourse et sans page à elle commence de rien. Celle d'un joueur d'avant n'a pas cette page : son armure est entière.
 let frais=false;const sansBourse=()=>partie.vus&&'bourse' in partie.vus?(partie.vus.bourse??null)===null:keep.get('bourse',null)===null
 const ouvrir=v=>{D.etat=null;frais=false;if(partie.courante!=='libre')return;D.etat=lire(v);if(!D.etat&&(partie.monde||dom()&&!banc())&&sansBourse()){D.etat=neuf();frais=true}}
 const troisSous=()=>{if(frais){frais=false;purse.coins=max(purse.coins,D.bourse)}} // la bourse se relit après nous : les trois sous tombent quand elle est ouverte
 partie.volet('debut',ouvrir,()=>partie.courante==='libre'&&D.etat||undefined)
 // ---- Ce qui n'est pas encore à soi se vend, au prix d'une première pièce --------------------------------------------------------
 let mis=false
 const accorder=()=>{
  const oui=D.actif();if(!oui&&!mis)return;mis=oui
  for(const [k,q] of Object.entries(rangs)){const s=starter[k],libre=!oui||!manque(q);wares[k].items[s].price=libre?0:D.prix[q];purse.owned[k]=libre?[...new Set([s,...purse.owned[k]])]:purse.owned[k].filter(x=>x!==s)}
  {const L=oui?fer.filter(manque):[];wares.armure.items.acier.price=L.reduce((s,k)=>s+D.prix[k],0);purse.owned.armure=L.length?purse.owned.armure.filter(x=>x!=='acier'):[...new Set(['acier',...purse.owned.armure])]}
  if(!oui){if(!recit.on)wares.arme.items.sword.price=0;return}
  const b=bois();wares.arme.items.sword.price=b?D.prix.epee:0;purse.owned.arme=b?purse.owned.arme.filter(x=>x!=='sword'):[...new Set(['sword',...purse.owned.arme])];if(b)purse.worn.arme=D.etat.bois||'sword'}
 // ---- L'habit : ce que l'on a, le couvercle de baril en attendant un écu, l'arme de bois ----------------------------------------------
 const tenue=(plus={})=>{const o={...D.etat.pieces,...plus,ecu:1,apparence:1};if(!o.casque)delete o.cimier;return o} // un cimier attend son casque
 D.habiller=()=>{accorder();if(!D.actif())return false;a.armeVille=purse.worn.arme;a.etatArme=bois()?3:undefined;if((a.look?.ecu==='couvercle')!==manque('ecu'))dress(a,myLook());N.mettre(a,tenue());return true}
 {const d0=dress;dress=function(p,look){return d0(p,p===a&&D.actif()&&manque('ecu')&&!(sheet?.tab==='ecu'&&trying)?{...look,ecu:'couvercle'}:look)}}
 let muet=false // la remise en place derrière le menu : on s'habille, l'entrée et la question attendent le premier combat
 {const l0=entree.lever;entree.lever=(...x)=>{
  if(!D.actif()||school){if(!muet)l0(...x);return}
  const armer=()=>{D.habiller();N.armer(a,purse.worn.arme,bois()?3:2)},suite=()=>{if(D.actif()){armer();rival13()}l0(...x)}
  if(!D.etat.bois&&dom()&&!wire){D.habiller();if(!muet)choisir(suite)}else if(muet)armer();else suite()}}
 listeners.push((name,e)=>{
  if(name==='partie'){troisSous() // la page d'un joueur d'avant arrive en retard : son armure est entière, tout de suite
   if(D.etat&&e?.sujets?.includes('bourse')&&!e.sujets.includes('debut')&&keep.get('bourse',null)){D.etat=null;keep.set('debut',null)}
   if(!D.actif())ranger();if(!D.habiller()&&!recit.on&&a.nippes?.apparence)nu(a)}
  else if(name==='look'&&D.actif())D.habiller()
  else if(name==='town'&&e.open&&D.actif()){apres=null;D.habiller();if(!D.etat.bois&&dom())later(()=>{if(roam.active&&D.actif()&&!D.etat.bois&&!speech&&!sheet)choisir()},700)}
  else if(name==='end'&&e.win&&D.actif()&&!wire&&bot&&!school&&!D.etat.don)offrir()})
 const nu=p=>{p.etatArme=undefined;p.armeVille='';N.mettre(p,null)}
 // ---- Obtenir une pièce -----------------------------------------------------------------------------------------------------------------
 const finir=()=>{if(!D.etat||bois()||tout.some(manque))return;D.etat.fini=1;garder();accorder();nu(a);redress();say('Ton armure est complète',3.2);cheer(1);tone(523,1046,.4,'triangle',.08)}
 D.recevoir=(...L)=>{if(!D.actif())return;for(const k of L)if(k==='epee')D.etat.bois='non';else D.etat.pieces[k]=1;garder();accorder();savePurse();D.habiller();signal('debut',{recu:L});finir()}
 {const b0=buy;buy=function(k,id){const ok=b0(k,id);if(ok&&D.actif()){if(k==='armure')D.recevoir(...fer);else if(rangs[k])D.recevoir(rangs[k]);else if(k==='arme')D.recevoir('epee')}return ok}}
 D.acheter=k=>{const n=D.prix[k];if(!D.actif()||!n||(k==='epee'?!bois():!manque(k))||purse.coins<n)return false;purse.coins-=n;if(k==='epee')purse.worn.arme='sword';D.recevoir(k);return true}
 // La première victoire : une pièce, tout de suite sur le dos, et son image dans l'écran de fin.
 const offrir=()=>{const k=ordreDon.find(manque);D.etat.don=1;garder();if(!k)return;D.offert=k;D.etat.pieces[k]=1;garder();savePurse()
  const voir=()=>{const box=$('#gain');if(!box)return;box.textContent+='\nPremière victoire : '+N.noms[k]+(k==='jambes'||k==='gants'?' sont à toi':' est à toi');if(dom()){$('#don13')?.remove();const f=make('div','');f.id='don13';f.append(N.photo(k));box.before?.(f)}accorder();D.habiller();burst(a,a.h+PI,'block',1.4);foley(1800,700,.2,.16);tone(784,1174,.3,'triangle',.06);finir()}
  typeof setTimeout==='function'?later(voir,1500):voir()}
 listeners.push(name=>{if(name==='round')el('#don13',o=>o.remove?.())})
 // ---- Le rival du débutant : son niveau est celui du menu (Écuyer), et il n'est pas mieux habillé que toi ----------------------------------
 const rival13=()=>{if(!bot||wire||foeLook?.legende||foeLook?.lesson||typeof gala==='object'&&gala.playing||melee?.actif)return
  const n=tout.length-tout.filter(manque).length,voulu=['gants','jambes','casque','plastron','ecu','cimier','cape'].slice(0,min(7,n+1));N.mettre(b,{...Object.fromEntries(voulu.map(k=>[k,1])),ecu:1,apparence:1});N.armer(b,b.weapon==='hands'?'sword':b.weapon,bois()?0:2)}
 // ---- La première arme : l'épée de bois ou le bâton ----------------------------------------------------------------------------------------
 // Le bâton porte aussi loin qu'une lance, l'épée de bois frappe comme une épée : ce sont les armes de l'arène, taillées dans du bois.
 const armes={sword:['L’épée de bois','Deux planches, de la ficelle, et beaucoup d’espoir.'],spear:['Le bâton','Long et simple. Il servait à garder des oies.']};D.armes=armes
 D.prendre=k=>{if(!D.actif())return;D.etat.bois=k in armes?k:'sword';purse.worn.arme=D.etat.bois;garder();accorder();savePurse();D.habiller();signal('debut',{bois:D.etat.bois})}
 // La question se pose devant lui : le duel attend, l'œil vient le regarder de trois quarts, et ce que l'on touche est déjà dans sa main.
 // Une seule question à la fois : la suite est toujours celle du dernier appel. En ville, la rue s'arrête le temps de répondre, même quand le menu qui se ferme rend la pause d'avant.
 let boite=null,apres=null,vue13=null
 const ranger=()=>{if(!boite)return;boite.remove?.();boite=apres=null;document.body.classList.remove('butin9');oldPause=false;vue13?.finir()}
 const devant=()=>{
  const s={t:0,de:.35,court:true,caches:[],passer(){},finir(){if(stage===s)stage=null;if(vue13===s)vue13=null;a.salute=0;for(const p of s.caches.splice(0))p.root.visible=true}, // il lève l'arme pour la montrer
   step(d){s.t+=d;a.salute=ease(clamp((s.t-s.de)/.45));for(const p of fighters){p.prevX=p.x;p.prevZ=p.z;if(p.root.visible)animate(p,d)}fx(d)},
   draw(){stage=null;try{draw()}finally{stage=s}}, // l'image de tous les jours ; seule la caméra change (oeil)
   oeil(){
    const large=camera.aspect>1,W=innerWidth,H=innerHeight;if(s.W!==W||s.H!==H){s.W=W;s.H=H;const q=boite?.firstChild?.getBoundingClientRect?.();s.x=q&&large?q.left/W-1:0;s.y=q&&!large?1-q.top/H:0} // le milieu de la place que le panneau laisse libre, de -1 à 1
    const k=1-.16*(1-ease(min(1,s.t/1.4))),f=large?34:40,D=(large?5.1:6.2)*k,u=a.h-.62+.06*sin(s.t*.35),y=D*tan(f*PI/360),x=y*camera.aspect,rx=-cos(u),rz=sin(u) // sa face est vers -sin, -cos
    const ex=-sin(u),ez=-cos(u),lx=s.x*x,ly=-s.y*y,cx=a.x-rx*lx,cz=a.z-rz*lx,cy=a.floor+1.02+ly
    camera.position.set(cx+ex*D*.985,max(level(cx+ex*D,cz+ez*D)+.25,cy+D*.17),cz+ez*D*.985);camera.lookAt(cx,cy,cz);for(const w of walls)w.visible=true;for(const p of fighters)if(p!==a&&p.root.visible){p.root.visible=false;s.caches.push(p)} // le rival est derrière l'œil : sa lame ne traverse pas l'image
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
 // ---- Une cape sans plastron tient par une écharpe et deux fibules --------------------------------------------------------------------------
 const echarpe=()=>{const M=new Smith().on('body'),h=hue
  for(const [y,r,t9,k] of [[.572,.335,.066,0],[.640,.305,.062,1.4]])M.patch((u,v)=>{const a=tau*u,q=tau*v,w=t9*(1+.16*sin(a*7+k+q)),R0=r+.016*sin(a*3+k);return [(R0+w*cos(q)*1.1)*sin(a),y+w*.82*sin(q)+.014*cos(a*2)-.030*(.5+.5*cos(a)),-(R0*.86+w*cos(q))*cos(a),.82+.18*cos(q-.9)]},seg(38),seg(9),k?h.lining:h.cloth,{out:[0,y,0]})
  for(const f of [-1,1]){M.cyl(.240*f,.530,-.262,.060,.060,.045,h.brass,0,seg(18),{rx:PI/2+.24,ry:-f*.62});M.stud(.256*f,.533,-.285,.032,h.gold,.8,10)}return M}
 if(riche){const p0=N.poser;N.poser=p=>{p0(p);if(p.nippes?.cape&&!p.nippes.plastron&&p.suit&&!p.echarpe13){const m=p.echarpe13=plate(p,p.body,'echarpe13',echarpe);Object.defineProperty(m,'visible',{get:()=>!!p.nippes?.cape&&!p.nippes.plastron&&p.outfit==='armure'&&!p.tronc10,set(){}})}}}
 // ---- Les échoppes : on essaie sur soi, puis on décide ---------------------------------------------------------------------------------------
 // À la forge, l'armure se vend aussi morceau par morceau. Partout ailleurs, la première pièce est dans la vitrine avec les autres, à son prix.
 wares.pieces13={label:'Pièce par pièce',items:{}}
 {const o0=openSheet;openSheet=function(shop,...x){if(shop&&D.actif()&&shop.id==='forge'&&(fer.some(manque)||bois()))shop={...shop,tabs:['pieces13',...shop.tabs]};return o0(shop,...x)}}
 let choix='',montre13=''
 const essayer=(cle,plus)=>{if(montre13===cle)return;montre13=cle;N.mettre(a,tenue(plus))}
 panes.pieces13=(body,cta)=>{
  const L=[...fer,'epee'],reste=L.filter(k=>k==='epee'?bois():manque(k));if(!reste.includes(choix))choix=reste[0]||L[0];const fini=!reste.length||!reste.includes(choix),court=D.prix[choix]-purse.coins
  essayer(fini?'':'p-'+choix,fini||choix==='epee'?{}:{[choix]:1});body.className='grid'
  body.replaceChildren(...L.map(k=>{const mien=!reste.includes(k),b=make('button','ware'+(k===choix?' on':'')+(mien?' mine':''));b.type='button';b.append(k==='epee'?N.photo('sword',2):N.photo(k),make('span','',noms[k][0]),make('small','',mien?'À toi':D.prix[k]+' pièces'));b.setAttribute('aria-pressed',String(k===choix));b.onclick=()=>{choix=k;burst(a,a.h+PI,'block');foley(1300,700,.12,.1);renderSheet()};return b}))
  $('#sheetNote').textContent=fini?'C’est à toi.':noms[choix][1];cta.hidden=false;cta.disabled=fini||court>0;cta.textContent=fini?'À toi':court>0?'Il te manque '+court+' pièces':'Acheter · '+D.prix[choix]
  cta.onclick=()=>{if(!D.acheter(choix))return;montre13='';cheer(.6);coinSound();burst(a,a.h+PI,'block');renderSheet()}}
 // Dans la vitrine, ce que l'on n'a pas encore ne passe pas pour porté, et se montre sur soi dès que l'on ouvre l'onglet.
 {const r0=renderSheet;renderSheet=function(...x){
  if(!sheet||!D.actif()||sheet.tab==='pieces13'){r0(...x);return}const k=sheet.tab,q=rangs[k],absent=!panes[k]&&(q?manque(q):k==='arme'?bois():k==='armure'&&fer.some(manque))
  if(!absent){if(montre13){montre13='';N.mettre(a,tenue())}r0(...x);return}
  trying??=k==='arme'?'sword':starter[k];essayer(k,q?{[q]:1,...(q==='cimier'?{casque:1}:{})}:k==='armure'?{gants:1,plastron:1,jambes:1}:{});const w=purse.worn[k];purse.worn[k]='';try{r0(...x)}finally{purse.worn[k]=w}}}
 listeners.push(name=>{if(name==='look'||name==='town'||name==='partie')montre13=''})
 // ---- En direct, on se voit tel que l'on est ----------------------------------------------------------------------------------------------------
 // Sept pièces, l'écu et l'arme de bois tiennent dans un nombre. Qui a son armure entière, ou une version d'avant, ne dit rien : il paraît entier.
 tells.push(o=>{if(D.actif()&&a.nippes?.apparence)o.t=tout.reduce((n,k,i)=>n|(D.etat.pieces[k]?1<<i:0),0)|(a.etatArme===3?128:0)})
 hears.push((d,w)=>{const n=Number.isInteger(d.t)&&d.t>=0&&d.t<256?d.t:-1;if((w.t13??-1)===n)return;w.t13=n;if(n<0){if(b.nippes)nu(b);return}
  const o=Object.fromEntries(tout.flatMap((k,i)=>n>>i&1?[[k,1]]:[])),k=weaponStats[d.w]?d.w:b.weapon;dress(b,{...starter,...b.look,...(o.ecu?{}:{ecu:'couvercle'})});b.etatArme=n&128?3:undefined;N.mettre(b,{...o,ecu:1,apparence:1});N.armer(b,k,n&128?3:2)})
 // ---- Comme un nouveau joueur ---------------------------------------------------------------------------------------------------------------------
 // Une partie à part, tenue dans ses propres pages. On y entre et l'on en sort par les Réglages ou par le menu ; la sienne n'a pas bougé.
 D.monde=(oui,neuve=false)=>veil(()=>{if(recit.on)recit.sortir();if(typeof visite==='object'&&visite.active)visite.finir();partie.monder(oui?'n':'',oui&&neuve);muet=true;try{reset()}finally{muet=false}ruban();if(dom()&&$('#kit')?.onclick){accueil.vu=false;$('#kit').onclick();accueil.neuf=true;accueil.redire()}})
 const ruban=()=>{if(!dom()||typeof accueil!=='object'||!accueil.reprise?.before)return;let e=$('#retour13');if(!e){if(!partie.monde)return;e=make('button','reprise','Revenir à ma partie');e.id='retour13';e.type='button';e.onclick=()=>D.monde(false);accueil.reprise.before(e)}e.hidden=!partie.monde}
 if(typeof accueil==='object'&&accueil.avis)accueil.avis.push(()=>partie.monde&&partie.courante==='libre'&&purse.duels?{petit:'Comme un nouveau joueur',grand:D.actif()&&D.reste()?'Il te manque '+D.reste()+(D.reste()>1?' pièces':' pièce'):'Ton armure est complète',texte:'Ta vraie partie t’attend à côté, intacte.',bouton:'Y revenir',fn:()=>D.monde(false)}:null)
 // Au tout premier lancement, ce fichier est lu après les autres : la partie s'ouvre comme elle le ferait en changeant de partie.
 ouvrir(keep.get('debut',null));troisSous();if(D.actif())D.habiller()
}
//@@ rail14.js
'use strict'
// Le rail. À chaque dessin, three.js revérifie une trentaine de réglages et renvoie tous les nombres de la matière, même quand rien n'a changé depuis l'image d'avant : c'est la moitié du travail du processeur en ville.
// Ici, la première fois passe par three.js ; ensuite, on refait le même dessin de mémoire : le programme, les sommets déjà liés, les seuls nombres qui diffèrent de la matière précédente, la place de l'objet, l'ordre. Mêmes facettes, mêmes couleurs, au point près.
// Au moindre doute (matière retouchée, forme changée, lampe en plus, autre cible), le dessin repasse par three.js, et le rail est reposé.
// Il ne roule qu'en ville, dehors, sous la scène à plat (aplat.js) ; rail14.partout=true l'ouvre au duel et aux salles.
const rail14={on:true,partout:false,ville:false,vite:0,lent:0,dire:null,refus:0}
if(layered&&typeof R.renderBufferDirect==='function'&&typeof R.properties?.get==='function'&&typeof R.state?.useProgram==='function'&&typeof R.getContext?.()?.bindVertexArray==='function'){
 const O=rail14,gl=R.getContext(),lentement=R.renderBufferDirect,rien=T.Object3D.prototype.onBeforeRender,rienM=T.Material.prototype.onBeforeRender,V9=V()
 let props=R.properties,etat=R.state
 // Ce que three.js croit lié, et ce qui l'est pour de bon.
 const lier=gl.bindVertexArray;let selon3=null,vrai=null,leger=false,epoque=0
 gl.bindVertexArray=function(v){selon3=vrai=v;lier.call(gl,v)}
 R.domElement?.addEventListener?.('webglcontextrestored',()=>{epoque++;props=R.properties;etat=R.state;selon3=vrai=null;leger=false;textures=faux=courant=null;pf=-1}) // la carte graphique rendue après une perte (relance.js) : three.js a tout refait, le rail se repose de zéro
 // On rend la main à three.js dans l'état où il l'a laissée : ses sommets, et un programme à relire en entier.
 const rendreMain=()=>{if(!leger)return;leger=false;courant=null;if(vrai!==selon3){lier.call(gl,selon3);vrai=selon3}etat.useProgram(null)}
 // Les images de la matière passent par l'outil de three.js, que l'on apprend en écoutant son premier envoi. Chaque nom garde la même prise d'un programme à l'autre : rien à rebrancher en changeant de matière.
 let textures=null,faux=null,prise=0;const prises=new Map(),usage=new Int32Array(64),nPrises=min(32,R.capabilities?.maxTextures||16)
 const espion={id:'',setValue(g,v,x){textures=x;faux={allocateTextureUnit:()=>prise++,setTexture2D:x.setTexture2D,setTexture2DArray:x.setTexture2DArray,setTexture3D:x.setTexture3D,setTextureCube:x.setTextureCube}}}
 const parTrois=(c,s,g,m,o,gr)=>{const L=textures?null:props.get(m).uniformsList;if(!L?.length){lentement.call(R,c,s,g,m,o,gr);return}espion.id=L[0].id;L.unshift(espion);try{lentement.call(R,c,s,g,m,o,gr)}finally{L.shift()}}
 const image=new Set([35678,36198,36298,36306,35682,35679,36299,36307,35680,36300,36308,36293,36289,36303,36311,36292]),lampes=/^(ambientLightColor|lightProbe|(directional|spot|point|rectArea|hemisphere)(Light|Shadow)\w*|ltc_\d|fog(Color|Near|Far|Density))$/
 // La fiche d'un programme : ses nombres communs, ses images, et la matière qu'il porte en ce moment.
 const ficheP=P=>{let F=P.rail14;if(F&&F.e===epoque)return F
  const u=P.getUniforms(),m=u.map;F=P.rail14={e:epoque,p:P.program,seq:u.seq,passe:-1,U:null,recoit:undefined,listes:new WeakMap(),ecarts:new WeakMap(),prises:new Map(),pm:m.projectionMatrix,vm:m.viewMatrix,cp:m.cameraPosition,ortho:m.isOrthographic,expo:m.toneMappingExposure,rs:m.receiveShadow,mv:m.modelViewMatrix,nm:m.normalMatrix,mm:m.modelMatrix,bm:m.bindMatrix,bi:m.bindMatrixInverse,bt:m.boneTexture}
  const pris=new Set(),S=F.seq.filter(q=>image.has(q.type)).sort((a,b)=>(prises.has(b.id)?1:0)-(prises.has(a.id)?1:0));for(const q of S){const n=q.size||1;let k=prises.get(q.id);const libre=k=>{for(let i=0;i<n;i++)if(k+i>=nPrises||pris.has(k+i))return false;return true}
   if(k===undefined||!libre(k)){let mieux=-1,moins=1e9;for(let i=0;i+n<=nPrises;i++)if(libre(i)){let s=0;for(let j=0;j<n;j++)s+=usage[i+j];if(s<moins){moins=s;mieux=i}}if(mieux<0){F.trop=true;break}if(k===undefined)prises.set(q.id,mieux);k=mieux}
   for(let i=0;i<n;i++){pris.add(k+i);usage[k+i]++}F.prises.set(q,k)}
  return F}
 // Les nombres d'une matière dans ce programme : les images à part.
 const liste=(F,U)=>{let L=F.listes.get(U);if(!L){L={I:[],N:[]};for(const q of F.seq){if(!(q.id in U))continue;image.has(q.type)?L.I.push(q,F.prises.get(q)):L.N.push(q)}F.listes.set(U,L)}return L}
 // D'une matière à l'autre, dans la même image : ce qui est tenu par le même tiroir n'a pas changé, et les lampes, la brume sont les mêmes pour toutes.
 const ecart=(F,A,B)=>{let M=F.ecarts.get(A);if(!M)F.ecarts.set(A,M=new WeakMap());let L=M.get(B);if(!L){L=[];for(const q of liste(F,B).N)if(A[q.id]!==B[q.id]&&!lampes.test(q.id))L.push(q);M.set(B,L)}return L}
 // Les réglages que three.js recopie de la matière vers ses nombres.
 const image9=(c,U,k,t)=>{const q=c[k];if(!q)return;U[k].value=q;if(q.matrixAutoUpdate===true)q.updateMatrix();U[t].value.copy(q.matrix)}
 const rafraichir=(m,U,s,q)=>{
  if(s&&m.fog===true&&s.fog){const f=s.fog;if(brume&&U.fogColor!==brume)U.fogColor.value.copy(brume.value);if(f.isFog){U.fogNear.value=f.near;U.fogFar.value=f.far}else if(f.isFogExp2)U.fogDensity.value=f.density}
  if(m.isShaderMaterial)return
  U.opacity.value=m.opacity;if(m.color)U.diffuse.value.copy(m.color);if(m.emissive)U.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity);image9(m,U,'map','mapTransform');image9(m,U,'alphaMap','alphaMapTransform');image9(m,U,'emissiveMap','emissiveMapTransform');if(m.alphaTest>0)U.alphaTest.value=m.alphaTest
  if(m.bumpMap){image9(m,U,'bumpMap','bumpMapTransform');U.bumpScale.value=m.side===T.BackSide?-m.bumpScale:m.bumpScale}
  const e=q.envMap;if(e){U.envMap.value=e;U.flipEnvMap.value=e.isCubeTexture&&e.isRenderTargetTexture===false?-1:1;U.reflectivity.value=m.reflectivity;U.ior.value=m.ior;U.refractionRatio.value=m.refractionRatio}
  if(m.isMeshPhongMaterial){U.specular.value.copy(m.specular);U.shininess.value=max(m.shininess,1e-4)}}
 // Ce que le rail sait porter. Le reste passe toujours par three.js.
 const simple=m=>(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshBasicMaterial||m.isMeshDepthMaterial||m.isShaderMaterial&&!m.isRawShaderMaterial&&!m.uniformsGroups?.length)&&!m.wireframe&&!m.lightMap&&!m.aoMap&&!m.normalMap&&!m.displacementMap&&!m.specularMap&&!m.gradientMap&&m.onBeforeRender===rienM
 // ---- La passe : une caméra, une cible. Les lampes et la brume y sont les mêmes pour tous --------------
 let passe=0,pf=-1,pc=null,pt=null,a0=0,a1=0,a2=0,a3=0,b0=0,b1=0,b2=0,b3=0,b4=0,b5=0,lumieres=-1,brume=null,courant=null,ctx=0
 const situer=c=>{const f=R.info.render.frame,e=c.matrixWorldInverse.elements,p=c.projectionMatrix.elements,t=R.getRenderTarget()
  if(f===pf&&c===pc&&t===pt&&e[12]===a0&&e[13]===a1&&e[14]===a2&&e[0]===a3&&p[0]===b0&&p[5]===b1&&p[12]===b2&&p[13]===b3&&p[8]===b4&&p[9]===b5)return
  pf=f;pc=c;pt=t;a0=e[12];a1=e[13];a2=e[14];a3=e[0];b0=p[0];b1=p[5];b2=p[12];b3=p[13];b4=p[8];b5=p[9];passe++;lumieres=-1;brume=null;courant=null
  ctx=t===null?0:t.isXRRenderTarget===true?t.texture.colorSpace===R.outputColorSpace?0:2:1}
 const memes=(r,g)=>{const A=r.A,G=g.attributes;for(let i=0;i<A.length;i+=2)if(G[A[i]]!==A[i+1])return false;return true}
 const cherche=(g,m,k)=>{const L=g.rail14;if(L===undefined)return null;for(let i=0;i<L.length;i++){const r=L[i];if(r.m===m&&r.k===k)return r}return null}
 // Vrai si le dessin noté la dernière fois vaut encore.
 const vaut=(r,s,g,m,o)=>{const q=r.q,I=g.index
  // Le même programme, aussi : quand une lampe s'allume ou s'éteint, la matière en change et garde ses tiroirs. Sans cela, on servait l'ancien, avec une lampe de trop : le dessin trébuchait en plein milieu.
  return r.e===epoque&&r.v===m.version&&q.__version===m.version&&props.get(m)===q&&q.uniforms===r.U&&q.currentProgram===r.P&&r.expo===R.toneMapping&&(!q.needsLights||q.lightsStateVersion===lumieres)&&(m.fog!==true||r.fog===(s?s.fog:null)&&(!r.fog||brume!==null))&&(m.envMap||null)===r.env&&I===r.I&&(I===null||I.version===r.iv)&&(!o.isInstancedMesh||o.instanceMatrix===r.im&&o.instanceColor===r.ic)&&m.uniformsNeedUpdate!==true&&memes(r,g)}
 const noter=(r,s,g,m,o,k)=>{const q=props.get(m),P=q.currentProgram;if(!P||selon3===null)return
  if(q.needsLights)lumieres=q.lightsStateVersion;if(s?.fog&&m.fog===true&&q.uniforms.fogColor)brume=q.uniforms.fogColor
  m.prog14=P.id;const F=ficheP(P);F.passe=passe;F.U=q.uniforms;F.recoit=o.receiveShadow;F.neuf=true;if(F.trop)return
  if(!r){const L=g.rail14||(g.rail14=[],g.addEventListener('dispose',jeter),g.rail14);if(L.length>7)L.shift();L.push(r={m,k})}
  const A=[];for(const n in g.attributes)A.push(n,g.attributes[n])
  const I=g.index;Object.assign(r,{e:epoque,q,U:q.uniforms,P,F,v:m.version,vao:selon3,A,I,iv:I?I.version:0,t:I?I.isGLBufferAttribute?I.type:I.array instanceof Uint32Array?5125:I.array instanceof Uint16Array?5123:5121:0,pas:I?I.isGLBufferAttribute?I.elementSize:I.array.BYTES_PER_ELEMENT:0,im:o.instanceMatrix,ic:o.instanceColor,fog:s?s.fog:null,env:m.envMap||null,expo:R.toneMapping})}
 const jeter=e=>{e.target.rail14=[]}
 // ---- Le dessin -----------------------------------------------------------------------------------------
 const envoyer=(L,U)=>{for(let i=0;i<L.length;i++){const q=L[i];q.setValue(gl,U[q.id].value,faux)}}
 const brancher=(I,U)=>{for(let i=0;i<I.length;i+=2){const q=I[i];prise=I[i+1];q.setValue(gl,U[q.id].value,faux)}}
 R.renderBufferDirect=function(c,s,g,m,o,gr){
  if(!O.on||!O.partout&&!O.ville){if(leger)rendreMain();lentement.call(R,c,s,g,m,o,gr);return}
  if(!(o.isMesh||o.isPoints)||o.onBeforeRender!==rien||g.morphAttributes.position||R.localClippingEnabled||!simple(m)){rendreMain();O.lent++;O.dire?.(o,m,'à part');parTrois(c,s,g,m,o,gr);return}
  situer(c);const k=ctx|(o.isInstancedMesh?o.instanceColor!==null?12:4:0)|(o.isSkinnedMesh?16:0)|(o.isPoints?32:0),r=cherche(g,m,k)
  if(r===null||!faux||!vaut(r,s,g,m,o)){rendreMain();O.lent++;O.dire?.(o,m,r===null?'première fois':!faux?'sans outil':r.v!==m.version?'matière retouchée':r.q.needsLights&&r.q.lightsStateVersion!==lumieres?'lampes à lire':r.fog&&!brume?'brume à lire':r.I!==g.index||r.I&&r.I.version!==r.iv?'triangles':!memes(r,g)?'sommets':r.e!==epoque||props.get(m)!==r.q||r.q.uniforms!==r.U?'tiroirs':'autre');parTrois(c,s,g,m,o,gr);noter(r,s,g,m,o,k);return}
  O.vite++;leger=true
  const F=r.F,U=r.U,q=r.q;let brancheTout=etat.useProgram(F.p)||courant!==F
  if(F.passe!==passe){ // premier dessin de ce programme dans la passe : la caméra, les lampes, tout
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
 // En fin d'image, tout est rendu à three.js.
 // Un garde-fou, pour un appareil qu'on n'a pas sous la main : une seconde et demie puis dix secondes après ses premiers dessins, on demande à la carte graphique si elle a tout accepté. Au premier refus, le rail s'arrête pour de bon, et three.js reprend tout comme avant.
 let veille=0;const refus=()=>{let n=0;for(let i=0;i<8&&!gl.isContextLost();i++){const e=gl.getError();if(!e)break;if(e!==37442)n=e}return n} // 37442 : la carte graphique perdue, ce n'est pas sa faute
 const rendre=R.render;R.render=function(s,c){try{return rendre.call(R,s,c)}finally{rendreMain();if(O.on&&O.vite&&veille<600){veille++;if(veille===1)refus();else if(veille===90||veille===600){O.refus=refus();if(O.refus)O.on=false}}}}
 O.rendreMain=rendreMain
 O.purger=()=>{if(!veille){veille=1;refus()}} // la première de ces trois questions, posée porte close (aisance.js) : la carte graphique y répond après tout ce qu'on lui a confié
}
//@@ degrossir.js
'use strict'
// Dégrossir : la même forme avec moins de facettes, pour ce que l'on voit de plus loin. Aucun sommet nouveau : on en garde une partie, avec ses couleurs, ses étoffes et ses os ; seule la liste des triangles change, et la mémoire est la même.
// On rapproche un sommet de son voisin là où cela se voit le moins : l'écart se mesure aux plans des facettes d'origine (Garland et Heckbert, 1997) ; la teinte, à ce que les facettes nouvelles montrent là où il était.
// degrossir14(geo,paliers,{formes,traits,autre}) : un travail par petits pas (etaler) ; il rend une liste d'indices par palier. Un palier : [facettes où s'arrêter, écart permis en mètres].
//  · formes : d'autres places des mêmes sommets (une aile ouverte, une aile repliée) ; l'écart compte dans toutes.
//  · traits : [tableau, largeur, poids de chaque nombre], ce que vaut en mètres un écart d'une unité. autre(v,w) : ce que l'on veut ajouter, en mètres au carré (les os).
// Le calcul tient dans rabot14, en fonctions ordinaires qui avancent chacune d'une tranche : un pas du travail, c'est une tranche. Un moteur de page les traduit bien mieux que des boucles prises dans le travail lui-même,
// et les tableaux de l'établi resservent d'une forme à l'autre. L'ordre des additions ne doit pas changer : c'est lui qui rend la même forme au dernier chiffre.
const rabot14=(()=>{
 const NQ=11,sqrt=Math.sqrt,abs=Math.abs,max=Math.max,min=Math.min
 let libre=null,place=[0,0]
 const plein=q=>{if(!q.isInterleavedBufferAttribute)return q.array;const A=new Float32Array(q.count*q.itemSize);for(let i=0;i<q.count;i++)for(let k=0;k<q.itemSize;k++)A[i*q.itemSize+k]=q.array[i*q.data.stride+q.offset+k];return A}
 // L'établi : des tableaux assez grands pour cette forme, repris de la précédente quand ils suffisent. Une page de mémoire neuve coûte aussi : un pas tous les quatre cent mille octets.
 // Deux noms pour un même tableau : ils ne servent jamais en même temps.
 function* prendre(geo,formes,traits,autre){const E=libre||{fonds:{}};libre=null
  const n=E.n=geo.attributes.position.count,X=E.X=[plein(geo.attributes.position),...formes],I0=E.I0=geo.index?.array||null,m0=E.m0=I0?I0.length:n,N0=max(n,place[0]),M0=max(m0,place[1]);E.nf=X.length;E.bits=X.map(A=>new Int32Array(A.buffer,A.byteOffset,n*3));E.m=E.ne=0;E.heure=1;E.DV=[]
  // Tous les traits d'un sommet côte à côte ; ceux qui ne pèsent rien restent dehors.
  const L=[],W=[];for(const [A,l,p] of traits)for(let k=0;k<l;k++)if(p[k]!==0){L.push([A,l,k]);W.push(p[k])}E.colonnes=L;E.l=L.length;E.W=Float64Array.from(W);E.autre=autre;E.nuance=!!(traits.length||autre);E.taille=1<<Math.ceil(Math.log2(n*2+2));E.cases=1<<Math.ceil(Math.log2(m0*1.4+2))
  const court=L.every(([A])=>A instanceof Float32Array||A.BYTES_PER_ELEMENT<3),petit=Int32Array,grand=Float64Array
  let neuf=0;for(const [noms,N,C] of [['table ta',max(E.taille,E.cases),petit],['point',N0,petit],['suite',N0,petit],['I',M0,petit],['P',M0,petit],['NO cher',M0,grand],['N2',M0/3,grand],['DE ea',M0,petit],['A9 eb',M0,petit],['CO ev',M0,petit],['coins',M0,petit],['rang',M0,petit],['cout',M0,Float32Array],['prix',M0,Float32Array],['juge',M0,petit],['refus',M0,petit],
   ['tete',N0+1,petit],['ou pere',N0+1,petit],['vers',N0,petit],['va',N0,petit],['mue',N0,petit],['dette',N0,Float32Array],['pris',N0,Uint8Array],['servis garde',N0,Uint8Array],['T',n*L.length,court?Float32Array:grand],['casiers',4098,petit],...X.flatMap((A,f)=>[['q'+f,N0*NQ,grand],['soi'+f,N0,grand]])]){
   const k=noms.split(' ')[0];let A=E.fonds[k];if(!A||A.length<N||!(A instanceof C)){A=E.fonds[k]=new C(Math.ceil(N*1.1));neuf+=A.byteLength}for(const q of noms.split(' '))E[q]=A;if(neuf>4e5){neuf=0;yield}}
  E.Q=X.map((A,f)=>E['q'+f]);E.soi=X.map((A,f)=>E['soi'+f]);E.chiffres=new Int32Array(E.cout.buffer)
  if(!(E.fonds.meme?.length>=n)){const A=E.fonds.meme=new Int32Array(E.vers.length);for(let v=0;v<A.length;v++)A[v]=v}E.meme=E.fonds.meme.subarray(0,n);return E}
 const rendre=E=>{E.X=E.bits=E.I0=E.colonnes=E.autre=null;libre=E}
 // prevoir : la plus grande forme qui attend (sommets, coins) ; l'établi se fait d'un coup à sa taille. vider : plus rien à tailler, la mémoire se libère.
 const prevoir=(n,m)=>{place=[n,m]},vider=()=>{libre=null;place=[0,0]}
 // Les sommets de même place ne font qu'un point : la forme se suit par points, les teintes par sommets.
 const points=(E,v0,v1)=>{const {bits,point,suite,table}=E,nf=bits.length,masque=E.taille-1;if(!v0)table.fill(-1,0,E.taille)
  for(let v=v0;v<v1;v++){let h=0;for(let f=0;f<nf;f++){const B=bits[f];for(let k=0;k<3;k++)h=Math.imul(h^B[v*3+k],0x5bd1e995)^h>>>13}h=(h^h>>>15)&masque
   for(;;){const q=table[h];if(q<0){table[h]=v;point[v]=v;suite[v]=v;break}let meme=true;for(let f=0;f<nf&&meme;f++){const B=bits[f];if(B[v*3]!==B[q*3]||B[v*3+1]!==B[q*3+1]||B[v*3+2]!==B[q*3+2])meme=false}if(meme){point[v]=q;suite[v]=suite[q];suite[q]=v;break}h=h+1&masque}}}
 const colonne=(E,v0,v1,c)=>{const [A,l,k]=E.colonnes[c],T=E.T,L=E.l;for(let v=v0,i=v0*l+k,o=v0*L+c;v<v1;v++,i+=l,o+=L)T[o]=A[i]}
 const facettes=(E,k0,k1)=>{const {I0,point,I,P}=E;let m=E.m;for(let k=k0;k<k1;k+=3){const a=I0?I0[k]:k,b=I0?I0[k+1]:k+1,c=I0?I0[k+2]:k+2,p=point[a],q=point[b],r=point[c];if(p!==q&&q!==r&&p!==r){I[m]=a;I[m+1]=b;I[m+2]=c;P[m]=p;P[m+1]=q;P[m+2]=r;m+=3}}E.m=m}
 // Le sens de chaque facette, une fois pour toutes ; NO : x, y, z ; N2 : sa longueur au carré.
 const sens=(E,k0,k1)=>{const {P,NO,N2}=E,A=E.X[0];for(let k=k0;k<k1;k+=3){const a=P[k]*3,b=P[k+1]*3,c=P[k+2]*3,ux=A[b]-A[a],uy=A[b+1]-A[a+1],uz=A[b+2]-A[a+2],vx=A[c]-A[a],vy=A[c+1]-A[a+1],vz=A[c+2]-A[a+2],x=uy*vz-uz*vy,y=uz*vx-ux*vz,z=ux*vy-uy*vx;NO[k]=x;NO[k+1]=y;NO[k+2]=z;N2[k/3]=x*x+y*y+z*z}}
 // Les bords : une arête qui n'a qu'une facette, ou deux dos à dos (un ruban, une feuille à deux faces) : rien d'autre ne retient l'étoffe de rétrécir. Un nombre positif : ce coin-là tient un bord ; négatif : une facette dos à dos l'accompagne ; -1 : le milieu d'une surface.
 // Les arêtes se rangent dans l'ordre où on les rencontre.
 const aretes=(E,k0,k1)=>{const {P,NO,N2,ta,ea,eb,ev}=E,masque=E.cases-1;let ne=E.ne
  for(let k=k0;k<k1;k+=3)for(let e=0;e<3;e++){const p=P[k+e],q=P[e===2?k:k+e+1],a=p<q?p:q,b=p<q?q:p;let h=Math.imul(a,0x9e3779b1)^Math.imul(b,0x85ebca6b);h=(h^h>>>15)&masque
   for(;;){const i=ta[h]-1;if(i<0){ta[h]=ne+1;ea[ne]=a;eb[ne]=b;ev[ne++]=k*4+e;break}
    if(ea[i]===a&&eb[i]===b){const la=ev[i];let v=-1;if(la>=0){const j=(la>>2);if(NO[k]*NO[j]+NO[k+1]*NO[j+1]+NO[k+2]*NO[j+2]<-.9*sqrt(N2[k/3]*N2[j/3]))v=-2-la}ev[i]=v;break}
    h=h+1&masque}}
  E.ne=ne}
 // La mémoire des plans : dix nombres et un poids par point et par forme.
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
 // Ce que les plans d'un point disent d'une place. À sa propre place, le nombre se garde (soi) : il ne change que si le point en a absorbé un autre.
 const juger=(q,o,x,y,z)=>x*(q[o]*x+2*(q[o+1]*y+q[o+2]*z+q[o+3]))+y*(q[o+4]*y+2*(q[o+5]*z+q[o+6]))+z*(q[o+7]*z+2*q[o+8])+q[o+9]
 const chezSoi=(E,p0,p1,f)=>{const A=E.X[f],q=E.Q[f],soi=E.soi[f];for(let p=p0;p<p1;p++)soi[p]=juger(q,p*NQ,A[p*3],A[p*3+1],A[p*3+2])}
 const ouvrir=(E,i0,i1)=>{E.ta.fill(0,i0,i1);E.ne=0},vierge=(E,p0,p1,f)=>{E.Q[f].fill(0,p0*NQ,p1*NQ)},oublier=(E,k0,k1)=>{if(!k0){E.dette.fill(0,0,E.n);E.mue.fill(1,0,E.n)}E.juge.fill(0,k0,k1);E.refus.fill(0,k0,k1)}
 // Un tour : qui touche qui.
 const compter=(E,k0,k1)=>{const {P,I,tete,servis}=E;for(let k=k0;k<k1;k++){tete[P[k]+1]++;servis[I[k]]=1}}
 const cumuler=(E,i0,i1)=>{const {tete,ou}=E;let s=tete[i0];for(let i=i0;i<i1;i++){ou[i]=s;s+=tete[i+1];tete[i+1]=s}}
 const ranger=(E,k0,k1)=>{const {P,ou,coins}=E;for(let k=k0;k<k1;k+=3){coins[ou[P[k]]++]=k*4;coins[ou[P[k+1]]++]=k*4+1;coins[ou[P[k+2]]++]=k*4+2}}
 // Toutes les arêtes, dans le sens qui coûte le moins : ce que coûte d'amener le point a sur le point b, en mètres au carré.
 // D'un tour à l'autre, presque rien ne bouge. mue dit l'heure où les facettes d'un point, ses plans ou sa dette ont changé pour la dernière fois ; chaque coin se rappelle l'heure où son arête a été jugée (juge : quatre fois l'heure, plus 0 si a va vers b, 1 si b va vers a,
 // 2 si l'arête est comptée par une autre facette) et son prix. Tant que ni l'un ni l'autre bout n'a mué depuis, le même calcul rendrait le même nombre : on ne le refait pas.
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
 // Du moins cher au plus cher, à un seizième près : les premiers chiffres du nombre suffisent.
 const trier=(E,i0,i1)=>{const {casiers,chiffres}=E;for(let i=i0;i<i1;i++)casiers[(chiffres[i]>>>19)+1]++}
 const classer=(E,i0,i1)=>{const {casiers,chiffres,rang}=E;for(let i=i0;i<i1;i++)rang[casiers[chiffres[i]>>>19]++]=i}
 // De combien deux sommets se ressemblent.
 const teinte=(T,L,W,autre,v,w)=>{let s=autre===null?0:autre(v,w);v*=L;w*=L;for(let k=0;k<L;k++){const d=(T[v+k]-T[w+k])*W[k];s+=d*d}return s}
 // Quel sommet de b prend la place de ce sommet de a ? Celui qui partage une facette avec lui, sinon le plus semblable.
 const jumeau=(E,v,a,b)=>{const {tete,coins,I,P,suite,T,W,l,autre}=E;let best=-1,B=1e18
  for(let i=tete[a],i1=tete[a+1];i<i1;i++){const c=coins[i],e=c&3,k=c>>2;if(I[k+e]!==v)continue;const x=e===2?k:k+e+1,y=e===0?k+2:k+e-1,j=P[x]===b?x:P[y]===b?y:-1;if(j<0)continue;const s=teinte(T,l,W,autre,v,I[j])*.25;if(s<B){B=s;best=I[j]}}
  if(best<0){let w=b;do{const s=teinte(T,l,W,autre,v,w);if(s<B){B=s;best=w}w=suite[w]}while(w!==b)}return best}
 // Le sommet v (au point a) s'en va, w (au point b) prend sa place : de combien change ce que l'on voyait là où il était, en mètres.
 const perte=(E,v,w,a,b)=>{const {tete,coins,I,P,vers,va,T,W,l,autre}=E,A=E.X[0],bx=A[b*3],by=A[b*3+1],bz=A[b*3+2],gx=A[a*3]-bx,gy=A[a*3+1]-by,gz=A[a*3+2]-bz;let best=-9,x1=0,x2=0,p9=-1,q9=-1
  for(let j=tete[a],j1=tete[a+1];j<j1;j++){const c=coins[j],e=c&3,k=c>>2;if(I[k+e]!==v)continue;const x=e===2?k:k+e+1,y=e===0?k+2:k+e-1,p=va[P[x]],q=va[P[y]];if(p===b||q===b||p===q)continue
   const ex=A[p*3]-bx,ey=A[p*3+1]-by,ez=A[p*3+2]-bz,fx=A[q*3]-bx,fy=A[q*3+1]-by,fz=A[q*3+2]-bz,ee=ex*ex+ey*ey+ez*ez,ef=ex*fx+ey*fy+ez*fz,ff=fx*fx+fy*fy+fz*fz,D9=ee*ff-ef*ef;if(D9<1e-18)continue
   const ge=gx*ex+gy*ey+gz*ez,gf=gx*fx+gy*fy+gz*fz,m1=(ff*ge-ef*gf)/D9,m2=(ee*gf-ef*ge)/D9,dans=min(m1,m2,1-m1-m2);if(dans>best){best=dans;x1=m1;x2=m2;p9=vers[I[x]];q9=vers[I[y]]}}
  let s=autre===null?0:autre(v,w)*.36;const V9=v*l,W9=w*l;if(p9<0||best<-.4){for(let k=0;k<l;k++){const d=(T[V9+k]-T[W9+k])*W[k]*.6;s+=d*d}return sqrt(s)}
  x1=max(0,x1);x2=max(0,x2);let x0=max(0,1-x1-x2);const t=x0+x1+x2;x0/=t;x1/=t;x2/=t;const p=p9*l,q=q9*l;for(let k=0;k<l;k++){const d=(T[V9+k]-x0*T[W9+k]-x1*T[p+k]-x2*T[q+k])*W[k];s+=d*d}return sqrt(s)}
 // Rapprocher, du moins cher au plus cher. Rend vrai quand le tour est fini ; peine compte ce qui a été lu.
 const fondre=(E,permis,assez)=>{const {P,tete,coins,X,Q,soi,DE,A9,CO,cout,rang,vers,va,pris,servis,suite,dette,DV,nf,nuance,nc,faut,seuil,mue,refus,cher:cher9,debut}=E,X0=X[0];let i=E.i,ote=E.ote,faits=E.faits,heure=E.heure,peine=0,fini=false
  for(;;i++){if(i>=nc||ote>=faut){fini=true;break}if(peine>assez)break;const c=rang[i];if(cout[c]>seuil){fini=true;break}const a=DE[c],b=A9[c];peine++;if(pris[a]||pris[b])continue
   // Refusé la fois d'avant, et rien n'a mué autour de lui depuis : refusé pour la même raison (retourné : un prix sans fin). Un refus prononcé alors que ses facettes venaient de bouger ne se garde pas : celles qui vont disparaître comptaient encore.
   const n9c=CO[c];if(refus[n9c]>=mue[a]&&cher9[n9c]>permis)continue
   // Aucune facette ne doit se retourner.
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
 // Une pièce plus petite que l'écart permis ne se verrait plus : les pièces se suivent de proche en proche, et chacune a sa boîte.
 const chef=(pere,i)=>{while(pere[i]!==i){pere[i]=pere[pere[i]];i=pere[i]}return i}
 const lier=(E,k0,k1)=>{const {P,pere}=E;for(let k=k0;k<k1;k+=3){const a=chef(pere,P[k]);pere[chef(pere,P[k+1])]=a;pere[chef(pere,P[k+2])]=chef(pere,a)}}
 const emboiter=(E,k0,k1)=>{const {P,pere,garde,boite,vers}=E,A=E.X[0];for(let k=k0;k<k1;k++){const p=P[k]*3,c=chef(pere,P[k]);if(!garde[c]){garde[c]=1;vers[c]=boite.length/6;boite.push(1e9,1e9,1e9,-1e9,-1e9,-1e9)}const o=vers[c]*6;for(let r=0;r<3;r++){const w=A[p+r];if(w<boite[o+r])boite[o+r]=w;if(w>boite[o+r+3])boite[o+r+3]=w}}}
 const mesurer=(E,p0,p1,permis)=>{const {garde,boite,vers}=E;for(let c=p0;c<p1;c++)if(garde[c]){const o=vers[c]*6,x=boite[o+3]-boite[o],y=boite[o+4]-boite[o+1],z=boite[o+5]-boite[o+2],grand=max(x,y,z),moyen=max(min(x,y),min(max(x,y),z));garde[c]=grand>1.5*permis&&moyen>.5*permis?2:1}}
 const garder=(E,k0,k1)=>{const {I,P,pere,garde}=E;let o=E.o;for(let k=k0;k<k1;k+=3)if(garde[chef(pere,P[k])]===2){I[o]=I[k];I[o+1]=I[k+1];I[o+2]=I[k+2];P[o]=P[k];P[o+1]=P[k+1];P[o+2]=P[k+2];if(o!==k)suivre(E,k,o);o+=3}E.o=o}
 return {prendre,rendre,prevoir,vider,points,colonne,facettes,sens,ouvrir,aretes,vierge,plans,bordures,chezSoi,oublier,compter,cumuler,ranger,couts,trier,classer,fondre,reecrire,lier,emboiter,mesurer,garder}
})()
function* degrossir14(geo,paliers,{formes=[],traits=[],autre=null,bords=10}={}){
 const r=rabot14,E=yield* r.prendre(geo,formes,traits,autre),{n,m0,nf}=E,sorties=[]
 // Une boucle par tranches, un pas après chacune. Les premières sont petites : un calcul que l'on n'a pas fait depuis longtemps va d'abord soixante fois moins vite, le temps que le moteur le retraduise.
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
//@@ auloin.js
'use strict'
// Au loin. Ce que l'on voit de loin, ou pas du tout, coûte moins. Trois règles pour toute la ville :
//  · oeil14 : ce que l'œil voit en ce moment, et à quel rythme bouger ce qui vit. Un passant, une bête, un cheval derrière nous gardent leur pose ; au loin, ils la changent moins souvent. Le temps se compte en secondes, pas en images.
//  · fins14 : les formes lourdes (cheval, armure, statue, passant de près, barque) reçoivent des listes de triangles plus courtes, taillées en marchant (degrossir.js). On prend celle dont l'écart ne fait pas un point à l'écran.
//    Elles ne servent que le temps du dessin : tout le reste du jeu continue de voir la forme entière.
//  · series14 : les petites marques toutes pareilles (l'ombre et l'anneau sous chaque chevalier, l'anneau d'une trouvaille) se dessinent d'un seul ordre.
const oeil14={f:new T.Frustum(),m:new T.Matrix4(),s:new T.Sphere(),x:0,y:0,z:0,
 lire(){camera.updateMatrixWorld();this.f.setFromProjectionMatrix(this.m.multiplyMatrices(camera.projectionMatrix,camera.matrixWorldInverse));const p=camera.position;this.x=p.x;this.y=p.y;this.z=p.z},
 // Repère du monde. L'œil bouge un peu d'une image à l'autre : la boule est prise plus large au loin.
 voit(x,y,z,r){const s=this.s,D=hypot(x-this.x,z-this.z);s.center.set(x,y,z);s.radius=r+.06*D;return this.f.intersectsSphere(s)},
 loin(x,z){return hypot(x-this.x,z-this.z)},
 // Le temps qu'on laisse passer entre deux poses, en secondes : toutes les images de près, une sur deux, sur trois, sur quatre au loin, six fois par seconde hors de l'image.
 repos:(D,vu)=>!vu?.16:D<9?0:D<16?1/36:D<28?1/23:1/16}
const fins14={on:true,ecarts:[.0018,.0045,.011,.026],mini:2400,lots:new WeakMap(),file:[],faites:0,gagne:0,pour:()=>null,choisir:(m,D)=>m.geometry,prendre:m=>m.geometry,ombre:m=>m.geometry}
if(layered){
 const O=fins14,tol=()=>2*Math.tan((camera.fov||49)*PI/360)/max(400,R.domElement.height) // un point de l'écran, à un mètre
 // Ce que vaut, en mètres, un écart d'une unité dans chaque trait. Une matière ou une étoffe ne se mélange pas à une autre.
 const poids={normal:[.006,.006,.006,0],color:[.2,.2,.2,0],uv:[.05,.05],uv1:[.05,.05],uvw:[.004,.004,1],fx:[.06,.06],dye:[1,.06,.06,.06],lock:[.02,.02,.02,.02],et:[.3,.3,.02,.02],d2:[.1,.1,.1,0],d3:[.1,.1,.1,0],pl:[.03,.03,1,.03],aile:[1]}
 const bouge=/^(joint|skinIndex|skinWeight|position|tangent)$/
 // Deux sommets tenus par des os différents : les rapprocher raidirait le pli.
 const os14=g=>{const J=g.attributes.joint,I=g.attributes.skinIndex,W=g.attributes.skinWeight;if(J){const A=J.array;return (v,w)=>{v*=4;w*=4;let s=0;if(A[v]!==A[w]||A[v+2]!==A[w+2])s=.012;else s=.01*abs(A[v+1]-A[w+1]);return s*s}}
  if(!I||!W)return null;const n=I.itemSize,A=I.array,B=W.array,k9=W.normalized?1/(B instanceof Uint8Array?255:65535):1;return (v,w)=>{let s=0;for(let a=0;a<n;a++){const p=B[v*n+a];if(!p)continue;let q=0;for(let b=0;b<n;b++)if(A[w*n+b]===A[v*n+a])q+=B[w*n+b];s+=max(0,p-q)}s*=k9*.014;return s*s}}
 const traitsDe=g=>{const L=[];for(const k in g.attributes){const q=g.attributes[k];if(bouge.test(k)||q.isInstancedBufferAttribute||q.isInterleavedBufferAttribute)continue;const e=q.normalized?1/({Int8Array:127,Uint8Array:255,Int16Array:32767,Uint16Array:65535}[q.array.constructor.name]||1):1,p=poids[k]||[.03,.03,.03,.03];L.push([q.array,q.itemSize,Array.from({length:q.itemSize},(_,i)=>(p[i]??0)*e)])}return L}
 const tenable=g=>g.index&&g.index.count>=O.mini*3&&g.drawRange.count===Infinity&&g.groups.length<2&&!Object.keys(g.morphAttributes).length&&g.attributes.position.usage===T.StaticDrawUsage&&!g.isInstancedBufferGeometry&&g.attributes.position.array instanceof Float32Array&&!g.attributes.position.isInterleavedBufferAttribute
 // La fiche d'une forme : vue une première fois, elle attend une seconde ; si elle n'a pas changé d'ici là, elle part à la taille.
 O.pour=g=>{let f=O.lots.get(g);if(f===undefined){if(!tenable(g)){O.lots.set(g,null);return null}O.lots.set(g,f={g,L:null,v:g.attributes.position.version,i:g.index,iv:g.index.version,t,demande:false,mort:false});return f}
  if(f&&(f.v!==g.attributes.position.version||f.i!==g.index||f.iv!==g.index.version)){f.mort=true;O.lots.set(g,null);return null} // une forme qui change (une cape, une porte) garde toutes ses facettes
  if(f&&!f.demande&&t-f.t>.8){demander(f);O.reprendre()}
  return f}
 const demander=f=>{f.demande=true;O.file.push(f)}
 const variante=(g,I)=>{const v=new T.BufferGeometry();for(const k in g.attributes)v.setAttribute(k,g.attributes[k]);v.setIndex(new T.BufferAttribute(I,1));if(!g.boundingSphere)g.computeBoundingSphere();v.boundingSphere=g.boundingSphere;v.boundingBox=g.boundingBox;v.userData.de14=g;return v}
 function* tailler(){let it=null;try{while(O.file.length){O.file.sort((p,q)=>(q.vu||0)-(p.vu||0));let n9=0,m9=0;for(const q of O.file)if(!q.mort){n9=max(n9,q.g.attributes.position.count);m9=max(m9,q.g.index.count)}rabot14.prevoir(n9,m9);const f=O.file.shift(),g=f.g;if(f.mort)continue
   it=degrossir14(g,O.ecarts.map(e=>[60,e]),{traits:traitsDe(g),autre:os14(g)});let r;while(!(r=it.next()).done&&!f.mort)yield souffle();if(!r.done)it.return();if(f.mort)continue
   let n=g.index.count;f.L=r.value.map(I=>{if(I.length>n*.86)return null;n=I.length;return variante(g,I)});O.faites++;yield souffle()}}finally{O.enCours=false;it?.return();rabot14.vider()}}
 // ---- Quand ? -------------------------------------------------------------------------------------------
 // Au menu, dès que la ville est bâtie, ses gens nés et la carte servie, les formes lourdes que l'on y verra se taillent toutes d'avance. En ville, il ne reste que celles qui naissent en chemin : à l'arrêt seulement (aisance.js),
 // et dans ce que l'image laisse : le calcul d'une image (cadence.js), sans la taille elle-même, ne doit pas dépasser les sept dixièmes de son temps. Une tranche au moins, pour finir un jour. En duel, rien : le travail se met de côté.
 let image=0,vue=-1,debut=0,mienne=0,depense=0,large=2,suite=null,gens=false,faites=''
 listeners.push(nom=>{if(nom==='draw'){image++;mienne+=(depense-mienne)*.05;depense=0;large=clamp(.7*pace.cible()-(pace.script-mienne),.25,2)}else if(nom==='round'&&!roam.active)O.suspendre();else if(nom==='town'&&roam.active)O.reprendre()})
 const souffle=()=>{if(paused||veiled||!roam.active)return;const h=performance.now();if(vue!==image){vue=image;debut=h;return}depense=h-debut;if(depense>=large)return 'attend'}
 O.suspendre=()=>{const i=aisance.travaux?.findIndex(o=>o.nom==='finesses')??-1;if(i>=0)suite=aisance.travaux.splice(i,1)[0].suite}
 O.reprendre=()=>{if(suite){const s=suite;suite=null;etaler(s,'finesses');return true}if(O.enCours||!O.file.length)return false;O.enCours=true;etaler(tailler(),'finesses');return true}
 // Ce que l'on verra en ville : le pays et les rues (les salles se dessinent entières), toi et les chevaliers de passage.
 O.devancer=()=>{const cle=town.children.length+'|'+world.children.length;if(cle!==faites){faites=cle;const voir=o=>{if(o.parent===town&&rooms[o.userData.q])return;const g=o.geometry;if(o.isMesh&&!o.isInstancedMesh&&g.index?.count>=O.mini*3&&!tas14.tient(o)){const f=O.pour(g);if(f&&!f.demande)demander(f)}for(const c of o.children)voir(c)};voir(land);for(const o of world.children)if(o===a.root||o.userData.vivant&&o!==b.root)voir(o)}return O.reprendre()}
 coulisses.file.push(()=>{if(typeof aisance!=='object'||!aisance.loge||!aisance.naitre)return;const n0=aisance.naitre,l0=aisance.loge;aisance.naitre=()=>{const v=n0();gens=!v;return v};aisance.loge=()=>l0()||paused&&gens&&!aisance.file.length&&!roam.active&&O.devancer()})
 O.oublier=g=>{const f=O.lots.get(g);if(f){f.mort=true;f.L?.forEach(v=>v?.dispose())}O.lots.delete(g)}
 // La forme à prendre à cette distance. Au ras d'un seuil, on garde celle que l'on avait.
 // De tout près, la vraie forme, toujours : un rivet caché sous la tôle la percerait.
 const PRES=3.4;let point=0;O.regler=()=>{point=tol()}
 O.choisir=(m,D,large=1)=>{const g=m.geometry;if(!g.index||g.index.count<O.mini*3)return g;const f=O.pour(g);if(!f)return g;f.vu=t;if(!f.L||D<PRES){m.userData.fin14=-1;return g}const e=D*point*large,E=O.ecarts;let k=-1;for(let i=0;i<4;i++)if(f.L[i]&&E[i]<=e*(m.userData.fin14>=i?1.08:1))k=i;m.userData.fin14=k;return k<0?g:f.L[k]}
 // Pour une ombre, dont le point fait deux centimètres, la troisième suffit toujours.
 O.ombre=m=>{const f=O.lots.get(m.geometry.userData.de14||m.geometry);return f?.L&&(f.L[2]||f.L[1]||f.L[0])||m.geometry}
 const boule=new T.Sphere(),oeilLa=V(),envers14=new T.Matrix4()
 // Ce qui s'étend sur tout un quartier (la neige des toits, un bateau) se mesure à son bord le plus proche, pas à son milieu.
 const cadres=new WeakMap(),cadre=g=>{let B=cadres.get(g);if(!B){const P=g.attributes.position.array;let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;for(let i=0;i<P.length;i+=3){const x=P[i],y=P[i+1],z=P[i+2];if(x!==x||y!==y||z!==z)continue;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}cadres.set(g,B=new T.Box3(V(x0,y0,z0),V(x1,y1,z1)))}return B}
 const bord=(g,m)=>{const B=cadre(g);return max(.6,B.distanceToPoint(oeilLa.copy(camera.position).applyMatrix4(envers14.copy(m.matrixWorld).invert())))}
 // La forme à dessiner cette fois-ci (aplat.js) : l'objet garde la sienne.
 O.prendre=m=>{const g=m.geometry;if(!g.index||g.index.count<O.mini*3)return g;const s=g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere);boule.copy(s).applyMatrix4(m.matrixWorld);const p=camera.position;return O.choisir(m,boule.radius>2.5?bord(g,m):max(.6,hypot(boule.center.x-p.x,boule.center.y-p.y,boule.center.z-p.z)-boule.radius*.7))}
}
const series14={lots:new Map(),n:0,recevoir:()=>false,commencer(){},finir(){}}
if(layered){
 const O=series14,noms=new WeakMap(),M=new T.Matrix4()
 // Deux marques pareilles : même forme, même matière. Une matière clonée (l'ombre sous chacun) se reconnaît à ses réglages.
 const cle=m=>{const q=m.material;let k=noms.get(q);if(k===undefined){k=q.onBeforeCompile!==T.Material.prototype.onBeforeCompile||q.map?q.uuid:[q.opacity,q.type,q.color?.getHex(),q.emissive?.getHex(),q.specular?.getHex(),q.shininess,q.transparent,q.depthWrite,q.side,q.blending].join();noms.set(q,k)}return m.geometry.uuid+'|'+k+'|'+m.renderOrder+(m.receiveShadow?'o':'')}
 O.bonne=m=>m.isMesh&&!m.isSkinnedMesh&&!m.isInstancedMesh&&!Array.isArray(m.material)&&!m.children.length&&(m.geometry.type==='RingGeometry'||m.geometry.type==='CircleGeometry')&&!m.castShadow
 O.commencer=()=>{for(const S of O.lots.values())S.n=0}
 O.recevoir=m=>{const k=cle(m);let S=O.lots.get(k);if(!S){const g=new T.BufferGeometry(),q=m.material.clone(),im=new T.InstancedMesh(g.copy(m.geometry),q,16);im.name='serie14';im.frustumCulled=false;im.castShadow=false;im.receiveShadow=m.receiveShadow;im.renderOrder=m.renderOrder;im.matrixAutoUpdate=im.matrixWorldAutoUpdate=false;im.layers.enableAll();im.userData.serie14=true;O.lots.set(k,S={im,n:0,x:0,z:0,D:1e9})}
  if(S.n>=16||m.material.opacity!==S.im.material.opacity)return false // une ombre qui pâlit pendant un saut se dessine seule
  const e=m.matrixWorld.elements,A=S.im.instanceMatrix.array,o=S.n*16;for(let i=0;i<16;i++)A[o+i]=e[i];const D=hypot(e[12]-camera.position.x,e[14]-camera.position.z);if(!S.n||D<S.D){S.D=D;S.x=e[12];S.z=e[14]}S.n++;return true}
 // Le lot se range à la place de sa marque la plus proche : l'ordre des transparents reste le même.
 O.finir=L=>{for(const S of O.lots.values()){const im=S.im;im.count=S.n;if(!S.n)continue;const A=im.instanceMatrix.array;for(let i=0;i<S.n;i++){A[i*16+12]-=S.x;A[i*16+14]-=S.z}im.instanceMatrix.needsUpdate=true;im.matrixWorld.makeTranslation(S.x,0,S.z);L.push(im)}}
}
//@@ maconnerie.js
'use strict'
// La maçonnerie. La ville était faite de deux cents morceaux de pierre et de bois : autant d'ordres à la carte graphique, et chacun dessiné en entier, le clou du volet compris, à cinquante mètres.
// Une fois bâtie, elle tient dans un seul tas : tous les sommets dans une même mémoire, rangés par carrés de dix mètres, et un seul ordre par image.
//  · Quatre finesses. Un fût à quatorze pans en garde six quand l'écart ne fait plus un point à l'écran ; ce qui est plus petit qu'un point ne se dessine plus. Mêmes sommets, mêmes couleurs : rien ne change de place.
//  · Ce qui nous tourne le dos n'est pas demandé : les faces d'un carré sont rangées par direction.
//  · Du plus proche au plus lointain, et par l'arche du pont seulement ce qu'elle découvre.
// Les morceaux d'origine restent dans le décor, avec leurs règles (quartier, saison, marchandises cachées derrière une façade) : le tas les lit à chaque image, il ne décide de rien.
// tas14.pret : le tas est bâti et sert ; tas14.on=false rend l'ancien dessin.
const tas14={on:true,pret:false,vient:()=>false,plate:false,lots:[],enfants:null,dits:{},tient:()=>false,commun:()=>false,refaire:()=>{},pourOmbre:()=>[]}
if(layered&&typeof R.renderBufferDirect==='function'){
 let plusieurs=R.getContext().getExtension?.('WEBGL_multi_draw');R.domElement.addEventListener?.('webglcontextrestored',()=>{plusieurs=gl.getExtension('WEBGL_multi_draw')}) // la carte graphique rendue après une perte (relance.js) : à redemander
 const O=tas14,gl=R.getContext(),PAS=10,NB=10,NF=5,ROLES=[['position',3],['normal',3],['color',3],['uvw',3],['fx',2]]
 // À partir de quelle distance on passe à la finesse suivante, et l'écart qu'elle s'autorise, en mètres : un peu plus d'un point de l'image la plus fine.
 const seuils=[0,10.5,19,33,72],ecarts=[0,.0095,.0175,.031,.068]
 const tenus=new WeakMap(),clos=new WeakSet() // les morceaux tenus par un tas ; ceux qui n'y entreront pas
 O.tient=o=>tenus.has(o)
 const communs=new WeakSet();O.commun=o=>communs.has(o)
 // ---- Qui entre dans le tas -----------------------------------------------------------------------------
 const saison=o=>o.userData.part||o.userData.q,dedans9=new Set(['taverne','logis','chez','gradins','passants11'])
 const recevable=q=>q&&!dedans9.has(q)&&(!rooms[q]||q==='hotel'||q==='pont')
 const forme=(o,m)=>o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&o.material===m&&o.renderOrder===0&&o.receiveShadow&&!!o.geometry.index&&o.geometry.index.count>0&&!Object.keys(o.geometry.morphAttributes).length&&Object.keys(o.geometry.attributes).length===5&&ROLES.every(([k])=>o.geometry.attributes[k])
 // Ce qui se montre ou se cache pour son propre compte garde sa ligne à lui ; le reste va par quartier.
 const seuls=()=>{const S=new Set();for(const q of montres9)S.add(q.m);if(typeof maisonnee==='object'&&maisonnee?.mesh)S.add(maisonnee.mesh);if(typeof combles9==='object'&&combles9)S.add(combles9);return S}
 // Une pièce qui porte autre chose que ses feuilles (la voile d'un bateau, une affiche) : elle entre, ce qu'elle porte se dessine à côté.
 const restes=new Map();O.reste=o=>restes.get(o);const feuillage=c=>!!c.customDepthMaterial&&c.customDepthMaterial===futaie.ombre&&Object.keys(c.geometry.attributes).length===5&&!c.children.length
 const recueillir=()=>{const L=[],S=seuls(),inv=new T.Matrix4().copy(town.matrixWorld).invert()
  const pivots=new Set(Object.values(foyers).map(F=>F.m)) // les devantures dont la porte s'ouvre changent de forme (logements.js) : elles restent à part
  for(const o of town.children){if(!forme(o,stoneWork)||!recevable(o.userData.q)||tenus.has(o)||clos.has(o)||pivots.has(o))continue
   o.updateMatrixWorld(true);const M=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);if(abs(M.determinant()-1)>1e-3){clos.add(o);continue}
   const u=o.userData,seul=S.has(o)||u.fete||u.cache11||u.sauf11||u.boite12||u.portant||u.dry||u.reperes9||u.sansAbri,propre=seul||rooms[u.q],fam=(seul?'seul '+o.id:saison(o))+(o.castShadow?'':' sans ombre');L.push({o,racine:o,fam,M,mat:false,propre:!!propre}) // la maison-pont et l'hôtel ne comptent ni pour la neige ni pour les abris de lumière : comme avant
   for(const c of o.children)if(feuillage(c))L.push({o:c,racine:o,propre:!!propre,fam:fam+' feuilles '+c.material.id,M:new T.Matrix4().multiplyMatrices(inv,c.matrixWorld),mat:c.material,feuille:true})
   const R9=o.children.filter(c=>!feuillage(c));if(R9.length)restes.set(o,R9)}
  // Le pays : ses prés, ses arbres, ses rochers ont la même forme de sommets et leur propre matière. L'arène les montre aussi : ils gardent leur copie pour le duel.
  if(typeof pays==='object'&&pays)for(const o of pays.children){if(!o.isMesh||tenus.has(o)||o.isInstancedMesh||Object.keys(o.geometry.attributes).length!==5||!ROLES.every(([k])=>o.geometry.attributes[k])||!o.geometry.index||o.renderOrder)continue;o.updateMatrixWorld(true)
   const M=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);if(abs(M.determinant()-1)>1e-3)continue;L.push({o,racine:o,propre:true,garde:true,fam:'pays '+o.id,M,mat:o.material})
   for(const c of o.children)if(feuillage(c))L.push({o:c,racine:o,propre:true,garde:true,fam:'pays '+o.id+' feuilles',M:new T.Matrix4().multiplyMatrices(inv,c.matrixWorld),mat:c.material,feuille:true})}
  return L}
 // ---- Tailler les finesses ------------------------------------------------------------------------------
 // Une pièce : des triangles qui ne partagent leurs sommets qu'entre eux. Un pan, un éventail, ou une trame régulière (fût, boule, corde), que l'on peut lire un sommet sur deux.
 let P=null,K9=null // les places et les couleurs de tous les sommets du lot en cours
 const loin2=(a,b)=>{const x=P[a*3]-P[b*3],y=P[a*3+1]-P[b*3+1],z=P[a*3+2]-P[b*3+2];return x*x+y*y+z*z}
 // De combien un sommet s'écarte du segment qui le remplacerait ; une teinte qui se perd compte aussi (un dixième vaut trois centimètres).
 const fleche=(v,a,b)=>{const ax=P[a*3],ay=P[a*3+1],az=P[a*3+2],dx=P[b*3]-ax,dy=P[b*3+1]-ay,dz=P[b*3+2]-az,x=P[v*3]-ax,y=P[v*3+1]-ay,z=P[v*3+2]-az,L=dx*dx+dy*dy+dz*dz,u=L>1e-12?clamp((x*dx+y*dy+z*dz)/L):0;let c=0;if(K9)for(let k=0;k<3;k++)c=max(c,abs(K9[v*3+k]-K9[a*3+k]-u*(K9[b*3+k]-K9[a*3+k])));return max(hypot(x-u*dx,y-u*dy,z-u*dz),c*.3)}
 class Liste{constructor(n=4096){this.a=new Uint32Array(n);this.n=0} tri(a,b,c){if(this.n+3>this.a.length){const q=new Uint32Array(this.a.length*2);q.set(this.a);this.a=q}const A=this.a;let n=this.n;A[n++]=a;A[n++]=b;A[n++]=c;this.n=n} vue(){return this.a.subarray(0,this.n)}}
 // Lire un morceau pièce par pièce. Deux triangles sont de la même pièce quand ils partagent un sommet. Rend les triangles rangés par pièce, et pour chacune :
 // [début, fin, premier sommet, dernier sommet, côté de la trame ou 0, sens, pôle au début, pôle à la fin]
 function pieces(I0,v0,v1){
  const n=v1-v0,nt9=I0.length/3,pere=new Int32Array(n),rang=new Int32Array(n).fill(-1),qui=new Int32Array(nt9),comptes=[],tete=i=>{while(pere[i]!==i){pere[i]=pere[pere[i]];i=pere[i]}return i},unir=(a,b)=>{a=tete(a);b=tete(b);if(a<b)pere[b]=a;else if(b<a)pere[a]=b}
  for(let i=0;i<n;i++)pere[i]=i;for(let k=0;k<I0.length;k+=3){unir(I0[k]-v0,I0[k+1]-v0);unir(I0[k]-v0,I0[k+2]-v0)}
  for(let k=0;k<nt9;k++){const r=tete(I0[k*3]-v0);let g=rang[r];if(g<0){g=rang[r]=comptes.length;comptes.push(0)}qui[k]=g;comptes[g]++}
  const ou=new Int32Array(comptes.length),I=new Uint32Array(I0.length),L=[];for(let g=1;g<ou.length;g++)ou[g]=ou[g-1]+comptes[g-1]
  const de=ou.slice();for(let k=0;k<nt9;k++){const o=ou[qui[k]]++*3;I[o]=I0[k*3];I[o+1]=I0[k*3+1];I[o+2]=I0[k*3+2]}
  for(let g=0;g<comptes.length;g++){const i=de[g]*3,nt=comptes[g],j=i+nt*3;let lo=1e9,hi=-1,s=0,egal=true
   for(let k=i;k<j;k+=3){const m=min(I[k],I[k+1],I[k+2]),M=max(I[k],I[k+1],I[k+2]);if(!s)s=M-m;else if(M-m!==s)egal=false;if(M>hi)hi=M;if(m<lo)lo=m}
   let q=null;if(egal&&s>=3&&nt>=3)for(let d=0;d<4&&!q;d++){const b=lo-(d&1),h=hi+(d>>1);if(b>=v0&&h<v1&&(h-b+1)%s===0)q=trame(I,i,j,b,h,s,nt)} // une boule n'emploie ni le premier ni le dernier sommet de sa trame
   L.push(q||[i,j,lo,hi,0,0,0,0])}
  return [I,L]}
 function trame(I,i,j,lo,hi,s,nt){
  const R9=(hi-lo+1)/s;if(R9<2)return null
  const plein=2*(R9-1)*(s-1),pole=r=>{for(let k=1;k<s;k++)if(loin2(lo+r*s,lo+r*s+k)>1e-8)return 0;return 1},p0=pole(0),p1=pole(R9-1);let sens=0
  for(let q=i;q<j;q+=3){const m=min(I[q],I[q+1],I[q+2]),c=(m-lo)%s;let k=q;while(I[k]!==m)k++;const b=I[q+(k-q+1)%3]-m,d=I[q+(k-q+2)%3]-m;let w // le triangle, lu depuis son plus petit sommet
   if(c<s-1&&(b===s&&d===1||b===1&&d===s))w=b===1?1:-1;else if(c&&(b===s-1&&d===s||b===s&&d===s-1))w=b===s?1:-1;else return null
   if(!sens)sens=w;else if(sens!==w)return null}
  if(nt===plein)return [i,j,lo,hi,s,sens,0,0];const q0=p0?s-1:0,q1=p1?s-1:0;return nt===plein-q0-q1?[i,j,lo,hi,s,sens,p0,p1]:q0&&nt===plein-q0?[i,j,lo,hi,s,sens,1,0]:q1&&nt===plein-q1?[i,j,lo,hi,s,sens,0,1]:null}
 const essais14=[1,2,3,4,5,6,7,8,10,12,14,16,20,24,32],lignes=[],colonnes=[]
 // L'écart entre un point et une facette.
 const facette14=(v,a,b,c)=>{const ax=P[a*3],ay=P[a*3+1],az=P[a*3+2],ex=P[b*3]-ax,ey=P[b*3+1]-ay,ez=P[b*3+2]-az,fx=P[c*3]-ax,fy=P[c*3+1]-ay,fz=P[c*3+2]-az,gx=P[v*3]-ax,gy=P[v*3+1]-ay,gz=P[v*3+2]-az,ee=ex*ex+ey*ey+ez*ez,ef=ex*fx+ey*fy+ez*fz,ff=fx*fx+fy*fy+fz*fz,ge=gx*ex+gy*ey+gz*ez,gf=gx*fx+gy*fy+gz*fz,D=ee*ff-ef*ef
  if(D>1e-14){const m=(ff*ge-ef*gf)/D,n=(ee*gf-ef*ge)/D;if(m>=0&&n>=0&&m+n<=1)return hypot(gx-m*ex-n*fx,gy-m*ey-n*fy,gz-m*ez-n*fz)}return min(corde14(v,a,b),corde14(v,b,c),corde14(v,a,c))}
 const corde14=(v,a,b)=>{const ax=P[a*3],ay=P[a*3+1],az=P[a*3+2],dx=P[b*3]-ax,dy=P[b*3+1]-ay,dz=P[b*3+2]-az,x=P[v*3]-ax,y=P[v*3+1]-ay,z=P[v*3+2]-az,L=dx*dx+dy*dy+dz*dz,u=L>1e-12?clamp((x*dx+y*dy+z*dz)/L):0;return hypot(x-u*dx,y-u*dy,z-u*dz)}
 // Tout sommet que l'on ôte est mesuré à la facette qui le remplace ; là où l'écart dépasse, on remet sa rangée ou sa colonne.
 function verifier14(lo,s,R9,sens,e){
  for(let tour=0;tour<24;tour++){let pire=e*1.15,pr=-1,pc=-1
   for(let y=0;y<lignes.length-1;y++)for(let x=0;x<colonnes.length-1;x++){const r0=lignes[y],r1=lignes[y+1],c0=colonnes[x],c1=colonnes[x+1];if(r1-r0<2&&c1-c0<2)continue;const a=lo+r0*s+c0,b=lo+r0*s+c1,c=lo+r1*s+c0,d=lo+r1*s+c1
    for(let r=r0;r<=r1;r++)for(let k=c0;k<=c1;k++){if((r===r0||r===r1)&&(k===c0||k===c1))continue;const v=lo+r*s+k,q=min(facette14(v,a,b,c),facette14(v,b,d,c));if(q>pire){pire=q;pr=r;pc=k}}}
   if(pr<0)return
   const l=lignes.includes(pr),c=colonnes.includes(pc);if(!l){lignes.push(pr);lignes.sort((p,q)=>p-q)}if(!c&&(l||pc>0&&pc<s-1)){colonnes.push(pc);colonnes.sort((p,q)=>p-q)}if(l&&c)return}}
 // Les colonnes et les rangées qu'il suffit de garder pour rester à moins de « e » de la forme.
 function garder14(lo,s,R9,e){
  const n=s-1,ferme=loin2(lo+s*(R9>>1),lo+s*(R9>>1)+n)<1e-7;let pris=n
  for(const k of essais14){if(ferme&&k<4)continue;if(k>=n)break;let ok=true;for(let q=0;q<4&&ok;q++){const r=lo+s*Math.round(q*(R9-1)/3);for(let j=0;j<k&&ok;j++){const a=Math.round(j*n/k),b=Math.round((j+1)*n/k);for(let c=a+1;c<b;c++)if(fleche(r+c,r+a,r+b)>e){ok=false;break}}}if(ok){pris=k;break}}
  colonnes.length=0;for(let j=0;j<=pris;j++)colonnes.push(Math.round(j*n/pris))
  lignes.length=0;const couper=(a,b)=>{let D=e,m=-1;for(let r=a+1;r<b;r++)for(let q=0;q<4;q++){const c=Math.round(q*n/4),d=fleche(lo+r*s+c,lo+a*s+c,lo+b*s+c);if(d>D){D=d;m=r}}if(m<0)return;couper(a,m);lignes.push(m);couper(m,b)}
  lignes.push(0);couper(0,R9-1);lignes.push(R9-1)}
 // Une pièce, à une finesse : ses triangles, ou rien si elle ne fait plus un point.
 function poser14(I,q,e,F,out){
  const [i,j,lo,hi,s,sens,p0,p1]=q
  if(!e){for(let k=i;k<j;k+=3)out(I[k],I[k+1],I[k+2]);return}
  let x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9,A,B;const brille=abs(F[lo*2+1])>.01
  if(j-i===6&&hi-lo===3){A=sqrt(loin2(I[i],I[i+1]));B=sqrt(loin2(I[i+1],I[i+2]));if(A<B){const w=A;A=B;B=w}}
  else{for(let v=lo;v<=hi;v++){const x=P[v*3],y=P[v*3+1],z=P[v*3+2];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}const a=x1-x0,b=y1-y0,c=z1-z0;A=max(a,b,c);B=a+b+c-A-min(a,b,c)}
  if(!brille&&(A<1.5*e||B<.42*e))return
  if(!s){
   // Un disque : le milieu et son tour, dans l'ordre. On garde un point du tour sur deux, sur trois…, tant que ceux que l'on ôte restent sur la corde.
   const n=(j-i)/3,c=I[i];let rond=n>=6&&hi-lo===n+1&&c===lo;const haut=rond&&I[i+1]>I[i+2];for(let k=0;rond&&k<n;k++){const p=lo+1+k;rond=I[i+k*3]===c&&I[i+k*3+(haut?2:1)]===p&&I[i+k*3+(haut?1:2)]===p+1}
   if(rond)for(let k=3;k<n;k++){let ok=true;for(let m=0;m<k&&ok;m++){const a=lo+1+Math.round(m*n/k),b=lo+1+Math.round((m+1)*n/k);for(let v=a+1;v<b&&ok;v++)if(corde14(v,a,b)>e)ok=false}if(!ok)continue
    for(let m=0;m<k;m++){const a=lo+1+Math.round(m*n/k),b=lo+1+Math.round((m+1)*n/k);haut?out(c,b,a):out(c,a,b)}return}
   for(let k=i;k<j;k+=3)out(I[k],I[k+1],I[k+2]);return}
  const R9=(hi-lo+1)/s,e9=brille?e*.6:A>.9?min(e*.2,.003):A>.35?e*.45:e;garder14(lo,s,R9,e9);verifier14(lo,s,R9,sens,e9) // un toit, un pignon : au trait près, sinon la planche de rive perce la tuile ; une lucarne : deux fois plus exigeant
  for(let y=0;y<lignes.length-1;y++)for(let x=0;x<colonnes.length-1;x++){const a=lo+lignes[y]*s+colonnes[x],b=lo+lignes[y]*s+colonnes[x+1],c=lo+lignes[y+1]*s+colonnes[x],d=lo+lignes[y+1]*s+colonnes[x+1]
   if(!(p0&&!y))sens>0?out(a,b,c):out(a,c,b);if(!(p1&&y===lignes.length-2))sens>0?out(b,d,c):out(b,c,d)}
 }
 O.outils={pieces,poser14,lire:(q,k)=>{P=q;K9=k||null},lignes,colonnes,ecarts} // pour les essais
 // ---- Bâtir un tas --------------------------------------------------------------------------------------
 // Direction d'une face : huit côtés, puis le ciel et la terre.
 const cote14=(x,y,z)=>y>.8?9:y<-.8?8:floor((atan2(x,z)/tau+1.0625)*8)&7
 function* batir(L){
  const de=performance.now();let V9=0;for(const m of L){m.v0=V9;V9+=m.o.geometry.attributes.position.count}
  const tab=ROLES.map(([k,w])=>new Float32Array(V9*w)),[Pp,N,Cc,,F]=tab;P=Pp;K9=Cc;const nm=new T.Matrix3(),v=V()
  for(const m of L){const A=m.o.geometry.attributes,n=A.position.count;ROLES.forEach(([k,w],i)=>tab[i].set(A[k].array.subarray(0,n*w),m.v0*w))
   const e=m.M.elements,droit=abs(e[0]-1)+abs(e[5]-1)+abs(e[10]-1)+abs(e[12])+abs(e[13])+abs(e[14])<1e-7;m.droit=droit
   if(!droit){nm.setFromMatrix4(m.M);for(let i=m.v0*3;i<(m.v0+n)*3;i+=3){v.fromArray(Pp,i).applyMatrix4(m.M).toArray(Pp,i);v.fromArray(N,i).applyMatrix3(nm).toArray(N,i)}}
   yield}
  // Chaque pièce va dans son carré, avec celles de sa famille.
  const cases=new Map(),familles=new Map(),sortes=[],sorte=m=>{const r=!!m.o.receiveShadow;let i=sortes.findIndex(s=>s.mat===m.mat&&s.recoit===r);if(i<0)i=sortes.push({mat:m.mat,recoit:r,feuille:!!m.feuille})-1;return i}
  for(const m of L){P=Pp;K9=Cc;const I0=Uint32Array.from(m.o.geometry.index.array);for(let k=0;k<I0.length;k++)I0[k]+=m.v0;const [I,L9]=pieces(I0,m.v0,m.v0+m.o.geometry.attributes.position.count)
   let f=familles.get(m.fam);if(!f)familles.set(m.fam,f={nom:m.fam,rang:familles.size,mat:sorte(m),L:[],ombre:m.racine.castShadow,seul:m.propre?1:0,vu:false,la:true});f.L.push(m)
   for(const q of L9){const lo=q[2],hi=q[3];let x=0,z=0,n=0;for(let i=lo;i<=hi;i+=max(1,(hi-lo)>>2)){x+=P[i*3];z+=P[i*3+2];n++}x/=n;z/=n
    const g=abs(x)>62||z<8||z>112?40:PAS,k=f.rang+'|'+g+'|'+floor(x/g)+'|'+floor(z/g);let c=cases.get(k);if(!c)cases.set(k,c={f,L:[]});c.L.push([I,q])}
   yield}
  // Les listes : par carré, par finesse, par direction. Les carrés d'une même matière se suivent.
  const C=[...cases.values()].sort((p,q)=>p.f.mat-q.f.mat||p.f.seul-q.f.seul),n=C.length,boites=new Float32Array(n*6),plages=new Int32Array(n*NF*NB*2),cones=new Float32Array(n*NF*NB*4),fam=new Uint16Array(n),sortie=new Liste(1<<21),bacs=Array.from({length:NB},()=>new Liste(3072)),nor=[]
  for(let i=0;i<n;i++){const c=C[i];fam[i]=c.f.rang;let x0=1e9,y0=1e9,z0=1e9,x1=-1e9,y1=-1e9,z1=-1e9
   for(const [,q] of c.L)for(let v=q[2];v<=q[3];v++){const x=Pp[v*3],y=Pp[v*3+1],z=Pp[v*3+2];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}
   boites.set([x0-.03,y0-.03,z0-.03,x1+.03,y1+.03,z1+.03],i*6);if(i%24===23)yield}
  let entier=0
  for(let f=0;f<NF;f++){for(let i=0;i<n;i++){const c=C[i];P=Pp;K9=Cc;if(!f&&!sortes[c.f.mat].mat&&!c.f.seul)entier=-1;else if(entier<0)entier=sortie.n;for(const b of bacs)b.n=0;for(let b=0;b<NB;b++)nor[b]=[0,0,0]
    const plat=sortes[c.f.mat].feuille // des feuilles : deux faces, et tournées vers l'œil par la matière ; ni direction, ni finesse
    if(plat&&f){for(let b=0;b<NB*2;b++)plages[(i*NF+f)*NB*2+b]=plages[i*NF*NB*2+b];cones.fill(2,(i*NF+f)*NB*4,(i*NF+f+1)*NB*4);continue}
    const out=(a,b,d)=>{if(plat){bacs[0].tri(a,b,d);return}const ux=P[b*3]-P[a*3],uy=P[b*3+1]-P[a*3+1],uz=P[b*3+2]-P[a*3+2],vx=P[d*3]-P[a*3],vy=P[d*3+1]-P[a*3+1],vz=P[d*3+2]-P[a*3+2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=sqrt(nx*nx+ny*ny+nz*nz);if(l<1e-9)return;nx/=l;ny/=l;nz/=l;const k=cote14(nx,ny,nz);bacs[k].tri(a,b,d);const s=nor[k];s[0]+=nx;s[1]+=ny;s[2]+=nz}
    for(const [I,q] of c.L)poser14(I,q,ecarts[f],F,out)
    for(let b=0;b<NB;b++){const B=bacs[b],o=(i*NF+f)*NB+b,l=hypot(...nor[b])||1,ax=nor[b][0]/l,ay=nor[b][1]/l,az=nor[b][2]/l;let m=1;if(plat)m=-1;else for(let k=0;k<B.n;k+=3){const a=B.a[k],p=B.a[k+1],d=B.a[k+2],ux=P[p*3]-P[a*3],uy=P[p*3+1]-P[a*3+1],uz=P[p*3+2]-P[a*3+2],vx=P[d*3]-P[a*3],vy=P[d*3+1]-P[a*3+1],vz=P[d*3+2]-P[a*3+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,w=(nx*ax+ny*ay+nz*az)/(sqrt(nx*nx+ny*ny+nz*nz)||1);if(w<m)m=w}
     cones.set([ax,ay,az,m<=0?2:sqrt(1-m*m)],o*4);plages[o*2]=sortie.n;plages[o*2+1]=B.n;for(let k=0;k<B.n;k+=3)sortie.tri(B.a[k],B.a[k+1],B.a[k+2])}
    if(i%4===3)yield}
   if(entier<0)entier=sortie.n}
  // La forme commune, et un maillage par matière.
  const index=new T.BufferAttribute(sortie.a.slice(0,sortie.n),1),attr=ROLES.map(([k,w],i)=>new T.BufferAttribute(tab[i],w)),lot={L,C:n,sortes,boites,plages,cones,fam,familles:[...familles.values()],debut:[],mailles:[],triangles:sortie.n/3,sommets:V9,masque:new Uint16Array(n),vuDe:new Float32Array(n*3).fill(1e9),fin:new Uint8Array(n),attr,index,cartes:[],livre:false,ombres:[],entier:null,ms:0}
  const maille=(mat,i,L9)=>{const g=new T.BufferGeometry();ROLES.forEach(([k],r)=>g.setAttribute(k,attr[r]));g.setIndex(index);g.boundingSphere=new T.Sphere(V(0,0,67),400);g.boundingBox=new T.Box3(V(-400,-50,-400),V(400,90,400));g.drawRange.count=0
   const m=new T.Mesh(g,mat||stoneWork);m.name='tas14';m.castShadow=true;m.receiveShadow=sortes[i].recoit;m.frustumCulled=false;m.matrixAutoUpdate=m.matrixWorldAutoUpdate=false;m.matrixWorld=town.matrixWorld;m.layers.enableAll();if(sortes[i].feuille)m.customDepthMaterial=futaie.ombre
   const T9={m,lot,mat:sortes[i].feuille,de:C.findIndex(c=>c.f.mat===i),a:n-[...C].reverse().findIndex(c=>c.f.mat===i),n:0,debuts:new Int32Array(1024),comptes:new Int32Array(1024)};m.userData.tas14=T9;L9.push(T9);return m}
  sortes.forEach(({mat},i)=>{maille(mat,i,lot.mailles);maille(mat,i,lot.ombres)}) // l'ombre a les siennes : elle se choisit pendant que l'image attend
  // Les murs communs, au plus fin, d'un seul trait : pour qui regarde la ville de dessus (lumiere.js, neige.js). Il se tient parmi les enfants de la ville, jamais montré, sous le nom d'un quartier que personne n'allume ; ce qui a sa propre ligne (la fête, les marchandises) s'y compte à part, comme avant.
  {const g=new T.BufferGeometry();g.setAttribute('position',attr[0]);g.setAttribute('normal',attr[1]);g.setIndex(index);g.setDrawRange(0,entier);g.boundingSphere=new T.Sphere(V(0,0,67),400);g.boundingBox=new T.Box3(V(-400,-50,-400),V(400,90,400));const m=lot.entier=new T.Mesh(g,stoneWork);m.receiveShadow=true;m.visible=false;m.layers.muet=true;Object.assign(m.userData,{q:'bourg14',scenery:true})}
  lot.ms=performance.now()-de;return lot}
 // ---- Livrer --------------------------------------------------------------------------------------------
 // Un tas pèse près de cent mégaoctets. Envoyé d'un trait à la première image qui le montre, il figeait tout, juste sous l'arche de l'arène, puis encore à la première ombre.
 // Il part donc par morceaux, un par image, et ne sert qu'une fois arrivé en entier. Les mémoires de la carte sont les nôtres : three.js les lit sans rien renvoyer.
 // Une mémoire d'indices garde pour toujours ce nom-là : on la présente une fois sous ce titre, on remet celle qui y était, puis tout passe par le guichet des copies.
 O.morceau=1<<20 // octets par image ; le double quand la porte est encore close, le quadruple sous le voile : là, rien ne bouge ; la moitié pendant un duel
 function* livrer(lot){
  if(typeof gl.isContextLost!=='function'||typeof gl.bufferSubData!=='function')return // sans vraie carte graphique (les essais), rien à livrer : three.js lit nos tableaux
  const sources=[...lot.attr,lot.index]
  for(const [i,q] of sources.entries()){
   const A9=q.array;let B=null
   for(let k=0;k<A9.length;){
    if(gl.isContextLost()){B=null;k=0;yield 'attend';continue} // la carte a tout perdu en route : on recommence ce tableau à son retour
    if(!B){B=gl.createBuffer();if(q===lot.index){const v=gl.getParameter(gl.ELEMENT_ARRAY_BUFFER_BINDING);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,B);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,v)}
     gl.bindBuffer(gl.COPY_WRITE_BUFFER,B);gl.bufferData(gl.COPY_WRITE_BUFFER,A9.byteLength,gl.STATIC_DRAW)}
    const n=min((O.morceau>>2)*(veiled?4:A14.porte22?2:roam.active||paused?1:.5),A9.length-k);gl.bindBuffer(gl.COPY_WRITE_BUFFER,B);gl.bufferSubData(gl.COPY_WRITE_BUFFER,k*4,A9,k,n);gl.bindBuffer(gl.COPY_WRITE_BUFFER,null);k+=n;yield 'attend'}
   const c=lot.cartes[i];if(c){c.buffer=B;c.needsUpdate=true}else lot.cartes[i]=new T.GLBufferAttribute(B,q===lot.index?gl.UNSIGNED_INT:gl.FLOAT,q.itemSize,4,q.count)}
  if(lot.livre)return;lot.livre=true
  const poser=g=>{ROLES.forEach(([k],i)=>{if(g.attributes[k])g.setAttribute(k,lot.cartes[i])});g.setIndex(lot.cartes[sources.length-1])};for(const T9 of [...lot.mailles,...lot.ombres])poser(T9.m.geometry);if(lot.entier)poser(lot.entier.geometry)}
 // La carte graphique rendue après une perte (relance.js) : ses mémoires sont vides, tout repart, d'un coup et sous le voile.
 R.domElement.addEventListener?.('webglcontextrestored',()=>{for(const lot of O.lots)for(const _ of livrer(lot));})
 // ---- Choisir, à chaque image ---------------------------------------------------------------------------
 const plans=new Float32Array(24),fr=new T.Frustum(),M4=new T.Matrix4(),ordre=new Int32Array(4096),dist=new Float32Array(4096),godets=new Int32Array(130),visibles=new Int32Array(4096)
 // Une famille se voit dès qu'un de ses morceaux se voit.
 const familleVue=(f,calques)=>{for(const m of f.L){const r=m.racine;if(r.visible&&(r.parent===town||r.parent===pays&&pays.visible&&land.visible)&&(r.layers.mask&calques)!==0&&(m.o===r||m.o.visible))return true}return false}
 const portails=[{x0:-2.9,x1:2.9,y1:4.5,z:49.9}] // l'arche de la maison-pont, vue de la rue
 const portes14=new Float32Array(12);let parArche=false
 function choisir(lot,c,mult){
  const {boites,plages,cones,fam,familles,masque,vuDe,fin}=lot,calques=c.layers.mask;for(const f of familles)f.vu=familleVue(f,calques)
  M4.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse).multiply(town.matrixWorld);fr.setFromProjectionMatrix(M4);for(let i=0;i<6;i++){const p=fr.planes[i];plans[i*4]=p.normal.x;plans[i*4+1]=p.normal.y;plans[i*4+2]=p.normal.z;plans[i*4+3]=p.constant}
  const q9=toTown(c.position.x,c.position.z),cx=q9.x,cy=c.position.y,cz=q9.z,guet=c===camera&&peep.on
  // Par l'arche : quatre plans qui partent de l'œil et passent par ses bords. Au-delà du pont, ce qui est dehors ne paraît pas.
  parArche=c===camera&&abs(cx-mid(clamp(cz,35.5,49.5)))<3&&cz>34&&cz<46.4&&cy<4.2
  if(parArche){const A=portails[0],dz=A.z-cz,P4=[[dz,0,-(A.x0-cx)],[-dz,0,A.x1-cx],[0,-dz,A.y1-cy]];P4.forEach(([x,y,z],i)=>portes14.set([x,y,z,-(x*cx+y*cy+z*cz)],i*4))}
  const s1=seuils[1]*mult,s2=seuils[2]*mult,s3=seuils[3]*mult,s4=seuils[4]*mult,haut9=[0,s1,s2,s3,s4]
  for(const T9 of lot.mailles){
   let nv=0;godets.fill(0)
   suite:for(let i=T9.de;i<T9.a;i++){
    if(!familles[fam[i]].vu)continue
    const b=i*6,x0=boites[b],y0=boites[b+1],z0=boites[b+2],x1=boites[b+3],y1=boites[b+4],z1=boites[b+5]
    for(let p=0;p<20;p+=4){const X=plans[p],Y=plans[p+1],Z=plans[p+2];if(X*(X>0?x1:x0)+Y*(Y>0?y1:y0)+Z*(Z>0?z1:z0)+plans[p+3]<0)continue suite}
    if(guet)for(const g of gates)if(derriere(g,cx,cy,cz,x0,x1,y1,z0,z1))continue suite // au-delà d'une porte de la place (quais.js)
    if(parArche&&z0>50.3)for(let p=0;p<12;p+=4){const X=portes14[p],Y=portes14[p+1],Z=portes14[p+2];if(X*(X>0?x1:x0)+Y*(Y>0?y1:y0)+Z*(Z>0?z1:z0)+portes14[p+3]<0)continue suite}
    const dx=cx<x0?x0-cx:cx>x1?cx-x1:0,dy=cy<y0?y0-cy:cy>y1?cy-y1:0,dz=cz<z0?z0-cz:cz>z1?cz-z1:0,d=sqrt(dx*dx+dy*dy+dz*dz);dist[nv]=d;visibles[nv++]=i;godets[min(127,d*1.6|0)+1]++}
   // Du plus proche au plus lointain.
   for(let k=1;k<129;k++)godets[k]+=godets[k-1];for(let k=0;k<nv;k++)ordre[godets[min(127,dist[k]*1.6|0)]++]=k
   let n=0,bout=-1,total=0,D=T9.debuts,K=T9.comptes
   for(let k=0;k<nv;k++){
    const i=visibles[ordre[k]],d=dist[ordre[k]];let f=d<s1?0:d<s2?1:d<s3?2:d<s4?3:4;const la=fin[i];if(la!==f&&abs(la-f)===1&&abs(d-haut9[max(f,la)])<.35)f=la;fin[i]=f // au ras d'un seuil, on garde la finesse que l'on avait
    const base=(i*NF+f)*NB;let m=masque[i]
    if(T9.mat)m=1023
    else{const v=i*3;if(abs(cx-vuDe[v])+abs(cy-vuDe[v+1])+abs(cz-vuDe[v+2])>.8||m>>12!==f){vuDe[v]=cx;vuDe[v+1]=cy;vuDe[v+2]=cz;m=f<<12
      const b=i*6;for(let s=0;s<NB;s++){const o=base+s;if(!plages[o*2+1])continue;const e=o*4,ax=cones[e],ay=cones[e+1],az=cones[e+2],sa=cones[e+3];let vu=sa>1;for(let p=0;p<8&&!vu;p++){const x=cx-boites[b+(p&1?3:0)],y=cy-boites[b+(p&2?4:1)],z=cz-boites[b+(p&4?5:2)];if(ax*x+ay*y+az*z>-sa*sqrt(x*x+y*y+z*z)-1)vu=true}if(vu)m|=1<<s}masque[i]=m}}
    for(let s=0;s<NB;s++){const o=(base+s)*2,q=plages[o+1];if(!q||!(m&1<<s)&&(q>240||bout!==plages[o]||!(m>>s+1&1)))continue;const a=plages[o];total+=q;if(a===bout)K[n-1]+=q;else{if(n>=D.length)break;D[n]=a;K[n++]=q}bout=a+q}}
   ranger(T9,n,total)}
 }
 const ranger=(T9,n,total)=>{for(let k=0;k<n;k++)T9.debuts[k]*=4;T9.n=n;const D=T9.m.geometry.drawRange;D.start=0;D.count=total}
 // Pour un carreau d'ombre (ombreville.js) : tout ce qui le touche, entier, vu ou non.
 O.pourOmbre=(X,Y,u0,u1,v0,v1)=>{const L9=[];if(!O.pret)return L9;const gx=X.x*gC-X.z*gS,gz=X.x*gS+X.z*gC,hx=Y.x*gC-Y.z*gS,hz=Y.x*gS+Y.z*gC
  for(const lot of O.lots){const {boites,plages,fam,familles}=lot;for(const T9 of lot.ombres){let n=0,bout=-1,total=0;const D=T9.debuts,K=T9.comptes
   for(let i=T9.de;i<T9.a;i++){const F9=familles[fam[i]];if(!F9.ombre||!F9.la)continue;const b=i*6,x=(boites[b]+boites[b+3])/2,y=(boites[b+1]+boites[b+4])/2,z=(boites[b+2]+boites[b+5])/2,X9=boites[b+3]-x,Y9=boites[b+4]-y,Z9=boites[b+5]-z
    const u=x*gx+y*X.y+z*gz,U=X9*abs(gx)+Y9*abs(X.y)+Z9*abs(gz);if(u+U<u0||u-U>u1)continue;const v=x*hx+y*Y.y+z*hz,W=X9*abs(hx)+Y9*abs(Y.y)+Z9*abs(hz);if(v+W<v0||v-W>v1)continue
    const o=i*NF*NB*2,a=plages[o];let q=0;for(let s=0;s<NB;s++)q+=plages[o+s*2+1];if(!q)continue;total+=q;if(a===bout)K[n-1]+=q;else{if(n>=D.length)break;D[n]=a;K[n++]=q}bout=a+q}
   ranger(T9,n,total);if(n)L9.push(T9.m)}}
  return L9}
 // ---- L'ordre à la carte --------------------------------------------------------------------------------
 const direct=R.renderBufferDirect
 R.renderBufferDirect=function(c,s,g,m,o,gr){
  const T9=o.userData.tas14;if(!T9){direct.call(R,c,s,g,m,o,gr);return}
  const D=g.drawRange,n=D.count;D.count=0;direct.call(R,c,s,g,m,o,gr);D.count=n;if(!T9.n)return // three.js prépare la matière et les sommets ; les plages viennent d'ici
  if(plusieurs)plusieurs.multiDrawElementsWEBGL(gl.TRIANGLES,T9.comptes,0,gl.UNSIGNED_INT,T9.debuts,0,T9.n);else for(let k=0;k<T9.n;k++)gl.drawElements(gl.TRIANGLES,T9.comptes[k],gl.UNSIGNED_INT,T9.debuts[k])
  R.info.render.triangles+=n/3}
 O.choisir=choisir // la scène à plat (aplat.js) s'en sert
 const A14=aisance
 // ---- Quand ? -------------------------------------------------------------------------------------------
 // Dès que la ville est debout, au menu ou sous le voile ; ce qui arrive plus tard (la fête, une maison qui grandit) forme un second tas.
 let enCours=false
 function* travail(){enCours=true;try{const L=recueillir();if(!L.length)return;const lot=yield* batir(L);yield* livrer(lot)
   // Les morceaux d'origine lisent désormais leurs sommets dans le tas : une seule copie en mémoire, et plus rien d'eux sur la carte graphique.
   for(const m of L){tenus.set(m.o,lot);if(m.garde)continue;if(!m.propre&&!m.feuille){communs.add(m.o);m.o.userData.sand=true}const g=m.o.geometry;g.dispose();if(m.droit)ROLES.forEach(([k,w],i)=>{const q=g.attributes[k];q.array=lot.attr[i].array.subarray(m.v0*w,(m.v0+q.count)*w)});m.o.layers.muet=true}
   town.add(lot.entier);lot.entier.updateMatrixWorld(true);O.lots.push(lot);O.pret=true;{const file=A14.file.filter(o=>!tenus.has(o)),L9=[];for(const T9 of [...lot.mailles,...lot.ombres]){A14.recense(T9.m);L9.push(...A14.file)}A14.file=[...L9,...file]}
   O.dits={lots:O.lots.length,triangles:O.lots.reduce((n,l)=>n+l.triangles,0),sommets:O.lots.reduce((n,l)=>n+l.sommets,0),carres:O.lots.reduce((n,l)=>n+l.C,0),ms:Math.round(lot.ms)};signal('tas',{lot})}finally{enCours=false}}
 O.refaire=()=>{if(!enCours&&builtTown)etaler(travail(),'tas')}
 const fetePrete=()=>typeof saisons12!=='object'||!saisons12.enFete()||typeof fete12!=='object'||!!fete12.posee
 // Une famille qui change de saison, ou s'en va, change d'ombre.
 const presente=f=>{const r=f.L[0].racine;return r.parent===town?saison(r)!=='sans12':r.visible}
 O.saisons=salir=>{for(const lot of O.lots)for(const f of lot.familles){const la=presente(f);if(la===f.la)continue;f.la=la;for(let i=0;i<lot.C;i++)if(lot.fam[i]===f.rang)salir(lot.boites,i*6)}}
 // Vrai tant qu'un premier tas doit encore venir : ce qui regarde toute la ville d'en haut (lumiere.js, neige.js) l'attend, au lieu de faire partir deux cents morceaux qu'il va remplacer.
 O.vient=()=>O.on&&builtTown&&!O.pret&&!gl.isContextLost?.()
 let guette=0;O.veiller=()=>{if(enCours||!O.on||!builtTown||!fetePrete())return;if(!O.pret||++guette%40===0&&recueillir().length>3)O.refaire()}
 listeners.push(nom=>{if(nom==='fete'||nom==='town')guette=39})
 if(typeof setTimeout==='function'){const tour=()=>{O.veiller();later(tour,500)};later(tour,1200)}
}
//@@ aplat.js
'use strict'
// La scène à plat. three.js parcourait trois mille objets par image, recalculait leur place, se demandait lesquels se voient et relisait les sommets de chacun.
// Ici, on ne recalcule que ce qui a bougé, et ce qui se voit va droit à la liste des dessins. three.js ne reçoit plus que les lampes, et ce dont la forme vient de changer.
// Le décor garde ses règles : chacun montre et cache ses objets comme avant, on lit leur état à chaque image. tas14.on=false rend l'ancien chemin ; plat14.direct=false garde la scène à plat mais repasse chaque dessin par three.js.
// poser : chaque squelette garde la façon de se poser de sa classe. Le corps sans armure (corpsnu.js) place d'abord ses os sur le buste et les membres ; sans cela il restait là où il était au dernier duel,
// et en ville le héros de l'histoire n'avait plus que sa tête.
const plat14={direct:true,notes:0,confies:0,poser:S=>Object.getPrototypeOf(S).update.call(S)}
if(tas14.choisir){
 const O=tas14,NT=10,M4=new T.Matrix4(),fr=new T.Frustum(),boule=new T.Sphere(),boule2=new T.Sphere(),rien=()=>{},trois=[],aucun=[]
 let image=0,calques=1,rang=0,epoque=0,moiX=0,moiZ=0,aLEcran=false
 R.domElement.addEventListener?.('webglcontextrestored',()=>{epoque++}) // la carte graphique rendue après une perte n'a plus aucun sommet : chaque forme repasse une fois par three.js
 // ---- Un objet du décor et tout ce qu'il porte ----------------------------------------------------------
 class Fiche{
  constructor(o){this.o=o;this.x=this.z=this.r=0;this.vu=-9;this.vif=0;this.calme=0;this.change=0;this.tour=rang++&7;this.refaire()}
  refaire(){const L=this.L=[];this.o.traverse(q=>L.push(q));this.n=L.length;this.E=L.map(q=>q.children.length);this.F=L.map(q=>q.children[q.children.length-1]);this.T=new Float64Array(L.length*NT).fill(NaN);this.boule=null;this.mailles=L.filter(q=>q.isMesh&&!q.isInstancedMesh);this.D=L.filter(q=>q.isMesh||q.isPoints||q.isLine||q.isSprite).map(o=>({o,p:null,im:null,iv:-1,iw:-1}));this.feux=L.filter(q=>q.isLight)
   this.marque=layered&&this.mailles.length>0&&this.D.length===this.mailles.length&&this.mailles.every(q=>q.parent===this.o&&series14.bonne(q))}
  // Vrai si quelque chose a bougé depuis la dernière fois. Un enfant remplacé par un autre, et le compte est le même : le dernier arrivé est au bout de la liste, c'est lui qui le dit (l'arme du présentoir restait l'ancienne).
  bouge(){const {L,T:A,E,F}=this;let oui=false;for(let i=0,k=0;i<L.length;i++,k+=NT){const o=L[i],p=o.position,q=o.quaternion,s=o.scale;if(o.children.length!==E[i]||E[i]&&o.children[E[i]-1]!==F[i]){this.refaire();this.bouge();return true}
    if(p.x!==A[k]||p.y!==A[k+1]||p.z!==A[k+2]||q._x!==A[k+3]||q._y!==A[k+4]||q._z!==A[k+5]||q._w!==A[k+6]||s.x!==A[k+7]||s.y!==A[k+8]||s.z!==A[k+9]||o.matrixWorldNeedsUpdate){oui=true;A[k]=p.x;A[k+1]=p.y;A[k+2]=p.z;A[k+3]=q._x;A[k+4]=q._y;A[k+5]=q._z;A[k+6]=q._w;A[k+7]=s.x;A[k+8]=s.y;A[k+9]=s.z}}
   return oui}
  // Sa place est-elle à jour ? Au loin, ce qui n'a pas bougé depuis longtemps n'est revu qu'une image sur huit, chacun son tour ; de près, à toutes : une porte part dès qu'on la pousse.
  mettre(){if(this.vu===image)return;if(this.vif>4&&!(image+this.n&31)&&!this.o.userData.vivant)this.boule=null // ce qu'il porte a pu s'éloigner : sa boule se refait de temps en temps
   const neuf=this.vu!==image-1;this.vu=image;if(!neuf&&this.calme>24&&(image+this.tour&7)&&!this.o.userData.vivant&&max(abs(this.x-moiX),abs(this.z-moiZ))-this.r>16)return
   if(this.bouge()||neuf){this.o.updateMatrixWorld(true);this.change=image;this.calme=0;this.vif=min(60,this.vif+2);boule2.copy(this.sphere()).applyMatrix4(this.o.matrixWorld);this.x=boule2.center.x;this.z=boule2.center.z;this.r=boule2.radius}else{this.calme++;if(this.vif)this.vif--}}
  // La boule qui le contient, dans son propre repère, un peu large : il peut remuer.
  sphere(){if(this.boule)return this.boule;if(this.o.userData.vivant)return this.boule=new T.Sphere(V(0,1.15,0),2.3) // un chevalier, bras tendus, l'arme au bout : sa cape et ses halos ne s'en éloignent pas
   const B=new T.Box3(),b=new T.Box3(),i=new T.Matrix4().copy(this.o.matrixWorld).invert(),m=new T.Matrix4();let large=false;for(const q of this.L){if(q.isPoints||q.isSprite||q.isInstancedMesh||q.isMesh&&!q.frustumCulled){large=true;break}if(!q.isMesh||!q.geometry?.attributes.position)continue;q.geometry.boundingSphere||q.geometry.computeBoundingSphere();q.geometry.boundingSphere.getBoundingBox(b);B.union(b.applyMatrix4(m.multiplyMatrices(i,q.matrixWorld)))}
   const S=B.isEmpty()?new T.Sphere(V(),large?1e6:0):B.getBoundingSphere(new T.Sphere());if(large)S.radius=1e6;else S.radius=S.radius*1.15+.4;return this.boule=S}
 }
 const fiches=new WeakMap(),fiche=o=>{let f=fiches.get(o);if(!f)fiches.set(o,f=new Fiche(o));return f}
 // Montré, et porté par des objets montrés, jusqu'à la racine.
 const montre=(o,r)=>{for(let p=o;;p=p.parent){if(!p||!p.visible)return false;if(p===r)return true}}
 // Pour l'ombre (ombreville.js) : ce qu'il porte.
 O.mailles=o=>fiche(o).D;O.montre=montre
 // ---- La liste des dessins ------------------------------------------------------------------------------
 const notes=[];let nn=0
 const noter=(o,g,m,go,z)=>{const q=notes[nn]||(notes[nn]={o:null,g:null,m:null,go:0,z:0});nn++;q.o=o;q.g=g;q.m=m;q.go=go;q.z=z}
 // three.js s'arrête ici pendant qu'il range ce qui se voit : c'est le moment de lui tendre notre liste.
 const crochet=new T.LOD();crochet.matrixAutoUpdate=crochet.matrixWorldAutoUpdate=false;crochet.layers.enableAll();crochet.name='plat14'
 // Quelle liste ? D'ordinaire la première. Mais une seule erreur au milieu d'un dessin (un portrait, un reflet) laisse à three.js une marche de trop, pour toujours : il range alors dans la suivante, et tout ce qu'on
 // lui tendait partait dans une liste que personne ne dessine. La ville était vide : il ne restait que les pigeons, les ronds au sol et la cape. On garde donc celle qu'il vient vraiment d'ouvrir.
 let casier=null,ouverte=null;const guetter=()=>{const C=R.renderLists;if(C===casier||typeof C?.get!=='function')return;casier=C;const g=C.get;C.get=(s,n)=>ouverte=g.call(C,s,n)}
 crochet.update=()=>{const L=ouverte||R.renderLists.get(world,0);for(let i=0;i<nn;i++){const q=notes[i];L.push(q.o,q.g,q.m,q.go,q.z,null)}}
 // Un objet sans sa suite, pour three.js : il ne redescend pas dans ses enfants, qui ont leur propre ligne. On l'a déjà vu dans l'image : il n'a pas à le revérifier.
 const seul=(d,g)=>{const o=d.o,p=d.p||(d.p=coquille14(o));p.geometry=g;p.material=o.material;p.renderOrder=o.renderOrder;p.receiveShadow=o.receiveShadow;p.frustumCulled=o.isSprite&&o.frustumCulled;p.onBeforeRender=o.onBeforeRender;p.onAfterRender=o.onAfterRender;if(o.isSkinnedMesh)p.boundingSphere=g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere)
  if(o.isInstancedMesh){p.count=o.count;p.instanceMatrix=o.instanceMatrix;p.instanceColor=o.instanceColor;p.boundingSphere=o.boundingSphere}return p}
 // Une forme dont les sommets sont tels que la carte graphique les a : rien à renvoyer. Sinon, three.js s'en charge cette fois-ci.
 const oubli=e=>{e.target.sus14=null}
 const relever=(g)=>{const s=g.sus14;if(!s)g.hasEventListener('dispose',oubli)||g.addEventListener('dispose',oubli);const K=Object.keys(g.attributes),A=K.map(k=>g.attributes[k]);g.sus14={e:epoque,K,A,V:A.map(a=>a.version??a.data?.version??0),bon:!K.some(k=>g.attributes[k].isInterleavedBufferAttribute)&&!Object.keys(g.morphAttributes).length}}
 const aJour=(d,g)=>{const s=g.sus14;if(!s||s.e!==epoque){relever(g);return false}if(!s.bon)return false
  const {K,A,V:W}=s,G=g.attributes;for(let i=0;i<A.length;i++)if(G[K[i]]!==A[i]||A[i].version!==W[i]){relever(g);return false}
  if(d.o.isInstancedMesh){const i=d.o.instanceMatrix,c=d.o.instanceColor,v=i.version,w=c?c.version:-1;if(d.im!==i||d.iv!==v||d.iw!==w){d.im=i;d.iv=v;d.iw=w;return false}}
  return true}
 const profondeur=(o,g)=>{const c=(o.isSkinnedMesh?null:o.boundingSphere)||g.boundingSphere||(g.computeBoundingSphere(),g.boundingSphere),{x:X,y:Y,z:Z}=c.center,e=o.matrixWorld.elements,m=M4.elements,x=e[0]*X+e[4]*Y+e[8]*Z+e[12],y=e[1]*X+e[5]*Y+e[9]*Z+e[13],z=e[2]*X+e[6]*Y+e[10]*Z+e[14];return (m[2]*x+m[6]*y+m[10]*z+m[14])/(m[3]*x+m[7]*y+m[11]*z+m[15])}
 // Une image se compte quand elle va à l'écran. Le peintre, lui, ne dessine que dans sa toile : il annonce chaque image neuve, sinon rien de ce qui bouge n'y changerait plus de place.
 plat14.neuve=()=>{image++}
 // Les os : une fois par image, et seulement si le corps a bougé. L'ombre se sert des mêmes.
 const majOs=function(){if(O.plate&&this.sur14===image)return;plat14.poser(this);this.sur14=image}
 const squelette=(S,f)=>{if(S.update!==majOs){S.update=majOs;S.pose14=-1}if(S.pose14!==f.change||S.fiche14!==f){plat14.poser(S);S.pose14=f.change;S.fiche14=f}S.sur14=image}
 // Sa boule est-elle tout entière dans l'image ? Alors rien de ce qu'il porte n'est à vérifier.
 const entier=()=>{const P=fr.planes;for(let i=0;i<6;i++)if(P[i].distanceToPoint(boule.center)<boule.radius)return false;return true}
 // Tout ce que porte un objet, ligne par ligne. « petit » : il est tout entier dans l'image.
 const verser=(f,petit)=>{
  const D=f.D,r=f.o
  for(let i=0;i<f.feux.length;i++)if(montre(f.feux[i],r))trois.push(f.feux[i])
  if(f.marque){for(let i=0;i<D.length;i++)if(D[i].o.visible&&!series14.recevoir(D[i].o))ligne(f,D[i],r,petit);return} // une marque au sol part avec ses pareilles (auloin.js)
  for(let i=0;i<D.length;i++)ligne(f,D[i],r,petit)}
 // Toi, jamais allégé à l'image : on te regarde de près. Ton ombre, si.
 const forme=(o,r)=>{if(!o.isMesh)return o.geometry;if(r!==a.root)return fins14.prendre(o);fins14.pour(o.geometry);return o.geometry}
 const ligne=(f,d,r,petit)=>{const o=d.o
  if((o.layers.mask&calques)===0||!montre(o,r))return
  const m=o.material,os=o.isSkinnedMesh;if(!petit&&!os&&o.frustumCulled&&!(o.isSprite||fr.intersectsObject(o)))return
  if(os)squelette(o.skeleton,f)
  if(o.isSprite||Array.isArray(m)||!plat14.direct){plat14.confies++;trois.push(seul(d,forme(o,r)));return}
  if(!m.visible)return
  if(aLEcran&&m.transparent&&programmes14.nul?.(m)){programmes14.eteints++;return} // une lueur éteinte, en plein jour
  const g=forme(o,r);if(o.isInstancedMesh&&o.boundingSphere===null)o.computeBoundingSphere()
  if(!aJour(d,g)){plat14.confies++;trois.push(seul(d,g));return}
  let go=0;for(let p=o;;p=p.parent){if(p.isGroup){go=p.renderOrder;break}if(p===r)break}
  plat14.notes++;noter(o,g,m,go,m.transparent?profondeur(o,g):0)}
 // Depuis sa dernière pose, de combien s'est-il éloigné ? Sa boule le suit d'autant (elle n'est pas toujours autour de son origine : un mur, une enseigne ont la leur au milieu de la ville).
 const suivre=(o,enVille)=>{const w=o.matrixWorld.elements,q=o.matrixAutoUpdate?null:o.matrix.elements,x=q?q[12]:o.position.x,z=q?q[14]:o.position.z,la=enVille?toWorld(x,z):null;boule.center.x+=(la?la.x:x)-w[12];boule.center.z+=(la?la.z:z)-w[14]}
 // ---- Une image -----------------------------------------------------------------------------------------
 const aPlat=c=>{
  const L=trois,principal=aLEcran=c===camera&&!R.getRenderTarget(),X=moiX=a.x,Z=moiZ=a.z;L.length=0;nn=0;plat14.notes=plat14.confies=0;calques=c.layers.mask;if(principal)image++
  M4.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);fr.setFromProjectionMatrix(M4);fins14.regler?.();series14.commencer()
  const E=O.enfants
  for(let i=0;i<E.length;i++){const o=E[i]
   if(o===land)continue
   if(o===b.root&&!b.enVille){const l=b.accents.lamp;if(o.visible){l.updateWorldMatrix(true,false);L.push(l)}continue} // le rival attend sous terre : il ne prête que sa lampe
   if(o.isLight){o.updateMatrixWorld();L.push(o);continue}
   if(!o.visible)continue;const f=fiche(o)
   if(o.isGroup&&o!==a.root&&f.vu>=0&&(image+f.n&31)){boule.copy(f.sphere()).applyMatrix4(o.matrixWorld);suivre(o,false);boule.radius+=1.2;const vu=fr.intersectsSphere(boule);if(!vu&&(!principal||hypot(o.position.x-X,o.position.z-Z)>17))continue;f.mettre();if(vu)verser(f,entier())} // un visiteur hors de l'image : ni place, ni dessin
   else{f.mettre();verser(f,o===a.root)}}
  if(land.visible){
   for(const o of land.children){if(o===town||!o.visible)continue;if(o===pays){for(const c of o.children)if(c.visible&&!O.tient(c)){const f=fiche(c);f.mettre();verser(f,false)}continue}const f=fiche(o);f.mettre();verser(f,false)}
   if(town.visible){const K=town.children
    for(let i=0;i<K.length;i++){const o=K[i];if(!o.visible)continue
     if(O.tient(o)){const R9=O.reste(o);if(R9)for(const c of R9)if(c.visible){const f=fiche(c);boule.copy(f.sphere()).applyMatrix4(c.matrixWorld);if(fr.intersectsSphere(boule)){f.mettre();verser(f,false)}}continue}
     const f=fiche(o);if(o.isGroup&&f.vu>=0&&(image+f.n&31)){ // hors de l'image et loin de nous : ni place, ni dessin
      boule.copy(f.sphere()).applyMatrix4(o.matrixWorld);if(f.vif>4){suivre(o,true);boule.radius+=.6}
      const pres=abs(boule.center.x-X)-boule.radius<17&&abs(boule.center.z-Z)-boule.radius<17,vu=fr.intersectsSphere(boule);if(!pres&&!vu)continue;f.mettre();if(vu)verser(f,entier())}
     else{f.mettre();verser(f,false)}}
    for(const lot of O.lots){O.choisir(lot,c,O.finesse);for(const T9 of lot.mailles)if(T9.n){const m=T9.m;if(plat14.direct&&aJour(T9.d14||(T9.d14={o:m}),m.geometry))noter(m,m.geometry,m.material,0,0);else L.push(m)}}}}
  series14.finir(L);L.push(crochet);return L}
 // Les opaques, programme par programme : la carte graphique cache d'elle-même ce qui est derrière, et le processeur n'a rien à rebrancher.
 const parProgramme=(p,q)=>p.groupOrder-q.groupOrder||p.renderOrder-q.renderOrder||(p.material.prog14|0)-(q.material.prog14|0)||p.material.id-q.material.id||p.z-q.z||p.id-q.id
 O.finesse=1
 // Le veilleur : si, trois images de suite, bien moins de dessins arrivent à la carte graphique que nous n'en avons tendu, c'est qu'ils se perdent. On rend tout à three.js, et le relevé le dira.
 let perdues=0;const veiller=()=>{if(nn<24||!plat14.direct||R.getContext().isContextLost())return;if(R.info.render.calls>=nn*.6){perdues=0;return}if(++perdues<3)return;plat14.direct=false;plat14.panne=nn+' tendus, '+R.info.render.calls+' dessinés';noterFaute15('scène à plat',plat14.panne)}
 const rendre=R.render
 R.render=function(s,c){
  if(s!==world||!O.on||!O.pret||!roam.active||roomNow||!town.visible||O.plate)return rendre.call(R,s,c) // dans une salle, three.js fait tout : ce qui est derrière nous y fait de l'ombre aussi ; et pour un portrait, où la ville se cache, il n'y a presque rien à dessiner
  if(aisance.voile&&c===camera&&!R.getRenderTarget()&&(aisance.file.length||aisance.reste()))return rendre.call(R,s,c) // sous le voile, rien ne se dessine encore
  if(c.parent===null)c.updateMatrixWorld()
  guetter();O.finesse=clamp(R.domElement.height/1536*.4557/Math.tan((c.fov||49)*PI/360),.45,1.25)*(c===camera?1:.5)
  const auto=world.matrixWorldAutoUpdate,av=world.onBeforeRender,ap=world.onAfterRender;O.enfants=world.children;O.plate=rail14.ville=true
  try{world.children=aPlat(c);world.matrixWorldAutoUpdate=false;world.onBeforeRender=world.onAfterRender=rien;R.setOpaqueSort(parProgramme);const r=rendre.call(R,s,c);if(aLEcran)veiller();return r}
  finally{R.setOpaqueSort(null);world.children=O.enfants;world.matrixWorldAutoUpdate=auto;world.onBeforeRender=av;world.onAfterRender=ap;O.plate=rail14.ville=false}}
}
//@@ ombreville.js
'use strict'
// L'ombre de la ville. Une maison, un arbre, un étal ne bougent pas : leur ombre se dessine une fois et se garde, par carreaux de dix mètres posés sur le pavé, vus du soleil.
// À chaque image, on pose d'un seul dessin les carreaux qui entourent le chevalier, puis l'on n'ajoute que ce qui vit : lui, les passants, les bêtes, une porte qui tourne.
//  · Les points d'un carreau tombent juste sur ceux de la carte : l'ombre est la même qu'avant, et elle ne frémit plus quand on marche.
//  · Un carreau se prépare avant qu'on y arrive, un seul par image. Ce qui change (la fête, une porte, une maison qui grandit) ne refait que les carreaux touchés.
//  · Le soleil tourne : une nouvelle série se prépare à côté, et l'on passe à elle quand elle est entière.
// La carte de la ville a mille vingt-quatre points de côté, la finesse même du duel : celle du duel, quatre fois plus lourde, est rendue tant que l'on se promène.
// Le duel et les salles gardent leur carte d'ombres ordinaire.
const ombres14={on:true,refaits:0,fixes:[],vifs:[],recenser:()=>{},oublier:()=>{}}
if(!R.software&&layered&&shadowSun&&R.shadowMap?.render){
 const O=ombres14,S=R.shadowMap,gl=R.getContext(),N=512,LX=4,LY=6,sol=shadowSun,rendre=S.render,haut=V(0,1,0),M=new T.Matrix4(),v9=V(),tous=new T.Layers();tous.enableAll()
 let D=1024,pas=0,serie=null,neuve=null,rangS=0,atlas=null,places=[],tient=false,image=9
 // ---- L'atelier : un carreau se dessine à part, puis se range dans la grande image -----------------------
 const oeilT=new T.OrthographicCamera(-1,1,1,-1,.5,62),lampe=new T.DirectionalLight(),abri=lampe.shadow,partout={intersectsObject:()=>true};lampe.name='ombre14';abri.camera=oeilT;abri.mapSize.set(N,N);abri.updateMatrices=()=>{};abri.getFrustum=()=>partout
 const rienVu={layers:tous},scene=o=>({visible:true,layers:tous,children:o})
 const u={atlas:{value:null},coin:{value:new T.Vector2()},base:{value:new T.Vector2()},cases:{value:Array.from({length:9},()=>new T.Vector4(0,0,0,0))},ech:{value:1}}
 // La pose : un seul grand dessin, qui recopie couleur et profondeur au point près. Au-delà des carreaux prêts, rien ne fait d'ombre.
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
 if(ombre14.on)pose.customDepthMaterial.defines={SEULE_PROFONDEUR:1} // les matières ne lisent plus que la profondeur (render.js)
 // ---- Ce qui tient en place, et ce qui vit --------------------------------------------------------------
 // Un quartier que l'on n'a pas sous les yeux garde son ombre ; ce qui n'est pas de saison n'en a pas.
 const quartiers=new Set();for(const k in sight)for(const q of String(sight[k]).split(' '))quartiers.add(q);for(const q of ['nord','sud','sente','front','quai','hauts','faubourg','bourg','mer','arene','rue','coeur','est','ouest'])quartiers.add(q)
 const connus=new WeakMap(),recus=new WeakSet()
 const inerte=o=>o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&!!o.geometry?.attributes.position&&!o.geometry.attributes.joint&&!Array.isArray(o.material)&&(!o.customDepthMaterial||o.customDepthMaterial===futaie.ombre)
 const demeureLa=r=>{ // se voit-il, lui et tout ce qui le porte ? Pour un quartier de la ville, sa saison compte, pas ce que l'on regarde.
  for(let o=r.o;o;o=o.parent){if(o===town||o===land)return true;if(o.parent===town){const q=o.userData.part||o.userData.q;if(q)return quartiers.has(q)}if(!o.visible)return false}return false}
 const inscrire=o=>{o.updateWorldMatrix(true,false);const r={o,p:null,g:o.geometry,la:false,mobile:false,calme:0,el:new Float32Array(16),bas:V(),dem:V(),n:-1,u0:0,u1:0,v0:0,v1:0};const p=r.p=coquille14(o);p.castShadow=true;p.frustumCulled=false;p.layers=tous;placer(r);connus.set(o,r);O.fixes.push(r);return r}
 const tenue=r=>{const p=r.p,o=r.o;p.geometry=o.geometry;p.material=o.material;if(o.customDepthMaterial!==p.customDepthMaterial)p.customDepthMaterial=o.customDepthMaterial;return p} // sa coquille, telle qu'il est maintenant
 // Sa boîte, dans son propre repère, puis son emprise vue du soleil.
 const placer=r=>{const g=r.g=r.o.geometry;g.boundingBox||g.computeBoundingBox();const B=g.boundingBox;B.getCenter(r.bas);B.getSize(r.dem).multiplyScalar(.5);r.el.set(r.o.matrixWorld.elements);r.n=-1}
 const emprise=(r,s)=>{if(r.n===s.n)return r;r.n=s.n;const e=r.el,{x,y,z}=r.bas,c=[e[0]*x+e[4]*y+e[8]*z+e[12],e[1]*x+e[5]*y+e[9]*z+e[13],e[2]*x+e[6]*y+e[10]*z+e[14]]
  const sur=A=>{const m=c[0]*A.x+c[1]*A.y+c[2]*A.z,d=abs(e[0]*A.x+e[1]*A.y+e[2]*A.z)*r.dem.x+abs(e[4]*A.x+e[5]*A.y+e[6]*A.z)*r.dem.y+abs(e[8]*A.x+e[9]*A.y+e[10]*A.z)*r.dem.z;return [m-d,m+d]};[r.u0,r.u1]=sur(s.X);[r.v0,r.v1]=sur(s.Y);return r}
 // Le recensement : les racines du décor, d'un trait à l'arrivée, puis quelques-unes par image pour voir ce qui a changé.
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
   if(!p){salir(r);connus.delete(r.o);O.fixes.splice(i,1);continue} // retiré du décor
   if(r.g!==r.o.geometry&&!r.o.userData.fine14){salir(r);placer(r);salir(r)}
   const la=r.o.castShadow&&demeureLa(r);if(la!==r.la){r.la=la;salir(r)}}}
 // ---- Les carreaux --------------------------------------------------------------------------------------
 const nouvelle=W=>{const s={n:++rangS,W:W.clone(),X:V(),Y:V(),q:new T.Quaternion(),cot:0,m:new Map()};s.X.crossVectors(haut,s.W).normalize();s.Y.crossVectors(s.W,s.X);s.q.setFromRotationMatrix(M.makeBasis(s.X,s.Y,s.W));s.cot=-s.Y.y/s.W.y;return s}
 const cle=(i,j)=>(i+4096)*8192+j+4096
 const salir=r=>{for(const s of [serie,neuve])if(s){emprise(r,s);const c=N*pas;for(let j=floor(r.v0/c);j<=floor(r.v1/c);j++)for(let i=floor(r.u0/c);i<=floor(r.u1/c);i++){const k=s.m.get(cle(i,j));if(k)k.frais=false}}}
 const salirBoite=(B,i)=>{for(const s of [serie,neuve])if(s){let u0=1e9,u1=-1e9,v0=1e9,v1=-1e9;for(let k=0;k<8;k++){const w=toWorld(B[i+(k&1?3:0)],B[i+(k&4?5:2)]),y=B[i+(k&2?4:1)],u=w.x*s.X.x+y*s.X.y+w.z*s.X.z,v=w.x*s.Y.x+y*s.Y.y+w.z*s.Y.z;u0=min(u0,u);u1=max(u1,u);v0=min(v0,v);v1=max(v1,v)}const c=N*pas;for(let j=floor(v0/c);j<=floor(v1/c);j++)for(let q=floor(u0/c);q<=floor(u1/c);q++){const k=s.m.get(cle(q,j));if(k)k.frais=false}}}
 const rendrePlace=k=>{places.push(k.place)}
 const vider=()=>{places=[];for(let i=LX*LY-1;i>=0;i--)places.push(i);serie=neuve=null}
 O.oublier=()=>{atlas?.dispose();atlas=null;vider()}
 const preparer=(taille=ombre14.taille)=>{const c=sol.shadow.camera;D=taille;const p=(c.right-c.left)/D;if(!atlas){atlas=new T.FramebufferTexture(N*LX,N*LY);atlas.minFilter=atlas.magFilter=T.NearestFilter;atlas.generateMipmaps=false;R.initTexture(atlas);u.atlas.value=atlas;vider()}
  if(p!==pas){pas=p;vider();const h=N*pas/2;Object.assign(oeilT,{left:-h,right:h,top:h,bottom:-h});oeilT.updateProjectionMatrix()}}
 // Une place : libre, ou celle du carreau le plus loin et le moins récemment vu.
 const placeLibre=(s,ci,cj)=>{if(places.length)return places.pop();let pire=null,ou=null,D=-1;for(const q of [serie,neuve])if(q)for(const [n,k] of q.m){if(k.vu>=image-1)continue;const d=(q===s?0:1e3)+hypot(k.i-ci,k.j-cj);if(d>D){D=d;pire=n;ou=q}}if(!ou)return -1;const k=ou.m.get(pire);ou.m.delete(pire);return k.place}
 const tirer=(s,i,j,ci,cj)=>{
  let k=s.m.get(cle(i,j));if(!k){const p=placeLibre(s,ci,cj);if(p<0)return null;k={i,j,place:p,frais:false,vu:image,w:0};s.m.set(cle(i,j),k)}
  const c=N*pas,u0=i*c,v0=j*c,L=[];for(const r of O.fixes)if(r.la&&!r.mobile){emprise(r,s);if(r.u1>u0&&r.u0<u0+c&&r.v1>v0&&r.v0<v0+c)L.push(tenue(r))}
  L.push(...tas14.pourOmbre(s.X,s.Y,u0,u0+c,v0,v0+c)) // les murs : maconnerie.js
  k.w=(v0+c/2)*s.cot+27;oeilT.position.set(0,0,0).addScaledVector(s.X,u0+c/2).addScaledVector(s.Y,v0+c/2).addScaledVector(s.W,k.w);oeilT.quaternion.copy(s.q);oeilT.updateMatrixWorld()
  const avant=R.getRenderTarget();try{rendre.call(S,[lampe],scene(L),rienVu);R.setRenderTarget(abri.map);R.state.bindTexture(gl.TEXTURE_2D,R.properties.get(atlas).__webglTexture);gl.copyTexSubImage2D(gl.TEXTURE_2D,0,k.place%LX*N,floor(k.place/LX)*N,0,0,N,N);R.state.unbindTexture()}finally{R.setRenderTarget(avant)}
  k.frais=true;O.refaits++;return k}
 // ---- Une image -----------------------------------------------------------------------------------------
 const faux=scene([pose]),W=V(),cible=V(),avantC=V(),ombre=sol.shadow,matrices=ombre.updateMatrices
 // three.js demande ici où se tient le soleil, juste avant de dessiner : la caméra de l'ombre se cale sur un point entier.
 ombre.updateMatrices=function(l){if(!tient)return matrices.call(this,l);M.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse);this._frustum.setFromProjectionMatrix(M);this.matrix.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1).multiply(M)}
 const vivant=(o,X,Z)=>{ // les séries de l'arène ne comptent que près d'elle
  if(o.isInstancedMesh){if(o.userData.partout&&!o.userData.q&&hypot(X,Z)>36)return false}else{const g=o.geometry;g.boundingSphere||g.computeBoundingSphere();const {center:{x,y,z},radius}=g.boundingSphere,e=o.matrixWorld.elements,L=15+min(radius,40);if(abs(e[0]*x+e[4]*y+e[8]*z+e[12]-X)>L||abs(e[2]*x+e[6]*y+e[10]*z+e[14]-Z)>L)return false}
  let q=o;for(;q&&q!==land;q=q.parent)if(!q.visible)return false;return !!q}
 // Chaque morceau pour lui-même, sous sa forme légère : un passant tout proche a sa maille fine, un cheval ou une armure aussi (auloin.js) ; leur ombre se contente de moins. three.js n'a pas à redescendre dans les os.
 const morceaux=new WeakMap(),ombrer=(m,g)=>{let p=morceaux.get(m);if(!p){p=coquille14(m);if(m.isSkinnedMesh)p.frustumCulled=false;morceaux.set(m,p)}p.geometry=g;p.material=m.material;p.castShadow=true;if(m.isInstancedMesh){p.count=m.count;p.instanceMatrix=m.instanceMatrix;p.boundingSphere=m.boundingSphere}if(m.customDepthMaterial!==p.customDepthMaterial)p.customDepthMaterial=m.customDepthMaterial;return p}
 const alleger14=o=>{if(!O.gens||O.gens.size!==folk.length)O.gens=new Map(folk.map(n=>[n.m,n]));if(o.children.length)return o;const n=O.gens.get(o);return ombrer(o,n?.leger||fins14.ombre(o))}
 O.dessiner=(lampes,camera9)=>{const auto=S.autoUpdate;S.autoUpdate=true;try{peindre(lampes,camera9)}finally{S.autoUpdate=auto}}
 const peindre=(lampes,camera9)=>{
  image++;preparer();const X=cible.setFromMatrixPosition(sol.target.matrixWorld).x,Z=cible.z;W.setFromMatrixPosition(sol.matrixWorld).sub(cible);const loin=W.length();W.multiplyScalar(1/loin)
  if(!O.fixes.length||O.arecenser){O.arecenser=false;O.recenser()}
  if(!serie)serie=nouvelle(W)
  // Le soleil a tourné : une autre série commence à côté quand il s'est posé, ou quand l'écart se verrait.
  const ecart=1-serie.W.dot(W),bouge=1-avantC.dot(W);avantC.copy(W)
  if(ecart<2e-6){if(neuve){for(const k of neuve.m.values())rendrePlace(k);neuve=null}}
  else if(!neuve&&(bouge<1e-9||ecart>3e-4)||neuve&&1-neuve.W.dot(W)>3e-4){if(neuve)for(const k of neuve.m.values())rendrePlace(k);neuve=nouvelle(W)}
  const c=N,fenetre=(s,f)=>{const a9=Math.round(cible.dot(s.X)/pas)-D/2,b9=Math.round(cible.dot(s.Y)/pas)-D/2;return f(a9,b9,floor(a9/c),floor(b9/c))}
  let tires=0;const complet=(s,force)=>fenetre(s,(a9,b9,i0,j0)=>{let ok=true;for(let j=j0;j<=j0+2;j++)for(let i=i0;i<=i0+2;i++){if(i*c>=a9+D||j*c>=b9+D)continue;let k=s.m.get(cle(i,j));if(k)k.vu=image;if(!k&&s===serie||(!k||!k.frais)&&(force||tires<1)){k=tirer(s,i,j,i0+1,j0+1)||k;tires++;if(k)k.vu=image}if(!k||!k.frais)ok=false}return ok}) // un carreau qui manque sous nos pieds n'attend pas ; un carreau périmé, si
  // Ce qui s'est mis à bouger près de nous quitte les carreaux ; ce qui s'est posé y retourne.
  const c9=N*pas,U=cible.dot(serie.X),V9=cible.dot(serie.Y),R9=D*pas/2+2,mobiles=[]
  for(const r of O.fixes){if(r.n!==serie.n)emprise(r,serie);if(r.u1<U-R9||r.u0>U+R9||r.v1<V9-R9||r.v0>V9+R9){if(r.mobile&&t-r.calme>2){r.mobile=false;placer(r);salir(r)}continue}
   const e=r.o.matrixWorld.elements,w=r.el;if(abs(e[12]-w[12])+abs(e[13]-w[13])+abs(e[14]-w[14])+abs(e[0]-w[0])+abs(e[8]-w[8])+abs(e[5]-w[5])+abs(e[1]-w[1])>4e-4){if(!r.mobile){r.mobile=true;salir(r)}placer(r);r.calme=t}
   else if(r.mobile&&t-r.calme>1.5){r.mobile=false;salir(r);if(r.la)O.presse=image}
   if(r.mobile&&r.la)mobiles.push(tenue(r))}
  tas14.saisons?.(salirBoite);verifier(12);if(racines===null||image%3===0){const L=town.children;racines=((racines??-1)+1)%max(1,L.length);const o=L[racines];if(o&&!connus.has(o)&&!recus.has(o))classer(o)}
  if(neuve&&complet(neuve)){for(const k of serie.m.values())rendrePlace(k);serie=neuve;neuve=null}
  complet(serie,O.presse===image)
  // En avance : là où l'on va, un carreau à la fois, quand l'image n'en a pas déjà fait un.
  if(!tires&&!neuve)fenetre(serie,(a9,b9,i0,j0)=>{const vx=a.x-a.prevX,vz=a.z-a.prevZ,su=(vx*serie.X.x+vz*serie.X.z)*90/pas,sv=(vx*serie.Y.x+vz*serie.Y.z)*90/pas,mu=(a9+D/2+su)/c,mv=(b9+D/2+sv)/c;let best=null,B=2.1;for(let j=j0-1;j<=j0+3;j++)for(let i=i0-1;i<=i0+3;i++){const k=serie.m.get(cle(i,j));if(k&&k.frais)continue;const d=hypot(i+.5-mu,j+.5-mv);if(d<B){B=d;best=[i,j]}}if(best)tirer(serie,best[0],best[1],i0+1,j0+1)})
  // La fenêtre de cette image, et ce qui vit dedans.
  fenetre(serie,(a9,b9,i0,j0)=>{
   const C9=ombre.camera,w=cible.dot(serie.W)+loin,portee9=C9.far-C9.near,T9=oeilT.far-oeilT.near;C9.position.set(0,0,0).addScaledVector(serie.X,(a9+D/2)*pas).addScaledVector(serie.Y,(b9+D/2)*pas).addScaledVector(serie.W,w);C9.quaternion.copy(serie.q);C9.updateMatrixWorld()
   u.coin.value.set(a9,b9);u.base.value.set(i0,j0);u.ech.value=T9/portee9
   for(let j=0;j<3;j++)for(let i=0;i<3;i++){const k=serie.m.get(cle(i0+i,j0+j)),q=u.cases.value[j*3+i];if(k&&k.frais!==undefined&&k.w)q.set(k.place%LX*N,floor(k.place/LX)*N,(w-k.w+oeilT.near-C9.near)/portee9,1);else q.set(0,0,0,0)}})
  const L=faux.children;L.length=1;for(const o of tas14.plate?tas14.enfants:world.children)if(o!==land&&o.visible&&!o.isLight&&(o!==b.root||b.enVille)){
   if(!tas14.plate){L.push(o);continue}
   if(o.isGroup&&hypot(o.position.x-X,o.position.z-Z)>19)continue // son ombre ne peut pas entrer dans la carte
   for(const {o:m} of tas14.mailles(o))if(m.isMesh&&m.castShadow&&tas14.montre(m,o))L.push(ombrer(m,fins14.ombre(m)))}
  for(const o of O.vifs)if(o.castShadow&&vivant(o,X,Z))L.push(alleger14(o))
  for(const p of mobiles)L.push(p)
  tient=true;try{rendre.call(S,lampes,faux,camera9)}finally{tient=false}
 }
 // Battants encore clos (aisance.js) : ce que la première image de la ville faisait d'un coup se fait ici, un geste par image. Le recensement, puis les carreaux qui entourent le chevalier, du plus proche au plus loin,
 // puis une image entière, pour rien, qui apprend la pose à la carte graphique. Rend vrai tant qu'il reste à faire.
 // Tout cela demande un rendu en cours, avec les lampes du jeu : aisance.js nous prête le sien, celui d'un point du coin de l'écran.
 let repetee=false,hote=null;O.avance=()=>{
  if(!O.on||S.type===T.VSMShadowMap||gl.isContextLost()||!aisance.jouer)return false
  if(!O.fixes.length||O.arecenser){O.arecenser=false;O.recenser();return true}
  let reste=false;hote=()=>{reste=avancer()};try{aisance.jouer(pose,true)}finally{hote=null}return reste}
 const avancer=()=>{
  image++;preparer(min(1024,ombre14.taille));sol.updateWorldMatrix(true,false);sol.target.updateWorldMatrix(true,false);cible.setFromMatrixPosition(sol.target.matrixWorld);W.setFromMatrixPosition(sol.matrixWorld).sub(cible).normalize()
  if(serie&&1-serie.W.dot(W)>3e-4)vider();if(!serie)serie=nouvelle(W) // le soleil avance sans cesse, un rien par image : la tolérance est celle de « peindre »
  const a9=Math.round(cible.dot(serie.X)/pas),b9=Math.round(cible.dot(serie.Y)/pas),i0=floor((a9-D/2)/N),j0=floor((b9-D/2)/N);let best=null,B=1e9
  for(let j=j0;j<=j0+2;j++)for(let i=i0;i<=i0+2;i++){if(i*N>=a9+D/2||j*N>=b9+D/2)continue;const k=serie.m.get(cle(i,j));if(k){k.vu=image;if(k.frais)continue}const d=hypot((i+.5)*N-a9,(j+.5)*N-b9);if(d<B){B=d;best=[i,j]}}
  if(best){tirer(serie,best[0],best[1],i0+1,j0+1);return true}
  if(repetee)return false
  repetee=true;changer(true);try{O.dessiner([sol],camera)}finally{changer(false)}return true}
 // La grande carte du duel s'en va quand on sort en ville, et revient avec lui. Si l'appareil peine et en demande une plus petite (cadence.js), la ville la prend aussi.
 const regler=ombre14.regler;let sienne=0;ombre14.regler=n=>{if(!sienne){regler(n);return}sienne=n;regler(min(1024,n))}
 const changer=chezNous=>{if(chezNous===!!sienne)return;const n=ombre14.taille;if(chezNous){sienne=n;if(n>1024)regler(1024)}else{const q=sienne;sienne=0;if(q!==n)regler(q)}}
 S.render=function(lampes,s,c){
  if(hote){const f=hote;hote=null;f();return}
  if(O.on&&s===world&&c===camera&&roam.active&&!roomNow&&town.visible&&lampes.length===1&&lampes[0]===sol&&(S.autoUpdate||S.needsUpdate)&&S.type!==T.VSMShadowMap){changer(true);return O.dessiner(lampes,c)}
  if(s===world&&c===camera&&(S.autoUpdate||S.needsUpdate))changer(false)
  return rendre.call(this,lampes,s,c)}
 aisance.figurants?.push(pose) // son programme se prépare avec les autres
 listeners.push((nom,e)=>{if(nom==='tas'){O.fixes=O.fixes.filter(r=>!tas14.tient(r.o));return} // les mêmes murs, la même ombre : rien à refaire
  if(nom==='town'){O.arecenser=true;O.gens=null}else if(nom==='fete'||nom==='meuble'||nom==='temps')O.arecenser=true})
 C.addEventListener?.('webglcontextrestored',()=>{atlas=null;u.atlas.value=null;abri.map?.dispose();abri.map=null;vider()})
}
//@@ trousseau.js
'use strict'
// Le trousseau. Le mobilier de tous les jours, chez les habitants et dans les biens, taillé comme les grandes pièces de l'atelier de Pernelle (ebeniste.js) :
// bancs, tables, lits, coussins brodés, tapis, lustres de cire, tableau à la craie. Une boîte lisse n'y entre pas.
// Repère d'ouvrage.js : face vers -z, posé sur y=0 ; la droite de celui qui regarde est vers -x. Tout se taille chez l'orfèvre (metier9), d'un seul tenant par pièce.
// Les salles déjà refaites et regardées une par une. Les autres gardent leur mise d'avant jusqu'à leur tour. Une maison d'habitants se nomme par son foyer.
const refaites15=new Set(['pont2','gradins']),refaite15=r=>!!r&&refaites15.has(r.k==='chez'?r.foyer:r.k)
// ---- La broderie ------------------------------------------------------------------------------------------------------------------
// Le dessus d'un coussin13 : de (a,b) entre -1 et 1, le point et sa normale. Le fil suit la rondeur, il ne flotte ni ne s'enfonce.
const peau15=(w,d,e,creux=.16,carre=5)=>{const f=(a,b)=>{const q=hypot(a,b),h=(max(0,1-abs(a)**carre)*max(0,1-abs(b)**carre))**.42,r=.020*sin(atan2(b,a)*4)**2*q*q*(1-q*.5);return [a*w/2*(1-.05*(1-b*b)),e*.42+e*.58*h*(1-creux*Math.exp(-(a*a+b*b)*3.2))+r*e,b*d/2*(1-.05*(1-a*a))]};return (a,b)=>{const h=.02,p=f(a,b);return {p,n:v13.un(v13.croix(v13.moins(f(a,b+h),f(a,b-h)),v13.moins(f(a+h,b),f(a-h,b))))}}}
const plat15=(x,y,z,s,ry=0)=>{const c=cos(ry),q=sin(ry);return (a,b)=>({p:[x+(c*a+q*b)*s,y,z+(-q*a+c*b)*s],n:[0,1,0]})} // sur un tapis, une table, un plancher
const mur15=(x,y,z,s)=>(a,b)=>({p:[x+a*s,y+b*s,z],n:[0,0,-1]}) // sur un panneau qui regarde vers -z
let brode15=g9.etoffe // la couche des motifs : le drap, le bois d'une marqueterie, la craie
const marque15=(l,fn)=>{const a=brode15;brode15=l;try{fn()}finally{brode15=a}}
const tache15=(M,L,p,c,{l=brode15,k=1,o=null,dz=.0028}={})=>{const n=L.length,q=o||[L.reduce((s,v)=>s+v[0],0)/n,L.reduce((s,v)=>s+v[1],0)/n],m=M.n,v=(a,b,k)=>{const {p:P,n:N}=p(a,b);M.vert(...v13.plus(P,N,dz),...N,a*.2,b*.2,l,0,0,k)};M.color(c);v(q[0],q[1],k*1.08);for(const [a,b] of L)v(a,b,k*.92);for(let i=0;i<n;i++)facette13(M,m,m+1+i,m+1+(i+1)%n)}
const fil15=(M,L,p,w,c,{l=brode15,o=0,dz=.0034}={})=>{const R9=L.map(q=>p(q[0],q[1]));galon13(M,R9.map(r=>r.p),w,R9.map(r=>r.n),c,l,{o,dz})}
const tour15=(n,r,x=0,y=0,h=0)=>Array.from({length:n+1},(_,i)=>[x+sin(h+i*tau/n)*r,y+cos(h+i*tau/n)*r]) // un rond fermé
const ourlet15=(M,p,r,w,c,o=0,n=4)=>{const L=[],K=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let i=0;i<4;i++)for(let j=0;j<n;j++)L.push([mix(K[i][0],K[(i+1)%4][0],j/n)*r,mix(K[i][1],K[(i+1)%4][1],j/n)*r]);L.push(L[0]);fil15(M,L,p,w,c,{o})}
const folle15=(M,p,x,y,h,L,W,c)=>{const s=sin(h),k=cos(h),q=(u,v)=>[x+s*u+k*v,y+k*u-s*v];tache15(M,[q(0,0),q(L*.45,W),q(L,0),q(L*.45,-W)],p,c)} // une feuille
// Les motifs, dans un carré de -1 à 1. c : la couleur qui parle ; c2 : celle qui l'accompagne ; s : la taille.
const motifs15={
 rose(M,p,c,c2,s=1){for(const h of [.55,2.65,4.72]){folle15(M,p,sin(h)*.46*s,cos(h)*.46*s,h+.35,.36*s,.10*s,0x5f8a4a);folle15(M,p,sin(h)*.46*s,cos(h)*.46*s,h-.45,.30*s,.09*s,0x79a35c)}for(let i=0;i<6;i++){const h=i*tau/6,q=(u,r)=>[sin(h+u)*r*s,cos(h+u)*r*s];tache15(M,[q(0,.08),q(-.46,.32),q(-.34,.54),q(0,.60),q(.34,.54),q(.46,.32)],p,i%2?c:mixColor(c,0xffffff,.22),{dz:.0036})}tache15(M,rond13(0,0,.17*s,8),p,c2,{dz:.0050})},
 etoile(M,p,c,c2,s=1){for(const [P,q] of etoile13(.70*s,c,mixColor(c,0,.28),{n:8,r2:.42}))tache15(M,P,p,q,{o:P[0]});tache15(M,rond13(0,0,.13*s,7),p,c2,{dz:.0045});for(let i=0;i<8;i++){const h=(i+.5)*tau/8;tache15(M,rond13(sin(h)*.62*s,cos(h)*.62*s,.055*s,5),p,c2)}},
 coeur(M,p,c,c2,s=1){const L=Array.from({length:14},(_,i)=>{const h=i*tau/14;return [sin(h)**3*.52*s,(.45*cos(h)-.18*cos(2*h)-.07*cos(3*h)-.03*cos(4*h)+.02)*s]});tache15(M,L,p,c,{o:[0,.06*s]});for(const q of [-1,1]){folle15(M,p,q*.10*s,-.50*s,q*1.15,.46*s,.09*s,0x5f8a4a);folle15(M,p,q*.62*s,-.10*s,q*.35,.40*s,.08*s,0x79a35c)}tache15(M,rond13(0,.10*s,.10*s,6),p,c2,{dz:.0045})},
 // Le vieux pont : une arche, deux tours, l'eau dessous.
 pont(M,p,c,c2,s=1){const q=L=>L.map(([a,b])=>[a*s,b*s]),arc=[];for(let i=0;i<=8;i++){const h=-PI/2+PI*i/8;arc.push([sin(h)*.40*s,(cos(h)*.44-.32)*s])}fil15(M,arc,p,.030,c);tache15(M,q([[-.86,.12],[.86,.12],[.86,.26],[-.86,.26]]),p,c);for(const u of [-1,1]){tache15(M,q([[u*.52,-.34],[u*.80,-.34],[u*.80,.60],[u*.52,.60]]),p,c);tache15(M,q([[u*.45,.58],[u*.87,.58],[u*.66,.92]]),p,c2,{dz:.0038});tache15(M,q([[u*.61,.34],[u*.71,.34],[u*.71,.48],[u*.61,.48]]),p,0x2a2430,{dz:.0045})}for(const y of [-.52,-.70])fil15(M,Array.from({length:9},(_,i)=>[(-.80+i*.20)*s,(y+.05*(i%2))*s]),p,.012,c2)},
 clef(M,p,c,c2,s=1){fil15(M,tour15(10,.22*s,0,.46*s),p,.022,c);tache15(M,[[-.05*s,.26*s],[.05*s,.26*s],[.05*s,-.66*s],[-.05*s,-.66*s]],p,c);for(const y of [-.38,-.58])tache15(M,[[.05*s,(y-.06)*s],[.28*s,(y-.06)*s],[.28*s,(y+.06)*s],[.05*s,(y+.06)*s]],p,c);for(const u of [-1,1])for(const y of [-.30,.05])folle15(M,p,u*.14*s,y*s,u*1.0,.40*s,.09*s,c2)},
 oiseau(M,p,c,c2,s=1){tache15(M,Array.from({length:12},(_,i)=>{const h=i*tau/12;return [(sin(h)*.42-.02)*s,(cos(h)*.26-.06)*s]}),p,c);tache15(M,rond13(.34*s,.26*s,.19*s,9),p,c,{dz:.0034});tache15(M,[[-.36*s,.02*s],[-.82*s,.26*s],[-.78*s,-.02*s],[-.40*s,-.16*s]],p,mixColor(c,0,.22));tache15(M,[[.50*s,.32*s],[.72*s,.24*s],[.50*s,.18*s]],p,0xe8a23c);tache15(M,[[.18*s,.02*s],[-.10*s,.12*s],[-.42*s,-.04*s],[-.10*s,-.18*s]],p,c2,{dz:.0045});tache15(M,rond13(.39*s,.31*s,.035*s,5),p,0x1c1820,{dz:.0050});fil15(M,[[-.70,-.50],[-.30,-.40],[.20,-.48],[.70,-.40]].map(q=>q.map(v=>v*s)),p,.014,0x7a5a34);for(const [x,h] of [[-.45,.6],[.05,-.5],[.42,.5]])folle15(M,p,x*s,-.44*s,h,.28*s,.08*s,0x5f8a4a)},
 heaume(M,p,c,c2,s=1){const q=L=>L.map(([a,b])=>[a*s,b*s]);tache15(M,q([[-.38,-.50],[.38,-.50],[.46,.05],[.34,.36],[0,.48],[-.34,.36],[-.46,.05]]),p,c,{o:[0,0]});tache15(M,q([[-.32,-.02],[.32,-.02],[.32,.10],[-.32,.10]]),p,0x1c1820,{dz:.0042});tache15(M,q([[-.045,-.50],[.045,-.50],[.045,.46],[-.045,.46]]),p,c2,{dz:.0038});for(let i=0;i<4;i++)folle15(M,p,.02*s,.44*s,-.25-i*.42,(.62-.06*i)*s,.10*s,i%2?0xb8332c:0xd8503c)},
 raies(M,p,c,c2){for(const [a,q] of [[-.60,c],[-.30,c2],[0,c],[.30,c2],[.60,c]])fil15(M,Array.from({length:6},(_,i)=>[a,-.88+i*.352]),p,q===c?.040:.016,q)},
 lacis(M,p,c,c2){for(const s of [-1,1])for(const o of [-.8,0,.8])fil15(M,Array.from({length:7},(_,i)=>{const u=-.86+i*.2867;return [u,clamp(s*u+o,-.86,.86)]}).filter(([u,v])=>abs(v)<.86||abs(s*u+o)<.95),p,.009,c);for(const [x,y] of [[0,0],[.4,.4],[-.4,.4],[.4,-.4],[-.4,-.4],[.8,0],[-.8,0],[0,.8],[0,-.8]])if(max(abs(x),abs(y))<.7||x*y===0)tache15(M,rond13(x*.98,y*.98,.075,6),p,c2,{dz:.0045})}}
// Un coussin plein, son passepoil, son galon et sa broderie. Debout contre un dossier : rx autour de -1,25. Le haut du motif est vers +z, donc en haut quand il se dresse.
const coussin15=(M,x,y,z,w,d,e,c,{ry=0,rx=0,rz=0,motif=null,c2=0xf3e2b8,c3=0xd8a23c,passe=orvif13,gland=null,creux=.16,n=7,dessous=false,l=g9.velours,galon=true,s=.92,carre=2.5}={})=>{coussin13(M,x,y,z,w,d,e,c,{ry,rx,rz,l,passe,gland,creux,n,dessous,carre,coins4:gland!==null});if(!motif&&!galon)return;M.at(x,y,z,ry,()=>{const p=peau15(w,d,e,creux,carre);if(galon)ourlet15(M,p,.82,.010,c3);if(motif)motifs15[motif](M,p,c2,c3,s*.86)},{rx,rz})}
// ---- Le bois ----------------------------------------------------------------------------------------------------------------------
const souple15=(P,k=2)=>fil13(P,k).map(p=>[p[0],p[1]]) // une ligne douce, dans le plan
const miroir15=P=>[...P,...P.slice().reverse().filter(p=>abs(p[0])>1e-4).map(([x,y])=>[-x,y])] // la moitié de droite, puis l'autre
// Un fût tourné : [rayon, hauteur], du bas vers le haut.
const fut15=(M,x,y,z,P,c,n=9,l=g9.bois)=>M.lathe(x,y,z,P,c,l,n)
const pomme15=(M,x,y,z,r,c,l=g9.bois,n=8)=>M.lathe(x,y,z,[[r*.50,0],[r*.62,r*.22],[r*.46,r*.42],[r*.92,r*.86],[r,r*1.30],[r*.84,r*1.78],[r*.36,r*2.10],[0,r*2.16]],c,l,n)
// Un vantail : cinq ais chanfreinés, deux pentures forgées qui finissent en fleur, leurs clous, un anneau sur sa platine. Les deux faces se valent.
// Charnière à gauche, à l'origine, comme battant (portes.js) ; il s'étend vers la droite. arc : cintré en haut.
function vantail15(M,w,h,arc,c,{n=5,fer=0x4a4652}={}){
 const R9=w/2+.02,H=x=>arc?h-R9+sqrt(max(0,R9*R9-(x-w/2)**2)):h,e=.030,X=w*.80,fleur=[[0,-.034],[X*.55,-.024],[X-.090,-.016],[X-.074,-.048],[X-.034,-.042],[X-.036,-.014],[X,0],[X-.036,.014],[X-.034,.042],[X-.074,.048],[X-.090,.016],[X*.55,.024],[0,.034]]
 for(let i=0;i<n;i++){const x0=w*i/n+(i?.0025:0),x1=w*(i+1)/n-(i<n-1?.0025:0),P=[[x0,.02],[x1,.02]];for(let j=0,m=arc?3:1;j<=m;j++){const x=mix(x1,x0,j/m);P.push([x,H(x)])}M.at(0,0,-e,0,()=>decoupe13(M,P,2*e,mixColor(c,i%2?0x1c0f0a:0xffe2b0,[.05,.12,.02,.09,.07][i%5]),{b:.007}))}
 for(const f of [0,1])M.at(f*w,0,0,f*PI,()=>M.at(0,0,-e-.009,0,()=>{const q=x=>f?w-x:x // de l'autre côté, la charnière est à droite
  for(const y of [h*.19,h*.68]){decoupe13(M,fleur.map(([a,b])=>[q(a),y+b]),.009,fer,{l:g9.metal,b:.003,dos:false});for(const x of [.05,w*.22,w*.40,w*.57])clou13(M,[q(x),y,0],[0,0,-1],.012,fer,g9.metal,6)}
  const x=q(w-.115),y=h*.455;decoupe13(M,[[0,.085],[.030,.062],[.026,-.050],[0,-.078],[-.026,-.050],[-.030,.062]].map(([a,b])=>[x+a,y+b]),.008,0xb8862f,{l:g9.metal,b:.003,dos:false});M.ball(x,y+.030,-.012,.015,.015,.014,0xd9a441,g9.metal,8);ring3(M,x,y-.022,-.016,.046,.0065,0xd9a441,g9.metal,14,{rx:PI/2})}))
}
// Une moulure droite, le long de x, qui regarde vers -z : quart de rond, gorge, filet.
const listel15=(M,x,y,z,L,h,d,c,{k=1,l=g9.bois,bouts=true}={})=>{const P=[[0,0],[d*.35,0],[d*.50,h*.22],[d*.95,h*.46],[d,h*.62],[d*.86,h*.80],[d*.86,h],[0,h]],X=L/2;for(let i=0;i<P.length-1;i++){const [a,b]=P[i],[e,f]=P[i+1],D=hypot(e-a,f-b);if(D<1e-4)continue;face13(M,[[x-X,y+b,z-a],[x+X,y+b,z-a],[x+X,y+f,z-e],[x-X,y+f,z-e]],[0,-(e-a)/D,-(f-b)/D],[[-X,-D/2],[X,-D/2],[X,D/2],[-X,D/2]],c,l,{mes:[X,D/2],k})}if(bouts)for(const s of [-1,1]){M.color(c);const m=M.n;for(const [a,b] of P)M.vert(x+s*X,y+b,z-a,s,0,0,a,b,l,0,0,.86*k);for(let i=1;i<P.length-1;i++)facette13(M,m,m+i,m+i+1)}}
// Le banc à dossier : deux joues chantournées, un coffre à panneaux, un dos lambrissé, une galette et trois coussins. w : sa largeur ; il a 0,66 de fond.
function banc15(M,{w=1.72,h=1.42,bois=noyer13,clair=chene13,galette=0x1f3f7a,coussins=[[0x1f3f7a,'pont'],[0xd8a23c,'clef'],[0x1f3f7a,'pont']],fond=.62,dos=true}={}){
 const X=w/2-.045,F=fond/2,P=[[-F,0],[-F*.62,0],...souple15([[-F*.52,.035],[0,.080],[F*.52,.035]],3),[F*.62,0],[F,0],...souple15([[F*1.02,.10],[F*.90,.26],[F*.96,.44],[F*1.04,.58],[F*1.03,.68],[F*.84,.735],[F*.52,.715],[F*.12,.735],[-F*.22,.82],[-F*.40,.98],[-F*.46,h*.82],[-F*.60,h*.95],[-F*.84,h],[-F,h*.965]],2)]
 for(const s of [-1,1]){M.at(s*X-.035,0,0,PI/2,()=>decoupe13(M,P,.070,bois,{b:.007}));for(const u of [-1,1])M.at(s*X+u*.0362,.44,-.02,0,()=>M.at(0,0,0,-u*PI/2,()=>incruste13(M,etoile13(.085,poirier13,loupe13,{n:8,r2:.40}),(a,b)=>[a,b,0],[0,0,-1])));clou13(M,[s*X,.655,-F*1.045],[0,0,-1],.020,or13b,g9.metal,8)}
 const L=2*X-.07,n=max(2,Math.round(L/.52)),b=L/n
 // Le coffre sous l'assise : des panneaux à plate-bande sur un socle mouluré.
 M.box(0,.235,.02,L,.36,fond-.12,mixColor(bois,0,.30),g9.bois,{skip:'tuf'});for(let i=0;i<n;i++)panneau13(M,-L/2+b*(i+.5),.245,-fond/2+.055,b,.33,{c:bois,c2:clair,b:.045,chevilles:false});listel15(M,0,.050,-fond/2+.060,L,.050,.022,mixColor(bois,0,.16));listel15(M,0,.396,-fond/2+.058,L,.022,.018,bois)
 plateau13(M,rect13(L,fond+.02),.418,.036,clair,{lt:g9.planche})
 // Le dos : un cadre, des panneaux, une frise, un couronnement en arc.
 const zd=fond/2-.055,Y0=.47,Y1=h-.20,m=max(3,Math.round(L/.42)),e=L/m;M.at(0,0,zd,0,()=>{for(let i=0;i<m;i++){const x=-L/2+e*(i+.5);panneau13(M,x,(Y0+Y1)/2,0,e,Y1-Y0,{c:bois,c2:clair,b:.040,chevilles:false});const p=mur15(x,Y1-.19,.0008,.105);marque15(g9.bois,()=>motifs15[i%2?'clef':'etoile'](M,p,poirier13,loupe13,.9))}
  frise12(M,0,Y1+.045,-.004,L,.075,orn9.entrelacs,clair,g9.bois);listel15(M,0,Y1+.085,0,L,.030,.034,bois,{bouts:false});listel15(M,0,Y1-.004,0,L,.014,.012,bois,{bouts:false})
  if(dos){M.at(0,0,.052,PI,()=>{for(let i=0;i<m;i++)panneau13(M,-L/2+e*(i+.5),(Y0+Y1)/2-.02,0,e,Y1-Y0+.04,{c:bois,c2:mixColor(clair,bois,.4),b:.050,chevilles:false});M.box(0,Y1+.065,0,L,.13,.002,bois,g9.bois,{skip:'lrtub'})})}
  M.at(0,Y1+.110,-.016,0,()=>decoupe13(M,miroir15([[0,.150],...souple15([[.10,.138],[.17,.086],[.30,.070],[L*.36,.052],[L/2-.03,.070],[L/2+.02,.046]],2),[L/2+.02,0]]).reverse(),.064,bois,{b:.007}));coquille13(M,0,Y1+.150,-.020,.074,{c:poirier13,l:g9.bois,n:7});for(const s of [-1,1])volute13(M,s*.155,Y1+.150,-.018,.026,{c:poirier13,l:g9.bois,e:.007,sens:-s,n:8,q:4})})
 // De quoi s'asseoir : la galette, et trois coussins brodés qui se penchent chacun à sa manière.
 if(galette!==null)coussin13(M,0,.452,-.030,L-.03,fond-.12,.078,galette,{creux:.05,n:7,coins:.02})
 coussins.forEach(([c,motif,c2,c3],i)=>{const k=coussins.length,x=(i-(k-1)/2)*min(.50,(L-.44)/max(1,k-1)),r=[.10,-.07,.05,-.12][i%4];coussin15(M,x,.51+.180,zd-.020-.012*(i%2),.41,.41,.215,c,{rx:-PI/2+.27,rz:r,motif,c2:c2??0xf3e2b8,c3:c3??0xe0b04c,creux:.10,dessous:true})})}
// Un tréteau chantourné : une planche en balustre, un patin à griffes, une tête. Il se dresse en travers du plateau.
const treteau15=(M,x,h,d,bois,clair)=>{const D=d*.40;M.at(x-.027,0,0,PI/2,()=>decoupe13(M,miroir15([[0,.085],[.10,.085],...souple15([[.125,.13],[.085,.20],[.050,.27],[.075,.33],[.135,.40],[.150,.47],[.105,.54],[.090,h-.115],[.150,h-.085]],2),[.150,h-.07],[0,h-.07]]).filter((p,i,L)=>!i||p[0]!==L[i-1][0]||p[1]!==L[i-1][1]).reverse(),.054,clair,{b:.007}))
 M.at(x-.045,0,0,PI/2,()=>decoupe13(M,miroir15([[0,.030],[D*.55,.030],[D*.70,0],...souple15([[D+.02,0],[D+.05,.028],[D+.035,.062],[D*.80,.080],[D*.45,.100]],2),[0,.105]]).reverse(),.090,bois,{b:.007}))
 pave13(M,x,h-.045,0,.10,.075,d*.80,bois);for(const s of [-1,1])clou13(M,[x+s*.029,h*.52,0],[s,0,0],.026,poirier13,g9.bois,8)}
// Un chemin de table : une bande brodée qui retombe des deux bouts, frangée. y : le dessus de la table ; w : la table ; L9 : ce qui pend.
function chemin15(M,{w=1.8,y=.785,l=.36,L9=.20,c=0x7a2430,c2=0xe0b04c,motif='losange'}={}){
 const T9=w+2*L9,X=w/2+.012,S=u=>(u-.5)*T9,f=(u,v)=>{const s=S(u),a=abs(s),q=Math.sign(s),b=(v-.5)*l;if(a<X-.02)return [s,y+.004,b];const t9=clamp((a-X+.02)/.04),d=max(0,a-X);return [q*(X-.012+.016*t9+.010*sin(b*26+q)*clamp(d/.16)),y+.004-max(0,a-X+.012)*(t9>.99?1:t9*.7),b*(1+.05*clamp(d/L9))]}
 nappe13(M,22,4,f,c,g9.etoffe,{vers:[0,1,0],uv:[T9,l],k:(u,v)=>(abs(S(u))>X?.90+.12*sin((v-.5)*l*26+1):1)})
 const p=(a,b)=>{const u=.5+a/2,v=.5+b/2,P=f(u,v),n=abs(S(u))>X?[Math.sign(a),.12,0]:[0,1,0];return {p:P,n:v13.un(n)}},M9=22,bord=b=>Array.from({length:M9+1},(_,i)=>[i/M9*2-1,b])
 for(const b of [-.84,.84])fil15(M,bord(b),p,.013,c2,{dz:.0022});for(let i=0;i<9;i++){const a=(i-4)*.205,s=.075;if(motif==='losange'){tache15(M,[[a-s,0],[a,-.42],[a+s,0],[a,.42]],p,i%2?c2:0xf3e2b8,{dz:.0020});tache15(M,[[a-s*.45,0],[a,-.19],[a+s*.45,0],[a,.19]],p,i%2?c:0x2a4a7c,{dz:.0034})}}
 for(const s of [-1,1])frange13(M,[[s*(X+.006),y-L9+.020,-l*.52],[s*(X+.006),y-L9+.020,l*.52]],.052,{c:c2,c2:0xf3e2b8,N:[s,0,0],pas:.020})}
// La grande table : un plateau de trois ais serré entre deux alèses, une ceinture sculptée, deux tréteaux, une entretoise clavetée.
function table15(M,{w=1.8,d=.9,h=.785,bois=noyer13,clair=chene13,dessus=0xa9743c,chemin=null}={}){
 const e=.052;plateau13(M,rect13(w-.17,d-.006),h-e+.001,e-.001,dessus,{lt:g9.planche,P:[[-.004,0],[0,.008],[0,e-.012],[-.005,e-.001]]});for(const s of [-1,1]){pave13(M,s*(w/2-.045),h-e/2,0,.090,e+.003,d,mixColor(dessus,bois,.30),g9.bois,{b:.009});for(const q of [-.30,0,.30])cheville13b15(M,s*(w/2-.045),h+.0016,q*d,.007,bois)}
 const X=w/2-.20,Z=d/2-.10;for(const s of [-1,1]){M.at(0,0,0,s>0?PI:0,()=>{pave13(M,0,h-e-.045,-Z,2*X+.10,.088,.028,bois,g9.bois,{skip:'t'});frise12(M,0,h-e-.046,-Z-.0146,2*X-.02,.052,orn9.feuilles,clair,g9.bois)});pave13(M,s*(X+.05),h-e-.045,0,.028,.088,2*Z,bois,g9.bois,{skip:'t'})}
 for(const s of [-1,1])treteau15(M,s*(w/2-.32),h-e,d,bois,clair);pave13(M,0,.300,0,w-.42,.092,.040,bois);for(const s of [-1,1]){pave13(M,s*(w/2-.235),.300,0,.026,.150,.060,clair,g9.bois,{rz:s*.08})}
 if(chemin)chemin15(M,{w,y:h,...chemin})}
const cheville13b15=(M,x,y,z,r,c)=>M.at(x,y,z,0,()=>cheville13(M,0,0,0,r,c),{rx:PI/2}) // la même cheville, vue de dessus
// Un pied tourné de table ou de coffre. h : sa hauteur ; r : son plus gros.
const pied15=(M,x,z,h,r,c,n=9)=>M.lathe(x,0,z,[[r*.62,0],[r*.86,.010],[r*.80,.040],[r*.50,.062],[r*.62,.085],[r*.78,h*.34],[r*.92,h*.46],[r*.60,h*.56],[r*.98,h*.62],[r*.98,h*.66],[r*.56,h*.70],[r*.70,h*.84],[r,h*.90],[r,h]],c,g9.bois,n)
// ---- Le lit -----------------------------------------------------------------------------------------------------------------------
// Le même repère que meubler.lit : la tête vers +z, le matelas à 0,53. Montants tournés, chevet en arc, courtepointe de carrés cousus qui épouse le matelas et tombe
// en plis de chaque côté, drap rabattu à liseré, oreiller creusé par la tête. C : les couleurs des carrés.
function lit15(M,{w=1.05,l=1.95,tete=1.15,pied=.62,bois=noyer13,clair=chene13,motif='rose',...o}={}){
 const X=w/2,Z=l/2,poteau=(x,z,h)=>{M.lathe(x,0,z,[[.030,0],[.046,.030],[.030,.085],[.041,.24],[.030,.415],[.047,.450],[.029,.490],[.036,mix(.49,h,.55)],[.026,h-.045],[.043,h-.018],[.022,h]],bois,g9.bois,8);pomme15(M,x,h,z,.044,clair,g9.bois,7)}
 for(const s of [-1,1]){poteau(s*X,Z,tete);poteau(s*X,-Z,pied);pave13(M,s*(X-.004),.335,0,.040,.150,l-.06,bois,g9.bois)}
 const chevet=(z,H,bas,e)=>{const A=souple15([[0,H+.075],[w*.10,H+.060],[w*.20,H-.030],[w*.32,H-.075],[X-.030,H-.130]],2);M.at(0,0,z,0,()=>{decoupe13(M,miroir15([...A,[X-.030,bas],[0,bas]]),e,clair,{b:.006,cf:clair});galon13(M,[...A.slice().reverse().map(([x,y])=>[-x*.94,y-.040,-.001]),...A.slice(1).map(([x,y])=>[x*.94,y-.040,-.001])],.024,[0,0,-1],bois,g9.bois,{dz:.0016,o:orn9.corde})})}
 chevet(Z-.018,tete,.34,.036);chevet(-Z-.018,pied,.26,.036);marque15(g9.bois,()=>{motifs15[motif](M,mur15(0,tete-.185,Z-.0190,.135),poirier13,loupe13);motifs15[motif](M,mur15(0,pied-.135,-Z-.0190,.095),poirier13,loupe13)});literie15(M,{w,l,...o})}
// Ce qui se couche dans un cadre : matelas à 0,53, drap, courtepointe, oreiller. Sert aussi aux couchettes et aux lits clos.
function literie15(M,{w=1.05,l=1.95,C=[0x8a2a2a,0xe9d7b0,0xb8683c],c2=0xe0b04c,drap=0xf4ecdc,lisere=null,carres='fleurs',oreillers=1,defait=0,couette=.50}={}){
 const X=w/2,Z=l/2
 // Le matelas, son drap froissé sous l'oreiller.
 M.box(0,.395,0,w-.05,.21,l-.07,drap,g9.etoffe,{soft:.22,skip:'u'});nappe13(M,8,4,(u,v)=>{const a=(u-.5)*(w-.05),b=mix(Z-couette-.06,Z-.045,v);return [a,.503+.022*(1-(u*2-1)**4)+.006*sin(a*19+b*31)*sin(b*23),b]},drap,g9.etoffe,{k:(u,v)=>.90+.12*v})
 // La couverture, donnée par la distance s au milieu du lit et par z : le dessus, l'arrondi, la chute et ses plis.
 const W=X+.024,R9=.055,T9=W-R9+R9*PI/2+.175,z0=Z-couette,z1=-Z+.052,nz=max(5,Math.round((z0-z1)/.195)),nx=max(6,Math.round(2*T9/.190)),nap=(s,z,off=0)=>{const a=abs(s),g=s<0?-1:1,t9=(a-W+R9)/R9,pli=sin(z*17+g*1.3)*.5+sin(z*31+g)*.3;let p,n;if(t9<=0){p=[s,.560+.020*(1-(s/W)**2)+(defait?.034*sin(s*7+z*3)*sin(z*5+1):0),z];n=[s*.08,1,0]}else if(t9<PI/2){p=[g*(W-R9+R9*sin(t9)),.560-R9*(1-cos(t9)),z];n=[g*sin(t9),cos(t9),0]}else{const d=a-(W-R9)-R9*PI/2;p=[g*(W+.016*d/.175+.020*pli*d/.175),.560-R9-d*(1+.05*pli),z];n=[g,.10,0]}
  const f=clamp((z1+.10-z)/.10);if(f>0&&t9<PI/2)p[1]-=.085*f*f;return {p:v13.plus(p,v13.un(n),off),n:v13.un(n)}}
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const S=u=>((i+u)/nx*2-1)*T9,ZZ=v=>mix(z0,z1,(j+v)/nz),c=C[carres==='damier'?(i+j)%2:carres==='raies'?i%C.length:(i+j*2)%C.length],m=nap(S(.5),ZZ(.5)).n;nappe13(M,2,2,(u,v)=>nap(S(u),ZZ(v),.013*(sin(PI*u)*sin(PI*v))**.6).p,c,g9.etoffe,{vers:m,uv:[2*T9/nx,(z0-z1)/nz],k:(u,v)=>.72+.36*(sin(PI*u)*sin(PI*v))**.5})
  if(carres!=='raies'&&(i+j)%2===0){const P=(a,b)=>{const q=nap(S(.5+a*.5),ZZ(.5-b*.5),.0135);return q};if(carres==='fleurs'){for(let k=0;k<4;k++){const h=k*PI/2+PI/4;tache15(M,[[sin(h-.5)*.18,cos(h-.5)*.18],[sin(h-.42)*.52,cos(h-.42)*.52],[sin(h)*.64,cos(h)*.64],[sin(h+.42)*.52,cos(h+.42)*.52],[sin(h+.5)*.18,cos(h+.5)*.18]],P,c2,{dz:.0016})}tache15(M,rond13(0,0,.17,6),P,C[(i+j*2+1)%C.length],{dz:.0030})}else tache15(M,[[0,.48],[.48,0],[0,-.48],[-.48,0]],P,c2,{dz:.0016})}}
 for(const s of [-1,1])galon13(M,Array.from({length:nz*2+1},(_,i)=>nap(s*(T9-.010),mix(z0,z1,i/nz/2),.002).p),.022,[s,.1,0],c2,g9.etoffe,{o:orn9.corde})
 // Le drap rabattu par-dessus, son ourlet et son jour brodé.
 const zr=z=>mix(z0+.030,z0-.165,z),li=lisere??C[0];nappe13(M,18,4,(u,v)=>{const s=(u*2-1)*(T9-.03),r=v<.18?.030*sin(v/.18*PI/2):.030-.012*(v-.18);return nap(s,zr(v)+(v>.9?.006*sin(s*23):0),r-(v<.02?.018:0)).p},drap,g9.etoffe,{vers:[0,1,0],k:(u,v)=>.88+.16*sin(PI*min(1,v*1.4))})
 for(const [v,q,o] of [[.70,.012,0],[.86,.022,orn9.losanges]])galon13(M,Array.from({length:19},(_,i)=>nap((i/18*2-1)*(T9-.034),zr(v),.030-.012*(v-.18)+.0024).p),q,Array.from({length:19},(_,i)=>nap((i/18*2-1)*(T9-.034),zr(v)).n),li,g9.etoffe,{o})
 for(let i=0;i<oreillers;i++){const q=oreillers>1?(i-.5)*w*.44:.0,W9=oreillers>1?w*.44:w*.80;coussin13(M,q,.500,Z-.245,W9,.40,.185,0xfbf6ea,{l:g9.etoffe,passe:null,creux:.36,n:9,carre:2.6,coins:.09,rx:.16,ry:oreillers>1?(i?.05:-.06):.03,pli:2.2});M.at(q,.500,Z-.245,oreillers>1?(i?.05:-.06):.03,()=>{const p=peau15(W9,.40,.185,.36,2.6);ourlet15(M,p,.86,.010,li)},{rx:.16})}}
// ---- S'asseoir ----------------------------------------------------------------------------------------------------------------------
// Le tabouret de trait : une selle creusée, trois pieds tournés qui s'écartent. h : le dessus.
const tabouret15=(M,x,z,{h=.46,r=.185,c=chene13,p=noyer13,coussin=null,motif='etoile',ry=0}={})=>M.at(x,0,z,ry,()=>{M.lathe(0,0,0,[[r*.80,h-.048],[r*.98,h-.040],[r*1.04,h-.022],[r*1.02,h-.006],[r*.94,h],[r*.55,h-.010],[0,h-.013]],c,g9.bois,16);for(let i=0;i<3;i++){const a=i*tau/3+.4,s=sin(a),k=cos(a);M.strand([[s*r*.56,h-.040,k*r*.56],[s*r*.70,h*.72,k*r*.70],[s*r*.80,h*.52,k*r*.80],[s*r*.86,h*.44,k*r*.86],[s*r*1.05,h*.12,k*r*1.05],[s*r*1.12,0,k*r*1.12]],[.017,.021,.026,.017,.021,.014],p,g9.bois,7)}for(let i=0;i<3;i++){const a=i*tau/3+.4,b=a+tau/3;M.strand([[sin(a)*r*.88,h*.38,cos(a)*r*.88],[sin(b)*r*.88,h*.38,cos(b)*r*.88]],()=>.009,p,g9.bois,5)}if(coussin!==null)coussin15(M,0,h-.014,0,r*1.75,r*1.75,.075,coussin,{motif,creux:.12,n:6,ry:.3,dessous:true})})
// La chaise : montants à pommeau, deux barrettes chantournées, une assise de paille ou un coussin. Face vers -z.
function chaise15(M,{h=.47,w=.42,d=.40,H=1.02,c=chene13,p=noyer13,coussin=null,motif='rose',c2=0xf3e2b8}={}){
 const X=w/2-.02,Z=d/2-.02;for(const s of [-1,1]){pied15(M,s*X,-Z,h-.020,.024,p,8);M.lathe(s*X,0,Z,[[.014,0],[.022,.012],[.018,.10],[.024,h*.5],[.018,h*.62],[.024,h-.03],[.022,h+.05],[.017,h+.16],[.023,h+.30],[.018,H-.05],[.026,H-.03],[.012,H]],p,g9.bois,8);pomme15(M,s*X,H-.004,Z,.026,c)
  M.strand([[s*X,h*.30,-Z],[s*X,h*.30,Z]],()=>.010,p,g9.bois,5)}M.strand([[-X,h*.30,0],[X,h*.30,0]],()=>.010,p,g9.bois,5)
 for(const [q,z] of [[-1,-Z],[1,Z]])pave13(M,0,h-.045,z,2*X-.03,.048,.022,p,g9.bois);for(const s of [-1,1])pave13(M,s*X,h-.045,0,.022,.048,2*Z-.03,p,g9.bois)
 // La paille tressée : quatre triangles, chacun dans son sens.
 {const y=h-.016,b=.020,A=[[-X-.012,-Z-.012],[X+.012,-Z-.012],[X+.012,Z+.012],[-X-.012,Z+.012]];for(let i=0;i<4;i++){const [a,e]=[A[i],A[(i+1)%4]];for(let j=0;j<5;j++){const u=j/5,v=(j+1)/5,m=(q,k)=>[mix(q[0],0,k),y+b*sin(k*1.4)*.6-(j%2?.001:0),mix(q[1],0,k)];M.color(j%2?0xc9a35a:0xdab872);facette9(M,j<4?[m(a,u),m(e,u),m(e,v),m(a,v)]:[m(a,u),m(e,u),m(e,1)],[0,1,0],[[0,u],[1,u],[1,v],[0,v]].slice(0,j<4?4:3),g9.etoffe)}}}
 for(const [y,e] of [[h+.22,.070],[H-.115,.085]])M.at(0,y,Z-.010,0,()=>decoupe13(M,miroir15([...souple15([[0,e*.62],[X*.35,e*.48],[X*.75,e*.30],[X-.012,e*.36]],2),[X-.012,-e*.36],...souple15([[X*.75,-e*.30],[X*.35,-e*.44],[0,-e*.30]],2)]),.018,c,{b:.004}));marque15(g9.bois,()=>motifs15.coeur(M,mur15(0,H-.110,Z-.0110,.052),poirier13,loupe13))
 if(coussin!==null)coussin15(M,0,h-.008,-.005,w-.01,d-.01,.080,coussin,{motif,c2,creux:.14,n:6,dessous:true})}
// Le fauteuil du coin du feu : dossier capitonné, bras sculptés, pieds galbés, une galette profonde. Face vers -z, l'assise à 0,46.
function fauteuil15(M,{c=0x8a2a2a,bois=noyer13,c2=0xe0b04c,motif=null,plaid=null}={}){
 const v=g9.velours;for(const s of [-1,1]){galbe13(M,s*.335,-.300,.285,bois,{r:.036,n:7,a:s*.55});M.strand([[s*.315,.30,.290],[s*.325,.14,.330],[s*.335,0,.385]],[.030,.024,.017],bois,g9.bois,7)}
 M.at(0,0,-.342,0,()=>decoupe13(M,miroir15([[0,.345],[.345,.345],[.345,.255],...souple15([[.300,.235],[.190,.250],[.105,.215],[0,.190]],2)]),.030,bois,{b:.006}));coquille13(M,0,.262,-.346,.050,{c:poirier13,l:g9.bois,n:7});for(const s of [-1,1])pave13(M,s*.350,.295,0,.034,.095,.640,bois,g9.bois);pave13(M,0,.295,.318,.68,.095,.034,bois,g9.bois)
 M.box(0,.372,-.010,.665,.070,.625,c,v,{soft:.24});coussin13(M,0,.388,-.030,.640,.600,.150,c,{creux:.20,n:9,carre:3.2,coins:.03});if(motif)M.at(0,.388,-.030,0,()=>motifs15[motif](M,peau15(.64,.60,.15,.20,3.2),c2,0xf3e2b8,.62))
 // Le dossier : une forme creuse qui penche, capitonnée devant, tendue derrière, dans un cadre mouluré à fleuron.
 const W=.315,H=.74,y0=.44,F=(u,q)=>{const a=(u*2-1),y=q*H*(1+.055*(1-a*a)*q),x=a*W*(1-.07*q);return {p:[x,y0+y,.215+.150*q-.045*a*a*(1-q*.4)],n:v13.un([a*.22,.18,-1])}};capiton13(M,(u,q)=>F(u,q),6,6,.050,c,{f:2,bouton:c2,rb:.0095});nappe13(M,6,4,(u,q)=>{const {p,n}=F(u,q);return v13.plus(p,n,-.050)},c,v,{vers:[0,0,1]})
 {const B=[];for(let i=0;i<=4;i++)B.push(F(0,i/4).p);for(let i=1;i<=8;i++)B.push(F(i/8,1).p);for(let i=3;i>=0;i--)B.push(F(1,i/4).p);membre13(M,B.map(p=>[p[0]*1.055,p[1]+.004,p[2]+.018]),.024,.032,bois,g9.bois,7,{p:2.6,S:[0,0,1],bouts:'ab'});clous13(M,B.map(p=>[p[0]*.985,p[1]-.012,p[2]-.004]),[0,.12,-1],{pas:.046,r:.0070})}
 const t9=F(.5,1).p;coquille13(M,0,t9[1]+.030,t9[2]+.002,.062,{c:poirier13,l:g9.bois,n:7});for(const s of [-1,1])volute13(M,s*.100,t9[1]+.026,t9[2]+.002,.024,{c:poirier13,l:g9.bois,e:.007,sens:-s,n:8,q:4})
 // Les bras : ils partent du dossier, s'arrondissent et finissent en volute ; une manchette de velours pour le coude.
 for(const s of [-1,1]){const A=courbe29([[s*.318,.735,.255],[s*.365,.715,.100],[s*.385,.690,-.120],[s*.372,.668,-.285]],4);membre13(M,A,u=>.024+.006*sin(PI*u),.020,bois,g9.bois,7,{p:2.8,S:[1,0,0],bouts:'b'});M.lathe(s*.370,.652,-.300,[[.012,-.030],[.034,-.026],[.038,0],[.034,.026],[.012,.030]],bois,g9.bois,10,{rz:PI/2});for(const u of [-1,1])clou13(M,[s*.370+u*.030,.652,-.300],[u,0,0],.012,or13b,g9.metal,7);M.strand(courbe29([[s*.368,.650,-.275],[s*.378,.540,-.215],[s*.352,.430,-.250],[s*.345,.335,-.290]],3),u=>.024-.004*sin(PI*u),bois,g9.bois,7)
  nappe13(M,6,4,(u,q)=>{const i=mix(.16,.72,u),P=long13(A,i).p,h=(q-.5)*PI*.92;return [P[0]+sin(h)*.040,P[1]+.014+cos(h)*.030*sin(PI*clamp(u*1.0,.06,.94))**.35,P[2]]},c,v,{vers:[0,1,0],k:(u,q)=>.80+.26*sin(PI*q)})}
 if(plaid)plaid15(M,plaid)}
// Un plaid jeté sur le dossier : il coule devant, il retombe derrière, frangé.
const plaid15=(M,{c=0x3f5f7a,c2=0xe9d7b0,x=.10,w=.34,y=1.245,z=.355,av=.52,ar=.40}={})=>{const L9=av+ar,f=(u,v)=>{const s=v*L9-av,a=(u-.5)*w,o=.012*sin(a*34+v*3);if(s<-.05)return [x+a*(1+.10*(-s)),y+s*.985,z-.115+(s+.05)*.165-.010+o];if(s>.05)return [x+a*(1+.06*s),y-s,z+.055+o*.8];const h=s/.05*PI/2;return [x+a,y+.024+.012*cos(h),z-.030+.085*sin(h)*1.0]};nappe13(M,8,16,f,c,g9.etoffe,{vers:[0,.6,-1],dos:.004,cdos:mixColor(c,0,.2)});for(const u of [.12,.30,.70,.88]){const P=[],N=[];for(let i=0;i<=16;i++){const p=f(u,i/16),q=f(min(1,u+.03),i/16),r=f(u,min(1,i/16+.03)),o=f(u,max(0,i/16-.03)),n=v13.un(v13.croix(v13.moins(q,p),v13.moins(r,o))),s=i/16*L9-av;P.push(p);N.push(v13.dot(n,[0,.4,s<.02?-1:1])<0?n.map(v=>-v):n)}galon13(M,P,u<.2||u>.8?.026:.011,N,c2,g9.etoffe,{dz:.0024})}frange13(M,[f(0,0),f(.5,0),f(1,0)],.045,{c:c2,c2:c,N:[0,.1,-1],pas:.018,tete:0})}
// ---- La lumière ----------------------------------------------------------------------------------------------------------------------
// Rien ici n'éclaire : la cire, la mèche et la flamme de flammes12 suffisent. Un huchier (chezeux.js) note où naît chaque flamme ; feux15 les allume toutes d'un seul dessin.
const bougie15=(M,x,y,z,{h=.13,r=.016,pied='laiton',c=0xd9a441,n=1}={})=>{if(pied==='laiton'){M.lathe(x,y,z,[[.066,0],[.068,.006],[.058,.012],[.026,.018],[.014,.032],[.020,.046],[.012,.060],[.024,.070],[.046,.074],[.050,.082],[.030,.080],[.022,.100],[.019,.100]],c,g9.metal,12);M.strand(courbe29([[x+.052,y+.010,z],[x+.096,y+.016,z],[x+.098,y+.046,z],[x+.050,y+.014,z]],3),()=>.0048,c,g9.metal,5);return feu15(M,x,cire13(M,x,y+.088,z,h,r,n),z)}
 if(pied==='terre'){M.lathe(x,y,z,[[.050,0],[.070,.008],[.074,.024],[.064,.022],[.030,.012],[r,.012]],c,g9.email,12);return feu15(M,x,cire13(M,x,y+.012,z,h,r,n),z)}return feu15(M,x,cire13(M,x,y,z,h,r,n),z)}
// Le lustre : une roue de chêne cerclée de fer, un moyeu tourné, quatre chaînes qui se rejoignent, des cierges qui ont coulé. y : la roue ; haut : le plafond.
function lustre15(M,x,y,z,{r=.55,n=6,bois=noyer13,fer=0x4a4652,haut=y+.9,bob=0xd9a441}={}){
 const F=[];M.lathe(x,y,z,[[r-.052,-.030],[r+.010,-.030],[r+.018,-.018],[r+.018,.018],[r+.010,.030],[r-.052,.030],[r-.058,0],[r-.052,-.030]],bois,g9.bois,28);for(const q of [-.017,.017])M.lathe(x,y+q,z,[[r+.019,-.006],[r+.024,0],[r+.019,.006]],fer,g9.metal,28);for(let i=0;i<16;i++){const a=(i+.5)*tau/16;clou13(M,[x+sin(a)*(r+.018),y,z+cos(a)*(r+.018)],[sin(a),0,cos(a)],.0085,bob,g9.metal,5)}
 for(let i=0;i<2;i++)pave13(M,x,y-.004*i,z,2*r-.07,.040,.050,bois,g9.bois,{ry:i*PI/2+PI/4});M.lathe(x,y,z,[[0,-.120],[.018,-.112],[.046,-.070],[.026,-.044],[.078,-.026],[.082,.020],[.040,.036],[.026,.090],[.034,.120],[.014,.150]],bois,g9.bois,12);M.lathe(x,y,z,[[.016,.146],[.024,.156],[.016,.168]],fer,g9.metal,9)
 const Y=min(haut-.10,y+.46);for(let i=0;i<4;i++){const a=i*PI/2,s=sin(a),k=cos(a);M.strand([[x+s*(r-.02),y+.028,z+k*(r-.02)],[x+s*r*.52,mix(y,Y,.44),z+k*r*.52],[x+s*.022,Y,z+k*.022]],()=>.0065,fer,g9.metal,5);M.ball(x+s*(r-.02),y+.036,z+k*(r-.02),.015,.015,.015,fer,g9.metal,6)}M.lathe(x,Y+.004,z,[[.026,-.010],[.034,0],[.026,.010],[.018,0],[.026,-.010]],fer,g9.metal,12);if(haut-Y>.06)chaine9b(M,x,Y+.01,haut,z,fer,.030)
 for(let i=0;i<n;i++){const a=(i+.5)*tau/n,X=x+sin(a)*(r-.022),Z=z+cos(a)*(r-.022);M.lathe(X,y,Z,[[.014,.028],[.012,.040],[.034,.050],[.048,.060],[.044,.064],[.022,.058],[.022,.074],[.019,.074]],bob,g9.metal,7);F.push(feu15(M,X,cire13(M,X,y+.062,Z,.088+.022*((i*5)%3),.0185,i+1),Z))}return F}
// La lanterne de fer : un socle, quatre montants, des vitres qui retiennent la lueur, un chapeau percé, l'anneau. Rend sa flamme.
function lanterne15(M,x,y,z,{s=1,c=0x3a3640,ry=0,vitre=0xe8a24a,laiton=0xc98f3c}={}){let f=null;M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.088,0],[.092,.010],[.080,.022],[.074,.026],[0,.026]],c,g9.metal,8,{from:PI/8});for(let i=0;i<4;i++){const a=i*PI/2+PI/4,X=sin(a)*.074,Z=cos(a)*.074;M.strand([[X,.022,Z],[X,.214,Z]],()=>.0068,c,g9.metal,5)}for(let i=0;i<4;i++)M.at(0,0,0,i*PI/2,()=>{face13(M,[[-.050,.030,-.0505],[.050,.030,-.0505],[.050,.206,-.0505],[-.050,.206,-.0505]],[0,0,-1],[[-.05,-.09],[.05,-.09],[.05,.09],[-.05,.09]],vitre,g9.lueur,{k:[.62,.62,.30,.30]});M.strand([[-.050,.118,-.054],[.050,.118,-.054]],()=>.0032,c,g9.metal,4)})
  M.lathe(0,.206,0,[[.094,0],[.098,.010],[.070,.040],[.036,.072],[.030,.094],[.040,.104],[.022,.126],[0,.132]],laiton,g9.metal,8,{from:PI/8});M.lathe(0,.362,0,[[.026,0],[.031,-.0045],[.036,0],[.031,.0045],[.026,0]],c,g9.metal,10,{rx:PI/2});M.lathe(0,.026,0,[[.026,0],[.024,.014],[.020,.060],[.012,.064],[0,.062]],0xf6e6c4,g9.corne,8);f=feu15(M,0,.092,0,.8)},{s});return f}
const feux15=(g,F,h=.050)=>{if(F.length)flammes12(g,F,h)} // F : dans le repère de g
// ---- Les tapis ------------------------------------------------------------------------------------------------------------------------
const anneau15=(M,r0,r1,y,c,n=36,l=g9.etoffe,o=0)=>{if(!o)return M.lathe(0,0,0,[[r0,y],[r1,y]],c,l,n);const R9=(r0+r1)/2,w=abs(r0-r1),P=Array.from({length:n+1},(_,i)=>[sin(i*tau/n)*R9,y,cos(i*tau/n)*R9]);galon13(M,P,w,[0,1,0],c,l,{o,ferme:true})}
// Le tapis rond : bords épais, une ronde de fleurs entre deux filets, une rose au milieu, des franges qui ne tombent pas toutes pareil.
function rond15(M,x,z,r,{fond=0x7a2430,bord=0x24365f,fil=0xe0b04c,clair=0xf0dfb8,motif='rose',ronde='coeur',n=9,y=0,ry=0}={}){M.at(x,y,z,ry,()=>{
 M.lathe(0,0,0,[[r,0],[r+.004,.007],[r-.008,.016]],bord,g9.etoffe,36);anneau15(M,r-.006,r*.90,.0162,bord);anneau15(M,r*.905,r*.875,.0174,fil);anneau15(M,r*.876,r*.52,.0180,fond);anneau15(M,r*.535,r*.50,.0192,fil,36,g9.etoffe);anneau15(M,r*.502,.001,.0200,bord);for(let i=0;i<40;i++){const a=(i+.5)*tau/40;tache15(M,[[sin(a-.045)*r*.950,cos(a-.045)*r*.950],[sin(a)*r*.978,cos(a)*r*.978],[sin(a+.045)*r*.950,cos(a+.045)*r*.950],[sin(a)*r*.922,cos(a)*r*.922]],plat15(0,.0166,0,1),i%2?fil:clair,{dz:.0010})}
 for(let i=0;i<n;i++){const a=i*tau/n,p=plat15(sin(a)*r*.70,.0186,cos(a)*r*.70,r*.150,a);motifs15[ronde](M,p,i%2?clair:fil,i%2?fil:0xb8483a,.92);const b=a+PI/n;tache15(M,[[0,-.045],[.026,0],[0,.045],[-.026,0]].map(([u,v])=>[u*cos(b)+v*sin(b)+sin(b)*.70,-u*sin(b)+v*cos(b)+cos(b)*.70]),plat15(0,.0186,0,r),fil,{dz:.0012})}
 motifs15[motif](M,plat15(0,.0206,0,r*.46),clair,fil,.95);M.color(clair);for(let i=0;i<96;i++){const a=(i+.5)*tau/96,s=sin(a),k=cos(a),q=.018+.007*((i*7)%3),t9=.012*sin(i*3.1);facette9(M,[[(r-.004)*s-.022*k,.009,(r-.004)*k+.022*s],[(r-.004)*s+.022*k,.009,(r-.004)*k-.022*s],[(r+q+.030)*sin(a+t9)+.015*k,.004,(r+q+.030)*cos(a+t9)-.015*s],[(r+q+.030)*sin(a+t9)-.015*k,.004,(r+q+.030)*cos(a+t9)+.015*s]],[0,1,0],[[-.01,0],[.01,0],[.01,.07],[-.01,.07]],g9.etoffe,i%3?1:.86)}})}
// Le tapis long, celui de l'atelier (tapis29), posé où l'on veut, avec ses motifs brodés.
const tapis15=(M,x,z,w,d,{ry=0,fond=0x7a2430,bord=0x24365f,fil=0xe0b04c,frange=0xf0dfb8,motifs=[],y=0,c=0xf0dfb8,c2=0xe0b04c,s=.24,semis=true}={})=>M.at(x,y,z,ry,()=>tapis29(M,w,d,{fond,bord,fil,frange,semis:(M,X,Z)=>{motifs.forEach((m,i)=>motifs15[m](M,plat15((i-(motifs.length-1)/2)*2*X/motifs.length,.0236,0,s),c,c2,1));if(semis){const nx=max(3,Math.round(X*2/.26));for(let i=0;i<nx;i++)for(const q of [-1,1])losange29(M,-X+(i+.5)*2*X/nx,q*(Z-.055),.030,.040,.0245,i%2?fil:frange)}}}))
// Le cercle d'entraînement : peint à la brosse sur les planches, usé là où l'on se bat. bois : le ton du plancher, qui revient sous la peinture.
function cercle15(M,x,z,R9,{c=0xefe2c4,c2=0xa8382c,c3=0xd9a441,bois=0xa9743c,ry=0,graine=5,etoile=true}={}){const r=dice(graine),l=g9.mat,y=.0045,B=tons13(bois),trait=(P,w,c9,use=.18)=>{const n=P.length,A=tons13(c9),ph=r(tau),U=P.map((p,i)=>clamp(use+.20*sin(i*.55+ph)*sin(i*.23+ph*2)+r(-.10,.16))),m=M.n;M.color(c9);for(let i=0;i<n;i++){const a=P[max(0,i-1)],b=P[min(n-1,i+1)],L=hypot(b[0]-a[0],b[1]-a[1])||1,nx=-(b[1]-a[1])/L,nz=(b[0]-a[0])/L,q=w*(1-.55*U[i]*U[i]+r(-.05,.05));for(const s of [-1,1]){peindre13(M,A,B,min(.92,U[i]*(s>0?1.25:.9)),s>0?.95:1.03);M.vert(P[i][0]+nx*q*s,y,P[i][1]+nz*q*s,0,1,0,i*.05,s*w,l)}}for(let i=0;i<n-1;i++){if(min(U[i],U[i+1])>.60)continue;const e=m+i*2;facette13(M,e,e+1,e+3);facette13(M,e,e+3,e+2)}},rond=(q,n,a0=0,a1=tau)=>Array.from({length:n+1},(_,i)=>{const a=mix(a0,a1,i/n);return [sin(a)*q,cos(a)*q]})
 M.at(x,0,z,ry,()=>{trait(rond(R9,80),.034,c,.20);trait(rond(R9-.105,72),.012,c2,.26);
  // Les deux lignes de garde, les marques des pieds, huit pointes au bord.
  for(const s of [-1,1]){trait([[-.40,s*.46],[-.14,s*.46],[.14,s*.46],[.40,s*.46]],.022,c,.20);for(const q of [-1,1])trait([[q*.10,s*.60],[q*.13,s*.68],[q*.15,s*.80]],.030,c2,.30)}
  for(let i=0;i<8;i++){const a=i*PI/4,s=sin(a),k=cos(a),q=i%2?.10:.17;M.color(mixColor(i%2?c3:c2,bois,r(.05,.30)));facette9(M,[[s*(R9-.17-q),y+.0008,k*(R9-.17-q)],[s*(R9-.145)+k*.050,y+.0008,k*(R9-.145)-s*.050],[s*(R9-.145)-k*.050,y+.0008,k*(R9-.145)+s*.050]],[0,1,0],[[0,q],[.05,0],[-.05,0]],l)}
  if(etoile)for(let i=0;i<8;i++){const a=i*PI/4,q=(h,R0)=>[sin(h)*R0,y+.0004,cos(h)*R0],L=i%2?.17:.27;for(const s of [-1,1]){M.color(mixColor(s>0?c:c3,bois,r(.10,.42)));facette9(M,[q(0,0),q(a,L),q(a+s*PI/8,.085)],[0,1,0],[[0,0],[.1,.1],[.1,0]],l)}}
  // Des éraflures de semelle, à moitié effacées.
  for(let i=0;i<9;i++){const a=r(tau),q=r(.3,R9*.85),b=r(tau),L=r(.06,.15);trait([[sin(a)*q,cos(a)*q],[sin(a)*q+sin(b)*L*.5,cos(a)*q+cos(b)*L*.5],[sin(a)*q+sin(b+.4)*L,cos(a)*q+cos(b+.4)*L]],.010,0x4a3022,.45)}})}
// ---- Écrire, dessiner -----------------------------------------------------------------------------------------------------------------
// Une main d'écolier : chaque lettre en quelques traits, sur une grille de 4 sur 6. Le trait reste vivant, jamais deux fois la même épaisseur.
const alphabet15={A:'00 26 40|13 33',B:'00 06 36 45 33 03|33 42 40 00',C:'45 26 04 02 20 41',D:'00 06 26 44 42 20 00',E:'46 06 00 40|03 33',F:'46 06 00|03 33',G:'45 26 04 02 20 41 43 23',H:'00 06|40 46|03 43',I:'20 26',J:'36 32 10 01',K:'00 06|46 03 40',L:'06 00 40',M:'00 06 23 46 40',N:'00 06 40 46',O:'20 02 04 26 44 42 20',P:'00 06 36 45 44 33 03',Q:'20 02 04 26 44 42 20|22 40',R:'00 06 36 45 44 33 03|23 40',S:'45 26 05 04 42 41 20 01',T:'06 46|26 20',U:'06 02 20 42 46',V:'06 20 46',W:'06 10 23 30 46',X:'00 46|06 40',Y:'06 23 46|23 20',Z:'06 46 00 40',0:'20 02 04 26 44 42 20',1:'04 26 20',2:'05 26 45 44 00 40',3:'05 26 45 33 42 20 01',4:'30 36 02 42',5:'46 06 04 33 42 20 01',6:'45 26 03 02 20 42 33 03',7:'06 46 20',8:'23 04 26 44 23 02 20 42 23',9:'01 20 43 44 26 04 13 43','!':'26 22|20 21','?':'05 26 45 44 23 22|20 21','+':'22 24|13 33','-':'13 33',':':'21 22|24 25','.':'20 21','’':'26 14',',':'21 10'}
const craie15=(M,P,z,w=.007,c=0xf2eee2,l=g9.mat)=>pinceau13(M,P.length>2?souple15(P,2):P,u=>w*(.66+.34*sin(u*21+P[0][0]*47+P[0][1]*31)),c,z,{g:l,k:1})
const trait15=(M,P,z,w=.007,c=0xf2eee2,l=g9.mat)=>pinceau13(M,P,u=>w*(.72+.28*sin(u*19+P[0][0]*53)),c,z,{g:l})
// Le texte se lit de la gauche vers la droite de celui qui regarde, donc vers -x. (x,y) : le bas de la première lettre ; h : la hauteur. Rend sa longueur.
const ecrit15=(M,T9,x,y,h,z,{w=h*.055,c=0xf2eee2,l=g9.mat,pas=.86,penche=.06,tremble=.05}={})=>{let X=x;const u=h/6;for(const ch of T9.toUpperCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')){const G=alphabet15[ch];if(G)G.split('|').forEach((t9,j)=>trait15(M,t9.split(' ').map((q,i)=>{const a=+q[0],b=+q[1];return [X-(a+b*penche+tremble*sin(a*5+b*3+X*40+i))*u,y+(b+tremble*2*sin(a*3+b*7+X*31))*u]}),z,w,c,l));X-=(ch===' '?3:'I1!:.,’'.includes(ch)?3.2:5.4)*u*pas+(ch==='M'||ch==='W'?.4*u:0)}return x-X}
// Un paquet de cinq bâtons, comme on compte à la craie.
const baton15=(M,x,y,h,z,n,{c=0xf2eee2,w=.006}={})=>{for(let i=0;i<n;i++){const g=floor(i/5),k=i%5,X=x-g*h*1.02-k*h*.17;if(k<4)trait15(M,[[X+.006*sin(i*3),y],[X-.004*sin(i*5),y+h]],z,w,c);else trait15(M,[[X+h*.80,y+h*.14],[X-h*.02,y+h*.84]],z,w,c)}}
// Le tableau : une ardoise poudrée, un cadre mouluré, sa tablette, les craies et le chiffon. fn(M,z) y dessine.
function tableau15(M,x,y,z,w,h,fn,{bois=noyer13,ardoise=0x26332f}={}){M.at(x,y,z,0,()=>{const X=w/2,Y=h/2;face13(M,[[-X,-Y,-.012],[X,-Y,-.012],[X,Y,-.012],[-X,Y,-.012]],[0,0,-1],[[-X,-Y],[X,-Y],[X,Y],[-X,Y]],ardoise,g9.mat);const r=dice(17);for(let i=0;i<7;i++){const a=r(-X*.72,X*.72),b=r(-Y*.66,Y*.66),q=r(.10,.24),e=r(.35,.6),t9=r(-.5,.5);aplat13(M,Array.from({length:12},(_,j)=>{const v=j*tau/12,u=sin(v)*q*1.7,k=cos(v)*q*e;return [clamp(a+u*cos(t9)-k*sin(t9),-X,X),clamp(b+u*sin(t9)+k*cos(t9),-Y,Y)]}),mixColor(ardoise,0xffffff,.075),-.0124-.0001*i,{g:g9.mat,c2:ardoise})}
 cadre13(M,0,0,0,rect13(w,h),[[.062,0],{c:bois,l:g9.bois},[.062,.020],{c:bois,l:g9.bois,k:1.08},[.050,.034],[.022,.034],{c:mixColor(bois,0xffe2b0,.22),l:g9.bois,o:orn9.corde},[.008,.026],{c:bois,l:g9.bois,k:.8},[-.004,.010]]);for(const s of [-1,1])for(const q of [-1,1])clou13(M,[s*(X+.036),q*(Y+.036),-.034],[0,0,-1],.012,or13b,g9.metal,6)
 pave13(M,0,-Y-.066,-.050,w*.72,.016,.076,bois);listel15(M,0,-Y-.058,-.086,w*.72,.018,.008,bois);[[.20,0xf6f2e6,.075],[.13,0xe8a0a0,.050],[.075,0xf0d070,.062],[-.24,0x9cc4e0,.040]].forEach(([u,c,L],i)=>M.lathe(u*w,-Y-.050,-.048+.012*(i%2),[[.0085,-L/2],[.0092,L/2-.004],[.006,L/2]],c,g9.mat,7,{rz:PI/2,ry:.2*sin(i*2)}));coussin13(M,-w*.10,-Y-.058,-.046,.115,.055,.036,0x9a8a74,{passe:null,l:g9.etoffe,n:4})
 fn?.(M,-.0145)})}
// Un livre ouvert, posé à plat, le bas vers -z : reliure de cuir, deux cahiers bombés, des lignes, une lettrine, un signet. w : une page ; d : sa hauteur.
function livre15(M,x,y,z,{ry=0,rx=0,rz=0,w=.20,d=.27,cuir=0x7a2420,page=0xf4e8cc,encre=0x4a3a34,lettre=0xb8332c,signet=0xc52323,lignes=9,image=null}={}){M.at(x,y,z,ry,()=>{
 for(const s of [-1,1])pave13(M,s*(w*.5+.006),.005,0,w+.016,.010,d+.024,cuir,g9.cuir,{b:.003});M.lathe(0,.006,0,[[.013,-d/2-.010],[.015,0],[.013,d/2+.010]],cuir,g9.cuir,8,{rx:PI/2})
 const Y=u=>.012+.030*sin(PI*min(1,u*.86+.10))**.75;for(const s of [-1,1]){const f=(u,v)=>[s*u*w,Y(u)+.0015*sin(v*9+s)*u,(v-.5)*d];nappe13(M,7,2,f,page,g9.mat,{k:(u,v)=>.70+.34*min(1,u*3)});for(const q of [0,1])face13(M,[0,.18,.42,.70,1].map(u=>f(u,q)).concat([[s*w,.010,(q-.5)*d],[0,.010,(q-.5)*d]]),[0,0,q?1:-1],[[0,0],[.03,.03],[.08,.03],[.14,.03],[.2,.02],[.2,0],[0,0]],mixColor(page,0x9a7a4a,.32),g9.mat);face13(M,[f(1,0),f(1,1),[s*w,.010,d/2],[s*w,.010,-d/2]],[s,0,0],[[0,.02],[.27,.02],[.27,0],[0,0]],mixColor(page,0x9a7a4a,.32),g9.mat)
  // Celui qui lit est du côté de -z : la première page est à sa gauche, donc vers +x.
  const p=(a,b)=>{const u=clamp(s>0?1-a:a),v=clamp(1-b),P=f(u,v),e=.03,t9=v13.moins(f(min(1,u+e),v),f(max(0,u-e),v));return {p:P,n:v13.un([-t9[1]*Math.sign(t9[0]||1),abs(t9[0]),0])}},g=s>0;if(image&&!g){image(M,(a,b)=>p(.5+a*.42,.5+b*.42))}else for(let i=0;i<lignes;i++){const b=.10+.82*i/lignes,a0=g&&i<3?.36:.12,a1=.88-((i*37+(g?5:11))%7)*.035;fil15(M,[0,1,2,3].map(k=>[mix(a0,a1,k/3),b]),p,.0034,encre,{l:g9.mat,dz:.0012})}
  if(g){tache15(M,[[.12,.07],[.31,.07],[.31,.30],[.12,.30]],p,lettre,{l:g9.mat,dz:.0014});tache15(M,[[.165,.12],[.265,.12],[.215,.26]],p,0xf0c65a,{l:g9.metal,dz:.0022})}}
 galon13(M,[[.004,Y(.02)+.004,d*.46],[.008,Y(.05)+.004,0],[.012,Y(.05)+.004,-d*.48],[.018,.010,-d*.56],[.022,-.012,-d*.62]],.010,[0,1,-.1],signet,g9.etoffe,{dz:.001})},{rx,rz})}
// Le lutrin : trois pieds chantournés, une colonne torse, un pupitre penché, son livre, un bras de laiton pour la chandelle. Rend sa flamme.
function lutrin15(M,x,z,ry,{h=1.06,bois=noyer13,clair=chene13,livre={}}={}){let f=null;M.at(x,0,z,ry,()=>{for(let i=0;i<3;i++)M.at(0,0,0,i*tau/3+PI,()=>M.at(-.020,0,0,PI/2,()=>decoupe13(M,[[.020,.20],...souple15([[.075,.150],[.130,.075],[.205,.050],[.245,.030]],2),[.262,.012],[.255,0],[.190,0],...souple15([[.150,.030],[.090,.060],[.020,.070]],2)],.040,bois,{b:.005})));M.lathe(0,0,0,[[.030,.055],[.046,.075],[.046,.20],[.030,.225],[.050,.250],[.050,.268],[.026,.290]],bois,g9.bois,12);M.lathe(0,0,0,[[.024,.285],[.034,.325],[.040,.385],[.036,.450],[.024,.530],[.018,.600],[.030,.612],[.030,.630],[.018,.642],[.021,.720],[.018,h-.172]],clair,g9.bois,11);M.lathe(0,h-.185,0,[[.026,0],[.046,.020],[.030,.036],[.036,.060],[.058,.090],[.030,.110],[.030,.150]],bois,g9.bois,12)
  M.at(0,h,-.010,0,()=>{pave13(M,0,0,0,.56,.026,.40,bois,g9.bois);for(const s of [-1,1])pave13(M,s*.272,.012,0,.020,.018,.40,clair,g9.bois);pave13(M,0,.026,-.196,.56,.052,.022,clair,g9.bois);frise12(M,0,.022,-.2076,.50,.030,orn9.feuilles,clair,g9.bois);livre15(M,0,.014,.006,{w:.225,d:.315,...livre})},{rx:-.52});
  M.strand(courbe29([[.250,h-.050,-.05],[.330,h-.060,-.04],[.365,h-.010,-.03],[.360,h+.040,-.03]],3),()=>.0055,0xd9a441,g9.metal,5);const [X,Y,Z]=[.360,h+.044,-.03];M.lathe(X,Y,Z,[[.010,0],[.036,.010],[.040,.016],[.018,.014],[.017,.030],[.014,.030]],0xd9a441,g9.metal,10);f=feu15(M,X,cire13(M,X,Y+.020,Z,.115,.0145,3),Z)});return f}
// ---- Pendre, ranger -------------------------------------------------------------------------------------------------------------------
// La patère : une planche moulurée, des pommeaux tournés. x=0 au milieu ; y : les pommeaux ; L : où ils sont.
const patere15=(M,x,y,z,w,L,{bois=noyer13,clair=chene13}={})=>M.at(x,y,z,0,()=>{decoupe13b15(M,w,bois);for(const u of L){M.lathe(u,-.010,-.024,[[.020,0],[.024,.008],[.012,.016],[.010,.055],[.013,.066],[.024,.078],[.026,.090],[.018,.104],[0,.110]],clair,g9.bois,7,{rx:-PI/2})}})
const decoupe13b15=(M,w,c)=>{M.at(0,0,-.024,0,()=>decoupe13(M,miroir15([...souple15([[0,.085],[w*.10,.074],[w*.22,.056],[w*.40,.060],[w/2-.03,.052]],2),[w/2,.040],[w/2,-.052],[0,-.060]]),.024,c,{b:.005,dos:false}))}
// Un vêtement au clou : une cape qui tombe en plis, son col, sa doublure. (x,y,z) : le pommeau.
const cape15=(M,x,y,z,{w=.44,h=1.0,c=0x2f5f7a,d=0xe0b04c,plis=4,col=true,biais=0}={})=>{const f=(u,v)=>{const a=u*2-1,W=mix(.050,w/2,min(1,v*1.5)**.62)*(1-.10*v*v),e=.012+.034*min(1,v*1.8),k=cos(a*PI*plis+v*1.1);return [x+a*W+biais*v*.12+.012*sin(v*5+a*2),y+.012-v*h*(1-.05*a*a),z-.030-.020*(1-v)*(1-a*a)-e*(.5+.5*k)*(1-.55*abs(a))]};nappe13(M,plis*5,7,f,c,g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.70+.34*(.5+.5*cos((u*2-1)*PI*plis+v*1.1))});galon13(M,Array.from({length:plis*5+1},(_,i)=>f(i/plis/5,.965)),.040,Array.from({length:plis*5+1},()=>[0,0,-1]),d,g9.etoffe,{dz:.005});if(col){M.lathe(x,y-.012,z-.052,[[.030,-.030],[.050,-.012],[.054,.010],[.040,.026]],d,g9.velours,10,{sz:.55});clou13(M,[x,y-.030,z-.086],[0,0,-1],.012,or13b,g9.metal,7)}}
// Un chapeau de feutre, son ruban, sa plume. Penché comme on le jette.
const chapeau15=(M,x,y,z,{c=0x5a4632,ruban=0xa8322c,plume=0xf0e2c0,rx=0,ry=0,rz=0,s=1}={})=>M.at(x,y,z,ry,()=>{M.lathe(0,0,0,[[.196,.018],[.206,.022],[.200,.030],[.150,.018],[.108,.016],[.106,.040],[.102,.090],[.086,.122],[.050,.128],[.030,.112],[0,.108]],c,g9.velours,16,{sx:1.02,sz:.94});M.lathe(0,0,0,[[.1095,.022],[.1105,.034],[.1075,.052]],ruban,g9.etoffe,16,{sx:1.02,sz:.94});if(plume!==null&&typeof plume13==='function')plume13(M,[[.100,.034,-.030],[.140,.110,.020],[.130,.190,.090],[.060,.230,.160]],.030,plume)},{rx,rz,s})
// Un panier d'osier : brins croisés, bord tressé, une anse si l'on veut.
const panier15=(M,x,y,z,{r=.20,h=.20,c=0xb98a4c,c2=0x8f6534,anse=false,n=16}={})=>{for(let j=0;j<6;j++){const u=j/6,v=(j+1)/6,R9=q=>r*mix(.76,1,q**.7);for(let i=0;i<n;i++){const a=i*tau/n,b=(i+1)*tau/n,k=(i+j)%2,e=k?.010:.002,P=(h9,q,o)=>[x+sin(h9)*(R9(q)+o),y+q*h,z+cos(h9)*(R9(q)+o)],m=(a+b)/2;M.color(k?c:c2);facette9(M,[P(a,u,.001),P(m,u,e),P(m,v,e),P(a,v,.001)],[sin(a-.1),-.1,cos(a-.1)],[[0,0],[.03,0],[.03,.03],[0,.03]],g9.etoffe,[.72,.86,1.04,.90]);facette9(M,[P(m,u,e),P(b,u,.001),P(b,v,.001),P(m,v,e)],[sin(b+.1),-.1,cos(b+.1)],[[0,0],[.03,0],[.03,.03],[0,.03]],g9.etoffe,[.86,.72,.90,1.04])}}M.lathe(x,y+h,z,[[r-.012,-.004],[r+.014,-.010],[r+.018,.004],[r+.002,.016],[r-.014,.006],[r-.012,-.004]],c,g9.etoffe,n);M.lathe(x,y+h,z,[[r-.012,0],[r*.76,-h+.010],[0,-h+.012]],c2,g9.etoffe,n);if(anse)M.strand(Array.from({length:9},(_,i)=>{const a=PI*i/8;return [x+cos(a)*r,y+h+sin(a)*r*1.15,z]}),()=>.013,c,g9.etoffe,6)}
// Un rouleau de corde, son bout qui traîne.
const corde15=(M,x,y,z,{r=.17,e=.021,n=5,c=0xc7a56c}={})=>{for(let i=0;i<n;i++){const q=r-(i%2)*.014-.006*((i*3)%4),Y=y+e*(1+i*1.52);M.lathe(x+.008*sin(i*2),Y,z+.008*cos(i*3),[[q-e,0],[q,-e],[q+e,0],[q,e],[q-e,0]],i%2?c:mixColor(c,0x6a4a24,.22),g9.etoffe,20)}M.strand(courbe29([[x+r,y+e*(1+(n-1)*1.52),z],[x+r+.05,y+e*3,z-.09],[x+r+.02,y+e,z-.20],[x+r-.12,y+e*.9,z-.27]],3),()=>e*.92,c,g9.etoffe,6)}
// Le coffre à couvercle bombé : panneaux à plate-bande, ferrures cloutées, serrure. Face vers -z.
function coffre15(M,{w=.9,d=.48,h=.62,c=chene13,bois=noyer13,fer=0x4a4652}={}){const X=w/2,Z=d/2,Hb=h-Z*.72;M.box(0,.045,0,w+.02,.09,d+.02,bois,g9.bois);listel15(M,0,.078,-Z-.008,w+.02,.026,.018,bois);M.box(0,(Hb+.115)/2,.012,w-.012,Hb-.065,d-.030,bois,g9.bois,{skip:'tuf'});const n=max(2,Math.round(w/.34));for(let i=0;i<n;i++)panneau13(M,-X+w*(i+.5)/n,(Hb+.10)/2,-Z+.004,w/n,Hb-.10,{c:bois,c2:c,b:.044,chevilles:false})
 for(const s of [-1,1])M.at(s*(X-.004),0,0,s*-PI/2,()=>panneau13(M,0,(Hb+.10)/2,0,d-.02,Hb-.10,{c:bois,c2:c,b:.05,chevilles:false}));const L=(u,e=0)=>{const a=-PI/2+u*PI;return [0,Hb+.018+cos(a)*(Z*.72+e),sin(a)*(Z+.012+e)]};nappe13(M,2,12,(u,v)=>{const p=L(v);return [(u-.5)*(w+.030),p[1],p[2]]},c,g9.planche,{centre:[0,Hb-.1,0],mes:[X,d*.75]});for(const s of [-1,1])plein13(M,Array.from({length:13},(_,i)=>{const p=L(i/12);return [p[2],p[1]]}),0,bois,g9.bois,{pose:(a,b)=>[s*(X+.015),b,a],N:[s,0,0]})
 listel15(M,0,Hb-.006,-Z-.010,w+.036,.026,.014,bois);for(const s of [-.62,.62]){const P=Array.from({length:9},(_,i)=>{const p=L(i/8,.003);return [s*X,p[1],p[2]]}),N=P.map(p=>v13.un([0,(p[1]-Hb)/(Z*.72)**2,p[2]/Z**2]));galon13(M,P,.052,N,fer,g9.metal,{dz:.0010});for(let i=1;i<8;i+=2)clou13(M,v13.plus(P[i],N[i],.002),N[i],.0085,0xb8862f,g9.metal,6);galon13(M,[[s*X,Hb-.01,-Z-.002],[s*X,.10,-Z-.002]],.052,[0,0,-1],fer,g9.metal,{dz:.0012});for(const y of [.14,Hb*.55,Hb-.05])clou13(M,[s*X,y,-Z-.004],[0,0,-1],.0085,0xb8862f,g9.metal,6)}
 M.at(0,Hb-.035,-Z-.020,0,()=>{decoupe13(M,miroir15([[0,.062],[.040,.050],[.044,-.010],[.030,-.044],[0,-.062]]),.010,0xc98f3c,{l:g9.metal,b:.003,dos:false});aplat13(M,rond13(0,-.008,.0085,7),0x1c1414,-.0016,{g:g9.mat});aplat13(M,[[-.004,-.010],[.004,-.010],[.006,-.032],[-.006,-.032]],0x1c1414,-.0016,{g:g9.mat})});for(const s of [-1,1])M.strand(courbe29([[s*(X+.006),Hb*.72,-.075],[s*(X+.034),Hb*.62,-.055],[s*(X+.036),Hb*.58,0],[s*(X+.034),Hb*.62,.055],[s*(X+.006),Hb*.72,.075]],3),()=>.0085,fer,g9.metal,6)}
// Une tablette murale : une planche moulurée sur deux consoles. y : son dessus. Contre un mur, face vers -z.
const tablette15=(M,x,y,z,w,d=.20,{c=chene13,bois=noyer13,n=2}={})=>M.at(x,y,z,0,()=>{plateau13(M,[[-w/2,-d],[w/2,-d],[w/2,0],[-w/2,0]],-.026,.026,c,{});for(let i=0;i<n;i++){const u=n===1?0:(i/(n-1)-.5)*(w-.20);M.at(u-.014,-.026,0,PI/2,()=>decoupe13(M,[[0,0],[d*.86,0],...souple15([[d*.80,-.030],[d*.50,-.052],[d*.30,-.095],[.030,-.150]],2),[0,-.165]],.028,bois,{b:.004}))}})
// ---- Ce que l'on aime garder ----------------------------------------------------------------------------------------------------------------
// Une coupe à côtes, deux anses, un pied. cabosse : elle a vécu.
const coupe15=(M,x,y,z,s=1,c=0xd9a441,{cabosse=0,ry=0}={})=>M.at(x,y,z,ry,()=>{tour13(M,[[.052,0,c],[.056,.008,c],[.030,.022,c],[.012,.040,c],[.019,.058,c],[.012,.074,c],[.040,.098,c]],9,{g:g9.metal});tour13(M,[[.040,.098,c],[.066,.140,c],[.074,.190,c],[.080,.232,c],[.086,.240,c],[.074,.236,c],[.050,.130,c]],12,{g:g9.metal,cotes:6,creux:.05+cabosse*.09});for(const k of [-1,1])M.strand(courbe29([[k*.068,.215,0],[k*.108,.222,0],[k*.106,.165,0],[k*.058,.128,0]],2),()=>.0068,c,g9.metal,5)},{s})
// Une bannière pendue à sa hampe : des plis, une frange, un motif cousu. (x,y) : le haut, au milieu.
const banniere15=(M,x,y,z,w,h,c,motif='heaume',c2=0xf0dfb8,c3=0xe0b04c)=>{const f=(u,v)=>{const a=u-.5;return [x+a*w,y-v*h+(v>.8?-(v-.8)*h*.55*(1-abs(a)*2):0),z-.030-.016*sin(u*9.4+v*1.2)*(.3+v)]};nappe13(M,10,6,f,c,g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.88+.16*sin(u*9.4+v*1.2+1.4)});const p=(a,b)=>{const u=clamp(.5+a*.5),v=clamp(.44-b*.40*w/h*1.05);const q=f(u,v);return {p:[q[0],q[1],q[2]-.002],n:[0,0,-1]}};motifs15[motif](M,p,c2,c3,.80);for(const s of [.035,.965])galon13(M,Array.from({length:7},(_,i)=>f(s,i/6)),.022,[0,0,-1],c3,g9.etoffe,{dz:.003});frange13(M,Array.from({length:7},(_,i)=>f(i/6,1)),.055,{c:c3,c2,pas:.022,tete:.018});M.cyl(x,y+.012,z-.032,.013,.013,w+.16,noyer13,g9.bois,8,{rz:PI/2});for(const s of [-1,1])M.lathe(x+s*(w/2+.08),y+.012,z-.032,[[.013,0],[.026,.012],[.014,.026],[.022,.042],[0,.062]],0xd9a441,g9.metal,8,{rz:-s*PI/2})}
// Une corde de fanions. P : trois points au moins ; C : leurs couleurs.
const fanions15=(M,P,C,{pas=.17,h=.17}={})=>{const L=courbe29(P,5),Q=pas13(L,pas);M.strand(L,()=>.0045,0xc9a870,g9.etoffe,4);Q.forEach((q,i)=>{const n=Q[min(Q.length-1,i+1)],p=Q[max(0,i-1)],d=v13.un(v13.moins(n,p)),e=pas*.40;M.color(C[i%C.length]);for(const s of [-1,1])facette9(M,[v13.plus(q,d,-e),v13.plus(q,d,e),[q[0]+.012*sin(i*2),q[1]-h,q[2]-.012*cos(i*2.3)]].map(t9=>[t9[0],t9[1],t9[2]+s*.0012]),[0,.1,s],[[0,0],[pas*.8,0],[pas*.4,h]],g9.etoffe,[1.05,1.05,.85])})}
// La toise d'un enfant : une planche graduée, un trait par anniversaire, un ruban au dernier.
const toise15=(M,x,y,z,h,N,{c=0xe9d9b4,bois=noyer13}={})=>M.at(x,y,z,0,()=>{decoupe13(M,miroir15([...souple15([[0,h+.10],[.05,h+.085],[.09,h+.02]],2),[.095,h],[.095,.02],[.075,0],[0,0]]),.020,c,{b:.004,dos:false});marque15(g9.mat,()=>motifs15.coeur(M,mur15(0,h+.015,-.0212,.050),0xb8483a,0xe0b04c));for(let i=1;i<h/.05;i++)trait15(M,[[.090,i*.05],[.090-(i%2?.018:.034),i*.05]],-.0212,.0018,0x5a3a28);N.forEach(([v,t9],i)=>{trait15(M,[[.050,v],[-.080,v+.002]],-.0214,.0030,i===N.length-1?0xb8332c:0x3a4a7a);ecrit15(M,t9,.030,v+.008,.030,-.0214,{c:0x3a2a24,w:.0020})});for(const v of [.05,h-.04])clou13(M,[0,v,-.021],[0,0,-1],.008,or13b,g9.metal,6)})
// Un tonneau : douves bombées, trois cercles de fer. plein : la couleur de ce qu'il contient, ou rien.
const tonneau15=(M,x,y,z,{r=.26,h=.62,c=chene13,plein=0x3a2418,fer=0x4a4652}={})=>{const n=14,B=v=>r*(.86+.14*sin(PI*(.10+.80*v)))/.98;for(let i=0;i<n;i++)M.lathe(x,y,z,[0,.25,.5,.75,1].map(v=>[B(v),v*h]),mixColor(c,i%3?0x5a3420:0xd9a468,.10+.10*((i*5)%3)),g9.bois,1,{from:tau*(i+.03)/n,arc:tau*.94/n});M.lathe(x,y,z,[0,.25,.5,.75,1].map(v=>[B(v)-.010,v*h]),mixColor(c,0x1a0e08,.72),g9.mat,n);M.lathe(x,y,z,[[B(1),h],[B(1)-.022,h+.002],[B(1)-.024,h-.05],[0,h-.052]],plein,g9.mat,n);for(const v of [.10,.50,.90])M.lathe(x,y+v*h,z,[[B(v)-.004,-.020],[B(v)+.007,-.018],[B(v)+.007,.018],[B(v)-.004,.020]],fer,g9.metal,n)}
// Une épée de bois plantée dans un tonneau : on n'en voit que la poignée, la garde et le haut de la lame.
const fichee15=(M,x,y,z,{rx=0,rz=0,ry=0,c=0xc99a62,fil=0x24406f}={})=>M.at(x,y,z,ry,()=>{M.box(0,-.13,0,.046,.26,.014,c,g9.bois,{skip:'b'});pave13(M,0,.012,0,.170,.028,.034,mixColor(c,0x5a3420,.35),g9.bois,{b:.006});M.lathe(0,.024,0,[[.015,0],[.018,.045],[.014,.100],[.013,.112]],fil,g9.cuir,6);M.ball(0,.150,0,.024,.024,.024,mixColor(c,0x5a3420,.25),g9.bois,7)},{rx,rz})
// Une paire de bottes, l'une plus fatiguée que l'autre.
const bottes15=(M,x,z,ry,{c=0x4a3024,s=1,revers=0x8a5a38}={})=>M.at(x,0,z,ry,()=>{for(const q of [-1,1])M.at(q*.085,0,q*.022,q*-.12,()=>{M.lathe(0,0,0,[[.052,.020],[.056,.075],[.050,.150],[.058,.250],[.066,.300]],c,g9.cuir,8,{sz:1.12});M.lathe(0,0,0,[[.066,.255],[.074,.262],[.076,.305],[.066,.310],[0,.250]],revers,g9.cuir,8,{sz:1.12});M.ball(0,.046,-.058,.050,.044,.100,c,g9.cuir,8);M.box(0,.010,-.035,.092,.020,.215,0x2a1c16,g9.cuir,{soft:.3})},{rz:q*(q>0?.05:.02)})},{s})
// Un guéridon : un plateau rond mouluré, une colonne, trois pieds galbés.
const gueridon15=(M,x,z,{r=.26,h=.60,c=chene13,p=noyer13}={})=>{M.lathe(x,0,z,[[r*.90,h-.034],[r*.98,h-.026],[r,h-.012],[r*.985,h-.002],[r*.93,h],[r*.90,h-.006],[0,h-.006]],c,g9.bois,20);M.lathe(x,0,z,[[.030,.10],[.052,.13],[.030,.18],[.040,.26],[.026,.36],[.022,.44],[.038,h-.09],[.070,h-.034]],p,g9.bois,10);for(let i=0;i<3;i++){const a=i*tau/3+.5,s=sin(a),k=cos(a);M.strand(courbe29([[x+s*.020,.150,z+k*.020],[x+s*.090,.135,z+k*.090],[x+s*.150,.055,z+k*.150],[x+s*.195,.014,z+k*.195]],2),u=>.024-.009*u,p,g9.bois,6)}}
// Un dais de toile rayée, quatre lances pour montants, des lambrequins, un fanion à chaque coin. y0 : les pieds ; y1 : la toile.
function dais15(M,x,z,w,d,y0,y1,c=0xa8343a,c2=0xf0e2c2,{bois=noyer13,faite=.42,n=8,coins='1111'}={}){const X=w/2,Z=d/2;for(let i=0;i<4;i++){if(coins[i]!=='1')continue;const sx=i%2?1:-1,sz=i<2?-1:1;M.lathe(x+sx*X,0,z+sz*Z,[[.024,y0],[.030,y0+.03],[.018,y0+.06],[.018,y1-.05],[.028,y1-.03],[.016,y1]],bois,g9.bois,7);M.lathe(x+sx*X,y1,z+sz*Z,[[.012,0],[.026,.024],[.012,.052],[0,.070]],0xd9a441,g9.metal,7);if(sz<0){const c9=i%2?c:0x24406f;M.strand([[x+sx*X,y1+.06,z+sz*Z],[x+sx*X,y1+.30,z+sz*Z]],()=>.0045,bois,g9.bois,4);M.color(c9);for(const s of [-1,1])facette9(M,[[x+sx*X,y1+.29,z+sz*Z+s*.001],[x+sx*X,y1+.17,z+sz*Z+s*.001],[x+sx*X-sx*.19,y1+.225,z+sz*Z+.03+s*.001]],[0,0,s],[[0,0],[0,.12],[.19,.06]],g9.etoffe)}}
 // La toile : deux pentes, des lés cousus, un léger ventre entre les montants.
 for(let i=0;i<n;i++)for(const s of [-1,1])nappe13(M,1,3,(u,v)=>{const a=(i+u)/n,e=1-v;return [x-X-.03+(w+.06)*a,y1+faite*v-.045*sin(PI*v)-.022*sin(PI*a)*(1-v),z+s*(Z+.03)*e]},i%2?c2:c,g9.etoffe,{vers:[0,.6,s*.6],k:(u,v)=>.88+.16*v});
 for(const s of [-1,1])for(let i=0;i<n;i++){const a=x-X-.03+(w+.06)*i/n,b=a+(w+.06)/n,zz=z+s*(Z+.032),q=[[a,y1+.004,zz],[b,y1+.004,zz],[b,y1-.10,zz],[(a+b)/2,y1-.155,zz],[a,y1-.10,zz]];for(const k of [-1,1]){M.color(i%2?c2:c);facette9(M,q.map(p=>[p[0],p[1],p[2]+k*.0015]),[0,0,k],q.map(p=>[p[0]-a,p[1]-y1]),g9.etoffe,[1.05,1.05,.92,.86,.92])}}
 galon13(M,[[x-X-.03,y1-.004,z-Z-.036],[x+X+.03,y1-.004,z-Z-.036]],.022,[0,0,-1],0xe0b04c,g9.etoffe,{o:orn9.corde});for(const s of [-1,1]){M.color(c);for(const k of [-1,1])facette9(M,[[x+s*(X+.03)+k*.001,y1,z-Z-.03],[x+s*(X+.03)+k*.001,y1,z+Z+.03],[x+s*(X+.03)+k*.001,y1+faite,z]],[k,0,0],[[0,0],[d,0],[d/2,faite]],g9.etoffe,[.9,.9,1.1])}}
//@@ chezeux.js
'use strict'
// Chez eux, bâti comme chez toi. Les seize maisons d'habitants passent par le bâtisseur de la maison (etages.js) : vrais murs percés de vraies fenêtres, sol et enduits de matieres.js,
// solives au plafond, porche de pierre, jour dans la poussière. Le mobilier sort de l'atelier (trousseau.js). La fiche d'un foyer (interieurs.js, foyers.js) garde son plan, ses places,
// ses lits, ses obstacles et ses histoires : seule la main qui bâtit change. Tout naît sous le voile et tout est rendu en sortant, comme avant (logements.js).
// ---- Le huchier -----------------------------------------------------------------------------------------------------------------------
// Un orfèvre qui a appris les tours des anciennes fiches : une chandelle y devient une vraie cire, une grosse planche a ses arêtes abattues, une flamme va avec toutes les autres.
class Huchier15 extends Orfevre{
 constructor(r=null){super();this.feux=[];this.atres=[];this.salle=r}
 cyl(x,y,z,a,b,h,c,l,n,o){if(c===0xfff4dc&&a===.026&&h===.12){feu15(this,x,cire13(this,x,y-.06,z,.118,.0185,this.feux.length+1),z);return this}return super.cyl(x,y,z,a,b,h,c,l,n,o)}
 ball(x,y,z,a,b,d,c,l,n,o){if(c===0xffa94a&&b===.038&&o?.glow)return this;return super.ball(x,y,z,a,b,d,c,l,n,o)}
 box(x,y,z,w,h,d,c,l=0,o={}){const m=min(w,h,d);if((l===3||l===11)&&m>=.030&&w*h+h*d+w*d>.075&&!o.taper&&!o.glow&&!o.skip&&!o.sway)return pave13(this,x,y,z,w,h,d,c,l===11&&m<.20?g9.planche:g9.bois,{rx:o.rx||0,ry:o.ry||0,rz:o.rz||0});return super.box(x,y,z,w,h,d,c,l,o)}
}
// Une flamme, notée dans le repère de la ville ; k : sa taille. Rend le point, pour qui voudrait y poser autre chose.
const feu15=(M,x,y,z,k=1)=>{if(M.feux){const p=M.point(x,y,z);M.feux.push([p.x,p.y,p.z,k])}return [x,y,z]}
// ---- L'âtre ----------------------------------------------------------------------------------------------------------------------------
// Une cheminée contre n'importe quel mur, avec le feu de la maison (foyer.js) : dalle de foyer, contrecœur en chevrons, piédroits à corbeaux, poutre moulurée, hotte.
// cote, u : le mur et la place le long de ce mur ; l : la demi-largeur ; d : la profondeur ; hotte : 27 l'enduit, 20 la brique, 26 la pierre.
function atre15(r,cote,u,{l=.98,d=.72,hotte=27,jambe=20,bois=0x5a3626,clair=0x9a6a3c,manteau=1.30,chaudron=0xc9713c,s=.86}={}){
 const m=murDe(r,cote),c=cos(m.ry),q=sin(m.ry),X=m.x+c*u,Z=m.z-q*u,zf=-d,o=l*.60,zc=-d*.56,H=r.h+.12,g=group(town),F=new Parement(),M=new Mason();g.userData.face=[m.nx,m.nz];r.walls.push(g);r.atre=g;r[r.k==='chez'?'feu15':'foyer']={x:X-r.x+q*zc,y:.13,z:Z-r.z+c*zc,nx:-m.nx,nz:-m.nz}
 F.at(X,0,Z,m.ry,()=>{const L=l+.24,D=d+.40
  F.face([[-L,.08,-D+.03],[L,.08,-D+.03],[L,.08,zf],[-L,.08,zf]],[0,1,0],22,{k:[.92,.92,1,1]});F.face([[-L,0,-D],[L,0,-D],[L,.08,-D+.03],[-L,.08,-D+.03]],[0,0,-1],22,{k:[.6,.6,.95,.95]});for(const s of [-1,1]){F.face([[s*(L+.03),0,-D],[s*(L+.03),0,0],[s*L,.08,0],[s*L,.08,-D+.03]],[s,0,0],22,{k:[.6,.6,.95,.95]});F.face([[s*l,.08,zf],[s*L,.08,zf],[s*L,.08,0],[s*l,.08,0]],[0,1,0],22,{k:.8})}
  F.face([[-o*.82,.08,-.12],[o*.82,.08,-.12],[o*.82,manteau,-.12],[-o*.82,manteau,-.12]],[0,0,-1],21,{z:[.30,.30,1,1]});for(const s of [-1,1])F.face([[s*o,.08,zf],[s*o*.82,.08,-.12],[s*o*.82,manteau,-.12],[s*o,manteau,zf]],[-s,0,0],20,{z:[.10,.35,1,.80]})
  F.face([[-o,.082,zf],[o,.082,zf],[o*.82,.082,-.12],[-o*.82,.082,-.12]],[0,1,0],20,{z:[.25,.25,.6,.6]});F.face([[-o,manteau-.04,zf],[o,manteau-.04,zf],[o*.82,manteau,-.12],[-o*.82,manteau,-.12]],[0,-1,0],20,{z:1,k:.4})
  for(const s of [-1,1]){const w=l-o,x=s*(o+w/2);F.pave(x,manteau*.53,zf/2,w,manteau*.92,-zf,jambe,'flr',{z:[.12,.12,.30,.30]});F.pave(x,.17,zf/2-.03,w+.07,.18,-zf+.06,26,'flrt');for(const [y,e,h] of [[manteau-.30,.10,.08],[manteau-.215,.17,.08],[manteau-.13,.24,.09]])F.pave(x,y,zf-e/2,w+.05,h,e,26,'flrtu')}
  F.face([[-o,manteau-.09,zf],[o,manteau-.09,zf],[o,manteau,zf],[-o,manteau,zf]],[0,0,-1],20,{z:.9})
  // La hotte se resserre en montant ; la suie l'a léchée au-dessus du feu.
  const y0=manteau+.31,w0=l*.94,w1=l*.58,z0=zf*.90,z1=zf*.46,n=5;for(let j=0;j<n;j++){const a=j/n,b=(j+1)/n,W=v=>mix(w0,w1,v**.8),E=v=>mix(z0,z1,v**.8),Y=v=>mix(y0,H,v),k=v=>.5*max(0,1-v*2.8);for(let i=0;i<4;i++){const e=(t9,v)=>[mix(-W(v),W(v),t9),Y(v),E(v)],f=(t9,v)=>k(v)*(1-(2*t9-1)**2);F.face([e(i/4,a),e((i+1)/4,a),e((i+1)/4,b),e(i/4,b)],[0,.2,-1],hotte,{z:hotte===20?[f(i/4,a),f((i+1)/4,a),f((i+1)/4,b),f(i/4,b)]:0,k:hotte===20?1:[1-.5*f(i/4,a),1-.5*f((i+1)/4,a),1-.4*f((i+1)/4,b),1-.4*f(i/4,b)]})}for(const s of [-1,1])F.face([[s*W(a),Y(a),E(a)],[s*W(a),Y(a),0],[s*W(b),Y(b),0],[s*W(b),Y(b),E(b)]],[s,.2,0],hotte,{k:.86})}
  F.pave(0,y0-.03,zf*.50,l*2.02,.10,-zf*1.0,26,'flrt');F.pave(0,H-.10,z1*.6,l*1.3,.11,-z1*1.2,26,'flrtu')
  F.at(0,.085,zc,0,()=>M.at(X,0,Z,m.ry,()=>M.at(0,.085,zc,0,()=>lit9(F,M,s*.92))))})
 M.at(X,0,Z,m.ry,()=>{const y=manteau+.10;M.box(0,y,zf-.055,l*2.26,.19,.34,bois,3);M.box(0,y-.125,zf-.02,l*1.44,.05,.24,mixColor(bois,0,.25),3);M.box(0,y+.125,zf*.62-.08,l*2.42,.07,-zf*.98,clair,3);M.box(0,y+.082,zf-.075,l*2.34,.035,.37,mixColor(bois,0,.2),3);for(let i=-3;i<=3;i++){M.ball(i*l*.33,y,zf-.232,.028,.028,.016,brass,0,8);if(i%2)M.at(i*l*.33,y,zf-.228,0,()=>{for(let k=0;k<4;k++)M.box(0,0,0,.085,.014,.007,brass,0,{rz:k*PI/4})})}
  for(const s of [-1,1])M.at(s*o*.62,.08,zf-.02,0,()=>{for(const k of [-1,1])M.strand([[k*.08,0,0],[k*.07,.055,0],[k*.02,.10,0],[0,.105,0]],()=>.012,iron,0,6);M.strand([[0,.10,0],[0,.25,-.01],[0,.37,0]],v=>.016-.004*v,iron,0,7);M.lathe(0,.365,0,[[.010,0],[.030,.010],[.034,.040],[.022,.070],[0,.082]],brass,0,11);M.strand([[0,.11,0],[0,.12,.10],[0,.11,-zf*.55],[0,.02,-zf*.62]],()=>.013,iron,0,6)})
  // Pelle et tisonnier, contre le piédroit.
  for(const [z,k] of [[zf*.66,0],[zf*.40,1]]){const x=-l-.06;M.cyl(x+.02,.90,z,.007,.007,.05,iron,0,5,{rz:PI/2});M.cyl(x,.58,z,.0078,.0078,.60,iron,0,6);M.ball(x,.89,z,.015,.020,.015,brass,0,8);if(k)M.box(x,.27,z,.011,.13,.10,iron,0);else M.strand([[x,.30,z],[x,.24,z+.005],[x,.23,z+.045]],()=>.008,iron,0,5)}})
 F.build(g,{cast:false});M.build(g)
 if(chaudron!==null&&!R.software){const [cx,cz]=[l+.02,zf-.22],k=metier9();k.at(X+c*cx+q*cz,.08,Z-q*cx+c*cz,m.ry,()=>{k.lathe(0,0,0,[[0,.010],[.085,.010],[.140,.045],[.165,.112],[.154,.185],[.134,.214],[.143,.230],[.136,.235],[.127,.215],[.145,.170],[.150,.110],[.122,.052],[0,.036]],chaudron,g9.metal,18);k.strand(Array.from({length:9},(_,i)=>{const v=PI*i/8;return [.148*cos(v),.20+.045*sin(v),.13*sin(v)]}),()=>.0065,0x4a4652,g9.metal,5)});k.build(g,{cast:false})}
 if(!R.software)flammes9(g,X+q*zc,.11,Z+c*zc,s,u*.37+X*.13);else (r.flames??=[]).push(flammesSimples(g,X+q*zc,.18,Z+c*zc));return g}
// ---- La trousse des fiches, refaite ------------------------------------------------------------------------------------------------------
// Mêmes noms, mêmes mesures : une fiche ne sait pas que son lit, sa table ou son lustre ont changé d'atelier. Entre les mains d'un autre maçon, l'ancienne forme demeure.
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
 neuf('poutres',()=>{}) // le plafond (plafond9) a ses solives
 const tome=(M,x,y,z,e,h,p,c,rz,or)=>M.at(x,y,z,0,()=>{const Z=-p/2,a=e/2,l=g9.cuir;M.color(c);const m=M.n;for(const [u,w,n,v] of [[-a,Z+.012,-.8,-.6],[-a*.5,Z,-.3,-.95],[a*.5,Z,.3,-.95],[a,Z+.012,.8,-.6]])for(const [q,k] of [[0,.72],[h,1.04]])M.vert(u,q,w,n,0,v,q,u,l,0,0,k);for(let i=0;i<3;i++){facette13(M,m+i*2,m+i*2+1,m+i*2+3);facette13(M,m+i*2,m+i*2+3,m+i*2+2)}M.box(0,h/2,.004,e,h,p-.016,c,l,{skip:'fbu'});if(or)for(const q of [.20,.80])face13(M,[[-a*.7,h*q-.004,Z-.0012],[a*.7,h*q-.004,Z-.0012],[a*.7,h*q+.004,Z-.0012],[-a*.7,h*q+.004,Z-.0012]],[0,0,-1],[[0,0],[e,0],[e,.008],[0,.008]],0xd9a441,g9.metal)},{rz})
 neuf('livres',(M,x,y,z,w,r,{L=[0xa03c33,0x28506f,0x3f7d5a,0xd59a38,0x6d4b8a,0x8a5a34],h=[.24,.36],p=.2}={})=>{let X=x-w/2;while(X<x+w/2-.05){const e=r(.036,.072),H=r(...h);tome(M,X+e/2,y,z,e*.95,H,p,L[floor(r(L.length))],r()<.09?.13:0,r()<.6);X+=e+.003}})
 neuf('oiseau',(M,x,y,z,ry,c,s=1,c2=0xf6ead0)=>M.at(x,y,z,ry,()=>oiseau15(M,c,c2,s)))
 neuf('affaires',(M,x,y,z,r,L)=>{L.forEach(([dx,dz,c,h,R0])=>M.lathe(x+dx,y,z+dz,[[R0*.62,0],[R0*.86,h*.08],[R0,h*.36],[R0*.80,h*.62],[R0*.46,h*.80],[R0*.50,h*.90],[R0*.66,h],[R0*.54,h*.98],[R0*.40,h*.86]],c,g9.email,12))})
}
// Un oiseau posé, sculpté : l'œil, le bec, deux pattes.
const oiseau15=(M,c=0x9aa4b4,c2=0x7a8a9a,s=1)=>M.at(0,0,0,0,()=>{sculpte13(M,'oiseau',0,0,0,{s:1.15,c,l:g9.velours,patine:.8,teinte:(x,y,z)=>z<-.088?0xe8a43c:z>.075||abs(x)>.043?c2:y>.115?mixColor(c,c2,.45):c});for(const e of [-1,1]){M.ball(e*.0280,.162,-.0785,.0058,.0064,.0050,0x140e12,g9.email,5);M.strand([[e*.018,.036,0],[e*.019,.006,-.002],[e*.021,.001,-.024]],()=>.0034,0xe07a52,g9.mat,4)}},{s})
// Un rideau pendu à sa tringle : des plis qui tombent droit, un ourlet, des anneaux. L : ses couleurs, en lés.
const rideau15=(M,w,h,L)=>{const n=max(3,Math.round(w/.085)),f=(u,v)=>{const x=(u-.5)*w*(1-.05*sin(PI*v)),k=cos(u*n*PI);return [x,-v*h,.018-(.020+.014*v)*(.5+.5*k)]};if(L.length<2)nappe13(M,n*2,4,f,L[0],g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.72+.32*(.5+.5*cos(u*n*PI))});else{const m=max(2,Math.round(w/.17));for(let i=0;i<m;i++)nappe13(M,4,4,(u,v)=>f((i+u)/m,v),L[i%L.length],g9.etoffe,{vers:[0,0,-1],k:(u,v)=>.72+.32*(.5+.5*cos((i+u)/m*n*PI))})}galon13(M,Array.from({length:n*2+1},(_,i)=>f(i/n/2,.985)),.030,[0,0,-1],mixColor(L[0],0xffe2a0,.5),g9.etoffe,{dz:.003});M.cyl(0,.03,0,.013,.013,w+.18,0xb98a3c,g9.metal,8,{rz:PI/2});for(const s of [-1,1])M.lathe(s*(w/2+.09),.03,0,[[.013,0],[.026,.010],[.016,.022],[.024,.040],[0,.056]],0xd9a441,g9.metal,9,{rz:-s*PI/2});for(let i=0;i<=min(n,9);i++)ring3(M,(i/min(n,9)-.5)*(w-.04),.018,0,.020,.0030,0xb98a3c,g9.metal,8,{rz:PI/2})}
// Le poêle de faïence : un socle, trois rangs de carreaux en relief, une corniche, une porte de fonte où rougeoie la braise, son tuyau.
function poele15(M,c=0x3f7f8f,h=3.4){const k=mixColor(c,0xffffff,.55),d=mixColor(c,0x101820,.30);plateau13(M,rect13(.92,.80,.03),0,.10,0xb9ab90,{l:g9.pierre});for(const s of [-1,1])for(const q of [-1,1])M.lathe(s*.34,.10,q*.28,[[.030,0],[.046,.012],[.040,.050],[.050,.070]],d,g9.email,8);plateau13(M,rect13(.82,.72,.02),.165,.055,d,{l:g9.email});M.box(0,.72,0,.74,1.02,.64,c,g9.email,{skip:'tu',soft:.04})
 for(const [ry,W,D] of [[0,.74,.32],[PI/2,.64,.37],[-PI/2,.64,.37]])M.at(0,0,0,ry,()=>{const n=3,e=W/n;for(let j=0;j<4;j++)for(let i=0;i<n;i++){if(!ry&&i===1&&j<2)continue;const x=-W/2+e*(i+.5),y=.225+.255*(j+.5),q=(i+j)%2?c:k;panneau13(M,x,y,-D-.004,e-.006,.248,{c:q,c2:mixColor(q,0xffffff,.12),b:.018,g:.008,ch:.024,chevilles:false,l:g9.email});marque15(g9.email,()=>motifs15[(i+j)%2?'etoile':'rose'](M,mur15(x,y,-D-.0055,.082),(i+j)%2?k:c,0xe0b04c,.9))}})
 plateau13(M,rect13(.86,.76,.03),1.225,.075,d,{l:g9.email,P:[[-.030,0],{c:d,l:g9.email},[0,.022],{c:k,l:g9.email,o:orn9.oves},[0,.052],{c:d,l:g9.email},[-.020,.075]]});M.lathe(0,1.30,0,[[.30,0],[.31,.030],[.25,.085],[.26,.110],[.16,.200],[.17,.225],[.09,.290],[.085,.310]],c,g9.email,16);const H=h-1.6;if(H>.06){M.cyl(0,1.6+H/2,0,.066,.066,H,0x4a4652,g9.metal,11);for(const y of [1.62,1.6+H*.55])M.lathe(0,y,0,[[.067,-.018],[.075,0],[.067,.018]],0x3a3640,g9.metal,11)}
 M.at(0,.475,-.330,0,()=>{decoupe13(M,miroir15([...souple15([[0,.170],[.07,.160],[.12,.110]],2),[.125,-.150],[0,-.150]]),.020,0x3a3640,{l:g9.metal,b:.004,dos:false});for(let i=-1;i<=1;i++)face13(M,[[i*.062-.020,-.090,-.0022],[i*.062+.020,-.090,-.0022],[i*.062+.020,.060,-.0022],[i*.062,.092,-.0022],[i*.062-.020,.060,-.0022]],[0,0,-1],[[-.02,-.08],[.02,-.08],[.02,.06],[0,.08],[-.02,.06]],0xff8a2a,g9.lueur,{k:[1.25,1.25,.70,.45,.70]});M.ball(.098,-.02,-.012,.012,.012,.010,0xd9a441,g9.metal,7)})}
// L'armoire à deux portes : corniche moulurée, panneaux peints d'une fleur, entrées de clef, pieds en boule.
function armoire15(M,{w=1.4,h=2.1,bois=0x6a4027,clair=0x8a5a34,panneau=0x4a6d94}={}){const X=w/2,d=.55,z=-.225;for(const s of [-1,1])for(const q of [-.20,.27])M.lathe(s*(X-.09),0,q,[[.030,0],[.056,.018],[.060,.050],[.040,.080]],bois,g9.bois,9);M.box(0,(h+.08)/2,.05,w,h-.08,d,bois,g9.bois,{skip:'tuf'});M.box(0,h*.5,-.212,w,h-.10,.012,mixColor(bois,0,.3),g9.bois,{skip:'b'})
 for(const s of [-1,1]){const x=s*w*.246,W=w*.462;for(const [y,H] of [[h*.695,h*.50],[h*.262,h*.355]]){panneau13(M,x,y,z,W,H,{c:bois,c2:clair,b:.060,milieu:mixColor(panneau,clair,.25),chevilles:false});M.mesure?.(0,0);M.demi=0;marque15(g9.mat,()=>{motifs15[H>h*.4?'rose':'coeur'](M,mur15(x,y,z+.0002,min(W,H)*.30),0xf0dfb8,0xd9a23c,.95)})}clou13(M,[s*.040,h*.50,z-.004],[0,0,-1],.016,or13b,g9.metal,8);M.at(s*.040,h*.50-.040,z-.006,0,()=>M.lathe(0,0,0,[[.016,-.003],[.021,0],[.016,.003]],or13b,g9.metal,9,{rx:PI/2}))}
 for(const s of [-1,1])M.at(s*(X+.001),0,.05,s*-PI/2,()=>{for(const [y,H] of [[h*.695,h*.50],[h*.262,h*.355]])panneau13(M,0,y,0,d-.03,H,{c:bois,c2:clair,b:.070,chevilles:false})});listel15(M,0,.075,z-.004,w+.02,.050,.026,bois);plateau13(M,rect13(w+.02,d+.04).map(([a,b])=>[a,b+.045]),h-.02,.125,bois,{P:[[-.010,0],[.004,.018],{o:orn9.oves,c:clair,l:g9.bois},[.020,.052],{c:bois,l:g9.bois},[.062,.082],[.066,.108],[.050,.125]]});M.at(0,h+.095,z-.018,0,()=>decoupe13(M,miroir15([...souple15([[0,.170],[.09,.155],[.17,.085],[.30,.060],[X*.72,.045],[X-.02,.006]],2),[X-.02,0],[0,0]]),.030,bois,{b:.005}));coquille13(M,0,h+.170,z-.022,.056,{c:poirier13,l:g9.bois,n:7})}
// ---- Bâtir --------------------------------------------------------------------------------------------------------------------------------
// Ce que chaque foyer porte sur ses murs, à ses pieds et à ses bois ; rai : la pente du jour ; atre : sa cheminée ; perce : ses fenêtres, si la fiche ne les dit pas elle-même.
// Des teintes que l'on ne trouve pas au catalogue de Pernelle : elles sont à eux. Rangées hors de sa liste, elles n'y paraissent pas.
for(const [g,L] of [['mur',{violette15:{name:'Tenture violette',price:0,s:16,a:0x5c2f6c,b:0xe0b45a},safranee15:{name:'Chaux safran, filet grenat',price:0,s:11,a:0xefcd8e,b:0x8a2444}}],['bois',{lavoir15:{name:'Bleu de lessive',price:0,a:0x6f97a3,b:0x7fb0bf},grenat15:{name:'Grenat',price:0,a:0x4e2420,b:0x7c2440},mer15:{name:'Bleu de mer',price:0,a:0xd9d2c0,b:0x2f7c9c},marine15:{name:'Bleu marine',price:0,a:0x4c2c1c,b:0x223459}}]])for(const k in L)Object.defineProperty(decors9[g],k,{value:L[k],enumerable:false})
const fiches15={
 gradins:{sol:'chene',mur:'creme',bois:'boeuf',rai:[-.62,-.62,.22],masques:{nord:[[-1.5,.72],[-4.65,-4.2],[-2.85,-2.4]],est:[[1.0,2.85],[-.75,.55]],ouest:[[-2.2,-.2],[.25,2.15]],sud:[[1.0,2.42],[-1.75,-1.5]]}},
 fil:{sol:'batons',mur:'violette15',bois:'prune'},craie:{sol:'ardoises',mur:'pierre',bois:'fumee'},plumes:{sol:'jonc',mur:'pochoirVert',bois:'foret'},feu:{sol:'tomettesNuit',mur:'brique',bois:'fumee'},veille:{sol:'azur',mur:'chaux',bois:'roi'},trompe:{sol:'safran',mur:'ocre',bois:'boeuf'},
 serre:{sol:'tomettes',mur:'sinople',bois:'sauge'},etoiles:{sol:'noyer',mur:'nuit',bois:'prune'},lavoir:{sol:'blanc',mur:'faience',bois:'lavoir15'},soupe:{sol:'tomettes',mur:'creme',bois:'sauge'},epices:{sol:'cabochonRouge',mur:'safranee15',bois:'grenat15'},cabane:{sol:'grise',mur:'lambrisBleu',bois:'origine'},
 tablee:{sol:'azur',mur:'chaux',bois:'mer15'},cabine:{sol:'noyer',mur:'lambris',bois:'marine15'},copeaux:{sol:'hongrie',mur:'creme',bois:'clair'}}
const faire15=fn=>{const n=works.length;fn();for(const w of works.splice(n))w()} // ce qui, d'ordinaire, attend le grand chantier de la ville
// Le vantail de la rue, repris en vraies planches, à la couleur de la porte.
const planches15=(r,c)=>{const p=r.porte;if(!p?.pivot)return;p.pivot.traverse(o=>o.geometry?.dispose());p.pivot.clear();const M=new Huchier15(r);vantail15(M,p.w-.055,p.h-.02,false,mixColor(c,0x7a4a2c,.22));M.build(p.pivot,{cast:false})}
function batirFin15(k){
 if(chez7.salle)defait7();const de=typeof performance==='object'?performance.now():0,S=fiches15[k],I=interieurs7[k],o={porte:{w:1.24,h:2.3,arc:false,c:foyers[k].c},graine:k.length*13+5,...I,...S,...chez7.ou},avant=[solids.length,zones.length,doors.length],n0=town.children.length
 const cotes=o.octo?huit11:['nord','est','sud','ouest'],r=chez7.salle={k:'chez',foyer:k,walls:[],hung:[],hauts:[],flames:[],issues:[],lights:o.lampes,...o,name:foyers[k].nom,x0:o.x-o.w/2,x1:o.x+o.w/2,z0:o.z-o.d/2,z1:o.z+o.d/2,enter:()=>installe7(k),objets:[]};delete r.sol;delete r.mur;delete r.bois
 r.decor={sol:S.sol,mur:S.mur,bois:S.bois,porte:'assortie',rideau:'aucun',plafond:'solives'};if(o.octo)r.dalle9=dalleRonde11(0);r.rai=S.rai||[.30,-.58,-.60]
 // Les fenêtres : la fiche les pose avec craft.window ; on ne garde que leur place, le bâtisseur perce le mur et y met la sienne.
 const murs=cotes.map((c,i)=>[c,o.murs?.[o.octo?i:c],i]),len=c=>murDe(r,c).len,fen0=craft.window;r.cotes=o.octo?mursRonds11(o.w,o.h,{}):{nord:{},est:{},sud:{},ouest:{}};for(const [c,fn] of murs){const L=[];if(fn){craft.window=(M,x,y,w,h)=>{L.push({u:x,y,w,h})};try{fn(new Huchier15(r),len(c),dice(7))}finally{craft.window=fen0}}const W=r.cotes[c];if(L.length)W.fenetres=L.map(f=>({cols:f.w>1.15?3:2,force:.55,...f,soleil:c===(S.soleil||'est')}))}
 for(const c in S.masques||{})(r.cotes[c].masques??=[]).push(...S.masques[c].map(([a,b])=>[a,b,1.3,3]))
 Object.assign(r.cotes.sud,{baies:[{u:0,w:r.porte.w,h:r.porte.h}]})
 r.garnir=()=>{porche11(r,{mur:0xe9d2a8});planches15(r,o.porte.c);if(o.octo)plafondRond11(r);else plafond9(r)
  for(const [c,fn,i] of murs){if(!fn)continue;const W=new Huchier15(r),m=murDe(r,c);craft.window=()=>{};try{W.at(m.x,0,m.z,m.ry,()=>fn(W,m.len,dice(o.graine+i*3)))}finally{craft.window=fen0}if(W.n)W.build(r.murs[c],{cast:false});feux15(r.murs[c],W.feux)}
  const M=new Huchier15(r);M.at(o.x,0,o.z,0,()=>o.meuble(M,r,dice(o.graine)));for(const [x,z,ry,q] of M.atres){const c=abs(sin(ry))<.5?cos(ry)>0?'nord':'sud':sin(ry)>0?'est':'ouest',m=murDe(r,c),u=cos(m.ry)*(o.x+x-m.x)-sin(m.ry)*(o.z+z-m.z);atre15(r,c,u,{l:min(1.05,(q.manteau||2.2)*.445),bois:q.linteau&&q.linteau!==oak?q.linteau:0x5a3626,...S.atre})}
  M.build(town,{cast:true});const g=group(town);feux15(g,M.feux);S.plus?.(r,M)}
 r.bati=false;batir9(r)
 // Les feux que la fiche demande sans âtre : un fourneau, un trépied.
 if(!r.feu15)for(const [x,y,z,s] of o.feux||[]){const g=group(town);if(!R.software)flammes9(g,o.x+x,y-.04,o.z+z,(s||1)*.72,x*.31);else r.flames.push(flammesSimples(g,o.x+x,y,o.z+z));r.feu15??={x,y,z,nz:-1}}
 for(const m of town.children.slice(n0)){m.userData.q='chez';chez7.objets.push(m)}
 // Obstacles, zones et repères : la fiche, à la lettre (logements.js).
 for(const [x,z,w,d] of o.blocs||[])wall(o.x+x,o.z+z,w,d,false);for(const [x,z,q] of o.ronds||[])post(o.x+x,o.z+z,q)
 if(o.octo)for(const s of [-1,1])for(const q of [-1,1])solids.push({x:o.x+s*o.w*.5,z:o.z+q*o.d*.5,w:o.w*.29,d:.6,c:cos(s*q*PI/4),s:sin(s*q*PI/4),tall:false})
 zones.push({k:'chez',x0:r.x0+.5,x1:r.x1-.5,z0:r.z0+.5,z1:r.z1-.5,m:9,room:true,name:r.name},{k:'chez',room:true,seuil:true,x0:r.x-.2,x1:r.x+.2,z0:r.z0-.75,z1:r.z0+.75,m:9,name:r.name})
 doors.push({id:'sortir',name:'Sortir',x:o.x,z:r.z0+.6,reach:.95,facing:0,inside:true,open:()=>sort()});for(const [name,x,z,texte] of o.regards||[])doors.push({id:'regard',name,x:o.x+x,z:o.z+z,reach:1.0,facing:0,inside:true,open:()=>regarde7(name,texte)})
 chez7.solides=solids.slice(avant[0]);chez7.zones=zones.slice(avant[1]);chez7.portes=doors.slice(avant[2]);chez7.entrees++;r.dormeurs=[];chez7.ms=(typeof performance==='object'?performance.now():0)-de;return r}
// Dans une fiche d'habitants, « foyer » est le nom de la maison : la matière, elle, demande où brûle le feu.
{const avant=interieur.regler;interieur.regler=r=>avant(r.k==='chez'?Object.assign(Object.create(r),{foyer:r.feu15||null}):r)}
{const avant=batir7;batir7=k=>fiches15[k]&&refaites15.has(k)&&layered&&!R.software?batirFin15(k):avant(k)}
//@@ maisons.js
'use strict'
// Les maisons, une par une. Chaque fiche garde le plan, les places, les lits et les histoires écrites dans foyers.js et interieurs.js ; ici, on refait ce que l'on voit et ce que l'on touche.
// Repère : le milieu de la salle, la porte au sud (z négatif). Sur un mur : x le long, y la hauteur, la salle vers -z. Nord : x vers le levant ; est : x vers le sud ; ouest : x vers le nord ; sud : x vers le couchant.
// ---- Chez Anselme, Clarisse et Lison -------------------------------------------------------------------------------------------------------
// Un ancien champion, une arbitre, une petite fille. La tribune du dernier tournoi est montée contre le mur : Lison dort dans la loge. Au milieu, le vrai cercle d'entraînement.
{
 const F=interieurs7.gradins,VIN=0x7a2630,NUIT=0x24406f,OR=0xd9a441,LIN=0xf0e2c2,VERT=0x3f7050,ROSE=0xc8687a,bois=0x4e2a20,clair=0x8f5836
 F.lampes=[[-3.5,1.4,-1.2,10,true],[.6,2.9,.0,14]]
 F.regards=[['La coupe cabossée',-3.5,-2.5,'Trois ans qu’Anselme y buvait son café. Clarisse a fini par y planter une marguerite. « Elle est mieux arrosée que moi », dit Anselme.'],['Le tableau',3.4,-2.2,'« Vaisselle : Grand-père 41, Lison 43. » En dessous, d’une autre écriture : « Contestation déposée. » Et encore dessous : « Rejetée. C. »'],['Le cercle d’entraînement',.4,-1.1,'Un vrai cercle, peint par Anselme et repeint par Lison. Ici, on règle les disputes en trois manches. Moustique, le chat, a gagné l’hiver dernier.'],['La toise',1.6,-3.0,'Un trait par anniversaire. Le dernier est tout en haut du ruban rouge. À côté, minuscule : « Dans deux ans, je bats Papi. »']]
 F.ronds=[[2.85,-2.75,.45],[-2.4,-2.7,.34],[-3.42,.20,.26]]
 // Ce que Lison a dessiné : un chevalier, le chat Moustique, un soleil. x0, y0 : le milieu ; s : la taille.
 const dessin=(M,x0,y0,s,z)=>{const p=L=>L.map(([a,b])=>[x0-a*s,y0+b*s]),t9=(L,c,w=.0075)=>craie15(M,p(L),z,w,c),rond=(x,y,r,c,w)=>craie15(M,p(tour15(9,r,x,y)),z,w,c),b=0xf2eee2,j=0xf0d070,r=0xe89a90,v=0x9cc4e0
  rond(-.62,.62,.13,j);for(let i=0;i<8;i++){const a=i*tau/8;t9([[-.62+sin(a)*.18,.62+cos(a)*.18],[-.62+sin(a)*.27,.62+cos(a)*.27]],j,.006)}
  t9([[-.16,.28],[-.20,.60],[-.02,.74],[.16,.60],[.12,.28]],b);t9([[-.16,.28],[.12,.28]],b);t9([[-.12,.50],[.09,.50]],b,.011);t9([[-.02,.74],[-.10,.96],[.10,1.0],[.24,.88]],r,.010);t9([[-.14,.26],[-.24,-.18],[.20,-.18],[.10,.26]],b);t9([[-.10,-.18],[-.12,-.50],[-.22,-.52]],b);t9([[.08,-.18],[.10,-.50],[.20,-.52]],b);t9([[.13,.12],[.36,.20]],b);t9([[.36,.02],[.40,.86]],v,.011);t9([[.27,.24],[.49,.20]],v,.009);t9([[-.18,.12],[-.36,.02]],b);rond(-.44,-.04,.15,r)
  t9([[.74,-.50],[.70,-.22],[.92,-.18],[1.02,-.50]],b);rond(.70,-.08,.115,b);t9([[.61,-.01],[.59,.13],[.68,.03]],b);t9([[.74,.03],[.82,.12],[.81,-.03]],b);t9([[1.02,-.46],[1.18,-.30],[1.12,-.12]],b);for(const q of [-1,1])t9([[.60,-.08+q*.015],[.46,-.08+q*.055]],b,.0035);for(const q of [-.04,.05])t9([[.70+q,-.05],[.70+q,-.08]],b,.009)
  t9([[-.90,-.56],[-.30,-.53],[.30,-.57],[1.20,-.54]],0x9ad0a0,.006)}
 F.murs={
  nord(M){craft.window(M,-3.6,2.25,1.0,1.35);craft.window(M,4.02,2.25,.86,1.35);banniere15(M,-.98,3.42,-.02,.86,1.42,VIN,'heaume');banniere15(M,.22,3.42,-.02,.86,1.42,NUIT,'etoile');fanions15(M,[[-3.0,3.42,-.06],[-2.35,3.24,-.08],[-1.62,3.40,-.06]],[OR,ROSE,NUIT,LIN,VERT]);
   // Deux écus du tournoi encadrent la fenêtre d'Anselme.
   for(const [x,c,m] of [[-4.42,VIN,'lacis'],[-2.62,NUIT,'coeur']])M.at(x,1.72,-.02,0,()=>{decoupe13(M,miroir15([...souple15([[0,.22],[.10,.205],[.185,.215],[.190,.05],[.140,-.12],[0,-.25]],2)]),.030,c,{l:g9.email,b:.010,dos:false});M.at(0,0,-.001,0,()=>motifs15[m](M,mur15(0,0,0,.140),LIN,OR,.9));clous13(M,[[-.16,.19,-.002],[0,.198,-.002],[.16,.19,-.002]],[0,0,-1],{pas:.075})})},
  est(M){craft.window(M,-1.9,2.25,1.05,1.4)
   tableau15(M,1.92,2.12,-.035,1.72,1.06,(M,z)=>{ecrit15(M,'Vaisselle',.76,.335,.105,z);trait15(M,[[.76,.300],[.40,.306],[.10,.298]],z,.004);ecrit15(M,'Papi 41',.76,.165,.078,z);baton15(M,.745,.070,.058,z,41,{w:.0032});ecrit15(M,'Lison 43',.76,-.070,.078,z,{c:0xf0d070});baton15(M,.745,-.165,.058,z,43,{w:.0032,c:0xf0d070});ecrit15(M,'Conteste !',.70,-.315,.060,z,{c:0x9cc4e0,penche:.18});ecrit15(M,'Rejete. C.',.60,-.425,.060,z,{c:0xe89a90});dessin(M,-.42,-.02,.36,z)},{bois})
   // Le règlement encadré, le sifflet, les deux fanions de l'arbitre.
   M.at(.28,2.12,-.030,0,()=>{cadre13(M,0,0,0,rect13(.46,.60),[[.045,0],{c:bois,l:g9.bois},[.045,.016],[.034,.028],{c:OR,l:g9.metal,o:orn9.perles},[.010,.022],{c:bois,l:g9.bois},[-.002,.008]]);face13(M,[[-.23,-.30,-.008],[.23,-.30,-.008],[.23,.30,-.008],[-.23,.30,-.008]],[0,0,-1],[[-.23,-.3],[.23,-.3],[.23,.3],[-.23,.3]],0xeeddb4,g9.mat);ecrit15(M,'Regles',.165,.185,.062,-.0092,{c:0x7a2a24});for(let i=0;i<6;i++){ecrit15(M,String(i+1),.185,.105-i*.072,.034,-.0092,{c:0x7a2a24});trait15(M,[[.140,.120-i*.072],[0,.122-i*.072],[-.18+.05*((i*3)%4),.119-i*.072]],-.0092,.0042,0x4a3a34)}tache15(M,rond13(-.13,-.235,.035,9),mur15(0,0,-.0092,1),0xa82a2a,{l:g9.email})})
   for(const [s,c] of [[-1,0xb8434a],[1,0x24406f]])M.at(-.42+s*.02,1.98,-.055,0,()=>{M.cyl(0,.0,0,.009,.009,.86,bois,g9.bois,6);M.lathe(0,.43,0,[[.009,0],[.018,.012],[0,.032]],OR,g9.metal,7);nappe13(M,4,3,(u,v)=>[-s*(.008+u*.30),.40-v*.24-.02*sin(u*5),-.012*sin(u*6)],c,g9.etoffe,{vers:[0,0,-1],dos:.003})},{rz:s*.38})},
  ouest(M){ // la tablette des coupes au-dessus du râtelier d'épées de bois
   tablette15(M,1.15,2.02,-.02,1.75,.24,{c:clair,bois});[[-.68,.95,OR,0],[-.34,1.18,0xc3ccdb,0],[.02,.84,0xc98a4a,1],[.36,1.08,0xc3ccdb,0],[.70,.98,OR,0]].forEach(([u,s,c,k],i)=>coupe15(M,1.15+u,2.02,-.14,s,c,{cabosse:k,ry:i*.7}));patere15(M,1.15,1.62,-.02,1.75,[-.66,-.36,0,.36,.66],{bois,clair});for(const u of [-.51,.18])arme9(M,'bois-sword',1.15+u,1.63,-.085,0,.62,{fin:.16});M.at(1.90,1.47,-.09,0,()=>{for(let q=0;q<4;q++)M.lathe(0,0,0,[[.235,-.004],[.210,.012],[.130,.034],[.050,.050],[0,.054]],q%2?VIN:LIN,g9.email,5,{rx:-PI/2,from:q*PI/2,arc:PI/2});ring3(M,0,0,-.004,.236,.015,0x4a4652,g9.metal,22,{rx:PI/2});M.lathe(0,0,0,[[.070,.040],[.050,.070],[.018,.082],[0,.084]],0xb8862f,g9.metal,12,{rx:-PI/2})})},
  sud(M){for(const s of [-1,1])craft.window(M,s*3.15,2.2,1.05,1.4)
   // Les manteaux de la famille : un grand, un droit, un tout petit. En face, la toise.
   patere15(M,1.72,1.78,-.02,1.36,[-.50,-.17,.17,.50],{bois,clair});cape15(M,1.22,1.72,-.09,{w:.50,h:1.24,c:VIN,d:OR});cape15(M,1.55,1.72,-.09,{w:.40,h:1.06,c:0x2a2632,d:LIN,plis:3});patere15(M,2.24,1.18,-.02,.30,[0],{bois,clair});cape15(M,2.24,1.13,-.09,{w:.30,h:.62,c:ROSE,d:LIN,plis:3});chapeau15(M,1.89,1.79,-.125,{c:0x4a3a2c,ruban:VIN,plume:LIN,rx:-1.36,rz:.25});bottes15(M,1.30,-.24,.1,{});bottes15(M,1.66,-.22,-.1,{c:0x2a2224,revers:0x5a5260,s:.92});bottes15(M,2.20,-.20,.2,{c:0x7a4a30,revers:ROSE,s:.62})
   toise15(M,-1.62,.40,-.02,1.32,[[.38,'2 ans'],[.52,'3 ans'],[.67,'4 ans'],[.80,'5 ans'],[.93,'6 ans'],[1.06,'7 ans']],{bois,c:0xb98a56})}}
 F.meuble=(M,r,g)=>{
  // La tribune : trois rangs de vrai bois, des panneaux peints à plate-bande, des nez-de-marche moulurés, un escalier sur le côté.
  const P9=[[VIN,'heaume'],[LIN,'lacis'],[NUIT,'etoile'],[LIN,'coeur'],[VIN,'heaume']];for(let k=0;k<3;k++){const y=.49+k*.46,z=2.40+k*.5;M.at(.80,0,0,0,()=>{M.box(0,y-.27,z+.30,4.60,.44,.56,bois,g9.bois,{skip:'tuf'});P9.forEach(([c],i)=>{const [q,m]=P9[(i+k)%5];panneau13(M,-1.84+i*.92,y-.255,z,.92,.40,{c:bois,c2:clair,b:.050,milieu:mixColor(q,clair,.18),chevilles:false});marque15(g9.mat,()=>motifs15[m](M,mur15(-1.84+i*.92,y-.255,z+.0010,.115),q===LIN?VIN:LIN,OR,.95))});M.at(0,y-.046,z+.265,0,()=>plateau13(M,rect13(4.70,.62),0,.046,clair,{lt:g9.planche}))})}
  for(const s of [-1,1])for(let k=0;k<3;k++)M.lathe(.80+s*2.30,.49+k*.46-.02,2.42+k*.5,[[.034,-.46],[.034,-.05],[.046,-.02],[.046,.02],[.026,.045],[.042,.085],[.030,.120],[0,.130]],bois,g9.bois,6)
  for(let i=0;i<5;i++){const y=.235*(i+1),z=2.42+i*.29;M.at(-1.80,0,z,0,()=>{pave13(M,0,y-.020,.13,.50,.040,.32,clair,g9.bois);pave13(M,0,y-.130,.0,.46,.180,.024,mixColor(bois,clair,.3),g9.bois,{skip:'btu'})})}for(const s of [-1,1])M.at(-1.80+s*.235,0,0,PI/2,()=>decoupe13(M,[[-3.88,0],[-2.40,0],[-2.40,.20],[-3.60,1.17],[-3.88,1.17]],.022,bois,{b:.004}))
  ;[[-.95,0,VIN,'etoile',.2],[.80,0,OR,'heaume',-.05],[2.35,0,NUIT,'coeur',-.2],[-.10,1,ROSE,'rose',.1],[1.55,1,VERT,'lacis',-.15]].forEach(([x,k,c,m,ry],i)=>coussin15(M,x,.49+k*.46,2.645+k*.5,.46,.42,.115,c,{ry,motif:m,c2:c===OR?VIN:LIN,c3:c===OR?VIN:0xe0b04c,creux:.22,n:6,dessous:true}))
  // La loge de Lison : un dais rayé, une balustrade, son lit fait à moitié.
  M.at(1.90,.98,3.37,PI/2,()=>literie15(M,{w:.76,l:1.84,C:[ROSE,LIN,0xe0a0a8],c2:OR,carres:'damier',lisere:ROSE,defait:1}));dais15(M,1.90,3.36,2.02,.90,1.41,2.98,ROSE,LIN,{bois});M.at(1.90,1.41,2.92,0,()=>{for(let i=0;i<9;i++)M.lathe(-.88+i*.22,0,0,[[.016,0],[.024,.05],[.013,.12],[.022,.20],[.013,.28],[.018,.34]],clair,g9.bois,5);pave13(M,0,.360,0,1.98,.036,.056,bois,g9.bois)})
  // Moustique a gagné l'hiver dernier : il garde le meilleur coussin.
  M.at(-1.02,1.41,3.62,.5,()=>{coussin13(M,0,0,0,.50,.46,.10,0x5a6a8a,{creux:.30,n:6});sculpte13(M,'chat',0,.062,0,{s:1.12,c:0xd08a3c,l:g9.velours,patine:.7,teinte:(x,y,z)=>sin(z*62+x*22)>.55?0xa8622a:y<.045&&z<-.06?0xf0dcc0:0xd08a3c})})
  // Le cercle, là où tout se règle.
  cercle15(M,.5,-.5,1.45,{bois:0xa8743e,ry:.3})
  // Le coin du feu d'Anselme : son fauteuil, un plaid, le guéridon, et la coupe où pousse une marguerite.
  meubler.atre(M,-4.6,-1.2,-PI/2,{linteau:0x5a3020,manteau:2.1});rond15(M,-2.62,-1.0,.92,{fond:VIN,bord:0x3a1c22,fil:OR,clair:LIN,motif:'heaume',ronde:'coeur'});M.at(-2.95,0,-1.0,PI/2,()=>fauteuil15(M,{c:VIN,bois:noyer13,plaid:{c:0x3f5a52,c2:LIN}}));gueridon15(M,-3.42,.20,{r:.25,h:.58});bougie15(M,-3.50,.58,.12,{h:.085,n:2});M.at(-3.33,.58,.27,.5,()=>{livre15(M,0,0,0,{w:.105,d:.145,cuir:0x3a5a48,lignes:6})});M.at(-3.52,.58,.32,0,()=>{tour13(M,[[.036,0,0xc98a5a],[.044,.020,0xc98a5a],[.040,.075,0xc98a5a],[.043,.090,0xc98a5a],[.036,.086,0xc98a5a],[.030,.050,0x4a2a1c]],10);M.strand(courbe29([[.040,.074,0],[.070,.066,0],[.066,.030,0],[.040,.026,0]],2),()=>.006,0xc98a5a,g9.email,5)})
  tabouret15(M,-3.5,-2.78,{h:.44,c:clair,p:bois});M.at(-3.5,.432,-2.78,.6,()=>{coupe15(M,0,0,0,1.5,OR,{cabosse:1});M.lathe(0,0,0,[[.098,.330],[0,.338]],0x3a2418,g9.mat,10);const T9=courbe29([[0,.33,0],[.02,.47,-.01],[.05,.60,-.03]],3);tige13(M,T9,.0060);for(const [h,a] of [[.42,1.2],[.48,-1.4]])feuille13(M,[.014,h,-.005],[sin(a),.6,cos(a)],[0,1,.2],.085,.030);const F9=repere13([.05,.603,-.03],[.25,.75,-.6]);for(let i=0;i<11;i++)petale13(M,F9,i*tau/11,{r:.012,L:.050,W:.018,e:.10,ouvre:.25,creux:.15,A:tons13(0xf0e6dc),B:tons13(0xffffff),faces:2,mince:true,rangs:forme13.ovale});coeur13(M,F9,.019,.012,{A:tons13(0xd8902c),B:tons13(0xf6cc50)})})
  M.at(-3.4,0,2.85,PI/2,()=>lit15(M,{w:1.12,l:1.92,C:[VIN,LIN,0xb87a48],c2:OR,bois,clair,motif:'heaume',lisere:VIN}));M.at(-2.62,0,2.02,0,()=>bottes15(M,0,0,2.4,{c:0x6a4a38,revers:0xd9c8a8,s:.62}))
  // Gustave, le pigeon, sur son perchoir : une couronne de brins, trois grains.
  M.at(-2.4,0,-2.7,0,()=>{M.lathe(0,0,0,[[.20,0],[.215,.016],[.17,.036],[.060,.052],[.038,.085],[.046,.14],[.026,.30],[.034,.62],[.022,.86],[.036,1.02],[.028,1.10]],bois,g9.bois,11);M.lathe(0,1.10,0,[[.028,0],[.13,.018],[.185,.050],[.190,.066],[.165,.052],[0,.030]],clair,g9.bois,14);for(let i=0;i<22;i++){const a=i*2.4,q=.150+.012*sin(i*3);M.strand([[sin(a)*q,1.150+.006*(i%4),cos(a)*q],[sin(a+.55)*(q+.008),1.158+.007*(i%3),cos(a+.55)*(q+.008)],[sin(a+1.05)*q,1.150+.005*(i%2),cos(a+1.05)*q]],()=>.0052,i%3?0xc9a055:0x9a7434,g9.etoffe,3)}M.at(0,1.150,0,.6,()=>oiseau15(M,0xa9b2c2,0x707c90,1.25))})
  // Clarisse : tout est droit. Un lit en damier, un lutrin, le livre des règles.
  M.at(4.1,0,-.6,PI,()=>lit15(M,{w:1.05,l:1.95,C:[0x2a2632,0xf0e8d8],c2:OR,carres:'damier',bois:0xb8ab94,clair:0xe6dfcf,motif:'etoile',lisere:0x2a2632,drap:0xfaf6ec}));tapis15(M,3.02,-.6,.74,1.40,{fond:0xe6dcc4,bord:0x2a2632,fil:OR,motifs:['etoile'],c:0x2a2632,s:.20,semis:false});lutrin15(M,3.88,1.02,PI/2,{bois:0x3a2c30,clair:0x6a4a3c,livre:{cuir:0x24406f}})
  // Le tonneau des épées de bois et la corbeille de balles.
  tonneau15(M,3.02,0,-2.92,{r:.25,h:.56});for(let i=0;i<4;i++){const a=i*1.6+.3,s=sin(a),k=cos(a);fichee15(M,3.02+s*.09,.66+.03*(i%2),-2.92+k*.09,{ry:a,rx:.15+.03*i,c:i%2?0xc99a62:0xb98350,fil:[VIN,NUIT,VERT,OR][i]})}panier15(M,2.62,0,-2.50,{r:.21,h:.19,n:12});[[0,0,VIN],[.11,.03,NUIT],[-.10,.05,OR],[.02,-.11,ROSE],[-.04,.11,LIN],[.04,.02,VERT,.11]].forEach(([a,b,c,h=0],i)=>{M.ball(2.62+a,.165+h,-2.50+b,.066,.064,.066,c,g9.cuir,8);M.lathe(2.62+a,.165+h,-2.50+b,[[.0655,-.007],[.0675,.007]],LIN,g9.etoffe,8,{rx:i,rz:i*.7})})
  meubler.lustre(M,.6,2.98,.2,.56,6,bois)}
}
//@@ biensneufs.js
'use strict'
// Les biens, meublés pour de bon. La Maison du Pont d'abord : le vieux guetteur est parti, son ouvrage est resté. Puis les pièces du catalogue que tout le monde voit en y entrant.
// Rien de ce que tu as posé ne bouge : ce qui s'ajoute au bas d'un mur ne vient que là où rien n'est posé, et seul un mobilier d'origine, jamais touché, reçoit de quoi garnir sa table.
// ---- Le catalogue ----------------------------------------------------------------------------------------------------------------------------
// Même nom, même prix, même place au sol, même hauteur : ce qui est posé reste posé.
{
 const F=furnishings,ici=()=>nidR?.bien==='pont'?['pont','clef','pont']:['heaume','etoile','heaume']
 F.banc.make=M=>{const o=livery(),m=ici();banc15(M,{w:1.70,h:1.40,fond:.60,galette:o.main,coussins:[[o.main,m[0],o.hem,o.hem],[o.two,m[1],o.main,o.hem],[o.main,m[2],o.hem,o.hem]]})}
 F.grande_table.make=M=>{const o=livery();table15(M,{w:1.8,d:.88,h:.783,chemin:{c:o.main,c2:o.hem,l:.34,L9:.17}})}
 F.tapis_rond.make=M=>{const o=livery();rond15(M,0,0,.85,{fond:mixColor(o.main,0x301018,.12),bord:mixColor(o.two,0x1c1a2a,.45),fil:o.hem,clair:0xf0dfb8})}
 F.bibliotheque.make=M=>biblio15(M)
 // Ce que l'on pose sur la table : trois vraies cires sur un plateau de laiton, une cruche et ses gobelets, une coupe de fruits, un livre ouvert.
 const cires=[[-.052,.018,.150,.0165],[.042,-.030,.105,.0165],[.040,.048,.068,.0175]]
 const neuf=(k,make,vivant)=>{const G=nidGoods[k];if(!G)return;G.make=make;if(vivant)G.vivant=vivant;furnishings[k]=G}
 neuf('chandelles',M=>{M.lathe(0,0,0,[[.086,0],[.108,.004],[.116,.016],[.110,.018],[.100,.008],[0,.006]],0xd9a441,g9.metal,20,{sz:.80});for(const [x,z,h,r] of cires)cire13(M,x,.008,z,h,r,floor(h*90));for(const s of [-1,1])M.strand(courbe29([[s*.106,.012,-.026],[s*.128,.026,-.014],[s*.128,.026,.014],[s*.106,.012,.026]],3),()=>.0042,0xd9a441,g9.metal,5)},'cires15')
 vivants29.cires15=g=>{flammes12(g,cires.map(([x,z,h,r])=>[x,.008+h+r*.30,z]),.046);return ()=>{}}
 F.pichet.make=M=>{const c=0xb9693c,c2=0xe9d8b4;tour13(M,[[.058,0,c],[.078,.012,c],[.092,.060,c],[.090,.105,c2],[.074,.140,c2],[.050,.168,c],[.044,.192,c],[.056,.222,c],[.052,.226,c],[.040,.196,0x5a2e1c],[.030,.150,0x5a2e1c]],18,{x:-.10});for(let i=0;i<9;i++){const h=i*tau/9;tache15(M,[[-.012,.106],[.012,.106],[.007,.126],[-.007,.126]],(u,v)=>{const R9=mix(.0905,.079,(v-.105)/.035)+.0008,a=h+u/R9;return {p:[-.10+sin(a)*R9,v,-cos(a)*R9],n:[sin(a),.3,-cos(a)]}},0x2f5f7a,{l:g9.email})}M.strand(courbe29([[-.148,.204,0],[-.200,.196,0],[-.208,.130,0],[-.186,.072,0]],3),u=>.0100-.002*u,c,g9.email,7);M.lathe(-.10,.196,0,[[.040,0],[0,.002]],0x7a1f2a,g9.verre,14);for(const [x,z] of [[.075,-.045],[.115,.055]]){tour13(M,[[.024,0,0xb7bdc9],[.030,.006,0xb7bdc9],[.022,.016,0xb7bdc9],[.032,.050,0xb7bdc9],[.036,.088,0xb7bdc9],[.032,.088,0xb7bdc9],[.026,.040,0x8a8f9c]],13,{g:g9.metal,x,z});M.lathe(x,.064,z,[[.0318,0],[0,.001]],0x7a1f2a,g9.verre,11)}}
 F.fruits.make=M=>{tour13(M,[[.070,0,0x7a4a2c],[.080,.010,0x7a4a2c],[.050,.026,0x7a4a2c],[.120,.056,0x9a6238],[.172,.092,0x9a6238],[.180,.100,0xb87a48],[.168,.098,0x8a5530],[.100,.060,0x6a3e24],[0,.046,0x6a3e24]],20,{g:g9.bois});const fruit=(x,y,z,r,c,k=.92)=>{M.ball(x,y,z,r,r*k,r,c,g9.email,11);M.strand([[x,y+r*k*.86,z],[x+.004,y+r*k+.016,z+.002]],()=>.0022,0x4a3020,g9.bois,3)};fruit(-.070,.112,-.045,.052,0xc23a2c);fruit(.050,.114,-.062,.050,0x9ab83c);fruit(.082,.112,.040,.052,0xd8902c);fruit(-.030,.112,.070,.050,0xc8452c);fruit(.004,.172,-.006,.050,0xd04a34);M.lathe(-.098,.092,.040,[[0,0],[.034,.012],[.040,.034],[.026,.062],[.014,.082],[0,.088]],0xc8c04c,g9.email,11,{rz:.5});for(let i=0;i<17;i++){const a=i*2.4,q=.010+.0068*i**.7,t9=i/17;baie13(M,[.118+sin(a)*q*.8+t9*.030,.118-t9*.030+.010*cos(i),-.026+cos(a)*q],.0145,i%3?0x4a2a5e:0x5e3a78)}feuille13(M,[.10,.142,-.01],[.4,.4,.5],[0,1,0],.070,.034,{})}
 F.grimoire.make=M=>livre15(M,0,0,.005,{w:.200,d:.275,cuir:0x5a1f2a,lignes:11,image:(M,p)=>{tache15(M,[[-.9,-.9],[.9,-.9],[.9,.9],[-.9,.9]],p,0x24406f,{l:g9.mat,dz:.0012});marque15(g9.mat,()=>motifs15.heaume(M,p,0xe8dcc0,0xd9a441,.95));fil15(M,[[-.9,-.9],[.9,-.9],[.9,.9],[-.9,.9],[-.9,-.9]],p,.007,0xd9a441,{l:g9.metal,dz:.0020})}})
}
// La bibliothèque : un meuble bas à deux portes, quatre rayons, des livres qui penchent, ce que l'on pose devant ; une corniche, un globe au faîte. 1,55 sur 0,42.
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
// Les portes du dedans : elles s'ouvrent devant celui qui vient et se referment derrière lui. Rien ne tourne quand personne n'approche.
{let hier=0;const avant=drawRoom;drawRoom=()=>{avant();const L=roomNow?.vantaux15,d=clamp(t-hier,0,.1);hier=t;if(L)for(const p of L){const but=hypot(here.x-p.x,here.z-p.z)<p.pres?p.ouvre:0;if(!but&&!p.ang)continue;if(but&&abs(p.ang)<.04&&!p.bruit){p.bruit=true;foley(300,140,.28,.045)}if(!but&&abs(p.ang)<.04)p.bruit=false;p.ang+=(but-p.ang)*(1-Math.exp(-d*(but?7:3.2)));if(!but&&abs(p.ang)<.003)p.ang=0;p.pivot.rotation.y=p.ang}}}
// ---- La salle au-dessus de l'arche ---------------------------------------------------------------------------------------------------------------
{
 const R9=rooms.pont2,BOIS=0x4a2c1e,CLAIR=0x8f5f36,FER=0x4a4652,OR=0xd9a441,CORDE=0xc9ab74
 for(const f of [...R9.cotes.nord.fenetres,...R9.cotes.sud.fenetres])f.force=f.soleil?.52:.34 // le jour caresse le bois, il ne le brûle plus
 R9.cotes.ouest.masques=[[-2.75,-1.45,1.3,3]];R9.cotes.est.masques=[[1.42,2.75,1.3,3]]
 // Ce que les murs portent déjà : on n'y accroche rien par-dessus.
 fixes29.pont2={...fixes29.pont2,ouest:()=>[[-2.75,-1.15,1.0,2.5],[1.42,2.62,1.2,2.5]],est:()=>[[1.42,2.75,1.2,2.6],[-.42,-.12,1.4,2.4]],sud:()=>[[-1.3,1.3,1.2,2.6]]}
 const base=R9.fixes.map(q=>q.slice()),pose=r=>nidDe9(r)||[],libre=(r,x,z,w,d)=>!pose(r).some(o=>{const G=nidGoods[o.k];if(!G||['mur','plafond','tapis'].includes(G.kind))return false;const [a,b]=nidHalf(o),c=abs(cos(o.h)),s=abs(sin(o.h)),X=a*c+b*s,Z=a*s+b*c;return abs(o.x-x)<X+w/2&&abs(o.z-z)<Z+d/2})
 // La meilleure place de la ville : un banc-coffre dans l'oriel, trois carreaux de velours, deux coussins brodés, un plaid oublié.
 const oriel=(M,N,o)=>{M.at(0,0,N,0,()=>{M.box(0,.22,-.31,2.56,.40,.56,BOIS,g9.bois,{skip:'tufb'});for(let i=0;i<4;i++){const x=-.96+i*.64;panneau13(M,x,.235,-.602,.64,.37,{c:BOIS,c2:CLAIR,b:.050,chevilles:false});marque15(g9.bois,()=>motifs15[i%3?'pont':'clef'](M,mur15(x,.235,-.6010,.095),poirier13,loupe13,.95))}listel15(M,0,.02,-.598,2.60,.045,.020,BOIS);M.at(0,.418,-.335,0,()=>plateau13(M,rect13(2.68,.66),0,.040,CLAIR,{lt:g9.planche}));for(const s of [-1,1])M.at(s*1.300-.028,0,-.335,PI/2,()=>decoupe13(M,[[-.33,.44],[.30,.44],...souple15([[.325,.52],[.30,.62],[.20,.66],[.05,.64],[-.10,.70],[-.20,.82],[-.33,.86]],2)],.056,BOIS,{b:.006}))
   for(let i=-1;i<=1;i++)coussin13(M,i*.825,.458,-.335,.81,.60,.125,i?o.main:o.two,{creux:.14,n:7,carre:3.4,coins:.03,passe:o.hem});coussin15(M,-1.05,.735,-.140,.42,.42,.20,o.two,{rx:-1.20,rz:.10,ry:-.10,motif:'pont',c2:o.main,c3:o.hem,creux:.12,n:6,dessous:true});coussin15(M,.98,.730,-.150,.40,.40,.20,o.main,{rx:-1.16,rz:-.14,ry:.16,motif:'rose',c2:o.hem,c3:o.hem,creux:.12,n:6,dessous:true});livre15(M,.36,.572,-.36,{ry:.5,rx:-.03,w:.135,d:.185,cuir:0x2f5a40,lignes:7})})}
 // Le treuil de la herse, rouillé dans son logement : deux chevalets, un tambour, sa corde, sa roue à cliquet, ses manivelles. Les pigeons en ont fait leur maison.
 const treuil=(M)=>M.at(0,0,-1.95,0,()=>{
  for(const s of [-1,1]){M.at(s*.80-.045,0,0,PI/2,()=>decoupe13(M,miroir15([[0,1.10],...souple15([[.085,1.09],[.115,1.02],[.095,.93],[.105,.80],[.170,.50],[.250,.22]],2),[.300,.10],[.340,0],[.220,0],...souple15([[.150,.20],[.080,.34],[0,.38]],2)]),.090,BOIS,{b:.010}));pave13(M,s*.80,.045,0,.150,.090,1.04,BOIS,g9.bois,{b:.012});M.lathe(s*.80,.86,0,[[.050,-.062],[.088,-.058],[.088,.058],[.050,.062]],FER,g9.metal,12,{rz:PI/2});for(const q of [-.36,.36])clou13(M,[s*.80,.092,q],[0,1,0],.020,FER,g9.metal,6)}
  pave13(M,0,.150,0,1.52,.090,.075,BOIS);M.lathe(0,.86,0,[[.120,-.700],[.176,-.695],[.176,-.500],[.150,-.480],[.150,.420],[.176,.440],[.176,.695],[.120,.700]],CLAIR,g9.bois,14,{rz:PI/2});for(const x of [-.60,.56])M.lathe(x,.86,0,[[.177,-.020],[.183,-.016],[.183,.016],[.177,.020]],FER,g9.metal,16,{rz:PI/2})
  for(let i=0;i<11;i++){const x=-.36+i*.066;M.lathe(x,.86,0,[[.150,-.032],[.176,-.024],[.187,0],[.176,.024],[.150,.032]],i%3?CORDE:mixColor(CORDE,0x5a3f20,.22),g9.etoffe,14,{rz:PI/2})}for(const s of [-1,1])M.strand([[s*.30,.88,-.186],[s*.30,.44,-.204],[s*.30,.02,-.20]],()=>.020,CORDE,g9.etoffe,6)
  // La roue à cliquet et son verrou.
  M.at(-.665,.86,0,PI/2,()=>decoupe13(M,Array.from({length:32},(_,i)=>{const a=-i*tau/32,q=[.285,.300,.335,.262][i%4];return [sin(a)*q,cos(a)*q]}),.040,FER,{l:g9.metal,b:.004}));M.strand(courbe29([[-.655,1.24,.16],[-.655,1.21,.05],[-.655,1.17,-.02]],3),u=>.022-.008*u,FER,g9.metal,6);M.strand([[-.655,1.24,.16],[-.80,1.24,.16]],()=>.014,FER,g9.metal,6)
  for(const s of [-1,1]){M.cyl(s*.98,.86,0,.026,.026,.26,FER,g9.metal,9,{rz:PI/2});M.at(s*1.085,.86,0,0,()=>{M.strand(courbe29([[0,-.03,0],[0,.10,.03],[0,.24,.02],[0,.34,0]],3),()=>.021,FER,g9.metal,7);M.ball(0,0,0,.040,.040,.040,FER,g9.metal,8)},{rx:s*.5});const y=.86+.34*cos(.5),z=s*.34*sin(.5);M.lathe(s*1.085,y,z,[[.012,0],[.026,.020],[.030,.090],[.024,.160],[.030,.215],[.016,.235],[0,.237]],0xb98350,g9.bois,9,{rz:-s*PI/2})}
  // La grille où filent les chaînes.
  M.box(0,.012,-.16,1.30,.020,.74,0x140e0c,g9.mat,{skip:'u'});for(let i=0;i<8;i++)pave13(M,-.56+i*.16,.032,-.16,.030,.026,.74,FER,g9.metal,{b:.005});for(const z of [-.50,-.16,.18])pave13(M,0,.036,z,1.34,.026,.034,FER,g9.metal,{b:.005});for(const s of [-1,1]){pave13(M,s*.69,.030,-.16,.085,.060,.88,0xc8b896,g9.pierre,{b:.012});pave13(M,0,.030,-.16+s*.425,1.46,.060,.085,0xc8b896,g9.pierre,{b:.012})}
  // Le nid, deux œufs, sa locataire, et l'autre qui surveille.
  M.at(.14,1.030,.01,0,()=>{M.lathe(0,0,0,[[.075,-.010],[.128,.010],[.150,.050],[.138,.078],[.112,.070],[.080,.036],[0,.026]],0xa9803c,g9.etoffe,14);for(let i=0;i<26;i++){const a=i*2.4,q=.128+.018*sin(i*3.1),y=.022+.013*(i%5);M.strand([[sin(a)*q,y,cos(a)*q],[sin(a+.55)*(q+.014),y+.012,cos(a+.55)*(q+.014)],[sin(a+1.1)*(q+.004),y+.002,cos(a+1.1)*(q+.004)]],()=>.0050,i%3?0xc9a055:0x8f6c30,g9.etoffe,3)}M.at(-.012,.040,.004,.9,()=>oiseau15(M,0xb4bccb,0x7c88a0,1.25));M.ball(.066,.062,-.050,.022,.028,.022,0xf6f0e2,g9.email,7)})
  M.at(-.80,1.098,.0,-.7,()=>oiseau15(M,0x8f9ab2,0x5c6784,1.15))})
 // Un pan de mur, dans son repère. Au couchant : la vraie porte de l'escalier, ouverte, sa lanterne, la cape du guetteur. Au levant : sa longue-vue et le plan du pont. Au sud : le registre et la cloche.
 const murs={
  ouest(M){ // une lanterne veille dans l'escalier : la porte ouverte, les marches ne descendent plus dans le noir
   M.strand(courbe29([[-.02,1.44,1.02],[-.10,1.50,1.02],[-.17,1.47,1.02],[-.17,1.41,1.02]],3),()=>.011,FER,g9.metal,6);lanterne15(M,-.17,1.02,1.02,{s:1.0,ry:.4})
   patere15(M,-2.10,1.80,-.02,1.14,[-.40,0,.40],{bois:BOIS,clair:CLAIR});cape15(M,-2.50,1.74,-.09,{w:.48,h:1.18,c:0x2f4a5e,d:OR,plis:4});chapeau15(M,-2.10,1.80,-.13,{c:0x54402c,ruban:0x2f4a5e,plume:0xe8dcc0,rx:-1.36,rz:-.2});M.at(-1.70,1.775,-.125,0,()=>{ring3(M,0,-.075,0,.062,.0065,FER,g9.metal,16,{rx:PI/2});for(let i=0;i<4;i++)M.at(0,-.135,0,0,()=>{M.box(0,-.085,0,.014,.17,.012,i%2?OR:FER,g9.metal);ring3(M,0,.012,0,.024,.006,i%2?OR:FER,g9.metal,9,{rx:PI/2});M.box(.020,-.150,0,.032,.030,.010,i%2?OR:FER,g9.metal)},{rz:(i-1.5)*.20})});bottes15(M,-2.42,-.20,.12,{c:0x3a2a20})
   for(const [u,y] of [[-1.31,1.92],[1.62,1.92]]){M.strand(courbe29([[u,y+.30,-.01],[u,y+.36,-.10],[u,y+.32,-.22],[u,y+.24,-.24]],3),()=>.012,FER,g9.metal,6);M.lathe(u,y+.26,-.012,[[.012,-.05],[.030,-.045],[.030,.045],[.012,.05]],FER,g9.metal,8);lanterne15(M,u,y-.17,-.24,{s:1.12})}
   M.at(2.20,1.84,-.03,0,()=>{decoupe13(M,miroir15([...souple15([[0,.33],[.14,.315],[.27,.325],[.275,.08],[.205,-.17],[0,-.36]],2)]),.034,0x24406f,{l:g9.email,b:.012,dos:false});motifs15.pont(M,mur15(0,.02,-.0010,.205),0xf0e2c2,OR,.95);clous13(M,[[-.24,.285,-.003],[0,.295,-.003],[.24,.285,-.003]],[0,0,-1],{pas:.08})})},
  est(M){tablette15(M,2.08,1.46,-.02,1.20,.24,{c:CLAIR,bois:BOIS});M.at(1.86,1.50,-.14,0,()=>M.at(0,0,0,.35,()=>{M.lathe(0,.040,0,[[.036,-.27],[.040,-.26],[.040,-.06],[.036,-.05]],0x6a3a26,g9.cuir,12,{rz:PI/2});M.lathe(0,.040,0,[[.030,-.05],[.031,.12],[.036,.125],[.036,.140],[.026,.142],[.026,.27],[.032,.275],[.032,.290],[.018,.292],[0,.288]],OR,g9.metal,12,{rz:PI/2});M.lathe(0,.040,0,[[.041,-.275],[.044,-.262],[.041,-.250]],OR,g9.metal,12,{rz:PI/2})}));M.at(2.38,1.46,-.13,0,()=>{for(const y of [0,.185])M.lathe(0,y,0,[[.060,0],[.064,.008],[.060,.018],[0,.018]],BOIS,g9.bois,11);for(let i=0;i<3;i++){const a=i*tau/3;M.cyl(sin(a)*.050,.10,cos(a)*.050,.0055,.0055,.17,OR,g9.metal,6)}M.lathe(0,.018,0,[[.034,0],[.042,.030],[.030,.066],[.006,.084],[.030,.102],[.042,.138],[.034,.168]],0xd4e6ea,g9.verre,11);M.lathe(0,.020,0,[[.030,0],[.020,.026],[0,.042]],0xe0bc74,g9.mat,9)});for(const [x,e,c] of [[2.58,0,0xb01f2e],[2.63,.058,0x1f4f8a]]){M.lathe(x-.02,1.495+e,-.13,[[.012,-.11],[.034,-.112],[.034,.11],[0,.11]],0xf0e0b8,g9.mat,8,{rx:PI/2});M.lathe(x-.02,1.495+e,-.17,[[.0352,-.008],[.0352,.008]],c,g9.etoffe,8,{rx:PI/2})}
   M.at(2.08,2.13,-.030,0,()=>{cadre13(M,0,0,0,rect13(.98,.60),[[.050,0],{c:BOIS,l:g9.bois},[.050,.018],[.038,.030],{c:OR,l:g9.metal,o:orn9.corde},[.012,.022],{c:BOIS,l:g9.bois},[-.002,.008]]);face13(M,[[-.49,-.30,-.008],[.49,-.30,-.008],[.49,.30,-.008],[-.49,.30,-.008]],[0,0,-1],[[-.49,-.3],[.49,-.3],[.49,.3],[-.49,.3]],0xeeddb4,g9.mat);marque15(g9.mat,()=>motifs15.pont(M,(a,b)=>({p:[a*.36,b*.24+.010,-.0092],n:[0,0,-1]}),0x7a4a34,0x9a3a2c,.95));ecrit15(M,'Le Pont',.16,.215,.058,-.0094,{c:0x5a3024});for(const [x,y,l] of [[.42,.06,.10],[.42,.02,.07],[-.32,.10,.11],[-.32,.06,.08],[-.32,-.12,.10]])trait15(M,[[x,y],[x-l,y+.002]],-.0094,.0035,0x6a5648)})
   M.strand(courbe29([[-.27,2.22,-.01],[-.27,2.28,-.10],[-.27,2.24,-.20],[-.27,2.17,-.22]],3),()=>.012,FER,g9.metal,6);lanterne15(M,-.27,1.75,-.22,{s:1.12})},
  sud(M){tableau15(M,.10,1.90,-.03,1.24,.70,(M,z)=>{ecrit15(M,'Passages',.55,.215,.088,z);baton15(M,.54,.095,.070,z,38,{w:.0038});ecrit15(M,'Herse',.55,-.075,.066,z,{c:0x9cc4e0});ecrit15(M,'0 fois',.14,-.075,.066,z,{c:0xf0d070});trait15(M,[[.55,-.115],[.10,-.110],[-.22,-.117]],z,.0035,0x9cc4e0);ecrit15(M,'Pigeons',.55,-.235,.066,z,{c:0xe89a90});baton15(M,.06,-.232,.062,z,7,{w:.0036,c:0xe89a90})},{bois:BOIS})
   // La cloche du passage, son bras de fer, sa corde nouée ; la trompe d'alarme.
   M.at(-.86,2.20,-.02,0,()=>{M.strand(courbe29([[0,-.10,-.01],[0,.12,-.05],[0,.20,-.16],[0,.17,-.27]],3),()=>.015,FER,g9.metal,6);M.strand([[0,.02,-.02],[0,.15,-.20]],()=>.009,FER,g9.metal,5);tour13(M,[[.018,.150,OR],[.050,.140,OR],[.070,.100,OR],[.078,.030,OR],[.108,-.040,OR],[.120,-.055,OR],[.108,-.060,OR],[.085,-.020,OR]],16,{g:g9.metal,z:-.27});M.ball(0,-.062,-.27,.022,.026,.022,FER,g9.metal,7);M.strand(courbe29([[0,-.085,-.27],[.012,-.30,-.262],[-.008,-.55,-.268],[0,-.74,-.262]],3),()=>.0085,CORDE,g9.etoffe,5);M.ball(0,-.755,-.262,.022,.026,.022,CORDE,g9.etoffe,7)})
   M.at(.98,1.92,-.075,0,()=>{M.strand(courbe29([[-.10,.17,0],[-.13,.02,-.01],[-.05,-.12,-.02],[.09,-.10,-.02],[.15,.05,-.01]],4),u=>.012+.040*u*u,0xd8c49a,g9.corne,9);M.lathe(.158,.075,-.008,[[.050,0],[.060,.010],[.058,.024],[.044,.020]],OR,g9.metal,11,{rz:-.35});M.strand(courbe29([[-.10,.17,0],[.02,.30,.02],[.15,.10,0]],3),()=>.0055,0x7a2a30,g9.etoffe,4);clou13(M,[.02,.28,.012],[0,0,-1],.012,FER,g9.metal,6)})}}
 // Sous les fenêtres de la rue : sa couchette au levant, son coffre à cordages au couchant. Rien ne vient si tu as posé un meuble là.
 const couchette=M=>M.at(3.90,0,-2.45,0,()=>{M.box(0,.20,.02,2.08,.36,.60,BOIS,g9.bois,{skip:'tub'});M.at(0,0,0,PI,()=>{for(let i=0;i<3;i++){panneau13(M,-.69+i*.69,.215,-.322,.67,.31,{c:BOIS,c2:CLAIR,b:.045,chevilles:false});ring3(M,-.69+i*.69,.205,-.335,.028,.005,OR,g9.metal,10,{rx:PI/2});clou13(M,[-.69+i*.69,.236,-.324],[0,0,-1],.010,OR,g9.metal,6)}listel15(M,0,.010,-.318,2.10,.040,.018,BOIS);listel15(M,0,.378,-.318,2.10,.030,.020,CLAIR)});for(const s of [-1,1])M.at(s*1.050-.026,0,0,PI/2,()=>decoupe13(M,[[-.33,0],[.33,0],...souple15([[.33,.40],[.315,.54],[.22,.60],[.02,.58],[-.16,.66],[-.33,s>0?.92:.74]],2)],.052,BOIS,{b:.007}));M.at(0,-.115,0,PI/2,()=>literie15(M,{w:.60,l:2.02,C:[0x2f4a5e,0xe6dac0,0xa8583c],c2:OR,lisere:0x2f4a5e,carres:'fleurs',couette:.56}))})
 const cordages=(M,o)=>M.at(-3.90,0,-2.46,0,()=>{M.box(0,.21,.02,2.40,.38,.56,BOIS,g9.bois,{skip:'tub'});M.at(0,0,0,PI,()=>{for(let i=0;i<4;i++)panneau13(M,-.90+i*.60,.225,-.302,.60,.33,{c:BOIS,c2:CLAIR,b:.045,chevilles:false});listel15(M,0,.010,-.298,2.44,.040,.018,BOIS)});M.at(0,.405,0,0,()=>plateau13(M,rect13(2.50,.64),0,.036,CLAIR,{lt:g9.planche}));for(const s of [-1,1])pave13(M,s*1.215,.21,.02,.040,.38,.57,BOIS)
   coussin13(M,.62,.441,-.01,1.10,.54,.105,o.main,{creux:.10,n:7,carre:3.2,coins:.03,passe:o.hem});coussin15(M,1.00,.690,-.12,.38,.38,.19,o.two,{rx:PI-1.95,ry:PI,rz:.12,motif:'clef',c2:o.main,c3:o.hem,creux:.12,n:6,dessous:true});corde15(M,-.86,.441,.02,{r:.155,e:.019,n:5});M.at(-.36,.441,.05,.5,()=>{for(const [i,c] of [0xb8332c,0xf0e2c2,0x24406f].entries())M.at(.012*i,.022+i*.040,0,.10*(i-1),()=>coussin13(M,0,-.02,0,.30,.22,.044,c,{passe:null,l:g9.etoffe,n:4,creux:0}))});lanterne15(M,-.14,.441,.16,{s:.95});M.at(-.62,.441,-.16,0,()=>{for(let i=0;i<3;i++)M.lathe(-.10+i*.012,.026+i*.046,0,[[.010,-.17],[.025,-.172],[.025,.17],[0,.17]],[0xf0e0b8,0xe6d2a4,0xf0e0b8][i],g9.mat,7,{rz:PI/2,ry:.1*i})})})
 const vieux=R9.garnir;R9.garnir=r=>{
  if(!layered||R.software){r.fixes=base;vieux.call(r,r);return}
  r.hauts=[];plafond9(r);const o=livery(),N=r.d/2,M=new Huchier15(r);r.fixes=base.map(q=>q.slice());M.at(r.x,0,r.z,0,()=>{oriel(M,N,o);treuil(M);if(libre(r,3.90,-2.45,2.2,.72)){couchette(M);r.fixes.push([3.90,-2.47,2.2,.66]);r.couchette15=true}if(libre(r,-3.90,-2.46,2.56,.72)){cordages(M,o);r.fixes.push([-3.90,-2.47,2.56,.66]);r.cordages15=true}})
  // La porte de l'escalier, dans l'arche de pierre : fermée, elle tient la salle au chaud ; elle s'ouvre devant toi, vers les marches.
  {const m=murDe(r,'ouest'),c=cos(m.ry),q=sin(m.ry),u=-.55,g=group(r.murs.ouest,m.x+c*(u-.585)+q*.115,0,m.z-q*(u-.585)+c*.115),V9=new Huchier15(r);g.rotation.y=m.ry;const p=group(g);vantail15(V9,1.17,2.235,true,0x6a4128);V9.build(p,{cast:false});r.vantaux15=[{pivot:p,x:m.x+c*u,z:m.z-q*u,pres:1.75,ouvre:-1.60,ang:0}]}
  M.build(town);feux15(group(town),M.feux);for(const [x,z,w,d] of r.fixes)wall(r.x+x,r.z+z+(z===base[0][1]?0:.0),w-.1,d-.04,false)
  for(const c in murs){const m=murDe(r,c),W=new Huchier15(r),B=new Mason();W.at(m.x,0,m.z,m.ry,()=>B.at(m.x,0,m.z,m.ry,()=>murs[c](W,B)));if(W.n)W.build(r.murs[c],{cast:false});if(B.n)B.build(r.murs[c],{cast:false});feux15(r.murs[c],W.feux)}}
}
// Un mobilier d'origine que l'on n'a jamais touché reçoit de quoi vivre : une lumière sur la table, un livre ouvert, à boire, des fruits. Un meuble déplacé, ajouté ou rangé : on ne change plus rien.
{
 const avant=biens.liste.pont.meubles.pont2.map(o=>({...o})),neuf=[{k:'grande_table',x:-2.6,z:.35,h:0},{k:'banc',x:-2.6,z:1.35,h:0},{k:'banc',x:-2.6,z:-.65,h:PI},...avant.filter(o=>!['grande_table','banc'].includes(o.k)),{k:'chandelles',x:-2.62,z:.55,h:0},{k:'pichet',x:-3.12,z:.38,h:.2},{k:'fruits',x:-2.02,z:.36,h:0},{k:'grimoire',x:-2.60,z:.14,h:PI}]
 biens.liste.pont.meubles.pont2=neuf;const pareil=(A,B)=>A.length===B.length&&A.every((o,i)=>['k','x','z','h'].every(c=>typeof o[c]==='number'?abs(o[c]-(B[i][c]||0))<.02:o[c]===B[i][c]))
 const ouvrir=biens.ouvrir;biens.ouvrir=function(id,...q){if(id==='pont'&&nid.salles?.pont2&&pareil(nid.salles.pont2,avant))nid.salles.pont2=neuf.map(o=>({...o}));return ouvrir.call(this,id,...q)}
}
//@@ premiers.js
'use strict'
// Les premiers meubles. La chaise, le tabouret, la couchette, les trois tables, l'écritoire, le coffre, les tonneaux et les deux maquettes sortaient d'une trousse toute faite, à grosses facettes.
// Ils sont retaillés ici avec les outils de l'atelier (ebeniste.js, trousseau.js), comme tout ce que vend Pernelle. Même nom, même prix, même place au sol : ce qui est posé reste posé.
// Plus rien à télécharger pour meubler la maison : ils paraissent dès que l'on entre.
{
 const B=g9.bois,F=g9.metal,E=g9.email,D=g9.etoffe,fer=0x4a4652,laiton=0xd9a441,etain=0xb7bdc9,lin=0xf4ecda,mie=0xf2d49a,croute=0xc07c34
 // Une flamme sait où elle est née : on la note pendant que l'on taille, flammes12 les allume toutes d'un seul dessin.
 const cires={},feu=(M,k,q)=>{const p=M.point(...q);(cires[k]??=[]).push([p.x,p.y,p.z,1])}
 const refait=(k,make,vivant)=>{const G=nidGoods[k];if(!G)return;G.make=M=>{cires[k]=[];make(M)};if(vivant){vivants29['premier_'+k]=vivant===true?g=>{if(cires[k]?.length)flammes12(g,cires[k],.046);return ()=>{}}:vivant;G.vivant='premier_'+k}furnishings[k]=G}
 // ---- Ce que l'on pose sur les tables --------------------------------------------------------------------------------------------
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
 // Un pli de nappe tout autour d'une table, plus long aux quatre coins. X, Z : les demi-côtés ; y : le dessus ; H : ce qui tombe ; C : la couleur, et celle de l'ourlet.
 const nappe26=(M,X,Z,y,H,c,ourlet,{plis=24,coin=.10}={})=>{const C=rect13(2*X,2*Z,.05,3),L=ligne13([...C,C[0]].map(p=>[p[0],0,p[1]])),k9=(x,z)=>Math.exp(-(((X-abs(x))**2+(Z-abs(z))**2)/.010)),f=(u,v)=>{const [x,,z]=L(u),a=L((u+.004)%1),q=L((u+.996)%1),l=hypot(a[0]-q[0],a[2]-q[2])||1,nx=(a[2]-q[2])/l,nz=-(a[0]-q[0])/l,k=k9(x,z),pli=(sin(u*tau*plis)+.35*sin(u*tau*11+1.3))*(1-k),h=H+coin*k+.006*sin(u*tau*plis+.8),w=v**.62*(.022+.020*pli*(.45+.55*v)+.030*k);return [x+nx*w,y-h*v,z+nz*w]},ton=(u,v)=>.84+.25*sin(u*tau*plis)*min(1,v*2.2)
  for(const [v0,v1,nv,cc] of [[0,.76,3,c],[.76,.90,1,ourlet],[.90,1,1,c]])nappe13(M,96,nv,(u,v)=>f(u,mix(v0,v1,v)),cc,D,{centre:[0,y-.3,0],boucle:true,e:.0015,k:(u,v)=>ton(u,mix(v0,v1,v)),uv:(u,v)=>[u*5,-mix(v0,v1,v)*.25]});nappe13(M,40,1,(u,v)=>{const p=f(u,v);return [p[0]*.992,p[1],p[2]*.992]},mixColor(c,0x8a7a60,.3),D,{centre:[0,y-.3,0],boucle:true,dedans:true,k:()=>.62});fond13(M,C,y+.0015,c,D)}
 // ---- S'asseoir, dormir ----------------------------------------------------------------------------------------------------------
 refait('chaise',M=>chaise15(M,{h:.48,w:.52,d:.50,H:1.08}))
 refait('tabouret',M=>tabouret15(M,0,0,{h:.42,r:.225}))
 refait('lit',M=>{const o=livery();M.at(-.38,0,.03,0,()=>lit15(M,{w:1.06,l:2.02,tete:1.14,pied:.62,motif:'etoile',C:[o.main,0xf0e2c2,o.two],c2:o.hem,lisere:o.main}))
  // Au chevet : un guéridon, sa chandelle, un livre fermé. Au pied : des bottes, et de quoi ne pas poser le pied sur le froid.
  tapis15(M,.58,-.12,.62,1.02,{motifs:['etoile'],fond:o.two,bord:o.main,fil:o.hem,s:.20,semis:false});gueridon15(M,.60,.80,{r:.205,h:.56});M.at(.60,.5545,.80,0,()=>{feu(M,'lit',bougie15(M,-.055,0,.045,{h:.105}));M.at(.060,0,-.050,.45,()=>{for(const s of [0,1])pave13(M,0,.004+s*.030,0,.130,.006,.180,0x7a2420,g9.cuir,{b:.002});M.box(.003,.019,0,.120,.025,.170,0xf0e4c4,g9.mat,{skip:'ub'});pave13(M,-.064,.019,0,.006,.034,.180,0x6a1e1c,g9.cuir,{b:.002});M.lathe(0,.0375,0,[[.018,0],[.020,.0015],[.014,.003]],laiton,F,10)})});bottes15(M,.52,-.68,.35,{c:0x5a3a28,revers:0xa8693c})},true)
 // ---- Les tables -----------------------------------------------------------------------------------------------------------------
 refait('gueridon',M=>{gueridon15(M,0,0,{r:.31,h:.70});M.at(0,.6945,0,0,()=>{feu(M,'gueridon',bougie15(M,.055,0,.080,{h:.165,r:.019}))
  // Une lettre cachetée, que l'on n'a pas encore ouverte, et les clefs de la maison.
  M.at(-.105,0,-.060,.38,()=>{pave13(M,0,.0035,0,.165,.005,.105,0xf4e8cc,g9.mat,{b:.001});for(const s of [-1,1])trait15m(M,[[s*.080,.0068,-.050],[0,.0070,.012]]);tour13(M,[[.016,0,0xa8282c],[.017,.003,0xb8333a],[.012,.005,0xc9454a],[0,.0044,0xb8333a]],12,{g:E,x:0,y:.0062,z:.010})})
  M.at(.130,0,-.115,-.5,()=>{ring3(M,0,.005,0,.030,.0036,fer,F,16);for(const [a,l,c] of [[.5,.085,laiton],[1.1,.070,fer]])M.at(0,.0045,0,a,()=>{M.strand([[.028,0,0],[.028+l,0,0]],()=>.0042,c,F,6);ring3(M,.022,.001,0,.0120,.0034,c,F,10);for(const q of [0,.014])M.box(.022+l-q,0,.010,.005,.004,.014,c,F)})})})},true)
 const trait15m=(M,P)=>M.strand(P,()=>.0009,0xb8a27a,g9.mat,3)
 refait('table_nappe',M=>{const o=livery(),X=.66,y=.770;for(const s of [-1,1])for(const k of [-1,1])pied15(M,s*(X-.09),k*(X-.09),y-.03,.036,noyer13,10);nappe26(M,X,X,y,.27,0xf6f0e2,o.main,{plis:26,coin:.11})
  // Un surnappe posé en pointe, son galon.
  {const r=.60,P=[[0,-r],[r,0],[0,r],[-r,0]];M.color(o.main);facette9(M,P.map(p=>[p[0],y+.0032,p[1]]),[0,1,0],P,g9.velours);for(const [q,w,c] of [[.93,.016,o.hem],[.80,.006,o.hem]])galon13(M,[...P,P[0]].map(p=>[p[0]*q,y+.0035,p[1]*q]),w,[0,1,0],c,D,{dz:.0012,o:w>.01?orn9.corde:0});marque15(D,()=>motifs15.etoile(M,plat15(0,y+.0040,0,.17),o.hem,0xf6f0e2))}
  M.at(0,y+.003,0,0,()=>{for(let i=0;i<4;i++){const a=i*PI/2;M.at(sin(a)*.475,0,-cos(a)*.475,-a,()=>couvert(M,0,0,0,0,{pain:i%2===0}))}
   // Au milieu : une coupe de fruits, la cruche, une chandelle de chaque côté.
   tour13(M,[[.070,0,etain],[.076,.008,etain],[.026,.022,etain],[.022,.060,etain],[.095,.086,etain],[.150,.112,etain],[.157,.118,etain],[.145,.116,etain],[.080,.094,0x8a8f9c],[0,.088,0x8a8f9c]],22,{g:F});for(const [x,z,h,c] of [[-.055,-.035,.098,0xc23a2c],[.050,-.050,.098,0x9ab83c],[.062,.040,.098,0xd8902c],[-.035,.060,.098,0xc8452c],[.004,-.002,.150,0xd04a34]])pomme(M,x,h,z,c,.042)
   cruche(M,-.250,0,.115,1.0,0x3f6f9a,0xf0ead8,.6);for(const s of [-1,1])feu(M,'table_nappe',bougie15(M,s*.215,0,-.150,{h:.150}))})},true)
 refait('banquet',M=>{const o=livery(),y=.785;M.at(0,0,0,PI/2,()=>{table15(M,{w:2.56,d:.78,h:y,chemin:{c:o.main,c2:o.hem,l:.26,L9:.17}})
   // Deux bancs : une planche épaisse, deux joues découpées, une traverse.
   for(const s of [-1,1])M.at(0,0,s*.555,0,()=>{plateau13(M,rect13(2.20,.235,.02,2),.405,.045,chene13,{});for(const q of [-1,1])M.at(q*.86-.025,0,0,PI/2,()=>decoupe13(M,miroir15([[0,.405],[.095,.405],...souple15([[.085,.300],[.060,.210],[.085,.110]],2),[.112,0],[.060,0],...souple15([[.040,.050],[0,.072]],2)]).reverse(),.050,noyer13,{b:.006}));pave13(M,0,.250,0,1.76,.060,.030,noyer13)})
   M.at(0,y+.005,0,0,()=>{
    // La pièce rôtie sur sa planche, ses pommes, son couteau planté dans le pain d'à côté.
    planche(M,-.02,0,0,.52,.29);M.at(-.02,.018,0,.12,()=>sculpte13(M,'roti',0,0,0,{s:1.28,c:0xb8642a,l:E,patine:.9,teinte:(x,q,z,k)=>q>.135?0x8f4318:q>.09?0xa9551f:q<.045||k<.45?0xd08a3c:0xbd6a28}));for(const [x,z,c] of [[-.235,-.085,0xc8452c],[-.225,.080,0x9ab83c],[.190,.095,0xd8902c],[.200,-.090,0xc23a2c]])pomme(M,x,.018,z,c,.034)
    miche(M,.560,0,.075,1.15,.4);miche(M,.720,0,-.060,1.0,-.5);fromage(M,-.560,0,-.050,.8);planche(M,-.560,-.002,-.050,.26,.24,.2);cruche(M,.420,0,-.135,1.15,0xa8573a,0xf0dfb8,2.4);cruche(M,-.830,0,.090,1.15,0xa8573a,0xf0dfb8,-.5)
    for(const [x,s] of [[.300,1],[-.350,-1]])feu(M,'banquet',bougie15(M,x,0,s*.055,{h:.170}))
    for(const s of [-1,1])for(const [i,x] of [-.92,-.32,.30,.90].entries())M.at(x,0,s*.285,s>0?PI:0,()=>{tour13(M,[[.040,0,0x9a6238],[.048,.006,0x9a6238],[.080,.036,0x9a6238],[.086,.050,0xb87a48],[.079,.050,0x8a5530],[.040,.016,0x6a3e24],[0,.012,0x6a3e24]],16,{g:B});M.lathe(0,.034,0,[[.072,0],[0,.002]],[0xc8863a,0xa8482c,0x9aa04a][(i+(s>0?1:0))%3],E,14);gobelet(M,-.130,0,.030,i%2?laiton:etain);M.strand(courbe29([[.020,.046,.010],[.070,.066,-.020],[.115,.074,-.050]],3),()=>.0046,0xb98350,B,5)})})})},true)
 refait('commode',M=>{const X=.285,Z=.245,h=.560;for(const s of [-1,1])for(const k of [-1,1])pied15(M,s*X,k*Z,h,.027,noyer13,9);for(const s of [-1,1])pave13(M,s*X,.115,0,.030,.036,2*Z,noyer13);pave13(M,0,.115,0,2*X,.036,.030,noyer13);M.lathe(0,.134,0,[[.020,0],[.030,.012],[.018,.030],[0,.036]],chene13,B,9)
  // Le corps : un tiroir à deux boutons, des flancs à panneau, une ceinture moulurée.
  M.box(0,h+.070,.004,2*X+.044,.140,2*Z+.030,mixColor(noyer13,0,.25),B,{skip:'uf'});panneau13(M,0,h+.070,-Z-.026,2*X+.056,.140,{c:noyer13,c2:chene13,b:.028,chevilles:false});for(const s of [-1,1]){M.at(s*(X+.0285),0,0,s*-PI/2,()=>panneau13(M,0,h+.070,0,2*Z+.052,.140,{c:noyer13,c2:chene13,b:.030,chevilles:false}));clou13(M,[s*.110,h+.070,-Z-.024],[0,0,-1],.015,laiton,F,9)}listel15(M,0,h-.010,-Z-.026,2*X+.060,.022,.014,noyer13)
  plateau13(M,rect13(2*X+.090,2*Z+.090,.012,2),h+.140,.028,chene13,{})
  // Le pupitre penché, son rebord, le livre où l'on écrit ; derrière, un gradin et ses deux casiers.
  M.at(0,h+.214,-.075,0,()=>{pave13(M,0,0,0,.560,.022,.375,chene13);pave13(M,0,.020,-.184,.560,.030,.018,noyer13);livre15(M,.010,.012,.005,{w:.165,d:.235,cuir:0x24406f,lignes:9})},{rx:-.30});for(const s of [-1,1])M.at(s*.272-.008,h+.168,-.075,PI/2,()=>decoupe13(M,[[-.180,0],[.180,0],[.180,.090],[-.180,-.004+.012]],.016,noyer13,{b:.003}))
  M.at(0,h+.168,.195,0,()=>{for(const x of [-.292,0,.292])pave13(M,x,.075,.010,.016,.150,.120,noyer13);pave13(M,0,.156,.010,.620,.018,.136,chene13);M.box(0,.075,.066,.590,.150,.010,mixColor(noyer13,0,.3),B);for(let i=0;i<4;i++)M.box(-.235+i*.026,.055,.005,.018,.105-.012*(i%3),.085,[0x7a2420,0x2f5a40,0xb0862c,0x2a4a7c][i],g9.cuir);for(const [x,y,c] of [[.085,.022,0xf0e4c4],[.150,.022,0xe6d2a4],[.118,.062,0xf0e4c4]]){M.lathe(x,y,.010,[[0,-.060],[.0205,-.060],[.0205,.050],[0,.050]],c,g9.mat,9,{rx:PI/2});M.lathe(x,y,-.030,[[.0212,-.004],[.0212,.004]],0xa8282c,D,9,{rx:PI/2})}
   M.at(0,.165,.004,0,()=>{tour13(M,[[.032,0,0x2f5f7a],[.036,.006,0x2f5f7a],[.034,.028,0x2f5f7a],[.016,.040,0x2f5f7a],[.018,.046,0x2f5f7a],[.012,.045,0x15131c],[0,.040,0x15131c]],14,{g:E,x:.170});if(typeof plume13==='function')plume13(M,[[.170,.042,0],[.190,.115,-.010],[.225,.190,-.012],[.290,.245,.004]],.026,0xf4ecda);feu(M,'commode',bougie15(M,-.200,0,0,{h:.120}))})})},true)
 // ---- Ranger ---------------------------------------------------------------------------------------------------------------------
 refait('coffre',M=>coffre15(M,{w:.88,d:.62,h:.70}))
 const rond=(r,n=20)=>Array.from({length:n},(_,i)=>[sin(i*tau/n)*r,-cos(i*tau/n)*r]),robinet=(M,x,y,z)=>{M.lathe(x,y,z,[[.020,0],[.024,.008],[.013,.016],[.012,.060],[.020,.068],[.020,.078],[.011,.084],[.011,.110]],laiton,F,10,{rx:-PI/2});M.strand(courbe29([[x,y,z-.092],[x,y-.002,z-.112],[x,y-.034,z-.116]],3),()=>.0095,laiton,F,7);M.strand([[x,y+.012,z-.074],[x,y+.044,z-.074]],()=>.0050,laiton,F,6);M.strand([[x-.022,y+.046,z-.074],[x+.022,y+.046,z-.074]],()=>.0062,laiton,F,6)}
 refait('tonneau',M=>{tonneau15(M,0,0,0,{r:.42,h:.92,plein:chene13});M.at(0,.868,0,.4,()=>{plein13(M,rond(.362,22),.003,0xa9743c,g9.planche);pave13(M,0,.014,0,.60,.022,.070,noyer13)});M.lathe(0,.10,0,[[.395,-.02],[0,-.02]],0x4a3020,g9.mat,20)
  // Un gobelet oublié, un jeu de dés, un chiffon qui pend.
  M.at(.120,.895,-.110,0,()=>{gobelet(M,0,0,0,laiton,0xc8862a);for(const [x,z,h] of [[-.110,.030,.3],[-.075,-.035,1.1]])pave13(M,x,.012,z,.024,.024,.024,0xf6efe0,g9.corne,{b:.004,ry:h})});M.at(-.160,.8745,.040,.8,()=>{for(let i=0;i<3;i++)pave13(M,.012*i,.003+i*.0022,.010*i,.085,.0016,.120,[0xf2e4c4,0xe8d4a8,0xf6ecd4][i],g9.mat,{b:.0005,ry:.24*i})})})
 refait('futs',M=>{const corps=(x,y,r,l,k)=>M.at(x,y,0,0,()=>{M.at(0,0,l/2,0,()=>{tonneau15(M,0,0,0,{r,h:l,plein:0xa9743c,c:k?0x9a6238:chene13});M.lathe(0,.045,0,[[r*.84,0],[0,.001]].reverse(),0x6a4426,g9.mat,14)},{rx:-PI/2});M.lathe(0,0,-l/2+.050,[[r*.80,0],[r*.12,-.002]],0xa9743c,B,14,{rx:-PI/2})})
  const y0=.300,l=.62;for(const [x,k] of [[-.290,0],[.290,1]]){corps(x,y0,.268,l,k);robinet(M,x,y0-.110,-l/2+.052)}corps(0,y0+.452,.225,.54,0)
  // Le chantier : deux longerons entaillés, des coins. Au-dessus, la bonde et la marque au fer.
  for(const s of [-1,1]){pave13(M,0,.045,s*.215,1.20,.090,.075,noyer13);for(const x of [-.560,-.020,.020,.560])M.at(x,.090,s*.215,0,()=>pave13(M,0,.030,0,.085,.055,.070,chene13,B,{rz:x<-.5||x===.020?-.45:.45}))}
  M.at(0,y0+.452,-.27+.048,0,()=>ecrit15(M,'Cidre',.128,-.028,.058,-.001,{c:0x3a2014,w:.0050}));for(const x of [-.290,.290])M.lathe(x,y0+.262,0,[[.020,0],[.024,.012],[.018,.022],[0,.024]],0xb98350,B,9)
  cruche(M,-.290,0,-l/2-.075,.95,0xa8573a,0xf0dfb8,2.2)})
}
// ---- Les deux maquettes ---------------------------------------------------------------------------------------------------------------
// De vrais jouets de maître : le moulin de la colline, dont les ailes tournent quand on s'approche, et le château, avec son dragon perché sur le donjon.
{
 const B=g9.bois,F=g9.metal,E=g9.email,D=g9.etoffe,P9=g9.pierre,T9=g9.mat,laiton=0xd9a441,CREPI=0xf1e6cc,PIERRE=0xcabfa8,HERBE=0x6f9a48
 const refait=(k,make,vivant)=>{const G=nidGoods[k];if(!G)return;G.make=make;if(vivant){vivants29['premier_'+k]=vivant;G.vivant='premier_'+k}furnishings[k]=G}
 // Un toit pointu, rang de tuiles après rang de tuiles.
 const toit=(M,x,y,z,r,h,c,{n=14,rangs=5,l=E,creux=.10}={})=>{const L=[];for(let j=0;j<rangs;j++){const u=j/rangs,v=(j+1)/rangs,R9=q=>r*(1-q)**(1+creux*2)*(1-creux*sin(PI*q));L.push([R9(u)*1.05+.0012,h*u-.003],[R9(v)+.0004,h*v-.002])}L.push([0,h+.004]);for(let j=0;j<rangs;j++)M.lathe(x,y,z,[[max(0,L[j*2][0]-.006),L[j*2][1]-.001],L[j*2],L[j*2+1]],mixColor(c,j%2?0xffffff:0x101828,j%2?.10:.08),l,n);M.lathe(x,y+h-.012,z,[[.005,0],[.007,.006],[.003,.012],[.0075,.021],[0,.030]],laiton,F,8)}
 const fanion=(M,x,y,z,c,h=.075,s=1)=>{M.strand([[x,y,z],[x,y+h,z]],()=>.0020,0x6a4a2c,B,5);for(const k of [-1,1]){M.color(c);facette9(M,[[x,y+h-.002,z+k*.0006],[x+s*.024,y+h-.007,z+.004+k*.0006],[x+s*.050,y+h-.012,z-.002+k*.0006],[x+s*.024,y+h-.020,z+.003+k*.0006],[x,y+h-.026,z+k*.0006]],[0,0,k],[[0,0],[.02,0],[.05,.01],[.02,.02],[0,.02]],D,[1.05,1,.9,.95,1])}}
 const buisson=(M,x,y,z,r,c=0x5f8f3e)=>{for(const [a,b,h,k] of [[0,0,.75,1],[.8,.3,.5,.72],[-.7,.4,.48,.70],[.1,-.8,.46,.66]])M.ball(x+a*r*.7,y+h*r,z+b*r*.7,r*k,r*k*.86,r*k,mixColor(c,k<.7?0x2f5a2a:0xb8d46a,.14),T9,8,{shade:.4})}
 const fenetre=(M,x,y,z,ry,w=.018,h=.030)=>M.at(x,y,z,ry,()=>{decoupe13(M,[[-w/2-.004,-h/2-.004],[w/2+.004,-h/2-.004],[w/2+.004,h*.2],...[1,2,3,4].map(i=>{const a=i/5*PI;return [cos(a)*(w/2+.004),h*.2+sin(a)*(w/2+.006)]}),[-w/2-.004,h*.2]],.004,0x5a3a24,{b:.001,dos:false});face13(M,[[-w/2,-h/2,-.0006],[w/2,-h/2,-.0006],[w/2,h*.2,-.0006],[0,h*.2+w/2+.002,-.0006],[-w/2,h*.2,-.0006]],[0,0,-1],[[-w/2,-h/2],[w/2,-h/2],[w/2,h*.2],[0,h/2],[-w/2,h*.2]],0xf0b45a,g9.lueur,{k:.62});M.box(0,-.002,-.0012,.0016,h,.0012,0x4a3020,B,{skip:'b'});M.box(0,-.002,-.0012,w,.0016,.0012,0x4a3020,B,{skip:'b'})})
 const socle=(M,w,d,h)=>{plateau13(M,rect13(w,d,.04,3),0,h,noyer13,{P:[[-.010,0],[0,.004],[0,h*.36],{c:chene13},[-.004,h*.44],[-.004,h*.62],{c:noyer13},[-.010,h*.70],[-.013,h]]})}
 // Le moulin. L'axe des ailes regarde vers -z.
 const AXE=[0,.455,-.108]
 refait('moulin',M=>{const o=livery();socle(M,.60,.43,.046);M.at(0,.046,0,0,()=>{
   nappe13(M,18,12,(u,v)=>{const x=(u-.5)*.560,z=(v-.5)*.390,q=clamp(1-hypot(x/.27,(z-.02)/.19));return [x,.002+.044*ease(q)+.003*sin(x*61+z*43)*sin(z*71),z]},HERBE,T9,{vers:[0,1,0],k:(u,v)=>.86+.20*abs(sin(u*37)*sin(v*29))});
   // Le sentier de sable, trois buissons, la barrière.
   for(let i=0;i<7;i++){const u=i/6,x=.005+.030*sin(u*4),z=-.080-.105*u;tache15(M,rond13(0,0,1,9,.8),plat15(x,.0445-.040*ease(u*1.05)+.0025,z,.024-.004*u),mixColor(0xe0c890,0xb8955a,.12*(i%3)),{l:T9,dz:.0008+.0002*i})}
   for(const [x,z,r] of [[-.215,.120,.038],[-.170,.150,.027],[.225,.125,.034],[.235,-.120,.024]])buisson(M,x,.004,z,r);for(let i=0;i<5;i++)M.box(.118+i*.034,.024,-.158,.008,.040,.006,0xb98a58,B);for(const y of [.018,.032])M.box(.186,y,-.158,.150,.005,.004,0xa87848,B)
   // La tour : huit pans de crépi, des arêtes de chêne, un soubassement de pierre.
   const tour=[[.128,.030],[.118,.085],[.082,.350]],R8=y=>y<.085?mix(.128,.118,clamp((y-.03)/.055)):mix(.118,.082,(y-.085)/.265),coin=(i,y,e=0)=>{const a=(i+.5)*tau/8;return [sin(a)*(R8(y)+e),y,.02-cos(a)*(R8(y)+e)]};M.lathe(0,0,.02,[[.134,.026],[.136,.040],[.128,.080],[.122,.086]],PIERRE,P9,8,{from:PI/8});M.lathe(0,0,.02,[[R8(.085),.085],[R8(.350),.350]],CREPI,T9,8,{from:PI/8})
   for(let i=0;i<8;i++){M.strand([coin(i,.086),coin(i,.350)],()=>.0052,noyer13,B,5);for(const y of [.200,.300])M.strand([coin(i,y),coin(i+1,y)],()=>.0040,noyer13,B,4)}
   // La porte, son arc, deux marches ; trois fenêtres allumées.
   M.at(0,.030,.02-R8(.075)*cos(PI/8)-.004,0,()=>{decoupe13(M,miroir15([[0,.094],...[1,2,3].map(i=>{const a=PI/2-i*PI/6;return [cos(a)*.026,.068+sin(a)*.026]}),[.026,0],[0,0]]).reverse(),.012,0x7a4a2c,{b:.002});for(const x of [-.011,0,.011])M.box(x,.036,-.0008,.0012,.070,.001,0x4a2c1a,B,{skip:'b'});clou13(M,[.016,.042,-.001],[0,0,-1],.0032,laiton,F,6);for(const [y,w] of [[-.004,.070],[-.012,.086]])pave13(M,0,y,-.012-(w-.070)*.8,w,.010,.030,PIERRE,P9,{b:.002})});for(const [i,y] of [[0,.250],[2,.255],[6,.255]]){const a=i*tau/8;fenetre(M,sin(a)*(R8(y)*cos(PI/8)+.0008),y,.02-cos(a)*(R8(y)*cos(PI/8)+.0008),-a)}
   // La galerie : un plancher sur ses consoles, un garde-corps.
   M.lathe(0,.150,.02,[[.090,0],[.156,0],[.158,.004],[.156,.008],[.090,.008]],0xa9743c,g9.planche,24);for(let i=0;i<8;i++){const a=(i+.5)*tau/8,s=sin(a),k=-cos(a);M.strand([[s*R8(.112),.112,.02+k*R8(.112)],[s*.146,.150,.02+k*.146]],()=>.0042,noyer13,B,4)}for(let i=0;i<20;i++){const a=(i+.5)*tau/20;M.strand([[sin(a)*.151,.158,.02-cos(a)*.151],[sin(a)*.151,.186,.02-cos(a)*.151]],()=>.0024,noyer13,B,4)}ring3(M,0,.187,.02,.151,.0036,0xa9743c,B,24)
   // La calotte de bardeaux, l'arbre des ailes, la girouette.
   M.lathe(0,.350,.02,[[.086,-.002],[.098,.004],[.098,.012],[.090,.016]],noyer13,B,16);toit(M,0,.364,.02,.093,.128,0xa8483a,{n:16,rangs:6,creux:-.16});M.strand([[0,.409,.040],[0,.409,-.100]],()=>.0095,noyer13,B,8);M.at(0,.497,.02,.5,()=>{M.strand([[0,-.012,0],[0,.048,0]],()=>.0020,laiton,F,5);M.box(0,.040,0,.062,.0022,.0022,laiton,F);for(const k of [-1,1]){M.color(laiton);facette9(M,[[-.034,.030,k*.0005],[-.014,.040,k*.0005],[-.034,.052,k*.0005]],[0,0,k],[[0,0],[.02,.01],[0,.02]],F);facette9(M,[[.026,.034,k*.0005],[.044,.040,k*.0005],[.026,.047,k*.0005]],[0,0,k],[[0,0],[.02,.01],[0,.02]],F)}});
   // La meunière : une souris, son sac de farine, un petit tas blanc.
   souris13(M,-.105,.026,-.128,.35,{s:.62});for(const [x,z,h] of [[-.160,-.095,.3],[-.142,-.140,1.4],[-.186,-.132,2.2]])M.at(x,.018,z,h,()=>{M.lathe(0,0,0,[[.018,0],[.024,.008],[.024,.028],[.012,.038],[.007,.042],[.013,.050],[0,.047]],0xe9dcc0,D,9);M.lathe(0,.0385,0,[[.0085,-.002],[.0095,0],[.0085,.002]],0xa8583c,D,8)})})
  },g=>{const o=livery(),M=metier9();for(let i=0;i<4;i++)M.at(0,0,0,0,()=>{M.strand([[0,.010,0],[0,.262,0]],u=>.0056-.0020*u,noyer13,B,6);const L=.036;for(let j=0;j<7;j++)M.box(L/2-.002,.072+j*.030,.0005,L+.006,.0030,.0030,0xa9743c,B);for(const x of [L*.48,L])M.box(x,.162,.0005,.0026,.186,.0026,0xa9743c,B)
    nappe13(M,2,8,(u,v)=>[.002+u*(L-.003),.074+v*.176,-.0030-.0065*sin(PI*v)*sin(PI*u)],i%2?0xf4ead2:o.main,D,{vers:[0,0,-1],dos:.0016,k:(u,v)=>.90+.14*sin(PI*v)});for(const v of [.08,.92])galon13(M,[0,.5,1].map(u=>[.002+u*(L-.003),.074+v*.176,-.0036-.0065*sin(PI*v)*sin(PI*u)]),.007,[0,0,-1],o.hem,D,{dz:.0008})},{rz:i*PI/2+.35});
   M.lathe(0,0,0,[[0,.004],[.012,.002],[.014,-.008],[.008,-.018],[.004,-.022],[0,-.023]].map(([r,y])=>[r,y]),laiton,F,10,{rx:PI/2});const h=group(g,...AXE);M.build(h);let v=.35;return (r,d,q)=>{const e=d||0,p=r&&q?clamp(1.6-hypot(here.x-r.x-q.x,here.z-r.z-q.z)*.35):0;v+=(.35+1.5*p-v)*min(1,e*1.5);h.rotation.z-=v*e}})
 // Le château.
 refait('chateau',M=>{const o=livery(),bleu=o.main;socle(M,.485,.535,.044);M.at(0,.044,0,0,()=>{
   // Les douves, le rocher, l'herbe au pied des murs.
   nappe13(M,14,14,(u,v)=>{const x=(u-.5)*.450,z=(v-.5)*.500;return [x,.004+.0006*sin(x*90+z*30)*sin(z*80),z]},0x3f86a8,g9.verre,{vers:[0,1,0],k:(u,v)=>.86+.22*abs(sin(u*31)*sin(v*23))});const H0=.050,bosse=(h,r)=>1+.05*sin(h*5+r*9)+.035*sin(h*9+1.3);const pente=(L,v)=>{const i=min(L.length-2,floor(v*(L.length-1))),k=v*(L.length-1)-i;return mix(L[i],L[i+1],k)};nappe13(M,44,5,(u,v)=>{const h=u*tau,r=pente([.214,.204,.196,.184,.174,.166],v)*mix(bosse(h,.4),bosse(h,1),v)*(1-(1-v)*.17*Math.exp(-((atan2(sin(h),cos(h))/.42)**2)));return [sin(h)*r,pente([-.004,.012,.024,.036,.046,H0],v),-cos(h)*r*1.1]},0x8d8272,P9,{centre:[0,-.10,0],boucle:true,k:(u,v)=>.70+.34*v+.12*abs(sin(u*47))});nappe13(M,28,2,(u,v)=>{const h=u*tau,r=v*.168*bosse(h,1);return [sin(h)*r,H0+.001,-cos(h)*r*1.1]},HERBE,T9,{vers:[0,1,0],boucle:true})
   // En face, la berge : le pont y repose, le chemin y commence, deux chevaliers attendent qu'on leur ouvre.
   nappe13(M,16,8,(u,v)=>{const w=min(1,v*8/7),x=(u-.5)*.200,z=mix(-.198,-.2480,w),q=min(clamp((1-abs(u-.5)*2)*2.6),clamp(w*3.2+.02));return [x,v>.99?.001:.001+.0465*ease(q),v>.99?-.2500:z]},HERBE,T9,{vers:[0,1,0],k:(u,v)=>.86+.22*abs(sin(u*29)*sin(v*17))});for(let i=0;i<4;i++)tache15(M,rond13(0,0,1,9,.8),plat15(.004*(i%2?1:-1),.0478,-.216-i*.009,.0105),mixColor(0xe0c890,0xb8955a,.12*i),{l:T9,dz:.0008+.0002*i})
   M.at(0,H0,0,0,()=>{
    const creneaux=(x0,z0,x1,z1,y,n,e=.012)=>{for(let i=0;i<n;i++){const u=(i+.5)/n;M.box(mix(x0,x1,u),y+.0065,mix(z0,z1,u),abs(x1-x0)>abs(z1-z0)?abs(x1-x0)/n*.56:e,.013,abs(x1-x0)>abs(z1-z0)?e:abs(z1-z0)/n*.56,PIERRE,P9)}},W=.122,h=.092
    for(const s of [-1,1]){pave13(M,s*W,h/2,0,.022,h,2*W,PIERRE,P9,{b:.002});creneaux(s*(W+.005),-W+.03,s*(W+.005),W-.03,h,7)}pave13(M,0,h/2,W,2*W,h,.022,PIERRE,P9,{b:.002});creneaux(-W+.03,W+.005,W-.03,W+.005,h,7);for(const s of [-1,1]){pave13(M,s*.078,h/2,-W,.080,h,.022,PIERRE,P9,{b:.002});creneaux(s*.056,-W-.005,s*.100,-W-.005,h,2)}
    // Une tour ronde : un fruit, un chemin de ronde sur ses corbeaux, des créneaux, un toit bleu, son fanion.
    const ronde=(x,z,r,H,t9,{c=bleu,flag=o.hem,s=1,fen=[]}={})=>{M.lathe(x,0,z,[[r*1.14,0],[r*1.03,H*.14],[r,H*.86],[r*1.02,H*.88],[r*1.24,H*.93],[r*1.24,H]],PIERRE,P9,16);M.lathe(x,H,z,[[r*1.24,0],[r*1.24,.003],[r*1.05,.003]],PIERRE,P9,16);for(let i=0;i<8;i++){const a=(i+.5)*tau/8;M.at(x,H+.002,z,a,()=>M.box(0,.0065,-r*1.14,r*.50,.013,r*.22,PIERRE,P9))}for(let i=0;i<10;i++){const a=(i+.5)*tau/10;M.at(x,H*.905,z,a,()=>M.box(0,0,-r*1.10,r*.20,H*.035+.004,r*.20,mixColor(PIERRE,0x6a5a48,.25),P9))}if(t9){M.lathe(x,H,z,[[r*.90,.002],[r*.90,.018]],PIERRE,P9,14);toit(M,x,H+.018,z,r*1.10,t9,c);fanion(M,x,H+.018+t9+.010,z,flag,.052,s)}for(const [a,y] of fen)fenetre(M,x+sin(a)*r*1.005,y,z-cos(a)*r*1.005,-a,.012,.022)}
    ronde(-W,-W,.034,.140,.090,{s:-1,fen:[[0,.085],[-.8,.060]]});ronde(W,-W,.034,.140,.090,{fen:[[0,.085],[.8,.060]]});ronde(-W,W,.034,.150,.095,{s:-1,flag:o.two,fen:[[-1.2,.090]]});ronde(W,W,.034,.150,.095,{flag:o.two,fen:[[1.2,.090]]})
    // Le châtelet : deux tourelles, l'arche, la herse levée, le pont baissé et ses chaînes.
    for(const s of [-1,1])ronde(s*.040,-W-.006,.019,.128,.052,{c:o.two,s});M.at(0,0,-W-.014,0,()=>{decoupe13(M,[[-.034,0],[-.034,.122],[.034,.122],[.034,0],[.018,0],[.018,.042],...[1,2,3,4,5].map(i=>{const a=i*PI/6;return [cos(a)*.018,.042+sin(a)*.018]}),[-.018,.042],[-.018,0]].reverse(),.030,PIERRE,{l:P9,b:.0015});for(const x of [-.012,-.004,.004,.012])M.box(x,.050,.012,.0018,.022,.0018,0x3a3640,F);M.box(0,.045,.012,.030,.0018,.0018,0x3a3640,F);M.box(0,.030,.020,.036,.060,.002,0x2a1c18,T9,{skip:'b'});marque15(D,()=>{tache15(M,[[-.013,.114],[.013,.114],[.013,.090],[0,.078],[-.013,.090]],(a,b)=>({p:[a,b,-.0004],n:[0,0,-1]}),bleu,{dz:.0008});motifs15.etoile(M,mur15(0,.099,-.0012,.011),o.hem,o.hem,.9)})})
    M.at(0,-.001,-W-.016,0,()=>{for(let i=0;i<5;i++)M.box(-.016+i*.008,-.002,-.040,.0072,.004,.086,i%2?0xa9743c:0x9a6632,B);for(const z of [-.016,-.066])M.box(0,-.0055,z,.042,.004,.006,noyer13,B);for(const s of [-1,1])M.strand([[s*.021,.072,.000],[s*.0195,.038,-.034],[s*.0185,.002,-.072]],()=>.0013,0x4a4652,F,4)})
    // Le donjon carré, sa bretèche, son grand toit ; la haute tour derrière ; les logis de la cour.
    M.at(.018,0,.030,0,()=>{pave13(M,0,.130,0,.104,.260,.104,PIERRE,P9,{b:.004});pave13(M,0,.262,0,.122,.018,.122,PIERRE,P9,{b:.003});for(const s of [-1,1]){creneaux(s*.055,-.055,s*.055,.055,.270,4,.011);creneaux(-.055,s*.055,.055,s*.055,.270,4,.011)}M.lathe(0,.270,0,[[.066,.001],[.066,.014]],PIERRE,P9,4,{from:PI/4});for(let j=0;j<6;j++){const u=j/6,v=(j+1)/6,R9=q=>.070*(1-q)**1.12;M.lathe(0,.284,0,[[R9(u)*1.06,.110*u-.002],[R9(v),.110*v-.001]],mixColor(bleu,j%2?0xffffff:0x101828,.09),E,4,{from:PI/4})}M.lathe(0,.388,0,[[.004,0],[.007,.008],[.003,.014],[0,.026]],laiton,F,8)
     for(const [x,y] of [[-.026,.205],[.026,.205],[0,.140]])fenetre(M,x,y,-.0525,0,.016,.028);for(const y of [.120,.200])fenetre(M,.0525,y,0,-PI/2,.014,.026);M.at(0,.176,-.0535,0,()=>{for(const s of [-1,1])M.box(s*.032,.004,-.002,.0016,.074,.0016,laiton,F);nappe13(M,3,4,(u,v)=>[(u-.5)*.030,-.004-v*.052+(v>.8?-(v-.8)*.05*(1-abs(u-.5)*2):0),-.0045-.0016*sin(u*7+v*3)],o.main,D,{vers:[0,0,-1]});galon13(M,[0,.5,1].map(u=>[(u-.5)*.030,-.004,-.0055]),.005,[0,0,-1],o.hem,D,{dz:.0006})})})
    ronde(-.046,.066,.030,.400,.150,{flag:o.hem,s:-1,fen:[[0,.340],[-.5,.255],[-1.3,.330]]})
    for(const [x,z,w,d,q] of [[-.074,-.020,.052,.092,0],[.088,-.046,.036,.070,0]])M.at(x,0,z,q,()=>{pave13(M,0,.026,0,w,.052,d,CREPI,T9,{b:.001});for(const s of [-1,1]){const n=[s*.80,.60,0];face13(M,[[s*(w/2+.006),.050,-d/2-.004],[s*(w/2+.006),.050,d/2+.004],[0,.050+w*.62,d/2+.004],[0,.050+w*.62,-d/2-.004]],n,[[0,0],[d,0],[d,w*.7],[0,w*.7]],0xb4573f,g9.brique)}for(const s of [-1,1])face13(M,[[-w/2,.050,s*d/2],[w/2,.050,s*d/2],[0,.050+w*.58,s*d/2]],[0,0,s],[[0,0],[w,0],[w/2,w*.6]],CREPI,T9);for(const k of [-1,1])M.box(k*w*.5,.026,-d/2-.0006,.003,.052,.002,noyer13,B);fenetre(M,0,.030,-d/2-.0014,0,.012,.022)})
    // Le dragon sur le donjon ; deux chevaliers grands comme l'ongle au bout du pont ; quelques arbres.
    M.at(.018,.283,-.026,.30,()=>sculpte13(M,'braisou',0,0,0,{s:.27,c:0x3f9a5a,l:E,patine:.8}));for(const [x,z,c] of [[-.150,-.004,0],[.152,.050,1],[-.146,.060,0]].map(q=>[q[0],q[1],q[2]]))for(let j=0;j<3;j++)M.lathe(x,.004+j*.017,z,[[.017-j*.004,0],[.006,.024],[0,.026]],j%2?0x3f7f3f:0x35703a,T9,8)})
   for(const [x,c,p] of [[-.018,bleu,0xe9d9a0],[.020,0xb8332c,0xf4ead2]])M.at(x*1.7,.0670,-.2330,x*8,()=>{M.lathe(0,-.0195,0,[[.0060,0],[.0062,.010],[.0078,.016],[.0040,.020]],0xa9b4c4,F,8);M.lathe(0,-.0195,0,[[.0064,.004],[.0072,.012]],c,D,8);M.ball(0,.0065,0,.0070,.0074,.0070,0xb7c0ce,F,9);M.box(0,.0070,-.0064,.0090,.0018,.0020,0x1c1820,T9);M.ball(0,.0148,.0015,.0022,.0042,.0040,p,D,6)})})})
}
// ---- L'hiver, le feu et l'oranger -----------------------------------------------------------------------------------------------------
// La couronne de la porte et celle aux quatre bougies : de vraies feuilles de houx, des aiguilles de sapin, des baies par trois et des pommes de pin. Le brasero brûle pour de bon.
{
 const B=g9.bois,F=g9.metal,E=g9.email,D=g9.etoffe,laiton=0xd9a441,fer=0x4a4652
 const HOUX=[[0,.10],[.13,.76],[.25,.42],[.41,1],[.55,.52],[.69,.80],[.81,.34],[1,0]],cires={}
 const refait=(k,make,vivant,plus={})=>{const G=nidGoods[k];if(!G)return;Object.assign(G,plus,{make});if(vivant){vivants29['premier_'+k]=vivant;G.vivant='premier_'+k}furnishings[k]=G}
 // Une pomme de pin : cinq rangs d'écailles qui s'ouvrent.
 const pin26=(M,p,d,s=1,h=0)=>{const A=tons13(0x5a3420),C=tons13(0xc49a64);for(let j=0;j<5;j++){const u=j/4,F9=repere13(plus13(p,unit13(d),(.004+.036*u)*s),d,h+j*.6);for(let i=0;i<7-j;i++)petale13(M,F9,i*tau/(7-j),{r:(.010-.006*u)*s,L:(.017-.008*u)*s,W:(.017-.008*u)*s,e:.35+.85*u,ouvre:-.3,creux:.15,rangs:forme13.rond,A,B:C,g:g9.mat,faces:1,mince:true})}}
 // Trois rangs de feuilles couchées dans le même sens autour d'un cercle. La couronne regarde vers -z.
 const couronne26=(M,R9,{q=1,graine=3,n=13,baies=7,pins=3,trous=[]}={})=>{const r=dice(90+graine),cer=(a,b,e)=>{const s=sin(a),c=cos(a),N=[s*sin(b),c*sin(b),-cos(b)];return {p:[s*R9+N[0]*e,c*R9+N[1]*e,-.032*q+N[2]*e],t:[c,-s,0],N}},libre=a=>trous.every(([h,w])=>abs(atan2(sin(a-h),cos(a-h)))>w)
  M.strand([...Array(29)].map((_,i)=>{const a=i*tau/28;return [sin(a)*R9,cos(a)*R9,-.030*q]}),()=>.027*q,0x23401f,g9.feuille,6,{shade:.35})
  for(let i=0;i<64;i++){const a=(i+r(-.4,.4))*tau/64,b=r(-1.75,1.75),{p,t,N}=cer(a,b,.016*q);feuille13(M,p,t.map((v,j)=>v*.8+N[j]*r(.5,.95)),N,r(.060,.090)*q,.011*q,{c:0x2c5a38,c2:0x5c8f4e,courbe:.3,rangs:forme13.dard,faces:3,mince:true,k:r(.85,1.1)})}
  for(const [b,m,e,L] of [[1.45,n+3,.018,.098],[-1.35,n-3,.018,.086],[.72,n+1,.026,.094],[-.62,n-1,.026,.090],[0,n,.030,.092]])for(let i=0;i<m;i++){const a=(i+r(-.2,.2))*tau/m,{p,t,N}=cer(a,b+r(-.2,.2),e*q),s=i%2?1:-1,cote=[0,1,2].map(j=>t[(j+1)%3]*N[(j+2)%3]-t[(j+2)%3]*N[(j+1)%3]);feuille13(M,p,t.map((v,j)=>v*.80+N[j]*r(.22,.5)+cote[j]*s*r(.25,.6)),N,L*q*r(.88,1.1),.056*q,{c:[0x2a6a38,0x357a42,0x22562f][i%3],c2:[0x5f9f4e,0x76b056,0x4b8a44][i%3],courbe:.75,creux:.34,rangs:HOUX,faces:3,mince:false,k:r(.9,1.12)})}
  for(let i=0;i<baies;i++){const a=(i+.35+r(-.2,.2))*tau/baies;if(!libre(a))continue;const {p,t,N}=cer(a,r(-.5,.5),.044*q);for(const [u,v,w] of [[0,.012,0],[-.012,-.007,.003],[.012,-.006,-.002]])baie13(M,[0,1,2].map(j=>p[j]+t[j]*u*q+(j===0?-t[1]:j===1?t[0]:0)*v*q+N[j]*w*q),.0112*q,i%4===3?0xb01c24:0xd8262c,N)}
  for(let i=0;i<pins;i++){const a=(i+.80)*tau/pins;if(!libre(a))continue;const {p,t,N}=cer(a,.15,.026*q);pin26(M,p,N.map((v,j)=>v+t[j]*(i%2?.7:-.6)),1.12*q,i)}}
 // Un nœud de velours : deux coques, deux pans fendus, le lien.
 const noeud26=(M,x,y,z,s,c,ourlet)=>M.at(x,y,z,0,()=>{for(const f of [-1,1]){const O=v=>[f*(.006+.098*sin(PI*v)**.85),.030*sin(PI*v)**1.4,-.010-.024*cos(PI*v)-.012*sin(PI*v)];
   for(const [w0,w1,cc,dz] of [[-.5,.5,c,0]])nappe13(M,2,10,(u,v)=>{const p=O(v),w=.024+.034*sin(PI*v);return [p[0],p[1]+mix(w0,w1,u)*w,p[2]-dz]},cc,g9.velours,{vers:[0,0,-1],dos:.0022,k:(u,v)=>.70+.42*sin(PI*min(1,v*1.15))});for(const k of [-1,1])galon13(M,[...Array(7)].map((_,i)=>{const v=.03+.47*i/6,p=O(v),w=(.024+.034*sin(PI*v))*.40*k;return [p[0],p[1]+w,p[2]-.0016]}),.0052,[0,0,-1],ourlet,D,{dz:.0009})
   const P9=(u,v)=>[f*(.008+.052*v+.012*sin(v*5))+(u-.5)*(.030+.018*v),-.010-.150*v+(v>.99?.020*(1-2*abs(u-.5)):0)+f*(u-.5)*.012,-.020-.010*sin(v*6.5+f)-.006*v];nappe13(M,2,8,P9,c,g9.velours,{vers:[0,0,-1],dos:.0022,k:(u,v)=>.78+.30*abs(sin(v*6.5+f))});for(const u of [.12,.88])galon13(M,[0,.2,.4,.6,.8,.97].map(v=>{const p=P9(u,v);return [p[0],p[1],p[2]-.0014]}),.0052,[0,0,-1],ourlet,D,{dz:.0009})}
  M.ball(0,.002,-.026,.019,.023,.015,mixColor(c,0xffffff,.06),g9.velours,9);for(const k of [-1,1])M.strand([[k*.006,.020,-.034],[k*.0075,.002,-.0415],[k*.006,-.016,-.034]],()=>.0019,ourlet,D,4)},{s})
 const grelot26=(M,x,y,z,r)=>{M.ball(x,y,z,r,r,r,laiton,F,10);M.lathe(x,y,z,[[r*1.01,-r*.10],[r*1.08,0],[r*1.01,r*.10]],0xf0c868,F,11);M.box(x,y-r*.62,z-r*.70,r*.16,r*.55,r*.30,0x3a2414,g9.mat);M.lathe(x,y+r*.94,z,[[r*.18,0],[r*.26,r*.12],[r*.14,r*.30]],laiton,F,7)}
 refait('couronne12',M=>{M.ball(0,.335,-.012,.013,.013,.013,laiton,F,8);M.strand([[0,.332,-.018],[0,.285,-.030],[0,.225,-.036]],()=>.0068,0xc22a2f,g9.velours,4,{flat:.4});M.at(0,.004,0,0,()=>{couronne26(M,.225,{q:1.10,graine:3,n:14,baies:9,pins:4,trous:[[PI,.42]]});noeud26(M,0,-.216,-.062,1.12,0xc22a2f,0xf0c868);for(const [x,y] of [[-.021,-.262],[.020,-.270]])grelot26(M,x,y,-.098,.0135)})})
 refait('bougies12',M=>{cires.bougies12=[];M.lathe(0,0,0,[[.172,0],[.178,.004],[.176,.010],[.120,.012],[.116,.006]],0x7a4a2a,B,22);M.at(0,.010,0,0,()=>couronne26(M,.146,{q:.80,graine:9,n:11,baies:8,pins:4}),{rx:PI/2});const o=[[.45,.092],[2.02,.112],[3.59,.076],[5.16,.100]];o.forEach(([a,h],i)=>{const x=.146*sin(a),z=.146*cos(a),y=.056;tour13(M,[[.012,-.012,laiton],[.030,0,laiton],[.034,.004,laiton],[.032,.009,laiton],[.023,.006,laiton],[.0225,.018,laiton],[.0195,.018,laiton]],13,{g:F,x,y,z});const p=bougie15(M,x,y+.006,z,{h,r:.0185,pied:'',n:i+1}),q=M.point(...p);cires.bougies12.push([q.x,q.y,q.z,1])})},g=>{if(cires.bougies12?.length)flammes12(g,cires.bougies12,.046);return ()=>{}})
 // Le brasero : trois pieds de griffon, une vasque ajourée, des bûches et des braises ; la flamme est celle des cheminées.
 refait('brasero',M=>{const r=dice(8);for(let i=0;i<3;i++){const h=i*tau/3+PI/3,s=sin(h),c=cos(h);M.strand(courbe29([[s*.150,.430,c*.150],[s*.275,.360,c*.275],[s*.215,.190,c*.215],[s*.235,.070,c*.235],[s*.300,.026,c*.300]],4),u=>.0225-.0075*sin(PI*u)+.004*u,fer,F,8);M.ball(s*.305,.026,c*.305,.034,.026,.034,fer,F,9);for(const k of [-.45,0,.45])M.ball(s*.335+c*k*.050,.016,c*.335-s*k*.050,.013,.016,.018,fer,F,7,{ry:h});M.ball(s*.268,.372,c*.268,.026,.026,.026,laiton,F,9);M.strand(courbe29([[s*.224,.196,c*.224],[s*.150,.240,c*.150],[s*.110,.180,c*.110],[s*.150,.150,c*.150]],3),()=>.0090,fer,F,6)}ring3(M,0,.185,0,.212,.0095,fer,F,24)
  tour13(M,[[.040,.372,fer],[.052,.388,laiton],[.040,.402,fer],[.150,.428,fer],[.262,.492,fer],[.300,.560,fer],[.306,.600,fer],[.322,.610,laiton],[.326,.622,laiton],[.314,.632,laiton],[.294,.626,fer],[.280,.560,0x2a2428],[.180,.500,0x2a2428],[0,.492,0x2a2428]],26,{g:F});for(let i=0;i<16;i++){const a=i*tau/16;M.at(0,.556,0,a,()=>{tache15(M,[[-.017,-.024],[.017,-.024],[.017,.006],[.010,.020],[0,.026],[-.010,.020],[-.017,.006]],(u,v)=>{const R9=.2985+.10*v,h=u/R9;return {p:[sin(h)*R9,v,-cos(h)*R9],n:[sin(h),-.25,-cos(h)]}},0xff8a2e,{l:g9.lueur,k:1.15,dz:.0024})})}for(const s of [-1,1]){M.ball(s*.318,.585,0,.020,.022,.020,laiton,F,9);ring3(M,s*.336,.548,0,.036,.0060,laiton,F,16,{rz:PI/2})}
  // Le lit de braises : noires dessus, rouges dans les creux.
  M.lathe(0,.575,0,[[.285,0],[.20,.020],[0,.030]],0xd8481c,g9.lueur,18);for(let i=0;i<34;i++){const a=i*2.4,q=.262*sqrt((i+.5)/34),e=r(.026,.044);M.ball(q*sin(a),.594+.030*(1-q/.27)+r(.010),q*cos(a),e,e*.72,e*.92,i%3?0x2a1e1c:0xff7a2a,i%3?g9.mat:g9.lueur,6,{ry:a,shade:.3})}for(let i=0;i<5;i++){const a=i*tau/5+.3,s=sin(a),c=cos(a);M.strand([[s*.215,.600,c*.215],[s*.120,.665,c*.120],[s*.030,.735,c*.030]],u=>.029-.010*u,i%2?0x4a3020:0x3a2418,B,8,{shade:.4});M.ball(s*.030,.738,c*.030,.017,.012,.017,0xffa23a,g9.lueur,7)}},null,{feu:[0,.610,0,.46]})
 // L'oranger garde son vrai feuillage ; il gagne un pot tourné, sa terre, et des fruits qui tiennent à la branche.
 refait('plante',M=>{const T9=0xb9603c,T2=0xcf7a50,l=0;M.lathe(0,0,0,[[.300,0],[.312,.012],[.296,.030],[.240,.032]],mixColor(T9,0,.12),l,22);M.lathe(0,.030,0,[[.205,0],[.222,.010],[.268,.180],[.300,.300],[.296,.318],[.322,.330],[.336,.352],[.336,.392],[.322,.410],[.296,.410],[.286,.372],[0,.372]],T9,l,24);for(const [y,q] of [[.228,.279],[.240,.284]])M.lathe(0,y,0,[[q,-.003],[q+.007,0],[q,.003]],T2,l,24);for(let i=0;i<9;i++){const a=i*tau/9,b=(i+1)*tau/9,P=[0,.25,.5,.75,1].map(u=>{const h=mix(a,b,u),y=.330-.062*4*u*(1-u),R9=mix(.262,.303,clamp((y-.20)/.13))+.006;return [sin(h)*R9,y,cos(h)*R9]});M.strand(P,u=>.0085+.007*sin(PI*u),T2,l,5);M.ball(sin(a)*.309,.334,cos(a)*.309,.018,.018,.018,T2,l,7)}
  M.lathe(0,.386,0,[[.288,0],[.15,.020],[0,.026]],0x4a3222,l,14);for(let i=0;i<9;i++){const a=i*2.4+.4,q=.09+.018*i;M.ball(q*sin(a),.404,q*cos(a),.022,.012,.019,i%3?0x6f8f45:0x8a7458,l,6)}
  M.strand([[0,.39,0],[.022,.60,.012],[-.012,.82,-.010],[.010,1.02,0]],u=>.050-.018*u,0x7a5236,3,9);for(const [x,y,z] of [[.20,1.12,.10],[-.22,1.16,-.08],[.02,1.24,-.18]])M.strand([[0,.90,0],[x*.5,1.0,z*.5],[x,y,z]],u=>.026-.014*u,0x7a5236,3,6)
  const V=[[0,1.36,0,.40],[.22,1.15,.12,.28],[-.22,1.20,-.10,.30],[.02,1.16,-.24,.25],[-.08,1.12,.24,.24]];for(const [x,y,z,q] of V)futaie.boule(M,x,y,z,q,q*.88,q,0x5f8f3f,11)
  // Chaque fruit part du cœur de l'arbre et s'arrête là où finit le feuillage : il pend dehors, jamais dedans.
  for(let i=0;i<17;i++){const a=i*2.4,e=-.55+1.45*((i*.618)%1),d=[cos(e)*sin(a),sin(e),cos(e)*cos(a)];let u=.1;while(u<.7&&V.some(([x,y,z,q])=>hypot(d[0]*u-x,(1.22+d[1]*u-y)/.88,d[2]*u-z)<q*1.22))u+=.01;const p=[d[0]*u,1.22+d[1]*u-.012,d[2]*u];M.ball(...p,.056,.053,.056,i%4===3?0xf2b23a:0xf58a22,l,10,{shade:.25});M.ball(p[0],p[1]+.052,p[2],.009,.006,.009,0x4a6a2c,l,5)}})
}
//@@ chaperon.js
'use strict'
// Le haut des murs et ce qu'il y a autour. Vue de haut, une salle est une maison dont on a levé le toit : ses murs finissent par une vraie pierre de couronnement, leur tranche par une chaîne
// d'angle, son plancher par un socle ; et dehors, ce n'est plus la nuit d'une boîte mais le bourg qui dort, ses toits, ses fenêtres allumées, l'heure qu'il est.
// Rien de neuf pour la carte graphique : la pierre est celle de la ville, le lointain tient dans un seul dessin sans lumière ni ombre, posé avant tout le reste.
// ---- Le couronnement ----------------------------------------------------------------------------------------------------------------------
{
 const pierre=0xcdbd9e
 // Une dalle de couronnement : le dessus bombé, les deux arêtes abattues. x : le long du mur ; de z0 (la salle) à z1 (dehors).
 const dalle=(M,x0,x1,y,h,z0,z1,c,bouts=0)=>{const b=.035,X=(x0+x1)/2,w=x1-x0-.010,P=[[z0,y],[z0,y+h-b],[z0+b,y+h],[(z0+z1)/2,y+h+.012],[z1-b,y+h],[z1,y+h-b],[z1,y]];for(let i=0;i<P.length-1;i++){const [a,e]=P[i],[f,g]=P[i+1],D=hypot(f-a,g-e);M.color(c);M.mesure(w/2,D/2);const n=[0,(f-a)/D,-(g-e)/D],m=M.n;for(const [s,q,t9] of [[-1,0,-1],[1,0,-1],[1,1,1],[-1,1,1]])M.vert(X+s*w/2,q?g:e,q?f:a,...n,s*w/2,t9*D/2,10,0,0,i===0||i===5?.86:1);M.demi=0;M.quad(m,m+3,m+2,m+1)}
  for(const s of [-1,1]){if(!(bouts&(s<0?1:2)))continue;M.color(c);M.mesure((z1-z0)/2,h/2);const m=M.n;for(const [z,v] of P)M.vert(X+s*w/2,v,z,s,0,0,z-(z0+z1)/2,v-y-h/2,10,0,0,.9);M.demi=0;for(let i=1;i<P.length-1;i++)s>0?M.tri(m,m+i,m+i+1):M.tri(m,m+i+1,m+i)}}
 // Un mur, dans son repère : le couronnement par dalles inégales, et à chaque bout sa tranche, une chaîne de pierres d'angle du socle au faîte.
 function couronner(M,r,c,len){
  const h=r.h+.092,cote=c==='est'||c==='ouest'||c.length===2,al=dice(Math.round(len*13)+c.length),z0=-.125,z1=.315,e=cote?-.004:.0,X=len/2+(r.octo?.06:.30),n=max(2,Math.round(2*X/.86));let x=-X;for(let i=0;i<n;i++){const v=i===n-1?X:-X+2*X*(i+1)/n+al(-.09,.09);dalle(M,x,v,h+e,.105,z0,z1,mixColor(pierre,al()<.5?0xffffff:0x8a7658,al(.02,.16)),(i?0:1)|(i===n-1?2:0));x=v}
  if(r.octo)return;const k=8,H=(r.h+.09+.02)/k;for(const s of [-1,1])for(let j=0;j<k;j++){const w=j%2?.30:.225;M.box(s*(len/2+w/2+.002),H*(j+.5)-.02,.150,w,H-.010,.30,mixColor(pierre,al()<.5?0xffffff:0x8a7658,al(.02,.18)),10,{skip:s>0?'ltu':'rtu',fade:j?1:.8})}}
 // Le plancher ne flotte plus : sous les abouts de solives, un bandeau de pierre et un socle.
 const socler=r=>{const M=new Mason();M.at(r.x,0,r.z,0,()=>{for(const [ry,L,D] of [[0,r.w,r.d],[PI/2,r.d,r.w],[PI,r.w,r.d],[-PI/2,r.d,r.w]])M.at(0,0,0,ry,()=>{const z=D/2+.045,al=dice(Math.round(L*7)),n=max(3,Math.round(L/.92));for(let i=0;i<n;i++)M.box(-L/2-.045+(L+.09)*(i+.5)/n,-.435,z-.02,(L+.09)/n-.012,.215,.20,mixColor(pierre,al()<.5?0xffffff:0x6a5a48,al(.05,.24)),10,{skip:'fu'});M.box(0,-.335,z,L+.24,.045,.28,mixColor(pierre,0xffffff,.14),10,{skip:'fu'})})});return M}
 {const avant=boiser9;boiser9=(r,c,M)=>{avant(r,c,M);if(!refaite15(r))return;const W=r.cotes[c];if(!W.sansSabliere&&!r.dehors&&!r.jardin)couronner(M,r,c,murDe(r,c).len);else if(r.octo&&W.haut11&&!r.dehors)couronner(M,r,c,murDe(r,c).len)}}
 {const avant=sol9;sol9=r=>{avant(r);if(refaite15(r)&&!r.dalle9&&!r.dehors&&!r.jardin&&!R.software)socler(r).build(town,{cast:false})}}
}
// ---- Dehors -------------------------------------------------------------------------------------------------------------------------------------
// Un seul maillage, peint une fois pour toutes : le ciel, les collines, les toits du bourg en rangs, leurs fenêtres, le dallage au pied du mur. Il suit la salle où l'on entre et porte trois jeux
// de couleurs, le jour, le soir et la nuit, mêlés selon l'heure : au soleil le bourg est clair derrière sa brume, la nuit il ne reste que des fenêtres et des étoiles.
// Il se dessine avant tout, sans toucher à la profondeur : la salle passe toujours devant, et aucun écran invisible (etages.js) ne le troue. Là où une fenêtre montre la vraie ville
// (panorama.js), un voile sans couleur garde sa place : le faux bourg n'y entre pas.
const dehors15={on:true,o:null,m:null,k:-9,n:-9,creux:{}}
{
 const O=dehors15
 // De combien le sol du bourg est plus bas que le plancher : les étages, les tours. false : on est sous terre ou en plein air, rien à montrer.
 O.creux={cave:false,cour:false,tourelle:false,tour3:false,chambre:3.4,armes:.62,pont2:4.4,pont3:7.4,tour2:4.2,hotel2:4.2,hotel3:7.6,grange2:3.6,grange3:.62,halle2:4,halle3:.62,moulin2:3.8,boulangerie:.62,'grenier-saline':false,'grenier-voilerie':false,saline:false,voilerie:false}
 function peindre(){
  const P=[],C=[[],[],[]],I=[],al=dice(151),k=new T.Color(),BRUME=[0x93a5ac,0x84596e,0x1c2342],JOUR=[[.80,.80,.78],[.78,.50,.45],[.15,.18,.32]],rvb=h=>{k.setHex(h);return [k.r,k.g,k.b]},voile=BRUME.map(rvb)
  // Une teinte aux trois heures. Un nombre : la matière, éclairée puis voilée par la distance l ; un trio de nombres : chaque heure dite telle quelle.
  const trois=(c,l=0)=>Array.isArray(c)?c.map(rvb):JOUR.map((L,h)=>rvb(c).map((v,i)=>mix(v*L[i],voile[h][i],l)))
  // c : un trio de couleurs, ou une liste d'un trio par point ; q : l'éclat, le même partout ou point par point.
  const poser=(L,c,q=1,envers=false)=>{const n=P.length/3,m=L.length,un=!Array.isArray(c[0][0]);for(let j=0;j<m;j++){const i=envers?m-1-j:j,e=Array.isArray(q)?q[i]:q,t9=un?c:c[i];P.push(...L[i]);for(let h=0;h<3;h++)C[h].push(t9[h][0]*e,t9[h][1]*e,t9[h][2]*e)}for(let i=1;i<m-1;i++)I.push(n,n+i,n+i+1)}
  const normale=L=>{const u=[0,1,2].map(i=>L[1][i]-L[0][i]),v=[0,1,2].map(i=>L[2][i]-L[0][i]);return [u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]]}
  const face=(L,c,q)=>{const n=normale(L);poser(L,c,q,-n[0]*L[0][0]+n[1]*(6-L[0][1])-n[2]*L[0][2]<0)} // tournée vers la salle
  // Le ciel, du faîte à l'horizon : cinq anneaux, vus du dedans.
  const S=[[51,[0x40628c,0x2a2a52,0x090d20]],[31,[0x5b80a4,0x4a3866,0x0f1530]],[17,[0x7c9cb4,0x7a4c72,0x171f42]],[8.4,[0xa0b6be,0xb06a72,0x202a52]],[2.6,[0xc4c8bc,0xd89a78,0x2e3a66]],[-8,[0x9aa69c,0x8a5a66,0x1c2342]]].map(([y,c])=>[y,trois(c)]),R9=53,n=40
  for(let j=0;j<S.length-1;j++)for(let i=0;i<n;i++){const p=(a,[y])=>{const e=sqrt(max(.01,R9*R9-y*y));return [sin(a)*e,y,cos(a)*e]},a=i*tau/n,b=(i+1)*tau/n;face([p(a,S[j+1]),p(b,S[j+1]),p(b,S[j]),p(a,S[j])],[S[j+1][1],S[j+1][1],S[j][1],S[j][1]])}
  face(Array.from({length:12},(_,i)=>[sin(i*tau/12)*15,50.6,cos(i*tau/12)*15]),S[0][1])
  const ciel9=y=>{let j=0;while(j<S.length-2&&y<S[j+1][0])j++;const u=clamp((S[j][0]-y)/(S[j][0]-S[j+1][0]));return S[j][1].map((a,h)=>a.map((v,i)=>mix(v,S[j+1][1][h][i],u)))}
  for(let i=0;i<70;i++){const a=al(tau),y=al(16,48),e=sqrt(max(4,R9*R9-y*y))*.985,q=al(.06,.14),s=sin(a),c=cos(a),f=ciel9(y+q*.5),N=rvb(0xdfe4ff),b=al(.45,1);face([[s*e-c*q,y,c*e+s*q],[s*e+c*q,y,c*e-s*q],[s*e,y+q*1.7,c*e]],[f[0],f[1].map((v,j)=>mix(v,N[j],.22*b)),N.map(v=>v*b)])}
  // Deux rangs de collines, puis le sol du bourg : prés au loin, terre et pavés contre la maison.
  for(const [r,h,c,c2,l,ph] of [[50,6.0,0x6f8f86,0x86a08c,.78,0],[42,3.9,0x5f8460,0x7a9a6c,.60,2]])for(let i=0;i<48;i++){const H=q=>h*(.45+.35*sin(q*3+ph)+.25*sin(q*7+ph*2)),a=i*tau/48,b=(i+1)*tau/48,A=trois(c,l),B=trois(c2,l);face([[sin(a)*r,-8,cos(a)*r],[sin(b)*r,-8,cos(b)*r],[sin(b)*r,H(b),cos(b)*r],[sin(a)*r,H(a),cos(a)*r]],[B,B,A,A])}
  const L=[0,5,8,11,15,21,30,44],T9=[[0x6d655e,0],[0x6d655e,0],[0x6f6a5e,0],[0x6f7a58,.06],[0x6e8456,.14],[0x708a5c,.26],[0x76906a,.44],[0x86a08c,.60]].map(([c,l])=>trois(c,l));for(let j=0;j<L.length-1;j++)for(let i=0;i<36;i++){const a=i*tau/36,b=(i+1)*tau/36,p=(q,e)=>[sin(q)*e,0,cos(q)*e],g=q=>j<2?1:.95+.09*sin(q*5+j)*sin(q*3+j*2);j?face([p(a,L[j]),p(a,L[j+1]),p(b,L[j+1]),p(b,L[j])],[T9[j],T9[j+1],T9[j+1],T9[j]],[g(a),g(a),g(b),g(b)]):face([p(0,0),p(a,L[1]),p(b,L[1])],T9[0])}
  // Un dallage usé autour de la maison ; les herbes le gagnent en s'éloignant.
  for(let i=-13;i<=13;i++)for(let j=-14;j<=14;j++){const x=(i+.5*(j&1))*.92+al(-.04,.04),z=j*.72+al(-.03,.03),r=max(abs(x)*.92,abs(z)*1.05);if(r>10.4||al()<clamp((r-7.4)/3.2))continue;const w=al(.40,.445),d=al(.30,.342),q=al(-.035,.035),c=trois(mixColor(0x857b70,0x9f9486,al()));face((r>2.8&&r<7.6?[[-w+.05,-d],[w-.05,-d],[w,-d+.05],[w,d-.05],[w-.05,d],[-w+.05,d],[-w,d-.05],[-w,-d+.05]]:[[-w,-d],[w,-d],[w,d],[-w,d]]).map(([u,v])=>[x+u*cos(q)+v*sin(q),.012,z-u*sin(q)+v*cos(q)]),c,1-.05*max(0,r-6))}
  // Les maisons, du fond vers nous : des murs, un pignon, deux pans aux rangs de tuiles, un faîtage, une cheminée, une ou deux fenêtres où l'on veille. Entre elles, des arbres.
  const M9=[];for(const [r,m,s] of [[37,30,1.08],[30.5,27,1.0],[24.5,22,.94],[19,17,.88]])for(let i=0;i<m;i++)M9.push([r+al(-1.7,1.7),(i+al(-.28,.28))*tau/m,s*al(.85,1.15)]);M9.sort((p,q)=>q[0]-p[0])
  for(const [r,a,s] of M9){const x=sin(a)*r,z=cos(a)*r,loin=clamp((r-18)/20),b9=mix(.10,.62,loin),teint=c=>trois(c,b9)
   if(al()<.18){const h=al(1.5,2.6)*s,e=1.25*s,v0=al(tau),fonce=[0x48693e,0x40603c,0x56703c][floor(al(3))],clair=mixColor(fonce,0xc0d080,.34);for(const [u,v,q,c] of [[-.62,.55,.80,fonce],[.66,.62,.76,fonce],[.05,.98,.94,fonce],[-.20,1.12,.60,clair],[.42,.86,.46,clair]]){const T8=trois(c,b9),B8=trois(mixColor(c,0x1c2a24,.30),b9),n8=12;face(Array.from({length:n8},(_,i)=>{const b=i*tau/n8,g=(sin(b)*(1+.07*sin(b*5+v0))*q+u)*e;return [x+g*cos(a),h*(v*.75+.35)+cos(b)*q*e*.86,z-g*sin(a)]}),Array.from({length:n8},(_,i)=>i<3||i>9?T8:B8))}continue}
   const w=al(3.0,4.6)*s,d=al(3.4,5.2)*s,h=al(2.1,3.4)*s,t9=al(1.5,2.3)*s,ry=a+(al()<.5?0:PI/2)+al(-.22,.22),c=cos(ry),q=sin(ry),pt=(u,y,v)=>[x+c*u+q*v,y,z-q*u+c*v],mur=[0xcdb592,0xc79f6c,0xb9b2a6,0xd9c7a2][floor(al(4))],toit=[0x9c4a34,0xa85a38,0x5c6c80,0x86443a,0x66758a][floor(al(5))],W=w/2,D=d/2,o=.28,Mu=teint(mur),haut=(e,i)=>teint(mixColor(toit,i&1?0x2a1a18:0xffd8b0,i&1?.16:.06))
   const vers=(L,m,c9,e)=>{const n9=[0,1,2].map(i=>(L[0][i]+L[2][i])/2-m[i]);if(n9[0]*L[0][0]+n9[2]*L[0][2]>0&&abs(n9[1])<.4)return;const k9=normale(L);poser(L,c9,e,k9[0]*n9[0]+k9[1]*n9[1]+k9[2]*n9[2]<0)},m=pt(0,h*.5,0)
   for(const f of [-1,1]){vers([pt(f*W,0,-D),pt(f*W,0,D),pt(f*W,h,D),pt(f*W,h,-D)],m,Mu,[.66,.66,1,1]);vers([pt(-W,0,f*D),pt(W,0,f*D),pt(W,h,f*D),pt(0,h+t9,f*D),pt(-W,h,f*D)],m,Mu,[.66,.66,1,1.05,1])}
   for(const f of [-1,1]){const n8=r<34?6:3,E=f*(W+o),y0=h-.20,y1=h+t9+.10;for(let i=0;i<n8;i++){const u0=i/n8,u1=(i+1)/n8,V8=v=>[E*(1-v),mix(y0,y1,v)],[a0,b0]=V8(u0),[a1,b1]=V8(u1);vers([pt(a0,b0,-D-o),pt(a0,b0,D+o),pt(a1,b1,D+o),pt(a1,b1,-D-o)],pt(0,h-.6,0),haut(f,i),[.84,.84,1.04,1.04])}}
   {const y=h+t9+.10;poser([pt(-.16,y-.09,-D-o),pt(.16,y-.09,-D-o),pt(.16,y-.09,D+o),pt(-.16,y-.09,D+o)],teint(mixColor(toit,0xffd8b0,.30)),1.02,normale([pt(-.16,0,-D),pt(.16,0,-D),pt(.16,0,D)])[1]<0)}
   // Les fenêtres regardent la salle : seule la façade tournée vers nous en porte.
   const V9=[0x55666e,0xf2b45c,0xffc772].map(rvb).map((v,h)=>v.map((q,i)=>mix(q,voile[h][i],b9*(h?.35:.8))));for(let j=0;j<4;j++){const cote=j<2,f=j%2?1:-1,N=cote?[c*f,-q*f]:[q*f,c*f];if(N[0]*x+N[1]*z>-.35*r||al()<.30)continue;const e=al(-.22,.22)*(cote?d:w),y=h*al(.42,.62),g=.24*s,u9=.012,veille=al()<.55?1:.38;face(cote?[pt(f*(W+u9),y-g,e-g*.8),pt(f*(W+u9),y-g,e+g*.8),pt(f*(W+u9),y+g,e+g*.8),pt(f*(W+u9),y+g,e-g*.8)]:[pt(e-g*.8,y-g,f*(D+u9)),pt(e+g*.8,y-g,f*(D+u9)),pt(e+g*.8,y+g,f*(D+u9)),pt(e-g*.8,y+g,f*(D+u9))],[V9[0],V9[1].map(v=>v*mix(.6,1,veille)),V9[2].map(v=>v*veille)])}
   if(al()<.6){const u=al(-.2,.2)*w,v=al(-.3,.3)*d,e=.24*s,y=h+t9*.75,Ch=teint(mixColor(mur,0x7a5a4c,.45));for(const f of [-1,1]){vers([pt(u+f*e,y,v-e),pt(u+f*e,y,v+e),pt(u+f*e,y+1.0*s,v+e),pt(u+f*e,y+1.0*s,v-e)],pt(u,y+.5*s,v),Ch,.9);vers([pt(u-e,y,v+f*e),pt(u+e,y,v+f*e),pt(u+e,y+1.0*s,v+f*e),pt(u-e,y+1.0*s,v+f*e)],pt(u,y+.5*s,v),Ch,.8)}}}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('color',new T.Float32BufferAttribute(new Float32Array(P.length),3));G.setIndex(I);G.computeBoundingSphere();O.heures=C.map(L=>new Float32Array(L));return G}
 // L'heure. On ne remêle les trois jeux que lorsqu'elle a bougé pour de bon.
 O.teinter=()=>{const {k,n}=soleil9();if(abs(k-O.k)+abs(n-O.n)<.02)return;O.k=k;O.n=n;const A=O.o.geometry.attributes.color,c=A.array,[J,S,N]=O.heures;for(let i=0;i<c.length;i++)c[i]=mix(mix(J[i],S[i],k),N[i],n);A.needsUpdate=true}
 // Il ne reste pas en ville derrière nous : on le range en sortant, avant que la salle ne se défasse (biens.js rend tout ce qui porte son nom).
 const ranger=()=>{O.o?.parent?.remove(O.o)};{const rendre=ressort;ressort=r=>{ranger();return rendre(r)}}
 O.suivre=r=>{
  if(!O.on||R.software)return;const c=refaite15(r)?O.creux[r.k]:false;if(c===false){ranger();return}if(!O.o){O.m=new T.MeshBasicMaterial({vertexColors:true,fog:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:1e8});O.o=new T.Mesh(peindre(),O.m);O.o.renderOrder=-9;O.o.frustumCulled=false;O.o.userData.scenery=true;O.o.userData.dehors15=true}
  if(O.o.parent!==town)town.add(O.o);O.o.userData.q=r.k;O.o.visible=true;O.o.rotation.y=floor(abs(r.x*.37+r.z*.11)%4)*PI/2;O.ou=[r.x,-(c??.62),r.z];O.teinter();O.placer()}
 // Dans une salle l'œil ne porte qu'à quarante-six mètres. Le bourg se rapproche donc de lui, réduit d'autant : l'image est la même, au point près. Sa profondeur, elle, est poussée au bout.
 const pres=.60;O.placer=()=>{const o=O.o;if(!o?.visible||!O.ou)return;O.teinter();const c=toTown(camera.position.x,camera.position.z);o.position.set(mix(c.x,O.ou[0],pres),mix(camera.position.y,O.ou[1],pres),mix(c.z,O.ou[2],pres));o.scale.setScalar(pres)}
 {const avant=drawRoom;drawRoom=()=>{avant();O.placer()}}
 // Les fenêtres vraies : un carreau sans couleur derrière chaque vitre et au fond de chaque porte qui donne dehors, tenu par son mur.
 const garder=r=>{if(!refaite15(r)||!r.murs||typeof alentour9!=='object'||!alentour9.lieux?.[r.k])return;for(const c in r.murs){const u=r.murs[c].userData;if(u.garde15)continue;u.garde15=true;const W=r.cotes?.[c]||{},P=[],I=[],pan=(x0,x1,y0,y1,z)=>{const n=P.length/3;P.push(x0,y0,z,x1,y0,z,x1,y1,z,x0,y1,z);I.push(n,n+1,n+2,n,n+2,n+3)}
   for(const f of W.fenetres||[])if(f.dehors!==false)pan(f.u-f.w/2-.02,f.u+f.w/2+.02,f.y-f.h/2-.02,f.y+f.h/2+.02,.215);for(const v of W.vides||[])pan(v[0]-.02,v[1]+.02,v[2]-.02,v[3]+.02,.235);for(const q of r.issues||[])if(q.cote===c&&alentour9.porte?.(r,q))pan(q.u-q.w/2-.12,q.u+q.w/2+.12,-.02,q.h+.14,(q.fond||1.75)+.02)
   if(!P.length)continue;const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I);const m=murDe(r,c),o=new T.Mesh(G,ecranMat13());o.position.set(m.x,0,m.z);o.rotation.y=m.ry;o.renderOrder=-10;o.userData.ecran=true;r.murs[c].add(o)}}
 listeners.push(name=>{if(name==='room'&&roomNow&&!R.software){garder(roomNow);O.suivre(roomNow)}})
}
//@@ visiere.js
'use strict'
// La visière. Rien ne passe devant le visage du chevalier : une poutre, un lustre, un étendage, une armoire qui se trouverait entre l'œil et lui s'efface tout net,
// et revient dès que la vue est libre. Dans toutes les salles, à toutes les distances ; aucune matière nouvelle, aucune lumière, rien de créé pendant que l'on marche.
// Une salle est un seul grand maillage. À la première visite, sous le voile, on le trie une fois : ce qui pend ou se dresse plus haut que la poitrine reçoit sa propre liste
// de triangles, sur les mêmes sommets. Le reste ne bouge pas : ni le plancher, ni ce qui ne cache que les bottes.
// La règle est exacte : des boîtes serrées autour de chaque pièce, et sept lignes de l'œil au heaume. Ce qui ne coupe aucune ligne reste en place.
const visiere15={on:true,partout:true,haut:1.25,lots:11,ms:0,caches:0}
{
 const O=visiere15,M4=new T.Matrix4(),v=V(),E=[0,0,0]
 // La place d'une forme, vue de la ville.
 const place=o=>{const M=new T.Matrix4();for(let q=o;q&&q!==town;q=q.parent){q.updateMatrix();M.premultiply(q.matrix)}return M}
 // Les pièces d'un maillage : des suites de triangles dont les sommets ne servent qu'à elles (batisse.js les pose l'une après l'autre). vers : le repère où l'on prend leur boîte.
 function pieces(g,M,vers=null){
  const I=g.index.array,P=g.attributes.position,L=[],Z=min(I.length,g.drawRange.start+g.drawRange.count);let i=g.drawRange.start;while(i<Z){let fin=-1,k=i,bas=1e9;for(;k<Z;k+=3){const u=min(I[k],I[k+1],I[k+2]);if(u>fin&&k>i)break;bas=min(bas,u);fin=max(fin,I[k],I[k+1],I[k+2])}
   const b=[1e9,1e9,1e9,-1e9,-1e9,-1e9];for(let n=bas;n<=fin;n++){v.fromBufferAttribute(P,n).applyMatrix4(M);const q=vers?vers(v.x,v.y,v.z):[v.x,v.y,v.z];for(let c=0;c<3;c++){if(q[c]<b[c])b[c]=q[c];if(q[c]>b[c+3])b[c+3]=q[c]}}L.push({i,k,b});i=k}
  return L}
 const touche=(a,b,e)=>a[0]-e<b[3]&&a[3]+e>b[0]&&a[1]-e<b[4]&&a[4]+e>b[1]&&a[2]-e<b[5]&&a[5]+e>b[2],unir=(a,b)=>{for(let c=0;c<3;c++){a[c]=min(a[c],b[c]);a[c+3]=max(a[c+3],b[c+3])}return a}
 // Le plancher de la salle : au grenier d'un magasin, il est à hauteur d'étage (reserves.js).
 const plancher=r=>r.etage?ground(r.x1-.6,(r.z0+r.z1)/2):0
 // Une poutre : longue, mince, au-dessus des têtes. Elle va avec les autres poutres, sinon tout ce qui y pend partirait avec elle.
 const poutre=(b,s)=>b[1]>s+1.9&&max(b[3]-b[0],b[5]-b[2])>2.4&&min(b[3]-b[0],b[5]-b[2],b[4]-b[1])<.7
 const menu=b=>max(b[3]-b[0],b[4]-b[1],b[5]-b[2])<.16 // un maillon, une perle, un clou : il suit ce qu'il frôle
 const plat=(b,s)=>b[4]<s+.12||b[4]<s+1&&(b[3]-b[0])*(b[5]-b[2])>9||max(b[3]-b[0],b[5]-b[2])>60 // un tapis, un plancher ; ou une forme sans mesure, que l'on ne trie pas
 const ecart=(a,b)=>hypot(max(0,a[0]-b[3],b[0]-a[3]),max(0,a[1]-b[4],b[1]-a[4]),max(0,a[2]-b[5],b[2]-a[5]))
 // Trop de boîtes : celles d'un même coin de trente centimètres n'en font qu'une.
 const serrer=B=>{if(B.length<48)return B;const m=new Map();for(const b of B){const k=[0,1,2].map(c=>floor((b[c]+b[c+3])*1.67)).join(),q=m.get(k);if(q)unir(q,b);else m.set(k,b.slice())}return [...m.values()]}
 const solide=o=>o.isMesh&&!o.isInstancedMesh&&!o.isSkinnedMesh&&o.geometry?.index&&!o.renderOrder&&!o.material.transparent&&o.material.colorWrite!==false
 // Ce qui, dans une salle, est posé une fois pour toutes. Les murs, les plafonds et les meubles du joueur ont leurs propres règles, même quand ils sont rangés dans un même groupe (reserves.js).
 const formes=(r,deja)=>{const regles=new Set([...r.walls||[],...r.hung||[],...r.hauts||[]]),L=[],voir=m=>{if(m.userData.visiere){deja.push(m);return}if(regles.has(m)||m.userData.nid||m.userData.rayon||m.userData.plan||m.userData.face||m.userData.dehors15)return;if(solide(m)&&m.geometry.index.count>=36)L.push(m);for(const c of m.children)voir(c)};for(const o of town.children)if(o.userData.q===r.k)voir(o);return L}
 // ---- Les murs ---------------------------------------------------------------------------------------------------------------------
 // Une étagère, une hotte, une poutre de rive : ce qu'un mur porte vers la salle. Ses boîtes se prennent dans le repère du mur, le long, la hauteur, la profondeur : justes même en biais.
 const versMur=(r,[nx,nz],p,o)=>{const x=p[0]-r.x,z=p[2]-r.z;o[0]=z*nx-x*nz;o[1]=p[1];o[2]=(nx?r.w:r.d)/2-x*nx-z*nz;return o}
 function saillies(r){const s=plancher(r);for(const m of [...r.walls||[],...r.hung||[]]){const u=m.userData;if(!u.face||u.boites15)continue;const vers=(x,y,z)=>versMur(r,u.face,[x,y,z],[0,0,0]),B=[];m.traverse(o=>{if(o!==m&&o.userData.nid)return;if(solide(o))for(const {b} of pieces(o.geometry,place(o),vers))if(b[4]>s+1.35&&b[5]>.10&&b[2]<2.4&&b[3]-b[0]<60)B.push(b)});u.boites15=serrer(B);u.large15=B.length?B.reduce((a,b)=>unir(a,b),B[0].slice()):null}}
 // ---- Les flammes ------------------------------------------------------------------------------------------------------------------
 const flammes=r=>{const L=[];if(!chandelle12)return L;for(const o of town.children)if(o.userData.q===r.k&&!o.userData.nid)o.traverse(m=>{if(m.isMesh&&m.material===chandelle12&&!m.userData.visiere&&!m.userData.vu15)L.push(m)});return L}
 // ---- Trier ------------------------------------------------------------------------------------------------------------------------
 // Une pièce peut se remeubler sans que ses murs bougent (la grande salle, à chaque retour) : de temps en temps, on regarde s'il est né une forme que l'on n'a pas encore triée.
 let tour=0;const debout=m=>{while(m.parent)m=m.parent;return m===world}
 function preparer(r){
  if(R.software)return;const chantier=r.reserve?.groupe||r.murs||r,neuf=!r.visiere15||r.visiere15.de!==chantier;if(!neuf&&++tour%24)return
  const de=typeof performance==='object'?performance.now():0,s=plancher(r),S=[],deja=[];saillies(r);const F9=formes(r,deja).filter(m=>!m.userData.vu15);if(!neuf&&!F9.length)return
  r.visiere15=neuf?[]:r.visiere15.filter(l=>l.M.some(debout));r.visiere15.de=chantier
  for(const m of F9){m.userData.vu15=true;const M=place(m);for(const q of pieces(m.geometry,M))if(q.k>q.i){q.m=m;S.push(q)}}
  // Qui touche qui : les voisines se cherchent par carreaux d'un demi-mètre, mille pièces ne font que quelques milliers d'essais.
  const pere=S.map((_,i)=>i),tete=i=>{while(pere[i]!==i)i=pere[i]=pere[pere[i]];return i},cases=new Map(),G=S.map(q=>poutre(q.b,s)?1:plat(q.b,s)?2:0)
  S.forEach((q,i)=>{if(G[i])return;const b=q.b;for(let x=floor(b[0]*2);x<=floor(b[3]*2);x++)for(let z=floor(b[2]*2);z<=floor(b[5]*2);z++){const k=x*4099+z,c=cases.get(k);if(!c){cases.set(k,[i]);continue}for(const j of c){const p=tete(i),n=tete(j);if(p!==n&&touche(b,S[j].b,menu(b)||menu(S[j].b)?.045:.012))pere[max(p,n)]=min(p,n)}c.push(i)}})
  const lots=new Map();S.forEach((q,i)=>{if(G[i]===2)return;const k=G[i]===1?'p'+floor(q.b[1]):tete(i),l=lots.get(k);if(l){unir(l.b,q.b);l.L.push(q)}else lots.set(k,{b:q.b.slice(),L:[q],p:G[i]===1})})
  const pese=l=>(l.b[4]-s-1)*hypot(l.b[3]-l.b[0]+.1,l.b[5]-l.b[2]+.1)*(l.b[1]>s+1.5?3:1),H=[...lots.values()].filter(l=>l.b[4]>s+O.haut),W=H.filter(l=>l.p),L=H.filter(l=>!l.p).sort((p,q)=>pese(q)-pese(p)),T9=L.splice(0,O.lots)
  // Les menues choses suivent la grande qu'elles touchent presque ; sinon, elles vont ensemble par coin de la salle.
  const coins=new Map();for(const l of L){const g=T9.find(g=>ecart(g.b,l.b)<.22);if(g){unir(g.b,l.b);g.L.push(...l.L);continue}const k=(l.b[0]+l.b[3]>2*r.x?1:0)+(l.b[2]+l.b[5]>2*r.z?2:0)+(l.b[1]>s+1.6?4:0),c=coins.get(k);if(c){unir(c.b,l.b);c.L.push(...l.L)}else coins.set(k,l)}
  // Un magasin que l'on rouvre garde ce qui était déjà trié (reserves.js) : ses lots servent tels quels.
  if(neuf)for(const m of deja){const q=m.userData.lot15;m.visible=true;if(q)r.visiere15.push({...q,M:[m],cache:false})}
  const tous=[...W,...T9,...coins.values()];if(!tous.length)return;const pris=new Map();tous.forEach((l,n)=>{for(const q of l.L)pris.set(q,n);l.M=[];l.B=serrer(l.L.map(q=>q.b))})
  // Chaque maillage donne à chaque lot sa liste de triangles ; il garde le reste.
  const par=new Map();for(const q of S){let e=par.get(q.m);if(!e)par.set(q.m,e=new Map());const n=pris.get(q)??-1;let l=e.get(n);if(!l)e.set(n,l=[]);l.push(q)}
  for(const [o,e] of par){const g=o.geometry,I=g.index.array;if(e.size===1&&e.has(-1))continue
   const liste=L9=>{const J=new I.constructor(L9.reduce((n,q)=>n+q.k-q.i,0));let n=0;for(const q of L9){J.set(I.subarray(q.i,q.k),n);n+=q.k-q.i}return new T.BufferAttribute(J,1)}
   for(const [n,L9] of e){if(n<0)continue;const G9=new T.BufferGeometry();for(const k in g.attributes)G9.setAttribute(k,g.attributes[k]);G9.setIndex(liste(L9));G9.computeBoundingSphere();const m=new T.Mesh(G9,o.material);Object.assign(m,{castShadow:o.castShadow,receiveShadow:o.receiveShadow,customDepthMaterial:o.customDepthMaterial});Object.assign(m.userData,{visiere:true,sand:o.userData.sand,scenery:o.userData.scenery});m.userData.lot15={b:tous[n].b,B:tous[n].B,p:tous[n].p};o.add(m);tous[n].M.push(m)}
   g.setIndex(liste(e.get(-1)||[]));g.setDrawRange(0,Infinity);g.computeBoundingSphere()}
  // Une flamme part avec la cire qui la porte : chaque chandelle est un carreau (merveilles.js), on le donne au lot qu'elle touche.
  for(const o of flammes(r)){o.userData.vu15=true;const g=o.geometry,P=g.attributes.position,Mo=place(o),par=new Map();for(let n=0;n<P.count;n+=4){v.fromBufferAttribute(P,n).applyMatrix4(Mo);const q=[v.x-.03,v.y-.07,v.z-.03,v.x+.03,v.y+.01,v.z+.03],l=tous.findIndex(l=>touche(l.b,q,.01)&&(l.B||[l.b]).some(b=>touche(b,q,.02)));let e=par.get(l);if(!e)par.set(l,e=[]);e.push(n,n+1,n+2,n,n+2,n+3)}
   if(par.size===1&&par.has(-1))continue;for(const [l,I] of par){if(l<0)continue;const G9=new T.BufferGeometry();for(const k in g.attributes)G9.setAttribute(k,g.attributes[k]);G9.setIndex(I);G9.boundingSphere=g.boundingSphere;const m=new T.Mesh(G9,o.material);m.renderOrder=o.renderOrder;m.userData.visiere=true;m.userData.lot15={b:tous[l].b,B:tous[l].B,p:tous[l].p};o.add(m);tous[l].M.push(m)}g.setIndex(par.get(-1)||[])}
  r.visiere15.push(...tous.map(({b,B,M,p})=>({b,B,M,p,cache:false})));O.ms=(typeof performance==='object'?performance.now():0)-de}
 O.preparer=preparer
 // De combien un plafond descend dans la salle, solives comprises.
 const fond=(g,r,p)=>{let e=0;g.traverse(o=>{const P=o.isMesh&&o.geometry?.attributes.position;if(!P)return;const M=place(o);for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(M);e=max(e,(v.x-r.x)*p[0]+v.y*p[1]+(v.z-r.z)*p[2]-p[3])}});return min(e,1.1)}
 // ---- Regarder ---------------------------------------------------------------------------------------------------------------------
 // Le segment de l'œil au point visé coupe-t-il la boîte, élargie de e ? fin : on s'arrête un peu avant le chevalier.
 const coupe=(b,o,q,e,fin)=>{let u=0,w=fin;for(let c=0;c<3;c++){const d=q[c]-o[c],lo=b[c]-e-o[c],hi=b[c+3]+e-o[c];if(abs(d)<1e-6){if(lo>0||hi<0)return false;continue}const s=lo/d,r=hi/d;u=max(u,min(s,r));w=min(w,max(s,r));if(u>=w)return false}return true}
 const vises=[[0,1.66],[0,2.02],[-.34,1.62],[.34,1.62],[-.24,1.94],[.24,1.94],[0,1.28]],Q=vises.map(()=>[0,0,0]),oeil=[0,0,0],K=vises.map(()=>[0,0,0]) // [de côté, en hauteur] : le heaume tout entier, puis la poitrine. Un banc qui ne cache que les bottes reste à sa place
 const loin=(b,o)=>{let d=0;for(let c=0;c<3;c++)d+=max(0,b[c]-o[c],o[c]-b[c+3])**2;return d}
 // b : la boîte du tout ; B : celles de ses pièces ; pres : tout contre l'œil, à cette distance, elle remplirait l'image ; combien : les points visés. Ce qui est déjà effacé attend un peu plus de place pour revenir.
 function gene(b,B,cache,pres,combien,o=E,L=Q){
  const e=cache?.16:.05,p=(pres+(cache?.15:0))**2,large=loin(b,o)<p;let vu=false;if(!large){for(let i=0;i<combien&&!vu;i++)vu=coupe(b,o,L[i],e,1);if(!vu)return false}
  for(const q of B||[b]){if(large&&loin(q,o)<p)return true;for(let i=0;i<combien;i++){const c=L[i],d=hypot(c[0]-o[0],c[1]-o[1],c[2]-o[2]);if(coupe(q,o,c,e,max(0,1-.42/d)))return true}}
  return false}
 O.viser=()=>{const c=toTown(camera.position.x,camera.position.z);E[0]=c.x;E[1]=camera.position.y;E[2]=c.z;const dx=here.x-c.x,dz=here.z-c.z,l=hypot(dx,dz)||1,y=a.floor;vises.forEach(([s,h],i)=>{Q[i][0]=here.x-dz/l*s;Q[i][1]=y+h;Q[i][2]=here.z+dx/l*s})}
 // Ce que le joueur a posé ou pendu : les boîtes de ses pièces, prises une fois.
 const boitesNid=g=>g.userData.boites15??=(()=>{const L=[];g.traverse(o=>{if(solide(o))for(const {b} of pieces(o.geometry,place(o)))if(b[3]>=b[0])L.push(b)});return {B:serrer(L),b:L.length?L.reduce((a,b)=>unir(a,b),L[0].slice()):null}})()
 const libre=()=>pastime?.kind==='nid'||!!sheet?.fixe
 {const avant=drawRoom;drawRoom=()=>{
  avant();const r=roomNow;if(!r||!O.on||!O.partout&&!refaite15(r))return;preparer(r);const tout=libre();O.viser();let n=0
  for(const q of r.visiere15||[]){const c=!tout&&(q.p&&E[1]>q.b[1]-.25||gene(q.b,q.B,q.cache,q.b[1]>a.floor+1.5?.85:.5,7));if(c)n++;if(c!==q.cache){q.cache=c;for(const m of q.M)m.visible=!c}}
  // Un mur, dès que ce qu'il porte coupe la vue.
  if(!tout)for(const L of [r.walls,r.hung])for(const m of L||[]){const u=m.userData;if(!m.visible||!u.large15)continue;versMur(r,u.face,E,oeil);for(let i=0;i<6;i++)versMur(r,u.face,Q[i],K[i]);const c=gene(u.large15,u.boites15,u.cache15,.45,6,oeil,K);u.cache15=c;if(c){m.visible=false;n++}}
  // Un plafond, un pan de toit : sa règle (etages.js) le garde tant que l'œil est sous les planches ; mais ses solives pendent plus bas. Il part dès que l'œil arrive à leur hauteur.
  if(!tout)for(const g of r.hauts||[]){const u=g.userData,p=u.plan;if(p&&g.visible&&(E[0]-r.x)*p[0]+E[1]*p[1]+(E[2]-r.z)*p[2]-p[3]<(u.fond15??=fond(g,r,p))+.32)g.visible=false}
  // Ce que le joueur a posé ou pendu : la même règle, le heaume seul.
  for(const g of nidMeshes){const o=g.userData.nid;if(!o)continue;const k=nidGoods[o.k]?.kind;if(k==='mur'||k==='tapis'||k==='petit')continue;const {b,B}=boitesNid(g);if(!b||b[4]<a.floor+1.45&&k!=='plafond')continue;const c=!tout&&gene(b,B,g.userData.cache15,.45,6);g.userData.cache15=c;if(k==='plafond')g.visible=!c;else if(c)g.visible=false;if(c)n++}
  O.caches=n}}
 listeners.push(name=>{if(name==='room'&&roomNow&&(O.partout||refaite15(roomNow)))preparer(roomNow)})
}
//@@ ouverture.js
'use strict'
// L'ouverture : la bande-son du film d'arrivée (le regard, la course, le choc des lames, les planches qui se plantent en mesure) et le thème du menu.
// Un seul fichier, ouverture.mp3, fait de six petits MP3 bout à bout : le film (montée et choc), puis les cinq parties du thème. Partition, outils et sources dans atelier/ouverture, licences dans ouverture-LICENSE.txt.
// repere.tranches : [premier octet, longueur] de chacun. montee, choc : [début, durée] en secondes, comptés depuis le clap que l'on retrouve après le décodage (chaque appareil ajoute son propre silence devant) ; debut : où commence une partie.
//  · Rien ne se décode pendant le film. La montée, le choc et la première partie sont prêts derrière l'écran de chargement ; les autres se décodent une à une, menu ouvert, juste avant de servir, et s'oublient après : jamais tout en mémoire.
//  · La montée part avec le film. Le choc et le thème sont posés d'avance sur l'horloge du son : même si la page s'essouffle, ils tombent à l'heure.
//  · Un doigt presse le film : la montée saute à ses derniers instants, et le choc suit les lames.
//  · Le thème est fait de cinq parties de huit mesures, entières ou en deux moitiés qui montent, dans un ordre qui change : dix minutes au menu sans deux tours pareils. Chacune porte sa levée et sa résonance, le raccord ne
//    s'entend pas. À chaque retour au menu, le tour reprend où il en était : qui enchaîne les duels n'entend pas toujours le même début.
//  · Il vit avec le menu : plus doux sous une page, parti en moins d'une seconde quand on joue ou que l'écran s'éteint, jamais en même temps qu'une autre musique (rumeur.js).
const ouverture16={repere:/*repere*/{"tranches":{"film":[0,159347],"defi":[159347,280449],"camp":[439796,280449],"serment":[720245,280449],"chevauchee":[1000694,280449],"tous":[1281143,280449]},"debut":0.1,"montee":[0.1,2.96],"choc":[3.105,4.728254],"avant":0.246667,"tour":15.786667,"queue":1.2499}/*fin*/,mesure:4*2.96/6,volume:.74,page:.46,tranches:{},suite:null,etat:'silence',passees:[]}
{
 const O=ouverture16,D=typeof depart==='object'?depart:{},box=typeof $==='function'?$('#menu'):null,ici=()=>sound?.currentTime||0,airs=k=>k.split('+'),prete=k=>airs(k).every(q=>O.tranches[q])
 let octets=null,poste=null,choc=0,film=false,joue=false,terme=0,apres=0,coups={},theme=null,garde=0,baisse=0
 // ---- Lire, par tranches ------------------------------------------------------------------------------------
 // Les octets restent, une seule fois (un mégaoctet et demi) ; le son décodé, vingt-cinq fois plus lourd, ne vit que le temps de servir.
 const enRoute={},rates={},calme=O.calme=()=>!film&&performance.now()>apres
 O.lire=nom=>{
  if(O.tranches[nom])return Promise.resolve(O.tranches[nom]);if(enRoute[nom])return enRoute[nom];if(!calme()||rates[nom]>2)return Promise.resolve(null)
  return enRoute[nom]=(async()=>{
   if(D.lu!==false)D.demander?.();octets??=await D.musique;const s=D.ecouter?.()||sound,[de,l]=O.repere.tranches[nom];if(!octets||!s||!calme())return null // le film a commencé entre-temps : on attend qu'il finisse
   const b=await new Promise((ok,non)=>{const p=s.decodeAudioData(octets.slice(de,de+l),ok,non);p?.catch?.(non)});return O.recevoir(nom,b)
  })().catch(()=>{rates[nom]=(rates[nom]||0)+1;return null}).finally(()=>{delete enRoute[nom]})
 }
 O.recevoir=(nom,b)=>{const n=min(b.length,floor(b.sampleRate*.085)),x=new Float32Array(n);if(b.copyFromChannel)b.copyFromChannel(x,0);else x.set(b.getChannelData(0).subarray(0,n));let haut=0,i=0;for(let k=0;k<n;k++)haut=max(haut,abs(x[k]));while(i<n&&abs(x[i])<haut*.35)i++;return O.tranches[nom]={b,clap:i/b.sampleRate}}
 // Ce qui ne sonne plus et ne servira pas à la suite s'oublie.
 const menage=()=>{const {tour,queue}=O.repere,G=new Set([...(theme?.U||[]).filter(u=>u[1]+tour+queue>ici()-.2).flatMap(u=>airs(u[0])),...airs(O.suite||'')]);if(!joue||ici()<choc+O.repere.choc[1]+.3)G.add('film');for(const q in O.tranches)if(!G.has(q))delete O.tranches[q]}
 // ---- Jouer -------------------------------------------------------------------------------------------------
 const gain=(v,vers)=>{const g=sound.createGain();g.gain.value=v;g.connect(vers);return g}
 const table=()=>{
  if(poste?.s===sound)return poste
  const V=gain(O.volume,sound.sortie||sound.destination),F=sound.createBiquadFilter();F.type='lowpass';F.frequency.value=19000;F.Q.value=.3;F.connect(V);coups={};theme=null;return poste={s:sound,V,F}
 }
 const source=(g,nom,quand,de,duree)=>{const q=sound.createBufferSource(),t9=O.tranches[nom];q.buffer=t9.b;q.connect(g);q.start(max(ici(),quand),t9.clap+de,duree);return q}
 // Un morceau joué une fois. de : où l'on y entre ; quand : sur l'horloge du son.
 const poser=(nom,quand,{de=0,fondu=0}={})=>{
  const P=table(),[d0,l]=O.repere[nom],t0=max(ici(),quand),g=gain(fondu?.0001:1,P.V);if(fondu){g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(1,t0+fondu)}
  const e={g,t0,nom,L:[source(g,'film',t0,d0+de,max(.01,l-de))]};e.L[0].onended=()=>{try{g.disconnect()}catch{}if(coups[nom]===e)delete coups[nom]};return coups[nom]=e
 }
 // Éteindre sans claquer : une rampe depuis le volume du moment, puis l'arrêt.
 const eteindre=(e,d=.05)=>{
  if(!e)return;const n=ici();if(coups[e.nom]===e)delete coups[e.nom]
  if(theme===e){theme=null;while(e.U.length&&e.U.at(-1)[1]>n-2){O.suite=e.U.pop()[0];O.passees.pop()}} // ce qui était posé d'avance et que l'on n'a pas entendu reviendra
  try{if(e.t0>n+.002){for(const q of e.L)q.stop(0);return}const v=e.g.gain.value;e.g.gain.cancelScheduledValues?.(n);e.g.gain.setValueAtTime(v,n);e.g.gain.linearRampToValueAtTime(0,n+d);for(const q of e.L)q.stop(n+d+.02)}catch{}
 }
 // La partie qui suit. Premier tour : l'ordre écrit. Ensuite au hasard : une partie entière, ou deux moitiés qui se suivent en montant (« camp+tous » commence au coin du feu et finit avec tout le monde).
 // Jamais un air de la partie d'avant, jamais une des dernières entendues ; après la plus grande, le calme.
 O.ordre=['defi','camp','serment','chevauchee','tous'];O.poids={defi:1,camp:1.2,serment:1,chevauchee:1.1,tous:.5,'camp+defi':.7,'camp+serment':.7,'camp+tous':.5,'defi+tous':.6,'serment+defi':.6,'serment+tous':.5}
 O.suivante=(L,hasard=Math.random)=>{
  if(L.length<O.ordre.length)return O.ordre[L.length]
  const fin=L.at(-1),grande=airs(fin).at(-1)==='tous',choix=n=>Object.keys(O.poids).filter(k=>!airs(k).some(q=>airs(fin).includes(q))&&!L.slice(-n).includes(k)&&!(grande&&(airs(k).includes('tous')||!['camp','serment'].includes(airs(k)[0])))),C=[4,2,1].map(choix).find(c=>c.length)||['camp']
  let q=hasard()*C.reduce((s,k)=>s+O.poids[k],0);for(const k of C)if((q-=O.poids[k])<0)return k;return C.at(-1)
 }
 const apresCela=()=>O.suite??=O.suivante(O.passees)
 // Une partie, avec sa levée et sa résonance. En deux moitiés, l'une s'en va et l'autre entre à la levée de la cinquième mesure, sous le coup du temps fort.
 const partie16=(k,quand)=>{
  const {debut,avant,tour,queue}=O.repere,[p,q]=airs(k),m=tour/2,u=quand+m-avant;if(!q)return [source(theme.g,p,quand-avant,debut,avant+tour+queue)]
  const g1=gain(1,theme.g),g2=gain(0,theme.g);g1.gain.setValueAtTime(1,u-.02);g1.gain.linearRampToValueAtTime(0,u+.08);g2.gain.setValueAtTime(0,u-.02);g2.gain.linearRampToValueAtTime(1,u+.02)
  return [source(g1,p,quand-avant,debut,m+.1),source(g2,q,u-.02,debut+m-.02,avant+m+queue+.02)]
 }
 const jouerTheme=(quand,fondu=0)=>{
  const P=table(),g=gain(fondu?.0001:1,P.F),t0=max(ici(),quand-O.repere.avant);if(fondu){g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(1,t0+fondu)}
  theme={g,t0,nom:'theme',L:[],U:[],prochaine:quand};enchainer()
 }
 // La partie suivante est posée dix secondes d'avance sur l'horloge du son : un accroc de la page ne s'entend pas. Elle se décode trois secondes plus tôt, quand la précédente vient de s'éteindre ; pas prête à temps, la dernière recommence plutôt qu'un trou.
 const enchainer=()=>{
  const {tour}=O.repere,reste=()=>theme.prochaine-ici();if(!film)menage()
  if(theme.U.length&&reste()<13&&!prete(apresCela()))for(const q of airs(O.suite))O.lire(q)
  while(reste()<10){
   let k=apresCela();if(prete(k))O.suite=null;else{if(!theme.U.length||reste()>.9)break;k=airs(theme.U.at(-1)[0]).at(-1)}
   O.passees.push(k);theme.U.push([k,theme.prochaine]);theme.L=[...theme.L.slice(-4),...partie16(k,theme.prochaine)];theme.prochaine+=tour
  }
 }
 // Le temps que met le son à sortir de l'appareil : on l'avance d'autant, pour qu'il tombe sur l'image.
 const retard=()=>min(.12,max(0,(sound.outputLatency||sound.baseLatency||0)-.012))
 const armer=q=>{eteindre(coups.choc);eteindre(theme);choc=q;poser('choc',q);if(prete(apresCela()))jouerTheme(q+O.mesure);O.etat='film'}
 const peut=()=>!!O.tranches.film&&typeof sound==='object'&&!!sound&&audioOn()&&!muted
 // La montée part avec le film ; si le son s'ouvre en route, elle le rejoint là où il en est. Rien ne l'attend.
 const rejoindre=()=>{
  if(!film||coups.montee||O.etat==='film'||!peut())return false;const n=ici(),l=O.repere.montee[1],reste=(terme-performance.now())/1000;if(reste<.15)return false
  rumeur?.taire?.(.05);const de=l-reste;poser('montee',n+.012,de<.05?{}:{de,fondu:.03});armer(n+.012+reste-retard());return true
 }
 // Le film (arrivee.js) dit ce qu'il fait : 'film' quand les chevaliers paraissent, 'choc' et dans combien de millisecondes, 'fini' quand l'image se fige.
 O.ecoute=(quoi,ms=0,presse=false)=>{
  const n=ici()
  if(quoi==='film'){film=true;terme=performance.now()+ms;apres=terme+2500;return rejoindre()}
  if(quoi==='choc')apres=performance.now()+ms+2500;if(quoi==='fini')joue=true // plus rien à décoder avant que les planches soient plantées
  if(!film||!peut()){film=film&&quoi!=='fini';return false}
  if(quoi==='choc'){
   const q=n+ms/1000-retard();if(O.etat==='silence'){armer(q);return true} // le son s'est ouvert en route : le choc, au moins, y sera
   if(presse){const [,l]=O.repere.montee,de=max(0,l-ms/1000);eteindre(coups.montee,.05);poser('montee',n+.004,{de,fondu:.045})}
   if(abs(q-choc)>.004)armer(q);return true
  }
  if(quoi==='fini'){film=false;if(n<choc-.03){eteindre(coups.montee,.03);armer(n+.016)}return true} // passé d'un toucher : le coup sonne avec l'image
  return false
 }
 // ---- Le menu -------------------------------------------------------------------------------------------------
 const cache=()=>typeof document==='object'&&!!document.hidden,enPage=()=>typeof accueil==='object'&&accueil.vue!=='jeu'||document.querySelector?.('dialog[open]:not(#menu)')?.open===true||$('#boutique')?.hidden===false
 O.sonne=()=>!!(theme||coups.choc||coups.montee)
 // Une autre musique commence : celle-ci s'efface tout de suite.
 O.ceder=(d=.09)=>{for(const e of [theme,...Object.values(coups)])eteindre(e,d);film=false;baisse=0;O.etat='silence'}
 O.regler=()=>{
  if(!poste&&!octets&&!Object.keys(O.tranches).length&&!D.musique)return
  const la=!!box?.open;if(la)joue=true;if(theme)enchainer();else if(film)rejoindre();if(film&&!la&&ici()<choc+.6)return // le menu s'ouvre pendant la course : la musique est déjà posée
  if(film&&la&&ici()>choc)film=false
  if(!la||muted||cache()){ // on joue, ou le son est coupé, ou l'écran s'éteint : silence, et au bout d'un moment plus rien en mémoire (mais tant que le film n'a pas joué, sa musique attend, la porte peut rester une heure)
   if(O.sonne())O.ceder(muted?.03:cache()?.2:.6);if(joue&&!film&&!garde&&Object.keys(O.tranches).length&&typeof setTimeout==='function')garde=setTimeout(()=>{garde=0;if(!O.sonne()&&!film)O.tranches={}},20000);return
  }
  if(garde){clearTimeout(garde);garde=0}
  if(!audioOn())return
  if(!theme&&!film){ // retour au menu, ou son rendu : le thème reprend, sans refaire le film
   if(!prete(apresCela())){for(const q of airs(O.suite))O.lire(q);return}
   rumeur?.taire?.(.05);jouerTheme(ici()+.02+O.repere.avant,.3);O.etat='menu';O.vise=0
  }
  if(baisse&&ici()-baisse>1.4){baisse=0;const g=theme?.g.gain,n=ici();try{g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(1,n+.4)}catch{}} // la planche n'a mené nulle part : la musique remonte
  // Plus doux sous une page ; et qui reste longtemps au menu l'entend s'éloigner peu à peu.
  const v=(enPage()?O.page:1)*(1-.24*min(1,max(0,(theme?.U.length||0)-9)/16)),n=ici()
  if(abs((O.vise||0)-v)>.004&&n>choc+.4){O.vise=v;try{poste.V.gain.setTargetAtTime(O.volume*v,n,.16);poste.F.frequency.setTargetAtTime(enPage()?1500:19000,n,enPage()?.12:.3)}catch{}}
 }
 // ---- La porte --------------------------------------------------------------------------------------------------
 // Vrai si aucun son ne peut sortir avant un toucher : l'écran de chargement attend alors ce toucher (depart.js). Son coupé, ou appareil sans son : rien à attendre.
 O.porte=()=>{const s=D.oreille;return !!s&&!muted&&!!D.musique&&s.state!=='running'&&!(globalThis.navigator?.webdriver&&!globalThis.porteEssai16)}
 // Dans le geste du joueur. Rend une promesse tenue dès que le son sort, ou au bout d'un dixième de seconde : le film n'attend pas plus.
 O.ouvrir=()=>{
  O.muetBip=true;try{enableAudio()}catch{}confirmSound=false
  return new Promise(ok=>{const de=performance.now(),voir=()=>{if(audioOn()||performance.now()-de>110){O.muetBip=false;ok(audioOn())}else setTimeout(voir,12)};voir()})
 }
 {const prets=audioReady;audioReady=()=>{if(O.muetBip||box?.open||film)confirmSound=false;prets();O.regler()}} // le petit bip d'ouverture du son se tait quand une musique arrive
 {const dit=audioStatus;audioStatus=()=>{dit();if(poste)O.regler()}} // son coupé ou rendu : tout de suite
 if(typeof arrivee==='object')arrivee.ecoute=(...x)=>{try{return O.ecoute(...x)}catch(e){console.error('ouverture',e);return false}}
 // Le silence choisi dans les Réglages se garde d'une visite à l'autre.
 if(typeof keep==='object'&&keep.get('muet',false)===true)muted=true
 {const bascule=toggleAudio;toggleAudio=()=>{bascule();keep.set('muet',!!muted)};const b=$('#audio');if(b)b.onclick=toggleAudio}
 if(typeof setInterval==='function'&&box?.addEventListener&&typeof document.createElement==='function'){
  if(!muted)O.lire('film').then(()=>O.lire(airs(apresCela())[0]))
  setInterval(()=>{try{O.regler()}catch{}},100);box.addEventListener('close',()=>O.regler());document.addEventListener('visibilitychange',()=>O.regler())
  // La planche est touchée : le jeu part. La musique commence à s'effacer avec la lame qui sort, pas après.
  box.addEventListener('click',e=>{if(theme&&e.target?.closest?.('.combattre,.gold.large')&&coulisses.pret){const g=theme.g.gain,n=ici();baisse=n;try{g.cancelScheduledValues(n);g.setValueAtTime(g.value,n);g.linearRampToValueAtTime(.22,n+.25)}catch{}}},true)
 }
}
//@@ repit.js
'use strict'
// Le répit. Un coup qui porte réclame tout à la fois : la pose, le sang, les éclats, les sons, la vie qui baisse, le mot qui s'affiche, la plaie, la cape salie. Faits dans la même image, ces travaux la mettaient en retard,
// et l'œil le voyait au pire moment. Ici chacun attend son tour. L'image du coup ne porte que le coup, ce qui bouge et ce qui s'entend ; la suivante écrit la vie et l'énergie ; celle d'après, le mot.
// Trois centièmes de seconde : personne ne les voit. Le travail de fond, lui, laisse passer ces trois images (aisance.place).
const repit15={vif:0,mot:null,sautes:0,refus:0,coups:0,forts:new Set(['hit','bare','cut','lost','shield','break','parry','block','smash','smashed','tronc','delie','disarm','brise','slam','bond'])}
if(!R.software){
 const P=repit15,duel=()=>!roam?.active&&!paused
 listeners.unshift(name=>{if(P.forts.has(name)&&duel()){if(P.vif<3)P.coups++;P.vif=3}})
 listeners.push(name=>{if(name==='ready')brouiller15()})
 // Le mot : le jeu sait aussitôt qu'on lui parle (msg), l'écran l'écrit deux images plus tard. Un mot plus récent prend la place de celui qui attend. C'est l'écriture que l'on retarde (billets.dire), jamais la phrase :
 // qui a le droit de parler se décide à l'instant même (acharne.js, melee.js).
 const dire=billets.dire,rendre=()=>{const [s,d]=P.mot;P.mot=null;if(!billets.annonce())dire(s,d)};billets.dire=(s,d)=>{if(s&&duel()&&!ended){P.mot=[s,d,P.vif>2?3:2,0];msg=max(msg,.05)}else{P.mot=null;dire(s,d)}}
 // La vie, l'énergie, les boutons : à l'image suivante, trois fois de suite au plus.
 const due=pageDue14;pageDue14=now=>{if(P.vif>2&&P.sautes<3){P.sautes++;return false}P.sautes=0;return due(now)}
 listeners.push(name=>{if(name==='tick'){if(P.mot&&++P.mot[3]>8)rendre();return}if(name!=='draw')return;if(P.vif>0)P.vif--;if(P.mot&&--P.mot[2]<=0)rendre()}) // sans image dessinée, le mot ne se perd pas : huit pas de jeu, et il s'écrit
}
// Ce que les coups font naître, taillé d'avance. Une jambière qui saute découvre des braies retroussées, un bras perdu laisse un moignon et s'en va de son côté, un torse fendu se partage : ces formes se taillaient dans l'image du coup,
// jusqu'à six centièmes de seconde. Elles se préparent au menu, puis pendant que l'on te présente, une par une. q : un chevalier, ou ce que l'on sait déjà de lui avant qu'il entre.
{
 const P=repit15
 P.apprets=function*(q){
  if(R.software||!q?.chair||!q.corps9||typeof corpsNu!=='object'||!corpsNu.pret)return
  const C=corpsNu,lod=q.corps9.lod||0,peau=q.skinMat.color.getHex(),nus=(q.outfit!=='armure'||q.enBraies)&&!q.tronc10
  for(const [d,g] of [[true,true],[true,false],[false,true]]){C.retroussees(lod,d,g);yield}
  if(typeof gore!=='undefined'&&!gore)return
  for(const n of ['bras','jambe'])for(const g of [false,true]){C.moignon(n,g,lod,peau,nus);yield;limbMesh(q,n+(g?'G':'D'));yield}
  if(typeof tronc10==='object'&&tronc10.decouper&&q.suit)yield* tronc10.decouper(q)
 }
 P.figurant=(suit,v)=>({chair:true,corps9:{lod:0},light:0,outfit:'armure',suit:{geometry:suit},skinMat:material(v.peau)})
 if(!R.software&&typeof aisance==='object')listeners.push(name=>{if(name==='round'&&!roam?.active&&!wire)aisance.etaler?.((function*(){yield* P.apprets(a);yield* P.apprets(b)})(),'apprets')})
}
//@@ plateau.js
'use strict'
// Le plateau. Ce que partagent les trois dernières entrées refaites (petales.js, banniere.js, adeux.js) : la mise au point de l'œil, les bruits forgés d'avance, le ruban que laisse une lame.
// Une entrée s'annonce par plateau19.jouer(cle, grande) : la grande va à qui l'a payée ; celle de pompes.js reste la courte, pour les rivaux et les plans trop brefs.
//   S.flou19 : de 0 à 1, combien le décor se trouble ; S.point19 [x, y, z] : ce que l'œil regarde net. L'image est alors celle de la parade (parade.js) : décor flou dessiné une fois, le reste net.
//   S.rais19, S.brume19, S.lisere19 : les rayons, l'air doré et la lisière froide de cette image-là. Rien de dit : comme pour tout le monde.
// Sans carte graphique, rien d'ici ne sert : les anciennes entrées restent en place.
const plateau19={pret:false,cles:new Set(),sons:{},appret:{}}
if(typeof reveils==='object'&&reveils.riche&&layered){
 const P=plateau19,A=apparat,L=entrees9,R9=reveils,neuves=S=>!!S&&!!S.E.tout19
 // ---- La mise au point -----------------------------------------------------------------------------------------
 // La parade s'efface devant elles (ni étendard, ni tambour, ni regard forcé), mais leur prête son image. Appelée avec un nom, c'est la mise en scène qui demande ; sans rien, c'est l'image.
 {const a0=parade.aide;parade.aide=(...q)=>neuves(A.en)?!q.length&&A.en.flou19>.02:a0(...q)}
 {const p0=parade.prises;parade.prises=(p,...q)=>p===a&&P.cles.has(A.de(p))?[]:p0(p,...q)} // leur premier plan est déjà un gros plan
 {const p0=parade.pouls;if(p0)parade.pouls=(...q)=>{if(!neuves(A.en))p0(...q)}} // elles battent leur propre mesure : pas de tambour sous un silence
 const ici=V(),reste={rais:1,brume:.16,lisere:1}
 {const d0=A.peindre;A.peindre=(...q)=>{
  const S=A.en;if(!neuves(S)||!parade.sujet||q[1]===0){d0(...q);return}
  parade.flou=S.flou19||0;const o=S.point19;parade.sujet={x:S.x,z:S.z,y:S.sol,r:S.large19||4.6,d:o?camera.position.distanceTo(ici.set(o[0],o[1],o[2])):0};for(const k in reste)parade[k]=S[k+'19']??reste[k]
  try{d0(...q)}finally{for(const k in reste)parade[k]=reste[k]}}}
 // L'œil ne descend jamais à moins d'une main du sable, même là où le sol se relève.
 P.hausser=o=>{if(o.oeil){const y=level(o.oeil[0],o.oeil[2])+.15;if(o.oeil[1]<y)o.oeil[1]=y}return o}
 // ---- Les bruits ------------------------------------------------------------------------------------------------
 // Forgés au menu et entre les manches, un petit geste à la fois ; chez Aubin, derrière le voile. Vrai tant qu'il en reste à forger.
 // Une entrée qui a aussi de quoi peindre donne son geste à P.appret[cle] : un petit pas, vrai s'il en reste.
 P.loger=(cle=A.de(a))=>!!P.sons[cle]?.some(q=>grenier.garnir?.(q))||!!P.appret[cle]?.(a)
 coulisses.file.push(()=>{if(typeof aisance!=='object'||!aisance.loge)return;const l0=aisance.loge;aisance.loge=()=>l0()||!!figurines.pret&&!roam.active&&P.loger()})
 listeners.push(name=>{if(name==='round'&&coulisses.pret)etaler((function*(){while(P.loger())yield})(),'plateau')})
 // Un bruit forgé, par la table de son de l'entrée : le silence d'avant le coup le retire avec le reste.
 P.bruit=(S,nom,o={})=>R9.bruit(nom,S.son9?{...o,vers:S.son9.g}:o)
 // ---- Le ruban d'une lame -----------------------------------------------------------------------------------------
 // Ce que le fer laisse derrière lui, de la garde à la pointe : une nappe de lumière qui s'éteint par la queue, aux bords fondus. Un seul dessin, et seulement pendant le coup.
 const RUBAN=48,FIN=3,RANGS=[[0,0],[.55,.30],[.96,1],[1.05,0]],ruban=P.ruban={m:null,L:[],vie:.30,force:1,teinte:new T.Color(1,.96,.86)},r1=V(),r2=V()
 coulisses.file.push(()=>{
  const g=new T.BufferGeometry(),I=[],n=RANGS.length;for(const k of ['position','color'])g.setAttribute(k,new T.BufferAttribute(new Float32Array(RUBAN*n*3),3).setUsage(T.DynamicDrawUsage));for(let i=0;i<RUBAN-1;i++)for(let k=0;k<n-1;k++){const q=i*n+k;I.push(q,q+n,q+1,q+1,q+n,q+n+1)}g.setIndex(I)
  const m=ruban.m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;world.add(m)})
 ruban.vide=()=>{ruban.L.length=0;if(ruban.m)ruban.m.visible=false}
 // Entre deux images, le fer a tourné : une courbe par quatre repères, pas une corde.
 const courbe=(v,q,i,u,c)=>{const p0=q[max(0,i-1)][c],p1=q[i][c],p2=q[min(q.length-1,i+1)][c],p3=q[min(q.length-1,i+2)][c],f=(a9,b9,d9,e9)=>.5*(2*b9+(d9-a9)*u+(2*a9-5*b9+4*d9-e9)*u*u+(3*b9-a9-3*d9+e9)*u*u*u);return v.set(f(p0.x,p1.x,p2.x,p3.x),f(p0.y,p1.y,p2.y,p3.y),f(p0.z,p1.z,p2.z,p3.z))}
 // x : l'heure ; A9, B9 : le bas et le haut du fer, ou rien quand le coup est passé.
 ruban.suivre=(x,A9,B9)=>{
  const q=ruban.L,m=ruban.m;if(!m)return;if(A9&&(!q.length||x>q[0].x+.004))q.unshift({x,a:A9.clone(),b:B9.clone()});while(q.length&&(q.length*FIN>RUBAN||x-q.at(-1).x>ruban.vie))q.pop();m.visible=q.length>1;if(!m.visible)return
  const P9=m.geometry.attributes.position.array,K9=m.geometry.attributes.color.array,c=ruban.teinte;let n=0,rangs=0;for(let i=0;i<q.length;i++)for(let s=0;s<(i<q.length-1?FIN:1);s++,rangs++){const w=s/FIN,o=courbe(r1,q,i,w,'a'),h=courbe(r2,q,i,w,'b'),x9=mix(q[i].x,q[min(q.length-1,i+1)].x,w),u=clamp(1-(x-x9)/ruban.vie),f=u*u*ruban.force*(i+s?1:.4)
   for(const [k,v] of RANGS){P9[n]=mix(o.x,h.x,k);P9[n+1]=mix(o.y,h.y,k);P9[n+2]=mix(o.z,h.z,k);K9[n]=c.r*f*v;K9[n+1]=c.g*f*v;K9[n+2]=c.b*f*v;n+=3}}
  m.geometry.setDrawRange(0,(rangs-1)*(RANGS.length-1)*6);m.geometry.attributes.position.needsUpdate=m.geometry.attributes.color.needsUpdate=true}
 // ---- Une entrée prend sa place ------------------------------------------------------------------------------------
 P.jouer=(cle,grande,note)=>{const courte={...L[cle]};P.cles.add(cle);Object.assign(L[cle],{film:null,debut:null,pas:null,vue:null,fin:null},grande,{tout19:true,note:note||L[cle].note,court:courte});return courte}
 // Ce que toute entrée d'ici emprunte, et rend à la fin.
 P.ouvrir=(p,S)=>{while(veiled&&P.loger(S.cle));S.son9=A.outils.canal()}
 P.fermer=(p,S)=>{S.son9?.taire(.4);R9.eteint(p,S);if(R9.rayons)R9.rayons.visible=false;ruban.vide();p.root.visible=true;p.oeil11=undefined;if(p.eyes)p.eyes.visible=true;if(p.cape)parade.souffler(p,0);A.nuit=0;tribunes.chut=0;for(const k in p.weapons)p.weapons[k].position.z=0}
 // Tout ce qu'elles posent dans la scène (pour les essais).
 P.objets=()=>[typeof petales19==='object'&&petales19.objets,typeof banniere19==='object'&&banniere19.objets,typeof adeux19==='object'&&adeux19.objets].filter(Boolean).flatMap(o=>Object.values(o).filter(m=>m?.isObject3D&&m.parent===world))
 P.pret=true
}
//@@ petales.js
'use strict'
// La pluie de pétales. « Pluie de pétales », refaite de zéro pour qui l'a payée. Un seul pétale descend dans l'arène vide et se pose au bout de l'arme. L'œil recule : il est là, tête basse.
// Le vent se lève et en amène mille, au ras du sable ; ils tournent autour de lui et montent. Tout se tait, tout se suspend. Le fer passe : le pétale s'ouvre en deux, et derrière, il ouvre les yeux. Alors tout éclate, et retombe en pluie.
//   La nuée : mille pétales dans un seul dessin. Leur vol est une formule de l'heure, calculée par la carte graphique : au ras du sable, en ronde, en l'air, puis posés. Rien à tenir d'une image à l'autre.
//   Les vedettes : le premier pétale, ses deux moitiés, le dernier. Même matière, une forme plus fine, menée à la main.
const petales19={}
if(plateau19.pret){
 const P19=petales19,S19=plateau19,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,etape,alea,boum,clameur,poussiere,onde,grains}=A.outils,doux=R9.doux
 // ---- Les instants ---------------------------------------------------------------------------------------------------
 //   pose : le premier pétale touche le fer ; large : l'œil recule et le découvre, lui ; vent : il se lève [de, à], et les amène ; monte : le premier quitte le fer et vient se suspendre devant la visière ;
 //   tait : tout se suspend ; lame : le bras part ; coupe : le fer passe ; eclate ; droit : il se relève [de, à] ; dernier : un pétale revient au bout de l'arme, comme au premier instant.
 const Q=P19.Q={T:6.8,pose:1.14,large:1.36,vent:[1.42,2.0],monte:[2.26,3.22],tait:[3.26,3.46],lame:3.60,coupe:3.84,eclate:4.44,droit:[4.92,5.44],dernier:5.98}
 // L'heure de la ronde, qui se retient juste avant le coup ; puis celle de l'éclatement : un coup de fouet, un long souffle, et la pluie.
 const RONDE=R9.ralenti([[0,0],[Q.vent[0],0],[Q.vent[0]+.30,1.5],[Q.tait[0],1.5],[Q.tait[1],.05],[9,.05]],9),ENVOL=R9.ralenti([[0,1.8],[.10,1.5],[.27,.16],[.60,.20],[1.02,1.14],[6,1.14]],6)
 // ---- La forme ---------------------------------------------------------------------------------------------------------
 // À plat : x en travers, z en long (le pied à -0,5, la pointe à 0,5), y vers le ciel. Une petite coupe dont le bout se retourne. Le contour exact est découpé par la matière : seize facettes suffisent.
 const large=v=>{v=clamp(v);return v<.64?.05*sqrt(min(1,v/.05))+.38*Math.pow(sin(PI/2*v/.64),1.35):.43*Math.pow(max(0,1-((v-.64)/.36)**2),.46)}
 const forme=(nx,ny)=>{
  const M=[],O=[],I=[];for(let j=0;j<=ny;j++){const v=j/ny,l=max(large(v),large(clamp(v-.5/ny)),large(clamp(v+.5/ny)))*1.03+.012,bout=ease((v-.62)/.38);for(let i=0;i<=nx;i++){const u=i/nx*2-1,x=u*l,e=min(1.2,(x/.43)**2);M.push(x,.15*e*ease(v/.5)+.34*(v-.46)**2-.17*bout*bout*(.45+.55*e),v-.5);O.push(x,v);if(i<nx&&j<ny){const a=j*(nx+1)+i;I.push(a,a+nx+1,a+1,a+1,a+nx+1,a+nx+2)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(M,3));g.setAttribute('ou',new T.Float32BufferAttribute(O,2));g.setIndex(I);g.computeVertexNormals();return g}
 // ---- Le vol, pour la carte graphique ------------------------------------------------------------------------------------
 // nee : d'où il vient (distance, direction), hauteur dans la ronde ; pour la pluie, d'où elle part ; hasard. jet : élan vers le dehors, vers le haut, de côté ; genre (0 la ronde, 1 la pluie). robe : couleur, longueur.
 const u19=P19.u={uLieu:{value:V()},uRonde:{value:0},uEclat:{value:0},uLueur:{value:0},uPerce:{value:.6},uQui:{value:[0,1,2,3].map(()=>new T.Vector4())},uHaut:{value:2.4},uCap:{value:0},uBas:{value:0},uCoeur:{value:new T.Vector4()},uTete:{value:new T.Vector4()}}
 const VOL=`attribute vec2 ou;attribute vec4 nee,jet,robe;uniform vec3 uLieu;uniform float uRonde,uEclat,uHaut,uCap,uBas;uniform vec4 uQui[4],uTete;varying vec2 vOu;varying vec4 vRobe;
  mat3 tourne19(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}
  // La ronde : ils arrivent de loin, au ras du sable, par bonds, de derrière l'œil et le long du mur ; ils tournent autour de lui, puis montent. Avant leur heure, personne.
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
 // ---- La matière ------------------------------------------------------------------------------------------------------------
 // Le pied pâle, le cœur plus profond, le bord clair ; des nervures en éventail ; et la lumière passe au travers : à contre-jour il s'allume.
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
 // ---- Les objets, un par petit pas de coulisse --------------------------------------------------------------------------------
 const N=1060,TOUR=720;let O19=null
 {const f={};coulisses.file.push(()=>{f.fin=forme(2,4);f.gros=forme(12,14);f.ombre=forme(1,2)})
  coulisses.file.push(()=>{
   const r=dice(1907),nee=new Float32Array(N*4),jet=new Float32Array(N*4),robe=new Float32Array(N*4)
   for(let i=0;i<N;i++){const tour=i<TOUR,g=r(),k=i*4;nee.set(tour?[r(8.6,12.5),(i%5<3?-.72:1.10)+r(-.42,.42),r()**1.05,g]:[r(.05,.5),r(tau),r(.9,2.3),g],k);jet.set(tour?[r(1.2,6.6),r(-.6,3.4)+(i%7?0:2.2),r(.5,1.9),0]:[7.2*sqrt(r()),r(4.6,11.5),r(-.6,.6),1],k);robe[k+3]=r(.105,.190)}
   const inst=(g0,n)=>{const g=new T.InstancedBufferGeometry();for(const k in g0.attributes)g.setAttribute(k,g0.attributes[k]);g.setIndex(g0.index);for(const [k,x] of [['nee',nee],['jet',jet]])g.setAttribute(k,new T.InstancedBufferAttribute(x,4));g.instanceCount=n;return g},teinte=new T.InstancedBufferAttribute(robe,4)
   const g=inst(f.fin,N);g.setAttribute('robe',teinte);const nuee=new T.Mesh(g,matiere(false));nuee.castShadow=false;nuee.receiveShadow=false
   // L'ombre de la nuée : deux carreaux par pétale, et seulement pour le soleil.
   const go=inst(f.ombre,0);go.setAttribute('robe',teinte);const ombre=new T.Mesh(go,nuee.material),d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,side:T.DoubleSide});d.defines={OMBRE19:1};d.customProgramCacheKey=()=>'petale19-ombre'
   d.onBeforeCompile=s=>{Object.assign(s.uniforms,u19);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VOL).replace('#include <begin_vertex>','vec3 lieu19;mat3 sens19;float long19;voler19(lieu19,sens19,long19);vec3 transformed=sens19*(position*long19*.9)+lieu19;')};ombre.customDepthMaterial=d;ombre.castShadow=true
   Object.defineProperty(ombre,'frustumCulled',{get:()=>false,set(){}});ombre.onBeforeShadow=()=>go.instanceCount=N;ombre.onAfterShadow=()=>go.instanceCount=0
   // Les vedettes : trois au plus. coupe : quelle moitié (0 : entier), le sens du trait, ce que sa tranche luit.
   const gv=f.gros;gv.setAttribute('coupe',new T.InstancedBufferAttribute(new Float32Array(12),4));gv.setAttribute('robe',new T.InstancedBufferAttribute(new Float32Array(12),4));for(const k of ['coupe','robe'])gv.attributes[k].setUsage(T.DynamicDrawUsage)
   const vedettes=new T.InstancedMesh(gv,matiere(true),3);vedettes.instanceMatrix.setUsage(T.DynamicDrawUsage);vedettes.count=0;vedettes.castShadow=true
   for(const m of [nuee,ombre,vedettes]){m.frustumCulled=false;m.visible=false;world.add(m)}O19=P19.objets={nuee,ombre,vedettes,robe,teinte,N}})}
 // Les couleurs de sa cape, telles que les porterait une fleur : jamais noires, du plus profond au plus clair.
 const habiller=p=>{
  const l=wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,hem:gold},c=h=>new T.Color(h),blanc=c(0xfffaf2),vif=h=>{const q=c(h),n=max(q.r,q.g,q.b);return n<.42?q.multiplyScalar(.42/max(.012,n)).lerp(blanc,.05):q},doser=q=>{const n=max(q.r,q.g,q.b);return n>.50?q.multiplyScalar(.50/n):q},m=doser(vif(l.main)),s=doser(vif(l.second??l.main))
  const clair=k=>m.clone().lerp(blanc,k).multiplyScalar(1-.16*k),K=[[.44,m],[.72,clair(.16)],[.88,clair(.34)],[.97,l.second!==undefined?s:clair(.52)],[1,clair(.72)]],r=dice(77);for(let i=0;i<N;i++){const u=r(),q=K.find(k=>u<=k[0])[1];O19.robe[i*4]=q.r;O19.robe[i*4+1]=q.g;O19.robe[i*4+2]=q.b}O19.teinte.needsUpdate=true
  // Une fleur claire a le cœur teinté : la plus vive des deux autres couleurs de la cape.
  {const force=h=>{const q=c(h),n=max(q.r,q.g,q.b),b9=min(q.r,q.g,q.b);return n<.03?0:(n-b9)/n*(1-.6*n)},k=[l.hem,l.second].filter(h=>h!==undefined).sort((x,y)=>force(y)-force(x))[0],q=c(l.main),pale=clamp((min(q.r,q.g,q.b)-.18)/.25),v=c(k??l.main).lerp(blanc,.10);u19.uCoeur.value.set(v.r,v.g,v.b,.70*pale)}
  P19.vif=m.clone().lerp(blanc,.07);P19.pale=m.clone().lerp(blanc,.45)}
 // ---- Les bruits ------------------------------------------------------------------------------------------------------------------
 {const {mouler,mode,souffle,al}=grenier
  // Le vent dans mille pétales : un froissement soyeux, sans grave. Le fer qui les traverse : un souffle net, puis une note claire. Un pétale qui touche l'acier : presque rien.
  mouler('ronde19',1.5,.05,2,x=>{souffle(x,0,{a:.5,d:.34,lo:500,hi:2600,k:1.1,rude:7});for(let i=0;i<70;i++){const q=al(.05,1.25);souffle(x,q,{a:al(.004,.012),d:al(.010,.026),lo:al(900,1700),hi:al(2600,5200),k:al(.2,1)*sin(PI*min(1,.1+q*.7))})}})
  mouler('taille19',.9,.085,2,x=>{souffle(x,0,{a:.018,d:.035,lo:900,hi:7000,k:2.2});for(const [f,k] of [[2093,1],[3140,.6],[4186,.42],[5274,.25]])mode(x,.022,f*al(.997,1.003),.16,k*.5)})
  mouler('gerbe19',1.4,.09,2,x=>{souffle(x,0,{a:.006,d:.11,lo:140,hi:3600,k:2.2});for(let i=0;i<120;i++){const q=1.15*al(0,1)**1.6;souffle(x,q,{a:al(.003,.01),d:al(.010,.030),lo:al(700,1500),hi:al(2600,5600),k:al(.3,1.1)*(1-q*.6)})}})
  S19.sons.petales=['ronde19','taille19','gerbe19']}
 const goutte=(f,v=.05,l=1.4)=>{tone(f,f*.999,l,'sine',v);tone(f*2.01,f*2,l*.55,'sine',v*.34);tone(f*3.02,f*3,l*.3,'sine',v*.14)}
 // ---- Le geste --------------------------------------------------------------------------------------------------------------------------
 // Immobile, tête basse, l'arme en biais vers le sol. Dans la ronde, il la lève au-dessus de lui, sans hâte. Un seul trait, de haut en bas, qui passe devant ses yeux. Il reste au bout du geste, bas sur ses jambes ;
 // puis il se redresse et lève son arme : le dernier pétale vient s'y poser, à la pointe, comme le premier.
 const GESTE={noms:['rx','ry','tx','ty','bas','py'],
  b:[[0,.60,.12,-.34],[2.30,.60,.12,-.34],[2.80,.70,.50,-.30],[3.20,.60,1.00,-.10],[3.60,.60,1.02,-.06],[3.72,.64,.90,-.36],[3.84,.62,.60,-.54],[4.00,.44,.30,-.58],[4.18,.14,.04,-.54],[4.44,-.10,-.02,-.46],[4.92,-.12,-.02,-.44],[5.18,.38,.22,-.54],[5.44,.66,.36,-.40],[5.98,.66,.36,-.40],[6.07,.66,.342,-.40],[6.5,.66,.36,-.40],[6.8,.66,.36,-.40]],
  a:[[0,-.58,.02,-.18],[2.30,-.58,.02,-.18],[3.20,-.62,.16,-.36],[3.60,-.62,.18,-.38],[3.84,-.72,.10,-.14],[4.44,-.84,.10,.16],[4.92,-.84,.10,.16],[5.44,-.64,.20,-.36],[6.8,-.64,.20,-.36]],
  l:[[0,-1.12,-.30],[2.30,-1.12,-.30],[2.80,-.80,.62],[3.20,.10,1.40],[3.60,.20,1.45],[3.84,.70,.10],[4.18,1.0,-.70],[4.44,1.42,-.40],[4.92,1.42,-.40],[5.18,.12,.24],[5.44,-1.0,1.20],[5.98,-1.0,1.20],[6.07,-1.0,1.17],[6.5,-1.0,1.20],[6.8,-1.0,1.20]],
  c:[[0,-.16,-.04,-.56,.04,.05,0],[2.30,-.16,-.04,-.56,.04,.05,0],[3.20,-.02,-.30,-.30,.26,.10,.01],[3.60,-.01,-.34,-.28,.30,.12,.01],[3.84,-.10,.06,-.16,-.04,.14,0],[4.18,-.20,.26,-.02,-.20,.18,-.01],[4.44,-.24,.30,.10,-.58,.27,-.02],[4.92,-.23,.28,.10,-.56,.26,-.02],[5.44,.04,-.05,.02,.04,.02,.02],[6.8,.03,-.05,.04,.04,.02,.02]],
  s:[[0,-.06,-.04,.08,.06],[2.75,-.12,-.18,.14,.22],[4.38,-.16,.24,.20,-.34],[5.10,-.10,-.04,.12,.04]]}
 const PRISE={spear:1.12},vX=V(),vY=V(),vZ=V(),qA=new T.Quaternion(),qB=new T.Quaternion(),eA=new T.Euler(),mA=new T.Matrix4(),un=V(1,1,1)
 // Un point de l'arme, s de 0 (la garde) à 1 (la pointe), la main où qu'elle soit sur la hampe.
 const fer=(p,S,s,v=V())=>p.sword.localToWorld(v.set(0,0,(S.prise||0)-(allonge9[p.weapon]||.5)*mix(.18,1,s)))
 // Où un pétale peut se poser au bout de l'arme : son point le plus haut, près de la pointe, dans le repère de la forme.
 const perchoir=(p,S)=>{
  if(!p.armed||!p.sword.visible)return p.hands[1].hand.localToWorld(V(0,.17,-.03));const m=p.weapons[p.weapon].children[0],g=m.geometry,L9=allonge9[p.weapon];m.updateWorldMatrix(true,false)
  if(S.perche?.g!==g||S.perche.quand!==S.scene){const Z=g.attributes.position;let y=-9,k=0;for(let i=0;i<Z.count;i++){if(Z.getZ(i)>-L9+.17||Z.getZ(i)<-L9+.03)continue;vX.fromBufferAttribute(Z,i).applyMatrix4(m.matrixWorld);if(vX.y>y){y=vX.y;k=i}}S.perche={g,quand:S.scene,v:V().fromBufferAttribute(Z,k)}}
  return S.perche.v.clone().applyMatrix4(m.matrixWorld)}
 Object.assign(P19,{fer,perchoir,habiller});const DEVANT=P19.DEVANT=[.0,1.12,1.49] // où le pétale vient se suspendre, juste devant ses yeux : à sa droite, devant lui, au-dessus du sable
 // Une vedette de plus : où, comment tournée, sa taille, quelle moitié, ce qui luit.
 const LONG=.235,montrer=(S,p9,q9,taille,moitie=0,fil=0,c=P19.vif)=>{const m=O19.vedettes,n=m.count++,g=m.geometry.attributes;m.setMatrixAt(n,mA.compose(p9,q9,vZ.setScalar(taille)));g.coupe.array.set([moitie,S.trait[0],S.trait[1],fil],n*4);g.robe.array.set([c.r,c.g,c.b,.4],n*4)}
 const vedettes=(p,S,X)=>{
  const m=O19.vedettes;m.count=0;const T9=X<Q.monte[0]||X>Q.dernier-1.3?perchoir(p,S):null
  if(X<Q.monte[0]){ // il descend en se balançant, touche le fer, bascule deux ou trois fois, et ne bouge plus
   const u=clamp(X/Q.pose),r=1-u,ph=X*4.3+.6,x=X-Q.pose,pend=x>0?Math.exp(-x*4.2)*cos(x*15):0,frisson=etape(Q.vent[0]-.1,Q.vent[0]+.4,X);S.ou=vY.copy(T9);const [dx,,dz]=R9.la(S,.30*cos(ph)*r**.8,.24*sin(ph*.8)*r**.8)
   vY.x+=dx-S.x;vY.z+=dz-S.z;vY.y+=.020+1.02*r**1.25-.05*sin(ph*2)*r;eA.set(.95*sin(ph)*min(1,r*2.4)+.42*pend+.10+.16*frisson*sin(X*31),S.h+1.9+X*.9*r,.70*cos(ph*.9)*min(1,r*2.4)+.20*pend+.10*frisson*sin(X*37),'YXZ');montrer(S,S.p19=vY.clone(),S.q19=qA.setFromEuler(eA).clone(),LONG)}
  else if(X<Q.eclate){
   // Le vent le prend ; il vient se suspendre devant la visière, la pointe en haut, face à l'œil.
   const u=ease((X-Q.monte[0])/(Q.monte[1]-Q.monte[0])),H=V(...R9.la(S,...DEVANT)),cap=S.h+PI+(S.phi19||0),x=X-Q.coupe;eA.set(PI/2-.10+.05*sin(X*1.7),cap,.16+.05*sin(X*2.1),'YXZ');qB.setFromEuler(eA)
   vY.copy(S.p19).lerp(H,u);vY.y+=.34*sin(PI*u)*(1-u)+.012*sin(X*2.3);const w=(1-u)*u*4;eA.set(3.1*w,2.4*w,1.2*w);qA.copy(S.q19).slerp(qB,u).multiply(new T.Quaternion().setFromEuler(eA))
   if(x<0)montrer(S,vY,qA,LONG*mix(1,1.12,u))
   else{ // le fer est passé : deux moitiés qui s'écartent, d'abord vite, puis presque plus
    const e=.115*(1-Math.exp(-x*8))+.13*x,l=.055*(1-Math.exp(-x*7)),[rx,,rz]=R9.la(S,-1,0);for(const f of [1,-1]){const o=vY.clone();o.y+=f*(f>0?e*1.02:e*.92)-.05*x*x;o.x+=(rx-S.x)*l*(f>0?1.25:.65);o.z+=(rz-S.z)*l*(f>0?1.25:.65);{const k=f*.045*(1-Math.exp(-x*16)),[fx,,fz]=R9.la(S,0,1);o.x+=(fx-S.x)*k;o.z+=(fz-S.z)*k}eA.set(-f*.95*(1-Math.exp(-max(0,x-.03)*3.4)),f*.35*(1-Math.exp(-x*3)),f*.30*(1-Math.exp(-x*4)));montrer(S,o,qA.clone().multiply(qB.setFromEuler(eA)),LONG*1.12,f,1.6*Math.exp(-x*4.5))}}}
  if(X>Q.dernier-1.3){ // le dernier de tous revient au bout de l'arme
   const x=X-Q.dernier,u=clamp(1+x/1.3),r=1-u,ph=X*3.7+1.2,pend=x>0?Math.exp(-x*4.2)*cos(x*14):0,[dx,,dz]=R9.la(S,.34*cos(ph)*r**.8,.26*sin(ph)*r**.8);vY.copy(T9);vY.x+=dx-S.x;vY.z+=dz-S.z;vY.y+=.020+1.25*r**1.15-.05*sin(ph*2)*r
   eA.set(.9*sin(ph)*min(1,r*2.4)+.38*pend+.10,S.h+1.2+X*.7*r,.65*cos(ph*.9)*min(1,r*2.4)+.18*pend,'YXZ');montrer(S,vY,qA.setFromEuler(eA),LONG*1.42,0,0,P19.pale)}
  m.visible=m.count>0;m.instanceMatrix.needsUpdate=m.geometry.attributes.coupe.needsUpdate=m.geometry.attributes.robe.needsUpdate=true}
 // La pluie seule, sans le vent ni la coupe : ce que la foule jette à qui l'a émue (adeux.js). x : depuis combien de secondes elle tombe ; sans x, tout se rendort.
 P19.pluie=(p,S,x)=>{
  const vu=x!==undefined;for(const m of [O19.nuee,O19.ombre])m.visible=vu;if(!vu)return;if(S.pluie9!==1){S.pluie9=1;habiller(p);u19.uLieu.value.set(S.x,S.sol,S.z);u19.uRonde.value=1.5;u19.uLueur.value=.05;u19.uPerce.value=.70;for(const v of u19.uQui.value)v.set(S.x,S.sol-9,S.z,0)}
  const E9=u19.uQui.value;u19.uEclat.value=max(.001,x);E9[0].set(p.x,0,p.z,.56);u19.uHaut.value=S.sol+2.15;u19.uBas.value=1.5;if(p.shield.visible){p.shield.getWorldPosition(vX);E9[1].set(vX.x,vX.y,vX.z,.34)}p.head.getWorldPosition(vX);u19.uTete.value.set(vX.x,vX.y+.04,vX.z,1.7)}
 // ---- L'entrée --------------------------------------------------------------------------------------------------------------------------------
 const film19=film([0,{a:GESTE.a[0].slice(1),b:GESTE.b[0].slice(1),l:GESTE.l[0].slice(1),c:{rx:-.12,tx:-.40,bas:.05}}],[Q.T,{}])
 S19.jouer('petales',{T:Q.T,bref:.3,dit:Q.eclate+.34,film:film19,Q,
  debut(p,S){
   S19.ouvrir(p,S);habiller(p);S.trait=[sin(.62),cos(.62)];S.scene=0;S.p19=V(S.x,S.sol+.4,S.z);S.q19=new T.Quaternion();S.prise0=PRISE[p.weapon]||0;const e=a===p&&typeof escorte==='object'&&escorte.avec?pals.get(a):null;S.bete=e
   u19.uLieu.value.set(S.x,S.sol,S.z);u19.uRonde.value=u19.uEclat.value=0;for(const v of u19.uQui.value)v.set(S.x,S.sol-9,S.z,0);for(const m of [O19.nuee,O19.ombre])m.visible=true},
  pas(p,S,X,d){
   const m=p.mise9,u=X-Q.eclate,bruit=(k,o)=>S19.bruit(S,k,o);S.scene=X<Q.monte[0]?0:1;tenir(p,GESTE,X)
   // Une hampe se prend plus haut : la pointe reste devant lui.
   S.prise=S.prise0*etape(2.35,3.05,X)*(1-.30*etape(4.98,5.40,X));const w=p.weapons?.[p.weapon];if(w)w.position.z=S.prise
   // Le trait : il tombe d'en haut, dans un plan qui passe exactement par le pétale, quelle que soit l'arme. Le temps se retient quand le fer le traverse.
   if(X>Q.lame&&X<Q.eclate+.10&&p.point&&p.armed){const H=vX.set(...R9.la(S,...DEVANT)).sub(p.hands[1].hand.getWorldPosition(vY)),cap=angleDiff(atan2(-H.x,-H.z),p.h),el=Math.asin(clamp(H.y/H.length(),-1,1)),[de]=piste([[Q.lame,1.36],[Q.lame+.12,.92],[Q.coupe-.04,.17],[Q.coupe,.03],[Q.coupe+.07,-.10],[Q.coupe+.17,-.36],[Q.coupe+.30,-.95],[Q.eclate,-1.0]],X),k=etape(Q.lame,Q.lame+.10,X)*(1-etape(Q.coupe+.20,Q.eclate-.04,X));p.point=[mix(p.point[0],cap,k),mix(p.point[1],el+de,k)]}
   if(m&&X>Q.droit[1]){m.b[1]+=.005*sin(X*2.6);m.py+=.004*sin(X*2.6)}
   // Le temps : tout se suspend au trait, et repart avec l'éclatement.
   S.lent=X<Q.tait[0]?1:X<Q.eclate?mix(1,.16,etape(...Q.tait,X)):mix(mix(1,.30,etape(.10,.24,u)),1,etape(.62,1.05,u))
   if(p.cape){const v=etape(...Q.vent,X)*(1-etape(...Q.tait,X));parade.souffler(p,u<0?.05+.46*v:1.0*Math.exp(-u*1.7)+.34,u<0?1:-1);p.cime9=[u<0?.22*v*(1+.3*sin(X*9)):.48*Math.exp(-u*2.4)*cos(u*8),(u<0?.12*v:.10*Math.exp(-u))*sin(X*5)]}
   // Ses yeux ne s'ouvrent qu'entre les deux moitiés.
   const y=X-Q.coupe-.05;if(p.eyes)p.eyes.visible=y>0;if(p.lids)p.oeil11=y<=0?0:y<.12?2.0*ease(y/.12):1+1.0*Math.exp(-(y-.12)*3.2)
   tribunes.chut=X<Q.eclate?max(.85-.25*etape(Q.large-.2,Q.large+.4,X),etape(Q.tait[0]-.35,Q.tait[0],X)):0;clameur(X<Q.eclate?.10:1.5)
   u19.uRonde.value=RONDE(X);u19.uEclat.value=u>0?ENVOL(u):0
   // Une poussière d'or dans l'air, de la première image à la dernière.
   if(grains.m&&!doux){S.po=(S.po||0)+d*20*S.lent;while(S.po>1){S.po--;const h=alea(tau),r=alea(.5,2.6);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.05,2.6),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.18),alea(-.1,.1),alea(.010,.022),alea(1.8,3),0xffe2ae)}}
   if(X<.04&&grains.m&&!doux&&!S.fait.or){S.fait.or=1;for(let i=0;i<34;i++){const h=alea(tau),r=alea(.4,2.4);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.1,1.8),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.14),alea(-.1,.1),alea(.010,.022),alea(2,3.4),0xffe2ae,{dans:-alea(.3,1.5)})}}
   // ---- Ce qu'on entend ----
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
    // Il tombe, on tombe avec lui ; l'œil s'arrête au bout du fer.
    [Q.large,(u,X,p,S)=>{const [s,f,y]=pointe(S),k=ease(u);return {de:[s-mix(1.02,.80,k),f+mix(.84,.74,k),mix(y,y+.02,k)+mix(.10,.16,k)],a:[s+.02,f,y+mix(.02,.05,k)],large:.25,f:mix(31,28,k)}}],
    // Lui, tête basse, seul au milieu de l'arène ; puis le vent. Un seul mouvement, lent, du ras du sable jusqu'à la visière éteinte, à travers la ronde.
    [Q.coupe-.16,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[Q.large,1.20,5.85,.24,-.05,0,1.14,38],[2.20,.86,5.25,.32,-.04,0,1.16,38],[2.88,.48,4.50,.62,-.02,.04,1.30,38],[3.44,-.03,2.36,1.49,0,.26,1.50,33],[Q.coupe-.16,-.02,2.28,1.53,0,.30,1.505,33]],X);return {de:[s,f,y],a:[as,af,ay],large:.32,f:o}}],
    // Le pétale, le fer, ses yeux.
    [E,u=>({de:[mix(-.02,-.05,u),mix(2.24,2.04,ease(u)),mix(1.53,1.50,u)],a:[0,.30,mix(1.50,1.475,u)],large:.32,f:33})],
    // Tout éclate ; l'œil recule d'un bond, regarde la pluie, puis revient se poser avec elle.
    [Q.T,(u,X)=>{const x=X-E;return {phi:mix(-.52,-.20,etape(.1,1.7,x)),D:mix(3.1,5.5,ease(x/.19))-mix(0,.75,etape(.45,1.8,x)),y:mix(.34,.74,etape(.3,1.6,x)),vise:mix(1.55,1.34,etape(.4,1.5,x)),f:mix(48,40,etape(.4,1.7,x))}}])
   return (p,S,X,U)=>{
    if(X<Q.large)vedettes(p,S,X) // l'œil suit le pétale : il faut savoir où il est
    const o=S19.hausser(v(p,S,X,U)),q=R9.cadrer(S,o),x=X-E;S.phi19=X>2.5?clamp(atan2(q.p[0]-S.x,q.p[2]-S.z)-S.h-PI,-9,9):0;S.phi19=angleDiff(S.phi19,0)*.6;camera.position.set(...q.p);vedettes(p,S,X)
    // Ce qu'ils contournent : lui, son écu, sa bête.
    const E9=u19.uQui.value;E9[0].set(p.x,0,p.z,X<Q.eclate?.30:.58);u19.uHaut.value=S.sol+2.15;u19.uBas.value=X<Q.large||x>0?1.5:0;if(p.shield.visible){p.shield.getWorldPosition(vX);E9[1].set(vX.x,vX.y,vX.z,.34)}else E9[1].w=0;const b9=S.bete;if(b9?.g.visible)E9[2].set(b9.x,b9.y+.32,b9.z,.40);else E9[2].w=0;fer(p,S,1,vX);E9[3].set(vX.x,vX.y+.06,vX.z,.80*etape(Q.droit[1]-.3,Q.dernier-.3,X))
    p.head.getWorldPosition(vX);u19.uTete.value.set(vX.x,vX.y+.04,vX.z,x<0?.95*etape(2.3,3.1,X):mix(1.0,1.75,etape(.35,1.1,x)))
    // La lumière : l'or du soir, puis elle se retient ; ils gardent la leur. Le plein jour revient avec l'éclatement.
    const k=etape(Q.large-.1,Q.tait[0],X)*(x<0?1:0),y9=etape(Q.coupe,Q.coupe+.10,X),fend=x<0?etape(Q.coupe-.10,Q.coupe-.03,X)*(1-etape(Q.coupe+.06,Q.coupe+.26,X)):0;R9.lune(.80*k,x<0?mix(1,.24,k):mix(1.08,1,etape(.05,.9,x)));u19.uLueur.value=x<0?mix(.05,.24,k):mix(.26,.04,etape(0,.8,x));u19.uPerce.value=.70
    // Devant : rien qu'un reflet ; quand le fer passe, c'est lui qui s'allume. Derrière : un liseré chaud.
    if(x<0)R9.eclaire(p,S,0,0xffe6c4,.10*etape(2.4,3.3,X)+.16*y9+.55*fend,mix(.95,-.05,fend),mix(.95,1.62,fend),mix(1.15,1.74,fend),2.4);else R9.eclaire(p,S,0,0xffd9a0,1.1*Math.exp(-x*2.2),.5,1.5,1.9,5)
    R9.eclaire(p,S,1,0xffb978,x<0?8*k:3*Math.exp(-x*2),-1.1,-1.7,2.5,6.5)
    S.flou19=X<Q.large?1:x<0?mix(.40,1,etape(2.2,3.3,X)):mix(.26,.44,etape(.4,1.6,x));S.point19=X<Q.large?[S.p19.x,S.p19.y,S.p19.z]:null;S.rais19=X<Q.large?.8:x<0?.9:1;S.brume19=.14
    // Le ruban du fer.
    S19.ruban.force=.30;S19.ruban.vie=.20;S19.ruban.teinte.copy(P19.pale);if(p.armed&&X>Q.lame+.02&&X<E-.10)S19.ruban.suivre(X,X<Q.coupe+.24?fer(p,S,.55,vX):null,X<Q.coupe+.24?fer(p,S,1,vZ):null);else S19.ruban.vide()
    return o}
  })(),
  fin(p,S){S19.fermer(p,S);if(O19)for(const m of [O19.nuee,O19.ombre,O19.vedettes])m.visible=false;O19.vedettes.count=0}
 },'Un pétale se pose sur ton arme. Tu le tranches, et mille autres pleuvent.')
}
//@@ banniere.js
'use strict'
// Le porte-bannière. « Porte-bannière », refaite de zéro pour qui l'a payée. Un gant sur une hampe, une étoffe roulée sous ses cordons. Il la lève à bout de bras et la plante : le sol tremble.
// Les cordons sautent, l'étoffe se dévide autour du bois, lentement. Tout se tait. Le vent la prend, elle claque, et l'emblème emplit l'image. L'œil recule : il se tient dessous, la main sur la hampe,
// et dans les gradins des fanions à ses couleurs se lèvent de proche en proche. Alors il tire son arme.
//   L'étoffe : une seule nappe, dont la carte graphique calcule la place. Ce qui reste enroulé tourne autour du bois, le reste vole : une formule de l'heure, rien à tenir d'une image à l'autre.
//   La toile : peinte et brodée au menu, un petit geste à la fois (plateau19.loger), aux couleurs de sa cape. Une seconde toile dit où est le fil d'or, et son relief.
const banniere19={}
if(plateau19.pret){
 const B19=banniere19,S19=plateau19,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,etape,alea,boum,clameur,poussiere,onde,grains}=A.outils,doux=R9.doux
 // ---- Les instants ---------------------------------------------------------------------------------------------------
 //   main : la hampe et le gant ; leve : il la lève [de, à] ; terre : l'œil est au ras du sable ; plante : le fer s'y enfonce ; pres : l'œil est contre l'étoffe roulée ; delie : les cordons sautent ; devide : [de, à] ; tait ; claque : le vent la prend ;
 //   recule : l'œil s'en va [de, à] ; fanions : ils se lèvent [de, à] ; lache : la main quitte la hampe ; tire : l'arme paraît ; droit : il ne bouge plus.
 const Q=B19.Q={T:6.8,main:1.24,leve:[1.40,2.00],terre:2.30,plante:2.40,pres:2.76,delie:2.86,devide:[2.90,3.56],tait:3.46,claque:3.76,recule:[4.18,4.98],fanions:[4.40,5.16],lache:5.04,tire:5.27,droit:5.52}
 // ---- La hampe ---------------------------------------------------------------------------------------------------------
 // Hauteurs comptées depuis la pointe du bas. L'étoffe tient au bois de BAS à BAS + HAUT ; longue de LONG, queues comprises.
 const HAMPE=3.26,BAS=1.76,HAUT=1.26,LONG=2.0,QUEUE=.36,RAYON=.036,EPAIS=.012,GRIP=1.06,TENUE=1.28,FICHE=.17
 let O19=null
 const tailler=()=>{const M=new Mason(),bois=0x5e3a22,or=0xf0b848,cuir=0x4a2318
  M.lathe(0,0,0,[[0,0],[.010,.03],[.026,.13],[.037,.17],[.040,.19]],0x8f98a6,0,16);M.lathe(0,0,0,[[.046,.17],[.052,.19],[.046,.22],[.040,.235]],or,0,18)
  M.lathe(0,0,0,[[.034,.22],[.036,.8],[.034,1.7],[.031,HAMPE]],bois,3,16)
  // La poignée : un cuir lacé entre deux bagues.
  M.lathe(0,0,0,[[.0385,.92],[.0395,1.0],[.0395,1.40],[.0385,1.48]],cuir,0,18);{const P=[],n=96;for(let i=0;i<=n;i++){const h=i/n*tau*9;P.push([.0405*sin(h),.93+.54*i/n,.0405*cos(h)])}M.strand(P,P.map(()=>.0048),0x7a4028,0,5)}
  for(const [y,k] of [[.90,1],[1.50,1],[BAS-.05,1.15],[BAS+HAUT+.05,1.15]])M.lathe(0,y,0,[[.034,-.032],[.044*k,-.026],[.050*k,-.010],[.050*k,.010],[.044*k,.026],[.034,.032]],or,0,20)
  // Deux filets d'or courent le long du bois.
  for(const [y0,y1,t9] of [[.25,.86,3],[1.54,BAS-.10,1]]){const P=[],n=t9*18;for(let i=0;i<=n;i++){const h=i/n*tau*t9;P.push([.0355*sin(h),y0+(y1-y0)*i/n,.0355*cos(h)])}M.strand(P,P.map(()=>.0042),0xd99a34,0,5)}
  // Le fer de lance doré, sa bague, ses deux volutes.
  M.lathe(0,HAMPE,0,[[.030,-.04],[.050,-.02],[.058,.01],[.046,.04],[.026,.06]],or,0,20);M.ball(0,HAMPE+.095,0,.050,.044,.050,or,0,16);M.lathe(0,HAMPE+.12,0,[[.024,0],[.030,.015],[.022,.04]],or,0,16);M.at(0,HAMPE+.14,0,PI/4,()=>M.lathe(0,0,0,[[.012,0],[.034,.03],[.062,.12],[.046,.21],[0,.34]],0xffd27a,0,4))
  for(const f of [-1,1])M.strand([...Array(9)].map((_,i)=>{const a=i/8*4.3;return [f*(.030+.052*sin(a)*(1-i*.035)),HAMPE+.13+.050*(1-cos(a))*(1-i*.04),0]}),[...Array(9)].map((_,i)=>.013*(1-i*.07)),or,0,7)
  // Deux cordons à glands, du côté où l'étoffe ne vole pas : deux brins tordus, une tête nouée, une jupe de fils.
  for(const [x,z,l] of [[-.05,-.030,.62],[-.045,.034,.78]]){
   const y=BAS+HAUT+.12,n=Math.round(l*92),C=u=>[x-.10*sin(u*2.6),y-l*u,z*(1+.7*u)],[ex,ey,ez]=C(1);for(const f of [0,PI]){const P=[];for(let i=0;i<=n;i++){const [px,py,pz]=C(i/n),h=f+i/n*tau*l/.078;P.push([px+.0054*cos(h),py,pz+.0054*sin(h)])}M.strand(P,P.map(()=>.0060),0xe5ac3e,0,5)}
   M.lathe(ex,ey,ez,[[.007,.012],[.016,.004],[.0205,-.012],[.017,-.026],[.0115,-.032],[.0150,-.038]],0xf0b848,0,12);M.lathe(ex,ey,ez,[[.0118,-.033],[.018,-.070],[.0185,-.132]],0x8a5a1c,0,9);for(let i=0;i<11;i++){const h=i/11*tau,c=cos(h),q=sin(h),k=.004*sin(i*7.1);M.strand([[ex+.0125*c,ey-.034,ez+.0125*q],[ex+.0205*c,ey-.066,ez+.0205*q],[ex+.0225*c,ey-.138+k,ez+.0225*q]],[.0044,.0056,.0050],i%2?0xe5ac3e:0xd39a30,0,4)}}
  return M}
 // ---- L'étoffe, pour la carte graphique -------------------------------------------------------------------------------------
 // q : le long de l'étoffe (0 au bois, 1 au bout des queues), puis sa hauteur (0 en bas). uFil : ce qui reste enroulé, en mètres. uSens : où elle s'envole, vu de la hampe. uChute : de 0 (elle vole) à 1 (elle pend). uVent : l'ampleur des ondes ; uGonfle : le ventre.
 // uClaque : depuis combien de temps elle a claqué (négatif : pas encore). Les cordons (lien.w > 0) serrent le rouleau, puis tombent : uLacs.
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
 // La découpe : deux queues, une frange d'or au bout.
 const COUPE=`varying vec2 vOu;varying float vLien;float bord19=0.;
  float net19(){if(vLien>.5)return 1.;float fin=${LONG.toFixed(3)}-${QUEUE.toFixed(3)}*(1.-abs(2.*vOu.y-1.));bord19=(fin-vOu.x*${LONG.toFixed(3)})*.87;return bord19;}`
 // Une soie lourde : le tissage à la loupe, un reflet qui court sur la tranche des plis, le jour au travers ; le fil d'or en relief.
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
 // La nappe et ses deux cordons : un seul dessin. Chez un cordon, « position » porte sa normale (vers le dehors, le long du tour, vers le haut).
 const nappe=()=>{
  const NX=120,NY=20,P=[],K=[],I=[];for(let j=0;j<=NY;j++)for(let i=0;i<=NX;i++){P.push(i/NX,j/NY,0);K.push(0,0,0,0);if(i<NX&&j<NY){const q=j*(NX+1)+i;I.push(q,q+1,q+NX+1,q+1,q+NX+2,q+NX+1)}}
  // Un cordon. ou(u) : [angle autour du rouleau, écart, hauteur, grosseur] ; S9 : sa section, des points [rayon, angle, sens de la normale, ombre, dents] ; tours : combien de fois elle se tord en chemin.
  const RT=.112,CORDE=[],ROND=[],JUPE=[];for(let j=0;j<=12;j++){const h=j/12*tau,c=cos(h),q=sin(h),r=.50*abs(c)+sqrt(.3844-.25*q*q),n=atan2(r*q,abs(c)<.02?0:r*c-.50*Math.sign(c));CORDE.push([r,h,n,.47*(1-abs(c))**1.5]);ROND.push([1,h,h,0])}
  for(let i=0;i<11;i++)for(const [e,r,n,o] of [[-1,.82,-1.15,.45],[-.38,1,-.35,0],[.38,1,.35,0],[1,.82,1.15,.45]]){const h=(i+.5+e/2)/11*tau;JUPE.push([r,h,(i+.5)/11*tau+n,o,sin(i*7.1)])}
  const cordon=(n,S9,id,ou,R9,tours=0,dent=0)=>{const de=P.length/3,m=S9.length-1;for(let i=0;i<=n;i++){const u=i/n,[f,o,y,k=1]=ou(u),A=ou(min(1,u+.004)),B9=ou(max(0,u-.004)),dt=(A[0]-B9[0])*RT,dy=A[2]-B9[2],L=hypot(dt,dy)||1,tx=dt/L,ty=dy/L,tord=tours*u*tau,file=tours*tau*R9*k/(abs(L)/(min(1,u+.004)-max(0,u-.004)))
    for(let j=0;j<=m;j++){const [r,h,nn,ao,d=0]=S9[j],a9=h+tord,b9=nn+tord,c=R9*k*r*cos(a9),q=R9*k*r*sin(a9),av=S9[(j-1+m)%m],ap=S9[(j+1)%m],al=tours?clamp((ap[0]-av[0])/(2*tau/m)*file,-1.2,1.2)*cos(nn-h):0,l=1/hypot(1,al)
     P.push(cos(b9)*l,(tx*al-ty*sin(b9))*l,(ty*al+tx*sin(b9))*l);K.push(f-ty*q/RT,o+c,y+tx*q+dent*d*u*u,id+ao);if(i<n&&j<m){const q9=de+i*(m+1)+j;I.push(q9,q9+1,q9+m+1,q9+1,q9+m+2,q9+m+1)}}}}
  ;[.20,.79].forEach((v,c)=>{const y=v*HAUT,id=c+1
   // Deux tours qui ont un peu de jeu, un nœud qui les serre, deux bouts qui pendent.
   for(const e of [-1,1])cordon(62,CORDE,id,u=>[-PI/2+u*tau,.0135+.0026*sin(2*u*tau+c+e),y+e*.0142+.0075*sin(u*tau+.4+c*1.3)+.0022*sin(3*u*tau+e*1.1)],.0118,8)
   cordon(34,CORDE,id,u=>{const h=u*2.2*tau+.6;return [-PI/2+.30*(u-.5),.0120+.0225*cos(h),y+.0350*sin(h)]},.0098,5)
   for(const f of [-1,1]){const l=.165+.035*f,q=u=>[-PI/2+f*(.05+.27*(1-(1-u)**2.6)),.018+.012*sin(PI*u),y-.026-l*(.35*u+.65*u*u)],[ef,eo,ey]=q(1);cordon(16,CORDE,id,q,.0084,3)
    cordon(8,ROND,id,u=>[ef,eo,ey+.006-.040*u,[.7,1.25,1.72,1.95,1.95,1.72,1.35,1.12,1.25][Math.round(u*8)]],.0100);cordon(5,JUPE,id,u=>[ef,eo,ey-.032-.074*u,[1.18,1.62,1.92,2.08,2.14,2.12][Math.round(u*5)]],.0102,0,.007)}})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('lien',new T.Float32BufferAttribute(K,4));g.setIndex(I);return g}
 const NAPPE=120*20*6 // l'étoffe seule, sans ses cordons : ce que voit l'ombre, et ce qui reste quand ils sont tombés
 // ---- La toile -----------------------------------------------------------------------------------------------------------------
 // 640 points au mètre. On la peint telle qu'on la voit de face : le bois à droite, les queues à gauche. d(encre, relief, or) choisit la couleur sur l'une, le fil sur l'autre.
 const PM=640,W19=LONG*PM,H19=Math.round(HAUT*PM),capeDe=p=>(p===a?myLook():p.look)?.cape||(p===a?'azur':''),blasonDe=p=>(p===a?myLook():p.look)?.blason||'croix'
 function* peindre(C,F,k,camp,art){
  const w=wares.cape.items[k]||{main:camp,hem:gold},B=w.bord||bordures[k]||bordures.azur,G=galons[B.g]||galons.entrelacs,second=w.second??w.main,pale=luisance9(w.main)>.6,fil=B.fil??w.hem??gold,drapU=pale?fondre(w.main,0x9a8c80,.30):w.main,H=H19,W=W19,q=QUEUE*PM,xe=W*.545,ye=H/2
  const encres={fil,clair:fondre(fil,0xffffff,.55),ombre:fondre(B.fond??w.main,0x120a10,.68),fond:B.fond??fondre(w.main,pale?0x3a2a20:0x080a18,pale?.62:.5),joyau:second!==w.main?second:fondre(w.main,0xffffff,.3),bord:fondre(fil,0x5a3410,.12)},dor=new Set(['fil','clair','bord'])
  const deux=f=>{f(C,(e,h=.3)=>{C.fillStyle=C.strokeStyle=pleine(encres[e]??e)});F.save();F.scale(.5,.5);f(F,(e,h=.3)=>{F.fillStyle=F.strokeStyle=`rgb(${dor.has(e)?235:0},0,${Math.round(h*255)})`});F.restore()}
  const contour=g=>{g.beginPath();g.moveTo(W,0);g.lineTo(0,0);g.lineTo(q,ye);g.lineTo(0,H);g.lineTo(W,H);g.closePath()}
  for(const g of [C,F]){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
  // Le drap, et le second ton de la cape.
  deux((g,d)=>{d(drapU);g.fillRect(0,0,W,H)});yield
  if(second!==w.main)deux((g,d)=>{const m=w.motif;d(luisance9(second)>.72?fondre(second,0x9a8c80,.22):second,.34);if(m==='parti')g.fillRect(0,ye,W,ye);else if(m==='raies')for(const i of [0,2,4])g.fillRect(0,H*(i+.5)/5.5,W,H/5.5);else if(m==='damier'){const n=H/4;for(let i=0;i*n<W;i++)for(let j=0;j<4;j++)if((i+j)%2)g.fillRect(W-(i+1)*n,j*n,n,n)}
   else if(m==='pointe'){for(const [x0,x1] of [[W*.02,W*.16],[W*.20,W*.23],[W*.86,W*1.3]]){g.beginPath();g.moveTo(x0,0);g.lineTo(x0+W*.16,ye);g.lineTo(x0,H);g.lineTo(x1,H);g.lineTo(x1+W*.16,ye);g.lineTo(x1,0);g.fill()}}
   else if(m==='rayons'){for(let i=0;i<16;i++){const a9=i*tau/16,b9=a9+PI/16;g.beginPath();g.moveTo(xe,ye);g.lineTo(xe+cos(a9)*2*W,ye+sin(a9)*2*W);g.lineTo(xe+cos(b9)*2*W,ye+sin(b9)*2*W);g.fill()}}
   else if(m==='losange'){const n=H/5;g.save();g.translate(W,0);for(let i=0;i<14;i++)for(let j=0;j<=5;j++){g.beginPath();g.moveTo(-i*n-n/2,j*n);g.lineTo(-i*n,j*n-n/2);g.lineTo(-i*n+n/2,j*n);g.lineTo(-i*n,j*n+n/2);g.fill()}g.restore()}
   else if(m==='semis'){for(let i=0;i<13;i++)for(let j=0;j<7;j++){const x=W-40-i*102-(j%2)*51,y=36+j*(H-72)/6;if(hypot(x-xe,y-ye)>330){etoile9(g,x,y,17,7,5);g.fill()}}}
   else g.fillRect(0,ye,W,ye)});yield
  // Ton sur ton : un damas de losanges fleuris, que l'on ne voit que de près ou sous le jour.
  deux((g,d)=>{const n=84;d(fondre(w.main,pale?0x5a4a3a:0xffffff,pale?.10:.13),.62);if(g===C)g.globalAlpha=.55;for(let i=0;i*n<W+n;i++)for(let j=0;j*n<H+n;j++)for(const o of [0,.5]){const x=(i+o)*n,y=(j+o)*n;for(let e=0;e<4;e++){g.save();g.translate(x,y);g.rotate(e*PI/2);g.beginPath();g.ellipse(0,-n*.20,n*.075,n*.15,0,0,tau);g.fill();g.restore()}g.beginPath();g.arc(x,y,n*.045,0,tau);g.fill()}g.globalAlpha=1});yield
  // Le galon, tout autour, queues comprises.
  const e=.074*PM,bande=(x0,y0,x1,y1,dedans=0)=>deux((g,d)=>{const l=hypot(x1-x0,y1-y0),n=max(1,Math.round(l/(G.pas*e*.42)));g.save();contour(g);g.clip();g.translate(x0,y0);g.rotate(atan2(y1-y0,x1-x0));if(dedans){d(drapU);g.fillRect(-e,-2,l+2*e,dedans+4);g.translate(0,dedans)}d('fond',.12);g.fillRect(-e,-2,l+2*e,e+2);for(let i=-1;i<=n;i++){g.save();g.translate((i+.5)*l/n,e*.5);g.scale(l/n/G.pas,e*.40);G.trace(g,d);g.restore()}
   d('bord',.75);g.fillRect(-e,0,l+2*e,e*.09);g.fillRect(-e,e*.91,l+2*e,e*.09);d('clair',1);g.fillRect(-e,e*.03,l+2*e,2);g.fillRect(-e,e*.94,l+2*e,2);d('fil',.7);g.fillRect(-e,e*1.12,l+2*e,3);g.restore()})
  bande(W,H,0,H);yield;bande(0,0,W,0);yield;{const f=.050*PM;bande(q,ye,0,0,f);bande(0,H,q,ye,f);yield;deux((g,d)=>{const x=q+f*1.15+e*.55;d('fond',.12);g.beginPath();g.moveTo(x-e*1.05,ye);g.lineTo(x,ye-e*.95);g.lineTo(x+e*1.05,ye);g.lineTo(x,ye+e*.95);g.fill();d('fil',.9);g.beginPath();g.moveTo(x-e*.8,ye);g.lineTo(x,ye-e*.72);g.lineTo(x+e*.8,ye);g.lineTo(x,ye+e*.72);g.fill();d('joyau',.95);g.beginPath();g.moveTo(x-e*.5,ye);g.lineTo(x,ye-e*.45);g.lineTo(x+e*.5,ye);g.lineTo(x,ye+e*.45);g.fill();perle9(g,d,x,ye,e*.16)})}yield;bande(W,0,W,H);yield
  deux((g,d)=>{for(const [x,y] of [[W-e*.5,e*.5],[W-e*.5,H-e*.5]]){d('fond',.12);g.fillRect(x-e*.5,y-e*.5,e,e);d('fil',.9);g.save();g.translate(x,y);g.rotate(PI/4);g.fillRect(-e*.27,-e*.27,e*.54,e*.54);g.restore();perle9(g,d,x,y,e*.15)}});yield
  // La couronne de laurier, puis l'emblème au point de satin.
  const R0=.455*PM,m0=.352*PM
  deux((g,d)=>{if(g===C){d(encres.ombre);g.globalAlpha=.20;g.beginPath();g.arc(xe,ye+5,R0+26,0,tau);g.fill();g.globalAlpha=1}d('fond',.10);if(g===C)g.globalAlpha=.42;g.beginPath();g.arc(xe,ye,R0-26,0,tau);g.fill();g.globalAlpha=1;for(const [r,l] of [[R0-26,5],[R0+27,4]]){d('ombre',.2);g.lineWidth=l+5;g.beginPath();g.arc(xe,ye+2,r,0,tau);g.stroke();d('fil',.85);g.lineWidth=l;g.beginPath();g.arc(xe,ye,r,0,tau);g.stroke()}});yield
  deux((g,d)=>{const n=28;for(const f of [-1,1])for(let i=0;i<n/2;i++){const a9=PI/2+f*(.17+i*(PI-.30)/(n/2)),x=xe+R0*cos(a9),y=ye+R0*sin(a9);for(const s of [-1,1]){g.save();g.translate(x,y);g.rotate(a9+f*PI/2+s*f*.50);for(const [en,kk,h] of [['ombre',1.22,.3],['fil',1,.8],['clair',.42,1]]){d(en,h);g.beginPath();g.moveTo(-4,0);g.quadraticCurveTo(18*kk,-15*kk,47*kk,0);g.quadraticCurveTo(18*kk,15*kk,-4,0);g.fill()}g.restore()}perle9(g,d,xe+(R0+s9(i))*cos(a9+f*.05),ye+(R0+s9(i))*sin(a9+f*.05),4.6)}
   perle9(g,d,xe,ye+R0,11);perle9(g,d,xe,ye-R0,9)});yield
  const im=art.dessin?yield* armorial12.broder(art,Math.round(m0*2*armorial12.marge),{drap:B.fond??w.main}):null
  if(im){const c=m0*2*armorial12.marge;C.save();C.shadowColor='rgba(0,0,0,.55)';C.shadowBlur=16;C.shadowOffsetY=6;C.drawImage(im,xe-c/2,ye-c/2,c,c);C.restore();yield;const t9=document.createElement('canvas');t9.width=t9.height=Math.round(c/2);const g=t9.getContext('2d');g.drawImage(im,0,0,t9.width,t9.height);g.globalCompositeOperation='source-in';g.fillStyle='rgb(48,0,215)';g.fillRect(0,0,t9.width,t9.height);F.drawImage(t9,(xe-c/2)/2,(ye-c/2)/2)}
 }
 const s9=i=>i%2?17:-17
 const tiroirs=new Map(),toile=(w,h,couleur)=>{const c=document.createElement('canvas');c.width=w;c.height=h;const q=new T.CanvasTexture(c);q.anisotropy=8;if(couleur)q.colorSpace=T.SRGBColorSpace;return [c,q]}
 // Un petit geste de peinture. Vrai s'il restait quelque chose à faire.
 const avancer=p=>{const cle=p===a?'a':'b',o=tiroirs.get(cle)??tiroirs.set(cle,{C:toile(W19,H19,true),F:toile(W19/2,Math.round(H19/2))}).get(cle),k=capeDe(p),n=blasonDe(p),nom=k+'|'+n+'|'+(blasons[n]?.art.clef||'')+'|'+(k?'':p.team);if(o.nom===nom)return false
  if(o.cours!==nom){o.cours=nom;o.g=peindre(o.C[0].getContext('2d'),o.F[0].getContext('2d'),k,p.team,(blasons[n]||blasons.croix).art)}
  if(o.g.next().done){o.nom=nom;o.g=null;for(const q of [o.C[1],o.F[1]]){q.needsUpdate=true;R.initTexture?.(q)}}return true}
 S19.appret.banniere=avancer
 const habiller=p=>{while(avancer(p));const o=tiroirs.get(p===a?'a':'b'),k=capeDe(p),w=wares.cape.items[k]||{main:p.team,hem:gold};u19.uToile.value=o.C[1];u19.uFilets.value=o.F[1];u19.uOr.value.setHex((w.bord||bordures[k])?.fil??w.hem??gold);u19.uOr.value.lerp(new T.Color(0xffc850),.25)
  const c=h=>new T.Color(h),f=fan19;f.uUn.value.copy(c(w.main));f.uDeux.value.copy(c(w.second??w.hem??gold));f.uTrois.value.copy(c(w.hem??gold));for(const q of [f.uUn,f.uDeux])if(max(q.value.r,q.value.g,q.value.b)<.12)q.value.lerp(c(0xffffff),.08).multiplyScalar(1.6)}
 // ---- Les fanions des gradins ------------------------------------------------------------------------------------------------------
 // Un seul dessin : un bâton, une pointe d'étoffe. Ils dorment sous les têtes et se lèvent de proche en proche, à partir du milieu.
 const fan19=B19.fanions={uUn:{value:new T.Color(1,1,1)},uDeux:{value:new T.Color(1,1,1)},uTrois:{value:new T.Color(1,1,1)},uHeure:u19.uHeure,uLeve:{value:0},uVers:{value:new T.Vector2(1,0)}}
 const fanionner=()=>{
  const {rang,haut,estPassage}=tribunes.outils,r=dice(319),lieu=[],humeur=[],P=[],K=[],I=[],PAS=tribunes.pas,portail=i=>i%10===2,loge=i=>i>=16&&i<=18
  // Le bâton (genre 0), puis la pointe (genre 1) : le long de l'étoffe, sa largeur.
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
 // ---- Le sable --------------------------------------------------------------------------------------------------------------------------
 // Les mottes que la hampe arrache : un seul dessin, chacune sur sa courbe, puis couchée où elle tombe. uChoc : depuis quand la hampe est plantée.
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
 // ---- Les bruits ----------------------------------------------------------------------------------------------------------------------
 {const {mouler,mode,souffle,masse,al}=grenier
  // L'étoffe qui se dévide : des tours de drap, de plus en plus larges. Le claquement : un fouet, puis la nappe qui bat. Les fanions : cent petites étoffes, de proche en proche. La hampe dans le sable : un tronc que l'on enfonce.
  mouler('devide19',1.0,.07,2,x=>{let q=.02;for(let i=0;i<9;i++){souffle(x,q,{a:.05,d:.045,lo:120+14*i,hi:620+130*i,k:.5+.10*i,rude:al(14,22)});q+=.075+.007*i}souffle(x,.0,{a:.6,d:.25,lo:300,hi:1500,k:.5,rude:9})})
  mouler('claque19',1.1,.11,2,x=>{souffle(x,0,{a:.0010,d:.010,lo:500,hi:7500,k:3.4});masse(x,.001,150,62,.040,1.5);souffle(x,.012,{a:.004,d:.05,lo:160,hi:2400,k:1.8});let q=.11;for(let i=0;i<6;i++){souffle(x,q,{a:.012,d:.030,lo:150,hi:al(1100,1900),k:1.25*Math.pow(.72,i)});q+=.105+.012*i}})
  mouler('fanions19',1.4,.05,2,x=>{for(let i=0;i<90;i++){const q=1.15*al(0,1);souffle(x,q,{a:al(.004,.014),d:al(.012,.03),lo:al(350,800),hi:al(1500,3600),k:al(.3,1)*sin(PI*min(1,q/1.15+.08))})}})
  mouler('plante19',.7,.12,2,x=>{masse(x,0,96,38,.10,2.2);mode(x,0,118,.09,1.3);mode(x,0,286,.05,.9);mode(x,.001,640,.022,.6);souffle(x,0,{a:.0006,d:.006,lo:300,hi:3800,k:2.2});souffle(x,.02,{a:.02,d:.10,lo:160,hi:1500,k:1.1})})
  S19.sons.banniere=['devide19','claque19','fanions19','plante19','velours']}
 // ---- Le geste --------------------------------------------------------------------------------------------------------------------------
 // Le bras droit porte la hampe : il la lève au-dessus de lui, tout le corps suit ; il la plante, les genoux cèdent. La main reste au bois. Puis elle le quitte, va chercher l'arme (l'épée à la hanche, le reste dans le dos), et la dresse.
 const commun=[[0,.50,.40,-.50],[1.24,.50,.40,-.50],[1.50,.55,.28,-.50],[2.02,.64,1.03,-.24],[2.26,.66,1.07,-.20],[2.33,.74,.80,-.42],[2.40,.84,.40,-.42],[2.62,.86,.36,-.40],[5.04,.86,.42,-.36]],FIN=[[5.52,.56,.46,-.42],[6.8,.56,.46,-.42]]
 const GESTE={noms:['rx','ry','tx','ty','bas','py'],
  a:[[0,-.56,.10,-.30],[1.24,-.56,.10,-.30],[2.02,-.76,.02,.0],[2.26,-.78,.00,.04],[2.40,-.66,.30,-.34],[2.9,-.60,.16,-.38],[5.04,-.62,.18,-.38],[5.29,-.74,.26,-.16],[5.52,-.64,.20,-.38],[6.8,-.64,.20,-.38]],
  c:[[0,-.04,0,-.36,0,.05,0],[1.24,-.04,0,-.32,0,.05,0],[1.50,-.13,-.05,-.20,0,.15,0],[2.02,.15,-.12,.18,.05,0,.02],[2.26,.19,-.14,.24,.05,0,.03],[2.40,-.30,-.10,-.16,0,.30,0],[2.62,-.27,-.10,-.22,0,.28,0],[3.4,-.10,-.05,-.05,0,.14,0],[4.3,.02,-.05,.02,.05,.04,.01],[5.04,.02,-.05,.03,.05,.04,.01],[5.29,-.07,.26,.02,-.16,.11,0],[5.41,0,-.10,.02,.10,.06,.01],[5.54,.05,-.06,.03,.05,.02,.02],[6.8,.04,-.06,.04,.05,.02,.02]],
  s:[[0,-.08,-.06,.10,.06],[1.44,-.10,-.02,.16,-.04],[2.34,-.18,.18,.20,-.26],[3.9,-.12,-.02,.14,.04]]}
 const HANCHE={...GESTE,b:[...commun,[5.17,.34,.08,-.52],[5.27,-.16,-.06,-.38],[5.40,.40,.10,-.62],...FIN],l:[[0,0,1.50],[1.24,0,1.50],[2.02,-.6,1.40],[2.26,-.6,1.37],[2.40,0,1.55],[5.04,0,1.55],[5.17,1.6,.2],[5.27,2.35,-.36],[5.34,1.5,-.30],[5.42,-.10,.06],[5.52,-.42,1.30],[6.8,-.30,1.32]]}
 const DOS={...GESTE,b:[...commun,[5.17,.68,.66,-.06],[5.27,.52,.86,.10],[5.40,.64,.98,-.12],...FIN],l:[[0,0,1.50],[1.24,0,1.50],[2.02,-.6,1.40],[2.26,-.6,1.37],[2.40,0,1.55],[5.04,0,1.55],[5.07,PI,1.55],[5.17,PI,-.6],[5.27,PI,-1.20],[5.40,PI,.55],[5.52,PI,1.80],[6.8,PI,1.80]]}
 const PRISE={spear:1.12},TOUR={axe:PI/2+.55,hammer:PI/2+.35},v1=V(),v2=V(),HAUTV=V(0,1,0),q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler()
 // La hampe dans la main : elle suit l'axe que le poing serre ; une fois plantée, elle ne bouge plus, à peine un frisson.
 const porter=(p,S,X)=>{
  const m=O19.mat,grip=mix(GRIP,TENUE,etape(1.30,2.20,X));if(X<Q.plante){p.sword.updateWorldMatrix(true,false);p.sword.getWorldPosition(v1);v2.set(0,0,-1).transformDirection(p.sword.matrixWorld);q1.setFromUnitVectors(HAUTV,v2);q2.setFromAxisAngle(HAUTV,S.h+.10);m.quaternion.copy(q1).multiply(q2);m.position.copy(v1).addScaledVector(v2,-grip);S.ou=[v1.x,v1.z]}
  else{if(!S.la)S.la={x:m.position.x+v2.x*0,z:m.position.z};const x=X-Q.plante,f=.045*Math.exp(-x*5)*cos(x*26)+.010*sin(X*1.7)*etape(3,4,X);e1.set(f*.6,S.h+.10*(1-etape(0,.12,x)),f,'YXZ');m.quaternion.setFromEuler(e1);m.position.set(S.la.x,S.sol-FICHE,S.la.z)}
  if(S.tour&&S.outil)S.outil.rotation.z=S.tour // arsenal.js tourne l'arme dans la main à chaque pas : hache et marteau présentent ici leur fer de face
  m.updateMatrixWorld(true)}
 // Le sable que la hampe chasse : une couronne basse qui court, une gerbe qui retombe, des grains.
 const SABLE=[.80,.58,.35],jaillir=(x,y,z)=>{if(!A.outils.riche)return;if(fumees.grain){for(let i=0;i<30;i++){const h=i/30*tau+alea(-.08,.08),v=alea(1.5,3.1);fumees.grain(0,x+.10*sin(h),y+.08,z+.10*cos(h),alea(.42,.70),alea(.75,.98),alea(.45,.95),sin(h)*v,alea(.10,.50),cos(h)*v,SABLE,.10)}for(let i=0;i<14;i++){const h=alea(tau),v=alea(.15,.8);fumees.grain(0,x,y+.06,z,alea(.24,.44),alea(.7,.98),alea(.35,.70),sin(h)*v,alea(.9,2.4),cos(h)*v,SABLE,.10)}}
  if(grains.m&&!doux)for(let i=0;i<70;i++){const h=alea(tau),k=alea(.4,2.8);grains.jette(6,x+.05*sin(h),y+.04,z+.05*cos(h),sin(h)*k,alea(.8,4.2),cos(h)*k,alea(.010,.030),alea(.5,1.2),i%3?0xd9a566:0xffdca0)}}
 Object.assign(B19,{LONG,TENUE,FICHE,avancer})
 // ---- L'entrée ----------------------------------------------------------------------------------------------------------------------------
 const film19=film([0,{a:GESTE.a[0].slice(1),b:commun[0].slice(1),l:[0,1.5],c:{rx:-.04,tx:-.36,bas:.05}}],[Q.T,{}])
 S19.jouer('banniere',{T:Q.T,bref:.3,dit:4.86,film:film19,Q,
  debut(p,S){
   S19.ouvrir(p,S);habiller(p);S.geste=p.weapon==='sword'||p.weapon==='sun'?HANCHE:DOS;S.outil=p.weapons?.[p.weapon]||null;if(S.outil)S.outil.visible=false;S.arme0=p.armed;S.prise0=PRISE[p.weapon]||0;S.tour=TOUR[p.weapon]||0;S.corr=[0,0,0]
   u19.uFil.value=LONG;u19.uClaque.value=u19.uLacs.value=-1;fan19.uLeve.value=0;O19.mat.visible=true;O19.drap.visible=true;O19.fanions.visible=O19.mottes.visible=false;const [x,,z]=R9.la(S,1,0);fan19.uVers.value.set(x-S.x,z-S.z)},
  pas(p,S,X,d){
   const m=p.mise9,x=X-Q.claque,bruit=(k,o)=>S19.bruit(S,k,o);tenir(p,S.geste,X)
   // La main reste au bois : l'écart de l'image d'avant se corrige sur la suivante.
   if(m&&S.la&&X<Q.lache+.12){const h=p.hands[1].hand.getWorldPosition(v1),y=S.sol-FICHE+TENUE,dx=S.la.x-h.x,dz=S.la.z-h.z,s=sin(S.h),c=cos(S.h),k=1-etape(Q.lache-.04,Q.lache+.12,X),w=min(1,d*22);S.corr[0]=clamp(S.corr[0]+(dx*c-dz*s)*w,-.3,.3);S.corr[1]=clamp(S.corr[1]+(y-h.y)*w,-.3,.3);S.corr[2]=clamp(S.corr[2]+(dx*s+dz*c)*w,-.3,.3);for(let i=0;i<3;i++)m.b[i]+=S.corr[i]*k}
   if(S.outil){S.outil.visible=X>=Q.tire;S.outil.position.z=S.prise0*(1-.25*etape(5.34,5.62,X))}
   if(m&&X>Q.droit){m.b[1]+=.005*sin(X*2.6);m.py+=.004*sin(X*2.6)}
   S.lent=X<Q.tait?1:x<0?.30:mix(mix(.42,.34,etape(0,.25,x)),1,etape(.42,.85,x))
   if(p.cape){const v=X<Q.leve[0]?.08:X<Q.plante?.22*etape(...Q.leve,X):x<0?.10+.5*Math.exp(-(X-Q.plante)*3):.34+.60*Math.exp(-x*1.4);parade.souffler(p,v,-1);p.cime9=[X<Q.plante?.04:x<0?.30*Math.exp(-(X-Q.plante)*4)*cos((X-Q.plante)*13):.34*Math.exp(-x*1.8)*cos(x*7),.06*sin(X*4)]}
   if(p.eyes)p.eyes.visible=X>1.46;if(p.lids)p.oeil11=X<1.46?0:X<Q.plante?1.25*etape(1.46,1.75,X):1+.6*Math.exp(-max(0,X-4.7)*2.2)*etape(4.5,4.7,X)
   tribunes.chut=X<Q.claque?max(.85-.35*etape(1.1,1.5,X),.9*etape(2.05,2.2,X)*(1-etape(Q.plante,Q.plante+.05,X)),etape(Q.tait-.2,Q.tait,X)):0;clameur(X<Q.plante?.10:X<Q.claque?.35:1.5)
   // ---- L'étoffe ----
   const u=u19,S9=S.lent;S.heure=(S.heure||0)+d*(x<0?1:mix(.55,1,etape(.4,.9,x)));u.uHeure.value=S.heure
   u.uFil.value=LONG*(1-piste([[Q.devide[0],0],[Q.devide[0]+.22,.16],[Q.devide[1]-.10,.94],[Q.devide[1]+.04,1]],X)[0]);u.uLacs.value=X<Q.delie?-1:X-Q.delie;O19.drap.geometry.setDrawRange(0,X>Q.delie+.40?NAPPE:Infinity)
   u.uChute.value=x<0?piste([[Q.devide[0],1],[3.58,1],[Q.claque-.02,.90]],X)[0]:.90*Math.exp(-x*17)*(1-etape(.18,.30,x));u.uVent.value=x<0?.4:.78+.20*Math.exp(-x*1.2)+.08*sin(X*1.9);u.uGonfle.value=x<0?.4:-.30*Math.exp(-x*5)+.12;u.uClaque.value=x<0?-1:x*mix(.46,1,etape(.35,.9,x))
   {const h=x<0?-.10:mix(-.02,.20,etape(.5,1.6,x));u.uSens.value.set(cos(h),sin(h))}
   fan19.uLeve.value=etape(...Q.fanions,X)*1.15+(X>Q.fanions[1]?X-Q.fanions[1]:0);O19.fanions.visible=X>Q.fanions[0]-.02;O19.mottes.visible=!!S.la;mot19.uChoc.value=S.la?mot19.uChoc.value+d*S9:0;if(S.la)mot19.uPied.value.set(S.la.x,S.sol,S.la.z)
   if(grains.m&&!doux){S.po=(S.po||0)+d*16*S9;while(S.po>1){S.po--;const h=alea(tau),r=alea(.5,2.6);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.05,3),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.18),alea(-.1,.1),alea(.010,.022),alea(1.8,3),0xffe2ae)}}
   // ---- Ce qu'on entend ----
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
    // Le gant, puis l'œil monte le long du bois jusqu'à l'étoffe roulée.
    [Q.main,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[0,.10,1.44,1.05,.50,.50,1.10,27],[.50,.12,1.40,1.12,.50,.50,1.17,27],[Q.main,.20,1.36,1.98,.52,.50,2.16,31]],X);return {de:[s,f,y],a:[as,af,ay],large:.25,f:o}}],
    // Au ras du sable : il la lève, il la plante.
    [Q.terre,(u,X)=>{const [s,f,y,as,ay,o]=piste([[Q.main,1.30,4.75,.24,.26,1.42,43],[2.0,.95,4.20,.22,.30,1.92,47],[Q.terre,.86,4.05,.22,.32,2.02,48]],X);return {de:[s,f,y],a:[as,0,ay],large:.32,f:o}}],
    // Le fer entre dans le sable, sous ton nez.
    [Q.pres,(u,X)=>({de:[mix(1.86,1.94,u),mix(1.86,1.96,ease(u)),mix(.25,.31,u)],a:[.84,.42,mix(.42,.48,etape(Q.plante,Q.pres,X))],large:.30,f:38})],
    // Contre le rouleau : les cordons sautent, l'étoffe se dévide vers toi.
    [Q.claque,(u,X)=>{const [s,f,y,as,ay,o]=piste([[Q.pres,1.62,2.62,1.62,1.00,2.44,36],[3.18,1.72,2.92,1.40,1.06,2.16,39],[Q.claque,1.80,3.05,1.30,1.14,1.94,40]],X);return {de:[s,f,y],a:[as,.42,ay],large:.36,f:o}}],
    // L'emblème emplit l'image ; puis l'œil recule, d'un seul mouvement, jusqu'à lui.
    [Q.T,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[Q.claque,1.86,2.16,2.20,1.78,.42,2.25,36],[Q.recule[0],1.78,2.36,2.10,1.78,.42,2.25,36],[4.56,1.30,3.86,1.52,1.08,.20,1.92,39],[Q.recule[1],.92,5.42,.98,.70,.10,1.66,41],[Q.T,.70,5.16,.92,.68,.10,1.64,41]],X);return {de:[s,f,y],a:[as,af,ay],large:.30,f:o}}])
   return (p,S,X,U)=>{
    const o=S19.hausser(v(p,S,X,U)),q=R9.cadrer(S,o),x=X-Q.claque;camera.position.set(...q.p);porter(p,S,X)
    // La lumière : l'or du soir contre la hampe ; elle se retient quand il la lève ; le jour passe au travers de l'étoffe ; et tout s'allume quand elle claque.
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
// À deux. « À deux », refaite de zéro pour qui l'a payée. Une piste de pattes dans le sable, un gant qui l'effleure. Il est seul, un genou à terre ; il siffle. Rien. Il attend, il baisse la tête.
// Puis une voix, loin. À l'autre bout de l'arène, son compagnon accourt, prend son élan, passe par-dessus l'œil au ralenti et retombe devant lui. Une main sur le cou, un front contre l'autre. Et tous deux se tournent vers toi.
//   Sans compagnon : il siffle, rien ; puis quelqu'un répond, là-haut, puis dix, puis toute l'arène ; il se relève sous une pluie de fleurs (celle de petales.js).
//   La bête garde ses propres gestes (betes.js, mimiques.js, dragon.js) : d'ici, on dit où elle est, ce qu'elle regarde, de quelle humeur elle est. Ses pattes suivent.
//   Deux choses qu'elle ne sait pas faire s'ajoutent le temps de l'entrée, par les crochets qu'elle appelle à chaque pas (apres, geler) : s'étendre dans un grand bond, et poser son front contre un heaume.
const adeux19={}
if(plateau19.pret){
 const D19=adeux19,S19=plateau19,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,etape,alea,boum,clameur,poussiere,onde,grains}=A.outils,doux=R9.doux
 // ---- Les instants ---------------------------------------------------------------------------------------------------
 //   leve : la main quitte le sable ; siffle : les deux notes ; large : on le découvre, seul ; voix : elle répond, loin ; epaule : l'œil passe derrière lui ; tait ; elan : elle saute ; ciel : l'œil est au ras du sable, devant lui ;
 //   passe : elle est au-dessus ; pose : elle retombe ; front : l'œil est contre eux ; touche : les deux fronts se touchent ; tourne : ils te regardent [de, à].
 const Q=D19.Q={T:6.8,leve:.46,siffle:[.76,.95],large:1.26,voix:2.24,epaule:2.36,tait:3.04,elan:3.12,ciel:3.16,passe:3.48,pose:4.02,front:4.26,touche:4.56,tourne:[5.02,5.44]}
 // ---- Le geste --------------------------------------------------------------------------------------------------------------------------
 // Un genou à terre, le gant effleure la piste. La main monte à la visière, il siffle ; elle retombe. Il cherche à gauche, à droite ; la tête tombe. Une voix : elle se relève. Il suit des yeux, ouvre les bras ; il se penche, la main au cou ; puis il te regarde.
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
 // Un oiseau de nuit ne se pose pas dans le sable : il tend le poing, comme un fauconnier. Elle s'y pose, le poing plie ; il l'amène à son heaume ; puis il te la montre.
 const POING={noms:DEUX.noms,s:DEUX.s,
  b:[...commun.b,[Q.elan,.38,-.06,-.40],[3.44,.32,.06,-.66],[Q.pose-.12,.24,.05,-.90],[Q.pose,.24,.05,-.90],[Q.pose+.09,.24,-.09,-.90],[4.26,.17,.08,-.88],[Q.touche,-.04,.14,-.84],[Q.tourne[0],-.04,.14,-.84],[Q.tourne[1],.50,.24,-.66],[Q.T,.50,.24,-.64]],
  a:[...commun.a,[Q.elan,-.60,.20,-.38],[3.50,-.70,.14,-.26],[Q.pose,-.72,.14,-.22],[Q.touche,-.68,.18,-.20],[Q.tourne[0],-.68,.18,-.20],[Q.tourne[1],-.70,.28,-.28],[Q.T,-.70,.28,-.28]],
  c:[...commun.c,[2.40,-.10,0,.06,0,.38,0],[Q.elan,-.02,0,.10,0,.35,0],[3.32,.04,0,.42,0,.34,0],[3.54,.06,0,.40,0,.34,0],[3.86,.0,0,.08,0,.36,0],[4.06,.05,0,-.06,0,.38,0],[4.30,.0,-.02,-.02,0,.39,0],[Q.touche+.02,-.04,-.04,-.24,.04,.40,0],[Q.tourne[0],-.04,-.04,-.24,.04,.40,0],[Q.tourne[1],-.06,.06,-.02,-.12,.38,0],[Q.T,-.05,.06,.0,-.12,.38,0]]}
 D19.gestes={DEUX,SEUL,POING}
 const perche=S=>S.q?.kind==='hibou'&&!!S.q.bete
 // ---- La piste ------------------------------------------------------------------------------------------------------------------------------
 // Des pas dans le sable, ceux de son compagnon : c'est eux qu'il regarde au début. Un seul dessin. La matière double ou retient la lumière du sable sans rien savoir de l'heure : à 0,5, elle ne change rien.
 const PISTE=22,TAILLE={chien:.125,chat:.095,renard:.108,hibou:.125},K9=96
 {const bras=(u,v,x,y,l)=>{const L9=x*x+y*y,k=clamp((u*x+v*y)/L9);return hypot(u-x*k,v-y*k)/l},rond=(u,v,x,y,a,b)=>hypot((u-x)/a,(v-y)/b)
  // Trois empreintes, la pointe vers les v négatifs : une patte à coussinets, une serre, une griffe. Moins d'un : dedans.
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
 // Elle part de son gant et s'éloigne de lui : par deux, en quinconce, un peu de travers, comme on marche.
 const tracer=(p,S)=>{
  const m=D19.objets?.piste,q=S.q;if(!m)return;m.visible=!!q;if(!q)return;const r=dice(190),k=TAILLE[q.kind]||.165,pas=q.kind==='hibou'?.15:.175;D19.u.uQui.value=q.kind==='hibou'?1:TAILLE[q.kind]?0:2;D19.u.uForce.value=1
  for(let i=0;i<PISTE;i++){const n=i*pas,[x,,z]=R9.la(S,.29-.20*n+.05*n*n+(i%2?1:-1)*k*.50+r(-.008,.008),.67+n);qP.setFromEuler(eP.set(0,S.h+PI-.20+.10*n+r(-.12,.12),0));m.setMatrixAt(i,mP.compose(pP.set(x,level(x,z)+.006,z),qP,sP.setScalar(k*r(.94,1.06))))}m.instanceMatrix.needsUpdate=true}
 // ---- La bête ------------------------------------------------------------------------------------------------------------------------------
 const COURSE=13.4,ELAN=5.6,TOMBE=1.36,HAUT=.86,LOIN=1.27,FIN9=[.05,1.12],v1=V(),v2=V(),v3=V(),dragon=q=>typeof estDragon10==='function'&&estDragon10(q.kind),ailee=q=>flyers.includes(q.kind)||dragon(q)
 // Le saut, au ralenti quand elle est au-dessus de l'œil.
 const vole=X=>piste([[Q.elan,0],[3.36,.40],[3.72,.64],[Q.pose,1]],X)[0]
 // Où elle est, dans le repère de son chevalier : à sa droite, devant lui, au-dessus du sable ; et si ses pattes ont quitté le sol.
 const chemin=(S,X)=>{
  const q=S.q,L9=ailee(q);if(X<Q.elan){const u=clamp((X-Q.voix)/(Q.elan-Q.voix)),r=1-u;return L9?[2.0*r*cos(X*2.6)+.12,mix(COURSE+1.5,ELAN,u),1.15+2.3*r**1.2+.10*sin(X*7)*r,1]:[1.1*r**1.4+.12,mix(COURSE,ELAN,u),0,0]}
  if(X<Q.pose&&perche(S)){const w=vole(X),n=S.nid;return [mix(.12,n[0],ease(w)),mix(ELAN,n[1],w),mix(1.15,n[2],ease((w-.46)/.54))+.10*sin(PI*w)-.05*sin(PI*clamp((w-.70)/.30)),1]}
  if(X<Q.pose){const w=vole(X),y=L9?mix(1.15,0,ease((w-.50)/.50))+.06*sin(PI*w):4*HAUT*w*(1-w);return [mix(.12,.03,w),mix(ELAN,TOMBE,w),y,y>.10?1:0]}
  if(perche(S))return [...S.nid,0]
  const k=etape(Q.pose,Q.front+.06,X),t9=etape(...Q.tourne,X);return [mix(.03,FIN9[0],t9),mix(mix(TOMBE,S.pres,k),FIN9[1],t9),0,0]}
 // ---- Front contre front --------------------------------------------------------------------------------------------------------------------
 // Pour de vrai, quels que soient le heaume et la bête : leurs deux peaux, en quelques centaines de points, se regardent à travers une grille. On avance jusqu'à ce qu'elles se touchent, jamais plus.
 const semis=(P,L,M)=>{const L9=new Map(),n=L?L.length:P.count;for(let j=0;j<n;j++){v1.fromBufferAttribute(P,L?L[j]:j);if(M)v1.applyMatrix4(M);const k=Math.round(v1.x/.034)+','+Math.round(v1.y/.034)+','+Math.round(v1.z/.034),r=v1.lengthSq(),q=L9.get(k);if(!q||r>q[3])L9.set(k,[v1.x,v1.y,v1.z,r])}return [...L9.values()]}
 const peaux=(p,S)=>{
  const B=S.q?.bete,h=p.worn?.heaume?.m;S.peau=null;if(!B?.m?.skeleton||!B.b.tete||!h)return;const g=B.m.geometry.attributes,J=g.skinIndex,W=g.skinWeight,K=B.m.skeleton,os=new Map();B.b.tete.traverse(o=>{const i=K.bones.indexOf(o);if(i>=0)os.set(i,[])})
  // Chaque point suit l'os qui le tient le plus : la tête, la mâchoire, les oreilles, les cornes.
  for(let i=0;i<g.position.count;i++){let w=0,o=-1;for(let k=0;k<4;k++){const v=W.array[i*4+k];if(v>w){w=v;o=J.array[i*4+k]}}os.get(o)?.push(i)}
  S.peau={heaume:semis(h.geometry.attributes.position),m:h,tete:[...os].filter(([,L])=>L.length).map(([i,L])=>[K.bones[i],semis(g.position,L,K.boneInverses[i])])}}
 const CASE=.045,NC=26,GR=new Float32Array(NC*NC),ecart=S=>{ // de combien la bête est loin du heaume, le long du regard de son chevalier ; en dessous de zéro, elle y entre
  const c=cos(S.h),s=sin(S.h),case9=()=>{const dx=v1.x-S.x,dz=v1.z-S.z,i=floor((dx*c-dz*s+NC*CASE/2)/CASE),j=floor((v1.y-S.sol-.28)/CASE);f9=-dx*s-dz*c;return i<0||j<0||i>=NC||j>=NC?-1:j*NC+i};let f9=0,e=9,haut=0;GR.fill(-9);S.peau.m.updateWorldMatrix(true,false);S.q.g.updateMatrixWorld(true)
  for(const q of S.peau.heaume){v1.set(q[0],q[1],q[2]).applyMatrix4(S.peau.m.matrixWorld);const n=case9();if(n>=0)GR[n]=max(GR[n],f9)}
  for(const [o,L] of S.peau.tete)for(const q of L){v1.set(q[0],q[1],q[2]).applyMatrix4(o.matrixWorld);const n=case9();if(o===S.q.bete.b.tete)haut=max(haut,v1.y-S.sol);if(n>=0&&GR[n]>-8)e=min(e,f9-GR[n])}S.crane=haut;return e}
 // Elle vient du dehors, une fois dressée ; si elle le touche trop tôt, elle recule aussitôt. Jamais dessous, jamais dedans.
 const approcher=(S,X,d)=>{
  if(!S.peau||X<Q.front-.10||X>Q.tourne[0]+.08)return;const e=S.ecart=ecart(S),k=etape(Q.front+.06,Q.touche+.04,X),P=perche(S),pres=P||S.tendre>.70;if(e>=8){if(pres&&X<Q.touche+.1)S.pres=max(P?.5:.8,S.pres-.30*d);return}
  const v=(mix(.16,-.003,k)-e)*min(1,d*13);S.pres=clamp(S.pres+clamp(v,pres?-1.5*d:0,3.2*d),P?.40:.60,1.7)}
 // Le poing : où il doit être (à droite, devant, au-dessus du sable), l'image après l'image ; et où il est vraiment, puisqu'elle est dessus.
 const NID=X=>piste([[Q.passe,.28,.86,.54],[Q.pose-.10,.24,.93,.52],[Q.pose,.24,.93,.52],[Q.pose+.09,.24,.92,.41],[4.26,.20,.90,.52],[Q.touche,.04,.72,.44],[Q.tourne[0],.04,.72,.44],[Q.tourne[1],.50,.62,.60],[Q.T,.50,.60,.61]],X)
 const nid=(p,S)=>{const h=p.hands[1].hand.getWorldPosition(v3),dx=h.x-S.x,dz=h.z-S.z,c=cos(S.h),s=sin(S.h);return [dx*c-dz*s,-dx*s-dz*c,h.y-S.sol+.055]}
 const poser9=(p,S)=>{const q=S.q,h=p.hands[1].hand.getWorldPosition(v3);q.x=h.x;q.z=h.z;q.y=h.y+.055;q.g.position.set(q.x,q.y,q.z)}
 // Ce que son corps fait de plus : le grand bond, puis la tendresse, dressée contre lui.
 const DRESSE=.78,dresser=(B,C,k)=>{const P=B.F.pattes,Lz=P[2].A.z-P[0].A.z,o=.70*k;C.tangue+=o;C.haut+=Lz*sin(o)*.92;C.avance+=Lz*(1-cos(o));for(const i of [0,1]){C['p'+i]=max(C['p'+i],k);C['x'+i]=-.008;C['y'+i]=-.145;C['z'+i]=-.100;C['r'+i]=-.95}}
 const habiter=S=>{
  const B=S.q?.bete;if(!B)return;const ici=()=>A.en===S?S.X:9
  if(dragon(S.q))B.geler=()=>{const C=B.but,k=S.tendre||0;if(k<=0)return;dresser(B,C,k);C.cou+=.12*k;C.tete-=.52*k;C.cilG=max(C.cilG,k);C.cilD=max(C.cilD,k);C.ouieG=C.ouieD=-.35*k;C.rire=.8*k;C.bat=.4*k;C.ouvreG=C.ouvreD=.24*k;C.leveG=C.leveD=.10*k}
  else{
   // Des oreilles droites se couchent en arrière : elles ne vont pas dans la visière.
   if(!B.oiseau&&S.q.kind!=='chien'){const o0=B.oreille;B.oreille=(...q)=>{o0.apply(B,q);const k=S.tendre||0;if(k>0)for(const n of ['oreilleG','oreilleD'])B.b[n]?.rotateX(.95*k)}}
   B.apres=d=>{
   const G=B.G,X=ici(),k=S.tendre||0;if(!G)return;const met=(n,v,w)=>{G[n]+=(v-G[n])*w}
   if(k>0){for(const [n,v] of B.oiseau?[['yG',1],['yD',1],['hp',-.42],['tp',-.20],['e',.7]]:[['yG',1],['yD',1],['cp',.10],['hp',-.56],['m',S.q.kind==='chien'?.20:.04],['oG',S.q.kind==='chien'?-.45:.1],['oD',S.q.kind==='chien'?-.45:.1],['s',.9],['qo',.6]])met(n,v,k)
    // Un quadrupède se dresse sur ses pattes de derrière et pose les deux autres sur lui.
    if(!B.oiseau){const P=B.F.pattes,Lz=P[2].A.z-P[0].A.z,o=DRESSE*k,y=Lz*sin(o)*.92,z=Lz*(1-cos(o));G.tp=o;G.ty=y;G.tz=z;for(const i of [0,1]){const l=P[i];Object.assign(B.P9[i],{w:k,c:0,h:0,os:null,x:l.D.x*.9,y:mix(l.D.y,l.A.y+y-.055,k),z:mix(l.D.z,l.A.z+z-.165,k),p:-.55*k})}}}
   if(B.oiseau||X<Q.elan-.02||X>Q.pose+.30)return
   // Le bond : les bras tendus devant, les reins loin derrière ; à la fin, les pattes de devant cherchent le sol et celles de derrière reviennent sous le ventre. À terre, il se tasse, puis rebondit.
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
   if(S.air&&!air&&B.pieds)for(const o of B.pieds){o.x=null;o.u=null}S.air=air // elle retombe sur ses pattes, pas à la hauteur du bond
   // Ce qu'elle regarde : lui ; puis droit devant, les yeux clos ; puis toi.
   if(X>Q.tourne[0]+.10)B.vise=oeillade9(B,...camera.position);else{p.head.getWorldPosition(v3);B.vise=oeillade9(B,v3.x,mix(v3.y+.10,B.y+.56*(B.s||1.15),S.tendre),v3.z)}
   S.une('fier',Q.tourne[1]+.26,()=>B.dire(dragon(q)?'admire':({chien:'halete',chat:'penche',renard:'oreilles',hibou:'hulule'})[q.kind]||'regard',1))}
  else q.gait.uGait.value.set((q.step=(q.step||0)+d*(X<Q.elan?34:0)),X<Q.elan?.7:0,ailee(q)?air:.4,0)
  // Le sable qu'elle soulève : une traîne basse, qui reste derrière elle.
  if(!ailee(q)&&X<Q.elan&&(S.foulee=(S.foulee||0)-d)<0){S.foulee=.060;if(fumees.grain&&A.outils.riche)for(let i=0;i<3;i++)fumees.grain(0,x+alea(-.12,.12),q.y+.06,z+alea(-.12,.12),alea(.22,.60),alea(.30,.62),alea(.5,1.1),alea(-.6,.6),alea(.25,1.1),alea(-.6,.6),SABLE,.10)}}
 const SABLE=[.80,.58,.35]
 // ---- Les voix ---------------------------------------------------------------------------------------------------------------------------------
 // Chacune en quelques notes, à l'heure du film : v, sa force ; loin, elle arrive étouffée.
 const VOIX={chien:[[0,()=>[[330,170,.10,'triangle',.10],[640,290,.09,.32]]],[.20,()=>[[350,175,.11,'triangle',.11],[680,300,.10,.34]]]],chat:[[0,()=>[[640,820,.16,'triangle',.06]]],[.15,()=>[[820,470,.30,'triangle',.07]]]],renard:[[0,()=>[[980,1420,.09,'triangle',.06]]],[.13,()=>[[1050,1500,.10,'triangle',.06]]],[.27,()=>[[900,1380,.12,'triangle',.05]]]],hibou:[[0,()=>[[392,372,.22,'sine',.12]]],[.30,()=>[[400,344,.42,'sine',.13]]]],
  dragon:[[0,()=>[[240,330,.26,'triangle',.10],[900,240,.30,.26]]],[.24,()=>[[330,196,.40,'triangle',.09],[420,150,.34,.20]]]]}
 // De vraies bêtes, quand l'enregistrement est là (bande.js) : elle appelle de loin, elle jappe en le retrouvant, elle dit encore un mot à la fin. Sinon, ces quelques notes.
 const DIT={loin:['A',.50],joie:['B',1],fier:['A',.55]},vraie=q=>({chien:1,chat:1,renard:1,hibou:1})[q.kind]?q.kind:'dragon'
 const crier=(S,nom,x,v)=>{const q=S.q;S.une('dit'+nom,x,()=>{const d=DIT[nom];S['dit'+nom]=typeof bande18==='object'&&!!bande18.vives.gestes&&(!d||bande18.voix(vraie(q)+d[0],d[1]))});if(S['dit'+nom])return;for(const [t9,f] of VOIX[q.kind]||VOIX.dragon)S.une(nom+t9,x+t9,()=>{for(const n of f())n.length===5?tone(n[0],n[1],n[2],n[3],n[4]*v):foley(n[0],n[1],n[2],n[3]*v)})}
 const siffler=(v=1,h=1)=>{tone(1480*h,2380*h,.17,'sine',.17*v);foley(3200*h,3600*h,.16,.07*v)},siffler2=(v=1,h=1)=>{tone(2300*h,1560*h,.30,'sine',.17*v);foley(3600*h,2900*h,.26,.07*v)}
 {const {mouler,souffle,masse,al}=grenier
  // Le grand souffle d'un corps qui passe ; le galop sur le sable, une foulée à la fois ; le sable qui coule entre les doigts.
  mouler('passe19',1.3,.10,2,x=>{souffle(x,0,{a:.34,d:.22,lo:90,hi:900,k:2.6,rude:7});souffle(x,.12,{a:.26,d:.16,lo:500,hi:2600,k:.8,rude:16});masse(x,.22,74,44,.22,.9)})
  mouler('foulee19',.22,.07,5,x=>{for(const [q,k] of [[0,1],[.052,.72],[.118,.9]]){masse(x,q*al(.92,1.08),al(96,122),52,.020,k);souffle(x,q,{a:.002,d:al(.012,.022),lo:180,hi:al(900,1500),k:1.6*k})}})
  mouler('coule19',.8,.04,2,x=>{souffle(x,0,{a:.10,d:.20,lo:1800,hi:6200,k:1});for(let i=0;i<60;i++)souffle(x,al(0,.6),{a:.001,d:al(.002,.006),lo:al(2400,4200),hi:al(5000,9000),k:al(.2,.9)})})
  S19.sons.compagnon=['passe19','foulee19','coule19','velours']}
 // ---- L'entrée ----------------------------------------------------------------------------------------------------------------------------------
 const film19=film([0,{a:commun.a[0].slice(1),b:commun.b[0].slice(1),l:[0,.2],c:{rx:-.26,tx:-.50,bas:.40},s:GENOU}],[Q.T,{}])
 if(typeof coiffe13==='object')coiffe13.pour.add('compagnon') // il lève les yeux : la maille ferme le bas du heaume
 S19.jouer('compagnon',{T:Q.T,bref:.3,dit:5.10,film:film19,Q,chemin,vole,ecart,
  debut(p,S){
   S19.ouvrir(p,S);const q=p===a?palOf(a,a.look?.compagnon||'seul'):null;S.q=q&&q.kind!=='seul'?q:null;S.pres=perche(S)?.92:LOIN;S.nid=[.24,.92,.52];S.regard=0;S.corr=[0,0,0];S.ecu0=p.ecu;p.armed=false;p.ecu=true // le poing nu, l'écu au bras
   if(S.q){S.q.joy=0;S.q.g.visible=false;peaux(p,S);habiter(S)}tracer(p,S)},
  pas(p,S,X,d){
   const m=p.mise9,q=S.q,x=X-Q.passe,bruit=(k,o)=>S19.bruit(S,k,o);tenir(p,!q?SEUL:perche(S)?POING:DEUX,X);if(q)mener(p,S,X,d);if(D19.objets)D19.objets.piste.visible=!!q&&X<Q.epaule
   // Il se penche plus bas vers une petite bête, moins vers une grande.
   if(m&&q&&S.crane&&!perche(S)){const k=etape(Q.front,Q.touche,X)*(1-etape(...Q.tourne,X)),n=clamp((1.04-S.crane)/.20,-1,1.6);S.bas9=mix(S.bas9??n,n,min(1,d*6));m.rx-=.15*S.bas9*k;m.bas+=.02*S.bas9*k}
   // La main cherche le cou, et le trouve.
   if(m&&perche(S)&&X>Q.passe-.10){const h=p.hands[1].hand.getWorldPosition(v1),n=NID(X),f=mix(n[1],S.pres,etape(4.26,Q.touche,X)*(1-etape(...Q.tourne,X))),[ox,,oz]=R9.la(S,n[0],f),k=etape(Q.passe-.10,Q.passe+.20,X),dx=ox-h.x,dy=S.sol+n[2]-.055-h.y,dz=oz-h.z,s=sin(S.h),c=cos(S.h),w=min(1,d*11)
    S.corr[0]=clamp(S.corr[0]+(dx*c-dz*s)*w,-.30,.30);S.corr[1]=clamp(S.corr[1]+dy*w,-.34,.34);S.corr[2]=clamp(S.corr[2]+(dx*s+dz*c)*w,-.30,.30);for(let i=0;i<3;i++)m.b[i]+=S.corr[i]*k;S.nid=nid(p,S)}
   if(m&&q?.bete?.b.cou&&X>Q.front&&X<Q.T){const k=etape(Q.front,Q.touche,X),h=p.hands[1].hand.getWorldPosition(v1),n=q.bete.b.cou.getWorldPosition(v2),t9=etape(...Q.tourne,X),[ox,,oz]=R9.la(S,mix(.14,.16,t9),mix(.02,-.14,t9)),dx=n.x+ox-S.x-h.x,dy=n.y+mix(.02,.06,t9)-h.y,dz=n.z+oz-S.z-h.z,s=sin(S.h),c=cos(S.h),w=min(1,d*8);S.corr[0]=clamp(S.corr[0]+(dx*c-dz*s)*w,-.26,.26);S.corr[1]=clamp(S.corr[1]+dy*w,-.30,.30);S.corr[2]=clamp(S.corr[2]+(dx*s+dz*c)*w,-.26,.22);for(let i=0;i<3;i++)m.b[i]+=S.corr[i]*k;if(X<Q.tourne[0])m.b[1]+=.018*sin(X*9)*k}
   if(m&&X>Q.tourne[1]){m.rx+=.010*sin(X*2.4);m.b[1]+=.006*sin(X*2.4)}
   S.lent=X<Q.elan?1:X<Q.pose?mix(1,.34,etape(3.26,3.38,X)*(1-etape(3.68,3.84,X))):1
   if(p.cape){parade.souffler(p,X<Q.large?.05:X<Q.passe?.14+.05*sin(X*1.7):.16+.55*Math.exp(-x*2.2),-1);p.cime9=[X<Q.passe?.05+.04*sin(X*1.9):.30*Math.exp(-x*2.4)*cos(x*8),.05*sin(X*2.6)]}
   // Ses yeux : éteints contre le sable, allumés pour siffler, mi-clos quand il n'y croit plus, grands ouverts quand elle répond, fermés front contre front.
   if(p.eyes)p.eyes.visible=X>.56;if(p.lids)p.oeil11=X<.56?0:piste([[.56,.2],[.74,1.1],[2.02,.95],[2.18,.30],[Q.voix+.06,.30],[2.42,1.5],[3.1,1.2],[3.34,1.7],[3.95,1.3],[Q.touche-.10,q?.9:1.2],[Q.touche,q?.12:1.1],[Q.tourne[0],q?.12:1.1],[Q.tourne[1]-.08,1.7],[5.95,1.05],[Q.T,1]],X)[0]
   tribunes.chut=X<Q.voix?mix(.78,.97,etape(1.1,1.5,X)):X<Q.passe-.16?max(q?.86:mix(.9,.3,etape(Q.voix,Q.tait,X)),etape(Q.tait-.20,Q.tait-.04,X)*(q||X>Q.tait?1:.3)):X>Q.touche-.2&&X<Q.tourne[0]?.80:0;clameur(X<Q.passe?(q?.08:mix(.08,1.1,etape(2.44,Q.tait,X))):X<Q.front?1.5:X<Q.tourne[0]?(q?.5:1.5):1.35)
   if(grains.m&&!doux){S.po=(S.po||0)+d*14*S.lent;while(S.po>1){S.po--;const h=alea(tau),r=alea(.5,2.8);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.05,2.2),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.16),alea(-.1,.1),alea(.010,.020),alea(1.8,3),0xffe2ae)}
    // Le sable qu'il a pris coule de son gant.
    if(X>Q.leve-.02&&X<1.02){S.coule=(S.coule||0)+d*110*(1-etape(.70,1.02,X));const h=p.hands[1].hand.getWorldPosition(v1);while(S.coule>1){S.coule--;grains.jette(6,h.x+alea(-.035,.035),h.y-.06,h.z+alea(-.035,.035),alea(-.05,.05),alea(-.5,-.1),alea(-.05,.05),alea(.006,.013),alea(.35,.6),S.coule%2?0xd9a566:0xf0c88a)}}}
   // ---- Ce qu'on entend ----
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
    // Quelqu'un, là-haut, siffle. Puis dix, puis tout le monde ; et des fleurs. La vague part d'à côté et passe par ceux que l'œil regarde.
    S.une('vague',2.50,()=>{const [fx,,fz]=R9.la(S,3.4,-6.8),h=atan2(fx,fz);roar.from=h;roar.at=t;roar.value=1.2;tribunes.ola.prete=0;tribunes.lancerOla?.();tribunes.ola.sens=1;tribunes.ola.angle=h-.9})
    ;[[Q.voix,.16,.94],[2.48,.20,1.10],[2.64,.22,.86],[2.76,.24,1.18],[2.85,.26,.98],[2.92,.28,1.06],[2.98,.28,.90]].forEach(([t9,v,h],i)=>{S.une('r'+i,t9,()=>siffler(v,h));S.une('rr'+i,t9+.19,()=>siffler2(v,h))})
    S.une('tait',Q.tait+.10,()=>S.son9?.taire(.10));S.une('passe',Q.passe-.02,()=>{S.son9?.rendre();boum(50,.62,.9);boum(100,.28,.4);foley(1500,300,.4,.34);cheer(1.8);rumeur.jouer?.('hourra',{gain:.6,vitesse:.96,plat:true});R9.secoue(.8);tribunes.ola.prete=0;tribunes.lancerOla?.()});for(let i=0;i<6;i++){S.une('f'+i,Q.passe+.06+i*.13,()=>siffler(.18,.9+.06*i));S.une('ff'+i,Q.passe+.22+i*.13,()=>siffler2(.18,.9+.06*i))}
    S.une('leve',3.72,()=>foley(900,300,.4,.14));S.une('leve2',4.30,()=>cheer(1.5));S.une('poing',5.02,()=>{boum(88,.20,.3);foley(1500,500,.10,.24)});S.une('merci',5.30,()=>cheer(1.3))
    petales19.pluie?.(p,S,X>=Q.ciel?3.0+1.25*(X-Q.ciel):undefined)}
  },
  vue:(()=>{
   const haut=(S,f,y,e)=>[f-2*cos(e),y+2*sin(e)]
   const P=[
    // Une piste, un gant ; l'œil monte avec la main jusqu'à la visière.
    [Q.large,(u,X)=>{const [s,f,y,as,af,ay,o]=piste([[0,1.04,1.42,.44,.14,.68,.05,28],[Q.leve,1.00,1.46,.40,.16,.64,.08,28],[.78,.40,1.68,.93,.06,.20,1.02,34],[Q.large,.32,1.62,.98,.04,.20,1.05,34]],X),h=camera.aspect<1?1-etape(Q.leve,.78,X):0;return {de:[s,f,y],a:[as+.17*h,af-.06*h,ay],large:mix(.62,.34,h),f:o}}],
    // Seul dans toute l'arène.
    [Q.epaule,(u,X)=>{const [s,y,ay]=piste([[Q.large,2.5,.40,1.50],[Q.epaule,1.6,.48,1.42]],X);return {de:[s,mix(9.3,8.6,ease(u)),y],a:[-.15,0,ay],large:0,f:33}}],
    // Derrière lui : au bout du sable, quelque chose accourt. S'il est seul : la foule, de tout près, qui se lève.
    [Q.ciel,(u,X,p,S)=>S.q?{de:[mix(1.16,1.04,u),mix(-2.30,-2.10,ease(u)),mix(.98,.86,u)],a:[mix(-.30,-.52,u),9,mix(.92,.74,u)+(ailee(S.q)?mix(.62,.34,u):0)],large:.30,f:mix(26,24,u)}:{de:[mix(-1.30,-.95,ease(u)),mix(-1.45,-1.80,ease(u)),mix(2.50,2.66,u)],a:[mix(3.9,3.35,u),-6.8,mix(3.70,3.82,u)],large:.10,f:mix(34,30,ease(u))}],
    // Au ras du sable, devant lui : il lève les yeux, elle passe au-dessus de toi, elle retombe entre vous.
    [Q.front,(u,X,p,S)=>{const de=[mix(.16,.30,u),mix(3.56,3.40,u),mix(.27,.33,u)];if(!S.q){const [ay,o]=piste([[Q.ciel,1.10,46],[Q.passe,1.45,50],[4.0,1.62,50],[Q.front,1.58,48]],X);return {de,a:[0,.2,ay],large:.30,f:o}}
     const [e,o,as]=piste([[Q.ciel,.36,48,0],[3.34,1.20,54,.06],[3.46,1.30,56,.07],[3.62,1.16,55,.06],[3.80,.62,52,.03],[Q.pose,.17,46,0],[Q.front,.15,43,0]],X),[f,y]=haut(S,de[1],de[2],e);return {de,a:[as,f,y],large:.30,f:o}}],
    // De profil, tout contre ; puis l'œil tourne et vient se poser devant eux.
    [Q.T,(u,X,p,S)=>{const [s,f,y,as,af,ay,o]=S.q?piste([[Q.front,2.46,1.14,.90,.06,.74,.92,35],[Q.tourne[0],2.38,1.06,.88,.04,.72,.92,34],[Q.tourne[1]+.04,.80,3.36,.84,.30,.40,1.00,41],[Q.T,.60,3.16,.86,.30,.40,.97,39]],X):piste([[Q.front,2.2,4.2,.40,.1,0,1.52,42],[4.9,1.7,4.4,.46,.15,0,1.50,41],[5.44,.95,4.5,.70,.42,0,1.26,38],[Q.T,.70,4.3,.74,.42,0,1.26,38]],X);return {de:[s,f,y],a:[as,af,ay],large:.34,f:o}}]]
   const v=R9.vues(...P)
   return (p,S,X,U)=>{
    if(perche(S)&&X>=Q.pose)poser9(p,S)
    const o=S19.hausser(v(p,S,X,U)),q=R9.cadrer(S,o),x=X-Q.passe;camera.position.set(...q.p);S.regard=clamp(angleDiff(atan2(S.x-q.p[0],S.z-q.p[2]),S.h),-.5,.5)
    // La lumière : le soir sur un gant ; plus froide quand il est seul ; un éclat quand elle passe ; une lampe tiède entre les deux fronts ; et le jour.
    const seul=etape(Q.large-.1,Q.large+.3,X)*(1-etape(Q.voix+.10,2.90,X)),tendre=S.q?etape(Q.front-.05,Q.touche,X)*(1-etape(Q.tourne[0]+.05,Q.tourne[1]+.05,X)):0,eclat=x>-.1?Math.exp(-abs(x)*4):0,bas=X<Q.large?.30*(1-seul):0
    const dos9=X>=Q.epaule&&X<Q.ciel;R9.lune(.84*seul+bas+.46*tendre,(1-.66*seul-1.2*bas)*(1-.83*tendre)*(1+.14*eclat)*(dos9?S.q?.74:mix(.62,1.08,etape(2.40,2.95,X)):1))
    if(dos9&&S.q){const [s,f,y]=chemin(S,X);R9.eclaire(p,S,0,0xffe0b0,1.4,s+.5,f-1.2,y+1.5,5)} // là-bas, c'est elle que la lumière suit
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
// Écrit par outils/regards.cjs : ce qui se dresse en ville entre 0,90 m et 3,30 m, par carreaux de vingt centimètres. Ne pas retoucher à la main.
const regardsVille17={pas:0.2,x0:-62,z0:17,nx:620,nz:400,ville:'AP8Z4sAA/wJqAgASAQD/AmoBAQEA/wJpAQEBAP8CaQEBAQD/AlUDABMBAQEA/wJUAwD/AfaAAAiAAP8CYoAACIAA/wJigAAIgAD/CaWAAAqAAP8CYIAACoAA/wJggAAKgAD/AmCAAAqAAP8EzJgYAAgYmAD/AmC4GAAIGLgA/wJgmBgACBiYAP8CX4AADIAA/wJegAAMgAD/Al6AAAyAAP8CXoAADIAA/wJegAAMgAAn/wD/AjaAAAyAACT/gAD/Amr/gAD/Amr/gAD/Amr/gAD/Amr/gAD/Amr/gAAU/wD/Ah////+AAA6A////ACD/gAD/Amr/gAD/AlscHBwMAAv/gAD/AlocHDY0fHx4GAAI/4AAHvAA/wI6GBw+On58fHx8HBwABv+AABz4AP8CPBg8fn7+/vz+fj48HAAF/4AAGvAA/wI9EDw8fv7+/Pz2/n42HAAF/4AAGOAA/wIV4AAg4AAIHDx+fvb+//z25n42HAAF/4AA/wIu4AAg4AAIPD4+fv7////+/n48HAAF/4AA/wJYPDQ+fv7+//7+/HwcAP8CYDw8Pn7+/P7+/n48GAAYYwMA/wJGGDw8fHz8/v4AHQEA/wJHGDx8/wAa+IAABAEBAP8CGzg4AB44OAAl8AAIAQD/Ahw4EAAcEDgAI2AACwEBAP8B+QMAIyBwMAAWMHAgAAv//wAkAQEA/wH5BwcAI3AwABYwcAAzAQEA/wH3AwcHBwAk/wBKAQEA/wH3AwMDAwAH+PgAG/8AMPj4AAwMDAwACgEBAP8B9RwAAQEAYwwOHhoeDgAJAQEA/wH1PAABAQBP/wAQDg4eAAQeDgAKAQEA/wHzPDwBAQBP/wAPDA4eAAY+AAoBAQD/AfM0PAEAJ/8AOAwaAAgYAAoDAwD/AfE0Px8BACf/ADgMHgAIHgwACQcDAP8B8RwfDwcDACb/ADgMPgAIHgwA/wH9DwcHAwAm/wA5PAAIHgwA/wH/wwAl4ICAABSAgOAAIz4ABh4eDAD/AiQgcDAAFjBwIAAiDj4ABB4eHgD/AiUgcDAAFjBwIAAiDA4eHg4MDAwA/wJlDA4ODAD/AiEBAQEAJgEA/wI3wMAACgEBAQAkAQEBAQD/Ai8YGBgwMGDg4HAwMBgYGAAEAQEBACUBAQEAeyBgYGBgIAD/Aa4IGBA/MXHx8XE/PxwYAKggYGBgQMDAQGBgIAD/AawIGBA/MXHx8XE/HxwYAAcPDw4AnCBgYEBAwMDAwMDAQGBgIAD/AaoIGBA8PWHh4WExHRwcAAUDDw8PDw4AmiBgQMDAwICAgICAwMDAQGBgAP8BqQgYEDw9YeHhITUdHBwABQMPDw8PDgCaYGDAgICAAAWAgMDAwGAgAP8BqAgYEDw9YePhITUdHBgABgwODw4MAJkgYEDAgAAJgIDAQAD/AakKHxc8PWPj4yE1HRwYAAcMDwwAmiBgwIAAC4DAAP8BqQIOHxc/PWPj4yE1HRwYAAgHACoQEBAQAG1gQMCAAP8Bq+AACgYPHx0/P2Hj4SExERgYAAgHACcQEDA4MDA4EBAAaiBgwIAA/wGs4GBgICAABgYPHx8/P2Hh4SExERwYAC4QODAwICAgMCAwMBgAaCBgQMCAAAUDHwMA/wGk+HBwICAABgIOHx8/PWHh4SE1HRwYACwQMDAwICAwICExIzMgMBAANQEBAQEALiBgwIAABv/+/wD/AaTYcHAgIAAHDh4WPD1j4eEhNR0YGAArGDAwMDAgICMjISMjIzEwGAA1AQEAMWBAwIAABf/+/wD/AaTAQGAgIAAHCBgQPD1j4eEhNR0cGAArEDAgISEhI2NjY2NjYyMwEAAEYGAAKAEBADrAgAAFAx8A/wGlwEBgICAABwgYEDw9Y+PhYTEdHBgAKhAwMTMzIyNjY2NnZ2NjMzAABBD//xAAY8CAgAD/AavwQGAgIAAHCBgQPzFz8/FxPx8YGAAqGDAjIyMjY2NjY2dnY2M7EAADgMBgYAApAQA7wIAA/wGr8EBgICAABwgYED8xcfHxcT8/HBgAKhAwMTMnJ2NjY2Fn/3AwEwODzwADgABCAgEPDwAgwIAA/wGrwEBgICAABxgYGDAwYODgcDAwGBgYACYHBwcXHzAjNycnY2NgcHszg9MABsAAKgEBABQBACXAgICAAP8BqcBAYCAgAA8DAApAYEAAHgcHDw8XMjE/NzM4MDCw3wA1AQA6YMDAAP8BqsBAYCAgABkQcP9wEAAdBwcPDwcCAAEQEBGRygANigBkIGBgAP8Bq9hwcCAgABpAYEAAHgcHBwcHAAEBgdHfABABACkBAP8B5+BgYCAgADwDBweB0d8AEwEATwgICAD/AcAgIAAgwMAAG4CAyt8AFpEATAQMCAiYGAgA/wHBPyAAGgEAAd8AAuDAABmAwAAaAQBJBAwMSNiYsJiYGBgA/wHBPyAAFQEB0QAF+PgAGcDgABoBAEgEDEjY2LCwoLCwsJgQEAD/AbcgIAAIPzgAEAEB0QAIwPgAGYDgABqfAEgETNiwsGBgYGBgsLCQEAD/AbggICAACD84AAoDAALfAAz/ABrAwABhBARM2LBgwMDAwMBg4LAQAP8BuiAgIAAILz8YAAQDAwPfAA//8AAZgM8AYQRM2PBgwMCAgIDAwGCwEBAA/wG7ICAgAAg4ICADA98AE9AAGt4AGoAARQQETNiwYMCA//+AgMBgsLAQAP8BvSAgIAAI/wAx0ABgBARY8KDAgAH//wGAwEBgsAD/AcAgICAAHtAAGcAAYQRM2LBggAAB//8AAYDAwAD/AcQgICAAHPAAGvAAGosACEAAAUBAACVAAALAABAEDFjwYMCAAAKAwAD/AcggICAANeAAGwEAB/8AA0BAACJA/wADwAEAAgEACwQMWPDg4MCAgMAA/wHLIAAb+AAZgAAbAQAGQAAGX18AIEAABcAAAQEBAQAKBARc+PDg4MAA/wHp+BgAGd4AGpEABsAACN9YEAAcQAAHwN0BAQEDAAkEDBhY8AD/Aev4OAAZxAAbAQAEQAAMXwACHBwAFkAACv8BAQMBAAgEBAwA/wHu0AAZgAAbAQAEwAAORxwcABVAAAz/AQEA/wH6wwAZAeAAGosAA0AAEV9BAQABAQEBAQAO3wAN/wABAwD/AfnDABrAAB7fABNfQwMBAQEBAAsBXwAPv7MA/wH6wwAZgAAdQAAWW0MDAwEAC18A/wIMwwAawwAagAFfABhfQwABAQEACFkA/wINwwAawwAbQQAb30EBAAdBAP8CD8MAGYAAGsBZAB5AAAUB3wD/Ag/DABrjABbAwAABQQAl3wD/AhDBABrDABPAwAAEWQAf/wAEXwD/AhLAABmAAP8CUcAA/wJrwAD/Am3gABiAAP8CUuAA/wJq/8AA/wJqwcAA/wJq4QD/AmvhAP8Ca8EA/wJrwAC9QMBgQEBgYwAyQOBgQGBjYwD/AW7AAL1AQGBAQGBjADJAYGBAYGNjAP8CLEBAYEBAYGAAMkBgYEBAYGAA/wFtwQAagACjQEBgQEBgYAAyQGBgQEBgYAD/AW3BABqDAKNAQGBAQGBgADJAYGBAQGBgAP8BbcAAGRjTAHQQ//////8AJ2BgQEBgQEBgYEBPAC5gQEBgYEBAYGBAAP8BbMFAABcBOQB1//8AK3BwcGBgYGBgcFBfAC5wUGBgYGBgYHBQAP8BbGBgYGAAFQFZAHb/ACsQkDAgYKDgIDAQmAAuERAgIGBgICAwEQD/AWxgYEBgABaAAHb//wAE//////////8AHvnx8eHh4OHg8PD5AC7w8ODg4ODg4PDwAP8Ba8BAQGBgABbAAHzgwMHDw8Pjw8PD0fj4wMDA8PDgwMDAwODAgAICAoKCAoKAgYGBgYGBgYGBgYGBAQGBgQACA4OAwODg2MDA8PDwwMDY4MHBwcHh4cHBwcDgwAADAgICAgICAgAVwODgwMDA8PDwwMDA4MHDw8Pj48PDw+AA/wFOwEBAYGAAFtAAeRwAA4AACBA4GAAPAwADgICAgICAgICAgICAgICAAAMDAwMDAwACYHBAQEBAQEBAcGAAQBAwAP8BTvBAQGAAkRgAAoCAABgDBwcHABUDAgIDAAJgcGBgYGBgYGBwYABBMAD/AU3wcEBAYAAWwAB6GAABwMAAGQcHBAcAFQMDAwMAAiAgICAgICAgICAgAP8Bj/BAQEBgABbAAHoYAAHAABoDBwcHABYDAAQgICAgICAgICAgIAD/AY/wQEBgYACRH4AAHAMDAP8BtsBAQGBgAJGPgAD/AdP/4EBAYACSBwD/AdTwYGBAYACSHwD/AdTgQGBgYAAVwAB8PwD/AdTgABnAAHx8AP8B0oDAwAAUgMDg4OCAAHxkAP8B0cCAABaAwACAZQD/AdHAgAAWgMAAgH8A/wHRwIAAFoDAAIB/AP8B0cCAABaAwACAZQD/AdHAgAAWgMAAgGQAQUAANkAA/wFYwIAAFoDAAIB8ABjw8AAlEP//EAA0EP//EAD/AVbAgAAWgMAAgD8AFxD//xAAJBD//xAANBD//xAA/wFWwIAAFoDAAIAfABhgYAAJAQEAHEAANkAA/wFYwIAAFoDAAIA4OBgAIQEBAP8BrMCAABaAwACBGBgA/wHPwIAAFoDAAP8CUsCAABaAwACFQGBgICAgICAwEBAQAP8BwcCAABaAwACFYH9hMTExODw/EBAYAP8BwcCAABaAwACFQHFhISEhITAYEBAYAEdgwIAA/wF3wIAAFoDAAIVAeSEhISEhMBwcEBgAHQICAAQHBwAEAgAXAQABBAgYMGAADQEBAP8BasCAABaAwACA4AAEQH8lISEhITAcHBAQAB0DAwMDAwMHBwMDAwMDABgGBAD/AXAfHzgwMDgfH4+A4ODgwIAAFoDA4ODggIMDAwExMQEBAQBz4AAEQG0hISEhIRAQEBAYAB0DAwADQHBwAAQDAgAHAQ8PDwArAQACAQD/AUkBAQEBAArAwAAgw8MCAwMACAcEBwBtwAAERH8lISEhITAQEBAYABweHx8eDh5+/n4eHh4eDx8ABgEBDwcALQEBAQD/AUkBAQEAC8DAACDAwwIDAwAIBwcHAG3DAARAYSEhISEhMBAQEBAAHB4fGgAJHgsfAAYBAAEPBwAtBwcBAwEA/wFG/wABAQAvAwMDAHnjAARAYSEhISEhMBAQEBgAHB8fAAwfAAYBAAEHAC8HAAEDAwMAbQgYHxAQMDAgIGBgQHDw8ODgADHg4HAwMAAtQN8AXGBgAAT/wAA+wABtwwAEQGEhISEhITAQEBAYABwfABQBAAEHAC8HAAIDAwBtCBgfEBAwMCAgYGBAcPDw4OAAMeDgcDAwAC4BXwBZYOD//wAD/+DAAD3A4P//AGvDAARAfyUjISEhMBAQHBAAMAMDOD8ALwcAAgEDBwYEDAgIGBgQAGQIGB8QEDAwICBgYEBw8PDg7AAx7OBwMDAALwFZAFdg5P////j///AAP8Dg///v/wBp4wAEQG0hIyMhIRAQGBwYADADAzh/AC+HgMBAR2cmLCw4GBgYEABkCBgfHx8/Pz8/f39ff/////8AMezgcDAwADFB3wBV////4PDwwPDwAEHA4ODg+ABo4wAEQH8lISEhITAUHBwYADEBMD8ALwcAAgMDAwBsCBgYEBA/Pz8/f39ff//+5uwAMezgcDAwADJB3wBV//Dw4MDAgIAAQ8Dg4PDwAGbDAARAcSEhISEhMBwcHBgAMQEAAQcALwcAAQEDAwBtCBgYEBAwMCAgYGBAcPDw4OwAMezgcDAwACtgAAFgYAAFXwBU//DAQMDAgIAARMDg4OD4/wBk4wAEYH9hMTExMTA/EBwQABMBAQAcAQABDwcALQcHAQMDAG4IGBgQEDAwICBgYEBw8PDg7AAx7OBwMDAAK2AAA2BgAFbf/8DAwMDAgABIwODg4O8AY+EABGB/YDAwMDg8PxAQGAAxAQEPBwAtBQUBAQB7MDBw4OwAMezgcDAwADFgYABS//nYgICAgICAAEvA4OD//wBhwEBgYGBAYWAgICAgIDAQEBAAMQEBDw8PACsBAQB+MDBw4OwAMezgcDAwACp/AAjgagBP+/v4uAABgICAAE/A8PDhfwBfyFhQcGAAAQEAPQ8PDwcAqjAwcODgADHg4HAwMAApYwBY//v7idPQgABQCAgI4OAAAj9/AF3gQEBgYAABAQEASgMGBAgYAA8BAIgDAwMzM3Pg4AAx4OBwMDAAKAN7AFb/+/u5gwMB4OAAUQgIDAAEAT8AXOBAQGBgAFEQMGDAAJUDAwIyM3Pg4AAx4OBwMDAAKAMAV/u7m4MBAwAB4ODAABkBABwBABsMHx8ABAEAW8BAQGBgAFWAAJQDAwIyM3Pg4AAx4OBwMDAAJwNjAFeJgwMABcDAAApAAA0BAAEBABwBAA1AAA0fHwBg8EBAYGAAJgEAEQEAsQMDAzMzc+DgADHg4HAwMAAnA38AVwMBAQAQEP//EAApAQAMEP//EABu8EBAYGAAJgEHABABALQwMHDg4AAx4OBwMDAAJ2MAaxD//xAAK4AAChD//xAAbvBAQGBgACYBDQAPBA0AmhERAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBMTFx4eEAMeHhcTExAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAR0cfwBsQAAswP//gIAACUAACGBgQABk8EBAYGAAJgEZABAZAJkQ//8BAQEBAQEBAQEBAQEBAQEBAQEBAAnh//////////////////////////////Dw8PDw/////////////////////////////+HhcTExAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAR18AJcBAQFAf//w0ICAAA9gf39wQABj4EBAYGAAJhEQABARAJkQ//8ABwEBAQEBAQEADuDAgICCgoKCgp+/v4CAgIDA4MDAgICAgLCwsICAgIDA0PjYgICAgICCgoKCgoKCgIDA4OBwMDAAJAEBZwCXAQFBYWFff1/fwMCAgAAMIGNzeXhAQABhyFhQcGAAJiEAESEAmhERAAgBAQEBAQEADuDAgAANQGDAwICAAAeAgMDQeFgADYDA4OBwMDAAFAICAA4BbwBZQEAAPQEBQWBgQEFDX19Q0MCAgIAACCAxMyNnaXxgQAAEQEAAWshYcHBgAAIHBwcAIWEAEWFAAJkBAQEABgEBAQEBAQEADuDAgAANQGDAwICAAAeAgMDAYEAADYDA4OBwMDAAFAICAA4BfwBZQGAwADsBAQFhYGBhYUFBQVBQX9/AwICAAAUgMDEhISMjYWFgQEAAATBgQABa4EBg4OAAAQMHBAcDACDAABLAAJkBAQAIAQEBAQEBAB5AYMDAgIAAB4CAwMBgQAAoCwsADhkAWmBwPz8AOgEBITAxISEhYWFhQUFBX19/////gAADODkxISEjIyNhfWFgfz9zYwBa8ODg4OAAAQMHBAcDACCBABEBgQCZAQEALEBg///w4MDAwMDAwMDg8P//YEgICAwfHwAiCQ8PAwANfwBaIDAwADsBATE/OSEhISEhYWFjQ0NBU19//wADOD89MSEhISMjIyNhfXxwdz8AWsBAQMDAAAIHBwcAIQEAEgEAmQEBAQArQGD//8DAwMDAwMDAwMDA//9gSAgIDB8fACIJDw8LAGdgICAAPjA/OTkhISEhISMjY2NhQWB/fwACEBAfHRwxMSEhIyMjI29tfXd/ZwBZwUBAwMAAOQEAmQEBAQArQGDAwICAAAeAgMDAYEAAKAsLAA1/AFogMAA+IDA8PDgxMTEhISMjIyNhYWB/QAACGBAQEBwYGDExISEjIyMjfX1/YwBZw0BAwMAAHwEBALIBAQBnAgIABYAAYSAwAD8wICwoICAwMDExIyMjISEgcH8AAxgYHBwQGBgYMTEhISMjIyFhf3EgAFjDQEDAwAAfAQEAsgEBAG0g//8gAARnAFogMABAMDAwICAgIDAxMTExISE5P38ABRwcHBAQGBgZMTEhISMxMWBwMABYw0BAwMAA0wEBAG0g//8gAARgAFkwIABDMDAwMCAgICAwMTk5Pz8ABxwcGBAQGBgYMTEhITEwIAABMDAAV/NgYODgANMBAQBugAAFYABaIABHMDAwMDw8KCA4Pz8ACRgYEBAYGBwcMTk5IAADMABXw0BAwMAA0wEBAHRgAFkwAEswPDw8PCAwIAAKGBgYEBAcHD09KCAABDAAVsNAQMDAACOAgIAAEwGAgACXAQEAOQMDADl/AFggAE4wODwwIAANGBgQEBwfPyAABjAAVcNAQMDAACSAgMEAEoGAAJgBAQA5AwMAOmB/AFUwAFIwMAAOGBgYHBwYAAgwAFTDQEDAwAAmAQARAQEAmQEBAQA4AQEALAICAA5hYQBSIABlGBgQAAowAFPFQEDAwADTAQEBADgBAQAsCwsADgEBYGAATzAAZxgQAAswAFL0YGDg4AAmAQARAQCaAQEAOQEBACsJDw8LAA0BAQACYH//AEswAHYwAFHEQEDAwAAmAQARAQCaAQEAOQEBACsJDw8DAA0BAQAEAWH/AEggMABbAQEAGTAwAFDAQEDAwAAmAQARAQCaAQEAOQEBACwLCwAOAQEABgFhfwBEIDAgAFwBAQEAGTAwIABOwEBAwMAAHwEBAAUBAQAQAQCaAQEAOQEBACwCAgAOAQEACAFhfwBAZiAgIABeAQEBABkwMCNjAEzwQEDAwAAe4MCAAAUBAQAQAQCaAQEAOQEBACwCAgAOAQEAC2BgADxAZi8+OAgICAgAXAEBAQAZMzMjY0AASvBAQMDAAB7gwIAABQEBABABAJoBAQEAOAEBADwBAQANYGAAOUBgLz84GBgYGBgMCAAZEBAQAD8BABc8PmABMzMzYEAAAjAARvBgYODgACYBABEBAJoBAQEAOAEBADwBAQBIQHQ/OBAYEBAYGBgICAAYEBAQEBAQAFEYPz8/P39AAAEwP3AAARAwMCEhJ+ffAEHwQEDAwADTEREADAEBACsBAQA8AQEASGM/PxAQEBAQEBAYGAwEABcwPz8QEBAQEABNID8/NzAxMXBAAAI/AAIQEDEhISfn4wBB8EBAwMAA0hD//wAMAQEBACoBAQA8AQEASGM6MBAQMDAwMBgYGAgMABYwMD8/Pz8wEBAQEBAASBAQPzAwMCEhITBgAAYYOSEhIyPj/wBAwEBAwMAA0hD//wA5AQEAPAEBAEgrOxAQMDAwMDAQEBAYDAABBwYAExAQMDA/Pz8/PzAQEBAQEABEGBAwPzAgICEjIzBwQAAFGBgxISEj4/MAQMFAQMDAAP8BDgEBACwCAgAOAQEASDs7EBAwMDM/MDAYGBgIAAEHDgATEBAQEDAwPz8/Pz8/MBAQAEUYHhAQMCEhIyMhMGAABhg5ISEhI+P/AD/AQEDAwAD/AQ4BAQAsCwsADgEBAEg4MBAwMDAzPzAwEBAYDAABDw8BABQQEBAQEDAwPz8/PzAwAEUYHhwQMCEhISMjMHBAAAUYOCEhIaPj0wA/8ODg4OAA4P8ALQEBACsJDw8DAA0BAQBIOBgQEDAwMDAwMBgYGAwAAQcAGRAQEBAQMD8/MABGEB4eEDAgISEjIzFwQAAFEBgxISAjo+MAP+BAQMDAAOD/AC0BAQArCQ8PCwANAQEASDAYEBAwMDAwMBAQGBgIAAEHABwQEBAQEDAARxgeEBAwICAjIyEwYAAGGDghISGz+/8APsAA/wESAQEALAsLAA4BAQBHMAABGBgQEBAQEBAQEBgIACEQEBAQAEcYEBAQEDAgISMjMHBAAAUQGDEhILv7+AA+0AD/ARIBAQAsAgIADgEBAEcwAAIYGBAQEBAQGBgYCABtGBAQEDAgISMjITBgAAYYMCEhMbno/wA98AD/ARIBAQA3EBAwMBARAQBHIAADGBgYEBAYGBgIAG4YEBAQMCEhISMjMGBAAAUQMDAwMLDA/wACdWAAOfAA/wESAQEANxAQPz8QEQEARjAABhgYGAgIAHAYEBAQMCEhISMjMXBAAAYQMAADgPj4/39gADnwAARAf39AYCAgID8gMAD/AQMBAQA3EBA/PxARAQBGMAB8GBAQEDAgICEhIT9wAAzA8P9/YAA58AAEQH9/Y2NgICA/IDAAHgMADAIA1wEBADcQED8/EBEBAMMQGBAQMCAgMTEwP3BAAAvA4OD/f2AAOPAABEB4fENDQGBhMCAwAB4DAwAJDwMA2AEBADcQED8/EBEBAEUwAH4YEBAQMDAwMCAgAA7g8P9/YAA48AAEQGB4QENAQGF4ODAAHwMPDg4ODg4ODg4PAwDYAQEANxAQPz8QEQEARDAAfxgQMD8wICAAEcDw+P8AOfAABEB4fEBDQUBAeDgwAB8DAwAHAQMCANgBAQA3EBA/PxARGQBEMABQYGAgIAArEBgQEDABAQAS+P8AOuAABEBofEFBQUFBcGAwAB8CAwMBAAQDAwMA2QEBADcQED8/EBE5AEMwMABQICBgICAAKxAAAwEBABLAADv4OAADQHh9QcFBQEFweDgAIAIHBwEBAQMHBwIA2QEBADcQED8/EBE9AEIgMABTYCAgAEDA4MAAPPs4AANAeHnBgcHAQXB4OAAhBgcHhwMHBwIA2gEBADcQED8/EBE5AEI3MACVwODgAD3DAARAaHzBgcHAQXB4OAAiBgeHBwcAMwEAqAEBADcQED8/EBEZAEEvPwCWwIAAPsMABEB4fMDBQUBAcHg4ACMGjw8ANAEBAKcBAQA3EBA/PxARAQBAZz82AAUMHBwcAM3DAARAeHxBQUFBQXBgMAAkzAgANQECAgClAQEANxAQPz8QEQEAAXF5AAYZCQEBAQEBARE9JQAHNT09ACFDPz8ABBgcPDQ0HAgAzOMABEB4fEFBQUBBeDgwACRICAA3BwUBAKMBAQA3EBA/PxARAQACaX0ABD0ZAAEBAQABAQEBATk8JTUAA3l9PR0JAQAiMAAEHD4AAn50HACDQAAJDwA+wwAEQGB8QUFBQGF4ODAADAEAF1gYADgFDwMAogEBADcQED8/EBEBAAMcPDQ0PDwACjg8PDx8eAAFAQAlHBwABnwAgRD//xAABw8fAD7DAARAeHxAQUFgYTAgMAAMAQEAFngYADkLDx4kAKABAQA3EBAwMBARAQADGDw8PBwADRgYEAAqGBw8AAh4AIAQ//8QAAg/AD7DAARAf39gYGEgID8gMAAIAQEAAwEBABUwEAA7HDw4AHH/AC0BAQA8AQEABQgIADsYPD4ACHw8AIFAAAkoeAA9wQADQEB/f0BgICAgPyAwAAgBAQADAQEAFTAwADw4PxAAcP8ALQEBADwBAQAJ8PAAFPDwACEcNgAKPBgAimBwAA7h4eHh4cHh8f39w8DAsLDw4MDg4AAb4AABEP//EAATAQEAAwEBAAQBAQAOMDAAPhAYAJ0BAQBGEP//EAASEP//EAAgHD4ACjwYAIp4cDgAEhDw/3wdAQAHQOAAG8AAARD//xAAEwEBAAEBAAEBAQAUMDAAPwgMAJwBAQBHYGAAFGBgACEYHH4ACDw8GACKIAABOH8AEkBgAA3w8PDw4ODg4ODgYODAwMDAwMDAwMHh4ICAgIAAA0AAFQEBAAEBAQEAFCAgAEEGAgCaAQEAgRh8AAg0PBAAjR+/AAjwACtQ//AQAB0BAQEBAFkDAQCZAQEAcoCAgIAADXgABjw8HACOD/Pw8PDw8PDw8PAAK0BgYAAeAQEA9gEBAHKAwMCAAA58fgACPjwYGACQgICAgICAgICAgAD/AUQBAQBywMDAwAAOHDw0NhwcAP8B4AEBAHLAgIDAAA8cHBwYAP8B4QEBAHKAAAKAAP8B9AEBAP8CagEBAP8CagEBAP8CagEBAP8BL4AA/wE6AQEA/wI8AgAtAQEA/wExgAD/AQoDAC0BAQD/ATOAAP8BCAMALQEBAP8CPAMALQEBAP8BNICAAP8BBgMALQMDAP8CPP8ALQMDABIFAP8BI4AA/wEF/wAtAQEAEgUA/wIpAwAtAQEAEgEAX4AAAoAA/wEFAQEAvwMALQEBAHLAgIDAAP8BxgMALQEBAHLAwMDAAP8BxgMALQEBAHKAwMCAAKaAgICAgICAgICAAP8BFgIALQEBAHKAgICAAKUP9vDw8PDw8PDw8AArQGBgAP8BFgEBAP8BGx+/AAjwAAHwsAAZwICAgICAAAlQ//AQAP8BFQEBAEdgYAAUYGAAuzh/AAv4cAAKYEAADcDAgICAgAAJQWFgAAdAAP8BDgEBAEYQ//8QABIQ//8QALkwOAAM+HAACDh4//8QACHgAAEQ//8QAP8BDQEBADwBAQAJ8PAAFPDwALowAA7wwMDw8MDAwID4+PPzg4fHhgYGAgAb4AABEP//EAD/AQ0BAQA8AQEA0AEDAAg4eAA9wQADQAD/AQ4BAQA8AQEAAxgcHBwYAA8QGBgYALQBAQAJPwA+wwAxAQDgAQEAPAEBAAIYPDwlNTwYAAUBAAMBAAJhfH09PD08EAABAQABAQEAJUAAhQMDAQACAQAGDx8APsMAMQEA4AEBADwBAQABEBk9AAR9YQABAQEBAQEBARkdefkAA38lPRgBAQEBAB5gPz8ABBD//xAAgwEDAAc/P2AAAQ8APsMAAwYEACwDAOABAQA8AQE4PH0ABv18AQEBAQEBGT19AAc9GAEBAB5AQGAwMAAEEP//EACFAQAGMDBgQEAAPuMAAQICBwYDAgAcAQEADAMBAN8BAQA8ARkAP0BgMDAABEAAjSAwYEAAQMMAAwYEAB4BAQAMBwsA3wEBADkDAwABATkAQGAgMACSMCBgAEHDADEHCwDfAQEAOQcfAAEBPQBBIDAwAJAgICAAQsMAMQ4OAN8BAQA5Bx8AAQE5AEIgMACQMCAAQ8MAMQ8PALH/AC0BAQA5Bx8AAQEZAEMwABeAgICAgAB0IABE4wAxBAQAsf8ALQEBADkHHwABAQEARDAAFYCAgMDAwICAAHEwAEXjADIGAN8BAQA5Bx8AAQEBAEQwABSAgMDAQEDAwICAAHAwAEXAADIDAN8BAQA5Bx8AAQEBAEUwABOAgMBAQEBAQMCAgICAgABrMABGwAAyAQDfAQEAOQcfAAEBAQBFMAAMgICAgICAgIDwwEBAYHBwQMCAgMCAgABqMABG8AAyAQDfAQEAOQcfAAEBAQBGMAALgICAwMDA8PDwwEBgYEBAwMDAwMDAwICAAGcgAEfwAP8BEgEBADkHHwABAQEARjAACoCAgMDAQMDAwMDAQEBAQEDAwMBAQEBAwIAAZzAAR/AA/wESAQEAOQcfAAEBAQBHMAAJgIDAQEBAwEDAgMBAQEBAQMDAwMDAQEDAgABmIABI4ABKAQEDBgQPDwcDAwEBALwBAQA5AwMAAQEBAEcwAAmAgMBAQMDAwMDAwAAE4ODg4MDQcEBAwIAAZTAASMAATwIPCQEAvwEBADwBAQBHMAAJgICAwEDAwOBgAAjwYEBgcEBAwIAAZSAASMAA/wESAQEAPAEBAEgwAAiAgIDAwMBgYAAKYEBgcHBAwIAAThAQABQwAEnAAAMQHxgYGBgYGBgYGB8QAP8BAgEBADwBAQBIMAAIgICA8MDAYGAACsBAQGBAwICAAE0QMAAVIABJ4AAEHw8PDw8PDw8PDx8A/wEDAQEAPAEBAEgwMAAHgICA8EDAwAAMwMDAwMCAgABMEDAAFTAgAEngAP8BEgEBADwBAQBIIDAACICAwMDAwAAMgICAwICAAE0QMAAEEAAQMCAAScAAIwEBAO0BAQA8AQEASCAxMQEAB4DAgMDAAAzAwMDAgIAATBAwAAMwMBAADyAgIABJwAAEAwcHBwcHBwcHBwMA/wEDAQEAPAEBAEhiJzMBAAeAwMDAQAAMwEDA8ICAgABKEDAAAzAwEAAQMCBgAEnwAAMQHxwcHBwcHBwcHR8QAP8BAgEBAC4DAwACAwACAwMABQEBAEhiJzcBAAaAgMBgQEBAAArgwEBAcMCAgIAASBAwMAACMDAQABEwIGAASf8A/wESAQEALgMDAwcHBwcDAwAFAQEABAQMBABBQGMzMQAGgIDwcEBAwAAKQEBAQEDAwICAABYDAwASAwMAGxAwMAADMBAAETAwYEAASfAA/wESAQEALgMDBwcFBwcDAwAFAQEAAwwODh4cGAwAPkBgPz8ABoCAwHBgYMDAAAjAQEBAQEBAwICAACUCAgICAB4QMAADMBAAEj8/YEAASfAA/wESAQEALgMDBwUEBAcDAwAFAQEAAgwOHh4+Pj4+DgwAPEBAIAAHgIDAcEBAwMDA4AAEwIDAQEBAQEBAwICAACUDAwMDAB0QMAADMBAAFCBAQABJ8ADk/wAtAQEALgMDBwQEBAcHAwAFAQEAAgQeHj9+fn4/Hg4MADtAAAmAgMDAQEBAwMDAQEBAQMCAwMDAwMDAwMCAgAAlBwYGBwAcEDAAAzAwEAAWQABJ4ADk/wAtAQEALQEDBwcEBAQHAwMBAAQBAQACDh4+fn9/ensfDg4ARYCAgMDAwMDAwMBAQEBAQMDAwMCAgICAgICAACUHBwcHABsQMAADNDAQAGHgAP8BEgEBAC0BAwcFBAQEBwcDAQAEAQEAAQweHj5+f39+ej4ODABGgICAgIDAwMBAQGBgQEDw8PCAgICAgICAAEUQAAQwEABi/wD/ARIBAQAtAQMHBAQEBAQHAwEABAEBAAEMHh4/fn9/fn4+DgBIgICAgICAwHBwQEBAQPCAgAACgIAATDAQAGPwAAMPHwDSAwMAOQEBAC0BAwcFBAQFBwcDAQAEAQEAAQweHj5+fn5/Ph4AToDAwEBAwMDAgICAAE4gMBAAZNgYAAIPBQDSAQEAOQEBAC0BAwcHBAQHBwMDAQAEAQEAAg4ePj5+fn8eDgBOgICAwMCAgICAgIAAbEAASPgYAAIPBwBtAT8gAGIDAwA5AQEALgMDBwcHBwcHAwAFAQEAAgwOHj4+Ph4eDgA8wwATgICAgICAgIAAbeAASNkYAAIPAwBtAT8gAGIDAwA5AQEALgMDAwcHAwMPCwAFAQEABRAeHgoOBAA808MAhsDw8ABHwwADDwUAbQE/OABiAQEAOQEBAC4DAwACBAACAxsABQEBAAcODgQAPuPDAAEDAwIAgMDw4P8AR8MAAw8HAB4BAQBNAT84AGIDAwA5AQEAPAEBAEj/w4MDAwMAeIDAwAAEgPDw/7+/AEbDAAMPAQBrIABmAwMAOQEBADwBAQBJ/8ODAwMCAHjAwMAAAsD///+/v6AARsMAAw8FAB9gYGBgYGBgYGBgYGBgYGBgYGBgYGFhY2NjY2FhYGBgYGBgYGBgYGBgYGBgYGBgYGBgABkIOH84CABkAQEAOQEBACoBABEBAQAHQH9vQAA/38ODAwB6wMDAgM//AAK/oABHwwADDwQAH+DAwMDAwMDAwMHBwcHBwcHBwP/////+/v7+/////8DBwcHBwcHBwcDAwMDAwMDAwOAAGQg4fzgIAGQBAQA5AQEAHAEBAQALAwMBAA8BAQAFQEAAA0AAQN/gwABrAQEADsDAwM8ATMMAAw8FAB/AgIAALMHBAQEBAQEBAQEBAQEBAA8gAGYfHwA5AQEAGwEDAwMACgMDAwMADwEBAANAQAAGQABA/8AAaQEBAQEABgEACMDfAE3DAAMPHwAfgICPACyBgQEBAQEBAQEBAQEBAQB2Hx8AOQEBABwDAwMBAAgDAwMDAAeAAAgBAQACQP8AB8AAQf/AAGkBAQAIAQAFQOHfAE7DACSAAAEPAC2AAAsBAHYBGQA5AwMAHAMDAwMABwEDBwcDAAYg//8gAAYBAUDfAApAAEH/wABoAQEABgEAAQEBAAOAw/8AT8AAJoEAOQEAdgEZADkDAwAcAwcHAwEABgMDAwMDAQAFIP//IAAGQV8ADMAAQP/g4MAAGEAAXIDD0wBQwAAmgQA5AQB2ARkAVwMDAwMDAAYDBwcDAwAHgAAGAVkAD0AAPqC//+DgwAAVEP//EABagMPTAFHgACYBADkBAAcQEABtAREAHIAAOgMDBwcDAAUBBwcHAwEADAFZABH/QAA9oKS///DgwAAUEP//EAACGBgAVYDjwwBS4AAmAQA5AQAEAQcHDx4fHwwEBgMBAQBlAQEAGyD//yAAOAEDBwcHAAUNDw8PAwAMQN8AE0AAPqC/v////4AAFUAAATg4PDw4GABTg+P/AFLAACaBADkBAAEBAQMCBwcPBh8fAGsBAQAbIP//IAA5Bw8PDwAFDg8PDwALQMAAVaC//wAB//+YGAAUODgsbGT8+OAAUYDD/wBT4QAmAQA5AQB2BwcAHIAAOwEPDw8ABQ4ODg4ACUBDAFz7+PgAFDg8dAAF/DwwAE2AwN8AVOEAYAEAdgcHAFkODg4OAAQODg4ACEBDAF//8AATMHh8AAf8PDgACAgIAEHAwN8AVcEAJr0AOQEAdgEBAFABAQEBAQEBAQEPDw8FAQEBAQcHAQEBAQADA0P/AGHAwMAAEDB4fAAJbDw4AAcYGBgICAgAPeD/AFbBACa/ADkBAHYBAQBQAQEBAQEBAQEBAQcHBwEBAQEBAQEBAQEAAwMAYv/9AAH/wMAADnhsAAp0LDgABxgZGRkYGAgIADiAwMD9AFfhACa/ADkBAHYDAwACHxAAZkIAZ+/hAA14TAAKdCw4AAYwODs7GRkZGBgAN8DA/wABwP0AVuEAJrAAOQEAdgMDAAIfEABn7wBo2cEAC3hMAAp8PDgABhgfOzMzMzk4ADbD498AA8AAV8EAIPj4AASwADkBAHYBAQACDABoQwBp//HAAATw4AADeGwACnw4AAcYGhsbGxs/OAA0w8PbAF3hACB4+AAEsAA5AQAiAQBTAwMAAggAaAFfAGrZwcAAAvDwAAM4eHwACRgACAgICAgaGx8YACVg8GAACsPD8wBf4QAmsAA5AQAhAQEAUwMDAAIIAGkBAGzrwPDwAAU4ePgABzgADQgICAAlEHD/cBAABjjYw98AYcBAYGBgACK/ADkBACACAwBUAQEAAggAaAEDXwBt9/AABjDw+AAFfDgAAwEBAQAkAQEBAApgAAj4+P8AYshYUHBgACK/ADkBAB8HAwBVAwMBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAwBu/9jAAAbA+Px8dGw8OAACAQEBAQEAIwEBAQEAEMD//wBk6FhQcGAAHwEBIL0AOQEAHgcHAQBVAwMBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBA0MAb/DwwAAFODgsPDgYAAMBAQEBAQAiAQEBAQEADvDw/wBm4EBAYGAAICBwcAA5AQAdBg8HAMQBAQNfAHD40AAFODgYGAAFAQEBACQBAQEADcDw8ABowEBAYGAAITAxADkBAB0eHgDFAQEAAUMAcv/BADQBAAzA8P8AavBAQGBgACIBADkBABw/HBAAyAFfAHLB4MAAPYDA/wBs8EBAYGAAIgEAOQEAGxg/CABwBABYAUAAdOAAPMDg/wBt8EBAYGAAIgEAOQEAGgQMAM1AAHP9ADzAAG/AQEBgYAAWAQEBAQAIAQA5AQAaBgBsBAAMBABTCBwA/wEg4EBAYGAAFgEBAQEACAEAOQEAGQMAtAQADAQADAwcSABxQQA+wABu4EBAYGAAFgEBAQEABoAAAQ8ALYAACwEAGAEBAE8BAH8IAAHfAHABAQEAPAEAbshYUHBgABYBAQEBAAaAgI8ALIGBAQEBAQEBAQEBAQEBAGcDAwMDAwAYBAASBAAHBAAMBAA+XwBvAQEBAQA8AQEAbeBAYGBgABYBAQEBAAbAgIAALMHBAQEBAQEBAQEBAQEBAGcDAgICAwMASgQADAQABgQAEgQADd8AbcAAAQEAQMAAbOAAJODAwMDAwMDAwMDAwcHBwcHBweHk4ODg4ODg4ODg4OLgwcHBwcHBwcHAwMDAwMDAwOAAcwMDAgICAwB/WAD/AR3AACRgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgYGBgAHMCAwMDAwAwBAASBAA9XwCwwAD/ATQCAEwEABIEACUYABBZQQBaaBkEAEB5gQD/AbtfAA3fQQEAW/mbnQBA/eEA/wHH30sBAF3//+cAQJ//AP8CJ////wBA//8Aax8A/wJrPwD/Al3/AA18AB1AAP8CP//+AAxkABsQcP9wEAD/Aj0B/v4AC2UAGxBw/3AQAAMBAQD/AkZ/AB1AAP8CTX8A/wJrZQD/AmtkAP8Ca3wA/wJrPwD/AmsfAP8Cazg4GAA4AQAeQAD/AhIYGABVEP//EAD/AmgQ//8QAP8CECAgILDggICAgIDAgICAgIDAgICAgIDAgICAgIDAgAA8QAD/AhEwMHAAGwEBAQEBAQEA/wJlAQADAQEBAP8CQ////wBWAQcHAQD/AhEgAFcHBwA9AQD/AdQwMCAgIABSAQMDAwMDADYBAQEBAQEBAQEBAQEA/wIkAQMDAwMDAP8CZgEDAwMDAwD/AmYBAwMDAgMAJQEBAQEA/wI9AQMDAwIDACQBAQEBAQEA/wI8AQMDAwIDACQBAQMBAQEA/wI8AQMDAwIDACQBAQMBAQEA/wI8AQMDAwIDACQBAQEBAQD/Aj0BAwMDAgMAJAEBAQEA/wI+AQMDAwIDAC0BAP8COAEDAwMCAwAsAQEA/wI4AwMDAwIDACwBAQD/AjgDAwMDAgMALAEBAP8COAMDAwMCAwArAQEBAP8COAMDAwMCAwArAQEBAP8COAMDAwMCAwEAKgEBAQD/AjgDAwMDAgMBACoBAQEA/wI4AwMDAwMDAQApAQEBAQD/AmgBAQEBAP8CaAEBAQEA/wJpAQEBAP8CaQEBAQD/AkBgICAgICAgICAgICAgODggICAgICAgICAgYAAPAQEBAP8CQGBgYGBgYGBwcGBgYGB4eWFhYWFhYWFhYGBgAA8BAQEA/wIFAQGBgICAgICAgICAgICAgICAAA6AgICAgICAgICAgICAgICAAAvgABjgAAIBAQEACwEBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAQD/Ae8BAYEALIAAC8AAGMAAAQEBAQEBAAoBAQEBAQEBAQEBAQEBAQEBAQEBAQEBAP8B8QMBAQEALAEBAQEAB4AAGIAAAQEBAQEBAQALAQEBAQEBAQEBAQEBAQEBAAYGAP8B7wMBAQEALAEBAQEAB4AAGIAAAQEBAQEBAQEABwQEBAQEBAEBAQEBAQALBhYA/xhC'}
//@@ regards.js
'use strict'
// Les regards. Dehors non plus, rien ne reste devant le chevalier : ni le dos d'un panneau d'affichage, ni la toile de l'estrade, ni une enseigne d'étal.
// Les murs avaient leur règle (regard.js) ; tout le reste de la ville a été relevé une fois pour toutes, par carreaux de vingt centimètres (regards-ville.js, écrit par outils/regards.cjs).
//  · Un grand panneau arrête l'œil comme un mur : il passe devant, ou glisse du côté où la vue s'ouvre.
//  · Un poteau, une lanterne, une enseigne : quand on s'arrête, l'œil se décale doucement, juste assez. Un doigt, un pouce sur la manette ont toujours raison : il attend que l'on remarche.
// Rien à la carte graphique : quelques dizaines de lectures dans un petit tableau.
const regards17={on:true,carte:null,pans:null,glisse:null,court:0} // court : le recul accepté à l'arrêt, dans un recoin
{
 const O=regards17,D=regardsVille17,BAS=.9,ETAGE=.3
 // ---- La carte ----------------------------------------------------------------------------------------------------------
 const lettres='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/'
 const octets=s=>{const T9=new Uint8Array(128);for(let i=0;i<64;i++)T9[lettres.charCodeAt(i)]=i;const n=s.length,fin=s.endsWith('==')?2:s.endsWith('=')?1:0,B=new Uint8Array(n/4*3-fin);for(let i=0,j=0;i<n;i+=4){const v=T9[s.charCodeAt(i)]<<18|T9[s.charCodeAt(i+1)]<<12|T9[s.charCodeAt(i+2)&127]<<6|T9[s.charCodeAt(i+3)&127];if(j<B.length)B[j++]=v>>16;if(j<B.length)B[j++]=v>>8&255;if(j<B.length)B[j++]=v&255}return B}
 O.lire=()=>{
  const {nx,nz}=D,L=octets(D.ville),C=new Uint8Array(nx*nz);for(let i=0,c=0;i<L.length;){if(L[i])C[c++]=L[i++];else if(L[i+1]<255){c+=L[i+1];i+=2}else{c+=L[i+2]<<8|L[i+3];i+=4}}
  // Les grands panneaux : des carreaux pleins de la poitrine au sommet du heaume, qui se touchent sur quatre-vingts centimètres au moins.
  const B=new Uint8Array(nx*nz),vu=new Uint8Array(nx*nz),plein=c=>(C[c]&14)===14;for(let c0=0;c0<C.length;c0++){if(vu[c0]||!C[c0]||!plein(c0))continue;const F=[c0];vu[c0]=1;let x0=1e9,x1=-1,z0=1e9,z1=-1
   for(let i=0;i<F.length;i++){const c=F[i],x=c%nx,z=(c-x)/nx;x0=min(x0,x);x1=max(x1,x);z0=min(z0,z);z1=max(z1,z);for(let u=-1;u<2;u++)for(let v=-1;v<2;v++){const X=x+u,Z=z+v,q=Z*nx+X;if(X<0||Z<0||X>=nx||Z>=nz||vu[q]||!plein(q))continue;vu[q]=1;F.push(q)}}
   if(hypot(x1-x0+1,z1-z0+1)*D.pas>=.8)for(const c of F)B[c]=1}
  O.carte=C;O.pans=B}
 const pris=(x,z,y,B)=>{const i=floor((x-D.x0)/D.pas),k=floor((z-D.z0)/D.pas);if(i<0||k<0||i>=D.nx||k>=D.nz)return false;const c=k*D.nx+i;if(!(B?B[c]:O.carte[c]))return false;const h=floor((y-ground(x,z)-BAS)/ETAGE);return h>=0&&h<8&&(O.carte[c]>>h&1)===1}
 const dehors=()=>O.on&&outside&&roam.active&&!roomNow&&!pastime // la pêche, la joute, une scène : elles ont leur propre œil
 // ---- Un grand panneau : à quelle distance du chevalier ? ------------------------------------------------------------------
 O.panneau=(h,p,want,tx,ty,tz)=>{
  if(!O.carte)O.lire();const u=cos(p),A=toTown(tx,tz),E=toTown(tx+sin(h)*u*want,tz+cos(h)*u*want),y0=a.floor+1.66+.62*high,y1=ty+want*sin(p),n=Math.ceil(want/.13)
  for(let i=4;i<=n;i++){const s=i/n;if(pris(mix(A.x,E.x,s),mix(A.z,E.z,s),mix(y0,y1,s),O.pans))return max(.8,want*s-.24)}
  return 99}
 {const avant=portee;portee=(h,p,want,tx,ty,tz,n,e)=>{const r=avant(h,p,want,tx,ty,tz,n,e);return dehors()?min(r,O.panneau(h,p,want,tx,ty,tz)):r}}
 // ---- Le reste : combien de points du chevalier sont cachés, vus de là ? Le heaume compte double. ----------------------------
 const vises=[[0,1.66,2],[0,2.02,1],[-.34,1.62,1],[.34,1.62,1],[0,1.2,1]]
 O.cache=(h,p,R9)=>{
  if(!O.carte)O.lire();const u=cos(p),ty=a.floor+1.217+.62*high,[X,Z]=cadre(a.x,a.z),E=toTown(X+sin(h)*u*R9,Z+cos(h)*u*R9),P=toTown(a.x,a.z),y1=ty+R9*sin(p),dx=E.x-P.x,dz=E.z-P.z,l=hypot(dx,dz)||1,n=Math.ceil(l/.15);let s9=0
  for(const [c,y,w] of vises){const x=P.x-dz/l*c,z=P.z+dx/l*c;for(let i=5;i<n;i++){const s=i/n;if(pris(mix(x,E.x,s),mix(z,E.z,s),mix(a.floor+y+.62*high,y1,s),null)){s9+=w;break}}}
  return s9}
 // ---- S'arrêter, et voir -------------------------------------------------------------------------------------------------
 let repos=0,X0=0,Z0=0,lacet=0,juge=0,vitesse=0,tenue=false
 const glisser=d=>{
  const bouge=hypot(here.x-X0,here.z-Z0),pousse9=abs(angleDiff(yaw,lacet))>.002;X0=here.x;Z0=here.z
  if(!dehors()||sheet||speech||pastime||veiled||efface9){repos=O.court=0;O.glisse=null;tenue=false;return}
  if(fingers.size||pousse9&&bouge<.2*d&&!versant&&repos>.1){tenue=true;repos=O.court=0;O.glisse=null;return} // on regarde soi-même : l'œil n'y touche plus
  if(bouge>.35*d||versant){repos=O.court=0;O.glisse=null;if(bouge>.35*d)tenue=false;return}
  if(tenue)return;repos+=d;if(repos<.4)return
  if(O.glisse===null){
   if(t<juge)return;juge=t+.35;if(O.cache(yaw,pitch,reach)<3)return
   // Le plus petit pas de côté d'où l'on voit tout. Entre deux étals, mieux vaut voir de plus près que ne rien voir : l'œil accepte alors un recul plus court, le temps de l'arrêt.
   const want=voulu(),ty=a.floor+1.217+.62*high,[X,Z]=cadre(a.x,a.z);let mieux=2.6,cap=null
   for(let k=1;k<=14;k++)for(const s of [1,-1]){const h=yaw+s*k*.1,L=portee(h,pitch,want,X,ty,Z,16,.3);if(L<2.3)continue;const n=O.cache(h,pitch,L);if(n>1)continue;const q=n*.5+max(0,min(want,3.6)-L)*.8+k*.06;if(q<mieux){mieux=q;cap=h;O.court=L<3.6?L:0}}
   if(cap===null)return;O.glisse=cap;vitesse=0}
  const e=angleDiff(O.glisse,yaw);if(abs(e)<.012){O.glisse=null;return}
  vitesse=min(1.05,vitesse+d*2.4);yaw+=Math.sign(e)*min(abs(e),d*min(vitesse,abs(e)*3.2+.05))}
 // La carte se lit en entrant en ville, sous le voile, et pas au milieu d'une marche.
 {const avant=roam.enter;roam.enter=(...x)=>{const r=avant.apply(roam,x);if(!O.carte)O.lire();return r}}
 {const avant=longeMur;longeMur=d=>{if(O.court&&repos>0&&!fingers.size)versant=serre=0;else avant(d);glisser(d);lacet=yaw}}
}
//@@ cabine.js
'use strict'
// La cabine. Devant un marchand, on vient voir une pièce : elle doit être là, entière, bien en face, et rien ne doit passer devant.
// L'œil se recule et prend une longue focale ; ce qui le sépare de ce que l'on regarde, toile d'étal, poteau, guirlande, n'est tout simplement pas dessiné. Il choisit aussi le côté où rien ne touche le chevalier.
// Lui n'est jamais entamé : ni le museau de son heaume, ni son cimier, ni ses mains, si loin qu'ils viennent vers nous.
// Chez le forgeron, c'est l'arme que l'on vient voir, et au rayon des écus, l'écu : la pièce seule, en grand, que le doigt fait tourner. Un bouton la montre portée.
// Le reste se cadre sur ce que l'on choisit : la tête pour un heaume, tout le corps pour une armure, le dos pour une cape, au milieu de la place que la fiche laisse libre.
const cabine19={on:true,s:0,loin:6.6,porte:false,tour:0,tangue:0,oisif:9,libre:null,groupe:null}
{
 const K=cabine19,dom=!R.software&&typeof document.createElement==='function'&&!!document.body
 // y : le milieu de ce que l'on regarde, au-dessus du sol ; h et l : ce qui doit tenir dans la place libre ; r : ce que l'on garde devant lui, tout le reste est écarté
 const plans={armure:{y:1.17,h:2.62,l:1.9,r:1.25},heaume:{y:1.77,h:1.46,l:1.42,r:1.05},cimier:{y:2.02,h:1.52,l:1.42,r:1.05},cape:{y:1.13,h:2.55,l:2.0,r:1.25},blason:{y:1.02,h:2.0,l:1.75,r:1.25},ecu:{y:1.16,h:2.62,l:2.2,r:1.5},lame:{y:1.30,h:2.9,l:2.3,r:1.6},arme:{y:1.34,h:3.0,l:2.3,r:1.7},lance:{y:1.62,h:3.7,l:2.4,r:1.7},corps:{y:1.17,h:2.74,l:2.0,r:1.25},monture:{y:1.36,h:3.1,l:3.05,r:2.7},tete:{y:1.96,h:1.62,l:1.45,r:1.05},compagnon:{y:1.12,h:2.5,l:2.35,r:1.8}},pieces=['lame','arme','ecu']
 const marge={rencontre:2.4}
 // Le miroir : la tête et toute sa coiffure, si haut ou si bas qu'elle aille ; de tout près pour les traits ; le torse pour le corps.
 const visages26={tete:{y:1.70,h:1.36,l:1.30,r:1.15,tombe:true},traits:{y:1.62,h:.92,l:1.10,r:1.05,serre:true},corps:{y:1.27,h:1.94,l:1.80,r:1.25}},visage26=()=>{const v=typeof psyche==='object'?psyche.vu:'';return v==='corps'?visages26.corps:['yeux','sourcils','nez','bouche','marques'].includes(v)?visages26.traits:visages26.tete}
 const vaut=()=>K.on&&!!sheet&&sheet.turn!==undefined&&!sheet.fixe&&!R.software&&!(typeof reflet13==='object'&&reflet13.on), // dans la barque, l'œil a sa place, juste au-dessus de l'eau : il y reste
  seule=()=>vaut()&&pieces.includes(sheet.tab)&&!K.porte
 // Une grande page (la teinture, l'emblème, la penderie) dit par son recul ce qu'elle montre : une tête, un corps, un cheval. Les bêtes sur leur tabouret gardent leur propre cadrage.
 const plan=()=>{if(!vaut()||!K.libre||marge[sheet.tab])return null;if(sheet.tab==='visage')return visage26();const p=plans[sheet.tab==='dragon'||sheet.tab==='parure'?'compagnon':sheet.tab==='arme'&&a.weapon==='spear'?'lance':sheet.tab];if(p)return p;if(!sheet.large)return plans.corps;const z=sheet.zoom/(sheet.libre?.k||1);return z<3.7?null:z<4?plans.tete:z>6?plans.monture:plans.corps}
 // ---- La place que la fiche laisse libre ----------------------------------------------------------------
 K.mesurer=()=>{if(!dom)return;const r=$('#boutique')?.getBoundingClientRect?.();if(!r?.width){if(K.libre){K.libre=null;poser()}return}const W=innerWidth,H=innerHeight;const F=r.left>W*.15?[0,0,r.left,H]:r.top>H*.24?[0,0,W,r.top]:null;if(F?.join()!==K.libre?.join()){K.libre=F;poser()}}
 // ---- Le côté dégagé ------------------------------------------------------------------------------------
 // De ce côté-là, jusqu'où rien ne touche le chevalier : une colonne large comme ses épaules, du genou au front. La toile au-dessus de sa tête ne compte pas.
 K.devant=(Y,max=1.6)=>{const sx=sin(Y),sz=cos(Y),{x:X,z:Z}=K.marche||a;for(let r=.55;r<max;r+=.12)for(const u of [0,-.42,.42]){const p=toTown(X+sx*r+sz*u,Z+sz*r-sx*u);for(const y of [.55,1.2])if(!clearView(p.x,p.z,a.floor+y,.04))return r
   if(pres(p.x,p.z).some(s=>!s.tall&&horsDe(s,{x:p.x,z:p.z},.04)))return r+.35}
  return max}
 // Au large, on garde un bon mètre devant lui, son compagnon compris. Serré entre deux étals, on coupe juste devant sa cuirasse.
 const serrer=()=>{const v=roomNow?9:K.devant(sheet.yaw,2.4);K.garde=v>=2.39?9:clamp(v-.05,.45,.74)}
 K.choisir=()=>{ // le plus près de la vue prévue ; un seul obstacle au bord vaut mieux que de tourner le dos à l'étal
  const Y0=sheet.yaw;let best=0,mieux=-1e9;for(let i=0;i<24;i++){const e=(i%2?1:-1)*Math.ceil(i/2)*PI/12,v=K.devant(Y0+e)-.24*abs(e);if(v>mieux+.03){mieux=v;best=e}if(!i&&v>=1.59)break}
  sheet.yaw+=best;sheet.turn+=best}
 // Il s'avance jusqu'à la place marquée devant l'étal : là, rien ne le touche, et l'on voit le marchand derrière lui. Si quelque chose lui barre la route, il reste où il est, et l'œil s'arrange.
 // Et il sort de sous la toile, d'un pas ou deux : un panache, des cornes ou un croissant de lune ne la crèvent pas.
 const abri=(x,z)=>auvents.some(q=>{const X=x-q.x,Z=z-q.z,y=ground(x,z)+2.35;return y>q.y0&&y<q.y1+.6&&abs(X*q.c-Z*q.s)<(q.w||1.72)+.34&&abs(X*q.s+Z*q.c+(q.w?0:.17))<(q.d||1.12)+.34})||stores.some(q=>{const [u,v]=chez(q.phi,x,z);return v<0&&v>-2.6&&abs(u)<(q.w||5.6)/2+.3}),libre9=(x,z)=>!pres(x,z).some(q=>!q.tall&&horsDe(q,{x,z},.40))
 const avancer=()=>{const s=!roomNow&&!sheet.shop?.mine&&shops.find(s=>s.id===sheet.shop?.id),L=s?hypot(here.x-s.x,here.z-s.z):9;if(!(L<3.4)){K.marche=null;return}
  const w=toWorld(s.x,s.z),Y=gateAngle+sheet.shop.facing+PI;let p={x:w.x,z:w.z};for(let d=0;d<1.25;d+=.1){const x=w.x+sin(Y)*d,z=w.z+cos(Y)*d,q=toTown(x,z);if(d&&!libre9(q.x,q.z))break;p={x,z};if(!abri(q.x,q.z))break}
  const q=toTown(p.x,p.z);K.marche=hypot(here.x-q.x,here.z-q.z)>.12?{...p,t:0}:null},marcher=d=>{
  const m=K.marche;if(!m)return;const dx=m.x-a.x,dz=m.z-a.z,L=hypot(dx,dz);if(!sheet||L<.02){K.marche=null;return}if((m.t+=d)>1.2){K.marche=null;aim();return}move(a,atan2(-dx,-dz),min(L,d*max(1.6,L*6)));here=toTown(a.x,a.z);a.floor=ground(here.x,here.z)}
 {const avant=direct;direct=function(d){avant(d);if(vaut())marcher(d)}} // après le relevé de sa place, avant de l'animer : ses jambes font les pas
 {const avant=aim;aim=function(...x){avant(...x);if(!vaut())return;if(K.fiche!==sheet){K.fiche=sheet;K.porte=false;K.tour=K.tangue=0;K.oisif=9;K.libre=null;avancer()}if(sheet.tab!=='rencontre'&&!roomNow)K.choisir();serrer();K.mesurer();poser()}}
 // ---- La pièce seule --------------------------------------------------------------------------------------
 // On reprend exactement ce que le chevalier a en main ou au bras : mêmes formes, mêmes matières, même teinture.
 let G=null,quoi='',boite=new T.Box3(),milieu=V(),taille=V();const bX=V(),bY=V(),bZ=V(),M=new T.Matrix4(),Q1=new T.Quaternion(),axe=V()
 const source=()=>sheet.tab==='ecu'?a.shield:a.sword.children.find(o=>o.visible&&o.userData.forme)
 const garnir=()=>{
  const S=source();if(!S){if(G)G.visible=false;return false}
  const L=[];S.updateMatrixWorld(true);S.traverse(m=>{if(!m.isMesh||m.isSkinnedMesh||!m.visible)return;let p=m.parent;while(p&&p!==S){if(!p.visible)return;p=p.parent}L.push(m)})
  const cle=L.map(m=>m.geometry.uuid+(m.material.uuid||'')+m.material.version).join();if(!G){G=K.groupe=new T.Group();G.name='cabine';G.userData.vivant=true;G.visible=false;world.add(G)}
  if(cle===quoi)return L.length>0;quoi=cle;G.clear();boite.makeEmpty();const inv=S.matrixWorld.clone().invert()
  for(const m of L){const c=new T.Mesh(m.geometry,m.material);c.matrixAutoUpdate=false;c.matrix.multiplyMatrices(inv,m.matrixWorld);c.castShadow=c.receiveShadow=false;c.frustumCulled=false;m.geometry.boundingBox||m.geometry.computeBoundingBox();boite.union(new T.Box3().copy(m.geometry.boundingBox).applyMatrix4(c.matrix));G.add(c)}
  boite.getCenter(milieu);boite.getSize(taille);return L.length>0}
 // L'arme en biais, la pointe en haut, le plat vers l'œil ; l'écu de face. La pièce respire de quelques degrés, et suit le doigt.
 const orienter=(cam,C,F)=>{ // C : où elle est ; rend ce qu'elle prend de place, en mètres
  bZ.subVectors(cam,C).setY(0).normalize();bX.set(bZ.z,0,-bZ.x);bY.set(0,1,0);const tour=K.tour+.30*sin(t*.55)*K.calme,ecu=sheet.tab==='ecu'
  let h,l
  if(ecu){M.makeBasis(bX.clone().negate(),bY,bZ.clone().negate());G.quaternion.setFromRotationMatrix(M);h=taille.y;l=taille.x} // il regarde vers -z
  else{const D9=clamp(atan2(F[3]-F[1],F[2]-F[0]),.62,1.2),dir=V().addScaledVector(bX,cos(D9)).addScaledVector(bY,sin(D9)),plat=bZ.clone();M.makeBasis(V().crossVectors(dir,plat),plat,dir.clone().negate());G.quaternion.setFromRotationMatrix(M);h=taille.z*sin(D9)+taille.x*cos(D9);l=taille.z*cos(D9)+taille.x*sin(D9)}
  Q1.setFromAxisAngle(axe.set(0,1,0),tour);G.quaternion.premultiply(Q1);Q1.setFromAxisAngle(bX,K.tangue);G.quaternion.premultiply(Q1)
  G.position.copy(milieu).applyQuaternion(G.quaternion).negate().add(C);return [h,l]}
 K.calme=1;K.partis=[];K.anneau=a.shadow?.children?.[2]
 // Derrière la pièce, le décor baisse d'un ton, comme un rideau de gaze : la lame se détache, l'atelier reste là.
 // Il naît du pavé, sans ligne au sol.
 let gaze=null;const tendre=()=>{const c=document.createElement('canvas');c.width=4;c.height=128;const g=c.getContext('2d'),A=g.createImageData(4,128),D=A.data;for(let i=0;i<D.length;i+=4){const v=1-(i/16|0)/127;D[i]=7;D[i+1]=10;D[i+2]=22;D[i+3]=255*(.47*ease(clamp(v/.2))+.10*v)}g.putImageData(A,0,0)
  const m=new T.CanvasTexture(c);m.colorSpace=T.SRGBColorSpace;gaze=new T.Mesh(new T.PlaneGeometry(1,1).translate(0,.5,0),new T.MeshBasicMaterial({map:m,transparent:true,depthWrite:false,fog:false}));gaze.name='gaze19';gaze.frustumCulled=false;gaze.renderOrder=60;gaze.visible=false;world.add(gaze)}
 if(dom)tendre()
 // ---- Lui, tout entier -----------------------------------------------------------------------------------
 // Le décor ne commence qu'à une certaine distance de l'œil ; le chevalier, sa monture, son compagnon et la pièce montrée, tout de suite. Un même œil, donc, et deux premiers plans dans la même image.
 // Leurs profondeurs s'accordent : (1/près - 1/z) suit 1/z en ligne droite, et depthRange fait l'autre moitié du chemin. Une lame qui passe derrière un poteau reste derrière lui.
 const decor=new T.PerspectiveCamera();let coupe=0,creux=0,etage=0,ami=null
 const gl=typeof R.getContext==='function'?R.getContext():null,entier=!!gl&&typeof gl.depthRange==='function'&&typeof R.renderBufferDirect==='function'
 const lui=o=>{for(let p=o;p;p=p.parent)if(p===a.root||p===G||p===ami)return true;return false} // demandé au moment de dessiner : une pièce neuve se pose parfois entre la vue et le dessin
 if(entier){const direct=R.renderBufferDirect,monter=n=>{if(etage!==n){etage=n;gl.depthRange(n?creux:0,1)}}
  R.renderBufferDirect=function(c,s,g,m,o,gr){if(!coupe&&!etage){direct.call(R,c,s,g,m,o,gr);return}const d=coupe>0&&c===camera&&!lui(o);monter(d?1:0);direct.call(R,d?decor:c,s,g,m,o,gr)}}
 const couper=L=>{ // L : à quelle distance de l'œil commence le décor ; 0 : partout, comme d'habitude
  if(!(L>camera.near*1.05)){coupe=0;if(etage){etage=0;gl.depthRange(0,1)}return}
  const n=camera.near,f=camera.far;coupe=L;creux=(1/n-1/L)/(1/n-1/f);etage=-1;ami=pals.get(a)?.g||null
  const E=decor.projectionMatrix.copy(camera.projectionMatrix).elements;E[10]=-(f+L)/(f-L);E[14]=-2*f*L/(f-L);decor.projectionMatrixInverse.copy(decor.projectionMatrix).invert();decor.matrixWorld.copy(camera.matrixWorld);decor.matrixWorldInverse.copy(camera.matrixWorldInverse);decor.near=L;decor.far=f;decor.fov=camera.fov;decor.aspect=camera.aspect}
 // Un croissant de lune, de grandes cornes, un panache : la vue recule juste assez pour les montrer entiers. Rend la hauteur du plus haut point au-dessus du sol, et la plus grande largeur d'un côté.
 const coin=V(),large=K.large={h:0,l:0,b:9},coiffe=(o,cx,cz)=>{if(!o.visible)return;const g=o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&o.geometry;if(g){if(!g.boundingBox)g.computeBoundingBox();const B=g.boundingBox;if(!B.isEmpty())for(let i=0;i<8;i++){coin.set(i&1?B.max.x:B.min.x,i&2?B.max.y:B.min.y,i&4?B.max.z:B.min.z).applyMatrix4(o.matrixWorld);large.h=max(large.h,coin.y-a.floor);large.b=min(large.b,coin.y-a.floor);large.l=max(large.l,abs((coin.x-a.x)*cx-(coin.z-a.z)*cz))}}for(const c of o.children)coiffe(c,cx,cz)}
 // ---- L'œil ---------------------------------------------------------------------------------------------
 const P0=V(),Q0=V(),P1=V(),C1=V(),ici={x:0,y:1.2,z:0,h:2.7,l:2,pente:.07,r:1.3,cx:0,cy:0,vu:0};let sort=0,quand=0,vue=false,devant9=.075
 K.cadrer=d=>{ // appelé juste avant de dessiner : la vue de tous les jours est posée, on la remplace peu à peu
  const V9=vaut(),but=V9?1:0;K.s=but?min(1,K.s+d*2.3):max(0,K.s-d*3.2);if(!V9){if(bouton19&&!bouton19.hidden)poser() // la fiche s'est fermée par un autre chemin : le bouton s'en va avec elle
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
   else{ // une page qui a déjà son cadrage : on le garde, on ne change que la focale et ce qui passe devant
    y=lift*.5+ty-a.floor;pente=atan2(want*sin(pitch)+lift*.5,want*cos(pitch));r=marge[sheet.tab]||min(sheet.large?1.6:1.5,K.garde??9);h=l=0;const o=camera.view?.enabled?camera.view:null;cx=W/2-(o?.offsetX||0);cy=H/2-(o?.offsetY||0)}
   const plein=p?H/min((F[3]-F[1])*.90/h,(F[2]-F[0])*.92/l):2*want*Math.tan(49*PI/360) // ce que montre tout l'écran, de haut en bas, à hauteur du sujet
   for(const [q,v] of [['x',p?a.x:tx],['z',p?a.z:tz],['y',y],['h',plein],['pente',pente],['r',r],['cx',cx],['cy',cy]])ici[q]=ici.vu?mix(ici[q],v,k):v;ici.vu=1;ici.yaw=yaw;ici.sol=a.floor}
  const D=K.loin,Y=ici.yaw,cp=cos(ici.pente);C1.set(ici.x,ici.sol+ici.y,ici.z);P1.set(C1.x+sin(Y)*D*cp,C1.y+D*sin(ici.pente),C1.z+cos(Y)*D*cp)
  // La vue de tous les jours regarde droit devant elle : son point visé, à la même distance que le nôtre.
  camera.getWorldDirection(Q0);const L0=max(1.2,P0.distanceTo(C1));Q0.multiplyScalar(L0).add(P0);const t0=L0*Math.tan(49*PI/360),t1=ici.h/2,o=camera.view?.enabled?camera.view:null,ox=o?.offsetX||0,oy=o?.offsetY||0
  P1.lerpVectors(P0,P1,e);Q0.lerp(C1,e);const L=P1.distanceTo(Q0);camera.position.copy(P1);camera.lookAt(Q0);camera.fov=2*atan2(mix(t0,t1,e),L)*180/PI;{const haut9=max(.3,P1.y-ici.sol),u9=Math.atan(Math.tan(camera.fov*PI/360)*max(0,(K.libre?.[3]??H)-mix(H/2-oy,ici.cy,e))*2/H),bas9=atan2(P1.y-Q0.y,hypot(P1.x-Q0.x,P1.z-Q0.z))+u9,pave=bas9>.02?haut9/sin(bas9)*cos(u9)*.985:1e9;devant9=max(.075,min(L-ici.r,pave)*ease(min(1,K.s*2.2)));camera.near=entier?.075:devant9};vue=true
  if(V9||e>.01)camera.setViewOffset(W,H,mix(ox,W/2-ici.cx,e),mix(oy,H/2-ici.cy,e),W,H)
  camera.updateProjectionMatrix();camera.updateMatrixWorld();if(entier)couper(devant9)
  if(gaze){const f=K.solo&&V9?e:0;gaze.visible=f>.02;if(gaze.visible){const h9=max(5,2.6*ici.h);gaze.position.set(C1.x-sin(Y)*1.2,ici.sol+.02,C1.z-cos(Y)*1.2);gaze.rotation.y=Y;gaze.scale.set(h9*max(1.2,camera.aspect*1.3),h9,1);gaze.material.opacity=f}}
  // Le compagnon s'écarte quand la pièce est seule, et plutôt que d'être coupé en deux devant nous.
  const o9=pals.get(a),g=o9?.g;if(g?.visible&&V9&&(K.cache()||!/^(compagnon|dragon|parure|rencontre)$/.test(sheet.tab)&&(o9.x-a.x)*sin(Y)+(o9.z-a.z)*cos(Y)>ici.r-.62&&K.s>.5)){g.visible=false;K.partis.push(g)}
  // Un seul anneau au sol : celui de l'échoppe.
  if(V9&&K.s>.4&&!roomNow&&K.anneau?.visible){K.anneau.visible=false;K.partis.push(K.anneau)}}
 // Le chevalier s'efface quand la pièce est seule : on ne regarde qu'elle.
 K.cache=()=>!!K.solo&&vaut()&&K.s>.35 // lu par regard.js (tropPres)
 listeners.push(name=>{if(name==='draw'&&K.partis.length){for(const o of K.partis)o.visible=true;K.partis.length=0}
  if(name==='view'&&roam.active){const n=typeof performance==='object'?performance.now()/1000:t,d=clamp(n-quand,0,.1);quand=n;if(!R.software)K.cadrer(d)}
  else if(name==='town'){K.s=0;K.solo=false;if(G)G.visible=false;if(entier)couper(0)}})
 // ---- Le doigt ------------------------------------------------------------------------------------------
 // Un doigt sur l'image fait tourner la pièce, ou tourne autour du chevalier.
 {const pas=roam.step;let y0=0,p0=0;roam.step=function(d){
   const V9=vaut();if(V9&&fingers.size===1){const dy=angleDiff(yaw,y0),dp=pitch-p0
     if(K.solo){K.tour-=dy*1.25;K.tangue=clamp(K.tangue+dp*1.4,-.9,.9);yaw=y0;pitch=p0;K.oisif=0}
     else if(!/^(rencontre|compagnon|dragon|parure|visage)$/.test(sheet.tab)&&abs(dy)+abs(dp)>1e-4){sheet.yaw=yaw;ici.lache=1;serrer()}}
   else if(V9){K.oisif+=d;if(K.oisif>3.5&&K.solo){const u=min(1,d*1.4);K.tour=angleDiff(K.tour,0)*(1-u);K.tangue*=1-u}}
   K.calme=mix(K.calme,K.oisif>1.2?1:0,min(1,d*2.5));dresser(V9&&pieces.includes(sheet.tab)&&a.armed);pas.call(this,d);y0=yaw;p0=pitch}}
 // Portée, l'arme se tient droite, le plat vers nous : elle reste entière dans l'image, lance comprise.
 const brandir=(A,B)=>{const m=a.gaucher?A:B;m.lerp(bX.set((a.gaucher?-1:1)*.66,.24,-.40),.9)},dresser=on=>{if(on){if(!a.pose)a.pose=brandir;if(a.pose===brandir)a.point=[-.10,1.24]}else if(a.pose===brandir)a.pose=a.point=null}
 // ---- Le bouton -------------------------------------------------------------------------------------------
 let bouton19=null
 const poser=()=>{if(!dom)return;const on=vaut()&&pieces.includes(sheet.tab)&&!!K.libre
  if(!bouton19){bouton19=document.createElement('button');bouton19.id='cabine19';bouton19.type='button';bouton19.onpointerdown=e=>e.stopPropagation();bouton19.onclick=()=>{K.porte=!K.porte;K.tour=K.tangue=0;foley(1100,620,.08,.09);poser()};document.body.append(bouton19)}
  bouton19.hidden=!on;if(!on)return;const dit=K.porte?({ecu:'Voir l’écu'}[sheet.tab]||'Voir l’arme'):'Voir sur moi';if(bouton19.textContent!==dit)bouton19.textContent=dit;const F=K.libre;bouton19.style.left=F[2]+'px';bouton19.style.top=F[3]+'px'}
 // Sur un téléphone couché, chaque page dit de quelle place elle a besoin (telephone.css) : la cuve et la toile un établi, la carte presque tout l'écran, les autres une fiche au bord.
 // Et peu d'articles, une fiche plus étroite : deux colonnes pour un ou deux, trois pour trois, quatre au-delà.
 const ranger26=()=>{const B=dom&&$('#boutique'),C=$('#sheetBody');if(!B?.classList||!C?.classList)return;const L=C.classList,G9=L.contains('grid')?C:C.querySelector?.('.goods,.cintres12a'),n=G9?G9.children.length:0,etabli=L.contains('brodoir12a')||L.contains('teint12a'),plan9=!etabli&&!!C.querySelector?.(':scope>.chart')
  B.classList.toggle('etabli26',etabli);B.classList.toggle('plan26',plan9);B.classList.toggle('fiche26',!etabli&&!plan9);B.classList.toggle('peu26',!etabli&&!plan9&&n>0&&n<4&&!L.contains('nid'));B.style.setProperty('--col26',L.contains('nid')?4:n<3?2:n===3||G9?.classList.contains('cintres12a')?3:4)}
 {const avant=renderSheet;renderSheet=function(...x){avant(...x);ranger26();if(sheet)K.mesurer();poser()}}
 {const avant=closeSheet;closeSheet=function(...x){avant(...x);K.fiche=null;K.solo=false;dresser(false);poser()}}
 if(dom&&typeof addEventListener==='function')addEventListener('resize',()=>setTimeout(()=>{if(sheet){K.mesurer();poser()}},120))
}
//@@ temoin.js
'use strict'
// Le témoin. Une tablette n'a pas de fenêtre où lire ce qui s'est passé : quand l'application ferme la page au milieu d'un chargement, il n'en reste rien.
// Chaque passage sous le voile laisse donc une trace, effacée quand le lieu est là. Une trace restée ouverte dit où le jeu s'est arrêté, et la fois d'après le même passage se fait avec prudence :
//  · niveau 1 : une image plus légère, le chemin de dessin le plus éprouvé, les matières par petits lots, et rien de préparé d'avance ;
//  · niveau 2 : en plus, le décor se dessine à l'ancienne, sans grand tas.
// Six passages réussis de suite, et l'on redescend d'un niveau. Le relevé (cadence.js) et ces traces restent dans la sauvegarde du joueur.
const temoin18={niveau:0,la:'',et:'',noter(){},ouvrir(){},lever(){},fermer(){}}
if(!R.software&&typeof carnet==='object'&&typeof document.createElement==='function'){
 const W=temoin18,V=+(document.querySelector?.('script[src*="carnet.js"]')?.src?.match?.(/v=(\d+)/)?.[1])||48,cle='temoin18';partie.communs?.add(cle)
 const lire=()=>{const q=keep.get(cle,null);return q&&typeof q==='object'&&!Array.isArray(q)?q:{}},ecrire=q=>keep.set(cle,q),E=lire();let de=0,dernier=0,etapes=[],leve=0,mat=0
 E.p=Array.isArray(E.p)?E.p.slice(-7):[];E.n=[0,1,2].includes(E.n)?E.n:0;E.ok|=0
 if(E.la){ // le dernier passage ne s'est pas fini
  E.p.push({v:E.v,la:E.la,et:E.et||'',s:E.s||0,j:E.j||0,g:E.g||0,n:E.n,c:E.cache?1:0})
  if(!E.cache||E.s>12){E.n=min(2,E.n+1);E.ok=0}
  E.la='';E.cache=0;ecrire(E)
 }
 // Une version neuve repart au mieux : ce qui obligeait à la prudence est ce qu'elle répare. Si elle échoue à son tour, la prudence revient dès le passage suivant.
 if(E.n&&E.v!==V){E.n=0;E.ok=0;ecrire(E)}
 W.niveau=E.n;W.traces=()=>E.p
 // Le jeu prudent. Se décide avant que la ville se bâtisse.
 if(W.niveau>0){if(typeof plat14==='object')plat14.direct=false;if(typeof rail14==='object')rail14.on=false;if(typeof aisance==='object'){aisance.prudent=true;aisance.lots21=4}}
 if(W.niveau>1&&typeof tas14==='object')tas14.on=false
 W.ouvrir=la=>{de=performance.now();dernier=0;etapes=[];leve=0;mat=R.info.programs?.length||0;W.la=la;E.la=la;E.et='';E.s=0;E.g=0;E.cache=0;E.v=V;E.j=Date.now();ecrire(E);carnet.envoyer?.()}
 // Une étape : gardée sur l'appareil à chaque fois, sans déranger le réseau plus d'une fois par seconde et demie.
 W.noter=(et,force)=>{if(!W.la)return;W.et=et;const now=performance.now(),mot=et.split(/[ ,]/)[0];if(etapes.at(-1)?.[0]!==mot&&etapes.length<9)etapes.push([mot,Math.round(now-de),R.info.programs?.length||0]);if(!force&&now-dernier<400)return;dernier=now;E.et=et;E.s=+((now-de)/1000).toFixed(1);E.g=R.info.programs?.length||0;ecrire(E)}
 // Le voile se lève : c'est là que finit l'attente. La trace, elle, reste ouverte le temps des premières images.
 W.lever=()=>{leve=performance.now()}
 W.fermer=()=>{if(!W.la)return;const s=+(((leve||performance.now())-de)/1000).toFixed(2);E.d=[...(Array.isArray(E.d)?E.d:[]).slice(-13),{v:V,la:W.la,s,g:R.info.programs?.length||0,g0:mat,n:W.niveau,j:Date.now(),e:etapes}];W.la=E.la='';if(++E.ok>=6&&E.n>0){E.n--;E.ok=0}ecrire(E)}
 // Combien de temps pour arriver au menu : les fichiers, le jeu lu, la porte, le toucher, le menu. Les cinq dernières ouvertures.
 if(typeof setTimeout==='function'){let fois=0;const noterDepart=()=>{const o=depart.temps;if(!o?.menu){if(++fois<60)setTimeout(noterDepart,2000);return}E.o=[...(Array.isArray(E.o)?E.o:[]).slice(-4),{v:V,j:Date.now(),...o}];ecrire(E)};setTimeout(noterDepart,2000)}
 // Parti de lui-même pendant l'attente : ce n'est pas une panne, sauf si l'attente était déjà longue.
 document.addEventListener('visibilitychange',()=>{if(!W.la)return;E.cache=document.hidden?1:0;W.noter(W.et,true);if(document.hidden)carnet.envoyer?.()})
}
//@@ accrocs.js
'use strict'
// Les accrocs. Soixante images par seconde en moyenne ne disent rien de celle qui a manqué, au moment du coup. Chaque image bien trop longue garde donc sa trace : où, quand, combien,
// ce que le calcul a pris, ce que la carte graphique apprenait à cet instant (programmes, images, formes), et les derniers gestes du jeu.
// Dans les Réglages, « Copier mes mesures » en fait un texte lisible, avec les images par seconde et les chargements. Rien ne part tout seul : c'est le joueur qui le donne.
const accrocs26={liste:[],texte:()=>'',geste:()=>null}
if(!R.software&&typeof pace==='object'){
 const A=accrocs26,P=pace,cle='accrocs26',{round}=Math,mem=R.info.memory,MAX=36;partie.communs?.add(cle);{const q=keep.get(cle,null);if(Array.isArray(q))A.liste=q.slice(-MAX)}
 // Les derniers signaux du jeu, dans huit cases toujours les mêmes : rien ne s'alloue pendant un combat.
 const E=Array.from({length:8},()=>({n:'',k:null,t:0})),muets=new Set(['draw','view','step','tick','look','temps','unread']);let e9=0
 listeners.push((n,e)=>{if(muets.has(n))return;const q=E[e9++&7];q.n=n;q.k=e?.k??e?.kind??null;q.t=performance.now()})
 const avant=(n,long)=>{const L=[];for(let i=0;i<8;i++){const q=E[(e9+i)&7];if(q.n&&n-q.t<long)L.push(q.n+(typeof q.k==='string'?':'+q.k:''))}return [...new Set(L)].slice(-4).join(' ')}
 const la=()=>typeof stage!=='undefined'&&stage?'entree':P.lieu;let lieu='',debut=0,p0=0,t0=0,g0=0,serie=0,der=0,neuf=false
 // Une image compte comme un accroc quand elle dure plus de deux battements de l'écran. Un appareil lent partout n'en fait pas une liste : au-delà de six en trois secondes, on ne garde que le compte.
 const f=P.compter;P.compter=d=>{
  const h=P.der||0;f?.(d);const n=performance.now(),l=la(),p=R.info.programs?.length||0,t=mem.textures,g=mem.geometries;if(l!==lieu){lieu=l;debut=n}
  if(d>2.15*max(16.7,P.beat||16.7)&&d<1500&&n-debut>1200&&!veiled&&!paused){
   if(n-der>3000)serie=0;der=n;neuf=true
   if(++serie<=6){A.liste.push([Date.now(),l,round((n-debut)/100)/10,round(d),round(h),p-p0,t-t0,g-g0,avant(n,d+120),P.level]);if(A.liste.length>MAX)A.liste.shift()}
   else{const q=A.liste.at(-1);if(q)q[10]=(q[10]||0)+1}}
  p0=p;t0=t;g0=g}
 const garder=()=>{if(neuf){neuf=false;keep.set(cle,A.liste.slice(-MAX))}};listeners.push(n=>{if(n==='end'||n==='town'||n==='room')garder()});document.addEventListener?.('visibilitychange',()=>{if(document.hidden)garder()})
 // ---- Le texte ----------------------------------------------------------------------------------------------
 const nombre=x=>String(x).replace('.',','),heure=j=>{const d=new Date(j),z=x=>String(x).padStart(2,'0');return z(d.getDate())+'/'+z(d.getMonth()+1)+' '+z(d.getHours())+':'+z(d.getMinutes())},lieux={duel:'En duel',ville:'En ville',salle:'Dans les maisons',entree:'Entrées'}
 A.texte=()=>{
  P.relever?.();const K=P.releves?.()||[],V=document.querySelector?.('script[src*="carnet.js"]')?.src?.match?.(/v=(\d+)/)?.[1]||'?',W=keep.get('temoin18',null)||{},m=keep.get('mesure14',null)||{},L=['LES HEAUMES, mesures du '+heure(Date.now()),
   'version '+V+' · '+(typeof depart==='object'&&depart.temps?.app||'appareil inconnu')+' ×'+nombre(globalThis.devicePixelRatio||1)+(m.q?' · système '+nombre(m.q):'')+' · fluidité : '+(P.choix[P.mode]?.[0]||P.mode)+' · écran '+round(1000/(P.beat||16.7))+' battements par seconde'+(P.frein?' · appareil bridé (batterie ou chaleur)':'')]
  for(const l in lieux){const Q=K.filter(o=>o.l===l).slice(-6);if(!Q.length)continue;const s=Q.reduce((x,o)=>x+o.s,0),moy=k=>nombre((Q.reduce((x,o)=>x+(o[k]||0)*o.s,0)/s).toFixed(1));L.push(lieux[l]+' ('+round(s)+' s) : '+moy('i')+' images par seconde, '+moy('r')+' % en retard, pire '+max(...Q.map(o=>o.p))+' ms ; calcul '+moy('c')+', page '+moy('w')+', carte '+moy('u')+' ms ; finesse '+Q.map(o=>o.n+(o.d?'d':'')+(o.a?'a':'')).join(' '))}
  if(A.liste.length){L.push('Accrocs (quand, où, depuis combien de temps, durée, calcul, ce que la carte apprenait, gestes) :');for(const q of A.liste.slice(-24).reverse())L.push('· '+heure(q[0])+' '+q[1]+' +'+nombre(q[2])+' s : '+q[3]+' ms, calcul '+q[4]+(q[5]>0||q[6]>0||q[7]>0?', neuf '+max(0,q[5])+'p '+max(0,q[6])+'i '+max(0,q[7])+'f':'')+(q[8]?', '+q[8]:'')+(q[10]?' (et '+q[10]+' autres à la suite)':''))}
  else L.push('Aucun accroc relevé.')
  const s9=x=>nombre((x/1000).toFixed(1));if(W.o?.length)L.push('Ouvertures : '+W.o.slice(-3).map(o=>heure(o.j)+' menu '+s9(o.menu)+' s (reçu '+s9(o.recu||0)+', lu '+s9(o.lu||0)+', bâti '+s9(o.bati||0)+')').join(' ; '))
  if(W.d?.length)L.push('Passages : '+W.d.slice(-8).map(o=>o.la+' '+nombre(o.s)+' s').join(' ; '))
  return L.join('\n')}
 // ---- Dans les Réglages, sous le dernier relevé -----------------------------------------------------------------
 let dit='',zone=''
 A.geste=o=>{const b=o.geste('Copier mes mesures',dit||'À envoyer à qui fait le jeu, quand il ralentit',async()=>{const s=A.texte();try{await navigator.clipboard.writeText(s);dit='Copiées. Colle-les dans ton message.';zone=''}catch{dit='Garde le doigt sur le texte pour le copier';zone=s}o.bruit('reglage');o.peindre()});if(!zone)return b;const t=make('textarea','code11');t.readOnly=true;t.value=zone;t.onclick=()=>t.select();return o.el2('div','',b,t)}
}
//@@ etalon.js
'use strict'
// L'étalon. Le jeu veut soixante images par seconde partout ; pour savoir quoi alléger, il faut savoir ce qui coûte sur la tablette du joueur, et une puce d'Apple ne se devine pas.
// Menu ouvert, personne n'y touche depuis cinq secondes : il chronomètre la carte graphique sur l'arène, dessinée d'une façon puis d'une autre dans une image que l'on ne voit pas, une façon toutes les deux secondes :
//   entiere (quatre échantillons par point), nue (un seul), demi (quatre fois moins de points), formes (un seul point : il ne reste que les sommets et les ombres), sansombre (les ombres d'avant),
//   rase (les matières vues de biais lues une fois), unie (une seule couleur partout : ni matières, ni lumières), sansable, seuls (rien que les combattants), sanseux, ecran (la vraie image, telle quelle), encore (la première, refaite à la fin : la tablette a-t-elle changé d'allure ?).
// Une fois par version ; une seconde fois après sept minutes de jeu, tablette chaude. Le premier doigt posé arrête l'essai en cours, le reste se fera plus tard. Le relevé va dans la sauvegarde du joueur, à côté de mesure14.
const etalon19={V:45,joue:0,vu:0,occupe:false,stop:false,borne:900}
if(!R.software&&R.getContext&&typeof MessageChannel==='function'&&typeof performance==='object'&&typeof document.createElement==='function'&&document.body){
 const E=etalon19,g=R.getContext(),{round}=Math,neuf=()=>({v:E.V,e:pace.ecran(),t:[innerWidth,innerHeight],s:[screen.width,screen.height,devicePixelRatio,navigator.hardwareConcurrency||0,g.getParameter(g.MAX_SAMPLES)],r:{}})
 let su=null,garde=true;E.su=()=>{if(!su||su.e!==pace.ecran()){const v=keep.get('etalon19',null);su=v&&v.v===E.V&&v.e===pace.ecran()&&v.r?v:neuf()}return su}
 if(typeof partie==='object'&&partie.communs)partie.communs.add('etalon19') // un relevé de l'appareil, le même dans toutes les parties
 for(const q of ['pointerdown','keydown','wheel'])addEventListener(q,()=>{E.vu=performance.now();E.stop=true},{capture:true,passive:true})
 // La carte a-t-elle fini ? On le lui demande sans la presser, entre deux tâches du navigateur, comme cadence.js.
 const fini=t0=>new Promise(ok=>{const s=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0),C=new MessageChannel();g.flush();let n=0
  C.port1.onmessage=()=>{const e=performance.now()-t0;if(g.isContextLost()||e>E.borne||++n>4e6){C.port1.close();ok(-1)}else if(g.getSyncParameter(s,g.SYNC_STATUS)===g.SIGNALED){g.deleteSync(s);C.port1.close();ok(e)}else C.port2.postMessage(0)};C.port2.postMessage(0)})
 // Une salve : la carte est d'abord au repos, puis n images d'un coup. On garde le temps de tout, et celui du processeur seul.
 const salve=async(f,n)=>{await fini(performance.now());const t0=performance.now();for(let i=0;i<n;i++)f();const c=performance.now()-t0;return [await fini(t0),c]}
 // Une image de plus dans la salve, c'est le prix d'une image : l'attente et l'aller-retour, eux, se paient une fois. Deux images d'échauffement, puis le meilleur de deux essais : [une image de plus, une image seule, le processeur].
 const prix=async(f,n=5)=>{await salve(f,2);let u=1e9,v=1e9,c=1e9;for(let i=0;i<2&&!E.stop;i++){const a=await salve(f,1),b=await salve(f,n);if(a[0]<0||b[0]<0)return null;u=min(u,a[0]);v=min(v,b[0]);c=min(c,b[1]/n)}return E.stop||u>1e8?null:[+((v-u)/(n-1)).toFixed(2),+u.toFixed(1),+c.toFixed(1)]}
 const points=k=>k*R.getPixelRatio()/(finesse||1) // les points de l'écran au cran le plus fin, quel que soit le cran du moment : les relevés se comparent d'une fois à l'autre
 const toile=(k,n)=>{const c=new T.WebGLRenderTarget(max(2,round(innerWidth*points(k))),max(2,round(innerHeight*points(k))),{samples:n,colorSpace:T.SRGBColorSpace,generateMipmaps:false});c.texture.internalFormat='RGBA8';c.isXRRenderTarget=true;return c} // « XR » : les mêmes programmes que pour l'écran, rien ne se compile
 const dans=(c,cacher)=>()=>{const la=R.getRenderTarget(),L=cacher?cacher().filter(o=>o?.visible):[];for(const o of L)o.visible=false;R.setRenderTarget(c);try{R.render(world,camera)}finally{R.setRenderTarget(la);for(const o of L)o.visible=true}}
 const S=R.shadowMap,F=typeof filtres14==='object'&&filtres14.regler?filtres14:null
 const facons={entiere:c=>prix(dans(c)),nue:[1,0],demi:[.5,4],
  formes:c=>{c.scissor.set(0,0,1,1);c.scissorTest=true;return prix(dans(c))},
  sansombre:c=>{const f=dans(c);return prix(()=>{const auto=S.autoUpdate;S.autoUpdate=false;try{f()}finally{S.autoUpdate=auto}})},
  rase:async c=>{if(!F)return [0,0,0];const n=F.plafond;F.regler(1);try{return await prix(dans(c))}finally{F.regler(n)}},
  unie:c=>{const m=new T.MeshBasicMaterial({color:0x8a93a6}),L=[],f=dans(c,()=>L);world.traverse(o=>{if(o.visible&&o.material&&(Array.isArray(o.material)?o.material:[o.material]).some(x=>x.transparent))L.push(o)})
   return prix(()=>{world.overrideMaterial=m;try{f()}finally{world.overrideMaterial=null}}).finally(()=>m.dispose())},
  sansable:c=>prix(dans(c,()=>land.children.filter(o=>o.userData.sand))),
  seuls:c=>prix(dans(c,()=>[land])),
  sanseux:c=>prix(dans(c,()=>[a.root,b.root])),
  ecran:()=>prix(dans(null),4),
  encore:c=>prix(dans(c))}
 E.reste=()=>{const v=E.su(),L=Object.keys(facons);for(const n of L)if(!(n in v.r))return ['r',n];if(E.joue>420)for(const n of L)if(!(n in (v.c||{})))return ['c',n];return null}
 const ranger=()=>{if(garde)return;garde=true;su.j=Date.now();su.n=pace.level;keep.set('etalon19',su)}
 E.essai=async()=>{ // un relevé ; rend vrai quand il est pris
  const q=E.reste();if(!q)return true;const [ou,nom]=q,f=facons[nom],v=E.su();E.occupe=true;E.stop=false;let c=null
  try{c=toile(...(Array.isArray(f)?f:[1,4]));const x=await(Array.isArray(f)?prix(dans(c)):f(c));if(!x||E.stop||paused!==true||document.hidden)return false;(v[ou]||(v[ou]={}))[nom]=x;if(ou==='c')v.cj=E.joue;garde=false;return true}
  catch(e){E.erreur=nom+' '+e;return false}
  finally{c?.dispose();E.occupe=false;if(E.reste()?.[0]!==ou)ranger()}}
 E.tout=async()=>{let n=0;while(E.reste()?.[0]==='r'&&n++<30)if(!await E.essai())break;return E.reste()?.[0]!=='r'} // tout d'affilée, pour les essais
 const calme=()=>paused&&$('#menu')?.open&&coulisses.pret&&pace.sue&&builtTown&&!aisance.file.length&&!aisance.travaux.length&&!stage&&!roam?.active&&!document.hidden&&performance.now()-E.vu>5e3&&!(typeof manette==='object'&&manette.actif)&&!g.isContextLost()
 const veiller=()=>{
  if(!paused)E.joue+=2
  if(!garde&&!E.occupe&&!calme())ranger()
  if(!E.occupe&&(E.rates||0)<6&&E.reste()&&calme())E.essai().then(ok=>{if(!ok&&!E.stop)E.rates=(E.rates||0)+1})
  later(veiller,2000)}
 later(veiller,4000)
}
//@@ bande.js
'use strict'
// La bande-son de la présentation. Chaque façon d'entrer a sa musique, écrite sur son image : une attente, un vrai silence, le coup, puis le motif de l'ouverture. Vraies prises de son
// (orage, corbeaux, roche, étoffe, gradins) et le même orchestre que le film d'arrivée ; partition, outils et sources dans atelier/entrees, licences dans entrees-LICENSE.txt.
//   bande18.joue                 ce qui accompagne l'entrée en cours, ou null
//   bande18.geste(nom, force)    un geste entre deux entrées (peau, écriteau, regard, fer croisé) ; faux s'il n'est pas prêt : l'ancienne voix prend le relais
//   bande18.voix(nom, force)     la voix d'un compagnon, par-dessus la musique
//   bande18.vouloir([noms])      à lire et à décoder d'avance
// Les octets restent (trois mégaoctets et demi) ; le son décodé, vingt fois plus lourd, ne vit que pour les entrées qui viennent. La lame de feu garde sa propre voix.
const bande18={joue:null,sourd:false,octets:{},vives:{},rates:{},volume:.66,
 // nom : [l'instant de l'image où tombe le grand coup, la durée du son, l'instant où tout se tait avant lui, celui où le son revient si ce n'est pas avec le coup]
 fiches:{foudre:[3.80,8.3,3.36],foudreC:[1.50,4.6,1.40],ciel:[2.84,8.3,2.24],cielC:[1.08,4.5,.96],statue:[3.88,8.6,3.60],statueC:[1.92,5.3,1.70],corbeaux:[3.88,7.9,3.34],corbeauxC:[2.28,5.2,2.12],cape:[4.24,8,3.34,3.68],capeC:[2.54,5,1.88,2.00],petales:[3.84,8.2,3.24],petalesC:[2,4.6,1.86],
  banniere:[3.76,8.2,3.48],banniereC:[.92,4.6],foule:[3.94,8,3.48],fouleC:[2.6,4.8],tambour:[3.78,7.9,3.36],tambourC:[2.32,5.2],geant:[3.66,7.7,3.22],geantC:[2.4,4.8],compagnon:[4.02,7.9,3.04,3.30],seul:[3.46,7.9,3.14],compagnonC:[1.22,4.8],base:[1.76,4.2],herse:[2.25,5.6],fer:[0,3.2],gestes:[0,24.1]},
 gestes:{tambour:[.1,1],pouls:[1.22,.42],pouls2:[1.76,.4],coeur:[2.28,.7],pas:[3.1,.55],pied:[3.77,1.2],gant:[5.09,.6],lame:[5.81,1.3],yeux:[7.23,1.7],etoffe:[9.05,.8],camp:[9.97,.8],montee:[10.89,.5],separe:[11.51,.7],plaque:[12.33,.5],garde:[12.95,1.5],
  chienA:[14.57,.75],chienB:[15.44,.8],chatA:[16.36,.85],chatB:[17.33,.9],renardA:[18.35,.7],renardB:[19.17,.75],hibouA:[20.04,1],hibouB:[21.16,.85],dragonA:[22.13,.85],dragonB:[23.1,.95]}} // les dernières : la voix des compagnons, l'appel (A) et la joie (B)
{
 const B=bande18,A=apparat,F=B.fiches,BLANC=.08,entendu=audioOn // la porte de tous les sons ; pendant une entrée qui a sa musique, les bruits calculés se taisent
 audioOn=()=>!B.sourd&&entendu()
 // ---- Lire, décoder -----------------------------------------------------------------------------------------
 let enRoute=null,decode=null,voulus=[],bus=null,reste=null
 const lire=n=>{if(enRoute||B.octets[n]||B.rates[n]>2||typeof fetch!=='function'||typeof location!=='object'||location.protocol==='file:')return;enRoute=n;const rate=()=>{B.rates[n]=(B.rates[n]||0)+1};fetch('e-'+n+'.mp3?v=52',{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null).then(o=>{if(o)B.octets[n]=o;else rate()},rate).finally(()=>{enRoute=null;B.veiller()})}
 // Le clic en tête dit de combien le décodeur a décalé le fichier.
 B.recevoir=(n,b)=>{const k=min(b.length,floor(b.sampleRate*.1)),x=new Float32Array(k);if(b.copyFromChannel)b.copyFromChannel(x,0);else x.set(b.getChannelData(0).subarray(0,k));let haut=0,i=0;for(let q=0;q<k;q++)haut=max(haut,abs(x[q]));while(i<k&&abs(x[i])<haut*.35)i++;return B.vives[n]={b,de:i/b.sampleRate+BLANC}}
 const decoder=n=>{if(decode||B.vives[n]||!B.octets[n]||!sound||typeof ouverture16==='object'&&ouverture16.calme&&!ouverture16.calme())return;decode=n;new Promise((ok,non)=>{const p=sound.decodeAudioData(B.octets[n].slice(0),ok,non);p?.catch?.(non)}).then(b=>B.recevoir(n,b),()=>{delete B.octets[n];B.rates[n]=(B.rates[n]||0)+1}).finally(()=>{decode=null;B.veiller()})}
 // « À deux » sans compagnon a sa propre musique : c'est la foule qui répond au sifflet.
 const accompagne=p=>p===a&&(a.look?.compagnon||'seul')!=='seul'
 // Les entrées qui viennent : la mienne, en entier ; celles des autres, courtes.
 B.nom=(cle,E,p)=>{const n=E&&E!==entrees9[cle]?cle+'C':cle==='compagnon'&&p&&!accompagne(p)?'seul':cle;return F[n]&&!R.software?n:null} // sans carte graphique, les entrées sont les anciennes, plus courtes : leurs bruits aussi
 B.aVenir=()=>{const L=['gestes','fer'];for(const p of [a,...fighters.filter(p=>p!==a)]){if(p.absent)continue;const cle=A.de(p),n=B.nom(cle,p===a?entrees9[cle]:entrees9[cle]?.court||entrees9[cle],p);if(n&&!L.includes(n))p===a?L.unshift(n):L.push(n)}if(typeof entree==='object'&&!entree.faite)L.push('herse');return L}
 B.vouloir=L=>{voulus=L;B.veiller()}
 B.veiller=()=>{
  // En ville, personne n'entre en lice : les sons décodés rendent leur place (une quinzaine de mégaoctets), leurs octets restent.
  const L=[...voulus,...(typeof roam==='object'&&roam.active&&!stage?[]:B.aVenir())];for(const n in B.vives)if(!L.includes(n)&&B.joue?.n!==n&&reste?.n!==n)delete B.vives[n]
  const m=L.find(n=>!B.vives[n]&&B.octets[n]);if(m)decoder(m);const q=L.find(n=>!B.octets[n]&&!(B.rates[n]>2));if(q)lire(q)
 }
 // ---- Jouer --------------------------------------------------------------------------------------------------
 const ici=()=>sound.currentTime,vers=()=>{if(bus?.s!==sound||bus.m!==master){const g=sound.createGain();g.gain.value=B.volume/1.55;g.connect(master);bus={s:sound,m:master,g}}return bus.g} // master porte déjà 1,55 et se coupe avec le haut-parleur
 const poser=(n,de,fondu)=>{const v=B.vives[n],q=sound.createBufferSource(),g=sound.createGain(),i=ici()+.012;q.buffer=v.b;g.gain.setValueAtTime(fondu?.0001:1,i);if(fondu)g.gain.linearRampToValueAtTime(1,i+fondu);q.connect(g);g.connect(vers());q.start(i,v.de+max(0,de));const o={n,q,g,i,de};q.onended=()=>{try{g.disconnect()}catch{}if(reste===o)reste=null};return o}
 const eteindre=(o,d=.08)=>{if(!o||o.mort)return;o.mort=true;try{const n=ici(),v=o.g.gain.value;o.g.gain.cancelScheduledValues?.(n);o.g.gain.setValueAtTime(v,n);o.g.gain.linearRampToValueAtTime(.0001,n+d);o.q.stop(n+d+.03)}catch{}}
 B.eteindre=(d=.25)=>{eteindre(B.joue?.o,d);eteindre(reste,d);reste=null;if(B.joue)B.joue.o=null}
 // Où en est le son quand l'image en est à x : le grand coup tombe toujours sur le geste, même si l'entrée est pressée.
 const place=(S,n,x)=>{const c=F[n][0];return S.t0<c?c-(c-S.t0)/S.v+x:S.t0+x}
 // Appelé à chaque image de l'entrée. Le son part, se tait avec une pause, et se recale si l'image a pris du retard.
 const suivre=(S,x)=>{
  let J=B.joue;if(J?.S!==S){J=B.joue={S,n:S.n18,o:null,vu:0,cale:-1,sauts:[0,0]}}
  J.vu=performance.now();if(!entendu())return
  const muet=S.X>=F[J.n][2]&&S.X<(F[J.n][3]??F[J.n][0]);fond(muet?.03:.4) // les gradins, le vent et l'eau s'effacent ; juste avant le coup, il ne reste rien
  const p=place(S,J.n,x);if(!J.o){if(B.vives[J.n]&&(J.parti||x<.05||S.X<F[J.n][0]-.25)){eteindre(reste,.5);reste=null;if(!J.parti)rumeur.taire?.(.14);J.o=poser(J.n,p,p>.03||J.parti?.05:0);J.parti=true}return}
  // C'est dans le silence que l'on remet le son à l'heure : personne ne l'entend, et le coup tombe juste. Ailleurs, seulement pour un vrai retard, et trois fois au plus.
  const e=ici()-J.o.i+J.o.de-p;if(abs(e)>(muet?.028:.25)&&J.sauts[+muet]<3+muet&&ici()-J.cale>.12&&p<F[J.n][1]-.1){J.cale=ici();J.sauts[+muet]++;eteindre(J.o,.03);J.o=poser(J.n,p,muet?.012:.04)}
 }
 const fond=k=>{if((rumeur.fond??1)===k)return;rumeur.fond=k;try{rumeur.respirer?.(0)}catch{}}
 const debut=A.debut,pas=A.pas,fin=A.fin
 A.debut=(p,d,cle=A.de(p))=>{
  if(B.joue)quitter();const n=B.nom(cle,A.version(cle,d),p),la=!!n&&!!(B.vives[n]||B.octets[n]||enRoute===n);B.sourd=la;let S;try{S=debut(p,d,cle)}finally{B.sourd=dansPas&&la}
  S.n18=la?n:null;if(la){suivre(S,0);if(!B.vives[n])B.vouloir([n])}return S
 }
 A.pas=(p,x,k)=>{const S=A.en;if(!S?.n18||S.p!==p)return pas(p,x,k);if(!B.vives[S.n18]&&!B.joue?.parti&&x>1.1){S.n18=null;B.joue=null;B.sourd=false;fond(1);return pas(p,x,k)} // le fichier n'arrive pas : l'ancienne voix reprend
  const de=B.sourd;B.sourd=true;try{pas(p,x,k)}finally{B.sourd=de}if(k>0)suivre(S,x)}
 // La fin : si l'entrée est allée à son terme, la salle finit de sonner ; si on l'a passée, le son s'en va.
 const quitter=()=>{const J=B.joue;B.joue=null;B.sourd=false;fond(1);if(!J?.o)return;if(J.S.X>J.S.E.T-.35){eteindre(reste,.3);reste=J.o}else eteindre(J.o,.22)}
 A.fin=p=>{const S=A.en;fin(p);if(B.joue&&A.en!==B.joue.S)quitter()}
 // Pendant l'image d'une entrée qui a sa musique, plus rien d'autre ne sonne : ni les pas, ni les cris calculés.
 let dansPas=false,H=null;const image=step;step=d=>{dansPas=true;B.sourd=!!(B.joue||H?.o);try{image(d)}finally{dansPas=B.sourd=false}}
 // ---- Les gestes -----------------------------------------------------------------------------------------------
 B.geste=(nom,force=1)=>{
  if(B.joue)return true;if(A.en&&!A.en.n18)return false // la lame de feu, elle, garde tout ce qu'elle avait
  const seul=nom==='fer',v=B.vives[seul?'fer':'gestes'];if(!v||!entendu())return false
  return morceau(v,seul?[0,F.fer[1]]:B.gestes[nom],force)
 }
 const morceau=(v,[de,d],force)=>{try{const q=sound.createBufferSource(),g=sound.createGain();q.buffer=v.b;g.gain.value=force;q.connect(g);g.connect(vers());q.start(ici()+.004,v.de+de,d);q.onended=()=>g.disconnect()}catch{return false}return true}
 // La voix d'une bête passe par-dessus la musique : c'est elle que l'on attend (adeux.js). Faux si l'enregistrement n'est pas là.
 B.voix=(nom,force=1)=>{const v=B.vives.gestes,G=B.gestes[nom];return !!v&&!!G&&entendu()&&morceau(v,G,force)}
 const S9=parade.son,vieux={...S9},un=(k,nom,f=v=>v)=>{S9[k]=(...l)=>{if(!B.geste(nom,f(...l)))vieux[k](...l)}}
 un('tambour','tambour',(v=1)=>.85*v);un('coeur','coeur',(v=1)=>v);un('etoffe','etoffe',(v=1)=>v);un('fer','fer');un('montee','montee',(d,v=.13)=>min(1,v*8))
 {const p0=parade.pouls;parade.pouls=(x,b9,s)=>{if(!B.vives.gestes||A.en&&!A.en.n18)return p0(x,b9,s);const n=floor(x/b9+1e-6);if(n===s.pouls)return;s.pouls=n;if(n>0&&!B.joue&&!reste)B.geste(n%2?'pouls2':'pouls')}}
 // La foule qui se lève au premier plan : on la voit, mais si l'entrée qui vient a sa musique, c'est elle qui la fait entendre.
 B.muet=f=>{const de=B.sourd,n=quiEntre();B.sourd=!!n&&!!B.vives[n];try{f()}finally{B.sourd=de}}
 // ---- La herse : sa propre musique, à la place de la fanfare, quand l'entrée qui suit a la sienne -----------------------
 const quiEntre=()=>B.nom(A.de(a),entrees9[A.de(a)],a)
 B.herse=x=>{if(H?.non)return false;if(!H){if(!B.vives.herse||!entendu()||!quiEntre()||x>.3){H={non:true};return false}H={o:poser('herse',x,x>.03?.05:0)}}else if(H.o){const e=ici()-H.o.i+H.o.de-x;if(abs(e)>.13&&x<4){eteindre(H.o,.03);H.o=poser('herse',x,.03)}}H.vu=performance.now();return true}
 B.tient=()=>!!H?.o
 B.herseFinie=()=>{if(H?.o){eteindre(reste,.1);reste=H.o}H=null}
 // ---- Autour -----------------------------------------------------------------------------------------------------
 listeners.push((name,e)=>{
  if(name==='entree'&&e.acte==='passe'){B.eteindre(.25);eteindre(H?.o,.25);H=null}
  if(name==='round'){H=null;if(!stage)B.eteindre(.2)}
  if(name==='round'||name==='end'||name==='town'||name==='ready'||name==='essai'){voulus=[];B.veiller()}
 })
 // Une image qui ne vient plus (pause, réglages, autre application) : le son s'arrête avec elle, et reprendra au même endroit.
 if(typeof setInterval==='function'&&typeof document==='object'&&typeof performance==='object'){
  setInterval(()=>{const n=performance.now(),J=B.joue;if(J?.o&&n-J.vu>240){eteindre(J.o,.08);J.o=null}if(H?.o&&n-H.vu>240){eteindre(H.o,.08);H.o=null}if(J&&!J.o&&!A.en){B.joue=null;fond(1)}},120)
  setInterval(()=>{if(!document.hidden&&!B.joue)B.veiller()},900)
 }
}
//@@ machinerie.js
'use strict'
// La machinerie. Ce que partagent trois grandes entrées, celles de vivats.js, de tambour.js et de colosse.js : un public qu'une lame fait lever ou qui tape du pied d'un seul élan,
// une arme que l'on pose au centimètre, que l'on plante et que l'on lâche, des sons forgés d'avance, la mise au point de l'image, le compagnon qui attend son tour.
// Hors d'une entrée, rien ne se voit, rien ne s'entend, et rien ici ne touche au combat. Sans carte graphique, les entrées de pompes.js restent.
//   machinerie18.vague : ce qui se lève [où, de 0 à tau autour de l'arène ; force ; largeur du front ; traîne derrière lui, signée : le sens de la marche].
//   machinerie18.pied  : tout le monde saute et retombe [secondes depuis l'élan ; hauteur ; d'où part le bruit ; part de ceux qui sont debout].
//   machinerie18.sable : un morceau de lice qui a du relief (un sillon, une vague, une empreinte).
//   machinerie18.rider : une onde qui court dans le sable, et ses rides.
//   machinerie18.grandes : ce que l'on sait des trois entrées { cle : { sons:[…], preparer(p) } }.
const machinerie18={vague:{value:null},pied:{value:null},grandes:{}}
if(!R.software&&layered){
 const M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{etape,alea}=A.outils
 M18.vague.value=new T.Vector4(0,0,.2,1);M18.pied.value=new T.Vector4(9,0,0,0)
 // ---- Le public ---------------------------------------------------------------------------------------------------------
 // Deux gestes de plus dans la matière des spectateurs (public.js), avant qu'elle ne soit préparée : la vague qui suit une pointe, et le coup de pied.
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
   // Le fer renvoie le soleil : là où passe la vague, un reflet chaud court sur les visages.
   v=change(v,'float o=clarte*etat.w;vA=c*o;','vec3 o=clarte*etat.w*(vec3(1.)+reflet18*vec3(1.7,1.25,.65)+.85*vague18(h));vA=c*o;')
   s.vertexShader=v;if(mal.length&&!M18.mal){M18.mal=mal;console.error('machinerie : le public a changé',mal.join(' | '))}}}
 })
 // Où, dans les gradins, tombe le regard qui passe par ce point : l'angle, compté comme tribunes.ola.
 M18.azimut=(q,o=R9.oeil,r=23)=>{const dx=q.x-o.x,dz=q.z-o.z,a9=dx*dx+dz*dz||1e-6,b9=o.x*dx+o.z*dz,k=(sqrt(max(0,b9*b9-a9*(o.x*o.x+o.z*o.z-r*r)))-b9)/a9;return atan2(o.x+dx*k,o.z+dz*k)}
 M18.calme=()=>{M18.vague.value.set(0,0,.2,1);M18.pied.value.set(9,0,0,0)}
 // Un camp puis l'autre, d'un seul geste : 0, tout le monde retient son souffle ; 1,5, l'arène entière exulte.
 M18.humeur=(v,chut=0)=>{tribunes.joie[0]=tribunes.joie[1]=v;tribunes.chut=chut}
 // ---- Après la pose --------------------------------------------------------------------------------------------------------
 // Le corps est posé (knight.js), la main fermée sur sa poignée (figurines.js) : l'entrée en cours a le dernier mot. E.apres(p, S, X, pas).
 {const a0=animate;animate=function(p,d){a0(p,d);const S=A.en;if(S?.p===p&&S.E.apres)S.E.apres(p,S,S.X,d)}}
 // Des jambes que l'on mène pied par pied : p.jambes18 = [la gauche, la droite], chacune { x, z : où est le pied dans le monde ; y : à quelle hauteur du sol ; rx : de combien la pointe se lève }. La marche ordinaire reprend dès qu'il n'y a plus rien.
 {const g0=gait,ha=V(),ch=V(),ge=V(),pl=V(),ax=V();gait=function(p,d,X,Z,height,flop){
   const J=p.jambes18;if(!J){g0(p,d,X,Z,height,flop);return}p.pelvis=mix(p.pelvis,0,.2);p.bond=0;const cs=cos(p.h),sn=sin(p.h)
   for(const l of p.legs){const q=J[l.f<0?0:1],{leg,knee,foot,f}=l,x=cs*(q.x-p.x)-sn*(q.z-p.z),z=sn*(q.x-p.x)+cs*(q.z-p.z);leg.rotation.y=0;leg.position.set(f*.222,0,0);ha.set(p.body.position.x*.66,height+.025,p.body.position.z*.72);ch.set(x-f*.222,.151+q.y+level(q.x,q.z)-p.floor,z)
    ax.copy(ch).sub(ha);const L9=ax.length(),bas=ch.y;let peler=0;if(L9>.655){ch.copy(ha).addScaledVector(ax,.655/L9);ax.copy(ch).sub(ha);if(q.y<.03)peler=Math.asin(clamp((ch.y-bas)/.24,0,.7))} // jambe tendue, pied encore à terre : le talon se lève, la pointe reste où elle est
    pl.set(0,0,-1).projectOnPlane(ge.copy(ax).normalize()).normalize();ge.copy(ha).lerp(ch,.5).addScaledVector(pl,sqrt(max(.002,.34**2-ax.lengthSq()/4)))
    knee.position.copy(ge);l.b.knee.position.copy(ge);foot.position.copy(ch);foot.rotation.set((q.rx||0)-peler,-.08*f,0);jamber13(p,l,ha,ge,ch,pl);if(l.perdu){l.cap.position.copy(ge);l.cap.quaternion.copy(l.thigh.quaternion)}l.px=q.x;l.pz=q.z;l.heading=p.h;l.swing=null}}}
 // Où il regarde, combien il ouvre les yeux, ce qu'il en pense : p.regard18 = [de côté, vers le haut, ouverture, colère, joie]. Rien n'est écrit quand il n'est pas là.
 {const l0=lookAlive;lookAlive=(p,d)=>{l0(p,d);const k=p.regard18;if(k&&p.lids){p.lids.lid.value.set(k[2],k[0],k[1]);p.lids.mood.value.set(k[3],k[4],0,0)}}}
 // ---- L'arme, au centimètre ----------------------------------------------------------------------------------------------------
 // En combat, une arme s'arrête toujours au-dessus du sol. Ici elle obéit : cap et hauteur dans le monde, tour sur elle-même.
 // sol, de 0 à 1 : elle s'abaisse (ou se relève) jusqu'à ce que son point le plus bas entre de « mord » dans le sable.
 const qA=new T.Quaternion(),qB=new T.Quaternion(),eA=new T.Euler(),vA=V(),mA=new T.Matrix4(),un9=V(1,1,1)
 // Les points extrêmes d'une arme, vus de quarante côtés : le plus bas est toujours l'un d'eux, où que penche le fer.
 const extremes=g=>{const P=g.attributes.position,L=new Set();for(let i=0;i<40;i++){const y=1-2*(i+.5)/40,r=sqrt(1-y*y),h=i*2.39996,d=[r*cos(h),r*sin(h),y];let m=-9,ou=0;for(let k=0;k<P.count;k++){const v=P.getX(k)*d[0]+P.getY(k)*d[1]+P.getZ(k)*d[2];if(v>m){m=v;ou=k}}L.add(ou)}return new Float32Array([...L].flatMap(k=>[P.getX(k),P.getY(k),P.getZ(k)]))}
 const plusBas=(p,m)=>{const B=m.geometry.userData.extremes18??=extremes(m.geometry),E=m.matrixWorld.elements;let bas=9;for(let i=0;i<B.length;i+=3){const x=E[0]*B[i]+E[4]*B[i+1]+E[8]*B[i+2]+E[12],y=E[1]*B[i]+E[5]*B[i+1]+E[9]*B[i+2]+E[13],z=E[2]*B[i]+E[6]*B[i+1]+E[10]*B[i+2]+E[14];bas=min(bas,y-level(x,z))}return bas}
 M18.pointer=(p,cap,haut,{tour=0,sol=0,mord=.015}={})=>{
  const main=p.sword.parent,m=p.weapons?.[p.weapon]?.children[0];if(!main||main===world||!p.sword.visible)return;main.updateWorldMatrix(true,false);main.getWorldQuaternion(qB).invert()
  const poser=h=>{p.sword.quaternion.copy(qB).multiply(qA.setFromEuler(eA.set(h,cap,tour,'YXZ')))};poser(haut)
  if(sol>0&&m){let h=haut;for(let i=0;i<4;i++){p.sword.updateWorldMatrix(false,true);const e=plusBas(p,m)+mord;if(abs(e)<.002)break;h=clamp(h-Math.asin(clamp(e/(allonge9[p.weapon]||1.3),-.6,.6)),-1.5,1.4);poser(h)}poser(mix(haut,h,sol))}
  if(figurines.pret)tenir(p,0)
 }
 // Une arme trop longue pour le geste se relève d'elle-même : jamais rien sous le sable.
 const vD=V(),vN=V();M18.relever=(p,marge=.02)=>{const m=p.weapons?.[p.weapon]?.children[0],main=p.sword.parent;if(!m||!p.sword.visible||main===world)return;for(let i=0;i<4;i++){p.sword.updateWorldMatrix(true,true);const e=plusBas(p,m)-marge;if(e>-.002)return;vD.set(0,0,-1).transformDirection(p.sword.matrixWorld);vN.set(-vD.z,0,vD.x);if(vN.lengthSq()<1e-4)return;main.getWorldQuaternion(qB).invert();vN.normalize().applyQuaternion(qB);p.sword.quaternion.premultiply(qA.setFromAxisAngle(vN,Math.asin(clamp(-e/(allonge9[p.weapon]||1.3),0,.6))))}}
 // Le point le plus haut d'une pièce, dans le monde.
 const vB=V();M18.sommet=(m,v)=>{const B=m.geometry.userData.extremes18??=extremes(m.geometry);let h=-99;for(let i=0;i<B.length;i+=3){vB.set(B[i],B[i+1],B[i+2]).applyMatrix4(m.matrixWorld);if(vB.y>h){h=vB.y;v.copy(vB)}}return v}
 // Plantée : elle garde sa place dans le monde, que la main soit dessus ou non. S.fiche18 : la matrice ; ficher la relève, garder la remet à chaque image (k : de 1, plantée, à 0, revenue dans la main).
 M18.ficher=(p,S)=>{p.sword.updateWorldMatrix(true,false);S.fiche18=p.sword.matrixWorld.clone()}
 const tenirLa=(o,M,k)=>{o.parent.updateWorldMatrix(true,false);if(k<1)qB.copy(o.quaternion);mA.copy(o.parent.matrixWorld).invert().multiply(M).decompose(o.position,o.quaternion,vA);if(k<1){o.position.multiplyScalar(k);o.quaternion.slerpQuaternions(qB,qA.copy(o.quaternion),k)}}
 M18.garder=(p,S,k=1)=>{if(!S.fiche18||p.sword.parent===world)return;tenirLa(p.sword,S.fiche18,k)}
 M18.rendreArme=(p,S)=>{if(S)S.fiche18=null;p.sword.position.set(0,0,0);p.sword.scale.copy(un9)}
 // Planter loin de la main une arme, un écu : la pointe au point voulu [x, , z], le reste où il tombe. Rend sa place dans le monde.
 const enfonce={hammer:.05,axe:.10,spear:.24}
 M18.planter=(p,S,[x,,z],{cap=0,haut=-1.46,mord}={})=>{
  const m=p.weapons?.[p.weapon]?.children[0],q=new T.Quaternion().setFromEuler(eA.set(haut,S.h+cap,0,'YXZ')),l=V(0,0,-(allonge9[p.weapon]||1.3)).applyQuaternion(q),o=V(x-l.x,S.sol+1.4,z-l.z),M=S.fiche18=new T.Matrix4().compose(o,q,un9);if(!m)return M
  M18.garder(p,S);p.sword.updateWorldMatrix(false,true);o.y-=plusBas(p,m)+(mord??enfonce[p.weapon]??.16);return M.compose(o,q,un9)}
 M18.planterEcu=(p,S,[x,,z],{cap=0,penche=.18,mord=.07}={})=>{
  const m=p.worn?.ecu?.m,q=new T.Quaternion().setFromEuler(eA.set(penche,S.h+cap,0,'YXZ')),o=V(x,S.sol+.6,z),M=S.ecu18=new T.Matrix4().compose(o,q,un9);S.bras18??=p.shield.position.clone();if(!m)return M
  M18.garderEcu(p,S);p.shield.updateWorldMatrix(false,true);o.y-=plusBas(p,m)+mord;return M.compose(o,q,un9)}
 M18.garderEcu=(p,S)=>{if(S.ecu18&&p.shield.parent!==world)tenirLa(p.shield,S.ecu18,1)}
 M18.rendreEcu=(p,S)=>{if(!S?.bras18)return;p.shield.position.copy(S.bras18);p.shield.quaternion.identity();p.shield.scale.copy(un9);S.ecu18=S.bras18=null}
 // L'écu se tourne vers l'œil, k de 0 à 1 : à la dernière image, on doit lire ses armes.
 M18.montrerEcu=(p,k)=>{const o=p.shield;if(k<.01||!o.visible||o.parent!==p.hands[0].hand)return;o.updateWorldMatrix(true,false);vD.set(0,0,-1).transformDirection(o.matrixWorld);vN.setFromMatrixPosition(o.matrixWorld);const e=angleDiff(atan2(R9.oeil.x-vN.x,R9.oeil.z-vN.z),atan2(vD.x,vD.z)),h=clamp(e*.75,-.62,.62)*k;o.parent.getWorldQuaternion(qB).invert();o.quaternion.premultiply(qA.setFromAxisAngle(vN.set(0,1,0).applyQuaternion(qB),h))}
 // Les poings se ferment sur autre chose que l'arme et l'écu : qD, qG, l'orientation dans le monde de ce que tiennent la droite et la gauche, le long de -z.
 const vX=V(1,0,0);M18.serrer=(p,qD,qG)=>{if(!figurines.pret||!p.sword.visible)return;for(const [m,o,q,x] of [[p.hands[1],p.sword,qD,0],[p.hands[0],p.shield,qG,-PI/2]]){if(!q||o.parent!==m.hand)continue;m.hand.getWorldQuaternion(qB).invert();o.quaternion.copy(qB).multiply(q);if(x)o.quaternion.multiply(qA.setFromAxisAngle(vX,x))}tenir(p,0)}
 // ---- Une main ouverte ---------------------------------------------------------------------------------------------------------
 // L'index se lève : le vrai gantelet de l'armure portée, dont on redresse un doigt, phalange par phalange. La vraie main s'efface pendant ce temps.
 // Ce que l'on sait d'une main fermée (atelier) : les doigts partent du dos (z négatif), plient sous la paume et reviennent. À droite, l'index est du côté des x négatifs, contre le pouce.
 const doigts=new WeakMap(),PH=[{d:[-.038,-.085],f:[-.095,-.012],a:.20},{d:[-.080,-.020],f:[-.075,.070],a:.13},{d:[-.068,.062],f:[.030,.088],a:.22}] // début et fin de chaque phalange (y, z), et de combien elle plie encore une fois tendue
 M18.index=G=>{
  let g=doigts.get(G);if(g)return g;const J=G.attributes.skinIndex,P=G.attributes.position,X=G.index,N=G.attributes.normal,D=G.attributes.dye,T9=[],os=joints.indexOf('fistR');for(let i=0;i<X.count;i+=3)if(J.getX(X.getX(i))===os)T9.push([X.getX(i),X.getX(i+1),X.getX(i+2)])
  // Les morceaux qui se touchent, chacun dans sa boîte.
  const cle=i=>P.getX(i).toFixed(4)+P.getY(i).toFixed(4)+P.getZ(i).toFixed(4),pere=new Map(),tete=k=>{while(pere.get(k)!==k)k=pere.get(k);return k};for(const q of T9){const K=q.map(cle);for(const k of K)if(!pere.has(k))pere.set(k,k);for(const k of K)pere.set(tete(k),tete(K[0]))}
  const boites=new Map();for(const q of T9){const r=tete(cle(q[0])),b=boites.get(r)||boites.set(r,{lo:[9,9,9],hi:[-9,-9,-9]}).get(r);for(const i of q)[P.getX(i),P.getY(i),P.getZ(i)].forEach((v,c)=>{b.lo[c]=min(b.lo[c],v);b.hi[c]=max(b.hi[c],v)})}
  let trouves=0;for(const b of boites.values()){b.ph=b.lo[0]>-.112&&b.hi[0]<-.045&&b.lo[1]>-.125&&b.hi[1]-b.lo[1]<.13?b.hi[2]<.004&&b.lo[2]>-.102&&b.lo[1]<-.09?0:b.lo[2]>.03?2:b.hi[2]>.05&&b.lo[2]<0?1:-1:-1;if(b.ph>=0)trouves|=1<<b.ph}
  const entier=trouves===7,p9=[],n9=[],d9=[],s9=[],chaine=[];{let y=PH[0].d[0],z=PH[0].d[1],cumul=0;for(const h of PH){const l=hypot(h.f[0]-h.d[0],h.f[1]-h.d[1]),a0=atan2(h.f[1]-h.d[1],h.f[0]-h.d[0]);cumul+=h.a;const a1=PI-cumul;chaine.push({y,z,w:a1-a0,dy:h.d[0],dz:h.d[1]});y+=cos(a1)*l;z+=sin(a1)*l}}
  // Une main de cuir ou nue est d'un seul tenant : on lui ajoute un doigt tendu, pris au gantelet d'acier, teint comme elle.
  const pose=(i,h,G9=G)=>{const P9=G9.attributes.position,N9=G9.attributes.normal,D9=G9.attributes.dye;let x=P9.getX(i),y=P9.getY(i),z=P9.getZ(i),a=N9.getX(i),b=N9.getY(i),c=N9.getZ(i);if(h>=0){const q=chaine[h],co=cos(q.w),si=sin(q.w),u=y-q.dy,v=z-q.dz;y=q.y+co*u-si*v;z=q.z+si*u+co*v;const e=co*b-si*c;c=si*b+co*c;b=e}p9.push(x,y,z);n9.push(a,b,c);d9.push(D9.getX(i),D9.getY(i),D9.getZ(i));s9.push(os,0,0,0)}
  for(const q of T9){const h=entier?boites.get(tete(cle(q[0]))).ph:-1;for(const i of q)pose(i,h)}
  if(!entier){const F=figurine('suit',0)||G,X2=F.index,J2=F.attributes.skinIndex,P2=F.attributes.position,ton=D.getX(T9[0]?.[0]||0);for(let i=0;i<X2.count;i+=3){const K=[0,1,2].map(k=>X2.getX(i+k));if(J2.getX(K[0])!==os)continue;const c=[0,1,2].map(k=>K.reduce((s,j)=>s+P2.array[j*3+k],0)/3),h=c[0]>-.050||c[0]<-.103||c[1]>.03?-1:c[2]>.045&&c[1]>-.085?2:c[2]>-.012&&c[1]<-.045&&c[2]<.08?1:c[2]>-.098&&c[1]<-.03&&c[2]<-.004?0:-1;if(h<0)continue;const n=d9.length/3;for(const j of K)pose(j,h,F);for(let k=n;k<n+3;k++)d9[k*3]=ton}}
  g=new T.BufferGeometry();for(const [k,x,w] of [['position',p9,3],['normal',n9,3],['dye',d9,3],['skinIndex',s9,4]])g.setAttribute(k,new T.Float32BufferAttribute(x,w));g.userData.entier=entier;doigts.set(G,g);return g
 }
 let main18=null;coulisses.file.push(()=>{main18=M18.main=new T.Mesh(new T.BufferGeometry(),a.cloak);main18.frustumCulled=false;main18.castShadow=true;main18.visible=false})
 // k : la main levée remplace la vraie. axe : vers où pointe le doigt, dos : vers où regarde le dos de la main, tous deux dans le repère du corps.
 const xA=V(),yA=V(),zA=V()
 M18.lever=(p,axe,dos)=>{const m=main18,o=p.hands[1];if(!m||p.outfit!=='armure'||!p.suit?.geometry)return false;if(m.parent!==p.body)p.body.add(m);m.geometry=M18.index(p.suit.geometry);m.material=p.suit.material;m.visible=true;yA.copy(axe).normalize().negate();zA.copy(dos).negate();zA.addScaledVector(yA,-zA.dot(yA)).normalize();xA.crossVectors(yA,zA);m.quaternion.setFromRotationMatrix(mA.makeBasis(xA,yA,zA));m.position.copy(o.hand.position);o.b.fist.scale.set(.001,.001,.001);return true}
 M18.baisser=p=>{if(main18?.parent){main18.parent.remove(main18);main18.visible=false}p.hands[1].b.fist.scale.set(1,1,1)}
 // ---- L'image ------------------------------------------------------------------------------------------------------------------
 // Ces entrées ont leurs plans et leur lumière : l'habillage commun de la présentation (gros plans d'ouverture, étendard, pluie d'or) leur laisse la place, à qui les a payées seulement.
 // S.flou18, de 0 à 1 : le fond se voile derrière lui (parade.js), le temps d'un gros plan. S.point18 : à combien de mètres l'image est nette.
 const grande=k=>!!M18.grandes[k]&&A.en?.cle===k&&!!L[k].court&&A.en.E===L[k]
 {const a0=parade.aide;parade.aide=k=>k===undefined?(grande(A.en?.cle)?(A.en.flou18||0)>.02:a0()):grande(k)?false:a0(k)}
 // Quand il renverse la tête, la maille ferme le bas du heaume (coiffe.js), comme pour l'orage.
 if(typeof coiffe13==='object'){const h0=coiffe13.pour.has.bind(coiffe13.pour);coiffe13.pour.has=k=>h0(k)||grande(k)}
 {const p0=parade.prises;parade.prises=(p,...q)=>{const k=A.de(p);if(!M18.grandes[k])return p0(p,...q);if(A.longue(p))return [];const E=L[k];if(!E?.court)return p0(p,...q);L[k]=E.court;try{return p0(p,...q)}finally{L[k]=E}}} // un rival a la version serrée : ses gros plans d'ouverture restent
 // Même quand le sol tremble, l'œil ne passe jamais dessous.
 {const v0=A.vue;A.vue=(p,x,cote)=>{const r=v0(p,x,cote);if(grande(A.en?.cle)||M18.grandes[A.en?.cle]){const y=level(r.p[0],r.p[2])+.11;if(r.p[1]<y)r.p[1]=y}return r}}
 M18.nettete=S=>{parade.flou=S.flou18||0;if(parade.sujet&&S.flou18>.02)Object.assign(parade.sujet,{d:S.point18||0,r:4.4})}
 // Du sable qui a du relief. La matière même de la lice (lice.js), au même endroit du monde : même grain, mêmes ornières, même ombre ; on lui donne seulement une hauteur, et le jour y accroche.
 // hauteur : en GLSL, le corps de « float haut18(vec2 P, vec2 q) », en mètres, lu pour les sommets et pour la lumière ; q : l'attribut trait du maillage. couleur : le corps de « vec3 ton18(vec2 P, vec2 q) », qui multiplie le sable.
 // mouille : le corps de « float eau18(vec2 P, vec2 q) », de 0 à 1 ; à 1, une flaque où le ciel se mire. fondu : le bord se défait en grains (trait va de -1 à 1).
 M18.sable=(cle,u,{tete='',hauteur='return 0.;',couleur='return vec3(1.);',mouille='',fondu=0})=>{
  const q=piste.sol.material,m=new T.MeshLambertMaterial({color:0xffffff,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),F=`${tete}\nfloat haut18(vec2 P,vec2 q){${hauteur}}`;m.customProgramCacheKey=()=>'sable18'+cle
  m.onBeforeCompile=(s,r)=>{q.onBeforeCompile.call(m,s,r);Object.assign(s.uniforms,u);const mal=[],change=(t9,de,vers)=>{if(!t9.includes(de))mal.push(de);return t9.replace(de,vers)}
   s.vertexShader=change(change(s.vertexShader,'void main() {',`attribute vec2 trait;varying vec2 vTrait;${F}\nvoid main() {`),'#include <begin_vertex>','#include <begin_vertex>\nvTrait=trait;transformed.y+=haut18((modelMatrix*vec4(position,1.)).xz,trait);')
   let f9=change(s.fragmentShader,'void main() {',`varying vec2 vTrait;${F}\nvec3 ton18(vec2 P,vec2 q){${couleur}}${mouille?`\nfloat eau18(vec2 P,vec2 q){${mouille}}`:''}\nvoid main() {`)
   f9=change(f9,'NmS=normalize(vec3(dh.x*dPy.y-dh.y*dPx.y,det,dh.y*dPx.x-dh.x*dPy.x)*sign(det));','NmS=normalize(vec3(dh.x*dPy.y-dh.y*dPx.y,det,dh.y*dPx.x-dh.x*dPy.x)*sign(det));{vec2 tx=dFdx(vTrait),ty=dFdy(vTrait);float dt=dPx.x*dPy.y-dPx.y*dPy.x,h0=haut18(P,vTrait),e9=.006;if(abs(dt)>1e-12){vec2 qx=(tx*dPy.y-ty*dPx.y)/dt,qz=(ty*dPx.x-tx*dPy.x)/dt;vec2 g9=vec2(haut18(P+vec2(e9,0.),vTrait+qx*e9),haut18(P+vec2(0.,e9),vTrait+qz*e9))-h0;NmS=normalize(vec3(NmS.x-NmS.y*g9.x/e9,NmS.y,NmS.z-NmS.y*g9.y/e9));}}');f9=change(f9,'diffuseColor.rgb=mix(sableC,dallage,inc*.93);','diffuseColor.rgb=mix(sableC,dallage,inc*.93)*ton18(P,vTrait);')
   if(fondu)f9=f9.replace('void main() {','void main() {\n{float b18=max(abs(vTrait.x),abs(vTrait.y))+.46*(texture2D(uVoile,vLieu.xz*.55).r-.5)+.14*(texture2D(uVoile,vLieu.xz*3.1).g-.5);if(b18>.90-.16*fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))))discard;}') // le bord se défait en grains : pas de couture
   if(mouille)f9=change(f9,',flaque=smoothstep(.80,.88,mouille);',';mouille=max(mouille,eau18(P,vTrait));float flaque=smoothstep(.80,.88,mouille);')
   if(mouille)f9=f9.replace('-mouille*.35);','-mouille*.35)*(1.-smoothstep(.40,.72,eau18(P,vTrait)));') // la neige n'y tient pas : l'eau a gelé, on s'y mire encore
   s.fragmentShader=f9;if(mal.length)console.error('machinerie : le sable a changé',mal.join(' | '))}
  return m}
 // Une onde dans le sable : un anneau qui court autour d'un point, et derrière lui des rides qui restent. Une seule nappe : douze cercles qui dorment, vingt-six qui suivent la crête.
 // rider(où [x, y, z], où en est la crête, sa hauteur, celle des rides, { jusque : jusqu'où elles vont ; traine : ce qui suit la crête }) ; sans rien, elle se couche.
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
 // Un éclat de soleil au bout d'un fer : une étoile à quatre branches, toujours face à l'œil. taille en mètres ; 0 : il s'éteint.
 let feu18=null;coulisses.file.push(()=>{feu18=M18.etoile=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,fog:false,uniforms:{ou:{value:V()},k:{value:new T.Vector2(1,1)},teinte:{value:new T.Color()}},
  vertexShader:'uniform vec3 ou;uniform vec2 k;varying vec2 q;void main(){q=position.xy;vec4 v=viewMatrix*vec4(ou,1.);v.xyz*=1.-.12/max(.3,-v.z);v.xy+=q*k.x;gl_Position=projectionMatrix*v;}',
  fragmentShader:'uniform vec2 k;uniform vec3 teinte;varying vec2 q;void main(){float r=length(q),c=exp(-r*r*46.)+.30*exp(-r*r*7.)*(1.-r),b=exp(-abs(q.x)*46.)*exp(-abs(q.y)*4.2)+exp(-abs(q.y)*46.)*exp(-abs(q.x)*4.2);float e=(c+b*.9)*smoothstep(1.,.55,r)*k.y;if(e<.004)discard;gl_FragColor=vec4(mix(teinte,vec3(1.),min(1.,c*.9))*e,1.);}'}));feu18.frustumCulled=false;feu18.renderOrder=6;feu18.visible=false;world.add(feu18)})
 M18.eclat=(q,taille,force=1,couleur=0xffd890)=>{if(!feu18)return;feu18.visible=taille>.01&&force>.01;if(!feu18.visible)return;const u=feu18.material.uniforms;u.ou.value.copy(q);u.k.value.set(taille,force);u.teinte.value.setHex(couleur)}
 // De nos mètres vers les siens : [à sa droite, devant lui, au-dessus du sable]. L'envers de R9.la.
 M18.ici=(S,q)=>{const x=q.x-S.x,z=q.z-S.z,c=cos(S.h),s=sin(S.h);return [x*c-z*s,-x*s-z*c,q.y-S.sol]}
 // ---- Ce que l'eau montre ------------------------------------------------------------------------------------------------------------
 // Un vrai reflet, tant que S.mire18 existe (parade.js l'appelle juste avant de composer l'image). L'œil passe sous l'eau, à la même profondeur qu'il est haut, et regarde vers le ciel : il voit celui qui entre, avec son
 // heaume à lui, et derrière lui les gradins. Le cadre se resserre sur la flaque : l'image est petite, et fine. Les gradins, qui ne bougent pas, ne sont pris qu'une fois.
 {const oeil=new T.PerspectiveCamera(),av=V(),ht=V(),dr=V(),ar=V(),v4=new T.Vector4(),m4=new T.Matrix4(),moitie=new T.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),ton=new T.Color();oeil.matrixAutoUpdate=oeil.matrixWorldAutoUpdate=false
  const U9=M18.mire={uMire:{value:null},uMireM:{value:new T.Matrix4()},uMireF:{value:null},uMireD:{value:new T.Matrix4()},uMireO:{value:V()},uMireK:{value:new T.Vector2()}},rts=[null,null]
  const cadrer=(y,bords,marge)=>{const E=camera.matrixWorld.elements;ht.set(E[4],-E[5],E[6]);ar.set(E[8],-E[9],E[10]);dr.crossVectors(ht,ar).normalize();ht.crossVectors(ar,dr);oeil.matrixWorld.makeBasis(dr,ht,ar).setPosition(E[12],2*y-E[13],E[14]);oeil.matrixWorldInverse.copy(oeil.matrixWorld).invert();m4.multiplyMatrices(camera.projectionMatrix,oeil.matrixWorldInverse)
   let x0=9,x1=-9,y0=9,y1=-9;for(const [x,z] of bords){v4.set(x,y,z,1).applyMatrix4(m4);const w=max(.05,v4.w),X=clamp(v4.x/w,-1.1,1.1),Y=clamp(v4.y/w,-1.1,1.1);x0=min(x0,X);x1=max(x1,X);y0=min(y0,Y);y1=max(y1,Y)}
   const mx=(x1-x0)*marge+.02,my=(y1-y0)*marge+.02;x0-=mx;x1+=mx;y0-=my;y1+=my;const sx=2/(x1-x0),sy=2/(y1-y0);oeil.projectionMatrix.set(sx,0,0,-(x0+x1)/(x1-x0),0,sy,0,-(y0+y1)/(y1-y0),0,0,1,0,0,0,0,1).multiply(camera.projectionMatrix);oeil.projectionMatrixInverse.copy(oeil.projectionMatrix).invert()}
  const tirer=(k,W,H,enfants)=>{const rt=rts[k]??=new T.WebGLRenderTarget(W,H,{samples:4,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter}),cible=R.getRenderTarget(),fond=world.background,garde=world.children,lie=world.matrixWorldAutoUpdate,ombres=R.shadowMap.autoUpdate,voile=R.getClearAlpha(),avant=world.onBeforeRender,apres=world.onAfterRender;R.getClearColor(ton)
   const L=[];world.traverseVisible(o=>{if(o.isLight)L.push(o)});world.children=[...L,...enfants];world.background=null;world.matrixWorldAutoUpdate=false;world.onBeforeRender=world.onAfterRender=()=>{};R.setClearColor(0,0);R.shadowMap.autoUpdate=false
   try{R.setRenderTarget(rt);R.clear();R.render(world,oeil)}finally{R.setRenderTarget(cible);world.children=garde;world.background=fond;world.matrixWorldAutoUpdate=lie;world.onBeforeRender=avant;world.onAfterRender=apres;R.setClearColor(ton,voile);R.shadowMap.autoUpdate=ombres}return rt.texture}
  // bords : des points du tour de la flaque [x, z] ; sauf : ce que l'eau ne doit pas montrer (elle-même).
  M18.mirer=(S,y,bords,sauf)=>{const p=S.p;if(shadowSun&&!shadowSun.shadow.map)return;p.root.updateMatrixWorld(true) // sans carte des ombres (la finesse vient de changer), les matières éclairées ne se dessinent pas : l'image d'avant reste
   if(!U9.uMireF.value){const caches=[...sauf,p.root,p.shadow,skyDome].filter(o=>o?.visible);for(const o of caches)o.visible=false;cadrer(y,bords,.30);try{U9.uMireF.value=tirer(1,512,256,world.children.filter(o=>!o.isLight&&o.visible))}finally{for(const o of caches)o.visible=true}U9.uMireD.value.copy(moitie).multiply(oeil.projectionMatrix).multiply(oeil.matrixWorldInverse);U9.uMireO.value.setFromMatrixPosition(oeil.matrixWorld)}
   cadrer(y,bords,.16);const L=[];p.root.traverseVisible(o=>{if(o.frustumCulled){o.frustumCulled=false;L.push(o)}});try{U9.uMire.value=tirer(0,768,448,[p.root])}finally{for(const o of L)o.frustumCulled=true}U9.uMireM.value.copy(moitie).multiply(oeil.projectionMatrix).multiply(oeil.matrixWorldInverse);U9.uMireK.value.x=1}
  M18.rts18=rts;M18.ternir=()=>{rts.forEach((q,i)=>{q?.dispose();rts[i]=null});U9.uMire.value=U9.uMireF.value=null;U9.uMireK.value.x=0}}
 // Rendre flou celui qui entre, le temps d'un plan où l'on regarde autre chose : il passe avec le décor, que la parade (parade.js) dessine derrière et sans détail.
 M18.flouter=(p,oui)=>{const o=oui?land:world;for(const m of [p.root,p.shadow]){if(m.parent!==o)o.add(m);if(oui)m.updateMatrixWorld(true)}}
 // ---- Le compagnon ----------------------------------------------------------------------------------------------------------------
 // Tant que « cacher » est vrai, il n'est pas encore là : on ne le verrait qu'à moitié, ou sous la lame. Appelé juste avant l'image.
 M18.bete=(p,cacher)=>{if(p!==a||typeof escorte!=='object'||!escorte.avec)return;const q=pals.get(a);if(q&&cacher)q.g.visible=false}
 // Une clameur qui prend d'un coup : dix mille gorges ouvertes à la fois, des cris qui dépassent, deux ou trois sifflets. Celles de la bande (rumeur.js) montent plus lentement et viennent par-dessous.
 {const {mouler,mode,souffle,masse,al}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
  mouler('clameur18',2.1,0.17,2,x=>{for(const [lo,hi,k,a9,d9,r9] of [[420,820,2.3,.045,.75,9],[760,1300,1.9,.030,.62,12],[1500,2300,.85,.025,.50,15],[2500,3600,.45,.03,.40,19],[180,420,1.5,.06,.70,6]])souffle(x,al(0,.05),{a:a9,d:d9*al(.85,1.1),lo:lo*al(.94,1.06),hi:hi*al(.94,1.06),k,rude:r9*al(.8,1.2)})
   for(let i=0;i<20;i++){const q=.02+.9*al(0,1)**1.6,f=al(190,460),d9=al(.07,.16),k=va(.18);for(let h=1;h<5;h++)mode(x,q,f*h*al(.995,1.005),d9*(h<3?1:.6),k*[1,.9,1.1,.6][h-1])}
   for(let i=0;i<3;i++){const q=.25+.6*al(0,1),f=al(1900,2600);masse(x,q,f,f*al(1.25,1.5),al(.10,.18),.10);masse(x,q+.16,f*1.4,f*.9,.12,.08)}})}
 // ---- Prêt avant l'heure -----------------------------------------------------------------------------------------------------------
 // Au menu et entre deux manches, un petit geste à la fois : les sons se forgent, les emblèmes se peignent. Vrai tant qu'il reste à faire.
 M18.loger=(L9=[a,b].map(p=>[p,A.de(p)]))=>{for(const [p,k] of L9){const G=M18.grandes[k];if(!G||!A.longue(p))continue;if(G.sons?.some(q=>grenier.garnir?.(q)))return true;if(G.preparer?.(p))return true}return false}
 // À l'étal d'Aubin, tout se fait derrière le voile noir, avant la première image.
 M18.voile=k=>{if(veiled)while(M18.loger([[a,k]]));}
 M18.bruit=(S,k,o)=>R9.bruit(k,S.son9?{...o,vers:S.son9.g}:o)
 coulisses.file.push(()=>{if(typeof aisance!=='object'||!aisance.loge)return;const l0=aisance.loge;aisance.loge=()=>l0()||!!figurines.pret&&!roam.active&&M18.loger()})
 listeners.push(name=>{if(name==='round'&&coulisses.pret)etaler((function*(){while(M18.loger())yield})(),'machinerie')})
 M18.finir=(p,S)=>{M18.calme();M18.baisser(p);M18.rendreArme(p,S);M18.rendreEcu(p,S);S.flou18=0;p.regard18=p.jambes18=null;M18.eclat(null,0);M18.rider(null);M18.flouter(p,false)}
}
//@@ vivats.js
'use strict'
// Les vivats. « Salut à la foule », en grand : la pointe de sa lame traîne dans le sable ; elle se lève, et partout où elle passe les gradins se lèvent avec elle ; il la plante,
// porte un doigt à sa visière : plus un bruit. Puis le fer jaillit vers le ciel et l'arène entière explose, fleurs et serpentins ; une rose vient se poser sur lui.
// Qui l'a payée voit tout cela. Les rivaux gardent la version serrée de pompes.js. Sans carte graphique, elle sert à tout le monde.
//   vivats18.objets : la rose, les fleurs, les serpentins, le sillon ; tous naissent en coulisse et dorment cachés.
const vivats18={}
if(machinerie18.pointer){
 const U18=vivats18,M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,canal,etape,alea,secousse,boum,clameur,poussiere,onde,bout,grains}=A.outils,doux=R9.doux
 const lin=c=>{const k=new T.Color(c);return [k.r,k.g,k.b]},mele=(p,q,u)=>p.map((v,i)=>mix(v,q[i],u))
 const capeDe=p=>wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,second:p.team,hem:gold}
 // ---- Une fleur ---------------------------------------------------------------------------------------------------------------
 // Un pétale : une feuille courbe, née sur l'axe, qui s'ouvre de « ouvre » radians, se creuse en cuillère et roule son bord. Chaque point garde sa couleur, du cœur sombre au bord clair.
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
 // La rose : un cœur serré, trois rangs de pétales de plus en plus ouverts, cinq sépales, une tige qui penche, deux épines, trois feuilles. Origine au bas du cœur, tige vers le bas.
 const rose18=()=>{const F=new Fleur(),r=dice(71),s=lin(0x5c0510),b=lin(0xd0142c),b2=lin(0xee4a52),v=lin(0x2f5a1f),v2=lin(0x1f4417)
  for(let i=0;i<3;i++)F.petale({tour:i*tau/3+.3,ouvre:-.06,l:.078,w:.040,roule:.35,creux:1.1,r0:.006,y0:.010,cs:s,cb:mele(s,b,.65),nu:4,nv:4})
  for(let i=0;i<4;i++)F.petale({tour:i*tau/4+.9+r(-.1,.1),ouvre:.20,l:.092,w:.052,roule:.75,creux:.85,r0:.012,cs:s,cb:b,nu:4,nv:4})
  for(let i=0;i<5;i++)F.petale({tour:i*tau/5+.2+r(-.12,.12),ouvre:.52+r(-.05,.05),l:.104,w:.062,roule:1.15,creux:.60,r0:.012,cs:mele(s,b,.3),cb:mele(b,b2,.55),nu:4,nv:5,ple:.6})
  for(let i=0;i<5;i++)F.petale({tour:i*tau/5+.85+r(-.12,.12),ouvre:1.02+r(-.08,.08),l:.108,w:.066,roule:1.35,creux:.42,r0:.010,cs:mele(s,b,.45),cb:b2,nu:4,nv:5,ple:1})
  for(let i=0;i<5;i++)F.feuille([.008*sin(i*tau/5),.004,.008*cos(i*tau/5)],i*tau/5+.4,.062,.011,v,-.25)
  const T9=Array.from({length:8},(_,i)=>{const u=i/7;return [.050*u*u,-.36*u,.022*sin(u*2.4)]});F.tige([[0,.006,0],...T9.slice(1)],u=>.0125-.0045*u,v2,6)
  for(const [k,h] of [[2,.4],[4,2.9]])F.feuille(T9[k],h,.026,.0055,v2,.5);for(const [k,h,l] of [[3,1.2,.13],[3,2.0,.10],[5,4.2,.12]])F.feuille(T9[k],h,l,.030,v,.35)
  return F.geometrie()}
 // Une fleur lancée : la même, en beaucoup plus simple. Ce qui est rouge prendra la teinte de chacune.
 const fleur18=()=>{const F=new Fleur(),s=[.30,.30,.30],b=[1,1,1],v=lin(0x2f5a1f);for(let i=0;i<5;i++)F.petale({tour:i*tau/5,ouvre:.95,l:.100,w:.060,roule:.9,creux:.35,cs:s,cb:b,nu:2,nv:3});for(let i=0;i<4;i++)F.petale({tour:i*tau/4+.5,ouvre:.30,l:.080,w:.046,roule:.6,creux:.7,cs:s,cb:[.86,.86,.86],nu:2,nv:2})
  F.tige([[0,.004,0],[.006,-.10,0],[.020,-.21,.004]],.0085,v,3);F.feuille([.008,-.11,0],1.1,.095,.026,v,.4);return F.geometrie()}
 // ---- Ce qui vole ---------------------------------------------------------------------------------------------------------------
 // uX : l'heure de la fête, qui sait ralentir. Chaque chose connaît d'avance d'où elle part, où elle tombe et en combien de temps.
 const uX={value:-9},uSol={value:0},VOL=`uniform float uX,uSol;attribute vec4 depart,but,robe;
  float h18(float n){return fract(sin(n*12.9898)*43758.5453);}
  vec3 lieu18(float t,vec4 d,vec4 b){float u=clamp((t-d.w)/b.w,0.,1.),h=1.25*b.w*b.w;vec3 p=mix(d.xyz,b.xyz,u*(1.12-.12*u));p.y=mix(d.y,b.y,u)+h*4.*u*(1.-u)*.62;return p;}
  mat3 tourne18(vec3 a){vec3 c=cos(a),s=sin(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}`
 const serie=(g,n)=>{const q=new T.InstancedBufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.setIndex(g.index);for(const k of ['depart','but','robe']){const b=new T.InstancedBufferAttribute(new Float32Array(n*4),4);b.setUsage(T.DynamicDrawUsage);q.setAttribute(k,b)}q.instanceCount=n;return q}
 // Un voile de lumière à travers les pétales : ce qui est à contre-jour s'allume au lieu de noircir.
 const translucide='{float d18=max(0.,dot(-normal,normalize(vec3(viewMatrix*vec4(uSoleil18,0.)))));outgoingLight+=diffuseColor.rgb*(.10+.42*d18);}\n#include <opaque_fragment>'
 coulisses.file.push(()=>{
  const O=U18.objets={},cacher=m=>{m.visible=false;m.frustumCulled=false;world.add(m);return m},soleil=s=>{s.uniforms.uSoleil18=airs.uJour;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uSoleil18;').replace('#include <opaque_fragment>',translucide)}
  const mR=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});mR.customProgramCacheKey=()=>'rose18';mR.onBeforeCompile=soleil
  O.rose=cacher(new T.Mesh(rose18(),mR));O.rose.castShadow=true
  // Les fleurs : trois couleurs de pétales par arène, tirées de sa cape ; elles tournoient, puis restent couchées sur le sable.
  const mF=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});mF.customProgramCacheKey=()=>'fleurs18';mF.onBeforeCompile=s=>{Object.assign(s.uniforms,{uX,uSol});soleil(s)
   s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\n'+VOL).replace('#include <beginnormal_vertex>',`float t18=uX-depart.w,g18=robe.w,u18=clamp(t18/but.w,0.,1.),fin18=smoothstep(.90,1.,u18);vec3 a18=vec3(g18*9.+t18*(3.+4.*g18),g18*40.+t18*2.*(g18-.5),t18*(2.+3.*h18(g18*7.)));a18=mix(a18,vec3(1.35+.5*(h18(g18*3.)-.5),g18*40.,.35*(h18(g18*5.)-.5)),fin18);mat3 M18=tourne18(a18);vec3 objectNormal=M18*normal;`)
    .replace('#include <begin_vertex>','vec3 transformed=M18*(position*(.85+.5*h18(g18*11.)))+lieu18(uX,depart,but);transformed.y=max(transformed.y,uSol+.012+.02*h18(g18*13.)*step(.01,position.y));if(t18<0.)transformed=vec3(0.,-60.,0.);').replace('#include <color_vertex>','#include <color_vertex>\nvColor.rgb=color.g>color.r*1.3?color:color*robe.rgb;')}
  O.fleurs=cacher(new T.Mesh(serie(fleur18(),U18.N=170),mF))
  // Les serpentins : une bande enroulée autour de sa propre course. La tête file, le reste se déroule derrière elle et retombe en spirale.
  {const n=30,P=[],I=[];for(let i=0;i<=n;i++){P.push(i/n,-1,0,i/n,1,0);if(i<n){const a=i*2;I.push(a,a+1,a+2,a+1,a+3,a+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I)
   const m=new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide});m.customProgramCacheKey=()=>'serpentins18';m.onBeforeCompile=s=>{Object.assign(s.uniforms,{uX,uSol});soleil(s)
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vRobe18;\n'+VOL).replace('#include <beginnormal_vertex>',`float k18=position.x,g18=robe.w,t18=uX-k18*(.34+.22*g18),nait=smoothstep(0.,.10,uX-depart.w-.02);vec3 p18=lieu18(t18,depart,but),q18=lieu18(t18+.03,depart,but),V18=q18-p18;float v18=length(V18);V18=v18>1e-4?V18/v18:vec3(0.,1.,0.);
     vec3 N18=normalize(cross(V18,vec3(.31,.95,.12))),B18=cross(V18,N18);float pose18=smoothstep(.86,1.,(t18-depart.w)/but.w),a18=k18*(17.+9.*h18(g18*3.))+uX*(3.+2.*g18)+g18*40.,r18=(.05+.13*k18)*(1.+.5*h18(g18*9.))*nait;vec3 D18=cos(a18)*N18+sin(a18)*B18,objectNormal=normalize(D18+.35*V18);
     vRobe18=mix(robe.rgb,vec3(1.,.93,.76),step(.5,fract(k18*7.+g18))*step(.45,h18(g18*17.)));`)
     .replace('#include <begin_vertex>',`vec3 transformed=p18+D18*r18+V18*position.y*.023*(1.-.35*k18);transformed.xz+=pose18*.42*k18*vec2(cos(g18*50.+k18*3.),sin(g18*50.+k18*3.));transformed.y=max(transformed.y,uSol+.010+.05*max(0.,sin(a18))*pose18);if(uX<depart.w+.01||uX<depart.w+k18*.02)transformed=lieu18(uX,depart,but)-vec3(0.,60.*step(uX,depart.w),0.);`)
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vRobe18;').replace('#include <color_fragment>','diffuseColor.rgb=vRobe18;')}
   O.serpentins=cacher(new T.Mesh(serie(g,U18.R=70),m))}
  // Le sillon : une bande de sable à deux bourrelets, le long de la course de la pointe. Il n'existe que derrière elle.
  {const n=U18.nS=84,m9=U18.mS=12,P=new Float32Array((n+1)*(m9+1)*3),V9=[],N9=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=m9;j++){V9.push(i/n,j/m9*2-1);N9.push(0,1,0);if(i<n&&j<m9){const a=i*(m9+1)+j,b=a+m9+1;I.push(a,a+1,b,a+1,b+1,b)}}
   const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('trait',new T.Float32BufferAttribute(V9,2));g.setIndex(I);const u=O.sillonU={uFront:{value:0}}
   const m=M18.sable('sillon',u,{tete:'uniform float uFront;',
    hauteur:`float a=abs(q.y),n=textureLod(uVoile,P*1.7,0.).r,k=textureLod(uVoile,P*5.3,0.).g+.6*(textureLod(uVoile,P*17.,0.).r-.5),vif=smoothstep(0.,.05,q.x)*smoothstep(0.,.022,uFront-q.x);return .001+vif*(.031*exp(-pow((a-.42+.12*(k-.5))/.20,2.))*(.30+1.25*n)*(.80+.4*k)*smoothstep(1.,.80,a));`,
    couleur:`float a=abs(q.y),vif=smoothstep(0.,.05,q.x)*smoothstep(0.,.022,uFront-q.x);return mix(vec3(1.),vec3(.50,.44,.40),vif*smoothstep(.30,.06,a))*mix(1.,.88,vif*smoothstep(1.,.5,a));`})
   m.side=T.DoubleSide;O.sillon=cacher(new T.Mesh(g,m));O.sillon.receiveShadow=true;O.sillon.userData.sol18=true}
 })
 const {mouler,mode,souffle,masse,al,chance}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 // Le fer qui traîne : des grains sous l'acier, et l'acier qui chante à peine. Le souffle d'un doigt : « chut ». Les serpentins : un petit pop de carton. La foule qui monte comme une marée.
 mouler('racle18',1.5,0.1,2,x=>{souffle(x,0,{a:.30,d:.42,lo:900,hi:5600,k:1.1,rude:13});souffle(x,.05,{a:.3,d:.4,lo:260,hi:1300,k:1.0,rude:9});souffle(x,0,{a:.2,d:.5,lo:1800,hi:7600,k:1.3,n:520});for(let i=0;i<14;i++){const q=al(.02,1.1);mode(x,q,al(2300,2700),al(.02,.06),va(.10));mode(x,q,al(3900,4700),al(.01,.03),va(.07))}})
 mouler('chut18',.62,0.12,2,x=>{souffle(x,0,{a:.07,d:.13,lo:2300,hi:8200,k:1.7});souffle(x,.02,{a:.09,d:.10,lo:1200,hi:3000,k:.35})})
 mouler('houle18',2.2,.13,2,x=>{for(let i=0;i<3;i++)souffle(x,i*.45,{a:.62,d:.42,lo:260+100*i,hi:820+420*i,k:1.2+.6*i,rude:5+i*2});souffle(x,.5,{a:.9,d:.36,lo:1100,hi:2600,k:.9,rude:9})})
 mouler('pop18',.22,0.13,5,x=>{masse(x,0,al(210,320),90,.018,1.4);souffle(x,0,{a:.0006,d:.007,lo:500,hi:6400,k:2.4});souffle(x,.01,{a:.02,d:.05,lo:1800,hi:7000,k:.5,n:900})})
 mouler('petales18',1.6,0.06,2,x=>{souffle(x,0,{a:.3,d:.32,lo:1500,hi:6800,k:.8,rude:6});souffle(x,.1,{a:.4,d:.3,lo:2600,hi:8000,k:.7,n:240})})
 // ---- La partition ----------------------------------------------------------------------------------------------------------------------------
 //   quitte : la pointe se détache du sable ; plante : elle s'y enfonce ; doigt : l'index à la visière [monte de, à ; redescend de, à] ; tait : plus un souffle ; coup : tout explose ;
 //   lent : le ralenti d'après [vitesse, s'installe de, à, se lève de, à], compté depuis le coup ; pose : l'œil revient à lui ; rose : elle se pose.
 const Q18=U18.Q={quitte:1.26,plante:3.06,serre:3.22,doigt:[3.12,3.38,3.78,3.90],tait:3.48,coup:3.94,lent:[.15,.07,.20,.70,1.32],pose:5.06,rose:5.78,fin:6.80}
 // Le geste : un seul grand cercle. La pointe traîne derrière lui, passe à sa droite, monte au-dessus des gradins pendant qu'il tourne, redescend devant lui et se plante.
 // b : la main droite, a : l'écu, c : le corps (dans l'ordre de noms), cap, haut : où pointe la lame, comptés depuis la place qu'il aura à la fin (0 : droit vers l'œil, tau : le cercle est bouclé), sol : de combien elle est tenue au sable.
 const GESTE={noms:['rx','ry','rz','tx','ty','bas','py'],
  tour:[[0,2.52],[1.20,2.84],[1.50,3.14],[1.78,3.62],[2.06,4.74],[2.46,5.40],[2.76,5.86],[2.92,6.18],[3.06,tau]],
  cap:[[0,-.40],[1.06,.40],[1.26,.60],[1.50,1.32],[1.78,2.20],[2.04,3.68],[2.44,4.20],[2.74,4.66],[2.88,5.44],[3.00,6.18],[3.06,tau]],
  haut:[[1.20,-.50],[1.42,-.12],[1.62,.34],[1.80,.62],[2.08,.86],[2.46,.62],[2.70,.72],[2.86,1.26],[2.93,.66],[3.0,-1.0],[3.04,-1.42]],
  sol:[[1.08,1],[1.28,0],[2.97,0],[3.05,1]],
  b:[[0,.70,-.06,.20],[1.20,.74,-.02,.20],[1.50,.90,.36,.04],[1.80,.88,.72,-.02],[2.08,.80,.90,-.30],[2.46,.84,.82,-.36],[2.70,.78,.88,-.34],[2.86,.48,1.14,-.28],[2.96,.26,.92,-.50],[3.05,.10,.42,-.58],[3.12,.10,.44,-.57]],
  a:[[0,-.60,.04,-.20],[1.20,-.52,.10,-.34],[1.80,-.66,-.02,.14],[2.50,-.64,-.05,.16],[2.86,-.70,.10,-.08],[3.06,-.58,.04,-.24],[3.12,-.58,.04,-.24]],
  c:[[0,-.14,.10,0,-.18,.12,.06,0],[1.10,-.18,.16,0,-.16,.26,.10,0],[1.32,-.10,.18,0,-.02,.30,.10,0],[1.90,.06,.06,0,.14,.40,.01,.02],[2.60,.14,-.04,0,.18,.16,0,.03],[2.84,.18,0,0,.16,0,0,.04],[3.02,-.24,0,0,-.10,0,.15,-.02],[3.10,-.26,0,0,-.12,0,.17,-.02],[3.32,-.10,.02,0,-.04,0,.06,0]],
  s:[[0,-.04,-.08,.05,.10],[2.84,-.10,-.16,.12,.14]]}
 // Une lance est trop longue pour raser la terrasse : elle se dresse d'abord, elle tourne ensuite.
 const LONGUE={cap:[[0,-.30],[1.06,.24],[1.30,.36],[1.48,.62],[1.78,2.20],[2.04,3.68],[2.44,4.20],[2.74,4.66],[2.88,5.44],[2.98,6.18],[3.06,tau]],haut:[[1.20,-.26],[1.32,-.04],[1.50,.98],[1.66,1.12],[1.84,1.06],[2.10,.96],[2.46,.72],[2.70,.78],[2.86,1.26],[2.95,.50],[3.02,-.42],[3.06,-.42]],sol:[[1.08,1],[1.28,0],[2.94,0],[3.00,1]]}
 const partie=(p,k)=>p.armed&&(allonge9[p.weapon]||1.3)>1.7?LONGUE[k]:GESTE[k]
 // Le bond de joie, les deux bras au ciel ; puis la lame qui s'abaisse et l'écu qui se tourne vers l'œil.
 const FETE={noms:GESTE.noms,
  b:[[3.32,.10,.44,-.57],[3.90,.44,.40,-.50],[4.04,.58,1.18,-.16],[4.80,.60,1.14,-.16],[5.30,.86,.62,-.12],[5.74,.88,.48,-.16],[6.80,.88,.47,-.16]],
  a:[[3.32,-.58,.02,-.24],[3.90,-.62,.10,-.30],[4.06,-.90,.62,.02],[4.80,-.90,.58,.0],[5.36,-.76,.24,-.26],[6.80,-.75,.23,-.27]],
  c:[[3.32,-.10,.02,0,-.02,0,.06,0],[3.90,-.16,0,0,-.06,0,.20,0],[4.04,.20,0,0,.12,0,-.03,.05],[4.80,.17,0,0,.10,0,0,.04],[5.26,.09,0,0,.06,0,.02,.02],[5.66,.07,.02,0,.03,.08,.01,.01],[5.86,.07,.02,0,-.06,.46,.01,.01],[6.22,.07,.02,0,-.06,.46,.01,.01],[6.46,.07,.01,0,.05,.06,0,.01],[6.86,.07,.01,0,.05,.06,0,.01]],
  l:[[3.90,.10,.30],[4.03,.02,1.50],[4.80,.02,1.46],[5.30,-1.05,.62],[5.74,-1.18,.38],[6.80,-1.18,.40]]}
 // Combien le public se retient : il murmure tant que la lame monte (seule la vague le lève), il exulte quand elle se plante, il se tait, il explose.
 const PUBLIC=[[0,.97],[2.72,.95],[3.04,.10],[3.16,.10],[3.46,1.13],[3.92,1.13],[3.94,0]],DOIGT=[.03,.575,-.67]
 // Où vont ses yeux pendant qu'il fait taire l'arène : un côté, l'autre, puis toi. [de côté, vers le haut, ouverture, colère, joie]
 const YEUX=[[3.12,0,0,1,.2,0],[3.42,0,0,.74,.35,0],[3.50,.085,.004,.70,.35,0],[3.60,.085,.004,.70,.35,0],[3.66,-.085,.004,.70,.35,0],[3.76,-.085,.004,.70,.35,0],[3.82,0,0,.86,.25,0],[3.94,0,0,1,.1,0]]
 const v1=V(),v2=V(),v3=V(),vHaut=V(-.06,1,-.04),vDos=V(.36,.05,-1)
 const doigter=X=>etape(...Q18.doigt.slice(0,2),X)*(1-etape(...Q18.doigt.slice(2),X)),AVANCE=.62 // les premières fleurs sont parties avec le cri : à la coupe, elles volent déjà
 const saluer={T:Q18.fin,bref:.2,dit:Q18.coup+.42,Q:Q18,gros:false,film:film([0,{a:[-.60,.04,-.20],b:[.74,-.02,.14],l:[0,0]}],[Q18.fin,{}]),
  debut(p,S){
   const O=U18.objets;M18.voile('foule');S.son9=canal();S.feu9={};S.image9=()=>M18.nettete(S);S.suite=0;S.seme=0;S.trace=[];S.flou18=0;S.nez=[-.6,1.3,0];uSol.value=S.sol;uX.value=-9;p.h=S.h+piste(GESTE.tour,S.t0)[0];presente.poser(p,S.x,S.z,p.h);for(const k in O)if(O[k].isMesh)O[k].visible=false
   const c=capeDe(p);S.teintes=[c.main,c.second??c.main,c.hem??0xffcb53,0xfff4e4,0xd8323c];O.sillonU.uFront.value=0},
  pas(p,S,X,d){
   const Q=Q18,u=X-Q.coup,apres=u>=0,bruit=(k,o)=>M18.bruit(S,k,o)
   p.h=S.h+piste(GESTE.tour,X)[0]-(X>=Q.serre?tau:0);tenir(p,X<Q.serre+.10?GESTE:FETE,X);{const k=doigter(X),m=p.mise9;if(m&&k>0)m.b=m.b.map((v,i)=>mix(v,DOIGT[i],k)+(i===1?.07*sin(PI*k)*(X<Q.tait?1:0):0))}
   p.regard18=X>Q.plante&&X<Q.coup?piste(YEUX,X):null
   // Le temps : après l'explosion, tout reste un instant suspendu.
   {const [v,a0,a1,b0,b1]=Q.lent;S.lent=apres?mix(mix(1,v,etape(a0,a1,u)),1,etape(b0,b1,u)):1}if(apres)S.suite+=d*S.lent;uX.value=apres?S.suite+AVANCE:-9
   // Le public : il murmure, se lève sous la pointe, exulte quand la lame se plante, se tait d'un doigt, puis bondit d'un seul élan, et retombe au ralenti.
   const tait=etape(Q.doigt[0]+.06,Q.tait,X)*(apres?0:1);M18.humeur(apres?1.5:.2,piste(PUBLIC,X)[0]);if(apres)M18.pied.value.set(S.suite<.5?S.suite*.62+.04:(S.suite-.5)%.62*.55,S.suite<.5?.46:.24*Math.exp(-(S.suite-.5)*.9),S.h,1)
   if(apres)S.une('sonne',Q.coup,()=>{if(typeof cohue==='object')cohue.sonne=t+3})
   // La lumière : elle baisse à mesure que l'on se tait ; il n'y a plus que lui. Puis tout le soleil d'un coup.
   const nuit=etape(1.2,1.7,X)*(1-etape(2.80,3.06,X));Object.assign(S.feu9,{hemi:(1-.26*nuit)*mix(1,.62,tait)*(apres?1+.22*Math.exp(-u*3):1),soleil:(1-.36*nuit)*mix(1,.66,tait)*(apres?1+.30*Math.exp(-u*3):1),froid:1,expo:apres?1+.10*Math.exp(-u*4)*(doux?.3:1):1})
   this.sons(p,S,X,bruit);if(p.cape)parade.souffler(p,apres?.95*Math.exp(-S.suite*1.5)+.14:.34*etape(1.4,2.0,X)*(1-etape(2.7,3.0,X)),1);if(apres)p.cime9=[.34*Math.exp(-S.suite*2.4)*cos(S.suite*9),.05*sin(X*3)]
   if(apres)this.fete(p,S,X,d,u)
  },
  // Ce que l'on entend.
  sons(p,S,X,bruit){
   const Q=Q18
   S.une('racle',.04,()=>bruit('racle18',{g:.95,v:.86,q:0}));S.une('leve',Q.quitte-.02,()=>{foley(420,1500,1.1,.10);const q=bout(p,1);poussiere(q.x,q.z,{n:4,v:.9,taille:.16,force:.4,haut:.5,rayon:.04})})
   S.une('houle',Q.quitte+.10,()=>bruit('houle18',{g:.95,v:1.1}));for(const [i,x] of [[0,1.62],[1,2.06],[2,2.50]])S.une('oh'+i,x,()=>{const q=bout(p,1);rumeur.jouer?.(i>1?'hourra':'oh',{gain:.20+.10*i,vitesse:.94+.06*i,x:q.x*1.5,z:q.z*1.5})})
   S.une('plante',Q.plante,()=>{const q=bout(p,1);boum(58,.52,.6);foley(1500,240,.16,.34);tone(1180,1160,.9,'sine',.05);tone(1770,1745,.7,'sine',.025);R9.secoue(1.0);poussiere(q.x,q.z,{n:18,v:2.2,taille:.32,force:.5,haut:.5,rayon:.12})})
   S.une('chut',Q.doigt[1]-.04,()=>bruit('chut18',{g:1,v:.92}));S.une('tait',Q.tait,()=>S.son9?.taire(.14));S.une('coeur',Q.tait+.02,()=>parade.son.coeur(.40))
   S.une('coup',Q.coup,()=>{S.son9?.rendre();boum(52,.62,.9);boum(104,.30,.35);foley(2600,420,.6,.40);tone(1320,1290,.8,'sine',.06);bruit('clameur18',{g:1.25});cheer(1.9);rumeur.jouer?.('hourra',{gain:.95,plat:true});rumeur.jouer?.('bravo',{gain:.55,plat:true,attente:.5});rumeur.jouer?.('appel1',{gain:.42,plat:true,attente:.18});R9.secoue(1.3);poussiere(S.x,S.z,{n:22,v:3.4,taille:.46,force:.5,haut:.5,rayon:.4})
    for(let i=0;i<7;i++)bruit('pop18',{g:alea(.35,.8),v:alea(.8,1.25),q:.02+i*.07+alea(.05)})});S.une('petales',Q.coup+.25,()=>bruit('petales18',{g:.9}));S.une('hourra2',Q.coup+1.35,()=>rumeur.jouer?.('hourra',{gain:.5,vitesse:.92,plat:true}));S.une('rose',Q.rose,()=>{tone(1568,1560,.5,'sine',.045);tone(2349,2340,.4,'sine',.02);foley(2600,900,.08,.12)})
  },
  // La fête : un premier bouquet part des gradins avec le cri, un second passe par-dessus l'œil, et il en pleut encore jusqu'à la dernière image.
  // Rien de long ne retombe entre l'œil et lui : il reste bien en vue.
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
   // Des pétales, partout dans l'air, qui finissent de tomber avec l'image.
   S.pet=(S.pet||0)+d*S.lent*46;while(S.pet>1){S.pet--;const h=alea(tau),r=alea(.4,3.4);grains.jette(5,S.x+sin(h)*r,S.sol+alea(2.2,4.6),S.z+cos(h)*r,alea(-.5,.5),-alea(.1,.7),alea(-.5,.5),alea(.030,.058),alea(1.5,2.5),S.teintes[floor(alea(S.teintes.length))])}
  },
  // La main sur l'arme, le doigt, la rose : réglés quand le corps est posé.
  apres(p,S,X){
   const Q=Q18,O=U18.objets
   if(p.armed){
    if(X<Q.plante){const s=piste(partie(p,'sol'),X)[0];M18.pointer(p,S.h+piste(partie(p,'cap'),X)[0],piste(partie(p,'haut'),X)[0],{sol:s,mord:X>2.5?mix(.02,.16,etape(2.98,3.06,X)):.022})}
    else if(X<Q.coup){if(!S.fiche18){M18.pointer(p,S.h,-1.42,{sol:1,mord:.16});M18.ficher(p,S)}M18.garder(p,S)}
    else if(S.fiche18)M18.rendreArme(p,S)}
   // L'index devant la visière.
   const k=doigter(X);if(X>Q.doigt[0]&&X<Q.doigt[3]+.02&&k>.01)M18.lever(p,vHaut,vDos);else M18.baisser(p)
   // Le sillon derrière la pointe ; l'œil la suit tant qu'elle traîne.
   const q=p.armed?bout(p,1,v1):p.hands[1].hand.getWorldPosition(v1);if(X<Q.quitte-.04)S.nez=M18.ici(S,q)
   if(X<Q.quitte+.3&&p.armed){const T9=S.trace,l=T9.at(-1);if(X<Q.quitte-.04&&(!l||hypot(q.x-l[0],q.z-l[1])>.012))T9.push([q.x,q.z]);this.creuser(S)}
   if(X>Q.pose)M18.montrerEcu(p,etape(Q.pose,Q.pose+.6,X));if(X>Q.coup+.5)this.tomber(p,S,X)
  },
  creuser(S){const O=U18.objets,T9=S.trace,g=O.sillon.geometry,P=g.attributes.position.array,n=U18.nS,m=U18.mS;if(T9.length<3){O.sillon.visible=false;return}O.sillon.visible=true;O.sillonU.uFront.value=min(1,(T9.length-1)/n)
   for(let i=0;i<=n;i++){const k=min(i,T9.length-1),q=T9[k],e=T9[max(0,k-3)],f=T9[min(T9.length-1,k+3)],l=hypot(f[0]-e[0],f[1]-e[1])||1,nx=-(f[1]-e[1])/l,nz=(f[0]-e[0])/l;for(let j=0;j<=m;j++){const x=(j/m*2-1)*.165,o=(i*(m+1)+j)*3;P[o]=q[0]+nx*x;P[o+1]=S.sol;P[o+2]=q[1]+nz*x}}g.attributes.position.needsUpdate=true},
  // La rose descend en tournant, et se pose sur l'épaule droite, du côté de l'œil.
  tomber(p,S,X){const O=U18.objets,Q=Q18,k=clamp((X-Q.coup-.5)/(Q.rose-Q.coup-.5)),r=O.rose;r.visible=true;const e=p.hands[1].shoulder;e.updateWorldMatrix(true,false);const but=e.localToWorld(v2.set(.10,.235,-.10)),h=1-k,la=R9.la(S,.5+1.5*h*h+.22*sin(k*9)*h,.35+1.1*h,0)
   r.position.set(mix(la[0],but.x,k*k),but.y+3.2*h*h*(1.2-.2*h)+.02*abs(sin((X-Q.rose)*14))*Math.exp(-max(0,X-Q.rose)*7)*(X>Q.rose?1:0),mix(la[2],but.z,k*k));const pose=etape(.82,1,k);r.rotation.set(mix(.5+k*5,-.62,pose),S.h+mix(k*7,.5,pose),mix(.6*sin(k*8),-.95,pose),'YXZ');r.scale.setScalar(1.25)},
  vue:(()=>{
   const Q=Q18
   // Au ras du sable, tout contre la pointe qui traîne ; elle se lève, l'œil recule et s'ouvre avec elle, en glissant à l'envers du cercle. Le doigt, de tout près. L'explosion, d'en bas. Et lui.
   const LARGE=[[1.02,-.35,3.15,.17,-.75,1.0,.30,35],[1.45,-.60,4.10,.24,-.10,.2,1.10,42],[1.86,-.74,5.05,.32,.50,-.2,1.66,42],[2.45,-.84,5.70,.40,1.02,-.6,1.92,41],[3.06,-.72,5.55,.48,.50,-.2,1.48,38],[3.30,-.70,5.50,.48,.50,-.2,1.46,38]]
   const v=R9.vues(
    [Q.serre,(u,X,p,S)=>{const q=piste(LARGE,X),k=etape(1.02,1.76,X),[s,f,y]=S.nez,x=X/1.2,w=p.armed?0:y;return {de:mele([s+mix(.50,.34,x),f+mix(1.0,1.24,x),mix(.105,.15,x)+w*.8],q.slice(0,3),k),a:mele([s-.09,f-.12,mix(.13,.19,x)+w*.8],q.slice(3,6),k),f:mix(34,q[6],k),large:.55}}],
    [Q.coup,u=>({de:[mix(.44,.30,ease(u)),mix(2.04,1.80,ease(u)),mix(1.26,1.32,u)],a:[.02,.10,mix(1.47,1.51,u)],cote:-.06,large:.3,f:mix(36,34,u)})],
    [Q.pose,(u,X)=>{const x=X-Q.coup;return {phi:mix(.02,.14,u),D:mix(2.75,4.55,ease(x/1.15)),y:mix(.17,.30,u),vise:mix(1.62,1.96,ease(x/1.15)),f:mix(62,56,u),cote:-.2}}],
    [Q.fin,(u,X)=>{const x=X-Q.pose;return {phi:mix(-.62,-.36,etape(0,1.5,x)),D:mix(4.7,4.35,etape(0,1.5,x)),y:mix(.62,.86,etape(0,1.4,x)),vise:mix(1.50,1.40,etape(0,1.2,x)),f:mix(44,41,etape(0,1.4,x))}}])
   return (p,S,X,u)=>{
    const r=v(p,S,X,u);R9.cadrer(S,r);const O=U18.objets,serre=X>=Q.serre&&X<Q.coup,q=p.armed?bout(p,1,v3):p.hands[1].hand.getWorldPosition(v3)
    // Les gradins se lèvent là où pointe le fer, et restent debout après lui.
    {const f=etape(Q.quitte+.06,Q.quitte+.40,X)*(1-etape(2.90,3.20,X)),az=M18.azimut(q,p.armed?p.hands[1].hand.getWorldPosition(v2):p.hands[1].shoulder.getWorldPosition(v2),22.5);if(f>0&&X<2.76){S.az0??=az;S.az=az;const e=angleDiff(az,S.az0);if(abs(e)>.03)S.sens18=e<0?-1:1}M18.vague.value.set(S.az??az,f,.15,9*(S.sens18||1))}
    // Un éclat de soleil au bout de l'arme, tant qu'elle passe sur les gradins, et quand elle jaillit.
    {const x=X-Q.coup,e=x>=0?Math.exp(-x*2.2)*1.3:.62*etape(1.40,1.66,X)*(1-etape(2.74,2.92,X))*(.8+.2*sin(X*31));M18.eclat(q,e>.02&&!serre?.26+.14*e:0,e*.9,0xffd890)}
    S.flou18=serre?.85:X>=Q.pose?.30*etape(0,.5,X-Q.pose):X<1.7?.80*(1-etape(1.05,1.62,X)):0;S.point18=serre?1.55:X<1.7?mix(1.12,3.6,etape(1.0,1.6,X)):0
    // Sous la visière, une lueur chaude ; dans son dos, un liseré.
    if(serre){R9.eclaire(p,S,0,0xffd9a8,.75,.9,1.5,1.45,3.4);R9.eclaire(p,S,1,0xffc27a,5,-1.0,-1.3,2.3,5)}else R9.eteint(p,S)
    M18.bete(p,X<Q.pose);O.sillon.visible&&=X<Q.serre;return r}
  })(),
  fin(p,S){S.son9?.taire(.4);M18.finir(p,S);R9.eteint(p,S);S.feu9=null;const O=U18.objets;for(const k in O)if(O[k].isMesh)O[k].visible=false;uX.value=-9;p.h=S.h;p.cime9=null;if(p.cape)parade.souffler(p,0);tribunes.chut=0;p.oeil11=undefined}}
 machinerie18.grandes.foule={sons:['clameur18','racle18','chut18','houle18','pop18','petales18']}
 L.foule=Object.assign(saluer,{name:L.foule.name,price:L.foule.price,note:'Là où passe ta lame, les gradins se lèvent. Un doigt, et tout se tait. Puis tout explose.',court:L.foule})
}
//@@ tambour.js
'use strict'
// Le tambour. « Tambour de guerre », en grand : un désert de tout près, et c'est la peau d'un tambour ; la mailloche tombe et le sable saute. Un second coup, et les pieds du public répondent. Le
// roulement se serre, le sable danse, et il dessine l'emblème de celui qui frappe. Les mailloches en l'air, plus un bruit. Un dernier coup : la lice entière se ride jusqu'au mur. Il jette ses mailloches, et d'un bond, l'arme au poing, il est debout sur son tambour.
// Qui l'a payé voit tout cela. Les rivaux gardent la version serrée de pompes.js. Sans carte graphique, elle sert à tout le monde.
//   tambour18.objets : la caisse, la peau, le sable qui dort dessus, les mailloches ; tous naissent en coulisse et dorment cachés.
const tambour18={}
if(machinerie18.pointer){
 const U18=tambour18,M18=machinerie18,A=apparat,L=entrees9,R9=reveils,{film,piste,tenir,canal,etape,alea,secousse,boum,poussiere,bout,grains}=A.outils,doux=R9.doux
 const capeDe=p=>wares.cape.items[(p===a?myLook():p.look)?.cape]||{main:p.team,second:p.team,hem:gold},hexa=c=>'#'+new T.Color(c).getHexString()
 // ---- Les mesures ------------------------------------------------------------------------------------------------------------------------------
 // Tout se compte depuis la place qu'il aura à la fin, qui est celle du tambour : à sa droite, devant lui. LUI : où il se tient pour frapper. FER, ECU : son arme et son écu, plantés en attendant. RAYON, HAUT : la peau ; PENTE : de combien elle s'incline vers l'œil.
 const LUI=[0,-.90],FER=[1.22,.10],ECU=[-1.16,.04],RAYON=.47,HAUT=.82,PENTE=.115,TETE=.092,MANCHE=.38
 // ---- La partition ----------------------------------------------------------------------------------------------------------------------------
 //   un, deux : les coups lents ; roule : le roulement, de, à ; leve : les mailloches au ciel ; coup : le dernier ; lent : le ralenti d'après [vitesse, s'installe de, à, se lève de, à], compté depuis lui ;
 //   jette : les mailloches s'envolent ; pose : il est en l'air ; pied : il retombe debout sur la peau ; toc : une mailloche retombe à son tour.
 const Q18=U18.Q={un:.92,deux:1.82,roule:[2.44,3.27],leve:3.32,coup:3.78,lent:[.16,.06,.18,.62,1.0],jette:4.26,pose:4.80,pied:4.98,toc:5.62,fin:6.68}
 // Chaque coup : [quand, quelle main (1 : la droite), sa force]. Les pieds du public : quand ils touchent les planches.
 const COUPS=[[Q18.un,1,1],[Q18.deux,0,1.05],[Q18.deux,1,1.05],...[2.44,2.62,2.78,2.91,3.02,3.11,3.19,3.27].map((x,i)=>[x,1-i%2,.42+.05*i]),[Q18.coup,0,1.5],[Q18.coup,1,1.5]],PIEDS=[2.12,2.36,2.62,2.84,3.02,3.17]
 // ---- Les objets -------------------------------------------------------------------------------------------------------------------------------
 // uPli : la peau qui vibre [creux du milieu, hauteur des rides, leur course]. uOmbres : l'ombre des deux têtes [x, z, rayon, force]. uDanse : [où en est le dessin de 0 à 3, le tremblement, l'heure, depuis le dernier coup]. uSauts : [depuis le premier coup, depuis le second, depuis le petit, force du petit].
 const uPli={value:V()},uOmbres={value:[new T.Vector4(0,0,.2,0),new T.Vector4(0,0,.2,0)]},uDanse={value:new T.Vector4()},uSauts={value:new T.Vector4(-1,-1,-1,0)}
 const N18=U18.N=1700
 coulisses.file.push(()=>{
  const O=U18.objets={},cacher=m=>{m.visible=false;m.frustumCulled=false;world.add(m);return m}
  // La caisse : un ventre de bois peint, deux cercles de fer doré cloutés, des cordes en zigzag et leurs tirants de cuir, la peau rabattue sur le bord, un berceau de quatre pieds.
  {const M=new Mason(),y0=HAUT-.74;M.lathe(0,y0,0,[[.415,0],[.475,.09],[.525,.28],[.525,.44],[.475,.65],[.430,.735]],0x8d2a21,3,26)
   for(let i=0;i<13;i++){const h=i*tau/13,k=h+tau/26,g=h+tau/13;for(const [u,v,s] of [[h,k,1],[k,g,0]]){const haut=y0+.655,bas=y0+.085,yu=s?haut:bas,yv=s?bas:haut;M.strand([[.490*sin(u),yu,.490*cos(u)],[.532*sin(u+(v-u)*.3),yu+(yv-yu)*.3,.532*cos(u+(v-u)*.3)],[.540*sin(u+(v-u)*.55),yu+(yv-yu)*.55,.540*cos(u+(v-u)*.55)],[.490*sin(v),yv,.490*cos(v)]],[.013,.013,.013,.013],0xe9d7ae,9,5)}M.box(.541*sin(k-tau/52),y0+.30,.541*cos(k-tau/52),.050,.075,.022,0x5b3018,0,{ry:k-tau/52})}
   for(const y of [y0+.07,y0+.665]){M.lathe(0,y,0,[[.470,-.045],[.503,-.032],[.507,0],[.503,.032],[.470,.045]],0xd99a34,4,28);for(let i=0;i<20;i++){const h=(i+.5)*tau/20;M.ball(.506*sin(h),y,.506*cos(h),.016,.016,.016,0xf2c766,4,6)}}
   M.lathe(0,HAUT,0,[[.483,-.075],[.492,-.055],[.488,-.020],[.476,-.004],[RAYON-.004,-.003]],0xdcc59a,0,28);for(let i=0;i<26;i++){const h=i*tau/26;M.ball(.492*sin(h),HAUT-.045,.492*cos(h),.012,.012,.012,0x3a2a20,4,5)}
   for(let i=0;i<4;i++){const h=i*tau/4+tau/8,s=sin(h),c=cos(h);M.strand([[.42*s,y0+.16,.42*c],[.56*s,y0+.10,.56*c],[.66*s,.05,.66*c],[.76*s,-.03+.06*-c,.76*c]],[.036,.040,.040,.046],0x5e3a22,3,7)}M.lathe(0,y0-.005,0,[[0,-.01],[.42,0]],0x4a2d1b,3,20)
   const g=cacher(group(world));M.build(g);O.caisse=g;g.rotation.order='YXZ'}
  // La peau, et sur le devant de la caisse, les armes peintes : une seule image pour les deux (la moitié gauche, la moitié droite).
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
  // Le sable qui dort sur la peau : des centaines de petits cailloux taillés. Chacun connaît quatre places : éparse, en cercles, en étoile, puis dans l'emblème.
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
  // Les mailloches : un manche tourné, une tête bourrée, gainée de cuir cousu et cerclée. La tête est à MANCHE de la main, vers l'avant.
  O.mailloches=[0,1].map(()=>{const M=new Mason();M.at(0,0,0,0,()=>{M.lathe(0,-.17,0,[[0,-.012],[.026,-.008],[.030,.012],[.021,.03],[.0195,.24],[.024,.36],[.024,.46]],0x9a6536,3,9);M.lathe(0,-.06,0,[[.0245,-.05],[.0275,-.04],[.0275,.055],[.0245,.065]],0x4b2816,0,9)
    const TOUR=Array.from({length:12},(_,i)=>{const e=(i/11-.5)*PI*.97;return [max(.004,TETE*cos(e)**.86),.100*sin(e)]});M.lathe(0,MANCHE,0,TOUR,0xe3cda2,9,26);M.lathe(0,MANCHE-.086,0,[[.030,-.022],[.051,-.015],[.058,.004],[.054,.016]],0xd99a34,4,16);M.lathe(0,MANCHE+.0935,0,[[.043,-.006],[.041,.002],[.030,.006],[0,.0075]],0x6d3420,0,16);for(let i=0;i<8;i++){const h=i*tau/8;M.ball(.035*sin(h),MANCHE+.0985,.035*cos(h),.0045,.0035,.0045,0xe9d7ae,0,5)}},{rx:-PI/2});const g=cacher(new T.Group());M.build(g);world.add(g);g.traverse(m=>{m.castShadow=false});return g})
 })
 // ---- L'image de la peau --------------------------------------------------------------------------------------------------------------------------
 // À gauche, le parchemin : ses veines, ses taches, l'endroit que l'on frappe, et l'emblème presque effacé. À droite, les armes peintes sur le bois. Refait seulement si l'emblème ou les couleurs changent.
 U18.peindre=p=>{
  const O=U18.objets;if(!O?.image)return false;const nom=R9.nomBlason(p),c=capeDe(p),cle=[nom,c.main,c.hem].join();if(O.cle===cle)return false;O.cle=cle;const g=O.image.image.getContext('2d'),r=dice(77),S=512;if(!g)return false
  g.clearRect(0,0,1024,512);g.save();g.beginPath();g.rect(0,0,S,S);g.clip();const f=g.createRadialGradient(256,256,20,256,256,262);f.addColorStop(0,'#8a5c33');f.addColorStop(.30,'#96683b');f.addColorStop(.74,'#875a31');f.addColorStop(1,'#5b381d');g.fillStyle=f;g.fillRect(0,0,S,S)
  for(let i=0;i<60;i++){g.globalAlpha=r(.04,.13);g.fillStyle=i%3?'#4e2e17':'#c08f58';g.beginPath();g.ellipse(r(0,S),r(0,S),r(12,80),r(8,40),r(0,3),0,tau);g.fill()}
  g.lineCap='round';for(let i=0;i<40;i++){let x=r(0,S),y=r(0,S),h=r(0,tau);g.globalAlpha=r(.12,.30);g.strokeStyle='#40230f';g.lineWidth=r(.7,2.1);g.beginPath();g.moveTo(x,y);for(let k=0;k<9;k++){h+=r(-.5,.5);x+=cos(h)*r(8,22);y+=sin(h)*r(8,22);g.lineTo(x,y)}g.stroke()}
  // Un cercle aux couleurs de celui qui frappe, et les marques des coups au milieu.
  g.globalAlpha=.85;g.strokeStyle=hexa(c.main);g.lineWidth=13;g.beginPath();g.arc(256,256,228,0,tau);g.stroke();g.globalAlpha=.9;g.strokeStyle=hexa(c.hem??0xe0a840);g.lineWidth=3;for(const l of [219,237]){g.beginPath();g.arc(256,256,l,0,tau);g.stroke()}
  g.globalCompositeOperation='source-atop';for(let i=0;i<300;i++){g.globalAlpha=r(.08,.30);g.fillStyle=i%2?'#7b4f2a':'#b98a55';const h=r(0,tau),d=i<180?r(0,1)**.8*110:r(200,250);g.beginPath();g.ellipse(256+d*cos(h),256+d*sin(h),r(2,11),r(1,5),r(0,3),0,tau);g.fill()}g.restore()
  // Les armes : un écu cerné d'or, l'emblème dedans, un peu de peinture écaillée.
  g.save();g.translate(768,256);const ecu=k=>{g.beginPath();g.moveTo(-190*k,-214*k);g.lineTo(190*k,-214*k);g.lineTo(190*k,-10*k);g.bezierCurveTo(190*k,120*k,80*k,190*k,0,226*k);g.bezierCurveTo(-80*k,190*k,-190*k,120*k,-190*k,-10*k);g.closePath()};g.globalAlpha=1;ecu(1);g.fillStyle='#e2a63c';g.fill();ecu(.90);g.fillStyle='#2a1710';g.fill();ecu(.875);g.fillStyle=hexa(c.main);g.fill()
  g.fillStyle=hexa(blasons[nom]?.color??0xffcb53);R9.embleme(g,nom,0,-22,122);g.fill('evenodd');g.globalCompositeOperation='source-atop';for(let i=0;i<70;i++){g.globalAlpha=r(.12,.5);g.fillStyle=i%2?'#3a1d12':'#7a2a1e';g.beginPath();g.ellipse(r(-190,190),r(-214,226),r(1,7),r(1,4),r(0,3),0,tau);g.fill()}g.restore();O.image.needsUpdate=true;R.initTexture?.(O.image)
  // Où vont les grains pour dessiner l'emblème : on le peint en petit, et l'on tire au sort dans ce qui est plein. Vu de l'œil, le haut est du côté de celui qui frappe.
  try{const n=120,d=U18.brouillon??=Object.assign(document.createElement('canvas'),{width:n,height:n}),q=d.getContext('2d',{willReadFrequently:true});q.clearRect(0,0,n,n);q.fillStyle='#fff';R9.embleme(q,nom,n/2,n/2,n*.355);q.fill('evenodd');const D=q.getImageData(0,0,n,n).data,pleins=[];for(let i=0;i<n*n;i++)if(D[i*4+3]>128)pleins.push(i);const B=O.places.array,e=dice(9)
   for(let i=0;i<N18;i++){let x,z;if(i%5===0||pleins.length<20){const h=e(0,tau),l=.90+e(-1,1)*.022;x=l*sin(h);z=l*cos(h)}else{const k=pleins[floor(e(0,pleins.length))];x=-(((k%n)+e(0,1))/n*2-1);z=-((floor(k/n)+e(0,1))/n*2-1)}B[i*4+2]=x*RAYON;B[i*4+3]=z*RAYON}O.places.needsUpdate=true}catch{}
  return true}
 // ---- Les sons ---------------------------------------------------------------------------------------------------------------------------------
 const {mouler,mode,souffle,masse,al,chance}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 // Une grande peau : les notes d'une membrane ronde, qui descendent un peu ; la claque de la mailloche ; le bois de la caisse. Le sable qui retombe. Mille pieds sur des planches. Une dune qui court.
 mouler('peau18',1.5,0.085,3,x=>{masse(x,0,118,52,.34,3.4);for(const [r,d,k] of [[1,.40,1.5],[1.59,.26,.9],[2.14,.17,.55],[2.30,.14,.4],[2.65,.11,.32],[3.16,.08,.2]])mode(x,.001,58*r*al(.99,1.01),d,va(k,.15));souffle(x,0,{a:.0008,d:.012,lo:240,hi:2600,k:2.0});souffle(x,0,{a:.002,d:.055,lo:70,hi:520,k:2.6});mode(x,.002,al(232,246),.05,.5);mode(x,.002,al(402,420),.03,.3)})
 mouler('gravier18',.8,0.07,3,x=>{for(let i=0;i<150;i++){const q=.05+.62*al(0,1)**.8,k=va(.5,.8)*(1-q);mode(x,q,al(2600,7400),al(.0015,.005),k);if(chance(.3))souffle(x,q,{a:.0003,d:.0015,lo:2500,hi:9000,k})}})
 mouler('pieds18',.7,0.1,3,x=>{for(let i=0;i<34;i++){const q=.004+.085*al(0,1),k=va(.42);masse(x,q,al(86,128),al(46,60),al(.05,.10),k);souffle(x,q,{a:.001,d:.012,lo:160,hi:1200,k:k*.7})}souffle(x,.02,{a:.02,d:.12,lo:50,hi:260,k:1.7})})
 mouler('dune18',2.2,0.1,2,x=>{souffle(x,0,{a:.10,d:.42,lo:180,hi:1500,k:1.6,rude:9});souffle(x,.06,{a:.35,d:.55,lo:900,hi:5200,k:1.1,rude:15});souffle(x,.1,{a:.5,d:.5,lo:2200,hi:8200,k:.7,n:900});souffle(x,0,{a:.02,d:.5,lo:34,hi:120,k:2.2,rude:7})})
 // ---- Le corps ---------------------------------------------------------------------------------------------------------------------------------
 // leve : de combien chaque mailloche est levée, 0 sur la peau, 1 tout en haut. Entre deux coups elle remonte vite, plane, puis tombe en prenant de la vitesse.
 const leve=(X,i)=>{let p=null,n=null;for(const c of COUPS)if(c[1]===i){if(c[0]<=X)p=c;else if(!n)n=c}const un=p&&p[0]===Q18.un,T9=n&&n[0]===Q18.un?.36:n&&n[0]===Q18.deux?.26:.15,monte=p?1-Math.exp(-max(0,X-p[0]-(un?.10:.018))*(un?5.5:n&&n[0]-p[0]<.4?15:8.5)):1,bat=p&&n?min(1,(n[0]-p[0])*2.1+.12):1,chute=n?1-clamp((X-n[0]+T9)/T9)**2.2:1;return max(0,monte)*chute*bat}
 U18.pli=()=>uPli.value.x*.8 // de combien la peau s'enfonce sous la mailloche
 const GESTE={noms:['rx','ry','rz','tx','ty','bas','py'],
  c:[[0,.02,0,0,-.06,0,.05,0],[.60,.06,.05,0,-.04,0,.03,.01],[.92,-.10,.05,0,-.16,0,.09,0],[1.04,-.09,.05,0,-.15,0,.09,0],[1.40,.10,.04,0,.02,.0,.03,.02],[1.72,.16,-.05,0,.06,0,.0,.03],[1.82,-.20,-.05,0,-.14,0,.12,-.02],[2.30,.0,.0,0,.0,0,.06,0],[3.24,-.16,0,0,-.10,0,.12,0],[3.40,.16,0,0,.10,0,.0,.04],[3.62,.20,0,0,.10,0,.0,.05],[3.78,-.30,0,0,-.14,0,.20,-.03],[4.10,-.26,0,0,-.04,0,.18,-.02],[4.44,.02,0,0,.02,0,.06,0],[4.56,.16,0,0,.12,0,-.02,.04],[5.10,.06,0,0,.04,0,.02,.01]]}
 // À la fin : il retombe debout sur la peau, plie les genoux, se redresse, et la lame s'ouvre.
 const FINALE={noms:GESTE.noms,
  b:[[4.80,.62,1.10,-.16],[4.94,.66,1.04,-.10],[5.02,.74,.56,-.06],[5.16,.78,.52,-.08],[5.44,.88,.62,-.10],[5.70,.88,.52,-.17],[6.70,.88,.51,-.17]],
  a:[[4.80,-.86,.62,.04],[4.94,-.90,.58,.04],[5.04,-.74,.02,-.22],[5.18,-.74,.0,-.24],[5.50,-.78,.28,-.28],[6.70,-.77,.26,-.29]],
  c:[[4.80,.10,0,0,-.04,0,0,.03],[4.96,.04,0,0,-.10,0,0,.02],[5.04,-.30,0,0,-.10,0,.22,-.05],[5.16,-.30,0,0,-.08,0,.20,-.04],[5.46,.12,0,0,.08,0,.0,.03],[5.74,.06,.02,0,.02,.0,.02,.01],[6.70,.07,.02,0,.03,.0,.01,.01]],
  l:[[4.80,.05,1.30],[4.96,.0,1.36],[5.05,-.90,-.30],[5.18,-1.05,-.34],[5.46,-1.10,.62],[5.74,-1.12,.42],[6.70,-1.12,.45]]}
 // Combien le public se retient : silence, puis ses pieds, puis plus rien, puis tout.
 const PUBLIC=[[0,1],[1.90,.98],[2.05,.80],[3.20,.72],[3.36,1.13],[3.76,1.13],[3.78,0]]
 const v1=V(),v2=V(),v3=V(),qA=new T.Quaternion(),mA=new T.Matrix4(),eA=new T.Euler()
 const frapper={T:Q18.fin,bref:.2,dit:Q18.coup+.60,Q:Q18,gros:false,film:film([0,{a:[-.42,1.0,-.2],b:[.42,1.0,-.2],l:[0,0]}],[Q18.fin,{}]),
  debut(p,S){
   const O=U18.objets;M18.voile('tambour');S.son9=canal();S.feu9={};S.image9=()=>M18.nettete(S);S.suite=0;S.flou18=0;U18.peindre(p);p.armed=S.arme
   {const q=toTown(S.x,S.z);airs.uSec18?.value.set(q.x,q.z,S.sol+3.4,2.9)} // on vient de l'apporter : ni la caisse ni les mailloches n'ont blanchi
   S.C=[S.x,S.sol,S.z];const l=R9.la(S,...LUI);presente.poser(p,l[0],l[2],S.h);O.caisse.position.set(S.x,S.sol,S.z);O.caisse.rotation.set(-PENTE,S.h,0);O.caisse.visible=true;O.caisse.updateWorldMatrix(true,true);O.mailloches.forEach(m=>{m.visible=true})
   uPli.value.set(0,0,0);uDanse.value.set(0,0,0,0);uSauts.value.set(-1,-1,-1,0);for(const o of uOmbres.value)o.w=0;S.vol=null},
  pas(p,S,X,d){
   const Q=Q18,O=U18.objets,u=X-Q.coup,apres=u>=0,bruit=(k,o)=>M18.bruit(S,k,o),fin=X>=Q.pose
   // Le temps : au premier coup, le sable reste un instant en l'air ; au dernier, tout.
   {const [v,a0,a1,b0,b1]=Q.lent,w=X-Q.un;S.lent=apres?mix(mix(1,v,etape(a0,a1,u)),1,etape(b0,b1,u)):w>0?1-.62*etape(.02,.07,w)*(1-etape(.24,.46,w)):1}S.suite+=d*S.lent;const T9=S.suite;S.une('t1',Q.un,()=>{S.t1=T9});S.une('t2',Q.deux,()=>{S.t2=T9});S.une('t3',Q.coup,()=>{S.t3=T9});S.une('t4',Q.pied,()=>{S.t4=T9})
   // Il frappe derrière sa caisse ; quand la vague est passée sur l'œil, il est en l'air, et il retombe debout dessus.
   {const l=R9.la(S,...(fin?[0,0]:LUI)),w=max(0,Q.pied-X),y=HAUT+.014+4.9*w*w*1.6;p.x=l[0];p.z=l[2];p.h=S.h;p.floor=S.sol+(fin?y:0);tenir(p,fin?FINALE:GESTE,X);p.jambes18=fin?[-1,1].map(c=>{const q=R9.la(S,c*.235,c*.05),r=min(1,w*8);return {x:q[0],y:y+.16*r*(c>0?1.2:.8),z:q[2],rx:-.35*r}}):null}
   if(!fin&&p.mise9){const k0=leve(X,0),k1=leve(X,1),haut=etape(Q.leve-.06,Q.leve+.10,X)*(1-etape(Q.coup-.13,Q.coup-.03,X)),jet=etape(Q.jette-.10,Q.jette+.03,X),bras=(k,c)=>{const b=X>=Q.coup?.16*k:k,e=[c*(mix(.17,.70,ease(b))),mix(.27,.98,b)+.10*sin(PI*b),mix(-.54,-.20,b)];e[0]=mix(e[0],c*.66,haut);e[1]=mix(e[1],1.17,haut);e[2]=mix(e[2],-.16,haut);return [mix(e[0],c*.80,jet),mix(e[1],1.02,jet),mix(e[2],-.18,jet)]};p.mise9.a=bras(k0,-1);p.mise9.b=bras(k1,1);S.leve=[k0,k1];S.haut=haut;S.jet=jet}
   // La peau vibre, le sable suit.
   {let pli=0,ride=0,ph=0;for(const [x,,k] of COUPS){const w=X-x;if(w>=0&&w<.8){const e=k*Math.exp(-w*9);pli-=.040*e*cos(w*62);ride+=.007*k*Math.exp(-w*6);ph=w*60}}if(S.t4!==undefined){const w=T9-S.t4;pli-=.026*Math.exp(-w*9)*cos(w*62)+.008*min(1,w*20);ride+=.004*Math.exp(-w*6);ph=w*60}uPli.value.set(pli,min(.012,ride),ph)
    const roule=etape(Q.roule[0]-.04,Q.roule[0]+.20,X)*(1-etape(Q.roule[1],Q.roule[1]+.05,X)),e=S.t1===undefined?0:min(1,(T9-S.t1)/.30)+(S.t2===undefined?0:min(1,(T9-S.t2)/.30))+etape(Q.roule[0]+.06,Q.roule[1]+.02,X)
    uDanse.value.set(e,roule*(.55+.6*etape(...Q.roule,X)),T9,S.t3===undefined?0:max(1e-4,T9-S.t3));uSauts.value.set(S.t1===undefined?-1:T9-S.t1,S.t2===undefined?-1:T9-S.t2,S.t4===undefined?-1:T9-S.t4,.11)}
   // La vague de sable : elle part de la caisse et court jusqu'au mur ; ses rides restent.
   if(apres){const deux=S.t4!==undefined,w=T9-(deux?S.t4:S.t3),r=deux?.45+11*w:.45+11.6*w;S.front=r;M18.rider(S.C,r,(deux?.085:.27)*etape(0,.05,w)/(1+.05*r)*(1-etape(5.5,8.5,r)),fin&&!deux?0:.044*etape(0,.3,w))}
   // Le public.
   M18.humeur(apres?1.5:.2,piste(PUBLIC,X)[0]);{const n=PIEDS.find(x=>X<x+.10);if(apres){const w=T9-S.t3-(5.8-.45)/11.6;M18.pied.value.set(w>-.05?w+.05:-1,.50*Math.exp(-max(0,w)*1.2),S.h,1)}else M18.pied.value.set(n?X-n+.27:-1,.15,S.h,etape(1.86,2.04,X))}
   // La lumière baisse de coup en coup ; au dernier, elle claque.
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
  // Ce qui suit le dernier coup : la gerbe de sable, la poussière derrière la crête, le mur qui la reçoit.
  suites(p,S,X,d,w){
   S.une('gerbe',Q18.coup,()=>{for(let i=0;i<34;i++){const h=alea(tau),v=alea(.6,3.2);grains.jette(7,S.C[0]+.3*sin(h),S.sol+HAUT+.05,S.C[2]+.3*cos(h),sin(h)*v,alea(1.4,3.6),cos(h)*v,alea(.02,.05),alea(.9,1.8),0xf0c987)}poussiere(S.C[0],S.C[2],{n:20,v:4.2,taille:.5,force:.5,haut:.5,rayon:.6})})
   S.pous=(S.pous||0)+d*S.lent*70;while(S.pous>1){S.pous--;if(S.front<16){const h=S.h+PI+alea(-1.5,1.5)+(Math.random()<.5?PI:0),r=S.front-alea(.1,.7),x=S.C[0]+r*sin(h),z=S.C[2]+r*cos(h);if(hypot(x,z)<20)poussiere(x,z,{n:1,v:1.4,taille:.38,force:.34,haut:.7,rayon:.2})}}
   S.une('mur9',Q18.coup+1.0,()=>{for(let i=0;i<15;i++){const h=S.h+(i-7)*.095;poussiere(20.0*sin(h),20.0*cos(h),{n:3,v:2.2,taille:.62,force:.42,haut:1.5,rayon:.3})}})
  },
  apres(p,S,X){
   const Q=Q18,O=U18.objets,fin=X>=Q.pose
   if(!fin){
    // Les mailloches : la main les tient, la peau les arrête. Au moment du coup, la tête est exactement dessus.
    if(S.jet<.98||!S.vol)for(const i of [0,1]){const m=O.mailloches[i],c=i?1:-1,k=S.leve?.[i]??1,h=p.hands[i].hand.getWorldPosition(v1),haut=S.haut||0;const ouvre=X>=Q.coup?.16*k:k;let phi=mix(mix(-.30,1.16,clamp(ouvre)**.8),1.20,haut);phi=mix(phi,1.1,S.jet||0);const yaw=S.h+c*mix(mix(.16,-.95,clamp(ouvre)),-1.05,max(haut,S.jet||0))
      for(let j=0;j<5;j++){v2.set(-sin(yaw)*cos(phi),sin(phi),-cos(yaw)*cos(phi)).multiplyScalar(MANCHE).add(h);O.caisse.worldToLocal(v3.copy(v2));const y=HAUT+.012+uPli.value.x*.8+TETE*.96,e=y-v3.y,dessus=hypot(v3.x,v3.z)<RAYON+.06;if(!dessus||e<0&&!(k<.03))break;phi=clamp(phi+clamp(e/MANCHE,-.3,.3),-1.1,1.4)}
      m.quaternion.setFromEuler(eA.set(phi,yaw,0,'YXZ'));m.position.copy(h);m.updateMatrixWorld();O.caisse.worldToLocal(v3.copy(v2));const o=uOmbres.value[i],e=max(0,v3.y-HAUT-TETE);o.set(v3.x-.10*e,v3.z+.16*e,TETE*(1.15+1.5*e),.62*Math.exp(-e*2.6))}
    if(X>=Q.jette&&!S.vol){S.vol=O.mailloches.map((m,i)=>({p:m.position.clone(),v:R9.la({x:0,z:0,sol:0,h:S.h},(i?1:-1)*alea(1.0,1.5),alea(-.4,.3),4.6),r:alea(9,13)*(i?1:-1)}));S.volT=S.suite}
    if(S.vol){const w=S.suite-S.volT;O.mailloches.forEach((m,i)=>{const o=S.vol[i];m.position.set(o.p.x+o.v[0]*w,o.p.y+o.v[1]*w-4.9*w*w,o.p.z+o.v[2]*w);m.rotation.set(o.r*w,S.h,0,'YXZ');uOmbres.value[i].w=0})}
    // L'arme et l'écu attendent, plantés de part et d'autre.
    if(S.vol&&X>Q.pose-.02)O.mailloches.forEach(m=>{m.visible=false});if(p.armed){M18.serrer(p,O.mailloches[1].quaternion,O.mailloches[0].quaternion);S.fer??=M18.planter(p,S,R9.la(S,...FER),{haut:-1.46});S.fiche18=S.fer;M18.garder(p,S);if(!S.ecu18)M18.planterEcu(p,S,R9.la(S,...ECU),{cap:.24,penche:.20});M18.garderEcu(p,S)}
   }else{
    if(S.fiche18)M18.rendreArme(p,S);M18.rendreEcu(p,S);M18.montrerEcu(p,etape(Q.pied+.1,5.6,X))
    // L'une des mailloches retombe dans le sable, rebondit, et roule un peu.
    const m=O.mailloches[1],w=X-Q.toc,y=w<0?4.9*w*w:w<.30?4.9*w*(.30-w):w<.44?4.9*(w-.30)*(.44-w):0,l=max(0,min(w,.9)),q=R9.la(S,-1.02-.34*ease(l/.9),.72+.10*l,TETE*.98+y);m.position.set(q[0],q[1],q[2]);m.rotation.set(w<0?-.12+w*10:.10*y,S.h+.9+.8*ease(l/.9),0,'YXZ');m.visible=w>-.7;O.mailloches[0].visible=false;for(const o of uOmbres.value)o.w=0
   }
  },
  vue:(()=>{
   const Q=Q18
   const v=R9.vues(
    // 1. Un désert, au ras des dunes ; la mailloche y tombe comme une montagne, et l'œil saute avec le sable.
    [1.36,(u,X)=>{const k=etape(0,1.0,X),l=etape(Q.un,1.36,X);return {de:[mix(.20,.03,k),mix(.63,.57,k)+.20*l,mix(.848,.862,k)+.150*l],a:[mix(.03,.0,k),-.05,mix(.850,.858,k)+.030*l],f:mix(30,31,k)+3*l,large:.35}}],
    // 2. En grand, d'en bas : lui, son tambour, son arme et son écu plantés ; et les gradins qui répondent.
    [2.44,(u,X)=>({de:[mix(.46,.24,u),mix(3.70,3.05,ease(u)),mix(.32,.40,u)],a:[0,-.35,mix(1.38,1.33,u)],f:mix(48,46,u),large:.5})],
    // 3. Au-dessus de la peau : le sable danse et dessine.
    [3.30,(u,X)=>{const k=ease(u);return {de:[mix(.40,.06,k),mix(1.10,.70,k),mix(1.66,2.06,k)],a:[0,mix(-.08,.0,k),mix(.90,.84,k)],f:mix(40,36,k),large:.3}}],
    // 4. Plus un bruit : ses yeux, et les deux mailloches ouvertes au-dessus de lui.
    [Q.coup,u=>({de:[mix(.30,.20,ease(u)),mix(2.50,2.20,ease(u)),mix(1.02,1.10,u)],a:[0,-.85,mix(1.80,1.84,u)],f:mix(43,41,u),large:.45})],
    // 5. Le dernier coup, au ras du sable : la vague vient droit sur l'œil et lui passe dessus.
    [Q.pose,(u,X,p,S)=>{const w=X-Q.coup,e=[mix(.46,.60,u),mix(3.55,3.80,ease(w/.9)),mix(.27,.25,u)],r=hypot(e[0],e[1])-(S.front||0);e[2]+=.10*Math.exp(-r*r/.35);return {de:e,a:[mix(.06,.0,u),-.4,mix(1.02,1.16,u)],f:mix(48,46.5,u),large:.5}}],
    // 6. Et lui, debout sur son tambour.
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
//@@
