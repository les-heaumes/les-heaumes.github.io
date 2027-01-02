// Les Heaumes : 15 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l'ordre.
//@@ placard.js
'use strict'
const placard27={on:true,jeu:null,pose:[1.46,-.40,1.25],vue:[[.32,2.14,-2.30,.46,1.50,-.20],[1.02,1.66,-2.62,.72,1.24,-.45]],debout:[[.10,2.06,-4.10,.04,1.16,-.20],[1.50,1.62,-3.35,1.46,.80,-.45]]}
{
 const D=placard27,K=fourneaux12,RC=recettes12,G9=desserte27,dom=typeof document==='object'&&!!document.body&&typeof document.body.append==='function'&&typeof document.createElement==='function'&&!!document.createElement('div').append
 if(dom&&typeof depart==='object')depart.quand(()=>{if(typeof manette==='object')manette.plans.unshift(()=>S?.k&&S.but&&S.u>.6?S.cadre:null)})
 const {exp}=Math,v1=V(),v2=V(),v3=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler(),MA=typeof mains27==='object'?mains27:null,chezSoi=()=>roomNow===rooms.logis&&!(typeof visite==='object'&&visite.active)
 const meuble=()=>nid.pose.find(o=>o.k==='desserte27'),liste=D.liste=()=>Object.keys(K.etat.p).filter(k=>RC[k]&&K.etat.p[k]>0).reverse()
 const ici=(o,x,z)=>{const c=cos(o.h),s=sin(o.h);return {x:home.x+o.x+x*c+z*s,z:home.z+o.z-x*s+z*c}}
 const bute=(p,e,F)=>F.some(q=>{let u=0,v=1;for(const [x,y,c,r] of [[p.x,e.x,q.x,q.w],[p.z,e.z,q.z,q.d]]){const d=y-x;if(abs(d)<1e-6){if(abs(x-c)>r)return false;continue}const i=(c-r-x)/d,j=(c+r-x)/d;u=max(u,min(i,j));v=min(v,max(i,j))}return u<v})
 const fixes=()=>solids.filter(q=>q.w&&q.w<3&&q.d<3&&abs(q.x-home.x)<home.w/2&&abs(q.z-home.z)<home.d/2&&!nidSolid.includes(q)).map(q=>({x:q.x,z:q.z,w:q.w+.16,d:q.d+.16})),perdu=(o,x,z,c,F,seul)=>{const e=ici(o,x,z);let n=bute(ici(o,c*D.pose[0],D.pose[1]),e,F)?2:0;if(!seul)for(let k=-6;k<=6;k++)if(bute(ici(o,k*.15,-.25),e,F))n+=.4;return n}
 const debout27=()=>clamp((1.15-(camera.aspect||1.6))/.6),vue27=i=>{const k=debout27();return D.vue[i].map((v,j)=>mix(v,D.debout[i][j],k))}
 const pas27=(o,c,v,F,seul)=>{let mieux=[0,0],note=1e9;for(const dz of seul?[0,.35,.7]:[0])for(const dx of [0,.35,-.35,.7,-.7,1.05,-1.05]){const n=perdu(o,(v[0]+dx)*c,v[2]+dz,c,F,seul)+.22*abs(dx)+.30*dz;if(n<note-1e-9){note=n;mieux=[dx,dz]}}return mieux}
 D.installer=()=>{if(meuble()||nid.stock.desserte27>0||!liste().length||!rooms.logis?.cotes||typeof placeMur9!=='function')return false
  const o={k:'desserte27',x:0,z:0,h:0,y:1.4},F=fixes();let mieux=null,note=9;for(const c of ['est','ouest']){if(!cotesDe9(home).includes(c))continue;const m=relever9(home,c),e=m.len/2;for(let u=-e;u<=e;u+=.05){poseMur9(o,home,c,u);o.y=hauteur9(o,home,c,m);if(!tientMur9(o,home,m))continue;const n=hypot(o.x-4.6,o.z-1.7)+abs(o.y-1.40)*3+min(...[1,-1].map(q=>perdu(o,D.vue[0][0]*q,D.vue[0][2],q,F)))*.5;if(n<note){note=n;mieux={...o}}}}
  if(!mieux){const r=nidR;nidR=home;mieux=placeMur9('desserte27',home);nidR=r}if(!mieux){nid.stock.desserte27=1;nidSave();return false}nid.pose.push(mieux);nidSave();return mieux}
 const formes=new Map(),forme=k=>{let m=formes.get(k);if(!m){const M=metier9(),g=new T.Group();RC[k].table(M);m=M.build(g,{cast:true});g.remove(m);m.geometry.computeBoundingSphere?.();formes.set(k,m)}return m}
 let garnie='',pose=[]
 const socle=()=>nidMeshes.find(g=>g.userData.nid?.k==='desserte27'&&g.parent)
 const vetir=D.vetir=()=>{const s=chezSoi()&&socle(),L=s?liste().slice(0,G9.places.length):[],cle=s?s.uuid+L.join():'';if(cle===garnie)return;garnie=cle;for(const p of pose)p.g.removeFromParent();pose=[];if(!s)return
  L.forEach((k,i)=>{const g=group(s,...G9.places[i]);g.add(forme(k));g.scale.setScalar(G9.echelle);g.rotation.y=.35*sin(i*2.1);g.userData.scenery=true;pose.push({k,g,i})})}
 {const f=nidBuild;nidBuild=function(...x){const r=f.apply(this,x),o=nidR===home&&den&&builtTown&&meuble();if(o){const n=solids.length,[w,e]=G9.creux,p=ici(o,0,-e/2),c=abs(sin(o.h))>.5;wall(p.x,p.z,c?e:w,c?w:e,false);nidSolid.push(...solids.slice(n))}garnie='';if(placard27.on)later(vetir,30);return r}}
 const porte={id:'desserte27',name:'Tes plats',get x(){const o=chezSoi()&&!D.jeu&&liste().length&&meuble();return o?ici(o,0,-1.02).x:-999},get z(){const o=meuble();return o?ici(o,0,-1.02).z:-999},facing:0,inside:true,reach:.86,open(){D.ouvrir()}};doors.push(porte);D.porte=porte
 const cadreDe=()=>D.jeu?.cadre,texte=(e,s)=>{e.textContent=s;e.hidden=!s}
 let S=null
 const caches=[],boite=new T.Box3(),trait=new T.Ray(),revenir=()=>{for(const g of caches.splice(0))g.visible=true}
 const degager=()=>{const s=S,o=s.o,W=(x,y,z)=>{const e=ici(o,x,z),q=toWorld(e.x,e.z);return V(q.x,y,q.z)},yeux=[0,1].map(i=>{const v=vue27(i);return W((v[0]+s.dec[i][0])*s.cote,v[1],v[2]+s.dec[i][1])}),buts=[]
  for(const x of [-.9,-.3,.3,.9])for(const y of [1.25,1.7,2.15])buts.push(W(x,y,-.25));for(const y of [.35,.8,1.5,1.9])buts.push(W(s.cote*D.pose[0],y,D.pose[1]))
  const gene=e=>boite.containsPoint(e)||buts.some(p=>{trait.origin.copy(e);const d=trait.direction.subVectors(p,e).length();trait.direction.divideScalar(d);const h=trait.intersectBox(boite,v1);return h&&h.distanceTo(e)<d-.12})
  for(const g of nidMeshes){const q=g.userData.nid;if(!q||q===o||!g.visible||['mur','plafond','tapis'].includes(nidGoods[q.k]?.kind))continue;boite.setFromObject(g);if(yeux.some(gene)){g.visible=false;caches.push(g)}}}
 D.ouvrir=(k=null)=>{const o=meuble();if(S||pastime||sheet||speech||!chezSoi()||!o||!liste().length)return false;hush();if(a.ride)dismount(a);clearInput();held=false
  const place=c=>ici(o,c*D.pose[0],D.pose[1]),libre=p=>abs(p.x-home.x)<home.w/2-.45&&abs(p.z-home.z)<home.d/2-.45&&!solids.some(q=>q.w?abs(p.x-q.x)<q.w+.30&&abs(p.z-q.z)<q.d+.30:hypot(p.x-q.x,p.z-q.z)<(q.r||0)+.30),cote=libre(place(1))?1:libre(place(-1))?-1:1
  S=D.jeu={t:0,k:null,u:0,but:0,o,cote,moi:place(cote),de:{x:a.x,z:a.z,h:a.h,yaw,pitch,ici:here},cam:null,vise:0,pousse:0,plat:null,mains:[0,1].map(()=>({P:V(),D:V(0,1,0),vers:V(0,0,-1),y:V(0,.45,.9),O:V(),Q:new T.Quaternion(),O1:V(),Q1:new T.Quaternion(),geste:'plat',plie:.8,paume:true,libre:false,la:false})),avant:held}
  pastime={kind:'desserte27',label:'',step:suivre,key(q){if(q==='leave')D.fermer();else if(q==='act')S.k?D.manger():D.choisir(liste()[S.vise]||liste()[0])},oeil,end(){D.fermer(true)}};hudKey='';{const F=fixes();S.dec=[pas27(o,S.cote,vue27(0),F),pas27(o,S.cote,vue27(1),F,true)]}degager();vetir();afficher();foley(700,1300,.05,.05);if(k)D.choisir(k);return true}
 D.choisir=k=>{if(!S||S.k||S.but)return false;const p=pose.find(p=>p.k===k);if(!p)return false;S.k=k;S.but=1;S.u=0;S.plat=p;p.g.updateWorldMatrix(true,false);S.o0=p.g.getWorldPosition(V());S.q0=p.g.getWorldQuaternion(new T.Quaternion());MA?.prendre(a);for(const q of S.mains)q.la=false;world.attach?.(p.g);foley(900,1700,.07,.06);tone(523,659,.10,'triangle',.05);afficher();return true}
 D.reposer=()=>{if(!S?.k||!S.but)return false;S.but=0;foley(700,400,.05,.05);afficher();return true}
 const finir=quoi=>{const k=S?.k;if(!k)return;S.garde=true;D.fermer();quoi(k)}
 D.manger=()=>finir(k=>K.manger(k));D.attabler=()=>finir(k=>K.poser(k))
 D.fermer=()=>{if(!S)return;const q=S;S=D.jeu=null;revenir();if(q.plat){q.plat.g.removeFromParent();garnie=''}MA?.lacher(a);a.mise9=null;a.mine9=null;if(pastime?.kind==='desserte27')pastime=null;hudKey='';document.body?.classList?.toggle?.('cuisine12c',false);q.cadre?.remove();vetir();yaw=q.de.yaw;pitch=q.de.pitch;for(const l of a.legs||[]){l.px=null;l.swing=null}a.cape?.reset?.()}
 const lisse=(x,but,k,d)=>x+(but-x)*(1-exp(-k*d))
 const suivre=d=>{if(!S)return;const s=S;s.t+=d;if(!chezSoi()||!liste().length){D.fermer();return}
  const w=toWorld(s.moi.x,s.moi.z),k9=1-exp(-9*d);a.x+=(w.x-a.x)*k9;a.z+=(w.z-a.z)*k9;a.prevX=a.x;a.prevZ=a.z;a.v=0;here=toTown(a.x,a.z);a.floor=ground(here.x,here.z);a.h+=angleDiff(gateAngle+s.o.h+s.cote*(s.k?.10:D.pose[2]),a.h)*k9
  const m=a.mise9??={},u=ease(clamp(s.u)),tend=s.k?sin(PI*clamp(s.u)):0,c=-s.cote;for(const [n,b] of [['rx',-.02-.07*tend],['ry',c*.30*tend],['tx',s.k?-.05*u:.02],['ty',c*(s.k?.34*(1-u):.22)+.04*sin(s.t*.9)],['tz',.05*sin(s.t*1.1)],['py',.004*sin(s.t*2)]])m[n]=lisse(m[n]||0,b,8,d);a.mine9=s.k?s.u>.8?(s.t*.18%1<.35?'regal':'sourire'):'surpris':'sourire'
  if(s.k){s.u=s.but?min(1,s.u+d/.62):max(0,s.u-d/.55);if(!s.but&&s.u<=0){const p=s.plat;p.g.removeFromParent();garnie='';s.k=null;s.plat=null;MA?.lacher(a);foley(520,260,.05,.08);vetir();afficher()}else porter()}
  else{const j=manche8();if(j.strength>.5){if(!s.pousse){s.pousse=1;const r=j.dir-yaw,X=sin(r),Y=cos(r),o0=pose[s.vise]||pose[0];let n=9,b=o0;for(const p of pose){const x=G9.places[p.i][0]-G9.places[o0.i][0],y=(G9.places[p.i][1]-G9.places[o0.i][1])*.9,e=x*X+y*Y,q=e+2.2*abs(x*Y-y*X);if(e>.05&&q<n){n=q;b=p}}s.clavier=true;if(b&&b.i!==s.vise){s.vise=b.i;foley(1100,700,.03,.04)}afficher()}}else if(j.strength<.3)s.pousse=0;for(const p of pose){const on=p.i===s.vise&&(s.clavier||pad27());p.g.position.y=G9.places[p.i][1]+(on?.018+.006*sin(s.t*6):0)}}}
 const pad27=()=>typeof manette==='object'&&manette.actif
 const porter=()=>{const s=S,p=s.plat,u=ease(clamp(s.u));a.body.updateWorldMatrix(true,false);v1.set(.012*sin(s.t*1.1),.335+.012*sin(s.t*2.2),-.535).applyMatrix4(a.body.matrixWorld);p.g.position.lerpVectors(s.o0,v1,u);p.g.position.y+=.13*sin(PI*u);a.body.getWorldQuaternion(q1);p.g.quaternion.copy(s.q0).slerp(q1,u);p.g.scale.setScalar(G9.echelle*mix(1,1.22,u))}
 const tendre=(p,d)=>{const s=S;if(!s?.k||!p.mains27)return;const b=q2.copy(p.body.getWorldQuaternion(q1)).invert(),P=v3.copy(s.plat.g.position);p.body.worldToLocal(P);const m=forme(s.k),r=min(.20,(m.geometry.boundingSphere?.radius||.18)*.82)*s.plat.g.scale.x
  for(let i=0;i<2;i++){const f=p.hands[i].f,q=s.mains[i];if(p.hands[i].perdu)continue;q.P.set(P.x+f*r*.78,P.y+.010,P.z+.030);q.D.set(-f*.34,1,-.12);q.vers.set(-f*.46,.05,-1);MA.chercher(p.hands[i].shoulder.position,v2.set(f*.88,-.60,.10),f,q);if(!q.la){q.la=true;q.O1.copy(p.hands[i].hand.position);q.Q1.copy(p.hands[i].b.fist.quaternion)}const w=1-exp(-d*13);q.O1.lerp(q.O,w);q.Q1.slerp(q.Q,w);MA.poser(p,i,q.O1,q.Q1,q.pole?q.pole.toArray():[f*.88,-.60,.10],d);MA.plier(p.mains27[i].m,s.u<.35?'ouvre':'plat',1-exp(-d*14))}}
 if(typeof tenir==='function'){const t0=tenir;tenir=(p,d)=>{t0(p,d);if(p===a&&S&&MA)tendre(p,d||1/60)}}
 const D9=(s,k,i)=>s.dec?i===0?s.dec[k][0]:i===2?s.dec[k][1]:i===3?s.dec[k][0]*.22*(1-debout27()):0:0
 const oeil=()=>{if(!S||sheet)return false;const s=S,o=s.o,q9=s.k?ease(clamp(s.u)):0,V0=vue27(0),V1=vue27(1),but=V0.map((v,i)=>mix(v+D9(s,0,i),V1[i]+D9(s,1,i),q9)*(i%3?1:s.cote));s.cam=s.cam?s.cam.map((v,i)=>lisse(v,but[i],5,1/60)):but.map((v,i)=>i===2?v-.5:v);const [x,y,z,X,Y,Z]=s.cam,e=ici(o,x,z),q=ici(o,X,Z),E=toWorld(e.x,e.z),Q=toWorld(q.x,q.z);camera.position.set(E.x,y,E.z);camera.lookAt(Q.x,Y,Q.z);return true}
 const sous=(X,Y)=>{let k=null,d=1e9;for(const p of pose){p.g.updateWorldMatrix(true,false);v1.set(0,.05,0).applyMatrix4(p.g.matrixWorld).project(camera);const x=(v1.x+1)/2*innerWidth,y=(1-v1.y)/2*innerHeight,e=hypot(x-X,y-Y);if(e<d){d=e;k=p.k}}return d<max(54,innerHeight*.14)?k:null}
 D.sous=sous;if(dom)document.addEventListener('pointerdown',e=>{if(!S||e.target!==R.domElement||speech)return;e.stopImmediatePropagation();e.preventDefault();if(S.k){if(S.u>.9)D.reposer();return}const k=sous(e.clientX,e.clientY);if(k)D.choisir(k)},true)
 const afficher=()=>{if(!dom||!S)return;const s=S;document.body.classList.toggle('cuisine12c',true);if(!s.cadre){s.cadre=make('div','fini13c placard27');s.cadre.id='cuisine12';document.body.append(s.cadre)}const bas=make('div','bas13c');s.cadre.replaceChildren(bas)
  if(!s.k||!s.but){const n=liste().length,p=make('p','mot27',s.k?'':(s.clavier||pad27())&&pose[s.vise]?RC[pose[s.vise].k].nom:n>1?'Touche le plat qui te fait envie':'Touche ton plat');p.hidden=!p.textContent;bas.append(p);return}
  const k=s.k,n=K.etat.p[k],f=make('div','carte13c'),b=make('div','actes13c'),e=K.etat.m[k]||0;b.append(button('Le manger',D.manger,'gold'),button('Sur ma table',D.attabler),button('Le reposer',D.reposer));b.lastChild.dataset&&(b.lastChild.dataset.retour='1');f.append(make('small','',n>1?'Il t\u2019en reste '+n:'Le dernier'),make('strong','',RC[k].nom),make('p','',C27(RC[k].mot)),b);f.dataset.e=e;bas.append(f)}
 const C27=x=>typeof courrier12==='object'&&courrier12.fr?courrier12.fr(x):x
 listeners.push((name,e)=>{
  if(name==='town'&&e?.open&&!den)D.installer()
  else if(name==='room'&&e?.k==='logis'){if(D.installer()&&den)nidBuild();vetir()}
  else if(name==='draw'&&chezSoi()&&!S&&!K.jeu){const n=K.etat.p;if(!D.essai&&!meuble()&&!pastime&&!sheet&&den&&liste().length){D.essai=true;if(D.installer()){nidBuild();say('Une desserte, près du feu : tes plats t\u2019y attendent',3)}}if(D.vu!==(D.vu=Object.keys(n).join()+(socle()?.uuid||'')))vetir()}})
 {const avant=panes.besace;panes.besace=(body,cta)=>{const P=liste().map(k=>'plat_'+k);if(!P.length)return avant(body,cta);const L=[...P,...Object.keys(bag)],de=k=>k.startsWith('plat_')?RC[k.slice(5)]:null;if(!L.includes(trying))trying=L[0]
   body.className='grid';body.replaceChildren(...L.map(k=>{const o=de(k),b=make('button','ware'+(k===trying?' on':'')+(!o&&tasted.has(k)?' mine':''));b.type='button';b.setAttribute('aria-pressed',String(k===trying));b.append(o?K.photo(o.k):R.software||typeof HTMLCanvasElement!=='function'?make('i','swatch',foods[k].name[0]):still('mets',k),make('span','',o?o.nom:foods[k].name),make('small','','× '+(o?K.etat.p[o.k]:bag[k])));b.onclick=()=>{trying=k;foley(1300,700,.1,.08);const top=body.scrollTop;renderSheet();body.scrollTop=top};return b}))
   const o=de(trying);$('#sheetNote').textContent='« '+(o?o.mot:foods[trying].word)+' » '+(o?'Cuisiné par tes soins.':bagSize()+' sur '+bagRoom+' dans la besace.');cta.hidden=false;cta.disabled=false;cta.textContent=!o&&foods[trying].drink?'Boire':'Manger';cta.onclick=()=>{const k=trying;closeSheet();if(k.startsWith('plat_')){K.manger(k.slice(5));showBag();return}if(!eat(k))return;bag[k]--;if(!bag[k])delete bag[k];saveBag()}}
  const montre=showBag;showBag=function(){montre();if(bagButton&&liste().length)bagButton.hidden=false}}
}
//@@ recit-textes.js
'use strict'
const recit9=(()=>{
 const R9={},tenue=(armure,heaume,cimier,cape,ecu,lame,blason)=>({armure,heaume,cimier,cape,ecu,lame,blason})
 R9.chapitres=[
  {nom:'Les mains vides',ou:'Le parvis',fin:'Une arme rouillée, des gants, et un nom dans le registre.'},
  {nom:'L\u2019école de Dame Brune',ou:'Les Lices',fin:'Un plastron, des jambières, une cape. Et des bleus.'},
  {nom:'Le quai des coups bas',ou:'Le port',fin:'Un casque avec une bosse, un couvercle de baril, et un chien.'},
  {nom:'Une porte à soi',ou:'La rue des Bannières',fin:'Une clef. Elle grince, et c\u2019est la tienne.'},
  {nom:'Le tournoi',ou:'La grande arène',fin:'Une coupe, un secret, et une école à tenir.'}]
 const tout={gants:1,plastron:1,jambes:1,casque:1,ecu:1,cape:1,cimier:1}
 R9.rivaux={
  colin:{nom:'Colin Paille-au-Nez',titre:'Valet de ferme',mot:'Il voulait venir avec une fourche',tenue:tenue('acier','rond','eventail','aurore','rond','claire','forge'),pieces:{},arme:'hands',etat:0,mains:true,hesite:11,force:.24,manner:{speed:.86,calm:1.75,guard:.5,rush:.12,coeur:.4,wit:0},souffle:1,arene:'all',heure:'or',prix:10,conseil:'Ramasse une arme d\u2019abord. Ensuite, touche Frappe trois fois.'},
  perrette:{nom:'Perrette Manche-à-Balai',titre:'Balayeuse des gradins',mot:'Elle vient de finir le sable',tenue:tenue('bronze','rond','eventail','tournoi','rond','claire','forge'),pieces:{gants:1},arme:'spear',etat:0,force:.32,manner:{speed:.9,calm:1.5,guard:.7,rush:.15,far:2.7,coeur:.45,gout:{fauche:2.4}},souffle:1,arene:'all',heure:'midi',prix:15,conseil:'Sa lance est longue. Colle-toi à elle, et elle ne sait plus quoi en faire.'},
  ronce1:{nom:'Ronce',titre:'Vient d\u2019arriver, comme toi',mot:'Même route, mêmes poches vides',tenue:tenue('jade','barbute','eventail','foret','rond','claire','renard'),pieces:{gants:1},arme:'sword',etat:0,force:.4,manner:{speed:1.02,calm:1.35,guard:.75,rush:.35,coeur:.7,gout:{revers:1.6}},souffle:1,arene:'x',heure:'or',prix:15,conseil:'Elle s\u2019emballe. Bloque son premier coup, puis réponds.'},
  josse:{nom:'Josse Trois-Fois',titre:'Élève depuis neuf ans',mot:'Il dit tout trois fois, et le fait aussi',tenue:tenue('bronze','rond','blanc','levant','rond','claire','soleil'),pieces:{gants:1,ecu:1},arme:'sword',etat:1,force:.5,manner:{speed:.98,calm:1.25,guard:.9,rush:.3,coeur:.5},souffle:1,arene:'all',heure:'midi',prix:20,conseil:'Toujours trois coups. Compte, puis frappe.'},
  taloche:{nom:'Mère Taloche',titre:'Paix et ordre à la taverne',mot:'Trente ans de métier, dix doigts',tenue:tenue('rose','rond','eventail','pourpre','rond','claire','forge'),pieces:{gants:1,jambes:1},arme:'hands',etat:1,nue:true,force:.6,manner:{speed:1.06,calm:1.1,guard:1,rush:.3,grapple:.6,ruse:'etreinte',coeur:.95},souffle:2,arene:'all',heure:'soir',prix:20,conseil:'Ne la laisse pas t\u2019attraper. Garde ta distance, et touche Bloquer quand l\u2019anneau s\u2019allume.'},
  adhemar:{nom:'Sire Adhémar de Courte-Bourse',titre:'Noble, à crédit',mot:'Admire le plastron, il n\u2019est pas fini de payer',tenue:tenue('argent','bec','ailes','givre','ecu','mer','croix'),pieces:{gants:1,plastron:1,ecu:1,cape:1},arme:'sword',etat:2,force:.62,manner:{speed:1,calm:1.12,guard:1.2,rush:.3,coeur:.3,ruse:'riposte'},souffle:1,arene:'z',heure:'matin',prix:20,conseil:'Il se cache derrière son écu. Un coup de pied, et il s\u2019ouvre.'},
  ronce2:{nom:'Ronce',titre:'L\u2019autre élève de Dame Brune',mot:'On dirait deux théières',tenue:tenue('jade','barbute','eventail','foret','rond','claire','renard'),pieces:{gants:1,plastron:1,jambes:1},arme:'sword',etat:1,force:.64,manner:{speed:1.08,calm:1.12,guard:.9,rush:.55,coeur:.75,gout:{revers:1.8,plongeant:1.3}},souffle:2,arene:'x',heure:'or',prix:25,conseil:'Elle revient toujours du même côté. Bloque, puis fauche.'},
  loic:{nom:'Loïc Tape-Dur',titre:'Docker du quai',mot:'Il pose les caisses, pas les questions',tenue:tenue('ebene','viking','cornes','foret','viking','claire','forge'),pieces:{gants:1,plastron:1},arme:'hammer',etat:1,force:.78,manner:{speed:.9,calm:1.12,guard:.8,rush:.4,coeur:.85,ruse:'tonnerre',gout:{appuye:1.5}},souffle:2,arene:'marche',heure:'midi',prix:25,conseil:'Son marteau est lent. Écarte-toi, puis frappe pendant qu\u2019il le relève.'},
  riffaud:{nom:'Riffaud',titre:'L\u2019aîné, de trois minutes',mot:'On est deux',tenue:tenue('bronze','rond','cornes','nuit','targe','braise','renard'),pieces:{gants:1,jambes:1},arme:'axe',etat:1,force:.42,manner:{speed:1,calm:1.35,guard:.7,rush:.4,coeur:.6},souffle:0,arene:'marche',heure:'soir',prix:35,camps:['riffaud','raffut'],conseil:'Garde-les tous les deux devant toi. Le premier qui tombe te rend un peu de souffle.'},
  raffut:{nom:'Raffut',titre:'Le cadet, il s\u2019en plaint',mot:'On est plusieurs, même',tenue:tenue('bronze','rond','cornes','nuit','targe','braise','renard'),pieces:{gants:1,jambes:1},arme:'sword',etat:1,force:.38,manner:{speed:1.05,calm:1.45,guard:.6,rush:.5,coeur:.5},souffle:0},
  murene:{nom:'La Murène',titre:'Marchandises sans questions',mot:'Elle n\u2019élève jamais la voix',tenue:tenue('email','loup','flamme','nuit','targe','mer','renard'),pieces:{gants:1,plastron:1,jambes:1,cape:1},arme:'spear',etat:2,force:.8,manner:{speed:1.1,calm:1.02,guard:1,rush:.4,far:2.76,coeur:.4,ruse:'estoc',gout:{appuye:1.4}},souffle:2,arene:'pont',heure:'vepres',prix:30,conseil:'Elle pique de loin. Passe sous la lance, ou pousse-la dans le vide.'},
  ronce3:{nom:'Ronce',titre:'Ta rivale, et elle y tient',mot:'Son casque n\u2019a pas de bosse, lui',tenue:tenue('jade','barbute','eventail','foret','rond','mer','renard'),pieces:{gants:1,plastron:1,jambes:1,casque:1,ecu:1},arme:'sword',etat:2,force:.84,manner:{speed:1.12,calm:1,guard:1,rush:.6,coeur:.8,ruse:'glisse',gout:{revers:1.8,fauche:1.3}},souffle:2,arene:'z',heure:'soir',prix:30,conseil:'Elle frappe, puis recule. Avance dès qu\u2019elle recule.'},
  cornebique:{nom:'Père Cornebique',titre:'Gardien de chèvres et de portes',mot:'Pousse-toi, il arrive',tenue:tenue('viking','viking','cornes','foret','viking','claire','forge'),pieces:{...tout,cape:0},arme:'axe',etat:1,force:.84,manner:{speed:1.1,calm:1,guard:.8,rush:1,coeur:1,ruse:'charges'},souffle:2,arene:'all',heure:'matin',prix:30,conseil:'Il fonce tout droit, comme ses chèvres. Bloque de face, ou écarte-toi.'},
  ysengrine:{nom:'Dame Ysengrine',titre:'Fait peur, sur commande',mot:'Elle fait aussi les anniversaires',tenue:tenue('noir','noir','flamme','nuit','noir','obsidienne','renard'),pieces:tout,arme:'axe',etat:2,force:.94,manner:{speed:1.14,calm:.98,guard:1,rush:.7,coeur:.6,ruse:'tournoie',gout:{appuye:1.5,fauche:1.4}},souffle:2,arene:'x',heure:'vepres',prix:35,conseil:'Elle tourne autour de toi. Reste face à elle, et laisse-la venir.'},
  saisie:{nom:'Maître Saisie',titre:'Huissier, le matin',mot:'Il a un papier pour ça',tenue:tenue('ebene','droit','couronne','echiquier','ecu','claire','rempart'),pieces:{...tout,cimier:0},arme:'hammer',etat:2,force:.84,manner:{speed:1,calm:1.15,guard:1,rush:.4,coeur:.6},souffle:1,arene:'all',heure:'midi',prix:45,camps:['saisie','reprise'],allie:'ronce2v2',conseil:'Laisse Ronce occuper l\u2019un. L\u2019autre est pour toi.'},
  reprise:{nom:'Maître Reprise',titre:'Huissier, l\u2019après-midi',mot:'Il a une copie du papier',tenue:tenue('ebene','droit','couronne','echiquier','ecu','claire','rempart'),pieces:{...tout,cimier:0},arme:'sword',etat:2,force:.84,manner:{speed:1.05,calm:1.15,guard:1,rush:.5,coeur:.6},souffle:1},
  grippesou:{nom:'Enguerrand Grippe-Sou',titre:'Propriétaire de presque tout',mot:'Cette rue est à lui. Ce duel aussi',tenue:tenue('or','droit','dore','hermine','ecu','rosee','croix'),pieces:tout,arme:'sword',etat:2,force:.86,manner:{speed:1.06,calm:1,guard:1.2,rush:.35,coeur:.35,wit:.6,ruse:'patience'},souffle:2,arene:'z',heure:'or',prix:50,conseil:'Il attend ton coup dans le vide. Ne frappe que tout près.'},
  blanchefleur:{nom:'Blanchefleur de Haute-Tour',titre:'Première au tableau',mot:'Elle s\u2019excuse avant chaque coup',tenue:tenue('neige','bec','ailes','hermine','ecu','rosee','croix'),pieces:tout,arme:'sword',etat:2,force:.88,manner:{speed:1.1,calm:.98,guard:1.15,rush:.4,coeur:.45,wit:.7,ruse:'riposte',gout:{plongeant:1.4}},souffle:2,arene:'all',heure:'midi',prix:50,conseil:'Après chaque parade, elle répond. Attends sa réponse, puis frappe.'},
  boniface:{nom:'Frère Boniface',titre:'Moine, main lourde',mot:'Que la paix soit avec ton casque',tenue:tenue('croise','croise','blanc','hermine','croise','rosee','rempart'),pieces:tout,arme:'hammer',etat:2,force:1,manner:{speed:.98,calm:1.02,guard:1.1,rush:.4,coeur:.9,wit:.6,ruse:'enfonce',gout:{appuye:1.6}},souffle:2,arene:'z',heure:'or',prix:55,conseil:'Ne reste pas derrière ton écu, il l\u2019enfonce. Esquive son marteau.'},
  ronce4:{nom:'Ronce',titre:'Ta rivale, depuis le premier jour',mot:'Cette fois, elle est prête',tenue:tenue('jade','barbute','eventail','foret','rayon','mer','renard'),pieces:tout,arme:'sword',etat:2,force:.96,manner:{speed:1.16,calm:.94,guard:1.1,rush:.65,coeur:.85,wit:.7,ruse:'feinte',gout:{revers:1.8,plongeant:1.4},learns:true},souffle:2,arene:'x',heure:'or',prix:60,conseil:'Elle connaît tes habitudes. Change-les.'},
  galeran:{nom:'Messire Galéran',titre:'Quarante-deux combats, zéro défaite',mot:'Il a aussi gagné aux dés',tenue:tenue('or','lion','dragon','levant','rayon','braise','soleil'),pieces:tout,arme:'sword',etat:2,force:.91,manner:{speed:1.14,calm:1.04,guard:1.2,rush:.45,coeur:.7,wit:.85,ruse:'toutes'},souffle:2,arene:'all',heure:'or',prix:120,conseil:'Il change de manière au milieu du combat. Change aussi.'},
  veilleur:{nom:'Le Veilleur',titre:'Personne n\u2019a vu son visage',mot:'La nuit, l\u2019arène est à lui',tenue:tenue('ebene','crane','flamme','nuit','noir','obsidienne','rempart'),pieces:tout,arme:'sword',etat:2,force:.99,manner:{speed:1.16,calm:.93,guard:1.15,rush:.55,coeur:.65,wit:1,ruse:'toutes',learns:true},souffle:2,arene:'all',heure:'vepres',prix:0,conseil:'Bloquer, c\u2019est bien. Bloquer au dernier moment, c\u2019est mieux.'},
  nouveau:{nom:'Quelqu\u2019un',titre:'',mot:'',tenue:tenue('bronze','rond','eventail','tournoi','rond','claire','forge'),pieces:{},arme:'hands',etat:0,force:.24,manner:{},souffle:1},
  ronce2v2:{nom:'Ronce',titre:'De ton côté, pour une fois',mot:'Sans rancune',tenue:tenue('jade','barbute','eventail','foret','rond','mer','renard'),pieces:{...tout,cimier:0},arme:'sword',etat:2,force:.78,manner:{speed:1.1,calm:1.25,guard:1.15,rush:.45,coeur:.75},souffle:1}}
 R9.visages={
  'Colin Paille-au-Nez':{peau:.9,ton:-.3,tete:'ronde',joues:.5,nez:'bouton',oeil:'ecarquilles',iris:0x7ac0e8,sourcil:'courts',bouche:'simple',oreilles:'decollees',taches:'rousseur',cheveux:4,coupe:'bol',barbe:'non',cheveuxC:0xe0bd62,parure:'plume',parureC:0xe8cf7a},
  'Perrette Manche-à-Balai':{peau:1.8,tete:'poire',joues:.4,nez:'patate',nezT:-.2,oeil:'plisses',oeilT:.4,iris:0x8a5420,sourcil:'epais',bouche:'boudeuse',taches:'legeres',cheveux:2,coupe:'vagues',barbe:'non',cheveuxC:0x7a4a2a,parure:'bandeau',parureC:0xd85a90},
  'Ronce':{peau:1.3,ton:.2,tete:'coeur',joues:-.2,menton:.2,nez:'retrousse',oeil:'felins',oeilT:.35,iris:0x3f9a52,sourcil:'releves',bouche:'travers',taches:'rousseur',cils:'longs',cicatrices:[['arcade',1,.7]],cheveux:6,coupe:'criniere',barbe:'non',cheveuxC:0x9a3a1c,pointes:0xc8622a},
  'Josse Trois-Fois':{peau:2,tete:'longue',joues:-.4,nez:'long',oeil:'ronds',iris:0x8f8a2c,sourcil:'arques',bouche:'rieuse',oreilles:'decollees',cheveux:2,coupe:'cote',barbe:'moustache',cheveuxC:0x5a3522},
  'Mère Taloche':{peau:1.5,ton:-.6,tete:'large',joues:.9,machoire:.5,nez:'epate',oeil:'plisses',oeilT:.4,iris:0x2f86d4,sourcil:'broussailleux',bouche:'large',rides:'marquees',fard:'joues',fardC:0xd8443a,cheveux:7,coupe:'boucle',barbe:'non',cheveuxC:0xb9b4ae,parure:'bandeau',parureC:0xa82a2a},
  'Sire Adhémar de Courte-Bourse':{peau:.4,tete:'longue',menton:-.4,nez:'aquilin',nezT:.5,oeil:'endormis',oeilT:.4,iris:0x74869c,sourcil:'fins',bouche:'coeur',grain:'levre',cheveux:4,coupe:'anglaises',barbe:'mouche',cheveuxC:0xd9a648},
  'Loïc Tape-Dur':{peau:2.8,tete:'carree',machoire:.8,nez:'casse',oeil:'petits',oeilT:.5,iris:0x2f86d4,sourcil:'mono',bouche:'large',boucles:'anneau',oreilles:'chou',cheveux:0,coupe:'ras',barbe:'favoris',cheveuxC:0x2c1c14},
  'Quelqu\u2019un':{peau:.9,tete:'ronde',joues:.3,nez:'bouton',oeil:'ecarquilles',iris:0x8a5420,sourcil:'courts',bouche:'simple',oreilles:'decollees',cheveux:1,coupe:'ras',barbe:'non',cheveuxC:0x4a2f1c},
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
 R9.porte={z:36.9,eudes:[1.75,35.9],aubin:[-1.75,35.7]}
 const tableau=[['clarisse',-4.7,72.3,-.5]]
 const sentier=[29.6,22.9],camPorte=[.05,2.5,29.9,0,1.5,37],camGarde=[.05,2.2,30.2,0,1.25,36.4]
 R9.pas=[
 {id:'miroir',ch:1,t:'miroir',but:'Choisis ton visage et ton nom'},
 {id:'arrivee',ch:1,t:'film',but:'Arrive à Heaumebourg',place:[...sentier,-2.18],dit:[
  ['','Heaumebourg. On dit qu\u2019ici un nom se gagne en une journée, et se perd en un coup de marteau.',{cam:[33,2.6,17.6,22,1.75,31],marche:[25.4,27]}],
  ['','Toi, tu arrives dans la barque d\u2019un pêcheur, puis à pied. Sans arme, sans casque, et sans une pièce.',{cam:'toi'}],
  ['','Tes affaires sont au fond d\u2019une rivière, avec le cheval du voisin. Le cheval va bien.',{cam:'pieds'}]]},
 {id:'porte',ch:1,t:'va',but:'Suis le sentier jusqu\u2019à la porte de la ville',ou:[.4,34.1,2.6]},
 {id:'garde',ch:1,t:'film',but:'Parle au garde',rival:'colin',poste:[-2.2,31.4],dit:[
  ['garde2','Halte ! \u2026 Ah, tu es en braies.',{cam:camGarde,marche:[.05,33.5]}],
  ['garde2','On me dit : « Eudes, surveille la porte. » On ne me dit jamais quoi faire des gens en braies.',{cam:'lui',choix:[['J\u2019ai tout perdu dans la rivière','Même les chaussettes ? \u2026 Condoléances.'],['C\u2019est la mode, chez moi','Ah. Il doit faire bon, chez toi.']]}],
  ['garde2','Sans arme et sans nom, la ville reste fermée. Vois ça avec Aubin.',{cam:camGarde}],
  ['aubin','Avis à tous : nul n\u2019entre à Heaumebourg sans un combat gagné ! C\u2019est écrit là, sous la tache de miel.',{cam:'lui'}],
  ['aubin','Colin attend un adversaire depuis ce matin. Il n\u2019a pas d\u2019arme non plus, vous allez bien vous entendre.',{cam:[-4.1,1.5,34.4,-2.2,1.0,31.4]}],
  ['aubin','Sur le sable traînent toujours deux ou trois vieilleries. Ce que tu tiens à la fin est à toi.',{cam:'lui'}]]},
 {id:'colin',ch:1,t:'combat',rival:'colin',but:'Rejoins Colin devant l\u2019arène',ou:[-2.2,31.4,2.7],dit:[
  ['rival','C\u2019est toi, mon adversaire ? Oh non\u2026 enfin, oh oui.'],
  ['rival','Je voulais venir avec une fourche. Ma mère en a besoin pour les foins.']],
  perdu:'Pardon, ça va ? On recommence, je ne le dirai à personne.'},
 {id:'arme',ch:1,t:'arme',but:'Garde ta première arme'},
 {id:'ouverte',ch:1,t:'film',but:'Retourne à la porte',place:[.3,33.6,3.14],dit:[
  ['aubin','Avis à tous ! Un nouveau nom au registre : {nom} !',{geste:'joie'}],
  ['garde2','C\u2019est ouvert. Attention à la marche, tout le monde la rate.',{acte:'barriere',cam:camPorte}],
  ['','La ville est à toi. Enfin, la rue, c\u2019est un début.',{cam:[.6,2.6,34,.4,2.3,48,50]}]]},
 {id:'rencontre',ch:1,t:'film',but:'Entre dans la ville',ou:[1.5,41.6,2.8],rival:'ronce1',poste:[.9,44.6],tenue:{pieces:{},arme:'hands'},dit:[
  ['rival','Des braies. Ne dis rien : toi aussi, la rivière ?'],
  ['rival','Moi, c\u2019est Ronce. J\u2019ai fait la même route ce matin, avec les mêmes poches.'],
  ['rival','Le Grand Tournoi arrive, et il n\u2019y a qu\u2019un nom sur la coupe. Ce sera le mien, sans rancune ?',{choix:[['Sans rancune','Parfait, j\u2019ai faim. À plus tard, Braies-au-Vent.'],['On verra bien','Oh, toi, je vais t\u2019aimer. À plus tard, Braies-au-Vent.']]}],
  ['','Elle a faim, et toi aussi. La boulangerie sent très bon.',{acte:'part'}]]},
 {id:'brioche',ch:1,t:'service',quoi:'brioche',a:'perrine',but:'Trouve un coup de main à donner chez Perrine, la boulangère',dit:[
  ['perrine','Des bras libres ! \u2026 Et des jambes, à ce que je vois.'],
  ['perrine','Cette brioche doit être sur le quai avant que la capitaine s\u2019impatiente. Tu la portes, tiède ?']],
  apres:[['maelle','Montre tes mains\u2026 Aïe. Garin vend des gants, sur la place : dis-lui que je t\u2019envoie.']]},
 {id:'gants',ch:1,t:'achat',quoi:'gants',prix:30,a:'garin',but:'Achète des gants à Garin, le forgeron',dit:[
  ['garin','Hm.'],
  ['garin','Des mains nues, ça finit en doigts perdus.'],
  ['garin','Ces gants ont déjà servi. Leur ancien maître a encore tous ses doigts.']],
  apres:[['garin','Ferme le poing. \u2026 Hm.',{cam:'toi',geste:'joie'}],['','De la part de Garin, c\u2019est un discours.',{cam:'toi'}],['garin','Dehors, une dame avec un balai te cherche. Elle n\u2019a pas l\u2019air de rire.']]},
 {id:'perrette',ch:1,t:'combat',rival:'perrette',but:'Perrette te cherche sur la place, balai en main',ou:[8.6,68.7,2.5],dit:[
  ['rival','C\u2019est toi qui m\u2019as laissé toute cette paille sur le sable ?'],
  ['rival','Vingt minutes, j\u2019ai balayé ! On va régler ça à la lance.']],
  perdu:'Et maintenant, tu as des traces de sable partout. Debout, on recommence.',
  gagne:[['rival','Bon. Tu te bats mieux que tu ne ranges.'],['rival','La rousse de la fontaine demande après toi. Elle tient une épée, maintenant.']]},
 {id:'ronce1',ch:1,t:'combat',rival:'ronce1',but:'Ronce t\u2019attend près de la fontaine',ou:[2.4,61.9,2.5],dit:[
  ['rival','Des gants ! On devient chic.'],
  ['rival','Un grand type n\u2019avait plus besoin de son épée, enfin, plus maintenant. On essaie ?']],
  perdu:'Relève-toi. Je ne vais pas raconter que j\u2019ai battu quelqu\u2019un d\u2019assis.',
  gagne:[['rival','Pff, la lumière. J\u2019avais la lumière dans les yeux.'],['rival','Dame Brune prend un élève aux Lices, un seul. Alors moi, j\u2019y vais en courant.',{acte:'part'}]]},
 {id:'brune',ch:2,t:'parle',a:'brune',but:'Va voir Dame Brune, la maîtresse d\u2019armes, aux Lices',dit:[
  ['brune','Des bras en guimauve et des pieds de canard. J\u2019ai vu pire, une fois.'],
  ['brune','Ronce est arrivée avant toi, de trois pas. Je vous prends tous les deux, vous m\u2019userez moins vite.'],
  ['brune','Trois passes à la quintaine. Rapporte-moi trois points, et on parlera d\u2019armes.']]},
 {id:'quintaine',ch:2,t:'jeu',quoi:'quintaine',besoin:3,but:'Marque trois points à la quintaine',ou:[-36.9,78.6,1.6],apres:[
  ['brune','Tu es encore à cheval. C\u2019est déjà mieux que Josse.'],
  ['brune','Justement, le voilà. Il en est à sa neuvième année, sois aimable.']]},
 {id:'josse',ch:2,t:'combat',rival:'josse',but:'Affronte Josse, l\u2019élève le plus ancien',ou:[-31.2,66.4,2.5],dit:[
  ['rival','Bonjour, bonjour, bonjour !'],
  ['rival','Je frappe à droite, à droite, et\u2026 non, je ne dis rien, rien, rien.']],
  perdu:'Encore une fois, deux fois, trois fois ?',
  gagne:[['rival','Bravo, bravo, bra\u2026 aïe.'],['brune','Un noble traîne près du râtelier. Il cherche un combat, et un peu de monnaie.']]},
 {id:'adhemar',ch:2,t:'combat',rival:'adhemar',but:'Un noble te cherche, aux Lices',ou:[-30.6,68.9,2.5],don:'plastron',dit:[
  ['rival','Admire ce plastron. Je n\u2019ai pas fini de le payer.'],
  ['rival','Je le joue contre toi. D\u2019ailleurs, si on me demande, tu ne m\u2019as pas vu.'],
  ['brune','Il parie toujours, il perd toujours. Concentre-toi.']],
  perdu:'Tiens, j\u2019ai gagné ? Il doit y avoir une erreur, recommençons.',
  gagne:[['rival','Prends-le. De toute façon, il n\u2019était à moi qu\u2019à moitié.'],['brune','Bien. Montre-moi ton arme. \u2026 Non, cache-la, et va voir Garin.']]},
 {id:'affute',ch:2,t:'forge',etat:1,prix:40,a:'garin',but:'Fais dérouiller ton arme chez Garin',dit:[
  ['garin','Donne.'],
  ['garin','Hm, elle a dormi dans un étang. Pour quarante pièces, elle coupera autre chose que la conversation.']],
  apres:[['garin','Elle ne sera jamais belle. Elle sera honnête.',{cam:'toi',geste:'joie'}],['garin','Essaie-la à côté, sur Mère Taloche. Elle prête ses joues.']]},
 {id:'taloche',ch:2,t:'combat',rival:'taloche',but:'Mère Taloche t\u2019attend devant la taverne',ou:'taverne',dit:[
  ['rival','Ton arme, tu la gardes. Moi, j\u2019ai mes mains.'],
  ['rival','Trente ans que je mets les gens dehors. Tu verras, on s\u2019y fait.']],
  perdu:'Allez, debout, je te garde une soupe. Après, on recommence.',
  gagne:[['rival','Tu as la joue solide. Passe manger, un de ces soirs.'],['rival','Mais ces genoux tout nus, ça me fait froid. Garin a des jambières, juste à côté.']]},
 {id:'jambes',ch:2,t:'achat',quoi:'jambes',prix:45,a:'garin',but:'Achète des jambières chez Garin',dit:[
  ['garin','Un beau plastron, et des genoux à l\u2019air. Hm.'],
  ['garin','Des jambières. Pas de la même paire, mais de la même famille.']],
  apres:[['garin','Marche, tourne. \u2026 Hm, va.',{cam:'toi',geste:'joie'}],['garin','La rousse est passée. Elle t\u2019attend aux Lices, et elle brille.']]},
 {id:'ronce2',ch:2,t:'combat',rival:'ronce2',but:'Ronce veut sa revanche, aux Lices',ou:[-31.4,66.2,2.5],dit:[
  ['rival','Un plastron, toi aussi ! On dirait deux théières.'],
  ['rival','Dame Brune regarde. Alors si je gagne, tu gémis un peu, d\u2019accord ?']],
  perdu:'Tu n\u2019as pas gémi. Allez, encore une.',
  gagne:[['rival','D\u2019accord, d\u2019accord. Je compte très mal, de toute façon.']]},
 {id:'cape',ch:2,t:'don',quoi:'cape',a:'brune',but:'Retrouve Dame Brune',dit:[
  ['brune','Mes élèves portent une cape. Comme ça, je vous repère de loin quand vous tombez.']],
  apres:[['brune','La nuit, quelqu\u2019un s\u2019entraîne dans l\u2019arène. On l\u2019appelle le Veilleur, et personne ne l\u2019a jamais fait plier.'],
  ['brune','Moi, je dors, la nuit. Comme tout le monde.',{choix:[['Vous avez l\u2019air fatiguée','Au travail.'],['Bonne nuit, alors','\u2026 Au travail.']]}],
  ['brune','Et fais-toi des amis. À la taverne, Gros-Louis cherche un bras à tordre.']]},
 {id:'bras',ch:3,t:'jeu',quoi:'bras',besoin:1,but:'Bats Gros-Louis au bras de fer, à la taverne',ou:'taverne',apres:[
  ['groslouis','Bon. Tu as des bras, sous tes gants.'],
  ['groslouis','La capitaine Maëlle a perdu trois caisses, au port. Va la voir, dis que je t\u2019envoie.']]},
 {id:'maelle',ch:3,t:'parle',a:'maelle',but:'La capitaine Maëlle cherche quelqu\u2019un de solide, au port',dit:[
  ['maelle','Gros-Louis dit que tu tiens bon. Trois caisses ont quitté mon bateau, sans prévenir.'],
  ['maelle','Sur le quai, personne ne parle aux inconnus. Pêche un peu avec Goulven, et tu n\u2019en seras plus un.']]},
 {id:'peche',ch:3,t:'jeu',quoi:'peche',besoin:1,but:'Pêche une prise au bout du ponton',ou:[50.2,76,1.6],apres:[
  ['goulven','Ça a mordu.'],
  ['goulven','Tu pêches comme tu te tiens : de travers. Je t\u2019aime bien.'],
  ['goulven','Les caisses, demande à Loïc. Il les porte, et il n\u2019a pas l\u2019air fier.']]},
 {id:'loic',ch:3,t:'combat',rival:'loic',but:'Trouve Loïc, le docker, sur le quai',ou:[31.4,58.6,2.5],dit:[
  ['rival','Sur mon quai, on pose des caisses. On ne pose pas de questions.'],
  ['rival','Et là, je sens venir une question.']],
  perdu:'Pas de question, c\u2019est mieux. Si tu insistes, je suis là.',
  gagne:[['rival','Les caisses, c\u2019est Riffaud et Raffut. Moi, je les porte, c\u2019est tout.']]},
 {id:'riffaud',ch:3,t:'combat',rival:'riffaud',but:'Coince Riffaud et Raffut, au bout du quai',ou:[31.6,81.4,2.5],dit:[
  ['rival','On est deux.'],
  ['rival','Raffut dit qu\u2019on est plusieurs, même. Il compte mal, mais il tape bien.']],
  perdu:'Deux contre un, c\u2019est un métier. Reviens quand tu veux.',
  gagne:[['rival','C\u2019est la Murène qui paie ! Et elle paie mal, si tu veux savoir.']]},
 {id:'murene',ch:3,t:'combat',rival:'murene',but:'La Murène attend sur le ponton',ou:[41.5,76,2.4],don:'casque',dit:[
  ['rival','Tu as fait fuir mes porteurs, mes clients et mes mouettes.'],
  ['rival','Les mouettes, je peux pardonner. Viens.']],
  perdu:'Voilà. C\u2019est calme, de nouveau.',
  gagne:[['rival','Reprends tes caisses. La troisième sent le hareng, je te préviens.'],['maelle','Sous la paille, il y a un casque, garde-le. Il a une bosse, elle est d\u2019origine.']]},
 {id:'ronce3',ch:3,t:'combat',rival:'ronce3',but:'Ronce boude au bord du quai',ou:[33.2,71.2,2.5],dit:[
  ['rival','Tu règles les affaires des autres, maintenant ? C\u2019est noble, et c\u2019est agaçant.'],
  ['rival','Moi aussi, j\u2019ai un casque, et il n\u2019a pas de bosse. On remédie à ça ?']],
  perdu:'Et voilà une deuxième bosse, elle te va bien. Encore ?',
  gagne:[['rival','Bon, trois. Je commence à croire que ce n\u2019est pas la lumière.'],['rival','Garde de la place, au tournoi. Je veux que ce soit toi.',{acte:'part'}]]},
 {id:'ecu',ch:3,t:'don',quoi:'ecu',a:'maelle',but:'Maëlle a quelque chose pour toi',dit:[
  ['maelle','Un couvercle de baril, cerclé de fer. Mes marins appellent ça un écu, quand je n\u2019écoute pas.']]},
 {id:'chien',ch:3,t:'don',quoi:'chien',but:'Quelqu\u2019un te suit',dit:[
  ['','Un chien mouillé te suit depuis le ponton. Il a l\u2019air d\u2019avoir pris une décision.',{acte:'chien',cam:'toi'}],
  ['','Il s\u2019appelle Biscuit. C\u2019est écrit sur le biscuit qu\u2019il a volé.',{cam:'toi',geste:'joie'}]]},
 {id:'eudes4',ch:4,t:'parle',a:'garde2',but:'Eudes veut te parler, devant l\u2019hôtel de ville',dit:[
  ['garde2','Tu dors encore sur le banc de la place ? Le banc se plaint.'],
  ['garde2','La maison de la place est vide. Elle est à Grippe-Sou, comme tout ce qui grince par ici.']]},
 {id:'cornebique',ch:4,t:'combat',rival:'cornebique',but:'Va voir la maison à louer, sur la place',ou:'logis',dit:[
  ['rival','Pas de visite ! Maître Grippe-Sou a dit : pas de visite, et surtout pas de chien.'],
  ['rival','Mes chèvres gardent mieux que moi. Mais elles sont en pause.']],
  perdu:'Même mes chèvres tapent plus fort. Reviens quand tu les auras battues.',
  gagne:[['rival','Bon, visite. Mais essuie tes pieds, et ceux du chien.']]},
 {id:'ysengrine',ch:4,t:'combat',rival:'ysengrine',but:'Quelqu\u2019un te suit, sous l\u2019arche de la rue des Bannières',ou:[.5,54.2,2.5],dit:[
  ['rival','On m\u2019a payée pour te faire peur. Bouh.'],
  ['rival','Ça n\u2019a pas l\u2019air de marcher. Passons à la formule complète.']],
  perdu:'Satisfaction garantie. On recommence, c\u2019est le même prix.',
  gagne:[['rival','Je le rembourserai. À moitié.'],['rival','Il envoie les huissiers, demain. Ils sont deux, et ils n\u2019ont pas d\u2019humour.']]},
 {id:'huissiers',ch:4,t:'combat',rival:'saisie',but:'Les huissiers t\u2019attendent, devant le tableau de la place',ou:[-2.6,59.4,2.6],dit:[
  ['rival','Maître Saisie, et mon confrère, Maître Reprise. Nous avons un papier.'],
  ['rival','Il dit que tu nous dois une maison que tu n\u2019as pas.'],
  ['','Deux contre toi, ça ne se fait pas, dit Ronce en arrivant. Sauf si elle vient aussi.',{cam:'toi'}]],
  perdu:'Nous repasserons. Nous repassons toujours.',
  gagne:[['rival','Le papier dit aussi que nous pouvons nous tromper. En bas, en petit.']]},
 {id:'grippesou',ch:4,t:'combat',rival:'grippesou',but:'Affronte Grippe-Sou pour la maison',ou:'logis',don:'clef',dit:[
  ['rival','Cette maison est à moi, et cette place aussi. Ce duel, je l\u2019ai payé d\u2019avance.'],
  ['rival','Si tu gagnes, tu as la clef. Si je gagne, tu repeins mes volets.']],
  perdu:'Bleu ciel, les volets. Ou bien on recommence, si tu préfères.',
  gagne:[['rival','Prends la clef. Le toit fuit, l\u2019escalier grince et la voisine chante, bon courage.']]},
 {id:'maison',ch:4,t:'maison',but:'Ouvre la porte de ta maison',ou:'logis',dit:[
  ['','Une table, un lit, une araignée. C\u2019est chez toi.'],
  ['','L\u2019araignée était là avant. On trouvera un arrangement.'],
  ['','Sur la table, un mot de S\u0153ur Isaure : « C\u2019est prêt. Viens vite, il s\u2019impatiente. »']]},
 {id:'cimier',ch:4,t:'don',quoi:'cimier',a:'isaure',but:'S\u0153ur Isaure t\u2019attend, au Heaume d\u2019Argent',dit:[
  ['isaure','Un casque sans cimier, c\u2019est une soupe sans pain.'],
  ['isaure','Je l\u2019ai cousu cette nuit. Il est un peu fier, tu lui apprendras.'],
  ['isaure','Et passe voir Aubin. Il a une idée. Il en a toujours une.']]},
 {id:'entree',ch:4,t:'don',quoi:'entree',a:'aubin',but:'Aubin a une idée pour ton entrée en lice',dit:[
  ['aubin','Avis à tous ! Euh\u2026 avis à toi : on n\u2019entre pas au tournoi en regardant ses pieds.'],
  ['aubin','J\u2019ai prévenu les tambours. Essaie d\u2019arriver en même temps qu\u2019eux.'],
  ['aubin','Et file t\u2019inscrire ! Clarisse a posé son tableau près de l\u2019estrade.']]},
 {id:'clarisse',ch:5,poses:tableau,t:'parle',a:'clarisse',but:'Inscris-toi au Grand Tournoi, auprès de Clarisse',dit:[
  ['clarisse','Les inscriptions sont closes depuis hier. \u2026 Ah, c\u2019est toi, alors elles rouvrent.'],
  ['clarisse','Seize noms au tableau. À la fin il n\u2019en reste qu\u2019un, et moi j\u2019ai mal au poignet.'],
  ['clarisse','Ton arme a vu du pays, dis donc. Garin t\u2019attend avant le premier tour.']]},
 {id:'neuve',ch:5,poses:tableau,t:'forge',etat:2,prix:60,a:'garin',but:'Garin veut revoir ton arme avant le tournoi',dit:[
  ['garin','Ta vieille ferraille. Donne.'],
  ['garin','Soixante pièces. J\u2019y passe la nuit, et tu ne la reconnaîtras pas.']],
  apres:[['garin','Voilà, c\u2019est la même. J\u2019ai seulement enlevé ce qui n\u2019était pas elle.',{cam:'toi',geste:'joie'}],['','C\u2019est le plus long discours de Garin. Il s\u2019assoit.',{cam:'toi'}]]},
 {id:'blanchefleur',ch:5,poses:tableau,t:'combat',rival:'blanchefleur',but:'Premier tour : Blanchefleur',ou:[2.2,71.6,2.5],dit:[
  ['rival','Je te prie de bien vouloir tomber. Merci d\u2019avance.'],
  ['clarisse','Premier tour ! Les excuses se font après.']],
  perdu:'Oh, je suis navrée. Veux-tu réessayer ?',
  gagne:[['rival','C\u2019était très bien frappé. Pardon, bravo.']]},
 {id:'boniface',ch:5,poses:tableau,t:'combat',rival:'boniface',but:'Quart de finale : Frère Boniface',ou:[-2.4,71.8,2.5],dit:[
  ['rival','La paix soit avec toi.'],
  ['rival','Le marteau aussi, dans un petit instant.']],
  perdu:'Je prierai pour ton casque. Relève-toi, mon marteau a encore faim.',
  gagne:[['rival','Amen. Quelqu\u2019un a vu ma sandale ?']]},
 {id:'ronce4',ch:5,poses:tableau,t:'combat',rival:'ronce4',but:'Demi-finale : Ronce',ou:[2.4,61.9,2.5],dit:[
  ['rival','On avait dit : sans rancune.'],
  ['rival','Alors fais de ton mieux. Sinon, là, j\u2019en aurai.']],
  perdu:'Non, pas comme ça. Relève-toi, et recommence pour de vrai.',
  gagne:[['rival','J\u2019étais prête, cette fois. Toi, tu l\u2019étais encore plus.'],['rival','Gagne-la, cette coupe. Que je puisse dire que je n\u2019ai perdu que contre elle.']]},
 {id:'galeran',ch:5,poses:tableau,t:'combat',rival:'galeran',but:'La finale : Messire Galéran',ou:[.2,72.4,2.5],don:'coupe',dit:[
  ['rival','Quarante-deux combats, quarante-deux victoires. J\u2019ai aussi gagné aux dés.'],
  ['clarisse','La finale ! Que les tambours tiennent bon, moi je m\u2019assois.']],
  perdu:'Quarante-trois. Mais je t\u2019en prie, essaie encore.',
  gagne:[['rival','Quarante-deux victoires, et une défaite. Tiens, ça fait du bien.'],['aubin','AVIS À TOUS, la coupe est à {nom} ! À tous, à tous, à tous !',{geste:'joie'}],['','Cette nuit-là, la ville dort. Devant l\u2019arène, une lanterne est allumée.',{acte:'nuit',cam:[0,2.2,40,0,2.6,30,55]}]]},
 {id:'veilleur',ch:5,t:'combat',rival:'veilleur',but:'Une lanterne brille devant l\u2019arène',ou:[-1.1,31.7,2.6],don:'ecole',dit:[
  ['rival','\u2026'],
  ['rival','Quelqu\u2019un avec un nom, enfin. Entre.']],
  perdu:'Bloquer, c\u2019est bien. Bloquer au dernier moment, c\u2019est mieux.',
  gagne:[['','Le Veilleur pose un genou à terre. Puis il ôte son casque.',{cam:'rival',acte:'devoile'}],['rival','Je dors, la nuit. Comme tout le monde.',{qui:'Dame Brune, le Veilleur'}],['rival','Vingt ans que j\u2019attends quelqu\u2019un qui me fasse poser un genou. Tu en as mis, du temps.',{qui:'Dame Brune, le Veilleur'}],['rival','Demain, c\u2019est toi qui tiens l\u2019école. Moi, je vais enfin dormir pour de vrai.',{qui:'Dame Brune, le Veilleur'}]]},
 {id:'fin',ch:5,t:'fin',but:'Ton histoire est écrite. La ville est à toi',dit:[
  ['','Un matin, sur le sentier, quelqu\u2019un arrive à pied. En braies.',{cam:[33,2.6,17.6,22,1.75,31],acte:'nouveau'}],
  ['','Eudes ouvre un \u0153il. « Halte\u2026 oh non, encore. »',{cam:camPorte}],
  ['','Tu poses ton arme, et tu vas lui montrer où l\u2019on ramasse la première.',{cam:'toi',geste:'joie'}]]}]
 R9.armes={
  sword:{nom:['Épée rouillée','Épée dérouillée','Ton épée'],mot:'Ébréchée, un peu tordue, et bandée comme un vieux genou. Mais c\u2019est la tienne.'},
  axe:{nom:['Hache rouillée','Hache dérouillée','Ta hache'],mot:'Elle a surtout coupé du bois. Mal. Avec toi, elle va voir du pays.'},
  spear:{nom:['Lance rouillée','Lance dérouillée','Ta lance'],mot:'Un manche à balai qui a réussi sa vie. Et qui porte loin.'},
  hammer:{nom:['Marteau rouillé','Marteau dérouillé','Ton marteau'],mot:'Il enfonce les clous, les portes et les discussions. Lentement, mais bien.'}}
 R9.dons={
  gants:['Des gants ferrés','Tes mains ne craignent plus grand-chose.'],plastron:['Un beau plastron','À moitié payé. L\u2019autre moitié, c\u2019est le problème d\u2019un autre.'],jambes:['Des jambières','Deux genoux de moins à protéger.'],
  casque:['Un casque, avec sa bosse','La bosse est d\u2019origine.'],ecu:['Un écu','Autrefois, il fermait un baril de harengs.'],cape:['La cape des élèves','Pour qu\u2019on te voie tomber de loin. Ou pas.'],cimier:['Un cimier','Il est un peu fier.'],
  chien:['Biscuit, le chien','Il t\u2019a choisi une bonne fois.'],clef:['La clef de la maison','Elle grince. C\u2019est normal.'],entree:['Une entrée avec tambours','Essaie d\u2019arriver en même temps qu\u2019eux.'],coupe:['La coupe du Grand Tournoi','Ton nom y tient juste. Et une couronne pour ton casque.'],ecole:['L\u2019école d\u2019armes, et le casque du Veilleur','Première leçon demain, à l\u2019aube.']}
 R9.refus={ville:['Eudes, garde','La ville reste fermée tant qu\u2019Aubin n\u2019a pas ton nom. Et ton nom, il se gagne.'],logis:['La maison vide','La porte est fermée. Dans la poussière, une araignée a écrit : À LOUER.'],tournoi:['Clarisse, arbitre du Tournoi','Le tournoi, ce sera ton dernier chapitre. Reviens avec un casque et un toit.'],gala:['Aubin, héraut','Le Grand Tournoi se prépare. Tu y auras ta place, au bon moment.'],monture:['Basile, oiseleur','Un cheval, à toi ? Il lui faudrait une écurie. Commence par une maison.']}
 R9.manque=['Il te manque {n} pièces. Rends un service en ville, ou va pêcher.','Garin tend la main, la regarde, et la referme. Il manque {n} pièces.']
 return R9
})()
Object.assign(figures9,recit9.visages)
Object.assign(roles9,{'Colin Paille-au-Nez':'Valet de ferme|0|1|0','Perrette Manche-à-Balai':'Balayeuse des gradins|3|9|0','Ronce':'Arrivée ce matin|1|1|1','Josse Trois-Fois':'Élève depuis neuf ans|9|27|0','Mère Taloche':'Ordre et paix à la taverne|212|214|40','Sire Adhémar de Courte-Bourse':'Noble, à crédit|2|31|0',
 'Loïc Tape-Dur':'Docker du quai|18|26|2','Riffaud':'Jumeau, l\u2019aîné|14|22|2','Raffut':'Jumeau, le cadet|14|22|2','La Murène':'Ombre du port|33|37|9','Père Cornebique':'Gardien de chèvres|21|33|1','Dame Ysengrine':'Fait peur, sur commande|39|46|5','Maître Saisie':'Huissier, le matin|51|60|6','Maître Reprise':'Huissier, l\u2019après-midi|51|60|6','Enguerrand Grippe-Sou':'Propriétaire|44|48|11',
 'Blanchefleur de Haute-Tour':'Première au tableau|58|64|8','Frère Boniface':'Moine, main lourde|63|70|7','Messire Galéran':'L\u2019Invaincu|42|42|42','Le Veilleur':'Personne n\u2019a vu son visage|300|300|300'})
//@@ recit.js
'use strict'
const recit={duel:null,etat:null}
{
 const J=recit,N=nippes,L9=recit9,PAS=L9.pas,dom=typeof document.createElement==='function'&&!!document.body,rang=id=>PAS.findIndex(p=>p.id===id)
 Object.defineProperty(J,'on',{get:()=>partie.courante==='histoire'})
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
 const accorder=()=>{if(!J.on)return;const L=Object.keys(E.armes);if(E.arme){purse.owned.arme=[...new Set([...L,...purse.owned.arme.filter(k=>k!=='sword'||L.includes('sword'))])];if(!purse.owned.arme.includes(purse.worn.arme))purse.worn.arme=E.arme}}
 const prixEpee=70,habiller=()=>{
  if(!J.on){if(typeof debut13==='object'&&debut13.actif())return;for(const p of [...fighters,b])if(p.nippes||p.etatArme!=null){p.etatArme=undefined;p.armeVille='';N.mettre(p,null)}if(N.rateliers<2)N.ranger(2);wares.arme.items.sword.price=0;return}
  accorder();wares.arme.items.sword.price=prixEpee;a.armeVille=E.arme;a.etatArme=E.arme?E.armes[E.arme]:undefined;N.mettre(a,E.pieces)}
 let visee9=false;const aLaManette=()=>{if(visee9||typeof manette!=='object')return;visee9=true;manette.plans.unshift(()=>butin||null)}
 let attend13=false
 J.entrer=()=>{aLaManette()
  const neuve=!partie.commencee('histoire');if(neuve)partie.vierge.bourse={coins:0,name:[...purse.name]};
  if(!J.on)partie.entrer('histoire');J.duel=null;foeLook=null;if(!roam.active)roam.enter();mend(a);const p=P();placer(...(p.place||(E.ouvert?[0,33.6,PI]:[.3,32.6,PI])));poser();ciel9(cielA,true);
  if(!neuve&&!E.reflet){E.reflet=1;garder();attend13=true;reflet13.proposer(()=>reflet13.ouvrir({retouche:true,voile:true,fin(){placer(...(p.place||(E.ouvert?[0,33.6,PI]:[.3,32.6,PI])));habiller()}}),hush)}else lancer();return neuve}
 J.sortir=()=>{if(!J.on)return false;fermer();J.duel=null;foeLook=null;ranger9();partie.sortir();habiller();mood=keep.get('heure','auto');if(!moods[mood])mood='auto';marquer();return true}
 J.effacer=()=>{if(J.on)J.sortir();partie.effacer('histoire');E=J.etat=neuf()}
 const marquer=()=>{if(!dom)return;const c=document.body.classList;c.toggle('histoire9',J.on);c.toggle('sansville9',J.on&&!E.ouvert);if(!J.on)ecrire('')}
 listeners.push((name,e)=>{if(name==='partie'){habiller();marquer()}})
 const placer=(x,z,h)=>{const w=toWorld(x,z);dismount(a,true);Object.assign(a,{x:w.x,z:w.z,h:gateAngle+(h??PI)});here={x,z};a.floor=here.z>19.4?ground(x,z):level(w.x,w.z);for(const l of a.legs){l.px=null;l.swing=null}a.root.position.set(a.x,a.floor,a.z);a.cape.reset?.();yaw=a.h;setOutside(z>25);seen=''}
 const chez={garin:'forge',isaure:'heaumier',aubin:'registre',odile:'tailleur',basile:'menagerie'},postes=new Map(),tenus=new Set()
 {const v0=vieDuJour;vieDuJour=function(n,d){return tenus.has(n.id)?false:v0(n,d)}}
 const poster=(id,x,z,h)=>{const n=typeof personne==='function'&&personne(id);if(!n)return null
  if(!postes.has(id))postes.set(id,{x:n.x,z:n.z,h:n.h,turn:n.turn,haut:n.haut,fixe:n.fixe,fixe0:n.fixe0,siege:n.siege,assis:n.assis,poste7:n.poste7&&{...n.poste7}})
  n.poste7={x,z,h,haut:0,siege:0,assis:false};Object.assign(n,{x,z,h,turn:h,haut:0,fixe:true,fixe0:true,siege:0,assis:false,absent:false,voile:1,but:null,cible:null,cause:null,vx:0,vz:0});tenus.add(id);if(n.jour)auPoste7(n);return n}
 const rendre9=id=>{const o=postes.get(id),n=o&&personne(id);if(!n)return;postes.delete(id);tenus.delete(id);const p=o.poste7||{x:o.x,z:o.z,h:o.turn??o.h,haut:o.haut||0,siege:o.siege,assis:o.assis};Object.assign(n,o,{poste7:n.jour?p:undefined,fixe0:n.jour?o.fixe0??o.fixe:undefined,absent:false});if(n.jour)auPoste7(n)}
 const retenir=id=>{const n=typeof personne==='function'&&personne(id);if(!n)return null;tenus.add(id);if(!postes.has(id)&&n.jour&&!n.jour.dedans&&(n.jour.etat!=='poste'||n.absent)){if(n.guet&&typeof veille7==='function')veille7(n,false);auPoste7(n)}return n}
 const lieuDe=k=>{
  if(Array.isArray(k))return [k[0],k[1],k[2]||2.2];const s=chez[k]&&!postes.has(k)&&shops.find(s=>s.id===chez[k]);if(s)return [s.x,s.z,1.9]
  const D=doors.find(d=>d.id===k);if(D)return [D.x,D.z,k==='logis'?1.8:2.2];const n=typeof personne==='function'&&personne(k);return n?[n.x,n.z,2.4]:null}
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
 const nommer=()=>{if(!dom)return;const o=acteur,on=o&&!speech&&!sheet&&!pastime&&!roomNow&&dist(a,b)<16;if(!on){if(tag)tag.style.display='none';return}
  if(!tag){tag=make('div','tag recit9');$('#tags').append?.(tag)}if(tag.nom9!==o.r.nom){tag.nom9=o.r.nom;tag.replaceChildren(o.r.nom,make('small','',o.r.titre))}
  vue9.set(b.x,b.floor+(b.nippes?.casque?2.5:2.32),b.z).project(camera);const vu=vue9.z<1&&abs(vue9.x)<1.1&&abs(vue9.y)<1.1;tag.style.display=vu?'block':'none';if(vu)tag.style.transform=`translate(${((vue9.x+1)*innerWidth/2).toFixed(1)}px,${((1-vue9.y)*innerHeight/2).toFixed(1)}px) translate(-50%,-100%)`}
 const vue9=V()
 let barriere=null
 const batirBarriere=()=>{if(barriere||!builtTown)return;const z=L9.porte.z,x0=mid(z),g=group(town,x0,ground(x0,z),z),M=new Mason(),bois=0x7a4a2c,fer=0x3a3f4a
  for(const f of [-1,1]){M.box(f*2.18,.62,0,.17,1.24,.17,bois,11);M.box(f*2.18,1.27,0,.23,.07,.23,fer);M.ball(f*2.18,1.37,0,.075,.075,.075,brass,0,9);M.box(f*2.18,.06,0,.3,.12,.3,0x9a8a72,3)}
  const ax=L9.porte.aubin[0]-x0,az=L9.porte.aubin[1]-z-.62;M.at(ax,0,az,.15,()=>{M.box(0,.42,0,.1,.84,.1,bois,11);M.box(0,.03,0,.42,.06,.36,bois,11);M.at(0,.92,0,0,()=>{M.box(0,0,0,.62,.05,.44,bois,11);M.box(0,-.02,-.2,.62,.09,.03,bois,11);for(const f of [-1,1])M.at(f*.135,.05,0,0,()=>M.box(0,0,0,.26,.05,.34,0xf6ead0,9),{rz:f*.09});M.box(0,.045,0,.03,.04,.36,0x7a1f1c,9)},{rx:.42})})
  post(x0+ax,z+az,.34);M.build(g);const pivot=group(g,-2.18,1.06,-.13),B=new Mason();for(let i=0;i<11;i++)B.cyl(.12+i*.42,0,0,.052,.052,.42,i%2?0xf6ead0:0xb52a2a,0,10,{rz:PI/2});B.box(-.34,0,0,.5,.1,.1,bois,11);B.box(-.58,-.02,0,.26,.34,.3,0x8f8577,3);B.cyl(-.0,0,0,.09,.09,.2,fer,0,10,{rx:PI/2});B.box(2.3,-.24,.0,.62,.34,.035,0xead6a6,9);for(const q of [-.24,.24])B.box(2.3+q,-.05,0,.02,.1,.02,fer)
  B.build(pivot);barriere={g,pivot,ouvre:0,but:0,mur:null,pupitre:{x:x0+ax,z:z+az}};g.traverse(o=>{if(o.isMesh)o.userData.scenery=true})}
 const fermerRue=oui=>{batirBarriere();const o=barriere;if(!o)return;o.but=oui?0:1;if(oui&&!o.mur){wall(mid(L9.porte.z),L9.porte.z,4.9,.26,false);o.mur=solids.at(-1)}else if(!oui&&o.mur){const i=solids.indexOf(o.mur);if(i>=0)solids.splice(i,1);o.mur=null}}
 const bougerBarriere=d=>{const o=barriere;if(!o)return;const v=o.but>o.ouvre?.75:1.6;o.ouvre=clamp(o.ouvre+clamp(o.but-o.ouvre,-v*d,v*d));o.pivot.rotation.z=1.36*ease(o.ouvre);o.g.visible=J.on&&!roomNow}
 const heures9=['','matin','jour','soir','jour','jour'],heureDe=p=>p.id==='veilleur'?'nuit':p.id==='fin'?'matin':p.id==='murene'||p.id==='huissiers'?'soir':heures9[p.ch]
 let heureA=''
 const clairs=new Set(['arrivee','miroir','porte','garde','colin','arme','ouverte','rencontre','veilleur','fin']);let cielA=null
 const ciel9=(k,net)=>{if(typeof saisons12!=='object')return;if(k!==cielA){if(k||saisons12.force===cielA)saisons12.force=k;cielA=k}if(net)saisons12.poser?.()}
 const poser=()=>{
  habiller();marquer();if(!J.on||!roam.active)return;const p=P(),ferme=!E.ouvert,h=E.fini?'':heureDe(p);if(h&&h!==heureA){heureA=h;mood=h;if(typeof journees==='object'){journees.humeur=h;journees.derive=300}}
  ciel9(!E.fini&&clairs.has(p.id)?'soleil':null)
  fermerRue(ferme);if(barriere&&ferme)barriere.ouvre=0
  if(ferme){poster('garde2',...L9.porte.eudes,.25);poster('aubin',...L9.porte.aubin,-.2)}else{if(p.id==='fin'&&!E.fini)poster('garde2',...L9.porte.eudes,.25);else rendre9('garde2');rendre9('aubin')}
  {const L=p.poses||[];for(const id of [...postes.keys()])if(!['garde2','aubin'].includes(id)&&!L.some(q=>q[0]===id))rendre9(id);if(!ferme&&!E.fini)for(const q of L)poster(...q)}
  tenus.clear();for(const id of postes.keys())tenus.add(id);const s=p.t==='service'&&errands[p.quoi]?.steps||[];for(const id of [p.a,PAS[rang(p.id)+1]?.a,...s.map(q=>q.talk),...[p.dit,p.gagne,p.apres].flatMap(L=>(L||[]).map(l=>l[0]))])if(id&&id!=='rival'&&id!=='toi')retenir(id)
  coucher();if(p.rival&&!E.fini){const o=ouRival(p);if(o)lever9(p.rival,o,o[2],p.tenue)}}
 J.poser=poser
 const ouRival=p=>{if(p.poste)return p.poste;if(Array.isArray(p.ou))return [p.ou[0],p.ou[1]];const D=doors.find(d=>d.id===p.ou);if(!D)return null;const h=atan2(-D.x,-(D.z-67)),k=1.5;return [D.x+sin(h)*k+.6*cos(h),D.z+cos(h)*k-.6*sin(h)]}
 let ligne=null,ecrit=''
 const ecrire=s=>{if(s===ecrit)return;ecrit=s;J.objectif=s;if(!dom)return;if(!ligne){ligne=make('button','');ligne.id='objectif9';ligne.type='button';ligne.setAttribute('aria-live','polite');ligne.append(make('i',''),make('span',''));ligne.onclick=()=>{if(!roam.active){billets.lu=t;ligne.classList.toggle('plie26');return}if(J.on)J.toucher?J.toucher():guider(true)};document.body.append(ligne)}
  ligne.hidden=!s;if(J.peindre)J.peindre(ligne,s);else ligne.lastChild.textContent=s;ligne.classList.remove('neuf9');void ligne.offsetWidth;if(s)ligne.classList.add('neuf9')}
 const but=p=>E.fini?'':p.t==='service'&&duty.open[p.quoi]?stepOf(p.quoi).hint:p.but
 const cible=p=>{if(p.t==='combat'&&acteur?.id===p.rival&&!acteur.va)return [acteur.x,acteur.z,2.5];if(p.t==='service'&&duty.open[p.quoi]){const n=stepOf(p.quoi)?.talk&&personne(stepOf(p.quoi).talk),o=n?null:whereIs(p.quoi);return n?[n.x,n.z,2.4]:o&&[o.x,o.z,o.reach||1.6]}return p.ou||p.a?lieuDe(p.ou||p.a):null}
 const guider=dit=>{const p=P(),c=E.fini?null:cible(p);if(!c)return;if(roomNow){if(dit)say(p.t==='jeu'?'C\u2019est ici':'Sors d\u2019abord : la suite est dehors',2);return}goal={name:but(p),x:c[0],z:c[1],reach:max(1.2,c[2]-.2),recit:true,quoi:J.signe?.(p)};if(dit)say('Suis le fil d\u2019or',1.8)}
 J.pas=P;J.cible=()=>E.fini?null:cible(P());J.but=()=>but(P());J.guider=guider;J.rang=rang
 let film=null
 const nomme=s=>s.replace(/\{nom\}/g,knightName(purse.name)).replace(/\{n\}/g,String(film?.n??'')).replace(/ ([!?:;»])/g,'\u00a0$1').replace(/« /g,'«\u00a0')
 const haut9=()=>camera.aspect<.8,deFace=(q,D,y,vise,phi=.32)=>{const h=q.h+phi;return {p:[q.x-sin(h)*D,q.floor+y,q.z-cos(h)*D],c:[q.x,q.floor+vise,q.z],net:true}}
 const dedans9=(o,x,z)=>o.c!==undefined?horsDe(o,{x,z},.12):o.r?hypot(x-o.x,z-o.z)<o.r+.12:abs(x-o.x)<o.w+.12&&abs(z-o.z)<o.d+.12
 const vue3=(x,z,y,X,Z,sauf,large)=>{const p=toTown(x,z),q=toTown(X,Z),dx=q.x-p.x,dz=q.z-p.z,L=dx*dx+dz*dz||1;let n=1;for(let i=0;i<9;i++){const u=i/9,x9=mix(p.x,q.x,u),z9=mix(p.z,q.z,u);if(!clearView(x9,z9,y))return u*.5;if(i<8&&pres(x9,z9).some(o=>!o.tall&&dedans9(o,x9,z9)))n=.7}
  for(const o of [...folk,...(barriere?.g.visible?[barriere.pupitre]:[]),...(acteur&&sauf!==acteur?[acteur]:[])]){if(o===sauf||o.absent)continue;const u=((o.x-p.x)*dx+(o.z-p.z)*dz)/L;const cote=hypot(p.x+dx*u-o.x,p.z+dz*u-o.z);if(u>-.12&&u<.93&&cote<.66)return .3;if(large&&u>-.1&&u<.75&&cote<.6+.62*max(0,u)*sqrt(L))n=min(n,.55)}return n}
 let trait17=null;const libre17=p=>{if(R.software||!T.Raycaster)return true;const r=trait17??=new T.Raycaster(),A=V(...p),B=V(a.x,a.floor+1.42,a.z),H=[],L=A.distanceTo(B);r.set(A,B.sub(A).normalize());r.near=.05;r.far=max(.1,L-.75)
  const voir=m=>{if(!m.visible)return false;if(m.isMesh&&!m.isInstancedMesh&&!m.isSkinnedMesh&&m.geometry?.index&&!m.material.transparent&&m.material.visible!==false){m.raycast(r,H);if(H.length)return true}for(const c of m.children)if(voir(c))return true;return false}
  for(const o of town.children)if(voir(o))return false;return true};J.libre=libre17
 const portrait=(q,D,y,vise,phi,sauf)=>{let best=null,note=-9;for(const f of [phi,-phi]){const o=deFace(q,D,y,vise,f),d=hypot(o.p[0]-a.x,o.p[2]-a.z),n=vue3(o.p[0],o.p[2],o.p[1],q.x,q.z,sauf)*2+min(1.5,d)*.5;if(n>note+.01){note=n;best=o}}return best}
 const duo=()=>{const dx=b.x-a.x,dz=b.z-a.z,L=hypot(dx,dz)||1,ux=dx/L,uz=dz/L,D=3.5+L*.4,mx=a.x+dx*.6,mz=a.z+dz*.6;let best=null,note=-9
  const A0=a.nippes?.casque?.84:.66;for(const A of [A0,A0+.2,A0-.18,A0+.42])for(const f of [1,-1]){const X=-ux*cos(A)+uz*f*sin(A),Z=-uz*cos(A)-ux*f*sin(A),e=[mx+X*D,a.floor+1.5,mz+Z*D],n=min(vue3(e[0],e[2],e[1],mx,mz,acteur),vue3(e[0],e[2],e[1],b.x,b.z,acteur))-abs(A-A0)*.3;if(n>note+.01){note=n;best=e}}
  return {p:best,c:[mx,a.floor+.94,mz],net:true}}
 const plan9=(cam,n)=>{
  if(Array.isArray(cam)){const [x,y,z,X,Y,Z]=cam,p=toWorld(x,z),q=toWorld(X,Z);return {p:[p.x,ground(x,z)+y,p.z],c:[q.x,ground(X,Z)+Y,q.z]}}
  const k=haut9()?1.1:1,P9={toi:[3.95,1.3,.86,.32],dos:[3.95,1.55,.86,PI-.55],pieds:[3.7,.34,.98,-.5],...J.cadres}[cam]
  if(P9){
   const L=[];for(const d of [1,.8,.62]){let note=-9;for(const h of [0,.45,-.45,.9,-.9,1.35,-1.35,1.8,-1.8,2.3,-2.3,2.8,-2.8]){const o=deFace({x:a.x,z:a.z,floor:a.floor,h:a.h+h},P9[0]*k*d,P9[1],P9[2],P9[3]),n=vue3(o.p[0],o.p[2],max(o.p[1],a.floor+1.1),a.x,a.z,undefined,true)-abs(h)*.05-(1-d)*.6;note=max(note,n);L.push({n,o:{...o,fixe:true,cap:a.h+h}})}if(note>.72)break}
   L.sort((p,q)=>q.n-p.n);return (L.slice(0,7).find(q=>libre17(q.o.p))||L[0]).o}
  if(cam==='rival')return portrait(b,2.9*k,1.62,1.32,.62,acteur);if(cam==='duo')return haut9()?portrait(b,3.2,1.62,1.2,.62,acteur):duo()
  if(cam==='lui'&&n){const w=toWorld(n.x,n.z),t9=1.62*(n.size||1)*(n.hauteur||1);return portrait({x:w.x,z:w.z,floor:ground(n.x,n.z)+(n.haut||0),h:gateAngle+n.h},2.5*k,t9*.9,t9*.6,.42,n)}return null}
 const quiParle=k=>k==='rival'?acteur&&{g:{position:V(acteur.x,b.floor,acteur.z),scale:V(1,1,1)},x:acteur.x,z:acteur.z,size:1.06,hauteur:1,haut:0,fixe:false,spec:{},rival:true}:k&&k!=='toi'?personne(k):null
 const jouer=(L,fin,o={})=>{
  if(!L?.length){fin?.();return}clearInput();hush();goal=null;const rode=a.ride?.kind;if(rode)dismount(a,true);a.calm=1
  film={L:[...L],i:-1,fin,t:0,vue:null,...o};pastime={kind:'recit',label:'',step:pasFilm,key:k=>k==='leave'?sauter():appuyer(),oeil:oeilFilm,end(){finFilm(false)}};if(dom){const q=$('#leavePlay');q.textContent='Passer';document.body.classList.add('film9')}anneaux(false)
  if(carteOn>0){const q=L[0][2]?.cam;if(q)film.vue={...plan9(q,quiParle(L[0][0])),t:0,cam:q};if(L[0][2]?.marche)film.marche=L[0][2].marche}else suite()}
 const anneaux=v=>{for(const p of [a,b])for(const o of p.shadow.children)if(o.geometry?.type==='RingGeometry')o.visible=v&&(p===a||!acteur)}
 J.film=()=>film
 const finFilm=fait=>{const f=film;if(!f)return;film=null;pastime=null;hush();a.pose=null;hudKey='';anneaux(true);a.root.visible=a.shadow.visible=true;if(dom){$('#leavePlay').textContent='Quitter';document.body.classList.remove('film9');$('#talk').classList.remove('conteur9')}if(fait)f.fin?.()}
 const actes={
  barriere(){E.ouvert=1;garder();fermerRue(false);marquer();foley(320,140,.9,.2);tone(147,110,.7,'sawtooth',.03);later(()=>tone(523,784,.3,'triangle',.08),900)},
  part(){const o=acteur;if(!o)return;b.salute=.9;o.va=[...(here.z<50?[1.4,50.6]:o.x>20?[31.6,52]:[0,56]),4.6,()=>coucher()]},
  chien(){offrir('chien');if(film)film.chien=1},nouveau(){mood=heureA='matin';lever9('nouveau',[31.2,20.6],-2.2);if(acteur)acteur.va=[24.6,28,1.7,null]},nuit(){mood=heureA='nuit'},matin(){mood=heureA='matin'},
  devoile(){N.mettre(b,{...b.nippes,casque:0,cimier:0});burst(b,b.h,'block',1.7);foley(1300,420,.14,.2)}}
 const gestes9l={joie(){a.cheerful=2.4;a.salute=.7;cheer(.5)},salut(){a.salute=1.1}}
 const suite=()=>{const f=film;if(!f)return;f.i++;f.t=0;const l=f.L[f.i];if(!l){finFilm(true);return}
  const [qui,texte,o={}]=l,n=quiParle(qui);if(o.acte&&!o.fait){actes[o.acte]?.();}if(o.geste)gestes9l[o.geste]?.();f.marche=o.marche||null;f.vers=n?n.rival?acteur:n:f.vers
  const dernier=f.i===f.L.length-1
  const loin=n&&!n.rival&&hypot(here.x-n.x,here.z-n.z)>4.2,cam=o.cam||(n?.rival?dernier||f.i%2===0?'duo':'rival':loin?'lui':null);f.vue=cam?{...(plan9(cam,n)||{}),t:0,cam,n}:null;if(f.vue&&!f.vue.p)f.vue=null;f.cap=f.vue?.cap;if(n&&!n.rival&&n.g){n.g.position.x=n.x;n.g.position.z=n.z}
  const nom=o.qui||(qui==='rival'?acteur?.r.nom||b.nom||'':n?n.name+', '+n.job:qui==='toi'?knightName(purse.name):'')
  const boutons=o.choix?o.choix.map(([r,rep])=>[r,()=>{if(rep&&film===f)f.L.splice(f.i+1,0,[qui,rep,{cam:o.cam}]);suite()}]):dernier&&f.boutons?f.boutons.map(([r,fn])=>[r,()=>{finFilm(false);fn?.()}]):[['Suite',()=>suite()]]
  if(n&&!n.rival){n.hop=.4;n.wave=.5}if(n?.rival)b.salute=max(b.salute,.35);tone(qui?300+floorMod(nom.length*37,160):392,qui?290:523,.1,'triangle',.035)
  speak(nom,nomme(texte),boutons,f.vue?null:n);if(dom){$('#talk').classList.toggle('conteur9',!qui);if(f.vue)speech.shot=undefined}if(n&&typeof babil7==='function'&&!n.rival)babil7(n,texte);hudKey=''}
 const appuyer=()=>{const o=speech?.options?.[0];if(o){speech=null;o[1]?.()}else suite()}
 const sauter=()=>{const f=film;if(!f)return;for(let i=f.i+1;i<f.L.length;i++){const o=f.L[i][2];if(o?.acte)actes[o.acte]?.()}if(f.boutons){f.i=f.L.length-2;suite();return}finFilm(true)}
 {const m0=menerIci;menerIci=(q,d)=>{const f=film;if(!f?.chien)return m0(q,d)
  if(f.chien===1){const h=(f.cap??a.h)+.32;for(const c of [1,-1]){const x=a.x+cos(h)*1.04*c-sin(h)*.42,z=a.z-sin(h)*1.04*c-cos(h)*.42,p=toTown(x,z),bon=clearView(p.x,p.z,a.floor+1)&&!pres(p.x,p.z).some(o=>dedans9(o,p.x,p.z))&&![...folk,...(acteur?[acteur]:[])].some(n=>!n.absent&&hypot(n.x-p.x,n.z-p.z)<.6);if(bon||c===1)f.chien={x,z,h:h+.3*c};if(bon)break}}
  Object.assign(q,f.chien,{y:level(f.chien.x,f.chien.z),pace:0,still:clamp(q.still+d,2,9)});const w=q.bete?.veut;if(w){Object.assign(w,{vol:0,assis:1,couche:0,dodo:0,joie:0});q.bete.vise=regarde9(q,a)}
  q.gait.uGait.value.set(q.step,0,.12,0);q.g.position.set(q.x,q.y,q.z);q.g.rotation.set(0,q.h,0);return true}}
 const pasFilm=d=>{const f=film;if(!f)return;if(carteOn>0){carteOn-=d;if(carteOn<=0){carteOn=0;fermerCarte();suite()}}else f.t+=d;if(f.vue)f.vue.t+=d
  if(f.marche){const w=toWorld(...f.marche),dx=w.x-a.x,dz=w.z-a.z,L=hypot(dx,dz);if(L>.15){const s=min(L,2.3*d);a.x+=dx/L*s;a.z+=dz/L*s;a.h+=angleDiff(atan2(-dx,-dz),a.h)*min(1,d*7);here=toTown(a.x,a.z);a.floor=ground(here.x,here.z);yaw=a.h}else f.marche=null}
  else if(f.cap!==undefined)a.h+=angleDiff(f.cap,a.h)*min(1,d*6)
  else if(f.vers){const w=toWorld(f.vers.x,f.vers.z),dx=w.x-a.x,dz=w.z-a.z;if(hypot(dx,dz)<7)a.h+=angleDiff(atan2(-dx,-dz),a.h)*min(1,d*4)}}
 const oeilFilm=()=>{const v=film?.vue;if(!v||sheet){a.root.visible=a.shadow.visible=true;return false}const o=typeof v.cam==='string'&&!v.fixe?plan9(v.cam,v.n)||v:v,k=ease(min(1,v.t/7))*.07,m=V(...o.p).lerp(V(...o.c),k);const q=toTown(m.x,m.z),g=q.z>19.4?ground(q.x,q.z):level(m.x,m.z);if(m.y<g+.3)m.y=g+.3
  const c=V(...o.c),D=m.distanceTo(c);camera.position.copy(m);camera.lookAt(c.x,c.y-(o.net?0:D*(camera.aspect<.8?.13:innerHeight<=520?0:.10)),c.z);yaw=a.h
  a.root.visible=a.shadow.visible=!((v.cam==='rival'||v.cam==='lui'||v.cam==='duo'&&haut9())&&hypot(m.x-a.x,m.z-a.z)<2.5);return true}
 if(dom)document.addEventListener('pointerdown',e=>{if(!film||carteOn>0||film.t<.3||e.target?.closest?.('button,dialog,.sheet,#butin9,header'))return;const o=film.L[film.i]?.[2];if(o?.choix||film.i===film.L.length-1&&film.boutons)return;e.preventDefault();e.stopImmediatePropagation();suite()},{capture:true})
 const posseder=(k,id)=>{if(!purse.owned[k].includes(id))purse.owned[k].push(id);purse.worn[k]=id;savePurse()}
 const offrir=q=>{
  if(q in N.noms){E.pieces[q]=1;if(q==='ecu')posseder('ecu','viking')}else if(q==='chien')posseder('compagnon','chien');else if(q==='clef')E.clef=1;else if(q==='entree'){if(typeof entrees9==='object'&&entrees9.tambour){purse.entrees=[...new Set([...(purse.entrees||['base']),'tambour'])];purse.entree='tambour';savePurse()}}
  else if(q==='coupe'){posseder('cimier','couronne');laurels.titres=max(1,laurels.titres||0)}else if(q==='ecole')posseder('heaume','crane')
  garder();redress();habiller();if(typeof burst==='function'&&roam.active)burst(a,a.h+PI,'block',1.2);tone(523,784,.16,'triangle',.08);tone(784,1174,.3,'triangle',.06);a.cheerful=2.4;signal('recit',{don:q})}
 J.offrir=offrir
 const annoncer=(q,fin)=>{const [n,s]=L9.dons[q]||['',''];offrir(q);jouer(J.montrer?J.montrer(q,n,s):[['',s,{cam:q==='cape'?'dos':'toi',geste:'joie',qui:n}]],fin)}
 let cours=null
 const finir=()=>{const p=P(),i=rang(p.id);delete E.echecs[p.id];signal('recit',{fini:p.id})
  if(i+1<PAS.length){E.pas=PAS[i+1].id;garder();poser9();lancer()}else{E.fini=1;garder();poser9();lancer()}}
 const poser9=()=>{const o=acteur;if(o?.va){const f=o.va[3];o.va[3]=()=>{f?.();poser()};const q=P();habiller();marquer();if(q.a)retenir(q.a);return}poser()}
 const lancer=()=>{const p=P();cours={p,vu:false,attend:0,fait:false};ecrire(but(p));if(!roam.active)return;if(E.carte<p.ch&&!E.fini){E.carte=p.ch;garder();carte(p.ch)}
  if(E.fini){ecrire('');return}if(p.t==='film'&&!p.ou){if(p.place&&!near(p.place,9))placer(...p.place);jouer(p.dit,finir);return}if(p.t==='combat'&&E.gagnes[p.id]){const c=lieuDe(p.ou);if(c&&!near(c,4))placer(c[0],c[1]+2,0);conclure(p);return}if(p.t==='miroir'){E.reflet=1;garder();reflet13.ouvrir({fin:finir});return}if(p.t==='arme'){if(E.arme)finir();else armer9(finir);return}
  if(p.t==='fin'){jouer(p.dit,finir);return}if(p.t==='don'&&!p.ou&&!p.a){arriver(p);return}guider()}
 J.lancer=lancer
 const near=(o,r)=>hypot(here.x-o[0],here.z-o[1])<r
 const commencerService=p=>{if(duty.done.includes(p.quoi)){finir();return}duty.open[p.quoi]??={s:0,n:0};saveDuty();scatter();ecrire(but(p));guider()}
 const payer=(p,fin)=>{purse.coins-=p.prix;savePurse();coinSound();hudKey='';fin()}
 const manque=(p,n)=>{const e=p.a==='garin'?1:0,qui=personne(p.a),L=Object.keys(errands).filter(k=>!duty.done.includes(k)&&!duty.open[k]),k=L[0];speak(e?'Garin, forgeron':'',L9.manque[e].replace('{n}',n),[...(k?[['Trouver un service',()=>{const o=personne(errands[k].from);if(o)guideTo({name:o.name,reach:2.4,get x(){return o.x},get z(){return o.z}})}]]:[]),['Aller pêcher',()=>{const d=doors.find(d=>d.id==='peche');if(d)guideTo(d)}],['Plus tard',hush]],qui)}
 const arriver=p=>{
  cours.vu=true;if(p.t==='va'){finir();return}if(p.t==='film'){jouer(p.dit,finir);return}
  if(p.t==='parle'){jouer(p.dit,finir);return}if(p.t==='don'){jouer(p.dit,()=>p.quoi==='chien'?finir():annoncer(p.quoi,()=>p.apres?jouer(p.apres,finir):finir()));return}
  if(p.t==='service'){if(!duty.open[p.quoi])jouer(p.dit,()=>commencerService(p));return}
  if(p.t==='achat'||p.t==='forge'){const court=p.prix-purse.coins,deja=E.dits[p.id],L=deja?p.dit.slice(-1):p.dit;E.dits[p.id]=1;garder();jouer(L,null,{boutons:court>0?[['Il me manque '+court+(court>1?' pièces':' pièce'),()=>manque(p,court)]]:[[(p.t==='forge'?'Répare-la':'Je les prends')+' · '+p.prix,()=>payer(p,()=>{if(p.t==='forge'){E.armes[E.arme]=p.etat;garder();habiller();burst(a,a.h+PI,'block',1.4);clangue()}else offrir(p.quoi);jouer(J.remis?J.remis(p.t==='forge'?'arme':p.quoi,p.apres):p.apres,finir)})],['Plus tard',null]]});return}
  if(p.t==='combat'){const deja=E.dits[p.id],L=deja?p.dit.slice(-1):p.dit;E.dits[p.id]=1;garder();jouer(L,null,{boutons:[['En lice !',()=>combattre(p)],['Pas encore',null]]});return}
  if(p.t==='maison'){entrerChezToi(p);return}}
 const clangue=()=>{for(let i=0;i<3;i++)later(()=>{tone(1240,1180,.22,'triangle',.06);foley(3000,900,.08,.12)},i*260)}
 const entrerChezToi=p=>{if(roomNow)return;tone(440,392,.2,'triangle',.05);foley(500,180,.5,.2);const attendre=()=>{if(roomNow===rooms.logis&&!veiled)jouer(p.dit,finir);else later(attendre,120)};enterRoom('logis');if(roomNow===rooms.logis)jouer(p.dit,finir);else later(attendre,300)}
 const vivre=d=>{
  bougerBarriere(d);jouerActeur(d);if(attend13&&J.on){if(speech||reflet13.on||veiled)return;attend13=false;lancer();return}
  if(!J.on||!cours||E.fini)return;const p=cours.p;if(p!==P()){lancer();return}
  if(carteOn>0&&!film){carteOn-=d;if(carteOn<=0){carteOn=0;fermerCarte()}}if(film||pastime||speech||sheet||veiled||typeof passe!=='undefined'&&passe)return
  ecrire(but(p))
  if(p.t==='jeu'){if(p.quoi==='bras'&&strength>=1)cours.fait=true;if(cours.fait&&!cours.suite){cours.suite=1;const n=personne(p.apres?.[0]?.[0]);if(n&&n.jour&&n.x>-60)retenir(n.id);jouer(p.apres,finir);return}}
  if(roomNow)return;const c=cible(p);if(!c)return;if(!goal)guider();else if(goal.recit){goal.x=c[0];goal.z=c[1]}
  const L=hypot(here.x-c[0],here.z-c[1]);if(p.t==='service'&&duty.open[p.quoi]||p.t==='jeu')return
  if(L>c[2]+1.6){cours.vu=false;cours.attend=0}if(!cours.vu&&L<c[2])arriver(p)}
 {const s0=roam.step;roam.step=function(d){s0.call(roam,d);if(J.on||acteur||barriere)vivre(d)}}
 const attendu=()=>{const p=cours?.p;if(!J.on||!p||E.fini||film||roomNow||p.t==='jeu'||p.t==='service'&&duty.open[p.quoi]||p.t==='va')return null;const c=cible(p);return c&&hypot(here.x-c[0],here.z-c[1])<c[2]+.5?p:null}
 {const k0=roam.key;roam.key=function(k){if(!J.on||pastime||sheet||speech){k0.call(roam,k);return}if(k==='arena'){versLArene();return}
  if(['act','take','hit'].includes(k)){const p=attendu();if(p){arriver(p);return}}k0.call(roam,k)}}
 {const h0=townHud;townHud=function(){h0();const p=!sheet&&!speech&&!pastime&&attendu();if(!p)return;const s=p.t==='combat'?'Défier '+L9.rivaux[p.rival].nom.split(' ')[0]:p.t==='maison'?'Ouvrir la porte':p.a&&personne(p.a)?'Parler à '+personne(p.a).name:'';if(!s||nearShop&&chez[p.a]!==nearShop.id&&p.a)return;const o=$('#act');if(o.hidden||o.textContent!==s){o.hidden=false;setText('#act',s)}}}
 const versLArene=()=>{const p=P();if(p.t==='combat'&&!E.fini&&E.dits[p.id]){combattre(p);return}if(p.t==='combat'&&!E.fini){guider(true);say(p.but,2.6);return}if(!E.arme){say('Il te faut d\u2019abord un adversaire',2.2);guider();return}amical()}
 const amical=()=>{const L=passants.filter(r=>r.look),r=L[floor(Math.random()*L.length)],f=clamp((L9.rivaux[P().rival]||prochain()).force-.05,.24,1.05);J.duel={r:{nom:r.nom,mot:r.mot,tenue:r.look,pieces:{...E.pieces},arme:r.arme||'sword',etat:max(1,E.armes[E.arme]||0),force:f,manner:{...r.manner,learns:false},souffle:f<.5?1:2,prix:round9(8+14*f),conseil:'Varie tes coups, et garde un peu de souffle.'},amical:true,essais:0};preparer()}
 const prochain=()=>{for(let i=max(0,rang(E.pas));i<PAS.length;i++)if(PAS[i].rival)return L9.rivaux[PAS[i].rival];return L9.rivaux.veilleur}
 const combattre=p=>{J.duel={p,r:L9.rivaux[p.rival],essais:E.echecs[p.id]||0};preparer()}
 const preparer=()=>{goal=null;bot=true;tour=null;veil(()=>reset())}
 J.combattre=id=>{const p=PAS.find(q=>q.id===id);if(p)combattre(p)}
 const force9=D=>{const k=min(3,max(0,D.essais-1));return D.r.force-.06*k},maniere9=D=>{const k=min(3,max(0,D.essais-1)),m=D.r.manner;return {...m,guard:(m.guard??1)*(1-.15*k),calm:(m.calm??1)*(1+.12*k),souffle:D.r.souffle}}
 const ficheDe=id=>{const r=L9.rivaux[id];return {nom:r.nom,look:r.tenue,arme:r.arme,maniere:{...r.manner,learns:false},force:r.force-.06*min(3,max(0,(J.duel?.essais||0)-1)),souffles:r.souffle,ruse:r.manner?.ruse,pieces:r.pieces,etat:r.etat}}
 compositions.recit=()=>{const r=J.duel.r,c={rivaux:r.camps.map(ficheDe),quota:1,cran:J.duel.p.ch>3?2:1,delai:.7};return r.allie?{...c,allies:[ficheDe(r.allie)],souffle:2,secours:1}:{...c,souffle:2,regain:25}}
 prix9.recit=30;suite9.recit=' et l\u2019autre'
 {const s0=staging;staging=()=>J.duel?.r.arene||s0?.()||''}
 {const r0=reset;reset=(...x)=>{
  const D=J.duel;if(!J.on||wire||!bot||foeLook?.lesson){if(J.duel&&!J.on)J.duel=null;if(!J.on||foeLook?.lesson){depouiller();ranger9()}r0(...x);return}
  if(!D){r0(...x);return}coucher();a.nippes={...E.pieces};if(b)b.nippes=D.r.camps?null:{...D.r.pieces};modeCourant=D.r.camps?'recit':'duel'
  foeLook=D.r.camps?{melee:true,recit:true}:{name:D.r.nom,look:{...starter,...D.r.tenue},recit:true};if(D.r.camps)panoplies.garde=false;if(D.p?.id==='colin'&&!D.essais&&typeof entree==='object')entree.faite=false;r0(...x)}}
 const depouiller=()=>{const moi=typeof debut13==='object'&&debut13.actif();for(const p of fighters)if(!(moi&&p===a)&&(p.nippes||p.etatArme!=null)){p.nippes=null;p.etatArme=undefined;p.enBraies=false;N.teinter(p)}if(N.rateliers<2)N.ranger(2)}
 const places9=[],sable=[['sword',-1.62,-2.1,2.2],['axe',1.62,2.1,-.9],['hammer',-3.5,2.9,.7],['spear',3.4,-3.1,2.6]]
 const semer=D=>{const premier=D.p?.id==='colin'
  if(!places9.length)for(const o of plinths)places9.push([o,o.x,o.z,o.turn])
  for(const [o,x,z,h] of places9)if(o.x!==x||o.z!==z)settlePad(o,x,z,h)
  if(premier)plinths.forEach((o,i)=>{const s=sable[i];if(s){settlePad(o,s[1],s[2],s[3]);rackDisplay(o,s[0])}else rackDisplay(o,'hands')});else for(const o of plinths)if(o.type==='sun'&&(D.p?.ch||1)<5)rackDisplay(o,'hands')}
 const ranger9=()=>{for(const [o,x,z,h] of places9)if(o.x!==x||o.z!==z)settlePad(o,x,z,h)}
 const regler=()=>{
  const D=J.duel;if(!J.on||wire||!bot||foeLook?.lesson)return
  if(!D){a.etatArme=E.arme?E.armes[E.arme]:undefined;if(a.nippes!==E.pieces)N.mettre(a,E.pieces);N.armer(a,E.arme||'hands',a.etatArme??0);ranger9();return}
  const r=D.r,vieux=r.mains||(D.p?.ch||1)<3;N.ranger(vieux?0:(D.p?.ch||5)<5?1:2);semer(D)
  if(!r.camps){skill=force9(D);manner=maniere9(D);N.mettre(b,r.pieces);N.armer(b,r.arme,r.etat);b.souffles=b.reserve=r.souffle;if(typeof donnerVisage==='function')donnerVisage(b,visageDe(r.nom))}
  N.mettre(a,E.pieces);if(r.mains)N.armer(a,'hands');else N.armer(a,E.arme||'hands',E.armes[E.arme]??0);a.souffles=a.reserve=2
  if(typeof variete==='object'){variete.heure=r.heure||'or';variete.poser?.()}D.depuis=0;D.tenu=false;b.lastMeter=a.lastMeter=-1;flammesNeuves()}
 const flammesNeuves=()=>{if(typeof flammes==='function')flammes()}
 {const l0=entree.lever;entree.lever=(...x)=>{regler();l0(...x)}}
 {const q0=melee.equiper;melee.equiper=p=>{q0(p);const c=p.fiche9;if(c?.pieces){N.mettre(p,c.pieces);N.armer(p,c.arme||'sword',c.etat??2)}else if(p.nippes){p.etatArme=undefined;N.mettre(p,null)}}}
 {const q0=fight.quest;fight.quest=(p,q)=>{const D=J.duel;if(D&&p!==a&&(p===b||!D.r.camps)){if(D.r.nue)return p.quest9=null;if(D.r.hesite&&D.depuis<D.r.hesite+(a.weapon==='hands'?6:0))return p.quest9=null}return q0(p,q)}}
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
 {const t0=tally;tally=function(what,n=1,tag){t0(what,n,tag);const p=cours?.p;if(!J.on||p?.t!=='jeu')return;if(p.quoi==='quintaine'&&what==='quintain'){if(n>=p.besoin)cours.fait=true;else say('Dame Brune en veut '+p.besoin,2.4)}if(p.quoi==='peche'&&what==='fish')cours.fait=true}}
 const verdict=(D,e)=>{
  D.fini=true;D.gagne=!!e.win;D.arme=a.weapon;D.etat=a.etatArme;ecrire('')
  if(e.win){if(D.p){E.gagnes[D.p.id]=1;E.echecs[D.p.id]=0;D.sable=armesDuSable();if(D.p.id==='colin')E.pas='arme';garder();setText('#verdict',D.p.id==='colin'?'Ta première victoire !':'Victoire !')}el('#again',o=>o.textContent=D.amical?'Encore un':D.p.id==='colin'?'Ta première arme':'Continuer');el('#toTown',o=>{o.hidden=!D.amical;o.textContent='En ville'})}
  else{if(D.p){E.echecs[D.p.id]=(E.echecs[D.p.id]||0)+1;D.essais=E.echecs[D.p.id];garder();setText('#verdict',e.draw?'Égalité':'Presque !')}el('#again',o=>o.textContent='Retenter');el('#toTown',o=>{o.hidden=false;o.textContent='En ville'})}
  const g=$('#gain');if(g&&!e.win&&D.r.conseil)g.textContent=(g.textContent||'')+'\n'+D.r.conseil;el('#finish',o=>o.classList?.add?.('recit9'))}
 {const s0=fight.score;fight.score=()=>{const D=J.duel;if(D?.fini&&D.p)return D.gagne?D.p.t==='combat'&&D.r.camps?'Ils sont à terre, et tu tiens debout':s0?.()||D.r.nom+' est à terre':'« '+D.p.perdu+' »';return s0?.()}}
 listeners.push(name=>{if(name==='round')el('#finish',o=>o.classList?.remove?.('recit9')),el('#toTown',o=>{if(!J.duel)o.hidden=false})})
 el('#again',o=>{const was=o.onclick;o.onclick=(...x)=>{const D=J.on&&J.duel;if(!D){was?.(...x);return}if(!D.gagne||D.amical){if(D.amical)amical();else combattre(D.p);return}apresVictoire(D)}})
 el('#toTown',o=>{const was=o.onclick;o.onclick=(...x)=>{const D=J.on&&J.duel;if(!D){was?.(...x);if(J.on&&roam.active){placer(0,33.6,PI);poser();lancer()}return}rentrer(D.p)}})
 const rentrer=(p,suite)=>{veil(()=>{J.duel=null;foeLook=null;manner=null;$('#finish').hidden=true;roam.enter();const c=p&&lieuDe(p.ou||p.a);if(c&&c[1]>27){const o=ouRival(p)||c,dx=33.6-c[1],n=[o[0]+(o[0]>8?-1.9:o[0]<-20?1.9:0),o[1]+(abs(o[0])>8?.5:o[1]<34?2.1:-2)];placer(n[0],n[1],atan2(n[0]-o[0],n[1]-o[1]))}else placer(0,33.6,PI);poser();if(suite)suite();else{lancer();if(cours)cours.vu=true}})}
 const apresVictoire=D=>{const p=D.p;if(a.weapon!=='hands'&&weaponStats[a.weapon])D.arme=a.weapon
  if(p.id==='colin'){armer9(()=>rentrer(p,finir),D);return}rentrer(p,()=>conclure(p))}
 const conclure=p=>jouer(p.gagne,()=>p.don?annoncer(p.don,finir):finir())
 {const base=payday;payday=e=>{const D=J.duel;if(paid||!bot||wire||!J.on||!D)return base(e)
  const avant=purse.coins,g=base(e);if(!g)return g;const lignes=[[e.win?'Victoire':e.draw?'Égalité':'Courage',e.win?D.r.prix:e.draw?6:4],...g.lines.filter(l=>/^Contrat/.test(l[0]))].filter(l=>l[1]>0);g.lines=lignes;g.total=lignes.reduce((s,l)=>s+l[1],0);purse.coins=avant+g.total;savePurse();return g}}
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
  later(()=>{for(let i=0;i<wishes.length*2+2;i++)develop();if(!roam.active){draw();finir14()}},60)}
 let carteOn=0,carteE=null
 const carte=ch=>{const c=L9.chapitres[ch-1],av=L9.chapitres[ch-2];J.carte=ch;if(!dom)return;carteOn=2.9;document.body.classList.add('carte9');if(!carteE){carteE=make('div','');carteE.id='chapitre9';carteE.setAttribute('role','status');carteE.onclick=()=>{if(carteOn>0)carteOn=.001;else fermerCarte()};document.body.append(carteE)}
  const q=make('div','');q.append(...(av?[make('em','',av.fin)]:[]),make('small','','Chapitre '+ch),make('strong','',c.nom),make('span','',c.ou));carteE.replaceChildren(q);carteE.classList.remove('on');void carteE.offsetWidth;carteE.classList.add('on');tone(392,587,.5,'triangle',.07);later(()=>tone(587,784,.7,'triangle',.05),260);}
 const fermerCarte=()=>{carteE?.classList.remove('on');document.body?.classList?.remove('carte9')}
 const fermer=()=>{if(film)finFilm(false);butin?.remove?.();butin=null;coucher();for(const id of [...postes.keys()])rendre9(id);tenus.clear();if(barriere){fermerRue(false);barriere.ouvre=1;barriere.g.visible=false}cours=null;heureA='';ciel9(null);if(dom){document.body.classList.remove('butin9');fermerCarte()}carteOn=0;goal=null}
 const non=k=>{const [q,s]=L9.refus[k];speak(q,s,[['D\u2019accord',hush]])}
 {const o0=openSheet;openSheet=(shop,...x)=>{
  if(!J.on||E.fini){o0(shop,...x);return}const p=attendu();if(p&&p.a&&chez[p.a]===shop.id){arriver(p);return}
  const T9={forge:apres('neuve')?null:['etabli9'],heaumier:[...(E.pieces.casque?['heaume']:[]),...(E.pieces.cimier?['cimier']:[]),...(E.pieces.ecu?['ecu']:[]),...(E.pieces.plastron&&E.pieces.jambes?['armure']:[])],tailleur:E.pieces.cape?null:[],menagerie:[...(apres('chien')?['compagnon']:[]),...(E.clef?['monture']:[])],registre:null}[shop.id]
  if(Array.isArray(T9)&&!T9.length){const n=personne(Object.keys(chez).find(k=>chez[k]===shop.id));speak(n?n.name+', '+n.job:shop.who,{heaumier:'Reviens avec quelque chose à mettre dessus. Une armure, par exemple.',tailleur:'Une cape, sur des braies ? Non. J\u2019ai une réputation.',menagerie:L9.refus.monture[1]}[shop.id]||shop.say,[['D\u2019accord',hush]],n);return}
  o0(T9?{...shop,tabs:T9}:shop,...x)}}
 panes.etabli9=(body,cta)=>{cta.hidden=true;body.className='pane etabli9';const k=E.arme,e=E.armes[k]??0;$('#sheetNote').textContent='Garin répare et vend au bon moment. L\u2019histoire te dira quand.';const c=make('div','arme9');c.append(k?N.photo(k,e):make('i','meuble','?'),make('strong','',k?L9.armes[k].nom[e]:'Pas encore d\u2019arme'),make('span','',k?L9.armes[k].mot:'Elle se gagne sur le sable.'));body.replaceChildren(c)}
 for(const D of doors)garderPorte(D);Object.defineProperty(doors,'push',{configurable:true,writable:true,value(...L){for(const D of L)garderPorte(D);return Array.prototype.push.apply(doors,L)}})
 function garderPorte(D){if(D.recit9)return;const k={logis:'logis',tournoi:'tournoi',galascene:'gala',galalice:'gala'}[D.id];if(!k)return;D.recit9=1;const o0=D.open;D.open=(...x)=>{if(J.on&&!E.fini){const p=attendu();if(p&&p.ou===D.id){arriver(p);return}if(k==='logis'?!E.clef:true){non(k);return}}o0?.(...x)}}
 {const t0=talk;talk=n=>{if(J.on&&!E.fini){const p=attendu();if(p&&p.a===n.id){arriver(p);return}if(!E.ouvert&&n.id==='garde2'){speak(n.name+', '+n.job,L9.refus.ville[1],[['J\u2019y vais',hush]],n);return}}t0(n)}}
 {const r0=ride;ride=function(){if(J.on&&!E.clef&&!E.fini&&purse.worn.monture==='pied'){say(L9.refus.monture[1],3);return}r0()}}
 listeners.push(name=>{if(name==='look'&&J.on&&E.arme){const k=purse.worn.arme;if(weaponStats[k]&&k!==E.arme){E.armes[k]??=2;E.arme=k;garder()}habiller()}if(name==='draw'&&roam.active)nommer()})
 {const l0=lancerMode;lancerMode=function(...x){J.sortir();return l0(...x)}}
 el('#play',o=>{const was=o.onclick;o.onclick=(...x)=>{J.sortir();return was?.(...x)}})
 let sur9=0
 accueil.rayons?.push(o=>{if(!partie.commencee('histoire'))return null
  const g=o.geste(sur9?'Appuie encore pour effacer':'Recommencer l\u2019histoire',sur9?'Ton arme, ton armure et ta maison de l\u2019histoire':'Depuis le premier pas, en braies et sans une pièce',()=>{
   if(!sur9){sur9=setTimeout(()=>{sur9=0;if(accueil.ouvert)o.peindre()},4000);o.bruit('choix');o.peindre();return}clearTimeout(sur9);sur9=0;J.effacer();o.peindre();o.mot('Une nouvelle histoire t\u2019attend.');o.bruit('destination')})
  if(sur9)g.classList.add('sur10');return o.rayon('Histoire','confort',g)})
}
//@@ neige.js
'use strict'
const horloge12=()=>(typeof performance==='object'?performance.now():Date.now())/1000
const neige12={
 etat:new T.Vector4(0,0,0,0),
 cadre:contact.cadre,
 abri:null,lueur:null,fait:'',besoin:()=>roam.active||saisons12.air.sol>.02||saisons12.air.pluie>.02,
 grains:{k:12,rayon:.26,lueur:2.5},
 secs:{},
 glsl:{}
}
Object.assign(airs,{uEtat12:{value:neige12.etat},uCadre12:{value:new T.Vector4(0,0,0,0)},uAbri12:{value:null},uLueur12:{value:null},uVoile12:ciel.commun.uVoile,uTrace12:{value:null},uFoulee12:{value:new T.Vector4(0,0,0,0)},uGel12:{value:0},uSec18:{value:new T.Vector4()},uToit31:{value:new T.Vector4()}})
neige12.glsl.outils=`uniform sampler2D uAbri12,uLueur12;uniform vec4 uSec18;uniform vec4 uCadre12,uEtat12;float neigeux=0.;
 // 1 à ciel ouvert, 0 sous un toit. P : lieu de la ville ; y : hauteur du point.
 // uSec18 : un rond sec [lieu de la ville, hauteur, rayon au carré]. Ce que l'on vient d'apporter pour une présentation n'a pas eu le temps de blanchir (tambour.js).
 float libre12(vec2 P,float y){if(uSec18.w>0.){vec2 z18=P-uSec18.xy;if(y<uSec18.z&&dot(z18,z18)<uSec18.w)return 0.;}if(uCadre12.z<=0.)return 1.;vec2 q=(P-uCadre12.xy)*uCadre12.zw;if(q.x<=0.||q.x>=1.||q.y<=0.||q.y>=1.)return 1.;float h=textureLod(uAbri12,vec2(q.x,1.-q.y),0.).r;return mix(1.,smoothstep(-.46,-.13,y-h),smoothstep(.01,.22,abs(h)));} // zéro : rien au-dessus. Le quai est plus bas que zéro, il n'est pas couvert pour autant
 // La même question pour le sol, lue dans la case verte : un bord de toit y fait une pente douce de trente centimètres, et la neige s'arrête sur une ligne ronde. Lue dans les hauteurs, elle suivait les cases de la carte, en dents de scie.
 float sol12(vec2 P,float y){if(uCadre12.z<=0.)return 1.;vec2 q=(P-uCadre12.xy)*uCadre12.zw;if(q.x<=0.||q.x>=1.||q.y<=0.||q.y>=1.)return 1.;if(abs(y+1.6*smoothstep(18.,29.2,P.x)*smoothstep(38.,44.,P.y))>.7)return libre12(P,y);float s=1.;if(uSec18.w>0.&&y<uSec18.z){vec2 z18=P-uSec18.xy;s=smoothstep(.80,1.10,dot(z18,z18)/uSec18.w);}return s*(1.-textureLod(uAbri12,vec2(q.x,1.-q.y),0.).g);}
 // L'or des fenêtres et des lampes : fort au ras de la rue, nul au-dessus des toits.
 vec3 lueur12(vec2 P,float y){if(uCadre12.z<=0.)return vec3(0.);vec2 q=(P-uCadre12.xy)*uCadre12.zw;if(q.x<=0.||q.x>=1.||q.y<=0.||q.y>=1.)return vec3(0.);float l=textureLod(uLueur12,vec2(q.x,1.-q.y),0.).r;l*=l;return mix(vec3(1.,.47,.15),vec3(1.,.70,.36),min(1.,l*1.4))*l*(1.-smoothstep(2.6,7.5,y));}
`
neige12.glsl.avant=`
 #ifndef GENS
 vec3 dPx9=dFdx(vSol),dPy9=dFdy(vSol);vec2 P9=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x);float ville9=smoothstep(38.,44.,P9.y),y9=ville9>0.?vSol.y+1.6*smoothstep(18.,29.2,P9.x)*ville9:vSol.y,up9=0.,L9=1.,e9=0.,loin9=0.;vec3 s9=nMonde;bool vif9=false,neige9=vGlow>.006&&vGlow<.010;
 if(uAbri<.5&&uEtat12.x+uEtat12.z>.004&&(neige9||abs(nMonde.y)>.1||y9<.34||uEtat12.z>.004||vCode.x==6.)){
  vec3 g9=cross(dPx9,dPy9),v9=cameraPosition+vec3(0.,uHausse,0.)-vSol;if(dot(g9,v9)<0.)g9=-g9;g9*=inversesqrt(dot(g9,g9)+1e-18); // la facette telle qu'on la voit, quel que soit son sens ; elle ne compte que si elle s'écarte du relief lissé : lue d'un point à l'autre, elle tremble, et le bord de la neige s'effilochait. Sur les montagnes (loin9), seul le relief lissé compte, sinon on verrait leurs triangles
  if(dot(nMonde,g9)<0.)s9=-nMonde;loin9=step(19600.,dot(vSol.xz,vSol.xz));up9=neige9?1.:mix(mix(s9.y,g9.y,.5*smoothstep(.04,.14,abs(g9.y-s9.y))),s9.y*1.12,loin9);vif9=up9>.155||y9<.34||uEtat12.z>.004||vCode.x==6.;
  if(vif9){L9=libre12(P9+vec2(s9.x*uPlan.x-s9.z*uPlan.y,s9.x*uPlan.y+s9.z*uPlan.x)*.24,vSol.y+.03);if(vGlow>.002&&vGlow<.006||vGlow<-.3)L9=0.;e9=uEtat12.x*L9*(vCode.x==9.?smoothstep(.42,.74,up9):smoothstep(.16,.62,up9));couvert=e9>.615&&vCode.x!=6.&&vCode.y!=3.&&vGlow==0.;}}
 #endif
`
neige12.glsl.murs=`
 #ifdef GENS
 if(uAbri<.5&&uEtat12.x+uEtat12.y+uEtat12.z>.004){
  vec2 P9=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x);
  float L9=libre12(P9,vSol.y+.12),b9=nMonde.y-mix(1.06,.80,uEtat12.y*L9)-.11*(texture2D(uVoile12,vUvw.xy*.31+.13).r-.5),k9=smoothstep(0.,.06,b9); // une petite calotte ronde, sur ce qui est presque à plat : un chapeau, une épaule. Son bord se lit dans l'habit ; lu dans le monde, il rampait sur qui marchait
  
  diffuseColor.rgb*=1.-.26*uEtat12.z*L9*smoothstep(-.3,.6,nMonde.y);
  if(vCode.x!=9.)k9=0.; // la poudre tient sur les habits et les chapeaux ; sur une joue, un nez, une paupière, elle fond : le boulanger avait la figure blanche (29 décembre 2026)
  diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.22*smoothstep(-.05,0.,b9)*(vCode.x==9.?1.:0.)),mix(vec3(.60,.67,.79),vec3(.78,.83,.90),smoothstep(0.,.15,b9)),k9);weave.a=mix(weave.a,.5+.6*k9,k9);neigeux=k9;lustre*=1.-k9;}
 #else
 if(vif9||uEtat12.x>.004&&uAbri<.5&&weave.a<.28){ // sur un mur droit, un peu de givre se prend quand même dans les creux
  // Sur un mur, le grain suit le mur ; à plat, il suit le sol.
  bool plat9=abs(s9.y)>.72;vec2 h9=plat9?P9:vec2(abs(s9.x)>abs(s9.z)?vSol.z:vSol.x,vSol.y*1.2),hx9=plat9?vec2(dPx9.x*uPlan.x-dPx9.z*uPlan.y,dPx9.x*uPlan.y+dPx9.z*uPlan.x):vec2(abs(s9.x)>abs(s9.z)?dPx9.z:dPx9.x,dPx9.y*1.2),hy9=plat9?vec2(dPy9.x*uPlan.x-dPy9.z*uPlan.y,dPy9.x*uPlan.y+dPy9.z*uPlan.x):vec2(abs(s9.x)>abs(s9.z)?dPy9.z:dPy9.x,dPy9.y*1.2);
  float g9n=mix(1.,.085,loin9);vec4 n9=textureGrad(uVoile12,h9*g9n/3.1,hx9*g9n/3.1,hy9*g9n/3.1),m9=textureGrad(uVoile12,h9*g9n/.71+.4,hx9*g9n/.71,hy9*g9n/.71);float D9=uEtat12.x;if(uSec18.w>0.){vec2 z9=P9-uSec18.xy;if(vSol.y<uSec18.z&&dot(z9,z9)<uSec18.w)D9=0.;} // sur les montagnes, à plus de cent quarante mètres, de grandes plaques au lieu d'un grain
  // Mouillé : la pierre fonce, les coulures brillent.
  if(uEtat12.z>.004){float eau9=uEtat12.z*L9*(.34+.66*smoothstep(-.1,.7,up9))*mix(.6,1.,m9.b);diffuseColor.rgb*=1.-vec3(.36,.33,.29)*eau9;lustre=max(lustre,.85*eau9*smoothstep(.05,.8,up9));}
  // Les feuilles d'été s'en vont : sous le givre, le c\u0153ur des arbres redevient brindilles, du même gris mauve que les feuilles (feuilles, plus bas).
  if(vCode.x==6.&&vColor.b<vColor.r*1.05)diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.215,.198,.220)*(.78+.7*dot(diffuseColor.rgb,vec3(1.8))),D9*.94);
  // Épaisseur : pleine à plat, encore bonne sur un toit raide, nulle sur un mur ; un bourrelet au pied des façades.
  // De près (net9), la neige tient ou ne tient pas : de grands bords ronds. Le grain fin, à mi-pente, mouchetait le haut des tonneaux de taches brunes (1er janvier 2027).
  float net9=1.-loin9,r9=n9.r,pas9=max(length(hx9),length(hy9));if(net9>.5&&e9>0.&&pas9<.03){vec2 x9=h9*20.6-.5,i9=floor(x9),f9=x9-i9;f9=f9*f9*(3.-2.*f9);r9=mix(textureLod(uVoile12,(i9+f9+.5)/64.,2.).r,r9,smoothstep(.012,.03,pas9));} // lu par cases de cinq centimètres, sans angle de l'une à l'autre
  // Le bourrelet lit son irrégularité dans le plan du sol : par le mur, elle changeait d'un coup à quarante-cinq degrés, et le pied des bornes, des pots et des poteaux montait en marche d'escalier.
  float pied9=0.;if(y9<.33&&y9>-.3){vec2 qx9=vec2(dPx9.x*uPlan.x-dPx9.z*uPlan.y,dPx9.x*uPlan.y+dPx9.z*uPlan.x),qy9=vec2(dPy9.x*uPlan.x-dPy9.z*uPlan.y,dPy9.x*uPlan.y+dPy9.z*uPlan.x);float q9=textureGrad(uVoile12,P9/2.3+.37,qx9/2.3,qy9/2.3).r;pied9=D9*L9*(1.-smoothstep(.02,.16+.26*q9+.05*(m9.g-.5),y9+.1))*(1.-smoothstep(.2,.5,abs(up9)));}
  float a9=e9*1.30-.50*mix(n9.r*.55+m9.g*.45,r9,net9)-mix((weave.a-.45)*.42*(1.-e9),(weave.a-.28)*.60*max(0.,1.-e9*6.),net9),k9=max(smoothstep(.05*net9,mix(.20,.14,net9),a9)*mix(.26,1.,smoothstep(.02,.14,e9)),smoothstep(.10,.60,pied9)); // sur un mur droit, un voile de givre, pas plus : il bouchait chaque trou de l'enduit d'une tache blanche
  if(k9>.002&&D9>.004){diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.585,.66,.79),vec3(.735,.785,.85),clamp(n9.g*.5+m9.r*.6,0.,1.)),k9);
   weave.a=mix(weave.a,.34+(m9.a-.5)*.50+(n9.r-.5)*1.3+k9*.66,k9);moule*=1.-k9;lustre*=1.-k9;poli*=1.-k9;filtre*=1.-k9;mince*=1.-k9;vitre*=1.-k9*.85;neigeux=k9;}
 }
 #endif
 `
neige12.glsl.eclat=`{
  #ifdef GENS
  vec2 P9=vec2(vSol.x*uPlan.x-vSol.z*uPlan.y,vSol.x*uPlan.y+vSol.z*uPlan.x);float y9=vSol.y+1.6*smoothstep(18.,29.2,P9.x)*smoothstep(38.,44.,P9.y);
  #endif
  if(uAbri<.5&&uGlow>.01)outgoingLight+=diffuseColor.rgb*lueur12(P9,y9)*uGlow*3.2;
  #ifndef GENS
  if(neigeux>.5){float d9=length(vViewPosition);if(d9<11.){vec3 c9=floor(vSol*130.);float h9=al(dot(c9,vec3(1.,37.,71.)));h9=fract(h9*9.+dot(normalize(vViewPosition),vec3(5.,3.,4.)));if(h9>.980)outgoingLight+=reflectedLight.directDiffuse*(1.-smoothstep(.26,.46,length(vSol*130.-c9-.5)))*3.*(1.-smoothstep(4.,11.,d9))*neigeux;}}
  #endif
  }
 `
neige12.glsl.trace=`
 vec3 trace12(vec2 P){const float h=.8/COTE12;float g=textureLod(uTrace12,P-vec2(h,0.),0.).r,d=textureLod(uTrace12,P+vec2(h,0.),0.).r,b=textureLod(uTrace12,P-vec2(0.,h),0.).r,n=textureLod(uTrace12,P+vec2(0.,h),0.).r;return vec3((g+d+b+n)*.25,d-g,n-b);}
 `.replaceAll('COTE12','1280.')
neige12.glsl.sol={
 debut:`float L12=uEtat12.x+uEtat12.z>.004?sol12(vPlan,vSol.y+.06):1.,eau12=uEtat12.z*L12*.40,patin12=0.;
 `,
 avant:`
  float passe12=0.,p12=0.,pas12=0.,anneau12=9.;vec2 pente12=vec2(0.);vec4 a12=vec4(0.),b12=vec4(0.);
  if(uEtat12.x>.004){a12=texture2D(uVoile,vPlan/2.7);b12=texture2D(uVoile,vPlan/.62+.3);
   if(uFoulee12.w>.0){vec2 u12=abs(vPlan-uFoulee12.xy)*uFoulee12.z;float in12=smoothstep(.5,.45,max(u12.x,u12.y));if(in12>.0){vec3 t12=trace12(vPlan*uFoulee12.z);in12*=1.-smoothstep(9.,24.,loin)*.75;pas12=(t12.x*255.-128.)/127.*in12;pente12=t12.yz*40.157*in12;}}
   // Là où l'on marche, la neige se tasse ; contre les murs, elle s'amoncelle.
   passe12=smoothstep(.40,.66,n1.b*.6+n2.r*.4)*(1.-vRim)*.55;p12=uEtat12.x*L12*1.46-.36*a12.r-passe12*.34+vRim*.30;if(uGel12>.003)anneau12=abs(length(vPlan-vec2(0.,67.))-6.2);
   couvert=anneau12>2.7&&p12-.87*(.14+.60*passe12)-max(0.,pas12)*.34>.40;}
 `,
 neige:`
  float k12=0.;
  if(uEtat12.x>.004){
   // Son bord, comme sur la lice : une ligne ronde et nette, épaisse comme une galette, et son ombre au pied. Pavé par pavé, il se défaisait en miettes. Tant qu'elle se pose à peine (net12), elle reste une poudre entre les pierres.
   vec2 X9=dFdx(vPlan),Y9=dFdy(vPlan),e9=vec2(dFdx(p12),dFdy(p12));float D9=X9.x*Y9.y-X9.y*Y9.x,net12=smoothstep(.45,.85,uEtat12.x),pix9=max(length(X9),length(Y9));
   float m12=couvert?1.:(p12-(1.-turf*.5)*(ground0.h-.30)*mix(.44+.70*passe12,.14+.60*passe12,net12)-max(0.,pas12)*.34*(1.-turf)-.14)/clamp(length(vec2(e9.x*Y9.y-e9.y*X9.y,X9.x*e9.y-Y9.x*e9.x)/(abs(D9)<1e-9?1e-9:D9)),.8,8.),l12=mix(.11,max(pix9*.9,.004),net12),h12=clamp(m12/.10,0.,1.);
   k12=couvert?1.:smoothstep(-l12,l12,m12);diffuseColor.rgb*=1.-.32*net12*smoothstep(-.085,0.,m12)*(1.-k12);
   float bord12=.016*k12+.046*net12*(1.-(1.-h12)*(1.-h12)),f12=1.-.16*vRim;vec2 d12=vec2(dFdx(bord12),dFdy(bord12)),p9=-.055*pente12; // le bord, d'un point à son voisin ; les empreintes et les douces ondulations, dans leurs cartes
   // Une ondulation lue d'un point de l'écran à son voisin montrait la trame de sa carte : de petits traits alignés, au soleil. On la lit une case plus loin : sa pente passe alors d'une case à l'autre sans cassure.
   if(loin<20.){float ea=max(.0135,pix9*1.5),eb=max(.0062,pix9*1.5),la=max(0.,log2(pix9*94.8)),lb=max(.6,log2(pix9*412.9));
    p9+=.110*vec2(textureLod(uVoile,(vPlan+vec2(ea,0.))/2.7,la).r-textureLod(uVoile,(vPlan-vec2(ea,0.))/2.7,la).r,textureLod(uVoile,(vPlan+vec2(0.,ea))/2.7,la).r-textureLod(uVoile,(vPlan-vec2(0.,ea))/2.7,la).r)/(2.*ea)
     +.030*vec2(textureLod(uVoile,(vPlan+vec2(eb,0.))/.62+.3,lb).r-textureLod(uVoile,(vPlan-vec2(eb,0.))/.62+.3,lb).r,textureLod(uVoile,(vPlan+vec2(0.,eb))/.62+.3,lb).r-textureLod(uVoile,(vPlan-vec2(0.,eb))/.62+.3,lb).r)/(2.*eb);}
   else{float haut12=.110*a12.r+.030*b12.r;d12+=vec2(dFdx(haut12),dFdy(haut12));}
   d12+=vec2(dot(p9,X9),dot(p9,Y9));
   if(pas12!=0.)f12*=(1.-.40*smoothstep(.05,.9,pas12))*(1.+.20*max(0.,-pas12));
   vec3 c12=mix(mix(vec3(.555,.635,.775),vec3(.735,.785,.85),clamp(.15+a12.r*.55+b12.g*.40,0.,1.)),vec3(.50,.56,.665),passe12*.5)*f12*(1.-.10*net12*(1.-h12));
   // Autour de la fontaine, l'eau a débordé et tout a pris : un anneau de glace, lisse sous un peu de poudre, rayé par les lames.
   if(anneau12<2.7){vec2 g12=vPlan-vec2(0.,67.);float r12=length(g12),o12=.16*(a12.r-.5)+.05*(b12.r-.5);patin12=uGel12*smoothstep(4.02,4.16,r12+o12*.6)*(1.-smoothstep(8.20,8.38,r12+o12));
    if(patin12>.003){float v12=atan(g12.x,g12.y),n12=texture2D(uVoile,vec2(v12*1.9,r12*.92)).b,r9=texture2D(uVoile,vec2(v12*3.1+.4,r12*1.7+v12*.35)).b,loin12=1.-smoothstep(10.,20.,loin);
     float raie12=(smoothstep(.040,.0,abs(fract(n12*7.)-.5))+smoothstep(.034,.0,abs(fract(r9*6.)-.5)))*.5*loin12,fis12=smoothstep(.022,.0,abs(texture2D(uVoile,vPlan/4.3).b-.5))*loin12,poudre12=smoothstep(.53,.76,a12.r*.62+b12.g*.38);
     vec3 i12=mix(diffuseColor.rgb*vec3(.66,.92,1.10),vec3(.52,.73,.86),.76)*mix(.88,1.14,a12.g);i12=mix(i12,vec3(.74,.84,.91),clamp(raie12*.55+fis12*.75,0.,.9));i12=mix(i12,vec3(.66,.79,.88),smoothstep(.52,.72,b12.r)*.45);
     k12=mix(k12,poudre12*.70,patin12);diffuseColor.rgb=mix(diffuseColor.rgb,i12,patin12);ground0.d*=1.-patin12;ground0.h=mix(ground0.h,.55,patin12);d12*=1.-patin12*.7;pool=max(pool*(1.-patin12),patin12*.93);calme=patin12;}}
   diffuseColor.rgb=mix(diffuseColor.rgb,c12,k12);
   ground0.d=mix(ground0.d,d12,k12);ground0.h=mix(ground0.h,.55,k12);pool*=1.-k12;damp*=1.-k12;sec=1.-k12;}`,
 air:`
  if(k12>.5&&loin<11.){vec2 g9=vSol.xz*130.,c9=floor(g9);float h9=fract(fract(sin(dot(c9,vec2(12.9898,78.233)))*43758.5453)*9.+dot(normalize(vViewPosition),vec3(5.,3.,4.)));if(h9>.988)outgoingLight+=reflectedLight.directDiffuse*(1.-smoothstep(.26,.46,length(g9-c9-.5)))*3.*(1.-smoothstep(4.,11.,loin))*k12;} // les mêmes cristaux que sur les marches et les bancs : le sol s'arrêtait net au bord du socle
  if(uGlow>.003)outgoingLight+=diffuseColor.rgb*lueur12(vPlan,vSol.y+1.6*smoothstep(18.,29.2,vPlan.x)*smoothstep(38.,44.,vPlan.y))*uGlow*3.2;
`,
 ronds:`
   rip*=1.-calme;
   // La pluie : des ronds qui s'ouvrent dans les flaques, une goutte par case et par instant.
   if(uEtat12.w>.01&&pool>.05&&loin<17.){for(int i=0;i<2;i++){vec2 r12=vPlan*(i==0?3.1:4.7)+float(i)*7.3,c12=floor(r12),f12=fract(r12)-.5;vec3 h12=fract(sin(vec3(dot(c12,vec2(12.9,78.2)),dot(c12,vec2(39.3,11.1)),dot(c12,vec2(73.1,52.2))))*4375.5);float u12=fract(uTime*(.8+.5*h12.z)+h12.x);if(fract(h12.z*7.+floor(uTime*(.8+.5*h12.z)+h12.x)*.37)<uEtat12.w){vec2 v12=f12-(h12.xy-.5)*.4;float R12=length(v12)+1e-4,o12=(R12-u12*.46)*30.;rip+=v12/R12*sin(o12)*exp(-o12*o12*.10)*(1.-u12)*.16*(1.-smoothstep(9.,17.,loin));}}}
  `
}
neige12.glsl.feuilles=`if(uAbri<.5&&uEtat12.x>.004){vec3 n12=(vec4(normalize(vNormal),0.)*viewMatrix).xyz;vec2 P12=vec2(vLieu.x*uPlan.x-vLieu.z*uPlan.y,vLieu.x*uPlan.y+vLieu.z*uPlan.x);float sapin12=step(vCase.x,.5)*step(.5,vCase.y),q12=texture2D(uVoile,P12/1.3+vLieu.y*.6).g,D12=uEtat12.x;
    if(vCase.y>.5&&vCase.x>.5&&vCase.x<.75&&D12*1.4-.6*q12>.40)discard; // les feuilles tombées dorment dessous : elles faisaient au pied des arbres des ovales blancs posés sur la neige
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.225,.205,.228),vec3(.335,.325,.380),brin.a)*(.82+.36*q12),D12*.94*(1.-sapin12));
    float des12=smoothstep(-.68,-.20,(vec4(normalize(vViewPosition),0.)*viewMatrix).y); // sous l'arbre, on voit le dessous des feuilles : la neige est de l'autre côté. Elle y faisait de grandes plaques blanches au-dessus de la tête
    float k12=smoothstep(.02,.40,D12*(.30+1.05*smoothstep(-.75,.70,n12.y))*mix(.16,1.,des12)-.62*q12-(.55-brin.a)*.62-sapin12*(1.06-.52*brin.a));givre12=max(k12,D12*.94*(1.-sapin12));diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.50,.585,.74),vec3(.735,.785,.85),clamp(brin.a*1.2,0.,1.)),k12*mix(1.,.90,sapin12));}
    if(uAbri<.5)diffuseColor.rgb*=1.-.22*uEtat12.z;
    `
neige12.glsl.bord=`vec4 rond12(vec2 u,float n){vec2 x=u*n-.5,i=floor(x),f=x-i;f=f*f*(3.-2.*f);return textureLod(uVoile,(i+f+.5)/n,8.-log2(n));} // le bruit lu par cases de dix centimètres, de l'une à l'autre sans angle : ses contours sont des lobes ronds
   void douce12(vec2 P,float pas,out vec4 s9,out vec4 v9,out float n9){
    s9=textureLod(uPiste,P/44.+.5,max(1.6,log2(pas*23.3)+.6));v9=rond12(P*.31,32.);n9=0.;
    LAYERif(uPare>.5&&pas<.05)n9=(textureLod(uParois,vec3(P/2.8,8.),max(2.6,log2(pas*183.)+.8)).a-.45)*smoothstep(.05,.02,pas);FIN}
   float tapis12(vec2 P,float r,vec4 s9,vec4 v9,float n9,vec3 choc){return uEtat12.x*(.70+.62*smoothstep(8.,19.,r)-.20*smoothstep(4.1,3.1,r))*(1.-1.15*choc.x)+.55*choc.z*uEtat12.x-.76*v9.r-.36*s9.a-(.5-s9.r)*1.5-max(0.,-n9)*.14+(v9.g-.52)*.34;}
   // À combien du bord, en mètres : dedans au-dessus de zéro. Le trait garde ainsi la même épaisseur partout ; lu dans le bruit lui-même, il se délayait là où la neige s'amincit doucement.
   float marge12(float s,vec2 P){vec2 X=dFdx(P),Y=dFdy(P),d=vec2(dFdx(s),dFdy(s));float D=X.x*Y.y-X.y*Y.x;return (s-.030)/clamp(length(vec2(d.x*Y.y-d.y*X.y,X.x*d.y-Y.x*d.x)/(abs(D)<1e-9?1e-9:D)),1.1,8.);}
   float bosse12(vec4 s9,float n9,float m12){float u=1.-clamp(m12/.070,0.,1.);u=1.-u*u;return (s9.r-.5)*.13+(n9*.060+(s9.a-.5)*.15+.056)*u;}
`
neige12.glsl.avant5=`float m12=-1.,s12=-1.,n9=0.;vec4 s9=vec4(0.),v9=vec4(0.);if(uEtat12.x>.004){douce12(P,pas,s9,v9,n9);s12=(tapis12(P,rayon,s9,v9,n9,choc)-mouille*.35);m12=marge12(s12,P);nu9=m12<max(pas*.9,.006)||choc.y>.002;}`
neige12.glsl.sable=`
   if(m12>-.060){float l12=max(pas*.9,.0035),k12=smoothstep(-l12,l12,m12)*(1.-choc.y),h12=clamp(m12/.070,0.,1.);
    vec3 n12=mix(vec3(.600,.680,.810),vec3(.778,.826,.890),clamp(.34+v9.g*.55+n9*.9,0.,1.))*(.90+.10*h12)*(1.-.30*smoothstep(.06,.34,-n9));
    if(pas<.0042&&h12>0.){vec2 q12=P*150.,g12=floor(q12);float t12=fract(sin(dot(g12,vec2(12.9898,78.233)))*43758.5453);n12+=vec3(.55)*step(.985,fract(t12*7.+dot(vViewPosition,vec3(1.3,.7,.9))*.6))*(1.-smoothstep(.16,.36,length(q12-g12-.5)))*smoothstep(.0042,.0022,pas)*h12;}
    // l'ombre au pied de l'épaisseur, sur le sable
    if(nu9)diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.30*smoothstep(-.050,.0,m12))*(1.+.70*smoothstep(.0,.62,mouille)*smoothstep(-.20,.06,s12)),n12,k12*.97);else diffuseColor.rgb=n12;
    // De près, la pente des pas se lit une case plus loin dans leur carte : d'un point de l'écran à son voisin, chaque empreinte était hachurée de petits traits bleus.
    bool pres31=false;LAYERif(uPare>.5&&pas<.016&&h12>0.){pres31=true;float e9=max(.017,pas*1.5),l9=max(2.6,log2(pas*183.)+.8),i9=e9/2.8;vec2 q9=P/2.8;
     pente31=k12*.060*(1.-(1.-h12)*(1.-h12))/(2.*e9)*vec2(textureLod(uParois,vec3(q9+vec2(i9,0.),8.),l9).a-textureLod(uParois,vec3(q9-vec2(i9,0.),8.),l9).a,textureLod(uParois,vec3(q9+vec2(0.,i9),8.),l9).a-textureLod(uParois,vec3(q9-vec2(0.,i9),8.),l9).a);}FIN
    relief=mix(relief,bosse12(s9,pres31?0.:n9,m12),smoothstep(-.012,.006,m12));mouille*=1.-k12;flaque*=1.-k12;inc*=1.-k12;}`
neige12.glsl.pres0=`float m12=-1.,n9=0.;vec4 s9=vec4(0.);if(uEtat12.x>.004){vec4 v9;douce12(P,.002,s9,v9,n9);m12=marge12(tapis12(P,r,s9,v9,n9,choc),P);if(m12>.006)return bosse12(s9,n9,m12)-.060*choc.y;}`
neige12.glsl.pres=`if(m12>-.012)h=mix(h,bosse12(s9,n9,m12),smoothstep(-.012,.006,m12));`
neige12.glsl.cour=`vec2 z18=vLieu.xz-uSec18.xy;if(uAbri<.5&&uEtat12.x+uEtat12.z>.004&&(uSec18.w<=0.||vLieu.y>uSec18.z||dot(z18,z18)>uSec18.w)){vec3 n12=normalize(vNo);vec4 q12=texture2D(uVoile,vLieu.xz/2.7),r12=texture2D(uVoile,vec2(vLieu.x+vLieu.z*.4,vLieu.y+vLieu.z)/.71);float h12=smoothstep(.30,.75,n12.y),k12=smoothstep(.02,.30,uEtat12.x*h12*1.35-.50*q12.r-.22*r12.g);vec3 l12=outgoingLight/max(diffuseColor.rgb,vec3(.03));
    outgoingLight*=1.-uEtat12.z*(.16+.22*h12)*(1.-k12);outgoingLight=mix(outgoingLight,min(l12,vec3(2.2))*mix(vec3(.555,.635,.775),vec3(.735,.785,.85),clamp(q12.g*.6+r12.r*.5,0.,1.)),k12);}
   `
neige12.glsl.fer=`if(uEtat12.y>.004&&uAbri<.5){float haut12=dot(normalize(vNormal),viewMatrix[1].xyz);if(haut12>.68){float b12=haut12-mix(1.06,.84,uEtat12.y)-.13*(grit(vRest*7.)-.5),k12=smoothstep(0.,.045,b12);diffuseColor.rgb=mix(diffuseColor.rgb*(1.-.30*smoothstep(-.05,0.,b12)),mix(vec3(.60,.67,.79),vec3(.80,.85,.92),smoothstep(0.,.11,b12)),k12);gloss*=1.-k12;}} // rien ne tient sur ce qui penche : le bord ne se calcule que là-haut
 `
if(layered){
 const G=neige12,avant=parements.assembler,partages=()=>{const u={};for(const k of ['uEtat12','uCadre12','uAbri12','uLueur12','uSec18','uPlan','uAbri'])u[k]=airs[k];return u}
 const reprises=new WeakSet(),blanchir=(m,fn)=>{if(!m||reprises.has(m))return m;reprises.add(m);const base=m.onBeforeCompile,cle=m.customProgramCacheKey();m.onBeforeCompile=function(s,r){base?.call(this,s,r);Object.assign(s.uniforms,partages());fn(s)};m.customProgramCacheKey=()=>cle+'-12';return m}
 G.blanchir=blanchir
 {const F=s=>{const dit=/uniform[^;]*\buAbri\b/.test(s.fragmentShader);s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec2 uPlan;uniform vec4 uEtat12;float givre12=0.;'+(dit?'':'uniform float uAbri;')).replace('#include <normal_fragment_begin>',G.glsl.feuilles+'#include <normal_fragment_begin>').replace('vec3(1.35,1.28,.40)','mix(vec3(1.35,1.28,.40),vec3(.50,.55,.64),givre12)')},faire=futaie.matiere;for(const m of futaie.matieres.values())blanchir(m,F);futaie.matiere=(...q)=>blanchir(faire(...q),F)}
 const couches31=t=>layered?t.replace('LAYER','').replace('FIN',''):t.replace(/LAYER[^]*?FIN/,'')
 if(piste.sol)blanchir(piste.sol.material,s=>{s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uEtat12;').replace('#define SOUS9 false','#define SOUS9 (uEtat12.x>.004)').replace('   float relief29(vec2 P){','   '+couches31(G.glsl.bord)+'   float relief29(vec2 P){').replace('/*neige29*/',G.glsl.pres).replace('/*neige28*/',G.glsl.pres0).replace('/*neige0*/',G.glsl.avant5).replace('float mouille=clamp(','float mouille=clamp(uEtat12.z*(.36+.62*bru2.r)+').replace('relief=mix(relief,(sol.r-.5)*.01,flaque);','relief=mix(relief,(sol.r-.5)*.01,flaque);'+couches31(G.glsl.sable))})
 {const F=s=>{s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uEtat12;uniform float uAbri;').replace('#include <specularmap_fragment>',G.glsl.fer+'#include <specularmap_fragment>')},tailler9=suitMaterial;suitMaterial=function(...q){return blanchir(tailler9(...q),F)};for(const p of [a,b])for(const m of [p?.cloak,p?.hard])if(m)blanchir(m,F)}
 if(typeof matiereInterieure==='function'){const F=s=>{const dire=(n,t)=>new RegExp('uniform[^;]*\\b'+n+'\\b').test(s.fragmentShader)?'':`uniform ${t} ${n};`;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform vec4 uEtat12;'+dire('uAbri','float')+dire('uSec18','vec4')).replace('#include <opaque_fragment>',G.glsl.cour+'#include <opaque_fragment>')},faire=matiereInterieure;matiereInterieure=function(...q){return blanchir(faire(...q),F)};if(typeof interieur==='object'&&interieur.matiere)blanchir(interieur.matiere,F)}
 parements.assembler=()=>{const a=avant();if(!a.teinte.includes('//avant'))console.warn('neige : la pierre a changé de recette')
  return {tete:a.tete+G.glsl.outils+'uniform sampler2D uVoile12;',teinte:a.teinte.replace('//avant',G.glsl.avant)+G.glsl.murs,eclat:G.glsl.eclat+a.eclat}}
 soilGLSL.head+=G.glsl.outils+'uniform sampler2D uTrace12;uniform vec4 uFoulee12;uniform float uGel12,uGlow;'+G.glsl.trace
 soilGLSL.color=G.glsl.sol.debut+soilGLSL.color.replace('nn.z-.67+vMat.w+','nn.z-.67+vMat.w+eau12+').replace('//avant',G.glsl.sol.avant)+'\n'+G.glsl.sol.neige
 soilGLSL.normal=soilGLSL.normal.replace('vec3 wave=',G.glsl.sol.ronds+'vec3 wave=')
 soilGLSL.air=G.glsl.sol.air+soilGLSL.air
 const miens=()=>{const u={};for(const k of ['uEtat12','uCadre12','uAbri12','uLueur12','uTrace12','uFoulee12','uGel12','uGlow'])u[k]=airs[k];return u},peauAvant=soilMaterial
 soilMaterial=function(...a){const m=peauAvant(...a);Object.assign(soils.uniforms,miens());return m};if(soils.uniforms)Object.assign(soils.uniforms,miens())
}
function* vitrer29(o){
 const g=o.geometry,F=g.attributes.fx,P=g.attributes.position,I=g.index?.array,su=o.userData.vitres29;if(!F||!P)return null
 if(su&&su.g===g&&(F.isGLBufferAttribute||su.v===F.version))return su.L
 if(!I||!F.array||!P.array||o.material.alphaToCoverage)return null
 const e=F.array,p=P.array,pas=F.itemSize,L=[],v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3(),n=new T.Vector3()
 for(let i=0;i<I.length;i+=3){if(i&&i%27000===0)yield;const q=e[I[i]*pas+1];if(q<.35)continue
  v.fromArray(p,I[i]*3);a.fromArray(p,I[i+1]*3);b.fromArray(p,I[i+2]*3);const X=(v.x+a.x+b.x)/3,Y=(v.y+a.y+b.y)/3,Z=(v.z+a.z+b.z)/3;if(Y>8.5)continue
  a.sub(v);b.sub(v);n.crossVectors(a,b);const s=n.length()/2;if(s<1e-5)continue;n.multiplyScalar(.5/(s||1))
  L.push(X+n.x*.55,Y,Z+n.z*.55,min(s,.5)*q*(Y<4.6?1:.45))}
 const R9=Float32Array.from(L);o.userData.vitres29={g,v:F.version,L:R9};return R9}
if(!R.software&&R.capabilities.isWebGL2&&(R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float'))){
 const G=neige12,plein=new T.Mesh(new T.PlaneGeometry(2,2),null),toile=new T.Scene(),oeil=new T.OrthographicCamera(-1,1,1,-1,0,1);plein.frustumCulled=false;toile.add(plein)
 const haut=new T.ShaderMaterial({side:T.DoubleSide,vertexShader:'varying float vY;void main(){vec4 p=modelMatrix*vec4(position,1.);vY=p.y;gl_Position=projectionMatrix*viewMatrix*p;}',fragmentShader:'varying float vY;void main(){gl_FragColor=vec4(vY,0.,0.,1.);}'})
 const creuse=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{src:{value:null},pas:{value:new T.Vector2()},sens:{value:1}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
  fragmentShader:'uniform sampler2D src;uniform vec2 pas;uniform float sens;varying vec2 vUv;void main(){float h=texture2D(src,vUv).r*sens;for(int i=1;i<=3;i++){float k=float(i)/3.;h=max(h,max(texture2D(src,vUv+pas*k).r*sens,texture2D(src,vUv-pas*k).r*sens));}gl_FragColor=vec4(h*sens,0.,0.,1.);}'})
 const ciel12=new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{src:{value:null},haut:{value:null},pas:{value:new T.Vector2()},cadre:{value:new T.Vector4()},temps:{value:0}},vertexShader:creuse.vertexShader,
  fragmentShader:`uniform sampler2D src,haut;uniform vec2 pas;uniform vec4 cadre;uniform float temps;varying vec2 vUv;
  void main(){if(temps<.5){vec2 P=cadre.xy+vec2(vUv.x,1.-vUv.y)*cadre.zw;float h=texture2D(src,vUv).r,y=.06-1.6*smoothstep(18.,29.2,P.x)*smoothstep(38.,44.,P.y);gl_FragColor=vec4((1.-smoothstep(-.46,-.13,y-h))*smoothstep(.01,.22,abs(h)),0.,0.,1.);}
   else{float s=0.,w=0.;for(int i=-4;i<=4;i++){float k=exp(-float(i*i)*.16);s+=texture2D(src,vUv+pas*float(i)).r*k;w+=k;}gl_FragColor=temps<1.5?vec4(s/w,0.,0.,1.):vec4(texture2D(haut,vUv).r,s/w,0.,1.);}}`})
 const toileDe=(w,h,fond,deux)=>new T.WebGLRenderTarget(w,h,{type:T.HalfFloatType,format:deux?T.RGFormat:T.RedFormat,depthBuffer:!!fond,generateMipmaps:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
 coulisses.file.push(()=>{if(typeof R.compile!=='function')return;const q=toileDe(4,4,true),s=new T.Scene();s.add(new T.Mesh(plein.geometry,haut));plein.material=creuse;R.setRenderTarget(q);try{R.compile(s,oeil);R.compile(toile,oeil);plein.material=ciel12;R.compile(toile,oeil)}finally{R.setRenderTarget(null);q.dispose()}})
 const matte=o=>o.isMesh&&!o.isInstancedMesh&&o.geometry?.attributes.normal&&!o.geometry.attributes.joint&&!o.geometry.attributes.mat&&(o.material?.isMeshLambertMaterial||o.material?.isMeshPhongMaterial)&&!o.userData.sand&&!o.userData.sansAbri&&(!o.userData.fete||o.userData.la&&o.userData.abrite)
 function fixes(){
  const L=[];town.updateWorldMatrix(true,true)
  if(builtTown)for(const o of town.children)if(matte(o)&&o.userData.q&&o.userData.q!=='sol'&&!rooms[o.userData.q])L.push(o)
  const arene=o=>{if(o===town||o===backdrop||!o.visible)return;if(matte(o)&&o.receiveShadow){const g=o.geometry;g.boundingSphere||g.computeBoundingSphere();const s=g.boundingSphere;if(s.radius<34&&hypot(s.center.x,s.center.z)<44)L.push(o)}for(const c of o.children)arene(c)};for(const o of land.children)arene(o)
  return L
 }
 G.fixes=fixes;const feteOn=()=>typeof fete12==='object'&&fete12.on&&fete12.posee
 G.lueurAFaire=()=>{if(G.abri)etaler(poserLueur(vitres(fixes())),'lueur')}
 const vitres=objets=>{if(typeof tas14!=='object'||!tas14.pret)return objets;const L=objets.filter(o=>o.userData.q!=='bourg14');for(const o of town.children)if(tas14.commun(o)&&o.userData.q&&o.userData.q!=='sol'&&!rooms[o.userData.q])L.push(o);return L}
 const secRond=new T.CircleGeometry(.5,20),secPlan=new T.PlaneGeometry(1,1)
 function* poserAbri(vite){
  if(!vite)for(const de=t;typeof tas14==='object'&&tas14.vient()&&t-de<40;)yield 'attend'
  const [x0,z0,w,d]=G.cadre,W=Math.round(w*G.grains.k),H=Math.round(d*G.grains.k),objets=fixes(),scene=new T.Scene();scene.matrixWorldAutoUpdate=false
  for(const o of objets){const m=new T.Mesh(o.geometry,haut);m.matrixAutoUpdate=false;m.matrixWorld.copy(o.matrixWorld);m.frustumCulled=false;scene.add(m)}
  for(const [x,z,l,p,tour,h,rond] of Object.values(G.secs)){const m=new T.Mesh(rond?secRond:secPlan,haut);m.matrixAutoUpdate=false;m.matrixWorld.multiplyMatrices(town.matrixWorld,new T.Matrix4().compose(V(x,h,z),new T.Quaternion().setFromEuler(new T.Euler(-PI/2,tour,0,'YXZ')),V(l,p,1)));m.frustumCulled=false;scene.add(m)}
  const mailles=scene.children,cam=new T.OrthographicCamera(-w/2,w/2,d/2,-d/2,1,120),m=toWorld(x0+w/2,z0+d/2),h=toWorld(0,-1);cam.position.set(m.x,60,m.z);cam.up.set(h.x,0,h.z);cam.lookAt(m.x,0,m.z);cam.updateMatrixWorld();cam.updateProjectionMatrix()
  const D9=toileDe(W,H,true),A=toileDe(W,H),B=toileDe(W,H),E9=toileDe(W,H),C9=toileDe(W,H,false,true);let fait=false
  const tient=(vers,efface,dessin)=>{const la=R.getRenderTarget(),fond=R.getClearColor(new T.Color()),voile=R.getClearAlpha(),auto=R.autoClear,ombres=R.shadowMap.autoUpdate;R.autoClear=efface;R.shadowMap.autoUpdate=false;R.setClearColor(0,0);R.setRenderTarget(vers);dessin();R.setRenderTarget(la);R.setClearColor(fond,voile);R.autoClear=auto;R.shadowMap.autoUpdate=ombres}
  try{
   for(let i=0;i<mailles.length||!i;i+=48){tient(D9,!i,()=>{scene.children=mailles.slice(i,i+48);R.render(scene,cam)});yield}
   const passe=(de,vers,x,y,sens)=>{creuse.uniforms.src.value=de.texture;creuse.uniforms.pas.value.set(x*G.grains.rayon/w,y*G.grains.rayon/d);creuse.uniforms.sens.value=sens;plein.material=creuse;tient(vers,true,()=>R.render(toile,oeil))}
   passe(D9,B,1,0,-1);D9.dispose();yield;passe(B,A,0,1,-1);yield;passe(A,B,1,0,1);yield;passe(B,A,0,1,1);yield
   const U9=ciel12.uniforms,flou=(de,vers,temps,x,y)=>{U9.src.value=de.texture;U9.haut.value=A.texture;U9.temps.value=temps;U9.pas.value.set(x/W,y/H);plein.material=ciel12;tient(vers,true,()=>R.render(toile,oeil))}
   U9.cadre.value.set(x0,z0,w,d);flou(A,B,0,0,0);flou(B,E9,1,1,0);yield;flou(E9,C9,2,0,1);U9.src.value=U9.haut.value=null;fait=true
  }finally{D9.dispose();B.dispose();E9.dispose();A.dispose();if(!fait)C9.dispose()}
  G.abri?.dispose();G.abri=C9;airs.uAbri12.value=C9.texture;airs.uCadre12.value.set(x0,z0,1/w,1/d)
  const L=vitres(objets);if(!G.lueur||G.lueur.objets!==L.length||G.lueur.fete!==feteOn())yield* poserLueur(L)
 }
 function* poserLueur(objets){
  const [x0,z0,w,d]=G.cadre,k=G.grains.lueur,W=Math.round(w*k),H=Math.round(d*k),S=new Float32Array(W*H),v=new T.Vector3()
  const verse=(X,Z,q)=>{const p=toTown(X,Z),i=(p.x-x0)*k-.5,j=(p.z-z0)*k-.5,I=Math.floor(i),J=Math.floor(j),u=i-I,t9=j-J;if(I<0||J<0||I>=W-1||J>=H-1)return;const o=J*W+I;S[o]+=q*(1-u)*(1-t9);S[o+1]+=q*u*(1-t9);S[o+W]+=q*(1-u)*t9;S[o+W+1]+=q*u*t9}
  let vus=0
  for(const o of objets){const L=yield* vitrer29(o);if(!L)continue
   for(let i=0;i<L.length;i+=4){v.set(L[i],L[i+1],L[i+2]).applyMatrix4(o.matrixWorld);verse(v.x,v.z,L[i+3])}
   if(++vus%6===0)yield}
  const lanternes=lamps.map(l=>{const p=l?.p||l;return p&&Number.isFinite(p.x??p[0])?[p.x??p[0],p.z??p[2]]:null}).filter(Boolean);lanternes.forEach(([x,z],i)=>{const q=toWorld(x,z);verse(q.x,q.z,.55*seule29(lanternes,x,z,i))})
  if(feteOn())for(const [x,y,z,q] of fete12.feux){const p=toWorld(x,z);verse(p.x,p.z,q*(y<4.6?1:.7))}
  yield
  const flou=(A,r)=>{const n=Math.ceil(r*k*2.6),N=Array.from({length:n+1},(_,i)=>Math.exp(-i*i/(2*r*r*k*k)));const B=new Float32Array(W*H),C=new Float32Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=A[j*W+i];if(!q)continue;for(let t9=-n;t9<=n;t9++){const x=i+t9;if(x>=0&&x<W)B[j*W+x]+=q*N[abs(t9)]}}for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=B[j*W+i];if(q<1e-6)continue;for(let t9=-n;t9<=n;t9++){const y=j+t9;if(y>=0&&y<H)C[y*W+i]+=q*N[abs(t9)]}}return C}
  const F1=flou(S,.62);yield;const F2=flou(S,2.1);yield
  const D=new Uint8Array(W*H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=F1[j*W+i]*.105+F2[j*W+i]*.034;D[(H-1-j)*W+i]=255*Math.sqrt(1-Math.exp(-q))}
  const t9=new T.DataTexture(D,W,H,T.RedFormat,T.UnsignedByteType);t9.minFilter=t9.magFilter=T.LinearFilter;t9.unpackAlignment=1;t9.needsUpdate=true;G.lueur?.texture.dispose();G.lueur={texture:t9,objets:objets.length,fete:feteOn()};airs.uLueur12.value=t9
 }
 G.reprendre=()=>{G.fait='';airs.uCadre12.value.set(0,0,0,0)}
 if(typeof C.addEventListener==='function')C.addEventListener('webglcontextrestored',G.reprendre)
 let attente=0
 G.tenir=()=>{
  const etat='m'+(typeof fete12==='object'&&fete12.on&&fete12.posee?'f':'')+wanted+(builtTown&&soils.laid&&!(typeof aisance==='object'&&aisance.file.length)?1:0);if(etat===G.fait||roomNow||!coulisses.pret||!G.besoin())return false
  if(++attente<4)return false;attente=0;G.fait=etat;const vite=!G.abri;etaler(poserAbri(vite),'abri');if(vite&&typeof aisance==='object'&&aisance.travaux?.at(-1)?.nom==='abri')aisance.travaux.unshift(aisance.travaux.pop());return true
 }
 listeners.push(name=>{if(name==='draw')G.tenir();if(name==='meuble')G.fait=''})
}
listeners.push(name=>{if(name==='draw'&&fumees.blanc)fumees.blanc.value=roomNow?0:clamp((neige12.etat.x-.25)/.4)})
{let sous=null
neige12.couvrir=()=>{const r=roomNow?.toit?roomNow:null;if(r===sous)return;sous=r;const w=r?r.w*r.w*.33+.1:0;airs.uSec18.value.set(r?r.x:0,r?r.z:0,r?r.toit:0,w);airs.uToit31.value.set(r?r.x:0,r?r.z:0,r?r.toit:0,w)}
listeners.push(name=>{if(name==='draw')neige12.couvrir()})}
//@@ saisons.js
'use strict'
const saisons12={
 temps:{jour:['Selon le jour','Il suit la saison'],soleil:['Grand soleil','Un ciel tout bleu'],nuages:['Nuages','Leurs ombres traversent la place'],pluie:['Pluie','Flaques et parapluies'],brume:['Brume','La mer disparaît'],vent:['Grand vent','Feuilles et bannières'],neige:['Neige','Elle recouvre tout']},
 fetes:{date:['À sa date','De la mi-décembre à la mi-janvier'],oui:['Toute l\u2019année','Quand tu veux'],non:['Jamais','La ville reste comme avant']},
 etats:{soleil:[0,      0,      0,      0,       0,        0,        .25],
        nuages:[.42,    0,      0,      0,       0,        0,        .45],
        pluie: [1,      0,      0,      1,       1,        .16,      .5],
        brume: [.5,     0,      0,      0,       .22,      1,        .06],
        vent:  [.26,    0,      0,      0,       0,        0,        1],
        neige: [.78,    1,      1,      0,       0,        .14,      .22],
        gel:   [.10,    0,      .94,    0,       0,        .05,      .12]},
 noms:['voile','neige','sol','pluie','mouille','brume','vent'],
 pas:{voile:[.055,.045],neige:[.07,.06],sol:[.022,.013],pluie:[.07,.09],mouille:[.05,.012],brume:[.035,.03],vent:[.09,.07]},
 air:{voile:0,neige:0,sol:0,pluie:0,mouille:0,brume:0,vent:.25,arc:0},
 choix:'jour',fete:'date',quel:'soleil',presse:0,force:null,suivants:[]
}
{
 const S=saisons12,A=S.air
 const sort9=n=>{n=Math.imul(n^61^n>>>16,9);n^=n>>>4;n=Math.imul(n,668265261);return ((n^n>>>15)>>>0)/4294967296}
 const ciels={hiver:{neige:.30,gel:.18,nuages:.22,pluie:.12,brume:.10,soleil:.08},printemps:{soleil:.34,nuages:.26,pluie:.20,vent:.12,brume:.08},ete:{soleil:.58,nuages:.27,pluie:.08,vent:.07},automne:{soleil:.22,nuages:.22,pluie:.20,brume:.17,vent:.19},fete:{neige:.62,gel:.38}}
 const tirage=(table,x)=>{for(const k in table){if((x-=table[k])<0)return k}return Object.keys(table)[0]}
 S.dateFete=d=>{const m=d.getMonth(),j=d.getDate();return m===11&&j>=15||m===0&&j<=15}
 S.enHistoire=()=>typeof partie==='object'&&partie.courante==='histoire'
 S.enFete=(d=S.maintenant())=>!S.enHistoire()&&(S.fete==='oui'||S.fete!=='non'&&S.dateFete(d))
 S.maintenant=()=>new Date()
 S.duJour=(d=S.maintenant())=>{const m=d.getMonth(),jour=d.getFullYear()*372+m*31+d.getDate(),h=d.getHours()+d.getMinutes()/60,tr=Math.floor(h*2),table=S.enFete(d)?ciels.fete:ciels[m<2||m===11?'hiver':m<5?'printemps':m<8?'ete':'automne'];let k=tirage(table,sort9(jour*97));if(sort9(jour*97+tr*13+5)>.58)k=tirage(table,sort9(jour*31+tr*7+1));if(k==='brume'&&(h<5||h>11))k='nuages';return k}
 S.voulu=(d=S.maintenant())=>S.force||(S.enHistoire()?'soleil':S.choix==='jour'?S.duJour(d):S.choix)
 S.but=(k=S.voulu(),fete=S.enFete())=>{const o={},v=S.etats[k]||S.etats.soleil;S.noms.forEach((n,i)=>o[n]=v[i]);if(fete&&k!=='neige')o.sol=k==='pluie'?.5:max(o.sol,.9);return o}
 S.poser=(k=S.voulu())=>{Object.assign(A,S.but(k),{arc:0});S.quel=k;S.appliquer?.();return A}
 let vu=0,avant=0
 S.montrer=(m,zone,v)=>{if(!m||m.userData.la===v)return;m.userData.la=v;m.traverse(o=>{o.userData.q=v?zone:'sans12'});m.visible=false;seen=''}
 S.obstacles=(L,v)=>{if(!!L.la===v)return;L.la=v;const T9=[[solids,L.filter(s=>!s.toile)],[auvents,L.filter(s=>s.toile)]];for(const [tas,l] of T9)if(v)tas.push(...l);else for(const s of l){const i=tas.indexOf(s);if(i>=0)tas.splice(i,1)}
  rangs.n=-1;if(plan.libre)etaler(dresseur(),'plan12')}
 S.avancer=d=>{
  if((vu-=d)<=0){vu=1;const k=S.voulu();if(k!==S.quel){const de=S.quel;S.quel=k;if(de==='pluie'&&k!=='pluie')S.apres=t+14;signal('temps',{de,vers:k})}}
  const B=S.but(S.quel),v=S.presse>0?3.2:1;S.presse=max(0,S.presse-d)
  for(const n of S.noms){const [m,b]=S.pas[n],e=B[n]-A[n];A[n]+=clamp(e,-b*v*d,m*v*d)}
  const arc=S.apres&&t>S.apres&&t<S.apres+150&&A.pluie<.35?1:0;A.arc+=clamp(arc*(1-(lens.night||0))-A.arc,-.05*d,.08*d);S.appliquer()
 }
 S.appliquer=()=>{airs.uEtat12.value.set(A.sol,A.sol*(.35+.65*A.neige),A.mouille,A.pluie)}
 if(!R.software&&skyDome?.material?.uniforms?.zenith){
  const U=skyDome.material.uniforms,C=(...h)=>h.map(x=>new T.Color(x)),gris={zenith:C(0x8296b4,0x3f5690,0x111b44),milieu:C(0xaebdd2,0x7088ba,0x1c2f66),bas:C(0xdbe3ec,0xb3b6d2,0x33498a),halo:C(0xd8dce4,0xd0b4c0,0x6f86cc),brume:C(0xdfe7ee,0xaab2d4,0x2a3d74),fond:C(0xb9c9da,0x8595c4,0x22346a)}
  const bleu={zenith:0x2f4d97,milieu:0x5f82c6,bas:0xc7b3d0,halo:0xf0b69c,brume:0x9fb0dc,fond:0x7a92cc},c9=new T.Color(),heure=(L,o)=>o.copy(L[0]).lerp(L[1],shownDusk).lerp(L[2],shownNight),vers=(but,L,k)=>but.lerp(heure(L,c9),k),cible=k=>k==='brume'?ciel.commun.uBrume.value:k==='fond'?ciel.commun.uFond.value:U[k].value
  const sousNeige=C(0xb9c6e6,0x8d9cd8,0x4a5ea8),jourAvant=daylight;let cle='',saut=1e-6
  daylight=function(){
   const q=[A.voile,A.sol,A.brume].map(v=>Math.round(v*160)).join();if(q!==cle){cle=q;shownDusk=-1;lens.dusk+=saut=-saut}
   const h48=heures48;jourAvant();if(heures48===h48)return
   if(!shownIn){const v=max(A.voile,A.brume*.8),s=A.sol,u=s*ease((shownDusk-.35)/.55)*(1-.55*shownNight)
    sunMain.intensity*=mix(1,.40,v)*mix(1,.62,u);hemi.intensity*=mix(1,1.20,v)*mix(1,1.10,s)*mix(1,.80,u);if(coolSun)coolSun.intensity*=mix(1,.8,v)
    vers(hemi.groundColor,sousNeige,s*.78);vers(hemi.color,gris.milieu,v*.45);hemi.color.lerp(c9.setHex(0x6f8ee6),u*.62);sunMain.color.lerp(c9.setHex(0x93a9f0),u*.80)
    const b=A.brume;for(const k in gris){cible(k).lerp(c9.setHex(bleu[k]),u*.85);vers(cible(k),gris[k],clamp(v*.86+b*.2))}vers(world.fog.color,gris.brume,clamp(v*.8+s*.35))
   }
  }
 }
 S.heureBleue=()=>{if(roomNow&&!roomNow.dehors||typeof sheet==='object'&&sheet?.large)return null;const n=max(S.air.sol,S.enFete()?1:0);if(n<.05)return null;const [d,k]=moodGoal();let D=d,N=k;if(mood==='soir')N=.56;else if(mood==='auto'){const h=S.maintenant().getHours()+S.maintenant().getMinutes()/60;if(h>=15.5&&h<21){const u=ease((h-15.5)/1.7);D=max(d,mix(d,.95,u));N=max(k,.60*ease((h-16.2)/1.6))}else if(h>=6&&h<9.2){N=max(k,.5*(1-ease((h-7.4)/1.6)));D=max(d,mix(.92,d,ease((h-7.4)/1.8)))}}return [mix(d,D,n),mix(k,N,n)]}
 if(typeof breathe==='function'){const souffle=breathe;breathe=function(d){const D=lens.dusk,N=lens.night||0;souffle(d);const q=S.heureBleue();if(!q)return;const k=min(1,d*.7);lens.dusk=mix(D,q[0],k);lens.night=mix(N,q[1],k);airs.uDusk.value=lens.dusk;airs.uNight.value=lens.night;airs.uGlow.value=(clamp(lens.dusk*1.5-.62)*.8+lens.night*.3)*(1+.22*S.air.sol);shine.value=1-.5*lens.night}}
 if(!R.software){
  const n=1700,P=new Float32Array(n*3),G=new Float32Array(n*2),r=dice(1212);for(let i=0;i<n;i++){P.set([r(1),r(1),r(1)],i*3);G[i*2]=r(1);G[i*2+1]=(i+.5)/n}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('sort',new T.BufferAttribute(G,2))
  const u={uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,uPlan:airs.uPlan,uCadre12:airs.uCadre12,uAbri12:airs.uAbri12,uGlow:airs.uGlow,uLueur12:airs.uLueur12,uToit31:airs.uToit31,echelle:{value:400},force:{value:0},boite:{value:new T.Vector3(24,11,24)},vent:{value:new T.Vector2()},devant:{value:0}}
  const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:u,
   vertexShader:`attribute vec2 sort;uniform sampler2D uAbri12,uLueur12;uniform vec4 uCadre12,uToit31;uniform vec2 uPlan,vent;uniform vec3 boite;uniform float uTime,uNight,uDusk,uGlow,echelle,force,devant;varying vec4 teinte;
   void main(){float s=sort.x,v=.62+.75*s;vec3 p=position*boite;p.y-=uTime*v;p.xz+=vent*uTime*(.8+.4*s)+vec2(sin(uTime*(.7+s)+position.z*40.),cos(uTime*(.55+.8*s)+position.x*37.))*(.16+.22*s);
    vec3 o=cameraPosition-boite*vec3(.5,.42,.5);p=o+mod(p-o,boite);teinte=vec4(0.);gl_Position=vec4(2.,2.,2.,1.);gl_PointSize=0.;
    if(sort.y>force)return;vec2 q=vec2(p.x*uPlan.x-p.z*uPlan.y,p.x*uPlan.y+p.z*uPlan.x),c=(q-uCadre12.xy)*uCadre12.zw,z=q-uToit31.xy;float or=0.;if(dot(z,z)<uToit31.w&&p.y<uToit31.z)return;
    if(uCadre12.z>0.&&c.x>0.&&c.x<1.&&c.y>0.&&c.y<1.){c.y=1.-c.y;if(p.y<textureLod(uAbri12,c,0.).r-.05)return;or=textureLod(uLueur12,c,0.).r;or*=or*(1.-smoothstep(2.5,6.5,p.y))*uGlow;}
    vec4 w=viewMatrix*vec4(p,1.);if(w.z>-.5||-w.z<devant)return;gl_Position=projectionMatrix*w;float d=-w.z,t=(.026+.034*s*s)*echelle/d;gl_PointSize=clamp(t,1.6,devant>0.?7.:20.);
    vec3 j=mix(mix(vec3(.96,.98,1.),vec3(.98,.86,.84),uDusk*.7),vec3(.50,.60,.90),uNight);teinte=vec4(j+vec3(1.,.56,.20)*or*1.3,min(1.,t/1.6)*smoothstep(.5,1.6,d)*(1.-smoothstep(boite.x*.34,boite.x*.5,length(p.xz-cameraPosition.xz)))*mix(.92,.70,uNight));}`,
   fragmentShader:`varying vec4 teinte;void main(){vec2 q=gl_PointCoord-.5;float a=smoothstep(.5,.12,length(q))*teinte.a;if(a<.01)discard;gl_FragColor=vec4(teinte.rgb,a);
    #include <colorspace_fragment>
   }`}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;m.name='flocons';world.add(m);S.flocons=m
  S.tomber=()=>{const duel=!roam.active,k=A.neige*(duel?.42:1);m.visible=k>.01&&!(roomNow&&!roomNow.dehors);if(!m.visible)return;u.force.value=k;u.echelle.value=R.domElement.height*.5/Math.tan(camera.fov*PI/360);const w=.25+A.vent*1.2;u.vent.value.set(ciel.vent.x*.05*w,ciel.vent.z*.05*w);u.devant.value=duel?1.4+max(...[a,b].filter(p=>p?.root?.visible!==false).map(p=>hypot(p.x-camera.position.x,p.z-camera.position.z))):0}
 }else S.tomber=()=>{}
 listeners.push(name=>{
  if(name==='ready')S.poser()
  if(name==='partie'){S.lire();vu=0;S.poser()}
  if(name!=='draw')return
  const n=horloge12(),d=clamp(n-avant,0,.25);avant=n;S.avancer(d);S.tomber()
 })
 S.lire=()=>{const c=keep.get('temps','jour'),f=keep.get('fete','date');S.choix=Object.hasOwn(S.temps,c)?c:'jour';S.fete=Object.hasOwn(S.fetes,f)?f:'date'}
 S.lire();S.poser()
 S.choisir=(quoi,k)=>{if(quoi==='temps')S.choix=k;else S.fete=k;keep.set(quoi,k);vu=0;S.presse=45;signal('temps',{choisi:quoi})}
 if(typeof partie==='object'&&partie.communs){partie.communs.add('temps');partie.communs.add('fete')}
 if(typeof accueil==='object'&&accueil.rayons)accueil.rayons.push(o=>{
  const {rayon,bouton,coche,bruit,peindre}=o,carte=(quoi,k,[n,d],on)=>coche(bouton('carte',()=>{S.choisir(quoi,k);bruit('choix');peindre()},make('strong','',n),make('small','',d)),on)
  return o.el2('div','saisons12',rayon('Le temps','qui',...Object.entries(S.temps).map(([k,v])=>carte('temps',k,v,S.choix===k))),rayon('Fête de l\u2019hiver','qui',...Object.entries(S.fetes).map(([k,v])=>carte('fete',k,v,S.fete===k))),...S.enHistoire()?[make('p','note12','Dans l\u2019Histoire, le ciel suit le récit.')]:[])
 })
}
//@@ foulees.js
'use strict'
const foulees12={cote:40,k:32,case:4,octets:null,carte:null,centre:null,passants:[],sales:new Set(),neuves:new Set()}
if(layered){
 const F=foulees12,N=F.cote*F.k,C=F.case*F.k,Q9=32,nc=F.cote/F.case,nq=N/Q9,D=F.octets=new Uint8Array(N*N).fill(128)
 const carte=F.carte=new T.DataTexture(D,N,N,T.RedFormat,T.UnsignedByteType);carte.wrapS=carte.wrapT=T.RepeatWrapping;carte.minFilter=carte.magFilter=T.LinearFilter;carte.unpackAlignment=1;carte.needsUpdate=true
 airs.uTrace12.value=carte
 const grande=new T.DataTexture(new Uint8Array(C*C),C,C,T.RedFormat,T.UnsignedByteType),petite=new T.DataTexture(new Uint8Array(Q9*Q9),Q9,Q9,T.RedFormat,T.UnsignedByteType),coin=new T.Vector2();for(const q of [grande,petite])q.unpackAlignment=1
 const envoie=(x,y,n,q)=>{const d=q.image.data;for(let j=0;j<n;j++)d.set(D.subarray((y+j)*N+x,(y+j)*N+x+n),j*n);R.copyTextureToTexture?.(coin.set(x,y),q,carte)},mod=(i,n)=>((i%n)+n)%n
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
 let anciens=null;const bande=[]
 function preparer(){
  anciens=new Map();const r=dice(2412),buts=[...doors.map(d=>[d.x??d[0],d.z??d[1]]),[0,63],[3.4,69],[-3.4,65.6],[-5,60.4],[1.2,71.6],[-8,72],[6,72.4],[0,52],[0,45],[0,38],[15,67],[-16,67],[-22,67]].filter(p=>Number.isFinite(p[0])&&Number.isFinite(p[1])&&p[1]>31&&p[1]<92&&abs(p[0])<30)
  const pose=(x,z,h,forme,f)=>{const k=Math.floor(x/F.case)+','+Math.floor(z/F.case);let L=anciens.get(k);if(!L)anciens.set(k,L=[]);L.push([x,z,h,forme,f])}
  for(let n=0;n<96;n++){const A9=buts[r()*buts.length|0],B9=buts[r()*buts.length|0],L=hypot(B9[0]-A9[0],B9[1]-A9[1]);if(L<4||L>34)continue
   const w=r(-1.6,1.6),bete=n%11===7,pas=bete?.62:r(.34,.42),h0=atan2(B9[0]-A9[0],B9[1]-A9[1]),f=r(.45,.95),m=Math.floor(L/pas);let x=A9[0],z=A9[1]
   for(let i=0;i<m;i++){const u=i/m,v=u+.02,P=u=>{const X=mix(A9[0],B9[0],u)+cos(h0)*w*sin(PI*u),Z=mix(A9[1],B9[1],u)-sin(h0)*w*sin(PI*u),q=hypot(X,Z-67),e=q<4.3?4.3/max(q,.1):1;return [X*e,67+(Z-67)*e]},[X,Z]=P(u),[X1,Z1]=P(v),h=atan2(X1-X,Z1-Z),c=(i&1?1:-1)*(bete?.10:.085);x=X+cos(h)*c;z=Z-sin(h)*c;pose(x,z,h+(i&1?.12:-.12)+r(-.08,.08),bete?'sabot':'pied',f*r(.75,1))
    if(bete)pose(x-sin(h)*.34,z-cos(h)*.34,h,'sabot',f)}}
  for(let n=0;n<26;n++){let x=r(-13,13),z=r(55,80),h=r(tau);for(let i=0,m=r(9,30);i<m;i++){h+=r(-.22,.22);x+=sin(h)*.13;z+=cos(h)*.13;if(hypot(x,z-67)>4)pose(x+cos(h)*(i&1?.04:-.04),z-sin(h)*(i&1?.04:-.04),h,'patte',.8)}}
 }
 F.suivre=(x,z)=>{
  const X=Math.round(x/F.case)*F.case,Z=Math.round(z/F.case)*F.case,c=F.centre;if(c&&c.x===X&&c.z===Z)return;if(!anciens)preparer()
  const avant=c;F.centre={x:X,z:Z};airs.uFoulee12.value.set(X,Z,1/F.cote,1);const i0=X/F.case-nc/2,j0=Z/F.case-nc/2
  for(let j=j0;j<j0+nc;j++)for(let i=i0;i<i0+nc;i++){if(avant){const a0=avant.x/F.case-nc/2,b0=avant.z/F.case-nc/2;if(i>=a0&&i<a0+nc&&j>=b0&&j<b0+nc)continue}
   const x0=mod(i,nc)*C,y0=mod(j,nc)*C;for(let y=0;y<C;y++)D.fill(128,(y0+y)*N+x0,(y0+y)*N+x0+C);F.neuves.add(mod(j,nc)*nc+mod(i,nc))}
  for(let j=j0;j<j0+nc;j++)for(let i=i0;i<i0+nc;i++){if(avant){const a0=avant.x/F.case-nc/2,b0=avant.z/F.case-nc/2;if(i>=a0&&i<a0+nc&&j>=b0&&j<b0+nc)continue}for(const L of [anciens.get(i+','+j)||[]])if(L.length){if(avant&&!F.presse)bande.push([i,j,L]);else for(const q of L)F.marque(...q,false)}}
  if(!avant||F.neuves.size>nc*4){carte.needsUpdate=true;F.neuves.clear();F.sales.clear()}
 }
 const suivi=new WeakMap(),chemine=(o,x,z,pas,ecart,forme,force)=>{let s=suivi.get(o);if(!s){suivi.set(o,s={x,z,g:1});return}const dx=x-s.x,dz=z-s.z,L=hypot(dx,dz);if(L>1.4){s.x=x;s.z=z;return}if(L<pas)return;const h=atan2(dx,dz);s.g=-s.g;s.x=x;s.z=z;F.marque(x+cos(h)*ecart*s.g,z-sin(h)*ecart*s.g,h+.12*s.g,forme,force)}
 let tour=0,reste=0
 F.avancer=d=>{
  const neige=saisons12.air;if(!roam.active||roomNow||neige.sol<.03){if(neige.sol<.03&&F.centre){F.centre=null;D.fill(128);carte.needsUpdate=true;airs.uFoulee12.value.w=0}return}
  F.suivre(here.x,here.z)
  for(const n of folk){if(n.absent||n.x<-60||abs(n.x-here.x)>19||abs(n.z-here.z)>19||n.haut>.1)continue;chemine(n,n.x,n.z,.36,.085,'pied',.85)}
  if(neige.neige>.1&&(reste-=d)<0){reste=.22;const i=tour%nc,j=(tour/nc|0)%nc;tour++;const x0=i*C,y0=j*C,k=.90;let vu=false;for(let y=y0;y<y0+C;y++)for(let o=y*N+x0,e=o+C;o<e;o++){const v=D[o];if(v!==128){D[o]=128+((v-128)*k|0);vu=true}}if(vu)F.neuves.add(j*nc+i)}
  for(let k=0;k<1&&bande.length;k++){const [i,j,L]=bande.shift(),c=F.centre,i0=c.x/F.case-nc/2,j0=c.z/F.case-nc/2;if(i<i0||i>=i0+nc||j<j0||j>=j0+nc)continue;for(const q of L)F.marque(...q,false);F.neuves.add(mod(j,nc)*nc+mod(i,nc))}
  let g=2;for(const c of F.neuves){envoie(c%nc*C,(c/nc|0)*C,C,grande);F.neuves.delete(c);if(!--g)break}
  g=8;for(const c of F.sales){envoie(c%nq*Q9,(c/nq|0)*Q9,Q9,petite);F.sales.delete(c);if(!--g)break}
 }
 if(typeof hoofBeat==='function'){const h0=hoofBeat;hoofBeat=function(i,s){h0(i,s);const f=a.ride?.horse?.feet?.[i];if(f&&F.centre&&roam.active&&!roomNow&&saisons12.air.sol>.05){const q=toTown(f.x,f.z);F.marque(q.x,q.z,a.h-gateAngle+PI,'sabot',1)}}}
 let avant=0
 listeners.push((name,e)=>{
  if(name==='step'&&roam.active&&!roomNow&&F.centre&&saisons12.air.sol>.05&&e?.p&&e.l){const p=e.p,l=e.l;if(!p.ride&&(p.y||0)<.1&&l.px!=null){const q=toTown(l.px,l.pz);F.marque(q.x,q.z,l.heading-gateAngle+PI,'pied',1)}}
  if(name==='draw'){const n=horloge12(),d=clamp(n-avant,0,.1);avant=n;F.avancer(d)}
 })
}
{
 const {mouler,souffle,masse,al,choisir}=grenier,va=(k,e=.5)=>k*al(1-e,1+e)
 mouler('neigeT',.30,.040,8,x=>{masse(x,0,al(86,100),56,.022,va(.3));souffle(x,0,{a:al(.018,.040),d:al(.030,.055),lo:al(480,820),hi:al(2500,3900),k:va(2,.35),n:al(3400,6500)});souffle(x,al(.010,.032),{a:al(.028,.055),d:al(.020,.040),lo:al(300,480),hi:al(1150,1950),k:va(1.3,.5),rude:al(56,98)})})
 mouler('neigeP',.32,.034,8,x=>{souffle(x,0,{a:al(.016,.044),d:al(.032,.066),lo:al(700,1150),hi:al(2900,4700),k:va(1.7,.4),n:al(2400,5200)});souffle(x,al(.018,.05),{a:al(.02,.042),d:al(.018,.034),lo:al(420,660),hi:al(1450,2350),k:va(.9,.6),rude:al(68,122)})})
 sols9.neige={f:1.05,h:'neige'};sols9.glace={m:'dalle',f:.7,v:1.2,h:'glace'}
 const sol=semelle.sol,sabot=semelle.sabot,tient=()=>saisons12.air.sol>.3&&roam?.active&&!roomNow
 semelle.sol=function(X,Z,salle=null){const r=sol.call(this,X,Z,salle);if(salle||!tient()||r.k==='creux'||r.echo)return r;const p=toTown(X,Z);if(!horsLice9(p))return r;const q=hypot(p.x-square.x,p.z-square.z),F=typeof fete12==='object'?fete12:null;return {...r,k:F?.on&&F.glace&&q>F.glace.r0&&q<F.glace.r1?'glace':'neige',k2:undefined,eau:0}}
 semelle.sabot=function(i,s){const o=sabot.call(this,i,s);if(o.sol==='neige'){const c=o.couches[0];o.mou=true;o.couches=[{...c,k:'sabotM',i:choisir('sabotM')},{k:'neigeP',i:choisir('neigeP'),g:c.g*.8,v:al(.86,1.05),q:.006}]}return o}
 if(typeof fumees==='object'&&fumees.poussiere){const leve=fumees.poussiere;fumees.poussiere=(x,y,z,o={})=>leve(x,y,z,o.teinte||!tient()?o:{...o,teinte:[.80,.86,.97]})
  const haleine=(x,y,z,h,k=1)=>{for(let i=0;i<2;i++)fumees.grain?.(0,x-sin(h)*.40*k,y,z-cos(h)*.40*k,al(.10,.17)*k,al(.13,.22),al(.9,1.5),-sin(h)*al(.18,.42),al(.05,.20),-cos(h)*al(.18,.42),[.88,.93,1],0)};let quand=0,rang=0
  listeners.push(name=>{if(name!=='draw'||t<quand&&t>quand-4||!tient()||R.software)return;quand=t+al(.45,.8);const L=folk.filter(n=>n.id&&!n.absent&&!n.dedans&&n.close<8&&n.x>-60);const k=rang++%(L.length+2);if(k>=L.length){if(k===L.length)haleine(a.x,a.floor+1.42,a.z,a.h);return}const n=L[k],w=toWorld(n.x,n.z);haleine(w.x,ground(n.x,n.z)+(n.haut||0)+1.28*n.size,w.z,n.h+gateAngle,n.size)})}
}
//@@ pluie.js
'use strict'
const pluie12={gouttes:null,arc:null,coiffes:null,etoffes:null,tenue:''}
{
 const W=pluie12,A=saisons12.air
 airs.uNue12={value:0};airs.uVent12={value:ciel.commun.uVent.value}
 if(layered){
  const nue='if(uNue12>.004){float n12=uNue12*smoothstep(.46,.60,texture2D(VOILE,(vSol.xz-uVent12)*.0125).r);outgoingLight-=reflectedLight.directDiffuse*n12*.86;}\n',G=neige12.glsl
  G.nue=nue;G.outils+=' uniform vec2 uVent12;uniform float uNue12;\n';const p0=parements.assembler;parements.assembler=()=>{const o=p0();return {...o,eclat:nue.replace('VOILE','uVoile12')+o.eclat}}
  soilGLSL.head=soilGLSL.head.replace('uniform vec4 uCadre12,uEtat12;float neigeux=0.;','uniform vec4 uCadre12,uEtat12;uniform vec2 uVent12;uniform float uNue12;float neigeux=0.;');soilGLSL.air=nue.replace('VOILE','uVoile')+soilGLSL.air
  const s0=soilMaterial,mes=()=>Object.assign(soils.uniforms,{uNue12:airs.uNue12,uVent12:airs.uVent12});soilMaterial=function(...q){const m=s0(...q);mes();return m};if(soils.uniforms)mes()
 }
 if(!R.software){
  const nG=950,nE=420,nF=90,n=nG+nE+nF,r=dice(3131),P=[],K9=[],I=[];for(let i=0;i<n;i++){const s=i<nG?0:i<nG+nE?1:2,q=[r(1),r(1),r(1)],o=s===0?i/nG:s===1?(i-nG)/nE:(i-nG-nE)/nF,g=r(1);for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(...q);K9.push(u,v,s+o*.98,g)}const k=i*4;I.push(k,k+1,k+2,k,k+2,k+3)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('carte',new T.Float32BufferAttribute(K9,4));g.setIndex(I)
  const u={uTime:airs.uTime,uNight:airs.uNight,uDusk:airs.uDusk,uGlow:airs.uGlow,uPlan:airs.uPlan,uCadre12:airs.uCadre12,uAbri12:airs.uAbri12,uLueur12:airs.uLueur12,uToit31:airs.uToit31,force:{value:new T.Vector3()},boite:{value:new T.Vector3(20,9,20)},vent:{value:new T.Vector2()},devant:{value:0},roux:{value:1}}
  const m=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:u,
   vertexShader:`attribute vec4 carte;uniform sampler2D uAbri12,uLueur12;uniform vec4 uCadre12,uToit31;uniform vec2 uPlan,vent;uniform vec3 force,boite;uniform float uTime,uNight,uDusk,uGlow,devant,roux;varying vec4 c;varying vec3 q;
   bool couvert(vec2 X){vec2 z=vec2(X.x*uPlan.x-X.y*uPlan.y,X.x*uPlan.y+X.y*uPlan.x)-uToit31.xy;return dot(z,z)<uToit31.w;}
   float abri(vec2 X,out float or){vec2 p=vec2(X.x*uPlan.x-X.y*uPlan.y,X.x*uPlan.y+X.y*uPlan.x),k=(p-uCadre12.xy)*uCadre12.zw;or=0.;if(uCadre12.z<=0.||k.x<0.||k.x>1.||k.y<0.||k.y>1.)return 0.;k.y=1.-k.y;or=textureLod(uLueur12,k,0.).r;or*=or*uGlow;float h=textureLod(uAbri12,k,0.).r;return h<-3.?(p.x>17.?-1.6*smoothstep(18.,29.2,p.x):0.):h;}
   void main(){float s=floor(carte.z),o=fract(carte.z)/.98,g=carte.w;gl_Position=vec4(2.,2.,2.,1.);c=vec4(0.);q=vec3(carte.xy,s);float or;vec3 coin=cameraPosition-boite*vec3(.5,.40,.5);
    if(s<.5){if(o>=force.x)return;vec3 v=vec3(vent.x,-8.6-2.*g,vent.y),p=position*boite+v*uTime;p=coin+mod(p-coin,boite);if(p.y<abri(p.xz,or)||p.y<uToit31.z&&couvert(p.xz))return;vec4 w=viewMatrix*vec4(p,1.),w2=viewMatrix*vec4(p-v*(.030+.012*g),1.);if(w.z>-.6||-w.z<devant)return;vec2 d=normalize(w2.xy-w.xy+1e-5),e=vec2(-d.y,d.x)*max(.0042,-w.z*.00055);vec4 f=mix(w,w2,carte.y*.5+.5);f.xy+=e*carte.x;gl_Position=projectionMatrix*f;
     vec3 j=mix(mix(vec3(.84,.90,.96),vec3(.86,.78,.82),uDusk*.6),vec3(.42,.52,.80),uNight);c=vec4(j+vec3(1.,.6,.25)*or*1.2,(.34+.22*g)*smoothstep(.6,2.2,-w.z)*(1.-smoothstep(boite.x*.32,boite.x*.5,length(p.xz-cameraPosition.xz))));}
    else if(s<1.5){if(o>=force.x)return;float T=.34+.16*g,k=floor(uTime/T+g*17.),a=fract(uTime/T+g*17.);vec2 X=fract(position.xz+vec2(k*.381,k*.617)+g*3.)*boite.xz;X=coin.xz+mod(X-coin.xz,boite.xz);if(couvert(X))return;float h=abri(X,or);vec3 p=vec3(X.x,h+.012+.05*a,X.y);vec4 w=viewMatrix*vec4(p,1.);if(w.z>-.8||-w.z<devant||p.y>cameraPosition.y+3.)return;float t=(.020+.050*a)*(.7+.6*g);w.xy+=carte.xy*vec2(t,t*.62);gl_Position=projectionMatrix*w;q.z=1.+a*.9;
     c=vec4(mix(vec3(.88,.93,.98),vec3(.46,.56,.84),uNight)+vec3(1.,.6,.25)*or,(1.-a)*.62*(1.-smoothstep(9.,16.,-w.z)));}
    else{if(o>=force.y)return;float v=1.6+1.8*g;vec3 p=position*boite*vec3(1.5,.62,1.5)+vec3(vent.x*v*uTime+sin(uTime*(1.1+g)+g*40.)*.7,sin(uTime*(1.7+g*1.3)+g*60.)*.55-uTime*.35,vent.y*v*uTime+cos(uTime*(1.3+g)+g*23.)*.7),L=boite*vec3(1.5,.62,1.5);vec3 b=cameraPosition-L*vec3(.5,.45,.5);p=b+mod(p-b,L);if(couvert(p.xz)&&p.y<uToit31.z)return;float h=abri(p.xz,or);if(p.y<h+.02){if(h>1.)return;p.y=h+.03+.05*g;}
     vec4 w=viewMatrix*vec4(p,1.);if(w.z>-.9||-w.z<devant)return;float a=uTime*(3.+4.*g)+g*50.,k=cos(a*1.3+g*9.);vec2 e=mat2(cos(a),sin(a),-sin(a),cos(a))*(carte.xy*vec2(.052,.034*max(.22,abs(k))));w.xy+=e*(.8+.6*g);gl_Position=projectionMatrix*w;vec3 t=g<.3?vec3(.78,.34,.10):g<.6?vec3(.88,.62,.16):g<.82?vec3(.55,.24,.10):vec3(.42,.52,.18);t=mix(vec3(.36,.52,.16),t,roux);c=vec4(t*(.62+.5*abs(k))*mix(1.,.34,uNight)*mix(vec3(1.),vec3(1.1,.86,.80),uDusk),smoothstep(.9,2.4,-w.z));}}`,
   fragmentShader:`varying vec4 c;varying vec3 q;void main(){float a;if(q.z<.5)a=(1.-q.x*q.x)*smoothstep(-1.,-.2,q.y)*smoothstep(1.,.5,q.y);else if(q.z<1.95){float d=length(q.xy),k=q.z-1.;a=smoothstep(.30,.10,abs(d-.62))*step(-.35,q.y)+.5*smoothstep(.35,.0,d)*(1.-k);}else{float d=abs(q.y)+q.x*q.x*.95;a=smoothstep(1.,.86,d);}a*=c.a;if(a<.012)discard;gl_FragColor=vec4(c.rgb,a);
    #include <colorspace_fragment>
   }`}));m.frustumCulled=false;m.renderOrder=6;m.visible=false;m.name='averse';world.add(m);W.gouttes=m
  W.tomber=()=>{const duel=!roam.active,dehors=!roomNow||!!roomNow.dehors,k=A.pluie*(duel?.5:1),mois=saisons12.maintenant().getMonth(),f=(duel?.25:1)*clamp((A.vent-.55)*2.4)*(1-A.sol);m.visible=dehors&&(k>.01||f>.02);if(!m.visible)return;u.force.value.set(k,f,0);u.roux.value=mois>7&&mois<11?1:.28;const w=.3+A.vent;u.vent.value.set(ciel.vent.x*.16*w,ciel.vent.z*.16*w);u.devant.value=duel?1.4+max(...[a,b].filter(p=>p?.root?.visible!==false).map(p=>hypot(p.x-camera.position.x,p.z-camera.position.z))):0}
  const ga=new T.RingGeometry(.86,1,72,1,-.05,PI+.1),arc=new T.Mesh(ga,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{force:{value:0}},vertexShader:'varying vec2 q;void main(){q=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:'varying vec2 q;uniform float force;void main(){float r=(length(q)-.86)/.14,x=1.-r;vec3 c=clamp(abs(fract(vec3(0.,.667,.333)+x*.80)*6.-3.)-1.,0.,1.);c=mix(c,vec3(1.),.24);float a=smoothstep(0.,.22,r)*smoothstep(1.,.80,r)*force*(.55+.45*smoothstep(0.,.5,q.y));gl_FragColor=vec4(c*a*.62,a);}'}))
  arc.name='arc12';arc.visible=false;arc.renderOrder=-7;arc.frustumCulled=false;world.add(arc);W.arc=arc
  W.courber=()=>{const f=A.arc*(1-(lens.night||0))*(1-.5*A.brume);arc.visible=f>.01&&!roomNow;if(!arc.visible)return;arc.material.uniforms.force.value=f;const s=ciel.commun.uSoleil.value,h=atan2(-s.x,-s.z),D=250;arc.position.set(camera.position.x+sin(h)*D,-46,camera.position.z+cos(h)*D);arc.rotation.y=h+PI;arc.scale.setScalar(150)}
 }else{W.tomber=()=>{};W.courber=()=>{}}
 const teintes=[0xc22a2f,0x2f6fb4,0x2f8f6a,0xe0a03a,0x7a3f8c,0xd0563c,0x3f7f8c,0xb5486a],place=new T.Matrix4(),local=new T.Matrix4(),couleur=new T.Color()
 const formes={
  bonnet:M=>{const c=0xffffff,b=0xf2e6d2,y=1.34;M.lathe(0,y+.045,.012,[[.262,0],[.296,.012],[.300,.062],[.286,.082],[.272,.100],[.262,.155],[.205,.232],[.110,.285],[.030,.302],[0,.303]],c,9,20,{sz:.98});M.lathe(0,y+.045,.012,[[.288,-.004],[.310,.010],[.318,.038],[.310,.070],[.288,.090]],b,9,20,{sz:.98});M.ball(0,y+.385,.012,.074,.068,.074,b,9,11,{bump:.16})},
  capuche:M=>{const y=1.34;M.lathe(0,y-.17,.02,[[.215,-.10],[.265,-.02],[.318,.10],[.325,.21],[.290,.33],[.190,.43],[.075,.485],[.02,.50]],0xffffff,9,16,{arc:PI*1.42,from:PI*.29,sz:1.05});M.lathe(0,y-.17,.02,[[.205,-.10],[.255,-.02],[.308,.10],[.315,.21],[.280,.33],[.180,.42]].reverse(),0x8a8078,9,16,{arc:PI*1.42,from:PI*.29,sz:1.05})},
  echarpe:M=>{const c=0xffffff,f=0xb9aca0;M.lathe(0,.995,0,[[.118,-.030],[.186,-.026],[.216,.004],[.220,.040],[.198,.078],[.128,.096]],c,9,17,{sz:.96});M.ball(.088,.985,-.205,.054,.050,.046,c,9,10)
   for(const [x,y,z,ry,rx,rz,l] of [[.158,.852,-.238,-.50,.05,.15,.27],[.080,.826,-.266,-.14,.10,.05,.33]])M.at(x,y,z,ry,()=>{craft.planche(M,0,0,0,.100,l,.030,c,9,{r:.026,b:.012,k:1});for(const v of [-.30,-.40])craft.planche(M,0,l*v,-.001,.104,.020,.034,f,9,{r:.006,b:.005,k:1})},{rx,rz})},
  parapluie:M=>{
   const n=8,R9=.66;M.at(.30,.50,-.10,0,()=>{M.cyl(0,.62,0,.013,.013,1.52,0x8a5a34,3,6);M.ball(0,-.15,0,.026,.026,.026,0xb9803a,0,7);M.cyl(0,1.43,0,.006,.012,.10,0xb9803a,0,5);const P=[[.02,1.385],[R9*.40,1.335],[R9*.76,1.205],[R9,1.030]];for(const f of [1,-1])for(let i=0;i<n;i++){const a9=i*tau/n,b9=(i+1)*tau/n;M.color(f>0?(i%2?0xffffff:0xe6dcc8):0x9a8f84);const o=M.n;P.forEach(([r,y],j)=>{for(const u of [0,.5,1]){const h=mix(a9,b9,u),k=u===.5?.955:1,yy=y-(u===.5?.012*j:0);M.vert(sin(h)*r*k,yy-(f<0?.006:0),-cos(h)*r*k,f*sin(h)*.5,f,-f*cos(h)*.5,h*r,r,9,0,0,1)}});for(let j=0;j<3;j++)for(let u=0;u<2;u++){const q=o+j*3+u,p=q+3;f>0?(M.tri(q,p,q+1),M.tri(q+1,p,p+1)):(M.tri(q,q+1,p),M.tri(q+1,p+1,p))}}for(let i=0;i<n;i++){const h=i*tau/n;M.ball(sin(h)*R9,1.026,-cos(h)*R9,.012,.012,.012,0xb9803a,0,4)}})}}
 const maille={},prendre=k=>maille[k]??=(()=>{const M=new Mason();formes[k](M);return M.geometry()})()
 let tissu=null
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
  for(const [m,q,c,C] of [[W.coiffes,i,ci,C9],[W.etoffes,j,cj,E9]]){m.count=q;m.visible=q>0;if(q){m.instanceMatrix.needsUpdate=true;if(C&&m.suite14!==c){m.suite14=c;C.needsUpdate=true}}}
 }
 const tete12=n=>n.nue12??=!n.spec?.hat
 const libre12js=n=>clearView(n.x,n.z,3.4)
 if(typeof poser==='function'){const p0=poser;poser=function(n,d,v){const P9=n.port;if(n.pluie12)n.port={...P9,mdx:(P9?.mdx||0)-.06,mdy:(P9?.mdy||0)+.40,mdz:(P9?.mdz||0)-.18,cdx:.4};p0(n,d,v);n.port=P9}}
 ciel.commun.uEpais12={value:0};ciel.glsl=ciel.glsl.replace('uniform vec3 uSoleil,uBrume,uFond;','uniform vec3 uSoleil,uBrume,uFond;uniform float uEpais12;').replace('exp(-L*force*(.55+.75*bas))','exp(-L*(force*(.55+.75*bas)+uEpais12*exp(-max(0.,lieu.y)*.055)))')
 W.air=()=>{
  airs.uNue12.value=clamp((A.voile-.12)/.2)*(1-ease((A.voile-.55)/.3))*(1-(lens.night||0))*(1-A.brume);airs.uBrise.value=.55+A.vent*1.15
  ciel.commun.uEpais12.value=A.brume*.021+A.neige*.0035+A.pluie*.002
  if(!world.fog)return;const B=A.brume;if(roam.active&&!roomNow){if(!outside)return;const port=glide(12,30,here.x);world.fog.near=mix(30,mix(9,1,port),B)-6*A.neige;world.fog.far=mix(104,mix(58,30,port),B)*(1-.22*A.neige-.16*A.pluie)}
  else if(!roam.active&&(B>.02||A.neige>.02||A.pluie>.02)){world.fog.near=30-14*B-5*A.neige;world.fog.far=190-75*B-40*A.neige-28*A.pluie}
 }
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
const fete12={morceaux:[],posee:false,feux:[],halos:[],sapin:{x:10.0,z:71.98,h:7.5},glace:{r0:4.05,r1:8.35},etals:[],bonshommes:[],solides:[],portes:[]}
const corpsFete31=[[11,75.68,.11],[9.95,76.15,.3,.2,0]],enCorps31=L=>L.map(([x,z,w,d,h])=>d===undefined?{x,z,r:w,tall:false}:{x,z,w:w/2,d:d/2,c:cos(h),s:sin(h),tall:false})
Object.assign(craft,{
 lampion12(M,x,y,z,s,c,forme=0){M.at(x,y,z,x*7+z*3,()=>{
  const n=8,K=6,[l,h]=[[.150,.148],[.112,.180],[.168,.122]][forme],a=M.n;M.color(c)
  for(let j=0;j<K;j++){const b=mix(-1.14,1.14,j/(K-1)),v=cos(b),p=j%2?1:.955;for(let i=0;i<=n;i++){const t9=tau*i/n,o=sin(t9),k=-cos(t9);M.vert(o*l*v*p,h*sin(b),k*l*v*p,o*v,sin(b),k*v,i*.1,h*sin(b),0,0,-(.34+.30*v)*(j%2?1:.86),(.66+.42*v)*(j%2?1:.90))}}
  for(let j=0;j<K-1;j++)for(let i=0;i<n;i++){const q=a+j*(n+1)+i,b=q+n+1;M.tri(q,b,q+1);M.tri(q+1,b,b+1)}
  const e=h*.909;M.lathe(0,e,0,[[l*.50,-.016],[l*.44,.018],[.014,.030]],0x8a5a30,0,7);M.lathe(0,-e,0,[[.012,-.030],[l*.44,-.016],[l*.50,.014]],0x8a5a30,0,7);M.lathe(0,-e-.135,0,[[.020,0],[.027,.050],[.010,.110]],0xffc545,0,5)},{s})},
 guirlande12(M,a,b,{creux=.9,n=9,s=1,tons=[0xe8483f,0xf6b944,0x2f9a6a,0xf08a3c,0x3f7fc4,0xd8569a],decale=0}={}){
  const P=u=>[mix(a[0],b[0],u),mix(a[1],b[1],u)-creux*4*u*(1-u),mix(a[2],b[2],u)],K=max(8,n*2);M.strand(Array.from({length:K+1},(_,i)=>P(i/K)),()=>.011,0x3a2a22,0,4)
  for(let i=0;i<n;i++){const [x,y,z]=P((i+.5)/n);craft.lampion12(M,x,y-.24*s,z,s,tons[(i+decale)%tons.length],(i+decale)%3);const p=M.point(x,y-.24*s,z);fete12.feux.push([p.x,p.y,p.z,.34*s]);fete12.halos.push([p.x,p.y,p.z,.95*s,tons[(i+decale)%tons.length]])}},
 houx12(M,x,y,z,s,rz=0,n=3,baies=3){M.at(x,y,z,0,()=>{for(let i=0;i<n;i++){const h=(i-(n-1)/2)*.95,L=.17,c=i%2?0x2f6b3a:0x245a34;M.at(0,0,0,0,()=>{const B=baies<3?[[0,0],[.044,.04],[.026,.07],[.050,.10],[0,L]]:[[0,0],[.042,.03],[.026,.055],[.052,.085],[.028,.108],[.034,.14],[0,L]];M.sheet([...B.map(([u,v])=>[u,v,-.012-.10*u]),...B.slice(1,-1).reverse().map(([u,v])=>[-u,v,-.012-.10*u])].reverse(),c,0,{single:true})},{rz:-h})}for(const [u,v] of [[-.022,.012],[.022,.008],[0,-.024]].slice(0,baies))M.ball(u,v,-.03,.021,.021,.021,0xd42a2a,0,baies<3?4:6)},{s,rz})},
 couronne12(M,x,y,z,s=1){M.at(x,y,z-.045,0,()=>{const R=.205,L=[...Array(15)].map((_,i)=>{const a=PI+tau*i/14;return [sin(a)*R,cos(a)*R,0]});craft.sapinette(M,L,{r:.058,pas:.066,baies:3,cotes:5,rond:5,graine:(abs(x*31+y*17)|0)+3});craft.noeud(M,0,-R-.005,-.066,1.18,0xd8322f,6)},{s})},
 bonhomme12(M,x,z,ry,s,{coiffe='heaume',c=0xc22a2f,c2=0xf6ead0}={}){M.at(x,ground(x,z),z,ry,()=>{const B=0xe9eef6,g=.008;
  M.ball(0,.33,0,.47,.40,.46,B,0,24,{bump:.016,glow:g});M.ball(0,.90,0,.345,.315,.34,B,0,22,{bump:.014,glow:g});M.ball(0,1.385,0,.268,.26,.262,B,0,20,{bump:.010,glow:g});M.lathe(0,-.03,0,[[.66,0],[.635,.045],[.57,.085],[.48,.12],[.38,.16]],B,0,24,{glow:g})
  for(const f of [-1,1])M.ball(f*.090,1.438,-.236,.034,.043,.024,0x1f1a1e,0,12,{glow:.004});for(let i=0;i<5;i++){const a=(i-2)*.34;M.ball(sin(a)*.122,1.315-.030*cos(a)+.022*a*a,-.250+.014*a*a,.018,.018,.014,0x1f1a1e,0,8,{glow:.004})}
  M.lathe(0,1.385,-.235,[[.040,0],[.036,.05],[.021,.16],[.008,.245],[0,.262]],0xe8842c,0,11,{rx:-PI/2-.06});for(const [y,q] of [[1.03,.326],[.90,.336],[.77,.325]])M.ball(0,y,-q-.006,.032,.032,.022,0x2a2226,0,11,{glow:.004})
  for(const f of [-1,1]){M.strand([[f*.29,.98,0],[f*.52,1.10,-.05],[f*.70,1.30,-.08]],u=>.030-.011*u,0x6a4a33,3,7);for(const [u,v] of [[.62,1.36],[.78,1.32]])M.strand([[f*.62,1.21,-.07],[f*u,v,-.10-(u-.6)*.2]],()=>.014,0x6a4a33,3,6)}
  M.lathe(0,1.135,0,[[.205,-.02],[.262,-.005],[.275,.035],[.262,.075],[.20,.09]],c,9,22);for(const [u,y,l,rz,k] of [[.172,.945,.38,.20,c2],[.090,.972,.37,.06,c]])M.at(u,y,-.346+(u-.090)*.5,-.28,()=>{craft.planche(M,0,0,0,.115,l,.036,k,9,{r:.030,b:.014,k:2});for(const v of [-.32,-.40])craft.planche(M,0,l*v,-.002,.119,.022,.040,k===c?c2:c,9,{r:.006,b:.005})},{rz,rx:.10})
  if(coiffe==='heaume'){const f=0x9fb2cc;M.lathe(0,1.47,0,[[.272,0],[.285,.02],[.272,.05],[.255,.13],[.19,.235],[.08,.29],[0,.30]],f,0,22,{glow:.004});M.lathe(0,1.49,0,[[.280,-.018],[.300,.004],[.280,.026]],0xf5ab39,0,22,{glow:.004});craft.planche(M,0,1.455,-.290,.044,.17,.026,0xf5ab39,0,{r:.012,b:.008});M.ball(0,1.775,0,.118,.040,.118,B,0,14,{glow:g});for(let i=0;i<7;i++){const a=-.9+i*.3;M.strand([[0,1.77+.03*cos(a),.02+a*.10],[0,1.93+.05*cos(a),.07+a*.17]],u=>.03*(1-.5*u),i%2?c:c2,9,4,{flat:.5})}}
  else if(coiffe==='seau')M.at(0,1.585,0,.2,()=>{M.lathe(0,0,0,[[.215,0],[.17,.27],[0,.275]],0xb06a3a,3,20);for(const y of [.04,.22])M.lathe(0,y,0,[[.21-.165*y/.27*.27,-.012],[.219-.165*y/.27*.27,0],[.21-.165*y/.27*.27,.012]],iron,0,20)},{rz:.16})
  else{M.lathe(0,1.50,0,[[.258,0],[.283,.02],[.283,.075],[.255,.09],[.235,.17],[.15,.27],[.06,.315],[0,.32]],c,9,22);M.lathe(0,1.50,0,[[.27,-.004],[.292,.02],[.292,.07],[.268,.092]],c2,9,22);M.ball(0,1.85,0,.062,.058,.062,c2,9,13,{bump:.2})}
 },{s});fete12.bonshommes.push({x,z,h:ry,s});fete12.solides.push({x,z,r:.42*s,tall:false},...[-1,1].map(f=>({x:x+f*.62*s*cos(ry),z:z-f*.62*s*sin(ry),r:.17*s,tall:false})))}
})
Object.assign(craft,{
 peau31(M,f,n,rangs,layer=0,{glow=0,grosseur=1}={}){const e=.004,J=rangs-1,G=M.n;M.demi=0
  for(let j=0;j<=J;j++)for(let i=0;i<=n;i++){const h=tau*(i%n)/n,[p,c,k=1]=f(h,j/J),a=f(h+e,j/J)[0],b=f(h-e,j/J)[0],u=f(h,min(1,j/J+e))[0],d=f(h,max(0,j/J-e))[0],U=[a[0]-b[0],a[1]-b[1],a[2]-b[2]],V=[u[0]-d[0],u[1]-d[1],u[2]-d[2]];M.color(c);M.vert(...p,V[1]*U[2]-V[2]*U[1],V[2]*U[0]-V[0]*U[2],V[0]*U[1]-V[1]*U[0],tau*i/n*1.6*grosseur,p[1]*grosseur,layer,0,glow,k)}
  for(let j=0;j<J;j++)for(let i=0;i<n;i++){const a=G+j*(n+1)+i,b=a+n+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}return M},
 paquet31(M,x,z,ry,w,h,d,c,c2,sol=0){return M.at(x,sol,z,ry,()=>{if(M.gros9){M.box(0,h/2,0,w,h,d,c,9);M.box(0,h/2+.006,0,w*.20,h+.014,d+.022,c2,9);M.box(0,h/2+.006,0,w+.022,h+.012,d*.20,c2,9);M.ball(0,h+.05,0,w*.26,.055,w*.13,c2,8,8);return}craft.planche(M,0,h/2,0,w,h,d,c,9,{r:.045,b:.035,k:2});craft.planche(M,0,h/2+.006,0,w*.20,h+.014,d+.022,c2,9,{r:.012,b:.008});craft.planche(M,0,h/2+.006,0,w+.022,h+.012,d*.20,c2,9,{r:.012,b:.008});M.at(0,h+.035,0,0,()=>craft.noeud(M,0,0,0,w*1.5,c2,8),{rx:-PI/2+.5})})},
 grandSapin12(M,x,z,h,{l=1.96,rang=null}={}){const reste=rang===null||rang<0;M.at(x,ground(x,z),z,.6,()=>{
  const loin=!!M.gros9,N=5,vert=0x2f8a60,sombre=0x184a38,clair=0x5cb482,neige=0xf2f6fc,net=.004,ease9=q=>q*q*(3-2*q)
  if(reste){M.lathe(0,0,0,[[.34,-.05],[.27,.10],[.24,.34],[.22,1.5]],0x7a5a42,grain.ecaille,11,{fade:.7})
   M.lathe(0,0,0,[[.56,0],[.68,.20],[.72,.38],[.70,.55],[.63,.56]],0x8a5632,3,18);for(const [y,r] of [[.12,.64],[.43,.725]])M.lathe(0,y,0,[[r-.01,-.045],[r+.035,-.02],[r+.035,.02],[r-.01,.045]],iron,0,18);M.ball(0,.50,0,.64,.13,.64,neige,0,14)}
  const jupe=i=>{const t=i/(N-1);return {R:l*mix(1,.31,t**.95),y:h*mix(.152,.765,t**.97),H:h*mix(.285,.245,t),m:9-i,a:i*.41}}
  const coque=(J,a)=>abs(cos((a+J.a)*J.m/2))**.72
  const peau=(J,t,a)=>{const f=coque(J,a);if(t>=0){const s=max(0,1-t),w=ease9(clamp((s-.25)/.75)),r=J.R*(.10+.90*s)*(1-.17*(1-f)*w);return [sin(a)*r,J.y+J.H*(.60*t+.40*sqrt(max(0,1-s**2.6))-.13*f*w),-cos(a)*r]}
   const b=peau(J,0,a),q=min(1,-t)*PI*.72,d=max(0,-t-1)*2,r=hypot(b[0],b[2])-J.R*(.13*(1-cos(q))+.25*d);return [sin(a)*r,b[1]-J.H*(.11*(.55+.45*f)*sin(q)-.04*d),-cos(a)*r]}
  const avant=(J,t,a,e)=>{const p=peau(J,t,a),u=peau(J,t+.02,a),d=peau(J,t-.02,a),r=hypot(p[0],p[2])||1,dr=hypot(u[0],u[2])-hypot(d[0],d[2]),dy=u[1]-d[1],n=hypot(dr,dy)||1;return [p[0]+p[0]/r*dy/n*e,p[1]-dr/n*e,p[2]+p[2]/r*dy/n*e]}
  const suit=(T,v)=>{const q=v*(T.length-1),k=min(T.length-2,floor(q));return mix(T[k],T[k+1],q-k)}
  for(let i=0;i<N;i++){if(rang!==null&&rang!==i)continue;const J=jupe(i),dernier=i===N-1,T9=loin?[-1.5,-.8,-.2,.07,.24,.95]:[-1.5,-1,-.66,-.33,0,.06,.13,.28,.95]
   craft.peau31(M,(h9,v)=>{const a=h9-J.a,t=suit(T9,v),f=coque(J,a),b=clamp(-t),pli=1-.42*(1-f)*(1-b*.5);return [peau(J,t,a),t<0?mixColor(vert,sombre,b*.9):mixColor(clair,vert,clamp(t*9)*.75+.25*(1-f)),mix(1,.46,b)*pli]},J.m*(loin?4:8),T9.length,grain.feuille,{grosseur:1.75,glow:net})
   const E=.085*(.68+.32*J.R/l),L9=[...loin?[[-.024,-.1],[-.012,.95]]:[[-.006,-.30],[-.030,.30],[-.026,.78],[.012,1]],[.15,1],...dernier?[[.34,.95],[.58,.85],[.82,.6]]:[[.42,.8]]],O9=L9.map(q=>q[1]),D9=L9.map(q=>q[0])
   craft.peau31(M,(h9,v)=>{const a=h9-J.a,c=.5+.5*cos(h9*J.m),e=.190-.062*c**.8+.012*sin(h9*3+i*2.1)+.014*sin(h9*J.m*2+i*1.3),o=suit(O9,v);return [avant(J,min(.985,e+suit(D9,v)),a,E*o),o<.3?0xcfdcf0:neige,o<0?.72:1]},J.m*(loin?6:12),L9.length,0,{glow:.008})
   const P9=[];const Q9=loin?4:8;for(let k=0;k<=J.m*Q9;k++){const u=(k%Q9)/Q9,h9=(k/Q9+.5)*tau/J.m;P9.push(avant(J,mix(.075,.022,sin(PI*u)),h9-J.a,.024))}M.strand(P9,()=>.025,0xffc545,0,loin?3:5,{glow:net})
   for(let k=0;k<J.m;k++){const a=(k+.5)*tau/J.m-J.a,p=avant(J,.03,a,.055),q=mix(.066,.050,i/(N-1)),c=[0xffb93a,0xff7f3a,0xffd05a,0xff5f4a,0xffe08a][(k+i*2)%5];M.ball(p[0],p[1]-q*1.15,p[2],q,q*1.4,q,c,0,loin?5:7,{glow:-.5});if(!loin)M.lathe(p[0],p[1]+q*.05,p[2],[[q*.62,-q*.35],[q*.66,q*.30],[q*.30,q*.55]],0xc98f2e,0,6,{glow:net});const w=M.point(p[0]*1.02,p[1]-q,p[2]*1.02);fete12.halos.push([w.x,w.y,w.z,.40,0xffc36a])}
   const tons=[0xd02a30,0x2f78c0,0xffc338,0x8a3a9c,0xd02a30,0x2f9f76]
   for(let k=0;k<J.m-J.m%2;k+=2){const a=k*tau/J.m-J.a,q=mix(.215,.130,i/(N-1)),p=avant(J,-.06,a,q*.88),y=p[1]-q*.20,c=tons[(k/2+i*2)%6],d=a+.42
    M.ball(p[0],y,p[2],q,q*.98,q,c,0,loin?18:14,{glow:net});M.lathe(p[0],y+q*.90,p[2],[[q*.31,-.014],[q*.31,.036],[q*.18,.056]],0xe2a53a,0,9,{glow:net});if(!loin)M.ball(p[0]+sin(d)*q*.70,y+q*.55,p[2]-cos(d)*q*.70,q*.20,q*.20,q*.20,mixColor(c,0xffffff,.80),0,7,{glow:net})}}
  if(!reste)return
  const Y=h*.985;M.cyl(0,Y-.06,0,.035,.045,.44,brass,0,9);M.at(0,h+.44,0,.5,()=>{const n9=loin?10:30,P=[...Array(n9)].map((_,i)=>{const a9=i*tau/n9,r=mix(.325,.64,(.5+.5*cos(a9*5))**1.35);return [sin(a9)*r,cos(a9)*r]});for(const f of [-1,1])for(const [k0,z0,k1,z1,c] of [[1,0,.88,.10,0xf09a26],[.88,.10,.60,.175,0xffb52e],[.60,.175,.28,.215,0xffc544],[.28,.215,0,.225,0xffd05a]])for(let i=0;i<n9;i++){const p=P[i],q=P[(i+1)%n9],T9=[[p[0]*k0,p[1]*k0,f*z0],[q[0]*k0,q[1]*k0,f*z0],[q[0]*k1,q[1]*k1,f*z1],[p[0]*k1,p[1]*k1,f*z1]];if(!k1)T9.pop();M.sheet(f<0?T9:T9.reverse(),c,0,{single:true,glow:-.52})}})
  for(const [a,r,ry,w,h9,d,c,c2] of [[.2,1.34,.35,.56,.42,.46,0xc9322f,0xf6e6c0],[1.05,1.30,-.5,.42,.54,.40,0x2f78b8,0xf0b93a],[2.35,1.36,.2,.58,.36,.48,0xf0b93a,0xc9322f],[3.6,1.30,.9,.44,.46,.44,0x2f8f6a,0xf6e6c0],[4.55,1.36,-.2,.52,.34,.50,0x8a3a9c,0xf0b93a],[5.45,1.30,.6,.40,.52,.38,0xf3ead8,0xc9322f]])craft.paquet31(M,sin(a)*r,cos(a)*r,ry,w,h9,d,c,c2,0)
  for(let i=0;i<7;i++){const J=jupe(min(N-1,i)),p=peau(J,0,i*2.6),w=M.point(...p);fete12.feux.push([w.x,w.y,w.z,.55*(1-(.06+i*.14)*.5)])}const p=M.point(0,h+.4,0);fete12.feux.push([p.x,4,p.z,.8]);fete12.halos.push([p.x,p.y,p.z,2.1,0xffc85a])
 });if(reste)fete12.solides.push({x,z,r:2.24,tall:true,view:2.35})},
 orge12(M,x,y,z,s,rz=0,c=0xd42f35){M.at(x,y,z,0,()=>{const P=[];for(let i=0;i<=4;i++)P.push([0,.15*i/4,0]);for(let i=1;i<=4;i++){const a9=PI*i/4;P.push([.042-.042*cos(a9),.15+.042*sin(a9),0])}for(let i=0;i<P.length-1;i++)M.strand([P[i],P[i+1]],()=>.013,i%2?c:0xfaf3e8,0,4)},{s,rz})},
 epice12(M,x,y,z,s,rz=0,forme='bonhomme'){M.at(x,y,z,0,()=>{const c=0xa9652f,b=0xfff6e6
  if(forme==='coeur'||forme==='simple'){const P=[],k9=12;for(let i=0;i<k9;i++){const a9=tau*i/k9;P.push([.056*1.18*sin(a9)**3,.05*(.8125*cos(a9)-.3125*cos(2*a9)-.125*cos(3*a9)-.0625*cos(4*a9))*1.35,0])}for(const [k,q,d] of [[1,c,0],[.80,0xc9803f,-.004]])M.sheet(P.map(([u,v])=>[u*k,v*k,-.012+d]),q,0,{single:true});if(forme==='coeur')M.sheet(P.map(([u,v])=>[u,v,.006]).reverse(),0x7a4520,0,{single:true});for(let i=0;i<k9;i++){const [u,v]=P[i],[u1,v1]=P[(i+1)%k9];M.sheet([[u,v,-.012],[u1,v1,-.012],[u1,v1,.006],[u,v,.006]],c,0,{single:true});if(i%2===0)M.lathe(u*.88,v*.88,-.014,[[0,-.0055],[.0060,0],[0,.0055]],b,0,3)}}
  else{M.ball(0,.105,0,.034,.034,.012,c,0,8);M.ball(0,.045,0,.032,.042,.012,c,0,7);for(const f of [-1,1]){M.ball(f*.040,.062,0,.030,.015,.011,c,0,5,{rz:-f*.35});M.ball(f*.021,-.002,0,.016,.034,.011,c,0,5,{rz:f*.22});M.ball(f*.012,.112,-.012,.004,.004,.003,b,0,4)}for(const v of [.062,.044,.026])M.ball(0,v,-.013,.0045,.0045,.003,[0xd42f35,b,0x2f8f6a][v*100%3|0],0,4);M.strand([[-.014,.095,-.0125],[0,.090,-.014],[.014,.095,-.0125]],()=>.0025,b,0,3)}
 },{s,rz})}
})
const allures12={epices:{c:[0xc8373a,0xfff3dc],bois:0x9c6338},marrons:{c:[0x2f7a55,0xfff3dc],bois:0x8f5c36},chaud:{c:[0x8a3a63,0xffe3b0],bois:0x955f3a}}
const coeur12=(s,n=18)=>[...Array(n)].map((_,i)=>{const a=tau*i/n;return [s*1.12*sin(a)**3,s*(.8125*cos(a)-.3125*cos(2*a)-.125*cos(3*a)-.0625*cos(4*a))*1.12]})
const feuilleMarron12=(l,w,n=6)=>{const L=[];for(const s of [1,-1])for(let i=0;i<n*2;i++){const q=s>0?i/(n*2):1-i/(n*2),r=w*sin(PI*min(1,q*.96+.02))**.8*(i%2?1:.80);L.push([s*r,l*q])}return L}
const tas12=(M,y,s,anneaux,o={})=>{let k=0;for(const [n,R,dy] of anneaux)for(let i=0;i<n;i++,k++){const a=(i+k*.13)/n*tau,l=k%4===2&&R>0;craft.chataigne(M,R*sin(a),y+dy+s*(l?.80:.60),-R*cos(a),s,{ry:-a,rx:l?1.25:R?-.34:0,rz:l?.3:0,n:8,talon:l,c:k%3?0x7a3a1c:0x8c4722,...o})}}
function brasero12(M){
 const fonte=0x413f4e,clair=0x5d5968,cuivre=0xb95d26,B=[[.10,.155],[.22,.165],[.315,.225],[.362,.325],[.360,.425],[.325,.520],[.315,.545]],R9=y=>{for(let i=1;i<B.length;i++)if(y<=B[i][1])return mix(B[i-1][0],B[i][0],(y-B[i-1][1])/(B[i][1]-B[i-1][1]));return .315}
 for(const a of [-1.05,1.05,PI])M.at(0,0,0,-a,()=>{M.strand([[0,.27,-.27],[0,.17,-.325],[0,.07,-.315]],u=>.056-.018*sin(PI*u*.8),fonte,0,9);M.ball(0,.036,-.325,.062,.040,.076,clair,0,10)})
 M.lathe(0,0,0,B,fonte,0,24);M.lathe(0,0,0,[[.312,.538],[.350,.536],[.378,.552],[.380,.578],[.352,.600],[.30,.600]],clair,0,24)
 const arche=(k,e,bas9=0)=>{const L=[],n=11;for(let i=0;i<=n;i++){const h=PI*(1-i/n),a=.46*k*cos(h),y=.325+.115*k*sin(h);L.push([a,y])}L.push([.46*k,.325-.085*k+bas9],[-.46*k,.325-.085*k+bas9]);return L.map(([a,y])=>{const r=R9(y)+e;return [sin(a)*r,y,-cos(a)*r]})}
 for(const [k,e,b,c,g] of [[1,.004,0,0x6a1a10,-.55]])M.sheet(arche(k,e,b),c,0,{single:true,glow:g});{const L=arche(1.04,.010);M.strand([...L,L[0],L[1]],()=>.026,clair,0,8)}
 const langue=(a,y,e,l,sens,c,g)=>{const r=R9(y+.05)+e;M.at(sin(a)*r,y,-cos(a)*r,-a,()=>{const P=[[.12,0],[.30,.10],[.35,.30],[.20,.48],[.25,.66],[.02,1],[-.10,.70],[-.27,.52],[-.34,.28],[-.24,.06]].map(([u,v])=>[u*l*sens,v*l,0]);M.sheet(sens>0?P.reverse():P,c,0,{single:true,glow:g})})}
 for(const [a,l,q] of [[-.25,.125,1],[.02,.185,-1],[.27,.115,1]]){langue(a,.252,.010,l,q,0xff7418,-1.05);langue(a,.250,.018,l*.58,q,0xffd650,-1.65)}
 for(let i=0;i<5;i++){const a=(i-2)*.180,y=.254+.010*(i%2),r=R9(y)+.016;M.ball(sin(a)*r,y,-cos(a)*r,.044,.030,.032,[0x6a2114,0xff8a2a,0x4a1c16,0xffa640,0x6a2114][i],0,8,{glow:[-.35,-1.2,-.2,-1.3,-.35][i]})}
 for(const a of [-1.25,-1.95,PI,1.95,1.25])M.at(0,0,0,-a,()=>M.at(0,.415,-R9(.415)-.004,0,()=>{M.lathe(0,0,0,[[.026,-.006],[.050,-.006],[.054,.006],[.040,.014],[.026,.008]],clair,0,12);M.disc(0,.005,0,.030,0xff8a2e,0,12,1,{glow:-1.2})},{rx:-PI/2}))
 M.lathe(0,0,0,[[.20,.602],[.345,.608],[.408,.640],[.445,.704],[.463,.712],[.474,.728],[.462,.744],[.440,.738],[.426,.716],[.388,.660],[.31,.648],[0,.646]],cuivre,0,26)
 M.at(0,0,0,-1.32,()=>{M.strand([[0,.700,-.440],[0,.722,-.53],[0,.742,-.62]],()=>.026,cuivre,0,9);M.strand([[0,.736,-.59],[0,.768,-.74],[0,.790,-.88]],u=>.028+.010*sin(PI*u),0xa9713f,3,10);M.ball(0,.793,-.895,.036,.036,.034,0xa9713f,3,10)})
 tas12(M,.648,.086,[[11,.300,0],[7,.172,.060],[3,.070,.128]],{n:10})
}
function sac12(M,x,z,ry){M.at(x,0,z,ry,()=>{M.lathe(0,0,0,[[.19,0],[.255,.035],[.285,.14],[.272,.27],[.240,.355],[.262,.375],[.282,.402],[.272,.432],[.238,.436],[.216,.405]],0xd2b27a,9,16,{sx:1.08})
 M.disc(0,.40,0,.225,0x5a2c18,0,14);tas12(M,.385,.062,[[9,.165,0],[5,.085,.045],[1,0,.085]],{fente:false,n:7});M.strand([[.03,.42,.06],[.09,.60,.11],[.13,.74,.15]],()=>.019,0xb98450,3,8);M.ball(.135,.755,.155,.030,.026,.030,0xb98450,3,9)})}
function bucher12(M,x,z,ry){M.at(x,0,z,ry,()=>{const r=.082,h=r*1.732;for(const [n,k] of [[3,0],[2,1],[1,2]])for(let i=0;i<n;i++)craft.buche(M,(i-(n-1)/2)*r*2.02,r+k*h,.012*((i+k)%2?1:-1),.34,r,PI/2,(i+k)%2?0x7a5238:0x6b462f);for(const s of [-1,1])M.cyl(s*(r*3.03+.022),.17,0,.024,.020,.36,0x8a5f3a,3,8)})}

function* etal12(M,x,z,phi,genre){
 const W=2.7,D=1.35,{c:[c1,c2],bois}=allures12[genre],clair=mixColor(bois,0xf2c890,.45),y0=ground(x,z),T9=.93,Zc=-D/2+.14,Zf=-D/2-.44
 const pose=fn=>M.at(x,y0,z,phi,fn),terre=(u,v)=>{const p=M.point(u,0,v);return ground(p.x,p.z)-y0}
 const toit=q=>2.575+.2256*(q+.655)
 pose(()=>{
  for(const s of [-1,1]){const X=s*(W/2-.07);for(const [d,h] of [[-D/2+.02,2.42],[D/2,2.72]]){const b=terre(X,d);M.lathe(X,b,d,[[.140,-.06],[.150,.015],[.142,.070],[.112,.100],[0,.100]],0xb7afa4,0,16);M.cyl(X,(b+.08+h)/2,d,.080,.068,h-b-.08,bois,3,14)
    M.strand([[X,h-.46,d],[X-s*.05,h-.25,d],[X-s*.17,h-.10,d],[X-s*.36,h-.035,d]],()=>.034,mixColor(bois,0x2a1810,.16),3,8)}
   M.strand([[X,toit(-D/2-.30)-.075,-D/2-.30],[X,toit(0)-.075,0],[X,toit(D/2+.24)-.075,D/2+.24]],()=>.044,bois,3,9)}
  for(const [d,h] of [[-D/2+.02,2.42],[D/2,2.72]]){M.cyl(0,h,d,.056,.056,W+.22,bois,3,12,{rz:PI/2});for(const s of [-1,1])M.ball(s*(W/2+.11),h,d,.030,.056,.056,clair,3,10)}
 });yield
 pose(()=>{const n=9,L=W/2+.26,w=2*L/n;for(let i=0;i<n;i++){const x0=-L+i*w,c=i%2?c1:c2,f=(k)=>(u,v)=>{const g=(1-(2*u-1)**2)**.75*k;let y,q,ny,nz;if(v<.60){q=mix(D/2+.30,Zf+.10,v/.60);y=toit(q);ny=.972;nz=-.234}else if(v<.82){const a=(v-.60)/.22*PI/2;q=Zf+.10-.105*sin(a);y=toit(Zf+.10)-.105*(1-cos(a));ny=cos(a);nz=-sin(a)}else{const e=(v-.82)/.18,b=2.185-.088*sqrt(max(0,1-(2*u-1)**2));q=Zf-.005;y=mix(toit(Zf+.10)-.105,b,e);ny=0;nz=-1}return [x0+u*w,y+ny*.045*g,q+nz*.045*g]}
   const rang=v=>v<.3?v*2:.6+(v-.3)/.7*.4;craft.nappe(M,(u,v)=>f(1)(u,rang(v)),5,10,c,9,{envers:0,mu:w,mv:2.6});craft.nappe(M,(u,v)=>f(0)(u,rang(v)),3,7,c,9,{endroit:false,envers:.55,mu:w,mv:2.6})}
  for(let i=0;i<=n;i++){const X=-L+i*w,y=2.145;M.lathe(X,y,Zf-.005,[[.006,.050],[.017,.034],[.017,.022]],0xd9a441,0,6);M.ball(X,y-.012,Zf-.005,.036,.040,.036,[0xffe2a0,0xffc46a,0xffd890][i%3],0,8,{glow:-1.75});if(i%2===0){const p=M.point(X,y-.012,Zf-.02);fete12.halos.push([p.x,p.y,p.z,.42,0xffc36a])}}
 });yield
 pose(()=>{
  for(let i=0;i<8;i++)craft.planche(M,mix(-W/2+.19,W/2-.19,i/7),.45,-D/2+.03,.326,.82,.075,i%2?bois:mixColor(bois,0xf2c890,.16),3,{r:.032,b:.018,fade:.72})
  for(const s of [-1,1])craft.planche(M,s*(W/2-.09),.45,.02,.075,.82,D*.66,mixColor(bois,0x2a1810,.10),3,{r:.032,b:.018,fade:.72});M.cyl(0,.055,-D/2-.03,.062,.062,W-.14,mixColor(bois,0x2a1810,.22),3,10,{rz:PI/2})
  craft.planche(M,0,T9-.045,-D/2+.15,W+.20,.09,.70,clair,3,{r:.10,b:.030,k:4,dessous:true});craft.planche(M,0,.50,.36,W-.30,.05,.34,bois,3,{r:.03,b:.015})
  craft.planche(M,0,.115,.47,W-.36,.23,.62,mixColor(bois,0x2a1810,.18),3,{r:.05,b:.02})
  const G=[];for(let i=0;i<=24;i++){const u=i/24;G.push([mix(-W/2+.10,W/2-.10,u),.785-.105*sin(PI*(u*3%1||(i===24?0:0))),-D/2-.085])}craft.sapinette(M,G,{r:.050,baies:6,graine:genre.length});for(let i=0;i<4;i++)craft.noeud(M,mix(-W/2+.10,W/2-.10,i/3),.785,-D/2-.150,.98,genre==='epices'?0xf0b43c:0xd8322f)
  craft.lampBody(M,-W/2+.40,2.0,-D/2+.02,.82);M.strand([[-W/2+.40,2.0+.36*.82,-D/2+.02],[-W/2+.40,2.38,-D/2+.02]],()=>.010,iron,0,5)
 });yield
 if(genre==='marrons'){
  if(typeof neige12==='object'){const c=cos(phi),s=sin(phi),lx=-.10,lz=-D/2-.55;neige12.secs.marrons=[x+lx*c+lz*s,z-lx*s+lz*c,3.1,2.1,phi,1.75,1]}
  pose(()=>{const lx=-.66,lz=-D/2-.66;M.at(lx,terre(lx,lz),lz,0,()=>brasero12(M));const p=M.point(lx,.7,lz),q=M.point(lx,.30,lz-.5);const h9=M.point(lx+.80,0,lz-.20);fete12.solides.push({x:p.x,z:p.z,r:.48,tall:false},{x:h9.x,z:h9.z,r:.16,tall:false});fete12.feux.push([p.x,p.y,p.z,.9],[q.x,q.y,q.z,1.1]);fete12.brasero=p;fete12.halos.push([q.x,q.y,q.z+0,.9,0xff8a3a])});yield
  pose(()=>{const z9=-D/2-.40;M.at(0,terre(.42,z9),0,0,()=>bucher12(M,.42,z9,0));M.at(0,terre(1.02,z9),0,0,()=>sac12(M,1.02,z9,.4));for(const [u,w] of [[.42,.30],[1.02,.28]]){const p=M.point(u,0,z9);fete12.solides.push({x:p.x,z:p.z,r:w,tall:false})}
   M.at(.18,T9,Zc,0,()=>{craft.planche(M,0,.125,0,.86,.030,.17,clair,3,{r:.03,b:.010});for(const s of [-1,1])craft.planche(M,s*.375,.055,0,.050,.112,.15,bois,3,{r:.02,b:.012});for(let i=0;i<4;i++){const X=-.255+i*.17;M.disc(X,.1412,0,.058,0x2a1810,0,12);craft.cornet(M,X,.018,0,1.12,0xfff3dc,i%2?c1:0xb5342f,{ry:i})}})
   M.at(.98,T9,Zc+.02,0,()=>{M.lathe(0,0,0,[[.11,0],[.13,.012],[.205,.075],[.235,.135],[.246,.142],[.238,.152],[.215,.140],[.17,.085],[0,.070]],0xa9713f,3,18);tas12(M,.070,.066,[[8,.145,.030],[4,.066,.085],[1,0,.135]])})
  })
 }else if(genre==='epices'){
  pose(()=>{
   for(let i=0;i<4;i++){const X=[-.64,-.36,.42,.78][i],y=1.90-.05*(i%2),z9=-D/2+.02;M.strand([[X,2.365,z9],[X,y+.13,z9]],()=>.008,0xd8322f,9,4);coeurGivre12(M,X,y,z9,.125,i%2?0x9a5426:0xb0682f)}
   M.at(-.86,T9,Zc,.22,()=>maisonEpices12(M))
   M.at(-.02,T9,Zc-.02,0,()=>{craft.planche(M,0,.018,0,.62,.036,.30,bois,3,{r:.05,b:.012});for(let i=0;i<3;i++)for(let k=0;k<4-i;k++)M.at((i-1)*.195+.006*(k%2),.036+k*.036,.01*(k%2),i+k,()=>{M.lathe(0,0,0,[[.070,0],[.086,.010],[.086,.024],[.070,.034],[0,.036]],k%2?0xa9652f:0xb9722f,12,16);M.lathe(0,0,0,[[.052,.033],[.060,.040],[.052,.043],[.046,.036]],0xfff6e6,0,16)})})
   M.at(.62,T9,Zc,0,()=>{M.lathe(0,0,0,[[.095,0],[.120,.014],[.128,.060],[.128,.165],[.108,.205],[.112,.222],[.098,.222],[.096,.200],[0,.150]],0xf6ead0,0,16);M.lathe(0,.085,0,[[.1285,0],[.1310,.006],[.1310,.040],[.1285,.046]],0xc8373a,0,16);for(let i=0;i<6;i++){const a=i*tau/6;craft.orge12(M,.055*sin(a),.120,.055*cos(a),1.55,-.22*sin(a),i%2?0xd42f35:0x2f8f6a)}})
   M.at(1.02,T9,Zc,0,()=>{M.lathe(0,0,0,[[.09,0],[.10,.010],[.165,.060],[.182,.100],[.170,.104],[.14,.066],[0,.052]],0xf6ead0,0,18);for(let i=0;i<9;i++){const a=i*2.4,q=i<6?.095:.035;M.ball(q*sin(a),i<6?.105:.150,q*cos(a),.045,.034,.045,[0xf0dcc0,0xc98a4a,0xe8a0b0][i%3],0,9)}})
   M.at(0,.36,-D/2-.022,0,()=>{M.lathe(0,0,0,[[.19,-.012],[.215,.006],[.205,.032],[.180,.038],[.170,.026],[0,.026]],clair,3,22);craft.galbe(M,coeur12(.115),[[.0,.026],[-.004,.040],[.012,.058]],0xb0682f,12,{bombe:.012})},{rx:-PI/2})
  })
 }else{
  pose(()=>{
   M.at(-.56,T9,Zc+.02,0,()=>{const cu=0xb9803a;craft.planche(M,0,.012,0,.66,.024,.52,0x8a8078,0,{r:.10,b:.008});for(const a of [0,2.09,4.19])M.at(0,0,0,a,()=>M.strand([[0,.024,-.235],[0,.10,-.225],[0,.135,-.18]],()=>.017,iron,0,7));M.lathe(0,.024,0,[[.12,0],[.165,.018],[.170,.034],[.150,.034],[0,.030]],iron,0,16);for(let i=0;i<9;i++){const a=i*2.4,q=.045+.012*i;M.ball(q*sin(a),.064,q*cos(a),.034,.024,.034,i%3?0xff8a2a:0x5a1c12,0,7,{glow:i%3?-1.15:-.25})}
    M.lathe(0,.115,0,[[.06,0],[.20,.022],[.285,.10],[.305,.20],[.285,.300],[.300,.318],[.318,.330],[.306,.346],[.280,.338],[.262,.300]],cu,0,24);M.disc(0,.415,0,.272,0x8a2433,0,22);for(let i=0;i<4;i++){const a=i*1.6+.4;M.at(.155*sin(a),.418,.155*cos(a),a,()=>{M.lathe(0,0,0,[[.066,0],[.064,.014],[.052,.017]],0xf08a2a,0,14);M.disc(0,.0165,0,.052,0xffc25a,0,14);for(let k=0;k<4;k++)M.box(0,.0175,0,.094,.003,.005,0xfff0c8,0,{ry:k*PI/4,skip:'ulrb'})})}
    for(const f of [-1,1])M.at(f*.312,.345,0,0,()=>M.lathe(0,0,0,[[.036,-.010],[.052,0],[.036,.010],[.028,0],[.036,-.010]],cu,0,14),{rz:PI/2});M.strand([[.08,.36,.02],[.17,.56,.05],[.25,.74,.09],[.285,.795,.10],[.31,.785,.11]],()=>.017,0x8a5632,3,8);fete12.vapeur=M.point(0,.50,0)})
   for(let i=0;i<6;i++)M.at(.10+(i%3)*.205,T9,Zc-.10+(i>2?.21:0),.4*i,()=>chope12(M,[0x9a4a34,0x5f8296,0xd9a04a][i%3],i===1||i===3))
   M.at(.94,T9,Zc+.01,0,()=>{M.lathe(0,0,0,[[.13,0],[.150,.012],[.185,.075],[.200,.120],[.212,.130],[.200,.140],[.180,.128],[0,.05]],0xc9964e,8,18);for(let i=0;i<8;i++){const a=i*tau/5.02,q=i<5?.105:i<7?.055:0;M.ball(q*sin(a),i<5?.130:i<7?.200:.21,q*cos(a),.066,.063,.066,i%2?0xf08a2a:0xf59b34,0,12);M.ball(q*sin(a),(i<5?.130:i<7?.200:.21)+.060,q*cos(a),.012,.007,.012,0x4a7a34,0,6)}})
   M.at(1.225,T9,Zc-.02,1.35,()=>{for(let i=0;i<5;i++)M.cyl(0,.020+(i>2?.034:0),(i>2?i-3.5:i-1)*.040,.019,.019,.26,i%2?0x8a4a22:0x9c5a2c,3,8,{rz:PI/2});M.lathe(0,.036,0,[[.060,-.016],[.066,0],[.060,.016]],0xd8322f,9,12,{rz:PI/2,sz:.7})})
   for(let i=0;i<4;i++){const X=-.10+i*.36,z9=-D/2+.02;M.strand([[X,2.37,z9],[X,2.28,z9],[X+.022,2.255,z9],[X+.03,2.28,z9]],()=>.008,iron,0,5);M.at(X+.026,2.145,z9,0,()=>chope12(M,[0x5f8296,0x9a4a34,0xd9a04a][i%3],false),{rz:-.10})}
   M.at(0,.36,-D/2-.022,0,()=>{M.lathe(0,0,0,[[.19,-.012],[.215,.006],[.205,.032],[.180,.038],[.170,.026],[0,.026]],clair,3,22);M.lathe(0,.026,0,[[.125,0],[.130,.016],[.115,.026]],0xf08a2a,0,20);M.disc(0,.051,0,.115,0xffc25a,0,20);for(let k=0;k<4;k++)M.box(0,.053,0,.21,.006,.012,0xfff0c8,0,{ry:k*PI/4,skip:'ulrb'});M.disc(0,.057,0,.018,0xfff0c8,0,10)},{rx:-PI/2})
  })
 }yield
 pose(()=>{const z9=-.60,y9=toit(z9)+.050;for(const s of [-1,1])M.cyl(s*.40,y9+.24,z9,.034,.030,.68,bois,3,10);craft.planche(M,0,y9+.030,z9,.98,.075,.30,clair,3,{r:.05,b:.022,dessous:true});craft.planche(M,0,y9+.35,z9+.085,.74,.56,.045,c2,11,{r:.03,b:.012})
  for(const s of [-1,1])M.at(s*.265,y9+.695,z9,0,()=>craft.planche(M,0,0,0,.66,.055,.42,s>0?c1:c1,11,{r:.045,b:.020,k:3,dessous:true}),{rz:-s*.52});M.cyl(0,y9+.850,z9,.040,.040,.46,clair,3,10,{rx:PI/2})
  M.at(0,y9+.070,z9-.045,0,()=>{
   if(genre==='marrons'){for(const s of [-1,1])M.at(s*.06,.09,.040,0,()=>craft.galbe(M,feuilleMarron12(.40,.095),[[0,0],[.010,.016]],s>0?0x6f9a3e:0x5a8a3a,0),{rx:-PI/2,rz:s*1.0});chataigneSculptee12(M,0,.170,.02,.225)}
   else if(genre==='epices')coeurGivre12(M,0,.265,-.01,.215,0xb0682f)
   else M.at(-.025,0,-.01,.55,()=>{chope12(M,0x9a4a34,true,2.7);for(const [u,h] of [[-.06,.14],[.05,.18]])M.strand([...Array(6)].map((_,i)=>[u+.028*sin(i*1.35+u*20),.350+h*i/5,0]),v=>.022*(1-v*.75),0xfaf4ea,0,6)})
  })
 });yield
 pose(()=>{const p=M.point(0,0,-.07),s9=M.point(0,0,.47),v9=M.point(0,0,-1.42);fete12.solides.push({x:p.x,z:p.z,w:W/2+.12,d:.83,c:cos(phi),s:sin(phi),tall:false},{x:p.x,z:p.z,w:1.62,d:1.22,c:cos(phi),s:sin(phi),y0:2.04,y1:3.5,toile:true});for(const s of [-1,1]){const q=M.point(s*(W/2-.07),0,D/2);fete12.solides.push({x:q.x,z:q.z,r:.13,tall:true})};fete12.etals.push({genre,x,z,phi,marchand:s9,client:v9});const q=M.point(0,1.9,-D/2-.3);fete12.feux.push([q.x,q.y,q.z,1.0])})
}
const coeurGivre12=(M,x,y,z,s,c)=>M.at(x,y,z,0,()=>{const e=s*.20,P=coeur12(s);craft.galbe(M,P,[[s*.10,-e],[0,-e*.45],[0,e*.45],[s*.10,e]],c,12,{dessous:true,bombe:e*.30});const Q=coeur12(s*.80,s>.2?30:20);Q.push(Q[0]);M.strand(Q.map(([u,v])=>[u,e*1.12,v]),()=>s*.050,0xfff6e6,0,s>.2?6:4);for(const [u,v,t] of [[-.30,.26,0xd8322f],[.30,.26,0x2f8f6a],[0,-.20,0xf0b43c]])M.ball(u*s,e*1.25,v*s,s*.10,s*.07,s*.10,t,0,s>.2?10:7)},{rx:-PI/2})
const chataigneSculptee12=(M,x,y,z,s)=>M.at(x,y,z,0,()=>{const D=[[.55,-.58],[.86,-.42],[1,-.10],[.97,.22],[.80,.52],[.50,.78],[.20,.96],[.06,1.10]],P=[[0,-.60],...D,[0,1.15],...D.slice().reverse().map(([u,v])=>[-u,v])].map(([u,v])=>[u*s,v*s]),B=[[0,-.60],[.55,-.58],[.86,-.42],[.95,-.26],[.60,-.31],[0,-.36],[-.60,-.31],[-.95,-.26],[-.86,-.42],[-.55,-.58]].map(([u,v])=>[u*s,v*s])
 craft.galbe(M,P,[[0,0],[0,s*.26],[s*.05,s*.36],[s*.14,s*.42]],0x7a3a1c,0,{bombe:s*.05});craft.galbe(M,B,[[-s*.012,0],[-s*.012,s*.36],[s*.03,s*.43]],0xe0b981,0,{bombe:s*.01})
 for(const t of [-.75,.75]){const L=[];for(let i=0;i<=6;i++){const v=(i/6-.5)*.80;L.push([sin(t)*v*s,s*.455,(.30+cos(t)*v)*s])}M.strand(L,u=>s*(.012+.075*sin(PI*u)),0xffe6a8,0,6)}M.ball(-s*.60,s*.41,s*.28,s*.085,s*.03,s*.20,0xc98a5a,0,10,{ry:.35})},{rx:-PI/2})
function chope12(M,c,pleine,s=1){const n=s>2?22:14;M.at(0,0,0,0,()=>{M.lathe(0,0,0,[[.050,0],[.066,.012],[.070,.050],[.066,.106],[.072,.118],[.064,.124],[.055,.106]],c,0,n);M.strand([[.062,.094,0],[.098,.092,0],[.112,.064,0],[.096,.036,0],[.066,.032,0]],()=>.0115,c,0,s>2?9:6);M.lathe(0,.030,0,[[.0695,0],[.0725,.006],[.0695,.012]],mixColor(c,0xffffff,.35),0,n);M.disc(0,pleine?.106:.040,0,.057,pleine?0x8a2433:mixColor(c,0x1a0c08,.55),0,n);if(pleine){M.lathe(.012,.107,.006,[[.034,0],[.033,.008],[.026,.010]],0xf08a2a,0,10);M.disc(.012,.1165,.006,.026,0xffc25a,0,10)}},{s})}
function maisonEpices12(M){const c=0xb0682f,g=0xfff8ea;M.lathe(0,0,0,[[.24,0],[.29,.010],[.31,.024],[.29,.028],[0,.022]],0xf6ead0,0,22);M.at(0,.024,0,0,()=>{
  craft.planche(M,0,.085,0,.34,.17,.26,c,12,{r:.018,b:.010});for(const s of [-1,1])M.sheet(s<0?[[-.17,.165,-.131],[0,.305,-.131],[.17,.165,-.131]]:[[-.17,.165,.131],[.17,.165,.131],[0,.305,.131]],c,12,{single:true})
  for(const s of [-1,1])M.at(s*.105,.245,0,0,()=>{craft.planche(M,0,0,0,.285,.030,.32,0x8c4a22,12,{r:.02,b:.010});craft.planche(M,0,.022,0,.275,.022,.31,g,0,{r:.05,b:.010,k:3});for(let i=0;i<4;i++)M.ball(s*.128,.008-.010*(i%2),-.12+i*.08,.022,.026,.030,g,0,8)},{rz:-s*.69})
  M.ball(0,.330,0,.030,.026,.165,g,0,10);M.at(0,.024,-.133,0,()=>{craft.galbe(M,[[-.042,0],[.042,0],[.042,.075],[.030,.103],[0,.115],[-.030,.103],[-.042,.075]],[[0,0],[.004,.012]],0x6a3216,12);M.ball(.022,.016,.05,.007,.007,.007,0xf0b43c,0,6)},{rx:-PI/2})
  for(const s of [-1,1]){M.ball(s*.105,.098,-.131,.030,.030,.012,0xffd98a,0,10,{glow:-.7});M.strand([...Array(13)].map((_,i)=>[s*.105+.034*sin(i*tau/12),.098+.034*cos(i*tau/12),-.137]),()=>.0055,g,0,5)}
  for(let i=0;i<5;i++)M.ball(-.136+i*.068,.178+(i===2?.076:i%2?.042:0),-.140,.015,.015,.010,[0xd8322f,0xf0b43c,0x2f8f6a,0xf0b43c,0xd8322f][i],0,8)
  for(const [u,v] of [[-.21,-.14],[.20,-.16],[.22,.10]])M.lathe(u,.0,v,[[.045,0],[.034,.045],[.040,.046],[.022,.090],[.027,.091],[0,.140]],0x3f8f5c,0,10)})}

const glacon12=(M,x,y,z,l,r)=>{M.lathe(x,y-l,z,[[0,0],[r*.52,l*.46],[r*1.15,l]],0xffffff,0,4)}
function glaces12(M){
 const J=puits.jet,r=dice(1224),Z=square.z,vole=u=>{const t9=u*J.T1;return [square.x,J.y0+J.vy*t9-J.g/2*t9*t9,Z+J.z0-J.vh*t9]},L=[];for(let i=0;i<=22;i++){const p=vole(i/22);p[0]+=.010*sin(i*1.9);L.push(p)}M.strand(L,u=>.034+.014*sin(u*31)+.010*sin(u*13+1)+.030*ease((u-.72)/.28),0xffffff,0,8)
 for(let i=2;i<20;i++){const p=vole(i/22);glacon12(M,p[0]+r(-.02,.02),p[1]+.01,p[2],r(.08,.30)*(1-abs(i-9)/16),r(.014,.026))}
 const c=vole(1);for(let i=0;i<13;i++){const a=i*2.4,q=.05+.018*i,h=r(.10,.34)*(1-i/18);M.lathe(c[0]+sin(a)*q,puits.eau,c[2]+cos(a)*q,[[.045,0],[.026,h*.55],[0,h]],0xffffff,0,5,{rx:cos(a)*.3,rz:-sin(a)*.3})}
 for(let i=0;i<58;i++){const a=tau*i/58+r(-.03,.03);glacon12(M,square.x+sin(a)*2.86,.545,Z+cos(a)*2.86,r(.06,.26)*(.55+.45*sin(i*1.7)**2),r(.016,.030))}
 for(let i=0;i<20;i++){const a=tau*i/20+r(-.05,.05);glacon12(M,square.x+sin(a)*.70,1.245,Z+cos(a)*.70,r(.05,.20),r(.012,.022))}
 for(const e of fete12.etals)M.at(e.x,0,e.z,e.phi,()=>{for(let i=0;i<17;i++)if(r()<.72)glacon12(M,mix(-1.5,1.5,i/16)+r(-.04,.04),2.94,.968,r(.06,.20),r(.012,.020))})
}
{
 const F=fete12
 const porte=craft.door;craft.door=function(M,x,w,h,...q){if(M.s===1&&abs(M.m[5]-1)<.01)F.portes.push({m:[...M.m],x,w,h});return porte.call(this,M,x,w,h,...q)}
 const haut=(phi,y,e=-.15)=>{const p=spotAt(phi,.9+e);return [p.x,y,p.z]}
 F.plan=[
  ['sapin',function*(M){for(let rang=-1;rang<5;rang++){craft.grandSapin12(M,F.sapin.x,F.sapin.z,F.sapin.h,{rang});yield}},{x:F.sapin.x,z:F.sapin.z,ombre:true}],
  ['guirlandes',function*(M){const S=[F.sapin.x,F.sapin.h-.35,F.sapin.z]
   for(const [phi,y,n,c] of [[.50,5.7,6,.8],[1.16,5.0,4,.5],[1.97,5.1,8,1.3],[2.62,5.5,11,2.1],[-.17,6.2,7,1.2]])craft.guirlande12(M,S,haut(phi,y),{n,creux:c,decale:n});yield
   for(const [a9,b9,y,n,c] of [[2.62,-2.62,5.3,9,1.1],[-2.62,-1.97,5.0,5,.7],[-1.97,-1.16,5.0,7,1.0]])craft.guirlande12(M,haut(a9,y),haut(b9,y),{n,creux:c,decale:n+2})
   for(const [z,y] of [[39.2,4.5],[42.6,4.7],[45.9,4.4]]){const x=mid(z);craft.guirlande12(M,[x-3.35,y,z-.4],[x+3.35,y+.2,z+.4],{n:5,creux:.55,s:.95,decale:z|0})}yield
   const vu=new Set(),m0=M.m;for(const p of F.portes){M.m=p.m;const q=M.point(p.x,1,-.2),c=Math.round(q.x*2)+','+Math.round(q.z*2);if(vu.has(c)||q.x>18||q.x<-18||q.z<36||q.z>92)continue;vu.add(c);craft.couronne12(M,p.x,min(1.95,p.h*.70),-.135,p.w>1.4?1.15:.95)}M.m=m0}],
  ...[[-11.54,70.31,-1.44,'epices'],[-7.6,56.3,-2.52,'chaud'],[8.73,61.54,2.13,'marrons']].map(([x,z,phi,k])=>['etal-'+k,function*(M){yield* etal12(M,x,z,phi,k)},{x,z}]),
  ...[[-14.4,68.6,-1.25,1.05,{coiffe:'heaume',c:0xc22a2f}],[10.5,76.0,.42,.82,{coiffe:'bonnet',c:0x2f6fb4,c2:0xf6ead0}],[4.05,52.0,-2.7,.92,{coiffe:'seau',c:0x2f8f6a,c2:0xf0c04a}]].map(([x,z,ry,s,o],i)=>['bonhomme-'+i,function*(M){craft.bonhomme12(M,x,z,ry,s,o)},{x,z}]),
  ['etals',function*(M){
   if(typeof calendrier12==='object')calendrier12.bois?.(M)}]
 ]
 const glace=()=>new T.MeshPhongMaterial({color:0xb4d4e8,specular:0xffffff,shininess:110,emissive:0x1d3d56,emissiveIntensity:.55,transparent:true,opacity:.80})
 works.push(()=>{for(const m of basins){const q=m.material;if(!q?.uniforms?.uChute||q.uniforms.uGel12)continue;q.uniforms.uGel12=airs.uGel12;q.fragmentShader=q.fragmentShader.replace('uniform float uNight,uDusk;','uniform float uNight,uDusk,uGel12;').replace('col=mix(col,col*vec3(.20,.27,.46)',`if(uGel12>.003){float a9=bruit(q*1.7)*.6+bruit(q*4.3)*.4,f9=smoothstep(.030,.0,abs(bruit(q*2.3+3.)-.5))+.7*smoothstep(.024,.0,abs(bruit(q*3.7-1.)-.5));vec3 z9=reflect(-v,normalize(R*vec3(0.,1.,0.)+vec3(bruit(q*9.)-.5,0.,bruit(q*9.+4.)-.5)*.05)),c9=mix(vec3(.80,.90,.97),vec3(.48,.70,.92),clamp(z9.y*1.3,0.,1.));c9=mix(c9,mix(vec3(.78,.70,.86),vec3(.40,.50,.82),clamp(z9.y*1.3,0.,1.)),uDusk);
     vec3 g9=mix(vec3(.40,.60,.72),vec3(.66,.80,.88),a9);g9=mix(g9,vec3(.86,.93,.97),clamp(f9*.55,0.,.8));g9=mix(g9,vec3(.80,.86,.92),smoothstep(.56,.78,a9)*.55);g9=mix(g9,c9,.10+.62*pow(1.-clamp(v.y,0.,1.),3.));g9=mix(g9,g9*vec3(.72,.74,.92),uDusk*.6);col=mix(col,g9,uGel12);}
    col=mix(col,col*vec3(.20,.27,.46)`)}})
 F.batir=function*(){
  F.feux.length=F.halos.length=F.bonshommes.length=F.etals.length=F.solides.length=0;F.solides.la=false
  for(const [nom,pose,ou] of F.plan)for(const gros of ou?[null,k=>k>5?max(5,Math.ceil(k*.5)):k]:[null]){const M=new Mason(),L=[F.feux,F.halos,F.etals,F.solides,F.bonshommes],n=L.map(q=>q.length);if(gros)M.gros9=gros;yield* pose(M);if(gros)L.forEach((q,i)=>q.length=n[i]);yield;const m=M.build(town,gros&&!ou.ombre?{cast:false}:{});m.name='fete-'+nom+(gros?'-loin':'');m.userData.q='sans12';m.userData.fete=true;m.userData.abrite=!gros;m.visible=false;for(const c of m.children)c.userData.q='sans12';F.morceaux.push(m);if(ou)montres9.push({m,...ou,...gros?{pres:14,loin:90}:{loin:14}});yield}
  {const M=new Mason();glaces12(M);const m=new T.Mesh(M.geometry(),F.glaceM??=glace());m.name='fete-glace';m.renderOrder=3;m.castShadow=false;m.receiveShadow=false;Object.assign(m.userData,{q:'sans12',fete:true});m.visible=false;town.add(m);F.morceaux.push(m);yield}
  halos();yield
  F.solides.push(...enCorps31(corpsFete31));F.posee=true;F.montrer();neige12.lueurAFaire?.()
 }
 const halos=()=>{if(R.software)return;const L=F.halos,n=L.length,P=new Float32Array(n*3),K9=new Float32Array(n*4),c=new T.Color();L.forEach(([x,y,z,q,h],i)=>{P.set([x,y,z],i*3);c.setHex(h);K9.set([c.r,c.g,c.b,q],i*4)})
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('teinte',new T.BufferAttribute(K9,4));const m=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,userData:{eteint14:()=>airs.uGlow.value<=.12},blending:T.AdditiveBlending,uniforms:{uTime:airs.uTime,uGlow:airs.uGlow,echelle:{value:400}},
   vertexShader:'attribute vec4 teinte;uniform float uTime,uGlow,echelle;varying vec4 c;void main(){vec4 w=modelViewMatrix*vec4(position,1.);w.z+=.12;gl_Position=projectionMatrix*w;float t=.92+.08*sin(uTime*(2.3+fract(position.x*7.))+position.z*9.);gl_PointSize=clamp(teinte.a*echelle/max(.3,-w.z),2.,150.);c=vec4(teinte.rgb,smoothstep(.12,.7,uGlow)*.55*t*(1.-smoothstep(38.,60.,-w.z)));}',
   fragmentShader:'varying vec4 c;void main(){float d=length(gl_PointCoord-.5)*2.,a=exp(-d*d*5.5)-.004;if(a*c.a<.004)discard;gl_FragColor=vec4(c.rgb*a*c.a,a*c.a);\n#include <colorspace_fragment>\n}'}));m.name='fete-halos';m.renderOrder=5;m.visible=false;m.frustumCulled=false;Object.assign(m.userData,{q:'sans12',fete:true});town.add(m);F.lueurs=m;F.morceaux.push(m)}
 F.montrer=()=>{const on=F.on;if(!F.mous31){F.mous31=true;for(const s of F.solides)if(doors.some(d=>!d.inside&&d.x>-900&&hypot(d.x-s.x,d.z-s.z)<2.4)&&(s.r||max(s.w,s.d))<.5)s.mou=true}saisons12.obstacles(F.solides,on&&F.posee);for(const m of F.morceaux)saisons12.montrer(m,'coeur',on);airs.uGel12.value=on?1:0}
 F.on=false
 F.tenir=()=>{if(R.software)return;const v=saisons12.enFete();if(v&&!F.posee&&!F.enCours&&builtTown&&coulisses.pret){F.enCours=true;F.on=true;etaler(F.batir(),'fete')}if(v!==F.on){F.on=v;F.montrer();neige12.lueurAFaire?.();signal('fete',{on:v})}}
 F.annoncer=()=>{const d=saisons12.maintenant(),an=d.getFullYear()-(d.getMonth()<6?1:0);if(!F.on||partie.courante!=='libre'||keep.get('feteVue',0)===an)return false;keep.set('feteVue',an);say('Fête de l\u2019hiver : trouve la maison aux 24 portes',5.5);return true}
 let vapeur31=0;F.fumer=()=>{if(R.software||!roam.active||roomNow||typeof fumees!=='object'||!fumees.grain||t<vapeur31&&t>vapeur31-2)return;vapeur31=t+.16
  for(const [p,k] of [[F.brasero,1],[F.vapeur,0]]){if(!p||abs(p.x-here.x)>13||abs(p.z-here.z)>13)continue;const w=toWorld(p.x+hasard9(-.16,.16),p.z+hasard9(-.16,.16)),y=p.y+(k?.18:0);fumees.grain(0,w.x,y,w.z,hasard9(.13,.22),k?.20:.30,hasard9(1.5,2.3),hasard9(-.05,.05),hasard9(.34,.55),hasard9(-.05,.05),k?[.74,.72,.74]:[.95,.95,1],0)
   if(k&&rand()<.22){const q=toWorld(p.x+hasard9(-.3,.3),p.z+hasard9(-.3,.3));fumees.grain(4,q.x,.42,q.z,.012,.9,.75,hasard9(-.35,.35),hasard9(1.3,2.1),hasard9(-.35,.35),[1,.82,.42],0)}}}
 listeners.push((name,e)=>{if(name==='town'&&e?.open&&F.on)later?.(()=>{if(roam.active&&!roomNow&&!speech&&!sheet&&!pastime)F.annoncer()},4200)
  if(name!=='draw')return;F.tenir()
  if(!F.on||!F.posee)return;F.fumer()
  if(F.lueurs)F.lueurs.material.uniforms.echelle.value=R.domElement.height*.5/Math.tan(camera.fov*PI/360)
  if(typeof jetVu!=='undefined'&&jetVu){jetVu.visible=perles.visible=mirage.visible=false;clapot=t+1}
 })
}
//@@ congeres.js
'use strict'
const congeres12={toits:[],cones:[],plats:[],toiles:[],mailles:[],etat:'',pas:null}
if(layered){
 const C=congeres12,loin=q=>/fond|large|bourg|lices|allee/.test(q),droit=M=>abs(M.m[5]-M.s)<.02*M.s
 {const f=craft.roof;craft.roof=function(M,w,d,h,c,r,o={}){const q=f.call(this,M,w,d,h,c,r,o);if(!builtTown&&!loin(quarter)&&droit(M)){const {front=.42,back=.3,k=.36}=o;C.toits.push({m:M.m,s:M.s,W:q.W,L:d+front+back,z0:-front-d/2,h,k,at:q.at,q:quarter})}return q}}
 {const f=Mason.prototype.lathe;Mason.prototype.lathe=function(x,y,z,P,c,layer=0,n=14,o={}){if(layer===4&&!builtTown&&!o.rx&&!o.rz&&!o.arc&&P[0][0]>.32&&P.length>2&&droit(this)&&!loin(quarter)&&this.constructor===Mason&&!this.gros9)C.cones.push({m:this.m,s:this.s,x,y,z,P:P.map(p=>[...p]),q:quarter});return f.call(this,x,y,z,P,c,layer,n,o)}}
 {const f=Mason.prototype.box;Mason.prototype.box=function(x,y,z,w,h,d,c,layer=0,o={}){if(!builtTown&&!o.rx&&!o.rz&&!o.glow&&this.constructor===Mason&&!this.gros9&&!this.joints&&w>.16&&d>.10&&w*d*this.s*this.s>.045&&w*d*this.s*this.s<7&&!(o.skip||'').includes('t')&&layer!==4&&layer!==9&&droit(this)&&!loin(quarter))C.plats.push({m:this.m,s:this.s,x,y:y+h/2,z,w,d,ry:o.ry||0,q:quarter});return f.call(this,x,y,z,w,h,d,c,layer,o)}}
 const X0=-34,Z0=26,LX=68,LZ=72,K=6,GX=LX*K,GZ=LZ*K;let haut=null
 const place=(m,x,y,z)=>[m[0]*x+m[1]*y+m[2]*z+m[3],m[4]*x+m[5]*y+m[6]*z+m[7],m[8]*x+m[9]*y+m[10]*z+m[11]]
 const triangle=(a,b,c)=>{const i0=max(0,Math.floor((min(a[0],b[0],c[0])-X0)*K)),i1=min(GX-1,Math.ceil((max(a[0],b[0],c[0])-X0)*K)),j0=max(0,Math.floor((min(a[2],b[2],c[2])-Z0)*K)),j1=min(GZ-1,Math.ceil((max(a[2],b[2],c[2])-Z0)*K)),D=(b[0]-a[0])*(c[2]-a[2])-(c[0]-a[0])*(b[2]-a[2]);if(abs(D)<1e-6)return
  for(let j=j0;j<=j1;j++)for(let i=i0;i<=i1;i++){const x=X0+(i+.5)/K,z=Z0+(j+.5)/K,u=((x-a[0])*(c[2]-a[2])-(c[0]-a[0])*(z-a[2]))/D,v=((b[0]-a[0])*(z-a[2])-(x-a[0])*(b[2]-a[2]))/D;if(u<-.02||v<-.02||u+v>1.02)continue;const y=a[1]+u*(b[1]-a[1])+v*(c[1]-a[1]),o=j*GX+i;if(y>haut[o])haut[o]=y}}
 const lire=(x,z)=>{const i=Math.floor((x-X0)*K),j=Math.floor((z-Z0)*K);return i<0||j<0||i>=GX||j>=GZ?-9:haut[j*GX+i]}
 const bruit=(x,z)=>.5+.25*sin(x*2.1+z*1.3)+.25*sin(x*.9-z*2.7+1.4)
 class Couche{
  constructor(){this.P=[];this.N=[];this.F=[];this.I=[]}
  nappe(L,m,sens){
   const r=L.length,c=L[0].length,o=this.P.length/3,W=L.map(q=>q.map(([p,f])=>[place(m,...p),[m[0]*f[0]+m[1]*f[1]+m[2]*f[2],m[4]*f[0]+m[5]*f[1]+m[6]*f[2],m[8]*f[0]+m[9]*f[1]+m[10]*f[2]]]))
   for(let j=0;j<r;j++)for(let i=0;i<c;i++){const p=W[j][i][0],a=W[j][max(0,i-1)][0],b=W[j][min(c-1,i+1)][0],d=W[max(0,j-1)][i][0],e=W[min(r-1,j+1)][i][0],u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],v=[e[0]-d[0],e[1]-d[1],e[2]-d[2]];let n=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];const l=(hypot(...n)||1)*sens;this.P.push(...p);this.N.push(n[0]/l,n[1]/l,n[2]/l);this.F.push(...W[j][i][1])}
   for(let j=0;j<r-1;j++)for(let i=0;i<c-1;i++){const a=o+j*c+i,b=a+c;sens>0?this.I.push(a,a+1,b,a+1,b+1,b):this.I.push(a,b,a+1,a+1,b,b+1)}
  }
 }
 const toit=(M,T9)=>{const {W,L,z0,h,k,at,m}=T9,n=3,c=max(2,Math.round(L/1.7));for(const s of [-1,1]){const R9=[]
  for(let j=0;j<=n+2;j++){const t9=min(1,j/n),lip=j>n?(j-n)/2:0,sl=h*(-1-k+2*k*t9),q=hypot(sl,W),nx=-sl*s/q,ny=W/q,dx=ny*s,dy=-abs(nx),Q=[]
   for(let i=-2;i<=c+2;i++){const u=clamp(i/c),bord=i<0?-i:i>c?i-c:0,z=z0+L*u+(i<0?-1:1)*(bord?.045+.012*(bord-1):0),e0=.105*(.70+.55*bruit(m[3]+s*W*t9*2,m[11]+z*1.3))*(1+.40*t9*t9)*(j===0?1.12:1),e=bord===2?-.05:bord===1?e0*.55:e0,A9=lip*PI*.80,a9=e*cos(A9),b9=max(0,e)*sin(A9)*1.05
    Q.push([[s*W*t9+nx*a9+dx*b9,at(t9,u)+ny*a9+dy*b9-(lip===1?.02:0),z],lip?[-nx*(a9+.05)-dx*(b9+.07),-ny*(a9+.05)-dy*(b9+.07)+(lip===1?.02:0),bord?(i<0?.07:-.07):0]:[-nx*(e0+.03),-ny*(e0+.03),bord?(i<0?.07:-.07):0]])}
   R9.push(Q)}
  M.nappe(R9,m,s)}}
 const cone=(M,T9)=>{const {P,x,y,z,m}=T9,n=12,R9=[],K9=P.length,plein=i=>1-.92*i/(K9-1)
  const Q=[[P[0][0]+.005,P[0][1]-.055,.08],[P[0][0]+.050,P[0][1]-.030,.09],[P[0][0]+.075,P[0][1]+.030,.10]];for(let i=0;i<K9-1;i++){const a=P[i],b=P[i+1],d=hypot(b[0]-a[0],b[1]-a[1])||1,e=.10*plein(i)+.012,nx=(b[1]-a[1])/d,ny=(a[0]-b[0])/d;if(i===0)Q.push([a[0]+nx*e*.8,a[1]+ny*e+.02,e]);else Q.push([a[0]+nx*e,a[1]+ny*e,e]);if(i===K9-2)Q.push([mix(a[0],b[0],.55)+nx*.02,mix(a[1],b[1],.55)+ny*.02,.03])}
  for(const [r,h,e] of Q){const q=[];for(let i=0;i<=n;i++){const a=tau*i/n,g=1+(e>.07?.10*(bruit(sin(a)*3+m[3],cos(a)*3)-.5):0);q.push([[x+sin(a)*r*g,y+h,z-cos(a)*r*g],[-sin(a)*e*.8,-e*.9,cos(a)*e*.8]])}R9.push(q)}M.nappe(R9,m,-1)}
 const coussin=(M,T9,e)=>{const {x,y,z,w,d,ry,m}=T9,s=1/T9.s,c=cos(ry),o=sin(ry),X=w/2,Z=d/2,R9=[];e*=s;e=min(e,min(w,d)*.55);for(const [g,h] of [[.018*s,-.012*s],[.020*s,e*.52],[-e*.42,e*.95]]){const q=[],A=X+g,B=Z+g,r=min(A,B)*.34,rentre=(a,b)=>abs(abs(a)-b)<1e-6?-Math.sign(a)*(max(0,g)+.02*s):0;for(const [u,v] of [[-A+r,-B],[A-r,-B],[A,-B+r],[A,B-r],[A-r,B],[-A+r,B],[-A,B-r],[-A,-B+r],[-A+r,-B]])q.push([[x+u*c+v*o,y+h*(1+.22*(bruit(m[3]+u*3,m[11]+v*3)-.5)),z-u*o+v*c],[rentre(u,A)*c+rentre(v,B)*o,-e*1.1-.012*s,rentre(v,B)*c-rentre(u,A)*o]]);R9.push(q)}
  R9.push(R9[2].map(()=>[[x,y+e*1.05,z],[0,-e*1.1,0]]));M.nappe(R9,m,1)}
 const peau=()=>{const m=cityMaterial(),b=m.onBeforeCompile;m.customProgramCacheKey=()=>'congeres12';m.onBeforeCompile=s=>{b(s);s.vertexShader=s.vertexShader.replace('attribute vec3 uvw;','attribute vec3 uvw;attribute vec3 fonte;uniform vec4 uEtat12;').replace('#include <project_vertex>','transformed+=fonte*(1.-smoothstep(.30,.92,uEtat12.x));\n#include <project_vertex>')};return m}
 function* batir(){
  haut=new Float32Array(GX*GZ).fill(-9);const zone=(x,z)=>z<51?'rue':x>18.5?'mer':x<0?'O':'E',S={},dans=k=>S[k]??=new Couche();let pas9=0
  for(const T9 of C.toits){const {W,L,z0,at,m}=T9;for(const s of [-1,1])for(let j=0;j<3;j++){const p=(t9,u)=>place(m,s*W*t9,at(t9,u),z0+L*u);const a=p(j/3,0),b=p(j/3,1),c=p((j+1)/3,1),d=p((j+1)/3,0);triangle(a,b,c);triangle(a,c,d)}if(++pas9%4===0)yield}yield
  for(const T9 of C.cones){const p=place(T9.m,T9.x,T9.y,T9.z),r=T9.P[0][0]*T9.s;if(++pas9%12===0)yield;for(let i=0;i<8;i++){const a=i*tau/8,b=a+tau/8;triangle([p[0],p[1]+T9.P.at(-1)[1],p[2]],[p[0]+r*sin(a),p[1],p[2]+r*cos(a)],[p[0]+r*sin(b),p[1],p[2]+r*cos(b)])}}yield
  for(const {m,top} of C.toiles){const n=5,G=[];for(let j=0;j<=n;j++)for(let i=0;i<=n;i++)G.push(place(m,...top(i/n,j/n)));for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;triangle(G[a],G[a+1],G[a+n+2]);triangle(G[a],G[a+n+2],G[a+n+1])}if(++pas9%6===0)yield}yield
  const coins=q=>{const c=cos(q.ry),o=sin(q.ry);return [[-1,-1],[1,-1],[1,1],[-1,1]].map(([u,v])=>place(q.m,q.x+u*q.w/2*c+v*q.d/2*o,q.y,q.z-u*q.w/2*o+v*q.d/2*c))}
  for(const q of C.plats){const [a,b,c,d]=q.P4=coins(q);triangle(a,b,c);triangle(a,c,d);if(++pas9%90===0)yield}yield
  let n=0;for(const T9 of C.toits){const p=place(T9.m,0,0,0);if(p[2]<33||p[2]>96||abs(p[0])>34)continue;toit(dans(zone(p[0],p[2])),T9);if(++n%3===0)yield}
  for(const T9 of C.cones){const p=place(T9.m,T9.x,T9.y,T9.z);if(p[2]<33||p[2]>96||abs(p[0])>34)continue;cone(dans(zone(p[0],p[2])),T9);if(++n%6===0)yield}yield
  const L=[];for(const q of C.plats){if(++pas9%220===0)yield;const y=q.P4[0][1],cx=(q.P4[0][0]+q.P4[2][0])/2,cz=(q.P4[0][2]+q.P4[2][2])/2;if(y<.12||y>13||cz<36||cz>92||abs(cx)>30)continue
   if(lire(cx,cz)>y+.03&&lire(cx,cz)<y+.5)continue
   let libre=0;for(const [u,v] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const c=cos(q.ry),o=sin(q.ry),p=place(q.m,q.x+u*(q.w/2+.14/q.s)*c+v*(q.d/2+.14/q.s)*o,q.y,q.z-u*(q.w/2+.14/q.s)*o+v*(q.d/2+.14/q.s)*c);if(lire(p[0],p[2])<y+.12)libre++}
   if(!libre)continue;const A9=q.w*q.d*q.s*q.s;L.push([min(A9,1.2)*(libre/5)/(1+max(0,hypot(cx,cz-67)-14)*.12),q,libre])}
  L.sort((a,b)=>b[0]-a[0]);C.compte=[C.toits.length,C.cones.length,C.plats.length,L.length];let k=0;for(const [,q,libre] of L.slice(0,C.max||230)){coussin(dans(zone(q.P4[0][0],q.P4[0][2])),q,libre<3?.045:.075);if(++k%24===0)yield}
  const mat=peau(),blanc=new T.Color(0xe9eef6);for(const z in S){const q=S[z],v=q.P.length/3,g=new T.BufferGeometry(),K9=new Float32Array(v*3),U=new Float32Array(v*3);for(let i=0,j=0;i<v;i++){K9[j++]=blanc.r;K9[j++]=blanc.g;K9[j++]=blanc.b}for(let i=0;i<v*3;i+=3)if(abs(q.N[i])+abs(q.N[i+1])+abs(q.N[i+2])<1e-5)q.N[i+1]=1e-3
   g.setAttribute('position',new T.Float32BufferAttribute(q.P,3));g.setAttribute('normal',new T.Float32BufferAttribute(q.N,3));g.setAttribute('color',new T.BufferAttribute(K9,3));g.setAttribute('uvw',new T.BufferAttribute(U,3));g.setAttribute('fx',new T.BufferAttribute(new Float32Array(v*2),2));g.setAttribute('fonte',new T.Float32BufferAttribute(q.F,3));g.setIndex(new T.BufferAttribute(v>65535?new Uint32Array(q.I):new Uint16Array(q.I),1));g.computeBoundingSphere()
   const m=new T.Mesh(g,mat);m.castShadow=false;m.receiveShadow=true;m.name='congere-'+z;Object.assign(m.userData,{scenery:true,q:'sans12',zone:z==='rue'?'rue':z==='mer'?'mer':'coeur',sansAbri:true});m.visible=false;town.add(m);C.mailles.push(m);yield}
  haut=null;C.plats.length=C.toits.length=C.cones.length=0;C.etat='pret';C.montrer()
 }
 C.montrer=()=>{const v=saisons12.air.sol>.28;for(const m of C.mailles){const k=m.userData.zone;saisons12.montrer(m,k,v&&(k==='rue'?here.z<54:k==='mer'?here.x>11.5:here.z>44&&here.x<24))}}
 C.commencer=()=>{if(C.etat||!builtTown||!coulisses.pret||!(saisons12.but().sol>.3))return false;C.etat='chantier';etaler(batir(),'congeres');return true}
 listeners.push(name=>{if(name!=='draw')return;if(roam.active)C.commencer();if(C.etat==='pret')C.montrer()})
}
//@@ boules.js
'use strict'
const boules12={on:false,lieu:{x:-10.0,z:64.3},balles:[],joueurs:[],touches:0,recues:0,mains:3,t:0,vise:0,geste:0,ramasse:0,record:0,max:26,prete:false}
{
 const B=boules12,G9=8.6,V0=8.4
 B.record=(n=>Number.isFinite(n)&&n>0?min(999,Math.floor(n)):0)(keep.get('boules',0))
 const batir=()=>{
  const {x,z}=B.lieu,tas=n9=>{const M=new Mason(),B9=0xe9eef6,r=dice(515);M.at(x,0,z,-1.27,()=>{
   for(const s of [-1,1])M.at(s*1.25,0,-.1,s*.42,()=>{const n=5;for(let j=0;j<3;j++)for(let i=0;i<n-(j===2?0:j%2);i++){if(j===2&&i%2===0)continue; const X=(i-(n-1-(j%2&&j<2?1:0))/2)*.33;M.ball(X+r(-.02,.02),.13+j*.235,r(-.02,.02),.195,.155,.20,B9,0,n9,{bump:.10})}M.lathe(0,-.03,0,[[1.0,0],[.95,.06],[.74,.105],[.5,.14]],B9,0,n9*2-2,{sz:.36})})
   for(let j=0,k=3;k>0;j++,k--)for(let a9=0;a9<k;a9++)for(let b9=0;b9<k;b9++)M.ball((a9-(k-1)/2)*.17,.085+j*.128,-.42+(b9-(k-1)/2)*.17,.088,.088,.088,B9,0,n9)
   M.lathe(0,-.03,-.42,[[.42,0],[.385,.06],[.30,.08],[.16,.10]],B9,0,n9*2-4)
  });const m=M.build(town,{cast:n9>7});m.name='fort12';m.userData.q='sans12';m.userData.fete=true;m.visible=false;montres9.push({m,x,z,...n9>7?{loin:14}:{pres:14,loin:90}});return m};B.fort=tas(13);B.fortLoin=tas(7)
  if(!R.software){const g=new T.IcosahedronGeometry(1,2);B.vue=new T.InstancedMesh(g,new T.MeshLambertMaterial({color:0xe6ecf6,emissive:0x2a3450,emissiveIntensity:.35}),B.max);B.vue.frustumCulled=false;B.vue.count=0;B.vue.castShadow=false;world.add(B.vue)
   B.tenue=new T.Mesh(g,B.vue.material);B.tenue.scale.setScalar(.070);B.tenue.castShadow=!R.software;B.tenue.visible=false;world.add(B.tenue);paumes27.apres.push(()=>{if(B.tenue.visible)paumes27.tient(a,1,B.tenue,'boule',.062)})
   const c=new T.BufferGeometry();c.setAttribute('position',new T.BufferAttribute(new Float32Array(26*3),3));B.courbe=new T.Points(c,new T.PointsMaterial({color:0xffffff,size:.085,transparent:true,opacity:.85,depthWrite:false,fog:false}));B.courbe.frustumCulled=false;B.courbe.visible=false;B.courbe.renderOrder=5;world.add(B.courbe)}
  B.solides=[-1.25,0,1.25].map(u=>({x:x+u*cos(-1.27)-.42*sin(-1.27)*(u?0:1),z:z-u*sin(-1.27)-.42*cos(-1.27)*(u?0:1),r:u?.62:.40,tall:false})).concat(enCorps31([[-10.15,62.29,.27,.56,1.309],[-10.44,63.91,.16,.36,1.152],[-10.12,64.85,.44,.16,.785],[-9,66.04,.55,.29,.838]]))
  doors.push({id:'boules',name:'Bataille de boules de neige',get x(){return B.fort?.userData.la&&!B.on?B.lieu.x+1.15:-999},z:B.lieu.z+.35,facing:-1.27,reach:1.9,open:()=>B.commencer()});B.prete=true
 }
 const vers=(x,y,z,X,Y,Z,v=V0)=>{const L=hypot(X-x,Z-z)||.01,T9=max(.22,L/v);return [(X-x)/T9,(Y-y)/T9+G9*T9/2,(Z-z)/T9,T9]}
 B.lance=(de,X,Y,Z,v=V0)=>{const q=toWorld(X,Z),m=de===a?[a.x-sin(a.h)*.42+cos(a.h)*.24,a.floor+1.28,a.z-cos(a.h)*.42-sin(a.h)*.24]:(()=>{const p=toWorld(de.x-sin(de.h)*.3,de.z-cos(de.h)*.3);return [p.x,ground(de.x,de.z)+1.22*de.size,p.z]})();const [vx,vy,vz]=vers(...m,q.x,Y,q.z,v);B.balles.push({de,x:m[0],y:m[1],z:m[2],vx,vy,vz,t:0,vu:new Set()});if(B.balles.length>B.max)B.balles.shift();foley(900,260,.10,de===a?.16:.07)}
 const eclate=(q,h=0)=>{fumees.eclats?.(q.x,q.y,q.z,h,{n:9,v:1.8,taille:.055,teinte:[.80,.86,.96],ouvert:tau});fumees.poussiere?.(q.x,q.y-.1,q.z,{n:3,v:.7,taille:.26,force:.42,vie:.6,haut:.4,rayon:.08,teinte:[.86,.91,1.]});foley(480,120,.14,.13);tone(150,90,.07,'sine',.03)}
 const rires=n=>{const f=n.size<1?520:300;for(let i=0;i<4;i++)later?.(()=>tone(f*(1.08-.05*i),f*(.9-.04*i),.075,'triangle',.028),i*95)}
 metiers.ramasse12=(Q,n,T9)=>{const k=sin(PI*clamp(T9/.75));Q.urx=-.95*k;Q.py=-.10*k;Q.trx=.25*k;mainD(Q,.12,.20+.4*(1-k),-.30);mainG(Q,-.10,.22+.4*(1-k),-.30);coudes(Q,.5,-.4,.5)}
 metiers.arme12=(Q,n,T9)=>{const k=ease(clamp(T9/.35));mainD(Q,.34,mix(.7,1.28,k),mix(0,.20,k));mainG(Q,-.26,.92,-.34*k);coudes(Q,.7,-.1,.6);Q.ury=.35*k;Q.sourcil=.5;Q.bouche=.3}
 metiers.jette12=(Q,n,T9)=>{const k=ease(clamp(T9/.16));mainD(Q,mix(.34,.06,k),mix(1.28,.86,k),mix(.20,-.42,k));mainG(Q,-.30,.66,.06);coudes(Q,.7,-.1,.6);Q.ury=mix(.35,-.40,k);Q.urx=-.16*k;Q.bouche=.7}
 metiers.touche12=(Q,n,T9)=>{const k=clamp(1-T9/.35);sursaute?.(Q,n,k);if(T9>.3)rit(Q,n,clamp((T9-.3)*4))}
 const change=(j,e,t9)=>{j.etat=e;j.reste=t9;const n=j.n,k={ramasse:'ramasse12',arme:'arme12',jette:'jette12',touche:'touche12'}[e];n.action=k||'marche';n.T0=n.T;if(k)n.vx=n.vz=0}
 const but=j=>{const n=j.n;let best=null,s=-1e9;for(let k=0;k<8;k++){const h=rand()*tau,r=5+rand()*4,x=here.x+r*sin(h),z=here.z+r*cos(h);if(hypot(x,z-67)>13.6||hypot(x,z-67)<3.3||!clearView(x,z,.5))continue;const q=-hypot(x-n.x,z-n.z)*.6-B.joueurs.reduce((u,o)=>o===j?u:u+3/(1+hypot(o.n.x-x,o.n.z-z)),0)+rand()*2;if(q>s){s=q;best=[x,z]}}j.but=best||[n.x,n.z];j.presse=1.4+rand()*1.6}
 function joue(j,d){
  const n=j.n;j.reste-=d;n.haut=0;n.assis=false;n.sursaut=max(0,(n.sursaut||0)-d*2);j.alerte=max(0,(j.alerte||0)-d)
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
 B.commencer=()=>{
  if(B.on||pastime||roomNow||!roam.active)return;if(a.ride)dismount(a,true);closeSheet();hush();goal=null
  const veut=n=>n.x>-60&&!n.assis&&!n.keeps&&!['garin'].includes(n.id)&&!(n.vie?.forge)&&!(n.spec?.held?.length),L=[...folk.filter(n=>n.size<1),...folk.filter(n=>n.size>=1&&veut(n)&&!n.absent&&n.close<26).sort((p,q)=>p.close-q.close)].slice(0,5)
  B.joueurs=L.map((n,i)=>{const h=(i-(L.length-1)/2)*.55+atan2(-here.x,67-here.z),x=here.x+7*sin(h),z=here.z+7*cos(h),q=hypot(x,z-67),e=q<4?4/max(q,.1):1;if(n.cause)finit?.(n.cause);if(n.absent||n.close>17||n.dedans){n.x=x*e;n.z=67+(z-67)*e;n.absent=false;n.voile=1;n.dedans=null}const j={n,etat:'cherche',reste:0,but:null,boule:i%2===0,vif:n.size<1?.58:.40,avant:{jour:n.jour&&{...n.jour}}};n.jeu12=j;n.assis=false;n.bute=0;n.pense=0;return j})
  B.on=true;B.touches=B.recues=0;B.mains=3;B.t=0;B.balles.length=0;hudKey='';montrerHud(true);say(B.joueurs.length?'Lance ! Garde le doigt pour viser toi-même.':'Personne dehors. Vise le bonhomme de neige !',3.2);tone(523,784,.16,'triangle',.06);tone(784,1046,.2,'triangle',.05);signal('boules',{debut:true})
 }
 B.finir=(dit=true)=>{
  if(!B.on)return;B.on=false;B.vise=0;for(const j of B.joueurs){const n=j.n;delete n.jeu12;n.action='marche';n.T0=n.T;n.reel=0;n.wave=1.4;if(n.jour){n.jour.saute=false}}
  B.joueurs=[];B.balles.length=0;montrerHud(false);if(B.courbe)B.courbe.visible=false;if(a.pose===poseBoule)a.pose=null;hudKey=''
  if(B.touches>B.record){B.record=B.touches;keep.set('boules',B.record)}if(dit&&roam.active){a.cheerful=2;const n=B.touches;speak('Belle bataille !',(n?n+(n>1?' touches':' touche'):'Tout le monde a esquivé')+(B.recues?' · '+B.recues+' reçue'+(B.recues>1?'s':''):' · pas une reçue')+(n&&n===B.record?'\nTon plus beau score !':B.record?'\nTon record : '+B.record:'')+'\nTout le monde rit, et personne n\u2019a mal.',[['Encore !',()=>B.commencer()],['J\u2019ai froid aux doigts',hush]])}signal('boules',{fin:true,touches:B.touches})
 }
 const pRam=V(.10,.22,-.42),pArme=V(.80,.86,.20),pJet=V(.14,.56,-.82),pVise=V(-.32,.50,-.66)
 function poseBoule(A9,B9){const g=B.geste,r=B.ramasse;if(r>0){const k=sin(PI*clamp(1-r/.55));B9.lerp(pRam,k);A9.lerp(pRam,k*.8)}else if(B.vise>0){const k=ease(clamp(B.vise*6));pArme.x=a.outfit==='armure'&&!a.nippes?.apparence?.94:.80;B9.lerp(pArme,k);A9.lerp(pVise,k)}else if(g>0){const k=1-g/.30;B9.lerp(pArme,clamp(1-k*4));B9.lerp(pJet,sin(PI*clamp(k*.9+.1)))}}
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
 let boite=null,bouton,compte,points
 function monter(){
  if(boite||typeof document.createElement!=='function'||!document.body?.append)return;const o=make('div');if(!o.append)return;o.id='boules12';o.hidden=true
  compte=make('div','score12');compte.setAttribute?.('role','status');bouton=make('button','jet12');bouton.type='button';points=make('span','mains12');bouton.append(make('strong','','Lancer'),points)
  el('#leavePlay',o=>o.addEventListener?.('click',()=>{if(B.on)B.finir()}))
  const appuie=e=>{e.preventDefault?.();if(!B.on)return;if(!B.mains){B.ramasser();return}B.vise=.001;bouton.setPointerCapture?.(e.pointerId)},lache=e=>{e.preventDefault?.();if(!B.vise)return;const v=B.vise;B.vise=0;B.tirer(v>.26?B.porteeDe(v):0)}
  B.porteeDe=v=>{const q=B.vise;B.vise=v;const p=B.portee();B.vise=q;return p}
  bouton.addEventListener('pointerdown',appuie);bouton.addEventListener('pointerup',lache);bouton.addEventListener('pointercancel',()=>B.vise=0);bouton.addEventListener('click',e=>{if(e.detail===0)B.tirer()})
  o.append(compte,bouton);document.body.append(o);boite=o
 }
 const hud=()=>{if(!boite)return;compte.textContent=B.touches+(B.touches>1?' touches':' touche')+(B.recues?' · '+B.recues+' reçue'+(B.recues>1?'s':''):'');bouton.firstChild.textContent=B.mains?'Lancer':'Ramasser';bouton.setAttribute('aria-label',B.mains?'Lancer une boule de neige, il en reste '+B.mains:'Ramasser de la neige');points.textContent='\u25cf'.repeat(B.mains)+'\u25cb'.repeat(3-B.mains)}
 const montrerHud=v=>{monter();if(boite)boite.hidden=!v;document.body?.classList?.toggle('bataille12',v);if(v)hud()}
 const place=new T.Object3D()
 B.avancer=d=>{
  if(!B.prete)return;const haute=saisons12.air.sol>.45;if(!B.on){saisons12.montrer(B.fort,'coeur',haute);saisons12.montrer(B.fortLoin,'coeur',haute);saisons12.obstacles(B.solides,haute)}
  if(B.on&&(!roam.active||roomNow||saisons12.air.sol<.2||sheet||hypot(here.x,here.z-67)>24)){B.finir(roam.active&&!roomNow&&!sheet);}
  if(B.on){el('#leavePlay',o=>{if(o.hidden)o.hidden=false});B.t+=d;if(B.vise>0)B.vise+=d;if(B.geste>0)B.geste=max(0,B.geste-d);if(B.ramasse>0&&(B.ramasse-=d)<=0){B.ramasse=0;B.mains=3;hud()}if(a.pose!==poseBoule&&!a.pose)a.pose=poseBoule
   if(B.vise>.26){const v=camera.getWorldDirection(new T.Vector3());a.h+=angleDiff(atan2(-v.x,-v.z),a.h)*min(1,d*12)}}
  if(B.tenue){const v=B.on&&B.mains>0&&!(B.ramasse>0)&&!(B.geste>0);if(v&&!B.tenue.visible)paumes27.place(a,1,B.tenue.position);B.tenue.visible=v&&a.root.visible}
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
 {const f=findAction;findAction=()=>{if(B.on){nearShop=nearDoor=talkTo=guestNear=null;return}f()}}
 if(typeof roam==='object'&&roam.key){const cle=roam.key;roam.key=function(k,...q){if(B.on&&!sheet&&!speech){if(['act','take','hit'].includes(k)){B.tirer();return}if(k==='leave'||k==='menu'&&false){B.finir();return}}return cle.call(this,k,...q)}}
 {const q=quarter;quarter='coeur';works.push(batir);quarter=q}
 let avant=0;listeners.push(name=>{if(name!=='draw')return;const n=horloge12(),d=clamp(n-avant,0,.05);avant=n;if(roam.active||B.on)B.avancer(paused?0:d)})
}
//@@ patinage.js
'use strict'
const patinage12={on:false,x:0,z:0,vx:0,vz:0,phase:0,sorte:'',u:0,tenu:0,faites:0,tour:0,public:[],figures:{pirouette:['Pirouette',1],saut:['Saut tourné',2],double:['Double saut',4],arabesque:['Arabesque',8],boucle:['Le grand tour',16]}}
{
 const P=patinage12,O={x:square.x,z:square.z},R0=4.45,R1=8.0,ouvert=()=>typeof fete12==='object'&&fete12.on&&fete12.posee&&!P.on
 P.lire=()=>{const n=keep.get('patins',0);P.vues=Number.isInteger(n)?n&31:0};P.lire()
 {const q=quarter;quarter='coeur';works.push(()=>{doors.push({id:'patins',name:'Chausser les patins',get x(){return ouvert()?-2.5:-999},z:58.05,facing:PI,reach:1.5,open:()=>P.commencer()})});quarter=q}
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
 const hD=V(),hG=V();function bras12(A9,B9){const s=P.sorte,u=P.u,v=min(1,hypot(P.vx,P.vz)/4),b=sin(P.phase)*.16*v,e=s&&s!=='arabesque'?u:0,h=s==='arabesque'?mix(.62,.84,u):.62
  hG.set(mix(-.86,-.13,e),mix(h,.23,e),mix(-.10-b,-.40,e));hD.set(mix(.86,.13,e),mix(h,.36,e),mix(-.10+b,-.42,e));A9.lerp(hG,.92);B9.lerp(hD,.92)}
 metiers.bravo12=(Q,n,T9)=>{const k=abs(sin(T9*9+(n.graine||0)));mainD(Q,.03+.16*k,1.02,-.30);mainG(Q,-.03-.16*k,1.02,-.30);coudes(Q,.9,-.2,.2);Q.bouche=.45+.3*k;Q.sourcil=.7;Q.py=.014*k;Q.trx=.06}
 {const v0=vieDuJour;vieDuJour=function(n,d){const j=n.public12;if(!j)return v0(n,d)
  if(j.reste>0){j.reste-=d;n.vx=n.vz=0;n.reel=0;if(n.action!=='bravo12'){n.action='bravo12';n.T0=n.T}tourneVers(n,atan2(n.x-here.x,n.z-here.z),d,6);if(j.reste<=0)n.action='marche';return true}
  if(hypot(n.x-j.x,n.z-j.z)>.35&&!(n.bute>.8)){marche(n,j.x,j.z,2.1,d,.3);return true}
  n.vx=n.vz=0;n.reel=0;n.bute=0;tourneVers(n,atan2(n.x-here.x,n.z-here.z),d,4);return true}}
 const reunir=()=>{const L=folk.filter(n=>!n.absent&&n.x>-60&&!n.assis&&!n.keeps&&!n.jeu12&&!n.dedans&&!n.vie?.forge&&!(n.haut>.1)&&n.close<24).sort((p,q)=>p.close-q.close).slice(0,6);P.public=L;L.forEach((n,i)=>{const h=atan2(n.x-O.x,n.z-O.z)+(rand()-.5)*.3;if(n.cause)finit(n.cause);n.public12={x:O.x+sin(h)*(R1+1.15+.3*(i%2)),z:O.z+cos(h)*(R1+1.15+.3*(i%2)),reste:0};n.bute=0})}
 const applaudir=k=>{for(const n of P.public)if(n.public12)n.public12.reste=1.6+rand()*.9+k*.4;for(let i=0;i<10+8*k;i++)later?.(()=>foley(1500+900*rand(),900,.03,.035+.02*k),i*70+rand()*50);if(k>1)cheer(.45)}
 P.commencer=()=>{
  if(P.on||pastime||roomNow||!roam.active)return;if(a.ride)dismount(a,true);hush();closeSheet();goal=null;P.on=true;Object.assign(P,{x:here.x,z:here.z,vx:0,vz:0,phase:0,sorte:'',u:0,tenu:0,faites:0,tour:0,entre:0,de:[here.x,here.z],angle:atan2(here.x-O.x,here.z-O.z),haut:0,penche:0,fil:0,clic:false,muet:false,dite:false,serie:new Set()});a.patine=1;a.pose=bras12
  pastime={kind:'patin',label:'Pirouette',time:0,shot:{yaw,zoom:6.2,pitch:.20,k:3,x:0,y:.1,z:0},step:pas,key(k){if(k==='leave')P.finir();else if(k==='act')P.clic=true},end:()=>P.finir()};reunir();say('Touche : une figure. Garde le doigt : une jambe.',4);foley(1900,600,.16,.10);hudKey=''
 }
 P.finir=()=>{if(!P.on)return;P.on=false;a.patine=0;if(a.pose===bras12)a.pose=null;pastime=null;hudKey='';a.v=0;for(const l of a.legs){l.px=null;l.swing=null}
  const h=atan2(here.x-O.x,here.z-O.z),x=O.x+sin(h)*(R1+.75),z=O.z+cos(h)*(R1+.75),w=toWorld(x,z);a.x=w.x;a.z=w.z;here={x,z};a.floor=ground(x,z);for(const n of P.public)delete n.public12;P.public=[];if(roam.active&&P.serie.size){a.cheerful=1.6;say(P.serie.size>1?'Belle glisse : '+P.serie.size+' figures':'Belle glisse',2.6)}}
 P.figure=k=>{if(P.sorte&&P.sorte!=='arabesque')return;const V9=hypot(P.vx,P.vz);k??=V9<2.1?'pirouette':V9>4.3?'double':'saut';P.sorte=k;P.fil=0;P.u=0;P.h0=a.h;if(k==='pirouette')foley(1400,900,.5,.07);else foley(900,1700,.12,.14);tone(k==='pirouette'?660:523,880,.22,'triangle',.05)}
 const reussie=k=>{const [nom,bit]=P.figures[k];P.serie.add(k);const neuve=!(P.vues&bit);P.vues|=bit;if(neuve)keep.set('patins',P.vues);P.faites++;const tout=P.vues===31&&neuve;say(nom+(tout?' ! Tu connais toutes les figures':neuve?' ! Première fois':' !'),2.2);applaudir(tout?2:P.serie.size>2?1:0)}
 function pas(d){
  const p=pastime;p.time+=d;const c=controls(),dir=c.dir-gateAngle
  if(P.clic&&!held){P.clic=false;if(!P.muet&&P.entre===1)P.figure();P.muet=false}
  if(P.entre<1){P.entre=min(1,P.entre+d/.75);const k=ease(P.entre),r=mix(hypot(P.de[0]-O.x,P.de[1]-O.z),6.6,k);P.x=O.x+sin(P.angle)*r;P.z=O.z+cos(P.angle)*r;if(P.entre===1){P.vx=-sin(P.angle)*.2+cos(P.angle)*1.4;P.vz=-cos(P.angle)*.2-sin(P.angle)*1.4}}
  else{
   const vol=P.sorte==='saut'||P.sorte==='double',f=vol?0:c.strength*5.4*(P.sorte==='pirouette'?.15:P.sorte==='arabesque'?.45:1);P.vx+=-sin(dir)*f*d;P.vz+=-cos(dir)*f*d;const g=Math.exp(-d*(P.sorte==='pirouette'?1.6:P.sorte==='arabesque'?.16:.42));P.vx*=g;P.vz*=g;const v=hypot(P.vx,P.vz);if(v>5.6){P.vx*=5.6/v;P.vz*=5.6/v}
   P.x+=P.vx*d;P.z+=P.vz*d;const dx=P.x-O.x,dz=P.z-O.z,r=hypot(dx,dz)||1,n=[dx/r,dz/r],s=P.vx*n[0]+P.vz*n[1]
   for(const [lim,sens] of [[R1,1],[R0,-1]]){const e=(r-lim)*sens;if(e>-.55&&s*sens>0){const k=min(1,(e+.55)/.55)*min(1,d*14);P.vx-=n[0]*s*k*1.05;P.vz-=n[1]*s*k*1.05}if(e>0){P.x=O.x+n[0]*lim;P.z=O.z+n[1]*lim}}
   const q9=settle({x:P.x,z:P.z},.40),mx=q9.x-P.x,mz=q9.z-P.z,ml=hypot(mx,mz);if(ml>.001&&ml<1.5){P.x=q9.x;P.z=q9.z;const u=mx/ml,w9=mz/ml,s9=P.vx*u+P.vz*w9;if(s9<0){P.vx-=u*s9*1.05;P.vz-=w9*s9*1.05}}
   const a9=atan2(P.x-O.x,P.z-O.z),q=angleDiff(a9,P.angle);P.angle=a9;P.tour=v>1.2?P.tour+q:0;if(abs(P.tour)>tau){P.tour=0;if(!P.sorte)reussie('boucle')}
  }
  const v=hypot(P.vx,P.vz),w=toWorld(P.x,P.z);a.x=w.x;a.z=w.z;here={x:P.x,z:P.z};a.floor=ground(P.x,P.z);a.v=0;const cap9=atan2(-P.vx,-P.vz)+gateAngle,vire=angleDiff(cap9,a.h);P.haut=0
  if(!P.sorte||P.sorte==='arabesque'){if(v>.35)a.h+=vire*min(1,d*6);P.phase+=d*(2.2+v*1.15)*(c.strength>.1&&!P.sorte?1:.25);P.penche=mix(P.penche,clamp(-vire*.5,-.24,.24)*min(1,v/2.5),min(1,d*6));if(abs(vire)>.28&&v>2.6&&rand()<d*16)fumees.poussiere?.(a.x,a.floor+.03,a.z,{n:1,v:.7,taille:.16,force:.4,vie:.4,haut:.35,rayon:.10,teinte:[.86,.93,1.]});if(v>1.4&&(P.son=(P.son||0)-d)<0){P.son=.34-.02*v;foley(2600+500*rand(),1500,.20,.012+.006*v)}}
  P.tenu=held&&P.entre===1&&(!P.sorte||P.sorte==='arabesque')?P.tenu+d:0
  if(P.tenu>.30&&v>.9&&!P.sorte){P.sorte='arabesque';P.u=0;P.fil=0}
  if(P.sorte==='arabesque'){P.muet=held;const tient=held&&v>.7;P.u=clamp(P.u+(tient?d*3.2:-d*3.6));P.fil+=tient?d:0;if(tient&&P.fil>1.25&&!P.dite){P.dite=true;reussie('arabesque')}if(!tient&&P.u<=0){P.sorte='';P.dite=false}}
  else if(P.sorte){P.fil+=d;const k=P.sorte,T9=k==='pirouette'?1.65:k==='double'?.86:.66,x=min(1,P.fil/T9),tours=k==='pirouette'?3:k==='double'?2:1;P.u=ease(min(1,x*5))*ease(min(1,(1-x)*4.5));a.h=P.h0+tours*tau*(x*x*(3-2*x))+(k==='pirouette'?0:angleDiff(cap9,P.h0)*x);if(k!=='pirouette')P.haut=(k==='double'?.92:.62)*4*x*(1-x);if(x===1){a.h=P.h0+(k==='pirouette'?0:angleDiff(cap9,P.h0));P.sorte='';P.haut=0;if(k!=='pirouette'){foley(1300,420,.14,.18);fumees.poussiere?.(a.x,a.floor+.03,a.z,{n:4,v:1.1,taille:.22,force:.45,vie:.5,haut:.4,rayon:.14,teinte:[.86,.93,1.]})}reussie(k)}}
  const nom=v<2.1?'Pirouette':v>4.3?'Double saut':'Saut';if(p.label!==nom){p.label=nom;hudKey=''}
  if(v>1.1&&!fingers.size&&(!P.sorte||P.sorte==='arabesque')){const off=angleDiff(a.h,yaw);yaw+=sin(clamp(off,-PI/2,PI/2))*(abs(off)>2.6?0:1)*d*1.25}
  p.shot.yaw=yaw;p.shot.zoom=mix(p.shot.zoom,6.0+v*.22,.05)
 }
 listeners.push(name=>{if((name==='round'||name==='room'||name==='town')&&P.on)P.finir();if(name==='partie')P.lire()})
}
//@@ cadeaux.js
'use strict'
const cadeaux12={porte:{echarpe:false,bonnet:false}}
{
 const K=cadeaux12,rouge=0xc22a2f,ivoire=0xf6ead0
 wares.cape.items.hiver={name:'Cape d\u2019hiver',gift:'Derrière la douzième porte du calendrier',main:0x1f4a86,second:0xf2f6ff,hem:0xffffff,motif:'semis'}
 wares.cimier.items.etoile={name:'Étoile de l\u2019hiver',gift:'Derrière la dernière porte du calendrier',kind:'etoile',main:0xffc84a,second:0xf4f8ff,glow:.35}
 {const forge0=forgeCrest;forgeCrest=k=>{if(k!=='etoile')return forge0(k);const M=new Smith().on('cimier'),{plumeA:A,plumeB:B,brass:G,gold:O}=hue
  const bord=(b,u)=>{const d=2*u-1,doux=x=>sqrt(x*x+.030),w=1-(doux(d)-.1732)/(doux(1)-.1732),q=[.0668*d,mix(.1613,b%2?.262:.372,w)],h=b*PI/4,c=cos(h),z=sin(h);return [q[0]*c+q[1]*z,q[1]*c-q[0]*z]}
  M.at(0,.47,0,0,()=>{for(let b=0;b<8;b++)for(const f of [-1,1])M.patch((u,v)=>{const [x,y]=bord(b,u),r=1-v,e=sqrt(1-r**2.6);return [x*r,y*r,f*.082*e,.80+.24*e]},seg(20),seg(11),b%2?B:A,{out:[sin(b*PI/4)*.1,cos(b*PI/4)*.1,-f]});for(const f of [-1,1])M.ball(0,0,f*.052,.062,.062,.046,O,0,seg(20))})
  M.lathe(0,-.03,0,[[.10,0],[.114,.016],[.116,.036],[.098,.062],[.064,.086],[.042,.112],[.036,.136],[.046,.158],[.040,.182],[.026,.198]],G,0,seg(28));for(let i=0;i<9;i++){const a9=i*tau/9;M.ball(.076*sin(a9),.034+.012*(i%2),.076*cos(a9),.044,.036,.044,B,0,seg(16))}return M}}
 K.donner=(k,vrai=true)=>{K.porte[k]=vrai;K.habiller()}
 const echarpe=()=>{const M=new Mason(),n=22,tour=(r,y,q,c,k)=>M.strand([...Array(n+1)].map((_,i)=>{const h=tau*i/n;return [sin(h)*r*1.12,y+.014*sin(h*3+k)-.030*cos(h),-cos(h)*r]}),u=>q*(1+.07*sin(u*tau*7+k)),c,9,7,{flat:1.2});tour(.262,.535,.070,rouge,0);tour(.250,.605,.056,0xd8453f,2)
  const pan=(L,l,ry)=>{M.strand(L,u=>l*(.86+.18*u),rouge,9,7,{flat:.26});const a9=L.at(-1),b9=L.at(-2),dy=a9[1]-b9[1],dz=a9[2]-b9[2],dx=a9[0]-b9[0];for(const k of [-.55,-.15]){const X=a9[0]+dx*k,Y=a9[1]+dy*k,Z=a9[2]+dz*k;M.box(X,Y,Z,l*2.06,.030,l*.62,ivoire,9,{ry})}for(let i=0;i<6;i++)M.box(a9[0]+(i-2.5)*l*.34*cos(ry),a9[1]-.030,a9[2]-(i-2.5)*l*.34*sin(ry),.014,.066,.014,ivoire,9)}
  pan([[-.115,.545,-.300],[-.135,.44,-.365],[-.150,.32,-.392],[-.160,.19,-.392]],.080,0)
  return M.geometry()}
 const bonnet=F=>{if(F.bonnet12)return F.bonnet12;const g=F.g,P=g.attributes.position.array,I=g.attributes.skinIndex,W=g.attributes.skinWeight,e=I?.itemSize||4,n9=W?.normalized?255:1,k=F.id.tete,o=F.os[k].rest,L=[];let y=-9,z=0,r=0
  for(let i=0;i<P.length/3;i++){let v=0;for(let j=0;j<e;j++)if(I.array[i*e+j]===k)v+=W.array[i*e+j]/n9;if(v<.6)continue;const q=[P[i*3],P[i*3+1],P[i*3+2]];L.push(q);if(abs(q[0])<.03&&q[1]>y){y=q[1];z=q[2]}}
  for(const q of L)if(q[1]<y-.030&&q[1]>y-.075&&abs(q[2]-z)<.08)r=max(r,abs(q[0]));r=clamp(r||.08,.055,.13);if(y<-8)return F.bonnet12=null
  const M=new Mason(),n=12;M.at(0,y-o.y-.038,z-o.z+.008,0,()=>{M.lathe(0,0,0,[[r*1.02,.012],[r*1.06,.05],[r*.92,.098],[r*.50,.138],[0,.150]],rouge,9,n);M.lathe(0,0,0,[[r*1.03,-.014],[r*1.15,.004],[r*1.15,.032],[r*1.03,.046]],ivoire,9,n);M.ball(.004,.170,0,.034,.032,.034,ivoire,9,7,{bump:.2})},{rz:-.12,rx:.10});return F.bonnet12=M.geometry()}
 K.habiller=()=>{
  if(R.software||typeof a!=='object'||!a?.body)return
  if(K.porte.echarpe&&!K.echarpe){const m=K.echarpe=new T.Mesh(echarpe(),archerie12.matiere());m.castShadow=false;m.name='echarpe12';a.body.add(m)}
  if(K.echarpe)K.echarpe.visible=!!K.porte.echarpe
  const B=typeof pals==='object'?pals.get(a)?.bete:null;if(K.bete!==B){K.bonnet?.removeFromParent();K.bonnet=null;K.bete=B}
  if(K.porte.bonnet&&B?.b?.tete&&!K.bonnet){const g=bonnet(B.F);if(g){const m=K.bonnet=new T.Mesh(g,archerie12.matiere());m.castShadow=false;m.name='bonnet12';B.b.tete.add(m)}}
  if(K.bonnet)K.bonnet.visible=!!K.porte.bonnet
 }
 let vu9=0;listeners.push(name=>{if(name==='draw'&&(K.porte.echarpe||K.porte.bonnet)&&(t-vu9>.5||t<vu9)){vu9=t;K.habiller()}})
}
//@@ calendrier.js
'use strict'
const calendrier12={clefs:0,ouvertes:0,lieu:{phi:.5,u:0,y:3.34,z:-.80},mots:[
 'La première fournée de l\u2019hiver est pour toi. Souffle dessus : elle sort du four. Perrine',
 'On m\u2019a dit que tu te battais dans la neige. Mets une écharpe, et passe te réchauffer au fournil. Perrine',
 'Ce matin, il y avait des pas de renard jusqu\u2019à ma porte. Je lui ai laissé une miche. Ne le dis à personne. Perrine',
 'La ville est plus gaie depuis que tu y marches. Voilà, c\u2019est dit. Joyeux hiver, chevalier. Perrine'],
 portes:[['mot','Un mot de Perrine',0],['pieces','20 pièces',20],['objet','Une couronne de houx','couronne12'],['echarpe','Une écharpe de laine'],['pieces','25 pièces',25],['objet','Une guirlande de lampions','guirlande12'],
  ['mot','Un mot de Perrine',1],['bonnet','Un bonnet pour ton compagnon'],['objet','Une grande chaussette','bas12'],['pieces','30 pièces',30],['objet','Des pains d\u2019épices','epices12'],['cape','La cape d\u2019hiver','hiver'],
  ['mot','Un mot de Perrine',2],['objet','Une étoile de paille','paille12'],['pieces','35 pièces',35],['objet','Quatre bougies','bougies12'],['objet','Un traîneau de bois','traineau12'],['pieces','40 pièces',40],
  ['objet','Une boule à neige','boule12'],['mot','Un mot de Perrine',3],['objet','Un bonhomme qui ne fond pas','neige12'],['pieces','60 pièces',60],['objet','Un sapin de fête','sapin12'],['cimier','L\u2019étoile de l\u2019hiver','etoile']]}
{
 const C=calendrier12,N=C.portes.length,entier=(n,m)=>Number.isInteger(n)?clamp(n,0,m):0
 C.lire=()=>{const s=keep.get('calendrier',null)||{},g=typeof cadeaux12==='object'?cadeaux12.porte:{};C.ouvertes=entier(s.o,N);C.clefs=entier(s.c,N-C.ouvertes);g.echarpe=!!s.e&&C.ouvertes>3;g.bonnet=!!s.b&&C.ouvertes>7;if(typeof cadeaux12==='object')cadeaux12.habiller()
  if(C.ouvertes>11&&!purse.owned.cape.includes('hiver'))purse.owned.cape.push('hiver');if(C.ouvertes>23&&!purse.owned.cimier.includes('etoile'))purse.owned.cimier.push('etoile');C.peindre3D?.()}
 C.tenir=()=>{const g=typeof cadeaux12==='object'?cadeaux12.porte:{};keep.set('calendrier',{c:C.clefs,o:C.ouvertes,e:g.echarpe?1:0,b:g.bonnet?1:0})}
 C.reste=()=>N-C.ouvertes;C.prete=()=>C.clefs>0&&C.reste()>0
 C.gagner=pourquoi=>{if(partie.courante==='visite'||!saisons12.enFete()||C.clefs>=C.reste())return false;C.clefs++;C.tenir();later?.(()=>{if(C.prete())say('Une clé du calendrier de l\u2019hiver est à toi',3.2)},2600);signal('calendrier',{clef:true,pourquoi});C.rafraichir?.();return true}
 listeners.push((name,e)=>{
  if(name==='end'&&e?.win&&!e.draw&&!e.essai)C.gagner('duel')
  if(name==='service')C.gagner('service')
  if(name==='partie'||name==='ready')C.lire()
 })
 C.ouvrir=()=>{
  if(!C.prete()||partie.courante==='visite')return null;const i=C.ouvertes,[g,nom,v]=C.portes[i];C.ouvertes++;C.clefs--
  if(g==='pieces'){purse.coins+=v;savePurse()}
  else if(g==='objet'){nid.stock[v]=(nid.stock[v]||0)+1;nidSave()}
  else if(g==='cape'||g==='cimier'){if(!purse.owned[g].includes(v))purse.owned[g].push(v);savePurse()}
  C.tenir();foley(1500,520,.10,.16);foley(420,200,.16,.10);for(const [k,f] of [523,659,784,1046].entries())later?.(()=>tone(f,f*1.004,.32,'triangle',.05),90+k*85);if(typeof hudKey!=='undefined')hudKey='';C.peindre3D?.(i);signal('calendrier',{porte:i+1});return i
 }
 C.suite=i=>{const [g,nom,v]=C.portes[i];return g==='pieces'?'Dans ta bourse.':g==='objet'?'Dans ta maison, prêt à poser.':g==='cape'?'Dans ta garde-robe, au Fil d\u2019Or et au miroir.':g==='cimier'?'À poser sur ton heaume, chez la heaumière et au miroir.':g==='echarpe'||g==='bonnet'?(p=>g==='echarpe'?p?'Autour de ton cou.':'Bien chaude. Touche « Porter » pour la nouer.':p?'Sur la tête de ton compagnon.':'À la taille de ton compagnon. Touche « Porter » pour le lui mettre.')(typeof cadeaux12==='object'&&cadeaux12.porte[g]):C.mots[v]}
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
 C.page=()=>{
  if(typeof document.createElement!=='function')return null;const boite=make('div','calendrier12'),mur=make('div','mur12'),dit=make('p','dit12'),pied=make('div','pied12');let vue=min(C.ouvertes,N-1),vient=-1;dit.setAttribute?.('role','status')
  const peindre=()=>{
   const n=C.clefs;mur.replaceChildren(...C.portes.map(([g,nom],i)=>{const o=i<C.ouvertes,ici=i===C.ouvertes&&n>0,b=make('button','porte12 ton12-'+(i+Math.floor(i/8))%4+(o?' ouverte12':'')+(ici?' prete12':'')+(i===vue?' vue12':'')+(i===vient?' vient12':''));b.type='button';b.setAttribute('aria-label',`Porte ${i+1}, ${nom}. ${o?'Ouverte':ici?'Prête à s\u2019ouvrir':'Fermée'}`);b.innerHTML=`<span class="niche12">${C.dessin(i)}</span><span class="vantail12"><b>${i+1}</b><i>${C.dessin(i)}</i></span>`
    b.onclick=()=>{vue=i;vient=-1;if(ici){vient=C.ouvrir();if(typeof vient!=='number')vient=-1}else foley(700,420,.05,.06);peindre()};return b}))
   const [g,nom]=C.portes[vue],o=vue<C.ouvertes,avant=vue-C.ouvertes;dit.replaceChildren(make('strong','',`${vue+1} · ${nom}`),make('span','',o?C.suite(vue):avant===0&&n>0?'Cette porte est prête : touche-la.':avant<n?'Ta clé l\u2019ouvrira juste après.':`Encore ${avant-n+1} ${avant-n?'victoires ou services':'victoire ou service'} pendant la fête.`))
   pied.replaceChildren(make('span','clefs12',C.reste()?`${n} clé${n>1?'s':''} · ${C.ouvertes} porte${C.ouvertes>1?'s':''} sur ${N}`:'Les vingt-quatre portes sont ouvertes'))
   if(o&&(g==='echarpe'||g==='bonnet')&&typeof cadeaux12==='object'){const p=cadeaux12.porte,b=make('button','porter12',p[g]?'Ranger':'Porter');b.type='button';b.onclick=()=>{cadeaux12.donner(g,!p[g]);C.tenir();foley(800,500,.06,.08);peindre()};pied.append(b)}
   else if(o&&g==='mot'&&typeof courrier12==='object'&&roam.active&&!$('#menu').open&&courrier12.etat.l['hiver'+(C.portes[vue][2]+1)]){const b=make('button','porter12','Lire la lettre');b.type='button';b.onclick=()=>courrier12.ouvrir('hiver'+(C.portes[vue][2]+1),{relire:true,retour:()=>C.regarder()});pied.append(b)}
   else if(C.prete()){const b=make('button','porter12 or12',`Ouvrir la porte ${C.ouvertes+1}`);b.type='button';b.onclick=()=>{vue=C.ouvertes;vient=C.ouvrir()??-1;peindre()};pied.append(b)}
  }
  peindre();const regle=make('p','regle12',saisons12.enFete()?'Chaque duel gagné et chaque service rendu donnent une clé. Rien ne presse : tout reste là.':'Les clés se gagnent pendant la fête de l\u2019hiver. Tu peux la garder toute l\u2019année dans les Réglages.');boite.append(regle,dit,pied,mur);C.rafraichir=()=>{if(boite.isConnected)peindre()};return boite
 }

 const L12=4.24,H12=1.74,NX=8,NY=3,PX=L12/NX,PY=H12/NY,cx=i=>L12/2-PX*(i%NX+.5),cy=i=>H12-PY*(Math.floor(i/NX)+.5)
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
  if(!cartes)return;const P=cartes.geometry.attributes.position,Q=cartes.geometry.attributes.normal;for(let i=0;i<N;i++){const X=cx(i),Y=cy(i),w=PX*.43,h=PY*.43,a9=vole[i]*1.92,c=cos(a9),s=sin(a9),k=i*4
   for(let j=0;j<4;j++){const u=j===0||j===3?0:1,v=j<2?-1:1;P.setXYZ(k+j,X+w-u*2*w*c,Y+v*h,-.052-u*2*w*s);Q.setXYZ(k+j,s,0,-c);const n=(N+i)*4+j;P.setXYZ(n,X+w-u*2*w,Y+v*h,-.018);Q.setXYZ(n,0,0,-1)}}
  P.needsUpdate=Q.needsUpdate=true}
 const bois12=M=>{const c=0x6d4226,d=0x7b4c2c,mur=.56,X=L12/2+.09,H9=H12+.10,F9=.60
  M.box(0,H12/2,mur/2-.01,L12+.12,H12+.12,mur,c,11,{skip:'b'});for(const s of [-1,1]){M.box(s*X,H12/2,-.035,.13,H12+.30,.13,d,3);M.lathe(s*X,H12+.15,-.035,[[.05,0],[.075,.04],[.045,.10],[0,.17]],brass,0,7)}for(const y of [-.09,H12+.07])M.box(0,y,-.035,L12+.18,.13,.13,d,3)
  M.at(0,0,mur,0,()=>{for(const x of [-1,-.34,.34,1])craft.corbeau(M,x*(L12/2-.08),-.14,mur+.02,.50,.13,d)})
  for(let i=1;i<NX;i++)M.box(L12/2-PX*i,H12/2,-.024,.035,H12,.05,d,3,{skip:'btu'});for(let j=1;j<NY;j++)M.box(0,PY*j,-.024,L12,.035,.05,d,3,{skip:'blr'})
  craft.face(M,[[-X,H9,-.02],[X,H9,-.02],[0,H9+F9-.03,-.02]],[0,0,-1],c,11);M.at(0,H9+.25,-.035,0,()=>{const P=[...Array(10)].map((_,i)=>{const a9=i*PI/5,r=i%2?.075:.18;return [sin(a9)*r,cos(a9)*r,0]});for(let i=0;i<10;i++)M.sheet([[0,0,-.05],P[i],P[(i+1)%10]],i%2?0xffd978:0xf0b440,0,{single:true,glow:.5})})
  const q9=atan2(F9,X+.22),l9=hypot(X+.22,F9);for(const s of [-1,1]){M.box(s*(X+.22)/2,H9+F9/2,mur/2-.18,l9+.03,.055,mur+.36,0x8a5a36,3,{rz:-s*q9});const pts=[];for(let i=0;i<=7;i++){const u=i/7;pts.push([s*mix(-.02,X+.25,u),H9+mix(F9,0,u)+.075+.010*sin(i*2.1+s),mur/2-.19])}M.strand(pts,u=>u>.99?.20:.47+.02*sin(u*9+s),0xe9eef6,0,8,{flat:.19})}
  for(let i=0;i<17;i++){const u=(i+.5)/17,x=mix(-L12/2,L12/2,u);M.ball(x,H12+.075-.10*sin(PI*((u*4)%1)),-.115,.14,.052,.055,i%2?0x2f6a3c:0x3a7446,6,5,{bump:.14,rz:(i%3-1)*.3})}for(let i=0;i<5;i++){const x=mix(-L12/2,L12/2,i/4);for(const f of [-1,1])M.ball(x+f*.055,H12+.085,-.165,.056,.036,.02,0xc22a2f,9,4,{rz:f*.5});M.ball(x,H12+.085,-.18,.024,.024,.018,0xd8383a,9,4)}
  for(const s of [-1,1]){M.box(s*X,H12+.02,-.20,.035,.035,.24,iron,0);craft.lampBody(M,s*X,H12-.24,-.31,.72);const p=M.point(s*X*.6,H12-.2,-.5);fete12.feux.push([p.x,p.y,p.z,.8]);const q=M.point(s*X,H12-.26,-.31);fete12.halos.push([q.x,q.y,q.z,.8,0xffc36a])}}
 C.bois=M=>{const {phi,u,y,z=0}=C.lieu,n=lamps.length;M.at((square.r+.9+z)*sin(phi)+u*cos(phi),y,square.z+(square.r+.9+z)*cos(phi)-u*sin(phi),phi,()=>bois12(M));lamps.length=n}
 C.batir=()=>{
  const {phi,u,y,z=0}=C.lieu;C.pret=true
  if(!R.software&&typeof document.createElement==='function'){const t9=peindre();if(t9){const g=new T.BufferGeometry(),U=new Float32Array(N*16),I=[];for(let i=0;i<N*2;i++){const f=i<N?0:1,k=i%N,x=(k%NX+f*NX)/(NX*2),y9=1-(Math.floor(k/NX)+1)/NY,e=.0012;U.set([x+e,y9+e*2,x+1/(NX*2)-e,y9+e*2,x+1/(NX*2)-e,y9+1/NY-e*2,x+e,y9+1/NY-e*2],i*8);const o=i*4;I.push(o,o+1,o+2,o,o+2,o+3)}
   g.setAttribute('position',new T.BufferAttribute(new Float32Array(N*24),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(N*24),3));g.setAttribute('uv',new T.BufferAttribute(U,2));g.setIndex(I);cartes=new T.Mesh(g,new T.MeshLambertMaterial({map:t9,emissiveMap:t9,emissive:0xffffff,emissiveIntensity:.12,side:T.DoubleSide}));cartes.frustumCulled=false;cartes.name='portes12';cartes.userData.q='sans12';cartes.visible=false;const w=[(square.r+.9+z)*sin(phi)+u*cos(phi),y,square.z+(square.r+.9+z)*cos(phi)-u*sin(phi)];cartes.position.set(...w);cartes.rotation.y=phi;town.add(cartes);C.cartes=cartes;for(let i=0;i<C.ouvertes;i++)vole[i]=1;C.peindre3D()}}
  const p={x:(square.r-1.35)*sin(phi)+u*cos(phi),z:square.z+(square.r-1.35)*cos(phi)-u*sin(phi)};doors.push({id:'calendrier',name:'Le calendrier de l\u2019hiver',get x(){return C.la?p.x:-999},z:p.z,facing:phi,reach:1.9,open(){C.regarder()}});C.place=p}
 C.regarder=()=>openSheet({id:'calendrier',name:'Le calendrier de l\u2019hiver',who:'Perrine l\u2019a peint cet automne',tabs:['calendrier'],say:C.prete()?'Tu as une clé. À toi d\u2019ouvrir !':'Chaque porte attendra le temps qu\u2019il faudra.',facing:C.lieu.phi})
 {const q=quarter;quarter='coeur';works.push(()=>C.batir());quarter=q}
 listeners.push(name=>{if(name!=='draw'||!C.pret)return;const v=C.la=typeof fete12==='object'&&fete12.on&&fete12.posee;saisons12.montrer(cartes,'coeur',v);if(!v||!cartes||!roam.active)return
  cartes.material.emissiveIntensity=.10+.62*airs.uGlow.value;let bouge=false;for(let i=0;i<N;i++){const b=i<C.ouvertes?1:0;if(abs(vole[i]-b)>.002){vole[i]=mix(vole[i],b,.09);bouge=true}else vole[i]=b}if(bouge)C.peindre3D()})
 if(typeof accueil==='object'){accueil.vues.calendrier={titre:'Le calendrier de l\u2019hiver',corps(){return C.page()||make('div')}};accueil.medailles.push(['calendrier','Calendrier'])}
 if(typeof panes==='object')panes.calendrier=body=>{body.className='pane calendrier';const p=C.page();if(p)body.replaceChildren?.(p)}
 if(typeof partie==='object'&&partie.volet)partie.volet('calendrier',()=>C.lire(),()=>C.tenir())
 if(typeof visite==='object'&&visite.sujets){visite.sujets.add('calendrier');visite.etapes?.push(()=>typeof fete12==='object'&&fete12.on?[{titre:'La fête de l\u2019hiver',sous:C.ouvertes?C.ouvertes+(C.ouvertes>1?' portes ouvertes au calendrier':' porte ouverte au calendrier'):'Le grand sapin de la place',t:5.4,lieu:{x:5.4,z:63.4,h:-.5},geste:'salut',oeil:u=>[mix(-2.5,.8,u),mix(1.9,3.2,u),mix(58.5,60.5,u)],but:u=>[mix(6.5,9.1,u),mix(1.6,4.2,u),mix(68,72.5,u)]}]:[])}
 if(typeof depart==='object'&&depart.quand)depart.quand(()=>{if(typeof banc10==='object')banc10.suites.push(()=>{C.clefs=C.reste();C.tenir()})})
 C.lire()
}
//@@ regals.js
'use strict'
const regals12={marchands:['nanon','gaspard','oriane'],choeur:[],chant:null,attente:6}
{
 const G=regals12,A=saisons12.air,fete=()=>typeof fete12==='object'&&fete12.on&&fete12.posee
 Object.assign(foods,{
  bonhomme12:{name:'Bonhomme d\u2019épices',price:4,at:'epices12',pep:1.1,last:55,word:'On commence toujours par les pieds. Ou par la tête. Jamais par le milieu.',make:M=>craft.epice12(M,0,-.09,0,1.5)},
  coeur12:{name:'C\u0153ur au miel',price:4,at:'epices12',pep:1.1,last:55,word:'À offrir. Ou pas.',make:M=>craft.epice12(M,0,0,0,1.7,0,'coeur')},
  orge12:{name:'Sucre d\u2019orge',price:2,at:'epices12',pep:1.08,last:45,word:'Il dure trois tours de fontaine.',make:M=>craft.orge12(M,0,-.13,0,1.35)},
  marrons12:{name:'Cornet de châtaignes',price:3,at:'marrons12',pep:1.1,last:60,word:'Ça réchauffe d\u2019abord les mains.',make:M=>{M.lathe(0,-.13,0,[[0,0],[.075,.17]],0xf2e3c2,0,9);for(let i=0;i<7;i++)M.ball(.036*sin(i*2.4),.045+.014*(i%3),.036*cos(i*2.4),.030,.024,.028,i%2?0x6a341c:0x55280f,0,7,{ry:i})}},
  chaud12:{name:'Chaud d\u2019épices',price:4,at:'chaud12',pep:1.1,last:60,drink:0x7a1f2c,word:'Raisin, orange, cannelle et girofle. Sans alcool, avec des moustaches.',make:M=>{craft.cup(M,0x9a4a34,0x7a1f2c);M.lathe(.02,.037,.01,[[.030,0],[.029,.006],[0,.007]],0xf08a2a,0,9);M.strand([[-.03,.02,-.02],[-.06,.13,-.05]],()=>.007,0x8a4a22,3,5)}},
  lait12:{name:'Lait chaud au miel',price:3,at:'chaud12',pep:1.08,last:60,drink:0xf6ecd8,word:'Pour les gorges qui ont trop chanté.',make:M=>craft.cup(M,0x6d7f8a,0xf6ecd8)}
 })
 const etals={epices:{id:'fete-epices',name:'Pains d\u2019épices de Nanon',who:'Nanon, pain d\u2019épices',seller:'nanon',at:'epices12',say:'Celui-là a un sourire de travers. Il est meilleur, tu verras.'},
  marrons:{id:'fete-marrons',name:'Châtaignes grillées',who:'Gaspard, marron chaud',seller:'gaspard',at:'marrons12',say:'Chaud, chaud ! Souffle avant, chevalier.'},
  chaud:{id:'fete-chaud',name:'Au Chaudron d\u2019épices',who:'Oriane, chaud d\u2019épices',seller:'oriane',at:'chaud12',say:'Une louche contre le froid, une louche pour la chance.'}}
 for(const [k,o] of Object.entries(etals)){const E=()=>fete()?fete12.etals.find(e=>e.genre===k):null;doors.push({id:o.id,name:o.name,get x(){return E()?.client.x??-999},get z(){return E()?.client.z??0},facing:0,reach:1.7,open(){const e=E();if(e)openSheet({...o,tabs:['gourmandises'],facing:e.phi})}})}
 if(!R.software&&layered){
  const [s0,s1,s2]=[skins[1],skins[3],skins[0]];const neufs=[
   {id:'nanon',name:'Nanon',job:'pain d\u2019épices',at:[-300,-300],turn:0,do:'attend',spec:{skin:s0,hair:hairs[3],style:'chignon',top:0xb5342f,robe:0x8a2a2c,apron:0xfdf4e2,trim:0xf6ead0,hat:'fichu',hatColor:0xf6ead0,laugh:true},lines:['Un c\u0153ur pour quelqu\u2019un, un bonhomme pour toi.','Le miel vient des ruches du moulin. Les abeilles dorment, chut.']},
   {id:'gaspard',name:'Gaspard',job:'marron chaud',at:[-300,-300],turn:0,do:'attend',spec:{skin:s1,hair:hairs[4],style:'court',beard:'pleine',top:0x2f6b4a,low:0x4a3a33,apron:0x5a3a2c,hat:'bonnet',hatColor:0xc22a2f,scarf:0xf0b43c,belly:.06},lines:['Écoute-les craquer. C\u2019est leur façon de dire oui.','Le secret, c\u2019est la fente. Sinon : boum.']},
   {id:'oriane',name:'Oriane',job:'chaud d\u2019épices',at:[-300,-300],turn:0,do:'attend',spec:{skin:s2,hair:hairs[6],style:'tresses',top:0x7a2a4c,robe:0x4a2a5a,apron:0xf4d9a0,trim:0xf4d9a0,shawl:true,cape:0xe0a03a,laugh:true},lines:['Il n\u2019y a pas une goutte d\u2019alcool là-dedans. Rien que du raisin et du courage.','Regarde la vapeur : elle fait des dragons.']}]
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
   n.absent=!e;if(!e){n.x=-300;n.z=-300;return true}if(abs(n.x-e.marchand.x)>.01||abs(n.z-e.marchand.z)>.01){n.x=e.marchand.x;n.z=e.marchand.z;n.h=e.phi;n.haut=.23;n.voile=1}
   n.vx=n.vz=0;n.reel=0;n.fixe=true;n.turn=e.phi;n.fin-=d;if(n.fin<=0){const k=n.action==='froid12'||n.action==='hele12'?'repos':n.close<11&&rand()<.5?'hele12':'froid12';n.action=k;n.T0=n.T;n.fin=k==='repos'?3+rand()*4:1.8+rand()*1.6}
   if(n.close<4&&n.wave<=0&&!n.vuJ){n.vuJ=t;n.wave=1.5}if(n.close>9)n.vuJ=0;tourneVers(n,n.close<5?n.turn+clamp(angleDiff(atan2(n.x-here.x,n.z-here.z),n.turn),-.6,.6):n.turn,d,4);return true}
  overCounter.add('nanon');overCounter.add('gaspard');overCounter.add('oriane')
 }
 const air=[[62,1],[67,1],[69,1],[71,2],[69,1],[67,2],[64,1],[62,3],[62,1],[67,1],[69,1],[71,2],[74,1],[69,3],[0,1],[71,1],[72,1],[74,1],[76,2],[74,1],[71,2],[67,1],[69,3],[62,1],[67,1],[69,1],[71,2],[69,1],[66,1],[67,1],[64,1],[67,4]]
 const tierce=m=>{const g=[62,64,66,67,69,71,72,74,76],i=g.indexOf(m);return i<2?m-5:g[i-2]},basse=[43,43,48,50,43,43,50,43,48,43,50,43,50,43]
 metiers.chante12=(Q,n,T9)=>{const k=sin(T9*2.6+(n.graine||0));mainG(Q,-.09,.93,-.31);mainD(Q,.09,.93,-.31);coudes(Q,.8,-.35,.35);Q.trx=.10+.06*k;Q.bouche=G.chant?.35+.45*abs(sin(T9*4.1+(n.graine||0))):.05;Q.sourcil=.6;Q.urz=.05*k}
 G.rassembler=()=>{const S=fete12.sapin,L=folk.filter(n=>!n.absent&&n.x>-60&&!n.assis&&!n.keeps&&!n.fete12&&!n.jeu12&&!n.public12&&!n.dedans&&!n.vie?.forge&&!n.vie?.jeu&&!(n.haut>.1)&&!n.fixe&&hypot(n.x-S.x,n.z-S.z)<26).sort((p,q)=>hypot(p.x-S.x,p.z-S.z)-hypot(q.x-S.x,q.z-S.z)).slice(0,3);G.choeur=L;L.forEach((n,i)=>{if(n.cause)finit(n.cause);const h=atan2(square.x-S.x,square.z-S.z)+(i-1)*.36;n.chante12={x:S.x+sin(h)*2.75,z:S.z+cos(h)*2.75,h};n.bute=0})}
 G.disperser=()=>{for(const n of G.choeur){delete n.chante12;n.action='marche';n.bute=0}G.choeur=[]}
 {const v0=vieDuJour;vieDuJour=function(n,d){const c=n.chante12;if(!c)return v0(n,d);if(hypot(n.x-c.x,n.z-c.z)>.3&&!(n.bute>1.2)){marche(n,c.x,c.z,1.7,d,.25);return true}n.vx=n.vz=0;n.reel=0;n.bute=0;if(n.action!=='chante12'){n.action='chante12';n.T0=n.T}tourneVers(n,c.h+PI,d,4);return true}}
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
 const dits12={neige:['Regarde tes traces : on sait toujours où tu vas.','Tire la langue. Allez, personne ne regarde.','La ville a mis sa cape blanche.','Milo dit qu\u2019il y a un flocon pareil à un autre. Il cherche depuis ce matin.'],
  gel:['La fontaine a gelé d\u2019un coup. Le petit chevalier en a l\u2019air vexé.','Les patins sont au bord de la glace. Vas-y, elle porte !','Ça pique le nez, ce froid. Ça réveille les oreilles.'],
  fete:['Tu as vu le sapin ? On a mis deux jours à le planter droit.','Le ch\u0153ur chante mieux quand on l\u2019écoute de près.','Garde une châtaigne dans chaque gant. Vieux truc de garde.','Au calendrier, chaque porte attend. Même en retard, même l\u2019an prochain.','La bataille de boules, c\u2019est près du petit fort. Je ne t\u2019ai rien dit.'],
  pluie:['Une armure sous la pluie, ça chante. Écoute !','Mets ta capuche, chevalier. Enfin\u2026 ton heaume.','Après la pluie, regarde au-dessus de l\u2019hôtel de ville.'],
  brume:['Ce matin, le port a disparu. Il revient toujours.','Dans la brume, on se dit bonjour deux fois.'],vent:['Tiens ton panache, il a des envies de voyage !','Le vent a encore volé une page à Ysée.'],nuages:['Celui-là, là-haut, on dirait un cheval. Ou une tarte.'],soleil:['Quelle lumière ! Même les pierres sourient.']}
 if(typeof replique==='function'){const r0=replique;replique=function(n){const L=[...(fete()?dits12.fete:[]),...(A.neige>.5?dits12.neige:A.sol>.6?[...dits12.gel.slice(fete()?0:2),dits12.neige[0]]:dits12[saisons12.quel]||[])];if(L.length&&!n.fete12&&rand()<.36){let s=L[rand()*L.length|0];if(s===G.dernier)s=L[(L.indexOf(s)+1)%L.length];G.dernier=s;return n.dernier=s}return r0(n)}}
 const doux12=typeof bribes==='object'?bribes.soir.indexOf('Il fait doux, ce soir.'):-1;G.parler=()=>{if(doux12>=0)bribes.soir[doux12]=A.sol>.3||A.neige>.3?'Ça pince, ce soir.':A.pluie>.3?'Quel temps, ce soir !':'Il fait doux, ce soir.'}
 let avant=0;listeners.push(name=>{if(name==='temps'||name==='town')G.parler();if(name!=='draw')return;const n=horloge12(),d=clamp(n-avant,0,.1);avant=n;if(roam.active&&!paused)G.avancer(d)})
}
//@@ foire.js
'use strict'
if(typeof auComptoir==='object')for(const id of ['tancrede12','josselin12','eglantine12','griotte12','cornebut12','toussaint12','pivoine12','ferreol12','ondine12'])auComptoir[id]='taverne'
const foire12={jeux:{},ordre:['arc','course','quilles'],lots:{},primes:[40,60,90],etat:null}
{
 const F=foire12,dom=typeof document==='object'&&typeof document.createElement==='function'&&typeof document.body?.append==='function'
 const neuf=()=>({v:1,niv:{},rec:{},paye:{},lots:[],porte:{},choix:{},faits:{},fantome:null}),E=F.etat=neuf()
 const objet=v=>v&&typeof v==='object'&&!Array.isArray(v)?v:{},nombre=v=>typeof v==='number'&&isFinite(v)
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
 const jour=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()}
 F.jour=jour
 const tri=(j,L)=>L.sort((p,q)=>(F.jeux[j].bas?1:-1)*(p.score-q.score))
 F.tableau=(j,n)=>tri(j,[...(F.jeux[j].gens?.[n]||[]).map(([nom,score])=>({nom,score})),...(E.rec[j+n]||[]).slice(0,3).map(score=>({nom:'Toi',score,moi:true}))])
 F.meilleur=(j,n)=>{const L=E.rec[j+n];return L?.length?(F.jeux[j].bas?min(...L):max(...L)):null}
 F.don=k=>{if(!F.lots[k]||E.lots.includes(k))return false;E.lots.push(k);const L=F.lots[k];if(L.ou&&!E.porte[L.ou])E.porte[L.ou]=k;return true}
 F.fini=(j,n,score,{place=9,faits=[],garde=true}={})=>{
  const J=F.jeux[j],k=j+n,avant=F.meilleur(j,n),record=garde&&(avant===null||(J.bas?score<avant:score>avant)),lots=[];let prime=0
  if(garde){E.rec[k]=tri(j,[...(E.rec[k]||[]),score].map(score=>({score}))).map(o=>o.score).slice(0,10)}
  if(place===1&&E.paye[k]!==jour()){E.paye[k]=jour();prime=F.primes[n]}
  if(place===1)faits=[...faits,'premier'+n];for(const f of faits){E.faits[j+'-'+f]=(E.faits[j+'-'+f]||0)+1;for(const [l,o] of Object.entries(F.lots))if(o.jeu===j&&o.fait===f&&F.don(l))lots.push(l)}
  if(prime){purse.coins+=prime;savePurse();hudKey=''}F.garder();F.habille?.();F.affiche?.();signal('foire',{jeu:j,niveau:n,score,place,faits,lots});return {record,prime,lots,avant}
 }
 F.solder=(r,place)=>{const L=[place===1?'Première place':'',r.record?'Ton meilleur résultat':'',r.prime?'+'+r.prime+' pièces':'',...r.lots.map(k=>F.lots[k].nom)].filter(Boolean);if(L.length)later(()=>say(L.join(' · '),3.4),300)}
 F.tout=()=>{for(const k in F.lots)F.don(k);F.garder();F.habille?.();F.affiche?.()}
 if(typeof depart==='object')depart.quand?.(()=>{if(typeof banc10==='object')banc10.suites.push(F.tout);if(typeof manette==='object')manette.plans?.unshift(()=>document.querySelector('.pan12f'))})
 F.ms=()=>typeof performance==='object'?performance.now():t*1000
 F.presents=()=>{for(const n of folk)if(n.u?.uFondu&&!n.absent&&!n.hors11&&(n.x<-60)===!!roomNow&&hypot(n.x-here.x,n.z-here.z)<16)n.u.uFondu.value=1}
 let trame9;const trame=()=>{
  if(trame9!==undefined)return trame9;const c0=dom&&layered?document.createElement('canvas'):null;if(!c0?.getContext)return trame9=null
  const n=512,faire=c=>{c.width=2*n;c.height=n;return c.getContext('2d',{willReadFrequently:true})},g=faire(c0),H=faire(document.createElement('canvas')),r=dice(1207),gris=v=>`rgb(${v|0},${v|0},${v|0})`,ton=(v,k=1)=>`rgb(${min(255,v*k*268)|0},${min(255,v*k*250)|0},${min(255,v*k*(150+72*v))|0})`
  g.fillStyle=ton(.21);g.fillRect(0,0,2*n,n);H.fillStyle=gris(16);H.fillRect(0,0,2*n,n);g.lineCap=H.lineCap='round'
  const trait=(q,x,y,l,a,w,arc,s,dy=0)=>{const c=cos(a)*l/2,k=sin(a)*l/2;q.strokeStyle=s;q.lineWidth=w;q.beginPath();q.moveTo(x-c,y-k+dy);q.quadraticCurveTo(x,y+arc+dy,x+c,y+k+dy);q.stroke()}
  const brin=(x,y,l,a,w,v,z,arc)=>{for(const d of y<60?[0,n]:y>n-60?[0,-n]:[0]){const Y=y+d;trait(g,x,Y,l,a,w+1.8,arc,ton(v,.46));trait(g,x,Y,l,a,w,arc,ton(v));trait(g,x,Y,l*.96,a,w*.30,arc,ton(v,1.26),-w*.20);trait(H,x,Y,l,a,w+1,arc,gris(z*120));trait(H,x,Y,l,a,w*.62,arc,gris(z*195));trait(H,x,Y,l,a,w*.26,arc,gris(z*250))}}
  for(const q of [g,H]){q.save();q.beginPath();q.rect(0,0,n,n);q.clip()}
  for(let i=0;i<1050;i++){const u=i/1050,l=r(70,250);brin(r(-20,n+20),r(n),l,r(-.055,.055)+(r()<.10?r(-.42,.42):0),r(3.4,8.8)*(1-.15*u),(.36+.42*u)*r(.80,1.16),.30+.70*u,r(-7,7))}
  for(let i=0;i<34;i++){const x=r(n),y=r(n),R=r(60,170),k=r(7,17);for(const d of [-n,0,n]){g.save();g.translate(x,y+d);g.scale(R,k);const q=g.createRadialGradient(0,0,0,0,0,1),s=i%2?'70,38,8':'255,240,180';q.addColorStop(0,`rgba(${s},${i%2?.34:.26})`);q.addColorStop(1,`rgba(${s},0)`);g.fillStyle=q;g.beginPath();g.arc(0,0,1,0,tau);g.fill();g.restore()}}
  for(const x of [n*.25,n*.75])for(const [q,s,f] of [[g,'44,22,6',.80],[H,'0,0,0',.85]]){const d=q.createLinearGradient(x-30,0,x+30,0);d.addColorStop(0,`rgba(${s},0)`);d.addColorStop(.36,`rgba(${s},${f*.34})`);d.addColorStop(.5,`rgba(${s},${f})`);d.addColorStop(.64,`rgba(${s},${f*.34})`);d.addColorStop(1,`rgba(${s},0)`);q.fillStyle=d;q.fillRect(x-30,0,60,n)}
  for(const q of [g,H])q.restore()
  for(const q of [g,H]){q.save();q.beginPath();q.rect(n,0,n,n);q.clip()}
  const rond=(q,x,y,R,e,a,s)=>{q.fillStyle=s;q.beginPath();q.ellipse(x,y,R,R*e,a,0,tau);q.fill()}
  for(let i=0;i<1500;i++){const u=i/1500,x=n+r(n),y=r(n),v=(.40+.42*u)*r(.82,1.14),z=.35+.65*u
   if(r()<.16)brin(x,y,r(24,74),r(tau),r(4,7),v,z,r(-8,8));else{const R=r(5,9.4),e=r(.62,1),a=r(tau);rond(g,x,y,R+1.6,e,a,ton(v,.42));rond(g,x,y,R,e,a,ton(v,1.10));rond(g,x,y,R*.52,e,a,ton(.17));rond(H,x,y,R+1,e,a,gris(z*120));rond(H,x,y,R*.86,e,a,gris(z*250));rond(H,x,y,R*.50,e,a,gris(z*46))}}
  for(const q of [g,H])q.restore()
  const A9=g.getImageData(0,0,2*n,n).data,B9=H.getImageData(0,0,2*n,n).data,data=new Uint8Array(2*n*n*4);for(let i=0;i<data.length;i+=4){data[i]=A9[i];data[i+1]=A9[i+1];data[i+2]=A9[i+2];data[i+3]=128+(B9[i]-128)*.46}
  const m=new T.DataTexture(data,2*n,n,T.RGBAFormat);m.wrapS=T.ClampToEdgeWrapping;m.wrapT=T.RepeatWrapping;m.minFilter=T.LinearMipmapLinearFilter;m.magFilter=T.LinearFilter;m.generateMipmaps=true;m.anisotropy=min(6,R.capabilities.getMaxAnisotropy());m.needsUpdate=true;return trame9=m}
 let paille9=null;const GRAIN=F.GRAIN='weave=texture(uLayers,vec3(vUvw.xy,vCode.x>16.5?1.:vCode.x>12.5?3.:vCode.x));'
 F.pailleux=()=>{if(paille9)return paille9;const m=paille9=cityMaterial(),im=trame();if(im){const avant=m.onBeforeCompile;m.customProgramCacheKey=()=>'paille12';m.onBeforeCompile=s=>{avant(s);s.uniforms.uPaille12={value:im};s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform sampler2D uPaille12;').replace(GRAIN,'if(vCode.x>7.5&&vCode.x<8.5)weave=texture2D(uPaille12,vUvw.xy);else '+GRAIN)}}return m}
 F.formeBotte=(M,leger=false)=>{
  const W=.51,n=leger?12:18,G8=layered?grainSize[8]:1,g=dice(46),X9=[-1,-.985,-.945,-.86,-.60,-.535,-.50,-.465,-.40,0,.40,.465,.50,.535,.60,.86,.945,.985,1],E9=[.80,.90,.965,1,1.02,.965,.885,.965,1.03,1.045,1.03,.965,.885,.965,1.02,1,.965,.90,.80],B9=[-1,-.92,-.60,-.18,0,.55,0,-.55,-.10,0,.10,.55,0,-.55,0,.18,.60,.92,1],G9=X9.map((_,i)=>i).filter(i=>!leger||![1,2,4,8,10,14,16,17].includes(i)),X=G9.map(i=>X9[i]),E=G9.map(i=>E9[i]),K=X.length
  const houle=(u,q)=>1+.020*sin(u*4.1+q*2+1)+.016*sin(u*7.3-q*3)+.012*sin(q*5+u*2.2),pt=(i,j,e=E[i])=>{const q=j/n*tau+PI/n,c=cos(q),s=sin(q),k=e*houle(X[i],q);return [Math.sign(s)*abs(s)**.50*.258*k,Math.sign(c)*abs(c)**.50*.298*k,Math.sign(s)*abs(s)**1.5,Math.sign(c)*abs(c)**1.5]}
  M.color(0xecca78);const f0=M.n,B=G9.map(i=>B9[i]);X.forEach((u,i)=>{for(let j=0;j<=n;j++){const [Y,Z,ny,nz]=pt(i,j),b=B[i],k=sqrt(max(.05,1-b*b));M.vert(u*W,Y,Z,b,ny*k,nz*k,(.005+(u+1)/2*.488)*G8,j/n*2*G8,8,0,0,Y<-.19?.62:Y<-.05?.86:1)}})
  for(let i=0;i<K-1;i++)for(let j=0;j<n;j++){const a=f0+i*(n+1)+j,b=a+n+1;M.tri(a,b,a+1);M.tri(a+1,b,b+1)}
  for(const s of [-1,1]){const i=s<0?0:K-1,r0=M.n;M.color(0xf4dc9c);for(const [e,dx] of [[E[0],0],[.50,.012]])for(let j=0;j<=n;j++){const [Y,Z]=pt(i,j,e);M.vert(s*(W+dx),Y,Z,s,Y*.5,Z*.5,(.75+Z*.72)*G8,(.5+Y*1.44)*G8,8,0,0,Y<-.17?.72:1)}const m=M.vert(s*(W+.016),0,0,s,0,0,.75*G8,.5*G8,8,0,0,1);for(let j=0;j<n;j++){const a=r0+j,b=a+n+1;s>0?(M.tri(a,b,a+1),M.tri(a+1,b,b+1),M.tri(m,b+1,b)):(M.tri(a,a+1,b),M.tri(a+1,b+1,b),M.tri(m,b,b+1))}}
  for(const [i,s] of [[G9.indexOf(6),-1],[G9.indexOf(12),1]]){M.strand(Array.from({length:n+1},(_,j)=>{const [Y,Z]=pt(i,j,.905);return [s*.50*W,Y,Z]}),()=>.0110,0xb07a3e,9,3);const y0=.258*.905+.010;for(const f of [-1,1])M.strand([[s*.50*W,y0+.004,.05*s],[s*.50*W+f*.026,y0+.020,.05*s+.024],[s*.50*W+f*.050,y0-.004,.05*s+.058]],[.0085,.0070,.0050],0xc08a4a,9,3)}
  for(let i=0;i<(leger?9:27);i++){const bout=i<(leger?4:10),s=i%2?1:-1,q=g(-.15,PI+.15),c=cos(q),z9=sin(q),k=g(.05,.15),v=g(-.13,.13),Y=Math.sign(z9)*abs(z9)**.5*.252,Z=Math.sign(c)*abs(c)**.5*.292,t9=[0xecca78,0xf4dfa0,0xc79a48,0xe0b860][i%4];if(bout){const y=g(-.19,.21),z=g(-.24,.24);M.strand([[s*(W-.01),y,z],[s*(W+k*.6),y+g(-.012,.020),z+g(-.02,.02)],[s*(W+k),y+g(-.045,.030),z+g(-.04,.04)]],[.0062,.0055,.0030],t9,0,3)}else{const u=g(-.95,.95)*W;M.strand([[u,Y,Z],[u+v*.6,Y+k*.55*z9+.008,Z+k*.55*c],[u+v,Y+k*z9*.8-.012,Z+k*c]],[.0062,.0054,.0028],t9,0,3)}}
 }
 const moules9=[null,null];F.bottes=(parent,nb,ombre=true,leger=false)=>{const forme=moules9[+leger]??=(()=>{const M=new Mason();F.formeBotte(M,leger);return M.geometry()})(),o=new T.InstancedMesh(forme,F.pailleux(),nb),M4=new T.Matrix4(),Q4=new T.Quaternion(),E4=new T.Euler(0,0,0,'YXZ'),S4=V(),P4=V();o.count=0;o.castShadow=ombre&&!R.software;o.receiveShadow=true;o.userData.solide=true;parent.add(o)
  o.placer=(i,x,y,z,ry,rx=0,l=1,s=1,k=i)=>o.setMatrixAt(i,M4.compose(P4.set(x,y,z),Q4.setFromEuler(E4.set(k%3===1?-rx:rx,ry+(k%3===1?PI:0),0)),S4.set(l*s,s,s)));return o}
 const tas9=new WeakMap();F.botte=(M,x,y,z,h,l=1.02,{sol=false,s:k9=1}={})=>{
  const m=M.m,X=m[0]*x+m[1]*y+m[2]*z+m[3],Y=m[4]*x+m[5]*y+m[6]*z+m[7],Z=m[8]*x+m[9]*y+m[10]*z+m[11],h9=atan2(m[2],m[10])+h;let o=tas9.get(M);if(!o)tas9.set(M,o=F.bottes(town,8))
  o.placer(o.count,X,Y+.262*k9,Z,h9,0,l/1.02,k9);o.count++;o.instanceMatrix.needsUpdate=true;o.computeBoundingSphere?.();if(sol)F.brins(M,x,y,z,h,l*.5,k9)}
 F.brins=(M,x,y,z,h,W,k9=1,n=17,g=dice(floor(abs(x*31+z*17)*5)+3))=>M.at(x,y,z,h,()=>{for(let i=0;i<n;i++){const s=g()<.5?-1:1,cote=g()<.72,u=cote?g(-1.05,1.05)*W:s*(W+g(.03,.24)),v=cote?s*(.30+g(.02,.22)):g(-.34,.34),a=g(tau),k=g(.05,.13);M.strand([[u-k*cos(a),.010,v-k*sin(a)],[u,.013+g(.006),v],[u+k*cos(a),.010,v+k*sin(a)]],()=>.0056,[0xecca78,0xc79a48,0xe0b860][i%3],0,3)}},{s:k9})
 const foin31=[0xecca78,0xf4dfa0,0xc79a48,0xe0b860,0xd8ad55],couche31=(M,g,x,z,a,k,y,r,c,l0=0,l1=0)=>{const X=k*sin(a),Z=k*cos(a);M.strand([[x-X,max(.008,y(x-X,z-Z)+l0),z-Z],[x+g(-.02,.02),y(x,z)+r*1.3,z+g(-.02,.02)],[x+X,max(.008,y(x+X,z+Z)+l1),z+Z]],[r*.8,r,r*.45],c,0,4)}
 F.meule=(M,x,y,z,R9,H,{n=300,graine=5,long=1,sol=34}={})=>M.at(x,y,z,0,()=>{const g=dice(graine),Y=(x,z)=>{const q=(x*x+z*z/(long*long))/(R9*R9);return q<1?H*sqrt(1-q*.96):.01};M.ball(0,.0,0,R9*.97,H*.97,R9*.97*long,0xb48a3c,0,18,{bump:.07,cap:PI*.52})
  for(let i=0;i<n;i++){const v=i*2.39996,q=sqrt((i+.5)/n),leve=i%9===4;couche31(M,g,q*R9*sin(v),q*R9*long*cos(v),v+PI/2+g(-1.15,1.15),g(.11,.22),Y,g(.009,.014),foin31[i%5],leve?g(.03,.11):0,i%7===2?g(.02,.09):0)}
  for(let i=0;i<sol;i++){const v=g(tau),q=R9*g(.98,1.30);couche31(M,g,q*sin(v),q*long*cos(v),g(tau),g(.07,.14),()=>.006,.008,foin31[i%5])}})
 F.litiere=(M,x,y,z,W,D,{n=190,graine=9}={})=>M.at(x,y,z,0,()=>{const g=dice(graine),Y=(x,z)=>.052*sqrt(max(0,1-(x/W)**4*.95-(z/D)**4*.95))+.004;M.ball(0,-.004,0,W*.99,.050,D*.99,0xb48a3c,0,18,{cap:PI*.5})
  for(let i=0;i<n;i++){const v=i*2.39996,q=sqrt((i+.5)/n),e=1/Math.max(abs(sin(v)),abs(cos(v)))**.55;couche31(M,g,q*W*e*sin(v)*.98,q*D*e*cos(v)*.98,g(tau),g(.10,.19),Y,g(.008,.012),foin31[i%5],0,i%8===3?g(.02,.06):0)}})
 F.ombres=(parent,nb,force=.42)=>{const g=new T.BufferGeometry(),P=[],K=[],I=[],n=4;for(let r=0;r<3;r++)for(let c=0;c<4;c++)for(let i=0;i<n;i++){const a=c*PI/2+PI/2*i/(n-1),e=[0,.16,.34][r],x=(c===0||c===3?1:-1),z=(c<2?1:-1);P.push(x*.80+cos(a)*e*(r?1:0),0,z*.74+sin(a)*e*(r?1:0));K.push(1,1,1,[1,.62,0][r])}
  const m=n*4;for(let r=0;r<2;r++)for(let i=0;i<m;i++){const a=r*m+i,b=r*m+(i+1)%m;I.push(a,b,a+m,b,b+m,a+m)}I.push(0,n,2*n,0,2*n,3*n);g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(K,4));g.setIndex(I)
  const o=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0x2a1a24,vertexColors:true,transparent:true,opacity:force,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),nb);o.count=0;o.frustumCulled=false;o.renderOrder=1;parent.add(o);const M4=new T.Matrix4(),Q4=new T.Quaternion(),S4=V(),P4=V(),H4=V(0,1,0);o.poser=(i,x,y,z,h,w,d)=>{o.setMatrixAt(i,M4.compose(P4.set(x,y,z),Q4.setFromAxisAngle(H4,h),S4.set(w,1,d)))};return o}
 F.matiere=(abri=false)=>{const m=cityMaterial();if(layered&&abri){const avant=m.onBeforeCompile;m.onBeforeCompile=s=>{avant(s);s.uniforms.uAbri={value:1}}}return m}
 F.anneau=(p,on,fin=false)=>{const o=p?.shadow?.children?.find(o=>o.geometry?.type==='RingGeometry');if(!o)return;o.visible=on;if(fin&&!o.plein12){const g=o.geometry.parameters;o.plein12=o.geometry;o.geometry=new T.RingGeometry(g.outerRadius-(g.outerRadius-g.innerRadius)*.38,g.outerRadius,72)}else if(!fin&&o.plein12){o.geometry.dispose();o.geometry=o.plein12;delete o.plein12}}
 F.fondu=racine=>{const f={v:1,L:[],vers(but,d,vite=.16){f.v+=clamp(but-f.v,-d/vite,d/(vite*1.5));racine.visible=f.v>.12;return f.v},finit(){for(const [m,av,ap] of f.L){m.onBeforeRender=av;m.onAfterRender=ap}f.L.length=0;racine.visible=true}};if(R.software)return f
  const gl=R.getContext();racine.traverse(m=>{if(!m.isMesh)return;const av=m.onBeforeRender,ap=m.onAfterRender;f.L.push([m,av,ap]);m.onBeforeRender=function(...x){av.apply(this,x);if(f.v<.98){gl.enable(gl.SAMPLE_COVERAGE);gl.sampleCoverage(max(.20,f.v),false)}};m.onAfterRender=function(...x){if(f.v<.98)gl.disable(gl.SAMPLE_COVERAGE);ap.apply(this,x)}});return f}
 F.res=x=>({x,v:0})
 F.glisse=(s,but,w,d)=>{const e=Math.exp(-w*d),x=s.x-but,q=(s.v+w*x)*d;s.v=(s.v-w*q)*e;return s.x=but+(x+q)*e}
 if(typeof document==='object'&&document.addEventListener)for(const type of ['pointerdown','pointermove','pointerup','pointercancel'])document.addEventListener(type,e=>{
  const p=pastime;if(!p?.doigt||typeof paused!=='undefined'&&paused||sheet)return
  if(type==='pointerdown'){const b=e.target?.closest?.('button,a,input,dialog,#talk,#menu,.pan12f');if(b&&b.id!=='act'||e.button>0)return}
  if(p.doigt(type.slice(7),e)){e.stopImmediatePropagation();e.preventDefault()}},{capture:true,passive:false})
 let boite=null;const el9=(tag,cls,...L)=>{const e=document.createElement(tag);if(cls)e.className=cls;for(const x of L)if(x!==null&&x!==undefined)e.append(x);return e}
 F.el=el9
 F.dom=dom
 F.scene=()=>{if(!dom)return null;if(!boite){boite=el9('div');boite.id='foire12';document.body.append(boite)}return boite}
 F.ouvre=nom=>{const b=F.scene();if(!b)return null;b.replaceChildren();document.body.classList.add('foire12','jeu12-'+(F.nom=nom));return b}
 F.ferme=()=>{F.leve();boite?.replaceChildren();boite?.classList.remove('cliche12');if(dom)document.body.classList.remove('foire12','photo12','jeu12-'+F.nom)}
 const couleur=c=>'#'+c.toString(16).padStart(6,'0')
 F.couleur=couleur
 F.fanions=L=>{
  const b=F.scene();if(!b)return {maj(){},tour(){}};const o=el9('div','fanions12'),P=L.map(q=>{const n=el9('b','','0'),f=el9('div','fanion12'+(q.moi?' moi':''),el9('i'),el9('span','',q.nom),n);f.style.setProperty('--a',couleur(q.a));f.style.setProperty('--b',couleur(q.b));o.append(f);return {f,n,v:0}});b.append(o)
  return {o,maj(V){const m=max(...V);P.forEach((p,i)=>{if(p.v!==V[i]){p.v=V[i];p.n.textContent=F.nombre?F.nombre(V[i]):String(V[i]);p.f.classList.remove('saute');void p.f.offsetWidth;p.f.classList.add('saute')}p.f.classList.toggle('tete',V[i]===m&&m>0)})},tour(i){P.forEach((p,k)=>p.f.classList.toggle('tour',k===i))}}
 }
 let ligne=null,fin=0
 F.dit=(texte,qui='',dur=2.4)=>{const b=F.scene();if(!b){return}if(!ligne||!ligne.isConnected){ligne=el9('p','ligne12f');b.append(ligne)}ligne.replaceChildren(...(qui?[el9('b','',qui)]:[]),qui?' « '+texte+' »':texte);ligne.classList.remove('la');void ligne.offsetWidth;ligne.classList.add('la');fin=t+dur}
 F.tait=()=>{fin=0;ligne?.classList.remove('la')}
 let outil='doigt';F.outil=()=>typeof manette==='object'&&manette.actif?'manette':outil
 if(typeof document==='object'&&document.addEventListener){document.addEventListener('pointerdown',e=>{outil=e.pointerType==='mouse'?'souris':'doigt'},{capture:true,passive:true});document.addEventListener('keydown',e=>{if(e.isTrusted&&/^(Arrow|Key|Enter|Space)/.test(e.code||''))outil='touches'},{capture:true,passive:true})}
 F.consigne=(o,dur=2.4)=>{const s=o[F.outil()]??o.doigt;F.dit(s.replace('{A}',typeof manette==='object'?manette.bouton(0):'A'),'',dur)}
 listeners.push(name=>{if(name==='draw'&&ligne&&fin&&t>fin)F.tait()})
 F.titre=(grand,petit='',dur=2.2)=>{const b=F.scene();if(!b)return;const o=el9('div','titre12f',el9('strong','',grand),petit?el9('span','',petit):null);b.append(o);if(typeof later==='function')later(()=>o.remove(),dur*1000);return o}
 F.points=(texte,x,y,cls='')=>{const b=F.scene();if(!b)return;const o=el9('b','points12 '+cls,texte);o.style.left=clamp(x,50,innerWidth-50)+'px';o.style.top=clamp(y,90,innerHeight-60)+'px';b.append(o);if(typeof later==='function')later(()=>o.remove(),1500)}
 let pan=null
 F.leve=()=>{pan?.remove();pan=null}
 F.panneau=({titre,sous='',lignes=[],note='',lots=[],boutons=[],ecrit=String})=>{
  F.leve();const b=F.scene();if(!b)return null;for(const o of b.querySelectorAll('.titre12f'))o.remove();const L=el9('ol','rang12');lignes.forEach((q,i)=>{const r=el9('li',(q.moi?'moi':'')+(i<3?' p'+(i+1):''),el9('i','',String(i+1)),el9('span','',q.nom),el9('b','',ecrit(q.score)));r.style.setProperty('--i',i);if(q.a!==undefined)r.style.setProperty('--a',couleur(q.a));L.append(r)})
  pan=el9('div','pan12f',el9('strong','',titre),sous?el9('em','',sous):null,L);if(note)pan.append(el9('p','',note))
  for(const k of lots){const o=F.lots[k],c=document.createElement('canvas');const q=el9('div','lot12',c,el9('span','',el9('small','','Tu gagnes'),el9('b','',o.nom),o.dit));pan.append(q);if(o.forme)F.portrait(c,o.forme,o.vue)}
  const r=el9('div','boutons12');boutons.forEach(([texte,fn,cls],i)=>r.append(button(texte,fn,cls||(i?'':'gold'))));pan.append(r);b.append(pan);const p=pan;requestAnimationFrame?.(()=>p.classList.add('la'));if(typeof manette==='object'&&document.body.classList.contains('manette10'))r.firstChild?.focus?.({preventScroll:true});return pan
 }
 F.badaud=(M,x,y,z,h,o,s=1)=>M.at(x,y,z,h,()=>{const de=M.n,dos=sin(h)>.5;person(M,o);for(let v=de;v<M.n;v++){const j=v*4,p=M.point(M.J[j],M.J[j+1],M.J[j+2]),b=M.J[j+3];M.J[j]=p.x;M.J[j+1]=p.y;M.J[j+2]=p.z;M.J[j+3]=b===3?dos?9:3:b===2?2:0}},{s})
 F.portrait=(toile,forme,{rx=0,ry=.6,rz=0,zoom=.92,large=150,haut=150}={})=>{
  const g=toile?.getContext?.('2d');if(!g)return;const e=min(2,globalThis.devicePixelRatio||1),W=toile.width=large*e,H=toile.height=haut*e,M=new Mason();M.at(0,0,0,ry,()=>forme(M),{rx,rz})
  const P=M.P,K=M.K,N9=M.N;let x0=9e9,x1=-9e9,y0=9e9,y1=-9e9;for(let i=0;i<M.n;i++){x0=min(x0,P[i*3]);x1=max(x1,P[i*3]);y0=min(y0,P[i*3+1]);y1=max(y1,P[i*3+1])}
  const s=min(W/(x1-x0||1),H/(y1-y0||1))*zoom,X=i=>W/2-(P[i*3]-(x0+x1)/2)*s,Y=i=>H/2-(P[i*3+1]-(y0+y1)/2)*s,F9=[]
  for(let i=0;i<M.idx.length;i+=3){const [a,b,c]=[M.idx[i],M.idx[i+1],M.idx[i+2]],ax=X(a),ay=Y(a),q=(X(b)-ax)*(Y(c)-ay)-(X(c)-ax)*(Y(b)-ay);if(abs(q)<.05)continue;const nx=(N9[a*3]+N9[b*3]+N9[c*3])/3,ny=(N9[a*3+1]+N9[b*3+1]+N9[c*3+1])/3,nz=(N9[a*3+2]+N9[b*3+2]+N9[c*3+2])/3;if(nz>.35)continue;F9.push([(P[a*3+2]+P[b*3+2]+P[c*3+2])/3,a,b,c,clamp(.50+.34*ny-.30*nz+.24*nx,.30,1.16)])}
  F9.sort((p,q)=>q[0]-p[0]);g.clearRect(0,0,W,H);g.lineJoin='round';for(const [,a,b,c,l] of F9){const v=k=>{const x=clamp((K[a*3+k]+K[b*3+k]+K[c*3+k])/3*l);return Math.round(255*clamp(x<=.0031308?x*12.92:1.055*x**(1/2.4)-.055))},q=`rgb(${v(0)},${v(1)},${v(2)})`;g.fillStyle=g.strokeStyle=q;g.lineWidth=.8*e;g.beginPath();g.moveTo(X(a),Y(a));g.lineTo(X(b),Y(b));g.lineTo(X(c),Y(c));g.closePath();g.fill();g.stroke()}
 }
 if(typeof panes==='object')F.fiche=(body,cta,j,{options=()=>[],bouton='Commencer',lance,essai})=>{
  const J=F.jeux[j],n=E.niv[j]||0,refaire=()=>{const h=body.scrollTop;renderSheet();body.scrollTop=h},rang=el9('div','niv12');body.classList.add('fiche12f')
  J.niveaux.forEach((q,i)=>{const m=F.meilleur(j,i),b=button('',()=>{E.niv[j]=i;F.garder();tone(440+i*110,660+i*110,.12,'triangle',.06);refaire()},'niveau12'+(i===n?' on':''));b.setAttribute('aria-pressed',String(i===n));b.append(el9('i','',...Array.from({length:i+1},()=>el9('u'))),el9('strong','',q.nom),el9('span','',q.dit),el9('small','',m===null?'Pas encore essayé':'Ton record : '+J.ecrit(m)));rang.append(b)})
  const L=F.tableau(j,n).slice(0,7),ol=el9('ol','rang12');L.forEach((q,i)=>ol.append(el9('li',(q.moi?'moi':'')+(i<3?' p'+(i+1):''),el9('i','',String(i+1)),el9('span','',q.nom),el9('b','',J.ecrit(q.score)))))
  const R=Object.entries(F.lots).filter(([,o])=>o.jeu===j),gains=el9('div','gains12');for(const [k,o] of R){const eu=E.lots.includes(k),c=document.createElement('canvas'),mis=o.ou&&E.porte[o.ou]===k,b=button('',()=>{if(!eu)return;if(o.ou){E.porte[o.ou]=mis?null:k;F.garder();F.habille?.();refaire()}},'gain12'+(eu?' eu':'')+(mis?' mis':''));b.disabled=!eu||!o.ou;b.append(c,el9('strong','',o.nom),el9('small','',eu?o.ou?mis?'Porté':'À toi':'À toi':o.comment));gains.append(b);if(o.forme)F.portrait(c,o.forme,{large:96,haut:96,...o.vue})}
  body.replaceChildren(rang,...options(refaire),el9('h3','','Les meilleurs de la ville'),ol,...(R.length?[el9('h3','','À gagner'),gains]:[]))
  $('#sheetNote').textContent=E.paye[j+n]===jour()?'La prime du jour est déjà gagnée. Le plaisir, lui, reste entier.':'Première place du jour : '+F.primes[n]+' pièces.'
  cta.hidden=false;cta.disabled=false;cta.textContent=bouton;cta.onclick=()=>{closeSheet();lance(n)}
  if(essai){const b=button('S\u2019entraîner',()=>{closeSheet();essai(n)},'essai12');rang.after(b)}
 }
}
//@@
