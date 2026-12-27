// Les Heaumes : 31 scripts du jeu réunis en un fichier, chacun après sa marque. depart.js les lance un par un, dans l’ordre.
//@@ gradins.js
'use strict'
const auxGradins={assis:false,place:'rang',pres:false,cap:0,site:0,renom:20,mise:null,film:null,tableau:null,sortie:0,parti:false,rasseoir:false}
{
 const G=auxGradins,P=presente,PAS=tribunes.pas,{rang,haut}=tribunes.outils,dom=typeof document.createElement==='function'&&!!document.body,etape=(a0,a1,x)=>ease((x-a0)/(a1-a0)),un=L=>L[Math.floor(Math.random()*L.length)]
 {const n=keep.get('renom',20);G.renom=Number.isFinite(+n)&&n!==null?clamp(Math.floor(+n),0,999):20}
 const PLACES={
  rang:{nom:'Premier rang',travee:26,rang:0,oeil:[0,1.06,-.06],f:42,bas:-.075,moi:false},
  coeur:{nom:'Parmi les tiens',travee:27,rang:0,oeil:[.74,2.95,3.3],f:41,bas:-.075,moi:true},
  galerie:{nom:'Tout en haut',travee:37,rang:4,oeil:[0,1.62,-.5],f:40,bas:.02,moi:false}}
 G.places=PLACES
 const titres9=[[180,'Oracle de Heaumebourg'],[100,'Voix des tribunes'],[60,'Œil exercé'],[30,'Fidèle des gradins'],[0,'Nouvelle tête']]
 G.titre=()=>titres9.find(q=>G.renom>=q[0])[1]
 const garder=()=>keep.set('renom',G.renom),signe9=n=>n>0?'+'+n:n<0?'−'+-n:'0'
 const peuple=()=>typeof cohue==='object'&&cohue.plans.length===40?cohue:null
 function fauteuil(k){
  const o=PLACES[k];if(o.pret&&(o.pret.vrai||!peuple()))return o.pret
  const h0=o.travee*PAS,haute=o.rang===4,R=haute?25.9:rang(o.rang)+.64,y=haute?5.3:haut(o.rang),C=peuple(),L=(C?C.plans[o.travee]:[]).map(j=>[j,C.gens[j]]).filter(([,g])=>g.metier!==11).map(([j,g])=>[j,g,angleDiff(atan2(g.x,g.z),h0)*R]),ici=L.filter(q=>q[1].rang===o.rang).sort((p,q)=>abs(p[2])-abs(q[2]));let x=0;const libres=[]
  if(ici.length&&!haute){const [j,,x0]=ici[0];libres.push(j);x=x0;const v=ici.slice(1).sort((p,q)=>abs(p[2]-x0)-abs(q[2]-x0))[0];if(v&&abs(v[2]-x0)<.95){libres.push(v[0]);x=(x0+v[2])/2}for(const q of ici)if(!libres.includes(q[0])&&abs(q[2]-x)<1.02)libres.push(q[0])}
  const oeil=x+o.oeil[0];for(const [j,g,X] of L)if(!libres.includes(j)){const r=hypot(g.x,g.z)-R,w=r/max(o.oeil[2],.01);if(o.moi&&hypot(X-oeil,r-o.oeil[2])<2.35||o.moi&&r>.3&&w<1&&abs(X-mix(x,oeil,w))<.56||abs(X-oeil)<(haute?1.15:.8)&&abs(r-o.oeil[2])<.75||!haute&&r>-.3&&r<o.oeil[2]&&abs(X-oeil)<.9&&(g.metier===4||g.metier===8||g.metier===9||['hennin','fou','capuche','bourrelet','paille'].includes(C.types[g.type].nom)))libres.push(j)}
  const h=h0+x/R;return o.pret={h,R,x:R*sin(h),z:R*cos(h),y,libres,vrai:!!C}
 }
 const vider=(s,oui)=>{const C=peuple(),q=C?.champs?.uGens.value;if(!q?.image)return;for(const j of s.libres)q.image.data[j*24+7]=oui?0:C.gens[j].taille;q.needsUpdate=true}
 const point=(s,[x,y,r])=>{const R=s.R+r,h=s.h+x/R;return [R*sin(h),s.y+(s.R>25?0:.35)+y,R*cos(h)]}
 let rambarde=null
 function monter(){
  if(rambarde||R.software||!layered)return;const s=fauteuil('rang'),M=new Mason(),g=grain,chene=0x7d5232,or=0xf0b445;G.rambarde=rambarde=group(land);rambarde.visible=false
  for(let i=-4;i<=4;i++)M.at(0,0,0,s.h+i*.0512,()=>{M.box(0,3.21,20.74,1.09,.1,.2,chene,g.bois);M.box(0,3.28,20.74,1.1,.05,.26,0x9c6b41,g.bois);M.box(-.53,2.86,20.74,.12,.7,.12,chene,g.bois);M.lathe(-.53,3.3,20.72,[[.03,0],[.034,.012],[.022,.02],[.036,.042],[.03,.066],[0,.076]],or,0,18)
   const n=4;for(let k=0;k<n;k++){const x0=-.545+1.09*k/n,x1=x0+1.09/n,c=(i+k)%2?0x2257ad:0xf3e4c4;for(const f of [1,-1]){const z=20.6-.012*f,q=[[x0,3.23,z],[x1,3.23,z],[x1,2.74,z-.02],[(x0+x1)/2,2.58,z-.03],[x0,2.74,z-.02]];M.sheet(f>0?q:q.reverse(),c,0,{single:true})}}M.box(0,3.23,20.6,1.1,.04,.05,or,0)})
  M.at(0,0,0,s.h,()=>{M.box(.05,3.28,20.97,1.7,.05,.36,0x9c6b41,g.bois);for(const f of [-.6,.7])M.box(f,3.18,20.95,.07,.18,.26,chene,g.bois)
   M.at(-.155,3.306,20.9,.5,()=>{M.lathe(0,0,0,[[.072,0],[.079,.012],[.07,.07],[.074,.15],[.079,.17],[.07,.17],[.066,.15]],0x8f5f38,g.bois,26);for(const q of [.03,.135])M.lathe(0,q,0,[[.0745,-.011],[.0815,0],[.0775,.011]],0xb98a3e,0,28);M.lathe(0,.158,0,[[.068,0],[0,.004]],0xf6e7c2,0,24);for(let k=0;k<9;k++){const h=k*2.4,R9=.012+.016*sqrt(k);M.ball(R9*sin(h)*1.25,.163+.012*(1-k/9),R9*cos(h)*1.25,.021,.016,.021,0xfff6e4,0,12)}M.strand([[.076,.14,0],[.122,.136,0],[.128,.07,0],[.077,.045,0]],[.011,.011,.011,.011],0x7a4d2c,0,9)},{s:.86})
   for(const [x,z,c,e] of [[.075,20.945,0xb3271f,.2],[.178,20.985,0xd9a83c,-.3]])M.at(x,3.306,z,0,()=>{M.lathe(0,0,0,[[.018,.007],[.036,.006],[.056,.022],[.068,.052],[.066,.08],[.05,.105],[.03,.116],[.012,.11],[0,.1]],c,0,30);M.strand([[0,.1,0],[.006,.13,.003],[.017,.147,.003]],[.005,.004,.005],0x5a3b22,0,7);M.sheet([[.008,.127,0],[.03,.15,.012],[.062,.152,.016],[.05,.134,.002]],0x5f8a34,0,{single:true})},{rz:e*.4,s:.72})
   M.at(.325,3.306,20.93,-.5,()=>{M.ball(0,.034,0,.092,.04,.056,0xc98a45,0,26);for(const q of [-.042,0,.042])M.ball(q,.066-.35*q*q/.042,0,.011,.009,.034,0xf0d49a,0,12,{ry:.5});M.ball(.118,.021,.038,.03,.022,.027,0xd59a55,0,14);M.ball(.104,.024,.04,.02,.018,.021,0xf6e6c0,0,12)})
   for(const [x,z] of [[-.02,20.86],[.012,20.878],[-.008,20.9]])M.at(x,3.306,z,x*40,()=>{M.ball(0,.0165,0,.0175,.0165,.0155,0xa06a3a,0,14);M.lathe(0,.0165,0,[[.0172,-.002],[.0184,0],[.0172,.002]],0x7c4c26,0,16,{})})})
  M.build(rambarde,{cast:false})
 }
 if(!R.software)coulisses.file.push(monter)
 const poser=k=>{
  const o=PLACES[k],s=fauteuil(k);if(G.siege)vider(G.siege,false);G.place=k;G.siege=s;vider(s,true)
  Object.assign(a,{x:s.x,z:s.z,h:s.h,floor:s.y,k:'',u:0,v:0,armed:false,siege:1,prevX:s.x,prevZ:s.z,fallV:0});for(const l of a.legs){l.px=null;l.swing=null}a.root.position.set(a.x,a.floor,a.z);a.root.rotation.y=a.h;a.cape.reset?.();here=toTown(a.x,a.z);G.vue=null;G.cap=G.site=0;G.repos=0
  const q=pals.get(a);if(q){const p=point(s,o.rang===4?[1.1,0,-.7]:[k==='coeur'?-.8:-1.02,-.35,k==='coeur'?-.35:-.5]);q.x=p[0];q.z=p[2];q.y=p[1];q.h=s.h;q.g.position.set(...p);q.g.rotation.set(0,q.h,0)}
 }
 G.asseoir=(k=G.place,net)=>{
  if(!PLACES[k])k='rang';if(G.assis){if(k!==G.place){poser(k);foley(700,300,.3,.12);ecran9()}return}
  if(G.attend)return;const go=()=>{
   G.attend=false;if(!roam.active)roam.enter();G.heure??=mood;if(!gala.theme.mood)mood='jour';{const [k,n]=moodGoal();lens.dusk=k;lens.night=n}closeSheet();hush();if(roomNow)leaveRoom(true);pastime?.end?.();if(a.ride)dismount(a,true);goal=null;setOutside(false);gate=0;swingGate()
   G.assis=true;G.parti=G.rasseoir=false;tribunes.vue.fill(1);say('',0);G.sortie=0;G.pres=false;G.k=0;monter();poser(k);clearInput();document.body?.classList.add('gradin');if(gala.phase==='lice'&&!gala.show)gala.wait=min(gala.wait,7);dresser();signal('gradins',{assis:true});if(gala.phase==='lice'&&Math.random()<.8)dire('debut')}
  if(!net&&typeof veil==='function'){G.attend=true;veil(go)}else go()
 }
 G.quitter=reste=>{
  if(!G.assis)return;el('#galaBanner',o=>{o.hidden=true;o.classList?.remove('on')});if(G.siege)vider(G.siege,false);G.assis=false;G.siege=null;G.sortie=0;if(G.heure){if(mood==='jour')mood=G.heure;G.heure=null}fermer();a.siege=0;a.root.visible=true;if(rambarde)rambarde.visible=false;document.body?.classList.remove('gradin');if(cohue.deuil)cohue.deuil[0]=cohue.deuil[1]=cohue.peine[0]=cohue.peine[1]=0;tribunes.chut=0
  for(const l of a.legs){l.px=null;l.swing=null}if(!reste){const w=toWorld(1.2,9.4);Object.assign(a,{x:w.x,z:w.z,h:gateAngle});a.floor=level(a.x,a.z);a.root.position.set(a.x,a.floor,a.z);a.cape.reset?.();here=toTown(a.x,a.z);yaw=a.h;zoom=reach=7.06;pitch=.16;G.parti=true;G.avant=here;const q=pals.get(a);if(q){q.x=a.x+1.2;q.z=a.z;q.y=level(q.x,q.z)}}signal('gradins',{assis:false})
 }
 G.prochain=()=>gala.show?.bout||(gala.phase==='lice'&&gala.watched<1?gala.bouts.find(b=>!b.won&&b!==galaMine()):null)||null
 G.favori=b=>abs(b.p.skill-b.q.skill)<.02?-1:b.p.skill>b.q.skill?0:1
 G.ouvert=()=>{const b=G.prochain();return !!b&&!(gala.show&&(gala.show.touche||gala.show.end))}
 const mises=[5,10,20]
 G.miser=i=>{
  const b=G.prochain();if(!b||!G.ouvert())return null;const m=G.mise?.bout===b?G.mise:null,L=mises.filter(n=>n<=max(5,G.renom));if(m&&m.sur===i){const n=L[L.indexOf(m.n)+1];if(n)m.n=n;else G.mise=null}else G.mise={bout:b,sur:i,n:L[0]}
  tone(G.mise?660:440,G.mise?880:330,.12,'triangle',.07);ecran9();return G.mise
 }
 listeners.push((name,e)=>{
  if(name==='gala'&&e.phase==='resultat'&&G.mise?.bout===e.bout){
   const m=G.mise,b=e.bout,juste=b.won===(m.sur?b.q:b.p),f=G.favori(b),avant=G.renom;G.mise=null;G.renom=clamp(G.renom+(juste?m.n*(f>=0&&f!==m.sur?2:1):-m.n),0,999);garder();G.dernier={bout:b,juste,ecart:G.renom-avant};if(G.assis&&!G.muet){say((juste?'Bien vu !  ':'Raté.  ')+signe9(G.dernier.ecart)+' de renom',2.6);tone(juste?523:300,juste?1046:210,.3,'triangle',.09);dire(juste?'gagne':'perdu')}}
  if(name==='town'&&!e.open||name==='round'){G.quitter(true);if(G.fete)degriser()}
  if(name==='gala'&&e.phase==='sacre')ecran9()
 })
 G.acclamer=()=>{
  if(!G.assis)return;const h=G.siege.h;G.cris=(G.cris||0)+1;tribunes.joie[0]=max(tribunes.joie[0],1.3);tribunes.joie[1]=max(tribunes.joie[1],.7);roar.from=h;roar.at=t;roar.value=max(roar.value,1.1);if(cohue.saut)Object.assign(cohue.saut,{t,f:.8,h,k:0});cheer(1);a.cheerful=1.4;if(G.cris%3===0){tribunes.ola.prete=0;tribunes.lancerOla?.()}
  const s=gala.show,i=G.mise?.sur??0,p=galaPair[i];if(s&&!s.end&&p&&!p.k&&!(p.merci>t)){p.salute=1.1;p.merci=t+7}dire('acclame')}
 G.siffler=()=>{if(!G.assis)return;tone(1500,2500,.16,'sine',.09);later(()=>tone(2400,1500,.34,'sine',.09),170);rumeur?.jouer?.('oh',{gain:.5});G.hou=t+1.5;for(const k of [0,1])tribunes.joie[k]*=.3;dire('siffle')}
 const mots={debut:['Installe-toi, ça commence !','Tiens, je t’avais gardé la place.','Prends une pomme, elles sont du verger.'],touche:['Oh ! Celle-là, on l’a sentie d’ici.','En plein dedans !','Ça fait mal rien qu’à regarder.','Bien frappé !'],garde:['Quel écu !','Ça tient, ça tient…','On a entendu le bois craquer.'],esquive:['Raté ! Tu as vu ces jambes ?','Envolé !','Il s’en est fallu d’un cheveu.'],chute:['C’est fini !','Quelle chute !','On n’avait pas vu ça depuis l’an dernier.'],acclame:['Plus fort !','On nous entend jusqu’au port !','Allez, tous ensemble !'],siffle:['Doucement, c’est la famille !','Hou ! Hou !','Tu es sévère.'],gagne:['Tu avais vu juste.','Dis-moi sur qui tu mises, la prochaine fois.','Bon œil !'],perdu:['Tout le monde s’y est trompé.','Ce sera pour la prochaine.','Le sable décide, pas nous.']}
 const dire=k=>{if(!dom||typeof setTimeout!=='function'||!G.assis||G.muet||t<(G.parle||0)&&!['gagne','perdu'].includes(k))return;G.parle=t+(k==='acclame'||k==='siffle'?4:5.5);const o=voix;if(!o)return;o.textContent='« '+un(mots[k])+' »';o.className='voisin9 '+(Math.random()<.5?'g':'d');void o.offsetWidth;o.classList.add('on');clearTimeout(G.tait);G.tait=setTimeout(()=>o.classList.remove('on'),2600)}
 const traits=['x','z','h','k','u','d','dir','force','spin','dodgeSide','second','act','block','recoil','flash','plan','down','hp','guardFor','done','walk']
 const pose9=()=>galaPair.map(p=>Object.fromEntries(traits.map(k=>[k,p[k]])))
 {const g0=galaTouch;galaTouch=(p,q,plan,ear)=>{const s=gala.show,av=q.hp;g0(p,q,plan,ear);if(!s||!G.film||G.film.s!==s)return;const perte=av-q.hp;if(perte>0)s.touche=true;G.film.L.push({t:s.time,k:q.down?'fin':plan,p:P2(p),q:P2(q),perte,etats:null})
  if(G.assis&&!G.muet){const f=q.down?1:plan==='touche'?.35+.035*perte:.5;if(cohue.saut)Object.assign(cohue.saut,{t,f:clamp(f),h:G.siege.h,k:P2(p)});tribunes.beau?.(P2(p)?b:a,plan==='touche'?.5+.03*perte:.35);if(q.down){tribunes.ola.prete=0;tribunes.lancerOla?.()}if(q.down||Math.random()<.42)dire(q.down?'chute':plan)}}}
 {const g0=galaSpar;galaSpar=d=>{const s=gala.show;if(s&&G.film?.s!==s)G.film={s,L:[]};g0(d);if(!G.film||G.film.s!==s)return
  for(const m of G.film.L)if(!m.etats){const q=galaPair[m.q],n=s.time-m.t;if(m.k==='fin'?q.u>.3||n>.6:m.k==='touche'?n>.06:m.k==='garde'?n>.03:q.k==='evade'&&q.u>.34||n>.3)m.etats=pose9()}}}
 G.moments=F=>{
  const L=(F?.L||[]).filter(m=>m.etats),fin=L.find(m=>m.k==='fin'),un9=L.find(m=>m.k==='touche'),note=m=>(m.k==='esquive'?3:m.k==='garde'?2.4:m.perte/7)+(m.t/90),deux=L.filter(m=>m!==un9&&m!==fin&&(!un9||m.t>un9.t+.8)).sort((p,q)=>note(q)-note(p))[0],b=F?.s.bout,nom=i=>i?b.q.name:b.p.name
  return [un9,deux,fin].filter(Boolean).map(m=>({...m,mot:m===un9?nom(m.p)+' touche en premier':m.k==='fin'?nom(m.q)+' au tapis':m.k==='esquive'?nom(m.q)+' se dérobe':m.k==='garde'?nom(m.q)+' tient bon derrière son écu':nom(m.p)+' frappe fort'}))
 }
 G.passer=()=>{
  if(gala.phase!=='lice'||G.tableau||gala.playing)return false;const ici=here,c0=cheer,b0=burst,s0=say;G.muet=true;let s
  try{here={x:0,z:99};cheer=()=>{};burst=()=>{};say=()=>{};if(!gala.show){gala.wait=0;galaNext()}s=gala.show;for(let n=0;s&&gala.show===s&&n<14000;n++)galaSpar(1/30)}finally{here=ici;cheer=c0;burst=b0;say=s0;G.muet=false}
  if(!s){ecran9();return gala.phase}
  const v=s.win?s.bout.q:s.bout.p,d=G.dernier?.bout===s.bout?G.dernier:null;G.tableau={bout:s.bout,v,moments:G.moments(G.film),mise:d,pret:0};gala.wait=max(gala.wait,1.2);if(G.assis){cheer(1.2);for(const k of [0,1])tribunes.joie[k]=1.3}exposer();return true
 }
 G.suite=()=>{if(!G.tableau)return;G.tableau=null;gala.wait=min(gala.wait,1.4);panneau&&(panneau.hidden=true);ecran9()}
 G.descendre=()=>{if(!G.assis||gala.phase!=='appel'||G.sortie)return;G.sortie=.001;G.depart=G.vue&&{p:[...G.vue.p],c:[...G.vue.c],f:G.vue.f};cheer(1.4);foley(300,120,.3,.3);const S=()=>{if(!G.assis)return;G.quitter(true);galaEnter()};typeof veil==='function'&&dom?later(()=>veil(S),820):S();ecran9()}
 {const g0=galaEnter;galaEnter=()=>{G.quitter(true);el('#galaBanner',o=>{o.hidden=true;o.classList?.remove('on')});g0()}}
 {const r0=reset;reset=(...x)=>{const m=gala.mine,foe=m&&(m.p.me?m.q:m.p);if(gala.playing&&!(foe&&bot&&!wire&&foeLook?.name===foe.name&&foeLook.champion===champions[foe.k])){gala.playing=false;if(foeLook?.champion&&!tour)foeLook=null}r0(...x)}}
 {const g0=galaBack;galaBack=()=>{G.triomphe=gala.bouts.length===1&&!!gala.bouts[0].won?.me;G.rasseoir=!G.triomphe&&(gala.phase==='lice'&&gala.bouts.some(b=>!b.won)||gala.bouts.length>1);g0()}}
 const triomphe=()=>{const w=toWorld(0,0);G.triomphe=false;G.parti=true;yaw=-.96;say('',0);
  Object.assign(a,{x:w.x,z:w.z});a.floor=level(a.x,a.z);a.h=yaw+PI;a.root.position.set(a.x,a.floor,a.z);a.root.rotation.y=a.h;for(const l of a.legs){l.px=null;l.swing=null}a.cape.reset?.();here=G.avant=toTown(a.x,a.z);zoom=reach=5.4;pitch=.1;const q=pals.get(a);if(q){q.x=a.x+1.1*cos(yaw);q.z=a.z-1.1*sin(yaw);q.y=level(q.x,q.z);q.h=a.h}gala.wait=min(gala.wait,.4);fumees.fleurs?.(a.x,a.z,{n:90,duree:4,rayon:3});tribunes.ola.prete=0;tribunes.lancerOla?.();for(const k of [0,1])tribunes.joie[k]=1.4;G.fete=t+6.6;G.salut=t+.3;document.body?.classList.add('fete9')}
 const degriser=()=>{G.fete=0;document.body?.classList.remove('fete9')}
 {const g0=galaDraw;galaDraw=d=>{
  const w=gala.champion;if(!G.assis||gala.phase!=='sacre'||!w||w.me){G.gloire=null;g0(d);return}
  const p=galaKnight(0);galaKnight(1).root.visible=galaKnight(1).shadow.visible=false;if(G.gloire!==w){G.gloire=w;dress(p,{...w.look});equip(p,gala.theme.weapon||champions[w.k]?.weapon||'sword');p.root.traverse(m=>{m.castShadow=false});Object.assign(p,{x:0,z:0,h:G.siege.h+PI,k:'',u:0,hp:100,armed:true,floor:0,down:false,salute:1.1,cheerful:9,block:0,recoil:0,flash:0});p.root.position.set(0,0,0);for(const l of p.legs){l.px=null;l.swing=null}p.cape.reset?.();if(p.tag)p.tag.style.display='none';fumees.fleurs?.(0,0,{n:90,duree:4,rayon:3})}
  if((p.salute=max(0,p.salute-d))<=0&&t%4<.05)p.salute=1.1;p.root.visible=p.shadow.visible=true;animate(p,d);p.cape.flush();p.accents.lamp.visible=false}}
 const guetter=()=>{
  const X=G.avant||here;if(here.z>24||hypot(here.x-X.x,here.z-X.z)>3)G.parti=false;G.avant=here;if(G.attend||roomNow||sheet||pastime||speech||gala.playing)return
  if(G.triomphe){if(gala.phase==='lice')triomphe();else G.triomphe=false;return}
  if(gala.phase!=='lice'&&gala.phase!=='appel'){G.rasseoir=false;return}if(G.rasseoir||here.z<18.2&&gala.phase==='lice'&&!G.parti)G.asseoir(G.place,veiled)}
 const pas=roam.step,image=roam.draw
 roam.step=d=>{
  if(G.assis&&(roomNow||hypot(a.x-G.siege.x,a.z-G.siege.z)>.5))G.quitter(true)
  if(!G.assis){pas.call(roam,d);guetter();if(G.fete){if(t>G.fete||roomNow||sheet)degriser();else if(t>G.salut){G.salut=t+1.8;a.salute=1.1;greeted=t}}return}
  if(gala.phase==='repos'||gala.phase==='annonce'){if(!G.attend){const f=()=>{G.attend=false;if(gala.phase==='repos'||gala.phase==='annonce')G.quitter()};if(dom&&typeof veil==='function'){G.attend=true;veil(f)}else f()}return}
  here=toTown(a.x,a.z);Object.assign(a,{prevX:a.x,prevZ:a.z,v:0,calm:mix(a.calm,1,min(1,d*6)),salute:max(0,a.salute-d),siege:G.sortie?max(0,a.siege-d*2.4):1});if(G.sortie)G.sortie+=d
  const S=tribunes,o=S.ola,C=cohue;if(o.reste>0){o.reste-=d;o.angle+=o.sens*d*3.5;o.force=clamp(o.reste*1.4)}else o.force=0;for(const k of [0,1])S.joie[k]=max(0,S.joie[k]-d*.5);roar.value=max(0,roar.value-d*.5);if(C.peine)for(const k of [0,1])C.peine[k]=mix(C.peine[k],t<(G.hou||0)?1:0,min(1,d*6))
  const s=gala.show,charge=s&&!s.end&&galaPair.some(p=>p.k==='rush'&&p.u<rushStart);S.chut=mix(S.chut,charge?1:0,min(1,d*6));if(s&&!s.end&&s.time>1){S.joie[0]=max(S.joie[0],.26);S.joie[1]=max(S.joie[1],.26)}
  if(G.tableau)gala.wait=max(gala.wait,1.2);const q=pals.get(a);if(q){q.joy=max(0,(q.joy||0)-d);if(q.bete)Object.assign(q.bete.veut,{assis:1,vol:0,couche:0,dodo:0,joie:q.joy>.2?1:0});q.g.visible=true}
  G.repos+=d;if(G.repos>4.5){G.cap=mix(G.cap,0,min(1,d*1.1));G.site=mix(G.site,0,min(1,d*1.1))}G.k=clamp((G.k||0)+(G.pres?d:-d)/.75)
  fx(d);animate(a,d);if((G.pouls=(G.pouls||0)-d)<0){G.pouls=.2;ecran9()}jauges()
 }
 const but={x:0,y:1.1,z:0,neuf:true},proche={p:null,c:null}
 G.regarder=d=>{
  const s=G.siege,o=PLACES[G.place],L=galaPair.filter(p=>p.root.visible),haut9=clamp((1.2-camera.aspect)/.75),m=gala.show&&L.length===2?[(L[0].x+L[1].x)/2,.95,(L[0].z+L[1].z)/2]:[0,1,0],e=point(s,o.oeil),v=min(1,d*2.6);but.x=mix(but.x,m[0],v);but.y=mix(but.y,m[1],v);but.z=mix(but.z,m[2],v)
  const cap=atan2(but.x-e[0],but.z-e[2])+G.cap,site=atan2(but.y-e[1],hypot(but.x-e[0],but.z-e[2]))+G.site+o.bas+.004*sin(t*.9),D=9;e[1]+=.012*sin(t*1.3)+.05*tribunes.joie[0]*abs(sin(t*6.3))*(cohue.saut&&t-cohue.saut.t<1.1?1:.12)
  const r={p:e,c:[e[0]+sin(cap)*cos(site)*D,e[1]+sin(site)*D,e[2]+cos(cap)*cos(site)*D],f:o.f+17*haut9}
  if(G.k>0){let n=[1,0];if(L.length===2){const dx=L[1].x-L[0].x,dz=L[1].z-L[0].z,l=hypot(dx,dz)||1;n=[dz/l,-dx/l]}const c=[sin(G.cote??=-.96),cos(G.cote)];if(n[0]*c[0]+n[1]*c[1]<0)n=[-n[0],-n[1]];const k=(L.length===2?dist(L[0],L[1])*.55:1)+4.1+3.6*haut9,w=min(1,d*2),P9=[m[0]+n[0]*k,1.5,m[2]+n[1]*k];proche.p??=P9;proche.c??=[m[0],1.12,m[2]];for(let i=0;i<3;i++){proche.p[i]=mix(proche.p[i],P9[i],w);proche.c[i]=mix(proche.c[i],[m[0],1.12,m[2]][i],min(1,d*5))}
   const u=ease(G.k);for(let i=0;i<3;i++){r.p[i]=mix(r.p[i],proche.p[i],u)+(i===1?1.6*sin(PI*u):0);r.c[i]=mix(r.c[i],proche.c[i],u)}r.f=mix(r.f,38+8*haut9,u);const g=level(r.p[0],r.p[2]);r.p[1]=max(r.p[1],g+.5)}else proche.p=proche.c=null
  if(G.sortie){const u=etape(0,1.15,G.sortie),s0=G.depart||r,h=s.h,A=[18.6*sin(h),4.6,18.6*cos(h)],B=[14.6*sin(h),1.5,14.6*cos(h)],q=s0.p.map((x,i)=>mix(mix(x,A[i],u),mix(A[i],B[i],u),u));r.p=q;r.c=[mix(s0.c[0],0,u),mix(s0.c[1],1.3,u),mix(s0.c[2],0,u)];r.f=mix(s0.f,54,u)}
  return G.vue=r
 }
 G.dansLArene=f=>{const L=town.children.filter(q=>{const k=q.userData.part||q.userData.q;return q.visible&&k&&k!=='arene'});for(const q of L)q.visible=false;try{f()}finally{for(const q of L)q.visible=true}}
 let avant9=0
 roam.draw=()=>{
  if(!G.assis)return image.call(roam);const d=clamp(t-avant9,0,.1);avant9=t
  const rend=R.render,foule0=animateCrowd;R.render=(w,c)=>{if(c!==camera)rend.call(R,w,c)};animateCrowd=()=>{};image.call(roam);R.render=rend;animateCrowd=foule0;sunAt?.()
  if(G.tableau&&G.tableau.pret<G.tableau.moments.length)G.dansLArene(()=>photographier(G.tableau.moments[G.tableau.pret],toiles[G.tableau.pret++]))
  const o=G.regarder(d),moi=a.root.visible;camera.position.set(...o.p);camera.lookAt(...o.c);if(abs(camera.fov-o.f)>.01){camera.fov=o.f;camera.updateProjectionMatrix()}a.root.visible=PLACES[G.place].moi||G.k>.45;a.shadow.visible=false;if(rambarde)rambarde.visible=G.place==='rang'
  for(const w of walls)w.visible=true;if(cohue.champs&&gala.show){const [p,q]=galaPair;cohue.champs.uBleu.value.set(p.x,1.2,p.z);cohue.champs.uRouge.value.set(q.x,1.2,q.z)}else if(cohue.champs){cohue.champs.uBleu.value.set(0,1.2,0);cohue.champs.uRouge.value.set(0,1.2,0)}
  G.dansLArene(()=>{animateCrowd();R.render(world,camera)});a.root.visible=moi;a.shadow.visible=true;return true
 }
 const toiles=[],prise=new T.PerspectiveCamera(36,1.6,.1,90)
 function photographier(m,c){
  if(R.software||!c?.getContext||typeof HTMLCanvasElement!=='function')return;const W=min(560,innerWidth),H=min(Math.round(W/1.6),innerHeight),pr=R.getPixelRatio(),p9=galaPair,garde=pose9(),vis=p9.map(p=>p.root.visible)
  p9.forEach((p,i)=>{for(const l of p.legs){l.px=null;l.swing=null}Object.assign(p,m.etats[i]);p.cape.reset?.();for(let n=0;n<18;n++){Object.assign(p,m.etats[i],{salute:0,cheerful:0});p.floor=level(p.x,p.z);animate(p,1/60)}p.root.visible=p.shadow.visible=true;p.cape.flush();p.accents.stars.visible=false})
  const [p,q]=p9,mx=(p.x+q.x)/2,mz=(p.z+q.z)/2,l=dist(p,q)||1;let n=[(q.z-p.z)/l,-(q.x-p.x)/l];if(n[0]*sin(-.96)+n[1]*cos(-.96)<0)n=[-n[0],-n[1]];
  let k=3.7+.42*l,pire=99;const gene=(n9,k9)=>{let e=0;const o=[mx+n9[0]*k9,mz+n9[1]*k9];for(const b9 of barrels)if(b9.state==='ground'){const x=b9.x-mx,z=b9.z-mz,u=x*n9[0]+z*n9[1];if(u>.6&&u<k9+.4&&abs(x*n9[1]-z*n9[0])<1.1)e+=2}for(const c9 of [p,q,{x:mx,z:mz}])for(let w=0;w<1;w+=.1)if(level(mix(o[0],c9.x,w),mix(o[1],c9.z,w))>mix(1.25,.5,w)){e+=3;break}if(level(o[0],o[1])>.6)e+=6;return e},cote9=n;for(const f of [1,-1])for(const k9 of [3.7+.42*l,3.1+.42*l,2.7+.4*l]){const e=gene([cote9[0]*f,cote9[1]*f],k9)+(f<0?.6:0)+(3.7+.42*l-k9)*.5;if(e<pire){pire=e;k=k9;n=[cote9[0]*f,cote9[1]*f]}}const biais=.5*(m.p?1:-1);prise.aspect=W/H;prise.updateProjectionMatrix();prise.position.set(mx+n[0]*k+(q.x-p.x)/l*biais,m.k==='fin'?1.15:1.35,mz+n[1]*k+(q.z-p.z)/l*biais);prise.lookAt(mx,m.k==='fin'?.92:1.12,mz)
  for(const w of walls)w.visible=true;const h=R.domElement.height;R.setViewport(0,0,W,H);R.setScissor(0,0,W,H);R.setScissorTest(true);R.render(world,prise);{const l9=Math.round(W*pr),h9=Math.round(H*pr),[p8,x8,y8]=nettete.tirage(l9,h9);c.getContext('2d').drawImage(p8,x8,y8,l9,h9,0,0,c.width,c.height)};R.setScissorTest(false);R.setViewport(0,0,innerWidth,innerHeight);R.setScissor(0,0,innerWidth,innerHeight)
  p9.forEach((p,i)=>{Object.assign(p,garde[i]);p.root.visible=p.shadow.visible=vis[i]});c.parentNode?.classList?.add('pret')
 }
 const svg={acclamer:'<path d="M7 21c-3-3-4-6-3-8l3 2V6a1.600 1.600 0 013.200 0v5-7a1.600 1.600 0 013.200 0v7-6a1.600 1.600 0 013.200 0v7-4a1.600 1.600 0 013.200 0v7c0 4-2 6.500-5 6.500zM3 4L1.500 2.500M12 1.500V0M21 4l1.500-1.500"/>',siffler:'<path d="M2 11h11a5.500 5.500 0 11-5.500 5.500V14H2zM13 16.500h.1M17 8l1.500-3M20.500 10l3-1.500M13 7V4"/>',pres:'<circle cx="10" cy="10" r="7"/><path d="M15.500 15.500L22 22M10 7v6M7 10h6"/>',passer:'<path class="p" d="M3 4l9 8-9 8zM12 4l9 8-9 8z"/>',sortir:'<path d="M14 3h6v18h-6M10 7l-5 5 5 5M5 12h11"/>',rang:'<path d="M2 17h20M4 17v4M20 17v4M12 6.500a2.500 2.500 0 100 .1M7.500 17c0-4 2-6 4.500-6s4.500 2 4.500 6"/>',coeur:'<path d="M6 9.500a2.200 2.200 0 100 .1M18 9.500a2.200 2.200 0 100 .1M12 6.500a2.500 2.500 0 100 .1M2 20c0-5 1.500-7 4-7M22 20c0-5-1.500-7-4-7M7.500 20c0-6 2-9 4.500-9s4.500 3 4.500 9"/>',galerie:'<path d="M3 21V9a4.500 4.500 0 019 0v12M12 21V9a4.500 4.500 0 019 0v12M1.500 21h21M1.500 3h21"/>',laurier:'<path d="M12 21.500C5.500 19 3.500 12 5.500 5M12 21.500C18.500 19 20.500 12 18.500 5"/><path class="p" d="M5.300 8.200Q2 7 2.300 3.600q3.300 1 3 4.600zM4.700 12.600Q1.200 12.200.7 8.900q3.600.2 4 3.700zM18.700 8.200Q22 7 21.700 3.600q-3.300 1-3 4.600zM19.300 12.600q3.500-.4 4-3.700-3.600.2-4 3.700z"/>'}
 const dessin=k=>{const i=make('i','ico10');i.innerHTML='<svg viewBox="0 0 24 24">'+svg[k]+'</svg>';return i},bouton=(cls,mot,k,fn,aria)=>{const e=make('button',cls);e.type='button';e.append(dessin(k),make('span','',mot));if(aria)e.setAttribute('aria-label',aria);e.onclick=ev=>{ev.stopPropagation();fn()};return e}
 let ecran=null,panneau=null,voix=null,cartes=[],jauge=[],nomme={},cle9=''
 function dresser(){
  if(!dom)return;if(!ecran){
   ecran=make('section');ecran.id='gradins';ecran.setAttribute('aria-label','Dans les gradins')
   const haut9=make('div','affiche9');for(const i of [0,1]){const c=make('button','carte9 '+(i?'gueules':'azur'));c.type='button';c.onclick=ev=>{ev.stopPropagation();G.miser(i)};cartes.push(c);haut9.append(c);if(!i){nomme.mid=make('div','mid9');haut9.append(nomme.mid)}}
   const places=make('div','places9');for(const k in PLACES)places.append(nomme[k]=bouton('rond9',PLACES[k].nom,k,()=>G.asseoir(k)));places.append(nomme.pres=bouton('rond9','De près','pres',()=>{G.pres=!G.pres;foley(1400,800,.12,.1);ecran9()}))
   const gestes=make('div','gestes9');gestes.append(nomme.siffler=bouton('rond9','Siffler','siffler',G.siffler),nomme.acclamer=bouton('rond9 fort','Acclamer','acclamer',G.acclamer),nomme.passer=bouton('ruban9','Passer','passer',()=>G.passer()),nomme.descendre=bouton('ruban9 or','Descendre dans la lice','passer',G.descendre))
   voix=make('p','voisin9');voix.setAttribute('role','status');panneau=make('div','tableau9');panneau.hidden=true;nomme.renom=make('div','renom9');ecran.append(haut9,nomme.renom,bouton('sortie9','Quitter','sortir',()=>{const f=()=>G.quitter();typeof veil==='function'?veil(f):f()},'Quitter les gradins'),places,gestes,voix,panneau);{const h=$('header');h?.parentNode?.insertBefore?h.parentNode.insertBefore(ecran,h):document.body.append(ecran)}
   let id=null,x0=0,y0=0;ecran.addEventListener('pointerdown',e=>{if(e.target.closest?.('button,.tableau9'))return;id=e.pointerId;x0=e.clientX;y0=e.clientY;try{ecran.setPointerCapture(id)}catch{}});ecran.addEventListener('pointermove',e=>{if(e.pointerId!==id)return;const k=1.5/min(innerWidth,900)*(PLACES[G.place].f/40);G.cap=clamp(G.cap+(e.clientX-x0)*k*1.5,-1.5,1.5);G.site=clamp(G.site+(e.clientY-y0)*k,-.62,.5);x0=e.clientX;y0=e.clientY;G.repos=0});for(const n of ['pointerup','pointercancel'])ecran.addEventListener(n,()=>{id=null})
  }
  ecran.hidden=false;cle9='';ecran9()
 }
 const fermer=()=>{G.tableau=null;if(ecran)ecran.hidden=true;if(panneau)panneau.hidden=true}
 const ecrire=(c,k,i,b)=>{
  const L=k.look||{},e=k.me?{titre:P.monTitre(),v:purse.wins,s:palmares.serie}:P.palme(k.name),toile=make('canvas');toile.width=132;toile.height=156;P.ecu(toile.getContext('2d'),wares.cape.items[L.cape],blasons[L.blason]||blasons.croix,i?red:blue);const m=G.mise?.bout===b&&G.mise.sur===i?G.mise.n:0,f=G.favori(b),vie=make('i','vie9');jauge[i]=make('b');vie.append(jauge[i])
  const t9=make('div','');t9.append(make('strong','',k.name),make('em','',e.titre+' · '+e.v+(e.v>1?' victoires':' victoire')),vie);c.replaceChildren(toile,t9,make('u',m?'pose':'',m?'Mise '+m+(f>=0&&f!==i?' · double':''):G.ouvert()?f===i?'La foule y croit · miser':f<0?'Miser':'Peu y croient · rapporte double':f===i?'La foule y croit':''));c.disabled=!G.ouvert();c.classList.toggle('mise',!!m);c.classList.toggle('long9',k.name.length>17);c.setAttribute('aria-label','Miser sur '+k.name)
 }
 const jauges=()=>{if(!ecran||!gala.show)return;for(const i of [0,1])if(jauge[i]){const w=(galaPair[i]?.hp??100).toFixed(0)+'%';if(jauge[i].style.width!==w)jauge[i].style.width=w}}
 function ecran9(){
  if(!ecran||!G.assis)return;const b=G.prochain(),m=galaMine?.(),appel=gala.phase==='appel',s=gala.show,attente=!s&&b&&gala.phase==='lice'?Math.ceil(gala.wait):0,cle=[b?.p.name,b?.q.name,!!s,G.ouvert(),G.mise?.sur,G.mise?.n,G.renom,G.place,G.pres,appel,attente,gala.phase,!!G.tableau,G.sortie>0].join('|');if(cle===cle9)return;cle9=cle
  ecran.classList.toggle('appel',appel);ecran.classList.toggle('sacre',gala.phase==='sacre');ecran.classList.toggle('vide',!b);if(b)[b.p,b.q].forEach((k,i)=>ecrire(cartes[i],k,i,b))
  const foe=appel&&gala.mine?(gala.mine.p.me?gala.mine.q:gala.mine.p):null;nomme.mid.replaceChildren(...(appel?[make('strong','','À toi !'),make('span','',galaRounds[gala.round]+' · contre '+foe.name)]:gala.phase==='sacre'?[make('strong','',gala.champion.me?'Victoire !':gala.champion.name),make('span','',(gala.champion.me?'Tu remportes':'remporte')+' le Grand Tournoi')]:b?[make('small','',galaRounds[gala.round]),make('strong','',s?'contre':'Dans '+attente+' s')]:[make('small','',galaRounds[gala.round]),make('span','','Les autres duels se terminent')]))
  nomme.renom.replaceChildren(dessin('laurier'),make('b','',String(G.renom)),make('span','','de renom'),make('em','',G.titre()));for(const k in PLACES){nomme[k].classList.toggle('on',G.place===k);nomme[k].setAttribute('aria-pressed',String(G.place===k))}nomme.pres.classList.toggle('on',G.pres);nomme.pres.setAttribute('aria-pressed',String(G.pres));nomme.passer.hidden=gala.phase!=='lice'||!!G.tableau;nomme.descendre.hidden=!appel
 }
 function exposer(){
  if(!panneau||!G.assis)return;const T9=G.tableau;toiles.length=0;const L=T9.moments.map(m=>{const f=make('figure'),c=make('canvas');c.width=512;c.height=320;toiles.push(c);if(!R.software)f.append(c);f.append(make('figcaption','',m.mot));return f}),rangee=make('div','images9');rangee.append(...L)
  const go=make('button','gold','Continuer');go.type='button';go.onclick=ev=>{ev.stopPropagation();G.suite()};panneau.replaceChildren(make('small','',galaRounds[gala.round]),make('strong','',T9.v.name+(gala.round===2?' remporte la finale':' passe au tour suivant')),rangee,...(T9.mise?[make('p',T9.mise.juste?'juste':'faux',(T9.mise.juste?'Bien vu : ':'Mise perdue : ')+signe9(T9.mise.ecart)+' de renom')]:[]),go);panneau.hidden=false;cle9='';ecran9();go.focus?.({preventScroll:true})
 }
 document.addEventListener('keydown',e=>{if(!G.assis||paused||$('#menu')?.open)return;if(e.code==='Escape'){e.stopImmediatePropagation();G.tableau?G.suite():G.quitter()}else if(['Space','Enter'].includes(e.code)&&!e.target?.closest?.('button')){e.preventDefault?.();e.stopImmediatePropagation();G.tableau?G.suite():gala.phase==='appel'?G.descendre():G.acclamer()}else if(e.code==='ArrowLeft'||e.code==='ArrowRight'){G.cap=clamp(G.cap+(e.code==='ArrowLeft'?.16:-.16),-1.5,1.5);G.repos=0}},true)
}
//@@ herault.js
'use strict'
const essayage={actif:null}
{
 const E=essayage,P=presente,dom=typeof document.createElement==='function'&&!!document.body,cles=Object.keys(entrees9)
 const ranger=()=>{purse.entrees=[...new Set(['base',...(Array.isArray(purse.entrees)?purse.entrees:[])])].filter(k=>entrees9[k]);if(!purse.entrees.includes(purse.entree))purse.entree='base'};suitesBourse.push(ranger);ranger()
 wares.entree={label:'Entrées',items:entrees9};wares.registre??={label:'Registre',items:{}};{const s=shops.find(s=>s.id==='registre');if(s&&!s.tabs.includes('entree'))s.tabs=[...s.tabs,'entree']}
 E.prendre=k=>{
  const w=entrees9[k];if(!w)return false;if(purse.entrees.includes(k)){purse.entree=k;savePurse();return 'choisie'}
  if(purse.coins<w.price)return false;purse.coins-=w.price;purse.entrees.push(k);purse.entree=k;savePurse();return 'achetee'
 }
 const eclairer=(soir,nuit)=>{lens.dusk=soir;lens.night=nuit||0;airs.uDusk.value=soir;airs.uNight.value=nuit||0;airs.uGlow.value=.25+.75*soir}
 E.voir=k=>{
  if(E.actif||!entrees9[k]||!roam.active||roomNow)return false
  if(typeof bande18==='object'&&bande18.fiches[k])bande18.vouloir([k])
  const go=()=>{
   const s=E.actif={k,t:0,fini:0,de:{x:a.x,z:a.z,h:a.h,floor:a.floor,yaw,pitch,zoom,dehors:outside}};if(sheet)$('#boutique').hidden=true;document.body?.classList.add('essai9');clearInput();setOutside(false);gate=0;swingGate()
   if(a.ride)dismount(a,true);const [x,z,h]=P.place('azur');equip(a,purse.worn.arme);a.armed=true;a.calm=0;P.poser(a,x,z,h);here=toTown(x,z);P.degager(x,z);tribunes.vue.fill(1);P.scene(true);s.f=P.qui(a);s.H={};parade.ouvrir(a,s.f);P.bete(a,true);apparat.debut(a,entrees9[k].T,k);tribunes.joie[0]=tribunes.joie[1]=1;s.vue=null;s.jour=[lens.dusk,lens.night];eclairer(...variete.heures.or)}
  typeof veil==='function'?veil(go):go();return true
 }
 const ranger11=()=>{parade.fermer(a);parade.sujet=null;parade.plier()}
 const rendre=()=>{
  const s=E.actif;if(!s||s.part)return;s.part=1;const go=()=>{
   apparat.fin(a);ranger11();P.bete(a,false);P.remettre();P.scene(false);E.actif=null;document.body?.classList.remove('essai9');a.armed=false;equip(a,'sword');a.armed=false;const d=s.de;P.poser(a,d.x,d.z,d.h);a.floor=d.floor;a.root.position.y=d.floor;here=toTown(a.x,a.z);yaw=d.yaw;pitch=d.pitch;zoom=d.zoom;setOutside(d.dehors);tribunes.chut=0;eclairer(...s.jour)
   if(sheet){$('#boutique').hidden=false;renderSheet()}signal('essai',{k:s.k})}
  typeof veil==='function'?veil(go):go()
 }
 E.finir=rendre
 const pas=roam.step,image=roam.draw
 roam.step=d=>{
  const s=E.actif;if(!s){pas.call(roam,d);return}if(s.part){fx(d);return}
  s.t+=d;here=toTown(a.x,a.z);a.prevX=a.x;a.prevZ=a.z;if(!s.fini){apparat.pas(a,s.t,d);if(s.t>=entrees9[s.k].T)s.fini=s.t}else apparat.pas(a,s.fini,0);parade.heros(a,s.f,min(s.t,s.fini||9),d,s.H);parade.etendard.pas(d)
  const S=tribunes,o=S.ola;if(o.reste>0){o.reste-=d;o.angle+=o.sens*d*3.5;o.force=clamp(o.reste*1.4)}else o.force=0;for(const k of [0,1])S.joie[k]=max(.5,S.joie[k]-d*.6);roar.value=max(0,roar.value-d*.6)
  const e=d*apparat.monde;t+=e-d;if(!a.fige9)animate(a,e);fx(e);if(s.fini&&s.t>s.fini+.35)rendre()
 }
 roam.draw=()=>{
  const s=E.actif;if(!s)return image.call(roam)
  const rend=R.render,foule0=animateCrowd,vu=a.root.visible;R.render=(w,c)=>{if(c!==camera)rend.call(R,w,c)};animateCrowd=()=>{};image.call(roam);R.render=rend;animateCrowd=foule0;a.root.visible=vu;sunAt?.()
  if(!s.part)s.vue=parade.vueHeros(apparat.vue(a,min(s.t,s.fini||9),0),s.H);const o=s.vue;if(o){camera.position.set(...o.p);camera.lookAt(...o.c);if(abs(camera.fov-o.f)>.01){camera.fov=o.f;camera.updateProjectionMatrix()}const g=level(camera.position.x,camera.position.z);if(camera.position.y<g+.16)camera.position.y=g+.16}
  for(const w of walls)w.visible=true;if(cohue.champs){cohue.champs.uBleu.value.set(a.x,1.2,a.z);cohue.champs.uRouge.value.set(a.x,1.2,a.z)}parade.sujet=s.part?null:{x:a.x,z:a.z,r:4.4};parade.flou=1;auxGradins.dansLArene(()=>apparat.peindre());parade.sujet=null;return true
 }
 listeners.push((name,e)=>{if((name==='round'||name==='town'&&!e.open)&&E.actif){apparat.fin(a);ranger11();P.bete(a,false);P.remettre();P.scene(false);E.actif=null;document.body?.classList.remove('essai9')}})
 if(dom){
  for(const [n,f] of [['pointerdown',e=>true],['keydown',e=>['Space','Enter','Escape'].includes(e.code)]])document.addEventListener(n,e=>{if(E.actif&&f(e)){e.preventDefault?.();e.stopImmediatePropagation();if(E.actif.t>.3)rendre()}},{capture:true})
  const planche9=new Image(),col=4,attente=[];let prete=false;planche9.onload=()=>{prete=true;for(const f of attente.splice(0))f()}
  const vignette=k=>{planche9.src||='entrees.webp?v=60';const c=make('canvas','vue9'),i=cles.indexOf(k);c.width=400;c.height=250;const f=()=>{const W=planche9.naturalWidth/col,H=W*.625;c.getContext('2d').drawImage(planche9,(i%col)*W,floor(i/col)*H,W,H,0,0,400,250)};prete?f():attente.push(f);return c}
  panes.entree=(body,cta)=>{
   const k=entrees9[trying]?trying:apparat.portee(),w=entrees9[k],mienne=purse.entrees.includes(k),faite=purse.entree===k,manque=w.price-purse.coins,seul=k==='compagnon'&&purse.worn.compagnon==='seul';body.className='pane entrees9'
   const voir=make('button','voir9');voir.type='button';voir.setAttribute('aria-label','Voir l’entrée '+w.name);voir.append(vignette(k),make('strong','',w.name),make('span','','Voir'));voir.onclick=()=>E.voir(k)
   const L=make('div','liste10');L.append(...cles.map(id=>{const q=entrees9[id],b=make('button','ware'+(id===k?' on':'')+(purse.entrees.includes(id)?' mine':''));b.type='button';b.setAttribute('aria-pressed',String(id===k));b.append(vignette(id),make('span','',q.name),make('small','',id===purse.entree?'La tienne':purse.entrees.includes(id)?'À toi':q.price+' pièces'));b.onclick=()=>{trying=id;foley(1300,700,.12,.1);const y=body.scrollTop;renderSheet();body.scrollTop=y};return b}))
   body.replaceChildren(voir,L);$('#sheetNote').textContent=w.note+(seul?' Il te faudra un compagnon, à la Ménagerie.':'');cta.hidden=false;cta.disabled=faite||!mienne&&manque>0;cta.textContent=faite?'La tienne':mienne?'Choisir':manque>0?'Il te manque '+manque+' pièces':'Acheter · '+w.price
   cta.onclick=()=>{const r=E.prendre(k);if(!r)return;if(r==='achetee')coinSound();cheer(.6);tone(523,784,.16,'triangle',.08);trying=null;renderSheet()}
  }
 }
}
//@@ parade.js
'use strict'
const parade={aide:()=>true,on:true,sujet:null,flou:1,lisere:1,rais:1,brume:.16,cote:1,image:()=>false,mesure:{n:0,s:0}}
{
 const P11=parade,riche=!R.software&&R.capabilities.isWebGL2&&!!R.extensions
 if(riche){
  const F=P11.toiles={net:null,flou:null,W:0,H:0},plein=new T.PlaneGeometry(2,2),scene=new T.Scene(),oeil=new T.OrthographicCamera(-1,1,1,-1,0,1),taille=new T.Vector2(),droit='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}'
  const disque=new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,fog:false,uniforms:{src:{value:null},pas:{value:new T.Vector2()}},vertexShader:droit,
   fragmentShader:`varying vec2 u;uniform sampler2D src;uniform vec2 pas;void main(){vec3 s=vec3(0.);float w=0.,a=.7;for(int i=0;i<24;i++){float r=sqrt((float(i)+.5)/24.);a+=2.39996;vec3 c=textureLod(src,u+vec2(cos(a),sin(a))*r*pas,1.6).rgb;c*=c;float k=1.+5.*smoothstep(.45,1.,max(c.r,max(c.g,c.b)));s+=c*k;w+=k;}gl_FragColor=vec4(sqrt(s/w),1.);}`})
  const carreau=new T.Mesh(plein,disque);carreau.frustumCulled=false;scene.add(carreau)
  const U=P11.fond={tNet:{value:null},tFlou:{value:null},uInv:{value:new T.Matrix4()},uOeil:{value:V()},uSol:{value:0},uFoyer:{value:5},uFlou:{value:1},uMur:{value:20.6},uVoile:ciel.commun.uVoile,uTime:airs.uTime,uAstre:{value:new T.Vector4(-1,1.2,1.4,0)},uLueur:{value:new T.Color(1,.80,.52)},uBrume:{value:new T.Color(1,.78,.55)},uAir:{value:0},uCoin:{value:.2}}
  const toile=new T.Mesh(plein,new T.ShaderMaterial({depthTest:false,depthWrite:false,toneMapped:false,fog:false,uniforms:U,vertexShader:'varying vec2 u;varying vec3 rai;uniform mat4 uInv;uniform vec3 uOeil;void main(){u=uv;vec4 w=uInv*vec4(position.xy,1.,1.);rai=w.xyz/w.w-uOeil;gl_Position=vec4(position.xy,.99999,1.);}',
   fragmentShader:`varying vec2 u;varying vec3 rai;uniform sampler2D tNet,tFlou,uVoile;uniform vec3 uOeil,uLueur,uBrume;uniform vec4 uAstre;uniform float uSol,uFoyer,uFlou,uMur,uTime,uAir,uCoin;
   void main(){vec3 d=normalize(rai);float t=90.;if(d.y<-.001)t=min(t,(uSol-uOeil.y)/d.y);float a=dot(d.xz,d.xz),b=dot(uOeil.xz,d.xz),q=dot(uOeil.xz,uOeil.xz)-uMur*uMur,D=b*b-a*q;if(D>0.&&a>1e-4)t=min(t,(sqrt(D)-b)/a);
    float loin=max(0.,t-uFoyer-.55),pres=max(0.,uFoyer-1.5-t),k=uFlou*(1.-exp(-loin*.27-pres*.9));
    vec3 c=mix(textureLod(tNet,u,k*3.2).rgb,texture2D(tFlou,u).rgb,smoothstep(.18,.72,k));
    // L'air entre lui et le fond : une brume dorée, et des rayons qui tombent d'un coin de l'image.
    vec2 s=(u*2.-1.-uAstre.xy)*vec2(uAstre.z,1.);float L=length(s),A=atan(s.y,s.x),n=texture2D(uVoile,vec2(A*.62+uTime*.005,.31)).r*.62+texture2D(uVoile,vec2(A*1.7-uTime*.008,.77)).r*.38;
    float raie=smoothstep(.44,.74,n)*exp(-L*.62)*smoothstep(.0,.5,L);vec3 lum=uLueur*uAstre.w*(raie*.62+.55*exp(-L*1.35));
    c=mix(c,uBrume*(.55+.45*dot(c,vec3(.3,.59,.11))),uAir*k);c=1.-(1.-c)*(1.-clamp(lum,0.,.92));
    vec2 e=u*2.-1.;c*=1.-uCoin*smoothstep(.55,1.75,length(e));gl_FragColor=vec4(c,1.);}`}))
  toile.frustumCulled=false;toile.renderOrder=-100;toile.visible=false;world.add(toile)
  const sable=new T.Mesh(new T.PlaneGeometry(60,60).rotateX(-PI/2),new T.MeshBasicMaterial({colorWrite:false}));sable.renderOrder=-99;sable.visible=false;world.add(sable)
  const possible=()=>F.ok??=R.extensions.has('EXT_color_buffer_float')||R.extensions.has('EXT_color_buffer_half_float')||true
  const tendre=()=>{
   if(R.getDrawingBufferSize)R.getDrawingBufferSize(taille);else taille.set(innerWidth,innerHeight);const k=min(.5,Math.sqrt(1e6/(taille.x*taille.y))),W=max(64,Math.round(taille.x*k)),H=max(64,Math.round(taille.y*k));if(F.net&&F.W===W&&F.H===H)return
   P11.plier();F.W=W;F.H=H;F.net=new T.WebGLRenderTarget(W,H,{samples:4,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter});F.flou=new T.WebGLRenderTarget(W>>1,H>>1,{depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter})
  }
  P11.plier=()=>{F.net?.dispose();F.flou?.dispose();F.net=F.flou=null;F.W=F.H=0}
  const brume=new T.Color(),pres=[],loin=[],sols18=[],G={p:V(),c:new T.Color(),i:0}
  const trier=S=>{pres.length=loin.length=sols18.length=0;const r=S.r||4.4,garde=q=>{for(const p of fighters)if(p.root.visible&&hypot(q.x-p.x,q.z-p.z)<1.6)return true;return false};for(const o of world.children){if(o===land||o.isLight||!o.visible||o===toile||o===sable||o===fumees.maillage)continue;if(o.userData.sol18){sols18.push(o);continue}const q=o.position;(o===town||o.isInstancedMesh&&o.instanceMatrix.count===barrels.length||q.x*q.x+q.z*q.z>.01&&hypot(q.x-S.x,q.z-S.z)>r&&!garde(q)?loin:pres).push(o)}}
  P11.image=()=>{const S=P11.sujet;if(!P11.on||!S||P11.flou<.02||!coulisses.pret||!P11.aide())return false;try{return composer11(S)}catch(e){P11.on=false;console.error('parade',e);return false}}
  const composer11=S=>{
   const expo=R.toneMappingExposure
   tendre();trier(S);const M=fumees.maillage,g=M?.geometry,ombre=R.shadowMap,rendre=ombre.render,auto=ombre.autoUpdate,terre=land.visible,vues=M?.material.uniforms.vues.value,garde=vues?.slice(),arene=M?.material.uniforms.uArene.value,N=g?.instanceCount
   camera.updateMatrixWorld();for(const o of pres)o.updateMatrixWorld(true)
   for(const o of pres)o.visible=false;if(g)g.instanceCount=fumees.n0
   ombre.render=function(L,s,c){for(const o of pres)o.visible=true;try{rendre.call(this,L,s,c)}finally{for(const o of pres)o.visible=false;R.toneMappingExposure=expo}}
   brume.copy(world.fog.color);world.fog.color.convertLinearToSRGB()
   R.setRenderTarget(F.net);R.toneMappingExposure=expo;try{R.render(world,camera)}finally{R.setRenderTarget(null);world.fog.color.copy(brume);ombre.render=rendre;for(const o of pres)o.visible=true;if(g)g.instanceCount=N}
   ombre.autoUpdate=false;P11.mire?.()
   const haut=.0175*clamp(P11.flou*1.2,.3,1.2);disque.uniforms.src.value=F.net.texture;disque.uniforms.pas.value.set(haut*F.H/F.W,haut);R.setRenderTarget(F.flou);R.render(scene,oeil);R.setRenderTarget(null)
   const y=S.y||0;U.tNet.value=F.net.texture;U.tFlou.value=F.flou.texture;U.uInv.value.multiplyMatrices(camera.matrixWorld,camera.projectionMatrixInverse);U.uOeil.value.copy(camera.position);U.uSol.value=y;U.uFoyer.value=S.d||camera.position.distanceTo(G.p.set(S.x,y+1.1,S.z));U.uFlou.value=P11.flou;U.uAir.value=P11.brume;U.uAstre.value.set(-.82*P11.cote,1.22,camera.aspect,P11.rais*(1-.7*(airs.uNight.value||0)))
   sable.position.set(S.x,y-.002,S.z);toile.visible=sable.visible=true;land.visible=false;for(const o of loin)o.visible=false;for(const o of sols18){const n=o.userData.net18;if(n)n.value=1;else o.material.colorWrite=false}if(vues){vues.fill(0);M.material.uniforms.uArene.value=0}const rendu=lisere()
   try{R.render(world,camera)}finally{rendu();toile.visible=sable.visible=false;land.visible=terre;for(const o of loin)o.visible=true;for(const o of sols18){const n=o.userData.net18;if(n)n.value=0;else o.material.colorWrite=true}if(vues){vues.set(garde);M.material.uniforms.uArene.value=arene}ombre.autoUpdate=auto}
   return true
  }
  const froid=new T.Color(0xc4dcff),chaud=new T.Color(0xffd2a0)
  const lisere=()=>{
   if(!coolSun||P11.lisere<.01)return ()=>{};const q=coolSun.position,avant=[q.x,q.y,q.z],i=coolSun.intensity;G.c.copy(coolSun.color);camera.getWorldDirection(G.p);const L=hypot(G.p.x,G.p.z)||1,fx=G.p.x/L,fz=G.p.z/L,s=-P11.cote
   q.set(fx*4.6-fz*s*3.4,4.1,fz*4.6+fx*s*3.4);coolSun.color.copy(froid).lerp(chaud,.25+.35*lens.dusk);coolSun.intensity=mix(i,3.4,P11.lisere);coolSun.updateMatrixWorld()
   return ()=>{q.set(...avant);coolSun.intensity=i;coolSun.color.copy(G.c);coolSun.updateMatrixWorld()}
  }
  coulisses.file.push(()=>{if(typeof R.compile!=='function')return;const q=new T.WebGLRenderTarget(4,4,{depthBuffer:false});R.setRenderTarget(q);try{R.compile(scene,oeil)}finally{R.setRenderTarget(null);q.dispose()}})
 }else P11.plier=()=>{}

 const A=apparat,P=presente,dom=typeof document.createElement==='function'&&!!document.body,{film,poser,etape,alea,secousse,boum,clameur,devant,poussiere,onde,bout,grains}=A.outils,haut9=()=>clamp((1.2-camera.aspect)/.75),jouer9=(nom,o)=>typeof rumeur==='object'&&rumeur.jouer?.(nom,{plat:true,...o})
 const son=P11.son={
  tambour(v=1){tone(124,42,.42,'sine',.66*v);tone(76,36,.66,'triangle',.36*v);foley(270,64,.15,.5*v);foley(96,46,.55,.24*v)},
  coeur(v=1){tone(68,39,.17,'sine',.6*v);later(()=>tone(60,35,.22,'sine',.44*v),170)},
  etoffe(v=1){foley(420,1500,.34,.34*v);foley(900,190,.5,.3*v)},
  fer(v=1){jouer9('acier1',{gain:.95*v,vitesse:.72});jouer9('acier3',{gain:.6*v,vitesse:.94});jouer9('parade',{gain:.75*v,vitesse:.84,attente:.03});tone(1240,1190,.9,'sine',.10*v);tone(1868,1822,.7,'sine',.05*v)},
  montee(d=1,v=.13){
   if(!audioOn())return;foley(380,3400,d,v*1.4);try{const n=sound.currentTime,g=sound.createGain(),f=sound.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(220,n);f.frequency.exponentialRampToValueAtTime(4800,n+d);g.gain.setValueAtTime(.0001,n);g.gain.exponentialRampToValueAtTime(v,n+d*.94);g.gain.linearRampToValueAtTime(.0001,n+d);f.connect(g);g.connect(master)
    for(const [f0,f1,type] of [[73.4,146.8,'sawtooth'],[73.9,148.4,'sawtooth'],[110,293.7,'triangle']]){const o=sound.createOscillator();o.type=type;o.frequency.setValueAtTime(f0,n);o.frequency.exponentialRampToValueAtTime(f1,n+d);o.connect(f);o.start(n);o.stop(n+d+.02)}}catch{}}
 }
 const geste=P11.geste=(nom,v,sinon)=>{if(!(typeof bande18==='object'&&bande18.geste(nom,v)))sinon()}
 let voile11=null;P11.eclat=(force=.7,ms=240,c='#fff3d6')=>{if(!dom||gentle)return;if(!voile11){voile11=make('div');voile11.id='eclat11';voile11.setAttribute('aria-hidden','true');document.body.append(voile11)}voile11.style.background=c;voile11.animate?.([{opacity:force},{opacity:0}],{duration:ms,easing:'cubic-bezier(.2,.6,.3,1)'})}
 const souffler=P11.souffler=(p,v,cote=1)=>{const c=p.cape;if(!c?.pose)return;if(!c.vent11){const pose=c.pose,q=c.vent11={v:0,c:1};c.pose=(d,s,l,k,...r)=>{if(q.v>.01){s+=q.v*(.42+.16*sin(k*2.3)+.10*sin(k*5.1+1));l+=q.v*q.c*(.95+.35*sin(k*1.7))}pose(d,s,l,k,...r)}}c.vent11.v=v;c.vent11.c=cote}
 P11.regarder=(p,k)=>{const m=p.mise9;if(!m||!(k>0))return;const dx=camera.position.x-p.x,dz=camera.position.z-p.z,w=clamp(angleDiff(atan2(-dx,-dz),p.h+(m.ry||0)),-.6,.6),h=clamp(atan2(camera.position.y-(p.floor+1.6),hypot(dx,dz)),-.26,.26);m.ty=mix(m.ty||0,w,k);m.tx=mix(m.tx||0,h,k)}
 const ton9=new T.Color();{const vif=lookAlive;lookAlive=(p,d)=>{vif(p,d);const k=p.oeil11;if(k===undefined||!p.lids)return;const U=p.lids;U.lid.value.x=k<.02?.06:min(1,.2+k*.9);U.mood.value.set(.55,0,0,0)}}
 const allumer=(p,k)=>{if(!p.lids)return;if(k===null){if(p.ton11){p.lids.tone.value.copy(p.ton11);p.ton11=null}p.oeil11=undefined;if(p.eyes)p.eyes.visible=true;return}p.ton11??=p.lids.tone.value.clone();p.oeil11=k;if(p.eyes)p.eyes.visible=k>.02;p.lids.tone.value.copy(p.ton11).multiplyScalar(clamp(k,.05,1.12))}
 const lueurYeux=(p,taille,vie,c)=>{if(riche&&p.lids){p.head.updateWorldMatrix(true,false);for(const f of [-1,1]){const q=p.head.localToWorld(V(f*.15,.02,-.53));grains.jette(4,q.x,q.y,q.z,0,0,0,taille,vie,c)}}}
 const boucles=new Map();P11.contour=art=>{
  const cle=art.join('|');let R9=boucles.get(cle);if(R9)return R9;const plein=(x,y)=>art[y]?.[x]==='#',B=new Map(),bord=(x0,y0,x1,y1)=>{const k=x0+','+y0;(B.get(k)||B.set(k,[]).get(k)).push([x1,y1])}
  art.forEach((l,y)=>[...l].forEach((c,x)=>{if(c!=='#')return;if(!plein(x,y-1))bord(x,y,x+1,y);if(!plein(x+1,y))bord(x+1,y,x+1,y+1);if(!plein(x,y+1))bord(x+1,y+1,x,y+1);if(!plein(x-1,y))bord(x,y+1,x,y)}))
  R9=[];while(B.size){const [k0,L0]=B.entries().next().value,[x0,y0]=k0.split(',').map(Number);let P9=[[x0,y0]],q=L0.pop(),de=[x0,y0];if(!L0.length)B.delete(k0)
   for(let n=0;n<900&&q&&!(q[0]===x0&&q[1]===y0&&!(B.get(k0)?.length));n++){P9.push(q);const k=q.join(','),L=B.get(k);if(!L?.length)break;const dx=q[0]-de[0],dy=q[1]-de[1];let i=0;if(L.length>1)i=max(0,L.findIndex(o=>(o[0]-q[0])*dy-(o[1]-q[1])*dx>0));de=q;q=L.splice(i,1)[0];if(!L.length)B.delete(k)}
   R9.push(P9)}
  boucles.set(cle,R9);return R9}
 const tracer11=P11.tracer=(g,art,x,y,c)=>{const n=art.length,q=c/n,m=(a9,b9)=>[x+(a9[0]+b9[0])/2*q,y+(a9[1]+b9[1])/2*q];g.beginPath();for(const L of P11.contour(art)){const N=L.length;g.moveTo(...m(L[N-1],L[0]));for(let i=0;i<N;i++)g.quadraticCurveTo(x+L[i][0]*q,y+L[i][1]*q,...m(L[i],L[(i+1)%N]));g.closePath()}}
 const css9=c=>'#'+new T.Color(c).getHexString(T.SRGBColorSpace),teinter=(c,k)=>{const q=new T.Color(c);k<0?q.multiplyScalar(1+k):q.lerp(new T.Color(0xffffff),k);return '#'+q.getHexString(T.SRGBColorSpace)}
 P11.embleme=(g,art,x,y,c,couleur=0xffcb53)=>{
  if(armorial12.coller(g,art,x,y,c))return
  const e=c/64;g.save();g.lineJoin='round';g.fillStyle='#1206008c';tracer11(g,art,x+e*1.6,y+e*2.6,c);g.fill();tracer11(g,art,x,y,c);g.lineWidth=e*3.2;g.strokeStyle=teinter(couleur,-.72);g.stroke();const l=g.createLinearGradient(x,y,x+c*.35,y+c);l.addColorStop(0,teinter(couleur,.55));l.addColorStop(.45,css9(couleur));l.addColorStop(1,teinter(couleur,-.42));g.fillStyle=l;g.fill()
  g.clip();g.lineWidth=e*2.2;g.strokeStyle='#ffffff8c';g.save();g.translate(e*1.1,e*1.3);tracer11(g,art,x,y,c);g.stroke();g.restore();g.restore()}
 const E11=P11.etendard={m:null,U:{uPli:{value:0},uT11:{value:0},uGrand:{value:new T.Vector2(2.72,4.5)}},t:-1,W:384,H:640}
 if(riche&&dom){
  const g=new T.BufferGeometry(),nx=14,ny=34,Q=[],N9=[],U9=[],I=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){Q.push(i/nx-.5,j/ny,0);N9.push(0,0,-1);U9.push(1-i/nx,1-j/ny);if(i<nx&&j<ny){const k=j*(nx+1)+i;I.push(k,k+1,k+nx+1,k+1,k+nx+2,k+nx+1)}}
  g.setAttribute('position',new T.Float32BufferAttribute(Q,3));g.setAttribute('normal',new T.Float32BufferAttribute(N9,3));g.setAttribute('uv',new T.Float32BufferAttribute(U9,2));g.setIndex(I)
  const neuve=()=>{const c=document.createElement('canvas');c.width=E11.W;c.height=E11.H;const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return {c,map,de:''}},toiles=E11.toiles={azur:neuve(),gueules:neuve()}
  const mat=new T.MeshLambertMaterial({map:toiles.azur.map,side:T.DoubleSide});mat.customProgramCacheKey=()=>'etendard11';mat.onBeforeCompile=s=>{Object.assign(s.uniforms,E11.U);s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
   uniform float uPli,uT11;uniform vec2 uGrand;
   vec3 drape11(vec2 q){float H=uGrand.y,r=.07+.16*(1.-uPli),y=q.y*H,L=uPli*H,v=min(y,L)/H,w=uPli;vec3 p=vec3(q.x*uGrand.x,-min(y,L),0.);if(y>L){float a=(y-L)/r,R=r*(1.-.03*min(a,18.));p.y-=sin(a)*R;p.z-=r-cos(a)*R;}
    p.z-=(.05+.13*sin(v*5.4-uT11*2.7+q.x*1.6)+.055*sin(q.x*10.+uT11*1.6+v*2.))*w*v*(1.2-.3*v);p.x+=.05*sin(v*4.-uT11*1.9)*w*v;return p;}`)
   .replace('#include <beginnormal_vertex>',`vec3 d11=drape11(position.xy),dx11=drape11(position.xy+vec2(.02,0.))-d11,dy11=drape11(position.xy+vec2(0.,.01))-d11;vec3 objectNormal=normalize(cross(dx11,dy11));if(objectNormal.z>0.)objectNormal=-objectNormal;`).replace('#include <begin_vertex>','vec3 transformed=d11;')}
  const m=E11.m=new T.Mesh(g,mat);m.frustumCulled=false;m.visible=false;m.receiveShadow=true;land.add(m)
  E11.peindre=f=>{
   const o=toiles[f.camp]||toiles.gueules,cle=f.camp+'|'+(f.blason.art.clef||f.blason.name)+'|'+(f.cape?.main??'')+'|'+(f.cape?.second??'');if(o.de===cle)return o;o.de=cle;const g=o.c.getContext('2d'),W=E11.W,H=E11.H,camp=f.camp==='azur'?0x1c4a92:0x9a1f18,or=0xf0b848,c1=f.cape?.main??camp,c2=f.cape?.second??c1
   const fond=g.createLinearGradient(0,0,0,H);fond.addColorStop(0,teinter(camp,-.30));fond.addColorStop(.35,css9(camp));fond.addColorStop(1,teinter(camp,-.38));g.fillStyle=fond;g.fillRect(0,0,W,H)
   g.fillStyle='#ffffff12';for(let j=0;j<9;j++)for(let i=0;i<5;i++){const x=(i+(j%2?.5:0))*W/4.5,y=j*H/8;g.beginPath();g.moveTo(x,y-30);g.quadraticCurveTo(x+8,y-8,x+26,y);g.quadraticCurveTo(x+8,y+8,x,y+30);g.quadraticCurveTo(x-8,y+8,x-26,y);g.quadraticCurveTo(x-8,y-8,x,y-30);g.fill()}
   const chevron=(y,h,k)=>{g.fillStyle=k;g.beginPath();g.moveTo(0,y);g.lineTo(W/2,y+W*.26);g.lineTo(W,y);g.lineTo(W,y+h);g.lineTo(W/2,y+h+W*.26);g.lineTo(0,y+h);g.fill()};chevron(H*.60,54,css9(or));chevron(H*.60+7,40,css9(c1));chevron(H*.60+66,34,css9(or));chevron(H*.60+72,22,css9(c2))
   const X=W/2,Y=H*.335,r=W*.36;g.fillStyle='#12060055';g.beginPath();g.arc(X+4,Y+8,r+8,0,tau);g.fill();const cercle=g.createLinearGradient(X-r,Y-r,X+r,Y+r);cercle.addColorStop(0,'#ffeaa8');cercle.addColorStop(.5,'#dc9a34');cercle.addColorStop(1,'#7e4512');g.fillStyle=cercle;g.beginPath();g.arc(X,Y,r+8,0,tau);g.fill();g.fillStyle=teinter(camp,-.52);g.beginPath();g.arc(X,Y,r-3,0,tau);g.fill()
   P11.embleme(g,f.blason.art,X-r*.68,Y-r*.68,r*1.36,f.blason.color)
   g.lineWidth=13;g.strokeStyle='#8a5416';g.strokeRect(14,-20,W-28,H-26);g.lineWidth=8;g.strokeStyle='#f3bf55';g.strokeRect(14,-20,W-28,H-26);g.fillStyle='#d9962f';g.fillRect(0,0,W,16);g.fillStyle='#c4811f';g.fillRect(0,H-34,W,34);g.fillStyle='#f6cf74';for(let x=0;x<W;x+=9)g.fillRect(x,H-32,5,32)
   o.map.needsUpdate=true;return o}
  E11.preparer=f=>R.initTexture(E11.peindre(f).map)
  E11.poser=(camp,f)=>{const h=P.portes[camp],r=19.78;mat.map=E11.peindre(f).map;m.position.set(r*sin(h),4.92,r*cos(h));m.rotation.y=h;m.updateMatrixWorld();E11.U.uPli.value=.02;m.visible=true;E11.t=-1}
  E11.lacher=()=>{if(m.visible&&E11.t<0){E11.t=0;son.etoffe(1)}}
  E11.cacher=()=>{m.visible=false;E11.t=-1}
  E11.pas=k=>{if(!m.visible)return;E11.U.uT11.value=(E11.U.uT11.value+k)%600;if(E11.t<0)return;const x0=E11.t;E11.t+=k;const x=E11.t/.62;E11.U.uPli.value=x<1?max(.02,x*x*(1.3-.3*x)):1+.035*sin(min(1,(x-1)*1.6)*PI)*(x<1.7?-1:0);if(x0<.62&&E11.t>=.62)geste('camp',.8,()=>{foley(260,80,.22,.34);foley(1300,300,.16,.2)})}
 }else E11.poser=E11.lacher=E11.cacher=E11.pas=E11.preparer=()=>{}
 const airs11={braises:{k:1,c:[0xff8a2a,0xffb24a,0xff5a1c],n:26,t:[.022,.046],vie:[1.4,2.6],bas:1},petales:{k:5,c:null,n:15,t:[.045,.08],vie:[2.2,3.2]},flocons:{k:8,c:[0xffffff,0xdff0ff],n:20,t:[.018,.040],vie:[2.4,3.4]},feuilles:{k:9,c:[0xc98a2c,0x9aa53a,0xd9642a,0x6f8f34],n:12,t:[.05,.085],vie:[2.4,3.4]},plumes:{k:3,c:[0x23243a,0x3a3d5c,0x14151f],n:9,t:[.10,.17],vie:[2.2,3.2]},cendres:{k:8,c:[0x3a3238,0x6a5c58,0xff8a3a],n:20,t:[.012,.030],vie:[2,3]},or:{k:6,c:[0xffd98a,0xffc04a,0xfff0c0],n:30,t:[.026,.052],vie:[1.4,2.4],bas:1}}
 const deNom={'La Dame de Braise':'braises','Les Yeux de Braise':'braises','Le Démon du Gué':'cendres','Brune la Faucheuse':'cendres','Isabeau des Marais':'feuilles','Ysoir le Bûcheron':'feuilles','Le Chevalier d’Ivoire':'petales','Dame Alizée':'petales','Kaede Sang-Froid':'petales','Thierry des Brumes':'flocons','Renarde de Minuit':'flocons','Le Corbeau bleu':'plumes','Sire Corbin':'plumes','Le Heaume sans Nom':'plumes','Le Roi d’Autrefois':'cendres','Le Gardien du Seuil':'cendres'}
 const parCape={levant:'braises',givre:'flocons',hermine:'flocons',foret:'feuilles',pourpre:'petales',aurore:'petales',nuit:'plumes'}
 P11.airDe=(p,look=p===a?myLook():p.look)=>airs11[deNom[P.nom(p)]]?deNom[P.nom(p)]:souche12(look?.lame)==='braise'?'braises':parCape[souche12(look?.cape)]||'or'
 const respirer=(S,k,{dose=1,quoi='or',teintes=null}={})=>{
  if(!riche||gentle)return;S.po=(S.po||0)+k*24*dose;const y=S.sol;while(S.po>1){S.po--;const h=alea(tau),r=alea(.5,2.7);grains.jette(6,S.x+sin(h)*r,y+alea(.05,3),S.z+cos(h)*r,alea(-.12,.12),alea(.02,.2),alea(-.12,.12),alea(.012,.026),alea(1.8,3.2),0xffdc96)}
  const F=airs11[quoi];S.ch=(S.ch||0)+k*F.n*dose;while(S.ch>1){S.ch--;const h=alea(tau),r=alea(.55,1.9),L=F.c||teintes||[0xfff4f2,0xf6b9c8],v=F.bas?[alea(-.25,.25),alea(.5,1.5),alea(-.25,.25)]:F.k===5?[alea(-.9,.9),alea(.2,.7),alea(-.9,.9)]:[ciel.vent.x*.05+alea(-.2,.2),-alea(.35,.8),ciel.vent.z*.05+alea(-.2,.2)];grains.jette(F.k,S.x+sin(h)*r,y+(F.bas?alea(.02,.7):alea(1.4,3.3)),S.z+cos(h)*r,...v,alea(...F.t),alea(...F.vie),L[floor(alea(L.length))])}}
 const emplir=(S,n=26)=>{if(riche&&!gentle)for(let i=0;i<n;i++){const h=alea(tau),r=alea(.4,2.8);grains.jette(6,S.x+sin(h)*r,S.sol+alea(.1,3),S.z+cos(h)*r,alea(-.1,.1),alea(.02,.16),alea(-.1,.1),alea(.012,.026),alea(2.2,3.4),0xffdc96,{dans:-alea(.3,1.5)})}}
 const pastilles=(o,n=5)=>{if(!riche||gentle)return;const [x,y,z]=o.p,dx=o.c[0]-x,dy=o.c[1]-y,dz=o.c[2]-z,L=hypot(dx,dy,dz)||1,fx=dx/L,fz=dz/L,q=Math.tan(o.f*PI/360)*camera.aspect;for(let i=0;i<n;i++){const D=alea(1.15,1.9),s=(i%2?1:-1)*alea(.45,1)*D*q,h=alea(-.55,.75)*D*q/camera.aspect;grains.jette(7,x+fx*D-fz*s,y+dy/L*D+h,z+fz*D+fx*s,alea(-.05,.05),alea(-.02,.06),alea(-.05,.05),alea(.022,.060)*D,alea(1.6,2.8),i%3?0xffcf86:0xffe9c4,{dans:-alea(.4)})}}
 const viser=(S,[s,f],y,phi,D,oy,fov,r=0,recul11=.18)=>{const [cx,cz]=devant(S,s,f),h=S.h+phi,k=1+recul11*haut9();return {p:[cx-sin(h)*D*k,S.sol+oy,cz-cos(h)*D*k],c:[cx,S.sol+y,cz],f:fov+18*haut9(),r}}
 const prises={
  pied:{d:.72,film:film([0,{a:[-.62,-.02,-.12],b:[.64,-.04,-.1],l:[-.62,-.6],c:{rx:-.05}}],[.7,{}]),
   debut(p,S){const [x,z]=devant(S,0,-1.24);P.poser(p,x,z,S.h);p.lastLeg=1;p.lastStep=-9;S.n=0;S.va=0;son.montee(.34,.05)},
   pas(p,S,x,k){const v=etape(.02,.42,x)*.74,g=v-S.va;S.va=v;if(g>0)move(p,S.h,g)},
   appui(p,S,l){S.n++;const fort=S.n>1;if(S.n>2)return;geste(fort?'pied':'pas',1,()=>{son.tambour(fort?1.05:.4);if(fort)foley(1500,240,.2,.3)});secousse(fort?.9:.22);poussiere(l.px,l.pz,{n:fort?20:6,v:fort?2.7:1.2,taille:fort?.36:.2,force:fort?.62:.4,haut:fort?.85:.35,rayon:.10,vie:1.1});if(fort){onde(l.px,l.pz,1.5,.75);if(riche)for(let i=0;i<22;i++){const h=alea(tau),q=alea(.6,2.6);grains.jette(6,l.px,S.sol+.05,l.pz,sin(h)*q,alea(.5,1.9),cos(h)*q,alea(.012,.03),alea(.5,1.1),0xffd08a)}}},
   vue:(S,x)=>viser(S,[.20,-.36],.24,-.62+.10*x,mix(1.75,1.55,ease(x/.7)),.13,33,-.035)},
  main:{d:.72,film:film([0,{a:[-.56,.12,-.3],b:[.5,.0,-.34],l:[-.28,-.5],c:{rx:-.03}}],[.16,{b:[.49,.02,-.35],l:[-.22,-.42]}],[.26,{v:1,b:[.5,.05,-.37],l:[-.30,-.3]}],[.66,{b:[.36,.62,-.58],l:[.04,1.36],c:{rx:.06}}],[.72,{}]),
   debut(p,S){S.serre=0;son.coeur(.5)},
   pas(p,S,x,k){if(x>.17&&!S.serre){S.serre=1;geste('gant',1,()=>{foley(900,260,.12,.42);foley(3000,1200,.07,.2);son.tambour(.55)});secousse(.25)}if(x>.30&&S.serre<2){S.serre=2;geste('lame',1,()=>{jouer9('fend',{gain:.5,vitesse:1.25});tone(1480,2360,.5,'sine',.06)})}},
   vue:(S,x)=>{const u=etape(.26,.72,x);if(S.serre>1&&S.p.armed&&riche&&x<.68){const q=bout(S.p,etape(.3,.66,x));grains.jette(4,q.x,q.y,q.z,0,0,0,.17,.05,0xfff0c8)}return viser(S,[mix(.52,.42,u),mix(.36,.5,u)],mix(.72,1.42,u),-.95+.28*u,mix(1.25,1.95,u),mix(.62,.86,u),36,.03)}},
  yeux:{d:.72,film:film([0,{a:[-.56,.12,-.3],b:[.56,.05,-.3],l:[-.34,.44],c:{tx:-.34,rx:-.05}}],[.22,{}],[.44,{v:1,c:{tx:.0,rx:.03}}],[.72,{}]),
   debut(p,S){allumer(p,0);S.feu=0;son.coeur(.9)},
   pas(p,S,x,k){
    const u=(x-.26)/.12;allumer(p,x<.26?0:x<.38?1.9*ease(u):1+.9*Math.exp(-(x-.38)*7));P11.regarder(p,.9*etape(.24,.48,x));A.jour=mix(.46,.86,etape(.24,.46,x));P11.lisere=mix(.5,1,etape(.2,.4,x))
    if(x>.27&&!S.feu){S.feu=1;geste('yeux',.9,()=>{tone(196,392,.5,'sine',.16);tone(587,1175,.45,'sine',.06);foley(700,2600,.3,.22);son.tambour(.5)})}
    S.lu=(S.lu||0)-k;if(x>.27&&S.lu<0){S.lu=.03;const u9=Math.exp(-(x-.27)*4.5);lueurYeux(p,.10+.30*u9,.10,0x8a4a10);if(u9>.3)lueurYeux(p,.05+.09*u9,.08,0xffd890)}},
   vue:(S,x)=>viser(S,[0,.34-.2*haut9()],1.63,S.i?.40:-.40,mix(1.62,1.34,ease(x/.72)),1.50,30,S.i?.045:-.045,.62),fin(p){allumer(p,null);A.jour=1;P11.lisere=1}}
 }
 P11.gros=prises
 const refaite=k=>typeof orages==='object'&&['foudre','flammes','ciel'].includes(k)||typeof reveils==='object'&&['statue','corbeaux','cape'].includes(k)
 P11.aide=(k=A.en?.cle)=>!k||!refaite(k)||!!entrees9[k]?.flou
 const surprises=new Set(['statue','cape','corbeaux','ciel']),seules=new Set(['flammes','foudre'])
 P11.prises=(p,d,rang=0,B=.36)=>{
  if(gentle||!riche||p.outfit!=='armure')return [];const k=A.de(p),E=entrees9[k];if(E.gros===false||(surprises.has(k)||refaite(k))&&!E.gros)return []
  const L=Array.isArray(E.gros)?E.gros:seules.has(k)?['yeux']:k==='geant'?['main','yeux']:rang%2?['main','yeux']:['pied','yeux'],n=d/B+.01,un=(nom,t9)=>({cle:nom,d:t9*B})
  return n>=11?L.map(q=>un(q,2)):n>=6?[un(L.at(-1),2)]:n>=5?[un(L.at(-1),1.5)]:[]}
 P11.pouls=(x,B,S9)=>{const n=floor(x/B+1e-6);if(n===S9.pouls)return;S9.pouls=n;if(n>0){const v=n%2?.13:.22;tone(92,44,.26,'sine',.5*v);foley(210,70,.10,.5*v)}}
 let G9=null
 P11.tourner=(p,q,i=0)=>{const [x,z,h]=P.place(i?'gueules':'azur');P.poser(p,x,z,h);const S=G9={p,q,x,z,h,sol:level(x,z),i,X:0,E:prises[q.cle]};S.E.debut?.(p,S);P11.pas(p,0,0);emplir(S,14);return S}
 P11.pas=(p,x,k)=>{const S=G9;if(!S||S.p!==p)return;S.X=x;poser(p,S.E.film,x*S.E.d/S.q.d);S.E.pas?.(p,S,x*S.E.d/S.q.d,k);respirer(S,k,{dose:.6});A.tremble=max(0,(A.tremble||0)-k*2.6);grains.vit(k);clameur(.7)}
 P11.vue=(p,x)=>{const S=G9;if(!S)return null;const o=S.E.vue(S,x*S.E.d/S.q.d),q=A.tremble||0;P11.cote=S.i?-1:1;if(!S.vu){S.vu=1;pastilles(o,4)}if(q>.002){o.p[0]+=.05*q*sin(t*71);o.p[1]+=.05*q*sin(t*83+1);o.p[2]+=.05*q*sin(t*77+2)}return o}
 P11.finir=p=>{const S=G9;if(!S)return;S.E.fin?.(S.p,S);S.p.pose=S.p.point=S.p.mise9=null;G9=null;A.tremble=0}
 listeners.push((name,e)=>{if(name==='step'&&G9?.E.appui&&e.p===G9.p)G9.E.appui(e.p,G9,e.l)})
 const regards={base:[1.8,2.1],foule:[2.7,3],tambour:[2.95,3.2],geant:[2.5,2.8],petales:[2.25,2.55],banniere:[2.1,2.5],compagnon:[2.6,2.9]},chargees=new Set(['petales','flammes','corbeaux','foudre'])
 P11.heros=(p,f,X,k,H)=>{
  const S=A.en;if(!S)return;const i=+(f.camp!=='azur'),r=regards[S.cle];P11.cote=i?-1:1;if(!P11.aide(S.cle)){E11.cacher();return}
  if(!H.la){H.la=1;H.x=S.x;H.z=S.z;H.sol=S.sol;H.quoi=P11.airDe(p);H.teintes=f.cape?[f.cape.main,f.cape.second??f.cape.main,0xfff4ea]:null;emplir(H,30);if(!surprises.has(S.cle)&&!seules.has(S.cle))son.tambour(.8)}
  if(X>.05&&!H.drap){H.drap=1;E11.lacher()}
  souffler(p,surprises.has(S.cle)&&X<1.2?0:ease(X/.35),i?-1:1);respirer(H,k,{dose:S.cle==='statue'&&X<1.6?.4:1,quoi:chargees.has(S.cle)?'or':H.quoi,teintes:H.teintes});if(r)P11.regarder(p,.92*etape(r[0],r[1],S.X))}
 P11.vueHeros=(o,H)=>{if(H&&!H.vu&&H.la){H.vu=1;pastilles(o,5)}return o}
 P11.ouvrir=(p,f)=>{E11.poser(f.camp,f)}
 P11.fermer=p=>{P11.finir(p);souffler(p,0);E11.cacher();P11.lisere=1}
 P11.face=(depart,T9,scene,{titre=true}={})=>{
  if(gentle||wire)return null;const tous=fighters.filter(p=>!p.absent),q=b.absent?tous.find(p=>p!==a):b;if(!q||tous.length<2)return null
  const D=new Map(depart.map(([p,x,z,h])=>[p,{x,z,h}])),da=D.get(a),dq=D.get(q),L0=hypot(dq.x-da.x,dq.z-da.z)||1,u0=[(dq.x-da.x)/L0,(dq.z-da.z)/L0],mx=(da.x+dq.x)/2,mz=(da.z+dq.z)/2,plus=tous.length>2,solo=melee.actif&&melee.cfg.solo
  const plat=(x,z,r,y)=>{for(let i=0;i<12;i++)if(abs(level(x+r*sin(i*tau/12),z+r*cos(i*tau/12))-y)>.05)return false;return abs(level(x,z)-y)<.05};let C=null
  for(const r of [0,1.4,2.8,4.2,5.6,7])for(let i=0;i<(r?12:1);i++){const x=mx+r*sin(i*tau/12),z=mz+r*cos(i*tau/12),y=level(x,z);if(hypot(x,z)>12.5||!plat(x,z,1.1,y)||!plat(x,z,2.3,y))continue
   for(const w of [0,.45,-.45,.9,-.9]){const ux=u0[0]*cos(w)-u0[1]*sin(w),uz=u0[0]*sin(w)+u0[1]*cos(w),rx=-uz,rz=ux;let libre=true;for(const d of [2.6,3.6,4.6])if(level(x+rx*d,z+rz*d)>y+.35)libre=false;const note=r+1.1*abs(w)+(y>.1?.7:0);if(libre&&(!C||note<C.note))C={x,z,y,ux,uz,rx,rz,note}}}
  if(!C)return null
  const t1=.30,t2=plus?min(1.0,T9-.62):T9-.74,E=1.27,ha=atan2(-C.ux,-C.uz),hq=ha+PI,J=[]
  const film1=p=>{const reach=allonge9[p.weapon]||1.3,i=max(.64,Math.acos(clamp(1.20/reach))),y=.45-.46*clamp((i-.64)/.5),cap=.40;return film([0,{a:[-.62,.10,-.14],b:[.66,.62,.02],l:[-.5,1.0],c:{rx:-.06,ry:-.3,bas:.04},s:[-.04,.12,.05,-.12]}],[t1-.12,{}],[t1,{v:1,a:[-.62,.02,-.12],b:[.25,y,-.62],l:[cap,i],c:{rx:-.2,ry:.16,bas:.12,pz:-.05,tx:.16},s:[-.05,-.26,.07,.26]}],[t2,{l:[cap+.05,i+.04]}],[t2+.2,{v:1,a:[-.56,.16,-.36],b:[.6,.24,-.26],l:[-.34,.6],c:{rx:.12,ry:0,bas:.05,pz:0,tx:-.04},s:[-.04,.1,.05,-.1]}],[T9-.02,{w:0,c:{rx:0,bas:0,tx:0},s:[0,0,0,0]}])}
  const film2=()=>film([0,{a:[-.6,.1,-.2],b:[.6,.72,-.16],l:[-.3,1.1],c:{rx:.02}}],[t1,{v:1,a:[-.66,.5,-.24],b:[.5,1.04,-.26],l:[0,1.38],c:{rx:.13,tx:.14}}],[T9,{}])
  const poste=(p,sens,rang)=>{const f=rang?E+1.02+.66*(rang-1):E,c=rang?-.62*(rang%2?1:.35)-.1*rang:0;J.push({p,chef:!rang,sens,x:C.x+sens*C.ux*f+C.rx*c,z:C.z+sens*C.uz*f+C.rz*c,h:sens<0?ha:hq,elan:rang?.7:.98,F:rang?film2():film1(p),r:J.length})}
  poste(a,-1,0);poste(q,1,0);let na=0,nq=0,nn=0;for(const p of tous)if(p!==a&&p!==q){if(solo){const c=nn++?-.72:.72;J.push({p,sens:0,x:C.x+C.ux*c-C.rx*1.5,z:C.z+C.uz*c-C.rz*1.5,h:atan2(-C.rx,-C.rz)-.35*Math.sign(c),elan:.5,F:film2(),r:J.length})}else if(melee.actif&&p.camp===0)poste(p,-1,++na);else poste(p,1,++nq)}
  const etincelle=V(),va=V(),vb=V();let choc=false,fini=false,reste=0
  const contact11=()=>{let best=9;etincelle.set(C.x,C.y+1.45,C.z);if(!riche||!a.armed||!q.armed)return etincelle;for(let i=2;i<=12;i++){bout(a,i/12,va);for(let j=2;j<=12;j++){bout(q,j/12,vb);const d=va.distanceTo(vb);if(d<best){best=d;etincelle.copy(va).lerp(vb,.5)}}}return etincelle}
  const F9={C,t1,t2,T9,joueurs:J,
   debut(){P.degager(C.x,C.z);for(const o of barrels)if(o.state==='ground'&&hypot(o.x-C.x-C.rx*2.4,o.z-C.z-C.rz*2.4)<3){o.state='away';o.ecarte9=true}
    for(const p of fighters){p.root.visible=p.shadow.visible=!p.absent}for(const o of J){o.x0=o.x+o.sens*C.ux*o.elan-(o.sens?0:C.rx*o.elan);o.z0=o.z+o.sens*C.uz*o.elan-(o.sens?0:C.rz*o.elan);P.poser(o.p,o.x0,o.z0,o.h);souffler(o.p,.5,o.sens<0?-1:1)}
    son.montee(t1+.02,.10);son.etoffe(.7);tribunes.chut=.6;F9.S={x:C.x,z:C.z,sol:C.y};emplir(F9.S,30);P11.cote=-1},
   pas(x,k){
    const e=x<t1?(max(0,x)/t1)**1.7:1,r=plus?0:etape(t2,T9-.05,x)
    if(plus&&x>=t2&&!fini){fini=true;for(const o of J){souffler(o.p,0);o.p.pose=o.p.point=o.p.mise9=null}P.placer(depart);P11.eclat(.35,200)}
    if(!fini)for(const o of J){const p=o.p,d=D.get(p);let X=mix(o.x0,o.x,e),Z=mix(o.z0,o.z,e),H=o.h;if(e>=1&&o.chef){const m=.03*sin(x*7.2)+.010*sin(x*34);X+=C.ux*m;Z+=C.uz*m}if(r>0){X=mix(X,d.x,r);Z=mix(Z,d.z,r);H=o.h+angleDiff(d.h,o.h)*r}p.x=X;p.z=Z;p.h=H;p.floor=level(X,Z);poser(p,o.F,x);if(p.mise9&&o.chef&&x>t1&&x<t2){const f=.02*sin(x*41+o.r*2);p.mise9.b[1]+=f;p.mise9.rz=.03*sin(x*7.2)*o.sens}souffler(p,.55*(1-r),o.sens<0?-1:1)}
    if(x>=t1&&!choc){choc=true;const o=contact11(),neuf=typeof bande18==='object'&&bande18.geste('fer',1);if(!neuf){son.fer(1);son.tambour(1.15);boum(70,.5,.8)}cheer(neuf?.6:1.6);clameur(1.5);tribunes.chut=0;jouer9('hourra',{gain:neuf?.3:.6});secousse(1.9);P11.eclat(.75,300);if(titre)P.face()
     if(riche){fumees.etincelles?.(o.x,o.y,o.z,0,{n:46,v:6.4,ouvert:tau,taille:.026});fumees.eclair?.(o.x,o.y,o.z,1.25,.26);grains.jette(4,o.x,o.y,o.z,0,0,0,1.7,.6,0xffc070);for(let i=0;i<34;i++){const h=alea(tau),v=alea(.4,2.4);grains.jette(1,o.x,o.y,o.z,sin(h)*v,alea(-.4,1.8),cos(h)*v,alea(.016,.034),alea(.8,1.9),i%3?0xffa23a:0xffe0a0)}}
     for(const s of [-1,1]){onde(C.x+s*C.ux*.9,C.z+s*C.uz*.9,1.7,.6);poussiere(C.x+s*C.ux*.95,C.z+s*C.uz*.95,{n:12,v:2.2,taille:.36,haut:.5})}}
    if(riche&&choc&&x<t2){reste+=k*26;while(reste>1){reste--;const o=contact11();fumees.etincelles?.(o.x,o.y,o.z,alea(tau),{n:1,v:3,ouvert:tau,taille:.018})}}
    scene.lent=x<t1||x>t1+.62?1:x<t1+.3?.16:mix(.16,1,ease((x-t1-.3)/.32))
    if(x>=t2&&!F9.part){F9.part=1;geste('separe',1,()=>foley(1500,420,.26,.26));if(!plus)for(const o of J)poussiere(o.p.x,o.p.z,{n:9,v:2,taille:.32})}
    if(titre&&x>T9-.42&&!F9.tu){F9.tu=1;P.tait()}
    respirer(F9.S,k,{dose:1.2,quoi:'or'});A.tremble=max(0,(A.tremble||0)-k*3.2);grains.vit(k)},
   vue(x){
    if(fini)return {o:scene.large,fondu:etape(t2+.08,T9-.04,x),flou:0};const haut=haut9(),f=mix(33,48,haut),L=(plus?3.6+.78*max(na,nq,nn?1:0):mix(4.15,3.25,haut)),H=max(2.72,L/camera.aspect),D9=H/2/Math.tan(f*PI/360),w=mix(-.20,.09,ease(x/t2)),d=D9*(1-.07*ease((x-t1)/.9)),cx=C.rx*cos(w)+C.ux*sin(w),cz=C.rz*cos(w)+C.uz*sin(w),q=A.tremble||0,y=C.y+1.26-.34*haut
    const o={p:[C.x+cx*d+.06*q*sin(t*71),C.y+mix(.62,.95,x/t2)+.06*q*sin(t*83+1),C.z+cz*d+.06*q*sin(t*77+2)],c:[C.x,y,C.z],f,r:.05*(1-ease(x/t2))};if(!F9.vu){F9.vu=1;pastilles(o,6)}
    return {o,fondu:ease((x-t2-.02)/(T9-t2-.06)),flou:1-etape(t2-.12,t2+.24,x)}},
   sujet:()=>fini?null:{x:C.x,z:C.z,y:C.y,r:plus?4.6:3},
   fin(){scene.lent=1;for(const o of J){souffler(o.p,0);o.p.pose=o.p.point=o.p.mise9=null}A.tremble=0;grains.fin();tribunes.chut=0}}
  return F9}
}
//@@ arsenal.js
'use strict'
const brise9=V(.28,0,.16),vArme9=V(),vPointe9=V(),qArme9=new T.Quaternion(),qMain9=new T.Quaternion()
const seule9={axe:-.62,hammer:-.3}
const roulis9=p=>{
 const g=p.geste,un=p.weapon in seule9;if(p.k!=='hit')return un?seule9[p.weapon]:0
 if(!un)return g==='plongeant'?PI/2*ease((p.u-.55)/.09)*(1-ease((p.u-.84)/.12)):0
 return !g?p.second?1.13:-.9:(g==='fauche'||g==='revers')&&p.cote<0?PI:0
}
const assise9={sword:.13,sun:.13,axe:.42,hammer:.39,spear:.08},morsure9=.015
{const bras0=fight.bras;fight.bras=(p,A,B)=>{
 bras0?.(p,A,B);if(p.k!=='hit'||!p.armed||!(p.geste==='plongeant'||p.geste==='appuye'&&p.weapon==='hammer')||p.u<.42)return
 const m=p.gaucher?A:B;p.body.updateWorldMatrix(true,false);vArme9.copy(m).applyMatrix4(p.body.matrixWorld);const bas=level(vArme9.x,vArme9.z)+assise9[p.weapon];if(vArme9.y<bas){vArme9.y=bas;m.copy(p.body.worldToLocal(vArme9))}
}}
const roule9=(p,W)=>{const z=p.weapons?.[p.weapon]?.rotation.z||0;if(abs(z)<.01)return W;const c=cos(z),s=sin(z),o=roule9.o?.length===W.length?roule9.o:roule9.o=new Float32Array(W.length);for(let i=0;i<W.length;i+=3){o[i]=W[i]*c-W[i+1]*s;o[i+1]=W[i]*s+W[i+1]*c;o[i+2]=W[i+2]}return o}
function bouts9(g){
 const P=g.attributes.position,D=g.attributes.dye,L=[];for(const [z0,z1] of [[-9,-1.2],[-1.2,-.88],[-.88,-.7],[-.7,-.1],[.1,9]])for(let k=0;k<12;k++){const c=cos(k*PI/6),s=sin(k*PI/6);let best=null,m=-9;for(let i=0;i<P.count;i++){const z=P.getZ(i);if(z<z0||z>z1||D.getZ(i)>1.5)continue;const v=P.getX(i)*c+P.getY(i)*s-(z0<-2?z*.02:0);if(v>m){m=v;best=i}}if(best!==null&&!L.includes(best))L.push(best)}
 return new Float32Array(L.flatMap(i=>[P.getX(i),P.getY(i),P.getZ(i)]))
}
function decoller9(p,m){
 const B=m.geometry.userData.bouts??=bouts9(m.geometry);if(!B.length)return
 for(let tour=0;tour<3;tour++){
  if(tour&&m.parent.parent===p.sword){p.sword.updateWorldMatrix(false,false);m.parent.updateWorldMatrix(false,false);m.updateWorldMatrix(false,false)}else m.updateWorldMatrix(true,false)
  const E=m.matrixWorld.elements;let bas=1e9,ou=0;for(let i=0;i<B.length;i+=3){const y=E[1]*B[i]+E[5]*B[i+1]+E[9]*B[i+2]+E[13];if(y<bas){bas=y;ou=i}}
  const X=E[0]*B[ou]+E[4]*B[ou+1]+E[8]*B[ou+2]+E[12],Z=E[2]*B[ou]+E[6]*B[ou+1]+E[10]*B[ou+2]+E[14],manque=level(X,Z)-morsure9-bas;if(manque<.002||manque>.8)return
  vPointe9.setFromMatrixPosition(p.sword.matrixWorld);const dx=X-vPointe9.x,dz=Z-vPointe9.z,L=hypot(dx,dz);if(L<.25)return
  vArme9.set(-dz/L,0,dx/L);qArme9.setFromAxisAngle(vArme9,Math.asin(clamp(manque/L,0,.7)));p.sword.parent.getWorldQuaternion(qMain9);p.sword.quaternion.premultiply(qMain9.clone().invert().multiply(qArme9).multiply(qMain9))
 }
}
function pendre9(u,q,vite,d=1,garde=null){
 vArme9.set(0,-1,0).add(brise9);if(vite)vArme9.addScaledVector(vite,-.42);vArme9.applyQuaternion(qArme9.copy(q).invert());vArme9.z=clamp(vArme9.z,-.6,.6);if(hypot(vArme9.x,vArme9.y)<.12)vArme9.x+=.12;vArme9.normalize()
 if(garde){garde.lerp(vArme9,1-Math.exp(-d*13)).normalize();vArme9.copy(garde)}u.fanion.value.set(vArme9.x,vArme9.y,vArme9.z,.35+min(1.3,vite?vite.length()*.16:0))
}
function brandir(p,d){
 const u=p.cloak?.userData,w=p.weapons?.[p.weapon];if(!u?.trempe)return
 pouls9.value=t;const e=p.brandi9??={roul:0,F:V(1,0,0),v:V(),ou:V(),neuf:true},z=u.trempe.value
 if(w){const but=p.sword.parent===world?0:roulis9(p);e.roul=p.weapon in seule9?mix(e.roul,but,1-Math.exp(-d*17)):but;w.rotation.z=e.roul;if(p.sword.visible&&!p.light&&(p.k||p.v>.05)&&w.children[0].geometry!==creuse9)decoller9(p,w.children[0])}
 z.z=mix(z.z,p.k==='hit'&&p.geste==='appuye'&&p.u<.6?.3+.7*(p.charge||0):0,min(1,d*13));z.y=gore?p.filSang||0:0
 if(p.weapon==='spear'&&p.sword.visible&&p.sword.parent!==world){
  p.sword.updateWorldMatrix(true,false);vPointe9.set(0,0,-1.25).applyMatrix4(p.sword.matrixWorld);if(e.neuf||d<1e-4||vPointe9.distanceToSquared(e.ou)>4)e.v.set(0,0,0);else e.v.lerp(vArme9.subVectors(vPointe9,e.ou).divideScalar(d).clampLength(0,11),1-Math.exp(-d*15))
  e.ou.copy(vPointe9);e.neuf=false;pendre9(u,p.sword.getWorldQuaternion(qArme9.clone()),e.v,d,e.F)
 }else{e.neuf=true;u.fanion.value.set(1,-.1,0,.12)}
}
function remanier(p){
 if(R.software||!p?.weapons)return
 const w=p.weapons[p.weapon],m=w?.children[0];if(m){const f=facon9(p,p.weapon),cle='arme'+p.weapon+(f&&'-'+f);if(w.userData.forme!==cle){m.geometry=stock(cle,()=>forgeWeapon(p.weapon,f),p.light);w.userData.forme=cle}}
 const h=p.sheath?.children[0],f=facon9(p,'sword'),cle='poignee'+(f&&'-'+f);if(h&&(p.poignee9||'poignee')!==cle){h.geometry=stock(cle,()=>poignee9(f),p.light);p.poignee9=cle}
}
if(!R.software){
 const prendre=equip,vetir=dress,devetir=undress;equip=function(p,type){prendre(p,type);remanier(p)};dress=function(p,look){vetir(p,look);remanier(p)};undress=function(p){devetir(p);remanier(p)}
 for(const p of tousLesChevaliers())remanier(p)
}
{const bouger=animate;animate=function(p,d){bouger(p,d);brandir(p,d)}}
listeners.push((name,e)=>{
 if(name==='hit'&&e.kind==='hit'&&e.q&&(blades.has(e.q.weapon)||e.q.weapon==='spear'))e.q.filSang=min(.75,(e.q.filSang||0)+(e.spot?.nu?.3:.12))
 if(name==='mend')e.p.filSang=0
 if(name==='round')for(const p of fighters)p.filSang=0
})
const teintes9=[0x9fb2cc,0x46557a,0xd9962f,0xf2c65c,0x1f4d9c,0xf6ead0,0x5a2f2a,0x3a3f55,0x211c31,0xd6e6f8,0x285ce1,0xb52a2a,0xd2ad74,0x7a4d2c,0xe6f0fa,0xa9c2de,0xf7c9a0,0x1742bc,0xf1ece0],exposees9=new Map()
function exposer9(M,type,{facon='',fin=.36,teintes={}}={}){
 const cle=(type.name||type)+'-'+facon+fin;let E=exposees9.get(cle);if(!E){const f0=fineness;fineness=.8*fin;if(typeof type==='function'){E=new Enclume();type(E,hue)}else E=forgeWeapon(type,facon);E.ombrer(1.1);fineness=f0;exposees9.set(cle,E)}
 const n=M.n;for(let i=0;i<E.n;i++){const j=i*3,r=E.K[j];M.color(teintes[r]??teintes9[r]);M.vert(E.P[j],E.P[j+1],E.P[j+2],E.N[j],E.N[j+1],E.N[j+2],E.P[j],E.P[j+2],0,0,0,E.K[j+1])}for(let k=0;k<E.idx.length;k+=3)M.tri(n+E.idx[k],n+E.idx[k+1],n+E.idx[k+2]);return M
}
function hallebarde9(M,h){
 M.bras(u=>[0,mix(.945,-1.2,u),.021,.021],1,8,h.wood);M.fut([[.86,.026],[.87,.032],[.93,.03],[.955,.012]],8,h.trim,{vif:true});for(const s of [-1,1])M.pave(0,s*.021,-.78,.018,.012,.3,.004,h.trim)
 M.fut([[-.9,.03],[-.915,.045],[-1.13,.045],[-1.145,.03]],8,h.trim,{vif:true});taillant9(M,-1,[[.03,-1.12],[.1,-1.1],[.26,-1.2]],[[.03,-.93],[.15,-.95],[.25,-.8]],.055,{mince:.5,nu:14,bande:orne9.plat})
 M.bras(u=>[.03+.17*u,-1.03+.09*u*u,.04*(1-u)**.8+.002,.02*(1-u)+.002],5,4,h.edge,{pans:true});M.lame(-1.14,-1.56,u=>.042*(u<.2?mix(.5,1,u/.2):(1-u)/.8),u=>.016*(1-u*.6),{gorge:[0,1,0,0],arete:.4,crans:[0,.2,.5,.8,1]})
 M.fut([[-.88,.03],[-.86,.05],[-.77,.062],[-.72,.04]],9,h.plumeB);M.virole(-.89,.03,.022,h.brass,{h:.008})
}
if(typeof outils==='object')outils.hallebarde=(M,on)=>{on(3);M.at(HX+.02,HY,-.03,-PI/2,()=>exposer9(M,hallebarde9,{fin:.8}),{rx:PI/2})}
//@@ contacts.js
'use strict'
const touche={on:true,vue:true,ecu:.012,corps:.05,jeu:.2}
const poids9={hands:.34,spear:.55,sword:.62,sun:.72,axe:1,hammer:1.35}
const poidsDe=(q,kind)=>kind==='kick'?.95:kind==='rush'?1.2:(poids9[q.weapon]||.6)*(q.k==='hit'&&q.geste?q.geste==='appuye'?1.25+.5*(q.charge||0):q.geste==='plongeant'?1.25:1.08:1)
const moules=new WeakMap(),moule=(g,faire)=>{let o=moules.get(g);if(!o)moules.set(g,o=faire(g));return o}
const faceDe=g=>moule(g,()=>{
 const N=48,W=.74,z=new Float32Array(N*N).fill(9),P=g.attributes.position.array,I=g.index?g.index.array:null,q=(N-1)/(2*W),n=I?I.length:P.length/3
 for(let i=0;i<n;i+=3){
  const a=(I?I[i]:i)*3,b=(I?I[i+1]:i+1)*3,c=(I?I[i+2]:i+2)*3,ax=P[a],ay=P[a+1],bx=P[b]-ax,by=P[b+1]-ay,cx=P[c]-ax,cy=P[c+1]-ay,D=bx*cy-cx*by;if(abs(D)<1e-9)continue
  const i0=max(0,Math.ceil((min(0,bx,cx)+ax+W)*q-.5)),i1=min(N-1,Math.floor((max(0,bx,cx)+ax+W)*q+.5)),j0=max(0,Math.ceil((min(0,by,cy)+ay+W)*q-.5)),j1=min(N-1,Math.floor((max(0,by,cy)+ay+W)*q+.5))
  for(let j=j0;j<=j1;j++)for(let k=i0;k<=i1;k++){const x=k/q-W-ax,y=j/q-W-ay,u=(x*cy-cx*y)/D,v=(bx*y-x*by)/D;if(u<-.04||v<-.04||u+v>1.04)continue;const h=P[a+2]+u*(P[b+2]-P[a+2])+v*(P[c+2]-P[a+2]);if(h<z[j*N+k])z[j*N+k]=h}
 }
 return {N,W,z,q}
})
const lireFace=(F,x,y)=>{const i=Math.round((x+F.W)*F.q),j=Math.round((y+F.W)*F.q);return i<0||j<0||i>=F.N||j>=F.N?9:F.z[j*F.N+i]}
const TA=28,TB=14
function toursDe(g,parOs){
 return moule(g,()=>{
  const P=g.attributes.position.array,J=parOs?g.attributes.skinIndex:null,D=g.attributes.dye,M=new Map(),os=i=>J?J.getX(i):0,n=P.length/3,mou=i=>D&&(D.getX(i)===hue.lining||D.getX(i)===hue.plumeA||D.getX(i)===hue.plumeB||D.getX(i)===hue.crin||!J&&D.getZ(i)>.006&&D.getZ(i)<.4)
  for(let i=0;i<n;i++){if(mou(i))continue;const k=os(i),y=P[i*3+1];let f=M.get(k);if(!f)M.set(k,f={y0:9,y1:-9,max:0,r:new Float32Array(TA*TB)});f.y0=min(f.y0,y);f.y1=max(f.y1,y)}
  for(let i=0;i<n;i++){if(mou(i))continue;const f=M.get(os(i)),x=P[i*3],z=P[i*3+2],a=Math.floor((atan2(x,-z)/tau+1)*TA)%TA,b=min(TB-1,Math.floor((P[i*3+1]-f.y0)/(f.y1-f.y0+1e-6)*TB)),r=hypot(x,z),c=b*TA+a;if(r>f.r[c])f.r[c]=r;if(r>f.max)f.max=r}
  for(const f of M.values()){const s=f.r.slice();for(let b=0;b<TB;b++)for(let a=0;a<TA;a++)if(!s[b*TA+a]){let m=0;for(let k=1;k<7&&!m;k++)m=max(s[b*TA+(a+k)%TA],s[b*TA+(a+TA-k)%TA]);if(!m)for(let k=1;k<TB&&!m;k++)m=max(s[max(0,b-k)*TA+a],s[min(TB-1,b+k)*TA+a]);f.r[b*TA+a]=m}}
  return M
 })
}
function piecesDe(p){
 const s=p.suit?.isSkinnedMesh?p.suit.geometry.userData.pleine9||p.suit.geometry:null,h=p.worn?.heaume?.m.geometry,cle=(s?s.uuid:'x')+(h?h.uuid:'');if(p.pieces9?.cle===cle)return p.pieces9.L
 const L=[];if(s)for(const [os,f] of toursDe(s,true)){if(os<boned&&f.max>.02)L.push({o:p.bones[os],f,os,inv:new T.Matrix4(),k:1})}
 else (p.suitParts||[]).forEach((m,os)=>{const f=m.geometry.attributes.position.count?toursDe(m.geometry,false).get(0):null;if(f&&f.max>.02)L.push({o:p.bones[os],f,os,inv:new T.Matrix4(),k:1})})
 if(h){const f=toursDe(h,false).get(0);if(f)L.push({o:p.head,f,os:20,inv:new T.Matrix4(),k:1})}
 p.pieces9={cle,L};return L
}
const pointsDe=g=>moule(g,()=>{
 const P=g.attributes.position.array,D=g.attributes.dye,S=new Map(),mou=new Set([hue.cloth,hue.lining,hue.camp,hue.lin,hue.plumeA]);let bout=null
 for(let i=0;i<P.length/3;i++){
  const x=P[i*3],y=P[i*3+1],z=P[i*3+2];if(z>-.24||D&&mou.has(D.getX(i))&&hypot(x,y)>.06)continue
  if(!bout||z<bout[2])bout=[x,y,z];const k=Math.round(-z/.065);let s=S.get(k);if(!s)S.set(k,s=[[x,y,z],[x,y,z],[x,y,z],[x,y,z]])
  if(x<s[0][0])s[0]=[x,y,z];if(x>s[1][0])s[1]=[x,y,z];if(y<s[2][1])s[2]=[x,y,z];if(y>s[3][1])s[3]=[x,y,z]
 }
 const L=[];let long=.3;for(const [,s] of S){L.push(s[0],s[1]);if(s[3][1]-s[2][1]>.09)L.push(s[2],s[3]);if(max(s[1][0]-s[0][0],s[3][1]-s[2][1])>.088)long=max(long,-s[0][2],-s[1][2],-s[2][2],-s[3][2])}
 if(bout)L.push(bout);return {W:new Float32Array(L.flat()),n:L.length,long,bout:bout?-bout[2]:.3}
})
const tournee9={W:null,n:0,long:0,bout:0}
const armeDe=p=>{
 if(p.weapon==='hands'||!p.weapons?.[p.weapon])return null
 const o=pointsDe(p.weapons[p.weapon].children[0].geometry),W=typeof roule9==='function'?roule9(p,o.W):o.W;return W===o.W?o:Object.assign(tournee9,{W,n:o.n,long:o.long,bout:o.bout})
}
const longueur=w=>w==='hands'?0:pointsDe(a.weapons[w].children[0].geometry).long
{
 const manque=g=>g?.attributes?.position&&!moules.has(g)
 const suivante=()=>{for(const p of fighters){if(p.absent||p.light)continue
  const e=p.worn?.ecu?.m.geometry,h=p.worn?.heaume?.m.geometry,s=p.suit?.isSkinnedMesh?p.suit.geometry.userData.pleine9||p.suit.geometry:null,w=p.weapon!=='hands'&&p.weapons?.[p.weapon]?.children[0]?.geometry
  if(manque(e))return ()=>faceDe(e);if(manque(w))return ()=>pointsDe(w);if(manque(h))return ()=>toursDe(h,false);if(manque(s))return ()=>toursDe(s,true)}return null}
 touche.devancer=()=>{const f=suivante();f?.();return !!f}
 listeners.push(name=>{if(name==='draw'&&!roam?.active&&touche.vue&&!a.k&&!b.k&&!R.software&&figurines.pret&&!(typeof stage==='object'&&stage?.t<.12)&&suivante()&&(typeof aisance!=='object'||aisance.place(touche)))touche.devancer()})
}
let racine9=null
const cible9={q:null,ecu:null,leve:false,iE:new T.Matrix4(),L:[],hx:0,hy:0,hz:0},touche9={d:0,quoi:'',os:0,P:V(),N:V(),l:V(),i:0},ta=V(),tb=V(),tc=V(),qa=new T.Quaternion(),qb=new T.Quaternion(),qc=new T.Quaternion(),mat9=new T.Matrix4(),un9=V(1,1,1)
function cibler(q){
 const c=cible9;c.q=q;if(vif14.on){q.body.updateWorldMatrix(true,false);for(const l of q.legs)l.leg.updateWorldMatrix(false,false);q.shield.updateWorldMatrix(true,false)}else q.root.updateMatrixWorld(true);c.leve=q.block>.45&&q.guarding||q.agonie?.bloc>.45;c.ecu=q.shield.visible&&q.worn?.ecu?faceDe(q.worn.ecu.m.geometry):null;if(c.ecu)c.iE.copy(q.shield.matrixWorld).invert()
 c.L=piecesDe(q);const nu=q.outfit!=='armure';for(const o of c.L){if(o.o!==q.body)o.o.updateWorldMatrix(false,false);o.inv.copy(o.o.matrixWorld).invert();o.k=nu?.88:1;const e=o.o.matrixWorld.elements;o.sy=hypot(e[4],e[5],e[6])||1}
 entourer14(c.L)
}
let boules15=new Float64Array(0)
function entourer14(L){
 if(boules15.length<L.length*4)boules15=new Float64Array(L.length*4)
 for(let k=0;k<L.length;k++){
  const o=L[k],f=o.f,e=o.o.matrixWorld.elements,m=(f.y0+f.y1)/2,h=(f.y1-f.y0)/2+.001,r=f.max*o.k+.001,x=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],y=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],z=e[8]*e[8]+e[9]*e[9]+e[10]*e[10]
  const biais=abs(e[0]*e[4]+e[1]*e[5]+e[2]*e[6])+abs(e[0]*e[8]+e[1]*e[9]+e[2]*e[10])+abs(e[4]*e[8]+e[5]*e[9]+e[6]*e[10]),j=k*4
  boules15[j]=e[4]*m+e[12];boules15[j+1]=e[5]*m+e[13];boules15[j+2]=e[6]*m+e[14];boules15[j+3]=!vif14.on?1e9:biais<1e-3?r*r*max(x,z)+h*h*y+1e-4:2*(r*r*(x+z)+h*h*y)+1e-4}
}
function percer(W,n,H,Q,avecEcu,r=touche9){
 const c=cible9,q=c.q;r.d=-1;r.quoi='';let mx=0,my=0,mz=0;if(avecEcu&&c.ecu){ta.copy(racine9||H).applyMatrix4(c.iE);mx=ta.x;my=ta.y;mz=ta.z}
 for(let i=0;i<n;i++){
  tb.set(W[i*3],W[i*3+1],W[i*3+2]).applyQuaternion(Q).add(H);const dx=tb.x-q.x,dz=tb.z-q.z;if(dx*dx+dz*dz>1.7)continue
  if(avecEcu&&c.ecu){
   ta.copy(tb).applyMatrix4(c.iE);const f=lireFace(c.ecu,ta.x,ta.y),d=ta.z-f
   if(f<8&&d>0&&d<.8){const fm=min(-.02,f),k=(fm-mz)/(ta.z-mz);if(mz<fm&&k>=0&&k<=1&&lireFace(c.ecu,mx+(ta.x-mx)*k,my+(ta.y-my)*k)<8&&d-touche.ecu>r.d){r.d=d-touche.ecu;r.quoi='ecu';r.P.copy(tb);r.l.set(ta.x,ta.y,f);r.i=i}}
  }
  const X=tb.x,Y=tb.y,Z=tb.z,B=boules15
  for(let k=0,j=0;k<c.L.length;k++,j+=4){
   const ex=X-B[j],ey=Y-B[j+1],ez=Z-B[j+2];if(ex*ex+ey*ey+ez*ez>B[j+3])continue
   const o=c.L[k],f=o.f;ta.copy(tb).applyMatrix4(o.inv);if(ta.y<f.y0||ta.y>f.y1)continue;const m=hypot(ta.x,ta.z);if(m>f.max*o.k)continue
   const a9=Math.floor((atan2(ta.x,-ta.z)/tau+1)*TA)%TA,b9=min(TB-1,Math.floor((ta.y-f.y0)/(f.y1-f.y0+1e-6)*TB)),R9=f.r[b9*TA+a9]*o.k,d=min(R9-m,(ta.y-f.y0)*o.sy+.02,(f.y1-ta.y)*o.sy+.02)-touche.corps
   if(d>r.d){r.d=d;r.quoi='corps';r.os=o.os;r.P.copy(tb);r.l.set(ta.x*R9/(m||1),ta.y,ta.z*R9/(m||1));r.i=i}
  }
 }
 return r.d
}
const poing9=new Float32Array([0,0,-.15,.1,0,-.05,-.1,0,-.05,0,.1,-.05,0,-.1,-.05]),pied9b=new Float32Array([0,-.1,-.24,.09,-.09,-.17,-.09,-.09,-.17,0,-.12,.02,0,.05,-.2])
const debut9=p=>p.k==='kick'?.2:p.geste?gestes[p.geste].at[0]-.16:.29
function heurter(p,quoi,u,F){
 const w=p.weapon,ecu=quoi==='ecu',g=p.geste,bois=ecu&&boisDe(other(p))
 p.heurt={acte:p.act,quoi,u,t:0,
  tient:ecu?(w==='axe'&&bois?.11:w==='hammer'?.07:.032):(w==='axe'?.085:w==='hammer'?.09:w==='hands'?.03:.055),
  recul:g==='tourbillon'?.1:(ecu?.1:.065)*(w==='hammer'?.8:1)*(p.geste==='appuye'?.7:1),vite:ecu?.085:.12,doux:ecu?13:11,rend:false,fin:0}
 return p.heurt
}
const boisDe=p=>!/^ecu-(rayon|rose|noir)/.test(p.worn?.ecu?.key||'')
const tendu=u=>ease((u-.2)/.19)-ease((u-.49)/.29)
function instant9(p,h){
 if(p.k==='kick')return p.u>h.u&&tendu(p.u)>=tendu(h.u)-.001?h.u:p.u
 if(h.t<h.tient)return h.u
 const s=min(1,(h.t-h.tient)/h.vite);if(s<1||h.t-h.tient<h.vite)return h.u-h.recul*(1-(1-s)*(1-s))
 return 1
}
{const bouger=animate;animate=function(p,d){
 const h=p.heurt;if(!h||h.acte!==p.act||p.k!=='hit'&&p.k!=='kick'){if(h)p.heurt=null;bouger(p,d);pivoter(p,d);return}
 h.t+=d;const u=p.u,v=instant9(p,h),e=p.elan9;if(v===1&&!h.rend&&p.k==='hit'){h.rend=true;if(e){e.cle=null}}
 p.u=v;bouger(p,d);p.u=u;if(h.rend&&e&&!h.lent){h.lent=true;e.v=h.doux}pivoter(p,d)
}}
function pivoter(p,d){
 const o=p.pivot9;if(!o)return
 for(const fin=coupe14();d>.00001;){const h=min(fin,d);d-=h;o.vx+=(-o.x*240-o.vx*15)*h;o.x=clamp(o.x+o.vx*h,-.7,.7);o.vy+=(-o.y*240-o.vy*15)*h;o.y=clamp(o.y+o.vy*h,-.7,.7)}
 p.shield.rotation.x+=o.x;p.shield.rotation.y+=o.y;if(abs(o.x)+abs(o.y)+abs(o.vx)*.05+abs(o.vy)*.05<.002)p.pivot9=null
}
const main9=p=>p.hands[p.gaucher?0:1],replier=(p,H)=>{
 const m=main9(p);ta.copy(H);p.body.worldToLocal(ta);poseArm(m,ta.clone(),.8,p.outfit!=='armure')
}
const H9=V(),Q9=new T.Quaternion(),Hl=V(),Ql=new T.Quaternion(),Hs=V(),Qs=new T.Quaternion(),Hr=V(),Qr=new T.Quaternion()
function arreter(p,q){
 const frappe=p.k==='hit',pied=p.k==='kick';if(!frappe&&!pied){p.libre9=null;return}
 if(frappe&&p.libre9&&!p.libre9.H)p.libre9=null
 if(!touche.on||p.light||q.k==='fall'||q.k==='lutte'||q.air||p.air||evading(q)||abs(p.floor-q.floor)>1.1||dist(p,q)>4.3){p.libre9=null;return}
 cibler(q)
 if(pied){arreterPied(p,q);return}
 const arme=p.sword.visible?armeDe(p):null,h=p.heurt?.acte===p.act?p.heurt:null;if(!arme){arreterPoings(p,q,h);return}
 const hand=main9(p).hand,W=arme.W,n=arme.n;p.sword.updateWorldMatrix(true,false);H9.setFromMatrixPosition(hand.matrixWorld);p.sword.matrixWorld.decompose(ta,Q9,tb);p.root.matrixWorld.decompose(ta,Qr,tb);Qr.invert()
 if(cible9.ecu&&!cible9.leve)accrocher(p,q,W,n,H9,Q9)
 const avecEcu=!!cible9.ecu,x=percer(W,n,H9,Q9,avecEcu),l=p.libre9??={H:V(),Q:new T.Quaternion(),u:0,bon:false}
 if(x<=0){Hr.copy(H9);p.root.worldToLocal(Hr);l.H.copy(Hr);l.Q.copy(Qr).multiply(Q9);l.u=h?h.u:p.u;l.bon=true;return}
 const tape=p.u>debut9(p)
 let s=1,reste=1;if(l.bon){
  Hl.copy(l.H);p.root.localToWorld(Hl);p.root.getWorldQuaternion(Ql).multiply(l.Q)
  const essai=k=>{Hs.copy(H9).lerp(Hl,k);Qs.copy(Q9).slerp(Ql,k);return percer(W,n,Hs,Qs,avecEcu)}
  reste=essai(1);if(reste<=0){let bas=0,haut=1;for(let i=0;i<6;i++){const m=(bas+haut)/2;if(essai(m)>0)bas=m;else haut=m}s=haut;reste=essai(s)}
 }else{Hs.copy(H9);Qs.copy(Q9)}
 if(reste>0){
  const w=angle(p,q),bx=sin(w),bz=cos(w);let bas=0,haut=.7;ta.copy(Hs);const H0=ta.clone(),essai=k=>{Hs.set(H0.x+bx*k,H0.y-.12*k,H0.z+bz*k);return percer(W,n,Hs,Qs,avecEcu)}
  if(essai(haut)<=0){for(let i=0;i<6;i++){const m=(bas+haut)/2;if(essai(m)>0)bas=m;else haut=m}essai(haut)}
 }
 percer(W,n,H9,Q9,avecEcu)
 if(tape&&!h){const t9=heurter(p,touche9.quoi,l.bon?mix(p.u,l.u,s):p.u);t9.os=touche9.os;t9.l=touche9.l.clone();t9.P=touche9.P.clone();signal('touche',{p,q,quoi:touche9.quoi})}
 else if(h){(h.P??=V()).copy(touche9.P);(h.l??=V()).copy(touche9.l);h.os=touche9.os}
 if(Hs.distanceToSquared(H9)>1e-7)replier(p,Hs)
 hand.updateWorldMatrix(true,false);p.sword.quaternion.copy(hand.getWorldQuaternion(qa).invert()).multiply(Qs);p.lame?.set(0,0,-1).applyQuaternion(Qs)
 const e=p.elan9;if(e){e.q.copy(p.sword.quaternion);const i=p.gaucher?9:12,v=hand.position;e.fin[i]=v.x;e.fin[i+1]=v.y;e.fin[i+2]=v.z}
 if(!R.software&&figurines.pret)tenir(p,0)
}
function accrocher(p,q,W,n,H,Q){
 const c=cible9;enfonce9(W,n,H,Q);if(touche9.d<=0)return
 const w=angle(p,q),G=q.hands.find(m=>m.hand===q.shield.parent);if(!G)return
 const av=p.libre9?.bon,vx=tc.set(0,0,0);if(av){Hl.copy(p.libre9.H);p.root.localToWorld(Hl);p.root.getWorldQuaternion(Ql).multiply(p.libre9.Q);const i=touche9.i*3;vx.set(W[i],W[i+1],W[i+2]).applyQuaternion(Ql).add(Hl).sub(touche9.P).negate()}
 vx.y*=.3;if(vx.lengthSq()<1e-5)vx.set(-sin(w),0,-cos(w));vx.normalize();vx.x-=.35*sin(w);vx.z-=.35*cos(w);vx.normalize()
 const E0=c.iE.clone(),essai=k=>{c.iE.copy(E0).multiply(mat9.makeTranslation(-vx.x*k,-vx.y*k,-vx.z*k));enfonce9(W,n,H,Q);return touche9.d};const P0=touche9.P.clone(),l0=touche9.l.clone()
 let bas=0,haut=touche.jeu;if(essai(haut)>0);else for(let i=0;i<5;i++){const m=(bas+haut)/2;if(essai(m)>0)bas=m;else haut=m}
 const e=q.accroc9;if(!e||e.acte!==p.act){q.accroc9={acte:p.act,x:0};const F=poidsDe(p,'hit');fight.accroc?.(p,q,P0,l0,F);(q.pivot9??={x:0,y:0,vx:0,vy:0}).vy+=9*F*clamp(l0.x*3,-1,1);q.pivot9.vx-=7*F*clamp(l0.y*3,-1,1)}
 G.hand.getWorldPosition(ta).addScaledVector(vx,haut);q.body.worldToLocal(ta);const t9=ta.clone(),o=q.choc?.brasG;poseArm(G,t9,.4,q.outfit!=='armure');q.shield.updateWorldMatrix(true,true);c.iE.copy(q.shield.matrixWorld).invert()
 if(q.elan9){const i=q.gaucher?12:9,v=G.hand.position;q.elan9.fin[i]=v.x;q.elan9.fin[i+1]=v.y;q.elan9.fin[i+2]=v.z}
 if(o&&haut>q.accroc9.x){tb.copy(vx).transformDirection(mat9.copy(q.body.matrixWorld).invert());const k=(haut-q.accroc9.x)*9;pousser(o,tb.x*k,tb.y*k,tb.z*k);q.accroc9.x=haut}
 if(!R.software&&figurines.pret)tenir(q,0)
}
function enfonce9(W,n,H,Q){
 const c=cible9,r=touche9;r.d=-1;ta.copy(H).applyMatrix4(c.iE);const mx=ta.x,my=ta.y,mz=ta.z
 for(let i=0;i<n;i++){
  tb.set(W[i*3],W[i*3+1],W[i*3+2]).applyQuaternion(Q).add(H);ta.copy(tb).applyMatrix4(c.iE);const f=lireFace(c.ecu,ta.x,ta.y),d=ta.z-f;if(f>8||d<=0||d>.8)continue
  const fm=min(-.02,f),k=(fm-mz)/(ta.z-mz);if(mz>=fm||k<0||k>1||lireFace(c.ecu,mx+(ta.x-mx)*k,my+(ta.y-my)*k)>8)continue
  if(d-touche.ecu>r.d){r.d=d-touche.ecu;r.P.copy(tb);r.l.set(ta.x,ta.y,f);r.i=i}
 }
 return r.d
}
const epaule9=V()
function arreterPoings(p,q,h){
 const w=angle(p,q);let marque=false;p.root.getWorldQuaternion(Qs)
 for(const m of p.hands){
  if(m.perdu)continue;m.hand.getWorldPosition(H9);racine9=m.shoulder.getWorldPosition(epaule9);const x=percer(poing9,5,H9,Qs,!!cible9.ecu);if(x<=0){racine9=null;continue}
  if(!marque&&!h&&p.u>debut9(p)){marque=true;const t9=heurter(p,touche9.quoi,p.u);t9.P=touche9.P.clone();t9.l=touche9.l.clone();t9.os=touche9.os;signal('touche',{p,q,quoi:touche9.quoi})}
  let bas=0,haut=.6;const H0=H9.clone(),essai=k=>{Hs.set(H0.x+sin(w)*k,H0.y,H0.z+cos(w)*k);return percer(poing9,5,Hs,Qs,!!cible9.ecu)}
  if(essai(haut)<=0)for(let i=0;i<5;i++){const k=(bas+haut)/2;if(essai(k)>0)bas=k;else haut=k}essai(haut);racine9=null;ta.copy(Hs);p.body.worldToLocal(ta);poseArm(m,ta.clone(),.8,p.outfit!=='armure')
 }
}
function arreterPied(p,q){
 const l=p.legs[1],h=p.heurt?.acte===p.act?p.heurt:null;l.foot.getWorldPosition(H9);p.root.getWorldQuaternion(Qs);racine9=l.leg.getWorldPosition(epaule9);const x=percer(pied9b,5,H9,Qs,!!cible9.ecu),lib=p.libre9??={u:0,bon:false};racine9=null
 if(x<=0){if(!h){lib.u=p.u;lib.bon=true;lib.x=x}return}
 if(!h&&p.u>.2&&p.u<.5){const t9=heurter(p,touche9.quoi,lib.bon?max(.2,lib.u):p.u);t9.P=touche9.P.clone();t9.l=touche9.l.clone();t9.os=touche9.os;signal('touche',{p,q,quoi:touche9.quoi})}
 else if(h){const w=angle(p,q),k=min(.3,x+touche.ecu);p.rig.position.z+=k*cos(w-p.h)}
}
listeners.push((name,e)=>{
 if(name==='tick'&&!roam?.active){if(touche.vue){if(melee.actif)melee.arreter(arreter);else{arreter(a,b);arreter(b,a)}}for(const p of fighters)if(p.accroc9&&other(p).act!==p.accroc9.acte)p.accroc9=null}
 else if(name==='round'||name==='town')for(const p of fighters)p.heurt=p.libre9=p.accroc9=p.pivot9=p.pousse9=null
})

function presDe(p,q){
 const A=q.sword.visible&&armeDe(q);if(!A||q.k!=='hit')return null
 let best=null,d=1.1;q.sword.updateWorldMatrix(true,false);for(let i=0;i<A.n;i++){tb.set(A.W[i*3],A.W[i*3+1],A.W[i*3+2]).applyMatrix4(q.sword.matrixWorld);const y=tb.y-p.floor,m=hypot(tb.x-p.x,tb.z-p.z);if(y>.15&&y<2.2&&m<d){d=m;(best??=V()).copy(tb)}}
 if(best&&d>.4){const k=.4/d;best.x=mix(p.x,best.x,k);best.z=mix(p.z,best.z,k)}return best
}
const inv9e=new T.Matrix4(),td=V()
function bordEcu9(p,q){
 const A=q.sword.visible&&q.k==='hit'&&armeDe(q),F=p.worn?.ecu?faceDe(p.worn.ecu.m.geometry):null;if(!A||!F)return null
 q.sword.updateWorldMatrix(true,false);p.shield.updateWorldMatrix(true,false);inv9e.copy(p.shield.matrixWorld).invert();let d=.75,vu=false
 for(let i=0;i<A.n;i++){
  ta.set(A.W[i*3],A.W[i*3+1],A.W[i*3+2]).applyMatrix4(q.sword.matrixWorld).applyMatrix4(inv9e)
  for(let k=1;k>0;k-=.04){const f=lireFace(F,ta.x*k,ta.y*k);if(f>8)continue;const m=hypot(ta.x*(1-k),ta.y*(1-k),ta.z-f);if(m<d){d=m;vu=true;td.set(ta.x*k,ta.y*k,f-.03)}break}
 }
 return vu?p.shield.localToWorld(td):null
}
function pointTouche(p,q,kind,spot){
 const h=q.heurt;if(h&&h.acte===q.act&&h.P&&h.P.distanceTo(tc.set(p.x,p.floor+1.1,p.z))<1.5)return h.P
 if(!spot&&p.shield.visible&&hasShield(p))return kind==='hit'&&bordEcu9(p,q)||p.shield.localToWorld(tc.set(0,0,-.12))
 const pres=kind==='hit'?presDe(p,q):null;if(pres&&abs(pres.y-p.floor-(spot?.y??1.2))<.6)return pres
 const w=angle(p,q),y=kind==='kick'?1:spot?.y??1.2;return tc.set(p.x-.36*sin(w),p.floor+y,p.z-.36*cos(w))
}
fight.eclat=(p,q,kind,h,spot=null)=>{
 if(!touche.on||kind==='rush'||kind==='shove'||kind==='onde'||kind==='slam'||kind==='barrel')return false
 const P=pointTouche(p,q,kind,spot),F=poidsDe(q,kind),fx=spot?spot.fx:'block',ici={x:P.x-.36*sin(h),z:P.z-.36*cos(h),floor:P.y-1.26};(p.touche9??=V()).copy(P);p.toucheA=t
 if(fx==='mild'&&!R.software&&typeof fumees==='object'&&fumees.chair){fumees.chair(P.x,P.y,P.z,h,{f:F,tete:spot.z==='tete'});return true}
 if(R.software||typeof fumees!=='object'||!fumees.etincelles||fx!=='block'){burst(ici,h,fx);return true}
 const bois=!spot&&hasShield(p)&&boisDe(p),fer=kind!=='kick'&&q.weapon!=='hands',y=P.y
 fumees.eclair(P.x,y,P.z,(fer?.3:.2)+.2*F,.13);if(fer)fumees.etincelles(P.x,y,P.z,h+PI,{n:Math.round((bois?5:9)+7*F),v:2.6+2*F,taille:.015+.006*F,ouvert:4.4})
 if(bois&&(F>.5||kind==='kick'))fumees.eclats(P.x,y,P.z,h+PI,{n:Math.round(2+7*F*(q.weapon==='axe'?1.5:1)),v:1.3+1.1*F,taille:.035+.02*F,ouvert:3.6,sol:y-p.floor})
 return true
}
const glisser9=(p,h,metres)=>{if(wire&&p===b||p.k==='fall'||p.air)return;const o=p.pousse9;if(o&&o.v>.2){const x=sin(o.h)*o.v+sin(h)*metres*9,z=cos(o.h)*o.v+cos(h)*metres*9;p.pousse9={h:atan2(x,z),v:min(1.5,hypot(x,z))}}else p.pousse9={h,v:metres*9}}
const glissades9=()=>{for(const p of fighters){const o=p.pousse9;if(!o)continue;if(p.air||p.k==='fall'||p.k==='hold'||p.k==='held'){p.pousse9=null;continue}move(p,o.h,o.v*pas99);o.v*=Math.exp(-9*pas99);if(o.v<.05)p.pousse9=null}}
{const separer=contacts;contacts=function(){glissades9();separer()}}
let pas99=1/90;{const avant=step;step=function(d){pas99=d;avant(d)}}
listeners.push((name,e)=>{
 if(!touche.on||name!=='guard'&&name!=='hit'&&name!=='parry')return
 if(name==='parry'){const {p,q}=e;glisser9(q,angle(q,p)+PI,.26);return}
 const {p,q,h,kind}=e;if(kind==='onde'||kind==='rush'||kind==='shove'||kind==='slam'||kind==='barrel'||kind==='lutte'||kind==='sol')return
 if(q.k==='hit'&&kind==='hit'&&q.heurt?.acte!==q.act){const o=heurter(q,name==='guard'?'ecu':'corps',q.u);if(p.touche9&&p.toucheA===t)o.P=p.touche9.clone()}
 const F=poidsDe(q,kind),c=p.choc,d=q.choc,l=q.heurt?.acte===q.act?q.heurt.l:null
 if(d){const m=q.gaucher?d.brasG:d.brasD;pousser(m,.6*F,.8*F,2.1*F);pousser(d.buste,.8*F,(q.second?1:-1)*1.3*F,0);pousser(d.tete,1.1*F,0,.5*F)}
 if(name==='guard'){
  glisser9(p,h,.035+.085*F);glisser9(q,h+PI,.03+.05*F);hitStop=max(hitStop,.022+.02*F)
  if(c){pousser(c.brasG,.5*F,.5*F,2.6*F);pousser(c.buste,1.6*F,1.5*F,.4*F);pousser(c.bassin,0,-.5*F,.4*F);pousser(c.tete,-1.4*F,0,0)}
  if(l&&q.heurt.quoi==='ecu'){const o=p.pivot9??={x:0,y:0,vx:0,vy:0};o.vy+=11*F*clamp(l.x*2.4,-1,1);o.vx-=9*F*clamp(l.y*2.4,-1,1)}
  if(typeof jolt==='function')jolt(h,.22+.42*F)
 }else if(p.k!=='fall')glisser9(q,h+PI,.02+.03*F)
})
fight.accroc=(p,q,P,l,F)=>{if(R.software||typeof fumees!=='object'||!fumees.etincelles)return;const h=angle(p,q);fumees.etincelles(P.x,P.y,P.z,h,{n:Math.round(3+4*F),v:2.2,taille:.013,ouvert:2.6});foley(boisDe(q)?900:2600,boisDe(q)?260:900,.06,.1)}

const ploie={hammer:{d:.66,pas:1.25,plie:1},axe:{d:.5,pas:.8,plie:.6},brise:1.4,double:3,bout:28}
const lourd9=(q,kind)=>kind==='hit'&&q.k==='hit'&&q.geste==='appuye'&&!!ploie[q.weapon]
const raisonDeTomber=(p,spot,h)=>cos(p.h-h)>.25?'dos':spot?.z==='tete'&&spot.nu?'tete':t-(p.brise9??-99)<ploie.brise?'garde':p.hp<=ploie.bout||p.tenue<.2?'souffle':p.corps?.jambe?'jambe':t-(p.gros9??-99)<ploie.double?'double':''
fight.chancele=(p,q,kind,spot,h)=>{
 if(!touche.on||!lourd9(q,kind))return undefined
 const r=raisonDeTomber(p,spot,h);p.gros9=t;p.chute8=r;p.ploie9=r?null:{arme:q.weapon,force:.8+.45*(q.charge||0),sens:q.cote||1};if(!r)p.balance=min(p.balance,2.6);return !!r
}
fight.recule=(p,q,kind)=>{
 const o=p.ploie9;if(!o||!lourd9(q,kind)||p.k!=='hurt')return ''
 const m=ploie[o.arme];p.d=m.d;p.force=2*m.pas*o.force/m.d;o.trace=0;return p===a?'Repoussé !':'Il recule !'
}
{
 const ploye=p=>p.ploie9&&p.k==='hurt'?p.ploie9:null,cloche=(u,a,b,c,d)=>ease((u-a)/(b-a))-ease((u-c)/(d-c))
 const corps4=fight.corps;fight.corps=(p,d)=>{
  const o=corps4?.(p,d),s=ploye(p);if(!o||!s)return o
  const u=p.u,m=ploie[s.arme].plie*min(1.15,s.force),f=cloche(u,0,.13,.34,.78),r=cloche(u,.5,.72,.8,1)
  o.rx-=(1.02*f-.2*r)*m;o.pz+=.17*f*m;o.py-=.13*f*m;o.tx+=(.2*f-.3*r)*m;o.tz+=.16*sin(t*17)*f*m;o.rz+=.12*sin(t*13)*cloche(u,.12,.3,.6,.95)*m;o.ry+=s.sens*.3*f*m;return o
 }
 const bras4=fight.bras;fight.bras=(p,A,B)=>{
  bras4?.(p,A,B);const s=ploye(p);if(!s)return
  const u=p.u,m=ploie[s.arme].plie,f=cloche(u,0,.1,.3,.62),bat=cloche(u,.14,.3,.66,.96),w=t*21;A.z-=.36*f*m;B.z-=.34*f*m;A.y-=.05*f;B.y-=.02*f
  A.x-=.2*bat*m;A.y+=(.2+.26*sin(w))*bat*m;A.z+=.2*cos(w)*bat*m;B.x+=.2*bat*m;B.y+=(.22-.26*sin(w+.6))*bat*m;B.z+=.2*cos(w+.6)*bat*m
 }
 const pieds4=fight.pieds;fight.pieds=p=>{const s=ploye(p);return s&&p.u<.8?[-.09,-.3,.09,.12]:pieds4?.(p)||null}
 listeners.push((name,e)=>{
  if(name==='break')e.p.brise9=t
  else if(name==='round'||name==='town')for(const p of fighters)p.ploie9=p.gros9=p.brise9=null
  else if(name==='tick')for(const p of fighters){
   const s=p.ploie9;if(!s)continue;if(p.k!=='hurt'){p.ploie9=null;continue}if(p.u>.66||p.air)continue
   for(const l of p.legs){l.swing=null;l.px=mix(l.px,l.homeX,min(1,e.d*24));l.pz=mix(l.pz,l.homeZ,min(1,e.d*24))}
   s.trace-=e.d;if(s.trace>0)continue;s.trace=.035
   for(const l of p.legs){if(typeof mark==='function')mark(l.px,l.pz,p.dir,.17,.42);if(!R.software&&typeof fumees==='object')fumees.poussiere?.(l.px,p.floor,l.pz,{n:2,h:p.dir+PI,ouvert:1.6,v:1.5,taille:.3,force:.42,vie:.7,haut:.5})}
  }
 })
}
//@@ allonge.js
'use strict'
const allonge={on:true,fente:{hands:3.2,hammer:1.05,axe:1.25,sword:1.5,sun:1.55,spear:1.15},part:{hands:1,hammer:.5,axe:.62,sword:.78,sun:.78,spear:.6}}
fight.fente=p=>allonge.on?allonge.fente[p.weapon]:3.83
{const pas0=fight.step;fight.step=(p,u,d)=>pas0(p,u,d)*(allonge.on&&!p.held?allonge.part[p.weapon]:1)}
const longs9={"hands":0,"hammer":1.119,"axe":1.148,"sword":1.291,"sun":1.41,"spear":2.284},portees9={
 hands:{1:[0.474,[.352,1.52,2.17],[.369,1.85,2.41],[.387,1.85,2.41],[.404,1.88,2.41]],2:[0.492,[.352,1.47,2.06],[.369,1.86,2.41],[.387,1.9,2.56],[.404,1.94,2.56],[.422,2.02,2.56]],plongeant:[0.59,[.495,1.43,2.09],[.508,1.63,2.29],[.52,1.84,2.34]],'fauche+':[0.51,[.425,1.68,2],[.44,1.9,2.22]],'fauche-':[0.51,[.425,1.68,2],[.44,1.9,2.22]],'revers+':[0.54,[.455,1.67,2.27],[.47,1.72,2.27]],'revers-':[0.54,[.455,1.62,2.26],[.47,1.8,2.48]],appuye:[0.504,[.398,1.46,2.14],[.41,1.78,2.31],[.422,1.8,2.31],[.434,1.84,2.31]]},
 hammer:{1:[0.506,[.368,0,2.02],[.378,1.33,2.29],[.397,2,2.67],[.407,2.09,2.75],[.426,2.25,2.81],[.436,2.25,2.84]],2:[0.477,[.339,1.57,0],[.349,1.69,1.79],[.368,2.04,2.58],[.378,2.04,2.61],[.397,2.11,2.62],[.407,2.14,2.62]],plongeant:[0.602,[.484,1.8,0],[.491,2.25,0],[.505,2.56,2.92],[.512,2.59,2.98],[.525,2.59,3.08],[.532,2.59,3.13]],'fauche+':[0.563,[.476,1.92,2.24],[.484,2.08,2.4],[.493,2.11,2.43]],'fauche-':[0.546,[.46,1.85,2.17],[.468,1.98,2.3],[.476,2.11,2.43]],'revers+':[0.538,[.443,1.28,2.28],[.451,2.16,2.65],[.459,2.24,2.89],[.468,2.51,3.07]],'revers-':[0.538,[.434,1.65,0],[.443,2.14,2.56],[.451,2.4,2.96],[.459,2.43,3],[.468,2.47,3.03]],appuye:[0.509,[.426,1.79,0],[.433,2.26,2.82],[.439,2.32,2.82]]},
 axe:{1:[0.481,[.364,0,2.1],[.376,1.56,2.57],[.387,2.31,2.85],[.399,2.31,3],[.411,2.46,3.08]],2:[0.469,[.34,1.59,0],[.352,1.83,2.32],[.364,2.1,2.71],[.376,2.35,2.94],[.387,2.35,2.95],[.399,2.52,2.95]],plongeant:[0.607,[.488,2.07,0],[.496,2.54,2.68],[.504,2.66,3.01],[.521,2.72,3.21],[.529,2.72,3.28],[.537,2.72,3.31]],'fauche+':[0.559,[.479,2.24,2.56],[.489,2.24,2.56]],'fauche-':[0.549,[.46,1.79,2.11],[.469,2.04,2.36],[.479,2.33,2.65]],'revers+':[0.546,[.445,1.69,2.58],[.455,2.18,2.96],[.465,2.59,3.16],[.476,2.64,3.22]],'revers-':[0.525,[.435,1.83,0],[.445,2.36,2.88],[.455,2.51,3.13]],appuye:[0.62,[.376,1.98,2.71],[.415,2.2,2.75],[.462,2.2,2.75],[.501,2.2,2.75],[.548,2.2,2.75],[.587,2.57,3.12]]},
 sword:{1:[0.502,[.387,1.48,2.28],[.402,2.02,3.16],[.417,2.57,3.37],[.432,2.83,3.42]],2:[0.472,[.357,1.74,2.18],[.372,2.27,2.44],[.387,2.63,3.27],[.402,2.63,3.33]],plongeant:[0.615,[.493,1.95,2.07],[.503,2.5,2.38],[.513,2.59,2.54],[.524,2.74,3.05],[.534,2.75,3.3],[.545,2.75,3.38]],'fauche+':[0.566,[.484,2.1,2.42],[.496,2.49,2.81]],'fauche-':[0.554,[.471,2.18,2.5],[.484,2.37,2.69]],'revers+':[0.557,[.449,1.18,2.26],[.462,2.37,3.11],[.475,2.67,3.35],[.487,2.72,3.35]],'revers-':[0.532,[.449,2.3,2.4],[.462,2.68,3.27]],appuye:[0.526,[.347,1.54,1.98],[.367,2.09,2.5],[.387,2.38,3.11],[.417,2.86,3.48],[.437,2.98,3.57],[.456,3.11,3.57]]},
 sun:{1:[0.494,[.38,1.42,2.11],[.395,1.81,2.76],[.409,2.92,3.41],[.424,2.92,3.57]],2:[0.465,[.351,1.65,0],[.365,2.15,2.32],[.38,2.56,2.89],[.395,2.87,3.45]],plongeant:[0.616,[.494,2.14,2.16],[.504,2.55,2.43],[.515,2.67,2.65],[.525,2.81,3.18],[.535,2.83,3.39],[.546,2.83,3.46]],'fauche+':[0.57,[.487,2.48,2.8],[.5,2.57,2.89]],'fauche-':[0.557,[.475,2.36,2.68],[.487,2.53,2.85]],'revers+':[0.562,[.454,1.79,2.88],[.466,2.57,3.34],[.479,2.76,3.42],[.492,2.84,3.42]],'revers-':[0.536,[.441,1.76,2.15],[.454,2.57,3.12],[.466,2.72,3.38]],appuye:[0.528,[.351,1.71,2.14],[.37,2.25,2.68],[.39,2.52,3.26],[.419,2.95,3.56],[.439,3.07,3.65],[.458,3.2,3.65]]},
 spear:{1:[0.514,[.292,2.47,3.42],[.319,3.14,3.79],[.347,3.5,4.1],[.389,3.78,4.35],[.417,3.84,4.43],[.444,3.86,4.51]],2:[0.487,[.292,3.38,3.35],[.319,3.56,3.8],[.347,3.66,4.23],[.361,3.72,4.26],[.389,3.77,4.33],[.417,3.77,4.36]],plongeant:[0.62,[.372,1.12,2.32],[.411,1.12,2.32],[.46,2.29,3],[.499,3.19,3.91],[.548,3.73,4.32],[.587,3.87,4.32]],'fauche+':[0.568,[.486,3.12,3.44],[.498,3.44,3.76]],'fauche-':[0.556,[.475,3.05,3.37],[.486,3.38,3.7]],'revers+':[0.561,[.455,1.56,3.49],[.467,3.48,4.17],[.479,3.6,4.28],[.491,3.69,4.29]],'revers-':[0.537,[.443,1.87,0],[.455,3.44,3.77],[.467,3.63,4.29]],appuye:[0.533,[.287,1.74,2.41],[.324,1.83,2.54],[.361,2.83,3.27],[.389,3.38,4.11],[.426,3.87,4.47],[.463,4.12,4.53]]}}
for(const w in portees9)for(const k in portees9[w]){const L=portees9[w][k];L.fin=L.shift()}
const clef9=p=>!p.geste?p.second?'2':'1':p.geste+(p.geste==='fauche'||p.geste==='revers'?p.cote<0?'-':'+':'')
const surplus9=w=>w==='hands'||!longs9[w]?0:.92*(longueur(w)-longs9[w])
function porteeA(w,k,u,col=1){
 const L=portees9[w]?.[k];if(!L)return null
 if(u<L[0][0]||u>L.fin)return 0
 let i=1;while(i<L.length-1&&u>L[i][0])i++;const p=L[i-1],q=L[i]||p,s=q===p?0:clamp((u-p[0])/(q[0]-p[0]));return mix(p[col],q[col],s)+surplus9(w)
}
const porteeMax=(w,k,col=1)=>{const L=portees9[w]?.[k];return L?L.at(-1)[col]+surplus9(w):0}
fight.touche=(p,q,u,L)=>{
 const k=clef9(p),ecu=q.guarding&&hasShield(q)&&cos(q.h-angle(p,q))<-.22,x=allonge.on?porteeA(p.weapon,k,u,ecu?2:1):null
 if(x===null){const g=p.geste?gestes[p.geste]:null;return g?u>g.at[0]&&u<g.at[1]&&L<weaponStats[p.weapon].reach+(p.geste==='appuye'?masters[p.weapon].reach*(.55+.45*(p.charge||0)):g.reach):u>.394&&u<.56&&L<weaponStats[p.weapon].reach}
 return L<x&&!(p.geste&&u<gestes[p.geste].at[0]-.016)
}
fight.pied=q=>q.guarding&&hasShield(q)?2.34:1.98
const poigne9={hammer:.54,axe:.36,sword:.11,sun:.04,spear:.08},hauteurs9={tete:1.62,torse:1.16,brasG:1.14,brasD:1.14,jambeG:.52,jambeD:.52}
const zoneVisee=p=>{const q=other(p);return q.corps&&p.k==='hit'?zoneHit(q,p,'hit',angle(p,q)):'torse'}
const porteDe9=p=>p.weapon==='hands'?0:armeDe(p)?.long||1.3
{
 const viser0=aimSword;aimSword=function(p,heading,pitch,roll,D,E,gap){
  if(p.k==='hit'&&!p.light&&allonge.on&&fighters.includes(p)&&!p.point){
   const q=other(p),u=p.u,L=clamp(dist(p,q),1.6,2.9)
   if(!D){
    const arme=ease(u/.295)-ease((u-.282)/.25),w=ease((u-.25)/.12)*(1-ease((u-.62)/.3)),m=p.gaucher?-1:1
    if(p.second&&p.weapon!=='spear')heading+=m*.78*arme
    if(w>0){const Hy=p.floor+p.body.position.y+main9(p).hand.position.y,R9=max(.5,L-.95),y=q.floor+hauteurs9[zoneVisee(p)];pitch=mix(pitch,clamp(atan2(y-Hy,R9),-.72,.62),w*(p.weapon==='spear'?.75:.88))}
   }else if(p.geste==='revers'){const w=ease((u-.3)/.12)*(1-ease((u-.62)/.2)),Hy=p.floor+p.body.position.y+main9(p).hand.position.y;if(w>0){const f=hypot(D.x,D.z)||1;D.y=mix(D.y,clamp((q.floor+1.2-Hy)/max(.5,L-.95),-.5,.5)*f,w*.8);D.normalize()}}
  }
  viser0(p,heading,pitch,roll,D,E,gap)
 }
 const pointe3=fight.pointe;fight.pointe=p=>(pointe3?.(p)||0)-(p.hausse9||0)*(p.k==='hit'?1-ease(p.u/.22)+ease((p.u-.72)/.26):1)
 const bras3=fight.bras;fight.bras=(p,A,B)=>{
  bras3?.(p,A,B);if(p.light||roam?.active&&p===a||!allonge.on)return
  if(p.k==='hit'&&!p.geste&&p.armed){
   const u=p.u,arme=ease(u/.295)-ease((u-.282)/.25),coupe=sin(PI*clamp((u-.282)/.25)),w=p.weapon
   if(p.second&&w!=='spear'){B.x-=.27*arme;B.y-=.17*arme;B.z-=.12*arme}
   B.z+=(poigne9[w]||0)*coupe
   const z=zoneVisee(p),v=ease((u-.1)/.2)*(1-ease((u-.6)/.3));const pente=p.second?0:v*clamp((p.floor-other(p).floor-.2)/.4);B.y-=.13*pente;B.z-=.07*pente
   if(z==='tete')B.y+=.05*v;else if(z.startsWith('jambe'))B.y-=.2*v
  }
  const o=p.pare9;if(o&&p.block>.05&&hasShield(p)){A.x+=o.x*p.block;A.y+=o.y*p.block;A.z+=o.z*p.block}
 }
 const corps3=fight.corps;fight.corps=(p,d)=>{
  const o=corps3?.(p,d);if(!o||!allonge.on||roam?.active&&p===a)return o
  const u=p.u
  if(p.k==='hit'&&!p.geste&&p.armed){const v=ease((u-.1)/.2)*(1-ease((u-.6)/.3));if(zoneVisee(p).startsWith('jambe')){o.py-=.12*v;o.rx-=.1*v}}
  else if(p.k==='hit'&&!p.armed&&p.geste!=='fauche'){const v=ease((u-.24)/.16)*(1-ease((u-.56)/.3));o.pz-=.2*v}
  else if(p.k==='kick'){const v=ease((u-.16)/.2)*(1-ease((u-.52)/.36));o.pz-=.3*v}
  return o
 }
}
{const bouger=animate;animate=function(p,d){bouger(p,d);if(!allonge.on||p.light)return;if(p.k==='kick')p.rig.position.z-=.22*ease((p.u-.16)/.2)*(1-ease((p.u-.52)/.36));else if(p.k==='hit'&&p.geste==='fauche'&&!p.armed)p.rig.position.z-=.42*ease((p.u-.3)/.16)*(1-ease((p.u-.6)/.25))}}
const pares9={tete:[.02,.27,.05],torse:[0,0,0],brasG:[-.1,.02,0],brasD:[.12,.03,0],jambeG:[-.04,-.36,.02],jambeD:[.06,-.36,.02]}
listeners.push((name,e)=>{
 if(name==='tick')for(const p of fighters)if(p.repli?.k==='recule'&&p.k&&t>p.repli.fin+.3)p.repli=null
 if(name==='tick'&&!roam?.active&&allonge.on)for(const p of fighters){
  const q=other(p),L=dist(p,q),k=min(1,e.d*20)
  const libre=!p.k||p.k==='hit',jeu=L-(q.block>.3?.7:hasShield(q)?.6:.46)-.42,but=libre&&p.armed&&!p.point&&L<4&&abs(p.floor-q.floor)<1&&q.k!=='fall'?max(0,Math.acos(clamp(jeu/((armeDe(p)?.bout||1.3)+.02),.1,1))-.46):0
  p.hausse9=mix(p.hausse9||0,min(1,but),min(1,e.d*11))
  const o=p.pare9??={x:0,y:0,z:0},v=p.guarding&&q.k==='hit'&&L<4&&!q.done?pares9[zoneVisee(q)]:q.k==='kick'&&p.guarding&&!q.done?[.04,-.12,0]:p.recoil>.2?[o.x,o.y,o.z]:pares9.torse;o.x=mix(o.x,v[0],k);o.y=mix(o.y,v[1],k);o.z=mix(o.z,v[2],k)
 }
 else if(name==='round'||name==='town')for(const p of fighters){p.hausse9=0;p.pare9=null}
})
const tableAllonges=()=>Object.keys(weaponStats).map(w=>({arme:w,nom:weaponStats[w].name,metres:+(porteeMax(w,'1')+allonge.fente[w]*weaponStats[w].duration*.27).toFixed(1)}))
for(const w in weaponStats)if(portees9[w])weaponStats[w].reach=+porteeMax(w,'1').toFixed(2)

{
 const corps5=fight.corps;fight.corps=(p,d)=>{
  const o=corps5?.(p,d);if(!o||!p.vide9||p.k!=='hit')return o
  const v=ease((p.u-.5)/.14)*(1-ease((p.u-.74)/.24)),s=p.geste?p.cote||1:p.second?-1:1,m=p.weapon==='hammer'||p.weapon==='axe'?1.35:1;o.ry+=.34*v*s*m;o.rx-=.16*v*m;o.rz+=.09*v*s*m;o.pz-=.09*v*m;o.tx+=.1*v;return o
 }
 listeners.push((name,e)=>{
  if(name!=='tick'||!allonge.on)return
  for(const p of fighters){
   if(p.k!=='hit'){p.vide9=false;continue}if(p.vide9||p.done||p.heurt||p.held)continue
   const q=other(p),L=portees9[p.weapon]?.[clef9(p)],fin=L?L.fin:p.geste?gestes[p.geste].at[1]:.56;if(p.u<=fin-.05||roam?.active)continue
   p.vide9=true;if(dist(p,q)<4.4)foley(1500-420*(voices[p.weapon]?.weight||.5),180,.26,.16);signal('vide',{p,q})
   if(q===b&&bot&&!wire&&!q.k&&dist(p,q)<entree9(q)+.5&&skill>.5&&Math.random()<.7*recul9())q.wait=min(q.wait,.04)
  }
 })
}
const recul9=()=>clamp((skill-.45)/.5)
const entree9=p=>(porteeMax(p.weapon,'1')||2.2)+allonge.fente[p.weapon]*weaponStats[p.weapon].duration*.27*sqrt(fight.pace?.(p)??1)
{
 const pas5=fight.pas,frapper=(p,q)=>{p.attacks++;act(p,rivalPlan?.(p,q,'attack')||'hit');if(p.k)p.wait=(.47+.12*(p.attacks%3))*(manner?.calm||1)*(p.geste?rivalRest:1);p.pas.v=0;return true}
 fight.pas=(p,q,L,h,d)=>{
  const r=pas5?.(p,q,L,h,d);if(r||!allonge.on||melee.actif&&!(p.assaut>t)||p.k||p.carry||p.guarding||p.quest9||q.k==='fall'||q.air||abs(p.floor-q.floor)>.5||L>5||L<1.7)return r
  const moi=entree9(p),lui=entree9(q),ecart=moi-lui,part=mix(min(2.42,moi-.1),moi-.17,recul9());p.pas??={v:0,h:0}
  if(!clearWay(p.x,p.z,q.x,q.z))return r
  if(ecart>.42){
   const tenue=max(manner?.far||0,part-.3)
   p.wait-=d;if(p.wait<=0&&L<=part&&L>2)return frapper(p,q)
   if(L<tenue-.5&&(p.jambes??recul.reserve)>.5){const w=issue(p,q,h);if(w!==null){p.jambes-=d*.75;p.pas.v=2.35;p.pas.h=w;return true}}
   if(L>tenue+.12){p.wait+=d;return r}
   if(L<2.42)return r
   p.pas.v=.95;p.pas.h=h+PI/2*p.orbit;return true
  }
  if(L>2.42&&L<=part&&p.wait-d<=0){p.wait=0;return frapper(p,q)}
  const court=p.weapon==='hammer'||p.weapon==='axe'||p.weapon==='hands'||ecart<-.42
  if(court&&L>part-.05&&L<lui+1.1&&!(q.k==='hit'&&!q.done&&q.u<.5&&L>lui-.1)){p.wait-=d;p.pas.v=(ecart<-.42?3.35:3)*(manner?.speed||1);p.pas.h=h;return true}
  return r
 }
}
//@@ energie.js
'use strict'
const energie={on:true,
 simple:.0165,gros:.06,
 geste:{plongeant:1.4,fauche:1.2,revers:1.1,tete:1},
 prix:{kick:.05,grip:.06,shove:.02,slam:.07,rush:.11,evade:.04,leap:.045,throw:.05,plonge:.09},
 pare:{hit:s=>(.008+.022*s)/(.02+.15*s),kick:.68,rush:.65,barrel:.67,onde:.5},
 vide:.2,
 usure:{effort:.06,vide:.12,garde:.02,saut:.1,corps:.0018},
 plancher:.7,
 barre:{repos:.22,vide:.6,pare:.4,calme:.62,marche:.56,garde:.26},
 fond:{lent:.004,loin:.022,attente:.035,terre:.05,ecart:3},
 court:.2,
 mou:.5}
const sienne10=p=>!(wire&&p===b)
function depenser(p,prix,use=energie.usure.effort){
 if(!energie.on||!sienne10(p)||!(prix>0))return
 p.tenue=max(0,p.tenue-prix);p.fond=max(energie.plancher,(p.fond??1)-prix*use);p.rest=max(p.rest||0,t+(p.tenue<.02?energie.barre.vide:energie.barre.repos))
}
const prixDe=(p,k,g=p.geste,c=p.charge||0)=>{
 if(k!=='hit')return energie.prix[k]||0
 const F=weaponStats[p.weapon].force;return g==='appuye'?F*energie.gros*(1+.1*c):F**.7*energie.simple*(energie.geste[g]||1)
}
const vigueurDe=(avant,prix)=>min(clamp(avant/max(.001,prix)),.3+.7*clamp(avant/energie.court))
const ardoise=p=>{const c=p.ardoise9??={act:-1};if(c.act!==p.act)Object.assign(c,{act:p.act,avant:p.tenue,du:0,pris:false,touche:false,vide:false,lent:1});return c}
function regler(p,prix){
 const c=ardoise(p),gros=p.k==='hit'&&p.geste==='appuye'
 if(sienne10(p)){depenser(p,prix-c.du,p.k==='leap'||p.k==='grip'?energie.usure.saut:undefined);c.du=max(c.du,prix);p.mou9=1-vigueurDe(c.avant,prix)}
 if(p.k==='hit'){const n=1+(gros?.24:.17)*p.mou9;p.d*=n/c.lent;c.lent=n}
}
fight.fonce=p=>energie.on&&sienne10(p)?clamp(ardoise(p).avant/prixDe(p,'hit','appuye',0)):1
fight.mou=p=>energie.on?p.mou9||0:0
{const force0=fight.power;fight.power=q=>force0(q)*(energie.on&&q.k==='hit'?1-(q.geste==='appuye'?.45:.24)*(q.mou9||0):1)}
{const sway0=fight.sway;fight.sway=q=>sway0(q)-(energie.on&&q.k==='hit'&&q.mou9>energie.mou?1:0)}
{const garde0=fight.guard;fight.guard=(p,q,kind)=>{const g=garde0?.(p,q,kind)??1,E=energie.pare[kind]??1;return energie.on?g*(typeof E==='number'?E:E(weaponStats[q.weapon].stagger))*(kind==='hit'&&q.k==='hit'?1-.5*(q.mou9||0):1):g}}
{const ferme0=fight.steady;fight.steady=(p,q,kind)=>ferme0?.(p,q,kind)||energie.on&&kind==='hit'&&q.k==='hit'&&q.mou9>energie.mou&&p.k==='hit'&&!p.done&&p.balance<4}
fight.reprend=(p,d)=>{
 if(!energie.on)return false
 if(!sienne10(p))return true
 const q=other(p),B=energie.barre,F=energie.fond,libre=!p.k,sol=p.k==='fall'
 p.recul9=libre&&!p.guarding&&dist(p,q)>F.ecart?(p.recul9||0)+d:0
 p.fond=min(1,(p.fond??1)+d*(sol&&p.sol?F.terre:q.sol&&q.k==='fall'&&libre?F.attente:p.recul9>.4?F.loin*(p.v<.3?1.35:1):F.lent))
 if((libre||sol)&&t>(p.rest||0))p.tenue+=d*(p.guarding?B.garde:(p.v<.3||sol?B.calme:B.marche)*(p.recul9>.4?1.25:1))
 p.tenue=clamp(p.tenue,0,p.fond);return true
}
fight.las=p=>{
 if(!energie.on||p===a||wire)return false
 const F=p.fond??1,s=clamp((forceQui(p)-.45)/.5),bas=.3*s*F;if(p.vide8){if(p.tenue>(.42+.2*s)*F)p.vide8=false}else if(p.tenue<bas)p.vide8=true
 return !!p.vide8
}
{const tend0=fight.tend;fight.tend=(p,q,L)=>{const e=p.tenue;if(energie.on)p.tenue=e/max(.4,p.fond??1);const r=tend0?.(p,q,L);p.tenue=e;return r}}
fight.reste=p=>energie.on?min(.34,.5*(p.fond??1)):.4
const finAct9=p=>p.k==='kick'?.6:p.k==='rush'?rushEnd:p.k==='grip'?.56:9
const frais9=p=>{Object.assign(p,{tenue:1,fond:1,mou9:0,ardoise9:null,recul9:0,rest:0})}
for(const p of fighters)frais9(p)
listeners.push((name,e)=>{
 if(name==='round'||name==='town')for(const p of fighters){frais9(p);p.hale9=0}
 else if(name==='mend')frais9(e.p)
 if(!energie.on||roam?.active)return
 if(name==='act'){const {p,k}=e,c=ardoise(p);if(k==='hit'&&c.pris)return;p.mou9=sienne10(p)?0:wire.mou||0;c.pris=true;if(k==='hit')regler(p,prixDe(p,k,null));else if(energie.prix[k])regler(p,prixDe(p,k))}
 else if(name==='style'){
  const p=e.p,c=ardoise(p);if(!sienne10(p))p.mou9=wire.mou||0
  if(e.k==='appuye'&&c.pris)p.d*=c.lent;else{c.pris=true;c.lent=1;regler(p,prixDe(p,'hit',e.k==='appuye'?null:e.k))}}
 else if(name==='release')regler(e.p,prixDe(e.p,'hit','appuye'))
 else if(name==='leap'||name==='plonge')depenser(e.p,energie.prix[name],energie.usure.saut)
 else if(name==='vide'){const c=ardoise(e.p);if(!c.vide&&!c.touche){c.vide=true;depenser(e.p,c.du*energie.vide,energie.usure.vide)}}
 else if(name==='hit'||name==='guard'||name==='parry'){
  const {p,q,kind}=e;if(q?.root&&q.ardoise9)ardoise(q).touche=true
  if(name==='guard'){if(sienne10(p)){p.fond=max(energie.plancher,(p.fond??1)-energie.usure.garde*guardCost(kind,q));p.rest=t+energie.barre.pare}}
  else if(name==='hit'&&sienne10(p)){const corps=kind!=='hit'&&kind!=='onde'&&kind!=='lutte'||e.spot?.z==='torse',f=e.full??e.points??0;p.fond=max(energie.plancher,(p.fond??1)-energie.usure.corps*f*(corps?1:.25));p.tenue=max(0,p.tenue-(corps?.03+.004*f:.015))}
 }
 else if(name==='grip'){ardoise(e.p).touche=true}
 else if(name==='releve'){if(sienne10(e.p))e.p.fond=min(1,e.p.fond+.12)}
 else if(name==='vague'&&e.tenue)a.fond=min(1,a.fond+.35)
 else if(name==='vaincu'&&e.p!==a)a.fond=min(1,a.fond+.15)
 else if(name==='revive')frais9(e.p)
 else if(name==='tick')for(const p of fighters){
  const c=p.ardoise9;if(c&&c.act===p.act&&!c.touche&&!c.vide&&p.u>finAct9(p)&&(!p.done||p.k==='grip')){c.vide=true;depenser(p,c.du*energie.vide,energie.usure.vide)}
 }
})
const abois=p=>energie.on?clamp(.8*clamp(1-p.tenue/.5)+.75*clamp((1-(p.fond??1))/.6)*(p.tenue<.75?1:.75)):0
{
 const vit=p=>!p.light&&!(roam?.active&&p===a)&&!p.ride
 const corps0=fight.corps;fight.corps=(p,d)=>{
  const o=corps0?.(p,d);if(!o||!energie.on||!vit(p))return o
  const k=p.k,but=k==='fall'||k==='lutte'?0:abois(p);p.hale9=mix(p.hale9||0,but,min(1,d*(but>(p.hale9||0)?3.4:1.8)));const x=p.hale9*(k==='hit'||k==='kick'||k==='rush'?.35:k&&k!=='hurt'?.5:1);if(x<.01)return o
  p.bouffee9=(p.bouffee9||0)+d*(3.1+4.2*p.hale9);const r=sin(p.bouffee9),w=x*(p.guarding?.75:1)
  o.py-=.055*w-.02*r*x;o.rx-=.2*w-.06*r*x;o.pz-=.02*r*x;o.tx-=.1*w-.05*r*x;o.rz+=.025*x*sin(p.bouffee9*.5);return o
 }
 const bras0=fight.bras;fight.bras=(p,A,B)=>{
  bras0?.(p,A,B);const x=(p.hale9||0)*(p.k&&p.k!=='hurt'?.3:1);if(!energie.on||x<.01||!vit(p)||p.monte||p.sous)return
  const r=sin((p.bouffee9||0)-.5),g=p.block||0;A.y-=x*(.12+.05*g)-.03*r*x;B.y-=x*.13-.03*r*x;A.z+=.05*x*(1-g);B.z+=.06*x;A.x+=.05*x*(1-g);B.x-=.04*x
 }
 const pointe0=fight.pointe;fight.pointe=p=>(pointe0?.(p)||0)+(energie.on&&!p.k&&vit(p)?.55*(p.hale9||0)*(1-min(1,p.block*1.3)):0)
 const voile9=p=>{
  if(R.software||!p.eyes||p.buee9)return p.buee9||null
  const m=new T.ShaderMaterial({transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,uniforms:{q:{value:0},c:{value:0}},
   vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 v;uniform float q,c;float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
   float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
   void main(){float x=abs(v.x)/.62,y=(v.y+.075)/.17,b=n(v*vec2(9.,22.)+vec2(c*.12,0.))*.6+n(v*vec2(24.,52.)-vec2(0.,c*.1))*.4;
    float a=q*smoothstep(1.,.5,x)*smoothstep(0.,.22,y)*smoothstep(1.,.62,y)*(.32+.68*smoothstep(.34,.78,b+.22*(1.-y)));if(a<.01)discard;gl_FragColor=vec4(vec3(.62,.72,.80)*(.75+.5*b),a*.62);
    #include <colorspace_fragment>
   }`})
  const o=p.buee9=new T.Mesh(lidGeometry,m);o.renderOrder=4;o.visible=false;o.userData.bare=true;p.head.add(o);return o
 }
 if(!R.software&&typeof coulisses==='object')coulisses.file.push(()=>{for(const p of [a,b])voile9(p)})
 const nez=V(),devant9=V()
 function souffler(p){
  if(R.software||typeof fumees!=='object'||!fumees.grain||!p.head.visible||camera.position.distanceToSquared(p.root.position)>150)return
  const x=p.hale9;p.head.localToWorld(nez.set(0,-.17,-.52));p.head.localToWorld(devant9.set(0,-.3,-1.3)).sub(nez).normalize()
  for(let i=0;i<(x>.7?3:2);i++)fumees.grain(0,nez.x,nez.y,nez.z,.1+.1*x*Math.random(),.2+.24*x,.7+.35*Math.random(),devant9.x*(1.1+.5*i)+.2*(Math.random()-.5),devant9.y+.15,devant9.z*(1.1+.5*i)+.2*(Math.random()-.5),[.95,.97,1],nez.y-p.floor)
  if(p===a)foley(620,250,.26,.045*x)
 }
 listeners.push((name,e)=>{
  if(name!=='tick'||!energie.on||roam?.active)return
  for(const p of fighters){
   const x=p.hale9||0,o=x>.3?voile9(p):p.buee9;if(o){o.visible=x>.3&&!p.absent&&p.head.visible;if(o.visible){o.material.uniforms.q.value=clamp((x-.3)/.55)*(.72+.28*sin((p.bouffee9||0)+1.2));o.material.uniforms.c.value=t}}
   if(x>.38&&p.k!=='fall'&&!p.absent){const n=Math.floor((p.bouffee9||0)/tau);if(n!==p.tour9b){p.tour9b=n;souffler(p)}}
  }
 })
}
{
 const dom=typeof document.createElement==='function'&&!!document.body,E9={}
 const poser=k=>{const o=$('#'+k+'Meter')?.parentNode;if(!o?.append)return null;const e=make('div','energie9'),i=make('i'),u=make('u'),s=make('s');e.append(make('b'),i,s,u);e.setAttribute('role','meter');e.setAttribute('aria-valuemin','0');e.setAttribute('aria-valuemax','100');e.setAttribute('aria-label',k==='a'?'Ton énergie':'Énergie du rival');o.append(e);return {e,m:[e.children[0],i,s,u],cle:''}}
 const regler15=(o,x,f,c,g)=>{const [b9,i,s,u]=o.m,mettre=(m,k,v)=>{if(o[k]!==v){o[k]=v;m.style.transform=v}};mettre(b9,'tb',`scaleX(${g.toFixed(2)})`);mettre(i,'ti',`scaleX(${x.toFixed(2)})`);mettre(u,'tu',`translateX(${(100*f).toFixed(0)}%)`);if(c>.005)mettre(s,'ts',`translateX(${(100*(x-c)).toFixed(0)}%) scaleX(${c.toFixed(2)})`)}
 const affiche=updateHud;updateHud=()=>{
  affiche();if(!dom||!energie.on)return
  for(let i=0;i<2;i++){
   const p=i?b:a,k=i?'b':'a',o=E9[k]??=poser(k);if(!o)continue
   const x=clamp(p.tenue),f=p.fond??1,leve=p.k==='hit'&&p.geste==='appuye'&&!p.done&&(p.held||p.u<.35)?min(x,max(0,prixDe(p,'hit','appuye')-(p.ardoise9?.du||0))):0,bas=x<energie.court
   if(!(x<o.g)||o.p!==p)o.g=x;else{if(x<o.x-.004)o.fin=t+.24;if(t>o.fin)o.g=max(x,o.g-1.7*min(.1,t-o.a))}o.p=p;o.x=x;o.a=t
   const e14=Math.round(x*100),f14=Math.round(f*100),l14=Math.round(leve*100),g14=Math.round(o.g*100),fort=bas&&t%.8<.4
   if(o.fort!==fort){o.fort=fort;o.e.classList.toggle('fort',fort)}
   if(o.e14===e14&&o.f14===f14&&o.l14===l14&&o.g14===g14&&o.bas===bas)continue;o.e14=e14;o.f14=f14;o.l14=l14;o.g14=g14;o.bas=bas
   regler15(o,x,f,leve,o.g);if(o.sbas!==bas)o.e.classList.toggle('bas',o.sbas=bas);if(o.spromis!==leve>.005)o.e.classList.toggle('promis',o.spromis=leve>.005);dire14(o.e,'aria-valuenow',Math.round(10*x)*10)
   if(p===a)$('#guard').classList.toggle('fragile',bas)
  }
 }
}
tells.push(o=>{o.a=Math.round(100*(a.fond??1));o.b=Math.round(100*(a.mou9||0))})
hears.push((d,w)=>{w.mou=finite(d.b,100)&&d.b>=0?d.b/100:0;b.fond=finite(d.a,100)&&d.a>=0?d.a/100:1;if(d.c===w.c&&b.k==='hit')b.mou9=w.mou})
listeners.push((name,e)=>{
 if(name!=='tick'||!energie.on||!bot||wire||school||a.k==='fall'||msg>0||closing>0||roam?.active)return
 if(a.tenue<.06&&(met9.energie||0)<2){learn9('energie',(met9.energie||0)+1);say('À bout de souffle · recule et reprends haleine',2.2)}
 else if(b.tenue<.05&&a.tenue>.3&&b.hp>0&&b.k!=='fall'&&dist(a,b)<4&&(met9.abois||0)<2){learn9('abois',(met9.abois||0)+1);say('Il est à bout de souffle · c’est le moment !',2)}
})
//@@ degage.js
'use strict'
const degage={on:true,ouvre:{prise:.2,ceinture:.16,sol:.13},suite:.05,contre:1.25,ouvert:.67}
const largeur9=f=>clamp(.46-.22*(f-.4),.28,.48)
const chance9=q=>!bot||school||wire?0:clamp((.1+.5*(forceQui(q)-.4)+(maniereDe(q)?.grapple?.1:0)+.15*max(0,(q.saisies9||0)-1))*(.45+.55*clamp(q.tenue/.35)),0,.85)
{
 const D=degage,dans=(p,q,f)=>melee.actif?melee.avec(p,q,f):f()
 function ouvrir(p,q,genre){
  const moi=q===a,o=D.ouvre[genre],large=moi?largeur9(forceQui(p)):.34
  q.prise9={par:p,genre,t:0,ouvre:o,ferme:o+large,essai:false,quand:-1,fin:0,mot:''}
  if(moi){if((met9.degage||0)<6)learn9('degage',(met9.degage||0)+1)}
  else{if(genre!=='sol'){q.saisies9=(t-(q.saisieA||-99)<18?q.saisies9||0:0)+1;q.saisieA=t}if(Math.random()<chance9(q)*(genre==='sol'?.45:1))q.prise9.quand=o+large*(.3+.6*Math.random())}
 }
 function tenter(q){
  const c=q.prise9;if(!c||c.essai||c.fin)return false
  c.essai=true
  if(c.t<c.ouvre){c.mot='Trop tôt';tone(190,120,.16,'triangle',.1);return false}
  if(c.t>c.ferme+.02){c.mot='Trop tard';return false}
  liberer(q);return true
 }
 D.tenter=tenter
 function liberer(q){
  const c=q.prise9,p=c.par;q.prise9=null;D.suivant=null
  dans(p,q,()=>{
   const w=angle(q,p),cote=q.act%2?1:-1
   if(c.genre==='sol'){lacher(p,true)}
   else{
    const h=p.ceint9?.h??p.h;p.ceint9=null;releaseHold(p);q.h=w
    if(c.genre==='ceinture'){
     p.ceinture=false;p.suit9=0;tumble(p,h,5.8);p.spin=cote;p.h=h;p.vire9={t:0,h,cote};if(typeof glisser9==='function')glisser9(q,h+PI/2*cote,.62)
    }else{act(p,'hurt');Object.assign(p,{dir:w,force:3.6,landed:false,d:D.ouvert,spin:cote});if(energie.on)p.tenue=max(0,p.tenue-.1)}
    q.geste8={t:0,d:.5,genre:c.genre,cote};q.grace=t+.3;q.contre9=t+.95;p.wait=max(p.wait,.75);if(q!==a)q.wait=.04+.3*max(0,1-forceQui(q))
    const x=(p.x+q.x)/2,z=(p.z+q.z)/2,y=q.floor+1.3
    if(!R.software&&typeof fumees==='object'&&fumees.eclair){fumees.eclair(x,y,z,.95,.22);fumees.etincelles(x,y,z,w,{n:16,v:4.6,taille:.02,ouvert:5})}else burst({x,z,floor:q.floor},w,'block')
    clang();foley(1500,300,.24,.34);tone(q===a?392:294,q===a?988:196,.26,'triangle',.13);hitStop=max(hitStop,.07);cheer(1);if(typeof jolt==='function'&&(q===a||p===a))jolt(w,1.1)
    signal('escape',{p:q,q:p,genre:c.genre})
   }
   say(q===a?c.genre==='ceinture'?'Esquivé ! Il s’étale !':c.genre==='sol'?'Renversé !':'Dégagé ! Frappe !':c.genre==='ceinture'?'Il t’échappe !':'Il se dégage !',1.1)
  })
 }
 {const force0=fight.power;fight.power=q=>force0(q)*(D.on&&q.contre9>t&&q.k==='hit'?D.contre:1)}
 const pousse0=rivalHold;rivalHold=(p,q,d)=>{
  const c=q.prise9;if(!D.on)return pousse0(p,q,d)
  if(c&&c.t<c.ferme+D.suite+.05){const u=p.u;p.u=min(u,.42);pousse0(p,q,d);if(p.k==='hold')p.u=u;return}
  if(!p.sort9)p.sort9=lutte.on&&!wire&&Math.random()<(maniereDe(p)?.grapple??.16)+.1*max(0,forceQui(p)-.7)?'plaque':'pousse'
  if(p.sort9==='plaque'&&p.u*p.d>(c?.ferme||.5)+.12){p.sort9=null;const h=angle(p,q);releaseHold(p);act(p,'slam');impact(q,h,6.6,false,'slam');return}
  if(p.sort9==='pousse'){p.sort9=p.u>.43?null:p.sort9;pousse0(p,q,d)}
 }
 {const faire=queueAction;queueAction=key=>{
  if(!D.on||roam?.active||paused)return faire(key)
  if(a.k==='held'){if(['evade','grip'].includes(key))tenter(a);return}
  if(a.sous&&a.prise9&&['evade','grip'].includes(key)){tenter(a);return}
  if(a.k==='hold'){const c=other(a).prise9;if(a.ceint9)return;if(c&&!c.fin&&c.t<c.ferme+D.suite&&['hit','grip','rush','kick'].includes(key)){D.suivant=key;return}}
  faire(key)
 }}
 const choc0=impact;impact=(p,h,power,object=false,kind=object?'barrel':'hit')=>{
  if(D.on&&kind==='rush'&&!object&&!wire){const q=other(p);if(q?.ceinture&&q.k==='rush'&&peutLutter(q,p)&&!evading(p)&&p.k!=='fall'&&!p.air&&!(closing>0)&&p.hp>0&&!p.sous&&!p.monte&&!(melee.actif&&melee.enPrise(p))&&!(p.guarding&&cos(p.h-h)<-.22)){ceinturer(q,p,h);return true}}
  return choc0(p,h,power,object,kind)
 }
 function ceinturer(p,q,h){
  if(q.k==='hold'||q.k==='held')releaseHold(q);drop(q);q.loot=null;q.guarding=false;if(q===a||p===a)buffered=null
  Object.assign(p,{k:'hold',u:0,d:moveTimes.hold,done:false,force:0,gripDir:h,h,geste:null,held:0});Object.assign(q,{k:'held',u:0,d:moveTimes.hold,done:false,force:0,geste:null,held:0});p.ceint9={h,t:0,v:7.6,cote:p.act%2?1:-1}
  foley(620,120,.24,.36);tone(170,70,.2,'triangle',.16);hitStop=max(hitStop,.03);say(p===a?'Ceinturé !':'Il te ceinture !',.8);signal('grip',{p,q,ceinture:true})
 }
 const tient0=holdStep;holdStep=(p,q,d)=>{
  const c=p.ceint9;if(!c)return tient0(p,q,d)
  c.t+=d;c.v=mix(7.2,2.4,ease(c.t/.5));const pas=c.v*d,X=q.x-sin(c.h)*(pas+.3),Z=q.z-cos(c.h)*(pas+.3);p.h=p.gripDir=c.h;q.h+=angleDiff(c.h+PI,q.h)*min(1,d*18)
  if(hypot(X,Z)<radius-.05&&abs(level(X,Z)-q.floor)<.26)move(p,c.h,pas)
  const x=p.x-sin(c.h)*1.3,z=p.z-cos(c.h)*1.3;if(hypot(x,z)<radius&&abs(level(x,z)-p.floor)<.5){q.x=mix(q.x,x,min(1,d*18));q.z=mix(q.z,z,min(1,d*18))}
 }
 let gardait=false
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){D.suivant=null;for(const p of fighters)Object.assign(p,{prise9:null,ceint9:null,geste8:null,vire9:null,contre9:0,saisies9:0,saisieA:-99,sort9:null});return}
  if(!D.on)return
  if(name==='grip'){e.p.sort9=null;ouvrir(e.p,e.q,e.ceinture?'ceinture':'prise')}
  else if(name==='lutte'){ouvrir(e.p,e.q,'sol');e.p.monte.prochain=max(e.p.monte.prochain,e.q.prise9.ferme+.06)}
  else if(name==='hit'&&e.q.contre9>t&&e.kind==='hit')e.q.contre9=0
  if(name!=='tick'||roam?.active)return
  const garde=pointerGuard(),appui=garde&&!gardait;gardait=garde
  for(const q of fighters){
   if(q.geste8&&(q.geste8.t+=e.d)>q.geste8.d)q.geste8=null
   const v=q.vire9;if(v){v.t+=e.d;q.h=v.h+PI*v.cote*ease(v.t/.3);if(v.t>=.3||q.k!=='fall'){if(q.k==='fall')q.h=v.h+PI;q.vire9=null}}
   const c=q.prise9;if(!c)continue
   const p=c.par,tenu=c.genre==='sol'?q.sous===p&&p.monte:q.k==='held'&&p.k==='hold'
   if(!tenu||closing>0){q.prise9=null;if(p.ceint9&&p.k!=='hold')p.ceint9=null;continue}
   const avant=c.t;c.t+=e.d
   if(q===a){
    if(appui&&tenter(a))continue
    if(avant<c.ouvre&&c.t>=c.ouvre&&!c.essai){hitStop=max(hitStop,.045);if(typeof poings26!=='object'||poings26.fer(p)||poings26.fer(q)){tone(880,1320,.12,'triangle',.12);foley(3200,1500,.08,.14)}else{tone(330,494,.09,'triangle',.14);foley(900,420,.07,.16)}if(typeof jolt==='function')jolt(p.h,.55);globalThis.navigator?.vibrate?.(24)}
   }else if(c.quand>=0&&c.t>=c.quand){liberer(q);continue}
   if(c.t>=c.ferme&&!c.fin){c.fin=c.t;if(q===a&&!c.essai)c.mot='Trop tard'}
   if(c.fin&&c.t>=c.ferme+D.suite){
    if(p.ceint9){const h=p.ceint9.h;p.ceint9=null;q.prise9=null;dans(p,q,()=>{releaseHold(p);p.ceinture=true;choc0(q,h,9.65,false,'rush')});continue}
    if(p===a&&D.suivant&&p.k==='hold'){const k=D.suivant;D.suivant=null;q.prise9=null;queueAction(k);continue}
    if(c.genre==='sol'||c.t>c.ferme+.35)q.prise9=null
   }
  }
 })
 {
  const cloche=(u,a,b,c,d)=>ease((u-a)/(b-a))-ease((u-c)/(d-c))
  const corps0=fight.corps;fight.corps=(p,d)=>{
   const o=corps0?.(p,d);if(!o)return o
   if(p.k==='hold'&&p.ceint9){const f=ease(p.ceint9.t/.12),b9=sin(t*24);const s=p.ceint9.cote;o.rx-=.62*f;o.py-=.17*f-.02*b9;o.px+=.4*s*f;o.ry+=.34*s*f;o.tx+=.3*f;o.rz+=.05*b9*f-.1*s*f}

   if(p===a&&p.k==='hold'&&D.suivant&&!p.ceint9){p.arme8=mix(p.arme8||0,1,min(1,d*14));o.py-=.1*p.arme8;o.rx-=.16*p.arme8;o.pz-=.05*p.arme8}else p.arme8=0
   if(p.k==='held'&&p.prise9?.par?.ceint9){o.rx-=.26;o.pz+=.1;o.py-=.03;o.tx-=.16}
   else if(p.k==='held'&&p.prise9&&!p.prise9.fin){const c=p.prise9,f=c.t>c.ouvre&&c.t<c.ferme?1:0;o.rx+=.05*f*sin(t*38);o.rz+=.05*f*sin(t*33)}
   const g=p.geste8;if(g){const u=g.t/g.d,leve=cloche(u,0,.26,.3,.5),pousse=cloche(u,.28,.46,.62,1);if(g.genre==='ceinture'){o.ry+=g.cote*1.5*cloche(u,0,.4,.5,1);o.rz+=.2*g.cote*leve;o.py-=.08*leve}else{o.rx+=.26*leve-.34*pousse;o.py-=.09*leve-.05*pousse;o.pz-=.16*pousse;o.tx-=.12*leve;o.ry+=.2*g.cote*pousse}}
   return o
  }
  const bras0=fight.bras;fight.bras=(p,A,B)=>{
   bras0?.(p,A,B)
   if(p.k==='hold'&&p.ceint9){const f=ease(p.ceint9.t/.1);const s=p.ceint9.cote;A.lerp(V(-.3-.34*s,.02,-.9),f);B.lerp(V(.3-.34*s,.02,-.9),f)}
   if(p.k==='held'&&p.prise9?.par?.ceint9){const s=.1*sin(t*22);A.lerp(V(-.46,.62+s,-.72),.85);B.lerp(V(.46,.62-s,-.72),.85)}
   const g=p.geste8;if(g){const u=g.t/g.d,leve=cloche(u,0,.24,.34,.5),ouvre=cloche(u,.3,.48,.68,1);A.lerp(V(-.15,1.02,-.6),leve);B.lerp(V(.15,1.02,-.6),leve);A.lerp(V(-.86,.66,-.34),ouvre);B.lerp(V(.86,.66,-.34),ouvre)}
   if(p.k==='hurt'&&p.d===D.ouvert&&D.on){const f=cloche(p.u,0,.14,.45,.85);A.lerp(V(-.88,.86,.02),f*.85);B.lerp(V(.88,.86,.02),f*.85)}
  }
 }
 const dom=typeof document.createElement==='function'&&!!document.body;let A9=null
 function anneau(){
  const e=make('div');e.id='anneau9';e.setAttribute('aria-hidden','true');e.innerHTML='<svg viewBox="-100 -100 200 200"><circle class="but" r="60"/><g class="va"><circle r="60"/><path d="M0-72l7 9h-14zM0 72l7-9h-14zM-72 0l9 7v-14zM72 0l-9 7v-14z"/></g></svg><b></b><span>Bloque ou saisis quand l’anneau s’allume</span>'
  document.body.append(e);return {e,va:e.querySelector('.va'),b:e.querySelector('b'),span:e.querySelector('span'),etat:'',mot:null}
 }
 {const cadre0=fight.cadre;fight.cadre=()=>{
  cadre0?.();if(!dom||!D.on)return
  const c=a.prise9,on=!!c&&!paused&&!roam?.active&&!(typeof stage==='object'&&stage);if(!on){if(A9&&A9.etat){A9.etat='';A9.e.className='';for(const k of ['#guard','#grip'])$(k).classList.remove('saisi9')}return}
  A9??=anneau();const vif=c.t>=c.ouvre&&c.t<=c.ferme&&!c.essai,etat=c.mot?'rate':vif?'vif':'vient'
  if(A9.etat!==etat){A9.etat=etat;A9.e.className='on '+etat;for(const k of ['#guard','#grip'])$(k).classList.toggle('saisi9',vif)}
  const mot=c.mot||(vif?'Maintenant !':c.genre==='sol'?'Il te tient !':'Saisi !');if(A9.mot!==mot)A9.b.textContent=A9.mot=mot
  const s=c.essai&&c.mot==='Trop tôt'?c.gele??=mix(2.5,1,ease(min(1,c.t/c.ouvre))):mix(2.5,1,ease(min(1,c.t/c.ouvre)));A9.va.setAttribute('transform','scale('+s.toFixed(3)+') rotate('+(90*(s-1)).toFixed(1)+')');A9.span.hidden=(met9.degage||0)>4||!!c.mot
  camera.updateMatrixWorld();const o=melee.ecran(a,c.genre==='sol'?.55:1.25);const L9=min(innerWidth/2,190),X=clamp(o.x,70,innerWidth-70);A9.e.style.transform=`translate(${X.toFixed(1)}px,${clamp(o.y,120,innerHeight-90).toFixed(1)}px)`;A9.e.style.setProperty('--dx',(clamp(X,L9,innerWidth-L9)-X).toFixed(1)+'px')
 }}
 {const affiche=updateHud;updateHud=()=>{affiche();if(!D.on)return;if(a.k==='held'||a.sous&&a.prise9&&!a.prise9.essai)setText('#gripLabel','Dégage');if(a.sous&&a.prise9&&!a.prise9.fin&&!a.prise9.essai){const o=$('#releve');if(o)o.hidden=true}$('#hit').classList.toggle('contre9',a.contre9>t&&!a.k)}}
}
//@@ poings.js
'use strict'
// De vraies prises de son, taillées et superposées par atelier/poings.py (e-poings.mp3 ; sources dans entrees-LICENSE.txt). Tant que la bande n'est pas là, les voix calculées de bruits.js, du côté de la chair.
const poings26={on:true,bande:null,clap:0,dernier:'',index:{poing1:[0.03,0.4],poing2:[0.48,0.4],poing3:[0.93,0.4],poing4:[1.38,0.4],poing5:[1.83,0.4],poing6:[2.28,0.4],lourd1:[2.73,0.54],lourd2:[3.32,0.54],lourd3:[3.91,0.54],lourd4:[4.5,0.54],gifle1:[5.09,0.36],gifle2:[5.5,0.36],gifle3:[5.91,0.36],pied1:[6.32,0.46],pied2:[6.83,0.46],pied3:[7.34,0.46],avant1:[7.85,0.3],avant2:[8.2,0.3],avant3:[8.55,0.3],avant4:[8.9,0.3],paume1:[9.25,0.36],paume2:[9.66,0.36],paume3:[10.07,0.36],saisie1:[10.48,0.46],saisie2:[10.99,0.46],saisie3:[11.5,0.46],tombe1:[12.01,0.54],tombe2:[12.6,0.54],tombe3:[13.19,0.54],plaque1:[13.78,0.66],plaque2:[14.49,0.66],tranche1:[15.2,0.42],tranche2:[15.67,0.42],tranche3:[16.14,0.42],masse1:[16.61,0.52],masse2:[17.18,0.52],gourdin1:[17.75,0.36],gourdin2:[18.16,0.36],gourdin3:[18.57,0.36],couvercle1:[18.98,0.7],couvercle2:[19.73,0.7],couvercle3:[20.48,0.7]}}
{
 const P=poings26,alea=(a0,a1)=>a0+(a1-a0)*Math.random(),FERS=new Set(['sword','sun','spear','axe','hammer']),familles={}
 for(const n in P.index)(familles[n.replace(/\d+$/,'')]??=[]).push(n)
 let octets=null,enRoute=false,essais=0,decode=false
 P.veiller=()=>{
  if(P.bande||R.software||typeof fetch!=='function'||typeof location!=='object'||location.protocol==='file:')return
  if(!octets){if(enRoute||essais>3)return;enRoute=true;essais++;fetch('e-poings.mp3?v=60',{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null).then(o=>{octets=o},()=>{}).finally(()=>{enRoute=false});return}
  if(decode||!sound||!audioOn()||typeof ouverture16==='object'&&ouverture16.calme&&!ouverture16.calme())return;decode=true
  new Promise((ok,non)=>{const p=sound.decodeAudioData(octets,ok,non);p?.catch?.(non)}).then(b=>{const x=b.getChannelData(0),k=min(x.length,floor9(b.sampleRate*.1));let haut=0,i=0;for(let q=0;q<k;q++)haut=max(haut,abs(x[q]));while(i<k&&abs(x[i])<haut*.35)i++;P.clap=i/b.sampleRate-.0005;P.bande=b;octets=null},()=>{octets=null}).finally(()=>{decode=false})}
 const floor9=Math.floor
 P.pret=()=>!!P.bande&&!!rumeur.bande
 const vu={};P.jouer=(famille,o={})=>{const L=familles[famille];if(!L||!P.pret())return false;let k=floor9(Math.random()*L.length);if(L.length>1&&k===vu[famille])k=(k+1)%L.length;vu[famille]=k;P.dernier=famille;return rumeur.jouer(L[k],{gain:1,...o,vitesse:(o.vitesse||1)*alea(.94,1.07)})}
 P.couvert=(p,z)=>{
  if(!p||p.outfit&&p.outfit!=='armure')return false;const n=p.nippes
  if(n&&!(z==='tete'?n.casque:z==='torse'?n.plastron:String(z).startsWith('bras')?n.gants||n.plastron:n.jambes))return false
  return !(p.corps?.fer?.[z]<=0)}
 const gant=q=>P.couvert(q,'brasD')&&(!q.nippes||!!q.nippes.gants)
 const acier=p=>!!p.armed&&FERS.has(p.weapon)&&p.etatArme!==3,bois=p=>!!p.armed&&FERS.has(p.weapon)&&p.etatArme===3
 P.fer=p=>!!p&&(acier(p)||P.couvert(p,'brasD')||P.couvert(p,'brasG')||P.couvert(p,'torse')||hasShield(p)&&p.look?.ecu!=='couvercle')
 P.main=(q,genre='hit')=>{
  if(!q)return null;if(genre==='kick')return P.couvert(q,'jambeD')?'botte':'pied';if(genre==='shove')return 'pousse';if(genre==='rush')return 'epaule';if(genre==='slam')return 'plaque';if(genre==='lutte')return gant(q)?'gant':'poing'
  if(genre!=='hit')return null;return bois(q)?'gourdin':acier(q)?q.weapon==='hammer'?'masse':'lame':gant(q)?'gant':'poing'}
 const doux=new Set(['poing','pied','gourdin','pousse','epaule','plaque']),ici=p=>({x:p.x,z:p.z}),un=(...L)=>L[floor9(Math.random()*L.length)]
 const tole=(p,gain,vitesse=1)=>rumeur.jouer('acier'+un(1,2,3),{...ici(p),gain,vitesse:vitesse*alea(.94,1.06)})
 const faits=new Map(),sonne=(p,quoi)=>{faits.set(p,{quoi,t});return true},deja=(p,quoi)=>{const f=faits.get(p);if(f?.quoi!==quoi)return false;faits.delete(p);return t-f.t<(typeof wire!=='undefined'&&wire?.7:.06)}
 P.choc=(e,ici9)=>{
  const {p,q,kind,spot}=e;if(!P.on||!p||!q)return false;if(!ici9&&deja(p,'choc'))return true;const m=P.main(q,kind);if(!m)return false
  const z=spot?.z||'torse',fer=P.couvert(p,z);if(fer&&!doux.has(m))return false
  const o=ici(p),fort=(e.full||e.points||0)>=9||q.art==='percee'||!p.hp,g=.86+.02*min(8,e.points||4)
  if(!P.pret()){if(fer)return false;rumeur.jouer('coup'+un(1,2),{...o,gain:.9,vitesse:alea(.86,1)});return true}
  if(m==='poing'||m==='gant')P.jouer(fort?'lourd':z==='tete'?un('gifle','gifle','poing'):'poing',{...o,gain:g*(fer?.8:1),vitesse:m==='gant'?.92:1})
  else if(m==='pied'||m==='botte')P.jouer('pied',{...o,gain:g,vitesse:m==='botte'?.92:1})
  else if(m==='pousse'){P.jouer('saisie',{...o,gain:.75});P.jouer('avant',{...o,gain:.55})}
  else if(m==='epaule'){P.jouer('lourd',{...o,gain:.95,vitesse:.9});P.jouer('saisie',{...o,gain:.4})}
  else if(m==='plaque')P.jouer('plaque',{...o,gain:1})
  else if(m==='lame'){P.jouer('tranche',{...o,gain:g});if(fort)P.jouer('lourd',{...o,gain:.45,vitesse:.94})}
  else if(m==='masse')P.jouer('masse',{...o,gain:1})
  else{P.jouer('gourdin',{...o,gain:g});if(z==='tete'&&!fer)P.jouer('gifle',{...o,gain:.4,vitesse:.9})}
  if(fer)tole(p,m==='gourdin'?.24:m==='plaque'?.32:.13,.84)
  if(!fer&&z==='jambeG'||!fer&&z==='jambeD')P.jouer('avant',{...o,gain:.3})
  return true}
 P.pare=(e,ici9)=>{
  const {p,q,kind}=e;if(!P.on||!p||!q||!P.pret())return false;if(!ici9&&deja(p,'bloc'))return true;const m=P.main(q,kind),o=ici(p)
  if(!m){if(hasShield(p)||P.fer(p))return false;if(kind==='barrel')rumeur.jouer('bois',{...o,gain:.7,vitesse:alea(.9,1.1)});P.jouer('avant',{...o,gain:.9,vitesse:.92});return true}
  if(hasShield(p)){if(p.look?.ecu==='couvercle'){P.jouer('couvercle',{...o,gain:.85,vitesse:m==='masse'||m==='epaule'?.86:1});if(doux.has(m))P.jouer('avant',{...o,gain:.4});return true}
   if(!doux.has(m))return false;rumeur.jouer('ecu'+un(1,2),{...o,gain:.5,vitesse:alea(.9,1.02)});P.jouer(m==='gourdin'?'gourdin':'avant',{...o,gain:.6});return true}
  if(p.armed&&p.weapon!=='hands'){if(bois(p)||m==='gourdin'){P.jouer('gourdin',{...o,gain:.85,vitesse:1.12});return true}if(doux.has(m)){P.jouer('avant',{...o,gain:.85});tole(p,.12,1.1);return true}tole(p,.72,1.04);return true}
  const fer=P.couvert(p,'brasG')||P.couvert(p,'brasD');P.jouer('avant',{...o,gain:doux.has(m)||m==='gant'?.95:.7});if(!fer&&(m==='lame'||m==='masse'))P.jouer(m==='lame'?'tranche':'masse',{...o,gain:.5});if(fer)tole(p,doux.has(m)?.14:.5,.95);return true}
 const juste=(p,kind)=>t-p.guardTime<.235&&kind!=='onde'&&(p===a||p.sharp),muette=p=>!(hasShield(p)&&p.look?.ecu!=='couvercle'||acier(p))
 P.parade=e=>{const p=e.p;if(!P.on||!P.pret()||!p||!muette(p))return false;P.jouer(hasShield(p)?'couvercle':bois(p)?'gourdin':'paume',{...ici(p),gain:1,vitesse:1.06});return true}
 P.brise=e=>{const p=e.p;if(!P.on||!P.pret()||!p||P.fer(p))return false;P.jouer('lourd',{...ici(p),gain:.8,vitesse:.88});P.jouer('saisie',{...ici(p),gain:.5});return true}
 P.chute=(e,nom)=>{const p=e.p;if(!P.on||!P.pret()||!p||P.couvert(p,'torse'))return false;P.jouer('tombe',{...ici(p),gain:nom==='drop'?.85:.5+.03*(e.loss||0),vitesse:nom==='drop'?1:1.18});return true}
 {const k0=fight.knock;fight.knock=(p,q,kind,spot)=>{
  if(P.on)p.mat26=!P.couvert(p,spot?.z||'torse')&&!(p.guarding&&P.fer(p))
  if(P.on&&P.main(q,kind)){
   if(P.pret()){
    if(spot||!p.guarding){const F=p.fatal10;if(P.choc({p,q,kind,spot:spot||{z:'torse'},full:F?.t===t?F.full:0},true))return sonne(p,'choc')}
    else if(juste(p,kind)&&muette(p))return true
    else if(P.pare({p,q,kind},true))return sonne(p,'bloc')}
   if(spot&&!spot.nu&&!P.couvert(p,spot.z))return k0(p,q,kind,{...spot,nu:true})}
  return k0(p,q,kind,spot)}}
 {const s0=fight.swish;fight.swish=p=>{if(P.on&&!acier(p)&&!bois(p)){foley(near9(1180,.1),near9(260),.13,.17);return true}return s0(p)}}
 {const s0=fight.spot;fight.spot=(p,q,kind,h)=>{const s=s0(p,q,kind,h);if(s&&!s.nu&&s.fx==='block'&&!P.couvert(p,s.z)){s.fx='mild';s.peau=true}return s}}
 {const c0=clang;clang=()=>{if(P.on&&P.pret()&&!P.fer(a)&&!P.fer(b)&&P.jouer('paume',{...ici(a),gain:.9}))return;c0()}}
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'||name==='look')P.veiller()
  else if(P.pret()&&P.on&&(name==='grip'||name==='escape')){const p=e?.p||a;if(!P.couvert(p,'torse'))P.jouer('saisie',{...ici(p),gain:name==='grip'?.95:.7,vitesse:name==='grip'?1:1.14})}})
 {const n0=enableAudio;enableAudio=x=>{n0(x);P.veiller();if(typeof setTimeout==='function')setTimeout(P.veiller,1500)}}
 if(typeof depart==='object'&&depart.quand&&typeof setTimeout==='function')depart.quand(()=>setTimeout(P.veiller,4000))
}
//@@ fers.js
'use strict'
// De vraies prises de son, taillées et superposées par atelier/fers.py (e-fers.mp3 ; sources dans entrees-LICENSE.txt). Tant que la bande n'est pas là : les voix de poings.js, de rumeur.js et de bruits.js, comme avant.
const fers29={on:true,bande:null,clap:0,dernier:'',index:{tole1:[0.03,0.46],tole2:[0.54,0.46],tole3:[1.05,0.46],tole4:[1.56,0.46],tole5:[2.07,0.46],tole6:[2.58,0.46],heaume1:[3.09,0.66],heaume2:[3.8,0.66],heaume3:[4.51,0.66],heaume4:[5.22,0.66],heaume5:[5.93,0.66],bois1:[6.64,0.42],bois2:[7.11,0.42],bois3:[7.58,0.42],bois4:[8.05,0.42],bois5:[8.52,0.42],croise1:[8.99,0.7],croise2:[9.74,0.7],croise3:[10.49,0.7],croise4:[11.24,0.7],croise5:[11.99,0.7],croise6:[12.74,0.7],juste1:[13.49,1.02],juste2:[14.56,1.02],juste3:[15.63,1.02],hache1:[16.7,0.52],hache2:[17.27,0.52],hache3:[17.84,0.52],hache4:[18.41,0.52],pique1:[18.98,0.38],pique2:[19.41,0.38],pique3:[19.84,0.38],pique4:[20.27,0.38],ecrase1:[20.7,0.7],ecrase2:[21.45,0.7],ecrase3:[22.2,0.7],ecrase4:[22.95,0.7],enfonce1:[23.7,0.56],enfonce2:[24.31,0.56],enfonce3:[24.92,0.56],boum1:[25.53,0.92],boum2:[26.5,0.92],boum3:[27.47,0.92],gantelet1:[28.44,0.42],gantelet2:[28.91,0.42],gantelet3:[29.38,0.42],gantelet4:[29.85,0.42],gantelet5:[30.32,0.42],gantelet6:[30.79,0.42],cogne1:[31.26,0.38],cogne2:[31.69,0.38],cogne3:[32.12,0.38],cogne4:[32.55,0.38],botte1:[32.98,0.44],epaule1:[33.47,0.6],botte2:[34.12,0.44],epaule2:[34.61,0.6],botte3:[35.26,0.44],epaule3:[35.75,0.6],chair1:[36.4,0.44],chair2:[36.89,0.44],chair3:[37.38,0.44],chair4:[37.87,0.44],chair5:[38.36,0.44],vole1:[38.85,0.305],vole2:[39.205,0.305],vole3:[39.56,0.305],vole4:[39.915,0.305],vole5:[40.27,0.305],vole6:[40.625,0.305],file1:[40.98,0.24],file2:[41.27,0.24],file3:[41.56,0.24],file4:[41.85,0.24],fauche1:[42.14,0.36],fauche2:[42.55,0.36],fauche3:[42.96,0.36],fauche4:[43.37,0.36],brasse1:[43.78,0.47],brasse2:[44.3,0.47],brasse3:[44.82,0.47],arme1:[45.34,0.8],arme2:[46.19,0.8],arme3:[47.04,0.8],piece1:[47.89,0.66],piece2:[48.6,0.66],piece3:[49.31,0.66],piece4:[50.02,0.66],piece5:[50.73,0.66],ecusol1:[51.44,0.68],ecusol2:[52.17,0.68],homme1:[52.9,0.74],homme2:[53.69,0.74],homme3:[54.48,0.74],homme4:[55.27,0.74]}}
{
 const F=fers29,P=poings26,alea=(a0,a1)=>a0+(a1-a0)*Math.random(),familles={},ranger=()=>{for(const k in familles)delete familles[k];for(const n in F.index)(familles[n.replace(/\d+$/,'')]??=[]).push(n)}
 ranger();F.familles=familles
 let octets=null,enRoute=false,essais=0,decode=false
 F.veiller=()=>{
  if(F.bande||R.software||typeof fetch!=='function'||typeof location!=='object'||location.protocol==='file:')return
  if(!octets){if(enRoute||essais>3)return;enRoute=true;essais++;fetch('e-fers.mp3?v=60',{priority:'low'}).then(r=>r.ok?r.arrayBuffer():null).then(o=>{octets=o},()=>{}).finally(()=>{enRoute=false});return}
  if(decode||!sound||!audioOn()||typeof ouverture16==='object'&&ouverture16.calme&&!ouverture16.calme())return;decode=true
  new Promise((ok,non)=>{const p=sound.decodeAudioData(octets,ok,non);p?.catch?.(non)}).then(b=>{const x=b.getChannelData(0),k=min(x.length,Math.floor(b.sampleRate*.1));let haut=0,i=0;for(let q=0;q<k;q++)haut=max(haut,abs(x[q]));while(i<k&&abs(x[i])<haut*.35)i++;F.clap=i/b.sampleRate-.0005;F.bande=b;octets=null},()=>{octets=null}).finally(()=>{decode=false})}
 F.pret=()=>F.on&&!!F.bande&&!!rumeur.bande
 const vu={};F.jouer=(famille,o={})=>{const L=familles[famille];if(!L||!F.pret())return false;let k=Math.floor(Math.random()*L.length);if(L.length>1&&k===vu[famille])k=(k+1)%L.length;vu[famille]=k;F.dernier=famille;return rumeur.jouer(L[k],{gain:1,...o,vitesse:(o.vitesse||1)*alea(.95,1.06)})}
 const ici=p=>({x:p.x,z:p.z}),lame={sword:['tole',1],sun:['tole',1.1],spear:['pique',1],axe:['hache',1],hammer:['ecrase',1]},ecu={sword:1,sun:1.05,spear:1.14,axe:.90,hammer:1}
 const juste=(p,q,kind)=>(fight.juste?.(p,q)??t-p.guardTime<.235)&&kind!=='onde'&&(p===a||p.sharp),deFer=p=>p.armed&&lame[p.weapon]&&p.etatArme!==3,bouclier=p=>hasShield(p)&&p.look?.ecu!=='couvercle'
 const faits=new Map(),fait=(p,quoi)=>{faits.set(p,{quoi,t});return true},deja=(p,quoi)=>{const f=faits.get(p);if(f?.quoi!==quoi)return false;faits.delete(p);return t-f.t<(typeof wire!=='undefined'&&wire?.7:.06)}
 F.choc=(e,ici9)=>{
  const {p,q,kind,spot}=e;if(!F.pret()||!p||!q)return false;if(!ici9&&deja(p,'choc'))return true;const m=P.main(q,kind);if(!m)return false
  const z=spot?.z||'torse',fer=P.couvert(p,z),o=ici(p),pts=e.full||e.points||0,fort=pts>=9||q.art==='percee'||!p.hp,g=.80+.022*min(9,e.points||4)
  if(m==='gant'){if(fer)F.jouer('cogne',{...o,gain:g*.9,vitesse:z==='tete'?1.14:1});else{F.jouer('gantelet',{...o,gain:g*1.06,vitesse:z==='tete'?1:.92});if(fort)P.jouer('lourd',{...o,gain:.5,vitesse:.92})}return true}
  if(m==='lame'||m==='masse'){
   if(!fer){if(m==='masse'){P.jouer('masse',{...o,gain:1});F.jouer('chair',{...o,gain:.35,vitesse:.72});return true}
    if(typeof gore!=='undefined'&&!gore)return false;F.jouer('chair',{...o,gain:g,vitesse:q.weapon==='axe'?.88:q.weapon==='spear'?1.12:1});if(fort)P.jouer('lourd',{...o,gain:.4,vitesse:.94});return true}
   const [f,v]=lame[q.weapon]
   if(z==='tete'){F.jouer(m==='masse'?'ecrase':'heaume',{...o,gain:g,vitesse:q.weapon==='axe'?.90:q.weapon==='spear'?1.10:1});F.jouer(m==='masse'?'heaume':f,{...o,gain:m==='masse'?.55:.38,vitesse:m==='masse'?.74:v});if(p===a)F.jouer('heaume',{gain:.22,vitesse:.66,plat:true})}
   else F.jouer(f,{...o,gain:g,vitesse:v*(z==='torse'?.95:1.06)})
   if(fort&&m!=='masse')P.jouer('lourd',{...o,gain:.34,vitesse:.86})
   return true}
  if(!fer)return false
  if(m==='botte')F.jouer('botte',{...o,gain:g});else if(m==='epaule')F.jouer('epaule',{...o,gain:.95});else if(m==='plaque')F.jouer('homme',{...o,gain:1,vitesse:.9});else if(m==='pousse'){F.jouer('cogne',{...o,gain:.5,vitesse:.84});P.jouer('saisie',{...o,gain:.4})}else return false
  return true}
 F.pare=(e,ici9)=>{
  const {p,q,kind}=e;if(!F.pret()||!p||!q)return false;if(!ici9&&deja(p,'bloc'))return true;const m=P.main(q,kind),o=ici(p);if(!m||m==='gourdin')return false
  const dur=m==='lame'||m==='masse'
  if(bouclier(p)){if(m==='masse')F.jouer('enfonce',{...o,gain:1});else if(dur)F.jouer('bois',{...o,gain:.92,vitesse:ecu[q.weapon]||1});else if(m==='epaule'||m==='plaque')F.jouer('enfonce',{...o,gain:.85,vitesse:.92});else F.jouer('bois',{...o,gain:.62,vitesse:.80});return true}
  if(hasShield(p))return false
  if(deFer(p)){if(!dur){if(m!=='gant'&&m!=='botte')return false;F.jouer('cogne',{...o,gain:.6,vitesse:1.12});return true}F.jouer('croise',{...o,gain:.86,vitesse:m==='masse'?.78:q.weapon==='axe'?.88:q.weapon==='spear'?1.08:1});if(m==='masse')F.jouer('cogne',{...o,gain:.7,vitesse:.72});return true}
  if(!P.couvert(p,'brasG')&&!P.couvert(p,'brasD'))return false
  if(dur)F.jouer(lame[q.weapon][0],{...o,gain:.78,vitesse:1.1});else if(m==='gant'||m==='botte')F.jouer('cogne',{...o,gain:.7});else return false
  return true}
 F.parade=e=>{const p=e.p;if(!F.pret()||!p)return false;if(deja(p,'juste'))return true;if(!bouclier(p)&&!deFer(p))return false;F.jouer('juste',{...ici(p),gain:.80});if(bouclier(p))F.jouer('bois',{...ici(p),gain:.5,vitesse:1.12});return true}
 F.brise=e=>{const p=e.p;if(!F.pret()||!p||!P.fer(p))return false;const o=ici(p);if(bouclier(p))F.jouer('enfonce',{...o,gain:1,vitesse:.84});else if(deFer(p))F.jouer('croise',{...o,gain:.9,vitesse:.70});else F.jouer('cogne',{...o,gain:1,vitesse:.72});F.jouer('homme',{...o,gain:.36,vitesse:1.2});return true}
 F.chute=(e,nom)=>{const p=e.p;if(!F.pret()||!p||!P.couvert(p,'torse'))return false;F.jouer('homme',{...ici(p),gain:nom==='drop'?.85:.42+.03*(e.loss||0),vitesse:nom==='drop'?.96:1.2});return true}
 {const k0=fight.knock;fight.knock=(p,q,kind,spot)=>{
  if(F.pret()&&p&&q){p.mat26=!P.couvert(p,spot?.z||'torse')&&!(p.guarding&&P.fer(p))
   if(spot||!p.guarding){const X=p.fatal10;if(F.choc({p,q,kind,spot:spot||{z:'torse'},full:X?.t===t?X.full:0,points:X?.t===t?X.points:0},true))return fait(p,'choc')}
   else if((bouclier(p)||deFer(p))&&P.main(q,kind)&&juste(p,q,kind)){if(F.parade({p}))return fait(p,'juste')}
   else if(F.pare({p,q,kind},true))return fait(p,'bloc')}
  return k0(p,q,kind,spot)}}
 {const air={sword:['vole',1,.40],sun:['vole',1.06,.42],spear:['file',1,.40],axe:['fauche',1,.46],hammer:['brasse',1,.56]},s0=fight.swish;fight.swish=p=>{const L=F.pret()&&deFer(p)&&air[p.weapon];if(!L)return s0(p);F.jouer(L[0],{...ici(p),gain:L[2]*(p.geste==='appuye'?1.25:1),vitesse:L[1]*(p.geste==='appuye'?.88:1)});return true}}
 {const c0=fight.clink;fight.clink=(force=1,kind='plaque')=>{if(kind==='membre'||!F.pret())return c0(force,kind);F.jouer(kind==='arme'?'arme':kind==='ecu'?'ecusol':'piece',{gain:.16+.42*force,plat:true})}}
 {const b0=fight.boom;fight.boom=c=>{if(!F.pret())return b0(c);F.jouer('boum',{gain:.80+.3*c,vitesse:1.06-.14*c});return true}}
 {const c0=clang;clang=()=>{if(P.fer(a)||P.fer(b)){if(F.jouer('croise',{gain:.8}))return}c0()}}
 listeners.push(name=>{if(name==='round'||name==='town'||name==='look')F.veiller()})
 {const n0=enableAudio;enableAudio=x=>{n0(x);F.veiller();if(typeof setTimeout==='function')setTimeout(F.veiller,2300)}}
 if(typeof depart==='object'&&depart.quand&&typeof setTimeout==='function')depart.quand(()=>setTimeout(F.veiller,5200))
}
//@@ allant.js
'use strict'
const allant={on:true,
 part:{hands:.95,sword:.88,sun:.88,spear:.8,axe:.74,hammer:.66},
 geste:{plongeant:.8,fauche:.82,revers:1,appuye:.72,tete:.85},
 leve:.8,pied:.5,prise:.8,lancer:.6,
 choc:.09,
 suit:[9,3.4],
 plus:.12,
 suite:.62,frappe:.76,garde:.68,
 feinte:.24,prixFeinte:.03,repos:1.7,
 arts:{
  percee:{nom:'Percée',base:w=>w==='axe'||w==='hammer'?'plongeant':'appuye',d:.84,dmg:1.35,garde:1.2,pas:.95,prix:1.7,pousse:1.35},
  volte:{nom:'Volte',base:()=>'revers',d:.9,dmg:1.12,garde:1,pas:1.08,prix:1.15,pousse:1},
  retrait:{nom:'Retrait',base:()=>'revers',d:.86,dmg:.85,garde:.8,pas:1.05,prix:1,pousse:1.5},
  riposte:{nom:'Riposte',base:w=>w==='spear'?'plongeant':'revers',d:.8,dmg:1.35,garde:1.3,pas:1,prix:.8,pousse:1.1}},
 ordre:['','percee','volte','retrait','riposte']}
{
 const A=allant,humain=p=>p===a||!!wire,rangDe=p=>clamp((forceQui(p)-.35)/.8)
 const pousse=(p,q)=>{const c=controls();return {f:c.strength,h:c.dir,e:angleDiff(c.dir,angle(p,q))}}
 A.allure=p=>{
  if(!A.on)return p.k==='hit'&&p.held&&p.geste==='appuye'?.315:0
  if(p.k==='hit'){const g=p.geste,v=A.part[p.weapon]*(p.art?A.arts[p.art].pas:g?A.geste[g]:1)*(p.held&&g==='appuye'?A.leve:1);return p.done&&t-(p.porteA??-9)<A.choc?v*.5:v}
  return p.k==='kick'?A.pied:p.k==='grip'?A.prise:p.k==='throw'?A.lancer:0
 }
 fight.enMarche=p=>A.on&&p===a&&p.k==='hit'&&controls().strength>.1
 function suivre(p,q,d){
  if(p.franc26||p.k!=='hit'&&p.k!=='kick'&&p.k!=='grip')return
  const avant=p.k==='hit'?p.geste?gestes[p.geste].at[0]:.39:.37,v=A.suit[p.u<avant?0:1]*(humain(p)?1:.1+.24*rangDe(p))*d;p.dir+=clamp(angleDiff(angle(p,q),p.dir),-v,v)
 }
 function rivalMarche(p,q,L,d){
  if(p.k!=='hit'||p.held||p.repli)return
  const f=rangDe(p),but=(porteeMax(p.weapon,clef9(p))||2.2)-.3,avant=!p.done&&p.u<(p.geste?gestes[p.geste].at[1]:.5);let v=0,h=p.dir
  if(avant)v=L>but?min((L-but)/.14,mix(.8,3,f)):L<1.9?-.8:0;else if(L<but)v=-mix(.2,1.1,f)
  if(v)move(p,h,v*A.part[p.weapon]*(fight.pace?.(p)??1)*d)
 }
 fight.allant=(p,q,L,d)=>{
  if(roam?.active||wire&&p===b)return
  if(p===a){const k=A.allure(p);if(k){const c=controls();if(c.strength>.05)move(p,c.dir,4.92*c.strength*k*(fight.pace?.(p)??1)*(1-.3*(fight.mou?.(p)||0))*d)}}else if(A.on&&bot)rivalMarche(p,q,L,d)
  if(A.on)suivre(p,q,d)
 }
 const elanDe9=p=>{const q=other(p);if(!A.on||p!==a||q.agonie||q.k==='fall')return 1;const o=pousse(p,q);return o.f>.1?clamp(.15+.85*cos(o.e)):.3}
 {const f0=fight.fente;fight.fente=p=>f0(p)*elanDe9(p)}
 {const s0=fight.step;fight.step=(p,u,d)=>p===a&&p.held?0:s0(p,u,d)*(p.held?1:elanDe9(p))}
 {const t0=fight.touche;fight.touche=(p,q,u,L)=>t0(p,q,u,A.on&&humain(p)&&!roam?.active?L-A.plus:L)}
 listeners.push((name,e)=>{
  if(name!=='act')return;const p=e.p;p.franc26=false;if(e.k!=='hit')return
  if(A.on&&p===a&&!wire&&!fight.locked&&!roam?.active&&dist(p,other(p))>fight.reach(p)+1.3){const c=controls();p.dir=c.strength>.1?c.dir:p.h;p.franc26=true}
 })
 fight.froid=p=>A.on&&bot&&!wire?1+.6*clamp((forceQui(p)-.72)/.4)*min(1,(p.pressure||0)/2):1
 const puissance=q=>q.geste==='appuye'?(gestes.appuye.dmg+.9*(q.charge||0))*(masters[q.weapon].dmg||1):q.geste?gestes[q.geste].dmg:1
 {const f0=fight.power;fight.power=q=>f0(q)*(q.k==='hit'&&q.art?A.arts[q.art].dmg/puissance(q):1)}
 {const g0=fight.guard;fight.guard=(p,q,kind)=>g0(p,q,kind)*(kind==='hit'&&q.k==='hit'&&q.art?A.arts[q.art].garde/(q.geste==='appuye'?gestes.appuye.guard*.75:gestes[q.geste]?.guard||1):1)}
 {const l0=fight.label;fight.label=()=>a.k==='hit'&&a.art?A.arts[a.art].nom:l0?.()||''}
 A.jouer=(p,k,side=0)=>{
  const o=A.arts[k];if(!o||p.k!=='hit'||armless(p))return false
  p.enArt=true;setStyle(p,o.base(p.weapon),side);p.enArt=false;Object.assign(p,{art:k,artA:t,held:0,charge:0});p.d*=o.d
  if(energie.on)regler(p,weaponStats[p.weapon].force**.7*energie.simple*o.prix);signal('art',{p,k});return true
 }
 A.choisir=p=>{
  if(!A.on||armless(p)||roam?.active||school)return null
  const q=other(p),o=pousse(p,q),cote=o.f>.1?sin(o.e)>0?-1:1:p.dodgeSide>0?1:-1;if(q.k==='fall'||q.agonie)return null
  if(t-(p.fuite9??-9)<.4&&fight.fraiche(p))return {k:'riposte',side:cote}
  if(o.f<.35)return null
  const e=abs(o.e);if(e<=.8)return fight.mur(p)?{k:'percee',side:0}:null
  return t-(p.artA??-9)<A.repos?null:e>2.2?{k:'retrait',side:p.second?-1:1}:{k:'volte',side:cote}
 }
 const rivalArt=(p,q)=>{
  const r=rangDe(p),h=Math.random();if(t-(p.fuite9??-9)<.5)return h<.6*r&&fight.fraiche(p)?['riposte',p.dodgeSide>0?1:-1]:null
  const w=angle(q,p),v=((q.x-(q.x26??q.x))*sin(w)+(q.z-(q.z26??q.z))*cos(w))*60
  if(v<-1.6)return h<.6*r&&fight.mur(p)?['percee',0]:null
  return !q.k&&h<.16*r&&t-(p.artA??-9)>A.repos?['volte',p.orbit>0?1:-1]:null
 }
 const decider=p=>{const g=A.choisir(p);if(g&&A.jouer(p,g.k,g.side)){if(g.k==='percee')p.suite9=0}else fight.simple?.(p)}
 {const s0=fight.strike;fight.strike=p=>{
  p.art=null;p.suite9=t-(p.dernier9??-9)<1.25?(p.suite9||0)+1:1;p.dernier9=t;s0(p)
  if(p===a){if(!p.geste&&!p.held)decider(p)}
  else if(p.artVu){const k=p.artVu;p.artVu=null;A.jouer(p,k,p.cote)}
  else if(A.on&&bot&&!wire&&!p.geste){const g=rivalArt(p,other(p));if(g&&A.jouer(p,g[0],g[1]))p.d*=1.14;else fight.simple?.(p)}
 }}
 {const h0=holdStrike;holdStrike=(p,d)=>{const simple=!p.geste;h0(p,d);if(p===a&&simple&&!p.held&&!p.geste&&p.k==='hit')decider(p)}}
 {const s0=setStyle;setStyle=(p,k,side)=>{p.art=null;s0(p,k,side)}}
 listeners.push((name,e)=>{
  if(name==='act'&&e.k!=='hit')e.p.art=null
  else if((name==='hit'||name==='guard')&&e.kind==='hit'&&e.q?.k==='hit'){e.q.porteA=t;const o=e.q.art&&A.arts[e.q.art];if(o&&o.pousse>1&&name==='hit'&&e.p.k!=='fall')glisser9(e.p,e.h,.22*(o.pousse-1)/.35)}
  else if(name==='tick'){for(const p of fighters)if(p.k==='evade')p.fuite9=t;a.x26=a.x;a.z26=a.z}
  if(name==='round'||name==='town')for(const p of fighters)Object.assign(p,{art:null,artVu:null,suite9:0,dernier9:-9,fuite9:-9,porteA:-9,artA:-9,franc26:false})
 })
 const servi=p=>p.k==='hit'?p.done||p.vide9:p.k==='kick'?p.done||p.u>.6:false
 const libere=p=>{p.k='';p.u=0;p.force=0;p.held=0}
 listeners.push(name=>{
  if(name!=='tick'||!A.on||roam?.active||paused||closing>0)return
  if(servi(a)){
   const S=fight.seuils?.(a);if(a.u>(S?.garde??A.garde)&&pointerGuard()&&!a.carry&&fight.able?.(a,'guard')!==false)libere(a)
   else if(buffered&&t<=buffered.until&&a.u>(buffered.key==='evade'?S?.suite??A.suite:S?.frappe??A.frappe))libere(a)
  }else if(a.k==='evade'&&a.u>.7&&buffered?.key==='hit'&&t<=buffered.until)libere(a)
 })
 {const q0=queueAction;queueAction=key=>{
  if(key==='evade'&&A.on&&!roam?.active&&!paused&&a.k==='hit'&&!a.done&&a.u<A.feinte&&!(a.held&&a.geste==='appuye')&&!(wire&&t<wire.hold)){libere(a);a.art=null;depenser(a,A.prixFeinte);act(a,'evade');signal('feint');return}
  q0(key)
 }}
 {const k0=keyPose;keyPose=p=>{const o=k0(p),m=A.on&&!p.light?1-.85*min(1,p.v||0):1;for(let j=0;j<4;j++)o.feet[j]*=m;return o}}
 tells.push(o=>{if(a.k==='hit'&&a.art)o.T9=A.ordre.indexOf(a.art)})
 hears.push((d,w)=>{const k=d.k==='hit'&&A.ordre[d.T9|0]||null;if(d.c!==w.c)b.artVu=k;else if(k&&b.k==='hit'&&!b.done&&b.art!==k)A.jouer(b,k,b.cote)})
 hints.unshift(['allant','Avance ou recule en frappant : la lame suit',()=>A.on])
 hints.splice(2,0,['arts','Frappe en allant de côté ou en reculant : un autre coup',()=>A.on])
 listeners.push((name,e)=>{if(name==='art'&&e.p===a)learn9('arts');if(name==='hit'&&e.q===a&&e.kind==='hit'&&controls().strength>.5)A.marche=(A.marche||0)+1,A.marche===6&&learn9('allant')})
}
//@@ poigne.js
'use strict'
const poigne={on:true,
 marge:.5,
 memoire:.38,
 esquive:.16,
 reponse:.9,
 sortes:['','hit','kick','rush','grip']}
{
 const P=poigne;moves.push('grip','shove','slam')
 const dire=s=>{const w=wire;w.mot={i:(w.mot?.i||0)+1,s:P.sortes.indexOf(s),c:w.mine,t}}
 {const e0=echo;echo=(p,h,kind)=>{if(P.on&&kind!=='grip'&&P.sortes.includes(kind)&&!evading(p)&&p.k!=='fall'&&!(closing>0)&&p.hp)dire(kind);return e0(p,h,kind)}}
 function prendre(p,q){
  drop(q);q.loot=null;q.guarding=false;Object.assign(p,{k:'hold',u:0,d:moveTimes.hold,done:false,force:0,geste:null,held:0});Object.assign(q,{k:'held',u:0,d:moveTimes.hold,done:false,force:0,geste:null,held:0,air:null,alt:0})
  p.gripDir=p.h=angle(p,q);q.h=p.h+PI;if(q===a)buffered=null
  foley(440,87,.17,.27);say(p===a?'Avance, oriente et pousse':'',.93);signal('grip',{p,q})
 }
 {const g0=tryGrip;tryGrip=(p,q)=>{
  if(!wire)return g0(p,q)
  if(!P.on||p===b||closing>0||q.k==='fall'||q.air||abs(p.floor-q.floor)>.68||dist(p,q)>2.4||cos(angle(p,q)-p.dir)<.6)return
  dire('grip');prendre(p,q);wire.prise={id:wire.mot.i,t,sur:false}
 }}
 {const h0=holdStep;holdStep=(p,q,d)=>{
  if(!wire||p===a)return h0(p,q,d)
  p.gripDir=p.h;const r=mix(1.66,1.31,ease(p.u/.17)),x=p.x-sin(p.h)*r,z=p.z-cos(p.h)*r
  q.h+=angleDiff(p.h+PI,q.h)*min(1,d*18);if(abs(level(x,z)-p.floor)<.72&&hypot(x,z)<radius){q.x=mix(q.x,x,min(1,d*20));q.z=mix(q.z,z,min(1,d*20))}
 }}
 const lacher=()=>{if(a.k==='hold'||a.k==='held')releaseHold(a);wire.prise=null}
 function rate(etat){
  const tenait=a.k==='hold';lacher();if(etat===2){
   const w=angle(b,a),cote=(b.act||0)%2?1:-1;if(!a.air&&a.k!=='fall'){a.k='';act(a,'hurt');Object.assign(a,{dir:w,force:3.6,landed:false,d:degage.ouvert,spin:cote});if(energie.on)a.tenue=max(0,a.tenue-.1)}
   Object.assign(b,{contre9:t+.95,geste8:{t:0,d:.5,genre:'prise',cote}});clang();tone(294,196,.26,'triangle',.13);hitStop=max(hitStop,.05);if(typeof jolt==='function')jolt(w,1.1);say('Il se dégage !',1.1)
  }else if(tenait)say(etat===4?'Saisie repoussée':'Il t’échappe !',.9)
 }
 const auPlusPres=(w,R)=>w.trace.reduce((m,q)=>min(m,hypot(q.x-R.x,q.z-R.z)),hypot(a.x-R.x,a.z-R.z))
 function honorer(w,R){
  const abri=closing>0||!a.hp||a.k==='fall'||a.air||evading(a)||t-(w.esquive??-9)<P.esquive||abs(a.floor-R.f)>.85,L=auPlusPres(w,R)
  if(R.s==='grip'){
   const dire4=e=>{w.reponse={id:R.i,e,t}}
   if(abri||a.k==='held'||a.k==='hold'||L>2.4+P.marge)return dire4(3)
   if(a.guarding&&t-a.guardTime<.3){clang();burst(a,angle(b,a),'block');say('Saisie repoussée');return dire4(4)}
   prendre(b,a);w.tenu=t;w.lache=false;return dire4(1)
  }
  if(abri||w.frappe===R.c||w.c-R.c>1||a.k==='held'&&R.s!=='kick')return
  if(L>(R.s==='hit'?fight.reach(b):R.s==='kick'?2.21:1.96)+P.marge)return
  const h=angle(b,a),g=R.s==='hit'&&b.k==='hit'&&b.geste?gestes[b.geste]:null;if(b.k===R.s)b.done=true;w.frappe=R.c
  impact(a,h,R.s==='rush'?9.65:R.s==='kick'?9.47:weaponStats[b.weapon].force*(g?g.push:1),false,R.s)
 }
 tells.push(o=>{const w=wire,m=w?.mot,r=w?.reponse;if(m&&t-m.t<1.6)o.J=[m.i,m.s,m.c];if(r&&(a.k==='held'||t-r.t<1.6))o.P=[r.id,r.e]})
 const entiers=(v,n)=>Array.isArray(v)&&v.length===n&&v.every(x=>Number.isInteger(x)&&x>=0&&x<1e9)
 hears.push((d,w)=>{
  if(!P.on)return
  if(entiers(d.J,3)&&d.J[0]>(w.entendu||0)){w.entendu=d.J[0];const s=P.sortes[d.J[1]];if(s)w.reclame={i:d.J[0],s,c:d.J[2],x:d.x,z:d.z,f:d.f}}
  if(a.k==='held'&&d.k!=='hold'&&d.k!=='grip')w.lache=true
  if(w.prise&&entiers(d.P,2)&&d.P[0]===w.prise.id){if(d.P[1]===1)w.prise.sur=true;else rate(d.P[1])}
 })
 {const m0=mimic;mimic=d=>{
  if(!P.on||!wire)return m0(d)
  const tenu=a.k==='held'&&b.k==='hold',h=finite(d.r,99)?d.r:b.h
  if(tenu)releaseHold(b)
  if(b.k==='held'&&a.k==='hold')lacher()
  if(d.k==='grip'||d.k==='shove'||d.k==='slam'){
   if(closing>0)return;Object.assign(b,{k:'',u:0,done:false,air:null,alt:0});act(b,d.k);b.dir=h
   if(tenu&&d.k!=='grip')impact(a,h,d.k==='slam'?6.6:13.2,false,d.k)
   return
  }
  m0(d)
 }}
 listeners.push((name,e)=>{
  const w=wire;if(!w||!P.on)return
  if((name==='hit'||name==='guard'||name==='parry')&&e.p===a&&e.q===b&&P.sortes.includes(e.kind||'hit'))w.frappe=w.c
  else if(name==='parry'&&e.p===a)w.frappe=w.c
  else if(name==='escape'&&e.p===a&&w.reponse?.e===1)w.reponse={id:w.reponse.id,e:2,t}
  if(name!=='tick')return
  w.trace??=[];if(evading(a))w.esquive=t
  const R=w.reclame;if(R){w.reclame=null;honorer(w,R)}
  w.trace.push({x:a.x,z:a.z,t});while(w.trace[0].t<t-P.memoire)w.trace.shift()
  if(a.k==='held'&&(w.lache||t-w.tenu>moveTimes.hold+.8)){releaseHold(a);w.lache=false}
  const p=w.prise;if(p){if(a.k!=='hold')p.fin??=t;if(p.fin){if(t-p.fin>1)w.prise=null}else if(!p.sur&&t-p.t>P.reponse)rate(3)}
 })
}
//@@ escrime.js
'use strict'
const escrime={option:keep.get('dirigee',false)===true,force:null,sens:'',compte:{nette:0,faux:0,face:0},
 prix:{nette:.35,face:1.35,faux:1.25},passe:.6,biais:.6,ouvert:.6,vite:.4}
escrime.actif=()=>!wire&&!school&&bot&&!roam?.active&&(escrime.force??(escrime.option||modeCourant==='garde'))
escrime.regler=on=>{escrime.option=!!on;keep.set('dirigee',!!on)}
const sensDe=q=>{
 const g=q.k==='hit'?q.geste:null,w=q.weapon;if(g==='plongeant')return 'haut'
 if(g==='appuye')return w==='hammer'?'haut':w==='axe'?q.gaucher?'droite':'gauche':'face'
 if(g==='tete'||!g&&(w==='spear'||w==='hands'))return 'face'
 return (q.cote||(q.second?-1:1))*(q.gaucher?-1:1)>0?'gauche':'droite'
}
{
 const E=escrime,alea=(m,n)=>m+(n-m)*Math.random(),de=L=>L[Math.floor(Math.random()*L.length)],tous=['gauche','droite','haut','face']
 const delai9=f=>clamp(.98-.44*f,.46,.82),haltes={'':[.19,.27],plongeant:[.3,.41],fauche:[.28,.38],revers:[.25,.35]}
 fight.lent=p=>{
  if(p===a||p.k!=='hit'||p.geste==='appuye'||p.geste==='tete'||(p.cible||a)!==a||!E.actif())return 1
  const g=p.geste||'',h=haltes[g];if(!h||p.u<h[0]||p.u>=h[1])return 1
  const base=(g?gestes[g].at[0]:.39)*p.d,plus=max(0,delai9(forceQui(p))-base),pas=(h[1]-h[0])*p.d;return pas/(pas+plus)
 }
 const eleve=p=>{
  if(p===a||p.k!=='hit'||p.geste&&p.geste!=='revers'||!p.sword.visible||(p.cible||a)!==a||!E.actif())return 0
  const s=sensDe(p);if(s==='face'||s==='haut')return 0;const h=haltes[p.geste||''];return ease((p.u-.03)/(h[0]-.03))*(1-ease((p.u-h[1]+.01)/.07))
 },bord9=p=>sensDe(p)==='gauche'?1:-1
 {const vise0=aimSword;aimSword=function(p,heading,pitch,roll,D,E9,gap){
  const w=eleve(p);if(w>.01){const c=bord9(p),H=p.h-c*.62,P9=1.12;if(D){D.lerp(V(-sin(H)*cos(P9),sin(P9),-cos(H)*cos(P9)),w*.9).normalize()}else{heading+=angleDiff(H,heading)*w;pitch=mix(pitch,P9,w)}}
  vise0(p,heading,pitch,roll,D,E9,gap)
 }}
 {const ferme0=fight.steady;fight.steady=(p,q,kind)=>ferme0?.(p,q,kind)||p!==a&&kind==='hit'&&p.k==='hit'&&!p.done&&p.u>.12&&!(q.k==='hit'&&q.geste)&&p.balance<4&&E.actif()&&(p.fermeE===p.act||p.sureE!==p.act&&(p.sureE=p.act,Math.random()<clamp(.95*(forceQui(p)-.35),0,.7))&&(p.fermeE=p.act,true))}
 const reste9=p=>{const g=p.geste||'',at=g?gestes[g].at[0]:.39;return clamp(1-p.u/at)}
 const lit9=f=>clamp(.3+.62*(f-.4),.2,.8),memoire=[]
 {const garde0=rivalGuards;rivalGuards=(p,q,L)=>{
  let g=garde0(p,q,L);if(!E.actif())return g
  if(!g&&!p.k&&q.k==='hit'&&!q.done&&!q.held&&q.act!==p.vuE&&L<3){p.vuE=q.act;if(Math.random()<.34*forceQui(p)&&fight.able?.(p,'guard')!==false&&p.tenue>.2){p.guardUntil=t+.45;p.wait=max(p.wait,.1);g=true}}
  if(!g){p.cleE=null;p.sens9='';return g}
  const vient=q.k==='hit'&&!q.done?sensDe(q):null,cle=vient?q.act+(q.geste||'')+q.cote:'veille'
  if(p.cleE!==cle||!vient&&t>(p.changeE||0)){p.cleE=cle;p.changeE=t+alea(.5,1.1)
   const encore=vient&&memoire.length>2&&memoire.slice(-3).every(s=>s===vient)?.22:0
   p.sens9=vient?Math.random()<lit9(forceQui(p))+encore?vient:de(tous.filter(s=>s!==vient)):de(tous)}
  return g
 }}
 listeners.push((name,e)=>{if(name==='round')memoire.length=0;else if((name==='hit'||name==='guard')&&e.q===a&&e.kind==='hit'){memoire.push(sensDe(a));if(memoire.length>6)memoire.shift()}})
 {const force0=fight.guard;fight.guard=(p,q,kind)=>force0(p,q,kind)*(p.prixE||1)}
 {const soak0=fight.soak;fight.soak=(p,q,kind,spot,full)=>{const n=soak0(p,q,kind,spot,full);return p.passeE?max(1,Math.round(n*p.passeE)):n}}
 {const frappe=impact;impact=(p,h,power,object=false,kind=object?'barrel':'hit')=>{
  if(kind!=='hit'||object||!p.guarding||cos(p.h-h)>=-.22||!E.actif())return frappe(p,h,power,object,kind)
  const q=other(p);if(melee.actif&&(p===a?q!==melee.vrai:q!==a))return frappe(p,h,power,object,kind)
  const vient=sensDe(q),mien=p.sens9||'face',juste=mien===vient
  if(!juste&&mien!=='face'){
   E.compte.faux++;p.tenue=max(.04,p.tenue-guardCost(kind,q)*(fight.guard?.(p,q,kind)??1)*E.prix.faux*.6);p.rest=t+.7;p.guarding=false;p.passeE=E.passe
   try{return frappe(p,h,power,object,kind)}finally{p.passeE=0;p.jugeE={t,ok:false,s:vient};if(p===a)say('Mauvais côté !',.8)}
  }
  const vif=t-max(p.guardTime,p.sensA||-9)<.235&&(p===a||p.sharp),avant=p.guardTime;p.guardTime=juste&&vif?t:-9;p.prixE=juste?E.prix.nette:E.prix.face
  try{
   const plein=Math.round(weaponStats[q.weapon].damage*(fight.power?.(q)??1)),ou=juste?null:fight.spot?.(p,q,kind,h),r=frappe(p,h,power,object,kind)
   if(!juste){
    E.compte.face++;const n=max(1,Math.round((fight.soak?.(p,q,kind,ou,plein)??plein)*E.biais));damage(p,n);if(!p.hp)tumble(p,h,power);else if(p===a&&p.guarding)say('Entamé · tourne ta garde',.8);p.jugeE={t,ok:false,s:vient};return r}
   E.compte.nette++;p.jugeE={t,ok:true,s:vient}
   if(q.k==='hit'&&!vif){q.k='';act(q,'hurt');if(q.k==='hurt')Object.assign(q,{force:2.6,dir:h+PI,spin:1,landed:false,d:E.ouvert});if(p!==a)p.wait=min(p.wait,.06);p.contre9=t+.75;tone(880,1760,.18,'triangle',.1);if(p===a)say('Parade nette ! Frappe !',.85)}
   signal('nette',{p,q,sens:vient});return r
  }finally{p.prixE=0;p.guardTime=avant}
 }}
 const cotesEcran=()=>{const x=cos(a.h)*cos(yaw)+sin(a.h)*sin(yaw);return x<-.2?-1:1}
 const vers=s=>{const c=cotesEcran();return s==='gauche'?c>0?'gauche':'droite':s==='droite'?c>0?'droite':'gauche':s},poser=s=>{if((a.sens9||'')===s)return;a.sens9=s;a.sensA=t;if(s){tone(520,700,.05,'triangle',.05);globalThis.navigator?.vibrate?.(8)}}
 let doigt=null
 document.addEventListener('pointerdown',e=>{if(e.target?.closest?.('#guard')&&E.actif())doigt={id:e.pointerId,x:e.clientX,y:e.clientY}},{capture:true,passive:true})
 document.addEventListener('pointermove',e=>{
  if(!doigt||e.pointerId!==doigt.id||!E.actif())return
  const dx=e.clientX-doigt.x,dy=e.clientY-doigt.y,L=hypot(dx,dy),r=($('#guard').getBoundingClientRect?.().width||80);if(L>r*.98){return}
  e.stopImmediatePropagation?.();poser(L<13?'':dy<0&&-dy>abs(dx)*.9?'haut':abs(dx)>abs(dy)*.8?vers(dx<0?'gauche':'droite'):'')
 },{capture:true})
 for(const n of ['pointerup','pointercancel'])document.addEventListener(n,e=>{if(doigt?.id===e.pointerId){doigt=null;poser('')}},{capture:true,passive:true})
 const touches={KeyU:'gauche',KeyO:'droite',KeyI:'haut'}
 document.addEventListener('keydown',e=>{if(touches[e.code]&&pointerGuard()&&E.actif())poser(vers(touches[e.code]))})
 document.addEventListener('keyup',e=>{if(touches[e.code]&&a.sens9)poser('')})
 E.poser=poser
 const place={gauche:[-.3,.05,.06,0,-.62,.16],droite:[.4,.05,-.06,0,.66,-.2],haut:[.14,.46,.04,-.5,0,.1]}
 const droit14=[0,0,0,0,0,0],orient=p=>p.guarding&&E.actif()?place[p.sens9]:null
 {const bras0=fight.bras;fight.bras=(p,A,B)=>{
  bras0?.(p,A,B);const k=orient(p),o=p.tourneE??={x:0,y:0,z:0,rx:0,ry:0,rz:0},m=k||droit14,f=part14(.3);o.x+=(m[0]-o.x)*f;o.y+=(m[1]-o.y)*f;o.z+=(m[2]-o.z)*f;o.rx+=(m[3]-o.rx)*f;o.ry+=(m[4]-o.ry)*f;o.rz+=(m[5]-o.rz)*f
  const e9=eleve(p);if(e9>.01){const c=bord9(p)*(p.gaucher?-1:1);(p.gaucher?A:B).lerp(V(c*(c>0?.74:.3),1.02,c>0?-.1:-.5),e9*.92)}
  if(!hasShield(p)||p.block<.05)return;const w=p.block;if(E.actif()&&p.pare9){A.x-=p.pare9.x*w;A.y-=p.pare9.y*w;A.z-=p.pare9.z*w}
  A.x+=o.x*w;A.y+=o.y*w;A.z+=o.z*w
 }}
 {const bouger=animate;animate=(p,d)=>{bouger(p,d);const o=p.tourneE;if(o&&p.block>.05&&abs(o.rx)+abs(o.ry)+abs(o.rz)>.01){p.shield.rotation.x+=o.rx*p.block;p.shield.rotation.y+=o.ry*p.block;p.shield.rotation.z+=o.rz*p.block}}}
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){doigt=null;for(const p of fighters)Object.assign(p,{sens9:'',sensA:-9,cleE:null,jugeE:null,passeE:0,prixE:0});return}
  if(name!=='tick')return
  if(a.sens9&&!pointerGuard())a.sens9=''
  if(!E.actif())return
  for(const p of fighters){
   if(p===a||p.k!=='hit'||p.presE===p.act||(p.cible||a)!==a)continue
   if(!p.elanE||p.elanE!==p.act){p.elanE=p.act;p.wait*=E.vite}
   const h=haltes[p.geste||''];if(p.geste&&p.geste!=='revers'||p.u<h[1]-.012)continue
   p.presE=p.act;const f=forceQui(p);if(p.weapon!=='spear'&&p.weapon!=='hands'&&f>=.95&&Math.random()<.14+.5*max(0,f-1)&&dist(p,other(p))<3.4){if(p.geste)p.cote*=-1;else p.second=!p.second;p.u=h[0]-.05; E.compte.feinte=(E.compte.feinte||0)+1}
  }
 })
 const dom=typeof document.createElement==='function'&&!!document.body,roses=new Map()
 const dessin='<svg viewBox="-60 -62 120 124"><path class="gauche" d="M-45-37Q-46 19-3 50"/><path class="droite" d="M45-37Q46 19 3 50"/><path class="haut" d="M-42-42Q-17-40 0-53Q17-40 42-42"/><path class="face" d="M0-15l13 14l-13 16l-13-16z"/></svg>'
 const rose=k=>{let o=roses.get(k);if(!o){const e=make('div','rose9 '+k);e.setAttribute('aria-hidden','true');e.innerHTML=dessin;document.body.append(e);roses.set(k,o={e,cle:''})}return o}
 const miroir9=(p,s)=>{const x=cos(p.h)*cos(yaw)+sin(p.h)*sin(yaw);return s==='gauche'?x>=0?'gauche':'droite':s==='droite'?x>=0?'droite':'gauche':s}
 function tracer(k,p,on){
  const o=rose(k);if(!on){if(o.cle){o.cle='';o.e.className='rose9 '+k}return}
  const frappe=p!==a&&p.k==='hit'&&!p.done&&p.u<(p.geste?gestes[p.geste].at[1]:.52)&&(p.cible||a)===a,juge=p===a?a.jugeE:p.jugeE,recent=juge&&t-juge.t<.4
  const menace=frappe?miroir9(a,sensDe(p)):'',tenu=p.guarding?miroir9(p,p.sens9||'face'):'',q=frappe?reste9(p):0
  const cle='rose9 '+k+' on'+(menace?' m-'+menace:'')+(tenu?' g-'+tenu:'')+(recent?juge.ok?' juste':' faux':'');if(o.cle!==cle){o.cle=cle;o.e.className=cle}
  if(frappe){o.e.style.setProperty('--p',(1-q).toFixed(2))}
  const h=melee.ecran(p,1.12),haut=melee.ecran(p,1.9),bas=melee.ecran(p,.4),T9=clamp(abs(bas.y-haut.y)*(p===a?.62:.98),44,innerHeight*.42);o.e.style.transform=`translate(${h.x.toFixed(1)}px,${h.y.toFixed(1)}px) scale(${(T9/120).toFixed(3)})`
 }
 {const cadre0=fight.cadre;fight.cadre=()=>{
  cadre0?.();if(!dom)return;const on=E.actif()&&!paused&&!ended&&!(closing>0)&&!(typeof stage==='object'&&stage)
  if(on)camera.updateMatrixWorld();tracer('lui',b,on&&b.hp>0&&b.k!=='fall');tracer('moi',a,on&&a.guarding)
  if(E.vu!==on){E.vu=on;document.body.classList.toggle('dirigee',on);const g=$('#guard');if(on&&!g.querySelector('.ways')){const s=document.createElement('span');s.innerHTML='<svg class="ways" viewBox="0 0 100 100" aria-hidden="true"><path class="haut" d="M50 3l10 10H40z"/><path class="gauche" d="M3 50l10-10v20z"/><path class="droite" d="M97 50l-10-10v20z"/></svg>';g.prepend(s.firstChild)}}
  if(on){const s=a.guarding?miroir9(a,a.sens9||''):'';if(E.sens!==s){E.sens=s;$('#guard').dataset.sens=s}}
 }}
 listeners.push((name,e)=>{
  if(name==='round'&&bot&&!wire)E.dire=2.2
  if(name==='tick'&&E.dire>0&&(E.dire-=e.d)<=0&&E.actif()&&(met9.dirigee||0)<2&&!stage&&!(closing>0)){learn9('dirigee',(met9.dirigee||0)+1);say('Glisse depuis Bloquer du côté du coup',3.6);b.wait=max(b.wait,1.6)}
 })
}
modes9.splice(1,0,{cle:'garde',nom:'Duel à la garde',phrase:'Bloque du côté d’où vient le coup.',regles:'Un bord de l’écu s’allume autour de ton rival : glisse le pouce depuis Bloquer de ce côté-là, à gauche, à droite ou en haut. Sans glisser, tu arrêtes l’estoc. Bon côté, il s’ouvre. Mauvais côté, ta garde cède.',prime:'40 pièces, plus selon la force du rival',camps:[1,1],niveaux:tousNiveaux,image:'mode-garde.webp',progres:()=>gagnes9('garde')})
Object.defineProperty(modes9[1],'etat',{enumerable:true,get(){return gagnes9('garde')}})
listeners.push((name,e)=>{if(name==='end'&&e.win&&modeCourant==='garde'&&bot&&!wire&&!tour){annales.gagnes.garde=(annales.gagnes.garde||0)+1;annales.gagnes.duel=max(0,(annales.gagnes.duel||0)-1);garderAnnales()}})
//@@ phrase.js
'use strict'
const phrase={on:true,
 brut:.4,
 frappe:{f:[1,.86,.66,.5],choc:[1,.72,0,0],d:[1,1.05,1.22,1.36],garde:[1,.9,.6,.45],prix:[0,.25,.6,.9]},
 meme:{f:[1,.8,.6],choc:[1,.75,0],d:[1,1.08,1.22],garde:[1,.85,.6],suite:.75},
 pied:{f:[1,.5,.25],choc:[1,.5,0],d:[1,1.16,1.34],garde:[1,.5,.25],prix:[0,.5,1],suite:2.3},
 fuite:{mou:[0,.72,1],d:[1,1.06,1.14],prix:[0,1,2],suite:1.25},
 lien:{f:[1,1.12,1.3],choc:[1,.75,1],d:[1,.86,.8],rendu:.3,temps:.85,pousse:.62},
 bottes:{haut:'Fendoir',bas:'Croc',gauche:'Moulinet',droite:'Moulinet',tenu:'Coup de maître',avant:'Percée'},
 encaisse:2,souffle:1.5,
 sous:{garde:.5,part:.45},cote:.5,
 riposte:{temps:.9,d:.8,monte:.12},ouvert:.5,
 juste:.235,plus:.04,
 veiller:f=>clamp(1.3*(f-.9),0,.34),lire:f=>.12+.6*clamp((f-.6)/.56),
 pare:f=>clamp(.06+.6*(f-.35),.06,.6),reponse:f=>mix(.34,.17,clamp((f-.35)/.8)),
 sens:['','haut','bas','gauche','droite','tenu','avant']}
const phrase9=p=>p.ph9??={act:-1,av:null,sorte:'',n:0,file:0,finA:-9,dir:'',lien:0,lienA:-9,meme:0,sA:-9,f:1,choc:1,garde:1,fd:1,botte:'',rip:false,pied:0,piedA:-9,fuite:0,fuiteA:-9,riposte:-9,ouvert:-9,ech:0,echA:-9,chocs:0,chocA:-9,presse:-9,vu:-1,plan:'',rep:0,paye:-1,dit:'',attend:null,recul:-9,cote:1}
{
 const P=phrase,S=phrase9,loin=p=>!!wire&&p===b,attaques=new Set(['hit','kick','rush','grip','throw','pickup','loot'])
 const sensDe9=(k,side)=>k==='plongeant'?'haut':k==='fauche'?'bas':k==='appuye'?'tenu':k==='revers'?side<0?'gauche':'droite':'frappe'
 const dirigee=()=>typeof escrime==='object'&&escrime.actif()
 const fini=q=>closing>0||!!q.agonie||typeof acharne==='object'&&acharne.actif
 const debut=p=>{
  const s=S(p);if(s.act===p.act)return s
  s.act=p.act;s.av={n:s.n,file:s.file,finA:s.finA,dir:s.dir,lien:s.lien,lienA:s.lienA,meme:s.meme,sA:s.sA};s.f=s.choc=s.garde=s.fd=1;s.botte=s.sorte='';s.rip=p.k==='hit'&&t<s.riposte;if(p.k==='hit')s.riposte=-9;return s
 }
 function classer(p,sorte){
  const s=debut(p);if(loin(p))return
  Object.assign(s,s.av);p.d/=s.fd;Object.assign(s,{fd:1,f:1,choc:1,garde:1,botte:'',sorte});if(!P.on||fini(other(p)))return
  if(sorte==='frappe'){
   const F=P.frappe,suit=!s.rip&&t<s.finA,n=suit?s.n+1:1,file=suit?s.file+1:1,i=min(max(n-1,file-2),F.f.length-1)
   Object.assign(s,{n,file,finA:t+p.d*F.d[i]+P.brut,dir:'',lien:0,lienA:-9,meme:0,f:F.f[i],choc:F.choc[i],garde:F.garde[i],fd:F.d[i]})
   if(F.prix[i]&&s.paye!==p.act&&energie.on){s.paye=p.act;depenser(p,prixDe(p,'hit',null)*F.prix[i])}
  }else{
   const L=P.lien,M=P.meme,autre=sorte!==s.dir,lien=autre&&t<=s.lienA&&s.lien<2?s.lien+1:0,meme=!autre&&t-s.sA<p.d+M.suite?s.meme+1:0,j=min(meme,2)
   Object.assign(s,{n:0,file:0,finA:-9,dir:sorte,sA:t,lien,lienA:-9,meme,f:L.f[lien]*M.f[j],choc:L.choc[lien]*M.choc[j],garde:M.garde[j],fd:L.d[lien]*M.d[j],botte:lien===2?sorte:''})
   if(lien&&s.dit!==p.act+sorte){s.dit=p.act+sorte;if(energie.on&&s.paye!==p.act){s.paye=p.act;p.tenue=min(p.fond??1,p.tenue+P.lien.rendu*prixDe(p,'hit',p.geste,0))}signal('lien',{p,n:lien,sens:sorte,botte:s.botte})}
  }
  if(s.rip){s.fd*=P.riposte.d;s.f*=1+P.riposte.monte*min(4,s.ech-1)}
  p.d*=s.fd
 }
 fight.simple=p=>classer(p,'frappe')
 fight.mur=p=>P.on?(s=>s.lien>=1&&t<=s.lienA)(s9(p)):(p.suite9||0)>=3
 const s9=p=>{const s=S(p);return s.act===p.act&&p.k==='hit'&&s.av?s.av:s}
 fight.fraiche=p=>!P.on||S(p).fuite<2
 const rang=(s,k,K)=>{const n=t-s[k+'A']<K.suite?s[k]+1:1;s[k]=n;s[k+'A']=t;return min(n,K.d.length)-1}
 listeners.push((name,e)=>{
  if(name==='round'||name==='town'){for(const p of fighters)p.ph9=null;return}
  if(roam?.active)return
  if(name==='style'){const s=debut(e.p);s.fd=1;if(loin(e.p))recevoir();else if(!e.p.enArt)classer(e.p,sensDe9(e.k,e.side))}
  else if(name==='art'){if(!loin(e.p))classer(e.p,e.k==='percee'?'avant':'frappe')}
  else if(name==='act'){
   const {p,k}=e,s=debut(p);if(loin(p)){if(k==='hit'||k==='kick')recevoir();return}
   if(!P.on||fini(other(p)))return
   if(k==='kick'){
    const K=P.pied,suit=t<s.finA,file=suit?s.file+1:1,i=min(max(rang(s,'pied',K),file-2),K.f.length-1)
    if(!suit)s.n=0;Object.assign(s,{file,finA:t+p.d*K.d[i]+P.brut,sorte:'pied',f:K.f[i],choc:K.choc[i],garde:K.garde[i],fd:K.d[i]});p.d*=s.fd;if(K.prix[i])depenser(p,energie.prix.kick*K.prix[i])
   }
   else if(k==='evade'){const K=P.fuite,i=rang(s,'fuite',K);if(i){p.mou9=max(p.mou9||0,K.mou[i]);p.d*=K.d[i];depenser(p,energie.prix.evade*K.prix[i])}}
   else if(k==='hurt'){s.lien=0;s.lienA=-9}
  }
  else if(name==='vide'){const s=S(e.p);s.lien=0;s.lienA=-9}
  else if(name==='parry')passe(e.p,e.q)
  else if(name==='tick')battre(e.d)
 })
 const lame=(q,kind)=>P.on&&kind==='hit'&&q.k==='hit',pied=(q,kind)=>P.on&&kind==='kick'&&q.k==='kick'
 {const f0=fight.power;fight.power=q=>f0(q)*(P.on&&q.k==='hit'?S(q).f:1)}
 {const f0=fight.sway;fight.sway=q=>P.on&&q.k==='hit'&&S(q).choc<=0?-weaponStats[q.weapon].stagger:f0(q)}
 {const f0=fight.guard;fight.guard=(p,q,kind)=>f0(p,q,kind)*(lame(q,kind)||pied(q,kind)?S(q).garde:1)}
 {const f0=fight.soak;fight.soak=(p,q,kind,spot,full)=>{const n=f0?.(p,q,kind,spot,full)??full;return pied(q,kind)&&S(q).f<1?max(1,Math.round(n*S(q).f)):n}}
 fight.faible=(q,kind)=>(lame(q,kind)||pied(q,kind))&&S(q).choc<=0
 {const f0=fight.steady;fight.steady=(p,q,kind)=>{
  if(f0?.(p,q,kind))return true;if(!lame(q,kind)&&!pied(q,kind))return false
  const w=S(q),s=S(p);if(w.choc<=0)return true
  if(kind==='hit'&&w.sorte==='frappe'&&w.n>1&&p.k==='hit'&&p.geste==='plongeant'&&!p.done&&p.u>.16)return true
  return t-s.chocA<P.souffle&&s.chocs>=P.encaisse&&!(kind==='hit'&&w.lien>0)
 }}
 {const f0=fight.chancele;fight.chancele=(p,q,kind,spot,h)=>lame(q,kind)&&S(q).botte==='bas'?true:f0?.(p,q,kind,spot,h)}
 {const f0=fight.able;fight.able=(p,k,ask)=>P.on&&attaques.has(k)&&t<S(p).ouvert?false:f0?f0(p,k,ask):true}
 {const e0=evading;evading=p=>{if(!e0(p))return false;if(!P.on||p.k!=='evade'||t<(p.grace||0))return true;const q=other(p);return !(q&&q.k==='hit'&&q.geste==='revers'&&!q.art&&p.u>(S(q).botte?.04:P.cote))}}
 let paree=false
 const ouvrirSuite=q=>{const w=S(q);if(w.sorte&&w.sorte!=='frappe'&&w.sorte!=='pied'&&!w.botte)w.lienA=t+P.lien.temps}
 {const i0=impact;impact=(p,h,power,object=false,kind=object?'barrel':'hit')=>{
  const q=other(p);if(!P.on||object||roam?.active||!q)return i0(p,h,power,object,kind)
  if(loin(p)){const libre=p.k!=='evade'&&p.k!=='fall',r=i0(p,h,power,object,kind);if(libre&&lame(q,kind))ouvrirSuite(q);return r}
  const w=S(q),s=S(p),fer=lame(q,kind),botte=fer?w.botte:'',face=p.guarding&&cos(p.h-h)<-.22,sous=fer&&face&&q.geste==='fauche'&&!q.art&&!botte&&t-p.guardTime>P.sous.garde&&!dirigee(),fendu=fer&&face&&botte==='haut'
  const plein=sous?Math.round(weaponStats[q.weapon].damage*(fight.power?.(q)??1)):0,ou=sous?fight.spot?.(p,q,kind,h):null
  if(fer&&w.sorte!=='frappe'&&w.sorte&&!botte&&!q.art)power*=P.lien.pousse
  if(pied(q,kind)&&w.f<1)p.balance=(p.balance||0)-2*(1-w.f)
  paree=false;const etat=p.act,r=i0(p,h,power,object,kind);if(paree){paree=false;return r}
  if(fer&&(r||face))ouvrirSuite(q)
  if(face&&!r&&p.hp>0&&p.guarding){
   if(fendu){guardBreak(p,h);say(p===a?'Garde ouverte !':'Fendoir ! Sa garde s’ouvre',.95)}
   else if(sous){const n=max(1,Math.round((fight.soak?.(p,q,kind,ou,plein)??plein)*P.sous.part));damage(p,n);signal('sous',{p,q,n});if(!p.hp)tumble(p,h,power);else say(p===a?'Sous ton écu !':'Sous l’écu !',.8)}
  }
  if(r){
   if(!r||p.k==='hurt'&&p.act!==etat){if((fer||pied(q,kind))){p.d*=max(.35,w.choc);s.chocs=t-s.chocA<P.souffle?s.chocs+1:1;s.chocA=t}}
   s.lien=0;s.lienA=-9;S(q).chocs=0
   if(botte&&p.hp>0&&botte!=='tenu')say(P.bottes[botte]+' !',.8)
  }
  return r
 }}
 fight.juste=(p,q)=>{if(!P.on||dirigee())return undefined;return t-(p===a&&pointerGuard()?S(p).presse:p.guardTime)<P.juste+(q&&S(q).rip?P.plus:0)+(school?.12:0)}
 fight.paree=(p,q,h,kind='hit')=>{
  if(!P.on||kind!=='hit'&&kind!=='kick'||q.k==='fall'||q.air)return false
  const s=S(p),w=S(q),n=w.rip&&t-w.echA<2.6?w.ech+1:1;s.ech=w.ech=n;s.echA=w.echA=t;paree=true
  Object.assign(q,{k:'',u:0,force:0,held:0,charge:0,next:null,done:true});if(q===a){buffered=null;fight.press?.clear()}
  Object.assign(w,{ouvert:t+P.ouvert,lien:0,lienA:-9,n:0,file:0,finA:-9,riposte:-9,rip:false,recul:t,cote:q.second?-1:1,attend:null});q.contre9=0
  Object.assign(s,{riposte:t+P.riposte.temps,lien:0,lienA:-9,n:0,file:0,finA:-9,ouvert:-9,chocs:0});p.contre9=t+P.riposte.temps
  return true
 }
 const gamme=[523,659,784,988,1175,1397,1568]
 function passe(p,q){
  const s=S(p);if(!P.on||t-s.echA>.02)return
  const n=s.ech;if(n>1){const g=gamme[min(n-1,6)];tone(g,g*1.5,.15,'triangle',.13);later(()=>tone(g*1.5,g*2,.2,'triangle',.08),70);say('Échange ×'+n,.8);cheer(.5+.25*min(n,4));if(typeof jolt==='function')jolt(p.h,.5+.2*min(n,4))}
  hitStop=max(hitStop,.045+.012*min(n,4))
  const x=(p.x+q.x)/2,z=(p.z+q.z)/2,y=p.floor+1.25;if(!R.software&&typeof fumees==='object'&&fumees.eclair){fumees.eclair(x,y,z,.6+.12*min(n,4),.16);fumees.etincelles(x,y,z,angle(p,q),{n:8+4*min(n,5),v:4+.4*n,taille:.017,ouvert:4})}
  if(!bot||wire)return
  if(p!==a){const f=forceQui(p),r=P.reponse(f);p.wait=max(p.wait,r+.12);s.rep=Math.random()<clamp(.45+.7*(f-.35))?t+r:0}
  if(q!==a){q.wait=max(q.wait,P.ouvert+.05);S(q).plan='';S(q).vu=-1}
 }
 {const g0=rivalGuards;rivalGuards=(p,q,L)=>{
  const s=S(p);if(!P.on||wire||dirigee()||q.k!=='hit'||q.done||L>fight.reach(q)+.8)return g0(p,q,L)
  if(t>s.ouvert+.75){
   const w=S(q);if(!q.geste||q.art||q.held||p.k||s.vu===q.act||p.read===q.act||p.guardUntil>t)return g0(p,q,L)
   const reste=(gestes[q.geste].at[0]-q.u)*q.d;if(reste>.2)return w.lien?false:g0(p,q,L)
   s.vu=q.act;if(Math.random()>=(w.lien?P.lire:P.veiller)(forceQui(p))){if(!w.lien)return g0(p,q,L);p.read=q.act;return false}
   p.read=q.act
   if(w.botte==='haut'||armless(p)){p.orbit=Math.random()<.5?-1:1;act(p,'evade');p.wait=.06;return false}
   p.sharp=false;p.guardUntil=t+.42;p.wait=.16;return true
  }
  if(s.vu!==q.act){s.vu=q.act;const r=Math.random(),v=P.pare(forceQui(p))*Math.pow(.88,s.ech-1);s.plan=r<v?'juste':r<v+.3?'bloque':r<v+.42?'fuit':''}
  const reste=((q.geste?gestes[q.geste].at[0]:.394)-q.u)*q.d
  if(s.plan==='juste'){if(!q.held&&reste<.17){p.sharp=true;p.guardUntil=t+.26;return true}return false}
  if(s.plan==='bloque'){p.sharp=false;p.guardUntil=t+.4;return true}
  if(s.plan==='fuit'&&!q.held&&reste<.17){s.plan='';p.orbit=Math.random()<.5?-1:1;act(p,'evade');p.wait=.1}
  return p.guardUntil>t
 }}
 let tenait=false
 function battre(){
  const g=pointerGuard();if(g&&!tenait)S(a).presse=t;tenait=g
  const s=S(a);if(s.attend&&t>=s.ouvert){const k=s.attend;s.attend=null;if(!a.k&&!g&&t<s.ouvert+.12)queueAction(k);else a.next=null}
  if(!P.on||!bot||wire||paused||closing>0)return
  for(const p of fighters){
   if(p===a)continue;const w=S(p),q=other(p)
   if(w.rep&&t>=w.rep){w.rep=0;if(!p.k&&p.hp>0&&t>=w.ouvert&&q.hp>0&&q.k!=='fall'&&dist(p,q)<fight.reach(p)+.35){p.guardUntil=0;p.guarding=false;rivalPlan?.(p,q,'attack');act(p,'hit');p.wait=max(p.wait,.45)}}
   if(p.k==='hit'&&p.done&&p.u>.64&&t<=w.lienA&&w.vuL!==p.act&&p.tete9?.suite?.length&&t<p.tete9.suiteA){w.vuL=p.act;if(Math.random()<clamp(.15+.8*(forceQui(p)-.7),0,.85)){Object.assign(p,{k:'',u:0,force:0,held:0});p.wait=0}}
  }
 }
 fight.seuils=p=>{
  if(!P.on)return null;const s=S(p);if(s.act!==p.act)return null
  if(p.k==='kick')return s.pied>1?{frappe:.97,suite:.9,garde:.9}:null
  if(p.k!=='hit')return null;if(s.botte)return {frappe:.93,suite:.8,garde:.8}
  if(s.sorte==='frappe'&&s.n>2||s.meme>1)return {frappe:.97,suite:.88,garde:.92}
  const n=p.next;return n&&t<=s.lienA&&sensDe9(n.k,n.side)!==s.dir?{frappe:.6}:null
 }
 const jouable=()=>P.on&&!roam?.active&&!paused&&!(closing>0)&&!ended&&!a.k&&!a.carry&&!a.air&&!(wire&&t<wire.hold)
 {const q0=queueAction;queueAction=key=>{
  if(jouable()){const s=S(a);if(key==='hit'&&t<s.riposte&&pointerGuard()){a.guarding=false;act(a,'hit');return}
   if(t<s.ouvert&&attaques.has(key)){s.attend=key;return}}
  q0(key)
 }}
 {const c0=fight.call;fight.call=(k,side=0)=>{
  if(jouable()){const s=S(a);if(t<s.riposte&&pointerGuard()){a.next={k,side};a.guarding=false;act(a,'hit');return}if(t<s.ouvert){a.next={k,side};s.attend='hit';return}}
  c0(k,side)
 }}
 {
  const cloche=(u,a9,b9,c,d)=>ease((u-a9)/(b9-a9))-ease((u-c)/(d-c)),part=p=>{const s=p.ph9;if(!s||t-s.recul>.62||p.k&&p.k!=='evade')return 0;return cloche((t-s.recul)/.62,0,.13,.4,1)*(1-.9*(p.block||0))}
  const corps0=fight.corps;fight.corps=(p,d)=>{const o=corps0?.(p,d),x=o&&!p.light?part(p):0;if(x>.01){const c=S(p).cote*(p.gaucher?-1:1);o.rx+=.34*x;o.ry-=.62*c*x;o.pz+=.13*x;o.py-=.05*x;o.tx-=.16*x;o.tz+=.12*c*x}return o}
  const bras0=fight.bras;fight.bras=(p,A,B)=>{bras0?.(p,A,B);const x=p.light?0:part(p);if(x>.01){const [X,Y,g]=p.gaucher?[B,A,-1]:[A,B,1];X.lerp(V(-.72*g,.34,-.12),.7*x);Y.lerp(V(.92*g,.98,.22),.95*x)}}
  const pointe0=fight.pointe;fight.pointe=p=>(pointe0?.(p)||0)+(p.light?0:.95*part(p))
 }
 {
  const dom=typeof document.createElement==='function'&&!!document.body,vu={},poser=(sel,cls,on)=>{const k=sel+cls;if(vu[k]===on)return;vu[k]=on;$(sel)?.classList.toggle(cls,on)}
  {const l0=fight.label;fight.label=()=>{const k=a.k==='hit'&&P.on?S(a).botte:'';return k&&k!=='tenu'&&k!=='avant'?P.bottes[k]:l0?.()||''}}
  const h0=updateHud;updateHud=()=>{
   h0();if(!dom)return;const s=S(a),on=P.on&&!roam?.active&&!ended,lie=on&&t<=s.lienA&&s.lien<2?s.dir:''
   poser('#hit','lien9',!!lie);if(vu.sens!==lie){vu.sens=lie;$('#hit').dataset.fait=lie}
   poser('#hit','lasse9',on&&(s.sorte==='frappe'&&(s.n>2||s.file>3)&&t<s.finA||s.meme>1&&t-s.sA<1.3)||on&&t<s.ouvert);poser('#kick','lasse9',on&&s.pied>0&&t-s.piedA>.4&&t-s.piedA<P.pied.suite*.85);poser('#evade','lasse9',on&&s.fuite>1&&t-s.fuiteA<P.fuite.suite*.9)
  }
 }
 const LOIS=1;tells.push(o=>{o.L9=LOIS});hears.push((d,w)=>{if(w.lois9!==undefined)return;w.lois9=finite(d.L9,99)?d.L9:0;if(w.lois9!==LOIS)w.dire9=roomClock()+5200})
 listeners.push((n,e)=>{const w=wire;if(n!=='tick'||!w?.dire9||closing||a.k||roomClock()<w.dire9)return;w.dire9=0;say(w.lois9<LOIS?nameOf(w.k)+' joue sur une page d’avant : qu’il ou elle la recharge':'Ta page date un peu : recharge-la après ce duel',4)})
 tells.push(o=>{if(a.k!=='hit'&&a.k!=='kick')return;const s=S(a);if(s.act===a.act)o.Q9=[s.f,s.choc,s.garde,s.fd,s.lien,P.sens.indexOf(s.botte),s.sorte==='frappe'?min(9,s.n):0].map(x=>Math.round(x*100)/100)})
 function recevoir(){
  const s=debut(b),q=P.on&&wire?.q9;b.d/=s.fd;Object.assign(s,{f:1,choc:1,garde:1,fd:1,lien:0,botte:'',n:0,sorte:b.k==='kick'?'pied':b.geste&&!b.art?'dirigee':'frappe'});if(!q)return
  Object.assign(s,{f:clamp(q[0],.25,1.95),choc:clamp(q[1]),garde:clamp(q[2],.25,1),fd:clamp(q[3],.6,1.7),lien:clamp(q[4]|0,0,2),botte:P.sens[q[5]|0]||'',n:clamp(q[6]|0,0,9)});b.d*=s.fd
 }
 hears.push((d,w)=>{w.q9=Array.isArray(d.Q9)&&d.Q9.length===7&&d.Q9.every(x=>finite(x,9)&&x>=0)?d.Q9:null;if(d.c===w.c&&b.k===d.k&&(b.k==='hit'||b.k==='kick'))recevoir()})
 const dire=(k,mot,s=2.6)=>{if((met9[k]||0)>1||school)return;learn9(k,(met9[k]||0)+1);say(mot,s)}
 hints.unshift(['lien','Glisse d’un côté, puis de l’autre, puis en haut : ça s’enchaîne',()=>P.on])
 listeners.push((name,e)=>{
  if(!P.on||roam?.active)return
  if(name==='lien'&&e.p===a){learn9('lien');tone(e.botte?660:520,e.botte?1320:780,.1,'triangle',e.botte?.1:.06)}
  else if(name==='art'&&e.p===a||name==='act'&&e.p===a&&e.k==='hit'){if(S(a).sorte==='frappe'&&(S(a).n===3||S(a).file===4))dire('matraque','La même frappe perd sa force : envoie l’épée ailleurs')}
  else if(name==='parry'&&e.q===a&&S(a).ech===1)dire('echange','Il a paré ! Bloque juste à temps sa riposte',2.2)
 })
}
//@@ bosses.js
'use strict'
const creux9={hammer:[.135,.05,1],axe:[.05,.034,2.7],sword:[.034,.015,2.6],sun:[.036,.017,2.6],spear:[.036,.02,1.2],hands:[.05,.009,1],kick:[.12,.021,1.1],rush:[.19,.02,1.2],barrel:[.15,.034,1.1],slam:[.17,.024,1],onde:[.1,.014,1],sol:[.17,.022,1.1],lutte:[.055,.012,1]}
const bossesDe=p=>p.bosses9??=[]
const bossL=V(),bossN=V(),bossT=V(),bossM=new T.Matrix4()
function surPiece(p,os,P){
 if(os===21){
  const F=p.worn?.ecu&&faceDe(p.worn.ecu.m.geometry);if(!F)return null
  bossL.copy(P).applyMatrix4(bossM.copy(p.shield.matrixWorld).invert());let k=1;while(k>.05&&lireFace(F,bossL.x*k,bossL.y*k)>8)k-=.06;const x=bossL.x*k,y=bossL.y*k,z=lireFace(F,x,y);return {os,l:V(x,y,z>8?-.1:z),n:V(0,0,-1),d:hypot(bossL.x-x,bossL.y-y,bossL.z-z)}
 }
 const o=piecesDe(p).find(o=>o.os===os);if(!o)return null
 const f=o.f;bossL.copy(P).applyMatrix4(bossM.copy(o.o.matrixWorld).invert());if(os===20&&typeof surTole==='function'&&frontPris9.has(p.look?.heaume)&&p.worn?.heaume){const s=surTole(p.worn.heaume.m.geometry,bossL);if(s)return {os,l:s.l,n:s.n,d:s.l.distanceTo(bossL)}}
 const y=clamp(bossL.y,mix(f.y0,f.y1,.12),mix(f.y0,f.y1,.9)),a9=atan2(bossL.x,-bossL.z),i=Math.floor((a9/tau+1)*TA)%TA,b=min(TB-1,Math.floor((y-f.y0)/(f.y1-f.y0+1e-6)*TB)),r=f.r[b*TA+i]
 const h=(f.y1-f.y0)/TB,pente=clamp((f.r[min(TB-1,b+1)*TA+i]-f.r[max(0,b-1)*TA+i])/(2*h),-1.6,1.6),l=V(r*sin(a9),y,-r*cos(a9)),n=V(sin(a9),-pente,-cos(a9)).normalize();return {os,l,n,d:l.distanceTo(bossL)}
}
const osDeZone=(p,z)=>z==='ecu'?[21]:(z==='tete'?['heaume']:z==='torse'?['plastron','body']:zoneJoints(z)).map(n=>joints.indexOf(n))
function cabosser(p,z,P,arme,{force=1,h=0,geste='',cote=1}={}){
 if(z!=='ecu'&&(p.outfit!=='armure'||p.corps&&p.corps.fer[z]<=0)||z==='ecu'&&!hasShield(p))return null
 p.root.updateMatrixWorld(true);let m=null;for(const os of osDeZone(p,z)){const s=surPiece(p,os,P);if(s&&(!m||s.d<m.d-(os===0?.05:0)))m=s};if(!m)return null
 const [R9,f0,e]=creux9[arme]||creux9.sword,L=bossesDe(p),f=f0*clamp(force,.6,1.7),r=R9*(m.os===20||m.os>=1&&m.os<19?.86:1)*(.92+.08*force)
 const o=m.os===21?p.shield:piecesDe(p).find(x=>x.os===m.os).o;geste==='plongeant'||geste==='appuye'?bossT.set(-.4*sin(h),-1,-.4*cos(h)):bossT.set(-cote*cos(h),-.12,cote*sin(h));bossT.transformDirection(bossM.copy(o.matrixWorld).invert()).addScaledVector(m.n,-bossT.dot(m.n));if(bossT.lengthSq()<.01)bossT.set(0,1,0).addScaledVector(m.n,-m.n.y);bossT.normalize()
 const vieux=L.find(b=>b.os===m.os&&b.l.distanceTo(m.l)<.5*(b.r+r)*.8&&(b.e>1.5)===(e>1.5))
 if(vieux){vieux.f=min(vieux.f+f*.45,f0*1.9,.085);vieux.r=min(vieux.r*1.08,.2);vieux.n9++;montrerBosses(p);return vieux}
 const b9={os:m.os,z,l:m.l,n:m.n,t:bossT.clone(),r,f,e,arme,n9:1};if(L.length>=bosseMax){let i=0;L.forEach((b,k)=>{if(b.f*b.r<L[i].f*L[i].r)i=k});L.splice(i,1)}
 L.push(b9);montrerBosses(p);return b9
}
function montrerBosses(p){
 const S=p.cloak.userData.scars,L=bossesDe(p);if(!S.bosses)return;S.bosses.value=L.length
 L.forEach((b,i)=>{S.bosseAt.value[i].set(b.l.x,b.l.y,b.l.z,b.os);S.bosseVers.value[i].set(-b.n.x*b.f,-b.n.y*b.f,-b.n.z*b.f,b.r);S.bosseLong.value[i].set(b.t.x,b.t.y,b.t.z,b.e)})
}
listeners.push((name,e)=>{
 if(name==='mend'){e.p.bosses9=[];montrerBosses(e.p);return}
 if(name!=='dent'||!e.p.corps)return
 const {p,z,q,kind}=e,arme=kind==='hit'?e.weapon:kind;if(!creux9[arme])return
 const w=q?angle(p,q):p.h,P=p.touche9&&t-p.toucheA<.12?p.touche9:V(p.x-.4*sin(w),p.floor+(z==='ecu'?1.1:places[z]?.y??1.2)+.12*sin((p.act||0)*2.4),p.z-.4*cos(w))
 cabosser(p,z,P,arme,{force:kind==='hit'&&q?.k==='hit'?(q.geste==='appuye'?1.15+.45*(q.charge||0):q.geste==='plongeant'?1.2:1):1,h:e.h??w+PI,geste:e.geste||'',cote:e.cote||1})
})
//@@ masques.js
'use strict'
const brisures={on:true,dent:{force:.5,portee:.40,sol:6,life:22},corne:{force:.74,portee:.42,sol:4,life:60},reste:{force:.74,portee:.34,sol:4,life:40}}
const genre9=n=>n<10?'dent':n<20?'corne':'reste',numero9m=(z,x)=>{const n=Math.round(z*100);return n*2+(x<0&&!(n>24&&n<30)?1:0)},
 pieces9m=new Map(),creux9m=V()
function cassables(g){
 let L=pieces9m.get(g.uuid);if(L)return L
 L=[];const D=g.attributes.dye,P=g.attributes.position,X=g.index?.array,M=new Map()
 if(D&&X)for(let i=0;i<X.length;i+=3){const z=D.getZ(X[i]);if(z<.006||z>.4)continue;const c=numero9m(z,P.getX(X[i])+P.getX(X[i+1])+P.getX(X[i+2]));let o=M.get(c);if(!o)M.set(c,o={c,genre:genre9(c>>1),idx:[],lo:V(9,9,9),hi:V(-9,-9,-9)});for(let k=0;k<3;k++){const v=X[i+k];o.idx.push(v);creux9m.set(P.getX(v),P.getY(v),P.getZ(v));o.lo.min(creux9m);o.hi.max(creux9m)}}
 for(const o of M.values()){o.m=o.lo.clone().add(o.hi).multiplyScalar(.5);o.half=o.hi.clone().sub(o.lo).multiplyScalar(.5).toArray();L.push(o)}
 if(pieces9m.size>60)pieces9m.clear();pieces9m.set(g.uuid,L);return L
}
function serrer(g,o){
 if(o.axes)return o
 const P=g.attributes.position,L=[...new Set(o.idx)],c=V(),C=[0,0,0,0,0,0],v=V();for(const i of L)c.add(v.fromBufferAttribute(P,i));c.divideScalar(L.length)
 for(const i of L){v.fromBufferAttribute(P,i).sub(c);C[0]+=v.x*v.x;C[1]+=v.x*v.y;C[2]+=v.x*v.z;C[3]+=v.y*v.y;C[4]+=v.y*v.z;C[5]+=v.z*v.z}
 const par=q=>V(C[0]*q.x+C[1]*q.y+C[2]*q.z,C[1]*q.x+C[3]*q.y+C[4]*q.z,C[2]*q.x+C[4]*q.y+C[5]*q.z),x=V(1,.7,.4);for(let k=0;k<30;k++){x.copy(par(x));if(x.lengthSq()<1e-20){x.set(1,0,0);break}x.normalize()}
 const u=V(0,1,0);if(abs(x.y)>.9)u.set(1,0,0);u.addScaledVector(x,-u.dot(x)).normalize();const w=V().crossVectors(x,u),a9=.5*atan2(2*u.dot(par(w)),u.dot(par(u))-w.dot(par(w))),y=u.clone().multiplyScalar(cos(a9)).addScaledVector(w,sin(a9)),z=V().crossVectors(x,y)
 const lo=V(9,9,9),hi=V(-9,-9,-9);for(const i of L){v.fromBufferAttribute(P,i);c.set(v.dot(x),v.dot(y),v.dot(z));lo.min(c);hi.max(c)}
 o.axes=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));o.serre=hi.clone().sub(lo).multiplyScalar(.5).toArray();o.coeur=lo.add(hi).multiplyScalar(.5).applyQuaternion(o.axes);return o
}
function eclatDe(g,o){
 if(o.g)return o.g
 const map=new Map(),idx=o.idx.map(v=>{if(!map.has(v))map.set(v,map.size);return map.get(v)}),q=new T.BufferGeometry()
 for(const k of ['position','normal','dye','skinIndex','orne']){const A=g.attributes[k];if(!A)continue;const B=new A.array.constructor(map.size*A.itemSize);for(const [de,vers] of map)for(let c=0;c<A.itemSize;c++)B[vers*A.itemSize+c]=A.array[de*A.itemSize+c];q.setAttribute(k,new T.BufferAttribute(B,A.itemSize))}
 q.setIndex(idx);q.computeBoundingSphere();return o.g=q
}
function ebrecher(p){
 const w=p.worn?.heaume,S=p.casse9;if(!w)return
 const E=p.ebreche9,g=E&&w.m.geometry===E.q?E.g:w.m.geometry
 if(!S?.size){if(E&&w.m.geometry===E.q)w.m.geometry=E.g;return}
 let e=E;if(!e||e.g!==g){const q=new T.BufferGeometry();for(const k in g.attributes)q.setAttribute(k,g.attributes[k]);q.setIndex(new T.BufferAttribute(g.index.array.slice(),1));q.boundingSphere=g.boundingSphere;e=p.ebreche9={g,q,finesse:+p.light||0};if(typeof moules==='object'&&moules.has(g.uuid))moules.set(q.uuid,moules.get(g.uuid))}
 const X=g.index.array,Y=e.q.index.array,D=g.attributes.dye,P=g.attributes.position;let n=0
 for(let i=0;i<X.length;i+=3){const z=D.getZ(X[i]);if(z>.006&&z<.4&&S.has(numero9m(z,P.getX(X[i])+P.getX(X[i+1])+P.getX(X[i+2]))))continue;Y[n++]=X[i];Y[n++]=X[i+1];Y[n++]=X[i+2]}
 e.q.setDrawRange(0,n);e.q.index.needsUpdate=true;if(w.m.geometry!==e.q)w.m.geometry=e.q
}
const entiere9=p=>{const w=p.worn?.heaume;return w?p.ebreche9&&w.m.geometry===p.ebreche9.q?p.ebreche9.g:w.m.geometry:null}
function sauter(p,o,h,F){
 const S=p.casse9??=new Set();if(S.has(o.c))return false
 S.add(o.c);const R9=brisures[o.genre],m=p.worn.heaume.m
 if(!R.software&&typeof toss==='function'){
  const loin=heap.filter(x=>x.kind===o.genre&&x.life>.4);while(loin.length>=R9.sol)loin.shift().life=.4
  serrer(entiere9(p),o);const body=new T.Group(),k=new T.Mesh(eclatDe(entiere9(p),o),p.hard),inv=o.axes.clone().invert();k.quaternion.copy(inv);k.position.copy(o.coeur).applyQuaternion(inv).negate();k.castShadow=o.genre!=='dent';body.add(k);world.add(body);m.updateWorldMatrix(true,false)
  const a0=h+(Math.random()-.5)*1.3,v=(1.5+1.5*Math.random())*(.7+.5*F);toss(body,o.serre.map((x,i)=>i===2?x*.86:x),m.localToWorld(o.coeur.clone()),m.getWorldQuaternion(new T.Quaternion()).multiply(o.axes),[-sin(a0)*v,1.9+1.7*Math.random(),-cos(a0)*v],{owner:p,kind:o.genre,spin:o.genre==='dent'?16:10,life:R9.life})
 }
 return true
}
function briser(p,e){
 const w=p.worn?.heaume;if(!brisures.on||!w||!p.head.visible||p.outfit!=='armure')return 0
 const g=entiere9(p),L=cassables(g).filter(o=>!p.casse9?.has(o.c));if(!L.length)return 0
 const q=e.q,F=e.kind==='hit'?poidsDe(q,'hit'):e.kind==='lutte'?.62:e.kind==='barrel'||e.kind==='slam'?.9:.4,h=e.h??p.h
 w.m.updateWorldMatrix(true,false);const P=p.touche9&&t-p.toucheA<.14?w.m.worldToLocal(creux9m.copy(p.touche9)).clone():V((e.cote||1)*.16,e.geste==='plongeant'?.34:-.1,-.5)
 let n=0;const suite=L.map(o=>[max(0,o.m.distanceTo(P)-max(...o.half)*.5)+Math.random()*.05,o]).sort((x,y)=>x[0]-y[0])
 const veut={dent:F>1.15?3:F>.85?2:1,corne:F>1.4?2:1,reste:1}
 for(const [d,o] of suite){const R9=brisures[o.genre];if(!veut[o.genre]||F<R9.force||d>R9.portee*(.75+.35*F))continue;if(sauter(p,o,h,F)){veut[o.genre]--;n++;signal('brise',{p,q,genre:o.genre})}}
 if(n){ebrecher(p);if(typeof burst==='function')burst(p,h,'block',1.66)}
 return n
}
listeners.push((name,e)=>{
 if(name==='dent'&&e.z==='tete'&&e.kind!=='sol'&&e.p.corps)briser(e.p,e)
 else if(name==='mend'||name==='revive'){if(e.p.casse9?.size){e.p.casse9.clear();ebrecher(e.p)}}
 else if(name==='brise'){
  if(e.genre==='dent')tone(2150+700*Math.random(),1900,.06,'triangle',.07);else{foley(1250,190,.11,.34);tone(320+80*Math.random(),150,.14,'triangle',.12);cheer(.7)}
 }
 else if(name==='round'){for(const p of fighters)if(frontPris9.has(p.look?.heaume)){const g=entiere9(p);if(g?.index)for(const o of cassables(g))serrer(g,o)}}
 else if(name==='tick')for(const p of fighters)if(p.casse9?.size&&p.worn?.heaume&&p.worn.heaume.m.geometry!==p.ebreche9?.q)ebrecher(p)
})
const tolesDe9=new Set([hue.metal,hue.trim,hue.brass,hue.gold,hue.bright,hue.laque,hue.noire,hue.blanche,hue.os,hue.ecaille,hue.cuir])
function surTole(g,P){
 const X=g.index.array,A=g.attributes.position.array,D=g.attributes.dye.array,N=g.attributes.normal.array,h=hypot(P.x,P.z)||1e-6,sx=P.x/h,sz=P.z/h,fin=min(X.length,g.drawRange.count)
 for(const dy of [0,.03,-.03,.07,-.07,.13,-.13]){
  const y=P.y+dy;let best=.12,l=null
  for(let i=0;i<fin;i+=3){
   const a=X[i]*3,b=X[i+1]*3,c=X[i+2]*3,ya=A[a+1],yb=A[b+1],yc=A[c+1];if(ya>y&&yb>y&&yc>y||ya<y&&yb<y&&yc<y||!tolesDe9.has(D[a])||D[a+2]>.006&&D[a+2]<.4)continue
   const ua=A[a+2]*sx-A[a]*sz,ub=A[b+2]*sx-A[b]*sz,uc=A[c+2]*sx-A[c]*sz,det=(ub-ua)*(yc-ya)-(uc-ua)*(yb-ya);if(abs(det)<1e-9)continue
   const v=(-ua*(yc-ya)-(uc-ua)*(y-ya))/det,w=((ub-ua)*(y-ya)+ua*(yb-ya))/det;if(v<0||w<0||v+w>1)continue
   const k=1-v-w,r=(A[a]*k+A[b]*v+A[c]*w)*sx+(A[a+2]*k+A[b+2]*v+A[c+2]*w)*sz;if(r>best){best=r;l=[a,b,c,k,v,w]}
  }
  if(!l)continue;const [a,b,c,k,v,w]=l,n=V(N[a]*k+N[b]*v+N[c]*w,N[a+1]*k+N[b+1]*v+N[c+1]*w,N[a+2]*k+N[b+2]*v+N[c+2]*w).normalize();if(n.x*sx+n.z*sz<0)n.negate()
  return {l:V(sx*best,y,sz*best),n}
 }
 return null
}
if(typeof framing==='object')Object.assign(framing,{'heaume:samourai':[1.76,2.7,.46,1.86],'heaume:oni':[1.70,2.6,.50,1.84],'heaume:general':[1.70,2.75,.50,1.84],'heaume:dragon':[1.83,3.45,.42,1.90],'heaume:lion':[1.64,2.35,.46,1.80],'heaume:crane':[1.64,2.3,.46,1.80],'heaume:lune':[1.91,3.46,.42,1.95]})
passants.push(
 {nom:'Kaede Sang-Froid',mot:'Un seul geste, au bon moment',arme:'sword',look:tenue9('samourai','samourai','blanc','nuit','rond','obsidienne','soleil'),manner:{ruse:'riposte',guard:1.3,calm:1.05,rush:.4,coeur:.6,gout:{plongeant:1.6}}},
 {nom:'Le Démon du Gué',mot:'Il rit, puis il frappe',arme:'hammer',look:tenue9('dragon','oni','flamme','levant','rayon','braise','forge'),manner:{ruse:'tonnerre',speed:.94,calm:1.1,rush:.6,coeur:.95}},
 {nom:'Dame Wen',mot:'Elle commande, même seule',arme:'spear',look:tenue9('general','general','panache','pourpre','rayon','claire','rempart'),manner:{ruse:'estoc',guard:1.3,far:2.8,rush:.4,coeur:.6,gout:{appuye:1.6}}},
 {nom:'Gueule-Ouverte',mot:'Ne regarde pas dans sa bouche',arme:'axe',look:tenue9('jade','dragon','eventail','foret','rose','mer','renard'),manner:{ruse:'charges',speed:1.08,rush:.9,coeur:.8,gout:{revers:1.5}}},
 {nom:'Le Gardien du Seuil',mot:'Il ne bouge pas. Toi non plus',arme:'hammer',look:tenue9('or','lion','couronne','tournoi','rayon','claire','rempart'),manner:{ruse:'patience',guard:1.4,calm:1.2,rush:.3,coeur:.7}},
 {nom:'Le Roi d’Autrefois',mot:'Son royaume est parti, pas son bras',arme:'axe',look:tenue9('ebene','crane','blanc','hermine','noir','obsidienne','croix'),manner:{ruse:'enfonce',speed:.96,calm:1.05,coeur:.85,gout:{appuye:1.5}}},
 {nom:'Renarde de Minuit',mot:'Trois coups, dont deux pour rire',arme:'sword',look:tenue9('argent','lune','blanc','nuit','targe','rosee','renard'),manner:{ruse:'feinte',speed:1.2,calm:.8,rush:.5,coeur:.3,gout:{fauche:1.6}}})
forges9['samourai-sword']=(M,h)=>{
 const L=allonge9.sword,courbe9=u=>.030-.135*u*u,large=u=>u<.86?mix(.072,.058,u/.86):.058*sqrt(max(0,1-((u-.86)/.14)**1.8)),mince=u=>.032*mix(1,.76,u)*(u>.88?mix(1,.4,(u-.88)/.12):1)
 M.lame(-.2,-L,large,mince,{gorge:[.02,.70,.26,.5],arete:.5,onde:courbe9});M.bras(u=>[courbe9(u*.93)+large(u*.93)*.90,mix(-.2,-L,u*.93),mix(.020,.012,u),mix(.027,.016,u)],14,6,h.core,{orne:orne9.plat})
 M.pave(courbe9(0),0,-.222,.150,.076,.085,.014,h.gold,{orne:orne9.laiton})
 M.fut([[-.146,.03],[-.148,.112],[-.156,.128],[-.172,.128],[-.180,.112],[-.182,.04]],20,h.trim,{vif:true,orne:orne9.noir});M.virole(-.164,.127,.016,h.gold,{n:20,h:.007})
 for(let i=0;i<6;i++){const a=(i+.5)*tau/6;for(const [z,f] of [[-.183,PI/2],[-.145,-PI/2]])M.at(.083*sin(a),.083*cos(a),z,0,()=>M.clou(0,0,0,.017,h.gold,1,.5),{rx:-f})}
 fusee9(M,-.142,.262,.043,{cuir:h.ink,fil:h.cloth,tours:9,viroles:h.gold,ventre:.08});for(const [z,s] of [[-.03,1],[.10,-1]])M.pave(0,s*.040,z,.030,.014,.070,.006,h.gold,{orne:orne9.laiton})
 M.fut([[.262,.044],[.270,.056],[.300,.052],[.318,.030],[.322,0]],10,h.gold,{orne:orne9.laiton})
}
forges9['general-spear']=(M,h)=>forges9.spear(M,h,{fanion:null,cuir:h.camp,bague:h.gold,tete:(M,h,c,or)=>{
 const L=allonge9.spear;M.fut([[-1.40,.036],[-1.405,.060],[-1.47,.104],[-1.53,.096],[-1.555,.05]],14,h.camp,{orne:orne9.toile});for(let i=0;i<9;i++){const a=i*tau/9;M.at(0,0,0,0,()=>M.bras(u=>[mix(.082,.060,u)+.02*sin(PI*u),mix(-1.44,-1.27,u),mix(.026,.004,u),.020*(1-.7*u)],3,4,i%2?h.camp:h.plumeB,{orne:orne9.toile}),{rz:a})}
 douille9(M,c,or);M.fut([[-1.60,.050],[-1.615,.074],[-1.70,.080],[-1.78,.070],[-1.80,.05]],10,h.gold,{sx:1.1,orne:orne9.laiton});for(const s of [-1,1]){M.clou(.040,s*.062,-1.665,.018,h.camp,s,.8);M.clou(-.040,s*.062,-1.665,.018,h.camp,s,.8);for(const x of [-.062,-.022,.022,.062])M.bras(u=>[x*(1-.15*u),mix(-1.77,-1.85+abs(x)*.5,u),mix(.012,.002,u),mix(.012,.002,u)],2,4,h.ivory,{orne:0})}
 M.lame(-1.79,-L,u=>mix(.078,.066,u)*(u>.70?max(0,1-((u-.70)/.30)**1.7)**.8:1),u=>.036*mix(1,.5,u),{gorge:[0,.8,.22,.45],arete:.55,onde:u=>.034*sin(u*15.5)*(1-ease((u-.72)/.24)),crans:[0,.06,.12,.18,.24,.3,.36,.42,.48,.54,.6,.66,.72,.78,.84,.90,.95,.985,1]})
}})
//@@ allege.js
'use strict'
function* alleger11(g,cible,{miettes=0}={}){
 const A=g.attributes,X=g.index.array,F=X.length/3;if(F<=cible&&!miettes)return g
 const P=A.position.array,N=A.normal.array,D=A.dye.array,J=A.skinIndex,nv=A.position.count,noeud=new Int32Array(nv),par=new Map(),p=[]
 for(let i=0;i<nv;i++){const k=((Math.round((P[i*3]+3)*4500)*32768+Math.round((P[i*3+1]+3)*4500))*32768+Math.round((P[i*3+2]+3)*4500))*32+(J?J.getX(i):0);let n=par.get(k);if(n===undefined){n=p.length/3;par.set(k,n);p.push(P[i*3],P[i*3+1],P[i*3+2])}noeud[i]=n}
 const n=p.length/3,fn=new Int32Array(F*3),fw=new Int32Array(F*3),vif=new Uint8Array(F),adj=Array.from({length:n},()=>[]),Q=new Float64Array(n*10),mort=new Uint8Array(n),tour=new Int32Array(n);let reste=0
 for(let f=0;f<F;f++){const a=noeud[X[f*3]],b=noeud[X[f*3+1]],c=noeud[X[f*3+2]];if(a===b||b===c||a===c)continue;fn[f*3]=a;fn[f*3+1]=b;fn[f*3+2]=c;for(let k=0;k<3;k++)fw[f*3+k]=X[f*3+k];vif[f]=1;reste++;adj[a].push(f);adj[b].push(f);adj[c].push(f)}
 if(miettes){
  const chef=Int32Array.from({length:n},(_,i)=>i),haut=i=>{while(chef[i]!==i)i=chef[i]=chef[chef[i]];return i};for(let f=0;f<F;f++)if(vif[f]){chef[haut(fn[f*3])]=haut(fn[f*3+1]);chef[haut(fn[f*3+1])]=haut(fn[f*3+2])}
  const B=new Map();for(let i=0;i<n;i++){const h=haut(i),b=B.get(h)||[9,9,9,-9,-9,-9];for(let k=0;k<3;k++){b[k]=min(b[k],p[i*3+k]);b[k+3]=max(b[k+3],p[i*3+k])}B.set(h,b)}
  for(let f=0;f<F;f++)if(vif[f]){const b=B.get(haut(fn[f*3]));if(hypot(b[3]-b[0],b[4]-b[1],b[5]-b[2])<miettes){vif[f]=0;reste--}}}
 yield
 const plan=(i,a,b,c,d,w)=>{const o=i*10;Q[o]+=a*a*w;Q[o+1]+=a*b*w;Q[o+2]+=a*c*w;Q[o+3]+=a*d*w;Q[o+4]+=b*b*w;Q[o+5]+=b*c*w;Q[o+6]+=b*d*w;Q[o+7]+=c*c*w;Q[o+8]+=c*d*w;Q[o+9]+=d*d*w}
 let nx=0,ny=0,nz=0;const nor=(a,b,c)=>{a*=3;b*=3;c*=3;const ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2];nx=uy*vz-uz*vy;ny=uz*vx-ux*vz;nz=ux*vy-uy*vx}
 const bord=new Map();for(let f=0;f<F;f++){if(!vif[f])continue;const a=fn[f*3],b=fn[f*3+1],c=fn[f*3+2];nor(a,b,c);const L=sqrt(nx*nx+ny*ny+nz*nz)||1e-12,x=nx/L,y=ny/L,z=nz/L,d=-(x*p[a*3]+y*p[a*3+1]+z*p[a*3+2]);plan(a,x,y,z,d,L/2);plan(b,x,y,z,d,L/2);plan(c,x,y,z,d,L/2)
  for(let k=0;k<3;k++){const i=fn[f*3+k],j=fn[f*3+(k+1)%3],q=i<j?i*n+j:j*n+i,e=bord.get(q);bord.set(q,e===undefined?f:e>=0&&D[fw[e*3]*3]===D[fw[f*3]*3]?-1:e<0?e:-2-e)}}
 yield
 for(const [k,e] of bord){if(e===-1)continue;const f=e<0?-2-e:e,i=floor(k/n),j=k%n;nor(fn[f*3],fn[f*3+1],fn[f*3+2]);const ex=p[j*3]-p[i*3],ey=p[j*3+1]-p[i*3+1],ez=p[j*3+2]-p[i*3+2];let a=ey*nz-ez*ny,b=ez*nx-ex*nz,c=ex*ny-ey*nx;const L=sqrt(a*a+b*b+c*c)||1e-12;a/=L;b/=L;c/=L;const d=-(a*p[i*3]+b*p[i*3+1]+c*p[i*3+2]),w=(ex*ex+ey*ey+ez*ez)*1.6;plan(i,a,b,c,d,w);plan(j,a,b,c,d,w)}
 const cout=(i,j)=>{const o=i*10,x=p[j*3],y=p[j*3+1],z=p[j*3+2],dx=x-p[i*3],dy=y-p[i*3+1],dz=z-p[i*3+2];return x*(Q[o]*x+2*(Q[o+1]*y+Q[o+2]*z+Q[o+3]))+y*(Q[o+4]*y+2*(Q[o+5]*z+Q[o+6]))+z*(Q[o+7]*z+2*Q[o+8])+Q[o+9]+(dx*dx+dy*dy+dz*dz)*1e-6}
 let H=0,cap=bord.size*4+64,Kc=new Float64Array(cap),Ki=new Int32Array(cap*4);const pousse9=(a,b)=>{let u=cout(a,b);const v=cout(b,a);if(v<u){u=v;const q=a;a=b;b=q}if(H>=cap){cap*=2;const c=new Float64Array(cap),i=new Int32Array(cap*4);c.set(Kc);i.set(Ki);Kc=c;Ki=i}let i=H++;while(i){const q=(i-1)>>1;if(Kc[q]<=u)break;Kc[i]=Kc[q];Ki.copyWithin(i*4,q*4,q*4+4);i=q}Kc[i]=u;Ki[i*4]=a;Ki[i*4+1]=b;Ki[i*4+2]=tour[a];Ki[i*4+3]=tour[b]}
 const tire9=()=>{H--;if(!H)return;const u=Kc[H];let i=0;for(;;){let k=i*2+1;if(k>=H)break;if(k+1<H&&Kc[k+1]<Kc[k])k++;if(Kc[k]>=u)break;Kc[i]=Kc[k];Ki.copyWithin(i*4,k*4,k*4+4);i=k}Kc[i]=u;Ki.copyWithin(i*4,H*4,H*4+4)}
 {let c=0;for(const k of bord.keys()){pousse9(floor(k/n),k%n);if(++c%3000===0)yield}}
 const garde=[],coins=[],vus=new Int32Array(n).fill(-1);let pas=0
 while(reste>cible&&H){
  const u=Ki[0],v=Ki[1],tu=Ki[2],tv=Ki[3];tire9();if(mort[u]||mort[v]||tour[u]!==tu||tour[v]!==tv)continue;if(++pas%350===0)yield
  let bon=true;garde.length=coins.length=0;const U=adj[u];for(const f of U){if(!vif[f])continue;const a=fn[f*3],b=fn[f*3+1],c=fn[f*3+2];if(a===v||b===v||c===v)continue;nor(a,b,c);const x=nx,y=ny,z=nz;nor(a===u?v:a,b===u?v:b,c===u?v:c);const L=(x*x+y*y+z*z)*(nx*nx+ny*ny+nz*nz),d=x*nx+y*ny+z*nz;if(d<=0||L<1e-30||d*d<.0625*L){bon=false;break}garde.push(f)}
  if(!bon)continue
  for(const f of adj[v])if(vif[f])for(let k=0;k<3;k++)if(fn[f*3+k]===v)coins.push(fw[f*3+k])
  for(const f of U)if(vif[f]&&(fn[f*3]===v||fn[f*3+1]===v||fn[f*3+2]===v)){vif[f]=0;reste--}
  for(const f of garde)for(let k=0;k<3;k++)if(fn[f*3+k]===u){fn[f*3+k]=v;const w=fw[f*3+k];let best=-1,q=.35;for(const c of coins){if(D[c*3]!==D[w*3])continue;const d=N[c*3]*N[w*3]+N[c*3+1]*N[w*3+1]+N[c*3+2]*N[w*3+2];if(d>q){q=d;best=c}}if(best>=0)fw[f*3+k]=best}
  mort[u]=1;tour[v]++;for(let i=0;i<10;i++)Q[v*10+i]+=Q[u*10+i];const W=[];for(const f of adj[v])if(vif[f])W.push(f);for(const f of garde)W.push(f);adj[v]=W;adj[u]=[];for(const f of W)for(let k=0;k<3;k++){const w=fn[f*3+k];if(w!==v&&vus[w]!==pas){vus[w]=pas;pousse9(v,w)}}}
 yield
 const ici=new Map(),I=[],R9=[];for(let f=0;f<F;f++)if(vif[f])for(let k=0;k<3;k++){const c=fn[f*3+k]*nv+fw[f*3+k];let i=ici.get(c);if(i===undefined){i=R9.length;ici.set(c,i);R9.push([fn[f*3+k],fw[f*3+k]])}I.push(i)}
 const G=new T.BufferGeometry(),m=R9.length;for(const k in A){const o=A[k],s=o.itemSize,B=k==='skinIndex'?new Uint16Array(m*s):new Float32Array(m*s);R9.forEach(([q,w],i)=>{for(let c=0;c<s;c++)B[i*s+c]=k==='position'?p[q*3+c]:o.array[w*s+c]});G.setAttribute(k,new T.BufferAttribute(B,s))}
 G.setIndex(new T.BufferAttribute(m>65535?new Uint32Array(I):new Uint16Array(I),1));G.computeBoundingSphere();return G
}
const dunCoup11=s=>{let r;do r=s.next();while(!r.done);return r.value}
const allegees11=new WeakMap(),attente11=[],leger11=(g,n)=>{if(!g?.index||!g.attributes?.dye||g.index.count/3<=n*1.12)return g;const M=allegees11.get(g)||new Map();allegees11.set(g,M);if(M.has(n))return M.get(n)||g;M.set(n,null);attente11.push([g,n]);return g}
function* allegements11(fin){let k=0;while(attente11.length){const [g,n]=attente11.shift(),q=yield* alleger11(g,n);allegees11.get(g)?.set(n,q);k++}if(k)fin?.()}
//@@ armurerie.js
'use strict'
const armurerie={g:null,mat:null,choses:[],cle:'',groupes:[]}
const eclat13=`vec3 studio13(vec3 r,vec3 o){float p=atan(r.x*o.z-r.z*o.x,dot(r.xz,o.xz)),b=.5+.5*cos((p-.72)*2.5),h=smoothstep(-.70,-.03,r.y)*(1.-.58*smoothstep(.10,.15,r.y)*(1.-smoothstep(.27,.34,r.y)));return mix(vec3(.13,.085,.062),vec3(.98,.95,.90),h*(.10+.90*smoothstep(.16,.84,b)));}
`,acier13=`if(abs(vScar.x-22.)<.5&&gloss>.5){vec3 t13=diffuseColor.rgb/max(max(diffuseColor.r,max(diffuseColor.g,diffuseColor.b)),.30);float m13=smoothstep(.55,.95,gloss)*vTon*(abs(vOrne.z-11.)<.5?.42:1.);outgoingLight=mix(outgoingLight,outgoingLight*.30+mix(t13,vec3(dot(t13,vec3(.3333))),.25)*studio13(reflect(-o11,n11),o11)*.60*(.80+.36*grit(vec3(vRest.xy*8.,vRest.z*2.8))),m13);}
`,tresPres13=`if(abs(vScar.x-22.)<.5){float p13=length(fwidth(vRest)),z13=smoothstep(.0030,.0008,p13),k13=floor(vOrne.z+.25);if(gloss>.7&&k13<3.5){float l13=grit(vec3(vRest.x*330.,vRest.y*330.,vRest.z*6.))*.62+grit(vec3(vRest.x*760.,vRest.y*760.,vRest.z*11.))*.38;outgoingLight*=1.+(l13-.5)*.30*z13;}else if(k13>6.5&&k13<7.5){float g13=grit(vRest*300.)*.6+grit(vRest*640.)*.4;outgoingLight*=1.+(g13-.5)*.62*z13;}}
`
function matiereExpo11(){
 const m=suitMaterial(),avant=m.onBeforeCompile;m.customProgramCacheKey=()=>'expo11';m.envMap=a.cloak.envMap
 m.userData.lampes11={value:Array.from({length:6},()=>new T.Vector4(0,-90,0,0))};m.userData.cache13={value:new T.Vector2(0,0)}
 m.onBeforeCompile=S=>{
  avant(S);S.uniforms.lampes11=m.userData.lampes11;S.uniforms.cache13=m.userData.cache13;S.uniforms.heure13=gentle?{value:0}:airs.uTime
  S.vertexShader=S.vertexShader.replace('varying vec4 vDye;','attribute vec3 repos;attribute vec4 teinte11;attribute float motif11;uniform vec2 cache13;varying float vMotif;varying vec2 vNum13;varying vec3 vMonde11;varying vec4 vDye;').replace('vDye=palette[role];','vDye=teinte11;vMotif=motif11;vMonde11=(modelMatrix*vec4(position,1.)).xyz;vNum13=skinIndex.yz;').replace('vRest=position;','vRest=repos;').replace('#include <project_vertex>','if(skinIndex.y>.5&&(abs(skinIndex.y-cache13.x)<.5||abs(skinIndex.y-cache13.y)<.5))transformed=vec3(0.,-9.,0.); // décrochée : sa place reste vide (rateliers.js)\n#include <project_vertex>')
  S.fragmentShader=S.fragmentShader.replace('uniform float motif,shine;','uniform float shine,heure13;varying float vMotif;varying vec2 vNum13;varying vec3 vMonde11;uniform vec4 lampes11[6];\n#define motif vMotif\n'+eclat13).replace('#include <lights_phong_fragment>',`if(vNum13.y>.5){ // un modèle d'exercice : taillé dans une planche, fil et cernes, arêtes usées par les mains, un ton plus sourd que les vraies armes
    vec3 b13=vRest*vec3(1.,1.5,1.);float n13=grit(vec3(b13.xy*5.,b13.z*1.3)+3.),c13=fract(length(b13.xy+vec2(.31,.12))*17.+n13*2.6),v13=smoothstep(.0,.62,c13)*smoothstep(1.,.86,c13),f13=grit(vec3(b13.xy*150.,b13.z*5.)),u13=smoothstep(9.,34.,length(fwidth(normal))/max(length(fwidth(vRest)),1e-5));
    diffuseColor.rgb=mix(vec3(.098,.052,.024),vec3(.232,.142,.070),v13)*(.70+.52*f13)*(.62+.42*vTon);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.33,.235,.135),u13*.62);gloss=.06+.10*u13;}
   #include <lights_phong_fragment>`).replace('#include <opaque_fragment>',`
   {vec3 n11=inverseTransformDirection(normal,viewMatrix),o11=normalize(cameraPosition-vMonde11);${acier13}if(vNum13.x>.5&&vNum13.y<.5&&gloss>.8){float e=fract(heure13*.082+vNum13.x*.381)*7.-1.2,g=(-vRest.z-e+vRest.x*.55)*12.;outgoingLight+=vec3(1.,.96,.88)*exp(-g*g)*.42*smoothstep(.8,1.,gloss)*vTon;} // de temps en temps, un éclat descend le long d'une lame
    for(int i=0;i<6;i++){vec3 l=lampes11[i].xyz-vMonde11;float d=dot(l,l);l*=inversesqrt(d);float k=lampes11[i].w/(.35+d),e=max(0.,dot(n11,l));outgoingLight+=diffuseColor.rgb*vec3(1.,.72,.40)*k*(.25+.75*e)*mix(.55,.22,gloss)+vec3(1.,.80,.52)*k*gloss*vTon*pow(max(0.,dot(n11,normalize(l+o11))),mix(18.,90.,gloss))*e*2.4;}
    float h11=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));if(h11>.9)outgoingLight*=(.9+(1.-exp(-(h11-.9)*.9))*.45)/h11;} // un reflet reste clair, jamais une tache
   #include <opaque_fragment>`)
 }
 return m
}
function matiereVraie11(data,x,y,z,k){
 const m=suitMaterial(data),avant=m.onBeforeCompile;m.envMap=a.cloak.envMap;m.customProgramCacheKey=()=>'armure-vitrine11';m.userData.spot11={value:new T.Vector4(x,y,z,k)}
 m.onBeforeCompile=S=>{avant(S);S.uniforms.spot11=m.userData.spot11
  S.vertexShader=S.vertexShader.replace('varying vec4 vDye;','uniform vec4 spot11;varying vec3 vMonde11,vVers11;varying vec4 vDye;').replace('#include <project_vertex>','vec4 w11=modelMatrix*vec4(transformed,1.);vMonde11=w11.xyz;vVers11=(modelMatrix*vec4(spot11.xyz,1.)).xyz-w11.xyz;\n#include <project_vertex>')
  S.fragmentShader=S.fragmentShader.replace('uniform float motif,shine;','uniform float motif,shine;uniform vec4 spot11;varying vec3 vMonde11,vVers11;\n'+eclat13).replace('#include <opaque_fragment>',`
   {vec3 n11=inverseTransformDirection(normal,viewMatrix),o11=normalize(cameraPosition-vMonde11),l=vVers11;${acier13}${tresPres13}float d=dot(l,l);l*=inversesqrt(d);float k=spot11.w/(.35+d),e=max(0.,dot(n11,l)),b=pow(1.-max(0.,dot(n11,o11)),3.)*(.35+.65*max(0.,n11.y));
    outgoingLight+=diffuseColor.rgb*vec3(1.,.86,.66)*k*(.14+.86*e)*mix(.62,.22,gloss)+vec3(1.,.90,.74)*k*gloss*vTon*pow(max(0.,dot(n11,normalize(l+o11))),mix(16.,120.,gloss))*e*1.5+vec3(.55,.68,1.)*b*.15*vTon;
    float h11=max(outgoingLight.r,max(outgoingLight.g,outgoingLight.b));if(h11>.9)outgoingLight*=(.9+(1.-exp(-(h11-.9)*.9))*.45)/h11;}
   #include <opaque_fragment>`)}
 return m}
const vrais11=[]
function vraie11(g,x,y,z,pres,loin,L){const q={g,c:V(x,y,z),pres,loin,L,n:-1,fin:false,poser(n){if(n===this.n)return;this.n=n;for(const [m,f] of L){const G=f(n);if(G&&m.geometry!==G)m.geometry=G}}};for(const [m] of L){m.userData.partage=true;m.castShadow=false;m.receiveShadow=true;m.matrixAutoUpdate=false}vrais11.push(q);q.poser(1);return q}
const morceau11=(g,W,m,f)=>{const o=new T.Mesh(f(1),m);o.matrix.copy(W);g.add(o);return [o,f]}
function* affiner11(){for(const q of [...vrais11]){for(const [,f] of q.L){f(0);yield}q.fin=true}}
function teintes11(look={}){
 const p={cloak:{userData:{palette:Array.from({length:nbTeintes9},()=>new T.Vector4(.5,.5,.5,0)),motif:{value:0}}},plates:[]},id=k=>wares[k].items[look[k]]?look[k]:starter[k],item=k=>wares[k].items[id(k)],arm=item('armure'),cape=item('cape'),crest=item('cimier'),blade=item('lame'),glow=crest.glow||(crest.kind==='flamme'?.6:0)
 for(const [k,v] of Object.entries(suitRoles))dyeSuit(p,{[k]:v});dyeSuit(p,birth[blue]);dyeSuit(p,{peau:[0xc57a49,.05],camp:[look.camp??0xb52a2a],metal:[arm.metal,arm.fini?{s:.56,e:.62}[arm.fini]:1],trim:arm.trim,motif:arm.motif,cloth:arm.cloth??cape.main,lining:arm.lining??cape.second??paler(cape.main),...(arm.cuir!==undefined?{leather:[arm.cuir,.14]}:{}),plumeA:[crest.main,-glow],plumeB:[crest.second,-glow],edge:[blade.edge,1],core:[blade.core,1],...look.teint});armorial12.teindre(p,(blasons[look.blason]||blasons[book.worn]||blasons.croix).art)
 return {pal:p.cloak.userData.palette,motif:p.cloak.userData.motif.value}
}
const bois11=(()=>{let p=null;return ()=>{if(p)return p;const c=new T.Color(0xb98a55),d=new T.Color(0x8a5a34);return p={motif:0,pal:Array.from({length:nbTeintes9},(_,i)=>{const q=[hue.trim,hue.leather,hue.wood,hue.brass,hue.gold].includes(i)?d:c;return new T.Vector4(q.r,q.g,q.b,.10)})}}})()
class Etal11{
 constructor(){this.L=[]}
 pose(g,W,t9,{os=null,role=null,sans=null,num=0}={}){if(g?.attributes?.dye&&g.attributes.position.count>3)this.L.push({g,W:W.clone(),t9,os,role,sans,num});return this}
 forme(){
  let n=0,f=0;for(const q of this.L){n+=q.g.attributes.position.count;f+=q.g.index.count}
  const P=new Float32Array(n*3),N=new Float32Array(n*3),D=new Float32Array(n*3),Q=new Float32Array(n*3),C=new Float32Array(n*4),O=new Float32Array(n*3),J=new Float32Array(n*4),M=new Float32Array(n),I=n>65535?new Uint32Array(f):new Uint16Array(f),v=V(),m4=new T.Matrix4(),n3=new T.Matrix3();let a0=0,e=0
  for(const {g,W,t9,os,role,num} of this.L){
   const A=g.attributes,p=A.position,k=A.normal,d=A.dye,o=A.orne,j=A.skinIndex,c=p.count,Ws=os?os.map(b=>new T.Matrix4().multiplyMatrices(W,b)):[W],Ns=Ws.map(w=>new T.Matrix3().getNormalMatrix(w)),bois=t9===bois11()?1:0
   for(let i=0;i<c;i++){const b=os?j.getX(i):0,x=a0+i,r=role??Math.round(d.getX(i)),y=d.getY(i),z=d.getZ(i),q=t9.pal[r]||t9.pal[0]
    v.fromBufferAttribute(p,i);v.toArray(Q,x*3);v.applyMatrix4(Ws[b]||W).toArray(P,x*3);v.fromBufferAttribute(k,i).applyMatrix3(Ns[b]||Ns[0]).normalize().toArray(N,x*3)
    D[x*3]=r;D[x*3+1]=y;D[x*3+2]=z>1.5?0:z;C[x*4]=q.x;C[x*4+1]=q.y;C[x*4+2]=q.z;C[x*4+3]=q.w;if(o){O[x*3]=o.getX(i);O[x*3+1]=o.getY(i);O[x*3+2]=t9.motif===0&&t9===bois11()?0:o.getZ(i)}J[x*4]=j?j.getX(i):0;J[x*4+1]=num;J[x*4+2]=bois;M[x]=t9.motif}
   const X=g.index;for(let i=0;i<X.count;i++)I[e++]=a0+X.getX(i);a0+=c}
  const G=new T.BufferGeometry(),set=(k,x,s)=>G.setAttribute(k,new T.BufferAttribute(x,s));set('position',P,3);set('normal',N,3);set('dye',D,3);set('repos',Q,3);set('teinte11',C,4);set('orne',O,3);set('skinIndex',J,4);set('motif11',M,1);G.setIndex(new T.BufferAttribute(I,1));G.computeBoundingSphere();return G}
 enMason(M){const v=V();for(const {g,W,t9,os,role} of this.L){const A=g.attributes,n3=new T.Matrix3(),f=M.n;for(let i=0;i<A.position.count;i++){const w=os?new T.Matrix4().multiplyMatrices(W,os[A.skinIndex.getX(i)]):W,q=t9.pal[role??Math.round(A.dye.getX(i))]||t9.pal[0],y=A.dye.getY(i);v.fromBufferAttribute(A.position,i).applyMatrix4(w);const p=v.clone();v.fromBufferAttribute(A.normal,i).applyMatrix3(n3.getNormalMatrix(w)).normalize();M.r=q.x;M.g=q.y;M.b=q.z;M.vert(p.x,p.y,p.z,v.x,v.y,v.z,0,0,0,0,0,y)}for(let i=0;i<g.index.count;i+=3)M.tri(f+g.index.getX(i),f+g.index.getX(i+1),f+g.index.getX(i+2))}}
 batir(parent){if(!this.L.length)return null;if(!layered){const M=new Mason();this.enMason(M);return M.build(parent)}const m=new T.Mesh(this.forme(),armurerie.mat??=matiereExpo11());m.castShadow=m.receiveShadow=true;m.userData.scenery=true;parent.add(m);return m}
}
const lieu11=(()=>{const A=new T.Matrix4(),B=new T.Quaternion(),E=new T.Euler(0,0,0,'YXZ');return (x,y,z,h=0,s=1,rx=0,rz=0)=>A.clone().compose(V(x,y,z),B.setFromEuler(E.set(rx,h,rz)),V(s,s,s))})()
const formeHeaume11=(k,n)=>leger11(stock('heaume-'+k,()=>forgeHead(k),1),n),formeEcu11=(k,q,l=1)=>{const arme=k==='ecu'||k==='targe',n=blasons[book.worn]?book.worn:'croix';return leger11(stock('ecu-'+k+(arme?'-'+n:''),()=>forgeShield(k,arme&&blasons[n].art),l),arme?max(q,1500):q)},formeCimier11=(k,h,q,l=1)=>{const c=k==='eventail'&&frontPris9.has(h)?'-court':'',m=mariages[h]===k&&figurines.recettes.has(h)&&figurine('cimier-'+k+'-'+h,l);return leger11(m||stock('cimier-'+k+c,()=>forgeCrest(k+c),l),q)}
const robes11={rond:'acier',droit:'argent',barbute:'bronze',bec:'neige',loup:'ebene',gladiateur:'gladiateur',viking:'viking',croise:'croise',noir:'noir',samourai:'samourai',oni:'samourai',general:'general',dragon:'dragon',lion:'or',crane:'ebene',lune:'argent'}
Object.assign(robes11,{oni:'dragon',dragon:'jade'})
const cimiers11=['panache','eventail','blanc','couronne','flamme','dragon','dore']
const baies11=[-1.05,1.60],pas11=.565,etages11=[.70,1.615]
const ordre11=()=>Object.keys(wares.heaume.items).slice(0,16)
const niche11=i=>({pan:floor(i/4)%2,x:(i%4-1.5)*pas11,y:etages11[i<8?1:0]})
function arcade11(M,x0,x1,y0,y1,z,e,c,filet=0xe0a640){
 const n=8,X=(x0+x1)/2,l=(x1-x0)/2,A=[];for(let i=0;i<=n;i++){const u=i/n,v=sin(u*PI/2);A.push([l*(1-u)**1.0*(1+.55*u*(1-u)),mix(y0,y1-.035,v**.86)])}const bord=[...A.map(([x,y])=>[X-x,y]),...A.slice(0,-1).reverse().map(([x,y])=>[X+x,y])]
 M.color(c);for(let i=0;i<bord.length-1;i++){const [a0,b0]=bord[i],[a1,b1]=bord[i+1],f=(P,N,k)=>facette9(M,P,N,P.map(p=>[p[1],p[0]]),g9.bois,k);f([[a1,b1,z],[a0,b0,z],[a0,y1,z],[a1,y1,z]],[0,0,-1],1);f([[a0,b0,z],[a1,b1,z],[a1,b1,z+e],[a0,b0,z+e]],[(X-(a0+a1)/2)*3,-.6,0],.7)}
 if(filet)M.strand(bord.map(([x,y])=>[x,y+.004,z-.004]),()=>.0075,filet,g9.metal,5)}
const colonnette11=(M,x,y0,y1,z,c,r=.021)=>{const h=y1-y0;M.lathe(x,y0,z,[[r*1.7,0],[r*1.7,.022],[r*1.15,.034],[r,.05],[r*.86,h*.5],[r,h-.055],[r*1.15,h-.040],[r*1.75,h-.018],[r*1.75,h]],c,3,9);for(const y of [.040,h-.047])M.lathe(x,y0+y,z,[[r*.9,-.006],[r*1.32,0],[r*.9,.006]],0xf0b445,g9.metal,9)}
const champignon11=(M,x,y,z,plein=true)=>{M.lathe(x,y,z,[[.120,0],[.120,.008],[.104,.016],[.060,.022],[.030,.032],[.022,.050],[.030,.060],[.044,.066]],plein?0xc98f3c:0x4a2f20,plein?g9.metal:3,16);M.ball(x,y+.082,z,plein?.105:.070,plein?.040:.030,plein?.105:.070,plein?0x8a1c28:0x24365f,g9.velours,14)}
const lampe13=(M,x,y,z,s=1,rx=0)=>M.at(x,y,z,0,()=>{M.lathe(0,0,0,[[.010,.050],[.016,.036],[.030,.022],[.056,-.012],[.062,-.030],[.058,-.032],[.046,-.010]],0xe0a640,g9.metal,14);M.lathe(0,-.022,0,[[0,-.012],[.028,-.008],[.040,.004],[.036,.012]],0xffdf9c,0,10,{glow:-1.5});M.ball(0,.058,0,.012,.012,.012,0xf0b445,g9.metal,7)},{rx,s})
function retable11(M,pan){
 const o=livery(),W=2.30,b=3,pl=11,mt=g9.metal,vl=g9.velours,c=0x5a3422,c2=0x6d4630,H0=.62,Y1=2.50,or=0xf0b445,Z=-.47
 M.box(0,.05,-.27,W+.04,.10,.52,mixColor(c,0,.25),b);M.box(0,.36,-.25,W,.52,.48,c,pl);for(let i=0;i<4;i++){const x=(i-1.5)*W/4;M.box(x,.36,-.497,W/4-.05,.44,.022,c2,b);M.box(x,.36,-.512,W/4-.17,.32,.012,mixColor(c2,0xffffff,.10),b);M.box(x,.36,-.520,.16,.16,.012,c,b,{rz:PI/4});M.ball(x,.36,-.532,.018,.018,.012,or,mt,8);for(const y of [.21,.51]){const s=i%2?1:-1;M.box(x+s*(W/8-.085),y,-.512,.13,.026,.008,0x4a4652,mt);M.ball(x+s*(W/8-.030),y,-.518,.010,.010,.007,0x7a7682,mt,6)}}
 M.box(0,.645,-.275,W+.10,.036,.57,c2,b);M.box(0,.680,-.265,W+.06,.030,.54,mixColor(c2,0xffffff,.12),b)
 if(M.genreDe){M.color(or);M.ornement=orn9.godrons;M.mesure(W/2,.014);facette9(M,[[W/2,.606,-.507],[-W/2,.606,-.507],[-W/2,.632,-.520],[W/2,.632,-.520]],[0,.2,-1],[[-W/2,-.014],[W/2,-.014],[W/2,.014],[-W/2,.014]],mt);M.demi=0;M.ornement=0}
 M.box(0,(.70+Y1)/2,-.045,W-.06,Y1-.70,.03,0x1c2c52,vl,{skip:'b'});for(const s of [-1,1]){M.box(s*(W/2-.02),(.695+Y1)/2,-.25,.045,Y1-.695,.45,c,b);M.box(s*(W/2-.02),(.695+Y1)/2,Z-.004,.062,Y1-.695,.03,c2,b)}
 for(let j=0;j<2;j++){const y=etages11[j],h=j?Y1-y:etages11[1]-y;if(j){M.box(0,y-.018,-.255,W-.05,.036,.43,c2,b);M.box(0,y-.018,Z-.012,W-.04,.050,.030,mixColor(c2,0xffffff,.12),b)}
  for(let i=0;i<4;i++)arcade11(M,(i-2)*pas11+.018,(i-1)*pas11-.018,y+h-.36,y+h-(j?.0:.036),Z,.030,c2);for(let i=0;i<5;i++)colonnette11(M,(i-2)*pas11,y,y+h-.34,Z-.004,i%4?c2:c);for(let i=1;i<4;i++)M.box((i-2)*pas11,y+(h-.34)/2,-.25,.020,h-.34,.40,c,b,{skip:'t'})
  for(let i=0;i<4;i++){const x=(i-1.5)*pas11;M.box(x,y+h-.02-(j?0:.036),-.26,pas11-.03,.018,.40,mixColor(c,0,.2),b)}}
 ordre11().forEach((k,i)=>{const n=niche11(i);if(n.pan!==pan)return;const plein=purse.owned.heaume.includes(k),h=i<8?Y1-n.y-.02:etages11[1]-n.y-.06,w=pas11/2-.012,f=M.n,nu=6,nv=6;M.color(plein?0x2c4684:0x1b2a4e);for(let b=0;b<=nv;b++)for(let a=0;a<=nu;a++){const u=a/nu*2-1,v=b/nv;M.vert(n.x+u*w,n.y+v*h,-.0625,-u*.2,.1,-1,u*w,v*h,vl,0,0,plein?.50+1.05*Math.exp(-(u*u*1.3+((v-.62)/.42)**2)):.78+.12*v)}for(let b=0;b<nv;b++)for(let a=0;a<nu;a++){const p=f+b*(nu+1)+a;M.tri(p,p+1,p+nu+2);M.tri(p,p+nu+2,p+nu+1)}if(plein)lampe13(M,n.x,n.y+h-.085,-.395,.86,.30)})
 M.box(0,Y1+.020,-.265,W+.05,.050,.50,c2,b);M.box(0,Y1+.065,-.275,W+.12,.045,.56,mixColor(c2,0xffffff,.10),b);if(M.genreDe){M.color(or);M.ornement=orn9.feuilles;M.mesure(W/2,.022);facette9(M,[[W/2,Y1-.002,-.5175],[-W/2,Y1-.002,-.5175],[-W/2,Y1+.042,-.5175],[W/2,Y1+.042,-.5175]],[0,0,-1],[[-W/2,-.022],[W/2,-.022],[W/2,.022],[-W/2,.022]],mt);M.demi=0;M.ornement=0}
 for(let i=0;i<9;i++)M.box((i-4)*.268,Y1+.125,-.50,.15,.080,.07,c2,b);for(const x of [-1.13,-.565,0,.565,1.13])M.lathe(x,Y1+.085,-.33,[[.036,0],[.040,.03],[.018,.05],[.034,.10],[.020,.17],[.010,.20],[0,.26]],x?c2:or,x?b:mt,10)
 M.at(0,Y1+.13,-.545,0,()=>{M.lathe(0,0,0,[[.095,0],[.080,.018],[.040,.030],[0,.034]],or,mt,18,{rx:-PI/2});M.lathe(0,0,-.010,[[.070,0],[.060,.018],[0,.026]],pan?o.two:o.main,g9.email,18,{rx:-PI/2})})
}
function ruban11(M,P,z,e,c){const n=P.length,f=M.n;M.color(c);P.forEach(([x,y],i)=>{const [a,b]=P[(i+n-1)%n],[p,q]=P[(i+1)%n];let u=q-b,v=a-p;const L=hypot(u,v)||1;u/=L;v/=L;for(const s of [-1,1])M.vert(x+s*u*e,y+s*v*e,z,s*u*.5,s*v*.5,-1,i*.03,s*e,g9.metal)});for(let i=0;i<n;i++){const a=f+i*2,b=f+(i+1)%n*2;M.tri(a,b,b+1);M.tri(a,b+1,a+1)}}
function ombre11(M,k,x,y){const L=profils11[k];if(!L)return;const P=L.map(([a,b])=>[x-a*.42,y+.300+b*.42]),n=P.length,C=P.reduce((q,p)=>[q[0]+p[0]/n,q[1]+p[1]/n],[0,0]),f=M.n,l=g9.velours;M.color(0x263a68);M.vert(C[0],C[1],-.0655,0,.1,-1,0,0,l,0,0,1.12);for(const [a,b] of P)M.vert(a,b,-.0655,(a-C[0])*1.6,(b-C[1])*1.6,-1,a-C[0],b-C[1],l,0,0,.96);for(let i=0;i<n;i++)M.tri(f,f+1+i,f+1+(i+1)%n)}
const plaques11={L:[],i:0,toile:null,m:null,P:[],U:[],I:[]}
function plaque11(W,texte,w,h,o={}){
 const Q=plaques11,k=Q.i++;Q.L[k]=[texte,o];const c=k%4,l=floor(k/4),n=Q.P.length/3,v=V();for(const [a9,b,u,t9] of [[-1,-1,1,1],[1,-1,0,1],[1,1,0,0],[-1,1,1,0]]){v.set(a9*w/2,b*h/2,0).applyMatrix4(W);Q.P.push(v.x,v.y,v.z);Q.U.push((c+u)/4,1-(l+t9)/20)}Q.I.push(n,n+2,n+1,n,n+3,n+2)}
function gravures11(parent){
 const Q=plaques11;if(!Q.P.length||R.software||typeof document.createElement!=='function')return null
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(Q.P,3));G.setAttribute('uv',new T.Float32BufferAttribute(Q.U,2));G.setIndex(Q.I);G.computeVertexNormals()
 if(!Q.toile){Q.toile=typeof vraieToile11==='function'?vraieToile11(1024,1280):document.createElement('canvas');Q.toile.width=1024;Q.toile.height=1280;const t9=new T.CanvasTexture(Q.toile);t9.colorSpace=T.SRGBColorSpace;t9.anisotropy=8;Q.m=new T.MeshLambertMaterial({map:t9,transparent:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:0xffffff,emissiveIntensity:.12,emissiveMap:t9})}
 const peindre=()=>{const k=Q.toile.getContext('2d');k.clearRect(0,0,1024,1280);k.textAlign='center';k.textBaseline='middle';Q.L.forEach(([s,o],i)=>{const X=(i%4)*256+128,Y=floor(i/4)*64+33;let q=o.gros||34;do{k.font=o.police?q+'px '+o.police+',Georgia,serif':'700 '+q+'px Almendra,Georgia,serif';q-=2}while(q>15&&k.measureText(s).width>236);k.fillStyle=o.clair||'rgba(255,238,190,.55)';k.fillText(s,X,Y+1.6);k.fillStyle=o.encre||'#3a1f0c';k.fillText(s,X,Y)});Q.m.map.needsUpdate=true}
 const F=document.fonts,L9=['700 30px Almendra','30px Rocker'].filter(p=>F?.check&&!F.check(p));if(!L9.length)peindre();else Promise.all(L9.map(p=>F.load(p))).catch(()=>{}).then(peindre)
 const m=new T.Mesh(G,Q.m);m.renderOrder=1;m.receiveShadow=true;parent.add(m);return m}
const profils11=Object.fromEntries(Object.entries({rond:'-15 -35 15 -35 16 -34 37 -34 46 -31 52 -26 52 -16 50 -14 51 -11 55 -7 55 -3 58 2 55 6 55 10 48 17 47 29 44 34 40 43 32 50 30 50 16 58 11 60 10 65 -10 65 -10 61 -12 59 -16 58 -30 50 -32 50 -40 43 -44 34 -47 29 -48 17 -55 10 -55 6 -58 0 -55 -3 -55 -7 -51 -11 -50 -14 -52 -16 -52 -26 -46 -31 -38 -33 -37 -34 -16 -34',droit:'-46 -30 46 -30 47 -29 46 -22 49 -15 49 -10 50 -9 50 2 51 5 50 8 52 11 49 15 49 26 47 32 47 39 48 41 45 45 37 45 36 45 25 45 24 46 14 46 11 48 10 54 -10 54 -10 50 -14 46 -24 46 -25 45 -36 45 -37 45 -45 45 -48 41 -47 39 -47 32 -49 26 -49 15 -52 11 -50 8 -51 3 -50 2 -50 -9 -48 -14 -49 -15 -47 -18 -46 -24',barbute:'-35 -37 35 -37 36 -36 47 -36 47 -29 49 -22 50 -16 50 -11 51 -10 51 11 52 13 50 14 48 17 48 24 47 29 44 34 40 43 32 50 30 50 16 58 14 58 11 60 10 65 -10 65 -10 61 -12 59 -16 58 -30 50 -32 50 -40 43 -44 34 -47 29 -48 24 -48 17 -52 12 -51 11 -51 -10 -50 -11 -50 -16 -49 -17 -49 -22 -48 -23 -48 -28 -47 -29 -47 -36 -36 -36',bec:'-36 -40 -31 -38 -24 -39 -14 -39 -10 -40 -1 -37 13 -40 14 -39 24 -39 31 -38 36 -40 49 -38 54 -39 48 -27 48 -18 50 -11 55 -6 58 2 55 9 48 15 45 27 35 42 28 49 23 52 15 60 14 63 11 65 11 71 8 72 -8 72 -11 71 -10 67 -14 63 -15 60 -23 52 -28 49 -35 42 -45 27 -48 15 -55 9 -58 0 -55 -6 -49 -13 -48 -18 -48 -28 -54 -38',loup:'-7 -34 0 -31 10 -35 23 -31 30 -33 40 -32 45 -30 49 -30 53 -19 53 -9 58 2 55 5 51 15 48 17 47 29 42 38 42 42 45 52 45 72 38 74 28 61 26 57 21 55 11 60 10 65 -10 65 -12 59 -21 55 -26 57 -28 61 -38 74 -45 72 -45 52 -42 42 -42 38 -47 29 -48 17 -55 8 -58 0 -53 -9 -53 -20 -49 -30 -45 -30 -33 -34 -23 -31 -16 -34',gladiateur:'-53 -33 53 -33 47 -25 47 -20 51 -11 55 -7 58 0 55 3 57 6 65 8 65 12 54 14 47 18 40 43 37 45 25 53 21 56 16 57 14 59 14 65 11 67 11 73 7 74 -7 74 -11 73 -10 69 -14 65 -13 60 -15 58 -21 56 -40 43 -41 37 -48 17 -54 14 -62 13 -65 12 -64 9 -61 7 -59 7 -55 3 -58 0 -55 -5 -55 -7 -51 -11 -47 -20 -47 -25',viking:'-9 -29 -4 -27 4 -27 9 -29 19 -29 20 -28 30 -28 31 -29 46 -29 57 -27 54 -11 52 -6 51 5 52 10 51 15 53 17 48 20 44 30 35 41 35 42 21 56 15 61 14 67 11 69 10 75 -10 75 -10 71 -14 67 -15 61 -21 56 -35 42 -41 33 -44 30 -48 20 -53 17 -51 13 -51 0 -56 -19 -57 -27 -55 -29 -47 -28 -46 -29 -31 -29 -30 -28 -20 -28 -19 -29',croise:'-15 -43 15 -43 16 -42 25 -42 41 -39 49 -34 53 -34 51 -29 51 -15 50 -14 50 1 49 2 49 11 47 25 45 37 46 40 46 45 27 54 17 54 11 58 10 64 -10 64 -10 60 -12 57 -17 54 -27 54 -37 50 -45 45 -46 40 -45 37 -47 25 -48 12 -49 11 -49 2 -50 1 -50 -14 -51 -15 -51 -29 -53 -34 -49 -34 -41 -39 -33 -40 -32 -41 -26 -41 -25 -42 -16 -42',noir:'3 -39 20 -36 48 -35 49 -24 52 -20 51 -10 57 3 53 11 58 17 73 29 81 56 75 72 70 77 73 66 72 54 64 42 55 35 45 34 36 38 23 52 15 59 11 64 11 70 -8 71 -15 59 -30 45 -34 39 -45 34 -55 35 -64 42 -72 54 -73 66 -70 77 -75 72 -80 60 -80 51 -73 29 -58 17 -54 13 -54 7 -57 0 -51 -10 -52 -20 -49 -24 -48 -35 -32 -35',samourai:'6 -54 4 -47 10 -40 21 -34 33 -31 45 -24 75 -19 66 -7 70 1 64 17 54 15 50 18 49 28 40 44 32 49 34 60 44 70 45 78 38 73 32 83 19 57 9 66 -9 66 -14 60 -22 59 -26 71 -32 83 -36 74 -45 78 -44 70 -34 60 -31 51 -43 40 -49 28 -50 18 -56 15 -64 17 -70 1 -66 -7 -75 -19 -59 -21 -44 -25 -41 -28 -10 -40 -4 -47 -5 -53',oni:'11 -46 52 -46 49 -40 56 -31 66 -35 68 -24 63 -13 68 -9 63 0 77 17 67 12 59 22 63 26 53 41 44 50 50 71 50 85 45 92 45 75 33 59 13 61 10 65 -10 65 -13 61 -33 59 -45 75 -46 88 -50 85 -50 71 -43 52 -53 41 -62 26 -59 22 -67 12 -80 21 -72 8 -63 0 -67 -9 -63 -13 -69 -32 -65 -35 -55 -31 -49 -42 -52 -46 -11 -46 0 -54',general:'7 -62 11 -57 12 -40 21 -38 26 -42 31 -40 47 -39 58 -35 63 -35 54 -3 53 11 63 19 68 41 72 50 58 24 50 20 36 43 26 53 15 62 11 67 11 73 -7 74 -10 69 -15 62 -24 56 -36 43 -45 30 -48 21 -54 21 -58 24 -64 35 -70 47 -63 19 -55 14 -52 8 -56 -11 -64 -33 -47 -39 -31 -40 -26 -42 -21 -38 -11 -41 -11 -57 -7 -62 -4 -60 0 -67',dragon:'11 -54 9 -40 20 -33 49 -33 50 -17 72 -2 68 7 76 17 67 29 60 20 48 26 49 32 31 52 30 67 41 77 44 92 38 87 33 92 30 81 16 59 9 66 -9 66 -15 58 -27 74 -33 92 -38 87 -44 92 -41 77 -30 67 -30 60 -37 60 -31 52 -42 44 -49 32 -48 25 -59 19 -67 28 -76 17 -68 7 -72 -2 -50 -17 -49 -33 -20 -33 -9 -40 -11 -54 0 -61',lion:'0 -56 12 -46 33 -46 48 -45 49 -38 60 -28 64 -20 62 -15 57 -11 57 -7 64 0 65 5 60 9 57 16 62 27 61 31 49 40 51 58 45 63 33 58 20 64 14 63 9 66 -9 66 -14 63 -20 64 -33 58 -45 63 -51 58 -48 42 -61 31 -62 27 -57 16 -60 9 -65 5 -64 0 -56 -9 -63 -16 -64 -20 -60 -28 -49 -39 -48 -45 -33 -46 -12 -46 -7 -48 -4 -54',crane:'-49 -45 -31 -45 -30 -45 -10 -45 -9 -44 9 -44 10 -45 30 -45 31 -45 49 -45 48 -32 51 -29 53 -22 50 -15 50 -8 52 -5 52 22 51 34 52 35 52 46 53 55 51 49 50 40 46 36 39 45 37 51 34 49 30 52 14 59 10 67 -10 67 -14 59 -30 52 -36 48 -46 36 -50 40 -52 55 -52 35 -51 26 -54 19 -52 16 -52 -5 -50 -8 -50 -15 -53 -23 -48 -32',lune:'7 -35 19 -34 37 -30 45 -24 75 -22 62 -2 65 9 56 12 49 17 46 25 56 36 62 54 62 74 57 90 45 102 50 87 50 70 48 61 38 45 34 52 33 74 16 57 10 66 -10 66 -12 60 -17 57 -33 74 -34 52 -41 47 -48 61 -50 70 -50 87 -45 102 -57 90 -62 74 -62 54 -54 33 -46 23 -56 12 -65 9 -62 -2 -73 -16 -75 -22 -45 -24 -35 -30 -19 -34'}).map(([k,s])=>{const L=s.split(' ').map(v=>v/100);return [k,L.filter((_,i)=>i%2===0).map((x,i)=>[x,L[i*2+1]])]}))
const cadre11=(M,w,y0,y1,z,c,e=.075,fond=0x7a1c24)=>{const b=3,h=y1-y0,m=(y0+y1)/2,vl=g9.velours;M.box(0,m,z+.030,w-.04,h-.04,.025,fond,vl,{skip:'b'});for(const s of [-1,1]){M.box(s*(w/2-e/2),m,z,e,h,.075,c,b);M.box(0,m+s*(h/2-e/2),z-.002,w-.01,e,.078,c,b)}if(M.genreDe){M.color(0xf0b445);M.ornement=orn9.perles;for(const s of [-1,1]){M.mesure(w/2-e,.010);const Y=m+s*(h/2-e-.006);facette9(M,[[w/2-e,Y-.010,z-.012],[-w/2+e,Y-.010,z-.012],[-w/2+e,Y+.010,z-.012],[w/2-e,Y+.010,z-.012]],[0,0,-1],[[-w/2+e,-.01],[w/2-e,-.01],[w/2-e,.01],[-w/2+e,.01]],g9.metal);M.mesure(h/2-e,.010);const X=s*(w/2-e-.006);facette9(M,[[X+.010,y0+e,z-.012],[X-.010,y0+e,z-.012],[X-.010,y1-e,z-.012],[X+.010,y1-e,z-.012]],[0,0,-1],[[-h/2+e,-.01],[-h/2+e,.01],[h/2-e,.01],[h/2-e,-.01]],g9.metal)}M.demi=0;M.ornement=0}}
function murEcus11(M){const c2=0x6d4630,b=3,o=livery(),W=2.30;cadre11(M,W,.62,1.78,-.045,c2,.075,0x1f4a38);M.box(0,1.80,-.075,W+.08,.040,.15,mixColor(c2,0xffffff,.10),b)
 M.box(0,.045,-.27,W+.02,.09,.50,mixColor(c2,0,.35),b);M.box(0,.25,-.26,W-.04,.33,.46,0x5a3422,11);for(let i=0;i<4;i++)M.box((i-1.5)*.55,.25,-.497,.45,.24,.018,c2,b);M.box(0,.430,-.27,W+.04,.038,.52,c2,b);for(let i=0;i<3;i++)coussin9(M,(i-1)*.74,.495,-.27,.70,.46,.11,[o.main,o.two,o.main][i])}
const tiroirs11=[.60,1.035,1.47,1.905]
function cabinet11(M){
 const c=0x4a2c1c,c2=0x6d4630,b=3,mt=g9.metal,or=0xf0b445,W=2.28,Y1=2.36,Z=-.44;M.box(0,.05,-.25,W+.05,.10,.50,mixColor(c,0,.2),b);M.box(0,.31,-.235,W,.44,.45,c,11)
 for(let i=0;i<3;i++)for(const y of [.21,.41]){const x=(i-1)*W/3;M.box(x,y,-.468,W/3-.05,.17,.02,c2,b);M.box(x,y,-.480,W/3-.13,.10,.008,mixColor(c2,0xffffff,.10),b);for(const s of [-1,1]){M.lathe(x+s*.14,y,-.485,[[.022,0],[.012,.010],[.020,.020],[0,.026]],or,mt,10,{rx:-PI/2})}}
 M.box(0,.555,-.25,W+.08,.045,.53,c2,b);M.box(0,(.57+Y1)/2,-.030,W-.05,Y1-.57,.03,0x17402f,g9.velours,{skip:'b'})
 for(const s of [-1,1])M.box(s*(W/2-.022),(.575+Y1)/2,-.23,.045,Y1-.575,.42,c,b)
 for(let j=0;j<4;j++){const y=tiroirs11[j];M.box(0,y-.016,-.215,W-.06,.022,.37,c2,b);M.box(0,y-.018,-.408,W-.06,.050,.018,mixColor(c2,0xffffff,.10),b);M.box(0,y-.0045,-.215,W-.07,.004,.36,0x17402f,g9.velours)}
 for(let i=0;i<=3;i++)M.box((i-1.5)*(W-.04)/3,(.58+Y1)/2,Z-.012,i%3?.030:.050,Y1-.58,.030,i%3?c2:c,b);for(const y of [.585,Y1-.015])M.box(0,y,Z-.012,W,.045,.032,c2,b);for(let i=0;i<3;i++){const x=(i-1)*(W-.04)/3;M.ball(x+(i<1?.33:i>1?-.33:.33),1.42,Z-.036,.016,.022,.014,or,mt,8)}
 M.box(0,Y1+.020,-.245,W+.06,.050,.50,c2,b);M.box(0,Y1+.062,-.255,W+.13,.042,.55,mixColor(c2,0xffffff,.10),b);if(M.genreDe){M.color(or);M.ornement=orn9.oves;M.mesure(W/2,.016);facette9(M,[[W/2,Y1+.004,-.4975],[-W/2,Y1+.004,-.4975],[-W/2,Y1+.036,-.4975],[W/2,Y1+.036,-.4975]],[0,0,-1],[[-W/2,-.016],[W/2,-.016],[W/2,.016],[-W/2,.016]],mt);M.demi=0;M.ornement=0}
 M.box(0,Y1+.165,-.46,1.06,.165,.035,c2,b);for(const s of [-1,1]){M.strand(courbe29([[s*.53,Y1+.10,-.46],[s*.66,Y1+.13,-.46],[s*.80,Y1+.09,-.46],[s*.86,Y1+.12,-.46],[s*.82,Y1+.155,-.46],[s*.78,Y1+.13,-.46]]),u=>.020-.010*u,c2,b,7);M.ball(s*.53,Y1+.265,-.46,.026,.030,.026,or,mt,9)}M.at(0,Y1+.25,-.455,0,()=>ameublement9.coupe[5](M),{s:.80})
}
let verre11=null
function vitres11(g){const W=2.24/3,Y0=.60,Y1=2.345,P=[],N=[],U=[],I=[];for(let i=0;i<3;i++){const x=(i-1)*W,n=P.length/3;for(const [a9,b] of [[-1,0],[1,0],[1,1],[-1,1]]){P.push(x+a9*(W/2-.012),mix(Y0,Y1,b),-.450);N.push(.05*a9,.04*(b-.5),-1);U.push((a9+1)/2,b)}I.push(n,n+2,n+1,n,n+3,n+2)}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));G.setAttribute('uv',new T.Float32BufferAttribute(U,2));G.setIndex(I)
 verre11??=R.software?new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.05,depthWrite:false}):new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,uniforms:{uVoile:ciel.commun.uVoile,uJourC:interieur.u.uJourC},vertexShader:'varying vec2 q;varying vec3 w,n;void main(){q=uv;vec4 p=modelMatrix*vec4(position,1.);w=p.xyz;n=normalize(mat3(modelMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*p;}',
  fragmentShader:'varying vec2 q;varying vec3 w,n;uniform sampler2D uVoile;uniform vec3 uJourC;void main(){vec3 o=normalize(cameraPosition-w);float f=pow(1.-abs(dot(o,normalize(n))),3.),d=q.x*.9+q.y*1.6+dot(o.xz,vec2(1.3,-.7))*.8,b=smoothstep(.10,.0,abs(fract(d)-.42)-.10)*.6+smoothstep(.03,.0,abs(fract(d)-.62)-.02)*.5,v=texture2D(uVoile,q*.8).r;gl_FragColor=vec4(linearToOutputTexel(vec4(mix(vec3(.62,.72,.80),uJourC,.4),1.)).rgb,(.035+.05*b*(.6+.8*v)+.30*f));}'})
 const m=new T.Mesh(G,verre11);m.renderOrder=3;g.add(m);return m}
const socleH11=.205
function socle11(M,x,z){const mt=g9.metal,or=0xf0b445,o=livery();M.at(x,.158,z,0,()=>{M.lathe(0,0,0,[[.520,0],[.520,.030],[.500,.044],[.476,.050],[.468,.060],[.468,.150],[.480,.158],[.496,.170],[.496,.186],[.480,.196],[.440,.200]],0x2b3246,g9.email,36);for(const [y,r,e] of [[.050,.484,.007],[.156,.482,.006]])M.lathe(0,y,0,[[r-.004,-e],[r+e,0],[r-.004,e]],or,mt,36)
  if(M.genreDe){const n=24,H=.036,l=.470*tau/n/2;for(let i=0;i<n;i++){const a=i*tau/n,b=a+tau/n,p=(q,y)=>[sin(q)*.4705,y,-cos(q)*.4705],N=q=>[sin(q),0,-cos(q)];M.color(or);M.ornement=orn9.feuilles;M.mesure(l,H);facette9(M,[p(a,.104-H),p(b,.104-H),p(b,.104+H),p(a,.104+H)],[N(a),N(b),N(b),N(a)],[[-l,-H],[l,-H],[l,H],[-l,H]],mt);M.ornement=0;M.demi=0}}
  M.lathe(0,.200,0,[[.445,0],[.440,.006],[.425,.005]],or,mt,36);M.disc(0,.2045,0,.428,o.main,g9.velours,30)})}
function estrade11(M){const c=0x5a3422,c2=0x6d4630,b=3,o=livery(),mt=g9.metal;M.box(0,.050,-.62,4.66,.10,1.20,mixColor(c,0,.2),11);M.box(0,.125,-.55,4.40,.055,1.00,c2,11);M.box(0,.156,-.55,4.28,.010,.88,0x7a1c24,g9.velours);if(M.genreDe){for(const z of [-.965,-.135])bande19(M,-2.10,2.10,z-.028,z+.028,.1625,o.hem,orn9.feuilles);for(const [y,z,W] of [[.082,-1.2215,2.33],[.136,-1.0515,2.20]]){M.color(0xf0b445);M.ornement=orn9.perles;M.mesure(W,.009);facette9(M,[[-W,y-.009,z],[W,y-.009,z],[W,y+.009,z],[-W,y+.009,z]],[0,0,-1],[[-W,-.009],[W,-.009],[W,.009],[-W,.009]],mt);M.ornement=0;M.demi=0}}
 for(const x of [-1.5,0,1.5])socle11(M,x,-.54)
 M.box(0,3.335,-1.30,3.5,.050,.050,0x4a2c1c,b);for(const x of [-1.5,0,1.5]){M.cyl(x,3.22,-1.30,.009,.009,.20,0xe0a640,mt,7);M.lathe(x,3.30,-1.30,[[.040,0],[.034,.012],[.012,.018]],0xe0a640,mt,12);lampe13(M,x,3.09,-1.30,1.75,.52)}}
function mannequin11(M,x,y,z){const o=livery(),b=3,vl=g9.velours,mt=g9.metal;M.at(x,y,z,0,()=>{M.lathe(0,0,0,[[.20,0],[.17,.02],[.055,.06],[.040,.20],[.052,.34],[.036,.40],[.050,.56],[.050,.62]],noyer9,b,14)
 const n=22,m=12,f=M.n,R9=v=>.10+.27*sin(PI*clamp(.10+v*.80))**.8+(v>.62?.05*sin(PI*(v-.62)/.38):0);M.color(0xd8c8a4);if(M.genreDe)M.ornement=orn9.losanges;for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const v=j/m,h=tau*i/n,q=R9(v)*(1+.012*cos(h*11)),X=sin(h)*q*1.10,Z=-cos(h)*q*.80;M.vert(X,.58+v*.74,Z,sin(h),(v>.75?.6:v<.2?-.5:0),-cos(h),h*.34,v*.74,g9.etoffe)}M.ornement=0;for(let j=0;j<m;j++)for(let i=0;i<n;i++){const p=f+j*(n+1)+i,q=p+n+1;M.tri(p,p+1,q);M.tri(p+1,q+1,q)}
 for(const s of [-1,1]){M.ball(s*.36,1.20,0,.115,.105,.12,0xcbb98f,g9.etoffe,13);M.lathe(s*.40,1.19,0,[[.050,-.02],[.058,0],[.050,.02]],noyer9,b,12,{rz:PI/2})}M.lathe(0,1.30,0,[[.075,0],[.060,.05],[.066,.09]],noyer9,b,12);M.ball(0,1.58,0,.235,.262,.235,0xb07a45,b,22);M.lathe(0,1.60,0,[[.232,-.012],[.242,0],[.232,.012]],0xf0b445,mt,22);M.ball(0,1.855,0,.026,.030,.026,0xf0b445,mt,8)
 M.strand(courbe29([[-.33,1.28,-.12],[-.14,1.16,-.315],[.08,.96,-.355],[.27,.76,-.28],[.33,.66,-.10]]),()=>.052,o.main,g9.etoffe,8,{flat:.35});M.ball(.245,.80,-.30,.050,.050,.035,o.two,vl,9)})}
let modele11=null
function figer11(g,E,W,look,{pose=null,sans=[]}={}){
 const p=modele11??=Object.assign(fighter(blue),{light:2});Object.assign(p,{x:0,z:0,h:0,k:'',u:0,floor:0,walk:0,v:0,block:0,recoil:0,alt:0,spin:0,flash:0,rx:0,rz:0,pelvis:0,lastLeg:0,lastStep:-9,wobble:0,dodgeSide:1,tuck:0,calm:0,salute:0,force:0,geste:null,cote:0,armed:false,air:null})
 if(!p.root.parent)world.add(p.root);p.root.visible=true;p.root.position.set(0,0,0);dress(p,{...starter,...look});p.armed=false;pose?.(p);for(const l of p.legs){l.px=null;l.swing=null}for(let i=0;i<26;i++){pose?.(p,i);animate(p,1/60)}p.cape.flush?.();p.root.updateMatrixWorld(true)
 const u=p.cloak.userData,S=p.suit,c=p.coupe,corps=n=>(c&&figurine('suit-'+c,n))||stock('suit',forgeSuit,n),L=[]
 if(!layered||R.software){const t9={pal:u.palette.map(v=>v.clone()),motif:u.motif.value};p.root.traverseVisible(m=>{if(!m.isMesh||!m.geometry.attributes.dye||sans.some(k=>p.worn[k]?.m===m))return;E.pose(m.geometry,new T.Matrix4().multiplyMatrices(W,m.matrixWorld),t9)})}
 else{const data=()=>({palette:u.palette.map(v=>v.clone()),motif:{value:u.motif.value},embleme:{value:new Float32Array(u.embleme.value)}}),D=data(),M1=matiereVraie11(D,.75,3.0,-2.1,5.2)
  p.root.traverseVisible(m=>{if(!m.isMesh||sans.some(k=>p.worn[k]?.m===m))return;const G=m.geometry
   if(m===S&&m.isSkinnedMesh){const o=new T.SkinnedMesh(corps(1),M1),os=S.skeleton.bones.map(b=>{const q=new T.Object3D();q.matrixAutoUpdate=false;q.matrixWorld.copy(b.matrixWorld);return q});o.bindMode='detached';o.bind(new T.Skeleton(os,S.skeleton.boneInverses.map(b=>b.clone())),new T.Matrix4());o.boundingSphere=new T.Sphere(V(0,.95,0),1.4);o.matrix.copy(W);g.add(o);L.push([o,corps]);return}
   const w=new T.Matrix4().multiplyMatrices(W,m.matrixWorld);if(G.attributes.dye){const h=m===p.worn.heaume?.m,q=m===p.worn.cimier?.m,e=m===p.worn.ecu?.m,f=h?n=>stock('heaume-'+look.heaume,()=>forgeHead(look.heaume),n):q?n=>formeCimier11(wares.cimier.items[look.cimier].kind,look.heaume,1e9,n):e?n=>formeEcu11(look.ecu,1e9,n):m===p.sheath?.children[0]?n=>stock(p.poignee9||'poignee',()=>poignee9(facon9(p,'sword')),n):()=>G,o=new T.Mesh(G);
    {const Q=V(.75,3.0,-2.1).applyMatrix4(new T.Matrix4().copy(m.matrixWorld).invert());o.material=matiereVraie11(D,Q.x,Q.y,Q.z,5.2)}
    o.matrix.copy(w);g.add(o);L.push([o,f])}
   else if(m.material.customProgramCacheKey?.()==='cape9'){const o=new T.Mesh(G.clone(),m.material);o.matrix.copy(w);o.matrixAutoUpdate=false;o.receiveShadow=true;o.frustumCulled=false;g.add(o)}})
  const v=V(0,1.15,0).applyMatrix4(W);vraie11(g,v.x,v.y,v.z,4.4,7.2,L)}
 p.root.visible=false;for(const o of [p.root,p.shadow,p.accents.stars,p.accents.swipe])o?.parent?.remove(o)}
armurerie.garnir=r=>{const W=r.w/2,D=r.d/2,M=metier9(),nord=(r.fen||[]).filter(q=>q[2]>D-.8).map(q=>[q,q[7]]);if(nord.length){for(const [q,k] of nord)q[7]=abs(q[0])<.1?0:k*.22;r.jour11=()=>{for(const [q,k] of nord)q[7]=k}}
 M.at(r.x,0,r.z,0,()=>{for(const s of [-1,1])M.at(s*(W-.20),2.42,.30,s*PI/2,()=>craft.bracketLamp9(M))});M.build(town);for(const z of baies11){wall(r.x-W+.27,r.z+z,.60,2.36,false);wall(r.x+W-.26,r.z+z,.58,2.34,false)}for(const s of [-1,1])wall(r.x+s*3.9,r.z+D-.26,2.44,.54,false);wall(r.x,r.z+D-.60,4.66,1.20,false)}
const battus11=()=>({passants:passants.map(p=>panoplies.vus.includes(p.nom)),champions:Object.keys(champions).map(k=>laurels.vaincus.includes(k)),legendes:legendes9.map((l,i)=>i<annales.legendes)})
const cle11=()=>JSON.stringify([kinds.slice(0,8).map(k=>purse.owned[k]),purse.worn,book.worn,panoplies.vus.length,laurels.vaincus.length,annales.legendes,[...figurines.recettes.keys()].length,figurines.pret,a.cloak.envMap?.uuid])
const beaux11=(k,n)=>purse.owned[k].filter(id=>wares[k].items[id]).sort((p,q)=>(q===souche12(purse.worn[k]))-(p===souche12(purse.worn[k]))||(wares[k].items[q].price||400)-(wares[k].items[p].price||400)).slice(0,n)
armurerie.exposer=(force=false)=>{
 const A=armurerie,r=rooms.armes;if(!r?.bati)return;for(const k of purse.owned.heaume){const n=panoplieDe('heaume-'+k);if(n)demander(n)}for(const k of beaux11('armure',3)){const c=wares.armure.items[k].coupe;if(c)demander(c)}
 const cle=cle11();if(!force&&cle===A.cle)return;A.cle=cle;vrais11.length=0;for(const g of A.groupes||[]){town.remove(g);g.traverse(o=>{if(o.userData.partage){o.material.dispose();o.skeleton?.dispose?.()}else o.geometry?.dispose()});const i=r.hung?.indexOf(g)??-1;if(i>=0)r.hung.splice(i,1)}A.groupes=[];A.choses=[];if(layered){A.mat??=matiereExpo11();A.mat.envMap=a.cloak.envMap;town.updateMatrixWorld();[[-4.35,2.45,.30,.62],[0,2.95,2.10,.60],[4.45,2.45,.55,.60],[-4.2,1.2,.30,.16],[-3.9,1.95,3.30,.40],[3.9,1.95,3.30,.40]].forEach(([x,y,z,k],i)=>{const p=V(r.x+x,y,r.z+z).applyMatrix4(town.matrixWorld);A.mat.userData.lampes11.value[i].set(p.x,p.y,p.z,k)})}for(const k of ['L','P','U','I'])plaques11[k].length=0;plaques11.i=0
 const W=r.w/2,D=r.d/2,mur=(x,z,h,face)=>{const g=group(town,x,0,z);g.rotation.y=h;g.userData={q:'armes',face};A.groupes.push(g);(r.hung??=[]).push(g);g.visible=roomNow===r;return g},fin=(g,M,...P)=>{M.build(g,{cast:false});g.userData.pres11=[];for(const [E,F,x,y,z,pres] of P){const m=[E.isObject3D?E:E.batir(g),F.batir(g)];for(const q of m)if(q)q.castShadow=false;if(m[1]&&m[0]){m[0].visible=false;g.userData.pres11.push([...m,V(x,y,z),pres])}}const p=gravures11(g);for(const k of ['P','U','I'])plaques11[k].length=0;return p},chose=(g,type,id,x,y,z,q,a9=true)=>{const p=V(x,y,z).applyAxisAngle(V(0,1,0),g.rotation.y);A.choses.push({type,id,x:g.position.x+p.x,y,z:g.position.z+p.z,q,a:a9})}
 {
  const g=mur(r.x-W,r.z,-PI/2,[-1,0]),M=metier9(),mien=purse.owned.heaume,C=cimiers11.filter(k=>purse.owned.cimier.includes(k)&&k!==souche12(purse.worn.cimier)).map(k=>cuve12.mien('cimier',k)),P=[0,1].map(()=>layered&&!R.software?group(g):new Etal11()),F=[new Etal11(),new Etal11()];for(const pan of [0,1])M.at(baies11[pan],0,0,0,()=>retable11(M,pan))
  ordre11().forEach((k,i)=>{const n=niche11(i),x=baies11[n.pan]+n.x,y=n.y,a9=mien.includes(k),porte=purse.worn.heaume===k;champignon11(M,x,y,-.265,a9);M.box(x,y-.018,-.499,.47,.066,.008,!a9?0x5c4630:porte?0xffd76a:0xd29a42,g9.metal,{skip:'b',soft:.12});plaque11(lieu11(x,y-.018,-.5045),heads[k].name,.46,.098,a9?{}:{encre:'#e2c795',clair:'rgba(20,8,4,.7)',gros:26})
   if(!a9){ombre11(M,k,x,y);chose(g,'heaume',k,x,y+.33,-.10,.26,false);return}
   const f=n9=>stock('heaume-'+k,()=>forgeHead(k),n9),G=f(1);if(!G.boundingBox)G.computeBoundingBox();const B=G.boundingBox,s=min(.575,.262/max(-B.min.x,B.max.x)),Y=y+.095-max(-.62,B.min.y)*s,c=porte?purse.worn.cimier:frontPris9.has(k)?null:C.shift(),q=c&&wares.cimier.items[c],cim=q&&cimiers11.includes(souche12(c)),look={armure:porte?purse.worn.armure:robes11[k]||'acier',cape:purse.worn.cape,...(cim?{cimier:c}:{})},t9=teintes11(look),W9=lieu11(x,Y,-.265,.20*sin(i*2.1+.6),s),w=W9.clone().multiply(lieu11(0,.51+crestSeat[k],0)),fc=n9=>formeCimier11(q.kind,k,1e9,n9)
   F[n.pan].pose(formeHeaume11(k,1300),W9,t9);if(cim)F[n.pan].pose(formeCimier11(q.kind,k,420),w,t9)
   if(P[n.pan].isObject3D){const D={palette:t9.pal,motif:{value:t9.motif}},L=[morceau11(P[n.pan],W9,matiereVraie11(D,.42,1.25,-1.0,.62),f)];if(cim)L.push(morceau11(P[n.pan],w,matiereVraie11(D,.42,.74-crestSeat[k],-1.0,.62),fc));vraie11(P[n.pan],x,Y,-.265,2.9,99,L)}else{P[n.pan].pose(f(1),W9,t9);if(cim)P[n.pan].pose(fc(1),w,t9)}
   chose(g,'heaume',k,x,Y,-.265,.29)})
  fin(g,M,...[0,1].map(i=>[P[i],F[i],baies11[i],1.5,-.3,5.2]))}
 {
  const g=mur(r.x,r.z+D,0,[0,1]),M=metier9(),E=new Etal11(),F=new Etal11();estrade11(M);const L=beaux11('armure',3),Hs=.158+socleH11;[0,-1.5,1.5].forEach((x,i)=>{const k=L[i];const pupitre=(t9,c)=>M.at(x,.158,-1.075,0,()=>{M.box(0,.030,.012,.60,.060,.050,0x4a2c1c,3);M.box(0,.066,-.004,.66,.135,.014,0x4a2c1c,3,{rx:.62});M.box(0,.068,-.013,.62,.112,.010,c,g9.metal,{rx:.62,soft:.1});plaque11(lieu11(x,.158+.0725,-1.075-.0195,0,1,.62),t9,.60,.150,{gros:40})});if(!k){mannequin11(M,x,Hs,-.54);pupitre('En attente d’une armure',0x9a7440);return}
   const w=wares.armure.items[k],c=w.coupe,h=c&&purse.owned.heaume.includes(c)?c:purse.owned.heaume.find(q=>robes11[q]===k)||(i?'rond':purse.worn.heaume),ec=c&&purse.owned.ecu.includes(c)?c:beaux11('ecu',9)[i]||'rond';figer11(g,{pose:(...q)=>{E.pose(...q);F.pose(...q)}},lieu11(x,Hs,-.54,x*-.12),{armure:cuve12.mien('armure',k),heaume:purse.owned.heaume.includes(h)?h:'rond',ecu:ec,cimier:purse.worn.cimier,cape:purse.worn.cape,lame:purse.worn.lame,blason:book.worn},{sans:['ecu',...(c||i?['cimier']:[])],pose:p=>{p.calm=1}});pupitre(w.name,souche12(purse.worn.armure)===k?0xffd76a:0xd29a42);chose(g,'armure',k,x,1.1,-.56,.62)})
  fin(g,M,[exposerArmes13(g,M,E,F,chose),F,0,1.2,-.5,5.0])}
 {
  const g=mur(r.x+W,r.z,PI/2,[1,0]),M=metier9(),E=new Etal11(),F=new Etal11();M.at(-baies11[0],0,0,0,()=>murEcus11(M));M.at(-baies11[1],0,0,0,()=>cabinet11(M));Object.keys(wares.ecu.items).slice(0,9).forEach((k,i)=>{const bas=i>4,x=-baies11[0]+(bas?(i-5-1.5):(i-2))*.435,y=bas?.985:1.455,mien=purse.owned.ecu.includes(k);if(!mien){graverEcu13(M,k,x,y,.41);chose(g,'ecu',k,x,y,-.07,.19,false);return}M.ball(x,y+.02,-.075,.030,.030,.022,0xf0b445,g9.metal,8);{const w=lieu11(x,y,-.105,0,.41),t9=teintes11({cape:purse.worn.cape,armure:'acier'});E.pose(formeEcu11(k,1e9,0),w,t9);F.pose(formeEcu11(k,420),w,t9)}chose(g,'ecu',k,x,y,-.12,.21)})
  const B=battus11(),rang=(L,ok,j,ch,pas)=>L.forEach((n,i)=>{const x=-baies11[1]+(i-(L.length-1)/2)*pas,y=tiroirs11[j],bon=ok[i];M.lathe(x,y,-.215,[[.070,0],[.070,.010],[.062,.018],[.060,.026]],ch==='L'?0xf0b445:0x3a2218,ch==='L'?g9.metal:3,16);if(bon)peint11(E,F,n.cle,lieu11(x,y+.026,-.215,.16*sin(i*1.7+j)),pas>.2?.134:.119);plaque11(lieu11(x,y-.018,-.4185),bon?n.nom:'?',pas*.94,.046,{gros:30,encre:'#f0d79a',clair:'rgba(20,8,4,.8)'});chose(g,'figurine',n,x,y+.13,-.22,.10,bon)})
  rang(legendes9.map((l,i)=>({nom:l.nom,mot:l.mot,cle:'l'+i})),B.legendes,3,'L',.272);rang(Object.values(champions).map((c,i)=>({nom:c.name,mot:c.motto,cle:'c'+i})),B.champions,2,'',.290);const P=passants.map((p,i)=>({nom:p.nom,mot:p.mot,cle:'p'+i})),h=Math.ceil(P.length/2);rang(P.slice(0,h),B.passants.slice(0,h),1,'',2.16/h);rang(P.slice(h),B.passants.slice(h),0,'',2.16/h)
  const nb=[...B.passants,...B.champions,...B.legendes];plaque11(lieu11(-baies11[1],2.525,-.480),'Rivaux vaincus · '+nb.filter(Boolean).length+' sur '+nb.length,1.0,.15,{encre:'#f6d88c',clair:'rgba(20,8,4,.8)'});fin(g,M,[E,F,-1.5,1.35,-.3,3.3]);const v=group(g);v.position.x=-baies11[1];vitres11(v)}
 seen='';if(attente11.length)etaler(allegements11(()=>armurerie.exposer(true)),'armurerie'+(A.tour=1-(A.tour||0)));if(vrais11.length&&layered)etaler(affiner11(),'armurerie-fin')}
const poses11={
 haute:{main:[.74,1.60,-.06],coude:[.70,1.22,.06],arme:[1.36,-.10],tourne:.10},
 terre:{main:[.66,1.02,-.34],coude:[.68,.98,.02],arme:[1.571,0],tourne:0,bas:1},
 epaule:{main:[.58,.98,-.36],coude:[.66,.92,.0],arme:[2.20,.10],tourne:-.08},
 charge:{main:[.62,1.12,-.30],coude:[.70,1.10,.10],arme:[.62,.0],tourne:.16,pas:.16}}
function arme11(M,type){const h=hue,s=type==='sun';if(type==='sword'||s){
  M.color(s?h.gold:h.core);const L=[[-.16,.075,.030],[-.95,.062,.024],[-1.16,0,0]]
  for(const q of [-1,1])M.patch((u,v)=>{const k=v*2,i=min(1,floor(k)),t9=k-i,z=mix(L[i][0],L[i+1][0],t9),w=mix(L[i][1],L[i+1][1],t9),e=mix(L[i][2],L[i+1][2],t9),x=(u-.5)*2;return [x*w,q*e*(1-abs(x)),z,1]},2,2,s?h.gold:h.edge,{out:[0,-q*.5,-.6]})
  M.box(0,0,-.13,.36,.060,.060,h.brass);for(const q of [-1,1])M.ball(q*.18,0,-.13,.040,.040,.040,h.gold,0,5);M.cyl(0,0,0,.034,.034,.20,h.leather,0,6,{rx:PI/2});M.ball(0,0,.13,.052,.052,.052,h.gold,0,6);return}
 const lance=type==='spear',a9=lance?-1.18:-.96,b=lance?.98:.62;M.cyl(0,0,(a9+b)/2,.031,.031,b-a9,h.wood,0,6,{rx:PI/2});M.ball(0,0,b,.044,.044,.05,h.brass,0,5)
 if(lance){for(const q of [-1,1])M.patch((u,v)=>{const w=[.045,.105,0][Math.round(v*2)],z=[-1.14,-1.26,-1.60][Math.round(v*2)],x=(u-.5)*2;return [x*w,q*.034*(1-abs(x))*(v<1?1:0),z,1]},2,2,h.edge,{out:[0,-q*.5,-1.3]});M.cyl(0,0,-1.13,.050,.050,.07,h.brass,0,6,{rx:PI/2});M.patch((u,v)=>[.03+.34*u,.012*sin(u*5),-.98+.24*v+.10*u*(v-.5)*-2,1],3,1,h.cloth,{both:true,out:[.2,-1,-.9]})}
 else if(type==='axe'){for(const q of [-1,1])M.patch((u,v)=>{const x=mix(.03,.36,u),e=mix(.13,.30,u**1.4);return [-x,q*.040*(1-u),-.80+(v-.5)*2*e,mix(.85,1.15,u)]},3,3,h.edge,{out:[-.2,-q*.5,-.8]});M.box(.07,0,-.80,.16,.07,.11,h.metal);M.box(0,0,-.80,.09,.085,.17,h.brass)}
 else{M.box(0,0,-.84,.56,.27,.27,h.metal);for(const q of [-1,1])M.box(q*.22,0,-.84,.075,.30,.30,h.brass);M.cyl(0,0,-1.03,.05,.02,.10,h.brass,0,6,{rx:-PI/2})}}
function corps11(coupe,pose,fin=1){
 const f0=fineness;fineness=fin>.5?.8:.5;const M=new Smith(),h=hue,q=n=>max(4,Math.round(n*fin)),P=poses11[pose],peau=coupe==='gladiateur',nord=coupe==='viking',croix=coupe==='croise',sam=coupe==='samourai',gen=coupe==='general',noir9=coupe==='noir',T9=peau?h.peau:nord?h.leather:croix?h.cloth:h.metal,pas=P.pas||0
 try{
 M.at(0,.675,0,-P.tourne,()=>{
  M.tube([[.20,.05,.7],[.345,.18],[.425,.36],[.405,.52],[.285,.64]],T9,{sz:.80,ridge:peau?0:.03,rw:.24,n:q(16)/.8});if(!peau&&!croix&&!nord)M.tube([[.366,.46],[.300,.655,1.1]],h.trim,{sz:.80,n:q(14)/.8})
  M.tube([[.355,.19,.8],[.382,.165],[.378,.115],[.350,.09,.8]],h.leather,{sz:.86,n:q(14)/.8});M.box(0,.140,-.335,.13,.10,.05,h.gold)
  const long=croix?-.36:sam||gen?-.24:-.13;M.tube([[.345,.10,.75],[.400,.02],[.455,long*.55],[.475,long],[.42,long+.01,.5]],croix?h.cloth:sam?h.laque:gen?h.trim:nord||peau?h.leather:h.trim,{sz:.88,n:q(16)/.8,wave:croix?.0:.012,waves:8});if(croix||sam||gen)M.tube([[.470,long+.05],[.486,long+.02],[.478,long-.012]],h.gold,{sz:.88,n:q(16)/.8})
  if(croix){M.box(0,.36,-.372,.085,.36,.03,h.camp);M.box(0,.42,-.374,.26,.085,.03,h.camp)}if(peau)M.strand([[-.36,.56,-.12],[-.12,.40,-.345],[.14,.24,-.330],[.33,.16,-.14]],()=>.045,h.leather,0,5,{flat:1.6})
  M.tube([[.30,.52,.8],[.415,.575],[.400,.66],[.26,.69,.8]],nord?h.crin:h.cloth,{sz:.88,n:q(14)/.8,wave:nord?.03:0,waves:7})
  for(const s of [-1,1]){const x=s*.435;if(sam)M.box(s*.50,.46,0,.10,.34,.40,h.laque,0,{rz:s*.30});else M.ball(x,.50,0,peau&&s<0?.13:.225,peau&&s<0?.13:.20,.235,peau&&s<0?h.peau:nord?h.crin:h.metal,0,q(10));if(!peau&&!nord&&!sam)M.ball(s*.50,.60,0,.055,.055,.055,h.gold,0,q(6));if(noir9)M.lathe(s*.50,.58,0,[[.09,0],[0,.24]],h.trim,0,q(6),{rz:-s*.6});if(gen)M.ball(s*.52,.53,-.10,.13,.12,.14,h.gold,0,q(8))}
  if(!peau&&!sam)for(const s of [-1,1])M.ball(s*.26,.56,-.315,.052,.052,.035,h.gold,0,q(6))
  const pli=(u,v)=>{const x=(u-.5)*2,w=mix(.30,.52,v**.8);return [x*w,.60-1.06*v,.27+.24*v**1.3-.10*x*x*(1-v*.6)+.035*v*cos(x*9.4),1]},nu=q(10),nv=q(6);M.patch((u,v)=>pli(u,v*.93),nu,nv,h.cloth,{out:[0,.2,-1]});M.patch((u,v)=>{const p=pli(u,v);p[2]-=.022;p[3]=.62;return p},nu,nv,h.lining,{out:[0,.2,1.6]});M.patch((u,v)=>{const p=pli(u,.93+.07*v);p[2]+=.006*sin(PI*v);return p},nu,1,h.gold,{out:[0,.2,-1]})
 })
 for(const s of [-1,1]){const z=s*pas-.02*s,x=s*.225,c=peau?h.leather:nord?h.leather:h.metal;M.strand([[s*.20,.62,0],[x,.36,z*.5-.03],[x*1.03,.10,z]],u=>.150-.030*u,peau?h.peau:nord?h.leather:croix?h.mail:c,0,q(7));M.ball(x,.37,z*.5-.05,.150,.140,.150,peau||nord?h.leather:h.metal,0,q(8));if(!peau&&!nord)M.ball(x,.37,z*.5-.185,.050,.055,.035,h.gold,0,q(6));M.ball(x*1.06,.085,z-.09,.135,.105,.235,c,0,q(9));M.box(x*1.06,.018,z-.08,.24,.036,.42,h.ink)}
 const bras=(e,c,m,nu)=>{M.strand([e,c,m],u=>.105-.012*u,nu?h.peau:nord?h.mail:h.trim,0,q(7));M.ball(...c,.115,.110,.115,nu?h.leather:h.metal,0,q(7));M.ball(...m,.118,.112,.125,nu?h.leather:h.metal,0,q(8))};bras([.435,1.15,0],P.coude,P.main,false);bras([-.435,1.15,0],[-.68,.98,-.04],[-.60,.98,-.34],peau)
 }finally{fineness=f0}
 return M}
const looks11=cle=>{const i=+cle.slice(1),r=cle[0]==='p'?passants[i]:cle[0]==='c'?Object.values(champions)[i]:legendes9[i];return {look:r?.look||{armure:'bronze',heaume:'rond',cape:'levant',cimier:'eventail',ecu:'rond'},arme:r?.arme||r?.weapon||'sword'}},moules11=new Map()
function peint11(E,F,cle,W,k=.104){
 const {look,arme}=looks11(cle),i=+cle.slice(1),coupe=wares.armure.items[look.armure]?.coupe||'',type=arme,pose=type==='spear'?['terre','haute'][i%2]:['haute','terre','epaule','charge','haute','epaule'][(i*5+cle.charCodeAt(0))%6],P=poses11[pose],t9=teintes11(look),w=W.clone().multiply(lieu11(0,0,0,0,k)),mur=(q,c,f)=>{const n='corps'+coupe+pose+type+f;if(!moules11.has(n)){const M=corps11(coupe,pose,f),bas=P.bas&&type==='sword';M.at(...P.main,0,()=>arme11(M,type),{rx:bas?-PI/2:P.arme[0],rz:P.arme[1]});moules11.set(n,M.suitGeometry())}return leger11(moules11.get(n),f===1?1080:380)}
 const tete=w.clone().multiply(lieu11(0,1.618,0,-P.tourne*1.6)),H=stock('heaume-'+look.heaume,()=>forgeHead(look.heaume),2),ci=wares.cimier.items[look.cimier]||wares.cimier.items.eventail,C=lieu11(0,.51+crestSeat[look.heaume],0),yeux=moules11.get('yeux')||(()=>{const M=new Smith();for(const s of [-1,1])M.ball(s*.135,.012,-.512,.050,.040,.022,hue.ivory,0,6);const g=M.suitGeometry();moules11.set('yeux',g);return g})()
 for(const [L,f,nh,nc,ne] of [[E,1,560,230,150],[F,.5,170,60,50]]){L.pose(mur(0,0,f),w,t9);L.pose(leger11(H,nh),tete,t9);if(!frontPris9.has(look.heaume)||ci.kind!=='eventail')L.pose(formeCimier11(ci.kind,look.heaume,nc),tete.clone().multiply(C),t9);L.pose(formeEcu11(look.ecu,ne,2),w.clone().multiply(lieu11(-.70,1.0,-.46,.42,.86)),t9);if(f===1&&!frontPris9.has(look.heaume))L.pose(yeux,tete,t9)}}
{const v=V();listeners.push(n=>{if(n!=='draw'||roomNow!==rooms.armes)return
 for(const g of armurerie.groupes)for(const L of g.userData.pres11||[]){v.copy(L[2]);g.localToWorld(v);const p=v.distanceTo(camera.position)<L[3]+(L[0].visible?.3:0);L[0].visible=p;L[1].visible=!p}
 for(const q of vrais11){if(!q.g.visible||q.g.parent&&!q.g.parent.visible)continue;v.copy(q.c);q.g.localToWorld(v);const d=v.distanceTo(camera.position),e=q.n<0?0:.2,k=d<q.pres+(q.n===0?e:0)?0:d<q.loin+(q.n===1?e:0)?1:2;q.poser(k||q.fin?k:1)}})}
{const ray=typeof T.Raycaster==='function'?new T.Raycaster():null,pt=new T.Vector2(),c=V(),o=V(),d=V();let tape=null
 armurerie.viser=(x,y)=>{if(!ray||roomNow!==rooms.armes)return null;camera.updateMatrixWorld();pt.set(x/innerWidth*2-1,1-y/innerHeight*2);ray.setFromCamera(pt,camera);town.updateMatrixWorld();o.copy(ray.ray.origin);d.copy(o).add(ray.ray.direction);town.worldToLocal(o);town.worldToLocal(d);d.sub(o).normalize()
  let best=null,loin=1e9;for(const q of armurerie.choses)for(let e=-(q.hh||0);e<=(q.hh||0)+1e-6;e+=.2){c.set(q.x,q.y+e,q.z).sub(o);const l=c.dot(d);if(l<.2||l>loin)continue;if(c.lengthSq()-l*l<q.q*q.q){best=q;loin=l}}return best}
 armurerie.prendre=q=>{
  if(q.type==='arme')return decrocher13(q)
  if(q.type==='figurine'){if(!q.a){say('Cette place attend un rival de plus',1.8);foley(260,160,.10,.08);return}tone(1320,1760,.14,'sine',.04);say(q.id.nom+(q.id.mot?' · '+q.id.mot:''),2.8);return}
  const w=wares[q.type]?.items[q.id];if(!w)return;if(!q.a){foley(260,160,.10,.08);say(w.name+' · '+(w.gift?'à gagner':w.price+' pièces'),2.2);return}
  if(souche12(purse.worn[q.type])===q.id){tone(660,880,.12,'triangle',.05);say(q.type==='arme'?w.name+' · ton arme en duel':w.name+' · déjà sur toi',1.8);return}
  if(!put(q.type,q.id))return;redress();signal('look',{});if(q.type==='arme'){foley(1800,900,.16,.12);say(w.name+' · ton arme en duel',2.2)}else{burst(a,a.h+PI,'block');foley(1300,700,.12,.1);cheer(.4);say(w.name,1.6)}}
 if(typeof C==='object'&&C?.addEventListener){const libre=()=>roomNow===rooms.armes&&roam.on&&!paused&&!sheet&&!speech&&!pastime&&!$('#menu').open
  document.addEventListener('pointerdown',e=>{tape=e.target===C&&!(e.button>0)&&libre()?{id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp}:null},{capture:true,passive:true})
  document.addEventListener('pointerup',e=>{const q=tape;tape=null;if(!q||q.id!==e.pointerId||e.timeStamp-q.t>320||hypot(e.clientX-q.x,e.clientY-q.y)>12||!libre())return;const v=armurerie.viser(e.clientX,e.clientY);if(v)armurerie.prendre(v)},{capture:true,passive:true})}}
{const fiche=(id,name,x,z,facing,titre,tabs,dit)=>doors.push({id,name,...inRoom('armes',x,z),facing:0,inside:true,open(){openSheet({id:'armoire',name:titre,who:'La salle d’armes',tabs,say:dit,facing,mine:true})}})
 fiche('mes-heaumes','Tes heaumes',-4.05,.25,-PI/2,'Tes heaumes',['heaume','cimier'],'Chacun à sa niche, ciré, prêt à sortir.');fiche('mes-armures','Tes armures',0,2.35,0,'Tes armures',['armure','arme','ecu','cape','lame'],'Du fer, du cuir, et un peu de fierté.')
 doors.push({id:'mes-figurines',name:'Tes figurines',...inRoom('armes',4.15,1.6),facing:0,inside:true,open(){const B=battus11(),n=[...B.passants,...B.champions,...B.legendes],k=n.filter(Boolean).length,reste=[...passants.filter((p,i)=>!B.passants[i]).map(p=>p.nom),...Object.values(champions).filter((c,i)=>!B.champions[i]).map(c=>c.name)]
  speak('Le cabinet des figurines',!k?'Chaque rival que tu bats laisse ici sa figurine, peinte à ses couleurs. La première t’attend.':k===n.length?'Les '+n.length+' figurines sont là. Pas une place de libre.':k+(k>1?' figurines sur ':' figurine sur ')+n.length+'.'+(reste.length?' Il te manque '+reste[k*7%reste.length]+'.':' Les dernières sont des légendes.'),[['Refermer',hush]])}})}
function deloger11(r){
 const avant=nidR;let n=0;nidR=r;try{for(const o of [...nidP()]){const G=nidGoods[o.k];if(!G||!nidP().includes(o)||['tapis','plafond'].includes(G.kind)||nidTable(o))continue
  if(G.kind==='mur'){if(!Number.isFinite(o.y)||tientMur9(o,r))continue;n++;const q=placeMur9(o.k,r);if(q)Object.assign(o,{x:q.x,z:q.z,h:q.h,y:q.y});else{nidP().splice(nidP().indexOf(o),1);nid.stock[o.k]=(nid.stock[o.k]||0)+1;rangerTon9(o)}continue}
  if(!r.fixes.some(b=>nidCross(nidCorners(o,-.04),nidBox(b))))continue;n++;const L=nidRiders(o),x0=o.x,z0=o.z;let ok=false
  for(let e=.15;e<8&&!ok;e+=.15)for(let i=0;i<16&&!ok;i++){o.x=x0+e*sin(i*tau/16);o.z=z0+e*cos(i*tau/16);ok=nidFits(o,L)}
  if(ok)for(const q of L){q.x+=o.x-x0;q.z+=o.z-z0}else{o.x=x0;o.z=z0;for(const q of [...L,o]){nidP().splice(nidP().indexOf(q),1);nid.stock[q.k]=(nid.stock[q.k]||0)+1;rangerTon9(q)}}}}finally{nidR=avant}
 if(n)nidSave();return n}
{const avant=rooms.armes.enter;rooms.armes.enter=r=>{r.jour11?.();deloger11(r);avant(r);armurerie.exposer()}}
figurer12(()=>{const g=new T.Group(),M=new Smith();M.box(0,0,0,.01,.01,.01,hue.metal);const G=M.suitGeometry(),m=new T.SkinnedMesh(G,matiereVraie11(null,0,1,-1,1)),os=joints.map(()=>new T.Object3D());m.bindMode='detached';m.bind(new T.Skeleton(os,os.map(()=>new T.Matrix4())),new T.Matrix4());m.boundingSphere=new T.Sphere(V(),1);g.add(m,new T.Mesh(G,matiereVraie11(null,0,1,-1,1)));new Etal11().pose(G,new T.Matrix4(),teintes11()).batir(g);vitres11(g);return g})
//@@ rateliers.js
'use strict'
const R13={s:.86,W:2.36,z:-.309,h:-.80,yg:1.268,haut:1.253,bas:.43,Y0:.166,Y1:1.765}
const lames13=['samourai','','viking','croise','gladiateur','noir']
const noms13={
 '':['Fidèle','ton épée','Ta toute première. De l’or tressé sous la garde, ton blason au pommeau, et pas une brèche.'],
 samourai:['Libellule','le sabre du levant','Une lame courbe, un seul tranchant. Elle se pose, et elle est déjà repartie.'],
 viking:['Morsure','l’épée du Nord','Des runes courent dans l’acier. Elles disent : « Ne me prête pas. »'],
 croise:['Promesse','l’épée du croisé','Croix rouge et cuir clair. On la tire quand on a donné sa parole.'],
 gladiateur:['Arène','le glaive','Courte, large, une poignée d’os pour quatre doigts. Elle a connu mille sandales.'],
 noir:['Corbeau','l’épée du chevalier noir','Des dents le long de la lame, deux ailes pour garde. Elle n’aime pas qu’on rie.']}
const lances13={gladiateur:['Fourchette','le trident','Trois dents, et toujours faim.'],croise:['Bannière','la lance du croisé','On la voit venir de loin. C’est fait exprès.'],noir:['Aiguillon','la lance noire','Elle ne pique qu’une fois. Elle vise bien.'],general:['Croissant','la lance du général','Une lune au bout d’un manche. Elle éclaire surtout les adversaires.']}
const manches13={spear:['Grande-Perche','la lance','La plus longue de la salle. Attention au lustre.'],axe:['Bûcheronne','la hache','Une seule joue qui coupe. C’est bien assez.'],hammer:['Toc-Toc','le marteau','Quand Toc-Toc frappe, on ouvre.']}
const nomArme13=q=>q.id==='sword'?noms13[q.f||'']||noms13['']:q.id==='spear'&&lances13[q.f]||manches13[q.id]
const traits13=new WeakMap(),facesDe13=G=>{let L=traits13.get(G);if(!L){const p=G.attributes.position,I=G.index;L=new Float32Array(I.count*3);for(let i=0;i<I.count;i++){const k=I.getX(i);L[i*3]=p.getX(k);L[i*3+1]=p.getY(k);L[i*3+2]=p.getZ(k)}traits13.set(G,L)}return L}
function tranche13(G,z){const L=facesDe13(G);let a9=9,b=-9,c=9,e=-9;for(let i=0;i<L.length;i+=9)for(let k=0;k<3;k++){const p=i+k*3,q=i+(k+1)%3*3,u=L[p+2]-z,v=L[q+2]-z;if(u*v>=0)continue;const w=u/(u-v),x=L[p]+w*(L[q]-L[p]),y=L[p+1]+w*(L[q+1]-L[p+1]);a9=min(a9,x);b=max(b,x);c=min(c,y);e=max(e,y)}return a9<b?[a9,b,c,e]:[-.045,.045,-.03,.03]}
function sousGarde13(G,x){const L=facesDe13(G);let best=9;for(const y of [-.02,0,.02])for(let i=0;i<L.length;i+=9){const X=L[i],Y=L[i+1],bx=L[i+3]-X,by=L[i+4]-Y,cx=L[i+6]-X,cy=L[i+7]-Y,d=bx*cy-cx*by;if(abs(d)<1e-12)continue;const px=x-X,py=y-Y,u=(px*cy-cx*py)/d,w=(bx*py-px*by)/d;if(u<0||w<0||u+w>1)continue;const z=L[i+2]+u*(L[i+5]-L[i+2])+w*(L[i+8]-L[i+2]);if(z>-.245&&z<-.06)best=min(best,z)}return best<9?best:-.18}
const envergure13=(G,h,s)=>{const L=facesDe13(G),C=cos(h),S=sin(h);let a9=9,b=-9;for(let i=0;i<L.length;i+=3){const x=(L[i]*C-L[i+1]*S)*s;a9=min(a9,x);b=max(b,x)}return [a9,b]}
const bouts13=G=>{const L=facesDe13(G);let a9=9,b=-9;for(let i=2;i<L.length;i+=3){a9=min(a9,L[i]);b=max(b,L[i])}return [a9,b]}
function arc13b(M,x0,x1,y0,y1,z,e,c){const n=7,X=(x0+x1)/2,l=(x1-x0)/2,A=[];for(let i=0;i<=n;i++){const u=i/n;A.push([l*(1-u)*(1+.55*u*(1-u)),mix(y0,y1-.040,sin(u*PI/2)**.86)])}const L=[...A.map(([x,y])=>[X-x,y]),...A.slice(0,-1).reverse().map(([x,y])=>[X+x,y])];M.color(c)
 for(let i=0;i<L.length-1;i++){const [a0,b0]=L[i],[a1,b1]=L[i+1],k=hypot(a1-a0,b1-b0)*i;facette9(M,[[a1,b1,z],[a0,b0,z],[a0,y1,z],[a1,y1,z]],[0,0,-1],[[b1,a1],[b0,a0],[y1,a0],[y1,a1]],g9.bois);facette9(M,[[a0,b0,z],[a1,b1,z],[a1,b1,z+e],[a0,b0,z+e]],[(X-(a0+a1)/2)*3,-.6,0],[[b0,z],[b1,z],[b1,z+e],[b0,z+e]],g9.bois,.72)}
 M.strand(L.map(([x,y])=>[x,y+.004,z-.004]),()=>.0075,0xe0a640,g9.metal,4)}
function arcature13(M,B,fond,axes){
 const {W,Y0,Y1,haut,bas}=R13,c=0x5a3422,c2=0x6d4630,c3=mixColor(c2,0xffffff,.12),b=3,mt=g9.metal,vl=g9.velours,or=0xf0b445,Ya=1.515,cote=W/2-.028
 M.box(0,.055,-.256,W+.08,.11,.508,mixColor(c,0,.24),b);M.box(0,.121,-.254,W+.04,.022,.494,c2,b);M.box(0,.140,-.250,W,.016,.474,c3,b);M.box(0,.152,-.262,W-.17,.012,.33,fond,vl,{skip:'b'})
 frise12(M,0,.056,-.5115,W-.02,.050,orn9.feuilles,or);frise12(M,0,.1205,-.5022,W+.02,.013,orn9.perles,or)
 for(const s of [-1,1]){M.box(s*cote,(Y0+1.86)/2,-.108,.050,1.86-Y0,.216,c,b);colonnette11(M,s*cote,.148,Y1+.004,-.232,c2,.021)}
 M.box(0,1.823,-.114,W+.01,.110,.228,c2,b);M.box(0,1.888,-.126,W+.07,.022,.270,c3,b);frise12(M,0,1.8695,-.2295,W-.02,.014,orn9.oves,or)
 for(let i=0;i<B.length-1;i++){const x1=B[i],x0=B[i+1],X=(x0+x1)/2,w=(x1-x0)/2,f=M.n,nu=6,nv=8,H=Y1+.01-Y0;M.color(fond)
  for(let j=0;j<=nv;j++)for(let k=0;k<=nu;k++){const u=k/nu*2-1,v=j/nv,x=X+u*w,o=(axes[i]??X)-x;M.vert(x,Y0+v*H,-.046,-u*.16,.12,-1,u*w,v*H,vl,0,0,.60+1.05*Math.exp(-(u*u*.8+((v-.80)/.40)**2))-.30*Math.exp(-((o/.085)**2))*(v>.08?1:.4))}
  for(let j=0;j<nv;j++)for(let k=0;k<nu;k++){const p=f+j*(nu+1)+k;M.tri(p,p+1,p+nu+2);M.tri(p,p+nu+2,p+nu+1)}
  arc13b(M,x0+.010,x1-.010,Ya,Y1+.006,-.100,.052,c2)}
 for(const [y,h] of [[haut,.082],[bas,.062]]){M.box(0,y,-.068,W-.10,h,.040,c2,b,{skip:'blr'});frise12(M,0,y,-.0887,W-.11,h*.52,orn9.entrelacs,or)}
 for(let i=1;i<B.length-1;i++){M.box(B[i],(Y0+Y1)/2,-.0775,.024,Y1-Y0,.047,c2,b,{skip:'btu'});for(const [y,h] of [[Y0+.016,.034],[Ya-.012,.026]])M.box(B[i],y,-.090,.044,h,.058,c3,b,{skip:'b'})}
 for(const x of [.60,-.60]){M.lathe(x,1.888,-.262,[[.030,0],[.022,.012],[.010,.020]],or,mt,10,{rx:-PI/2});M.strand([[x,1.888,-.272],[x,1.925,-.36],[x,1.952,-.47],[x,1.935,-.560]],()=>.0085,0xe0a640,mt,5);lampe13(M,x,1.880,-.575,1.25,.42)}}
const nom13=(M,ou,x,w,texte,mien,porte)=>{M.box(x,1.815,-.2305,w,.064,.007,!mien?0x6a4a30:porte?0xffd76a:0xd29a42,g9.metal,{skip:'b',soft:.10});M.box(x,1.815,-.2350,w-.014,.050,.004,porte?0x5a1420:0x2a150d,g9.mat,{skip:'b'});for(const s of [-1,1])M.ball(x+s*(w/2-.017),1.815,-.2375,.0050,.0050,.0035,mien?0xf0c060:0x8a6a44,g9.metal,5);plaque11(lieu11(ou+x,1.815,-.2378),texte,w*.86,.074,{police:'Rocker',gros:mien?46:42,encre:mien?'#ffe6a8':'#b89468',clair:'rgba(12,4,2,.85)'})}
const crochet13=(M,X,y,Zr,Za)=>{const mt=g9.metal;M.strand([[X,y,Zr],[X,y,Za+.030],[X,y+.003,Za+.006],[X,y+.016,Za-.010],[X,y+.038,Za-.012]],()=>.0088,0xe0a640,mt,5);M.ball(X,y+.045,Za-.012,.0140,.0140,.0140,0xffd77a,mt,5);M.strand([[X,y,Zr-.012],[X,y,Za+.022]],()=>.0128,0x5a2f1c,g9.cuir,6)}
const cheville13b=(M,X,y,Zr,Za)=>{M.strand([[X,y,Zr],[X,y,Za]],()=>.0080,0xe0a640,g9.metal,5);M.strand([[X,y,Zr-.012],[X,y,Za+.012]],()=>.0112,0x5a2f1c,g9.cuir,5);M.ball(X,y,Za-.003,.0125,.0125,.0105,0xffd77a,g9.metal,5)}
function console13(M,x,z,h,X0,X1,Zf,y,e,c){const C=cos(h),S=sin(h),p=(X,Z)=>[x+X*C+Z*S,z-X*S+Z*C],m=x+(X0+X1)/2*C,w=(X1-X0)/2,f=(P,N,k)=>facette9(M,P,N,P.map(q=>[q[0]+q[2],q[1]]),g9.bois,k);M.color(c)
 for(const [k,y1,y0,g] of [[1,y,y-e,0],[.72,y-e,y-e*1.9,.016]]){const M0=(X0+X1)/2,[a9,b]=[p(M0+w*k,Zf+g),p(M0-w*k,Zf+g)],c9=[m+w*k*.92,-.074],d=[m-w*k*.92,-.074],Q=[a9,b,d,c9];f(Q.map(q=>[q[0],y1,q[1]]),[0,1,0],1);f(Q.map(q=>[q[0],y0,q[1]]),[0,-1,0],.7);for(const [u,v] of [[a9,b],[b,d],[c9,a9]]){const nx=v[1]-u[1],nz=u[0]-v[0],o=(nx*((u[0]+v[0])/2-m)+nz*((u[1]+v[1])/2+.15))<0?-1:1;f([[u[0],y0,u[1]],[v[0],y0,v[1]],[v[0],y1,v[1]],[u[0],y1,u[1]]],[nx*o,-.12*(k<1),nz*o],k<1?.86:1)}}}
function pince13(M,x,y,z,R,zr){for(const s of [-1,1]){M.strand([[x+s*(R+.004),y,zr],[x+s*(R+.010),y,z+R*.3],[x+s*(R+.002),y,z-R*.55],[x+s*R*.58,y,z-R*1.02],[x+s*R*.40,y,z-R*1.30]],()=>.0082,0xe0a640,g9.metal,5);M.ball(x+s*R*.40,y,z-R*1.34,.0120,.0120,.0120,0xffd77a,g9.metal,5)}}
const armureDe13=f=>Object.keys(wares.armure.items).find(k=>wares.armure.items[k].coupe===f&&!k.includes('~')),faconDe13=(armure,type)=>{const c=wares.armure.items[armure]?.coupe;return c&&forges9[c+'-'+type]?c:''}
const cleArme13=(type,f)=>'arme'+type+(f?'-'+f:''),formeArme13=(type,f,n=0)=>stock(cleArme13(type,f),()=>forgeWeapon(type,f),n)
const robeArme13=(type,f)=>{const k=f&&armureDe13(f),mien=k?cuve12.mien('armure',k):faconDe13(purse.worn.armure,type)?'acier':purse.worn.armure;return {lame:purse.worn.lame,cape:purse.worn.cape,armure:mien}}
const portee13=q=>purse.worn.arme===q.id&&faconDe13(purse.worn.armure,q.id)===(q.f||'')
let numero13=0
function exposerArmes13(g,M,E,F,chose){
 const D=metier9(),A=armurerie,{s,z,h,yg,haut,bas}=R13,u=A.mat?.userData;numero13=0
 if(u?.trempe){u.trempe.value.x=trempes[souche12(purse.worn.lame)]||0;graver({cloak:A.mat},(blasons[book.worn]||blasons.croix).art)}
 const pend=(x,type,f,W,mien,y,hh)=>{const n=++numero13,t9=mien?teintes11(robeArme13(type,f)):bois11();E.pose(formeArme13(type,f,1),W,t9,{num:n});F.pose(leger11(formeArme13(type,f,1),460),W,t9,{num:n});chose(g,'arme',type,x,y,z,.17,mien);Object.assign(A.choses.at(-1),{f,n,hh,g,W:W.clone(),porte:portee13({id:type,f})})}
 const xe=-3.9,larges=lames13.map(f=>envergure13(formeArme13('sword',f,0),h,s)),jour=(2.235-larges.reduce((n,q)=>n+q[1]-q[0],0))/(lames13.length-1),axes=[],B=[R13.W/2-.05];{let x=1.100;larges.forEach(([a9,b],i)=>{axes.push(x-b);x-=b-a9;if(i<larges.length-1)B.push(x-jour/2);x-=jour})}B.push(-R13.W/2+.05)
 M.at(xe,0,0,0,()=>arcature13(M,B,0x6d1822,axes))
 lames13.forEach((f,i)=>{const x=axes[i],G=formeArme13('sword',f,0),mien=!f||purse.owned.armure.some(k=>souche12(k)===armureDe13(f)),zg=max(sousGarde13(G,.122),sousGarde13(G,-.122)),Y=yg-s*zg,W=lieu11(xe+x,Y,z,h,s,-PI/2),cb=tranche13(G,(bas-Y)/s)
  pend(xe+x,'sword',f,W,mien,.98,.62)
  D.at(xe,0,0,0,()=>{const X=.122*s,[c0,c1]=[cb[0]*s-.013,cb[1]*s+.013];console13(D,x,z,h,-X-.026,X+.026,.034,yg-.0225,.030,0x7a4f34);console13(D,x,z,h,c0-.020,c1+.020,.034,bas-.008,.026,0x7a4f34)
   D.at(x,0,z,h,()=>{for(const q of [-1,1])crochet13(D,q*X,yg-.0128,.060,-.052);for(const q of [c0,c1])cheville13b(D,q,bas+.004,.056,-.040)})})
  M.at(xe,0,0,0,()=>nom13(M,xe,x,.315,(noms13[f]||noms13[''])[0],mien,portee13({id:'sword',f})))})
 const xh=3.9,coupes=['',...purse.owned.armure.map(k=>wares.armure.items[k]?.coupe).filter(Boolean)],L=[['spear',1.02,-.352,.80],['axe',.425,z,.355],['hammer',-.480,z,-.385],['spear',-1.02,-.352,-.80]],Bh=[R13.W/2-.05,.73,-.02,-.75,-R13.W/2+.05]
 M.at(xh,0,0,0,()=>arcature13(M,Bh,0x6d1822,L.map(q=>q[1])))
 L.forEach(([type,x,Z,xn],i)=>{const v=coupes.filter(c=>c&&forges9[c+'-'+type]),f=i===3?v.at(-1)||'gladiateur':v.length&&type!=='spear'?v[0]:'',G=formeArme13(type,f,0),mien=purse.owned.arme.includes(type)&&(!f||coupes.includes(f)),[,talon]=bouts13(G),Y=.166+talon*s,tourne=type==='spear'&&x<0?PI:0,W=lieu11(xh+x,Y,Z,tourne,s,PI/2)
  pend(xh+x,type,f,W,mien,type==='spear'?1.45:1.02,type==='spear'?1.2:.62)
  D.at(xh,0,0,0,()=>{const sg=tourne?-1:1,c=tranche13(G,talon-.03),r=max(.030,(c[1]-c[0])/2*s+.010),xc=x+sg*(c[0]+c[1])/2*s;D.lathe(xc,.156,Z,[[r+.026,0],[r+.026,.008],[r+.012,.014],[r+.007,.050],[r,.054],[r-.002,.014]],0xe0a640,g9.metal,14);D.disc(xc,.170,Z,r,0x3a1a10,g9.cuir,12)
   for(const y of [haut,bas]){const k=tranche13(G,(Y-y)/s),R9=max(k[1]-k[0],k[3]-k[2])/2*s;pince13(D,x+sg*(k[0]+k[1])/2*s,y,Z,clamp(R9,.026,.075)+.005,-.0885)}})
  M.at(xh,0,0,0,()=>nom13(M,xh,xn,.36,nomArme13({id:type,f})[0],mien,portee13({id:type,f})))})
 const N=group(g);D.build(N,{cast:false});E.batir(N);return N}
function contour13(G,n=40){const p=G.attributes.position,I=G.index,L=[];let cy=0,a9=9,b=-9;for(let i=0;i<p.count;i++){a9=min(a9,p.getY(i));b=max(b,p.getY(i))}cy=(a9+b)/2;for(let k=0;k<n;k++){const h=k*tau/n+1e-4,C=cos(h),S=sin(h);let m=.05;for(let i=0;i<I.count;i++){const q=I.getX(i),r=I.getX(i%3===2?i-2:i+1),x0=p.getX(q),y0=p.getY(q)-cy,x1=p.getX(r),y1=p.getY(r)-cy,u=x0*S-y0*C,v=x1*S-y1*C;if(u*v>0||u===v)continue;const w=u/(u-v),t9=(x0+w*(x1-x0))*C+(y0+w*(y1-y0))*S;m=max(m,t9)}L.push([C*m,S*m+cy])}return L}
function graverEcu13(M,k,X,Y,e){const P=contour13(formeEcu11(k,420)).map(([x,y])=>[X+x*e,Y+y*e]),n=P.length,f=M.n,vl=g9.velours;M.color(0x2f6a50);M.vert(X,Y,-.0650,0,.1,-1,0,0,vl,0,0,1.02);for(const [x,y] of P)M.vert(x,y,-.0650,(x-X)*-2.2,(y-Y)*-2.2,-1,x-X,y-Y,vl,0,0,y>Y?.62:1.10);for(let i=0;i<n;i++)M.tri(f,f+1+(i+1)%n,f+1+i);ruban11(M,P,-.0668,.0042,0xb8862e);ruban11(M,P.map(([x,y])=>[X+(x-X)*.80,Y+(y-Y)*.80]),-.0662,.0018,0x8a6a30)}
class Ciseleur13 extends Enclume{
 pan(n){return Math.round(n*2.4)}
 fut(R0,n,c,o={}){return super.fut(o.vif||R0.length<3?R0:adoucir13(R0),this.rond&&o.pans?max(9,n):n,c,this.rond&&o.pans?{...o,pans:false,tour:0}:o.pans?{...o}:o)}
 bras(fn,nu,n,c,o={}){return super.bras(fn,nu,this.rond&&o.pans?max(9,n):n,c,this.rond&&o.pans?{...o,pans:false,tour:0,e:.84}:o)}
 nappe(fn,nu,nv,c,o){return super.nappe(fn,nu,nv>1?nv*3:nv,c,o)}
 plaque(P,y1,e,c,o){return super.plaque(arrondir13(P),y1,e,c,o)}
 clou(x,y,z,r,c,s=1,h=.6,n=6){return super.clou(x,y,z,r,c,s,h,16)}
 virole(z,r,l,c=hue.brass,{x=0,sy=1,n=12,h=.009}={}){const P=[[z-l/2,r-.002,.7]];for(let i=0;i<=6;i++){const a=PI*i/6;P.push([z-l*.44*cos(a),r+h*(.28+.72*sin(a)),.86+.24*sin(a)])}P.push([z+l/2,r-.002,.7]);return super.fut(P,n,c,{x,sy,orne:orne9.laiton})}
 lame(z0,z1,large,mince,o={}){const deux=L=>L.flatMap((v,i)=>i?[(v+L[i-1])/2,v]:[v]);return super.lame(z0,z1,large,mince,{...o,crans:deux(o.crans||lameCrans),...(o.fin?{fin:deux(o.fin)}:{})})}
 spire(z0,z1,rayon,t,tours,c,{sy=1}={}){this.color(c);this.orne=orne9.laiton;const N=Math.round(tours*38),K=6,t0=this.idx.length,f=this.n;for(let i=0;i<=N;i++){const u=i/N,a=tours*tau*u,z=mix(z0,z1,u),r=rayon(z),C=cos(a),S=sin(a)*sy;for(let j=0;j<=K;j++){const b=j*tau/K,q=1+.26*cos(2*(b-i*.92)),e=cos(b),k=sin(b);this.vert((r+t*(.30+.86*e*q))*C,(r+t*(.30+.86*e*q))*S,z+t*.92*k*q,C*e,S*e,k,0,0,0,0,0,.74+.34*clamp(e*q))}}for(let i=0;i<N;i++)for(let j=0;j<K;j++){const a=f+i*(K+1)+j,b=a+K+1;this.tri(a,b,a+1);this.tri(a+1,b,b+1)}this.orne=0;return this.sens(t0)}
 ombrer(){return this}
 *ombres(M0,force=1.25,R0=.1){const {P:p,N:m,idx:I}=M0,{P,N,K}=this,g=new Map(),cle=(x,y,z)=>x*73856093^y*19349663^z*83492791,q=v=>floor9(v/R0)
  for(let k=0;k<I.length;k+=3){const [a,b,c]=[I[k]*3,I[k+1]*3,I[k+2]*3],ux=p[b]-p[a],uy=p[b+1]-p[a+1],uz=p[b+2]-p[a+2],vx=p[c]-p[a],vy=p[c+1]-p[a+1],vz=p[c+2]-p[a+2],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=hypot(nx,ny,nz);if(l<1e-9)continue;const o=[(p[a]+p[b]+p[c])/3,(p[a+1]+p[b+1]+p[c+1])/3,(p[a+2]+p[b+2]+p[c+2])/3,nx/l,ny/l,nz/l,l/2],h=cle(q(o[0]),q(o[1]),q(o[2]));g.has(h)?g.get(h).push(o):g.set(h,[o])}
  for(let i=0;i<this.n;i++){if(i%400===399)yield;const j=i*3,x=P[j]+N[j]*.006,y=P[j+1]+N[j+1]*.006,z=P[j+2]+N[j+2]*.006;let s=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const l=g.get(cle(q(x)+a,q(y)+b,q(z)+c));if(l)for(const o of l){const dx=o[0]-x,dy=o[1]-y,dz=o[2]-z,r=dx*dx+dy*dy+dz*dz;if(r>R0*R0||r<1.6e-4)continue;const w=sqrt(r),ci=(dx*N[j]+dy*N[j+1]+dz*N[j+2])/w;if(ci<.10)continue;s+=o[6]*ci*abs(dx*o[3]+dy*o[4]+dz*o[5])/w/(PI*r+o[6])*(1-r/(R0*R0))}}K[j+1]*=1-min(.66,s*force)}}
}
const adoucir13=R0=>courbe29(R0.map(([z,r,k=1])=>[z,r,k]),3).map(([z,r,k])=>[z,max(0,r),k])
const arrondir13=P=>{const n=P.length,at=i=>P[(i%n+n)%n],doux=i=>{const a=at(i-1),b=at(i),c=at(i+1),ux=b[0]-a[0],uz=b[1]-a[1],vx=c[0]-b[0],vz=c[1]-b[1],l=hypot(ux,uz)*hypot(vx,vz)||1;return (ux*vx+uz*vz)/l>.62},L=[];for(let i=0;i<n;i++){const b=at(i),c=at(i+1);L.push(b);const p=doux(i),q=doux(i+1);if(!p&&!q)continue;const a=p?at(i-1):[2*b[0]-c[0],2*b[1]-c[1]],d=q?at(i+2):[2*c[0]-b[0],2*c[1]-b[1]];for(const u of [1/3,2/3])L.push([0,1].map(k=>.5*(2*b[k]+(c[k]-a[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(3*b[k]-a[k]-3*c[k]+d[k])*u**3)))}return L}
const fines13=new Map()
function* ciseler13(type,f){const cle=cleArme13(type,f);if(fines13.has(cle))return fines13.get(cle);const M=new Ciseleur13();M.rond=type==='sword';(forges9[f+'-'+type]||forges9[type])(M,hue);yield;yield* M.ombres(forgeWeapon(type,f));yield;const G=M.suitGeometry();fines13.set(cle,G);while(fines13.size>3){const [k,g]=fines13.entries().next().value;fines13.delete(k);g.dispose()}return G}
let halo13=null
const haloMat13=()=>halo13??=new T.ShaderMaterial({transparent:true,depthWrite:false,fog:false,side:T.DoubleSide,uniforms:{uA:{value:0}},vertexShader:'varying vec2 q;void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec2 q;uniform float uA;void main(){float r=length(q);gl_FragColor=vec4(.030,.017,.030,uA*smoothstep(1.,.22,r));}'})
const douce13=x=>{x=clamp(x);return x*x*(3-2*x)}
function decrocher13(q){
 const r=rooms.armes;if(!q||!r||roomNow!==r||sheet||typeof visite==='object'&&visite.active)return false
 if(pastime)return pastime.kind==='arme13'?pastime.changer(q):false
 clearInput();hush();goal=null
 const A=armurerie,S={kind:'arme13',label:'',L:[],vu:0,but:1,film:0,main:9,prise:0,k:1,zf:null,garde:[yaw,pitch,zoom],p0:camera.position.clone(),q0:camera.quaternion.clone()}
 const P=V(),Q1=new T.Quaternion(),Q2=new T.Quaternion(),Q3=new T.Quaternion(),eul=new T.Euler(),v=V(),w=V(),C0=V(),lampe=V(),mat=new T.Matrix4(),cote=()=>S.L.at(-1).q.x<r.x?-1:1
 const cadre=(o)=>{const [z0,z1]=o.b,L=z1-z0,vf=Math.tan((camera.fov||49)*PI/360),as=camera.aspect||1.44,debout=as<1,psi=debout?1.10:o.q.id==='spear'?.10:.20,D=max((L*cos(psi)+.24)/(2*vf*as*.88),(L*sin(psi)+.46)/(2*vf*.62));return {psi,D,vf}}
 const cacher=()=>{const c=A.mat?.userData.cache13;if(c)c.value.set(S.L.at(-1)?.q.n||0,S.L.length>1?S.L.at(-2).q.n:0)}
 const monter=q=>{const f=q.f||'',G=formeArme13(q.id,f,0),t9=q.a?teintes11(robeArme13(q.id,f)):bois11(),o=group(town),e={q,o,b:bouts13(G),u:0,but:1,spin:-.35,tilt:0,p:V(),r:new T.Quaternion(),s:1};let m
  if(layered&&!R.software){const M1=matiereVraie11({palette:t9.pal,motif:{value:t9.motif},trempe:{value:new T.Vector4(q.a?trempes[souche12(purse.worn.lame)]||0:0,0,0,0)}},0,0,0,1.05);if(q.a)graver({cloak:M1},(blasons[book.worn]||blasons.croix).art);if(q.a)m=new T.Mesh(G,M1);else{M1.dispose();m=new Etal11().pose(G,new T.Matrix4(),t9).batir(o);e.neuve=true}e.mat=q.a?M1:null;if(q.a)e.fine=ciseler13(q.id,f)}else{m=new Etal11().pose(G,new T.Matrix4(),t9).batir(o);e.neuve=true}
  if(m.parent!==o)o.add(m);m.castShadow=false;m.frustumCulled=false;e.m=m;q.g.updateMatrix();mat.multiplyMatrices(q.g.matrix,q.W).decompose(e.p,e.r,v);e.s=v.x;o.userData.q='armes';S.L.push(e);cacher();placer(e);foley(2500,1100,.09,.13);tone(1568,2093,.20,'sine',.035);return e}
 const centre=()=>C0.set(r.x+cote()*3.30,1.47,r.z+2.50)
 const placer=e=>{const c=centre(),{psi}=cadre(e),k=douce13((e.u-.16)/.84),l=douce13(e.u/.24),milieu=(e.b[0]+e.b[1])/2
  Q1.setFromEuler(eul.set(e.tilt,0,0));Q2.setFromEuler(eul.set(0,0,-psi));Q1.multiply(Q2);Q2.setFromEuler(eul.set(0,PI/2,0));Q1.multiply(Q2);Q2.setFromEuler(eul.set(0,0,-PI/2+e.spin));Q1.multiply(Q2)
  v.set(0,0,-milieu).applyQuaternion(Q1).add(c);v.y+=gentle?0:.010*sin(t*1.5);w.copy(e.p);w.y+=.055*l;w.z-=.17*l;if(e.vers){w.lerp(e.vers,1-k)}
  e.o.position.lerpVectors(w,v,k);e.o.position.y+=.10*sin(PI*k);e.o.quaternion.slerpQuaternions(e.r,Q1,k);e.o.scale.setScalar(mix(e.vers?.35:e.s,1,k))
  if(e.mat?.userData.spot11){e.o.updateMatrixWorld(true);lampe.set(c.x+.70*cote()*-1,c.y+1.05,c.z-1.15);town.localToWorld(lampe);e.m.worldToLocal(lampe);const p=e.mat.userData.spot11.value;p.set(lampe.x,lampe.y,lampe.z,mix(.5,1.05,k))}}
 let halo=null;if(layered&&!R.software){halo=new T.Mesh(new T.PlaneGeometry(1,1),haloMat13());halo.rotation.y=PI;halo.renderOrder=6;halo.userData.scenery=true;town.add(halo)}
 const oter=e=>{town.remove(e.o);e.mat?.dispose();if(e.neuve)e.m.geometry.dispose();S.L.splice(S.L.indexOf(e),1);cacher()}
 const nettoyer=()=>{for(const e of [...S.L])oter(e);if(halo){town.remove(halo);halo.geometry.dispose();halo=null}const c=A.mat?.userData.cache13;if(c)c.value.set(0,0);[yaw,pitch,zoom]=S.garde;a.root.visible=true;if(a.shadow)a.shadow.visible=true;if(pastime===S)pastime=null;hush();hudKey=''}
 const raccrocher=()=>{if(!S.but)return;S.but=0;for(const e of S.L)e.but=0;hush();foley(900,300,.10,.10)}
 const voisine=()=>{const L=A.choses.filter(k=>k.type==='arme'&&(k.x<r.x)===(cote()<0)),i=L.findIndex(k=>k.n===S.L.at(-1).q.n);return L[(i+1)%L.length]}
 const robe=q=>q.f?faconDe13(purse.worn.armure,q.id)===q.f?null:armureDe13(q.f):faconDe13(purse.worn.armure,q.id)?purse.owned.armure.find(k=>!faconDe13(k,q.id))||null:null
 const dire=()=>{const q=S.L.at(-1).q,[nom,genre,mot]=nomArme13(q),k=robe(q),porte=portee13(q),L=[];let dit=mot
  if(!q.a)dit+=' Celle-ci est un modèle en bois. '+(q.f&&purse.owned.armure.every(o=>souche12(o)!==armureDe13(q.f))?'La vraie vient avec « '+wares.armure.items[armureDe13(q.f)].name+' », '+wares.armure.items[armureDe13(q.f)].price+' pièces.':'La vraie coûte '+wares.arme.items[q.id].price+' pièces.')
  else if(porte)dit+=' C’est elle que tu portes.'
  else{if(k)dit+=' Elle va avec « '+wares.armure.items[k].name+' ».';L.push([k?'Mettre les deux':'La prendre',prendre])}
  L.push(['La suivante',()=>S.changer(voisine())],['Raccrocher',raccrocher]);S.choix=L;speak(nom+', '+genre,dit,L)}
 const prendre=()=>{const e=S.L.at(-1),q=e.q,k=robe(q);if(!q.a)return;let ok=true;if(k)ok=put('armure',cuve12.mien('armure',k))!==false;if(purse.worn.arme!==q.id)ok=put('arme',q.id)!==false&&ok;redress();signal('look',{});if(ok){e.vers=toTown?V(here.x,a.floor+1.0,here.z):null;burst(a,a.h+PI,'block');foley(1800,900,.16,.12);cheer(.4);say(nomArme13(q)[0]+' est à ton côté',2)}raccrocher()}
 Object.assign(S,{
  changer(q){const e=S.L.at(-1);if(!q||e?.q.n===q.n&&e.but){dire();return true}while(S.L.length>1)oter(S.L[0]);e.but=0;monter(q);S.film=0;S.prise=0;dire();return true},
  step(d){
   a.v=0;const c=typeof controls==='function'?controls():{strength:0},dy=angleDiff(yaw,S.garde[0]),dp=pitch-S.garde[1],z=zoom/S.garde[2];[yaw,pitch,zoom]=S.garde;const e=S.L.at(-1);if(typeof pouls9==='object')pouls9.value=t
   if(abs(z-1)>.002){S.prise=clamp((S.prise||S.k)*z,.34,1.25);S.main=0}
   const j=c.strength>.12?c.strength:0,s9=j?angleDiff(c.dir,yaw):0;if(abs(dy)+abs(dp)>1e-4||j)S.main=0;else S.main+=d
   if(e){e.spin+=dy*1.9+(j?sin(s9)*j*2.2*d:0);e.tilt=clamp(e.tilt+dp*1.5-(j?cos(s9)*j*1.1*d:0),-.85,.85);if(S.main>1.4){const k=douce13((S.main-1.4)/1.6);if(!gentle)e.spin+=.52*k*d;e.tilt*=1-min(1,d*1.1*k)}}
   if(S.main>.9&&!S.prise&&e?.u>.98)S.film+=d;const T9=gentle?0:S.film%15.5,[z0,z1]=e?e.b:[-1.4,.3],tete=e?.q.id!=='sword';let k=1,zf=(z0+z1)/2
   if(S.prise){k=S.prise;if(k<.72)zf=tete?z0+.42:-.10}else if(T9>3.4&&T9<8.4){k=tete?.52:.46;zf=tete?z0+.40:-.08}else if(T9>=8.4&&T9<12.6){k=.52;zf=tete?z1-.42:z0+.42}
   const q9=1-Math.exp(-d*1.9);S.k=mix(S.k,k,q9);S.zf=S.zf===null?zf:mix(S.zf,zf,q9)
   for(const e of S.L)if(e.fine&&e.u>.05){const de=performance.now();let r9;do r9=e.fine.next();while(!r9.done&&performance.now()-de<7);if(r9.done){e.fine=null;if(r9.value)e.m.geometry=r9.value}}
   for(const e of [...S.L]){e.u=clamp(e.u+(e.but?d/.95:-d/.72));placer(e);if(!e.but&&e.u<=0){if(!e.vers)foley(1500,700,.07,.10);if(S.L.length>1)oter(e)}}
   S.vu=clamp(S.vu+(S.but?d/.95:-d/.75));const cache=S.vu>.26;a.root.visible=!cache;if(a.shadow)a.shadow.visible=!cache
   if(halo){const c=centre();halo.position.set(c.x,c.y,c.z+.62);halo.scale.set(6.4,4.2,1);haloMat13().uniforms.uA.value=.80*douce13(S.vu)}
   if(!S.but&&S.vu<=0)nettoyer()},
  oeil(){const e=S.L.at(-1);if(!e)return false;const {psi,D,vf}=cadre(e),c=centre(),k=douce13(S.vu),D9=D*S.k,l=-(S.zf-(e.b[0]+e.b[1])/2),x=c.x-l*cos(psi),y=c.y+l*sin(psi)-D9*vf*.25,o=toWorld(x,c.z-D9),b=toWorld(x,c.z)
   camera.position.set(o.x,y,o.z);camera.lookAt(b.x,y,b.z);if(k<1){Q3.copy(camera.quaternion);camera.position.lerpVectors(S.p0,P.copy(camera.position),k);camera.quaternion.slerpQuaternions(S.q0,Q3,k)}return true},
  key(k){if(k==='leave')raccrocher();else if(k==='act'&&S.but&&S.vu>.5)S.choix?.[0][1]()},
  end:nettoyer})
 pastime=S;hudKey='';monter(q);dire();return true}
listeners.push(n=>{if(n==='draw'&&pastime?.kind==='arme13')el('#leavePlay',o=>o.hidden=true)})
if(typeof figurer12==='function')figurer12(()=>new T.Mesh(new T.PlaneGeometry(.01,.01),haloMat13()))
for(const [id,name,x,s] of [['les-epees','Les épées',-3.9,-1],['les-manches','Lances, haches et marteaux',3.9,1]])doors.push({id,name,...inRoom('armes',x,2.98),facing:0,inside:true,open(){const L=armurerie.choses.filter(q=>q.type==='arme'&&(q.x<rooms.armes.x)===(s<0));decrocher13(L.find(q=>q.porte)||L.find(q=>q.a)||L[0])}})
//@@ pecheur.js
'use strict'
const pecheur={ici:[50.9,76],mini:2.15,corde:1.18,lampe:[50.9,78],flot:[58,76.2]}
{
 const P9=pecheur,pont=quayLevel,deg=PI/180,sud=-PI/2
 const glisse=(s,but,w,d)=>{const e=Math.exp(-w*d),x=s.x-but,q=(s.v+w*x)*d;s.v=(s.v-w*q)*e;return s.x=but+(x+q)*e},res=x=>({x,v:0})
 P9.plan=p=>{
  const A=camera.aspect||1.4,s=clamp((A-.5)/.8),K=P9.ici,etat=p.state
  if(etat==='prise'){
   const D=trophy?.userData.D||1,g=sud-16*deg,r=max(3.05+.45*D,1.6/A,.74+1.22*D/A),c=clamp((A-1.75)/.35)*.34*r*A*Math.tan(camera.fov*deg/2);return {g,r,y:1.6,c:[K[0]-.35+c*cos(g),1.27,K[1]-.08-c*sin(g)],w:3.1}}
  const lutte=etat==='lutte',F=lutte?[mix(p.tx,53.6,p.haul),mix(p.tz,76,p.haul)]:etat==='pret'||p.tx===undefined?P9.flot:[p.tx,p.tz],L=F[0]-K[0],vif=etat==='touche'?1:0
  const pres=lutte?1-clamp((L-2.7)/4.2):0,u=mix(.60-.10*pres,.46,s)+.07*vif,g=sud-mix(mix(17,33,pres),mix(54,58,pres),s)*deg-clamp((F[1]-K[1])/max(2,L),-.5,.5)*mix(1,.5,s)
  return {g,r:mix(5.8,5.1*(lutte?mix(.92,1,clamp((L-2.5)/4.5)):1),s)-.45*vif,y:mix(4.0,lutte?2.2:2.45,s)-.12*vif,c:[K[0]+L*u,mix(-.75,-.12,s)+(lutte?mix(.12,.52,s)*pres:0),mix(K[1],F[1],u)],w:vif?4.6:lutte?2.6:2.3}
 }
 const autres=()=>[[...P9.lampe,.55,0],...folk.filter(n=>!n.absent&&hypot(n.x-P9.ici[0],n.z-P9.ici[1])<7&&n.x>-60).map(n=>[n.x,n.z,1.05,1])]
 const evite=(g,r)=>{let R=r,haut=0;for(const [x,z,m,h] of autres()){const X=x-P9.ici[0],Z=z-P9.ici[1],ro=hypot(X,Z),off=abs(angleDiff(atan2(X,Z),g)),w=atan2(m+.35,ro)*1.5;if(off>=w)continue;const b=ease(clamp((1-off/w)*1.8)),but=r<ro&&ro-m>=P9.mini?min(r,ro-m):max(r,ro+m);R=mix(R,but,b);if(but>ro)haut=max(haut,h*b)}return [max(P9.mini,R),haut]}
 P9.ouvre=p=>{
  const K=P9.ici,e=toTown(camera.position.x,camera.position.z),v=camera.getWorldDirection(V()),L=max(3.4,hypot(e.x-K[0],e.z-K[1])),w=toTown(camera.position.x+v.x*L,camera.position.z+v.z*L)
  p.oeil9={g:res(atan2(e.x-K[0],e.z-K[1])),r:res(max(P9.mini,hypot(e.x-K[0],e.z-K[1]))),y:res(camera.position.y-pont),c:[res(w.x),res(camera.position.y+v.y*L-pont),res(w.z)],tour:res(0),haut:res(0),pres:res(1),tourne:0,leve:0,pince:1,yaw,pitch,zoom,repos:9,E:null,C:null,de:{zoom:kept?.zoom??zoom,pitch:kept?.pitch??pitch}};kept=null
 }
 P9.suis=(p,d)=>{
  const o=p.oeil9;if(!o||d<=0)return
  const dy=angleDiff(yaw,o.yaw),dp=pitch-o.pitch;if(abs(dy)+abs(dp)>1e-6){o.tourne+=dy;o.leve=clamp(o.leve+dp,-.6,1.05);o.repos=0}else if(!fingers.size)o.repos+=d
  if(zoom!==o.zoom){o.pince=clamp(o.pince*zoom/o.zoom,.72,1.45);o.repos=0}o.yaw=yaw;o.pitch=pitch=clamp(pitch,.073,1.27);if(o.repos>.2)o.pitch=pitch=mix(pitch,.45,min(1,d*3));zoom=o.zoom=7.06
  if(p.state!==o.quoi){o.quoi=p.state;o.pose=p.state==='prise'}else if(o.repos<=d)o.pose=false
  if(o.repos>1.5||o.pose){const k=min(1,d*(o.pose?3.4:1.1));o.tourne-=angleDiff(o.tourne,0)*k;o.leve-=o.leve*k;o.pince=mix(o.pince,1,k)}
  const q=P9.plan(p),G=o.g;q.g=G.x+angleDiff(q.g,G.x);const w=q.w*clamp(1.35-abs(q.g-G.x)*.28,.55,1)
  if(!fingers.size&&['vol','attente','touche','lutte'].includes(p.state)){
   const f=p.state==='vol'?{x:p.tx,z:p.tz}:bob.position,X=f.x-P9.ici[0],Z=f.z-P9.ici[1],L=max(1.2,hypot(X,Z)),r=o.vrai?.x||q.r,dos=atan2(-X,-Z),W=Math.asin(min(.9,.80*(r+L)/(r*L))),bon=Math.sign(angleDiff(q.g,dos))||-1,u=angleDiff(G.x+o.tourne,dos)*bon
   if(u>-W&&u<W*1.25)o.tourne+=bon*(p.state==='vol'?1:2.3)*d*clamp((W*1.25-u)/(W*.25))
  }
  glisse(G,q.g,w,d);glisse(o.r,q.r,w,d);glisse(o.y,q.y,w,d);q.c.forEach((v,i)=>glisse(o.c[i],v,w*1.12,d));glisse(o.tour,o.tourne,13,d);glisse(o.haut,o.leve,13,d);glisse(o.pres,o.pince,8,d)
  const g=G.x+o.tour.x,[r,h]=evite(g,max(P9.mini,o.r.x*o.pres.x)),R=glisse(o.vrai??=res(r),r,16,d),k=ease((abs(angleDiff(o.tour.x,0))-.3)/1.1)*.85,K=P9.ici
  o.E=[K[0]+sin(g)*R,pont+max(P9.corde,o.y.x+o.haut.x*R*.9+.5*h),K[1]+cos(g)*R];o.C=[mix(o.c[0].x,K[0],k),pont+mix(o.c[1].x,1.0,k),mix(o.c[2].x,K[1],k)]
  o.C[1]=min(o.C[1],o.E[1]-.075*hypot(o.C[0]-o.E[0],o.C[2]-o.E[2]))
 }
 P9.oeil=()=>{const o=pastime?.oeil9;if(!o?.E||sheet)return false;const e=toWorld(o.E[0],o.E[2]),c=toWorld(o.C[0],o.C[2]);camera.position.set(e.x,o.E[1],e.z);camera.lookAt(c.x,o.C[1],c.z);return true}
 P9.ferme=p=>{
  const o=p.oeil9;p.oeil9=null;if(!o?.E||!roam.active)return
  const e=toWorld(o.E[0],o.E[2]),c=toWorld(o.C[0],o.C[2]),dx=c.x-e.x,dy=o.C[1]-o.E[1],dz=c.z-e.z,L=hypot(dx,dy,dz)||1,R=max(3.45,L);yaw=atan2(-dx,-dz);pitch=Math.asin(clamp(-dy/L,-.2,.98));zoom=7.06;zoom=R*7.06/voulu();reach=R;Object.assign(focus,{x:e.x+dx/L*R-a.x,y:o.E[1]+dy/L*R-a.floor-1.217,z:e.z+dz/L*R-a.z});kept={zoom:max(4.5,o.de.zoom),pitch:clamp(o.de.pitch,.1,.5)}
  const X=e.x-a.x,Z=e.z-a.z,az=atan2(X,Z);
  let vers=yaw;{const [x9,z9]=cadre(a.x,a.z),libre=h=>portee(h,.26,4.4,x9,a.floor+1.217,z9,16,.3);let mieux=0;for(let i=0;i<25;i++){const h=yaw+(i%2?1:-1)*Math.ceil(i/2)*PI/12,l=libre(h);if(l>mieux+.3){mieux=l;vers=h}if(l>=4.3)break}}
  retour={t:0,T:clamp(max(abs(angleDiff(az,vers))*hypot(X,Z)/9,abs(angleDiff(vers,yaw))/2.4),.45,1.7),az,L:hypot(X,Z),y:focus.y,de:yaw,vers}
 }
 let retour=null;P9.rentre=()=>!!retour;P9.revient=d=>{const q=retour;if(!q)return;q.t+=d;if(q.t>=q.T||pastime||roomNow||sheet||!roam.active){retour=null;return}
  if(fingers.size)q.vers=null;else if(q.vers!==null)yaw=q.de+angleDiff(q.vers,q.de)*ease(q.t/q.T);const s=1-ease(q.t/q.T),L0=reach*cos(pitch),az=yaw+angleDiff(q.az,yaw)*s,L=mix(L0,q.L,s);focus.x=L*sin(az)-L0*sin(yaw);focus.z=L*cos(az)-L0*cos(yaw);focus.y=q.y*s}
 const base=[0,.003,.005],axe=[0,.523,-.852],LONG=2.36,sur=(s,x=0,y=0)=>[base[0]+x,base[1]+axe[1]*LONG*s+y*.852,base[2]+axe[2]*LONG*s+y*.523];let brin=null,P0=null,S0=null,manivelle=null
 P9.bout=V(...sur(1))
 P9.prise={axe,droite:[0,.066,-.070],gauche:[0,-.030,.086],bouton:v=>{const w=manivelle?.rotation.x||0;return v.set(-.012-.052,.088+.055*cos(w),-.148+.055*sin(w))}}
 P9.canne=g=>{
  const M=new Mason(),sec={material:archerie12.matiere()};
  M.strand(Array.from({length:15},(_,i)=>sur(i/14)),u=>mix(.027,.0075,u**.75),0x9a6a3c,3,7);for(const s of [.30,.52,.71,.87,.985]){const r=mix(.030,.013,s**.75);M.strand([sur(s-.006),sur(s+.006)],()=>r,brass,0,7);M.strand(Array.from({length:7},(_,i)=>sur(s,.018*sin(i*tau/6),r+.016+.018*cos(i*tau/6))),()=>.0042,brass,0,4)}
  manivelle=group(g,-.012,.088,-.148);{const N=new Mason();N.cyl(-.012,.026,0,.0085,.0085,.070,brass,0,8);N.cyl(-.040,.055,0,.0125,.0125,.050,0x5a2f2a,0,10,{rz:PI/2});N.build(manivelle,sec)}
  brin=M.build(g,sec);brin.frustumCulled=false;P0=brin.geometry.attributes.position.array.slice();S0=new Float32Array(P0.length/3);for(let i=0;i<S0.length;i++)S0[i]=clamp(((P0[i*3+1]-base[1])*axe[1]+(P0[i*3+2]-base[2])*axe[2])/LONG);brin.geometry.attributes.position.setUsage?.(T.DynamicDrawUsage)
 }
 P9.plie=(x,y,z)=>{
  if(!brin)return;const P=brin.geometry.attributes.position.array;for(let i=0;i<S0.length;i++){const s=S0[i],b=s*s*(1.35-.35*s);P[i*3]=P0[i*3]+x*b;P[i*3+1]=P0[i*3+1]+y*b;P[i*3+2]=P0[i*3+2]+z*b}
  P9.bout.set(...sur(1));P9.bout.x+=x;P9.bout.y+=y;P9.bout.z+=z;brin.geometry.attributes.position.needsUpdate=true
 }
 const ressort=[res(0),res(0),res(0)],vb=V(),vq=new T.Quaternion()
 P9.tends=(p,d,cible)=>{
  if(manivelle)manivelle.rotation.x=p.tour9||0
  const etat=p.state,k=etat==='lutte'?.20+.42*p.tension:etat==='touche'?.20+.10*sin(t*24):etat==='vol'?.34*sin(PI*clamp(p.time/.34)):etat==='attente'?.035:.02;let x=0,y=-.02,z=0
  if(cible&&etat!=='vol'){vb.copy(cible);a.hands[1].hand.worldToLocal(vb).sub(P9.bout);const L=vb.length()||1;x=vb.x/L*k;y=vb.y/L*k;z=vb.z/L*k*.6}else if(etat==='vol'){const f=p.time<.2?1:-1;y=k*f*.7;z=k*f*.8}
  [x,y,z].forEach((v,i)=>glisse(ressort[i],v,etat==='vol'?30:17,d));P9.plie(...ressort.map(r=>r.x))
 }
 const C9={rx:res(0),ry:res(0),rz:res(0),py:res(0),pz:res(0),tx:res(0),ty:res(0),tz:res(0)},M9={A:[res(-.02),res(.2),res(-.52)],B:[res(.11),res(.34),res(-.56)]},but={},zero=()=>{for(const k in C9)but[k]=0}
 P9.corps=(p,d)=>{
  zero();const T9=p.time,etat=p.state,souffle=sin(t*1.7),K=P9.ici;let A=[-.02,.24,-.44],B=[.11,.34,-.56],w=9
  const vers=q=>angleDiff(atan2(K[0]-q[0],K[1]-q[1]),a.h-gateAngle),F=p.x?[p.x,p.z]:P9.flot
  if(etat==='pret'){but.ry=.10;but.tx=-.05+.02*souffle;but.ty=.16*sin(t*.5);B[1]+=.012*souffle;A[1]+=.012*souffle}
  else if(etat==='vol'){
   const arme=ease(T9/.17)*(1-ease((T9-.17)/.12)),jette=ease((T9-.17)/.12)*(1-ease((T9-.45)/.4));w=26;but.rx=.20*arme-.22*jette;but.ry=-.30*arme+.16*jette;but.pz=.05*arme-.07*jette;but.tx=.18*arme+.10*ease((T9-.3)/.2)*(1-ease((T9-.6)/.35))
   A=[mix(mix(.02,.18,arme),.02,jette),mix(mix(.19,.62,arme),.42,jette),mix(mix(-.52,-.20,arme),-.70,jette)];B=[mix(mix(.11,.44,arme),.16,jette),mix(mix(.34,.86,arme),.50,jette),mix(mix(-.56,-.06,arme),-.80,jette)]}
  else if(etat==='attente'){const g=sin(t*.37);but.ry=.12+.03*g;but.rz=.03*g;but.tx=-.10+.02*souffle;but.ty=vers(F)*.8;but.tz=.06*sin(t*.61);B[1]+=.014*souffle;A[1]+=.012*souffle;w=5}
  else if(etat==='touche'){w=20;but.rx=-.13;but.pz=-.05;but.tx=-.16;but.ty=vers(F);but.py=-.03;B[2]-=.06;B[1]-=.05+.02*sin(t*24);A[2]-=.05}
  else if(etat==='lutte'){
   const f=p.tension,u=held?1:0,s=sin(t*(5+5*p.force));p.tour9=(p.tour9||0)+d*(held?15:0);but.rx=.10+.24*f+.02*s;but.py=-.05-.05*f;but.pz=.05+.05*f;but.ry=.14+vers(F)*.35;but.rz=.05*s*f-.03;but.tx=-.16-.10*f;but.ty=vers(F)*.75;but.tz=.05*s
   B=[.10+.01*s,.36+.20*f+.02*s,-.40+.04*f];const m=P9.prise.bouton(vb);A=u?[B[0]+m.x,B[1]+m.y,B[2]+m.z]:[B[0]-.02,B[1]-.05,B[2]+.05];w=16}
  else if(etat==='retour'){const n=sin(PI*clamp(T9/.7));but.rx=-.10*n;but.tx=-.20*n;but.tz=.16*sin(T9*13)*n;but.py=-.04*n;B[1]-=.10*n;A[1]-=.10*n}
  else if(etat==='prise'){const s=trophy?.userData.D>1.3?1:.45,q=sin(t*2.1);but.rx=.07+.05*s;but.py=-.02*s+.008*q;but.rz=.02*q*s;but.tx=.02+.03*q;but.ty=.10*sin(t*.8);but.tz=.05*q;A=null}
  for(const k in C9)glisse(C9[k],but[k],w*.7,d);if(A)for(let i=0;i<3;i++){glisse(M9.A[i],A[i],w,d);glisse(M9.B[i],B[i],w,d)}
 }
 P9.pose=(A,B)=>{const p=pastime;if(p?.kind!=='peche')return;const u=p.lift||0,k=p.arrive||0,q=(m,x,y,z)=>V(mix(M9[m][0].x,x,u),mix(M9[m][1].x,y,u),mix(M9[m][2].x,z,u));A.lerp(q('A',-.34,.36,-.66),.97*k);B.lerp(q('B',.34,.36,-.66),.97*k)}
 {const avant=fight.corps;fight.corps=(p,d)=>{const o=avant?.(p,d);if(p!==a||pastime?.kind!=='peche'||p.light)return o;const r=o||pose9;if(!o)for(const k in r)r[k]=0;for(const k in C9)r[k]+=C9[k].x*(pastime.arrive||0);return r}}
 {const avant=menerIci;menerIci=(q,d)=>{
  if(pastime?.kind!=='peche'||!q.bete){if(q.peche9){q.peche9=0;if(q.bete)q.bete.socle=false}return avant(q,d)}
  const B=q.bete,W=B.veut,vole=B.vole,[X,Z,H]=vole?[51.05,78.34,.80]:[49.95,77.0,0],w=toWorld(X,Z),dx=w.x-q.x,dz=w.z-q.z,L=hypot(dx,dz),f=pastime.bete||trophy||(['attente','touche','vol'].includes(pastime.state)?bob:null)
  q.peche9=1;q.joy=max(0,q.joy-d);if(pastime.state==='prise'&&pastime.time<.1)q.joy=1.6;const v=min(vole?3.4:3,L*2.8+.2);if(L>.03){q.x+=dx/L*min(L,v*d);q.z+=dz/L*min(L,v*d);if(L>.14)q.h+=angleDiff(atan2(-dx,-dz),q.h)*min(1,d*8);q.still=0}else{q.still+=d;const c=f?f.getWorldPosition(vb):null,h=pastime.state==='prise'?angle(q,a):c?atan2(q.x-c.x,q.z-c.z):gateAngle-PI/2;q.h+=angleDiff(h,q.h)*min(1,d*3)}
  const sol=level(q.x,q.z),dans=clamp((.5-L)/.4),y=sol+H*(vole?1:dans)+(vole&&L>.3?.35*min(1,L):0);q.y=mix(q.y,y,min(1,d*(vole?4:12)));B.socle=vole&&L<.12;q.pace=L>.05?v:0;q.step+=q.pace*d*5.2;q.tour9=0;W.vol=vole&&(L>.08||abs(q.y-y)>.08)?1:0;W.assis=!W.vol&&q.still>.5?1:0;W.couche=W.dodo=0;W.joie=q.joy>.2?1:0
  if(f){f.getWorldPosition(vb);B.vise=oeillade9(B,vb.x,vb.y,vb.z)}else B.vise=oeillade9(B,a.x,a.floor+1.5,a.z)
  q.g.position.set(q.x,q.y+(q.joy>0&&!vole?.10*abs(sin(q.joy*7)):0),q.z);q.g.rotation.set(0,q.h,0);return true}}
}
//@@ repas.js
'use strict'
const meal={k:null,time:0,bites:0,turn:0,oeil:1,prop:null}
const repas9=(()=>{
 const {exp,sign}=Math,R9={k:null,manque:0},glisse=(s,but,w,d)=>{const e=exp(-w*d),x=s.x-but,q=(s.v+w*x)*d;s.v=(s.v-w*q)*e;return s.x=but+(x+q)*e},lin=h=>{const c=new T.Color(h);return [c.r,c.g,c.b]}
 const v1=V(),v2=V(),v3=V(),v4=V(),q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler(),m1=new T.Matrix4(),pic=(u,a,b,c,d)=>ease((u-a)/(b-a))*(1-ease((u-c)/(d-c)))
 const poireau=(x,y,z)=>mets.bruit(Math.round(x*70),Math.round(y*70),Math.round(z*70))>.55?0x86b45c:0xf6ecc0
 const plats={
  miche:{f:'deux',fin:'delice',mie:0xfaecc8,miettes:[0xc98640,0xf4dcae,0xe8c080],bouts:[[-.050,.106,-.006],[.056,.104,-.006],[0,.02,.05]],r:[.106,.112],e:1.16,vers:[.62,0,0],tour:[-.50,0,0],coeur:true,prises:[{p:[-.236,-.012,0],axe:[1,0,0]},{p:[.236,-.012,0],axe:[-1,0,0]}]},
  bretzel:{f:'deux',e:1.2,fin:'sel',mie:0xf8e6bc,miettes:[0x8a4a1c,0xfffdf4,0xc98640],bouts:[[.055,.092,.015],[-.065,.092,.015],[0,-.05,.02]],r:[.088,.094],vers:[[.55,0,0],[.55,0,0],[-.62,0,0]],prises:[{p:[-.154,.005,0],axe:[0,1,0]},{p:[.154,.005,0],axe:[0,1,0]}]},
  brioche:{f:'deux',e:1.14,fin:'delice',mie:0xfdeab0,miettes:[0xe0a040,0xfdeab0,0xfffaf0],bouts:[[0,.150,.0],[-.050,.080,-.005],[.02,.03,.03]],r:[.098,.128],vers:[.42,0,0],tour:[-.34,0,0],sens:[[0,-1,0],[.45,-.85,.1]],vapeur:.5,prises:[{p:[-.118,-.03,0],paume:[1,.1,0]},{p:[.118,-.03,0],paume:[-1,.1,0]}]},
  tourte:{f:'deux',e:1.18,fin:'chaud',mie:poireau,miettes:[0xc98640,0x86b45c,0xe8c080],bouts:[[-.058,.030,.128],[.066,.030,.120],[0,.02,.03]],r:[.112,.122],vers:[.12,0,0],tour:[-.55,0,0],vapeur:1,prises:[{p:[-.150,.0,-.02],paume:[1,.1,0]},{p:[.150,.0,-.02],paume:[-1,.1,0]}]},
  nougat:{f:'deux',fin:'colle',mie:0xfffaec,miettes:[0xfff6e2,0xb0702e,0x8fb04e],bouts:[[-.036,.034,-.004],[.038,.034,-.004],[0,.0,.03]],r:[.056,.060],e:1.25,vers:[.50,0,0],tour:[-.62,0,0],coeur:true,fils:true,prises:[{p:[-.152,0,0],axe:[1,0,0]},{p:[.152,0,0],axe:[-1,0,0]}]},
  pomme:{f:'main',e:1.08,fin:'malin',mie:0xfff6da,miettes:[0xfff6da,0xd42a26],bouts:[[0,.01,.108],[.096,.01,-.055],[-.096,.01,-.055]],r:[.088,.092],vers:[.12,0,0],roule:[0,-2.1,2.1-tau],prises:[null,{p:[0,-.084,0],paume:[-.28,1,.12],fixe:true}],prep:'lustre',reste:'trognon',eau:true},
  epices:{f:'main',e:1.16,fin:'pique',mie:0xc07a40,miettes:[0x9a5426,0xc07a40,0xfff8ea],bouts:[[0,.170,0],[-.045,.085,0],[0,.005,0]],r:.086,vers:[[.30,PI,0],[.30,PI,0],[-.40,PI,0]],sens:[[0,-1,0],[.35,-1,0]],tour:[-.05,PI,0],plein:(x,y,z)=>[[0,.128,.069,.064],[0,.015,.066,.082],[.088,.045,.056,.034],[-.088,.045,.056,.034],[.044,-.085,.036,.075],[-.044,-.085,.036,.075]].some(q=>((x-q[0])/q[2])**2+((y-q[1])/q[3])**2<1.04),prises:[null,{p:[0,-.105,0],axe:[0,1,0]}],prep:'regarde',cri:true},
  tomme:{f:'main',e:1.36,lisse:true,plein:(x,y,z)=>abs(y)<.0535&&abs(atan2(x,.115-z))<.405&&hypot(x,.115-z)<.232,fin:'fort',mie:0xfdec9c,miettes:[0xfbe490,0xf0c860],bouts:[[0,.0,.106],[0,.0,.040],[0,0,-.03]],r:[.108,.124],vers:[-.05,-.50,0],tour:[-.35,.5,0],prises:[null,{p:[0,-.045,-.05],paume:[0,1,0]}],prep:'flaire'},
  tarte:{f:'part',e:1.5,lisse:true,fin:'delice',mie:0xffe48c,miettes:[0xc98640,0xf2c65a,0xe8c080],bouts:[[0,.012,.126],[0,.012,.048],[0,.02,-.04]],r:[.120,.138],vers:[-.45,-1.02,0],tour:[-.80,-1.30,0],sens:[[0,0,-1],[0,0,-1]],plein:(x,y)=>y<.021,prises:[null,{p:[0,.016,-.122],axe:[1,0,0]}]},
  sardine:{f:'file',e:1.62,fin:'arete',miettes:[0x9aa8b0,0xe6ecee,0xd9a25a],prises:[{p:[-.174,0,0],axe:[1,0,0]},{p:[.168,0,0],axe:[-1,0,0]}]},
  dragees:{f:'vol',fin:'dents',miettes:[0xf6d0dc,0xf8f4ea,0xc4dcee],tons:[0xf6b8ce,0xfffaf0,0xa8cce8],e:1.15,dur:true},
  datte:{f:'vol',fin:'noyau',miettes:[0x7a3a1a],e:1.1},
  coing:{f:'vol',fin:'delice',miettes:[0xf08a28,0xffe0b0],e:.86},
  reglisse:{f:'bout',fin:'songe',e:1.2,mie:0xc89a5a,miettes:[0x3a2018,0xc89a5a],bouts:[[-.156,.002,0],[-.088,.003,0],[-.020,0,0]],r:[.092,.086],prises:[null,{p:[.12,0,0],axe:[-1,0,0]}]},
  tisane:{f:'tasse',fin:'dodo',liquide:[.083,.046,0xd9b84a],vapeur:1,prises:[{p:[-.088,.0,-.01],paume:[1,0,0]},{p:[.088,.0,-.01],paume:[-1,0,0]}]},
  sureau:{f:'fiole',fin:'frisson',prises:[null,{p:[0,-.032,0],axe:[0,1,0]}]},
  jus:{f:'chope',fin:'hoquet',nom:'Un jus de pomme',word:'Il pétille jusque dans les genoux.',liquide:[.073,.066,0xd9a03a],mousse:true,prises:[null,{p:[.140,0,0],axe:[0,1,0]}]},
  soupe:{f:'bol',fin:'chaud',nom:'La soupe du jour',word:'Elle tient la cuillère debout.',liquide:[.124,.044,0xd8742a],vapeur:1,prises:[{p:[-.02,-.066,-.01],paume:[.15,1,0]},null]},
  brochette:{f:'broche',fin:'fier',nom:'La brochette d’Ondine',word:'En garde, le dernier morceau !',miettes:[0x5a2a16,0xd8262a,0xfbf2dc],prises:[null,{p:[.245,0,0],axe:[-1,0,0]}]}}
 Object.assign(plats,{
  bonhomme12:{...plats.epices,fin:'delice',mie:0xcf9a5c,miettes:[0xa9652f,0xcf9a5c,0xfff8ea,0xc8262c]},
  coeur12:{f:'main',e:1.22,fin:'songe',mie:0xd9a564,miettes:[0xb56f30,0xd9a564,0xc4322e,0xfff8ea],bouts:[[-.052,.084,0],[.054,.084,0],[0,-.004,0]],r:[.086,.090],vers:[[.30,PI,0],[.30,PI,0],[-.34,PI,0]],sens:[[.25,-1,0],[-.25,-1,0]],tour:[-.05,PI,0],plein:(x,y)=>hypot(abs(x)-.055,y-.031)<.065||y<.034&&abs(x)<.120*(y+.129)/.162,prises:[null,{p:[0,-.098,0],axe:[0,1,0]}],prep:'regarde'},
  orge12:{f:'bout',fin:'colle',e:1.2,dur:true,mie:0xffdcd4,miettes:[0xd42f35,0xfff8f0],bouts:[[-.156,.002,0],[-.088,.001,0],[-.020,0,0]],r:[.092,.086],prises:[null,{p:[.090,0,0],axe:[-1,0,0]}]},
  marrons12:{f:'vol',fin:'chaud',e:1.2,vapeur:.6,miettes:[0x6a341c,0xf6dfa4,0x3c190c],cornet:'cornet12'},
  chaud12:{...plats.tisane,forme:'tasse12',teinte:0x9a4a34,fin:'pique',liquide:[.083,.046,0x7a1f2c],garni:'canelle12',moustache:[0x8a2432,.8]},
  lait12:{...plats.tisane,forme:'tasse12',teinte:0x6d7f8a,fin:'sel',liquide:[.083,.046,0xf6ecd8],moustache:[0xfffaf0,1.15]}})
 const carte=k=>foods[k]||(plats[k]?.nom&&{name:plats[k].nom,word:plats[k].word,pep:1.08,last:45,drink:k==='jus'?1:0,sur:true})
 const traitsVifs=['m','lh','lb','la','co','bi','av','lg','jo','sh','sf','sa','pg','pd','pb'],neuve=()=>typeof figure==='object'&&figure.vivre&&a.fig?.masque
 const facePeau=(x,y,l)=>{const m=neuve()&&a.fig.masque;if(m){const p=m.exact(x,y,l);return p}const q=oeuf9(0,hautTete,0,.268,.282,.262)(x,hautTete+y),L=hypot(q[3],q[4],q[5]);return [q[0]+q[3]/L*l,q[1]-hautTete+q[4]/L*l,q[2]+q[5]/L*l,q[3]/L,q[4]/L,q[5]/L]}
 const bouche=(sortie=0,bas=0)=>{const m=neuve()&&a.fig.masque,y=(m?m.my:-.14)-bas,z=facePeau(0,m?m.my:-.14,0)[2];return v4.set(0,.1+tailleTete*y,tailleTete*z-sortie).applyEuler(a.face.rotation).add(a.face.position)}
 const masque=(()=>{
  let m=null,L=[],vu='';const my=-.14,f=s=>sqrt(max(0,1-s*s))
  const courbe=(e,s)=>e.co*.021*(s*s-.3)+e.bi*.0105*s,large=e=>.056*(1+.42*e.la)*(1-.38*clamp(e.av)),haut=e=>e.lh+.12*e.m,bas=e=>e.lb+e.m
  const tour=(e,h,k,ep)=>{const s=sin(h),c=cos(h),W=large(e)+ep*.9;return [W*s*k,my+courbe(e,s*min(1,k))+((c>0?haut(e):bas(e))+ep)*c*k]}
  const nappes=v=>{const brun=v.coupe==='nu'?mixColor(v.peau,0,.55):mixColor(v.cheveux,0,.28),clair=mixColor(brun,0xffffff,.10),N=[]
   for(const c of [1,-1])N.push([9,2,(e,i,j)=>{const u=i/9,y=.108*(1-u)*(1-u)+.232*u*(1-u)+.1*u*u+.019*e.sh+e.sa*(c>0?.015:-.006)-.022*e.sf*pow9(1-u,1.4)+.006*e.sf*u,l=(j-1)*.0155*(.72+.28*sin(PI*u));return [c*mix(.046,.148,u),y+l,j===1?.0175:.010]},(i,j)=>j===1?clair:brun,c])
   N.push([24,2,(e,i,j)=>{const ep=.0078+.0035*min(1,(haut(e)+bas(e))/.03);return [...tour(e,i*tau/24,1,[ep,ep*.45,-.002][j]),[.0035,.0088,.0066][j]]},(i,j)=>[0x9a4038,0x8a3a34,0x4a1a1c][j],-1])
   N.push([24,2,(e,i,j)=>[...tour(e,i*tau/24,[1,.6,0][j],-.0015),.0070],(i,j)=>[0x4a141a,0x35100f,0x240a0c][j],-1])
   N.push([12,3,(e,i,j)=>{const B=bas(e),k=[1,.75,.4,0][j],on=clamp((B-.010)/.02)+clamp(e.lg*3),h=i*tau/12,s=min(1,on);return [large(e)*.62*k*s*sin(h)+e.bi*.012*e.lg,my-B*.60-.022*e.lg+(B*.40+.020*e.lg)*k*s*cos(h),on>.02?.0085+.012*clamp(e.lg)*(1-k*.6):.004]},(i,j)=>[0xb8404c,0xd9606a,0xe47a80,0xd9606a][j],-1])
   N.push([10,1,(e,i,j)=>{const x=(i/10*2-1)*.74,H=haut(e),O=H+bas(e),y=my+courbe(e,x)+H*f(x)+.001;return [large(e)*x,j?y:y-min(.0165,O*.42)*f(x*.9),O>.012?.0100:.002]},()=>0xfff8ea,1]);return N}
  const pow9=Math.pow
  const batir=p=>{const M=new Mason(true);L=[];for(const [nu,nv,fn,ton,s] of nappes(p.traits)){const o=M.n;for(let j=0;j<=nv;j++)for(let i=0;i<=nu;i++){M.color(ton(i,j));M.vert(0,0,0,0,0,-1,0,0,0)}for(let j=0;j<nv;j++)for(let i=0;i<nu;i++){const A=o+j*(nu+1)+i,B=A+1,C=A+nu+1,D=C+1;s>0?M.idx.push(A,C,B,B,C,D):M.idx.push(A,B,C,B,D,C)}L.push([nu,nv,fn,o])}
   const g=M.geometry();g.attributes.position.setUsage?.(T.DynamicDrawUsage);if(m){m.geometry.dispose();m.geometry=g;m.material=p.tete.material}else{m=new T.Mesh(g,p.tete.material);m.frustumCulled=false;m.userData.bare=true;p.face.add(m)}}
  return {montrer(p,e){const cle=p.traitsVus;if(!m||vu!==cle){vu=cle;batir(p)}m.visible=true;if(p.bouche)p.bouche.visible=false
    const P=m.geometry.attributes.position.array,N=m.geometry.attributes.normal.array;for(const [nu,nv,fn,o] of L)for(let j=0,k=o*3;j<=nv;j++)for(let i=0;i<=nu;i++,k+=3){const [x,y,l]=fn(e,i,j),q=facePeau(x,y,l);P[k]=q[0]*tailleTete;P[k+1]=(q[1]+hautTete)*tailleTete+poseTete;P[k+2]=q[2]*tailleTete;N[k]=q[3];N[k+1]=q[4];N[k+2]=q[5]}
    m.geometry.attributes.position.needsUpdate=m.geometry.attributes.normal.needsUpdate=true},
   cacher(p){if(m)m.visible=false;if(p.bouche)p.bouche.visible=true}}
 })()
 const iris=(()=>{let g=null,L=[],P0=null;return (p,x,y)=>{
  const G=p.tete?.geometry,J=G?.attributes.joint;if(!J||!p.traits)return;const A=G.attributes.position
  if(G!==g){g=G;L=[];const K=G.attributes.color,tons=[p.traits.yeux,0x17121a,0xffffff].map(lin);P0=A.array.slice();for(let i=0;i<J.count;i++)if(J.getW(i)===6&&tons.some(c=>abs(K.getX(i)-c[0])+abs(K.getY(i)-c[1])+abs(K.getZ(i)-c[2])<.0012))L.push(i)}
  for(const i of L){A.array[i*3]=P0[i*3]+x*.030;A.array[i*3+1]=P0[i*3+1]+y*.030}if(L.length)A.needsUpdate=true}})()
 const gonfle=(()=>{let g=null,P0,N0,L=[],bas=0,haut=0,vu=[0,0];const R=.114,H=.072
  const rend=()=>{if(!g)return;const A=g.attributes;A.position.array.set(P0);A.normal.array.set(N0);A.position.needsUpdate=A.normal.needsUpdate=true;g=null;vu=[0,0]}
  const prend=G=>{rend();g=G;P0=G.attributes.position.array.slice();N0=G.attributes.normal.array.slice();bas=1e9;haut=0;L=[-1,1].map(f=>{const c=facePeau(f*.176,-.112,0),I=[];for(let i=0;i<P0.length/3;i++){const x=P0[i*3]-c[0],y0=P0[i*3+1]-c[1],y=y0*(y0>0?1.5:1.1),z=P0[i*3+2]-c[2],q=(x*x+y*y+z*z)/(R*R);if(q<1&&N0[i*3]*c[3]+N0[i*3+1]*c[4]+N0[i*3+2]*c[5]>.1){I.push([i,sqrt(q),x,y,z]);bas=min(bas,i);haut=max(haut,i)}}return {c,I}})}
  return (p,a9,b9)=>{const G=p.fig?.peau?.geometry;if(!G||a9<.02&&b9<.02){rend();return}if(G!==g)prend(G);if(abs(a9-vu[0])+abs(b9-vu[1])<.004)return;vu=[a9,b9];const A=g.attributes,P=A.position.array,N=A.normal.array
   L.forEach(({c,I},s)=>{const h=H*(s?b9:a9);for(const [i,q,x,y,z] of I){const u=1-q*q*q,w=h*Math.pow(u,1.6),k=4.8*h*q*Math.pow(u,.6)/(R*R),j=i*3;P[j]=P0[j]+c[3]*w;P[j+1]=P0[j+1]+c[4]*w;P[j+2]=P0[j+2]+c[5]*w;const X=N0[j]+k*x,Y=N0[j+1]+k*y,Z=N0[j+2]+k*z,l=hypot(X,Y,Z)||1;N[j]=X/l;N[j+1]=Y/l;N[j+2]=Z/l}})
   for(const n of ['position','normal']){A[n].addUpdateRange?.(bas*3,(haut-bas+1)*3);A[n].needsUpdate=true}}})()
 const joues=(()=>{let L=null,cle='';return (p,g,d)=>{
  if(neuve()){gonfle(p,g,d);return}
  const k=p.traitsVus+p.traits?.peau;if(!L||cle!==k){cle=k;L?.forEach(m=>{m.removeFromParent();m.geometry.dispose()});L=[-1,1].map(f=>{const M=new Mason(true),s=mixColor(p.traits.peau,0xffffff,.03);M.ball(0,0,0,.088,.080,.080,s,0,22);const G=M.geometry(),q=G.attributes.position.count,K=G.attributes.color,N=G.attributes.normal,A=lin(s),B9=lin(blush(p.traits.peau));for(let i=0;i<q;i++){const k=.85*ease((N.getX(i)*f*.45+N.getY(i)*.12-N.getZ(i)*.88-.52)/.40);K.setXYZ(i,...A.map((x,c)=>mix(x,B9[c],k)))}const m=new T.Mesh(G,p.tete.material);m.frustumCulled=false;m.userData.bare=true;p.face.add(m);return m})}
  L.forEach((m,i)=>{const f=i?1:-1,v=i?d:g;m.visible=v>.05;if(!m.visible)return;const q=facePeau(f*.150,-.086,-.072+.046*v),s=tailleTete*(.80+.28*v);m.position.set(q[0]*tailleTete,.1+q[1]*tailleTete,q[2]*tailleTete);m.scale.set(s,s*.94,s)})}})()
 const troupe=(n,geo,mat)=>{let m=null;const L=Array.from({length:n},()=>({vie:0}));let i=0;return {L,nait(o){Object.assign(L[i=(i+1)%n],{age:0,vx:0,vy:0,vz:0,rx:Math.random()*6,ry:Math.random()*6,tourne:0,g:0,sol:-99,croit:0,...o});if(!m){m=new T.InstancedMesh(geo(),mat(),n);m.frustumCulled=false;m.instanceMatrix.setUsage(T.DynamicDrawUsage);for(let k=0;k<n;k++)m.setColorAt(k,new T.Color(1,1,1));world.add(m)}const c=new T.Color(L[i].ton??0xffffff);m.setColorAt(i,c);m.instanceColor.needsUpdate=true},
   vit(d){if(!m)return 0;let n9=0;L.forEach((o,k)=>{if(o.vie>0){o.vie-=d;o.age+=d;o.vy-=o.g*d;o.x+=o.vx*d;o.y+=o.vy*d;o.z+=o.vz*d;if(o.y<o.sol){o.y=o.sol;o.vx=o.vz=0;o.vy=o.vy<-1?-o.vy*.28:0;o.tourne*=.4}o.rx+=o.tourne*d;o.ry+=o.tourne*.7*d;n9++}const s=o.vie>0?o.t*(o.croit?(.35+o.croit*min(1,o.age*1.6))*clamp(o.vie*2.2):clamp(o.vie*5)):0;m1.makeRotationFromEuler(e1.set(o.rx||0,o.ry||0,0));m1.scale(v1.set(s*(o.plat||1),s,s));m1.setPosition(o.x||0,o.y||0,o.z||0);m.setMatrixAt(k,m1)});m.instanceMatrix.needsUpdate=true;m.visible=n9>0;return n9},vide(){for(const o of L)o.vie=0;if(m)m.visible=false}}}
 const miettes=troupe(54,()=>new T.BoxGeometry(1,.8,.9),()=>new T.MeshLambertMaterial({color:0xffffff})),volutes=troupe(26,()=>new T.SphereGeometry(1,12,9),()=>{const m=new T.MeshBasicMaterial({color:0xfff6ea,transparent:true,opacity:.50,depthWrite:false})
  m.onBeforeCompile=q=>{q.vertexShader=q.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vN27,vP27;').replace('#include <project_vertex>','#include <project_vertex>\nvP27=-mvPosition.xyz;vN27=mat3(modelViewMatrix)*mat3(instanceMatrix)*normal;');q.fragmentShader=q.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vN27,vP27;').replace('#include <color_fragment>','#include <color_fragment>\nfloat f27=max(0.,dot(normalize(vN27),normalize(vP27)));diffuseColor.a*=f27*f27*(1.6-.6*f27);')};m.customProgramCacheKey=()=>'bouffee27';return m})
 const monde=(v,x,y,z)=>a.body.localToWorld(v.set(x,y,z)),alea=(p,q)=>p+(q-p)*Math.random(),sous=()=>a.floor+.012
 const semer=(P,n,tons,{v=.7,t:t9=.021,vers=null,vie=1.5}={})=>{if(R.software)return;for(let i=0;i<n;i++){const h=alea(0,tau);miettes.nait({x:P.x+alea(-.03,.03),y:P.y+alea(-.02,.02),z:P.z+alea(-.03,.03),vx:sin(h)*alea(.1,v)+(vers?vers.x:0),vy:alea(.1,1.1)*v+(vers?vers.y:0),vz:cos(h)*alea(.1,v)+(vers?vers.z:0),g:7.5,sol:sous(),t:t9*alea(.55,1.25),plat:alea(.7,1.5),tourne:alea(-14,14),vie:alea(.75,1)*vie,ton:tons[i%tons.length]})}}
 const souffler=(x,y,z,n=1,{vx=0,vy=.35,vz=0,t:t9=.030,vie=.8}={})=>{if(R.software)return;for(let i=0;i<n;i++){const P=monde(v2,x+alea(-.03,.03),y,z+alea(-.03,.03)),Q=v3.set(vx,vy,vz).applyQuaternion(a.root.quaternion);volutes.nait({x:P.x,y:P.y,z:P.z,vx:Q.x+alea(-.05,.05),vy:Q.y*alea(.8,1.2),vz:Q.z+alea(-.05,.05),t:t9*alea(.7,1.2),croit:1.1,vie:vie*alea(.75,1.1)})}}
 const heaume={g:null,u:0,bas:-.45,large:.58,sol:V(),cap:0,cote:-1}
 const oterHeaume=()=>{
  const g=new T.Group(),boite=new T.Box3();a.head.updateWorldMatrix(true,true);const inv=a.head.matrixWorld.clone().invert();a.head.traverse(o=>{if(!o.isMesh||o===a.eyes)return;for(let q=o;q&&q!==a.head;q=q.parent)if(!q.visible)return;const m=new T.Mesh(o.geometry,o.material);m1.multiplyMatrices(inv,o.matrixWorld).decompose(m.position,m.quaternion,m.scale);m.castShadow=!R.software;m.userData.bare=true;g.add(m)})
  const h=a.worn?.heaume?.m?.geometry;if(h){h.boundingBox||h.computeBoundingBox();heaume.bas=max(-.85,h.boundingBox.min.y);heaume.large=clamp(max(-h.boundingBox.min.x,h.boundingBox.max.x),.5,.95)}g.userData.repas=true;world.add(g);heaume.g=g;heaume.u=0
  const e9=max(1,(.55+heaume.large)/1.12),m9=heaume.large-.14
  const cap=meal.turn,s=sin(cap),c=cos(cap),libre=(x,z)=>{const X=a.x+x*c+z*s,Z=a.z-x*s+z*c,p=toTown(X,Z),r=roomNow;if(abs(level(X,Z)-a.floor)>.12||!zones.some(q=>inside(q,p.x,p.z,-.25)))return null;if(r&&(p.x<r.x0+m9+.06||p.x>r.x1-m9-.06||p.z<r.z0+m9+.06||p.z>r.z1-m9-.06))return null;return solids.some(q=>q.r?hypot(p.x-q.x,p.z-q.z)<q.r+m9:abs(p.x-q.x)<q.w+m9&&abs(p.z-q.z)<q.d+m9)?null:[X,Z]}
  let P=null;for(const [x,z] of meal.oeil>0?[[-.96,.70],[-.62,1.02],[1.12,.06],[.96,.70],[-1.12,.06],[0,1.15]]:[[-1.12,.06],[-.96,.70],[.96,.70],[.62,1.02],[1.12,.06],[0,1.15]]){P=libre(x*e9,z*e9);if(P){heaume.cote=x<.01?-1:1;break}}P??=[a.x-.96*c+.70*s,a.z+.96*s+.70*c];heaume.sol.set(P[0],a.floor-heaume.bas,P[1]);heaume.cap=cap+.25*heaume.cote
 }
 const placerHeaume=(u,secoue=0)=>{
  const g=heaume.g;if(!g)return null;a.body.updateWorldMatrix(true,false);const H=a.body.localToWorld(v1.set(0,a.face.position.y,0)),h9=a.h,k=ease((u-.15)/.29),q=clamp((u-.44)/.56),z=ease(min(1,q*1.5))
  const X=mix(H.x,heaume.sol.x,z),Z=mix(H.z,heaume.sol.z,z),haut9=H.y+(.60-heaume.bas)*k,
   Y=q>0?mix(haut9,heaume.sol.y,q**2.4)+.36*sin(PI*q)*(1-q*.4):haut9;g.position.set(X,Y+secoue*.05,Z);g.rotation.set(.20*sin(PI*clamp((u-.15)/.70)),h9+angleDiff(heaume.cap,h9)*z,heaume.cote*-.42*sin(PI*q)+secoue*.12);return a.body.worldToLocal(v2.copy(g.position))}
 const rangerHeaume=()=>{heaume.g?.removeFromParent();heaume.g=null}
 const repos={rx:0,ry:0,rz:0,px:0,py:0,pz:0,tx:0,ty:0,tz:0,fx:0,fy:.40,fz:-.56,ax:0,ay:0,az:0,fs:1,pr:0,gg:0,gd:0,rouge:0,ox:0,oy:0,lx:-.36,ly:.16,lz:-.34,qx:.36,qy:.16,qz:-.34,tg:0,td:0,on:1,...Object.fromEntries(traitsVifs.map(k=>[k,0]))}
 const allure={rx:12,ry:12,rz:14,px:12,py:16,pz:12,tx:15,ty:15,tz:15,fx:15,fy:15,fz:15,ax:15,ay:13,az:15,fs:18,pr:36,gg:20,gd:20,rouge:5,ox:22,oy:22,tg:16,td:16,on:11,lx:14,ly:14,lz:14,qx:14,qy:14,qz:14};for(const k of traitsVifs)allure[k]=k[0]==='p'?30:28
 const E={},B={},W={};for(const k in repos){E[k]={x:repos[k],v:0};B[k]=repos[k];W[k]=1}
 const vise=o=>Object.assign(B,o),regarde=(x,y)=>{B.ox=clamp(x,-1,1);B.oy=clamp(y,-1,1)},vif=(k,...L)=>{for(const n of L)W[n]=k}
 const surMets=(k=1)=>{const p=R9.P;if(!p)return;v3.copy(p).sub(a.face.position);const L=v3.length()||1;B.ox=clamp(v3.x/L*1.6-E.ty.x*-1.2,-1,1)*k;B.oy=clamp(v3.y/L*1.5-E.tx.x*1.2+.12,-1,1)*k}
 const ouvre=(o,k=1)=>{B.m+=.080*o*k;B.lh+=.012*o;B.lb+=.008*o;B.sh+=.75*o;B.pg-=.3*o;B.pd-=.3*o;B.la-=.12*o}
 const mache=(d,plein=R9.plein,{vite=16.5,fort=1}={})=>{R9.mache+=d*vite;const c=.5-.5*cos(R9.mache),s=sin(R9.mache*.5);B.m+=.021*c*fort;B.av+=.42;B.pg=B.pd=.26+.16*sin(R9.mache*.23)+(R9.mache%23<2.4?.7:0);B.bi+=.75*s;B.la-=.16;B.co+=.30;B.jo+=.5;B.pb+=.42;B.gg+=plein*(.72+.34*s);B.gd+=plein*(.72-.34*s);B.tz+=.040*s;B.py+=.007*c;B.tx+=.020*c;const n=floor(R9.mache/tau);if(n!==R9.coup){R9.coup=n;R9.plat.dur?foley(alea(2600,3400),900,.045,.10):foley(alea(620,860),340,.06,.055)}}
 const avale=u=>{const k=sin(PI*clamp(u*1.2));B.tx+=.20*k;B.ly+=0;B.py+=.012*k;B.av+=.3;B.co+=.35;B.pb+=.3;const q=R9.plein*(1-ease(u/.5));B.gg+=q*.6;B.gd+=q*.6;if(u>.35)une('avale',()=>{tone(250,120,.11,'sine',.085);later(()=>tone(150,190,.05,'sine',.045),70)})}
 const une=(k,fn)=>{const c=R9.phase+R9.i+k;if(R9.fait.has(c))return;R9.fait.add(c);fn()}
 const croquer=()=>{
  const p=R9.plat,i=meal.bites,m=R9.pieces[0],r=(p.r?.[i]||p.r?.[1]||p.r||.07)/(R9.e||1),dernier=i>=2;meal.bites++;R9.plein=[.75,.9,1][min(2,i)]
  bouche(.004,.02);const M=v1.copy(v4);a.body.localToWorld(M);const loc=v2.set(...R9.bout),n=v3.set(0,0,-1).applyQuaternion(q1.copy(R9.Q).invert());if(p.coeur)n.set(0,-loc.y,-loc.z).normalize();else if(p.sens?.[i])n.set(...p.sens[i]).normalize()
  semer(M,R9.eau?5:9,p.miettes||[0xf2dcae],{v:.62});R9.eau?eclabousse(M):0
  if(p.dur||p.f==='bout')foley(2900,900,.06,.14);else if(R9.eau){foley(3300,900,.075,.17);later(()=>foley(1800,600,.06,.09),60)}else{foley(1900-250*i,620,.085,.13);later(()=>foley(1200,420,.07,.07),75)}
  if(p.cri&&!i)tone(1250,820,.12,'triangle',.035)
  if(dernier){R9.fini=true;return}
  if(p.f==='file')return
  if(p.f==='bout'){mets.ronger(m,[loc.x,loc.y,loc.z,r],p.mie,10);return}
  const b=[[loc.x-n.x*.012,loc.y-n.y*.012,loc.z-n.z*.012,r]],cote=v4.set(1,0,0).applyQuaternion(q1);if(!p.lisse)for(const s of [-1,-.45,.08,.55,1])b.push([loc.x+cote.x*s*r*.66+n.x*r*(.70-.30*s*s),loc.y+cote.y*s*r*.66+n.y*r*(.70-.30*s*s),loc.z+cote.z*s*r*.66+n.z*r*(.70-.30*s*s),r*.34])
  if(p.k9==='bretzel')mets.ronger(m,[loc.x,loc.y,loc.z,r*1.05],p.mie,11);mets.mordre(m,p.k9==='bretzel'?[]:b,[n.x,n.y,n.z],p.mie,p.plein||null)
 }
 const eclabousse=M=>semer(M,6,[0xf4fbff,0xe2f4ff],{v:1.1,t:.010,vie:.6})
 const mord=(u,d,{penche=0,arrache=1}={})=>{const o=pic(u,.03,.34,.50,.58),k=pic(u,.0,.36,.60,.86);ouvre(o);B.pr=k;B.tx+=.19*o+penche-.05*k+arrache*.17*pic(u,.56,.70,.76,1);B.rx+=-.07*k+arrache*.06*pic(u,.56,.70,.76,1);B.pz+=-.02*k;surMets();if(u>.54){une('croque',croquer);B.pb+=.7*(1-ease((u-.6)/.35));B.gg+=R9.plein*.8;B.gd+=R9.plein*.8;B.av+=.3}}
 const bouchees=(a9,b9,c9)=>[['mord',.40],['mache',a9],['mord',.35],['mache',b9],['mord',.35],['mache',c9],['avale',.24]]
 const facons={
  deux:{suite:[['sort',.36],['hume',.38],...bouchees(.46,.34,.40)],tenue:[0,.40,-.60],tour:[-.18,0,0],vers:[-.10,0,0],prises:[{p:[-.215,-.012,0],axe:[1,0,0]},{p:[.215,-.012,0],axe:[-1,0,0]}],
   hume(u,d){const k=pic(u,.05,.45,.75,1);vise({fy:B.fy+.24*k,fz:B.fz+.05*k});B.tx-=.20*k;B.pg=B.pd=k;B.co+=.8*k;B.sh+=.5*k;B.rx-=.05*k;B.tz+=.05*sin(u*14)*k;B.jo+=.6*k;if(u>.3)une('hume',()=>foley(900,1900,.22,.030))}},
  main:{suite:[['sort',.36],['prep',.52],...bouchees(.40,.32,.38)],tenue:[.10,.45,-.54],tour:[0,0,0],vers:[0,0,0],gauche:[-.47,.02,-.10],
   prep(u,d){const p=R9.plat.prep;if(p==='lustre'){const k=pic(u,.05,.25,.70,.92),s=sin(u*30);vise({fx:mix(B.fx,.07+.055*s,k),fy:mix(B.fy,.36+.02*cos(u*30),k),fz:mix(B.fz,-.47,k)});B.ay+=.5*s*k;B.ry+=.05*s*k;surMets();B.co+=.6;B.sh+=.2;if(k>.6&&abs(s)>.94&&!R9.frotte){R9.frotte=true;foley(1500,900,.06,.045)}if(abs(s)<.5)R9.frotte=false;if(u>.80)une('brille',()=>{tone(1400,2100,.12,'sine',.035)})}
    else if(p==='flaire'){const k=pic(u,.05,.35,.8,1),q=ease((u-.42)/.16);vise({fy:B.fy+.20*k,fz:B.fz+.05*k});B.tx+=-.16*k+.30*q*k;B.sf+=1.1*q*k;B.pg+=.5*q*k;B.pd+=.8*q*k;B.co-=1.1*q*k;B.av+=.6*q*k;B.rx+=.12*q*k;if(u<.42)surMets();else regarde(0,.2);if(u>.42)une('fort',()=>{foley(700,1700,.18,.035);later(()=>tone(260,170,.16,'triangle',.05),150)})}
    else{const k=pic(u,.05,.35,.85,1);vise({fy:B.fy+.16*k,fz:B.fz-.03*k});B.tz+=.16*sin(u*9)*k;B.az+=.20*sin(u*9+1)*k;surMets();B.co+=.9*k;B.sh+=.6*k;B.jo+=.5*k;if(u>.3)une('salut',()=>tone(880,1180,.10,'triangle',.03))}}},
  part:{suite:[['sort',.36],['admire',.40],...bouchees(.42,.34,.40)],tenue:[.03,.45,-.60],tour:[-.8,-1.3,0],vers:[-.45,-1.02,0],penche:.06,gauche:[-.24,.20,-.46],coupe:true,
   admire(u,d){const k=pic(u,.05,.4,.8,1);vise({fy:B.fy+.14*k});B.sh+=1.1*k;B.pg-=.4*k;B.pd-=.4*k;B.m+=.020*k;B.co+=.8*k;B.tz+=.08*sin(u*8)*k;B.lg+=.55*pic(u,.45,.6,.75,.9);surMets();if(u>.4)une('miam',()=>tone(196,247,.22,'triangle',.05))}},
  broche:{suite:[['sort',.36],['admire',.30],['tire',.52],['mache',.34],['tire',.48],['mache',.32],['tire',.48],['mache',.40],['avale',.24]],tenue:[.04,.44,-.58],tour:[-.1,0,.10],vers:[0,0,0],gauche:[-.47,.02,-.10],
   admire(u,d){facons.part.admire(u,d)},
   tire(u,d){const n=R9.morceaux,i=R9.n9,L=i<2?1:2,k=pic(u,.0,.30,.90,1),o=pic(u,.02,.24,.34,.42),t9=pic(u,.44,.80,.88,1),X=-.150+.072*(i<2?i:i+.5);ouvre(o,.85);B.pr=k;R9.bout=[X,0,.036];surMets();if(u>.36){B.av-=.2;B.lh+=.010*(1-t9);B.lb+=.008*(1-t9);B.pb+=.7;B.sf+=.5*(1-t9)}B.ty+=.34*t9;B.tz-=.12*t9;B.ry+=.12*t9;R9.tire=[.24*t9,-.03*t9,0]
    if(u>.38)une('dents',()=>{foley(1500,700,.05,.09)});for(let j=0;j<L;j++){const m=n[i+j];if(!m)continue;const g=clamp((u-.46)/.30);if(g>0){m.position.x=R9.rang[i+j]-.24*g*(j?.85:1);if(g>.72)m.visible=false}}if(u>.78)une('croque',()=>{meal.bites++;R9.plein=L>1?1:.85;const M=a.body.localToWorld(bouche(.01));semer(M,5,R9.plat.miettes,{v:.5});foley(1200,460,.08,.12);tone(330,480,.05,'triangle',.05);if(meal.bites>2)R9.nu=true});if(u>.78){B.gg+=R9.plein*.9;B.gd+=R9.plein*.9}}},
  bout:{suite:[['sort',.36],['hume',.26],...bouchees(.42,.36,.42)],tenue:[.10,.46,-.56],tour:[0,.2,.12],vers:[0,.0,.06],gauche:[-.47,.02,-.10],hume(u,d){facons.deux.hume(u,d)}},
  file:{suite:[['sort',.36],['hume',.32],['file',1.55],['ding',.34],['mache',.44],['avale',.24]],tenue:[0,.42,-.58],tour:[0,0,0],vers:[0,0,0],hume(u,d){facons.deux.hume(u,d)},
   file(u,d){const k=pic(u,.0,.13,.97,1),x=clamp((u-.13)/.82),c=.5+.5*cos(R9.mache);R9.mache+=d*44;B.pr=k;R9.bout=[mix(-.088,.084,x),.0,.036];B.m+=.026*c*k;B.lh+=.010*k;B.lb+=.006*k;B.sh+=.4;B.gg+=.95*x;B.gd+=.95*x;B.tx-=.02*c;B.ty+=mix(.14,-.14,x)*k;surMets();if(u<.13)ouvre(pic(u,.02,.10,.11,.14))
    if(x>0&&x<1){mets.ecailler?.(R9.pieces[0],mix(-.16,.150,x));const n=floor(R9.mache/tau);if(n!==R9.coup){R9.coup=n;foley(alea(1900,2500),900,.030,.075);if(n%2)semer(a.body.localToWorld(bouche(.01,.03)),2,R9.plat.miettes,{v:.5,t:.012});if(meal.bites<3&&x>.1+.4*meal.bites)meal.bites++}}else if(x>=1)une('nu',()=>{meal.bites=3;R9.pieces[0].visible=false;R9.plein=1})},
   ding(u,d){B.gg+=1;B.gd+=1;B.co+=.8;B.sh+=.8;B.pg-=.3;B.pd-=.3;B.fx=-.10*pic(u,.0,.3,.5,1);B.fy+=.10;regarde(0,0);une('ding',()=>{tone(1760,1760,.16,'sine',.06);tone(2637,2637,.12,'sine',.03)})}},
  vol:{suite:[['sort',.40],['lance',.72],['lance',.66],['lance',1.0],['mache',.46],['avale',.24]],tenue:[.30,.50,-.46],tour:[0,0,0],vers:[0,0,0],gauche:[-.34,.24,-.44],libre:true,
   lance(u,d,T9){const i=meal.lances,m=R9.pieces[i],nez=i===2,D9=R9.duree,t0=i?.16:.12,vol=nez?.50:D9-t0-.06,s=clamp((T9-t0)/vol),fin9=nez?D9-.10:t0+vol,c=T9<t0;if(!m)return
    const creuse=c?ease(T9/t0):0;vise({qx:.29,qy:.50-.12*creuse+.24*pic(T9,t0-.01,t0+.05,t0+.10,t0+.3),qz:-.46});vif(1.7,'qx','qy','qz');B.tx+=.52*pic(u,.10,.34,.86,1);B.ty+=-.03;B.rx+=.10*pic(u,.1,.35,.85,1);B.py-=.03*creuse
    const N9=v2.set(0,.1+tailleTete*-.03,-.262*tailleTete-.06).applyEuler(a.face.rotation).add(a.face.position).clone(),G9=bouche(.015,.012).clone(),but9=nez?N9:G9,haut9=nez?.60:.50,gant=()=>v1.copy(R9.main[1]).setY(R9.main[1].y+.125)
    let P=null,gros=1;if(c){P=gant();m.visible=true;R9.depart=(R9.depart||V()).copy(P);gros=i?ease(T9/.10):1}else if(s<1){const H=R9.depart||gant();gros=1+.38*sin(PI*min(1,s*1.08));P=v1.set(mix(H.x,but9.x,s),mix(H.y,but9.y,s)+4*haut9*s*(1-s),mix(H.z,but9.z,s));une('part',()=>{foley(700,1900,.10,.07);tone(392+66*i,784+99*i,.10,'triangle',.045)})}
    else if(nez&&T9<fin9){const q=clamp((T9-t0-vol)/(fin9-t0-vol));une('nez',()=>{tone(520,760,.07,'triangle',.06);R9.nez=1});P=v1.set(mix(N9.x,G9.x,q)+.04*sin(PI*q),mix(N9.y,G9.y,q)+4*.20*q*(1-q),mix(N9.z,G9.z,q)-.05*sin(PI*q));gros=1+.16*sin(PI*q);B.sh+=.8;B.pg-=.3;B.pd-=.3}
    if(P){m.position.copy(P);const L=max(0,T9-t0);m.rotation.set(L*9,.4+L*7,0);m.scale.setScalar(max(.001,R9.e*gros));v3.copy(P).sub(a.face.position).applyEuler(e1.set(-E.tx.x,0,0));regarde(v3.x*1.6,v3.y*1.2-.2);ouvre(pic(T9,fin9-.30,fin9-.12,fin9+.0,fin9+.05),.9)}
    if(T9>=fin9)une('gobe',()=>{m.visible=false;meal.bites++;R9.plein=min(1,.45+.28*meal.bites);R9.plat.dur?foley(3200,1100,.06,.15):foley(900,420,.07,.10);tone(620,420,.05,'sine',.05);semer(a.body.localToWorld(G9.clone()),4,R9.plat.miettes,{v:.5,t:.011})});if(T9>=fin9){B.gg+=R9.plein*.9;B.gd+=R9.plein*.9;B.pb+=.6;B.co+=.5}
    if(u>=.97)une('suivant',()=>meal.lances++)}},
  bol:{suite:[['sort',.38],['souffle',.52],['cuil',.56],['cuil',.50],['lampe',.90],['avale',.24]],tenue:[-.05,.44,-.56],tour:[-.16,0,0],vers:[1.02,0,0],
   souffle(u,d){const k=pic(u,.04,.3,.85,1);vise({fy:B.fy+.12*k});B.tx-=.14*k;B.av+=1.1*k;B.m+=.007*k;B.la-=.55*k;B.gg+=.75*k*(1-u*.6);B.gd+=.75*k*(1-u*.6);B.sh+=.5*k;B.sf-=.3*k;surMets();vise({qx:.30,qy:.42,qz:-.50});if(u>.22)une('souffle',()=>foley(700,480,.34,.045));if(k>.6&&Math.random()<d*26)souffler(-.04,E.fy.x+.10,-.50,1,{vz:-1.1,vy:.18,t:.026,vie:.5})},
   cuil(u,d){const k=pic(u,.30,.58,.70,.95),o=pic(u,.36,.56,.64,.72);cuillere(u,k);ouvre(o,.5);B.tx-=.10*k;if(u>.64){B.av+=.6*(1-ease((u-.7)/.3));B.gg+=.45;B.gd+=.45}surMets();if(u>.62)une('slurp',()=>{meal.bites++;niveau(-.12);foley(500,1500,.16,.07);R9.plein=.5})},
   lampe(u,d){const k=pic(u,.04,.26,.80,.98);B.tg=1;B.td=1;R9.prises=R9.deuxMains;R9.cuil&&(R9.cuil.visible=u<.08);B.pr=k;R9.bout=[0,.060,.138];ouvre(k*.35,.5);B.tx+=.19*k;B.rx+=.06*k;B.pg=B.pd=.85*k;B.gg+=.5*k*(.6+.4*sin(u*30));B.gd+=.5*k*(.6+.4*sin(u*30));if(u>.26){niveau(-d*.95);const n=floor((u-.26)/.15);if(n!==R9.gorgee&&u<.82){R9.gorgee=n;tone(230,130,.09,'sine',.07);foley(520,300,.09,.04)}}if(u>.8)une('vide',()=>{meal.bites=3;R9.moustache=[R9.plat.liquide?.[2]??0xd8742a,1]})}},
  tasse:{suite:[['sort',.38],['souffle',.50],['sirote',.52],['sirote',.50],['sirote',.56]],tenue:[0,.44,-.56],tour:[-.10,0,0],vers:[.62,0,0],bout:[0,.066,.094],souffle(u,d){facons.bol.souffle(u,d)},
   sirote(u,d){const k=pic(u,.06,.36,.72,.98);B.pr=k;ouvre(k*.18,.3);B.av+=.7*k;B.tx+=.14*k;B.pg=B.pd=.8*k+.12*meal.bites;B.co+=.5*(1-k);B.sh+=.4*k;surMets();if(u>.42&&u<.72)niveau(-d*1.1);if(u>.42)une('slurp',()=>{meal.bites++;foley(460,1300,.20,.055);later(()=>tone(220,140,.09,'sine',.06),200)});if(u>.60&&R9.plat.moustache)une('lait',()=>R9.moustache=R9.plat.moustache);if(u>.75)une('ah',()=>souffler(0,.82,-.52,3,{vz:-.5,vy:.2,t:.022,vie:.6}))}},
  fiole:{suite:[['sort',.34],['bouchon',.60],['cul',1.02],['avale',.24]],tenue:[.12,.44,-.54],tour:[0,0,-.1],vers:[1.12,0,.72],gauche:[-.47,.02,-.10],
   bouchon(u,d){const k=pic(u,.0,.30,.50,.75),t9=pic(u,.34,.52,.60,.85);R9.verse=0;R9.bout=[0,.095,.0];R9.vers=[.62,0,.45];B.pr=k;ouvre(pic(u,.02,.22,.30,.36),.4);B.sf+=.9*pic(u,.3,.42,.52,.6);B.pb+=.8*pic(u,.3,.4,.55,.7);B.lh+=.010*pic(u,.32,.4,.7,.8);B.tx+=.22*t9;B.ty+=.18*t9;R9.tire=[.02*t9,-.10*t9,-.04*t9];surMets();if(u>.50)une('pop',()=>{const b=R9.bouchon;foley(1500,3200,.03,.16);tone(420,980,.06,'sine',.10);b.visible=false});if(u>.50&&u<.78)une('crache',()=>{});if(u>.80)une('ptou',()=>{lancerBouchon();foley(900,2200,.05,.08)});if(u>.52&&u<.80)B.av+=.8},
   cul(u,d){const k=pic(u,.02,.24,.84,1);R9.bout=[0,.095,.0];R9.vers=[1.12,0,.72];B.pr=k;R9.tire=null;ouvre(k*.22,.4);B.av+=.5*k;B.tx+=.32*k;B.rx+=.12*k;B.pg=B.pd=.9*k;R9.verse=k*.4;if(u>.26&&u<.86){const n=floor((u-.26)/.13);if(n!==R9.gorgee){R9.gorgee=n;meal.bites=min(3,meal.bites+1);tone(320-22*n,180,.085,'sine',.075);B.gg+=.4;B.gd+=.4}}if(u>.86)une('vide',()=>{R9.vide=true})}},
  chope:{suite:[['sort',.36],['sante',.46],['boit',1.42],['ah',.60]],tenue:[.02,.42,-.58],tour:[0,0,0],vers:[.98,0,0],bout:[0,.090,.080],gauche:[-.47,.02,-.10],
   sante(u,d){const k=pic(u,.05,.42,.68,1);vise({fy:B.fy+.34*k,fz:B.fz-.04*k,fx:B.fx+.12*k});B.az+=.10*sin(u*12)*k;B.co+=1*k;B.m+=.030*k;B.lh+=.008*k;B.sh+=.7*k;B.rx+=.05*k;B.jo+=.7*k;regarde(.1,.1);if(u>.36)une('sante',()=>{tone(523,784,.12,'triangle',.05);foley(1900,1200,.05,.05);semer(monde(v1,.08,.88,-.60),5,[0xfffaf0,0xf6ecd8],{v:.8,t:.016,vie:.7})})},
   boit(u,d){const k=pic(u,.02,.20,.84,.98);B.pr=k;ouvre(k*.30,.5);B.tx+=(.18+.22*u)*k;B.rx+=(.06+.10*u)*k;R9.verse=k*u;B.pg=B.pd=.92*k;const n=floor((u-.22)/.155);if(u>.22&&u<.86){niveau(-d*.82);B.py+=.010*sin(u*40);B.gg+=.32*(.5+.5*sin(u*40));B.gd+=.32*(.5+.5*sin(u*40));if(n!==R9.gorgee){R9.gorgee=n;meal.bites=min(3,1+floor(n/2));tone(250-14*n,125,.11,'sine',.085);foley(430,240,.08,.04)}}if(u>.86)une('mousse',()=>{R9.moustache=[0xfffaf0,1.25];if(R9.mousse)R9.mousse.visible=false})},
   ah(u,d){const k=pic(u,.05,.3,.7,1);B.m+=.050*k;B.lh+=.010*k;B.co+=.6*k;B.lg+=.4*k;B.pg=B.pd=.7*k;B.tx+=.10*k;B.rx+=.05*k;regarde(0,.2);if(u>.12)une('ah',()=>{foley(900,420,.34,.06);tone(294,196,.30,'triangle',.05)})}}}
 for(const f of ['mache','avale','mord'])for(const k in facons)facons[k][f]??=f==='mache'?(u,d)=>{mache(d);regardeAilleurs(u)}:f==='avale'?u=>avale(u):(u,d)=>mord(u,d,{penche:facons[k].penche||0,arrache:R9.plat.fils?1.6:1})
 const regardeAilleurs=u=>{const k=(R9.i*7)%3;k?regarde(k>1?.5:-.35,.12):surMets(.8)}
 const niveau=x=>{R9.niveau=clamp(R9.niveau+x)}
 const cuillere=(u,k)=>{const c=R9.cuil;if(!c)return;const g=R9.g.position,D9=[g.x+.03,g.y+.052,g.z-.01],M=bouche(.012,.004),p=ease((u-.30)/.26)*(1-ease((u-.72)/.24)),puise=.05*sin(PI*clamp(u/.28));c.visible=true;c.position.set(mix(D9[0],M.x+.012,p),mix(D9[1]-puise,M.y,p)+.05*sin(PI*p),mix(D9[2],M.z,p));c.rotation.set(0,mix(.55,.35,p),mix(.62,.16,p));R9.soupe9.visible=u>.22&&u<.66;v1.set(.185,.006,0).applyEuler(c.rotation).add(c.position);R9.main9=[v1.x,v1.y,v1.z,c.rotation.y,c.rotation.z];B.td=0;B.qx=v1.x;B.qy=v1.y;B.qz=v1.z;vif(2.2,'qx','qy','qz')}
 const lancerBouchon=()=>{const M=a.body.localToWorld(bouche(.03));R9.projette={m:R9.bouchon,p:M.clone(),v:v1.set(.5,1.7,-2.1).applyQuaternion(a.root.quaternion).clone(),t:0};R9.bouchon.visible=true;world.add(R9.bouchon);R9.bouchon.position.copy(M)}
 const jeter=m=>{m.getWorldPosition(v1);const p=v1.clone();m.getWorldQuaternion(q1);world.add(m);m.position.copy(p);m.quaternion.copy(q1);R9.projette={m,p,v:v2.set(.25,2.9,2.3).applyQuaternion(a.root.quaternion).clone(),t:0,lourd:true}}
 const mains2=(g,d,pg=null,pd=null)=>{B.tg=B.td=0;vise({lx:g[0],ly:g[1],lz:g[2],qx:d[0],qy:d[1],qz:d[2]});R9.pn=[pg,pd]}
 const fins={
  delice:[.95,(u,T9)=>{const k=pic(u,.02,.2,.85,1),s=sin(T9*5.2);mains2([-.30,.66,-.42],[.20,.10,-.46],[.5,.45,.75],[-.25,.1,1]);B.pg=B.pd=k;B.co+=1.15*k;B.jo+=k;B.sh+=.6*k;B.tz+=.13*s*k+.10*k;B.rz+=.05*s*k;B.px+=.02*s*k;B.tx+=.08*k;B.la+=.15*k;une('mmm',()=>{tone(196,233,.34,'triangle',.06);later(()=>tone(247,262,.30,'triangle',.045),230)})}],
  sel:[.95,(u,T9)=>{const k=pic(u,.02,.15,.8,1),s=sin(T9*9.5);mains2([-.38,.12,-.36],[.38,.12,-.36]);B.m+=.018*k;B.lh+=.004*k;B.lg+=1.1*k;B.bi+=1.6*s*k;B.co+=.8*k;B.pb+=.5*k;B.sh+=.5*k;regarde(.5*s,-.7);une('lape',()=>{foley(900,1400,.09,.05);later(()=>foley(900,1400,.09,.05),320)});if(u>.62){B.pg=1;B.lg=0;B.m=0;B.co=1.2;R9.moustache=null}}],
  chaud:[1.25,(u,T9)=>{const k=pic(u,.0,.10,.80,1),s=sin(T9*30),p=sin(T9*17);mains2([-.42,.30+.10*p,-.40],[.17+.10*s,.78,-.58],[.7,0,.6],[-.2,.1,1]);vif(2.6,'qx');B.m+=.052*k*(.85+.15*p);B.lh+=.012*k;B.lb+=.008*k;B.lg+=.75*k;B.sh+=1.1*k;B.sf-=.8*k;B.pg-=.3*k;B.pd-=.3*k;B.rouge=.85*k;B.py+=.030*abs(p)*k;B.rz+=.05*p*k;B.ty+=.10*p*k;B.tx+=.17*k;regarde(.2*p,.3);if(k>.4&&Math.random()<.42)souffler(0,.80,-.50,1,{vz:-1.0,vy:.55,t:.034,vie:.7});une('chaud',()=>{foley(2900,1300,.5,.05);tone(523,698,.10,'triangle',.05);later(()=>tone(587,784,.10,'triangle',.05),190);later(()=>tone(523,698,.10,'triangle',.05),380)});if(u>.84){B.co+=1;B.m=0;B.lg=0}}],
  pique:[1.35,(u,T9)=>{const a9=pic(u,.0,.05,.20,.26),k=pic(u,.24,.34,.82,1),s=sin(T9*38);mains2([-.44,.36+.05*s*k,-.34],[.44,.36-.05*s*k,-.34]);B.pg-=.45*(a9+k);B.pd-=.45*(a9+k);B.sh+=1.1*(a9+k);B.av+=.9*a9;B.rouge=1.15*ease(u/.35)*(1-ease((u-.8)/.2));W.rouge=1.8;B.tx+=.20*k;B.m+=.056*k;B.lh+=.014*k;B.lb+=.008*k;B.lg+=.9*k;B.tz+=.09*s*k;B.py+=.02*abs(s)*k;B.sf-=.5*k;regarde(0,a9?.1:.5);if(k>.3&&Math.random()<.55)for(const f of [-1,1])souffler(f*.44,1.02,0,1,{vx:f*1.7,vy:.35,t:.032,vie:.5});une('monte',()=>{tone(220,880,.34,'triangle',.05)});if(u>.26)une('siffle',()=>{foley(3400,2300,.62,.08);tone(1318,1568,.55,'sine',.04)});if(u>.84){B.m=0;B.lg=.5;B.co+=1}}],
  dodo:[1.75,(u,T9)=>{const b=pic(u,.02,.20,.34,.46),k=pic(u,.40,.62,.80,.84),r=pic(u,.82,.86,.92,1);mains2([-.30,.10,-.42],[mix(.30,.10,b),mix(.10,.72,b),mix(-.42,-.50,b)],[.3,.1,1],[-.2,.25,1]);B.m+=.082*b;B.lh+=.010*b;B.la-=.25*b;B.pg=B.pd=max(b,k,.35*(1-r));B.tx+=.20*b-.50*k+.10*r;B.tz+=.24*k;B.rz+=.05*k;B.py-=.03*k;B.sh+=.5*b+1.2*r;if(r>.4){B.pg=B.pd=-.4;B.m+=.012}une('baille',()=>{tone(330,440,.20,'sine',.04);later(()=>tone(440,196,.45,'sine',.045),200)});if(u>.55)une('ronfle',()=>foley(180,260,.34,.05));if(u>.82)une('sursaut',()=>tone(392,659,.09,'triangle',.06));regarde(0,r>.4?0:-.3)}],
  frisson:[1.10,(u,T9)=>{const k=pic(u,.02,.10,.62,.78),s=sin(T9*62);mains2([-.20,.46+.012*s,-.42],[.20,.46-.012*s,-.42],[.8,0,.6],[-.8,0,.6]);vif(2.4,'rz','tz','px');B.rz+=.045*s*k;B.tz+=.07*s*k;B.px+=.010*s*k;B.pg=B.pd=k;B.pb+=k;B.sf+=.7*k;B.lh+=.011*k;B.lb+=.009*k;B.la+=.25*k;B.ly+=.02*k;B.rx-=.06*k;une('brr',()=>{for(let i=0;i<7;i++)later(()=>foley(1300+90*i,700,.035,.05),i*62)});if(u>.72){B.co+=1.1;B.sh+=.6;B.pg=B.pd=0;B.m+=.02;B.lh+=.006;B.lg+=.3}}],
  dents:[1.10,(u,T9)=>{const c=pic(u,.02,.06,.16,.22),k=pic(u,.16,.26,.78,.95),s=sin(T9*15);mains2([-.36,.20,-.36],k>.05?[.33,.66,-.40]:[.36,.20,-.36],[.6,0,.7],[-.62,.4,.7]);B.pg=B.pd=0;B.pd+=.95*k;B.pg+=.5*k;B.sf-=.9*k;B.sh+=.4*k+.8*c;B.m+=.030*k;B.lh+=.010*k;B.lb+=.009*k;B.la+=.10*k;B.bi+=.9*k;B.co-=.6*k;B.tz-=.18*k;B.gd+=.55*k*(1+.14*s);B.py+=.026*abs(s)*k;B.rouge=.35*k;une('crac',()=>{foley(3900,1500,.05,.20);tone(180,120,.05,'square',.03)});if(u>.18)une('aie',()=>tone(659,494,.20,'triangle',.06));if(u>.86)B.co+=1.4;regarde(.3,-.2)}],
  colle:[1.30,(u,T9)=>{const k=pic(u,.02,.10,.66,.70),p=u>.70,s=sin(T9*21);mains2([-.33,.62+.02*s*k,-.42],[.33,.62-.02*s*k,-.42],[.62,.4,.7],[-.62,.4,.7]);B.m+=.012*k*(1+s);B.lh+=.004*k;B.la+=.25*k;B.av-=.1*k;B.pg-=.35*k;B.pd-=.35*k;B.sf+=.6*k*s;B.sh+=.5*k;B.tz+=.10*s*k;B.tx+=.10*sin(T9*13)*k;B.gg+=.4*k;B.gd+=.4*k;if(k>.3&&floor(T9*7)!==R9.gorgee){R9.gorgee=floor(T9*7);tone(150+30*(R9.gorgee%2),130,.07,'square',.022)}if(p){B.m+=.055*pic(u,.70,.73,.80,.92);B.lh+=.01;B.co+=1;B.sh+=.8;une('plop',()=>{tone(300,1150,.07,'sine',.10);foley(1400,2600,.03,.10)})}regarde(0,p?0:.5)}],
  noyau:[1.15,(u,T9)=>{const i=min(2,floor(u/.27)),q=u/.27-i,k=u<.81?pic(q,.05,.35,.5,.75):0;mains2([-.38,.12,-.36],[.38,.12,-.36]);B.av+=1.2*k;B.la-=.4*k;B.gg+=.7*(u<.81?(1-ease((q-.45)/.1)):0);B.gd+=.7*(u<.81?(1-ease((q-.45)/.1)):0);B.tx+=.14*k-.16*(q>.5&&u<.81?1-ease((q-.5)/.4):0);B.ty+=(i-1)*.25;B.sh+=.4;if(u<.81&&q>.5)une('ptou'+i,()=>{foley(1000,2600,.04,.11);tone(700,1200,.03,'triangle',.05);const M=a.body.localToWorld(bouche(.03)),w=v2.set((i-1)*1.1,1.5,-3.1).applyQuaternion(a.root.quaternion).clone();miettes.nait({x:M.x,y:M.y,z:M.z,vx:w.x,vy:w.y,vz:w.z,g:8,sol:sous(),t:.024,plat:1.6,tourne:20,vie:1.4,ton:0x8a5a34})});if(u>.84)B.co+=1.2;regarde((i-1)*.5,.05)}],
  arete:[1.10,(u,T9)=>{const k=pic(u,.02,.22,.34,.40),j=u>.36;if(!j){vise({fy:.60,fx:.05,fz:-.60,az:-.9,ax:0});B.tg=0;B.td=1;R9.prises=[null,{p:[.0+.150,0,0],axe:[-1,0,0]}];surMets()}else{mains2([-.40,.10,-.34],u<.52?[.46,.86,-.02]:[.36,.14,-.34]);vif(1.8,'qx','qy','qz')}B.co+=1;B.sh+=.7*k;B.pg+=.5*j;B.pd+=.5*j;if(u>.40)une('jette',()=>{jeter(R9.os);foley(900,1600,.07,.05)});if(u>.55){B.lg+=.8*pic(u,.55,.65,.78,.9);B.m+=.012*pic(u,.55,.65,.78,.9);B.bi+=1.2*sin(T9*11);B.pg=B.pd=0}regarde(j?-.1:B.ox,j?.1:B.oy)}],
  songe:[1.20,(u,T9)=>{const k=pic(u,.04,.22,.56,.66),q=pic(u,.60,.68,.88,1);mains2([-.16,.34,-.48],q>.05?[.36,.90,-.40]:[.10,.60,-.48],[.4,.6,.7],q>.05?[-.2,.1,-1]:[0,.8,.6]);B.ty+=-.22*k;B.tx+=.16*k;B.tz+=.12*k;B.bi+=.9*k*sin(T9*6);B.sa+=1.1*k;B.pg+=.25*k;B.co+=.2*k+1.1*q;B.sh+=1.1*q;B.pg-=.3*q;B.pd-=.3*q;B.m+=.030*q;B.lh+=.008*q;regarde(.6*k,.8*k);if(u>.60)une('idee',()=>{tone(1047,1047,.09,'sine',.05);later(()=>tone(1568,1568,.16,'sine',.05),90)})}],
  malin:[1.05,(u,T9)=>{const j=u>.30,c=pic(u,.44,.52,.74,.86);if(!j){vise({fx:.20,fy:.62,fz:-.48});B.td=1}else{mains2([-.47,.02,-.10],u<.48?[.56,.86,.02]:[.50,.06,-.10]);vif(1.8,'qy','qz');vif(2.6,'qx')}B.co+=1.1;B.pd+=c;B.sa-=.8*c;B.tz-=.14*c;B.jo+=.8;B.ty+=.10*c;B.sh+=.3;if(u>.34)une('jette',()=>{jeter(R9.pieces.at(-1));foley(900,1600,.07,.05)});if(u>.5)une('clin',()=>tone(1319,1760,.09,'triangle',.05));regarde(0,.05)}],
  fort:[1.05,(u,T9)=>{const k=pic(u,.02,.12,.36,.46),q=pic(u,.44,.60,.88,1),s=sin(T9*24);mains2([-.40,.12,-.34],q>.1?[.36,.62+.03*sin(T9*9),-.58]:[.36,.14,-.34],null,q>.1?[-1,0,.2]:null);B.sf+=.9*k;B.pg+=.7*k;B.pd+=.7*k;B.av+=.8*k;B.co+=-.9*k+1.3*q;B.tz+=.05*s*k;B.sh+=1*q;B.jo+=q;B.tx+=-.06*k+.08*q;B.rx+=.05*q;une('hum',()=>tone(147,165,.26,'triangle',.06));if(u>.46)une('bon',()=>{tone(392,523,.12,'triangle',.05);later(()=>tone(523,659,.12,'triangle',.05),120)})}],
  hoquet:[1.25,(u,T9)=>{const c=[.12,.52].map(x=>pic(u,x,x+.03,x+.05,x+.16)),h=max(...c),w=pic(u,.70,.78,.90,1);mains2([mix(-.40,-.06,w),mix(.10,.72,w),mix(-.30,-.50,w)],[.40,.10,-.32],w>.1?[.2,-.1,-1]:null,null);B.py+=.055*h;B.tx+=.20*h;B.m+=.030*h;B.sh+=1.1*h;B.pg-=.4*h;B.pd-=.4*h;B.gg+=.45*h;B.gd+=.45*h;B.ly+=.05*h;B.co+=.5*(1-h);vif(2,'py','tx');c.forEach((v,i)=>{if(v>.5)une('hic'+i,()=>{tone(330,880,.055,'triangle',.09);semer(a.body.localToWorld(bouche(.03)),4,[0xfffaf0,0xf6ecd8],{v:.7,t:.015,vie:.6})})});if(u>.80)une('essuie',()=>{R9.moustache=null;foley(1300,800,.12,.05)});if(w>.3){B.pg=B.pd=.6;B.tz+=.10*sin(T9*16)*w}if(u>.9)B.co+=1;regarde(h>.3?0:.35,h>.3?.3:0)}],
  fier:[1.15,(u,T9)=>{const g=pic(u,.02,.18,.34,.46),e=pic(u,.40,.54,.84,1);B.td=1;R9.prises=[null,{p:[.215,0,0],axe:[-1,0,0]}];vise({fx:mix(.06,.10,e),fy:mix(.62,.52,e),fz:mix(-.44,-.76,e),az:-PI/2*(1-e)*.95,ay:-1.15*e,ax:0});B.lx=mix(-.40,-.52,e);B.ly=mix(.10,.34,e);B.lz=mix(-.30,.10,e);B.co+=.9;B.sf+=.7;B.jo+=.6;B.rx+=.06*g-.05*e;B.ry+=.16*e;B.tx+=.06*g;B.sa+=.7;une('fer',()=>{foley(2600,4200,.10,.05)});if(u>.42)une('garde',()=>{foley(1500,3000,.08,.08);tone(784,1047,.10,'triangle',.05)});regarde(0,0)}]}
 const piece=(k,parent,...x)=>{const m=(typeof k==='string'?mets.forme(k,...x):k).build(parent,{cast:true});m.userData.bare=m.userData.repas=true;const n={bretzel:85,reglisse:45,orge12:89}[k];if(n)m.geometry.userData.anneaux=n;return m}
 R9.servir=k=>{
  const p=plats[k],f=facons[p.f],g=new T.Group();Object.assign(R9,{k,plat:p,facon:f,g,e:p.e||1,Q:new T.Quaternion(),P:null,i:0,n9:0,u:0,T9:0,phase:'',fait:new Set(),plein:0,mache:0,coup:-1,gorgee:-1,niveau:1,verse:0,table:null,repose:null,posee:false,pieces:[],morceaux:null,rang:null,prises:p.prises||f.prises||[null,null],bout:null,vers:null,tire:null,cuil:null,cornet:null,main9:null,moustache:null,mousse:null,bouchon:null,os:null,projette:null,fini:false,vide:false,nu:false,eau:p.eau,nez:0,manque:0,jeu:0,rentre:0,temps:0,sortie:false});p.k9=k
  R9.bouts=p.bouts;R9.roule=p.roule||null;if(p.roule&&!(meal.oeil>0)){R9.roule=[0,-p.roule[1],-p.roule[2]];R9.bouts=[p.bouts[0],p.bouts[2],p.bouts[1]]}
  R9.main=[V(),V()];meal.lances=0;const forme=p.f==='tasse'?'tasse':p.f==='fiole'?'fiole':p.f==='bol'?'bol':p.f==='chope'?'chope':k
  if(p.f==='vol')for(let i=0;i<3;i++){const M=new Mason();if(p.tons)M.ball(0,0,0,.046,.031,.034,p.tons[i],0,16,{shade:.12});else mets.F[k](M);const m=piece(M,g);m.scale.setScalar(R9.e);m.visible=false;R9.pieces.push(m)}
  else if(p.f==='broche'){piece('baton',g);R9.rang=[-.150,-.078,-.006,.066];R9.morceaux=(p.morceaux||['viande','poivron','oignon','viande']).map((n,i)=>{const m=piece(n,g);m.position.x=R9.rang[i];m.rotation.x=i*1.3;return m});R9.pieces=[g.children[0]]}
  else if(p.f==='file'){R9.os=piece('arete',g);R9.pieces=[piece('sardine',g)]}
  else R9.pieces=[piece(p.forme||forme,g,p.teinte)]
  if(p.cornet){R9.cornet=piece(p.cornet,a.body);R9.cornet.visible=false}
  if(p.reste){const m=piece(p.reste,g);m.visible=false;R9.pieces.push(m)}
  if(p.liquide){const [r,y,c]=p.liquide,M=new Mason();mets.F.liquide(M,r,c);R9.nappe=piece(M,g);R9.nappe.position.y=y;if(p.garni)piece(p.garni,R9.nappe)}else R9.nappe=null
  if(p.mousse){R9.mousse=piece('mousse',g);R9.mousse.position.y=.082}
  if(p.f==='bol'){R9.cuil=new T.Group();piece('cuillere',R9.cuil);const M=new Mason();M.ball(-.016,.006,0,.026,.008,.018,p.liquide[2],0,10);R9.soupe9=piece(M,R9.cuil);R9.soupe9.visible=false;a.body.add(R9.cuil);R9.cuil.visible=false;R9.deuxMains=[{p:[-.124,0,.040],paume:[1,0,0]},{p:[.124,0,.040],paume:[-1,0,0]}]}
  if(p.f==='fiole'){R9.bouchon=piece('bouchon',g);R9.bouchon.position.y=.094}
  if(p.fils){const M=new Mason();for(let i=0;i<3;i++)M.lathe((i-1)*.030,0,0,[[.0085,0],[.0035,.35],[.003,.65],[.0085,1]],0xfff6e2,0,7);R9.fils=piece(M,a.body);R9.fils.visible=false}else R9.fils=null
  g.scale.setScalar(R9.e);a.body.add(g);meal.prop=g
  for(const n in repos){E[n].x=repos[n];E[n].v=0}const t0=f.tenue;E.fx.x=.44;E.fy.x=.02;E.fz.x=.10;E.fs.x=.25;E.on.x=0;E.lx.x=-.5;E.qx.x=.5;R9.suite=[...f.suite,['fin',fins[p.fin][0]]];R9.casque=a.outfit==='armure'&&a.head.visible&&!R.software
  if(R9.casque)oterHeaume();R9.debut=R9.casque?.54:.06;R9.long=R9.debut+R9.suite.reduce((s,q)=>s+q[1],0)+(R9.casque?.66:.34)
 }
 R9.attabler=(p,pose)=>{R9.table=p.clone();R9.repose=pose;R9.suite=R9.suite.map(q=>q[0]==='sort'?['sort',.74]:q);const i=R9.suite.findIndex(q=>q[0]==='avale'||q[0]==='fin');R9.suite.splice(i,0,['repose',.72]);R9.long+=.36+.72;a.body.updateWorldMatrix(true,false);surNappe();E.fs.x=1;E.fs.v=0;E.ax.x=E.ay.x=E.az.x=0}
 const surNappe=()=>{const {x,y,z}=a.body.worldToLocal(v4.copy(R9.table));for(const [n,q] of [['fx',x],['fy',y],['fz',z]]){B[n]=q;E[n].x=q;E[n].v=0}B.ax=B.ay=B.az=0;return [x,y,z]},deux9=(g=1)=>{R9.prises=R9.deuxMains||R9.prises;B.tg=R9.prises[0]?g:0;B.td=R9.prises[1]?g:0}
 const prendre=u=>{deux9();B.fs=1;const t9=R9.facon.tenue;vif(1.8,'tg','td');if(u<.42)surNappe();else{const {x,y,z}=a.body.worldToLocal(v4.copy(R9.table)),k=ease((u-.42)/.58);vise({fx:mix(x,t9[0],k),fy:mix(y,t9[1],k)+.05*sin(PI*k),fz:mix(z,t9[2],k)});vif(2.2,'fx','fy','fz');une('sort',()=>{foley(480,900,.08,.05);tone(440,660,.07,'triangle',.035)})}B.tx-=.14;surMets()}
 const reposer=u=>{const t9=R9.facon.tenue;deux9(u<.80?1:0);B.pr=0;if(u<.60){const {x,y,z}=a.body.worldToLocal(v4.copy(R9.table)),k=ease(u/.60);vise({fx:mix(t9[0],x,k),fy:mix(t9[1],y,k)+.05*sin(PI*k),fz:mix(t9[2],z,k)});vif(2.6,'fx','fy','fz','ax');B.ax=B.ay=B.az=0}else{surNappe();E.ax.x*=.6;une('repose',()=>{foley(260,150,.07,.12);tone(196,165,.06,'triangle',.05)})}B.tx-=.14;surMets();if(u>.80)une('lache9',()=>{R9.posee=true;R9.g.visible=false;R9.repose?.()})}
 const recipients=new Set(['bol','tasse','chope']),garder=()=>{if(!recipients.has(R9.plat.f)||R9.posee||!R9.g?.visible||R9.projette)return;const P9=R9.plat.prises||[],i=P9[0]?0:1;if(!P9[i])return;R9.prises=i?[null,P9[1]]:[P9[0],null];B.tg=i?0:1;B.td=i?1:0;B.pr=0;vise({fx:i?.24:-.22,fy:.20,fz:-.50});B.ax=B.ay=B.az=0}
 R9.enlair=()=>!!R9.casque&&(R9.rentre>0?R9.rentre<.34:heaume.u<.72)
 R9.passer=()=>{if(!R9.k||R9.rentre>0)return;meal.bites=3
  if(R9.table&&!R9.posee){const i=R9.suite.findIndex(q=>q[0]==='repose');R9.suite.splice(i+1);if(R9.phase!=='repose')R9.temps=R9.debut+R9.suite.slice(0,i).reduce((s,q)=>s+q[1],0);if(R9.cuil)R9.cuil.visible=false;return}
  R9.i=R9.suite.length;R9.rentre=1e-6}
 const tapis=()=>{for(const k in repos){B[k]=repos[k];W[k]=1}const f=R9.facon,p=R9.plat;[B.fx,B.fy,B.fz]=f.tenue;[B.ax,B.ay,B.az]=p.tour||f.tour;B.co=.35;B.sh=.12;B.tg=R9.prises[0]?1:0;B.td=R9.prises[1]?1:0;R9.pn=[f.gauche?(R9.phase==='sort'?null:f.coupe||f.libre?[.15,1,.1]:[.75,.1,.65]):null,null];if(f.gauche)[B.lx,B.ly,B.lz]=f.gauche;if(R9.table){[B.lx,B.ly,B.lz]=[-.29,.17,-.46];[B.qx,B.qy,B.qz]=[.29,.17,-.46];if(!R9.posee&&R9.phase!=='sort'&&R9.phase!=='lampe'&&R9.phase!=='repose')R9.prises=p.prises;if(R9.posee){R9.prises=[null,null];B.tg=B.td=0}}if(R9.roule){B.ay+=R9.roule[min(2,meal.bites)];W.ay=.62}B.ty=.05*sin(t*1.3);B.rz=.012*sin(t*1.9);B.py=.006*sin(t*2.6)}
 R9.suivre=d=>{
  const p=R9.plat,f=R9.facon;R9.temps+=d;R9.d=d;tapis()
  if(E.pr.x<.06)R9.n9=min(2,meal.bites);R9.bout=f.bout||R9.bouts?.[R9.n9]||(E.pr.x>.02&&R9.bout)||[0,0,0];R9.vers=[p.vers,f.vers].map(w=>Array.isArray(w?.[0])?w[R9.n9]:w).find(w=>w);R9.tire=null;let fini=false
  if(R9.casque&&!R9.rentre){const u0=heaume.u;heaume.u=min(1,heaume.u+d/.76);W.on=2.2;const u=heaume.u;if(u<1){const f9=heaume.cote,L=placerHeaume(u);const tient=u<.44;R9.manH=[L.x,L.y,L.z,tient];B.py-=.05*pic(u,.0,.13,.18,.32);B.rz+=-f9*-.10*pic(u,.45,.7,.85,1);B.tx+=.10*pic(u,.1,.3,.45,.6)}else{R9.manH=null;const s=R9.temps-.76,z=exp(-9*s)*cos(26*s);placerHeaume(1,z>.02||z<-.02?z*.8:0);if(u0<1){foley(420,150,.09,.12);tone(740,520,.06,'triangle',.05)}}if(u0<.16&&u>=.16)foley(1500,900,.07,.07)}
  const T0=R9.temps-R9.debut
  if(!R9.rentre){
   if(T0<0&&R9.table)prendre(0);else if(T0<0){B.tg=B.td=0;B.fs=.25;B.fx=.44;B.fy=.02;B.fz=.10;if(R9.casque){vise({lx:-.44,ly:.6,lz:-.2,qx:.44,qy:.6,qz:-.2})}else vise({qx:.46,qy:.0,qz:.05})}
   else{
    let s=T0,i=0;while(i<R9.suite.length&&s>=R9.suite[i][1]){s-=R9.suite[i][1];i++}
    if(i!==R9.i||!R9.phase){R9.i=i;R9.gorgee=-1}
    if(i>=R9.suite.length)R9.rentre=1e-6
    else{const [nom,D9]=R9.suite[i],u=s/D9;R9.phase=nom;R9.duree=D9;R9.u=u
     if(nom==='sort'&&R9.table)prendre(u);else if(nom==='repose')reposer(u);else if(nom==='sort'){const k=ease(u/.55);B.tg=R9.prises[0]?ease((u-.45)/.4):0;B.td=R9.prises[1]?1:0;if(f.libre)B.td=0;B.tx-=.06;surMets();B.sh+=.4*k;B.co+=.4*k;vif(1.25,'fx','fy','fz','fs');if(f.libre&&u>.35){const m=R9.pieces[0];m.visible=true;m.position.copy(R9.main[1]);m.position.y+=.125;m.rotation.set(0,.4,0);m.scale.setScalar(R9.e*ease((u-.35)/.4));vise({qx:.29,qy:.50,qz:-.46})}une('sort',()=>{foley(700,1500,.10,.05);tone(440,660,.07,'triangle',.035)})}
     else if(nom==='fin'){fins[p.fin][1](u,s);garder();if(!R9.tenu)R9.tenu=true}
     else f[nom](u,d,s)}
    if(R9.cornet)R9.pn=[R9.phase==='sort'&&R9.u<.3?null:{axe:[0,1,0]},R9.pn[1]]
    if((R9.fini||R9.vide)&&!(R9.phase==='fin')){B.tg=B.td=0;if(!R9.fini||p.reste)B.td=1}
   }}
  if(R9.rentre>0){
   R9.rentre+=d;const L=R9.casque?.50:.16,u=min(1,R9.rentre/L);B.tg=B.td=0;B.on=u<(R9.casque?.86:.3)?1:0;W.on=2.6;R9.moustache=null
   if(R9.casque){heaume.u=1-ease(u/.92);const f9=heaume.cote,q=placerHeaume(heaume.u);R9.manH=u<.94?[q.x,q.y,q.z,heaume.u<.44]:null;B.rz+=f9*.10*pic(u,.0,.15,.25,.4);B.py-=.05*pic(u,.86,.94,.95,1);B.tx+=.08*pic(u,.3,.5,.7,.9);if(u>.80)une('clong',()=>{foley(1500,500,.07,.13);tone(620,430,.09,'triangle',.06)})}else if(R9.table){B.on=1;vise({lx:-.29,ly:.17,lz:-.46,qx:.29,qy:.17,qz:-.46})}else vise({lx:-.5,ly:0,lz:-.05,qx:.5,qy:0,qz:-.05})
   if(R9.rentre>=L+(R9.casque?.16:.18))fini=true}
  if(p.vapeur&&!R9.rentre&&T0>.2&&R9.phase!=='fin'&&!R9.fini&&Math.random()<d*(9*p.vapeur))souffler(E.fx.x,E.fy.x+.10,E.fz.x,1,{vy:.42,t:.026,vie:.9})
  for(const k in repos)glisse(E[k],B[k],allure[k]*W[k],d)
  const q=R9.projette;if(q){q.t+=d;q.v.y-=9.8*d;q.p.addScaledVector(q.v,d);const sol=level(q.p.x,q.p.z)+.03;if(q.p.y<sol){q.p.y=sol;if(q.v.y<-.8){q.v.y*=-.32;q.v.x*=.5;q.v.z*=.5;if(q.lourd)foley(500,220,.05,.09)}else q.v.set(0,0,0)}q.m.position.copy(q.p);if(q.v.lengthSq()>.01){q.m.rotation.x+=d*13;q.m.rotation.z+=d*7}if(q.t>1.1)q.m.scale.setScalar(max(.001,q.m.scale.x*(1-d*9)))}
  miettes.vit(d);volutes.vit(d);return fini
 }
 const epaule=[V(-.435,.47,0),V(.435,.47,0)],REACH=.735,atteint=(v,i)=>{const s=epaule[i],L=v.distanceTo(s);if(L>REACH){v.sub(s).multiplyScalar(REACH/L).add(s);return L-REACH}return 0}
 const creux=[V(0,-.045,.015),V(0,-.02,.112)]
 R9.mains=(A,B9)=>{
  const g=R9.g,on=E.on.x;if(!g)return;e1.set(E.ax.x,E.ay.x,E.az.x);q1.setFromEuler(e1);const w=R9.vers||[0,0,0],k=clamp(E.pr.x),ro=R9.roule?R9.roule[R9.n9]:0;e1.set(w[0]+(R9.verse||0)*.5,w[1]+ro,w[2]);q2.setFromEuler(e1);R9.Q.copy(q1).slerp(q2,k)
  const M=bouche(0,E.m.x*.42),b=v1.set(...R9.bout).multiplyScalar(R9.e).applyQuaternion(R9.Q),P=v2.set(E.fx.x,E.fy.x,E.fz.x);if(R9.tire)M.add(v3.set(...R9.tire));P.lerp(v3.copy(M).sub(b),k);g.position.copy(P);g.quaternion.copy(R9.Q);g.scale.setScalar(max(.001,R9.e*E.fs.x));R9.P=(R9.P||V()).copy(P)
  if(R9.facon.libre){g.position.set(0,0,0);g.quaternion.identity();g.scale.setScalar(1)}
  const H=[A,B9],lib=[[E.lx.x,E.ly.x,E.lz.x],[E.qx.x,E.qy.x,E.qz.x]],tien=[E.tg.x,E.td.x];R9.ecart=[0,0]
  for(let i=0;i<2;i++){
   const pr=R9.prises[i],cible=v3.set(...lib[i]);if(pr&&tien[i]>.01){const c=v4.set(...pr.p).multiplyScalar(R9.e).applyQuaternion(R9.Q).add(P),o=creux[pr.axe?0:1],f=i?1:-1;v1.copy(o);v1.x*=f;v1.applyQuaternion(a.hands[i].garde9?.q||a.hands[i].b.fist.quaternion);c.sub(v1);cible.lerp(c,clamp(tien[i]))}
   if(R9.manH&&(R9.manH[3]||(i?1:-1)===heaume.cote)){const [x,y,z,deux]=R9.manH,f=i?1:-1;deux?cible.set(f*.46,min(1.18,y+heaume.bas+.16),-.16):(v1.copy(epaule[i]).sub(v4.set(x,y,z)).normalize(),cible.set(f*max(.47,f*(x+v1.x*.45)),y+v1.y*.45,z+v1.z*.45-.04))}
   const de=atteint(cible,i);if(tien[i]>.6)R9.manque=max(R9.manque,de);const m9=R9.main[i],L9=m9.distanceTo(cible),pas=(R9.d||1/60)*7.5;if(R9.main.la&&L9>pas)cible.lerpVectors(m9,cible,pas/L9);m9.copy(cible);H[i].lerp(cible,clamp(on))}R9.main.la=on>.02
  if(R9.cornet){const h=a.hands[0];v1.copy(creux[0]).applyQuaternion(h.garde9?.q||h.b.fist.quaternion).add(R9.main[0]);R9.cornet.position.set(v1.x,v1.y+.066,v1.z);R9.cornet.rotation.set(.16,.5,.10);R9.cornet.scale.setScalar(max(.001,1.12*clamp((on-.25)/.5)));R9.cornet.visible=on>.26}
  if(R9.fils){const c=bouche(.0,.01),d9=c.distanceTo(P),n=meal.bites>0&&meal.bites<3&&d9<.52&&R9.phase!=='fin'&&k<.97;R9.fils.visible=n;if(n){R9.fils.position.copy(P);v1.copy(c).sub(P).normalize();R9.fils.quaternion.setFromUnitVectors(up,v1);const s=clamp(1.5-d9*2.6,.25,1);R9.fils.scale.set(s,d9,s)}}
  if(R9.nappe){const [r,y]=R9.plat.liquide,n=R9.niveau;R9.nappe.visible=n>.03;R9.nappe.position.y=mix(-.045,y,n);const s=mix(.62,1,n);R9.nappe.scale.set(s,1,s);q1.copy(R9.Q).invert();e1.setFromQuaternion(q1);R9.nappe.rotation.set(clamp(e1.x,-.34,.34)*n,0,clamp(e1.z,-.3,.3)*n)}
  if(R9.fini&&R9.pieces[0]){R9.pieces[0].visible=false;const c=R9.plat.reste&&R9.pieces.at(-1);if(c&&!R9.projette)c.visible=true}
 }
 const X=V(),Y=V(),Z=V(),q9=new T.Quaternion()
 R9.poings=p=>{
  const tien=[E.tg.x,E.td.x];for(let i=0;i<2;i++){const m=p.hands[i],pr=R9.prises[i],f=m.f,k=clamp(tien[i])*clamp(E.on.x);let D=null,axe=true;if(pr&&k>.02){D=v1.set(...(pr.axe||pr.paume));if(!pr.fixe)D.applyQuaternion(R9.Q);axe=!!pr.axe}else if(R9.main9&&i===1&&R9.phase==='cuil'){D=v1.set(-1,0,0).applyEuler(e1.set(0,R9.main9[3],R9.main9[4]))}else if(R9.manH&&(R9.manH[3]||f===heaume.cote)){D=R9.manH[3]?v1.set(-f,.25,0):v1.set(R9.manH[0],R9.manH[1],R9.manH[2]).sub(m.hand.position);axe=false}else if(R9.pn?.[i]&&!R9.manH){D=v1.set(...(R9.pn[i].axe||R9.pn[i]));axe=!!R9.pn[i].axe}if(!D||m.perdu)continue
   Y.subVectors(m.elbow.position,m.hand.position).normalize();if(axe){const s=clamp(D.dot(Y),-.66,.66),c=sqrt(1-s*s);Z.copy(D).addScaledVector(Y,-D.dot(Y));if(Z.lengthSq()<1e-4)Z.set(-f,0,0);Z.normalize();X.copy(Z).multiplyScalar(-f*c).addScaledVector(Y,-f*s);Y.multiplyScalar(c).addScaledVector(Z,-s)}else{Z.copy(D).addScaledVector(Y,-D.dot(Y));if(Z.lengthSq()<1e-3)Z.set(0,0,1);Z.normalize();X.crossVectors(Y,Z)}
   Z.crossVectors(X,Y);q9.setFromRotationMatrix(m1.makeBasis(X,Y,Z));const w=pr&&tien[i]>.02?k:1,g=m.garde9;q9.slerp(m.b.fist.quaternion,1-w);m.b.fist.quaternion.copy(q9);if(g){(g.pris??=q9.clone()).slerp(q9,.35);m.b.fist.quaternion.copy(g.pris);g.q.copy(g.pris)}}
 }
 const etat27=()=>({P:V(),D:V(0,0,1),vers:V(0,0,-1),y:V(0,.45,.9),O:V(),Q:new T.Quaternion(),O1:V(),Q1:new T.Quaternion(),geste:'souple',plie:.8,paume:true,libre:false,la:false}),L27=[etat27(),etat27()],pole27=V()
 R9.paumes=(p,d)=>{
  const M=typeof mains27==='object'&&mains27.prendre?mains27:null,on=clamp(E.on.x);if(!M)return
  if(!p.mains27){if(on<.10||R9.rentre>0||!M.pret?.())return;if(!M.prendre(p))return;R9.gants=true;for(const q of L27)q.la=false}
  for(let i=0;i<2;i++){const m=p.hands[i],f=m.f,q=L27[i],pr=R9.prises[i],k=clamp((i?E.td.x:E.tg.x))*on;if(m.perdu)continue;let geste='souple',tient=false,vif27=16;q.libre=false;q.plie=.8
   if(pr&&k>.05&&R9.P){tient=true;q.P.set(...pr.p).multiplyScalar(R9.e).applyQuaternion(R9.Q).add(R9.P);q.D.set(...(pr.axe||pr.paume));if(!pr.fixe)q.D.applyQuaternion(R9.Q);q.D.normalize();q.paume=!pr.axe;geste=pr.geste||(!q.paume?'manche':q.D.y>.60?'plat':'panse');q.D.y>.60?q.vers.set(-f*.46,.05,-1):q.vers.set(-f*.12,.10,-1);vif27=mix(9,30,k)}
   else if(R9.main9&&i===1&&R9.phase==='cuil'){tient=true;q.P.set(R9.main9[0],R9.main9[1],R9.main9[2]);q.D.set(-1,0,0).applyEuler(e1.set(0,R9.main9[3],R9.main9[4]));q.paume=false;q.plie=.92;geste='manche';vif27=24}
   else if(R9.facon?.libre&&i===1&&on>.5){tient=true;q.P.copy(R9.main[1]);q.P.y+=.098;q.D.set(0,1,0);q.vers.set(-.42,.10,-1);q.paume=true;geste='plat';vif27=26}
   else if(R9.cornet&&i===0&&on>.3){tient=true;q.P.copy(R9.main[0]);q.P.y+=.05;q.D.set(0,1,.1);q.paume=false;geste='anse'}
   else if(R9.manH&&(R9.manH[3]||f===heaume.cote)){tient=true;q.paume=true;q.P.copy(R9.main[i]).add(v1.set(-f*.05,0,0));q.D.set(R9.manH[0]-R9.main[i].x,R9.manH[3]?-.05:R9.manH[1]-R9.main[i].y,R9.manH[2]-R9.main[i].z).normalize();q.vers.set(0,.55,-.83);geste='panse'}
   else if(R9.pn?.[i]&&!R9.manH){const w=R9.pn[i];tient=true;q.paume=!w.axe;q.P.copy(R9.main[i]);q.D.set(...(w.axe||w)).normalize();if(q.paume&&q.D.y>.6){q.P.y+=.03;q.vers.set(-f*.45,.06,-1);geste='coupe'}else{q.vers.set(-f*.2,-.30,-1);geste=w.axe?'manche':'ouvre'}}
   if(tient){q.geste=geste;pole27.set(f*.90,-.40,.18);M.chercher(epaule[i],pole27,f,q)}
   else{q.O.copy(R9.main.la?R9.main[i]:m.hand.position);v1.copy(m.hand.position);if(!R9.main.la)q.O.copy(v1);q.Q.copy(m.b.fist.quaternion)}
   if(!q.la){q.la=true;q.O1.copy(m.hand.position);q.Q1.copy(m.b.fist.quaternion)}
   const w=1-exp(-d*vif27);q.O1.lerp(q.O,w);q.Q1.slerp(q.Q,w);M.poser(p,i,q.O1,q.Q1,null,d);M.plier(p.mains27[i].m,geste,1-exp(-d*15))}
 }
 R9.corps=r=>{const k=clamp(E.on.x);for(const n of ['px','py','pz','rx','ry','rz','tx','ty','tz'])r[n]+=E[n].x*k}
 const e9={};let ruban=null
 R9.visage=p=>{
  const k=clamp(E.on.x*1.6);for(const n of traitsVifs)e9[n]=E[n].x*k
  if(neuve()){const F=p.fig,C=mines.zero,h=mines.humeur('calme');F.but='calme';R9.injecte=e=>{const w=1-exp(-(R9.pas||1/60)*15);for(const n in C)e[n]=((e9[n]??0)-w*h[n])/(1-w)}}
  else{masque.montrer(p,e9);iris(p,E.ox.x*k,E.oy.x*k);if(p.regard){const g=p.regard.uGait.value,c=clamp(max(e9.pg,e9.pd,.25*e9.pb));g.w=max(g.w,min(e9.pg,e9.pd)>.6||e9.pg>.6&&e9.pd>.6?c:min(.72,c))}}
  joues(p,E.gg.x*k,E.gd.x*k);const q=E.rouge.x*k,c=p.tete?.material.color;if(c&&!neuve())c.setRGB(1+.25*q,1-.42*q,1-.46*q);else if(p.fig?.u?.uPeau)p.fig.rougi=q
  if(R9.moustache){if(!ruban||ruban.userData.ton!==R9.moustache[0]){ruban?.removeFromParent();const M=new Mason(true);for(let i=-3;i<4;i++){const y=facePeau(i*.017,-.108-.0011*i*i,.006);M.ball(y[0]*tailleTete,(y[1]+0)*tailleTete+.1,y[2]*tailleTete,.026*R9.moustache[1],.015*R9.moustache[1],.017*R9.moustache[1],R9.moustache[0],0,9)}const m=M.build(p.face,{cast:false});m.userData.bare=true;m.userData.ton=R9.moustache[0];ruban=m}ruban.visible=true}else if(ruban)ruban.visible=false
 }
 R9.desservir=()=>{
  const p=a;if(R9.gants){mains27.lacher(p);R9.gants=false}masque.cacher(p);iris(p,0,0);joues(p,0,0);if(p.tete?.material.color)p.tete.material.color.setRGB(1,1,1);if(ruban)ruban.visible=false;for(const m of p.hands)if(m.garde9)m.garde9.pris=null
  for(const o of [R9.g,R9.cuil,R9.fils,R9.cornet,R9.projette?.m])if(o){o.removeFromParent();o.traverse(m=>m.geometry?.dispose())}rangerHeaume();miettes.vide();volutes.vide();R9.injecte=null;R9.k=null;R9.g=null;R9.cornet=null;R9.table=null;R9.repose=null;R9.posee=false;meal.prop=null;R9.manH=null;R9.rentre=0
 }
 R9.regard=()=>{if(!R9.P||!R9.k)return null;const F=a.face,q=v1.set(E.ox.x*.9,E.oy.x*.9,-1.4).applyEuler(F.rotation).add(F.position);a.body.localToWorld(q);return [q.x,q.y,q.z]}
 Object.assign(R9,{plats,facons,fins,carte,E,heaume,miettes,volutes,bouche,masque,peau:facePeau,epaule});return R9
})()
{
 const corps0=fight.corps;fight.corps=(p,d)=>{const o=corps0?.(p,d);if(p!==a||p.light||!repas9.k)return o;const r=o||pose9;if(!o)for(const k in r)r[k]=0;repas9.corps(r);return r}
 if(typeof tenir==='function'){const tenir0=tenir;tenir=(p,d)=>{tenir0(p,d);if(p===a&&repas9.k){repas9.poings(p);repas9.paumes(p,d||1/60)}}}
 if(typeof figure==='object'&&figure.vivre){const vivre0=figure.vivre,cible0=figure.cible;figure.vivre=(p,d)=>{if(p===a&&repas9.k&&p.fig?.masque){repas9.pas=d;repas9.visage(p);repas9.injecte?.(p.fig.e)}vivre0(p,d)};if(cible0)figure.cible=p=>p===a&&repas9.k?repas9.regard():cible0(p)}
 else listeners.push(name=>{if(name==='draw'&&repas9.k&&!R.software&&a.face.visible&&a.tete)repas9.visage(a)})
}
{
 const bar=doors.find(d=>d.id==='comptoir'),prix={jus:2,soupe:3,brochette:4}
 const servir9=(k,mot)=>{const n=folk.find(n=>n.id==='ondine'),q='Ondine, tavernière';if(purse.coins<prix[k]){speak(q,k==='jus'?'Reviens avec deux pièces. Le jus attendra.':'Il te manque '+plural(prix[k]-purse.coins)+'. La marmite attendra.',[['Entendu',hush]],n);return}purse.coins-=prix[k];savePurse();hudKey='';a.cheerful=6;coinSound();speak(q,mot,[[k==='jus'?'Santé !':'À table',()=>eat(k)]],n)}
 if(bar)bar.open=()=>{const n=folk.find(n=>n.id==='ondine'),q='Ondine, tavernière';speak(q,'Qu’est-ce que je te sers, champion ?',[
  ['Une rumeur',()=>{const [text,to]=rumor();speak(q,text,to?[['J’y vais',()=>{leaveRoom();pendingGoal=to}],['Plus tard',hush]]:[['Santé !',hush]],n)}],
  ['Un jus de pomme · '+prix.jus,()=>servir9('jus','Pressé de ce matin. À ta santé !')],
  ['Manger un morceau',()=>speak(q,'La marmite chante et la braise est rouge. Tu prends quoi ?',[['Soupe du jour · '+prix.soupe,()=>servir9('soupe','Attention, elle est brûlante. Je l’aurai dit.')],['Brochette · '+prix.brochette,()=>servir9('brochette','Quatre morceaux sur une lame. Tu connais.')]],n)]],n)}
}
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
  const e=A.lot[0],t0=performance.now();if(t0-e.t<(presse?2500:4e3)&&!e.P.every(p=>p.isReady())){A.attend=true;return false}
  for(const p of e.P)p.getUniforms();const dt=performance.now()-t0;A.souffle=dt>9?min(360,A.souffle*1.35+dt*.4):max(44,A.souffle*.96);if(!presse)A.pire=max(A.pire||0,dt)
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
 A.recense=(racine=world)=>{const L=[];if(racine===world||racine===town)separe();racine.traverse(o=>{if(manque(o))L.push(o)});if(racine===world)for(let i=0;i<A.figurants.length;i++){let o=A.figurants[i];if(typeof o==='function'){try{o=o()}catch(e){o=null}A.figurants[i]=o}if(o)o.traverse(q=>{if(manque(q))L.push(q)})}A.file=L;if(racine===world&&(roam.active||A.voile))A.trier();return L.length}
 A.tour=(ms,octets,compile,neufs,loin=9)=>{
  const de=performance.now();if(!compile&&de<A.repos)return A.file.length
  let reste=octets,rien=true,neuves=0;A.attend=false
  const presse=compile===2||A.presse,libre=!!compile&&(!annonce||presse||de-A.lourd>A.souffle)&&(!annonce||lireLot(de,ms,presse)),lus=performance.now()
  for(let i=0;i<A.file.length;){
   const o=A.file[i],q=manque(o);if(!q){A.file.splice(i,1);continue}
   if(neufs&&!q.neuf&&!q.ombre||loin<9&&rang15(o)>loin){i++;continue}
   if(q.ombre&&R.shadowMap.autoUpdate===false&&typeof stage==='object'&&stage){i++;if(i>40)break;continue}
   if((q.neuf||q.ombre)&&!compile||q.octets>reste&&(reste<octets||!compile&&q.octets>12e5)){i++;if(i>40)break;continue}
   if(annonce&&(q.neuf||q.ombre)){
    if(!libre){A.attend=true;i++;if(i>60)break;continue}
    const {S,cle,e}=suivi(o,q);if(!e?.lu){A.attend=true;i++;if(!e&&neuves<(presse?A.lots21:6)&&performance.now()-lus<ms){const n={t:performance.now(),P:annoncer(o,q.neuf,q.ombre),lu:false};S.set(cle(),n);A.lot.push(n);A.neuves+=n.P.length;A.lourd=performance.now();neuves++;rien=false}if(i>120)break;continue}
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
 A.fermer22=()=>{A.porte22=true;A.debut22=0;town.visible=false;say('On ouvre la porte de la ville…',6)}
 A.ouvrir22=()=>{if(!A.porte22)return;A.porte22=false;town.visible=roam.active;seen='';if(roam.active&&!roomNow&&hypot(here.x,here.z)<21){say('La porte de la ville est ouverte',2.4);foley(170,60,.5,.16);foley(620,240,.7,.07)}}
 let ouvrira26=false;const antichambre22=()=>{
  if(!roam.active||roomNow||hypot(here.x,here.z)>21){A.ouvrir22();return}
  const de=performance.now();if(!A.debut22){A.debut22=de;if(typeof fete12==='object')fete12.tenir?.();if(typeof congeres12==='object')congeres12.commencer?.();commeOuverte22(()=>A.recense())}
  const dure22=de-A.debut22,ms=here.z>12||dure22>8e3?11:6,fini=commeOuverte22(()=>{
   if(dure22>2e4){effacer21();return true}
   if(A.travaux.length&&A.reste()){A.prise=A.appele=null;A.avancer(ms);if(!A.reste())A.recense();else A.tour(3,4e5,1,true);if(!A.lot.length&&!tas14.vient()&&typeof ombres14==='object')ombres14.avance?.();A.attente='travaux';return false}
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
 R.render=function(s,c){
  if(s!==world){rend.call(R,s,c);return}
  if(c===camera&&!R.getRenderTarget()){if(absents.size)paraitre21();if(A.voile){A.vues22++;A.vue22=performance.now();A.noir=true;return}if(A.porte22){A.rendre();antichambre22()}else if(A.file.length)A.pendant();else A.rendre();A.peintes22++}
  dormir(true);eclairer(()=>rend.call(R,s,c));dormir(false);if(ouvrira26){ouvrira26=false;A.ouvrir22()}
 }
 listeners.push((name,e)=>{if(name==='town')b.root.traverse(o=>{if(!o.isLight){if(e.open)o.layers.disable(0);else o.layers.enable(0)}})})
 let doigt15=-1e9;document.addEventListener?.('pointerdown',()=>{doigt15=performance.now()},{capture:true,passive:true})
 const arret=()=>veiled||paused,entracte=()=>ended&&!stage&&t-fini>1.6;let dernier=0,fini=0,remis=true
 let neuve21=0,sans26=null
 A.pendant=()=>{
  const occupe=A.rendre();if(!coulisses.pret)return;const now=performance.now()
  if(arret()){A.tour(veiled?45:8,4e6,veiled?2:1);dernier=now}
  else if(entracte()&&now-dernier>240){dernier=now;A.tour(6,1e6,1)}
  else if(!occupe&&stage)A.tour(1.5,6e5,1)
  else if(absents.size){if(now-dernier>60){dernier=now;A.tour(4,6e5,1)}}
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
 const geste15=()=>max(doigt15,typeof manette==='object'&&manette.vive||0),calme15=()=>!!sheet||t-debout>1.2&&!pastime&&!speech&&performance.now()-geste15()>1200,longs15=/^(dehors|finesses|tas)$/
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
 let attendus=false;const arriver=()=>{attendus=false;const L=[];for(const p of fighters)if(p!==a&&!p.absent){A.recense(p.root);L.push(...A.file)}A.file=L}
 listeners.push(name=>{if(name==='round'){attendus=true;if(bot&&!roam.active)choisir22('duel')}if(name==='draw'){if(attendus&&stage?.t>.12)arriver();if(roam.active&&(a.v>.4||a.ride?.v>.4))debout=t;if(A.travaux.length){pair26++;if(veiled||A.travaux.some(permis)&&A.place(A))A.avancer(veiled?60:stage?4:roam.active||ended?2:1)}}if(name==='sols')A.recense();if(name==='town'&&builtTown)fixer();if(name==='end')fini=t;if(['round','town','room','meuble','ready'].includes(name))remis=true})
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
  if(!roomNow&&!roam.active)choisir22('ville');W?.ouvrir(roomNow?'de '+roomNow.k:roam.active?'de la ville':builtTown?'de l’arène':'de l’arène, ville à bâtir');setTimeout(entrer,!roam.active&&!builtTown?50:230)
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
 P.choix={auto:['Automatique','Soixante images par seconde d’abord : le jeu allège l’image tout seul, juste ce qu’il faut pour ta tablette.',{de:0,bas:5,trente:2}],
  beau:['Plus beau','L’image la plus fine que ta tablette tienne à soixante images par seconde. Elle ne descend jamais loin, même au plus fort du combat.',{de:0,bas:nettete.on?5:4,trente:1,fond:nettete.on?4:3}],
  fluide:['Plus fluide','Le mouvement avant tout : l’image est un peu moins fine, le jeu répond mieux et la batterie dure plus longtemps.',{de:1,bas:5,trente:3}]}
 let i=0,n=0,k=0,repos=0,sage=0,attente=0,avant=null,depuis=0,vain=0,essai=null,echecs=0,ecoute=0,saut=0,creux=0,suspect=0,sur=0,calme=0,vient=0,curieux=0,graces=0,lents=0;const inutile={}
 const regle=()=>(P.choix[P.mode]||P.choix.auto)[2],fond=(R9,T)=>{const b=T>25?R9.fond??R9.bas:R9.bas;return P.lieu==='salle'?min(b,max(R9.de,2)):b},vider=()=>{i=n=k=0}
 const oublier=()=>{cartes.length=0;vider();repos=sage=attente=vain=echecs=calme=vient=0;essai=avant=null}
 P.neuf=()=>{oublier();ecoute=sur=saut=suspect=0;P.beat=0;P.demi=P.tete=false}
 const bride=()=>P.beat>25
 P.cible=()=>bride()||P.demi?33.3:16.7
 P.leste=l=>P.mode==='beau'?l||P.tete?1:0:P.tete?2:P.crans[l][1]
 P.alleger=()=>{const l=P.leste(P.level);if(l!==P.leger||!P.regle){P.leger=l;P.regle=true;for(const f of P.selon)f(l)}}
 const changer=(l,demi=P.demi)=>{const autre=l!==P.level||demi!==P.demi;P.demi=demi;vider();sage=depuis=0;repos=260;if(autre)refine(l);else P.alleger()}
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
 P.outil=()=>({vues,loi:P.loi})
 P.prevoir=(G,T,de,bas,c=P.carte())=>{if(!c)return -1;const p=max(1,c.u-c.o),loi=!!P.sait();let l=de;for(;l<bas;l++){const q=loi?max(.5,p+c.u*(P.rapport(l)-1)):p*P.rapport(l);if(q<=G&&c.o+q<=T)break}return l}
 let demandee=0;const interroger=()=>{if(!demandee||horloge-demandee>4e3)demandee=horloge;if(horloge-demandee<1600){P.presse=3;return true}demandee=0;return false}
 const juger=()=>{
  if(ecoute)return true
  const R9=regle(),T=P.cible(),bas=fond(R9,T)
  if(avant?.l!==undefined){
   const e=avant,c=T<25?P.carte():null,rendre=()=>{avant=null;inutile[e.tete?'tete':P.lieu]=heure()+12e4;vain=0;if(e.tete)P.tete=false;changer(e.l);calme=8;return true};if(!c&&depuis<3){P.presse=max(P.presse,1);return true}
   if(c&&!e.tete&&!(e.part>.06)&&c.u>e.u-.15*e.p)return rendre()
   if(c&&(c.u-c.o>.6*T||c.u>T)&&(e.tete||P.level<bas))avant=null;else{if(depuis<4.2)return true;const w=lire(4000);if(e.part&&w.part>.02&&w.part>.72*e.part&&!(e.m&&w.moyen<e.m*.96))return rendre();avant=null}}
  const v=lire(420),c=lire(800),l=lire(2300),L=lire(4800)
  const q=v.n>=7&&v.rates>2&&(v.part>.32||v.moyen>1.3*T)?v:c.plein&&c.part>(essai?.05:.14)?c:l.plein&&l.part>.05?l:L.plein&&L.part>.022?L:null,tete=!P.tete&&!R9.tot&&l.tetes>2&&l.tetes>.05*(l.n+l.tetes)
  if(!q&&!tete)return false
  if(!bride()&&!P.demi&&P.passe.vu&&sur<=0&&auPas()){if(n>9){ecoute=2;creux=0;vider()}return true}
  if(essai){const e=essai;essai=null;attente=min(900,60*3**echecs++);P.tete=!!e.tete;changer(e.level,!!e.demi);return true}
  if(tete&&!q){P.tete=true;changer(P.level);return true}
  if(calme>0)return true
  const c9=T<25?P.carte():null
  if(c9)demandee=0;else if(q&&T<25&&P.chrono&&interroger())return true
  if(c9&&q){const p=c9.u-c9.o,fort=p>.6*T||c9.u>T,w=lire(4800),part=w.n>50?w.part:q.part,m9=w.n>50?w.moyen:q.moyen
   const deborde=c9.u>.92*T&&q.part>.05
   if(!P.demi&&P.passe.vu&&heure()<(inutile[P.lieu]||0)&&c9.u>1.25*T&&l.plein&&l.moyen>1.75*T&&l.part>.9){vain=0;attente=max(attente,20);changer(R9.trente,true);return true}
   if(p<.46*T&&c9.u<.85*T||P.level<bas&&(heure()<(inutile[P.lieu]||0)||!deborde&&P.rapport(bas)>.85)){vain=0;if(!P.tete&&heure()>=(inutile.tete||0)){const e={l:P.level,p,u:c9.u,part,m:m9,tete:true};P.tete=true;changer(P.level);avant=e}else calme=15;return true}
   if(P.level<bas){const e={l:P.level,p,u:c9.u,part,m:m9};attente=max(attente,20);vain=0
    if(fort){const n=(chutes[P.lieu]?.n||0)+1;chutes[P.lieu]={l:P.level,n,h:heure()+9e4*n}}
    changer(fort?max(P.level+1,P.prevoir(.7*T,.98*T,P.level+1,bas,c9)):P.level+1);avant=e;return true}}
  const m=max(q.moyen,1.06*T);if(avant&&depuis<15&&m>avant.m*.95&&q.part>avant.part*.6)vain++;else{vain=0;P.sien=P.level}avant=null
  if(!P.passe.vu&&vain&&auPas()){P.beat=33.3;vain=0;changer(R9.de);return true}
  if(!P.tete&&!R9.tot&&(vain||tete)){P.tete=true;changer(P.level);avant={m,part:q.part};vain=0;return true}
  if(P.level<bas&&!vain){attente=max(attente,20);changer(P.viser(m,T,bas));avant={m,part:q.part};return true}
  if(T<25&&P.passe.vu&&(R9.tot||m>26)){if(!R9.tot&&!(L.plein&&L.moyen>1.4*T)){calme=L.plein?2:.4;return true}const d=vain?R9.de:R9.trente;vain=0;attente=max(attente,8);changer(d,true);return true}
  if(vain){vain=0;calme=40;attente=max(attente,60);changer(max(R9.de,min(P.level,P.sien)));return true}
  calme=12;return true}
 P.haut=lieu=>{const de=regle().de,f=chutes[lieu];return f&&heure()<f.h?max(de,f.l+1):de}
 P.rafraichir=(oser=true)=>{const R9=regle();if(P.demi||bride()||P.level<=R9.de)return;const haut=P.haut(P.lieu),v=vues[P.lieu]?.[P.level],c=v&&v.n>3&&heure()-v.h<12e4?{o:min(3,v.p/2),u:v.p}:null;let l=c?P.prevoir(9.5,14.5,min(P.level,haut),P.level,c):P.level;if(oser&&l===P.level&&haut<l&&!P.lire2(P.lieu))l=max(haut,l-2);if(l<P.level){essai={level:P.level,tete:P.tete};changer(l)}}
 const monter=()=>{
  const R9=regle()
  if(essai){const c=P.cible()<25?P.carte():null;if(sage>(c&&c.u-c.o<.6*P.cible()?1.6:5)){essai=null;echecs=max(0,echecs-1);sage=0}return}
  if(P.demi&&!bride()&&P.passe.vu&&P.chrono&&attente<=0){const c=P.carte(),b=fond(R9,16.7);if(!c){P.presse=max(P.presse,1);if(sage<12)return}else if(sage>3&&P.script<12){const p=max(1,c.u-c.o),va=l=>{const q=P.sait()?max(.5,p+c.u*(P.rapport(l)-1)):p*P.rapport(l);return q<=12.4&&c.o+q<=15.2};let l=min(P.level+1,b);while(l<b&&!va(l))l++;if(va(l)){essai={level:P.level,demi:true,tete:P.tete};changer(l,false);return}}}
  if(P.occupe?.())return
  const c9=P.demi||P.cible()>25?null:P.carte()
  if(c9&&P.level>R9.de){const haut=P.haut(P.lieu),l=P.prevoir(9.5,14.5,min(P.level,haut),P.level,c9)
   if(l<P.level){if(sage>1.6&&(attente<=0||l<P.level-1)){essai={level:P.level,tete:P.tete};changer(l)}return}
   if(P.level>haut&&sage>5&&!P.lire2(P.lieu)&&heure()>curieux){curieux=heure()+9e4;essai={level:P.level,tete:P.tete};changer(max(haut,P.level-2));return}
   attente=max(attente,20);return}
  if(attente>0||sage<12)return
  if(P.demi){essai={level:P.level,demi:true,tete:P.tete};changer(min(fond(R9,16.7),P.level+1),false)}
  else if(P.level>R9.de){essai={level:P.level,tete:P.tete};changer(P.level-1)}
  else if(P.tete){essai={level:P.level,tete:true};P.tete=false;changer(P.level)}}
 P.noter=d=>{
  P.compter?.(d)
  if(bride()&&d<25){if(++suspect>4){P.beat=0;suspect=0;sur=20;vider()}return}
  suspect=0;attente=max(0,attente-d/1000);sur=max(0,sur-d/1000);calme=max(0,calme-d/1000)
  horloge+=d;depuis+=d/1000;const h=vient;vient=0;if(repos>0){repos-=d;return}
  if(P.cause!==2&&P.cause!==3&&P.cause!==5)graces=max(0,graces-.08);else if(graces<4&&P.cible()<25){const c=P.carte();if(!c||c.u<.92*P.cible()){graces++;P.graciees=(P.graciees||0)+1;return}}
  const T9=P.cible(),calcul=h>.75*T9&&d>1.36*T9;
  if(calcul&&P.tete&&lents<150){lents++;return}if(!calcul)lents=max(0,lents-.5)
  D[i]=!P.tete&&calcul?-d:d;i=(i+1)%N;n=min(N,n+1);if(++k<4)return;k=0
  if(juger())return
  const v=lire(1200),T=P.cible();if(!v.plein)return
  if(v.part<.025&&v.moyen<1.12*T)sage+=v.moyen*4/1000;else sage=max(0,sage-v.moyen*8/1000)
  monter()}
 P.ici=()=>typeof roam==='object'&&roam?.active?typeof roomNow!=='undefined'&&roomNow?'salle':'ville':'duel'
 P.aller=l=>{P.lieux[P.lieu]=P.level;const de=regle().de,su=P.lieux[l];P.lieu=l;const c=l==='salle'?P.haut(l):max(de,su??P.level);oublier();repos=900;P.last=0;if(P.demi||c!==P.level||P.tete){P.demi=P.tete=false;refine(c)}P.rafraichir(false)}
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
    saut=0;P.last=0;if(!--ecoute){P.beat=33.3;P.entendu[1]++;vain=0;avant=null;const R9=regle();if(P.level>R9.de)changer(R9.de)}return false}
   if(++creux>4){creux=0;saut=1;vue=now;return true}}
  if(P.demi&&now-vue<26)return true
  if(!P.demi&&vue&&now-vue<10&&now>=vue)return true
  vue=now;return false}
 P.passe.vu=false;P.entendu=[0,0];P.minuterie=0
 P.frein=false
 P.fin=ms=>{vient=P.der=ms;P.script=P.script?mix(P.script,ms,.05):ms;P.calcul?.(ms);P.suite?.()}
 P.choisir=mode=>{P.mode=Object.hasOwn(P.choix,mode)?mode:'auto';const R9=regle(),b=P.beat;P.neuf();P.beat=b;P.lieux={};for(const k in inutile)delete inutile[k];for(const k in chutes)delete chutes[k];for(const k in vues)delete vues[k];curieux=0;P.level=mode==='beau'?R9.de:min(max(P.level,R9.de),R9.bas);refine(P.level)}
}
if(!R.software){
 pace.occupe=()=>!roam.active&&!ended&&!stage
 listeners.push(name=>{if(name==='round'&&!roam.active&&coulisses.pret&&pace.lieu==='duel')pace.rafraichir()})
 listeners.push(name=>{if(name!=='draw')return;pace.dessine();const now=globalThis.performance?.now?.();if(!coulisses.pret||veiled)pace.last=0;else if(now)keepPace(now)})
}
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
 if(typeof partie==='object'&&partie.communs)for(const k of ['fluidite','mesure14','ips14'])partie.communs.add(k)
 const lue=()=>{const su=keep.get('finesse',null);return su&&su.v===14&&su.m===pace.mode&&su.e===pace.ecran()&&su.l&&typeof su.l==='object'?su:null},de=()=>pace.choix[pace.mode][2].de
 {const su=lue(),R9=pace.choix[pace.mode][2];if(su?.loi&&su.loi.F>=0&&su.loi.K>=0)pace.loi=su.loi;if(su)for(const k of ['duel','ville','salle'])if(pace.steps[su.l[k]]!==undefined)pace.lieux[k]=min(R9.bas,su.l[k])
  pace.sue=!!su&&!su.d&&!su.b&&Date.now()-(+su.t||0)<216e5&&!(pace.lieux.duel>R9.de);const l=pace.lieux.duel??de();if(l>0)refine(l);else pace.alleger()}
 pace.retenir=()=>{if(coulisses.pret)keep.set('finesse',{v:14,t:Date.now(),m:pace.mode,e:pace.ecran(),l:{...pace.lieux,[pace.lieu]:pace.level},loi:pace.loi,d:pace.demi?1:0,b:pace.beat>25||pace.frein?1:0})}
 pace.essayer=fini=>{
  const R9=pace.choix[pace.mode][2],depart=R9.de;let n=0,s=0,der=0,avant=0,tours=0,fine=null;if(pace.level!==depart)refine(depart)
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
 P.compter=d=>{
  const m=cours[la()]??={n:0,t:0,r:0,g:0,p:0,s:0,k:0,w:0,x:0,u:0,v:0,y:0,a:0,b:0,e:0,B:P.ramasses||0},e=typeof page14==='object'&&!!page14.ecrite,h=P.der||0;if(e){page14.ecrite=false;m.e++}P.cause=d>22.7&&P.accuser?.(d,h)||0;P.der=0;m.n++;m.t+=d;if(d>22.7){m.r++;if(h>9)m.a++;else if(e)m.b++;(m.q??=[0,0,0,0,0,0,0])[P.cause]++}if(d>45){m.g++;(m.G??=[0,0,0,0,0,0,0])[P.cause]++}m.p=max(m.p,d);if(m.t>9e4)P.relever()
  if(vif){vn++;vt+=d;if(vt>500){const v=round(1000*vn/vt),sur=P.beat>25?30:60;vif.textContent=v+' / '+sur;vif.className=v>sur*.93?'':v>sur*.73?'moyen':'bas';vn=vt=0}}}
 P.calcul=ms=>{const m=cours[la()];if(m){m.s+=ms;m.k++}}
 const systeme14=()=>{try{const S=[[26,'Error',Error.isError],[18.4,'It',globalThis.Iterator?.prototype?.map],[18.2,'Try',Promise.try],[17.4,'Res',Promise.withResolvers],[17,'Can',globalThis.URL?.canParse],[16.4,'Arr',Array.fromAsync]];return S.find(s=>s[2])?.[0]||16}catch{return 0}}
 P.releves=()=>{const L=keep.get('mesure14',null);return Array.isArray(L?.k)?L.k:[]}
 P.relever=()=>{
  const K=P.releves().slice();let neuf=false
  for(const l in cours){const m=cours[l];if(m.t<4000)continue;delete cours[l];neuf=true
   K.push({j:Date.now(),l,s:round(m.t/1000),i:+(1000*m.n/m.t).toFixed(1),r:+(100*m.r/m.n).toFixed(1),g:m.g,p:round(m.p),c:+(m.s/max(1,m.k)).toFixed(1),n:P.level,a:P.tete?1:0,d:P.demi?1:0,b:+P.beat.toFixed(1),t:P.touchee?1:0,x:P.relais.utile?1:0,w:m.x?+(m.w/m.x).toFixed(1):0,u:m.v?+(m.u/m.v).toFixed(1):0,y:m.v?+(m.y/m.v).toFixed(1):0,z:P.frein?1:0,o:[...P.entendu,P.minuterie],j9:typeof aisance==='object'?[aisance.file?.length||0,aisance.travaux?.length||0]:0,h:Object.entries(P.outil().vues[l]||{}).map(([c,q])=>[+c,+q.p.toFixed(1)]),f:[round(100*m.a/max(1,m.r)),round(100*m.b/max(1,m.r)),round(100*m.e/m.n)],q:m.q||0,Q:m.G||0,B:(P.ramasses||0)-(m.B||0)})}
  if(neuf)keep.set('mesure14',{v:1,loi:P.loi,e:P.ecran(),q:systeme14(),m:P.mode,o:typeof ombre14==='object'&&ombre14.on?1:0,er:journal15.map(q=>[q.s,q.n]),k:K.slice(-24)})}
 listeners.push(name=>{if(name==='end'||name==='town'||name==='room')P.relever()})
 document.addEventListener?.('visibilitychange',()=>{if(document.hidden)P.relever()})
 if(typeof MessageChannel==='function'&&typeof performance==='object'){
  const g=R.getContext?.(),C=new MessageChannel();let rang=0,parti=0,borne=null,pose=0,ordres=0,tours=0
  P.borner=()=>{if(borne||!g?.fenceSync||g.isContextLost())return;borne=g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0);g.flush();pose=performance.now();ordres=tours=0;C.port2.postMessage(0)}
  P.guet=()=>{if(!borne)return;if(g.isContextLost()){borne=null;return}const fini=g.getSyncParameter(borne,g.SYNC_STATUS)===g.SIGNALED,e=performance.now()-pose;ordres||=max(.1,e);if(!fini)return
   g.deleteSync(borne);borne=null;if(e>400)return;P.tenir(ordres,e);const m=cours[la()];if(m){m.u+=e;m.y+=ordres;m.v++}}
  P.suite=()=>{if(++rang%3===0&&!parti){parti=performance.now();C.port2.postMessage(0)}if(rang%24===7||P.presse>0&&rang%5===2)P.borner()}
  C.port1.onmessage=()=>{if(parti){const e=performance.now()-parti,m=cours[la()];parti=0;if(m&&e<400){m.w+=e;m.x++}}P.guet();if(borne&&tours++<80&&performance.now()-pose<11)C.port2.postMessage(0)}
  const Q={fin:0,libre:0,vu:0,carte:0,mure:0,borne:null,arme:false},D9=new MessageChannel(),AT=20,armer=ms=>{if(!Q.arme){Q.arme=true;setTimeout(garde,ms)}}
  D9.port1.onmessage=()=>{if(!Q.libre)Q.libre=max(.1,performance.now()-Q.fin)}
  function garde(){
   Q.arme=false;const e=performance.now()-Q.fin;if(!Q.fin||e>400||paused)return
   if(e<AT-2){armer(AT-e);return}
   const premier=!Q.vu;if(premier)Q.vu=e
   if(Q.borne&&Q.carte<=0){if(g.isContextLost()){Q.borne=null;return}const fini=g.getSyncParameter(Q.borne,g.SYNC_STATUS)===g.SIGNALED;Q.carte=fini?premier?.1:e:-1;if(!fini)armer(4)}}
  const suite=P.suite;P.suite=()=>{suite();if(Q.borne)g.deleteSync(Q.borne);Q.borne=g?.fenceSync&&!g.isContextLost()?g.fenceSync(g.SYNC_GPU_COMMANDS_COMPLETE,0):null;Q.libre=Q.vu=Q.carte=0;Q.fin=performance.now();D9.port2.postMessage(0);armer(AT)}
  P.pouls=Q;P.accuser=(d,h)=>{
   if(!Q.fin||d>400)return 6;if(h>14||h>.5*d)return 1
   if(!Q.libre||Q.libre>max(9,.42*d))return 2
   if(d>h+AT+16&&(!Q.vu||Q.vu>AT+14))return 3
   if(Q.carte<0||Q.carte>.5*d)return 4
   if(d<40){const c=P.carte();if(c&&c.u>.8*P.cible())return 4}
   return Q.vu?5:0}
  P.ramasses=0;P.ramasse=-1e9;if(typeof FinalizationRegistry==='function'){const L=new FinalizationRegistry(()=>{P.ramasses++;P.ramasse=performance.now();P.balayee?.();temoin()}),temoin=()=>L.register({n:P.ramasses},0);P.registre=L;temoin()}
 }
 P.sonder=()=>{const T=[];let der=0,n=0;const pas=()=>{const h=performance.now();if(n>11)T.push(h-der);der=h;if(++n<23)setTimeout(pas,0);else{T.sort((x,y)=>x-y);P.minuterie=round(T[T.length>>1]);P.frein=P.minuterie>20}};setTimeout(pas,0)}
 P.conseil=()=>globalThis.navigator?.userActivation?.hasBeenActive===false?P.beat>25?'toucher':'':P.beat>25?P.frein?'eco':'batterie':P.frein?'chaud':''
 const tel19=min(globalThis.screen?.width||1e3,globalThis.screen?.height||1e3)<500,ordi19=!(globalThis.navigator?.maxTouchPoints>0)
 const conseils=tel19?{eco:'Ton téléphone économise sa batterie : il limite les jeux à trente images par seconde. Pour en avoir soixante : Réglages, Batterie, puis coupe « Mode économie d’énergie ».',chaud:'Ton téléphone a chaud et ralentit de lui-même. Quelques minutes de repos, et le jeu retrouve ses soixante images.',
  toucher:'Touche l’écran une fois avec le doigt : ton téléphone ne donne que trente images par seconde à un jeu qu’il n’a pas encore senti.',batterie:'En ce moment, ton téléphone limite l’écran à trente images par seconde : c’est son mode économie d’énergie, ou il a trop chaud. Réglages, puis Batterie.'}
  :ordi19?{eco:'Ton ordinateur économise sa batterie et limite les jeux à trente images par seconde. Branche-le pour en avoir soixante.',chaud:'Ton ordinateur ralentit de lui-même : il a chaud, ou il est sur batterie. Branche-le, et le jeu retrouve ses soixante images.',
  toucher:'Clique une fois dans le jeu : le navigateur ne donne que trente images par seconde à une page que personne n’a touchée.',batterie:'En ce moment, ton ordinateur limite l’écran à trente images par seconde. Branche-le pour en avoir soixante.'}
  :{eco:'Ta tablette économise sa batterie : elle limite les jeux à trente images par seconde. Pour en avoir soixante : Réglages de la tablette, Batterie, puis coupe « Mode économie d’énergie ».',chaud:'Ta tablette a chaud et ralentit d’elle-même. Quelques minutes de repos, et le jeu retrouve ses soixante images.',
  toucher:'Touche l’écran une fois avec le doigt : ta tablette ne donne que trente images par seconde à un jeu qu’elle n’a pas encore senti.',batterie:'En ce moment, ta tablette limite l’écran à trente images par seconde : c’est son mode économie d’énergie, ou elle a trop chaud. Réglages de la tablette, puis Batterie.'}
 const courts={eco:ordi19?'Trente images par seconde : branche ton ordinateur.':'Trente images par seconde : coupe l’économie d’énergie '+(tel19?'du téléphone.':'de la tablette.'),chaud:tel19?'Ton téléphone a chaud : il ralentit un peu.':ordi19?'Ton ordinateur a chaud : il ralentit un peu.':'Ta tablette a chaud : elle ralentit un peu.',toucher:'Touche l’écran une fois : le jeu devient fluide.',batterie:ordi19?'Trente images par seconde : branche ton ordinateur.':'Trente images par seconde : économie d’énergie, ou appareil trop chaud.'}
 if(dom){
  P.montrer=on=>{if(!on){vif?.remove();vif=null;return}if(vif)return;vif=make('div','','');vif.id='ips14';vif.setAttribute?.('aria-hidden','true');document.body.append(vif);vn=vt=0}
  P.montrer(keep.get('ips14',false)===true)
  let mot=null,dit='',quand=0,fin=0,tour=0
  const poser=mots9=>{const texte=mots9.replace(/ ([!?;:»])/g,'\u00a0$1'),ou=$('#menu')?.open?$('#menu'):document.body;if(!mot){mot=make('div','toucher14','');mot.setAttribute?.('role','status')}if(mot.textContent!==texte)mot.textContent=texte;if(mot.parentNode!==ou)ou.append(mot)}
  const veiller=()=>{
   const vierge=globalThis.navigator?.userActivation?.hasBeenActive===false
   if(vierge&&typeof manette==='object'&&manette.actif)poser(P.beat>25?'Touche l’écran une fois avec le doigt : le jeu passe à soixante images par seconde':'Touche l’écran une fois avec le doigt : le son se réveille')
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
   o.inter?o.el2('section','confort',o.el2('div','choix',o.inter('Compteur d’images','Le nombre d’images par seconde, dans un coin',montre,()=>{keep.set('ips14',!montre);P.montrer?.(!montre)}),typeof accrocs26==='object'&&o.geste?accrocs26.geste(o):null)):null)
 })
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
 function incorporer(o,quoi){
  const g=o.g;let m=null;g.traverse(x=>{if(!m&&x.isMesh&&x.geometry.attributes.position.count>12)m=x});if(!m)return o
  m1.identity();for(let x=m;x&&x!==g;x=x.parent){x.updateMatrix();m1.premultiply(x.matrix)}
  const f=coque(m.geometry,m1,quoi==='bas'),[kg,roule]=lourds10[quoi]||lourds10.plaque;Object.assign(o,{f,quoi,m:kg,im:1/kg,ii:inertie(kg,f.h),roule,R:new Float32Array(9),calme:0,ne:t,sol:0,bruit:-9,vieuxP:null});matrice(o);return o
 }
 D.incorporer=incorporer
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
 {const eclat0=burst;burst=(p,h,kind,y=1.26)=>{if(kind!=='blood'||!gore||!fumees.grain||!S.on)return eclat0(p,h,kind,y);gicler10(p.x+.36*sin(h),(p.floor||0)+y,p.z+.36*cos(h),h,{n:13});foley(620,170,.08,.1)}}
 const NJ=5,NP=42,NS=7,Jv=NJ*NP*7*NS,geoJ=new T.BufferGeometry(),posJ=new Float32Array(Jv*3),norJ=new Float32Array(Jv*3),idxJ=new Uint16Array(NJ*NP*7*(NS-1)*6);geoJ.setAttribute('position',new T.BufferAttribute(posJ,3).setUsage(T.DynamicDrawUsage));geoJ.setAttribute('normal',new T.BufferAttribute(norJ,3).setUsage(T.DynamicDrawUsage));geoJ.setIndex(new T.BufferAttribute(idxJ,1).setUsage(T.DynamicDrawUsage));geoJ.setDrawRange(0,0)
 const matJ=new T.MeshPhongMaterial({color:0xcf1a25,emissive:0x2c0003,specular:0xffe8e4,shininess:120,transparent:true})
 matJ.onBeforeCompile=s=>{
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW10;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW10=position;')
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW10;'+S.glslBruit)
   .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
   {float f=abs(dot(normal,normalize(vViewPosition))),n=brun10(vW10*52.)*.62+brun10(vW10*131.)*.38;if(f<.06+.52*n*n+.10*n)discard;
    float e=smoothstep(.12,.85,f-.25*n);diffuseColor.rgb=mix(vec3(.66,.030,.036),vec3(.34,.004,.010),e*.75+.25*n);diffuseColor.a=mix(.58,.96,e);normal=normalize(normal+.38*(vec3(brun10(vW10*70.+3.),brun10(vW10*70.+9.),.5)-.5));}`)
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
   foley(900,120,.24,.34);foley(300,90,.3,.2)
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
  nuage(p,.7);foley(280,80,.16,.26);tone(110,52,.2,'triangle',.16);A.annonce=0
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
  tone(260,62,.44,'triangle',.17);foley(420,90,.24,.3);cheer(1);say('Achevé',1);A.choc=t+.4}}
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
  if(A.perd&&t>A.perd){A.perd=null;if(A.avec==='ecu'&&hasShield(p)){p.ecu=false;signal('shield',{p,h:p.h+PI/2})}else lacher10(p,1.9);foley(1500,300,.12,.2)}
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
   if(e.p===a&&!wire){const n=armsLeft(a);G.conseil={t:t+1.75,s:!n?'Plus de bras : charge, ou joue des pieds':!bras?'Sur une jambe : tiens ta garde, laisse-le venir':e.z==='brasD'&&!a.armed?'Ramasse ton arme de la main gauche':''}}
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
   else{A.t+=e.d;A.res+=e.d*3.4;if(A.phase==='epargne'&&A.pose==='rampe'||A.tronc&&A.phase==='tronc'&&A.pose==='rampe')ramper(p,other(p),e.d);if(A.choc&&t>A.choc){A.choc=0;nuage(p,1);if(typeof poings26!=='object'||poings26.couvert(p,'torse')||!poings26.jouer('tombe',{x:p.x,z:p.z,gain:.7}))fight.clink?.(.7,'plaque');foley(300,70,.2,.3)}}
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
  if(p.shield.visible){const G=ecus10[A.ou]||ecus10.face,c=A.avec==='ecu'?ease((A.bloc-.04)/.82):0;repere(p,p.h);tourne(q3,mix(-.10,G[3],c),mix(.62,G[4],c),.05*(1-c));p.shield.quaternion.copy(q1.copy(o.q).invert().multiply(q3))}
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
  const lod=+p.light||0,suit=p.outfit==='armure',cle=(suit?p.suit.geometry.uuid:'nu')+'/'+p.skinMat.color.getHex()+lod;let o=moities.get(cle);if(o)return o
  const T9=chair('torse',lod),haut=saignee.trancher(T9,B.y,-1);yield;const bas=saignee.trancher(T9,B.y,1);yield;const L=haut.bord,peau=p.skinMat.color.getHex(),coupe=(cle,bord,z)=>saignee.coupe(haut.moyen,peau,{cle:cle+peau,bord,n:44,faisceaux:9,os:[[0,.62*haut.moyen*z,.27]]})
  o={haut:haut.g,bas:bas.g,capBas:coupe('tb',L,1)};yield;o.capHaut=coupe('th',a=>L(PI-a),-1);yield;if(!suit&&p.corps9){const Q=bas.g.attributes.position,X=bas.g.index.array,F=[];for(let i=0;i<X.length;i+=3)if(max(Q.getY(X[i]),Q.getY(X[i+1]),Q.getY(X[i+2]))>.12)F.push(X[i],X[i+1],X[i+2]);bas.g.setIndex(F)}
  if(suit){const g=pieceOf(p.suit,['body']).g;yield;if(g.index?.count){o.ceintHaut=saignee.trancher(g,B.y,-1).g;yield;o.ceintBas=saignee.trancher(g,B.y,1).g;yield}}
  {const P=o.haut.attributes.position,X=o.haut.index,L9=[],vu=new Set();for(let i=0;i<X.count;i++){const k=X.getX(i);if(vu.has(k))continue;vu.add(k);if(P.getY(k)<B.y+.006)L9.push([P.getX(k),P.getY(k),P.getZ(k)])}o.pts=[...L9,...pointes({uuid:o.haut.uuid,attributes:{position:P}})]}
  if(moities.size>6)moities.clear();moities.set(cle,o);return o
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
 C.charger=async()=>{const r=await fetch('corps.txt?v=60');if(!r.ok)throw r.status;const s=atob((await r.text()).trim()),o=new Uint8Array(s.length);for(let i=0;i<s.length;i++)o[i]=s.charCodeAt(i);C.poser(await deplier(o.buffer))}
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
//@@
