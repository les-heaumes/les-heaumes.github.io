// Les Heaumes : 23 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ potager.js
'use strict'
// Le potager. Quatre carrés de terre sur le pré, contre la clôture de la grève, et dans la cour chaque « Carré potager » que l'on a posé : on sème, on arrose, on va se battre, on revient, ça a poussé.
// Le temps qui passe fait pousser, jeu fermé compris ; un duel aussi ; un peu d'eau double tout. Rien ne fane, rien ne meurt, rien n'attend au point de se gâter : ce qui est mûr reste mûr.
// Ce que l'on cueille va dans un panier à part de la besace : on l'offre (amitie.js), on le cuisine (fourneaux.js), on le rend dans une lettre. Rien de tout cela ne sert en duel.
//   potager12.etat           {l:{lit:{k:plante, p:minutes gagnées, e:minutes d'eau, t:dernier regard, b:dernier mot}}, r:le panier, c:tout ce que l'on a cueilli, n:récoltes, q:dernier lit de la cour}
//   potager12.agir(lit)      semer, arroser, cueillir ou regarder, selon ce que le lit demande          potager12.graines()    ce que l'on a le droit de semer
//   potager12.prendre(k,n)   retire du panier ; faux s'il n'y en a pas assez                            potager12.ou(étape)    le lit qui convient à l'étape d'une lettre
// Les formes, âge par âge, sont dans pousses.js.
const carres12=[[18.32,35.20,.257],[20.12,34.72,.257],[21.62,34.14,.503],[23.36,33.18,.503]]
const potager12={etat:null,lits:[],verse:null,ici:null,DUEL:6,EAU:14}
{
 const P=potager12,C=courrier12,dom=typeof document.createElement==='function'&&!!document.body,{DUEL,EAU}=P,NIV=14,maintenant=()=>Date.now(),entier=(v,a,b)=>Number.isFinite(+v)?clamp(floor(+v),a,b):a,vrai=(v,d)=>Number.isFinite(+v)?+v:d
 // ---- Ce que l'on garde --------------------------------------------------------------------------------------------------
 const neuf=()=>({v:1,l:{},r:{},c:{},n:0,q:0,a:0})
 P.lire=s=>{const o=neuf(),objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};s=objet(s)
  for(const [id,l] of Object.entries(objet(s.l))){const q=plantes12[l?.k];if(!/^[pc]\d{1,3}$/.test(id)||!q)continue;o.l[id]={k:l.k,p:clamp(vrai(l.p,0),0,q.besoin),e:clamp(vrai(l.e,0),0,EAU),t:vrai(l.t,maintenant()),b:entier(l.b,0,9)}}
  for(const [z,m] of [['r',99],['c',9999]])for(const [k,n] of Object.entries(objet(s[z])))if(plantes12[k]&&entier(n,0,m))o[z][k]=entier(n,0,m);o.n=entier(s.n,0,99999);o.q=entier(s.q,0,999);o.a=entier(s.a,0,1);return o}
 P.etat=P.lire(keep.get('potager',null));partie.volet('potager',v=>{P.etat=P.lire(v);P.refaire()},()=>P.etat);const garder=P.garder=()=>keep.set('potager',P.etat)
 // ---- Le temps. Une minute compte pour une, deux quand la terre est mouillée ; la toute première récolte va quatre fois plus vite. ----------------------
 const pas12=()=>P.etat.n?1:4,pousser=(l,T9)=>{const b=plantes12[l.k].besoin,dt=clamp((T9-l.t)/60000,0,1e6);l.t=T9;const w=min(l.e,dt);l.e=max(0,l.e-dt);if(l.p<b)l.p=min(b,l.p+(dt+w)*pas12())}
 P.tic=(T9=maintenant())=>{for(const l of Object.values(P.etat.l))pousser(l,T9)};P.age=l=>l?clamp(l.p/plantes12[l.k].besoin):0;P.mur=l=>!!l&&l.p>=plantes12[l.k].besoin
 P.duel=()=>{P.tic();let n=0;for(const l of Object.values(P.etat.l))if(!P.mur(l)){l.p=min(plantes12[l.k].besoin,l.p+DUEL*(l.e>0?1.5:1)*(P.etat.n?1:2));n++}if(n)garder();return n}
 if(typeof futaie==='object')futaie.large=()=>!roomNow&&P.tous().some(b=>hypot(here.x-b.x,here.z-b.z)<3.4)?6:0 // devant un carré, aucun arbre ne passe entre l'œil et ce que l'on fait
 listeners.push((name,e)=>{if(name==='end'&&!e?.essai)P.duel();else if(name==='town'){if(e.open){P.tic();ordonner(true)}else reposer()}else if(name==='salute')saluee();else if(name==='courrier'&&e.id==='sansnom'&&e.finie)empoter()})
 // Colas a parlé : la fleur quitte le carré pour son pot, et le carré est de nouveau libre.
 const empoter=()=>{for(const [id,l] of Object.entries(P.etat.l))if(l.k==='mystere')delete P.etat.l[id];for(let i=tetes.length-1;i>=0;i--){jeter(tetes[i].g);tetes.splice(i,1)}garder();ordonner()}
 // ---- Les graines que l'on a : chacune arrive avec la lettre de quelqu'un, et le sachet ne se vide jamais. ---------------------------------------------------
 const source12={carotte:'graines',chou:'graines',courge:'arrosoir',fraise:'fraises',lavande:'herbier',tournesol:'soleils',citrouille:'geante',mystere:'sansnom'},indices12={fraise:'Deux chevaliers en ont plein les poches',courge:'La porteuse d’eau garde un sachet',lavande:'La fleuriste en rêve. De loin',tournesol:'On en grave sur les brioches',citrouille:'Colas la garde pour plus tard'}
 P.connue=k=>k==='mystere'?C.lue('sansnom')&&!C.etat.d.includes('fleur_bonjour'):!!P.etat.a||C.lue(source12[k]);P.graines=()=>Object.keys(plantes12).filter(P.connue)
 // ---- Le panier -------------------------------------------------------------------------------------------------------------------------------------------------
 P.combien=k=>P.etat.r[k]||0;P.prendre=(k,n=1)=>{if(P.combien(k)<n)return false;P.etat.r[k]-=n;if(!P.etat.r[k])delete P.etat.r[k];garder();return true}
 P.ranger=(k,n)=>{P.etat.r[k]=min(99,P.combien(k)+n);P.etat.c[k]=(P.etat.c[k]||0)+n;P.etat.n++;garder()}
 const compte=P.compte=(k,n)=>n>1?n+' '+plantes12[k].des:plantes12[k].un;P.contenu=()=>Object.keys(plantes12).filter(P.combien).map(k=>compte(k,P.combien(k)))
 // ---- Les lits --------------------------------------------------------------------------------------------------------------------------------------------------
 const fabrique=(id,x,z,h,w,d,y,site,o)=>({id,x,z,h,w,d,y,site,o,get l(){return P.etat.l[id]||null}}),duPre=carres12.map(([x,z,h],i)=>fabrique('p'+i,x,z,h,1.36,1.36,ground(x,z)+.17,'pre')),deCour=[];P.lits=duPre;const tous=()=>[...duPre,...deCour]
 P.tous=tous;const art=k=>({carotte:'les carottes',fraise:'les fraises',lavande:'la lavande',chou:'les choux',tournesol:'les tournesols',courge:'les courges',citrouille:'la citrouille',mystere:'la fleur'})[k]
 P.action=b=>{const l=b.l;if(P.verse)return 'Poser l’arrosoir';if(!l)return P.graines().length?'Semer':'Lire l’écriteau';if(P.mur(l))return l.k==='mystere'?'Dire bonjour':'Cueillir '+art(l.k);return l.e<=0?'Arroser':'Regarder pousser'}
 P.agir=b=>{if(pastime||speech)return;if(a.ride)dismount(a);P.tic();if(P.verse){reposer();return}const l=b.l;if(!l){P.graines().length?P.ouvrir(b):ecriteau();return}if(P.mur(l)){l.k==='mystere'?bonjour(b):cueillir(b);return}if(l.e<=0)arroser();else regarder(b)}
 const ecriteau=()=>speak('Un écriteau','« Terre à prendre. Sérieux, s’abstenir. Rigolos, bienvenue. » C’est signé Colas. Il y a aussi un pouce, en terre.',[['Ça m’intéresse',()=>{hush();if(!C.dort()&&!C.etat.l.graines&&plis12.graines&&C.lue('boite'))C.envoyer('graines');else say(C.dort()?'Avec ta maison, Colas saura où t’écrire':'Colas t’écrira. Il cherche encore son crayon',3)}],['Bonne journée, le pouce',hush]])
 // Sur le pré, on répond devant le carré, du côté du chemin : derrière, c'est la clôture ; et le chevalier fait le dernier pas tout seul (jouer).
 const seuil=b=>b.site==='pre'?{x:b.x-.95*sin(b.h),z:b.z-.95*cos(b.h),reach:1.25}:{x:b.x,z:b.z,reach:1.62}
 // Le dernier carré a aussi un flanc libre, du côté de la paille.
 const flanc=b=>({x:b.x+.95*cos(b.h),z:b.z-.95*sin(b.h),reach:.95})
 const porteLit=(b,dedans,q=seuil(b))=>({id:'lit12_'+b.id,facing:0,reach:q.reach,inside:dedans||'pre',lit12:true,get x(){return partie.courante==='visite'&&dedans?-9999:q.x},z:q.z,get sol(){},set sol(v){},get name(){return P.action(b)},open(){P.agir(b)}})
 for(const b of duPre){doors.push(porteLit(b,false));meuble(b.x,b.z,1.52,1.52,b.h)}doors.push(porteLit(duPre.at(-1),false,flanc(duPre.at(-1))))
 // Sur le plan de la ville, un seul lieu pour les quatre carrés (inside : hors du plan), sur l'herbe devant eux. Rien à y ouvrir : on y arrive.
 doors.push({id:'potager12',name:'Le potager',x:20,z:32.3,facing:PI,reach:.01,lit12:true,get sol(){},set sol(v){},open(){}})
 // Dans la cour, un lit suit son meuble : le numéro est écrit sur le meuble, et ce qui y pousse l'attend si on le range.
 const numero=o=>{const pris=new Set(nidTous().flat().map(q=>q.c12).filter(Boolean));if(!o.c12){let n=1;while(pris.has(n))n++;o.c12=n;P.etat.q=max(P.etat.q,n)}return 'c'+o.c12}
 const recenser=()=>{for(let i=doors.length-1;i>=0;i--)if(doors[i].lit12&&doors[i].inside===true)doors.splice(i,1);deCour.length=0;for(let i=tetes.length-1;i>=0;i--)if(tetes[i].b.site!=='pre'){jeter(tetes[i].g);tetes.splice(i,1)}if(partie.courante==='visite'||!nidR||!layered)return;for(const o of nidP())if(o.k==='potager'){const b=fabrique(numero(o),nidR.x+o.x,nidR.z+o.z,o.h,1.70,1.06,.262,nidR.k,o);deCour.push(b);doors.push(porteLit(b,true))}coin12=null}
 {const avant=nidAncres;nidAncres=()=>{avant?.();recenser()}}
 // Au magasin et chez un ami, le carré se montre plein ; chez soi, ce n'est que son cadre : la terre et les plantes viennent d'ici.
 let photo12=0;{const avant=stagePhoto;stagePhoto=(k,id)=>{photo12++;try{return avant(k,id)}finally{photo12--}}}
 if(furnishings.potager){const plein=furnishings.potager.make;furnishings.potager.make=M=>{if(photo12||!layered||partie.courante==='visite')return plein(M);for(const z of [-.58,.58])for(let j=0;j<2;j++)M.box(0,.10+j*.15,z,1.82,.14,.055,[0x8a5a34,0xb98350][j],3);for(const x of [-.90,.90])for(let j=0;j<2;j++)M.box(x,.10+j*.15,0,.055,.14,1.14,[0xb98350,0x8a5a34][j],3);for(const x of [-.90,.90])for(const z of [-.58,.58])M.box(x,.20,z,.09,.42,.09,0x5a3420,3)};nidGoods.potager.vivant='potager12'}
 const cleDe=l=>l?l.k+floor(P.age(l)*NIV)+(l.e>0?'e':''):'-',jeter=g=>{g.parent?.remove(g);g.traverse(o=>o.geometry?.dispose())},grainesDe=id=>{let n=7;for(const c of id)n=n*31+c.charCodeAt(0)&1023;return n+1}
 vivants29.potager12=g=>{const o=g.userData.nid;if(!o||partie.courante==='visite')return null;const id=numero(o);let vu='',G=null,b0=null;return ()=>{const l=P.etat.l[id]||null,cle=cleDe(l);if(cle!==vu){vu=cle;if(G)jeter(G);G=group(g,0,0,0);G.userData.scenery=true;const M=new Mason(),F=planter12(M,l?.k,P.age(l),1.70,1.06,{y:.262,graine:grainesDe(id),mouille:l?.e>0?1:0,sansTete:true});if(l)etiquette12(M,-.74,.27,-.47,0,l.k);M.build(G);b0=deCour.find(b=>b.id===id);if(b0){const c=cos(o.h),s=sin(o.h);b0.F=F.map(([x,y,z])=>[b0.x+x*c+z*s,y,b0.z-x*s+z*c]);tete12(b0)}}}}
 // Sur le pré, les quatre carrés ne font qu'un dessin, refait quand l'un d'eux a grandi.
 let pre12=null,vuPre='';const ordonner=(force=false)=>{if(!builtTown||!layered)return;const cle=duPre.map(b=>cleDe(b.l)).join('|');if(cle===vuPre&&!force||cle===vuPre&&pre12)return;vuPre=cle;if(pre12)jeter(pre12);pre12=group(town,0,0,0);pre12.userData.q='rue';const M=new Mason();for(const b of duPre)M.at(b.x,b.y,b.z,b.h,()=>{const l=b.l;b.F=planter12(M,l?.k,P.age(l),b.w,b.d,{graine:grainesDe(b.id),mouille:l?.e>0?1:0,sansTete:true});if(l)etiquette12(M,-.58,.0,-.60,0,l.k)});M.build(pre12);for(const b of duPre)tete12(b)}
 P.refaire=()=>{vuPre='';ordonner(true);if(roomNow&&nidR===roomNow)nidBuild()};P.ordonner=ordonner
 // ---- Autour des carrés du pré : l'osier tressé, le tonneau d'eau, l'épouvantail au vieux heaume, un bout de clôture bleue, et la paille où dort le compagnon. ----
 const paille12={x:25.20,z:32.15}
 const plessis=(M,w,d,h=.27,creux=()=>0)=>{const r=dice(w*31+7),tons=[0x8a6238,0xa07a48,0x74502c],Q=[[-w/2,-d/2],[w/2,-d/2],[w/2,d/2],[-w/2,d/2]];Q.forEach(([x0,z0],k)=>{const [x1,z1]=Q[(k+1)%4],n=6,nx=(z1-z0)/w,nz=-(x1-x0)/w;for(let i=0;i<n;i++){const u=i/n;M.cyl(mix(x0,x1,u),h/2-.05,mix(z0,z1,u),.019,.014,h+.18+r(-.02,.03),tons[i%3],3,5)}
   for(let j=-Math.ceil(max(creux(x0,z0),creux(x1,z1),0)/.062);j<4;j++)M.strand(Array.from({length:n*2+1},(_,i)=>{const s=i%2?0:(i/2+j)%2?1:-1;return [mix(x0,x1,i/n/2)+nx*s*.024,.005+j*.062+r(-.006,.006),mix(z0,z1,i/n/2)+nz*s*.024]}),()=>.021,tons[(j+k+9)%3],3,4)})}
 const decor12=M=>{for(const b of duPre)M.at(b.x,b.y-.17,b.z,b.h,()=>{M.box(0,.02,0,1.46,.16,1.46,0x4a3222,12,{skip:'u'});const c=cos(b.h),s=sin(b.h),y0=ground(b.x,b.z);plessis(M,1.52,1.52,.27,(x,z)=>y0-ground(b.x+x*c+z*s,b.z-x*s+z*c)-.01)})
  const la=(x,z,h,fn,o)=>M.at(x,ground(x,z),z,h,fn,o)
  la(16.92,35.98,.2,()=>{craft.barrelOuvert?craft.barrelOuvert(M,.92):craft.barrel(M,0,0,.92,0);M.disc(0,.74,0,.27,0x3f7f96,0,18);M.lathe(.06,.745,.04,[[.05,0],[.06,.003]],0x9fd0dc,0,14)});M.at(17.42,ground(17.42,35.55)+.30,35.55,-.6,()=>arrosoir12(M))
  la(21.02,35.16,.40,()=>{furnishings.epouvantail?.make(M)})
  // Le heaume qu'il porte a servi. Une plume de Gustave y est restée.
  la(16.18,35.05,-1.32,()=>{for(let i=0;i<5;i++){const x=-.72+i*.36,t9=i===3?.13:.02*sin(i*2);M.at(x,0,0,0,()=>{M.box(0,.40,0,.13,.90,.035,0x3f7fc0,11,{fade:.72});M.sheet([[-.065,.85,-.0175],[.065,.85,-.0175],[0,.93,-.0175]].reverse(),0x3f7fc0,11,{single:true});M.sheet([[-.065,.85,.0175],[.065,.85,.0175],[0,.93,.0175]],0x3f7fc0,11,{single:true})},{rz:t9})}for(const y of [.26,.62])M.box(-.02,y,.030,1.72,.07,.030,0x35699f,3)})
  la(17.55,34.02,.35,()=>{M.box(0,.52,0,.075,1.14,.075,0x7a5236,3,{fade:.7});M.box(0,.98,-.05,.62,.40,.035,0x8a5a34,11);M.box(0,.98,-.072,.54,.32,.010,0xf0dfb4,11);M.at(-.12,.975,-.085,0,()=>enseigne12.carotte(M),{s:4.4,rz:.5});M.at(.12,.985,-.085,0,()=>enseigne12.chou(M),{s:4.2})})
  // La natte suit la pente du pré : un cordon de paille roulé en colimaçon, un bourrelet au bord où poser le menton, et des brins qui s'échappent. Le bord plonge d'un coup dans l'herbe : à fleur de sol, il scintillerait de loin.
  {const {x,z}=paille12;la(x,z,0,()=>{const r=dice(77),T9=[0xd9b45c,0xe4c472,0xcda44c,0xdcba66];M.lathe(0,0,0,[[.625,-.06],[.60,.026],[.50,.040],[0,.034]],0xb98d3c,9,26)
   for(let k=0;k<7;k++){const R9=.575-k*.082,n=max(10,26-k*2),h0=k*1.1,h9=k?.040:.050;M.strand(Array.from({length:n+1},(_,i)=>{const h=h0+i/n*tau,q=R9+.0045*sin(h*7+k*2);return [q*sin(h),h9+.004*sin(h*5+k),q*cos(h)]}),()=>k?.0385:.047,T9[k%4],3,k?6:7,{flat:1})
    // Des brins couchés dans le sens du cordon, un peu plus clairs ou plus sombres que lui : c'est de la paille, pas de la toile.
    for(let j=0,m=Math.round(9*R9/.575)+3;j<m;j++){const u0=j/m*tau+r(-.2,.2),l=r(.16,.30)/max(.10,R9),e=r(-.024,.024)*(k?1:1.25),y=h9+Math.sqrt(max(0,(k?.0385:.047)**2-e*e))+.0006;M.strand(Array.from({length:4},(_,i)=>{const h=u0+l*(i/3-.5),q=R9+.0045*sin((h-h0)*7+k*2)+e+.004*(i/3-.5);return [q*sin(h),y+.004*sin((h-h0)*5+k)-(i%3?0:.006),q*cos(h)]}),()=>.0034,[0xf6e09a,0xb98a34,0xecd07e,0xa87a2c][j%4],0,3,{flat:.8})}}M.lathe(0,.052,0,[[.050,0],[.030,.018],[0,.022]],T9[1],3,10)
   for(let k=0;k<7;k++){const R9=.575-k*.082,n=Math.round(R9*34);for(let i=0;i<n;i++){const h=i/n*tau+k*.3,c=cos(h),s=sin(h),t9=.030*(k?1:1.2),y=k?.0785:.0965;M.strand([[(R9-t9)*s-.016*c,y-.012,(R9-t9)*c+.016*s],[R9*s,y,R9*c],[(R9+t9)*s+.016*c,y-.012,(R9+t9)*c-.016*s]],()=>.0042,0x9a7430,9,3,{flat:.7})}}
   for(let i=0;i<26;i++){const h=r(tau),q=r(.44,.63),k=h+r(-.9,.9),l=r(.09,.19),y=q>.53?.095:.080;M.strand([[sin(h)*q,y,cos(h)*q],[sin(h)*q+sin(k)*l*.6,y+r(.010,.040),cos(h)*q+cos(k)*l*.6],[sin(h)*q+sin(k)*l,q+l>.62?r(.03,.07):y+.004,cos(h)*q+cos(k)*l]],()=>.0048,i%3?0xf0d488:0xc79a48,9,3)}},{rx:-atan2(ground(x,z+.5)-ground(x,z-.5),1),rz:atan2(ground(x+.5,z)-ground(x-.5,z),1)})}
  for(const [x,z,q] of [[17.35,34.55,.15],[19.25,35.9,.17],[22.65,34.95,.16],[24.55,33.4,.15],[21.35,33.2,.12]])futaie.touffe(M,x,ground(x,z)+.04,z,q,{graine:floor(x*37),n:6,nf:4,fleurs:x>22?[0xf6c244]:[0xffffff],c:0x6f9f45})}
 {const q=quarter;quarter='rue';chantier(M=>decor12(M));post(16.92,35.98,.30);post(21.02,35.16,.22);meuble(16.18,35.05,1.74,.16,-1.32);post(17.55,34.02,.10);quarter=q}
 // ---- Les gestes. Un petit film du corps (apparat.js) ; « Passer » mène à la fin sans rien perdre. --------------------------------------------------------------------
 const outils=apparat.outils,vG=V(),vD=V(),v12=V(),bas12={rx:-.70,bas:.30,tx:.14,py:-.03}
 const F12={semer:outils.film([0,{w:0}],[.34,{c:{rx:-.52,bas:.20,tx:.16},a:[-.40,.12,-.44],b:[.06,-.12,-.80]}],[.72,{b:[.44,-.10,-.76]}],[1.06,{b:[-.06,-.12,-.80]}],[1.40,{b:[.40,-.08,-.78]}],[1.90,{w:0,c:{rx:0,bas:0,tx:0}}]),
  cueillir:outils.film([0,{w:0}],[.40,{c:bas12,a:[-.17,-.10,-.84],b:[.17,-.10,-.84]}],[.56,{c:{rx:-.60,py:.02}}],[.70,{c:{rx:-.74,py:-.05}}],[.92,{v:1,c:{rx:-.20,bas:.08,tx:0,py:.02},a:[-.20,.30,-.66],b:[.20,.30,-.66]}],[1.24,{c:{rx:.08,bas:0,tx:-.14,py:.03,rz:.05},a:[-.47,.04,-.12],b:[.57,1.00,-.26]}],[1.62,{b:[.57,1.06,-.26]}],[2.05,{c:{rx:.06,tx:-.12},b:[.57,1.00,-.26]}],[2.50,{w:0,c:{rx:0,tx:0,py:0,rz:0}}]),
  soulever:outils.film([0,{w:0}],[.45,{c:{...bas12,rx:-.80},a:[-.46,-.12,-.80],b:[.46,-.12,-.80]}],[.80,{c:{rx:-.66,py:.03}}],[1.05,{c:{rx:-.84,py:-.06}}],[1.45,{c:{rx:-.60,py:.04}}],[1.70,{c:{rx:-.86,py:-.07}}],[2.25,{c:{rx:-.10,bas:.16,tx:-.10,py:-.02},a:[-.44,.62,-.52],b:[.44,.62,-.52]}],[2.65,{c:{rx:.13,bas:.06,tx:-.12},a:[-.52,1.06,-.10],b:[.52,1.06,-.10]}],[3.75,{c:{rx:.13}}],[4.05,{v:1,c:{rx:-.60,bas:.26,tx:.1},a:[-.46,.10,-.80],b:[.46,.10,-.80]}],[4.70,{w:0,c:{rx:0,bas:0,tx:0,py:0}}])}
 const ecrans=b=>b.site!=='pre'?[]:[[21.02,35.16,.62],[21.2,35.9,.5],[27,35,.5],[15.6,29.8,.5],[17.55,34.02,.42],...duPre.filter(q=>q!==b&&q.l?.k==='tournesol'&&P.age(q.l)>.45).map(q=>[q.x,q.z,.85])],degage12=(b,h1)=>{const L=ecrans(b),de=toTown(a.x,a.z),note=o=>{const c=h1+PI+o,p=toTown(a.x+sin(c)*4.6,a.z+cos(c)*4.6),dx=p.x-de.x,dz=p.z-de.z,n=dx*dx+dz*dz;return abs(o)*.35+.12*abs(angleDiff(c,yaw))+L.reduce((s,[x,z,r])=>{const u=clamp(((x-de.x)*dx+(z-de.z)*dz)/n,.12,1),e=hypot(x-de.x-dx*u,z-de.z-dz*u);return s+4*max(0,r+.30-e)},0)};return h1+PI+[-.68,.68,-.38,.38,-1.05,1.05,-1.4,1.4].sort((p,q)=>note(p)-note(q))[0]}
 const jouer=(film9,T9,b,{marques=[],suivre=null,face=false,fin=null}={})=>{clearInput();const w=toWorld(b.x,b.z),h1=atan2(a.x-w.x,a.z-w.z),c=degage12(b,h1);let x=0,i=0,fait=false,reste=b.site==='pre'?max(0,hypot(a.x-w.x,a.z-w.z)-1.30):0
  const finir=()=>{if(fait)return;fait=true;while(i<marques.length)marques[i++][1]();a.pose=a.point=a.mise9=null;lacher();if(pastime?.kind==='jardin')pastime=null;hudKey='';fin?.()}
  pastime={kind:'jardin',label:'Passer',shot:face?{yaw:c,zoom:5.0,pitch:.17,x:0,z:0,y:.12,k:3.4}:{yaw,zoom:5.4,pitch:max(pitch,.24),x:0,z:0,y:-.10,k:3.2},step(d){x+=d;if(reste>0){const v=min(reste,d*1.9);reste-=v;a.x-=sin(h1)*v;a.z-=cos(h1)*v}a.h+=angleDiff(h1,a.h)*min(1,d*8);outils.poser(a,film9,x);suivre?.(x,d);while(i<marques.length&&x>=marques[i][0])marques[i++][1]();el('#leavePlay',o=>o.hidden=true);if(x>=T9)finir()},key(k){if(k==='act'||k==='leave')finir()},end(){finir()}};hudKey=''}
 // Ce que l'on tient : entre les deux mains, ou posé dessus.
 let prise=null;const lacher=()=>{if(prise){jeter(prise.g);prise=null}},tenir=(fn,dy=0,s=1)=>{lacher();const g=group(world),M=new Mason();fn(M);M.build(g);g.scale.setScalar(s);prise={g,dy};suivreMains()},suivreMains=(x=0,d=0,une=false)=>{if(!prise)return;a.root.updateMatrixWorld(true);a.hands[0].hand.getWorldPosition(vG);a.hands[1].hand.getWorldPosition(vD);const k=une?.5+.5*ease((x-.94)/.26):.5;prise.g.position.set(mix(vG.x,vD.x,k),mix(vG.y,vD.y,k)+prise.dy,mix(vG.z,vD.z,k));prise.g.rotation.set(0,a.h+PI,0)}
 // ---- Les gouttes et les graines : une seule petite troupe, qui tombe. -------------------------------------------------------------------------------------------------
 const gouttes=(()=>{const N9=56,o=new T.Object3D(),K=new T.Color();let m=null,L=[];return {jeter(p,v,sol,c,s=1){if(R.software)return;if(!m){const g=new T.OctahedronGeometry(.011,0);g.scale(1,1.9,1);m=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0xffffff}),N9);m.frustumCulled=false;m.count=0;for(let i=0;i<N9;i++)m.setColorAt(i,K.setHex(c));world.add(m)}if(L.length>=N9)L.shift();L.push({p:[...p],v:[...v],sol,c,s})},
   pas(d){if(!m||!L.length&&!m.count)return;L=L.filter(q=>q.p[1]>q.sol);L.forEach((q,i)=>{q.v[1]-=9.8*d;for(let k=0;k<3;k++)q.p[k]+=q.v[k]*d;o.position.set(...q.p);o.scale.setScalar(q.s);o.updateMatrix();m.setMatrixAt(i,o.matrix);m.setColorAt(i,K.setHex(q.c))});m.count=L.length;m.visible=L.length>0;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}}})()
 const hasard=(q=1)=>(rand()-.5)*2*q
 // ---- Semer -------------------------------------------------------------------------------------------------------------------------------------------------------------------
 P.ouvrir=b=>{P.ici=b;P.choisie=null;openSheet({id:'graines12',name:'Que semer ?',who:'Colas, maraîcher',tabs:['graines'],say:'Choisis avec le ventre. C’est lui qui attendra.',facing:angleDiff(a.h,gateAngle)})}
 const vignette=k=>R.software||typeof HTMLCanvasElement!=='function'?make('i','swatch',plantes12[k].nom[0]):still('plante12',k)
 panes.graines=(body,cta)=>{const G=P.graines(),L=Object.keys(plantes12).filter(k=>k!=='mystere'||P.connue(k));if(!G.includes(P.choisie))P.choisie=G[0];body.className='grid';body.replaceChildren(...L.map(k=>{const ok=G.includes(k),q=plantes12[k],b=make('button','ware graine12'+(k===P.choisie?' on':'')+(ok?'':' vide12'));b.type='button';b.setAttribute('aria-pressed',String(k===P.choisie));b.append(ok?vignette(k):make('i','mystere12','?'),make('span','',ok?q.nom:'Pas encore'),make('small','',ok?q.duree:indices12[k]||''));b.onclick=()=>{if(!ok){foley(400,300,.06,.05);return}P.choisie=k;foley(1300,700,.1,.08);const top=body.scrollTop;renderSheet();body.scrollTop=top};return b}))
  const k=P.choisie,q=plantes12[k],P9=P.contenu();$('#sheetNote').textContent=q?'« '+q.mot+' »'+(P9.length?' Dans ton panier : '+P9.join(', ')+'.':''):'';cta.hidden=!q;cta.disabled=!q;cta.textContent=q?'Semer'+(q.seule?' la graine':' '+q.nom.replace(/^De la /,'de la ').replace(/^Des /,'des ')):'';cta.onclick=()=>{const b=P.ici;closeSheet();P.semer(b,k)}}
 P.planter=(b,k)=>{if(b.l||!P.connue(k))return false;P.etat.l[b.id]={k,p:0,e:0,t:maintenant(),b:0};garder();ordonner();C.noter?.('seme',k);signal('potager',{seme:k});return true}
 P.semer=(b,k)=>{if(!b||b.l||!P.connue(k))return;const grain12=()=>{a.root.updateMatrixWorld(true);a.hands[1].hand.getWorldPosition(vD);const y=(b.site==='pre'?level(a.x,a.z):a.floor)+.2;for(let i=0;i<5;i++)gouttes.jeter([vD.x+hasard(.04),vD.y-.04,vD.z+hasard(.04)],[-sin(a.h)*.5+hasard(.4),-.2,-cos(a.h)*.5+hasard(.4)],y,k==='mystere'?0x9fe0ff:0xd8b070,.7);foley(2200,1500,.05,.04)}
  jouer(F12.semer,1.9,b,{face:true,marques:[[.42,grain12],[.60,grain12],[.86,grain12],[1.12,grain12],[1.30,grain12],[1.42,()=>{P.planter(b,k);foley(240,130,.16,.12)}]],fin:()=>say(P.etat.n?'C’est semé. Un peu d’eau, et laisse faire':'C’est semé ! Un peu d’eau, et reviens voir',3.2)})}
 // ---- Arroser : on prend l'arrosoir en main, on marche, et l'eau coule d'elle-même devant chaque carré qui a soif. ------------------------------------------------------------------
 let outil=null;const soif=()=>tous().filter(b=>b.l&&!P.mur(b.l)&&b.l.e<=0&&(b.site==='pre')===!roomNow)
 const poseEau=(A9,B9)=>{const k=P.verse?.k||0;B9.lerp(v12.set(.30,.12+.12*k,-.56),.94);A9.lerp(vG.set(-.13,.08+.10*k,-.50),.30+.55*k)}
 const arroser=P.arroser=()=>{if(P.verse||!soif().length)return;if(!outil){outil=group(world);outil.rotation.order='YXZ';const M=new Mason();arrosoir12(M);M.build(outil)}outil.visible=true;P.verse={k:0,t:0,rien:0,b:null,q:0};a.pose=poseEau;foley(700,420,.10,.12);tone(520,390,.10,'triangle',.05);say(soif().length>1?'Passe devant chaque carré pour l’arroser':'Approche-toi : l’eau coule toute seule',2.8)}
 const reposer=()=>{if(!P.verse)return;P.verse=null;if(outil)outil.visible=false;if(a.pose===poseEau)a.pose=null;hudKey='';foley(420,240,.10,.12)}
 P.mouiller=b=>{const l=b.l;if(!l)return;l.e=EAU;l.t=maintenant();garder();ordonner();C.noter?.('arrose',l.k);signal('potager',{arrose:l.k});tone(784,1046,.14,'triangle',.05)}
 const verser=d=>{const q=P.verse;if(!q)return;if(sheet||speech||pastime||a.ride||veiled||!a.root.visible){reposer();return}if(a.pose!==poseEau)a.pose=poseEau;q.t+=d;const S=soif(),b=S.map(b=>[hypot(here.x-b.x,here.z-b.z),b]).sort((x,y)=>x[0]-y[0])[0],la=b&&b[0]<1.75?b[1]:null
  if(!S.length||b[0]>10){if((q.rien+=d)>.7){const n=q.q;reposer();if(n)say(n>1?'Ils boivent tous en même temps. On les entend':'Ça boit',2.4)}}else q.rien=0
  q.k+=((la?1:0)-q.k)*min(1,d*7);if(la){if(q.b!==la){q.b=la;q.u=0}q.u+=d*(q.k>.7?1:.2);const w=toWorld(la.x,la.z);if(hypot(a.x-a.prevX,a.z-a.prevZ)<.012)a.h+=angleDiff(atan2(a.x-w.x,a.z-w.z),a.h)*min(1,d*6);if(q.u>1.05){P.mouiller(la);q.q++;q.b=null}}else q.b=null
  // Quand on s'arrête pour verser, l'œil passe doucement sur le côté : on voit le bec, l'eau, et la terre qui fonce. Un doigt sur l'image, et il ne bouge plus.
  if(la&&q.k>.25&&!fingers.size&&hypot(a.x-a.prevX,a.z-a.prevZ)<.012){const de=c=>portee(a.h+c*1.12,.2,5,a.x,a.floor+1.2,a.z,12,.2);q.cote??=de(1)>=de(-1)-.4?1:-1;yaw+=angleDiff(a.h+q.cote*1.12,yaw)*min(1,d*2.2)}else if(!la)q.cote=undefined
  a.root.updateMatrixWorld(true);a.hands[1].hand.getWorldPosition(vD);outil.position.copy(vD);outil.rotation.set(-(.06+.66*q.k),a.h,0);if(q.k>.55&&la){outil.updateMatrixWorld(true);const sol=a.floor+(la.site==='pre'?.12:.26);for(let i=0;i<2;i++){v12.set(hasard(.026),-.082,-.318+hasard(.02));outil.localToWorld(v12);gouttes.jeter([v12.x,v12.y,v12.z],[-sin(a.h)*.75+hasard(.22),-.25,-cos(a.h)*.75+hasard(.22)],sol,[0x8fc8e8,0xbfe4f4,0x6fb0dc][i%3])}if((q.bruit=(q.bruit||0)-d)<0){q.bruit=.13;foley(2600+rand()*900,1500,.12,.028)}}}
 // ---- Cueillir : on se penche, on tire, ça vient, et on le montre au ciel. --------------------------------------------------------------------------------------------------------------
 const mains12={carotte:[.10,1.15],fraise:[.08,1.5],lavande:[.14,1.2],chou:[.12,1.25],tournesol:[.20,1.15],courge:[.12,1.3]}
 P.recolter=b=>{const l=b.l;if(!P.mur(l)||l.k==='mystere')return 0;const k=l.k,q=plantes12[k];P.ranger(k,q.donne);if(q.vivace){l.p=q.vivace*q.besoin;l.t=maintenant();l.b=0}else delete P.etat.l[b.id];garder();ordonner();return q.donne}
 const cueillir=b=>{const k=b.l.k,q=plantes12[k],grosse=k==='citrouille';let n=0
  const fin=()=>{if(!n)return;say(compte(k,n)[0].toUpperCase()+compte(k,n).slice(1)+' dans ton panier',3);a.cheerful=max(a.cheerful||0,1.4);C.noter?.('cueille',k,n);signal('potager',{cueille:k,n})}
  if(!grosse){const [dy,s]=mains12[k];jouer(F12.cueillir,2.5,b,{face:true,suivre:(x,d)=>suivreMains(x,d,true),fin,marques:[[.56,()=>foley(180,140,.12,.10)],[.80,()=>{n=P.recolter(b);tenir(cueilli12[k],dy,s);foley(300,900,.09,.22);tone(330,660,.09,'triangle',.09);burst(a,a.h,'block')}],[1.24,()=>{tone(784,1174,.16,'triangle',.08);tone(1174,1568,.26,'sine',.05);cheer(.35)}],[2.20,()=>{lacher();coinSound()}]]});return}
  // La citrouille ne se laisse pas faire : trois essais, puis elle passe au-dessus de la tête, et tout le monde tremble.
  let R9=min(b.w,b.d)/2*.80*.92;jouer(F12.soulever,4.7,b,{face:true,fin,suivre:(x)=>{suivreMains();if(x>2.5&&x<3.9){const m=a.mise9;if(m){m.rz=.055*sin(x*13);m.py+=.012*sin(x*31)}}},marques:[[.80,()=>foley(150,110,.18,.16)],[1.45,()=>foley(160,105,.22,.20)],[2.0,()=>{n=P.recolter(b);tenir(M=>planter12.grosse(M,0,-.02,0,R9,{c:0xec7a1e,h:.3}),.10);tone(196,392,.18,'triangle',.10);foley(220,700,.14,.26);burst(a,a.h,'block')}],[2.65,()=>{tone(523,784,.18,'triangle',.09);tone(784,1046,.3,'triangle',.07);cheer(.9)}],[4.05,()=>{lacher();foley(120,46,.40,.5);tone(72,44,.3,'triangle',.20);burst(a,a.h,'block')}],[4.3,coinSound]]})}
 // ---- Regarder pousser, leur parler, les remettre dans le sachet. ------------------------------------------------------------------------------------------------------------------------
 const ages12=['Rien. Enfin, rien qui se voie. Dessous, ça discute.','Deux petites feuilles. Elles se tiennent par la main.','Ça grandit. Ça ne l’a dit à personne.','Tout est en fleur. Une abeille prend des notes.','C’est presque prêt. « Presque » est le mot le plus long du jardin.'],
  mots12={carotte:['Tu leur racontes le ciel. Elles n’y croient pas.','Tu leur demandes si tout va bien en bas. Le silence est très orange.'],fraise:['Tu en comptes six. Tu recomptes : sept. Personne ne bouge.','Tu leur promets de n’en manger qu’une. Elles rougissent.'],lavande:['Tu parles tout bas. Une abeille te fait « chut » quand même.','Tu respires un grand coup. Tu ne sais plus ce que tu voulais dire.'],chou:['Tu lui dis un secret. Il le range sous une feuille, puis une autre, puis une autre.','Tu l’appelles « mon chou ». Il l’était déjà.'],tournesol:['Tu lui parles. Il regarde ailleurs. Il fait ça à tout le monde.','Tu te tiens bien droit. Lui aussi. Vous vous mesurez du regard.'],courge:['Tu lui demandes de se pousser un peu. Elle s’étale.','Elle fait le silence « oui ». Ou le silence « arrose-moi ».'],citrouille:['Tu jurerais qu’elle a grossi pendant ta phrase.','Tu l’appelles « la cousine ». Elle prend des couleurs.'],mystere:['Tu lui demandes son nom. Elle réfléchit encore.','Tu dis bonjour. Quelque chose a frémi. Le vent, peut-être.']}
 P.attente=l=>{const r9=plantes12[l.k].besoin-l.p,m=r9/pas12(),n=Math.ceil(r9/(DUEL*(P.etat.n?1:2)));return m<1.5?'C’est l’affaire d’une minute.':'Encore '+(n>1?n+' duels':'un duel')+', ou '+(m<9?'quelques minutes':m<24?'un petit quart d’heure':m<48?'une demi-heure':m<100?'une petite heure':'quelques heures')+'.'}
 const regarder=b=>{const l=b.l,q=plantes12[l.k],e=floor(P.age(l)*5),w=toWorld(b.x,b.z);speak(q.les,ages12[min(4,e)]+' '+P.attente(l),[['Leur parler'.replace('Leur',/^Ta |^La /.test(q.les)?'Lui':'Leur'),()=>{const L=mots12[l.k];if(l.b<e+1){l.b=e+1;l.p=min(q.besoin,l.p+q.besoin*.04);garder()}speak(q.les,L[floor(rand()*L.length)],[['À plus tard',hush]]);if(speech)speech.face=atan2(a.x-w.x,a.z-w.z)}],['Dans le sachet',()=>{speak(q.les,'Les graines reviennent dans le sachet, et le carré est libre. Elles ne seront pas fâchées.',[['Oui, dans le sachet',()=>{hush();delete P.etat.l[b.id];garder();ordonner();foley(900,500,.12,.08)}],['Non, qu’elles poussent',hush]])}],['Laisser pousser',hush]]);if(speech)speech.face=atan2(a.x-w.x,a.z-w.z)}
 // ---- La fleur sans étiquette : elle suit des yeux qui passe, et s'incline quand on la salue. ----------------------------------------------------------------------------------------------------
 const tetes=[];const tete12=b=>{for(let i=tetes.length-1;i>=0;i--)if(tetes[i].b.id===b.id){jeter(tetes[i].g);tetes.splice(i,1)}const l=b.l;if(l?.k!=='mystere'||P.age(l)<.10)return;const g=P.age(l),k=ease(clamp((g-.06)/.74)),H=mix(.10,.98,k),c=cos(b.h),s=sin(b.h),X=.05*sin(3)*k,G=group(town,b.x+X*c,b.y+H,b.z-X*s),M=new Mason();G.rotation.order='YXZ';G.userData.q=b.site==='pre'?'rue':b.site;planter12.cloche(M,ease(clamp((g-.55)/.45)));M.build(G);tetes.push({b,g:G,s:0,h:b.h})}
 const tourner=(q,x,z,d,e=1)=>{const L=hypot(here.x-x,here.z-z),but=L<7?atan2(x-here.x,z-here.z):q.b?.h||0;q.h+=angleDiff(but,q.h)*min(1,d*3.2);q.s=max(0,q.s-d*.62);const v=sin(PI*clamp(q.s));q.g.rotation.set(-1.02*v+.05*sin(t*1.3),q.h+.10*sin(t*.7),.05*sin(t*.9)+.08*v)}
 const saluee=()=>{for(const q of [...tetes,...pots12])if(q.g.parent&&hypot(here.x-q.x(),here.z-q.z())<5.5){q.s=1;later(()=>{tone(1046,1318,.16,'sine',.06);tone(1568,1760,.28,'sine',.035)},420)}};const placeTete=q=>{q.x??=()=>q.g.position.x;q.z??=()=>q.g.position.z;return q}
 const bonjours12=['Elle se penche, tout doucement. Elle avait préparé ça.','Elle s’incline. Une abeille s’incline aussi, au cas où.','Elle te rend ton bonjour. Il est un peu plus long que le tien.','Elle attend que tu te redresses, puis elle se redresse. C’est une fleur très polie.','Bonjour. Bonjour. On pourrait continuer longtemps. On continue un peu.']
 const bonjour=b=>{const w=toWorld(b.x,b.z);a.salute=1.1;a.h=atan2(a.x-w.x,a.z-w.z);signal('salute',{});foley(900,1300,.2,.08);C.noter?.('bonjour','mystere');later(()=>{if(pastime||speech||sheet)return;speak('La fleur',bonjours12[P.dit12=((P.dit12??-1)+1)%bonjours12.length],[['Bonjour !',()=>{hush();a.salute=1.1;signal('salute',{})}],['À demain',hush]]);if(speech)speech.face=atan2(a.x-w.x,a.z-w.z)},950)}
 // En pot, chez soi, elle fait pareil (dons.js, fleur_bonjour). Le panier de Colas, lui, montre ce que l'on a vraiment (panier_recolte).
 const pots12=[];vivants29.bonjour12=g=>{const G=group(g,.007,.98,0),M=new Mason();G.rotation.order='YXZ';planter12.cloche(M,1);M.build(G);const q={g:G,s:0,h:0,b:null,x:()=>g.position.x,z:()=>g.position.z};pots12.push(q);return (r,d,o)=>{if(!G.parent)return;const L=hypot(here.x-g.position.x,here.z-g.position.z),but=r&&L<7?atan2(g.position.x-here.x,g.position.z-here.z)-(o?.h||0):0;q.h+=angleDiff(but,q.h)*min(1,(d||1/60)*3.2);q.s=max(0,q.s-(d||1/60)*.62);const v=sin(PI*clamp(q.s));G.rotation.set(-1.02*v+.05*sin(t*1.3),q.h+.10*sin(t*.7),.08*v)}}
 vivants29.recolte12=g=>{let vu='',G=null;return ()=>{const cle=Object.keys(plantes12).map(P.combien).map(n=>min(9,n)).join();if(cle===vu)return;vu=cle;if(G)jeter(G);G=group(g,0,.17,0);const M=new Mason(),r=dice(9);let n=0;for(const k in cueilli12)for(let i=0;i<min(k==='carotte'||k==='fraise'?2:3,P.combien(k));i++){const h=n*2.39996,q=.115*sqrt(min(1,n/7));M.at(sin(h)*q,.02+.040*floor(n/6)+(k==='tournesol'?.03:0),cos(h)*q,h+r(-.5,.5),()=>cueilli12[k](M),{s:k==='chou'||k==='citrouille'?.62:.78,rx:k==='carotte'||k==='tournesol'||k==='lavande'?-.85:-.2});n++}if(n)M.build(G)}}
 // ---- Les abeilles : elles ne viennent que pour les fleurs ouvertes, le jour. ------------------------------------------------------------------------------------------------------------------------------
 let ruche=null;const essaim=[],o12=new T.Object3D();const abeille=()=>{const M=new Mason();M.ball(0,0,-.004,.0075,.0070,.0085,0x2a1c14,0,7);M.ball(0,.0005,.006,.0085,.0080,.0062,0xf2b02c,0,7);M.ball(0,0,.0125,.0080,.0076,.0058,0x2a1c14,0,7);M.ball(0,-.0005,.0185,.0068,.0066,.0056,0xf2b02c,0,7);M.ball(0,-.001,.0238,.0042,.0042,.0044,0x2a1c14,0,5);for(const s of [-1,1]){planter12.losange(M,s*.003,.007,.002,s*1.25,.021,.011,.42,0xe8f2f8,1.1,0);planter12.losange(M,s*.003,.006,.007,s*1.9,.014,.008,.35,0xe8f2f8,1.05,0)}return M.geometry()}
 const butiner=d=>{const F=[];for(const b of tous())if((b.site==='pre')===!roomNow&&b.F?.length&&b.l&&hypot(here.x-b.x,here.z-b.z)<13)for(const p of b.F)F.push(p);const jour=moment7()!=='nuit'&&!R.software&&layered,n=jour?min(7,F.length):0;if(!n){if(ruche)ruche.visible=false;return}
  if(!ruche){ruche=new T.InstancedMesh(abeille(),new T.MeshLambertMaterial({vertexColors:true}),7);ruche.frustumCulled=false;town.add(ruche);for(let i=0;i<7;i++)essaim.push({x:0,y:0,z:0,h:0,i:-1,reste:0,ph:i*1.7})}ruche.visible=true;ruche.count=n
  for(let i=0;i<n;i++){const q=essaim[i];if(!F[q.i]||(q.reste-=d)<0){const neuve=!F[q.i]&&q.i<0;q.i=floor(rand()*F.length);q.reste=2.2+rand()*4;if(neuve||hypot(q.x-F[q.i][0],q.z-F[q.i][2])>14)[q.x,q.y,q.z]=[F[q.i][0]+hasard(1.5),F[q.i][1]+.6,F[q.i][2]+hasard(1.5)]}
   const f=F[q.i],pose=q.reste<1.5,bx=f[0]+(pose?.012:.09)*sin(t*2.3+q.ph),by=f[1]+(pose?.012:.10+.05*sin(t*3.1+q.ph)),bz=f[2]+(pose?.012:.09)*cos(t*1.9+q.ph*2),dx=bx-q.x,dy=by-q.y,dz=bz-q.z,L=hypot(dx,dy,dz)||1,v=min(L,(.35+min(1.5,L*2.4))*d);q.x+=dx/L*v;q.y+=dy/L*v+(L>.2?.010*sin(t*17+q.ph):0);q.z+=dz/L*v;if(hypot(dx,dz)>.02)q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*9)
   o12.position.set(q.x,q.y,q.z);o12.rotation.set(L>.3?.25:0,q.h,.18*sin(t*23+q.ph));o12.scale.setScalar(1.25);o12.updateMatrix();ruche.setMatrixAt(i,o12.matrix)}ruche.instanceMatrix.needsUpdate=true}
 // ---- Le compagnon : quand on s'attarde près des carrés, il se couche au soleil, sur la paille. -----------------------------------------------------------------------------------------------------------------
 let coin12=null;const coin=()=>{if(!roomNow)return hypot(here.x-21,here.z-34.2)<8?paille12:null;if(!deCour.length)return null;if(!coin12){const b=deCour.find(b=>b.l)||deCour[0];for(const [u,z] of [[1.35,-.1],[-1.35,-.1],[.4,-1.1],[-.4,1.1]]){const x=b.x+u*cos(b.h)+z*sin(b.h),Z=b.z-u*sin(b.h)+z*cos(b.h),q=settle({x,z:Z},.3);if(hypot(q.x-x,q.z-Z)<.12){coin12={x,z:Z};break}}coin12??={x:b.x+1.4,z:b.z}}return coin12}
 const auSoleil=(q,d)=>{const B=q.bete,c=B&&!a.ride?coin():null;if(!c){if(q.soleil){q.soleil=0;if(B)B.socle=false}return false}
  const w=toWorld(c.x,c.z),L0=hypot(a.x-w.x,a.z-w.z),fixe=hypot(a.x-(q.bx??1e9),a.z-(q.bz??1e9))<.02||pastime?.kind==='jardin';q.calme12=fixe?(q.calme12||0)+d:max(0,(q.calme12||0)-d*3);q.bx=a.x;q.bz=a.z;if(!q.soleil&&q.calme12>3&&L0<7.5&&tous().some(b=>b.l))q.soleil=1;if(q.soleil&&(L0>8.5||t-greeted<.1&&L0<2.5)){q.soleil=0;q.calme12=0;B.socle=false}if(!q.soleil)return false
  const dx=w.x-q.x,dz=w.z-q.z,L=hypot(dx,dz),v=min(2.6,L*2.6+.25);q.joy=max(0,q.joy-d);if(L>.02){q.x+=dx/L*min(L,v*d);q.z+=dz/L*min(L,v*d);if(L>.12)q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*8);q.still=0}else{q.still+=d;q.h+=angleDiff(angle(q,a)+.7,q.h)*min(1,d*1.6)}
  const sol=level(q.x,q.z)+(c===paille12?.074:0)*(1-clamp((L-.25)/.4)),W=B.veut;q.y=mix(q.y,sol,min(1,d*12));B.socle=false;W.vol=B.vole&&L>.3?1:0;W.assis=q.still>.4&&q.still<2.4?1:0;W.couche=q.still>=2.4?1:0;W.dodo=q.still>9?1:0;W.joie=0;B.vise=q.still>9?null:oeillade9(B,a.x,a.floor+1.5,a.z);q.tour9=0;q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,0);return true}
 if(typeof auPanier9==='function'){const avant=auPanier9;auPanier9=function(q,d){return avant(q,d)||auSoleil(q,d)}}
 // ---- Les lettres : semer, arroser, cueillir, dire bonjour. L'étape la plus ancienne d'abord. --------------------------------------------------------------------------------------------------------------------------
 // Ce qui pousse dans la cour compte aussi : de dehors, on mène à la porte de la maison.
 const chezMoi=f=>{if(roomNow||!Object.entries(P.etat.l).some(([id,l])=>id[0]==='c'&&f(l)))return null;const d=doors.find(d=>d.id==='logis');return d?{name:'Ta cour',x:d.x,z:d.z,reach:1.4}:null}
 P.ou=p=>{P.tic();const L=roomNow&&deCour.length?deCour:duPre,pour=k=>k===1||k===undefined?()=>true:Array.isArray(k)?l=>k.includes(l.k):l=>l.k===k,lieu=(b,name)=>b&&{name:L===deCour?'Ton carré potager':name,x:seuil(b).x,z:seuil(b).z,reach:L===deCour?1.7:1.1};if(p.seme)return lieu(L.find(b=>!b.l)||L[0],'Les carrés de terre, sur le pré');if(p.arrose)return lieu(L.find(b=>b.l&&!P.mur(b.l)&&b.l.e<=0)||L.find(b=>b.l)||L[0],'Les carrés de terre, sur le pré');const f=pour(p.cueille||'mystere');return lieu(L.find(b=>b.l&&P.mur(b.l)&&f(b.l)),'Les carrés de terre, sur le pré')||chezMoi(l=>P.mur(l)&&f(l))||lieu(L.find(b=>b.l&&f(b.l)),'Les carrés de terre, sur le pré')||chezMoi(f)||lieu(L.find(b=>!b.l)||L[0],'Les carrés de terre, sur le pré')}
 // ---- Offrir ce que l'on a fait pousser (amitie.js) : certains l'attendaient. ----------------------------------------------------------------------------------------------------------------------------------------------------
 const lots12={carotte:[3,'Une botte de carottes'],fraise:[4,'Une poignée de fraises'],lavande:[2,'Un bouquet de lavande'],chou:[1,'Un beau chou'],tournesol:[1,'Un tournesol'],courge:[1,'Une courge'],citrouille:[2,'Un quartier de citrouille']}
 const verts12={carotte:{martin:'Pour… pour Orage ? *Il en croque une.* Je vérifie. … Il va être fou de joie. Il ne le montrera pas.',jehanne:'Des carottes. *Elle en prend une, elle la tourne comme un pot.* Personne ne l’a faite, celle-là. C’est agaçant de beauté.',groslouis:'*Il sort son couteau. Il s’arrête.* T’as fait pousser ça ? Toi ? *Il range le couteau.* Je les mets entières. Par respect.'},
  fraise:{perrine:'DES FRAISES ! *Elle en mange une. Elle ferme les yeux.* Il me faut de la crème. Il me faut un PLUS GRAND FOUR !',lison:'Le trésor du dragon ! *Elle en donne une à Moustique. Moustique la rend.*',maelle:'*Elle en mange une, debout, face au port.* En mer, on rêve de deux choses : la terre, et ça.',odile:'*Elle les regarde longtemps.* Voilà. ÇA, c’est rouge. *Elle en cache trois pour Aldric.*'},
  lavande:{mahaut:'*Elle prend le bouquet à bout de bras. Elle le regarde comme quelqu’un qui part en bateau.* Tu m’offres des fleurs. À MOI. … TCHOUM. C’est du bonheur.',isaure:'*Elle en glisse un brin sous chaque couverture.* Ils dormiront mieux. *Le vingtième, elle le garde.*',nine:'*Elle le respire, les yeux fermés.* Ça sent le linge d’avant. Celui de Mathurine. … Ne le répète pas. Moi non plus.',sibylle:'De la lavande fraîche. Dix gouttes, et le crocodile ronfle. Moi aussi.'},
  chou:{colas:'*Il le soulève. Il le met contre son oreille.* Il est plein. On entend rien. C’est très bon signe.',bertrande:'Il a de l’eau dedans. *Elle appuie avec un doigt.* C’est la mienne. Ça fait plaisir de la revoir.',tibere:'« Et l’on offrit au vieil homme un chou. » *Il pose sa plume.* Il ne l’avait pas vu venir.'},
  tournesol:{basile:'*La Générale compte les graines. Elle en trouve mille. Elle les veut toutes.* … Merci. Elle dit merci. Elle ne le dit pas, mais elle est assise.',ysee:'Une étoile, avec une tige ! *Elle la plante dans son chapeau.* Celle-là, je ne la perdrai pas. … Où est-elle ?',aubry:'*Il s’endort à moitié contre la tige.* Il est tordu. Comme le nôtre. C’est le plus beau.',safiya:'Chez moi, ils poussent jusqu’aux fenêtres. *Elle le tient contre sa joue.* On s’endort, et le matin, quelqu’un regarde à l’intérieur.'},
  courge:{thibaud:'Une courge ! *Il la renifle. Rien. Il l’écoute.* Mais avec du comté fondu… *Il a une larme.* Ne dis rien à Colas.',goulven:'*Il la soupèse. Il la pose à côté de lui, sur le banc.* Bonne taille. *Il la laisse là. Ils regardent la mer.*',guilhem:'Une courge ? Je te l’achète ! Combien ? … Offerte ? *Il est très troublé.* On ne m’a jamais fait ce prix-là.'},
  citrouille:{milo:'C’EST UN HEAUME ! *Il se la met sur la tête.* On voit rien ! C’est PARFAIT !',garde2:'*Il la regarde. Il la garde. Il a un oreiller, maintenant.*',brune:'*Elle tape dessus. Elle hoche la tête.* Elle encaisse bien. Toi aussi, à propos.',clarisse:'*Elle la mesure.* Conforme. *Elle la remesure.* Très conforme. *Elle sourit, hors règlement.*'}}
 P.verts=verts12;{const avant=C.offrables;C.offrables=()=>[...Object.keys(lots12).filter(k=>P.combien(k)>=lots12[k][0]).map(k=>({k:'jardin:'+k,vert:k,nom:lots12[k][1],n:floor(P.combien(k)/lots12[k][0]),prendre:()=>P.prendre(k,lots12[k][0])})),...avant()]}
 C.motVert=(n,q)=>q.vert?verts12[q.vert]?.[n.id]||'':''
 // ---- Une image après l'autre ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
 let veille12=0;const vivre=P.vivre=d=>{if((veille12-=d)<0){veille12=1.2;P.tic();if(!roomNow)ordonner()}verser(d);gouttes.pas(d);butiner(d);for(const q of tetes){placeTete(q);tourner(q,q.g.position.x,q.g.position.z,d)}for(let i=pots12.length-1;i>=0;i--)if(!pots12[i].g.parent?.parent)pots12.splice(i,1)}
 {const avant=townLife;townLife=d=>{avant(d);vivre(d)}}
 // La plante en photo, mûre, dans une petite motte : pour le panneau des graines.
 {const avant=stagePhoto;stagePhoto=(k,id)=>{if(k!=='plante12')return avant(k,id);avant('monture','pied');const g=group(booth,0,1,0),M=new Mason(),grand=id==='tournesol',w=id==='citrouille'?1.3:grand?.9:.92;M.lathe(0,-.10,0,[[w*.50,0],[w*.56,.06],[w*.54,.10]],0x5a3d28,12,22);planter12(M,id,1,w*.84,w*.74,{y:0,graine:11});M.build(g,{cast:false});g.rotation.y=PI-.35+PI;const q=grand?1.15:id==='mystere'?.72:w*.62,cy=grand?.86:id==='mystere'?.52:id==='citrouille'?.26:.10;return [[-.4*q*2.6,1+cy+q*1.25,-q*2.75],[0,1+cy,0]]}}
 for(const k of ['soleils','fleur_bonjour','panier_recolte','cousine'])nidVert.add(k)
 if(typeof depart==='object')depart.quand?.(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{P.etat.a=1;P.etat.n=max(1,P.etat.n);for(const k in lots12)P.etat.r[k]=12;garder()})})
}
//@@ fournil.js
'use strict'
// Le fournil. Le plan de travail où l'on cuisine, chez soi devant l'âtre ou chez un habitant : un madrier de chêne, un fourneau de brique et sa marmite de cuivre, les outils, et les mains du chevalier.
// Rien ici ne connaît les règles : fourneaux.js mène le geste en cours (J), ce fichier le montre. On voit le chevalier de face, derrière son plan ; l'œil se penche sur ce que l'on fait. Tout repart avec le plat.
//   fournil13.dresser(J,{x,z,ry,r,hote})  pose tout, et rend la scène : {g, pas(d), oeil(), sol(x,y,h), fin(), et un nom par geste}
//   fournil13.legumes[k]                  ce qui se coupe : longueur, rayon le long de la lame, peau, tranche ; lot : combien de fruits en rang
//   fournil13.touches[k]                  ce que l'on pose sur un plat avant de le servir : {un, faire(M)}
//   fournil13.jarres[k]                   les cinq pots à saveurs
// Repère : l'origine au sol, à la place du chevalier ; il regarde vers -z, où sont le plan, puis l'œil. Sa main droite est du côté des x positifs : à gauche de l'image.
const fournil13={}
{
 const F13=fournil13,{pow,exp}=Math,mel=mixColor,bruit=(x,y=0)=>{const s=sin(x*127.1+y*311.7)*43758.5453;return s-floor(s)},bosse=(x,l)=>exp(-(x*x)/(l*l))
 // Tout ce que l'on cuisine est à l'échelle de ses mains, qui sont grandes : la marmite, les légumes, les écuelles et les assiettes.
 const KM=1.36,KL=1.34,KE=1.52,KP=1.62,KT=1.5,KO=1.24,KS=1.28,KC=1.30,KD=1.95 // la marmite, les légumes et la planche, l'écuelle, l'assiette, les dernières touches, les outils, la poêle, la louche, la pâte
 const H=.78,Z=-.54,PL=[.57,Z+.01],PO=[-.62,Z],CE=[.0,Z-.03],HB=H+.034,R0=.212,N0=.085,RP=R0*KM,NP=H+N0*KM // le dessus du plan, son milieu, la planche, la marmite, le centre où l'on dresse ; la planche, le rayon et le niveau de la marmite
 Object.assign(F13,{H,Z,PL,PO,CE,HB,RP,NP,KP,KE})
 // ==== La galette : une crêpe, une omelette. Une dentelle brune sur un fond blond, le bord plus mince et plus doré, dessinée une fois ; chaque face dit à quel point elle est cuite, et la pâte se plie comme une étoffe.
 const q5=new T.Quaternion(),HAUT=V(0,1,0),COTE=V(1,0,0),galette=(parent,teinte,fort=1)=>{
  const nu=40,nv=9,RG=.137,P=[],U=[],K=[],I=[];for(const f of [1,-1])for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const h=i*tau/nu,q=pow(j/nv,.8),r=RG*q*(1+.030*sin(h*3+1)+.018*sin(h*7));P.push(r*sin(h),f*.0044*sqrt(max(0,1-q*q*q)),r*cos(h));U.push(.5+.5*q*sin(h),.5+.5*q*cos(h));K.push(0,f>0?1:0,0)}
  const w=nu+1,o=w*(nv+1);for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=j*w+i,b=a+w;I.push(a,b,a+1,a+1,b,b+1,o+a,o+a+1,o+b,o+a+1,o+b+1,o+b)}
  const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setAttribute('color',new T.Float32BufferAttribute(K,3));G.setIndex(I);G.computeVertexNormals()
  let carte=null;const c=!R.software&&typeof document==='object'&&document.createElement?.('canvas'),k=c&&c.getContext?.('2d');if(k?.createRadialGradient){c.width=c.height=256;const hex=v=>'#'+v.toString(16).padStart(6,'0'),r=dice(41),F=k.createRadialGradient(128,128,12,128,128,128);for(const [u,v,m] of [[0,0xdb9c42,.46],[.74,0xd08a32,.56],[.91,0xad681f,.72],[1,0x8a4a16,.84]])F.addColorStop(u,hex(mel(teinte,v,m*fort)));k.fillStyle=F;k.fillRect(0,0,256,256)
   for(let i=0;i<34;i++){const h=r(tau),q=104*sqrt(r());k.globalAlpha=r(.08,.22)*fort;k.fillStyle=hex(mel(0xa35a1a,0x74380e,r()));k.beginPath();k.ellipse?.(128+q*cos(h),128+q*sin(h),r(6,20),r(4,12),r(3),0,7);k.fill()}
   for(let i=0;i<520;i++){const h=r(tau),q=121*sqrt(r()),e=r(1.2,1+6.4*r());k.beginPath();k.arc(128+q*cos(h),128+q*sin(h),e,0,7);k.globalAlpha=r(.12,.42);k.fillStyle=hex(mel(teinte,0xf8dc9c,.5));k.fill();k.globalAlpha=r(.28,.80)*fort;k.lineWidth=r(.7,2.1);k.strokeStyle=hex(mel(0xb87028,0x6f380e,r()));k.stroke()}k.globalAlpha=1;carte=new T.CanvasTexture(c);carte.colorSpace=T.SRGBColorSpace;carte.anisotropy=4}
  const cru=new T.Color(mel(teinte,0xfff4d2,.35)),m=new T.MeshPhongMaterial({color:0xffffff,map:carte,vertexColors:true,side:T.DoubleSide,shininess:16,specular:0x2a2418});m.onBeforeCompile=q=>{q.uniforms.uCru={value:cru};q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nuniform vec3 uCru;').replace('#include <map_fragment>',carte?'diffuseColor.rgb=mix(uCru,texture2D(map,vMapUv).rgb,clamp(vColor.r*1.15,0.,1.));':'diffuseColor.rgb=mix(uCru,uCru*vec3(.86,.62,.34),vColor.r);').replace('#include <color_fragment>','')};m.customProgramCacheKey=()=>'galette27'+(carte?1:0)
  const e=new T.Mesh(G,m),A=G.attributes.position.array,C9=G.attributes.color,vu=[-1,-1];e.castShadow=true;e.receiveShadow=true;e.frustumCulled=false;e.userData.galette=true;parent.add(e)
  e.plier=(flou,T9,onde,cuit)=>{for(let i=0;i<P.length;i+=3){const x=P[i],z=P[i+2],q=(x*x+z*z)/(RG*RG);A[i+1]=P[i+1]+flou*(q-.42)*1.15+onde*q*(sin(atan2(x,z)*2+T9)+.5*sin(atan2(x,z)*3-T9*1.3))}G.attributes.position.needsUpdate=true;G.computeVertexNormals();for(const f of [0,1])if(abs(cuit[f]-vu[f])>.012){vu[f]=cuit[f];for(let i=0;i<o;i++)C9.array[(i+(f?o:0))*3]=cuit[f];C9.needsUpdate=true}}
  return e}
 // ==== La vapeur : cinq voiles larges et fins, semés sur toute l'ouverture, qui montent, se tordent et se défont ; aucun trait, et les bords se perdent. uT : largeur, hauteur, graine, force.
 const vapeur=F13.vapeur=(parent,x,y,z,r,h,graine=0)=>{if(R.software||!layered)return null;const n=5,G=new T.PlaneGeometry(1,1,1,1);G.translate(0,.5,0);const P=[],U=[],Q=[],I=[];for(let i=0;i<n;i++){const a=i*2.39996+graine,k=i?r*.72*sqrt(i/(n-1)):0;for(let j=0;j<4;j++){P.push(G.attributes.position.getX(j),G.attributes.position.getY(j),0);U.push(G.attributes.uv.getX(j),G.attributes.uv.getY(j));Q.push(k*sin(a),k*cos(a),graine*1.7+i*3.13,.80+.42*bruit(i,graine))}for(const j of G.index.array)I.push(i*4+j)}G.dispose();const E=new T.BufferGeometry();E.setAttribute('position',new T.Float32BufferAttribute(P,3));E.setAttribute('uv',new T.Float32BufferAttribute(U,2));E.setAttribute('voile',new T.Float32BufferAttribute(Q,4));E.setIndex(I)
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{uTime:airs.uTime,uT:{value:new T.Vector4(r*2.05,h,graine,0)}},
   vertexShader:'attribute vec4 voile;varying vec2 q;varying float g9;uniform vec4 uT;void main(){q=uv;g9=voile.z;vec3 c=(modelMatrix*vec4(voile.x,0.,voile.y,1.)).xyz,r=normalize(cross(vec3(0.,1.,0.),cameraPosition-c)+vec3(1e-5,0.,0.));gl_Position=projectionMatrix*viewMatrix*vec4(c+r*position.x*uT.x*(.75+.25*voile.w)+vec3(0.,position.y*uT.y*voile.w,0.),1.);}',
   fragmentShader:'varying vec2 q;varying float g9;uniform vec4 uT;uniform float uTime;float a9(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float b9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(a9(i),a9(i+vec2(1.,0.)),f.x),mix(a9(i+vec2(0.,1.)),a9(i+vec2(1.,1.)),f.x),f.y);}void main(){float t=uTime*.82+g9*5.,y=q.y,x=(q.x-.5)*2.,b=1.-smoothstep(.70,1.,abs(x));x+=((b9(vec2(y*1.5-t*.34,g9))-.5)*1.25+(b9(vec2(y*3.7-t*.70,g9+9.))-.5)*.50)*y;float l=mix(.36,.74,y),m=exp(-x*x/(l*l)),f=b9(vec2(x*1.35+g9,y*1.8-t*.52))*.55+b9(vec2(x*2.9+g9*3.,y*3.9-t*.98))*.30+b9(vec2(x*6.1+g9*7.,y*7.6-t*1.6))*.15,a=m*b*smoothstep(.30,.80,f)*smoothstep(0.,.34,y)*pow(1.-y,1.15)*uT.w*1.02;if(a<.004)discard;gl_FragColor=vec4(linearToOutputTexel(vec4(1.,.955,.89,1.)).rgb,a);}'});const o=new T.Mesh(E,m);o.position.set(x,y,z);o.frustumCulled=false;o.renderOrder=6;o.userData.scenery=true;parent.add(o);return o}
 // ==== Ce qui se coupe =====================================================================================================================================================
 // u court de l'entame, à la main droite du chevalier (à gauche de l'image), jusqu'au talon. couche : il repose de tout son long. r(u) le rayon ; sec(h) la section ; peau(u,h), face(p,h) les couleurs : p de 0 au cœur à 1 au bord.
 const arrondi=(u,a,b)=>sqrt(clamp(u*a+.02))*sqrt(clamp((1-u)*b)),L13=F13.legumes={
  carotte:{L:.38,couche:1,r:u=>.045*arrondi(u,10,13)*(1-.60*u),peau:(u,h)=>mel(0xf08420,0xb8500e,.75*bosse((u*13+.3*sin(h*2))%1-.5,.09)+.2*bruit(floor(u*40),floor(h*5))),face:(p,h)=>p>.93?0xd9640e:p>.44?mel(0xf9973a,0xf5861e,.5+.5*sin(h*13)):mel(0xffc266,0xf6a03c,p*1.6),fane:1},
  chou:{L:.27,r:u=>.128*pow(clamp(1-(2*u-1)**2),.46),onde:(u,h)=>.035*sin(h*5+u*9)*sin(u*PI),peau:(u,h)=>mel(mel(0x8fc05c,0xd6eaa0,bosse(sin(h*2.5+u*5),.24)),0x4d8236,.5*bruit(floor(u*18),floor(h*7))),face:(p,h)=>p>.95?0x9cc86a:mel(0xf4f7da,0xa6d070,pow(.5+.5*sin(p*31+2.6*sin(h*2+p*5)),3)*.9)},
  courge:{L:.38,couche:1,r:u=>(.060+.036*sin(clamp((u-.32)/.68)*PI*.84))*arrondi(u,9,9),onde:(u,h)=>.030*cos(h*8),peau:(u,h)=>mel(0xe9a650,0xc77a24,.45*pow(.5-.5*cos(h*8),2)+.35*bruit(floor(u*24),floor(h*4))),face:(p,h,u)=>p>.95?0xe0a24a:u>.5&&p<.42?(bruit(floor(h*4),floor(p*9))>.62?0xfbeec6:0xe07c1a):mel(0xf9a63a,0xf28c1c,p)},
  pomme:{L:.17,r:u=>.088*pow(clamp(1-(2*u-1)**2),.42),onde:(u,h)=>.02*cos(h*5),peau:(u,h)=>mel(mel(0xd22a24,0xa81620,.5+.5*sin(h*2+u*3)),0xf0c04a,clamp(bosse(u-.02,.12)+bosse(u-.98,.12)+(bruit(floor(h*9),floor(u*12))>.8?.25:0))),face:(p,h)=>p>.95?0xd04030:p<.17?(abs(sin(h*2.5))>.80&&p>.06?0x5a2c14:0xe2c98a):0xfef6da,brille:1,tige:1},
  tomme:{L:.23,r:()=>.066,sec:h=>pow(1/max(abs(cos(h)),abs(sin(h))),.80),peau:(u,h)=>mel(0xcf9142,0x8f5c2a,bruit(floor(u*16),floor(h*6))),face:(p,h)=>p>.93?0xc48a3c:bruit(floor(p*4),floor(h*2.2+9))>.80&&p>.2&&p<.8?0xdcae44:mel(0xfdeaa0,0xf6d670,p*.8)},
  miche:{L:.40,couche:1,r:u=>.098*pow(clamp(1-abs(2*u-1)**2.6),.5),sec:h=>cos(h)<-.25?.80:1,peau:(u,h)=>{const f=max(...[.2,.4,.6,.8].map(k=>bosse(u-k-.10*sin(h),.022)))*bosse(sin(h/2),.42);return mel(mel(0xd68c3c,0x8f4e1c,.45*bruit(floor(u*30),floor(h*7))+(cos(h)<-.2?.4:0)),0xfbeac2,f)},face:(p,h)=>p>.92?0xa8641f:bruit(floor(p*7),floor(h*3.1+p*20))>.78?0xe6cc98:0xfdf0d0},
  fraise:{lot:5,L:.42,r:u=>{const v=u*5%1;return .038*pow(clamp(4*v*(1-v)),.5)*(1.12-.46*v)},peau:(u,h)=>bruit(floor(u*34),floor(h*4.6))>.80?0xffdc70:mel(0xe02a22,0xb0121a,.5+.5*sin(h*2)),face:(p,h)=>p>.86?0xd9261f:p>.45?mel(0xf9a49a,0xe8584a,(p-.45)*2.2):mel(0xfff2ec,0xfac4ba,p*2),brille:1,queue:1},
  datte:{lot:5,L:.40,r:u=>.028*pow(clamp(4*(u*5%1)*(1-u*5%1)),.42),peau:(u,h)=>mel(0x8a4420,0x4a200c,.5+.5*sin(h*7+u*30)),face:(p,h)=>p>.86?0x5a2a10:p>.42?0xc07a34:0xf0d6a0,brille:1},
  coing:{L:.24,r:()=>.058,sec:h=>pow(1/max(abs(cos(h)),abs(sin(h))),.86),peau:(u,h)=>mel(0xf08a28,0xffd9a0,bruit(floor(u*30),floor(h*9))>.74?.75:0),face:(p,h)=>mel(0xf9a94c,0xee8424,p),brille:1}}
 for(const q of Object.values(L13)){const r0=q.r;q.L*=KL;q.r=u=>r0(u)*KL}
 const rayon=(q,u,h=0)=>q.r(clamp(u,0,.9999))*(q.sec?q.sec(h):1)*(q.onde?1+q.onde(u,h):1),teinteV=(M,c)=>{tmpColor.setHex(c);M.r=tmpColor.r;M.g=tmpColor.g;M.b=tmpColor.b}
 const ventre=q=>{let b=0;for(let i=0;i<=24;i++)b=max(b,rayon(q,i/24,PI));return b},axeDe=(q,u,b)=>q.couche?rayon(q,u,PI)-b:0,dessusDe=(q,u,b)=>b+axeDe(q,u,b)+rayon(q,u)
 // Un morceau, de u0 à u1, et ses deux tranches ; l'axe est celui de la lame qui passe, x, l'entame du côté positif.
 const morceau=(M,q,u0,u1,x0)=>{const nu=26,nv=max(2,Math.ceil((u1-u0)*26)),g=q.brille?g9.email:g9.mat,X=u=>(.5-u)*q.L-x0,o=M.n,vb=q.couche?ventre(q):0,Yx=u=>axeDe(q,u,vb);M.color(0xffffff);M.brillant=!!q.brille
  for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const u=mix(u0,u1,j/nv),h=i/nu*tau,p=rayon(q,u,h),e=.004,du=(rayon(q,min(.9999,u+e),h)-rayon(q,max(0,u-e),h))/(2*e*q.L),dh=(rayon(q,u,h+.03)-rayon(q,u,h-.03))/.06/max(.004,p);teinteV(M,q.peau(u,h));const c=cos(h),s=sin(h);M.vert(X(u),p*c+Yx(u),p*s,clamp(du,-2,2),c+dh*s,s-dh*c,u*q.L,h*max(.02,p),g)}
  for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const a=o+j*(nu+1)+i,b=a+nu+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
  for(const [u,s9] of [[u0,1],[u1,-1]]){if(rayon(q,u)<.007)continue;const K=[0,.10,.2,.34,.44,.6,.76,.88,.94,1],f=M.n;K.forEach(p=>{for(let i=0;i<=nu;i++){const h=i/nu*tau,R9=rayon(q,u,h)*p;teinteV(M,q.face(p,h,u));M.vert(X(u)+s9*.0008*(1-p*p),R9*cos(h)+Yx(u),R9*sin(h),s9,0,0,R9*cos(h),R9*sin(h),q.brille?g9.email:g9.mat)}});for(let j=0;j<K.length-1;j++)for(let i=0;i<nu;i++){const a=f+j*(nu+1)+i,b=a+nu+1;if(j)M.tri(a,b,a+1);M.tri(a+1,b,b+1)}}
  // Les fanes d'une carotte, la queue d'une pomme, la collerette d'une fraise.
  if(q.fane&&u0<.01){const x=X(0),r=dice(7),y0=Yx(.02);M.at(0,y0,0,0,()=>{for(let i=0;i<7;i++){const a=(i-3)*.30,l=r(.10,.16),P=[[x-.004,.004,0],[x+l*.45*cos(a),.030+.010*(i%3),l*.45*sin(a)],[x+l*cos(a),.012+.016*(i%2),l*sin(a)]];M.strand(P,v=>.0034*(1-.6*v),0x5c9436,g9.feuille,5);for(let k=0;k<6;k++){const v=.35+.12*k,X9=x+l*v*cos(a),Z9=l*v*sin(a),Y9=.022+.012*(i%2);M.ball(X9,Y9+.004*(k%2),Z9+.010*(k%2?1:-1),.012,.005,.010,k%2?0x6fae42:0x4f8a30,g9.feuille,6)}}})}
  if(q.tige&&u0<.01){const x=X(0);M.strand([[x-.012,0,0],[x+.014,.003,.002],[x+.030,.010,.004]],()=>.0034,0x5a3a1e,g9.bois,6);M.nappe((u,v)=>[x+.012+.046*v,.008+.012*sin(v*PI),.012+(u-.5)*.030*sin(v*PI)],4,6,0x6fa63e,g9.feuille,{double:true})}
  if(q.queue){const n=5;for(let k=0;k<n;k++){const uq=(k+.02)/n;if(uq<u0-.004||uq>u1)continue;const x=X(k/n);for(let v=0;v<6;v++){const h=v*tau/6;M.strand([[x-.004,.005*cos(h),.005*sin(h)],[x+.002,.022*cos(h),.022*sin(h)],[x-.008,.033*cos(h),.033*sin(h)]],w=>.0052*sin(PI*mix(.16,.99,w)),0x5f9f38,g9.feuille,5,{flat:.4})}M.strand([[x,0,0],[x+.012,.004,.002]],()=>.0026,0x7fae4a,g9.feuille,5)}}
  M.brillant=false}
 F13.morceau=morceau
 // ==== Les saveurs : cinq pots que l'on reconnaît de loin =====================================================================================================================================
 const pot=(M,P,c,l)=>{M.brillant=true;M.lathe(0,0,0,P,c,0,22);if(l)M.lathe(0,.030,0,[[P[2][0]+.0012,-.006],[P[2][0]+.003,0],[P[2][0]+.0012,.006]],l,0,22);M.brillant=false},J13=F13.jarres={
  sel:M=>{pot(M,[[0,0],[.034,0],[.047,.016],[.052,.040],[.048,.056],[.053,.062],[.047,.062],[.043,.050],[0,.048]],0xf3ead6,0x2f6f9a);M.ball(0,.050,0,.042,.026,.042,0xffffff,g9.mat,16);for(let i=0;i<14;i++){const h=i*2.4,q=.034*sqrt((i+.5)/14);M.box(q*sin(h),.074-.5*q*q*20,q*cos(h),.0055,.0055,.0055,0xffffff,g9.email,{ry:i,rx:i*.7})}M.at(.020,.078,.006,.7,()=>{M.strand([[0,0,0],[.030,.022,0],[.066,.050,0]],()=>.0044,0xb98350,g9.bois,6);M.ball(-.004,-.002,0,.013,.006,.010,0xb98350,g9.bois,10)})},
  poivre:M=>{M.lathe(0,0,0,[[0,0],[.040,0],[.044,.010],[.034,.020],[.034,.026],[.050,.044],[.056,.074],[.050,.076],[.043,.050],[0,.040]],0x7d7a76,g9.pierre,20);M.disc(0,.056,0,.045,0x2a2220,g9.mat,18);for(let i=0;i<20;i++){const h=i*2.4,q=.040*sqrt((i+.5)/20);M.ball(q*sin(h),.059,q*cos(h),.0050,.0048,.0050,i%3?0x2a201c:0x4a3a30,g9.mat,6)}M.strand([[-.006,.060,.004],[.018,.092,-.004],[.036,.124,-.010]],u=>.0125-.003*sin(u*PI),0x9a9690,g9.pierre,10);M.ball(.038,.128,-.011,.013,.013,.013,0x9a9690,g9.pierre,10)},
  miel:M=>{pot(M,[[0,0],[.036,0],[.054,.018],[.058,.046],[.046,.070],[.050,.078],[.044,.078],[.038,.066],[0,.060]],0xc27a2a,0xf6e0a0);M.disc(0,.069,0,.041,0xf2a41c,g9.email,20);M.strand([[.050,.076,-.008],[.056,.060,-.010],[.058,.040,-.010]],u=>.0060+.003*u,0xf2a41c,g9.email,7);M.at(-.004,.072,0,.4,()=>{M.strand([[0,-.010,0],[.016,.040,0],[.034,.098,0]],()=>.0042,0xb98350,g9.bois,6);for(let i=0;i<4;i++)M.lathe(0,-.016+i*.009,0,[[.006,-.003],[.0135-.0015*abs(i-1.5),0],[.006,.003]],i<3?0xd88f1c:0xb98350,i<3?g9.email:g9.bois,12)},{rz:-.18})},
  herbes:M=>{M.lathe(0,0,0,[[0,0],[.034,0],[.040,.010],[.043,.058],[.047,.064],[.041,.064],[.037,.014],[0,.012]],0xa86a3c,g9.mat,18);const r=dice(9);for(let i=0;i<13;i++){const h=i*2.4,l=r(.075,.12),q=r(.012,.040),P=[[q*.3*sin(h),.04,q*.3*cos(h)],[q*sin(h),.04+l*.6,q*cos(h)],[q*1.7*sin(h),.04+l,q*1.7*cos(h)]];M.strand(P,u=>.0024*(1-.4*u),0x5f8f3a,g9.feuille,4);for(let k=0;k<5;k++){const u=.45+.13*k,s=k%2?1:-1;M.ball(mix(P[1][0],P[2][0],(u-.45)*1.9)+s*.007*cos(h),.04+l*u,mix(P[1][2],P[2][2],(u-.45)*1.9)-s*.007*sin(h),.0085,.0040,.0060,i%3?0x6fa844:0x4a8434,g9.feuille,6,{ry:h})}}M.lathe(0,.046,0,[[.044,-.003],[.046,0],[.044,.003]],0xd9b46a,g9.etoffe,16)},
  creme:M=>{pot(M,[[0,0],[.034,0],[.050,.022],[.052,.044],[.038,.078],[.044,.092],[.038,.092],[.031,.078],[0,.070]],0xe9f0ee,0x3f7f5a);M.disc(0,.080,0,.033,0xfffaf0,g9.email,18);M.strand([[.040,.080,0],[.072,.072,0],[.072,.040,0],[.050,.024,0]],()=>.0062,0xe9f0ee,g9.email,7);M.nappe((u,v)=>[-.036-.022*v,.086+.010*v,(u-.5)*.040*(1-.5*v)],4,3,0xe9f0ee,g9.email,{double:true})}}
 // ==== Les touches : la dernière main =============================================================================================================================================================
 const feuille=(M,x,y,z,h,l,w,c)=>M.nappe((u,v)=>{const a=(u-.5)*w*sin(PI*pow(v,.8)),b=l*v;return [x+b*sin(h)+a*cos(h),y+.35*l*sin(v*2.2)-.4*abs(a),z+b*cos(h)-a*sin(h)]},4,6,c,g9.feuille,{double:true}),T13=F13.touches={
  persil:{un:'Un brin de persil',faire:M=>{for(let i=0;i<5;i++){const h=i*1.3-.4,l=.020+.006*(i%2);M.strand([[0,.002,0],[l*.6*sin(h),.010,l*.6*cos(h)],[l*sin(h),.012,l*cos(h)]],()=>.0016,0x5f9a3a,g9.feuille,4);for(let k=0;k<5;k++){const a=h+(k-2)*.5;M.ball(l*sin(h)+.0085*sin(a),.013+.002*(k%2),l*cos(h)+.0085*cos(a),.0060,.0026,.0060,k%2?0x5fae3a:0x3f8a2c,g9.feuille,6)}}}},
  thym:{un:'Une branche de thym',faire:M=>{const P=[[-.040,.004,.006],[-.012,.012,0],[.016,.010,-.004],[.042,.005,.004]];M.strand(P,u=>.0022*(1-.5*u),0x7a6a3a,g9.bois,5);for(let i=0;i<12;i++){const u=i/11,x=mix(-.036,.042,u),y=.006+.007*sin(u*PI),s=i%2?1:-1;M.ball(x,y+.002,s*.0065,.0052,.0022,.0036,i%3?0x7f9f5a:0x5f8444,g9.feuille,6,{ry:s*.8})}}},
  menthe:{un:'Trois feuilles de menthe',faire:M=>{for(const [h,l,c] of [[.4,.040,0x4fa83f],[2.5,.038,0x63bb4c],[4.4,.034,0x3f9436]])feuille(M,0,.003,0,h,l,.026,c)}},
  creme:{un:'Une cuillerée de crème',faire:M=>{M.brillant=true;M.nappe((u,v)=>{const h=u*tau+v*3.4,r=.030*pow(1-v,.72)*(1+.07*cos(h*5));return [r*sin(h),.026*pow(v,.85)+.002,r*cos(h)]},30,10,0xfffaf0,g9.email,{tour:true,pole:[0,1,0],sens:1});M.brillant=false}},
  beurre:{un:'Une noix de beurre',faire:M=>{M.disc(0,.0016,0,.034,0xffd95a,g9.email,20);M.box(0,.011,0,.030,.018,.026,0xffe58a,g9.email,{ry:.5,soft:.5})}},
  croutons:{un:'Trois croûtons',faire:M=>{for(const [x,z,h,s] of [[-.017,.006,.3,1],[.016,.010,1.1,.92],[.002,-.017,2,.98]]){M.box(x,.010*s,z,.022*s,.019*s,.021*s,0xd9933e,g9.mat,{ry:h,soft:.34});M.box(x,.0205*s,z,.015*s,.002,.014*s,0xb06a24,g9.mat,{ry:h})}}},
  lard:{un:'Du lard grillé',faire:M=>{for(const [x,z,h] of [[-.014,.005,.3],[.013,.009,-.5],[.0,-.014,1.4]])M.at(x,.004,z,h,()=>{for(const [w,c] of [[-.0045,0xc2543a],[.0005,0xf6d6b4],[.0052,0xb0442e]])M.nappe((u,v)=>[(u-.5)*.042,.004+.004*sin(u*9+1),w+(v-.5)*.0050],10,2,c,g9.email,{double:true})})}},
  fleur:{un:'Une fleur bleue',faire:M=>{for(let i=0;i<6;i++){const h=i*tau/6;M.nappe((u,v)=>{const w=(u-.5)*.018*sin(PI*pow(v,.7)),l=.026*v;return [l*sin(h)+w*cos(h),.005+.010*sin(v*1.9),l*cos(h)-w*sin(h)]},3,5,i%2?0x5f7fe0:0x7b98f2,g9.feuille,{double:true})}M.ball(0,.010,0,.0066,.0056,.0066,0xffd24a,g9.mat,9)}},
  lavande:{un:'Un brin de lavande',faire:M=>{M.strand([[-.046,.004,.004],[-.010,.007,0],[.014,.008,0]],()=>.0017,0x7f9a5a,g9.feuille,4);for(let i=0;i<14;i++){const u=i/13,h=i*2.4;M.ball(mix(.004,.046,u),.0085+.0042*cos(h),.0050*sin(h)*(1-.5*u),.0044,.0040,.0040,i%3?0x8a5fd0:0x6b42b0,g9.mat,6)}}},
  miel:{un:'Un filet de miel',faire:M=>{const P=[];for(let i=0;i<=34;i++){const u=i/34,h=u*tau*1.9;P.push([.036*(1-.72*u)*sin(h),.0044+.004*u,.036*(1-.72*u)*cos(h)])}M.strand(P,u=>.0034+.0024*u,0xf5a81e,g9.email,7,{flat:.8});M.ball(0,.009,0,.009,.006,.009,0xf5a81e,g9.email,10)}},
  sucre:{un:'Un nuage de sucre',faire:M=>{const r=dice(5);for(let i=0;i<46;i++){const h=i*2.4,q=.046*sqrt((i+.5)/46);M.box(q*sin(h),.0026+.002*(i%3),q*cos(h),.0042*r(.6,1.3),.0030,.0042*r(.6,1.3),0xffffff,g9.mat,{ry:r(3)})}}},
  fraise:{un:'Une fraise',faire:M=>M.at(0,.016,0,.4,()=>{const q=L13.fraise,f={...q,lot:1,L:.054,r:u=>.023*pow(clamp(4*u*(1-u)),.5)*(1.12-.42*u),peau:(u,h)=>bruit(floor(u*8),floor(h*3.2))>.78?0xffdc70:0xd9241f,queue:0};morceau(M,f,0,1,0);for(let v=0;v<5;v++){const h=v*tau/5;M.strand([[.026,.003*cos(h),.003*sin(h)],[.028,.014*cos(h),.014*sin(h)],[.021,.021*cos(h),.021*sin(h)]],w=>.0036*sin(PI*mix(.16,.99,w)),0x5f9f38,g9.feuille,5,{flat:.4})}},{rz:.2})},
  noix:{un:'Un cerneau de noix',faire:M=>{for(const s of [-1,1])for(let i=0;i<4;i++){const h=.5+i*.62;M.ball(s*(.0075+.005*sin(h)),.0095+.001*(i%2),(i-1.5)*.0092,.0088,.0072,.0062,i%2?0xc9945a:0xb57f44,g9.mat,9)}M.strand([[0,.012,-.016],[0,.015,0],[0,.012,.016]],()=>.0030,0x9a6a38,g9.mat,5)}},
  graines:{un:'Une pincée de graines',faire:M=>{for(let i=0;i<9;i++){const h=i*2.4,q=.026*sqrt((i+.5)/9);M.at(q*sin(h),.005,q*cos(h),h*1.7,()=>{M.ball(0,0,0,.0052,.0032,.0098,0x3a3028,g9.email,8);M.box(0,.0030,0,.0014,.0012,.014,0xf0e6cc,g9.mat)})}}},
  cannelle:{un:'Un bâton de cannelle',faire:M=>{for(const s of [-1,1])M.nappe((u,v)=>{const h=u*5.2,r=.0082*(1-.10*u);return [(v-.5)*.074,.0085+r*cos(h),s*.0064+s*r*sin(h)]},16,3,0xa85e2c,g9.bois,{double:true})}},
  baies:{un:'Trois groseilles',faire:M=>{for(const [x,z,s] of [[-.013,.004,1],[.012,.009,.94],[.002,-.014,1.02]]){M.brillant=true;M.ball(x,.0115*s,z,.0118*s,.0115*s,.0118*s,0xd2201e,g9.email,13);M.brillant=false;M.ball(x,.0232*s,z,.0024,.0018,.0024,0x3a1a10,g9.mat,5)}feuille(M,.010,.004,.016,.7,.026,.017,0x5fae3a)}},
  tomme:{un:'Des copeaux de tomme',faire:M=>{for(const [x,z,h] of [[-.012,.006,.2],[.012,.004,1.3],[0,-.012,2.4]])M.at(x,.004,z,h,()=>M.nappe((u,v)=>{const a=u*3.6;return [.012*sin(a)*(.6+.4*u),.010-.010*cos(a)*(.6+.4*u),(v-.5)*.017]},12,2,0xfbe08a,g9.email,{double:true}))}}}
 // Le fanion : le dernier geste. Le blason du chevalier, à la couleur de sa cape.
 F13.fanion=M=>{const c=wares.cape?.items?.[a.look?.cape]?.main??0xa8241e,o=blasons[a.look?.blason];M.strand([[0,0,0],[0,.10,.001],[0,.196,0]],()=>.0034,0xd9b070,g9.bois,7);M.ball(0,.200,0,.0070,.0070,.0070,0xf5ab39,g9.metal,10);M.nappe((u,v)=>{const l=.115*u,e=.5-(u>.72?abs(v-.5)*(u-.72)*1.8:0);return [-.004-l*(1-.0*e),.190-.074*v-.004*u,-.004*sin(u*7)*u-.001]},14,6,typeof c==='number'?c:0xa8241e,g9.etoffe,{double:true});if(o&&typeof embleme9==='function')try{embleme9(M,-.047,.153,-.0066,.052,{art:o},g9.etoffe)}catch{}}
 // ==== Le meuble ============================================================================================================================================================================================
 // Un pan de brique percé d'une arche : la bouche du four.
 const pan=(M,x0,x1,y0,y1,z,cx,cy,r,bas,c)=>{const q=g9.brique,som=mel(c,0x1a0f0c,.72),V9=(x,y,k)=>{teinteV(M,k?som:c);return M.vert(x,y,z,0,0,-1,x,y,q)},rect=(p,o,e,d)=>{if(o-p<.002||d-e<.002)return;M.quad(V9(p,e),V9(o,e),V9(o,d),V9(p,d))};M.color(c)
  rect(x0,cx-r,y0,cy);rect(cx+r,x1,y0,cy);rect(cx-r,cx+r,y0,bas);const A=[...Array(21)].map((_,i)=>i*PI/20);A.push(atan2(y1-cy,x1-cx),atan2(y1-cy,x0-cx));A.sort((p,o)=>p-o);let av=null
  for(const h of A){const co=cos(h),si=sin(h),s=min(abs(co)<1e-6?9:(co>0?x1-cx:x0-cx)/co,si<1e-6?9:(y1-cy)/si),I=V9(cx+r*co,cy+r*si,1),N=V9(cx+min(s,r+.07)*co,cy+min(s,r+.07)*si),E=V9(cx+s*co,cy+s*si);if(av){M.quad(av[0],I,N,av[1]);M.quad(av[1],N,E,av[2])}av=[I,N,E]}}
 const AR={cx:PO[0],cy:.300,r:.252,bas:.155,z:Z-.30,fond:.50} // l'arche du four
 F13.meuble=(M,o)=>{const {c,graine=5}=o,r=dice(graine),bois=0x9a6236,sombre=0x7a4a2c,brique=0xb5623e,x0=-.975,x1=-.265,av=Z-.30,ar=Z+.30
  // Le fourneau : deux piles, un fond, un pan de brique percé d'une arche, sa voûte noire, la dalle dessus.
  for(const [p,q] of [[x0,AR.cx-AR.r],[AR.cx+AR.r,x1]])M.box((p+q)/2,.365,Z+.004,q-p,.73,.592,brique,g9.brique,{skip:'t'});M.box(AR.cx,.45,ar-.05,AR.r*2,.56,.10,brique,g9.brique,{skip:'t'});M.box(AR.cx,AR.bas/2,Z+.004,AR.r*2+.004,AR.bas,.588,brique,g9.brique);M.box(AR.cx,.645,Z,AR.r*2+.01,.17,.58,0x2a1712,g9.mat,{skip:'ft'})
  pan(M,x0,x1,0,.735,av-.001,AR.cx,AR.cy,AR.r,AR.bas,brique);M.nappe((u,v)=>[AR.cx+AR.r*cos(PI*u),AR.cy+AR.r*sin(PI*u),av+AR.fond*v],16,3,0x3a2019,g9.pierre,{double:true});for(const s of [-1,1])M.box(AR.cx+s*(AR.r+.004),(AR.bas+AR.cy)/2,av+AR.fond/2,.012,AR.cy-AR.bas,AR.fond,0x3a2019,g9.pierre)
  M.box(AR.cx,AR.bas-.006,av+AR.fond/2-.03,AR.r*2,.022,AR.fond+.06,0x9a8068,g9.pierre,{soft:.3});for(let k=0;k<11;k++){const h=(k+.5)*PI/11,q=AR.r+.034,cl=k===5;M.at(AR.cx+q*cos(h),AR.cy+q*sin(h),av-.012,0,()=>M.box(0,cl?.006:0,cl?-.008:0,.054,cl?.086:.070,.046,cl?0xe2cda6:mel([0xc9805a,0xbb6f49,0xd09068][k%3],0x40221a,.10*r()),g9.pierre,{taper:-.10,soft:.32}),{rz:h-PI/2})}
  M.at(AR.cx,AR.cy+AR.r+.042,av-.045,0,()=>{for(const s of [-1,1])M.ball(s*.0085,.005,0,.0115,.0125,.007,0xb0342a,g9.email,10);M.lathe(0,0,0,[[0,-.021],[.0195,.003]],0xb0342a,g9.email,12,{sz:.36})}) // un petit cœur sur la clef
  M.box(AR.cx,.035,av-.010,x1-x0+.05,.070,.05,0xb9a58c,g9.pierre,{soft:.3});M.box((x0+x1)/2,H-.026,Z,x1-x0+.06,.056,.66,0xc6b294,g9.pierre,{soft:.24});M.lathe(PO[0],H+.001,PO[1],[[RP+.008,-.002],[RP+.012,.010],[RP+.034,.010],[RP+.040,-.002]],0x4a4652,g9.metal,34)
  // Le plan : trois madriers, une ceinture, deux pieds tournés, une tablette basse et ce que l'on y range.
  const X0=x1+.018,X1=1.12,L=X1-X0,xm=(X0+X1)/2;for(let i=-1;i<=1;i++)M.box(xm,H-.029,Z+i*.198,L,.058,.194,[0xb07a45,0xa9713f,0xb98350][i+1],g9.bois,{soft:.22});M.box(xm-.02,H-.092,Z-.215,L-.10,.066,.034,sombre,g9.bois,{soft:.3});M.box(xm-.02,H-.092,Z+.215,L-.10,.066,.034,sombre,g9.bois,{soft:.3});M.box(X1-.085,H-.092,Z,.034,.066,.40,sombre,g9.bois,{soft:.3})
  for(const s of [-1,1]){const x=X1-.085,z=Z+s*.215;M.box(x,.62,z,.078,.15,.078,bois,g9.bois,{soft:.3});M.lathe(x,.10,z,[[.026,0],[.034,.02],[.028,.05],[.040,.13],[.043,.24],[.030,.36],[.038,.40],[.030,.43],[.036,.45]],bois,g9.bois,16);M.lathe(x,0,z,[[.030,0],[.040,.016],[.038,.05],[.026,.10]],sombre,g9.bois,14)}
  M.box(xm-.03,.175,Z,L-.10,.030,.46,0x8f5b34,g9.bois,{soft:.3})
  // Dessous : un sac de farine, une pile d'écuelles, un chou, un pot de grès ; devant, un torchon aux couleurs de la maison et une tresse d'ail.
  M.at(.70,.19,Z-.02,.3,()=>{M.nappe((u,v)=>{const h=u*tau,k=v<.80?1+.05*sin(h*3+1)*sin(v*4):mix(1,.42,(v-.80)/.12<1?ease((v-.80)/.12):1)*(v>.92?1+(v-.92)*3.4:1),R9=.125*k*(v<.06?.9+1.6*v:1);return [R9*sin(h)*1.12,.30*v,R9*cos(h)*.92]},26,14,0xe9dcc0,g9.etoffe,{tour:true,sens:-1,double:true});M.lathe(0,.272,0,[[.056,-.005],[.062,0],[.056,.005]],0xa8703a,g9.etoffe,16,{sx:1.1});M.at(0,.13,-.118,0,()=>{M.strand([[-.030,.026,0],[0,.040,-.004],[.030,.026,0]],()=>.0050,0x7a4a2c,g9.mat,5);M.strand([[0,.038,-.004],[0,-.030,-.004]],()=>.0050,0x7a4a2c,g9.mat,5);for(let i=0;i<3;i++)for(const s of [-1,1])M.strand([[0,-.024+i*.018,-.004],[s*.018,-.008+i*.018,-.003]],()=>.0040,0x7a4a2c,g9.mat,4)})})
  M.at(.30,.19,Z-.05,0,()=>{M.brillant=true;for(let i=0;i<4;i++)M.lathe(.002*(i%2),.026*i,0,[[.046,0],[.052,.004],[.096,.050],[.098,.056],[.091,.054],[.046,.010],[0,.008]],[0xd9c9a6,0x9fb8b4,0xe4d8bc,0xc48a5a][i],0,24);M.brillant=false});M.at(.03,.295,Z-.02,.7,()=>M.at(0,0,0,0,()=>morceau(M,L13.chou,0,1,0),{rz:PI/2,s:.80}))
  {const l=0xf4ead4,X=.17,W=.115,dv=Z-.318,pli=(u,v)=>.010*sin(u*13+1)*v;M.nappe((u,v)=>{const x=X+(u-.5)*2*W;return v<.30?[x,H+.0022,mix(Z-.20,dv+.004,v/.30)]:[x+.006*sin(v*5),H+.001-.31*(v-.30)/.70,dv-.008-pli(u,(v-.30)/.70)]},16,14,l,g9.etoffe,{double:true});for(const [k,e] of [[.040,.010],[.066,.004],[.225,.004]])M.nappe((u,v)=>{const x=X+(u-.5)*2*W;return [x+.005,H-.309+k+(v-.5)*2*e,dv-.0112-pli(u,1-k/.31)]},16,1,c,g9.etoffe,{double:true})}
  M.at(-.115,H-.06,Z-.322,0,()=>{for(let i=0;i<7;i++)M.at((i%2?.020:-.020),-.028-i*.034,-.012,i,()=>{M.lathe(0,-.020,0,[[0,0],[.018,.004],[.024,.016],[.018,.030],[.006,.038],[.004,.048]],i%3?0xf6eee0:0xe9d6e0,g9.mat,12);for(let k=0;k<6;k++){const h=k*tau/6;M.strand([[.006*sin(h),-.019,.006*cos(h)],[.0246*sin(h),-.004,.0246*cos(h)],[.006*sin(h),.018,.006*cos(h)]],()=>.0010,0xcdb8a4,g9.mat,3)}},{rz:(i%2?-.5:.5)});M.strand([[0,.02,0],[.004,-.08,-.010],[-.002,-.20,-.012],[0,-.27,-.010]],()=>.0055,0xcbb27a,g9.etoffe,6)})}
 F13.braises=(M,n,R9,sz=1)=>{const r=dice(19);for(let i=0;i<n;i++){const h=i*2.4,q=R9*sqrt((i+.5)/n),v=i%4;M.box(q*sin(h),.014+.020*(1-q/R9),q*cos(h)*sz,r(.030,.054),r(.022,.036),r(.030,.052),v===3?0x33201a:v?0xff6a1e:0xffa23a,v===3?g9.mat:g9.lueur,{ry:r(3),rx:r(-.4,.4),glow:v===3?0:-(v?1.0:1.35),soft:.4})}}
 F13.planche=M=>{M.box(0,.017,0,.62,.034,.42,0xc9955a,g9.bois,{soft:.26});M.box(.342,.017,0,.075,.030,.12,0xc9955a,g9.bois,{soft:.4});M.lathe(.350,.0325,0,[[.019,0],[.021,.0016],[.013,.0018]],0x6a4326,g9.bois,16);const r=dice(3);for(let i=0;i<13;i++){const x=r(-.27,.27),z=r(-.14,.14),l=r(.03,.09);M.box(x,.0342,z,.0016,.0006,l,0x9a6a3a,g9.mat,{ry:r(-.18,.18),skip:'u'})}for(const s of [-1,1])M.box(0,.0343,s*.186,.56,.0010,.007,0xa8733c,g9.mat,{skip:'u'})}
 F13.couteau=M=>{const dos=u=>.072-.006*u-.030*pow(u,3.4),fil=u=>.036*pow(clamp((u-.46)/.54),2.1),Zl=u=>mix(.040,-.250,u),ep=(k,v)=>.0003+.0036*min(1,k/.80)*(1-.60*v),face=(s,k0,k1,c)=>M.nappe((u,v)=>{const k=mix(k0,k1,s>0?u:1-u);return [s*ep(k,v),mix(fil(v),dos(v),k),Zl(v)]},k1<.3?2:6,22,c,g9.metal)
  // Les deux flancs, le fil poli, et le dos de la lame.
  for(const s of [1,-1]){face(s,.17,1,0xc4d0dc);face(s,0,.17,0xf3f8ff)}M.nappe((u,v)=>[mix(-1,1,u)*ep(1,v),dos(v),Zl(v)],2,18,0xa9b6c4,g9.metal,{double:true});M.nappe((u,v)=>[mix(-1,1,u)*ep(v,0),mix(fil(0),dos(0),v),.040],2,4,0xa9b6c4,g9.metal,{double:true})
  M.lathe(0,.047,.047,[[.0135,-.010],[.0192,-.007],[.0198,.004],[.0166,.010]],0xd9a441,g9.metal,18,{rx:PI/2,sx:.80,sz:1.22})
  M.at(0,.047,.128,0,()=>{M.nappe((u,v)=>{const h=u*tau,k=1+.16*sin(v*PI*1.0+.35)-.10*bosse(v-.62,.16)+.15*bosse(v-.97,.09);return [.0158*k*sin(h),.0212*k*cos(h)-.010*v*v,mix(-.073,.098,v)]},18,18,0x6a3d22,g9.bois,{tour:true,sens:-1,double:true});M.ball(0,-.010,.098,.0176,.0234,.0095,0x6a3d22,g9.bois,12);M.nappe((u,v)=>{const h=(u-.5)*1.1,k=1+.16*sin(v*PI+.35);return [.0161*k*sin(h),.0215*k*cos(h)-.010*v*v,mix(-.068,.090,v)]},4,12,0x8a5632,g9.bois,{double:true});for(const z of [-.040,.012,.064])for(const s of [-1,1])M.ball(s*.0172,.000-.0040*(z>.04),z,.0030,.0050,.0050,0xf0c04a,g9.metal,9)})}
 const tourne=(P,n=3)=>courbe29(P.map(([x,y])=>[x,y,0]),n).map(q=>[max(0,q[0]),q[1]])
 F13.marmite=M=>{const R9=R0;M.lathe(0,0,0,tourne([[0,-.150],[.12,-.146],[.196,-.090],[R9+.012,.000],[R9+.008,.070],[R9-.004,.110],[R9+.004,.128]],3),0xc9703c,g9.metal,44);M.lathe(0,0,0,[[R9+.004,.126],[R9+.017,.130],[R9+.020,.138],[R9+.014,.146],[R9+.002,.146],[R9-.006,.138]],0xe08a52,g9.metal,44);M.lathe(0,0,0,tourne([[R9-.006,.140],[R9-.012,.108],[R9-.004,.066],[R9-.004,.000],[.180,-.085],[.10,-.136],[0,-.140]],3),0x9a5634,g9.metal,40);M.ornement=orn9.corde;M.lathe(0,.092,0,[[R9+.006,-.010],[R9+.013,0],[R9+.005,.010]],0xe08a52,g9.metal,44);M.ornement=0
  for(const s of [-1,1]){M.at(s*(R9+.012),.098,0,s>0?PI/2:-PI/2,()=>{for(const q of [-1,1])M.lathe(q*.036,0,-.004,[[0,-.012],[.012,-.008],[.013,.004],[0,.010]],0x4a4652,g9.metal,10,{rx:-PI/2});M.strand(courbe29([[-.036,.0,-.012],[-.048,-.024,-.026],[0,-.052,-.032],[.048,-.024,-.026],[.036,.0,-.012]],4),()=>.0074,0x4a4652,g9.metal,8)})}}
 F13.cuillere=M=>{M.nappe((u,v)=>{const h=u*tau,r=pow(sin(PI*clamp(v*.96+.02)),.62);return [.0095*r*cos(h)*(cos(h)<0?.6:1)-.004*r,mix(-.052,.052,v),.036*r*sin(h)]},18,12,0xc99a62,g9.bois,{tour:true,sens:-1,double:true});M.strand(courbe29([[-.002,.048,0],[-.004,.13,.002],[.002,.27,0],[0,.425,0]],4),u=>.0094+.0024*sin(u*3)+.003*u,0xc08a52,g9.bois,10);M.ball(0,.430,0,.0136,.0152,.0136,0xb07a42,g9.bois,12);M.lathe(0,.385,0,[[.0122,-.007],[.0148,0],[.0122,.007]],0x8a5a30,g9.bois,14)}
 F13.louche=M=>{M.lathe(0,0,0,[[0,-.058],[.034,-.049],[.057,-.022],[.063,0],[.066,.003],[.062,.004],[.054,-.018],[.031,-.043],[0,-.051]],0xd07a42,g9.metal,26);M.strand(courbe29([[.000,-.004,.062],[0,.05,.092],[0,.15,.112],[0,.262,.120],[0,.296,.104],[0,.288,.084]],4),u=>.0078-.0016*u,0xd07a42,g9.metal,10);M.lathe(0,.000,.064,[[0,-.012],[.011,-.007],[.011,.007],[0,.012]],0xe08a52,g9.metal,10,{rx:PI/2})}
 F13.poele=M=>{M.lathe(0,0,0,[[0,-.014],[.135,-.014],[.150,-.006],[.186,.036],[.194,.040],[.188,.044],[.176,.034],[.144,-.002],[.130,-.006],[0,-.006]],0x3d3f4a,g9.metal,40);M.strand(courbe29([[0,.020,.172],[0,.038,.210],[0,.050,.260],[0,.055,.315]],4),u=>.0135-.003*u,0x3d3f4a,g9.metal,9,{flat:.7});M.strand([[0,.0555,.300],[0,.0575,.375],[0,.0575,.455]],u=>.0185+.0034*sin(u*PI),0x8a5632,g9.bois,12);M.lathe(0,.0575,.461,[[0,-.006],[.015,0],[0,.010]],0xd9a441,g9.metal,12,{rx:PI/2});for(const s of [-1,1])M.ball(s*.030,.020,.166,.0065,.0065,.0050,0x7a7d8a,g9.metal,7)}
 F13.jatte=M=>{M.lathe(0,0,0,tourne([[.070,0],[.090,.006],[.128,.045],[.150,.088],[.156,.098]],3),0xa9713f,g9.bois,36);M.lathe(0,0,0,[[.156,.097],[.153,.103],[.146,.101]],0xb98350,g9.bois,36);M.lathe(0,0,0,tourne([[.146,.101],[.138,.082],[.112,.040],[.060,.016],[0,.014]],3),0xc99a62,g9.bois,32);M.lathe(0,.052,0,[[.1325,-.003],[.1352,0],[.1345,.004]],0x7a4a2c,g9.bois,36)}
 F13.ecuelle=M=>{M.brillant=true;M.lathe(0,0,0,tourne([[.052,0],[.060,.004],[.064,.012],[.108,.040],[.142,.076],[.152,.092]],3),0xe9dcc0,0,44);M.lathe(0,0,0,[[.152,.091],[.155,.097],[.151,.101],[.146,.098]],0x3f7f9a,0,44);M.lathe(0,0,0,tourne([[.146,.098],[.136,.078],[.104,.044],[.060,.022],[0,.018]],3),0xfaf2e0,0,40);for(const [y,r9,c] of [[.062,.1300,0x3f7f9a],[.052,.1202,0xc2543a]])M.lathe(0,y,0,[[r9-.0010,-.0026],[r9+.0022,0],[r9+.0028,.0026]],c,0,44);for(let i=0;i<12;i++){const h=i*tau/12;M.ball(.1395*sin(h),.0742,.1395*cos(h),.0052,.0062,.0052,i%2?0xc2543a:0x3f7f9a,0,8)}M.brillant=false}
 const bolR=y=>{const P=[[.018,0],[.022,.060],[.044,.104],[.078,.136],[.098,.146]];if(y<=P[0][0])return .02;let i=0;while(i<3&&y>P[i+1][0])i++;return mix(P[i][1],P[i+1][1],clamp((y-P[i][0])/(P[i+1][0]-P[i][0])))}
 // Ce que l'on remplit à la louche : la forme, le rayon à chaque hauteur, du fond (y0) au trait (y1), et où on le tient.
 const long=(P,v)=>{let i=0;while(i<P.length-2&&v>P[i+1][0])i++;return mix(P[i][1],P[i+1][1],clamp((v-P[i][0])/(P[i+1][0]-P[i][0])))}
 const C13=F13.contenants={ecuelle:{e:KE,faire:M=>F13.ecuelle(M),R:bolR,y0:.024,y1:.076,l:.152,h:.058},tasse:{e:1.34,faire:M=>{M.brillant=true;M.at(0,.092,0,.6,()=>mets.F.tasse(M),{s:1.14});M.brillant=false},R:y=>1.14*1.004*long([[-.046,0],[-.030,.066],[.030,.084],[.068,.088]],(y-.092)/1.14),y0:.053,y1:.150,l:.112,h:.085},chope:{e:1.30,faire:M=>{M.brillant=true;M.at(0,.12,0,.6,()=>mets.F.chope(M),{s:1.14});M.brillant=false},R:y=>1.14*1.004*long([[-.080,0],[-.074,.072],[.09,.0725]],(y-.12)/1.14),y0:.030,y1:.190,l:.098,h:.115}}
 F13.plateau=M=>{for(const s of [-1,1])M.box(0,.004,s*.10,.34,.010,.016,0x4a4652,g9.metal);for(let i=-3;i<=3;i++)M.box(i*.052,.006,0,.012,.008,.26,0x4a4652,g9.metal)}
 // ==== Ce qui mijote : une seule matière pour la marmite, la jatte et l'écuelle. Elle tourne, se creuse, brille, prend la couleur du plat et garde les grains que l'on y sème. ==========================================
 const liquide=F13.liquide=(R9,A,B)=>{const nu=40,nv=12,P=[],I=[];for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){const h=i/nu*tau,q=j/nv;P.push(q*sin(h),0,q*cos(h))}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const p=j*(nu+1)+i,q=p+nu+1;I.push(p,q,p+1,p+1,q,q+1)}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setIndex(I);G.boundingSphere=new T.Sphere(V(),1.2)
  const u={uTime:airs.uTime,uA:{value:new T.Color(A)},uB:{value:new T.Color(B)},uM:{value:0},uTour:{value:0},uFort:{value:0},uR:{value:R9},uSel:{value:new T.Vector4(0,0,0,0)},uJour:{value:1}},m=new T.ShaderMaterial({side:T.DoubleSide,uniforms:u,
   vertexShader:`varying vec2 q;varying vec3 vW;uniform float uFort,uTour,uTime,uR;float haut(vec2 p){float r=length(p),h=atan(p.x,p.y+1e-5);return -.062*uFort*(1.-r*r)+.0042*(1.+uFort)*sin(h*3.+uTour*2.+uTime*2.6)*r*r+.0026*sin(h*5.-uTime*3.4)*r;}
    void main(){q=position.xz;vec4 w=modelMatrix*vec4(position.x*uR,haut(q),position.z*uR,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
   fragmentShader:`varying vec2 q;varying vec3 vW;uniform float uFort,uTour,uTime,uR,uM,uJour;uniform vec3 uA,uB;uniform vec4 uSel;
    float a9(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float b9(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(a9(i),a9(i+vec2(1.,0.)),f.x),mix(a9(i+vec2(0.,1.)),a9(i+vec2(1.,1.)),f.x),f.y);}
    mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
    float haut(vec2 p){float r=length(p),h=atan(p.x,p.y+1e-5);vec2 z=rot(uTour*(1.15-.45*r)+r*2.2*uFort)*p;return -.062*uFort*(1.-r*r)+.0042*(1.+uFort)*sin(h*3.+uTour*2.+uTime*2.6)*r*r+.0026*sin(h*5.-uTime*3.4)*r+.0016*b9(z*7.+uTime*.25)+.0009*b9(z*19.-uTime*.4);}
    void main(){float r=length(q),e=.012;vec2 X=vec2(e,0.);vec3 n=normalize(vec3(-(haut(q+X)-haut(q-X))/(2.*e*uR),1.,-(haut(q+X.yx)-haut(q-X.yx))/(2.*e*uR))),v=normalize(cameraPosition-vW);
     vec2 z=rot(uTour*(1.15-.45*r)+r*(2.2+3.*uFort))*q;float s=b9(vec2(atan(z.x,z.y+1e-5)*1.6+r*5.,r*7.))*.6+b9(z*11.)*.4,m=clamp(uM+(s-.5)*.34*uM*(1.-uM)*4.,0.,1.);vec3 c=mix(uA,uB,m);c*=.86+.30*s;
     // Les yeux du bouillon : de petites perles dorées qui suivent le courant.
     vec2 g=z*8.5,k=floor(g),f=fract(g)-.5;float t=a9(k+3.),R=.16+.26*t,o=length(f-(vec2(a9(k+7.),a9(k+11.))-.5)*.34);float oeil=step(.52,t)*smoothstep(R,R-.05,o),bord=step(.52,t)*smoothstep(.055,.0,abs(o-R));c=mix(c,c*1.16+vec3(.05,.028,.0),oeil*.55*uM);c+=vec3(.26,.18,.07)*bord*.34*uM;
     float ec=smoothstep(.90,1.,r+.05*b9(vec2(atan(q.x,q.y+1e-5)*9.,uTime*.3)));c=mix(c,c*.62,smoothstep(.72,1.,r)*.55);c=mix(c,mix(c,vec3(1.,.94,.82),.42),ec*.5);
     // Ce que l'on sème reste à la surface, puis tourne avec elle.
     vec2 y=z*26.,i=floor(y),d=fract(y)-.5;float w=a9(i+17.);if(uSel.w>0.&&w<uSel.w*.42){float l=length(d-(vec2(a9(i+1.),a9(i+5.))-.5)*.5);c=mix(c,uSel.rgb,smoothstep(.30,.20,l));}
     vec3 L=normalize(vec3(.35,.82,-.42)),h=normalize(L+v);float sp=pow(max(dot(n,h),0.),90.)*.75+pow(max(dot(n,h),0.),14.)*.13,fr=pow(1.-max(dot(n,v),0.),4.);c=c*(.62+.46*max(dot(n,L),0.))*uJour+vec3(1.,.92,.78)*sp*uJour+vec3(.95,.72,.45)*fr*.22*uJour;gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
    }`}),o=new T.Mesh(G,m);o.userData.scenery=true;o.u=u;return o}
 // ---- De vraies mains (mains.js) : on leur dit ce qu'elles touchent, de quel côté et avec quel geste. Le poignet, le coude et le bras suivent, à la toute fin de l'image. ----
 const X9=V(),Y9=V(),Z9=V(),m8=new T.Matrix4(),m9=new T.Matrix4(),q8=new T.Quaternion(),q9=new T.Quaternion(),MA=typeof mains27==='object'?mains27:null
 let scene=null;if(typeof tenir==='function'&&!R.software){const t0=tenir;tenir=(p,d)=>{t0(p,d);if(p===a&&scene)scene.poings(p,d)}}
 // Son regard suit ce que font ses mains ; à la fin, il te regarde.
 if(typeof figure==='object'&&figure.cible){const avant=figure.cible;figure.cible=p=>p===a&&scene&&!repas9.k&&scene.regard()||avant(p)}
 // L'angle de l'œil s'ouvre ou se serre selon l'écran : ce que l'on fait tient toujours dans l'image.
 listeners.unshift(name=>{if(name!=='view'||!scene?.f||sheet)return;if(abs(camera.fov-scene.f)>.01){camera.fov=scene.f;camera.updateProjectionMatrix()}camera.updateMatrixWorld()})
 if(typeof mines==='object')Object.assign(mines.humeurs,{applique:{sh:.10,sf:.46,pb:.34,co:.05,bi:.75,la:-.16,av:.30,jo:.18},bee27:{sh:.55,pg:.18,pd:.18,pb:.12,m:.046,lh:.0135,lb:.004,la:-.34,av:.30,jo:.10},avale27:{sh:.40,pg:.62,pd:.62,pb:.40,la:-.36,av:.42,co:.10,jo:.50,m:.007,lh:.0045,lb:.0035},goute:{sh:.55,sf:-.1,sa:.55,pb:.2,la:-.22,av:.55,co:.15,m:.004},souffle13:{sh:.35,sf:-.2,av:1.05,m:.007,la:-.55,jo:.3},regal:{sh:.35,pg:.95,pd:.95,pb:.5,co:1,jo:1,la:.18},grimace:{sf:.5,sh:.2,sa:.6,pg:.5,pd:.9,pb:.7,la:.2,lh:.010,lb:.010,co:-.5,jo:.5}})
 // ==== Les plans de l'œil : ce qu'il faut voir (centre), demi-largeur et demi-hauteur, d'où (azimut, hauteur), à quelle distance au moins. ================================================================
 const plans={entree:{c:[-.02,1.02,-.30],l:.98,h:.74,az:.16,el:.27,D:2.7},coupe:{c:[.46,1.07,-.38],l:.44,h:.60,az:-.24,el:.44,D:2.05},petrit:{c:[.42,1.12,-.36],l:.44,h:.66,az:-.08,el:.42,D:2.05},remue:{c:[-.60,1.300,-.34],l:.58,h:.850,az:.10,el:.37,D:2.5},sale:{c:[-.30,1.13,-.40],l:.52,h:.64,az:.08,el:.46,D:2.05},saute:{c:[-.44,1.18,-.36],l:.48,h:.80,az:.20,el:.27,D:2.3},dore:{c:[-.26,.66,-1.08],l:.70,h:.86,az:.76,el:.17,D:2.35},dresse:{c:[-.02,1.10,-.42],l:.42,h:.64,az:.05,el:.50,D:2.05},offre:{c:[0,1.22,-.26],l:.52,h:.64,az:.12,el:.16,D:2.15},carte:{c:[-.40,1.20,-.26],l:.60,h:.68,az:.12,el:.16,D:2.15}}
 F13.plans=plans
 const stations={coupe:[.34,.34],petrit:[.55,.12],remue:[-.66,.13],sale:[-.66,.13],saute:[-.60,.13],dore:[.12,-1.30],dresse:[-.10,.13],offre:[0,.12],entree:[.0,.12]}
 // ==== La scène ==============================================================================================================================================================================================
 F13.scene=()=>scene // pour les essais
 F13.dresser=(J,{x:ox,z:oz,ry=0,r=roomNow,hote=null,c=0xa8323a}={})=>{
  if(!layered||R.software)return null
  // On ne cuisine pas en armure : le heaume et les gants attendent, il est en chemise, les mains nues. Tout revient quand il a fini.
  const tenue=a.nippes?{...a.nippes}:null,change=typeof nippes==='object'&&a.outfit==='armure';if(change)nippes.mettre(a,{});MA?.prendre(a)
  const g=group(town,ox,0,oz);g.rotation.y=ry;g.userData.scenery=true;const cy=cos(ry),sy=sin(ry),ville=(x,z)=>[ox+x*cy+z*sy,oz-x*sy+z*cy],v1=V(),v2=V(),v3=V(),bati=(P,fn,o)=>{const M=metier9();fn(M);return M.build(P,{cast:false,...o})}
  const s=scene={g,t:0,d:1/60,station:'entree',f:49,cam:null,saute13:true,main:[0,1].map(()=>({la:false,cle:'',u:1,T:.3,arc:0,P:V(),D:V(0,0,-1),vers:V(),libre:true,paume:false,geste:'souple',coude:null,plie:.75,O:V(),Q:new T.Quaternion(),O0:V(),Q0:new T.Quaternion(),y:V(0,.45,.9).normalize()})),corps:{},regarde:[0,H,Z],choc:0,fumets:[]},H9=hypot
  // ---- Le décor ------------------------------------------------------------------------------------------------------------------------------------
  bati(g,M=>F13.meuble(M,{c}),{cast:true});s.planche=group(g,PL[0],H,PL[1]);s.planche.rotation.y=.24;bati(s.planche,F13.planche,{cast:true})
  s.feu=group(g,AR.cx,AR.bas+.006,AR.z+.350);bati(s.feu,M=>F13.braises(M,44,.205,.50));flammes9(s.feu,0,.010,.02,.40,.8)
  s.marmite=group(g,PO[0],H,PO[1]);s.marmite.scale.setScalar(KM);bati(s.marmite,F13.marmite,{cast:true});s.soupe=liquide(R0-.012,mel(J.o.teinte,0xf3e6c4,.70),J.o.teinte);s.soupe.position.y=N0;s.marmite.add(s.soupe)
  s.flotte=null;s.cuil=group(g);bati(s.cuil,F13.cuillere,{cast:true});s.cuil.scale.setScalar(KO);s.cuil.position.set(PO[0]+.060,NP-.085,PO[1]+.050);s.cuil.quaternion.setFromUnitVectors(V(0,1,0),V(.46,.62,.12).normalize());s.cuilRange=[s.cuil.position.clone(),s.cuil.quaternion.clone()]
  s.lame=group(g);bati(s.lame,F13.couteau,{cast:true});s.lame.scale.setScalar(1.5);s.lame.position.set(PL[0]+.24,HB+.024,PL[1]+.03);s.lame.rotation.set(0,.30,PI/2);s.lameRange=[s.lame.position.clone(),s.lame.quaternion.clone()]
  // Les pots, au fond du plan, devant lui.
  const rangs={sel:-.185,poivre:-.045,miel:.105,herbes:.96,creme:.80};s.pots={};for(const k in J13){const z9=k==='herbes'||k==='creme'?Z+.262:Z+.236,q=group(g,rangs[k],H,z9);q.scale.setScalar(KO);bati(q,J13[k],{cast:true});s.pots[k]={g:q,x:rangs[k],z:z9,saut:0}}
  s.fumer=vapeur(g,PO[0],NP+.012,PO[1],RP*.80,.62,3);s.fumer2=vapeur(g,CE[0],H+.10,CE[1],.13,.46,8)
  // La lumière : une lampe à hauteur d'épaule, du côté de l'œil, et la braise du four.
  const [lx,lz]=ville(.35,-2.35),[bx,bz]=ville(AR.cx,AR.z-.14);s.lampes=r.lights;r.lights=[...(r.lights||[]).filter(l=>r.k==='logis'&&H9(r.x+l[0]-ox,r.z+l[2]-oz)>1.7), /* la lampe du foyer brûlait le menton de qui se tient devant */ [lx-r.x,2.20,lz-r.z,r.k==='logis'?5.2:9.8],[bx-r.x,.42,bz-r.z,.70,true]]
  // ---- Les mains : on dit ce qu'elles tiennent, où, et dans quel sens ; le bras suit. -----------------------------------------------------------------------
  // tient(main, le point touché, D : l'axe du manche vers le pouce, ou ce que regarde la paume ; geste : la pose des doigts ; doigts : vers où ils partent ; cle : un nouveau nom, un nouveau trajet.
  const tient=(i,x,y,z,D=null,{paume=false,doigts=null,geste=paume?'panse':'manche',coude=null,cle=geste,T:T9=.34,arc=.05,plie=.75,biais=0,roule=1.4}={})=>{const q=s.main[i];if(q.cle!==cle){if(q.la){q.O0.copy(q.O);q.Q0.copy(q.Q);q.u=0;q.T=T9;q.arc=arc}q.cle=cle}q.la=true;q.P.set(x,y,z);if(D)q.D.set(...D).normalize();q.paume=paume;q.libre=!doigts;if(doigts)q.vers.set(...doigts);q.geste=geste;q.coude=coude;q.plie=plie;q.biais=biais;q.roule=roule}
  // Au repos, une main se pose à plat sur le bord du plan.
  const flanc=(x,z,r,y,h,cle,o={})=>tient(0,x-(r+.004)*cos(h),y,z-(r+.004)*sin(h),[cos(h),.08,sin(h)],{paume:true,geste:'panse',doigts:[sin(h),-.16,-cos(h)],cle,coude:[-.80,-.60,.16],...o}),aPot=(arc=.13)=>flanc(PO[0],PO[1],RP,H+.108*KM,.42,'marmite',{T:.40,arc}) // la main gauche à plat contre le flanc de la marmite, un peu vers l'avant : l'avant-bras y arrive tout droit
  const repos=(i,x=s.ici+(i?.36:-.36),y=H+.002,z=Z+.205)=>tient(i,x,y,z,[0,-1,0],{paume:true,doigts:[i?-.22:.22,0,-1],geste:'pose',arc:.07})
  const pend=i=>tient(i,s.ici+(i?.53:-.53),.70+.006*sin(s.t*1.7+i),.10,[i?-1:1,-.05,.10],{paume:true,geste:'souple',doigts:[i?-.10:.10,-1,-.16],cle:'pend',coude:[i?.90:-.90,-.10,.42],arc:.02})
  // Sa bouche, et le sens de son visage, dans le repère du fournil : la droite, le haut, le dehors.
  const B9=V(),BD=V(),BH=V(),BN=V(),ou27=q=>{const m=a.fig?.masque,h=a.fig?.vif||a.face||a.head;h.updateWorldMatrix(true,false);{const y=(m?.my??-.14)-.42*(m?.e?.m||0);h.localToWorld(B9.set(0,y,(m?.S?.z?.(0,y)??-.249)-.008))}g.worldToLocal(B9);m8.copy(g.matrixWorld).invert().multiply(h.matrixWorld);BD.set(1,0,0).transformDirection(m8);BH.set(0,1,0).transformDirection(m8);BN.set(0,0,-1).transformDirection(m8);return B9}
  s.rhabiller=()=>{if(change)nippes.mettre(a,tenue)}
  // L'avant-bras passe au-dessus du plan, jamais à travers son bord.
  const plan27=(E,W)=>{let m=0;for(const u of [0,.3,.6]){const x=mix(E.x,W.x,u),y=mix(E.y,W.y,u),z=mix(E.z,W.z,u);if(x>-1.02&&x<1.17&&z>Z-.36&&z<Z+.35)m=max(m,H+.064-y)}return m}
  s.poings=(p,d)=>{const L=p.mains27;if(!L)return;p.body.updateWorldMatrix(true,false);g.updateWorldMatrix(true,false);m9.copy(p.body.matrixWorld).invert().multiply(g.matrixWorld);m8.copy(m9).invert();q9.setFromRotationMatrix(m9)
   for(let i=0;i<2;i++){const q=s.main[i],m=p.hands[i],f=m.f;if(!q.la||m.perdu)continue;const A9=X9.copy(m.shoulder.position).applyMatrix4(m8),k9=q.coude,po=Y9.set(k9?k9[0]:f*.90,k9?k9[1]:-.34,k9?k9[2]:.20).transformDirection(m8)
    MA.chercher(A9,po,f,q,m9,plan27)
    if(q.u<1){if(!q.u)q.T=max(q.T,v1.subVectors(q.O,q.O0).length()/2.5);q.u=min(1,q.u+d/q.T);const e=ease(q.u);q.O.lerpVectors(q.O0,v1.copy(q.O),e);q.O.y+=q.arc*sin(PI*e);q8.copy(q.Q);q.Q.copy(q.Q0).slerp(q8,e);if(q.u<1)MA.delier(A9,po,f,q,m9,plan27,min(1,4*q.u,3*(1-q.u)))}
    {let h=0;const O=v2.copy(q.O);for(const [x,y,z,r9] of MA.points){if(y<-.12&&L[i].m.ferme)continue;v1.set(x*f,y,z).applyQuaternion(q.Q).add(O);if(v1.x>-.98&&v1.x<1.13&&v1.z>Z-.35&&v1.z<Z+.33)h=max(h,H+r9*.62-v1.y)}q.haut=lisse(q.haut||0,h>.30?0:h,h>(q.haut||0)?40:12);if(q.haut>.001)q.O.y+=q.haut}
    MA.poser(p,i,v1.copy(q.O).applyMatrix4(m9),q8.copy(q9).multiply(q.Q),q.pole?Y9.copy(q.pole).transformDirection(m9).toArray():q.coude,d);MA.plier(L[i].m,q.u<.52?'ouvre':q.mele||q.geste,1-exp(-d*(q.u<.52?13:19)))}}
  const pose=(A,B)=>{const L=a.mains27;if(L?.[0].V)A.copy(L[0].V);if(L?.[1].V)B.copy(L[1].V)},monde=(x,y,z,o=g)=>o.localToWorld(v1.set(x,y,z)),grain=(x,y,z,c,o={})=>{monde(x,y,z);repas9.miettes.nait({x:v1.x,y:v1.y,z:v1.z,vx:(rand()-.5)*.9,vy:.5+rand()*.6,vz:(rand()-.5)*.9,g:7.5,sol:H+.004,t:.0065+.004*rand(),plat:1,tourne:9,vie:.7,ton:c,...o})},bouffee=(x,y,z,n,o={})=>{for(let i=0;i<n;i++){monde(x+(rand()-.5)*.20,y,z+(rand()-.5)*.16);repas9.volutes.nait({x:v1.x,y:v1.y,z:v1.z,vx:(rand()-.5)*.16,vy:.30+.25*rand(),vz:(rand()-.5)*.16,t:.030,croit:1.2,vie:1,...o})}},jeter=q=>{if(!q)return;q.removeFromParent();q.traverse(m=>m.geometry?.dispose())}
  // Le doigt posé sur l'image, rendu à la hauteur h du plan, dans le repère du fournil.
  const rai=new T.Raycaster(),ecran=new T.Vector2();s.sol=(X,Y,h=HB)=>{ecran.set(X/innerWidth*2-1,1-Y/innerHeight*2);camera.updateMatrixWorld();rai.setFromCamera(ecran,camera);const o=rai.ray.origin,w=rai.ray.direction;if(w.y>-.02)return null;const k=(h-o.y)/w.y;v1.copy(o).addScaledVector(w,k);g.worldToLocal(v1);return [v1.x,v1.z]}
  s.ecran=(x,y,z)=>{monde(x,y,z).project(camera);return [(v1.x+1)/2*innerWidth,(1-v1.y)/2*innerHeight]}
  s.aller=k=>{s.station=k;s.t0=s.t;for(const n in s.pots){const q=s.pots[n],p=q.g.position;q.but=null;if(k!=='sale'&&hypot(p.x-q.x,p.z-q.z)>.01){q.but=[q.x,q.z];q.t0=.12;q.de=[p.x,p.z];q.ya=q.yb??H;q.yb=H;q.va=0}}}
  const range=(o,R9)=>{o.visible=true;o.position.copy(R9[0]);o.quaternion.copy(R9[1])},outils=()=>{if(!s.prend?.lame)range(s.lame,s.lameRange);if(!s.prend?.cuil){range(s.cuil,s.cuilRange);s.cuil.visible=s.marmite.visible}}
  const BI=.40,biais27=(x,z)=>[cos(BI)*x-sin(BI)*z,sin(BI)*x+cos(BI)*z],droit27=(x,z)=>[PL[0]+cos(BI)*x+sin(BI)*z,PL[1]-sin(BI)*x+cos(BI)*z] // le biais de ce que l'on coupe : du plan au légume, et retour
  // ==== Couper =========================================================================================================================================================================================
  s.legume=c=>{s.aller('coupe');s.prend={lame:1};outils();jeter(s.lit);const q=L13[c.k],bas=ventre(q);s.c=c;s.lg=q;s.bas=bas;s.lit=group(g,PL[0],HB+bas,PL[1]);s.lit.rotation.y=BI;s.tr=[];for(let i=0;i<c.B.length-1;i++)couperEn(c.B[i],c.B[i+1])
   s.marques=group(s.lit);c.guides.forEach((o,i)=>{const n=26,P=[];for(let k=0;k<=n;k++){const h=mix(-1.95,1.95,k/n),R9=rayon(q,o.u,h)+.0022;P.push([0,R9*cos(h),R9*sin(h)])}const m=group(s.marques,(.5-o.u)*q.L,axeDe(q,o.u,bas),0);bati(m,M=>M.strand(P,()=>.0021,0xfffdf2,g9.lueur,4,{glow:-.72}));o.m=m})
   s.lit.position.y+=.26;s.chute=.26;s.lit.scale.setScalar(.8)}
  const couperEn=(u0,u1)=>{const q=s.lg,x0=(.5-(u0+u1)/2)*q.L,o=group(s.lit,x0,-s.bas,0),m=bati(o,M=>morceau(M,q,u0,u1,x0),{cast:true});m.position.y=s.bas;let r9=0;for(let i=0;i<=8;i++){const u=mix(u0,u1,i/8);r9=max(r9,rayon(q,u,PI)-axeDe(q,u,s.bas))}const e={g:o,u0,u1,x0,x:0,bx:0,a:0,ba:0,s:0,y:0,by:Math.min(0,r9-s.bas)};s.tr.push(e);s.tr.sort((i,j)=>i.u0-j.u0);return e}
  s.surLegume=(X,Y)=>{if(!s.lit)return null;const p=s.sol(X,Y,HB+s.bas*1.1);if(!p||abs(p[1]-PL[1])>.42)return null;const [x]=biais27(p[0]-PL[0],p[1]-PL[1]);return .5-x/s.lg.L}
  s.tranche=(u,e)=>{const i=s.tr.findIndex(o=>u>o.u0+.012&&u<o.u1-.012);if(i<0)return;const o=s.tr[i],ax=o.x,aa=o.a;s.tr.splice(i,1);jeter(o.g);const p=couperEn(o.u0,u),q=couperEn(u,o.u1);p.x=q.x=ax;p.a=q.a=aa;p.y=q.y=o.y;p.s=q.s=1;ranger();s.choc=1;for(let k=0;k<5;k++)grain(PL[0]+(.5-u)*s.lg.L*cos(BI),HB+.05,PL[1]-(.5-u)*s.lg.L*sin(BI),'#'+tmpColor.setHex(k%2?s.lg.peau(u,k):s.lg.face(.7,k,u)).getHexString(),{sol:HB+.004})}
  // Les tranches s'écartent, et les plus fines se couchent l'une sur l'autre comme des dominos, du côté de l'entame.
  const ranger=()=>{const n=s.tr.length,L=s.lg.L,lot=s.lg.lot;let cum=0;const libre=s.tr.map(o=>o.u1-o.u0<(lot?.13:.34));s.tr.forEach((o,i)=>{const fin=libre[i]&&s.tr.slice(0,i).every((_,k)=>libre[k]);o.bx=lot?(o.u0*lot%1<.02?.010:-.010)*(o.u1-o.u0<.19?1:0):-((n-1)/2-i)*-.0+((n-1)/2-i)*.007+(fin?.012*(n-i)/n:0);o.ba=lot?(o.u1-o.u0<.19?(o.u0*lot%1<.02?-.45:.45):0):fin?-(.36+.10*bruit(i,n)):0;cum+=o.bx})}
  // Tout ce qui est coupé saute dans la marmite, ou dans la jatte.
  s.verse=vers=>{s.vol={t:0,vers,L:s.tr.map((o,i)=>{o.g.getWorldPosition(v1);g.worldToLocal(v1);const p=v1.clone();o.g.updateMatrix();const m=o.g;g.attach(m);const h=i*2.4,R9=(vers==='marmite'?.17:.105)*sqrt((i+.5)/s.tr.length);return {m,p,t0:i*.045,d:[(vers==='marmite'?PO[0]:CE[0]+.02)+R9*sin(h),vers==='marmite'?NP:H+.080+.016*(i%3),(vers==='marmite'?PO[1]:CE[1]+.02)+R9*cos(h)],q:m.quaternion.clone(),h}})};s.tr=[];s.marques?.removeFromParent();if(vers==='jatte')s.poserJatte()}
  s.poserJatte=()=>{if(s.jat)return;s.jat=group(g,CE[0]+.02,H,CE[1]+.02);bati(s.jat,F13.jatte,{cast:true});s.jat.scale.setScalar(.01);s.jat.but=KE}
  const flotter=()=>{if(s.flotte)return;const L=J.o.brins,P=[],M=metier9(),r=dice(31);let n=0;s.fl=[];for(let i=0;i<19;i++){const de=M.n,c=L[i%L.length],z=r(.017,.026);if(i%3===2)M.box(0,0,0,z*1.35,z*.85,z*1.25,c,g9.email,{soft:.5});else if(i%3)for(const [p,k] of [[1,c],[.45,mel(c,0xffe9a8,.6)]])M.lathe(0,p<1?.0062:0,0,p<1?[[z*p,0],[0,.0008]]:[[z*.9,-.0055],[z*1.06,0],[z*.9,.0058],[0,.006]],k,g9.email,12);else M.nappe((u,v)=>[(u-.5)*z*2.6,.003+.005*sin(u*7),(v-.5)*z*.62],7,2,mel(c,0xf4f8d8,.4),g9.email,{double:true});const h=i*2.4;s.fl.push({de,a:M.n,r:.028+.158*sqrt((i+.6)/19),h,s:r(tau),k:r(.6,1.2),b:r(tau)})}s.flotte=M.build(s.marmite,{cast:false});s.flotte.frustumCulled=false;const G=s.flotte.geometry;s.P0=G.attributes.position.array.slice();s.N0=G.attributes.normal.array.slice();s.flotte.visible=false}
  const plouf=(n,v=1.4,c=null,X=PO[0],Zz=PO[1],h0=NP)=>{const c9=c||'#'+tmpColor.copy(s.soupe.u.uA.value).lerp(s.soupe.u.uB.value,s.soupe.u.uM.value).getHexString();for(let i=0;i<n;i++){const h=rand()*tau;grain(X+.14*sin(h),h0+.02,Zz+.14*cos(h),c9,{vx:sin(h)*.5*v*rand(),vy:v*(.6+.7*rand()),vz:cos(h)*.5*v*rand(),g:8.5,sol:h0-.01,t:.010,tourne:4,vie:.8})}}
  // ==== Remuer ============================================================================================================================================================================================
  s.remuer=()=>{s.aller('remue');s.prend={cuil:1};outils();jeter(s.lit);s.lit=null;flotter();s.flotte.visible=true}
  s.dansMarmite=(X,Y)=>{const p=s.sol(X,Y,NP);return p&&[(p[0]-PO[0])/KM,(p[1]-PO[1])/KM]}
  s.eclabousse=()=>{plouf(10,1.9);s.choc=.6};s.note=k=>{s.soupe.u.uM.but=k;if(rand()<.6)plouf(2,.8)}
  // ==== Saler ===============================================================================================================================================================================================
  // Trois pots s'avancent en sautillant ; on en touche un, sa main y puise, et l'on frotte pour semer.
  s.goutter=(L,dans)=>{s.aller('sale');s.prend={cuil:1};outils();s.dans=dans;if(dans==='marmite'){flotter();s.flotte.visible=true}else if(dans==='jatte')s.poserJatte();else if(dans==='plat'){poserPlat(CE[0]+.01,H,CE[1]+.02,.95);s.cuire(0)}const D9=s.ou={...lieux27[dans]};D9.moi=D9.gout
   s.depuis=dans==='marmite'?[s.cuil.position.clone(),s.cuil.quaternion.clone()]:null;if(!s.depuis){const [X,Zz,h]=cible(),q=new T.Quaternion().setFromUnitVectors(V(0,1,0),V(.46,1,.10).normalize());s.depuis=[V(X+.03,h-.02,Zz+.02),q]}
   s.sel={L,t:0,k:null,n:0};L.forEach((k,i)=>{const q=s.pots[k];q.but=[D9.x0+.145*i,D9.z];q.t0=.25+i*.13;q.de=[q.g.position.x,q.g.position.z];q.ya=q.yb??H;q.yb=D9.y;q.va=0})
   if(!s.gorgee){s.gorgee=bati(s.cuil,M=>M.ball(.0050,0,0,.0078,.0400,.0275,J.o.teinte,g9.email,18));s.gorgee.visible=false}}
  // D'où il goûte, d'où il puise et d'où il sème ; la main qui puise (la plus proche des pots), où les pots s'avancent, et ce que fait l'autre main.
  const lieux27={marmite:{gout:-.66,prend:-.44,seme:-.74,cam:-.46,main:1,x0:-.195,z:Z-.05,y:H,calme:'pot'},poele:{gout:-.50,prend:-.22,seme:-.72,cam:-.34,main:1,x0:-.04,z:Z+.01,y:H,calme:'pend'},pate:{gout:.50,prend:.34,seme:.68,cam:.32,main:0,x0:-.21,z:Z+.02,y:H,calme:'pend'},jatte:{gout:.02,prend:.24,seme:-.16,cam:.16,main:1,x0:.36,z:Z-.02,y:HB,calme:'jatte'},plat:{gout:.02,prend:.24,seme:-.16,cam:.16,main:1,x0:.36,z:Z-.02,y:HB,calme:'pend'}}
  s.surPot=(X,Y)=>{let best=null,e=1;for(const k of s.sel?.L||[]){const q=s.pots[k].g.position,p=s.ecran(q.x,q.y+.05,q.z),o=s.ecran(q.x+.07,q.y+.05,q.z),l=H9(p[0]-X,p[1]-Y)/max(34,H9(o[0]-p[0],o[1]-p[1])*1.25);if(l<e){e=l;best=k}}return best}
  const saveurs={sel:0xffffff,poivre:0x2a2220,miel:0xf2a82a,herbes:0x4f8a3a,creme:0xfff6e2};s.choisir=k=>{s.sel.k=k;s.sel.tk=s.t;for(const o of s.sel.L)if(o!==k){const q=s.pots[o];q.va=0;q.t0=s.t-s.t0+.10;q.de=[q.g.position.x,q.g.position.z];q.but=[q.x,q.z];q.ya=q.yb??H;q.yb=H}s.pots[k].saut=1}
  s.semer=(n,x,v)=>{const q=s.sel;q.n=n;q.x=x;q.v=v;const c=saveurs[q.k];if(v>.05){const gros=q.k==='miel'||q.k==='creme';for(let i=0;i<(gros?1:3);i++)if(rand()<.75){const [X,Zz,h]=cible();grain(X+x*.06+(rand()-.5)*.05,h+.20,Zz+(rand()-.5)*.05,c,{vx:(rand()-.5)*.14,vy:-.1,vz:(rand()-.5)*.14,g:5,sol:h+.002,t:gros?.011:.0056,tourne:3,vie:.6})}}const u=(s.dans==='marmite'?s.soupe:s.jus13)?.u;if(u){tmpColor.setHex(c);u.uSel.value.set(tmpColor.r,tmpColor.g,tmpColor.b,n*.8)}}
  const cible=()=>({marmite:[PO[0],PO[1],NP],poele:[PO[0]+.02,PO[1],H+.105],pate:[PL[0],PL[1],HB+.095],jatte:[CE[0]+.02,CE[1]+.02,H+.075],plat:[CE[0]+.02,CE[1]+.02,H+.085]})[s.dans]||[PO[0],PO[1],NP]
  s.reaction=(k,bon)=>{s.sel.fin=s.t;s.sel.bon=bon;s.depuis=s.ou.calme==='pot'?[s.cuilRange[0].clone(),s.cuilRange[1].clone()]:s.depuis;if(!bon&&k==='poivre'){s.eternue=s.t;bouffee(-.30,1.45,-.34,5,{t:.02})}}
  // ==== Pétrir ================================================================================================================================================================================================
  // La pâte : une maille souple. Le doigt l'enfonce, elle s'étale autour, puis revient, un peu plus lisse à chaque fois.
  s.petrir=p=>{s.aller('petrit');s.prend={};outils();jeter(s.lit);s.lit=null;s.pt=p;const M=metier9(),nu=34,nv=20;s.lame.visible=false;M.nappe((u,v)=>{const h=u*tau,k=v*PI/2*1.0;return [sin(h)*cos(k),sin(k),cos(h)*cos(k)]},nu,nv,p.ton,g9.mat,{tour:true,pole2:[0,1,0],sens:1,double:false});s.pate=group(g,PL[0],HB,PL[1]-.01);s.pate.scale.setScalar(KD);s.pate.m=M.build(s.pate,{cast:true});s.pate.m.frustumCulled=false;s.pate.nu=nu;s.pate.nv=nv;s.pate.P0=s.pate.m.geometry.attributes.position.array.slice();s.pate.K0=s.pate.m.geometry.attributes.color.array.slice();s.chute=.22;bati(s.pate,M=>{const r=dice(12);for(let i=0;i<70;i++){const h=i*2.4,q=.23*sqrt((i+.5)/70);M.box(q*sin(h)*1.05,.0008,q*cos(h)*.66,r(.004,.014),.0010,r(.004,.014),0xfffcf2,g9.mat,{ry:r(3),skip:'u'})}});modeler(true)}
  s.surPate=(X,Y)=>{const p=s.sol(X,Y,HB+.045*KD);return p&&[(p[0]-PL[0])/KD,(p[1]-PL[1]+.01)/KD]}
  const modeler=premier=>{const p=s.pt,o=s.pate,G=o.m.geometry,A=G.attributes.position,N=G.attributes.normal,P=A.array,P0=o.P0,w=o.nu+1,R9=.142*p.gros,Hh=.092*p.gros,e=p.e,ex=1+.20*e+.05*p.w,hy=1-.34*e-.07*p.w
   for(let i=0;i<P.length;i+=3){const x=P0[i],y=P0[i+1],z=P0[i+2];let X=x*R9*ex,Y=pow(y,.86)*Hh*hy,Zz=z*R9*ex*(1-.10*e);let b=0;for(const l of p.L){if(l.v<.02)continue;const d=hypot(x-sin(l.h+p.a)*l.r,z-cos(l.h+p.a)*l.r);b+=l.v*exp(-d*d/.050)}Y+=b*.021*(y>.02?1:0);X+=x*b*.010;Zz+=z*b*.010
    // L'empreinte des deux paumes, le bourrelet autour, et la pâte que l'on pousse devant soi.
    for(const c of [-1,1]){const dx=X-(p.x+c*.043),dz=Zz-p.z,q=(dx*dx+dz*dz*1.4)/.0042,k=e*exp(-q);Y=Y*(1-.62*k)+e*.016*exp(-3*(sqrt(q)-1.7)**2)*(y>.08?1:0)}X+=p.tx*y*y;Zz+=p.tz*y*y;P[i]=X;P[i+1]=max(0,Y);P[i+2]=Zz}
   for(let j=0;j<=o.nv;j++)for(let i=0;i<=o.nu;i++){const k=(j*w+i)*3,i0=(j*w+(i?i-1:o.nu-1))*3,i1=(j*w+(i<o.nu?i+1:1))*3,j0=(max(0,j-1)*w+i)*3,j1=(min(o.nv,j+1)*w+i)*3,ux=P[i1]-P[i0],uy=P[i1+1]-P[i0+1],uz=P[i1+2]-P[i0+2],vx=P[j1]-P[j0],vy=P[j1+1]-P[j0+1],vz=P[j1+2]-P[j0+2];let nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx;const l=hypot(nx,ny,nz);if(l<1e-9||j===o.nv){nx=0;ny=1;nz=0}else{nx/=l;ny/=l;nz/=l}N.array[k]=nx;N.array[k+1]=ny;N.array[k+2]=nz}
   A.needsUpdate=N.needsUpdate=true}
  s.farine=(n=5)=>{for(let i=0;i<n;i++){monde(PL[0]+(rand()-.5)*.26,HB+.02,PL[1]+(rand()-.5)*.18);repas9.volutes.nait({x:v1.x,y:v1.y,z:v1.z,vx:(rand()-.5)*.5,vy:.16+.2*rand(),vz:(rand()-.5)*.5,t:.026,croit:1.4,vie:.75})}}
  s.paton=()=>{s.pate.part=s.t}
  // ==== Faire sauter ==============================================================================================================================================================================================
  s.poeler=genre=>{s.aller('saute');s.prend={};outils();jeter(s.lit);s.lit=null;s.marmite.visible=false;s.cuil.visible=false;if(s.fumer)s.fumer.visible=false;s.poe=group(g,PO[0],H+.05,PO[1]);s.poe.scale.setScalar(KS);s.poe.rotation.order='YXZ';bati(s.poe,F13.poele,{cast:true});s.feu2=group(g,PO[0],H-.002,PO[1]);bati(s.feu2,M=>{M.disc(0,.0045,0,RP+.008,0x1c1210,g9.mat,34);F13.braises(M,34,.235)});s.flam2=[];for(let i=0;i<9;i++){const h=i*tau/9+.2,q=.268+.008*sin(i*5);s.flam2.push(flammes9(s.feu2,q*sin(h),.002,q*cos(h),mix(.115,.175,.5+.5*cos(h))+.020*bruit(i,3),1.9+i*.77,0))}s.genre=genre // les flammes montent autour, jamais à travers
   if(genre==='galette'){s.saut=group(g);s.saut.scale.setScalar(KS);s.saut.m=galette(s.saut,J.o.teinte,J.k==='omelette'?.45:1);s.saut.cuit=[0,0];s.tourne=0}
   else{s.saut=group(g);s.vifs=[];const n=genre==='graines'?30:4;for(let i=0;i<n;i++){const o=group(s.saut),h=i*2.4+.4,q=(genre==='graines'?.112:.078)*sqrt((i+.5)/n);bati(o,M=>genre==='graines'?(M.ball(0,0,0,.0078,.0048,.0145,0x3a3028,g9.email,9),M.box(0,.0044,0,.0020,.0016,.020,0xf0e6cc,g9.mat)):M.at(0,0,0,0,()=>morceau(M,{...L13.miche,L:.022,r:()=>.050,sec:k=>1/max(abs(cos(k))**.7,abs(sin(k))**.7,.72)},0,1,0),{rz:PI/2}),{cast:genre!=='graines'});o.scale.setScalar(KS);s.vifs.push({g:o,x:q*sin(h)*KS,z:q*cos(h)*KS,h:rand()*6,k:.8+.45*rand(),w:(rand()-.5)*14,v:(rand()-.5)*10})}}}
  s.retombe=force=>{const p=s.poe.position;s.tourne=(s.tourne||0)+(force>.88?3:force>.28?1:0);bouffee(p.x,p.y+.03,p.z,5,{t:.026,vie:.8});s.choc=.7;for(let i=0;i<4;i++)grain(p.x+(rand()-.5)*.2,p.y+.03,p.z+(rand()-.5)*.2,0xffd98a,{vy:.7+rand()*.5,sol:H})}
  // ==== Dorer =======================================================================================================================================================================================================
  s.enfourner=()=>{s.aller('dore');s.prend={};outils();jeter(s.lit);s.lit=null;if(s.jat)s.jat.but=0;jeter(s.pate);s.pate=null;poserPlat(AR.cx,AR.bas+.010,AR.z-.16,.93);s.four={t:0,k:0};s.plat.tole=bati(s.plat,F13.plateau);s.saute13=true}
  const poserPlat=(x,y,z,k=1)=>{if(!s.plat){s.plat=group(g,x,y,z);const M=metier9();J.o.table(M);s.plat.m=M.build(s.plat,{cast:true});s.plat.K0=s.plat.m.geometry.attributes.color.array.slice();s.plat.m.position.y=.012}s.plat.visible=true;s.plat.position.set(x,y,z);s.plat.scale.setScalar(k*KP)}
  // Cru, un plat est pâle ; il blondit, puis il brunit. La vaisselle, elle, garde sa couleur : ce qui est bleu, blanc ou vert ne dore pas.
  s.cuire=n=>{if(!s.plat)return;const G=s.plat.m.geometry.attributes.color,K=s.plat.K0,A=G.array,cru=clamp(1-n/.74),br=clamp((n-.80)/.34);for(let i=0;i<K.length;i+=3){const R9=K[i],V9=K[i+1],B9=K[i+2],chaud=clamp((R9-B9)*3.2);A[i]=mix(mix(R9,.90,cru*chaud*.72),R9*.20,br*chaud);A[i+1]=mix(mix(V9,.76,cru*chaud*.72),V9*.12,br*chaud);A[i+2]=mix(mix(B9,.52,cru*chaud*.72),B9*.10,br*chaud)}G.needsUpdate=true}
  s.defourner=()=>{s.four.sort=s.t;for(let i=0;i<8;i++)bouffee(AR.cx+(rand()-.5)*.3,AR.bas+.20,AR.z-.16,1,{vy:.5+.3*rand(),t:.045})}
  // ==== Dresser =======================================================================================================================================================================================================
  s.garnir=()=>{s.aller('dresse');s.prend={};outils();jeter(s.lit);s.lit=null;if(s.jat)s.jat.but=0;if(s.saut)s.saut.visible=false;jeter(s.pate);s.pate=null;const con=s.con=J.o.bol?C13.ecuelle:J.o.verse?C13[J.o.verse]:null;s.bol=!!con
   if(con){s.ecuelle=group(g,CE[0],H,CE[1]);s.ecuelle.scale.setScalar(con.e);bati(s.ecuelle,con.faire,{cast:true});s.jus=liquide(.05,J.o.teinte,J.o.teinte);s.jus.u.uM.value=1;s.ecuelle.add(s.jus);s.jus.visible=false;s.trait=bati(s.ecuelle,M=>{const y=con.y1,q=con.R(y);M.lathe(0,y,0,[[q-.0004,-.0014],[q-.0026,0],[q-.0004,.0014]],0xffcf5a,g9.lueur,40,{glow:-1.1})});s.louche=group(g);s.louche.scale.setScalar(KC);bati(s.louche,F13.louche,{cast:true});s.plein=liquide(.056,J.o.teinte,J.o.teinte);s.plein.u.uM.value=1;s.plein.position.y=-.006;s.louche.add(s.plein);s.filet=bati(g,M=>M.cyl(0,0,0,.015,.021,1,J.o.teinte,g9.email,10,{open:true}));s.filet.visible=false;s.niveau=0;s.pente=0}
   else{const p=v3.set(CE[0],1.05,CE[1]+.20).clone(); // il l'apporte contre lui, sur ses deux mains, et le pose
    poserPlat(p.x,p.y,p.z,1);if(s.plat.tole)s.plat.tole.visible=false;s.arrive={de:p,t:s.t};s.cuire(.74)}
   s.touches=group(g,CE[0],0,CE[1]);s.tl=[];if(s.four){s.saute13=true;s.four=null}}
  s.verser=(n,go)=>{s.niveau=n;s.va13=go}
  // La hauteur de ce qui est dessous : la soupe, ou le plat lui-même, mesuré du dessus.
  s.dessus=(x,z)=>{if(s.bol)return H+mix(s.con.y0,s.con.y1,min(1.06,s.niveau))*s.con.e+.002;rai.set(monde(CE[0]+x,H+.6,CE[1]+z).clone(),v2.set(0,-1,0));const o=rai.intersectObject(s.plat.m,false)[0];return o?g.worldToLocal(v1.copy(o.point)).y+.001:H+.02}
  s.surAssiette=(X,Y)=>{const p=s.sol(X,Y,H+(s.bol?s.con.y1*s.con.e:.075*KP));return p&&[p[0]-CE[0],p[1]-CE[1]]};s.bord=()=>s.bol?s.con.R(mix(s.con.y0,s.con.y1,min(1.06,s.niveau)))*s.con.e-.022:.128*KP
  s.enMain=k=>{jeter(s.brin);s.brin=k?group(g):null;if(!k)return;s.brin.k=k;s.brin.scale.setScalar(k==='fanion'?KT*.92:KT);bati(s.brin,k==='fanion'?F13.fanion:T13[k].faire,{cast:true});s.vise=[.02,-.02]}
  s.viser=(x,z)=>{s.vise=[x,z]}
  s.lacher=(x,z)=>{const o=s.brin;if(!o)return;s.brin=null;s.tl.push({g:o,x,z,t:0,y0:o.position.y,k:o.k,h:rand()*6,b:s.dessus(x,z)});o.k==='sucre'&&bouffee(CE[0]+x,H+.13,CE[1]+z,3,{vy:-.05,t:.018})}
  // ==== Présenter ====================================================================================================================================================================================================
  s.presenter=()=>{s.aller('offre');s.prend={};s.planche.visible=true;for(const o of [s.louche,s.filet,s.brin])if(o)o.visible=false;if(s.trait)s.trait.visible=false;s.fier=group(g,CE[0],H,CE[1]);for(const o of [s.ecuelle,s.plat])if(o&&o.visible)s.fier.attach(o);s.fier.attach(s.touches)}
  s.gouterFinal=()=>{s.mange=s.t}
  // ==== Une image : l'objet mène, la main suit, l'œil glisse d'une place à l'autre ==============================================================================================================================================
  const pulse13=(u,a9,l)=>ease(clamp((u-a9)/l))*(1-ease(clamp((u-a9-l*1.6)/l))),lisse=(o,but,k)=>o+(but-o)*(1-exp(-k*s.d)),V3=(q,x,y,z)=>q.position.set(x,y,z),dresse=(o,x,y,z,X,Y,Zz)=>{o.position.set(x,y,z);v1.set(X-x,Y-y,Zz-z).normalize();o.quaternion.setFromUnitVectors(v2.set(0,1,0),v1)}
  s.regard=()=>{const q=s.regarde;if(!q)return null;const w=g.localToWorld(X9.set(...q));return [w.x,w.y,w.z]}
  s.pas=d=>{s.d=d;s.t+=d;g.updateWorldMatrix(true,false);const st=s.station,te=s.t-(s.t0||0),[px,pz]=st==='sale'&&s.ou?[s.ou.moi,.13]:st==='dore'&&s.four?.moi?s.four.moi:st==='petrit'&&s.pt?[stations.petrit[0]+clamp(s.pt.x*KD*.7,-.13,.13),.12]:st==='coupe'&&s.c?[stations.coupe[0]-.55*(s.c.u-.5),stations.coupe[1]]:stations[st]||stations.entree,[X,Zz]=ville(px,pz),w=toWorld(X,Zz),dx=w.x-a.x,dz=w.z-a.z,L=hypot(dx,dz),v=min(L,d*(1.1+L*3.4)),net=s.saute13;if(net){s.saute13=false;s.cam=null;a.x=w.x;a.z=w.z;for(const l of a.legs||[]){l.px=null;l.swing=null}a.cape?.reset?.();for(const q of s.main){q.la=false;q.cle=''}}else if(L>.002){a.x+=dx/L*v;a.z+=dz/L*v;v1.set(dx/L*v,0,dz/L*v).applyAxisAngle(HAUT,-(gateAngle+ry));for(const q of s.main)if(q.u<1){q.O0.x+=v1.x;q.O0.z+=v1.z}}a.prevX=a.x;a.prevZ=a.z;a.v=0;here=toTown(a.x,a.z);a.floor=ground(here.x,here.z)
   const biais={coupe:-.36,petrit:.04,remue:-.13,sale:-.10,dresse:0,dore:1.62,offre:-.06}[st]||0;a.h+=angleDiff(gateAngle+ry+biais,a.h)*(net?1:min(1,d*7));a.body.updateWorldMatrix(true,false);s.choc=max(0,s.choc-d*5);s.ici=px;let mine='sourire';s.regarde=null
   const corps={rx:-.12,ry:0,tx:-.10,ty:0,rz:0,py:0,px:0,pz:0,bas:0,tz:0};if(s.chute>0){s.chute=max(0,s.chute-d*1.5);const o=s.lit||s.pate;if(o){const k=s.chute/.26;o.position.y=HB+(s.lit?s.bas:0)+s.chute*s.chute*4;o.scale.setScalar(1-.2*k);if(!s.chute){s.choc=.5;foley(300,140,.05,.12);if(s.pate)s.farine(7)}}}
   for(const k in s.pots){const q=s.pots[k];if(q.but){const u=clamp((te-q.t0)/.42);if(u>0){q.g.position.set(mix(q.de[0],q.but[0],ease(u)),mix(q.ya??H,q.yb??H,ease(u))+.10*sin(PI*u),mix(q.de[1],q.but[1],ease(u)));q.g.rotation.z=.16*sin(u*PI*2);if(u>=1&&q.va<1){q.va=1;tone(330+90*rand(),260,.03,'triangle',.03);q.but=null;q.g.rotation.z=0}}}q.saut=max(0,q.saut-d*2.2);if(q.saut>0)q.g.position.y=(q.yb??H)+.05*sin(PI*(1-q.saut))}
   if(s.jat){const o=s.jat,k=lisse(o.scale.x,o.but||.001,9);o.scale.setScalar(max(.001,k));o.visible=k>.02}
   // ---- Couper
   if(st==='coupe'&&s.c&&s.lit){const c=s.c,q=s.lg,lx=(.5-c.u)*q.L,k=c.p>0?(c.p<.20?-.35*ease(c.p/.20):c.p<.44?mix(-.35,1,pow((c.p-.20)/.24,1.45)):c.p<.62?1:1-ease((c.p-.62)/.38)):0,bas9=max(0,k),haut=dessusDe(q,clamp(c.u),s.bas)+.020,y=HB+mix(haut,.002,bas9)+(k<0?-k*.05:0)+.005*sin(s.t*7)*(k?0:1),lz=.030-.050*bas9+(k<0?-k*.03:0),[x,z9]=droit27(lx,lz);s.lame.visible=true;s.lame.position.set(x,y,z9);s.lame.rotation.set((.04+clamp((haut-.15)*1.6,0,.34))*(1-bas9),BI,0,'YXZ');s.lame.updateMatrix();if(!s.vol){(s.lameP??=new T.Vector3()).copy(s.lame.position);(s.lameQ??=new T.Quaternion()).copy(s.lame.quaternion)}v3.set(0,.044,.142).applyMatrix4(s.lame.matrix);v2.set(0,.02,-1).applyQuaternion(s.lame.quaternion);tient(1,v3.x,v3.y,v3.z,[v2.x,v2.y,v2.z],{cle:'lame',geste:'couteau',doigts:[-cos(BI),0,sin(BI)],biais:.56,roule:.70,coude:[.55,-.70,.35]}) // le manche en travers de la paume, la lame du côté du pouce ; elle monte peu, et le corps suit la coupe
    // L'autre main tient le légume du bout des doigts, repliés, et recule devant la lame.
    const libre=c.u<1.02?clamp(c.u+(q.lot?.24:.33),.30,.95):.95;s.recul=lisse(s.recul??libre,libre,9);const [gx,gz]=droit27((.5-s.recul)*q.L-.012,.020),gr=dessusDe(q,s.recul,s.bas);s.vol?repos(0):tient(0,gx,HB+gr+.004,gz,[.30,-1,-.12],{paume:true,geste:'griffe',doigts:[.86,-.34,-.42],cle:'legume',coude:[-.90,-.30,.18]})
    corps.rx=-.10-.03*bas9;corps.tx=-.18;corps.rz=.020;corps.ry=-.03;corps.ty=.10+.05*(x-PL[0])*2;corps.py=-.014*bas9;s.regarde=[x,HB+.02,PL[1]];mine='applique'
    for(const o of s.tr){o.x+=(o.bx-o.x)*min(1,d*11);o.a+=(o.ba-o.a)*min(1,d*9);o.s=max(0,o.s-d*4);o.y+=(o.by-o.y)*min(1,d*14);o.g.position.set(o.x0+o.x,-s.bas+o.y+.010*sin(PI*o.s),0);o.g.rotation.set(0,.5*o.a*.3,o.a)}
    for(const o of c.guides)if(o.m){const e=abs(o.u-c.u)*(c.guides.length+1);o.m.visible=!o.fait;o.m.scale.set(1,1+.10*clamp(1-e)+.02*sin(s.t*5),1+.10*clamp(1-e)+.02*sin(s.t*5))}}
   // Le couteau vient dans la main quand elle arrive à lui, et retourne à sa place quand la planche se vide : jamais seul en l'air.
   {const tenu=st==='coupe'&&s.c&&s.lit&&!s.vol,k=s.lameU=clamp((s.lameU??-1)+(tenu?d/.17:-d/.17),-1,1),u=ease(max(0,k));if(s.lameP&&s.lame.visible&&u<1&&(tenu||u>0)){s.lame.position.lerpVectors(s.lameRange[0],s.lameP,u);s.lame.position.y+=.05*sin(PI*u);s.lame.quaternion.copy(s.lameRange[1]).slerp(s.lameQ,u)}else if(!tenu&&s.vol)range(s.lame,s.lameRange)}
   if(s.vol){const o=s.vol;o.t+=d;let n=0;for(const e of o.L){const u=clamp((o.t-e.t0)/.52);if(u<=0){n++;continue}if(u>=1){if(!e.fini){e.fini=true;if(o.vers==='marmite'){e.m.visible=false;plouf(4,1.5);foley(520+200*rand(),300,.07,.08);flotter();s.flotte.visible=true}else{e.m.position.set(...e.d);foley(500,300,.03,.07)}}continue}n++;e.m.position.set(mix(e.p.x,e.d[0],u),mix(e.p.y,e.d[1],u)+(o.vers==='marmite'?.42:.24)*4*u*(1-u),mix(e.p.z,e.d[2],u));e.m.rotation.set(e.h+u*7,u*4,u*9);if(o.vers==='jatte')e.m.scale.setScalar(mix(1,.72,u))}
    if(!n&&!o.fini){o.fini=true;if(o.vers==='jatte'){s.jat.scale.setScalar(1);s.jat.updateWorldMatrix(true,false);for(const e of o.L)s.jat.attach(e.m)}else for(const e of o.L)jeter(e.m)}if(o.fini&&o.t>1.2)s.vol=null;else{ // une tape du plat des mains sur la planche, et tout s'envole
     const u=o.t<.16?1-ease(o.t/.16):ease(clamp((o.t-.22)/.35))*.62;for(const c of [0,1])tient(c,PL[0]+(c?.27:-.27),HB+.004+.16*u,PL[1]+.12,[0,-1,-.05],{paume:true,geste:o.t<.30?'appui':'ouvre',doigts:[c?-.28:.28,.10*u,-1],cle:'tape',T:.12,arc:.03});corps.py=-.02*(1-u);corps.rx=-.10;s.regarde=o.vers==='marmite'?[PO[0],NP+.2,PO[1]]:[CE[0],H+.2,CE[1]];mine='rire'}}
   // ---- La marmite : la cuillère suit le doigt, le bouillon se creuse, les morceaux tournent chacun à son pas.
   {const R9=J.r,u=s.soupe.u,fort=st==='remue'&&R9?clamp(R9.w/6.4):0;u.uFort.value=lisse(u.uFort.value,fort,3);u.uTour.value=J.tour||0;u.uM.value=lisse(u.uM.value,u.uM.but??0,1.6);if(s.fumer){s.fumer.material.uniforms.uT.value.w=lisse(s.fumer.material.uniforms.uT.value.w,s.marmite.visible&&(st==='remue'||s.dans==='marmite'||J.pas.includes('remue')&&st!=='coupe')?1:.10,1.5)}
    if(s.flotte?.visible){const A=s.flotte.geometry.attributes,P=A.position.array,N=A.normal.array,f=u.uFort.value;for(const o of s.fl){const h=o.h+(J.tour||0)*(1.10-2.6*o.r)*o.k,q=o.r*(1+.05*sin(s.t*1.3+o.b)),ca=cos(o.s+(J.tour||0)*.9*o.k),sa=sin(o.s+(J.tour||0)*.9*o.k),bx=q*sin(h),bz=q*cos(h),rr=q/RP,y=NP-H-.062*f*(1-rr*rr)+.004*sin(s.t*2.4+o.b),pn=.28*sin(s.t*1.7+o.b);for(let i=o.de;i<o.a;i++){const k=i*3,x=s.P0[k],yy=s.P0[k+1],z=s.P0[k+2],Yy=yy+x*pn*.4,nx=s.N0[k],nz=s.N0[k+2];P[k]=bx+x*ca+z*sa;P[k+1]=y+Yy;P[k+2]=bz-x*sa+z*ca;N[k]=nx*ca+nz*sa;N[k+1]=s.N0[k+1];N[k+2]=-nx*sa+nz*ca}}A.position.needsUpdate=A.normal.needsUpdate=true}
    if(s.marmite.visible&&s.flotte?.visible&&rand()<d*5){const h=rand()*tau,q=rand()*.17;grain(PO[0]+q*sin(h),NP-.004,PO[1]+q*cos(h),'#'+tmpColor.copy(u.uA.value).lerp(u.uB.value,u.uM.value).getHexString(),{vx:0,vy:.34,vz:0,g:3.2,sol:NP-.012,t:.012,tourne:0,vie:.3});if(rand()<.4&&st!=='coupe')tone(300+240*rand(),520+300*rand(),.04,'sine',.012)}}
   const enPot=(h,q)=>[PO[0]+q*sin(h),NP-.050,PO[1]+q*cos(h)]
   if(st==='remue'){ // tout part de l'épaule : le poignet tourne, le coude reste dehors, le buste suit d'un rien et la tête accompagne
    const R9=J.r||{w:0},h=J.tour||0,fort=clamp((R9.w||0)/6);s.elan=lisse(s.elan||0,fort,3.4);s.q9=lisse(s.q9??.084*KM,mix(.040,.090,clamp(((R9.q9??.118)-.055)/.105))*KM,10);const qx=s.q9*sin(h),qz=s.q9*cos(h),x=PO[0]+qx,y=NP-.062*KM,z=PO[1]+qz
    v3.set(.46-1.35*qx,1,.06-.95*qz).normalize();dresse(s.cuil,x,y,z,x+v3.x,y+v3.y,z+v3.z);const l=.390;tient(1,x+v3.x*l,y+v3.y*l,z+v3.z*l,[v3.x,v3.y,v3.z],{cle:'cuil',coude:[.92,-.36,.10],plie:.95})
    aPot()
    const k=.45+.55*s.elan,hume=te>2.2&&!(R9.trop>0)?pulse13((te*.17)%1,.10,.10):0;corps.rx=-.165+.05*hume;corps.tx=-.19+.24*hume;corps.rz=.050*k*sin(h-.5);corps.ry=.060*k*cos(h-.5);corps.px=.020*k*sin(h);corps.pz=-.012*k*cos(h);corps.py=-.012+.010*k*sin(h*2);corps.ty=.10*sin(h-.9)*k*(1-hume);corps.tz=.05*k*cos(h-.6)
    s.regarde=hume>.3?null:[x,NP,z];mine=R9.trop>0?'surpris':hume>.35?'regal':R9.n>6?'rire':'sourire'}
   if(st==='sale'&&s.sel){const q=s.sel,[X,Zz,h]=cible(),fini=q.fin?s.t-q.fin:-1,D9=s.ou,i9=D9.main,f=i9?1:-1,calme=j=>D9.calme==='pot'&&!j?aPot():D9.calme==='jatte'&&!j?flanc(CE[0]+.02,CE[1],.158*KE,H+.066*KE,.35,'cale'):pend(j);corps.rx=-.12;corps.tx=-.13;s.regarde=[X,h,Zz];s.main[0].mele=s.main[1].mele=null
    if(!q.k||fini>=0){ // Goûter. La cuillère sort pleine, il souffle dessus, il ouvre grand, elle entre, il la garde, elle ressort vide ; l'autre main veille dessous, paume ouverte.
     const x=fini>=0?clamp((fini-.08)/2.35):clamp((te-.05)/2.55);D9.moi=D9.gout;ou27()
     if(x<1){const w=ease(clamp(x/.20))*(1-ease(clamp((x-.83)/.17))),k=ease(clamp((x-.415)/.100))*(1-ease(clamp((x-.705)/.105))),pq=new T.Quaternion(),P=V().copy(B9).addScaledVector(BN,mix(.135,-.098,k)).addScaledVector(BH,mix(-.045,.010,k)+.004*sin(s.t*9)*(1-k)).addScaledVector(BD,mix(.035,-.040,k)),U=V().addScaledVector(BD,mix(.90,.50,k)).addScaledVector(BH,mix(-.20,-.13,k)).addScaledVector(BN,mix(.38,.86,k)).normalize(),z9=V().copy(BD).addScaledVector(U,-BD.dot(U)).normalize().negate(),[P0,Q0]=x<.5?s.depuis:D9.calme==='pot'?s.cuilRange:[V(X+.10,H+.014,Z+.245),s.couche??=new T.Quaternion().setFromUnitVectors(V(0,1,0),V(1,0,.05).normalize())]
      pq.setFromRotationMatrix(m8.makeBasis(v1.crossVectors(U,z9),U,z9));s.cuil.visible=true;s.cuil.position.lerpVectors(P0,P,w);s.cuil.position.y+=.13*sin(PI*w);s.cuil.quaternion.copy(Q0).slerp(pq,w);s.gorgee.visible=x>.03&&x<.56&&k<.97
      v3.set(0,.350,0).applyQuaternion(s.cuil.quaternion).add(s.cuil.position);v2.set(0,1,0).applyQuaternion(s.cuil.quaternion);tient(1,v3.x,v3.y,v3.z,[v2.x,v2.y,v2.z],{cle:D9.calme==='pot'?'cuil':'gout',coude:[mix(.92,.62,w),mix(-.36,-.78,w),.14],plie:.95});if(w>.30){v3.copy(B9).addScaledVector(BN,.140).addScaledVector(BH,-.200).addScaledVector(BD,-.080);tient(0,v3.x,v3.y,v3.z,[.10,1,.16],{paume:true,geste:'coupe',doigts:[.62,.06,-.70],cle:'sous',coude:[-.86,-.62,.10],T:.40,arc:.08})}else calme(0)
      const souffle=x>.17&&x<.335;if(souffle&&rand()<d*11){v1.copy(B9).addScaledVector(BN,.05);g.localToWorld(v1);v2.copy(BN).transformDirection(g.matrixWorld);const e=.55+.35*rand();repas9.volutes.nait({x:v1.x,y:v1.y,z:v1.z,vx:v2.x*e,vy:v2.y*e+.05,vz:v2.z*e,t:.013,croit:1.6,vie:.42})}
      if(k>.6&&!s.lape){s.lape=true;foley(420,240,.05,.10)}if(k<.1)s.lape=false
      corps.tx=mix(-.13,-.015,w)-.06*k;corps.rx=mix(-.12,-.06,w);corps.ty=-.05*w*(1-k);mine=x<.15?'sourire':souffle?'souffle13':x<.512?'bee27':x<.86?'avale27':fini>=0?(q.bon?'regal':'grimace'):'goute';s.regarde=w>.4&&x<.47?[s.cuil.position.x,s.cuil.position.y,s.cuil.position.z]:w>.4?null:s.regarde}
     else{s.gorgee.visible=false;if(fini>=0){range(s.cuil,s.cuilRange);s.cuil.visible=s.marmite.visible;calme(0);pend(1);mine=q.bon?'regal':'grimace';s.regarde=null;corps.tx=.02+.03*sin(s.t*3)}
      else{const k=ease(clamp((te-2.6)/.3)),b=.010*sin(s.t*4);if(D9.calme==='pot')range(s.cuil,s.cuilRange);v3.copy(B9).addScaledVector(BD,.080).addScaledVector(BH,-.058+b).addScaledVector(BN,.012);tient(1,v3.x,v3.y,v3.z,[-.42,.62,.50],{paume:true,geste:'pense',doigts:[-.55,.62,.05],cle:'pense',coude:[.72,-.72,.05]});calme(0);corps.tz=.10*sin(s.t*1.1)*k;corps.ty=.12*sin(s.t*.8)*k;mine='applique'}}}
    else{const o9=s.pots[q.k].g.position,te2=s.t-q.tk,u=ease(clamp((te2-.44)/.42)),k=(q.x||0)*.060;D9.moi=te2<.42?D9.prend:D9.seme;s.gorgee.visible=false;if(D9.calme==='pot'){const f=1-exp(-d*15),R9=s.cuilRange;s.cuil.position.lerp(R9[0],f);s.cuil.quaternion.slerp(R9[1],f)}const gx=mix(o9.x,X+k,u),gy=mix(o9.y+.082*KO,h+.230,u)+.10*sin(PI*u),gz=mix(o9.z+.01,Zz+.05,u),fr=q.v>.05?.5+.5*sin(s.t*27):0;s.main[i9].mele=te2>.38?MA.meler('pince','frotte',fr):null;tient(i9,gx,gy,gz,[-.25*f,-1,-.10],{paume:true,geste:'pince',doigts:[-.46*f,-.66,-.48],cle:'pincee',coude:[.90*f,-.06,.24],T:.34,arc:.12});calme(1-i9);mine=q.v>.05?'applique':'sourire';corps.ty=.05*(q.x||0);corps.rz=.02*(q.x||0)}
    if(s.eternue!==undefined){const e=s.t-s.eternue-1.10;if(e>1.2&&e<1.75){const k=e<1.45?ease((e-1.2)/.25):1-ease((e-1.45)/.12);corps.tx+=.24*k-(e>1.45?.30*sin(PI*clamp((e-1.45)/.3)):0);mine=e<1.45?'surpris':'aie';if(e>1.45&&!s.at){s.at=1;foley(1900,500,.16,.22);tone(660,220,.12,'triangle',.09);bouffee(X,h+.10,Zz,6,{t:.024})}}}}else s.main[0].mele=s.main[1].mele=null
   // ---- Pétrir
   if(st==='petrit'&&s.pate&&s.pt){const p=s.pt,m=s.pate;if(m.part!==undefined){const u=clamp((s.t-m.part)/.62);for(const c of [0,1])tient(c,PL[0]+(c?.225:-.225),HB+.10+.09*abs(sin(u*PI*2))*(c===(u<.5?1:0)?1:.12),PL[1]+.02,[c?-1:1,-.35,-.1],{paume:true,geste:'panse',doigts:[c?-.15:.15,-.35,-1],cle:'paton',T:.16,coude:[c?.97:-.97,-.15,.15]});mine='rire';m.scale.set(KD*(1+.04*sin(u*PI*4)),KD*(1-.07*abs(sin(u*PI*2))),KD*(1+.04*sin(u*PI*4)))}
    else{modeler();const e=max(0,p.e),y=HB+(.092*p.gros*(1-.62*e)+.010)*KD,bal=.030*sin(s.t*2.6)*(1-e);for(const c of [0,1])tient(c,PL[0]+p.x*KD+(c?.158:-.158),y+.085*(1-e)*(1-e)+(c?1:-1)*bal+.004*sin(s.t*4+c),PL[1]-.01+p.z*KD+.030-.045*e,[c?-.20:.20,-1,-.06],{paume:true,geste:'appui',doigts:[c?-.16:.16,mix(-.40,.05,e),-1],cle:'pate',coude:[c?.96:-.96,-.05,.28],T:.24});corps.rx=-.155-.115*e;corps.tx=-.055-.03*e;corps.py=-.040*e;corps.pz=-.035*e;corps.ty=.8*p.x;corps.rz=-.6*p.x;mine=e>.35?'dents':'applique'}s.regarde=[PL[0]+p.x*KD,HB+.05,PL[1]]}
   // ---- La poêle
   if(s.flam2&&s.flam2[0].visible!==(st==='saute'))for(const f of s.flam2)f.visible=st==='saute' // servi : il ne reste que la braise
   if(st==='saute'&&s.poe){const u=J.s,e=u.vol?0:u.c,creuxP=.080*e,pousse=u.vol?.17*sin(PI*clamp(u.vol/.22)):0,T9=.52+.62*(u.force||0),k=u.vol?clamp(u.vol/T9):0,h=u.h||0,x=PO[0]-.01,y=H+.100-creuxP*.55+pousse+.003*sin(s.t*8),z=PO[1]-.005,cap9=1.30;s.poe.position.set(x,y,z);s.poe.rotation.set(-.17*e+.22*clamp(pousse*8),cap9,.02*sin(s.t*5));s.poe.updateMatrix();v3.set(0,.0575,.375).applyMatrix4(s.poe.matrix);v2.set(0,-.05,-1).applyQuaternion(s.poe.quaternion);tient(1,v3.x,v3.y,v3.z,[v2.x,v2.y,v2.z],{cle:'poele',geste:'couteau',coude:[.70,-.60,.30],biais:.50,roule:.9,doigts:[-.35,-.94,0]})
    // L'autre main s'ouvre en l'air quand elle s'envole, ou attend à plat sur le plan.
    u.vol?tient(0,s.ici-.40,H+.40+.10*sin(PI*k),Z+.16,[.75,.25,-.75],{paume:true,geste:'ouvre',doigts:[-.10,1,-.10],cle:'hop',coude:[-.92,-.62,.05],T:.16}):repos(0)
    corps.rx=-.11+.08*e;corps.tx=u.vol?.24*sin(PI*k):-.10;corps.bas=.10*e;corps.py=u.vol?.035*sin(PI*k):0;corps.ry=-.05*e;corps.rz=-.03*e;s.regarde=u.vol?[x,y+h,z]:[x,y,z];mine=u.vol?(k<.7?'surpris':'rire'):e>.05?'applique':'sourire'
    if(s.genre==='galette'){const m=s.saut,tours=u.force>.88?3:u.force>.28?1:0,flou=u.vol?.080*sin(k*PI*2.6)*(1-.3*k):-.020*e*sin(s.t*11),air=u.vol?min(1,k*7,(1-k)*7):0,bas9=s.tourne%2?0:1;m.position.set(x,y+.008+h,z)
     // Au repos elle épouse la poêle ; en l'air elle tourne sur elle-même, face contre face. Celle du dessous blondit, puis dore.
     m.quaternion.copy(s.poe.quaternion).multiply(q5.setFromAxisAngle(HAUT,-cap9)).slerp(q5.identity(),air).multiply(q5.setFromAxisAngle(COTE,PI*(s.tourne%2)+(u.vol?tours?k*tours*PI:.5*sin(PI*k):0)));if(!u.vol){m.cuit[bas9]=min(1,m.cuit[bas9]+d*.46);m.cuit[1-bas9]=min(.5,m.cuit[1-bas9]+d*.03)}m.m?.plier(flou,k*11+s.t*(u.vol?0:1),u.vol?.018:.002,m.cuit)}
    else for(const o of s.vifs){const hh=h*o.k,air=u.vol>0;if(air&&!o.va){o.va=1;o.rx=0}if(!air)o.va=0;o.rx=air?(o.rx||0)+o.w*d:lisse(o.rx||0,Math.round((o.rx||0)/PI)*PI,14);const e9=air?1+.55*sin(PI*k)*(o.k-1):1;o.g.position.set(x+o.x*e9,y+.010+hh+(s.genre==='graines'?0:.016),z+o.z*e9);o.g.rotation.set(o.rx,o.h+(air?o.v*u.vol:0)*0,0)}
    if(rand()<d*9)bouffee(x,y+.03,z,1,{t:.020,vie:.7})}
   // ---- Le four
   if(st==='dore'&&s.plat&&s.four){const f=J.f||{n:0},q=s.four,so=q.sort?ease(clamp((s.t-q.sort)/.40)):0,joie=q.sort?abs(sin((s.t-q.sort)*7)):0;s.cuit9=(s.cuit9||0)+d;if(s.cuit9>.09){s.cuit9=0;s.cuire(f.n)}const sorti=q.sort?s.t-q.sort:-1,tire=ease(clamp((sorti-.26)/.52));s.plat.position.set(AR.cx+.10*tire,AR.bas+.010+.003*sin(s.t*19)*clamp(f.n)*(1-so)+.05*sin(PI*clamp(tire))+.05*tire,AR.z+.105-.36*tire);s.plat.scale.setScalar(.93*KP)
    // Accroupi devant l'arche, les paumes tendues vers la braise ; de temps en temps il se frotte les mains. Quand la couleur y est, il prend le plat par les bords, le tire à lui et se relève avec.
    const P9=s.plat.position,b=biais,Fx=-sin(b),Fz=-cos(b),Rx=cos(b),Rz=-sin(b);v1.set(a.x,0,a.z);g.worldToLocal(v1);const bx=v1.x,bz=v1.z,hate=clamp((f.n-.45)/.3),monte=ease(clamp((sorti-.78)/.62));s.four.moi=sorti>=0?[-.02,-1.28]:null;s.four.haut=.27*monte
    if(sorti<0){const c4=(s.t-s.t0)%4.4,fr=ease(clamp((c4-2.7)/.35))*(1-ease(clamp((c4-3.95)/.35))),va=sin(s.t*(9+5*hate));for(const c of [0,1]){const e=c?1:-1,r=mix(.185,.040,fr),av=mix(.50,.47,fr)+(fr>.5?e*va*.030:.012*sin(s.t*2.1+c*1.4)),hx=bx+Fx*av+Rx*e*r,hz=bz+Fz*av+Rz*e*r,hy=.80+.018*sin(s.t*1.6+c*2)*(1-fr)+.05*hate*(1-fr);v2.set(AR.cx-hx,.10,AR.z-hz).normalize();tient(c,hx,hy,hz,[mix(v2.x,-e*Rx,fr),mix(.10,0,fr),mix(v2.z,-e*Rz,fr)],{paume:true,geste:fr>.5?'plat':'ouvre',doigts:[mix(Fx*.22,Fx*.86,fr),mix(1,.50,fr),mix(Fz*.22,Fz*.86,fr)],cle:'chauffe',coude:[Rx*e*.30-Fx*.12,-.95,Rz*e*.30-Fz*.12],T:.40})}}
    else{if(monte>0){v2.set(bx+Fx*.52,.985+.010*sin(s.t*3),bz+Fz*.52);P9.lerp(v2,monte)}for(const c of [0,1]){const e=c?1:-1,l=.150*KP*.93;tient(c,P9.x+Rx*e*l-Fx*.02,P9.y+.032*KP*.93,P9.z+Rz*e*l-Fz*.02,[-e*Rx,.38,-e*Rz],{paume:true,geste:'bord',doigts:[Fx-e*Rx*.22,-.10,Fz-e*Rz*.22],cle:'sortir',T:.24,arc:.02,coude:[Rx*e*.42-Fx*.20,-.88,Rz*e*.42-Fz*.20]})}}
    const k=.5+.5*sin(s.t*1.3);corps.bas=mix(.27+.012*k,.02,monte)+(sorti>=0?.05*tire*(1-monte):0);corps.rx=mix(-.11-.05*k-.06*hate,-.02,monte)-(sorti>=0?.24*ease(clamp(sorti/.2))*(1-monte):0);corps.tx=mix(.05-.05*k,-.10,monte);corps.ty=.34*(1-tire*.6)*(1-monte);corps.ry=.04*(1-so);corps.rz=.022*sin(s.t*1.3)*(1-so);corps.tz=.06*sin(s.t*1.1)*(1-monte);s.regarde=[P9.x,P9.y+.08,P9.z];mine=monte>.6?'regal':q.sort?'rire':f.n>.86?'surpris':f.n>.58?'goute':'sourire';if(rand()<d*(2+7*f.n))bouffee(AR.cx,AR.cy+AR.r*.8,AR.z-.03,1,{t:.024,vy:.42});if(sorti>.3&&rand()<d*16)bouffee(P9.x,P9.y+.10,P9.z,1,{t:.028,vy:.40})}
   // ---- Dresser
   if(st==='dresse'){corps.rx=-.165;corps.tx=-.055;s.planche.visible=true;s.regarde=[CE[0],H+.10,CE[1]];s.main[1].mele=null
    const e9=s.con?.e||1,cale=()=>flanc(CE[0],CE[1],s.bol?s.con.l*e9:.150*KP*.97,H+(s.bol?s.con.h*e9+.020:.030*KP),.35,'cale',s.bol?{}:{geste:'bord'})
    if(s.arrive){const u=ease(clamp((s.t-s.arrive.t)/.62));s.plat.position.lerpVectors(s.arrive.de,v3.set(CE[0],H+.0,CE[1]),u);s.plat.position.y+=.05*sin(PI*u);if(u<1){const P9=s.plat.position,k=ease(clamp((u-.42)/.40));for(const c of [0,1])tient(c,P9.x+(c?1:-1)*mix(.165,.150*KP*.97,k),P9.y+mix(.016,.034,k)*KP,P9.z+.075,[(c?-1:1)*mix(.30,1,k),mix(1,.34,k),-.12],{paume:true,geste:k<.5?'plat':'bord',doigts:[(c?-1:1)*mix(.42,.26,k),mix(0,-.12,k),-1],cle:'porte',T:.14,coude:[c?.90:-.90,-.46,.12]})}else if(!s.arrive.fini){s.arrive.fini=true;foley(300,160,.05,.12)}}
    if(s.bol){const n=s.niveau,Q9=s.con,y=mix(Q9.y0,Q9.y1,min(1.08,n)),R9=Q9.R(y)-.0015;s.jus.visible=n>.015;s.jus.position.y=y;s.jus.u.uR.value=R9;s.jus.u.uFort.value=lisse(s.jus.u.uFort.value,s.va13?.16:0,4);s.jus.u.uTour.value+=d*(s.va13?2.4:.25);s.trait.visible=n<1.02&&!s.brin&&!s.tl.length;const go=s.va13?1:0,fini=s.brin||s.tl.length||s.finDresse;s.pente=lisse(s.pente,go,9);if(!fini){const x=CE[0]+.120,Y=H+Q9.y1*e9+.092+.008*sin(s.t*3)+.030*(1-s.pente),z=CE[1]-.012;V3(s.louche,x,Y,z);s.louche.rotation.set(0,-.30,.92*s.pente);s.louche.updateMatrix();v3.set(0,.165,.114).applyMatrix4(s.louche.matrix);v2.set(0,1,.12).applyQuaternion(s.louche.quaternion);tient(1,v3.x,v3.y,v3.z,[v2.x,v2.y,v2.z],{cle:'louche',coude:[.80,-.55,.15],biais:.50,roule:1.3,doigts:[-.60,-.79,-.10]});cale();s.plein.visible=s.pente<.82||go;s.filet.visible=!!go;if(go){v3.set(-.064,.002,0).applyMatrix4(s.louche.matrix);const b=H+y*e9,h=max(.02,v3.y-b);s.filet.position.set(v3.x-.008,b+h/2,v3.z);s.filet.scale.set(1+.2*sin(s.t*31),h,1+.2*cos(s.t*27));if(rand()<d*16)grain(v3.x,b+.004,v3.z,J.o.teinte,{vy:.5,vx:(rand()-.5)*.5,vz:(rand()-.5)*.5,sol:b,t:.008,vie:.4})}corps.rz=-.03*s.pente;mine=go?'applique':'sourire'}else{s.louche.visible=false;s.filet.visible=false}}
    if(s.brin){const [vx,vz]=s.vise,b=s.dessus(vx,vz),o=s.brin,f=o.k==='fanion';o.position.set(lisse(o.position.x||CE[0]+vx,CE[0]+vx,12),lisse(o.position.y||b+.24,b+(f?.095:.090)+.006*sin(s.t*4),12),lisse(o.position.z||CE[1]+vz,CE[1]+vz,12));o.rotation.y=f?0:.5;const P9=o.position;f?tient(1,P9.x+.004,P9.y+.175,P9.z+.004,[-.62,-.62,-.30],{paume:true,geste:'pince',doigts:[-.60,-.30,-.74],cle:'fanion',coude:[.96,.05,.05],arc:.08}):tient(1,P9.x+.006,P9.y+.030,P9.z+.006,[-.25,-1,-.10],{paume:true,geste:'pince',doigts:[-.50,-.64,-.52],cle:'brin'+o.k,coude:[.96,.10,.05],arc:.10});cale();mine='applique';s.regarde=[P9.x,b,P9.z]}
    else if(s.tl.length&&!s.arrive?.fini===false){cale();tient(1,CE[0]+.33,H+.10,CE[1]+.10,[-.70,-.60,-.20],{paume:true,geste:'ouvre',doigts:[-.35,.0,-1],cle:'recul',coude:[.95,-.20,.10]})}else if(s.arrive?.fini&&!s.brin){cale();repos(1)}}
   for(const o of s.tl||[]){o.t+=d;if(o.g.parent===g){const u=clamp(o.t/.17),b=o.k==='fanion'?o.b-.030:o.b;o.g.position.set(CE[0]+o.x,mix(o.y0,b,u*u),CE[1]+o.z);if(u>=1){s.touches.attach(o.g);o.pose=o.t;foley(o.k==='fanion'?900:640,320,.03,.08);s.choc=.25}}else{const q=o.t-o.pose,k=.30*exp(-9*q)*cos(26*q);const e9=o.k==='fanion'?KT*.92:KT;o.g.scale.set(e9*(1+k*.6),e9*(1-k),e9*(1+k*.6))}}
   // ---- Offrir au regard : il lève son plat, il le sent, il sourit.
   if(st==='offre'&&s.fier){ // le plat monte sur ses deux mains ouvertes, les paumes dessous, les pouces au bord ; il le sent, il le tend
    const u=ease(clamp(te/.78)),av=pulse13((te*.16)%1,.52,.12),m9=s.con,e9=m9?.e||1,y=mix(H,1.015,u)+.010*sin(s.t*2.2)+.035*av,z=mix(CE[1],-.515,u)-.030*av,P9=s.fier.position;P9.set(mix(CE[0],0,u)+.010*sin(s.t*1.1),y,z);s.fier.rotation.set(-.20*u-.05*av,.05*sin(s.t*1.1),.025*sin(s.t*1.6)*u)
    const k=1-ease(clamp((u-.10)/.45)),l=mix(m9?m9.l*e9*.60:.160,m9?m9.l*e9:.150*KP*.97,k),h9=mix(m9?.026*e9+(m9===C13.ecuelle?.012:.0):.014*KP,m9?m9.h*e9:.034*KP,k);for(const c of [0,1])tient(c,P9.x+(c?l:-l),P9.y+h9,P9.z+(m9?.030:.055),[(c?-1:1)*mix(.34,1,k),mix(1,.22,k),-.12],{paume:true,geste:k>.5?(m9?'panse':'bord'):'plat',doigts:[(c?-1:1)*mix(.46,.24,k),.05-.15*k,-1],cle:'offre',T:.30,arc:.03,coude:[c?.88:-.88,-.60,.10]})
    corps.rx=.02-.04*av;corps.tx=-.03+.03*sin(s.t*2.2);corps.tz=.07*sin(s.t*1.1);corps.rz=.02*sin(s.t*1.6);mine=te%5.5<1.6?'regal':'rire';s.regarde=te%5.5<1.6?null:[0,1.55,-2.4];if(s.fumer2)s.fumer2.position.set(P9.x,y+.10,z)}
   if(s.fumer2)s.fumer2.material.uniforms.uT.value.w=lisse(s.fumer2.material.uniforms.uT.value.w,(st==='offre'||st==='dresse'&&(s.niveau>.5||!s.bol))&&J.o.chaud13!==0?.9:0,2)
   if(st==='entree'){repos(0);repos(1);mine='rire'}
   a.mine9=s.mine9||mine;const me=a.mise9??={};for(const k in corps)me[k]=mix(me[k]||0,corps[k],net?1:min(1,d*7));me.s=null;a.pose=pose
   // ---- L'œil
   {const A9=camera.aspect||1.4,p=plans[J.i<0||s.t<.55?'entree':J.carte&&A9>1.15?'carte':st]||plans.entree,debout=clamp((1-A9)/.45),tel=clamp((A9-1.75)/.35),l=p.l,h=p.h*(1+.10*debout)*(1+(p.D<2.1?.06*(1-debout)+.16*tel:.12*tel)),D=p.D*(1+.10*debout),cx=p===plans.sale&&s.ou?s.ou.cam:p.c[0],cyy=p.c[1]-.20*debout*max(1,l/A9/h)-.02+(p.D<2.1?.05+.05*tel:.04*tel)*(1-debout),cz=p.c[2],leve=st==='dore'&&s.four?.haut||0,but=[cx-D*sin(p.az)*cos(p.el),cyy+leve+D*sin(p.el),cz-D*cos(p.az)*cos(p.el),cx,cyy+leve,cz,2*Math.atan(max(h,l/A9)/D)*180/PI];const e=st==='dore'?[stations.dore[0],1.30,stations.dore[1]]:[st==='sale'&&s.ou?s.ou.moi:stations[st][0],1.643,.04],q=hypot(but[0]-e[0],but[1]-e[1],but[2]-e[2]);if(q<1.66){const k=1.66/q;for(let i=0;i<3;i++)but[i]=e[i]+(but[i]-e[i])*k}
    if(!s.cam)s.cam=[...but];else{const k=1-exp(-d*3.8);for(let i=0;i<7;i++)s.cam[i]+=(but[i]-s.cam[i])*k}s.f=clamp(s.cam[6],22,66)}
   repas9.miettes.vit(d);repas9.volutes.vit(d)}
  s.oeil=()=>{if(!s.cam||sheet)return false;const c9=s.cam,[X,Zz]=ville(c9[0],c9[2]),[U,W9]=ville(c9[3],c9[5]),e=toWorld(X,Zz),q=toWorld(U,W9),k=s.choc*.004;camera.position.set(e.x,c9[1]+k*sin(s.t*90),e.z);camera.lookAt(q.x,c9[4]+k*cos(s.t*80),q.z);return true}
  s.fin=()=>{if(scene===s)scene=null;a.pose=null;a.mise9=null;a.mine9=null;MA?.lacher(a);s.rhabiller?.();r.lights=s.lampes;town.remove(g);g.traverse(q=>{if(q.isMesh){q.geometry?.dispose();if(q.material?.isShaderMaterial)q.material.dispose()}});repas9.miettes.vide();repas9.volutes.vide();camera.fov=49;camera.updateProjectionMatrix()}
  return s}
 F13.la=()=>scene
}
//@@ fourneaux.js
'use strict'
// Les fourneaux. Un livre où chaque recette vient de quelqu'un (recettes.js, recueil.js), et des gestes au doigt pour la faire : couper, pétrir, remuer, assaisonner, faire sauter, dorer, dresser.
// Ce fichier tient les règles : ce que l'on sait, ce qu'il faut, le geste en cours. Le plan de travail et les mains sont dans fournil.js ; cuisiner chez les habitants, dans commis.js.
// Rien ne rate jamais : un geste juste donne une plus belle étoile, c'est tout. Ce que l'on prend au panier et à la besace ne part qu'à la fin ; partir en route ne coûte rien.
// Un plat prêt se mange (repas.js), s'offre (amitie.js) ou se pose sur sa table (demeure.js). Aucun effet en duel.
//   fourneaux12.etat          {m:{plat:meilleure étoile}, n:{plat:combien de fois}, p:{plat:combien de prêts}, r:{plat:déjà annoncé}, l:cahier ouvert une fois}
//   fourneaux12.connue(k)     sa page est-elle écrite ?          fourneaux12.manque(k)      ce qu'il manque pour la faire
//   fourneaux12.cuisiner(k,o) commence ; o : {hote,lieu} chez quelqu'un     fourneaux12.jeu      le geste en cours : {k, pas, i, notes…}
//   fourneaux12.manger(k) · poser(k)                             les plats prêts s'ajoutent à courrier12.offrables()
const fourneaux12={etat:null,jeu:null}
{
 const K=fourneaux12,C=courrier12,P=typeof potager12==='object'?potager12:null,RC=recettes12,dom=typeof document.createElement==='function'&&!!document.body
 const entier=(v,a,b)=>Number.isFinite(+v)?clamp(floor(+v),a,b):a,neuf=()=>({v:1,m:{},n:{},p:{},r:{},h:{},l:0,a:0})
 K.lire=s=>{const o=neuf(),objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{};s=objet(s);for(const [z,m] of [['m',3],['n',9999],['p',9],['r',1]])for(const [k,n] of Object.entries(objet(s[z])))if(RC[k]&&entier(n,0,m))o[z][k]=entier(n,0,m);for(const [id,j] of Object.entries(objet(s.h)))if(liens12[id])o.h[id]=entier(j,0,1e6);o.l=entier(s.l,0,1);o.a=entier(s.a,0,1);return o}
 K.etat=K.lire(keep.get('fourneaux',null));partie.volet('fourneaux',v=>{K.etat=K.lire(v)},()=>K.etat);const garder=()=>keep.set('fourneaux',K.etat)
 // ---- Le cahier. Trois pages sont écrites ; les autres arrivent avec l'amitié, à deux cœurs. La dernière vient de toute la place. ---------------------------
 const premieres=['soupe','crepes','pain_perdu'],nom=id=>typeof personne==='function'&&personne(id)?.name||''
 K.premieres=premieres;K.cuites=()=>Object.keys(K.etat.m).length;K.connue=k=>premieres.includes(k)||!!K.etat.a||(k==='gateau_place'?K.cuites()>=12:coeurs12(RC[k].de)>=2)
 K.indice=k=>k==='gateau_place'?'Fais douze plats : la place viendra':'À deux cœurs, '+nom(RC[k].de)+' te la confie'
 const annoncer=()=>{for(const k in RC)if(!premieres.includes(k)&&!K.etat.r[k]&&K.connue(k)){K.etat.r[k]=1;garder();later(()=>{if(!pastime&&!speech)say(k==='gateau_place'?'Toute la place te confie une recette : '+RC[k].nom.toLowerCase():nom(RC[k].de)+' te confie sa recette : '+RC[k].nom.toLowerCase(),3.6)},2600);return}}
 listeners.push((name,e)=>{if(name==='amitie'&&e.k>=2)annoncer()})
 // ---- Ce qu'il faut : le panier du jardin, la besace, et le placard, qui n'est jamais vide. -------------------------------------------------------------------
 const autour12={pomme:['une pomme','pommes','chez Colas'],tomme:['une part de tomme','parts de tomme','chez Thibaud'],sardine:['une sardine','sardines','chez Rozenn'],datte:['une poignée de dattes','poignées de dattes','chez Safiya'],miche:['une miche','miches','au Pain Doré'],coing:['un carré de coing','carrés de coing','à la Sauge d’Argent']}
 const duJardin=i=>!!plantes12[i],avoir=i=>duJardin(i)?P?.combien(i)||0:bag[i]||0,dire=(i,n)=>duJardin(i)?n>1?n+' '+plantes12[i].des:plantes12[i].un:n>1?n+' '+autour12[i][1]:autour12[i][0],lieu=i=>duJardin(i)?'au potager':autour12[i][2]
 K.avoir=avoir;K.manque=k=>Object.entries(RC[k].ing).filter(([i,n])=>avoir(i)<n).map(([i,n])=>[i,n-avoir(i)])
 const payer=k=>{for(const [i,n] of Object.entries(RC[k].ing))if(duJardin(i))P?.prendre(i,n);else{bag[i]-=n;if(!(bag[i]>0))delete bag[i]}saveBag()}
 const liste=L=>L.length>1?L.slice(0,-1).join(', ')+' et '+L.at(-1):L[0]||''
 // ---- Ce que le livre (recueil.js) a besoin de lire ----------------------------------------------------------------------------------------------------------------
 Object.assign(K,{dire,lieu,garder:()=>garder(),nomDe:nom,liste})
 const etoiles=n=>'★★★'.slice(0,n)+'☆☆☆'.slice(0,3-n),photo=K.photo=k=>R.software||typeof HTMLCanvasElement!=='function'?make('i','swatch',RC[k].nom[0]):still('plat12',k)
 // ==== Le jeu ===========================================================================================================================================================
 // Chaque geste est une petite mécanique que l'on touche du doigt (D : où il est, s'il vient de se poser, s'il se lève) ou que l'on mène au bouton. Rien n'y connaît le dessin ; le fournil (fournil.js) regarde J et suit.
 let J=null,S=null;const airs12=[[0,0,0,2,4,2,0,4,2,2,0],[0,2,4,0,0,2,4,0,4,5,7],[0,2,4,0,2,2,4,5,5,4,4],[0,0,0,2,2,2,4,5,7,0,7]],ton=k=>392*2**(k/12) // quatre vieux airs, onze notes chacun
 const coupes12={carotte:6,chou:4,courge:5,pomme:4,tomme:4,miche:5,fraise:5,datte:5,coing:4},LG=fournil13.legumes
 const epices12={sel:['Du sel','Tout de suite, ça parle plus fort.'],poivre:['Du poivre','Réveillé d’un coup. La cuillère aussi.'],miel:['Du miel','Un petit silence. Puis un sourire.'],herbes:['Des herbes','Le voilà habillé pour sortir.'],creme:['De la crème','Plus un seul coin. Que du rond.']}
 const ratages12=['C’est… original. Personne n’y avait jamais pensé. Il y a peut-être une raison.','Ce n’était pas ça. Mais c’est autre chose. Et ça se mange.','La marmite hausse les épaules. Elle a vu pire.'],lourds12=['La main était un peu lourde. La marmite s’en remettra.','Généreux. Très généreux.'],legers12=['Une pincée timide. Mais elle y est.','On la devine. C’est déjà ça.']
 {const s0=say;say=(...x)=>{if(!J)s0(...x)}} // devant le plan de travail, les petits mots de la ville attendent leur tour
 const lisse=(o,but,k,d)=>o+(but-o)*(1-Math.exp(-k*d)),moyenne=L=>L.length?L.reduce((s,v)=>s+v,0)/L.length:0
 const G={
  // Couper : on glisse le doigt le long, la lame suit et tombe à chaque trait ; ou l'on touche, et elle coupe là. Des tranches égales font une belle étoile.
  coupe:{nom:'Couper',bouton:'Couper',aide:'Glisse le doigt le long, ou touche les traits',
   debut(){J.file=[...J.o.coupe];this.suivant()},
   suivant(){const k=J.file.shift(),n=coupes12[k],lot=LG[k]?.lot||0;J.c={k,n,guides:Array.from({length:n},(_,i)=>({u:lot?(i+.5)/lot:(i+1)/(n+1),fait:false,pris:false})),B:lot?Array.from({length:lot+1},(_,i)=>i/lot):[0,1],u:-.06,p:0,file:[],e:[],av:null,fin:0,jete:false};S?.legume(J.c)},
   demander(u,tape){const c=J.c,pas=1/(c.n+1);let g=null,e=9;for(const o of c.guides)if(!o.fait&&!o.pris&&abs(o.u-u)<e){e=abs(o.u-u);g=o}if(!g||tape&&e>pas*.6)return false;const du=tape?clamp((u-g.u)*.60,-.32*pas,.32*pas):0;g.pris=true;c.file.push({g,u:g.u+du,e:abs(du)/pas});return true},
   pas(d,D){const c=J.c;if(S?.chute>0)return
    if(!c.p&&c.guides.every(g=>g.fait)){c.fin+=d;if(!c.jete&&c.fin>.42){c.jete=true;S?.verse(J.pas.indexOf('remue')>J.i?'marmite':'jatte')}if(c.fin>(S?1.65:.6)){J.serie.push(clamp(1.08-1.5*moyenne(c.e),.45,1));if(J.file.length)this.suivant();else suivant()}return}
    const u=D.la||D.neuf?S?.surLegume(D.x,D.y)??null:null
    if(D.neuf){c.av=u;if(u===null||!this.demander(u,true)){if(u!==null)foley(700,260,.05,.08)}}else if(D.la&&u!==null){if(c.av!==null){const p=min(c.av,u),q=max(c.av,u);for(const g of u<c.av?[...c.guides].reverse():c.guides)if(!g.fait&&!g.pris&&g.u>p&&g.u<=q)this.demander(g.u,false)}c.av=u}else if(!D.la)c.av=null
    if(D.bouton||J.dort>13&&!c.file.length&&!c.p){const g=c.guides.find(g=>!g.fait&&!g.pris);if(g){this.demander(g.u,false);if(J.dort>13)c.file.at(-1).e=.3}}
    const o=c.file[0],T=c.file.length>1?.15:.27
    if(c.p>0){const p0=c.p;c.p+=d/T;if(p0<.42&&c.p>=.42&&o){o.g.fait=true;c.e.push(o.e);const n=c.e.length;foley(1900,520,.05,.17);tone(210,120,.05,'triangle',.10);if(o.e<.12)tone(784+70*n,1046+70*n,.06,'triangle',.045);S?.tranche(o.u,o.e)}if(c.p>=1){c.p=0;c.file.shift()}}
    else if(o){const v=o.u-c.u;c.u+=Math.sign(v)*min(abs(v),d*(2.2+11*abs(v)));if(abs(o.u-c.u)<.005){c.u=o.u;c.p=1e-6}}
    else{const g=c.guides.find(g=>!g.fait);c.u=lisse(c.u,D.la&&u!==null?clamp(u,-.05,1.05):g?g.u:1,7,d)}},
   jauge(){const c=J.c;return {points:c.guides.map((g,i)=>!g.fait?'':(c.e[i]??1)<.12?'or':'plein')}}},
  // Pétrir : des bosses à écraser. On appuie, la pâte s'enfonce et revient ; quand on lève le doigt, elle fait un quart de tour.
  petrit:{nom:'Pétrir',bouton:'Appuyer',aide:'Appuie sur les bosses, et pousse la pâte',
   debut(){const r=dice(7+J.k.length*3+(K.etat.n[J.k]||0));J.p={e:0,ve:0,x:0,z:0,tx:0,tz:0,a:0,ba:0,w:0,gros:1,n:0,appui:0,fin:0,seul:0,ton:J.o.pate??mixColor(0xf8ecd0,J.o.teinte,.22),L:Array.from({length:6},(_,i)=>({h:i*tau/6+r(-.3,.3),r:i%2?.62:.36,v:r(.85,1.15)}))};S?.petrir(J.p)},
   lieu(l){return [sin(l.h+J.p.a)*l.r*.142,cos(l.h+J.p.a)*l.r*.142]},
   pas(d,D){const p=J.p;if(S?.chute>0)return;let but=0
    if(p.fin){p.fin+=d;if(p.fin>1.0){J.serie.push(clamp(1-.45*p.seul,.5,1));suivant()}p.e=lisse(p.e,0,9,d);return}
    const q=D.la||D.neuf?S?.surPate(D.x,D.y):null
    if(q&&hypot(...q)<.26){const r=hypot(...q),k=r>.108?.108/r:1,X=q[0]*k,Z=q[1]*k;if(D.neuf&&p.e<.2){p.x=X;p.z=Z}const mx=X-p.x,mz=Z-p.z;p.x=lisse(p.x,X,13,d);p.z=lisse(p.z,Z,13,d);p.tx=lisse(p.tx,clamp(mx*2.6,-.05,.05),10,d);p.tz=lisse(p.tz,clamp(mz*2.6,-.05,.05),10,d);but=1}
    else if(D.tenu&&!D.la||J.dort>13){const l=p.L.reduce((m,o)=>o.v>m.v?o:m),[X,Z]=this.lieu(l);p.x=lisse(p.x,X,14,d);p.z=lisse(p.z,Z,14,d);but=J.dort>13?(sin(J.dort*4)>0?1:0):1;if(J.dort>13)p.seul=min(1,p.seul+d*.2)}
    if(!but){p.tx=lisse(p.tx,0,6,d);p.tz=lisse(p.tz,0,6,d)}
    p.ve+=((but-p.e)*(but?210:120)-p.ve*(but?22:8.5))*d;p.e=clamp(p.e+p.ve*d,-.16,1.08)
    if(but){if(!p.appui){foley(260,130,.09,.11);S?.farine(4)}p.appui+=d;for(const l of p.L){const [X,Z]=this.lieu(l),e=hypot(X-p.x,Z-p.z);if(p.e>.35&&e<.066&&l.v>.02){l.v=max(0,l.v-d*2.5*p.e);if(l.v<=.02){l.v=0;tone(392+65*p.L.filter(o=>!o.v).length,523,.08,'triangle',.05)}}}}
    else if(p.appui>.10){p.appui=0;p.n++;p.ba+=.62;foley(420,220,.06,.06)}else p.appui=0
    p.a=lisse(p.a,p.ba,8,d);p.w=lisse(p.w,p.e>.6?.5:0,3,d);if(p.L.every(l=>l.v<=.02)&&!but){p.fin=1e-3;S?.paton();later(()=>foley(500,200,.05,.13),150);later(()=>foley(520,200,.05,.13),420)}},
   jauge(){return {points:J.p.L.map(l=>l.v>.02?'':'or')}}},
  // Remuer : la cuillère va où va le doigt. En mesure, elle chante un vieil air.
  remue:{nom:'Remuer',bouton:'Remuer',aide:'Tourne avec le doigt, dans la marmite',
   debut(){J.r={w:0,du:0,q:0,n:0,juste:0,sens:1,air:airs12[(K.etat.n[J.k]||0)%airs12.length],trop:0,fin:0,av:null,q9:.118};S?.remuer()},
   pas(d,D){const r=J.r;if(D.la){const p=S?.dansMarmite(D.x,D.y);if(p){const h=atan2(p[0],p[1]),q=hypot(...p);if(r.av!==null){const da=angleDiff(h,r.av);if(abs(da)<2.2){r.du+=abs(da);if(abs(da)>.02)r.sens=Math.sign(da)}}else r.cale=angleDiff(h,J.tour);r.av=h;r.q9=clamp(q,.055,.160)}}else r.av=null
    if(r.cale){const k=r.cale*min(1,d*14);J.tour+=k;r.cale-=k;if(abs(r.cale)<.02)r.cale=0}
    if(D.bouton)r.du+=PI/2;if(J.dort>13)r.du=max(r.du,d*3.4);const dt=min(abs(r.du),max(5.4*d,abs(r.du)*min(1,d*13)));r.du=max(0,abs(r.du)-dt);r.w+=(dt/max(d,1e-4)-r.w)*min(1,d*3.4);J.tour+=dt*r.sens;r.trop=max(0,r.trop-d);if(r.n>=11){if((r.fin+=d)>.7){J.serie.push(clamp(.35+.72*r.juste/11));suivant()}return}
    r.q+=dt;if(r.q<PI/2)return;r.q-=PI/2;if(r.w>10.5){r.trop=.6;S?.eclabousse();foley(1500,500,.12,.10);return}const n=ton(r.air[r.n]);tone(n,n,.26,'triangle',.085);tone(n*2,n*2,.18,'sine',.022);if(J.dort<13&&r.w>1.9&&r.w<8.4)r.juste++;r.n++;S?.note(ease(min(1,r.n/11*1.12)))},
   jauge(){const r=J.r;return {points:Array.from({length:11},(_,i)=>i<r.n?'or':''),mot:r.trop>0?'Doucement ! Ça éclabousse':r.w<1.2&&r.n?'Continue, ça chante':''}}},
  // Assaisonner : on goûte, on touche le pot qu'il lui faut, on frotte les doigts au-dessus. Dans le doré, on s'arrête.
  sale:{nom:'Assaisonner',bouton:'Semer',aide:'',
   debut(){const [phrase,bon]=J.o.gout,autres=Object.keys(epices12).filter(k=>k!==bon),i0=floor(rand()*4),i1=(i0+1+floor(rand()*3))%4,L=[autres[i0],autres[i1]];L.splice(floor(rand()*3),0,bon);J.g={t:0,bon,L,phrase,k:null,tk:0,n:0,x:0,v:0,av:null,idle:0,fin:0,mot:''};S?.goutter(L,{remue:'marmite',saute:'poele',petrit:'pate',coupe:'jatte'}[J.pas[J.i-1]]||'plat')},
   choisir(k){const g=J.g;if(g.k||!g.L.includes(k))return;g.k=k;J.dort=0;foley(700,1300,.06,.07);tone(523,659,.10,'triangle',.05);S?.choisir(k)},
   pas(d,D){const g=J.g;g.t+=d;if(g.fin){g.fin+=d;if(g.fin>(S?3.35:1)){J.serie.push(g.note);suivant()}return}
    if(!g.k){if(g.t<(S?2.0:.3))return;if(D.neuf){const k=S?.surPot(D.x,D.y);if(k)this.choisir(k)}else if(D.bouton)this.choisir(g.L[g.vise||0]);if(J.dort>16)this.choisir(g.L[1]);return}
    g.tk+=d;if(g.tk<(S?.72:.05))return;let v=0;if(D.la){if(g.av!==null){const dx=(D.x-g.av)/max(320,innerWidth);v=min(3,abs(dx)/max(d,1e-3));g.x=clamp(g.x+dx*7,-1,1)}g.av=D.x}else g.av=null
    if(D.tenu&&!D.la||J.dort>12){v=1;g.x=sin(g.tk*17)}g.v=lisse(g.v,v,14,d)
    if(g.v>.12){g.n=min(1.15,g.n+d*min(1.3,g.v)*.42);g.idle=0;if((g.bruit=(g.bruit||0)-d)<0){g.bruit=.085;foley(g.k==='miel'||g.k==='creme'?500:3200,g.k==='miel'||g.k==='creme'?320:2100,.03,.035)}}else if(g.n>.16)g.idle+=d
    S?.semer(g.n,g.x,g.v);const seul=J.dort>12&&g.n>.60;if(g.idle<.80&&g.n<1.14&&!seul)return
    const juste=g.k===g.bon,e=abs(g.n-.62),dose=e<.14?1:e<.30?.8:.6;g.note=juste?dose:.45*dose+.1;g.fin=1e-3;g.mot=!juste?ratages12[floor(rand()*ratages12.length)]:dose===1?epices12[g.k][1]:g.n>.62?lourds12[floor(rand()*2)]:legers12[floor(rand()*2)];S?.reaction(g.k,juste&&dose===1);later(()=>tone(juste?659:330,juste?988:294,.16,'triangle',.07),S?1950:500)},
   jauge(){const g=J.g;return g.fin?{dit:!S||g.fin>1.95?g.mot:''}:!g.k?{dit:g.t<(S?1.9:0)?'':g.phrase,pots:g.t<(S?1.9:0)?null:g.L}:{v:g.n/1.15,zone:[.48/1.15,.76/1.15],mot:g.n>.80?'Doucement…':g.tk<.7?'':'Frotte les doigts pour semer, et arrête-toi dans le doré'}}},
  // Faire sauter : on tient, on tire vers le bas pour prendre de l'élan, on lâche.
  saute:{nom:'Faire sauter',bouton:'Hop !',aide:'Tiens, tire vers le bas, et lâche dans le doré',
   debut(){J.s={c:0,vol:0,n:0,h:0,t:0,fin:0,note:[],y0:0,force:0};S?.poeler(J.k==='crepes'||J.k==='omelette'?'galette':J.k==='graines'?'graines':'tranches')},
   pas(d,D){const s=J.s;s.t+=d;if(s.fin){if((s.fin+=d)>.75){J.serie.push(moyenne(s.note));suivant()}return}if(s.t<(S?.9:.3))return
    if(s.vol){s.vol+=d;const T9=.52+.62*s.force,u=s.vol/T9;s.h=4*(.22+.62*s.force)*clamp(u)*(1-clamp(u));if(u>=1){s.vol=0;s.h=0;s.n++;s.c=0;foley(900,320,.09,.12);tone(294,196,.07,'triangle',.07);S?.retombe(s.force);if(s.n>=3)s.fin=1e-3}return}
    if(D.neuf)s.y0=D.y;const seul=J.dort>10,tenu=D.la||D.tenu;if(tenu||seul){s.c=min(1,max(s.c+d*(D.la?.42:.85),D.la?clamp((D.y-s.y0)/innerHeight*3.4):0));if(!seul||s.c<.58)return}if(s.c>.08){s.force=s.c;const e=abs(s.c-.60);s.note.push(seul?.55:e<.13?1:e<.24?.75:.5);s.vol=1e-3;J.mot=s.c<.30?['Tout petit saut. Elle a fait semblant.',1.6]:s.c>.90?['Elle a embrassé la poutre. Elle en revient changée.',1.8]:e<.13?['Hop !',.8]:null;foley(500,1300,.12,.09)}else s.c=0},
   jauge(){return {v:J.s.c,zone:[.47,.73],points:Array.from({length:3},(_,i)=>i<J.s.n?'or':'')}}},
  dore:{nom:'Dorer',bouton:'Sortir du four',aide:'Attends la belle couleur, puis touche le plat',
   debut(){J.f={n:0,t:0,fin:0};S?.enfourner()},
   pas(d,D){const f=J.f,press=D.neuf||D.bouton;f.t+=d;if(f.fin){if((f.fin+=d)>(S?1.62:1.0))suivant();return}if(f.t<(S?1.1:.4))return;f.n+=d*.150;const seul=f.n>1.12||J.dort>9&&f.n>.72;if(!press&&!seul)return;if(f.n<.40&&!seul){J.mot=['Il est encore tout pâle. Laisse-lui un moment.',1.6];foley(420,300,.06,.06);return}const e=abs(f.n-.74);J.serie.push(seul?.5:e<.10?1:e<.20?.75:.5);f.fin=1e-3;S?.defourner();foley(600,1500,.14,.08);tone(523,784,.14,'triangle',.07)},
   jauge(){return J.f.fin?{dit:''}:{v:J.f.n/1.15,zone:[.64/1.15,.84/1.15],four:true}}},
  // Dresser : la louche s'il y a du bouillon, puis trois touches que l'on pose du doigt, et le fanion pour finir.
  dresse:{nom:'Dresser',bouton:'Poser',aide:'',
   debut(){J.v={n:0,verse:false,fin:0,t:0,ph:J.o.bol||J.o.verse?'verse':'pose',i:0,L:[...J.o.touches,'fanion'],mis:[],main:null,tp:J.o.bol||J.o.verse?.2:.75,x:.02,z:-.02,t2:0,touche:false};pastime.label=J.v.ph==='verse'?'Verser':'Poser';S?.garnir()},
   pas(d,D){const v=J.v,tenu=D.la||D.tenu;v.t+=d
    if(v.ph==='verse'){if(v.t<(S?.75:.3))return;const seul=J.dort>10&&v.n<.80;v.verse=(tenu||seul)&&v.n<1.10;if(v.verse){v.fin=0;v.n+=d*.36;if((v.bruit=(v.bruit||0)-d)<0){v.bruit=.11;foley(820+260*v.n,460,.14,.045)}}else if(v.n>.52&&(v.fin+=d)>.5){const e=abs(v.n-.82);J.serie.push(J.dort>10?.55:e<.07?1:e<.16?.75:.5);v.ph='pose';v.fin=0;v.tp=.30;v.verse=false;pastime.label='Poser';hudKey=''}S?.verser(v.n/.82,v.verse);return}
    if(v.tp>0){v.tp-=d;return}
    if(!v.main){if(v.i>=v.L.length){v.fin+=d;if(v.fin>.75){const L=v.mis.slice(0,3),cx=moyenne(L.map(p=>p[0])),cz=moyenne(L.map(p=>p[1])),serre=min(...L.flatMap((p,i)=>L.slice(i+1).map(q=>hypot(p[0]-q[0],p[1]-q[1]))),.09);J.serie.push(clamp(.70+3.4*serre-1.6*max(0,hypot(cx,cz)-.05),.6,1));suivant()}return}v.main=v.L[v.i];v.t2=0;v.touche=false;const h=v.i*2.4+.6,f=v.main==='fanion';v.x=f?.012:.055*sin(h);v.z=f?.010:.055*cos(h);S?.enMain(v.main);S?.viser(v.x,v.z)}
    v.t2+=d;if(D.la||D.neuf){const p=S?.surAssiette(D.x,D.y);if(p){const q=hypot(...p),m=max(.02,S.bord()),k=q>m?m/q:1;if(q<m*2.4){v.x=p[0]*k;v.z=p[1]*k;v.touche=true;S.viser(v.x,v.z)}}}
    if(v.t2<.26)return;if(v.touche&&!D.la||D.bouton||J.dort>9){v.mis.push([v.x,v.z,v.main]);tone(v.main==='fanion'?659:523+60*v.i,v.main==='fanion'?988:659+60*v.i,.12,'triangle',.06);S?.lacher(v.x,v.z);v.main=null;v.i++;v.tp=.34;J.dort=min(J.dort,8)}},
   jauge(){const v=J.v;return v.ph==='verse'?{v:v.n/1.12,zone:[.75/1.12,.89/1.12],mot:v.n>1.0?'Ça déborde de bonne volonté':'Tiens appuyé pour verser, lâche au trait doré'}:{points:v.L.map((_,i)=>i<v.i?'or':''),mot:!v.main?'':v.main==='fanion'?'Ton fanion : plante-le où tu veux':(un=>un+' : pose-'+(/^(Trois|Des) /.test(un)?'les':/^Une /.test(un)?'la':'le')+' où tu veux')(fournil13.touches[v.main].un)}}}}
 K.gestes=G
 const suivant=()=>{J.i++;J.dort=0;J.mot=null;if(J.serie.length){J.notes.push(moyenne(J.serie));J.serie=[]}if(J.i>=J.pas.length){J.i=J.pas.length;J.la=0;pastime.label='';hudKey='';S?.presenter();afficher();tone(523,784,.18,'triangle',.08);tone(784,1046,.3,'triangle',.06);cheer?.(.4);return}const g=G[J.pas[J.i]];pastime.label=g.bouton;hudKey='';g.debut();afficher();J.hote?.pas?.(J.pas[J.i]);tone(440,587,.10,'triangle',.05)}
 // Ce que fait le doigt depuis l'image d'avant : posé, là, levé ; le bouton compte à part.
 let avantTenu=false,doigt=null,presse=0,cap=null;const D={la:false,neuf:false,lache:false,tenu:false,bouton:false,x:0,y:0}
 K.pas=d=>{if(!J)return;const g=G[J.pas[J.i]],tenu=!!held;D.neuf=!!doigt?.neuf;D.la=!!doigt&&!doigt.leve||D.neuf;D.lache=!!doigt?.leve;if(doigt){D.x=doigt.x;D.y=doigt.y;doigt.neuf=false;if(doigt.leve)doigt=null}D.bouton=tenu&&!avantTenu||presse>0;D.tenu=tenu;presse=0;avantTenu=tenu;S?.pas(d);if(J.mot&&(J.mot[1]-=d)<0)J.mot=null
  if(!g){J.la+=d;if(!J.carte&&J.la>(S?1.0:.1))clore();return}if(speech||J.attend)return;J.dort=tenu||D.la||D.bouton?0:J.dort+d
  // Le manche, les flèches ou la manette tournent aussi la cuillère, et promènent ce que l'on pose.
  {const m=manche8(),p=J.pas[J.i];if(p==='remue'){if(m.strength>.45){J.dort=0;if(cap!==null){const da=angleDiff(m.dir,cap);if(abs(da)>.02&&abs(da)<2.2){J.r.du+=min(1.2,abs(da));J.r.sens=Math.sign(da)}}cap=m.dir}else cap=null}else if(p==='dresse'&&J.v.main&&m.strength>.3){const q=J.v,h=m.dir-yaw,b=max(.02,S?.bord()||.12);q.x=clamp(q.x+sin(h)*d*.16*m.strength,-b,b);q.z=clamp(q.z+cos(h)*d*.16*m.strength,-b,b);const l=hypot(q.x,q.z);if(l>b){q.x*=b/l;q.z*=b/l}J.dort=0;S?.viser(q.x,q.z)}else if(p==='sale'&&!J.g.k&&J.g.t>2.0){if(m.strength>.5&&!J.g.pousse){J.g.pousse=1;J.g.vise=((J.g.vise||0)+(sin(m.dir-yaw)>0?-1:1)+3)%3;foley(900,600,.03,.04)}else if(m.strength<.3)J.g.pousse=0}}
  g.pas(d,D);if(J)montrer()}
 K.presser=()=>{presse++}
 // Commencer : chez soi, devant l'âtre ; chez quelqu'un, à la place où l'on dresserait sa table, avec lui à côté (commis.js).
 K.cuisiner=(k,o={})=>{if(J||!RC[k]||pastime||C.dort()||!o.hote&&(!K.connue(k)||K.manque(k).length))return false;hush();if(a.ride)dismount(a);clearInput();held=false;avantTenu=false;doigt=null;J=K.jeu={k,o:RC[k],pas:[...RC[k].pas],i:-1,notes:[],serie:[],dort:0,tour:0,mot:null,carte:false,hote:o.hote||null,de:{x:a.x,z:a.z,h:a.h,yaw,pitch,ici:here}};S=null
  pastime={kind:'cuisine',label:'',step:K.pas,key(q){if(q==='leave'){K.quitter();return}if(!held&&!avantTenu)presse++},oeil:()=>S?S.oeil():false,end(){K.quitter()}};hudKey='';const lieu=o.lieu||(roomNow===rooms.logis?chezMoi():null);if(lieu)S=fournil13.dresser(J,lieu);if(S&&a.shadow.children[2])a.shadow.children[2].visible=false;suivant();return true}
 // Chez soi : le mur de la cheminée est derrière lui, la pièce devant ; les petits meubles qui gêneraient l'œil s'effacent le temps de cuisiner.
 const caches=[],otes=[],chezMoi=()=>{const X0=home.x+2.7,Z0=home.z+home.d/2-1.52,gene=(x,z)=>abs(x-X0)<2.1&&z<Z0+.6&&z>Z0-3.6;if(typeof nidMeshes!=='undefined')for(const m of nidMeshes){const q=m.userData.nid,w=m.getWorldPosition(V()),p=toTown(w.x,w.z);if(m.visible&&!['tapis','mur','plafond'].includes(nidGoods[q.k]?.kind??'')&&gene(p.x,p.z)){m.visible=false;caches.push(m)}}for(const w of Object.values(roomNow?.murs||{}))w?.traverse?.(o=>{if(o.userData.pancarte9&&o.visible){o.visible=false;caches.push(o)}});for(let i=solids.length-1;i>=0;i--)if(typeof nidSolid!=='undefined'&&nidSolid.includes(solids[i])&&gene(solids[i].x,solids[i].z))otes.push(...solids.splice(i,1));return {x:X0,z:Z0,ry:0,r:roomNow,c:0xa8323a}}
 const ranger=()=>{S?.fin();S=null;for(const m of caches.splice(0))m.visible=true;solids.push(...otes.splice(0));const j=J,de=j?.de;J=K.jeu=null;a.pose=a.mise9=null;a.mine9=null;doigt=null;ecran12(false);if(a.shadow.children[2])a.shadow.children[2].visible=true;if(pastime?.kind==='cuisine')pastime=null;hudKey='';j?.hote?.fin?.();if(de&&roomNow){a.x=de.x;a.z=de.z;a.h=de.h;yaw=de.yaw;pitch=de.pitch;here=de.ici;for(const l of a.legs||[]){l.px=null;l.swing=null}a.cape?.reset?.()}}
 K.quitter=()=>{if(!J)return;hush();const carte=J.carte,chez=J.hote;ranger();if(!carte)say(chez?'Une autre fois, alors':'Tout est resté au panier. Le feu t’attend',2.4)}
 const mots12=[['Fait avec amour. Ça compte double.','C’est un peu bizarre. On se ressert.'],['Très bon. On lèche la cuillère.','Très bon. La marmite est d’accord.'],['Un chef-d’œuvre. Même le feu s’est tu.','Parfait. On ne dira à personne que c’était facile.']]
 // Le plat est fait : il compte tout de suite, quoi que l'on en fasse ensuite.
 const clore=()=>{const {k,notes,hote}=J,n=moyenne(notes),e=n>.86?3:n>.62?2:1,neuve=!K.etat.m[k];J.carte=true;J.e=e;if(!hote){if(K.manque(k).length){K.quitter();return}payer(k)}K.etat.m[k]=max(K.etat.m[k]||0,e);K.etat.n[k]=min(9999,(K.etat.n[k]||0)+1);K.etat.p[k]=min(9,(K.etat.p[k]||0)+1);K.dernier={k,e,n};garder();a.cheerful=2.2;C.noter('cuisine',k);signal('cuisine',{k,etoiles:e,neuve,chez:hote?.id});annoncer();for(let i=0;i<e;i++)later(()=>tone(659+165*i,988+165*i,.16,'triangle',.07),180+170*i)
  const agir=f=>()=>{ranger();f?.()},L=hote?hote.actes(k,e,agir):[['À table !',agir(()=>K.manger(k))],['Le garder',agir(()=>say(typeof placard27==='object'?'Au chaud, sur ta desserte. Il est aussi dans ta besace':'Au chaud, dans ton livre. À manger ou à offrir',3))],['Sur ma table',agir(()=>K.poser(k))]];K.actes=L;if(dom)carte(k,e,neuve,hote?.mot?.(k,e)||mots12[e-1][floor(rand()*2)],L)}
 // ---- Manger, offrir, poser -----------------------------------------------------------------------------------------------------------------------------------------------------
 const moins=K.moins=k=>{if(!(K.etat.p[k]>0))return;if(!--K.etat.p[k])delete K.etat.p[k];garder()}
 for(const k in RC){const o=RC[k],[base,q={}]=o.manger||['soupe'];repas9.plats['plat_'+k]={...repas9.plats[base],e:(repas9.plats[base].e||1)*(['soupe','tisane'].includes(base)?1.28:1.14),...(base==='soupe'?{liquide:[.124,.044,o.teinte],vapeur:1}:{}),...q,nom:o.nom,word:o.mot}; // à la taille de ses mains, comme au fourneau
 if(o.pour){const L=liens12[o.pour[0]];if(L){L.plat='plat:'+k;L.ohplat=o.pour[1]}}}
 {const avant=repas9.servir;repas9.servir=k=>{avant(k);const o=RC[k.slice(5)];if(!o?.garnir||!repas9.nappe||k!=='plat_'+o.k)return;const M=new Mason();o.garnir(M,.003);const m=M.build(repas9.nappe,{cast:false});m.userData.bare=m.userData.repas=true}}
 K.manger=k=>{if(!(K.etat.p[k]>0))return false;if(!eat('plat_'+k))return false;moins(k);return true}
 K.poser=k=>{if(!(K.etat.p[k]>0))return false;if(roomNow!==rooms.logis){say('On met la table chez soi, dans la grande salle',2.6);return false}const id='plat_'+k,deja=nidTous().flat().filter(o=>o.k===id).length+(nid.stock[id]||0);if(deja>=3){say('Déjà trois chez toi : la table fait la fière',2.8);return false}const o=nidRoom(id),table=o&&nidTable(o);if(!table){say('Il faut une place libre sur une table',2.6);return false}nid.stock[id]=(nid.stock[id]||0)+1;if(!nidTake(id))return false;moins(k);say(RC[k].nom+' est sur ta table',2.6);signal('cuisine',{k,pose:true});return true}
 {const avant=C.offrables;C.offrables=()=>[...Object.keys(K.etat.p).map(k=>({k:'plat:'+k,plat:k,nom:RC[k].nom,n:K.etat.p[k],prendre:()=>moins(k)})),...avant()]}
 {const avant=C.offrir;C.offrir=(n,q)=>{const s=avant(n,q);if(q.plat)C.noter('offre',q.plat);return s}}
 C.ligneGout=id=>{const L=liens12[id],k=L.plat?.slice(5);if(!k||!RC[k])return null;const su=!!C.etat.g[id]?.u,e=make('div','gout12');e.append(su?photo(k):make('i','mystere12','?'),make('p','',''));e.lastChild.append(make('strong','',su?RC[k].nom:'Un plat, aussi'),make('span','',su?'Son plat préféré. L’assiette est revenue vide.':'Cuisine, et tends l’assiette. Tu verras bien.'));return e}
 // ---- Où cela se passe ----------------------------------------------------------------------------------------------------------------------------------------------------------------
 const porte12={id:'fourneaux',name:'Cuisiner',...inRoom('logis',2.7,1.66),facing:PI,inside:true,reach:1.12,open(){K.ouvrir()}};doors.push(porte12);K.porte=porte12
 K.ou=()=>{if(roomNow===rooms.logis)return {name:'La cheminée',x:porte12.x,z:porte12.z,reach:1};const d=doors.find(d=>d.id==='logis');return d?{name:'Ta cheminée, chez toi',x:d.x,z:d.z,reach:1.4}:null}
 // ==== L'écran du geste : le nom du plat et ses étapes, un mot d'aide, une jauge ; ce que dit la marmite, et les trois pots. Tout le reste se voit sur le plan de travail. =====================================
 let cadre=null,vuJ='';const ecran12=on=>{if(!dom)return;document.body.classList.toggle('cuisine12c',on);if(!on){cadre?.remove();cadre=null;vuJ=''}}
 const afficher=()=>{if(!dom||!J)return;ecran12(true);if(!cadre){cadre=make('div','');cadre.id='cuisine12';const tete=make('div','tete12c'),j=make('div','jauge12c'),bas=make('div','bas13c');cadre.o={tete,pas:make('ol',''),mot:make('p',''),dit:make('blockquote',''),pots:make('div','pots13c'),j,points:make('span','')};tete.append(make('strong','',J.o.nom),cadre.o.pas);j.append(make('i','zone12c'),make('b',''),cadre.o.points);bas.append(cadre.o.dit,cadre.o.pots,cadre.o.mot,j);cadre.append(tete,bas);document.body.append(cadre)}
  cadre.o.pas.replaceChildren(...J.pas.map((p,i)=>{const e=make('li',i<J.i?'fait12c':i===J.i?'la12c':'','');if(K.icone)e.append(K.icone(p));e.append(make('span','',G[p].nom));e.setAttribute('aria-label',G[p].nom);if(i===J.i)e.setAttribute('aria-current','step');return e}));vuJ='';montrer()}
 const montrer=()=>{if(!cadre||!J||J.carte)return;const g=G[J.pas[J.i]],q=g?g.jauge():{},mot=J.mot?.[0]||q.mot||(q.dit!==undefined?'':g?.aide)||'',cle=[mot,q.dit,q.pots?.join(),J.g?.vise,q.v?.toFixed(2),q.points?.join(),speech?1:0].join('|');if(cle===vuJ)return;vuJ=cle;const {mot:p,j:b,points,dit,pots}=cadre.o;p.textContent=speech?'':C.fr(mot);p.hidden=!p.textContent;dit.textContent=q.dit?C.fr('« '+q.dit+' »'):'';dit.hidden=!q.dit||!!speech
  const c9=q.pots?.join()||'';if(pots.c9!==c9){pots.c9=c9;pots.replaceChildren(...(q.pots||[]).map(k=>{const e=button(epices12[k][0],()=>G.sale.choisir(k),'pot13c s-'+k);return e}))}pots.hidden=!c9||!!speech;[...pots.children].forEach((e,i)=>e.classList.toggle('vise13c',J.g?.pousse!==undefined&&i===(J.g.vise||0)))
  b.hidden=!!speech||q.v===undefined&&!q.points;b.className='jauge12c'+(q.four?' four12c':'')+(q.v===undefined?' sans12c':q.points?' deux13c':'')+(q.zone?'':' libre12c');b.style.setProperty('--v',clamp(q.v||0));if(q.zone){b.style.setProperty('--a',q.zone[0]);b.style.setProperty('--b',q.zone[1])}points.replaceChildren(...(q.points||[]).map(c=>make('i',c?c+'12c':'')))}
 // Le plat est prêt : la carte s'ouvre sous ses mains, il attend.
 const carte=(k,e,neuve,phrase,L)=>{if(!cadre)afficher();cadre.className='fini13c';cadre.o.tete.hidden=true;const f=make('div','carte13c'),b=make('div','actes13c');b.append(...L.map(([l,fn],i)=>button(l,fn,i?'':'gold')));const s=make('span','etoiles13');for(let i=0;i<3;i++){const o=make('i',i<e?'oui13':'');o.style.setProperty('--i',i);s.append(o)}s.setAttribute('role','img');s.setAttribute('aria-label',e+' étoile'+(e>1?'s':'')+' sur 3');f.append(make('small','',neuve?'Une page de plus dans ton livre':e>=(K.etat.m[k]||0)?'Encore meilleur que la dernière fois':'Et un de plus'),make('strong','',RC[k].nom),s,make('p','',C.fr(phrase)),b);cadre.lastChild.replaceChildren(f);b.firstChild?.focus?.({preventScroll:true})}
 // Le doigt : partout sur l'image. La roue et le pincement de la caméra attendent que l'on ait fini.
 if(dom){const toile=()=>R.domElement
  document.addEventListener('pointerdown',e=>{if(!J||pastime?.kind!=='cuisine'||e.target!==toile()||speech||J.carte)return;e.stopImmediatePropagation();e.preventDefault();doigt={id:e.pointerId,x:e.clientX,y:e.clientY,neuf:true}},true)
  document.addEventListener('pointermove',e=>{if(!doigt||doigt.id!==e.pointerId)return;e.stopImmediatePropagation();doigt.x=e.clientX;doigt.y=e.clientY},true)
  for(const n of ['pointerup','pointercancel'])document.addEventListener(n,e=>{if(!doigt||doigt.id!==e.pointerId)return;e.stopImmediatePropagation();doigt.leve=true},true)}
 K.doigt=o=>{doigt=o} // pour les essais
 // ---- La photo d'un plat : dans la vitrine, sans neige sur la croûte --------------------------------------------------------------------------------------------------------------------------------------
 {const avant=stagePhoto;stagePhoto=(k,id)=>{if(k!=='plat12')return avant(k,id);avant('monture','pied');const g=group(booth,0,1,0),M=metier9();RC[id].table(M);const m=M.build(g,{cast:false}),b=m.geometry.boundingSphere,q=max(.15,b.radius),oeil=[-.30*q*3.2,1+b.center.y+q*2.05,-q*3.0];g.rotation.y=.35;if(M.genreDe&&typeof matiereVitrine9==='function')m.material=matiereVitrine9(oeil);return [oeil,[0,1+b.center.y-.01,0]]}}
 if(typeof depart==='object')depart.quand?.(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{K.etat.a=1;for(const k in RC){K.etat.m[k]??=2;K.etat.p[k]=2}garder()})})
}
//@@ recueil.js
'use strict'
// Le recueil. Le livre de recettes : à gauche, le feuillet de celui qui l'a donnée, dans sa main et avec ses taches, et le portrait du plat ; à droite, ce qu'il faut, ce que l'on a déjà, et les gestes.
// Les pages que l'on n'a pas encore sont blanches : elles disent seulement qui les tient.
//   fourneaux12.ouvrir(k)   ouvre le livre, à la page k ou là où on l'a laissé         fourneaux12.sommaire()   la liste
{
 const K=fourneaux12,C=courrier12,RC=recettes12,dom=typeof document.createElement==='function'&&!!document.body
 // Sept petits dessins à l'encre, un par geste.
 const encre13={coupe:'<path d="M3.500 14.500 15 3c3.200 2.600 2.400 7.600-1.600 9.900-2.700 1.500-6 1.700-9.900 1.600Z"/><path d="m5.800 14.600-2.300 5.200M16.500 20h-9"/>',petrit:'<path d="M3.500 17.500c0-5 3.700-8 8.500-8s8.500 3 8.500 8c0 1.600-17 1.600-17 0Z"/><path d="M8.300 9.900C7.900 7 8.600 4.800 10 3.400M13.800 9.500c.1-2.700 1-4.700 2.600-5.900M9 14.500c1.700 1.300 4.300 1.300 6 0"/>',remue:'<path d="M3.500 10.500h17c0 5.900-3 9-8.500 9s-8.500-3.100-8.500-9Z"/><path d="M10.800 10.300 17.200 2.500M7.800 6.800c-1.300-1.300.8-2.300-.4-3.900M12 14.800c1.600 1.300 3.500 1 4.600-.5"/>',sale:'<path d="M8.300 9.300c-3 2-4.300 9.700-1.800 10.700h11c2.500-1 1.200-8.700-1.800-10.700Z"/><path d="M8.300 9.300c-.7-2.300.5-3.300 3.700-3.300s4.400 1 3.700 3.300"/><path d="M12 2.500v.1M9 3.300v.1M15 3.300v.1M10.500 14.500h3M12 13v3"/>',saute:'<path d="M2.500 14.500h13.500c-.6 3.200-2.800 4.800-6.700 4.800s-6.200-1.600-6.800-4.800ZM16 15.500l5.500-2.300"/><path d="M4.500 9c2.300-3.600 7.300-4.500 10.500-2.200M15.400 3.700l-.3 3.200-3.200-.2"/>',dore:'<path d="M3.500 20v-8.500C3.500 6.800 7 3.500 12 3.500s8.500 3.300 8.500 8V20Z"/><path d="M7.500 20c-.3-3 1.500-3.800 1.700-6.200 1.500.9 1.900 1.900 1.800 3 .9-.9 1.400-2.200 1.200-3.900 2.700 1.700 4.600 4.300 4.100 7.100"/>',dresse:'<path d="M2.800 16.500c2.500 3.300 15.900 3.300 18.400 0"/><path d="M5.500 14.500c1.200-3 3.500-4.500 6.500-4.500s5.300 1.500 6.500 4.500M12 10V2.800l5 1.700-5 1.900"/>'},icone=k=>{const s=make('i','geste13');s.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+encre13[k]+'</svg>';return s}
 K.icone=icone
 const etoiles=(n,cls='')=>{const e=make('span','etoiles13c '+cls);e.setAttribute('role','img');e.setAttribute('aria-label',n?n+' étoile'+(n>1?'s':'')+' sur 3':'Jamais faite');for(let i=0;i<3;i++)e.append(make('i',i<n?'oui13':''));return e}
 const taches=['beurre','farine','tasse','miettes','confiture','eau'],papier=id=>{const o=typeof plis12==='object'&&Object.values(plis12).find(q=>q.de===id&&q.papier);return o?.papier||'cahier'}
 let ou=null,livre=null,sens=1;const connues=()=>Object.keys(RC).filter(K.connue)
 // ---- Le sommaire : à gauche, ce que l'on sait faire ; à droite, ceux qui tiennent encore une page, un visage chacun ---------------------------------
 const ligne=k=>{const o=RC[k],b=button('',()=>aller(k,1),'ligne13'+(K.manque(k).length?' court13':'')),q=make('span','');q.append(make('strong','',o.nom),K.etat.m[k]?etoiles(K.etat.m[k],'mini13c'):make('small','',K.manque(k).length?'Il manque un ingrédient':'À essayer'));b.append(K.photo(k),q);if(K.etat.p[k])b.append(make('em','',K.etat.p[k]+(K.etat.p[k]>1?' prêts':' prêt')));return b}
 const visage13=(k,dit)=>{const o=RC[k],b=button('',()=>{foley(900,600,.05,.05);for(const q of b.parentNode.children)q.classList.toggle('la13',q===b);dit.textContent=C.fr(K.indice(k))+'.'},'gens13');b.append(o.de!=='ville'&&typeof photo7==='function'?photo7(o.de):C.cire('ville'));b.setAttribute('aria-label',K.indice(k));return b}
 const sommaire=()=>{ou=null;const L=Object.keys(RC),S=L.filter(K.connue),V=L.filter(k=>!K.connue(k)),n=S.length,g=make('section','page13 g13'),d=make('section','page13 d13'),A=make('div','liste13'),haut=make('header','tete13c'),coupe=V.length>16||n<8?n:Math.ceil(n/2)
  haut.append(make('h2','','Livre de recettes'),make('p','',V.length?n+' page'+(n>1?'s':'')+' écrite'+(n>1?'s':'')+' sur '+L.length:'Il est plein comme un œuf.'));A.append(...S.slice(0,coupe).map(ligne));g.append(haut,A)
  if(coupe<n){const B=make('div','liste13');B.append(...S.slice(coupe).map(ligne));d.append(B)}
  if(V.length){const dit=make('p','dit13','À deux cœurs, chacun te confie la sienne.'),G=make('div','foule13');G.append(...V.map(k=>visage13(k,dit)));d.append(make('h3','','Les pages blanches'),dit,G)}
  poser(g,d);C.actes([['Refermer',()=>C.fermer()]],false)}
 // ---- Une recette ------------------------------------------------------------------------------------------------------------------------------------
 const fiche=k=>{const o=RC[k],i0=Object.keys(RC).indexOf(k),r=dice(i0*13+5),M=K.manque(k),g=make('section','page13 g13'),d=make('section','page13 d13'),qui=o.de==='ville'?'Toute la place':K.nomDe(o.de)
  // À gauche : le plat, et le feuillet collé de travers.
  const vue=make('figure','plat13');vue.append(K.photo(k));const mot=make('div','note13 p-'+papier(o.de)+' m-'+(o.de==='ville'?'ville':o.de)),tete=make('div','de13');mot.style.setProperty('--tour',r(-1.8,1.8).toFixed(2)+'deg');if(o.de!=='ville'&&typeof photo7==='function')tete.append(photo7(o.de));else tete.append(C.cire('ville'));const qq=make('span','');qq.append(make('small','','De la part de'),make('b','',qui));tete.append(qq);mot.append(tete,make('p','',C.fr(o.note.replace(/\*/g,''))));g.append(vue,mot)
  for(let i=0;i<2;i++){const e=make('i','tache12 t-'+taches[(i0*3+i*2)%taches.length]);e.style.cssText=`left:${r(8,92).toFixed(0)}%;top:${(i?r(62,95):r(4,30)).toFixed(0)}%;--t:17px;--s:${r(.7,1.25).toFixed(2)};--r:${r(360).toFixed(0)}deg;opacity:.8`;(i?d:g).prepend(e)}
  // À droite : le nom, les étoiles, ce qu'il faut, les gestes.
  const n=K.etat.n[k]||0,p9=K.etat.p[k]||0,ing=make('ul','ing13');for(const [i,q] of Object.entries(o.ing)){const j=K.avoir(i),ok=j>=q,e=make('li',ok?'ok13':'non13c');e.append(make('b','',K.dire(i,q)),make('span','',ok?'Tu en as '+j:(j?'Tu en as '+j+', ':'')+K.lieu(i)));ing.append(e)}{const e=make('li','ok13');e.append(make('b','','Au placard'),make('span','',C.fr(o.placard)));ing.append(e)}
  const gestes=make('ol','gestes13');for(const q of o.pas){const e=make('li','');e.append(icone(q),make('span','',K.gestes[q].nom));gestes.append(e)}
  const L=o.pour&&liens12[o.pour[0]],su=o.pour&&C.etat.g[o.pour[0]]?.u,aime=o.pour?make('p','aime13',C.fr(su?K.nomDe(o.pour[0])+' en raffole.':'Quelqu’un, en ville, en rêve la nuit.')):null
  d.append(make('h2','',o.nom),etoiles(K.etat.m[k]||0),make('small','fois13',n?'Faite '+n+' fois':'Jamais faite'),make('h3','','Il faut'),ing,make('h3','','Les gestes'),gestes,...(aime?[aime]:[]))
  if(p9){const e=make('div','prets13');e.append(make('span','',p9>1?p9+' sont prêts':'Un est prêt'),button('Manger',()=>{C.fermer();K.manger(k)}),button('Sur ma table',()=>{C.fermer();K.poser(k)}));d.append(e)}
  poser(g,d);C.actes([[M.length?'Il manque quelque chose':'Au travail',()=>{if(M.length)return;C.fermer();K.cuisiner(k)}],['Sommaire',()=>{sens=-1;sommaire()}]]);const go=ouverte()?.querySelector('.actes12 button');if(go&&M.length)go.disabled=true}
 const ouverte=()=>document.querySelector('#pli12')
 const poser=(g,d)=>{const L=connues(),i=L.indexOf(ou),b=livre;b.querySelectorAll('.page13').forEach(e=>e.remove());b.classList.toggle('sommaire13',!ou);b.prepend(g,d);(sens>0?d:g).classList.add('tourne13c');const [av,ap]=b.coins;av.hidden=!ou;ap.hidden=!L.length;av.setAttribute('aria-label',i>0?'Page d’avant':'Sommaire');ap.setAttribute('aria-label',ou&&i===L.length-1?'Sommaire':'Page suivante');b.scrollTop=0}
 const aller=(k,s=1)=>{sens=s;ou=k;foley(1300,700,.10,.08);if(k){K.etat.r[k]=1;K.garder();fiche(k)}else sommaire()},feuilleter=s=>{const L=connues(),i=L.indexOf(ou),j=ou?i+s:s>0?0:L.length-1;aller(L[j]||null,s)}
 K.ouvrir=(k=null)=>{if(K.jeu||!dom)return;const premiere=!K.etat.l;for(const q in RC)if(K.connue(q))K.etat.r[q]=1;K.etat.l=1;K.garder();const v=C.ecran('livre13e','Livre de recettes');livre=make('div','livre13');livre.append(make('i','cuir13'));const av=button('',()=>feuilleter(-1),'coin13 av13c'),ap=button('',()=>feuilleter(1),'coin13 ap13c');livre.coins=[av,ap];livre.append(av,ap);v.append(livre)
  // Le doigt tourne la page.
  let x0=null;livre.addEventListener?.('pointerdown',e=>{x0=[e.clientX,e.clientY]});livre.addEventListener?.('pointerup',e=>{if(!x0)return;const dx=e.clientX-x0[0],dy=e.clientY-x0[1];x0=null;if(abs(dx)>60&&abs(dx)>abs(dy)*1.8)feuilleter(dx<0?1:-1)})
  k=k&&K.connue(k)?k:ou&&K.connue(ou)?ou:null;if(k)aller(k);else{sens=1;sommaire()}if(premiere)say('Coincé derrière la marmite : un vieux livre de recettes',3)}
 K.sommaire=()=>sommaire();K.feuilleter=feuilleter;K.page=()=>ou
 if(dom)document.addEventListener('keydown',e=>{if(!livre?.isConnected||!['ArrowLeft','ArrowRight'].includes(e.code))return;e.preventDefault();e.stopImmediatePropagation();feuilleter(e.code==='ArrowRight'?1:-1)},true)
}
//@@ commis.js
'use strict'
// Le commis. Chez quelqu'un que l'on connaît bien (deux cœurs), on cuisine à deux : sa recette, ses ingrédients, son grain de sel. On goûte ensemble, ou l'on emporte le plat.
// Rien à payer, rien à perdre ; une fois par jour, cuisiner avec lui resserre l'amitié. La place se cherche comme pour le dîner (tablee.js), et tout repart ensuite.
//   fourneaux12.avec(n)       peut-on cuisiner avec lui, ici et maintenant ?       fourneaux12.proposer(n)   il répond, et l'on commence
{
 const K=fourneaux12,C=courrier12,RC=recettes12
 // Ce qu'il dit quand on le lui propose, puis quand c'est prêt.
 const mots13=K.mots={
  colas:['Tu tombes bien, j’ai une carotte qui s’ennuie.','*Il goûte. Il se tait. Colas, qui se tait !* … C’est elle. C’est tout à fait elle.'],
  ysee:['Le ciel est couvert. Cuisinons la lune nous-mêmes.','Ronde. Presque. *Elle la regarde à la loupe.* Un cratère. C’est parfait.'],
  garde1:['J’ai onze minutes. Le pain perdu en prend dix. *Elle retrousse ses manches, au garde-à-vous.*','Dix minutes pile. *Elle savoure la onzième.*'],
  sibylle:['Lave tes mains. Le crocodile regarde.','*Trois minutes de silence. Elle compte.* Voilà. Il ne reste plus un souci dans la pièce.'],
  martin:['Tu… tu veux bien m’aider ? Orage a déjà… sorti son assiette.','*Il rougit jusqu’aux oreilles.* C’est la première fois qu’on… cuisine à deux. Enfin, à trois.'],
  goulven:['… *Il te tend le chou.*','*Il mange. Il hoche la tête. Deux fois.*'],
  bertrande:['Prends la cuillère. Moi, je m’assois. C’est la première fois aujourd’hui.','*Elle n’a pas remué. Elle a regardé.* C’est agréable, quand c’est les autres.'],
  thibaud:['Si Colas passe, on dira que c’est de la soupe.','*Il ferme les yeux.* Je ne sens rien. Mais je t’entends sourire.'],
  aldric:['On va le recoudre ensemble. Passe-moi le fil rouge. … Celui-là. Oui. Le rouge.','Pas un point qui dépasse. *Le fil est vert. Il est très fier.*'],
  jehanne:['Le plat penche. C’est exprès. Enfin, presque.','*Elle racle le fond.* On a fait une croûte solide. On pourrait bâtir dessus.'],
  basile:['Chut. *La Générale ouvre un œil.* Elle te surveille. C’est bon signe.','*La Générale a compté les graines. Il en manque deux. Elle regarde Basile.*'],
  aubry:['On pétrit, puis la pâte se repose, puis moi je me reZZZ… Hein ? Oui ! La farine !','*Il a dormi debout pendant la cuisson.* J’ai rêvé de ce pain. Il était moins bon.'],
  clarisse:['Cuisiner à deux : article sept. Autorisé. Encouragé, même.','*Elle tamponne la pomme.* Conforme. *Elle en reprend une, hors procès-verbal.*'],
  nine:['Viens, je ne dirai à personne que tu épluches de travers. *Elle le dit déjà par la fenêtre.*','Ça, tu vois, je vais le répéter à tout le monde.'],
  milo:['Moi, je fais les moitiés ! *Il a déjà de la fraise sur la casserole.*','*Il coupe. La plus grosse moitié est pour toi.* … C’est la paix.'],
  brune:['Une lame, une planche. Montre-moi ta garde. *Elle te tend une fraise.*','Belle main. *Elle pleure.* C’est le poivre.'],
  lison:['Moustique, PAS sur la planche ! … Bon. Moustique aide.','Fin du chapitre mille. *Elle te met de la confiture sur le nez.* Chapitre mille un !'],
  perrine:['Un tablier, vite, vite ! On chante en pétrissant, sinon elle boude.','*Elle goûte. Elle te serre très fort. Il y a de la farine partout.* Je t’engage !'],
  garde2:['J’ai rêvé que tu venais m’aider. *Il bat les œufs, les yeux fermés.* Et te voilà.','C’était exactement comme ça, dans mon rêve. Sauf la fin : il y en avait pour deux.'],
  rozenn:['TU TOMBES BIEN ! TIENS LA SARDINE ! … *Elle baisse la voix.* Pas si fort, elle écoute.','*Elle goûte. Elle ouvre la bouche pour crier. Rien ne sort.* … C’est bon.'],
  safiya:['Quatre cent neuvième histoire : un chevalier entra dans une cuisine. Tu coupes, je raconte.','… Et ils mangèrent l’histoire. *Elle te laisse la dernière datte.*'],
  ondine:['Derrière mon comptoir ? Personne n’y passe. *Elle se pousse.* Allez, viens.','*Elle la pointe sur toi, puis mord dedans.* Touché.'],
  groslouis:['Faut une grande cuillère. *Il te tend la sienne. C’est une rame.*','*La cuillère tient debout. Il applaudit du bout des doigts, pour ne rien casser.*'],
  tibere:['« Ce soir-là, ils écrivirent à quatre mains. » Passe-moi le A.','*Il lit la marmite.* Il y a une faute. *Il la mange.* Il n’y en a plus.'],
  guilhem:['Le caillou est à moi. L’eau aussi. Le feu… on partage les frais ? *Il rit. Il ne plaisante pas.*','Pour toi, c’est gratuit. *Il a l’air surpris de l’avoir dit.*'],
  aubin:['OYEZ ! ON CUISINE ! *Tout bas :* J’avais envie de l’annoncer à quelqu’un.','*Il se racle la gorge.* MA VOIX EST REVENUE ! *Tout bas :* Merci.'],
  anselme:['De mon temps, on pressait dix tonneaux d’une main. *Il te laisse la pomme.*','Tu vois ce verre ? Demain, ce sera un tonneau. *Il trinque.*'],
  mahaut:['Une pincée, pas plus. La lavande me fait… me fait… *Elle attend.* Non. Rien. Continue.','*Elle en croque un.* C’est déliciATCHOUM. … Il en restait douze.'],
  isaure:['Ils se tiennent droits, ou ils ne sortent pas du four. *Elle parle aux biscuits.*','*Elle les passe en revue.* Celui-ci te ressemble. On ne le mange pas.'],
  maelle:['Pas d’œufs, pas de beurre, pas de pitié. *Elle te tend la farine.*','*Elle frappe le biscuit contre la table. La table gémit.* Il est prêt à partir.'],
  yann:['C’est… c’est comme broder. Une boucle, un tour. *Il te montre. Ses mains savent.*','*Il regarde les deux plateaux.* On ne sait plus lesquels sont les tiens. *Il sourit.*'],
  garin:['Hm. *Il te tend un tablier. Il en a deux. Il en a toujours eu deux.*','*Il lit sa gaufre. Il la referme.* C’est bien. … Reviens.'],
  florimond:['Il faut que ça fonde et que ça… fonde. Non. Que ça gronde ? Aide-moi.','Ronde, blonde, profonde… *Il avale la rime.* Elle était très bonne.']}
 // Pendant que l'on cuisine, un mot par geste, à voix basse.
 const conseils13={coupe:['Doucement. Les doigts repoussent mal.','Tchac, tchac. C’est ça.'],petrit:['Elle est vivante. Parle-lui.','Appuie là où ça résiste.'],remue:['Toujours dans le même sens. Sinon, elle s’embrouille.','Écoute. Elle chante.'],saute:['Tout est dans le poignet.','Vise la poutre !'],dore:['On n’ouvre pas. On regarde.','Ça sent déjà bon, non ?'],dresse:['Fais-lui une beauté.','La dernière touche, c’est la tienne.']}
 const siens=id=>Object.keys(RC).filter(k=>RC[k].de===id),lequel=id=>siens(id).sort((p,q)=>(K.etat.n[p]||0)-(K.etat.n[q]||0))[0]
 K.avec=n=>!!n&&!C.dort()&&!!mots13[n.id]&&!!roomNow&&!roomNow.dehors&&!!C.chezLui?.(n)&&coeurs12(n.id)>=2&&!!lequel(n.id)&&!R.software&&layered&&!!tablee13.place(roomNow,2)
 K.proposer=n=>{const k=lequel(n.id);if(!k)return false;dit7(n,dore7(mots13[n.id][0]),[['Au travail !',()=>{hush();commencer(n,k)}],['Une autre fois',()=>menu7(n,'…')]]);return true}
 // Une ligne de plus quand on discute chez lui.
 {const avant=menu7;menu7=function(n,texte){avant(n,texte);if(!speech?.options?.length||!K.avec(n))return;const o=[...speech.options];o.splice(-1,0,['On cuisine ensemble ?',()=>K.proposer(n)]);dit7(n,texte,o)}}
 // Il se tient à côté de toi : une main sur le plan, l'autre sur la hanche ; il regarde ce que tu fais, il montre, il applaudit.
 metiers.commis13=(Q,n,T9)=>{const s=n.cote13||1,u=cadence(T9,7.5),m=ease(clamp((u-.55)/.08))*(1-ease(clamp((u-.80)/.08))),pose=(i,x,y,z)=>i>0?mainD(Q,x,y,z):mainG(Q,x,y,z);fixes?.(Q,0);pose(s,s*.20,.83,-.36);pose(-s,mix(-s*.30,-s*.02,m),mix(.86,1.10,m),mix(-.02,-.38,m));coudes(Q,.9,-.25,.35);Q.try=s*(.42+.12*sin(T9*.7));Q.trx=-.16+.05*sin(T9*1.1);Q.urx=-.07-.03*m;Q.sourcil=.35+.3*m;Q.bouche=.05+.22*m*abs(sin(T9*8))}
 metiers.goute13=(Q,n,T9)=>{const s=n.cote13||1,k=ease(clamp(T9/.5))*(1-ease(clamp((T9-1.6)/.5)));fixes?.(Q,0);mainD(Q,mix(.24,.05,k),mix(.90,1.14,k),mix(-.30,-.28,k));mainG(Q,-.20,.84,-.34);coudes(Q,1,-.3,.35);Q.try=s*.30*(1-k);Q.trx=.05*k-.1*(1-k);Q.clin=max(Q.clin,T9>.8&&T9<1.8?1:0);Q.bouche=T9>.45&&T9<.8?.45:.08+(T9>.8&&T9<2?.16*abs(sin(T9*9)):0);Q.sourcil=.6*k}
 const garde=['x','z','h','turn','haut','fixe','assis','siege','pieds','action','T0','fin','absent','voile','but','cible','phaseBut','glisse','cause','couche','wave','sourire','prises']
 const commencer=(n,k)=>veil(()=>{const r=roomNow,P=r&&(tablee13.place(r,3)||tablee13.place(r,2));if(!P){hush();say('Il n’y a pas la place de cuisiner ici',2.4);return}
  const avant=Object.fromEntries(garde.map(q=>[q,n[q]])),jour=n.jour&&{dort:n.jour.dort,p:n.jour.p,rang:n.jour.rang,fixe:n.jour.fixe},porte=r.porte?.but;if(n.cause&&typeof finit==='function')finit(n.cause)
  const H={id:n.id,n,t:0,mot:()=>K.nomDe(n.id)+' retrousse ses manches pour la vaisselle.',pas(g){const L=conseils13[g];if(L)later(()=>{if(K.jeu?.hote===H&&K.jeu.pas[K.jeu.i]===g&&K.jeu.g?.t===undefined)K.jeu.mot=['« '+L[floor(rand()*L.length)]+' »',2.4]},900);if(g==='sale'){n.action='goute13';n.T0=n.T||0}else n.action='commis13'},
   actes:(k,e,agir)=>[['On goûte !',agir(()=>ensemble(n,k))],['Je l’emporte',agir(()=>{aimer(n);dit7(n,dore7(mots13[n.id][1]),[['Merci',hush]])})]],
   fin(){H.fini=true;D13=null;Object.assign(n,avant,{wave:0}); // celui qui dormait se recouche
    n.P&&(n.P.assis=avant.assis?1:0);if(n.jour&&jour){Object.assign(n.jour,jour);n.jour.pose9=null;n.jour.va=null;if(n.jour.solide){n.jour.solide.x=n.x;n.jour.solide.z=n.z}}if(typeof rangs==='object')rangs.n=-1;if(r.porte&&porte!==undefined)r.porte.but=porte}}
  Object.assign(n,{absent:false,voile:1,haut:0,fixe:true,assis:false,siege:0,pieds:null,but:null,cible:null,phaseBut:null,glisse:null,cause:null,vx:0,vz:0,reel:0,action:'commis13',couche:null,wave:0,prises:[true,true],T0:n.T||0});if(n.P)n.P.assis=0;if(n.jour)Object.assign(n.jour,{pose9:null,va:null,dort:false});D13={n,P,H,x:0}
  const c=foyers[foyerDe(n.id)]?.c??({taverne:0xa03c33,boulangerie:0xd98a2c,apothicaire:0x2f7f6a})[r.k]??0x2f6f8f;if(!K.cuisiner(k,{hote:H,lieu:{x:P.x,z:P.z,ry:PI,r,hote:n,c}})){H.fin();return}suivre(1)})
 let D13=null;const suivre=d=>{const o=D13;if(!o||!K.jeu||o.H.fini)return;const S=fournil13.la(),st=S?.station,moi=st==='sale'&&S.ou?S.ou.moi:null,but=moi!==null?moi>.2?moi-.72:moi+.74:st==='coupe'||st==='petrit'?-.30:st==='remue'||st==='sale'||st==='saute'||st==='dore'?.34:.74,v=clamp((but-o.x),-d*1.1,d*1.1);o.x+=d>=1?but-o.x:v;const n=o.n;n.cote13=but<0?-1:1;n.x=o.P.x-o.x;n.z=o.P.z-.05;n.h=PI-(but<0?-1:1)*.22;n.turn=n.h;n.reel=abs(v)/max(d,1e-3);n.auJoueur=0;if(n.jour?.solide){n.jour.solide.x=n.x;n.jour.solide.z=n.z+9}}
 {const v0=vieDuJour;vieDuJour=function(n,d){if(D13&&D13.n===n){suivre(d);return true}return v0(n,d)}}
 // Une fois par jour, cela compte pour l'amitié.
 const aimer=n=>{const h=K.etat.h??={};if(h[n.id]===jour7())return;h[n.id]=jour7();K.garder();C.aimer(n.id,3)}
 // On goûte ensemble : à table s'il y a du bouillon et de la place, sinon debout, chacun sa part.
 const ensemble=(n,k)=>{const mot=mots13[n.id][1],fin=()=>{aimer(n);signal('cuisine',{k,ensemble:n.id})};if(RC[k].bol&&tablee13.diner(n,mot,()=>fin(),{plat:k})){K.moins(k);return}C.scene(n,mot,()=>{fin();K.manger(k)},{mot:'Bon appétit !'})}
 K.lignes=mots13
}
//@@ placard.js
'use strict'
// Les plats à portée de main. Ce que l'on a cuisiné attend sur la desserte, près du feu : on le voit en entrant, on s'approche, on touche un plat, et le chevalier le prend sur ses deux paumes ouvertes. Il le mange, le met sur la table, ou le repose.
// En ville, les mêmes plats sont dans la besace, avant le pain et les pommes. Le meuble est dans desserte.js, les plats faits dans K.etat.p (fourneaux.js), les mains dans mains.js.
//   placard27.liste()      les plats que l'on a, du plus récent au plus ancien
//   placard27.installer()  la desserte trouve sa place au mur, une seule fois ; on la déplace ensuite où l'on veut
//   placard27.ouvrir(k)    l'œil s'approche ; k : un plat déjà choisi
//   placard27.choisir(k) · reposer() · manger() · attabler() · fermer()
const placard27={on:true,jeu:null,pose:[1.46,-.40,1.25],vue:[[.32,2.14,-2.30,.46,1.50,-.20],[1.02,1.66,-2.62,.72,1.24,-.45]],debout:[[.10,2.06,-4.10,.04,1.16,-.20],[1.50,1.62,-3.35,1.46,.80,-.45]]} // vue : d'où l'on regarde et ce que l'on regarde, devant la desserte puis le plat en main ; debout : les mêmes sur un écran tenu debout, la desserte entière puis lui, au-dessus de la carte
{
 const D=placard27,K=fourneaux12,RC=recettes12,G9=desserte27,dom=typeof document==='object'&&!!document.body&&typeof document.body.append==='function'&&typeof document.createElement==='function'&&!!document.createElement('div').append
 if(dom&&typeof depart==='object')depart.quand(()=>{if(typeof manette==='object')manette.plans.unshift(()=>S?.k&&S.but&&S.u>.6?S.cadre:null)}) // le plat dans les mains, on choisit à la manette
 const {exp}=Math,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler(),MA=typeof mains27==='object'?mains27:null,chezSoi=()=>roomNow===rooms.logis&&!(typeof visite==='object'&&visite.active)
 const meuble=()=>nid.pose.find(o=>o.k==='desserte27'),liste=D.liste=()=>Object.keys(K.etat.p).filter(k=>RC[k]&&K.etat.p[k]>0).reverse()
 // Un point du meuble, rendu à la ville : x le long du mur, z vers la salle.
 const ici=(o,x,z)=>{const c=cos(o.h),s=sin(o.h);return {x:home.x+o.x+x*c+z*s,z:home.z+o.z-x*s+z*c}}
 // Vu d'en haut : ce trait bute-t-il sur l'âtre, un coffre, le lit ? perdu : combien de points de la desserte, ou de lui, l'œil perd de là.
 const bute=(p,e,F)=>F.some(q=>{let u=0,v=1;for(const [x,y,c,r] of [[p.x,e.x,q.x,q.w],[p.z,e.z,q.z,q.d]]){const d=y-x;if(abs(d)<1e-6){if(abs(x-c)>r)return false;continue}const i=(c-r-x)/d,j=(c+r-x)/d;u=max(u,min(i,j));v=min(v,max(i,j))}return u<v})
 const fixes=()=>solids.filter(q=>q.w&&q.w<3&&q.d<3&&abs(q.x-home.x)<home.w/2&&abs(q.z-home.z)<home.d/2&&!nidSolid.includes(q)).map(q=>({x:q.x,z:q.z,w:q.w+.16,d:q.d+.16})),perdu=(o,x,z,c,F,seul)=>{const e=ici(o,x,z);let n=bute(ici(o,c*D.pose[0],D.pose[1]),e,F)?2:0;if(!seul)for(let k=-6;k<=6;k++)if(bute(ici(o,k*.15,-.25),e,F))n+=.4;return n}
 const debout27=()=>clamp((1.15-(camera.aspect||1.6))/.6),vue27=i=>{const k=debout27();return D.vue[i].map((v,j)=>mix(v,D.debout[i][j],k))}
 // L'œil se décale, le moins possible, jusqu'à tout voir.
 const pas27=(o,c,v,F,seul)=>{let mieux=[0,0],note=1e9;for(const dz of seul?[0,.35,.7]:[0])for(const dx of [0,.35,-.35,.7,-.7,1.05,-1.05]){const n=perdu(o,(v[0]+dx)*c,v[2]+dz,c,F,seul)+.22*abs(dx)+.30*dz;if(n<note-1e-9){note=n;mieux=[dx,dz]}}return mieux}
 // ---- Sa place : au mur du levant, le plus près possible du feu ; sinon au couchant ; sinon où elle tient. -------------------------------------------------------------------------
 D.installer=()=>{if(meuble()||nid.stock.desserte27>0||!liste().length||!rooms.logis?.cotes||typeof placeMur9!=='function')return false
  const o={k:'desserte27',x:0,z:0,h:0,y:1.4},F=fixes();let mieux=null,note=9;for(const c of ['est','ouest']){if(!cotesDe9(home).includes(c))continue;const m=relever9(home,c),e=m.len/2;for(let u=-e;u<=e;u+=.05){poseMur9(o,home,c,u);o.y=hauteur9(o,home,c,m);if(!tientMur9(o,home,m))continue;const n=hypot(o.x-4.6,o.z-1.7)+abs(o.y-1.40)*3+min(...[1,-1].map(q=>perdu(o,D.vue[0][0]*q,D.vue[0][2],q,F)))*.5;if(n<note){note=n;mieux={...o}}}}
  if(!mieux){const r=nidR;nidR=home;mieux=placeMur9('desserte27',home);nidR=r}if(!mieux){nid.stock.desserte27=1;nidSave();return false}nid.pose.push(mieux);nidSave();return mieux}
 // ---- La vaisselle : un plat par place, sculpté une fois et gardé ; il revient quand les meubles se refont. ----------------------------------------------------------------------------
 const formes=new Map(),forme=k=>{let m=formes.get(k);if(!m){const M=metier9(),g=new T.Group();RC[k].table(M);m=M.build(g,{cast:true});g.remove(m);m.geometry.computeBoundingSphere?.();formes.set(k,m)}return m}
 let garnie='',pose=[]
 const socle=()=>nidMeshes.find(g=>g.userData.nid?.k==='desserte27'&&g.parent)
 const vetir=D.vetir=()=>{const s=chezSoi()&&socle(),L=s?liste().slice(0,G9.places.length):[],cle=s?s.uuid+L.join():'';if(cle===garnie)return;garnie=cle;for(const p of pose)p.g.removeFromParent();pose=[];if(!s)return
  L.forEach((k,i)=>{const g=group(s,...G9.places[i]);g.add(forme(k));g.scale.setScalar(G9.echelle);g.rotation.y=.35*sin(i*2.1);g.userData.scenery=true;pose.push({k,g,i})})} // tout de suite : on entre derrière le voile, et un plat de plus ne coûte presque rien
 // La desserte avance à hauteur de tête : on ne passe pas dessous.
 {const f=nidBuild;nidBuild=function(...x){const r=f.apply(this,x),o=nidR===home&&den&&builtTown&&meuble();if(o){const n=solids.length,[w,e]=G9.creux,p=ici(o,0,-e/2),c=abs(sin(o.h))>.5;wall(p.x,p.z,c?e:w,c?w:e,false);nidSolid.push(...solids.slice(n))}garnie='';if(placard27.on)later(vetir,30);return r}}
 // ---- S'approcher ----------------------------------------------------------------------------------------------------------------------------------------------------------------
 const porte={id:'desserte27',name:'Tes plats',get x(){const o=chezSoi()&&!D.jeu&&liste().length&&meuble();return o?ici(o,0,-1.02).x:-999},get z(){const o=meuble();return o?ici(o,0,-1.02).z:-999},facing:0,inside:true,reach:.86,open(){D.ouvrir()}};doors.push(porte);D.porte=porte
 const cadreDe=()=>D.jeu?.cadre,texte=(e,s)=>{e.textContent=s;e.hidden=!s}
 let S=null
 // Ce qui se tient entre l'œil et la desserte, ou devant lui, s'efface le temps de choisir ; tout revient en partant.
 const caches=[],boite=new T.Box3(),trait=new T.Ray(),revenir=()=>{for(const g of caches.splice(0))g.visible=true}
 const degager=()=>{const s=S,o=s.o,W=(x,y,z)=>{const e=ici(o,x,z),q=toWorld(e.x,e.z);return V(q.x,y,q.z)},yeux=[0,1].map(i=>{const v=vue27(i);return W((v[0]+s.dec[i][0])*s.cote,v[1],v[2]+s.dec[i][1])}),buts=[]
  for(const x of [-.9,-.3,.3,.9])for(const y of [1.25,1.7,2.15])buts.push(W(x,y,-.25));for(const y of [.35,.8,1.5,1.9])buts.push(W(s.cote*D.pose[0],y,D.pose[1]))
  const gene=e=>boite.containsPoint(e)||buts.some(p=>{trait.origin.copy(e);const d=trait.direction.subVectors(p,e).length();trait.direction.divideScalar(d);const h=trait.intersectBox(boite,v1);return h&&h.distanceTo(e)<d-.12})
  for(const g of nidMeshes){const q=g.userData.nid;if(!q||q===o||!g.visible||['mur','plafond','tapis'].includes(nidGoods[q.k]?.kind))continue;boite.setFromObject(g);if(yeux.some(gene)){g.visible=false;caches.push(g)}}}
 D.ouvrir=(k=null)=>{const o=meuble();if(S||pastime||sheet||speech||!chezSoi()||!o||!liste().length)return false;hush();if(a.ride)dismount(a);clearInput();held=false
  // Il se met du côté où il y a la place, tourné vers l'œil, l'épaule contre la desserte.
  const place=c=>ici(o,c*D.pose[0],D.pose[1]),libre=p=>abs(p.x-home.x)<home.w/2-.45&&abs(p.z-home.z)<home.d/2-.45&&!solids.some(q=>q.w?abs(p.x-q.x)<q.w+.30&&abs(p.z-q.z)<q.d+.30:hypot(p.x-q.x,p.z-q.z)<(q.r||0)+.30),cote=libre(place(1))?1:libre(place(-1))?-1:1
  S=D.jeu={t:0,k:null,u:0,but:0,o,cote,moi:place(cote),de:{x:a.x,z:a.z,h:a.h,yaw,pitch,ici:here},cam:null,vise:0,pousse:0,plat:null,mains:[0,1].map(()=>({P:V(),D:V(0,1,0),vers:V(0,0,-1),y:V(0,.45,.9),O:V(),Q:new T.Quaternion(),O1:V(),Q1:new T.Quaternion(),geste:'plat',plie:.8,paume:true,libre:false,la:false})),avant:held}
  pastime={kind:'desserte27',label:'',step:suivre,key(q){if(q==='leave')D.fermer();else if(q==='act')S.k?D.manger():D.choisir(liste()[S.vise]||liste()[0])},oeil,end(){D.fermer(true)}};hudKey='';{const F=fixes();S.dec=[pas27(o,S.cote,vue27(0),F),pas27(o,S.cote,vue27(1),F,true)]}degager();vetir();afficher();foley(700,1300,.05,.05);if(k)D.choisir(k);return true}
 D.choisir=k=>{if(!S||S.k||S.but)return false;const p=pose.find(p=>p.k===k);if(!p)return false;S.k=k;S.but=1;S.u=0;S.plat=p;p.g.updateWorldMatrix(true,false);S.o0=p.g.getWorldPosition(V());S.q0=p.g.getWorldQuaternion(new T.Quaternion());MA?.prendre(a);for(const q of S.mains)q.la=false;world.attach?.(p.g);foley(900,1700,.07,.06);tone(523,659,.10,'triangle',.05);afficher();return true}
 D.reposer=()=>{if(!S?.k||!S.but)return false;S.but=0;foley(700,400,.05,.05);afficher();return true}
 const finir=quoi=>{const k=S?.k;if(!k)return;S.garde=true;D.fermer();quoi(k)}
 D.manger=()=>finir(k=>K.manger(k));D.attabler=()=>finir(k=>K.poser(k))
 D.fermer=()=>{if(!S)return;const q=S;S=D.jeu=null;revenir();if(q.plat){q.plat.g.removeFromParent();garnie=''}MA?.lacher(a);a.mise9=null;a.mine9=null;if(pastime?.kind==='desserte27')pastime=null;hudKey='';document.body?.classList?.toggle?.('cuisine12c',false);q.cadre?.remove();vetir();yaw=q.de.yaw;pitch=q.de.pitch;for(const l of a.legs||[]){l.px=null;l.swing=null}a.cape?.reset?.()}
 // ---- Chaque image -----------------------------------------------------------------------------------------------------------------------------------------------------------------
 const lisse=(x,but,k,d)=>x+(but-x)*(1-exp(-k*d))
 const suivre=d=>{if(!S)return;const s=S;s.t+=d;if(!chezSoi()||!liste().length){D.fermer();return}
  const w=toWorld(s.moi.x,s.moi.z),k9=1-exp(-9*d);a.x+=(w.x-a.x)*k9;a.z+=(w.z-a.z)*k9;a.prevX=a.x;a.prevZ=a.z;a.v=0;here=toTown(a.x,a.z);a.floor=ground(here.x,here.z);a.h+=angleDiff(gateAngle+s.o.h+s.cote*(s.k?.10:D.pose[2]),a.h)*k9
  const m=a.mise9??={},u=ease(clamp(s.u)),tend=s.k?sin(PI*clamp(s.u)):0,c=-s.cote;for(const [n,b] of [['rx',-.02-.07*tend],['ry',c*.30*tend],['tx',s.k?-.05*u:.02],['ty',c*(s.k?.34*(1-u):.22)+.04*sin(s.t*.9)],['tz',.05*sin(s.t*1.1)],['py',.004*sin(s.t*2)]])m[n]=lisse(m[n]||0,b,8,d);a.mine9=s.k?s.u>.8?(s.t*.18%1<.35?'regal':'sourire'):'surpris':'sourire'
  if(s.k){s.u=s.but?min(1,s.u+d/.62):max(0,s.u-d/.55);if(!s.but&&s.u<=0){const p=s.plat;p.g.removeFromParent();garnie='';s.k=null;s.plat=null;MA?.lacher(a);foley(520,260,.05,.08);vetir();afficher()}else porter()}
  // Le manche, les flèches ou la manette passent d'un plat à l'autre.
  else{const j=manche8();if(j.strength>.5){if(!s.pousse){s.pousse=1;const r=j.dir-yaw,X=sin(r),Y=cos(r),o0=pose[s.vise]||pose[0];let n=9,b=o0;for(const p of pose){const x=G9.places[p.i][0]-G9.places[o0.i][0],y=(G9.places[p.i][1]-G9.places[o0.i][1])*.9,e=x*X+y*Y,q=e+2.2*abs(x*Y-y*X);if(e>.05&&q<n){n=q;b=p}}s.clavier=true;if(b&&b.i!==s.vise){s.vise=b.i;foley(1100,700,.03,.04)}afficher()}}else if(j.strength<.3)s.pousse=0;for(const p of pose){const on=p.i===s.vise&&(s.clavier||pad27());p.g.position.y=G9.places[p.i][1]+(on?.018+.006*sin(s.t*6):0)}}}
 const pad27=()=>typeof manette==='object'&&manette.actif
 // Le plat va de la planche à ses paumes, par le haut ; les mains sont déjà dessous.
 const porter=()=>{const s=S,p=s.plat,u=ease(clamp(s.u));a.body.updateWorldMatrix(true,false);v1.set(.012*sin(s.t*1.1),.335+.012*sin(s.t*2.2),-.535).applyMatrix4(a.body.matrixWorld);p.g.position.lerpVectors(s.o0,v1,u);p.g.position.y+=.13*sin(PI*u);a.body.getWorldQuaternion(q1);p.g.quaternion.copy(s.q0).slerp(q1,u);p.g.scale.setScalar(G9.echelle*mix(1,1.22,u))}
 const tendre=(p,d)=>{const s=S;if(!s?.k||!p.mains27)return;const b=q2.copy(p.body.getWorldQuaternion(q1)).invert(),P=v3.copy(s.plat.g.position);p.body.worldToLocal(P);const m=forme(s.k),r=min(.20,(m.geometry.boundingSphere?.radius||.18)*.82)*s.plat.g.scale.x
  for(let i=0;i<2;i++){const f=p.hands[i].f,q=s.mains[i];if(p.hands[i].perdu)continue;q.P.set(P.x+f*r*.78,P.y+.010,P.z+.030);q.D.set(-f*.34,1,-.12);q.vers.set(-f*.46,.05,-1);MA.chercher(p.hands[i].shoulder.position,v2.set(f*.88,-.60,.10),f,q);if(!q.la){q.la=true;q.O1.copy(p.hands[i].hand.position);q.Q1.copy(p.hands[i].b.fist.quaternion)}const w=1-exp(-d*13);q.O1.lerp(q.O,w);q.Q1.slerp(q.Q,w);MA.poser(p,i,q.O1,q.Q1,q.pole?q.pole.toArray():[f*.88,-.60,.10],d);MA.plier(p.mains27[i].m,s.u<.35?'ouvre':'plat',1-exp(-d*14))}}
 if(typeof tenir==='function'){const t0=tenir;tenir=(p,d)=>{t0(p,d);if(p===a&&S&&MA)tendre(p,d||1/60)}}
 // L'œil : dans la salle, à hauteur d'épaule ; la desserte entière, et lui à côté. Sur un écran debout il recule.
 const D9=(s,k,i)=>s.dec?i===0?s.dec[k][0]:i===2?s.dec[k][1]:i===3?s.dec[k][0]*.22*(1-debout27()):0:0
 const oeil=()=>{if(!S||sheet)return false;const s=S,o=s.o,q9=s.k?ease(clamp(s.u)):0,V0=vue27(0),V1=vue27(1),but=V0.map((v,i)=>mix(v+D9(s,0,i),V1[i]+D9(s,1,i),q9)*(i%3?1:s.cote));s.cam=s.cam?s.cam.map((v,i)=>lisse(v,but[i],5,1/60)):but.map((v,i)=>i===2?v-.5:v);const [x,y,z,X,Y,Z]=s.cam,e=ici(o,x,z),q=ici(o,X,Z),E=toWorld(e.x,e.z),Q=toWorld(q.x,q.z);camera.position.set(E.x,y,E.z);camera.lookAt(Q.x,Y,Q.z);return true}
 // ---- Le doigt : le plat le plus proche de l'endroit touché. ------------------------------------------------------------------------------------------------------------------------
 const sous=(X,Y)=>{let k=null,d=1e9;for(const p of pose){p.g.updateWorldMatrix(true,false);v1.set(0,.05,0).applyMatrix4(p.g.matrixWorld).project(camera);const x=(v1.x+1)/2*innerWidth,y=(1-v1.y)/2*innerHeight,e=hypot(x-X,y-Y);if(e<d){d=e;k=p.k}}return d<max(54,innerHeight*.14)?k:null}
 D.sous=sous;if(dom)document.addEventListener('pointerdown',e=>{if(!S||e.target!==R.domElement||speech)return;e.stopImmediatePropagation();e.preventDefault();if(S.k){if(S.u>.9)D.reposer();return}const k=sous(e.clientX,e.clientY);if(k)D.choisir(k)},true)
 // ---- La carte : le nom du plat, ce qu'il en reste, et ce que l'on en fait. ----------------------------------------------------------------------------------------------------------
 const afficher=()=>{if(!dom||!S)return;const s=S;document.body.classList.toggle('cuisine12c',true);if(!s.cadre){s.cadre=make('div','fini13c placard27');s.cadre.id='cuisine12';document.body.append(s.cadre)}const bas=make('div','bas13c');s.cadre.replaceChildren(bas)
  if(!s.k||!s.but){const n=liste().length,p=make('p','mot27',s.k?'':(s.clavier||pad27())&&pose[s.vise]?RC[pose[s.vise].k].nom:n>1?'Touche le plat qui te fait envie':'Touche ton plat');p.hidden=!p.textContent;bas.append(p);return}
  const k=s.k,n=K.etat.p[k],f=make('div','carte13c'),b=make('div','actes13c'),e=K.etat.m[k]||0;b.append(button('Le manger',D.manger,'gold'),button('Sur ma table',D.attabler),button('Le reposer',D.reposer));b.lastChild.dataset&&(b.lastChild.dataset.retour='1');f.append(make('small','',n>1?'Il t’en reste '+n:'Le dernier'),make('strong','',RC[k].nom),make('p','',C27(RC[k].mot)),b);f.dataset.e=e;bas.append(f)}
 const C27=x=>typeof courrier12==='object'&&courrier12.fr?courrier12.fr(x):x
 // ---- Quand : la desserte est là dès que l'on a un plat ; la vaisselle suit ce que l'on cuisine, mange, offre. ------------------------------------------------------------------------
 listeners.push((name,e)=>{
  if(name==='town'&&e?.open&&!den)D.installer()
  else if(name==='room'&&e?.k==='logis'){if(D.installer()&&den)nidBuild();vetir()}
  else if(name==='draw'&&chezSoi()&&!S&&!K.jeu){const n=K.etat.p;if(!D.essai&&!meuble()&&!pastime&&!sheet&&den&&liste().length){D.essai=true;if(D.installer()){nidBuild();say('Une desserte, près du feu : tes plats t’y attendent',3)}}if(D.vu!==(D.vu=Object.keys(n).join()+(socle()?.uuid||'')))vetir()}})
 // ---- La besace : les plats d'abord. ---------------------------------------------------------------------------------------------------------------------------------------------------
 {const avant=panes.besace;panes.besace=(body,cta)=>{const P=liste().map(k=>'plat_'+k);if(!P.length)return avant(body,cta);const L=[...P,...Object.keys(bag)],de=k=>k.startsWith('plat_')?RC[k.slice(5)]:null;if(!L.includes(trying))trying=L[0]
   body.className='grid';body.replaceChildren(...L.map(k=>{const o=de(k),b=make('button','ware'+(k===trying?' on':'')+(!o&&tasted.has(k)?' mine':''));b.type='button';b.setAttribute('aria-pressed',String(k===trying));b.append(o?K.photo(o.k):R.software||typeof HTMLCanvasElement!=='function'?make('i','swatch',foods[k].name[0]):still('mets',k),make('span','',o?o.nom:foods[k].name),make('small','','× '+(o?K.etat.p[o.k]:bag[k])));b.onclick=()=>{trying=k;foley(1300,700,.1,.08);const top=body.scrollTop;renderSheet();body.scrollTop=top};return b}))
   const o=de(trying);$('#sheetNote').textContent='« '+(o?o.mot:foods[trying].word)+' » '+(o?'Cuisiné par tes soins.':bagSize()+' sur '+bagRoom+' dans la besace.');cta.hidden=false;cta.disabled=false;cta.textContent=!o&&foods[trying].drink?'Boire':'Manger';cta.onclick=()=>{const k=trying;closeSheet();if(k.startsWith('plat_')){K.manger(k.slice(5));showBag();return}if(!eat(k))return;bag[k]--;if(!bag[k])delete bag[k];saveBag()}}
  const montre=showBag;showBag=function(){montre();if(bagButton&&liste().length)bagButton.hidden=false}}
}
//@@ recit-textes.js
'use strict'
// Le livre de l'histoire : ses cinq chapitres, ses vingt rivaux et tout ce qui s'y dit. Aucun mécanisme ici, recit.js le lit et le joue.
//   recit9.rivaux[id]  nom, titre, mot (sa devise), tenue, pieces portées, arme et son état, force (la même échelle que les niveaux), manner (rival.js, maitre.js), prix, conseil
//   recit9.pas         les pas, dans l'ordre. t : film (une scène), va (rejoindre un lieu), parle, combat, achat, service, jeu, don, miroir. poses : [qui, x, z, cap], ceux que ce pas place quelque part. but : la ligne d'objectif. ou : [x,z,rayon] ou quelqu'un
//   Une réplique : [qui, texte, réglages]. qui : un habitant, 'rival', 'toi', ou '' pour le conteur. Deux phrases au plus, et jamais le genre de qui joue.
//   Réglages : cam ('toi', 'rival', 'large' ou [œil x,y,z, but x,y,z, focale] en repère de ville), choix:[[ta réponse, ce qu'on te répond]], acte (recit.js), geste, marche:[x,z].
const recit9=(()=>{
 const R9={},tenue=(armure,heaume,cimier,cape,ecu,lame,blason)=>({armure,heaume,cimier,cape,ecu,lame,blason})
 R9.chapitres=[
  {nom:'Les mains vides',ou:'Le parvis',fin:'Une arme rouillée, des gants, et un nom dans le registre.'},
  {nom:'L’école de Dame Brune',ou:'Les Lices',fin:'Un plastron, des jambières, une cape. Et des bleus.'},
  {nom:'Le quai des coups bas',ou:'Le port',fin:'Un casque avec une bosse, un couvercle de baril, et un chien.'},
  {nom:'Une porte à soi',ou:'La rue des Bannières',fin:'Une clef. Elle grince, et c’est la tienne.'},
  {nom:'Le tournoi',ou:'La grande arène',fin:'Une coupe, un secret, et une école à tenir.'}]
 // ---- Les rivaux ------------------------------------------------------------------------------------------
 const tout={gants:1,plastron:1,jambes:1,casque:1,ecu:1,cape:1,cimier:1}
 R9.rivaux={
  colin:{nom:'Colin Paille-au-Nez',titre:'Valet de ferme',mot:'Il voulait venir avec une fourche',tenue:tenue('acier','rond','eventail','aurore','rond','claire','forge'),pieces:{},arme:'hands',etat:0,mains:true,hesite:11,force:.24,manner:{speed:.86,calm:1.75,guard:.5,rush:.12,coeur:.4,wit:0},souffle:1,arene:'all',heure:'or',prix:10,conseil:'Ramasse une arme d’abord. Ensuite, touche Frappe trois fois.'},
  perrette:{nom:'Perrette Manche-à-Balai',titre:'Balayeuse des gradins',mot:'Elle vient de finir le sable',tenue:tenue('bronze','rond','eventail','tournoi','rond','claire','forge'),pieces:{gants:1},arme:'spear',etat:0,force:.32,manner:{speed:.9,calm:1.5,guard:.7,rush:.15,far:2.7,coeur:.45,gout:{fauche:2.4}},souffle:1,arene:'all',heure:'midi',prix:15,conseil:'Sa lance est longue. Colle-toi à elle, et elle ne sait plus quoi en faire.'},
  ronce1:{nom:'Ronce',titre:'Vient d’arriver, comme toi',mot:'Même route, mêmes poches vides',tenue:tenue('jade','barbute','eventail','foret','rond','claire','renard'),pieces:{gants:1},arme:'sword',etat:0,force:.4,manner:{speed:1.02,calm:1.35,guard:.75,rush:.35,coeur:.7,gout:{revers:1.6}},souffle:1,arene:'x',heure:'or',prix:15,conseil:'Elle s’emballe. Bloque son premier coup, puis réponds.'},
  josse:{nom:'Josse Trois-Fois',titre:'Élève depuis neuf ans',mot:'Il dit tout trois fois, et le fait aussi',tenue:tenue('bronze','rond','blanc','levant','rond','claire','soleil'),pieces:{gants:1,ecu:1},arme:'sword',etat:1,force:.5,manner:{speed:.98,calm:1.25,guard:.9,rush:.3,coeur:.5},souffle:1,arene:'all',heure:'midi',prix:20,conseil:'Toujours trois coups. Compte, puis frappe.'},
  taloche:{nom:'Mère Taloche',titre:'Paix et ordre à la taverne',mot:'Trente ans de métier, dix doigts',tenue:tenue('rose','rond','eventail','pourpre','rond','claire','forge'),pieces:{gants:1,jambes:1},arme:'hands',etat:1,nue:true,force:.6,manner:{speed:1.06,calm:1.1,guard:1,rush:.3,grapple:.6,ruse:'etreinte',coeur:.95},souffle:2,arene:'all',heure:'soir',prix:20,conseil:'Ne la laisse pas t’attraper. Garde ta distance, et touche Bloquer quand l’anneau s’allume.'},
  adhemar:{nom:'Sire Adhémar de Courte-Bourse',titre:'Noble, à crédit',mot:'Admire le plastron, il n’est pas fini de payer',tenue:tenue('argent','bec','ailes','givre','ecu','mer','croix'),pieces:{gants:1,plastron:1,ecu:1,cape:1},arme:'sword',etat:2,force:.62,manner:{speed:1,calm:1.12,guard:1.2,rush:.3,coeur:.3,ruse:'riposte'},souffle:1,arene:'z',heure:'matin',prix:20,conseil:'Il se cache derrière son écu. Un coup de pied, et il s’ouvre.'},
  ronce2:{nom:'Ronce',titre:'L’autre élève de Dame Brune',mot:'On dirait deux théières',tenue:tenue('jade','barbute','eventail','foret','rond','claire','renard'),pieces:{gants:1,plastron:1,jambes:1},arme:'sword',etat:1,force:.64,manner:{speed:1.08,calm:1.12,guard:.9,rush:.55,coeur:.75,gout:{revers:1.8,plongeant:1.3}},souffle:2,arene:'x',heure:'or',prix:25,conseil:'Elle revient toujours du même côté. Bloque, puis fauche.'},
  loic:{nom:'Loïc Tape-Dur',titre:'Docker du quai',mot:'Il pose les caisses, pas les questions',tenue:tenue('ebene','viking','cornes','foret','viking','claire','forge'),pieces:{gants:1,plastron:1},arme:'hammer',etat:1,force:.78,manner:{speed:.9,calm:1.12,guard:.8,rush:.4,coeur:.85,ruse:'tonnerre',gout:{appuye:1.5}},souffle:2,arene:'marche',heure:'midi',prix:25,conseil:'Son marteau est lent. Écarte-toi, puis frappe pendant qu’il le relève.'},
  riffaud:{nom:'Riffaud',titre:'L’aîné, de trois minutes',mot:'On est deux',tenue:tenue('bronze','rond','cornes','nuit','targe','braise','renard'),pieces:{gants:1,jambes:1},arme:'axe',etat:1,force:.42,manner:{speed:1,calm:1.35,guard:.7,rush:.4,coeur:.6},souffle:0,arene:'marche',heure:'soir',prix:35,camps:['riffaud','raffut'],conseil:'Garde-les tous les deux devant toi. Le premier qui tombe te rend un peu de souffle.'},
  raffut:{nom:'Raffut',titre:'Le cadet, il s’en plaint',mot:'On est plusieurs, même',tenue:tenue('bronze','rond','cornes','nuit','targe','braise','renard'),pieces:{gants:1,jambes:1},arme:'sword',etat:1,force:.38,manner:{speed:1.05,calm:1.45,guard:.6,rush:.5,coeur:.5},souffle:0},
  murene:{nom:'La Murène',titre:'Marchandises sans questions',mot:'Elle n’élève jamais la voix',tenue:tenue('email','loup','flamme','nuit','targe','mer','renard'),pieces:{gants:1,plastron:1,jambes:1,cape:1},arme:'spear',etat:2,force:.8,manner:{speed:1.1,calm:1.02,guard:1,rush:.4,far:2.76,coeur:.4,ruse:'estoc',gout:{appuye:1.4}},souffle:2,arene:'pont',heure:'vepres',prix:30,conseil:'Elle pique de loin. Passe sous la lance, ou pousse-la dans le vide.'},
  ronce3:{nom:'Ronce',titre:'Ta rivale, et elle y tient',mot:'Son casque n’a pas de bosse, lui',tenue:tenue('jade','barbute','eventail','foret','rond','mer','renard'),pieces:{gants:1,plastron:1,jambes:1,casque:1,ecu:1},arme:'sword',etat:2,force:.84,manner:{speed:1.12,calm:1,guard:1,rush:.6,coeur:.8,ruse:'glisse',gout:{revers:1.8,fauche:1.3}},souffle:2,arene:'z',heure:'soir',prix:30,conseil:'Elle frappe, puis recule. Avance dès qu’elle recule.'},
  cornebique:{nom:'Père Cornebique',titre:'Gardien de chèvres et de portes',mot:'Pousse-toi, il arrive',tenue:tenue('viking','viking','cornes','foret','viking','claire','forge'),pieces:{...tout,cape:0},arme:'axe',etat:1,force:.84,manner:{speed:1.1,calm:1,guard:.8,rush:1,coeur:1,ruse:'charges'},souffle:2,arene:'all',heure:'matin',prix:30,conseil:'Il fonce tout droit, comme ses chèvres. Bloque de face, ou écarte-toi.'},
  ysengrine:{nom:'Dame Ysengrine',titre:'Fait peur, sur commande',mot:'Elle fait aussi les anniversaires',tenue:tenue('noir','noir','flamme','nuit','noir','obsidienne','renard'),pieces:tout,arme:'axe',etat:2,force:.94,manner:{speed:1.14,calm:.98,guard:1,rush:.7,coeur:.6,ruse:'tournoie',gout:{appuye:1.5,fauche:1.4}},souffle:2,arene:'x',heure:'vepres',prix:35,conseil:'Elle tourne autour de toi. Reste face à elle, et laisse-la venir.'},
  saisie:{nom:'Maître Saisie',titre:'Huissier, le matin',mot:'Il a un papier pour ça',tenue:tenue('ebene','droit','couronne','echiquier','ecu','claire','rempart'),pieces:{...tout,cimier:0},arme:'hammer',etat:2,force:.84,manner:{speed:1,calm:1.15,guard:1,rush:.4,coeur:.6},souffle:1,arene:'all',heure:'midi',prix:45,camps:['saisie','reprise'],allie:'ronce2v2',conseil:'Laisse Ronce occuper l’un. L’autre est pour toi.'},
  reprise:{nom:'Maître Reprise',titre:'Huissier, l’après-midi',mot:'Il a une copie du papier',tenue:tenue('ebene','droit','couronne','echiquier','ecu','claire','rempart'),pieces:{...tout,cimier:0},arme:'sword',etat:2,force:.84,manner:{speed:1.05,calm:1.15,guard:1,rush:.5,coeur:.6},souffle:1},
  grippesou:{nom:'Enguerrand Grippe-Sou',titre:'Propriétaire de presque tout',mot:'Cette rue est à lui. Ce duel aussi',tenue:tenue('or','droit','dore','hermine','ecu','rosee','croix'),pieces:tout,arme:'sword',etat:2,force:.86,manner:{speed:1.06,calm:1,guard:1.2,rush:.35,coeur:.35,wit:.6,ruse:'patience'},souffle:2,arene:'z',heure:'or',prix:50,conseil:'Il attend ton coup dans le vide. Ne frappe que tout près.'},
  blanchefleur:{nom:'Blanchefleur de Haute-Tour',titre:'Première au tableau',mot:'Elle s’excuse avant chaque coup',tenue:tenue('neige','bec','ailes','hermine','ecu','rosee','croix'),pieces:tout,arme:'sword',etat:2,force:.88,manner:{speed:1.1,calm:.98,guard:1.15,rush:.4,coeur:.45,wit:.7,ruse:'riposte',gout:{plongeant:1.4}},souffle:2,arene:'all',heure:'midi',prix:50,conseil:'Après chaque parade, elle répond. Attends sa réponse, puis frappe.'},
  boniface:{nom:'Frère Boniface',titre:'Moine, main lourde',mot:'Que la paix soit avec ton casque',tenue:tenue('croise','croise','blanc','hermine','croise','rosee','rempart'),pieces:tout,arme:'hammer',etat:2,force:1,manner:{speed:.98,calm:1.02,guard:1.1,rush:.4,coeur:.9,wit:.6,ruse:'enfonce',gout:{appuye:1.6}},souffle:2,arene:'z',heure:'or',prix:55,conseil:'Ne reste pas derrière ton écu, il l’enfonce. Esquive son marteau.'},
  ronce4:{nom:'Ronce',titre:'Ta rivale, depuis le premier jour',mot:'Cette fois, elle est prête',tenue:tenue('jade','barbute','eventail','foret','rayon','mer','renard'),pieces:tout,arme:'sword',etat:2,force:.96,manner:{speed:1.16,calm:.94,guard:1.1,rush:.65,coeur:.85,wit:.7,ruse:'feinte',gout:{revers:1.8,plongeant:1.4},learns:true},souffle:2,arene:'x',heure:'or',prix:60,conseil:'Elle connaît tes habitudes. Change-les.'},
  galeran:{nom:'Messire Galéran',titre:'Quarante-deux combats, zéro défaite',mot:'Il a aussi gagné aux dés',tenue:tenue('or','lion','dragon','levant','rayon','braise','soleil'),pieces:tout,arme:'sword',etat:2,force:.91,manner:{speed:1.14,calm:1.04,guard:1.2,rush:.45,coeur:.7,wit:.85,ruse:'toutes'},souffle:2,arene:'all',heure:'or',prix:120,conseil:'Il change de manière au milieu du combat. Change aussi.'},
  veilleur:{nom:'Le Veilleur',titre:'Personne n’a vu son visage',mot:'La nuit, l’arène est à lui',tenue:tenue('ebene','crane','flamme','nuit','noir','obsidienne','rempart'),pieces:tout,arme:'sword',etat:2,force:.99,manner:{speed:1.16,calm:.93,guard:1.15,rush:.55,coeur:.65,wit:1,ruse:'toutes',learns:true},souffle:2,arene:'all',heure:'vepres',prix:0,conseil:'Bloquer, c’est bien. Bloquer au dernier moment, c’est mieux.'},
  nouveau:{nom:'Quelqu’un',titre:'',mot:'',tenue:tenue('bronze','rond','eventail','tournoi','rond','claire','forge'),pieces:{},arme:'hands',etat:0,force:.24,manner:{},souffle:1},
  ronce2v2:{nom:'Ronce',titre:'De ton côté, pour une fois',mot:'Sans rancune',tenue:tenue('jade','barbute','eventail','foret','rond','mer','renard'),pieces:{...tout,cimier:0},arme:'sword',etat:2,force:.78,manner:{speed:1.1,calm:1.25,guard:1.15,rush:.45,coeur:.75},souffle:1}}
 // Leurs visages : jamais deux fois la même tête (barbier.js).
 R9.visages={
  'Colin Paille-au-Nez':{peau:.9,ton:-.3,tete:'ronde',joues:.5,nez:'bouton',oeil:'ecarquilles',iris:0x7ac0e8,sourcil:'courts',bouche:'simple',oreilles:'decollees',taches:'rousseur',cheveux:4,coupe:'bol',barbe:'non',cheveuxC:0xe0bd62,parure:'plume',parureC:0xe8cf7a},
  'Perrette Manche-à-Balai':{peau:1.8,tete:'poire',joues:.4,nez:'patate',nezT:-.2,oeil:'plisses',oeilT:.4,iris:0x8a5420,sourcil:'epais',bouche:'boudeuse',taches:'legeres',cheveux:2,coupe:'vagues',barbe:'non',cheveuxC:0x7a4a2a,parure:'bandeau',parureC:0xd85a90},
  'Ronce':{peau:1.3,ton:.2,tete:'coeur',joues:-.2,menton:.2,nez:'retrousse',oeil:'felins',oeilT:.35,iris:0x3f9a52,sourcil:'releves',bouche:'travers',taches:'rousseur',cils:'longs',cicatrices:[['arcade',1,.7]],cheveux:6,coupe:'criniere',barbe:'non',cheveuxC:0x9a3a1c,pointes:0xc8622a},
  'Josse Trois-Fois':{peau:2,tete:'longue',joues:-.4,nez:'long',oeil:'ronds',iris:0x8f8a2c,sourcil:'arques',bouche:'rieuse',oreilles:'decollees',cheveux:2,coupe:'cote',barbe:'moustache',cheveuxC:0x5a3522},
  'Mère Taloche':{peau:1.5,ton:-.6,tete:'large',joues:.9,machoire:.5,nez:'epate',oeil:'plisses',oeilT:.4,iris:0x2f86d4,sourcil:'broussailleux',bouche:'large',rides:'marquees',fard:'joues',fardC:0xd8443a,cheveux:7,coupe:'boucle',barbe:'non',cheveuxC:0xb9b4ae,parure:'bandeau',parureC:0xa82a2a},
  'Sire Adhémar de Courte-Bourse':{peau:.4,tete:'longue',menton:-.4,nez:'aquilin',nezT:.5,oeil:'endormis',oeilT:.4,iris:0x74869c,sourcil:'fins',bouche:'coeur',grain:'levre',cheveux:4,coupe:'anglaises',barbe:'mouche',cheveuxC:0xd9a648},
  'Loïc Tape-Dur':{peau:2.8,tete:'carree',machoire:.8,nez:'casse',oeil:'petits',oeilT:.5,iris:0x2f86d4,sourcil:'mono',bouche:'large',boucles:'anneau',oreilles:'chou',cheveux:0,coupe:'ras',barbe:'favoris',cheveuxC:0x2c1c14},
  'Quelqu’un':{peau:.9,tete:'ronde',joues:.3,nez:'bouton',oeil:'ecarquilles',iris:0x8a5420,sourcil:'courts',bouche:'simple',oreilles:'decollees',cheveux:1,coupe:'ras',barbe:'non',cheveuxC:0x4a2f1c},
  'Riffaud':{peau:1.2,tete:'anguleuse',nez:'pointu',oeil:'malicieux',oeilT:.5,iris:0xc8882a,sourcil:'flammes',bouche:'travers',cicatrices:[['nez',1,.6]],cheveux:3,coupe:'crete',barbe:'guidon',cheveuxC:0xb5401f},
  'Raffut':{peau:1.2,tete:'anguleuse',nez:'pointu',oeil:'malicieux',oeilT:.5,iris:0xc8882a,sourcil:'tombants',bouche:'boudeuse',cicatrices:[['nez',-1,.6]],cheveux:3,coupe:'crete',barbe:'fourchue',cheveuxC:0xb5401f},
  'La Murène':{peau:3.2,tete:'anguleuse',joues:-.6,nez:'droit',oeil:'percants',oeilT:.45,iris:0x9ad0f0,sourcil:'droits',bouche:'fine',levres:0x3a1a22,fard:'ombre',fardC:0x2f7a8a,cils:'ailes',boucles:'anneaux',cheveux:0,coupe:'mouille',barbe:'non',cheveuxC:0x141a2a,meches:0x2aa8d8,partMeches:-.3},
  'Père Cornebique':{peau:1.6,ton:-.4,tete:'poire',joues:.3,nez:'patate',nezT:.4,oeil:'ecarquilles',iris:0xd8b030,pupille:'losange',sourcil:'broussailleux',bouche:'rieuse',oreilles:'pointues',rides:'marquees',cheveux:8,coupe:'chauve',barbe:'bouc',cheveuxC:0xf4f1ea},
  'Dame Ysengrine':{peau:.7,tete:'anguleuse',machoire:.2,nez:'droit',oeil:'farouches',oeilT:.45,iris:0xd8b030,sourcil:'fendus',bouche:'fine',peinture:'griffes',peintureC:0x1c1a1e,cils:'ailes',cicatrices:[['griffes',1,.5]],cheveux:7,coupe:'crete',barbe:'non',cheveuxC:0xb9b4ae,pointes:0x3a3a44},
  'Maître Saisie':{peau:.8,tete:'longue',joues:-.5,nez:'long',oeil:'fatigues',iris:0x74869c,sourcil:'droits',bouche:'fine',cheveux:0,coupe:'bol',barbe:'carree',cheveuxC:0x16120f},
  'Maître Reprise':{peau:.8,tete:'longue',joues:-.5,nez:'long',oeil:'fatigues',iris:0x74869c,sourcil:'tombants',bouche:'fine',cheveux:0,coupe:'bol',barbe:'pointue',cheveuxC:0x16120f},
  'Enguerrand Grippe-Sou':{peau:.6,ton:.5,tete:'poire',joues:.7,menton:.5,nez:'aquilin',nezT:.3,oeil:'petits',oeilT:.5,iris:0x1f6a5a,sourcil:'fins',bouche:'fine',rides:'legeres',boucles:'perle',cheveux:7,coupe:'tonsure',barbe:'pointue',cheveuxC:0x6e6a68},
  'Blanchefleur de Haute-Tour':{peau:.1,ton:-.5,tete:'ovale',nez:'petit',oeil:'grands',iris:0x8a4fc4,sourcil:'arques',bouche:'coeur',levres:0xd0506a,cils:'longs',grain:'joue',cheveux:8,coupe:'degrade',barbe:'non',cheveuxC:0xf4f1ea,parure:'perles'},
  'Frère Boniface':{peau:1.9,ton:-.5,tete:'large',joues:1,nez:'patate',nezT:.3,oeil:'doux',iris:0x8a5420,sourcil:'naturels',bouche:'rieuse',cheveux:2,coupe:'tonsure',barbe:'pleine',cheveuxC:0x6b3f22},
  'Messire Galéran':{peau:2.2,tete:'carree',menton:.6,machoire:.3,nez:'droit',oeil:'amande',iris:0xd8b030,sourcil:'droits',bouche:'simple',cheveux:4,coupe:'vagues',barbe:'royale',cheveuxC:0xd9a648,parure:'laurier',metalC:0xd9a441},
  'Le Veilleur':{peau:3,tete:'ovale',nez:'droit',oeil:'amande',oeilT:.2,iris:0x3a2418,sourcil:'droits',bouche:'simple',rides:'legeres',cicatrices:[['arcade',-1,.8]],cheveux:0,coupe:'arriere',barbe:'non',cheveuxC:0x241812,meches:0xb9b4ae,partMeches:-.7}}
 // ---- Les pas ---------------------------------------------------------------------------------------------------
 // La porte : la barrière qui ferme la rue, Eudes d'un côté, Aubin et son registre de l'autre.
 R9.porte={z:36.9,eudes:[1.75,35.9],aubin:[-1.75,35.7]}
 const tableau=[['clarisse',-4.7,72.3,-.5]] // pendant le tournoi, Clarisse et son poignet sont près de l'estrade
 const sentier=[29.6,22.9],camPorte=[.05,2.5,29.9,0,1.5,37],camGarde=[.05,2.2,30.2,0,1.25,36.4]
 R9.pas=[
 // ==== Chapitre 1 ==================================================================================
 {id:'miroir',ch:1,t:'miroir',but:'Choisis ton visage et ton nom'},
 {id:'arrivee',ch:1,t:'film',but:'Arrive à Heaumebourg',place:[...sentier,-2.18],dit:[
  ['','Heaumebourg. On dit qu’ici un nom se gagne en une journée, et se perd en un coup de marteau.',{cam:[33,2.6,17.6,22,1.75,31],marche:[25.4,27]}],
  ['','Toi, tu arrives dans la barque d’un pêcheur, puis à pied. Sans arme, sans casque, et sans une pièce.',{cam:'toi'}],
  ['','Tes affaires sont au fond d’une rivière, avec le cheval du voisin. Le cheval va bien.',{cam:'pieds'}]]},
 {id:'porte',ch:1,t:'va',but:'Suis le sentier jusqu’à la porte de la ville',ou:[.4,34.1,2.6]},
 {id:'garde',ch:1,t:'film',but:'Parle au garde',rival:'colin',poste:[-2.2,31.4],dit:[
  ['garde2','Halte ! … Ah, tu es en braies.',{cam:camGarde,marche:[.05,33.5]}],
  ['garde2','On me dit : « Eudes, surveille la porte. » On ne me dit jamais quoi faire des gens en braies.',{cam:'lui',choix:[['J’ai tout perdu dans la rivière','Même les chaussettes ? … Condoléances.'],['C’est la mode, chez moi','Ah. Il doit faire bon, chez toi.']]}],
  ['garde2','Sans arme et sans nom, la ville reste fermée. Vois ça avec Aubin.',{cam:camGarde}],
  ['aubin','Avis à tous : nul n’entre à Heaumebourg sans un combat gagné ! C’est écrit là, sous la tache de miel.',{cam:'lui'}],
  ['aubin','Colin attend un adversaire depuis ce matin. Il n’a pas d’arme non plus, vous allez bien vous entendre.',{cam:[-4.1,1.5,34.4,-2.2,1.0,31.4]}],
  ['aubin','Sur le sable traînent toujours deux ou trois vieilleries. Ce que tu tiens à la fin est à toi.',{cam:'lui'}]]},
 {id:'colin',ch:1,t:'combat',rival:'colin',but:'Rejoins Colin devant l’arène',ou:[-2.2,31.4,2.7],dit:[
  ['rival','C’est toi, mon adversaire ? Oh non… enfin, oh oui.'],
  ['rival','Je voulais venir avec une fourche. Ma mère en a besoin pour les foins.']],
  perdu:'Pardon, ça va ? On recommence, je ne le dirai à personne.'},
 {id:'arme',ch:1,t:'arme',but:'Garde ta première arme'},
 {id:'ouverte',ch:1,t:'film',but:'Retourne à la porte',place:[.3,33.6,3.14],dit:[
  ['aubin','Avis à tous ! Un nouveau nom au registre : {nom} !',{geste:'joie'}],
  ['garde2','C’est ouvert. Attention à la marche, tout le monde la rate.',{acte:'barriere',cam:camPorte}],
  ['','La ville est à toi. Enfin, la rue, c’est un début.',{cam:[.6,2.6,34,.4,2.3,48,50]}]]},
 {id:'rencontre',ch:1,t:'film',but:'Entre dans la ville',ou:[1.5,41.6,2.8],rival:'ronce1',poste:[.9,44.6],tenue:{pieces:{},arme:'hands'},dit:[
  ['rival','Des braies. Ne dis rien : toi aussi, la rivière ?'],
  ['rival','Moi, c’est Ronce. J’ai fait la même route ce matin, avec les mêmes poches.'],
  ['rival','Le Grand Tournoi arrive, et il n’y a qu’un nom sur la coupe. Ce sera le mien, sans rancune ?',{choix:[['Sans rancune','Parfait, j’ai faim. À plus tard, Braies-au-Vent.'],['On verra bien','Oh, toi, je vais t’aimer. À plus tard, Braies-au-Vent.']]}],
  ['','Elle a faim, et toi aussi. La boulangerie sent très bon.',{acte:'part'}]]},
 {id:'brioche',ch:1,t:'service',quoi:'brioche',a:'perrine',but:'Trouve un coup de main à donner chez Perrine, la boulangère',dit:[
  ['perrine','Des bras libres ! … Et des jambes, à ce que je vois.'],
  ['perrine','Cette brioche doit être sur le quai avant que la capitaine s’impatiente. Tu la portes, tiède ?']],
  apres:[['maelle','Montre tes mains… Aïe. Garin vend des gants, sur la place : dis-lui que je t’envoie.']]},
 {id:'gants',ch:1,t:'achat',quoi:'gants',prix:30,a:'garin',but:'Achète des gants à Garin, le forgeron',dit:[
  ['garin','Hm.'],
  ['garin','Des mains nues, ça finit en doigts perdus.'],
  ['garin','Ces gants ont déjà servi. Leur ancien maître a encore tous ses doigts.']],
  apres:[['garin','Ferme le poing. … Hm.',{cam:'toi',geste:'joie'}],['','De la part de Garin, c’est un discours.',{cam:'toi'}],['garin','Dehors, une dame avec un balai te cherche. Elle n’a pas l’air de rire.']]},
 {id:'perrette',ch:1,t:'combat',rival:'perrette',but:'Perrette te cherche sur la place, balai en main',ou:[8.6,68.7,2.5],dit:[
  ['rival','C’est toi qui m’as laissé toute cette paille sur le sable ?'],
  ['rival','Vingt minutes, j’ai balayé ! On va régler ça à la lance.']],
  perdu:'Et maintenant, tu as des traces de sable partout. Debout, on recommence.',
  gagne:[['rival','Bon. Tu te bats mieux que tu ne ranges.'],['rival','La rousse de la fontaine demande après toi. Elle tient une épée, maintenant.']]},
 {id:'ronce1',ch:1,t:'combat',rival:'ronce1',but:'Ronce t’attend près de la fontaine',ou:[2.4,61.9,2.5],dit:[
  ['rival','Des gants ! On devient chic.'],
  ['rival','Un grand type n’avait plus besoin de son épée, enfin, plus maintenant. On essaie ?']],
  perdu:'Relève-toi. Je ne vais pas raconter que j’ai battu quelqu’un d’assis.',
  gagne:[['rival','Pff, la lumière. J’avais la lumière dans les yeux.'],['rival','Dame Brune prend un élève aux Lices, un seul. Alors moi, j’y vais en courant.',{acte:'part'}]]},
 // ==== Chapitre 2 ==================================================================================
 {id:'brune',ch:2,t:'parle',a:'brune',but:'Va voir Dame Brune, la maîtresse d’armes, aux Lices',dit:[
  ['brune','Des bras en guimauve et des pieds de canard. J’ai vu pire, une fois.'],
  ['brune','Ronce est arrivée avant toi, de trois pas. Je vous prends tous les deux, vous m’userez moins vite.'],
  ['brune','Trois passes à la quintaine. Rapporte-moi trois points, et on parlera d’armes.']]},
 {id:'quintaine',ch:2,t:'jeu',quoi:'quintaine',besoin:3,but:'Marque trois points à la quintaine',ou:[-36.9,78.6,1.6],apres:[
  ['brune','Tu es encore à cheval. C’est déjà mieux que Josse.'],
  ['brune','Justement, le voilà. Il en est à sa neuvième année, sois aimable.']]},
 {id:'josse',ch:2,t:'combat',rival:'josse',but:'Affronte Josse, l’élève le plus ancien',ou:[-31.2,66.4,2.5],dit:[
  ['rival','Bonjour, bonjour, bonjour !'],
  ['rival','Je frappe à droite, à droite, et… non, je ne dis rien, rien, rien.']],
  perdu:'Encore une fois, deux fois, trois fois ?',
  gagne:[['rival','Bravo, bravo, bra… aïe.'],['brune','Un noble traîne près du râtelier. Il cherche un combat, et un peu de monnaie.']]},
 {id:'adhemar',ch:2,t:'combat',rival:'adhemar',but:'Un noble te cherche, aux Lices',ou:[-30.6,68.9,2.5],don:'plastron',dit:[
  ['rival','Admire ce plastron. Je n’ai pas fini de le payer.'],
  ['rival','Je le joue contre toi. D’ailleurs, si on me demande, tu ne m’as pas vu.'],
  ['brune','Il parie toujours, il perd toujours. Concentre-toi.']],
  perdu:'Tiens, j’ai gagné ? Il doit y avoir une erreur, recommençons.',
  gagne:[['rival','Prends-le. De toute façon, il n’était à moi qu’à moitié.'],['brune','Bien. Montre-moi ton arme. … Non, cache-la, et va voir Garin.']]},
 {id:'affute',ch:2,t:'forge',etat:1,prix:40,a:'garin',but:'Fais dérouiller ton arme chez Garin',dit:[
  ['garin','Donne.'],
  ['garin','Hm, elle a dormi dans un étang. Pour quarante pièces, elle coupera autre chose que la conversation.']],
  apres:[['garin','Elle ne sera jamais belle. Elle sera honnête.',{cam:'toi',geste:'joie'}],['garin','Essaie-la à côté, sur Mère Taloche. Elle prête ses joues.']]},
 {id:'taloche',ch:2,t:'combat',rival:'taloche',but:'Mère Taloche t’attend devant la taverne',ou:'taverne',dit:[
  ['rival','Ton arme, tu la gardes. Moi, j’ai mes mains.'],
  ['rival','Trente ans que je mets les gens dehors. Tu verras, on s’y fait.']],
  perdu:'Allez, debout, je te garde une soupe. Après, on recommence.',
  gagne:[['rival','Tu as la joue solide. Passe manger, un de ces soirs.'],['rival','Mais ces genoux tout nus, ça me fait froid. Garin a des jambières, juste à côté.']]},
 {id:'jambes',ch:2,t:'achat',quoi:'jambes',prix:45,a:'garin',but:'Achète des jambières chez Garin',dit:[
  ['garin','Un beau plastron, et des genoux à l’air. Hm.'],
  ['garin','Des jambières. Pas de la même paire, mais de la même famille.']],
  apres:[['garin','Marche, tourne. … Hm, va.',{cam:'toi',geste:'joie'}],['garin','La rousse est passée. Elle t’attend aux Lices, et elle brille.']]},
 {id:'ronce2',ch:2,t:'combat',rival:'ronce2',but:'Ronce veut sa revanche, aux Lices',ou:[-31.4,66.2,2.5],dit:[
  ['rival','Un plastron, toi aussi ! On dirait deux théières.'],
  ['rival','Dame Brune regarde. Alors si je gagne, tu gémis un peu, d’accord ?']],
  perdu:'Tu n’as pas gémi. Allez, encore une.',
  gagne:[['rival','D’accord, d’accord. Je compte très mal, de toute façon.']]},
 {id:'cape',ch:2,t:'don',quoi:'cape',a:'brune',but:'Retrouve Dame Brune',dit:[
  ['brune','Mes élèves portent une cape. Comme ça, je vous repère de loin quand vous tombez.']],
  apres:[['brune','La nuit, quelqu’un s’entraîne dans l’arène. On l’appelle le Veilleur, et personne ne l’a jamais fait plier.'],
  ['brune','Moi, je dors, la nuit. Comme tout le monde.',{choix:[['Vous avez l’air fatiguée','Au travail.'],['Bonne nuit, alors','… Au travail.']]}],
  ['brune','Et fais-toi des amis. À la taverne, Gros-Louis cherche un bras à tordre.']]},
 // ==== Chapitre 3 ==================================================================================
 {id:'bras',ch:3,t:'jeu',quoi:'bras',besoin:1,but:'Bats Gros-Louis au bras de fer, à la taverne',ou:'taverne',apres:[
  ['groslouis','Bon. Tu as des bras, sous tes gants.'],
  ['groslouis','La capitaine Maëlle a perdu trois caisses, au port. Va la voir, dis que je t’envoie.']]},
 {id:'maelle',ch:3,t:'parle',a:'maelle',but:'La capitaine Maëlle cherche quelqu’un de solide, au port',dit:[
  ['maelle','Gros-Louis dit que tu tiens bon. Trois caisses ont quitté mon bateau, sans prévenir.'],
  ['maelle','Sur le quai, personne ne parle aux inconnus. Pêche un peu avec Goulven, et tu n’en seras plus un.']]},
 {id:'peche',ch:3,t:'jeu',quoi:'peche',besoin:1,but:'Pêche une prise au bout du ponton',ou:[50.2,76,1.6],apres:[
  ['goulven','Ça a mordu.'],
  ['goulven','Tu pêches comme tu te tiens : de travers. Je t’aime bien.'],
  ['goulven','Les caisses, demande à Loïc. Il les porte, et il n’a pas l’air fier.']]},
 {id:'loic',ch:3,t:'combat',rival:'loic',but:'Trouve Loïc, le docker, sur le quai',ou:[31.4,58.6,2.5],dit:[
  ['rival','Sur mon quai, on pose des caisses. On ne pose pas de questions.'],
  ['rival','Et là, je sens venir une question.']],
  perdu:'Pas de question, c’est mieux. Si tu insistes, je suis là.',
  gagne:[['rival','Les caisses, c’est Riffaud et Raffut. Moi, je les porte, c’est tout.']]},
 {id:'riffaud',ch:3,t:'combat',rival:'riffaud',but:'Coince Riffaud et Raffut, au bout du quai',ou:[31.6,81.4,2.5],dit:[
  ['rival','On est deux.'],
  ['rival','Raffut dit qu’on est plusieurs, même. Il compte mal, mais il tape bien.']],
  perdu:'Deux contre un, c’est un métier. Reviens quand tu veux.',
  gagne:[['rival','C’est la Murène qui paie ! Et elle paie mal, si tu veux savoir.']]},
 {id:'murene',ch:3,t:'combat',rival:'murene',but:'La Murène attend sur le ponton',ou:[41.5,76,2.4],don:'casque',dit:[
  ['rival','Tu as fait fuir mes porteurs, mes clients et mes mouettes.'],
  ['rival','Les mouettes, je peux pardonner. Viens.']],
  perdu:'Voilà. C’est calme, de nouveau.',
  gagne:[['rival','Reprends tes caisses. La troisième sent le hareng, je te préviens.'],['maelle','Sous la paille, il y a un casque, garde-le. Il a une bosse, elle est d’origine.']]},
 {id:'ronce3',ch:3,t:'combat',rival:'ronce3',but:'Ronce boude au bord du quai',ou:[33.2,71.2,2.5],dit:[
  ['rival','Tu règles les affaires des autres, maintenant ? C’est noble, et c’est agaçant.'],
  ['rival','Moi aussi, j’ai un casque, et il n’a pas de bosse. On remédie à ça ?']],
  perdu:'Et voilà une deuxième bosse, elle te va bien. Encore ?',
  gagne:[['rival','Bon, trois. Je commence à croire que ce n’est pas la lumière.'],['rival','Garde de la place, au tournoi. Je veux que ce soit toi.',{acte:'part'}]]},
 {id:'ecu',ch:3,t:'don',quoi:'ecu',a:'maelle',but:'Maëlle a quelque chose pour toi',dit:[
  ['maelle','Un couvercle de baril, cerclé de fer. Mes marins appellent ça un écu, quand je n’écoute pas.']]},
 {id:'chien',ch:3,t:'don',quoi:'chien',but:'Quelqu’un te suit',dit:[
  ['','Un chien mouillé te suit depuis le ponton. Il a l’air d’avoir pris une décision.',{acte:'chien',cam:'toi'}],
  ['','Il s’appelle Biscuit. C’est écrit sur le biscuit qu’il a volé.',{cam:'toi',geste:'joie'}]]},
 // ==== Chapitre 4 ==================================================================================
 {id:'eudes4',ch:4,t:'parle',a:'garde2',but:'Eudes veut te parler, devant l’hôtel de ville',dit:[
  ['garde2','Tu dors encore sur le banc de la place ? Le banc se plaint.'],
  ['garde2','La maison de la place est vide. Elle est à Grippe-Sou, comme tout ce qui grince par ici.']]},
 {id:'cornebique',ch:4,t:'combat',rival:'cornebique',but:'Va voir la maison à louer, sur la place',ou:'logis',dit:[
  ['rival','Pas de visite ! Maître Grippe-Sou a dit : pas de visite, et surtout pas de chien.'],
  ['rival','Mes chèvres gardent mieux que moi. Mais elles sont en pause.']],
  perdu:'Même mes chèvres tapent plus fort. Reviens quand tu les auras battues.',
  gagne:[['rival','Bon, visite. Mais essuie tes pieds, et ceux du chien.']]},
 {id:'ysengrine',ch:4,t:'combat',rival:'ysengrine',but:'Quelqu’un te suit, sous l’arche de la rue des Bannières',ou:[.5,54.2,2.5],dit:[
  ['rival','On m’a payée pour te faire peur. Bouh.'],
  ['rival','Ça n’a pas l’air de marcher. Passons à la formule complète.']],
  perdu:'Satisfaction garantie. On recommence, c’est le même prix.',
  gagne:[['rival','Je le rembourserai. À moitié.'],['rival','Il envoie les huissiers, demain. Ils sont deux, et ils n’ont pas d’humour.']]},
 {id:'huissiers',ch:4,t:'combat',rival:'saisie',but:'Les huissiers t’attendent, devant le tableau de la place',ou:[-2.6,59.4,2.6],dit:[
  ['rival','Maître Saisie, et mon confrère, Maître Reprise. Nous avons un papier.'],
  ['rival','Il dit que tu nous dois une maison que tu n’as pas.'],
  ['','Deux contre toi, ça ne se fait pas, dit Ronce en arrivant. Sauf si elle vient aussi.',{cam:'toi'}]],
  perdu:'Nous repasserons. Nous repassons toujours.',
  gagne:[['rival','Le papier dit aussi que nous pouvons nous tromper. En bas, en petit.']]},
 {id:'grippesou',ch:4,t:'combat',rival:'grippesou',but:'Affronte Grippe-Sou pour la maison',ou:'logis',don:'clef',dit:[
  ['rival','Cette maison est à moi, et cette place aussi. Ce duel, je l’ai payé d’avance.'],
  ['rival','Si tu gagnes, tu as la clef. Si je gagne, tu repeins mes volets.']],
  perdu:'Bleu ciel, les volets. Ou bien on recommence, si tu préfères.',
  gagne:[['rival','Prends la clef. Le toit fuit, l’escalier grince et la voisine chante, bon courage.']]},
 {id:'maison',ch:4,t:'maison',but:'Ouvre la porte de ta maison',ou:'logis',dit:[
  ['','Une table, un lit, une araignée. C’est chez toi.'],
  ['','L’araignée était là avant. On trouvera un arrangement.'],
  ['','Sur la table, un mot de Sœur Isaure : « C’est prêt. Viens vite, il s’impatiente. »']]},
 {id:'cimier',ch:4,t:'don',quoi:'cimier',a:'isaure',but:'Sœur Isaure t’attend, au Heaume d’Argent',dit:[
  ['isaure','Un casque sans cimier, c’est une soupe sans pain.'],
  ['isaure','Je l’ai cousu cette nuit. Il est un peu fier, tu lui apprendras.'],
  ['isaure','Et passe voir Aubin. Il a une idée. Il en a toujours une.']]},
 {id:'entree',ch:4,t:'don',quoi:'entree',a:'aubin',but:'Aubin a une idée pour ton entrée en lice',dit:[
  ['aubin','Avis à tous ! Euh… avis à toi : on n’entre pas au tournoi en regardant ses pieds.'],
  ['aubin','J’ai prévenu les tambours. Essaie d’arriver en même temps qu’eux.'],
  ['aubin','Et file t’inscrire ! Clarisse a posé son tableau près de l’estrade.']]},
 // ==== Chapitre 5 ==================================================================================
 {id:'clarisse',ch:5,poses:tableau,t:'parle',a:'clarisse',but:'Inscris-toi au Grand Tournoi, auprès de Clarisse',dit:[
  ['clarisse','Les inscriptions sont closes depuis hier. … Ah, c’est toi, alors elles rouvrent.'],
  ['clarisse','Seize noms au tableau. À la fin il n’en reste qu’un, et moi j’ai mal au poignet.'],
  ['clarisse','Ton arme a vu du pays, dis donc. Garin t’attend avant le premier tour.']]},
 {id:'neuve',ch:5,poses:tableau,t:'forge',etat:2,prix:60,a:'garin',but:'Garin veut revoir ton arme avant le tournoi',dit:[
  ['garin','Ta vieille ferraille. Donne.'],
  ['garin','Soixante pièces. J’y passe la nuit, et tu ne la reconnaîtras pas.']],
  apres:[['garin','Voilà, c’est la même. J’ai seulement enlevé ce qui n’était pas elle.',{cam:'toi',geste:'joie'}],['','C’est le plus long discours de Garin. Il s’assoit.',{cam:'toi'}]]},
 {id:'blanchefleur',ch:5,poses:tableau,t:'combat',rival:'blanchefleur',but:'Premier tour : Blanchefleur',ou:[2.2,71.6,2.5],dit:[
  ['rival','Je te prie de bien vouloir tomber. Merci d’avance.'],
  ['clarisse','Premier tour ! Les excuses se font après.']],
  perdu:'Oh, je suis navrée. Veux-tu réessayer ?',
  gagne:[['rival','C’était très bien frappé. Pardon, bravo.']]},
 {id:'boniface',ch:5,poses:tableau,t:'combat',rival:'boniface',but:'Quart de finale : Frère Boniface',ou:[-2.4,71.8,2.5],dit:[
  ['rival','La paix soit avec toi.'],
  ['rival','Le marteau aussi, dans un petit instant.']],
  perdu:'Je prierai pour ton casque. Relève-toi, mon marteau a encore faim.',
  gagne:[['rival','Amen. Quelqu’un a vu ma sandale ?']]},
 {id:'ronce4',ch:5,poses:tableau,t:'combat',rival:'ronce4',but:'Demi-finale : Ronce',ou:[2.4,61.9,2.5],dit:[
  ['rival','On avait dit : sans rancune.'],
  ['rival','Alors fais de ton mieux. Sinon, là, j’en aurai.']],
  perdu:'Non, pas comme ça. Relève-toi, et recommence pour de vrai.',
  gagne:[['rival','J’étais prête, cette fois. Toi, tu l’étais encore plus.'],['rival','Gagne-la, cette coupe. Que je puisse dire que je n’ai perdu que contre elle.']]},
 {id:'galeran',ch:5,poses:tableau,t:'combat',rival:'galeran',but:'La finale : Messire Galéran',ou:[.2,72.4,2.5],don:'coupe',dit:[
  ['rival','Quarante-deux combats, quarante-deux victoires. J’ai aussi gagné aux dés.'],
  ['clarisse','La finale ! Que les tambours tiennent bon, moi je m’assois.']],
  perdu:'Quarante-trois. Mais je t’en prie, essaie encore.',
  gagne:[['rival','Quarante-deux victoires, et une défaite. Tiens, ça fait du bien.'],['aubin','AVIS À TOUS, la coupe est à {nom} ! À tous, à tous, à tous !',{geste:'joie'}],['','Cette nuit-là, la ville dort. Devant l’arène, une lanterne est allumée.',{acte:'nuit',cam:[0,2.2,40,0,2.6,30,55]}]]},
 {id:'veilleur',ch:5,t:'combat',rival:'veilleur',but:'Une lanterne brille devant l’arène',ou:[-1.1,31.7,2.6],don:'ecole',dit:[
  ['rival','…'],
  ['rival','Quelqu’un avec un nom, enfin. Entre.']],
  perdu:'Bloquer, c’est bien. Bloquer au dernier moment, c’est mieux.',
  gagne:[['','Le Veilleur pose un genou à terre. Puis il ôte son casque.',{cam:'rival',acte:'devoile'}],['rival','Je dors, la nuit. Comme tout le monde.',{qui:'Dame Brune, le Veilleur'}],['rival','Vingt ans que j’attends quelqu’un qui me fasse poser un genou. Tu en as mis, du temps.',{qui:'Dame Brune, le Veilleur'}],['rival','Demain, c’est toi qui tiens l’école. Moi, je vais enfin dormir pour de vrai.',{qui:'Dame Brune, le Veilleur'}]]},
 {id:'fin',ch:5,t:'fin',but:'Ton histoire est écrite. La ville est à toi',dit:[
  ['','Un matin, sur le sentier, quelqu’un arrive à pied. En braies.',{cam:[33,2.6,17.6,22,1.75,31],acte:'nouveau'}],
  ['','Eudes ouvre un œil. « Halte… oh non, encore. »',{cam:camPorte}],
  ['','Tu poses ton arme, et tu vas lui montrer où l’on ramasse la première.',{cam:'toi',geste:'joie'}]]}]
 // Ce que l'on écrit sous une première arme.
 R9.armes={
  sword:{nom:['Épée rouillée','Épée dérouillée','Ton épée'],mot:'Ébréchée, un peu tordue, et bandée comme un vieux genou. Mais c’est la tienne.'},
  axe:{nom:['Hache rouillée','Hache dérouillée','Ta hache'],mot:'Elle a surtout coupé du bois. Mal. Avec toi, elle va voir du pays.'},
  spear:{nom:['Lance rouillée','Lance dérouillée','Ta lance'],mot:'Un manche à balai qui a réussi sa vie. Et qui porte loin.'},
  hammer:{nom:['Marteau rouillé','Marteau dérouillé','Ton marteau'],mot:'Il enfonce les clous, les portes et les discussions. Lentement, mais bien.'}}
 // Ce que l'on gagne : nom, phrase.
 R9.dons={
  gants:['Des gants ferrés','Tes mains ne craignent plus grand-chose.'],plastron:['Un beau plastron','À moitié payé. L’autre moitié, c’est le problème d’un autre.'],jambes:['Des jambières','Deux genoux de moins à protéger.'],
  casque:['Un casque, avec sa bosse','La bosse est d’origine.'],ecu:['Un écu','Autrefois, il fermait un baril de harengs.'],cape:['La cape des élèves','Pour qu’on te voie tomber de loin. Ou pas.'],cimier:['Un cimier','Il est un peu fier.'],
  chien:['Biscuit, le chien','Il t’a choisi une bonne fois.'],clef:['La clef de la maison','Elle grince. C’est normal.'],entree:['Une entrée avec tambours','Essaie d’arriver en même temps qu’eux.'],coupe:['La coupe du Grand Tournoi','Ton nom y tient juste. Et une couronne pour ton casque.'],ecole:['L’école d’armes, et le casque du Veilleur','Première leçon demain, à l’aube.']}
 // Ce qu'on te dit quand ce n'est pas encore pour toi.
 R9.refus={ville:['Eudes, garde','La ville reste fermée tant qu’Aubin n’a pas ton nom. Et ton nom, il se gagne.'],logis:['La maison vide','La porte est fermée. Dans la poussière, une araignée a écrit : À LOUER.'],tournoi:['Clarisse, arbitre du Tournoi','Le tournoi, ce sera ton dernier chapitre. Reviens avec un casque et un toit.'],gala:['Aubin, héraut','Le Grand Tournoi se prépare. Tu y auras ta place, au bon moment.'],monture:['Basile, oiseleur','Un cheval, à toi ? Il lui faudrait une écurie. Commence par une maison.']}
 // Pour gagner quelques pièces, quand il en manque.
 R9.manque=['Il te manque {n} pièces. Rends un service en ville, ou va pêcher.','Garin tend la main, la regarde, et la referme. Il manque {n} pièces.']
 return R9
})()
Object.assign(figures9,recit9.visages)
// Titre, victoires, duels et série de chacun, pour les écriteaux (presente.js).
Object.assign(roles9,{'Colin Paille-au-Nez':'Valet de ferme|0|1|0','Perrette Manche-à-Balai':'Balayeuse des gradins|3|9|0','Ronce':'Arrivée ce matin|1|1|1','Josse Trois-Fois':'Élève depuis neuf ans|9|27|0','Mère Taloche':'Ordre et paix à la taverne|212|214|40','Sire Adhémar de Courte-Bourse':'Noble, à crédit|2|31|0',
 'Loïc Tape-Dur':'Docker du quai|18|26|2','Riffaud':'Jumeau, l’aîné|14|22|2','Raffut':'Jumeau, le cadet|14|22|2','La Murène':'Ombre du port|33|37|9','Père Cornebique':'Gardien de chèvres|21|33|1','Dame Ysengrine':'Fait peur, sur commande|39|46|5','Maître Saisie':'Huissier, le matin|51|60|6','Maître Reprise':'Huissier, l’après-midi|51|60|6','Enguerrand Grippe-Sou':'Propriétaire|44|48|11',
 'Blanchefleur de Haute-Tour':'Première au tableau|58|64|8','Frère Boniface':'Moine, main lourde|63|70|7','Messire Galéran':'L’Invaincu|42|42|42','Le Veilleur':'Personne n’a vu son visage|300|300|300'})
//@@ recit.js
'use strict'
// Le mode Histoire. On arrive à Heaumebourg en braies, sans arme et sans une pièce ; vingt combats plus tard, on tient l'école d'armes.
// Le livre (recit-textes.js) dit les pas dans l'ordre ; ce fichier les joue : la ligne d'objectif et le fil d'or, les petites scènes, les rivaux que l'on
// rencontre en ville puis dans l'arène, ce que l'on y gagne. Une seule règle à part : on y porte ce que l'on a (nippes.js). Mêmes coups, même vie, même énergie pour tous.
//   recit.on            la partie en cours est celle de l'histoire (parties.js)      recit.etat      le carnet : pas, pièces, armes, combats gagnés
//   recit.entrer()      depuis le menu ; reprend où l'on en était                     recit.sortir()  rend la partie libre
//   recit.etiquette()   ce que la planche du menu écrit sous « Histoire »             recit.duel      le combat en cours, s'il est de l'histoire
// Perdre ne coûte rien : on retente tout de suite, et après deux défaites le rival baisse un peu sa garde, sans le dire.
const recit={duel:null,etat:null}
{
 const J=recit,N=nippes,L9=recit9,PAS=L9.pas,dom=typeof document.createElement==='function'&&!!document.body,rang=id=>PAS.findIndex(p=>p.id===id)
 Object.defineProperty(J,'on',{get:()=>partie.courante==='histoire'})
 // ---- Le carnet de l'histoire --------------------------------------------------------------------------------
 const neuf=()=>({v:1,pas:PAS[0].id,pieces:{},armes:{},arme:'',gagnes:{},echecs:{},dits:{},ouvert:0,clef:0,carte:0,fini:0,reflet:0})
 const lire=v=>{
  const o=neuf();if(!v||typeof v!=='object'||Array.isArray(v))return o
  const table=(q,ok)=>Object.fromEntries(Object.entries(q&&typeof q==='object'&&!Array.isArray(q)?q:{}).filter(([k,n])=>ok(k)&&Number.isFinite(+n)).map(([k,n])=>[k,clamp(floor(+n),0,999)]))
  if(rang(v.pas)>=0)o.pas=v.pas;o.pieces=table(v.pieces,k=>k in N.noms);o.armes=table(v.armes,k=>weaponStats[k]&&k!=='hands');for(const k in o.armes)o.armes[k]=min(2,o.armes[k]);if(o.armes[v.arme]!==undefined)o.arme=v.arme
  o.gagnes=table(v.gagnes,k=>rang(k)>=0);o.echecs=table(v.echecs,k=>rang(k)>=0);o.dits=table(v.dits,k=>rang(k)>=0);for(const k of ['ouvert','clef','carte','fini','reflet'])o[k]=clamp(floor(+v[k]||0),0,9);return o
 }
 let E=J.etat=neuf();partie.volet('recit',v=>{E=J.etat=lire(v)},()=>J.on?E:undefined)
 const garder=()=>keep.set('recit',E),P=()=>PAS[max(0,rang(E.pas))],apres=id=>rang(E.pas)>rang(id)
 const ailleurs=()=>{const ici=partie.courante;partie.courante='histoire';const v=keep.get('recit',null);partie.courante=ici;return lire(v)}
 J.etiquette=()=>{if(!partie.commencee('histoire'))return 'Commencer';const e=J.on?E:ailleurs();return e.fini?'La ville est à toi':'Reprendre · chapitre '+PAS[rang(e.pas)].ch}
 // Les pièces de la bourse et celles du carnet disent la même chose : une arme gagnée est la première que l'on possède, et la seule.
 const accorder=()=>{if(!J.on)return;const L=Object.keys(E.armes);if(E.arme){purse.owned.arme=[...new Set([...L,...purse.owned.arme.filter(k=>k!=='sword'||L.includes('sword'))])];if(!purse.owned.arme.includes(purse.worn.arme))purse.worn.arme=E.arme}}
 // En dehors de l'histoire, tout redevient comme avant : armure entière, râteliers neufs, épée offerte.
 const prixEpee=70,habiller=()=>{
  if(!J.on){if(typeof debut13==='object'&&debut13.actif())return;for(const p of [...fighters,b])if(p.nippes||p.etatArme!=null){p.etatArme=undefined;p.armeVille='';N.mettre(p,null)}if(N.rateliers<2)N.ranger(2);wares.arme.items.sword.price=0;return}
  accorder();wares.arme.items.sword.price=prixEpee;a.armeVille=E.arme;a.etatArme=E.arme?E.armes[E.arme]:undefined;N.mettre(a,E.pieces)}
 // ---- Entrer, sortir ---------------------------------------------------------------------------------------------
 // La manette vise aussi le choix de la première arme (manette.js se charge après nous).
 let visee9=false;const aLaManette=()=>{if(visee9||typeof manette!=='object')return;visee9=true;manette.plans.unshift(()=>butin||null)}
 let attend13=false // la question de la barque est posée : le pas se mettra en route après la réponse
 J.entrer=()=>{aLaManette()
  const neuve=!partie.commencee('histoire');if(neuve)partie.vierge.bourse={coins:0,name:[...purse.name]};
  if(!J.on)partie.entrer('histoire');J.duel=null;foeLook=null;if(!roam.active)roam.enter();mend(a);const p=P();placer(...(p.place||(E.ouvert?[0,33.6,PI]:[.3,32.6,PI])));poser();ciel9(cielA,true);
  // Qui a commencé avant la barque garde sa tête ; on lui propose d'y passer, une seule fois (reflet.js).
  if(!neuve&&!E.reflet){E.reflet=1;garder();attend13=true;reflet13.proposer(()=>reflet13.ouvrir({retouche:true,voile:true,fin(){placer(...(p.place||(E.ouvert?[0,33.6,PI]:[.3,32.6,PI])));habiller()}}),hush)}else lancer();return neuve}
 J.sortir=()=>{if(!J.on)return false;fermer();J.duel=null;foeLook=null;ranger9();partie.sortir();habiller();mood=keep.get('heure','auto');if(!moods[mood])mood='auto';marquer();return true}
 J.effacer=()=>{if(J.on)J.sortir();partie.effacer('histoire');E=J.etat=neuf()}
 const marquer=()=>{if(!dom)return;const c=document.body.classList;c.toggle('histoire9',J.on);c.toggle('sansville9',J.on&&!E.ouvert);if(!J.on)ecrire('')}
 listeners.push((name,e)=>{if(name==='partie'){habiller();marquer()}})
 const placer=(x,z,h)=>{const w=toWorld(x,z);dismount(a,true);Object.assign(a,{x:w.x,z:w.z,h:gateAngle+(h??PI)});here={x,z};a.floor=here.z>19.4?ground(x,z):level(w.x,w.z);for(const l of a.legs){l.px=null;l.swing=null}a.root.position.set(a.x,a.floor,a.z);a.cape.reset?.();yaw=a.h;setOutside(z>25);seen=''}
 // ---- Qui est où ----------------------------------------------------------------------------------------------------
 const chez={garin:'forge',isaure:'heaumier',aubin:'registre',odile:'tailleur',basile:'menagerie'},postes=new Map(),tenus=new Set()
 // Ceux que l'histoire attend ne rentrent pas chez eux : leur journée s'arrête, le temps qu'on leur parle (journees.js).
 {const v0=vieDuJour;vieDuJour=function(n,d){return tenus.has(n.id)?false:v0(n,d)}}
 // Tenir quelqu'un à une place, le temps d'une scène ; il retrouve la sienne ensuite.
 const poster=(id,x,z,h)=>{const n=typeof personne==='function'&&personne(id);if(!n)return null
  if(!postes.has(id))postes.set(id,{x:n.x,z:n.z,h:n.h,turn:n.turn,haut:n.haut,fixe:n.fixe,fixe0:n.fixe0,siege:n.siege,assis:n.assis,poste7:n.poste7&&{...n.poste7}})
  n.poste7={x,z,h,haut:0,siege:0,assis:false};Object.assign(n,{x,z,h,turn:h,haut:0,fixe:true,fixe0:true,siege:0,assis:false,absent:false,voile:1,but:null,cible:null,cause:null,vx:0,vz:0});tenus.add(id);if(n.jour)auPoste7(n);return n}
 const rendre9=id=>{const o=postes.get(id),n=o&&personne(id);if(!n)return;postes.delete(id);tenus.delete(id);const p=o.poste7||{x:o.x,z:o.z,h:o.turn??o.h,haut:o.haut||0,siege:o.siege,assis:o.assis};Object.assign(n,o,{poste7:n.jour?p:undefined,fixe0:n.jour?o.fixe0??o.fixe:undefined,absent:false});if(n.jour)auPoste7(n)}
 // Celui que l'on cherche est à son poste, quelle que soit l'heure.
 const retenir=id=>{const n=typeof personne==='function'&&personne(id);if(!n)return null;tenus.add(id);if(!postes.has(id)&&n.jour&&!n.jour.dedans&&(n.jour.etat!=='poste'||n.absent)){if(n.guet&&typeof veille7==='function')veille7(n,false);auPoste7(n)}return n}
 const lieuDe=k=>{ // un lieu ou quelqu'un, en repère de ville : [x, z, rayon]
  if(Array.isArray(k))return [k[0],k[1],k[2]||2.2];const s=chez[k]&&!postes.has(k)&&shops.find(s=>s.id===chez[k]);if(s)return [s.x,s.z,1.9]
  const D=doors.find(d=>d.id===k);if(D)return [D.x,D.z,k==='logis'?1.8:2.2];const n=typeof personne==='function'&&personne(k);return n?[n.x,n.z,2.4]:null}
 // ---- Le rival, debout en ville : le même chevalier que l'on retrouvera dans l'arène -------------------------------------
 let acteur=null,tag=null
 const lever9=(id,[x,z],h,q)=>{if(!L9.rivaux[id])return;const r={...L9.rivaux[id],...q};b.enVille=true;Object.assign(b,{k:'',u:0,air:null,carry:null,loot:null,alt:0,force:0,block:0,flash:0,wobble:0,tuck:0,balance:0,sol:null,calm:1,salute:0,armed:false,pose:null,point:null})
  mend(b);dress(b,{...starter,...r.tenue});if(typeof donnerVisage==='function')donnerVisage(b,visageDe(r.nom));b.armeVille=r.arme;b.etatArme=r.arme==='hands'?undefined:r.etat;N.mettre(b,r.pieces);b.armed=false;equip(b,'sword');b.armed=false
  const w=toWorld(x,z);Object.assign(b,{x:w.x,z:w.z,prevX:w.x,prevZ:w.z,floor:ground(x,z),h:gateAngle+(h??0),v:0,walk:0});for(const l of b.legs){l.px=null;l.swing=null}b.cape.reset?.();b.root.traverse(o=>{if(!o.isLight)o.layers.enable(0)});b.root.visible=true;b.shadow.visible=true
  acteur={id,r,x,z,h:h??null,va:null};b.root.position.set(b.x,b.floor,b.z);if(!film)anneaux(true)}
 const coucher=()=>{if(!acteur)return;acteur=null;if(!film)anneaux(true);b.enVille=false;b.shadow.visible=false;if(roam.active){Object.assign(b,{x:-60*gS,z:-60*gC,floor:0});b.root.position.set(b.x,-40,b.z);b.root.traverse(o=>{if(!o.isLight)o.layers.disable(0)})}if(tag)tag.style.display='none'}
 const jouerActeur=d=>{const o=acteur;if(!o)return;b.prevX=b.x;b.prevZ=b.z;b.salute=max(0,(b.salute||0)-d)
  if(o.va){const [X,Z,v,fin]=o.va,dx=X-o.x,dz=Z-o.z,L=hypot(dx,dz);if(L<.12){o.va=null;fin?.()}else{const s=min(L,v*d);o.x+=dx/L*s;o.z+=dz/L*s;const w=toWorld(o.x,o.z);b.x=w.x;b.z=w.z;b.floor=ground(o.x,o.z);b.h+=angleDiff(gateAngle+atan2(-dx,-dz),b.h)*min(1,d*8)}}
  if(!acteur)return;if(!o.va){const L=dist(a,b),vers=L<9?angle(b,a):o.h!==null?gateAngle+o.h:b.h;b.h+=angleDiff(vers,b.h)*min(1,d*3.4)
   const manque=1.15-L;if(manque>0&&!film){const h=angle(b,a);a.x-=sin(h)*manque*.6;a.z-=cos(h)*manque*.6}}
  animate(b,d);b.root.updateMatrixWorld(true)}
 J.acteur=()=>acteur
 // Le nom, au-dessus de sa tête, tant que l'on ne se parle pas.
 const nommer=()=>{if(!dom)return;const o=acteur,on=o&&!speech&&!sheet&&!pastime&&!roomNow&&dist(a,b)<16;if(!on){if(tag)tag.style.display='none';return}
  if(!tag){tag=make('div','tag recit9');$('#tags').append?.(tag)}if(tag.nom9!==o.r.nom){tag.nom9=o.r.nom;tag.replaceChildren(o.r.nom,make('small','',o.r.titre))}
  vue9.set(b.x,b.floor+(b.nippes?.casque?2.5:2.32),b.z).project(camera);const vu=vue9.z<1&&abs(vue9.x)<1.1&&abs(vue9.y)<1.1;tag.style.display=vu?'block':'none';if(vu)tag.style.transform=`translate(${((vue9.x+1)*innerWidth/2).toFixed(1)}px,${((1-vue9.y)*innerHeight/2).toFixed(1)}px) translate(-50%,-100%)`}
 const vue9=V()
 // ---- La barrière de la rue ---------------------------------------------------------------------------------------------
 let barriere=null
 const batirBarriere=()=>{if(barriere||!builtTown)return;const z=L9.porte.z,x0=mid(z),g=group(town,x0,ground(x0,z),z),M=new Mason(),bois=0x7a4a2c,fer=0x3a3f4a
  // Un poteau de chaque côté, un contrepoids de pierre, une perche rayée ; à gauche, le pupitre d'Aubin et son registre ouvert.
  for(const f of [-1,1]){M.box(f*2.18,.62,0,.17,1.24,.17,bois,11);M.box(f*2.18,1.27,0,.23,.07,.23,fer);M.ball(f*2.18,1.37,0,.075,.075,.075,brass,0,9);M.box(f*2.18,.06,0,.3,.12,.3,0x9a8a72,3)}
  const ax=L9.porte.aubin[0]-x0,az=L9.porte.aubin[1]-z-.62;M.at(ax,0,az,.15,()=>{M.box(0,.42,0,.1,.84,.1,bois,11);M.box(0,.03,0,.42,.06,.36,bois,11);M.at(0,.92,0,0,()=>{M.box(0,0,0,.62,.05,.44,bois,11);M.box(0,-.02,-.2,.62,.09,.03,bois,11);for(const f of [-1,1])M.at(f*.135,.05,0,0,()=>M.box(0,0,0,.26,.05,.34,0xf6ead0,9),{rz:f*.09});M.box(0,.045,0,.03,.04,.36,0x7a1f1c,9)},{rx:.42})})
  post(x0+ax,z+az,.34);M.build(g);const pivot=group(g,-2.18,1.06,-.13),B=new Mason();for(let i=0;i<11;i++)B.cyl(.12+i*.42,0,0,.052,.052,.42,i%2?0xf6ead0:0xb52a2a,0,10,{rz:PI/2});B.box(-.34,0,0,.5,.1,.1,bois,11);B.box(-.58,-.02,0,.26,.34,.3,0x8f8577,3);B.cyl(-.0,0,0,.09,.09,.2,fer,0,10,{rx:PI/2});B.box(2.3,-.24,.0,.62,.34,.035,0xead6a6,9);for(const q of [-.24,.24])B.box(2.3+q,-.05,0,.02,.1,.02,fer)
  B.build(pivot);barriere={g,pivot,ouvre:0,but:0,mur:null,pupitre:{x:x0+ax,z:z+az}};g.traverse(o=>{if(o.isMesh)o.userData.scenery=true})}
 const fermerRue=oui=>{batirBarriere();const o=barriere;if(!o)return;o.but=oui?0:1;if(oui&&!o.mur){wall(mid(L9.porte.z),L9.porte.z,4.9,.26,false);o.mur=solids.at(-1)}else if(!oui&&o.mur){const i=solids.indexOf(o.mur);if(i>=0)solids.splice(i,1);o.mur=null}}
 const bougerBarriere=d=>{const o=barriere;if(!o)return;const v=o.but>o.ouvre?.75:1.6;o.ouvre=clamp(o.ouvre+clamp(o.but-o.ouvre,-v*d,v*d));o.pivot.rotation.z=1.36*ease(o.ouvre);o.g.visible=J.on&&!roomNow}
 // ---- Mettre la ville à l'heure de l'histoire --------------------------------------------------------------------------------
 const heures9=['','matin','jour','soir','jour','jour'],heureDe=p=>p.id==='veilleur'?'nuit':p.id==='fin'?'matin':p.id==='murene'||p.id==='huissiers'?'soir':heures9[p.ch]
 let heureA=''
 // Le ciel de l'histoire passe avant celui des saisons : l'arrivée, le dernier combat et la dernière image se jouent par temps clair, jamais sous la pluie ni dans la brume.
 // Entre les deux, la ville suit son calendrier. Pendant la fête de l'hiver, la neige reste au sol sous ce ciel clair (saisons.js).
 const clairs=new Set(['arrivee','miroir','porte','garde','colin','arme','ouverte','rencontre','veilleur','fin']);let cielA=null
 const ciel9=(k,net)=>{if(typeof saisons12!=='object')return;if(k!==cielA){if(k||saisons12.force===cielA)saisons12.force=k;cielA=k}if(net)saisons12.poser?.()}
 const poser=()=>{
  habiller();marquer();if(!J.on||!roam.active)return;const p=P(),ferme=!E.ouvert,h=E.fini?'':heureDe(p);if(h&&h!==heureA){heureA=h;mood=h;if(typeof journees==='object'){journees.humeur=h;journees.derive=300}}
  ciel9(!E.fini&&clairs.has(p.id)?'soleil':null)
  fermerRue(ferme);if(barriere&&ferme)barriere.ouvre=0
  if(ferme){poster('garde2',...L9.porte.eudes,.25);poster('aubin',...L9.porte.aubin,-.2)}else{if(p.id==='fin'&&!E.fini)poster('garde2',...L9.porte.eudes,.25);else rendre9('garde2');rendre9('aubin')}
  {const L=p.poses||[];for(const id of [...postes.keys()])if(!['garde2','aubin'].includes(id)&&!L.some(q=>q[0]===id))rendre9(id);if(!ferme&&!E.fini)for(const q of L)poster(...q)} // pour la dernière image, Eudes est revenu à la porte
  tenus.clear();for(const id of postes.keys())tenus.add(id);const s=p.t==='service'&&errands[p.quoi]?.steps||[];for(const id of [p.a,PAS[rang(p.id)+1]?.a,...s.map(q=>q.talk),...[p.dit,p.gagne,p.apres].flatMap(L=>(L||[]).map(l=>l[0]))])if(id&&id!=='rival'&&id!=='toi')retenir(id)
  coucher();if(p.rival&&!E.fini){const o=ouRival(p);if(o)lever9(p.rival,o,o[2],p.tenue)}}
 J.poser=poser
 // Où se tient le rival : à l'endroit dit, ou devant la porte dont on parle.
 const ouRival=p=>{if(p.poste)return p.poste;if(Array.isArray(p.ou))return [p.ou[0],p.ou[1]];const D=doors.find(d=>d.id===p.ou);if(!D)return null;const h=atan2(-D.x,-(D.z-67)),k=1.5;return [D.x+sin(h)*k+.6*cos(h),D.z+cos(h)*k-.6*sin(h)]}
 // ---- La ligne d'objectif --------------------------------------------------------------------------------------------------------
 let ligne=null,ecrit=''
 const ecrire=s=>{if(s===ecrit)return;ecrit=s;J.objectif=s;if(!dom)return;if(!ligne){ligne=make('button','');ligne.id='objectif9';ligne.type='button';ligne.setAttribute('aria-live','polite');ligne.append(make('i',''),make('span',''));ligne.onclick=()=>{if(!roam.active){billets.lu=t;ligne.classList.toggle('plie26');return}if(J.on)J.toucher?J.toucher():guider(true)};document.body.append(ligne)}
  ligne.hidden=!s;if(J.peindre)J.peindre(ligne,s);else ligne.lastChild.textContent=s;ligne.classList.remove('neuf9');void ligne.offsetWidth;if(s)ligne.classList.add('neuf9')}
 const but=p=>E.fini?'':p.t==='service'&&duty.open[p.quoi]?stepOf(p.quoi).hint:p.but
 // Le fil d'or (guide.js) mène tout seul au prochain endroit ; si l'on en demande un autre sur le plan, on le laisse.
 const cible=p=>{if(p.t==='combat'&&acteur?.id===p.rival&&!acteur.va)return [acteur.x,acteur.z,2.5];if(p.t==='service'&&duty.open[p.quoi]){const n=stepOf(p.quoi)?.talk&&personne(stepOf(p.quoi).talk),o=n?null:whereIs(p.quoi);return n?[n.x,n.z,2.4]:o&&[o.x,o.z,o.reach||1.6]}return p.ou||p.a?lieuDe(p.ou||p.a):null}
 const guider=dit=>{const p=P(),c=E.fini?null:cible(p);if(!c)return;if(roomNow){if(dit)say(p.t==='jeu'?'C’est ici':'Sors d’abord : la suite est dehors',2);return}goal={name:but(p),x:c[0],z:c[1],reach:max(1.2,c[2]-.2),recit:true,quoi:J.signe?.(p)};if(dit)say('Suis le fil d’or',1.8)}
 // Pour qui montre le chemin et tient le carnet (guide.js, quete.js) : le pas en cours, où il se passe, et ce qu'il dit.
 J.pas=P;J.cible=()=>E.fini?null:cible(P());J.but=()=>but(P());J.guider=guider;J.rang=rang
 // ---- Les petites scènes -------------------------------------------------------------------------------------------------------------
 // Une suite de répliques ; un toucher passe à la suivante, « Passer » saute tout. L'œil : celui des causeries quand quelqu'un parle, ou un plan dit par le livre.
 let film=null
 const nomme=s=>s.replace(/\{nom\}/g,knightName(purse.name)).replace(/\{n\}/g,String(film?.n??'')).replace(/ ([!?:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0')
 // Les plans : 'toi' de face, 'pieds' de plus bas, 'dos', 'rival' (son portrait), 'duo' (les deux, de trois quarts), 'lui' (qui parle), ou [œil, but] en repère de ville.
 // Le parchemin prend le bas de l'image : chaque plan dit la hauteur que l'on vise, et le corps tient au-dessus.
 const haut9=()=>camera.aspect<.8,deFace=(q,D,y,vise,phi=.32)=>{const h=q.h+phi;return {p:[q.x-sin(h)*D,q.floor+y,q.z-cos(h)*D],c:[q.x,q.floor+vise,q.z],net:true}}
 // La vue est-elle dégagée de l'œil au but ? Ni mur, ni étal, ni pupitre, ni passant, ni rival : il se voilerait pour laisser voir, ou cacherait celui que l'on montre. 1 : rien ne gêne.
 const dedans9=(o,x,z)=>o.c!==undefined?horsDe(o,{x,z},.12):o.r?hypot(x-o.x,z-o.z)<o.r+.12:abs(x-o.x)<o.w+.12&&abs(z-o.z)<o.d+.12
 const vue3=(x,z,y,X,Z,sauf,large)=>{const p=toTown(x,z),q=toTown(X,Z),dx=q.x-p.x,dz=q.z-p.z,L=dx*dx+dz*dz||1;let n=1;for(let i=0;i<9;i++){const u=i/9,x9=mix(p.x,q.x,u),z9=mix(p.z,q.z,u);if(!clearView(x9,z9,y))return u*.5;if(i<8&&pres(x9,z9).some(o=>!o.tall&&dedans9(o,x9,z9)))n=.7}
  for(const o of [...folk,...(barriere?.g.visible?[barriere.pupitre]:[]),...(acteur&&sauf!==acteur?[acteur]:[])]){if(o===sauf||o.absent)continue;const u=((o.x-p.x)*dx+(o.z-p.z)*dz)/L;const cote=hypot(p.x+dx*u-o.x,p.z+dz*u-o.z);if(u>-.12&&u<.93&&cote<.66)return .3;if(large&&u>-.1&&u<.75&&cote<.6+.62*max(0,u)*sqrt(L))n=min(n,.55)}return n} // large : quelqu'un au premier plan, même de côté, mangerait un tiers de l'image
 // Un seul trait, de l'œil au heaume, contre les vraies formes de la ville : quelques millisecondes, une fois par réplique.
 let trait17=null;const libre17=p=>{if(R.software||!T.Raycaster)return true;const r=trait17??=new T.Raycaster(),A=V(...p),B=V(a.x,a.floor+1.42,a.z),H=[],L=A.distanceTo(B);r.set(A,B.sub(A).normalize());r.near=.05;r.far=max(.1,L-.75)
  const voir=m=>{if(!m.visible)return false;if(m.isMesh&&!m.isInstancedMesh&&!m.isSkinnedMesh&&m.geometry?.index&&!m.material.transparent&&m.material.visible!==false){m.raycast(r,H);if(H.length)return true}for(const c of m.children)if(voir(c))return true;return false}
  for(const o of town.children)if(voir(o))return false;return true};J.libre=libre17
 // Des deux côtés d'un visage, celui d'où rien ne gêne, ni un mur ni toi.
 const portrait=(q,D,y,vise,phi,sauf)=>{let best=null,note=-9;for(const f of [phi,-phi]){const o=deFace(q,D,y,vise,f),d=hypot(o.p[0]-a.x,o.p[2]-a.z),n=vue3(o.p[0],o.p[2],o.p[1],q.x,q.z,sauf)*2+min(1.5,d)*.5;if(n>note+.01){note=n;best=o}}return best}
 const duo=()=>{const dx=b.x-a.x,dz=b.z-a.z,L=hypot(dx,dz)||1,ux=dx/L,uz=dz/L,D=3.5+L*.4,mx=a.x+dx*.6,mz=a.z+dz*.6;let best=null,note=-9
  const A0=a.nippes?.casque?.84:.66;for(const A of [A0,A0+.2,A0-.18,A0+.42])for(const f of [1,-1]){const X=-ux*cos(A)+uz*f*sin(A),Z=-uz*cos(A)-ux*f*sin(A),e=[mx+X*D,a.floor+1.5,mz+Z*D],n=min(vue3(e[0],e[2],e[1],mx,mz,acteur),vue3(e[0],e[2],e[1],b.x,b.z,acteur))-abs(A-A0)*.3;if(n>note+.01){note=n;best=e}}
  return {p:best,c:[mx,a.floor+.94,mz],net:true}}
 const plan9=(cam,n)=>{
  if(Array.isArray(cam)){const [x,y,z,X,Y,Z]=cam,p=toWorld(x,z),q=toWorld(X,Z);return {p:[p.x,ground(x,z)+y,p.z],c:[q.x,ground(X,Z)+Y,q.z]}}
  const k=haut9()?1.1:1,P9={toi:[3.95,1.3,.86,.32],dos:[3.95,1.55,.86,PI-.55],pieds:[3.7,.34,.98,-.5],...J.cadres}[cam]
  if(P9){ // le chevalier se tourne vers le côté d'où rien ne gêne, le plus près de son cap ; trop à l'étroit, l'œil s'approche. Le plan est choisi une fois pour toute la réplique.
   // Les meilleurs d'abord ; et parmi eux, le premier d'où l'on voit vraiment son heaume : un poteau, une voile ferlée que le plan de la ville ne connaît pas se découvrent en visant.
   const L=[];for(const d of [1,.8,.62]){let note=-9;for(const h of [0,.45,-.45,.9,-.9,1.35,-1.35,1.8,-1.8,2.3,-2.3,2.8,-2.8]){const o=deFace({x:a.x,z:a.z,floor:a.floor,h:a.h+h},P9[0]*k*d,P9[1],P9[2],P9[3]),n=vue3(o.p[0],o.p[2],max(o.p[1],a.floor+1.1),a.x,a.z,undefined,true)-abs(h)*.05-(1-d)*.6;note=max(note,n);L.push({n,o:{...o,fixe:true,cap:a.h+h}})}if(note>.72)break}
   L.sort((p,q)=>q.n-p.n);return (L.slice(0,7).find(q=>libre17(q.o.p))||L[0]).o}
  if(cam==='rival')return portrait(b,2.9*k,1.62,1.32,.62,acteur);if(cam==='duo')return haut9()?portrait(b,3.2,1.62,1.2,.62,acteur):duo()
  if(cam==='lui'&&n){const w=toWorld(n.x,n.z),t9=1.62*(n.size||1)*(n.hauteur||1);return portrait({x:w.x,z:w.z,floor:ground(n.x,n.z)+(n.haut||0),h:gateAngle+n.h},2.5*k,t9*.9,t9*.6,.42,n)}return null}
 const quiParle=k=>k==='rival'?acteur&&{g:{position:V(acteur.x,b.floor,acteur.z),scale:V(1,1,1)},x:acteur.x,z:acteur.z,size:1.06,hauteur:1,haut:0,fixe:false,spec:{},rival:true}:k&&k!=='toi'?personne(k):null
 const jouer=(L,fin,o={})=>{
  if(!L?.length){fin?.();return}clearInput();hush();goal=null;const rode=a.ride?.kind;if(rode)dismount(a,true);a.calm=1
  film={L:[...L],i:-1,fin,t:0,vue:null,...o};pastime={kind:'recit',label:'',step:pasFilm,key:k=>k==='leave'?sauter():appuyer(),oeil:oeilFilm,end(){finFilm(false)}};if(dom){const q=$('#leavePlay');q.textContent='Passer';document.body.classList.add('film9')}anneaux(false)
  if(carteOn>0){const q=L[0][2]?.cam;if(q)film.vue={...plan9(q,quiParle(L[0][0])),t:0,cam:q};if(L[0][2]?.marche)film.marche=L[0][2].marche}else suite()}
 // Les cercles de couleur sous les pieds : ils aident à se battre, pas à se parler.
 const anneaux=v=>{for(const p of [a,b])for(const o of p.shadow.children)if(o.geometry?.type==='RingGeometry')o.visible=v&&(p===a||!acteur)} // en ville, le rival n'est encore qu'un passant
 J.film=()=>film
 const finFilm=fait=>{const f=film;if(!f)return;film=null;pastime=null;hush();a.pose=null;hudKey='';anneaux(true);a.root.visible=a.shadow.visible=true;if(dom){$('#leavePlay').textContent='Quitter';document.body.classList.remove('film9');$('#talk').classList.remove('conteur9')}if(fait)f.fin?.()}
 // Ce que la réplique déclenche se fait aussi quand on la saute.
 const actes={
  barriere(){E.ouvert=1;garder();fermerRue(false);marquer();foley(320,140,.9,.2);tone(147,110,.7,'sawtooth',.03);later(()=>tone(523,784,.3,'triangle',.08),900)},
  part(){const o=acteur;if(!o)return;b.salute=.9;o.va=[...(here.z<50?[1.4,50.6]:o.x>20?[31.6,52]:[0,56]),4.6,()=>coucher()]},
  chien(){offrir('chien');if(film)film.chien=1},nouveau(){mood=heureA='matin';lever9('nouveau',[31.2,20.6],-2.2);if(acteur)acteur.va=[24.6,28,1.7,null]},nuit(){mood=heureA='nuit'},matin(){mood=heureA='matin'},
  devoile(){N.mettre(b,{...b.nippes,casque:0,cimier:0});burst(b,b.h,'block',1.7);foley(1300,420,.14,.2)}}
 const gestes9l={joie(){a.cheerful=2.4;a.salute=.7;cheer(.5)},salut(){a.salute=1.1}}
 const suite=()=>{const f=film;if(!f)return;f.i++;f.t=0;const l=f.L[f.i];if(!l){finFilm(true);return}
  const [qui,texte,o={}]=l,n=quiParle(qui);if(o.acte&&!o.fait){actes[o.acte]?.();}if(o.geste)gestes9l[o.geste]?.();f.marche=o.marche||null;f.vers=n?n.rival?acteur:n:f.vers
  // Quelqu'un de loin a son propre portrait ; tout près, on se parle face à face. Un rival : tous les deux, puis lui, puis tous les deux.
  const dernier=f.i===f.L.length-1
  const loin=n&&!n.rival&&hypot(here.x-n.x,here.z-n.z)>4.2,cam=o.cam||(n?.rival?dernier||f.i%2===0?'duo':'rival':loin?'lui':null);f.vue=cam?{...(plan9(cam,n)||{}),t:0,cam,n}:null;if(f.vue&&!f.vue.p)f.vue=null;f.cap=f.vue?.cap;if(n&&!n.rival&&n.g){n.g.position.x=n.x;n.g.position.z=n.z}
  const nom=o.qui||(qui==='rival'?acteur?.r.nom||b.nom||'':n?n.name+', '+n.job:qui==='toi'?knightName(purse.name):'')
  const boutons=o.choix?o.choix.map(([r,rep])=>[r,()=>{if(rep&&film===f)f.L.splice(f.i+1,0,[qui,rep,{cam:o.cam}]);suite()}]):dernier&&f.boutons?f.boutons.map(([r,fn])=>[r,()=>{finFilm(false);fn?.()}]):[['Suite',()=>suite()]]
  if(n&&!n.rival){n.hop=.4;n.wave=.5}if(n?.rival)b.salute=max(b.salute,.35);tone(qui?300+floorMod(nom.length*37,160):392,qui?290:523,.1,'triangle',.035)
  speak(nom,nomme(texte),boutons,f.vue?null:n);if(dom){$('#talk').classList.toggle('conteur9',!qui);if(f.vue)speech.shot=undefined}if(n&&typeof babil7==='function'&&!n.rival)babil7(n,texte);hudKey=''}
 const appuyer=()=>{const o=speech?.options?.[0];if(o){speech=null;o[1]?.()}else suite()} // le bouton d'action, le clavier : la première réponse
 const sauter=()=>{const f=film;if(!f)return;for(let i=f.i+1;i<f.L.length;i++){const o=f.L[i][2];if(o?.acte)actes[o.acte]?.()}if(f.boutons){f.i=f.L.length-2;suite();return}finFilm(true)}
 // Le temps qu'on le présente, Biscuit reste assis à côté de toi, face à l'œil, du côté où la place est libre.
 {const m0=menerIci;menerIci=(q,d)=>{const f=film;if(!f?.chien)return m0(q,d)
  if(f.chien===1){const h=(f.cap??a.h)+.32;for(const c of [1,-1]){const x=a.x+cos(h)*1.04*c-sin(h)*.42,z=a.z-sin(h)*1.04*c-cos(h)*.42,p=toTown(x,z),bon=clearView(p.x,p.z,a.floor+1)&&!pres(p.x,p.z).some(o=>dedans9(o,p.x,p.z))&&![...folk,...(acteur?[acteur]:[])].some(n=>!n.absent&&hypot(n.x-p.x,n.z-p.z)<.6);if(bon||c===1)f.chien={x,z,h:h+.3*c};if(bon)break}}
  Object.assign(q,f.chien,{y:level(f.chien.x,f.chien.z),pace:0,still:clamp(q.still+d,2,9)});const w=q.bete?.veut;if(w){Object.assign(w,{vol:0,assis:1,couche:0,dodo:0,joie:0});q.bete.vise=regarde9(q,a)}
  q.gait.uGait.value.set(q.step,0,.12,0);q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,0);return true}}
 const pasFilm=d=>{const f=film;if(!f)return;if(carteOn>0){carteOn-=d;if(carteOn<=0){carteOn=0;fermerCarte();suite()}}else f.t+=d;if(f.vue)f.vue.t+=d
  if(f.marche){const w=toWorld(...f.marche),dx=w.x-a.x,dz=w.z-a.z,L=hypot(dx,dz);if(L>.15){const s=min(L,2.3*d);a.x+=dx/L*s;a.z+=dz/L*s;a.h+=angleDiff(atan2(-dx,-dz),a.h)*min(1,d*7);here=toTown(a.x,a.z);a.floor=ground(here.x,here.z);yaw=a.h}else f.marche=null}
  else if(f.cap!==undefined)a.h+=angleDiff(f.cap,a.h)*min(1,d*6)
  else if(f.vers){const w=toWorld(f.vers.x,f.vers.z),dx=w.x-a.x,dz=w.z-a.z;if(hypot(dx,dz)<7)a.h+=angleDiff(atan2(-dx,-dz),a.h)*min(1,d*4)}}
 const oeilFilm=()=>{const v=film?.vue;if(!v||sheet){a.root.visible=a.shadow.visible=true;return false}const o=typeof v.cam==='string'&&!v.fixe?plan9(v.cam,v.n)||v:v,k=ease(min(1,v.t/7))*.07,m=V(...o.p).lerp(V(...o.c),k);const q=toTown(m.x,m.z),g=q.z>19.4?ground(q.x,q.z):level(m.x,m.z);if(m.y<g+.3)m.y=g+.3
  // Les visages montent un peu : le parchemin prend le bas de l'image. Dans un portrait, on s'écarte de l'œil.
  const c=V(...o.c),D=m.distanceTo(c);camera.position.copy(m);camera.lookAt(c.x,c.y-(o.net?0:D*(camera.aspect<.8?.13:innerHeight<=520?0:.10)),c.z);yaw=a.h
  a.root.visible=a.shadow.visible=!((v.cam==='rival'||v.cam==='lui'||v.cam==='duo'&&haut9())&&hypot(m.x-a.x,m.z-a.z)<2.5);return true}
 if(dom)document.addEventListener('pointerdown',e=>{if(!film||carteOn>0||film.t<.3||e.target?.closest?.('button,dialog,.sheet,#butin9,header'))return;const o=film.L[film.i]?.[2];if(o?.choix||film.i===film.L.length-1&&film.boutons)return;e.preventDefault();e.stopImmediatePropagation();suite()},{capture:true})
 // ---- Ce que l'on reçoit -----------------------------------------------------------------------------------------------------------------
 const posseder=(k,id)=>{if(!purse.owned[k].includes(id))purse.owned[k].push(id);purse.worn[k]=id;savePurse()}
 const offrir=q=>{
  if(q in N.noms){E.pieces[q]=1;if(q==='ecu')posseder('ecu','viking')}else if(q==='chien')posseder('compagnon','chien');else if(q==='clef')E.clef=1;else if(q==='entree'){if(typeof entrees9==='object'&&entrees9.tambour){purse.entrees=[...new Set([...(purse.entrees||['base']),'tambour'])];purse.entree='tambour';savePurse()}}
  else if(q==='coupe'){posseder('cimier','couronne');laurels.titres=max(1,laurels.titres||0)}else if(q==='ecole')posseder('heaume','crane')
  garder();redress();habiller();if(typeof burst==='function'&&roam.active)burst(a,a.h+PI,'block',1.2);tone(523,784,.16,'triangle',.08);tone(784,1174,.3,'triangle',.06);a.cheerful=2.4;signal('recit',{don:q})}
 J.offrir=offrir
 const annoncer=(q,fin)=>{const [n,s]=L9.dons[q]||['',''];offrir(q);jouer(J.montrer?J.montrer(q,n,s):[['',s,{cam:q==='cape'?'dos':'toi',geste:'joie',qui:n}]],fin)}
 // ---- Avancer --------------------------------------------------------------------------------------------------------------------------------
 let cours=null // cours : le pas mis en route ; vu : on y est déjà venu, il faut s'éloigner puis revenir, ou toucher le bouton
 const finir=()=>{const p=P(),i=rang(p.id);delete E.echecs[p.id];signal('recit',{fini:p.id})
  if(i+1<PAS.length){E.pas=PAS[i+1].id;garder();poser9();lancer()}else{E.fini=1;garder();poser9();lancer()}}
 // Changer de pas sans faire sauter la scène : le rival du pas suivant prend sa place quand l'ancien est parti.
 const poser9=()=>{const o=acteur;if(o?.va){const f=o.va[3];o.va[3]=()=>{f?.();poser()};const q=P();habiller();marquer();if(q.a)retenir(q.a);return}poser()}
 const lancer=()=>{const p=P();cours={p,vu:false,attend:0,fait:false};ecrire(but(p));if(!roam.active)return;if(E.carte<p.ch&&!E.fini){E.carte=p.ch;garder();carte(p.ch)}
  if(E.fini){ecrire('');return}if(p.t==='film'&&!p.ou){if(p.place&&!near(p.place,9))placer(...p.place);jouer(p.dit,finir);return}if(p.t==='combat'&&E.gagnes[p.id]){const c=lieuDe(p.ou);if(c&&!near(c,4))placer(c[0],c[1]+2,0);conclure(p);return}if(p.t==='miroir'){E.reflet=1;garder();reflet13.ouvrir({fin:finir});return}if(p.t==='arme'){if(E.arme)finir();else armer9(finir);return}
  if(p.t==='fin'){jouer(p.dit,finir);return}if(p.t==='don'&&!p.ou&&!p.a){arriver(p);return}guider()}
 J.lancer=lancer
 const near=(o,r)=>hypot(here.x-o[0],here.z-o[1])<r
 const commencerService=p=>{if(duty.done.includes(p.quoi)){finir();return}duty.open[p.quoi]??={s:0,n:0};saveDuty();scatter();ecrire(but(p));guider()}
 const payer=(p,fin)=>{purse.coins-=p.prix;savePurse();coinSound();hudKey='';fin()}
 const manque=(p,n)=>{const e=p.a==='garin'?1:0,qui=personne(p.a),L=Object.keys(errands).filter(k=>!duty.done.includes(k)&&!duty.open[k]),k=L[0];speak(e?'Garin, forgeron':'',L9.manque[e].replace('{n}',n),[...(k?[['Trouver un service',()=>{const o=personne(errands[k].from);if(o)guideTo({name:o.name,reach:2.4,get x(){return o.x},get z(){return o.z}})}]]:[]),['Aller pêcher',()=>{const d=doors.find(d=>d.id==='peche');if(d)guideTo(d)}],['Plus tard',hush]],qui)}
 const arriver=p=>{ // on y est
  cours.vu=true;if(p.t==='va'){finir();return}if(p.t==='film'){jouer(p.dit,finir);return}
  if(p.t==='parle'){jouer(p.dit,finir);return}if(p.t==='don'){jouer(p.dit,()=>p.quoi==='chien'?finir():annoncer(p.quoi,()=>p.apres?jouer(p.apres,finir):finir()));return}
  if(p.t==='service'){if(!duty.open[p.quoi])jouer(p.dit,()=>commencerService(p));return}
  if(p.t==='achat'||p.t==='forge'){const court=p.prix-purse.coins,deja=E.dits[p.id],L=deja?p.dit.slice(-1):p.dit;E.dits[p.id]=1;garder();jouer(L,null,{boutons:court>0?[['Il me manque '+court+(court>1?' pièces':' pièce'),()=>manque(p,court)]]:[[(p.t==='forge'?'Répare-la':'Je les prends')+' · '+p.prix,()=>payer(p,()=>{if(p.t==='forge'){E.armes[E.arme]=p.etat;garder();habiller();burst(a,a.h+PI,'block',1.4);clangue()}else offrir(p.quoi);jouer(J.remis?J.remis(p.t==='forge'?'arme':p.quoi,p.apres):p.apres,finir)})],['Plus tard',null]]});return}
  if(p.t==='combat'){const deja=E.dits[p.id],L=deja?p.dit.slice(-1):p.dit;E.dits[p.id]=1;garder();jouer(L,null,{boutons:[['En lice !',()=>combattre(p)],['Pas encore',null]]});return}
  if(p.t==='maison'){entrerChezToi(p);return}}
 const clangue=()=>{for(let i=0;i<3;i++)later(()=>{tone(1240,1180,.22,'triangle',.06);foley(3000,900,.08,.12)},i*260)}
 const entrerChezToi=p=>{if(roomNow)return;tone(440,392,.2,'triangle',.05);foley(500,180,.5,.2);const attendre=()=>{if(roomNow===rooms.logis&&!veiled)jouer(p.dit,finir);else later(attendre,120)};enterRoom('logis');if(roomNow===rooms.logis)jouer(p.dit,finir);else later(attendre,300)}
 // Chaque pas en ville : la barrière, le rival, le fil d'or, l'arrivée.
 const vivre=d=>{
  bougerBarriere(d);jouerActeur(d);if(attend13&&J.on){if(speech||reflet13.on||veiled)return;attend13=false;lancer();return}
  if(!J.on||!cours||E.fini)return;const p=cours.p;if(p!==P()){lancer();return}
  if(carteOn>0&&!film){carteOn-=d;if(carteOn<=0){carteOn=0;fermerCarte()}}if(film||pastime||speech||sheet||veiled||typeof passe!=='undefined'&&passe)return
  ecrire(but(p))
  if(p.t==='jeu'){if(p.quoi==='bras'&&strength>=1)cours.fait=true;if(cours.fait&&!cours.suite){cours.suite=1;const n=personne(p.apres?.[0]?.[0]);if(n&&n.jour&&n.x>-60)retenir(n.id);jouer(p.apres,finir);return}}
  if(roomNow)return;const c=cible(p);if(!c)return;if(!goal)guider();else if(goal.recit){goal.x=c[0];goal.z=c[1]} // il bouge, le fil le suit
  const L=hypot(here.x-c[0],here.z-c[1]);if(p.t==='service'&&duty.open[p.quoi]||p.t==='jeu')return
  if(L>c[2]+1.6){cours.vu=false;cours.attend=0}if(!cours.vu&&L<c[2])arriver(p)}
 {const s0=roam.step;roam.step=function(d){s0.call(roam,d);if(J.on||acteur||barriere)vivre(d)}}
 // Le bouton d'action, tout près de quelqu'un que le pas attend : la même scène, à la demande.
 const attendu=()=>{const p=cours?.p;if(!J.on||!p||E.fini||film||roomNow||p.t==='jeu'||p.t==='service'&&duty.open[p.quoi]||p.t==='va')return null;const c=cible(p);return c&&hypot(here.x-c[0],here.z-c[1])<c[2]+.5?p:null}
 {const k0=roam.key;roam.key=function(k){if(!J.on||pastime||sheet||speech){k0.call(roam,k);return}if(k==='arena'){versLArene();return}
  if(['act','take','hit'].includes(k)){const p=attendu();if(p){arriver(p);return}}k0.call(roam,k)}}
 {const h0=townHud;townHud=function(){h0();const p=!sheet&&!speech&&!pastime&&attendu();if(!p)return;const s=p.t==='combat'?'Défier '+L9.rivaux[p.rival].nom.split(' ')[0]:p.t==='maison'?'Ouvrir la porte':p.a&&personne(p.a)?'Parler à '+personne(p.a).name:'';if(!s||nearShop&&chez[p.a]!==nearShop.id&&p.a)return;const o=$('#act');if(o.hidden||o.textContent!==s){o.hidden=false;setText('#act',s)}}}
 // La porte de l'arène : le combat du moment s'il y en a un, sinon un petit combat pour la main et quelques pièces.
 const versLArene=()=>{const p=P();if(p.t==='combat'&&!E.fini&&E.dits[p.id]){combattre(p);return}if(p.t==='combat'&&!E.fini){guider(true);say(p.but,2.6);return}if(!E.arme){say('Il te faut d’abord un adversaire',2.2);guider();return}amical()}
 // Un combat sans enjeu : un passant, à ta force, avec aussi peu d'armure que toi.
 const amical=()=>{const L=passants.filter(r=>r.look),r=L[floor(Math.random()*L.length)],f=clamp((L9.rivaux[P().rival]||prochain()).force-.05,.24,1.05);J.duel={r:{nom:r.nom,mot:r.mot,tenue:r.look,pieces:{...E.pieces},arme:r.arme||'sword',etat:max(1,E.armes[E.arme]||0),force:f,manner:{...r.manner,learns:false},souffle:f<.5?1:2,prix:round9(8+14*f),conseil:'Varie tes coups, et garde un peu de souffle.'},amical:true,essais:0};preparer()}
 const prochain=()=>{for(let i=max(0,rang(E.pas));i<PAS.length;i++)if(PAS[i].rival)return L9.rivaux[PAS[i].rival];return L9.rivaux.veilleur}
 const combattre=p=>{J.duel={p,r:L9.rivaux[p.rival],essais:E.echecs[p.id]||0};preparer()}
 const preparer=()=>{goal=null;bot=true;tour=null;veil(()=>reset())}
 J.combattre=id=>{const p=PAS.find(q=>q.id===id);if(p)combattre(p)}
 // ---- Le combat ----------------------------------------------------------------------------------------------------------------------------------
 // Après deux défaites, le rival baisse un peu sa garde et prend son temps. Il ne le dit pas, et il frappe toujours aussi fort.
 const force9=D=>{const k=min(3,max(0,D.essais-1));return D.r.force-.06*k},maniere9=D=>{const k=min(3,max(0,D.essais-1)),m=D.r.manner;return {...m,guard:(m.guard??1)*(1-.15*k),calm:(m.calm??1)*(1+.12*k),souffle:D.r.souffle}}
 const ficheDe=id=>{const r=L9.rivaux[id];return {nom:r.nom,look:r.tenue,arme:r.arme,maniere:{...r.manner,learns:false},force:r.force-.06*min(3,max(0,(J.duel?.essais||0)-1)),souffles:r.souffle,ruse:r.manner?.ruse,pieces:r.pieces,etat:r.etat}}
 compositions.recit=()=>{const r=J.duel.r,c={rivaux:r.camps.map(ficheDe),quota:1,cran:J.duel.p.ch>3?2:1,delai:.7};return r.allie?{...c,allies:[ficheDe(r.allie)],souffle:2,secours:1}:{...c,souffle:2,regain:25}}
 prix9.recit=30;suite9.recit=' et l’autre'
 {const s0=staging;staging=()=>J.duel?.r.arene||s0?.()||''}
 {const r0=reset;reset=(...x)=>{
  const D=J.duel;if(!J.on||wire||!bot||foeLook?.lesson){if(J.duel&&!J.on)J.duel=null;if(!J.on||foeLook?.lesson){depouiller();ranger9()}r0(...x);return}
  if(!D){r0(...x);return}coucher();a.nippes={...E.pieces};if(b)b.nippes=D.r.camps?null:{...D.r.pieces};modeCourant=D.r.camps?'recit':'duel'
  foeLook=D.r.camps?{melee:true,recit:true}:{name:D.r.nom,look:{...starter,...D.r.tenue},recit:true};if(D.r.camps)panoplies.garde=false;if(D.p?.id==='colin'&&!D.essais&&typeof entree==='object')entree.faite=false;r0(...x)}}
 // Un duel ordinaire pendant l'histoire (un habitué de la place) : lui s'équipe comme il veut, toi tu gardes ce que tu as.
 const depouiller=()=>{const moi=typeof debut13==='object'&&debut13.actif();for(const p of fighters)if(!(moi&&p===a)&&(p.nippes||p.etatArme!=null)){p.nippes=null;p.etatArme=undefined;p.enBraies=false;N.teinter(p)}if(N.rateliers<2)N.ranger(2)}
 // Les armes du sable : quatre vieilleries à trois pas, à égale distance des deux. Le reste du râtelier attend son heure.
 const places9=[],sable=[['sword',-1.62,-2.1,2.2],['axe',1.62,2.1,-.9],['hammer',-3.5,2.9,.7],['spear',3.4,-3.1,2.6]]
 const semer=D=>{const premier=D.p?.id==='colin'
  if(!places9.length)for(const o of plinths)places9.push([o,o.x,o.z,o.turn])
  for(const [o,x,z,h] of places9)if(o.x!==x||o.z!==z)settlePad(o,x,z,h)
  if(premier)plinths.forEach((o,i)=>{const s=sable[i];if(s){settlePad(o,s[1],s[2],s[3]);rackDisplay(o,s[0])}else rackDisplay(o,'hands')});else for(const o of plinths)if(o.type==='sun'&&(D.p?.ch||1)<5)rackDisplay(o,'hands')}
 const ranger9=()=>{for(const [o,x,z,h] of places9)if(o.x!==x||o.z!==z)settlePad(o,x,z,h)}
 const regler=()=>{ // juste avant l'entrée en lice, quand tout le monde est habillé
  const D=J.duel;if(!J.on||wire||!bot||foeLook?.lesson)return
  if(!D){a.etatArme=E.arme?E.armes[E.arme]:undefined;if(a.nippes!==E.pieces)N.mettre(a,E.pieces);N.armer(a,E.arme||'hands',a.etatArme??0);ranger9();return}
  const r=D.r,vieux=r.mains||(D.p?.ch||1)<3;N.ranger(vieux?0:(D.p?.ch||5)<5?1:2);semer(D)
  if(!r.camps){skill=force9(D);manner=maniere9(D);N.mettre(b,r.pieces);N.armer(b,r.arme,r.etat);b.souffles=b.reserve=r.souffle;if(typeof donnerVisage==='function')donnerVisage(b,visageDe(r.nom))}
  N.mettre(a,E.pieces);if(r.mains)N.armer(a,'hands');else N.armer(a,E.arme||'hands',E.armes[E.arme]??0);a.souffles=a.reserve=2
  if(typeof variete==='object'){variete.heure=r.heure||'or';variete.poser?.()}D.depuis=0;D.tenu=false;b.lastMeter=a.lastMeter=-1;flammesNeuves()}
 const flammesNeuves=()=>{if(typeof flammes==='function')flammes()}
 {const l0=entree.lever;entree.lever=(...x)=>{regler();l0(...x)}}
 {const q0=melee.equiper;melee.equiper=p=>{q0(p);const c=p.fiche9;if(c?.pieces){N.mettre(p,c.pieces);N.armer(p,c.arme||'sword',c.etat??2)}else if(p.nippes){p.etatArme=undefined;N.mettre(p,null)}}}
 // Qui n'a pas d'arme en cherche une. Colin, lui, hésite : il regarde d'abord où sont les gens. Et Mère Taloche n'en veut pas.
 {const q0=fight.quest;fight.quest=(p,q)=>{const D=J.duel;if(D&&p!==a&&(p===b||!D.r.camps)){if(D.r.nue)return p.quest9=null;if(D.r.hesite&&D.depuis<D.r.hesite+(a.weapon==='hands'?6:0))return p.quest9=null}return q0(p,q)}}
 // L'écriteau du rival dit son rôle dans l'histoire.
 {const q0=presente.qui;presente.qui=p=>{const f=q0(p),D=J.duel;if(!D||!J.on)return f;const r=p===b&&!D.r.camps?D.r:p!==a?Object.values(L9.rivaux).find(o=>o.nom===f.nom):null;if(r){f.mot=r.mot;f.titre=r.titre||f.titre}f.role=D.amical?p===a?'Toi':'De passage':p===a?'Chapitre '+D.p.ch:r&&D.r.allie&&r===L9.rivaux[D.r.allie]?'À tes côtés':'Combat '+numero(D.p)+' sur '+total;return f}}
 presente.titre=()=>{const D=J.on&&J.duel;return !D?'':D.amical?'Pour la main':D.p.id==='colin'?'Premier combat':D.p.id==='galeran'?'La finale':D.p.id==='veilleur'?'Le dernier combat':'Combat '+numero(D.p)}
 const total=PAS.filter(p=>p.t==='combat').length,numero=p=>PAS.filter(q=>q.t==='combat').indexOf(p)+1
 listeners.push((name,e)=>{
  const D=J.duel;if(name==='town'&&e.open){J.duel=null;ranger9();if(J.on){say('',.01);poser()}else depouiller();return}
  if(!J.on)return
  if(name==='round'){if(!D)return;if(D.r.nom)say(D.amical?D.r.nom:D.r.camps?'Deux contre '+(D.r.allie?'deux':'toi'):D.r.nom,2.4);el('#again',o=>o.textContent='Retenter');objectifDuel();return}
  if(name==='tick'&&D&&!roam.active){D.depuis+=e.d;if(a.weapon!=='hands')D.tenu=true;if(!a.k&&a.weapon==='hands'&&!D.dit&&D.r.mains&&D.depuis>7){D.dit=1;say('Les armes par terre sont à qui les ramasse',2.6)}if((D.vuA=(D.vuA||0)-e.d)<0){D.vuA=.4;objectifDuel()}return}
  if(name==='service'&&cours?.p.t==='service'&&cours.p.quoi===e.k){const p=cours.p;if(p.apres)jouer(p.apres,finir);else finir();return}
  if(name==='end'&&D)verdict(D,e)})
 const objectifDuel=()=>{const D=J.duel;if(!D)return;ecrire(ended?'':D.r.mains&&a.weapon==='hands'?'Ramasse une arme sur le sable':D.amical?'Un petit combat, pour la main':'Bats '+(D.r.camps?D.r.allie?'les huissiers, avec Ronce':'Riffaud et Raffut':D.r.nom))}
 // Les jeux de la ville (quintaine, pêche) disent leur score ici.
 {const t0=tally;tally=function(what,n=1,tag){t0(what,n,tag);const p=cours?.p;if(!J.on||p?.t!=='jeu')return;if(p.quoi==='quintaine'&&what==='quintain'){if(n>=p.besoin)cours.fait=true;else say('Dame Brune en veut '+p.besoin,2.4)}if(p.quoi==='peche'&&what==='fish')cours.fait=true}}
 // ---- La fin d'un combat : une accroche dans l'écran ordinaire, rien de plus (final.js et sa suite restent maîtres de l'image) ---------------------------
 const verdict=(D,e)=>{
  D.fini=true;D.gagne=!!e.win;D.arme=a.weapon;D.etat=a.etatArme;ecrire('')
  if(e.win){if(D.p){E.gagnes[D.p.id]=1;E.echecs[D.p.id]=0;D.sable=armesDuSable();if(D.p.id==='colin')E.pas='arme';garder();setText('#verdict',D.p.id==='colin'?'Ta première victoire !':'Victoire !')}el('#again',o=>o.textContent=D.amical?'Encore un':D.p.id==='colin'?'Ta première arme':'Continuer');el('#toTown',o=>{o.hidden=!D.amical;o.textContent='En ville'})}
  else{if(D.p){E.echecs[D.p.id]=(E.echecs[D.p.id]||0)+1;D.essais=E.echecs[D.p.id];garder();setText('#verdict',e.draw?'Égalité':'Presque !')}el('#again',o=>o.textContent='Retenter');el('#toTown',o=>{o.hidden=false;o.textContent='En ville'})}
  const g=$('#gain');if(g&&!e.win&&D.r.conseil)g.textContent=(g.textContent||'')+'\n'+D.r.conseil;el('#finish',o=>o.classList?.add?.('recit9'))}
 {const s0=fight.score;fight.score=()=>{const D=J.duel;if(D?.fini&&D.p)return D.gagne?D.p.t==='combat'&&D.r.camps?'Ils sont à terre, et tu tiens debout':s0?.()||D.r.nom+' est à terre':'« '+D.p.perdu+' »';return s0?.()}}
 listeners.push(name=>{if(name==='round')el('#finish',o=>o.classList?.remove?.('recit9')),el('#toTown',o=>{if(!J.duel)o.hidden=false})})
 el('#again',o=>{const was=o.onclick;o.onclick=(...x)=>{const D=J.on&&J.duel;if(!D){was?.(...x);return}if(!D.gagne||D.amical){if(D.amical)amical();else combattre(D.p);return}apresVictoire(D)}})
 el('#toTown',o=>{const was=o.onclick;o.onclick=(...x)=>{const D=J.on&&J.duel;if(!D){was?.(...x);if(J.on&&roam.active){placer(0,33.6,PI);poser();lancer()}return}rentrer(D.p)}})
 // Retour en ville, là où l'on avait laissé le rival ; on repart de là.
 const rentrer=(p,suite)=>{veil(()=>{J.duel=null;foeLook=null;manner=null;$('#finish').hidden=true;roam.enter();const c=p&&lieuDe(p.ou||p.a);if(c&&c[1]>27){const o=ouRival(p)||c,dx=33.6-c[1],n=[o[0]+(o[0]>8?-1.9:o[0]<-20?1.9:0),o[1]+(abs(o[0])>8?.5:o[1]<34?2.1:-2)];placer(n[0],n[1],atan2(n[0]-o[0],n[1]-o[1]))}else placer(0,33.6,PI);poser();if(suite)suite();else{lancer();if(cours)cours.vu=true}})}
 const apresVictoire=D=>{const p=D.p;if(a.weapon!=='hands'&&weaponStats[a.weapon])D.arme=a.weapon // il a pu en changer après la victoire (acharne.js)
  if(p.id==='colin'){armer9(()=>rentrer(p,finir),D);return}rentrer(p,()=>conclure(p))}
 // Le vaincu a son mot, puis ce qu'il laisse, puis la suite.
 const conclure=p=>jouer(p.gagne,()=>p.don?annoncer(p.don,finir):finir())
 // La paie : ce que dit le livre quand on gagne, un petit quelque chose quand on perd. Jamais deux fois pour un même résultat.
 {const base=payday;payday=e=>{const D=J.duel;if(paid||!bot||wire||!J.on||!D)return base(e)
  const avant=purse.coins,g=base(e);if(!g)return g;const lignes=[[e.win?'Victoire':e.draw?'Égalité':'Courage',e.win?D.r.prix:e.draw?6:4],...g.lines.filter(l=>/^Contrat/.test(l[0]))].filter(l=>l[1]>0);g.lines=lignes;g.total=lignes.reduce((s,l)=>s+l[1],0);purse.coins=avant+g.total;savePurse();return g}}
 // ---- La première arme ------------------------------------------------------------------------------------------------------------------------------------
 const armesDuSable=()=>{const L=[...new Set([...plinths,...strays].filter(o=>o.model&&o.type!=='sun'&&o.type!=='hands').map(o=>o.type))];return L.length?L:['sword','axe','hammer','spear']}
 let butin=null
 const prendreArme=k=>{E.armes={[k]:0};E.arme=k;purse.owned.arme=[k];purse.worn.arme=k;savePurse();garder();accorder();a.armeVille=k;tone(523,784,.16,'triangle',.09);tone(784,1174,.3,'triangle',.07);foley(1800,700,.2,.2);signal('recit',{arme:k})}
 const armer9=(fin,D)=>{
  const tenue=D?.arme&&D.arme!=='hands'&&D.arme!=='sun'?D.arme:'',L=tenue?[tenue]:D?.sable||['sword','axe','hammer','spear'];let choix=L[0]
  const garde=()=>{butin?.remove?.();butin=null;prendreArme(choix);if(dom)document.body.classList.remove('butin9');fin()}
  if(!dom||typeof $('#finish').append!=='function'){speak('Ta première arme',tenue?L9.armes[choix].nom[0]+'. '+L9.armes[choix].mot:'Tu as gagné à mains nues. Laquelle gardes-tu ?',L.map(k=>[tenue?'La garder':L9.armes[k].nom[0],()=>{choix=k;garde()}]));return}
  butin?.remove();butin=make('div','');butin.id='butin9';butin.setAttribute('role','dialog');const boite=make('div','panel'),photo=make('div','photos9'),nom=make('strong',''),mot=make('p',''),usage=make('small','',typeof quete13t==='object'?quete13t.usage.arme:''),b9=make('button','gold','La garder');b9.type='button';b9.onclick=garde
  const montre=()=>{nom.textContent=L9.armes[choix].nom[0];mot.textContent=L9.armes[choix].mot;for(const e of photo.children)e.classList.toggle('on',e.dataset.k===choix)}
  photo.append(...L.map(k=>{const e=make('button','');e.type='button';e.dataset.k=k;e.setAttribute('aria-label',L9.armes[k].nom[0]);e.append(N.photo(k,0));e.disabled=L.length<2;e.onclick=()=>{choix=k;foley(1300,700,.12,.1);montre()};return e}));photo.classList.toggle('seule9',L.length<2)
  boite.append(make('div','kicker',tenue?'Elle est à toi':'Tu as gagné à mains nues'),make('h2','','Ta première arme'),photo,nom,mot,usage,b9);butin.append(boite);document.body.append(butin);document.body.classList.add('butin9');montre();b9.focus?.({preventScroll:true})
  // Le jeu est arrêté : les photos se tirent ici, puis l'image du combat reprend sa place.
  later(()=>{for(let i=0;i<wishes.length*2+2;i++)develop();if(!roam.active)draw()},60)}
 // ---- La carte d'un chapitre ----------------------------------------------------------------------------------------------------------------------------------------
 let carteOn=0,carteE=null
 const carte=ch=>{const c=L9.chapitres[ch-1],av=L9.chapitres[ch-2];J.carte=ch;if(!dom)return;carteOn=2.9;document.body.classList.add('carte9');if(!carteE){carteE=make('div','');carteE.id='chapitre9';carteE.setAttribute('role','status');carteE.onclick=()=>{if(carteOn>0)carteOn=.001;else fermerCarte()};document.body.append(carteE)}
  const q=make('div','');q.append(...(av?[make('em','',av.fin)]:[]),make('small','','Chapitre '+ch),make('strong','',c.nom),make('span','',c.ou));carteE.replaceChildren(q);carteE.classList.remove('on');void carteE.offsetWidth;carteE.classList.add('on');tone(392,587,.5,'triangle',.07);later(()=>tone(587,784,.7,'triangle',.05),260);}
 const fermerCarte=()=>{carteE?.classList.remove('on');document.body?.classList?.remove('carte9')}
 const fermer=()=>{if(film)finFilm(false);butin?.remove?.();butin=null;coucher();for(const id of [...postes.keys()])rendre9(id);tenus.clear();if(barriere){fermerRue(false);barriere.ouvre=1;barriere.g.visible=false}cours=null;heureA='';ciel9(null);if(dom){document.body.classList.remove('butin9');fermerCarte()}carteOn=0;goal=null}
 // ---- Ce que la ville refuse ou propose tant que l'histoire n'y est pas ------------------------------------------------------------------------------------------------
 const non=k=>{const [q,s]=L9.refus[k];speak(q,s,[['D’accord',hush]])}
 {const o0=openSheet;openSheet=(shop,...x)=>{
  if(!J.on||E.fini){o0(shop,...x);return}const p=attendu();if(p&&p.a&&chez[p.a]===shop.id){arriver(p);return}
  const T9={forge:apres('neuve')?null:['etabli9'],heaumier:[...(E.pieces.casque?['heaume']:[]),...(E.pieces.cimier?['cimier']:[]),...(E.pieces.ecu?['ecu']:[]),...(E.pieces.plastron&&E.pieces.jambes?['armure']:[])],tailleur:E.pieces.cape?null:[],menagerie:[...(apres('chien')?['compagnon']:[]),...(E.clef?['monture']:[])],registre:null}[shop.id]
  if(Array.isArray(T9)&&!T9.length){const n=personne(Object.keys(chez).find(k=>chez[k]===shop.id));speak(n?n.name+', '+n.job:shop.who,{heaumier:'Reviens avec quelque chose à mettre dessus. Une armure, par exemple.',tailleur:'Une cape, sur des braies ? Non. J’ai une réputation.',menagerie:L9.refus.monture[1]}[shop.id]||shop.say,[['D’accord',hush]],n);return}
  o0(T9?{...shop,tabs:T9}:shop,...x)}}
 // L'établi de Garin : ton arme, son état, et ce qu'il peut en faire plus tard.
 panes.etabli9=(body,cta)=>{cta.hidden=true;body.className='pane etabli9';const k=E.arme,e=E.armes[k]??0;$('#sheetNote').textContent='Garin répare et vend au bon moment. L’histoire te dira quand.';const c=make('div','arme9');c.append(k?N.photo(k,e):make('i','meuble','?'),make('strong','',k?L9.armes[k].nom[e]:'Pas encore d’arme'),make('span','',k?L9.armes[k].mot:'Elle se gagne sur le sable.'));body.replaceChildren(c)}
 for(const D of doors)garderPorte(D);Object.defineProperty(doors,'push',{configurable:true,writable:true,value(...L){for(const D of L)garderPorte(D);return Array.prototype.push.apply(doors,L)}})
 function garderPorte(D){if(D.recit9)return;const k={logis:'logis',tournoi:'tournoi',galascene:'gala',galalice:'gala'}[D.id];if(!k)return;D.recit9=1;const o0=D.open;D.open=(...x)=>{if(J.on&&!E.fini){const p=attendu();if(p&&p.ou===D.id){arriver(p);return}if(k==='logis'?!E.clef:true){non(k);return}}o0?.(...x)}}
 // Chacun a son mot à dire quand l'histoire l'attend.
 {const t0=talk;talk=n=>{if(J.on&&!E.fini){const p=attendu();if(p&&p.a===n.id){arriver(p);return}if(!E.ouvert&&n.id==='garde2'){speak(n.name+', '+n.job,L9.refus.ville[1],[['J’y vais',hush]],n);return}}t0(n)}}
 // La monture se gagne avec la maison ; d'ici là, le bouton n'y est pas.
 {const r0=ride;ride=function(){if(J.on&&!E.clef&&!E.fini&&purse.worn.monture==='pied'){say(L9.refus.monture[1],3);return}r0()}}
 // Changer d'arme à la forge, à la fin : celle que l'on porte devient la sienne, neuve.
 listeners.push(name=>{if(name==='look'&&J.on&&E.arme){const k=purse.worn.arme;if(weaponStats[k]&&k!==E.arme){E.armes[k]??=2;E.arme=k;garder()}habiller()}if(name==='draw'&&roam.active)nommer()})
 // Lancer autre chose depuis le menu, c'est quitter l'histoire : la partie libre revient telle qu'elle était.
 {const l0=lancerMode;lancerMode=function(...x){J.sortir();return l0(...x)}}
 el('#play',o=>{const was=o.onclick;o.onclick=(...x)=>{J.sortir();return was?.(...x)}})
 // Dans les Réglages : tout recommencer, en deux touchers.
 let sur9=0
 accueil.rayons?.push(o=>{if(!partie.commencee('histoire'))return null
  const g=o.geste(sur9?'Appuie encore pour effacer':'Recommencer l’histoire',sur9?'Ton arme, ton armure et ta maison de l’histoire':'Depuis le premier pas, en braies et sans une pièce',()=>{
   if(!sur9){sur9=setTimeout(()=>{sur9=0;if(accueil.ouvert)o.peindre()},4000);o.bruit('choix');o.peindre();return}clearTimeout(sur9);sur9=0;J.effacer();o.peindre();o.mot('Une nouvelle histoire t’attend.');o.bruit('destination')})
  if(sur9)g.classList.add('sur10');return o.rayon('Histoire','confort',g)})
}
//@@ neige.js
'use strict'
// La neige et l'eau sur les choses. Rien n'est posé en double : chaque matière du jeu sait blanchir ce qui regarde le ciel, et mouiller ce que la pluie touche.
// Une vue de dessus dit la hauteur de ce qui abrite (toits, auvents, tribunes) : sous un porche, il ne neige pas et les pavés restent secs.
// Une seconde carte dit la lumière d'or que les fenêtres et les lampes versent dans la rue, le soir.
const horloge12=()=>(typeof performance==='object'?performance.now():Date.now())/1000 // en secondes ; le banc d'essai n'a pas toujours la première
const neige12={
 etat:new T.Vector4(0,0,0,0),      // neige déposée, poudre sur les gens, mouillé, pluie qui tombe
 cadre:contact.cadre,              // le même cadre que l'ombre de contact
 abri:null,lueur:null,fait:'',besoin:()=>roam.active||saisons12.air.sol>.02||saisons12.air.pluie>.02, // dans l'arène, la carte ne se refait que s'il neige ou s'il pleut
 grains:{k:12,rayon:.26,lueur:2.5},
 glsl:{}
}
Object.assign(airs,{uEtat12:{value:neige12.etat},uCadre12:{value:new T.Vector4(0,0,0,0)},uAbri12:{value:null},uLueur12:{value:null},uVoile12:ciel.commun.uVoile,uTrace12:{value:null},uFoulee12:{value:new T.Vector4(0,0,0,0)},uGel12:{value:0},uSec18:{value:new T.Vector4()}})
// ---- Ce que toutes les matières se partagent ------------------------------------------------------
neige12.glsl.outils=`uniform sampler2D uAbri12,uLueur12;uniform vec4 uSec18;uniform vec4 uCadre12,uEtat12;float neigeux=0.;
 // 1 à ciel ouvert, 0 sous un toit. P : lieu de la ville ; y : hauteur du point.
 // uSec18 : un rond sec [lieu de la ville, hauteur, rayon au carré]. Ce que l'on vient d'apporter pour une présentation n'a pas eu le temps de blanchir (tambour.js).
 float libre12(vec2 P,float y){if(uSec18.w>0.){vec2 z18=P-uSec18.xy;if(y<uSec18.z&&dot(z18,z18)<uSec18.w)return 0.;}if(uCadre12.z<=0.)return 1.;vec2 q=(P-uCadre12.xy)*uCadre12.zw;if(q.x<=0.||q.x>=1.||q.y<=0.||q.y>=1.)return 1.;float h=textureLod(uAbri12,vec2(q.x,1.-q.y),0.).r;return mix(1.,smoothstep(-.46,-.13,y-h),smoothstep(.01,.22,abs(h)));} // zéro : rien au-dessus. Le quai est plus bas que zéro, il n'est pas couvert pour autant
 // L'or des fenêtres et des lampes : fort au ras de la rue, nul au-dessus des toits.
 vec3 lueur12(vec2 P,float y){if(uCadre12.z<=0.)return vec3(0.);vec2 q=(P-uCadre12.xy)*uCadre12.zw;if(q.x<=0.||q.x>=1.||q.y<=0.||q.y>=1.)return vec3(0.);float l=textureLod(uLueur12,vec2(q.x,1.-q.y),0.).r;l*=l;return mix(vec3(1.,.47,.15),vec3(1.,.70,.36),min(1.,l*1.4))*l*(1.-smoothstep(2.6,7.5,y));}
`
// ---- Murs, toits, étals, statue, habitants ---------------------------------------------------------
// D'abord, avant même de calculer la pierre ou le bois : y en a-t-il ici ? Un mur droit, au-dessus du bourrelet de son pied, n'en porte pas et ne lit rien. Là où elle est épaisse, elle cache tout ce qu'elle couvre.
neige12.glsl.avant=`
 #ifndef GENS
 vec3 dPx9=dFdx(vSol),dPy9=dFdy(vSol);vec2 P9=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x);float ville9=smoothstep(38.,44.,P9.y),y9=ville9>0.?vSol.y+1.6*smoothstep(18.,29.2,P9.x)*ville9:vSol.y,up9=0.,L9=1.,e9=0.;vec3 s9=nMonde;bool vif9=false;
 if(uAbri<.5&&uEtat12.x+uEtat12.z>.004&&(abs(nMonde.y)>.1||y9<.34||uEtat12.z>.004||vCode.x==6.)){
  vec3 g9=cross(dPx9,dPy9),v9=cameraPosition+vec3(0.,uHausse,0.)-vSol;if(dot(g9,v9)<0.)g9=-g9;g9*=inversesqrt(dot(g9,g9)+1e-18); // la facette telle qu'on la voit, quel que soit son sens
  if(dot(nMonde,g9)<0.)s9=-nMonde;up9=(g9.y+s9.y)*.5;vif9=up9>.155||y9<.34||uEtat12.z>.004||vCode.x==6.;
  if(vif9){L9=libre12(P9+vec2(s9.x*uPlan.x-s9.z*uPlan.y,s9.x*uPlan.y+s9.z*uPlan.x)*.24,vSol.y+.03);e9=uEtat12.x*L9*smoothstep(.16,.62,up9);couvert=e9>.615&&vCode.x!=6.&&vCode.y!=3.&&vGlow==0.;}}
 #endif
`
neige12.glsl.murs=`
 #ifdef GENS
 if(uAbri<.5&&uEtat12.x+uEtat12.y+uEtat12.z>.004){
  vec2 P9=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x);
  float L9=libre12(P9,vSol.y+.12),n9=texture2D(uVoile12,vec2(P9.x+vSol.y*.4,P9.y)*1.9+vUvw.xy*.7).g,k9=uEtat12.y*L9*smoothstep(.40,.86,nMonde.y)*1.35-.52*n9;k9=smoothstep(0.,.18,k9);
  diffuseColor.rgb*=1.-.26*uEtat12.z*L9*smoothstep(-.3,.6,nMonde.y);
  diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.60,.66,.74),k9);weave.a=mix(weave.a,.5+.6*k9,k9);neigeux=k9;lustre*=1.-k9;}
 #else
 if(vif9||uEtat12.x>.004&&uAbri<.5&&weave.a<.28){ // sur un mur droit, un peu de givre se prend quand même dans les creux
  // Sur un mur, le grain suit le mur ; à plat, il suit le sol.
  bool plat9=abs(s9.y)>.72;vec2 h9=plat9?P9:vec2(abs(s9.x)>abs(s9.z)?vSol.z:vSol.x,vSol.y*1.2),hx9=plat9?vec2(dPx9.x*uPlan.x-dPx9.z*uPlan.y,dPx9.x*uPlan.y+dPx9.z*uPlan.x):vec2(abs(s9.x)>abs(s9.z)?dPx9.z:dPx9.x,dPx9.y*1.2),hy9=plat9?vec2(dPy9.x*uPlan.x-dPy9.z*uPlan.y,dPy9.x*uPlan.y+dPy9.z*uPlan.x):vec2(abs(s9.x)>abs(s9.z)?dPy9.z:dPy9.x,dPy9.y*1.2);
  vec4 n9=textureGrad(uVoile12,h9/3.1,hx9/3.1,hy9/3.1),m9=textureGrad(uVoile12,h9/.71+.4,hx9/.71,hy9/.71);float D9=uEtat12.x;
  // Mouillé : la pierre fonce, les coulures brillent.
  if(uEtat12.z>.004){float eau9=uEtat12.z*L9*(.34+.66*smoothstep(-.1,.7,up9))*mix(.6,1.,m9.b);diffuseColor.rgb*=1.-vec3(.36,.33,.29)*eau9;lustre=max(lustre,.85*eau9*smoothstep(.05,.8,up9));}
  // Les feuilles d'été s'en vont : sous le givre, le cœur des arbres redevient brindilles.
  if(vCode.x==6.&&vColor.b<vColor.r*1.05)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.115,.085,.066)*(.6+1.1*dot(diffuseColor.rgb,vec3(1.8))),D9*.85);
  // Épaisseur : pleine à plat, encore bonne sur un toit raide, nulle sur un mur ; un bourrelet au pied des façades.
  float pied9=y9<.33&&y9>-.3?D9*L9*(1.-smoothstep(.02,.16+.26*n9.r,y9+.1))*(1.-smoothstep(.2,.5,abs(up9))):0.;
  float a9=e9*1.30-.50*(n9.r*.55+m9.g*.45)-(weave.a-.45)*.42*(1.-e9),k9=max(smoothstep(0.,.20,a9),smoothstep(.10,.60,pied9));
  if(k9>.002&&D9>.004){diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.585,.66,.79),vec3(.735,.785,.85),clamp(n9.g*.5+m9.r*.6,0.,1.)),k9);
   weave.a=mix(weave.a,.34+(m9.a-.5)*.50+(n9.r-.5)*1.3+k9*.66,k9);moule*=1.-k9;lustre*=1.-k9;poli*=1.-k9;filtre*=1.-k9;mince*=1.-k9;vitre*=1.-k9*.85;neigeux=k9;}
 }
 #endif
 `
// Mille points de givre, et l'or des fenêtres sur tout ce qui les entoure.
neige12.glsl.eclat=`{
  #ifdef GENS
  vec2 P9=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x);float y9=vSol.y+1.6*smoothstep(18.,29.2,P9.x)*smoothstep(38.,44.,P9.y);
  #endif
  if(uAbri<.5&&uGlow>.01)outgoingLight+=diffuseColor.rgb*lueur12(P9,y9)*uGlow*3.2;
  #ifndef GENS
  if(neigeux>.5){float d9=length(vViewPosition);if(d9<11.){vec3 c9=floor(vSol*130.);float h9=al(dot(c9,vec3(1.,37.,71.)));h9=fract(h9*9.+dot(normalize(vViewPosition),vec3(5.,3.,4.)));outgoingLight+=reflectedLight.directDiffuse*step(.990,h9)*2.4*(1.-smoothstep(4.,11.,d9))*neigeux;}}
  #endif
  }
 `
// ---- Le sol --------------------------------------------------------------------------------------
// Neige fraîche, neige foulée, pierres qui percent là où l'on passe, empreintes ; ou bien flaques, ronds de pluie, pavés qui luisent.
neige12.glsl.sol={
 debut:`float L12=uEtat12.x+uEtat12.z>.004?libre12(vPlan,vSol.y+.06):1.,eau12=uEtat12.z*L12*.40,patin12=0.;
 `,
 // Ce que la neige sait déjà avant les pierres : là où elle les couvre de toute façon, on ne les lit pas. La patinoire, elle, laisse voir le fond.
 avant:`
  float passe12=0.,p12=0.,pas12=0.,anneau12=9.;vec4 a12=vec4(0.),b12=vec4(0.);
  if(uEtat12.x>.004){a12=texture2D(uVoile,vPlan/2.7);b12=texture2D(uVoile,vPlan/.62+.3);
   if(uFoulee12.w>.0){vec2 u12=abs(vPlan-uFoulee12.xy)*uFoulee12.z;float in12=smoothstep(.5,.45,max(u12.x,u12.y));if(in12>.0)pas12=(textureLod(uTrace12,vPlan*uFoulee12.z,0.).r*255.-128.)/127.*in12*(1.-smoothstep(9.,24.,loin)*.75);}
   // Là où l'on marche, la neige se tasse ; contre les murs, elle s'amoncelle.
   passe12=smoothstep(.40,.66,n1.b*.6+n2.r*.4)*(1.-vRim)*.55;p12=uEtat12.x*L12*1.46-.36*a12.r-passe12*.34+vRim*.30;if(uGel12>.003)anneau12=abs(length(vPlan-vec2(0.,67.))-6.2);
   couvert=anneau12>2.7&&p12-.87*(.44+.70*passe12)-max(0.,pas12)*.34>.27;}
 `,
 neige:`
  float k12=0.;
  if(uEtat12.x>.004){
   k12=couvert?1.:smoothstep(.02,.26,p12-(1.-turf*.5)*(ground0.h-.30)*(.44+.70*passe12)-max(0.,pas12)*.34*(1.-turf));
   float haut12=.110*a12.r+.030*b12.r-.055*pas12+.016*k12,f12=1.-.16*vRim;vec2 d12=vec2(dFdx(haut12),dFdy(haut12)); // la pente se lit d'un point à son voisin : aucune image de plus
   if(pas12!=0.)f12*=(1.-.40*smoothstep(.05,.9,pas12))*(1.+.20*max(0.,-pas12));
   vec3 c12=mix(mix(vec3(.555,.635,.775),vec3(.735,.785,.85),clamp(.15+a12.r*.55+b12.g*.40,0.,1.)),vec3(.50,.56,.665),passe12*.5)*f12;
   // Autour de la fontaine, l'eau a débordé et tout a pris : un anneau de glace, lisse sous un peu de poudre, rayé par les lames.
   if(anneau12<2.7){vec2 g12=vPlan-vec2(0.,67.);float r12=length(g12),o12=.16*(a12.r-.5)+.05*(b12.r-.5);patin12=uGel12*smoothstep(4.02,4.16,r12+o12*.6)*(1.-smoothstep(8.20,8.38,r12+o12));
    if(patin12>.003){float v12=atan(g12.x,g12.y),n12=texture2D(uVoile,vec2(v12*1.9,r12*.92)).b,m12=texture2D(uVoile,vec2(v12*3.1+.4,r12*1.7+v12*.35)).b,l12=1.-smoothstep(10.,20.,loin);
     float raie12=(smoothstep(.040,.0,abs(fract(n12*7.)-.5))+smoothstep(.034,.0,abs(fract(m12*6.)-.5)))*.5*l12,fis12=smoothstep(.022,.0,abs(texture2D(uVoile,vPlan/4.3).b-.5))*l12,poudre12=smoothstep(.53,.76,a12.r*.62+b12.g*.38);
     vec3 i12=mix(diffuseColor.rgb*vec3(.66,.92,1.10),vec3(.52,.73,.86),.76)*mix(.88,1.14,a12.g);i12=mix(i12,vec3(.74,.84,.91),clamp(raie12*.55+fis12*.75,0.,.9));i12=mix(i12,vec3(.66,.79,.88),smoothstep(.52,.72,b12.r)*.45);
     k12=mix(k12,poudre12*.70,patin12);diffuseColor.rgb=mix(diffuseColor.rgb,i12,patin12);ground0.d*=1.-patin12;ground0.h=mix(ground0.h,.55,patin12);d12*=1.-patin12*.7;pool=max(pool*(1.-patin12),patin12*.93);calme=patin12;}}
   diffuseColor.rgb=mix(diffuseColor.rgb,c12,k12);
   ground0.d=mix(ground0.d,d12,k12);ground0.h=mix(ground0.h,.55,k12);pool*=1.-k12;damp*=1.-k12;sec=1.-k12;}`,
 air:`if(uGlow>.003)outgoingLight+=diffuseColor.rgb*lueur12(vPlan,vSol.y+1.6*smoothstep(18.,29.2,vPlan.x)*smoothstep(38.,44.,vPlan.y))*uGlow*3.2;
`,
 ronds:`
   rip*=1.-calme;
   // La pluie : des ronds qui s'ouvrent dans les flaques, une goutte par case et par instant.
   if(uEtat12.w>.01&&pool>.05&&loin<17.){for(int i=0;i<2;i++){vec2 r12=vPlan*(i==0?3.1:4.7)+float(i)*7.3,c12=floor(r12),f12=fract(r12)-.5;vec3 h12=fract(sin(vec3(dot(c12,vec2(12.9,78.2)),dot(c12,vec2(39.3,11.1)),dot(c12,vec2(73.1,52.2))))*4375.5);float u12=fract(uTime*(.8+.5*h12.z)+h12.x);if(fract(h12.z*7.+floor(uTime*(.8+.5*h12.z)+h12.x)*.37)<uEtat12.w){vec2 v12=f12-(h12.xy-.5)*.4;float R12=length(v12)+1e-4,o12=(R12-u12*.46)*30.;rip+=v12/R12*sin(o12)*exp(-o12*o12*.10)*(1.-u12)*.16*(1.-smoothstep(9.,17.,loin));}}}
  `
}
// Un arbuste en pot, rentré au chaud, garde ses feuilles : la neige ne passe pas la porte.
// Les arbres : l'été s'en va des feuilles rondes, il reste des brindilles et du givre ; les sapins gardent leur vert sous la charge.
neige12.glsl.feuilles=`if(uAbri<.5&&uEtat12.x>.004){vec3 n12=(vec4(normalize(vNormal),0.)*viewMatrix).xyz;vec2 P12=vec2(vLieu.x*uPlan.x-vLieu.z*uPlan.y,vLieu.x*uPlan.y+vLieu.z*uPlan.x);float sapin12=step(vCase.x,.5)*step(.5,vCase.y),q12=texture2D(uVoile,P12/1.3+vLieu.y*.6).g,D12=uEtat12.x;
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.105,.078,.062),vec3(.21,.165,.135),brin.a)*(.7+.6*q12),D12*.94*(1.-sapin12));
    float k12=smoothstep(.02,.40,D12*(.30+1.05*smoothstep(-.75,.70,n12.y))-.62*q12-(.55-brin.a)*.62-sapin12*(1.06-.52*brin.a));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.50,.585,.74),vec3(.735,.785,.85),clamp(brin.a*1.2,0.,1.)),k12*mix(1.,.90,sapin12));}
    if(uAbri<.5)diffuseColor.rgb*=1.-.22*uEtat12.z;
    `
// Le sable de la lice : une poudre légère, plus épaisse au bord. Les traces, la mosaïque et les chevaliers restent bien lisibles.
neige12.glsl.sable=`
   if(uEtat12.x>.004){float e12=uEtat12.x*(.70+.62*smoothstep(8.,19.,rayon))-inc*.12,k12=smoothstep(.0,.26,e12-.74*bru.r-.36*bru2.r-(.5-sol.r)*1.5-max(0.,-foulee)*.30-mouille*.35);
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.47,.55,.70),vec3(.735,.785,.85),clamp(fin*.9+bru.g*.55+foulee*.5,0.,1.)),k12*.94);relief=mix(relief,relief*.8+bru.r*.16+bru2.r*.30,k12)+k12*.022;mouille*=1.-k12;flaque*=1.-k12;inc*=1.-k12;}`
neige12.glsl.cour=`if(uAbri<.5&&uEtat12.x+uEtat12.z>.004){vec3 n12=normalize(vNo);vec4 q12=texture2D(uVoile,vLieu.xz/2.7),r12=texture2D(uVoile,vec2(vLieu.x+vLieu.z*.4,vLieu.y+vLieu.z)/.71);float h12=smoothstep(.30,.75,n12.y),k12=smoothstep(.02,.30,uEtat12.x*h12*1.35-.50*q12.r-.22*r12.g);vec3 l12=outgoingLight/max(diffuseColor.rgb,vec3(.03));
    outgoingLight*=1.-uEtat12.z*(.16+.22*h12)*(1.-k12);outgoingLight=mix(outgoingLight,min(l12,vec3(2.2))*mix(vec3(.555,.635,.775),vec3(.735,.785,.85),clamp(q12.g*.6+r12.r*.5,0.,1.)),k12);}
   `
// Sur les heaumes et les épaules de ceux qui restent dehors.
neige12.glsl.fer=`if(uEtat12.y>.004&&uAbri<.5){float haut12=dot(normalize(vNormal),viewMatrix[1].xyz);if(haut12>.52){float k12=smoothstep(.02,.24,uEtat12.y*smoothstep(.52,.95,haut12)*1.1-.48*grit(vRest*21.));if(k12>.004){diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.60,.66,.74),k12);gloss*=1.-k12;}}} // rien ne tient sur ce qui penche : le grain ne se calcule que là-haut
 `
if(layered){
 const G=neige12,avant=parements.assembler,partages=()=>{const u={};for(const k of ['uEtat12','uCadre12','uAbri12','uLueur12','uSec18','uPlan','uAbri'])u[k]=airs[k];return u}
 // Une matière déjà écrite reçoit sa neige à la fin de sa propre recette, une seule fois.
 const reprises=new WeakSet(),blanchir=(m,fn)=>{if(!m||reprises.has(m))return m;reprises.add(m);const base=m.onBeforeCompile,cle=m.customProgramCacheKey();m.onBeforeCompile=function(s,r){base?.call(this,s,r);Object.assign(s.uniforms,partages());fn(s)};m.customProgramCacheKey=()=>cle+'-12';return m}
 G.blanchir=blanchir
 {const F=s=>{const dit=/uniform[^;]*\buAbri\b/.test(s.fragmentShader);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec2 uPlan;uniform vec4 uEtat12;'+(dit?'':'uniform float uAbri;')).replace('#include <normal_fragment_begin>',G.glsl.feuilles+'#include <normal_fragment_begin>')},faire=futaie.matiere;for(const m of futaie.matieres.values())blanchir(m,F);futaie.matiere=(...q)=>blanchir(faire(...q),F)}
 if(piste.sol)blanchir(piste.sol.material,s=>{s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uEtat12;').replace('float mouille=clamp(','float mouille=clamp(uEtat12.z*(.36+.62*bru2.r)+').replace('relief=mix(relief,(sol.r-.5)*.01,flaque);','relief=mix(relief,(sol.r-.5)*.01,flaque);'+G.glsl.sable)})
 {const F=s=>{s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uEtat12;uniform float uAbri;').replace('#include <specularmap_fragment>',G.glsl.fer+'#include <specularmap_fragment>')},tailler9=suitMaterial;suitMaterial=function(...q){return blanchir(tailler9(...q),F)};for(const p of [a,b])for(const m of [p?.cloak,p?.hard])if(m)blanchir(m,F)}
 // La cour et le haut de la tour ont leur propre maçonnerie (matieres.js) : à ciel ouvert, elle blanchit et se mouille aussi.
 if(typeof matiereInterieure==='function'){const F=s=>{const dit=/uniform[^;]*\buAbri\b/.test(s.fragmentShader);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uEtat12;'+(dit?'':'uniform float uAbri;')).replace('#include <opaque_fragment>',G.glsl.cour+'#include <opaque_fragment>')},faire=matiereInterieure;matiereInterieure=function(...q){return blanchir(faire(...q),F)};if(typeof interieur==='object'&&interieur.matiere)blanchir(interieur.matiere,F)}
 // La matière commune : on ajoute à la fin de ce qu'elle assemble, au moment où elle se compile.
 parements.assembler=()=>{const a=avant();if(!a.teinte.includes('//avant'))console.warn('neige : la pierre a changé de recette')
  return {tete:a.tete+G.glsl.outils+'uniform sampler2D uVoile12;',teinte:a.teinte.replace('//avant',G.glsl.avant)+G.glsl.murs,eclat:G.glsl.eclat+a.eclat}}
 // Les sols.
 soilGLSL.head+=G.glsl.outils+'uniform sampler2D uTrace12;uniform vec4 uFoulee12;uniform float uGel12,uGlow;'
 soilGLSL.color=G.glsl.sol.debut+soilGLSL.color.replace('nn.z-.67+vMat.w+','nn.z-.67+vMat.w+eau12+').replace('//avant',G.glsl.sol.avant)+'\n'+G.glsl.sol.neige
 soilGLSL.normal=soilGLSL.normal.replace('vec3 wave=',G.glsl.sol.ronds+'vec3 wave=')
 soilGLSL.air=G.glsl.sol.air+soilGLSL.air
 const miens=()=>{const u={};for(const k of ['uEtat12','uCadre12','uAbri12','uLueur12','uTrace12','uFoulee12','uGel12','uGlow'])u[k]=airs[k];return u},peauAvant=soilMaterial
 soilMaterial=function(...a){const m=peauAvant(...a);Object.assign(soils.uniforms,miens());return m};if(soils.uniforms)Object.assign(soils.uniforms,miens())
}
// ---- La vue de dessus : à quelle hauteur le ciel s'arrête -----------------------------------------
if(!R.software&&R.capabilities.isWebGL2&&(R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float'))){
 const G=neige12,plein=new T.Mesh(new T.PlaneGeometry(2,2),null),toile=new T.Scene(),oeil=new T.OrthographicCamera(-1,1,1,-1,0,1);plein.frustumCulled=false;toile.add(plein)
 const haut=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:'varying float vY;void main(){vec4 p=modelMatrix*vec4(position,1.);vY=p.y;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying float vY;void main(){gl_FragColor=vec4(vY,0.,0.,1.);}'})
 // Une corde, un fanion, une branche n'abritent personne : on efface ce qui est plus étroit qu'une main, sans toucher au bord des toits.
 const creuse=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{src:{value:null},pas:{value:new T.Vector2()},sens:{value:1}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'uniform sampler2D src;uniform vec2 pas;uniform float sens;varying vec2 vUv;void main(){float h=texture2D(src,vUv).r*sens;for(int i=1;i<=3;i++){float k=float(i)/3.;h=max(h,max(texture2D(src,vUv+pas*k).r*sens,texture2D(src,vUv-pas*k).r*sens));}gl_FragColor=vec4(h*sens,0.,0.,1.);}'})
 const toileDe=(w,h,fond)=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,format:T.RedFormat,depthBuffer:!!fond,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 // Deux matières de plus, nées pendant la présentation du premier duel d'hiver : elles s'annoncent derrière le rideau, dans une image du même format.
 coulisses.file.push(()=>{if(typeof R.compile!=='function')return;const q=toileDe(4,4,true),s=new T.Scene();s.add(new T.Mesh(plein.geometry,haut));plein.material=creuse;R.setRenderTarget(q);try{R.compile(s,oeil);R.compile(toile,oeil)}finally{R.setRenderTarget(null);q.dispose()}})
 const matte=o=>o.isMesh&&!o.isInstancedMesh&&o.geometry?.attributes.normal&&!o.geometry.attributes.joint&&!o.geometry.attributes.mat&&(o.material?.isMeshLambertMaterial||o.material?.isMeshPhongMaterial)&&!o.userData.sand&&!o.userData.sansAbri&&(!o.userData.fete||o.userData.la&&o.userData.abrite)
 function fixes(){
  const L=[];town.updateWorldMatrix(true,true)
  if(builtTown)for(const o of town.children)if(matte(o)&&o.userData.q&&o.userData.q!=='sol'&&!rooms[o.userData.q])L.push(o)
  const arene=o=>{if(o===town||o===backdrop||!o.visible)return;if(matte(o)&&o.receiveShadow){const g=o.geometry;g.boundingSphere||g.computeBoundingSphere();const s=g.boundingSphere;if(s.radius<34&&hypot(s.center.x,s.center.z)<44)L.push(o)}for(const c of o.children)arene(c)};for(const o of land.children)arene(o)
  return L
 }
 G.fixes=fixes;const feteOn=()=>typeof fete12==='object'&&fete12.on&&fete12.posee
 G.lueurAFaire=()=>{if(G.abri)etaler(poserLueur(vitres(fixes())),'lueur')}
 // Les vitres qui éclairent la rue sont dans les murs communs : ceux que le grand tas a pris comptent encore, un par un (le tas entier, lui, ne dit pas ce qui s'allume).
 const vitres=objets=>{if(typeof tas14!=='object'||!tas14.pret)return objets;const L=objets.filter(o=>o.userData.q!=='bourg14');for(const o of town.children)if(tas14.commun(o)&&o.userData.q&&o.userData.q!=='sol'&&!rooms[o.userData.q])L.push(o);return L}
 function* poserAbri(){
  for(const de=t;typeof tas14==='object'&&tas14.vient()&&t-de<40;)yield 'attend'
  const [x0,z0,w,d]=G.cadre,W=Math.round(w*G.grains.k),H=Math.round(d*G.grains.k),objets=fixes(),scene=new T.Scene();scene.matrixWorldAutoUpdate=false
  for(const o of objets){const m=new T.Mesh(o.geometry,haut);m.matrixAutoUpdate=false;m.matrixWorld.copy(o.matrixWorld);m.frustumCulled=false;scene.add(m)}
  const mailles=scene.children,cam=new T.OrthographicCamera(-w/2,w/2,d/2,-d/2,1,120),m=toWorld(x0+w/2,z0+d/2),h=toWorld(0,-1);cam.position.set(m.x,60,m.z);cam.up.set(h.x,0,h.z);cam.lookAt(m.x,0,m.z);cam.updateMatrixWorld();cam.updateProjectionMatrix()
  const A=toileDe(W,H,true),B=toileDe(W,H);let fait=false
  const tient=(vers,efface,dessin)=>{const la=R.getRenderTarget(),fond=R.getClearColor(new T.Color()),voile=R.getClearAlpha(),auto=R.autoClear,ombres=R.shadowMap.autoUpdate;R.autoClear=efface;R.shadowMap.autoUpdate=false;R.setClearColor(0,0);R.setRenderTarget(vers);dessin();R.setRenderTarget(la);R.setClearColor(fond,voile);R.autoClear=auto;R.shadowMap.autoUpdate=ombres}
  try{
   for(let i=0;i<mailles.length||!i;i+=48){tient(A,!i,()=>{scene.children=mailles.slice(i,i+48);R.render(scene,cam)});yield}
   const passe=(de,vers,x,y,sens)=>{creuse.uniforms.src.value=de.texture;creuse.uniforms.pas.value.set(x*G.grains.rayon/w,y*G.grains.rayon/d);creuse.uniforms.sens.value=sens;plein.material=creuse;tient(vers,true,()=>R.render(toile,oeil))}
   passe(A,B,1,0,-1);yield;passe(B,A,0,1,-1);yield;passe(A,B,1,0,1);yield;passe(B,A,0,1,1);fait=true
  }finally{B.dispose();if(!fait)A.dispose()}
  G.abri?.dispose();G.abri=A;airs.uAbri12.value=A.texture;airs.uCadre12.value.set(x0,z0,1/w,1/d)
  const L=vitres(objets);if(!G.lueur||G.lueur.objets!==L.length||G.lueur.fete!==feteOn())yield* poserLueur(L)
 }
 // Chaque vitre allumée, chaque lanterne verse sa part ; deux flous, l'un près du mur, l'autre au milieu de la rue.
 function* poserLueur(objets){
  const [x0,z0,w,d]=G.cadre,k=G.grains.lueur,W=Math.round(w*k),H=Math.round(d*k),S=new Float32Array(W*H),v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),n9=new T.Vector3()
  const verse=(X,Z,q)=>{const p=toTown(X,Z),i=(p.x-x0)*k-.5,j=(p.z-z0)*k-.5,I=Math.floor(i),J=Math.floor(j),u=i-I,t9=j-J;if(I<0||J<0||I>=W-1||J>=H-1)return;const o=J*W+I;S[o]+=q*(1-u)*(1-t9);S[o+1]+=q*u*(1-t9);S[o+W]+=q*(1-u)*t9;S[o+W+1]+=q*u*t9}
  let vus=0,lus9=0
  for(const o of objets){const g=o.geometry,F=g.attributes.fx,P=g.attributes.position,I=g.index?.array;if(!F||!I||o.material.alphaToCoverage)continue;const e=F.array,pas=F.itemSize
   for(let i=0;i<I.length;i+=3){if(++lus9%9000===0)yield;const q=e[I[i]*pas+1];if(q<.35)continue // seulement ce qui s'allume avec le soir
    v.fromBufferAttribute(P,I[i]);a.fromBufferAttribute(P,I[i+1]);b.fromBufferAttribute(P,I[i+2]);const X=(v.x+a.x+b.x)/3,Y=(v.y+a.y+b.y)/3,Z=(v.z+a.z+b.z)/3;if(Y>8.5)continue
    a.sub(v);b.sub(v);n9.crossVectors(a,b);const s=n9.length()/2;if(s<1e-5)continue;n9.multiplyScalar(.5/(s||1)) // la lumière part devant la vitre
    v.set(X+n9.x*.55,Y,Z+n9.z*.55).applyMatrix4(o.matrixWorld);verse(v.x,v.z,min(s,.5)*q*(Y<4.6?1:.45))}
   if(++vus%6===0)yield}
  for(const l of lamps){const p=l?.p||l;if(!p||!Number.isFinite(p.x??p[0]))continue;const x=p.x??p[0],z=p.z??p[2],q=toWorld(x,z);verse(q.x,q.z,.55)}
  if(feteOn())for(const [x,y,z,q] of fete12.feux){const p=toWorld(x,z);verse(p.x,p.z,q*(y<4.6?1:.7))}
  yield
  const flou=(A,r)=>{const n=Math.ceil(r*k*2.6),N=Array.from({length:n+1},(_,i)=>Math.exp(-i*i/(2*r*r*k*k)));const B=new Float32Array(W*H),C=new Float32Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=A[j*W+i];if(!q)continue;for(let t9=-n;t9<=n;t9++){const x=i+t9;if(x>=0&&x<W)B[j*W+x]+=q*N[abs(t9)]}}for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=B[j*W+i];if(q<1e-6)continue;for(let t9=-n;t9<=n;t9++){const y=j+t9;if(y>=0&&y<H)C[y*W+i]+=q*N[abs(t9)]}}return C}
  const F1=flou(S,.62);yield;const F2=flou(S,2.1);yield
  const D=new Uint8Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=F1[j*W+i]*.105+F2[j*W+i]*.034;D[(H-1-j)*W+i]=255*Math.sqrt(1-Math.exp(-q))}
  const t9=new T.DataTexture(D,W,H,T.RedFormat,T.UnsignedByteType);t9.minFilter=t9.magFilter=T.LinearFilter;t9.unpackAlignment=1;t9.needsUpdate=true;G.lueur?.texture.dispose();G.lueur={texture:t9,objets:objets.length,fete:feteOn()};airs.uLueur12.value=t9
 }
 // La carte graphique a été reprise puis rendue (relance.js) : la vue de dessus n'existait que chez elle, on la refait. Les traces de pas et les lueurs, gardées en mémoire, repartent d'elles-mêmes.
 G.reprendre=()=>{G.fait='';airs.uCadre12.value.set(0,0,0,0)}
 if(typeof C.addEventListener==='function')C.addEventListener('webglcontextrestored',G.reprendre)
 let attente=0
 G.tenir=()=>{
  const etat='m'+(typeof fete12==='object'&&fete12.on&&fete12.posee?'f':'')+wanted+(builtTown&&soils.laid&&!(typeof aisance==='object'&&aisance.file.length)?1:0);if(etat===G.fait||roomNow||!coulisses.pret||!G.besoin())return false
  if(++attente<4)return false;attente=0;G.fait=etat;etaler(poserAbri(),'abri');return true
 }
 listeners.push(name=>{if(name==='draw')G.tenir();if(name==='meuble')G.fait=''})
}
// Ce que soulève un pas, une chute ou un coup sur la neige est de la poudreuse, pas du sable. Dans une salle, rien ne change.
listeners.push(name=>{if(name==='draw'&&fumees.blanc)fumees.blanc.value=roomNow?0:clamp((neige12.etat.x-.25)/.4)})
//@@ saisons.js
'use strict'
// Les saisons. Le temps qu'il fait sur Heaumebourg : il passe d'un état à l'autre en douceur, jamais d'un coup.
// Tout tient dans « air », des valeurs de 0 à 1 qui glissent vers leur but ; les matières (neige.js), la lumière et ce qui tombe du ciel les lisent.
// « Selon le jour » : la même date donne le même temps à tout le monde. Aucune règle du duel n'en dépend : ni la prise au sol, ni la vitesse, ni les coups.
const saisons12={
 temps:{jour:['Selon le jour','Il suit la saison'],soleil:['Grand soleil','Un ciel tout bleu'],nuages:['Nuages','Leurs ombres traversent la place'],pluie:['Pluie','Flaques et parapluies'],brume:['Brume','La mer disparaît'],vent:['Grand vent','Feuilles et bannières'],neige:['Neige','Elle recouvre tout']},
 fetes:{date:['À sa date','De la mi-décembre à la mi-janvier'],oui:['Toute l’année','Quand tu veux'],non:['Jamais','La ville reste comme avant']},
 //          nuages    flocons  au sol  gouttes  mouillé   brume     vent
 etats:{soleil:[0,      0,      0,      0,       0,        0,        .25],
        nuages:[.42,    0,      0,      0,       0,        0,        .45],
        pluie: [1,      0,      0,      1,       1,        .16,      .5],
        brume: [.5,     0,      0,      0,       .22,      1,        .06],
        vent:  [.26,    0,      0,      0,       0,        0,        1],
        neige: [.78,    1,      1,      0,       0,        .14,      .22],
        gel:   [.10,    0,      .94,    0,       0,        .05,      .12]},
 noms:['voile','neige','sol','pluie','mouille','brume','vent'],
 //  par seconde : monter, descendre
 pas:{voile:[.055,.045],neige:[.07,.06],sol:[.022,.013],pluie:[.07,.09],mouille:[.05,.012],brume:[.035,.03],vent:[.09,.07]},
 air:{voile:0,neige:0,sol:0,pluie:0,mouille:0,brume:0,vent:.25,arc:0},
 choix:'jour',fete:'date',quel:'soleil',presse:0,force:null,suivants:[]
}
{
 const S=saisons12,A=S.air
 // ---- Quel temps, aujourd'hui ? ---------------------------------------------------------------------
 const sort9=n=>{n=Math.imul(n^61^n>>>16,9);n^=n>>>4;n=Math.imul(n,668265261);return ((n^n>>>15)>>>0)/4294967296}
 const ciels={hiver:{neige:.30,gel:.18,nuages:.22,pluie:.12,brume:.10,soleil:.08},printemps:{soleil:.34,nuages:.26,pluie:.20,vent:.12,brume:.08},ete:{soleil:.58,nuages:.27,pluie:.08,vent:.07},automne:{soleil:.22,nuages:.22,pluie:.20,brume:.17,vent:.19},fete:{neige:.62,gel:.38}}
 const tirage=(table,x)=>{for(const k in table){if((x-=table[k])<0)return k}return Object.keys(table)[0]}
 S.dateFete=d=>{const m=d.getMonth(),j=d.getDate();return m===11&&j>=15||m===0&&j<=15}
 // L'Histoire a son heure et son ciel à elle (recit.js) : ni neige ni fête n'y entrent, quels que soient la date et les réglages.
 S.enHistoire=()=>typeof partie==='object'&&partie.courante==='histoire'
 S.enFete=(d=S.maintenant())=>!S.enHistoire()&&(S.fete==='oui'||S.fete!=='non'&&S.dateFete(d))
 S.maintenant=()=>new Date()
 // Un temps pour la journée, et des passages d'une demi-heure. La brume ne vient que le matin.
 S.duJour=(d=S.maintenant())=>{const m=d.getMonth(),jour=d.getFullYear()*372+m*31+d.getDate(),h=d.getHours()+d.getMinutes()/60,tr=Math.floor(h*2),table=S.enFete(d)?ciels.fete:ciels[m<2||m===11?'hiver':m<5?'printemps':m<8?'ete':'automne'];let k=tirage(table,sort9(jour*97));if(sort9(jour*97+tr*13+5)>.58)k=tirage(table,sort9(jour*31+tr*7+1));if(k==='brume'&&(h<5||h>11))k='nuages';return k}
 S.voulu=(d=S.maintenant())=>S.force||(S.enHistoire()?'soleil':S.choix==='jour'?S.duJour(d):S.choix)
 // Pendant la fête, la neige reste au sol quel que soit le ciel ; seule la pluie l'entame.
 S.but=(k=S.voulu(),fete=S.enFete())=>{const o={},v=S.etats[k]||S.etats.soleil;S.noms.forEach((n,i)=>o[n]=v[i]);if(fete&&k!=='neige')o.sol=k==='pluie'?.5:max(o.sol,.9);return o}
 S.poser=(k=S.voulu())=>{Object.assign(A,S.but(k),{arc:0});S.quel=k;S.appliquer?.();return A}
 let vu=0,avant=0
 // Ce que le temps ou la fête fait paraître : hors saison, l'objet n'appartient à aucun quartier, donc aucune vue ne le dessine.
 S.montrer=(m,zone,v)=>{if(!m||m.userData.la===v)return;m.userData.la=v;m.traverse(o=>{o.userData.q=v?zone:'sans12'});m.visible=false;seen=''}
 // Les obstacles de saison se posent et se retirent d'un bloc : ils n'existent pas hors de leur saison, et les habitants refont alors leur plan, petit à petit.
 S.obstacles=(L,v)=>{if(!!L.la===v)return;L.la=v;const T9=[[solids,L.filter(s=>!s.toile)],[auvents,L.filter(s=>s.toile)]];for(const [tas,l] of T9)if(v)tas.push(...l);else for(const s of l){const i=tas.indexOf(s);if(i>=0)tas.splice(i,1)}
  rangs.n=-1;if(plan.libre)etaler(dresseur(),'plan12')}
 S.avancer=d=>{
  if((vu-=d)<=0){vu=1;const k=S.voulu();if(k!==S.quel){const de=S.quel;S.quel=k;if(de==='pluie'&&k!=='pluie')S.apres=t+14;signal('temps',{de,vers:k})}}
  const B=S.but(S.quel),v=S.presse>0?3.2:1;S.presse=max(0,S.presse-d)
  for(const n of S.noms){const [m,b]=S.pas[n],e=B[n]-A[n];A[n]+=clamp(e,-b*v*d,m*v*d)}
  // L'arc-en-ciel : quand la pluie cesse et que le soleil revient, de jour seulement.
  const arc=S.apres&&t>S.apres&&t<S.apres+150&&A.pluie<.35?1:0;A.arc+=clamp(arc*(1-(lens.night||0))-A.arc,-.05*d,.08*d);S.appliquer()
 }
 S.appliquer=()=>{airs.uEtat12.value.set(A.sol,A.sol*(.35+.65*A.neige),A.mouille,A.pluie)}
 // ---- La lumière ------------------------------------------------------------------------------------
 // Sous les nuages, le soleil se voile et le ciel éclaire davantage ; la neige renvoie du bleu par en dessous.
 if(!R.software&&skyDome?.material?.uniforms?.zenith){
  const U=skyDome.material.uniforms,C=(...h)=>h.map(x=>new T.Color(x)),gris={zenith:C(0x8296b4,0x3f5690,0x111b44),milieu:C(0xaebdd2,0x7088ba,0x1c2f66),bas:C(0xdbe3ec,0xb3b6d2,0x33498a),halo:C(0xd8dce4,0xd0b4c0,0x6f86cc),brume:C(0xdfe7ee,0xaab2d4,0x2a3d74),fond:C(0xb9c9da,0x8595c4,0x22346a)}
  // L'heure bleue, quand la neige tient : tout le dehors vire au bleu, seules les fenêtres et les lampions restent d'or.
  const bleu={zenith:0x2f4d97,milieu:0x5f82c6,bas:0xc7b3d0,halo:0xf0b69c,brume:0x9fb0dc,fond:0x7a92cc},c9=new T.Color(),heure=(L,o)=>o.copy(L[0]).lerp(L[1],shownDusk).lerp(L[2],shownNight),vers=(but,L,k)=>but.lerp(heure(L,c9),k),cible=k=>k==='brume'?ciel.commun.uBrume.value:k==='fond'?ciel.commun.uFond.value:U[k].value
  const sousNeige=C(0xb9c6e6,0x8d9cd8,0x4a5ea8),jourAvant=daylight;let cle='',saut=1e-6,mien=-1
  daylight=function(){
   const q=[A.voile,A.sol,A.brume].map(v=>Math.round(v*160)).join();if(q!==cle){cle=q;shownDusk=-1;lens.dusk+=saut=-saut}
   jourAvant();if(hemi.intensity===mien)return
   if(!shownIn){const v=max(A.voile,A.brume*.8),s=A.sol,u=s*ease((shownDusk-.35)/.55)*(1-.55*shownNight)
    sunMain.intensity*=mix(1,.40,v)*mix(1,.62,u);hemi.intensity*=mix(1,1.20,v)*mix(1,1.10,s)*mix(1,.80,u);if(coolSun)coolSun.intensity*=mix(1,.8,v)
    vers(hemi.groundColor,sousNeige,s*.78);vers(hemi.color,gris.milieu,v*.45);hemi.color.lerp(c9.setHex(0x6f8ee6),u*.62);sunMain.color.lerp(c9.setHex(0x93a9f0),u*.80)
    const b=A.brume;for(const k in gris){cible(k).lerp(c9.setHex(bleu[k]),u*.85);vers(cible(k),gris[k],clamp(v*.86+b*.2))}vers(world.fog.color,gris.brume,clamp(v*.8+s*.35))
   }
   mien=hemi.intensity
  }
 }
 // L'heure bleue : en hiver le soir tombe tôt. Dehors le bleu, aux fenêtres l'or.
 S.heureBleue=()=>{if(roomNow&&!roomNow.dehors||typeof sheet==='object'&&sheet?.large)return null;const n=max(S.air.sol,S.enFete()?1:0);if(n<.05)return null;const [d,k]=moodGoal();let D=d,N=k;if(mood==='soir')N=.56;else if(mood==='auto'){const h=S.maintenant().getHours()+S.maintenant().getMinutes()/60;if(h>=15.5&&h<21){const u=ease((h-15.5)/1.7);D=max(d,mix(d,.95,u));N=max(k,.60*ease((h-16.2)/1.6))}else if(h>=6&&h<9.2){N=max(k,.5*(1-ease((h-7.4)/1.6)));D=max(d,mix(.92,d,ease((h-7.4)/1.8)))}}return [mix(d,D,n),mix(k,N,n)]}
 if(typeof breathe==='function'){const souffle=breathe;breathe=function(d){const D=lens.dusk,N=lens.night||0;souffle(d);const q=S.heureBleue();if(!q)return;const k=min(1,d*.7);lens.dusk=mix(D,q[0],k);lens.night=mix(N,q[1],k);airs.uDusk.value=lens.dusk;airs.uNight.value=lens.night;airs.uGlow.value=(clamp(lens.dusk*1.5-.62)*.8+lens.night*.3)*(1+.22*S.air.sol);shine.value=1-.5*lens.night}}
 // ---- Ce qui tombe du ciel ----------------------------------------------------------------------------
 // Un seul appel de dessin : une boîte de flocons (ou de gouttes) suit la caméra. Rien ne tombe sous un toit. En duel, tout reste derrière les chevaliers.
 if(!R.software){
  const n=1700,P=new Float32Array(n*3),G=new Float32Array(n*2),r=dice(1212);for(let i=0;i<n;i++){P.set([r(1),r(1),r(1)],i*3);G[i*2]=r(1);G[i*2+1]=(i+.5)/n}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('sort',new T.BufferAttribute(G,2))
  const u={uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,uPlan:airs.uPlan,uCadre12:airs.uCadre12,uAbri12:airs.uAbri12,uGlow:airs.uGlow,uLueur12:airs.uLueur12,echelle:{value:400},force:{value:0},boite:{value:new T.Vector3(24,11,24)},vent:{value:new T.Vector2()},devant:{value:0}}
  const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:u,
   vertexShader:`attribute vec2 sort;uniform sampler2D uAbri12,uLueur12;uniform vec4 uCadre12;uniform vec2 uPlan,vent;uniform vec3 boite;uniform float uTime,uNight,uDusk,uGlow,echelle,force,devant;varying vec4 teinte;
   void main(){float s=sort.x,v=.62+.75*s;vec3 p=position*boite;p.y-=uTime*v;p.xz+=vent*uTime*(.8+.4*s)+vec2(sin(uTime*(.7+s)+position.z*40.),cos(uTime*(.55+.8*s)+position.x*37.))*(.16+.22*s);
    vec3 o=cameraPosition-boite*vec3(.5,.42,.5);p=o+mod(p-o,boite);teinte=vec4(0.);gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;
    if(sort.y>force)return;vec2 q=vec2(p.x*uPlan.x-p.z*uPlan.y,p.x*uPlan.y+p.z*uPlan.x),c=(q-uCadre12.xy)*uCadre12.zw;float or=0.;
    if(uCadre12.z>0.&&c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.){c.y=1.-c.y;if(p.y<textureLod(uAbri12,c,0.).r-.05)return;or=textureLod(uLueur12,c,0.).r;or*=or*(1.-smoothstep(2.5,6.5,p.y))*uGlow;}
    vec4 w=viewMatrix*vec4(p,1.);if(w.z>-.5||-w.z<devant)return;gl_Position=projectionMatrix*w;float d=-w.z,t=(.026+.034*s*s)*echelle/d;gl_PointSize=clamp(t,1.6,devant>0.?7.:20.);
    vec3 j=mix(mix(vec3(.96,.98,1.),vec3(.98,.86,.84),uDusk*.7),vec3(.50,.60,.90),uNight);teinte=vec4(j+vec3(1.,.56,.20)*or*1.3,min(1.,t/1.6)*smoothstep(.5,1.6,d)*(1.-smoothstep(boite.x*.34,boite.x*.5,length(p.xz-cameraPosition.xz)))*mix(.92,.70,uNight));}`,
   fragmentShader:`varying vec4 teinte;void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.12,length(q))*teinte.a;if(a<.01)discard;gl_FragColor=vec4(teinte.rgb,a);
    #include <colorspace_fragment>
   }`}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;m.name='flocons';world.add(m);S.flocons=m
  S.tomber=()=>{const duel=!roam.active,k=A.neige*(duel?.42:1);m.visible=k>.01&&!(roomNow&&!roomNow.dehors);if(!m.visible)return;u.force.value=k;u.echelle.value=R.domElement.height*.5/Math.tan(camera.fov*PI/360);const w=.25+A.vent*1.2;u.vent.value.set(ciel.vent.x*.05*w,ciel.vent.z*.05*w);u.devant.value=duel?1.4+max(...[a,b].filter(p=>p?.root?.visible!==false).map(p=>hypot(p.x-camera.position.x,p.z-camera.position.z))):0}
 }else S.tomber=()=>{}
 // ---- Chaque image -----------------------------------------------------------------------------------
 listeners.push(name=>{
  if(name==='ready')S.poser()
  if(name==='partie'){S.lire();vu=0;S.poser()} // d'une partie à l'autre, sous le voile : le temps change d'un coup
  if(name!=='draw')return
  const n=horloge12(),d=clamp(n-avant,0,.25);avant=n;S.avancer(d);S.tomber()
 })
 // ---- Les réglages ------------------------------------------------------------------------------------
 S.lire=()=>{const c=keep.get('temps','jour'),f=keep.get('fete','date');S.choix=Object.hasOwn(S.temps,c)?c:'jour';S.fete=Object.hasOwn(S.fetes,f)?f:'date'}
 S.lire();S.poser()
 S.choisir=(quoi,k)=>{if(quoi==='temps')S.choix=k;else S.fete=k;keep.set(quoi,k);vu=0;S.presse=45;signal('temps',{choisi:quoi})}
 if(typeof partie==='object'&&partie.communs){partie.communs.add('temps');partie.communs.add('fete')}
 if(typeof accueil==='object'&&accueil.rayons)accueil.rayons.push(o=>{
  const {rayon,bouton,coche,bruit,peindre}=o,carte=(quoi,k,[n,d],on)=>coche(bouton('carte',()=>{S.choisir(quoi,k);bruit('choix');peindre()},make('strong','',n),make('small','',d)),on)
  return o.el2('div','saisons12',rayon('Le temps','qui',...Object.entries(S.temps).map(([k,v])=>carte('temps',k,v,S.choix===k))),rayon('Fête de l’hiver','qui',...Object.entries(S.fetes).map(([k,v])=>carte('fete',k,v,S.fete===k))),...S.enHistoire()?[make('p','note12','Dans l’Histoire, le ciel suit le récit.')]:[])
 })
}
//@@ foulees.js
'use strict'
// Les foulées. La neige garde les pas : bottes, sabots, pattes, boules qui s'écrasent. Une carte de quarante mètres suit le promeneur ;
// un octet par point : 128 est la neige intacte, au-dessus c'est creux, en dessous c'est le bourrelet que le pied a poussé.
// Quand la carte avance, seules les cases neuves sont écrites ; quand il neige, les creux se comblent, case après case.
const foulees12={cote:40,k:32,case:4,octets:null,carte:null,centre:null,passants:[],sales:new Set(),neuves:new Set()}
if(layered){
 const F=foulees12,N=F.cote*F.k,C=F.case*F.k,Q9=32,nc=F.cote/F.case,nq=N/Q9,D=F.octets=new Uint8Array(N*N).fill(128)
 const carte=F.carte=new T.DataTexture(D,N,N,T.RedFormat,T.UnsignedByteType);carte.wrapS=carte.wrapT=T.RepeatWrapping;carte.minFilter=carte.magFilter=T.LinearFilter;carte.unpackAlignment=1;carte.needsUpdate=true
 airs.uTrace12.value=carte
 const grande=new T.DataTexture(new Uint8Array(C*C),C,C,T.RedFormat,T.UnsignedByteType),petite=new T.DataTexture(new Uint8Array(Q9*Q9),Q9,Q9,T.RedFormat,T.UnsignedByteType),coin=new T.Vector2();for(const q of [grande,petite])q.unpackAlignment=1
 const envoie=(x,y,n,q)=>{const d=q.image.data;for(let j=0;j<n;j++)d.set(D.subarray((y+j)*N+x,(y+j)*N+x+n),j*n);R.copyTextureToTexture?.(coin.set(x,y),q,carte)},mod=(i,n)=>((i%n)+n)%n
 // ---- Une empreinte ---------------------------------------------------------------------------------
 // d : distance au bord de la forme (1 au bord). La semelle a une pointe et un talon ; le sabot, un arc ouvert vers l'arrière.
 const formes={
  pied:{L:.150,W:.078,d:(u,v)=>min(hypot((u-.22)/.74,v/(1-.10*u)),hypot((u+.66)/.36,v/.80))},
  sabot:{L:.075,W:.070,d:(u,v)=>{const r=hypot(u,v);return abs(r-.68)/.34+(u<-.55?(-.55-u)*3:0)}},
  patte:{L:.045,W:.040,d:(u,v)=>min(hypot((u+.35)/.55,v/.62),hypot((u-.55)/.32,(v-.5)/.30),hypot((u-.70)/.32,v/.28),hypot((u-.55)/.32,(v+.5)/.30))},
  boule:{L:.17,W:.17,d:(u,v)=>hypot(u,v)*(1+.16*sin(atan2(u,v)*7))}
 }
 F.marque=(x,z,h,forme='pied',force=1,ecran=true)=>{
  const f=formes[forme],k=F.k,R9=max(f.L,f.W)*1.75,s=sin(h),c=cos(h),x0=Math.floor((x-R9)*k),x1=Math.ceil((x+R9)*k),z0=Math.floor((z-R9)*k),z1=Math.ceil((z+R9)*k)
  if(F.centre&&(abs(x-F.centre.x)>F.cote/2-.5||abs(z-F.centre.z)>F.cote/2-.5))return
  for(let j=z0;j<=z1;j++){const J=mod(j,N);for(let i=x0;i<=x1;i++){const dx=(i+.5)/k-x,dz=(j+.5)/k-z,d=f.d((dx*s+dz*c)/f.L,(dx*c-dz*s)/f.W);if(d>1.7)continue
   const o=J*N+mod(i,N),creux=1-ease((d-.70)/.44),bord=ease((d-1)/.22)*(1-ease((d-1.22)/.46));D[o]=creux>.02?max(D[o],128+127*force*creux):D[o]<=130?min(D[o],128-64*force*bord):D[o]}}
  if(ecran)for(let j=Math.floor(z0/Q9);j<=Math.floor(z1/Q9);j++)for(let i=Math.floor(x0/Q9);i<=Math.floor(x1/Q9);i++)F.sales.add(mod(j,nq)*nq+mod(i,nq))
 }
 // ---- Les allées et venues d'avant ton arrivée ---------------------------------------------------------
 // Des chemins d'une porte à l'autre, toujours les mêmes : la place n'est jamais une page blanche.
 let anciens=null;const bande=[] // les cases neuves dont les vieilles traces attendent leur tour
 function preparer(){
  anciens=new Map();const r=dice(2412),buts=[...doors.map(d=>[d.x??d[0],d.z??d[1]]),[0,63],[3.4,69],[-3.4,65.6],[-5,60.4],[1.2,71.6],[-8,72],[6,72.4],[0,52],[0,45],[0,38],[15,67],[-16,67],[-22,67]].filter(p=>Number.isFinite(p[0])&&Number.isFinite(p[1])&&p[1]>31&&p[1]<92&&abs(p[0])<30)
  const pose=(x,z,h,forme,f)=>{const k=Math.floor(x/F.case)+','+Math.floor(z/F.case);let L=anciens.get(k);if(!L)anciens.set(k,L=[]);L.push([x,z,h,forme,f])}
  for(let n=0;n<96;n++){const A9=buts[r()*buts.length|0],B9=buts[r()*buts.length|0],L=hypot(B9[0]-A9[0],B9[1]-A9[1]);if(L<4||L>34)continue
   const w=r(-1.6,1.6),bete=n%11===7,pas=bete?.62:r(.34,.42),h0=atan2(B9[0]-A9[0],B9[1]-A9[1]),f=r(.45,.95),m=Math.floor(L/pas);let x=A9[0],z=A9[1]
   for(let i=0;i<m;i++){const u=i/m,v=u+.02,P=u=>{const X=mix(A9[0],B9[0],u)+cos(h0)*w*sin(PI*u),Z=mix(A9[1],B9[1],u)-sin(h0)*w*sin(PI*u),q=hypot(X,Z-67),e=q<4.3?4.3/max(q,.1):1;return [X*e,67+(Z-67)*e]},[X,Z]=P(u),[X1,Z1]=P(v),h=atan2(X1-X,Z1-Z),c=(i&1?1:-1)*(bete?.10:.085);x=X+cos(h)*c;z=Z-sin(h)*c;pose(x,z,h+(i&1?.12:-.12)+r(-.08,.08),bete?'sabot':'pied',f*r(.75,1))
    if(bete)pose(x-sin(h)*.34,z-cos(h)*.34,h,'sabot',f)}}
  for(let n=0;n<26;n++){let x=r(-13,13),z=r(55,80),h=r(tau);for(let i=0,m=r(9,30);i<m;i++){h+=r(-.22,.22);x+=sin(h)*.13;z+=cos(h)*.13;if(hypot(x,z-67)>4)pose(x+cos(h)*(i&1?.04:-.04),z-sin(h)*(i&1?.04:-.04),h,'patte',.8)}}
 }
 // ---- La fenêtre avance --------------------------------------------------------------------------------
 F.suivre=(x,z)=>{
  const X=Math.round(x/F.case)*F.case,Z=Math.round(z/F.case)*F.case,c=F.centre;if(c&&c.x===X&&c.z===Z)return;if(!anciens)preparer()
  const avant=c;F.centre={x:X,z:Z};airs.uFoulee12.value.set(X,Z,1/F.cote,1);const i0=X/F.case-nc/2,j0=Z/F.case-nc/2
  for(let j=j0;j<j0+nc;j++)for(let i=i0;i<i0+nc;i++){if(avant){const a0=avant.x/F.case-nc/2,b0=avant.z/F.case-nc/2;if(i>=a0&&i<a0+nc&&j>=b0&&j<b0+nc)continue}
   const x0=mod(i,nc)*C,y0=mod(j,nc)*C;for(let y=0;y<C;y++)D.fill(128,(y0+y)*N+x0,(y0+y)*N+x0+C);F.neuves.add(mod(j,nc)*nc+mod(i,nc))}
  for(let j=j0;j<j0+nc;j++)for(let i=i0;i<i0+nc;i++){if(avant){const a0=avant.x/F.case-nc/2,b0=avant.z/F.case-nc/2;if(i>=a0&&i<a0+nc&&j>=b0&&j<b0+nc)continue}for(const L of [anciens.get(i+','+j)||[]])if(L.length){if(avant&&!F.presse)bande.push([i,j,L]);else for(const q of L)F.marque(...q,false)}}
  if(!avant||F.neuves.size>nc*4){carte.needsUpdate=true;F.neuves.clear();F.sales.clear()}
 }
 // ---- Qui marche ? --------------------------------------------------------------------------------------
 // Le chevalier pose le pied quand sa jambe touche terre ; les habitants et les bêtes laissent une trace à chaque longueur de pas.
 const suivi=new WeakMap(),chemine=(o,x,z,pas,ecart,forme,force)=>{let s=suivi.get(o);if(!s){suivi.set(o,s={x,z,g:1});return}const dx=x-s.x,dz=z-s.z,L=hypot(dx,dz);if(L>1.4){s.x=x;s.z=z;return}if(L<pas)return;const h=atan2(dx,dz);s.g=-s.g;s.x=x;s.z=z;F.marque(x+cos(h)*ecart*s.g,z-sin(h)*ecart*s.g,h+.12*s.g,forme,force)}
 let tour=0,reste=0
 F.avancer=d=>{
  const neige=saisons12.air;if(!roam.active||roomNow||neige.sol<.03){if(neige.sol<.03&&F.centre){F.centre=null;D.fill(128);carte.needsUpdate=true;airs.uFoulee12.value.w=0}return}
  F.suivre(here.x,here.z)
  for(const n of folk){if(n.absent||n.x<-60||abs(n.x-here.x)>19||abs(n.z-here.z)>19||n.haut>.1)continue;chemine(n,n.x,n.z,.36,.085,'pied',.85)}
  // Il neige : un creux sur cent se comble à chaque passage, une case à la fois.
  if(neige.neige>.1&&(reste-=d)<0){reste=.22;const i=tour%nc,j=(tour/nc|0)%nc;tour++;const x0=i*C,y0=j*C,k=.90;let vu=false;for(let y=y0;y<y0+C;y++)for(let o=y*N+x0,e=o+C;o<e;o++){const v=D[o];if(v!==128){D[o]=128+((v-128)*k|0);vu=true}}if(vu)F.neuves.add(j*nc+i)}
  // Une bande de quatre mètres porte des centaines de vieilles traces : une case par image, à vingt mètres du promeneur, là où l'œil ne va pas encore.
  for(let k=0;k<1&&bande.length;k++){const [i,j,L]=bande.shift(),c=F.centre,i0=c.x/F.case-nc/2,j0=c.z/F.case-nc/2;if(i<i0||i>=i0+nc||j<j0||j>=j0+nc)continue;for(const q of L)F.marque(...q,false);F.neuves.add(mod(j,nc)*nc+mod(i,nc))}
  // Deux grandes cases et huit petites par image, pas davantage.
  let g=2;for(const c of F.neuves){envoie(c%nc*C,(c/nc|0)*C,C,grande);F.neuves.delete(c);if(!--g)break}
  g=8;for(const c of F.sales){envoie(c%nq*Q9,(c/nq|0)*Q9,Q9,petite);F.sales.delete(c);if(!--g)break}
 }
 // Quatre fers, quatre arcs dans la neige.
 if(typeof hoofBeat==='function'){const h0=hoofBeat;hoofBeat=function(i,s){h0(i,s);const f=a.ride?.horse?.feet?.[i];if(f&&F.centre&&roam.active&&!roomNow&&saisons12.air.sol>.05){const q=toTown(f.x,f.z);F.marque(q.x,q.z,a.h-gateAngle,'sabot',1)}}}
 let avant=0
 listeners.push((name,e)=>{
  if(name==='step'&&roam.active&&!roomNow&&F.centre&&saisons12.air.sol>.05&&e?.p&&e.l){const p=e.p,l=e.l;if(!p.ride&&(p.y||0)<.1&&l.px!=null){const q=toTown(l.px,l.pz);F.marque(q.x,q.z,l.heading-gateAngle,'pied',1)}}
  if(name==='draw'){const n=horloge12(),d=clamp(n-avant,0,.1);avant=n;F.avancer(d)}
 })
}
// ---- La neige sous le pied ---------------------------------------------------------------------------
// Elle crisse : des milliers de cristaux qui cassent, puis le tassement, un grincement court. Sur la glace, la semelle claque clair. Le sabot, lui, s'étouffe.
{
 const {mouler,souffle,masse,al,choisir}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 mouler('neigeT',.30,.040,8,x=>{masse(x,0,al(86,100),56,.022,va(.3));souffle(x,0,{a:al(.018,.040),d:al(.030,.055),lo:al(480,820),hi:al(2500,3900),k:va(2,.35),n:al(3400,6500)});souffle(x,al(.010,.032),{a:al(.028,.055),d:al(.020,.040),lo:al(300,480),hi:al(1150,1950),k:va(1.3,.5),rude:al(56,98)})})
 mouler('neigeP',.32,.034,8,x=>{souffle(x,0,{a:al(.016,.044),d:al(.032,.066),lo:al(700,1150),hi:al(2900,4700),k:va(1.7,.4),n:al(2400,5200)});souffle(x,al(.018,.05),{a:al(.02,.042),d:al(.018,.034),lo:al(420,660),hi:al(1450,2350),k:va(.9,.6),rude:al(68,122)})})
 sols9.neige={f:1.05,h:'neige'};sols9.glace={m:'dalle',f:.7,v:1.2,h:'glace'}
 // Où l'on foule la neige : dehors, à ciel ouvert, dès qu'elle tient. L'arène garde son sable.
 const sol=semelle.sol,sabot=semelle.sabot,tient=()=>saisons12.air.sol>.3&&roam?.active&&!roomNow
 semelle.sol=function(X,Z,salle=null){const r=sol.call(this,X,Z,salle);if(salle||!tient()||r.k==='creux'||r.echo)return r;const p=toTown(X,Z);if(!horsLice9(p))return r;const q=hypot(p.x-square.x,p.z-square.z),F=typeof fete12==='object'?fete12:null;return {...r,k:F?.on&&F.glace&&q>F.glace.r0&&q<F.glace.r1?'glace':'neige',k2:undefined,eau:0}}
 semelle.sabot=function(i,s){const o=sabot.call(this,i,s);if(o.sol==='neige'){const c=o.couches[0];o.mou=true;o.couches=[{...c,k:'sabotM',i:choisir('sabotM')},{k:'neigeP',i:choisir('neigeP'),g:c.g*.8,v:al(.86,1.05),q:.006}]}return o}
 // Ce que le pied soulève est blanc ; et par ce froid, chaque souffle se voit.
 if(typeof fumees==='object'&&fumees.poussiere){const leve=fumees.poussiere;fumees.poussiere=(x,y,z,o={})=>leve(x,y,z,o.teinte||!tient()?o:{...o,teinte:[.80,.86,.97]})
  const haleine=(x,y,z,h,k=1)=>{for(let i=0;i<2;i++)fumees.grain?.(0,x-sin(h)*.40*k,y,z-cos(h)*.40*k,al(.10,.17)*k,al(.13,.22),al(.9,1.5),-sin(h)*al(.18,.42),al(.05,.20),-cos(h)*al(.18,.42),[.88,.93,1],0)};let quand=0,rang=0
  listeners.push(name=>{if(name!=='draw'||t<quand&&t>quand-4||!tient()||R.software)return;quand=t+al(.45,.8);const L=folk.filter(n=>n.id&&!n.absent&&!n.dedans&&n.close<8&&n.x>-60);const k=rang++%(L.length+2);if(k>=L.length){if(k===L.length)haleine(a.x,a.floor+1.42,a.z,a.h);return}const n=L[k],w=toWorld(n.x,n.z);haleine(w.x,ground(n.x,n.z)+(n.haut||0)+1.28*n.size,w.z,n.h+gateAngle,n.size)})}
}
//@@ pluie.js
'use strict'
// Le ciel qui bouge : la pluie et ses éclaboussures, l'arc-en-ciel d'après, les feuilles que le vent emporte, la brume du matin au port,
// les bonnets et les écharpes de l'hiver, les parapluies et les capuches des jours de pluie. Rien n'est ajouté tant que le temps n'en demande pas.
const pluie12={gouttes:null,arc:null,coiffes:null,etoffes:null,tenue:''}
{
 const W=pluie12,A=saisons12.air
 // ---- L'ombre des nuages, le vent -------------------------------------------------------------------------
 airs.uNue12={value:0};airs.uVent12={value:ciel.commun.uVent.value}
 if(layered){
  const nue='if(uNue12>.004){float n12=uNue12*smoothstep(.46,.60,texture2D(VOILE,(vSol.xz-uVent12)*.0125).r);outgoingLight-=reflectedLight.directDiffuse*n12*.86;}\n',G=neige12.glsl
  G.nue=nue;G.outils+=' uniform vec2 uVent12;uniform float uNue12;\n';const p0=parements.assembler;parements.assembler=()=>{const o=p0();return {...o,eclat:nue.replace('VOILE','uVoile12')+o.eclat}}
  soilGLSL.head=soilGLSL.head.replace('uniform vec4 uCadre12,uEtat12;float neigeux=0.;','uniform vec4 uCadre12,uEtat12;uniform vec2 uVent12;uniform float uNue12;float neigeux=0.;');soilGLSL.air=nue.replace('VOILE','uVoile')+soilGLSL.air
  const s0=soilMaterial,mes=()=>Object.assign(soils.uniforms,{uNue12:airs.uNue12,uVent12:airs.uVent12});soilMaterial=function(...q){const m=s0(...q);mes();return m};if(soils.uniforms)mes()
 }
 // ---- Gouttes, éclaboussures, feuilles : un seul maillage de petites cartes ----------------------------------
 // sorte 0 : un trait de pluie ; 1 : la couronne qui saute là où la goutte touche, au sol ou sur un toit ; 2 : une feuille en plein vent.
 if(!R.software){
  const nG=950,nE=420,nF=90,n=nG+nE+nF,r=dice(3131),P=[],K9=[],I=[];for(let i=0;i<n;i++){const s=i<nG?0:i<nG+nE?1:2,q=[r(1),r(1),r(1)],o=s===0?i/nG:s===1?(i-nG)/nE:(i-nG-nE)/nF,g=r(1);for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(...q);K9.push(u,v,s+o*.98,g)}const k=i*4;I.push(k,k+1,k+2,k,k+2,k+3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('carte',new T.Float32BufferAttribute(K9,4));g.setIndex(I)
  const u={uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,uGlow:airs.uGlow,uPlan:airs.uPlan,uCadre12:airs.uCadre12,uAbri12:airs.uAbri12,uLueur12:airs.uLueur12,force:{value:new T.Vector3()},boite:{value:new T.Vector3(20,9,20)},vent:{value:new T.Vector2()},devant:{value:0},roux:{value:1}}
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:u,
   vertexShader:`attribute vec4 carte;uniform sampler2D uAbri12,uLueur12;uniform vec4 uCadre12;uniform vec2 uPlan,vent;uniform vec3 force,boite;uniform float uTime,uNight,uDusk,uGlow,devant,roux;varying vec4 c;varying vec3 q;
   float abri(vec2 X,out float or){vec2 p=vec2(X.x*uPlan.x-X.y*uPlan.y,X.x*uPlan.y+X.y*uPlan.x),k=(p-uCadre12.xy)*uCadre12.zw;or=0.;if(uCadre12.z<=0.||k.x<0.||k.x>1.||k.y<0.||k.y>1.)return 0.;k.y=1.-k.y;or=textureLod(uLueur12,k,0.).r;or*=or*uGlow;float h=textureLod(uAbri12,k,0.).r;return h<-3.?(p.x>17.?-1.6*smoothstep(18.,29.2,p.x):0.):h;}
   void main(){float s=floor(carte.z),o=fract(carte.z)/.98,g=carte.w;gl_Position=vec4(2.,2.,2.,1.);c=vec4(0.);q=vec3(carte.xy,s);float or;vec3 coin=cameraPosition-boite*vec3(.5,.40,.5);
    if(s<.5){if(o>=force.x)return;vec3 v=vec3(vent.x,-8.6-2.*g,vent.y),p=position*boite+v*uTime;p=coin+mod(p-coin,boite);if(p.y<abri(p.xz,or))return;vec4 w=viewMatrix*vec4(p,1.),w2=viewMatrix*vec4(p-v*(.030+.012*g),1.);if(w.z>-.6||-w.z<devant)return;vec2 d=normalize(w2.xy-w.xy+1e-5),e=vec2(-d.y,d.x)*max(.0042,-w.z*.00055);vec4 f=mix(w,w2,carte.y*.5+.5);f.xy+=e*carte.x;gl_Position=projectionMatrix*f;
     vec3 j=mix(mix(vec3(.84,.90,.96),vec3(.86,.78,.82),uDusk*.6),vec3(.42,.52,.80),uNight);c=vec4(j+vec3(1.,.6,.25)*or*1.2,(.34+.22*g)*smoothstep(.6,2.2,-w.z)*(1.-smoothstep(boite.x*.32,boite.x*.5,length(p.xz-cameraPosition.xz))));}
    else if(s<1.5){if(o>=force.x)return;float T=.34+.16*g,k=floor(uTime/T+g*17.),a=fract(uTime/T+g*17.);vec2 X=fract(position.xz+vec2(k*.381,k*.617)+g*3.)*boite.xz;X=coin.xz+mod(X-coin.xz,boite.xz);float h=abri(X,or);vec3 p=vec3(X.x,h+.012+.05*a,X.y);vec4 w=viewMatrix*vec4(p,1.);if(w.z>-.8||-w.z<devant||p.y>cameraPosition.y+3.)return;float t=(.020+.050*a)*(.7+.6*g);w.xy+=carte.xy*vec2(t,t*.62);gl_Position=projectionMatrix*w;q.z=1.+a*.9;
     c=vec4(mix(vec3(.88,.93,.98),vec3(.46,.56,.84),uNight)+vec3(1.,.6,.25)*or,(1.-a)*.62*(1.-smoothstep(9.,16.,-w.z)));}
    else{if(o>=force.y)return;float v=1.6+1.8*g;vec3 p=position*boite*vec3(1.5,.62,1.5)+vec3(vent.x*v*uTime+sin(uTime*(1.1+g)+g*40.)*.7,sin(uTime*(1.7+g*1.3)+g*60.)*.55-uTime*.35,vent.y*v*uTime+cos(uTime*(1.3+g)+g*23.)*.7),L=boite*vec3(1.5,.62,1.5);vec3 b=cameraPosition-L*vec3(.5,.45,.5);p=b+mod(p-b,L);float h=abri(p.xz,or);if(p.y<h+.02){if(h>1.)return;p.y=h+.03+.05*g;}
     vec4 w=viewMatrix*vec4(p,1.);if(w.z>-.9||-w.z<devant)return;float a=uTime*(3.+4.*g)+g*50.,k=cos(a*1.3+g*9.);vec2 e=mat2(cos(a),sin(a),-sin(a),cos(a))*(carte.xy*vec2(.052,.034*max(.22,abs(k))));w.xy+=e*(.8+.6*g);gl_Position=projectionMatrix*w;vec3 t=g<.3?vec3(.78,.34,.10):g<.6?vec3(.88,.62,.16):g<.82?vec3(.55,.24,.10):vec3(.42,.52,.18);t=mix(vec3(.36,.52,.16),t,roux);c=vec4(t*(.62+.5*abs(k))*mix(1.,.34,uNight)*mix(vec3(1.),vec3(1.1,.86,.80),uDusk),smoothstep(.9,2.4,-w.z));}}`,
   fragmentShader:`varying vec4 c;varying vec3 q;void main(){float a;if(q.z<.5)a=(1.-q.x*q.x)*smoothstep(-1.,-.2,q.y)*smoothstep(1.,.5,q.y);else if(q.z<1.95){float d=length(q.xy),k=q.z-1.;a=smoothstep(.30,.10,abs(d-.62))*step(-.35,q.y)+.5*smoothstep(.35,.0,d)*(1.-k);}else{float d=abs(q.y)+q.x*q.x*.95;a=smoothstep(1.,.86,d);}a*=c.a;if(a<.012)discard;gl_FragColor=vec4(c.rgb,a);
    #include <colorspace_fragment>
   }`}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;m.name='averse';world.add(m);W.gouttes=m
  W.tomber=()=>{const duel=!roam.active,dehors=!roomNow||roomNow.dehors,k=A.pluie*(duel?.5:1),mois=saisons12.maintenant().getMonth(),f=(duel?.25:1)*clamp((A.vent-.55)*2.4)*(1-A.sol);m.visible=dehors&&(k>.01||f>.02);if(!m.visible)return;u.force.value.set(k,f,0);u.roux.value=mois>7&&mois<11?1:.28;const w=.3+A.vent;u.vent.value.set(ciel.vent.x*.16*w,ciel.vent.z*.16*w);u.devant.value=duel?1.4+max(...[a,b].filter(p=>p?.root?.visible!==false).map(p=>hypot(p.x-camera.position.x,p.z-camera.position.z))):0}
  // ---- L'arc-en-ciel ------------------------------------------------------------------------------------------
  // Un grand demi-cercle au loin, du côté opposé au soleil, qui naît quand la pluie s'éloigne et s'efface en quelques minutes.
  const ga=new T.RingGeometry(.86,1,72,1,-.05,PI+.1),arc=new T.Mesh(ga,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{force:{value:0}},vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 q;uniform float force;void main(){float r=(length(q)-.86)/.14,x=1.-r;vec3 c=clamp(abs(fract(vec3(0.,.667,.333)+x*.80)*6.-3.)-1.,0.,1.);c=mix(c,vec3(1.),.24);float a=smoothstep(0.,.22,r)*smoothstep(1.,.80,r)*force*(.55+.45*smoothstep(0.,.5,q.y));gl_FragColor=vec4(c*a*.62,a);}'}))
  arc.name='arc12';arc.visible=false;arc.renderOrder=-7;arc.frustumCulled=false;world.add(arc);W.arc=arc
  W.courber=()=>{const f=A.arc*(1-(lens.night||0))*(1-.5*A.brume);arc.visible=f>.01&&!roomNow;if(!arc.visible)return;arc.material.uniforms.force.value=f;const s=ciel.commun.uSoleil.value,h=atan2(-s.x,-s.z),D=250;arc.position.set(camera.position.x+sin(h)*D,-46,camera.position.z+cos(h)*D);arc.rotation.y=h+PI;arc.scale.setScalar(150)}
 }else{W.tomber=()=>{};W.courber=()=>{}}
 // ---- Ce que portent les habitants ------------------------------------------------------------------------------
 // Deux maillages pour toute la ville : ce qui couvre la tête (bonnet l'hiver, capuche sous l'averse), ce qui se porte autour (écharpe, ou parapluie tenu à la main).
 const teintes=[0xc22a2f,0x2f6fb4,0x2f8f6a,0xe0a03a,0x7a3f8c,0xd0563c,0x3f7f8c,0xb5486a],place=new T.Matrix4(),local=new T.Matrix4(),couleur=new T.Color()
 const formes={
  bonnet:M=>{const c=0xffffff,b=0xf2e6d2,y=1.34;M.lathe(0,y+.045,.012,[[.262,0],[.296,.012],[.300,.062],[.286,.082],[.272,.100],[.262,.155],[.205,.232],[.110,.285],[.030,.302],[0,.303]],c,9,15,{sz:.98});M.lathe(0,y+.045,.012,[[.290,.006],[.306,.018],[.309,.062],[.290,.084]],b,9,15,{sz:.98});M.ball(0,y+.385,.012,.066,.060,.066,b,9,8,{bump:.22})},
  capuche:M=>{const y=1.34;M.lathe(0,y-.17,.02,[[.215,-.10],[.265,-.02],[.318,.10],[.325,.21],[.290,.33],[.190,.43],[.075,.485],[.02,.50]],0xffffff,9,16,{arc:PI*1.42,from:PI*.29,sz:1.05});M.lathe(0,y-.17,.02,[[.205,-.10],[.255,-.02],[.308,.10],[.315,.21],[.280,.33],[.180,.42]].reverse(),0x8a8078,9,16,{arc:PI*1.42,from:PI*.29,sz:1.05})},
  echarpe:M=>{M.lathe(0,1.0,0,[[.115,-.02],[.182,-.010],[.200,.028],[.186,.074],[.120,.092]],0xffffff,9,15,{sz:.94});for(const [k,x] of [[0,.055],[1,.105]]){M.strand([[x-.02,1.02,-.175],[x,.90,-.225],[x+.012,.76,-.243],[x+.006,.66,-.240]],()=>.040,k?0xf2e6d2:0xffffff,9,5,{flat:.32});for(let i=0;i<3;i++)M.box(x-.018+i*.018,.622,-.240,.009,.040,.010,0xf2e6d2,9)}},
  parapluie:M=>{ // toile cirée à huit pans, manche de frêne, pommeau de laiton : tenu à main droite
   const n=8,R9=.66;M.at(.30,.50,-.10,0,()=>{M.cyl(0,.62,0,.013,.013,1.52,0x8a5a34,3,6);M.ball(0,-.15,0,.026,.026,.026,0xb9803a,0,7);M.cyl(0,1.43,0,.006,.012,.10,0xb9803a,0,5);const P=[[.02,1.385],[R9*.40,1.335],[R9*.76,1.205],[R9,1.030]];for(const f of [1,-1])for(let i=0;i<n;i++){const a9=i*tau/n,b9=(i+1)*tau/n;M.color(f>0?(i%2?0xffffff:0xe6dcc8):0x9a8f84);const o=M.n;P.forEach(([r,y],j)=>{for(const u of [0,.5,1]){const h=mix(a9,b9,u),k=u===.5?.955:1,yy=y-(u===.5?.012*j:0);M.vert(sin(h)*r*k,yy-(f<0?.006:0),-cos(h)*r*k,f*sin(h)*.5,f,-f*cos(h)*.5,h*r,r,9,0,0,1)}});for(let j=0;j<3;j++)for(let u=0;u<2;u++){const q=o+j*3+u,p=q+3;f>0?(M.tri(q,p,q+1),M.tri(q+1,p,p+1)):(M.tri(q,q+1,p),M.tri(q+1,p+1,p))}}for(let i=0;i<n;i++){const h=i*tau/n;M.ball(sin(h)*R9,1.026,-cos(h)*R9,.012,.012,.012,0xb9803a,0,4)}})}}
 const maille={},prendre=k=>maille[k]??=(()=>{const M=new Mason();formes[k](M);return M.geometry()})()
 let tissu=null // leur propre matière : ces séries ont des couleurs, les autres (voiliers, tonneaux) n'en ont pas, et la matière commune changeait de programme de l'une à l'autre (programmes.js)
 const instances=k=>{const m=new T.InstancedMesh(prendre(k),tissu??=cityMaterial(),24);m.frustumCulled=false;m.castShadow=false;m.receiveShadow=true;m.count=0;m.setColorAt(0,couleur.setHex(0xffffff));town.add(m);m.userData.q='peuple';m.userData.sansAbri=true;return m}
 const os=(n,k,s)=>{const o=n.os,i=k*12;local.set(o[i],o[i+1],o[i+2],o[i+3],o[i+4],o[i+5],o[i+6],o[i+7],o[i+8],o[i+9],o[i+10],o[i+11],0,0,0,1);place.multiplyMatrices(n.g.matrix,local);if(s!==1){local.makeScale(s,s,s);place.multiply(local)}return place}
 W.habiller=()=>{
  if(R.software||!builtTown||!roam.active||roomNow){if(W.coiffes)W.coiffes.count=W.etoffes.count=0;return}
  const hiver=saisons12.enFete()||A.sol>.5,mouille=A.pluie>.25,tenue=mouille?'averse':hiver?'hiver':'';if(tenue!==W.tenue){W.tenue=tenue;if(tenue){W.coiffes??=instances('bonnet');W.etoffes??=instances('echarpe');W.coiffes.geometry=prendre(mouille?'capuche':'bonnet');W.etoffes.geometry=prendre(mouille?'parapluie':'echarpe')}for(const n of folk)delete n.pluie12}
  if(!tenue){if(W.coiffes)W.coiffes.count=W.etoffes.count=0;return}
  let i=0,j=0,ci=mouille?1:0,cj=ci;const C9=W.coiffes.instanceColor,E9=W.etoffes.instanceColor;for(const n of folk){if(n.absent||!n.g?.visible||n.x<-60||n.close>30||!n.os)continue;const k=Math.floor((n.graine??n.name.length)*3.7)%teintes.length;n.g.updateMatrix()
   if(mouille){const tient=[].concat(n.spec?.held||[]).length>0,assis=n.assis||n.fixe&&n.haut,para=n.size>=1&&!tient&&!assis&&k%4!==0;n.pluie12=para&&libre12js(n);if(n.pluie12){W.etoffes.setMatrixAt(j,os(n,OS.objetD,1));cj=(cj*9+k+1)%1e9;W.etoffes.setColorAt(j++,couleur.setHex(teintes[k]))}else if(tete12(n)&&libre12js(n)){W.coiffes.setMatrixAt(i,os(n,OS.tete,1));ci=(ci*9+k+1)%1e9;W.coiffes.setColorAt(i++,couleur.setHex(mixColor(teintes[k],0x4a3a33,.45)))}}
   else{if(tete12(n)){W.coiffes.setMatrixAt(i,os(n,OS.tete,1));ci=(ci*9+k+1)%1e9;W.coiffes.setColorAt(i++,couleur.setHex(teintes[k]))}if(!n.spec?.scarf){W.etoffes.setMatrixAt(j,os(n,OS.buste,1));cj=(cj*9+k+1)%1e9;W.etoffes.setColorAt(j++,couleur.setHex(teintes[(k+3)%teintes.length]))}}
   if(i>23||j>23)break}
  // Les mêmes gens dans le même ordre ont les mêmes couleurs : elles sont déjà sur la carte.
  for(const [m,q,c,C] of [[W.coiffes,i,ci,C9],[W.etoffes,j,cj,E9]]){m.count=q;m.visible=q>0;if(q){m.instanceMatrix.needsUpdate=true;if(C&&m.suite14!==c){m.suite14=c;C.needsUpdate=true}}}
 }
 // Ni chapeau, ni coiffe, ni grande chevelure : on mesure la tête une fois, et le bonnet ne se pose que là où il tient.
 const tete12=n=>n.nue12??=(()=>{const M=n.peau;if(!M?.P||!M.W)return !n.spec?.hat;for(let i=0;i<M.n;i++){if(M.W[i*4]<.9||M.J[i*4]!==OS.tete)continue;const x=M.P[i*3],y=M.P[i*3+1],z=M.P[i*3+2];if(y>1.715||y>1.42&&hypot(x,z)>.335)return false}return true})()
 // Sous un auvent, on ferme son parapluie : la même carte que les matières, relue ici au plus simple.
 const libre12js=n=>clearView(n.x,n.z,3.4)
 // La main qui tient le manche se lève.
 if(typeof poser==='function'){const p0=poser;poser=function(n,d,v){const P9=n.port;if(n.pluie12)n.port={...P9,mdx:(P9?.mdx||0)-.06,mdy:(P9?.mdy||0)+.40,mdz:(P9?.mdz||0)-.18,cdx:.4};p0(n,d,v);n.port=P9}}
 // ---- La brume et l'air ---------------------------------------------------------------------------------------------
 // Le lointain a son propre air (ciel.js) : la brume y dort en bas, au pied des collines, et les sommets en sortent. Rien n'est encore compilé quand on lit ceci.
 ciel.commun.uEpais12={value:0};ciel.glsl=ciel.glsl.replace('uniform vec3 uSoleil,uBrume,uFond;','uniform vec3 uSoleil,uBrume,uFond;uniform float uEpais12;').replace('exp(-L*force*(.55+.75*bas))','exp(-L*(force*(.55+.75*bas)+uEpais12*exp(-max(0.,lieu.y)*.055)))')
 W.air=()=>{
  airs.uNue12.value=clamp((A.voile-.12)/.2)*(1-ease((A.voile-.55)/.3))*(1-(lens.night||0))*(1-A.brume);airs.uBrise.value=.55+A.vent*1.15
  ciel.commun.uEpais12.value=A.brume*.021+A.neige*.0035+A.pluie*.002
  if(!world.fog)return;const B=A.brume;if(roam.active&&!roomNow){if(!outside)return;const port=glide(12,30,here.x);world.fog.near=mix(30,mix(9,1,port),B)-6*A.neige;world.fog.far=mix(104,mix(58,30,port),B)*(1-.22*A.neige-.16*A.pluie)}
  else if(!roam.active&&(B>.02||A.neige>.02||A.pluie>.02)){world.fog.near=30-14*B-5*A.neige;world.fog.far=190-75*B-40*A.neige-28*A.pluie}
 }
 // ---- Le bruit du temps ----------------------------------------------------------------------------------------------
 // Un souffle continu, taillé en averse ou en rafales : une seule boucle de bruit, deux filtres.
 let son=null
 W.bruire=()=>{
  if(typeof audioOn!=='function'||!audioOn()||!sound?.createBufferSource){return}
  const dehors=roam.active?(roomNow&&!roomNow.dehors?.22:1):.5,pl=A.pluie*dehors*.060,ve=clamp((A.vent-.4)/.6)*dehors*.050;if(!son&&pl+ve<.002)return
  if(!son){const F=sound.sampleRate,b=sound.createBuffer(1,F*3,F),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){const v=Math.random()*2-1;l=.72*l+.28*v;d[i]=v*.55+l*.9}for(let i=0;i<2000;i++){const k=i/2000;d[i]=d[i]*k+d[d.length-2000+i]*(1-k)}const s=sound.createBufferSource();s.buffer=b;s.loop=true;s.loopEnd=3-2000/F
   const voie=(type,f,q)=>{const x=sound.createBiquadFilter(),g=sound.createGain();x.type=type;x.frequency.value=f;x.Q.value=q;g.gain.value=0;s.connect(x);x.connect(g);g.connect(master);return {x,g}};son={s,pluie:voie('bandpass',2600,.45),vent:voie('bandpass',420,1.1)};s.start()}
  const n=sound.currentTime,raf=.62+.38*sin(t*.41)*sin(t*.173+1);son.pluie.g.gain.setTargetAtTime(pl,n,.5);son.vent.g.gain.setTargetAtTime(ve*raf,n,.4);son.vent.x.frequency.setTargetAtTime(330+260*raf,n,.5)
 }
 listeners.push(name=>{if(name==='draw'){W.air();W.tomber();W.courber();W.bruire()}else if(name==='view')W.habiller()})
}
//@@ fete.js
'use strict'
// La fête de l'hiver. De la mi-décembre à la mi-janvier, ou quand on veut par les Réglages : lampions d'une maison à l'autre, grand sapin,
// couronnes aux portes, trois étals, bonshommes de neige, fontaine gelée. Tout est bâti d'un coup, en peu de morceaux, dans les matières du jeu ;
// hors de la fête, rien n'est dessiné. Aucune lumière n'est ajoutée au monde : les lampions versent leur or dans la carte des lueurs (neige.js).
const fete12={morceaux:[],posee:false,feux:[],halos:[],sapin:{x:9.95,z:71.6,h:8.6},glace:{r0:4.05,r1:8.35},etals:[],bonshommes:[],solides:[],portes:[]}
// ---- Les pièces --------------------------------------------------------------------------------------
Object.assign(craft,{
 // Un lampion de papier plissé : le cœur brille, les bouts s'assombrissent, un gland pend dessous. c : sa couleur ; forme : tonneau, long ou ventru.
 lampion12(M,x,y,z,s,c,forme=0){M.at(x,y,z,x*7+z*3,()=>{
  const n=6,P=forme===1?[[.045,-.165],[.098,-.10],[.086,-.04],[.104,.03],[.090,.09],[.050,.150]]:forme===2?[[.045,-.12],[.132,-.04],[.146,.015],[.106,.07],[.050,.125]]:[[.045,-.125],[.112,-.085],[.146,-.01],[.114,.07],[.050,.125]],K=P.length;M.color(c);const a=M.n
  P.forEach(([r,h],j)=>{const u=j/(K-1),v=sin(PI*u),q=.52+.62*v+(j%2?.10:-.06);for(let i=0;i<=n;i++){const t9=tau*i/n,o=sin(t9),k=-cos(t9);M.vert(o*r,h,k*r,o,.2-u*.4,k,i*.1,h,0,0,-(1.02+.55*v+(j%2?.12:0)),q)}})
  for(let j=0;j<K-1;j++)for(let i=0;i<n;i++){const q=a+j*(n+1)+i,b=q+n+1;M.tri(q,b,q+1);M.tri(q+1,b,b+1)}
  const h1=P[K-1][1],h0=P[0][1];M.lathe(0,h1,0,[[.058,-.010],[.012,.022]],0x7a5228,0,6);M.lathe(0,h0-.125,0,[[.024,0],[.012,.125]],0xf0c04a,9,3)},{s})},
 // Une guirlande de lampions entre deux points, qui pend. Chaque lampion donne sa part de lumière à la rue.
 guirlande12(M,a,b,{creux=.9,n=9,s=1,tons=[0xe8483f,0xf6b944,0x2f9a6a,0xf08a3c,0x3f7fc4,0xd8569a],decale=0}={}){
  const P=u=>[mix(a[0],b[0],u),mix(a[1],b[1],u)-creux*4*u*(1-u),mix(a[2],b[2],u)],K=max(8,n*2);M.strand(Array.from({length:K+1},(_,i)=>P(i/K)),()=>.011,0x3a2a22,0,4)
  for(let i=0;i<n;i++){const [x,y,z]=P((i+.5)/n);craft.lampion12(M,x,y-.24*s,z,s,tons[(i+decale)%tons.length],(i+decale)%3);const p=M.point(x,y-.24*s,z);fete12.feux.push([p.x,p.y,p.z,.34*s]);fete12.halos.push([p.x,p.y,p.z,.95*s,tons[(i+decale)%tons.length]])}},
 // Un rameau de houx : feuilles à piquants, luisantes, et trois baies.
 houx12(M,x,y,z,s,rz=0,n=3,baies=3){M.at(x,y,z,0,()=>{for(let i=0;i<n;i++){const h=(i-(n-1)/2)*.95,L=.17,c=i%2?0x2f6b3a:0x245a34;M.at(0,0,0,0,()=>{const B=baies<3?[[0,0],[.044,.04],[.026,.07],[.050,.10],[0,L]]:[[0,0],[.042,.03],[.026,.055],[.052,.085],[.028,.108],[.034,.14],[0,L]];M.sheet([...B.map(([u,v])=>[u,v,-.012-.10*u]),...B.slice(1,-1).reverse().map(([u,v])=>[-u,v,-.012-.10*u])].reverse(),c,0,{single:true})},{rz:-h})}for(const [u,v] of [[-.022,.012],[.022,.008],[0,-.024]].slice(0,baies))M.ball(u,v,-.03,.021,.021,.021,0xd42a2a,0,baies<3?4:6)},{s,rz})},
 // Une couronne : un tore de branches bosselé, des feuilles de houx, des baies et un nœud rouge.
 couronne12(M,x,y,z,s=1){M.at(x,y,z,0,()=>{
  const n=12,R=.205,P=[];for(let i=0;i<=n;i++){const a9=tau*i/n;P.push([sin(a9)*R,cos(a9)*R,-.035-.012*(i%2)])}M.strand(P,u=>.066+.018*sin(u*n*PI*2.7)+.010*sin(u*n*PI*5.1),0x2f6a3c,6,5,{shade:.35})
  for(let i=0;i<5;i++){const a9=i*tau/5+.35,X=sin(a9)*R,Y=cos(a9)*R;for(const f of [-1,1]){const h=a9+f*1.05,o=(u,v)=>[X+u*cos(h)+v*sin(h),Y-u*sin(h)+v*cos(h),-.092-.35*abs(u)];M.sheet([o(0,-.01),o(-.036,.035),o(-.030,.080),o(0,.125),o(.030,.080),o(.036,.035)],f>0?0x3f7d48:0x2a6038,0,{single:true})}for(const [u,v] of [[-.018,.010],[.020,-.006]])M.lathe(X+u,Y+v,-.112,[[0,-.020],[.021,0],[0,.020]],0xd42a2a,0,5)}
  for(const f of [-1,1]){const tour9=L=>f>0?L:L.reverse();M.sheet(tour9([[0,-R+.012,-.115],[f*.075,-R+.062,-.118],[f*.125,-R+.012,-.104],[f*.070,-R-.036,-.112]]),0xc22a2f,9,{single:true});M.sheet(tour9([[0,-R,-.112],[f*.085,-R-.19,-.075],[f*.052,-R-.21,-.080],[f*.030,-R-.10,-.098]]),0xa82026,9,{single:true})}M.ball(0,-R,-.116,.03,.026,.020,0xd8383a,9,5)},{s})},
 // Bonhomme de neige : trois boules pas tout à fait rondes, un nez, des bras de branche ; coiffe au choix.
 bonhomme12(M,x,z,ry,s,{coiffe='heaume',c=0xc22a2f,c2=0xf6ead0}={}){M.at(x,ground(x,z),z,ry,()=>{const B=0xe9eef6;
  M.ball(0,.33,0,.46,.40,.45,B,0,13,{bump:.022});M.ball(0,.90,0,.335,.31,.33,B,0,11,{bump:.02});M.ball(0,1.38,0,.255,.25,.25,B,0,11,{bump:.016});M.lathe(0,-.03,0,[[.64,0],[.60,.06],[.50,.11],[.40,.15]],B,0,12)
  for(const f of [-1,1])M.ball(f*.085,1.435,-.225,.028,.034,.022,0x1f1a1e,0,5);for(let i=0;i<5;i++){const a=(i-2)*.34;M.ball(sin(a)*.115,1.315-.028*cos(a)+.02*a*a,-.238+.012*a*a,.0145,.0145,.012,0x1f1a1e,0,4)}
  M.lathe(0,1.385,-.235,[[.036,0],[.034,.05],[.020,.16],[0,.26]],0xe8842c,0,6,{rx:-PI/2-.06});for(const [y,q] of [[1.03,.326],[.90,.336],[.77,.325]])M.ball(0,y,-q,.024,.024,.018,0x2a2226,0,5)
  for(const f of [-1,1]){M.strand([[f*.29,.98,0],[f*.52,1.10,-.05],[f*.70,1.30,-.08]],u=>.021-.009*u,0x5a3f2c,3,5);for(const [u,v] of [[.62,1.36],[.78,1.32]])M.strand([[f*.62,1.21,-.07],[f*u,v,-.10-(u-.6)*.2]],()=>.009,0x5a3f2c,3,4)}
  // L'écharpe fait le tour du cou, un pan devant.
  M.lathe(0,1.135,0,[[.205,-.02],[.262,-.005],[.275,.035],[.262,.075],[.20,.09]],c,9,13);for(const [k,X] of [[0,.10],[1,.155]])M.strand([[X-.03,1.14,-.255],[X,1.0,-.31],[X+.03,.84,-.335],[X+.02,.72,-.33]],()=>.052,k?mixColor(c,c2,.75):c,9,6,{flat:.3})
  if(coiffe==='heaume'){const f=0x9fb2cc;M.lathe(0,1.47,0,[[.272,0],[.285,.02],[.272,.05],[.255,.13],[.19,.235],[.08,.29],[0,.30]],f,0,13);M.lathe(0,1.49,0,[[.282,-.012],[.296,.004],[.282,.02]],0xf5ab39,0,13);M.box(0,1.45,-.283,.035,.17,.02,f);for(let i=0;i<7;i++){const a=-.9+i*.3;M.strand([[0,1.77+.03*cos(a),.02+a*.10],[0,1.93+.05*cos(a),.07+a*.17]],u=>.03*(1-.5*u),i%2?c:c2,9,4,{flat:.5})}}
  else if(coiffe==='seau')M.at(0,1.585,0,.2,()=>{M.lathe(0,0,0,[[.215,0],[.17,.27],[0,.275]],0xb06a3a,3,14);for(const y of [.04,.22])M.lathe(0,y,0,[[.21-.165*y/.27*.27,-.012],[.219-.165*y/.27*.27,0],[.21-.165*y/.27*.27,.012]],iron,0,14)},{rz:.16})
  else{M.lathe(0,1.50,0,[[.258,0],[.283,.02],[.283,.075],[.255,.09],[.235,.17],[.15,.27],[.06,.315],[0,.32]],c,9,12);M.lathe(0,1.50,0,[[.27,-.004],[.292,.02],[.292,.07],[.268,.092]],c2,9,12);M.ball(0,1.85,0,.062,.058,.062,c2,9,7,{bump:.2})}
 },{s});fete12.bonshommes.push({x,z,h:ry,s});fete12.solides.push({x,z,r:.42*s,tall:false})}
})
// ---- Le grand sapin ----------------------------------------------------------------------------------
// Treize étages de branches couchées, des boules soufflées, une spirale de petites flammes et une étoile qui veille.
Object.assign(craft,{
 grandSapin12(M,x,z,h,{l=2.32,graine=24}={}){M.at(x,ground(x,z),z,.6,()=>{
  const g=dice(graine),bois=0x7a5a42,n=13,vert=0x35704a,sombre=0x18331f,haut=0x6fa35c,R=t=>l*((1-t)**.90*.95+.05),Y=t=>h*mix(.125,.90,t**.96)
  M.lathe(0,0,0,[[.36,-.05],[.25,.10],[.21,.34],[.19,.95],[.12,h*.55],[.05,h*.93]],bois,grain.ecaille,11,{fade:.7})
  // Le pied : une cuve de bois cerclée, bourrée de paille et de neige.
  M.lathe(0,0,0,[[.60,0],[.68,.30],[.70,.52],[.64,.53]],0x8a5632,3,16);for(const y of [.10,.42])M.lathe(0,y,0,[[.615+.12*y,-.03],[.640+.12*y,0],[.625+.12*y,.03]],iron,0,16);M.disc(0,.50,0,.65,0xe9eef6,0,14)
  for(let i=0;i<n;i++){
   const t9=i/(n-1),y=Y(t9),r=R(t9),dh=h*mix(.105,.075,t9),m=Math.round(mix(15,5,t9)),a0=g(tau)
   M.lathe(0,y,0,[[r*.74,-dh*.42],[r*.34,dh*.20],[0,dh*.70]],sombre,grain.feuille,10,{sway:.006,fade:.7})
   if(layered)for(let j=0;j<m;j++){const a9=a0+(j+g(-.16,.16))*tau/m,s=sin(a9),k=cos(a9),q=r*g(.94,1.12),w=(r*tau/m*.86+.13)*g(.95,1.12),y1=y+dh*.52,y2=y-dh*g(.40,.72),v=g(.86,1.12),c=futaie.teint(futaie.teint(vert,sombre,.18),haut,clamp(.18+.30*t9+g(-.16,.22)));futaie.carte(M,[[-k*w,y1,s*w],[k*w,y1,-s*w],[s*q+k*w,y2,k*q-s*w],[s*q-k*w,y2,k*q+s*w]],futaie.unit(s*.62,.80,k*.62),2,c,{k:[.50*v,.50*v,1.10*v,1.10*v],sway:.010})}}
  if(layered)for(let j=0;j<4;j++){const a9=j*tau/8,s=sin(a9)*l*.12,k=cos(a9)*l*.12;futaie.carte(M,[[-s,h*.90,-k],[s,h*.90,k],[s,h*1.0,k],[-s,h*1.0,-k]],[0,1,0],2,haut,{k:1.05,sway:.008})}
  // Un point de la robe de l'arbre : u de bas en haut, a autour.
  const peau=(u,a9,e=0)=>{const r=R(u)*1.03+e;return [sin(a9)*r,Y(u)-h*.030,cos(a9)*r]}
  const L=[];for(let i=0;i<=74;i++){const u=.015+.93*i/74,a9=i/74*tau*6.2,[X,V9,Z]=peau(u,a9,.03);L.push([X,V9-.05*abs(sin(i*.65)),Z])}M.strand(L,()=>.021,0xe9b23a,0,3)
  for(let i=0;i<116;i++){const u=.01+.95*(i/116)**.94,a9=i/116*tau*6.2+g(-.14,.14)+.32,[X,V9,Z]=peau(u,a9,g(.0,.10)),q=.030+g(.012);M.lathe(X,V9,Z,[[0,-q*1.3],[q,0],[0,q*1.3]],[0xffe2a0,0xffd27a,0xffc46a,0xff9a5a,0xffe9c0][i%5],0,4,{glow:-1.75});if(i%2){const p=M.point(X,V9,Z);fete12.halos.push([p.x,p.y,p.z,.34,0xffc36a])}}
  const tons=[0xc5262c,0xe8b23a,0x2f6fb4,0xc5262c,0x7a2f8c,0xe8b23a,0x2f8f6a];for(let i=0;i<52;i++){const u=.02+.86*((i+.5)/52)**.92,a9=i*2.39996,[X,V9,Z]=peau(u,a9,.02),q=mix(.150,.075,u)*g(.85,1.12);M.ball(X,V9-q*.9,Z,q,q,q,tons[i%7],0,6);M.lathe(X,V9+q*.12,Z,[[.020,-.022],[.016,.024]],brass,0,4)}
  // L'étoile : cinq branches taillées à facettes, sur sa tige.
  M.cyl(0,h*.985,0,.028,.03,.42,brass,0,6);M.at(0,h+.30,0,.5,()=>{const P=[...Array(10)].map((_,i)=>{const a9=i*PI/5,r=i%2?.155:.37;return [sin(a9)*r,cos(a9)*r,0]});for(const f of [-1,1])for(let i=0;i<10;i++){const p=P[i],q=P[(i+1)%10],T9=[[0,0,f*.085],p,q];M.sheet(f<0?T9:T9.reverse(),i%2?0xffd978:0xffc04a,0,{single:true,glow:-1.6})}})
  for(let i=0;i<7;i++){const u=.06+i*.14,q=peau(u,i*2.6);const p=M.point(...q);fete12.feux.push([p.x,p.y,p.z,.55*(1-u*.5)])}const p=M.point(0,h+.3,0);fete12.feux.push([p.x,4,p.z,.8]);fete12.halos.push([p.x,p.y,p.z,1.9,0xffc85a])
 });fete12.solides.push({x,z,r:1.5,tall:true,view:2.05})},
 // Sucre d'orge, bonhomme de pain d'épices, cœur de pain d'épices : de quoi garnir un étal ou un sapin.
 orge12(M,x,y,z,s,rz=0,c=0xd42f35){M.at(x,y,z,0,()=>{const P=[];for(let i=0;i<=4;i++)P.push([0,.15*i/4,0]);for(let i=1;i<=4;i++){const a9=PI*i/4;P.push([.042-.042*cos(a9),.15+.042*sin(a9),0])}for(let i=0;i<P.length-1;i++)M.strand([P[i],P[i+1]],()=>.013,i%2?c:0xfaf3e8,0,4)},{s,rz})},
 epice12(M,x,y,z,s,rz=0,forme='bonhomme'){M.at(x,y,z,0,()=>{const c=0xa9652f,b=0xfff6e6
  if(forme==='coeur'||forme==='simple'){const P=[],k9=12;for(let i=0;i<k9;i++){const a9=tau*i/k9;P.push([.056*1.18*sin(a9)**3,.05*(.8125*cos(a9)-.3125*cos(2*a9)-.125*cos(3*a9)-.0625*cos(4*a9))*1.35,0])}for(const [k,q,d] of [[1,c,0],[.80,0xc9803f,-.004]])M.sheet(P.map(([u,v])=>[u*k,v*k,-.012+d]),q,0,{single:true});if(forme==='coeur')M.sheet(P.map(([u,v])=>[u,v,.006]).reverse(),0x7a4520,0,{single:true});for(let i=0;i<k9;i++){const [u,v]=P[i],[u1,v1]=P[(i+1)%k9];M.sheet([[u,v,-.012],[u1,v1,-.012],[u1,v1,.006],[u,v,.006]],c,0,{single:true});if(i%2===0)M.lathe(u*.88,v*.88,-.014,[[0,-.0055],[.0060,0],[0,.0055]],b,0,3)}}
  else{M.ball(0,.105,0,.034,.034,.012,c,0,8);M.ball(0,.045,0,.032,.042,.012,c,0,7);for(const f of [-1,1]){M.ball(f*.040,.062,0,.030,.015,.011,c,0,5,{rz:-f*.35});M.ball(f*.021,-.002,0,.016,.034,.011,c,0,5,{rz:f*.22});M.ball(f*.012,.112,-.012,.004,.004,.003,b,0,4)}for(const v of [.062,.044,.026])M.ball(0,v,-.013,.0045,.0045,.003,[0xd42f35,b,0x2f8f6a][v*100%3|0],0,4);M.strand([[-.014,.095,-.0125],[0,.090,-.014],[.014,.095,-.0125]],()=>.0025,b,0,3)}
 },{s,rz})}
})
// ---- Les étals de fête -------------------------------------------------------------------------------
// Une charpente légère, un toit de planches, une toile rayée au bord, une rangée de petites flammes. Le marchand se tient derrière.
function etal12(M,x,z,phi,genre){
 const W=2.7,D=1.35,bois=0x7a4c2c,clair=0xa9713f,[c1,c2]={epices:[0xb52a2a,0xf6ead0],marrons:[0x2f6b4a,0xf6ead0],chaud:[0x7a2a4c,0xf4d9a0]}[genre],r=dice(genre.length*31)
 M.at(x,ground(x,z),z,phi,()=>{
  for(const s of [-1,1])for(const [d,h] of [[-D/2,2.12],[D/2,2.46]])M.box(s*(W/2-.05),h/2,d,.10,h,.10,bois,3,{fade:.7})
  for(const s of [-1,1])M.box(s*(W/2-.05),2.29,0,.09,.09,D+.24,bois,3,{rx:.25});M.box(0,2.10,-D/2,W+.1,.10,.09,bois,3);M.box(0,2.46,D/2,W+.1,.10,.09,bois,3)
  // Toit de planches à recouvrement.
  M.at(0,2.40,-.02,0,()=>{const n=8;for(let i=0;i<n;i++){const u=(i+.5)/n;M.box(0,.012*(i%2),mix(-D/2-.34,D/2+.26,u),W+.46,.035,(D+.66)/n+.05,i%2?0x8a5a36:0x7d5030,3,{ry:0,rx:.0,soft:.2})}},{rx:-.25})
  // Lambrequin festonné.
  const n=9,y0=2.235,zb=-D/2-.40;for(let i=0;i<n;i++){const a9=-W/2-.20+(W+.40)*i/n,b9=-W/2-.20+(W+.40)*(i+1)/n,m=(a9+b9)/2;M.sheet([[b9,y0,zb,0],[a9,y0,zb,0],[a9,y0-.20,zb-.02,.010],[mix(a9,m,.4),y0-.265,zb-.03,.014],[m,y0-.285,zb-.03,.014],[mix(b9,m,.4),y0-.265,zb-.03,.014],[b9,y0-.20,zb-.02,.010]],i%2?c1:c2,9)}
  // Comptoir : planches debout, tablette épaisse.
  for(let i=0;i<10;i++)M.box(mix(-W/2+.13,W/2-.13,i/9),.43,-D/2+.02,.268,.86,.045,i%2?0x9a6438:0x8d5a32,3,{fade:.72,soft:.2});for(const s of [-1,1])M.box(s*(W/2-.10),.43,-.12,.05,.86,D*.62,0x8d5a32,11,{fade:.72});M.box(0,.885,-D/2+.18,W+.10,.06,.62,clair,3);M.box(0,.50,.42,W-.24,.05,.36,clair,3)
  // Guirlande de sapin au bord du comptoir, nœuds rouges.
  for(let i=0;i<18;i++){const u=(i+.5)/18,X=mix(-W/2,W/2,u),V9=.80-.11*sin(PI*((u*3)%1));M.ball(X,V9,-D/2-.05,.100,.047,.05,i%2?0x2c5e38:0x3a7446,6,5,{rz:(i%3-1)*.4,bump:.12})}for(let i=0;i<4;i++){const X=mix(-W/2,W/2,i/3);for(const f of [-1,1])M.ball(X+f*.045,.80,-D/2-.095,.045,.03,.018,0xc22a2f,9,4,{rz:f*.5});M.ball(X,.80,-D/2-.105,.02,.02,.016,0xd8383a,9,4)}
  // Petites flammes sous l'avancée.
  for(let i=0;i<13;i++){const u=i/12,X=mix(-W/2-.12,W/2+.12,u),V9=1.985-.055*sin(PI*((u*4)%1));M.lathe(X,V9,-D/2-.34,[[0,-.038],[.028,0],[0,.038]],[0xffe2a0,0xffc46a,0xffd890][i%3],0,5,{glow:-1.8});if(i%2===0){const p=M.point(X,V9,-D/2-.34);fete12.halos.push([p.x,p.y,p.z,.40,0xffc36a])}}M.strand([...Array(25)].map((_,i)=>{const u=i/24;return [mix(-W/2-.12,W/2+.12,u),2.02-.055*sin(PI*((u*4)%1)),-D/2-.34]}),()=>.006,0x3a2a22,0,3)
  craft.lampBody(M,-W/2+.30,1.86,-.30,.8)
  const T9=.915,Zc=-D/2+.12
  if(genre==='epices'){
   for(let i=0;i<5;i++)for(let k=0;k<2;k++)M.at(-1.10+i*.17,T9+.016+k*.017,Zc+(k?.02:-.02)+(i%2)*.12,i*.7+k,()=>craft.epice12(M,0,0,0,1,0,'simple'),{rx:PI/2})
   for(let i=0;i<7;i++)craft.epice12(M,-1.05+i*.35,1.62+.025*(i%2),-D/2+.02,1.35,(i%3-1)*.10,i%2?'coeur':'bonhomme');M.strand([[-W/2+.1,1.86,-D/2+.02],[0,1.80,-D/2+.02],[W/2-.1,1.86,-D/2+.02]],()=>.007,0xc22a2f,9,3)
   for(let k=0;k<3;k++)M.at(.05+(k%2)*.02,T9+.045+k*.082,Zc+.04,.12*k,()=>{const c=[0x8a4c22,0x9a5628,0x7d431e][k];M.lathe(-.155+.012*k,0,0,[[.045,0],[.050,.02],[.050,.29-.024*k],[.045,.31-.024*k]],c,0,9,{rz:-PI/2,sz:1.75});for(let i=0;i<4;i++)M.strand([[-.11+i*.07,.047,-.05],[-.10+i*.07,.052,0],[-.11+i*.07,.044,.05]],()=>.005,0xfff6e6,0,4)});M.at(.52,T9,Zc+.02,0,()=>{M.lathe(0,0,0,[[.085,0],[.10,.02],[.10,.16],[.075,.19]],0xcfe3ea,0,10);for(let i=0;i<6;i++)craft.orge12(M,.05*sin(i*2.4),.10,.05*cos(i*2.4),1.05,(i-2.5)*.15,[0xd42f35,0x2f8f6a,0xd42f35][i%3])})
   for(let i=0;i<9;i++)M.ball(.86+(i%3)*.085,T9+.035+(i>5?.05:0),Zc-.06+(i/3|0)%2*.09,.040,.032,.040,[0xf0dcc0,0xc98a4a,0xe8c890][i%3],0,5);M.box(1.05,T9+.012,Zc,.34,.02,.28,0x8a5632,3)
  }else if(genre==='marrons'){
   // Le poêle percé, ses braises, la grille et les marrons fendus.
   M.at(-.62,0,-D/2-.62,0,()=>{for(let i=0;i<3;i++){const a9=i*tau/3;M.box(.24*sin(a9),.16,.24*cos(a9),.05,.34,.05,iron,0)}M.lathe(0,.28,0,[[.20,0],[.31,.10],[.33,.34],[.36,.40],[.33,.42]],0x3b3844,0,14);for(let i=0;i<9;i++){const a9=i*tau/9;M.lathe(.325*sin(a9),.50,.325*cos(a9),[[0,-.03],[.03,0],[0,.03]],0xff7a2a,0,4,{glow:-1.7})}M.disc(0,.655,0,.32,0x2a1c1a,0,14);for(let i=0;i<16;i++){const a9=r(tau),q=.27*sqrt(r());M.ball(q*sin(a9),.64,q*cos(a9),.056,.03,.056,[0xff6a1e,0xff9a3c,0x8a2a12][i%3],0,4,{glow:i%3===2?0:-1.5})}M.lathe(0,.70,0,[[.30,0],[.35,.01],[.36,.05]],0x2a2430,0,14);for(let i=0;i<22;i++){const a9=r(tau),q=.27*sqrt(r());M.ball(q*sin(a9),.735+r(.02),q*cos(a9),.036,.027,.032,i%4?0x5a2c18:0x7a3c1e,0,5,{ry:r(3)});if(i%2)M.box(q*sin(a9),.762,q*cos(a9),.030,.004,.006,0xe8c890,0,{ry:r(3),skip:'ulrb'})}M.strand([[.34,.72,0],[.50,.75,.02],[.70,.80,.03]],()=>.018,iron,0,5)});{const p=M.point(-.62,0,-D/2-.62);fete12.solides.push({x:p.x,z:p.z,r:.42,tall:false})};{const p=M.point(-.62,.7,-D/2-.62);fete12.feux.push([p.x,p.y,p.z,.9]);fete12.brasero=p}
   for(let i=0;i<6;i++)M.lathe(.15+i*.15,T9+.09,Zc+(i%2)*.10,[[0,-.09],[.055,.07]],[0xf2e3c2,0xe9d2a4,0xf6ead0][i%3],0,8,{rx:.0}),M.ball(.15+i*.15,T9+.155,Zc+(i%2)*.10,.045,.028,.045,0x5a2c18,0,5)
   craft.sack(M,1.02,.45,0xc9ae7c,.9,0);for(let i=0;i<11;i++)M.ball(1.02+r(-.14,.14),.50+r(.04),.45+r(-.14,.14),.038,.028,.036,0x5a2c18,0,4)
  }else{
   // Le chaudron de cuivre, sa louche, les oranges et la cannelle.
   M.at(-.50,T9,Zc+.06,0,()=>{M.lathe(0,0,0,[[.13,0],[.23,.05],[.275,.16],[.265,.29],[.29,.315],[.275,.33]],0xb9803a,0,15);M.disc(0,.285,0,.262,0x7a1f2c,0,16);for(let i=0;i<5;i++){const a9=i*1.3;M.lathe(.15*sin(a9),.292,.15*cos(a9),[[.045,0],[.043,.010],[0,.011]],0xf08a2a,0,9)}for(const f of [-1,1])M.lathe(f*.285,.24,0,[[.045,-.009],[.062,0],[.045,.009]],0xb9803a,0,10,{rz:PI/2});M.strand([[.10,.30,.02],[.17,.46,.04],[.23,.60,.05]],()=>.012,0x8a5632,3,5)});fete12.vapeur=M.point(-.50,T9+.34,Zc+.06)
   for(let i=0;i<8;i++)M.at(.08+(i%4)*.155,T9,Zc-.06+(i>3?.17:0),0,()=>{M.lathe(0,0,0,[[.044,0],[.056,.02],[.054,.10],[.046,.10]],i%2?0x9a4a34:0x6d7f8a,0,8);M.lathe(.066,.052,0,[[.020,-.006],[.031,0],[.020,.006]],i%2?0x9a4a34:0x6d7f8a,0,6,{rx:PI/2});if(i>3)M.disc(0,.085,0,.045,0x7a1f2c,0,8)})
   for(let i=0;i<9;i++)M.ball(.86+(i%3)*.12,T9+.05+(i>5?.085:0),Zc+(i/3|0)%2*.11,.055,.053,.055,0xf08a2a,0,7);for(let i=0;i<5;i++)M.strand([[.80,T9+.02+i*.016,Zc-.13],[1.12,T9+.02+i*.016,Zc-.12+i*.006]],()=>.011,0x8a4a22,3,5)
   for(let i=0;i<6;i++)M.at(-1.05+i*.42,1.84,.30,0,()=>{M.lathe(0,-.12,0,[[.044,0],[.056,.02],[.054,.10],[.046,.10]],i%2?0x9a4a34:0x6d7f8a,0,7)})
  }
  // L'enseigne découpée, au-dessus du toit.
  M.at(0,2.62,-D/2-.20,0,()=>{for(const s of [-1,1])M.box(s*.34,-.10,.02,.045,.34,.045,bois,3);M.box(0,.14,0,1.0,.40,.05,0x5f3a24,3,{soft:.4});M.box(0,.14,-.03,.90,.31,.02,0xf4e2ba,1,{soft:.2});if(genre==='epices'){craft.epice12(M,-.22,.055,-.05,1.5);craft.epice12(M,.04,.13,-.05,1.7,0,'coeur');craft.orge12(M,.28,.03,-.05,1.15)}else if(genre==='marrons')for(let i=0;i<5;i++){M.ball(-.26+i*.13,.12+.045*(i%2),-.055,.062,.054,.03,0x6a341c,0,7);M.ball(-.26+i*.13,.085+.045*(i%2),-.062,.034,.016,.024,0xc99a62,0,5)}else{for(const f of [-1,1])M.at(f*.20,.02,-.055,0,()=>{M.lathe(0,0,0,[[.055,0],[.070,.02],[.066,.13],[.056,.13]],0x9a4a34,0,10,{sz:.4});M.strand([[-.02,.16,0],[.012,.20,0],[-.012,.24,0],[.016,.28,0]],()=>.008,0x8aa0b4,0,4)})}})
  const p=M.point(0,0,-.10),s9=M.point(0,0,.42),v9=M.point(0,0,-1.35);fete12.solides.push({x:p.x,z:p.z,w:W/2+.04,d:.60,c:cos(phi),s:sin(phi),tall:false},{x:p.x,z:p.z,w:1.62,d:1.22,c:cos(phi),s:sin(phi),y0:1.72,y1:3.1,toile:true});fete12.etals.push({genre,x,z,phi,marchand:s9,client:v9});const q=M.point(0,1.9,-D/2-.3);fete12.feux.push([q.x,q.y,q.z,1.0])
 })}

// ---- La fontaine gelée ---------------------------------------------------------------------------------
// Le jet s'est arrêté en l'air ; des glaçons pendent dessous et tout autour de la vasque, des étals et du tableau des contrats.
const glacon12=(M,x,y,z,l,r)=>{M.lathe(x,y-l,z,[[0,0],[r*.52,l*.46],[r*1.15,l]],0xffffff,0,4)}
function glaces12(M){
 const J=puits.jet,r=dice(1224),Z=square.z,vole=u=>{const t9=u*J.T1;return [square.x,J.y0+J.vy*t9-J.g/2*t9*t9,Z+J.z0-J.vh*t9]},L=[];for(let i=0;i<=22;i++){const p=vole(i/22);p[0]+=.010*sin(i*1.9);L.push(p)}M.strand(L,u=>.034+.014*sin(u*31)+.010*sin(u*13+1)+.030*ease((u-.72)/.28),0xffffff,0,8)
 for(let i=2;i<20;i++){const p=vole(i/22);glacon12(M,p[0]+r(-.02,.02),p[1]+.01,p[2],r(.08,.30)*(1-abs(i-9)/16),r(.014,.026))}
 const c=vole(1);for(let i=0;i<13;i++){const a=i*2.4,q=.05+.018*i,h=r(.10,.34)*(1-i/18);M.lathe(c[0]+sin(a)*q,puits.eau,c[2]+cos(a)*q,[[.045,0],[.026,h*.55],[0,h]],0xffffff,0,5,{rx:cos(a)*.3,rz:-sin(a)*.3})}
 for(let i=0;i<58;i++){const a=tau*i/58+r(-.03,.03);glacon12(M,square.x+sin(a)*2.86,.545,Z+cos(a)*2.86,r(.06,.26)*(.55+.45*sin(i*1.7)**2),r(.016,.030))}
 for(let i=0;i<20;i++){const a=tau*i/20+r(-.05,.05);glacon12(M,square.x+sin(a)*.70,1.245,Z+cos(a)*.70,r(.05,.20),r(.012,.022))}
 for(const e of fete12.etals)M.at(e.x,0,e.z,e.phi,()=>{for(let i=0;i<17;i++)if(r()<.72)glacon12(M,mix(-1.5,1.5,i/16)+r(-.04,.04),2.21,-1.02,r(.05,.17),r(.010,.018))})
}
// ---- Où chaque chose se pose ---------------------------------------------------------------------------
{
 const F=fete12
 // Chaque porte que le jeu bâtit retient sa place : une couronne s'y accrochera.
 const porte=craft.door;craft.door=function(M,x,w,h,...q){if(M.s===1&&abs(M.m[5]-1)<.01)F.portes.push({m:[...M.m],x,w,h});return porte.call(this,M,x,w,h,...q)}
 const haut=(phi,y,e=-.15)=>{const p=spotAt(phi,.9+e);return [p.x,y,p.z]}
 // Chaque morceau : son nom, ce qu'il pose, s'il porte ombre.
 // Deux morceaux seulement : ce qui se dresse et se suspend, puis les étals, les bonshommes et le calendrier.
 F.plan=[
  ['sapin',function*(M){craft.grandSapin12(M,F.sapin.x,F.sapin.z,F.sapin.h);yield;const S=[F.sapin.x,F.sapin.h-.35,F.sapin.z]
   for(const [phi,y,n,c] of [[.50,5.7,6,.8],[1.16,5.0,4,.5],[1.97,5.1,8,1.3],[2.62,5.5,11,2.1],[-.17,6.2,7,1.2]])craft.guirlande12(M,S,haut(phi,y),{n,creux:c,decale:n});yield
   for(const [a9,b9,y,n,c] of [[2.62,-2.62,5.3,9,1.1],[-2.62,-1.97,5.0,5,.7],[-1.97,-1.16,5.0,7,1.0]])craft.guirlande12(M,haut(a9,y),haut(b9,y),{n,creux:c,decale:n+2})
   for(const [z,y] of [[39.2,4.5],[42.6,4.7],[45.9,4.4]]){const x=mid(z);craft.guirlande12(M,[x-3.35,y,z-.4],[x+3.35,y+.2,z+.4],{n:5,creux:.55,s:.95,decale:z|0})}yield
   const vu=new Set(),m0=M.m;for(const p of F.portes){M.m=p.m;const q=M.point(p.x,1,-.2),c=Math.round(q.x*2)+','+Math.round(q.z*2);if(vu.has(c)||q.x>18||q.x<-18||q.z<36||q.z>92)continue;vu.add(c);craft.couronne12(M,p.x,min(1.95,p.h*.70),-.135,p.w>1.4?1.15:.95)}M.m=m0}],
  ['etals',function*(M){etal12(M,10.35,60.6,2.13,'epices');yield;etal12(M,-7.6,56.3,-2.52,'chaud');yield;etal12(M,5.55,56.3,2.665,'marrons');yield
   craft.bonhomme12(M,-8.3,71.0,-1.12,1.05,{coiffe:'heaume',c:0xc22a2f});craft.bonhomme12(M,10.5,76.0,.42,.82,{coiffe:'bonnet',c:0x2f6fb4,c2:0xf6ead0});craft.bonhomme12(M,-3.3,51.9,2.7,.92,{coiffe:'seau',c:0x2f8f6a,c2:0xf0c04a});yield
   if(typeof calendrier12==='object')calendrier12.bois?.(M)}]
 ]
 // La matière de la glace : claire, un peu bleue, et brillante.
 const glace=()=>new T.MeshPhongMaterial({color:0xb4d4e8,specular:0xffffff,shininess:110,emissive:0x1d3d56,emissiveIntensity:.55,transparent:true,opacity:.80})
 // L'eau de la vasque prend : la même image, sans une ride, blanchie et fendue.
 works.push(()=>{for(const m of basins){const q=m.material;if(!q?.uniforms?.uChute||q.uniforms.uGel12)continue;q.uniforms.uGel12=airs.uGel12;q.fragmentShader=q.fragmentShader.replace('uniform float uNight,uDusk;','uniform float uNight,uDusk,uGel12;').replace('col=mix(col,col*vec3(.20,.27,.46)',`if(uGel12>.003){float a9=bruit(q*1.7)*.6+bruit(q*4.3)*.4,f9=smoothstep(.030,.0,abs(bruit(q*2.3+3.)-.5))+.7*smoothstep(.024,.0,abs(bruit(q*3.7-1.)-.5));vec3 z9=reflect(-v,normalize(R*vec3(0.,1.,0.)+vec3(bruit(q*9.)-.5,0.,bruit(q*9.+4.)-.5)*.05)),c9=mix(vec3(.80,.90,.97),vec3(.48,.70,.92),clamp(z9.y*1.3,0.,1.));c9=mix(c9,mix(vec3(.78,.70,.86),vec3(.40,.50,.82),clamp(z9.y*1.3,0.,1.)),uDusk);
     vec3 g9=mix(vec3(.40,.60,.72),vec3(.66,.80,.88),a9);g9=mix(g9,vec3(.86,.93,.97),clamp(f9*.55,0.,.8));g9=mix(g9,vec3(.80,.86,.92),smoothstep(.56,.78,a9)*.55);g9=mix(g9,c9,.10+.62*pow(1.-clamp(v.y,0.,1.),3.));g9=mix(g9,g9*vec3(.72,.74,.92),uDusk*.6);col=mix(col,g9,uGel12);}
    col=mix(col,col*vec3(.20,.27,.46)`)}})
 F.batir=function*(){
  F.feux.length=F.halos.length=F.bonshommes.length=F.etals.length=F.solides.length=0;F.solides.la=false
  for(const [nom,pose] of F.plan){const M=new Mason();yield* pose(M);yield;const m=M.build(town);m.name='fete-'+nom;m.userData.q='sans12';m.userData.fete=true;m.userData.abrite=true;m.visible=false;for(const c of m.children)c.userData.q='sans12';F.morceaux.push(m);yield}
  {const M=new Mason();glaces12(M);const m=new T.Mesh(M.geometry(),F.glaceM??=glace());m.name='fete-glace';m.renderOrder=3;m.castShadow=false;m.receiveShadow=false;Object.assign(m.userData,{q:'sans12',fete:true});m.visible=false;town.add(m);F.morceaux.push(m);yield}
  halos();yield
  F.posee=true;F.montrer();neige12.lueurAFaire?.()
 }
 // Un halo doux autour de chaque flamme : un seul appel de dessin, qui s'éteint avec le jour.
 const halos=()=>{if(R.software)return;const L=F.halos,n=L.length,P=new Float32Array(n*3),K9=new Float32Array(n*4),c=new T.Color();L.forEach(([x,y,z,q,h],i)=>{P.set([x,y,z],i*3);c.setHex(h);K9.set([c.r,c.g,c.b,q],i*4)})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('teinte',new T.BufferAttribute(K9,4));const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,userData:{eteint14:()=>airs.uGlow.value<=.12},blending:T.AdditiveBlending,uniforms:{uTime:airs.uTime,uGlow:airs.uGlow,echelle:{value:400}},
   vertexShader:'attribute vec4 teinte;uniform float uTime,uGlow,echelle;varying vec4 c;void main(){vec4 w=modelViewMatrix*vec4(position,1.);w.z+=.12;gl_Position=projectionMatrix*w;float t=.92+.08*sin(uTime*(2.3+fract(position.x*7.))+position.z*9.);gl_PointSize=clamp(teinte.a*echelle/max(.3,-w.z),2.,150.);c=vec4(teinte.rgb,smoothstep(.12,.7,uGlow)*.55*t*(1.-smoothstep(38.,60.,-w.z)));}',
   fragmentShader:'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.,a=exp(-d*d*5.5)-.004;if(a*c.a<.004)discard;gl_FragColor=vec4(c.rgb*a*c.a,a*c.a);\n#include <colorspace_fragment>\n}'}));m.name='fete-halos';m.renderOrder=5;m.visible=false;m.frustumCulled=false;Object.assign(m.userData,{q:'sans12',fete:true});town.add(m);F.lueurs=m;F.morceaux.push(m)}
 F.montrer=()=>{const on=F.on;saisons12.obstacles(F.solides,on&&F.posee);for(const m of F.morceaux)saisons12.montrer(m,'coeur',on);airs.uGel12.value=on?1:0}
 F.on=false
 // Chaque image : la fête commence ou s'arrête quand la ville est debout.
 F.tenir=()=>{if(R.software)return;const v=saisons12.enFete();if(v&&!F.posee&&!F.enCours&&builtTown&&coulisses.pret){F.enCours=true;F.on=true;etaler(F.batir(),'fete')}if(v!==F.on){F.on=v;F.montrer();neige12.lueurAFaire?.();signal('fete',{on:v})}}
 // La première fois que la fête est là, un mot le dit. Une fois par hiver, jamais plus.
 F.annoncer=()=>{const d=saisons12.maintenant(),an=d.getFullYear()-(d.getMonth()<6?1:0);if(!F.on||partie.courante!=='libre'||keep.get('feteVue',0)===an)return false;keep.set('feteVue',an);say('Fête de l’hiver : trouve la maison aux 24 portes',5.5);return true}
 listeners.push((name,e)=>{if(name==='town'&&e?.open&&F.on)later?.(()=>{if(roam.active&&!roomNow&&!speech&&!sheet&&!pastime)F.annoncer()},4200)
  if(name!=='draw')return;F.tenir()
  if(!F.on||!F.posee)return;if(F.lueurs)F.lueurs.material.uniforms.echelle.value=R.domElement.height*.5/Math.tan(camera.fov*PI/360)
  if(typeof jetVu!=='undefined'&&jetVu){jetVu.visible=perles.visible=mirage.visible=false;clapot=t+1} // l'eau s'est tue
 })
}
//@@ congeres.js
'use strict'
// Les congères : l'épaisseur de la neige. Chaque toit, chaque cône de tour et chaque rebord que le maçon pose retient sa forme ;
// quand la neige vient, une couche ronde se pose dessus, déborde un peu à l'égout, et s'affaisse quand elle fond. La ville n'est pas doublée :
// il n'y a que la couche elle-même, rangée par quartiers en quelques maillages, bâtie en petits pas la première fois qu'il neige.
const congeres12={toits:[],cones:[],plats:[],mailles:[],etat:'',pas:null}
if(layered){
 const C=congeres12,loin=q=>/fond|large|bourg|lices|allee/.test(q),droit=M=>abs(M.m[5]-M.s)<.02*M.s
 // ---- Ce que le maçon pose -----------------------------------------------------------------------------
 {const f=craft.roof;craft.roof=function(M,w,d,h,c,r,o={}){const q=f.call(this,M,w,d,h,c,r,o);if(!builtTown&&!loin(quarter)&&droit(M)){const {front=.42,back=.3,k=.36}=o;C.toits.push({m:M.m,s:M.s,W:q.W,L:d+front+back,z0:-front-d/2,h,k,at:q.at,q:quarter})}return q}}
 {const f=Mason.prototype.lathe;Mason.prototype.lathe=function(x,y,z,P,c,layer=0,n=14,o={}){if(layer===4&&!builtTown&&!o.rx&&!o.rz&&!o.arc&&P[0][0]>.32&&P.length>2&&droit(this)&&!loin(quarter)&&this.constructor===Mason)C.cones.push({m:this.m,s:this.s,x,y,z,P:P.map(p=>[...p]),q:quarter});return f.call(this,x,y,z,P,c,layer,n,o)}}
 {const f=Mason.prototype.box;Mason.prototype.box=function(x,y,z,w,h,d,c,layer=0,o={}){if(!builtTown&&!o.rx&&!o.rz&&!o.glow&&this.constructor===Mason&&!this.joints&&w>.16&&d>.10&&w*d*this.s*this.s>.045&&w*d*this.s*this.s<7&&!(o.skip||'').includes('t')&&layer!==4&&layer!==9&&droit(this)&&!loin(quarter))C.plats.push({m:this.m,s:this.s,x,y:y+h/2,z,w,d,ry:o.ry||0,q:quarter});return f.call(this,x,y,z,w,h,d,c,layer,o)}}
 // ---- La hauteur du ciel, au plus simple ------------------------------------------------------------------
 // Une grille de huit points par mètre : la plus haute surface retenue en chaque lieu. Elle dit ce qui est à découvert.
 const X0=-34,Z0=26,LX=68,LZ=72,K=6,GX=LX*K,GZ=LZ*K;let haut=null
 const place=(m,x,y,z)=>[m[0]*x+m[1]*y+m[2]*z+m[3],m[4]*x+m[5]*y+m[6]*z+m[7],m[8]*x+m[9]*y+m[10]*z+m[11]]
 const triangle=(a,b,c)=>{const i0=max(0,Math.floor((min(a[0],b[0],c[0])-X0)*K)),i1=min(GX-1,Math.ceil((max(a[0],b[0],c[0])-X0)*K)),j0=max(0,Math.floor((min(a[2],b[2],c[2])-Z0)*K)),j1=min(GZ-1,Math.ceil((max(a[2],b[2],c[2])-Z0)*K)),D=(b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]);if(abs(D)<1e-6)return
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=X0+(i+.5)/K,z=Z0+(j+.5)/K,u=((x-a[0])*(c[2]-a[2])-(c[0]-a[0])*(z-a[2]))/D,v=((b[0]-a[0])*(z-a[2])-(x-a[0])*(b[2]-a[2]))/D;if(u<-.02||v<-.02||u+v>1.02)continue;const y=a[1]+u*(b[1]-a[1])+v*(c[1]-a[1]),o=j*GX+i;if(y>haut[o])haut[o]=y}}
 const lire=(x,z)=>{const i=Math.floor((x-X0)*K),j=Math.floor((z-Z0)*K);return i<0||j<0||i>=GX||j>=GZ?-9:haut[j*GX+i]}
 // ---- La couche ----------------------------------------------------------------------------------------------
 // Une nappe de points : la normale se déduit des voisins, et chaque point sait de combien il s'affaisse quand la neige s'en va.
 const bruit=(x,z)=>.5+.25*sin(x*2.1+z*1.3)+.25*sin(x*.9-z*2.7+1.4)
 class Couche{
  constructor(){this.P=[];this.N=[];this.F=[];this.I=[]}
  nappe(L,m,sens){ // L : rangées de [point, affaissement] ; m : repère
   const r=L.length,c=L[0].length,o=this.P.length/3,W=L.map(q=>q.map(([p,f])=>[place(m,...p),[m[0]*f[0]+m[1]*f[1]+m[2]*f[2],m[4]*f[0]+m[5]*f[1]+m[6]*f[2],m[8]*f[0]+m[9]*f[1]+m[10]*f[2]]]))
   for(let j=0;j<r;j++)for(let i=0;i<c;i++){const p=W[j][i][0],a=W[j][max(0,i-1)][0],b=W[j][min(c-1,i+1)][0],d=W[max(0,j-1)][i][0],e=W[min(r-1,j+1)][i][0],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[e[0]-d[0],e[1]-d[1],e[2]-d[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=(hypot(...n)||1)*sens;this.P.push(...p);this.N.push(n[0]/l,n[1]/l,n[2]/l);this.F.push(...W[j][i][1])}
   for(let j=0;j<r-1;j++)for(let i=0;i<c-1;i++){const a=o+j*c+i,b=a+c;sens>0?this.I.push(a,a+1,b,a+1,b+1,b):this.I.push(a,b,a+1,a+1,b,b+1)}
  }
 }
 // Un pan : de la crête à l'égout, puis un bourrelet rond qui passe le bord ; les rives s'arrondissent aussi.
 const toit=(M,T9)=>{const {W,L,z0,h,k,at,m}=T9,n=3,c=max(2,Math.round(L/1.7));for(const s of [-1,1]){const R9=[]
  for(let j=0;j<=n+2;j++){const t9=min(1,j/n),lip=j>n?(j-n)/2:0,sl=h*(-1-k+2*k*t9),q=hypot(sl,W),nx=-sl*s/q,ny=W/q,dx=ny*s,dy=-abs(nx),Q=[]
   for(let i=-2;i<=c+2;i++){const u=clamp(i/c),bord=i<0?-i:i>c?i-c:0,z=z0+L*u+(i<0?-1:1)*(bord?.045+.012*(bord-1):0),e0=.105*(.70+.55*bruit(m[3]+s*W*t9*2,m[11]+z*1.3))*(1+.40*t9*t9)*(j===0?1.12:1),e=bord===2?-.05:bord===1?e0*.55:e0,A9=lip*PI*.80,a9=e*cos(A9),b9=max(0,e)*sin(A9)*1.05
    Q.push([[s*W*t9+nx*a9+dx*b9,at(t9,u)+ny*a9+dy*b9-(lip===1?.02:0),z],[-nx*(e0+.03),-ny*(e0+.03)-lip*.05,0]])}
   R9.push(Q)}
  M.nappe(R9,m,s)}}
 const cone=(M,T9)=>{const {P,x,y,z,m}=T9,n=12,R9=[],K9=P.length,plein=i=>1-.92*i/(K9-1)
  const Q=[[P[0][0]+.005,P[0][1]-.055,.08],[P[0][0]+.050,P[0][1]-.030,.09],[P[0][0]+.075,P[0][1]+.030,.10]];for(let i=0;i<K9-1;i++){const a=P[i],b=P[i+1],d=hypot(b[0]-a[0],b[1]-a[1])||1,e=.10*plein(i)+.012,nx=(b[1]-a[1])/d,ny=(a[0]-b[0])/d;if(i===0)Q.push([a[0]+nx*e*.8,a[1]+ny*e+.02,e]);else Q.push([a[0]+nx*e,a[1]+ny*e,e]);if(i===K9-2)Q.push([mix(a[0],b[0],.55)+nx*.02,mix(a[1],b[1],.55)+ny*.02,.03])}
  for(const [r,h,e] of Q){const q=[];for(let i=0;i<=n;i++){const a=tau*i/n,g=1+(e>.07?.10*(bruit(sin(a)*3+m[3],cos(a)*3)-.5):0);q.push([[x+sin(a)*r*g,y+h,z-cos(a)*r*g],[-sin(a)*e*.8,-e*.9,cos(a)*e*.8]])}R9.push(q)}M.nappe(R9,m,-1)}
 // Un coussin sur un rebord : trois anneaux de huit points et un sommet.
 const coussin=(M,T9,e)=>{const {x,y,z,w,d,ry,m}=T9,s=1/T9.s,c=cos(ry),o=sin(ry),X=w/2,Z=d/2,R9=[];e*=s;e=min(e,min(w,d)*.55);for(const [g,h] of [[.018*s,-.012*s],[.020*s,e*.52],[-e*.42,e*.95]]){const q=[],A=X+g,B=Z+g,r=min(A,B)*.34;for(const [u,v] of [[-A+r,-B],[A-r,-B],[A,-B+r],[A,B-r],[A-r,B],[-A+r,B],[-A,B-r],[-A,-B+r],[-A+r,-B]])q.push([[x+u*c+v*o,y+h*(1+.22*(bruit(m[3]+u*3,m[11]+v*3)-.5)),z-u*o+v*c],[0,-e*1.1-.012*s,0]]);R9.push(q)}
  R9.push(R9[2].map(()=>[[x,y+e*1.05,z],[0,-e*1.1,0]]));M.nappe(R9,m,1)}
 // ---- Bâtir, une fois ------------------------------------------------------------------------------------------
 const peau=()=>{const m=cityMaterial(),b=m.onBeforeCompile;m.customProgramCacheKey=()=>'congeres12';m.onBeforeCompile=s=>{b(s);s.vertexShader=s.vertexShader.replace('attribute vec3 uvw;','attribute vec3 uvw;attribute vec3 fonte;uniform vec4 uEtat12;').replace('#include <project_vertex>','transformed+=fonte*(1.-smoothstep(.30,.92,uEtat12.x));\n#include <project_vertex>')};return m}
 function* batir(){
  haut=new Float32Array(GX*GZ).fill(-9);const zone=(x,z)=>z<51?'rue':x>18.5?'mer':x<0?'O':'E',S={},dans=k=>S[k]??=new Couche();let pas9=0
  for(const T9 of C.toits){const {W,L,z0,at,m}=T9;for(const s of [-1,1])for(let j=0;j<3;j++){const p=(t9,u)=>place(m,s*W*t9,at(t9,u),z0+L*u);const a=p(j/3,0),b=p(j/3,1),c=p((j+1)/3,1),d=p((j+1)/3,0);triangle(a,b,c);triangle(a,c,d)}if(++pas9%4===0)yield}yield
  for(const T9 of C.cones){const p=place(T9.m,T9.x,T9.y,T9.z),r=T9.P[0][0]*T9.s;if(++pas9%12===0)yield;for(let i=0;i<8;i++){const a=i*tau/8,b=a+tau/8;triangle([p[0],p[1]+T9.P.at(-1)[1],p[2]],[p[0]+r*sin(a),p[1],p[2]+r*cos(a)],[p[0]+r*sin(b),p[1],p[2]+r*cos(b)])}}yield
  const coins=q=>{const c=cos(q.ry),o=sin(q.ry);return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>place(q.m,q.x+u*q.w/2*c+v*q.d/2*o,q.y,q.z-u*q.w/2*o+v*q.d/2*c))}
  for(const q of C.plats){const [a,b,c,d]=q.P4=coins(q);triangle(a,b,c);triangle(a,c,d);if(++pas9%90===0)yield}yield
  let n=0;for(const T9 of C.toits){const p=place(T9.m,0,0,0);if(p[2]<33||p[2]>96||abs(p[0])>34)continue;toit(dans(zone(p[0],p[2])),T9);if(++n%3===0)yield}
  for(const T9 of C.cones){const p=place(T9.m,T9.x,T9.y,T9.z);if(p[2]<33||p[2]>96||abs(p[0])>34)continue;cone(dans(zone(p[0],p[2])),T9);if(++n%6===0)yield}yield
  // Les rebords : à ciel ouvert, ou tout au bord d'un abri ; les plus utiles d'abord.
  const L=[];for(const q of C.plats){if(++pas9%220===0)yield;const y=q.P4[0][1],cx=(q.P4[0][0]+q.P4[2][0])/2,cz=(q.P4[0][2]+q.P4[2][2])/2;if(y<.12||y>13||cz<36||cz>92||abs(cx)>30)continue
   if(lire(cx,cz)>y+.03&&lire(cx,cz)<y+.5)continue // quelque chose est posé dessus
   let libre=0;for(const [u,v] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const c=cos(q.ry),o=sin(q.ry),p=place(q.m,q.x+u*(q.w/2+.14/q.s)*c+v*(q.d/2+.14/q.s)*o,q.y,q.z-u*(q.w/2+.14/q.s)*o+v*(q.d/2+.14/q.s)*c);if(lire(p[0],p[2])<y+.12)libre++}
   if(!libre)continue;const A9=q.w*q.d*q.s*q.s;L.push([min(A9,1.2)*(libre/5)/(1+max(0,hypot(cx,cz-67)-14)*.12),q,libre])}
  L.sort((a,b)=>b[0]-a[0]);C.compte=[C.toits.length,C.cones.length,C.plats.length,L.length];let k=0;for(const [,q,libre] of L.slice(0,C.max||230)){coussin(dans(zone(q.P4[0][0],q.P4[0][2])),q,libre<3?.045:.075);if(++k%24===0)yield}
  const mat=peau(),blanc=new T.Color(0xe9eef6);for(const z in S){const q=S[z],v=q.P.length/3,g=new T.BufferGeometry(),K9=new Float32Array(v*3),U=new Float32Array(v*3);for(let i=0,j=0;i<v;i++){K9[j++]=blanc.r;K9[j++]=blanc.g;K9[j++]=blanc.b}for(let i=0;i<v*3;i+=3)if(abs(q.N[i])+abs(q.N[i+1])+abs(q.N[i+2])<1e-5)q.N[i+1]=1e-3 // jamais de normale nulle : son point n'aurait pas de couleur
   g.setAttribute('position',new T.Float32BufferAttribute(q.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(q.N,3));g.setAttribute('color',new T.BufferAttribute(K9,3));g.setAttribute('uvw',new T.BufferAttribute(U,3));g.setAttribute('fx',new T.BufferAttribute(new Float32Array(v*2),2));g.setAttribute('fonte',new T.Float32BufferAttribute(q.F,3));g.setIndex(new T.BufferAttribute(v>65535?new Uint32Array(q.I):new Uint16Array(q.I),1));g.computeBoundingSphere()
   const m=new T.Mesh(g,mat);m.castShadow=false;m.receiveShadow=true;m.name='congere-'+z;Object.assign(m.userData,{scenery:true,q:'sans12',zone:z==='rue'?'rue':z==='mer'?'mer':'coeur',sansAbri:true});m.visible=false;town.add(m);C.mailles.push(m);yield}
  haut=null;C.plats.length=C.toits.length=C.cones.length=0;C.etat='pret';C.montrer()
 }
 // La rue et le port n'ont leur épaisseur que de près : de la place, on n'en voit que la couleur.
 C.montrer=()=>{const v=saisons12.air.sol>.28;for(const m of C.mailles){const k=m.userData.zone;saisons12.montrer(m,k,v&&(k==='rue'?here.z<54:k==='mer'?here.x>11.5:here.z>44&&here.x<24))}}
 // Au menu si la ville est déjà bâtie (avance.js), sinon en y entrant. Vrai si le chantier vient de s'ouvrir.
 C.commencer=()=>{if(C.etat||!builtTown||!coulisses.pret||!(saisons12.but().sol>.3))return false;C.etat='chantier';etaler(batir(),'congeres');return true}
 listeners.push(name=>{if(name!=='draw')return;if(roam.active)C.commencer();if(C.etat==='pret')C.montrer()})
}
//@@ boules.js
'use strict'
// La bataille de boules de neige. Dès que la neige tient, un tas de boules attend près du petit fort : on ramasse, on vise, on lance.
// Milo, Lison et les voisins esquivent, ripostent, rient ; personne ne tombe, personne ne perd rien. On s'arrête quand on veut.
// Une touche brève vise tout seul le plus proche ; en gardant le doigt, on règle la portée et on voit la courbe.
const boules12={on:false,lieu:{x:-10.0,z:64.3},balles:[],joueurs:[],touches:0,recues:0,mains:3,t:0,vise:0,geste:0,ramasse:0,record:0,max:26,prete:false}
{
 const B=boules12,G9=8.6,V0=8.4
 B.record=(n=>Number.isFinite(n)&&n>0?min(999,Math.floor(n)):0)(keep.get('boules',0))
 // ---- Le fort et le tas -----------------------------------------------------------------------------
 // Deux murets de neige crénelés, un tas en pyramide entre les deux. Ils n'existent que lorsque la neige est assez haute.
 const batir=()=>{
  const M=new Mason(),B9=0xe9eef6,r=dice(515),{x,z}=B.lieu;M.at(x,0,z,-1.27,()=>{
   for(const s of [-1,1])M.at(s*1.25,0,-.1,s*.42,()=>{const n=5;for(let j=0;j<3;j++)for(let i=0;i<n-(j===2?0:j%2);i++){if(j===2&&i%2)continue;const X=(i-(n-1-(j%2&&j<2?1:0))/2)*.33;M.ball(X+r(-.02,.02),.13+j*.235,r(-.02,.02),.195,.155,.20,B9,0,7,{bump:.10})}M.lathe(0,-.03,0,[[1.0,0],[.95,.06],[.74,.105],[.5,.14]],B9,0,12,{sz:.36})})
   for(let j=0,k=3;k>0;j++,k--)for(let a9=0;a9<k;a9++)for(let b9=0;b9<k;b9++)M.ball((a9-(k-1)/2)*.17,.085+j*.128,-.42+(b9-(k-1)/2)*.17,.088,.088,.088,B9,0,7)
   M.lathe(0,-.03,-.42,[[.42,0],[.385,.06],[.30,.08],[.16,.10]],B9,0,10)
  });const m=M.build(town,{cast:true});m.name='fort12';m.userData.q='sans12';m.userData.fete=true;m.visible=false;B.fort=m
  if(!R.software){const g=new T.IcosahedronGeometry(1,2);B.vue=new T.InstancedMesh(g,new T.MeshLambertMaterial({color:0xe6ecf6,emissive:0x2a3450,emissiveIntensity:.35}),B.max);B.vue.frustumCulled=false;B.vue.count=0;B.vue.castShadow=false;world.add(B.vue)
   const c=new T.BufferGeometry();c.setAttribute('position',new T.BufferAttribute(new Float32Array(26*3),3));B.courbe=new T.Points(c,new T.PointsMaterial({color:0xffffff,size:.085,transparent:true,opacity:.85,depthWrite:false,fog:false}));B.courbe.frustumCulled=false;B.courbe.visible=false;B.courbe.renderOrder=5;world.add(B.courbe)}
  B.solides=[-1.25,0,1.25].map(u=>({x:x+u*cos(-1.27)-.42*sin(-1.27)*(u?0:1),z:z-u*sin(-1.27)-.42*cos(-1.27)*(u?0:1),r:u?.62:.40,tall:false}))
  doors.push({id:'boules',name:'Bataille de boules de neige',get x(){return B.fort?.userData.la&&!B.on?B.lieu.x+1.15:-999},z:B.lieu.z+.35,facing:-1.27,reach:1.9,open:()=>B.commencer()});B.prete=true
 }
 // ---- Une boule part ----------------------------------------------------------------------------------
 // La vitesse d'arrivée est choisie, la hauteur suit : la boule tombe là où l'on vise.
 const vers=(x,y,z,X,Y,Z,v=V0)=>{const L=hypot(X-x,Z-z)||.01,T9=max(.22,L/v);return [(X-x)/T9,(Y-y)/T9+G9*T9/2,(Z-z)/T9,T9]}
 B.lance=(de,X,Y,Z,v=V0)=>{const q=toWorld(X,Z),m=de===a?[a.x-sin(a.h)*.42+cos(a.h)*.24,a.floor+1.28,a.z-cos(a.h)*.42-sin(a.h)*.24]:(()=>{const p=toWorld(de.x-sin(de.h)*.3,de.z-cos(de.h)*.3);return [p.x,ground(de.x,de.z)+1.22*de.size,p.z]})();const [vx,vy,vz]=vers(...m,q.x,Y,q.z,v);B.balles.push({de,x:m[0],y:m[1],z:m[2],vx,vy,vz,t:0,vu:new Set()});if(B.balles.length>B.max)B.balles.shift();foley(900,260,.10,de===a?.16:.07)}
 // Elle s'écrase : une poignée de neige, une marque au sol, rien de plus.
 const eclate=(q,h=0)=>{fumees.eclats?.(q.x,q.y,q.z,h,{n:9,v:1.8,taille:.055,teinte:[.80,.86,.96],ouvert:tau});fumees.poussiere?.(q.x,q.y-.1,q.z,{n:3,v:.7,taille:.26,force:.42,vie:.6,haut:.4,rayon:.08,teinte:[.86,.91,1.]});foley(480,120,.14,.13);tone(150,90,.07,'sine',.03)}
 const rires=n=>{const f=n.size<1?520:300;for(let i=0;i<4;i++)later?.(()=>tone(f*(1.08-.05*i),f*(.9-.04*i),.075,'triangle',.028),i*95)}
 // ---- Les voisins ----------------------------------------------------------------------------------------
 // Chacun garde ses distances, se penche pour ramasser, arme son bras, lance, et s'écarte quand une boule arrive.
 metiers.ramasse12=(Q,n,T9)=>{const k=sin(PI*clamp(T9/.75));Q.urx=-.95*k;Q.py=-.10*k;Q.trx=.25*k;mainD(Q,.12,.20+.4*(1-k),-.30);mainG(Q,-.10,.22+.4*(1-k),-.30);coudes(Q,.5,-.4,.5)}
 metiers.arme12=(Q,n,T9)=>{const k=ease(clamp(T9/.35));mainD(Q,.34,mix(.7,1.28,k),mix(0,.20,k));mainG(Q,-.26,.92,-.34*k);coudes(Q,.7,-.1,.6);Q.ury=.35*k;Q.sourcil=.5;Q.bouche=.3}
 metiers.jette12=(Q,n,T9)=>{const k=ease(clamp(T9/.16));mainD(Q,mix(.34,.06,k),mix(1.28,.86,k),mix(.20,-.42,k));mainG(Q,-.30,.66,.06);coudes(Q,.7,-.1,.6);Q.ury=mix(.35,-.40,k);Q.urx=-.16*k;Q.bouche=.7}
 metiers.touche12=(Q,n,T9)=>{const k=clamp(1-T9/.35);sursaute?.(Q,n,k);if(T9>.3)rit(Q,n,clamp((T9-.3)*4))}
 const change=(j,e,t9)=>{j.etat=e;j.reste=t9;const n=j.n,k={ramasse:'ramasse12',arme:'arme12',jette:'jette12',touche:'touche12'}[e];n.action=k||'marche';n.T0=n.T;if(k)n.vx=n.vz=0}
 const but=j=>{const n=j.n;let best=null,s=-1e9;for(let k=0;k<8;k++){const h=rand()*tau,r=5+rand()*4,x=here.x+r*sin(h),z=here.z+r*cos(h);if(hypot(x,z-67)>13.6||hypot(x,z-67)<3.3||!clearView(x,z,.5))continue;const q=-hypot(x-n.x,z-n.z)*.6-B.joueurs.reduce((u,o)=>o===j?u:u+3/(1+hypot(o.n.x-x,o.n.z-z)),0)+rand()*2;if(q>s){s=q;best=[x,z]}}j.but=best||[n.x,n.z];j.presse=1.4+rand()*1.6}
 function joue(j,d){
  const n=j.n;j.reste-=d;n.haut=0;n.assis=false;n.sursaut=max(0,(n.sursaut||0)-d*2);j.alerte=max(0,(j.alerte||0)-d)
  // Une boule arrive droit sur lui : un pas de côté, une fois sur deux, selon l'œil de chacun.
  if(j.etat!=='touche')for(const q of B.balles)if(q.de!==n&&!q.vu.has(n)){const p=toTown(q.x,q.z),L=hypot(p.x-n.x,p.z-n.z);if(L>4.2)continue;const w=toWorld(n.x,n.z),vx=q.vx,vz=q.vz,V9=hypot(vx,vz)||1,e=abs((w.x-q.x)*vz-(w.z-q.z)*vx)/V9;if((w.x-q.x)*vx+(w.z-q.z)*vz<0||e>.8)continue;q.vu.add(n);if(rand()<j.vif){const s=rand()<.5?-1:1,o=toTown(vz/V9*s,-vx/V9*s);j.pas=[o.x,o.z];j.alerte=.34;j.etat='esquive';j.reste=.34;n.action='marche';if(rand()<.4)rires(n)}}
  if(j.etat==='esquive'){const v=3.6*d;avance(n,j.pas[0]*v,j.pas[1]*v);n.reel=2.4;tourneVers(n,atan2(n.x-here.x,n.z-here.z),d,6);if(j.reste<=0)change(j,'cherche',0);return}
  if(j.etat==='cherche'){
   if(!j.but)but(j);j.presse-=d;const fini=marche(n,j.but[0],j.but[1],n.size<1?3.5:2.9,d,.35),L=hypot(n.x-here.x,n.z-here.z);if(fini||j.presse<=0||n.bute>.5){j.but=null;n.bute=0;if(!j.boule){change(j,'ramasse',.75);foley(700,300,.12,.06)}else if(L<11)change(j,'arme',.42+rand()*.35)}
   if(n.id&&rand()<d*.12)n.bavard=.8;return}
  n.vx=n.vz=0;n.reel=0;const cible=j.cible||(j.cible=rand()<.62||B.joueurs.length<2?a:(o=>o===j?a:o.n)(B.joueurs[rand()*B.joueurs.length|0])),C=cible===a?here:cible;tourneVers(n,atan2(n.x-C.x,n.z-C.z),d,j.etat==='touche'?2:9)
  if(j.reste>0)return
  if(j.etat==='ramasse'){j.boule=true;j.cible=null;change(j,'cherche',0)}
  else if(j.etat==='arme'){change(j,'jette',.34);j.boule=false;const T9=hypot(C.x-n.x,C.z-n.z)/V0,e=.55,vx=cible===a?joueurV[0]:C.vx||0,vz=cible===a?joueurV[1]:C.vz||0;B.lance(n,C.x+vx*T9*.7+(rand()-.5)*e*2,(cible===a?a.floor+1.0:ground(C.x,C.z)+.95*C.size)+(rand()-.5)*.35,C.z+vz*T9*.7+(rand()-.5)*e*2)}
  else{j.cible=null;change(j,'cherche',0)}
 }
 {const v0=vieDuJour;vieDuJour=function(n,d){const j=n.jeu12;if(!j)return v0(n,d);if(B.on)joue(j,d);return true}}
 // ---- Commencer, finir -------------------------------------------------------------------------------------
 B.commencer=()=>{
  if(B.on||pastime||roomNow||!roam.active)return;if(a.ride)dismount(a,true);closeSheet();hush();goal=null
  const veut=n=>n.x>-60&&!n.assis&&!n.keeps&&!['garin'].includes(n.id)&&!(n.vie?.forge)&&!(n.spec?.held?.length),L=[...folk.filter(n=>n.size<1),...folk.filter(n=>n.size>=1&&veut(n)&&!n.absent&&n.close<26).sort((p,q)=>p.close-q.close)].slice(0,5)
  B.joueurs=L.map((n,i)=>{const h=(i-(L.length-1)/2)*.55+atan2(-here.x,67-here.z),x=here.x+7*sin(h),z=here.z+7*cos(h),q=hypot(x,z-67),e=q<4?4/max(q,.1):1;if(n.cause)finit?.(n.cause);if(n.absent||n.close>17||n.dedans){n.x=x*e;n.z=67+(z-67)*e;n.absent=false;n.voile=1;n.dedans=null}const j={n,etat:'cherche',reste:0,but:null,boule:i%2===0,vif:n.size<1?.58:.40,avant:{jour:n.jour&&{...n.jour}}};n.jeu12=j;n.assis=false;n.bute=0;n.pense=0;return j})
  B.on=true;B.touches=B.recues=0;B.mains=3;B.t=0;B.balles.length=0;hudKey='';montrerHud(true);say(B.joueurs.length?'Lance ! Garde le doigt pour viser toi-même.':'Personne dehors. Vise le bonhomme de neige !',3.2);tone(523,784,.16,'triangle',.06);tone(784,1046,.2,'triangle',.05);signal('boules',{debut:true})
 }
 B.finir=(dit=true)=>{
  if(!B.on)return;B.on=false;B.vise=0;for(const j of B.joueurs){const n=j.n;delete n.jeu12;n.action='marche';n.T0=n.T;n.reel=0;n.wave=1.4;if(n.jour){n.jour.saute=false}}
  B.joueurs=[];B.balles.length=0;montrerHud(false);if(B.courbe)B.courbe.visible=false;if(a.pose===poseBoule)a.pose=null;hudKey=''
  if(B.touches>B.record){B.record=B.touches;keep.set('boules',B.record)}if(dit&&roam.active){a.cheerful=2;const n=B.touches;speak('Belle bataille !',(n?n+(n>1?' touches':' touche'):'Tout le monde a esquivé')+(B.recues?' · '+B.recues+' reçue'+(B.recues>1?'s':''):' · pas une reçue')+(n&&n===B.record?'\nTon plus beau score !':B.record?'\nTon record : '+B.record:'')+'\nTout le monde rit, et personne n’a mal.',[['Encore !',()=>B.commencer()],['J’ai froid aux doigts',hush]])}signal('boules',{fin:true,touches:B.touches})
 }
 // ---- Ton bras ------------------------------------------------------------------------------------------------
 // Bras droit : il arme, il lance, il ramasse. Le corps suit le regard.
 const pRam=V(.10,.22,-.42),pArme=V(.42,1.30,.16),pJet=V(.04,.80,-.62)
 function poseBoule(A9,B9){const g=B.geste,r=B.ramasse;if(r>0){const k=sin(PI*clamp(1-r/.55));B9.lerp(pRam,k);A9.lerp(pRam,k*.8)}else if(B.vise>0)B9.lerp(pArme,ease(clamp(B.vise*6)));else if(g>0){const k=1-g/.30;B9.lerp(pArme,clamp(1-k*4));B9.lerp(pJet,sin(PI*clamp(k*.9+.1)))}}
 // La cible toute trouvée : le plus proche dans le champ, un peu en avance sur sa course.
 B.cible=()=>{const v=camera.getWorldDirection(new T.Vector3()),h=atan2(v.x,v.z)-gateAngle;let best=null,s=1e9;for(const j of B.joueurs){const n=j.n,L=hypot(n.x-here.x,n.z-here.z),e=abs(angleDiff(atan2(n.x-here.x,n.z-here.z),h));if(L>14||e>1.15)continue;const q=L+e*7;if(q<s){s=q;best=n}}return best}
 const bonhommes=()=>typeof fete12==='object'&&fete12.on?fete12.bonshommes:[]
 B.tirer=(fort=0)=>{
  if(!B.on||B.ramasse>0||B.geste>.12)return;if(!B.mains){B.ramasser();return}
  B.mains--;B.geste=.30;let X,Y9,Z;const c=fort?null:B.cible();if(c){const L=hypot(c.x-here.x,c.z-here.z),T9=L/V0;X=c.x+(c.vx||0)*T9*.8;Z=c.z+(c.vz||0)*T9*.8;Y9=ground(X,Z)+.95*c.size}
  else{const v=camera.getWorldDirection(new T.Vector3()),h=atan2(v.x,v.z)-gateAngle,L=fort||7.5;X=here.x+sin(h)*L;Z=here.z+cos(h)*L;Y9=ground(X,Z)+.5}
  const w=toWorld(X,Z);a.h=atan2(a.x-w.x,a.z-w.z);B.lance(a,X,Y9,Z);hud()
 }
 B.ramasser=()=>{if(B.ramasse>0||B.mains>=3)return;B.ramasse=.55;foley(620,240,.22,.12);hud()}
 B.portee=()=>4+9*(.5-.5*cos(min(1,B.vise/1.1)*PI))
 // ---- Ce que l'on voit -----------------------------------------------------------------------------------------
 let boite=null,bouton,compte,points
 function monter(){
  if(boite||typeof document.createElement!=='function'||!document.body?.append)return;const o=make('div');if(!o.append)return;o.id='boules12';o.hidden=true
  compte=make('div','score12');compte.setAttribute?.('role','status');bouton=make('button','jet12');bouton.type='button';points=make('span','mains12');bouton.append(make('strong','','Lancer'),points)
  el('#leavePlay',o=>o.addEventListener?.('click',()=>{if(B.on)B.finir()})) // « Quitter », là où il est toujours
  const appuie=e=>{e.preventDefault?.();if(!B.on)return;if(!B.mains){B.ramasser();return}B.vise=.001;bouton.setPointerCapture?.(e.pointerId)},lache=e=>{e.preventDefault?.();if(!B.vise)return;const v=B.vise;B.vise=0;B.tirer(v>.26?B.porteeDe(v):0)}
  B.porteeDe=v=>{const q=B.vise;B.vise=v;const p=B.portee();B.vise=q;return p}
  bouton.addEventListener('pointerdown',appuie);bouton.addEventListener('pointerup',lache);bouton.addEventListener('pointercancel',()=>B.vise=0);bouton.addEventListener('click',e=>{if(e.detail===0)B.tirer()}) // clavier et manette : un appui, un lancer
  o.append(compte,bouton);document.body.append(o);boite=o
 }
 const hud=()=>{if(!boite)return;compte.textContent=B.touches+(B.touches>1?' touches':' touche')+(B.recues?' · '+B.recues+' reçue'+(B.recues>1?'s':''):'');bouton.firstChild.textContent=B.mains?'Lancer':'Ramasser';bouton.setAttribute('aria-label',B.mains?'Lancer une boule de neige, il en reste '+B.mains:'Ramasser de la neige');points.textContent='●'.repeat(B.mains)+'○'.repeat(3-B.mains)}
 const montrerHud=v=>{monter();if(boite)boite.hidden=!v;document.body?.classList?.toggle('bataille12',v);if(v)hud()}
 // ---- Chaque image ------------------------------------------------------------------------------------------------
 const place=new T.Object3D()
 B.avancer=d=>{
  if(!B.prete)return;const haute=saisons12.air.sol>.45;if(!B.on){saisons12.montrer(B.fort,'coeur',haute);saisons12.obstacles(B.solides,haute)}
  if(B.on&&(!roam.active||roomNow||saisons12.air.sol<.2||sheet||hypot(here.x,here.z-67)>24)){B.finir(roam.active&&!roomNow&&!sheet);}
  if(B.on){el('#leavePlay',o=>{if(o.hidden)o.hidden=false});B.t+=d;if(B.vise>0)B.vise+=d;if(B.geste>0)B.geste=max(0,B.geste-d);if(B.ramasse>0&&(B.ramasse-=d)<=0){B.ramasse=0;B.mains=3;hud()}if(a.pose!==poseBoule&&!a.pose)a.pose=poseBoule
   if(B.vise>.26){const v=camera.getWorldDirection(new T.Vector3());a.h+=angleDiff(atan2(-v.x,-v.z),a.h)*min(1,d*12)}}
  for(let i=B.balles.length-1;i>=0;i--){const q=B.balles[i];q.t+=d;let mort=false
   for(let k=0;k<3&&!mort;k++){const e=d/3;q.x+=q.vx*e;q.y+=q.vy*e-G9*e*e/2;q.z+=q.vz*e;q.vy-=G9*e;const p=toTown(q.x,q.z),sol=ground(p.x,p.z)
    if(q.y<sol+.05){q.y=sol+.06;eclate(q);if(typeof foulees12==='object'&&foulees12.marque)foulees12.marque(p.x,p.z,q.t*9,'boule',.7);mort=true;break}
    if(q.de!==a&&q.t>.12){const y=q.y-a.floor;if(hypot(q.x-a.x,q.z-a.z)<.44&&y>.05&&y<1.75){eclate(q,atan2(-q.vx,-q.vz));B.recues++;hud();a.cheerful=max(a.cheerful||0,.9);if(typeof jolt==='function')jolt(.10);if(q.de.wave!==undefined)rires(q.de);mort=true;break}}
    for(const j of B.joueurs){const n=j.n;if(n===q.de)continue;const y=q.y-ground(n.x,n.z);if(hypot(p.x-n.x,p.z-n.z)<.40*max(.85,n.size)&&y>.05&&y<1.62*n.size){eclate(q,atan2(-q.vx,-q.vz));rires(n);if(q.de===a){B.touches++;hud();tone(880,1174,.09,'triangle',.05)}n.sursaut=.6;j.boule=false;j.but=null;change(j,'touche',1.25);mort=true;break}}
    if(!mort)for(const s of bonhommes())if(hypot(p.x-s.x,p.z-s.z)<.46*s.s&&q.y<1.7*s.s){eclate(q);mort=true;break}
    if(!mort&&q.y<4.5&&!clearView(p.x,p.z,q.y)){eclate(q);mort=true}
    if(q.t>4)mort=true}
   if(mort)B.balles.splice(i,1)}
  if(B.vue){let i=0;for(const q of B.balles){place.position.set(q.x,q.y,q.z);place.rotation.set(q.t*9,q.t*5,0);place.scale.setScalar(.078);place.updateMatrix();B.vue.setMatrixAt(i++,place.matrix)}if(i||B.vue.count){B.vue.count=i;B.vue.instanceMatrix.needsUpdate=true}B.vue.visible=i>0
   const montre=B.on&&B.vise>.26;B.courbe.visible=montre;if(montre){const v=camera.getWorldDirection(new T.Vector3()),h=atan2(v.x,v.z),L=B.portee(),X=a.x+sin(h)*L,Z=a.z+cos(h)*L,x=a.x-sin(a.h)*.42+cos(a.h)*.24,y=a.floor+1.28,z=a.z-cos(a.h)*.42-sin(a.h)*.24,[vx,vy,vz,T9]=vers(x,y,z,X,a.floor+.5,Z),P=B.courbe.geometry.attributes.position;for(let i=0;i<26;i++){const u=T9*(i+1)/26*1.08;P.setXYZ(i,x+vx*u,max(a.floor+.05,y+vy*u-G9*u*u/2),z+vz*u)}P.needsUpdate=true}}
 }
 // ---- Branchements ---------------------------------------------------------------------------------------------------
 {const f=findAction;findAction=()=>{if(B.on){nearShop=nearDoor=talkTo=guestNear=null;return}f()}}
 if(typeof roam==='object'&&roam.key){const cle=roam.key;roam.key=function(k,...q){if(B.on&&!sheet&&!speech){if(['act','take','hit'].includes(k)){B.tirer();return}if(k==='leave'||k==='menu'&&false){B.finir();return}}return cle.call(this,k,...q)}}
 {const q=quarter;quarter='coeur';works.push(batir);quarter=q}
 let avant=0;listeners.push(name=>{if(name!=='draw')return;const n=horloge12(),d=clamp(n-avant,0,.05);avant=n;if(roam.active||B.on)B.avancer(paused?0:d)})
}
//@@ patinage.js
'use strict'
// Le patinage. La fontaine a gelé et débordé : un anneau de glace fait le tour de la place. On chausse les patins au bord, on se laisse glisser,
// on tourne, on saute, on file sur une jambe ; les voisins s'approchent et applaudissent. On ne tombe pas : la glace pardonne tout.
const patinage12={on:false,x:0,z:0,vx:0,vz:0,phase:0,sorte:'',u:0,tenu:0,faites:0,tour:0,public:[],figures:{pirouette:['Pirouette',1],saut:['Saut tourné',2],double:['Double saut',4],arabesque:['Arabesque',8],boucle:['Le grand tour',16]}}
{
 const P=patinage12,O={x:square.x,z:square.z},R0=4.45,R1=8.0,ouvert=()=>typeof fete12==='object'&&fete12.on&&fete12.posee&&!P.on
 P.lire=()=>{const n=keep.get('patins',0);P.vues=Number.isInteger(n)?n&31:0};P.lire()
 {const q=quarter;quarter='coeur';works.push(()=>{doors.push({id:'patins',name:'Chausser les patins',get x(){return ouvert()?-2.5:-999},z:58.05,facing:PI,reach:1.5,open:()=>P.commencer()})});quarter=q}
 // ---- Les jambes -----------------------------------------------------------------------------------------
 // Une jambe porte et plie, l'autre pousse vers le côté et revient ; pendant une figure, chacune a sa place.
 const marche9=gait,anime9=animate
 gait=function(p,d,X,Z,height,flop){
  if(!p.patine){marche9(p,d,X,Z,height,flop);return}
  const s=P.sorte,u=P.u,v=min(1,hypot(P.vx,P.vz)/4),cy=sin(P.phase);p.pelvis=mix(p.pelvis,0,.2)
  for(const l of p.legs){const {leg,thigh,shin,knee,foot,f}=l,pousse=max(0,cy*f)*v;leg.rotation.y=0;leg.position.set(f*.18,0,0);let ax=f*(.02+.20*pousse),ay=.151+.09*pousse*pousse,az=.02+.30*pousse,rx=.35*pousse
   if(s==='arabesque'&&f<0){ax=f*.02;ay=.151+.52*u;az=.02+.62*u;rx=1.15*u}
   else if(s==='pirouette'&&f<0){ax=f*(-.10)*u;ay=.151+.22*u;az=-.10*u;rx=-.2*u}
   else if((s==='saut'||s==='double')){ax=f*mix(.03,-.055,u);ay=.151+.05*u;az=.03*u;rx=.45*u}
   const hip=V(p.body.position.x*.66,height+.025,p.body.position.z*.72),ank=V(ax,ay,az),axis=ank.clone().sub(hip),bend=V(0,.25,-1).projectOnPlane(axis.clone().normalize()).normalize(),mid=hip.clone().lerp(ank,.5).addScaledVector(bend,Math.sqrt(max(.002,.34**2-axis.lengthSq()/4)))
   knee.position.copy(mid);l.b.knee.position.copy(mid);foot.position.copy(ank);foot.rotation.set(rx,-.12*f*(1+pousse*3),0)
   jamber13(p,l,hip,mid,ank,bend)
   l.px=null;l.swing=null}
 }
 animate=function(p,d){anime9(p,d);if(!p.patine)return;const s=P.sorte,u=P.u,v=min(1,hypot(P.vx,P.vz)/4);p.rig.position.y+=(P.haut||0)-.030*v*(s?0:1);p.body.rotation.x+=s==='arabesque'?.62*u:s?0:.16*v;p.body.rotation.z+=(P.penche||0)}
 const hD=V(),hG=V();function bras12(A9,B9){const s=P.sorte,u=P.u,v=min(1,hypot(P.vx,P.vz)/4),b=sin(P.phase)*.16*v
  if(s==='pirouette'||s==='saut'||s==='double'){hG.set(-.10,mix(.92,s==='pirouette'?1.55:1.0,u),-.22);hD.set(.10,mix(.92,s==='pirouette'?1.55:1.0,u),-.22)}
  else if(s==='arabesque'){hG.set(-.74,1.06,-.14);hD.set(.74,1.06,-.14)}else{hG.set(-.50,.80,-.10-b);hD.set(.50,.80,-.10+b)}
  const k=s?u:.86;A9.lerp(hG,k);B9.lerp(hD,k)}
 // ---- Le public --------------------------------------------------------------------------------------------
 metiers.bravo12=(Q,n,T9)=>{const k=abs(sin(T9*9+(n.graine||0)));mainD(Q,.03+.16*k,1.02,-.30);mainG(Q,-.03-.16*k,1.02,-.30);coudes(Q,.9,-.2,.2);Q.bouche=.45+.3*k;Q.sourcil=.7;Q.py=.014*k;Q.trx=.06}
 {const v0=vieDuJour;vieDuJour=function(n,d){const j=n.public12;if(!j)return v0(n,d)
  if(j.reste>0){j.reste-=d;n.vx=n.vz=0;n.reel=0;if(n.action!=='bravo12'){n.action='bravo12';n.T0=n.T}tourneVers(n,atan2(n.x-here.x,n.z-here.z),d,6);if(j.reste<=0)n.action='marche';return true}
  if(hypot(n.x-j.x,n.z-j.z)>.35&&!(n.bute>.8)){marche(n,j.x,j.z,2.1,d,.3);return true}
  n.vx=n.vz=0;n.reel=0;n.bute=0;tourneVers(n,atan2(n.x-here.x,n.z-here.z),d,4);return true}}
 const reunir=()=>{const L=folk.filter(n=>!n.absent&&n.x>-60&&!n.assis&&!n.keeps&&!n.jeu12&&!n.dedans&&!n.vie?.forge&&!(n.haut>.1)&&n.close<24).sort((p,q)=>p.close-q.close).slice(0,6);P.public=L;L.forEach((n,i)=>{const h=atan2(n.x-O.x,n.z-O.z)+(rand()-.5)*.3;if(n.cause)finit(n.cause);n.public12={x:O.x+sin(h)*(R1+1.15+.3*(i%2)),z:O.z+cos(h)*(R1+1.15+.3*(i%2)),reste:0};n.bute=0})}
 const applaudir=k=>{for(const n of P.public)if(n.public12)n.public12.reste=1.6+rand()*.9+k*.4;for(let i=0;i<10+8*k;i++)later?.(()=>foley(1500+900*rand(),900,.03,.035+.02*k),i*70+rand()*50);if(k>1)cheer(.45)}
 // ---- Commencer, finir ----------------------------------------------------------------------------------------
 P.commencer=()=>{
  if(P.on||pastime||roomNow||!roam.active)return;if(a.ride)dismount(a,true);hush();closeSheet();goal=null;P.on=true;Object.assign(P,{x:here.x,z:here.z,vx:0,vz:0,phase:0,sorte:'',u:0,tenu:0,faites:0,tour:0,entre:0,de:[here.x,here.z],angle:atan2(here.x-O.x,here.z-O.z),haut:0,penche:0,fil:0,clic:false,muet:false,dite:false,serie:new Set()});a.patine=1;a.pose=bras12
  pastime={kind:'patin',label:'Pirouette',time:0,shot:{yaw,zoom:6.2,pitch:.20,k:3,x:0,y:.1,z:0},step:pas,key(k){if(k==='leave')P.finir();else if(k==='act')P.clic=true},end:()=>P.finir()};reunir();say('Touche : une figure. Garde le doigt : une jambe.',4);foley(1900,600,.16,.10);hudKey=''
 }
 P.finir=()=>{if(!P.on)return;P.on=false;a.patine=0;if(a.pose===bras12)a.pose=null;pastime=null;hudKey='';a.v=0;for(const l of a.legs){l.px=null;l.swing=null}
  const h=atan2(here.x-O.x,here.z-O.z),x=O.x+sin(h)*(R1+.75),z=O.z+cos(h)*(R1+.75),w=toWorld(x,z);a.x=w.x;a.z=w.z;here={x,z};a.floor=ground(x,z);for(const n of P.public)delete n.public12;P.public=[];if(roam.active&&P.serie.size){a.cheerful=1.6;say(P.serie.size>1?'Belle glisse : '+P.serie.size+' figures':'Belle glisse',2.6)}}
 // ---- Les figures ---------------------------------------------------------------------------------------------------
 P.figure=k=>{if(P.sorte&&P.sorte!=='arabesque')return;const V9=hypot(P.vx,P.vz);k??=V9<2.1?'pirouette':V9>4.3?'double':'saut';P.sorte=k;P.fil=0;P.u=0;P.h0=a.h;if(k==='pirouette')foley(1400,900,.5,.07);else foley(900,1700,.12,.14);tone(k==='pirouette'?660:523,880,.22,'triangle',.05)}
 const reussie=k=>{const [nom,bit]=P.figures[k];P.serie.add(k);const neuve=!(P.vues&bit);P.vues|=bit;if(neuve)keep.set('patins',P.vues);P.faites++;const tout=P.vues===31&&neuve;say(nom+(tout?' ! Tu connais toutes les figures':neuve?' ! Première fois':' !'),2.2);applaudir(tout?2:P.serie.size>2?1:0)}
 function pas(d){
  const p=pastime;p.time+=d;const c=controls(),dir=c.dir-gateAngle
  // Un appui bref fait une figure au relâcher ; un doigt (ou une touche) qui reste posé garde la jambe levée.
  if(P.clic&&!held){P.clic=false;if(!P.muet&&P.entre===1)P.figure();P.muet=false}
  // On entre sur la glace en trois quarts de seconde.
  if(P.entre<1){P.entre=min(1,P.entre+d/.75);const k=ease(P.entre),r=mix(hypot(P.de[0]-O.x,P.de[1]-O.z),6.6,k);P.x=O.x+sin(P.angle)*r;P.z=O.z+cos(P.angle)*r;if(P.entre===1){P.vx=-sin(P.angle)*.2+cos(P.angle)*1.4;P.vz=-cos(P.angle)*.2-sin(P.angle)*1.4}}
  else{
   const vol=P.sorte==='saut'||P.sorte==='double',f=vol?0:c.strength*5.4*(P.sorte==='pirouette'?.15:P.sorte==='arabesque'?.45:1);P.vx+=-sin(dir)*f*d;P.vz+=-cos(dir)*f*d;const g=Math.exp(-d*(P.sorte==='pirouette'?1.6:P.sorte==='arabesque'?.16:.42));P.vx*=g;P.vz*=g;const v=hypot(P.vx,P.vz);if(v>5.6){P.vx*=5.6/v;P.vz*=5.6/v}
   P.x+=P.vx*d;P.z+=P.vz*d;const dx=P.x-O.x,dz=P.z-O.z,r=hypot(dx,dz)||1,n=[dx/r,dz/r],s=P.vx*n[0]+P.vz*n[1]
   // Au bord, la glace renvoie doucement le long de l'anneau.
   for(const [lim,sens] of [[R1,1],[R0,-1]]){const e=(r-lim)*sens;if(e>-.55&&s*sens>0){const k=min(1,(e+.55)/.55)*min(1,d*14);P.vx-=n[0]*s*k*1.05;P.vz-=n[1]*s*k*1.05}if(e>0){P.x=O.x+n[0]*lim;P.z=O.z+n[1]*lim}}
   // La petite scène, un bonhomme, un banc : on les contourne, comme à pied.
   const q9=settle({x:P.x,z:P.z},.40),mx=q9.x-P.x,mz=q9.z-P.z,ml=hypot(mx,mz);if(ml>.001&&ml<1.5){P.x=q9.x;P.z=q9.z;const u=mx/ml,w9=mz/ml,s9=P.vx*u+P.vz*w9;if(s9<0){P.vx-=u*s9*1.05;P.vz-=w9*s9*1.05}}
   const a9=atan2(P.x-O.x,P.z-O.z),q=angleDiff(a9,P.angle);P.angle=a9;P.tour=v>1.2?P.tour+q:0;if(abs(P.tour)>tau){P.tour=0;if(!P.sorte)reussie('boucle')}
  }
  const v=hypot(P.vx,P.vz),w=toWorld(P.x,P.z);a.x=w.x;a.z=w.z;here={x:P.x,z:P.z};a.floor=ground(P.x,P.z);a.v=0;const cap9=atan2(-P.vx,-P.vz)+gateAngle,vire=angleDiff(cap9,a.h);P.haut=0
  if(!P.sorte||P.sorte==='arabesque'){if(v>.35)a.h+=vire*min(1,d*6);P.phase+=d*(2.2+v*1.15)*(c.strength>.1&&!P.sorte?1:.25);P.penche=mix(P.penche,clamp(-vire*.5,-.24,.24)*min(1,v/2.5),min(1,d*6));if(abs(vire)>.28&&v>2.6&&rand()<d*16)fumees.poussiere?.(a.x,a.floor+.03,a.z,{n:1,v:.7,taille:.16,force:.4,vie:.4,haut:.35,rayon:.10,teinte:[.86,.93,1.]});if(v>1.4&&(P.son=(P.son||0)-d)<0){P.son=.34-.02*v;foley(2600+500*rand(),1500,.20,.012+.006*v)}}
  // Une jambe levée tant que le doigt reste posé.
  P.tenu=held&&P.entre===1&&(!P.sorte||P.sorte==='arabesque')?P.tenu+d:0
  if(P.tenu>.30&&v>.9&&!P.sorte){P.sorte='arabesque';P.u=0;P.fil=0}
  if(P.sorte==='arabesque'){P.muet=held;const tient=held&&v>.7;P.u=clamp(P.u+(tient?d*3.2:-d*3.6));P.fil+=tient?d:0;if(tient&&P.fil>1.25&&!P.dite){P.dite=true;reussie('arabesque')}if(!tient&&P.u<=0){P.sorte='';P.dite=false}}
  else if(P.sorte){P.fil+=d;const k=P.sorte,T9=k==='pirouette'?1.65:k==='double'?.86:.66,x=min(1,P.fil/T9),tours=k==='pirouette'?3:k==='double'?2:1;P.u=ease(min(1,x*5))*ease(min(1,(1-x)*4.5));a.h=P.h0+tours*tau*(x*x*(3-2*x))+(k==='pirouette'?0:angleDiff(cap9,P.h0)*x);if(k!=='pirouette')P.haut=(k==='double'?.92:.62)*4*x*(1-x);if(x===1){a.h=P.h0+(k==='pirouette'?0:angleDiff(cap9,P.h0));P.sorte='';P.haut=0;if(k!=='pirouette'){foley(1300,420,.14,.18);fumees.poussiere?.(a.x,a.floor+.03,a.z,{n:4,v:1.1,taille:.22,force:.45,vie:.5,haut:.4,rayon:.14,teinte:[.86,.93,1.]})}reussie(k)}}
  const nom=v<2.1?'Pirouette':v>4.3?'Double saut':'Saut';if(p.label!==nom){p.label=nom;hudKey=''}
  // La caméra revient derrière le patineur quand aucun doigt ne la tient, et ne tourne pas avec les pirouettes.
  if(v>1.1&&!fingers.size&&(!P.sorte||P.sorte==='arabesque')){const off=angleDiff(a.h,yaw);yaw+=sin(clamp(off,-PI/2,PI/2))*(abs(off)>2.6?0:1)*d*1.25}
  p.shot.yaw=yaw;p.shot.zoom=mix(p.shot.zoom,6.0+v*.22,.05)
 }
 listeners.push(name=>{if((name==='round'||name==='room'||name==='town')&&P.on)P.finir();if(name==='partie')P.lire()})
}
//@@ cadeaux.js
'use strict'
// Les cadeaux de l'hiver qui se portent : la cape d'hiver, le cimier étoile, l'écharpe, et le bonnet du compagnon. Ceux qui se posent chez soi sont dans veillee.js.
// Rien ici ne change un coup : ce sont des choses à porter ou à regarder. Elles attendent derrière les portes du calendrier (calendrier.js).
// Les nouveautés s'ajoutent toujours à la fin des listes : leur rang est écrit dans les codes de chevalier.
const cadeaux12={porte:{echarpe:false,bonnet:false}}
{
 const K=cadeaux12,rouge=0xc22a2f,ivoire=0xf6ead0
 // ---- La cape et le cimier ----------------------------------------------------------------------------------
 wares.cape.items.hiver={name:'Cape d’hiver',gift:'Derrière la douzième porte du calendrier',main:0x1f4a86,second:0xf2f6ff,hem:0xffffff,motif:'semis'}
 wares.cimier.items.etoile={name:'Étoile de l’hiver',gift:'Derrière la dernière porte du calendrier',kind:'etoile',main:0xffc84a,second:0xf4f8ff,glow:.35}
 {const forge0=forgeCrest;forgeCrest=k=>{if(k!=='etoile')return forge0(k);const M=new Smith().on('cimier'),{plumeA:A,plumeB:B,brass:G,gold:O}=hue
  // Huit branches à facettes, quatre longues et quatre courtes, posées dans un nid de givre.
  M.at(0,.46,0,0,()=>{const n=16,P=[...Array(n)].map((_,i)=>{const a9=i*tau/n,r=i%2?.085:i%4?.205:i%8?.30:.37;return [sin(a9)*r,cos(a9)*r]});for(const f of [-1,1])for(let i=0;i<n;i++){const p=P[i],q=P[(i+1)%n];M.patch((u,v)=>{const x=mix(p[0],q[0],u)*v,y=mix(p[1],q[1],u)*v;return [x,y,f*.070*(1-v),i%2?1:.80]},1,1,f*(i%2?1:-1)>0?A:O,{out:[0,0,-f]})}M.ball(0,0,0,.055,.055,.085,B,0,seg(12))})
  M.lathe(0,-.03,0,[[.10,0],[.115,.04],[.055,.09],[.034,.14],[.045,.17],[.030,.20]],G,0,seg(14));for(let i=0;i<9;i++){const a9=i*tau/9;M.ball(.075*sin(a9),.035+.012*(i%2),.075*cos(a9),.040,.032,.040,B,0,seg(7))}return M}}
 // ---- L'écharpe du chevalier ---------------------------------------------------------------------------------
 // Deux tours de laine sous le heaume, un pan sur le plastron, l'autre rejeté sur l'épaule.
 K.donner=(k,vrai=true)=>{K.porte[k]=vrai;K.habiller()}
 const echarpe=()=>{const M=new Mason(),n=22,tour=(r,y,q,c,k)=>M.strand([...Array(n+1)].map((_,i)=>{const h=tau*i/n;return [sin(h)*r*1.12,y+.014*sin(h*3+k)-.030*cos(h),-cos(h)*r]}),u=>q*(1+.07*sin(u*tau*7+k)),c,9,7,{flat:1.2});tour(.262,.535,.070,rouge,0);tour(.250,.605,.056,0xd8453f,2)
  const pan=(L,l,ry)=>{M.strand(L,u=>l*(.86+.18*u),rouge,9,7,{flat:.26});const a9=L.at(-1),b9=L.at(-2),dy=a9[1]-b9[1],dz=a9[2]-b9[2],dx=a9[0]-b9[0];for(const k of [-.55,-.15]){const X=a9[0]+dx*k,Y=a9[1]+dy*k,Z=a9[2]+dz*k;M.box(X,Y,Z,l*2.06,.030,l*.62,ivoire,9,{ry})}for(let i=0;i<6;i++)M.box(a9[0]+(i-2.5)*l*.34*cos(ry),a9[1]-.030,a9[2]-(i-2.5)*l*.34*sin(ry),.014,.066,.014,ivoire,9)}
  pan([[-.115,.545,-.300],[-.135,.44,-.365],[-.150,.32,-.392],[-.160,.19,-.392]],.080,0)
  return M.geometry()}
 // ---- Le bonnet du compagnon -----------------------------------------------------------------------------------
 // À la mesure de sa tête : le sommet du crâne et sa largeur se lisent dans la forme de la bête, entre les oreilles.
 const bonnet=F=>{if(F.bonnet12)return F.bonnet12;const g=F.g,P=g.attributes.position.array,I=g.attributes.skinIndex,W=g.attributes.skinWeight,e=I?.itemSize||4,n9=W?.normalized?255:1,k=F.id.tete,o=F.os[k].rest,L=[];let y=-9,z=0,r=0
  for(let i=0;i<P.length/3;i++){let v=0;for(let j=0;j<e;j++)if(I.array[i*e+j]===k)v+=W.array[i*e+j]/n9;if(v<.6)continue;const q=[P[i*3],P[i*3+1],P[i*3+2]];L.push(q);if(abs(q[0])<.03&&q[1]>y){y=q[1];z=q[2]}}
  for(const q of L)if(q[1]<y-.030&&q[1]>y-.075&&abs(q[2]-z)<.08)r=max(r,abs(q[0]));r=clamp(r||.08,.055,.13);if(y<-8)return F.bonnet12=null
  const M=new Mason(),n=12;M.at(0,y-o.y-.038,z-o.z+.008,0,()=>{M.lathe(0,0,0,[[r*1.02,.012],[r*1.06,.05],[r*.92,.098],[r*.50,.138],[0,.150]],rouge,9,n);M.lathe(0,0,0,[[r*1.03,-.014],[r*1.15,.004],[r*1.15,.032],[r*1.03,.046]],ivoire,9,n);M.ball(.004,.170,0,.034,.032,.034,ivoire,9,7,{bump:.2})},{rz:-.12,rx:.10});return F.bonnet12=M.geometry()}
 K.habiller=()=>{
  if(R.software||typeof a!=='object'||!a?.body)return
  if(K.porte.echarpe&&!K.echarpe){const m=K.echarpe=new T.Mesh(echarpe(),stoneWork??=cityMaterial());m.castShadow=false;m.name='echarpe12';a.body.add(m)}
  if(K.echarpe)K.echarpe.visible=!!K.porte.echarpe
  const B=typeof pals==='object'?pals.get(a)?.bete:null;if(K.bete!==B){K.bonnet?.removeFromParent();K.bonnet=null;K.bete=B}
  if(K.porte.bonnet&&B?.b?.tete&&!K.bonnet){const g=bonnet(B.F);if(g){const m=K.bonnet=new T.Mesh(g,stoneWork??=cityMaterial());m.castShadow=false;m.name='bonnet12';B.b.tete.add(m)}}
  if(K.bonnet)K.bonnet.visible=!!K.porte.bonnet
 }
 // La bête change de robe, l'armure s'enlève : on y regarde deux fois par seconde.
 let vu9=0;listeners.push(name=>{if(name==='draw'&&(K.porte.echarpe||K.porte.bonnet)&&(t-vu9>.5||t<vu9)){vu9=t;K.habiller()}})
}
//@@ calendrier.js
'use strict'
// Le calendrier de l'hiver. Vingt-quatre petites portes sur la façade d'une maison de la place.
// Pendant la fête, chaque duel gagné et chaque service rendu donnent une clé ; une clé ouvre la porte suivante, dans l'ordre, quand on veut.
// Rien n'est caché : une petite fenêtre montre ce que garde chaque porte. Rien n'expire : les clés et les portes attendent d'une année à l'autre,
// et le réglage « Toute l'année » garde la fête ouverte pour finir quand il plaît. Aucun achat n'ouvre une porte.
const calendrier12={clefs:0,ouvertes:0,lieu:{phi:.5,u:0,y:3.34,z:-.80},mots:[
 'La première fournée de l’hiver est pour toi. Souffle dessus : elle sort du four. Perrine',
 'On m’a dit que tu te battais dans la neige. Mets une écharpe, et passe te réchauffer au fournil. Perrine',
 'Ce matin, il y avait des pas de renard jusqu’à ma porte. Je lui ai laissé une miche. Ne le dis à personne. Perrine',
 'La ville est plus gaie depuis que tu y marches. Voilà, c’est dit. Joyeux hiver, chevalier. Perrine'],
 // Ce que garde chaque porte : genre, nom, valeur.
 portes:[['mot','Un mot de Perrine',0],['pieces','20 pièces',20],['objet','Une couronne de houx','couronne12'],['echarpe','Une écharpe de laine'],['pieces','25 pièces',25],['objet','Une guirlande de lampions','guirlande12'],
  ['mot','Un mot de Perrine',1],['bonnet','Un bonnet pour ton compagnon'],['objet','Une grande chaussette','bas12'],['pieces','30 pièces',30],['objet','Des pains d’épices','epices12'],['cape','La cape d’hiver','hiver'],
  ['mot','Un mot de Perrine',2],['objet','Une étoile de paille','paille12'],['pieces','35 pièces',35],['objet','Quatre bougies','bougies12'],['objet','Un traîneau de bois','traineau12'],['pieces','40 pièces',40],
  ['objet','Une boule à neige','boule12'],['mot','Un mot de Perrine',3],['objet','Un bonhomme qui ne fond pas','neige12'],['pieces','60 pièces',60],['objet','Un sapin de fête','sapin12'],['cimier','L’étoile de l’hiver','etoile']]}
{
 const C=calendrier12,N=C.portes.length,entier=(n,m)=>Number.isInteger(n)?clamp(n,0,m):0
 // ---- La sauvegarde ------------------------------------------------------------------------------------
 C.lire=()=>{const s=keep.get('calendrier',null)||{},g=typeof cadeaux12==='object'?cadeaux12.porte:{};C.ouvertes=entier(s.o,N);C.clefs=entier(s.c,N-C.ouvertes);g.echarpe=!!s.e&&C.ouvertes>3;g.bonnet=!!s.b&&C.ouvertes>7;if(typeof cadeaux12==='object')cadeaux12.habiller()
  // Une sauvegarde reprise ailleurs retrouve ce que ses portes ouvertes ont donné à porter.
  if(C.ouvertes>11&&!purse.owned.cape.includes('hiver'))purse.owned.cape.push('hiver');if(C.ouvertes>23&&!purse.owned.cimier.includes('etoile'))purse.owned.cimier.push('etoile');C.peindre3D?.()}
 C.tenir=()=>{const g=typeof cadeaux12==='object'?cadeaux12.porte:{};keep.set('calendrier',{c:C.clefs,o:C.ouvertes,e:g.echarpe?1:0,b:g.bonnet?1:0})}
 C.reste=()=>N-C.ouvertes;C.prete=()=>C.clefs>0&&C.reste()>0
 // ---- Gagner une clé --------------------------------------------------------------------------------------
 // Un duel gagné ou un service rendu, pendant la fête : une clé, jamais plus qu'il ne reste de portes.
 C.gagner=pourquoi=>{if(partie.courante==='visite'||!saisons12.enFete()||C.clefs>=C.reste())return false;C.clefs++;C.tenir();later?.(()=>{if(C.prete())say('Une clé du calendrier de l’hiver est à toi',3.2)},2600);signal('calendrier',{clef:true,pourquoi});C.rafraichir?.();return true}
 listeners.push((name,e)=>{
  if(name==='end'&&e?.win&&!e.draw&&!e.essai)C.gagner('duel')
  if(name==='service')C.gagner('service')
  if(name==='partie'||name==='ready')C.lire()
 })
 // ---- Ouvrir --------------------------------------------------------------------------------------------------
 C.ouvrir=()=>{
  if(!C.prete()||partie.courante==='visite')return null;const i=C.ouvertes,[g,nom,v]=C.portes[i];C.ouvertes++;C.clefs--
  if(g==='pieces'){purse.coins+=v;savePurse()}
  else if(g==='objet'){nid.stock[v]=(nid.stock[v]||0)+1;nidSave()}
  else if(g==='cape'||g==='cimier'){if(!purse.owned[g].includes(v))purse.owned[g].push(v);savePurse()}
  // L'écharpe et le bonnet attendent que l'on touche « Porter » : ce que l'on reçoit ne s'enfile jamais tout seul.
  C.tenir();foley(1500,520,.10,.16);foley(420,200,.16,.10);for(const [k,f] of [523,659,784,1046].entries())later?.(()=>tone(f,f*1.004,.32,'triangle',.05),90+k*85);if(typeof hudKey!=='undefined')hudKey='';C.peindre3D?.(i);signal('calendrier',{porte:i+1});return i
 }
 C.suite=i=>{const [g,nom,v]=C.portes[i];return g==='pieces'?'Dans ta bourse.':g==='objet'?'Dans ta maison, prêt à poser.':g==='cape'?'Dans ta garde-robe, au Fil d’Or et au miroir.':g==='cimier'?'À poser sur ton heaume, chez la heaumière et au miroir.':g==='echarpe'||g==='bonnet'?(p=>g==='echarpe'?p?'Autour de ton cou.':'Bien chaude. Touche « Porter » pour la nouer.':p?'Sur la tête de ton compagnon.':'À la taille de ton compagnon. Touche « Porter » pour le lui mettre.')(typeof cadeaux12==='object'&&cadeaux12.porte[g]):C.mots[v]}
 // ---- Les images des portes --------------------------------------------------------------------------------------
 const S=(d,o='')=>`<path d="${d}" ${o}/>`,rond=(x,y,r,o='')=>`<circle cx="${x}" cy="${y}" r="${r}" ${o}/>`,R9='fill="#c5282d"',V9='fill="#2f6b41"',O9='fill="#f0b43c"',B9='fill="#fbf4e4"',M9='fill="#8a5632"'
 C.dessins={
  mot:S('M7 12h34v25H7z',B9)+S('M7 12l17 14 17-14','fill="none" stroke="#b99a62" stroke-width="2"')+rond(24,29,5.5,R9)+S('M24 26.4l1 2 2.2.3-1.6 1.5.4 2.2-2-1-2 1 .4-2.2-1.6-1.5 2.2-.3z',B9),
  pieces:[[17,31,O9],[31,31,'fill="#e0982a"'],[24,20,'fill="#ffd267"']].map(([x,y,f])=>rond(x,y,10,f)+rond(x,y,7,'fill="none" stroke="#a86a16" stroke-width="1.5"')+S(`M${x-3} ${y+3}v-5l3 2 3-2v5z`,'fill="#a86a16"')).join(''),
  couronne12:rond(24,22,13,'fill="none" stroke="#2f6b41" stroke-width="8"')+rond(24,22,13,'fill="none" stroke="#4f9a5a" stroke-width="3" stroke-dasharray="3 4"')+[[13,15],[35,15],[12,27],[36,27],[24,9]].map(([x,y])=>rond(x,y,2.4,R9)).join('')+S('M24 35l-9-5v10zM24 35l9-5v10zM22 36l-4 9h4l3-8zM26 36l4 9h-4l-3-8z',R9),
  echarpe:S('M10 13c8 6 20 6 28 0l2 8c-9 7-23 7-32 0z',R9)+S('M27 22l9-3 3 22-9 2z','fill="#a81f26"')+S('M29 33l8.6-1.6.5 3-8.6 1.6z',B9)+S('M30 43v4M33 42.5v4M36 42v4','stroke="#fbf4e4" stroke-width="1.6"'),
  guirlande12:S('M3 9q21 16 42 0','fill="none" stroke="#6b4a30" stroke-width="1.8"')+[[10,16,'#e8483f'],[24,20,'#f6b944'],[38,16,'#2f9a6a']].map(([x,y,c])=>S(`M${x-2} ${y-3}h4v2h-4z`,M9)+`<ellipse cx="${x}" cy="${y+7}" rx="6.5" ry="8" fill="${c}"/>`+`<ellipse cx="${x}" cy="${y+7}" rx="2.6" ry="8" fill="#ffffff55"/>`+S(`M${x} ${y+15}v5`,'stroke="#f0b43c" stroke-width="2"')).join(''),
  bonnet:S('M10 33c0-22 28-22 28 0z','fill="#2f6fb4"')+S('M7 31h34v8H7z',B9)+rond(24,11,5,B9)+S('M13 33v4M19 33v4M25 33v4M31 33v4M36 33v4','stroke="#d9cbb0" stroke-width="1.5"'),
  bas12:S('M17 6h15v20c0 4 3 5 6 7 5 3 3 10-3 10H23c-6 0-8-4-7-9z',R9)+S('M15 5h19v8H15z',B9)+S('M17 18h15M17 22h15','stroke="#2f6b41" stroke-width="2.4"')+S('M34 43c5 0 7-7 4-9l-4 3z',B9),
  epices12:S('M24 4a7 7 0 0 1 5 12c2 1 8 2 11 2a4 4 0 0 1 0 8c-3 0-6-.5-8-1 0 5 3 10 6 14a4 4 0 0 1-7 4c-3-4-5-7-7-7s-4 3-7 7a4 4 0 0 1-7-4c3-4 6-9 6-14-2 .5-5 1-8 1a4 4 0 0 1 0-8c3 0 9-1 11-2A7 7 0 0 1 24 4z','fill="#b06a33"')+rond(21,10,1.2,B9)+rond(27,10,1.2,B9)+S('M20.5 13q3.5 2.6 7 0','fill="none" stroke="#fbf4e4" stroke-width="1.3"')+[21,26,31].map(y=>rond(24,y,1.5,R9)).join('')+S('M11 22h4M33 22h4M15 40l3 2M33 40l-3 2','stroke="#fbf4e4" stroke-width="1.5"'),
  hiver:S('M16 6h16l9 34c-11 5-23 5-34 0z','fill="#1f4a86"')+S('M16 6h16l1 5H15z',B9)+S('M7 40c11 5 23 5 34 0l1 4c-12 5-24 5-36 0z',B9)+[[17,20],[27,17],[22,28],[32,27],[14,33],[27,36]].map(([x,y])=>S(`M${x} ${y-3}l1 2 2 1-2 1-1 2-1-2-2-1 2-1z`,B9)).join(''),
  paille12:[0,45,90,135].map(r=>`<g transform="rotate(${r} 24 24)">`+S('M22 4h1.3v40H22zM24.7 4H26v40h-1.3z','fill="#e3b94e"')+'</g>').join('')+rond(24,24,4,R9),
  bougies12:S('M6 36q18 12 36 0v6q-18 8-36 0z',V9)+[[12,18],[20,15],[28,15],[36,18]].map(([x,y],i)=>S(`M${x-2.5} ${y}h5v20h-5z`,i%2?B9:R9)+S(`M${x} ${y-9}q4 5 0 8q-4-3 0-8z`,'fill="#ffb43a"')).join(''),
  traineau12:S('M8 24h30v5H8zM8 31h30v4H8z',M9)+S('M4 12q-3 28 6 28h28q6 0 6-5','fill="none" stroke="#c5282d" stroke-width="3.2"')+S('M14 26v14M32 26v14','stroke="#8a5632" stroke-width="3"')+S('M18 12h12v12H18z',V9)+S('M23 12h2v12h-2zM18 17h12v2H18z',O9),
  boule12:rond(24,21,16,'fill="#cfe6f5"')+S('M9.5 27q14.5-6 29 0a16 16 0 0 1-29 0z',B9)+S('M19 26v-7l5-5 5 5v7z','fill="#e0a86a"')+S('M17 20l7-8 7 8z',R9)+[[15,14],[33,13],[30,8],[18,8],[13,20],[35,20]].map(([x,y])=>rond(x,y,1.3,'fill="#fff"')).join('')+S('M12 37h24l3 7H9z',M9)+S('M13 12q4-6 9-7','fill="none" stroke="#fff" stroke-width="2"'),
  neige12:rond(24,34,11,B9)+rond(24,18,8,B9)+S('M15 13c0-12 18-12 18 0z',R9)+S('M14 11h20v4H14z','fill="#efe0c2"')+rond(24,4,2.6,'fill="#efe0c2"')+rond(21,18,1.1,'fill="#33261d"')+rond(27,18,1.1,'fill="#33261d"')+S('M24 20l6 2-6 1z','fill="#f0842c"')+S('M16 24h16v4H16z',R9)+S('M12 32L4 26M36 32l8-6','stroke="#6b4a30" stroke-width="1.8"'),
  sapin12:S('M24 5l10 13h-5l8 10h-6l8 11H9l8-11h-6l8-10h-5z',V9)+S('M21 39h6v6h-6z',M9)+[[20,17,'#f0b43c'],[27,22,'#c5282d'],[19,28,'#c5282d'],[29,33,'#f0b43c'],[17,36,'#3f7fc4']].map(([x,y,c])=>rond(x,y,2.2,`fill="${c}"`)).join('')+S('M24 1l1.5 3 3.3.4-2.4 2.2.6 3.3-3-1.6-3 1.6.6-3.3-2.4-2.2 3.3-.4z',O9),
  etoile:S('M24 3l4 14 14-6-8 13 12 8-15 1 1 13-8-10-8 10 1-13-15-1 12-8-8-13 14 6z',O9)+S('M24 3l4 14 14-6-8 13 12 8-15 1 1 13-8-10z','fill="#ffd97a"')+rond(24,24,4,B9)}
 C.dessin=i=>{const [g,,v]=C.portes[i];return `<svg viewBox="0 0 48 48" aria-hidden="true">${C.dessins[typeof v==='string'?v:g]||''}</svg>`}
 // ---- La page : au menu et devant la façade, la même ----------------------------------------------------------------
 C.page=()=>{
  if(typeof document.createElement!=='function')return null;const boite=make('div','calendrier12'),mur=make('div','mur12'),dit=make('p','dit12'),pied=make('div','pied12');let vue=min(C.ouvertes,N-1),vient=-1;dit.setAttribute?.('role','status')
  const peindre=()=>{
   const n=C.clefs;mur.replaceChildren(...C.portes.map(([g,nom],i)=>{const o=i<C.ouvertes,ici=i===C.ouvertes&&n>0,b=make('button','porte12 ton12-'+(i+Math.floor(i/8))%4+(o?' ouverte12':'')+(ici?' prete12':'')+(i===vue?' vue12':'')+(i===vient?' vient12':''));b.type='button';b.setAttribute('aria-label',`Porte ${i+1}, ${nom}. ${o?'Ouverte':ici?'Prête à s’ouvrir':'Fermée'}`);b.innerHTML=`<span class="niche12">${C.dessin(i)}</span><span class="vantail12"><b>${i+1}</b><i>${C.dessin(i)}</i></span>`
    b.onclick=()=>{vue=i;vient=-1;if(ici){vient=C.ouvrir();if(typeof vient!=='number')vient=-1}else foley(700,420,.05,.06);peindre()};return b}))
   const [g,nom]=C.portes[vue],o=vue<C.ouvertes,avant=vue-C.ouvertes;dit.replaceChildren(make('strong','',`${vue+1} · ${nom}`),make('span','',o?C.suite(vue):avant===0&&n>0?'Cette porte est prête : touche-la.':avant<n?'Ta clé l’ouvrira juste après.':`Encore ${avant-n+1} ${avant-n?'victoires ou services':'victoire ou service'} pendant la fête.`))
   pied.replaceChildren(make('span','clefs12',C.reste()?`${n} clé${n>1?'s':''} · ${C.ouvertes} porte${C.ouvertes>1?'s':''} sur ${N}`:'Les vingt-quatre portes sont ouvertes'))
   if(o&&(g==='echarpe'||g==='bonnet')&&typeof cadeaux12==='object'){const p=cadeaux12.porte,b=make('button','porter12',p[g]?'Ranger':'Porter');b.type='button';b.onclick=()=>{cadeaux12.donner(g,!p[g]);C.tenir();foley(800,500,.06,.08);peindre()};pied.append(b)}
   else if(o&&g==='mot'&&typeof courrier12==='object'&&roam.active&&!$('#menu').open&&courrier12.etat.l['hiver'+(C.portes[vue][2]+1)]){const b=make('button','porter12','Lire la lettre');b.type='button';b.onclick=()=>courrier12.ouvrir('hiver'+(C.portes[vue][2]+1),{relire:true,retour:()=>C.regarder()});pied.append(b)} // courrier.js : le même mot, de sa main
   else if(C.prete()){const b=make('button','porter12 or12',`Ouvrir la porte ${C.ouvertes+1}`);b.type='button';b.onclick=()=>{vue=C.ouvertes;vient=C.ouvrir()??-1;peindre()};pied.append(b)}
  }
  peindre();const regle=make('p','regle12',saisons12.enFete()?'Chaque duel gagné et chaque service rendu donnent une clé. Rien ne presse : tout reste là.':'Les clés se gagnent pendant la fête de l’hiver. Tu peux la garder toute l’année dans les Réglages.');boite.append(regle,dit,pied,mur);C.rafraichir=()=>{if(boite.isConnected)peindre()};return boite
 }

 // ---- La façade ------------------------------------------------------------------------------------------------------
 // Une loge de bois accrochée au premier étage de la maison de brique, sous un petit toit chargé de neige : on voit de toute la place ses portes s'ouvrir une à une.
 // Les chiffres et les images sont peints une fois sur une seule toile ; seules quarante-huit cartes changent de place quand une porte s'ouvre.
 const L12=4.24,H12=1.74,NX=8,NY=3,PX=L12/NX,PY=H12/NY,cx=i=>L12/2-PX*(i%NX+.5),cy=i=>H12-PY*(Math.floor(i/NX)+.5) // vu de face, la première porte est en haut à gauche
 const tracer=(g,texte,x,y,k)=>{g.save();g.translate(x,y);g.scale(k,k);const lire=(q,n)=>q.match(new RegExp('(?:^|\\s)'+n+'="([^"]*)"'))?.[1];for(const [,fin,nom,q] of texte.matchAll(/<(\/?)(path|circle|ellipse|g)([^>]*)>/g)){if(nom==='g'){if(fin)g.restore();else{g.save();const r=lire(q,'transform')?.match(/rotate\(([\d.]+) ([\d.]+) ([\d.]+)\)/);if(r){g.translate(+r[2],+r[3]);g.rotate(r[1]*PI/180);g.translate(-r[2],-r[3])}}continue}
   const f=lire(q,'fill')??'#000',t9=lire(q,'stroke');let c;if(nom==='path')c=new Path2D(lire(q,'d'));else{c=new Path2D();const X=+lire(q,'cx'),Y=+lire(q,'cy');nom==='circle'?c.arc(X,Y,+lire(q,'r'),0,tau):c.ellipse(X,Y,+lire(q,'rx'),+lire(q,'ry'),0,0,tau)}
   if(f!=='none'){g.fillStyle=f;g.fill(c)}if(t9){g.strokeStyle=t9;g.lineWidth=+(lire(q,'stroke-width')||1);const p=lire(q,'stroke-dasharray');g.setLineDash?.(p?p.split(' ').map(Number):[]);g.stroke(c)}}g.restore()}
 const peindre=()=>{const c=document.createElement('canvas'),w=128,h=140;c.width=w*NX*2;c.height=h*NY;const g=c.getContext('2d');if(!g||typeof Path2D!=='function')return null;const fonds=[['#2f6b4a','#1d4730'],['#b5342f','#771e1d'],['#2b5a93','#1b3a62'],['#c98f33','#8b5e20']]
  for(let i=0;i<N;i++){const x=i%NX*w,y=Math.floor(i/NX)*h,[a9,b9]=fonds[(i+Math.floor(i/NX))%4],G=g.createLinearGradient(x,y,x+w,y+h);G.addColorStop(0,a9);G.addColorStop(1,b9);g.fillStyle=G;g.fillRect(x,y,w,h);g.strokeStyle='#f0d9a0';g.lineWidth=4;g.strokeRect(x+7,y+7,w-14,h-14);g.fillStyle='#00000030';for(let k=1;k<4;k++)g.fillRect(x+k*w/4-1,y+9,2,h-18)
   const r=g.createRadialGradient(x+w/2,y+46,4,x+w/2,y+48,34);r.addColorStop(0,'#ffe6ac');r.addColorStop(1,'#c77a32');g.fillStyle=r;g.beginPath();g.arc(x+w/2,y+48,33,0,tau);g.fill();g.strokeStyle='#f6e3b4';g.lineWidth=5;g.stroke();tracer(g,C.dessin(i),x+w/2-24,y+24,1)
   g.fillStyle='#fdf3da';g.font='bold 42px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(String(i+1),x+w/2,y+h-31)
   const X=x+w*NX,q=g.createRadialGradient(X+w/2,y+h*.42,8,X+w/2,y+h*.46,h*.62);q.addColorStop(0,'#ffe9b4');q.addColorStop(.6,'#e8a145');q.addColorStop(1,'#6e3614');g.fillStyle=q;g.fillRect(X,y,w,h);tracer(g,C.dessin(i),X+w/2-46,y+h/2-46,1.92)}
  const t9=new T.CanvasTexture(c);t9.colorSpace=T.SRGBColorSpace;t9.anisotropy=min(8,R.capabilities.getMaxAnisotropy?.()||1);return t9}
 let cartes=null;const vole=new Float32Array(N)
 C.peindre3D=()=>{
  if(!cartes)return;const P=cartes.geometry.attributes.position,Q=cartes.geometry.attributes.normal;for(let i=0;i<N;i++){const X=cx(i),Y=cy(i),w=PX*.43,h=PY*.43,a9=vole[i]*1.92,c=cos(a9),s=sin(a9),k=i*4 // la charnière est à gauche, vue de face
   for(let j=0;j<4;j++){const u=j===0||j===3?0:1,v=j<2?-1:1;P.setXYZ(k+j,X+w-u*2*w*c,Y+v*h,-.052-u*2*w*s);Q.setXYZ(k+j,s,0,-c);const n=(N+i)*4+j;P.setXYZ(n,X+w-u*2*w,Y+v*h,-.018);Q.setXYZ(n,0,0,-1)}}
  P.needsUpdate=Q.needsUpdate=true}
 const bois12=M=>{const c=0x6d4226,d=0x7b4c2c,mur=.56,X=L12/2+.09,H9=H12+.10,F9=.60 // mur : ce qui sépare les portes de la façade
  M.box(0,H12/2,mur/2-.01,L12+.12,H12+.12,mur,c,11,{skip:'b'});for(const s of [-1,1]){M.box(s*X,H12/2,-.035,.13,H12+.30,.13,d,3);M.lathe(s*X,H12+.15,-.035,[[.05,0],[.075,.04],[.045,.10],[0,.17]],brass,0,7)}for(const y of [-.09,H12+.07])M.box(0,y,-.035,L12+.18,.13,.13,d,3)
  M.at(0,0,mur,0,()=>{for(const x of [-1,-.34,.34,1])craft.corbeau(M,x*(L12/2-.08),-.14,mur+.02,.50,.13,d)})
  for(let i=1;i<NX;i++)M.box(L12/2-PX*i,H12/2,-.024,.035,H12,.05,d,3,{skip:'btu'});for(let j=1;j<NY;j++)M.box(0,PY*j,-.024,L12,.035,.05,d,3,{skip:'blr'})
  // Le fronton, son étoile, deux pans de planches et leur charge de neige.
  craft.face(M,[[-X,H9,-.02],[X,H9,-.02],[0,H9+F9-.03,-.02]],[0,0,-1],c,11);M.at(0,H9+.25,-.035,0,()=>{const P=[...Array(10)].map((_,i)=>{const a9=i*PI/5,r=i%2?.075:.18;return [sin(a9)*r,cos(a9)*r,0]});for(let i=0;i<10;i++)M.sheet([[0,0,-.05],P[i],P[(i+1)%10]],i%2?0xffd978:0xf0b440,0,{single:true,glow:.5})})
  const q9=atan2(F9,X+.22),l9=hypot(X+.22,F9);for(const s of [-1,1]){M.box(s*(X+.22)/2,H9+F9/2,mur/2-.18,l9+.03,.055,mur+.36,0x8a5a36,3,{rz:-s*q9});const pts=[];for(let i=0;i<=7;i++){const u=i/7;pts.push([s*mix(-.02,X+.25,u),H9+mix(F9,0,u)+.075+.010*sin(i*2.1+s),mur/2-.19])}M.strand(pts,u=>u>.99?.20:.47+.02*sin(u*9+s),0xe9eef6,0,8,{flat:.19})}
  for(let i=0;i<17;i++){const u=(i+.5)/17,x=mix(-L12/2,L12/2,u);M.ball(x,H12+.075-.10*sin(PI*((u*4)%1)),-.115,.14,.052,.055,i%2?0x2f6a3c:0x3a7446,6,5,{bump:.14,rz:(i%3-1)*.3})}for(let i=0;i<5;i++){const x=mix(-L12/2,L12/2,i/4);for(const f of [-1,1])M.ball(x+f*.055,H12+.085,-.165,.056,.036,.02,0xc22a2f,9,4,{rz:f*.5});M.ball(x,H12+.085,-.18,.024,.024,.018,0xd8383a,9,4)}
  for(const s of [-1,1]){M.box(s*X,H12+.02,-.20,.035,.035,.24,iron,0);craft.lampBody(M,s*X,H12-.24,-.31,.72);const p=M.point(s*X*.6,H12-.2,-.5);fete12.feux.push([p.x,p.y,p.z,.8]);const q=M.point(s*X,H12-.26,-.31);fete12.halos.push([q.x,q.y,q.z,.8,0xffc36a])}}
 // Le bois se bâtit avec les étals de la fête (fete.js) : un seul appel de dessin pour tous.
 C.bois=M=>{const {phi,u,y,z=0}=C.lieu,n=lamps.length;M.at((square.r+.9+z)*sin(phi)+u*cos(phi),y,square.z+(square.r+.9+z)*cos(phi)-u*sin(phi),phi,()=>bois12(M));lamps.length=n}
 C.batir=()=>{
  const {phi,u,y,z=0}=C.lieu;C.pret=true
  if(!R.software&&typeof document.createElement==='function'){const t9=peindre();if(t9){const g=new T.BufferGeometry(),U=new Float32Array(N*16),I=[];for(let i=0;i<N*2;i++){const f=i<N?0:1,k=i%N,x=(k%NX+f*NX)/(NX*2),y9=1-(Math.floor(k/NX)+1)/NY,e=.0012;U.set([x+e,y9+e*2,x+1/(NX*2)-e,y9+e*2,x+1/(NX*2)-e,y9+1/NY-e*2,x+e,y9+1/NY-e*2],i*8);const o=i*4;I.push(o,o+1,o+2,o,o+2,o+3)}
   g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*24),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(N*24),3));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(I);cartes=new T.Mesh(g,new T.MeshLambertMaterial({map:t9,emissiveMap:t9,emissive:0xffffff,emissiveIntensity:.12,side:T.DoubleSide}));cartes.frustumCulled=false;cartes.name='portes12';cartes.userData.q='sans12';cartes.visible=false;const w=[(square.r+.9+z)*sin(phi)+u*cos(phi),y,square.z+(square.r+.9+z)*cos(phi)-u*sin(phi)];cartes.position.set(...w);cartes.rotation.y=phi;town.add(cartes);C.cartes=cartes;for(let i=0;i<C.ouvertes;i++)vole[i]=1;C.peindre3D()}}
  const p={x:(square.r-1.35)*sin(phi)+u*cos(phi),z:square.z+(square.r-1.35)*cos(phi)-u*sin(phi)};doors.push({id:'calendrier',name:'Le calendrier de l’hiver',get x(){return C.la?p.x:-999},z:p.z,facing:phi,reach:1.9,open(){C.regarder()}});C.place=p}
 C.regarder=()=>openSheet({id:'calendrier',name:'Le calendrier de l’hiver',who:'Perrine l’a peint cet automne',tabs:['calendrier'],say:C.prete()?'Tu as une clé. À toi d’ouvrir !':'Chaque porte attendra le temps qu’il faudra.',facing:C.lieu.phi})
 {const q=quarter;quarter='coeur';works.push(()=>C.batir());quarter=q}
 listeners.push(name=>{if(name!=='draw'||!C.pret)return;const v=C.la=typeof fete12==='object'&&fete12.on&&fete12.posee;saisons12.montrer(cartes,'coeur',v);if(!v||!cartes||!roam.active)return
  cartes.material.emissiveIntensity=.10+.62*airs.uGlow.value;let bouge=false;for(let i=0;i<N;i++){const b=i<C.ouvertes?1:0;if(abs(vole[i]-b)>.002){vole[i]=mix(vole[i],b,.09);bouge=true}else vole[i]=b}if(bouge)C.peindre3D()})
 if(typeof accueil==='object'){accueil.vues.calendrier={titre:'Le calendrier de l’hiver',corps(){return C.page()||make('div')}};accueil.medailles.push(['calendrier','Calendrier'])}
 if(typeof panes==='object')panes.calendrier=body=>{body.className='pane calendrier';const p=C.page();if(p)body.replaceChildren?.(p)}
 if(typeof partie==='object'&&partie.volet)partie.volet('calendrier',()=>C.lire(),()=>C.tenir())
 if(typeof visite==='object'&&visite.sujets){visite.sujets.add('calendrier');visite.etapes?.push(()=>typeof fete12==='object'&&fete12.on?[{titre:'La fête de l’hiver',sous:C.ouvertes?C.ouvertes+(C.ouvertes>1?' portes ouvertes au calendrier':' porte ouverte au calendrier'):'Le grand sapin de la place',t:5.4,lieu:{x:5.4,z:63.4,h:-.5},geste:'salut',oeil:u=>[mix(-2.5,.8,u),mix(1.9,3.2,u),mix(58.5,60.5,u)],but:u=>[mix(6.5,9.1,u),mix(1.6,4.2,u),mix(68,72.5,u)]}]:[])}
 // La partie d'essai a toutes ses clés.
 if(typeof depart==='object'&&depart.quand)depart.quand(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{C.clefs=C.reste();C.tenir()})})
 C.lire()
}
//@@ regals.js
'use strict'
// Les régals et les voix de la fête : pains d'épices, cornets de châtaignes et chaud d'épices sans alcool aux trois étals, avec leurs marchands ;
// un petit chœur près du sapin quand le soir tombe ; et ce que les habitants disent du temps qu'il fait. Rien de tout cela ne sert en duel.
const regals12={marchands:['nanon','gaspard','oriane'],choeur:[],chant:null,attente:6}
{
 const G=regals12,A=saisons12.air,fete=()=>typeof fete12==='object'&&fete12.on&&fete12.posee
 // ---- À goûter ------------------------------------------------------------------------------------------
 Object.assign(foods,{
  bonhomme12:{name:'Bonhomme d’épices',price:4,at:'epices12',pep:1.1,last:55,word:'On commence toujours par les pieds. Ou par la tête. Jamais par le milieu.',make:M=>craft.epice12(M,0,-.09,0,1.5)},
  coeur12:{name:'Cœur au miel',price:4,at:'epices12',pep:1.1,last:55,word:'À offrir. Ou pas.',make:M=>craft.epice12(M,0,0,0,1.7,0,'coeur')},
  orge12:{name:'Sucre d’orge',price:2,at:'epices12',pep:1.08,last:45,word:'Il dure trois tours de fontaine.',make:M=>craft.orge12(M,0,-.13,0,1.35)},
  marrons12:{name:'Cornet de châtaignes',price:3,at:'marrons12',pep:1.1,last:60,word:'Ça réchauffe d’abord les mains.',make:M=>{M.lathe(0,-.13,0,[[0,0],[.075,.17]],0xf2e3c2,0,9);for(let i=0;i<7;i++)M.ball(.036*sin(i*2.4),.045+.014*(i%3),.036*cos(i*2.4),.030,.024,.028,i%2?0x6a341c:0x55280f,0,7,{ry:i})}},
  chaud12:{name:'Chaud d’épices',price:4,at:'chaud12',pep:1.1,last:60,drink:0x7a1f2c,word:'Raisin, orange, cannelle et girofle. Sans alcool, avec des moustaches.',make:M=>{craft.cup(M,0x9a4a34,0x7a1f2c);M.lathe(.02,.037,.01,[[.030,0],[.029,.006],[0,.007]],0xf08a2a,0,9);M.strand([[-.03,.02,-.02],[-.06,.13,-.05]],()=>.007,0x8a4a22,3,5)}},
  lait12:{name:'Lait chaud au miel',price:3,at:'chaud12',pep:1.08,last:60,drink:0xf6ecd8,word:'Pour les gorges qui ont trop chanté.',make:M=>craft.cup(M,0x6d7f8a,0xf6ecd8)}
 })
 const etals={epices:{id:'fete-epices',name:'Pains d’épices de Nanon',who:'Nanon, pain d’épices',seller:'nanon',at:'epices12',say:'Celui-là a un sourire de travers. Il est meilleur, tu verras.'},
  marrons:{id:'fete-marrons',name:'Châtaignes grillées',who:'Gaspard, marron chaud',seller:'gaspard',at:'marrons12',say:'Chaud, chaud ! Souffle avant, chevalier.'},
  chaud:{id:'fete-chaud',name:'Au Chaudron d’épices',who:'Oriane, chaud d’épices',seller:'oriane',at:'chaud12',say:'Une louche contre le froid, une louche pour la chance.'}}
 for(const [k,o] of Object.entries(etals)){const E=()=>fete()?fete12.etals.find(e=>e.genre===k):null;doors.push({id:o.id,name:o.name,get x(){return E()?.client.x??-999},get z(){return E()?.client.z??0},facing:0,reach:1.7,open(){const e=E();if(e)openSheet({...o,tabs:['gourmandises'],facing:e.phi})}})}
 // ---- Les marchands ----------------------------------------------------------------------------------------
 // Ils arrivent avec la fête et repartent avec elle ; derrière leur comptoir, ils attendent, font signe et tapent du pied contre le froid.
 if(!R.software&&layered){
  const [s0,s1,s2]=[skins[1],skins[3],skins[0]];const neufs=[
   {id:'nanon',name:'Nanon',job:'pain d’épices',at:[-300,-300],turn:0,do:'attend',spec:{skin:s0,hair:hairs[3],style:'chignon',top:0xb5342f,robe:0x8a2a2c,apron:0xfdf4e2,trim:0xf6ead0,hat:'fichu',hatColor:0xf6ead0,laugh:true},lines:['Un cœur pour quelqu’un, un bonhomme pour toi.','Le miel vient des ruches du moulin. Les abeilles dorment, chut.']},
   {id:'gaspard',name:'Gaspard',job:'marron chaud',at:[-300,-300],turn:0,do:'attend',spec:{skin:s1,hair:hairs[4],style:'court',beard:'pleine',top:0x2f6b4a,low:0x4a3a33,apron:0x5a3a2c,hat:'bonnet',hatColor:0xc22a2f,scarf:0xf0b43c,belly:.06},lines:['Écoute-les craquer. C’est leur façon de dire oui.','Le secret, c’est la fente. Sinon : boum.']},
   {id:'oriane',name:'Oriane',job:'chaud d’épices',at:[-300,-300],turn:0,do:'attend',spec:{skin:s2,hair:hairs[6],style:'tresses',top:0x7a2a4c,robe:0x4a2a5a,apron:0xf4d9a0,trim:0xf4d9a0,shawl:true,cape:0xe0a03a,laugh:true},lines:['Il n’y a pas une goutte d’alcool là-dedans. Rien que du raisin et du courage.','Regarde la vapeur : elle fait des dragons.']}]
  // Leurs habits de fête : Nanon en charlotte et corsage lacé, un bonhomme dans la poche ; Gaspard sous son bonnet rouge, le cornet à la ceinture ; Oriane couronnée de houx.
  Object.assign(mises,{
   nanon:{taille:[1.12,.93],port:{urx:.02,trx:.03,sourcil:.3},spec:{style:'rien',hat:null,hair:0xb5482a,top:0xb5342f,coupe:'corsage',c2:0xf6d070,c3:0xfdf8ee,robe:0x8a2a2c,basque:'semis',b2:0xfdf4e2,b3:0xf6d070,jupon:0xfdf8ee,sleeves:0xfdf8ee,brasNus:true,trim:0xf6d070,col:'rabat',colC:0xffffff,apron:0xfdf4e2,a2:0xb5342f,bavette:false,belly:.05,belt:0x5a1c1e,fard:1,iris:0x5a7a3a,laugh:undefined}},
   gaspard:{taille:[1.16,.98],port:{urx:-.03,sourcil:.2},spec:{style:'rien',top:0x2f6b4a,coupe:'matelas',c2:0x3f8560,c3:0xf0c04a,basque:'plis',b3:0xf0c04a,manche:'revers',m2:0xf0c04a,m3:0x24523a,low:0x4a3a33,apron:0x6a4028,a2:0x3a2218,tissu7:'cuir',trim:0xf6ead0,scarf:0xf0b43c,belly:.08,boots:true,belt:0x3a2218,iris:0x5a3a22}},
   oriane:{taille:[.96,1.03],port:{urx:.04,trz:.04,sourcil:.3},spec:{style:'rien',hair:0xe8cf8a,top:0x7a2a4c,coupe:'corsage',c2:0xf0c04a,c3:0xfdf6ea,robe:0x4a2a5a,basque:'brode',b2:0xf0c04a,b3:0xe8a0c0,plis:13,sleeves:0xfdf6ea,manche:'galon',m2:0x7a2a4c,m3:0xf0c04a,trim:0xf0c04a,col:'rabat',colC:0xfdf6ea,apron:0xf4d9a0,a2:0x7a2a4c,bavette:false,shawl:undefined,cape:undefined,belt:0x3a1c4a,iris:0x4a7ab0,laugh:undefined}}})
  Object.assign(parures,{
   nanon(M,os){os('tete');minois19.charlotte(M,0xfffaf0,{ruban:0xb5342f});os('buste');bouffe5(M,os,0xfdf8ee,.118,0xb5342f);os('bassin');poche5(M,.12,.44,-.33,.15,.13,0xb5342f);M.at(.12,.53,-.345,0,()=>{const b=0xb8722e,g=0xfff2dc;M.ball(0,.04,0,.036,.036,.014,b,0,10);M.ball(0,-.012,0,.034,.036,.013,b,0,10);for(const f of [-1,1]){M.ball(f*.036,.0,0,.022,.013,.011,b,0,8,{rz:f*.5});M.ball(f*.013,.048,-.013,.0045,.0045,.003,g,0,5)}M.ball(0,-.006,-.013,.0045,.0045,.003,g,0,5);M.strand([[-.016,.030,-.0145],[0,.024,-.0155],[.016,.030,-.0145]],()=>.0028,g,0,4)},{rz:.12})},
   gaspard(M,os){os('bassin');M.at(-.25,.47,-.17,0,()=>{M.lathe(0,-.10,0,[[.006,0],[.050,.12],[.054,.13],[.046,.128]],0xf2e6c8,3,12);for(let i=0;i<7;i++){const v=i*2.1,r=i?.024:0;M.ball(r*sin(v),.045+.012*(i%2),r*cos(v),.019,.017,.019,i%3?0x5a2a16:0x7a3f20,0,7)}},{rz:.18});gantelet5(M,os,-1,0x5a3a22)},
   oriane(M,os){os('tete');minois19.houx(M);os('buste');bouffe5(M,os,0xfdf6ea,.116,0x7a2a4c,0xf0c04a);cape7(M,0xe0a03a,{long:.62,arc:1.0,n:7,doublure:0x7a2a4c});os('bassin');M.at(.27,.50,-.05,0,()=>{M.lathe(0,-.05,0,[[0,0],[.042,.004],[.050,.04],[.040,.075],[.034,.072]],0xb8763a,0,12);M.strand([[.03,.0,-.02],[.075,.0,-.045],[.07,-.03,-.04],[.034,-.035,-.02]],()=>.007,0xb8763a,0,5)})}})
  const q=quarter;quarter='peuple';for(const c of neufs){citizens.push(c);works.push(()=>{const n=naitre(c);n.fete12=true;n.absent=true})}quarter=q
  metiers.froid12=(Q,n,T9)=>{const k=sin(T9*7);mainG(Q,-.05,.92+.02*k,-.28);mainD(Q,.05,.92-.02*k,-.28);coudes(Q,.8,-.3,.3);Q.py=.010*abs(k);Q.pgy=max(0,sin(T9*5))*.045;Q.pdy=max(0,-sin(T9*5))*.045;Q.sourcil=.5}
  metiers.hele12=(Q,n,T9)=>{mainD(Q,.42,1.42+.07*sin(T9*8),-.12);coudes(Q,.8,-.1,.4);mainG(Q,-.16,1.10,-.26);Q.bouche=.5+.35*abs(sin(T9*6));Q.trx=.06}
  const v0=vieDuJour;vieDuJour=function(n,d){if(!n.fete12)return v0(n,d);const genre=['epices','marrons','chaud'][G.marchands.indexOf(n.id)],e=fete()?fete12.etals.find(o=>o.genre===genre):null
   n.absent=!e;if(!e){n.x=-300;n.z=-300;return true}if(abs(n.x-e.marchand.x)>.01||abs(n.z-e.marchand.z)>.01){n.x=e.marchand.x;n.z=e.marchand.z;n.h=e.phi;n.voile=1}
   n.vx=n.vz=0;n.reel=0;n.fixe=true;n.turn=e.phi;n.fin-=d;if(n.fin<=0){const k=n.action==='froid12'||n.action==='hele12'?'repos':n.close<11&&rand()<.5?'hele12':'froid12';n.action=k;n.T0=n.T;n.fin=k==='repos'?3+rand()*4:1.8+rand()*1.6}
   if(n.close<4&&n.wave<=0&&!n.vuJ){n.vuJ=t;n.wave=1.5}if(n.close>9)n.vuJ=0;tourneVers(n,n.close<5?n.turn+clamp(angleDiff(atan2(n.x-here.x,n.z-here.z),n.turn),-.6,.6):n.turn,d,4);return true}
  overCounter.add('nanon');overCounter.add('gaspard');overCounter.add('oriane')
 }
 // ---- Le petit chœur ------------------------------------------------------------------------------------------
 // Un air à trois voix, écrit pour Heaumebourg. Trois habitants se rangent près du sapin, un livret à la main, et chantent quand la nuit vient.
 const air=[[62,1],[67,1],[69,1],[71,2],[69,1],[67,2],[64,1],[62,3],[62,1],[67,1],[69,1],[71,2],[74,1],[69,3],[0,1],[71,1],[72,1],[74,1],[76,2],[74,1],[71,2],[67,1],[69,3],[62,1],[67,1],[69,1],[71,2],[69,1],[66,1],[67,1],[64,1],[67,4]]
 const tierce=m=>{const g=[62,64,66,67,69,71,72,74,76],i=g.indexOf(m);return i<2?m-5:g[i-2]},basse=[43,43,48,50,43,43,50,43,48,43,50,43,50,43]
 metiers.chante12=(Q,n,T9)=>{const k=sin(T9*2.6+(n.graine||0));mainG(Q,-.09,.93,-.31);mainD(Q,.09,.93,-.31);coudes(Q,.8,-.35,.35);Q.trx=.10+.06*k;Q.bouche=G.chant?.35+.45*abs(sin(T9*4.1+(n.graine||0))):.05;Q.sourcil=.6;Q.urz=.05*k}
 G.rassembler=()=>{const S=fete12.sapin,L=folk.filter(n=>!n.absent&&n.x>-60&&!n.assis&&!n.keeps&&!n.fete12&&!n.jeu12&&!n.public12&&!n.dedans&&!n.vie?.forge&&!n.vie?.jeu&&!(n.haut>.1)&&!n.fixe&&hypot(n.x-S.x,n.z-S.z)<26).sort((p,q)=>hypot(p.x-S.x,p.z-S.z)-hypot(q.x-S.x,q.z-S.z)).slice(0,3);G.choeur=L;L.forEach((n,i)=>{if(n.cause)finit(n.cause);const h=atan2(square.x-S.x,square.z-S.z)+(i-1)*.36;n.chante12={x:S.x+sin(h)*2.75,z:S.z+cos(h)*2.75,h};n.bute=0})}
 G.disperser=()=>{for(const n of G.choeur){delete n.chante12;n.action='marche';n.bute=0}G.choeur=[]}
 {const v0=vieDuJour;vieDuJour=function(n,d){const c=n.chante12;if(!c)return v0(n,d);if(hypot(n.x-c.x,n.z-c.z)>.3&&!(n.bute>1.2)){marche(n,c.x,c.z,1.7,d,.25);return true}n.vx=n.vz=0;n.reel=0;n.bute=0;if(n.action!=='chante12'){n.action='chante12';n.T0=n.T}tourneVers(n,c.h+PI,d,4);return true}}
 // Trois voix : une source chacune, deux couleurs de voyelle, et le volume qui suit la distance.
 G.chanter=()=>{
  if(!audioOn()||!sound?.createOscillator)return false;const n0=sound.currentTime+.15,b=.46,sortie=sound.createGain();sortie.gain.value=0;sortie.connect(master);let duree=0;for(const [,l] of air)duree+=l*b
  const voix=[[m=>m,.030,1],[m=>tierce(m),.022,1.003],[null,.026,.998]].map(([f,force,faux])=>{const o=sound.createOscillator(),v=sound.createOscillator(),vg=sound.createGain(),g=sound.createGain(),F1=sound.createBiquadFilter(),F2=sound.createBiquadFilter(),g2=sound.createGain();o.type='sawtooth';v.frequency.value=5.1+faux*.2;vg.gain.value=2.4;v.connect(vg);vg.connect(o.detune);F1.type=F2.type='bandpass';F1.frequency.value=520;F1.Q.value=3.2;F2.frequency.value=960;F2.Q.value=4.5;g2.gain.value=.55;g.gain.value=0;o.connect(F1);o.connect(F2);F1.connect(g);F2.connect(g2);g2.connect(g);g.connect(sortie);let T9=n0,mes=0
   const note=(m,l)=>{const q=440*2**((m-69)/12)*faux;o.frequency.setTargetAtTime(q,T9,.018);g.gain.setTargetAtTime(force,T9,.045);g.gain.setTargetAtTime(force*.62,T9+l*b*.45,.12);g.gain.setTargetAtTime(0,T9+l*b-.07,.035);F1.frequency.setTargetAtTime(mes++%3?600:440,T9,.06)}
   if(f)for(const [m,l] of air){if(m)note(f(m),l);T9+=l*b}else{let i=0,r=duree/b;while(r>0){const l=min(3,r);note(basse[i++%basse.length]+12,l);T9+=l*b;r-=l}}
   o.start(n0);v.start(n0);o.stop(n0+duree+.6);v.stop(n0+duree+.6);return o});G.chant={sortie,fin:sound.currentTime+duree+.6};voix[0].onended=()=>{sortie.disconnect();G.chant=null};return true
 }
 G.avancer=d=>{
  const soir=fete()&&roam.active&&!roomNow&&(lens.dusk>.55||(lens.night||0)>.3),S=fete12.sapin,L=hypot(here.x-S.x,here.z-S.z);if(G.chant)G.chant.sortie.gain.setTargetAtTime(roomNow?.12:clamp(1.25-L/24)*1.0,sound.currentTime,.25)
  if(!soir||L>34){if(G.choeur.length)G.disperser();G.attente=min(G.attente,8);return}
  if(!G.choeur.length&&(G.regroupe=(G.regroupe??0)-d)<0){G.regroupe=6;G.rassembler()}
  const la=G.choeur.filter(n=>n.chante12&&hypot(n.x-n.chante12.x,n.z-n.chante12.z)<.5).length;if(G.chant)return;if(la>=2&&L<26&&(G.attente-=d)<0){G.attente=26+rand()*18;G.chanter()}
 }
 // ---- Ce qu'on dit du temps ---------------------------------------------------------------------------------------
 const dits12={neige:['Regarde tes traces : on sait toujours où tu vas.','Tire la langue. Allez, personne ne regarde.','La ville a mis sa cape blanche.','Milo dit qu’il y a un flocon pareil à un autre. Il cherche depuis ce matin.'],
  gel:['La fontaine a gelé d’un coup. Le petit chevalier en a l’air vexé.','Les patins sont au bord de la glace. Vas-y, elle porte !','Ça pique le nez, ce froid. Ça réveille les oreilles.'],
  fete:['Tu as vu le sapin ? On a mis deux jours à le planter droit.','Le chœur chante mieux quand on l’écoute de près.','Garde une châtaigne dans chaque gant. Vieux truc de garde.','Au calendrier, chaque porte attend. Même en retard, même l’an prochain.','La bataille de boules, c’est près du petit fort. Je ne t’ai rien dit.'],
  pluie:['Une armure sous la pluie, ça chante. Écoute !','Mets ta capuche, chevalier. Enfin… ton heaume.','Après la pluie, regarde au-dessus de l’hôtel de ville.'],
  brume:['Ce matin, le port a disparu. Il revient toujours.','Dans la brume, on se dit bonjour deux fois.'],vent:['Tiens ton panache, il a des envies de voyage !','Le vent a encore volé une page à Ysée.'],nuages:['Celui-là, là-haut, on dirait un cheval. Ou une tarte.'],soleil:['Quelle lumière ! Même les pierres sourient.']}
 if(typeof replique==='function'){const r0=replique;replique=function(n){const L=[...(fete()?dits12.fete:[]),...(A.neige>.5?dits12.neige:A.sol>.6?[...dits12.gel.slice(fete()?0:2),dits12.neige[0]]:dits12[saisons12.quel]||[])];if(L.length&&!n.fete12&&rand()<.36){let s=L[rand()*L.length|0];if(s===G.dernier)s=L[(L.indexOf(s)+1)%L.length];G.dernier=s;return n.dernier=s}return r0(n)}}
 // « Il fait doux, ce soir » ne se dit pas les pieds dans la neige.
 const doux12=typeof bribes==='object'?bribes.soir.indexOf('Il fait doux, ce soir.'):-1;G.parler=()=>{if(doux12>=0)bribes.soir[doux12]=A.sol>.3||A.neige>.3?'Ça pince, ce soir.':A.pluie>.3?'Quel temps, ce soir !':'Il fait doux, ce soir.'}
 let avant=0;listeners.push(name=>{if(name==='temps'||name==='town')G.parler();if(name!=='draw')return;const n=horloge12(),d=clamp(n-avant,0,.1);avant=n;if(roam.active&&!paused)G.avancer(d)})
}
//@@ foire.js
'use strict'
// La foire : ce que partagent les trois jeux d'adresse de la ville. Le tir à l'arc est dans tiralarc.js, la course dans cavalcade.js, les quilles dans quilles.js.
//   foire12.jeux.arc={nom,niveaux:[{nom,dit}…],gens:[[[nom,score]…]…],unite,ecrit(score),bas}   ce qu'un jeu déclare ; bas : le plus petit score gagne (la course)
//   foire12.fini('arc',niveau,score,{place,faits:['fendue']})   range le score, verse la prime du jour, donne ce qui se gagne ; rend {record,prime,lots}
//   signal('foire',{jeu,niveau,score,place,faits,lots})   annoncé à chaque partie finie, pour qui veut s'en souvenir
//   foire12.panneau({titre,lignes,boutons…})   un tableau peint au milieu de l'écran ; foire12.leve() l'ôte
//   pastime.doigt=(quoi,e)=>…   un jeu en cours reçoit le doigt avant tout le monde : 'down', 'move', 'up' ou 'cancel'
// Rien n'expire, rien ne se perd : on quitte quand on veut, les flèches déjà tirées sont offertes par la maison.
// Les gens de la foire logent à l'auberge : ils n'ont pas de maison en ville, et ne quittent pas leur jeu.
if(typeof auComptoir==='object')for(const id of ['tancrede12','josselin12','eglantine12','griotte12','cornebut12','toussaint12','pivoine12','ferreol12','ondine12'])auComptoir[id]='taverne'
const foire12={jeux:{},ordre:['arc','course','quilles'],lots:{},primes:[40,60,90],etat:null}
{
 const F=foire12,dom=typeof document==='object'&&typeof document.createElement==='function'&&typeof document.body?.append==='function'
 // ---- Ce qui se garde ------------------------------------------------------------------------------------------------------------------------
 // niv : la difficulté choisie ; rec : les dix meilleurs scores ; paye : le jour de la dernière prime ; lots : ce qui est gagné ; porte : ce qui se montre en ville.
 const neuf=()=>({v:1,niv:{},rec:{},paye:{},lots:[],porte:{},choix:{},faits:{},fantome:null}),E=F.etat=neuf()
 const objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},nombre=v=>typeof v==='number'&&isFinite(v)
 // Une sauvegarde peut avoir été abîmée : on ne garde que ce qui a un sens.
 F.sain=v=>{
  v=objet(v);const o=neuf()
  for(const j of F.ordre){const n=objet(v.niv)[j];if(nombre(n)&&n>=0&&n<=2)o.niv[j]=floor(n);for(let i=0;i<3;i++){const k=j+i,L=objet(v.rec)[k],p=objet(v.paye)[k];if(Array.isArray(L))o.rec[k]=L.filter(x=>nombre(x)&&x>=0&&x<1e6).slice(0,10);if(typeof p==='string'&&p.length<12)o.paye[k]=p}}
  if(Array.isArray(v.lots))o.lots=[...new Set(v.lots.filter(k=>typeof k==='string'&&F.lots[k]))]
  for(const [k,x] of Object.entries(objet(v.porte)))if(o.lots.includes(x)&&F.lots[x].ou===k)o.porte[k]=x
  for(const [k,x] of Object.entries(objet(v.choix)))if(typeof x==='string'&&x.length<20&&Object.keys(o.choix).length<12)o.choix[k]=x
  for(const [k,x] of Object.entries(objet(v.faits)))if(nombre(x)&&k.length<20&&Object.keys(o.faits).length<24)o.faits[k]=x
  o.fantome=F.fantomeSain?.(v.fantome)??null;return o
 }
 F.garder=()=>keep.set('foire',E)
 F.relire=v=>{const o=F.sain(v);for(const k in E)delete E[k];Object.assign(E,o);F.habille?.()}
 if(typeof partie==='object'&&partie.volet)partie.volet('foire',v=>F.relire(v),()=>E)
 // ---- Records et primes ----------------------------------------------------------------------------------------------------------------------------
 const jour=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
 F.jour=jour
 const tri=(j,L)=>L.sort((p,q)=>(F.jeux[j].bas?1:-1)*(p.score-q.score))
 // Le tableau d'un jeu : les gens de la ville et toi, du meilleur au dernier.
 F.tableau=(j,n)=>tri(j,[...(F.jeux[j].gens?.[n]||[]).map(([nom,score])=>({nom,score})),...(E.rec[j+n]||[]).slice(0,3).map(score=>({nom:'Toi',score,moi:true}))])
 F.meilleur=(j,n)=>{const L=E.rec[j+n];return L?.length?(F.jeux[j].bas?min(...L):max(...L)):null}
 F.don=k=>{if(!F.lots[k]||E.lots.includes(k))return false;E.lots.push(k);const L=F.lots[k];if(L.ou&&!E.porte[L.ou])E.porte[L.ou]=k;return true}
 F.fini=(j,n,score,{place=9,faits=[],garde=true}={})=>{
  const J=F.jeux[j],k=j+n,avant=F.meilleur(j,n),record=garde&&(avant===null||(J.bas?score<avant:score>avant)),lots=[];let prime=0
  if(garde){E.rec[k]=tri(j,[...(E.rec[k]||[]),score].map(score=>({score}))).map(o=>o.score).slice(0,10)}
  if(place===1&&E.paye[k]!==jour()){E.paye[k]=jour();prime=F.primes[n]} // une première place par jour, par jeu et par difficulté
  if(place===1)faits=[...faits,'premier'+n];for(const f of faits){E.faits[j+'-'+f]=(E.faits[j+'-'+f]||0)+1;for(const [l,o] of Object.entries(F.lots))if(o.jeu===j&&o.fait===f&&F.don(l))lots.push(l)}
  if(prime){purse.coins+=prime;savePurse();hudKey=''}F.garder();F.habille?.();F.affiche?.();signal('foire',{jeu:j,niveau:n,score,place,faits,lots});return {record,prime,lots,avant}
 }
 // Parti avant le tableau, mais après la dernière flèche, la ligne ou la dernière boule : ce qui est gagné est gagné, et une ligne le dit.
 F.solder=(r,place)=>{const L=[place===1?'Première place':'',r.record?'Ton meilleur résultat':'',r.prime?'+'+r.prime+' pièces':'',...r.lots.map(k=>F.lots[k].nom)].filter(Boolean);if(L.length)later(()=>say(L.join(' · '),3.4),300)}
 // essai.js et manette.js se lisent après ce fichier : on les attend. « Tout débloquer » donne tous les prix ; la manette sait se promener dans un tableau.
 F.tout=()=>{for(const k in F.lots)F.don(k);F.garder();F.habille?.();F.affiche?.()}
 if(typeof depart==='object')depart.quand?.(()=>{if(typeof banc10==='object')banc10.suites.push(F.tout);if(typeof manette==='object')manette.plans?.unshift(()=>document.querySelector('.pan12f'))})
 F.ms=()=>typeof performance==='object'?performance.now():t*1000 // l'heure des doigts, en millièmes de seconde
 // La fiche ouverte efface les voisins (moeurs.js) ; quand le jeu commence, ils sont là d'un coup, pas en pointillé.
 F.presents=()=>{for(const n of folk)if(n.u?.uFondu&&!n.absent&&!n.hors11&&(n.x<-60)===!!roomNow&&hypot(n.x-here.x,n.z-here.z)<16)n.u.uFondu.value=1}
 // L'anneau bleu au sol sert à se retrouver en ville ; dans un jeu filmé, il n'a rien à montrer.
 // ---- La paille ------------------------------------------------------------------------------------------------------------------------------------------
 // Les tons sont ceux de la natte du potager. Une image peinte une fois : à gauche les flancs, des brins couchés dans la longueur, pincés sous les deux ficelles ; à droite les bouts, des tuyaux coupés.
 // Rouge, vert et bleu nuancent la couleur, l'alpha donne le relief : la même langue que les autres grains de la ville (batisse.js).
 let trame9;const trame=()=>{
  if(trame9!==undefined)return trame9;const c0=dom&&layered?document.createElement('canvas'):null;if(!c0?.getContext)return trame9=null
  const n=512,faire=c=>{c.width=2*n;c.height=n;return c.getContext('2d',{willReadFrequently:true})},g=faire(c0),H=faire(document.createElement('canvas')),r=dice(1207),gris=v=>`rgb(${v|0},${v|0},${v|0})`,ton=(v,k=1)=>`rgb(${min(255,v*k*268)|0},${min(255,v*k*250)|0},${min(255,v*k*(150+72*v))|0})`
  g.fillStyle=ton(.21);g.fillRect(0,0,2*n,n);H.fillStyle=gris(16);H.fillRect(0,0,2*n,n);g.lineCap=H.lineCap='round'
  const trait=(q,x,y,l,a,w,arc,s,dy=0)=>{const c=cos(a)*l/2,k=sin(a)*l/2;q.strokeStyle=s;q.lineWidth=w;q.beginPath();q.moveTo(x-c,y-k+dy);q.quadraticCurveTo(x,y+arc+dy,x+c,y+k+dy);q.stroke()}
  const brin=(x,y,l,a,w,v,z,arc)=>{for(const d of y<60?[0,n]:y>n-60?[0,-n]:[0]){const Y=y+d;trait(g,x,Y,l,a,w+1.8,arc,ton(v,.46));trait(g,x,Y,l,a,w,arc,ton(v));trait(g,x,Y,l*.96,a,w*.30,arc,ton(v,1.26),-w*.20);trait(H,x,Y,l,a,w+1,arc,gris(z*120));trait(H,x,Y,l,a,w*.62,arc,gris(z*195));trait(H,x,Y,l,a,w*.26,arc,gris(z*250))}}
  // Les flancs : du plus profond au plus haut ; quelques-uns s'échappent de travers.
  for(const q of [g,H]){q.save();q.beginPath();q.rect(0,0,n,n);q.clip()}
  for(let i=0;i<1050;i++){const u=i/1050,l=r(70,250);brin(r(-20,n+20),r(n),l,r(-.055,.055)+(r()<.10?r(-.42,.42):0),r(3.4,8.8)*(1-.15*u),(.36+.42*u)*r(.80,1.16),.30+.70*u,r(-7,7))}
  // Des mèches, plus claires ou plus sombres : de loin, c'est elles que l'on voit.
  for(let i=0;i<34;i++){const x=r(n),y=r(n),R=r(60,170),k=r(7,17);for(const d of [-n,0,n]){g.save();g.translate(x,y+d);g.scale(R,k);const q=g.createRadialGradient(0,0,0,0,0,1),s=i%2?'70,38,8':'255,240,180';q.addColorStop(0,`rgba(${s},${i%2?.34:.26})`);q.addColorStop(1,`rgba(${s},0)`);g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,tau);g.fill();g.restore()}}
  // Sous chaque ficelle, la paille se pince et l'ombre s'y tient.
  for(const x of [n*.25,n*.75])for(const [q,s,f] of [[g,'44,22,6',.80],[H,'0,0,0',.85]]){const d=q.createLinearGradient(x-30,0,x+30,0);d.addColorStop(0,`rgba(${s},0)`);d.addColorStop(.36,`rgba(${s},${f*.34})`);d.addColorStop(.5,`rgba(${s},${f})`);d.addColorStop(.64,`rgba(${s},${f*.34})`);d.addColorStop(1,`rgba(${s},0)`);q.fillStyle=d;q.fillRect(x-30,0,60,n)}
  for(const q of [g,H])q.restore()
  // Les bouts : des tuyaux coupés, serrés, chacun avec son creux ; des brins pliés entre eux.
  for(const q of [g,H]){q.save();q.beginPath();q.rect(n,0,n,n);q.clip()}
  const rond=(q,x,y,R,e,a,s)=>{q.fillStyle=s;q.beginPath();q.ellipse(x,y,R,R*e,a,0,tau);q.fill()}
  for(let i=0;i<1500;i++){const u=i/1500,x=n+r(n),y=r(n),v=(.40+.42*u)*r(.82,1.14),z=.35+.65*u
   if(r()<.16)brin(x,y,r(24,74),r(tau),r(4,7),v,z,r(-8,8));else{const R=r(5,9.4),e=r(.62,1),a=r(tau);rond(g,x,y,R+1.6,e,a,ton(v,.42));rond(g,x,y,R,e,a,ton(v,1.10));rond(g,x,y,R*.52,e,a,ton(.17));rond(H,x,y,R+1,e,a,gris(z*120));rond(H,x,y,R*.86,e,a,gris(z*250));rond(H,x,y,R*.50,e,a,gris(z*46))}}
  for(const q of [g,H])q.restore()
  const A9=g.getImageData(0,0,2*n,n).data,B9=H.getImageData(0,0,2*n,n).data,data=new Uint8Array(2*n*n*4);for(let i=0;i<data.length;i+=4){data[i]=A9[i];data[i+1]=A9[i+1];data[i+2]=A9[i+2];data[i+3]=128+(B9[i]-128)*.46}
  const m=new T.DataTexture(data,2*n,n,T.RGBAFormat);m.wrapS=T.ClampToEdgeWrapping;m.wrapT=T.RepeatWrapping;m.minFilter=T.LinearMipmapLinearFilter;m.magFilter=T.LinearFilter;m.generateMipmaps=true;m.anisotropy=min(6,R.capabilities.getMaxAnisotropy());m.needsUpdate=true;return trame9=m}
 // La matière : celle de la ville (soleil, pluie, neige), où le grain de l'herbe laisse sa place à la paille.
 let paille9=null;const GRAIN=F.GRAIN='weave=texture(uLayers,vec3(vUvw.xy,vCode.x>16.5?1.:vCode.x>12.5?3.:vCode.x));'
 F.pailleux=()=>{if(paille9)return paille9;const m=paille9=cityMaterial(),im=trame();if(im){const avant=m.onBeforeCompile;m.customProgramCacheKey=()=>'paille12';m.onBeforeCompile=s=>{avant(s);s.uniforms.uPaille12={value:im};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uPaille12;').replace(GRAIN,'if(vCode.x>7.5&&vCode.x<8.5)weave=texture2D(uPaille12,vUvw.xy);else '+GRAIN)}}return m}
 // Une botte : un mètre de long, posée à l'origine par son milieu. Ses flancs sont bombés, ses arêtes rondes et jamais tout à fait droites, deux ficelles la creusent, des brins s'en échappent.
 F.formeBotte=M=>{
  const W=.51,n=18,G8=layered?grainSize[8]:1,g=dice(46),X=[-1,-.985,-.945,-.86,-.60,-.535,-.50,-.465,-.40,0,.40,.465,.50,.535,.60,.86,.945,.985,1],E=[.80,.90,.965,1,1.02,.965,.885,.965,1.03,1.045,1.03,.965,.885,.965,1.02,1,.965,.90,.80],K=X.length
  const houle=(u,q)=>1+.020*sin(u*4.1+q*2+1)+.016*sin(u*7.3-q*3)+.012*sin(q*5+u*2.2),pt=(i,j,e=E[i])=>{const q=j/n*tau+PI/n,c=cos(q),s=sin(q),k=e*houle(X[i],q);return [Math.sign(s)*abs(s)**.50*.258*k,Math.sign(c)*abs(c)**.50*.298*k,Math.sign(s)*abs(s)**1.5,Math.sign(c)*abs(c)**1.5]}
  M.color(0xecca78);const f0=M.n,B=[-1,-.92,-.60,-.18,0,.55,0,-.55,-.10,0,.10,.55,0,-.55,0,.18,.60,.92,1];X.forEach((u,i)=>{for(let j=0;j<=n;j++){const [Y,Z,ny,nz]=pt(i,j),b=B[i],k=sqrt(max(.05,1-b*b));M.vert(u*W,Y,Z,b,ny*k,nz*k,(.005+(u+1)/2*.488)*G8,j/n*2*G8,8,0,0,Y<-.19?.62:Y<-.05?.86:1)}})
  for(let i=0;i<K-1;i++)for(let j=0;j<n;j++){const a=f0+i*(n+1)+j,b=a+n+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
  for(const s of [-1,1]){const i=s<0?0:K-1,r0=M.n;M.color(0xf4dc9c);for(const [e,dx] of [[E[0],0],[.50,.012]])for(let j=0;j<=n;j++){const [Y,Z]=pt(i,j,e);M.vert(s*(W+dx),Y,Z,s,Y*.5,Z*.5,(.75+Z*.72)*G8,(.5+Y*1.44)*G8,8,0,0,Y<-.17?.72:1)}const m=M.vert(s*(W+.016),0,0,s,0,0,.75*G8,.5*G8,8,0,0,1);for(let j=0;j<n;j++){const a=r0+j,b=a+n+1;s>0?(M.tri(a,b,a+1),M.tri(a+1,b,b+1),M.tri(m,b+1,b)):(M.tri(a,a+1,b),M.tri(a+1,b+1,b),M.tri(m,b,b+1))}}
  for(const [i,s] of [[6,-1],[12,1]]){M.strand(Array.from({length:n+1},(_,j)=>{const [Y,Z]=pt(i,j,.905);return [s*.50*W,Y,Z]}),()=>.0110,0xb07a3e,9,3);const y0=.258*.905+.010;for(const f of [-1,1])M.strand([[s*.50*W,y0+.004,.05*s],[s*.50*W+f*.026,y0+.020,.05*s+.024],[s*.50*W+f*.050,y0-.004,.05*s+.058]],[.0085,.0070,.0050],0xc08a4a,9,3)}
  for(let i=0;i<27;i++){const bout=i<10,s=i%2?1:-1,q=g(-.15,PI+.15),c=cos(q),z9=sin(q),k=g(.05,.15),v=g(-.13,.13),Y=Math.sign(z9)*abs(z9)**.5*.252,Z=Math.sign(c)*abs(c)**.5*.292,t9=[0xecca78,0xf4dfa0,0xc79a48,0xe0b860][i%4];if(bout){const y=g(-.19,.21),z=g(-.24,.24);M.strand([[s*(W-.01),y,z],[s*(W+k*.6),y+g(-.012,.020),z+g(-.02,.02)],[s*(W+k),y+g(-.045,.030),z+g(-.04,.04)]],[.0062,.0055,.0030],t9,0,3)}else{const u=g(-.95,.95)*W;M.strand([[u,Y,Z],[u+v*.6,Y+k*.55*z9+.008,Z+k*.55*c],[u+v,Y+k*z9*.8-.012,Z+k*c]],[.0062,.0054,.0028],t9,0,3)}}
 }
 // Des bottes en nombre, d'un seul dessin. placer(i,x,y,z,cap,tangage,longueur,taille,numéro) : y est son milieu ; une sur trois montre l'autre bout, elles n'ont jamais l'air jumelles.
 let moule9=null;F.bottes=(parent,nb,ombre=true)=>{const forme=moule9??=(()=>{const M=new Mason();F.formeBotte(M);return M.geometry()})(),o=new T.InstancedMesh(forme,F.pailleux(),nb),M4=new T.Matrix4(),Q4=new T.Quaternion(),E4=new T.Euler(0,0,0,'YXZ'),S4=V(),P4=V();o.count=0;o.castShadow=ombre&&!R.software;o.receiveShadow=true;o.userData.solide=true;parent.add(o)
  o.placer=(i,x,y,z,ry,rx=0,l=1,s=1,k=i)=>o.setMatrixAt(i,M4.compose(P4.set(x,y,z),Q4.setFromEuler(E4.set(k%3===1?-rx:rx,ry+(k%3===1?PI:0),0)),S4.set(l*s,s,s)));return o}
 // Une botte posée dans un ouvrage de la ville, là où le maçon travaille : celles d'un même ouvrage se dessinent ensemble ; quelques brins tombent autour d'elle.
 const tas9=new WeakMap();F.botte=(M,x,y,z,h,l=1.02,{sol=false,s:k9=1}={})=>{
  const m=M.m,X=m[0]*x+m[1]*y+m[2]*z+m[3],Y=m[4]*x+m[5]*y+m[6]*z+m[7],Z=m[8]*x+m[9]*y+m[10]*z+m[11],h9=atan2(m[2],m[10])+h;let o=tas9.get(M);if(!o)tas9.set(M,o=F.bottes(town,8))
  o.placer(o.count,X,Y+.262*k9,Z,h9,0,l/1.02,k9);o.count++;o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere?.();if(sol)F.brins(M,x,y,z,h,l*.5,k9)}
 F.brins=(M,x,y,z,h,W,k9=1,n=17,g=dice(floor(abs(x*31+z*17)*5)+3))=>M.at(x,y,z,h,()=>{for(let i=0;i<n;i++){const s=g()<.5?-1:1,cote=g()<.72,u=cote?g(-1.05,1.05)*W:s*(W+g(.03,.24)),v=cote?s*(.30+g(.02,.22)):g(-.34,.34),a=g(tau),k=g(.05,.13);M.strand([[u-k*cos(a),.010,v-k*sin(a)],[u,.013+g(.006),v],[u+k*cos(a),.010,v+k*sin(a)]],()=>.0056,[0xecca78,0xc79a48,0xe0b860][i%3],0,3)}},{s:k9})
 // L'ombre au pied de ce que l'on pose en nombre : un rectangle doux, plein au milieu, fondu au bord. poser(i,x,y,z,cap,demi-largeur,demi-profondeur).
 F.ombres=(parent,nb,force=.42)=>{const g=new T.BufferGeometry(),P=[],K=[],I=[],n=4;for(let r=0;r<3;r++)for(let c=0;c<4;c++)for(let i=0;i<n;i++){const a=c*PI/2+PI/2*i/(n-1),e=[0,.16,.34][r],x=(c===0||c===3?1:-1),z=(c<2?1:-1);P.push(x*.80+cos(a)*e*(r?1:0),0,z*.74+sin(a)*e*(r?1:0));K.push(1,1,1,[1,.62,0][r])}
  const m=n*4;for(let r=0;r<2;r++)for(let i=0;i<m;i++){const a=r*m+i,b=r*m+(i+1)%m;I.push(a,b,a+m,b,b+m,a+m)}I.push(0,n,2*n,0,2*n,3*n);g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,4));g.setIndex(I)
  const o=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0x2a1a24,vertexColors:true,transparent:true,opacity:force,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),nb);o.count=0;o.frustumCulled=false;o.renderOrder=1;parent.add(o);const M4=new T.Matrix4(),Q4=new T.Quaternion(),S4=V(),P4=V(),H4=V(0,1,0);o.poser=(i,x,y,z,h,w,d)=>{o.setMatrixAt(i,M4.compose(P4.set(x,y,z),Q4.setFromAxisAngle(H4,h),S4.set(w,1,d)))};return o}
 // Une matière de ville à soi, pour ce qui se dessine en nombre ; abri : ni neige ni mousse dessus.
 F.matiere=(abri=false)=>{const m=cityMaterial();if(layered&&abri){const avant=m.onBeforeCompile;m.onBeforeCompile=s=>{avant(s);s.uniforms.uAbri={value:1}}}return m}
 // fin : un trait mince, pour qui court ; sinon l'anneau de la ville.
 F.anneau=(p,on,fin=false)=>{const o=p?.shadow?.children?.find(o=>o.geometry?.type==='RingGeometry');if(!o)return;o.visible=on;if(fin&&!o.plein12){const g=o.geometry.parameters;o.plein12=o.geometry;o.geometry=new T.RingGeometry(g.outerRadius-(g.outerRadius-g.innerRadius)*.38,g.outerRadius,72)}else if(!fin&&o.plein12){o.geometry.dispose();o.geometry=o.plein12;delete o.plein12}}
 // Effacer un corps en un clin d'œil. L'image est lissée par quatre points : on n'en garde que trois, deux, un, puis rien. Un vrai fondu, sans changer de matière ; v : 1 il est là, 0 il n'y est plus.
 F.fondu=racine=>{const f={v:1,L:[],vers(but,d,vite=.16){f.v+=clamp(but-f.v,-d/vite,d/(vite*1.5));racine.visible=f.v>.12;return f.v},finit(){for(const [m,av,ap] of f.L){m.onBeforeRender=av;m.onAfterRender=ap}f.L.length=0;racine.visible=true}};if(R.software)return f
  const gl=R.getContext();racine.traverse(m=>{if(!m.isMesh)return;const av=m.onBeforeRender,ap=m.onAfterRender;f.L.push([m,av,ap]);m.onBeforeRender=function(...x){av.apply(this,x);if(f.v<.98){gl.enable(gl.SAMPLE_COVERAGE);gl.sampleCoverage(max(.20,f.v),false)}};m.onAfterRender=function(...x){if(f.v<.98)gl.disable(gl.SAMPLE_COVERAGE);ap.apply(this,x)}});return f}
 // ---- Ressorts ----------------------------------------------------------------------------------------------------------------------------------------
 F.res=x=>({x,v:0})
 F.glisse=(s,but,w,d)=>{const e=Math.exp(-w*d),x=s.x-but,q=(s.v+w*x)*d;s.v=(s.v-w*q)*e;return s.x=but+(x+q)*e}
 // ---- Le doigt ------------------------------------------------------------------------------------------------------------------------------------------
 // Pendant un jeu, tout l'écran lui appartient, sauf les boutons. Le bouton doré compte comme l'écran : on peut y poser le pouce et glisser.
 if(typeof document==='object'&&document.addEventListener)for(const type of ['pointerdown','pointermove','pointerup','pointercancel'])document.addEventListener(type,e=>{
  const p=pastime;if(!p?.doigt||typeof paused!=='undefined'&&paused||sheet)return
  if(type==='pointerdown'){const b=e.target?.closest?.('button,a,input,dialog,#talk,#menu,.pan12f');if(b&&b.id!=='act'||e.button>0)return}
  if(p.doigt(type.slice(7),e)){e.stopImmediatePropagation();e.preventDefault()}},{capture:true,passive:false})
 // ---- L'habillage de l'écran -----------------------------------------------------------------------------------------------------------------------------
 let boite=null;const el9=(tag,cls,...L)=>{const e=document.createElement(tag);if(cls)e.className=cls;for(const x of L)if(x!==null&&x!==undefined)e.append(x);return e}
 F.el=el9
 F.dom=dom
 F.scene=()=>{if(!dom)return null;if(!boite){boite=el9('div');boite.id='foire12';document.body.append(boite)}return boite}
 // Entrer dans un jeu : la ville range ses boutons. En sortir : elle les remet.
 F.ouvre=nom=>{const b=F.scene();if(!b)return null;b.replaceChildren();document.body.classList.add('foire12','jeu12-'+(F.nom=nom));return b}
 F.ferme=()=>{F.leve();boite?.replaceChildren();boite?.classList.remove('cliche12');if(dom)document.body.classList.remove('foire12','photo12','jeu12-'+F.nom)}
 const couleur=c=>'#'+c.toString(16).padStart(6,'0')
 F.couleur=couleur
 // Les fanions des concurrents, en haut : nom, couleurs, points. L.maj([[nom,points]…]) les tient à jour, le premier penché en avant.
 F.fanions=L=>{
  const b=F.scene();if(!b)return {maj(){},tour(){}};const o=el9('div','fanions12'),P=L.map(q=>{const n=el9('b','','0'),f=el9('div','fanion12'+(q.moi?' moi':''),el9('i'),el9('span','',q.nom),n);f.style.setProperty('--a',couleur(q.a));f.style.setProperty('--b',couleur(q.b));o.append(f);return {f,n,v:0}});b.append(o)
  return {o,maj(V){const m=max(...V);P.forEach((p,i)=>{if(p.v!==V[i]){p.v=V[i];p.n.textContent=F.nombre?F.nombre(V[i]):String(V[i]);p.f.classList.remove('saute');void p.f.offsetWidth;p.f.classList.add('saute')}p.f.classList.toggle('tete',V[i]===m&&m>0)})},tour(i){P.forEach((p,k)=>p.f.classList.toggle('tour',k===i))}}
 }
 // Une ligne qui passe : l'annonce, la réplique d'un voisin. Elle ne masque rien et s'en va seule.
 let ligne=null,fin=0
 F.dit=(texte,qui='',dur=2.4)=>{const b=F.scene();if(!b){return}if(!ligne||!ligne.isConnected){ligne=el9('p','ligne12f');b.append(ligne)}ligne.replaceChildren(...(qui?[el9('b','',qui)]:[]),qui?' « '+texte+' »':texte);ligne.classList.remove('la');void ligne.offsetWidth;ligne.classList.add('la');fin=t+dur}
 F.tait=()=>{fin=0;ligne?.classList.remove('la')}
 // La même consigne, dite pour la main qui joue : le doigt, la souris, les touches ou la manette ({A} : le nom de son bouton).
 let outil='doigt';F.outil=()=>typeof manette==='object'&&manette.actif?'manette':outil
 if(typeof document==='object'&&document.addEventListener){document.addEventListener('pointerdown',e=>{outil=e.pointerType==='mouse'?'souris':'doigt'},{capture:true,passive:true});document.addEventListener('keydown',e=>{if(e.isTrusted&&/^(Arrow|Key|Enter|Space)/.test(e.code||''))outil='touches'},{capture:true,passive:true})}
 F.consigne=(o,dur=2.4)=>{const s=o[F.outil()]??o.doigt;F.dit(s.replace('{A}',typeof manette==='object'?manette.bouton(0):'A'),'',dur)}
 listeners.push(name=>{if(name==='draw'&&ligne&&fin&&t>fin)F.tait()})
 // Un grand titre, le temps de le lire.
 F.titre=(grand,petit='',dur=2.2)=>{const b=F.scene();if(!b)return;const o=el9('div','titre12f',el9('strong','',grand),petit?el9('span','',petit):null);b.append(o);if(typeof later==='function')later(()=>o.remove(),dur*1000);return o}
 // Des points qui jaillissent là où la flèche s'est plantée. x, y : en pixels.
 F.points=(texte,x,y,cls='')=>{const b=F.scene();if(!b)return;const o=el9('b','points12 '+cls,texte);o.style.left=clamp(x,50,innerWidth-50)+'px';o.style.top=clamp(y,90,innerHeight-60)+'px';b.append(o);if(typeof later==='function')later(()=>o.remove(),1500)}
 // Le tableau peint : classement, prime, récompenses, et de quoi repartir ou s'en aller.
 let pan=null
 F.leve=()=>{pan?.remove();pan=null}
 F.panneau=({titre,sous='',lignes=[],note='',lots=[],boutons=[],ecrit=String})=>{
  F.leve();const b=F.scene();if(!b)return null;for(const o of b.querySelectorAll('.titre12f'))o.remove();const L=el9('ol','rang12');lignes.forEach((q,i)=>{const r=el9('li',(q.moi?'moi':'')+(i<3?' p'+(i+1):''),el9('i','',String(i+1)),el9('span','',q.nom),el9('b','',ecrit(q.score)));r.style.setProperty('--i',i);if(q.a!==undefined)r.style.setProperty('--a',couleur(q.a));L.append(r)})
  pan=el9('div','pan12f',el9('strong','',titre),sous?el9('em','',sous):null,L);if(note)pan.append(el9('p','',note))
  for(const k of lots){const o=F.lots[k],c=document.createElement('canvas');const q=el9('div','lot12',c,el9('span','',el9('small','','Tu gagnes'),el9('b','',o.nom),o.dit));pan.append(q);if(o.forme)F.portrait(c,o.forme,o.vue)}
  const r=el9('div','boutons12');boutons.forEach(([texte,fn,cls],i)=>r.append(button(texte,fn,cls||(i?'':'gold'))));pan.append(r);b.append(pan);const p=pan;requestAnimationFrame?.(()=>p.classList.add('la'));if(typeof manette==='object'&&document.body.classList.contains('manette10'))r.firstChild?.focus?.({preventScroll:true});return pan
 }
 // Quelqu'un dans une foule. La foule tient dans un seul maillage : ses articulations se comptent dans le repère de la ville, et seuls les bras bougent.
 F.badaud=(M,x,y,z,h,o,s=1)=>M.at(x,y,z,h,()=>{const de=M.n,dos=sin(h)>.5;person(M,o);for(let v=de;v<M.n;v++){const j=v*4,p=M.point(M.J[j],M.J[j+1],M.J[j+2]),b=M.J[j+3];M.J[j]=p.x;M.J[j+1]=p.y;M.J[j+2]=p.z;M.J[j+3]=b===3?dos?9:3:b===2?2:0}},{s})
 // ---- Un portrait sans carte graphique : la forme d'un maçon dessinée à plat, du fond vers l'avant -----------------------------------------------------------
 F.portrait=(toile,forme,{rx=0,ry=.6,rz=0,zoom=.92,large=150,haut=150}={})=>{
  const g=toile?.getContext?.('2d');if(!g)return;const e=min(2,globalThis.devicePixelRatio||1),W=toile.width=large*e,H=toile.height=haut*e,M=new Mason();M.at(0,0,0,ry,()=>forme(M),{rx,rz})
  const P=M.P,K=M.K,N9=M.N;let x0=9e9,x1=-9e9,y0=9e9,y1=-9e9;for(let i=0;i<M.n;i++){x0=min(x0,P[i*3]);x1=max(x1,P[i*3]);y0=min(y0,P[i*3+1]);y1=max(y1,P[i*3+1])}
  const s=min(W/(x1-x0||1),H/(y1-y0||1))*zoom,X=i=>W/2-(P[i*3]-(x0+x1)/2)*s,Y=i=>H/2-(P[i*3+1]-(y0+y1)/2)*s,F9=[] // vue de face : le regard va vers +z, la gauche de l'objet est à droite
  for(let i=0;i<M.idx.length;i+=3){const [a,b,c]=[M.idx[i],M.idx[i+1],M.idx[i+2]],ax=X(a),ay=Y(a),q=(X(b)-ax)*(Y(c)-ay)-(X(c)-ax)*(Y(b)-ay);if(abs(q)<.05)continue;const nx=(N9[a*3]+N9[b*3]+N9[c*3])/3,ny=(N9[a*3+1]+N9[b*3+1]+N9[c*3+1])/3,nz=(N9[a*3+2]+N9[b*3+2]+N9[c*3+2])/3;if(nz>.35)continue;F9.push([(P[a*3+2]+P[b*3+2]+P[c*3+2])/3,a,b,c,clamp(.50+.34*ny-.30*nz+.24*nx,.30,1.16)])}
  F9.sort((p,q)=>q[0]-p[0]);g.clearRect(0,0,W,H);g.lineJoin='round';for(const [,a,b,c,l] of F9){const v=k=>{const x=clamp((K[a*3+k]+K[b*3+k]+K[c*3+k])/3*l);return Math.round(255*clamp(x<=.0031308?x*12.92:1.055*x**(1/2.4)-.055))},q=`rgb(${v(0)},${v(1)},${v(2)})`;g.fillStyle=g.strokeStyle=q;g.lineWidth=.8*e;g.beginPath();g.moveTo(X(a),Y(a));g.lineTo(X(b),Y(b));g.lineTo(X(c),Y(c));g.closePath();g.fill();g.stroke()}
 }
 // ---- La fiche d'un jeu, chez qui le tient --------------------------------------------------------------------------------------------------------------------
 // options : ce que le jeu ajoute (le choix de l'arc, la forme de la course…), entre les difficultés et les records.
 if(typeof panes==='object')F.fiche=(body,cta,j,{options=()=>[],bouton='Commencer',lance,essai})=>{
  const J=F.jeux[j],n=E.niv[j]||0,refaire=()=>{const h=body.scrollTop;renderSheet();body.scrollTop=h},rang=el9('div','niv12');body.classList.add('fiche12f')
  J.niveaux.forEach((q,i)=>{const m=F.meilleur(j,i),b=button('',()=>{E.niv[j]=i;F.garder();tone(440+i*110,660+i*110,.12,'triangle',.06);refaire()},'niveau12'+(i===n?' on':''));b.setAttribute('aria-pressed',String(i===n));b.append(el9('i','',...Array.from({length:i+1},()=>el9('u'))),el9('strong','',q.nom),el9('span','',q.dit),el9('small','',m===null?'Pas encore essayé':'Ton record : '+J.ecrit(m)));rang.append(b)})
  const L=F.tableau(j,n).slice(0,7),ol=el9('ol','rang12');L.forEach((q,i)=>ol.append(el9('li',(q.moi?'moi':'')+(i<3?' p'+(i+1):''),el9('i','',String(i+1)),el9('span','',q.nom),el9('b','',J.ecrit(q.score)))))
  const R=Object.entries(F.lots).filter(([,o])=>o.jeu===j),gains=el9('div','gains12');for(const [k,o] of R){const eu=E.lots.includes(k),c=document.createElement('canvas'),mis=o.ou&&E.porte[o.ou]===k,b=button('',()=>{if(!eu)return;if(o.ou){E.porte[o.ou]=mis?null:k;F.garder();F.habille?.();refaire()}},'gain12'+(eu?' eu':'')+(mis?' mis':''));b.disabled=!eu||!o.ou;b.append(c,el9('strong','',o.nom),el9('small','',eu?o.ou?mis?'Porté':'À toi':'À toi':o.comment));gains.append(b);if(o.forme)F.portrait(c,o.forme,{large:96,haut:96,...o.vue})}
  body.replaceChildren(rang,...options(refaire),el9('h3','','Les meilleurs de la ville'),ol,...(R.length?[el9('h3','','À gagner'),gains]:[]))
  $('#sheetNote').textContent=E.paye[j+n]===jour()?'La prime du jour est déjà gagnée. Le plaisir, lui, reste entier.':'Première place du jour : '+F.primes[n]+' pièces.'
  cta.hidden=false;cta.disabled=false;cta.textContent=bouton;cta.onclick=()=>{closeSheet();lance(n)}
  if(essai){const b=button('S’entraîner',()=>{closeSheet();essai(n)},'essai12');rang.after(b)}
 }
}
//@@ archerie.js
'use strict'
// L'archerie : les arcs (leur dessin, leur bois qui plie, leur corde) et les flèches (encochées, en vol, plantées, fendues).
// Aucun arc ne tire mieux qu'un autre : c'est affaire de goût. Le concours est dans tiralarc.js, la colline et ses cibles dans butte.js.
// Repère d'un arc : le passage de la flèche à l'origine, +y vers le haut, la cible vers -z, la corde vers +z. Il est dessiné tout droit le long de y,
// puis plié : chaque point garde sa place sur le bois, il n'est donc jamais étiré ; la corde garde sa longueur, c'est elle qui dit combien les branches ploient.
const archerie12={dessins:{},plumes:{},ordre:[],fleches:[],main:-.095,LONG:.98,max:84}
{
 const A=archerie12,N=26,C0=-.045 // C0 : le milieu du bois, un peu sous le passage de la flèche
 const OR=0xf0b445,CORNE=0xf2e2bd,ENCRE=0x2a1d1c
 // ---- La courbe du bois ------------------------------------------------------------------------------------------------------------------
 // f(u) : l'angle du bois à la part u d'une branche. Au repos c'est le dessin ; la main qui tire y ajoute b.
 const courbe=(D,b)=>{const Y=new Float32Array(N+1),Z=new Float32Array(N+1),F=new Float32Array(N+1);let y=0,z=0;for(let i=0;i<=N;i++){const u=i/N,f=F[i]=D.repos(u)+b*u*(1.75-.75*u);if(i){const m=(f+F[i-1])/2;y+=cos(m)*D.S/N;z+=sin(m)*D.S/N}Y[i]=y;Z[i]=z}return {Y,Z,F}}
 const lis=(L,u)=>{const x=clamp(u)*N,i=min(N-1,floor(x));return mix(L[i],L[i+1],x-i)}
 // Pour chaque tension de 0 à 1, de combien le bois doit ployer pour que la corde tendue garde sa longueur.
 const regler=D=>{const r=courbe(D,0),h=lis(r.Y,D.coche),z0=lis(r.Z,D.coche);D.vide=z0;D.fond=D.vide+D.allonge;D.table=Array.from({length:33},(_,i)=>{const zn=z0+D.allonge*i/32;let a=0,b=2.6;for(let k=0;k<22;k++){const m=(a+b)/2,q=courbe(D,m);hypot(lis(q.Y,D.coche),zn-lis(q.Z,D.coche))>h?a=m:b=m}return (a+b)/2})}
 const ploie=(D,e)=>courbe(D,e<=0?D.table[0]:lis2(D.table,e)),lis2=(L,e)=>{const x=clamp(e)*(L.length-1),i=min(L.length-2,floor(x));return mix(L[i],L[i+1],x-i)}
 // Un point dessiné droit devient un point de l'arc ployé.
 const pose=(D,q,x,y,z,nx,ny,nz,o)=>{const s=y-C0,g=s<0?-1:1,u=abs(s)/D.S,k=min(1,u),f=lis(q.F,k),plus=(u-k)*D.S,c=cos(f),i=sin(f),Y=lis(q.Y,k)+plus*c-z*i,Z=lis(q.Z,k)+plus*i+z*c;o[0]=x;o[1]=C0+g*Y;o[2]=Z;o[3]=nx;o[4]=ny*c-g*nz*i;o[5]=g*ny*i+nz*c;return o}
 const sorti=[0,0,0,0,0,0]
 // ---- Ce que tous les arcs ont en commun -----------------------------------------------------------------------------------------------------
 // fin : la finesse du tour. Un arc que l'on ne tient pas soi-même (râtelier, main d'un voisin) se contente de moitié moins de facettes.
 let fin=1;const pans=n=>max(6,Math.round(n*fin))
 // Entre deux mesures du dessin, trois rangs de plus : tout contre l'œil, la branche ploie d'un seul mouvement, sans cassure.
 const serre9=L=>{if(fin<1)return L;const O=[];for(let i=0;i<L.length-1;i++){const p=L[max(0,i-1)],q=L[i],r=L[i+1],s=L[min(L.length-1,i+2)];for(let k=0;k<4;k++){const x=k/4,m0=(r[0]-p[0])/2,m1=(s[0]-q[0])/2;O.push([(2*x**3-3*x*x+1)*q[0]+(x**3-2*x*x+x)*m0+(3*x*x-2*x**3)*r[0]+(x**3-x*x)*m1,mix(q[1],r[1],x)])}}O.push(L.at(-1));return O}
 const branches=(M,D,prof0,c,{n=12,sz=.60,couche=3}={},prof=serre9(prof0))=>M.lathe(0,C0,0,[...prof.slice().reverse().map(([r,u])=>[r,-u*D.S]),...prof.map(([r,u])=>[r,u*D.S])],c,couche,pans(n),{sz})
 const peins=(M,de,fn)=>{const k=new T.Color();for(let i=de;i<M.n;i++){const j=i*3,c=fn((M.P[j+1]-C0),M.P[j],M.P[j+2],M.N[j+2],M.N[j]);if(c!==null&&c!==undefined){k.setHex(c);M.K[j]=k.r;M.K[j+1]=k.g;M.K[j+2]=k.b}}}
 const bague=(M,s,r,c=OR,e=.012,n=12,sz=.74)=>M.lathe(0,C0+s,0,[[r*.92,-e],[r,-e*.55],[r*1.03,0],[r,e*.55],[r*.92,e]].filter((_,i)=>fin===1||i%2===0),c,0,pans(n),{sz})
 const poignee=(M,c,r=.029,tours=9)=>{ // un lacet de cuir serré, deux bagues, un petit appui pour la flèche
  tours=Math.round(tours*fin);const a=-.172,b=.012,L=[];for(let i=0;i<=tours*2;i++)L.push([r*(i%2?1.05:.97),a+(b-a)*i/(tours*2)-C0]);M.lathe(0,C0,0,L,c,9,pans(14),{sz:.80});for(const y of [a,b])bague(M,y-C0,r*1.18);M.box(-.020,.004,-.004,.034,.014,.036,CORNE,0)}
 const cornes=(M,D,c=CORNE,l=.052)=>{for(const g of [-1,1])M.at(0,C0+g*D.S*.985,0,0,()=>{M.lathe(0,0,0,[[.0125,-.030],[.0150,-.022],[.0135,.004],[.0105,.018],[0,l]],c,0,pans(9));M.lathe(0,-.014,0,[[.0150,-.005],[.0185,0],[.0150,.005]],OR,0,pans(9))},g<0?{rz:PI}:{})}
 // ---- Les dessins ----------------------------------------------------------------------------------------------------------------------------------
 const D9=(k,o)=>{A.dessins[k]={k,S:.78,coche:.985,allonge:.745,repos:u=>.37*u,...o};A.ordre.push(k);regler(A.dessins[k])}
 D9('if',{nom:'L’Arc d’if',dit:'Le bois d’une vieille haie. Deux teintes, aucune dorure.',S:.82,bati(M,D){
  branches(M,D,[[.026,.10],[.0255,.26],[.0225,.48],[.0185,.70],[.0135,.90],[.0095,.985]],0x9a4f24,{n:14,sz:.80});peins(M,0,(s,x,z,nz)=>nz<-.18?0xefd49a:nz<.05?0xc98d50:0x9a4f24);poignee(M,0x2f6b46);cornes(M,D);for(const s of [-1,1])for(const u of [.30,.335,.37])bague(M,s*u*D.S,.0265-.004*(u-.3)*10,0x6a3318,.005)}})
 D9('corne',{nom:'La Corne de bélier',dit:'Court et nerveux. Ses bouts se recourbent comme deux cornes.',S:.70,allonge:.735,repos:u=>1.30*u-2.15*ease((u-.60)/.42),bati(M,D){
  branches(M,D,[[.030,.10],[.034,.22],[.035,.40],[.030,.58],[.021,.74],[.0155,.88],[.0125,.985]],0xb5302a,{n:14,sz:.46});peins(M,0,(s,x,z,nz)=>{const u=abs(s)/D.S;return u>.62?(floor(u*38)%2?0x4a3226:CORNE):nz>.62?0x3a2620:abs(x)<.0055&&nz<0?0xf4c65a:0xb5302a});poignee(M,0x3b2a26,.031);cornes(M,D,0x4a3226,.040);for(const s of [-1,1]){bague(M,s*.60*D.S,.032,OR,.012,14,.52);bague(M,s*.215*D.S,.037,OR,.010,14,.50)}}})
 D9('lierre',{nom:'Le Lierre',dit:'Une tige a grimpé dessus. Personne n’a eu le cœur de l’ôter.',S:.80,bati(M,D){
  branches(M,D,[[.0245,.10],[.024,.28],[.0215,.50],[.0175,.72],[.013,.90],[.009,.985]],0x8a6a3e,{n:12,sz:.84});poignee(M,0x6a4426);cornes(M,D,0xd9c08a);const g=dice(77)
  for(const s of [-1,1]){const P=[],de=fin<1?6:3;for(let i=0;i<=40;i++){const u=.21+.72*i/40,a=i*.52+(s<0?1.4:0),r=mix(.031,.016,(u-.2)/.75);P.push([r*sin(a),C0+s*u*D.S,r*.9*cos(a)])}M.strand(fin<1?P.filter((_,i)=>i%2===0):P,u=>.0062*(1-.45*u),0x5a7a34,0,fin<1?3:5)
   for(let i=2;i<40;i+=de){const [x,y,z]=P[i],a=i*.52+(s<0?1.4:0),q=.034*(1-.35*i/40)*g(.85,1.2),c=[0x3f8a3a,0x5aa646,0x2f7238][floor(g(3))];M.at(x*1.15,y,z*1.15,a,()=>{const L=[[0,-.35],[.62,-.55],[.95,-.05],[.50,.18],[.42,.62],[0,1.05],[-.42,.62],[-.50,.18],[-.95,-.05],[-.62,-.55]].map(([u,v])=>[u*q,v*q,.006+.18*q*abs(u)]);M.sheet(L,c,0)},{rz:s*(.5+g(-.4,.4)),rx:-.25});if(i%9===2)for(const k of [0,1,2])M.ball(x*1.5+.008*k,y+.012*k,z*1.5,.0082,.0082,.0082,0xf0b445,0,6)}}}})
 D9('lune',{nom:'La Lune claire',dit:'On l’a peint une nuit sans dormir. Un croissant à chaque bout.',S:.76,repos:u=>.72*u-.72*ease((u-.64)/.40),bati(M,D){
  branches(M,D,[[.027,.10],[.029,.24],[.0285,.44],[.024,.64],[.0175,.82],[.0125,.985]],0x24357c,{n:14,sz:.52});peins(M,0,(s,x,z,nz)=>nz>.2?0x18224f:abs(s)/D.S>.86?0x3f57ad:null);poignee(M,0xdfe6f2,.030);const g=dice(31)
  for(const s of [-1,1]){M.at(0,C0+s*D.S*.985,0,0,()=>{const L=[];for(let i=0;i<=12;i++){const a=-2.2+4.4*i/12;L.push([.050*sin(a),.050-.050*cos(a)])}for(let i=0;i<12;i++){const [a,b]=[L[i],L[i+1]],w=x=>.0032+.017*sin(PI*clamp(x/12)),k=(q,x)=>{const r=hypot(q[0],q[1]-.050)||1;return [q[0]*(1-w(x)/r),.050+(q[1]-.050)*(1-w(x)/r)]},A1=k(a,i),B1=k(b,i+1);for(const f of [-.007,.007])M.sheet([[a[0],a[1],f],[b[0],b[1],f],[B1[0],B1[1],f],[A1[0],A1[1],f]],0xe9eef8,0,{glow:.18})}M.lathe(0,-.012,0,[[.0135,-.012],[.0175,0],[.0135,.010]],0xe9eef8,0,10)},s<0?{rz:PI}:{})
   for(let i=0;i<9;i++){const u=.24+.066*i,x=(i%2?1:-1)*g(.004,.013),q=g(.0055,.0095),y=C0+s*u*D.S;for(const k of [0,1])M.sheet([[x-q*(k?.28:1),y,-.0175],[x,y+q*(k?1:.28),-.0178],[x+q*(k?.28:1),y,-.0175],[x,y-q*(k?1:.28),-.0178]],0xf4f7ff,0,{glow:.45})}}}})
 D9('paon',{nom:'La Roue du paon',dit:'Trois plumes à chaque bout. Il ne passe pas inaperçu.',S:.78,bati(M,D){
  branches(M,D,[[.0255,.10],[.025,.28],[.0225,.50],[.018,.72],[.0135,.90],[.0095,.985]],0x11807e,{n:12,sz:.74});peins(M,0,(s,x,z,nz)=>{const u=abs(s)/D.S;return floor(u*24)%4===0&&u>.2?OR:nz<-.3?0x1fa39a:null});poignee(M,0x2b3f9c);cornes(M,D,OR,.030)
  for(const s of [-1,1])for(const k of [-1,0,1])M.at(k*.012,C0+s*D.S*.99,.004,0,()=>{const l=k?.150:.185,w=.026,P=(u,c)=>[c*w*sin(PI*clamp(.06+u*.90))**.7*(.45+.75*u),u*l,.012*sin(u*2.4)];for(const q of [-1,1])for(let i=0;i<6;i++)M.sheet([P(i/6,0),P(i/6,q),P((i+1)/6,q),P((i+1)/6,0)],i%2?0x1c9a72:0x2fb88a,0);for(const [r,c,z] of [[.0165,OR,.004],[.0115,0x19b5c2,.007],[.0066,0x233a9a,.010]])for(const f of [-1,1])M.lathe(0,l*.76,f*z+.012*sin(1.8),[[r,0],[0,.0006]],c,0,12,{rx:f*PI/2,sz:1.25});M.strand([[0,-.02,0],[0,l*.72,.012]],()=>.0032,0xf0e2b0,0,4)},{rz:(s<0?PI:0)+s*k*-.42})}})
 D9('soleil',{nom:'Le Grand soleil',dit:'Le plus bel arc de la ville. Il ne se vend pas : il se gagne.',S:.77,repos:u=>.95*u-1.25*ease((u-.62)/.42),bati(M,D){
  branches(M,D,[[.029,.12],[.032,.26],[.0315,.44],[.026,.62],[.0185,.80],[.0135,.985]],0xf5ab39,{n:14,sz:.50,couche:0});peins(M,0,(s,x,z,nz)=>{const u=abs(s)/D.S;return u>.30&&u<.80&&abs(x)<.010*(1-(u-.3))&&nz<-.2?0xc8342a:null});poignee(M,0xb02a26,.031)
  M.at(0,C0+.118,0,0,()=>{for(const f of [-1,1]){M.lathe(0,0,f*.020,[[.034,0],[.030,.007],[0,.011]],0xffd05c,0,18,{rx:f*PI/2});for(let i=0;i<12;i++){const a=i*tau/12,l=i%2?.066:.082,w=.010;M.sheet([[.034*sin(a)-w*cos(a),.034*cos(a)+w*sin(a),f*.020],[l*sin(a),l*cos(a),f*.022],[.034*sin(a)+w*cos(a),.034*cos(a)-w*sin(a),f*.020]],i%2?0xe8892a:0xf5ab39,0)}}})
  for(const s of [-1,1])M.at(0,C0+s*D.S*.98,0,0,()=>{for(const [k,l,c] of [[-1,.062,0xe8892a],[1,.062,0xe8892a],[0,.092,0xffd05c]])M.sheet([[-.013+k*.006,-.01,0],[k*.026-.004,l*.5,.004],[k*.030,l,0],[k*.012+.010,l*.42,-.004],[.013+k*.006,-.01,0]],c,0);M.lathe(0,-.012,0,[[.0145,-.012],[.0195,0],[.0145,.010]],0xf5ab39,0,10)},s<0?{rz:PI}:{});for(const s of [-1,1]){bague(M,s*.275*D.S,.034,0xb02a26,.007,14,.52);bague(M,s*.82*D.S,.0205,0xb02a26,.007,12,.60)}}})
 const droit=(D,leger)=>{const k=leger?'esquisse':'masse';if(!D[k]){const M=new Mason();fin=leger?.55:1;D.bati(M,D);fin=1;D[k]=M}return D[k]}
 // Le même arc, immobile, posé dans un autre ouvrage : râtelier du pas de tir, boutique, chambre.
 for(const k of A.ordre)A.dessins[k].forme=(M,e=0,leger=false)=>{
  const D=A.dessins[k],G=droit(D,leger),q=ploie(D,e),n0=M.n,m=M.m,r=1/M.s;while(M.n+G.n+40>=M.cap)M.grow()
  for(let i=0;i<G.n;i++){const j=i*3,n=M.n++*3,[x,y,z,a,b,c]=pose(D,q,G.P[j],G.P[j+1],G.P[j+2],G.N[j],G.N[j+1],G.N[j+2],sorti);M.P[n]=m[0]*x+m[1]*y+m[2]*z+m[3];M.P[n+1]=m[4]*x+m[5]*y+m[6]*z+m[7];M.P[n+2]=m[8]*x+m[9]*y+m[10]*z+m[11];M.N[n]=(m[0]*a+m[1]*b+m[2]*c)*r;M.N[n+1]=(m[4]*a+m[5]*b+m[6]*c)*r;M.N[n+2]=(m[8]*a+m[9]*b+m[10]*c)*r;for(let l=0;l<3;l++){M.K[n+l]=G.K[j+l];M.U[n+l]=G.U[j+l]}M.F[n/3*2]=G.F[i*2];M.F[n/3*2+1]=G.F[i*2+1]}
  for(const i of G.idx)M.idx.push(i+n0);const h=lis(q.Y,D.coche),z=lis(q.Z,D.coche);M.strand([[0,C0+h,z],[0,C0-h,z]],()=>.0052,0xf6ead0,0,4)}
 // ---- La matière de ce que l'on tient ---------------------------------------------------------------------------------------------------------------
 // La même que la ville, comme à l'abri : la neige et la mousse ne se posent pas sur un arc que l'on porte ni sur une flèche qui vole.
 // Tout contre l'œil, la carte graphique coupe ce qui est trop près : une flèche encochée y montrerait sa tranche. Ses points se rangent donc au ras de la vitre, et le fût file jusqu'au bord de l'image.
 const colle=s=>{s.vertexShader=s.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n if(gl_Position.w>.02&&gl_Position.z<-gl_Position.w)gl_Position.z=-gl_Position.w*.99999;')}
 let tenue9=null,trait9=null;A.matiere=(trait=false)=>{if(!layered)return stoneWork??=cityMaterial();if(trait?trait9:tenue9)return trait?trait9:tenue9;const m=cityMaterial(),avant=m.onBeforeCompile;m.onBeforeCompile=s=>{avant(s);s.uniforms.uAbri={value:1};if(trait)colle(s)};if(trait)m.customProgramCacheKey=()=>'heaumebourg-trait';return trait?trait9=m:tenue9=m}
 // ---- Un arc tenu en main ----------------------------------------------------------------------------------------------------------------------------
 // Un seul maillage, branches et corde. `tire(e)` le ploie ; `vise(x,y,z,dx,dy,dz)` le place dans la ville, la flèche passant par ce point dans cette direction.
 const SC=A.fils=7,GARNI=[0,0,1,1,1,0,0],ZB=V(),XB=V(),YB=V(),Mb=new T.Matrix4()
 A.Arc=class{
  constructor(k,taille=1){
   const D=this.D=A.dessins[k]||A.dessins.if,G=droit(D,taille<1),M=new Mason();this.k=D.k;this.taille=taille;this.e=-1;this.choc=0;this.temps=9
   while(M.cap<=G.n+SC*5+4)M.grow();for(const c of 'PNKUF'){M[c].set(G[c].subarray(0,G.n*(c==='F'?2:3)))}M.n=G.n;M.idx=[...G.idx];this.n=G.n
   this.fil=M.n;for(let i=0;i<SC;i++){M.color(GARNI[i]?0xb8402f:0xf6ead0);for(let j=0;j<=4;j++)M.vert(0,0,0,0,0,1,j/4,i,0)}for(let i=0;i<SC-1;i++)for(let j=0;j<4;j++){const a=this.fil+i*5+j,b=a+5;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
   this.P0=M.P.slice(0,G.n*3);this.N0=M.N.slice(0,G.n*3);this.g=new T.Group();this.m=M.build(this.g,{receive:false,material:A.matiere()});this.m.frustumCulled=false;this.m.geometry.attributes.position.setUsage?.(T.DynamicDrawUsage);this.m.geometry.attributes.normal.setUsage?.(T.DynamicDrawUsage)
   this.g.matrixAutoUpdate=false;this.g.userData.q='tir';town.add(this.g);this.coche=V();this.tire(0)
  }
  // e : la tension, de 0 à 1. Après le lâcher, la corde claque et vibre un instant.
  tire(e,d=0){
   this.temps+=d;const v=this.temps<.5?.030*this.choc*sin(this.temps*88)*Math.exp(-this.temps*9):0;if(abs(e-this.e)<.0015&&!v&&!this.v)return;this.e=e;this.v=v
   const D=this.D,q=ploie(D,e),P=this.m.geometry.attributes.position.array,N9=this.m.geometry.attributes.normal.array,P0=this.P0,N0=this.N0
   for(let i=0;i<this.n;i++){const j=i*3,o=pose(D,q,P0[j],P0[j+1],P0[j+2],N0[j],N0[j+1],N0[j+2],sorti);P[j]=o[0];P[j+1]=o[1];P[j+2]=o[2];N9[j]=o[3];N9[j+1]=o[4];N9[j+2]=o[5]}
   const h=lis(q.Y,D.coche),zt=lis(q.Z,D.coche),zn=(e>.004?D.vide+D.allonge*e:zt)+v;this.coche.set(0,0,zn);const L=[[C0+h,zt],[.092,mix(zn,zt,.092/(C0+h))],[.084,mix(zn,zt,.084/(C0+h))],[0,zn],[-.084,mix(zn,zt,.084/(h-C0))],[-.092,mix(zn,zt,.092/(h-C0))],[C0-h,zt]]
   for(let i=0;i<SC;i++)for(let j=0;j<=4;j++){const a=j*PI/2,r=GARNI[i]?.0068:.0046,o=(this.fil+i*5+j)*3;P[o]=r*sin(a);P[o+1]=L[i][0];P[o+2]=L[i][1]+r*cos(a);N9[o]=sin(a);N9[o+1]=0;N9[o+2]=cos(a)}
   this.m.geometry.attributes.position.needsUpdate=this.m.geometry.attributes.normal.needsUpdate=true
  }
  lache(){this.choc=clamp(this.e,.2,1);this.temps=0}
  vise(x,y,z,dx,dy,dz,penche=0){
   ZB.set(-dx,-dy,-dz).normalize();XB.set(ZB.z,0,-ZB.x).normalize();YB.crossVectors(ZB,XB);if(penche){const c=cos(penche),s=sin(penche),a=XB.x,b=XB.y,e=XB.z;XB.set(a*c+YB.x*s,b*c+YB.y*s,e*c+YB.z*s);YB.set(YB.x*c-a*s,YB.y*c-b*s,YB.z*c-e*s)}
   Mb.makeBasis(XB,YB,ZB);Mb.scale(ZB.setScalar(this.taille));Mb.setPosition(x,y,z);this.g.matrix.copy(Mb);this.g.matrixWorldNeedsUpdate=true
  }
  // Où sont, dans la ville, la main qui tient, la main qui tire, le dos de la flèche.
  point(o,y,z){return o.set(0,y,z).applyMatrix4(this.g.matrix)}
  finit(){town.remove(this.g);this.m.geometry.dispose()}
 }
 // ---- Ce que voit l'archer -------------------------------------------------------------------------------------------------------------------------------
 // En joue, l'image se resserre sur la cible ; l'arc, lui, reste vu comme on le voit vraiment : entier, courbé, la corde tirée jusqu'à la joue, les doigts autour de la poignée.
 // Il se dessine donc avec son propre angle (`vue`), par-dessus la ville. Repère de l'œil : x à droite, y en haut, la cible vers -z.
 const long3=(x,y,z)=>hypot(x,y,z)||1,uni3=v=>{const l=long3(...v);return v.map(x=>x/l)},vec3=(p,q)=>[p[1]*q[2]-p[2]*q[1],p[2]*q[0]-p[0]*q[2],p[0]*q[1]-p[1]*q[0]]
 // Une lame de tôle qui suit une courbe : P(u) son milieu, N(u) son dehors, ra et rb ses demi-épaisseurs ; de a0 à a1 autour d'elle. Fermée, elle fait une phalange ; ouverte, une plaque.
 const lame9=(M,P,N,ra,rb,c,{a0=0,a1=tau,nu=9,nv=14,plein=true}={})=>{const U=plein?[0,.05,.13,.26,.5,.74,.87,.95,1]:[0,.07,.2,.4,.6,.8,.93,1],E=plein?[0,.70,.95,1.02,1,1.02,.99,.74,0]:[.93,1,1,1,1,1,1.03,.95],K=plein?[.5,.62,.9,1,1,1,.96,.7,.5]:[.55,.95,1,1,1,1,1,.6]
  M.patch((x,v,i,j)=>{const u=U[i],p=P(u),q0=P(max(0,u-.03)),q1=P(min(1,u+.03)),t9=uni3(q1.map((w,k)=>w-q0[k])),n0=N(u),d=n0[0]*t9[0]+n0[1]*t9[1]+n0[2]*t9[2],n=uni3(n0.map((w,k)=>w-d*t9[k])),b=vec3(t9,n),w=a0+(a1-a0)*v,bord=!plein&&(j===0||j===nv)?.94:1,A9=ra(u)*E[i]*cos(w)*bord,B9=rb(u)*E[i]*sin(w)*bord;return [p[0]+n[0]*A9+b[0]*B9,p[1]+n[1]*A9+b[1]*B9,p[2]+n[2]*A9+b[2]*B9,K[i]*(bord<1?.6:1)]},U.length-1,nv,c,{out:P(.5)})}
 const ligne3=(...L)=>u=>{const x=clamp(u)*(L.length-1),i=min(L.length-2,floor(x)),k=x-i,a=L[max(0,i-1)],b=L[i],c=L[i+1],d=L[min(L.length-1,i+2)];return b.map((_,m)=>.5*(2*b[m]+(c[m]-a[m])*k+(2*a[m]-5*b[m]+4*c[m]-d[m])*k*k+(3*b[m]-a[m]-3*c[m]+d[m])*k*k*k))}
 const versY=d=>{const [x,y,z]=uni3(d);return [atan2(x,z),Math.acos(clamp(y,-1,1))]}
 // La manchette évasée et l'avant-bras, du poignet W vers le coude, le long de d.
 const manche9=(M,W,d,k)=>{const h=hue,[ry,rx]=versY(d);M.at(...W,ry,()=>{M.tube([[.050,-.030,.5],[.060,-.012],[.067,.010],[.070,.034],[.062,.040,.6]],h.metal,{n:26});M.tube([[.058,.026,.6],[.068,.044],[.082,.080],[.102,.128],[.113,.150],[.106,.153,.6],[.080,.100,.45]],h.trim,{n:28}).hoop(.112,.151,.0085,h.brass,{n:28});M.hoop(.071,.030,.0055,h.brass,{n:26});for(let i=0;i<7;i++){const a=i/7*tau+.3;M.stud(.079*sin(a),.074,-.079*cos(a),.0070,h.gold,.7,8)}
   M.tube([[.060,.095,.4],[.072,.112],[.080,.200],[.084,.330],[.083,.560],[.082,1.05]],h.metal,{n:26,ridge:.010,rw:.3});M.tube([[.084,.205,.7],[.091,.213],[.092,.244],[.085,.252,.7]],h.trim,{n:26})},{rx,s:k})}
 // La main qui tient. L'origine est au milieu de la poignée ; les doigts en font le tour par-devant et se referment à droite, le pouce passe par-dessus.
 const tient9=M=>{const h=hue,tour=(y,R)=>f=>[-R*sin(f),y,R*cos(f)],arc=(y,R,f0,f1)=>u=>tour(y,R)(mix(f0,f1,u)),dehors=(f0,f1)=>u=>{const f=mix(f0,f1,u);return [-sin(f),0,cos(f)]};M.on('fistL')
  for(let i=0;i<4;i++){const y=.053-i*.0372,g=[1,1.05,1.02,.92][i],R=.0465,L=[[1.18,2.36,h.metal],[2.24,3.42,h.trim],[3.30,4.40*(i===3?.97:1),h.metal]];for(const [f0,f1,c] of L)lame9(M,arc(y,R,f0,f1),dehors(f0,f1),()=>.0172*g,()=>.0186*g,c,{nv:12});const q=tour(y,.0665)(1.20);M.stud(...q,.0088,h.gold,.9,8)}
  // La paume, puis deux plaques sur le dos de la main, du poignet aux jointures.
  const W=[-.082,-.014,.146],P=ligne3([.006,-.003,.052],[-.034,-.006,.094],W),N=()=>[-.80,.34,-.22];lame9(M,P,N,u=>mix(.040,.050,u),u=>mix(.074,.056,u),h.leather,{nv:16})
  const dos=ligne3([-.048,-.002,.006],[-.054,-.004,.052],[-.068,-.010,.100],[-.086,-.014,.142]);lame9(M,u=>dos(.02+.55*u),N,()=>.030,()=>.076,h.metal,{a0:-1.45,a1:1.45,plein:false,nv:14});lame9(M,u=>dos(.42+.56*u),N,()=>.036,u=>mix(.074,.062,u),h.trim,{a0:-1.55,a1:1.55,plein:false,nv:14})
  // Le pouce, posé contre la poignée.
  lame9(M,ligne3([-.006,.050,.100],[.026,.052,.080],[.047,.050,.046]),()=>[.72,.60,.34],u=>mix(.021,.018,u),()=>.021,h.trim,{nv:12});lame9(M,ligne3([.044,.050,.054],[.056,.044,.022],[.054,.034,-.012]),()=>[.92,.36,.10],u=>mix(.0180,.0155,u),()=>.0195,h.metal,{nv:12})
  manche9(M,W,[-.56,-.10,.82],1)}
 // La main qui tire. L'origine est à l'encoche : l'index au-dessus de la flèche, deux doigts dessous, la corde dans le pli de la dernière phalange.
 const tire9=M=>{const h=hue;M.on('fistR');for(const [i,y] of [[0,.0345],[1,-.0345],[2,-.0705],[3,-.1040]]){const petit=i===3,k=petit?.90:1,C9=petit?ligne3([.086,y*.88,.078],[.084,y*.95,.034],[.062,y,.004],[.036,y,.014],[.026,y+.002,.048],[.040,y+.004,.070]):ligne3([.086,y*.84,.080],[.086,y*.92,.030],[.058,y,-.014],[.022,y,-.0300],[-.0140,y,-.0230],[-.0290,y,.0040],[-.0240,y,.0260]),dehors=u=>{const p=C9(u);return [p[0]-.018,0,p[2]-.034]}
   for(const [de,a9,c,r] of [[0,.42,h.trim,.0182],[.35,.70,h.metal,.0174],[.63,1,h.trim,.0162]])lame9(M,u=>C9(mix(de,a9,u)),u=>dehors(mix(de,a9,u)),()=>r*k,()=>(r+.0010)*k,c,{nv:12});const K=C9(.02);M.stud(K[0]+.017,K[1],K[2]-.012,.0088,h.gold,.9,8)}
  const W=[.092,-.046,.206],P=ligne3([.070,-.030,.070],[.082,-.036,.130],W),N=()=>[.92,.14,-.10];lame9(M,P,N,u=>mix(.034,.046,u),u=>mix(.078,.055,u),h.leather,{nv:16});const dos=ligne3([.092,-.028,.062],[.104,-.032,.108],[.112,-.038,.152],[.108,-.044,.196]);lame9(M,u=>dos(.02+.55*u),N,()=>.022,()=>.082,h.metal,{a0:-1.5,a1:1.5,plein:false,nv:14});lame9(M,u=>dos(.42+.56*u),N,()=>.029,u=>mix(.078,.062,u),h.trim,{a0:-1.55,a1:1.55,plein:false,nv:14})
  {const P9=ligne3([.074,.034,.150],[.058,.040,.112],[.040,.032,.086],[.016,.014,.074],[-.002,.000,.070]);for(const [de,a9,c,r] of [[0,.60,h.trim,.0195],[.50,1,h.metal,.0176]])lame9(M,u=>P9(mix(de,a9,u)),()=>[-.25,.90,.34],()=>r,()=>r+.0012,c,{nv:12})}
  manche9(M,W,[.05,-.30,.95],1)}
 A.gantelets=k=>{const M=new Smith();(k==='tient'?tient9:tire9)(M);return M.suitGeometry()}
 // L'angle propre de l'arc : ses points se resserrent autour du milieu de l'image, et sa profondeur se range tout contre l'œil.
 const loupe9={value:1},contre=m=>{const avant=m.onBeforeCompile,k0=m.customProgramCacheKey;m.customProgramCacheKey=()=>(k0?.call(m)||'')+'-vue12';m.onBeforeCompile=s=>{avant?.(s);s.uniforms.uLoupe12=loupe9;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float uLoupe12;').replace('#include <project_vertex>','#include <project_vertex>\n gl_Position.xy*=uLoupe12;gl_Position.z=-gl_Position.w+(gl_Position.z+gl_Position.w)*.05;')};return m}
 const mains9=new Map();let bois9=null;A.loupe=loupe9
 A.Vue=class{
  constructor(k,plume,corps){
   this.g=new T.Group();this.g.userData.q='tir';this.g.matrixAutoUpdate=false;this.g.visible=false;world.add(this.g)
   const arc=this.arc=new A.Arc(k);town.remove(arc.g);this.g.add(arc.g);bois9??=contre(layered?(()=>{const m=cityMaterial(),av=m.onBeforeCompile;m.onBeforeCompile=s=>{av(s);s.uniforms.uAbri={value:1}};return m})():cityMaterial());arc.m.material=bois9;arc.m.castShadow=false;for(let i=0;i<arc.n;i++)arc.P0[i*3]*=1.22 // de si près, une branche un peu plus large se lit mieux
   const p9=A.plumes[plume]||A.plumes.ecarlate;this.f=new T.Group();this.g.add(this.f);const pl=c=>contre(new T.MeshLambertMaterial({vertexColors:true,color:c}));this.pl=[pl(p9.a),pl(p9.b)]
   for(const [g,m] of [[futBois(),bois9],[vane([0,tau/3]),this.pl[0]],[vane([-tau/3]),this.pl[1]]])this.f.add(new T.Mesh(g,m))
   let u=null;corps?.root.traverse(m=>{if(!u&&m.isMesh&&m.material?.userData?.suit)u=m.material.userData});this.peau=typeof suitMaterial==='function'&&!R.software?contre(suitMaterial(u?{palette:u.palette,motif:u.motif}:undefined)):new T.MeshLambertMaterial({color:0x8fa6c8})
   for(const n of ['tient','tire']){let g=mains9.get(n);if(!g)mains9.set(n,g=A.gantelets(n));this[n]=new T.Mesh(g,this.peau);this.g.add(this[n])}
   this.g.traverse(m=>{if(m.isMesh){m.frustumCulled=false;m.castShadow=false;m.receiveShadow=false;m.renderOrder=20}});this.k=0;this.x={T:null}}
  // k : de rien (0) à en joue (1) ; e : la tension ; fov et large : l'image ; tremble : la main ; flèche : encochée ou partie.
  pose({k,e,d,fov,aspect,mx=0,my=0,fleche=true,prend=1}){
   const o=ease(clamp(k));this.g.visible=k>.004;if(!this.g.visible)return;const s9=clamp((aspect-.5)/.8),V9=mix(74,52,s9);loupe9.value=Math.tan(fov*PI/360)/Math.tan(V9*PI/360)
   const S9=mix(.88,1.0,s9),D9=this.arc.D,penche=mix(.34,.62,s9),zN=-mix(.64,.60,s9),x0=mix(-.034,-.078,s9)+mx,y0=mix(-.275,-.256,s9)+my-.70*(1-o)-.020*(1-e);this.arc.tire(e,d)
   const L=D9.vide+D9.allonge,z0=zN-L*S9 // la poignée ne bouge pas : c'est la main droite qui recule jusqu'à la joue
   this.arc.taille=S9;const M4=this.M4??=new T.Matrix4(),E4=this.E4??=new T.Euler(),Q4=this.Q4??=new T.Quaternion(),v=this.v??=V(),q=this.q??=V();E4.set(-.62*(1-o),.10*(1-o),penche+.35*(1-o));Q4.setFromEuler(E4);M4.compose(v.set(x0,y0,z0),Q4,q.setScalar(S9));this.arc.g.matrix.copy(M4);this.arc.g.matrixWorldNeedsUpdate=true
   const zc=this.arc.coche.z;for(const [m,y,z] of [[this.tient,A.main,0],[this.tire,0,zc+(prend<1?.16*(1-prend):0)]]){m.matrixAutoUpdate=false;m.matrix.copy(M4).multiply((this.M6??=new T.Matrix4()).makeTranslation(prend<1&&m===this.tire?.10*(1-prend):0,y+(prend<1&&m===this.tire?-.12*(1-prend):0),z));m.matrixWorldNeedsUpdate=true}
   this.f.visible=fleche;this.f.matrixAutoUpdate=false;this.f.matrix.copy(M4).multiply(this.M6.makeTranslation(0,0,zc-L9));this.f.matrixWorldNeedsUpdate=true}
  // L'œil bouge : l'arc le suit.
  suis(cam){cam.updateMatrixWorld();this.g.matrix.copy(cam.matrixWorld);this.g.matrixWorldNeedsUpdate=true}
  finit(){world.remove(this.g);this.arc.m.geometry.dispose();for(const m of [...this.pl,this.peau])m.dispose();for(const m of this.f.children)m.geometry.dispose()}
 }
 // ---- Les flèches --------------------------------------------------------------------------------------------------------------------------------------------
 // Repère d'une flèche : la pointe à l'origine, le fût vers +z. Les plumes prennent la couleur de qui tire.
 const PL=(k,nom,a,b)=>A.plumes[k]={k,nom,a,b}
 PL('ecarlate','Écarlate',0xe0342c,0xfff0d2);PL('azur','Azur',0x2f6fd6,0xf6f0e2);PL('safran','Safran',0xf5b52e,0x7a3a1c);PL('menthe','Menthe',0x35b58a,0xfdf4dc);PL('prune','Prune',0x8a3fa8,0xf3d9f0);PL('neige','Neige',0xf7f4ec,0xc8342a)
 let bois=null,plume=null,coq=null,eclats=null;const L9=A.LONG,I4=new T.Matrix4(),nul=new T.Matrix4().makeScale(0,0,0),kc=new T.Color(),DB=V(),PB=V(),QB=new T.Quaternion()
 const futBois=()=>{const M=new Mason();M.lathe(0,0,L9*.5,[[.0140,-L9*.5+.055],[.0152,-L9*.2],[.0152,L9*.2],[.0130,L9*.5]],0xd9ab6c,3,10,{rx:PI/2});M.lathe(0,0,.058,[[0,-.058],[.0085,-.040],[.0205,-.006],[.0150,.006],[.0165,.026]],0x9aa9bd,0,8,{rx:PI/2});M.lathe(0,0,L9-.006,[[.0118,-.020],[.0165,-.014],[.0160,.010],[.0085,.016]],0xfff1d0,0,7,{rx:PI/2});for(const z of [.090,L9-.235,L9-.045])M.lathe(0,0,z,[[.0132,-.012],[.0165,0],[.0132,.012]],0xb8402f,9,7,{rx:PI/2});return M.geometry()}
 // Une plume : la hampe, le milieu, le bord ; les barbes penchent vers l'encoche, une sur deux est plus claire, et le bord a une petite brèche.
 const vane=liste=>{const g=new T.BufferGeometry(),P=[],N9=[],K=[],I=[],n=10;for(const a of liste){const s=sin(a),c=cos(a);for(const f of [1,-1]){const o=P.length/3;for(let i=0;i<=n;i++){const u=i/n,h=.073*(u<.70?sin(PI/2*u/.70)**.75:1-.12*(u-.70)/.30)*(i===4?.86:1),z=L9-.238+.182*u;for(const [v,k] of [[0,.58],[.45,.90],[1,1.05]]){const r=.0105+h*v;P.push(s*r,c*r,z+.036*v*(1-.30*u));N9.push(c*f,-s*f,.12);const e=k*(i%2?1:.80);K.push(e,e,e)}}for(let i=0;i<n;i++)for(const j of [0,1]){const q=o+i*3+j,r=q+3;f>0?I.push(q,q+1,r,q+1,r+1,r):I.push(q,r,q+1,q+1,r,r+1)}}}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('color',new T.Float32BufferAttribute(K,3));g.setIndex(I);return g}
 // Une flèche fendue : quatre éclats du fût, ouverts comme une fleur autour de celle qui l'a prise par le dos.
 const fendu=()=>{const M=new Mason();for(let i=0;i<4;i++){const a=i*PI/2+.4,s=sin(a),c=cos(a);M.strand(Array.from({length:8},(_,j)=>{const u=j/7,r=.010+.105*u*u*(i%2?1:.78);return [s*r,c*r,L9*.42+L9*.50*u*(1-.10*u*(i%2))]}),u=>.0095*(1-.55*u),i%2?0xe6bd80:0xc58f50,0,5)}M.lathe(0,0,L9*.41,[[.014,-.012],[.019,0],[.014,.012]],0xb8402f,9,7,{rx:PI/2});return M.geometry()}
 A.poser=()=>{
  if(bois)return;const m=(g,mt,n)=>{const o=new T.InstancedMesh(g,mt,n);o.count=0;o.frustumCulled=false;o.castShadow=false;o.userData.q='tir';town.add(o);return o};bois=m(futBois(),A.matiere(true),A.max);const mt=new T.MeshLambertMaterial({vertexColors:true});if(layered){mt.onBeforeCompile=colle;mt.customProgramCacheKey=()=>'plume12'}
  plume=m(vane([0,tau/3]),mt,A.max);coq=m(vane([-tau/3]),mt,A.max);eclats=m(fendu(),A.matiere(),6);for(const o of [plume,coq])o.setColorAt(0,kc.setHex(0xffffff));A.m={bois,plume,coq,eclats}
 }
 // Une flèche : la place de sa pointe et sa direction (ville), ou celles-ci dans le repère de la chose qu'elle a touchée (o).
 A.neuve=(k='ecarlate',e=1)=>{A.poser();const L=A.fleches;if(L.length>=A.max-1){const i=L.findIndex(f=>f.etat==='plantee');L.splice(max(0,i),1)}const f={k,e,x:0,y:-50,z:0,dx:-1,dy:0,dz:0,t:9,amp:0,o:null,etat:'corde',roule:Math.random()*tau,fendue:false};L.push(f);return f}
 A.ote=f=>{const i=A.fleches.indexOf(f);if(i>=0)A.fleches.splice(i,1)}
 A.vide=()=>{A.fleches.length=0;if(bois){bois.count=plume.count=coq.count=eclats.count=0}}
 // Où elle est vraiment : utile aux flèches qui tournent avec la roue ou partent avec un pantin.
 A.lieu=(f,p,q)=>{p.set(f.x,f.y,f.z);q.set(f.dx,f.dy,f.dz);if(f.o){f.o.updateWorldMatrix(true,false);I4.copy(town.matrixWorld).invert().multiply(f.o.matrixWorld);p.applyMatrix4(I4);q.transformDirection(I4)}return f}
 A.trace=d=>{
  if(!bois)return;let n=0,e=0
  for(const f of A.fleches){
   f.t+=d;A.lieu(f,PB,DB);ZB.copy(DB).negate();XB.set(ZB.z,0,-ZB.x);if(XB.lengthSq()<1e-6)XB.set(1,0,0);XB.normalize();YB.crossVectors(ZB,XB)
   if(f.amp&&f.t<1.1){const w=f.amp*sin(f.t*74)*Math.exp(-f.t*6.5);ZB.addScaledVector(YB,w).addScaledVector(XB,w*.35).normalize();XB.crossVectors(YB,ZB).normalize();YB.crossVectors(ZB,XB)}
   if(f.etat==='vol')f.roule+=d*16;I4.makeBasis(XB,YB,ZB);I4.multiply(Mb.makeRotationZ(f.roule));I4.scale(ZB.setScalar(f.e));I4.setPosition(PB)
   if(f.fendue){if(e<6){eclats.setMatrixAt(e++,I4)}bois.setMatrixAt(n,nul);plume.setMatrixAt(n,nul);coq.setMatrixAt(n,nul)}else{bois.setMatrixAt(n,I4);plume.setMatrixAt(n,I4);coq.setMatrixAt(n,I4)}
   const p=A.plumes[f.k]||A.plumes.ecarlate;plume.setColorAt(n,kc.setHex(p.a));coq.setColorAt(n,kc.setHex(p.b));n++
  }
  bois.count=plume.count=coq.count=n;eclats.count=e;for(const o of [bois,plume,coq,eclats])o.instanceMatrix.needsUpdate=true;if(plume.instanceColor)plume.instanceColor.needsUpdate=coq.instanceColor.needsUpdate=true
 }
}
//@@ butte.js
'use strict'
// La butte. Le pas de tir des Lices et tout ce que l'on y vise, posés sur la colline du couchant : quatre paillons, la roue, les pantins, les pommes, la cloche.
// Ici, les formes, leur place, leur mouvement et ce qu'une flèche rencontre. Le concours lui-même est dans tiralarc.js, les arcs et les flèches dans archerie.js.
// Repère de la ville : on tire vers le couchant (-x) ; le sol de la colline est celui du pays (lande.sol).
const butte12={
 pas:{x:-51.15,z:57.7}, // où l'on tire
 // Les paillons : place, rayon, distance peinte sur leur planchette (en pas), hauteur du centre.
 paillons:[{x:-62.6,z:54.5,r:.80,pas:12,h:1.16},{x:-70.2,z:61.3,r:.74,pas:20,h:1.12},{x:-79.4,z:54.7,r:.72,pas:30,h:1.14},{x:-89.6,z:60.3,r:.72,pas:40,h:1.14}],
 anneaux:[[.24,10],[.44,8],[.63,6],[.82,4],[1.02,2]], // part du rayon, points : or, bleu, crème, rouge, crème
 roue:{x:-66.3,z:57.9,h:2.12,R:1.08,r:.33,a:0,w:.9},
 rail:{x:-74.4,z0:49.9,z1:64.9,h:.30,s:1.3},
 lanceur:{x:-64.2,z:61.4},
 cloche:{x:-93.6,z:55.1,h:2.62,r:.62,a:0,va:0},
 mats:[[-57.6,60.35,3.5,1.55,.46,0x2f8f6a,0xf6ead0],[-59.4,52.7,3.7,1.55,.46,0xc8342a,0xf6ead0]], // x, z, hauteur, longueur et largeur de la flamme, ses couleurs
 vent:{h:0,f:.4,vu:.4}, // d'où il vient (cap de la ville), sa force, celle que montrent les fanions
 bati:false,mobiles:[],drapeaux:[]
}
{
 const B=butte12,sol=(x,z)=>lande.sol(x,z),PAILLE=0xe2c57c,PAILLE2=0xc99f4e,CREME=0xf8efdb,ROUGE=0xc8342a,BLEU=0x2b5cad,OR=0xf4c234,LAITON=0xf0b445,BRONZE=0xb9803a,VERT=0x2f7d52,CHENE=0x6b4529 // OR se peint, LAITON et BRONZE brillent (batisse.js, metaux)
 // Vers le tireur : l'angle d'un objet dont la face (-z) le regarde.
 const face=(x,z)=>atan2(B.pas.x-x,B.pas.z-z)+PI
 B.face=face
 // ---- Un paillon : une galette de paille cordée, sa toile peinte, son chevalet --------------------------------
 // Repère : le centre du paillon, la face vers -z.
 const galette=(M,r,e=.20)=>{
  const n=36,rangs=6;M.lathe(0,0,0,[[0,-e*.5],[r*.985,-e*.5],[r*1.02,-e*.32],[r*1.035,0],[r*1.02,e*.32],[r*.97,e*.5],[0,e*.5]],PAILLE,9,n,{rx:PI/2})
  for(let i=0;i<2;i++){const q=r*(1-i/rangs)-.02;if(q>.05)M.lathe(0,0,e*.5+.004,[[q-.052,-.012],[q-.026,.020],[q,-.012]],i%2?PAILLE:PAILLE2,9,max(12,n-i*3),{rx:PI/2})} // le dos, que l'on aperçoit à peine, montre ses premiers tours de corde
  for(const v of [-.62,0,.62])M.lathe(0,0,v*e*.52,[[r*1.028,-.013],[r*1.052,0],[r*1.028,.013]],PAILLE2,9,n,{rx:PI/2})
  // Les liens : une ficelle qui passe d'une face à l'autre, tout autour.
  for(let i=0;i<14;i++){const a=i*tau/14+.2;M.box(r*1.045*sin(a),r*1.045*cos(a),0,.030,.022,e*.98,0x9a6a34,9,{rz:-a})}
 }
 // La toile peinte : cinq anneaux tracés au compas, usés par endroits, un filet brun entre deux couleurs. n : la finesse du tour ; g : ses blessures (trous de pointes, une pièce recousue).
 const toile=(M,r,L=B.anneaux,C=[OR,BLEU,CREME,ROUGE,CREME],z=-.105,n=42,g=null)=>{
  const de=M.n,Z=z-.0035*L.length;for(let i=L.length-1;i>=0;i--){const q=min(1,L[i][0])*r,o=i?L[i-1][0]*r-.004:0;M.at(0,0,Z,0,()=>M.lathe(0,0,0,o?[[q,0],[mix(q,o,.5),.0005],[o,.001]]:[[q,0],[q*.45,.0005],[0,.001]],C[i],9,n,{rx:-PI/2}))}
  for(let i=0;i<L.length-1;i++){const q=L[i][0]*r;M.at(0,0,Z-.0015,0,()=>M.lathe(0,0,0,[[q-.0065,0],[q+.0065,.0008]],0x3b2417,0,n,{rx:-PI/2}))}
  M.glaze(de,(x,y,w)=>1-.13*(.5+.5*sin(x*7.3+y*9.1+w*6.7))*(.5+.5*sin(y*17.3-w*13.9+x*11.1))) // le soleil et la pluie ne passent pas partout pareil
  if(!g)return;const trou=(x,y,e)=>M.at(x,y,Z-.0026,0,()=>M.lathe(0,0,0,[[e,0],[0,.0005]],0x24160e,0,7,{rx:-PI/2}))
  for(let i=0;i<20;i++){const a=g(tau),d=r*.60*sqrt(g())*g(.35,1);trou(d*sin(a),d*cos(a),g(.0055,.0095))}
  {const a=g(tau),d=r*g(.66,.74),X=d*sin(a),Y=d*cos(a),e=r*.115,k=g(-.5,.5);M.at(X,Y,Z-.0030,0,()=>{M.sheet([[e,-e*.86,0],[-e*.94,-e,0],[-e,e*.90,0],[e*.92,e,0]],0xd9c39a,9,{single:true});for(let j=0;j<4;j++)for(let i=0;i<4;i++){const u=(i-1.5)*e*.52,[x,y]=[[u,e],[e,u],[u,-e],[-e,u]][j];M.box(x,y,-.002,j%2?e*.34:.0055,j%2?.0055:e*.34,.003,0x6a4426,0,{skip:'b'})}},{rz:k})} // une pièce, seize points de couture
 }
 const brins=(M,r,g,n=16)=>{for(let i=0;i<n;i++){const a=g(tau),q=r*1.03,l=g(.05,.13),s=sin(a),c=cos(a),t=g(-.5,.5);M.strand([[q*s,q*c,g(-.06,.06)],[(q+l)*s+t*.05*c,(q+l)*c-t*.05*s,g(-.10,.08)]],u=>.007*(1-.6*u),i%3?PAILLE:0xf0dda0,0,3)}}
 // Le chevalet : trois pieds, une traverse où repose le paillon, une chaîne.
 const chevalet=(M,h,r,pied)=>{ // pied(x,z) : hauteur du sol sous un pied, comptée depuis le centre
  for(const s of [-1,1]){const x=s*(r*.62+.10),y0=pied(x*1.22,-.02);M.strand([[x*.34,r*.98,.20],[x*1.22,y0-.08,-.02]],()=>.050,CHENE,3,7)}
  {const y0=pied(0,1.02);M.strand([[0,r*.92,.22],[0,y0-.08,1.02]],()=>.046,CHENE,3,7)}
  M.box(0,-r-.055,.04,r*1.72,.085,.30,0x7d5230,3);for(const s of [-1,1])M.cyl(s*r*.76,-r-.03,-.12,.022,.022,.10,iron,0,6,{rx:PI/2});M.lathe(0,r*.98+.03,.20,[[.075,-.05],[.085,0],[.075,.05]],iron,0,9,{rz:PI/2})
 }
 // La planchette des pas : un chiffre romain, en bâtons peints.
 const romain=n=>'X'.repeat(floor(n/10))+(n%10?'I'.repeat(n%10):''),planchette=(M,x,y,z,n)=>M.at(x,y,z,.18,()=>{M.box(0,-.10,.02,.055,.62,.05,CHENE,3);M.box(0,.22,0,.62,.27,.045,0xb98a52,11);const T9=romain(n),w=.088,x0=(T9.length-1)*w/2;[...T9].forEach((c,i)=>{const X=x0-i*w;if(c==='X')for(const s of [-1,1])M.box(X,.22,-.026,.018,.17,.008,0x3b2417,0,{rz:s*.42,skip:'b'});else M.box(X,.22,-.026,.018,.165,.008,0x3b2417,0,{skip:'b'})})})
 // ---- Les pantins : un sac de paille sur sa croix, un seau pour heaume, une cible au ventre, un chariot -----------
 const pantin=(M,c,k)=>{
  M.box(0,.10,0,.80,.09,.42,0x8a5a34,3);for(const s of [-1,1])for(const f of [-1,1])M.cyl(s*.28,.07,f*.20,.095,.095,.05,CHENE,3,11,{rx:PI/2});M.cyl(0,.62,0,.036,.042,1.02,CHENE,3,7)
  M.box(0,1.16,.01,1.02,.062,.062,CHENE,3);for(const s of [-1,1]){M.strand([[s*.16,1.17,0],[s*.34,1.16,.0],[s*.49,1.12,-.02]],[.115,.100,.082],c,9,9);for(let i=0;i<5;i++)M.strand([[s*.49,1.12,-.02],[s*(.60+.02*(i%2)),1.05+.045*i-.05,-.05+.03*(i%3)]],()=>.012,PAILLE,0,3)}
  M.lathe(0,.62,0,[[.16,0],[.255,.05],[.285,.20],[.250,.40],[.235,.52],[.16,.62]],c,9,16,{sz:.82,fade:.8});M.lathe(0,.77,0,[[.268,-.022],[.285,0],[.268,.022]],0x5a3320,9,16,{sz:.84});for(let i=0;i<9;i++){const a=i*tau/9;M.strand([[.20*sin(a),.65,.17*cos(a)],[.255*sin(a),.50+.03*(i%2),.215*cos(a)]],()=>.014,PAILLE,0,3)}
  M.at(0,.96,-.236,0,()=>{M.lathe(0,0,0,[[.215,0],[0,.004]],CREME,9,32,{rx:-PI/2});M.lathe(0,0,-.004,[[.144,0],[0,.003]],ROUGE,9,28,{rx:-PI/2});M.lathe(0,0,-.008,[[.073,0],[0,.003]],OR,9,20,{rx:-PI/2})})
  // La tête : toile bourrée, deux boutons, une bouche cousue.
  M.ball(0,1.46,0,.212,.222,.205,0xe6cfa0,9,14);for(const s of [-1,1]){M.lathe(s*.080,1.490,-.192,[[.034,0],[.030,.010],[0,.012]],0x2a1a14,0,9,{rx:-PI/2});for(const q of [-1,1])M.box(s*.080+q*.008,1.490,-.207,.004,.024,.002,0xe6cfa0,0)}
  for(let i=0;i<5;i++){const u=(i-2)*.032;M.box(u,1.392+u*u*9,-.199+u*u*1.3,.006,.030,.008,0x6a2f22,0)}M.strand([[-.078,1.440,-.196],[-.040,1.396,-.203],[0,1.388,-.204],[.040,1.396,-.203],[.078,1.440,-.196]],()=>.0065,0x6a2f22,0,4)
  if(k%2)M.at(0,1.64,.0,0,()=>{M.lathe(0,0,0,[[.225,-.10],[.200,.10],[.195,.13],[.0,.135]],0x8f9db4,0,16);for(const y of [-.07,.07])M.lathe(0,y,0,[[.226-y*.16,-.013],[.236-y*.16,0],[.226-y*.16,.013]],iron,0,16);M.strand([[-.215,.0,0],[-.20,.17,-.06],[0,.235,-.09],[.20,.17,-.06],[.215,0,0]],()=>.010,iron,0,4)},{rz:.13,rx:-.08}) // un seau
  else M.at(0,1.62,0,0,()=>{M.lathe(0,0,0,[[.40,-.030],[.39,-.006],[.235,.028],[.215,.13],[.145,.205],[0,.22]],0xd9b25a,9,16);M.lathe(0,.034,0,[[.240,0],[.232,.045]],ROUGE,9,16)},{rz:-.10}) // un chapeau
 }
 // ---- La cloche et sa potence, tout en haut -----------------------------------------------------------------------
 const potence=M=>{const {x,z,h}=B.cloche,y=sol(x,z);M.at(x,y,z,face(x,z),()=>{for(const s of [-1,1]){M.box(s*1.02,1.55,0,.20,3.5,.20,CHENE,3,{fade:.7});M.box(s*1.02,.10,0,.44,.38,.44,limestone,2);M.box(s*.70,2.86,0,.12,.92,.12,CHENE,3,{rz:s*.78});M.box(s*1.02,.9,.42,.12,1.9,.12,CHENE,3,{rx:-.42})}M.box(0,3.26,0,2.62,.24,.24,CHENE,3);for(const s of [-1,1])M.lathe(s*1.31,3.26,0,[[.150,-.06],[.172,-.045],[.172,.0],[.150,.018],[.142,.040],[.118,.066],[.066,.086],[0,.092]],LAITON,0,22,{rz:-s*PI/2})
   for(const s of [-1,1]){M.at(0,3.44,0,s>0?0:PI,()=>craft.pan9(M,2.9,.62,.40,0xa8452d));M.box(s*1.02,3.56,0,.15,.56,.15,CHENE,3)}M.box(0,3.86,0,2.94,.10,.13,0x8a3a26,4)})}
 const cloche=M=>{const n=40;M.lathe(0,0,0,[[.548,-.672],[.572,-.655],[.585,-.620],[.578,-.585],[.548,-.545],[.505,-.480],[.462,-.415],[.424,-.350],[.392,-.270],[.368,-.190],[.350,-.110],[.334,-.040],[.312,.010],[.276,.056],[.222,.092],[.150,.118],[.070,.130],[0,.133]],BRONZE,0,n)
  M.lathe(0,0,0,[[.544,-.668],[.512,-.560],[.442,-.420],[.372,-.270],[.330,-.080],[.250,.020],[0,.050]].reverse(),0x4a2f1a,0,28) // dedans, l'ombre et la suie
  for(const [y,r,e] of [[-.552,.556,.013],[-.520,.534,.008],[-.402,.458,.009],[-.180,.369,.009],[-.150,.362,.013],[-.022,.331,.010]])M.lathe(0,y,0,[[r-.006,-e],[r+e*.9,-e*.35],[r+e*.9,e*.35],[r-.006,e]],LAITON,0,n) // les filets que le tourneur a laissés
  for(let i=0;i<8;i++){const a=i*PI/4,y=-.292,r=.400;M.at((r+.004)*sin(a),y,-(r+.004)*cos(a),-a,()=>{M.lathe(0,0,0,[[.036,0],[.032,.008],[.016,.012],[0,.013]],LAITON,0,14,{rx:-PI/2});for(let k=0;k<10;k++){const b=k*tau/10,l=k%2?.060:.074;M.sheet([[.037*sin(b-.20),.037*cos(b-.20),-.002],[l*sin(b),l*cos(b),-.001],[.037*sin(b+.20),.037*cos(b+.20),-.002]],LAITON,0)}},{rx:-.13})}
  for(const s of [-1,1])M.strand([[s*.055,.10,0],[s*.085,.17,0],[s*.05,.235,0],[0,.255,0]],()=>.026,BRONZE,0,9);M.lathe(0,.20,0,[[.05,-.07],[.085,-.03],[.085,.03],[.05,.07]],iron,0,14,{rz:PI/2}) // les anses et l'axe
  M.cyl(0,-.34,0,.024,.020,.60,iron,0,10);M.lathe(0,-.70,0,[[0,-.150],[.030,-.146],[.036,-.112],[.078,-.090],[.108,-.050],[.118,0],[.108,.050],[.078,.090],[.030,.112]],iron,0,18)
 }
 // ---- La roue : six rais, une jante, quatre petites cibles, un moyeu doré --------------------------------------------
 const roue=M=>{const {R,r}=B.roue;M.lathe(0,0,0,[[R-.055,-.045],[R+.050,-.045],[R+.050,.045],[R-.055,.045],[R-.055,-.045]],0x8a5a34,3,34,{rx:PI/2});for(let i=0;i<4;i++)M.box(0,0,.012+.004*(i%2),.095,2*R-.06,.060,i%2?VERT:CREME,11,{rz:i*PI/4+PI/8});M.lathe(0,0,0,[[0,-.13],[.06,-.128],[.12,-.112],[.155,-.08],[.17,-.04],[.17,.09],[0,.11]],LAITON,0,24,{rx:PI/2})
  for(let i=0;i<4;i++){const a=i*PI/2;M.at(R*sin(a),R*cos(a),-.045,0,()=>{M.lathe(0,0,0,[[0,-.05],[r*.97,-.05],[r*1.03,0],[r*.97,.05],[0,.05]],PAILLE,9,32,{rx:PI/2});toile(M,r,[[.34,10],[.68,8],[1,6]],[OR,ROUGE,CREME],-.052,34);M.lathe(0,0,0,[[r*1.02,-.014],[r*1.05,0],[r*1.02,.014]],0x9a6a34,9,32,{rx:PI/2})})}
  for(let i=0;i<8;i++){const a=i*PI/4+PI/8,c=[ROUGE,OR,BLEU,CREME][i%4];M.sheet([[(R+.04)*sin(a),(R+.04)*cos(a),.0,.004],[(R+.30)*sin(a+.10),(R+.30)*cos(a+.10),.0,.03],[(R+.04)*sin(a+.15),(R+.04)*cos(a+.15),.0,.004]],c,9)}}
 const pied=M=>{const {x,z,h}=B.roue,y=sol(x,z);M.at(x,y,z,face(x,z),()=>{for(const s of [-1,1])M.strand([[s*.10,h+.08,.26],[s*.86,-.10,.34]],()=>.072,CHENE,3,8);M.strand([[0,h+.02,.30],[0,-.05,1.36]],()=>.066,CHENE,3,8);M.box(0,.62,.33,1.16,.11,.09,0x7d5230,3);M.cyl(0,h,.20,.052,.052,.42,iron,0,10,{rx:PI/2})})}
 // ---- Le muret d'osier du lanceur, les deux écrans d'où sortent les pantins, leur voie ------------------------------
 const claies=M=>{
  {const {x,z}=B.lanceur,h=face(x,z);M.at(x,sol(x,z)-.06,z,h,()=>{for(let i=-3;i<=3;i++)M.cyl(i*.27,.42,-.46,.026,.030,.92,0x7d5230,3,6);for(let j=0;j<7;j++)M.strand(Array.from({length:13},(_,i)=>[(i-6)*.150,.10+j*.115,-.46+.040*((i+j)%2?1:-1)]),()=>.030,j%2?0xb98a52:0xa97a44,9,5);M.lathe(1.06,.0,-.30,[[.15,0],[.20,.17],[.21,.20],[.18,.19]],0xb98a4c,9,11);for(let i=0;i<7;i++)M.ball(1.06+.09*sin(i*2.4),.22+.03*(i%3),-.30+.09*cos(i*2.4),.066,.062,.066,i%3?0xd23a2c:0xe8b23a,0,8)})}
  const {x,z0,z1,h}=B.rail;for(const [z,s] of [[z0,-1],[z1,1]]){const y=sol(x+.35,z);M.at(x+.42,y-.12,z+s*.1,face(x,z),()=>{for(let i=0;i<8;i++){const X=(i-3.5)*.285;M.box(X,1.18+.06*(i%2),0,.265,2.52+.12*(i%2),.075,mixColor(i%2?VERT:CREME,0x3a2a1a,.12),11,{fade:.8});M.lathe(X,2.44+.12*(i%2),0,[[.16,0],[0,.17]],OR,0,4,{from:PI/4,sz:.34})}for(const Y of [.55,1.95])M.box(0,Y,.075,2.3,.11,.07,CHENE,3);for(const q of [-1,1])M.box(q*.9,.95,.40,.10,2.0,.10,CHENE,3,{rx:-.36})})}
  const n=18;for(let i=0;i<n;i++){const a=mix(z0,z1,i/n),b=mix(z0,z1,(i+1)/n),m=(a+b)/2,ya=B.voie(a),yb=B.voie(b),rx=-atan2(yb-ya,b-a);for(const s of [-1,1])M.box(x+s*.20,(ya+yb)/2-.045,m,.075,.075,hypot(b-a,yb-ya)+.02,0x8a5a34,3,{rx});if(i%2===0){const u=sol(x,m);M.box(x,(u+B.voie(m))/2-.10,m,.09,max(.1,B.voie(m)-u+.12),.09,CHENE,3);M.box(x,B.voie(m)-.10,m,.62,.06,.11,CHENE,3)}}
 }
 // La hauteur de la voie des pantins : une droite tendue d'un écran à l'autre, au-dessus du sol.
 {const {x,z0,z1,h}=B.rail;const a=sol(x,z0)+h,b=sol(x,z1)+h;let d=0;for(let i=0;i<=24;i++){const u=i/24;d=max(d,sol(x,mix(z0,z1,u))+h-mix(a,b,u))}B.voie=z=>mix(a,b,(z-z0)/(z1-z0))+d}
 // ---- Le pas de tir : portique, comptoir, râteliers, plancher ------------------------------------------------------------
 const portique=M=>{
  const x=-52.42,z0=54.20,z1=59.18,m=(z0+z1)/2,L=z1-z0,H=4.62
  for(const [z,s] of [[z0,-1],[z1,1]]){M.box(x,.17,z,.52,.40,.52,limestone,2);M.box(x,H/2+.2,z,.27,H,.27,CHENE,3,{fade:.75});M.lathe(x,H*.5,z,[[.185,-.05],[.215,0],[.185,.05]],iron,0,12);M.box(x,H+.06,z,.40,.16,.40,0x7d5230,3);M.box(x,H-.52,z-s*.44,.14,1.18,.14,CHENE,3,{rx:s*.78});M.ball(x,H+.78,z,.15,.15,.15,LAITON,0,18);M.cyl(x,H+.42,z,.045,.055,.62,CHENE,3,8)}
  M.box(x,H-.06,m,.26,.30,L+.9,CHENE,3);for(const s of [-1,1])M.at(x,H+.20,m,s>0?-PI/2:PI/2,()=>craft.pan9(M,L+1.2,.62,.38,0x4a6d94));M.box(x,H+.60,m,.13,.11,L+1.26,0x3b5a7c,4)
  // L'enseigne : une flèche d'or en travers d'un écu, des deux côtés.
  for(const s of [-1,1])M.at(x+s*.16,H-.10,m,s>0?-PI/2:PI/2,()=>{const E=(q,c,z)=>M.sheet([[.44*q,.40*q,z],[-.44*q,.40*q,z],[-.44*q,-.06*q,z],[-.25*q,-.36*q,z],[0,-.54*q,z],[.25*q,-.36*q,z],[.44*q,-.06*q,z]],c,0,{single:true});E(1.12,OR,-.02);E(1,VERT,-.035);M.box(0,-.02,-.055,.74,.045,.03,0xf6e6c0,0,{rz:.5});M.sheet([[-.40,-.30,-.066],[-.25,-.10,-.066],[-.16,-.26,-.066]],0xdfe8f2,0);for(const k of [0,1,2])M.box(.235+k*.05,.145+k*.028,-.066,.035,.17,.02,ROUGE,0,{rz:-.2})
   M.strand([[-.05,.36,-.06],[.19,.20,-.07],[.25,-.05,-.07],[.10,-.31,-.06]],[.012,.026,.026,.012],0x8a4a22,3,6);M.strand([[-.05,.36,-.06],[.10,-.31,-.06]],()=>.006,0xfff4dc,0,3)})
  // Fanions courts sous la poutre : ils encadrent la vue sans rien cacher.
  for(let i=0;i<9;i++){const z=z0+.55+i*(L-1.1)/8,c=[VERT,CREME,OR,ROUGE][i%4];M.sheet([[x-.02,H-.22,z-.24,0],[x-.02,H-.22,z+.24,0],[x-.02,H-.70,z,.035]],c,9)}
  // Le comptoir : planches vertes et crème, lisse de cuir, une gouttière où dorment les flèches.
  const n=12;for(let i=0;i<n;i++){const z=z0+.16+(L-.32)*(i+.5)/n;M.box(x,.47,z,.075,.86,(L-.32)/n-.018,i%2?CREME:VERT,11,{fade:.78})}M.box(x+.01,.955,m,.24,.085,L-.24,0x7d5230,3);M.box(x+.01,1.005,m,.18,.020,L-.40,0x5a2f22,9);for(let i=0;i<11;i++)for(const s of [-1,1])M.ball(x+.01+s*.082,1.016,z0+.42+i*(L-.84)/10,.012,.009,.012,LAITON,0,8)
  // Quatre carquois de bois tourné, un par tireur, leurs flèches aux couleurs de chacun.
  for(const [z,c] of [[54.72,0x35b58a],[55.46,0xf5b52e],[57.16,0xe0342c],[58.66,0x8a3fa8]])carquois(M,x+.22,.50,z,c)
  // Le plancher, à fleur d'herbe, et les pieds usés dans le bois.
  for(let i=0;i<9;i++)M.box(x+1.36,.012,z0+.30+(L-.6)*(i+.5)/9,2.36,.034,(L-.6)/9-.020,i%3===1?0xb98a56:0xa97847,11,{skip:'u'})
  // Au fond, deux chevalets où attendent des arcs, un tonneau de flèches, une botte de paille.
  ratelier(M,-47.5,54.42,.0);M.at(-49.55,0,59.05,0,()=>{craft.barrel(M,0,0,.80,0);for(let i=0;i<9;i++){const a=i*2.4,q=.035+.085*sqrt(i/9);M.at(q*sin(a)*1.4,.52,q*cos(a)*1.4,a,()=>trait(M,i%2?ROUGE:CREME),{rx:-.10-.10*(i%3)})}})
  foire12.botte(M,-50.12,0,54.60,.07,1.04,{sol:true});foire12.botte(M,-50.04,.514,54.58,-.20,1.0)
 }
 // Une flèche debout, la pointe en bas : pour les carquois et les tonneaux.
 const trait=(M,c)=>{M.cyl(0,.18,0,.0105,.0105,.86,0xd0a56a,3,5);for(let i=0;i<3;i++){const a=i*tau/3;M.sheet([[.010*sin(a),.40,.010*cos(a)],[.056*sin(a),.425,.056*cos(a)],[.056*sin(a),.535,.056*cos(a)],[.010*sin(a),.585,.010*cos(a)]],c,9)}M.cyl(0,.605,0,.012,.013,.035,0xfff4dc,0,5)}
 const carquois=(M,x,y,z,c)=>M.at(x,y,z,0,()=>{M.lathe(0,0,0,[[.070,-.24],[.088,-.21],[.082,.02],[.094,.20],[.108,.22],[.086,.215]],0x7a4a2c,9,12);for(const v of [-.19,.18])M.lathe(0,v,0,[[.090,-.012],[.106,0],[.090,.012]],LAITON,0,16);M.box(-.10,.02,0,.05,.26,.10,CHENE,3);for(let i=0;i<5;i++){const a=i*2.5;M.at(.034*sin(a),.10+.02*(i%2),.034*cos(a),a,()=>trait(M,i===4?CREME:c),{rx:.05*(i%2?1:-1),s:.92})}},{})
 // Trois arcs au râtelier : le même établi que ceux que l'on porte (archerie.js).
 const ratelier=(M,x,z,h)=>M.at(x,0,z,h,()=>{for(const s of [-1,1]){M.box(s*.78,.72,.05,.09,1.48,.09,CHENE,3,{fade:.7});M.box(s*.78,.05,0,.12,.10,.62,CHENE,3)}for(const [y,q] of [[1.36,-.02],[.30,-.12]])M.box(0,y,q,1.70,.085,.10,0x7d5230,3);[['if',-.42],['corne',.06],['if',.50]].forEach(([k,X],i)=>M.at(X,.86,-.17,PI/2+.0,()=>archerie12.dessins[k]?.forme(M,0,true),{rz:.0,s:.92}));for(let i=0;i<6;i++)M.cyl(-.62+i*.25,1.36,-.09,.014,.014,.10,iron,0,5,{rx:PI/2})})
 Object.assign(B,{galette,toile,brins,trait,carquois})
 // La colline vécue : le sentier que les tireurs ont tracé d'un paillon à l'autre, des touffes sur ses bords, des pâquerettes, et quelques flèches que personne n'a retrouvées.
 const colline=M=>{
  const g=dice(508),L=[[-52.4,57.1],[-54.6,57.3],...B.paillons.map(q=>{const h=face(q.x,q.z);return [q.x-1.05*sin(h),q.z-1.05*cos(h)]}).sort((p,q)=>q[0]-p[0])],P=[];for(let i=0;i<L.length-1;i++){const a=L[max(0,i-1)],b=L[i],c=L[i+1],d=L[min(L.length-1,i+2)],n=max(3,Math.round(hypot(c[0]-b[0],c[1]-b[1])/.42));for(let k=0;k<n;k++){const u=k/n;P.push([0,1].map(m=>.5*(2*b[m]+(c[m]-a[m])*u+(2*a[m]-5*b[m]+4*c[m]-d[m])*u*u+(3*b[m]-a[m]-3*c[m]+d[m])*u*u*u)))}}P.push(L.at(-1))
  const f0=M.n,C9=[[-1,0x86a04c,.010],[-.62,0xa99a5e,.022],[0,0xc0a26c,.026],[.62,0xad9c60,.022],[1,0x86a04c,.010]],bord=P.map((_,i)=>.36+.07*sin(i*1.7)+.05*sin(i*3.1+1)),N9=P.map((p,i)=>{const a=P[max(0,i-1)],b=P[min(P.length-1,i+1)],l=hypot(b[0]-a[0],b[1]-a[1])||1;return [-(b[1]-a[1])/l,(b[0]-a[0])/l]})
  P.forEach(([x,z],i)=>{const fin=min(1,i/3,(P.length-1-i)/2);for(const [u,c,h] of C9){const w=u*bord[i]*(.25+.75*fin),X=x+N9[i][0]*w,Z=z+N9[i][1]*w;M.color(c);M.vert(X,sol(X,Z)+h,Z,0,1,0,X,Z,12,0,0,g(.92,1.06))}});for(let i=0;i<P.length-1;i++)for(let j=0;j<4;j++){const a=f0+i*5+j,b=a+5,[ax,az]=[M.P[a*3],M.P[a*3+2]],[bx,bz]=[M.P[b*3],M.P[b*3+2]],[cx,cz]=[M.P[a*3+3],M.P[a*3+5]],haut=(bz-az)*(cx-ax)-(bx-ax)*(cz-az)>0;haut?(M.tri(a,b,a+1),M.tri(a+1,b,b+1)):(M.tri(a,a+1,b),M.tri(a+1,b+1,b))}
  const touffe=(X,Z,k)=>{const Y=sol(X,Z);for(let j=0;j<6;j++){const b=j*1.05+k,l=g(.12,.26);M.sheet([[X-.018*cos(b),Y-.02,Z+.018*sin(b)],[X+.018*cos(b),Y-.02,Z-.018*sin(b)],[X+l*.42*sin(b),Y+l,Z+l*.42*cos(b)]],[0x7fae4a,0x95c25a,0x6d9c40][j%3],0,{sway:.02,upright:true})}}
  P.forEach(([x,z],i)=>{for(const s of [-1,1])if(g()<.42){const w=s*(bord[i]+g(.02,.30));touffe(x+N9[i][0]*w,z+N9[i][1]*w,i)}});for(let i=0;i<46;i++){const q=P[floor(g(P.length))],s=g()<.5?-1:1,X=q[0]+g(-1.2,1.2),Z=q[1]+s*g(.9,5.2);if(X>-53)continue;touffe(X,Z,i);if(i%2){const Y=sol(X,Z);for(let k=0;k<3;k++){const x=X+g(-.35,.35),z=Z+g(-.35,.35),h=g(.08,.15);M.strand([[x,sol(x,z)-.01,z],[x+.01,sol(x,z)+h,z]],()=>.005,0x6d9c40,0,3);M.lathe(x+.01,sol(x,z)+h,z,[[.040,.002],[.030,.012],[0,.010]],k%3?0xfffaf0:0xf6c244,0,7);M.ball(x+.01,sol(x,z)+h+.012,z,.013,.008,.013,0xf0b445,0,6,4)}}}
  for(const [i,dx,dz,c,r] of [[0,-1.9,1.3,ROUGE,.75],[1,-1.6,-1.5,0xf5b52e,.95],[1,-2.9,.7,0x35b58a,.62],[2,-1.8,1.1,0x8a3fa8,.85],[3,-1.5,-1.2,ROUGE,.7],[3,-2.6,.9,CREME,1.0]]){const q=B.paillons[i],X=q.x+dx,Z=q.z+dz;M.at(X,sol(X,Z)+.13,Z,0,()=>trait(M,c),{rz:-r,rx:g(-.12,.12)})}
 }
 // ---- Bâtir ------------------------------------------------------------------------------------------------------------------
 B.batir=()=>{
  if(B.bati)return;B.bati=true
  const M=new Mason(),g=dice(1212)
  for(const [i,q] of B.paillons.entries()){
   const y=sol(q.x,q.z),h=face(q.x,q.z),k=.13;q.y=y+q.h;q.ry=h;q.rx=k;q.g=new T.Object3D();q.g.rotation.order='YXZ';q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(k,h,0);q.g.updateMatrix();q.inv=q.g.matrix.clone().invert();town.add(q.g);q.g.userData.q='tir'
   M.at(q.x,q.y,q.z,h,()=>{galette(M,q.r);toile(M,q.r,undefined,undefined,undefined,undefined,dice(40+i*7));brins(M,q.r,g)},{rx:k});M.at(q.x,q.y,q.z,h,()=>chevalet(M,q.h,q.r,(u,v)=>{const c=cos(h),s=sin(h);return sol(q.x+u*c+v*s,q.z-u*s+v*c)-q.y}))
   {const u=(i%2?-1:1)*(q.r+.62),v=-.20,c=cos(h),s=sin(h),X=q.x+u*c+v*s,Z=q.z-u*s+v*c;M.at(X,sol(X,Z)+.10,Z,h,()=>planchette(M,0,.16,0,q.pas))}
   {const c=cos(h),s=sin(h),X=q.x+.02*s,Z=q.z+.02*c;M.cyl(X+.10*s,q.y+q.r+.40,Z+.10*c,.013,.016,.78,CHENE,3,5);B.drapeaux.push({x:X+.10*s,y:q.y+q.r+.76,z:Z+.10*c,L:.52+.03*i,H:.22,a:OR,b:i%2?BLEU:ROUGE,p:i*1.7})}
   // Une touffe d'herbe et trois cailloux au pied : posé là depuis longtemps.
   for(let k=0;k<5;k++){const a=g(tau),d=g(.5,1.2),X=q.x+d*sin(a),Z=q.z+d*cos(a),Y=sol(X,Z);if(k<3)M.ball(X,Y+.02,Z,g(.05,.11),g(.04,.07),g(.05,.10),0xa99a84,2,6);else for(let j=0;j<5;j++){const b=j*1.3+k,l=g(.16,.30);M.sheet([[X-.02*cos(b),Y-.02,Z+.02*sin(b)],[X+.02*cos(b),Y-.02,Z-.02*sin(b)],[X+l*.4*sin(b),Y+l,Z+l*.4*cos(b)]],j%2?0x7fae4a:0x95c25a,0,{sway:.02,upright:true})}}
  }
  pied(M);claies(M);potence(M);portique(M);{const g=new T.Object3D();g.position.set(B.rail.x+.42,0,57);g.rotation.y=face(B.rail.x,57);g.updateMatrix();B.ecrans={inv:g.matrix.clone().invert()}}
  for(const [x,z,h,L,H,a,b] of B.mats){const y=sol(x,z);M.cyl(x,y+h/2-.1,z,.045,.060,h+.2,CHENE,3,8);M.ball(x,y+h+.05,z,.075,.075,.075,LAITON,0,14);M.lathe(x,y+.02,z,[[.24,-.06],[.20,.06],[.08,.10]],limestone,2,9);B.drapeaux.push({x,y:y+h-.10,z,L,H,a,b,p:x,flamme:true})}
  colline(M);B.maille=M.build(town);const quartier=o=>{o.userData.q='tir';return o};quartier(B.maille)
  // Ce qui bouge : chacun son maillage, dans la matière de la ville.
  const mobile=(f,x,y,z,ry)=>{const N=new Mason(),o=new T.Group();f(N);o.rotation.order='YXZ';o.position.set(x,y,z);o.rotation.set(0,ry,0);town.add(quartier(o));if(N.n)o.userData.m=N.build(o);o.updateMatrix();return o}
  {const q=B.roue,h=face(q.x,q.z);q.g=mobile(()=>{},q.x,sol(q.x,q.z)+q.h,q.z,h);q.tour=new T.Group();q.g.add(q.tour);const N=new Mason();roue(N);N.build(q.tour,{cast:false});q.inv=q.g.matrix.clone().invert()}
  {const q=B.cloche;q.y=sol(q.x,q.z)+3.10;q.g=mobile(()=>{},q.x,q.y,q.z,face(q.x,q.z));q.bat=new T.Group();q.g.add(q.bat);const N=new Mason();N.at(0,-.18,0,0,()=>cloche(N));N.build(q.bat,{cast:false});q.inv=q.g.matrix.clone().invert()}
  B.pantins=[[0xb5552f,0],[0x3f6fa8,1]].map(([c,k])=>{const q={g:mobile(N=>pantin(N,c,k),B.rail.x,B.voie(B.rail.z0),B.rail.z0,face(B.rail.x,57)),z:B.rail.z0-1.2,v:0,sens:1,attend:0,a:0,va:0,k,la:false};q.g.scale.setScalar(B.rail.s);q.m=q.g.userData.m;q.m.visible=false;return q})
  // Les pommes : une seule forme, que chacun reconnaît à sa couleur ; fendues, elles montrent leur chair.
  {const foule=(N,n)=>{const o=new T.InstancedMesh(N.geometry(),new T.MeshLambertMaterial({vertexColors:true}),n);o.count=0;o.frustumCulled=false;o.castShadow=false;town.add(quartier(o));o.setColorAt(0,new T.Color(1,1,1));return o},N=new Mason(),D=new Mason()
   N.lathe(0,0,0,[[0,-.150],[.050,-.165],[.120,-.120],[.168,-.030],[.172,.050],[.128,.128],[.060,.142],[0,.112]],0xffffff,0,16);N.cyl(.012,.185,0,.011,.014,.13,0x8a6a4a,0,5,{rz:-.2});N.sheet([[.02,.20,0],[.080,.265,.03],[.160,.250,.0],[.090,.205,-.03]],0xa8d060,0);B.pomme=foule(N,8)
   D.lathe(0,0,0,[[0,-.150],[.050,-.165],[.120,-.120],[.168,-.030],[.172,.050],[.128,.128],[.060,.142],[0,.112]],0xffffff,0,9,{arc:PI,from:-PI/2});D.sheet([[0,-.155,0],[-.165,-.03,0],[-.170,.05,0],[-.125,.125,0],[0,.115,0],[.125,.125,0],[.170,.05,0],[.165,-.03,0]],0xfff6cf,0);for(const u of [-1,1])D.ball(u*.030,-.005,-.004,.012,.022,.008,0x5a3020,0,5);B.quart=foule(D,44);B.pommes=[];B.moities=[];const N9=new Mason();N9.strand([[0,-.5,0],[.05,-.12,.03],[.02,.5,-.02]],[.055,.050,.040],0xffffff,0,3);B.brins=foule(N9,72);B.fetus=[]}
  tisser()
 }
 // ---- Les fanions : une étoffe par mât, toutes dans un seul maillage refait à chaque image -------------------------------------
 let toileF=null;const NS=9
 function tisser(){
  const n=B.drapeaux.length,g=new T.BufferGeometry(),P=new Float32Array(n*(NS+1)*2*3),K=new Float32Array(n*(NS+1)*2*3),N=new Float32Array(n*(NS+1)*2*3),I=[],c=new T.Color()
  B.drapeaux.forEach((f,k)=>{for(let i=0;i<=NS;i++)for(let j=0;j<2;j++){const v=(k*(NS+1)+i)*2+j;c.setHex(f.flamme?(j?f.b:f.a):floor(i/3)%2?f.b:f.a);K.set([c.r,c.g,c.b],v*3);if(i<NS&&!j)I.push(v,v+1,v+2,v+1,v+3,v+2)}})
  g.setAttribute('position',new T.BufferAttribute(P,3).setUsage(T.DynamicDrawUsage));g.setAttribute('normal',new T.BufferAttribute(N,3).setUsage(T.DynamicDrawUsage));g.setAttribute('color',new T.BufferAttribute(K,3));g.setIndex(I)
  toileF=new T.Mesh(g,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}));toileF.frustumCulled=false;toileF.castShadow=false;toileF.userData.q='tir';town.add(toileF);B.etoffe=toileF;B.flotter(0)
 }
 // Le vent se lit là : de face la flamme retombe, par vent fort elle claque à plat.
 B.flotter=d=>{
  if(!toileF)return;const V=B.vent;V.vu=mix(V.vu,V.f,d?min(1,d*1.6):1);V.hv??=V.h;V.hv+=angleDiff(V.h,V.hv)*(d?min(1,d*1.4):1)
  const P=toileF.geometry.attributes.position.array,N=toileF.geometry.attributes.normal.array;let q=0
  for(const f of B.drapeaux){
   const raf=V.vu*(1+.16*sin(t*.9+f.p)+.10*sin(t*2.3+f.p*2)),k=clamp(raf*1.25),chute=mix(1.45,.05,ease(clamp(k*1.15))),h=V.hv+.14*sin(t*.7+f.p)*(1-.5*k),ux=sin(h),uz=cos(h),sx=uz,sz=-ux // la flamme file sous le vent
   let x=f.x,y=f.y,z=f.z;const l=f.L/NS
   for(let i=0;i<=NS;i++){const u=i/NS,onde=(.05+.09*k)*sin(t*(3.2+5.5*k)-u*(4.5+2*k)+f.p)*u*(f.flamme?1.2:.7),a=chute*(1-.25*u)+.16*sin(t*(2.6+4*k)-u*5+f.p)*u*k,H=f.H*(f.flamme?1-.62*u:1-.28*u)/2,X=x+sx*onde,Z=z+sz*onde
    P[q]=X;P[q+1]=y+H;P[q+2]=Z;P[q+3]=X;P[q+4]=y-H;P[q+5]=Z;const nx=sx-ux*onde*2,nz=sz-uz*onde*2,L=hypot(nx,nz)||1;for(const o of [0,3]){N[q+o]=nx/L;N[q+o+1]=.25;N[q+o+2]=nz/L}q+=6
    x+=ux*cos(a)*l;y-=sin(a)*l;z+=uz*cos(a)*l}
  }
  toileF.geometry.attributes.position.needsUpdate=toileF.geometry.attributes.normal.needsUpdate=true
 }

 // ---- Le temps des cibles ----------------------------------------------------------------------------------------------------------------
 // Tout ce qui bouge sait où il sera dans tau secondes : une flèche est jugée au départ, l'image ne fait que la suivre. À trente images par seconde comme à cent vingt, elle touche la même chose.
 const GP=4.5,M4=new T.Matrix4(),VA=V(),VB=V(),VC=V(),KC=new T.Color(),QU=new T.Quaternion(),EU=new T.Euler()
 B.etat={roue:.35,pantins:false,vite:1.6} // ce qui est en marche : la roue flâne, les pantins sortent quand on les appelle
 const angle9=tau9=>B.roue.a+B.roue.w*tau9,zPantin=(q,x)=>clamp(q.z+q.v*x,B.rail.z0-1.2,B.rail.z1+1.2)
 B.pommeA=(q,x)=>[q.x+q.vx*x,q.y+q.vy*x-GP*x*x/2,q.z+q.vz*x]
 // Où viser : le milieu d'une cible dans tau secondes.
 B.milieu=(sorte,i=0,x=0)=>{
  if(sorte==='paillon'){VA.set(0,0,-.125).applyMatrix4(B.paillons[i].g.matrix);return [VA.x,VA.y,VA.z]}
  if(sorte==='roue'){const w=i*PI/2-angle9(x);VA.set(B.roue.R*sin(w),B.roue.R*cos(w),-.10).applyMatrix4(B.roue.g.matrix);return [VA.x,VA.y,VA.z]}
  if(sorte==='pantin'){const q=B.pantins[i],z=zPantin(q,x),h=q.g.rotation.y,s=B.rail.s;return [B.rail.x-sin(h)*.236*s,B.voie(z)+.96*s,z-cos(h)*.236*s]}
  if(sorte==='pomme'){const q=B.pommes[i];return q?B.pommeA(q,x):[B.lanceur.x,sol(B.lanceur.x,B.lanceur.z)+3,B.lanceur.z]}
  VA.set(0,-.55,-.4).applyMatrix4(B.cloche.g.matrix);return [VA.x,VA.y,VA.z]
 }
 // Une flèche va de p à q pendant l'instant tau : ce qu'elle rencontre d'abord. Les mesures se rendent dans le repère de la chose touchée.
 const plan=(inv,p,q,z0)=>{VA.set(p[0],p[1],p[2]).applyMatrix4(inv);VB.set(q[0],q[1],q[2]).applyMatrix4(inv);if(VA.z>z0||VB.z<=z0)return null;const s=(z0-VA.z)/(VB.z-VA.z);return [s,mix(VA.x,VB.x,s),mix(VA.y,VB.y,s)]}
 let troncs=null
 B.touche=(p,q,x,{large=0,moi=0}={})=>{
  let b=null;const garde=(s,o)=>{if(!b||s<b.s){b=o;o.s=s}}
  B.paillons.forEach((k,i)=>{const r=plan(k.inv,p,q,-.125);if(r){const d=hypot(r[1],r[2])/k.r;if(d<1.045)garde(r[0],{sorte:'paillon',i,d,x:r[1],y:r[2],z:-.125,o:k.g})}})
  {const k=B.roue,r=plan(k.inv,p,q,-.10);if(r){const w=angle9(x),c=cos(w),s=sin(w),X=r[1]*c+r[2]*s,Y=-r[1]*s+r[2]*c;for(let j=0;j<4;j++){const a=j*PI/2,d=hypot(X-k.R*sin(a),Y-k.R*cos(a))/k.r;if(d<1.05+large)garde(r[0],{sorte:'roue',i:j,d:min(1,d),x:X,y:Y,z:-.10,o:k.tour})}const D=hypot(X,Y);if(!b&&(abs(D-k.R)<.065||D<.17))garde(r[0],{sorte:'bois',d:9,x:X,y:Y,z:-.05,o:k.tour})}}
  for(const k of B.pantins){if(!k.la)continue;const z=zPantin(k,x),h=k.g.rotation.y,c=cos(h),s=sin(h),e=B.rail.s,y=B.voie(z),L=w=>{const X=w[0]-B.rail.x,Z=w[2]-z;return [(X*c-Z*s)/e,(w[1]-y)/e,(X*s+Z*c)/e]},P=L(p),Q9=L(q);if(P[2]>-.236||Q9[2]<=-.236)continue
   const u=(-.236-P[2])/(Q9[2]-P[2]),X=mix(P[0],Q9[0],u),Y=mix(P[1],Q9[1],u),d=hypot(X,Y-.96)/.215,ou=d<1.03+large?'ventre':hypot(X,Y-1.46)<.245?'tete':(X/.29)**2+((Y-.90)/.41)**2<1?'corps':abs(X)<.62&&abs(Y-1.13)<.09?'bras':abs(X)<.40&&Y<.20&&Y>-.04?'bois':null
   if(ou)garde(u,{sorte:ou==='bois'?'bois':'pantin',ou,d:min(1,d),k,x:X,y:Y,z:-.236+(ou==='tete'?.05:0),o:k.g})}
  for(const k of B.pommes){if(!k.vif)continue;const c=B.pommeA(k,x),D=[q[0]-p[0],q[1]-p[1],q[2]-p[2]],L=D[0]**2+D[1]**2+D[2]**2,u=clamp(((c[0]-p[0])*D[0]+(c[1]-p[1])*D[1]+(c[2]-p[2])*D[2])/L),d=hypot(p[0]+D[0]*u-c[0],p[1]+D[1]*u-c[1],p[2]+D[2]*u-c[2]);if(d<.172+(k.qui===moi?large*.20:0))garde(u,{sorte:'pomme',k,d:d/.18})}
  {const k=B.cloche,r=plan(k.inv,p,q,-.30);if(r){const d=hypot(r[1],r[2]+.46)/k.r;if(d<1+large*.4&&r[2]<.02&&r[2]>-1.02)garde(r[0],{sorte:'cloche',d,x:r[1],y:r[2],z:-.30})}}
  {const r=plan(B.ecrans.inv,p,q,0);if(r)for(const Z of [B.rail.z0,B.rail.z1]){const X=Z-57;if(abs(r[1]-X)<1.2&&r[2]<B.voie(Z)+2.4)garde(r[0],{sorte:'bois',d:9})}}
  troncs??=lande.plants.filter(k=>k.haut>3&&k.x<-53&&k.x>-101&&k.z>44&&k.z<73).map(k=>[k.x,k.z,k.y,k.haut])
  for(const [X,Z,y,h] of troncs){if(min(p[0],q[0])>X+.3||max(p[0],q[0])<X-.3)continue;const u=clamp((p[0]-X)/(p[0]-q[0]||1)),z=mix(p[2],q[2],u),Y=mix(p[1],q[1],u);if(abs(z-Z)<.17&&Y<y+h*.42)garde(u,{sorte:'bois',d:9})}
  {const h=sol(q[0],q[2]);if(q[1]<h){const h0=p[1]-sol(p[0],p[2]);garde(clamp(h0/(h0-q[1]+h||1)),{sorte:'sol',d:9})}}
  return b
 }
 // Ce que vaut un tir. En finale, la distance compte : le plus proche paillon plafonne à six, le plus lointain monte à douze.
 B.plafond=[6,8,10,12]
 B.valeur=(h,finale=false,moi=0)=>{
  if(h.sorte==='paillon'){const n=(B.anneaux.find(([r])=>h.d<=r)||[0,2])[1];return finale?max(1,Math.round(n*B.plafond[h.i]/10)):n}
  if(h.sorte==='roue')return h.d<=.34?10:h.d<=.68?8:6
  if(h.sorte==='pantin')return h.ou==='ventre'?h.d<=.34?10:h.d<=.67?8:6:h.ou==='tete'?8:h.ou==='corps'?4:3
  if(h.sorte==='pomme')return h.k.qui===moi?10:2
  return h.sorte==='cloche'?15:0
 }
 // Hop ! Une pomme par archer, chacune sa couleur, et elles s'ouvrent en éventail.
 B.lancer=(L,haut=1)=>{const {x,z}=B.lanceur,y=sol(x,z)+.9;B.pommes=L.map(([qui,c],i)=>{const u=L.length>1?i/(L.length-1)-.5:0;return {qui,c,vif:true,x:x-.1,y,z:z-.2+u*.5,vx:-.35+u*.5,vy:(6.7+.55*((i*7)%3-1)*.6)*haut,vz:-1.05+u*2.2,r:i*1.9,w:2.2+i*.4,y0:y}})}
 B.fendre=(k,d)=>{if(!k.vif)return;k.vif=false;for(const s of [-1,1])B.moities.push({x:k.x,y:k.y,z:k.z,vx:d[0]*1.6+s*.4,vy:1.5+Math.random(),vz:d[2]*1.6+s*(1.1+Math.random()*.6),r:Math.random()*6,w:s*(6+Math.random()*4),c:k.c,t:0,e:1});for(let i=0;i<5;i++)B.moities.push({x:k.x,y:k.y,z:k.z,vx:d[0]*3*Math.random()+Math.random()*2-1,vy:1+Math.random()*2.4,vz:Math.random()*3-1.5,r:i,w:9,c:0xfff2c2,t:0,e:.22+.12*Math.random()});while(B.moities.length>44)B.moities.shift()}
 // Quelques brins sautent quand la pointe entre : de la paille, de l'herbe ou du bois.
 // Ce que la pointe arrache en entrant : des brins de paille, d'herbe ou de bois, longs et légers, qui tournoient et retombent.
 B.miettes=(p,d,c,n)=>{if(c===undefined)return;const paille=c===0xf0dc9a;for(let i=0;i<n*2;i++){const l=Math.random();B.fetus.push({x:p[0]-d[0]*.05,y:p[1],z:p[2],vx:-d[0]*(.8+2.6*l)+Math.random()*1.2-.6,vy:.3+2.0*Math.random(),vz:-d[2]*2+Math.random()*2.6-1.3,r:Math.random()*6,w:(4+Math.random()*9)*(i%2?1:-1),c:paille?[0xecca78,0xf4dfa0,0xc79a48][i%3]:c,t:3.2+Math.random()*1.2,e:.07+.10*Math.random()})}while(B.fetus.length>72)B.fetus.shift()}
 B.sonner=f=>{B.cloche.va+=2.6*f}
 B.pousser=(k,f=1)=>{k.va+=2.4*f}
 // Une image de plus : la roue tourne, les pantins vont d'un écran à l'autre, la cloche se balance, les pommes retombent.
 B.anime=d=>{
  if(!B.bati)return;const R9=B.roue,C=B.cloche,S=B.etat;R9.w+=(S.roue-R9.w)*min(1,d*1.8);R9.a=(R9.a+R9.w*d)%tau;R9.tour.rotation.z=R9.a
  C.va+=(-16*C.a-.55*C.va)*d;C.a+=C.va*d;C.bat.rotation.x=C.a
  for(const k of B.pantins){
   const actif=S.pantins&&(k.k===0||S.pantins==='deux');if(!k.la&&actif){k.la=true;k.z=B.rail.z0-1.2;k.sens=1;k.attend=k.k*2.4}if(k.la&&!actif&&(k.z<=B.rail.z0-1.15||k.z>=B.rail.z1+1.15))k.la=false
   k.m.visible=k.la;if(!k.la)continue;if(k.attend>0){k.attend-=d;k.v=0}else k.v=k.sens*S.vite;k.z+=k.v*d;if(k.z>B.rail.z1+1.2&&k.sens>0||k.z<B.rail.z0-1.2&&k.sens<0){k.z=clamp(k.z,B.rail.z0-1.2,B.rail.z1+1.2);k.sens*=-1;k.attend=.7;k.v=0}
   k.va+=(-60*k.a-5.5*k.va)*d;k.a+=k.va*d;k.g.position.set(B.rail.x,B.voie(k.z),k.z);k.g.rotation.set(k.a,k.g.rotation.y,.035*sin(k.z*4.2)*(k.v?1:0));k.g.updateMatrix()
  }
  let n=0;for(const k of B.pommes){if(!k.vif)continue;k.x+=k.vx*d;k.y+=k.vy*d-GP*d*d/2;k.z+=k.vz*d;k.vy-=GP*d;k.r+=k.w*d;if(k.y<sol(k.x,k.z)+.12){k.vif=false;continue}M4.compose(VA.set(k.x,k.y,k.z),QU.setFromEuler(EU.set(k.r*.7,k.r,.3)),VC.set(1,1,1));B.pomme.setMatrixAt(n,M4);B.pomme.setColorAt(n++,KC.setHex(k.c))}
  B.pomme.count=n;if(n){B.pomme.instanceMatrix.needsUpdate=true;B.pomme.instanceColor.needsUpdate=true}
  n=0;for(let i=B.moities.length-1;i>=0;i--){const k=B.moities[i],h=sol(k.x,k.z)+.05;k.t+=d;if(k.y>h||k.vy>0){k.x+=k.vx*d;k.y=max(h,k.y+k.vy*d);k.z+=k.vz*d;k.vy-=9*d;k.r+=k.w*d}if(k.t>5){B.moities.splice(i,1);continue}const e=k.e*clamp((5-k.t)*2);M4.compose(VA.set(k.x,k.y,k.z),QU.setFromEuler(EU.set(k.r,k.r*.6,0)),VC.set(e,e,e));B.quart.setMatrixAt(n,M4);B.quart.setColorAt(n++,KC.setHex(k.c))}
  {let m=0;for(let i=B.fetus.length-1;i>=0;i--){const k=B.fetus[i],h=sol(k.x,k.z)+.02;k.t+=d;if(k.y>h||k.vy>0){const f=Math.exp(-d*1.6);k.vx*=f;k.vz*=f;k.x+=k.vx*d;k.y=max(h,k.y+k.vy*d);k.z+=k.vz*d;k.vy=max(-2.6,k.vy-7*d);k.r+=k.w*d;if(k.y<=h)k.pose=1}if(k.t>5.2){B.fetus.splice(i,1);continue}const e=k.e*clamp((5.2-k.t)*2);M4.compose(VA.set(k.x,k.y,k.z),QU.setFromEuler(k.pose?EU.set(PI/2,k.r,0):EU.set(k.r,k.r*.6,k.r*.3)),VC.set(e,e,e));B.brins.setMatrixAt(m,M4);B.brins.setColorAt(m++,KC.setHex(k.c))}B.brins.count=m;B.brins.instanceMatrix.needsUpdate=true;if(B.brins.instanceColor)B.brins.instanceColor.needsUpdate=true}
  B.quart.count=n;if(n){B.quart.instanceMatrix.needsUpdate=true;B.quart.instanceColor.needsUpdate=true}
  B.flotter(d)
 }
}
quarter='tir'
works.push(()=>butte12.batir())
//@@ tiralarc.js
'use strict'
// Le concours d'arc. On tient pour bander, on glisse pour viser, on lâche. Les cibles et la colline : butte.js ; les arcs et les flèches : archerie.js.
// Le geste. Le doigt se pose où il veut ; il pousse la mire, il ne la remplace pas. Un geste lent vise fin, un geste vif va loin, et la mire ralentit sur une cible.
// Un doigt qui se lève tremble toujours un peu : on tire là où l'on visait juste avant. La flèche part exactement où la mire se trouve ; le vent et la hauteur font le reste.
// Chaque tir est jugé au départ (butte.js, touche) : l'image suit la flèche, elle ne décide de rien.
const tir12={V:38,G:5.5,air:1.15,vue:49}
{
 const TI=tir12,B=butte12,A=archerie12,F=foire12,{res,glisse}=F,deg=PI/180,P0=B.pas,W0=PI/2,Va=V(),Vb=V(),Vc=V()
 const cap=h=>[-sin(h),-cos(h)],droite=h=>[cos(h),-sin(h)],gauss=()=>sqrt(-2*Math.log(1-Math.random()*.9999))*cos(tau*Math.random())
 // ---- Le jeu, ses difficultés, ses adversaires ------------------------------------------------------------------------------------------------------
 // aide 2 : l'arc se lève tout seul à la bonne hauteur ; 1 : des encoches sur la mire ; 0 : rien que l'œil. large : la tolérance sur ce qui bouge, pour toi seulement. adresse : le tremblement des trois autres ; le meilleur d'entre eux fait d'ordinaire 72, 90 puis 106 (outils : essais-foire/piste/archers.cjs).
 TI.niveaux=[
  {nom:'Petite brise',dit:'L’arc trouve la hauteur tout seul. Le vent est doux.',vent:[.10,.50],aide:2,souffle:.0020,large:.34,adresse:2.5,vite:1.5,haut:1},
  {nom:'Bon vent',dit:'À toi de lever l’arc : des encoches t’aident.',vent:[.35,.95],aide:1,souffle:.0030,large:.18,adresse:1.75,vite:2.1,haut:1.02},
  {nom:'Grand vent',dit:'Plus d’encoches. Tout se lit au fanion.',vent:[.70,1.65],aide:0,souffle:.0040,large:.06,adresse:1.22,vite:2.8,haut:1.06}]
 TI.manches=[
  {nom:'Les quatre distances',dit:'Une flèche à chaque paillon, du plus proche au plus loin',tirs:[['paillon',0],['paillon',1],['paillon',2],['paillon',3]]},
  {nom:'Ce qui bouge',dit:'La roue, les pantins, les pommes',tirs:[['roue'],['roue'],['pantin'],['pomme'],['pomme']]},
  {nom:'La finale',dit:'Trois flèches où tu veux. La cloche vaut quinze',tirs:[['libre'],['libre'],['libre']]}]
 F.jeux.arc={nom:'Le concours d’arc',lieu:'Les Lices',niveaux:TI.niveaux,ecrit:n=>n+(n>1?' points':' point'),gens:[[['Dame Églantine',88],['Josselin',79],['Mère Griotte',74],['Aubin',61],['Garin',47]],[['Dame Églantine',99],['Mère Griotte',88],['Josselin',85],['Isaure',70],['Garin',52]],[['Dame Églantine',110],['Josselin',97],['Mère Griotte',96],['Isaure',78],['Aubin',66]]]}
 // Trois archers de la ville. err : l'écart d'une main sûre, en millièmes de tour d'horizon ; tot : quand chacun lâche, après l'annonce.
 const RIV=[
  {id:'josselin12',nom:'Josselin',long:'Josselin Vif-Argent',k:'safran',arc:'corne',at:[-51.32,55.44],err:.0074,pomme:1,tot:[.75,1.25],finale:['cloche'],
   bon:['Et de une ! Ou de cent.','Je n’ai même pas visé.','Tu as vu ? Moi non plus, trop rapide.'],rate:['Le vent ! Le vent m’en veut.','Je saluais un ami.','Celle-là ne comptait pas.']},
  {id:'eglantine12',nom:'Églantine',long:'Dame Églantine',k:'menthe',arc:'if',at:[-51.30,54.66],err:.0047,pomme:1.1,tot:[1.9,3.1],finale:['paillon',3],
   bon:['Une seule suffit.','Le bois pousse droit, la flèche aussi.','Bien.'],rate:['Une feuille a bougé.','Je l’avais vue partir.']},
  {id:'griotte12',nom:'Griotte',long:'Mère Griotte',k:'prune',arc:'lierre',at:[-51.24,58.74],err:.0066,pomme:.40,tot:[5.5,7],finale:['paillon',2],
   bon:['Hé hé. Pas mal, pour une vieille chouette.','Mes lunettes ont fait tout le travail.','Celle-là, je l’ai tricotée.'],rate:['Il y a deux cibles, ou c’est moi ?','Attends, je nettoie mes verres.']}]
 TI.rivaux=RIV
 // ---- L'envol : la vitesse qu'il faut pour passer par un point, puis ce que la flèche rencontre --------------------------------------------------------------
 const vent=()=>{const v=B.vent;return [TI.air*v.f*sin(v.h),-TI.G,TI.air*v.f*cos(v.h)]}
 TI.lance=(O,X,ac,v)=>{let T9=.5,u=null;for(let i=0;i<9;i++){const q=X(T9);u=[0,1,2].map(j=>(q[j]-O[j])/T9-.5*ac[j]*T9);T9=clamp(T9*hypot(...u)/v,.05,3)}return {u,T:T9}}
 TI.vole=(O,u,ac,o={})=>{ // {T,h,pomme} : quand et sur quoi elle s'arrête, et la pomme traversée en chemin
  const pas=.010,at=x=>[O[0]+u[0]*x+ac[0]*x*x/2,O[1]+u[1]*x+ac[1]*x*x/2,O[2]+u[2]*x+ac[2]*x*x/2];let p=at(0),pomme=null
  for(let x=0;x<3;x+=pas){const q=at(x+pas),h=B.touche(p,q,x+pas/2,o);if(h){const T9=x+pas*h.s;if(h.sorte==='pomme'){if(!pomme)pomme={...h,T:T9}}else return {T:T9,h,pomme,at}}p=q}
  return {T:3,h:{sorte:'loin',d:9},pomme,at}
 }
 const vitesse=(u,ac,x)=>[u[0]+ac[0]*x,u[1]+ac[1]*x,u[2]+ac[2]*x],norme=v=>{const L=hypot(...v)||1;return v.map(x=>x/L)}
 TI.vols=[]
 // Une flèche quitte la corde. fin(vol) est appelée quand elle s'arrête.
 const part=(f,O,u,ac,o,fin)=>{const r=TI.vole(O,u,ac,o),v={f,O,u,ac,...r,t:0,fin,moi:o?.moi||0};f.etat='vol';f.o=null;v.fendue=r.h.o&&fendra(f,r)||null;TI.vols.push(v);return v}
 TI.essaie=(f,O,u,ac,o={})=>part(f,O,u,ac,o,null)
 // Fendra-t-elle une flèche déjà plantée ? Il faut arriver sur son talon.
 const fendra=(f,r)=>{if(!['paillon','roue'].includes(r.h.sorte))return null;let m=.062,g=null;for(const q of A.fleches)if(q!==f&&q.o===r.h.o&&q.etat==='plantee'&&!q.fendue&&!q.dedans){const d=hypot(q.x-r.h.x,q.y-r.h.y);if(d<m){m=d;g=q}}return g}
 const plante=v=>{ // la pointe s'enfonce, le fût vibre
  const {f,h}=v,d=norme(vitesse(v.u,v.ac,v.T)),p=v.at(v.T);f.t=0;f.etat='plantee';d[1]-=.13+.05*Math.random();d[2]+=(Math.random()-.5)*.16;{const L=hypot(...d);for(let i=0;i<3;i++)d[i]/=L} // plantée, elle pique du nez : on voit son fût
  if(h.sorte==='loin'){A.ote(f);return}
  if(h.sorte==='cloche'){f.etat='chute';f.vx=-d[0]*3.2;f.vy=1.2;f.vz=(Math.random()-.5)*2;f.x=p[0]-d[0]*.1;f.y=p[1];f.z=p[2];[f.dx,f.dy,f.dz]=d;f.tourne=5+Math.random()*4;return}
  f.amp=h.sorte==='sol'?.030:h.sorte==='bois'?.055:.075;const e=h.sorte==='sol'?.13:h.sorte==='bois'?.05:.15
  B.miettes(p,d,{paillon:0xf0dc9a,roue:0xf0dc9a,pantin:0xf0dc9a,sol:typeof saisons12==='object'&&saisons12.air.sol>.4?0xf4f8ff:0x7fae4a,bois:0x9a6a3c}[h.sorte],h.sorte==='sol'?5:9)
  if(h.o){Vb.set(...d);h.o.updateWorldMatrix(true,false);Vb.transformDirection(town.matrixWorld);Vb.transformDirection(Va4.copy(h.o.matrixWorld).invert());f.o=h.o;f.dx=Vb.x;f.dy=Vb.y;f.dz=Vb.z;f.x=h.x+Vb.x*e;f.y=h.y+Vb.y*e;f.z=h.z+Vb.z*e
   const g=v.fendue;if(g&&!g.fendue){g.fendue=true;f.dedans=true;f.dx=g.dx;f.dy=g.dy;f.dz=g.dz;const l=A.LONG*g.e*.42;f.x=g.x-g.dx*l;f.y=g.y-g.dy*l;f.z=g.z-g.dz*l;f.amp=.02}}
  else{f.x=p[0]+d[0]*e;f.y=p[1]+d[1]*e;f.z=p[2]+d[2]*e;[f.dx,f.dy,f.dz]=d}
 }
 const Va4=new T.Matrix4()
 const bruits={
  corde(e){tone(205+60*e,84,.16,'triangle',.20);foley(1500,320,.07,.26);foley(2800,900,.26,.05*e)},paillon(){foley(230,70,.13,.42);tone(120,62,.12,'sine',.20)},roue(){bruits.paillon();foley(420,160,.09,.2)},pantin(){foley(180,60,.16,.40);tone(150,70,.14,'sine',.15)},
  sol(){foley(160,60,.10,.20)},bois(){foley(620,150,.09,.34);tone(240,170,.10,'triangle',.12)},pomme(){foley(1100,220,.10,.36);foley(500,120,.16,.2)},fend(){foley(2600,300,.16,.5);tone(880,300,.14,'square',.05);foley(900,200,.22,.3)},
  cloche(){for(const [f,l,g] of [[392,3.2,.20],[784,2.4,.11],[1178,1.7,.07],[1650,1.1,.045]])tone(f,f*.997,l,'sine',g);foley(2400,700,.05,.3)},loin(){}}
 TI.bruits=bruits
 // Les flèches avancent, touchent, retombent. Une seule boucle, au concours comme le reste du temps.
 TI.avance=d=>{
  for(let i=TI.vols.length-1;i>=0;i--){
   const v=TI.vols[i],f=v.f;v.t+=d;if(v.pomme&&!v.pomme.fait&&v.t>=v.pomme.T){v.pomme.fait=true;B.fendre(v.pomme.k,norme(v.u));bruits.pomme();v.perce?.()}
   if(v.t>=v.T){TI.vols.splice(i,1);plante(v);bruits[v.fendue?'fend':v.h.sorte]?.();if(v.h.sorte==='pantin')B.pousser(v.h.k,v.h.ou==='tete'?1.3:1);if(v.h.sorte==='cloche')B.sonner(1);v.fin?.(v);continue}
   const p=v.at(v.t),q=norme(vitesse(v.u,v.ac,v.t));f.x=p[0];f.y=p[1];f.z=p[2];[f.dx,f.dy,f.dz]=q;if(f.e<.92)f.e=min(.92,f.e+d*1.2)
  }
  for(const f of A.fleches)if(f.etat==='chute'){f.vy-=9*d;f.x+=f.vx*d;f.y+=f.vy*d;f.z+=f.vz*d;const a=f.tourne*d,c=cos(a),s=sin(a);[f.dx,f.dy]=[f.dx*c-f.dy*s,f.dx*s+f.dy*c];const h=lande.sol(f.x,f.z);if(f.y<h+.03){f.y=h+.03;f.etat='plantee';f.t=9;const L=hypot(f.dx,f.dz)||1;f.dx/=L;f.dz/=L;f.dy=-.02}}
  B.anime(d);A.trace(d)
 }
 // ---- L'arc de la joueuse : où il se tient, où sont les deux mains ----------------------------------------------------------------------------------------------
 // leve : de l'arc au repos à l'arc en joue ; e : la corde. On pousse d'une main en tirant de l'autre : l'arc avance, le buste s'ouvre, l'épaule recule.
 const main={G:V(),D:V()}
 const tenir=(p,d)=>{
  const k=ease(p.leve.x),e=p.e.x,h=p.hv,F9=cap(h),R9=droite(h),dir=p.dir,ouvre=ease(e)**1.25,lat=mix(.05,.40,ouvre),loin=mix(.58,.985,ease(min(1,e*1.25)))-.22*max(0,dir[1])
  const J=[P0.x+R9[0]*lat+dir[0]*loin,1.205+dir[1]*loin,P0.z+R9[1]*lat+dir[2]*loin],r0=cap(h+.38),O0=[P0.x+F9[0]*.47+R9[0]*.10,.90+.010*sin(t*1.7),P0.z+F9[1]*.47+R9[1]*.10],d0=norme([r0[0]*.80,-.55,r0[1]*.80]),D9=norme([0,1,2].map(i=>mix(d0[i],dir[i],k))),O=[0,1,2].map(i=>mix(O0[i],J[i],k))
  p.O=O;p.D=D9;p.psi=mix(.30,mix(.42,1.42,ouvre),k);p.arc.vise(...O,...D9,mix(.52,.10,k));p.arc.tire(e,d)
  p.arc.point(main.G,A.main,.005);const n=p.arc.point(main.D,-.004,p.arc.coche.z+.02),q=p.prend // la main droite va chercher la flèche suivante au carquois
  if(q<1){const c=[P0.x-R9[0]*-.34-F9[0]*.12,.86,P0.z-R9[1]*-.34-F9[1]*.12],u=q<.5?ease(q*2):1-ease(q*2-1);if(p.suit>0){const s=ease(clamp(p.suit*3));n.x-=D9[0]*.16*s;n.y-=D9[1]*.16*s-.03*s;n.z-=D9[2]*.16*s}n.lerp(Va.set(...c),u*(p.suit>0?0:1))}
  const f=p.fleche;if(f){const c=p.arc.point(Va,0,p.arc.coche.z),L=A.LONG;if(q>=.62){f.x=c.x+D9[0]*L;f.y=c.y+D9[1]*L;f.z=c.z+D9[2]*L;[f.dx,f.dy,f.dz]=D9}else f.y=-60}
 }
 TI.pose=(G,D)=>{if(pastime?.kind!=='arc'||!pastime.O)return;a.body.updateWorldMatrix(true,false);const k=pastime.arrive;for(const [o,m] of [[G,main.G],[D,main.D]]){Vb.copy(m).applyMatrix4(town.matrixWorld);a.body.worldToLocal(Vb);o.lerp(Vb,k)}}
 const C12={px:0,py:0,pz:0,rx:0,ry:0,rz:0,tx:0,ty:0,tz:0}
 {const avant=fight.corps;fight.corps=(q,d)=>{const o=avant?.(q,d),p=pastime;if(q!==a||p?.kind!=='arc'||q.light||!p.O)return o;const r=o||C12;if(!o)for(const k in r)r[k]=0;const k=ease(p.leve.x)*p.arrive,s=sin(t*1.7);r.rz-=.62*Math.asin(clamp(p.dir[1],-.3,.5))*k;r.ty+=clamp(p.psi,0,1.22)*p.arrive;r.tx+=.62*Math.asin(clamp(p.dir[1],-.3,.5))*k+.015*s;r.tz+=.10*k*p.e.x;r.px+=.03*k*p.e.x;r.pz+=.02*s*(1-k);r.py-=.02*k*p.e.x;return r}}
 // ---- Viser -------------------------------------------------------------------------------------------------------------------------------------------------------
 // Le regard part de l'œil : on cherche ce qui se trouve sous la mire, puis l'arc se règle pour y envoyer la flèche.
 const regard=(h,p9)=>[-sin(h)*cos(p9),sin(p9),-cos(h)*cos(p9)]
 const sous=(p,E,d)=>{ // le point sous la mire ; ce qui bouge compte comme un mur à sa distance, que l'on vise devant ou dessus
  const vers=x=>{const s=(x-E[0])/d[0];return [E[0]+d[0]*s,E[1]+d[1]*s,E[2]+d[2]*s]},mur=p.sorte==='pantin'?B.rail.x:p.sorte==='pomme'?B.lanceur.x-.6:p.sorte==='roue'?B.roue.x:null;if(d[0]>-.2)return [E[0]+d[0]*46,E[1]+d[1]*46,E[2]+d[2]*46];if(mur!==null)return vers(mur)
  let borne=-1e3;const w=vers(B.roue.x),v9=vers(B.rail.x);if(B.etat.pantins&&v9[2]>B.rail.z0-.3&&v9[2]<B.rail.z1+.3&&v9[1]>B.voie(v9[2])&&v9[1]<B.voie(v9[2])+2.3)borne=B.rail.x;if(hypot(w[1]-B.roue.g.position.y,w[2]-B.roue.z)<B.roue.R+B.roue.r+.12)borne=B.roue.x
  let q=E;for(let s=1.6;s<62;s+=.6){const n=[E[0]+d[0]*s,E[1]+d[1]*s,E[2]+d[2]*s],r=B.touche(q,n,0,p.mode==='essai'?{moi:0,large:1}:{moi:-1});if(r&&(r.sorte!=='pomme'||p.mode==='essai')&&r.sorte!=='bois'){return [0,1,2].map(i=>mix(q[i],n[i],r.s))}if(n[0]<borne)return vers(borne);q=n}
  return [E[0]+d[0]*46,E[1]+d[1]*46,E[2]+d[2]*46]
 }
 const force=e=>TI.V*(.55+.45*clamp(e))
 const regler=p=>{const N=TI.niveaux[p.niv],v=force(max(.35,p.e.x));if(N.aide===2){const {u}=TI.lance(p.tete||p.O,()=>p.X,[0,-TI.G,0],v);return norme(u)}const O=p.tete||p.O;return norme([0,1,2].map(i=>p.X[i]-O[i]))}
 // La main tremble : beaucoup quand on arrive au bout, presque plus une seconde après, puis de nouveau quand le bras fatigue.
 const tremble=p=>{const N=TI.niveaux[p.niv],s=N.souffle*(1+2.6*Math.exp(-p.tenu*2.4)+2.4*ease((p.tenu-4.2)/4)),x=p.phase;return [s*(sin(x*1.31)+.45*sin(x*2.77+1.3)),s*(.8*sin(x*1.73+.6)+.4*sin(x*3.19))]}
 // ---- Le doigt et les touches ----------------------------------------------------------------------------------------------------------------------------------------
 const bornes=p=>{p.h=clamp(p.h,W0-.43,W0+.43);p.p=clamp(p.p,-.12,.46)}
 const pousse=(p,dx,dy,v)=>{ // dx, dy : en pixels ; v : la vivacité du geste, en pixels par seconde
  const k=2*Math.tan(TI.fov*deg/2)/innerHeight*mix(.72,1.45,ease((v-40)/900))*p.frein;p.bh-=dx*k;p.bp-=dy*k;p.bh=clamp(p.bh,W0-.43,W0+.43);p.bp=clamp(p.bp,-.12,.46)}
 const bande=(p,qui)=>{if(p.etat!=='pret'||p.main)return false;p.main=qui;p.veut=1;p.tenu=0;p.phase=Math.random()*9;p.trace.length=0;foley(420,240,.16,.07);return true}
 const doigt=(p,quoi,e)=>{
  if(quoi==='down'){
   if(p.passe()){p.attend={id:e.pointerId,x:e.clientX,y:e.clientY};return true}
   if(p.main&&p.main!=='clef'){p.second={id:e.pointerId,t:F.ms()};return true}
   if(!bande(p,e.pointerId))p.attend={id:e.pointerId,x:e.clientX,y:e.clientY};p.der=[e.clientX,e.clientY,F.ms()];return true}
  if(quoi==='move'){if(p.attend?.id===e.pointerId){p.attend.x=e.clientX;p.attend.y=e.clientY;return true}if(p.main!==e.pointerId)return false;const m=F.ms(),[x,y,q]=p.der,dx=e.clientX-x,dy=e.clientY-y,v=hypot(dx,dy)/max(.004,(m-q)/1000);p.viv=mix(p.viv||0,v,.4);pousse(p,dx,dy,p.viv);p.der=[e.clientX,e.clientY,m];return true}
  if(p.attend?.id===e.pointerId)p.attend=null
  if(p.second?.id===e.pointerId){if(F.ms()-p.second.t<260)repose(p,true);p.second=null;return true} // un petit coup du second doigt : on repose l'arc sans tirer
  if(p.main===e.pointerId){quoi==='cancel'?repose(p):lache(p,.075);return true}return false
 }
 const repose=(p,dit)=>{p.main=null;p.veut=0;p.tenu=0;if(dit)foley(300,200,.12,.06)}
 // ---- Lâcher ---------------------------------------------------------------------------------------------------------------------------------------------------------------
 const lache=(p,recul=0)=>{
  if(p.etat!=='pret'||!p.main)return;p.main=null;const e=p.e.x;if(e<.28){repose(p);return} // trop tôt : l'arc se repose, rien n'est perdu
  if(recul){const L=p.trace;let i=L.length-1;while(i>0&&t-L[i][2]<recul)i--;if(L[i]&&p.viv>60){p.hv=L[i][0];p.pv=L[i][1];p.X=sous(p,p.E,regard(p.hv,p.pv));p.dir=regler(p)}}
  const N=TI.niveaux[p.niv],O=p.tete,u=p.dir.map(x=>x*force(e)),f=p.fleche;p.arc.lache();p.e.x=p.e.v=0;p.veut=0;p.fleche=null;p.suit=.42;p.prend=0;bruits.corde(e);F.tait();if(typeof manette==='object')manette.secouer?.(.25,.5,90)
  const v=part(f,O,u,vent(),{moi:0,large:N.large},q=>arrive(p,q));v.perce=()=>{p.touche=v.pomme};p.vol=v;p.etat='vol';p.T=0;p.fin=v.at(v.pomme&&!(v.h.o||v.h.sorte==='cloche')?v.pomme.T:v.T);p.perdue=null;if(!v.h.o&&!v.pomme&&v.h.sorte!=='cloche'){let cache=v.h.sorte==='loin';for(let i=2;i<19&&!cache;i++){const u=i/20,x=mix(P0.x,p.fin[0],u),z=mix(P0.z,p.fin[2],u);cache=mix(1.6,p.fin[1],u)<lande.sol(x,z)+.05}const q=manquee(p,v.T),e=cache?0:hypot(p.fin[1]-q[1],p.fin[2]-q[2])/2;if(cache)p.fin=[...q];p.perdue={C:p.fin.map((x,i)=>(x+q[i])/2),e:min(7,e)+1.25}}
  const pts=v.pomme?B.valeur(v.pomme,false,0):B.valeur(v.h,p.manche===2),beau=v.fendue||v.h.sorte==='cloche'||p.dernier&&pts>=8||pts>=10&&hypot(p.fin[0]-O[0],p.fin[2]-O[2])>27;p.suivie=beau&&v.T>.4&&p.mode!=='essai'||!!v.fendue;p.libre=p.mode==='essai';if(p.suivie)suspend(1.7,clamp(v.T/1.75,.2,.55))
 }
 // Ce que l'on visait, à peu près : la cible du tour, ou la plus proche de la mire.
 const manquee=(p,T9)=>{if(p.sorte==='roue')return [B.roue.x,B.roue.g.position.y,B.roue.z];if(p.sorte==='pantin')return B.milieu('pantin',0,T9);if(p.sorte==='pomme')return [B.lanceur.x,lande.sol(B.lanceur.x,B.lanceur.z)+1.7,B.lanceur.z];if(p.sorte==='paillon')return B.milieu('paillon',p.i);let m=9,k=0;for(const [i,q] of B.paillons.entries()){const f=abs(angleDiff(atan2(p.E[0]-q.x,p.E[2]-q.z),p.hv));if(f<m){m=f;k=i}}return B.milieu('paillon',k)}
 // La flèche de la joueuse est arrivée.
 const ecran=(q)=>{Va.set(...q).applyMatrix4(town.matrixWorld).project(camera);return [(Va.x*.5+.5)*innerWidth,(.5-Va.y*.5)*innerHeight]}
 const mots={10:['En plein cœur !','Dans l’or !'],15:['La cloche !'],0:['À côté','Pas loin','Dans l’herbe']}
 const arrive=(p,v)=>{
  if(pastime!==p)return;const h=v.pomme||v.h,finale=p.manche===2;let n=B.valeur(h,finale,0),texte='+'+n;const plus=v.fendue?5:0;n+=plus;p.pts[0]+=n;p.serie.push(n);p.bilan.push({sorte:h.sorte,n,fendue:!!v.fendue});p.etat='voir';p.T=0;p.hud?.maj(p.pts)
  if(v.fendue){p.faits.add('fendue');texte='+'+n;F.titre('Flèche fendue !','Cinq points de mieux',2.4);suspend(.5,.3);cheer(1)}else if(h.sorte==='cloche'){p.faits.add('cloche');F.titre('La cloche !','Toute la colline l’a entendue',2.2);cheer(1)}
  else if(n>=10){cheer(.75);tone(784,1174,.18,'triangle',.07);tone(1174,1568,.2,'triangle',.05)}else if(n>=6)cheer(.3)
  const [x,y]=ecran(p.fin);F.points(n?texte:mots[0][floor(Math.random()*3)],x,y,n>=10?'or':n>=6?'bleu':n?'':'rien');if(typeof manette==='object'&&n)manette.secouer?.(.5,.2,70)
  if(p.mode==='essai')p.essais=(p.essais||0)+1
 }
 // ---- Les rivaux tirent -----------------------------------------------------------------------------------------------------------------------------------------------------
 // Chacun a son rythme. L'arc se place dans leur main, là où elle est vraiment ; la corde suit l'autre main.
 const marche9={leve:.40,bande:.62,tient:.35,lache:.45}
 const ordonne=(r,sorte,i,dans)=>{r.but={sorte,i};r.dans=dans;r.etat='attend'}
 const cible9=(r)=>{const b=r.but;return x=>B.milieu(b.sorte,b.i,x)}
 const rival=(r,d)=>{
  const n=r.n;if(!n||!r.arc)return;const g=n.os&&n.g.visible;r.arc.m.visible=!!g;r.T=(r.T||0)+d
  if(r.etat==='attend'){r.dans-=d;if(r.dans<=0){r.etat='leve';r.T=0}}
  else if(r.etat==='leve'&&r.T>marche9.leve){r.etat='bande';r.T=0}
  else if(r.etat==='bande'&&r.T>marche9.bande){r.etat='tient';r.T=0}
  else if(r.etat==='tient'&&r.T>marche9.tient*(r===RIV[2]?2.6:r===RIV[1]?1.6:.5)*(pastime?.etat==='voir'?.45:1)&&!(r.but.sorte==='pomme'&&!B.pommes.some(q=>q.qui===r.num&&q.vif&&q.vy<1.2)))decocheRival(r)
  else if(r.etat==='lache'&&r.T>marche9.lache){r.etat='repos';r.T=0;r.fleche=null}
  const k=r.etat==='leve'?ease(r.T/marche9.leve):['bande','tient'].includes(r.etat)?1:r.etat==='lache'?1-ease(r.T/marche9.lache):0;r.k=k;r.tire=r.etat==='bande'?ease(r.T/marche9.bande):r.etat==='tient'?1:0
  if(r.but&&k>0&&r.etat!=='lache'){const X=cible9(r)(.6);r.cap=atan2(n.x-X[0],n.z-X[2]);r.haut=atan2(X[1]-1.1,hypot(X[0]-n.x,X[2]-n.z))+.05}
  if(!g){if(r.fleche&&r.fleche.etat==='corde')r.fleche.y=-60;return}
  // La main gauche telle que l'image la montre.
  const ps=angleDiff(r.cap??W0,n.h),cp=cos(r.haut||0),H=(i,f)=>{const o=n.os,b=OS[i]*12,h=handRest(f);return [0,4,8].map(j=>o[b+j]*h[0]+o[b+j+1]*h[1]+o[b+j+2]*h[2]+o[b+j+3])},L=H('avantG',-1),D9=H('avantD',1),c=cos(n.h),s=sin(n.h),z=n.g.scale,V9=q=>[n.x+(q[0]*c+q[2]*s)*z.x,ground(n.x,n.z)+(n.haut||0)+q[1]*z.y,n.z+(-q[0]*s+q[2]*c)*z.x],G9=V9(L),N9=V9(D9)
  const w=cap(r.cap??W0),dj=[w[0]*cp,sin(r.haut||0),w[1]*cp],dr=norme([w[0]*.62,-.78,w[1]*.62]),q=norme([0,1,2].map(i=>mix(dr[i],dj[i],k))),e=r.tire>0?clamp((((G9[0]-N9[0])*q[0]+(G9[1]-A.main*.58-N9[1])*q[1]+(G9[2]-N9[2])*q[2])/.58-r.arc.D.vide)/r.arc.D.allonge):0
  r.arc.vise(G9[0],G9[1]-A.main*.58,G9[2],...q,.12);r.arc.tire(e,d);if(k>.05&&!r.fleche&&r.etat!=='lache')r.fleche=A.neuve(r.k9,.60)
  if(r.fleche&&r.fleche.etat==='corde'){const f=r.fleche,m=r.arc.point(Va,0,r.arc.coche.z);f.x=m.x+q[0]*A.LONG*.6;f.y=m.y+q[1]*A.LONG*.6;f.z=m.z+q[2]*A.LONG*.6;[f.dx,f.dy,f.dz]=q}
 }
 const decocheRival=r=>{
  const p=pastime?.kind==='arc'?pastime:null,N=TI.niveaux[p?p.niv:0],f=r.fleche||A.neuve(r.k9,.6),O=f.y>-20?[f.x,f.y,f.z]:[r.n.x-.5,1.1,r.n.z],X=cible9(r),L=hypot(X(0)[0]-O[0],X(0)[2]-O[2]),s=r.err*(p?N.adresse:1.6)*(r.but.sorte==='pomme'?r.pomme*1.1:r.but.sorte==='cloche'?1.6:['roue','pantin'].includes(r.but.sorte)?1.15:1)*L,ex=gauss()*s,ey=gauss()*s*.85,ac=vent()
  const {u}=TI.lance(O,x=>{const q=X(x);return [q[0],q[1]+ey,q[2]+ex]},ac,TI.V);r.arc.lache();r.etat='lache';r.T=0;r.fleche=null;if(r.n.close<14)bruits.corde(.35)
  const v=part(f,O,u,ac,{moi:r.num,large:.06},q=>{if(!p||pastime!==p)return;const h=q.pomme||q.h,k=B.valeur(h,p.manche===2,r.num)+(q.fendue?5:0);p.pts[r.num]+=k;p.tirs[r.num]++;p.hud?.maj(p.pts);r.fait=true;if((p.T>.25||p.etat==='pret')&&Math.random()<(k>=10||!k?.55:.12)&&!p.main){F.dit((k>=8?r.bon:r.rate)[floor(Math.random()*(k>=8?r.bon:r.rate).length)],r.nom,2.6)}if(h.sorte==='cloche')cheer(.7)});return v
 }
 metiers.tire12=(Q,n,T9)=>{
  const r=n.rival12;coudes(Q,.5,-.5,.5);if(!r||!(r.k>.01)){Q.px=.02*sin(t*.4+n.graine);mainG(Q,-.27,.66,-.20);mainD(Q,-.02,.66,-.27);if(n.id==='josselin12'){mainD(Q,.22,.66,-.05);Q.cdx=1;Q.cdy=-.1;Q.trz=.05*sin(t*1.1)}Q.urx=.012*sin(t*2+n.graine);Q.sourcil=.2;return}
  const k=ease(r.k),e=r.tire,ps=clamp(angleDiff(r.cap,n.h),-.4,1.9),pi=r.haut||0,u=[-sin(ps)*cos(pi),sin(pi),-cos(ps)*cos(pi)],L0=[.02,1.055,-.175],g=mix(.30,.455,e),q=g-(r.arc.D.vide+r.arc.D.allonge*e)*.58
  Q.mgx=mix(-.27,L0[0]+u[0]*g,k);Q.mgy=mix(.66,L0[1]+u[1]*g+A.main*.58,k);Q.mgz=mix(-.20,L0[2]+u[2]*g,k);Q.mdx=mix(-.02,L0[0]+u[0]*q,k);Q.mdy=mix(.66,L0[1]+u[1]*q,k);Q.mdz=mix(-.27,L0[2]+u[2]*q,k);if(r.etat==='lache')Q.mdx+=.12*k;Q.cgx=-.35;Q.cgy=-.9;Q.cgz=.1;Q.cdx=1;Q.cdy=.22;Q.cdz=.8
  Q.try=clamp(ps,-.6,1.1)*k;Q.trx=.35*pi*k;Q.ury=(ps-1.05)*.5*k;Q.urz=-.35*pi*k;Q.sourcil=-.25*k;if(n.id==='griotte12'&&r.etat==='tient'){Q.clin=.6;Q.trz=.12*sin(t*3)}
 }
 // Entre deux concours, ils s'exercent : une flèche de temps en temps, et la colline n'est jamais tout à fait vide.
 TI.vie=d=>{
  const p=pastime?.kind==='arc'?pastime:null
  for(const [i,r] of RIV.entries()){r.num=i+1;r.k9=r.k;}
  for(const r of RIV){if(!r.n)continue;r.k9=r.plume;if(!p&&(!r.etat||r.etat==='repos')){r.pause=(r.pause??2+Math.random()*6)-d;if(r.pause<0&&!r.n.auJoueur&&r.n.close<34){r.pause=7+Math.random()*9;const u=Math.random();ordonne(r,u<.75?'paillon':'roue',u<.75?floor(Math.random()*4):floor(Math.random()*4),.1)}}rival(r,d)}
  if(!p){let k=0;for(let i=A.fleches.length-1;i>=0;i--)if(A.fleches[i].etat==='plantee'&&++k>14){A.fleches.splice(i,1);break}}
 }
 // ---- L'œil ------------------------------------------------------------------------------------------------------------------------------------------------------------------
 // Couché, l'image est large : on se tient près de l'épaule. Debout, elle est étroite : on recule et l'on ouvre l'angle.
 TI.cadre={b:[.28,.28],c:[.47,.57],y:1.36} // en joue, [debout, couché] : recul, écart à droite, hauteur
 // Loin de lui, on voit l'archer ; contre son épaule, on voit ce qu'il voit : son corps s'efface, l'arc monte dans l'image, entier, la corde à la joue (A.Vue, archerie.js).
 const NEAR=camera.near,enJoue=(p,d)=>{
  const F9=cap(p.hc.x),b=(P0.x-p.E[0])*F9[0]+(P0.z-p.E[2])*F9[1],l=abs((p.E[0]-P0.x)*F9[1]-(p.E[2]-P0.z)*F9[0]),contre=p.etat!=='intro'&&l<1.3&&b<1.55&&b>-1.6,monte=p.etat==='pret'&&!!p.main&&contre||p.etat==='vol'&&!p.suivie&&p.T<.24&&contre
  p.corps??=F.fondu(a.root);p.corps.vers(contre?0:1,d,.13);a.shadow.visible=p.corps.v>.5;p.arc.m.visible=p.corps.v>.5;if(contre&&p.fleche?.etat==='corde')p.fleche.y=-60
  p.monte=clamp((p.monte||0)+(monte?d/.30:-d/.20));if(p.suivie&&p.etat!=='pret')p.monte=0;const k=.0022*sin(t*1.7),q=p.etat==='pret'
  p.vue.pose({k:p.monte,e:p.e.x,d,fov:p.o.f.x,aspect:camera.aspect||1.4,mx:clamp((p.hv-p.hc.x)*-.55,-.05,.05)+k,my:clamp((p.pv-p.pc.x)*.55,-.05,.05)+k*.7,fleche:q&&p.prend>=.62,prend:q?clamp((p.prend-.5)*2):0})}
 const large=(v,mini)=>max(v,2*Math.atan(Math.tan(mini*deg/2)/(camera.aspect||1.4))/deg)
 const plan=p=>{
  const h=p.hc.x,pi=p.pc.x,F9=cap(h),R9=droite(h),A9=camera.aspect||1.4,s=clamp((A9-.5)/.8),k=ease(p.leve.x)*ease(clamp(p.e.x*1.3)),E=(b,c,y)=>[P0.x-F9[0]*b+R9[0]*c,y,P0.z-F9[1]*b+R9[1]*c]
  if(p.etat==='intro'){let q=p.T,i=0;const L=p.plans;while(i<L.length-1&&q>L[i][0])q-=L[i++][0];const [d,E,E2,C,C2,f=44]=L[i],u=clamp(q/d),z=mix(u,ease(u),.45),saut=p.scene!==i;p.scene=i;return {E:E.map((x,j)=>mix(x,E2[j],z)),C:C.map((x,j)=>mix(x,C2[j],z)),fov:large(f,30),w:60,colle:true,saut}}
  if(p.etat==='vol'&&p.suivie){const v=p.vol,q=v.at(min(v.t,v.T)),d=norme(vitesse(v.u,v.ac,min(v.t,v.T))),l=mix(1.0,1.2,s),z=clamp(v.t*7);return {E:[q[0]-d[0]*l,q[1]-d[1]*l+.30,q[2]-d[2]*l-mix(.34,.58,s)],C:[q[0]+d[0]*1.1,q[1]+d[1]*1.1-.02,q[2]+d[2]*1.1],fov:large(40,24),w:z<1?22:60,colle:v.t>.16}}
  if(p.etat==='voir'&&p.suivie){const f=p.fin,L=hypot(f[0]-P0.x,f[2]-P0.z),u=[(P0.x-f[0])/L,(P0.z-f[2])/L],a9=.32+.20*min(1.6,p.T),haute=p.vol?.h?.sorte==='cloche',r=haute?3.9:2.2,c=cos(a9),q=sin(a9);return {E:[f[0]+(u[0]*c+u[1]*q)*r,f[1]+(haute?-1.15:.35),f[2]+(u[1]*c-u[0]*q)*r],C:f,fov:large(38,26),w:5}}
  if((p.etat==='vol'||p.etat==='voir')&&p.perdue){const q=p.perdue,O=E(mix(...TI.cadre.b,s)+.05,mix(...TI.cadre.c,s)+.07,TI.cadre.y+.14),a=clamp(2*Math.atan(q.e/hypot(q.C[0]-O[0],q.C[2]-O[2]))/deg,5,30),u=p.etat==='voir'?1:ease(p.vol.t/max(.2,min(1.4,p.vol.T))*1.1);return {E:O,C:[0,1,2].map(i=>mix(p.X[i],q.C[i],u)),fov:large(a,a),w:p.etat==='voir'?9:7}}
  if(p.etat==='vol'||p.etat==='voir'){const f=p.fin,L=hypot(f[0]-P0.x,f[1]-1.6,f[2]-P0.z),v=p.vol,u=p.etat==='voir'?1:ease(v.t/max(.2,v.T)*1.1);return {E:E(mix(...TI.cadre.b,s)+.05,mix(...TI.cadre.c,s)+.07,TI.cadre.y+.14),C:[0,1,2].map(i=>mix(p.X[i],f[i],u)),fov:large(clamp(2*Math.atan(1.12/L)/deg,5,24),clamp(2*Math.atan(.75/L)/deg,3.6,18)),w:p.etat==='voir'?10:8}}
  const e=1-k,K=TI.cadre,b=mix(mix(...K.b,s),mix(3.3,2.95,s),e),c=mix(mix(...K.c,s),mix(.55,.98,s),e),y=mix(K.y,mix(2.35,2.12,s),e),O=E(b,c,y),d=regard(h,pi-mix(0,.02,e));return {E:O,C:[O[0]+d[0]*20,O[1]+d[1]*20,O[2]+d[2]*20],fov:mix(large(27,21),large(47,36),e),w:p.main?9:5.5}
 }
 const suis=(p,d)=>{
  const q=plan(p),o=p.o;if(q.saut)coupe(p,q);else if(q.colle){for(let i=0;i<3;i++){o.E[i].x=mix(o.E[i].x,q.E[i],1-Math.exp(-d*26));o.E[i].v=0;o.C[i].x=mix(o.C[i].x,q.C[i],1-Math.exp(-d*30));o.C[i].v=0}}else for(let i=0;i<3;i++){glisse(o.E[i],q.E[i],q.w,d);glisse(o.C[i],q.C[i],q.w*1.1,d)}
  glisse(o.f,q.fov,q.w*1.05,d);TI.fov=o.f.x;p.E=o.E.map(x=>x.x);p.C=o.C.map(x=>x.x)
 }
 const coupe=(p,q=plan(p))=>{for(let i=0;i<3;i++){p.o.E[i].x=q.E[i];p.o.C[i].x=q.C[i];p.o.E[i].v=p.o.C[i].v=0}p.o.f.x=q.fov;p.o.f.v=0;TI.fov=q.fov;p.E=[...q.E];p.C=[...q.C]}
 const oeil=()=>{const p=pastime;if(p?.kind!=='arc'||!p.E||sheet)return false;const e=toWorld(p.E[0],p.E[2]),c=toWorld(p.C[0],p.C[2]);camera.position.set(e.x,p.E[1],e.z);camera.lookAt(c.x,p.C[1],c.z);if(p.monte>0)p.vue.suis(camera);return true}
 // ---- La mire ------------------------------------------------------------------------------------------------------------------------------------------------------------------
 let mire=null
 const faitMire=b=>{if(!F.dom)return;const S=svg;mire={o:F.el('div','mire12')};mire.bord=S('circle',{r:26,class:'bord'});mire.anneau=S('circle',{r:26,class:'anneau'});mire.point=S('circle',{r:3,class:'point'});mire.crans=[...'12345'].map((_,i)=>{const g=S('g',{class:'cran'});g.append(S('path',{d:'M-9 0h18',class:'bord'}),S('path',{d:'M-9 0h18'}),S('text',{x:17,y:6}));g.lastChild.textContent=i<4?B.paillons[i].pas:'cloche';return g});mire.devant=S('path',{d:'M-7 0h14M0-7v14',class:'devant'});mire.s=S('svg',{viewBox:'-60 -60 120 300'},...mire.crans,mire.bord,mire.anneau,mire.point);mire.o.append(mire.s);mire.d=F.el('div','devant12');mire.d.append(S('svg',{viewBox:'-10 -10 20 20'},mire.devant));b.append(mire.o,mire.d)}
 const montreMire=p=>{
  if(!mire)return;const on=p.etat==='pret'&&p.leve.x>.25&&p.X;mire.o.classList.toggle('la',!!on);const N=TI.niveaux[p.niv];let dv=false
  if(on){
   const d=regard(p.hv,p.pv);Va.set(p.E[0]+d[0]*20,p.E[1]+d[1]*20,p.E[2]+d[2]*20).applyMatrix4(town.matrixWorld).project(camera);const x=(Va.x*.5+.5)*innerWidth,y=(.5-Va.y*.5)*innerHeight,e=p.e.x;mire.o.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`
   {const R9=(mix(42,17,ease(e))+(p.tenu>4.2?1.6*sin(t*30):0)).toFixed(1);mire.anneau.setAttribute('r',R9);mire.bord.setAttribute('r',R9)}{let k=p.sorte==='paillon'?p.i:-1,m=9;if(k<0)for(const [i,q] of [...B.paillons,...p.sorte==='libre'?[B.cloche]:[]].entries()){const f=abs(angleDiff(atan2(p.E[0]-q.x,p.E[2]-q.z),p.hv));if(f<m){m=f;k=i}}mire.k=k}mire.o.classList.toggle('plein',e>.97);mire.o.classList.toggle('las',p.tenu>4.2)
   for(const [i,c] of mire.crans.entries()){const v=N.aide===1&&(i<2||['paillon','libre'].includes(p.sorte)&&(i<4||p.sorte==='libre')),q=i<4?B.paillons[i]:B.cloche;c.style.display=v?'':'none';if(v){const L=hypot(q.x-P0.x,q.z-P0.z),T9=L/force(max(.35,e)),ang=Math.atan(.5*TI.G*T9*T9/L),px=Math.tan(ang)/Math.tan(TI.fov*deg/2)*innerHeight/2;c.setAttribute('transform',`translate(0 ${px.toFixed(1)})`);c.classList.toggle('la',i===mire.k)}}
   if(N.aide===2&&['pantin','roue','pomme'].includes(p.sorte)&&e>.5){const i=p.sorte==='roue'?p.roue():0,q=p.sorte==='pomme'?B.pommes.find(q=>q.qui===0&&q.vif):true;if(q){const O=p.O,j=p.sorte==='pomme'?B.pommes.indexOf(q):i,M9=B.milieu(p.sorte,j,0),T9=hypot(M9[0]-O[0],M9[1]-O[1],M9[2]-O[2])/force(e),X=B.milieu(p.sorte,j,T9+.05),[u,v]=ecran(X);mire.d.style.transform=`translate(${u.toFixed(1)}px,${v.toFixed(1)}px)`;dv=true}}
  }mire.d.classList.toggle('la',dv)
 }
 // Le fanion de l'écran : d'où vient le vent, et combien. Au plus haut degré, il n'y a plus que ceux du champ.
 let brise=null
 const faitVent=(b,p)=>{if(!F.dom)return;brise=null;if(TI.niveaux[p.niv].aide===0)return;const o=F.el('div','vent12');const f=svg('path',{class:'flamme'}),m=svg('path',{d:'M0 26V-24',class:'mat'}),r=svg('circle',{cx:0,cy:-26,r:2.6,class:'pomme'});o.append(svg('svg',{viewBox:'-44 -32 88 62'},f,m,r),F.el('span','',''));b.append(o);brise={o,f}}
 const montreVent=p=>{if(!brise)return;const v=B.vent,R9=droite(p.hv||W0),c=sin(v.hv??v.h)*R9[0]+cos(v.hv??v.h)*R9[1],k=clamp(v.vu*1.1),L=38*clamp(.35+k),s=c<0?-1:1,o=t*(3+5*k);let d='M0-22';const P9=[],Q9=[];for(let i=0;i<=6;i++){const u=i/6,x=s*L*u*mix(.35,1,clamp(abs(c)*1.6))*mix(.45,1,k),y=-14+u*(1-k)*24+3.4*k*sin(o-u*5)*u,h=8*(1-.7*u);P9.push(`${x.toFixed(1)} ${(y-h).toFixed(1)}`);Q9.unshift(`${x.toFixed(1)} ${(y+h).toFixed(1)}`)}brise.f.setAttribute('d','M'+[...P9,...Q9].join('L')+'Z');brise.o.lastChild.textContent=abs(c)*v.f<.12?'Calme':v.f<.45?'Doux':v.f<.95?'Franc':'Fort'}
 // ---- Le déroulement -----------------------------------------------------------------------------------------------------------------------------------------------------------
 const tireVent=(p,doux)=>{const [m,M]=TI.niveaux[p.niv].vent,f=doux?.14:m+(M-m)*Math.random(),s=Math.random()<.5?0:PI;Object.assign(B.vent,{h:s+(Math.random()-.5)*1.3,f})}
 const vise0=(p,q,dh=.075,dp=-.045)=>{const E=[P0.x+1.1,1.7,P0.z-.85],L=hypot(q[0]-E[0],q[2]-E[2]);p.bh=atan2(E[0]-q[0],E[2]-q[2])+(Math.random()<.5?-1:1)*dh*(.5+Math.random()*.5);p.bp=atan2(q[1]-E[1],L)+dp}
 const annonce=p=>{
  const M=TI.manches[p.manche],[sorte,i]=M.tirs[p.tir],N=TI.niveaux[p.niv],S=B.etat;p.sorte=sorte;p.i=i;p.dernier=p.tir===M.tirs.length-1;p.etat='pret';p.T=0;p.touche=null;p.lance=0;tireVent(p,p.manche===0&&p.tir===0&&p.niv===0)
  S.roue=sorte==='roue'?[.75,1.0,1.3][p.niv]*(p.tir?-1:1):.30;S.pantins=sorte==='pantin';S.vite=N.vite;for(const r of RIV)r.fait=false
  if(sorte==='paillon'){vise0(p,B.milieu('paillon',i));F.dit(['Le paillon des douze pas','Le paillon des vingt pas','Le paillon des trente pas','Le paillon des quarante pas'][i],'',2)}
  else if(sorte==='roue'){vise0(p,[B.roue.x,B.roue.g.position.y,B.roue.z],.05,-.02);F.dit(p.tir?'La roue repart dans l’autre sens':'Vise une cible de la roue, là où elle sera','',2.4)}
  else if(sorte==='pantin'){vise0(p,[B.rail.x,B.voie(57)+1.2,57],.02,-.03);F.dit('Un pantin traverse : vise devant lui','',2.4)}
  else if(sorte==='pomme'){vise0(p,[B.lanceur.x,lande.sol(B.lanceur.x,B.lanceur.z)+3.0,B.lanceur.z-.6],.02,-.02);F.dit('Bande l’arc : les pommes partent quand tu es en joue','',2.8)}
  else{vise0(p,[-86,12,57.4],.03,-.03);if(!p.tir)F.dit('Le plus loin rapporte le plus. La cloche vaut quinze','',3)}
  RIV.forEach((r,k)=>{const b=sorte==='paillon'?['paillon',i]:sorte==='roue'?['roue',(k+floor(Math.random()*2))%4]:sorte==='pantin'?['pantin',0]:sorte==='pomme'?['pomme',k+1]:r.finale;ordonne(r,b[0],b[1]||0,sorte==='pomme'?99:r.tot[0]+(r.tot[1]-r.tot[0])*Math.random()+(p.tir===0?.5:0))})
  p.reste=M.tirs.length-p.tir;dessineReste(p)
 }
 const dessineReste=p=>{if(!p.cadre)return;p.cadre.replaceChildren(...Array.from({length:TI.manches[p.manche].tirs.length},(_,i)=>F.el('i',i<p.tir?'tiree':i===p.tir?'la':'')))}
 // Avant chaque manche, l'œil va voir les cibles de près, puis revient à l'épaule.
 const intro=p=>{
  const M=TI.manches[p.manche];p.etat='intro';p.T=0;p.tir=-1;if(p.cadre)p.cadre.replaceChildren();F.titre(M.nom,M.dit,2.7);tone(392,523,.22,'triangle',.07);later?.(()=>tone(523,784,.3,'triangle',.07),190);B.etat.pantins=p.manche===1;B.etat.vite=1.6;B.etat.roue=p.manche===1?.9:.3
  const c=B.milieu('cloche');p.scene=-1;p.plans=[
   [[1.5,[-55.9,1.80,59.2],[-55.5,1.72,55.4],[-51.2,1.30,57.2],[-51.2,1.24,56.3],40],[1.5,[-57.0,2.5,55.2],[-61.0,3.7,54.0],[-68.5,2.7,57.4],[-77,5.4,57],44]],
   [[2.9,[-61.4,2.9,60.6],[-64.4,4.6,53.4],[-66.4,2.9,57.9],[-74,5.2,57.6],44]],
   [[2.9,[c[0]+6.2,c[1]-1.3,c[2]+3.0],[c[0]+9.5,c[1]-1.6,c[2]+1.2],[c[0],c[1]+.2,c[2]],[c[0]-1,c[1]-.6,c[2]],42]]][p.manche];p.dure=p.plans.reduce((n,q)=>n+q[0],0)
 }
 const classe=p=>[0,1,2,3].map(i=>({i,score:p.pts[i]})).sort((x,y)=>y.score-x.score||x.i-y.i),qui=i=>i?RIV[i-1].nom:'Toi',plumeDe=i=>A.plumes[i?RIV[i-1].plume:TI.plume()]
 const lignes=p=>classe(p).map(q=>({nom:i9(q.i),score:q.score,moi:!q.i,a:plumeDe(q.i).a})),i9=i=>i?RIV[i-1].long:'Toi'
 const entre=p=>{p.etat='entre';p.T=0;const n=p.manche+1;F.panneau({titre:['Première manche','Deuxième manche'][p.manche],sous:'Ensuite : '+TI.manches[n].nom.toLowerCase(),lignes:lignes(p),ecrit:F.jeux.arc.ecrit,boutons:[['Continuer',p.valide=()=>{if(p.etat==='entre'){F.leve();p.manche++;intro(p)}}]]})}
 // Le compte final se fait une seule fois : au tableau, ou en partant après la dernière flèche.
 const resultat=p=>{if(p.resultat)return p.resultat;const C=classe(p),place=C.findIndex(q=>!q.i)+1,premier=TI.manches[0].tirs.length;if(p.serie.slice(0,premier).every(n=>n>=10))p.faits.add('sansfaute');return p.resultat={place,...F.fini('arc',p.niv,p.pts[0],{place,faits:[...p.faits]})}}
 const bilan=p=>{
  p.etat='bilan';p.T=0;const r=resultat(p),place=r.place
  F.panneau({titre:['Le prix est à toi !','Deuxième place','Troisième place','Quatrième place'][place-1],sous:r.record?'Ton meilleur concours':'Ton record : '+F.jeux.arc.ecrit(F.meilleur('arc',p.niv)),lignes:lignes(p),ecrit:F.jeux.arc.ecrit,note:r.prime?'Prime du jour : +'+r.prime+' pièces':place===1?'La prime du jour est déjà dans ta bourse.':'',lots:r.lots,boutons:[['Encore',p.valide=()=>{const n=p.niv,m=p.mode;p.end();TI.commence(m,n)}],['Ranger l’arc',()=>p.end()]]})
  if(place===1){cheer(1);for(const [i,f] of [523,659,784,1046].entries())later?.(()=>tone(f,f,.30,'triangle',.08),i*140);if(r.prime)later?.(coinSound,700)}else cheer(.4)
 }
 // Personne ne perd une flèche : celles qui volent encore comptent tout de suite, celles qui attendaient partent.
 const solde=p=>{for(const r of RIV){if(r.fait||r.dans>90||!['attend','leve','bande','tient'].includes(r.etat))continue;if(r.but.sorte==='pomme'&&!B.pommes.some(q=>q.qui===r.num&&q.vif)){r.etat='repos';r.fait=true;continue}decocheRival(r)}for(const v of [...TI.vols])if(v.moi&&v.fin){const f=v.fin;v.fin=null;f(v)}}
 const suite=p=>{if(p.mode!=='essai'&&p.tir>=0)solde(p);if(p.mode==='essai'){p.etat='pret';p.T=0;p.sorte='libre';if(p.essais%4===0&&p.essais!==p.ventA){p.ventA=p.essais;tireVent(p)}return}p.tir++;if(p.tir<TI.manches[p.manche].tirs.length)annonce(p);else if(p.manche<2)entre(p);else bilan(p)}
 // ---- Une image du jeu ----------------------------------------------------------------------------------------------------------------------------------------------------------
 const pas=d=>{
  const p=pastime;p.T+=d;p.arrive=min(1,p.arrive+d*2.2);{const k=ease(p.arrive),w=toWorld(mix(p.de[0],P0.x,k),mix(p.de[1],P0.z,k));a.x=w.x;a.z=w.z;here=toTown(a.x,a.z);a.floor=ground(here.x,here.z)}
  // Le clavier et la manette : tenir Entrée (ou A) bande, les flèches ou un manche visent.
  if(held&&!p.main&&!p.cle){p.cle=true;if(['entre','bilan'].includes(p.etat)){if(p.T>.5){p.valide?.();return}}else if(p.passe()){}else if(!bande(p,'clef'))p.cleAttend=true}else if(held&&p.cleAttend&&p.etat==='pret'&&bande(p,'clef'))p.cleAttend=false
  if(!held&&p.cle){p.cle=p.cleAttend=false;if(p.main==='clef')lache(p)}
  if(p.attend&&p.etat==='pret'&&p.T>.12&&bande(p,p.attend.id)){p.der=[p.attend.x,p.attend.y,F.ms()];p.attend=null}
  {const c=controls(),x=c.strength?1:0;if(x||keys.size){let u=stickX,v=stickZ;u+=+(keys.has('KeyD')||keys.has('ArrowRight'))- +(keys.has('KeyA')||keys.has('KeyQ')||keys.has('ArrowLeft'));v+=+(keys.has('KeyS')||keys.has('ArrowDown'))- +(keys.has('KeyW')||keys.has('KeyZ')||keys.has('ArrowUp'));const L=hypot(u,v);if(L>.05){p.elan=min(1,(p.elan||0)+d*1.6);const s=(60+330*p.elan*min(1,L))*d*innerHeight/820;pousse(p,u/L*s*min(1,L),v/L*s*min(1,L),200)}else p.elan=0}}
  {const dy=angleDiff(yaw,p.yaw),dq=pitch-p.pitch;if(abs(dy)+abs(dq)>1e-5&&p.arrive>=1){p.bh+=dy*.42;p.bp-=dq*.42}p.yaw=yaw=p.yaw0;p.pitch=pitch=.16;p.bh=clamp(p.bh,W0-.43,W0+.43);p.bp=clamp(p.bp,-.12,.46)} // le manche droit tourne la vue de la ville : ici, il vise
  // La tension.
  const N=TI.niveaux[p.niv],plein=p.e.x>.97;glisse(p.leve,p.main||p.etat==='vol'||p.suit>0?1:0,p.main?11:5.5,d);p.suit=max(0,p.suit-d);if(p.etat!=='intro'&&p.etat!=='bilan')p.prend=min(1,p.prend+d*(p.suit>0?0:1.9));if(p.prend>=.62&&!p.fleche&&p.etat!=='vol'){p.fleche=A.neuve(TI.plume());foley(900,600,.05,.08)}
  if(p.main&&p.prend>=.95){p.e.x=min(1,p.e.x+d/.72*(1.15-.35*p.e.x));p.tenu=plein?p.tenu+d:0;if(!plein&&(p.gri=(p.gri||0)-d)<0){p.gri=.085;foley(150+170*p.e.x,110+120*p.e.x,.055,.028+.02*p.e.x)}if(!plein&&p.e.x>=.97)tone(660,680,.05,'triangle',.05)}else if(!p.main)p.e.x=max(0,p.e.x-d*3.2)
  // La mire glisse vers le doigt, sans saut ; elle s'alourdit sur une cible.
  p.phase+=d;glisse(p.vh,p.bh,p.main?26:9,d);glisse(p.vp,p.bp,p.main?26:9,d);p.h=p.vh.x;p.p=p.vp.x;bornes(p);const s=p.e.x>.2?tremble(p):[0,0];p.hv=p.h+s[0]*p.e.x;p.pv=p.p+s[1]*p.e.x;p.trace.push([p.hv,p.pv,t]);if(p.trace.length>30)p.trace.shift();glisse(p.hc,p.h,p.main?17:7,d);glisse(p.pc,p.p,p.main?17:7,d)
  if(p.E){if(p.etat==='pret'){const r=regard(p.hv,p.pv);p.X=sous(p,p.E,r);let f=1;const L=p.sorte==='paillon'?[p.i]:p.sorte==='libre'?[0,1,2,3]:[];for(const i of L){const q=B.milieu('paillon',i),D=hypot(q[0]-p.E[0],q[1]-p.E[1],q[2]-p.E[2]),c=((q[0]-p.E[0])*r[0]+(q[1]-p.E[1])*r[1]+(q[2]-p.E[2])*r[2])/D,m=Math.acos(clamp(c,-1,1))*D/B.paillons[i].r;f=min(f,mix(.52,1,ease((m-.5)/1.1)))}p.frein=N.aide===1?mix(1,f,.4):f}else p.frein=1
   p.dir=p.X&&p.O?regler(p):regard(p.hv,p.pv)}
  a.h+=angleDiff(gateAngle+p.hv-p.psi,a.h)*min(1,d*(p.main?13:8));tenir(p,d);{const D9=p.D,c=p.arc.point(Vc,0,p.arc.coche.z);p.tete=[c.x+D9[0]*A.LONG,c.y+D9[1]*A.LONG,c.z+D9[2]*A.LONG]}
  // Où en est-on ?
  if(p.etat==='intro'){if(p.T>p.dure||p.saute){p.saute=false;p.suivie=false;suite(p);const q=plan(p);q.E[0]+=.9;q.E[1]+=.25;coupe(p,q)}}
  else if(p.etat==='pret'){
   if(p.mode==='essai'&&t>(p.hop??t+4)){p.hop=t+6.5;B.lancer([[0,A.plumes[TI.plume()].a]],N.haut);foley(600,240,.12,.2)}else if(p.mode==='essai')p.hop??=t+4
   if(p.sorte==='pomme'&&!p.lance&&p.tenu>.25){p.lance=t;B.lancer([[0,A.plumes[TI.plume()].a],...RIV.map((r,i)=>[i+1,A.plumes[r.plume].a])],N.haut);foley(600,240,.12,.2);tone(392,880,.16,'triangle',.06);RIV.forEach((r,i)=>r.dans=[.0,.12,.3][i])}
   if(p.sorte==='pomme'&&p.lance&&!B.pommes.some(q=>q.qui===0&&q.vif)&&t-p.lance>.4&&p.main){p.lance=0;p.tenu=0;for(const r of RIV)if(r.etat==='attend')r.dans=99;F.dit('Raté ? On relance, garde l’arc bandé','',1.8)} // la pomme est retombée : le maître en relance une
   if(!p.lecon&&p.mode!=='essai'&&p.manche===0){const n=!p.main?0:p.e.x<.97?1:2;if(n!==p.dit9){p.dit9=n;F.consigne([{doigt:'Pose le doigt et garde-le',souris:'Appuie et garde appuyé',touches:'Tiens la touche Entrée',manette:'Tiens {A}'},{doigt:'Glisse pour viser',touches:'Vise avec les flèches',manette:'Vise avec un manche'},{doigt:'Lâche !'}][n],9)}}}
  else if(p.etat==='vol'){p.lecon=true;if(p.vol?.h.sorte==='loin'&&p.vol.t>1.5)p.vol.t=max(p.vol.t,p.vol.T-.02);if(!F.etat.faits.tir){F.etat.faits.tir=1;F.garder()}if(p.vol.fini)p.vol=null}
  else if(p.etat==='voir'){
   for(const r of RIV)if(!r.fait&&r.etat==='attend'&&p.mode!=='essai'&&r.dans<90)r.dans=min(r.dans,.12+.4*RIV.indexOf(r)*.5)
   const tous=p.mode==='essai'||p.sorte==='libre'&&!p.dernier||RIV.every(r=>r.fait||r.dans>90),D9=p.suivie?1.9:p.mode==='essai'?.75:1.05;if(p.T>D9&&(tous||p.T>(p.dernier?6:3.4))||p.saute&&p.T>.35){p.saute=false;const s=p.suivie;p.suivie=false;suite(p);if(s&&p.etat==='pret'){p.hc.x=p.bh;p.pc.x=p.bp;p.vh.x=p.bh;p.vp.x=p.bp;p.leve.x=0;coupe(p)}}}
  suis(p,d);TI.fov=p.o.f.x;enJoue(p,d)
 }
 TI.plume=()=>A.plumes[F.etat.choix.plume]?F.etat.choix.plume:'ecarlate';TI.arc=()=>{const k=F.etat.choix.arc,D=A.dessins[k];return D&&(!D.lot||F.etat.lots.includes(D.lot))?k:'if'}
 const touche=k=>{const p=pastime;if(k==='leave'){p.end();return}} // « act » se tient : voir held, dans pas
 TI.commence=(mode='concours',niv=0)=>{
  hush();closeSheet?.();goal=null;const rode=a.ride?.kind;if(a.ride)dismount(a,true);B.batir();A.poser();A.vide();TI.vols.length=0;B.pommes=[];for(const r of RIV){r.etat='repos';r.fleche=null}
  const de=toTown(a.x,a.z),v=camera.getWorldDirection(V()),e=toTown(camera.position.x,camera.position.z),c=toTown(camera.position.x+v.x*9,camera.position.z+v.z*9),b=F.ouvre('arc'),p={kind:'arc',mode,niv,label:'Bander',etat:'pret',sorte:'libre',T:0,manche:0,tir:-1,pts:[0,0,0,0],tirs:[0,0,0,0],serie:[],bilan:[],faits:new Set(),arrive:0,de:[de.x,de.z],trace:[],lecon:!!F.etat.faits.tir,essais:0,
   h:W0,p:.05,bh:W0,bp:.05,hv:W0,pv:.05,vh:res(W0),vp:res(.05),hc:res(W0),pc:res(.05),dir:[-1,0,0],e:res(0),leve:res(0),veut:0,main:null,tenu:0,phase:0,suit:0,prend:0,frein:1,psi:.3,fleche:null,arc:new A.Arc(TI.arc()),vue:new A.Vue(TI.arc(),TI.plume(),a),yaw,yaw0:yaw,pitch:.16,
   o:{E:[res(e.x),res(camera.position.y),res(e.z)],C:[res(c.x),res(camera.position.y+v.y*9),res(c.z)],f:res(49)},step:pas,key:touche,oeil,roue(){let m=9,k=0;for(let i=0;i<4;i++){const q=B.milieu('roue',i,0),d=hypot(q[1]-p.X[1],q[2]-p.X[2]);if(d<m){m=d;k=i}}return k},doigt:(q,x)=>doigt(p,q,x),passe(){if(['intro','voir'].includes(p.etat)&&p.T>.3){p.saute=true;return true}return false},
   end(){
    if(pastime!==p)return;if(p.etat==='vol'&&p.vol?.fin){const f=p.vol.fin;p.vol.fin=null;f(p.vol)}if(mode!=='essai'&&!p.resultat&&p.manche===2&&p.serie.length===12){solde(p);F.solder(resultat(p),p.resultat.place)}p.arc.finit();p.vue.finit();p.corps?.finit();a.shadow.visible=true;if(p.fleche)A.ote(p.fleche);p.sac?.removeFromParent();a.pose=null;B.etat.pantins=false;B.etat.roue=.3;B.vent.f=.4;pastime=null;F.ferme();hush();hudKey='';mire=brise=null;camera.near=NEAR;camera.updateProjectionMatrix();for(const l of a.legs||[]){l.px=null;l.swing=null}
    if(p.E&&roam.active){a.h=gateAngle+W0;yaw=a.h+.35;pitch=.16;zoom=7.06;kept=null;TI.sortie=TI.fov;focus.x=focus.y=focus.z=0}for(const r of RIV)if(r.etat==='attend')r.etat='repos';if(rode&&roam.active&&!roomNow)mountUp(a,rode,true)}}
  pastime=p;a.calm=1;a.armed=false;a.pose=TI.pose;F.presents();p.sac=group(a.body,.30,-.16,.10);{const M=new Mason();carquois9(M,A.plumes[TI.plume()].a,F.etat.lots.includes('carquois'));M.build(p.sac,{material:A.matiere()})}p.sac.rotation.set(-.22,.3,-.20)
  if(b){if(mode!=='essai'){p.hud=F.fanions([0,1,2,3].map(i=>({...plumeDe(i),nom:qui(i),moi:!i})));p.cadre=F.el('div','reste12');b.append(p.cadre)}faitVent(b,p);faitMire(b)}
  if(mode==='essai'){tireVent(p);Object.assign(B.etat,{roue:.6,pantins:true,vite:TI.niveaux[niv].vite});vise0(p,B.milieu('paillon',0),.02,-.02);p.etat='pret';F.dit('Tire où tu veux, aussi longtemps que tu veux','',3)}else intro(p)
  hudKey='';return p
 }
 // Celui que l'on gagne a trois anneaux d'or.
 const carquois9=(M,plume,or=true)=>{B.carquois(M,0,0,0,plume);if(or)for(const v of [-.10,.03,.13])M.lathe(0,v,0,[[.092,-.007],[.0985,-.003],[.0985,.003],[.092,.007]],0xf0c050,0,14)}
 // ---- Chez maître Cornebut ---------------------------------------------------------------------------------------------------------------------------------------------------------
 // Le carquois se porte au pas de tir, à la hanche, et se rend en partant avec l'arc : en ville, dans le dos, il traversait la cape et le heaume dès que l'on courait.
 const LOTS={carquois:{jeu:'arc',fait:'premier0',nom:'Le carquois des Lices',dit:'Cerclé d’or. Tu le portes au pas de tir.',comment:'Première place par petite brise',forme:M=>carquois9(M,0xe0342c),vue:{ry:.5,rz:.35}},
  arclune:{jeu:'arc',fait:'premier1',nom:'La Lune claire',dit:'Un arc bleu de nuit, un croissant à chaque bout.',comment:'Première place par bon vent',forme:M=>A.dessins.lune.forme(M,.25),vue:{ry:PI/2-.35}},
  laurier:{jeu:'arc',fait:'premier2',nom:'La couronne de laurier',dit:'Elle se pose sur le heaume.',comment:'Première place par grand vent',ou:'tete'},
  arcsoleil:{jeu:'arc',fait:'premier2',nom:'Le Grand soleil',dit:'Le plus bel arc de la ville.',comment:'Première place par grand vent',forme:M=>A.dessins.soleil.forme(M,.25),vue:{ry:PI/2-.35}},
  arcpaon:{jeu:'arc',fait:'fendue',nom:'La Roue du paon',dit:'Trois plumes à chaque bout.',comment:'Fendre une flèche',forme:M=>A.dessins.paon.forme(M,.25),vue:{ry:PI/2-.35}}}
 Object.assign(F.lots,LOTS);A.dessins.lune.lot='arclune';A.dessins.soleil.lot='arcsoleil';A.dessins.paon.lot='arcpaon'
 if(typeof panes==='object'){wares.arc12={label:'Le tir',items:{}};panes.arc12=(body,cta)=>F.fiche(body,cta,'arc',{bouton:'Entrer au concours',lance:n=>TI.commence('concours',n),essai:n=>TI.commence('essai',n),options:refaire=>{
  const L=F.el('div','arcs12'),P9=F.el('div','plumes12');for(const k of A.ordre){const D=A.dessins[k],eu=!D.lot||F.etat.lots.includes(D.lot),b=button('',()=>{if(!eu)return;F.etat.choix.arc=k;F.garder();foley(420,240,.16,.1);refaire()},'arc12'+(k===TI.arc()?' on':'')+(eu?'':' clos')),c=document.createElement('canvas');b.disabled=!eu;b.setAttribute('aria-pressed',String(k===TI.arc()));b.append(c,F.el('strong','',D.nom),F.el('small','',eu?D.dit:F.lots[D.lot].comment));L.append(b);F.portrait(c,M=>D.forme(M,.22),{ry:PI/2-.30,rz:.18,large:110,haut:128})}
  for(const [k,q] of Object.entries(A.plumes)){const b=button('',()=>{F.etat.choix.plume=k;F.garder();foley(900,600,.06,.1);refaire()},'plume12'+(k===TI.plume()?' on':''));b.style.setProperty('--a',F.couleur(q.a));b.style.setProperty('--b',F.couleur(q.b));b.setAttribute('aria-label','Plumes '+q.nom.toLowerCase());b.setAttribute('aria-pressed',String(k===TI.plume()));b.append(F.el('i'),F.el('span','',q.nom));P9.append(b)}
  return [F.el('h3','','Ton arc'),L,F.el('h3','','Tes plumes'),P9]}})}
 TI.accueille=()=>openSheet({id:'tiralarc',name:'Le concours d’arc',who:'Cornebut',tabs:['arc12'],say:'Tiens pour bander, glisse pour viser, et lâche quand ton cœur est d’accord.',facing:-W0})
 doors.push({id:'tiralarc',name:'Tirer à l’arc',x:-49.45,z:57.2,facing:W0,open:TI.accueille})
 listeners.push(name=>{
  if(!roam.active||!B.bati)return
  if(name==='draw'){for(const g of [B.roue.g,B.cloche.g])if(g){const v=hypot(here.x-B.pas.x,here.z-B.pas.z)<27;if(g.userData.sombre!==v){g.userData.sombre=v;g.traverse(o=>{if(o.isMesh)o.castShadow=v&&!R.software})}} // la roue et la cloche ne portent ombre que pour qui est au pas de tir
   const d=clamp(t-(TI.avant??t),0,.1);TI.avant=t;if(!d||roomNow||!B.maille.visible&&pastime?.kind!=='arc')return;TI.vie(d);TI.avance(d)}
  else if(name==='view'){const p=pastime?.kind==='arc'&&!sheet?pastime:null;if(p){camera.fov=TI.fov;camera.updateProjectionMatrix();montreMire(p);montreVent(p)}else if(TI.sortie){camera.near=NEAR;TI.sortie=mix(TI.sortie,49,.14);if(abs(TI.sortie-49)<.2)TI.sortie=0;else{camera.fov=TI.sortie;camera.updateProjectionMatrix()}}}
 })
 {const avant=enVue;enVue=function(k,x,z){const L=avant(k,x,z);return k==='lices'||k==='allee'&&x<-21?L+' tir':L}}
 // ---- Les gens du pas de tir ------------------------------------------------------------------------------------------------------------------------------------------------------------
 const c12=(k,o)=>caracteres[k]={salut:'main',faire:[['tire12',40]],...o};c12('josselin12',{tenue:'hanches'});c12('eglantine12',{tenue:'ballants',salut:'tete'});c12('griotte12',{tenue:'ventre',salut:'main'});caracteres.cornebut12={tenue:'croises',salut:'chapeau',faire:[['hele',2.4],['appuie',6],['hele',2.4]]}
 const plumet=(M,on,c,x=.17,y=1.60,z=-.02,l=.30)=>{on('tete');for(const s of [-1,1])for(let i=0;i<6;i++){const u=i/6,v=(i+1)/6,w=q=>.045*sin(PI*clamp(.1+q*.85))**.7,p=(q,f)=>[x+f*w(q)+.02*sin(q*3),y+l*q*.75,z+.10+l*q*.85];M.sheet([p(u,0),p(u,s),p(v,s),p(v,0)],i%2?c:mixColor(c,0xffffff,.22),0)}}
 Object.assign(mises,{
  josselin12:{taille:[.93,1.05],port:{urx:-.05,trx:.04,sourcil:.25},spec:{style:'boucles',hair:0xb5482a,skin:skins[1],hat:'beret',hatColor:0xb52a2a,beard:'bouc',top:0xd98a1c,coupe:'losange',c2:0xb5401f,c3:0xfff0c8,basque:'etages',b2:0xfff0c8,b3:0xb5401f,manche:'creves',m2:0xfff0c8,m3:0xb5401f,low:0x6a2f24,bouffant:.3,trim:0xfff0c8,col:'rabat',colC:0xfff6e2,belt:0x5a2a1c,boots:true,iris:0x4a7a3a,bouche:{biais:1,w:.056}}},
  eglantine12:{taille:[.95,1.08],port:{urx:.03},spec:{style:'natte',ruban:0x9fcf6a,hair:0x1f1a1c,skin:skins[4],top:0x3f6b45,coupe:'lacee',c2:0x6fa05a,c3:0xe8d9a8,basque:'devant',b2:0x2f5238,b3:0xcfe0a8,sleeves:0xe9dfc0,manche:'galon',m2:0x3f6b45,m3:0xcfe0a8,low:0x4a3a2a,trim:0xcfe0a8,col:'montant',cape:0x2f5238,belt:0x5a3a22,boots:true,iris:0x5a7a3a,bouche:{w:.042}}},
  griotte12:{taille:[1.04,.90],port:{urx:-.08,trx:-.04,sourcil:.3},spec:{style:'chignonHaut',hair:0xd9d4cc,skin:skins[0],vieux:true,top:0x7a4a9a,coupe:'fleurs',c2:0xf0c0d8,c3:0xf6c244,robe:0x8a5aa8,basque:'etages',b2:0x6a3f88,b3:0xf3d9f0,apron:0xfff4e0,a2:0xb06a8a,bavette:false,sleeves:0xf3e6f0,manche:'uni',m3:0xb06a8a,trim:0xf3d9f0,col:'rabat',colC:0xffffff,belly:.04,belt:0x5a3a6a,nez:[.042,.036,.046],fard:.7,iris:0x5a6a9a,bouche:{w:.052,dy:.016}}},
  cornebut12:{taille:[1.14,.99],port:{urx:.04},spec:{style:'couronne',hair:0x8a7a68,beard:'fleuve',skin:skins[2],hat:'beret',hatColor:0x2f6b46,top:0x8a3226,coupe:'pourpoint',c2:0xa84a34,c3:0xf0c96a,basque:'plis',b3:0xf0c96a,manche:'revers',m2:0xf0c96a,m3:0x5a2018,low:0x3f3226,trim:0xf0c96a,col:'montant',belly:.08,belt:0x3a2218,boots:true,vieux:true,iris:0x5a4a2a}}})
 Object.assign(parures,{
  josselin12(M,on){plumet(M,on,0xf5b52e);gantelet5(M,on,-1,0x6a3a22);on('buste');M.strand([[-.17,1.0,-.12],[.0,.84,-.225],[.19,.65,-.2]],()=>.020,0x5a2a1c,9,5,{flat:1.6})},
  eglantine12(M,on){gantelet5(M,on,-1,0x4a3420);on('tete');minois19.houx(M,{av:34,co:26,ar:18,k:.040,vert:[0x4f8f3a,0x7fbe50],baies:[0xf3a0c0,0xf6d0e0,0xe06a9a],pique:0,L:.095,taille:.021})},
  griotte12(M,on){on('tete');lunettes5(M,0xd9a441,.074);gantelet5(M,on,-1,0x7a5a8a);on('tete');for(const [x,y,z] of [[.16,1.63,.05],[.20,1.58,.09]]){M.ball(x,y,z,.032,.032,.032,0xc01f3a,0,8);M.strand([[x,y+.03,z],[x-.02,y+.08,z-.01]],()=>.005,0x4f7a30,0,4)}},
  cornebut12(M,on){plumet(M,on,0xe0342c,-.17,1.58,.0,.36);on('buste');M.lathe(.23,.66,-.24,[[.010,-.11],[.026,-.02],[.050,.10],[.058,.13],[.050,.128]],0xf2e2bd,0,10,{rz:1.0,rx:.2});M.lathe(.23,.66,-.24,[[.050,.085],[.058,.098],[.054,.112]],0xf0b445,0,10,{rz:1.0,rx:.2});M.strand([[-.17,1.0,-.12],[.02,.82,-.245],[.21,.68,-.25]],()=>.013,0x2f6b46,9,5)}})
 const GENS=[
  {id:'josselin12',name:'Josselin Vif-Argent',job:'Tire plus vite que son ombre',at:RIV[0].at,turn:W0-1.05,do:'tire12',spec:{},lines:['Tu veux un conseil ? Tire avant de réfléchir. Moi, ça me réussit presque.','Une fois, ma flèche est arrivée avant que je la lâche. Demande à n’importe qui.','La cloche ? Je la fais sonner pour réveiller les paresseux.','Églantine gagne souvent. C’est parce que je la laisse finir.']},
  {id:'eglantine12',name:'Dame Églantine',job:'Garde les bois du couchant',at:RIV[1].at,turn:W0-1.05,do:'tire12',spec:{},lines:['Regarde le fanion, puis la cible. Jamais l’inverse.','Quand le vent tourne, attends. Il finit toujours par se raviser.','Je compte trois battements de cœur, et je lâche au silence.','Les quarante pas ? C’est la distance d’un chevreuil poli.']},
  {id:'griotte12',name:'Mère Griotte',job:'Doyenne des archers',at:RIV[2].at,turn:W0-1.05,do:'tire12',spec:{},lines:['À mon âge, on ne vise plus la cible : on lui demande gentiment.','Les pommes, je les connais. J’en ai épluché dix mille.','Prends ton temps, mon petit cœur. La cible, elle, n’a rien d’autre à faire.','Celui qui rit de mes lunettes finit derrière moi au classement.']},
  {id:'cornebut12',name:'Maître Cornebut',job:'Tient la butte',at:[-48.95,58.95],turn:-1.15,do:'hele',spec:{},lines:['Trois manches, douze flèches, et la colline pour juge.','L’arc se choisit au plaisir de l’œil. Ils tirent tous aussi droit que toi.','On m’a rendu des flèches plantées dans des choses que je ne nommerai pas.','Fendre une flèche ? J’ai vu ça quatre fois. Trois fois, c’était Griotte.']}]
 TI.peuple=()=>{for(const g of GENS){const n=naitre({...g,keeps:false});if(typeof dits==='object')dits[g.id]={l:g.lines};const r=RIV.find(r=>r.id===g.id);if(r){r.n=n;n.rival12=r;r.plume=r.k;r.k=0;r.etat='repos';r.arc=new A.Arc(r.arc,.58)}}}
 quarter='peuple';works.push(()=>TI.peuple())
 quarter='tir';works.push(()=>{post(-49.55,59.05,.40);meuble(-47.5,54.42,1.8,.5,0,true);meuble(-50.12,54.60,1.08,.66,0)})
}
//@@
