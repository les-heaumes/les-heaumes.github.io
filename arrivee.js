'use strict'
// L'arrivée. Le jeu est chargé (depart.js) : les deux chevaliers de l'affiche se jaugent à contre-jour, dans l'ombre où leurs yeux brillent ; la lumière se lève avec le tambour, ils arment leur coup, puis se ruent au ralenti. L'instant où
// les lames se touchent est l'image du menu, qui reste figée tandis que les planches se plantent dans la secousse. Trois secondes en tout, toujours les mêmes, vues du début à la fin : six temps de musique (ouverture.js), et chaque coupe tombe sur un coup de tambour.
// Un toucher passe à l'image figée.
// Tout est confié au compositeur du navigateur (déplacements et opacités, vitesse 1, jamais de « steps ») : l'image reste fluide pendant que les scripts occupent la machine.
// Ce fichier passe avant tous les autres et ne se sert de rien du jeu. Images et mesures : atelier/arrivee.py. Sans elles, l'affiche se montre tout de suite.
const arrivee={acte:'',jouer:null,ecoute:null,frapper:()=>0,passer(){},finir(){}} // ecoute(quoi,ms,presse) : la bande-son y suit le film ; 'film', 'choc' dans ms millisecondes, 'fini'
{
 // Repère : l'affiche d'origine, 1600 x 980. affiche, fond : ce que couvrent ces images ; croix : où les lames se touchent.
 // Pour chaque chevalier, a à gauche et b à droite : l'endroit du pied à chaque vignette (loin et pres : au début et au choc), puis deux planches. pose (arrivee-pose-a), ce que l'on regarde longtemps : l'attente et
 // la garde armée ; geste (arrivee-a), ce qui file : l'élan et la course. Pour chacune : taille des vignettes, colonnes, place du pied, e pixels de vignette par pixel d'affiche.
 const P9=/*prises*/{"affiche":[0,-120,1680,1155],"fond":[-780,-620,2900,2200],"croix":[1110,320],"large":235,"compte":{"face":3,"garde":2,"arme":8,"ruee":14},"a":{"x":[389,388,388,356,363,396,390,384,376,370,364,358,357,381,454,542,584,619,647,670,691,709,724,736,745,752,758],"y":[909,909,909,909,909,909,909,909,909,909,909,909,909,909,907,906,905,904,903,903,902,902,902,901,901,901,901],"loin":754,"pres":352,"pose":{"w":687,"h":512,"col":5,"e":0.6,"pied":[379,491]},"geste":{"w":476,"h":416,"col":6,"e":0.42,"pied":[265,399]}},"b":{"x":[1814,1815,1815,1840,1835,1808,1813,1818,1824,1830,1834,1839,1840,1820,1761,1688,1652,1622,1599,1578,1560,1544,1531,1520,1513,1506,1501],"y":[878,878,878,878,878,878,878,878,878,878,878,878,878,878,880,881,882,882,883,883,884,884,884,885,885,885,885],"loin":730,"pres":391,"pose":{"w":506,"h":454,"col":5,"e":0.6,"pied":[323,437]},"geste":{"w":366,"h":365,"col":6,"e":0.42,"pied":[222,353]}},"loin":754}/*fin*/
 const A=arrivee,borne=(x,a,b)=>Math.min(b,Math.max(a,x)),doux=u=>u*u*(3-2*u)
 // ---- Le récit ----------------------------------------------------------------------------------------
 A.prises=P9;A.zoom={face:1.1,arme:1.2,garde:1.27};A.temps={face:1.7,arme:.74,garde:.62,ruee:.987,vite:.17} // secondes : tour d'attente, élan, tour de garde, course au ralenti, la même course quand un doigt presse
 A.attente=7000 // le film vaut qu'on l'attende : jusque-là, l'écran de chargement reste (images encore en route)
 A.duree={face:.74,arme:.74,garde:.493,ruee:.987} // le temps passé dans chaque acte : un temps et demi, un temps et demi, un temps, deux temps de 0,4933 s. Le choc tombe à 2,96 s
 // L'acte qui suit, d'après le temps passé dans celui-ci (secondes). La course, elle, part quand le menu s'ouvre : c'est frapper() qui la donne.
 A.suite=(acte,dit)=>dit<A.duree[acte]?acte:{face:'arme',arme:'garde',garde:'ruee'}[acte]||acte
 // Les vignettes d'un acte, dans l'ordre où elles passent ; les attentes font l'aller et le retour.
 A.vignettes=(acte,C=P9.compte)=>{const N=['face','garde','arme','ruee'];let i0=0;for(const n of N){if(n===acte)break;i0+=C[n]}const L=Array.from({length:C[acte]},(_,i)=>i0+i);return acte==='face'||acte==='garde'?[...L,...L.slice(1,-1).reverse()]:L}
 // Ce qui reste à jouer quand le menu s'ouvre : la course entière, au ralenti. Un doigt presse : la fin de l'élan et la course, en moins de quatre dixièmes. Rend [vignettes, millisecondes].
 A.reste=(acte,dit,presse=false)=>{
  const T9=A.temps,ruee=A.vignettes('ruee');if(!presse&&acte!=='face'&&acte!=='arme')return [ruee,Math.round(1000*T9.ruee)]
  const arme=A.vignettes('arme'),reste=acte==='arme'?arme.slice(Math.floor(borne(dit/T9.arme,0,.99)*arme.length)):acte==='face'?arme:[],L=[...reste,...ruee],ms=reste.length?130+30*Math.ceil(reste.length/3):1000*T9.vite,pas=Math.max(1,Math.ceil(L.length*15/ms));return [L.filter((_,i)=>(L.length-1-i)%pas===0),Math.round(ms)]
 }
 // L'œil : quelle taille et quelle place pour le monde, à l'écran. r : le cadre de l'affiche tel que la feuille de style le pose.
 A.cadre=(r,W,H,p=P9)=>{
  const k=r.width/p.affiche[2],x=r.left-p.affiche[0]*k,y=r.top-p.affiche[1]*k,[cx,cy]=p.croix,[fx,fy,fw,fh]=p.fond,sx=x+cx*k,sy=y+cy*k,bas=W<=H?H*.6:H
  const z=Math.min(1,Math.max(.5,sx/(k*(cx-fx)),(W-sx)/(k*(fx+fw-cx)),sy/(k*(cy-fy)),(bas-sy)/(k*(fy+fh-cy)))*1.01),place=Math.min(W-sx,sx-(W>H?W*.15:0))/(k*z)
  return {k,x,y,sx,sy,z,ecart:borne((place-p.large)/p.loin,.45,1),pres:borne((place/A.zoom.garde-p.large)/p.loin,.42,1),vue:z=>`translate3d(${(sx-cx*k*z).toFixed(2)}px,${(sy-cy*k*z).toFixed(2)}px,0) scale(${(k*z).toFixed(5)})`}
 }
 // Sur un écran étroit, ils partent de moins loin ; au choc, chacun est à sa vraie place.
 A.place=(x,ecart,p=P9)=>{const c=p.croix[0],d=Math.abs(x-c),{pres,loin}=x<c?p.a:p.b,L=Math.max(pres+1,loin*ecart);return c+Math.sign(x-c)*(pres+(d-pres)*(L-pres)/(loin-pres))}

 const rideau=document.querySelector('#rideau'),calme=typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion:reduce)').matches
 if(calme)A.zoom={face:1,arme:1,garde:1} // qui préfère moins de mouvement voit le film aussi : sans approche, sans secousse, l'éclair à peine
 if(P9&&typeof document.createElement==='function'&&rideau?.animate&&document.body)try{
  const el=(cls,...k)=>{const e=document.createElement('b');e.className=cls;e.append(...k);return e},lien=(k,f='arrivee-'+k)=>document.querySelector(`link[href^="${f}"]`)?.href||f+'.webp'
  const img=(cls,src)=>{const i=new Image();i.className=cls;i.alt='';i.draggable=false;i.src=src;return i},prete=i=>i.complete&&i.naturalWidth>0
  const fond=img('fond10',lien('fond')),affiche=img('affiche10',lien('','menu-affiche')),cale=el('cale10'),lueur=el('lueur10'),monde=el('monde10',fond),scene=el('scene10',monde),duo={}
  for(const q of 'ab'){
   const s=P9[q],trait=el('traits10'),poudre=el('poudre10'),oeil=el('oeil16'),films={pose:img('',lien('pose-'+q)),fondu:img('',lien('pose-'+q)),geste:img('',lien(q))},boites={}
   for(const g in films){const m=s[g]||s.pose,b=boites[g]=el('case10',films[g]);b.style.cssText=`left:${-m.pied[0]/m.e}px;top:${-m.pied[1]/m.e}px;width:${m.w}px;height:${m.h}px;transform:scale(${1/m.e})`}
   const ombre=el('sombre10'),o=el('jouteur10 '+q,ombre,el('dos10',trait),boites.pose,boites.fondu,boites.geste,el('dos10',poudre));duo[q]={s,o,films,boites,trait,poudre,ombre,oeil};monde.append(o)
  }
  for(const [o,r] of [[fond,P9.fond],[affiche,P9.affiche]])o.style.cssText=`left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px`
  const nuit=el('nuit10'),voile=el('voile10'),eclat=el('eclat10'),onde=el('onde10'),sol=el('onde10 sol10'),grains=el('grains10',el(''),el('')),aube=el('aube16');monde.append(affiche,sol,onde,eclat);scene.append(aube,duo.a.oeil,duo.b.oeil,grains);const toile=el('');toile.id='arrivee10';toile.setAttribute('aria-hidden','true');toile.append(cale,nuit,scene,voile,lueur);toile.style.visibility='hidden';rideau.before(toile)
  const vifs=new Map(),va=(o,K,ms,plus={})=>{const x=o.animate(K,{duration:Math.max(1,ms),fill:'both',easing:'linear',...plus});vifs.get(o)?.cancel();vifs.set(o,x);return x},heure=()=>performance.now()
  let S=null,zoom={de:.5,a:.5,t:0,ms:1,f:doux},debut=0,terme=0,choc=0,la=false,pret=false,clos=false,presse9=false,ouvrir=null,pouls=0
  const mesurer=()=>{S=A.cadre(cale.getBoundingClientRect(),innerWidth,innerHeight)},oeil=()=>zoom.de+(zoom.a-zoom.de)*zoom.f(borne((heure()-zoom.t)/zoom.ms,0,1))
  const cadrer=(a,ms,f=doux,de=oeil())=>{zoom={de,a,t:heure(),ms,f};const n=ms>400?20:8;va(monde,Array.from({length:n+1},(_,i)=>({transform:S.vue(de+(a-de)*f(i/n))})),ms)}
  // Les vignettes : chacune tient sa place jusqu'à la suivante. Le pied, lui, glisse sans saut de l'une à l'autre.
  // de, a : l'écart entre eux au début et à la fin. Quand l'œil s'approche, ils se rapprochent aussi, et personne ne sort de l'image.
  const jouer=(q,L,ms,de=S.pres,a=S.pres)=>{
   const {s,o,films,boites}=duo[q],{T9}=vues(q,'geste'),n=L.length,K=L.flatMap((c,i)=>[{transform:T9(c),offset:i/n},{transform:T9(c),offset:i<n-1?(i+1)/n-1e-4:1}]);va(films.geste,K,ms);boites.geste.style.opacity=1;boites.pose.style.visibility=boites.fondu.style.visibility='hidden'
   const pas=(c,u)=>`translate3d(${A.place(s.x[c],de+(a-de)*doux(u)).toFixed(1)}px,${s.y[c]}px,0)`;va(o,n<2?[{transform:pas(L[0],1)},{transform:pas(L[0],1)}]:L.map((c,i)=>({transform:pas(c,i/(n-1)),offset:i/(n-1)})),ms)
  }
  // Une attente tourne en rond, et chaque vignette se fond dans la suivante : celle du dessous ne change que cachée, celle du dessus que transparente. Le souffle ne s'arrête jamais.
  const attendre=(q,L,ms,e=S.pres)=>{
   const {s,o,films,boites}=duo[q],{T9}=vues(q,'pose'),n=L.length,tenir=(f,de)=>{const K=[];for(let i=de;i<=n-de;i+=2){const t=T9(L[i%n]);K.push({transform:t,offset:Math.max(0,(i-1)/n)},{transform:t,offset:i+1<n?(i+1)/n-1e-4:1})}va(f,K,ms,{iterations:Infinity})};tenir(films.pose,0);tenir(films.fondu,1)
   va(boites.fondu,L.map((_,i)=>({opacity:i%2,offset:i/n})).concat({opacity:0,offset:1}),ms,{iterations:Infinity});boites.pose.style.visibility=boites.fondu.style.visibility='visible';boites.geste.style.opacity=.012
   const p=`translate3d(${A.place(s.x[L[0]],e).toFixed(1)}px,${s.y[L[0]]}px,0)`;va(o,[{transform:p+' scale(1,1)'},{transform:p+' scale(1.002,1.009)'}],ms*.5,{iterations:Infinity,direction:'alternate',easing:'ease-in-out'})
  }
  const vues=(q,g)=>{const m=duo[q].s[g],de=g==='geste'?P9.compte.face+P9.compte.garde:0;return {T9:c=>`translate3d(${-((c-de)%m.col)*m.w}px,${-Math.floor((c-de)/m.col)*m.h}px,0)`}}
  const acte=(nom,de=0)=>{ // de : l'heure où il devait commencer ; un retard d'une image ne s'ajoute pas au suivant
   A.acte=nom;debut=de&&heure()-de<150?de:heure();const T9=A.temps
   if(nom==='face'){for(const q of 'ab')attendre(q,A.vignettes('face'),1000*T9.face*(q==='a'?1:1.13),S.ecart);cadrer(S.z*A.zoom.face,3600,u=>1-(1-u)**2,S.z)}
   else if(nom==='arme'){for(const q of 'ab')jouer(q,A.vignettes('arme'),1000*T9.arme,S.ecart);cadrer(S.z*A.zoom.arme,900)}
   else if(nom==='garde'){for(const q of 'ab')attendre(q,A.vignettes('garde'),1000*T9.garde*(q==='a'?1:1.1));cadrer(S.z*A.zoom.garde,6000,u=>1-(1-u)**2)}
  }
  // Les traits peints qui s'étirent dans le dos, et le sable qui saute sous le talon.
  const filer=(q,ms)=>{const {trait,poudre}=duo[q];va(trait,[{opacity:0,transform:'scaleX(.15)'},{opacity:.95,transform:'scaleX(.7)',offset:.45},{opacity:.9,transform:'scaleX(1)'}],ms);va(poudre,[{opacity:0,transform:'translate(0,0) scale(.3)'},{opacity:.95,transform:'translate(-14px,-4px) scale(.8)',offset:.3},{opacity:0,transform:'translate(-60px,-16px) scale(1.5)'}],Math.max(500,ms))}
  // Le regard : deux silhouettes devant le soleil. L'œil brille au fond du heaume, l'un puis l'autre : le premier avec la première longue note du cor, le second sur le temps suivant (ouverture.js y pose un éclat de verre).
  // Puis la lumière se lève sur le coup de tambour, quand ils arment. L'ombre et les éclats sont à l'écran, par-dessus le monde : ecran16 dit où tombe un point de l'affiche, t secondes après le début du film.
  const ecran16=(x,y,t)=>{const k=S.k*S.z*(1+(A.zoom.face-1)*(1-(1-Math.min(1,t/3.6))**2));return [S.sx+(x-P9.croix[0])*k,S.sy+(y-P9.croix[1])*k,k]},yeux16={a:[145,-523],b:[-127,-465]}
  const regard=()=>{
   const [x,y,k]=ecran16(1120,139,.4);for(const [n,v] of [['--x16',x],['--y16',y],['--k16',1000*k]])aube.style.setProperty(n,v.toFixed(1)+'px');va(aube,[{opacity:1},{opacity:.96,offset:.5},{opacity:.4,offset:.79},{opacity:0}],940)
   if(!calme)for(const [q,delay] of [['a',148],['b',394]]){
    const {s:c,oeil}=duo[q],[u,v,f]=ecran16(A.place(c.x[0],S.ecart)+yeux16[q][0],c.y[0]+yeux16[q][1],(delay+99)/1000),e=n=>`scale(${(n*f*1.5).toFixed(3)})`;oeil.style.left=u.toFixed(1)+'px';oeil.style.top=v.toFixed(1)+'px'
    va(oeil,[{opacity:0,transform:e(.15)+' rotate(-25deg)'},{opacity:1,transform:e(1)+' rotate(0deg)',offset:.3},{opacity:.85,transform:e(.8)+' rotate(12deg)',offset:.5},{opacity:0,transform:e(.2)+' rotate(34deg)'}],330,{delay})
   }
  }
  // ---- L'horloge ----------------------------------------------------------------------------------------
  const avance=()=>{if(clos||!la||A.acte==='choc')return;const n=A.suite(A.acte,(heure()-debut)/1000);if(n==='ruee')lancer();else if(n!==A.acte)acte(n,debut+1000*A.duree[A.acte])}
  // La course part avec le menu, qui s'ouvre derrière le film : ses planches se plantent quand les lames se touchent.
  const lancer=()=>{clearInterval(pouls);const f=ouvrir;ouvrir=null;f?.()}
  mesurer();monde.style.transform=S.vue(S.z);for(const q of 'ab')duo[q].o.style.transform=`translate3d(${A.place(duo[q].s.x[0],S.ecart).toFixed(1)}px,${duo[q].s.y[0]}px,0)`
  const lever=(o,ms=260)=>va(o,[{opacity:0},{opacity:1}],ms,{easing:'ease-out'}),vu=(i,f=()=>{})=>{const la9=()=>{if(!clos)f();return !clos};return (i.decode?i.decode():new Promise((r,x)=>{i.onload=r;i.onerror=x})).then(la9,()=>prete(i)&&la9())},deux=(...G)=>Promise.all(G.flatMap(g=>['a','b'].map(q=>vu(duo[q].films[g])))).then(r=>r.every(Boolean))
  // Tout est décodé pendant le chargement, et la planche des gestes est montrée d'avance, invisible à l'œil : l'appareil l'a en mémoire au moment du coup.
  const images=Promise.all([vu(fond),vu(affiche),deux('pose','fondu').then(ok=>{la=ok}),deux('geste').then(ok=>{pret=ok})])
  // menu : ouvre le menu (il appelle frapper). leve : efface l'écran de chargement. Une image absente ou trop lente : l'affiche et le menu tout de suite.
  A.jouer=(menu,leve)=>{
   ouvrir=menu;Promise.race([images,new Promise(ok=>setTimeout(ok,A.attente))]).then(()=>{
    if(clos||!ouvrir)return;if(!la||!pret||!prete(fond)||!prete(affiche)){A.finir();lancer();return}
    toile.style.visibility='visible';mesurer();lever(fond,220);for(const q of 'ab'){lever(duo[q].boites.pose,240);lever(duo[q].ombre,240);duo[q].boites.geste.style.opacity=.012}acte('face');regard();terme=debut+1000*Object.values(A.duree).reduce((s,x)=>s+x,0);A.ecoute?.('film',terme-debut);pouls=setInterval(avance,30);requestAnimationFrame(()=>leve?.())
    for(const n of ['pointerdown','keydown'])document.addEventListener(n,A.passer,{capture:true,passive:true})})
  }
  const tourne=()=>{if(clos||A.acte==='choc')return A.finir();const a=A.acte;mesurer();if(a)acte(a);else monde.style.transform=S.vue(S.z)};window.addEventListener('resize',tourne)
  // ---- Le choc ----------------------------------------------------------------------------------------------
  // Appelé quand le menu s'ouvre. Rend le délai, en millisecondes, avant que les lames se touchent. Tout est donné d'avance au compositeur : la suite n'attend plus le script.
  A.frapper=()=>{
   if(clos||!A.acte)return 0;if(A.acte==='choc')return Math.max(0,Math.round(choc-heure()))
   const dit=(heure()-debut)/1000,[L,ms9]=A.reste(A.acte,dit,presse9),ms=!presse9&&terme?Math.round(borne(terme-heure(),300,ms9+80)):ms9,e9=A.acte==='face'?S.ecart:A.acte==='arme'?S.ecart+(S.pres-S.ecart)*doux(borne(dit/A.temps.arme,0,1)):S.pres,d={delay:ms},vite=false;A.acte='choc';choc=heure()+ms;clearInterval(pouls);A.ecoute?.('choc',ms,presse9)
   if(L.length)for(const q of 'ab'){jouer(q,L,ms,e9);if(!vite)filer(q,ms+160)}cadrer(1,ms,presse9?u=>u*u*u:u=>u*u);const c=P9.croix,X=(x,y,s,r=0)=>`translate3d(${x}px,${y}px,0) scale(${s}) rotate(${r}deg)`
   {const o=+getComputedStyle(aube).opacity;if(o>.01)va(aube,[{opacity:o},{opacity:0}],Math.min(160,ms))} // un doigt a pressé : la lumière n'attend plus
   va(affiche,[{opacity:0},{opacity:1}],1,d);va(voile,[{opacity:getComputedStyle(voile).opacity},{opacity:1}],240,d);va(nuit,[{opacity:0},{opacity:1}],240,d) // sous l'affiche, le noir du menu : rien ne change de teinte quand la scène s'en va
   // Ce qui se levait encore finit de paraître, puis tout le contre-jour s'efface sous l'éclair.
   const sortir=(o,plein)=>{const c=+getComputedStyle(o).opacity,p=plein??c,T=ms+50;va(o,[{opacity:c},{opacity:p,offset:Math.min(.8,Math.min(200,ms)/T)},{opacity:p,offset:(ms+20)/T},{opacity:0}],T)}
   sortir(fond,prete(fond)?1:0);sortir(grains);for(const q of 'ab'){const {ombre,boites}=duo[q];sortir(ombre,la?1:0);sortir(boites.pose,la?1:0);sortir(boites.fondu);sortir(boites.geste,L.length?1:0)}
   va(lueur,[{opacity:0},{opacity:calme?.3:.96,offset:.16},{opacity:calme?.2:.7,offset:.3},{opacity:0}],330,{delay:Math.max(0,ms-45)})
   va(eclat,[{opacity:0,transform:X(c[0],c[1],.2)},{opacity:1,transform:X(c[0],c[1],1.5,8),offset:.22},{opacity:1,transform:X(c[0],c[1],1.75,13),offset:.5},{opacity:0,transform:X(c[0],c[1],2.05,18)}],340,{delay:Math.max(0,ms-25)})
   const X2=(u,v)=>`translate3d(${c[0]}px,${P9.a.y.at(-1)}px,0) scale(${u},${v})`;va(onde,[{opacity:0,transform:X(c[0],c[1],.1)},{opacity:.95,transform:X(c[0],c[1],.18),offset:.03},{opacity:0,transform:X(c[0],c[1],2.6)}],460,d);va(sol,[{opacity:0,transform:X2(.2,.05)},{opacity:.9,transform:X2(.3,.07),offset:.03},{opacity:0,transform:X2(3.4,.8)}],620,d)
   scene.style.transformOrigin=`${S.sx}px ${S.sy}px`;if(!calme)va(scene,[[0,0,1.045,0],[-13,8,1.045,-.5],[11,-9,1.038,.42],[-9,-5,1.03,-.3],[7,6,1.022,.2],[-5,3,1.014,-.12],[3,-2,1.007,.06],[0,0,1,0]].map(([x,y,s,r])=>({transform:`translate3d(${x}px,${y}px,0) scale(${s}) rotate(${r}deg)`})),470,d)
   setTimeout(()=>A.finir(),ms+760);return ms
  }
  // Un toucher passe tout : le coup part s'il attendait encore, sinon l'image se fige et les planches sont en place.
  A.passer=()=>{if(clos)return;if(A.acte==='choc'){A.finir();document.querySelector('#menu')?.classList.add('pose9')}else if(ouvrir){presse9=true;lancer()}}
  A.finir=()=>{
   if(clos)return;clos=true;A.acte='fini';clearInterval(pouls);A.ecoute?.('fini');window.removeEventListener('resize',tourne);for(const n of ['pointerdown','keydown'])document.removeEventListener(n,A.passer,{capture:true});document.querySelector('#menu')?.classList.remove('arrive10')
   // L'affiche du menu est la même image, à la même place : on attend qu'elle soit peinte avant de retirer la scène.
   requestAnimationFrame(()=>requestAnimationFrame(()=>{toile.remove();for(const x of vifs.values())x.cancel();vifs.clear();for(const q of 'ab')for(const i of Object.values(duo[q].films))i.removeAttribute('src');fond.removeAttribute('src')})) // les grandes planches ne restent pas en mémoire pendant le duel
  }
 }catch(e){ // le film est un plus : s'il ne peut pas jouer, l'affiche et le menu n'attendent pas après lui
  A.jouer=null;A.frapper=()=>0;A.passer=A.finir=()=>{};document.querySelector('#arrivee10')?.remove()
 }
}
